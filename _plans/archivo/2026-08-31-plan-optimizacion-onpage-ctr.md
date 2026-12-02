> Estado: ejecutado (2026-08-31)

# Plan de optimización on-page — 3 páginas con datos reales de GSC

**Estado:** ejecutado 2026-08-31 (ver sección "Ejecución" al final). Continúa el punto 5 de `_plans/archivo/2026-08-31-auditoria-seo-tecnico.md`.
**Fuente de datos:** Google Search Console, 2026-08-01 a 2026-08-28, a nivel de página y de query.

## Resumen ejecutivo

Ninguna de las 3 páginas tiene un problema de "title poco atractivo" simple. Cada una tiene un diagnóstico distinto:

| Página | Problema real | Tipo de fix |
| --- | --- | --- |
| Home (`/`) | Compite por el término más disputado del nicho ("agencia de marketing digital") en posición ~36 — nadie llega ahí con un title mejor | Contenido + enlazado, no title |
| `/servicios/posicionamiento-web-seo/` | Mezcla de una oportunidad real cerca de página 1 y una consulta en posición 5 con 0 clics | Fix específico y acotado |
| `/blog/mejores-agencias-marketing-digital-ecuador/` | **Cero enlaces internos** apuntan a este post desde cualquier otra página del sitio | Enlazado interno, no title |

---

## 1. Home (`/`)

**Archivo:** `index.html`
**Métrica actual:** 2333 impresiones/28d, 6 clics, CTR 0.26%, posición promedio 34.

### Diagnóstico con datos de query

| Query | Impresiones | Posición | Nota |
| --- | --- | --- | --- |
| agencia de marketing digital | 269 | 36.3 | término ancla, sin modificador geográfico, el más competido del nicho |
| agencia de marketing | 230 | 37.4 | igual de competido |
| agencia de publicidad | 170 | 51.3 | término más genérico aún, mal encaje semántico |
| agencia de marketing digital en quito | 11 | 57.4 | debería resolverla `/marketing-digital-quito/`, no el home |

**CTR 0.26% en posición 34 no es una anomalía** — la curva de CTR esperado más allá de posición 20-25 ronda 0.5-1%. Reescribir el title no mueve una página de posición 36 a página 1. El problema no es que el snippet sea poco atractivo; es que el home no tiene autoridad/contenido suficiente para competir por el término más disputado del nicho sin modificador.

### Acciones recomendadas

1. **No pelear el término ancla puro.** Dejar que el home apunte a "agencia de marketing digital en Ecuador" (con el modificador geográfico, ya está en el H1) en vez de competir literalmente por "agencia de marketing digital" a secas — imposible de ganar contra sitios de LATAM con muchísima más autoridad.
2. **Ampliar contenido.** El home tiene ~950 palabras de texto real — corto para el término más competido del sitio. Agregar una sección con profundidad real (metodología, resultados con cifras, cobertura por país) en vez de solo bullets cortos.
3. **Enlazar hacia las páginas que sí ganan.** El home debería enlazar explícitamente a las landings de ciudad y servicios que ya rankean razonablemente (Cuenca, Quito) y al post `/blog/cuanto-cuesta-marketing-digital-ecuador/` (que sí está en posición ~4.7 con tráfico real) — para repartir autoridad hacia lo que funciona en vez de intentar que el home cargue con todo.
4. **Meta description**: la actual (150+ caracteres, se corta en el crawl) ya menciona precio y beneficio — mantenerla, solo verificar que no pase de 155 caracteres exactos.
5. **Expectativa realista:** este cambio no va a mover la posición de 36 a top 10 en 60 días. El KPI correcto acá es CTR estable + posición mejorando gradualmente (36 → 25-28), no un salto a página 1.

---

## 2. `/servicios/posicionamiento-web-seo/`

**Archivo:** `_servicios/posicionamiento-web-seo.html`
**Métrica actual:** 1423 impresiones/28d, 0 clics, posición promedio 41.7 (promedio engañoso — hay dos grupos muy distintos).

### Diagnóstico con datos de query

| Query | Impresiones | Posición | Nota |
| --- | --- | --- | --- |
| **agencia seo de marketing en quito** | 45 | **17.3** | la más cercana a página 1 — oportunidad real |
| cuanto cuesta el seo | 20 | **5.35** | ya en página 1, **0 clics** — falla de CTR real, no de ranking |
| agencia seo en ecuador | 58 | 32.6 | — |
| agencia seo quito | 53 | 29.2 | — |
| asesor seo | 91 | 75.2 | mismatch de intención (busca consultor freelance, no agencia) — no perseguir |

### Acciones recomendadas

1. **Explotar "agencia seo de marketing en quito" (posición 17.3):** agregar un H2/sección corta específica sobre SEO para empresas en Quito dentro de esta página (la página ya tiene secciones por sector — agregar una geográfica), y verificar que `/marketing-digital-quito/` enlace de vuelta a este servicio con anchor text que incluya "SEO".
2. **Investigar la query "cuanto cuesta el seo" (posición 5, 0 clics):** revisar si hay canibalización con `/blog/cuanto-cuesta-seo-ecuador/` — ambas páginas podrían estar compitiendo por la misma intención de búsqueda. Antes de tocar el title, confirmar en GSC cuál de las dos URLs es la que Google prefiere mostrar de forma consistente, y reforzar esa con un H2 que use la frase literal "¿Cuánto cuesta el SEO en Ecuador?" (ya existe como primera pregunta del FAQ — verificar que el FAQ rich snippet se esté generando en el Rich Results Test).
3. **No optimizar para "asesor seo"** (91 impresiones, posición 75): es un mismatch de intención (Google prueba la página para una búsqueda de consultor individual, no de agencia) — construir contenido para esa keyword competiría con el posicionamiento de marca de la página. Ignorar.
4. Title actual ("Agencia SEO en Ecuador | Planes desde $375/mes | Since") ya es específico y con precio — no reescribir a ciegas, solo intervenir después de confirmar el punto 2.

---

## 3. `/blog/mejores-agencias-marketing-digital-ecuador/`

**Archivo:** `_posts/2026-07-10-mejores-agencias-marketing-digital-ecuador.md`
**Métrica actual:** 475 impresiones/28d, 0 clics, posición promedio 66.8 — **todas** las queries entre posición 59 y 84, sin excepción.

### Diagnóstico

Cuando *todas* las queries de una página están uniformemente mal (no hay ninguna cerca de página 1), no es un problema de title/meta — es un problema de autoridad/enlazado. Se confirmó:

- **Cero páginas del sitio enlazan a este post.** Ni el home, ni `/blog/como-elegir-agencia-marketing/` (el post más relacionado en tema), ni `/casos-exito/`, ni ninguna página de servicio. El post existe pero está aislado — no recibe nada de link equity interno.
- El contenido en sí está bien: ~900 palabras reales, tabla comparativa, 5 criterios, FAQ con 4 preguntas, enlaces salientes a 4 páginas del sitio. No es thin content.
- Es un post de 7 semanas (publicado 2026-07-10) en la categoría de contenido más competida (listicles de "mejores agencias" son el tipo de post que más sitios escriben) — necesita tiempo además del enlazado.

### Acciones recomendadas (en orden de impacto)

1. **Enlazar desde el home** — sección de contenido/blog destacado, o un CTA contextual cerca de la sección de resultados/casos de éxito.
2. **Enlazar desde `/blog/como-elegir-agencia-marketing/`** — es el post más temáticamente cercano y ya tiene tráfico real (posiciones 3-24 en varias queries); un enlace ahí pasa autoridad real, no solo un link más.
3. **Enlazar desde `/casos-exito/` y desde el footer de las páginas de servicio** vía el mecanismo de `related_services`/`related_categories` que ya existe en el front matter — confirmar que el widget de "posts relacionados" en las páginas de servicio efectivamente está mostrando este post (tiene `related_services: [administracion-redes-sociales, posicionamiento-web-seo, campanas-ads-y-embudos-de-venta]` en el front matter).
4. **No tocar el title todavía.** Google ya está reescribiendo el title declarado en el SERP (señal de que no lo considera el mejor match, pero no necesariamente un error) — revisar esto en una segunda pasada, después de que el enlazado tenga 3-4 semanas para surtir efecto. Cambiar el title ahora sin resolver primero el enlazado sería intervenir la variable equivocada.

---

## Orden de ejecución sugerido

1. `mejores-agencias-marketing-digital-ecuador` — agregar los 3 enlaces internos (más barato, mayor impacto potencial, no toca ninguna página crítica de conversión).
2. `posicionamiento-web-seo` — sección/H2 de Quito + enlace bidireccional con `/marketing-digital-quito/`.
3. Home — ampliar contenido y reordenar enlaces salientes (el cambio más grande, dejarlo para el final).
4. Investigar la posible canibalización de "cuanto cuesta el seo" antes de tocar esa página — esto puede cambiar la recomendación del punto 2.

## Cómo medir

Volver a consultar GSC (`SEARCH_ANALYTICS_QUERY` por página, mismo rango de 28 días) a los 30 y 60 días de aplicar cada cambio. Éxito = posición mejorando en las queries específicas listadas arriba, no solo CTR — para el home y el post de "mejores agencias", el CTR no puede mejorar mientras la posición siga en el rango 30-80.

---

## Ejecución (2026-08-31)

### 1. Enlazado interno hacia `mejores-agencias-marketing-digital-ecuador`
Se agregaron **7 enlaces desde 6 páginas** (más de los 3 mínimos del plan original, para cubrir exactamente los `related_services` que el propio post ya declaraba en su front matter):

- `index.html` — enlace contextual en la nueva sección "Cómo trabajamos"
- `_posts/2026-02-19-como-elegir-agencia-marketing.md` — enlace contextual en la conclusión + entrada en la lista de "related-links" (2 enlaces)
- `casos-exito.html` — enlace contextual en el CTA final
- `_servicios/administracion-redes-sociales.html`, `_servicios/campanas-ads-y-embudos-de-venta.html`, `_servicios/posicionamiento-web-seo.html` — tarjeta nueva en "Recursos relacionados"

**Hallazgo durante la ejecución:** los campos de front matter `related_services:`/`related_categories:` que casi todos los posts declaran **no alimentan ningún widget automático** — se verificó contra `_includes/` y `_layouts/`. El único lugar donde existe una variable llamada `related_services` es en `_layouts/servicios.html`, pero es una variable Liquid local (`site.servicios | sample: 3`) sin relación con el campo de front matter del mismo nombre. Las secciones "Recursos relacionados sobre X" en las páginas de servicio son HTML curado a mano, no generado dinámicamente. Esto significa que **declarar `related_services` en un post no lo enlaza a ningún lado por sí solo** — hay que agregar el enlace manualmente donde corresponda, como se hizo acá. Vale la pena revisar si conviene automatizar esto en algún momento (ver propuesta de skill al final de `_plans/archivo/2026-08-31-auditoria-seo-tecnico.md`).

### 2. `/servicios/posicionamiento-web-seo/` — sección Quito + canibalización
- **Corrección al diagnóstico original:** la sección "SEO para empresas en Quito y Guayaquil" con enlace a `/marketing-digital-quito/` **ya existía**, igual que el enlace de vuelta desde esa landing hacia el servicio de SEO — el plan asumía un hueco que no era tal. Se corrigió el anchor text en ambas direcciones ("Ver marketing en Quito" → "Ver agencia SEO en Quito"; "✨ Ver servicio" → "✨ Ver servicio de SEO en Quito") para mayor especificidad semántica.
- **Canibalización confirmada con datos:** se consultó GSC filtrando por la query exacta "cuanto cuesta el seo" — `/blog/cuanto-cuesta-seo-ecuador/` rankea en posición 1.14 (7 impresiones) y `/servicios/posicionamiento-web-seo/` en posición 5.35 (20 impresiones) para la misma búsqueda. Dos páginas del mismo sitio compitiendo por la misma query. Se reformuló la pregunta del FAQ de la página de servicio ("¿Cuánto cuesta el SEO en Ecuador?" → "¿Qué incluyen los planes de SEO de Since y desde cuánto arrancan?") y se agregó una mención explícita apuntando al post dedicado de precios dentro de la misma respuesta. La sección H2 de precios/planes (`#precios-seo-ecuador`) se dejó intacta — es contenido de conversión legítimo (tarjetas de planes con precios reales), no un duplicado del artículo educativo.

### 3. Home — contenido ampliado
Se agregó una sección nueva "Cómo trabajamos" (2 párrafos + 1 enlace) entre la sección de marca y la de resultados. El home pasó de ~950 a ~1120 palabras de texto real visible. Se mantuvo el ritmo de párrafos cortos del resto de la página en vez de convertirla en un bloque largo de prosa, siguiendo `estilo-redaccion.md`.

### Verificación
Build local (`bundle exec jekyll build`) sin errores tras cada cambio. Se confirmaron por conteo de ocurrencias en el HTML compilado los 7 enlaces hacia el post de "mejores agencias" y los enlaces bidireccionales SEO↔Quito.

### Pendiente de esta ejecución
Nada de esto está desplegado (ver punto 1 de "Pendiente" en `_plans/archivo/2026-08-31-auditoria-seo-tecnico.md`). Medir resultados en GSC a partir de 30 días **después** del deploy, no desde hoy.
