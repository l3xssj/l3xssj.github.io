/* L3X FM — la playlist de Lex en un tocadiscos.
   El reproductor de Spotify NO se carga hasta que la persona pulsa (ni cookies ni peticiones a terceros antes).
   Con la API de iFrame de Spotify el vinilo gira solo cuando la música suena de verdad. */
const PLAYLIST = '1lRvddvestVcX58J0rflEG';
const OPEN = `https://open.spotify.com/playlist/${PLAYLIST}`;
const EMBED = `https://open.spotify.com/embed/playlist/${PLAYLIST}?utm_source=generator&theme=0`;
const RADAR = ['Duki', 'YSY A', 'Funzo & Baby Loud', 'Pole', 'Techno', 'Electrónica', 'Trap', 'Rap'];

const TX = {
  es: { kick: 'L3X FM · LA BANDA SONORA', h1: 'Lo que suena', h2: 'mientras construyo.', p: 'Mi playlist, sin filtros. Rap y trap argentino y español para crear, techno y electrónica para concentrarme. Baja la aguja y escucha lo mismo que yo.', drop: 'Bajar la aguja', lift: 'Levantar la aguja', open: 'Abrir en Spotify', note: 'El reproductor de Spotify solo se carga cuando pulsas. Hasta entonces, esta web no contacta con Spotify.', radar: 'EN MI RADAR', idle: 'EN ESPERA', loading: 'CONECTANDO…', ready: 'LISTO · DALE AL PLAY', on: 'ON AIR', paused: 'EN PAUSA', side: 'CARA A', lastfm: 'Lo que escucho de verdad: Last.fm' },
  ca: { kick: 'L3X FM · LA BANDA SONORA', h1: 'El que sona', h2: 'mentre construeixo.', p: 'La meva playlist, sense filtres. Rap i trap argentí i espanyol per crear, techno i electrònica per concentrar-me. Baixa l’agulla i escolta el mateix que jo.', drop: 'Baixar l’agulla', lift: 'Aixecar l’agulla', open: 'Obrir a Spotify', note: 'El reproductor de Spotify només es carrega quan prems. Fins aleshores, aquesta web no contacta amb Spotify.', radar: 'AL MEU RADAR', idle: 'EN ESPERA', loading: 'CONNECTANT…', ready: 'A PUNT · DONA-LI AL PLAY', on: 'ON AIR', paused: 'EN PAUSA', side: 'CARA A', lastfm: 'El que escolto de debò: Last.fm' },
  en: { kick: 'L3X FM · THE SOUNDTRACK', h1: 'What’s playing', h2: 'while I build.', p: 'My playlist, unfiltered. Argentine and Spanish rap and trap to create, techno and electronic to focus. Drop the needle and hear what I hear.', drop: 'Drop the needle', lift: 'Lift the needle', open: 'Open in Spotify', note: 'The Spotify player only loads when you press. Until then, this site doesn’t contact Spotify.', radar: 'ON MY RADAR', idle: 'STANDBY', loading: 'CONNECTING…', ready: 'READY · HIT PLAY', on: 'ON AIR', paused: 'PAUSED', side: 'SIDE A', lastfm: 'What I really listen to: Last.fm' },
};
const lang = () => (TX[document.documentElement.lang] ? document.documentElement.lang : 'es');

function markup(t) {
  const ring = 'LEX · L3X FM · BARCELONA · SIDE A · 33⅓ RPM · ';
  return `
  <div class="fm-dial" aria-hidden="true"><div class="fm-ticks"></div><span class="fm-freq mono">88 <b>L3X</b> 108</span><i class="fm-needle"></i></div>
  <div class="fm-grid">
    <div class="fm-deck" aria-hidden="true">
      <div class="fm-plinth">
        <div class="fm-platter">
          <div class="fm-vinyl">
            <svg class="fm-ring" viewBox="0 0 200 200"><defs><path id="fmc" d="M100,100 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0"/></defs><text><textPath href="#fmc">${ring.repeat(2)}</textPath></text></svg>
            <div class="fm-label"><b>L3X</b><small>FM</small><span>${t.side}</span></div>
          </div>
        </div>
        <div class="fm-arm"><i class="fm-arm-base"></i><i class="fm-arm-rod"></i><i class="fm-arm-head"></i></div>
        <div class="fm-leds"><i></i><i></i><i></i></div>
        <div class="fm-eq">${'<i></i>'.repeat(14)}</div>
      </div>
    </div>
    <div class="fm-copy">
      <p class="fm-kick mono"><span class="fm-dot"></span>${t.kick}</p>
      <h2 class="fm-title" id="fm-title">${t.h1}<br><span>${t.h2}</span></h2>
      <p class="fm-p">${t.p}</p>
      <div class="fm-radar" aria-label="${t.radar}"><span class="mono">${t.radar}</span><div class="fm-marquee"><div>${[...RADAR, ...RADAR].map(a => `<b>${a}</b>`).join('<i>✦</i>')}</div></div></div>
      <div class="fm-ctrl">
        <button type="button" class="fm-drop" aria-pressed="false"><span class="fm-drop-ico" aria-hidden="true"></span><span class="fm-drop-t">${t.drop}</span></button>
        <a class="fm-open mono" href="${OPEN}" target="_blank" rel="noopener noreferrer">${t.open} ↗</a>
        <span class="fm-status mono" aria-live="polite">● ${t.idle}</span>
      </div>
      <div class="fm-player" hidden></div>
      <p class="fm-note">${t.note} <a href="https://www.last.fm/user/L3xer_" target="_blank" rel="noopener noreferrer">${t.lastfm} ↗</a></p>
    </div>
  </div>`;
}

let api = null, apiWait = null;
function loadApi() {
  if (api) return Promise.resolve(api);
  if (apiWait) return apiWait;
  apiWait = new Promise((res, rej) => {
    const prev = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = a => { api = a; prev?.(a); res(a); };
    const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; s.onerror = rej;
    document.head.appendChild(s);
    setTimeout(() => rej(new Error('timeout')), 7000);
  });
  return apiWait;
}

function mount(root) {
  const t = TX[lang()];
  root.classList.add('fm'); root.setAttribute('aria-labelledby', 'fm-title');
  root.innerHTML = markup(t);
  const btn = root.querySelector('.fm-drop'), label = root.querySelector('.fm-drop-t'), status = root.querySelector('.fm-status'), slot = root.querySelector('.fm-player');
  const set = (st, txt) => { root.dataset.state = st; status.textContent = '● ' + txt; };
  const plain = () => { slot.innerHTML = `<iframe title="Playlist de Lex en Spotify" src="${EMBED}" width="100%" height="352" frameborder="0" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`; set('ready', t.ready); };
  let loaded = false;
  btn.addEventListener('click', async () => {
    const down = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(down)); label.textContent = down ? t.lift : t.drop;
    root.classList.toggle('is-down', down);
    slot.hidden = !down;
    if (!down) { set('idle', t.idle); return; }
    if (loaded) { set('ready', t.ready); return; }
    loaded = true; set('loading', t.loading);
    const host = document.createElement('div'); slot.appendChild(host);
    try {
      const IFrameAPI = await loadApi();
      IFrameAPI.createController(host, { uri: `spotify:playlist:${PLAYLIST}`, width: '100%', height: 352 }, ctl => {
        set('ready', t.ready);
        ctl.addListener('playback_update', e => { const p = e?.data?.isPaused; if (p === false) { set('on', t.on); root.classList.add('is-playing'); } else { set('paused', t.paused); root.classList.remove('is-playing'); } });
      });
      setTimeout(() => { if (root.dataset.state === 'loading') { slot.innerHTML = ''; plain(); } }, 6000);
    } catch (e) { slot.innerHTML = ''; plain(); }
  });
  /* el dial sigue al ratón: pequeño guiño de sintonía */
  const needle = root.querySelector('.fm-needle');
  root.addEventListener('pointermove', e => { const r = root.getBoundingClientRect(); needle.style.left = Math.max(4, Math.min(96, (e.clientX - r.left) / r.width * 100)) + '%'; }, { passive: true });
}

document.querySelectorAll('[data-l3x-fm]').forEach(mount);
/* la portada cambia de idioma sin recargar: se vuelve a pintar si aún no se ha usado */
new MutationObserver(() => document.querySelectorAll('[data-l3x-fm]').forEach(r => { if (!r.dataset.state) mount(r); })).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
