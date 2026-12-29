(()=>{'use strict';
const DATA=[
['Artikel','Артикли','___ Mann ist hier.','Der',['Der','Die','Das'],'Mann — мужской род, Nominativ: der Mann.'],
['Artikel','Артикли','___ Frau arbeitet.','Die',['Der','Die','Das'],'Frau — женский род: die Frau.'],
['Artikel','Артикли','___ Kind spielt.','Das',['Der','Die','Das'],'Kind — средний род: das Kind.'],
['Artikel','Артикли','Ich habe ___ Apfel.','einen',['ein','eine','einen'],'Apfel — мужской род, Akkusativ: einen Apfel.'],
['Artikel','Артикли','Das ist ___ Tasche.','eine',['ein','eine','einen'],'Tasche — женский род: eine Tasche.'],
['Fälle','Падежи','Ich sehe ___ Hund.','den',['der','den','dem'],'Akkusativ мужского рода: den Hund.'],
['Fälle','Падежи','Ich helfe ___ Mann.','dem',['den','dem','der'],'helfen требует Dativ: dem Mann.'],
['Fälle','Падежи','Das Buch gehört ___ Frau.','der',['die','der','den'],'gehören требует Dativ: der Frau.'],
['Fälle','Падежи','Ich fahre mit ___ Bus.','dem',['der','den','dem'],'После mit всегда Dativ: dem Bus.'],
['Fälle','Падежи','Wir gehen in ___ Park.','den',['dem','den','der'],'Направление (wohin?) с in: Akkusativ, den Park.'],
['Verben','Глаголы','Ich ___ Deutsch.','lerne',['lerne','lernt','lernen'],'ich + lernen: ich lerne.'],
['Verben','Глаголы','Du ___ in Zürich.','wohnst',['wohne','wohnst','wohnt'],'du + wohnen: du wohnst.'],
['Verben','Глаголы','Er ___ heute Zeit.','hat',['habe','hast','hat'],'er + haben: er hat.'],
['Verben','Глаголы','Wir ___ müde.','sind',['seid','sind','ist'],'wir + sein: wir sind.'],
['Verben','Глаголы','Sie (Plural) ___ Deutsch.','sprechen',['spricht','sprecht','sprechen'],'sie (Plural) + sprechen: sprechen.'],
['Satzbau','Порядок слов','Wähle den richtigen Satz.','Heute lerne ich Deutsch.',['Heute ich lerne Deutsch.','Heute lerne ich Deutsch.','Heute Deutsch ich lerne.'],'В повествовательном предложении глагол стоит на втором месте.'],
['Satzbau','Порядок слов','Wähle die richtige Frage.','Wo wohnst du?',['Wo du wohnst?','Wo wohnst du?','Du wo wohnst?'],'В W-Frage глагол следует сразу за вопросительным словом.'],
['Satzbau','Порядок слов','Wähle den richtigen Satz.','Ich kann heute kommen.',['Ich kann kommen heute.','Ich heute kann kommen.','Ich kann heute kommen.'],'Модальный глагол на втором месте, инфинитив в конце.'],
['Satzbau','Порядок слов','Wähle den richtigen Satz.','Ich stehe um sieben Uhr auf.',['Ich aufstehe um sieben Uhr.','Ich stehe um sieben Uhr auf.','Ich stehe auf um sieben Uhr.'],'Отделяемая приставка auf стоит в конце.'],
['Satzbau','Порядок слов','Wähle den richtigen Satz.','Morgen gehen wir einkaufen.',['Morgen wir gehen einkaufen.','Morgen gehen wir einkaufen.','Morgen einkaufen gehen wir.'],'После обстоятельства Morgen глагол занимает вторую позицию.']
];
const KEY='deutschstart.grammar.v1';let progress={};try{progress=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{}
const $=id=>document.getElementById(id);let topic='Artikel',index=0,answered=false;
function save(){try{localStorage.setItem(KEY,JSON.stringify(progress))}catch{}}
function init(){const nav=document.querySelector('nav');const main=document.querySelector('main');if(!nav||!main)return;let tab=document.createElement('button');tab.type='button';tab.textContent='📐 Грамматика';tab.addEventListener('click',()=>{document.querySelectorAll('main > section').forEach(x=>x.classList.add('hidden'));$('grammar').classList.remove('hidden')});nav.append(tab);
let sec=document.createElement('section');sec.id='grammar';sec.className='card hidden';sec.innerHTML='<h2>📐 Грамматический тренажёр A1</h2><p>Артикли, падежи, глаголы и порядок слов. Объяснения на русском языке.</p><label for="grammarTopic">Тема</label><select id="grammarTopic"><option value="Artikel">Артикли</option><option value="Fälle">Падежи</option><option value="Verben">Глаголы</option><option value="Satzbau">Порядок слов</option></select><p id="grammarProgress" aria-live="polite"></p><p id="grammarQuestion"></p><div id="grammarChoices" class="row"></div><p id="grammarFeedback" aria-live="polite"></p><div class="row"><button id="grammarNext" type="button">Следующий вопрос →</button><button id="grammarReview" type="button" class="secondary">Повторить ошибки</button></div>';
main.append(sec);let review=false;
function questions(){let list=DATA.map((q,i)=>({q,i})).filter(o=>o.q[0]===topic);if(review)list=list.filter(o=>progress[o.i]?.wrong);return list}
function render(){let list=questions();let total=DATA.map((q,i)=>i).filter(i=>DATA[i][0]===topic);let done=total.filter(i=>progress[i]?.attempts).length;let correct=total.filter(i=>progress[i]?.correct).length;$('grammarProgress').textContent=`Освоено: ${correct} / ${total.length} · Попробовано: ${done} / ${total.length}`;let choices=$('grammarChoices');choices.replaceChildren();$('grammarFeedback').textContent='';answered=false;if(!list.length){$('grammarQuestion').textContent='Нет вопросов для повторения. Выберите все вопросы.';return}let o=list[index%list.length],q=o.q;$('grammarQuestion').textContent=q[2];q[4].forEach(v=>{let b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=v;b.addEventListener('click',()=>{if(answered)return;answered=true;let ok=v===q[3],old=progress[o.i]||{attempts:0,correct:false,wrong:false};progress[o.i]={attempts:old.attempts+1,correct:old.correct||ok,wrong:!ok};save();$('grammarFeedback').textContent=(ok?'✅ Правильно! ':'❌ Правильный ответ: '+q[3]+'. ')+q[5];choices.querySelectorAll('button').forEach(btn=>btn.disabled=true);let mastered=total.filter(i=>progress[i]?.correct).length;$('grammarProgress').textContent=`Освоено: ${mastered} / ${total.length}`});choices.append(b)})}
$('grammarTopic').addEventListener('change',e=>{topic=e.target.value;index=0;review=false;render()});$('grammarNext').addEventListener('click',()=>{index++;render()});$('grammarReview').addEventListener('click',()=>{review=!review;index=0;$('grammarReview').textContent=review?'Все вопросы':'Повторить ошибки';render()});render();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();