> Estado: ejecutado (2026-09-17). Fase del plan de Sofi: `archivo/2026-09-16-sofi-plan-seo-tecnico.md`.

# Fase 4 — Verificación, despliegue y monitoreo

**Prioridad:** cierre
**Depende de:** Fases 1–3

## 4.1 Antes del deploy

- [x] `bundle exec jekyll build` sin errores ni warnings. *(No se pudo correr Bundler directamente — `device_bash` no tiene salida a rubygems.org. Verificado en cambio con el `jekyll serve --watch` de Sofi, que reconstruyó `_site/` limpio tras cada cambio, y cero errores de consola en las 5 páginas de muestra probadas con Chrome real. Ver "Ejecución".)*
- [x] `sitemap.xml` es XML válido y no contiene URLs con `noindex`, redirección ni canonical hacia otra URL. *(3 duplicados y 7 referencias de imagen rotas encontrados y corregidos — ver "Ejecución".)*
- [ ] Validador W3C sin errores en home, un post, un servicio y una landing de ciudad. *(Bloqueado — sigue sin acceso a internet desde `device_bash`. Se usó `html-validate` local como alternativa real: 124 → 61 problemas en 5 páginas de muestra, con el detalle de qué se corrigió y qué queda pendiente en "Ejecución". No es lo mismo que el validador W3C real — eso sigue pendiente para cuando haya deploy.)*
- [x] Todos los `hero` y sus variantes existen en disco (script que recorra el frontmatter y compruebe los 5 sufijos). *(9 archivos `jpg:` rotos encontrados y corregidos en total (1 de una revisión previa + 8 en esta fase) — ver "Ejecución".)*
- [ ] Lighthouse local (móvil) en las 6 URLs de la Fase 0 → completar la tabla comparativa. *(Bloqueado sin vía viable en este entorno — ni Lighthouse CLI (sin Chrome en `device_bash`) ni `PerformanceObserver` vía la pestaña de Chrome automatizada (corre en segundo plano, Chrome le suprime las APIs de timing) funcionan aquí. Necesita que Sofi lo corra a mano en DevTools. Ver "Ejecución".)*

## 4.2 Después del deploy

_Bloqueado por completo — depende de un deploy a producción que no se ha pedido (regla del proyecto). Ver "Ejecución"._

- [ ] Repetir Lighthouse / PageSpeed Insights en las mismas 6 URLs de producción.
- [ ] Rich Results Test en un post, un servicio y `/blog/`.
- [ ] Search Console → Inspección de URL en las URLs tocadas en la Fase 2 (sobre todo `/blog/cuanto-cuesta-google-ads-ecuador/`). Solicitar indexación si cambió el canonical.
- [ ] Reenviar `sitemap.xml` en Search Console.
- [ ] Volver a pasar la herramienta que generó el CSV original sobre las 69 URLs, para comparar con los mismos criterios.

## 4.3 Tabla comparativa

| URL | Perf antes → después | CLS | LCP | TBT | SEO | BP |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 57 → | 1.005 → | 3.9 s → | 0 ms → | 92 → | 96 → |
| `/servicios/posicionamiento-web-seo/` | 47 → | 1.046 → | 4.1 s → | 600 ms → | 92 → | 96 → |
| `/servicios/agente-ia-ventas/` | 54 → | 1.066 → | 3.1 s → | 600 ms → | 92 → | 75 → |
| `/blog/captacion-pacientes-redes-sociales-ecuador/` | 35 → | 0.974 → | 7.2 s → | 650 ms → | 92 → | 96 → |
| `/blog/estrategia-ventas-whatsapp/` | 94 → | 0.001 → | 2.3 s → | 230 ms → | 92 → | 96 → |
| `/precios-google-ads-ecuador/` | 44 → | 1.021 → | 5.4 s → | 480 ms → | 92 → | 96 → |

_Valores "antes" tomados del CSV de Lighthouse. Reemplazarlos por la línea base de la Fase 0 si difieren._

## 4.4 Monitoreo (28 días)

_Bloqueado — depende de deploy y de acceso a Search Console (sin acceso, confirmado por Sofi). Ver "Ejecución"._

- [ ] Search Console → Core Web Vitals: iniciar "Validar corrección" en los grupos que estuvieran en rojo o ámbar. Google tarda ~28 días en confirmar.
- [ ] Search Console → Páginas: vigilar que no suban "Duplicada: Google eligió otra canónica" ni "Rastreada: actualmente sin indexar".
- [ ] Revisar a los 28 días y anotar resultados aquí.

## 4.5 Documentación

- [x] Completar la sección **Ejecución** de cada fase.
- [x] Añadir la entrada a la tabla de índice de `_plans/README.md`.
- [x] Si se creó `_includes/hero-picture.html` (Fase 1.2), documentarlo en `.claude/skills/dev-jekyll/` para que el contenido nuevo lo use. *(Ya estaba documentado desde la Fase 1, sin cambios aquí.)*
- [x] Si cambió el tratamiento de `canonical` o `last_modified_at`, actualizar `.claude/docs/frontmatter-variables.md`. *(No aplica — no hubo cambios a ninguno de los dos en esta fase.)*

## Ejecución

**Fecha:** 2026-09-17
**Estado:** 4.1 ejecutado con datos reales (salvo Lighthouse local, bloqueado por entorno). 4.2, 4.3 y 4.4 bloqueados — dependen de un deploy a producción que no se ha pedido. Ver "Decisiones pendientes" en `ESTADO-ACTUAL.md`.

### 4.1a — `bundle exec jekyll build` sin errores

No se pudo correr `bundle exec jekyll build` directamente: `device_bash` no tiene salida a `rubygems.org` (403/`blocked-by-allowlist`), así que no hay forma de instalar/usar Bundler ahí. En su lugar se verificó indirectamente: el servidor `jekyll serve --watch` que Sofi ya tiene corriendo en su máquina reconstruyó `_site/` limpio después de cada uno de los cambios de esta fase (se confirmó por timestamp de archivo tras cada edición), y las 5 páginas de muestra cargadas con Chrome real contra `127.0.0.1:4000` no mostraron errores de consola en ningún momento. No es lo mismo que ver el log de build de Jekyll, pero es la evidencia más cercana disponible sin acceso a Bundler.

### 4.1b — `sitemap.xml` válido, sin `noindex`/redirect/canonical ajena

Se escribió `/tmp/check_sitemap.py` (script reutilizable, detecta automáticamente la URL base desde el propio `<loc>` en vez de asumir `site.url`, para no confundir build local con producción) y se corrió contra `sitemap.xml` + `_site/`. Verifica: XML bien formado, que cada `<loc>` exista en `_site`, `noindex`, meta-refresh, canonical distinto, `<loc>` duplicados y presencia de `lastmod`.

Hallazgos y correcciones, todos en `sitemap.xml`:

1. **Home duplicada.** El bucle de "páginas genéricas" no excluía `/` cuando ya había una entrada dedicada para la home más arriba en el archivo → se agregó la condición de exclusión que faltaba.
2. **Categorías de blog duplicadas.** Existía un bucle legado que iteraba `site.category_order` (de `_config.yml`) generando una `<url>` por categoría, en paralelo al bucle de páginas genéricas que **ya** incluye las páginas físicas de categoría (`blog/categoria/*/index.html`) y sí respeta `noindex` por página. El bucle legado no respetaba `noindex` y duplicaba las URLs. Se eliminó y se dejó un comentario explicando por qué. Para no perder el `changefreq`/`priority` que ese bucle les daba, se agregó `sitemap: {changefreq: weekly, priority: 0.6}` al frontmatter de `blog/categoria/casos-estudio/index.html` y `blog/categoria/estrategias-marketing/index.html` (las únicas dos categorías con página física hoy).
3. **6 imágenes de servicios rotas en `<image:image>`.** El bucle de `site.servicios` armaba `<image:loc>` con `service.hero` tal cual, pero las páginas de servicio **no** tienen un archivo AVIF sin sufijo — solo variantes `-440`/`-768`/`-1024`/`-1440`/`-1920` (confirmado leyendo `_includes/hero-picture.html`, que siempre sufija). Se corrigió agregando el sufijo `-1920` antes de armar la URL, igual que hace `hero-picture.html`.
4. **1 imagen rota en `blog/index.html`.** El frontmatter tenía `hero: img/blog-since.avif` (sin el `/` inicial). La página en sí renderizaba bien porque el layout usa el filtro `relative_url`, que normaliza esa falta; pero el sitemap arma la URL de imagen con concatenación de string directa, sin ese filtro, así que exponía el typo como una URL de imagen rota. Se agregó el `/` que faltaba. Es el mismo patrón de bug ("hero sin `/` inicial") que ya se había corregido antes en otras páginas — ver "Qué NO se repite" en `_plans/archivo/2026-09-16-sofi-plan-seo-tecnico.md`.

Estado final del script: 0 errores (XML válido, todas las `<loc>` existen en `_site`, sin duplicados, sin `noindex`/canonical ajena colada).

### 4.1c — Validador HTML local (alternativa real al W3C, que sigue bloqueado sin internet)

El validador de validator.w3.org no es alcanzable desde `device_bash` (confirmado, mismo bloqueo de red que el resto de herramientas externas). Como alternativa **real y verificable** (no inventada) se instaló `html-validate` vía npm (`registry.npmjs.org` sí es alcanzable) con la configuración `html-validate:recommended`, y se corrió contra 5 páginas compiladas representativas: home, un post de blog, una página de servicio, una landing de ciudad y `/nosotros/`.

Resultado inicial: **124 problemas**. Tras investigar cada categoría contra el código fuente (no solo el HTML compilado) y corregir lo que era un bug real y de bajo riesgo:

**Corregido:**

- `<iframe>` del noscript de Google Tag Manager sin `title` → se agregó `title="Google Tag Manager"` (`_layouts/default.html`).
- 7 `<button>` sin `type`, lo que los deja con el `type="submit"` implícito por defecto → se agregó `type="button"` explícito: 2 en `_includes/cookie-banner.html`, 4 en `_includes/nav.html` (menús desplegables), 1 en `_layouts/default.html` (botón "volver arriba").
- `DOCTYPE` en minúscula → `<!DOCTYPE html>` (`_includes/head.html` y `landing-leadsy.html`, que tiene su propio doctype porque es una landing standalone fuera del layout normal).
- `async="async"` en el script de Kommo/amoCRM → `async` (equivalente en HTML5, `_includes/formulario.html`).
- Espacios normales dentro del número de teléfono enlazado (`tel:`) en la página de agente de IA → `&nbsp;` para que no se corte el número al hacer reflow de texto (`_servicios/agente-ia-ventas.html`).
- **`<main>` duplicado / landmarks sin nombre único accesible.** `_layouts/default.html` ya envuelve `{{ content }}` en `<main id="main-content">`. Ocho páginas (`index.html` y las 6 landings de ciudad + `servicios.html`, todas vía el layout `general` que a su vez usa `default`) tenían **su propio** `<main class="wrapper services_list">` (o similar) a mitad de la página — una sección de servicios, no el contenido principal del documento. Un `<main>` debe ser único por documento. Se cambiaron esos 8 `<main>`/`</main>` por `<section>`/`</section>`, conservando exactamente las mismas clases e ids (cero impacto visual, ya que el CSS selecciona por clase, no por etiqueta). Esto resolvió de paso los errores de "landmark sin nombre único" asociados.
- **`<nav>` de breadcrumbs sin `aria-label`.** En los posts de blog convive con el `<nav aria-label="Navegación principal">` del menú principal; al no tener nombre accesible propio, violaba la misma regla de landmarks. Se agregó `aria-label="Ruta de navegación"` a `_includes/blog-breadcrumbs.html` (mismo texto que ya usa `_layouts/categoria.html` para su propio breadcrumb).
- **`<style>` no permitido como contenido de `<body>`.** `_includes/cookie-banner.html` traía su propio `<style>` embebido, incluido a mitad de `<body>` desde `_layouts/default.html` — inválido según la especificación (un `<style>` suelto solo se permite en `<head>`, salvo con el atributo `scoped`, que HTML5 eliminó). Se movió ese CSS a `_includes/css/universal.css` (que ya se compila a `css/styles-home.css`/`css/styles-pages.css` y se inyecta en `<head>` en todas las páginas), y se dejó un comentario en `cookie-banner.html` explicando el porqué.
- **`<p>` que envolvía un `<blockquote>` (HTML inválido: un `<blockquote>` no puede ir dentro de un `<p>`).** Causa raíz: `_includes/header.html` (caso `"post"`) envuelve `page.excerpt` en `<p>{{ page.excerpt }}</p>`. Para la mayoría de posts, `page.excerpt` es el auto-resumen de Jekyll (texto plano del primer párrafo), y el `<p>` es correcto. Pero 7 posts empiezan su contenido con `> **En resumen:** ...` (sintaxis de blockquote en Markdown), así que para esos el auto-resumen de Jekyll **ya viene** como `<blockquote><p>...</p></blockquote>` completo — y el `<p>` del template lo envolvía otra vez, generando `<p><blockquote>...</blockquote></p>`. De esos 7, 2 tienen un campo `excerpt:` propio en el frontmatter (que Jekyll respeta antes que el auto-resumen) y por eso no mostraban el bug — solo 5 estaban realmente afectados en el HTML compilado. Se corrigió `_includes/header.html` con una condición: si el excerpt ya trae `<blockquote`, se imprime tal cual; si no, se sigue envolviendo en `<p>` como antes. No cambia ningún texto visible. Se agregó un reset de margen (`_includes/css/header.css`, `.hero-services blockquote { margin: 0; border: 0; }`) para que el blockquote no herede la indentación por defecto del navegador y se vea igual que antes.

**Documentado, no corregido en esta sesión** (se deja constancia para no repetir el análisis, no porque falte hacerlo):

- **40 `no-inline-style`** ("Inline style is not allowed"): estilos `style="..."` sueltos, repartidos en varias plantillas de página (no en un solo archivo). Corregirlo de verdad implica mover cada uno a una clase CSS reutilizable — coherente con el mandato del proyecto de "CSS moderno y reutilizable", pero es un refactor grande y con superficie de riesgo visual considerable para resolverlo bien en una sola pasada. Queda como candidato a una fase propia.
- **17 `void-style`** (`<img/>`, `<br/>`, `<hr/>` autocerrados en vez de la forma "omitida" que prefiere `html-validate:recommended`): ambas formas son HTML5 válido, es una preferencia de estilo del linter, no un error real. No se tocó — cero valor por el volumen de diffs que generaría.
- **4 `valid-id`** (ids de heading que empiezan con número, ej. `id="1-google-my-business-..."`, generados automáticamente por Kramdown a partir de un título de post que empieza con "1. Google My Business..."): funcionan bien en navegadores modernos (anclas de URL, `getElementById`) — el problema que señala la regla es que un id que empieza con dígito no es un selector CSS válido sin escapar. Cambiar esos ids podría romper enlaces externos o marcadores existentes hacia esas anclas. **No se tocó — queda como decisión para Sofi/Julian**, igual que otras decisiones de contenido de este proyecto.

Resultado final tras las correcciones: **124 → 61 problemas** en las mismas 5 páginas (40 inline-style + 17 void-style + 4 valid-id, todos documentados arriba). Verificado en vivo con Chrome real contra `127.0.0.1:4000` (home, el post con el fix de blockquote, `/servicios/agente-ia-ventas/`, `/nosotros/`): cero errores de consola, cookie banner con su estilo intacto, menú desplegable de "Servicios" funcionando, sección de servicios de la home visualmente igual tras el cambio `<main>`→`<section>`, resumen del post renderizando sin indentación rara.

Importante: esto sigue **sin ser** el validador W3C — es una alternativa local real y con reglas más estrictas en algunos casos (`html-validate:recommended` no es idéntico al conformance checker de W3C). Cuando haya deploy, correr el validador W3C real contra producción sigue siendo la verificación pendiente en 4.2.

### 4.1d — Heroes e imágenes: existencia en disco

Se escribieron dos scripts reutilizables:

- `/tmp/check_hero_variants.py`: para los 12 posts con `hero_responsive: true` (Fase 1), verifica el archivo base, las 5 variantes AVIF (`-440`/`-768`/`-1024`/`-1440`/`-1920`) y el fallback `jpg:`. Resultado: los 12 están completos.
- `/tmp/check_all_images.py`: barrido más amplio sobre los campos `hero`/`jpg`/`image`/`featured_image`/`og_image` de `_posts/*.md`, `_servicios/*.html` y las páginas raíz (116 campos revisados en total).

El barrido amplio encontró 25 rutas que no existían en disco. De esas, 17 son falsos positivos: páginas de servicios y landings (ciudades, gracias, contacto, recursos-gratuitos) que **intencionalmente** solo tienen variantes sufijadas de su hero, nunca un archivo base sin sufijo — confirmado leyendo cómo `_includes/header.html` decide entre `hero-picture.html` (sufija siempre) y una etiqueta `<picture>` simple, según el layout de la página. Esto no es un bug, es como está diseñado el sistema de heroes.

Las otras 8 sí eran bugs reales — campos `jpg:` de 8 posts (ninguno con `hero_responsive: true`) apuntando a un archivo `.jpg` que nunca se generó, exactamente la misma clase de bug que ya se había corregido para `marketing-restaurantes-ecuador.md` antes en esta misma fase. `page.jpg` se usa como prioridad alta para `og:image`/`twitter:image` (`_includes/head.html`) y para la imagen del JSON-LD (`_includes/schema.html`), así que esas 8 páginas estaban sirviendo metadatos de imagen rotos a redes sociales y buscadores. Se generó cada `.jpg` desde su `.avif` real existente con ImageMagick, a la resolución nativa del AVIF de origen (sin recortar ni estirar — la mayoría de los `jpg:` que sí funcionaban en el resto del sitio ya siguen ese mismo patrón de "mismo tamaño que su avif"):

| Post | jpg generado | Resolución |
| --- | --- | --- |
| `2026-02-17-publicidad-linkedin-ads-b2b.md` | `linkedin-ads-ecuador.jpg` | 600×400 |
| `2026-03-14-estrategia-ventas-whatsapp.md` | `estrategia-ventas-whatsapp-b2b.jpg` | 600×400 |
| `2026-03-21-cuanto-cuesta-video-corporativo-ecuador.md` | `cuanto-cuesta-video-corporativo-ecuador.jpg` | 1920×1080 |
| `2026-03-18-video-corporativo-ecuador.md` | `video-corporativo-ecuador.jpg` | 1920×1080 |
| `2026-02-19-como-elegir-agencia-marketing.md` | `agencias-marketing-digital-ecuador.jpg` | 600×400 |
| `2026-02-08-estrategias-marketing-digital.md` | `marketing-digital-ecuador-estrategias.jpg` | 600×400 |
| `2026-03-06-sistema-generacion-prospectos-empresas.md` | `sistema-generacion-prospectos-b2b.jpg` | 600×400 |
| `2026-02-14-manejo-profesional-redes-sociales.md` | `manejo-redes-sociales-ecuador.jpg` | 376×376 |

Reconfirmado con `check_all_images.py`: 0 problemas reales pendientes (quedan los 17 falsos positivos ya explicados, que no son bugs).

### 4.1e — Lighthouse local (móvil), 6 URLs de la Fase 0

**Bloqueado, sin una vía viable dentro de este entorno.** Se investigaron dos caminos:

1. **Lighthouse CLI vía npm.** Se instaló correctamente (`registry.npmjs.org` es alcanzable), pero no hay ningún binario de Chrome/Chromium en el sistema de archivos de `device_bash` (`find / -iname "*chrome*"` y `which chromium/google-chrome` no devuelven nada) — `device_bash` corre en una VM aislada de Sofi, separada de su Chrome real (que solo es alcanzable vía las herramientas `mcp__claude-in-chrome__*`, que no las puede pilotear Lighthouse CLI). Sin Chrome, Lighthouse no tiene dónde correr. Se descartó esta vía.
2. **`PerformanceObserver` vía la pestaña de Chrome real.** Se intentó capturar LCP/CLS/TBT en vivo inyectando `PerformanceObserver` (con `buffered: true`) en la pestaña controlada por `mcp__claude-in-chrome__*`. No devolvió datos. Causa confirmada: esa pestaña corre en segundo plano (`document.hidden: true`, `document.visibilityState: "hidden"`, `document.hasFocus(): false` — no está visible en la pantalla de Sofi), y Chrome throttlea/suprime las APIs de paint-timing y el registro de tareas largas para documentos en background. Es una limitación real del entorno de automatización, no un bug del sitio.

Ninguna herramienta disponible en este entorno puede generar un puntaje de Lighthouse real. **Sigue necesitando que Sofi corra el panel de Lighthouse de Chrome DevTools a mano** contra `127.0.0.1:4000` en las 6 URLs de la Fase 0, o que se despliegue a producción para usar PageSpeed Insights (4.2). No se inventó ningún número.

### 4.2, 4.3, 4.4 — Bloqueados

Dependen todos de un deploy a producción que no se ha pedido (regla del proyecto: nunca desplegar sin que Sofi lo pida explícitamente). Sin URL pública no hay forma real de correr PageSpeed Insights, Rich Results Test, el validador W3C real, ni de usar Search Console (que además sigue sin acceso, confirmado). Se documentan como pendientes, no se completan con datos inventados — la tabla comparativa de 4.3 queda con solo los valores "antes" que ya tenía.

### 4.5 — Documentación

- Sección "Ejecución" de esta fase: completada (este mismo texto).
- Entrada añadida al índice de `_plans/README.md` (ver commit/edición de esa tabla).
- `_includes/hero-picture.html` ya estaba documentado desde la Fase 1, sin cambios en esta fase.
- No hubo cambios a `canonical` ni `last_modified_at` en esta fase — no aplica actualizar `.claude/docs/frontmatter-variables.md`.

### 4.6 — Verificación final y limpieza (2026-09-17, antes de enviar los cambios)

Con las 5 fases ya ejecutadas, Sofi pidió una pasada final de verificación antes de enviar los cambios, más limpieza de lo que quedara sin usar. Se hizo lo siguiente:

- **Re-corrida de todos los scripts de verificación** (`check_sitemap.py`, `check_hero_variants.py`, `check_all_images.py`, `html-validate`) sobre el estado actual del repo: mismos resultados que al cerrar la Fase 4 (sitemap sin duplicados, 12/12 posts con variantes completas, 0 imágenes rotas reales, 61 problemas de `html-validate` — los mismos 3 tipos ya documentados como no accionables o pendientes de decisión).
- **Un hallazgo nuevo, menor:** `recursos-gratuitos.html` tenía su `canonical` escrito como URL absoluta hardcodeada (`https://agenciamarketingecuador.com/recursos-gratuitos/`), la única página del sitio así — el resto usa ruta relativa (`canonical: /recursos-gratuitos/`), que es la convención documentada en `.claude/docs/frontmatter-variables.md`. En producción esto no cambiaba nada (el filtro `absolute_url` deja intacta una URL ya absoluta), pero en el build local generaba un falso "canonical distinto" contra el dominio de dev del sitemap. Se corrigió a la convención relativa — verificado que el sitemap queda en 0 discrepancias.
- **Limpieza de código muerto, con autorización explícita de Sofi.** Confirmado con `grep` que estos 5 archivos no se incluyen desde ningún layout o página que realmente se renderice, y se borraron: `_includes/blog-post-card.html`, `_includes/blog-category-slider.html` (el primero sí incluía al segundo, pero ninguno de los dos estaba enganchado a una página real — un hallazgo nuevo: antes solo se tenía identificado `blog-post-card.html`), `_includes/posts-categories.html`, `_includes/category-section.html` y `_includes/scripts.html`. Se actualizaron las menciones a estos archivos en `_layouts/default.html` (comentario), `.claude/assets/ejemplos/ejemplos.md` y `.claude/skills/dev-jekyll/SKILL.md` para que no queden apuntando a archivos que ya no existen. Verificado con un build limpio y consola de Chrome sin errores en `/blog/` (la página con más superficie de contacto con lo borrado, por la clase CSS `.blog-post-card` que coincide de nombre pero es independiente del include).

