> Estado: ejecutado (2026-09-17). Fase del plan de Sofi: `archivo/2026-09-16-sofi-plan-seo-tecnico.md`.

# Fase 2 — HTML válido, rastreo e indexación

**Prioridad:** alta
**Depende de:** Fase 0 (para 2.4 y 2.5)
**Nota:** no se tocan `<title>` ni `meta description`.

---

## 2.1 Atributo roto en `<body>` (todas las páginas)

### Evidencia

`_layouts/default.html`, línea del `<body>`:

```liquid
<body data-wa-phone="..." data-wa-message="Hola, quiero información ...{% if _wa_asunto != '' %} ({{ _wa_asunto | escape }}){% endif %}"{% unless page.url == '/' ... %}{{ page.h1 | default: page.title | escape }}{% endunless %}" | strip -%}{%- if _a != "" %} ({{ _a }}){% endif -%}"{% if page.title %} data-wa-context="..."{% endif %}>
```

Después de cerrar `data-wa-message` quedan restos de una versión anterior: se imprime el H1 suelto, el texto `" | strip -%}`, comillas sin pareja, etc. Genera atributos basura en el `<body>` de todas las páginas menos la home. El comentario además menciona "Walter Tours" (copiado de otro proyecto).

### Acciones

- [x] Dejar el `<body>` solo con `data-wa-phone`, `data-wa-message` y `data-wa-context`.
- [x] Borrar la referencia a "Walter Tours" del comentario.
- [ ] Verificar el HTML de salida con el validador W3C (`validator.w3.org/nu`) en home, un post y un servicio. *(No hecho: el validador necesita una URL pública; `127.0.0.1:4000` no es accesible desde `validator.w3.org`. Verificado en cambio por inspección directa del HTML compilado — ver "Ejecución".)*
- [x] Confirmar que `js/lead-whatsapp.js` sigue leyendo bien `data-wa-message` después del cambio. *(El JS lee por nombre de atributo (`dataset.waMessage`, etc.), no por posición; el fix solo quitó texto basura después del valor ya cerrado del atributo, sin tocar los nombres.)*

---

## 2.2 Canonical del post `/blog/cuanto-cuesta-google-ads-ecuador/`

### Evidencia

- Frontmatter: `canonical: "/precios-google-ads-ecuador/"` → `head.html` lo imprime **tal cual, relativo**.
- El post trata "cómo calcular el ROAS" y tiene contenido y FAQ propios (1380 palabras), distinto de la página de precios.
- El post **sí está en `sitemap.xml`**: el bucle de posts no revisa `canonical` ni `noindex`.
- Resultado: señales contradictorias para Google (sitemap dice "indexa esto", canonical dice "indexa la otra").

### Acciones (requiere decisión)

- [ ] **Decidir** con el equipo: ¿el post es duplicado de `/precios-google-ads-ecuador/` (canibalización) o contenido propio? *(Pendiente — Sofi pidió revisarlo ella misma antes de tocar el `canonical`. Ver "Ejecución" para la evidencia que encontré: los títulos y el enfoque son distintos — "Cómo calcular el ROAS" (informativo) vs. "Precios de Google Ads" (comercial) — no parece canibalización, pero la decisión de contenido queda en pausa a propósito.)*
- [x] En `head.html`, pasar `page.canonical` por `absolute_url` para que ningún canonical salga relativo: `{{ page.canonical | absolute_url }}`.
- [x] En `sitemap.xml`, añadir al bucle de posts la misma exclusión que tienen las páginas (`noindex`, `robots contains "noindex"`, `sitemap == false`) y excluir las URLs cuyo `canonical` no sea su propia URL. *(Con este fix, el post con canonical ajeno ya no sale en el sitemap, sea cual sea la decisión de contenido que se tome después.)*

---

## 2.3 `lastmod` falso en el sitemap

### Evidencia

En el bucle de páginas de `sitemap.xml`, cuando no hay `last_modified_at` ni `date` se usa `site.time`, y la home usa siempre `site.time`. Cada build marca **todas** las páginas como modificadas hoy. Google ignora `lastmod` cuando detecta que no es fiable.

### Acciones

- [ ] Añadir `last_modified_at` a mano en el frontmatter de páginas y servicios cuando se editen de verdad. *(Es un hábito de trabajo a futuro, no un cambio de código — no aplica hacerlo "de una vez".)*
- [x] Si una página no tiene fecha, **omitir `<lastmod>`** en vez de poner `site.time`. *(Aplicado a páginas genéricas, servicios y categorías de blog.)*
- [x] Posts: usar `post.last_modified_at | default: post.date`. *(Ya estaba así; se dejó igual.)*
- [x] Limpiar namespaces que no se usan en el `<urlset>` (`video`, `news`, `mobile`, `xhtml`).

---

## 2.4 Enlaces no rastreables y texto de enlace genérico (SEO 92)

### Evidencia

| Archivo | Problema | ¿Vivo en el sitio? |
| --- | --- | --- |
| `_layouts/default.html` | Botón flotante `<a href="#" data-whatsapp-link>` (todas las páginas) | Sí |
| `_includes/footer.html` | `<a href="#" data-whatsapp-link ...>` (todas las páginas) | Sí |
| `_includes/button-whatsapp.html` | `href="#"` | Sí (usado en 8+ páginas de servicios/home) |
| `_includes/cookie-banner.html` | Texto "Más información" | Sí |
| `_includes/posts-categories.html` | "Leer más →" | **No** — ver hallazgo abajo |

### Acciones

- [x] Poner la URL real de WhatsApp en el `href` desde Liquid (`https://wa.me/{{ site.telefono | remove: '+' }}?text=...`), manteniendo `data-whatsapp-link` para que el JS lo siga tomando y le agregue contexto en el clic.
- [x] Cambiar "Más información" → "Leer la política de privacidad".
- [x] "Leer más →": añadir texto oculto con el título del post.

### Hallazgo no previsto: `_includes/posts-categories.html` es código muerto

Ningún layout ni página incluye este archivo (`grep` de `include posts-categories` en todo el repo: cero resultados). El fix de "Leer más" se aplicó igual por prolijidad, pero **no tiene ningún efecto en el sitio en vivo** — el "SEO 92" real de la Fase 0 viene de los botones de WhatsApp con `href="#"`, que sí eran los que se repetían en las 6 URLs auditadas y sí quedaron arreglados.

---

## 2.5 Datos estructurados: microdata duplicando el JSON-LD

### Evidencia

- `_includes/schema.html` ya emite `BlogPosting`, `Service`, `LocalBusiness`, `WebPage`+`BreadcrumbList` en JSON-LD según el layout.
- A la vez, varios layouts declaraban microdata (`itemscope`/`itemtype`/`itemprop`) con los mismos datos, generando entidades duplicadas.

### Acciones

- [x] Validar duplicados leyendo el HTML compilado (ver "Ejecución" — no se pudo usar el Rich Results Test online porque necesita URL pública).
- [x] Elegir JSON-LD como formato único y quitar `itemscope`/`itemtype`/`itemprop` de `_layouts/post.html` (artículo + bio de autor) y `_layouts/servicios.html` (breadcrumb).
- [x] Antes de borrar la microdata del autor en `post.html` (`jobTitle`, `description`, `sameAs`, `url`, datos que **no** estaban en el JSON-LD), se añadieron esos mismos campos al objeto `author` de `schema.html`, tomados de `site.data.authors` — sin inventar nada, mismos datos que ya existían en `_data/authors.yml`.

### Hallazgos adicionales (fuera del alcance original pero relacionados)

- `nosotros.html` tenía su propia microdata `LocalBusiness` (`itemscope itemtype="http://schema.org/LocalBusiness"`) duplicando el `LocalBusiness`/`MarketingAgency` que ya emite `schema.html` para el layout `general`. Se eliminó — era puro `<meta>`, sin contenido visible, y el JSON-LD ya trae más datos (`email`, `openingHours`, `sameAs`, `areaServed`) que la microdata no tenía.
- `_includes/blog-post-card.html` es, en la práctica, un archivo con **4 componentes distintos pegados en uno solo** (`blog-post-card`, `blog-category-slider`, `blog-breadcrumbs`, `blog-related-posts` — cada bloque lleva un comentario `<!-- _includes/nombre.html -->` como si fuera su propio archivo). Los 3 últimos **también existen como archivos independientes** (`_includes/blog-breadcrumbs.html`, `_includes/blog-category-slider.html`, `_includes/blog-related-posts.html`) con contenido ligeramente distinto, y son esos archivos independientes los que sí se usan de verdad (`_layouts/post.html` los incluye). Confirmé con `grep` en todo el repo que **nada incluye `blog-post-card.html` ni `blog-category-slider.html`** — son código muerto, con su propia microdata duplicada que tampoco se toca porque no se renderiza en ninguna página real. No se borró el archivo por precaución (podría ser una plantilla en preparación); queda como nota para que el equipo decida si limpiarlo.
- `autor/julian-franco.html` y `autor/sebastian-rincon.html` sí tienen microdata `Person` — pero **no hay JSON-LD equivalente para esas páginas** (el layout `general` no emite `Person`), así que no es una duplicación: se dejaron intactas.

---

## 2.6 Detalles menores de HTML

- [x] `post.html`: enlaces "Comparte" con `target="_blank"` — se les añadió `rel="noopener noreferrer"`.
- [x] `default.html`: `aria-label="Back to top"` y `title` en inglés → "Volver arriba".
- [x] `head.html`: `<link rel="prefetch">` a `/servicios/` y `/contacto/` ahora se omite en esas mismas páginas.
- [x] `head.html`: `minimal-ui` eliminado del `viewport`.

## Criterio de salida

- HTML sin errores en el validador W3C (home, post, servicio). **No verificado con el validador real** (necesita URL pública); verificado por inspección directa del HTML compilado — sin atributos rotos, sin comillas huérfanas.
- SEO 100 en Lighthouse en páginas indexables. **No remedido** — mismo motivo que en la Fase 1: requiere URL pública o Lighthouse local, no se hizo.
- Rich Results Test sin entidades duplicadas. **No verificado con la herramienta online** (necesita URL pública); verificado por inspección directa del `@graph` JSON-LD y ausencia de `itemscope`/`itemprop` en el HTML compilado de post, servicio y `nosotros`.
- Ninguna URL del sitemap con canonical hacia otra URL. **Cumplido**: el único caso conocido (`cuanto-cuesta-google-ads-ecuador`) ya no aparece en el sitemap.

## Ejecución

**Fecha:** 2026-09-17
**Nota:** igual que en la Fase 1, todo esto se hizo con código fuente y build local (`_site/`), sin Search Console ni herramientas online que necesiten URL pública (W3C Validator, Rich Results Test, PageSpeed Insights). Donde una verificación necesitaba esas herramientas, quedó marcada como pendiente en vez de darla por buena.

### 2.1 — hecho
Se limpió el `<body>` de `_layouts/default.html`: se quitó el bloque de código muerto que imprimía comillas sueltas, el H1 repetido y `" | strip -%}` como texto literal. Verificado en `_site/`: el `<body>` de home, servicios y un post compilan con atributos bien formados (`data-wa-phone`, `data-wa-message`, `data-wa-context`), sin texto extra. Se quitó también la mención a "Walter Tours" del comentario.

### 2.2 — parcial (decisión de contenido en pausa a pedido de Sofi)
Se aplicaron los dos fixes de código que no dependen de la decisión de contenido: `page.canonical` ahora siempre sale absoluto (antes podía salir relativo), y `sitemap.xml` excluye automáticamente cualquier post cuyo `canonical` no sea su propia URL (antes solo lo hacían las páginas, no los posts). Con esto, el post en cuestión ya no aparece en el sitemap aunque su `canonical` no se haya tocado. Encontré evidencia de que el post ("Cómo calcular el ROAS de Google Ads en Ecuador") y la página de precios ("Precios de Google Ads en Ecuador 2026") tienen títulos, H1 y enfoque distintos (uno es una guía de cálculo, el otro es una página comercial de precios) — no parece canibalización — pero Sofi pidió revisarlo ella misma antes de tocar el `canonical` del post, así que se dejó como está.

### 2.3 — hecho
`sitemap.xml`: la home ahora usa el `last_modified_at` real de `index.html` (2026-02-05) en vez de `site.time`. Las páginas genéricas, los servicios y las categorías de blog omiten `<lastmod>` cuando no hay una fecha real (antes usaban `site.time`, marcando todo como "modificado hoy" en cada build). Se comprobó que de 21 páginas raíz solo `index.html` tiene `date`/`last_modified_at` en frontmatter, y de los 7 servicios ninguno — así que la mayoría de `<url>` del sitemap ahora simplemente no lleva `<lastmod>`, que es más honesto que una fecha inventada. Namespaces `video`, `news`, `mobile` y `xhtml` (no usados en ningún `<url>`) se quitaron del `<urlset>`. Verificado: el sitemap compilado es XML válido (68 → 67 URLs tras el fix de 2.2), con 67 `<url>` bien formadas.

### 2.4 — hecho (con hallazgo de alcance)
Los 3 botones de WhatsApp que sí se renderizan en el sitio (botón flotante en todas las páginas, ícono del footer, y el CTA de `button-whatsapp.html` usado en home/servicios/testimonios) pasaron de `href="#"` a una URL real `https://wa.me/593995171362?text=...`, manteniendo el atributo `data-whatsapp-link` para que `lead-whatsapp.js` los siga reescribiendo con contexto al hacer clic. El texto "Más información" del banner de cookies cambió a "Leer la política de privacidad". Se encontró que `_includes/posts-categories.html` (el archivo que el plan señalaba para el fix de "Leer más") **no se incluye en ninguna página del sitio** — es código muerto —, así que aunque se corrigió por prolijidad, no cambia nada en producción.

### 2.5 — hecho (con hallazgos adicionales)
Se quitó la microdata `itemscope`/`itemtype`/`itemprop` de `_layouts/post.html` (artículo completo y bio de autor) y `_layouts/servicios.html` (breadcrumb), porque `_includes/schema.html` ya emite esos mismos datos en JSON-LD. Antes de borrar los campos del autor que solo existían en microdata (`jobTitle`, `description`, `sameAs`, `url`), se agregaron al JSON-LD (`schema.html`), tomados de `_data/authors.yml` — los mismos datos, sin inventar nada nuevo. Se verificó que el JSON-LD resultante es JSON válido en dos posts distintos (autores diferentes) y que ya no queda ningún `itemscope`/`itemprop` en esas páginas.

Además se encontraron y corrigieron dos cosas fuera del alcance original pero relacionadas: `nosotros.html` tenía su propio `LocalBusiness` en microdata, duplicando el que ya emite `schema.html` para el layout `general` — se quitó. Y se descubrió que `_includes/blog-post-card.html` es código muerto (4 componentes de blog pegados en un solo archivo, nunca incluido por ninguna página real — los componentes que sí se usan viven en archivos separados con contenido distinto) — no se tocó su microdata porque no tiene ningún efecto en producción, pero queda anotado para que el equipo decida si limpiarlo.

### 2.6 — hecho
Enlaces "Comparte" (LinkedIn, WhatsApp) en `post.html` ahora llevan `rel="noopener noreferrer"`. El botón de scroll-to-top pasó su `aria-label`/`title` de inglés a español ("Volver arriba"). Los `<link rel="prefetch">` a `/servicios/` y `/contacto/` ahora se omiten cuando la página actual ya es esa misma página. Se quitó `minimal-ui` del `<meta name="viewport">` (sin soporte en ningún navegador actual).

### Resumen de archivos tocados en esta fase

- `_layouts/default.html` — fix del `<body>` roto, `aria-label`/`title` en español.
- `_layouts/post.html` — microdata quitada, `rel="noopener noreferrer"` en enlaces de compartir.
- `_layouts/servicios.html` — microdata del breadcrumb quitada.
- `_includes/schema.html` — JSON-LD del autor enriquecido (`jobTitle`, `description`, `url`, `sameAs`).
- `_includes/head.html` — canonical absoluto, prefetch acotado, `minimal-ui` quitado.
- `_includes/footer.html`, `_includes/button-whatsapp.html` — WhatsApp con URL real.
- `_includes/cookie-banner.html` — texto de enlace descriptivo.
- `_includes/posts-categories.html` — fix aplicado (archivo sin uso real, ver hallazgo).
- `nosotros.html` — microdata `LocalBusiness` duplicada eliminada.
- `sitemap.xml` — `lastmod` honesto, namespaces limpios, exclusión de posts con canonical ajeno o noindex.

### Pendiente para cerrar la Fase 2

1. **Decisión de contenido** sobre el post "Cómo calcular el ROAS de Google Ads en Ecuador" (Sofi lo va a revisar con Julian).
2. Verificación real con W3C Validator y Rich Results Test — necesita el sitio desplegado (URL pública), igual que la re-medición de CLS/LCP de la Fase 1. Mismo bloqueo: falta decisión sobre el deploy.
3. `_includes/blog-post-card.html` (código muerto, 4 componentes duplicados) — decidir si se limpia o se deja.
4. Hábito a futuro: poner `last_modified_at` en frontmatter al editar páginas/servicios de verdad, para que el sitemap tenga fechas reales en vez de omitir `<lastmod>`.
