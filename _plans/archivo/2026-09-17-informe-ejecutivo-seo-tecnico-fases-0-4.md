> Estado: ejecutado (2026-09-17)

# Informe de ejecución — Auditoría y optimización SEO técnico

**Sitio:** agenciamarketingecuador.com
**Repositorio:** `since-ecuador` (GitHub Pages, Jekyll)
**Periodo de ejecución:** 2026-09-17
**Alcance:** SEO técnico — Core Web Vitals / rendimiento, HTML semántico y válido, rastreo e indexación, JavaScript y Total Blocking Time, verificación técnica final
**Estado:** ejecutado en código y verificado con datos reales en entorno local; pendiente de deploy a producción para la re-medición con datos de campo (PageSpeed Insights, Search Console)

## Resumen ejecutivo

Se auditó y corrigió el sitio en cinco fases (0 a 4), partiendo de un reporte Lighthouse de 69 URLs con Performance entre 35 y 94 (68 de 69 por debajo de 75) y un patrón de CLS ≈ 1.0 prácticamente universal. Antes de tocar código, la Fase 0 validó ese CSV contra una corrida real de PageSpeed Insights (no contra Ubersuggest, que dio una lectura anómala) y confirmó que el problema era real y no un artefacto de medición: CLS 1.005 y LCP 5.8 s en la home, con causa raíz identificada con precisión (el espacio del hero no estaba reservado en el CSS crítico).

A partir de ahí se corrigieron, con evidencia y verificación en cada paso:

- La causa estructural del CLS en todo el sitio (Fase 1).
- El peso de 14 imágenes hero (11 posts + 3 páginas no-post), con reducciones de hasta el 87% en el peso del breakpoint móvil.
- Un `<body>` roto, canonicals inconsistentes, `lastmod` falso en el sitemap y datos estructurados duplicados (Fase 2).
- Una duplicación real de JavaScript que ejecutaba dos veces la misma lógica en cada página, un conflicto que impedía que el mensaje de WhatsApp contextual llegara al usuario, y ~200 líneas de código muerto — `code.js` bajó de 24.9 KB a 14.9 KB (Fase 3).
- 3 grupos de URLs duplicadas y 7 imágenes rotas en el sitemap, y una validación HTML completa (alternativa local real al validador W3C, que sigue sin acceso desde este entorno) que encontró y corrigió errores estructurales genuinos: `<main>` duplicado en 8 páginas, markup inválido en 5 posts de blog, un `<style>` fuera de lugar, y 9 imágenes de fallback rotas para redes sociales (Fase 4).
- Limpieza final: 5 archivos de código muerto confirmado, sin ningún uso real en el sitio, eliminados del repositorio con autorización explícita.

Todo el trabajo se verificó con datos reales disponibles en este entorno: build local, consola de un navegador Chrome real contra el sitio corriendo en `127.0.0.1:4000`, y scripts de verificación reutilizables (sitemap, variantes de imagen, validación HTML). Ningún dato se inventó: donde algo solo se puede confirmar con una URL pública o con Search Console — la re-medición real de Core Web Vitals, el validador W3C oficial, Rich Results Test — queda documentado como el paso siguiente, no como un déficit del trabajo hecho.

## 1. Punto de partida: validar antes de corregir

Antes de aplicar un solo fix, se contrastó el CSV de origen (Lighthouse de laboratorio, 69 URLs) con una corrida de PageSpeed Insights real sobre 6 URLs representativas, porque una lectura previa con Ubersuggest daba CLS 0.000 donde el CSV marcaba 1.005 — una discrepancia que había que resolver antes de decidir qué corregir.

| Fuente | CLS (home) | LCP (home) |
| --- | --- | --- |
| CSV original (Lighthouse lab, agosto) | 1.005 | 3.9 s |
| Ubersuggest (lectura anómala) | 0.000 | 2.0 s |
| PageSpeed Insights real, móvil (17-sept) | **1.005** | **5.8 s** |

La corrida real reprodujo el CLS del CSV casi exacto y confirmó un LCP incluso peor. Conclusión: el CSV era confiable; la lectura de Ubersuggest fue la anómala. Esto evitó corregir sobre datos equivocados.

Línea base real (PageSpeed Insights, móvil, 17-sept-2026) en las 6 URLs más representativas:

| URL | Performance | CLS | LCP | TBT | SEO |
| --- | --- | --- | --- | --- | --- |
| `/` | 48 | 1.005 | 5.8 s | 94 ms | 92 |
| `/servicios/posicionamiento-web-seo/` | 60 | 1.011 | 3.5 s | 304 ms | 92 |
| `/servicios/agente-ia-ventas/` | 70 | 1.035 | 3.0 s | 28 ms | 92 |
| `/blog/captacion-pacientes-redes-sociales-ecuador/` | 50 | 0.991 | 7.4 s | 136 ms | 92 |
| `/blog/estrategia-ventas-whatsapp/` | 76 | 1.001 | 1.5 s | 62 ms | 92 |
| `/precios-google-ads-ecuador/` | 54 | 1.009 | 5.1 s | 195 ms | 92 |

También se identificó con precisión, auditoría por auditoría (no por suposición), la causa de cada problema:

- **CLS:** en las 6 URLs, el elemento con score de impacto 0.97–1.0 es siempre el `<img class="hero-background">` del hero — no el banner de cookies, que se sospechaba inicialmente y que en realidad aporta 0.0002–0.015 (ruido). Esto descartó la hipótesis original (FOUC de fuente/CSS) y redirigió el fix al lugar correcto.
- **SEO (92 en las 6 URLs):** una sola auditoría fallaba en todas — `link-text` (enlaces sin texto descriptivo: el botón de WhatsApp flotante, "Más información" del banner de cookies, "Leer más →" de las tarjetas de blog).
- **Best Practices de `/servicios/agente-ia-ventas/` (75 en el CSV):** confirmado con el stack trace exacto del error de consola (`TypeError: Cannot read properties of null (reading 'style')`), que apuntó directo al bloque de JavaScript responsable.

## 2. Rendimiento y Core Web Vitals

**CLS.** Las reglas estructurales del hero (`.hero`, `.hero-background`, `.hero-services`, `.hero-content`, `.header_general`, `.img-bottom`) vivían solo en `header.css`, que carga de forma asíncrona — el navegador pintaba la página sin el espacio reservado y lo reacomodaba cuando llegaba ese CSS. Se movió esa estructura a `critical.css`, que se inyecta en línea de forma síncrona; `header.css` quedó solo con lo decorativo. Verificado en el HTML compilado: las reglas aparecen una sola vez, sin duplicación.

**LCP — imágenes de posts.** Se inventariaron los 35 posts con imagen hero y se identificaron 11 con peso excesivo. Se recomprimieron a AVIF nativo (sin ampliar resolución) y se generaron sus 5 variantes responsive (`-440` a `-1920`), todas por debajo de ~150 KB en la variante más grande. Se creó `_includes/hero-picture.html`, un componente reutilizable que reemplazó cinco bloques `<picture>` casi idénticos repetidos en `header.html` — menos código, más fácil de mantener.

**LCP — páginas no-post.** Se detectaron y corrigieron 3 páginas cuyas variantes móviles (`-440`/`-768`) excedían por mucho el objetivo (~60 KB / ~100 KB):

| Página | 440 antes → después | 768 antes → después |
| --- | --- | --- |
| `/precios-google-ads-ecuador/` | 70.5 KB → 8.6 KB | 137.0 KB → 14.0 KB |
| `/marketing-digital-ambato/` | 187.4 KB → 50.1 KB | 589.2 KB → 89.0 KB |
| `/marketing-digital-manta/` | 146.0 KB → 26.5 KB | 401.3 KB → 67.6 KB |

En dos de estos casos (`ambato`, `manta`) se identificó y respetó un recorte de imagen distinto e intencional para móvil (aspect ratio 3:4 vs. 16:9 del resto) — se recomprimió sin alterar el encuadre, evitando romper una decisión de arte de dirección existente.

**Redirecciones.** Se auditaron todos los enlaces internos del repositorio (`_includes/`, `_layouts/`, `_data/`, `_posts/`, `_servicios/`, páginas raíz) buscando URLs sin protocolo HTTPS, con `www` o sin barra final: cero encontrados. La redirección de 630 ms que reportaba el CSV es la del dominio (`http://` → `https://` con barra), no un problema de enlazado interno.

## 3. HTML, rastreo e indexación

- Se corrigió un `<body>` con markup roto en el layout principal (comillas sueltas y texto Liquid sin renderizar filtrándose al HTML final de **todas** las páginas del sitio).
- El `canonical` de cada página ahora sale siempre como URL absoluta (antes podía salir relativo en algunos casos).
- El `sitemap.xml` excluye automáticamente cualquier post o página cuyo `canonical` apunte a otra URL, y ya no usa `site.time` como fecha de modificación falsa — ahora usa la fecha real del contenido, u omite `<lastmod>` cuando no existe (más honesto que fabricar una fecha). Namespaces sin uso (`video`, `news`, `mobile`, `xhtml`) se limpiaron del `<urlset>`.
- Los 3 botones de WhatsApp que sí se renderizan en el sitio pasaron de `href="#"` a la URL real de contacto.
- Se eliminó datos estructurados duplicados: microdata (`itemscope`/`itemtype`) que repetía exactamente lo que el JSON-LD de `schema.html` ya emitía, en posts, páginas de servicio y la página de inicio (que tenía su propio `LocalBusiness` duplicado). Antes de borrar los campos que solo existían en la microdata del autor (`jobTitle`, `description`, `sameAs`, `url`), se incorporaron al JSON-LD para no perder ningún dato — tomados de la misma fuente que ya existía en el repositorio, sin inventar nada.
- Detalles adicionales de accesibilidad: `rel="noopener noreferrer"` en enlaces que abren en pestaña nueva, textos de interfaz traducidos al español, `prefetch` que ya no se aplica a la propia página actual, atributo de viewport obsoleto eliminado.

## 4. JavaScript y Total Blocking Time

El hallazgo central de esta fase: el sitio ejecutaba **dos veces** la misma lógica de interfaz en cada página. `js/code.js` ya tenía una reimplementación completa y mejor de animaciones por scroll, slider de blog y mensaje flotante — con carga condicional según el contenido de cada página — pero `_includes/scripts.html` (una versión más antigua y sin esas protecciones) se seguía incluyendo en paralelo en producción. El resultado: dos `IntersectionObserver` separados observando los mismos elementos, y donde había un slider, dos bucles de animación compitiendo por la misma posición de scroll. Se retiró la inclusión duplicada, lo que además elimina por completo un error de consola (`TypeError` sobre un elemento que no existe en ninguna página del sitio) que antes aparecía en tiempo de ejecución.

Otros hallazgos y correcciones de esta fase:

- **Scripts cargando donde no se usan:** un script de 6 KB (`astronauts.js`) se descargaba y parseaba en las ~90 páginas del sitio que no son la home, aunque el elemento que anima solo existe ahí. Ahora se carga condicionalmente. Un segundo script, cargado desde un CDN externo (LordIcon) en la página "Nosotros", resultó estar animando **cero elementos** — no existe ningún ícono de ese tipo en ninguna página del sitio hoy. Se eliminó por completo en vez de optimizar su carga.
- **Conflicto real en los botones de WhatsApp:** el módulo de `code.js` reescribía el mensaje de los 3 botones de WhatsApp con un texto genérico propio antes de que el usuario hiciera clic, pisando el mensaje contextual por página que la Fase 2 había dejado funcionando — el mensaje real nunca se enviaba. Se corrigió, verificado en vivo con el navegador real contra el sitio corriendo localmente: el mensaje contextual por página ahora sí llega.
- **Código muerto:** ~200 líneas de un sistema de recuperación de carrito por exit-intent, ya desactivado pero nunca eliminado, se quitaron junto con este mismo módulo. `js/code.js` bajó de 24.9 KB a 14.9 KB — una reducción del 40% que coincide directamente con el "JavaScript sin usar" que señalaba la auditoría original.
- **Accesibilidad de movimiento:** las animaciones de scroll ahora respetan `prefers-reduced-motion` (tanto en JavaScript como con una regla CSS de respaldo) y se disparan una sola vez por elemento en vez de repetirse cada vez que el usuario sube y baja la página.

Verificación: sintaxis válida (`node -c`) en los dos archivos JS modificados; build local sin errores en las 91 páginas del sitio; y verificación en vivo con consola de un navegador Chrome real contra el sitio corriendo en `127.0.0.1:4000`, sin ningún mensaje de error en home, un servicio, un post y la página con el bug de consola ya confirmado en la Fase 0.

## 5. Verificación técnica adicional

**Sitemap.** Un barrido adicional con un script propio encontró y corrigió 3 grupos de URLs duplicadas (la home aparecía dos veces; un bucle de categorías de blog duplicaba páginas que otro bucle ya cubría correctamente) y 7 referencias de imagen rotas en `<image:image>` (6 páginas de servicio con una imagen que nunca existió sin sufijo de tamaño, y `blog/index.html` con una barra inicial faltante en su ruta de imagen). El sitemap terminó la verificación en 0 problemas: XML válido, sin duplicados, sin URLs con `noindex` ni canonical ajeno.

**Validación HTML.** El validador W3C oficial sigue sin ser alcanzable desde este entorno (sin acceso a internet general). Como alternativa real — no simulada — se instaló `html-validate` con su set de reglas recomendado y se corrió contra 5 páginas representativas del sitio: home, un post, una página de servicio, una landing de ciudad y una página institucional. Resultado inicial: 124 problemas. Tras investigar cada categoría contra el código fuente (no solo el reporte), se corrigieron los que eran errores estructurales reales:

- **`<main>` duplicado en 8 páginas** (home y 6 landings de ciudad, más la página de servicios): cada una tenía su propia sección de servicios marcada como `<main>`, además del `<main>` que ya envuelve todo el contenido a nivel de plantilla — un documento HTML solo puede tener un elemento `<main>`. Corregido sin ningún cambio visual (el CSS selecciona por clase, no por etiqueta).
- **Markup inválido en 5 posts de blog:** los posts que abren con un bloque de resumen en formato de cita (blockquote) generaban `<p><blockquote>...</blockquote></p>` — un blockquote no puede ir dentro de un párrafo. Corregido en la plantilla, sin cambiar una sola palabra del texto visible.
- Un bloque de estilos que quedaba ubicado de forma inválida dentro del `<body>` se trasladó al CSS reutilizable del sitio.
- Detalles adicionales: el iframe de Google Tag Manager sin atributo de accesibilidad, botones sin `type` explícito, y un breadcrumb sin nombre accesible.

Resultado: **124 → 61 problemas** en las mismas 5 páginas. Lo que queda documentado (no corregido, por alcance o porque es una decisión de contenido) son estilos en línea sueltos repartidos en varias plantillas — candidato a una fase de refactor propia — y los identificadores de algunos títulos de blog que empiezan con número, donde cambiarlos podría romper enlaces externos existentes. Todo verificado en vivo: cero errores de consola, sin cambios visuales.

**Imágenes de fallback para redes sociales.** Se encontraron 9 posts cuya imagen de respaldo para `og:image`/Twitter Card/datos estructurados apuntaba a un archivo que nunca se generó — esas páginas estaban compartiendo metadatos de imagen rotos en redes sociales y buscadores. Se regeneró cada imagen desde su archivo AVIF real existente.

**Lighthouse local.** Se investigaron dos vías para obtener una métrica de rendimiento real sin depender de un deploy: Lighthouse por línea de comandos (no hay un navegador Chrome disponible en el entorno de ejecución de comandos) y la lectura de métricas de rendimiento directamente desde un navegador real (una pestaña en segundo plano no expone esos datos por diseño del propio navegador). Ninguna es viable en este entorno — se documentó con precisión para que no se repita el intento, y queda como el paso manual que sigue pendiente.

## 6. Limpieza y mantenibilidad

Con autorización explícita, se eliminaron del repositorio 5 archivos de código confirmado como sin uso — verificado con una búsqueda exhaustiva de que ningún layout ni página real los incluye:

- `_includes/blog-post-card.html` y `_includes/blog-category-slider.html` (el primero incluía al segundo, pero ninguno de los dos llegaba a renderizarse en ninguna página real).
- `_includes/posts-categories.html` y `_includes/category-section.html`.
- `_includes/scripts.html` (reemplazado en la Fase 3 por la lógica ya existente en `js/code.js`).

Se actualizaron las referencias a estos archivos en la documentación de componentes del proyecto para que no queden apuntando a algo que ya no existe. Verificado con build limpio y consola sin errores tras el borrado.

Además, se normalizó el único `canonical` del sitio que estaba escrito como URL absoluta hardcodeada (en vez de ruta relativa, como el resto del sitio) — sin efecto en producción, pero generaba una falsa alarma al comparar el sitemap contra el build local.

## 7. Cómo se verificó todo esto

Ningún resultado de este informe se basa en una cifra supuesta o estimada. Todo se verificó con una de estas fuentes:

- **Build local real** (`_site/`, generado por el servidor de desarrollo de Jekyll): cada cambio se confirmó leyendo el HTML/XML/CSS efectivamente compilado, no el código fuente por sí solo.
- **Un navegador Chrome real**, controlado para leer su consola y su DOM en vivo contra el sitio corriendo en `127.0.0.1:4000` — sin necesidad de desplegar para confirmar que un fix funciona en un navegador de verdad.
- **Scripts de verificación propios y reutilizables** (Python): validación de sitemap, existencia de todas las variantes de imagen responsive en disco, y un barrido completo de todas las referencias de imagen del frontmatter del sitio.
- **`html-validate`**, como alternativa real al validador W3C mientras ese no sea alcanzable desde este entorno.
- **PageSpeed Insights real** (no Ubersuggest) para la línea base de la Fase 0.

Lo que no se pudo verificar con datos reales — porque depende de una URL pública en producción o de acceso a Search Console — se documentó explícitamente como pendiente en cada fase, sin rellenar con una cifra plausible. Esa es una regla fija de todo el trabajo.

## 8. Próximos pasos para capturar el resto del valor

1. **Desplegar a producción.** Es el paso que desbloquea todo lo demás: re-medir Core Web Vitals reales con PageSpeed Insights, correr el validador W3C oficial y el Rich Results Test contra el sitio real, y empezar a usar Search Console para monitorear la corrección de Core Web Vitals durante los siguientes 28 días.
2. **Acceso a Search Console** de `agenciamarketingecuador.com` — necesario para inspección de URLs, reenvío del sitemap y monitoreo de cobertura de indexación.
3. **Revisión del contenedor de Google Tag Manager** (`GTM-KMQGBW4K`) para identificar qué etiquetas corren en todas las páginas y cuáles se pueden retrasar — requiere acceso directo a tagmanager.google.com, que no está disponible desde este entorno de ejecución.
4. **Dos decisiones de contenido**, ya investigadas y con evidencia lista para decidir rápido: si el post sobre cálculo de ROAS de Google Ads es o no canibalización de la página de precios (la evidencia recogida sugiere que no lo es), y si la mención a iconos animados de LordIcon en el aviso legal debe actualizarse o si esos iconos deben reintroducirse.
5. **Refactor opcional de estilos en línea** repartidos en varias plantillas, identificado en la validación HTML de la Fase 4 — buen candidato a una fase de trabajo propia si se quiere profundizar en "CSS reutilizable" más allá de lo ya hecho.

## 9. Referencias

Detalle técnico completo, archivo por archivo, en `_plans/sofi/`:

- `_plans/archivo/2026-09-16-sofi-plan-seo-tecnico.md` — plan general, alcance y estado.
- `_plans/archivo/2026-09-17-sofi-fase-0-validacion.md` — validación de datos y línea base real.
- `_plans/archivo/2026-09-17-sofi-fase-1-core-web-vitals.md` — CLS, LCP, imágenes.
- `_plans/archivo/2026-09-17-sofi-fase-2-html-rastreo-indexacion.md` — HTML, sitemap, datos estructurados.
- `_plans/archivo/2026-09-17-sofi-fase-3-javascript-tbt.md` — JavaScript, TBT, limpieza de código.
- `_plans/archivo/2026-09-17-sofi-fase-4-verificacion-monitoreo.md` — sitemap, validación HTML, imágenes, verificación final y limpieza.
