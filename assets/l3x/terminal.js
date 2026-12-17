/* L3X — TERMINAL. Intérprete propio y cerrado: solo entiende sus comandos.
   No ejecuta nada del sistema ni evalúa JavaScript. */
import { t, getLang, setLang } from './i18n.js';
import { DISCORD, DISCORD_CATS, PROJECTS, SERVICES, EDUCATION, SOCIALS, LINKS, DISCOVERIES, PROFILE } from './data.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const VERSION = 'L3X OS 4.0.0 "noclip"';

export function matrix(L3X = window.L3X) {
  if (document.querySelector('.matrix-canvas')) return;
  const cv = document.createElement('canvas'); cv.className = 'matrix-canvas'; document.body.appendChild(cv);
  const c = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight;
  const cols = Math.floor(cv.width / 14), y = Array(cols).fill(0).map(() => Math.random() * -50);
  const chars = 'L3X01アイウエオカキクケコサシスセソ<>/{}#$';
  const acc = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#b69cff';
  let n = 0;
  const reduced = L3X?.reduced;
  const step = () => {
    c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, 0, cv.width, cv.height);
    c.fillStyle = acc; c.font = '14px JetBrains Mono, monospace';
    y.forEach((v, i) => { c.fillText(chars[Math.random() * chars.length | 0], i * 14, v * 14); y[i] = v * 14 > cv.height && Math.random() > .975 ? 0 : v + 1; });
    if (++n < (reduced ? 1 : 260)) requestAnimationFrame(step); else { cv.style.transition = 'opacity .8s'; cv.style.opacity = 0; setTimeout(() => cv.remove(), 800); }
  };
  step();
}

export function createTerminal(box, L3X, { variant = 'main', onExit } = {}) {
  const L = () => getLang();
  const host = variant === 'backrooms' ? 'noclip@level-0' : 'lex@l3x-system';
  box.classList.add('term');
  box.innerHTML = `<div class="term-out" aria-live="polite"></div><div class="term-line"><span class="p">${host}:<span class="a">~</span>$</span><input class="term-input" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Terminal: escribe un comando (help para ayuda)"></div><div class="term-sugg"></div>`;
  const out = box.querySelector('.term-out'), input = box.querySelector('.term-input'), sugg = box.querySelector('.term-sugg');
  const hist = L3X.store.get('term-hist', []); let hi = hist.length;
  let cwd = '~';
  let queue = Promise.resolve();
  const reduced = () => L3X.reduced;

  const print = (html, cls = '') => { const d = document.createElement('div'); d.className = 'l ' + cls; d.innerHTML = html; out.appendChild(d); box.scrollTop = box.scrollHeight; };
  const lines = (arr, delay = 18) => { queue = queue.then(async () => { for (const l of arr) { print(l); if (!reduced()) await new Promise(r => setTimeout(r, delay)); } }); return queue; };
  const typeOut = async (text, cls = 'a') => { const d = document.createElement('div'); d.className = 'l ' + cls; out.appendChild(d); for (const ch of text) { d.textContent += ch; if (!reduced()) await new Promise(r => setTimeout(r, 14)); } box.scrollTop = box.scrollHeight; };
  const tx = (es, ca, en) => ({ es, ca, en })[L()];

  const banner = () => [
    `<span class="a"> ██╗     ██████╗ ██╗  ██╗</span>`,
    `<span class="a"> ██║     ╚════██╗╚██╗██╔╝</span>`,
    `<span class="a"> ██║      █████╔╝ ╚███╔╝ </span>`,
    `<span class="a"> ██║      ╚═══██╗ ██╔██╗ </span>`,
    `<span class="a"> ███████╗██████╔╝██╔╝ ██╗</span>`,
    `<span class="a"> ╚══════╝╚═════╝ ╚═╝  ╚═╝</span>  <span class="m">${VERSION}</span>`,
  ];

  const C = {
    help: { d: tx('esta ayuda', 'aquesta ajuda', 'this help'), run: () => lines([
      `<span class="c">${tx('COMANDOS DISPONIBLES', 'ORDRES DISPONIBLES', 'AVAILABLE COMMANDS')}</span>`,
      ...Object.entries(C).filter(([, v]) => v.d).map(([k, v]) => `  <span class="a">${k.padEnd(12)}</span><span class="m">${esc(v.d)}</span>`),
      `<span class="m">${tx('Tab autocompleta · ↑↓ historial · hay comandos que no salen aquí…', 'Tab autocompleta · ↑↓ historial · hi ha ordres que no surten aquí…', 'Tab completes · ↑↓ history · some commands aren’t listed…')}</span>`]) },
    whoami: { d: tx('quién soy', 'qui soc', 'who I am'), run: () => lines([`<span class="a">${PROFILE.name}</span> <span class="m">aka</span> Lex / L3X`, `${PROFILE.age} · ${esc(t(PROFILE.city))} · ${esc(t(PROFILE.languages))}`, tx('Informática · tecnología · creación digital · contenido', 'Informàtica · tecnologia · creació digital · contingut', 'Computing · technology · digital creation · content')]) },
    profile: { d: tx('perfil profesional en 30 s', 'perfil professional en 30 s', 'professional profile in 30 s'), run: () => { lines([`<span class="c">${tx('PERFIL', 'PERFIL', 'PROFILE')}</span> ${esc(t('pf.sum'))}`, `<span class="w">ESO</span> Institut de Lliçà d’Amunt · 2016–2020`, `<span class="w">LANG</span> ${esc(t(PROFILE.languages))}`, `<span class="w">${tx('EN MARCHA', 'EN MARXA', 'IN PROGRESS')}</span> ${tx('examen Advanced y carné de conducir (en preparación, no obtenidos)', 'examen Advanced i permís de conduir (en preparació, no obtinguts)', 'Advanced exam and driving licence (preparing, not obtained yet)')}`, `<span class="m">CV → <a href="${LINKS.cv}" download>ES</a> · <a href="${LINKS.cvEn}" download>EN</a> · <a href="${LINKS.profile}">${tx('presentación online', 'presentació en línia', 'online profile')}</a></span>`]); L3X.goto('#perfil'); } },
    about: { d: tx('sobre mí', 'sobre mi', 'about me'), run: async () => { await typeOut(t('id.p1'), ''); lines([`<span class="m">${esc(t('id.p2'))}</span>`, `<span class="m">→ open about</span>`]); } },
    skills: { d: tx('conocimientos reales', 'coneixements reals', 'real skills'), run: () => lines([
      `<span class="c">[SYSTEMS]</span> Windows · Linux · Ubuntu · Hardware · Optimización · Backups`, `<span class="c">[WEB]</span> HTML5 · CSS3 · JavaScript · GitHub Pages`, `<span class="c">[COMM]</span> Discord · Roles · Onboarding · Bots · IA`, `<span class="c">[AV]</span> Premiere · After Effects · Sony Vegas · Photoshop · GIMP · Audio`, `<span class="m">${tx('sin porcentajes inventados.', 'sense percentatges inventats.', 'no made-up percentages.')}</span>`]) },
    projects: { d: tx('proyectos', 'projectes', 'projects'), run: () => lines([...PROJECTS.map(p => `<span class="w">${p.code}</span> ${esc(t(p.title))} <span class="m">[${p.tags.slice(0, 3).join(', ')}]</span>`), `<span class="m">→ open projects</span>`]) },
    discord: { d: tx('las comunidades de Discord', 'les comunitats de Discord', 'the Discord communities'), run: () => lines(DISCORD.map(d => `<span class="a">#${String(d.n).padStart(2, '0')}</span> ${esc(d.name).padEnd(24)} <span class="m">${esc(t(DISCORD_CATS[d.cat]))}</span> <a href="${d.url}" target="_blank" rel="noopener noreferrer">${d.code}</a>`), 12) },
    services: { d: tx('servicios', 'serveis', 'services'), run: () => lines([...SERVICES.map(s => `<span class="c">${s.pid}</span> ${esc(t(s.title))}`), `<span class="m">${tx('sin precios inventados · escribe «contact»', 'sense preus inventats · escriu «contact»', 'no made-up prices · type “contact”')}</span>`]) },
    education: { d: tx('formación', 'formació', 'education'), run: () => lines(EDUCATION.map(e => `<span class="w">${esc(e.when)}</span> ${esc(t(e.title))} <span class="m">@ ${esc(e.where)}</span>`)) },
    socials: { d: tx('redes', 'xarxes', 'socials'), run: () => lines(SOCIALS.map(s => `${s.label.padEnd(10)} <a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.handle)}</a>`)) },
    contact: { d: tx('contacto', 'contacte', 'contact'), run: () => lines([`email   <a href="mailto:${LINKS.email}">${LINKS.email}</a>  <span class="m">(copy: «copy email»)</span>`, `github  <a href="${LINKS.github}" target="_blank" rel="noopener noreferrer">${LINKS.github}</a>`, `tel     <a href="${LINKS.phone}">${LINKS.phoneLabel}</a>`, `cv      <a href="${LINKS.cv}" download>${LINKS.cv}</a>`]) },
    theme: { d: 'theme <midnight|violet|mono|aurora|terminal|minimal|halftone>', run: a => {
      const all = ['midnight', 'violet', 'mono', 'aurora', 'terminal', 'minimal', 'halftone', ...['ssj', 'atleti', 'kuromi'].filter(k => L3X.store.get('theme-' + k))];
      if (!a[0]) return lines([`${tx('actual', 'actual', 'current')}: <span class="a">${L3X.S.theme}</span>`, `${tx('disponibles', 'disponibles', 'available')}: ${all.join(' · ')}`]);
      if (['atleti', 'kuromi', 'ssj'].includes(a[0])) { L3X.store.set('theme-' + a[0], true); if (a[0] === 'ssj') L3X.unlock('ssj'); }
      else if (!all.includes(a[0])) return lines([`<span class="e">theme: ${esc(a[0])}: ${tx('no existe', 'no existeix', 'not found')}</span>`]);
      L3X.set({ theme: a[0] }); lines([`<span class="p">✓</span> theme → ${a[0]}`]);
    } },
    lang: { d: 'lang <es|ca|en>', run: a => { if (!['es', 'ca', 'en'].includes(a[0])) return lines(['usage: lang es|ca|en']); setLang(a[0]); L3X.set({ lang: a[0] }, true); lines([`<span class="p">✓</span> lang → ${a[0]}`]); } },
    mode: { d: 'mode <classic|experimental|workspace|minimal>', run: a => { if (!['classic', 'experimental', 'workspace', 'minimal'].includes(a[0])) return lines([`mode: ${L3X.S.mode}`]); L3X.set({ mode: a[0] }); lines([`<span class="p">✓</span> mode → ${a[0]}`]); } },
    sound: { d: 'sound <on|off>', run: a => { const on = a[0] ? a[0] === 'on' : !L3X.S.sound; L3X.set({ sound: on }); if (on) L3X.sfx.startup(); lines([`sound → ${on ? 'on' : 'off'}`]); } },
    open: { d: 'open <about|projects|discord|services|contact|media|settings|archive|arcade|system>', run: a => { const m = { about: 'about', projects: 'projects', discord: 'discord', services: 'services', contact: 'contact', media: 'media', settings: 'settings-app', archive: 'archive', arcade: 'arcade-app', system: 'system', terminal: 'terminal' }; if (!m[a[0]]) return lines([`<span class="e">open: ${esc(a[0] || '?')}</span>`]); L3X.open(m[a[0]]); lines([`<span class="p">↗</span> ${a[0]}.exe`]); } },
    games: { d: tx('arcade', 'arcade', 'arcade'), run: () => lines(['glitch · breach · memory · reaction · challenge', `<span class="m">→ play glitch</span>`]) },
    play: { run: a => { const g = ['glitch', 'breach', 'memory', 'reaction', 'challenge']; if (!g.includes(a[0])) return C.games.run(); L3X.open('game', a[0]); } },
    music: { d: 'Frequency Lab', run: () => { lines([tx('Techno, Duki, YSY A, Funzo & Baby Loud, Pole.', 'Techno, Duki, YSY A, Funzo & Baby Loud, Pole.', 'Techno, Duki, YSY A, Funzo & Baby Loud, Pole.'), `<span class="m">→ ${tx('abriendo el secuenciador…', 'obrint el seqüenciador…', 'opening the sequencer…')}</span>`]); setTimeout(() => L3X.goto('#frecuencia'), 600); } },
    matrix: { d: tx('efecto opcional', 'efecte opcional', 'optional effect'), run: () => { matrix(L3X); lines(['<span class="p">wake up, visitor…</span>']); } },
    system: { d: tx('info del sistema (local)', 'info del sistema (local)', 'system info (local)'), run: () => lines(neofetch()) },
    date: { d: tx('fecha', 'data', 'date'), run: () => lines([new Date().toLocaleString(L() === 'en' ? 'en-GB' : L() === 'ca' ? 'ca-ES' : 'es-ES', { dateStyle: 'full', timeStyle: 'medium' })]) },
    version: { d: tx('versión', 'versió', 'version'), run: () => lines([VERSION]) },
    clear: { d: tx('limpiar', 'netejar', 'clear'), run: () => { out.innerHTML = ''; } },
    history: { run: () => lines(hist.slice(-15).map((h, i) => `<span class="m">${String(i + 1).padStart(3)}</span> ${esc(h)}`)) },
    discoveries: { d: tx('tu progreso secreto', 'el teu progrés secret', 'your secret progress'), run: () => lines([`${String(L3X.found.size).padStart(2, '0')} / ${DISCOVERIES.length}`, ...DISCOVERIES.map(d => L3X.found.has(d.id) ? `<span class="a">◆ ${d.name}</span>` : `<span class="m">◇ ??? — ${esc(t(d.hint))}</span>`)]) },
    exit: { d: tx('salir', 'sortir', 'exit'), run: () => { lines(['logout']); setTimeout(() => onExit?.(), 300); } },
    // ── no listados ──
    secret: { run: () => lines([tx('Hay una habitación que no aparece en ningún mapa.', 'Hi ha una habitació que no apareix a cap mapa.', 'There is a room that isn’t on any map.'), tx('El último píxel del pie de página sabe dónde está.', 'L’últim píxel del peu de pàgina sap on és.', 'The last pixel in the footer knows where it is.'), `<span class="m">${tx('o atraviesa la pared: «noclip»', 'o travessa la paret: «noclip»', 'or walk through the wall: “noclip”')}</span>`]) },
    noclip: { run: () => { lines(['<span class="w">falling through the floor…</span>']); setTimeout(() => L3X.goBackrooms(), 700); } },
    cd: { run: a => { if (/backrooms|level-?0/i.test(a[0] || '')) return C.noclip.run(); if (!a[0] || a[0] === '~') { cwd = '~'; return; } if (['projects', 'discord', 'secret'].includes(a[0])) { cwd = '~/' + a[0]; return lines([`<span class="m">${cwd}</span>`]); } lines([`<span class="e">cd: ${esc(a[0])}: no such directory</span>`]); } },
    ls: { run: () => lines([cwd === '~/discord' ? DISCORD.filter(d => d.code).map(d => d.code + '.inv').join('  ') : cwd === '~/projects' ? PROJECTS.map(p => p.code + '.md').join('  ') : cwd === '~/secret' ? '<span class="e">permission denied — try another way</span>' : 'about.txt  projects/  discord/  cv.pdf  secret/  <span class="m">.backrooms</span>']) },
    cat: { run: a => { const f = a[0] || ''; if (f.includes('about')) return C.about.run(); if (f.includes('cv')) return lines([`<a href="${LINKS.cv}" download>cv.pdf ↓</a>`]); if (f.includes('backrooms')) return lines(['<span class="w">it hums. it is always 3:33 there.</span>', '<span class="m">→ noclip</span>']); lines([`<span class="e">cat: ${esc(f)}: no such file</span>`]); } },
    pwd: { run: () => lines([`/home/lex/${cwd.replace('~', '').replace(/^\//, '')}`]) },
    echo: { run: a => lines([esc(a.join(' '))]) },
    copy: { run: a => { if (a[0] === 'email') { L3X.copy(LINKS.email); lines(['<span class="p">✓</span> ' + LINKS.email]); } else lines(['usage: copy email']); } },
    sudo: { run: () => lines([`<span class="e">${tx('lex no está en el archivo sudoers. Este incidente será… ignorado amablemente.', 'lex no és al fitxer sudoers. Aquest incident serà… ignorat amablement.', 'lex is not in the sudoers file. This incident will be… kindly ignored.')}</span>`]) },
    hack: { run: () => lines([tx('Aquí no se hackea nada real. Pero si te gustan los puzles: «play breach».', 'Aquí no es hackeja res de real. Però si t’agraden els trencaclosques: «play breach».', 'Nothing real gets hacked here. But if you like puzzles: “play breach”.')]) },
    rm: { run: () => lines(['<span class="e">rm: nice try. the universe is read-only.</span>']) },
    ssj: { run: () => { L3X.store.set('theme-ssj', true); L3X.set({ theme: 'ssj' }); L3X.unlock('ssj'); L3X.core?.pulse(2); lines(['<span class="w">⚡ POWER LEVEL RISING… SUPER L3X</span>']); } },
    atleti: { run: () => { L3X.store.set('theme-atleti', true); L3X.set({ theme: 'atleti' }); lines(['<span class="e">Aúpa Atleti ❤🤍</span>']); } },
    kuromi: { run: () => { L3X.store.set('theme-kuromi', true); L3X.set({ theme: 'kuromi' }); lines(['<span class="a">♡ kuromi mode</span>']); } },
    coffee: { run: () => lines(['  ( (', '   ) )', ' ........', ' |      |]', ' \\      /', "  `----'", `<span class="m">${tx('recargando…', 'recarregant…', 'recharging…')}</span>`]) },
    ping: { run: () => lines([`PING l3xssj.github.io: <span class="p">${tx('conexión establecida', 'connexió establerta', 'connection established')}</span> <span class="m">(${tx('simbólico: no se mide la red', 'simbòlic: no es mesura la xarxa', 'symbolic: no network is measured')})</span>`]) },
    banner: { run: () => lines(banner(), 30) },
    lex: { run: () => C.whoami.run() },
    konami: { run: () => lines(['↑ ↑ ↓ ↓ ← → ← → B A']) },
    neofetch: { run: () => C.system.run() },
  };
  if (variant === 'backrooms') Object.assign(C, L3X.backroomsCommands?.(lines, tx) || {});

  function neofetch() {
    const s = Math.floor(performance.now() / 1000);
    return [
      `<span class="a">   ▄▄▄  </span>  <span class="a">lex</span>@<span class="a">l3x-system</span>`,
      `<span class="a">  █ L █ </span>  ─────────────────`,
      `<span class="a">  █ 3 █ </span>  <span class="c">OS</span>      ${VERSION}`,
      `<span class="a">  █ X █ </span>  <span class="c">Host</span>    ${esc(navigator.userAgentData?.platform || navigator.platform || 'web')}`,
      `<span class="a">   ▀▀▀  </span>  <span class="c">Screen</span>  ${screen.width}×${screen.height} @${devicePixelRatio}x`,
      `          <span class="c">Uptime</span>  ${Math.floor(s / 60)}m ${s % 60}s (${tx('esta pestaña', 'aquesta pestanya', 'this tab')})`,
      `          <span class="c">Theme</span>   ${L3X.S.theme} · ${L3X.S.mode}`,
      `          <span class="c">WebGL</span>   ${document.documentElement.classList.contains('no-webgl') ? 'fallback' : 'on'}`,
      `          <span class="c">Found</span>   ${L3X.found.size}/${DISCOVERIES.length}`,
      `          <span class="m">${tx('datos locales de tu navegador; nada se envía.', 'dades locals del navegador; no s’envia res.', 'local browser data; nothing is sent.')}</span>`,
    ];
  }

  function suggest(v) {
    const [cmd] = v.trim().split(/\s+/);
    if (!cmd) { sugg.textContent = ''; return; }
    const m = Object.keys(C).filter(k => C[k].d && k.startsWith(cmd.toLowerCase()));
    sugg.textContent = m.length && m[0] !== cmd ? '⇥ ' + m.slice(0, 6).join('  ') : '';
  }
  function closest(cmd) {
    let best = null, bd = 9;
    for (const k of Object.keys(C).filter(k => C[k].d)) {
      const a = cmd, b = k; const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
      for (let j = 1; j <= b.length; j++) dp[0][j] = j;
      for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      const d = dp[a.length][b.length]; if (d < bd) { bd = d; best = k; }
    }
    return bd <= 2 ? best : null;
  }
  const exec = raw => { queue = queue.then(() => run(raw)); };
  function run(raw) {
    const v = raw.trim();
    print(`<span class="p">${host}:<span class="a">${esc(cwd)}</span>$</span> ${esc(v)}`);
    if (!v) return;
    hist.push(v); if (hist.length > 60) hist.shift(); hi = hist.length; L3X.store.set('term-hist', hist);
    L3X.unlock('terminal');
    const [cmd, ...args] = v.split(/\s+/);
    const c = C[cmd.toLowerCase()] || ({ perfil: C.profile, cv: C.profile })[cmd.toLowerCase()];
    document.dispatchEvent(new CustomEvent('l3x:cmd', { detail: v }));
    if (c) { try { c.run(args.map(a => a.toLowerCase())); } catch (e) { lines([`<span class="e">error: ${esc(e.message)}</span>`]); } }
    else { L3X.sfx.error(); const s = closest(cmd.toLowerCase()); lines([`<span class="e">${esc(cmd)}: command not found</span>${s ? ` <span class="m">— ${tx('¿quizá', 'potser', 'did you mean')}</span> <span class="a">${s}</span><span class="m">?</span>` : ` <span class="m">(help)</span>`}`]); }
  }
  input.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Enter') { exec(input.value); input.value = ''; sugg.textContent = ''; }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) input.value = hist[--hi] || ''; }
    else if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ''; }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const [cmd, ...rest] = input.value.split(' ');
      if (!rest.length) { const m = Object.keys(C).filter(k => C[k].d && k.startsWith(cmd)); if (m.length === 1) input.value = m[0] + ' '; else if (m.length) sugg.textContent = '⇥ ' + m.join('  '); }
      else if (['open', 'theme', 'play', 'lang', 'mode'].includes(cmd)) {
        const opts = { open: ['about', 'projects', 'discord', 'services', 'contact', 'media', 'settings', 'archive', 'arcade', 'system'], theme: ['midnight', 'violet', 'mono', 'aurora', 'terminal', 'minimal', 'halftone'], play: ['glitch', 'breach', 'memory', 'reaction', 'challenge'], lang: ['es', 'ca', 'en'], mode: ['classic', 'experimental', 'workspace', 'minimal'] }[cmd];
        const m = opts.filter(o => o.startsWith(rest.join(' '))); if (m.length === 1) input.value = cmd + ' ' + m[0]; else sugg.textContent = '⇥ ' + m.join('  ');
      }
    } else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); out.innerHTML = ''; }
    else if (e.key === 'Escape') { input.blur(); }
  });
  input.addEventListener('input', () => { L3X.sfx.type(); suggest(input.value); });
  box.addEventListener('click', e => { if (!e.target.closest('a') && !getSelection().toString()) input.focus(); });

  if (variant === 'main') lines([...banner(), '', tx('Bienvenido/a al terminal de L3X. Escribe <span class="a">help</span> para empezar.', 'Benvingut/da al terminal de L3X. Escriu <span class="a">help</span> per començar.', 'Welcome to the L3X terminal. Type <span class="a">help</span> to begin.'), '']);
  return { input, exec, print, lines, focus: () => input.focus() };
}
