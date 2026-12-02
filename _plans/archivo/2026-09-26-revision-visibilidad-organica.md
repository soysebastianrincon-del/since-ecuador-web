> Estado: ejecutado (2026-09-26)

# 2026-09-26 — Revisión de visibilidad orgánica (réplica del diagnóstico de since-web)

## Contexto

En since-web (Colombia) se diagnosticó una caída de la home el mismo día (`since-web/_plans/history/log/2026-09-26-caida-home-canibalizacion.md`). Julian pidió la misma revisión aquí, con 4 agentes de solo lectura (datos, técnico, competencia, contenido) y luego ejecución en el repo. Nada commiteado ni desplegado.

Fuentes: Search Console (Composio, `google_search_console_teste-ape`), GA4 (Composio, `properties/525233801`), curl/DNS contra producción, `gh api` de Pages, build local. Ubersuggest falló en todas las llamadas (`-32600 Invalid content from server`); la parte de autoridad y backlinks quedó sin datos.

## Hallazgos

### Confirmado (igual que en Colombia)
- **Consent Mode:** desde el commit `a444708` (2026-05-29), `consent default` deniega todo y la elección guardada (localStorage `cookie-consent` = `full` | `essential`) se restauraba al final del `<body>`, después de GTM. GA4 orgánico pasó de 95 % de los clics de GSC (mayo) a 18-57 % (jun-sep).
- **GA4 sin conversiones:** `whatsapp_contact` existe pero no es key event; `form_submit` no existe. Key events actuales: `purchase`, `close_convert_lead`, `qualify_lead` (0 eventos).
- **Canibalización moderada, en posición 20+:** "agencia de marketing (digital) guayaquil" reparte entre `/`, `/marketing-digital-guayaquil/` y `/blog/agencia-marketing-digital-guayaquil-ecuador/`; "agencia de marketing digital quito" entre `/` y `/marketing-digital-quito/`. 6 de 10 H2 de la home repetían "Agencia de Marketing Digital Since". Un solo enlace de contenido hacia la home con anchor exacto, ninguno de marca.
- **Post de Guayaquil:** 94 % idéntico al de since-web; aquí es autocanónico (correcto: since-web canoniza hacia aquí).

### Refutado
- **No hay pérdida orgánica en GSC.** Clics jun 167 · jul 196 · ago 145 · sep ≈ 201 (a 30 días). Las 40 consultas con más impresiones mejoran de posición desde marzo. Datos desde 2026-02-18 (dominio nuevo).
- El pico de impresiones del 18-19 sep (50.000, `/contacto/`, escritorio, EE. UU., 0 clics) es ruido.
- **Netlify no aplica:** producción es GitHub Pages (A 185.199.108-111.153, `Server: GitHub.com`, build legacy desde `main`, NS mi.com.co). No hay `_redirects` plano ni `netlify.toml`. No hay cadenas de redirección.

### Nuevo
- `redirect_from` no funciona: `jekyll-redirect-from` no está en `plugins:` ni en el Gemfile. `/blog/marketing-b2b-estrategias-leads-cualificados/` daba 404; otros 3 posts tenían un `redirect_from` hacia su propia URL.
- `/servicios/creacion-audiovisual/` fue la única pérdida real: redirigida el 2026-07-03 (748 impr. / 15 clics en junio → 0). Restaurada como página el 2026-09-23 y retirada otra vez hoy (el servicio ya no existe).
- Precios atribuidos a Since contradecían las páginas de servicio: "redes desde $550/mes" (home, Ambato, Cuenca, Loja, Manta, clínicas, hoteles, 3 posts) frente a $180 en el servicio; "gestión de Ads desde $300" frente a $220. El post de precios decía "Mercurio $550 / Júpiter $650"; el servicio dice $180 / $975.
- Bugs: enlaces sociales del footer con `href=""` (`site.facebook` en vez de `site.social.facebook`); `gracias.html` mostraba `+593+593995171362`; `#localbusiness` con el mismo `@id` y 6 direcciones distintas según `page.ciudad`; `Service` con Perú y sin Panamá; bloque de contacto de `404.html` copiado de Colombia (+57, Liquid sin renderizar).
- `/marketing-digital-manta/`: "Descubierta, actualmente sin indexar" (nunca rastreada).
- Duplicados con since-web: `testimonios-de-clientes` (97 %) y `recursos-gratuitos` (94 %), indexables en ambos dominios.
- Competencia: Since no aparece en la SERP de "agencia de marketing digital ecuador/quito/guayaquil" ni en ningún listado de "mejores agencias" revisado (linkatomic, AMD, marketingdigital.blog, loscreativos, bimsoluciones, marketingdigital.uno, monkeyplusbc). Los primeros resultados tienen FAQ, dirección física (HELLO, AMD) y sellos de partner.

## Acciones (repo)

Decisiones de Julian: alinear precios a las páginas de servicio; redirigir audiovisual y los 2 posts de video a `/servicios/administracion-redes-sociales/`; canonical de los duplicados hacia since-web; no existe ficha de Google Business Profile en Ecuador.

- **Consent Mode** (`_includes/head.html`, `_includes/cookie-banner.html`): el `consent default` lee localStorage (`full` → `granted`) antes de GTM. El banner ya no reenvía `cookie_consent_choice` en cada página.
- **Redirecciones:** stub nuevo `_redirects/marketing-b2b-estrategias-leads-cualificados.html` → `/blog/marketing-b2b-empresas/`; quitados los 4 `redirect_from` sin efecto; `_layouts/redirections.html` usa URL absoluta en canonical y meta refresh. En GitHub Pages no hay 301 de servidor; se mantiene el meta refresh 0 s.
- **Creación audiovisual retirada:** borrados `_servicios/creacion-audiovisual.html` y los posts `video-corporativo-ecuador` y `cuanto-cuesta-video-corporativo-ecuador`; 3 stubs de redirección a redes sociales; bloques de "Producción de video corporativo" en redes y branding reemplazados (precios de redes / páginas web); frase de cotización de video en `/precios-redes-sociales-ecuador/`; `.claude/CLAUDE.md`, `plantillas.md` y `plan-enlazado-interno.md` actualizados.
- **Precios alineados** a `_servicios/` ($180/mes redes, $220/mes gestión Ads, $250/mes pauta mínima) en home (title, description, resumen), Ambato, Cuenca, Loja, Manta, clínicas, hoteles, `cuanto-cuesta-marketing-digital-ecuador`, `marketing-restaurantes-ecuador` y `mejores-agencias-marketing-digital-ecuador`. Los rangos genéricos de mercado no se tocaron.
- **Home:** H2 sin marca + keyword; sección "Precios publicados por servicio" (cifras de cada página de servicio, USD); FAQ de 4 preguntas en front matter `faq` + `faq_visible` (FAQPage vía `schema.html`), sin repetir precios ni "cómo elegir" (enlace a esos posts); casos enlazados a `/casos-exito/#holographic-ecuador`, `#haskell-venezuela` y `/testimonios-de-clientes/`; enlaces a `/ciudades/` y `/sectores/`; sin "No vendemos paquetes genéricos…"; `last_modified_at: 2026-09-26`.
- **Índices nuevos:** `/ciudades/` (listado automático por `ciudad`) y `/sectores/` (por `sector`, añadido a clínicas y hoteles). Nav "Zonas" → `/ciudades/` con las 6 ciudades y "Por sector".
- **Enlaces internos:** `_includes/otras-ciudades.html` en las 6 ciudades y 2 sectores (enlaza las demás ciudades, `/ciudades/` y la home con anchor distinto por página: marca, parcial, genérico). Enlace de marca en `como-elegir-agencia-marketing`. Anchors a `/` en contenido: 1 exacto, 11 de marca, parciales o genéricos.
- **Schema:** `LocalBusiness`+`MarketingAgency` → `ProfessionalService` con `addressCountry: EC` fijo (sin dirección por ciudad); `Service.areaServed` Perú → Panamá.
- **Cifras:** "más de 57 empresas" → "más de 70" (`blog/index.html`); `contacto.html` "7+ años" → "8+". La cifra de Sebastián Rincón ("más de 50 empresas") es personal y se deja.
- **Videos de testimonios:** `_includes/testimonios-video.html` y su CSS copiados de since-web: `<video controls preload="none" poster>`, sin JavaScript ni `<picture>` superpuesto. Se pierde el evento `video_testimonio_play`.
- **Frases de contraste** reescritas en Guayaquil, Cuenca, hoteles y `servicios.html`.
- **Duplicados:** `testimonios-de-clientes` y `recursos-gratuitos` con canonical a agenciasincemarketing.com y `sitemap: false`.
- **Bugs:** footer social, teléfono de `gracias.html`, contactos de `404.html`.

## Verificación

`JEKYLL_ENV=production bundle exec jekyll build` sin errores (94 páginas). Script de validación sobre el build: 0 bloques JSON-LD con error; 0 enlaces internos rotos; 21 redirecciones con destino existente y sin cadenas (incluidas las 3 URLs de audiovisual/video y la de b2b); sitemap con 62 URLs, sin duplicados, sin URLs retiradas, con `/ciudades/` y `/sectores/`; home con FAQPage y 4 `<details>`.

## Pendientes

**Fuera del repo**
- GA4: marcar `whatsapp_contact` como key event; crear `form_submit` en GTM (`GTM-KMQGBW4K`). Tras el deploy, comprobar que las sesiones orgánicas vuelvan a acercarse a los clics de GSC.
- Crear la ficha de Google Business Profile Ecuador (sin ella no hay paquete local). Al tenerla, añadir `streetAddress`, `geo` y `hasMap` al `ProfessionalService`.
- Search Console tras el deploy: reenviar sitemap; pedir indexación de `/marketing-digital-manta/`, home, `/ciudades/`, `/sectores/`; inspeccionar `/servicios/creacion-audiovisual/`.
- Altas en directorios (Sortlist, GoodFirms, Clutch, linkatomic, directorios de partners Kommo, Meta, Google) y outreach a los listados de "mejores agencias".
- Repetir el análisis de competencia (DA, backlinks, `backlink_opportunity`) cuando Ubersuggest responda.

**En el repo, sin decidir**
- El servicio de campañas recomienda pauta mínima de $250 (cuerpo) y $300 (FAQ de Google Ads).
- ~~Rangos de mercado sin fuente en Manta ("$550 y $1.000/mes"), clínicas y hoteles ("$900–$1.600", "$1.000–$1.800").~~ Resuelto el 2026-11-07: cambiados por los precios propios publicados ($180 redes, $220 gestión de pauta, $250 de pauta mínima) y "se cotiza según…".
- Canibalización de precios de redes: `/precios-redes-sociales-ecuador/`, `/blog/cuanto-cuesta-manejo-redes-sociales-ecuador/` y `/blog/manejo-profesional-redes-sociales/`. Fusionar requiere 301 reales; en GitHub Pages solo hay meta refresh.
- `/feeds/about.xml` y `/feeds/home.xml` sirven HTML con meta refresh (no funciona en lectores de feeds).
- Imágenes de los posts de video eliminados (`img/video-corporativo-ecuador*`, `img/cuanto-cuesta-video-corporativo-ecuador*`) quedan sin uso.

## Segunda ronda (misma fecha)

- **`whatsapp_contact` no llegaba a GA4 desde el 2026-09-13.** El commit `73a40e9` reemplazó el código de `code.js` (que empujaba `whatsapp_contact`) por `js/lead-whatsapp.js`, cuyo evento por defecto es `whatsapp_click`. La etiqueta de GTM "GA4 - Evento WhatsApp" se activa con el evento personalizado `whatsapp_contact`, así que dejó de dispararse. Arreglo: `data-wa-event="whatsapp_contact"` en el `<body>` de `_layouts/default.html`. Verificado en el build.
- **Contrato** (dato de Julian): redes sociales y campañas Ads, mes a mes con un mínimo de 3 meses; SEO y agente de IA, sin permanencia. Corregidos la home (decía "sin permanencia forzada" para todo), `_servicios/administracion-redes-sociales.html` (resumen y FAQ decían "cancelar en el primer mes") y `precios-redes-sociales-ecuador.html`.
- Pendiente en GA4: `whatsapp_contact` no aparece en la pestaña "Eventos clave" porque no está marcado. Marcarlo con la estrella en "Eventos recientes" o crearlo como evento clave nuevo con ese nombre.

## Tercera ronda (2026-09-28)

- **Contrato:** Julian decidió que todos los servicios son mes a mes y sin permanencia (reemplaza lo anotado en la segunda ronda). Quitado el "contrato mínimo de 3 meses" de la home, `_servicios/administracion-redes-sociales.html` (resumen, FAQ y nota), `_servicios/campanas-ads-y-embudos-de-venta.html`, `precios-redes-sociales-ecuador.html` (intro, 3 notas de plan, nota, FAQ visible y FAQPage) y `marketing-digital-quito.html` (resumen, FAQ del front matter y FAQ visible). Donde el texto justificaba los 3 meses, queda como plazo recomendado para evaluar, sin obligación. El post de Guayaquil habla de contratos de otras agencias y no se tocó.

## Cuarta ronda (2026-09-28): maquetación de la home

Revisado en navegador (Chrome, 1440 px y móvil) contra `jekyll serve` local.

- **Los números que nos respaldan:** las fichas llevaban `text_center` (`inline-size: min(100%, 720px)`) y se apilaban en una columna. Quitada la clase; `text-align: center` en `section#resultados .hover`. Botón sin la flecha doble ("_⇒ _⇒").
- **Estamos en tu ciudad:** el párrafo de enlaces bajo los botones tenía `text_center` (`display: grid`): cada enlace en su línea y sin margen. Reemplazado por dos grupos, "Por ciudad" y "Por industria" (`.zonas-grid`, `.zonas-grupo`), con enlace a `/ciudades/` y `/sectores/`.
- **¿Todavía comparando agencias?:** el párrafo suelto y el de tras la FAQ se unieron en una sección con `highlighted-title` y tres botones `btn-secondary`. Se probó un bloque con borde de color (`.nota-recursos`) y Julian lo rechazó: no usar ese patrón en ningún sitio.
- **Precios publicados por servicio:** eran seis `.hover` con H3 dorados enormes y efecto de elevación; parecían tres columnas de texto. Ahora `ul.precios-grid` con `li.precio-card`: fondo #111313, sin borde ni movimiento, nombre, "Desde", precio grande, nota y enlace. Mismas cifras de `_servicios/`.
- **Servicios para crecer en Ecuador y Latinoamérica:** los párrafos tenían `text-align: start` dentro de un bloque centrado. `.services-individual-intro` pasa a `text-align: center` con `max-width: 60ch` en los párrafos.
- **Imagen del CTA final** (`garantias-since-ecuador.avif`, 600×1119 reales): recorte 5:4 centrado por CSS en `.cta-contacto img` (imagen ≈ 509 px de alto frente a 535 px del texto). Atributos `width="600" height="480"` en home, `/servicios/` y `/testimonios-de-clientes/`.
- **Resumen (`resumen:` del front matter, pintado por `_layouts/default.html` entre el hero y el contenido):** solo tiene sentido en contenido informativo que responde una pregunta. Quitado de la home, los 7 servicios, las 6 ciudades y los 2 sectores. En los posts estaba duplicado (layout + bloque "> **En resumen:**" del cuerpo) en 7 de 9: se quitó el campo; en `cuanto-cuesta-branding-ecuador` y `cuanto-cuesta-manejo-redes-sociales-ecuador`, que no tenían bloque, el texto pasó al cuerpo como "> **En resumen:**". Se mantiene en `precios-google-ads-ecuador` y `precios-redes-sociales-ecuador`.
- Verificación: build de producción sin errores, 0 JSON-LD con error, 0 enlaces internos rotos.

Pendiente de decisión:
- La barra gris decorativa de los H2 (`.highlighted-title h2::after`) fue eliminada por otra sesión de Claude que trabajaba en paralelo en `pages.css`; confirmar si se quiere así.

## Quinta ronda (2026-09-28): hero de los posts

- `_includes/header.html` (rama `post`): el hero dejó de mostrar `page.excerpt`, que es el primer bloque del cuerpo; en los 34 posts ese párrafo o "En resumen" salía dos veces. El hero queda con H1 + fecha + categoría.
- La categoría se muestra con su nombre de `_config.yml` (`blog_categories`): "Estrategias de Marketing Digital" (33 posts) y "Casos de Éxito" (1), en lugar del slug. Formato "08/10/2025 · Estrategias de Marketing Digital", centrado (`.hero-services .post-date` en `header.css`).
- Los demás usos de `excerpt` (meta description de respaldo, tarjetas del blog y posts relacionados) no cambian.
- Verificación: build de producción, 0 JSON-LD con error, 0 enlaces internos rotos; post de Guayaquil revisado en navegador con un solo "En resumen".

