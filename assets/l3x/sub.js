/* L3X — capa ligera para las páginas secundarias: mismo tema, atajos
   (Ctrl+K, Ctrl+`), y grano. La barra inferior está en dock.js. */
(function () {
  var r = document.documentElement, s = {};
  try { s = JSON.parse(localStorage.getItem('l3x:settings') || '{}') || {}; } catch (e) {}
  var A = { midnight: ['#b69cff', '#0d0817'], violet: ['#d4b8ff', '#0d0817'], mono: ['#ffffff', '#000'], aurora: ['#7cf0d8', '#02120e'], terminal: ['#4dff7a', '#001a06'], minimal: ['#5b2fd1', '#fff'], halftone: ['#e0141e', '#fff'], ssj: ['#ffd23f', '#1a1200'], atleti: ['#e30613', '#fff'], kuromi: ['#ff8ad8', '#1a0612'] };
  var th = s.theme || 'midnight', a = A[th] || A.midnight;
  if (s.theme) { r.dataset.theme = (th === 'minimal' || th === 'halftone') ? 'light' : 'dark'; r.style.setProperty('--acc', a[0]); r.style.setProperty('--on-acc', a[1]); }
  r.classList.add('l3x-sub');
  if (s.reduced) r.classList.add('reduced');
  if (s.large) r.style.fontSize = '112.5%';
  function ready(fn) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }
  ready(function () {
    var g = document.createElement('div'); g.className = 'l3x-grain'; g.setAttribute('aria-hidden', 'true'); document.body.appendChild(g);
  });
  addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); location.href = 'index.html#cmd'; }
    else if (e.ctrlKey && (e.key === '`' || e.code === 'Backquote')) { e.preventDefault(); location.href = 'index.html#terminal'; }
  });
})();
