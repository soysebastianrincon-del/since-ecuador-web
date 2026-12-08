# Estado del proyecto Since Marketing Ecuador (since-ecuador)

> Actualizado: 2026-12-08 · último commit registrado: 5d95800

El sitio está en SEO continuo y sin cambios en páginas existentes desde el 28-nov, a la espera de medir la caída de noviembre (posición media 16,3 → 23,7). El 2-dic Julián decidió que el veredicto se da el 10-dic, igual que en Colombia. Después se migrará al tema compartido `since-tema`, una plantilla a la vez.

**8-dic, Ecuador como proyecto propio:** Julián decidió que cada sitio atiende solo su país (este deja Bogotá, Medellín, Cali, Venezuela y Panamá). Search Console no muestra penalización por duplicado: las 10 URL principales están indexadas con su canónica. El riesgo real son 6 servicios con el mismo slug y 46-63 % de texto igual con Colombia. Since respondió que quiere el mismo diseño en los tres países. Ficha nueva en `ficha.md`; estudio de keywords en `informes/2026-12-08-keywords-ecuador.md`; mercados y pedido en `~/dev/sitios/since-web/_plans/informes/`. Orden y plan: `~/dev/claude-personal/planes/2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md` (orden) y `2026-12-08-since-tres-proyectos-por-pais-plan.md` (plan, con la fase 4 corregida).

Antes de editar, lee `.claude/CLAUDE.md` (servicios, front matter, tono de marca y skills del repo). El sitio hermano es `~/dev/sitios/since-web` (Colombia); el sitio nuevo de México está en `~/dev/sitios/since-mexico`.

## agenciamarketingecuador.com en GitHub Pages con GitHub Actions

- **Repo y publicación:** `Klerpson/since-ecuador` (privado), rama `main`. Cada push corre `.github/workflows/publicar.yml`: Jekyll (Ruby 3.3, versión del `Gemfile.lock`), minifica el JS con esbuild 0.28.2, indexa con Pagefind 1.5.2 y publica en GitHub Pages. El dominio va en `CNAME` y en la configuración de Pages. Decisión de Julián (2-dic): pasará a Cloudflare Pages en la cuenta de Since, como Colombia y México, en un cambio aparte de cualquier lote de migración.
- **Redirecciones:** carpeta `_redirects/` (por ejemplo, `/servicios/creacion-audiovisual/` → redes sociales).
- **Medición:** GTM `GTM-KMQGBW4K` · GA4 `properties/525233801` · Search Console `https://agenciamarketingecuador.com/` (cuenta «seo») · Bing [confirmar]. `whatsapp_contact` se dispara al abrir WhatsApp desde el 18-nov (`d4a850d`). Hasta el 4-nov el aviso de cookies arrancaba en denegado: para comparar visitas con periodos anteriores, se usa Search Console.
- **Indexación:** `sitemap.xml` con `lastmod` real desde el 10-nov (`2a4edfc`); el aviso a buscadores sale de `~/dev/apps/indexar-clientes`. Informes automáticos: `informe-seo` (`clientes.since-ecuador`).
- **Canonical cruzado:** el post de Guayaquil de Colombia apunta a Ecuador (`/blog/agencia-marketing-digital-guayaquil-ecuador/`). En sentido contrario, `recursos-gratuitos.html` y `testimonios-de-clientes.html` de Ecuador apuntan a Colombia (comprobado el 2-dic). `/generador-link-whatsapp/` tiene canonical propio desde el 2-dic.

## En curso: 5 iniciativas; esperan el veredicto del 10-dic

| Iniciativa | Estado | Siguiente paso | Documento |
|---|---|---|---|
| Caída de noviembre | Diagnosticada el 28-nov. Veredicto el 10-dic (decisión de Julián, 2-dic) | Lectura preliminar el 3-dic; veredicto el 10-dic con la ventana del 2 al 8-dic | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| Gaps TF-IDF y bloques de páginas en otros idiomas | Pendiente; SERP y TF-IDF repetidos el 2-dic, los cambios esperan el veredicto | Un tipo de cambio por página y como máximo un tercio de las páginas con clics a la vez. 10 tarjetas en Trello (etiqueta Since Ecuador) | mismo plan y `planes/2026-12-02-gaps-tfidf-serp-refrescadas.md` |
| Estrategias del 5-nov (herramientas nuevas) | Sin aval registrado de Julián. Primera jugada publicada: `/generador-link-whatsapp/` (30-nov, `c8170b8`, y ajuste de Camilo el 1-dic, `1df5d5d`) | Que Julián apruebe o descarte las demás | `planes/2026-11-05-resumen-estrategias-since.md` |
| Migración al tema compartido `since-tema` | Sin empezar. Solo cambia la presentación (URL, title, description, H1, contenido, schema y enlaces se quedan igual), por plantilla y en lotes medidos 28 días. El 8-dic Since confirmó el mismo diseño en los tres países | Inventario hecho el 2-dic; Julián decide D1 a D4; paleta nueva en el pendiente 6 | `~/dev/sitios/since-web/_plans/planes/2026-12-02-requisitos-migracion-tema.md` |
| Ecuador como proyecto propio (fases 0 y 1 hechas el 8-dic) | Ficha y estudio de keywords de Ecuador listos (GSC con 399 clics en 91 días, Ubersuggest `locId` 2218). Falta el SERP local (casilla 4) | Fases 2 y 3 después del veredicto del 10-dic | `informes/2026-12-08-keywords-ecuador.md`, `~/dev/sitios/since-web/_plans/informes/2026-12-08-mercados.md` |

## Pendientes nuestros: 8

1. **`/generador-link-whatsapp/` se publicó dentro de la ventana de medición** (30-nov y 1-dic) y su canonical se corrigió el 2-dic (apuntaba a una URL de Colombia que da 404). Es una URL nueva, permitida por el plan del 28-nov; al medir, se anota como factor. Está en el sitemap; [confirmar] que `indexar-clientes` la avise.
2. **Los cambios del 24 y 25-nov** (`acf3ebb` guía de costos, `bab0dc6` paquete Saturno) también caen en la ventana: se anotan como factor al medir.
3. **2026-12-09, SERP local de Ecuador y de Colombia** (`seo-serp`, casilla 4 de la orden, con el cupo de Ubersuggest renovado; reemplaza el refresco de SERP anteriores al update): 15 consultas en la sección 5 del estudio de Ecuador. Salida: un informe de SERP de Ecuador en `informes/`.
4. **Pedido a Since en 11 tandas:** listo y sin enviar en `~/dev/sitios/since-web/_plans/informes/2026-12-08-pedido-since.md`. La tanda 1 lleva las 4 preguntas que frenan la reescritura de Ecuador (video, planes y precios de redes, Ads y branding, casos).
5. **Fase 2, después del veredicto del 10-dic** y con `eq-guardian` por URL, por lotes medidos a 28 días. Lote 1: los 6 servicios y `servicios.html` con keyword de Ecuador, USD y ciudades ecuatorianas, meta de similitud menor a 0,30 con Colombia (mercados §5). Lote 2: recuperar `/blog/cuanto-cuesta-marketing-digital-ecuador/` (de 169 a 98 clics), resolver la canibalización de «agencia de marketing digital» entre la home, `/marketing-digital-quito/` y `/blog/mejores-agencias-marketing-digital-ecuador/`, y decidir `autor/julian-franco` y `landing-leadsy`. Schema `ProfessionalService` con `areaServed: EC`.
6. **Fase 3, hreflang** `es-EC` con `es-CO`, `es-MX` y `x-default` en home y servicios, después de la fase 2 (mercados §3). **Fase 4, tema compartido con la paleta nueva** (logo amarillo y blanco sobre fondo negro, menú y página en blanco, separadores plateados, pie negro) y quitar el naranja `#f59e0b` de `css/pages.css`.
7. **Corregir el mercado viejo** (lista en mercados §8.2): `.claude/CLAUDE.md` (Colombia, Venezuela y Panamá como mercado secundario), `_includes/schema.html` (`areaServed`), `<html lang="es">` a `es-EC`, `humans.txt` y `llms.txt`. De la ficha: el video que prometen los planes de redes (`_servicios/administracion-redes-sociales.html` y el kit comercial), `{{site.nit}}` sin definir en `aviso-legal.md` y `terminos-condiciones.md`, y la dirección de Bogotá en mapa y schema.
8. Sección «presencia internacional» en la home y /nosotros/ (demo del 2-dic: https://claude.ai/artifact/64qRWUhJcVVzcSGqeaa8jv): replantear porque Since pidió que cada sitio se presente como agencia de su país.

## Pendientes de Since: 6 datos, dentro del pedido de 11 tandas

1. Cómo se factura y se paga desde Ecuador.
2. A nombre de quién quedan dominio, hosting y cuentas.
3. Costo de renovación anual de una web.
4. Nombre, cargo y años de quien hace SEO.
5. RUC o NIT que factura.
6. Lista de planes de redes nuevos: Since retiró el plan más pequeño ($180) y el «desde» pasa al siguiente.

La permanencia ya no se pregunta: el kit del 2026-10-08 confirmó mes a mes, sin permanencia y sin penalización.

## Pendientes de Julián: 5 decisiones

1. El sí y las fechas para enviar el pedido a Since.
2. **Casos de Venezuela** en el sitio de Ecuador (Haskell Venezuela, Dr. Edgar Chávez): se muestran o se enlazan al sitio de Colombia (mercados §8.2).
3. **Autores** (`autor/julian-franco`): canonical hacia Colombia con el mismo `@id` de `Person` (opción A, la propuesta) o texto propio con datos de Since (opción B).
4. **Oficina de Bogotá** en mapa y schema de Ecuador, y testimonios propios de Ecuador (hoy canonical cruzado a Colombia): mantener o quitar (mercados §8.2, filas 11 y 12).
5. **Precios de web y SEO de 2027:** Since pidió que el equipo los proponga. Julián decide si se suma un estudio de precios al trabajo del 9-dic.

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
| `ficha.md` | Ficha del cliente para Ecuador (8-dic) |
| `informes/` | Kit comercial de Ecuador (8-oct) y estudio de keywords de Ecuador (8-dic) |
| `archivo/` | Auditorías y planes ejecutados de agosto a noviembre |
| `material/` | Lo que envíe Since; fuera de git |
