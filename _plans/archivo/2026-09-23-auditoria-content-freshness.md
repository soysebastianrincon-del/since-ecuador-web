> Estado: ejecutado (2026-09-23)

# Auditoría de Content Freshness — since-ecuador

**Fecha:** 2026-09-23
**Estado:** diagnóstico completo con datos reales + plan de corrección decidido, listo para ejecutar.
**Alcance:** sitio completo — 91 páginas renderizadas en `_site`, 36 posts de blog, 8 páginas de servicio, 8 landings de ciudad/sector, páginas corporativas y legales.

## Contexto

Sofi pidió una auditoría de Content Freshness completa: fechas de publicación, enlazado interno, esquema estructurado y brecha de FAQ frente a búsquedas reales, con datos reales de Search Console. Una primera versión de este documento (2026-09-22, guardada en el proyecto de Claude) se entregó como diagnóstico con preguntas abiertas. Sofi pidió una segunda versión: sin preguntas, con las decisiones ya tomadas, en formato de auditoría/plan de ejecución, siguiendo la convención de esta carpeta (`_plans/README.md`), y con una instrucción explícita: **los precios que ya están publicados no se tocan, no se inventan y no se comparan** — donde no hay precio publicado, se deja así.

## Fuentes de datos reales

- Google Search Console, propiedad `https://agenciamarketingecuador.com/`, cuenta con acceso `siteFullUser` (conectada vía Composio) — **16 meses: 2025-05-25 a 2026-09-19** (retención máxima de GSC). Totales: 801 clics, 121.705 impresiones, CTR 0.66%, posición promedio 11.6.
- HTML real renderizado en `_site/` (recién regenerado por el servidor Jekyll local — mismo contenido que `http://127.0.0.1:4000/`), parseado con BeautifulSoup para enlazado interno y schema JSON-LD.
- Front matter real de los 68 archivos fuente (`_posts/`, `_servicios/`, páginas raíz).
- Documentación interna: `CLAUDE.md`, `.claude/docs/plan-enlazado-interno.md`, `.claude/docs/frontmatter-variables.md`, `.claude/assets/referencias/estilo-redaccion.md`.
- Trabajo previo relevante ya documentado en esta carpeta: `_plans/archivo/2026-08-31-plan-optimizacion-onpage-ctr.md` (ya resolvió una canibalización puntual entre `/servicios/posicionamiento-web-seo/` y `/blog/cuanto-cuesta-seo-ecuador/` para la query "cuanto cuesta el seo", reformulando la pregunta del FAQ de la página de servicio) y `_plans/archivo/2026-08-31-auditoria-seo-tecnico.md` / `_plans/archivo/2026-09-17-informe-ejecutivo-seo-tecnico-fases-0-4.md` (SEO técnico ya corregido: CWV, HTML, schema duplicado, sitemap, JS). Este documento no repite ni contradice ese trabajo — lo continúa donde el freshness de contenido queda fuera de su alcance.

---

## Hallazgo 1 — 21 de 36 posts (58%) sin schema FAQPage, y son exactamente los más viejos

**Evidencia:** se extrajo y parseó cada bloque `application/ld+json` de las 91 páginas. Cero errores de sintaxis en todo el sitio (`_includes/schema.html` genera JSON-LD válido de forma consistente — nada que arreglar ahí). El corte es limpio por fecha: **todo post publicado desde el 29 de junio de 2026 en adelante tiene `FAQPage`; todo post publicado entre el 8 de octubre de 2025 y el 4 de abril de 2026 no lo tiene.** Es un cambio de proceso adoptado a mitad de 2026 que nunca se aplicó de forma retroactiva al backlog.

Las 8 páginas de servicio y las 8 landings de ciudad/sector sí tienen `FAQPage` al 100% (vía el campo `faq:` del front matter, que `_includes/schema.html` ya toma automáticamente — mecanismo que funciona bien y no requiere ningún cambio).

**Los 21 posts, en orden de publicación (el más viejo primero):**

1. `_posts/2025-10-08-agencia-marketing-digital-guayaquil-ecuador.md`
2. `_posts/2026-02-02-marketing-b2b-empresas.md`
3. `_posts/2026-02-05-optimizacion-roi-campanas-ads.md`
4. `_posts/2026-02-08-estrategias-marketing-digital.md`
5. `_posts/2026-02-11-como-vender-por-redes-sociales.md`
6. `_posts/2026-02-14-manejo-profesional-redes-sociales.md`
7. `_posts/2026-02-17-publicidad-linkedin-ads-b2b.md`
8. `_posts/2026-02-19-como-elegir-agencia-marketing.md`
9. `_posts/2026-02-22-tipos-influencers-para-tu-marca.md`
10. `_posts/2026-02-25-posicionamiento-seo-para-negocios.md`
11. `_posts/2026-03-02-caso-exito-distribucion-industrial.md`
12. `_posts/2026-03-06-sistema-generacion-prospectos-empresas.md`
13. `_posts/2026-03-10-guia-marketing-industrial.md`
14. `_posts/2026-03-14-estrategia-ventas-whatsapp.md`
15. `_posts/2026-03-18-marketing-b2b-distribuidoras-importadoras-ecuador.md`
16. `_posts/2026-03-18-video-corporativo-ecuador.md`
17. `_posts/2026-03-21-cuanto-cuesta-video-corporativo-ecuador.md`
18. `_posts/2026-03-25-marketing-restaurantes-ecuador.md`
19. `_posts/2026-03-28-redes-sociales-hoteles-ecuador.md`
20. `_posts/2026-04-01-captacion-pacientes-redes-sociales-ecuador.md`
21. `_posts/2026-04-04-marketing-digital-consultorios-ecuador.md`

### Qué se va a hacer

Se agrega el bloque `faq:` (2 a 4 preguntas) al front matter de cada uno de los 21 posts, con el mismo mecanismo que ya usan servicios y landings — no hay que tocar `_includes/schema.html` ni ninguna plantilla, solo front matter.

**Regla de contenido de cada pregunta (obligatoria, sin excepciones):** la respuesta se redacta con lo que el post ya dice — no se inventa ningún dato, cifra o precio nuevo. Si el post no menciona un precio, la respuesta tampoco lo menciona.

**Fuente de cada pregunta:** se prioriza la query real de Search Console para esa URL específica (16 meses, filtrada por patrón de pregunta). Donde existe volumen real, esta es la pregunta que se usa (reformulada de forma natural, no copiada literal de la query):

| Post | Pregunta real verificada en GSC (16 meses) | Impresiones |
| --- | --- | --- |
| `como-elegir-agencia-marketing` | "¿Cómo elegir una agencia de marketing digital en Ecuador?" | 76 + 28 (variante con ubicación) |
| `tipos-influencers-para-tu-marca` | "¿Cuánto gana / cobra un influencer en Ecuador?" | 40 + 6 |
| `estrategia-ventas-whatsapp` | "¿Cómo vender por WhatsApp en B2B?" | 13 + 10 |
| `cuanto-cuesta-video-corporativo-ecuador` | "¿Cuánto cuesta un video corporativo / publicitario?" (usar el precio ya publicado en el post, sin cambiarlo) | 3 + 3 + 1 |
| `agencia-marketing-digital-guayaquil-ecuador` | "¿Cómo elegir una agencia de marketing en Guayaquil?" | 8 |
| `captacion-pacientes-redes-sociales-ecuador` | "¿Cómo captar más pacientes con redes sociales?" | 2 |
| `marketing-b2b-empresas` | "¿Por qué fracasan las campañas de LinkedIn Ads B2B?" | 1 |

Los 14 posts restantes (`optimizacion-roi-campanas-ads`, `estrategias-marketing-digital`, `manejo-profesional-redes-sociales`, `publicidad-linkedin-ads-b2b`, `posicionamiento-seo-para-negocios`, `caso-exito-distribucion-industrial`, `sistema-generacion-prospectos-empresas`, `guia-marketing-industrial`, `marketing-b2b-distribuidoras-importadoras-ecuador`, `video-corporativo-ecuador`, `marketing-restaurantes-ecuador`, `redes-sociales-hoteles-ecuador`, `marketing-digital-consultorios-ecuador`) no tienen volumen de búsqueda tipo pregunta registrado para su URL específica en los 16 meses de datos disponibles — se verificó, no es que no se haya buscado. Para estos, la pregunta del FAQ se redacta a partir de la pregunta más obvia que responde el propio H2 principal del post (ya escrito y ya publicado), no de una keyword inventada. Esto se hace post por post al momento de editar, no en bloque, para que cada pregunta encaje con lo que ese post específico ya desarrolla.

---

## Hallazgo 2 — Los mismos posts llevan entre 185 y 349 días sin ninguna señal de actualización

**Evidencia:** front matter de los 36 posts. `last_modified_at` ausente en 15 de los 21 posts del Hallazgo 1 (los otros 6 recibieron una pasada de refresh el 2026-05-28 — `como-elegir-agencia-marketing`, `tipos-influencers-para-tu-marca`, `marketing-restaurantes-ecuador`, y 3 más — que no incluyó agregar FAQ). Varios citan años que ya no son el contexto actual del artículo:

| Post | Antigüedad | Años citados en el cuerpo |
| --- | --- | --- |
| `agencia-marketing-digital-guayaquil-ecuador` | 349 días | 2020, 2021, 2025 |
| `estrategias-marketing-digital` | 226 días | 2023 |
| `manejo-profesional-redes-sociales` | 220 días | 2020 |
| `publicidad-linkedin-ads-b2b` | 217 días | 2020, 2022 |

`index.html` (home) cita el año 2018; `_servicios/creacion-paginas-web.html` cita 2021.

### Qué se va a hacer

Esto se ejecuta en la misma pasada que el Hallazgo 1 (mismos 21 archivos), como una sola edición por post — no dos pasadas separadas:

1. Se revisa el cuerpo del post buscando específicamente los años/datos citados como desactualizados (tabla de arriba) y cualquier otra referencia temporal ("este año", "en 2025", etc.). Donde el dato ya no aplica, se actualiza al contexto de 2026 **sin inventar una cifra nueva** — si el dato original era una estadística de mercado sin fuente verificable en el propio repo, se reformula la frase para que no dependa de un año específico, en vez de reemplazar un número por otro no verificado.
2. Se agrega `faq:` (Hallazgo 1).
3. Solo entonces se agrega `last_modified_at` con la fecha real en que se hace esa edición — nunca antes, y nunca en un post que no haya recibido el paso 1 y 2 de verdad. Esto no es una fecha cosmética: es la fecha real de una revisión real.
4. `index.html` y `_servicios/creacion-paginas-web.html`: se revisa puntualmente la mención a 2018/2021 y se corrige o se quita si ya no aporta.

**Orden de ejecución** (por antigüedad, el más urgente primero): `agencia-marketing-digital-guayaquil-ecuador` (349 días) → `marketing-b2b-empresas` → `optimizacion-roi-campanas-ads` → `estrategias-marketing-digital` → `como-vender-por-redes-sociales` → `manejo-profesional-redes-sociales` → `publicidad-linkedin-ads-b2b` → `posicionamiento-seo-para-negocios` → `caso-exito-distribucion-industrial` → `sistema-generacion-prospectos-empresas` → `guia-marketing-industrial` → `estrategia-ventas-whatsapp` → `marketing-b2b-distribuidoras-importadoras-ecuador` → `video-corporativo-ecuador` → `cuanto-cuesta-video-corporativo-ecuador` → los 6 que solo necesitan FAQ (`como-elegir-agencia-marketing`, `tipos-influencers-para-tu-marca`, `marketing-restaurantes-ecuador`, `redes-sociales-hoteles-ecuador`, `captacion-pacientes-redes-sociales-ecuador`, `marketing-digital-consultorios-ecuador`).

---

## Hallazgo 3 — Landings de ciudad y `/nosotros/` casi aisladas del enlazado de contenido

**Evidencia:** se separó, para las 91 páginas, el conteo de enlaces entrantes **de contenido** (excluyendo `<header>`, `<nav>`, `<footer>` — así se ve si una página está conectada por el contenido real, no solo por el menú) del conteo total.

| Página | Enlaces de contenido entrantes | Único origen |
| --- | --- | --- |
| `/marketing-digital-ambato/` | 1 | `/servicios/agente-ia-ventas/` |
| `/marketing-digital-loja/` | 1 | `/servicios/agente-ia-ventas/` |
| `/marketing-digital-manta/` | 1 | `/servicios/agente-ia-ventas/` |
| `/nosotros/` | 1 | `/404.html` |
| `/blog/agencia-marketing-digital-guayaquil-ecuador/` | 2 | `/blog/` y su categoría |
| `/testimonios-de-clientes/` | 2 | `/` y `/gracias/` |

`.claude/docs/plan-enlazado-interno.md` ya establece que cada landing de ciudad debe recibir "2-3 enlaces a posts con keyword local" — no se está cumpliendo para Ambato, Loja y Manta.

Nota metodológica que corrige la versión anterior de este documento: se verificó que el campo `related_services` del front matter **no genera ningún enlace automáticamente** (confirmado en `_plans/archivo/2026-08-31-plan-optimizacion-onpage-ctr.md` contra `_includes/` y `_layouts/` reales) — los 36 posts sí tienen al menos un enlace real a un servicio en el cuerpo, pero porque se escribió a mano en cada uno, no por ese campo. Vale saberlo para no asumir que declarar `related_services` en un post nuevo lo va a enlazar solo a nada.

### Qué se va a hacer

1. Al editar los 3 posts del Hallazgo 1/2 que mencionan ciudades específicas del interior (si el contenido de `agencia-marketing-digital-guayaquil-ecuador` u otro post con mención geográfica aplica), agregar un enlace contextual real a la landing correspondiente donde el texto ya hable de esa ciudad — no forzado.
2. Se agrega un enlace de contenido real hacia `/marketing-digital-ambato/`, `/marketing-digital-loja/` y `/marketing-digital-manta/` desde al menos un post o servicio temáticamente relacionado (ej. desde `_servicios/marketing-b2b.html`, que ya cubre manufactura/agroindustria — sector natural de Ambato) — anchor text descriptivo, no genérico, siguiendo `plan-enlazado-interno.md`.
3. Se agrega un enlace de contenido hacia `/nosotros/` desde `index.html` o desde un post que hable de la agencia/equipo (hoy solo la enlaza `/404.html`, que no cuenta como señal real).
4. Se agrega un enlace de contenido hacia `/blog/agencia-marketing-digital-guayaquil-ecuador/` desde `/blog/como-elegir-agencia-marketing/` (tema más cercano) durante la edición del Hallazgo 1/2 de ese último.

---

## Hallazgo 4 — `/servicios/creacion-audiovisual/` no es una página real, es un redirect, y tiene tráfico esperando contenido

**Evidencia:** `CLAUDE.md` lista "Creación Audiovisual" como uno de los 7 servicios core del sitio, con URL propia. Pero `/servicios/creacion-audiovisual/` resuelve al stub `_redirects/creacion-audiovisual.html` (`layout: redirections`, `redireccion: /servicios/administracion-redes-sociales/`) — título real de esa URL: *"Redirigiendo a Since Marketing Ecuador"*, sin H1, sin schema, sin contenido. Aun así, Search Console registra **36 clics y 1.693 impresiones en 16 meses, posición 9.2** — hay gente buscando y llegando a una página que solo la rebota a otro servicio.

### Qué se va a hacer

Se construye la página real del servicio, con la misma plantilla `layout: servicios` que usan los otros 8 servicios (mismo front matter, mismo mecanismo de `faq:`, mismo schema `Service` automático vía `_includes/schema.html`), y se retira el redirect de la colección `_redirects`. El contenido (texto, propuesta de valor, FAQ) se redacta siguiendo `estilo-redaccion.md`. Consistente con la instrucción de Sofi sobre precios: **si el servicio no tiene un precio definido todavía, la página no lleva precio** — no se inventa un rango ni se estima uno a partir de servicios similares. Al publicar la página real, se agrega el enlazado correspondiente desde servicios complementarios (`administracion-redes-sociales`, `branding` — ya definido en `plan-enlazado-interno.md` como servicios que deben enlazar hacia `creacion-audiovisual`) y desde `/blog/video-corporativo-ecuador/` y `/blog/cuanto-cuesta-video-corporativo-ecuador/`, que hoy hablan del tema pero no enlazan al servicio.

---

## Hallazgo 5 — Un solo post está capturando ~20 preguntas de precio que pertenecen a posts específicos ya existentes

**Evidencia:** se filtraron las 1.469 queries de 16 meses por patrón de pregunta: 281 queries reales. `/blog/cuanto-cuesta-marketing-digital-ecuador/` (el post más genérico de precios) rankea en posiciones 1-9 para docenas de variantes de "cuánto cuesta X", incluyendo preguntas que le corresponden a posts específicos que **ya existen y ya tienen su propio precio publicado**: `cuanto-cuesta-seo-ecuador`, `cuanto-cuesta-google-ads-ecuador`, `cuanto-cuesta-branding-ecuador`, `cuanto-cuesta-video-corporativo-ecuador`, `cuanto-cuesta-manejo-redes-sociales-ecuador`, `cuanto-cuesta-pagina-web-ecuador`. En varios casos el post correcto sí gana la query (ej. "cuanto cuesta el seo" → `cuanto-cuesta-seo-ecuador`, posición 1.9), pero en otros el genérico se queda con la query que le correspondía al específico (ej. "cuanto cuesta un manual de marca", 10 impresiones, la responde `/servicios/branding/` en vez de `/blog/cuanto-cuesta-branding-ecuador/`).

Esto es continuación directa del trabajo ya hecho el 2026-08-31 (`_plans/archivo/2026-08-31-plan-optimizacion-onpage-ctr.md`), que resolvió el mismo tipo de problema para una sola query ("cuanto cuesta el seo" entre el servicio de SEO y su post de precio). Este hallazgo es más amplio: afecta a 6 posts de precio distintos frente a un solo post genérico.

**Aclaración explícita, siguiendo la instrucción de Sofi:** este hallazgo y su solución **no tocan ningún precio**. No se compara qué precio es mejor, no se inventa ninguna cifra nueva, y donde un servicio no tiene precio publicado, se deja sin precio. Es un problema de a qué URL debe ir cada intención de búsqueda — título, H1 y primer párrafo — usando en cada caso el precio que esa página ya tiene publicado, tal cual está hoy.

### Qué se va a hacer

Para cada uno de los 6 posts de precio específicos, se refuerza el título, H1 y primer párrafo con la pregunta literal correspondiente (ej. `cuanto-cuesta-branding-ecuador` gana explícitamente "¿Cuánto cuesta un manual de marca en Ecuador?"), y `/blog/cuanto-cuesta-marketing-digital-ecuador/` se ajusta para que, en la sección correspondiente a cada servicio, enlace de forma explícita al post específico de precio en vez de intentar responder la pregunta específica por sí mismo — mantiene su rol de resumen general y deriva el detalle de precio al post dedicado. Esto es edición de enlazado y encabezados, no de cifras.

---

## Hallazgo 6 — Anomalía sin explicación aún: `/contacto/` con 50.007 impresiones y 0 clics

**Evidencia:** en 16 meses, `/contacto/` (155 líneas, sin `application/ld+json` fuera de lo esperado, sin script raro detectado en el archivo fuente) acumula 50.007 impresiones — un orden de magnitud por encima de cualquier otra página del sitio — con 0 clics, en posición 6.0.

### Qué se va a hacer

Se corre una Inspección de URL en Search Console sobre `/contacto/` y se pide el desglose de queries específicas que generan esas impresiones (`SEARCH_ANALYTICS_QUERY` filtrado por `page equals /contacto/`, dimensión `query`) antes de tocar la página — sin ese desglose no hay forma de saber si el título/description necesitan cambio o si es un patrón de Search Console ajeno al contenido. Se documenta el resultado como continuación de este hallazgo en la próxima entrada de bitácora.

---

## Hallazgo 7 — Duplicados de URL indexados en paralelo con la versión correcta

**Evidencia:** Search Console todavía muestra impresiones en variantes de URL viejas al mismo tiempo que la versión correcta, incluso donde ya existe un redirect:

| URL correcta | Variante vieja con datos en paralelo |
| --- | --- |
| `/blog/mejores-agencias-marketing-digital-ecuador/` (753 impr., pos. 65.2) | sin `/` final (1 impr., pos. 1.0) |
| `/blog/optimizacion-roi-campanas-ads/` (204 impr.) | `/blog/optimizar-roi-campaigns-ads/` — typo en inglés, con redirect ya creado (28 impr., pos. 6.1) |
| `/blog/cuanto-cuesta-marketing-digital-ecuador/` | `/blog/cuanto-cuesta-marketing-ecuador/` (1 impr.) |
| `/blog/tipos-influencers-para-tu-marca/` | `/blog/tipos-influencers-para-marca/` (1 impr.) |
| `/marketing-digital-loja/`, `/precios-google-ads-ecuador/`, `/nosotros/` | mismas URLs sin `/` final |

### Qué se va a hacer

No requiere cambio de código (los redirects ya existen y son correctos). Se reenvía el sitemap desde Search Console y se monitorea en la próxima revisión (60 días) si Google termina de consolidar la señal hacia la URL correcta — se documenta como pendiente de monitoreo, no de acción inmediata.

---

## Hallazgo 8 — Dos URLs con impresiones reales que no existen en el repo

**Evidencia:** `/instrucciones-rebuild/` (25 impresiones, posición 6.6) y `/plans/seo-plan/` (11 impresiones, posición 5.5) no existen hoy ni en el código fuente ni en `_site` — se confirmó con búsqueda exhaustiva en el repositorio.

### Qué se va a hacer

Se confirma con una Inspección de URL en Search Console qué está devolviendo cada una en producción ahora mismo. Si devuelven 404 real, se dejan así (Google las va a sacar del índice solas con el tiempo); si devuelven algo distinto a 404, se investiga con prioridad porque significaría que hay una ruta viva que no debería existir.

---

## Lo que ya está bien y no se toca

- 0 errores de sintaxis JSON-LD en las 91 páginas.
- 100% de páginas de servicio y landings de ciudad tienen `FAQPage`.
- 100% de los 36 posts enlazan a al menos un servicio real en el cuerpo.
- `robots.txt` ya permite explícitamente GPTBot, Google-Extended, CCBot, anthropic-ai, Claude-Web y OAI-SearchBot.
- Los redirects de contenido viejo (posts de scaffold de Jekyll, URLs con typos) ya existen como colección `_redirects` — la limpieza histórica se hizo bien.
- **Todos los precios publicados en el sitio, en cualquier página o post, se mantienen exactamente como están.** Ningún hallazgo de este documento implica cambiar, inventar o comparar un precio.

---

## Orden de ejecución

1. **Hallazgo 1 + 2 combinados**, post por post, en el orden de antigüedad de la tabla del Hallazgo 2 (21 posts: revisión de contenido desactualizado + `faq:` + `last_modified_at` real).
2. **Hallazgo 3** — enlaces de contenido a Ambato/Loja/Manta/`nosotros`, aprovechando las mismas ediciones del paso 1 donde aplique.
3. **Hallazgo 4** — página real de `creacion-audiovisual/` + actualización de enlazado desde servicios complementarios.
4. **Hallazgo 5** — refuerzo de título/H1/primer párrafo en los 6 posts de precio + ajuste del post genérico para que derive en vez de competir.
5. **Hallazgo 6 y 8** — inspección de URL en Search Console (diagnóstico, no requiere tocar código todavía).
6. **Hallazgo 7** — reenvío de sitemap y monitoreo a 60 días.

## Cómo se mide el resultado

Volver a consultar Search Console (mismas 21 URLs del Hallazgo 1/2, y los 6 posts de precio del Hallazgo 5) a los 30 y 60 días de publicado cada cambio: CTR en las queries tipo pregunta que hoy tienen 0 clics pese a buena posición, y si cada post de precio específico recupera la query que le correspondía frente al genérico. Verificar también en Rich Results Test que el nuevo `FAQPage` de los 21 posts se reconoce sin errores.


---

## Ejecución (2026-09-23)

Todos los hallazgos (1 a 8) se ejecutaron en el orden decidido. Nada de esto está commiteado ni desplegado todavía — los cambios quedan en el working tree local de Sofi, pendientes de que ella los revise y los envíe. Regla dura respetada en las 8 acciones: **ningún precio publicado fue tocado, comparado ni inventado** (verificado con `git diff` al cierre: la única línea con precio que aparece como removida es un reemplazo 1:1 de una respuesta de FAQ que conserva exactamente los mismos $200/$500/$850, solo se le agregó una frase al final).

### Hallazgo 1+2 — FAQ schema + fechas (21 posts)
Se agregó `faq:` en front matter (2-4 preguntas por post, siempre condensando contenido que el propio post ya publicaba, priorizando la query real de GSC de la tabla del plan cuando existía para esa URL) a los 21 posts listados, generando automáticamente `FAQPage` en el JSON-LD vía `_includes/schema.html`. Verificado en vivo contra el servidor local que el schema se genera sin errores de parseo.
**Corrección al plan:** de los 6 posts que el plan asumía ya tenían `last_modified_at` de mayo 2026, solo 3 lo tenían. Los otros 3 (`redes-sociales-hoteles-ecuador`, `captacion-pacientes-redes-sociales-ecuador`, `marketing-digital-consultorios-ecuador`) no tenían ninguno; como recibieron una edición real de contenido, se les agregó `last_modified_at: 2026-09-23`, siguiendo el propio criterio del Hallazgo 2 ("solo se agrega si hubo edición real").
Adicionalmente, en 4 posts se reformularon referencias a años fijos ("en 2023...", "atrapada en 2020...") para que no dependan de un año concreto, sin inventar cifras de reemplazo; y se actualizó "2025"→"2026" en el post de Guayaquil (etiqueta temporal, no un dato).

### Hallazgo 3 — Enlaces internos a Ambato/Loja/Manta/nosotros
Completo: se agregaron enlaces de contenido real (frases ya existentes en el texto que mencionaban la ciudad sin link) en `_posts/2026-02-11-como-vender-por-redes-sociales.md` (Ambato), `_posts/2026-08-06-cuanto-cuesta-manejo-redes-sociales-ecuador.md` (Loja) y `_posts/2026-03-25-marketing-restaurantes-ecuador.md` (Manta), y un enlace nuevo a `/nosotros/` en `index.html`. Bonus del plan: enlace desde `como-elegir-agencia-marketing.md` hacia el post de Guayaquil.

### Hallazgo 4 — Página real de `/servicios/creacion-audiovisual/`
Se creó `_servicios/creacion-audiovisual.html` (patrón moderno de `agente-ia-ventas.html`: `faq:` en front matter, sin tabla de precio fija — enlaza al post de precios reales en su lugar) y se borró el redirect obsoleto `_redirects/creacion-audiovisual.html` que ocupaba el mismo permalink. Se enlazó desde `administracion-redes-sociales.html` y `branding.html` ("Recursos relacionados"), y se actualizaron los CTA de cierre y el `related_services:` de los 2 posts de video corporativo para apuntar a la página nueva en vez de a `administracion-redes-sociales`. Verificado en vivo: título/H1/JSON-LD (`Service` + `FAQPage`, 4 preguntas) correctos, sin tags de Liquid sin renderizar, los 4 enlaces nuevos resuelven bien.

### Hallazgo 5 — Canibalización de queries de precio
Antes de editar se consultó GSC real (582 filas, 16 meses, páginas que contienen "cuanto-cuesta"). Esto corrigió dos supuestos del plan:
- `cuanto-cuesta-google-ads-ecuador.md` no es un post de precio — es un artículo de ROAS que ya canoniza y enlaza hacia la página de precios real, `precios-google-ads-ecuador.html`, la cual ya tenía título/H1/FAQ óptimos (sin cambios).
- De los 6 "posts de precio", solo **branding** mostró canibalización real confirmada con datos (la query real "cuanto cuesta un manual de marca", 3 impresiones, la respondía `/servicios/branding/` en vez del post dedicado — el mismo ejemplo que citaba el plan). SEO ya gana su query (posición 1.9), página web y video no mostraron canibalización real, y el post de manejo de redes sociales (muy nuevo) tiene 0 impresiones en GSC — sin dato real con qué reforzar su título.

Acciones: nueva pregunta FAQ literal "¿Cuánto cuesta un manual de marca en Ecuador?" en `cuanto-cuesta-branding-ecuador.md` (precio $850 ya publicado, sin cifra nueva); FAQ de `_servicios/branding.html` reformulada (mismo patrón ya usado el 31-ago para SEO) con mención explícita al post dedicado; y se agregó el enlace "Para el desglose completo... revisa [precios de Google Ads]" al final de la sección 2 del post genérico `cuanto-cuesta-marketing-digital-ecuador.md` — la única de las 5 secciones que no tenía ese enlace explícito como las otras 4. Verificado en vivo sin errores de schema.

### Hallazgo 6 y 8 — Inspección de URLs en Search Console
Diagnóstico puro, sin cambios de código:
- **`/contacto/`:** confirmado con datos reales — 52.513 impresiones/0 clics/posición 6.0, pero solo ~76 de esas impresiones son atribuibles a queries o países identificables (números de teléfono/RUC ecuatorianos + "contacto", texto de spam, 9 países distintos con 1-2 impresiones cada uno). Es un patrón de cola larga de queries casi únicas, no una falla de título/meta — indexación confirmada sana (PASS, Rich Results PASS). No se tocó nada.
- **`/plans/seo-plan/`:** confirmado 404 real (NOT_FOUND). Se deja así, tal como preveía el plan.
- **`/instrucciones-rebuild/`:** la Inspección de URL muestra fetch exitoso en el último crawl (12-may-2026, hace 4+ meses) y la referencia venía de `sitemap.xml` — pero el archivo NO existe en el repo actual ni el `sitemap.xml` actual lo menciona. Lectura más probable: el crawl refleja una versión de producción anterior a que se quitara el archivo del repo. Como los cambios de esta sesión aún no están desplegados, esto queda **pendiente de que Sofi confirme directamente en producción tras el deploy**.

### Hallazgo 7 — Sitemap y monitoreo
Se confirmó el estado previo (`GOOGLE_SEARCH_CONSOLE_LIST_SITEMAPS`: último envío 20-feb-2026, 64 URLs web + 26 imágenes, contador "indexadas" en 0 — contador que se comprobó no confiable, ya que la Inspección de URL de `/contacto/` sí muestra indexación real) y se reenvió el sitemap con éxito (`GOOGLE_SEARCH_CONSOLE_SUBMIT_SITEMAP`).

### Pendientes
- Revisar y desplegar los cambios (decisión de Sofi — no se hizo ningún commit).
- Confirmar en producción, tras el deploy, el estado real de `/instrucciones-rebuild/`.
- Medición a 30 y 60 días en Search Console: CTR de las queries tipo pregunta de los 21 posts, si branding recupera la query "manual de marca", y si las variantes de URL viejas del Hallazgo 7 van perdiendo impresiones frente a las correctas.
- Correr Rich Results Test formalmente sobre los 21 posts (se verificó el JSON-LD en vivo contra el servidor local con JS, pero no con la herramienta oficial de Google).
