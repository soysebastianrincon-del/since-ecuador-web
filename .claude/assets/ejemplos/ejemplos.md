# Ejemplos de maquetación — Since Marketing Ecuador

Referencia de los componentes HTML del proyecto y dónde encontrar ejemplos reales.

## Componentes `_includes/`

| Componente | Archivo | Propósito |
| --- | --- | --- |
| Navegación | `_includes/nav.html` | Menú principal + burger mobile |
| Header/hero | `_includes/header.html` | Hero con H1, excerpt e imagen |
| Footer | `_includes/footer.html` | Footer con links, social y legal |
| Slider | `_includes/slider.html` | Carousel de testimonios o contenido |
| Testimonios | `_includes/testimonios.html` | Tarjetas de casos de éxito |
| Formulario | `_includes/formulario.html` | Formulario de contacto principal |
| Botón primario | `_includes/button.html` | CTA principal dorado |
| Botón secundario | `_includes/button-secondary.html` | CTA secundario |
| Botón WhatsApp | `_includes/button-whatsapp.html` | CTA WhatsApp flotante |
| CTA gradiente | `_includes/cta-gradient.html` | Bloque CTA con fondo degradado |
| Posts relacionados | `_includes/blog-related-posts.html` | Sidebar de posts relacionados |
| Schema | `_includes/schema.html` | JSON-LD Organization + WebSite + tipo según layout (BlogPosting, Service, LocalBusiness, FAQPage) — se incluye solo, no requiere include manual |
| Head | `_includes/head.html` | Meta tags, OG, canonical, GTM |
| Scripts | `js/code.js` (via `<script defer>` en `_layouts/default.html`) | JS del sitio, cargado en todas las páginas (módulos se activan según lo que haya en el DOM) |

## CSS modular `_includes/css/`

| Archivo | Qué estiliza |
| --- | --- |
| `critical.css` | Above-the-fold crítico (inline en head) |
| `universal.css` | Variables globales, base, tipografía |
| `header.css` | Hero, H1-H6, excerpt |
| `footer.css` | Footer, links, social icons |
| `buttons.css` | Variantes de botones y CTAs |
| `pages.css` | Blog, servicios, tablas, utilidades de layout |
| `slider.css` | Carousel y slider |
| `testimonios.css` | Tarjetas de testimonios |
| `queries.css` | Media queries y responsive |
| `contacto.css` | Página y formulario de contacto |
| `recursos.css` | Páginas de recursos o descargables |

## Layouts `_layouts/`

| Layout | Uso | Incluye |
| --- | --- | --- |
| `default.html` | Base (head + nav + header + content + footer) | Todo |
| `post.html` | Artículos del blog | breadcrumbs, article, sidebar, related posts |
| `servicios.html` | Páginas de servicio | breadcrumbs, content, servicios relacionados |
| `general.html` | Landings de ciudad | Mínimo, solo content |
| `legal.html` | Páginas legales | Sin hero |
| `categoria.html` | Índice de categoría blog | Listado de posts |
| `compress.html` | Compresión HTML | Interno |
| `redirections.html` | Redirecciones 301 | Solo redirect |

## Ejemplos de páginas reales

Para ver cómo se maquetan las páginas, revisar directamente:

- **Post:** `_posts/2026-02-08-estrategias-marketing-digital.md`
- **Servicio:** `_servicios/posicionamiento-web-seo.html`
- **Landing ciudad:** `marketing-digital-quito.html`
- **Landing sector:** `marketing-digital-clinicas-ecuador.html`
