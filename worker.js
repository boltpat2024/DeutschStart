// DeutschStart 1.5.2 diagnostic Cloudflare Workers AI backend.
// Required binding AI (Workers AI), secret ACCESS_CODE.
const ORIGIN='https://boltpat2024.github.io';
const MODEL='@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const VERSION='1.5.2';
const SYSTEM='You are a patient A1-A2 German conversation tutor for Russian-speaking adults. Speak in short German sentences, ask one follow-up question, and briefly explain up to two learner errors in Russian with corrected German examples. Return ONLY JSON with string fields "reply" (German) and "correction_ru" (Russian).';
const cors={'Access-Control-Allow-Origin':ORIGIN,'Vary':'Origin','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
function output(body,status=200,id=''){return new Response(JSON.stringify({...body,request_id:id,version:VERSION}),{status,headers:{...cors,'Content-Type':'application/json; charset=utf-8','X-Request-ID':id}})}
function log(id,stage,status,detail={}){console.log(JSON.stringify({app:'DeutschStart',version:VERSION,request_id:id,stage,status,...detail}));}
function normalize(x){const text=typeof x==='string'?x:(x?.response||'');if(typeof text!=='string'||!text.trim())throw new Error('EMPTY_MODEL_OUTPUT');let cleaned=text.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');let data;try{data=JSON.parse(cleaned)}catch{throw new Error('MODEL_JSON_INVALID')}if(typeof data.reply!=='string'||typeof data.correction_ru!=='string'||!data.reply.trim())throw new Error('MODEL_FIELDS_MISSING');return {reply:data.reply.slice(0,900),correction_ru:data.correction_ru.slice(0,900)}}
export default {async fetch(req,env){
 const id=crypto.randomUUID();const start=Date.now();const origin=req.headers.get('Origin')||'';
 if(origin!==ORIGIN)return output({error:'ORIGIN_NOT_ALLOWED'},403,id);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:{...cors,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, X-Access-Code','Access-Control-Max-Age':'600'}});
 const path=new URL(req.url).pathname;
 if(req.method!=='POST'||!['/chat','/health','/diagnose'].includes(path))return output({error:'NOT_FOUND'},404,id);
 if(!env.ACCESS_CODE){log(id,'config',503,{code:'ACCESS_CODE_MISSING'});return output({error:'ACCESS_CODE_MISSING'},503,id)}
 if(req.headers.get('X-Access-Code')!==env.ACCESS_CODE){log(id,'auth',401,{code:'ACCESS_DENIED'});return output({error:'ACCESS_DENIED'},401,id)}
 const hasAI=Boolean(env.AI&&typeof env.AI.run==='function');
 if(path==='/health'){log(id,'health',200,{binding:hasAI});return output({ok:hasAI,checks:{worker:'ok',access_code:'ok',ai_binding:hasAI?'ok':'missing'},model:MODEL},hasAI?200:503,id)}
 if(!hasAI){log(id,'binding',503,{code:'AI_BINDING_MISSING'});return output({error:'AI_BINDING_MISSING',hint:'Add Workers AI binding named AI in Cloudflare Settings > Bindings'},503,id)}
 let messages;
 if(path==='/diagnose'){
   messages=[{role:'system',content:'Return ONLY a valid JSON object with string fields "reply" and "correction_ru". German reply must be Hallo! Wie geht es dir? Russian correction_ru must be Тест успешен.'},{role:'user',content:'Perform a brief German tutor diagnostic response.'}];
 }else{
   if(Number(req.headers.get('Content-Length')||0)>12000)return output({error:'REQUEST_TOO_LARGE'},413,id);
   let data;try{data=await req.json()}catch{return output({error:'INVALID_JSON'},400,id)}
   const {message,topic,history}=data||{};
   if(typeof message!=='string'||message.length>600||typeof topic!=='string'||topic.length>80||!Array.isArray(history)||history.length>12||history.some(x=>!x||!['user','assistant'].includes(x.role)||typeof x.content!=='string'||x.content.length>900))return output({error:'INVALID_INPUT'},400,id);
   messages=[{role:'system',content:SYSTEM},...history.map(x=>({role:x.role,content:x.content})),{role:'user',content:message?`Topic: ${topic}\nLearner says: ${message}`:`Topic: ${topic}. Start the conversation.`}];
 }
 log(id,'inference_start',200,{path,model:MODEL});
 let result;
 try{result=await env.AI.run(MODEL,{messages,max_tokens:360,temperature:0.3,response_format:{type:'json_object'}})}catch(e){
   const message=String(e?.message||e);const safeCode=message.match(/\b(?:3\d{3}|5\d{3})\b/)?.[0]||'AI_RUN_FAILED';
   log(id,'inference_error',502,{code:safeCode,duration_ms:Date.now()-start});
   return output({error:'AI_RUN_FAILED',diagnostic_code:safeCode,hint:'Check Workers AI binding, model access, daily quota and Cloudflare logs using request_id'},502,id)
 }
 try{const answer=normalize(result);log(id,'success',200,{duration_ms:Date.now()-start});return output(path==='/diagnose'?{ok:true,checks:{worker:'ok',ai_binding:'ok',inference:'ok',json_format:'ok'},model:MODEL}:answer,200,id)}catch(e){const code=e.message||'MODEL_FORMAT_ERROR';log(id,'parse_error',502,{code,duration_ms:Date.now()-start});return output({error:code,hint:'Model returned an unexpected format; find request_id in Cloudflare Logs'},502,id)}
 }};
