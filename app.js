'use strict';
const $=id=>document.getElementById(id);
const lessons=[
['Begrüßung','Приветствие',[['Hallo!','Привет!'],['Guten Morgen!','Доброе утро!'],['Guten Tag!','Добрый день!'],['Auf Wiedersehen!','До свидания!'],['Wie geht es dir?','Как дела?']]],
['Vorstellung','Знакомство',[['Ich heiße Anna.','Меня зовут Анна.'],['Wie heißen Sie?','Как Вас зовут?'],['Ich komme aus der Ukraine.','Я из Украины.'],['Ich lerne Deutsch.','Я учу немецкий.'],['Freut mich!','Очень приятно!']]],
['Familie','Семья',[['Das ist meine Mutter.','Это моя мама.'],['Ich habe einen Bruder.','У меня есть брат.'],['Meine Familie ist groß.','Моя семья большая.'],['Das ist mein Kind.','Это мой ребёнок.'],['Wir wohnen zusammen.','Мы живём вместе.']]],
['Zahlen','Числа',[['eins','один'],['zwei','два'],['drei','три'],['zehn','десять'],['zwanzig','двадцать']]],
['Zeit','Время',[['Wie spät ist es?','Который час?'],['Es ist acht Uhr.','Восемь часов.'],['Heute ist Montag.','Сегодня понедельник.'],['Bis morgen!','До завтра!'],['Ich habe heute Zeit.','У меня сегодня есть время.']]],
['Restaurant','Ресторан',[['Ich hätte gern Wasser.','Я хотел(а) бы воду.'],['Die Speisekarte, bitte.','Меню, пожалуйста.'],['Was kostet das?','Сколько это стоит?'],['Die Rechnung, bitte.','Счёт, пожалуйста.'],['Das schmeckt gut.','Это вкусно.']]],
['Einkaufen','Покупки',[['Ich suche Brot.','Я ищу хлеб.'],['Haben Sie Milch?','У вас есть молоко?'],['Das ist zu teuer.','Это слишком дорого.'],['Ich bezahle mit Karte.','Я плачу картой.'],['Vielen Dank!','Большое спасибо!']]],
['Wegbeschreibung','Дорога',[['Wo ist der Bahnhof?','Где вокзал?'],['Gehen Sie geradeaus.','Идите прямо.'],['Biegen Sie links ab.','Поверните налево.'],['Ist es weit?','Это далеко?'],['Danke für Ihre Hilfe.','Спасибо за помощь.']]],
['Arzt','Врач',[['Ich habe Kopfschmerzen.','У меня болит голова.'],['Ich brauche einen Termin.','Мне нужна запись.'],['Seit gestern.','Со вчерашнего дня.'],['Wo ist die Apotheke?','Где аптека?'],['Mir geht es besser.','Мне лучше.']]],
['Arbeit','Работа',[['Ich arbeite im Büro.','Я работаю в офисе.'],['Wann beginnt die Arbeit?','Когда начинается работа?'],['Ich habe eine Frage.','У меня вопрос.'],['Können Sie mir helfen?','Вы можете мне помочь?'],['Ich bin heute beschäftigt.','Я сегодня занят(а).']]],
['Dialog: Kennenlernen','Диалог: знакомство',[['Wie heißt du?','Как тебя зовут?'],['Woher kommst du?','Откуда ты?'],['Wo wohnst du?','Где ты живёшь?']]],
['Dialog: Restaurant','Диалог: ресторан',[['Was möchten Sie bestellen?','Что Вы хотите заказать?'],['Möchten Sie etwas trinken?','Хотите что-нибудь выпить?'],['Hat es Ihnen geschmeckt?','Вам понравилось?']]],
['Dialog: Geschäft','Диалог: магазин',[['Kann ich Ihnen helfen?','Могу Вам помочь?'],['Welche Größe brauchen Sie?','Какой размер Вам нужен?'],['Möchten Sie eine Tüte?','Вам нужен пакет?']]],
['Dialog: Unterwegs','Диалог: в пути',[['Wo möchten Sie hin?','Куда Вы хотите?'],['Fahren Sie mit dem Bus?','Вы едете на автобусе?'],['Haben Sie ein Ticket?','У Вас есть билет?']]],
['Dialog: Arzt','Диалог: у врача',[['Was fehlt Ihnen?','Что Вас беспокоит?'],['Haben Sie Fieber?','У Вас температура?'],['Seit wann haben Sie Schmerzen?','Как давно у Вас боли?']]]
];
const flat=lessons.flatMap(x=>x[2]);let current=0,correct=0,attempts=0,history=[],lastSpeech='',logs=[];
let speechTicket=0;
function speak(text){
  const status=$('audioStatus');
  if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){
    if(status)status.textContent='Озвучивание недоступно в этом браузере.';return;
  }
  const ticket=++speechTicket, engine=window.speechSynthesis;
  try{
    engine.cancel();
    const utterance=new SpeechSynthesisUtterance(String(text));
    utterance.lang='de-DE';utterance.rate=.88;utterance.pitch=1;
    const voices=engine.getVoices();
    const voice=voices.find(v=>v.lang.toLowerCase()==='de-de')||voices.find(v=>v.lang.toLowerCase().startsWith('de'));
    if(voice)utterance.voice=voice;
    if(status)status.textContent='🔊 Воспроизведение…';
    utterance.onend=()=>{if(ticket===speechTicket&&status)status.textContent='';};
    utterance.onerror=e=>{if(ticket===speechTicket&&status)status.textContent='Не удалось воспроизвести аудио ('+(e.error||'error')+'). Нажмите 🔊 ещё раз.';};
    // iOS Safari requires the call to be initiated by a direct user tap.
    engine.speak(utterance);
    if(engine.paused)engine.resume();
  }catch(e){if(status)status.textContent='Аудио недоступно. Попробуйте снова.';}
}

function log(test,status,code,requestId){logs.push({timestamp:new Date().toISOString(),test,status,code:String(code||'').slice(0,100),request_id:String(requestId||'').slice(0,100)});logs=logs.slice(-100)}
function show(tab){for(let id of ['lessons','practice','chat','diagnose'])$(id).classList.toggle('hidden',id!==tab)}document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab));
lessons.forEach((x,i)=>{let o=document.createElement('option');o.value=i;o.textContent=`${i+1}. ${x[0]} · ${x[1]}`;$('lesson').append(o)});
function renderLesson(){let x=lessons[+$('lesson').value];$('phrases').replaceChildren();x[2].forEach(([de,ru])=>{let div=document.createElement('div');div.className='phrase';let a=document.createElement('strong');a.textContent=de;let b=document.createElement('em');b.textContent=ru;let btn=document.createElement('button');btn.className='secondary';btn.textContent='🔊';btn.setAttribute('aria-label','Произнести '+de);btn.onclick=()=>speak(de);div.append(a,b,document.createElement('br'),btn);$('phrases').append(div)})}$('lesson').onchange=renderLesson;renderLesson();
// Version 2.1.0: persistent per-question progress, one answer per question.
const PROGRESS_KEY='ds2_learning_progress_v2';
const oldKey='ds2_progress';
const questionList=lessons.flatMap((lesson,lessonIndex)=>lesson[2].map((pair,pairIndex)=>({id:lessonIndex+':'+pairIndex,lessonIndex,de:pair[0],ru:pair[1]})));
let stats={correct:0,attempts:0,streak:0,best:0,answered:{},wrong:{}};
try{
  const saved=JSON.parse(localStorage.getItem(PROGRESS_KEY)||'null');
  if(saved&&typeof saved==='object'){
    stats.correct=Math.max(0,Number(saved.correct)||0);
    stats.attempts=Math.max(stats.correct,Number(saved.attempts)||0);
    stats.streak=Math.max(0,Number(saved.streak)||0);
    stats.best=Math.max(stats.streak,Number(saved.best)||0);
    stats.answered=saved.answered&&typeof saved.answered==='object'?saved.answered:{};
    stats.wrong=saved.wrong&&typeof saved.wrong==='object'?saved.wrong:{};
  }else{
    const old=JSON.parse(localStorage.getItem(oldKey)||'null');
    if(old){stats.correct=Math.max(0,Number(old.correct)||0);stats.attempts=Math.max(stats.correct,Number(old.attempts)||0);}
  }
}catch{}
let selectedQuestion=null,questionAnswered=false,reviewOnly=false;
lessons.forEach((lesson,i)=>{const opt=document.createElement('option');opt.value=String(i);opt.textContent=(i+1)+'. '+lesson[0];$('practiceLesson').append(opt)});
function pool(){let items=questionList.filter(q=>$('practiceLesson').value==='all'||String(q.lessonIndex)===$('practiceLesson').value);return reviewOnly?items.filter(q=>stats.wrong[q.id]):items;}
function saveProgress(){try{localStorage.setItem(PROGRESS_KEY,JSON.stringify(stats));localStorage.setItem(oldKey,JSON.stringify({correct:stats.correct,attempts:stats.attempts}));}catch{}}
function updateProgress(){
  const items=questionList.filter(q=>$('practiceLesson').value==='all'||String(q.lessonIndex)===$('practiceLesson').value);
  const done=items.filter(q=>stats.answered[q.id]).length;
  $('counter').textContent=stats.correct+' / '+stats.attempts;
  $('accuracy').textContent=(stats.attempts?Math.round(stats.correct/stats.attempts*100):0)+'%';
  $('streak').textContent=String(stats.streak);
  $('coverage').textContent=done+' / '+items.length;
  $('progressBar').max=Math.max(1,items.length);$('progressBar').value=done;
  $('score').textContent='Ошибок для повторения: '+items.filter(q=>stats.wrong[q.id]).length+' · Лучшая серия: '+stats.best;
}
function quiz(){
  updateProgress();
  const items=pool();
  if(!items.length){selectedQuestion=null;$('question').textContent=reviewOnly?'Ошибок для повторения нет.':'В этой теме нет вопросов.';$('choices').replaceChildren();$('questionAudio').disabled=true;return;}
  const unseen=items.filter(q=>!stats.answered[q.id]);
  const candidates=unseen.length?unseen:items;
  const next=candidates[current%candidates.length];current++;
  selectedQuestion=next;questionAnswered=false;
  $('questionAudio').disabled=false;
  $('question').textContent='Как перевести: '+next.de+'?';
  $('feedback').textContent='';
  $('choices').replaceChildren();
  const options=[next.ru];
  for(const q of questionList){if(options.length>=3)break;if(q.ru!==next.ru&&!options.includes(q.ru))options.push(q.ru);}
  // Rotate options deterministically to vary the correct position.
  const shift=current%options.length;options.push(...options.splice(0,shift));
  for(const choice of options){
    const btn=document.createElement('button');btn.type='button';btn.className='secondary';btn.textContent=choice;
    btn.addEventListener('click',()=>{
      if(questionAnswered)return;
      questionAnswered=true;
      const ok=choice===next.ru;
      stats.attempts++;if(ok){stats.correct++;stats.streak++;stats.best=Math.max(stats.best,stats.streak);delete stats.wrong[next.id];}
      else{stats.streak=0;stats.wrong[next.id]=true;}
      stats.answered[next.id]=true;
      $('feedback').textContent=ok?'✅ Правильно!':'❌ Правильно: '+next.ru;
      $('choices').querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.textContent===next.ru)b.style.border='2px solid #168453';});
      saveProgress();updateProgress();
    });
    $('choices').append(btn);
  }
}
$('questionAudio').onclick=()=>selectedQuestion&&speak(selectedQuestion.de);
$('next').onclick=quiz;
$('practiceLesson').onchange=()=>{current=0;reviewOnly=false;quiz()};
$('retryWrong').onclick=()=>{reviewOnly=!reviewOnly;current=0;$('retryWrong').textContent=reviewOnly?'Все вопросы':'Повторить ошибки';quiz()};
$('resetProgress').onclick=()=>{if(!confirm('Удалить весь сохранённый прогресс упражнений?'))return;stats={correct:0,attempts:0,streak:0,best:0,answered:{},wrong:{}};current=0;reviewOnly=false;$('retryWrong').textContent='Повторить ошибки';saveProgress();quiz()};
quiz();

const base=()=>($('endpoint').value||'').trim().replace(/\/+$/,'');try{$('endpoint').value=localStorage.getItem('ds2_worker')||$('endpoint').value}catch{}$('saveUrl').onclick=()=>{let u=base();if(!/^https:\/\/[^/]+$/.test(u))return $('diagStatus').textContent='Введите полный HTTPS URL без пути.';localStorage.setItem('ds2_worker',u);$('diagStatus').textContent='URL сохранён. Код доступа не сохраняется.'};
async function request(path,payload,auth=true){let url=base();if(!/^https:\/\/[^/]+$/.test(url))throw Error('INVALID_WORKER_URL');let headers={'Content-Type':'application/json'};if(auth)headers['X-Access-Code']=$('access').value;let r=await fetch(url+path,{method:payload===undefined?'GET':'POST',headers,body:payload===undefined?undefined:JSON.stringify(payload),signal:AbortSignal.timeout(45000)});let data;try{data=await r.json()}catch{data={error:'NON_JSON_RESPONSE'}};return{ok:r.ok,status:r.status,data,request_id:r.headers.get('X-Request-ID')||data.request_id||''}}
async function test(path,payload,name){$('diagStatus').textContent='Проверка...';try{let r=await request(path,payload,path!=='/health');let code=r.data.error||r.data.code||'OK';log(name,r.status,code,r.request_id);$('diagStatus').textContent=JSON.stringify({status:r.status,code,request_id:r.request_id,model:r.data.model||null,binding:r.data.binding||null},null,2)}catch(e){log(name,'NETWORK_ERROR',e.name);$('diagStatus').textContent='Ошибка соединения: '+e.name}}$('health').onclick=()=>test('/health',undefined,'health');$('aiTest').onclick=()=>test('/diagnose',{test:'ai'},'ai_diagnose');$('export').onclick=()=>{let b=new Blob([JSON.stringify({app_version:'2.1.0',worker_url:base(),entries:logs},null,2)],{type:'application/json'});let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='DeutschStart_Diagnose_'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
function addMessage(role,text,correction){let d=document.createElement('div');d.className='message '+(role==='assistant'?'bot':'user');d.textContent=(role==='assistant'?'🤖 ':'👤 ')+text;$('conversation').append(d);if(correction){let c=document.createElement('div');c.className='message correction';c.textContent='🇷🇺 '+correction;$('conversation').append(c)}d.scrollIntoView({block:'nearest'})}
$('send').onclick=async()=>{let text=$('answer').value.trim();if(!text)return;$('send').disabled=true;$('chatStatus').textContent='ИИ отвечает...';try{let messages=[...history,{role:'user',content:text}];let r=await request('/chat',{topic:$('topic').value,messages});log('chat',r.status,r.data.error||'OK',r.request_id);if(!r.ok)throw Error((r.data.error||'HTTP_ERROR')+' ('+r.status+')');let reply=r.data.reply;if(typeof reply!=='string'||!reply.trim())throw Error('EMPTY_REPLY');addMessage('user',text);addMessage('assistant',reply,r.data.correction_ru||'');history=messages.concat({role:'assistant',content:reply}).slice(-16);lastSpeech=reply;$('answer').value='';$('chatStatus').textContent='Готово'}catch(e){$('chatStatus').textContent='Ошибка: '+e.message+' · Проверьте раздел «Диагностика».'}finally{$('send').disabled=false}};$('listen').onclick=()=>lastSpeech&&speak(lastSpeech);$('clear').onclick=()=>{history=[];lastSpeech='';$('conversation').replaceChildren();$('chatStatus').textContent='Новый разговор начат.'};
