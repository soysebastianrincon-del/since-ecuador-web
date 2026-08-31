# Variables de front matter — Since Marketing Ecuador

Referencia de las variables que usan `_includes/head.html`, `_includes/schema.html` y los layouts del sitio.

---

## 1. Variables universales (todos los layouts)

| Variable | Uso | Obligatorio | Notas |
| --- | --- | --- | --- |
| **layout** | Define el layout Jekyll | Sí | Ver sección 2 |
| **title** | `<title>`, og:title, schema name | Sí | Sin HTML. 50-60 chars para CTR. |
| **description** | meta description, og:description | Sí | 150-155 chars, única, con CTA. |
| **h1** | Encabezado principal de la página | Recomendado | Puede diferir del title |
| **hero** | Imagen principal avif. og:image fallback | Recomendado | `/img/nombre.avif` |
| **jpg** | Imagen OG (prioridad sobre hero) | Recomendado | `/img/nombre-1440.jpg` — 1200×630 px |
| **alt** | alt text de hero + og:image:alt | Recomendado | Descriptivo, sin "imagen de..." |
| **excerpt** | Subtítulo debajo del H1 en header | No | Layouts general y servicios |
| **sitemap** | Configuración del sitemap.xml | No | `{changefreq: monthly, priority: 0.8}` |
| **canonical** | URL canónica sin dominio | No | Solo si difiere de la URL de Jekyll |
| **noindex** | Excluye de indexación | No | `true` en páginas de prueba |

---

## 2. Layouts disponibles

| Layout | Tipo de página | Hero | Excerpt |
| --- | --- | --- | --- |
| **post** | Artículos del blog | Sí | Sí |
| **servicios** | Páginas de servicio | Sí | Sí |
| **general** | Landings de ciudad | Sí | Sí |
| **default** | Páginas corporativas | Opcional | Opcional |
| **legal** | Política de privacidad, términos | No | No |
| **categoria** | Índice de categoría de blog | No | No |
| **redirections** | Redirecciones 301 | No | No |
| **compress** | Compresión HTML (interno) | — | — |

---

## 3. Variables exclusivas de posts (`layout: post`)

| Variable | Uso | Obligatorio |
| --- | --- | --- |
| **category** | Categoría del post (una sola) | Sí |
| **author** | Nombre del autor | Sí — default: Sebastián Rincón |
| **date** | Fecha de publicación | Sí — `YYYY-MM-DD HH:MM:SS -0500` |
| **last_modified_at** | Fecha de última actualización | No — schema dateModified |
| **tags** | Array de etiquetas | Recomendado — `[tag1, tag2]` |
| **related_services** | Slugs de servicios relacionados | Recomendado |
| **related_categories** | Categorías relacionadas | No |
| **jpg** | Imagen OG y schema image (prioridad) | Recomendado |
| **seo_title** | Title alternativo solo para SEO | No — rara vez necesario |

Categorías válidas:

| Slug | Nombre visible | Color |
| --- | --- | --- |
| `estrategias-marketing` | Estrategias de Marketing Digital | #ddb308 |
| `casos-estudio` | Casos de Éxito | #2563eb |

**Schema generado:** `BlogPosting` automático via `_includes/schema.html` (no requiere include manual — agregarlo duplicaría el schema)

---

## 4. Variables exclusivas de servicios (`layout: servicios`)

| Variable | Uso | Obligatorio |
| --- | --- | --- |
| **excerpt** | Subtítulo del servicio en header | Sí |
| **testimonios** | Array de testimonios con imagen | No |
| **faq** | Array pregunta/respuesta para schema FAQ | No |

Estructura de `faq`:

```yaml
faq:
  - pregunta: "¿Cuánto cuesta el servicio?"
    respuesta: "Los planes parten desde $200/mes..."
  - pregunta: "¿En cuánto tiempo se ven resultados?"
    respuesta: "Entre 60 y 90 días para los primeros movimientos..."
```

**Schema generado:** `Organization` + `WebSite` via `_includes/schema.html`

---

## 5. Variables exclusivas de landings de ciudad (`layout: general`)

| Variable | Uso | Obligatorio |
| --- | --- | --- |
| **ciudad** | Nombre de la ciudad | No |
| **excerpt** | Frase de apoyo en el header | Recomendado |

**No agregar `canonical` en landings de ciudad:** el permalink de Jekyll para estas páginas ya termina en `/`, y el fallback automático de `_includes/head.html` genera esa misma URL como canonical. Un `canonical: /marketing-digital-quito` manual (sin `/` final) apunta a una URL que 301-redirige a sí misma — bug real que se corrigió en agosto 2026 quitando el override en las 10 páginas que lo tenían. Ver `_plans/2026-08-31-auditoria-seo-tecnico.md`.

---

## 6. Schema includes disponibles

`_includes/schema.html` se carga automáticamente desde `head.html` en **todas** las páginas y genera el JSON-LD correcto según `page.layout` (`BlogPosting` para posts, `Service` para servicios, `LocalBusiness`/`MarketingAgency` para general, `FAQPage` si existe `page.faq`). No hay que agregar ningún include de schema manualmente en el contenido de una página o post.

---

## 7. Plantillas completas por tipo

### Post de blog

```yaml
---
layout: post
title: "Keyword principal: beneficio claro | Año"
description: "Meta description 150-155 chars con keyword + CTA →"
h1: "H1 con keyword principal y propuesta de valor"
excerpt: "Frase corta de apoyo (opcional en posts)"
category: estrategias-marketing
author: "Sebastián Rincón"
date: 2026-06-12 09:00:00 -0500
last_modified_at: 2026-06-12
hero: /img/nombre-imagen.avif
jpg: /img/nombre-imagen.jpg
alt: "Descripción de la imagen para SEO"
tags: [tag1, tag2, tag3]
sitemap: {changefreq: monthly, priority: 0.8}
related_services: [campanas-ads-y-embudos-de-venta, posicionamiento-web-seo]
related_categories: [estrategias-marketing]
---
```

### Página de servicio

```yaml
---
layout: servicios
title: "Título SEO del servicio | Since Marketing Ecuador"
description: "Meta description 150-155 chars con propuesta de valor →"
h1: "H1 con servicio + beneficio diferencial"
hero: /img/nombre-servicio.avif
jpg: /img/nombre-servicio-1440.jpg
alt: "Descripción de la imagen del servicio"
excerpt: "Frase corta de beneficio principal"
sitemap: {changefreq: monthly, priority: 0.9}
faq:
  - pregunta: "¿Cuánto cuesta?"
    respuesta: "..."
---
```

### Landing de ciudad

```yaml
---
layout: general
title: "Marketing Digital en [Ciudad] | Agencia Since Marketing"
description: "Meta description con propuesta de valor local →"
h1: "Marketing digital en [Ciudad] para empresas que miden resultados"
hero: /img/marketing-digital-[ciudad]-ecuador.avif
jpg: /img/marketing-digital-[ciudad]-ecuador.jpg
alt: "Marketing digital en [Ciudad] Ecuador"
excerpt: "Hook persuasivo con dato local o diferenciador"
canonical: /marketing-digital-[ciudad]
ciudad: "[Ciudad]"
sitemap: {changefreq: monthly, priority: 0.9}
---
```
