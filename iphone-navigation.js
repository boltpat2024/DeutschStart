(()=>{'use strict';
const nav=document.getElementById('nav');if(!nav)return;
// Keep the original navigation and its event handlers intact for compatibility.
const oldBottom=document.getElementById('dsBottomNav')||document.querySelector('.ds-bottom-nav');if(oldBottom)oldBottom.remove();
const bar=document.createElement('nav');bar.id='dsMobileBar';bar.setAttribute('aria-label','Modulnavigation');
const icons={lessons:'📚',practice:'🧩',grammar:'📐',plan:'🗓️',chat:'🤖',diagnose:'🛠️',design:'🎨'};
const labels={lessons:'Lernen',practice:'Üben',grammar:'Grammatik',plan:'Lernplan',chat:'KI-Dialog',diagnose:'Diagnose',design:'Design'};
let current='lessons';
const settingsIds=['design','diagnose'];
const settings=document.createElement('div');settings.id='dsSettingsMenu';settings.hidden=true;settings.setAttribute('role','group');settings.setAttribute('aria-label','Einstellungen');document.body.append(settings);
function closeSettings(){settings.hidden=true;const b=bar.querySelector('[data-target=settings]');if(b)b.setAttribute('aria-expanded','false');}
function toggleSettings(){settings.hidden=!settings.hidden;const b=bar.querySelector('[data-target=settings]');if(b)b.setAttribute('aria-expanded',String(!settings.hidden));}
document.addEventListener('pointerdown',e=>{if(!settings.contains(e.target)&&!bar.contains(e.target))closeSettings()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSettings()});
function entries(){return [...nav.querySelectorAll('button[data-tab]')].filter(b=>document.getElementById(b.dataset.tab));}
function update(){const source=entries();const selected=document.activeElement;const allIds=source.map(b=>b.dataset.tab);const ids=allIds.filter(id=>!settingsIds.includes(id));if(allIds.some(id=>settingsIds.includes(id)))ids.push('settings');if(!ids.includes(current))current=ids[0]||'lessons';
  for(const id of ids){let b=bar.querySelector('button[data-target="'+id+'"]');if(!b){b=document.createElement('button');b.type='button';b.dataset.target=id;const icon=document.createElement('span');icon.className='ds-mobile-icon';icon.setAttribute('aria-hidden','true');icon.textContent=(id==='settings'?'⚙️':icons[id]||'📄');const label=document.createElement('span');label.textContent=(id==='settings'?'Einstellungen':labels[id]||id);b.append(icon,label);b.addEventListener('click',()=>id==='settings'?toggleSettings():activate(id));if(id==='settings'){b.setAttribute('aria-haspopup','true');b.setAttribute('aria-expanded','false');}bar.append(b)}else bar.append(b);b.setAttribute('aria-label',(id==='settings'?'Einstellungen':labels[id]||id));if(id===current||(id==='settings'&&settingsIds.includes(current)))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}
  for(const b of [...bar.querySelectorAll('button[data-target]')])if(!ids.includes(b.dataset.target))b.remove();
  settings.replaceChildren();for(const id of settingsIds){if(!allIds.includes(id))continue;const b=document.createElement('button');b.type='button';b.textContent=(icons[id]||'')+' '+labels[id];b.addEventListener('click',()=>{closeSettings();activate(id)});settings.append(b);}
  if(selected&&selected.isConnected&&bar.contains(selected))selected.focus({preventScroll:true});
}
function activate(id){const target=entries().find(b=>b.dataset.tab===id);if(!target)return;current=id;closeSettings();target.click();update();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});const button=bar.querySelector('button[data-target="'+id+'"]');button?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'});}
nav.addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b){current=b.dataset.tab;update();}});
document.body.append(bar);update();
// Reordering by the existing design editor changes the original nav: mirror it below.
let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;update()})}).observe(nav,{childList:true});
})();
