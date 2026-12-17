/* L3X — FREQUENCY LAB. Secuenciador techno de 16 pasos sintetizado en Web Audio
   + visualizador generativo. Sin sonido también se mueve (energía del patrón).
   El micrófono es opcional, pide permiso y se analiza solo en local. */
import { getCtx, getMaster, audioState } from './sound.js';
import { t } from './i18n.js';

const TRACKS = ['KICK', 'HAT', 'CLAP', 'BASS', 'STAB'];
const PRESETS = {
  WAREHOUSE: ['1000100010001000', '0010001000100010', '0000100000001000', '0010010000100101', '0000000100000000'],
  MINIMAL: ['1000100010001000', '0101010101010101', '0000000000001000', '1001000010010000', '0000000000000010'],
  ACID: ['1000100010001000', '0010001000100011', '0000100000001000', '1011011010110110', '0000000000000000'],
  BREAK: ['1000001000100000', '1010101010101010', '0000100100001000', '1000000110000010', '0001000000010000'],
};
const BASS_NOTES = [0, 0, 3, 0, 7, 0, 10, 12, 0, 0, 3, 5, 0, 7, 0, 3];

export function init(L3X) {
  const seqEl = document.getElementById('seq'), cv = document.getElementById('fq-canvas');
  if (!seqEl || seqEl._init) return; seqEl._init = true;
  const S = { grid: PRESETS.WAREHOUSE.map(r => [...r].map(Number)), bpm: 132, step: -1, playing: false, preset: 'WAREHOUSE', energy: 0, kick: 0, mic: null };
  let analyser = null, micAn = null, data = null, timer = 0, nextTime = 0, ctx = null;

  // rejilla accesible
  seqEl.innerHTML = TRACKS.map((tr, r) => `<span class="seq-label">${tr}</span>` + Array.from({ length: 16 }, (_, c) => `<button type="button" data-r="${r}" data-c="${c}" aria-label="${tr} paso ${c + 1}" aria-pressed="${!!S.grid[r][c]}"></button>`).join('')).join('');
  const cells = [...seqEl.querySelectorAll('button')];
  const paint = () => cells.forEach(b => b.setAttribute('aria-pressed', String(!!S.grid[b.dataset.r][b.dataset.c])));
  seqEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.grid[b.dataset.r][b.dataset.c] ^= 1; paint(); L3X.sfx.click(); });

  // ─── síntesis ───
  function ensureAudio() {
    ctx = getCtx(); if (!ctx) return null;
    if (!analyser) { analyser = ctx.createAnalyser(); analyser.fftSize = 512; data = new Uint8Array(analyser.frequencyBinCount); analyser.connect(getMaster()); }
    return ctx;
  }
  const out = () => analyser;
  function env(g, t0, a, d, peak) { g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(peak, t0 + a); g.gain.exponentialRampToValueAtTime(.0001, t0 + a + d); }
  function kick(t0) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t0); o.frequency.exponentialRampToValueAtTime(42, t0 + .12); env(g, t0, .002, .38, .9); o.connect(g).connect(out()); o.start(t0); o.stop(t0 + .45); }
  let noiseBuf = null;
  function noise(t0, dur, type, f, peak) {
    if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = 1.2; const g = ctx.createGain(); env(g, t0, .001, dur, peak); s.connect(fl).connect(g).connect(out()); s.start(t0, Math.random() * .5); s.stop(t0 + dur + .05);
  }
  function bass(t0, n, acid) { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = 55 * Math.pow(2, n / 12); f.type = 'lowpass'; f.Q.value = acid ? 14 : 5; f.frequency.setValueAtTime(acid ? 2400 : 900, t0); f.frequency.exponentialRampToValueAtTime(140, t0 + .18); env(g, t0, .004, .2, .32); o.connect(f).connect(g).connect(out()); o.start(t0); o.stop(t0 + .3); }
  function stab(t0) { [0, 3, 7, 10].forEach(n => { const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'square'; o.frequency.value = 220 * Math.pow(2, n / 12); f.type = 'bandpass'; f.frequency.value = 1400; env(g, t0, .003, .25, .05); o.connect(f).connect(g).connect(out()); o.start(t0); o.stop(t0 + .3); }); }
  function schedule() {
    const spb = 60 / S.bpm / 4;
    while (nextTime < ctx.currentTime + .12) {
      const st = (S.step + 1) % 16; S.step = st;
      const audible = audioState().enabled;
      if (audible) {
        if (S.grid[0][st]) kick(nextTime);
        if (S.grid[1][st]) noise(nextTime, st % 4 === 2 ? .12 : .04, 'highpass', 7000, .25);
        if (S.grid[2][st]) { noise(nextTime, .16, 'bandpass', 1500, .5); noise(nextTime + .012, .12, 'bandpass', 1300, .35); }
        if (S.grid[3][st]) bass(nextTime, BASS_NOTES[st], S.preset === 'ACID');
        if (S.grid[4][st]) stab(nextTime);
      }
      const ms = (nextTime - ctx.currentTime) * 1000;
      setTimeout(() => visualStep(st), Math.max(0, ms));
      nextTime += spb;
    }
  }
  let visTimer = 0;
  function visualStep(st) {
    cells.forEach(b => b.classList.toggle('now', +b.dataset.c === st));
    if (S.grid[0][st]) S.kick = 1;
    S.energy = Math.min(1, S.energy + S.grid.reduce((a, r) => a + r[st], 0) * .18);
  }
  function play() {
    if (S.playing) return stop();
    S.playing = true; L3X.unlock('dj');
    document.getElementById('fq-play').textContent = t('fq.stop');
    if (ensureAudio()) { nextTime = ctx.currentTime + .05; S.step = -1; timer = setInterval(schedule, 25); }
    else { // sin Web Audio: solo visual
      S.step = -1; visTimer = setInterval(() => { S.step = (S.step + 1) % 16; visualStep(S.step); }, 60000 / S.bpm / 4);
    }
    if (!audioState().enabled) L3X.toast(L3X.getLang() === 'en' ? 'Visuals only — turn sound on to hear it' : L3X.getLang() === 'ca' ? 'Només visual — activa el so per escoltar-lo' : 'Solo visual — activa el sonido para escucharlo', { icon: '∅', label: 'FREQUENCY', ms: 4200 });
    loop();
  }
  function stop() { S.playing = false; clearInterval(timer); clearInterval(visTimer); cells.forEach(b => b.classList.remove('now')); document.getElementById('fq-play').textContent = t('fq.play'); }
  document.addEventListener('l3x:lang', () => { document.getElementById('fq-play').textContent = S.playing ? t('fq.stop') : t('fq.play'); });

  document.getElementById('fq-play').addEventListener('click', play);
  document.getElementById('fq-rand').addEventListener('click', () => { S.grid = S.grid.map((r, i) => r.map((_, c) => +(Math.random() < [.3, .5, .15, .35, .08][i] || (i === 0 && c % 4 === 0)))); paint(); L3X.sfx.blip(5); });
  const pb = document.getElementById('fq-preset');
  pb.addEventListener('click', () => { const k = Object.keys(PRESETS); S.preset = k[(k.indexOf(S.preset) + 1) % k.length]; S.grid = PRESETS[S.preset].map(r => [...r].map(Number)); pb.textContent = 'Preset: ' + S.preset; paint(); L3X.sfx.click(); });
  const bpm = document.getElementById('fq-bpm'); bpm.addEventListener('input', () => { S.bpm = +bpm.value; document.getElementById('fq-bpm-v').textContent = S.bpm; if (visTimer) { clearInterval(visTimer); visTimer = setInterval(() => { S.step = (S.step + 1) % 16; visualStep(S.step); }, 60000 / S.bpm / 4); } });
  const freq = document.getElementById('frecuencia');
  document.getElementById('fq-full').addEventListener('click', () => { freq.classList.toggle('is-full'); resize(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && freq.classList.contains('is-full')) { freq.classList.remove('is-full'); resize(); } });
  // micrófono opcional
  const mic = document.createElement('button'); mic.type = 'button'; mic.className = 'btn btn-ghost btn-sm'; mic.textContent = 'MIC';
  mic.title = 'Analizar el micrófono en local (pide permiso)';
  document.querySelector('.freq-ctl').appendChild(mic);
  mic.addEventListener('click', async () => {
    if (S.mic) { S.mic.getTracks().forEach(tr => tr.stop()); S.mic = null; micAn = null; mic.textContent = 'MIC'; return; }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      ensureAudio(); S.mic = st;
      const src = ctx.createMediaStreamSource(st); const an = ctx.createAnalyser(); an.fftSize = 512; src.connect(an); // no se conecta a los altavoces
      micAn = an; mic.textContent = 'MIC ●'; loop();
    } catch (e) { L3X.toast('Micrófono no disponible o permiso denegado', { icon: '!' }); }
  });

  // ─── visualizador ───
  let c, W, H, raf = 0, vis = false;
  function resize() { const dpr = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect(); cv.width = r.width * dpr; cv.height = r.height * dpr; c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); W = r.width; H = r.height; draw(); }
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  let rot = 0;
  function draw() {
    if (!c) return;
    const acc = css('--acc'), acc2 = css('--acc-2'), cy = css('--cy');
    c.fillStyle = 'rgba(5,4,9,.32)'; c.fillRect(0, 0, W, H);
    let bins = null;
    if (micAn) { micAn.getByteFrequencyData(data); bins = data; } else if (analyser && S.playing && audioState().enabled) { analyser.getByteFrequencyData(data); bins = data; }
    const n = 64;
    S.energy *= .9; S.kick *= .86; rot += .002 + S.energy * .01;
    // anillo geométrico
    const cx = W / 2, cyy = H / 2, R = Math.min(W, H) * .22 * (1 + S.kick * .25);
    c.save(); c.translate(cx, cyy); c.rotate(rot);
    for (let k = 0; k < 3; k++) { c.strokeStyle = [acc, acc2, cy][k]; c.globalAlpha = .5 - k * .12; c.beginPath(); const sides = 6 + k * 2; for (let i = 0; i <= sides; i++) { const a = i / sides * Math.PI * 2, rr = R * (1 + k * .35) + (S.energy * 20 * (k + 1)); i ? c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.stroke(); }
    c.restore();
    // espectro radial + barras
    c.globalAlpha = 1;
    for (let i = 0; i < n; i++) {
      const v = bins ? bins[i * 2] / 255 : Math.max(0, S.energy * (1 - i / n) * (.6 + .4 * Math.sin(i * .7 + rot * 30)));
      const bw = W / n;
      const g = c.createLinearGradient(0, H, 0, H - v * H * .8); g.addColorStop(0, acc2); g.addColorStop(1, cy);
      c.fillStyle = g; c.globalAlpha = .75; c.fillRect(i * bw + 1, H - v * H * .7, bw - 2, v * H * .7);
      const a = i / n * Math.PI * 2 + rot; const r1 = R * .6, r2 = r1 + v * R * .9;
      c.strokeStyle = acc; c.globalAlpha = .8; c.beginPath(); c.moveTo(cx + Math.cos(a) * r1, cyy + Math.sin(a) * r1); c.lineTo(cx + Math.cos(a) * r2, cyy + Math.sin(a) * r2); c.stroke();
    }
    c.globalAlpha = 1; c.fillStyle = css('--ink'); c.font = '600 11px "JetBrains Mono", monospace'; c.textAlign = 'left';
    c.fillText(`L3X//SEQ  ${S.preset}  ${S.bpm} BPM  STEP ${String(Math.max(0, S.step) + 1).padStart(2, '0')}/16${S.mic ? '  MIC' : ''}`, 16, 22);
  }
  function loop() { if (raf) return; const f = () => { raf = 0; draw(); if (vis && (S.playing || S.mic || S.energy > .01 || S.kick > .01)) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) loop(); }).observe(cv);
  addEventListener('resize', resize, { passive: true });
  resize(); S.energy = .8; loop();
}
