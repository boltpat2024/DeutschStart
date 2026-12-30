(()=>{'use strict';
const nav=document.getElementById('nav');if(!nav)return;
// Keep the original navigation and its event handlers intact for compatibility.
const oldBottom=document.getElementById('dsBottomNav')||document.querySelector('.ds-bottom-nav');if(oldBottom)oldBottom.remove();
const bar=document.createElement('nav');bar.id='dsMobileBar';bar.setAttribute('aria-label','Modulnavigation');
const icons={lessons:'📚',practice:'🧩',grammar:'📐',plan:'🗓️',chat:'🤖',diagnose:'🛠️',design:'🎨'};
const labels={lessons:'Lernen',practice:'Üben',grammar:'Grammatik',plan:'Lernplan',chat:'KI-Dialog',diagnose:'Diagnose',design:'Design'};
let current='lessons';
function entries(){return [...nav.querySelectorAll('button[data-tab]')].filter(b=>document.getElementById(b.dataset.tab));}
function update(){const source=entries();const selected=document.activeElement;const ids=source.map(b=>b.dataset.tab);if(!ids.includes(current))current=ids[0]||'lessons';
  for(const id of ids){let b=bar.querySelector('button[data-target="'+id+'"]');if(!b){b=document.createElement('button');b.type='button';b.dataset.target=id;const icon=document.createElement('span');icon.className='ds-mobile-icon';icon.setAttribute('aria-hidden','true');icon.textContent=icons[id]||'📄';const label=document.createElement('span');label.textContent=labels[id]||id;b.append(icon,label);b.addEventListener('click',()=>activate(id));bar.append(b)}else bar.append(b);b.setAttribute('aria-label',labels[id]||id);if(id===current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}
  for(const b of [...bar.querySelectorAll('button[data-target]')])if(!ids.includes(b.dataset.target))b.remove();
  if(selected&&selected.isConnected&&bar.contains(selected))selected.focus({preventScroll:true});
}
function activate(id){const target=entries().find(b=>b.dataset.tab===id);if(!target)return;current=id;target.click();update();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});const button=bar.querySelector('button[data-target="'+id+'"]');button?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'});}
nav.addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b){current=b.dataset.tab;update();}});
document.body.append(bar);update();
// Reordering by the existing design editor changes the original nav: mirror it below.
let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;update()})}).observe(nav,{childList:true});
})();
