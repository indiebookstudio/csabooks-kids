'use strict';
(() => {
  if (location.protocol === 'file:') return;
  function check() {
    try { if (sessionStorage.getItem('otto_unlocked') === 'true') return; } catch (_) {}
    const match = location.pathname.match(/^(.*\/)bonus\/(it|en|fr|es)\//);
    if (!match) return;
    document.documentElement.style.visibility = 'hidden';
    location.replace(match[1] + '?lang=' + match[2] + '&pagina=accesso');
  }
  check();
  window.addEventListener('pageshow', check);
})();
