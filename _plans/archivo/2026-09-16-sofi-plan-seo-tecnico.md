> Estado: ejecutado en código (2026-09-17). Plan de Sofi. Lo que dependía del deploy y de Search Console (re-medición con datos de campo) no quedó registrado [confirmar].

# Plan de ejecución — SEO técnico (auditoría Lighthouse)

**Fecha:** 2026-09-16
**Autora:** Sofi
**Estado:** Fases 0, 1, 2 y 3 ejecutadas en código (2026-09-17) — CLS/LCP/HTML/schema/JS corregidos en fuente. Fase 4 ejecutada (2026-09-17): sitemap sin duplicados ni imágenes rotas, HTML validado con `html-validate` local (124→61 hallazgos, los accionables corregidos), 9 imágenes `jpg:` rotas regeneradas. Pendiente re-medición real con datos de campo (requiere deploy o Lighthouse local — ambos bloqueados en este entorno), decisión de contenido sobre un post (Fase 2.2), decisión sobre el GTM, la mención de LordIcon en `aviso-legal.md` y los ids de heading numéricos de un post (Fase 3.4 y 4.1c), y limpieza opcional de código muerto (**ya hecha:** 5 archivos sin uso real borrados el 2026-09-17, ver Fase 4.6)
**Fuente:** `lighthouse-report-agenciamarketingecuador.com.csv` (69 URLs, Lighthouse lab), verificado contra el código del repo (commit `73a40e9`) y contra un PageSpeed móvil de la home vía Ubersuggest.

## Alcance

Solo SEO técnico: rendimiento / Core Web Vitals, HTML válido, rastreo, indexación, sitemap, canonical y datos estructurados.

**Fuera de alcance (a propósito):**

- `<title>` y `meta description`: el CSV marca 21 "Título muy largo" y 1 "Meta description corta". **No se tocan.**
- Contenido escaso en `/blog/categoria/casos-estudio/` (262 palabras): es on-page, no técnico.
- `noindex, follow` en las 4 páginas legales (SEO 61–69): es intencional, no se corrige.

## Qué NO se repite (ya hecho en `_plans/archivo/2026-08-31-auditoria-seo-tecnico.md`)

Canonical sin barra final en 10 landings, og:image/sitemap con imágenes inexistentes, BlogPosting y LocalBusiness JSON-LD duplicados, categorías huérfanas, imágenes rotas, `hero` sin `/` inicial en categorías, página con meta-refresh en el sitemap. Tampoco se proponen 301 de servidor (GitHub Pages no los soporta; el meta-refresh de `_layouts/redirections.html` es la técnica correcta).

La sección "Links rotos" del CSV viene vacía: no hay 404 internos reportados.

## Resumen de la auditoría (datos del CSV)

| Métrica (69 URLs) | Valor | Lectura |
| --- | --- | --- |
| Performance | 35–94; 68 de 69 por debajo de 75 | Problema principal |
| CLS | 0.82–1.31 en 66 de 69 URLs | Umbral "malo" es > 0.25. Patrón de plantilla, no de página |
| LCP | 1.9 s – 7.2 s; 14 URLs ≥ 4.5 s | Correlaciona con el peso del hero de los posts |
| TBT | 0 – 820 ms | JS inline y animaciones en hilo principal |
| Accesibilidad | 90–100 | Bien |
| Best Practices | 96 (excepto `/servicios/agente-ia-ventas/`: 75) | Un caso aislado |
| SEO | 92 en todas las indexables (85 en `/blog/cuanto-cuesta-google-ads-ecuador/`, canonical hacia otra URL) | Una misma auditoría falla en toda la plantilla |

**Alerta de datos:** PageSpeed móvil de la home (Ubersuggest) da **CLS 0.000 y LCP 2.0 s**, contra CLS 1.005 y LCP 3.9 s en el CSV. Por eso la Fase 0 valida con datos de campo antes de tocar código.

## Fases

| Fase | Archivo | Prioridad | Esfuerzo estimado |
| --- | --- | --- | --- |
| 0 | [fase-0-validacion.md](2026-09-17-sofi-fase-0-validacion.md) | Bloqueante | 1–2 h |
| 1 | [fase-1-core-web-vitals.md](2026-09-17-sofi-fase-1-core-web-vitals.md) | Crítica | 4–6 h |
| 2 | [fase-2-html-rastreo-indexacion.md](2026-09-17-sofi-fase-2-html-rastreo-indexacion.md) | Alta | 3–4 h |
| 3 | [fase-3-javascript-tbt.md](2026-09-17-sofi-fase-3-javascript-tbt.md) | Media | 3–5 h |
| 4 | [fase-4-verificacion-monitoreo.md](2026-09-17-sofi-fase-4-verificacion-monitoreo.md) | Cierre | 1–2 h |

## Reglas de ejecución

1. Una fase por rama/commit, con `bundle exec jekyll build` limpio antes de cada commit.
2. Ningún hallazgo marcado **"verificar"** se corrige sin confirmar primero la causa (PSI, DevTools o GSC).
3. HTML semántico y accesible, CSS reutilizable (sin estilos sueltos por página), JS que no bloquee el render.
4. Al terminar cada fase, anotar en su archivo la sección **Ejecución** (qué cambió, archivos, verificación) y actualizar el índice de `_plans/README.md`.
