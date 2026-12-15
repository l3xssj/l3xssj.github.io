# LEX · Currículum digital, portfolio y servicios

Web personal de Alex González Martos («Lex») que fusiona su **currículum** (repo original
`l3xssj/l3xssj.github.io`) con el **catálogo de servicios LEX**. Next.js (App Router) + TypeScript,
CSS propio (sin librerías de UI) y PostgreSQL con Drizzle para el formulario de solicitudes.

## Estado del repositorio y despliegue

La fuente rastreada que está publicada desde este repositorio es la web multipágina estática: `index.html`, las páginas HTML adicionales, `styles.css`, `script.js` y `assets/`. `.nojekyll`, `sitemap.xml` y `robots.txt` son propios del despliegue en GitHub Pages. No hay directorio `src/`, componentes de Next.js ni implementación API/Drizzle en el checkout actual; los ficheros de configuración y la documentación Next/PostgreSQL que aparecen en la raíz no describen la aplicación que hoy se está sirviendo. Por ello los cambios de interfaz mantienen el HTML estático y no activan una infraestructura de servidor imaginaria. La guía histórica de Next.js de más abajo debe tratarse como documentación heredada y no como instrucciones válidas para esta versión.

La experiencia de formulario/contacto visible en el sitio está basada en enlaces de correo y acciones de contacto, no en un endpoint de solicitudes. No se afirma que un envío se haya guardado en una base de datos.

## Cómo actualizar la web (sin tocar componentes)

Todo el contenido vive en `src/data/`. Edita solo estos archivos:

| Quiero cambiar…                          | Archivo                  |
| ---------------------------------------- | ------------------------ |
| Correo, teléfono, redes, menú, líneas LEX | `src/data/site.ts`       |
| Estudios, habilidades, idiomas, actividad | `src/data/cv.ts`         |
| Proyectos (añadir uno = copiar un objeto) | `src/data/projects.ts`   |
| Servicios, precios «desde», extras, FAQ   | `src/data/services.ts`   |
| Precios de la calculadora                 | `src/data/pricing.ts`    |
| Preguntas frecuentes y condiciones        | `src/data/faq.ts`        |
| Texto de «Sobre mí»                       | `src/data/about.ts`      |

El CV imprimible (`/cv` → «Imprimir / guardar como PDF») lee de `cv.ts`, así que siempre está sincronizado
con la web. El PDF original está en `public/cv/Alex-Gonzalez-Martos-CV.pdf`; reemplázalo cuando lo actualices.
Imágenes de proyectos: `public/images/`.

## Reglas de contenido

- No añadir estudios, empresas, fechas, certificaciones ni clientes que no sean reales.
- Precios y plazos son una **primera propuesta**, no datos de mercado.
- Nunca pedir contraseñas ni accesos a cuentas. La API rechaza mensajes que parezcan incluir una.

## Solicitudes (LEX HELP)

`/ayuda` → `POST /api/requests` → tabla `help_requests` (PostgreSQL). Cada solicitud guarda una
clasificación interna (`servicio_existente`, `servicio_personalizado`, `consulta_rapida`,
`necesita_mas_info`, `no_puedo`, `requiere_presupuesto`) que **nunca se muestra al visitante como confirmación**,
y un estado: `solicitud → presupuesto_enviado → presupuesto_aceptado → trabajo_contratado`.

Consultar solicitudes (no hay panel público a propósito):

```bash
psql "$DATABASE_URL" -c "select id, created_at, name, email, kind, triage, status from help_requests order by id desc"
```

Cambiar estado: `update help_requests set status='presupuesto_enviado' where id=1;`

## Desarrollo

```bash
npm install
npx drizzle-kit push   # crea la tabla
npm run dev
npm run build
```

## Publicación y GitHub Pages — importante

El formulario guarda datos en una base de datos, así que esta versión necesita un servidor Node (no es
solo estático). **GitHub Pages no puede ejecutarla tal cual** (ni ofrece almacenamiento privado ni
autenticación). Opciones:

1. **Recomendada**: desplegar en un hosting para Next.js con plan gratuito + base de datos PostgreSQL gratuita
   (comprobar límites vigentes) y mantener `l3xssj.github.io` como redirección o enlace a la nueva URL.
2. **Solo estática** en GitHub Pages: exportar con `output: "export"`, eliminar `src/app/api` y `/ayuda`
   y sustituir el formulario por un servicio externo de formularios o `mailto:`. Todo lo demás (CV, proyectos,
   catálogo, calculadora) ya es estático.

Define `NEXT_PUBLIC_SITE_URL` con la URL final para que sitemap, robots y Open Graph apunten bien.

## Pendiente (a propósito)

- Textos legales definitivos (aviso legal, RGPD, contratación a distancia): revisar con asesor.
- Alta de actividad, facturación y medios de pago antes de cobrar.
- Panel privado de gestión con autenticación (hoy se consulta por SQL).
- Adjuntos en el formulario (requiere almacenamiento privado).
- Tienda, blog y planes de mantenimiento: previstos en `lines`, sin contenido publicado todavía.
