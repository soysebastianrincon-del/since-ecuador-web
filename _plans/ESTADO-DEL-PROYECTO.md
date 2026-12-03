# Estado del proyecto Since Marketing Ecuador (since-ecuador)

> Actualizado: 2026-12-02 · último commit registrado: b707ae6

El sitio está en SEO continuo y sin cambios en páginas existentes desde el 28-nov, a la espera de medir la caída de noviembre (posición media 16,3 → 23,7). El 2-dic Julián decidió que el veredicto se da el 10-dic, igual que en Colombia. Después se migrará al tema compartido `since-tema`, una plantilla a la vez.

Antes de editar, lee `.claude/CLAUDE.md` (servicios, front matter, tono de marca y skills del repo). El sitio hermano es `~/dev/sitios/since-web` (Colombia); el sitio nuevo de México está en `~/dev/sitios/since-mexico`.

## agenciamarketingecuador.com en GitHub Pages con GitHub Actions

- **Repo y publicación:** `Klerpson/since-ecuador` (privado), rama `main`. Cada push corre `.github/workflows/publicar.yml`: Jekyll (Ruby 3.3, versión del `Gemfile.lock`), minifica el JS con esbuild 0.28.2, indexa con Pagefind 1.5.2 y publica en GitHub Pages. El dominio va en `CNAME` y en la configuración de Pages. Decisión de Julián (2-dic): pasará a Cloudflare Pages en la cuenta de Since, como Colombia y México, en un cambio aparte de cualquier lote de migración.
- **Redirecciones:** carpeta `_redirects/` (por ejemplo, `/servicios/creacion-audiovisual/` → redes sociales).
- **Medición:** GTM `GTM-KMQGBW4K` · GA4 `properties/525233801` · Search Console `https://agenciamarketingecuador.com/` (cuenta «seo») · Bing [confirmar]. `whatsapp_contact` se dispara al abrir WhatsApp desde el 18-nov (`d4a850d`). Hasta el 4-nov el aviso de cookies arrancaba en denegado: para comparar visitas con periodos anteriores, se usa Search Console.
- **Indexación:** `sitemap.xml` con `lastmod` real desde el 10-nov (`2a4edfc`); el aviso a buscadores sale de `~/dev/apps/indexar-clientes`. Informes automáticos: `informe-seo` (`clientes.since-ecuador`).
- **Canonical cruzado:** el post de Guayaquil de Colombia apunta a Ecuador (`/blog/agencia-marketing-digital-guayaquil-ecuador/`). En sentido contrario, `recursos-gratuitos.html` y `testimonios-de-clientes.html` de Ecuador apuntan a Colombia (comprobado el 2-dic). `/generador-link-whatsapp/` tiene canonical propio desde el 2-dic.

## En curso: 4 iniciativas; esperan el veredicto del 10-dic

| Iniciativa | Estado | Siguiente paso | Documento |
|---|---|---|---|
| Caída de noviembre | Diagnosticada el 28-nov. Veredicto el 10-dic (decisión de Julián, 2-dic) | Lectura preliminar el 3-dic; veredicto el 10-dic con la ventana del 2 al 8-dic | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| Gaps TF-IDF y bloques de páginas en otros idiomas | Pendiente; SERP y TF-IDF repetidos el 2-dic, los cambios esperan el veredicto | Un tipo de cambio por página y como máximo un tercio de las páginas con clics a la vez. 10 tarjetas en Trello (etiqueta Since Ecuador) | mismo plan y `planes/2026-12-02-gaps-tfidf-serp-refrescadas.md` |
| Estrategias del 5-nov (herramientas nuevas) | Sin aval registrado de Julián. Primera jugada publicada: `/generador-link-whatsapp/` (30-nov, `c8170b8`, y ajuste de Camilo el 1-dic, `1df5d5d`) | Que Julián apruebe o descarte las demás | `planes/2026-11-05-resumen-estrategias-since.md` |
| Migración al tema compartido `since-tema` | Sin empezar. Solo cambia la presentación (URL, title, description, H1, contenido, schema y enlaces se quedan igual), por plantilla y en lotes medidos 28 días | Inventario hecho el 2-dic; Julián decide D1 a D4 | `~/dev/sitios/since-web/_plans/planes/2026-12-02-requisitos-migracion-tema.md` |

## Pendientes nuestros: 4

1. **`/generador-link-whatsapp/` se publicó dentro de la ventana de medición** (30-nov y 1-dic) y su canonical se corrigió el 2-dic (apuntaba a una URL de Colombia que da 404). Es una URL nueva, permitida por el plan del 28-nov; al medir, se anota como factor. Está en el sitemap; [confirmar] que `indexar-clientes` la avise.
2. **Los cambios del 24 y 25-nov** (`acf3ebb` guía de costos, `bab0dc6` paquete Saturno) también caen en la ventana: se anotan como factor al medir.
3. Refrescar las SERP de Ubersuggest antes de editar (varias son anteriores al update).
4. Sección «presencia internacional» en la home y /nosotros/, como componente del tema, después del veredicto (demo aprobada el 2-dic: https://claude.ai/artifact/64qRWUhJcVVzcSGqeaa8jv).

## Pendientes de Since: 6 datos (pedidos el 2026-11-28)

1. Cómo se factura y se paga desde Ecuador.
2. A nombre de quién quedan dominio, hosting y cuentas.
3. Permanencia mínima y aviso.
4. Costo de renovación anual de una web.
5. Nombre, cargo y años de quien hace SEO.
6. RUC o NIT que factura.

## Mediciones con fecha

| Fecha | Qué se mide | Dónde queda |
|---|---|---|
| 2026-12-03 | Lectura preliminar, sin veredicto: 25-nov a 1-dic contra 26-oct a 1-nov y 2 a 8-nov. Cae en los 7 días posteriores al core update de noviembre (terminó el 24-nov) | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| 2026-12-10 | **Veredicto de la caída**: ventana del 2 al 8-dic contra las mismas bases. Solo vale si el «December 2026 core update» (preanunciado el 24-nov) no empezó antes del 8-dic | mismo plan |

## Mapa de `_plans`

| Ruta | Para qué sirve |
|---|---|
| `HISTORIAL.md` | Una entrada por sesión, lo nuevo al final. Lo anterior al 2-dic está en `git log` y en `archivo/` |
| `planes/` | Caída de noviembre (28-nov) y los tres estudios de estrategias del 5-nov |
| `estrategia/` | Clusters de contenido (jun) y mapa de keywords y subtítulos por URL (28-sep) |
| `informes/` | Kit comercial de Ecuador (8-oct) |
| `archivo/` | Auditorías y planes ejecutados de agosto a noviembre |
| `material/` | Lo que envíe Since; fuera de git |
