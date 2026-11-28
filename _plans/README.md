# _plans/ — Bitácora del proyecto

Esta carpeta es el historial documentado de auditorías, decisiones técnicas y trabajos de fondo sobre el sitio. **No es configuración de Claude Code** (eso vive en `.claude/`, que se mantiene enfocado solo en skills, agentes y referencias de maquetación/redacción) — es documentación de proyecto para cualquiera (humano o IA) que necesite entender *por qué* el sitio está como está.

## Convención

Cada entrada de trabajo relevante (auditoría, migración, decisión de arquitectura, incidente) se documenta en un archivo:

```
YYYY-MM-DD-tema-corto.md
```

Una entrada debe registrar, como mínimo:

- **Contexto** — qué la originó (pedido del usuario, informe externo, incidente detectado)
- **Hallazgos** — qué se encontró, con evidencia (verificación en vivo, no solo lo que dijo un reporte)
- **Acciones** — qué se cambió, en qué archivos, y por qué
- **Pendientes** — qué queda abierto y por qué no se resolvió en esa entrada

Los reportes crudos de herramientas externas (CSVs, exports de auditorías SEO, etc.) **no se conservan indefinidamente** una vez procesados — se extrae lo accionable a una entrada de bitácora legible y se descarta el archivo original. El valor está en la síntesis, no en la data cruda repetida.

## Índice de entradas

| Fecha | Entrada | Resumen |
| --- | --- | --- |
| 2026-08-31 | [2026-08-31-auditoria-seo-tecnico.md](2026-08-31-auditoria-seo-tecnico.md) | Auditoría técnica SEO (38 reportes del 8-ago verificados contra repo + Google Search Console en vivo) y corrección de bugs de plantilla, schema duplicado, imágenes rotas y documentación de skills desactualizada |
| 2026-08-31 | [2026-08-31-plan-optimizacion-onpage-ctr.md](2026-08-31-plan-optimizacion-onpage-ctr.md) | Plan de optimización on-page (sin ejecutar) para home, `/servicios/posicionamiento-web-seo/` y el post de "mejores agencias" — diagnóstico con datos de GSC a nivel de query, no solo de página |
| 2026-09-17 | [sofi/fase-3-javascript-tbt.md](sofi/fase-3-javascript-tbt.md) | Fase 3 del plan de Sofi (JS/TBT): se quitó `_includes/scripts.html` (duplicaba todo lo que ya hacía `js/code.js`), `astronauts.js`/`lordicon.js` pasaron a cargar solo donde se usan, `WhatsAppModule` dejó de pisar el mensaje real de WhatsApp, y `.animate-element` respeta `prefers-reduced-motion` y se anima una sola vez |
| 2026-09-17 | [sofi/fase-4-verificacion-monitoreo.md](sofi/fase-4-verificacion-monitoreo.md) | Fase 4 del plan de Sofi (verificación): 3 duplicados y 7 imágenes rotas corregidos en `sitemap.xml`, `html-validate` como alternativa local al validador W3C (124→61 hallazgos, con `<main>` duplicado, botones sin `type`, `<style>` inválido en `<body>` y `<p><blockquote>` inválido corregidos), 9 imágenes `jpg:` rotas regeneradas. Lighthouse local y todo lo que depende de deploy/Search Console quedan bloqueados y documentados como pendientes |
| 2026-09-17 | [2026-09-17-informe-ejecutivo-seo-tecnico-fases-0-4.md](2026-09-17-informe-ejecutivo-seo-tecnico-fases-0-4.md) | **Informe ejecutivo para revisión externa** (jefe/master SEO) de todo el trabajo de las Fases 0–4: qué se midió, qué se corrigió y por qué, cómo se verificó cada cambio con datos reales, y qué falta para cerrar el ciclo (deploy, Search Console, GTM). Punto de referencia único para no repetir este trabajo en el futuro |
| 2026-09-23 | [2026-09-23-auditoria-content-freshness.md](2026-09-23-auditoria-content-freshness.md) | Auditoría de Content Freshness: 21 de 36 posts sin schema FAQPage y sin `last_modified_at` (mismo backlog, oct-2025 a abr-2026), landings de ciudad casi aisladas de enlazado de contenido, `/servicios/creacion-audiovisual/` es un redirect sin página real pese a tener tráfico, canibalización de queries de precio entre un post genérico y 6 posts específicos, y dos URLs indexadas que ya no existen en el repo. Plan decidido y **ejecutado el mismo día** (los 8 hallazgos — ver sección "Ejecución" al final del documento), sin tocar ningún precio publicado; pendiente de revisión y deploy por Sofi |
| 2026-09-23 | [2026-09-23-informe-ejecutivo-content-freshness.md](2026-09-23-informe-ejecutivo-content-freshness.md) | **Informe ejecutivo para revisión externa** (jefe) de la auditoría de Content Freshness: qué se encontró, qué se corrigió y con qué objetivo, en lenguaje no técnico. Complementa (no reemplaza) el detalle técnico de `2026-09-23-auditoria-content-freshness.md` |
| 2026-09-26 | [2026-09-26-revision-visibilidad-organica.md](2026-09-26-revision-visibilidad-organica.md) | Réplica del diagnóstico de since-web: en GSC no hay caída (clics estables); GA4 subreporta desde el 2026-05-29 por Consent Mode (corregido); `redirect_from` sin plugin (404 en una URL, corregido con stub); creación audiovisual y sus 2 posts retirados con redirección a redes; precios alineados a las páginas de servicio; home con FAQPage, precios y casos enlazados; `/ciudades/` y `/sectores/`; anchors a la home variados |
| 2026-10-08 | [2026-10-08-objecion-colombia-presencial.md](2026-10-08-objecion-colombia-presencial.md) | Ecuador no cierra ventas por dos objeciones (equipo en Colombia, grabación presencial): nueva `/como-trabajamos/`, bloque `equipo-remoto` en home, 6 ciudades, redes y B2B, contacto reescrito sin promesas insostenibles, schema con dirección de Bogotá, `data-location` en CTAs y kit comercial en `2026-10-08-kit-comercial-ecuador.md` |
| 2026-11-28 | [2026-11-28-since-colombia-caida-core-update-y-gaps-tfidf.md](2026-11-28-since-colombia-caida-core-update-y-gaps-tfidf.md) | Mismo análisis para agenciasincemarketing.com (posición 21,7 → 30,8, gaps TF-IDF en 7 páginas y 9 tarjetas de Trello). Vive aquí porque `_plans` está en `.gitignore` en since-web |
| 2026-11-28 | [2026-11-28-caida-core-update-y-gaps-tfidf.md](2026-11-28-caida-core-update-y-gaps-tfidf.md) | Caída de noviembre (posición 16,3 → 23,7) fechada por página, cambios propios del 6 y 9-nov que se pisan con el core update, gaps TF-IDF frente al top 10 en 4 páginas y bloques de páginas en inglés, portugués, alemán y francés que faltan; sin cambios en el sitio |
| 2026-11-07 | [2026-11-07-encabezados-con-keyword.md](2026-11-07-encabezados-con-keyword.md) | Encabezados H1–H3 con keyword distinta por URL en 54 archivos (191 cambios): sin "Por qué elegir", "¿Listo…?", "Servicios relacionados:" ni ofertas gratis; "marketing médico" y "asesor SEO" fuera de los encabezados |
| 2026-11-05 | [2026-11-05-resumen-estrategias-since.md](2026-11-05-resumen-estrategias-since.md) | Resumen para aprobación de las 13 jugadas para atraer, convertir y vender (generador de link de WhatsApp, cotizador, auditoría en video, demo del agente IA) y su orden a 90 días; pendiente de aval |
| 2026-11-05 | [2026-11-05-estudio-estrategias-eeuu-ecuador-v2.md](2026-11-05-estudio-estrategias-eeuu-ecuador-v2.md) | Estudio completo de las 13 jugadas de agencias de EE. UU. y España, con demanda en Ecuador (Ubersuggest), plan de 90 días y fuentes; amplía el estudio de gaps |
| 2026-11-05 | [2026-11-05-estudio-gaps-contenido-interactivo.md](2026-11-05-estudio-gaps-contenido-interactivo.md) | Primer estudio: gaps frente a la competencia de Ecuador y 5 herramientas interactivas (generador de link de WhatsApp con 4.400 búsquedas/mes, cotizador, quiz, estudio de horarios, informe de pymes) |
