/* ════════════════════════════════════════════════════════════════════════
   L3X OS — sistema operativo ficticio dentro de la web.
   Escritorio, barra superior, dock, ventanas (arrastrar, redimensionar,
   minimizar, maximizar, cerrar, foco), menú contextual, notificaciones y
   11 aplicaciones con contenido real. En móvil, ventanas a pantalla completa.
   Si se abre una app sin escritorio, flota sobre la web (modo overlay).
   ════════════════════════════════════════════════════════════════════════ */
import { t, getLang, setLang } from './i18n.js';
import { DISCORD, DISCORD_CATS, VERIF, PROJECTS, SERVICES, PROCESS, SOCIALS, LINKS, INTERESTS, DISCOVERIES, EDUCATION } from './data.js';
import { createTerminal, matrix } from './terminal.js';
import { renderSettings } from './core.js';
export { matrix };

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L3X = window.L3X;
const tx = (es, ca, en) => ({ es, ca, en })[getLang()];
const mobile = () => innerWidth < 860;

const APPS = {
  about: { title: 'ABOUT.EXE', ico: 'ID', h: 270, w: 560, hgt: 560 },
  projects: { title: 'PROJECTS.EXE', ico: 'PRJ', h: 285, w: 760, hgt: 540 },
  discord: { title: 'DISCORD.EXE', ico: 'DC', h: 240, w: 760, hgt: 560 },
  services: { title: 'SERVICES.EXE', ico: 'SVC', h: 200, w: 640, hgt: 560 },
  terminal: { title: 'TERMINAL.EXE', ico: '>_', h: 140, w: 680, hgt: 430 },
  system: { title: 'SYSTEM.EXE', ico: 'SYS', h: 185, w: 520, hgt: 480 },
  contact: { title: 'CONTACT.EXE', ico: '@', h: 320, w: 480, hgt: 520 },
  media: { title: 'MEDIA.EXE', ico: 'MED', h: 345, w: 640, hgt: 500 },
  'settings-app': { title: 'SETTINGS.EXE', ico: '⚙', h: 220, w: 460, hgt: 600 },
  archive: { title: 'ARCHIVE.EXE', ico: 'ARC', h: 40, w: 620, hgt: 460 },
  'arcade-app': { title: 'ARCADE.EXE', ico: '▶', h: 300, w: 520, hgt: 460 },
};
const ALIAS = { 'about.exe': 'about', 'projects.exe': 'projects', 'discord.exe': 'discord', 'services.exe': 'services', 'terminal.exe': 'terminal', 'system.exe': 'system', 'contact.exe': 'contact', 'media.exe': 'media', 'settings.exe': 'settings-app', 'archive.exe': 'archive', 'arcade.exe': 'arcade-app' };

let layer, osEl, z = 20, wins = new Map(), opened = new Set(), clockIv = 0, wall = 0;

export const os = {
  mode: null,
  isOpen: () => !!layer && !layer.hidden,
  async boot(origin) {
    ensure('desktop', origin);
    notify(tx('Bienvenido/a a L3X OS. Doble clic en un icono, o usa el dock.', 'Benvingut/da a L3X OS. Doble clic en una icona, o fes servir el dock.', 'Welcome to L3X OS. Double-click an icon, or use the dock.'), 'OS');
    L3X.sfx.startup();
    setTimeout(() => app(mobile() ? 'about' : 'about'), 450);
  },
  app: (name, arg) => app(name, arg),
  close,
};

function ensure(mode, origin) {
  layer = document.getElementById('layer-os');
  if (!layer.hidden && os.mode === 'desktop') return;
  if (!layer.hidden && os.mode === 'overlay' && mode === 'overlay') return;
  if (!layer.hidden && mode === 'desktop' && os.mode === 'overlay') { osEl.classList.remove('overlay'); osEl.style.pointerEvents = ''; os.mode = 'desktop'; buildChrome(); return; }
  os.mode = mode;
  layer.hidden = false;
  layer._restore = document.activeElement;
  layer.innerHTML = `<div class="os ${mode === 'overlay' ? 'overlay' : 'booting-os'}" role="application" aria-label="L3X OS" data-wall="${['aurora', 'grid', 'void'][wall]}"></div>`;
  osEl = layer.firstChild;
  if (origin) { osEl.style.setProperty('--ox', origin.x + '%'); osEl.style.setProperty('--oy', origin.y + '%'); }
  if (mode === 'overlay') { layer.style.pointerEvents = 'none'; osEl.style.background = 'transparent'; }
  else { layer.style.pointerEvents = ''; document.body.style.overflow = 'hidden'; buildChrome(); }
  osEl.insertAdjacentHTML('beforeend', '<div class="os-note"></div>');
  wins = new Map();
}

function buildChrome() {
  layer.style.pointerEvents = ''; osEl.style.background = ''; document.body.style.overflow = 'hidden';
  osEl.classList.remove('overlay');
  osEl.insertAdjacentHTML('afterbegin', `
    <div class="os-wall-mark" aria-hidden="true">L3X</div>
    <div class="os-top">
      <button type="button" class="os-logo" data-menu="l3x" aria-haspopup="menu">L3X</button>
      <span class="os-active" id="os-active">Desktop</span>
      <button type="button" class="os-hide-m" data-menu="go" aria-haspopup="menu">${tx('Ir', 'Anar', 'Go')}</button>
      <button type="button" class="os-hide-m" data-menu="view" aria-haspopup="menu">${tx('Ver', 'Veure', 'View')}</button>
      <div class="os-right">
        <button type="button" data-os-search aria-label="Search (Ctrl+K)">⌕</button>
        <button type="button" data-os-sound aria-label="Sound">${L3X.S.sound ? '♪' : '∅'}</button>
        <button type="button" class="os-hide-m" data-os-lang>${getLang().toUpperCase()}</button>
        <span id="os-clock" class="os-hide-m"></span>
        <button type="button" data-os-exit aria-label="${tx('Salir de L3X OS', 'Sortir de L3X OS', 'Exit L3X OS')}">⏻</button>
      </div>
    </div>
    <div class="os-icons" role="list" aria-label="Desktop">${Object.entries(APPS).map(([k, a]) => `<button type="button" class="os-icon" role="listitem" data-app="${k}" style="--h:${a.h}"><span class="ico">${a.ico}</span>${a.title}</button>`).join('')}</div>
    <nav class="os-dock" aria-label="Dock">${Object.entries(APPS).map(([k, a]) => `<button type="button" data-app="${k}" style="--h:${a.h}" data-tip="${a.title}" aria-label="${a.title}"><span class="ico">${a.ico}</span></button>`).join('')}</nav>`);
  const clock = () => { const c = document.getElementById('os-clock'); if (c) c.textContent = new Date().toLocaleTimeString(getLang(), { hour: '2-digit', minute: '2-digit' }); };
  clock(); clearInterval(clockIv); clockIv = setInterval(clock, 15000);
  if (!osEl._wired) wire();
  osEl.querySelector('.os-icon')?.focus();
}

function wire() {
  osEl._wired = true;
  let lastTap = { k: null, t: 0 };
  osEl.addEventListener('click', e => {
    const ic = e.target.closest('.os-icon');
    if (ic) { // doble clic en escritorio; un toque en táctil o teclado
      const now = Date.now();
      if (matchMedia('(pointer: coarse)').matches || e.detail === 0 || (lastTap.k === ic.dataset.app && now - lastTap.t < 450)) app(ic.dataset.app);
      lastTap = { k: ic.dataset.app, t: now }; return;
    }
    const d = e.target.closest('.os-dock [data-app]'); if (d) { const w = wins.get(d.dataset.app); if (w && w.classList.contains('is-min')) restore(w); else app(d.dataset.app); return; }
    const m = e.target.closest('[data-menu]'); if (m) { menu(m.dataset.menu, m); return; }
    if (e.target.closest('[data-os-exit]')) return close();
    if (e.target.closest('[data-os-search]')) return L3X.open('palette');
    if (e.target.closest('[data-os-sound]')) { L3X.set({ sound: !L3X.S.sound }); e.target.closest('button').textContent = L3X.S.sound ? '♪' : '∅'; if (L3X.S.sound) L3X.sfx.startup(); return; }
    if (e.target.closest('[data-os-lang]')) { const n = { es: 'ca', ca: 'en', en: 'es' }[getLang()]; setLang(n); L3X.set({ lang: n }, true); e.target.textContent = n.toUpperCase(); return; }
    if (!e.target.closest('.os-menu')) closeMenu();
  });
  osEl.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest('.os-icon')) { e.preventDefault(); app(e.target.closest('.os-icon').dataset.app); } });
  osEl.addEventListener('contextmenu', e => {
    if (e.target.closest('.win') || os.mode !== 'desktop') return;
    e.preventDefault();
    menu('ctx', null, e.clientX, e.clientY);
  });
  osEl.addEventListener('pointermove', e => { if (os.mode !== 'desktop') return; osEl.style.setProperty('--wx', (e.clientX / innerWidth * 100) + '%'); osEl.style.setProperty('--wy', (e.clientY / innerHeight * 100) + '%'); }, { passive: true });
}
document.addEventListener('keydown', onKey);
function onKey(e) {
  if (!os.isOpen()) return;
  if (e.key === 'Escape') {
    if (document.querySelector('.os-menu')) return closeMenu();
    if (document.querySelector('.lightbox')) return document.querySelector('.lightbox').remove();
    if (!document.getElementById('layer-palette').hidden || !document.getElementById('layer-game').hidden || !document.getElementById('layer-settings').hidden) return;
    const f = [...wins.values()].find(w => w.classList.contains('is-focus') && !w.classList.contains('is-min'));
    if (f && (os.mode === 'overlay' || !e.target.closest('.term'))) { closeWin(f); return; }
    if (f && e.target.closest('.term')) return; // la terminal usa Esc para soltar el foco
    if (os.mode === 'desktop') close();
  }
}

function menu(kind, anchor, x, y) {
  closeMenu();
  const items = {
    l3x: [[tx('Acerca de L3X OS', 'Quant a L3X OS', 'About L3X OS'), () => app('system')], [tx('Ajustes…', 'Ajustos…', 'Settings…'), () => app('settings-app')], ['hr'], [tx('Volver a la web', 'Tornar a la web', 'Back to the site'), close]],
    go: [['Home', () => { close(); L3X.goto('#entrada'); }], [tx('Proyectos', 'Projectes', 'Projects'), () => app('projects')], ['Discord', () => app('discord')], [tx('Contacto', 'Contacte', 'Contact'), () => app('contact')], ['hr'], ['Terminal', () => app('terminal')]],
    view: [[tx('Cambiar fondo', 'Canviar fons', 'Change wallpaper'), cycleWall], [tx('Mosaico de ventanas', 'Mosaic de finestres', 'Tile windows'), tile], [tx('Minimizar todo', 'Minimitzar-ho tot', 'Minimise all'), () => wins.forEach(w => minimize(w))]],
    ctx: [[tx('Nueva terminal', 'Nou terminal', 'New terminal'), () => app('terminal')], [tx('Cambiar fondo', 'Canviar fons', 'Change wallpaper'), cycleWall], [tx('Mosaico de ventanas', 'Mosaic de finestres', 'Tile windows'), tile], ['hr'], [tx('Ajustes', 'Ajustos', 'Settings'), () => app('settings-app')], ['Arcade', () => app('arcade-app')], ['hr'], [tx('Salir de L3X OS', 'Sortir de L3X OS', 'Exit L3X OS'), close]],
  }[kind];
  const m = document.createElement('div'); m.className = 'os-menu' + (kind === 'ctx' ? ' os-ctx' : ''); m.setAttribute('role', 'menu');
  m.innerHTML = items.map((it, i) => it[0] === 'hr' ? '<hr>' : `<button type="button" role="menuitem" data-i="${i}">${esc(it[0])}</button>`).join('');
  osEl.appendChild(m);
  const r = anchor?.getBoundingClientRect();
  m.style.left = Math.min(innerWidth - 230, x ?? r.left) + 'px'; m.style.top = Math.min(innerHeight - m.offsetHeight - 10, y ?? r.bottom + 4) + 'px';
  m.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; closeMenu(); L3X.sfx.click(); items[b.dataset.i][1](); });
  m.addEventListener('keydown', e => { const bs = [...m.querySelectorAll('button')], i = bs.indexOf(document.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); } });
  m.querySelector('button').focus();
}
function closeMenu() { document.querySelectorAll('.os-menu').forEach(m => m.remove()); }
function cycleWall() { wall = (wall + 1) % 3; osEl.dataset.wall = ['aurora', 'grid', 'void'][wall]; L3X.sfx.click(); }
function tile() {
  const vis = [...wins.values()].filter(w => !w.classList.contains('is-min'));
  if (!vis.length || mobile()) return;
  const cols = Math.ceil(Math.sqrt(vis.length)), rows = Math.ceil(vis.length / cols), W = innerWidth - 130, H = innerHeight - 34 - 90;
  vis.forEach((w, i) => { w.classList.remove('is-max'); Object.assign(w.style, { left: 110 + (i % cols) * W / cols + 'px', top: 44 + Math.floor(i / cols) * H / rows + 'px', width: W / cols - 10 + 'px', height: H / rows - 10 + 'px' }); });
}
function notify(msg, icon = 'OS') { L3X.toast(msg, { icon, label: 'L3X OS', ms: 4200 }); L3X.sfx.notify(); }

/* ─────────── ventanas ─────────── */
function app(name, arg) {
  name = ALIAS[name] || name;
  if (name === 'settings') name = 'settings-app';
  if (!APPS[name]) return;
  if (!os.isOpen()) ensure('overlay');
  const existing = wins.get(name);
  if (existing) { restore(existing); focus(existing); if (arg && existing._arg) existing._arg(arg); return existing; }
  const a = APPS[name];
  const n = wins.size;
  const W = Math.min(a.w, innerWidth - 40), H = Math.min(a.hgt, innerHeight - 140);
  const x = Math.max(10, Math.min(innerWidth - W - 10, (os.mode === 'desktop' ? 130 : innerWidth / 2 - W / 2) + n * 28));
  const y = Math.max(44, Math.min(innerHeight - H - 90, (os.mode === 'desktop' ? 60 : innerHeight / 2 - H / 2) + n * 24));
  const w = document.createElement('section');
  w.className = 'win'; w.dataset.app = name; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', a.title);
  Object.assign(w.style, { left: x + 'px', top: y + 'px', width: W + 'px', height: H + 'px', pointerEvents: 'auto' });
  w.innerHTML = `<header class="win-bar"><div class="win-ctl"><button type="button" class="c-close" aria-label="${t('ui.close')}"></button><button type="button" class="c-min" aria-label="Minimize"></button><button type="button" class="c-max" aria-label="Maximize"></button></div><span class="wb-title">${a.title}</span>${os.mode === 'overlay' ? `<button type="button" class="btn btn-ghost btn-sm" data-to-desktop style="min-height:26px;padding:0 10px;font-size:11px">L3X OS ↗</button>` : ''}</header><div class="win-body ${['terminal', 'projects', 'discord', 'archive'].includes(name) ? 'flush' : ''}"></div><span class="win-resize" aria-hidden="true"></span>`;
  osEl.appendChild(w);
  wins.set(name, w); opened.add(name);
  if (opened.size >= 5) L3X.unlock('explorer');
  render(name, w.querySelector('.win-body'), w, arg);
  winEvents(w);
  focus(w);
  updateDock();
  L3X.sfx.open();
  return w;
}
function winEvents(w) {
  const bar = w.querySelector('.win-bar');
  w.addEventListener('pointerdown', () => focus(w));
  w.querySelector('.c-close').addEventListener('click', () => closeWin(w));
  w.querySelector('.c-min').addEventListener('click', () => minimize(w));
  w.querySelector('.c-max').addEventListener('click', () => { w.classList.toggle('is-max'); L3X.sfx.click(); });
  bar.addEventListener('dblclick', e => { if (!e.target.closest('button')) w.classList.toggle('is-max'); });
  w.querySelector('[data-to-desktop]')?.addEventListener('click', () => { ensure('desktop'); });
  // arrastrar (limitado a la pantalla)
  bar.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || mobile() || w.classList.contains('is-max')) return;
    const sx = e.clientX, sy = e.clientY, ox = w.offsetLeft, oy = w.offsetTop;
    bar.setPointerCapture(e.pointerId);
    const mv = ev => { w.style.left = Math.max(-w.offsetWidth + 80, Math.min(innerWidth - 80, ox + ev.clientX - sx)) + 'px'; w.style.top = Math.max(34, Math.min(innerHeight - 40, oy + ev.clientY - sy)) + 'px'; };
    const up = () => { bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); };
    bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up);
  });
  // teclado: Alt+flechas mueve la ventana enfocada
  w.addEventListener('keydown', e => {
    if (!e.altKey || mobile()) return;
    const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (!d) return;
    e.preventDefault(); w.style.left = Math.max(0, Math.min(innerWidth - 80, w.offsetLeft + d[0])) + 'px'; w.style.top = Math.max(34, Math.min(innerHeight - 40, w.offsetTop + d[1])) + 'px';
  });
  const rz = w.querySelector('.win-resize');
  rz.addEventListener('pointerdown', e => {
    e.stopPropagation(); const sx = e.clientX, sy = e.clientY, ow = w.offsetWidth, oh = w.offsetHeight;
    rz.setPointerCapture(e.pointerId);
    const mv = ev => { w.style.width = Math.max(300, Math.min(innerWidth - w.offsetLeft, ow + ev.clientX - sx)) + 'px'; w.style.height = Math.max(200, Math.min(innerHeight - w.offsetTop, oh + ev.clientY - sy)) + 'px'; };
    const up = () => { rz.removeEventListener('pointermove', mv); rz.removeEventListener('pointerup', up); };
    rz.addEventListener('pointermove', mv); rz.addEventListener('pointerup', up);
  });
}
function focus(w) {
  wins.forEach(o => o.classList.remove('is-focus'));
  w.classList.add('is-focus'); w.style.zIndex = ++z;
  const act = document.getElementById('os-active'); if (act) act.textContent = APPS[w.dataset.app].title;
  if (!w.contains(document.activeElement)) (w.querySelector('.term-input') || w.querySelector('.win-body button, .win-body a, .win-body input') || w.querySelector('.c-close')).focus({ preventScroll: true });
}
function minimize(w) {
  if (os.mode === 'overlay') return closeWin(w);
  w.classList.add('minimizing'); L3X.sfx.close();
  setTimeout(() => { w.classList.remove('minimizing', 'is-focus'); w.classList.add('is-min'); w.hidden = true; updateDock(); }, 380);
}
function restore(w) { if (!w.classList.contains('is-min')) return; w.hidden = false; w.classList.remove('is-min'); focus(w); L3X.sfx.open(); }
function closeWin(w) {
  w.classList.add('closing'); L3X.sfx.close();
  setTimeout(() => {
    w._cleanup?.(); w.remove(); wins.delete(w.dataset.app); updateDock();
    const rest = [...wins.values()].filter(x => !x.classList.contains('is-min')).sort((a, b) => b.style.zIndex - a.style.zIndex);
    if (rest[0]) focus(rest[0]);
    else if (os.mode === 'overlay') close();
  }, 220);
}
function updateDock() { osEl?.querySelectorAll('.os-dock [data-app]').forEach(b => b.classList.toggle('running', wins.has(b.dataset.app))); }
function close() {
  if (!layer) return;
  wins.forEach(w => w._cleanup?.());
  wins.clear(); clearInterval(clockIv);
  layer.hidden = true; layer.innerHTML = ''; layer.style.pointerEvents = '';
  document.body.style.overflow = '';
  osEl = null; os.mode = null;
  layer._restore?.focus?.({ preventScroll: true });
  L3X.sfx.close();
}

/* ─────────── aplicaciones ─────────── */
function render(name, body, w, arg) {
  const L = getLang();
  if (name === 'about') {
    body.innerHTML = `<div class="app"><p class="mono" style="font-size:10.5px;color:var(--acc);letter-spacing:.16em;margin:0 0 8px">L3X // IDENTITY</p><h2>Alex González Martos</h2>
      <dl class="kv"><dt>Alias</dt><dd>Lex / L3X</dd><dt>${tx('Edad', 'Edat', 'Age')}</dt><dd>22</dd><dt>Base</dt><dd>${t({ es: 'Barcelona, España', ca: 'Barcelona, Espanya', en: 'Barcelona, Spain' })}</dd><dt>${tx('Idiomas', 'Idiomes', 'Languages')}</dt><dd>ES · CA · EN B1–B2</dd></dl>
      <p>${esc(t('id.p1'))}</p><p>${esc(t('id.p2'))}</p><p>${esc(t('id.p3'))}</p>
      <h3>${tx('Intereses', 'Interessos', 'Interests')}</h3><div class="traits">${INTERESTS.map(i => `<span title="${esc(i[L][1])}">${esc(i[L][0])}</span>`).join('')}</div>
      <h3>${tx('Formación', 'Formació', 'Education')}</h3><ul class="app-list">${EDUCATION.map(e => `<li><button type="button" data-goto="#conocimiento"><span><b>${esc(t(e.title))}</b><small>${esc(e.when)} · ${esc(e.where)}</small></span></button></li>`).join('')}</ul>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><a class="btn btn-primary btn-sm" href="${LINKS.cv}" download>CV PDF ↓</a><a class="btn btn-ghost btn-sm" href="sobre-l3x.html">${tx('Historia completa', 'Història completa', 'Full story')} ↗</a></div></div>`;
  }
  if (name === 'projects') {
    let cur = arg || PROJECTS[0].id;
    const draw = () => {
      const p = PROJECTS.find(x => x.id === cur) || PROJECTS[0];
      body.innerHTML = `<div class="app app-split"><div class="app-side">${PROJECTS.map(q => `<button type="button" data-p="${q.id}" aria-pressed="${q.id === p.id}">${q.code}</button>`).join('')}</div>
        <div class="app-main app"><p class="mono" style="font-size:10.5px;color:var(--acc);letter-spacing:.16em;margin:0 0 6px">${p.code} · ${esc(t(p.kicker)).toUpperCase()}</p><h2>${esc(t(p.title))}</h2>
        ${p.cover ? `<img src="${p.cover}" alt="" style="border-radius:10px;margin:10px 0;border:1px solid var(--line)">` : ''}
        <p>${esc(t(p.body))}</p><ul class="tags">${p.tags.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">${p.links.map(l => l.u.startsWith('#') ? `<button type="button" class="btn btn-primary btn-sm" data-goto="${l.u}">${esc(t(l.l))}</button>` : `<a class="btn btn-primary btn-sm" href="${l.u}" target="_blank" rel="noopener noreferrer">${esc(t(l.l))} ↗</a>`).join('')}</div></div></div>`;
    };
    draw();
    body.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { cur = b.dataset.p; L3X.sfx.click(); draw(); } });
    w._arg = v => { cur = v; draw(); };
  }
  if (name === 'discord') {
    let q = '', cur = null;
    const draw = () => {
      const list = DISCORD.filter(d => !q || (d.name + d.channel + d.features.join(' ')).toLowerCase().includes(q));
      const d = DISCORD.find(x => x.n === cur);
      body.innerHTML = `<div class="app app-split"><div class="app-side"><input type="search" placeholder="${esc(t('dc.ph') !== 'dc.ph' ? t('dc.ph') : 'buscar…')}" value="${esc(q)}" style="width:100%;margin-bottom:8px;padding:7px 10px;border-radius:8px;border:1px solid var(--line-2);background:var(--bg);font:12px var(--f-mono)" aria-label="Buscar">
        ${list.map(x => `<button type="button" data-n="${x.n}" aria-pressed="${x.n === cur}">${String(x.n).padStart(2, '0')} ${esc(x.retired ? '— 404' : x.name)}</button>`).join('')}</div>
        <div class="app-main app">${d ? (d.retired ? `<h2>#12</h2><p>${esc(t(d.desc))}</p><p class="mono muted" style="font-size:11px">${tx('señal perdida… o no del todo', 'senyal perduda… o no del tot', 'signal lost… or not entirely')}</p>` : `<img src="${d.icon}" alt="" style="width:80px;height:80px;border-radius:22px"><h2 style="margin-top:12px">${esc(d.name)}</h2><p>${esc(t(d.desc))}</p>
          <dl class="kv"><dt>${t('ui.category')}</dt><dd>${esc(t(DISCORD_CATS[d.cat]))}</dd><dt>${t('ui.channel')}</dt><dd>${esc(d.channel)}</dd><dt>${t('ui.verif')}</dt><dd>${esc(t(VERIF[d.verif]))}</dd><dt>${t('ui.modules')}</dt><dd>${d.features.map(esc).join(' · ')}</dd></dl>
          <a class="btn btn-primary btn-sm" href="${d.url}" target="_blank" rel="noopener noreferrer">${t('ui.visit')}</a>`) :
          `<p class="mono" style="font-size:10.5px;color:var(--acc);letter-spacing:.16em">L3X COMMUNITY ARCHIVE</p><h2>15 ${t('ui.communities')}</h2><p>${esc(t('dc.intro'))}</p><div class="gallery">${DISCORD.filter(x => x.code).map(x => `<button type="button" data-n="${x.n}" title="${esc(x.name)}"><img src="${x.icon}" alt="${esc(x.name)}" loading="lazy"></button>`).join('')}</div>`}</div></div>`;
      const inp = body.querySelector('input'); inp.addEventListener('input', () => { q = inp.value.toLowerCase(); const pos = inp.selectionStart; draw(); const ni = body.querySelector('input'); ni.focus(); ni.setSelectionRange(pos, pos); });
    };
    draw();
    body.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { cur = +b.dataset.n; L3X.sfx.click(); draw(); } });
  }
  if (name === 'services') {
    body.innerHTML = `<div class="app"><h2>${esc(t('sv.t1'))}</h2><p>${esc(t('sv.intro'))}</p>${SERVICES.map(s => `<details style="border-top:1px solid var(--line);padding:10px 0"><summary style="cursor:pointer;font-weight:600"><span class="mono" style="color:var(--cy);font-size:11px">${s.pid}</span> ${esc(t(s.title))}</summary>
      <p style="margin-top:10px">${esc(t(s.sum))}</p><ul style="color:var(--soft)">${s.inc[L].map(x => `<li>${esc(x)}</li>`).join('')}</ul><p><b>${t('ui.need')}:</b> ${esc(t(s.need))}</p>
      <a class="btn btn-primary btn-sm" href="mailto:${LINKS.email}?subject=${encodeURIComponent('[L3X] ' + t(s.title))}">${t('ui.request')} ↗</a></details>`).join('')}
      <h3>${tx('Proceso', 'Procés', 'Process')}</h3><p class="mono" style="font-size:12px">${PROCESS.map(p => p[L][0]).join(' → ')}</p></div>`;
  }
  if (name === 'terminal') {
    const term = createTerminal(body, L3X, { onExit: () => closeWin(w) });
    setTimeout(() => term.focus(), 50);
    if (arg) term.exec(arg);
  }
  if (name === 'system') {
    const s = Math.floor(performance.now() / 1000), nav = navigator;
    body.innerHTML = `<div class="app"><h2>SYSTEM</h2><pre class="sysinfo"><b>OS</b>         L3X OS 4.0.0 "noclip"
<b>${tx('Navegador', 'Navegador', 'Browser')}</b>  ${esc((nav.userAgentData?.brands || []).map(b => b.brand).filter(b => !/Not/.test(b)).join(', ') || nav.userAgent.split(') ').pop())}
<b>${tx('Pantalla', 'Pantalla', 'Screen')}</b>   ${screen.width}×${screen.height} · DPR ${devicePixelRatio}
<b>CPU</b>        ${nav.hardwareConcurrency || '?'} ${tx('hilos lógicos', 'fils lògics', 'logical threads')}
<b>WebGL</b>      ${document.documentElement.classList.contains('no-webgl') ? 'fallback CSS' : 'on'}
<b>${tx('Movimiento', 'Moviment', 'Motion')}</b>  ${L3X.reduced ? 'reduced' : 'full'}
<b>Uptime</b>     ${Math.floor(s / 60)}m ${s % 60}s ${tx('en esta pestaña', 'en aquesta pestanya', 'in this tab')}
<b>${tx('Tema', 'Tema', 'Theme')}</b>       ${L3X.S.theme} / ${L3X.S.mode}
<b>Discover</b>   ${L3X.found.size}/${DISCOVERIES.length}</pre>
      <p class="muted" style="font-size:12.5px;margin-top:14px">${tx('Interfaz creativa: los datos salen de tu propio navegador y no se envían a ningún sitio. No hay monitorización real de servidores.', 'Interfície creativa: les dades surten del teu navegador i no s’envien enlloc. No hi ha monitorització real de servidors.', 'Creative interface: the data comes from your own browser and is sent nowhere. There is no real server monitoring.')}</p>
      <p class="muted" style="font-size:12.5px">${tx('Construido a mano con HTML, CSS, JavaScript, WebGL y Web Audio. Sin frameworks.', 'Construït a mà amb HTML, CSS, JavaScript, WebGL i Web Audio. Sense frameworks.', 'Handmade with HTML, CSS, JavaScript, WebGL and Web Audio. No frameworks.')}</p></div>`;
  }
  if (name === 'contact') {
    body.innerHTML = `<div class="app"><p class="mono" style="font-size:10.5px;color:var(--ok);letter-spacing:.16em;margin:0 0 8px">● CONNECTION ESTABLISHED</p><h2 style="overflow-wrap:anywhere">${LINKS.email}</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 18px"><button type="button" class="btn btn-primary btn-sm" data-copy="${LINKS.email}">${tx('Copiar', 'Copiar', 'Copy')}</button><a class="btn btn-ghost btn-sm" href="mailto:${LINKS.email}">${tx('Abrir email', 'Obrir correu', 'Open email')}</a><a class="btn btn-ghost btn-sm" href="${LINKS.phone}">${LINKS.phoneLabel}</a><a class="btn btn-ghost btn-sm" href="${LINKS.cv}" download>CV ↓</a></div>
      <ul class="app-list">${SOCIALS.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer"><span><b>${esc(s.label)}</b><small>${esc(s.handle)}</small></span></a></li>`).join('')}</ul></div>`;
  }
  if (name === 'media') {
    const imgs = [{ src: 'assets/img/proyecto-web.jpg', cap: tx('Versión anterior del portfolio', 'Versió anterior del portfolio', 'Previous version of the portfolio') }, ...DISCORD.filter(d => d.code).map(d => ({ src: d.icon, cap: d.name + ' · Discord' }))];
    body.innerHTML = `<div class="app"><h2>MEDIA</h2><p>${tx('Material real del proyecto: capturas e iconos de las comunidades.', 'Material real del projecte: captures i icones de les comunitats.', 'Real project material: screenshots and community icons.')}</p>
      <div class="gallery">${imgs.map((m, i) => `<button type="button" data-img="${i}" aria-label="${esc(m.cap)}"><img src="${m.src}" alt="" loading="lazy"></button>`).join('')}</div>
      <h3>Frequency Lab</h3><p>${esc(t('fq.p'))}</p><button type="button" class="btn btn-primary btn-sm" data-goto="#frecuencia">▶ Frequency Lab</button></div>`;
    let idx = 0;
    const show = i => {
      idx = (i + imgs.length) % imgs.length; osEl.querySelector('.lightbox')?.remove();
      const lb = document.createElement('div'); lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.style.pointerEvents = 'auto';
      lb.innerHTML = `<div><img src="${imgs[idx].src}" alt="${esc(imgs[idx].cap)}"><p>${esc(imgs[idx].cap)} · ${idx + 1}/${imgs.length}</p><p><button type="button" class="btn btn-ghost btn-sm" data-lb="-1">←</button> <button type="button" class="btn btn-ghost btn-sm" data-lb="0">✕</button> <button type="button" class="btn btn-ghost btn-sm" data-lb="1">→</button></p></div>`;
      osEl.appendChild(lb); lb.querySelector('[data-lb="1"]').focus();
      lb.addEventListener('click', e => { const b = e.target.closest('[data-lb]'); if (b) { +b.dataset.lb ? show(idx + +b.dataset.lb) : lb.remove(); } else if (e.target === lb) lb.remove(); });
      lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });
    };
    body.addEventListener('click', e => { const b = e.target.closest('[data-img]'); if (b) show(+b.dataset.img); });
  }
  if (name === 'settings-app') { body.innerHTML = '<div class="set-body" style="padding:0"></div>'; renderSettings(body.firstChild, { inOS: true }); }
  if (name === 'archive') {
    let dir = '/';
    const unlocked = L3X.found.size >= 6;
    const FS = {
      '/': [['pages', 'dir'], ['docs', 'dir'], ['communities', 'dir'], ['secret', unlocked ? 'dir' : 'lock']],
      '/pages': [['sobre-l3x.html', 'sobre-l3x.html'], ['proyectos.html', 'proyectos.html'], ['habilidades.html', 'habilidades.html'], ['formacion.html', 'formacion.html'], ['experiencia.html', 'experiencia.html'], ['recursos.html', 'recursos.html'], ['contacto.html', 'contacto.html']],
      '/docs': [['Alex-Gonzalez-Martos-CV.pdf', LINKS.cv], ['proyecto-web.jpg', 'assets/img/proyecto-web.jpg']],
      '/communities': DISCORD.filter(d => d.code).map(d => [d.code + '.inv', d.url]),
      '/secret': [['README.l3x', 'readme'], ['level-0', 'backrooms'], ['themes.cfg', 'themes']],
    };
    const draw = () => {
      body.innerHTML = `<div class="app" style="padding:16px"><p class="mono" style="font-size:12px;color:var(--mute);margin:0 0 12px">ARCHIVE:${dir} ${dir !== '/' ? '<button type="button" class="btn btn-ghost btn-sm" data-up style="min-height:24px;padding:0 8px;margin-left:8px">..</button>' : ''}</p>
        <div class="files">${FS[dir].map(([n, k]) => k === 'dir' ? `<button type="button" data-dir="/${n}"><span class="f-ico dir">${n.slice(0, 3).toUpperCase()}</span>${n}/</button>` : k === 'lock' ? `<button type="button" data-lock><span class="f-ico dir locked">🔒</span>${n}/</button>` : ['readme', 'backrooms', 'themes'].includes(k) ? `<button type="button" data-secret="${k}"><span class="f-ico">${k === 'backrooms' ? '???' : 'TXT'}</span>${n}</button>` : `<a href="${k}" ${k.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : k.endsWith('.pdf') ? 'download' : ''}><span class="f-ico">${n.split('.').pop().toUpperCase()}</span>${esc(n)}</a>`).join('')}</div><div class="arch-out" style="margin-top:16px"></div></div>`;
    };
    draw();
    body.addEventListener('click', e => {
      const d = e.target.closest('[data-dir]'), up = e.target.closest('[data-up]'), lk = e.target.closest('[data-lock]'), sc = e.target.closest('[data-secret]');
      if (d) { dir = d.dataset.dir; L3X.sfx.click(); draw(); }
      if (up) { dir = '/'; draw(); }
      if (lk) { L3X.sfx.error(); body.querySelector('.arch-out').innerHTML = `<p class="mono" style="color:var(--warn);font-size:12px">ACCESS DENIED · ${tx('se abre con 6 descubrimientos', 's’obre amb 6 descobertes', 'opens with 6 discoveries')} (${L3X.found.size}/6)</p>`; }
      if (sc) {
        const o = body.querySelector('.arch-out');
        if (sc.dataset.secret === 'backrooms') return L3X.goBackrooms();
        if (sc.dataset.secret === 'themes') { ['ssj', 'atleti', 'kuromi'].forEach(k => L3X.store.set('theme-' + k, true)); o.innerHTML = `<p class="mono" style="font-size:12px;color:var(--ok)">+3 ${tx('temas ocultos añadidos a Ajustes', 'temes ocults afegits a Ajustos', 'hidden themes added to Settings')}: ssj · atleti · kuromi</p>`; L3X.sfx.secret(); return; }
        o.innerHTML = `<pre class="sysinfo">${esc(tx(
          'L3X — ARCHIVO SECRETO\n\nEsta web empezó como un currículum estático.\nLuego tuvo tema claro y oscuro. Luego una galería de 15 servidores.\nUn día uno de esos servidores dejó de responder: el #12.\nSe retiró el enlace, pero el hueco se quedó.\n\nDicen que si insistes con él, se abre una puerta.\nDicen que si escribes noclip, te caes a través del suelo.\n\n— L3X',
          'L3X — ARXIU SECRET\n\nAquesta web va començar com un currículum estàtic.\nDesprés va tenir tema clar i fosc. Després una galeria de 15 servidors.\nUn dia un d’aquells servidors va deixar de respondre: el #12.\nEs va retirar l’enllaç, però el forat s’hi va quedar.\n\nDiuen que si hi insisteixes, s’obre una porta.\nDiuen que si escrius noclip, caus a través del terra.\n\n— L3X',
          'L3X — SECRET ARCHIVE\n\nThis site started as a static CV.\nThen it got light and dark themes. Then a gallery of 15 servers.\nOne day one of those servers stopped answering: #12.\nThe link was withdrawn, but the gap stayed.\n\nThey say if you keep pressing it, a door opens.\nThey say if you type noclip, you fall through the floor.\n\n— L3X'))}</pre>`;
      }
    });
  }
  if (name === 'arcade-app') {
    import('./sections.js').then(({ GAMES }) => {
      body.innerHTML = `<div class="app"><h2>ARCADE</h2><ul class="app-list">${GAMES.map(g => `<li><button type="button" data-game="${g.id}"><span class="ico" style="--h:${g.hue};width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:hsl(${g.hue} 70% 45%);color:#fff;font:700 11px var(--f-mono)">▶</span><span><b>${g.name}</b><small>${esc(t(g.d))}</small></span></button></li>`).join('')}</ul></div>`;
    });
    body.addEventListener('click', e => { const b = e.target.closest('[data-game]'); if (b) L3X.open('game', b.dataset.game); });
  }
  body.addEventListener('click', e => { const g = e.target.closest('[data-goto]'); if (g) { close(); L3X.goto(g.dataset.goto); } });
}
