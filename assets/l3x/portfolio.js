/* L3X — portfolio, laboratorio y servicios (páginas secundarias, en español).
   Todo sale de lo que ya está documentado en data.js, el CV y este repositorio.
   Un apartado vacío no se muestra: si no hay dato, no se rellena. */
import { DISCORD, DISCORD_CATS, VERIF, LINKS } from './data.js';

export const CATEGORIES = {
  web: { n: 'Web Development', k: '01', hue: 268 },
  discord: { n: 'Discord & Communities', k: '02', hue: 300 },
  stream: { n: 'Streaming & Content', k: '03', hue: 330 },
  it: { n: 'IT & Systems', k: '04', hue: 190 },
  av: { n: 'Audiovisual & Creative', k: '05', hue: 20 },
};

/* Estados honestos: un experimento no se presenta como terminado. */
export const STATES = {
  concept: { n: 'Concept', es: 'Idea', hue: 220 },
  progress: { n: 'In Progress', es: 'En desarrollo', hue: 45 },
  experimental: { n: 'Experimental', es: 'Experimento', hue: 290 },
  published: { n: 'Published', es: 'Publicado', hue: 150 },
  archived: { n: 'Archived', es: 'Archivado', hue: 0 },
};

const CASES = [
  { id: 'web', cat: 'web', state: 'published', code: 'PRJ-001', cover: 'assets/img/proyecto-web-2026.jpg',
    title: 'Espacio digital LEX / L3X',
    desc: 'Mi web personal: portfolio, página personal y universo interactivo en un mismo sitio. Diseñada, programada y publicada por mí en GitHub Pages.',
    goal: 'Tener un lugar propio que explique quién soy, qué he hecho y qué me interesa, mejor que un PDF.',
    problem: 'Un currículum en papel no enseña lo que sé hacer ni cómo pienso. Quería algo que se pudiera explorar.',
    role: 'Todo el proyecto: idea, diseño visual, estructura de contenidos, programación, pruebas y publicación.',
    process: ['05 / 2026 · Primera versión: un currículum online en GitHub Pages.', '10 / 2026 · Reconstrucción completa con nuevas páginas y estructura.', '12 / 2026 · Universo L3X: núcleo 3D, L3X OS, terminal, arcade y L3X WORLD.', '12 / 2026 · La web cuenta quién soy: perfil, capítulos, CV en ES/EN y nuevas páginas.'],
    result: 'Una web publicada y en uso, trilingüe en la portada (ES · CA · EN), con perfil profesional, CV descargable, archivo de comunidades y experimentos jugables.',
    tools: ['Git', 'GitHub', 'GitHub Pages', 'Navegador (DevTools)'],
    tech: ['HTML5', 'CSS3', 'JavaScript (módulos)', 'WebGL', 'Canvas', 'Web Audio'],
    shots: [{ src: 'assets/img/proyecto-web-2026.jpg', alt: 'Captura de la portada de la web L3X' }],
    links: [['Web en vivo', LINKS.web], ['Código en GitHub', LINKS.repo]] },
  { id: 'arcade', cat: 'web', state: 'experimental', code: 'PRJ-006',
    title: 'Arcade, terminal y L3X OS',
    desc: 'Seis minijuegos, una terminal con comandos, un sistema operativo de mentira y un secuenciador techno hechos a mano para esta web.',
    goal: 'Practicar JavaScript, Canvas y Web Audio con algo divertido de usar.',
    problem: 'Aprender con ejercicios sueltos aburre. Construir piezas jugables me obliga a resolver problemas reales: bucles de juego, teclado, sonido y rendimiento.',
    role: 'Diseño y programación de cada experiencia.',
    result: 'Experiencias jugables dentro de la portada. Son experimentos: funcionan, pero siguen cambiando.',
    tech: ['JavaScript', 'Canvas 2D', 'Web Audio', 'localStorage (récords solo en tu navegador)'],
    links: [['Ir al arcade', 'index.html#arcade'], ['Ver el laboratorio', 'lab.html']] },
  { id: 'github', cat: 'web', state: 'experimental', code: 'PRJ-005',
    title: 'Código, bots y pruebas en GitHub',
    desc: 'Repositorios, prototipos y pruebas técnicas con herramientas de desarrollo, inteligencia artificial y automatización.',
    role: 'Pruebas personales para aprender herramientas nuevas.',
    tech: ['Git', 'GitHub', 'JavaScript', 'Herramientas de IA'],
    links: [['Perfil de GitHub', LINKS.github]] },
  { id: 'discord', cat: 'discord', state: 'published', code: 'PRJ-002',
    title: 'Colección de 14 comunidades de Discord',
    desc: 'Catorce servidores para streamers, una liga de simracing y comunidades sociales. Ninguno usa la misma plantilla.',
    goal: 'Que cada comunidad tenga una estructura clara, segura y fácil de entender para quien entra por primera vez.',
    problem: 'Un servidor sin orden se llena de canales que nadie usa, permisos mal puestos y gente que no sabe dónde ir.',
    role: 'Creación y configuración: categorías, canales, roles, permisos, verificación, bienvenida y bots.',
    process: ['Entender para qué es la comunidad y quién la va a usar.', 'Diseñar categorías y canales por propósito.', 'Crear la jerarquía de roles y permisos.', 'Elegir el nivel de verificación y el flujo de entrada.', 'Añadir bots y automatizaciones solo donde aportan.'],
    result: `${DISCORD.length} servidores con su propia estructura, documentados uno a uno en este portfolio.`,
    tools: ['Discord', 'Bots de Discord', 'Onboarding de Discord', 'Member Verification Gate'],
    links: [['Ver las 14 comunidades', 'comunidades.html']] },
  { id: 'twitch', cat: 'stream', state: 'progress', code: 'PRJ-008',
    title: 'Twitch, OBS e identidad de stream',
    desc: 'Mi canal de Twitch y todo lo que hay detrás: escenas en OBS, overlays, gráficos y la identidad visual de los directos.',
    goal: 'Directos con una identidad propia, hecha por mí, en lugar de plantillas genéricas.',
    role: 'Configuración de OBS, diseño de escenas y gráficos.',
    process: ['Idea y temática: hecho.', 'Configuración de OBS: en marcha.', 'Overlays, paneles e identidad visual: en marcha.'],
    tools: ['OBS Studio', 'Twitch', 'Photoshop', 'After Effects'],
    note: 'Proyecto en construcción, no una carrera consolidada. Sin cifras de seguidores ni visitas. Las capturas de escenas y overlays se añadirán cuando estén terminadas.',
    links: [['Canal de Twitch', LINKS.twitch], ['Proyectos creativos', 'creativo.html']] },
  { id: 'youtube', cat: 'stream', state: 'concept', code: 'PRJ-007',
    title: 'Canal de YouTube + IA',
    desc: 'Un canal para mezclar tecnología, creación digital e inteligencia artificial.',
    process: ['Idea y temática: hecho.', 'Identidad visual y formato: pendiente.', 'Primeros vídeos: pendiente.'],
    note: 'Todavía no hay vídeos publicados.',
    links: [['Proyectos creativos', 'creativo.html']] },
  { id: 'systems', cat: 'it', state: 'published', code: 'PRJ-003',
    title: 'Diagnóstico y optimización de equipos',
    desc: 'Mi forma de revisar ordenadores lentos o inestables en Windows y Linux/Ubuntu, convertida en un checklist interactivo.',
    goal: 'Encontrar la causa real antes de tocar nada o comprar piezas.',
    problem: 'Un PC lento no siempre necesita piezas nuevas: muchas veces es configuración, disco lleno, procesos en segundo plano o drivers.',
    role: 'Montaje, configuración y optimización de mis propios equipos, y el checklist publicado en la web.',
    process: ['Escuchar: qué pasa y desde cuándo.', 'Diagnosticar: procesos, drivers, almacenamiento, temperaturas.', 'Ejecutar: aplicar cambios con orden.', 'Explicar: dejar claro qué se ha hecho.'],
    tools: ['Windows', 'Linux · Ubuntu', 'Administrador de tareas', 'Herramientas de diagnóstico'],
    tech: ['Hardware', 'Componentes de PC', 'Drivers', 'Copias de seguridad'],
    note: 'Aplicado a mis propios equipos. No presento reparaciones a clientes ni experiencia laboral en este campo.',
    links: [['Abrir el checklist', 'index.html#sistemas'], ['Servicios', 'servicios.html']] },
  { id: 'av', cat: 'av', state: 'published', code: 'PRJ-004',
    title: 'Edición de vídeo, imagen y sonido',
    desc: 'Montaje, ritmo visual, motion graphics, retoque y tratamiento de audio para mis propias piezas y contenido.',
    role: 'Edición completa de mis piezas: montaje, gráficos, color y sonido.',
    tools: ['Premiere', 'After Effects', 'Sony Vegas', 'Photoshop', 'GIMP'],
    note: 'Es la base de los proyectos de YouTube y Twitch que estoy preparando.',
    links: [['Proyectos creativos', 'creativo.html']] },
  /* Una ficha por servidor de Discord, con los datos verificables del archivo */
  ...DISCORD.map(d => ({
    id: 'dc-' + d.n, cat: 'discord', state: 'published', code: 'DSC-' + String(d.n).padStart(2, '0'), icon: d.icon, sub: true,
    title: d.name, desc: d.desc.es,
    goal: `Comunidad de la categoría «${DISCORD_CATS[d.cat].es}».`,
    role: 'Creación y configuración del servidor.',
    structure: [['Canal de entrada', d.channel], ['Verificación', VERIF[d.verif].es]],
    tech: d.features,
    shots: d.icon ? [{ src: d.icon, alt: 'Icono del servidor ' + d.name, small: true }] : [],
    links: [d.url && ['Visitar servidor', d.url], ['Las 14 comunidades', 'comunidades.html']].filter(Boolean),
  })),
];
export { CASES };

/* L3X LAB — lo experimental, separado de lo terminado. */
export const LAB = [
  { id: 'core', state: 'published', title: 'Núcleo L3X', what: 'El núcleo animado de la portada. Responde al cursor y al toque, y se apaga si pides menos movimiento.', tech: ['WebGL', 'Canvas'], to: 'index.html#entrada', cta: 'Verlo en la portada' },
  { id: 'terminal', state: 'published', title: 'Terminal L3X', what: 'Una terminal de verdad dentro de la web: escribe «help» y navega con comandos.', tech: ['JavaScript'], to: 'index.html#terminal', cta: 'Abrir terminal' },
  { id: 'arcade', state: 'published', title: 'Arcade (6 minijuegos)', what: 'Seis experiencias jugables hechas a mano. Los récords se guardan solo en tu navegador.', tech: ['Canvas 2D', 'localStorage'], to: 'index.html#arcade', cta: 'Jugar' },
  { id: 'map', state: 'published', title: 'Mapa del universo', what: 'Una constelación con las partes reales de lo que hago. Selecciona un nodo y viaja a esa sección.', tech: ['Canvas', 'JavaScript'], to: 'index.html#universo', cta: 'Ver el mapa' },
  { id: 'os', state: 'experimental', title: 'L3X OS', what: 'Un sistema operativo de mentira con ventanas, apps y ajustes. No monitoriza nada real: es una interfaz creativa.', tech: ['JavaScript', 'CSS'], to: 'index.html#os', cta: 'Arrancar L3X OS' },
  { id: 'freq', state: 'experimental', title: 'Frequency · secuenciador techno', what: 'Un pequeño secuenciador para crear bucles con Web Audio. Mezcla mis dos mundos: código y música electrónica.', tech: ['Web Audio'], to: 'index.html#frecuencia', cta: 'Probar' },
  { id: 'world', state: 'experimental', title: 'L3X WORLD', what: 'Un recorrido en siete pistas por mi universo, con trama de puntos y portal.', tech: ['Canvas', 'JavaScript'], to: 'index.html#mundo', cta: 'Entrar' },
  { id: 'backrooms', state: 'experimental', title: 'Backrooms', what: 'Una página escondida, un experimento de ambiente. Mejor descubrirla.', tech: ['CSS', 'JavaScript'], to: 'backrooms.html', cta: 'Atreverse' },
  { id: 'overlays', state: 'progress', title: 'Overlays y escenas de stream', what: 'Escenas de OBS, overlays y gráficos para mi canal de Twitch. Aún no están terminados.', tech: ['OBS', 'Photoshop', 'After Effects'], to: 'proyecto.html?id=twitch', cta: 'Ver ficha' },
  { id: 'yt', state: 'concept', title: 'YouTube + IA', what: 'Un canal para mezclar tecnología, creación y herramientas de IA. Por ahora es una idea con temática definida.', tech: ['IA', 'Edición'], to: 'proyecto.html?id=youtube', cta: 'Ver ficha' },
  { id: 'v1', state: 'archived', title: 'Primeras versiones de esta web', what: 'El currículum online de mayo de 2026 y el «LEX Workspace». Siguen en el historial de Git como punto de partida.', tech: ['HTML', 'CSS'], to: 'https://github.com/l3xssj/l3xssj.github.io/commits/main', cta: 'Ver historial', ext: true },
];

/* Servicios: lo que puedo hacer hoy, sin tarifas, clientes ni garantías inventadas. */
export const OFFER = [
  { id: 'discord', icon: 'D', title: 'Creación de servidores de Discord',
    inc: ['Categorías y canales por propósito', 'Roles, permisos y verificación', 'Bienvenida y onboarding', 'Bots esenciales'],
    problem: 'Empezar una comunidad desde cero sin que se convierta en un caos de canales y permisos.',
    deliver: 'Un servidor listo para abrir, con estructura, roles y reglas, y una explicación de cómo está montado.',
    proof: ['Las 14 comunidades', 'comunidades.html'] },
  { id: 'community', icon: 'C', title: 'Diseño y organización de comunidades',
    inc: ['Revisión de canales, roles y permisos', 'Nuevo flujo de entrada', 'Moderación y normas claras', 'Identidad visual coherente'],
    problem: 'Una comunidad que ya existe pero está desordenada o es difícil de moderar.',
    deliver: 'Una propuesta de reorganización y, si te encaja, el servidor reorganizado.',
    proof: ['Ver fichas de servidores', 'proyectos.html?c=discord'] },
  { id: 'it', icon: 'IT', title: 'Asesoramiento informático básico',
    inc: ['Dudas de hardware y software', 'Elegir componentes según uso y presupuesto', 'Explicación clara de cada opción'],
    problem: 'No saber qué comprar, qué falla o por dónde empezar con un problema técnico.',
    deliver: 'Una respuesta razonada con opciones, sin tecnicismos innecesarios.',
    proof: ['Ficha: diagnóstico', 'proyecto.html?id=systems'] },
  { id: 'setup', icon: 'PC', title: 'Configuración de equipos y software',
    inc: ['Revisión de arranque y procesos', 'Drivers y actualizaciones', 'Instalación y configuración de programas', 'Windows y Linux/Ubuntu'],
    problem: 'Un ordenador lento, inestable o recién montado que hay que dejar a punto.',
    deliver: 'El equipo configurado y una lista de lo que se ha cambiado.',
    proof: ['Checklist de diagnóstico', 'index.html#sistemas'] },
  { id: 'stream', icon: 'TV', title: 'Recursos para streaming',
    inc: ['Escenas en OBS', 'Overlays y paneles', 'Gráficos e identidad visual'],
    problem: 'Un directo que funciona pero no tiene una imagen propia.',
    deliver: 'Recursos gráficos y escenas listas para importar en OBS.',
    proof: ['Ficha: Twitch y OBS', 'proyecto.html?id=twitch'], note: 'Lo estoy construyendo para mi propio canal; puedo enseñarte en qué punto está.' },
  { id: 'web', icon: '</>', title: 'Pequeñas experiencias web',
    inc: ['Portfolios y webs personales', 'Páginas de presentación', 'Publicación en GitHub Pages', 'Adaptadas a móvil'],
    problem: 'Necesitar presencia online propia sin una plantilla genérica.',
    deliver: 'Una web publicada, rápida y adaptada a móvil, con el código entregado.',
    proof: ['Ficha: esta web', 'proyecto.html?id=web'] },
];

export const AREAS = ['Informática', 'Soporte técnico', 'Sistemas', 'Tecnología', 'Desarrollo web', 'Diseño digital', 'Comunidades digitales', 'Producción audiovisual'];

/* Mi setup: solo herramientas que aparecen en proyectos o en el CV */
export const USES = [
  { k: 'SYS', n: 'Sistemas', d: 'Donde empieza todo: instalar, configurar y dejar el equipo a punto.', items: ['Windows', 'Linux · Ubuntu', 'Montaje de PC', 'Drivers y actualizaciones', 'Copias de seguridad'] },
  { k: 'WEB', n: 'Desarrollo web', d: 'Con lo que está hecha esta web, sin frameworks pesados.', items: ['HTML5', 'CSS3', 'JavaScript', 'WebGL · Canvas', 'Web Audio', 'Git', 'GitHub', 'GitHub Pages'] },
  { k: 'AV', n: 'Edición y diseño', d: 'Vídeo, imagen y sonido para mis propias piezas.', items: ['Premiere', 'After Effects', 'Sony Vegas', 'Photoshop', 'GIMP'] },
  { k: 'TV', n: 'Streaming', d: 'Escenas, overlays e identidad para mis directos.', items: ['OBS Studio', 'Twitch'] },
  { k: 'DSC', n: 'Comunidades', d: 'Lo que uso para montar y mantener servidores.', items: ['Discord', 'Bots de Discord', 'Onboarding', 'Verificación de miembros'] },
  { k: 'AI', n: 'IA y herramientas nuevas', d: 'Me gusta probar apps y herramientas nuevas para crear y trabajar mejor.', items: ['Herramientas de IA', 'Automatizaciones'] },
];

/* Bitácora: 05 y 10/2026 del CV y de la web; diciembre, del historial de Git */
export const LOG = [
  { when: '05 / 2026', v: 'v0.1', t: 'Primera versión', d: 'Un currículum online en GitHub Pages. El punto de partida.' },
  { when: '10 / 2026', v: 'v0.5', t: 'Reconstrucción completa', d: 'Nuevas páginas, nueva estructura y más proyectos.' },
  { when: '16 / 12 / 2026', v: 'v0.9', t: 'Limpieza', d: 'Fuera una invitación de Discord caducada.' },
  { when: '17 / 12 / 2026', v: 'v1.0', t: 'El universo L3X', d: 'Núcleo 3D, L3X OS, terminal, arcade y el archivo de 14 comunidades.', pr: 4 },
  { when: '17 / 12 / 2026', v: 'v1.1', t: 'Portal y L3X WORLD', d: 'Portal en trama de puntos y un recorrido en siete pistas.', pr: 5 },
  { when: '17 / 12 / 2026', v: 'v1.2', t: 'La web cuenta quién soy', d: 'Perfil en 30 segundos, ocho capítulos y CV en español e inglés.', pr: 6 },
  { when: '17 / 12 / 2026', v: 'v1.3', t: 'Más páginas', d: 'Comunidades, Mi mundo, Creativo y Trayectoria.', pr: 7 },
  { when: '17 / 12 / 2026', v: 'v2.0', t: 'L3X Universe 2.0', d: 'Menú nuevo, fichas de proyecto, laboratorio, servicios, formulario y página 404.', pr: 8 },
  { when: '18 / 12 / 2026', v: 'v2.1', t: 'L3X FM y seis páginas', d: 'Mi playlist en un tocadiscos, y las páginas de Música, Gaming, Mi setup, Ahora, Bitácora y Para empresas.' },
];

export const BIZ_FAQ = [
  ['¿Tienes experiencia laboral?', 'Mi experiencia está en proyectos propios: esta web, 14 servidores de Discord y la configuración y optimización de equipos. Estoy buscando mi primera oportunidad profesional.'],
  ['¿Qué tipo de puesto buscas?', 'Atención al cliente y entornos tecnológicos o digitales: soporte, sistemas, web, diseño digital, comunidades o producción audiovisual. Sitios donde pueda aprender y aportar.'],
  ['¿Qué formación tienes?', 'Educación Secundaria Obligatoria (ESO), 2016–2020, en el Institut de Lliçà d’Amunt. Lo demás lo he aprendido por mi cuenta, construyendo.'],
  ['¿Qué nivel de inglés tienes?', 'B2. Estoy preparando el examen de nivel Advanced, que todavía no he aprobado.'],
  ['¿Tienes carnet de conducir?', 'Todavía no: estoy preparando el examen.'],
  ['¿Cómo te contacto?', 'Por correo a contactol3x@gmail.com o con el formulario de contacto. Respondo yo directamente.'],
];
