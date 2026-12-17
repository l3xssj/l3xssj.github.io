/* L3X — páginas secundarias generadas desde data.js (misma fuente que la web principal). */
import { DISCORD, DISCORD_CATS, VERIF, MYWORLD, CREATIVE, JOURNEY, GOALS, GOAL_STATUS, PROJECTS, STATUS } from './data.js';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const es = v => (v && typeof v === 'object' ? v.es : v);
const link = to => to.startsWith('project:') ? 'proyectos.html' : 'index.html' + to;

const R = {
  comunidades() {
    const cats = Object.keys(DISCORD_CATS);
    $('#dc-stats').innerHTML = [[DISCORD.length, 'comunidades activas'], [cats.length, 'categorías'], [DISCORD.filter(d => d.verif >= 3).length, 'con verificación alta o máxima'], [new Set(DISCORD.flatMap(d => d.features)).size, 'módulos distintos']]
      .map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('');
    $('#dc-filter').innerHTML = `<button type="button" class="pg-chip" data-c="all" aria-pressed="true">Todas</button>` + cats.map(c => `<button type="button" class="pg-chip" data-c="${c}" aria-pressed="false">${esc(es(DISCORD_CATS[c]))}</button>`).join('');
    $('#dc-list').innerHTML = DISCORD.map(d => `<article class="pg-card" data-c="${d.cat}" style="--h:${DISCORD_CATS[d.cat].hue}">
      <div class="pg-card-top"><img src="${d.icon}" alt="" width="56" height="56" loading="lazy"><div><span class="pg-k">#${String(d.n).padStart(2, '0')} · ${esc(es(DISCORD_CATS[d.cat]))}</span><h3>${esc(d.name)}</h3></div></div>
      <p>${esc(es(d.desc))}</p>
      <dl class="pg-dl"><div><dt>Canal de entrada</dt><dd>${esc(d.channel)}</dd></div><div><dt>Verificación</dt><dd>${esc(es(VERIF[d.verif]))}</dd></div></dl>
      <ul class="tags">${d.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      <a class="button button-light button-sm" href="${d.url}" target="_blank" rel="noopener noreferrer">Visitar servidor ↗</a></article>`).join('');
    $('#dc-filter').addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      document.querySelectorAll('#dc-filter [data-c]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      document.querySelectorAll('#dc-list .pg-card').forEach(c => { c.hidden = b.dataset.c !== 'all' && c.dataset.c !== b.dataset.c; });
    });
  },
  mundo() {
    $('#mw-nav').innerHTML = MYWORLD.map((w, i) => `<a href="#${w.id}" style="--h:${w.hue}"><span>${esc(w.glyph)}</span>${esc(es(w.n))}</a>`).join('');
    $('#mw-list').innerHTML = MYWORLD.map((w, i) => `<section class="section ${i % 2 ? 'section-dark' : ''}" id="${w.id}"><div class="container editorial-grid">
      <div class="editorial-sticky reveal"><p class="eyebrow">0${i + 1} / 0${MYWORLD.length} · ${esc(w.glyph)}</p><h2>${esc(es(w.n))}</h2><p>${esc(es(w.line))}</p></div>
      <div class="content-stack reveal"><ul class="pg-items" style="--h:${w.hue}">${w.items.es.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="button-row">${w.links.map(([to, l]) => `<a class="button button-light button-sm" href="${link(to)}">${esc(es(l))} →</a>`).join('')}</div></div></div></section>`).join('');
  },
  creativo() {
    $('#cr-list').innerHTML = CREATIVE.map(c => {
      const done = c.steps.filter(s => s.done).length, pct = Math.round(done / c.steps.length * 100);
      return `<article class="pg-card pg-cr" style="--h:${c.hue}"><div class="pg-screen"><span class="pg-rec">● REC</span><b>${esc(c.name)}</b><span class="pg-soon">PRÓXIMAMENTE</span></div>
        <span class="pg-status">${esc(STATUS.wip.es)} · ${done}/${c.steps.length}</span>
        <p>${esc(es(c.what))}</p>
        <div class="pg-bar" role="img" aria-label="Avance ${done} de ${c.steps.length} pasos"><i style="width:${pct}%"></i></div>
        <ol class="pg-steps">${c.steps.map(s => `<li class="${s.done ? 'ok' : ''}">${s.done ? '✓' : '○'} ${esc(es(s.t))}${s.done ? '' : ' <small>(pendiente)</small>'}</li>`).join('')}</ol>
        <p class="pg-note">${c.url ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer">Ver canal ↗</a>` : 'Canal: todavía sin publicar.'}</p></article>`;
    }).join('');
    const rel = PROJECTS.filter(p => ['av', 'playground'].includes(p.id));
    $('#cr-rel').innerHTML = rel.map(p => `<article class="pg-card"><span class="pg-status">${esc(STATUS[p.status].es)}</span><h3>${esc(p.title.es)}</h3><p>${esc(p.body.es)}</p><ul class="tags">${p.tags.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('');
  },
  trayectoria() {
    const lab = { edu: 'Formación', comm: 'Discord', web: 'Web', now: 'Ahora', next: 'En construcción', open: 'Por escribir' };
    $('#jr-list').innerHTML = JOURNEY.map(j => `<li class="jr-${j.type}"><p class="when">${esc(es(j.when))} · ${lab[j.type]}</p><h3>${esc(es(j.t))}</h3><p class="meta">${esc(es(j.d))}</p>${j.to ? `<a class="pg-more" href="index.html${j.to}">Ver en la web →</a>` : ''}</li>`).join('');
    $('#jr-goals').innerHTML = GOALS.map(g => `<div><span class="pg-status">${esc(GOAL_STATUS[g.status].es)}</span><h3>${esc(g.t.es)}</h3><p>${esc(g.d.es)}</p></div>`).join('');
  },
};
R[document.body.dataset.page]?.();
