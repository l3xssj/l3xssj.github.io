/* L3X — páginas secundarias generadas desde data.js (misma fuente que la web principal). */
import { CASES, CATEGORIES, STATES, LAB, OFFER, AREAS, USES, LOG, BIZ_FAQ } from './portfolio.js';
import { LINKS, PROFILE, TRAITS } from './data.js';
import { DISCORD, DISCORD_CATS, VERIF, MYWORLD, CREATIVE, JOURNEY, GOALS, GOAL_STATUS, PROJECTS, STATUS } from './data.js';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const es = v => (v && typeof v === 'object' ? v.es : v);
const link = to => to.startsWith('project:') ? 'proyecto.html?id=' + ({ playground: 'arcade', code: 'github' }[to.slice(8)] || to.slice(8)) : 'index.html' + to;
const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener noreferrer"' : '';
const badge = st => `<span class="pg-state" style="--h:${STATES[st].hue}"><i aria-hidden="true"></i>${STATES[st].n}<span class="sr-only"> (${STATES[st].es})</span></span>`;

const EXTRA = {
  music: '<p class="pg-note">Escucho mucho rap y trap argentino y español, y cuando toca concentrarse, techno y electrónica. Lo que suena de verdad está en mi Last.fm: aquí no hay estadísticas inventadas.</p>',
  race: '<p class="pg-note">El simracing junta dos cosas que me gustan: la conducción y ajustar el equipo y el juego hasta que todo va fino. También hago directos en Twitch.</p>',
};
const XLINK = { music: [[LINKS.lastfm, 'Mi Last.fm']], race: [[LINKS.twitch, 'Twitch']], create: [[LINKS.twitch, 'Canal de Twitch']] };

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
      ${EXTRA[w.id] || ''}
      <div class="button-row">${w.links.map(([to, l]) => `<a class="button button-light button-sm" href="${link(to)}">${esc(es(l))} →</a>`).join('')}${(XLINK[w.id] || []).map(([u, l]) => `<a class="button button-light button-sm" href="${u}"${ext(u)}>${l} ↗</a>`).join('')}</div></div></div></section>`).join('');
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
Object.assign(R, {
  proyectos() {
    const grid = $('#pf-grid'), q = $('#pf-q'), url = new URL(location.href);
    let cat = CATEGORIES[url.searchParams.get('c')] ? url.searchParams.get('c') : 'all';
    $('#pf-cats').innerHTML = `<button type="button" class="pg-chip" data-c="all">Todos</button>` + Object.entries(CATEGORIES).map(([k, c]) => `<button type="button" class="pg-chip" data-c="${k}" style="--h:${c.hue}"><small>${c.k}</small> ${c.n}</button>`).join('');
    grid.innerHTML = CASES.map(p => {
      const c = CATEGORIES[p.cat];
      const text = [p.title, p.desc, c.n, STATES[p.state].n, ...(p.tech || []), ...(p.tools || [])].join(' ').toLowerCase();
      return `<article class="pf-card${p.sub ? ' pf-sub' : ''}${p.cover ? ' pf-has-cover' : ''}" data-c="${p.cat}" data-sub="${p.sub ? 1 : 0}" data-text="${esc(text)}" style="--h:${c.hue}">
        <a class="pf-link" href="proyecto.html?id=${p.id}">
          <div class="pf-media">${p.cover ? `<img src="${p.cover}" alt="" loading="lazy" width="640" height="400">` : p.icon ? `<img class="pf-icon" src="${p.icon}" alt="" loading="lazy" width="72" height="72">` : `<span class="pf-glyph" aria-hidden="true">${esc(p.code)}</span>`}</div>
          <div class="pf-body"><p class="pf-meta mono"><span>${c.k} · ${c.n}</span>${badge(p.state)}</p><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
          ${p.tech || p.tools ? `<ul class="tags">${[...(p.tech || p.tools)].slice(0, 4).map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
          <span class="pf-open mono">Ver ficha →</span></div></a></article>`;
    }).join('');
    const cards = [...grid.children];
    const apply = () => {
      const t = q.value.trim().toLowerCase();
      let n = 0;
      cards.forEach(el => {
        const ok = (cat === 'all' ? (t || el.dataset.sub === '0') : el.dataset.c === cat) && (!t || el.dataset.text.includes(t));
        el.hidden = !ok; if (ok) n++;
      });
      document.querySelectorAll('#pf-cats [data-c]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === cat)));
      $('#pf-count').textContent = `${n} ${n === 1 ? 'proyecto' : 'proyectos'}${cat === 'all' && !t ? ' · los 14 servidores de Discord están dentro de su categoría' : ''}`;
      $('#pf-empty').hidden = n > 0;
    };
    $('#pf-cats').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; cat = b.dataset.c; const u = new URL(location.href); cat === 'all' ? u.searchParams.delete('c') : u.searchParams.set('c', cat); history.replaceState(null, '', u); apply(); });
    q.addEventListener('input', apply);
    $('#pf-reset').addEventListener('click', () => { q.value = ''; cat = 'all'; apply(); q.focus(); });
    apply();
  },
  proyecto() {
    const id = new URLSearchParams(location.search).get('id'), p = CASES.find(x => x.id === id), box = $('#case');
    if (!p) { box.innerHTML = `<section class="page-hero"><div class="container narrow"><p class="eyebrow">PROYECTO NO ENCONTRADO</p><h1>Esta ficha no existe.</h1><p>Puede que el enlace esté mal escrito.</p><div class="button-row"><a class="button" href="proyectos.html">Ver todos los proyectos</a></div></div></section>`; return; }
    const c = CATEGORIES[p.cat];
    document.title = `${p.title} · Proyecto | LEX / L3X`;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://l3xssj.github.io/proyecto.html?id=${p.id}`);
    document.querySelector('meta[name="description"]')?.setAttribute('content', p.desc);
    const block = (h, body) => body ? `<section class="cs-block"><h2>${h}</h2>${body}</section>` : '';
    const list = a => a && a.length ? `<ul class="cs-list">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    const tags = a => a && a.length ? `<ul class="tags">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    const para = t => t ? `<p>${esc(t)}</p>` : '';
    const same = CASES.filter(x => x.cat === p.cat && x.id !== p.id && !x.sub).slice(0, 3);
    const i = CASES.filter(x => !!x.sub === !!p.sub).indexOf(p), seq = CASES.filter(x => !!x.sub === !!p.sub), prev = seq[i - 1], next = seq[i + 1];
    box.innerHTML = `<section class="page-hero cs-hero" style="--h:${c.hue}"><div class="container">
        <nav class="cs-crumbs mono" aria-label="Ruta"><a href="proyectos.html">Proyectos</a> / <a href="proyectos.html?c=${p.cat}">${c.n}</a> / <span aria-current="page">${esc(p.title)}</span></nav>
        <div class="cs-head"><div><p class="eyebrow">${esc(p.code)} · ${c.k} ${c.n}</p><h1>${esc(p.title)}</h1><p class="cs-desc">${esc(p.desc)}</p>
        <div class="cs-badges">${badge(p.state)}</div>
        ${p.links?.length ? `<div class="button-row">${p.links.map(([l, u], k) => `<a class="button ${k ? 'button-light' : ''}" href="${u}"${ext(u)}>${esc(l)}${/^https?:/.test(u) ? ' ↗' : ''}</a>`).join('')}</div>` : ''}</div>
        ${p.cover ? `<figure class="cs-cover"><img src="${p.cover}" alt="${esc(p.shots?.[0]?.alt || p.title)}" width="1280" height="800"></figure>` : p.icon ? `<figure class="cs-cover cs-cover-icon"><img src="${p.icon}" alt="Icono del servidor ${esc(p.title)}" width="160" height="160"></figure>` : ''}</div></div></section>
      <section class="section"><div class="container cs-grid">
        <div class="cs-main">
          ${block('Objetivo', para(p.goal))}
          ${block('Problema o necesidad', para(p.problem))}
          ${block('Mi participación', para(p.role))}
          ${block('Estructura', p.structure ? `<dl class="pg-dl">${p.structure.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : '')}
          ${block('Proceso', p.process ? `<ol class="cs-steps">${p.process.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : '')}
          ${block('Resultado', para(p.result))}
          ${p.note ? `<p class="pg-note">${esc(p.note)}</p>` : ''}
          ${block('Capturas', p.shots && p.shots.length && !p.cover && !p.icon ? `<div class="cs-shots">${p.shots.map(m => `<img src="${m.src}" alt="${esc(m.alt)}" loading="lazy">`).join('')}</div>` : '')}
        </div>
        <aside class="cs-side">
          <dl class="pg-dl"><div><dt>Categoría</dt><dd>${c.n}</dd></div><div><dt>Estado</dt><dd>${STATES[p.state].n} · ${STATES[p.state].es}</dd></div></dl>
          ${block('Herramientas', tags(p.tools))}
          ${block(p.sub ? 'Módulos configurados' : 'Tecnologías', tags(p.tech))}
        </aside></div></section>
      ${same.length ? `<section class="section section-dark"><div class="container"><p class="eyebrow">MÁS EN ${c.n.toUpperCase()}</p><div class="pf-grid pf-grid-mini">${same.map(x => `<article class="pf-card" style="--h:${c.hue}"><a class="pf-link" href="proyecto.html?id=${x.id}"><div class="pf-body"><p class="pf-meta mono"><span>${esc(x.code)}</span>${badge(x.state)}</p><h3>${esc(x.title)}</h3><span class="pf-open mono">Ver ficha →</span></div></a></article>`).join('')}</div></div></section>` : ''}
      <nav class="container cs-pager" aria-label="Otras fichas">${prev ? `<a href="proyecto.html?id=${prev.id}"><small>← Anterior</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="proyecto.html?id=${next.id}" class="nx"><small>Siguiente →</small>${esc(next.title)}</a>` : ''}</nav>`;
  },
  lab() {
    let st = 'all';
    $('#lab-legend').innerHTML = `<button type="button" class="pg-chip" data-s="all" aria-pressed="true">Todo</button>` + Object.entries(STATES).map(([k, v]) => `<button type="button" class="pg-chip" data-s="${k}" aria-pressed="false" style="--h:${v.hue}"><i class="dot" aria-hidden="true"></i>${v.n}</button>`).join('');
    $('#lab-list').innerHTML = LAB.map((x, i) => `<article class="lab-cell" data-s="${x.state}" style="--h:${STATES[x.state].hue}">
      <p class="lab-id mono">EXP-${String(i + 1).padStart(2, '0')}</p>${badge(x.state)}
      <h3>${esc(x.title)}</h3><p>${esc(x.what)}</p>${tags(x.tech)}
      <a class="pf-open mono" href="${x.to}"${x.ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(x.cta)} ${x.ext ? '↗' : '→'}</a></article>`).join('');
    $('#lab-legend').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; st = b.dataset.s;
      document.querySelectorAll('#lab-legend [data-s]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      document.querySelectorAll('#lab-list .lab-cell').forEach(c => { c.hidden = st !== 'all' && c.dataset.s !== st; }); });
    function tags(a) { return `<ul class="tags">${a.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`; }
  },
  servicios() {
    $('#sv-list').innerHTML = OFFER.map((o, i) => `<article class="sv-card">
      <div class="sv-top"><span class="sv-ico mono" aria-hidden="true">${esc(o.icon)}</span><span class="mono sv-n">0${i + 1}</span></div>
      <h3>${esc(o.title)}</h3>
      <p class="sv-problem"><b>Qué soluciona.</b> ${esc(o.problem)}</p>
      <p class="sv-k mono">QUÉ INCLUYE</p><ul class="cs-list">${o.inc.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="sv-problem"><b>Qué te entrego.</b> ${esc(o.deliver)}</p>
      ${o.note ? `<p class="pg-note">${esc(o.note)}</p>` : ''}
      <div class="button-row"><a class="button button-sm" href="contacto.html?asunto=${encodeURIComponent(o.title)}#formulario">Consultar</a><a class="button button-light button-sm" href="${o.proof[1]}">${esc(o.proof[0])} →</a></div></article>`).join('');
    $('#sv-areas').innerHTML = AREAS.map((a, i) => `<li style="--i:${i}">${esc(a)}</li>`).join('');
  },
  contacto() {
    const form = $('#cf'); if (!form) return;
    const f = { name: form.elements.namedItem('name'), email: form.elements.namedItem('email'), subject: form.elements.namedItem('subject'), message: form.elements.namedItem('message'), website: form.elements.namedItem('website') };
    const sp = new URLSearchParams(location.search).get('asunto'); if (sp) f.subject.value = sp.slice(0, 120);
    const msg = $('#cf-status');
    const check = el => { const ok = el.checkValidity(); el.setAttribute('aria-invalid', String(!ok)); const e = document.getElementById(el.id + '-err'); if (e) e.textContent = ok ? '' : el.validity.valueMissing ? 'Este campo es obligatorio.' : el.validity.typeMismatch ? 'Revisa el formato del correo.' : el.validity.tooShort ? `Escribe al menos ${el.minLength} caracteres.` : 'Revisa este campo.'; return ok; };
    form.querySelectorAll('input, textarea').forEach(el => el.addEventListener('blur', () => el.value && check(el)));
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (f.website.value) return; /* campo trampa: si un bot lo rellena, no se hace nada */
      const els = [f.name, f.email, f.subject, f.message], bad = els.filter(el => !check(el));
      if (bad.length) { bad[0].focus(); msg.className = 'cf-status is-err'; msg.textContent = 'Revisa los campos marcados.'; return; }
      const body = `${f.message.value.trim()}\n\n— ${f.name.value.trim()} (${f.email.value.trim()})`;
      location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(f.subject.value.trim())}&body=${encodeURIComponent(body)}`;
      msg.className = 'cf-status is-ok';
      msg.innerHTML = `Listo: se ha abierto tu aplicación de correo con el mensaje preparado. <b>Envíalo desde allí</b> para que me llegue. Si no se ha abierto nada, escríbeme a <a href="mailto:${LINKS.email}">${LINKS.email}</a>.`;
    });
  },
});
Object.assign(R, {
  setup() {
    $('#uses-list').innerHTML = USES.map(u => `<article class="uses-card"><p class="mono uses-k">${esc(u.k)}</p><h3>${esc(u.n)}</h3><p>${esc(u.d)}</p><ul class="tags">${u.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('');
  },
  ahora() {
    $('#now-list').innerHTML = GOALS.map(g => `<article class="now-card now-${g.status}"><span class="pg-status">${esc(GOAL_STATUS[g.status].es)}</span><h3>${esc(g.t.es)}</h3><p>${esc(g.d.es)}</p></article>`).join('');
  },
  bitacora() {
    $('#log-list').innerHTML = LOG.slice().reverse().map(l => `<li><p class="when">${esc(l.when)} · <b class="mono">${esc(l.v)}</b></p><h3>${esc(l.t)}</h3><p class="meta">${esc(l.d)}</p>${l.pr ? `<a class="pg-more" href="https://github.com/l3xssj/l3xssj.github.io/pull/${l.pr}" target="_blank" rel="noopener noreferrer">Ver cambios (PR ${l.pr}) ↗</a>` : ''}</li>`).join('');
  },
  empresas() {
    const facts = [['Nombre', 'Alex González (Lex)'], ['Ubicación', PROFILE.city.es], ['Formación', 'ESO · Institut de Lliçà d’Amunt · 2016–2020'], ['Idiomas', PROFILE.languages.es], ['Busco', GOALS.find(g => g.id === 'career').d.es], ['Contacto', `<a href="mailto:${LINKS.email}">${LINKS.email}</a>`]];
    $('#biz-facts').innerHTML = facts.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${k === 'Contacto' ? v : esc(v)}</dd></div>`).join('');
    $('#biz-traits').innerHTML = TRAITS.es.map(x => `<li>${esc(x)}</li>`).join('');
    $('#biz-faq').innerHTML = BIZ_FAQ.map(([q, a]) => `<details class="pg-q"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  },
});
R[document.body.dataset.page]?.();
