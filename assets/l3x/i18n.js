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
    'kn.t1': 'Eines reals.', 'kn.t2': 'Sense percentatges inventats.', 'kn.langs': 'IDIOMES · segons CV', 'kn.more': 'Mapa complet d’habilitats ↗', 'kn.more2': 'Formació ↗',
    'ar.t1': 'Insereix moneda.', 'ar.t2': 'O no. És gratis.', 'ar.intro': 'Sis experiències jugables fetes a mà per a aquest univers. Rècords desats només al teu navegador.',
    'fq.t': 'Un seqüenciador techno que sona aquí mateix.', 'fq.p': 'Patrons generats al teu navegador amb Web Audio: res pregravat, res amb copyright. Sense so també funciona: el visualitzador es mou amb el seqüenciador.', 'fq.play': '▶ Reproduir', 'fq.stop': '■ Aturar', 'fq.rand': 'Aleatori', 'fq.full': 'Pantalla completa',
    'ct.t1': 'Tens una idea, un problema', 'ct.t2': 'o un projecte?', 'ct.copy': 'Copiar correu', 'ct.open': 'Obrir correu', 'ct.tips': 'PER RESPONDRE MILLOR, INCLOU:', 'ct.tip1': 'Tipus de projecte, equip, sistema operatiu o plataforma.', 'ct.tip2': 'Què necessites resoldre o construir i des de quan passa.', 'ct.tip3': 'Què has provat ja.', 'ct.tip4': 'Objectiu final: optimitzar PC, muntar Discord, crear web o edició audiovisual.',
    'ft.about': 'Sobre mi', 'ft.projects': 'Projectes', 'ft.skills': 'Habilitats', 'ft.edu': 'Formació', 'ft.services': 'Serveis', 'ft.faq': 'FAQ i recursos', 'ft.contact': 'Contacte', 'ft.psst': 'psst… no cal ratolí: escriu.', 'ft.privacy': 'Privacitat', 'ft.legal': 'Avís legal', 'ft.nocookies': 'Sense galetes de seguiment',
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
    'kn.t1': 'Real tools.', 'kn.t2': 'No made-up percentages.', 'kn.langs': 'LANGUAGES · per CV', 'kn.more': 'Full skills map ↗', 'kn.more2': 'Education ↗',
    'ar.t1': 'Insert coin.', 'ar.t2': 'Or don’t. It’s free.', 'ar.intro': 'Six playable experiences handmade for this universe. Records are stored only in your browser.',
    'fq.t': 'A techno sequencer that plays right here.', 'fq.p': 'Patterns generated in your browser with Web Audio: nothing pre-recorded, nothing copyrighted. It works muted too: the visualiser follows the sequencer.', 'fq.play': '▶ Play', 'fq.stop': '■ Stop', 'fq.rand': 'Randomise', 'fq.full': 'Fullscreen',
    'ct.t1': 'Got an idea, a problem', 'ct.t2': 'or a project?', 'ct.copy': 'Copy email', 'ct.open': 'Open email', 'ct.tips': 'TO HELP ME ANSWER, INCLUDE:', 'ct.tip1': 'Project type, machine, operating system or platform.', 'ct.tip2': 'What you need to fix or build, and since when.', 'ct.tip3': 'What you’ve already tried.', 'ct.tip4': 'End goal: optimise a PC, set up Discord, build a site or AV editing.',
    'ft.about': 'About', 'ft.projects': 'Projects', 'ft.skills': 'Skills', 'ft.edu': 'Education', 'ft.services': 'Services', 'ft.faq': 'FAQ & resources', 'ft.contact': 'Contact', 'ft.psst': 'psst… no mouse needed: just type.', 'ft.privacy': 'Privacy', 'ft.legal': 'Legal notice', 'ft.nocookies': 'No tracking cookies',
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

/* v3 · la web cuenta quién soy */
Object.assign(D.ca, {
  'nav.identity': 'Sobre mi', 'nav.profile': 'Perfil', 'nav.lab': 'Feina', 'nav.systems': 'Sé fer', 'nav.world': 'El meu món', 'nav.creative': 'Creatiu', 'nav.journey': 'Camí',
  'hero.roles': 'INFORMÀTICA / TECNOLOGIA / CREACIÓ DIGITAL / CONTINGUT',
  'hero.lead': 'M’apassionen la informàtica i la tecnologia. Ajudo amb PCs, optimització i solucions digitals, i creo projectes en línia i contingut. Aquesta web explica qui soc, què faig i cap a on vaig.',
  'hero.cta0': 'El meu perfil en 30 s', 'hero.fast': 'EMPRESA? ACCÉS DIRECTE →', 'hero.f1': 'Perfil', 'hero.f2': 'Projectes', 'hero.f3': 'Contacte',
  'chip.self': 'AUTODIDACTE', 'chip.study': 'PCs · web · contingut',
  'id.t2': 'Va d’aprendre i construir.',
  'id.p1': 'Soc l’Alex González —Lex o L3X a internet—. M’apassionen la informàtica i la tecnologia, i gaudeixo entenent com funcionen les coses per dins.',
  'id.p2': 'Ajudo amb PCs, optimització i solucions digitals, i creo projectes en línia i contingut. M’agrada aprendre, crear i fer servir la tecnologia per ajudar altres persones, mentre converteixo aquesta passió en alguna cosa professional.',
  'id.p3': 'No ho sé tot, i no pretenc aparentar-ho. Soc pacient, curiós i mantinc la calma quan alguna cosa falla: investigo, provo i aprenc fins a resoldre-ho. Prefereixo ensenyar el que sé fer de veritat i continuar creixent projecte a projecte.',
  'pf.t1': 'El meu perfil en 30 segons.', 'pf.t2': 'Sense ornaments.', 'pf.intro': 'Per a empreses i per a qui tingui pressa: qui soc, què sé fer, la meva formació i com contactar-me. Tot surt del meu CV; res inventat.',
  'pf.role': 'Informàtica, tecnologia i creació digital',
  'pf.sum': 'Jove apassionat per la informàtica i la tecnologia. Ajudo amb PCs, optimització i solucions digitals, i creo projectes en línia i contingut. Soc pacient, m’agrada resoldre problemes i tinc moltes ganes d’aprendre. Busco la meva primera oportunitat professional per créixer en un entorn tecnològic o digital.',
  'pf.cv': 'Descarregar CV (PDF)', 'pf.online': 'Presentació en línia ↗', 'pf.contact': 'Contactar', 'pf.goals': 'EN MARXA · ENCARA NO ACONSEGUIT',
  'pf.skills': 'El que sé fer, connectat amb el que he fet.', 'pf.skillsp': 'Sense percentatges inventats. Prem un projecte o servei per anar-hi directament.',
  'lab.t1': 'El que he fet.', 'lab.t2': 'I en quin punt és.', 'lab.intro': 'Cada projecte porta el seu estat: acabat, projecte personal, experiment o en desenvolupament. Obre’l per veure què vaig fer, amb què i què vaig aprendre.',
  'sv.t1': 'El que puc fer.', 'sv.intro': 'Sis coses en què puc ajudar avui, basades en el que he fet als meus propis projectes. Obre qualsevol procés per veure què inclou i què necessito saber. Sense preus inventats: revisem el cas i acordem l’abast abans de fer res.',
  'mw.t1': 'Més enllà de la feina.', 'mw.t2': 'El que em mou.', 'mw.intro': 'Cinc mons que expliquen millor qui soc que qualsevol llista. Tria’n un: cadascun està connectat amb alguna cosa que he fet.', 'mw.deeper': 'Més a fons? Travessa el portal i entra a L3X WORLD',
  'portal.way': 'Saltar al capítol següent →',
  'cr.t1': 'En construcció.', 'cr.t2': 'I es nota.', 'cr.intro': 'Dos projectes que estic preparant. Aquí en veus l’avanç real: sense seguidors, visites ni resultats inventats. Quan existeixi el canal, apareixerà l’enllaç.',
  'jr.t1': 'D’on vinc.', 'jr.t2': 'Cap a on vaig.', 'jr.intro': 'Dates reals, del meu CV i de l’historial d’aquesta web. El que encara no ha passat està marcat com a tal. Aquesta línia creix amb mi.',
  'ct.t1': 'En parlem?', 'ct.t2': 'Feina, projecte o idea.', 'ct.why': 'PER A QUÈ M’ESCRIUS?', 'ct.tip4': 'Si és una oferta de feina: el lloc, l’empresa i com continuem.',
});
Object.assign(D.en, {
  'nav.identity': 'About me', 'nav.profile': 'Profile', 'nav.lab': 'Work', 'nav.systems': 'I can do', 'nav.world': 'My world', 'nav.creative': 'Creative', 'nav.journey': 'Journey',
  'hero.roles': 'COMPUTING / TECHNOLOGY / DIGITAL CREATION / CONTENT',
  'hero.lead': 'I’m passionate about computing and technology. I help with PCs, optimisation and digital solutions, and I create online projects and content. This site tells who I am, what I do and where I’m heading.',
  'hero.cta0': 'My profile in 30 s', 'hero.cta1': 'Explore the universe', 'hero.fast': 'RECRUITER? FAST LANE →', 'hero.f1': 'Profile', 'hero.f2': 'Projects', 'hero.f3': 'Contact',
  'chip.self': 'SELF-TAUGHT', 'chip.study': 'PCs · web · content',
  'id.t1': 'It’s not about showing off.', 'id.t2': 'It’s about learning and building.',
  'id.p1': 'I’m Alex González —Lex or L3X online. I’m passionate about computing and technology, and I enjoy understanding how things work inside.',
  'id.p2': 'I help with PCs, optimisation and digital solutions, and I create online projects and content. I like learning, creating and using technology to help other people, while turning that passion into something professional.',
  'id.p3': 'I don’t know everything, and I don’t pretend to. I’m patient, curious and I stay calm when something breaks: I research, test and learn until it’s solved. I’d rather show what I can really do and keep growing project by project.',
  'pf.t1': 'My profile in 30 seconds.', 'pf.t2': 'No fluff.', 'pf.intro': 'For companies and anyone in a hurry: who I am, what I can do, my education and how to reach me. Everything comes from my CV; nothing made up.',
  'pf.role': 'Computing, technology and digital creation',
  'pf.sum': 'A young person passionate about computing and technology. I help with PCs, optimisation and digital solutions, and I create online projects and content. I’m patient, I enjoy solving problems and I’m very eager to learn. I’m looking for my first professional opportunity to grow in a tech or digital environment.',
  'pf.cv': 'Download CV (PDF, Spanish)', 'pf.online': 'Online profile ↗', 'pf.contact': 'Get in touch', 'pf.goals': 'IN PROGRESS · NOT ACHIEVED YET',
  'pf.skills': 'What I can do, linked to what I’ve done.', 'pf.skillsp': 'No made-up percentages. Press a project or service to jump straight to it.',
  'lab.t1': 'What I’ve made.', 'lab.t2': 'And where it stands.', 'lab.intro': 'Every project shows its status: finished, personal project, experiment or in development. Open one to see what I did, with what, and what I learnt.',
  'sv.t1': 'What I can do.', 'sv.intro': 'Six things I can help with today, based on what I’ve done in my own projects. Open any process to see what’s included and what I need to know. No made-up prices: we look at your case and agree the scope first.',
  'mw.t1': 'Beyond work.', 'mw.t2': 'What drives me.', 'mw.intro': 'Five worlds that explain who I am better than any list. Pick one: each is linked to something I’ve made.', 'mw.deeper': 'Want to go deeper? Cross the portal into L3X WORLD',
  'portal.way': 'Skip to the next chapter →',
  'cr.t1': 'Under construction.', 'cr.t2': 'Proudly.', 'cr.intro': 'Two projects I’m preparing. Here you see their real progress: no made-up followers, views or results. When a channel exists, the link will appear.',
  'jr.t1': 'Where I come from.', 'jr.t2': 'Where I’m going.', 'jr.intro': 'Real dates, from my CV and this site’s history. Anything that hasn’t happened yet is marked as such. This line grows with me.',
  'ct.t1': 'Shall we talk?', 'ct.t2': 'Work, a project or an idea.', 'ct.why': 'WHY ARE YOU WRITING?', 'ct.tip4': 'If it’s a job offer: the role, the company and the next steps.',
});

Object.assign(D.ca, { 'ft.dc': 'Comunitats', 'ft.world': 'El meu món', 'ft.creative': 'Creatiu', 'ft.journey': 'Trajectòria', 'ft.profile': 'Perfil professional', 'mw.page': 'Pàgina completa: el meu món digital ↗', 'cr.page': 'Veure la pàgina de projectes creatius ↗', 'jr.page': 'Veure la meva trajectòria completa ↗', 'dc.page': 'Les 14 en una pàgina ↗' });
Object.assign(D.en, { 'ft.dc': 'Communities', 'ft.world': 'My world', 'ft.creative': 'Creative', 'ft.journey': 'Journey', 'ft.profile': 'Professional profile', 'mw.page': 'Full page: my digital world ↗', 'cr.page': 'See the creative projects page ↗', 'jr.page': 'See my full journey ↗', 'dc.page': 'All 14 on one page ↗' });
Object.assign(D.ca, { 'hero.claim': 'Tecnologia, creativitat i iniciativa.', 'hero.lead': 'M’agrada entendre com funcionen les coses, aprendre sense parar i convertir idees en projectes digitals. Barrejo informàtica, tecnologia i creativitat per construir, provar i continuar millorant.', 'hero.cta0': 'Descobrir el meu perfil', 'hero.cvbtn': 'Consultar el meu CV', 'hero.projects': 'Veure projectes', 'path.pro': 'Perfil, formació, habilitats, projectes, CV i contacte', 'path.uni': 'La meva història, música, gaming, laboratori i comunitat',
  'menu.btn': 'Menú', 'menu.home': 'Inici', 'menu.about': 'Sobre mi', 'menu.edu': 'Formació', 'menu.skills': 'Habilitats', 'menu.projects': 'Projectes', 'menu.lab': 'Laboratori', 'menu.more': 'Més sobre mi', 'menu.services': 'Serveis', 'menu.contact': 'Contacte', 'menu.cv': 'Descarregar CV', 'menu.note': 'Les pàgines interiors són en castellà.', 'tm.status': 'ESTAT', 'tm.clock': 'HORA LOCAL', 'ft.lab': 'Laboratori', 'ft.services2': 'Serveis' });
Object.assign(D.en, { 'hero.claim': 'Technology, creativity and initiative.', 'hero.lead': 'I like understanding how things work, learning all the time and turning ideas into digital projects. I mix computing, technology and creativity to build, experiment and keep improving.', 'hero.cta0': 'Discover my profile', 'hero.cvbtn': 'See my CV', 'hero.projects': 'See projects', 'path.pro': 'Profile, education, skills, projects, CV and contact', 'path.uni': 'My story, music, gaming, lab and community',
  'menu.btn': 'Menu', 'menu.home': 'Home', 'menu.about': 'About me', 'menu.edu': 'Education', 'menu.skills': 'Skills', 'menu.projects': 'Projects', 'menu.lab': 'Lab', 'menu.more': 'More about me', 'menu.services': 'Services', 'menu.contact': 'Contact', 'menu.cv': 'Download CV', 'menu.note': 'Inner pages are in Spanish.', 'tm.status': 'STATUS', 'tm.clock': 'LOCAL TIME', 'ft.lab': 'Lab', 'ft.services2': 'Services' });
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
