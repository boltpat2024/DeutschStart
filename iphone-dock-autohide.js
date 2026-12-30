(() => {
  'use strict';
  const media = window.matchMedia('(max-width: 899px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ID = 'dsMobileBar';
  let bar, timer, previousY = window.scrollY, startY = window.scrollY;
  let touchingBar = false, lastAction = 0;
  const findBar = () => document.getElementById(ID);
  function setHidden(hidden) {
    if (!bar) return;
    if (!media.matches || reduceMotion.matches) hidden = false;
    if (document.activeElement && bar.contains(document.activeElement)) hidden = false;
    if (touchingBar) hidden = false;
    bar.classList.toggle('ds-dock-auto-hidden', hidden);
    bar.setAttribute('data-auto-hidden', hidden ? 'true' : 'false');
  }
  function show() {
    clearTimeout(timer);
    setHidden(false);
  }
  function hideLater() {
    clearTimeout(timer);
    if (!media.matches || window.scrollY < 140 || touchingBar) return;
    timer = setTimeout(() => setHidden(true), 2200);
  }
  function onScroll() {
    if (!bar || !media.matches) return;
    const y = Math.max(0,window.scrollY);
    const diff = y - previousY;
    previousY = y;
    if (y < 100) { show(); return; }
    if (Math.abs(diff) < 5) return;
    if (diff < -5) { show(); hideLater(); }
    else if (diff > 5 && Date.now() - lastAction > 400) { setHidden(true); }
  }
  function attach() {
    const node = findBar();
    if (!node || node === bar) return;
    bar = node;
    bar.addEventListener('pointerdown', () => {touchingBar = true; lastAction = Date.now();show();});
    bar.addEventListener('pointerup', () => {touchingBar = false;lastAction = Date.now();hideLater();});
    bar.addEventListener('pointercancel', () => {touchingBar = false;hideLater();});
    bar.addEventListener('focusin', show);
    bar.addEventListener('focusout', hideLater);
    bar.addEventListener('click', () => {lastAction=Date.now();show();hideLater();});
    previousY = window.scrollY;
    setHidden(false);
  }
  function init() {
    attach();
    if (!bar) {
      const observer = new MutationObserver(() => {attach();if(bar)observer.disconnect();});
      observer.observe(document.body,{childList:true,subtree:true});
    }
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('touchstart', e => {
      startY = window.scrollY;
      if (bar && bar.contains(e.target)) show();
    },{passive:true});
    window.addEventListener('touchend',() => {if(window.scrollY < startY-5){show();hideLater();}},{passive:true});
    media.addEventListener('change',show);
    window.addEventListener('pageshow',show);
    window.addEventListener('resize',show,{passive:true});
  }
  if(document.readyState === 'loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
