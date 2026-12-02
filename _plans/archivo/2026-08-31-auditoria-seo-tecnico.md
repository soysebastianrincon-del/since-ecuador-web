> Estado: ejecutado (2026-08-31)

# Auditoría técnica SEO y corrección de bugs — 2026-08-31

## Contexto

`_plans/` contenía 38 informes de auditoría SEO generados el **8 de agosto de 2026** por una herramienta externa de crawling (Sitebulb/similar), uno por cada tipo de hallazgo (404s, canonicals, redirects, imágenes rotas, schema, etc.). El usuario pidió verificar que el informe fuera correcto antes de actuar, y luego un plan de corrección.

Cada hallazgo se verificó contra **dos fuentes independientes** antes de tocar código:

1. El código fuente actual del repo (los reportes tenían 3+ semanas y varios ya no aplicaban).
2. Datos en vivo de Google Search Console (`https://agenciamarketingecuador.com/`, verificado como propiedad `siteOwner` vía el conector MCP de Search Console) — `INSPECT_URL`, `LIST_SITEMAPS`, `SEARCH_ANALYTICS_QUERY`.

No hay Bing Webmaster Tools conectado en este entorno; toda la verificación en vivo se hizo con GSC.

Los 38 reportes crudos ya se procesaron por completo y se eliminaron de esta carpeta — todo lo accionable quedó documentado aquí.

## Hallazgos y causas raíz

### 1. Foto de autor rota (28+ páginas)
`_data/authors.yml` apuntaba a `/img/sebastian-rincon-since-marketing.avif`, archivo inexistente. Afectaba la tarjeta de autor de cada post de Sebastián Rincón.

### 2. Sitemap incluía páginas noindex/nofollow
`/publicidad-digital-cuenca` (layout `redirections`, redirect por meta-refresh + `noindex, nofollow` hardcodeado en el HTML) se colaba en `sitemap.xml` porque el generador solo excluía por `page.sitemap.exclude == "yes"` (un hash) mientras la página definía `sitemap: false` (un booleano), y nunca seteaba `page.noindex`. GSC confirmó el bug en vivo (`referringUrls: sitemap.xml`).

**Nota de arquitectura:** el sitio está en GitHub Pages (hay `CNAME`), que no soporta redirects 301 a nivel de servidor — el patrón de meta-refresh en `_layouts/redirections.html` es la técnica correcta para esta plataforma, no un error a "arreglar" reemplazándolo por un 301 real.

### 3. Canonical sin barra final en 10 páginas
Landings de ciudad (`marketing-digital-{cuenca,guayaquil,manta,quito,loja,clinicas-ecuador,hoteles-ecuador,ambato}`) y precios (`precios-google-ads-ecuador`, `precios-redes-sociales-ecuador`) definían `canonical: /marketing-digital-cuenca` (sin `/`), pero Jekyll sirve la página en `/marketing-digital-cuenca/` (con `/`), que 301-redirige la versión sin barra hacia sí misma. Google lo resolvía bien en la práctica (`googleCanonical` correcto vía GSC), pero `userCanonical` seguía siendo la URL incorrecta.

Este patrón estaba **documentado como obligatorio** en `.claude/CLAUDE.md` y en `.claude/docs/frontmatter-variables.md` — se corrigió la documentación también (ver sección de skills).

### 4. Bug sistémico de imágenes: og:image / schema / sitemap apuntando a archivos inexistentes
El patrón responsive del sitio (`_includes/header.html`) genera 5 variantes por hero: `-440`, `-768`, `-1024`, `-1440`, `-1920.avif`. El archivo **base sin sufijo** casi nunca existe — solo las variantes. Pero `_includes/head.html` (og:image, twitter:image) y `sitemap.xml` (`<image:image>`) usaban `page.hero` crudo, sin sufijo, como fallback cuando no había `jpg`/`image`.

Afectaba ~20 páginas, incluyendo el **home** y 6 landings de ciudad (cuyo `jpg:` también apuntaba a un `.jpg` inexistente). **Fix real**: en `head.html` y `sitemap.xml` se agregó una variable Liquid que usa `page.hero | replace: '.avif', '-1920.avif'` para todo layout que no sea `post` ni `default` (esos dos usan el hero tal cual, sin breakpoints). Se quitaron además los campos `jpg:` rotos de 7 páginas para que cayeran correctamente al nuevo fallback.

### 5. Schema.org: dos duplicados reales (no solo "errores de validación" genéricos)
- **BlogPosting duplicado**: los 31 posts incluían `{% include schema-article.html %}` al final del body, generando un segundo bloque `BlogPosting` además del que ya emite `_includes/schema.html` (cargado automáticamente por `head.html` en todas las páginas). El include duplicado además tenía la URL del autor mal armada (`/author/` en inglés, la ruta real es `/autor/`). Se eliminó el include de los 31 posts y se borró `_includes/schema-article.html`.
- **LocalBusiness duplicado con teléfono falso**: 4 landings de ciudad (Cuenca, Loja, Manta, Ambato) tenían un segundo bloque `LocalBusiness` hardcodeado con el mismo teléfono `+593983266789` repetido idéntico en las 4 — dato de relleno, no un número real (confirmado con el usuario). Se eliminó ese bloque completo de las 4 páginas; queda solo el `LocalBusiness`/`MarketingAgency` genérico de `schema.html` con el teléfono real (`+593995171362`).

### 6. Categorías de blog huérfanas enlazadas desde páginas indexadas
`herramientas-profesionales` y `optimizacion-resultados` ya no forman parte de la taxonomía (`_config.yml` solo tiene `estrategias-marketing` y `casos-estudio`), y sus páginas ya tenían `noindex: true`. Pero `_layouts/categoria.html` seguía enlazándolas desde el nav "Explorar otras categorías" en las 2 categorías reales — filtración de crawl budget hacia páginas muertas. Se quitaron esos 2 links del layout. Las páginas físicas se dejaron intactas (ya noindexadas, sin riesgo) por si tienen backlinks.

### 7. Imágenes con ruta rota apuntando a `.jpg` inexistente cuando ya existía el `.avif`
4 referencias (`marketing-digital-consultorios-ecuador.jpg`, `captacion-pacientes-redes-sociales-ecuador.jpg`, `seo-ecuador-posicionamiento.jpg`, y una imagen inline en el post de Guayaquil apuntando a un archivo que nunca existió) corregidas a archivos `.avif` reales.

### 8. Bug menor adicional encontrado durante la verificación (no estaba en los reportes de agosto)
4 páginas de categoría de blog (`blog/categoria/*/index.html`) declaraban `hero: img/archivo.avif` (sin `/` inicial) en vez de `hero: /img/archivo.avif`, rompiendo la concatenación `{{ site.url }}{{ page.hero }}` → `agenciamarketingecuador.comimg/...`. Corregido en las 4.

### 9. Imágenes nuevas creadas
No existían imágenes para: 2 heroes de post (`video-corporativo-ecuador.avif`, `cuanto-cuesta-video-corporativo-ecuador.avif`) y el set responsive completo (5 variantes) de `/servicios/marketing-b2b/`.

- **Fuente**: fotografía de stock de [Pexels](https://www.pexels.com) (licencia Pexels — uso comercial libre, sin atribución obligatoria). Fotos usadas: Bia Limova (handshake, id 33175650), Caleb Oquendo (videógrafo en evento, id 34328462), Cemrecan Yurtman (cámara ARRI en set, id 38058998).
- **Procesamiento**: crop a 16:9, redimensionado con ffmpeg (`libaom-av1`, CRF 30) a los 5 tamaños estándar del sitio (440×247, 768×432, 1024×576, 1440×810, 1920×1080). Verificado por decodificación de vuelta (`libdav1d`, el mismo decoder que usan los navegadores) antes de dar el trabajo por bueno.
- Se recomprimieron además `marketing-digital-restaurantes-ecuador.avif` (1.2MB → 339KB) y `marketing-digital-consultorios-ecuador.avif` (1.2MB → 153KB), que estaban codificadas casi sin compresión.

### 10. Documentación de skills desactualizada (bug latente para contenido futuro)
`.claude/skills/copywriter/SKILL.md`, `.claude/docs/frontmatter-variables.md` y `.claude/assets/ejemplos/ejemplos.md` instruían a incluir `schema-article.html` (el duplicado eliminado en el punto 5) y `schema-faq.html` (**archivo que nunca existió** — habría roto el build de cualquier post nuevo que lo usara) al crear un post nuevo. `frontmatter-variables.md` también documentaba `canonical` como obligatorio en landings de ciudad con el mismo patrón sin barra final del punto 3. Los tres archivos se corrigieron para reflejar que `schema.html` se encarga de todo automáticamente y que `canonical` no debe agregarse en landings de ciudad.

## Ya resuelto sin acción de código
El informe de agosto reportaba 404 en `/blog/cuanto-cuesta-manejo-redes-sociales-ecuador/`. El post ya existe en el repo (commit del 2026-08-05, un día antes del crawl — no se había desplegado aún al momento de la auditoría). GSC confirma hoy "Discovered - currently not indexed" con el enlace interno correcto como referrer: Google ya lo descubrió, está en cola normal de rastreo.

## Verificación realizada
- Build local completo (`bundle exec jekyll build`) sin errores ni warnings tras cada tanda de cambios.
- `sitemap.xml` validado como XML bien formado.
- Cada `og:image` resuelto y confirmado contra archivo real en disco (home, 6 ciudades, 6 páginas de servicio, 2 categorías de blog, contacto, gracias, ambas páginas de autor, un post de ejemplo).
- Canonical con `/` final confirmado en las 10 páginas corregidas.
- Conteo de bloques `ld+json` confirmado (1 por post en vez de 2; LocalBusiness sin duplicar en las 4 ciudades).
- Los 7 archivos AVIF nuevos/recomprimidos decodificados de vuelta con `libdav1d` para confirmar validez real del archivo, no solo tamaño.

## Pendiente

1. **Nada de esto está desplegado todavía.** Todos los cambios son locales (working tree). Falta commit + push + build/deploy de GitHub Pages.
2. Tras el deploy: reenviar/re-inspeccionar en GSC las URLs tocadas (`GOOGLE_SEARCH_CONSOLE_INSPECT_URL`) y confirmar que Google ve el canonical y el og:image corregidos en producción.
3. `/instrucciones-rebuild/` (página de instrucciones de deploy, borrada del repo el 2026-06-02) ya devuelve 404 real en vivo, pero seguía marcada "Submitted and indexed" en GSC al momento de la auditoría (caché de un rastreo previo al borrado). Se desindexará solo con el próximo rastreo de Google; opcionalmente se puede acelerar con la herramienta de eliminación de URLs de GSC.
4. Validar el schema corregido con el Rich Results Test de Google **después** del deploy (la corrección de los duplicados debería resolver la mayoría de los "Schema.org validation error" del reporte original, pero no se validó contra el validador real de Google porque los cambios no están en producción).
5. Oportunidades de CTR detectadas vía GSC que **no son bugs técnicos** y quedan fuera de este trabajo: home (2333 impresiones/mes, 6 clics, posición 34), `/servicios/posicionamiento-web-seo/` (1423 impresiones, 0 clics, posición 41.7), `/blog/mejores-agencias-marketing-digital-ecuador/` (posición 66.8). Candidatas para un trabajo aparte con la skill `seo-onpage`.
6. La auditoría de imágenes responsive fue sistemática pero no 100% exhaustiva de cada imagen embebida en el cuerpo de cada post — se corrigieron todas las que aparecían en los 38 reportes originales más las que salieron durante la verificación cruzada.
