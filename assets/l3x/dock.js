/* L3X — índice de páginas en la barra inferior, el mismo en toda la web.
   En la portada se añade al dock de capítulos; en las demás páginas crea
   una barra sencilla: Inicio · Páginas · Terminal · Arriba. */
(function () {
  var me = document.currentScript;
  var BASE = me ? new URL('../../', me.src).href : '/';
  var G = [
    { t: { es: 'Conóceme', ca: "Coneix-me", en: 'Get to know me' }, p: [
      ['sobre-l3x.html', 'Sobre mí', 'Sobre mi', 'About me'],
      ['empresas.html', 'Para empresas', 'Per a empreses', 'For recruiters'],
      ['perfil.html', 'Perfil y CV', 'Perfil i CV', 'Profile & CV'],
      ['formacion.html', 'Formación', 'Formació', 'Education'],
      ['habilidades.html', 'Habilidades', 'Habilitats', 'Skills'],
      ['trayectoria.html', 'Trayectoria', 'Trajectòria', 'Journey'],
      ['ahora.html', 'Ahora', 'Ara', 'Now']] },
    { t: { es: 'Mi trabajo', ca: 'La meva feina', en: 'My work' }, p: [
      ['proyectos.html', 'Proyectos', 'Projectes', 'Projects'],
      ['experiencia.html', 'Experiencia práctica', 'Experiència pràctica', 'Hands-on experience'],
      ['comunidades.html', 'Comunidades Discord', 'Comunitats Discord', 'Discord communities'],
      ['creativo.html', 'Creativo', 'Creatiu', 'Creative'],
      ['lab.html', 'Laboratorio', 'Laboratori', 'Lab'],
      ['servicios.html', 'Servicios', 'Serveis', 'Services'],
      ['bitacora.html', 'Bitácora de la web', 'Bitàcola del web', 'Site changelog']] },
    { t: { es: 'Mi mundo', ca: 'El meu món', en: 'My world' }, p: [
      ['mi-mundo.html', 'Beyond the screen', 'Beyond the screen', 'Beyond the screen'],
      ['musica.html', 'Música · L3X FM', 'Música · L3X FM', 'Music · L3X FM'],
      ['gaming.html', 'Gaming', 'Gaming', 'Gaming'],
      ['setup.html', 'Mi setup', 'El meu setup', 'My setup']] },
    { t: { es: 'Hablemos', ca: 'Parlem', en: "Let's talk" }, p: [
      ['recursos.html', 'FAQ y recursos', 'FAQ i recursos', 'FAQ & resources'],
      ['contacto.html', 'Contacto', 'Contacte', 'Contact']] }
  ];
  var TX = {
    es: { pages: 'Páginas', all: 'Todas las páginas', home: 'Inicio', close: 'Cerrar', term: 'Terminal', top: 'Arriba', here: 'Estás aquí' },
    ca: { pages: 'Pàgines', all: 'Totes les pàgines', home: 'Inici', close: 'Tancar', term: 'Terminal', top: 'Amunt', here: 'Ets aquí' },
    en: { pages: 'Pages', all: 'All pages', home: 'Home', close: 'Close', term: 'Terminal', top: 'Top', here: 'You are here' }
  };
  var LI = { es: 1, ca: 2, en: 3 };
  function lang() { var l = (document.documentElement.lang || 'es').slice(0, 2); return TX[l] ? l : 'es'; }
  var here = (location.pathname.split('/').pop() || 'index.html');
  if (here === 'proyecto.html') here = 'proyectos.html';
  var ICON = '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" opacity=".95"/></svg>';

  function build() {
    var isHome = !!document.getElementById('dock');
    var dock = document.getElementById('dock');
    if (!isHome) {
      var old = document.querySelector('.l3x-sub-bar'); if (old) old.remove();
      dock = document.createElement('nav'); dock.className = 'lx-dock'; dock.id = 'lx-dock'; dock.setAttribute('aria-label', 'L3X');
      dock.innerHTML = '<a class="lx-home" href="' + BASE + 'index.html"><span class="lx-n">00</span><b data-lx="home"></b></a>' +
        '<span class="lx-sep" aria-hidden="true"></span>' +
        '<a class="lx-ico" href="' + BASE + 'index.html#terminal" data-lx-aria="term"><span>&gt;_</span></a>' +
        '<button type="button" class="lx-ico" data-lx-top data-lx-aria="top"><span>↑</span></button>';
      document.body.appendChild(dock);
      dock.querySelector('[data-lx-top]').addEventListener('click', function () { scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    }
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'lx-pages-btn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'lx-pages'); btn.setAttribute('aria-haspopup', 'true');
    btn.innerHTML = ICON + '<b data-lx="pages"></b>';
    var sep = dock.querySelector('.dock-sep, .lx-sep');
    if (isHome) dock.insertBefore(btn, dock.firstChild); else dock.insertBefore(btn, sep);
    if (isHome) { var s2 = document.createElement('span'); s2.className = 'dock-sep lx-sep-home'; s2.setAttribute('aria-hidden', 'true'); btn.after(s2); }

    var panel = document.createElement('div');
    panel.className = 'lx-pages'; panel.id = 'lx-pages'; panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'false');
    document.body.appendChild(panel);
    var shade = document.createElement('div'); shade.className = 'lx-shade'; shade.hidden = true; document.body.appendChild(shade);

    function render() {
      var l = lang(), t = TX[l], i = LI[l], n = 0;
      panel.setAttribute('aria-label', t.all);
      var h = '<div class="lx-head"><a class="lx-start" href="' + BASE + 'index.html"' + (here === 'index.html' || here === '' ? ' aria-current="page"' : '') + '><span>00</span>' + t.home + '</a><b>' + t.all + '</b><button type="button" class="lx-x" aria-label="' + t.close + '">✕</button></div><div class="lx-grid">';
      G.forEach(function (g) {
        h += '<section><h2>' + g.t[l] + '</h2><ul>';
        g.p.forEach(function (p) {
          n++; var cur = p[0] === here;
          h += '<li><a href="' + BASE + p[0] + '"' + (cur ? ' aria-current="page" title="' + t.here + '"' : '') + '><span>' + String(n).padStart(2, '0') + '</span>' + p[i] + '</a></li>';
        });
        h += '</ul></section>';
      });
      panel.innerHTML = h + '</div>';
      panel.querySelector('.lx-x').addEventListener('click', function () { close(true); });
      document.querySelectorAll('[data-lx]').forEach(function (e) { e.textContent = t[e.dataset.lx]; });
      document.querySelectorAll('[data-lx-aria]').forEach(function (e) { e.setAttribute('aria-label', t[e.dataset.lxAria]); e.setAttribute('title', t[e.dataset.lxAria]); });
      btn.setAttribute('aria-label', t.all); btn.setAttribute('data-tip', t.all);
    }
    function open() {
      panel.hidden = false; shade.hidden = false; btn.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('lx-open');
      requestAnimationFrame(function () { panel.classList.add('is-in'); });
      var f = panel.querySelector('[aria-current="page"]') || panel.querySelector('.lx-grid a'); if (f) f.focus({ preventScroll: true });
    }
    function close(refocus) {
      if (panel.hidden) return;
      panel.classList.remove('is-in'); panel.hidden = true; shade.hidden = true; btn.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('lx-open');
      if (refocus) btn.focus();
    }
    render();
    btn.addEventListener('click', function () { panel.hidden ? open() : close(true); });
    shade.addEventListener('click', function () { close(false); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) close(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { e.stopPropagation(); close(true); } }, true);
    new MutationObserver(function () { var o = !panel.hidden; render(); if (o) panel.classList.add('is-in'); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', build) : build();
})();
