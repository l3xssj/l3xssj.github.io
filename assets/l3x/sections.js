/* L3X — SECTIONS. Renderiza los capítulos a partir de data.js y les da vida. */
import { t, getLang } from './i18n.js';
import { DISCORD, DISCORD_CATS, VERIF, PROJECTS, SERVICES, PROCESS, CHECKLIST, FAQ, EDUCATION, SELF_TAUGHT, LANGS, TRAITS, INTERESTS, SOCIALS, LINKS, DISCOVERIES, STATUS, SKILLS, GOALS, GOAL_STATUS, JOURNEY, MYWORLD, CREATIVE, PROFILE } from './data.js';

let L3X, $, $$, sfx;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const coarse = matchMedia('(pointer: coarse)').matches;
const rendered = () => document.dispatchEvent(new CustomEvent('l3x:rendered'));

export function init(api) {
  L3X = api; ({ $, $$, sfx } = api);
  identity(); lab(); discord(); systems(); knowledge(); myWorld(); creative(); journey(); arcade(); connection();
  lazyWhenNear('#universo', () => import('./graph.js').then(m => m.universe(L3X)));
  lazyWhenNear('#frecuencia', () => import('./freq.js').then(m => m.init(L3X)));
  document.addEventListener('l3x:lang', () => { identityText(); labRender(); dcRender(); systemsRender(); knowledge(); myWorldRender(); creative(); journey(); arcade(); connection(); rendered(); });
  rendered();
}
function lazyWhenNear(sel, fn) {
  const el = $(sel); if (!el) return;
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: '600px 0px' });
  io.observe(el);
}
function tilt(el, max = 8) {
  if (coarse) return;
  el.addEventListener('pointermove', e => {
    if (L3X.reduced) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', ((x - .5) * max) + 'deg'); el.style.setProperty('--rx', (-(y - .5) * max) + 'deg');
    el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
  });
  el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
}

/* ═════════ 01 IDENTITY ═════════ */
function identityText() {
  $('#id-interests').innerHTML = INTERESTS.map(i => `<div><b>${esc(i[getLang()][0])}</b><small>${esc(i[getLang()][1])}</small></div>`).join('');
  const w = $('.morph-word'); if (w) w.dataset.words = t('id.words');
}
function identity() {
  identityText();
  const card = $('#id-card');
  tilt(card, 14);
  card.addEventListener('click', () => { const on = card.getAttribute('aria-pressed') !== 'true'; card.setAttribute('aria-pressed', String(on)); sfx.whoosh(); });
  // CREO → APRENDO → RESUELVO: la palabra respira en el eje de anchura
  const w = $('.morph-word'); let i = 0, iv = 0;
  const io = new IntersectionObserver(([e]) => {
    clearInterval(iv);
    if (!e.isIntersecting || L3X.reduced) return;
    iv = setInterval(() => {
      const words = w.dataset.words.split(',');
      w.classList.toggle('wide');
      setTimeout(() => { i = (i + 1) % words.length; w.textContent = words[i]; }, 520);
    }, 2200);
  });
  io.observe(w);
}

/* ═════════ 03 PROJECT LAB ═════════ */
let labFilter = 'all';
function cover(p, canvas) {
  // portada generativa a partir de los datos reales del proyecto (sin imágenes inventadas)
  const c = canvas.getContext('2d'), W = canvas.width = 640, H = canvas.height = 400;
  const h = p.hue; let seed = [...p.id].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  c.fillStyle = `hsl(${h} 40% 6%)`; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(W * .7, H * .35, 10, W * .7, H * .35, W * .6); g.addColorStop(0, `hsla(${h},85%,60%,.55)`); g.addColorStop(1, 'transparent');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = `hsla(${h},90%,80%,.5)`; c.lineWidth = 1;
  if (p.kind === 'community') { const pts = Array.from({ length: 14 }, () => [W * .15 + rnd() * W * .7, H * .15 + rnd() * H * .7]); pts.forEach((a, i) => pts.slice(i + 1).forEach(b => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 160) { c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } })); pts.forEach(([x, y]) => { c.fillStyle = `hsl(${h} 90% 80%)`; c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }); }
  else if (p.kind === 'systems') { for (let y = 40; y < H - 30; y += 26) { const w = 80 + rnd() * 380; c.fillStyle = `hsla(${h},90%,70%,${.15 + rnd() * .5})`; c.fillRect(40, y, w, 10); c.fillStyle = `hsla(${h},90%,90%,.8)`; c.font = '11px JetBrains Mono, monospace'; c.fillText((rnd() * 100).toFixed(0).padStart(3, '0') + '°', 50 + w, y + 9); } }
  else if (p.kind === 'av') { c.beginPath(); for (let x = 0; x < W; x += 3) { const y = H / 2 + Math.sin(x * .03) * 60 * Math.sin(x * .007) + (rnd() - .5) * 40; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); for (let x = 20; x < W; x += 14) { const hh = rnd() * 120; c.fillStyle = `hsla(${h},90%,70%,.35)`; c.fillRect(x, H - 30 - hh, 8, hh); } }
  else { c.font = '13px JetBrains Mono, monospace'; for (let y = 34; y < H; y += 22) { let x = 30; while (x < W - 40) { const w = 20 + rnd() * 80; c.fillStyle = `hsla(${h + rnd() * 60},80%,${50 + rnd() * 30}%,.6)`; c.fillRect(x, y, w, 8); x += w + 10; } } }
  c.font = '900 120px Archivo, sans-serif'; c.fillStyle = 'rgba(255,255,255,.06)'; c.fillText(p.code.slice(-3), W - 260, H - 30);
}
const statusOf = p => t(STATUS[p.status]);
function labRender() {
  const track = $('#lab-track');
  const kinds = [['all', t('ui.all')], ...Object.keys(STATUS).map(k => [k, t(STATUS[k])])];
  $('#lab-filters').innerHTML = kinds.map(([k, n]) => `<button type="button" class="chip" data-k="${k}" aria-pressed="${labFilter === k}">${esc(n)}${k !== 'all' ? ` <small>${PROJECTS.filter(p => p.status === k).length}</small>` : ''}</button>`).join('');
  track.innerHTML = PROJECTS.map(p => `
    <article class="lab-card ${labFilter !== 'all' && labFilter !== p.status ? 'is-hidden' : ''}" style="--h:${p.hue}" data-id="${p.id}">
      <div class="lab-cover">${p.cover ? `<img src="${p.cover}" alt="${esc(t(p.title))}" loading="lazy" width="1280" height="800">` : '<canvas aria-hidden="true"></canvas>'}<span class="lab-code">${p.code}</span><span class="status st-${p.status}">${esc(statusOf(p))}</span></div>
      <div class="lab-body">
        <span class="lab-kicker">${esc(t(p.kicker))}</span>
        <h3>${esc(t(p.title))}</h3>
        <p>${esc(t(p.body))}</p>
        <ul class="tags">${p.tags.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <button type="button" class="lab-open" data-cursor="OPEN">${getLang() === 'en' ? 'OPEN PROJECT' : getLang() === 'ca' ? 'OBRIR PROJECTE' : 'ABRIR PROYECTO'}</button>
      </div>
    </article>`).join('');
  $$('.lab-card', track).forEach(card => { const p = PROJECTS.find(x => x.id === card.dataset.id); const cv = $('canvas', card); if (cv) cover(p, cv); tilt(card, 6); });
}
function lab() {
  labRender();
  $('#lab-filters').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; labFilter = b.dataset.k; sfx.click(); labRender(); $('#lab-track').scrollTo({ left: 0, behavior: 'smooth' }); rendered(); });
  $('#lab-track').addEventListener('click', e => { const c = e.target.closest('.lab-card'); if (c) openProject(c.dataset.id, c); });
  $('#lab-track').addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); $('#lab-track').scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 420, behavior: 'smooth' }); }
  });
  // rueda vertical → horizontal solo si el carril puede moverse en esa dirección (sin secuestrar el scroll)
  $('#lab-track').addEventListener('wheel', e => {
    const tr = e.currentTarget; if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.shiftKey) return;
    tr.scrollLeft += e.deltaY; e.preventDefault();
  }, { passive: false });
  document.addEventListener('l3x:project', e => { const c = $(`.lab-card[data-id="${e.detail}"]`); if (c) openProject(e.detail, c); });
}
function projectExtras(p) {
  const L = getLang(), T = (es, ca, en) => ({ es, ca, en })[L];
  let h = '';
  if (p.evolution) h += `<h3 class="dt-h mono">${T('EVOLUCIÓN', 'EVOLUCIÓ', 'EVOLUTION')}</h3><ol class="dt-evo">${p.evolution.map(e => `<li><b class="mono">${esc(e.when)}</b><span>${esc(t(e.t))}</span></li>`).join('')}</ol>`;
  if (p.decisions) h += `<h3 class="dt-h mono">${T('DECISIONES DE DISEÑO', 'DECISIONS DE DISSENY', 'DESIGN DECISIONS')}</h3><ul class="dt-list">${p.decisions[L].map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (p.learn) h += `<h3 class="dt-h mono">${T('LO QUE APRENDÍ', 'EL QUE VAIG APRENDRE', 'WHAT I LEARNT')}</h3><ul class="dt-list">${p.learn[L].map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const sk = SKILLS.filter(k => p.skills?.includes(k.id));
  if (sk.length) h += `<h3 class="dt-h mono">${T('HABILIDADES RELACIONADAS', 'HABILITATS RELACIONADES', 'RELATED SKILLS')}</h3><p class="dt-skills">${sk.map(k => `<a href="#perfil" data-close-go data-skill="${k.id}">${esc(t(k.n))} →</a>`).join('')}</p>`;
  return h;
}
function openProject(id, card) {
  const p = PROJECTS.find(x => x.id === id); if (!p) return;
  const layer = $('#layer-detail');
  sfx.open();
  const r = card.getBoundingClientRect();
  const go = () => {
    layer.hidden = false; layer._restore = card.querySelector('.lab-open');
    const i = PROJECTS.indexOf(p);
    layer.innerHTML = `<div class="detail" role="dialog" aria-modal="true" aria-labelledby="dt-t" style="--h:${p.hue}">
      <button type="button" class="btn btn-ghost btn-sm detail-close" data-close>✕ ${t('ui.close')}</button>
      <div class="detail-cover">${p.cover ? `<img src="${p.cover}" alt="">` : '<canvas aria-hidden="true"></canvas>'}</div>
      <div class="detail-body">
        <p class="ch-num mono reveal-line">${p.code} · ${esc(t(p.kicker)).toUpperCase()}</p>
        <h2 id="dt-t" class="reveal-line" style="animation-delay:.08s">${esc(t(p.title))}</h2>
        <p class="reveal-line" style="animation-delay:.16s">${esc(t(p.body))}</p>
        <p class="detail-status reveal-line" style="animation-delay:.2s"><span class="status st-${p.status}">${esc(statusOf(p))}</span></p>
        <div class="tech-lit" aria-label="Tecnologías">${p.tags.map(x => `<span>${esc(x)}</span>`).join('')}</div>
        ${projectExtras(p)}
        <div class="detail-nav reveal-line" style="animation-delay:.3s">
          ${p.links.map(l => `<a class="btn btn-primary" href="${l.u}" ${l.u.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : 'data-close-go'}>${esc(t(l.l))} ↗</a>`).join('')}
          <button type="button" class="btn btn-ghost" data-nav="${(i - 1 + PROJECTS.length) % PROJECTS.length}">← ${t('ui.prev')}</button>
          <button type="button" class="btn btn-ghost" data-nav="${(i + 1) % PROJECTS.length}">${t('ui.next')} →</button>
        </div>
      </div></div>`;
    const cv = $('.detail-cover canvas', layer); if (cv) cover(p, cv);
    $$('.tech-lit span', layer).forEach((s, k) => setTimeout(() => s.classList.add('on'), 300 + k * 130));
    $('[data-close]', layer).focus();
    layer.onclick = e => {
      if (e.target.closest('[data-close]')) { L3X.closeLayers(); sfx.close(); }
      const n = e.target.closest('[data-nav]'); if (n) { const q = PROJECTS[+n.dataset.nav]; L3X.closeLayers(); openProject(q.id, $(`.lab-card[data-id="${q.id}"]`) || card); }
      const g = e.target.closest('[data-close-go]'); if (g) { e.preventDefault(); e.stopPropagation(); L3X.closeLayers(); L3X.goto(g.getAttribute('href')); if (g.dataset.skill) setTimeout(() => focusSkill(g.dataset.skill), 500); }
    };
  };
  if (L3X.reduced || !L3X.S.fx.transitions) return go();
  // FLIP: la tarjeta se expande hasta pantalla completa
  const ghost = document.createElement('div');
  ghost.className = 'flip-ghost';
  Object.assign(ghost.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', background: `radial-gradient(circle at 70% 30%, hsl(${p.hue} 80% 55% / .5), transparent 60%), var(--bg)` });
  document.body.appendChild(ghost);
  requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(ghost.style, { left: 0, top: 0, width: '100vw', height: '100vh', borderRadius: 0 })));
  setTimeout(() => { go(); ghost.remove(); }, 650);
}

/* ═════════ 04 DISCORD ARCHIVE ═════════ */
const dc = { mode: 'network', cat: 'all', q: '', focus: 0, sel: null, net: null };
const hueOf = d => DISCORD_CATS[d.cat].hue;
function dcList() {
  const q = dc.q.toLowerCase().trim();
  return DISCORD.filter(d => (dc.cat === 'all' || d.cat === dc.cat) &&
    (!q || [d.name, d.channel, d.code, ...d.features, t(d.desc), d.cat ? t(DISCORD_CATS[d.cat]) : ''].join(' ').toLowerCase().includes(q)));
}
function dcCard(d) {
  return `<article class="dc-card" style="--h:${hueOf(d)}" data-n="${d.n}">
    <div class="dc-card-top"><img src="${d.icon}" alt="" loading="lazy" width="48" height="48"><div><span class="dc-n">${String(d.n).padStart(2, '0')} / ${DISCORD.length} · ${esc(t(DISCORD_CATS[d.cat])).toUpperCase()}</span><h3>${esc(d.name)}</h3></div></div>
    <p>${esc(t(d.desc))}</p>
    <div class="dc-row"><span>${esc(d.channel)}</span><span>${esc(t(VERIF[d.verif]))}</span></div>
    <div class="dc-actions"><a class="btn btn-primary btn-sm" href="${d.url}" target="_blank" rel="noopener noreferrer">${t('ui.visit')}</a><button type="button" class="btn btn-ghost btn-sm" data-dc="${d.n}">${t('ui.details')}</button></div>
  </article>`;
}
function dcDrawer(d) {
  return `<aside class="dc-drawer" role="dialog" aria-label="${esc(d.name)}" style="--h:${hueOf(d)}">
    <button type="button" class="icon-btn x" data-dc-close aria-label="${t('ui.close')}">✕</button>
    <img src="${d.icon}" alt="">
    <p class="mono" style="font-size:10.5px;color:var(--acc);letter-spacing:.14em;margin:12px 0 0">${String(d.n).padStart(2, '0')} / ${DISCORD.length}</p>
    <h3>${d.retired ? t('ui.retired') : esc(d.name)}</h3>
    <p style="color:var(--soft)">${esc(t(d.desc))}</p>
    ${d.retired ? `<p class="mono" style="font-size:11px;color:var(--mute)" data-ghost-hint>404 · signal lost</p>` : `
    <dl><div><dt>${t('ui.category')}</dt><dd>${esc(t(DISCORD_CATS[d.cat]))}</dd></div><div><dt>${t('ui.channel')}</dt><dd>${esc(d.channel)}</dd></div><div><dt>${t('ui.verif')}</dt><dd>${esc(t(VERIF[d.verif]))}</dd></div><div><dt>${t('ui.invite')}</dt><dd class="mono">discord.com/${d.code}</dd></div></dl>
    <ul class="feat">${d.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-primary btn-sm" href="${d.url}" target="_blank" rel="noopener noreferrer">${t('ui.visit')}</a><button type="button" class="btn btn-ghost btn-sm" data-copy="${d.url}">${t('ui.copy')}</button></div>`}
  </aside>`;
}
function dcRender() {
  const stage = $('#dc-stage'), view = $('#dc-view');
  stage.dataset.mode = dc.mode;
  $$('#dc-modes button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === dc.mode)));
  const cats = [['all', `${t('ui.all')} (${DISCORD.length})`], ...Object.entries(DISCORD_CATS).map(([k, v]) => [k, `${t(v)} (${DISCORD.filter(d => d.cat === k).length})`])];
  $('#dc-filters').innerHTML = cats.map(([k, n]) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="${dc.cat === k}">${esc(n)}</button>`).join('');
  const list = dcList();
  $('#dc-count').textContent = `${list.length} / ${DISCORD.length} ${t('ui.communities')}`;
  if (dc.mode === 'grid') view.innerHTML = `<div class="dc-grid">${list.map(dcCard).join('')}</div>`;
  else if (dc.mode === 'index') view.innerHTML = `<div class="dc-table-wrap"><table class="dc-index"><thead><tr><th>#</th><th>${getLang() === 'en' ? 'SERVER' : 'SERVIDOR'}</th><th>${t('ui.category').toUpperCase()}</th><th>${t('ui.channel').toUpperCase()}</th><th>${t('ui.verif').toUpperCase()}</th><th></th></tr></thead><tbody>${list.map(d => `<tr><td class="mono">${String(d.n).padStart(2, '0')}</td><td>${d.retired ? `<span class="muted">— ${t('ui.retired')}</span>` : `<img src="${d.icon}" alt="" loading="lazy">${esc(d.name)}`}</td><td class="mono">${d.cat ? esc(t(DISCORD_CATS[d.cat])) : '—'}</td><td class="mono">${esc(d.channel)}</td><td class="mono">${d.verif != null ? esc(t(VERIF[d.verif])) : '404'}</td><td>${d.retired ? `<button type="button" class="btn btn-ghost btn-sm" data-dc="${d.n}">${t('ui.details')}</button>` : `<a class="text-link" href="${d.url}" target="_blank" rel="noopener noreferrer">${t('ui.open')} ↗</a>`}</td></tr>`).join('')}</tbody></table></div>`;
  else if (dc.mode === 'focus') {
    if (!list.length) { view.innerHTML = `<p class="muted">${t('ui.noresults')}</p>`; return; }
    dc.focus = (dc.focus + list.length) % list.length;
    const d = list[dc.focus];
    view.innerHTML = `<div class="dc-focus"><button type="button" class="dc-arrow" data-focus="-1" aria-label="${t('ui.prev')}">←</button>
      <div class="dc-focus-card" style="--h:${hueOf(d)}"><img src="${d.icon}" alt="">
        <div><p class="mono" style="font-size:11px;letter-spacing:.16em;color:var(--acc);margin:0">${String(d.n).padStart(2, '0')} / ${DISCORD.length} · ${d.cat ? esc(t(DISCORD_CATS[d.cat])).toUpperCase() : t('ui.retired').toUpperCase()}</p>
        <h3>${d.retired ? '— — —' : esc(d.name)}</h3><p>${esc(t(d.desc))}</p>
        ${d.retired ? '' : `<ul class="feat">${d.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul><p class="mono" style="font-size:12px;color:var(--mute)">${esc(d.channel)} · ${esc(t(VERIF[d.verif]))}</p><a class="btn btn-primary" href="${d.url}" target="_blank" rel="noopener noreferrer">${t('ui.visit')}</a>`}</div></div>
      <button type="button" class="dc-arrow" data-focus="1" aria-label="${t('ui.next')}">→</button></div>`;
  } else {
    // RED: nodos DOM accesibles + líneas en canvas
    view.innerHTML = list.map(d => `<button type="button" class="dc-node" data-dc="${d.n}" style="--h:${hueOf(d)}" aria-label="${esc(d.name)}"><img src="${d.icon}" alt="" loading="lazy"><span>${esc(d.name)}</span></button>`).join('');
    import('./graph.js').then(m => { dc.net?.destroy(); dc.net = m.discordNet($('#dc-network'), view, list, L3X, n => openDrawer(n)); });
  }
  if (dc.mode !== 'network') { dc.net?.destroy(); dc.net = null; }
  if (dc.sel) { const d = DISCORD.find(x => x.n === dc.sel); if (d) view.insertAdjacentHTML('beforeend', dcDrawer(d)); }
}
function openDrawer(n) {
  const d = DISCORD.find(x => x.n === +n); if (!d) return;
  sfx.open();
  dc.sel = d.n;
  $('.dc-drawer')?.remove();
  $('#dc-view').insertAdjacentHTML('beforeend', dcDrawer(d));
  dc.net?.select(d.n);
  $('.dc-drawer [data-dc-close]')?.focus();
}
function discord() {
  $('#dc-modes').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (!b) return; dc.mode = b.dataset.mode; dc.sel = null; sfx.click(); dcRender(); });
  $('#dc-filters').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; dc.cat = b.dataset.cat; dc.focus = 0; dc.sel = null; sfx.click(); dcRender(); });
  $('#dc-search').addEventListener('input', e => { dc.q = e.target.value; dc.focus = 0; dc.sel = null; dcRender(); });
  $('#dc-view').addEventListener('click', e => {
    const f = e.target.closest('[data-focus]'); if (f) { dc.focus += +f.dataset.focus; sfx.click(); dcRender(); return; }
    if (e.target.closest('[data-dc-close]')) { dc.sel = null; $('.dc-drawer')?.remove(); dc.net?.select(null); sfx.close(); return; }
    const b = e.target.closest('[data-dc]'); if (b) openDrawer(b.dataset.dc);
  });
  $('#dc-stage').addEventListener('keydown', e => {
    if (e.key === 'Escape' && dc.sel) { dc.sel = null; $('.dc-drawer')?.remove(); dc.net?.select(null); }
    if (dc.mode === 'focus' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { dc.focus += e.key === 'ArrowRight' ? 1 : -1; dcRender(); $(`#dc-view [data-focus="${e.key === 'ArrowRight' ? 1 : -1}"]`)?.focus(); }
  });
  // en móvil la red arranca como galería: más cómoda con el dedo
  if (innerWidth < 600) dc.mode = 'grid';
  lazyWhenNear('#comunidades', dcRender);
  dcRender.call && $('#dc-count') && ($('#dc-count').textContent = `${DISCORD.length} ${t('ui.communities')}`);
}

/* ═════════ 05 SYSTEMS ═════════ */
const ICONS = { cpu: 'CPU', gauge: 'OPT', discord: 'DSC', nodes: 'CFG', code: '</>', wave: 'AV' };
function systemsRender() {
  const L = getLang();
  $('#procs').innerHTML = `<div class="procs-head" role="presentation"><span>PID</span><span>${L === 'en' ? 'PROCESS' : L === 'ca' ? 'PROCÉS' : 'PROCESO'}</span><span>${L === 'en' ? 'SCOPE' : 'ABAST'.replace('ABAST', L === 'ca' ? 'ABAST' : 'ALCANCE')}</span><span></span></div>` +
    SERVICES.map(s => `<div class="proc" role="listitem" data-id="${s.id}">
      <button type="button" class="proc-row" aria-expanded="false" aria-controls="pb-${s.id}"><span class="pid">${s.pid} · ${ICONS[s.icon]}</span><span class="pname">${esc(t(s.title))}</span><span class="pscope">● ${t('ui.scope')}</span><span class="pchev" aria-hidden="true">▸</span></button>
      <div class="proc-body" id="pb-${s.id}"><div><div class="proc-inner">
        <p class="proc-sum">${esc(t(s.sum))}</p>
        <div><h3 class="ph">${t('ui.includes')}</h3><ul>${s.inc[L].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div><h3 class="ph">${t('ui.need')}</h3><p>${esc(t(s.need))}</p><h3 class="ph">${t('ui.how')}</h3><p class="mono" style="font-size:12px">${PROCESS.map(p => p[L][0]).join(' → ')}</p>
        <a class="btn btn-primary btn-sm" href="mailto:${LINKS.email}?subject=${encodeURIComponent('[L3X] ' + t(s.title))}">${t('ui.request')} ↗</a></div>
      </div></div></div></div>`).join('');
  $('#flow').innerHTML = PROCESS.map((p, i) => `<li><span class="fl-n">0${i + 1}</span><b>${esc(p[L][0])}</b><p>${esc(p[L][1])}</p></li>`).join('');
  $('#diag-list').innerHTML = CHECKLIST.map((c, i) => `<li><label><input type="checkbox" data-i="${i}"><span>${esc(t(c))}</span></label></li>`).join('');
  $('#faq-list').innerHTML = FAQ.map(f => `<details><summary>${esc(t(f.q))}</summary><p>${esc(t(f.a))}</p></details>`).join('');
  diagUpdate();
}
function diagUpdate() {
  const on = $$('#diag-list input:checked').map(i => +i.dataset.i);
  const L = getLang();
  $('#diag-count').textContent = `${on.length}/6`;
  const out = $('#diag-out');
  if (!on.length) out.textContent = t('ui.diag0');
  else {
    const hints = { es: ['arranque y procesos de inicio', 'temperaturas, polvo y ventilación', 'procesos en segundo plano y memoria', 'drivers y actualizaciones recientes', 'almacenamiento y limpieza lógica', 'rendimiento: GPU, drivers y cuellos de botella'], ca: ['arrencada i processos d’inici', 'temperatures, pols i ventilació', 'processos en segon pla i memòria', 'drivers i actualitzacions recents', 'emmagatzematge i neteja lògica', 'rendiment: GPU, drivers i colls d’ampolla'], en: ['boot and startup processes', 'temperatures, dust and airflow', 'background processes and memory', 'drivers and recent updates', 'storage and logical clean-up', 'performance: GPU, drivers and bottlenecks'] }[L];
    out.innerHTML = `> ${on.length} ${t('ui.diagN')}\n` + on.map(i => `  <b>▸</b> ${esc(hints[i])}`).join('\n');
  }
  const body = (L === 'en' ? 'Hi Lex, these are the symptoms I notice:\n' : L === 'ca' ? 'Hola Lex, aquests són els símptomes que noto:\n' : 'Hola Lex, estos son los síntomas que noto:\n') + on.map(i => '- ' + t(CHECKLIST[i])).join('\n') + (L === 'en' ? '\n\nMachine / OS:\nSince when:\nWhat I tried:\n' : L === 'ca' ? '\n\nEquip / SO:\nDes de quan:\nQuè he provat:\n' : '\n\nEquipo / SO:\nDesde cuándo:\nQué he probado:\n');
  $('#diag-send').href = `mailto:${LINKS.email}?subject=${encodeURIComponent('[L3X] PC diagnostic')}&body=${encodeURIComponent(body)}`;
}
function systems() {
  systemsRender();
  $('#procs').addEventListener('click', e => {
    const row = e.target.closest('.proc-row'); if (!row) return;
    const p = row.parentElement, open = !p.classList.contains('is-open');
    p.classList.toggle('is-open', open); row.setAttribute('aria-expanded', String(open));
    open ? sfx.open() : sfx.close();
  });
  $('#diag-list').addEventListener('change', () => { sfx.click(); diagUpdate(); });
  document.addEventListener('l3x:service', e => { const p = $(`.proc[data-id="${e.detail}"]`); if (p && !p.classList.contains('is-open')) $('.proc-row', p).click(); p?.scrollIntoView({ block: 'center' }); });
  const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); $$('#flow li').forEach((li, i) => setTimeout(() => li.classList.add('lit'), 300 + i * 350)); }, { threshold: .5 });
  io.observe($('#flow'));
}

/* ═════════ 02 PROFESSIONAL PROFILE ═════════ */
function knowledge() {
  const L = getLang(), T = (es, ca, en) => ({ es, ca, en })[L];
  $('#gitlog').innerHTML = EDUCATION.map((e, i) => `<li><span class="hash">commit ${(0xa3f1c2 + i * 7919).toString(16)}</span> <span class="gl-meta">· ${esc(e.when)} · ${esc(e.where)}</span><span class="gl-title">${esc(t(e.title))}</span>${e.tags.length ? `<span class="gl-tags">+ ${e.tags.map(esc).join(' · ')}</span>` : ''}</li>`).join('') +
    `<li class="gl-self"><span class="hash">HEAD → main</span> <span class="gl-meta">· ${T('desde entonces', 'des de llavors', 'since then')}</span><span class="gl-title">${T('Aprendizaje autodidacta y proyectos propios', 'Aprenentatge autodidacte i projectes propis', 'Self-taught learning and my own projects')}</span></li>`;
  $('#selftaught').innerHTML = SELF_TAUGHT.map(s => `<li><b>## ${esc(s[L][0])}</b><br><span>${esc(s[L][1])}</span></li>`).join('');
  $('#pf-facts').innerHTML = [
    [T('Base', 'Base', 'Based in'), t(PROFILE.city)],
    [T('Formación', 'Formació', 'Education'), T('ESO · Institut de Lliçà d’Amunt (2016–2020)', 'ESO · Institut de Lliçà d’Amunt (2016–2020)', 'Secondary education (ESO) · Institut de Lliçà d’Amunt (2016–2020)')],
    [T('Idiomas', 'Idiomes', 'Languages'), T('Español y catalán nativos · inglés B2', 'Castellà i català natius · anglès B2', 'Spanish & Catalan native · English B2')],
    [T('Cualidades', 'Qualitats', 'Strengths'), T('Paciencia, resolver problemas, ganas de aprender, calma', 'Paciència, resoldre problemes, ganes d’aprendre, calma', 'Patience, problem-solving, eagerness to learn, calm')],
    [T('Busco', 'Busco', 'Looking for'), T('Primera oportunidad profesional: atención al cliente y entornos tecnológicos o digitales', 'Primera oportunitat professional: atenció al client i entorns tecnològics o digitals', 'First professional opportunity: customer service and tech or digital environments')],
    [T('Contacto', 'Contacte', 'Contact'), `<a href="mailto:${LINKS.email}">${LINKS.email}</a>`],
  ].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${k === T('Contacto', 'Contacte', 'Contact') ? v : esc(v)}</dd></div>`).join('');
  $('#goals').innerHTML = GOALS.map(g => `<li class="goal g-${g.status}"><span class="status st-${g.status}">${esc(t(GOAL_STATUS[g.status]))}</span><b>${esc(t(g.t))}</b><small>${esc(t(g.d))}</small></li>`).join('');
  $('#stack-groups').innerHTML = SKILLS.map(k => {
    const prj = PROJECTS.filter(p => p.skills?.includes(k.id)), sv = SERVICES.filter(x => k.services.includes(x.id));
    return `<div class="sg" data-skill="${k.id}" tabindex="-1"><h3>${esc(t(k.n))} <span>${k.tag}</span></h3><div class="cloud">${k.items.map(x => `<span>${esc(x)}</span>`).join('')}</div>
      <p class="sg-links mono">${prj.map(p => `<button type="button" data-project="${p.id}"><i class="dot st-${p.status}"></i>${esc(t(p.title))}</button>`).join('')}${sv.map(x => `<button type="button" data-service="${x.id}">↳ ${esc(t(x.title))}</button>`).join('')}</p></div>`;
  }).join('');
  $('#langs').innerHTML = LANGS.map(l => `<li>${esc(t(l))}</li>`).join('');
  $('#traits').innerHTML = TRAITS[L].map(x => `<span>${esc(x)}</span>`).join('');
  const box = $('#stack-groups');
  if (!box._wired) {
    box._wired = true;
    box.addEventListener('click', e => {
      const p = e.target.closest('[data-project]'), v = e.target.closest('[data-service]');
      if (p) { sfx.click(); L3X.goto('#laboratorio'); setTimeout(() => document.dispatchEvent(new CustomEvent('l3x:project', { detail: p.dataset.project })), 600); }
      if (v) { sfx.click(); L3X.goto('#sistemas'); setTimeout(() => document.dispatchEvent(new CustomEvent('l3x:service', { detail: v.dataset.service })), 600); }
    });
  }
}
function focusSkill(id) {
  const g = $(`.sg[data-skill="${id}"]`); if (!g) return;
  g.scrollIntoView({ block: 'center', behavior: L3X.reduced ? 'auto' : 'smooth' });
  g.classList.remove('flash'); void g.offsetWidth; g.classList.add('flash'); g.focus({ preventScroll: true });
}

/* ═════════ 05 MY DIGITAL WORLD ═════════ */
let mwSel = 0;
function myWorldRender() {
  const orbs = $('#mw-orbs'); if (!orbs) return;
  orbs.innerHTML = MYWORLD.map((w, i) => `<button type="button" class="mw-orb" role="tab" id="mw-tab-${w.id}" aria-controls="mw-panel" aria-selected="${i === mwSel}" tabindex="${i === mwSel ? 0 : -1}" style="--h:${w.hue};--i:${i}" data-i="${i}" data-cursor="OPEN"><span class="mw-glyph mono" aria-hidden="true">${esc(w.glyph)}</span><b>${esc(t(w.n))}</b></button>`).join('');
  const w = MYWORLD[mwSel], L = getLang();
  const panel = $('#mw-panel');
  panel.setAttribute('aria-labelledby', 'mw-tab-' + w.id);
  panel.style.setProperty('--h', w.hue);
  panel.innerHTML = `<p class="mono mw-k">0${mwSel + 1} / 0${MYWORLD.length} · ${esc(t(w.n)).toUpperCase()}</p>
    <p class="mw-line">${esc(t(w.line))}</p>
    <ul class="mw-items">${w.items[L].map((x, k) => `<li style="--k:${k}">${esc(x)}</li>`).join('')}</ul>
    <p class="mw-links">${w.links.map(([to, l]) => to.startsWith('project:') ? `<button type="button" class="text-link" data-project="${to.slice(8)}">${esc(t(l))} →</button>` : `<a class="text-link" href="${to}">${esc(t(l))} →</a>`).join(' ')}</p>`;
}
function myWorld() {
  const orbs = $('#mw-orbs'); if (!orbs) return;
  myWorldRender();
  const pick = i => { mwSel = (i + MYWORLD.length) % MYWORLD.length; sfx.click(); myWorldRender(); $(`.mw-orb[data-i="${mwSel}"]`, orbs)?.focus(); };
  orbs.addEventListener('click', e => { const b = e.target.closest('.mw-orb'); if (b) pick(+b.dataset.i); });
  orbs.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); pick(mwSel + 1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); pick(mwSel - 1); } });
  $('#mw-panel').addEventListener('click', e => { const p = e.target.closest('[data-project]'); if (p) { L3X.goto('#laboratorio'); setTimeout(() => document.dispatchEvent(new CustomEvent('l3x:project', { detail: p.dataset.project })), 600); } });
}

/* ═════════ 06 CREATIVE PROJECTS ═════════ */
function creative() {
  const box = $('#cr-grid'); if (!box) return;
  const L = getLang(), T = (es, ca, en) => ({ es, ca, en })[L];
  box.innerHTML = CREATIVE.map(c => {
    const done = c.steps.filter(s => s.done).length;
    return `<article class="cr-card" style="--h:${c.hue}">
      <div class="cr-screen" aria-hidden="true"><span class="cr-rec mono"><i></i>REC</span><span class="cr-name">${esc(c.name)}</span><span class="cr-scan"></span><span class="cr-soon mono">${T('PRÓXIMAMENTE', 'PROPERAMENT', 'COMING SOON')}</span></div>
      <div class="cr-body">
        <p class="cr-st"><span class="status st-wip">${esc(t(STATUS.wip))}</span> <span class="mono muted">${done}/${c.steps.length}</span></p>
        <h3>${esc(c.name)}</h3>
        <p>${esc(t(c.what))}</p>
        <ol class="cr-steps">${c.steps.map(s => `<li class="${s.done ? 'is-done' : ''}"><i aria-hidden="true">${s.done ? '✓' : '○'}</i>${esc(t(s.t))}<span class="sr-only"> · ${s.done ? T('hecho', 'fet', 'done') : T('pendiente', 'pendent', 'pending')}</span></li>`).join('')}</ol>
        <p class="cr-link mono">${c.url ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer">${T('Ver canal', 'Veure canal', 'See channel')} ↗</a>` : T('Canal: todavía sin publicar', 'Canal: encara sense publicar', 'Channel: not published yet')}</p>
      </div></article>`;
  }).join('') + `<article class="cr-card cr-more"><p class="mono">+ AV</p><h3>${T('Edición y diseño', 'Edició i disseny', 'Editing & design')}</h3><p>${T('La base de los dos proyectos: edición de vídeo e imagen, OBS e IA aplicada a la creatividad.', 'La base dels dos projectes: edició de vídeo i imatge, OBS i IA aplicada a la creativitat.', 'The base for both projects: video and image editing, OBS and AI applied to creativity.')}</p><button type="button" class="text-link" data-project="av">${T('Ver proyecto', 'Veure projecte', 'See project')} →</button></article>`;
  if (!box._wired) { box._wired = true; box.addEventListener('click', e => { const p = e.target.closest('[data-project]'); if (p) { L3X.goto('#laboratorio'); setTimeout(() => document.dispatchEvent(new CustomEvent('l3x:project', { detail: p.dataset.project })), 600); } }); }
}

/* ═════════ 07 MY JOURNEY ═════════ */
function journey() {
  const ol = $('#journey'); if (!ol) return;
  const L = getLang(), T = (es, ca, en) => ({ es, ca, en })[L];
  const label = { edu: T('FORMACIÓN', 'FORMACIÓ', 'EDUCATION'), comm: 'DISCORD', web: 'WEB', now: T('AHORA', 'ARA', 'NOW'), next: T('EN CONSTRUCCIÓN', 'EN CONSTRUCCIÓ', 'UNDER CONSTRUCTION'), open: T('POR ESCRIBIR', 'PER ESCRIURE', 'TO BE WRITTEN') };
  $$('.jr-item', ol).forEach(x => x.remove());
  ol.insertAdjacentHTML('beforeend', JOURNEY.map((j, i) => `<li class="jr-item jr-${j.type}" style="--i:${i}">
    <span class="jr-dot" aria-hidden="true"></span>
    <p class="jr-when mono">${esc(typeof j.when === 'string' ? j.when : t(j.when))} ${j.type === 'now' ? '' : `<span>· ${label[j.type]}</span>`}</p>
    <h3>${esc(t(j.t))}</h3><p>${esc(t(j.d))}</p>${j.to ? `<a class="text-link jr-to" href="${j.to}">${T('Ver', 'Veure', 'See')} →</a>` : ''}</li>`).join(''));
  if (ol._wired) return; ol._wired = true;
  const fill = $('#jr-fill'), items = () => $$('.jr-item', ol);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('lit'); }), { rootMargin: '0px 0px -25% 0px' });
  items().forEach(x => io.observe(x));
  document.addEventListener('l3x:lang', () => items().forEach(x => { x.classList.add('lit'); }));
  let tick = false;
  addEventListener('scroll', () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => { tick = false; const r = ol.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (innerHeight * .7 - r.top) / r.height)); fill.style.transform = `scaleY(${p})`; });
  }, { passive: true });
}

/* ═════════ 07 ARCADE (cabinas) ═════════ */
export const GAMES = [
  { id: 'glitch', hue: 280, name: 'GLITCH RUNNER', tag: { es: 'ARCADE · REFLEJOS', ca: 'ARCADE · REFLEXOS', en: 'ARCADE · REFLEXES' }, d: { es: 'Corre a 300 por un circuito digital. Esquiva los fallos, recoge señal.', ca: 'Corre a 300 per un circuit digital. Esquiva errors, recull senyal.', en: 'Race at 300 through a digital circuit. Dodge glitches, collect signal.' } },
  { id: 'breach', hue: 190, name: 'SYSTEM BREACH', tag: { es: 'PUZLE · LÓGICA', ca: 'PUZLE · LÒGICA', en: 'PUZZLE · LOGIC' }, d: { es: 'Cinco capas de seguridad ficticias. Patrones, secuencias y un cifrado.', ca: 'Cinc capes de seguretat fictícies. Patrons, seqüències i un xifratge.', en: 'Five fictional security layers. Patterns, sequences and a cipher.' } },
  { id: 'memory', hue: 320, name: 'MEMORY GRID', tag: { es: 'MEMORIA · 3 NIVELES', ca: 'MEMÒRIA · 3 NIVELLS', en: 'MEMORY · 3 LEVELS' }, d: { es: 'Glifos iluminados que se esconden. Encuentra las parejas contra el reloj.', ca: 'Glifs il·luminats que s’amaguen. Troba les parelles contra rellotge.', en: 'Lit glyphs that hide. Find the pairs against the clock.' } },
  { id: 'reaction', hue: 170, name: 'REACTION TEST', tag: { es: 'TIEMPO DE REACCIÓN', ca: 'TEMPS DE REACCIÓ', en: 'REACTION TIME' }, d: { es: 'Espera la señal cian. Pulsa. Cinco intentos y tu media.', ca: 'Espera el senyal cian. Prem. Cinc intents i la teva mitjana.', en: 'Wait for the cyan signal. Hit it. Five tries and your average.' } },
  { id: 'challenge', hue: 120, name: 'TERMINAL CHALLENGE', tag: { es: 'COMANDOS · CONTRARRELOJ', ca: 'ORDRES · CONTRARELLOTGE', en: 'COMMANDS · TIME TRIAL' }, d: { es: 'Te doy instrucciones, tú tecleas el comando correcto. Rápido.', ca: 'Et dono instruccions, tu tecleges l’ordre correcta. Ràpid.', en: 'I give instructions, you type the right command. Fast.' } },
  { id: 'secret', hue: 45, name: 'DISCOVER THE SECRET', tag: { es: 'EXPLORACIÓN · TODA LA WEB', ca: 'EXPLORACIÓ · TOTA LA WEB', en: 'EXPLORATION · WHOLE SITE' }, d: { es: 'Catorce descubrimientos escondidos por el universo. Aquí ves tu progreso y pistas.', ca: 'Catorze descobertes amagades per l’univers. Aquí veus el progrés i pistes.', en: 'Fourteen discoveries hidden across the universe. See your progress and hints.' } },
];
function cabArt(g, cv) {
  const c = cv.getContext('2d'), W = cv.width = 320, H = cv.height = 180, h = g.hue;
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  c.strokeStyle = `hsla(${h},90%,70%,.8)`; c.fillStyle = `hsl(${h} 90% 70%)`; c.lineWidth = 1.5;
  if (g.id === 'glitch') { for (let i = 0; i < 12; i++) { const y = H * .55 + i * i * 1.2; c.globalAlpha = .2 + i / 14; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.globalAlpha = 1; for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(W / 2 + i * 10, H * .55); c.lineTo(W / 2 + i * 70, H); c.stroke(); } c.fillRect(W / 2 - 8, H - 40, 16, 22); c.fillStyle = '#ff5f9e'; c.fillRect(W / 2 + 40, H * .7, 30, 8); }
  else if (g.id === 'breach') { c.font = '12px JetBrains Mono, monospace'; for (let y = 16; y < H; y += 16) c.fillText(Array.from({ length: 22 }, () => '01ABCDEF'[Math.random() * 8 | 0]).join(' '), 8, y); c.strokeRect(W / 2 - 50, H / 2 - 20, 100, 40); c.fillStyle = '#000'; c.fillRect(W / 2 - 49, H / 2 - 19, 98, 38); c.fillStyle = `hsl(${h} 90% 70%)`; c.fillText('ACCESS ??', W / 2 - 34, H / 2 + 5); }
  else if (g.id === 'memory') { const g2 = ['◆', '▲', '●', '✦', '■', '✕']; for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) { c.strokeRect(30 + x * 45, 25 + y * 45, 36, 36); if ((x + y) % 3 === 0) { c.font = '20px sans-serif'; c.fillText(g2[(x + y) % 6], 40 + x * 45, 50 + y * 45); } } }
  else if (g.id === 'reaction') { c.beginPath(); c.arc(W / 2, H / 2, 46, 0, 7); c.fill(); c.fillStyle = '#000'; c.font = '700 20px JetBrains Mono, monospace'; c.fillText('NOW', W / 2 - 22, H / 2 + 7); }
  else if (g.id === 'challenge') { c.font = '13px JetBrains Mono, monospace'; ['$ open discord', '✓ 0.84s', '$ theme aurora', '✓ 1.12s', '$ _'].forEach((s, i) => c.fillText(s, 20, 34 + i * 28)); }
  else { c.font = '900 90px Archivo, sans-serif'; c.fillText('?', W / 2 - 24, H / 2 + 32); for (let i = 0; i < 40; i++) c.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
}
function arcade() {
  const box = $('#cabinets');
  box.innerHTML = GAMES.map(g => {
    const best = L3X.store.get('best:' + g.id, null);
    const bestTxt = g.id === 'secret' ? `${String(L3X.found.size).padStart(2, '0')}/${DISCOVERIES.length}` : best != null ? `${t('ui.best')}: ${best}${g.id === 'reaction' ? 'ms' : ''}` : '';
    return `<button type="button" class="cab" style="--h:${g.hue}" data-game="${g.id}" data-cursor="PLAY">
      <span class="cab-screen"><canvas aria-hidden="true"></canvas>${bestTxt ? `<span class="cab-best">${bestTxt}</span>` : ''}</span>
      <span class="cab-info"><small>${esc(t(g.tag))}</small><b>${g.name}</b><span>${esc(t(g.d))}</span></span></button>`;
  }).join('');
  $$('.cab', box).forEach(b => cabArt(GAMES.find(g => g.id === b.dataset.game), $('canvas', b)));
  if (!box._wired) { box._wired = true; box.addEventListener('click', e => { const b = e.target.closest('[data-game]'); if (b) L3X.open('game', b.dataset.game); }); document.addEventListener('l3x:unlock', arcade); document.addEventListener('l3x:score', arcade); }
}

/* ═════════ 08 CONNECTION ═════════ */
function connection() {
  $('#socials').innerHTML = SOCIALS.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer"><div><b>${esc(s.label)}</b><br><span>${esc(s.handle)}</span></div><i aria-hidden="true">↗</i></a></li>`).join('') +
    `<li><a href="${LINKS.web}"><div><b>Web</b><br><span>l3xssj.github.io</span></div><i aria-hidden="true">↗</i></a></li><li><a href="${LINKS.githubLegacy}" target="_blank" rel="noopener noreferrer"><div><b>GitHub (archivo)</b><br><span>L3xATM</span></div><i aria-hidden="true">↗</i></a></li>`;
  purposeRender();
  const sec = $('#conexion');
  if (sec._wired) return; sec._wired = true;
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    setTimeout(() => { sec.classList.add('connected'); $('#hs-status').textContent = 'CHAPTER 08 · CONTACT · CONNECTION ESTABLISHED'; sfx.notify(); L3X.core?.pulse?.(.5); }, L3X.reduced ? 0 : 1100);
  }, { threshold: .35 });
  io.observe(sec);
}

/* motivo de contacto → asunto y plantilla del email (sin formularios ni envíos automáticos) */
const PURPOSES = [
  { id: 'job', n: { es: 'Oportunidad laboral', ca: 'Oportunitat laboral', en: 'Job opportunity' },
    s: { es: 'Oportunidad laboral para Alex', ca: 'Oportunitat laboral per a l’Alex', en: 'Job opportunity for Alex' },
    b: { es: 'Hola, Alex:\n\nEmpresa:\nPuesto:\nUbicación / modalidad:\nCómo seguimos:\n', ca: 'Hola, Alex:\n\nEmpresa:\nLloc:\nUbicació / modalitat:\nCom continuem:\n', en: 'Hi Alex,\n\nCompany:\nRole:\nLocation / setup:\nNext steps:\n' },
    note: { es: 'Gracias por pensar en mí. Incluye el puesto y cómo seguimos; te respondo lo antes posible.', ca: 'Gràcies per pensar en mi. Inclou el lloc i com continuem; et responc al més aviat possible.', en: 'Thanks for thinking of me. Include the role and next steps; I’ll reply as soon as I can.' } },
  { id: 'collab', n: { es: 'Colaboración', ca: 'Col·laboració', en: 'Collaboration' },
    s: { es: 'Propuesta de colaboración', ca: 'Proposta de col·laboració', en: 'Collaboration idea' },
    b: { es: 'Hola, Alex:\n\nLa idea:\nQué te propongo:\nPlazos:\n', ca: 'Hola, Alex:\n\nLa idea:\nQuè et proposo:\nTerminis:\n', en: 'Hi Alex,\n\nThe idea:\nWhat I propose:\nTimeline:\n' },
    note: { es: 'Contenido, comunidades, una web… cuéntame la idea.', ca: 'Contingut, comunitats, una web… explica’m la idea.', en: 'Content, communities, a website… tell me the idea.' } },
  { id: 'help', n: { es: 'Encargo o ayuda técnica', ca: 'Encàrrec o ajuda tècnica', en: 'Project or tech help' },
    s: { es: 'Consulta: PC / Discord / web', ca: 'Consulta: PC / Discord / web', en: 'Request: PC / Discord / web' },
    b: { es: 'Hola, Alex:\n\nQué necesito:\nEquipo, sistema o plataforma:\nQué he probado ya:\n', ca: 'Hola, Alex:\n\nQuè necessito:\nEquip, sistema o plataforma:\nQuè he provat ja:\n', en: 'Hi Alex,\n\nWhat I need:\nMachine, system or platform:\nWhat I’ve tried:\n' },
    note: { es: 'Optimizar un PC, montar un Discord, crear una web o editar vídeo.', ca: 'Optimitzar un PC, muntar un Discord, crear una web o editar vídeo.', en: 'Optimise a PC, set up a Discord, build a website or edit video.' } },
  { id: 'hi', n: { es: 'Solo saludar', ca: 'Només saludar', en: 'Just say hi' },
    s: { es: 'Hola desde tu web', ca: 'Hola des de la teva web', en: 'Hello from your site' }, b: { es: '', ca: '', en: '' },
    note: { es: 'También vale. Siempre se agradece.', ca: 'També val. Sempre s’agraeix.', en: 'That works too. Always appreciated.' } },
];
let purposeSel = 'job';
function purposeRender() {
  const box = $('#purpose'); if (!box) return;
  const P = PURPOSES.find(x => x.id === purposeSel);
  box.innerHTML = PURPOSES.map(x => `<button type="button" class="chip" data-p="${x.id}" aria-pressed="${x.id === purposeSel}">${esc(t(x.n))}</button>`).join('');
  $('#purpose-note').textContent = t(P.note);
  const href = `mailto:${LINKS.email}?subject=${encodeURIComponent(t(P.s))}${t(P.b) ? '&body=' + encodeURIComponent(t(P.b)) : ''}`;
  $('#ct-mail').href = href; $('.mail-big').href = href;
  if (!box._wired) { box._wired = true; box.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; purposeSel = b.dataset.p; sfx.click(); purposeRender(); }); }
}
