/* L3X — SOUND. Todo sintetizado con Web Audio: cero archivos, cero copyright.
   Nunca suena nada hasta que la persona activa el sonido explícitamente. */
let ctx = null, master = null, sfxBus = null, ambBus = null, amb = null;
const state = { enabled: false, sfx: true, ambient: false, volume: 0.6 };

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14; comp.ratio.value = 4;
  master.connect(comp).connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.connect(master);
  ambBus = ctx.createGain(); ambBus.gain.value = 0; ambBus.connect(master);
  sync();
  return ctx;
}
function sync() {
  if (!ctx) return;
  const now = ctx.currentTime;
  master.gain.setTargetAtTime(state.enabled ? state.volume : 0, now, .05);
  sfxBus.gain.setTargetAtTime(state.sfx ? 1 : 0, now, .05);
  ambBus.gain.setTargetAtTime(state.enabled && state.ambient ? .5 : 0, now, .8);
  if (state.enabled && state.ambient) startAmbient(); else stopAmbient();
}
export function configure(s) {
  Object.assign(state, s);
  if (state.enabled) { ensure(); ctx?.resume(); }
  sync();
}
export const audioState = () => ({ ...state });
export function getCtx() { ensure(); ctx?.resume(); return ctx; }
export function getMaster() { ensure(); return master; }

function tone({ f = 440, f2 = null, type = 'sine', dur = .12, gain = .2, attack = .004, delay = 0, q = null, bus = sfxBus }) {
  if (!state.enabled || !state.sfx || !ensure()) return;
  const t0 = ctx.currentTime + delay;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t0);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + attack);
  g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  let node = o;
  if (q) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = q; o.connect(fl); node = fl; }
  node.connect(g).connect(bus);
  o.start(t0); o.stop(t0 + dur + .05);
}
function noise({ dur = .08, gain = .15, hp = 2000, delay = 0 }) {
  if (!state.enabled || !state.sfx || !ensure()) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
  const g = ctx.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(sfxBus); src.start(t0);
}

export const sfx = {
  click: () => tone({ f: 1800, f2: 900, type: 'square', dur: .04, gain: .05, q: 3000 }),
  hover: () => tone({ f: 2600, type: 'sine', dur: .03, gain: .02 }),
  type: () => noise({ dur: .02, gain: .05, hp: 4000 }),
  open: () => { tone({ f: 320, f2: 880, type: 'triangle', dur: .18, gain: .12 }); tone({ f: 1320, type: 'sine', dur: .12, gain: .05, delay: .08 }); },
  close: () => tone({ f: 700, f2: 180, type: 'triangle', dur: .16, gain: .1 }),
  notify: () => { tone({ f: 880, type: 'sine', dur: .12, gain: .1 }); tone({ f: 1320, type: 'sine', dur: .2, gain: .08, delay: .09 }); },
  error: () => { tone({ f: 180, type: 'sawtooth', dur: .14, gain: .08, q: 900 }); tone({ f: 140, type: 'sawtooth', dur: .18, gain: .08, q: 900, delay: .1 }); },
  secret: () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone({ f, type: 'triangle', dur: .3, gain: .09, delay: i * .07 })),
  whoosh: () => noise({ dur: .35, gain: .08, hp: 600 }),
  startup: () => {
    [130.8, 196, 261.6, 392, 523.2].forEach((f, i) => tone({ f, type: 'sine', dur: 1.6 - i * .15, gain: .08, attack: .2, delay: i * .12 }));
    tone({ f: 65.4, type: 'triangle', dur: 2, gain: .12, attack: .3 });
  },
  coin: () => { tone({ f: 988, type: 'square', dur: .06, gain: .06 }); tone({ f: 1319, type: 'square', dur: .2, gain: .06, delay: .06 }); },
  hit: () => { noise({ dur: .2, gain: .2, hp: 200 }); tone({ f: 200, f2: 40, type: 'sawtooth', dur: .3, gain: .12 }); },
  blip: (n = 0) => tone({ f: 440 * Math.pow(2, n / 12), type: 'square', dur: .08, gain: .05, q: 4000 }),
};

/* Ambiente: drone grave con acordes lentos y aire filtrado. Muy bajito. */
function startAmbient() {
  if (amb || !ctx) return;
  const nodes = [];
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 2;
  const lfo = ctx.createOscillator(); const lfoG = ctx.createGain();
  lfo.frequency.value = .05; lfoG.gain.value = 500; lfo.connect(lfoG).connect(lp.frequency); lfo.start();
  const g = ctx.createGain(); g.gain.value = .06; lp.connect(g).connect(ambBus);
  [55, 82.4, 110, 164.8, 196].forEach((f, i) => {
    const o = ctx.createOscillator(); o.type = i % 2 ? 'sawtooth' : 'triangle';
    o.frequency.value = f; o.detune.value = (i - 2) * 6;
    const og = ctx.createGain(); og.gain.value = i < 2 ? .5 : .18;
    o.connect(og).connect(lp); o.start(); nodes.push(o);
  });
  amb = { nodes, lfo, g };
}
function stopAmbient() {
  if (!amb) return;
  const a = amb; amb = null;
  setTimeout(() => { a.nodes.forEach(o => { try { o.stop(); } catch (e) {} }); try { a.lfo.stop(); } catch (e) {} }, 2500);
}
