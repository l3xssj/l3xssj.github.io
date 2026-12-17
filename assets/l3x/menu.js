/* L3X — menú principal de la portada + reloj local y estado de conexión (datos reales del navegador). */
const btn = document.getElementById('menu-btn'), menu = document.getElementById('site-menu'), root = document.documentElement;
if (btn && menu) {
  let last = null;
  const focusables = () => [...menu.querySelectorAll('a, button')].filter(el => el.offsetParent !== null);
  const set = open => {
    btn.setAttribute('aria-expanded', String(open));
    root.classList.toggle('sm-open', open);
    if (open) { last = document.activeElement; menu.hidden = false; requestAnimationFrame(() => { menu.classList.add('is-open'); focusables()[0]?.focus(); }); }
    else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 380); (last || btn).focus?.(); }
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a') || e.target === menu) set(false); });
  addEventListener('keydown', e => {
    if (!menu.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.stopPropagation(); set(false); }
    if (e.key === 'Tab') { const f = focusables(), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  }, true);
}
const clock = document.getElementById('tm-clock'), net = document.getElementById('tm-net');
if (clock) { const tick = () => { clock.textContent = new Date().toLocaleTimeString(root.lang || 'es', { hour: '2-digit', minute: '2-digit' }); }; tick(); setInterval(tick, 30000); }
if (net) { const upd = () => { const on = navigator.onLine; net.lastChild.textContent = on ? 'L3X UNIVERSE · ONLINE' : 'L3X UNIVERSE · OFFLINE'; net.classList.toggle('is-off', !on); }; upd(); addEventListener('online', upd); addEventListener('offline', upd); }
