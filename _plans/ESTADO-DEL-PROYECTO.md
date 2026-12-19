# Estado del proyecto Since Marketing Ecuador (since-ecuador)

> Actualizado: 2026-12-15 · rediseño con `since-tema` v0.5.0 y fase 2 publicados (ver HISTORIAL del 15-dic)

El sitio está en SEO continuo y sin cambios en páginas existentes desde el 28-nov, a la espera de medir la caída de noviembre (posición media 16,3 → 23,7). El 2-dic Julián decidió que el veredicto se da el 10-dic, igual que en Colombia. Después se migrará al tema compartido `since-tema`, una plantilla a la vez.

**8-dic, Ecuador como proyecto propio:** Julián decidió que cada sitio atiende solo su país (este deja Bogotá, Medellín, Cali, Venezuela y Panamá). Search Console no muestra penalización por duplicado: las 10 URL principales están indexadas con su canónica. El riesgo real son 6 servicios con el mismo slug y 46-63 % de texto igual con Colombia. Since respondió que quiere el mismo diseño en los tres países. Respuestas de Julián de las 14:41: ningún país incluye video, se retira toda oferta gratis, la trayectoria pasa a «más de 100 empresas», Julián es el asociado profesional que gerencia la web y el SEO (el sitio enlaza a juli.com.co y sus precios de web y SEO son los de juli), la dirección de Bogotá sale del sitio y Ecuador enlaza a Colombia y México como sedes aparte. Los cambios de sitio están en `~/dev/sitios/since-web/_plans/informes/2026-12-08-fichas-hallazgos.md` y esperan el veredicto del 10-dic. Ficha nueva en `ficha.md`; estudio de keywords en `informes/2026-12-08-keywords-ecuador.md`; mercados y pedido en `~/dev/sitios/since-web/_plans/informes/`. Orden y plan: `~/dev/claude-personal/planes/2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md` (orden) y `2026-12-08-since-tres-proyectos-por-pais-plan.md` (plan, con la fase 4 corregida).

Antes de editar, lee `.claude/CLAUDE.md` (servicios, front matter, tono de marca y skills del repo). El sitio hermano es `~/dev/sitios/since-web` (Colombia); el sitio nuevo de México está en `~/dev/sitios/since-mexico`.

## agenciamarketingecuador.com en GitHub Pages con GitHub Actions

- **Repo y publicación:** `Klerpson/since-ecuador` (privado), rama `main`. Cada push corre `.github/workflows/publicar.yml`: Jekyll (Ruby 3.3, versión del `Gemfile.lock`), minifica el JS con esbuild 0.28.2, indexa con Pagefind 1.5.2 y publica en GitHub Pages. El dominio va en `CNAME` y en la configuración de Pages. Decisión de Julián (2-dic): pasará a Cloudflare Pages en la cuenta de Since, como Colombia y México, en un cambio aparte de cualquier lote de migración.
- **Dónde se trabaja (Julián, 2026-12-16):** directo en `main`, sin ramas de vista previa. El 16-dic se unió `main` con el documento «Webs since.pdf», sin permanencia y la home sin tabla de precios (`8f88513`, en vivo); la rama `respaldo-antes-de-main-2026-12-16` guarda lo anterior a la unión.
- **Redirecciones:** carpeta `_redirects/` (por ejemplo, `/servicios/creacion-audiovisual/` → redes sociales).
- **Medición:** GTM `GTM-KMQGBW4K` · GA4 `properties/525233801` · Search Console `https://agenciamarketingecuador.com/` (cuenta «seo») · Bing [confirmar]. `whatsapp_contact` se dispara al abrir WhatsApp desde el 18-nov (`d4a850d`). Hasta el 4-nov el aviso de cookies arrancaba en denegado: para comparar visitas con periodos anteriores, se usa Search Console. **Desde el 2026-12-14 (`45eafb0`):** GTM solo carga en `agenciamarketingecuador.com`; falta la excepción de host en el contenedor (https://trello.com/c/LGyHiMC7).
- **Medición propia de Sebastián (2026-12-18, `0eb5708`):** `_includes/medicion-sebastian.html`, fuera de GTM: GA4 `G-8TCL7QK065` (cuenta «Since» de soysebastianrincon@gmail.com), pixel de Meta `1207841428249915` («Pixel Since Ecuador», portafolio SINCE Colombia, sin cuenta publicitaria) y Clarity `zv8smcm3mz`. Pixel solo con «Aceptar todas»; Clarity salvo «Solo esenciales». Reenvía `whatsapp_contact`, `contact_click`, `generate_lead` y `tool_use` al GA4 propio, y al pixel como Contact o Lead. Search Console: Sebastián verificado como propietario con `google924491f45c27ee43.html` en la raíz (no borrarlo).
- **Página nueva 2026-12-18 (`db4ae59`):** `/servicios/agencia-ecommerce-shopify/` para «agencia de ecommerce» (152 impr. en 28 días, pos 49, sin página propia). Enlazada desde menú, `/servicios/` y la sección de ecommerce de diseño web. Indexación pedida en Search Console el 18-dic. Primera lectura: 2027-01-08. Plan SEO de Sebastián: https://claude.ai/artifact/7jJjniDJuk8XcNMcJ46xc8
- **Indexación:** `sitemap.xml` con `lastmod` real desde el 10-nov (`2a4edfc`); el aviso a buscadores sale de `~/dev/apps/indexar-clientes`. Informes automáticos: `informe-seo` (`clientes.since-ecuador`).
- **Canonical cruzado:** el post de Guayaquil de Colombia apunta a Ecuador (`/blog/agencia-marketing-digital-guayaquil-ecuador/`). En sentido contrario, `recursos-gratuitos.html` y `testimonios-de-clientes.html` de Ecuador apuntan a Colombia (comprobado el 2-dic). `/generador-link-whatsapp/` tiene canonical propio desde el 2-dic.
- **Último despliegue:** 2026-12-17 · commit b110617 · Actions «publicar» en verde · https://agenciamarketingecuador.com/servicios/creacion-paginas-web/ sin precios de Juli

## En curso: 5 iniciativas; esperan el veredicto del 10-dic

| Iniciativa | Estado | Siguiente paso | Documento |
|---|---|---|---|
| Caída de noviembre | Veredicto del 10-dic: sin recuperación de posición (impresiones +54 %); sin reversiones en Ecuador | Ninguno propio; las reversiones de Colombia se miden el 2027-01-07 | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| Gaps TF-IDF y bloques de páginas en otros idiomas | Pendiente; SERP y TF-IDF repetidos el 2-dic, los cambios esperan el veredicto | Un tipo de cambio por página y como máximo un tercio de las páginas con clics a la vez. 10 tarjetas en Trello (etiqueta Since Ecuador) | mismo plan y `planes/2026-12-02-gaps-tfidf-serp-refrescadas.md` |
| Estrategias del 5-nov (herramientas nuevas) | Sin aval registrado de Julián. Primera jugada publicada: `/generador-link-whatsapp/` (30-nov, `c8170b8`, y ajuste de Camilo el 1-dic, `1df5d5d`) | Que Julián apruebe o descarte las demás | `planes/2026-11-05-resumen-estrategias-since.md` |
| Migración al tema compartido `since-tema` | **Hecha el 15-dic (Julián: «de una vez»).** Home, hub, 7 servicios, contacto y nosotros con componentes (`tema: componentes`); el resto con la piel `compat`. Antes: Solo cambia la presentación (URL, title, description, H1, contenido, schema y enlaces se quedan igual), por plantilla y en lotes medidos 28 días. El 8-dic Since confirmó el mismo diseño en los tres países | Inventario hecho el 2-dic; Julián decide D1 a D4; paleta nueva en el pendiente 6 | `~/dev/sitios/since-web/_plans/planes/2026-12-02-requisitos-migracion-tema.md` |
| Ecuador como proyecto propio (fases 0 y 1 hechas el 8-dic) | Ficha y estudio de keywords de Ecuador listos (GSC con 399 clics en 91 días, Ubersuggest `locId` 2218). Falta el SERP local (casilla 4) | Fases 2 y 3 después del veredicto del 10-dic | `informes/2026-12-08-keywords-ecuador.md`, `~/dev/sitios/since-web/_plans/informes/2026-12-08-mercados.md` |

## Pendientes nuestros: 12

1. **`/generador-link-whatsapp/` se publicó dentro de la ventana de medición** (30-nov y 1-dic) y su canonical se corrigió el 2-dic (apuntaba a una URL de Colombia que da 404). Es una URL nueva, permitida por el plan del 28-nov; al medir, se anota como factor. Está en el sitemap; [confirmar] que `indexar-clientes` la avise.
2. **Los cambios del 24 y 25-nov** (`acf3ebb` guía de costos, `bab0dc6` paquete Saturno) también caen en la ventana: se anotan como factor al medir.
3. **2026-12-09, SERP local de Ecuador y de Colombia** (`seo-serp`, casilla 4 de la orden, con el cupo de Ubersuggest renovado; reemplaza el refresco de SERP anteriores al update): 15 consultas en la sección 5 del estudio de Ecuador. Salida: un informe de SERP de Ecuador en `informes/`.
4. **Pedido a Since reducido** a los datos que siguen abiertos (planes de redes nuevos, precio de Marketing B2B y otros clientes de Ecuador): lo reescribe `cli-pedidos` en `~/dev/sitios/since-web/_plans/informes/2026-12-08-pedido-since.md`. Espera el sí y las fechas de Julián. La pregunta del video ya está respondida: ningún país lo incluye.
5. **Fase 2: lote 1 hecho el 15-dic** (home, hub, 7 servicios, contacto y nosotros; similitud con Colombia ≤ 0,12; `areaServed` solo EC). Queda el lote 2: y con `eq-guardian` por URL, por lotes medidos a 28 días. Lote 1: los 6 servicios y `servicios.html` con keyword de Ecuador, USD y ciudades ecuatorianas, meta de similitud menor a 0,30 con Colombia (mercados §5). Lote 2: recuperar `/blog/cuanto-cuesta-marketing-digital-ecuador/` (de 169 a 98 clics), resolver la canibalización de «agencia de marketing digital» entre la home, `/marketing-digital-quito/` y `/blog/mejores-agencias-marketing-digital-ecuador/`, y decidir `autor/julian-franco` y `landing-leadsy`. Schema `ProfessionalService` con `areaServed: EC`.
6. **Fase 3, hreflang** `es-EC` con `es-CO`, `es-MX` y `x-default` en home y servicios, después de la fase 2 (mercados §3). **Fase 4, tema compartido con la paleta nueva** (logo amarillo y blanco sobre fondo negro, menú y página en blanco, separadores plateados, pie negro) y quitar el naranja `#f59e0b` de `css/pages.css`.
7. **Mercado viejo: hecho el 15-dic** salvo `.claude/CLAUDE.md`, `<html lang>`, `humans.txt` y el canonical de `recursos-gratuitos` a Colombia. Lista original: (lista en mercados §8.2): `.claude/CLAUDE.md` (Colombia, Venezuela y Panamá como mercado secundario), `_includes/schema.html` (`areaServed`), `<html lang="es">` a `es-EC`, `humans.txt` y `llms.txt`. De la ficha: el video que prometen los planes de redes (`_servicios/administracion-redes-sociales.html` y el kit comercial), `{{site.nit}}` sin definir en `aviso-legal.md` y `terminos-condiciones.md`, y la dirección de Bogotá en mapa y schema.
8. **Hecho el 15-dic** (Colombia enlazada como sede aparte; México sin enlace hasta que publique). Sección «presencia internacional» en la home y /nosotros/ (demo del 2-dic: https://claude.ai/artifact/64qRWUhJcVVzcSGqeaa8jv): pasa a enlaces a Colombia y México como sedes aparte, nunca como filiales, y sin decir que se atiende desde otro país (Julián, 2026-12-08).
9. **Hecho el 15-dic** salvo title y H1 con «gratis» de `/recursos-gratuitos/` y `/generador-link-whatsapp/` (decide Julián) y `landing-leadsy` (no publicada, con descuentos tachados). **Cambios de sitio por las respuestas del 8-dic** (grupos en `~/dev/sitios/since-web/_plans/informes/2026-12-08-fichas-hallazgos.md`): quitar «gratis» (21 archivos) y el video de los planes de redes, «más de 70» a «más de 100», precios de web y SEO iguales a los de juli, bloque del asociado con enlace a juli.com.co, dirección de Bogotá, menciones de permanencia y `{{site.nit}}`. Orden aparte, después del veredicto del 10-dic y con `eq-guardian` por URL.

10. **Precios de redes en la página de Quito** (`title`, `description`, FAQ y tarjeta: $180 y $975) y en `/precios-redes-sociales-ecuador/`: la ficha retira el plan de $180 y deja los demás en revisión. Se cambian con los planes nuevos de Since, en la orden del pendiente 9. El post «cómo elegir agencia» enlaza a esa página desde el 10-dic.
11. **SBU 2027:** el post `/blog/como-elegir-agencia-marketing/` calcula sobre el SBU 2026 ($482). Cuando se publique el instrumento oficial del SBU 2027 (anunciado en $500 el 23-nov), actualizar la tabla.
12. Cambio de WhatsApp sin cuadro publicado el 2026-12-11 a las 15:34 (9bd564c y 6f3cd10; «Publicar sitio» de 4efa44a con éxito). La medición de 4 semanas corre desde esa hora y cierra el 2027-01-08. Medir la tasa de clics de WhatsApp por sesión y dispositivo, 4 semanas antes y 4 después (paso 6 del plan `~/dev/claude-personal/planes/2026-12-11-whatsapp-sin-cuadro.md`).

## Pendientes de Since: 3 datos, reescritos en el pedido de `since-web`

1. Lista de planes de redes nuevos: Since retiró el plan más pequeño ($180) y el «desde» pasa al siguiente.
2. Precio de Marketing B2B (`_servicios/marketing-b2b.html`): Julián no lo mencionó el 8-dic.
3. Otros clientes de Ecuador además de Holographic Ecuador, y si siguen vigentes sus cifras: Julián no lo mencionó el 8-dic.

Retiradas el 8-dic (Julián): facturación y pago, RUC, titularidad de dominio y cuentas, renovación de la web (es la de juli.com.co), quién hace el SEO (Julián), permanencia (no hay), video, correo y WhatsApp de Ecuador (no existen) y la dirección de Bogotá (no se publica).

## Pendientes de Julián: 6 decisiones

1. El sí y las fechas para enviar el pedido a Since.
2. **Casos de Venezuela** en el sitio de Ecuador (Haskell Venezuela, Dr. Edgar Chávez): se muestran o se enlazan al sitio de Colombia (mercados §8.2).
3. **Autores** (`autor/julian-franco`): canonical hacia Colombia con el mismo `@id` de `Person` (opción A, la propuesta) o texto propio con datos de Since (opción B).
4. **Testimonios propios de Ecuador** (hoy canonical cruzado a Colombia): mantener o quitar (mercados §8.2, fila 12). La oficina de Bogotá ya se decidió: no se publica.
5. **Moneda y contactos:** cómo se muestran en USD los precios de web y SEO de juli.com.co, y si se retiran el teléfono +593 99 517 1362 y el correo de Colombia hasta que Since entregue los de Ecuador.
6. **Grafía del nombre por país:** aprobar o corregir `~/dev/sitios/since-web/_plans/informes/2026-12-08-nombre-por-pais.md` (marca «Since Marketing»).

## Mediciones con fecha

| Fecha | Qué se mide | Dónde queda |
|---|---|---|
| 2026-12-03 | Lectura preliminar, sin veredicto: 25-nov a 1-dic contra 26-oct a 1-nov y 2 a 8-nov. Cae en los 7 días posteriores al core update de noviembre (terminó el 24-nov) | `planes/2026-11-28-caida-core-update-y-gaps-tfidf.md` |
| 2027-01-10 | Primera lectura de la serie de `/marketing-digital-quito/` y `/blog/como-elegir-agencia-marketing/` (cambios del 10-dic) | `registro-cambios-seo.md` |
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
