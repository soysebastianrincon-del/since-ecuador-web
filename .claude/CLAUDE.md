# CLAUDE.md - Archivo Maestro de Skills para Since Marketing

**Antes de cualquier trabajo, lee `_plans/ESTADO-DEL-PROYECTO.md`:** estado, pendientes y mediciones del sitio.

## Descripción del Proyecto: Since Marketing

Since Marketing es una agencia de marketing digital especializada en estrategias de crecimiento para empresas en Latinoamérica. Este repositorio es el sitio Ecuador, desarrollado con Jekyll y alojado en `https://agenciamarketingecuador.com`.

**Servicios principales:**

- **Administración de Redes Sociales** → `/servicios/administracion-redes-sociales/`
- **Campañas Ads y Embudos de Venta** (Google Ads, Meta Ads, LinkedIn Ads) → `/servicios/campanas-ads-y-embudos-de-venta/`
- **Posicionamiento Web SEO** → `/servicios/posicionamiento-web-seo/`
- **Creación de Páginas Web** (Landing, Corporativa, E-commerce) → `/servicios/creacion-paginas-web/`
- **Branding** (Brandbook y Manual de Marca) → `/servicios/branding/`
- **Marketing B2B** → `/servicios/marketing-b2b/`
- **Agente de IA para ventas** → `/servicios/agente-ia-ventas/`

Since ya no ofrece creación audiovisual ni producción de video. `/servicios/creacion-audiovisual/` y los posts de video corporativo redirigen a `/servicios/administracion-redes-sociales/` (`_redirects/`). No volver a ofrecerlo como servicio.

**Cobertura geográfica:**

- Ecuador (principal): Quito, Guayaquil, Cuenca, Ambato, Loja, Manta
- Colombia: Bogotá, Medellín, Cali (mercado secundario)
- Venezuela
- Panamá

**Contacto:**

- Email: `contacto@agenciasincemarketing.com`
- Teléfono EC: +593995171362
- Teléfono CO: 3160520942
- Teléfono VE: +584141489073

**Estructura del sitio:**

- `_servicios/` → Páginas de servicios (layout: servicios)
- `_posts/` → Blog de marketing digital (layout: post)
- `_layouts/` → default, post, servicios, general, legal, categoria, compress, redirections
- `_includes/` → 25 componentes reutilizables + 11 archivos CSS modulares
- `_includes/css/` → critical, universal, header, footer, buttons, pages, slider, testimonios, queries, contacto, recursos
- `css/` → styles.css, styles-home.css, styles-pages.css
- Landings de ciudad en raíz: `marketing-digital-[ciudad].html` (layout: general)

**Colores de marca:**

- Primario: #16262e (azul oscuro)
- Secundario: #111313 (negro)
- Acción/Dorado: #b3953b / #ddb308
- Grises: #797b84, #c1c4ce
- Blanco: #fbfbfb
- Border radius: 24px

**Categorías del blog:**

- `estrategias-marketing` → Estrategias de Marketing Digital (color: #ddb308)
- `casos-estudio` → Casos de Éxito (color: #2563eb)

**Front matter común (posts):**

```yaml
layout: post
title: "Título SEO (50-60 chars)"
description: "Meta description (150-155 chars)"
h1: "H1 de la página"
category: estrategias-marketing
author: "Sebastián Rincón"
date: YYYY-MM-DD HH:MM:SS -0500
hero: /img/nombre-imagen.avif
jpg: /img/nombre-imagen.jpg
alt: "Descripción de la imagen"
tags: [tag1, tag2]
sitemap: {changefreq: monthly, priority: 0.8}
related_services: [servicio1, servicio2]
related_categories: [estrategias-marketing]
```

**Front matter común (servicios):**

```yaml
layout: servicios
title: "Título SEO del servicio"
description: "Meta description del servicio"
h1: "H1 con propuesta de valor"
hero: /img/nombre-imagen.avif
jpg: /img/nombre-imagen-1440.jpg
excerpt: "Frase corta de beneficio"
testimonios: [{image: /img/testimonio.avif, alt: "Nombre"}]
sitemap: {changefreq: monthly, priority: 0.9}
```

**Front matter (landings de ciudad):**

```yaml
layout: general
title: "Marketing Digital en [Ciudad] | Agencia Since Marketing"
description: "Meta description con propuesta de valor local"
hero: /img/marketing-digital-[ciudad]-ecuador.avif
jpg: /img/marketing-digital-[ciudad]-ecuador.jpg
h1: "Marketing digital en [Ciudad] para empresas que miden resultados"
excerpt: "Hook persuasivo"
canonical: /marketing-digital-[ciudad]
ciudad: "[Ciudad]"
sitemap: {changefreq: monthly, priority: 0.9}
```

**Tono de marca:**

- Directo, conversacional, orientado a resultados
- Primera persona empática ("Entiendo tu frustración...") — pero solo cuando va seguida de un diagnóstico concreto
- Datos concretos, sin vaguedades
- Persuasión con sesgos psicológicos (escasez, autoridad, prueba social)
- NUNCA ofrecer descuentos ni promociones
- NUNCA sonar corporativo o genérico
- NUNCA capitalizar cada palabra de un subtítulo (solo primera palabra o nombre propio)

**Estilo de redacción (obligatorio para cualquier escritura):**

Ver `.claude/assets/referencias/estilo-redaccion.md` — aplica tanto para contenido nuevo como para optimizaciones de contenido existente. Incluye la voz de Since (irreverente, autoritaria, empática), patrones de IA a evitar, frases prohibidas y reglas de capitalización.

## Guía para la Activación de Skills

### Principios de Activación

1. **Análisis de Intención:** Inferir si el usuario quiere crear contenido nuevo, optimizar existente, investigar, o desarrollar técnicamente.
2. **Contexto del Proyecto:** Siempre considerar el nicho de Since Marketing (agencia de marketing digital para Ecuador y Latinoamérica).
3. **Flujo Lógico:** `keyword-research` → `competitor-analysis` → `copywriter` → `dev-jekyll` → `seo-onpage`
4. **Especificidad:** Priorizar la skill más específica para la solicitud.

### Skills Disponibles

#### 1. `competitor-analysis`

- **Propósito:** Análisis de competencia en SERPs para una keyword específica.
- **Activación:** "competencia", "qué rankea", "análisis SERP", "top resultados", "qué hace la competencia".

#### 2. `copywriter`

- **Propósito:** Creación de contenido NUEVO (posts, páginas de servicio, landing pages de ciudades).
- **Activación:** "escribe post", "crea contenido", "redacta página", "nuevo artículo", "/new-post".

#### 3. `dev-jekyll`

- **Propósito:** Maquetación y desarrollo en Jekyll (HTML, CSS, Liquid).
- **Activación:** "maquetar", "crear layout", "CSS", "Jekyll", "Liquid", trabajo en `_layouts/`, `_includes/`, `.html/.css`.

#### 4. `keyword-research`

- **Propósito:** Investigación de keywords ANTES de crear contenido.
- **Activación:** "keywords", "volumen de búsqueda", "investigación", "Ubersuggest", CSVs de keywords.

#### 5. `seo-onpage`

- **Propósito:** Optimización de contenido EXISTENTE.
- **Activación:** "optimizar página", "mejorar SEO de", "revisar contenido", "optimizar post", datos de GSC.

#### 6. `seo-technical`

- **Propósito:** Auditorías y setup técnico SEO.
- **Activación:** "auditoría técnica", "meta tags", "schema markup", "Core Web Vitals", "robots.txt", "sitemap".
