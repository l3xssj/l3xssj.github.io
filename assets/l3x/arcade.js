/* L3X ARCADE — seis experiencias jugables, ligeras y sin dependencias.
   Récords solo en localStorage. Nada se abre solo: siempre lo pide quien juega. */
import { t, getLang } from './i18n.js';
import { DISCOVERIES, DISCORD } from './data.js';

const L3X = window.L3X;
const tx = (es, ca, en) => ({ es, ca, en })[getLang()];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let current = null;

function best(id, v, lowerIsBetter = false) {
  const k = 'best:' + id, b = L3X.store.get(k, null);
  if (v == null) return b;
  if (b == null || (lowerIsBetter ? v < b : v > b)) { L3X.store.set(k, v); document.dispatchEvent(new CustomEvent('l3x:score')); return v; }
  return b;
}
function finished() { L3X.unlock('arcade'); }

export function play(id) {
  const layer = document.getElementById('layer-game');
  stop();
  layer.hidden = false;
  layer._restore = document.activeElement;
  const names = { glitch: 'GLITCH RUNNER', breach: 'SYSTEM BREACH', memory: 'MEMORY GRID', reaction: 'REACTION TEST', challenge: 'TERMINAL CHALLENGE', secret: 'DISCOVER THE SECRET' };
  layer.innerHTML = `<div class="game" role="dialog" aria-modal="true" aria-label="${names[id]}">
    <div class="game-bar"><b>${names[id]}</b><span class="gb-stat" id="gb-a"></span><span class="gb-stat" id="gb-b"></span>
      <button type="button" class="icon-btn" id="gb-snd" aria-label="Sound">${L3X.S.sound ? '♪' : '∅'}</button>
      <button type="button" class="icon-btn" id="gb-pause" aria-label="Pause">❚❚</button>
      <button type="button" class="icon-btn" id="gb-restart" aria-label="Restart">↻</button>
      <button type="button" class="icon-btn" id="gb-close" aria-label="${t('ui.close')}">✕</button></div>
    <div class="game-stage" id="gb-stage" tabindex="-1"></div>
    <div class="game-foot" id="gb-foot"></div></div>`;
  const $ = s => layer.querySelector(s);
  const ui = {
    stage: $('#gb-stage'), foot: $('#gb-foot'),
    stat: (a, b) => { $('#gb-a').innerHTML = a ?? ''; $('#gb-b').innerHTML = b ?? ''; },
    overlay(title, text, btn, fn) {
      ui.stage.querySelector('.game-overlay')?.remove();
      const o = document.createElement('div'); o.className = 'game-overlay';
      o.innerHTML = `<div><h3>${title}</h3><p>${text}</p>${btn ? `<button type="button" class="btn btn-primary">${btn}</button>` : ''}</div>`;
      ui.stage.appendChild(o);
      if (btn) { const b = o.querySelector('button'); b.addEventListener('click', () => { o.remove(); fn?.(); }); setTimeout(() => b.focus(), 30); }
      return o;
    },
  };
  const games = { glitch: glitchRunner, breach: systemBreach, memory: memoryGrid, reaction: reactionTest, challenge: terminalChallenge, secret: discoverSecret };
  current = games[id](ui);
  $('#gb-close').addEventListener('click', close);
  $('#gb-restart').addEventListener('click', () => current?.restart?.());
  $('#gb-pause').addEventListener('click', () => current?.pause?.());
  $('#gb-snd').addEventListener('click', e => { L3X.set({ sound: !L3X.S.sound }); e.currentTarget.textContent = L3X.S.sound ? '♪' : '∅'; });
  layer.addEventListener('keydown', onKey);
  ui.stage.focus({ preventScroll: true });
  setTimeout(() => (current?.focus ? current.focus() : ui.stage.focus({ preventScroll: true })), 60);
}
function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } }
function stop() { current?.destroy?.(); current = null; }
export function close() {
  stop();
  const layer = document.getElementById('layer-game');
  layer.removeEventListener('keydown', onKey);
  layer.hidden = true; layer.innerHTML = '';
  layer._restore?.focus?.({ preventScroll: true });
  L3X.sfx.close();
}
document.addEventListener('visibilitychange', () => { if (document.hidden && current?.isRunning?.()) current.pause(); });

/* ═════════ 01 · GLITCH RUNNER — carreras pseudo-3D ═════════ */
function glitchRunner(ui) {
  const cv = document.createElement('canvas'); ui.stage.appendChild(cv);
  const c = cv.getContext('2d');
  let W, H, raf = 0, running = false, paused = false, over = false;
  const G = { lane: 1, x: 1, speed: 0, dist: 0, orbs: 0, objs: [], t: 0, spawn: 0, shake: 0 };
  const fit = () => { const r = ui.stage.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); W = Math.min(r.width, 900); H = Math.min(r.height, 640); cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; c.setTransform(dpr, 0, 0, dpr, 0, 0); };
  fit(); addEventListener('resize', fit);
  const acc = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#b69cff';
  const cy = '#5ef2ff', bad = '#ff5f9e';
  ui.foot.innerHTML = `<span>← → / A D · ${tx('móvil: botones o desliza', 'mòbil: botons o llisca', 'mobile: buttons or swipe')} · P ${tx('pausa', 'pausa', 'pause')} · R restart</span><span class="touch-pad"><button type="button" data-l>←</button><button type="button" data-r>→</button></span>`;
  const move = d => { if (!running || paused) return; G.lane = Math.max(0, Math.min(2, G.lane + d)); L3X.sfx.blip(d > 0 ? 7 : 3); };
  ui.foot.querySelector('[data-l]').addEventListener('pointerdown', () => move(-1));
  ui.foot.querySelector('[data-r]').addEventListener('pointerdown', () => move(1));
  let sx = null; cv.addEventListener('pointerdown', e => (sx = e.clientX)); cv.addEventListener('pointerup', e => { if (sx == null) return; const d = e.clientX - sx; if (Math.abs(d) > 30) move(Math.sign(d)); else move(e.clientX - cv.getBoundingClientRect().left < W / 2 ? -1 : 1); sx = null; });
  const key = e => {
    const k = e.key.toLowerCase();
    if (['arrowleft', 'a'].includes(k)) { e.preventDefault(); move(-1); }
    if (['arrowright', 'd'].includes(k)) { e.preventDefault(); move(1); }
    if (k === 'p' || (k === ' ' && running)) { e.preventDefault(); pause(); }
    if (k === 'r') restart();
    if (k === 'enter' && !running) restart();
  };
  addEventListener('keydown', key);
  const proj = (lane, z) => { // z: 0 cerca → 1 horizonte
    const hy = H * .38, p = 1 - z, y = hy + (H - hy) * p * p, spread = (W * .42) * p * p + 6;
    return { x: W / 2 + (lane - 1) * spread, y, s: p * p };
  };
  function draw() {
    c.fillStyle = '#05030b'; c.fillRect(0, 0, W, H);
    const hy = H * .38;
    const g = c.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, '#0b0618'); g.addColorStop(1, '#2a0f4f'); c.fillStyle = g; c.fillRect(0, 0, W, hy);
    // sol retro
    c.save(); c.beginPath(); c.arc(W / 2, hy, H * .2, Math.PI, 0); c.clip(); const sg = c.createLinearGradient(0, hy - H * .2, 0, hy); sg.addColorStop(0, acc); sg.addColorStop(1, bad); c.fillStyle = sg; c.fillRect(0, 0, W, hy);
    c.fillStyle = '#0b0618'; for (let i = 0; i < 6; i++) c.fillRect(0, hy - i * 10 - 6, W, 2 + i * .6); c.restore();
    // carretera
    c.strokeStyle = acc; c.globalAlpha = .5;
    for (let i = 0; i < 18; i++) { const z = ((i / 18) - (G.t * .002 * (1 + G.speed)) % (1 / 18) * 18 / 18 + 1) % 1; const a = proj(-1, z), b = proj(3, z); c.globalAlpha = .1 + (1 - z) * .5; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
    c.globalAlpha = .7; for (let l = -.5; l <= 2.5; l += 1) { const a = proj(l, .999), b = proj(l, 0); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
    c.globalAlpha = 1;
    // objetos
    G.objs.sort((a, b) => b.z - a.z).forEach(o => {
      const p = proj(o.lane, o.z), s = 60 * p.s + 2;
      if (o.type === 'orb') { c.fillStyle = cy; c.shadowColor = cy; c.shadowBlur = 16; c.beginPath(); c.arc(p.x, p.y - s * .6, s * .35, 0, 7); c.fill(); c.shadowBlur = 0; }
      else { c.fillStyle = bad; for (let k = 0; k < 4; k++) c.fillRect(p.x - s / 2 + (Math.random() - .5) * s * .3, p.y - s + k * s / 4, s, s / 5); }
    });
    // coche
    G.x += (G.lane - G.x) * .25;
    const p = proj(G.x, 0.04), s = 54;
    c.save(); c.translate(p.x + (Math.random() - .5) * G.shake, p.y - 8); c.shadowColor = acc; c.shadowBlur = 22;
    c.fillStyle = acc; c.beginPath(); c.moveTo(0, -s * .7); c.lineTo(s * .55, 0); c.lineTo(s * .3, s * .12); c.lineTo(-s * .3, s * .12); c.lineTo(-s * .55, 0); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-s * .4, -4, 8, 4); c.fillRect(s * .4 - 8, -4, 8, 4); c.restore();
    c.fillStyle = '#fff'; c.font = '600 13px "JetBrains Mono", monospace'; c.fillText(`${Math.floor(120 + G.speed * 180)} KM/H`, 16, H - 16);
  }
  function step() {
    raf = 0; if (!running || paused) return;
    G.t += 16; G.speed = Math.min(1.6, G.speed + .00025); G.dist += 1 + G.speed * 2; G.shake *= .9;
    G.spawn -= 1 + G.speed;
    if (G.spawn <= 0) { G.spawn = Math.max(18, 55 - G.speed * 22); const lane = Math.random() * 3 | 0; G.objs.push({ lane, z: 1, type: Math.random() < .28 ? 'orb' : 'glitch' }); if (G.speed > .6 && Math.random() < .3) G.objs.push({ lane: (lane + 1 + (Math.random() * 2 | 0)) % 3, z: 1, type: 'glitch' }); }
    G.objs.forEach(o => (o.z -= .009 * (1 + G.speed)));
    for (const o of G.objs) if (o.z < .08 && o.z > -.02 && o.lane === G.lane && !o.hit) {
      o.hit = true;
      if (o.type === 'orb') { G.orbs++; L3X.sfx.coin(); }
      else { G.shake = 20; L3X.sfx.hit(); return end(); }
    }
    G.objs = G.objs.filter(o => o.z > -.05 && !(o.hit && o.type === 'orb'));
    const score = Math.floor(G.dist / 10) + G.orbs * 25;
    ui.stat(`SCORE <strong>${score}</strong>`, `${t('ui.best')} <strong>${best('glitch') ?? 0}</strong>`);
    draw(); raf = requestAnimationFrame(step);
  }
  function end() {
    running = false; over = true; draw();
    const score = Math.floor(G.dist / 10) + G.orbs * 25, b = best('glitch', score); finished();
    ui.overlay('SIGNAL LOST', `SCORE ${score} · ${t('ui.best')} ${b}<br>${G.orbs} ${tx('señales recogidas', 'senyals recollits', 'signals collected')}`, tx('Otra vez', 'Un altre cop', 'Again'), restart);
  }
  function restart() { Object.assign(G, { lane: 1, x: 1, speed: 0, dist: 0, orbs: 0, objs: [], t: 0, spawn: 30, shake: 0 }); ui.stage.querySelector('.game-overlay')?.remove(); running = true; paused = false; over = false; if (!raf) raf = requestAnimationFrame(step); }
  function pause() { if (over || !running) return; paused = !paused; if (paused) ui.overlay(tx('PAUSA', 'PAUSA', 'PAUSED'), '', tx('Continuar', 'Continuar', 'Resume'), pause); else { ui.stage.querySelector('.game-overlay')?.remove(); if (!raf) raf = requestAnimationFrame(step); } }
  draw();
  ui.stat('SCORE <strong>0</strong>', `${t('ui.best')} <strong>${best('glitch') ?? 0}</strong>`);
  ui.overlay('GLITCH RUNNER', tx('Tres carriles, velocidad creciente. Esquiva los bloques glitch rosas y recoge las señales cian.', 'Tres carrils, velocitat creixent. Esquiva els blocs glitch roses i recull els senyals cian.', 'Three lanes, rising speed. Dodge the pink glitch blocks and grab the cyan signals.'), tx('Arrancar', 'Arrencar', 'Start'), restart);
  return { restart, pause, isRunning: () => running && !paused, destroy() { running = false; cancelAnimationFrame(raf); removeEventListener('keydown', key); removeEventListener('resize', fit); } };
}

/* ═════════ 02 · SYSTEM BREACH — puzles de terminal ficticia ═════════ */
function systemBreach(ui) {
  const box = document.createElement('div'); box.className = 'breach'; ui.stage.appendChild(box);
  let stage = 0, t0 = 0, timer = 0, score = 0, dead = false;
  const words = ['NUCLEO', 'SENAL', 'PORTAL', 'ORBITA', 'DISCORD', 'TERMINAL', 'MOTOR', 'TECHNO'];
  const caesar = (s, k) => s.replace(/[A-Z]/g, ch => String.fromCharCode((ch.charCodeAt(0) - 65 + k) % 26 + 65));
  const dots = () => `<div class="stage-dots">${[0, 1, 2, 3, 4].map(i => `<i class="${i < stage ? 'done' : ''}"></i>`).join('')}</div>`;
  const tick = () => ui.stat(`LAYER <strong>${stage + 1}/5</strong>`, `T <strong>${((performance.now() - t0) / 1000).toFixed(1)}s</strong>`);
  const answerUI = (q, check, hint) => {
    box.innerHTML = `${dots()}<h4>LAYER ${stage + 1} / 5</h4><p>${q}</p><input type="text" autocomplete="off" spellcheck="false" aria-label="Respuesta"><div class="row"><button type="button" class="btn btn-primary btn-sm">${tx('Enviar', 'Enviar', 'Submit')}</button>${hint ? `<button type="button" class="btn btn-ghost btn-sm" data-hint>${tx('Pista', 'Pista', 'Hint')}</button>` : ''}</div><div class="log"></div>`;
    const inp = box.querySelector('input'), log = box.querySelector('.log');
    const sub = () => { if (check(inp.value.trim().toUpperCase())) next(); else { L3X.sfx.error(); log.className = 'log err'; log.textContent = '✕ ACCESS DENIED'; inp.select(); score -= 20; } };
    box.querySelector('.btn-primary').addEventListener('click', sub);
    inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') sub(); if (e.key === 'Escape') import('./arcade.js').then(m => m.close()); });
    box.querySelector('[data-hint]')?.addEventListener('click', () => { log.className = 'log'; log.textContent = hint; score -= 10; });
    inp.focus();
  };
  function pattern() {
    const n = 4, k = 5; const cells = new Set(); while (cells.size < k) cells.add(Math.random() * n * n | 0);
    box.innerHTML = `${dots()}<h4>LAYER 1 / 5 · PATTERN</h4><p>${tx('Memoriza las celdas que se iluminan y repítelas.', 'Memoritza les cel·les que s’il·luminen i repeteix-les.', 'Memorise the cells that light up and repeat them.')}</p><div class="breach-grid" style="--n:${n}">${Array.from({ length: n * n }, (_, i) => `<button type="button" data-i="${i}" aria-label="celda ${i + 1}">${i.toString(16).toUpperCase()}</button>`).join('')}</div><div class="log"></div>`;
    const btns = [...box.querySelectorAll('[data-i]')]; let input = false; const picked = new Set();
    cells.forEach(i => btns[i].classList.add('flash'));
    setTimeout(() => { btns.forEach(b => b.classList.remove('flash')); input = true; box.querySelector('.log').textContent = tx('> tu turno', '> el teu torn', '> your turn'); btns[0].focus(); }, L3X.reduced ? 2600 : 1600);
    box.querySelector('.breach-grid').addEventListener('click', e => {
      const b = e.target.closest('[data-i]'); if (!b || !input) return; const i = +b.dataset.i;
      if (!cells.has(i)) { b.classList.add('bad'); L3X.sfx.error(); score -= 15; setTimeout(() => b.classList.remove('bad'), 300); return; }
      picked.add(i); b.classList.add('on'); L3X.sfx.blip(picked.size * 2);
      if (picked.size === cells.size) next();
    });
  }
  function sequence() {
    const r = Math.random() * 3 | 0; let seq, ans;
    if (r === 0) { const a = 2 + (Math.random() * 4 | 0); seq = [a, a * 2, a * 4, a * 8]; ans = a * 16; }
    else if (r === 1) { const a = 1 + (Math.random() * 5 | 0); seq = [a, a + 3, a + 9, a + 18]; ans = a + 30; }
    else { seq = [1, 1, 2, 3, 5, 8].slice(0, 5); ans = 8; }
    answerUI(`${tx('Completa la secuencia', 'Completa la seqüència', 'Complete the sequence')}: <b class="mono">${seq.join(', ')}, ?</b>`, v => +v === ans, r === 2 ? 'Fibonacci' : r === 0 ? '×2' : '+3, +6, +9…');
  }
  function cipher() {
    const w = words[Math.random() * words.length | 0], k = 3;
    answerUI(`${tx('Mensaje interceptado con cifrado César (desplazamiento +3). Descífralo', 'Missatge interceptat amb xifratge César (desplaçament +3). Desxifra’l', 'Intercepted message, Caesar cipher (shift +3). Decrypt it')}: <b class="mono">${caesar(w, k)}</b>`, v => v === w, tx('Cada letra va 3 posiciones por delante: D→A, E→B…', 'Cada lletra va 3 posicions per davant: D→A, E→B…', 'Each letter is 3 ahead: D→A, E→B…'));
  }
  function binary() {
    const n = 16 + (Math.random() * 47 | 0);
    answerUI(`${tx('Convierte de binario a decimal', 'Converteix de binari a decimal', 'Convert binary to decimal')}: <b class="mono">${n.toString(2)}</b>`, v => +v === n, '32 16 8 4 2 1');
  }
  function clue() {
    const live = DISCORD.filter(d => d.code).length;
    answerUI(tx(`Última capa. La clave es el número de servidores de Discord que Lex ha creado (aparece en el capítulo 04).`, `Darrera capa. La clau és el nombre de servidors de Discord que Lex ha creat (surt al capítol 04).`, `Final layer. The key is the number of Discord servers Lex has built (it’s in chapter 04).`), v => +v === 15, tx(`${live} tienen invitación activa… y hay un hueco.`, `${live} tenen invitació activa… i hi ha un forat.`, `${live} have live invites… and there’s a gap.`));
  }
  const layers = [pattern, sequence, cipher, binary, clue];
  function next() {
    L3X.sfx.coin(); score += 100; stage++;
    if (stage >= 5) return win();
    layers[stage]();
  }
  function win() {
    clearInterval(timer); dead = true;
    const secs = (performance.now() - t0) / 1000, final = Math.max(0, Math.round(score + Math.max(0, 300 - secs * 3)));
    const b = best('breach', final); finished(); L3X.unlock('breach');
    box.innerHTML = '';
    ui.overlay('ACCESS GRANTED', `${tx('Cinco capas superadas en', 'Cinc capes superades en', 'Five layers cleared in')} ${secs.toFixed(1)}s · SCORE ${final} · ${t('ui.best')} ${b}<br><span class="mono" style="font-size:12px">${tx('(ficticio: aquí no se ha atacado nada real)', '(fictici: aquí no s’ha atacat res de real)', '(fictional: nothing real was attacked)')}</span>`, tx('Otra vez', 'Un altre cop', 'Again'), restart);
  }
  function restart() { stage = 0; score = 0; dead = false; t0 = performance.now(); clearInterval(timer); timer = setInterval(tick, 100); ui.stage.querySelector('.game-overlay')?.remove(); pattern(); }
  ui.foot.innerHTML = `<span>${tx('Puzles de lógica en una terminal ficticia. Sin hacking real.', 'Trencaclosques de lògica en una terminal fictícia. Sense hacking real.', 'Logic puzzles in a fictional terminal. No real hacking.')}</span>`;
  ui.stat('LAYER <strong>0/5</strong>', '');
  ui.overlay('SYSTEM BREACH', tx('Cinco capas de seguridad ficticias: patrón, secuencia, cifrado, binario y una pista escondida en esta web. Las pistas restan puntos.', 'Cinc capes de seguretat fictícies: patró, seqüència, xifratge, binari i una pista amagada en aquesta web. Les pistes resten punts.', 'Five fictional security layers: pattern, sequence, cipher, binary and a clue hidden on this site. Hints cost points.'), tx('Iniciar', 'Iniciar', 'Begin'), restart);
  return { restart, pause() {}, destroy() { clearInterval(timer); } };
}

/* ═════════ 03 · MEMORY GRID ═════════ */
function memoryGrid(ui) {
  const GLYPHS = ['◆', '▲', '●', '✦', '■', '✕', '⬢', '☾', '✚', '◐', '⚡', '♪', '∞', '⌘', '☍'];
  const LV = { easy: [4, 3], normal: [4, 4], hard: [6, 5] };
  let lv = 'normal', tiles = [], open = [], done = 0, moves = 0, t0 = 0, timer = 0, lock = false;
  function start(level) {
    lv = level; const [c, r] = LV[lv], n = c * r / 2;
    const g = GLYPHS.slice(0, n); tiles = [...g, ...g].sort(() => Math.random() - .5);
    open = []; done = 0; moves = 0; t0 = performance.now(); lock = false;
    clearInterval(timer); timer = setInterval(stat, 200);
    ui.stage.innerHTML = `<div class="mem-grid" style="--c:${c}">${tiles.map((s, i) => `<button type="button" class="mem-tile" data-i="${i}" aria-label="${tx('carta', 'carta', 'card')} ${i + 1}"><span><i>L3X</i><b>${s}</b></span></button>`).join('')}</div>`;
    ui.stage.querySelector('.mem-grid').addEventListener('click', flip);
    ui.stage.querySelector('.mem-tile').focus();
    stat();
  }
  const stat = () => ui.stat(`${tx('PAREJAS', 'PARELLES', 'PAIRS')} <strong>${done}/${tiles.length / 2}</strong> · ${tx('MOV', 'MOV', 'MOVES')} <strong>${moves}</strong>`, `T <strong>${((performance.now() - t0) / 1000).toFixed(1)}s</strong> · ${t('ui.best')} <strong>${best('memory-' + lv) != null ? best('memory-' + lv) + 's' : '—'}</strong>`);
  function flip(e) {
    const b = e.target.closest('.mem-tile'); if (!b || lock || b.classList.contains('up') || b.classList.contains('done')) return;
    b.classList.add('up'); b.setAttribute('aria-label', b.querySelector('b').textContent); open.push(b); L3X.sfx.blip(open.length * 4);
    if (open.length < 2) return;
    moves++; lock = true;
    const [a, c] = open;
    if (a.querySelector('b').textContent === c.querySelector('b').textContent) {
      setTimeout(() => { a.classList.add('done'); c.classList.add('done'); open = []; lock = false; done++; L3X.sfx.coin(); if (done === tiles.length / 2) win(); }, 250);
    } else setTimeout(() => { a.classList.remove('up'); c.classList.remove('up'); open = []; lock = false; }, 700);
  }
  function win() {
    clearInterval(timer); const s = +((performance.now() - t0) / 1000).toFixed(1); const b = best('memory-' + lv, s, true); best('memory', Math.round(s), true); finished();
    ui.overlay(tx('MEMORIA OK', 'MEMÒRIA OK', 'MEMORY OK'), `${s}s · ${moves} ${tx('movimientos', 'moviments', 'moves')} · ${t('ui.best')} ${b}s (${lv})`, tx('Otra vez', 'Un altre cop', 'Again'), () => start(lv));
  }
  function choose() {
    const o = ui.overlay('MEMORY GRID', tx('Encuentra todas las parejas de glifos. Elige dificultad:', 'Troba totes les parelles de glifs. Tria dificultat:', 'Find every glyph pair. Pick a difficulty:'));
    o.firstChild.insertAdjacentHTML('beforeend', `<div class="row" style="display:flex;gap:8px;justify-content:center">${Object.keys(LV).map(k => `<button type="button" class="btn ${k === 'normal' ? 'btn-primary' : 'btn-ghost'}" data-lv="${k}">${k.toUpperCase()} · ${LV[k][0]}×${LV[k][1]}</button>`).join('')}</div>`);
    o.addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (b) { o.remove(); start(b.dataset.lv); } });
    o.querySelector('[data-lv="normal"]').focus();
  }
  ui.foot.innerHTML = `<span>${tx('Tab para moverte, Enter para girar', 'Tab per moure’t, Enter per girar', 'Tab to move, Enter to flip')}</span>`;
  ui.stat('', '');
  choose();
  return { restart: choose, pause() {}, destroy() { clearInterval(timer); } };
}

/* ═════════ 04 · REACTION TEST ═════════ */
function reactionTest(ui) {
  const pad = document.createElement('button'); pad.type = 'button'; pad.className = 'react-pad'; ui.stage.appendChild(pad);
  let state = 'idle', t0 = 0, to = 0, res = [];
  const label = (a, b = '') => { pad.innerHTML = `${a}${b ? `<small>${b}</small>` : ''}`; };
  const stat = () => ui.stat(`${tx('INTENTO', 'INTENT', 'TRY')} <strong>${Math.min(res.length + 1, 5)}/5</strong>`, `${t('ui.best')} <strong>${best('reaction') != null ? best('reaction') + 'ms' : '—'}</strong>`);
  function arm() {
    state = 'wait'; pad.className = 'react-pad wait'; label(tx('Espera…', 'Espera…', 'Wait…'), tx('pulsa cuando se ponga cian', 'prem quan es posi cian', 'hit it when it turns cyan'));
    to = setTimeout(() => { state = 'go'; pad.className = 'react-pad go'; label(tx('¡AHORA!', 'ARA!', 'NOW!')); t0 = performance.now(); L3X.sfx.blip(12); }, 1200 + Math.random() * 2300);
  }
  function hit() {
    if (state === 'idle' || state === 'result') { if (res.length >= 5) res = []; stat(); return arm(); }
    if (state === 'wait') { clearTimeout(to); state = 'result'; pad.className = 'react-pad early'; label(tx('Demasiado pronto', 'Massa aviat', 'Too early'), tx('pulsa para repetir este intento', 'prem per repetir aquest intent', 'press to retry this attempt')); L3X.sfx.error(); return; }
    if (state === 'go') {
      const ms = Math.round(performance.now() - t0); res.push(ms); state = 'result'; pad.className = 'react-pad'; L3X.sfx.click(); stat();
      if (res.length >= 5) {
        const avg = Math.round(res.reduce((a, b) => a + b) / res.length), b = best('reaction', avg, true); finished();
        label(`${avg} ms`, `${tx('media de 5', 'mitjana de 5', 'average of 5')}: ${res.join(' · ')} — ${t('ui.best')} ${b} ms<br>${tx('Solo mide esta sesión en este dispositivo: la latencia de pantalla y ratón también cuenta.', 'Només mesura aquesta sessió en aquest dispositiu: la latència de pantalla i ratolí també compta.', 'Only measures this session on this device: screen and mouse latency count too.')}`);
      } else label(`${ms} ms`, tx('pulsa para el siguiente', 'prem per al següent', 'press for the next one'));
    }
  }
  pad.addEventListener('pointerdown', e => { e.preventDefault(); hit(); });
  pad.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); hit(); } });
  label('REACTION TEST', tx('pulsa (o Espacio) para empezar · 5 intentos', 'prem (o Espai) per començar · 5 intents', 'press (or Space) to start · 5 tries'));
  stat(); ui.foot.innerHTML = `<span>${tx('Ratón, toque, Espacio o Enter.', 'Ratolí, toc, Espai o Enter.', 'Mouse, tap, Space or Enter.')}</span>`;
  return { restart() { clearTimeout(to); res = []; state = 'idle'; hit(); }, pause() {}, focus: () => pad.focus(), destroy() { clearTimeout(to); } };
}

/* ═════════ 05 · TERMINAL CHALLENGE ═════════ */
function terminalChallenge(ui) {
  const POOL = [
    [tx('Abre la aplicación de Discord', 'Obre l’aplicació de Discord', 'Open the Discord app'), ['open discord']],
    [tx('Cambia al tema aurora', 'Canvia al tema aurora', 'Switch to the aurora theme'), ['theme aurora']],
    [tx('Muestra quién es Lex', 'Mostra qui és Lex', 'Show who Lex is'), ['whoami']],
    [tx('Pon el idioma en catalán', 'Posa l’idioma en català', 'Set the language to Catalan'), ['lang ca']],
    [tx('Limpia la pantalla', 'Neteja la pantalla', 'Clear the screen'), ['clear']],
    [tx('Lista los servicios', 'Llista els serveis', 'List the services'), ['services']],
    [tx('Copia el email', 'Copia el correu', 'Copy the email'), ['copy email']],
    [tx('Muestra la versión del sistema', 'Mostra la versió del sistema', 'Show the system version'), ['version']],
    [tx('Lanza el juego de memoria', 'Llança el joc de memòria', 'Launch the memory game'), ['play memory']],
    [tx('Activa el modo minimal', 'Activa el mode minimal', 'Enable minimal mode'), ['mode minimal']],
    [tx('Enseña la ayuda', 'Mostra l’ajuda', 'Show the help'), ['help']],
    [tx('Muestra la información del sistema', 'Mostra la informació del sistema', 'Show the system info'), ['system', 'neofetch']],
    [tx('Muestra la formación', 'Mostra la formació', 'Show the education'), ['education']],
    [tx('Muestra las redes sociales', 'Mostra les xarxes socials', 'Show the social links'), ['socials']],
  ];
  const box = document.createElement('div'); box.className = 'tchal'; ui.stage.appendChild(box);
  let tasks = [], i = 0, t0 = 0, ts = 0, errors = 0, timer = 0;
  function start() {
    tasks = POOL.slice().sort(() => Math.random() - .5).slice(0, 8); i = 0; errors = 0; t0 = ts = performance.now();
    ui.stage.querySelector('.game-overlay')?.remove();
    clearInterval(timer); timer = setInterval(stat, 100); show();
  }
  const stat = () => ui.stat(`TASK <strong>${Math.min(i + 1, 8)}/8</strong> · ERR <strong>${errors}</strong>`, `T <strong>${((performance.now() - t0) / 1000).toFixed(1)}s</strong>`);
  function show() {
    box.innerHTML = `<div class="task"><span class="m">TASK ${i + 1}/8 ·</span> <b>${esc(tasks[i][0])}</b></div>
      <div class="term" style="height:auto;border-radius:10px;border:1px solid rgba(255,255,255,.12)"><div class="term-line"><span class="p">lex@l3x-system:~$</span><input class="term-input" type="text" autocomplete="off" spellcheck="false" aria-label="Comando"></div><div class="term-sugg"></div></div>
      <p class="mono" style="font-size:12px;color:#8b8ea3;margin-top:10px">${tx('El comando no se ejecuta: solo se comprueba. Pista: «help» en la terminal real lista todos.', 'L’ordre no s’executa: només es comprova. Pista: «help» al terminal real les llista totes.', 'Commands aren’t executed, only checked. Tip: “help” in the real terminal lists them all.')}</p>`;
    const inp = box.querySelector('input'), sg = box.querySelector('.term-sugg');
    inp.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Escape') return import('./arcade.js').then(m => m.close());
      if (e.key !== 'Enter') { L3X.sfx.type(); return; }
      const v = inp.value.trim().toLowerCase().replace(/\s+/g, ' ');
      if (tasks[i][1].includes(v)) { L3X.sfx.coin(); sg.textContent = `✓ ${((performance.now() - ts) / 1000).toFixed(2)}s`; i++; ts = performance.now(); if (i >= 8) return win(); setTimeout(show, 280); }
      else { errors++; L3X.sfx.error(); sg.innerHTML = `<span class="e">✕ ${esc(v || '…')}</span>`; inp.select(); }
    });
    inp.focus();
  }
  function win() {
    clearInterval(timer); const s = (performance.now() - t0) / 1000, score = Math.max(0, Math.round(1000 - s * 15 - errors * 40));
    const b = best('challenge', score); finished();
    ui.overlay('CHALLENGE COMPLETE', `${s.toFixed(1)}s · ${errors} ${tx('errores', 'errors', 'errors')} · SCORE ${score} · ${t('ui.best')} ${b}`, tx('Otra vez', 'Un altre cop', 'Again'), start);
  }
  ui.stat('', '');
  ui.overlay('TERMINAL CHALLENGE', tx('Ocho instrucciones. Escribe el comando correcto lo más rápido posible. Los errores penalizan.', 'Vuit instruccions. Escriu l’ordre correcta tan ràpid com puguis. Els errors penalitzen.', 'Eight instructions. Type the right command as fast as you can. Mistakes cost points.'), tx('Empezar', 'Començar', 'Start'), start);
  return { restart: start, pause() {}, destroy() { clearInterval(timer); } };
}

/* ═════════ 06 · DISCOVER THE SECRET ═════════ */
function discoverSecret(ui) {
  const box = document.createElement('div'); box.className = 'breach'; ui.stage.appendChild(box);
  const render = () => {
    const f = L3X.found, next = DISCOVERIES.find(d => !f.has(d.id));
    ui.stat(`${tx('ENCONTRADOS', 'TROBATS', 'FOUND')} <strong>${f.size}/${DISCOVERIES.length}</strong>`, '');
    box.innerHTML = `<h4>DISCOVERY SCANNER</h4>
      <p>${tx('Catorce secretos repartidos por todo el universo. Este escáner te da una pista del siguiente que te falta, nada más.', 'Catorze secrets repartits per tot l’univers. Aquest escàner et dona una pista del següent que et falta, res més.', 'Fourteen secrets spread across the universe. This scanner gives you a hint for the next one you’re missing, nothing more.')}</p>
      <div class="breach-grid" style="--n:7">${DISCOVERIES.map(d => `<button type="button" class="${f.has(d.id) ? 'on' : ''}" title="${f.has(d.id) ? d.name : '???'}" aria-label="${f.has(d.id) ? d.name : '???'}">${f.has(d.id) ? '◆' : '?'}</button>`).join('')}</div>
      <div class="log">${next ? `> ${tx('siguiente señal', 'següent senyal', 'next signal')}: <span class="w">${esc(t(next.hint))}</span>` : `> ${tx('TODO DESCUBIERTO. Gracias por explorar de verdad.', 'TOT DESCOBERT. Gràcies per explorar de debò.', 'EVERYTHING FOUND. Thanks for truly exploring.')}`}</div>
      <div class="row"><button type="button" class="btn btn-primary btn-sm" data-scan>${tx('Escanear otra pista', 'Escanejar una altra pista', 'Scan another hint')}</button></div>`;
    box.querySelector('[data-scan]').addEventListener('click', () => {
      const miss = DISCOVERIES.filter(d => !L3X.found.has(d.id)); if (!miss.length) return;
      const d = miss[Math.random() * miss.length | 0]; L3X.sfx.blip(9);
      box.querySelector('.log').innerHTML = `> ${tx('señal', 'senyal', 'signal')}: <span class="w">${esc(t(d.hint))}</span>`;
    });
  };
  render();
  const on = () => render(); document.addEventListener('l3x:unlock', on);
  ui.foot.innerHTML = `<span>${tx('Se guardan solo en tu navegador.', 'Es desen només al teu navegador.', 'Stored only in your browser.')}</span>`;
  return { restart: render, pause() {}, destroy() { document.removeEventListener('l3x:unlock', on); } };
}
