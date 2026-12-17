/* L3X — PORTAL + WORLD.
   El portal es una trama de puntos (halftone) que se abre con el scroll y
   termina en una elección: L3XWORLD o L3XWAY. El mundo son siete "pistas"
   de lo que hago, cada una con arte generativo en trama, dos líneas propias,
   un motivo sonoro sintetizado y una ficha con datos reales. */
import { t, getLang } from './i18n.js';
import { DISCORD } from './data.js';

const $ = (s, r = document) => r.querySelector(s);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

export const TRACKS = [
  { id: 'hardware', name: 'HARDWARE', hue: 190, to: '#sistemas', notes: [45, 52, 57, 64],
    line: { es: ['Lo abro, lo entiendo', 'y lo dejo mejor que estaba.'], ca: ['L’obro, l’entenc', 'i el deixo millor que estava.'], en: ['I open it, I understand it', 'and leave it better than I found it.'] },
    sheet: { es: ['Montaje de PC', 'Diagnóstico', 'Limpieza y mantenimiento', 'Optimización', 'Copias de seguridad'], ca: ['Muntatge de PC', 'Diagnòstic', 'Neteja i manteniment', 'Optimització', 'Còpies de seguretat'], en: ['PC building', 'Diagnosis', 'Cleaning & maintenance', 'Optimisation', 'Backups'] } },
  { id: 'systems', name: 'SISTEMAS', en: 'SYSTEMS', hue: 205, to: '#conocimiento', notes: [40, 47, 52, 59],
    line: { es: ['Windows, Linux, Ubuntu.', 'Cada arranque cuenta.'], ca: ['Windows, Linux, Ubuntu.', 'Cada arrencada compta.'], en: ['Windows, Linux, Ubuntu.', 'Every boot counts.'] },
    sheet: { es: ['CFGM Sistemas Microinformáticos y Redes', 'Windows · Linux · Ubuntu', 'Redes y correo', 'Bases de datos', 'C++'], ca: ['CFGM Sistemes Microinformàtics i Xarxes', 'Windows · Linux · Ubuntu', 'Xarxes i correu', 'Bases de dades', 'C++'], en: ['Microcomputer Systems & Networks diploma', 'Windows · Linux · Ubuntu', 'Networks & email', 'Databases', 'C++'] } },
  { id: 'web', name: 'WEB', hue: 150, to: '#laboratorio', notes: [48, 55, 60, 67],
    line: { es: ['Esta web es la prueba:', 'escrita a mano, línea a línea.'], ca: ['Aquesta web n’és la prova:', 'escrita a mà, línia a línia.'], en: ['This site is the proof:', 'written by hand, line by line.'] },
    sheet: { es: ['HTML5 · CSS3 · JavaScript', 'WebGL y Canvas', 'Diseño responsive', 'GitHub y GitHub Pages', 'Accesibilidad'], ca: ['HTML5 · CSS3 · JavaScript', 'WebGL i Canvas', 'Disseny responsive', 'GitHub i GitHub Pages', 'Accessibilitat'], en: ['HTML5 · CSS3 · JavaScript', 'WebGL & Canvas', 'Responsive design', 'GitHub & GitHub Pages', 'Accessibility'] } },
  { id: 'discord', name: 'DISCORD', hue: 245, to: '#comunidades', notes: [50, 57, 62, 69],
    line: { es: ['Catorce comunidades vivas.', 'Ninguna hecha con plantilla.'], ca: ['Catorze comunitats vives.', 'Cap feta amb plantilla.'], en: ['Fourteen living communities.', 'None built from a template.'] },
    sheet: { es: ['Estructura de canales', 'Roles y permisos', 'Onboarding y verificación', 'Bots y moderación', 'Identidad visual'], ca: ['Estructura de canals', 'Rols i permisos', 'Onboarding i verificació', 'Bots i moderació', 'Identitat visual'], en: ['Channel structure', 'Roles & permissions', 'Onboarding & verification', 'Bots & moderation', 'Visual identity'] } },
  { id: 'av', name: 'AUDIOVISUAL', hue: 330, to: '#laboratorio', notes: [43, 50, 55, 62],
    line: { es: ['Corto, monto, coloreo.', 'Que se sienta antes de entenderse.'], ca: ['Tallo, munto, coloreixo.', 'Que se senti abans d’entendre’s.'], en: ['I cut, I edit, I grade.', 'Felt before it’s understood.'] },
    sheet: { es: ['CFGM Vídeo, Disc-Jockey y Sonido', 'Premiere · After Effects', 'Sony Vegas', 'Photoshop · GIMP', 'Audio'], ca: ['CFGM Vídeo, Disc-Jockey i So', 'Premiere · After Effects', 'Sony Vegas', 'Photoshop · GIMP', 'Àudio'], en: ['Video, DJ & Sound diploma', 'Premiere · After Effects', 'Sony Vegas', 'Photoshop · GIMP', 'Audio'] } },
  { id: 'freq', name: 'FRECUENCIA', en: 'FREQUENCY', hue: 290, to: '#frecuencia', notes: [36, 36, 43, 48],
    line: { es: ['Techno a 132 y urbana de fondo.', 'Siempre hay algo sonando.'], ca: ['Techno a 132 i urbana de fons.', 'Sempre hi ha alguna cosa sonant.'], en: ['Techno at 132, urban in the background.', 'Something is always playing.'] },
    sheet: { es: ['Techno', 'Duki · YSY A · Pole', 'Funzo & Baby Loud', 'Playlists', 'Secuenciador en esta web'], ca: ['Techno', 'Duki · YSY A · Pole', 'Funzo & Baby Loud', 'Playlists', 'Seqüenciador en aquesta web'], en: ['Techno', 'Duki · YSY A · Pole', 'Funzo & Baby Loud', 'Playlists', 'Sequencer on this site'] } },
  { id: 'motor', name: 'MOTOR', hue: 8, to: '#arcade', notes: [38, 45, 50, 57],
    line: { es: ['Rally, circuitos y simracing.', 'La velocidad también se diseña.'], ca: ['Ral·li, circuits i simracing.', 'La velocitat també es dissenya.'], en: ['Rally, circuits and simracing.', 'Speed is designed too.'] },
    sheet: { es: ['Simracing', 'Rally', 'Circuitos y competición', 'Liga de simracing en Discord', 'Glitch Runner en el arcade'], ca: ['Simracing', 'Ral·li', 'Circuits i competició', 'Lliga de simracing a Discord', 'Glitch Runner a l’arcade'], en: ['Simracing', 'Rally', 'Circuits & racing', 'Simracing league on Discord', 'Glitch Runner in the arcade'] } },
];
const nameOf = tr => (getLang() === 'en' && tr.en) || tr.name;
const L = o => o[getLang()] || o.es;
const ui = {
  track: { es: 'PISTA', ca: 'PISTA', en: 'TRACK' },
  listen: { es: 'Escuchar', ca: 'Escoltar', en: 'Listen' },
  go: { es: 'Ir a esta parte', ca: 'Anar a aquesta part', en: 'Go to this part' },
  sheet: { es: 'Ver la ficha', ca: 'Veure la fitxa', en: 'See the sheet' },
  world: { es: 'Volver al mundo', ca: 'Tornar al món', en: 'Back to the world' },
  muted: { es: 'El sonido está apagado: actívalo arriba (🔈) para oír la pista.', ca: 'El so està apagat: activa’l a dalt (🔈) per sentir la pista.', en: 'Sound is off: turn it on at the top (🔈) to hear the track.' },
  sheetT: { es: 'FICHA', ca: 'FITXA', en: 'SHEET' },
};

/* ════════════ HALFTONE ════════════ */
function fit(cv) {
  const dpr = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
  cv.width = Math.max(1, r.width * dpr | 0); cv.height = Math.max(1, r.height * dpr | 0);
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { c, w: r.width, h: r.height };
}
// campo de "brillo" del glifo L3X: texto en un lienzo oculto + sombreado cromado
function glyphField(w, h) {
  const oc = document.createElement('canvas'); oc.width = w; oc.height = h;
  const o = oc.getContext('2d');
  o.fillStyle = '#000'; o.fillRect(0, 0, w, h);
  const fs = Math.min(w * .42, h * .62);
  o.font = `900 ${fs}px Archivo, Inter, sans-serif`; o.textAlign = 'center'; o.textBaseline = 'middle';
  // cromado: degradado vertical con bandas
  const g = o.createLinearGradient(0, h * .2, 0, h * .8);
  [[0, '#fff'], [.28, '#9a9a9a'], [.42, '#fff'], [.5, '#3a3a3a'], [.62, '#e8e8e8'], [.8, '#777'], [1, '#fff']].forEach(([k, c]) => g.addColorStop(k, c));
  o.fillStyle = g; o.fillText('L3X', w / 2, h / 2);
  o.globalCompositeOperation = 'lighter';
  const r = o.createRadialGradient(w * .5, h * .5, 0, w * .5, h * .5, Math.max(w, h) * .55);
  r.addColorStop(0, 'rgba(90,90,90,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  o.fillStyle = r; o.fillRect(0, 0, w, h);
  return o.getImageData(0, 0, w, h).data;
}

function portal(L3X) {
  const sec = $('#portal'); if (!sec) return;
  const cv = $('#portal-canvas'), fin = sec.querySelector('.portal-final');
  let G = fit(cv), field = null, fw = 0, fh = 0, raf = 0, vis = false, lastP = -1;
  const build = () => { fw = Math.max(60, G.w / 3 | 0); fh = Math.max(40, G.h / 3 | 0); field = glyphField(fw, fh); };
  const progress = () => { const r = sec.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  function draw(p) {
    const { c, w, h } = G;
    const z = 1 + ease(clamp(p / .62)) * 7;          // zoom dentro de la trama
    const inv = clamp((p - .42) / .2);                  // papel → negro
    const fade = clamp(1 - (p - .55) / .12);           // los puntos se desvanecen
    sec.style.setProperty('--p', p.toFixed(3));
    sec.style.setProperty('--inv', inv.toFixed(3));
    fin.classList.toggle('on', p > .6);
    const paper = inv < 1 ? `rgb(${242 - inv * 232 | 0},${241 - inv * 231 | 0},${238 - inv * 228 | 0})` : '#0a0a0a';
    c.fillStyle = paper; c.fillRect(0, 0, w, h);
    if (fade <= 0) return;
    const cell = Math.max(5, Math.min(w, h) / 120) ;
    const t = performance.now() / 1000;
    c.fillStyle = inv > .5 ? '#f2f1ee' : '#0b0b0b';
    c.globalAlpha = fade;
    c.beginPath();
    for (let y = cell / 2; y < h; y += cell) {
      const row = (y / cell | 0) & 1;
      for (let x = cell / 2 + (row ? cell / 2 : 0); x < w; x += cell) {
        // muestra del campo con zoom hacia el centro (la "boca" del 3)
        const u = ((x - w / 2) / z + w / 2) / w, v = ((y - h / 2) / z + h / 2) / h;
        if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
        let k = field[(((v * fh) | 0) * fw + ((u * fw) | 0)) * 4] / 255;
        if (inv > .5) k = 1 - k;
        k = k * (.92 + .08 * Math.sin(x * .02 + y * .015 + t * 1.4));
        const rad = cell * .62 * Math.sqrt(clamp(k));
        if (rad < .35) continue;
        c.moveTo(x + rad, y); c.arc(x, y, rad, 0, 6.2832);
      }
    }
    c.fill(); c.globalAlpha = 1;
  }
  const loop = () => { raf = 0; const p = progress(); if (Math.abs(p - lastP) > .0005 || !L3X.reduced) { draw(p); lastP = p; } if (vis && !document.hidden) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop); }).observe(sec);
  addEventListener('resize', () => { G = fit(cv); build(); lastP = -1; }, { passive: true });
  build();
  // la fuente variable puede llegar después: reconstruir el glifo
  document.fonts?.ready.then(() => { build(); lastP = -1; });
  sec.addEventListener('click', e => {
    const d = e.target.closest('[data-door]'); if (!d) return;
    e.preventDefault(); L3X.sfx.whoosh?.(); L3X.unlock('portal'); L3X.goto(d.getAttribute('href'));
  });
}

/* ════════════ WORLD ════════════ */
function world(L3X) {
  const sec = $('#mundo'); if (!sec) return;
  const art = $('#world-art'), smear = $('#world-smear'), info = $('#world-info'), sheet = $('#world-sheet'), nav = $('#world-tracks');
  let A = fit(art), S = fit(smear), cur = -1, view = 'world', vis = false, raf = 0, pulse = 0, heard = new Set(L3X.store.get('heard', []));
  const icons = DISCORD.map(d => { const i = new Image(); i.src = d.icon; return i; });

  nav.innerHTML = TRACKS.map((tr, i) => `<button type="button" data-track="${i}" aria-label="${L(ui.track)} ${i + 1}, ${nameOf(tr)}">${String(i + 1).padStart(2, '0')}</button>`).join('');
  const N = TRACKS.length;
  const idxFromScroll = () => { const r = sec.getBoundingClientRect(); const p = clamp(-r.top / Math.max(1, r.height - innerHeight)); return Math.min(N - 1, p * N | 0); };
  const scrollToTrack = i => { const top = sec.getBoundingClientRect().top + scrollY; const span = sec.offsetHeight - innerHeight; scrollTo({ top: top + span * (i + .5) / N, behavior: L3X.reduced ? 'auto' : 'smooth' }); };

  function render(i) {
    const tr = TRACKS[i], [l1, l2] = L(tr.line);
    sec.style.setProperty('--wh', tr.hue);
    nav.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
    $('#world-num').textContent = String(i + 1).padStart(2, '0');
    info.innerHTML = `<p class="wi-k mono">${L(ui.track)} ${String(i + 1).padStart(2, '0')}</p>
      <h3 class="wi-t">${nameOf(tr)}</h3>
      <p class="wi-l">${l1}<br>${l2}</p>
      <div class="wi-a"><button type="button" class="wi-play mono" data-wplay><span aria-hidden="true">▶</span> ${L(ui.listen)}</button><a class="wi-go mono" href="${tr.to}" data-wgo>${L(ui.go)}</a></div>
      <button type="button" class="wi-sheet mono" data-wsheet>${view === 'world' ? L(ui.sheet) : L(ui.world)} <span aria-hidden="true">→</span></button>`;
    const tt = info.querySelector('.wi-t'), avail = Math.min(info.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(info).left || 20), 680);
    let fs = Math.max(30, Math.min(128, avail / (nameOf(tr).length * .9))); tt.style.fontSize = fs + 'px';
    for (let k = 0; k < 8 && tt.scrollWidth > avail; k++) { fs *= avail / tt.scrollWidth * .98; tt.style.fontSize = fs + 'px'; }
    info.classList.remove('swap'); void info.offsetWidth; info.classList.add('swap');
    sheet.innerHTML = `<div class="ws-card"><p class="mono">${L(ui.sheetT)} ${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}</p><h4>${nameOf(tr)}</h4><ol>${L(tr.sheet).map(x => `<li>${x}</li>`).join('')}</ol><a class="btn btn-primary btn-sm" href="${tr.to}" data-wgo>${L(ui.go)} →</a></div>`;
  }
  function setView(v) {
    view = v; sheet.hidden = v !== 'sheet'; sec.dataset.view = v;
    sec.querySelectorAll('[data-wview]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wview === v)));
    if (cur >= 0) render(cur);
  }
  function play(i) {
    const tr = TRACKS[i];
    pulse = 1;
    if (!heard.has(tr.id)) { heard.add(tr.id); L3X.store.set('heard', [...heard]); if (heard.size === N) L3X.unlock('tracklist'); }
    if (!L3X.S.sound) { L3X.toast(L(ui.muted), { icon: '♪', label: nameOf(tr) }); return; }
    const ctx = L3X.audio?.ctx?.(); const out = L3X.audio?.out?.(); if (!ctx || !out) return;
    const t0 = ctx.currentTime + .02, bpm = 132, st = 60 / bpm / 2;
    const f = m => 440 * Math.pow(2, (m - 69) / 12);
    for (let k = 0; k < 16; k++) {
      const m = tr.notes[k % 4] + (k % 8 === 7 ? 12 : 0), at = t0 + k * st;
      const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
      o.type = i % 2 ? 'sawtooth' : 'square'; o.frequency.value = f(m);
      fl.type = 'lowpass'; fl.frequency.setValueAtTime(300 + 2400 * (k / 16), at); fl.Q.value = 8;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.16, at + .01); g.gain.exponentialRampToValueAtTime(.001, at + st * .95);
      o.connect(fl).connect(g).connect(out); o.start(at); o.stop(at + st);
      if (k % 4 === 0) { const kk = ctx.createOscillator(), kg = ctx.createGain(); kk.frequency.setValueAtTime(140, at); kk.frequency.exponentialRampToValueAtTime(40, at + .12); kg.gain.setValueAtTime(.5, at); kg.gain.exponentialRampToValueAtTime(.001, at + .2); kk.connect(kg).connect(out); kk.start(at); kk.stop(at + .22); }
    }
  }

  // ── arte generativo en trama, uno por pista ──
  const FIELDS = {
    hardware(u, v, t) { const a = Math.max(Math.abs(u), Math.abs(v)); let k = a < .34 ? .35 + .65 * (a > .26) : 0; if (a < .2) k = .9 * (Math.abs(u) > .17 || Math.abs(v) > .17 ? 1 : .25); if (a > .38 && a < .55 && ((Math.abs(u) > .38 ? v : u) * 20 + 100 | 0) % 2 === 0 && Math.min(Math.abs(u), Math.abs(v)) < .3) k = .8; const sw = .5 + .5 * Math.cos(Math.atan2(v, u) - t * 1.3); return k * (.45 + .55 * sw); },
    systems(u, v, t) { const r = Math.hypot(u, v), a = Math.atan2(v, u); if (r > .62) return 0; const ring = .5 + .5 * Math.sin(r * 34 - t * 3); const gap = ((a + Math.PI + t * .4 * (1 + (r * 6 | 0) % 3)) % 1.4) > .25 ? 1 : 0; return ring * gap * (1 - r * .9); },
    web(u, v, t) { const gx = Math.abs(u) < .58 && Math.abs(v) < .44; if (!gx) return 0; let k = .08; if (v < -.32) k = .7; if (Math.abs(Math.abs(u) - .58) < .02 || Math.abs(Math.abs(v) - .44) < .02) k = 1; if (v > -.26 && v < .38 && u > -.5 && u < .5) { const row = (v + .26) * 9 | 0, w = .2 + .6 * ((Math.sin(row * 12.9) + 1) / 2); if (((v + .26) * 9) % 1 < .45 && u + .5 < w) k = .55; } const scan = Math.abs(v - (((t * .35) % 1) * 1.1 - .55)); if (scan < .025) k = Math.max(k, .95); return k; },
    discord(u, v, t) { const r = Math.hypot(u, v); let k = .1 * clamp(1 - r); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832 + t * .15, x = Math.cos(a) * .44, y = Math.sin(a) * .44, d = Math.hypot(u - x, v - y); k = Math.max(k, .5 * clamp(1 - d / .1)); const on = Math.abs((u * y - v * x)) < .006 && r < .44 && (u * x + v * y) > 0; if (on) k = Math.max(k, .35); } return k; },
    av(u, v, t) { if (Math.abs(v) > .36) return 0; const x = u + t * .25; if (Math.abs(v) > .27) return ((x * 26 + 100) % 1) < .45 ? .9 : 0; const fr = ((x * 2.2 + 100) % 1); if (fr < .06) return 0; const yy = v / .27; return .25 + .75 * clamp(.5 + .5 * Math.sin(fr * 6.28 + yy * 2 + Math.floor(x * 2.2) * 1.7)); },
    freq(u, v, t) { const r = Math.hypot(u, v), a = Math.atan2(v, u); const b = (a + Math.PI) / 6.2832 * 48 | 0; const hgt = .16 + .28 * Math.abs(Math.sin(b * 1.7 + t * 4) * Math.sin(b * .31 + t * 1.3)) + pulse * .12; if (r < .14) return .9 * clamp(1 - r / .14) + .1; if (r > .18 && r < .18 + hgt) return .85 - (r - .18) / hgt * .5; return 0; },
    motor(u, v, t) { if (v < -.05) return clamp(.2 - (-.05 - v)) * .4; const z = .12 / (v + .07), x = u * z; const lane = Math.abs(x) < .9 ? .12 : 0; const curb = Math.abs(Math.abs(x) - .95) < .05 ? (((z * 4 - t * 6) % 1 + 1) % 1 < .5 ? 1 : .3) : 0; const dash = Math.abs(x) < .03 && (((z * 3 - t * 5) % 1 + 1) % 1 < .5) ? .9 : 0; return Math.max(lane, curb, dash) * clamp(v * 3 + .2); },
  };
  function drawArt() {
    const { c, w, h } = A, tr = TRACKS[cur], f = FIELDS[tr.id], t = L3X.reduced ? 1.2 : performance.now() / 1000;
    c.clearRect(0, 0, w, h);
    const mob = w < 700, size = Math.min(mob ? w * .95 : w * .46, h * .8), cx = mob ? w / 2 : w * .71, cy = mob ? h * .36 : h * .5;
    const cell = Math.max(4.5, size / 70), round = tr.id === 'discord' || tr.id === 'motor';
    const ink = css('--ink') || '#f2f1ee';
    pulse *= .94;
    // capa 1: color desplazado (aberración), capa 2: tinta
    for (const [col, dx, al] of [[`hsl(${tr.hue} 95% 55%)`, cell * .45, .85], [ink, 0, 1]]) {
      c.fillStyle = col; c.globalAlpha = al; c.beginPath();
      for (let y = cy - size / 2; y < cy + size / 2; y += cell) for (let x = cx - size / 2; x < cx + size / 2; x += cell) {
        const u = (x - cx) / size * 1.2, v = (y - cy) / size * 1.2;
        let k = f(u, v, t); if (!(k > 0)) continue;
        if (round) k *= clamp((.64 - Math.hypot(u, v)) / .1);
        k = clamp(k * (1 + pulse * .6));
        const r = cell * .55 * Math.sqrt(k); if (r < .4) continue;
        c.moveTo(x + dx + r, y); c.arc(x + dx, y, r, 0, 6.2832);
      }
      c.fill();
    }
    c.globalAlpha = 1;
    if (tr.id === 'discord') icons.forEach((im, i) => { if (!im.complete || !im.naturalWidth) return; const a = i / 14 * 6.2832 + t * .15, x = cx + Math.cos(a) * .44 * size / 1.2, y = cy + Math.sin(a) * .44 * size / 1.2, s = size * .085; c.save(); c.beginPath(); c.arc(x, y, s / 2, 0, 6.2832); c.clip(); c.filter = 'grayscale(1) contrast(1.3)'; c.drawImage(im, x - s / 2, y - s / 2, s, s); c.restore(); });
    // mancha de color detrás (como una foto movida)
    const S2 = S.c; S2.clearRect(0, 0, S.w, S.h);
    const g = S2.createRadialGradient(cx, cy, 0, cx, cy, size * .6);
    g.addColorStop(0, `hsla(${tr.hue} 95% 50% / ${.55 + pulse * .3})`); g.addColorStop(.6, `hsla(${tr.hue + 30} 90% 40% / .2)`); g.addColorStop(1, 'transparent');
    S2.fillStyle = g; S2.fillRect(0, 0, S.w, S.h);
  }
  const loop = () => { raf = 0; const i = idxFromScroll(); if (i !== cur) { cur = i; render(i); L3X.sfx.blip?.(i); } if (view === 'world') drawArt(); if (vis && !document.hidden && !(L3X.reduced && pulse < .01)) raf = requestAnimationFrame(loop); };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => {
    vis = e.isIntersecting; if (vis) kick();
    document.documentElement.classList.toggle('in-world', vis);
    if (vis) { const n = $('#hud-num'), m = $('#hud-name'); if (n) n.textContent = 'W'; if (m) m.textContent = 'L3X WORLD'; }
  }, { threshold: .05 }).observe(sec);
  addEventListener('scroll', () => { if (vis) kick(); }, { passive: true });
  addEventListener('resize', () => { A = fit(art); S = fit(smear); if (cur >= 0) render(cur); kick(); }, { passive: true });
  document.addEventListener('l3x:lang', () => { nav.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-label', `${L(ui.track)} ${i + 1}, ${nameOf(TRACKS[i])}`)); if (cur >= 0) render(cur); });
  document.addEventListener('l3x:theme', kick);

  sec.addEventListener('click', e => {
    const tb = e.target.closest('[data-track]'); if (tb) { scrollToTrack(+tb.dataset.track); return; }
    const vb = e.target.closest('[data-wview]'); if (vb) { setView(vb.dataset.wview); L3X.sfx.click(); kick(); return; }
    if (e.target.closest('[data-wsheet]')) { setView(view === 'world' ? 'sheet' : 'world'); L3X.sfx.click(); kick(); return; }
    if (e.target.closest('[data-wplay]')) { play(cur); kick(); return; }
    const go = e.target.closest('[data-wgo]'); if (go) { e.preventDefault(); L3X.goto(go.getAttribute('href')); }
  });
  sec.addEventListener('keydown', e => {
    if (!vis) return;
    if (e.key === 'ArrowRight' && cur < N - 1) { e.preventDefault(); scrollToTrack(cur + 1); }
    if (e.key === 'ArrowLeft' && cur > 0) { e.preventDefault(); scrollToTrack(cur - 1); }
  });
  kick();
}

export function init(L3X) { portal(L3X); world(L3X); }
