/* DeutschStart 2.0.1: optional local access code persistence */
(() => {
  'use strict';
  const KEY = 'deutschstart_access_code_v1';
  const init = () => {
    const input = document.getElementById('access');
    if (!input || document.getElementById('ds-access-controls')) return;
    const wrap = document.createElement('div');
    wrap.id = 'ds-access-controls';
    wrap.style.cssText = 'margin:12px 0;padding:12px;border:1px solid #aabfcd;border-radius:12px';
    const label = document.createElement('label');
    label.style.cssText = 'display:flex;align-items:center;gap:9px;font-weight:500';
    const check = document.createElement('input');
    check.type = 'checkbox'; check.id = 'ds-remember-code';
    check.style.cssText = 'width:20px;height:20px;flex:none';
    label.append(check, document.createTextNode(' Код доступа на этом устройстве сохранить'));
    const help = document.createElement('p');
    help.style.cssText = 'font-size:13px;color:#567083;margin:8px 0';
    help.textContent = 'Код сохраняется в памяти браузера без шифрования. Используйте только на личном устройстве.';
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
    const save = document.createElement('button'); save.type='button'; save.textContent='💾 Сохранить код';
    const forget = document.createElement('button'); forget.type='button'; forget.textContent='🗑 Удалить код';
    forget.className='secondary';
    const status = document.createElement('p');status.setAttribute('aria-live','polite');status.style.margin='8px 0 0';
    row.append(save,forget);wrap.append(label,help,row,status);input.insertAdjacentElement('afterend',wrap);
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) {input.value=saved;check.checked=true;status.textContent='✓ Код загружен из памяти браузера.';}
    } catch {status.textContent='Хранилище браузера недоступно.';}
    const persist = () => {
      try {
        if (check.checked && input.value.trim()) {localStorage.setItem(KEY,input.value);status.textContent='✓ Код сохранён на этом устройстве.';}
        else {localStorage.removeItem(KEY);status.textContent='Код не сохраняется.';}
      } catch {status.textContent='Не удалось сохранить код.';}
    };
    save.addEventListener('click',()=>{if(!input.value.trim()){status.textContent='Введите код доступа.';return;}if(!check.checked){status.textContent='Сначала отметьте сохранение на устройстве.';return;}persist();});
    check.addEventListener('change',()=>{if(!check.checked){try{localStorage.removeItem(KEY);}catch{}status.textContent='Сохранённый код удалён.';}});
    input.addEventListener('change',()=>{if(check.checked)status.textContent='Код изменён. Нажмите «Сохранить код».';});
    forget.addEventListener('click',()=>{try{localStorage.removeItem(KEY);}catch{}input.value='';check.checked=false;status.textContent='Код удалён с этого устройства и из поля.';});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
