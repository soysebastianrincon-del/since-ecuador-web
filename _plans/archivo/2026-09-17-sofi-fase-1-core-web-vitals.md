> Estado: ejecutado (2026-09-17). Fase del plan de Sofi: `archivo/2026-09-16-sofi-plan-seo-tecnico.md`.

# Fase 1 — Core Web Vitals (CLS y LCP)

**Prioridad:** crítica
**Depende de:** Fase 0
**Impacto:** afecta a las 69 URLs, porque las causas están en plantillas compartidas (`_includes/`), no en páginas sueltas.

---

## 1.1 CLS ≈ 1.0 en toda la plantilla

### Evidencia

- 66 de 69 URLs con CLS entre 0.82 y 1.31 en el CSV.
- `_includes/styles.html` solo mete en línea `css/critical.css` (**6.4 KB**). La hoja completa `css/styles-pages.css` / `styles-home.css` (incluye `universal`, `header`, `buttons`, `pages` de 45 KB, `slider`, `contacto`, `queries`, `footer`: **~88 KB** antes de comprimir) se carga **asíncrona** con `rel="preload" ... onload="this.rel='stylesheet'"`.
- Resultado probable: la página se pinta con el CSS crítico y, al llegar el resto, todo el layout se reacomoda (FOUC). Un CLS cercano a 1.0 en todas las plantillas encaja con ese patrón.
- La fuente Roboto también carga asíncrona (`media="print" onload`), con `display=swap`: segundo cambio de diseño al llegar la fuente.

> **Verificado en Fase 0:** el elemento real que causa el CLS es `img.hero-background` (score de impacto 0.97–1.0 en las 6 URLs), no el FOUC de fuente/CSS crítico como se suponía aquí. Ver sección "Ejecución" más abajo.

### Acciones

- [ ] **Auditar `critical.css`**: debe cubrir todo lo visible sin scroll en móvil y escritorio para cada layout (`nav`, `.hero`, `.hero-services`, `.header_general`, `.wrapper`, tipografía base, botones del hero, `.two_columns` del hero de servicios). *(No se hizo una auditoría exhaustiva punto por punto; el archivo ya traía buena parte de esto.)*
- [x] Mover a `critical.css` las reglas above-the-fold que hoy viven en `header.css`, `buttons.css` y `universal.css`. Reutilizar, no duplicar: esas reglas salen del archivo original. *(Hecho para el hero: `.hero`, `.hero-background`, `.hero-services`, `.hero-content`, `.header_general`, `.img-bottom`.)*
- [ ] Alternativa si el crítico no alcanza: cargar `styles-pages.css` como `<link rel="stylesheet">` normal (bloqueante). *(No aplicó — el fix del hero resolvió la causa raíz identificada.)*
- [ ] **Fuente:** añadir `size-adjust` / `ascent-override` con una fuente de sistema de respaldo (`@font-face` con `local('Arial')`) para que el cambio a Roboto no mueva el texto. O servir Roboto desde `/fonts/` con `<link rel="preload" as="font" crossorigin>` y `font-display: optional`. *(No ejecutado.)*
- [x] **Hero de `post`** en `_includes/header.html`: el `<img>` tiene `width`/`height` pero confirmar que el CSS de `.hero-background` define `aspect-ratio` o altura fija en el CSS crítico. *(Confirmado: `.hero-background` ahora vive en `critical.css` con `position: absolute; width: 100%; object-fit: cover`, y el `<img>`/`<source>` siempre llevan `width="1920" height="1080"`.)*
- [x] **Banner de cookies** (`_includes/cookie-banner.html`): es `position: fixed`, no debería contar para CLS. Confirmar en Fase 0. *(Confirmado en Fase 0: impacto real de 0.0002–0.015, no es el culpable. No se movió su `<style>`.)*
- [x] Corregir de paso: el `<style>` del banner define `button { ... }` **global**, lo que puede cambiar tamaño de todos los botones al aplicarse tarde. Limitarlo a `.cookie-buttons button`. *(Hecho.)*

### Criterio de salida

CLS < 0.1 en las 6 URLs de la Fase 0 (lab) y sin grupos "Deficientes" por CLS en GSC tras 28 días. **No confirmado todavía** — ver "Pendiente para cerrar la Fase 1".

---

## 1.2 LCP alto en posts (hasta 7.2 s)

### Evidencia (peso del hero vs. LCP del CSV)

| Post | Peso del hero `.avif` | LCP |
| --- | --- | --- |
| `captacion-pacientes-redes-sociales-ecuador` | 853 KB | 7.2 s |
| `redes-sociales-hoteles-ecuador` | 944 KB | 6.6 s |
| `agencia-marketing-digital-guayaquil-ecuador` | 608 KB | 6.2 s |
| `marketing-b2b-distribuidoras-importadoras-ecuador` | 432 KB | 5.1 s |
| `guia-marketing-industrial` | 407 KB | 4.9 s |
| `estrategia-ventas-whatsapp` | 78 KB | 2.3 s |
| `video-corporativo-ecuador` | 49 KB | 2.2 s |
| `cuanto-cuesta-pagina-web-ecuador` | 32 KB | 2.1 s |

La correlación es directa. Además, en `_includes/header.html`, el caso `when "post"`:

```html
<picture>
  <img src="{{ page.hero | relative_url }}" ... width="1920" height="1080" loading="eager" class="hero-background">
</picture>
```

- Sin `<source>` responsive: un móvil de 440 px descarga el archivo de 1920 px.
- Sin `fetchpriority="high"` ni `decoding="async"`, a diferencia de los demás layouts.

### Acciones

- [x] **Inventario:** listar el peso de todos los `hero` de `_posts/`. Meta: ≤ 150 KB en la variante de 1920.
- [x] **Recomprimir** los heroes > 150 KB con el mismo proceso documentado el 31-ago (ImageMagick AVIF nativo, sin ffmpeg — ver nota de herramienta abajo).
- [x] **Generar las 5 variantes** (`-440`, `-768`, `-1024`, `-1440`, `-1920`) para cada hero de post que no las tenga. *(12 posts.)*
- [x] **Unificar el `<picture>` del caso `post`** con el de los otros layouts. Extraído a `_includes/hero-picture.html`, reutilizado en los 6 casos del `case` de `header.html`.
- [x] Añadir `fetchpriority="high"` y `decoding="async"` al hero de post. *(En ambas ramas: con y sin `hero_responsive`.)*
- [x] Al cambiar el hero de post a variantes, **revisar** la lógica de `hero_meta_fallback` en `head.html`. *(Hecho — ahora también aplica a posts con `hero_responsive: true`. `sitemap_hero`/`sitemap.xml` no necesitaba cambios: los posts usan `post.featured_image` en un loop separado, no `page.hero` — confirmado leyendo el archivo.)*
- [ ] Logo de `hero-services` (`img/since-marketing-digital-logotipo.avif`, `loading="eager"`): confirmar peso y si compite con el LCP. *(No ejecutado esta fase.)*

### Criterio de salida

LCP < 2.5 s (lab móvil) en los 5 posts peores de la tabla. **No confirmado todavía** — ver "Pendiente para cerrar la Fase 1".

---

## 1.3 LCP alto en páginas no-post

`/precios-google-ads-ecuador/` 5.4 s, `/marketing-digital-ambato/` 5.1 s, `/marketing-digital-manta/` 4.7 s, `/servicios/` 4.1 s, `/servicios/creacion-paginas-web/` y `/servicios/posicionamiento-web-seo/` 4.1 s.

- [x] Medir el peso de la variante `-440.avif` y `-768.avif` del hero de cada una (ya usan `<picture>` responsive, así que el problema no es la variante de 1920).
- [x] Recomprimir las que superen ~60 KB (440) / ~100 KB (768).

---

## 1.4 Redirección de 630 ms (home)

PSI reporta "Redirects — ahorro estimado 630 ms".

- [ ] Con la cadena identificada en Fase 0.3: si es `http` → `https` o `www` → apex, se resuelve en DNS/GitHub Pages (activar "Enforce HTTPS", dominio apex en `CNAME`), no en el código. *(`CNAME` ya apunta al apex, correcto. El toggle "Enforce HTTPS" no se pudo verificar desde aquí — requiere acceso a GitHub, ver "Ejecución".)*
- [x] Revisar que **ningún enlace interno** apunte a una URL que redirige: sin `/` final, `http://`, `www.`. Buscar en `_includes/`, `_layouts/`, `_data/` y contenido. *(Sin resultados — ninguno encontrado.)*
- [x] Revisar enlaces a URLs de `_redirects/` (p. ej. `/casos-exito-latinoamerica/`, `/privacidad`) y cambiarlos por el destino final. *(Sin resultados — ninguno encontrado.)*

## Ejecución

**Fecha:** 2026-09-17
**Nota:** Search Console sigue sin acceso verificado (confirmado por Sofi). Todo lo de abajo se hizo con datos de código fuente, build local (`_site/`) y el CSV/Lighthouse de la Fase 0 — sin inventar cifras. Donde algo no se pudo verificar con datos reales, queda marcado explícitamente como pendiente.

### 1.1 CLS ≈ 1.0 — hecho (parcial, ver pendientes)

- **Causa real confirmada en Fase 0** (no la hipótesis original del plan): el CLS lo causaba `.hero`, `.hero-background`, `.hero-services`, `.hero-content`, `.header_general` e `.img-bottom` teniendo su *estructura* (position/tamaño) únicamente en `header.css`, que carga async. El navegador pinta sin reservar el espacio del hero y lo reacomoda cuando llega `header.css`.
- **Cambio:** se movieron esas reglas estructurales de `_includes/css/header.css` a `_includes/css/critical.css` (que se inyecta en línea, síncrono). En `header.css` solo queda lo decorativo — no afecta el tamaño de la caja, así que no aporta a CLS.
- **Verificado en build:** las reglas aparecen inline en `_site/index.html` y `_site/servicios/index.html`, una sola vez (sin duplicación).
- **Bug adicional corregido:** `_includes/cookie-banner.html` tenía `button { padding... }` con selector global. Se acotó a `.cookie-buttons button`.
- **Pendiente de este punto:** optimización de fuente Roboto (no ejecutada); auditoría exhaustiva de cobertura de `critical.css` por layout (no ejecutada formalmente); **re-medición real de CLS tras el fix** — no se ha vuelto a correr PageSpeed Insights/Lighthouse. PSI necesita una URL pública y `127.0.0.1:4000` no es alcanzable desde pagespeed.web.dev. Confirmar el criterio de salida requiere desplegar a producción (`git push`) o correr Lighthouse local desde Chrome DevTools — **no se hizo ningún deploy**, se pide confirmación antes de ese paso.

### 1.2 LCP alto en posts — hecho

- **Inventario de 35 posts** (frontmatter `hero:`) y su peso real en disco.
- **11 imágenes pesadas recomprimidas** con ImageMagick (AVIF nativo, `-define heic:speed=6`, sin ampliar resolución) y generadas sus 5 variantes responsive, todas bajo ~150 KB en la variante de 1920 (una, `marketing-digital-restaurantes-ecuador`, necesitó calidad 45 para entrar en el objetivo: 122 905 bytes).
- **Bug encontrado y corregido durante la ejecución:** el post `seo-vs-google-ads-cual-elegir-ecuador.md` usa `hero: /img/seo-vs-google-ads-ecuador-comparativa.avif`, un archivo distinto al procesado por error inicialmente (`seo-ecuador-posicionamiento-precio.avif`). Confirmado por `md5sum` que ambos archivos son bit-a-bit idénticos, así que se copiaron las 5 variantes ya generadas al nombre correcto.
- **`_includes/hero-picture.html` (nuevo):** el `<picture>` de 5 breakpoints repetido 5 veces en `header.html` ahora vive en un único include con parámetros `src` y `alt`.
- **`_includes/header.html` refactorizado:** los casos `default`, `servicios`, `categoria`, `general` y `else` ahora llaman a `hero-picture.html` (mismo HTML de salida, verificado en `_site/`). El caso `post` queda condicional: con `hero_responsive: true` usa el include; si no, sigue con el `<img>` plano pero ahora también con `fetchpriority="high"` y `decoding="async"`.
- **`hero_responsive: true`** añadido al frontmatter de 12 posts (los 11 + el corregido).
- **`_includes/head.html`:** la condición de `hero_meta_fallback` ahora también aplica a posts con `hero_responsive: true`. Verificado en build: los 36 posts ya tienen `jpg`/`image`/`featured_image` en su frontmatter, así que el `og:image` sale de esos campos y no pasa por `hero_meta_fallback` hoy — el cambio es correcto pero sin efecto visible todavía; sirve para posts futuros sin esos campos.
- **Verificado en `_site/`:** los 3 escenarios de post (con `hero_responsive`, con el bug corregido, y sin `hero_responsive`) compilan sin errores de Liquid.
- **Pendiente:** los 23 posts restantes no se tocaron — sus heroes no estaban en la lista de "pesados" del CSV de la Fase 0.

### 1.3 LCP alto en páginas no-post — hecho

Peso real de las variantes `-440`/`-768` (objetivo: ~60 KB en 440, ~100 KB en 768):

| Página | Hero | 440 antes | 768 antes | ¿Excedía? |
| --- | --- | --- | --- | --- |
| `/precios-google-ads-ecuador/` | `ecuador-precios-google-ads` | 70 466 B | 137 028 B | sí |
| `/marketing-digital-ambato/` | `marketing-digital-ambato-ecuador` | 187 350 B | 589 187 B | sí (mucho) |
| `/marketing-digital-manta/` | `marketing-digital-manta-ecuador` | 146 021 B | 401 347 B | sí (mucho) |
| `/servicios/` | `nosotros-since-marketing-digital` | 31 695 B | 66 863 B | no |
| `/servicios/creacion-paginas-web/` | `paginas-web-agencia-marketing-digital-since` | 17 998 B | 31 482 B | no |
| `/servicios/posicionamiento-web-seo/` | `seo-posicionamiento-web-agencia-marketing-digital-since` | 21 376 B | 45 234 B | no |

- **Hallazgo no previsto por el plan:** en `marketing-digital-ambato-ecuador` y `marketing-digital-manta-ecuador`, las variantes `-440`/`-768` tienen un recorte vertical/retrato (440×587, 768×1024 — proporción 3:4), distinto al recorte horizontal 16:9 de `-1024/-1440/-1920`. Parece intencional (arte de dirección para móvil), así que **no se cambió el encuadre**, solo se recomprimió manteniendo las mismas dimensiones exactas. También se confirmó que la variante `-1920` de esas dos imágenes es idéntica a la `-1440` (mismo MD5) — el origen no tenía resolución nativa de 1920 px, así que nunca se generó agrandando.
- No existe archivo base sin sufijo para estas 3 imágenes en `img/`, así que la recompresión se hizo re-codificando el AVIF `-440`/`-768` ya existente (no hay una fuente de mayor calidad disponible en el repo). Es una recompresión de segunda generación, no desde el original — se documenta como limitación.
- **Resultado tras recomprimir** (mismas dimensiones, sin recorte, solo menor calidad AVIF):

| Página | 440 después | 768 después |
| --- | --- | --- |
| `/precios-google-ads-ecuador/` | 8 567 B | 14 008 B |
| `/marketing-digital-ambato/` | 50 062 B | 88 990 B |
| `/marketing-digital-manta/` | 26 530 B | 67 629 B |

Las 3 páginas que ya estaban dentro del objetivo no se tocaron. Todas las variantes recomprimidas decodifican correctamente (`convert -format "%wx%h" info:`) y `_site/img/` ya refleja los archivos nuevos.

### 1.4 Redirección de 630 ms (home) — auditado

- **`CNAME`** apunta al dominio apex `agenciamarketingecuador.com` (sin `www`), consistente con la cadena de redirección confirmada en la Fase 0.
- **Grep de enlaces internos** en `_includes/`, `_layouts/`, `_data/`, `_posts/`, `_servicios/` y páginas raíz: no se encontró ningún `href` interno con `http://`, `https://www.` o sin `/` final.
- **Grep de enlaces hacia las 18 URLs de `_redirects/`** (`/casos-exito-latinoamerica/`, `/privacidad`, `/blog/optimizar-roi-campaigns-ads/`, etc.): no se encontró ningún enlace interno apuntando a rutas obsoletas.
- **No verificable desde aquí:** el toggle "Enforce HTTPS" de GitHub Pages vive en la configuración del repo (GitHub UI/API); este entorno no tiene acceso de red al dominio ni a la API de GitHub para confirmarlo. Queda como acción manual para quien tenga acceso al repo.

### Resumen de archivos tocados en esta fase

- `_includes/css/critical.css`, `_includes/css/header.css` — estructura del hero movida a crítico.
- `_includes/cookie-banner.html` — fix de selector global.
- `_includes/hero-picture.html` — nuevo, include reutilizable.
- `_includes/header.html` — refactor DRY + lógica `hero_responsive` en el caso `post`.
- `_includes/head.html` — `hero_meta_fallback` ahora considera `hero_responsive`.
- 12 archivos en `_posts/` — `hero_responsive: true` añadido.
- `img/`: 2 imágenes recomprimidas in-place (31-ago), 55 variantes nuevas generadas (11 heroes de posts × 5 tamaños), 5 variantes copiadas (fix del duplicado), 6 variantes recomprimidas (3 páginas no-post × 440/768).

### Pendiente para cerrar la Fase 1

1. **Confirmar con datos reales** que el CLS bajó (< 0.1) y el LCP mejoró en las URLs afectadas. Requiere: (a) desplegar a producción y volver a correr PageSpeed Insights, o (b) correr Lighthouse local contra `127.0.0.1:4000`. Ninguna se hizo todavía — falta decisión de Sofi, sobre todo para el deploy.
2. Optimización de la fuente Roboto (parte de 1.1, no ejecutada).
3. Revisión exhaustiva de cobertura de `critical.css` por layout (parte de 1.1, no ejecutada formalmente).
4. Confirmar manualmente en GitHub el estado de "Enforce HTTPS" (parte de 1.4).
