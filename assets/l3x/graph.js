/* L3X — GRAPH ENGINE. Mapa del universo (simulación de fuerzas en canvas)
   y red de comunidades de Discord. Se pausan fuera de pantalla. */
import { t, getLang } from './i18n.js';
import { UNIVERSE } from './data.js';

const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function hidpi(cv) {
  const dpr = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
  cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr);
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { c, w: r.width, h: r.height };
}
function visibleLoop(el, step) {
  let raf = 0, vis = false;
  const loop = () => { raf = 0; if (step() !== false && vis && !document.hidden) raf = requestAnimationFrame(loop); };
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop); });
  io.observe(el);
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  document.addEventListener('visibilitychange', kick);
  return { kick, stop() { io.disconnect(); cancelAnimationFrame(raf); raf = 0; document.removeEventListener('visibilitychange', kick); } };
}

/* ══════════ UNIVERSE MAP ══════════ */
export function universe(L3X) {
  const cv = document.getElementById('universe-canvas'); if (!cv) return;
  const list = document.getElementById('universe-list');
  const panel = document.getElementById('universe-panel');
  let G = hidpi(cv);
  const N = UNIVERSE.nodes.map((n, i) => {
    const a = i / UNIVERSE.nodes.length * Math.PI * 2;
    const R = n.ring === 0 ? 0 : n.ring === 1 ? 150 : 270;
    return { ...n, x: G.w / 2 + Math.cos(a) * R, y: G.h / 2 + Math.sin(a) * R, vx: 0, vy: 0, r: n.ring === 0 ? 30 : n.ring === 1 ? 17 : 12, fixed: false };
  });
  const byId = Object.fromEntries(N.map(n => [n.id, n]));
  const E = UNIVERSE.edges.map(([a, b]) => [byId[a], byId[b]]);
  const nb = id => E.filter(([a, b]) => a.id === id || b.id === id).map(([a, b]) => (a.id === id ? b : a));
  let sel = byId.lex, hover = null, cam = { x: 0, y: 0, z: 1 }, energy = 1, tick = 0;

  // lista accesible (teclado, lectores de pantalla, móvil)
  list.innerHTML = N.map(n => `<button type="button" role="listitem" data-id="${n.id}" aria-pressed="${n === sel}">${n.label}</button>`).join('') +
    `<button type="button" data-zoom="1" aria-label="Zoom +">+</button><button type="button" data-zoom="-1" aria-label="Zoom −">−</button>`;
  list.addEventListener('click', e => {
    const b = e.target.closest('[data-id]'); if (b) { select(byId[b.dataset.id]); return; }
    const z = e.target.closest('[data-zoom]'); if (z) { cam.z = Math.max(.6, Math.min(1.8, cam.z + (+z.dataset.zoom) * .2)); loop.kick(); }
  });

  function select(n) {
    sel = n; energy = Math.max(energy, .5);
    L3X.sfx.blip(n.ring * 3);
    list.querySelectorAll('[data-id]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === n.id)));
    panel.querySelector('#up-title').textContent = n.label;
    panel.querySelector('#up-info').textContent = t(n.info);
    panel.querySelector('#up-items').innerHTML = (n.items || []).map(i => `<li>${i}</li>`).join('');
    panel.querySelector('#up-links').innerHTML = (getLang() === 'en' ? 'CONNECTS TO ' : getLang() === 'ca' ? 'CONNECTA AMB ' : 'CONECTA CON ') + nb(n.id).map(m => `<b>${m.label}</b>`).join(' · ');
    const go = panel.querySelector('#up-go'); go.setAttribute('href', n.to);
    panel.classList.remove('flash'); void panel.offsetWidth; panel.classList.add('flash');
    loop.kick();
  }
  document.addEventListener('l3x:lang', () => select(sel));

  const toWorld = (x, y) => ({ x: (x - G.w / 2) / cam.z + G.w / 2 - cam.x, y: (y - G.h / 2) / cam.z + G.h / 2 - cam.y });
  const pick = (x, y) => { const p = toWorld(x, y); return N.find(n => Math.hypot(n.x - p.x, n.y - p.y) < n.r + 10); };

  // cada nodo tiene un "hogar" en su anillo (elipse que se adapta al lienzo);
  // los muelles lo devuelven allí y la repulsión evita solapes.
  const rings = [0, 1, 2].map(r => N.filter(n => n.ring === r));
  rings.forEach((arr, r) => arr.forEach((n, k) => { n.ang = -Math.PI / 2 + (k + (r === 2 ? .5 : 0)) / arr.length * Math.PI * 2; }));
  function homes() {
    const cx = G.w / 2, cy = G.h * .45, m = G.w < 560;
    for (const n of N) {
      const rx = n.ring === 0 ? 0 : n.ring === 1 ? G.w * (m ? .27 : .22) : G.w * (m ? .33 : .38);
      const ry = n.ring === 0 ? 0 : n.ring === 1 ? G.h * .25 : G.h * .37;
      n.hx = cx + Math.cos(n.ang) * rx; n.hy = cy + Math.sin(n.ang) * ry;
    }
  }
  homes();
  N.forEach(n => { n.x = n.hx; n.y = n.hy; });
  function physics() {
    homes();
    for (const a of N) {
      for (const b of N) { if (a === b) continue; const dx = a.x - b.x, dy = a.y - b.y, d2 = Math.max(dx * dx + dy * dy, 400); if (d2 > 14400) continue; const f = Math.min(900 / d2, 1.5); a.vx += dx * f * .02; a.vy += dy * f * .02; }
      a.vx += (a.hx - a.x) * .035; a.vy += (a.hy - a.y) * .035;
    }
    let ke = 0;
    for (const n of N) {
      if (n.fixed) { n.vx = n.vy = 0; continue; }
      n.vx = Math.max(-30, Math.min(30, n.vx * .8)); n.vy = Math.max(-30, Math.min(30, n.vy * .8));
      if (!isFinite(n.vx + n.vy + n.x + n.y)) { n.x = n.hx; n.y = n.hy; n.vx = n.vy = 0; }
      n.x += n.vx; n.y += n.vy; ke += Math.abs(n.vx) + Math.abs(n.vy);
    }
    return ke;
  }
  // asentar la constelación antes de pintar
  for (let i = 0; i < 260; i++) physics();

  function draw() {
    const { c, w, h } = G; tick++;
    const acc = css('--acc'), ink = css('--ink'), mute = css('--mute'), cy = css('--cy');
    c.clearRect(0, 0, w, h);
    c.save(); c.translate(w / 2, h / 2); c.scale(cam.z, cam.z); c.translate(-w / 2 + cam.x, -h / 2 + cam.y);
    const lit = new Set([sel.id, ...nb(sel.id).map(n => n.id)]);
    for (const [a, b] of E) {
      const on = (a === sel || b === sel), hv = hover && (a === hover || b === hover);
      c.strokeStyle = on ? acc : hv ? ink : mute; c.globalAlpha = on ? .9 : hv ? .5 : .16; c.lineWidth = on ? 1.6 : 1;
      c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
      if (on && !L3X.reduced) { const k = ((tick * .012) + (a.x % 1)) % 1, s = a === sel ? a : b, o = a === sel ? b : a; c.fillStyle = cy; c.globalAlpha = 1; c.beginPath(); c.arc(s.x + (o.x - s.x) * k, s.y + (o.y - s.y) * k, 2.4, 0, 7); c.fill(); }
    }
    c.globalAlpha = 1;
    for (const n of N) {
      const on = lit.has(n.id), isSel = n === sel;
      const col = `hsl(${n.hue} 85% ${on ? 72 : 55}%)`;
      if (isSel) { c.strokeStyle = col; c.globalAlpha = .35; c.beginPath(); c.arc(n.x, n.y, n.r + 10 + Math.sin(tick * .05) * 3, 0, 7); c.stroke(); c.globalAlpha = 1; }
      if (!isFinite(n.x + n.y)) continue;
      const g = c.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 2.2); g.addColorStop(0, col); g.addColorStop(1, 'transparent');
      c.globalAlpha = on ? .55 : .18; c.fillStyle = g; c.beginPath(); c.arc(n.x, n.y, n.r * 2.2, 0, 7); c.fill();
      c.globalAlpha = on ? 1 : .55; c.fillStyle = css('--bg'); c.strokeStyle = col; c.lineWidth = isSel ? 2.5 : 1.4;
      c.beginPath(); c.arc(n.x, n.y, n.r, 0, 7); c.fill(); c.stroke();
      c.fillStyle = on ? ink : mute; c.font = `${n.ring === 0 ? 800 : 600} ${n.ring === 0 ? 15 : 10.5}px "JetBrains Mono", monospace`; c.textAlign = 'center';
      { const hw = c.measureText(n.label).width / 2 + 4, sx = (n.x - w / 2 + cam.x) * cam.z + w / 2, lx = Math.max(hw, Math.min(w - hw, sx)); c.fillText(n.label, n.x + (lx - sx) / cam.z, n.ring === 0 ? n.y + 5 : n.y + n.r + 16); }
      // satélites: conocimientos concretos orbitando el nodo seleccionado
      if (isSel && n.items) n.items.forEach((it, k) => {
        const a = k / n.items.length * Math.PI * 2 + tick * (L3X.reduced ? 0 : .004), R = n.r + 46;
        const x = n.x + Math.cos(a) * R, y = n.y + Math.sin(a) * R;
        c.globalAlpha = .4; c.strokeStyle = col; c.beginPath(); c.moveTo(n.x, n.y); c.lineTo(x, y); c.stroke();
        c.globalAlpha = 1; c.fillStyle = cy; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill();
        c.fillStyle = ink; c.font = '500 10px "JetBrains Mono", monospace'; c.fillText(it, x, y - 8);
      });
      c.globalAlpha = 1;
    }
    c.restore();
  }
  const loop = visibleLoop(cv, () => { if (!L3X.reduced) energy = Math.max(.05, energy * .995); const ke = physics(); draw(); return !(L3X.reduced && ke < .05); });

  // interacción: pulsar selecciona, arrastrar nodo lo mueve, arrastrar el vacío desplaza
  let drag = null, moved = false, start = null;
  cv.addEventListener('pointerdown', e => {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const n = pick(x, y); moved = false; start = { x, y, cx: cam.x, cy: cam.y };
    drag = n || 'pan'; if (n) n.fixed = true;
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (!drag) { const h = pick(x, y); if (h !== hover) { hover = h; cv.dataset.cursor = h ? h.label : 'DRAG'; loop.kick(); } return; }
    if (Math.hypot(x - start.x, y - start.y) > 4) moved = true;
    if (drag === 'pan') { cam.x = start.cx + (x - start.x) / cam.z; cam.y = start.cy + (y - start.y) / cam.z; }
    else { const p = toWorld(x, y); drag.x = p.x; drag.y = p.y; }
    loop.kick();
  });
  const end = e => {
    if (drag && drag !== 'pan') { drag.fixed = false; if (!moved) select(drag); }
    drag = null;
  };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); cam.z = Math.max(.6, Math.min(1.8, cam.z - e.deltaY * .002)); loop.kick(); }, { passive: false });
  addEventListener('resize', () => { G = hidpi(cv); loop.kick(); }, { passive: true });
  panel.querySelector('#up-go').addEventListener('click', e => { e.preventDefault(); L3X.goto(sel.to); });
  select(sel);
}

/* ══════════ DISCORD NETWORK ══════════ */
export function discordNet(cv, view, list, L3X, onSelect) {
  let G = hidpi(cv);
  const cats = { creadores: 0, gaming: 1, comunidad: 2 };
  const nodes = list.map(d => {
    const btn = view.querySelector(`[data-dc="${d.n}"]`);
    return { d, btn, x: 0, y: 0, ph: Math.random() * 7 };
  });
  function layout() {
    const w = G.w, h = G.h, mobile = w < 600;
    const centers = mobile ? [[w * .5, h * .22], [w * .5, h * .5], [w * .5, h * .78]] : [[w * .25, h * .42], [w * .5, h * .74], [w * .75, h * .42]];
    const groups = {};
    nodes.forEach(n => { const k = n.d.retired ? 'x' : n.d.cat; (groups[k] ||= []).push(n); });
    Object.entries(groups).forEach(([k, arr]) => {
      if (k === 'x') { arr.forEach(n => { n.bx = w * .5; n.by = mobile ? h * .06 + 20 : h * .16; }); return; }
      const [cx, cy] = centers[cats[k]];
      const R = Math.min(w, h) * (mobile ? .13 : .16);
      arr.forEach((n, i) => { const a = i / arr.length * Math.PI * 2 - Math.PI / 2; n.bx = cx + Math.cos(a) * R * (arr.length > 2 ? 1 : .6); n.by = cy + Math.sin(a) * R * (arr.length > 2 ? 1 : .6); });
    });
  }
  // conexiones reales: misma categoría o módulos compartidos (p. ej. Modo Comunidad)
  const edges = [];
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    const a = nodes[i].d, b = nodes[j].d; if (a.retired || b.retired) continue;
    if (a.cat === b.cat) edges.push([nodes[i], nodes[j], 'cat']);
    else if (a.features.includes('Modo Comunidad') && b.features.includes('Modo Comunidad')) edges.push([nodes[i], nodes[j], 'mod']);
  }
  let sel = null, hov = null, tick = 0;
  layout();
  function draw() {
    tick++;
    const { c, w, h } = G, acc = css('--acc'), mute = css('--mute'), cy = css('--cy');
    c.clearRect(0, 0, w, h);
    nodes.forEach(n => { const f = L3X.reduced ? 0 : 1; n.x = n.bx + Math.sin(tick * .01 + n.ph) * 5 * f; n.y = n.by + Math.cos(tick * .013 + n.ph) * 5 * f; });
    const focus = sel || hov;
    edges.forEach(([a, b, k]) => {
      const on = focus && (a.d.n === focus || b.d.n === focus);
      c.strokeStyle = on ? acc : k === 'cat' ? `hsl(${a.d.cat ? { creadores: 268, gaming: 190, comunidad: 300 }[a.d.cat] : 0} 70% 60%)` : mute;
      c.globalAlpha = focus ? (on ? .9 : .05) : k === 'cat' ? .28 : .1;
      c.setLineDash(k === 'mod' ? [3, 5] : []); c.lineWidth = on ? 1.5 : 1;
      c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
      if (on && !L3X.reduced) { const s = (tick * .01) % 1; c.globalAlpha = 1; c.fillStyle = cy; c.beginPath(); c.arc(a.x + (b.x - a.x) * s, a.y + (b.y - a.y) * s, 2, 0, 7); c.fill(); }
    });
    c.setLineDash([]); c.globalAlpha = 1;
    // etiquetas de categoría
    c.font = '600 10px "JetBrains Mono", monospace'; c.fillStyle = mute; c.textAlign = 'center';
    const lbl = { creadores: 'CREATORS & STREAMS', gaming: 'GAMING & MOTOR', comunidad: 'COMMUNITY & SOCIAL' };
    Object.keys(cats).forEach(k => { const g = nodes.filter(n => n.d.cat === k); if (!g.length) return; const x = g.reduce((s, n) => s + n.bx, 0) / g.length, y = g.reduce((s, n) => s + n.by, 0) / g.length; c.fillText(lbl[k], x, y + 4); });
    nodes.forEach(n => {
      if (!n.btn) return;
      n.btn.style.left = n.x + 'px'; n.btn.style.top = n.y + 'px';
      n.btn.classList.toggle('is-dim', !!focus && focus !== n.d.n && !edges.some(([a, b]) => (a.d.n === focus && b === n) || (b.d.n === focus && a === n)));
      n.btn.classList.toggle('is-sel', sel === n.d.n);
    });
  }
  const loop = visibleLoop(cv, () => { draw(); return !L3X.reduced; });
  const enter = e => { const b = e.target.closest('[data-dc]'); hov = b ? +b.dataset.dc : null; loop.kick(); };
  view.addEventListener('pointerover', enter); view.addEventListener('focusin', enter);
  view.addEventListener('pointerout', () => { hov = null; loop.kick(); });
  const onResize = () => { G = hidpi(cv); layout(); loop.kick(); };
  addEventListener('resize', onResize, { passive: true });
  draw();
  return {
    select(n) { sel = n; loop.kick(); },
    destroy() { loop.stop(); removeEventListener('resize', onResize); view.removeEventListener('pointerover', enter); view.removeEventListener('focusin', enter); G.c.clearRect(0, 0, G.w, G.h); },
  };
}
