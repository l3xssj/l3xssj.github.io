/* ════════════════════════════════════════════════════════════════════════
   L3X — CORE RUNTIME
   Ajustes · sonido · intro · cursor · HUD/dock · capítulos · Command Center ·
   descubrimientos · secretos · escribir-para-viajar. Los módulos pesados
   (OS, terminal, arcade, escena, frecuencia) se cargan bajo demanda.
   ════════════════════════════════════════════════════════════════════════ */
import { t, setLang, getLang, applyI18n } from './i18n.js';
import { configure as configureAudio, sfx, getCtx, getMaster } from './sound.js';
import { DISCOVERIES, DISCORD, PROJECTS, SERVICES, SOCIALS, LINKS } from './data.js';

const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem('l3x:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('l3x:' + k, JSON.stringify(v)); } catch (e) {} },
};
const sysReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
if (coarse) root.classList.add('coarse');

/* ───────────── AJUSTES ───────────── */
const DEFAULTS = { theme: 'midnight', mode: 'experimental', lang: root.lang, sound: false, sfx: true, ambient: false, volume: .6,
  fx: { grain: true, glow: true, motion: true, cursor: true, grid: true, glitch: true, transitions: true, telemetry: true },
  intensity: 1, reduced: null, contrast: false, large: false, intro: true };
const saved = store.get('settings', {});
const S = { ...DEFAULTS, ...saved, fx: { ...DEFAULTS.fx, ...(saved.fx || {}) } };
S.lang = root.lang;

export const L3X = window.L3X = {
  S, store, t, sfx, $, $$,
  get reduced() { return S.reduced ?? sysReduced; },
  set, unlock, toast, open, goto, copy, announce, glitch, applySettings, getLang,
  core: null, os: null,
  audio: { ctx: getCtx, out: getMaster },
};

function set(patch, silent) {
  for (const k in patch) {
    if (k === 'fx') Object.assign(S.fx, patch.fx); else S[k] = patch[k];
  }
  store.set('settings', S);
  applySettings();
  if (!silent) document.dispatchEvent(new CustomEvent('l3x:settings', { detail: patch }));
}

function applySettings() {
  const secret = ['ssj', 'atleti', 'kuromi'];
  root.dataset.theme = S.theme;
  root.dataset.mode = S.mode;
  root.classList.toggle('reduced', L3X.reduced || S.mode === 'minimal');
  root.classList.toggle('contrast', !!S.contrast);
  root.classList.toggle('large', !!S.large);
  root.classList.toggle('ssj-aura', S.theme === 'ssj' && S.fx.glow);
  for (const k in S.fx) root.classList.toggle('fx-off-' + k, !S.fx[k]);
  const cursorOn = S.fx.cursor && !coarse && S.mode !== 'minimal' && S.mode !== 'classic';
  root.classList.toggle('has-cursor', cursorOn);
  configureAudio({ enabled: S.sound, sfx: S.sfx, ambient: S.ambient, volume: S.volume });
  const sb = $('#sound-btn'); if (sb) sb.setAttribute('aria-pressed', String(!!S.sound));
  $$('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === getLang())));
  if (L3X.core) {
    L3X.core.recolor();
    L3X.core.setIntensity(S.intensity);
    L3X.core.setReduced(L3X.reduced);
    (S.mode === 'minimal') ? L3X.core.stop() : L3X.core.play();
  }
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim() || '#050507';
  if (secret.includes(S.theme)) document.body.dataset.secretTheme = S.theme; else delete document.body.dataset.secretTheme;
}

/* ───────────── UTILIDADES UI ───────────── */
function announce(msg) { const el = $('#sr-announce'); if (el) { el.textContent = ''; setTimeout(() => (el.textContent = msg), 30); } }
function toast(msg, { icon = 'L3X', label = '', cls = '', ms = 3600 } = {}) {
  const wrap = document.querySelector('.os .os-note') || $('#toasts');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'toast ' + cls;
  el.innerHTML = `<span class="t-ico">${icon}</span><div>${label ? `<small>${label}</small>` : ''}<span class="t-msg"></span></div>`;
  el.querySelector('.t-msg').textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, ms);
}
async function copy(text, btn) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (er) {} ta.remove();
  }
  if (ok) {
    sfx.notify(); toast(text, { icon: '✓', label: t('ui.copied').toUpperCase() });
    if (btn) { btn.classList.add('copied'); setTimeout(() => btn.classList.remove('copied'), 1600); }
    announce(t('ui.copied'));
  } else toast(text, { icon: '!', label: 'COPY' });
  return ok;
}
function glitch() {
  if (L3X.reduced || !S.fx.glitch) return;
  const g = $('.glitch-flash'); g.classList.remove('on'); void g.offsetWidth; g.classList.add('on');
}
function goto(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  closeLayers();
  if (L3X.os?.isOpen?.() && L3X.os.mode === 'desktop') L3X.os.close();
  el.scrollIntoView({ behavior: L3X.reduced ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', hash);
}

/* ───────────── DESCUBRIMIENTOS ───────────── */
const found = new Set(store.get('disc', []));
function unlock(id) {
  if (found.has(id)) return false;
  const d = DISCOVERIES.find(x => x.id === id); if (!d) return false;
  found.add(id); store.set('disc', [...found]);
  sfx.secret();
  toast(d.name, { icon: String(found.size).padStart(2, '0'), label: `${t('ui.discovery')} ${String(found.size).padStart(2, '0')} / ${DISCOVERIES.length}`, cls: 'disc', ms: 4200 });
  updateTelemetry();
  document.dispatchEvent(new CustomEvent('l3x:unlock', { detail: id }));
  return true;
}
L3X.found = found;

/* ───────────── LAZY MODULES ───────────── */
const lazy = {};
const load = name => (lazy[name] ||= import(`./${name}.js`));
async function open(what, arg) {
  sfx.open();
  if (what === 'os') { const m = await load('os'); L3X.os = m.os; return m.os.boot(arg); }
  if (what === 'terminal' || what.endsWith('.exe') || ['about', 'projects', 'discord', 'services', 'system', 'contact', 'media', 'settings-app', 'archive', 'arcade-app'].includes(what)) {
    const m = await load('os'); L3X.os = m.os; return m.os.app(what, arg);
  }
  if (what === 'game') { const m = await load('arcade'); return m.play(arg); }
  if (what === 'palette') return openPalette();
  if (what === 'settings') return openSettings();
}

/* ═════════════ BOOT / INTRO ═════════════ */
async function boot() {
  const booting = root.classList.contains('booting');
  const visits = store.get('visits', 0) + 1; store.set('visits', visits);
  const tasks = [];
  // recursos críticos reales
  tasks.push(document.fonts?.ready || Promise.resolve());
  tasks.push(initScene());
  if (!booting) { await Promise.all(tasks); revealSite(false); return; }

  const el = $('#boot'), log = $('#boot-log'), bar = $('#boot-bar'), status = $('#boot-status');
  const lines = [];
  const h = new Date().getHours();
  const greet = { es: h < 6 ? 'TURNO DE NOCHE' : h < 14 ? 'BUENOS DÍAS' : h < 21 ? 'BUENAS TARDES' : 'BUENAS NOCHES', ca: h < 6 ? 'TORN DE NIT' : h < 14 ? 'BON DIA' : h < 21 ? 'BONA TARDA' : 'BONA NIT', en: h < 6 ? 'NIGHT SHIFT' : h < 14 ? 'GOOD MORNING' : h < 21 ? 'GOOD AFTERNOON' : 'GOOD EVENING' }[getLang()];
  const variant = visits > 1
    ? [`<b>L3X</b> reconnecting… visit #${String(visits).padStart(3, '0')}`, `discoveries on record: <i>${String(found.size).padStart(2, '0')}/${DISCOVERIES.length}</i>`]
    : [`<b>L3X</b> environment v4.0 // ${greet}`, `new signal detected from ${navigator.platform || 'unknown host'}`];
  const steps = [...variant, 'mounting /identity /projects /communities', 'loading typefaces… ', 'compiling core shader… ', `indexing ${DISCORD.filter(d => d.code).length + 1} communities · ${PROJECTS.length} projects · ${SERVICES.length} services`, 'handshake <i>OK</i>'];
  let skip = false, done = 0;
  const skipNow = () => { skip = true; };
  $('#boot-skip').addEventListener('click', skipNow);
  el.addEventListener('click', skipNow);
  const onKey = e => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skipNow(); };
  addEventListener('keydown', onKey);
  requestAnimationFrame(() => el.classList.add('s1'));
  const total = tasks.length + steps.length;
  const tick = () => { done++; bar.style.width = Math.min(100, done / total * 100) + '%'; };
  tasks.forEach(p => p.then(tick, tick));
  const wait = ms => new Promise(r => setTimeout(r, skip ? 0 : ms));
  for (const s of steps) {
    if (skip) break;
    lines.push(s); log.innerHTML = lines.slice(-6).join('\n'); tick();
    await wait(170);
    if (lines.length === 3) el.classList.add('s2');
  }
  await Promise.all(tasks);
  bar.style.width = '100%';
  status.textContent = 'WELCOME TO THE L3X ENVIRONMENT';
  el.classList.add('s3');
  await wait(650);
  removeEventListener('keydown', onKey);
  el.classList.add('out');
  sessionStorage.setItem('l3x:booted', '1');
  setTimeout(() => { root.classList.remove('booting'); el.remove(); }, L3X.reduced ? 0 : 850);
  revealSite(true);
}
function revealSite(fromBoot) {
  root.classList.remove('booting');
  unlock('first-contact');
  if (S.mode === 'workspace') setTimeout(() => open('os'), fromBoot ? 900 : 200);
  if (S.sound) sfx.startup();
}

async function initScene() {
  const c = $('#core');
  if (!c || S.mode === 'minimal') return;
  /* el núcleo WebGL se crea cuando la página ya ha cargado: el texto aparece primero */
  const run = async () => {
    try {
      const { initCore } = await load('scene');
      L3X.core = initCore(c, { intensity: S.intensity, reduced: L3X.reduced });
    } catch (e) { root.classList.add('no-webgl'); }
  };
  if (document.readyState === 'complete') run();
  else addEventListener('load', () => setTimeout(run, 60), { once: true });
}

/* ═════════════ CURSOR ═════════════ */
function initCursor() {
  if (coarse) return;
  const cur = $('.cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring'), label = $('.cursor-label');
  cur.classList.add('is-hidden');
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0, target = null;
  const loop = () => {
    rx += (x - rx) * .2; ry += (y - ry) * .2;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    raf = Math.abs(x - rx) + Math.abs(y - ry) > .3 ? requestAnimationFrame(loop) : 0;
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    cur.classList.remove('is-hidden');
    dot.style.transform = `translate(${x}px,${y}px)`;
    if (!raf) raf = requestAnimationFrame(loop);
    const el = e.target.closest?.('[data-cursor],a,button,input,textarea,select,label,[role="button"],summary');
    if (el === target) return;
    target = el;
    cur.className = 'cursor';
    label.textContent = '';
    if (!el) return;
    if (el.matches('input:not([type=checkbox]):not([type=range]),textarea,.term-input')) cur.classList.add('is-text');
    else if (el.dataset.cursor) { cur.classList.add('is-label'); label.textContent = el.dataset.cursor; }
    else cur.classList.add('is-link');
  }, { passive: true });
  addEventListener('pointerdown', () => cur.classList.add('is-down'));
  addEventListener('pointerup', () => cur.classList.remove('is-down'));
  document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => cur.classList.remove('is-hidden'));
}

/* ═════════════ CAPÍTULOS / HUD / DOCK / TELEMETRÍA ═════════════ */
const visited = new Set([0]);
const t0 = Date.now();
function updateTelemetry() {
  const s = Math.floor((Date.now() - t0) / 1000);
  const tm = $('#tm-time'); if (tm) tm.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const tc = $('#tm-ch'); if (tc) tc.textContent = `${visited.size}/9`;
  const td = $('#tm-disc'); if (td) td.textContent = `${String(found.size).padStart(2, '0')}/${DISCOVERIES.length}`;
}
function initChapters() {
  // capítulos principales (00–08) y subcapítulos (.ch-sub) que heredan el número del anterior
  const all = $$('.ch');
  const chs = all.filter(c => !c.classList.contains('ch-sub'));
  const idxOf = new Map(); let cur = 0;
  all.forEach(c => { if (!c.classList.contains('ch-sub')) cur = chs.indexOf(c); idxOf.set(c, cur); });
  const links = $$('.dock a[data-ch]');
  const num = $('#hud-num'), name = $('#hud-name'), prog = $('#hud-progress');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const i = idxOf.get(e.target);
      num.textContent = String(i).padStart(2, '0');
      name.textContent = e.target.dataset.chName;
      document.documentElement.classList.toggle('past-entry', i > 0);
      links.forEach(l => { const on = +l.dataset.ch === i; l.classList.toggle('is-active', on); if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
      if (!visited.has(i)) { visited.add(i); updateTelemetry(); if (visited.size === chs.length) unlock('traveler'); }
      document.dispatchEvent(new CustomEvent('l3x:chapter', { detail: { i, id: e.target.id } }));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  all.forEach(c => io.observe(c));
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.width = (scrollY / Math.max(1, max) * 100) + '%';
      ticking = false;
    });
  }, { passive: true });
  setInterval(updateTelemetry, 1000);
  $('[data-scroll-top]')?.addEventListener('click', () => goto('#entrada'));
  links.forEach(l => l.addEventListener('click', () => sfx.click()));
}

/* revelado progresivo */
function initReveal() {
  const sel = '.ch-head, .identity-grid > *, .pillars, .universe, .lab-card, .dc-controls, .procs, .flow li, .diag, .faq, .gitlog, .stack > *, .cab, .freq, .mailblock, .connect-grid > *, .dc-bridge, .pf-card, .pf-side > *, .pf-skills-head, .sg, .pf-self, .mw, .cr-card, .purpose';
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  const scan = () => $$(sel).forEach((el, i) => { if (el.classList.contains('rv')) return; el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  scan();
  document.addEventListener('l3x:rendered', scan);
}

/* botones magnéticos */
function initMagnetic() {
  if (coarse) return;
  document.addEventListener('pointermove', e => {
    const b = e.target.closest?.('.magnetic');
    $$('.magnetic.is-mag').forEach(m => { if (m !== b) { m.classList.remove('is-mag'); m.style.setProperty('--bx', '0px'); m.style.setProperty('--by', '0px'); } });
    if (!b || L3X.reduced) return;
    const r = b.getBoundingClientRect();
    b.classList.add('is-mag');
    b.style.setProperty('--bx', ((e.clientX - r.left - r.width / 2) * .25) + 'px');
    b.style.setProperty('--by', ((e.clientY - r.top - r.height / 2) * .35) + 'px');
  }, { passive: true });
}

/* ═════════════ HERO ═════════════ */
function initHero() {
  const hero = $('.ch-entry');
  $$('[data-split]').forEach(el => {
    const txt = el.textContent; el.textContent = '';
    [...txt].forEach(c => { const s = document.createElement('span'); s.className = 'ch-c'; s.textContent = c; el.appendChild(s); });
  });
  const chars = $$('.hero-title .ch-c');
  let raf = 0, px = -1e4, py = -1e4;
  const apply = () => {
    raf = 0;
    chars.forEach(c => {
      const r = c.getBoundingClientRect();
      const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
      const p = Math.max(0, 1 - d / 380);
      const wide = c.closest('.ht-a');
      c.style.fontStretch = (wide ? 125 - p * 60 : 62 + p * 60) + '%';
      c.style.transform = `translateY(${-p * 8}px)`;
    });
  };
  if (!coarse) hero.addEventListener('pointermove', e => { if (L3X.reduced || S.mode === 'minimal') return; px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(apply); });
  hero.addEventListener('pointerleave', () => { px = py = -1e4; if (!raf) raf = requestAnimationFrame(apply); });

  // el núcleo: tocar = pulso; tres toques seguidos = portal a L3X OS
  const hit = $('#core-hit'), hint = $('.hero-hint');
  let charge = 0, timer = 0;
  const base = hint?.textContent;
  hit.addEventListener('click', e => {
    L3X.core?.pulse(.9);
    sfx.blip(charge * 4);
    unlock('core');
    charge++;
    clearTimeout(timer); timer = setTimeout(() => { charge = 0; if (hint) hint.textContent = base; }, 1800);
    if (hint) hint.textContent = `CORE CHARGE ${'▮'.repeat(charge)}${'▯'.repeat(Math.max(0, 3 - charge))}`;
    if (charge >= 3) {
      charge = 0; glitch(); sfx.whoosh();
      const r = hit.getBoundingClientRect();
      open('os', { x: (r.left + r.width / 2) / innerWidth * 100, y: (r.top + r.height / 2) / innerHeight * 100 });
    }
  });
}

/* ═════════════ COMMAND CENTER (Ctrl+K) ═════════════ */
const recent = store.get('recent', []);
function commands() {
  const L = getLang();
  const sec = (id, n, label, kw) => ({ g: 'SECTIONS', ico: n, label, kw, run: () => goto('#' + id) });
  const list = [
    sec('entrada', '00', { es: 'Ir a inicio', ca: 'Anar a l’inici', en: 'Go home' }[L], 'home inicio entry top'),
    sec('identidad', '01', { es: 'Sobre mí', ca: 'Sobre mi', en: 'About me' }[L], 'about sobre identidad quien whoami'),
    sec('perfil', '02', { es: 'Perfil profesional en 30 s', ca: 'Perfil professional en 30 s', en: 'Professional profile in 30 s' }[L], 'perfil profile cv formacion education skills habilidades idiomas empresa recruiter'),
    sec('laboratorio', '03', { es: 'Mi trabajo: proyectos', ca: 'La meva feina: projectes', en: 'My work: projects' }[L], 'projects proyectos lab trabajo work'),
    sec('comunidades', '03B', { es: 'Las 14 comunidades de Discord', ca: 'Les 14 comunitats de Discord', en: 'The 14 Discord communities' }[L], 'discord comunidades servers'),
    sec('sistemas', '04', { es: 'Lo que puedo hacer', ca: 'El que puc fer', en: 'What I can do' }[L], 'services servicios pc ayuda faq diagnostico'),
    sec('mi-mundo', '05', { es: 'Mi mundo digital', ca: 'El meu món digital', en: 'My digital world' }[L], 'mundo world hobbies intereses gaming simracing musica'),
    sec('mundo', 'W', 'L3X WORLD', 'world pistas tracks portal'),
    sec('universo', '05C', { es: 'Mapa del universo', ca: 'Mapa de l’univers', en: 'Universe map' }[L], 'map mapa universo nodes'),
    sec('creativo', '06', { es: 'Proyectos creativos', ca: 'Projectes creatius', en: 'Creative projects' }[L], 'youtube twitch streaming obs creativo creative'),
    sec('arcade', '06B', 'Arcade', 'games juegos arcade play'),
    sec('frecuencia', 'FQ', 'Frequency Lab', 'music musica visualizer sequencer techno'),
    sec('trayectoria', '07', { es: 'Mi trayectoria', ca: 'La meva trajectòria', en: 'My journey' }[L], 'journey trayectoria timeline camino historia'),
    ...[['comunidades.html', { es: 'Página: las 14 comunidades', ca: 'Pàgina: les 14 comunitats', en: 'Page: the 14 communities' }], ['mi-mundo.html', { es: 'Página: mi mundo digital', ca: 'Pàgina: el meu món digital', en: 'Page: my digital world' }], ['creativo.html', { es: 'Página: proyectos creativos', ca: 'Pàgina: projectes creatius', en: 'Page: creative projects' }], ['trayectoria.html', { es: 'Página: mi trayectoria', ca: 'Pàgina: la meva trajectòria', en: 'Page: my journey' }], ['sobre-l3x.html', { es: 'Página: sobre mí', ca: 'Pàgina: sobre mi', en: 'Page: about me' }], ['proyectos.html', { es: 'Página: proyectos', ca: 'Pàgina: projectes', en: 'Page: projects' }]].map(([u, l]) => ({ g: 'PAGES', ico: '↗', label: l[L], kw: 'page pagina ' + u, run: () => { location.href = u; } })),
    sec('conexion', '08', { es: 'Contacto', ca: 'Contacte', en: 'Contact' }[L], 'contact contacto email mail'),
    { g: 'SYSTEM', ico: 'OS', label: { es: 'Arrancar L3X OS', ca: 'Arrencar L3X OS', en: 'Boot L3X OS' }[L], kw: 'os desktop escritorio workspace', run: () => open('os') },
    { g: 'SYSTEM', ico: '>_', label: { es: 'Abrir terminal', ca: 'Obrir terminal', en: 'Open terminal' }[L], kw: 'terminal shell console cli', run: () => open('terminal') },
    { g: 'SYSTEM', ico: '⚙', label: t('ui.settings'), kw: 'settings ajustes config accesibilidad', run: () => open('settings') },
    { g: 'SYSTEM', ico: '@', label: { es: 'Copiar email', ca: 'Copiar correu', en: 'Copy email' }[L], kw: 'copy email mail correo', run: () => copy(LINKS.email) },
    { g: 'SYSTEM', ico: 'CV', label: { es: 'Descargar CV (PDF)', ca: 'Descarregar CV (PDF)', en: 'Download CV (PDF)' }[L], kw: 'cv curriculum pdf resume', run: () => { const a = document.createElement('a'); a.href = L === 'en' ? LINKS.cvEn : LINKS.cv; a.download = ''; a.click(); } },
    { g: 'SYSTEM', ico: 'IN', label: { es: 'Presentación profesional online', ca: 'Presentació professional en línia', en: 'Online professional profile' }[L], kw: 'perfil profile presentacion english cv', run: () => { location.href = LINKS.profile + (L === 'es' ? '' : '?lang=' + L); } },
    { g: 'SYSTEM', ico: S.sound ? '♪' : '∅', label: S.sound ? { es: 'Silenciar sonido', ca: 'Silenciar so', en: 'Mute sound' }[L] : { es: 'Activar sonido', ca: 'Activar so', en: 'Enable sound' }[L], kw: 'sound sonido audio mute', run: () => set({ sound: !S.sound }) },
    ...['midnight', 'violet', 'mono', 'aurora', 'terminal', 'minimal', 'halftone'].map(th => ({ g: 'THEMES', ico: '◐', label: `Theme: ${th}`, kw: 'theme tema ' + th, run: () => set({ theme: th }) })),
    ...[['es', 'Español'], ['ca', 'Català'], ['en', 'English']].map(([c, n]) => ({ g: 'LANGUAGE', ico: c.toUpperCase(), label: n, kw: 'language idioma lang ' + c, run: () => changeLang(c) })),
    ...[['classic', 'Portfolio / Classic'], ['experimental', 'Experimental'], ['workspace', 'Workspace (L3X OS)'], ['minimal', 'Minimal']].map(([m, n]) => ({ g: 'MODES', ico: '◇', label: 'Mode: ' + n, kw: 'mode modo ' + m, run: () => { set({ mode: m }); if (m === 'workspace') open('os'); } })),
    ...PROJECTS.map(p => ({ g: 'PROJECTS', ico: p.code.slice(-3), label: t(p.title), kw: 'project proyecto ' + p.tags.join(' '), run: () => { goto('#laboratorio'); setTimeout(() => document.dispatchEvent(new CustomEvent('l3x:project', { detail: p.id })), 500); } })),
    ...DISCORD.filter(d => d.code).map(d => ({ g: 'DISCORD', img: d.icon, label: d.name, kw: 'discord server ' + d.channel + ' ' + d.features.join(' '), hint: 'discord.com/' + d.code, run: () => window.open(d.url, '_blank', 'noopener') })),
    ...SERVICES.map(s => ({ g: 'SERVICES', ico: s.pid, label: t(s.title), kw: 'service servicio', run: () => { goto('#sistemas'); setTimeout(() => document.dispatchEvent(new CustomEvent('l3x:service', { detail: s.id })), 500); } })),
    ...SOCIALS.map(s => ({ g: 'SOCIAL', ico: s.label.slice(0, 2).toUpperCase(), label: s.label, hint: s.handle, kw: 'social red ' + s.id, run: () => window.open(s.url, '_blank', 'noopener') })),
    ...['glitch', 'arcade', 'breach', 'memory', 'reaction', 'challenge'].map(g => ({ g: 'GAMES', ico: '▶', label: { glitch: 'Glitch Runner', arcade: 'Arcade', breach: 'System Breach', memory: 'Memory Grid', reaction: 'Reaction Test', challenge: 'Terminal Challenge' }[g], kw: 'game juego play ' + g, run: () => (g === 'arcade' ? goto('#arcade') : open('game', g)) })),
  ];
  return list;
}
function score(q, s) {
  s = s.toLowerCase(); q = q.toLowerCase().trim();
  if (!q) return 1;
  if (s.includes(q)) return 100 - s.indexOf(q);
  let i = 0, sc = 0;
  for (const c of s) { if (c === q[i]) { i++; sc += 2; } }
  return i === q.length ? sc : 0;
}
function openPalette() {
  const layer = $('#layer-palette');
  if (!layer.hidden) return closeLayers();
  closeLayers();
  const lastFocus = document.activeElement;
  layer.hidden = false;
  layer.innerHTML = `<div class="veil"></div><div class="palette" role="dialog" aria-modal="true" aria-label="Command Center">
    <div class="pal-input"><span>⌘</span><input type="text" role="combobox" aria-expanded="true" aria-controls="pal-list" aria-autocomplete="list" placeholder="${t('ui.search')}" /></div>
    <ul class="pal-list" id="pal-list" role="listbox"></ul>
    <div class="pal-foot"><span>↑↓ navegar</span><span>↵ ejecutar</span><span>esc cerrar</span></div></div>`;
  const input = $('input', layer), ul = $('ul', layer);
  const all = commands();
  let items = [], sel = 0;
  const render = () => {
    const q = input.value;
    if (!q) {
      const rec = recent.map(r => all.find(c => c.label === r)).filter(Boolean).map(c => ({ ...c, g: 'RECENT' }));
      items = [...rec, ...all.filter(c => ['SECTIONS', 'SYSTEM'].includes(c.g))];
    } else items = all.map(c => ({ c, s: Math.max(score(q, c.label), score(q, c.kw || '') * .8, score(q, c.g) * .5) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 40).map(x => x.c);
    sel = Math.min(sel, Math.max(0, items.length - 1));
    if (!items.length) { ul.innerHTML = `<li class="pal-empty">${t('ui.noresults')}</li>`; return; }
    let g = '', html = '';
    items.forEach((c, i) => {
      if (c.g !== g) { g = c.g; html += `<li class="pal-group" role="presentation">${g}</li>`; }
      html += `<li class="pal-item" role="option" id="pi-${i}" data-i="${i}" aria-selected="${i === sel}"><span class="pi-ico">${c.img ? `<img src="${c.img}" alt="" loading="lazy">` : c.ico}</span><b></b>${c.hint ? `<small></small>` : ''}</li>`;
    });
    ul.innerHTML = html;
    $$('.pal-item', ul).forEach(li => { const c = items[li.dataset.i]; li.querySelector('b').textContent = c.label; if (c.hint) li.querySelector('small').textContent = c.hint; });
    input.setAttribute('aria-activedescendant', 'pi-' + sel);
    $('#pi-' + sel, ul)?.scrollIntoView({ block: 'nearest' });
  };
  const run = i => {
    const c = items[i]; if (!c) return;
    const idx = recent.indexOf(c.label); if (idx > -1) recent.splice(idx, 1);
    recent.unshift(c.label); recent.length = Math.min(recent.length, 5); store.set('recent', recent);
    closeLayers(); sfx.click(); c.run();
  };
  input.addEventListener('input', () => { sel = 0; render(); sfx.type(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % items.length; render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + items.length) % items.length; render(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    else if (e.key === 'Tab') e.preventDefault();
  });
  ul.addEventListener('click', e => { const li = e.target.closest('.pal-item'); if (li) run(+li.dataset.i); });
  ul.addEventListener('pointermove', e => { const li = e.target.closest('.pal-item'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; $$('.pal-item', ul).forEach(x => x.setAttribute('aria-selected', String(+x.dataset.i === sel))); } });
  $('.veil', layer).addEventListener('click', closeLayers);
  layer._restore = lastFocus;
  render(); input.focus();
}

/* ═════════════ AJUSTES ═════════════ */
export function renderSettings(box, { inOS = false } = {}) {
  const L = getLang();
  const tx = (es, ca, en) => ({ es, ca, en })[L];
  const themes = [['midnight', '#050507', '#b69cff'], ['violet', '#0a0614', '#d4b8ff'], ['mono', '#050507', '#ffffff'], ['aurora', '#03080b', '#7cf0d8'], ['terminal', '#020602', '#4dff7a'], ['minimal', '#f3f2ee', '#5b2fd1'], ['halftone', '#f2f1ee', '#e0141e']];
  const secret = [['ssj', '#070500', '#ffd23f'], ['atleti', '#0a0405', '#e30613'], ['kuromi', '#08050a', '#ff8ad8']].filter(([k]) => store.get('theme-' + k, false));
  const tog = (k, label, val, path) => `<label class="toggle"><span>${label}</span><input type="checkbox" data-k="${k}" ${path ? `data-path="${path}"` : ''} ${val ? 'checked' : ''}></label>`;
  const modes = [['classic', 'Portfolio', tx('Limpio y directo, sin intro.', 'Net i directe, sense intro.', 'Clean and direct, no intro.')], ['experimental', 'Experimental', tx('Todo encendido.', 'Tot encès.', 'Everything on.')], ['workspace', 'Workspace', tx('Arranca en L3X OS.', 'Arrenca a L3X OS.', 'Boots into L3X OS.')], ['minimal', 'Minimal', tx('Sin efectos ni 3D.', 'Sense efectes ni 3D.', 'No effects, no 3D.')]];
  box.innerHTML = `
    <section class="set-sec"><h3>${tx('EXPERIENCIA', 'EXPERIÈNCIA', 'EXPERIENCE')}</h3><div class="modes">${modes.map(([k, n, d]) => `<button type="button" class="mode-btn" data-mode="${k}" aria-pressed="${S.mode === k}"><b>${n}</b><small>${d}</small></button>`).join('')}</div></section>
    <section class="set-sec"><h3>${tx('TEMAS', 'TEMES', 'THEMES')}</h3><div class="themes">${[...themes, ...secret].map(([k, b, a]) => `<button type="button" class="theme-sw" data-theme="${k}" aria-pressed="${S.theme === k}"><i style="background:linear-gradient(135deg,${b} 55%,${a} 55%)"></i><span>${k.toUpperCase()}</span></button>`).join('')}</div>
      ${secret.length < 3 ? `<p class="muted" style="font-size:12px;margin:10px 0 0">+ ${3 - secret.length} ${tx('temas ocultos', 'temes ocults', 'hidden themes')}</p>` : ''}</section>
    <section class="set-sec"><h3>${tx('EFECTOS VISUALES', 'EFECTES VISUALS', 'VISUAL EFFECTS')}</h3>
      ${tog('grain', tx('Grano digital', 'Gra digital', 'Digital grain'), S.fx.grain, 'fx')}
      ${tog('glow', tx('Brillo y aura', 'Brillantor i aura', 'Glow & aura'), S.fx.glow, 'fx')}
      ${tog('motion', tx('Movimiento de fondo', 'Moviment de fons', 'Background motion'), S.fx.motion, 'fx')}
      ${tog('cursor', tx('Cursor personalizado', 'Cursor personalitzat', 'Custom cursor'), S.fx.cursor, 'fx')}
      ${tog('grid', tx('Rejillas', 'Graelles', 'Grids'), S.fx.grid, 'fx')}
      ${tog('glitch', 'Glitch', S.fx.glitch, 'fx')}
      ${tog('telemetry', tx('Telemetría local', 'Telemetria local', 'Local telemetry'), S.fx.telemetry, 'fx')}
      <label class="range"><span>${tx('Intensidad 3D', 'Intensitat 3D', '3D intensity')}</span><input type="range" min="0.4" max="1.6" step="0.2" value="${S.intensity}" data-k="intensity"></label></section>
    <section class="set-sec"><h3>${tx('ACCESIBILIDAD', 'ACCESSIBILITAT', 'ACCESSIBILITY')}</h3>
      ${tog('reduced', tx('Reducir movimiento', 'Reduir moviment', 'Reduce motion'), L3X.reduced)}
      ${tog('contrast', tx('Alto contraste', 'Alt contrast', 'High contrast'), S.contrast)}
      ${tog('large', tx('Texto más grande', 'Text més gran', 'Larger text'), S.large)}
      ${tog('intro', tx('Mostrar intro al entrar', 'Mostrar intro en entrar', 'Show intro on entry'), S.intro)}</section>
    <section class="set-sec"><h3>AUDIO</h3>
      ${tog('sound', tx('Sonido (maestro)', 'So (mestre)', 'Sound (master)'), S.sound)}
      ${tog('sfx', tx('Efectos de interfaz', 'Efectes d’interfície', 'Interface effects'), S.sfx)}
      ${tog('ambient', tx('Ambiente', 'Ambient', 'Ambient'), S.ambient)}
      <label class="range"><span>${tx('Volumen', 'Volum', 'Volume')}</span><input type="range" min="0" max="1" step="0.05" value="${S.volume}" data-k="volume"></label></section>
    <section class="set-sec"><h3>${tx('IDIOMA', 'IDIOMA', 'LANGUAGE')}</h3><div class="seg">${['es', 'ca', 'en'].map(l => `<button type="button" data-setlang="${l}" aria-pressed="${L === l}">${l.toUpperCase()}</button>`).join('')}</div></section>
    <section class="set-sec"><h3>${tx('DESCUBRIMIENTOS', 'DESCOBERTES', 'DISCOVERIES')} · ${String(found.size).padStart(2, '0')} / ${DISCOVERIES.length}</h3>
      <ul class="disc-list">${DISCOVERIES.map(d => `<li class="${found.has(d.id) ? 'got' : ''}"><span>${found.has(d.id) ? d.name : '??? ???'}</span><small>${found.has(d.id) ? '' : t(d.hint)}</small></li>`).join('')}</ul>
      <p class="muted" style="font-size:12px;margin-top:10px">${tx('Se guardan solo en este navegador. Nada sale de aquí.', 'Es desen només en aquest navegador. Res no surt d’aquí.', 'Stored only in this browser. Nothing leaves it.')}</p>
      <button type="button" class="btn btn-ghost btn-sm" data-reset>${tx('Restablecer todo', 'Restablir-ho tot', 'Reset everything')}</button></section>`;
  box.addEventListener('change', e => {
    const i = e.target; if (!i.dataset.k) return;
    const k = i.dataset.k, v = i.type === 'checkbox' ? i.checked : +i.value;
    sfx.click();
    if (i.dataset.path === 'fx') set({ fx: { [k]: v } }); else set({ [k]: v });
    if (k === 'sound' && v) sfx.startup();
  });
  box.addEventListener('click', e => {
    const m = e.target.closest('[data-mode]'), th = e.target.closest('[data-theme]'), lg = e.target.closest('[data-setlang]');
    if (m) { set({ mode: m.dataset.mode }); if (m.dataset.mode === 'workspace' && !inOS) open('os'); renderSettings(box, { inOS }); }
    if (th) { set({ theme: th.dataset.theme }); renderSettings(box, { inOS }); }
    if (lg) { changeLang(lg.dataset.setlang); renderSettings(box, { inOS }); }
    if (e.target.closest('[data-reset]')) { ['settings', 'disc', 'recent', 'theme-ssj', 'theme-atleti', 'theme-kuromi'].forEach(k => localStorage.removeItem('l3x:' + k)); Object.keys(localStorage).filter(k => k.startsWith('l3x:best')).forEach(k => localStorage.removeItem(k)); location.reload(); }
  }, { once: false });
}
function openSettings() {
  const layer = $('#layer-settings');
  if (!layer.hidden) return closeLayers();
  closeLayers();
  layer._restore = document.activeElement;
  layer.hidden = false;
  layer.innerHTML = `<div class="veil"></div><aside class="settings" role="dialog" aria-modal="true" aria-labelledby="set-t"><div class="set-head"><h2 id="set-t">L3X · SYSTEM SETTINGS</h2><button type="button" class="icon-btn" data-close aria-label="${t('ui.close')}">✕</button></div><div class="set-body"></div></aside>`;
  const box = $('.set-body', layer);
  renderSettings(box);
  $('.veil', layer).addEventListener('click', closeLayers);
  $('[data-close]', layer).addEventListener('click', closeLayers);
  $('[data-close]', layer).focus();
}
function closeLayers() {
  ['#layer-palette', '#layer-settings', '#layer-detail'].forEach(s => {
    const l = $(s); if (!l || l.hidden) return;
    l.hidden = true; l.innerHTML = '';
    l._restore?.focus?.();
    document.dispatchEvent(new CustomEvent('l3x:layerclose', { detail: s }));
  });
}
L3X.closeLayers = closeLayers;

/* trampa de foco para diálogos */
document.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const dlg = [...document.querySelectorAll('.layer:not([hidden]) [role="dialog"]')].pop();
  if (!dlg) return;
  const f = [...dlg.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x => x.offsetParent !== null);
  if (!f.length) return;
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
});

function changeLang(l) {
  setLang(l); set({ lang: l }, true);
  const u = new URL(location.href); if (l === 'es') u.searchParams.delete('lang'); else u.searchParams.set('lang', l); history.replaceState(null, '', u);
  $$('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
}

/* ═════════════ TECLADO · SECRETOS · ESCRIBIR PARA VIAJAR ═════════════ */
const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
let kseq = [];
const TRAVEL = [
  [['inicio', 'home', 'entrada', 'entry', 'inici', 'top'], '#entrada'],
  [['mundo', 'world', 'mon', 'l3xworld', 'pistas', 'tracks'], '#mundo'],
  [['portal', 'puertas', 'doors', 'trama', 'halftone'], '#portal'],
  [['sobre', 'about', 'identidad', 'identity', 'identitat', 'lex', 'alex', 'yo', 'whoami'], '#identidad'],
  [['perfil', 'profile', 'cv', 'curriculum', 'resume', 'empresa'], '#perfil'],
  [['mimundo', 'hobbies', 'intereses', 'beyond'], '#mi-mundo'],
  [['creativo', 'creative', 'youtube', 'twitch', 'stream', 'obs'], '#creativo'],
  [['trayectoria', 'journey', 'camino', 'timeline', 'historia'], '#trayectoria'],
  [['mapa', 'map', 'universo', 'universe', 'univers', 'nodos', 'nodes'], '#universo'],
  [['proyectos', 'projects', 'projectes', 'lab', 'laboratorio'], '#laboratorio'],
  [['discord', 'comunidades', 'communities', 'comunitats', 'servers', 'servidores'], '#comunidades'],
  [['servicios', 'services', 'serveis', 'ayuda', 'help', 'pc', 'faq'], '#sistemas'],
  [['skills', 'habilidades', 'formacion', 'education', 'formacio', 'stack', 'saber'], '#perfil'],
  [['arcade', 'juegos', 'games', 'jocs', 'play'], '#arcade'],
  [['musica', 'music', 'techno', 'frecuencia', 'frequency', 'dj', 'seq'], '#frecuencia'],
  [['contacto', 'contact', 'contacte', 'email', 'mail', 'hola', 'hello'], '#conexion'],
];
const SECRETS = {
  ssj: () => { store.set('theme-ssj', true); set({ theme: 'ssj' }); glitch(); L3X.core?.pulse(2); unlock('ssj'); toast('SUPER L3X MODE', { icon: '⚡', label: 'POWER LEVEL > 9000' }); },
  noclip: () => goBackrooms(),
  atleti: () => { store.set('theme-atleti', true); set({ theme: 'atleti' }); toast('Aúpa Atleti', { icon: 'ATM', label: 'SECRET THEME' }); },
  kuromi: () => { store.set('theme-kuromi', true); set({ theme: 'kuromi' }); toast('kuromi mode', { icon: '♡', label: 'SECRET THEME' }); },
  terminal: () => open('terminal'), os: () => open('os'), settings: () => open('settings'), ajustes: () => open('settings'),
  matrix: async () => (await load('os')).matrix(),
};
export function goBackrooms() { unlock('backrooms'); glitch(); sfx.whoosh(); setTimeout(() => (location.href = 'backrooms.html'), L3X.reduced ? 0 : 500); }
L3X.goBackrooms = goBackrooms;

function initKeys() {
  let buf = '', timer = 0;
  const travel = $('#travel');
  const hide = () => { buf = ''; travel.hidden = true; };
  const match = () => {
    const b = buf.toLowerCase();
    if (SECRETS[b]) return { secret: b };
    for (const [words, hash] of TRAVEL) if (words.some(w => w.startsWith(b) && b.length >= 2)) return { hash, word: words.find(w => w.startsWith(b)) };
    return null;
  };
  const show = () => {
    const m = match();
    travel.hidden = false;
    travel.innerHTML = `<div class="travel-typed"></div><div class="travel-hint"></div>`;
    travel.firstChild.textContent = buf.toUpperCase();
    travel.lastChild.textContent = m ? (m.secret ? '↵ ???' : `↵ ${m.hash.slice(1).toUpperCase()}`) : 'escribe un destino · type a destination';
  };
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    // atajos globales
    if ((e.ctrlKey || e.metaKey) && k === 'k') { e.preventDefault(); openPalette(); return; }
    if ((e.ctrlKey || e.metaKey) && (k === '`' || k === 'º' || k === 'dead')) { e.preventDefault(); open('terminal'); return; }
    if ((e.ctrlKey || e.metaKey) && k === ',') { e.preventDefault(); openSettings(); return; }
    if (k === 'escape') { if (!travel.hidden) return hide(); closeLayers(); return; }
    // konami
    kseq.push(k); kseq = kseq.slice(-10);
    if (kseq.join() === KONAMI.join()) { kseq = []; hide(); unlock('konami'); glitch(); L3X.core?.pulse(2); set({ fx: { glitch: true } }); toast('↑↑↓↓←→←→BA — OLD SCHOOL', { icon: '★', label: 'CHEAT ACTIVATED' }); return; }
    const tgt = e.target;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (tgt.closest?.('input,textarea,select,[contenteditable],.term,.game,.os') || !$('#layer-palette').hidden || !$('#layer-settings').hidden || !$('#layer-game').hidden || !$('#layer-os').hidden || root.classList.contains('booting')) return;
    if (k === 'enter' && !travel.hidden) {
      const m = match(); hide();
      if (m?.secret) SECRETS[m.secret](); else if (m?.hash) { sfx.whoosh(); goto(m.hash); }
      e.preventDefault(); return;
    }
    if (k === 'backspace' && buf) { buf = buf.slice(0, -1); buf ? show() : hide(); e.preventDefault(); return; }
    if (/^[a-zñç0-9]$/.test(k)) {
      if (k === ' ' ) return;
      buf += k; sfx.type();
      // los secretos se disparan solos al completarse
      if (['ssj', 'noclip', 'atleti', 'kuromi'].includes(buf)) { const s = buf; hide(); SECRETS[s](); return; }
      if (buf.length > 14) buf = buf.slice(-14);
      show();
      clearTimeout(timer); timer = setTimeout(hide, 2600);
    }
  });
}

/* logo: 7 toques rápidos = sobrecarga */
function initLogo() {
  let n = 0, tm = 0;
  $('#logo').addEventListener('click', () => {
    n++; clearTimeout(tm); tm = setTimeout(() => (n = 0), 1400);
    const logo = $('#logo'); logo.classList.remove('shake'); void logo.offsetWidth; logo.classList.add('shake');
    sfx.blip(n * 2);
    if (n === 1) goto('#entrada');
    if (n >= 7) {
      n = 0; unlock('logo'); glitch(); L3X.core?.pulse(2.2);
      const order = ['midnight', 'violet', 'aurora', 'mono', 'terminal'];
      let i = 0; const prev = S.theme;
      const iv = setInterval(() => { root.dataset.theme = order[i++ % order.length]; L3X.core?.recolor(); if (i > 9) { clearInterval(iv); set({ theme: prev }); toast(getLang() === 'en' ? 'Signal overload. Some doors are a single pixel wide…' : getLang() === 'ca' ? 'Sobrecàrrega de senyal. Algunes portes fan un sol píxel…' : 'Sobrecarga de señal. Algunas puertas miden un solo píxel…', { icon: '!!', label: 'SIGNAL OVERLOAD', ms: 6000 }); } }, L3X.reduced ? 400 : 110);
    }
  });
  $('#foot-pixel').addEventListener('click', goBackrooms);
}

/* ═════════════ ARRANQUE ═════════════ */
function wire() {
  $('#sound-btn').addEventListener('click', () => { set({ sound: !S.sound }); if (S.sound) sfx.startup(); toast(S.sound ? 'SOUND ON' : 'SOUND OFF', { icon: S.sound ? '♪' : '∅' }); });
  $('#settings-btn').addEventListener('click', () => open('settings'));
  $('#cmd-btn').addEventListener('click', () => openPalette());
  $('#os-btn').addEventListener('click', () => open('os'));
  $$('.lang-switch button').forEach(b => b.addEventListener('click', () => changeLang(b.dataset.lang)));
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); open(o.dataset.open, o.dataset.arg); return; }
    const c = e.target.closest('[data-copy]'); if (c) { copy(c.dataset.copy, c); return; }
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href').length > 1 && document.querySelector(a.getAttribute('href'))) { e.preventDefault(); goto(a.getAttribute('href')); }
  });
  $$('[data-year]').forEach(y => (y.textContent = new Date().getFullYear()));
  document.addEventListener('l3x:lang', () => { applyI18n(); });
  // pista de atajos con el nombre real
  $('.dock-app[data-open="terminal"]')?.setAttribute('data-tip', 'Terminal · Ctrl+`');
  $('#sound-btn')?.setAttribute('data-tip', 'Sound');
}

applySettings();
applyI18n();
wire();
initCursor();
initChapters();
initHero();
initKeys();
initLogo();
initMagnetic();
import('./world.js').then(m => m.init(L3X)).catch(e => console.error(e));
import('./sections.js').then(m => m.init(L3X)).then(initReveal).catch(e => { console.error(e); initReveal(); });
boot();
updateTelemetry();

// accesos directos desde las páginas secundarias (index.html#cmd, #os, #terminal)
{
  const h = location.hash.slice(1), act = { cmd: () => openPalette(), os: () => open('os'), terminal: () => open('terminal') }[h];
  if (act) { history.replaceState(null, '', location.pathname + location.search); setTimeout(act, sessionStorage.getItem('l3x:booted') ? 300 : 1800); }
}
