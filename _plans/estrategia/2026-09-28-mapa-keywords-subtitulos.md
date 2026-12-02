# Mapa de keywords y reescritura de H2/H3 (2026-09-28)

## Qué se hizo

Se reescribieron los H2/H3 de todo el sitio: home, 7 servicios, landings de ciudad y sector, páginas de precios, servicios, nosotros, contacto, casos de éxito, páginas legales y los 34 posts. Cada subtítulo de contenido lleva la query principal o una secundaria por la que Google ya muestra esa URL.

- **Datos:** GSC por URL × query, del 2026-06-26 al 2026-09-25 (1.590 filas), y volumen de Ubersuggest para Ecuador.
- **Situación de partida:** unas 13.000 impresiones y unos 50 clics. Casi todas las URLs comerciales estaban entre las posiciones 25 y 50.

## Cambios estructurales

- **CSS:** `.h3` y `.h4` se añadieron junto a cada selector `h3`/`h4` de `_includes/css/`. Así, `<p class="h3">` se ve igual que un H3 sin ser encabezado.
- **Nombres de paquete y cifras:** pasaron a `<p class="h3">`. Son Mercurio/Urano/Saturno/Júpiter, Impulso/Acelerador/Expansión, BASIC/STANDAR/CLASSIC, los planes B2B, los planes SEO y las cifras +8/+70/100%/3 de las landings, nosotros y contacto.
- **FAQ:** `_includes/faq-section.html` admite `faq_titulo` en el front matter, que ya está definido en la home y en redes.
  - En el agente IA se quitó `faq_visible` porque el FAQ salía dos veces.
- **Post y servicios:**
  - En `_layouts/post.html`, los cajetines CTA y la barra lateral dejaron de ser H3/H4.
  - En `_layouts/servicios.html`, el H2 pasó a ser "Otros servicios de marketing digital en Ecuador".
- **Posts:** el índice "En este artículo" dejó de ser H2 en 15 posts. Las anclas del índice se actualizaron.
- **H1 cambiados:**
  - creacion-paginas-web: "Diseño de páginas web en Ecuador: corporativas, catálogo y tiendas online".
  - branding: pasa a minúsculas.
  - servicios.html: "Servicios de marketing digital en Ecuador".

## Keyword principal por URL

Formato: query en GSC (impresiones / posición media), seguida del volumen mensual en Ubersuggest para Ecuador cuando lo hay.

| URL | Keyword principal | Secundarias |
|---|---|---|
| / | agencia de marketing digital (754/35 · 390) | agencia de publicidad (309/48), agencia de marketing digital ecuador (211/34 · 140), agencias sem ecuador (99/17) |
| /servicios/posicionamiento-web-seo/ | agencia seo en ecuador (166/33 · 90) | agencia seo (229/42), seo ecuador (177/39), asesor seo (258/77), agencia seo quito (146/33) |
| /marketing-digital-quito/ | agencia de marketing digital en quito (185/44 · 90) | sem quito (92/12), publicidad digital quito (56/29), agencia de marketing quito (· 170), paginas web quito (· 390) |
| /servicios/administracion-redes-sociales/ | manejo de redes sociales en ecuador (88/40) | servicio de redes sociales (114/12), manejo de redes sociales quito (110/24), gestión de redes sociales en ecuador (97/24) |
| /servicios/creacion-paginas-web/ | diseño de páginas web en ecuador (65/68 · 70) | diseño de landing page ecuador (80/9), creación de páginas web ecuador (54/35), diseño de páginas web quito (· 140) |
| /marketing-digital-guayaquil/ | agencias de publicidad guayaquil (107/27) | agencia digital guayaquil (102/24), publicidad digital guayaquil (82/22) |
| /precios-google-ads-ecuador/ | cuánto cuesta google ads (14/1.9) | google ads ecommerce guayaquil (97/23), google ads ecommerce quito (82/33), google ads ecuador (65/8) |
| /blog/que-es-marketing-digital-guia-ecuador/ | marketing digital (450/14 · 6.600) | qué es marketing digital (· 720), estrategias de marketing digital (· 260), marketing digital para empresas (40/17) |
| /blog/cuanto-cuesta-marketing-digital-ecuador/ | publicidad digital ecuador (69/5) | manejo de redes sociales en ecuador/quito (pos. 1), campaña digital ecuador (29/5) |
| /blog/mejores-agencias-marketing-digital-ecuador/ | mejor agencia digital (43/35) | agencias marketing digital ecuador (28/68) |
| /blog/plan-de-marketing-digital-como-hacerlo/ | cómo hacer un plan de marketing digital ejemplo (87/30) | pasos de un plan de marketing digital (35/21), planes de marketing digital (· 90) |
| /blog/tipos-influencers-para-tu-marca/ | cuánto gana un influencer en ecuador (16/1) | mercado influencers (37/5), influencers ecuador (14/7) |
| /servicios/agente-ia-ventas/ | agencia de ia en ecuador (47/21) | ia para retail ecuador (29/26) |
| /servicios/branding/ | cuánto cuesta un manual de marca (5/3.4) | agencia de branding (4/49), diseño logotipos ecuador (13/46) |
| /servicios/marketing-b2b/ | marketing digital b2b (17/19) | agencia de marketing b2b industrial (5/11), leads en ecuador (12/39) |

## Canibalización detectada

"google ads ecommerce guayaquil/quito" rankea en dos URLs: el post `cuanto-cuesta-google-ads-ecuador` (pos. 8.5) y `/precios-google-ads-ecuador/` (pos. 23). Esa keyword se asignó a la página de precios, y el post quedó centrado en ROAS. Conviene vigilar en GSC cuál de las dos gana.

## Medición

A las 3–4 semanas del deploy, sacar de GSC las mismas dimensiones (page × query) y comparar la posición media de las queries de esta tabla.
