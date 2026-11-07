---
name: seo-technical
description: Auditorías y setup técnico SEO (estructura, meta tags, schema, velocidad, indexación). Se activa con "auditoría técnica", "meta tags", "schema markup", "Core Web Vitals", "estructura del sitio", "robots.txt", "sitemap", cuando trabajas en _config.yml, head.html, o mencionas temas técnicos de SEO.
---

# SEO Technical Skill

## Propósito
Setup técnico del sitio y auditorías de infraestructura SEO. Garantizar que el sitio está correctamente configurado para indexación y rastreo.

## Cuándo ejecutar

**✅ USAR esta skill para:**
- Setup inicial de sitio nuevo
- Auditoría mensual/trimestral de infraestructura
- Después de cambios mayores en estructura del sitio
- Problemas de indexación en Google Search Console
- Migración de dominio o cambios de URLs
- Implementación de schema markup

**❌ NO usar para:**
- Optimizar contenido existente → eso es `seo-onpage` skill
- Crear contenido nuevo → eso es `copywriter` skill
- Investigar keywords → eso es `keyword-research` skill

## Checklist técnico completo

### 1. Configuración _config.yml (Jekyll)

**Configuración actual de Since Marketing (`_config.yml`):**

```yaml
# URLs
url: "https://agenciamarketingecuador.com"
baseurl: ""

# Identidad
title: Since Marketing
description: "Agencia de Marketing Digital especializada en estrategias de crecimiento para empresas en Latinoamérica."
lang: "es"
email: contacto@agenciasincemarketing.com
telefono: "+593995171362"
logo: /img/since-logo.avif

# Social Media
social:
  instagram: https://www.instagram.com/sinceagenciamarketingdigital
  facebook: https://www.facebook.com/SinceAgenciaDigital
  linkedin: https://www.linkedin.com/company/since-agencia-marketing-digital
  tiktok: https://www.tiktok.com/@sincemarketingdigital

# Plugins
plugins:
  - jekyll-paginate
  - jekyll-redirect-from

# Permalinks
permalink: :slug/

# Colecciones
collections:
  servicios:
    output: true
    permalink: /servicios/:path/
  posts:
    output: true
    permalink: /blog/:slug/

# Defaults
defaults:
  - scope:
      path: ""
      type: "posts"
    values:
      layout: "post"
      author: "Since Marketing"
      comments: true

# Paginación
paginate: 10
paginate_path: "/blog/page/:num/"
```

**Validación obligatoria:**
- [ ] `url` tiene protocolo https:// y NO termina en /
- [ ] `baseurl` está vacío
- [ ] `permalink` genera URLs limpias (`:slug/`)
- [ ] `title` y `description` están completos
- [ ] `logo` existe en `/img/since-logo.avif`
- [ ] Colecciones `servicios` y `posts` con permalinks correctos

---

### 2. Meta Tags (en _includes/head.html o _includes/seo.html)

**El proyecto ya tiene `_includes/head.html` completo con:**

- Meta tags dinámicos (charset, viewport, robots, geo.region=EC)
- Title dinámico con fallback a `site.title`
- Meta description con fallback (page.description → page.excerpt → site.description)
- Canonical URL
- Open Graph completo (og:type, og:title, og:description, og:image con fallback: jpg → hero → image → site.logo)
- Twitter Cards (summary_large_image)
- DNS Prefetch y Preconnect para Google Fonts, GTM, AmoCRM
- Prefetch de `/servicios/` y `/contacto/`
- Google Tag Manager (GTM-M8WXMRJW) con carga diferida (scroll/click/touch/5s timeout)
- Google Fonts: Roboto (400, 700, 900) lazy loaded
- Schema markup (Article para posts, LocalBusiness, Breadcrumbs)
- Favicons múltiples tamaños
- Theme color: #ddb308

**Referencia:** Ver `_includes/head.html` y `.claude/docs/frontmatter-variables.md` para variables disponibles.

**Validación obligatoria:**
- [ ] Canonical tag presente en TODAS las páginas
- [ ] Meta description nunca supera 155 caracteres
- [ ] Open Graph image tiene mínimo 1200×630 px
- [ ] Twitter card configurado correctamente
- [ ] No hay meta tags duplicados

---

### 3. Schema Markup (JSON-LD)

**Schema Organization (OBLIGATORIO en todas las páginas)**

**El proyecto ya tiene `_includes/schema.html` (6,182 bytes) con:**

- Schema BlogPosting para posts (dentro de `_layouts/post.html`)
- Schema LocalBusiness en `_includes/footer.html`
- Schema BreadcrumbList dinámico

**Schema existentes en el proyecto:**
- **Organization/LocalBusiness:** En footer.html (automático en todas las páginas)
- **BlogPosting/Article:** En post.html layout (automático en todos los posts)
- **BreadcrumbList:** En head.html (basado en variable `breadcrumb` del front matter)

**Referencia:** Ver `_includes/schema.html` y `_includes/footer.html` para implementación actual.

**Validación obligatoria:**
- [ ] Organization schema en todas las páginas
- [ ] Article schema en todos los posts
- [ ] Validar en https://validator.schema.org
- [ ] Sin errores críticos en Google Rich Results Test

---

### 4. Archivos técnicos requeridos

**robots.txt** (ya existe en raíz del proyecto):

Verificar que:
- Permite acceso a todas las páginas importantes
- Bloquea /404.html y páginas de gracias
- Incluye referencia al sitemap: `Sitemap: https://agenciamarketingecuador.com/sitemap.xml`

**Validación:**
- [ ] Sitemap URL es absoluta (con https://agenciamarketingecuador.com)
- [ ] No está bloqueando servicios, posts ni landing pages de ciudades
- [ ] Accesible en https://agenciamarketingecuador.com/robots.txt

---

**sitemap.xml** (auto-generado por jekyll-sitemap plugin)

Verificar en _config.yml:

```yaml
plugins:
  - jekyll-sitemap

# Opcional: excluir páginas específicas del sitemap
defaults:
  - scope:
      path: "gracias.html"
    values:
      sitemap: false
```

**Validación:**
- [ ] Sitemap accesible en https://sitio.com/sitemap.xml
- [ ] Todas las páginas importantes están incluidas
- [ ] URLs son absolutas (con https://)
- [ ] Enviado a Google Search Console

---

**404.html** (crear en raíz):

```html
---
layout: default
permalink: /404.html
title: Página no encontrada
noindex: true
---

<div class="error-404">
  <h1>Página no encontrada</h1>
  <p>Lo sentimos, la página que buscas no existe o ha sido movida.</p>
  
  <h2>Te sugerimos:</h2>
  <ul>
    <li><a href="{{ site.url }}">Volver al inicio</a></li>
    <li><a href="{{ site.url }}/blog">Ver nuestro blog</a></li>
    <li><a href="{{ site.url }}/servicios">Ver nuestros servicios</a></li>
    <li><a href="{{ site.url }}/contacto">Contactarnos</a></li>
  </ul>
  
  <div class="search">
    <!-- Opcional: agregar buscador interno -->
  </div>
</div>
```

**Validación:**
- [ ] Devuelve código HTTP 404 (no 200)
- [ ] Tiene `noindex: true` en front matter
- [ ] Links de navegación funcionan
- [ ] Diseño consistente con el sitio

---

### 5. Performance (Core Web Vitals)

**LCP (Largest Contentful Paint) < 2.5s**

```html
<!-- El proyecto usa formato AVIF (más eficiente que WebP) -->
<!-- Con fallback JPG para OG images -->

<!-- Preload recursos críticos (ya configurado en head.html) -->
<link rel="preload" as="image" href="/img/hero-imagen.avif">

<!-- Lazy load imágenes below the fold -->
<img src="{{ 'img/nombre.avif' | relative_url }}" loading="lazy" width="800" height="600" alt="Descripción">

<!-- El proyecto usa imágenes responsive con sufijos de tamaño -->
<!-- Ejemplo: imagen.avif, imagen-440.avif, imagen-768.avif, imagen-1024.avif, imagen-1440.avif, imagen-1920.avif -->
```

**CLS (Cumulative Layout Shift) < 0.1**

```html
<!-- SIEMPRE especificar width y height de imágenes -->
<img src="foto.jpg" width="800" height="600" alt="...">

<!-- Para responsive, usar aspect-ratio en CSS -->
<style>
img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
}
</style>

<!-- Reservar espacio para ads o contenido dinámico -->
<div style="min-height: 250px;">
  <!-- Contenido que carga dinámicamente -->
</div>
```

**FID (First Input Delay) < 100ms / INP (Interaction to Next Paint) < 200ms**

```html
<!-- Defer JavaScript no crítico -->
<script src="analytics.js" defer></script>

<!-- Async para scripts de terceros -->
<script src="https://widget-externo.com/script.js" async></script>

<!-- Minimizar JavaScript inline -->
<!-- Usar event delegation en lugar de múltiples listeners -->
```

**Validación obligatoria:**
- [ ] Pasar Core Web Vitals en PageSpeed Insights
- [ ] LCP < 2.5s en móvil
- [ ] CLS < 0.1
- [ ] Todas las imágenes tienen dimensiones explícitas

---

### 6. Seguridad y canonización

**HTTPS obligatorio**

```yaml
# En _config.yml
url: "https://agenciamarketingecuador.com"  # Siempre HTTPS

# Verificar:
# - Certificado SSL válido y activo
# - Redirect HTTP → HTTPS automático
# - Mixed content warnings = 0 (verificar en consola del navegador)
```

**Canonical tags (evitar contenido duplicado)**

```html
<!-- Ya incluido en _includes/seo.html -->
<link rel="canonical" href="{{ page.url | absolute_url }}">
```

**Paginación (evitar duplicados)**

```yaml
# En _config.yml
paginate: 10
paginate_path: "/blog/page/:num/"  # NO usar solo /:num

# Evitar:
# - /blog y /blog/page/1 duplicados
# - Paginación sin canonical
```

---

## Output de auditoría técnica

**Formato de reporte:**

```markdown
# Auditoría Técnica SEO - [Nombre del Cliente]
**Fecha:** [YYYY-MM-DD]
**URL:** https://sitiodelcliente.com
**Auditor:** Claude SEO Technical

---

## ✅ ELEMENTOS CORRECTOS

**Configuración básica:**
- [x] _config.yml configurado correctamente
- [x] URL y baseurl correctos
- [x] Permalinks limpios sin .html

**Meta tags:**
- [x] Title tags únicos en todas las páginas
- [x] Meta descriptions completas
- [x] Canonical tags presentes
- [x] Open Graph implementado

**Schema markup:**
- [x] Organization schema en todas las páginas
- [x] Article schema en posts
- [x] Sin errores en validador de schema

**Archivos técnicos:**
- [x] robots.txt presente y correcto
- [x] sitemap.xml generado
- [x] 404.html personalizado

**Performance:**
- [x] HTTPS activo
- [x] Imágenes con width/height

---

## ⚠️ ADVERTENCIAS (Prioridad Media)

**Performance:**
- [ ] LCP: 3.2s (objetivo: <2.5s)
  - **Acción:** Preload imagen hero, optimizar a WebP
  
- [ ] CLS: 0.15 (objetivo: <0.1)
  - **Acción:** Agregar width/height a imágenes del blog

**Contenido:**
- [ ] 3 páginas sin meta description personalizada
  - **Acción:** Agregar description en front matter

---

## ❌ ERRORES CRÍTICOS (Prioridad Alta)

**Meta tags:**
- [ ] Falta canonical tag en 15 páginas
  - **Impacto:** Riesgo de contenido duplicado
  - **Acción:** Incluir {% raw %}{% include seo.html %}{% endraw %} en todos los layouts

**Schema:**
- [ ] FAQ schema con errores de sintaxis
  - **Impacto:** No aparece en Rich Snippets
  - **Acción:** Validar y corregir JSON-LD

**Indexación:**
- [ ] 8 páginas bloqueadas en robots.txt por error
  - **Impacto:** Páginas importantes no indexadas
  - **Acción:** Revisar y actualizar robots.txt

---

## 🎯 PLAN DE ACCIÓN (Priorizado)

### Alta prioridad (esta semana):
1. ✅ Agregar canonical tags en layouts faltantes
2. ✅ Corregir FAQ schema
3. ✅ Actualizar robots.txt

### Media prioridad (este mes):
4. ⚠️ Optimizar imágenes a WebP con dimensiones explícitas
5. ⚠️ Agregar meta descriptions faltantes
6. ⚠️ Implementar lazy loading

### Baja prioridad (cuando haya tiempo):
7. 🔵 Implementar preload de recursos críticos
8. 🔵 Agregar LocalBusiness schema en página de contacto
9. 🔵 Mejorar 404.html con búsqueda interna

---

## 📊 MÉTRICAS A MONITOREAR

**Google Search Console (próximos 30 días):**
- Errores de indexación: Objetivo 0
- Cobertura válida: Objetivo 100%
- Core Web Vitals: Verde en todas las métricas

**PageSpeed Insights (mensual):**
- Performance Score: >90 (móvil y escritorio)
- LCP: <2.5s
- CLS: <0.1
- FID/INP: <100ms / <200ms

**Próxima auditoría:** [Fecha +60 días]
```

---

## Integración con Google Search Console (si MCP disponible)

```javascript
// Verificar errores de indexación
mcp.gsc.check_indexing_issues({
  site_url: "https://sitiodelcliente.com",
  category: "all"
})

// Identificar:
// - Páginas bloqueadas por robots.txt
// - Errores de servidor (5xx)
// - Páginas no encontradas (404)
// - Problemas de redirect
```

---

## Anti-patterns técnicos

❌ **Canonical apuntando a página diferente sin razón**
✅ **Correcto:** Canonical siempre apunta a la URL actual (salvo duplicados intencionales)

❌ **Schema con errores de sintaxis**
✅ **Correcto:** Validar SIEMPRE en https://validator.schema.org antes de publicar

❌ **Optimizar para bots ignorando UX**
✅ **Correcto:** SEO técnico debe mejorar experiencia de usuario también

❌ **Microoptimizaciones antes de basics**
✅ **Correcto:** Primero: meta tags, schema, estructura. Después: lazy loading, preload, etc.
