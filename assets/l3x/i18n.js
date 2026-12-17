/* L3X — i18n. El HTML está en castellano; aquí viven CA y EN.
   Los textos ES de los elementos [data-i18n] se capturan del propio DOM. */
const D = {
  ca: {
    skip: 'Saltar al contingut', 'boot.skip': 'Saltar intro [ESC]',
    'nav.entry': 'Entrada', 'nav.identity': 'Identitat', 'nav.universe': 'Univers', 'nav.lab': 'Projectes', 'nav.systems': 'Serveis', 'nav.knowledge': 'Saber', 'nav.contact': 'Contacte',
    'hero.tag': 'SENYAL ESTABLE · BARCELONA 41.38°N 2.17°E', 'hero.roles': 'TECNOLOGIA / CREACIÓ DIGITAL / COMUNITATS / AUDIOVISUAL',
    'hero.lead': 'Desmunto, optimitzo, organitzo i dissenyo perquè cada projecte funcioni per dins i tingui presència pròpia per fora. Això no és un portfolio: és el meu racó d’internet. Explora’l.',
    'hero.cta1': 'Explorar l’univers', 'hero.cta2': 'Arrencar L3X OS', 'hero.cv': 'CV (PDF) ↓', 'hero.hint': 'el nucli respon · prem · arrossega · o simplement escriu', 'hero.scroll': 'DESCENDIR',
    'chip.discord': 'comunitats Discord', 'chip.study': 'sistemes · imatge i so',
    'id.t1': 'No va d’aparentar.', 'id.t2': 'Va de construir amb criteri.', 'id.f.name': 'Nom', 'id.f.alias': 'Àlies', 'id.f.base': 'Base', 'id.f.city': 'Barcelona, Espanya', 'id.f.age': 'Edat', 'id.f.lang': 'Idiomes', 'id.back': 'REVERS · INTERESSOS', 'id.note': '↳ prem la targeta',
    'id.p1': 'Soc l’Alex González —Lex o L3X a internet— i passo de la curiositat a alguna cosa que funcioni i s’aguanti.',
    'id.p2': 'El meu camí uneix dos mons que es retroalimenten: la informàtica, el maquinari, els sistemes i les xarxes d’una banda; el llenguatge audiovisual, l’edició i el disseny digital de l’altra.',
    'id.p3': 'Aprenc fent. Desmunto equips, netejo i optimitzo sistemes, dissenyo webs des de zero, organitzo servidors de Discord per a creadors i comunitats, i exploro eines d’intel·ligència artificial i automatització. No m’invento experiència: prefereixo ensenyar el que sé fer, documentar-ho i continuar evolucionant projecte a projecte.',
    'id.pl1': 'Funcionalitat', 'id.pl1d': 'Que sigui útil i sòlid.', 'id.pl2': 'Disseny', 'id.pl2d': 'Que sigui clar i agradable.', 'id.pl3': 'Identitat', 'id.pl3d': 'Que no sigui una còpia genèrica.', 'id.more': 'Llegir la història completa ↗', 'id.words': 'CREO,APRENC,RESOLC',
    'uni.t1': 'El mapa de', 'uni.intro': 'Cada node és una part real del que soc i del que faig. Selecciona’n un: s’il·luminen les connexions i pots viatjar a aquella part de l’univers. Arrossega per moure la constel·lació.', 'uni.go': 'Viatjar →',
    'lab.t1': 'Project', 'lab.hint': '← llisca · prem per obrir →',
    'portal.sub': 'un món en set pistes', 'portal.world': 'Entrar al món ↓', 'portal.way': 'Directe al que és útil →', 'portal.open': 'SENYAL OBERTA ↗', 'world.v1': 'Món', 'world.v2': 'Fitxa', 'dc.t1': 'Catorze comunitats.', 'dc.t2': 'Cap plantilla.', 'dc.intro': 'He creat i configurat 14 servidors de Discord adaptant canals, rols, permisos, verificació, benvinguda i bots al propòsit de cada comunitat. Les línies del mode xarxa uneixen servidors que comparteixen categoria o mòduls reals; no representen activitat en directe.',
    'dc.m.network': 'Xarxa', 'dc.m.grid': 'Galeria', 'dc.m.index': 'Índex', 'dc.m.focus': 'Focus', 'dc.search': 'Cercar comunitat', 'dc.ph': 'cercar: nom, canal, mòdul…',
    'dc.bridge': 'Necessites crear o reorganitzar un servidor de Discord?', 'dc.b1': 'Canals i categories', 'dc.b2': 'Rols i permisos', 'dc.b3': 'Bots i automatització', 'dc.b4': 'Estètica i benvinguda', 'dc.cta': 'Veure el servei',
    'sv.t1': 'Com et puc ajudar.', 'sv.t2': 'Clar, directe i sense fum.', 'sv.intro': 'Sis serveis reals. Obre qualsevol procés per veure què inclou, com treballo i què necessito saber. Sense preus inventats: revisem el cas junts i acordem l’abast abans de fer res.',
    'sv.diag': 'Senyals que el teu equip necessita una revisió.', 'sv.diagp': 'Marca el que notes. Al final et preparo un correu amb el diagnòstic a punt per enviar-me’l.', 'sv.diagsend': 'Enviar diagnòstic', 'sv.faqmore': 'FAQ i recursos ↗',
    'kn.t1': 'Eines reals.', 'kn.t2': 'Sense percentatges inventats.', 'kn.intro': 'Formació reglada en Sistemes Microinformàtics i Xarxes i en Vídeo, Disc-Jockey i So, més tot el que aprenc construint pel meu compte.', 'kn.langs': 'IDIOMES · segons CV', 'kn.more': 'Mapa complet d’habilitats ↗', 'kn.more2': 'Formació ↗',
    'ar.t1': 'Insereix moneda.', 'ar.t2': 'O no. És gratis.', 'ar.intro': 'Sis experiències jugables fetes a mà per a aquest univers. Rècords desats només al teu navegador.',
    'fq.t': 'Un seqüenciador techno que sona aquí mateix.', 'fq.p': 'Patrons generats al teu navegador amb Web Audio: res pregravat, res amb copyright. Sense so també funciona: el visualitzador es mou amb el seqüenciador.', 'fq.play': '▶ Reproduir', 'fq.stop': '■ Aturar', 'fq.rand': 'Aleatori', 'fq.full': 'Pantalla completa',
    'ct.t1': 'Tens una idea, un problema', 'ct.t2': 'o un projecte?', 'ct.copy': 'Copiar correu', 'ct.open': 'Obrir correu', 'ct.tips': 'PER RESPONDRE MILLOR, INCLOU:', 'ct.tip1': 'Tipus de projecte, equip, sistema operatiu o plataforma.', 'ct.tip2': 'Què necessites resoldre o construir i des de quan passa.', 'ct.tip3': 'Què has provat ja.', 'ct.tip4': 'Objectiu final: optimitzar PC, muntar Discord, crear web o edició audiovisual.',
    'ft.about': 'Sobre mi', 'ft.projects': 'Projectes', 'ft.skills': 'Habilitats', 'ft.edu': 'Formació', 'ft.services': 'Serveis', 'ft.faq': 'FAQ i recursos', 'ft.contact': 'Contacte', 'ft.psst': 'psst… no cal ratolí: escriu.',
    // UI dinàmica
    'ui.all': 'Tots', 'ui.visit': 'Visitar servidor ↗', 'ui.details': 'Detalls', 'ui.close': 'Tancar', 'ui.copy': 'Copiar', 'ui.copied': 'Copiat al porta-retalls', 'ui.open': 'Obrir', 'ui.retired': 'Retirat', 'ui.communities': 'comunitats', 'ui.of': 'de',
    'ui.channel': 'Canal d’entrada', 'ui.verif': 'Verificació', 'ui.category': 'Categoria', 'ui.modules': 'Mòduls', 'ui.invite': 'Invitació', 'ui.scope': 'A CONSULTAR', 'ui.includes': 'QUÈ INCLOU', 'ui.how': 'COM FUNCIONA', 'ui.need': 'QUÈ NECESSITO SABER', 'ui.request': 'Demanar informació',
    'ui.diag0': '> Cap símptoma marcat encara.', 'ui.diagN': 'símptomes', 'ui.prev': 'Anterior', 'ui.next': 'Següent', 'ui.play': 'Jugar', 'ui.best': 'Rècord', 'ui.discovery': 'DESCOBERTA', 'ui.settings': 'Ajustos del sistema', 'ui.search': 'Escriu una ordre o cerca…', 'ui.noresults': 'Res per aquí. Prova «terminal», «discord» o «tema».',
  },
  en: {
    skip: 'Skip to content', 'boot.skip': 'Skip intro [ESC]',
    'nav.entry': 'Entry', 'nav.identity': 'Identity', 'nav.universe': 'Universe', 'nav.lab': 'Projects', 'nav.systems': 'Services', 'nav.knowledge': 'Knowledge', 'nav.contact': 'Contact',
    'hero.tag': 'SIGNAL STABLE · BARCELONA 41.38°N 2.17°E', 'hero.roles': 'TECHNOLOGY / DIGITAL CREATION / COMMUNITIES / AUDIOVISUAL',
    'hero.lead': 'I take things apart, optimise, organise and design so every project works on the inside and has its own presence on the outside. This isn’t a portfolio: it’s my corner of the internet. Explore it.',
    'hero.cta1': 'Explore the universe', 'hero.cta2': 'Boot L3X OS', 'hero.cv': 'CV (PDF) ↓', 'hero.hint': 'the core responds · press · drag · or just start typing', 'hero.scroll': 'DESCEND',
    'chip.discord': 'Discord communities', 'chip.study': 'systems · image & sound',
    'id.t1': 'It’s not about showing off.', 'id.t2': 'It’s about building with judgement.', 'id.f.name': 'Name', 'id.f.alias': 'Alias', 'id.f.base': 'Base', 'id.f.city': 'Barcelona, Spain', 'id.f.age': 'Age', 'id.f.lang': 'Languages', 'id.back': 'BACK · INTERESTS', 'id.note': '↳ press the card',
    'id.p1': 'I’m Alex González —Lex or L3X online— and I turn curiosity into things that work and hold up.',
    'id.p2': 'My path joins two worlds that feed each other: computing, hardware, systems and networks on one side; audiovisual language, editing and digital design on the other.',
    'id.p3': 'I learn by doing. I take machines apart, clean and optimise systems, design websites from scratch, organise Discord servers for creators and communities, and explore AI and automation tools. I don’t invent experience: I’d rather show what I can do, document it and keep evolving project by project.',
    'id.pl1': 'Function', 'id.pl1d': 'Useful and solid.', 'id.pl2': 'Design', 'id.pl2d': 'Clear and pleasant.', 'id.pl3': 'Identity', 'id.pl3d': 'Never a generic copy.', 'id.more': 'Read the full story ↗', 'id.words': 'CREATE,LEARN,SOLVE',
    'uni.t1': 'The map of', 'uni.intro': 'Every node is a real part of who I am and what I do. Pick one: its connections light up and you can travel to that part of the universe. Drag to move the constellation.', 'uni.go': 'Travel →',
    'lab.t1': 'Project', 'lab.hint': '← swipe · press to open →',
    'portal.sub': 'a world in seven tracks', 'portal.world': 'Enter the world ↓', 'portal.way': 'Straight to the useful bit →', 'portal.open': 'SIGNAL OPEN ↗', 'world.v1': 'World', 'world.v2': 'Sheet', 'dc.t1': 'Fourteen communities.', 'dc.t2': 'Zero templates.', 'dc.intro': 'I’ve built and configured 14 Discord servers, fitting channels, roles, permissions, verification, welcome flows and bots to each community’s purpose. Lines in network mode join servers that share a category or real modules; they don’t represent live activity.',
    'dc.m.network': 'Network', 'dc.m.grid': 'Grid', 'dc.m.index': 'Index', 'dc.m.focus': 'Focus', 'dc.search': 'Search communities', 'dc.ph': 'search: name, channel, module…',
    'dc.bridge': 'Need to build or reorganise a Discord server?', 'dc.b1': 'Channels & categories', 'dc.b2': 'Roles & permissions', 'dc.b3': 'Bots & automation', 'dc.b4': 'Look & welcome', 'dc.cta': 'See the service',
    'sv.t1': 'How I can help.', 'sv.t2': 'Clear, direct, no smoke.', 'sv.intro': 'Six real services. Open any process to see what it includes, how I work and what I need to know. No made-up prices: we look at your case together and agree the scope before doing anything.',
    'sv.diag': 'Signs your machine needs a check-up.', 'sv.diagp': 'Tick what you notice. I’ll prepare an email with the diagnosis, ready to send me.', 'sv.diagsend': 'Send diagnosis', 'sv.faqmore': 'FAQ & resources ↗',
    'kn.t1': 'Real tools.', 'kn.t2': 'No made-up percentages.', 'kn.intro': 'Formal training in Microcomputer Systems & Networks and in Video, DJ & Sound, plus everything I learn building on my own.', 'kn.langs': 'LANGUAGES · per CV', 'kn.more': 'Full skills map ↗', 'kn.more2': 'Education ↗',
    'ar.t1': 'Insert coin.', 'ar.t2': 'Or don’t. It’s free.', 'ar.intro': 'Six playable experiences handmade for this universe. Records are stored only in your browser.',
    'fq.t': 'A techno sequencer that plays right here.', 'fq.p': 'Patterns generated in your browser with Web Audio: nothing pre-recorded, nothing copyrighted. It works muted too: the visualiser follows the sequencer.', 'fq.play': '▶ Play', 'fq.stop': '■ Stop', 'fq.rand': 'Randomise', 'fq.full': 'Fullscreen',
    'ct.t1': 'Got an idea, a problem', 'ct.t2': 'or a project?', 'ct.copy': 'Copy email', 'ct.open': 'Open email', 'ct.tips': 'TO HELP ME ANSWER, INCLUDE:', 'ct.tip1': 'Project type, machine, operating system or platform.', 'ct.tip2': 'What you need to fix or build, and since when.', 'ct.tip3': 'What you’ve already tried.', 'ct.tip4': 'End goal: optimise a PC, set up Discord, build a site or AV editing.',
    'ft.about': 'About', 'ft.projects': 'Projects', 'ft.skills': 'Skills', 'ft.edu': 'Education', 'ft.services': 'Services', 'ft.faq': 'FAQ & resources', 'ft.contact': 'Contact', 'ft.psst': 'psst… no mouse needed: just type.',
    'ui.all': 'All', 'ui.visit': 'Visit server ↗', 'ui.details': 'Details', 'ui.close': 'Close', 'ui.copy': 'Copy', 'ui.copied': 'Copied to clipboard', 'ui.open': 'Open', 'ui.retired': 'Retired', 'ui.communities': 'communities', 'ui.of': 'of',
    'ui.channel': 'Entry channel', 'ui.verif': 'Verification', 'ui.category': 'Category', 'ui.modules': 'Modules', 'ui.invite': 'Invite', 'ui.scope': 'ON REQUEST', 'ui.includes': 'WHAT’S INCLUDED', 'ui.how': 'HOW IT WORKS', 'ui.need': 'WHAT I NEED TO KNOW', 'ui.request': 'Ask about it',
    'ui.diag0': '> No symptoms ticked yet.', 'ui.diagN': 'symptoms', 'ui.prev': 'Previous', 'ui.next': 'Next', 'ui.play': 'Play', 'ui.best': 'Best', 'ui.discovery': 'DISCOVERY', 'ui.settings': 'System settings', 'ui.search': 'Type a command or search…', 'ui.noresults': 'Nothing here. Try “terminal”, “discord” or “theme”.',
  },
  es: {
    'ui.all': 'Todos', 'ui.visit': 'Visitar servidor ↗', 'ui.details': 'Detalles', 'ui.close': 'Cerrar', 'ui.copy': 'Copiar', 'ui.copied': 'Copiado al portapapeles', 'ui.open': 'Abrir', 'ui.retired': 'Retirado', 'ui.communities': 'comunidades', 'ui.of': 'de',
    'ui.channel': 'Canal de entrada', 'ui.verif': 'Verificación', 'ui.category': 'Categoría', 'ui.modules': 'Módulos', 'ui.invite': 'Invitación', 'ui.scope': 'A CONSULTAR', 'ui.includes': 'QUÉ INCLUYE', 'ui.how': 'CÓMO FUNCIONA', 'ui.need': 'QUÉ NECESITO SABER', 'ui.request': 'Pedir información',
    'ui.diag0': '> Ningún síntoma marcado todavía.', 'ui.diagN': 'síntomas', 'ui.prev': 'Anterior', 'ui.next': 'Siguiente', 'ui.play': 'Jugar', 'ui.best': 'Récord', 'ui.discovery': 'DESCUBRIMIENTO', 'ui.settings': 'Ajustes del sistema', 'ui.search': 'Escribe un comando o busca…', 'ui.noresults': 'Nada por aquí. Prueba «terminal», «discord» o «tema».',
    'fq.stop': '■ Parar', 'fq.play': '▶ Reproducir', 'id.words': 'CREO,APRENDO,RESUELVO',
  },
};

let lang = document.documentElement.lang || 'es';
const original = new Map();

export const getLang = () => lang;
/** Traduce un objeto {es,ca,en} o una clave del diccionario. */
export function t(v) {
  if (v == null) return '';
  if (typeof v === 'object') return v[lang] ?? v.es ?? '';
  return D[lang]?.[v] ?? D.es[v] ?? original.get(v) ?? v;
}

export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (!original.has(k)) original.set(k, el.textContent);
    const txt = lang === 'es' ? original.get(k) : (D[lang][k] ?? original.get(k));
    if (el.textContent !== txt) el.textContent = txt;
  });
  root.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const k = el.dataset.i18nPh;
    if (!original.has('ph:' + k)) original.set('ph:' + k, el.placeholder);
    el.placeholder = lang === 'es' ? original.get('ph:' + k) : (D[lang][k] ?? original.get('ph:' + k));
  });
}

export function setLang(l) {
  if (!['es', 'ca', 'en'].includes(l)) return;
  lang = l;
  document.documentElement.lang = l;
  applyI18n();
  document.dispatchEvent(new CustomEvent('l3x:lang', { detail: l }));
}
