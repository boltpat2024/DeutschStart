(()=>{'use strict';
const KEY='deutschstart.designProfiles.v1';
const defaults={desktop:{background:'#f2f6fb',surface:'#ffffff',text:'#17324d',accent:'#1465a3',font:16,radius:16,width:1120},iphone:{background:'#f5f8fc',surface:'#ffffff',text:'#17324d',accent:'#1765a8',font:16,radius:18,width:680}};
const fields=['background','surface','text','accent','font','radius','width'];
function valid(p,kind){const d={...defaults[kind]};if(!p||typeof p!=='object')return d;for(const k of ['background','surface','text','accent'])if(/^#[0-9a-f]{6}$/i.test(p[k]||''))d[k]=p[k];for(const [k,min,max] of [['font',12,24],['radius',0,36],['width',320,1600]])if(Number.isFinite(+p[k]))d[k]=Math.min(max,Math.max(min,+p[k]));return d}
function read(){try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');return {desktop:valid(x.desktop,'desktop'),iphone:valid(x.iphone,'iphone')}}catch{return structuredClone(defaults)}}
let profiles=read();let selected='desktop';const mq=matchMedia('(max-width:899px)');
function active(){return mq.matches?'iphone':'desktop'}
function apply(){const p=profiles[active()];const root=document.documentElement;root.dataset.dsProfile=active();for(const [k,v] of Object.entries(p))root.style.setProperty('--dsp-'+k,typeof v==='number'?v+'px':v)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(profiles));return true}catch{return false}}
function make(){const host=document.getElementById('design')||document.querySelector('[data-design-panel]');if(!host)return;
const box=document.createElement('section');box.className='dsp-editor';box.setAttribute('aria-label','Geräte-Designprofile');
box.innerHTML=`<h3>🖥️ 📱 Geräte-Designprofile</h3><p>Desktop und iPhone getrennt bearbeiten. Änderungen am gerade verwendeten Gerät erscheinen sofort.</p><label>Profil auswählen <select id="dsp-kind"><option value="desktop">🖥️ Webbrowser</option><option value="iphone">📱 iPhone</option></select></label><div id="dsp-fields"></div><div class="dsp-actions"><button type="button" id="dsp-save">💾 Profil speichern</button><button type="button" id="dsp-reset">↩ Profil zurücksetzen</button><button type="button" id="dsp-export">⬇️ Beide exportieren</button><label class="dsp-import">⬆️ Importieren <input id="dsp-import" type="file" accept="application/json,.json"></label></div><p id="dsp-status" role="status" aria-live="polite"></p>`;
host.prepend(box);const select=box.querySelector('#dsp-kind');selected=active();select.value=selected;
const meta=[['background','Hintergrund','color'],['surface','Kartenfarbe','color'],['text','Textfarbe','color'],['accent','Akzentfarbe','color'],['font','Schriftgröße (px)','number'],['radius','Eckenradius (px)','number'],['width','Inhaltsbreite (px)','number']];
const status=t=>box.querySelector('#dsp-status').textContent=t;
function render(){const area=box.querySelector('#dsp-fields');area.replaceChildren();for(const [key,label,type] of meta){const row=document.createElement('label');row.textContent=label+' ';const input=document.createElement('input');input.type=type;input.value=profiles[selected][key];input.dataset.key=key;if(type==='number'){input.min=key==='width'?320:key==='font'?12:0;input.max=key==='width'?1600:key==='font'?24:36;}input.addEventListener('input',()=>{const next={...profiles[selected],[key]:type==='number'?Number(input.value):input.value};profiles[selected]=valid(next,selected);apply();status('Nicht gespeichert. Bitte Profil speichern.')});row.append(input);area.append(row)}}
select.addEventListener('change',()=>{selected=select.value;render();status('')});
box.querySelector('#dsp-save').onclick=()=>status(save()?'Profil gespeichert.':'Speichern fehlgeschlagen. Browser-Speicher prüfen.');
box.querySelector('#dsp-reset').onclick=()=>{profiles[selected]={...defaults[selected]};apply();render();status('Zurückgesetzt. Zum dauerhaften Speichern klicken.')};
box.querySelector('#dsp-export').onclick=()=>{const blob=new Blob([JSON.stringify(profiles,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='DeutschStart-Designprofile.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
box.querySelector('#dsp-import').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const obj=JSON.parse(await file.text());if(!obj.desktop||!obj.iphone)throw Error('Beide Profile erforderlich');profiles={desktop:valid(obj.desktop,'desktop'),iphone:valid(obj.iphone,'iphone')};apply();render();status(save()?'Beide Profile importiert und gespeichert.':'Importiert, Speichern fehlgeschlagen.')}catch{status('Ungültige JSON-Datei.')}};render();}
apply();mq.addEventListener('change',()=>{apply()});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',make);else make();
})();
