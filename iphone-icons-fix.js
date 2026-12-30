(() => {
  'use strict';
  const KEY = 'deutschstart.headerNav.v1';
  const MODULES = {lessons:'Lektionen',practice:'Übungen',grammar:'Grammatik',plan:'Lernplan',chat:'KI-Dialog'};
  const mq = window.matchMedia('(max-width: 899px)');
  let hidden = [];
  let panel = null;
  let status = null;
  let observer = null;
  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      const list = saved?.iphone?.hidden;
      hidden = Array.isArray(list) ? list.filter(id => Object.hasOwn(MODULES,id)) : [];
    } catch { hidden = []; }
  }
  function apply() {
    document.querySelectorAll('#dsMobileBar button[data-target]').forEach(button => {
      const id = button.dataset.target;
      const shouldHide = mq.matches && hidden.includes(id) && Object.hasOwn(MODULES,id);
      button.classList.toggle('ds-iphone-icon-hidden', shouldHide);
      if (shouldHide) button.setAttribute('aria-hidden','true');
      else button.removeAttribute('aria-hidden');
    });
  }
  function save() {
    try {
      const obj = JSON.parse(localStorage.getItem(KEY) || '{}');
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw Error('Invalid data');
      obj.iphone = {...(obj.iphone && typeof obj.iphone === 'object' ? obj.iphone : {}), hidden:[...hidden]};
      localStorage.setItem(KEY, JSON.stringify(obj));
      status.textContent = 'iPhone-Modul-Icons gespeichert.';
    } catch { status.textContent = 'Speichern fehlgeschlagen. Browser-Speicher prüfen.'; }
  }
  function render() {
    const area = panel.querySelector('.ds-iphone-options');
    area.replaceChildren();
    Object.entries(MODULES).forEach(([id,name]) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox'; input.checked = !hidden.includes(id);
      input.addEventListener('change', () => {
        hidden = input.checked ? hidden.filter(x => x !== id) : [...new Set([...hidden,id])];
        apply();
        status.textContent = 'Änderung noch nicht gespeichert.';
      });
      label.append(input, document.createTextNode(' '+name)); area.append(label);
    });
  }
  function initPanel() {
    const host = document.querySelector('.dsp-editor') || document.getElementById('design');
    if (!host || document.getElementById('dsIphoneIconSettings')) return;
    panel = document.createElement('section'); panel.id = 'dsIphoneIconSettings';
    panel.innerHTML = '<h3>📱 iPhone-Modul-Icons</h3><p>Nur die untere iPhone-Leiste anpassen. Einstellungen ⚙️ bleibt immer sichtbar. Auf dem Computer bleibt die Navigation unverändert.</p><div class="ds-iphone-options"></div><button type="button" class="ds-iphone-save">💾 iPhone-Icons speichern</button><button type="button" class="ds-iphone-all">Alle einblenden</button><p class="ds-iphone-status" role="status" aria-live="polite"></p>';
    host.append(panel); status = panel.querySelector('.ds-iphone-status');
    panel.querySelector('.ds-iphone-save').addEventListener('click',save);
    panel.querySelector('.ds-iphone-all').addEventListener('click',()=>{hidden=[];render();apply();status.textContent='Alle Icons eingeblendet. Zum Behalten speichern.'});
    render();
  }
  function init() {
    load();initPanel();apply();
    const bar = document.getElementById('dsMobileBar');
    if (bar) { observer = new MutationObserver(() => apply()); observer.observe(bar,{childList:true}); }
    else {
      const rootObserver = new MutationObserver(() => {
        const created = document.getElementById('dsMobileBar');
        if (!created) return;
        rootObserver.disconnect();
        observer = new MutationObserver(() => apply());observer.observe(created,{childList:true});apply();
      });
      rootObserver.observe(document.body,{childList:true,subtree:true});
    }
    mq.addEventListener('change',apply);
    window.addEventListener('pageshow',()=>{load();render();apply()});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
