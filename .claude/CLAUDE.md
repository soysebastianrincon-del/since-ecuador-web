# Since Marketing Ecuador

> Congelado: no recibe cambios hasta ser cliente SEO; solo se tocan `_plans` y archivos de contexto (lista en ~/dev/centro/sitios.md). Desde el 2026-12-19.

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
- **Agencia de ecommerce (Shopify)** → `/servicios/agencia-ecommerce-shopify/`

Since ya no ofrece creación audiovisual ni producción de video. `/servicios/creacion-audiovisual/` y los posts de video corporativo redirigen a `/servicios/administracion-redes-sociales/` (`_redirects/`). No volver a ofrecerlo como servicio.

**Cobertura geográfica:**

- Ecuador: Quito, Guayaquil, Cuenca, Ambato, Loja, Manta
- Colombia y México tienen sitio propio y se enlazan como sedes aparte; los casos de otros países se citan como referencia.

**Contacto:**

- Email: `contacto@sinceagenciamarketing.com`
- Teléfono EC: +593995171362

**Estructura del sitio:**

- `_servicios/` → Páginas de servicios (layout: servicios)
- `_posts/` → Blog de marketing digital (layout: post)
- `_layouts/` → default, post, servicios, general, legal, categoria, compress, redirections
- `_includes/` → componentes reutilizables y CSS modular (`_includes/css/`). El diseño viene de la gema `since-tema` (`theme:` en `_config.yml`, desde el 2026-12-14); las páginas con `tema: componentes` se arman con sus componentes. Antes de tocar un layout o include se confirma si sale del repo o del tema.
- `css/` → hojas compiladas. La carga está en `_includes/styles.html`, que pone en línea el CSS crítico (`critical.css`, `buttons.css`, `buscador-boton.css`); se lee antes de cambiarla.
- El JSON-LD sale de `_includes/schema.html` y la FAQ de `_includes/faq-section.html`. El ID de GTM está en `_includes/head.html`. `sitemap.xml` es una plantilla propia en la raíz. Los plugins se leen en `_config.yml` y `Gemfile`.
- Landings de ciudad en raíz: `marketing-digital-[ciudad].html` (layout: general)

**Colores de marca:**

La paleta sale del tema `since-tema`; las páginas sin `tema: componentes` usan las variables `--color-*` de `_includes/css/critical.css`.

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
- Persuasión con autoridad y prueba social reales; escasez solo si la ficha trae cupos o plazos reales
- Sin descuentos, promociones ni nada «gratis» (`_plans/ficha.md`)
- Sin tono corporativo ni genérico
- Subtítulos con mayúscula solo en la primera palabra y los nombres propios

**Estilo de redacción (obligatorio para cualquier escritura):**

Ver `.claude/assets/referencias/estilo-redaccion.md` — aplica tanto para contenido nuevo como para optimizaciones de contenido existente. Incluye la voz de Since (irreverente, autoritaria, empática), patrones de IA a evitar, frases prohibidas y reglas de capitalización.

## Skills

El sitio usa las skills globales: `metodo-web` y el director `/web` para maquetar, `redaccion-geo` y el director `/seo` para contenido y keywords, `auditar` para lo técnico. Las seis skills locales se retiraron el 2026-12-22 porque las duplicaban y contradecían la ficha; quedan en el historial de git. Los datos de Search Console se consultan por Composio con la cuenta `seo`.
