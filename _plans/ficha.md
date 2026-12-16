# Ficha de Since Marketing Ecuador (since-ecuador)

> Actualizada: 2026-12-08 (tarde) · Fuente de cada dato entre paréntesis · Creada por `cli-arranque` con lo que hay en el repo; un dato tomado del sitio entra como `[confirmar]` y se pide a Since (regla 3 del protocolo). Respuestas de Julián del 2026-12-08 a las 14:41 incorporadas.
> Sitio hermano por país: `~/dev/sitios/since-web` (Colombia) y `~/dev/sitios/since-mexico` (México). Cada país es un proyecto independiente con su propia ficha.

## Negocio

- **Nombre comercial y razón social:** la marca es «Since Marketing» (Julián, 2026-12-08); el sitio hoy dice «Since Marketing Ecuador» (`_config.yml`, `title`). Razón social: fuera del alcance web y SEO (Julián, 2026-12-08). Grafía por país: propuesta en `~/dev/sitios/since-web/_plans/informes/2026-12-08-nombre-por-pais.md`, pendiente de aprobación de Julián. Marca y diseño: ver el punto siguiente.
- **Marca y diseño (Since, 2026-12-08):** el mismo diseño en los tres países, con el tema compartido `since-tema`. Logo amarillo y blanco sobre fondo negro; menú y página en blanco; separadores de sección plateados o difuminados; pie negro (el detalle lo decide el equipo). Nada de naranja. Cada sitio se presenta como agencia de su país: este, como agencia de Ecuador. Grafía por país: propuesta en `~/dev/sitios/since-web/_plans/informes/2026-12-08-nombre-por-pais.md`, pendiente de aprobación de Julián.
- **Rol de Julián (Julián, 2026-12-08):** es el asociado profesional de Since que gerencia la web y el SEO. El sitio debe transmitirlo y enlazar a su sitio, juli.com.co. Los precios, plazos, condiciones y cualquier aclaración sobre páginas web y SEO son los de juli.com.co (fuente: `~/dev/sitios/juli/_data/precios.yml`, `_data/proceso.yml` y `_plans/ficha.md`).
- **Identificación fiscal:** RUC y datos fiscales: fuera del alcance web y SEO (Julián, 2026-12-08). `aviso-legal.md` y `terminos-condiciones.md` imprimen `{{site.nit}}`, variable que `_config.yml` no define: hoy sale vacío (hallazgo; se corrige en la orden de cambios del sitio).
- **Sector:** agencia de marketing digital (`.claude/CLAUDE.md`) [confirmar]. Sector con normas propias (salud, legal, financiero): no.
- **Sedes y dirección:** el sitio se presenta como la agencia de Ecuador, para que el cliente no tema por facturación, impuestos ni bancos. No se inventa ninguna dirección en Ecuador y el sitio no dice que desde Colombia se atiende a Ecuador (Julián, 2026-12-08). Enlaza a los sitios de Colombia y México como sedes aparte, nunca como filiales. Hoy el sitio publica la dirección de Bogotá (Cra. 59 #152-52, piso 4) en el schema y en el mapa de `_config.yml`, y `como-trabajamos.html` y `_includes/equipo-remoto.html` dicen que se atiende a distancia desde Bogotá: todo eso sale en la orden de cambios del sitio.
- **Teléfono, WhatsApp y correo:**
  - Teléfono de Ecuador: +593 995171362 (documento «Webs since.pdf», sección DATOS DE CONTACTO, 2026-12-16; coincide con `_config.yml`). Correo del documento: contacto@sinceagenciamarketing.com, pendiente de confirmar con Sebastián; el sitio sigue con el actual. Direcciones de Ecuador: «desde pendiente» en el documento, no se publican. Antes: El sitio publicaba +593995171362 (`.claude/CLAUDE.md`; `_config.yml`: `telefono`, `telefono_visible`): [decide Julián] si se retira hasta que Since lo confirme.
  - Correo: el sitio usa contacto@agenciasincemarketing.com (`_config.yml`: `email`), que es el de Colombia. El correo propio de Ecuador se carga cuando Since lo entregue.
  - El `.claude/CLAUDE.md` de este repo aún lista los teléfonos de Colombia y Venezuela: no son de este mercado (ver informe).
- **Horario:** lunes a viernes, 09:00 a 18:00 (`_includes/schema.html`, `openingHours`) [confirmar]. Zona horaria: America/Guayaquil, UTC-5; no se pide a Since.

## Mercado

- **Alcance:** un país (decisión de Julián, 2026-12-08).
- **Países y ciudades:** Ecuador. Ciudades con página: Quito, Guayaquil, Cuenca, Ambato, Loja y Manta (archivos del sitio `marketing-digital-<ciudad>.html` y `publicidad-digital-cuenca.html`). Las palabras y ciudades salen del estudio de keywords de Ecuador (`informes/2026-12-08-keywords-ecuador.md`) y no se piden a Since (Julián, 2026-12-08). Colombia, Venezuela y Panamá salen del mercado de este sitio.
  - Sectores con página: clínicas y hoteles (`marketing-digital-clinicas-ecuador.html`, `marketing-digital-hoteles-ecuador.html`).
  - Hoy el schema de Ecuador lista como `areaServed` también Colombia, Venezuela y Panamá, y el `.claude/CLAUDE.md` los lista como mercado secundario: por corregir (ver informe).
- **Presentación:** el sitio se presenta como agencia de Ecuador (Since, 2026-12-08), sin decir que se atiende desde otro país (Julián, 2026-12-08).
- **Idiomas y variantes:** español de Ecuador (`_config.yml`: `lang: "es"`) [confirmar]. Las palabras propias del mercado ecuatoriano salen del estudio de keywords (Julián, 2026-12-08).
- **Moneda y unidades:** dólares estadounidenses (USD), con el signo $ sin código en las tarjetas: $180/mes (`_servicios/administracion-redes-sociales.html`; «Precios en dólares», `contacto.html`; kit de Ecuador, confirmado por Since el 2026-10-08). Juli publica web y SEO en COP: cómo se muestran en USD en Ecuador, [decide Julián]; no se convierten cifras por cuenta propia.

## Oferta

Precios de redes, Ads y branding: los que hoy publica el sitio, todos `[confirmar]`. Precios de páginas web y SEO: los de juli.com.co (Julián, 2026-12-08; `~/dev/sitios/juli/_data/precios.yml`), que van siempre con «desde».

| Servicio | Precio | Cómo se escribe el precio | Fuente |
|---|---|---|---|
| Manejo de redes sociales, planes Urano $400 + IVA, Saturno $550 + IVA y Júpiter $975 + IVA al mes | los del documento «Webs since.pdf», sección PRECIOS ECUADOR (Since, 2026-12-16); el plan Mercurio ($250) no está en el documento y se retiró | «desde $400 + IVA al mes» | `_servicios/administracion-redes-sociales.html`, `precios-redes-sociales-ecuador.html` |
| Publicidad en Google y Meta (gestión; la inversión en anuncios se paga aparte, directo a Google o Meta): Arranque $220 + IVA, Crecimiento $380 + IVA y Expansión $550 + IVA al mes | los del documento «Webs since.pdf», sección PRECIOS ECUADOR (Since, 2026-12-16) | «desde $220 + IVA al mes» | `_servicios/campanas-ads-y-embudos-de-venta.html`, `precios-google-ads-ecuador.html` |
| Posicionamiento web SEO | plan mensual en español desde $400 USD/mes (Julián, 2026-12-12); por hora $45,5 USD | «desde $400/mes» | `_servicios/posicionamiento-web-seo.html` |
| Creación de páginas web (corporativa, catálogo, tienda Shopify) | corporativa desde $900 USD sin límite de URLs; catálogo desde $1.000; Shopify desde $1.500 (Julián, 2026-12-12) | «desde $900 USD» | `_servicios/creacion-paginas-web.html` |
| Branding: Brandbook Basic, Standar y Classic | $230, $500 y $850 (Basic, Julián, 2026-12-12) | «desde $230 USD» | `_servicios/branding.html` |
| Marketing B2B | [dato] | [dato] | `_servicios/marketing-b2b.html` (sin precio en el `description`) |
| Agente de IA para ventas | no se publica precio; la información se da aparte (Julián, 2026-12-08) | sin cifra | `_servicios/agente-ia-ventas.html` (sin cifra en el sitio hoy) |

- **Precios en revisión (Since, 2026-12-08):** Since deja de ofrecer el plan más pequeño de manejo de redes, por lo que cambia el «desde» de los tres países; los planes nuevos son [dato] porque Since los va a modificar. Los precios de páginas web y SEO ya no se proponen para 2027: son los de juli.com.co (Julián, 2026-12-08).
- **Servicios que se ofrecen:** administración de redes sociales, campañas Ads y embudos de venta, posicionamiento web SEO, creación de páginas web, branding, marketing B2B y agente de IA para ventas (carpeta `_servicios/`) [confirmar].
- **Lo que se ofrece sin costo:** nada. Se retira toda oferta gratis (Julián, 2026-12-08): ni «14 días gratis» de `landing-leadsy.html`, ni `recursos-gratuitos.html`, ni diagnósticos gratis, ni el «Gratis, sin registro» de `generador-link-whatsapp.html`. Las herramientas pueden seguir publicadas sin la palabra gratis.
- **Descuentos y promociones vigentes:** ninguno. Regla de Since para el sitio: nunca ofrecer descuentos ni promociones (`.claude/CLAUDE.md`).
- **Condiciones:** el sitio ya no menciona permanencia ni «mes a mes» como promesa (decisión de Julián, 2026-12-16: «solo dejar de decirlo»); Since sigue trabajando igual. En su lugar, la garantía corta bajo los botones dice que las cuentas y los accesos quedan a nombre del cliente desde el primer día. La pauta se paga aparte, directo a Google o Meta (kit). Cómo se factura y se paga, y el costo de renovación de una web: facturación y pagos, fuera del alcance web y SEO (Julián, 2026-12-08); la renovación es la de juli.com.co.
- **Garantías:** ninguna; se quitó la promesa de 90 días del sitio (documento «Webs since.pdf», 2026-12-16). SEO sin promesa de #1 (`description` del servicio SEO) [confirmar].
- **Lo que este negocio no hace:**
  - Creación audiovisual y producción de video: Since ya no la ofrece (decisión de Julián, 2026-12-08; `.claude/CLAUDE.md`). `/servicios/creacion-audiovisual/` redirige a redes sociales.
  - Tomar fotos y videos en el negocio del cliente: no; el cliente graba con el guion que le da Since (kit; `como-trabajamos.html`).
  - Edición de video del material del cliente: ningún país incluye video por ahora (Julián, 2026-12-08). El kit y `_servicios/administracion-redes-sociales.html` dicen «todos los planes incluyen edición de video del material que graba tu equipo»: se quita en la orden de cambios del sitio.

## Afirmaciones

- **Permitidas (con su prueba):**
  - Dirección y oficina de Bogotá: no se publican en este sitio (Julián, 2026-12-08).
  - «Desde 2018» y «más de 100 empresas» (Julián, 2026-12-08). El sitio dice «más de 70» (`como-trabajamos.html`, `contacto.html`, `index.html` y otros): cambia en la orden de cambios del sitio. La cifra es de la agencia entera; solo se publica con la aclaración de que suma clientes de todos los países, no como clientes de Ecuador (mapa de mercados, punto 8.2 n.º 5, `since-web/_plans/informes/2026-12-08-mercados.md`).
  - Holographic Ecuador como referencia con nombre: marca colombiana que entró al mercado ecuatoriano con Since, aceptó ser referencia (kit, confirmado por Since el 2026-10-08). Las cifras publicadas en `casos-exito.html` (más de 15 leads cualificados al día, CTR superior al 7%) son [confirmar].
  - Otros casos en `casos-exito.html`: Haskell Venezuela y Dr. Edgar Chávez (cirujano plástico, Venezuela). No son casos de Ecuador: [confirmar] si se muestran en este sitio.
- **Prohibidas:** resultados garantizados o «#1» asegurado, descuentos y promociones, cualquier oferta o recurso gratis (Julián, 2026-12-08), mostrar un caso extranjero como si fuera ecuatoriano.
- **Casos y clientes locales documentados:** solo Holographic Ecuador. El resto de clientes de Ecuador: [dato].

## Personas y credenciales

La agencia no tiene credencial profesional que verificar en un registro público.

| Persona | Cargo | Credencial verificable | Número de registro | Enlace al registro | Verificada el |
|---|---|---|---|---|---|
| Sebastián Rincón | CEO de Since (kit); autor «Especialista en Marketing Digital - Since Marketing Ecuador» (`_data/authors.yml`) | No aplica | No aplica | No aplica | No aplica |
| Julián Franco | asociado profesional de Since que gerencia la web y el SEO (Julián, 2026-12-08); autor «Desarrollador Web & Consultor SEO en Colombia» (`_data/authors.yml`) | No aplica | No aplica | No aplica | No aplica |

Quien hace el SEO es Julián (Julián, 2026-12-08); sus años de experiencia son los de juli.com.co (desarrollo web desde 2009, SEO desde 2016; `~/dev/sitios/juli/_plans/ficha.md`, 2026-12-02).

## Conversión

- **Acción principal del sitio:** WhatsApp (`_includes/button-whatsapp.html`, `_includes/button.html`) [confirmar].
- **Mensaje prellenado base:** «Hola, quiero información sobre sus servicios de marketing digital» (`_includes/button-whatsapp.html`) [confirmar]. El mensaje propio de Ecuador lo define `web-cro`; no se pide a Since.
- **Qué pasa después del contacto:** fuera del alcance web y SEO (Julián, 2026-12-08), y el tiempo de respuesta por WhatsApp también. El kit del 2026-10-08 dice que el equipo comercial avisa desde el primer mensaje que está en Bogotá: esa frase no se publica.
- **Línea base de cierres:** 0 cierres en Ecuador antes del 2026-10-08 (kit).
- **Eventos de contacto en GA4:** `whatsapp_contact`, que se dispara al abrir WhatsApp desde el 2026-11-18 (commit `d4a850d`; estado). Lista completa de eventos clave: la averigua el equipo en GA4; no se pide a Since.

## Canales y permisos

- **Perfil de Google:** no existe ficha en Ecuador. Una ficha se abre solo si hay una sede real donde se atiende a clientes, nunca con una dirección fiscal ni donde nadie atiende (`seo-local.md`, línea 89; `directorios-y-plataformas-por-pais.md`, línea 216). Since atiende en remoto desde Bogotá y no tiene sede en Ecuador: no se abre ficha. La de Bogotá es la de Colombia.
- **Redes:** Instagram `https://www.instagram.com/sincemarketingecuador`, Facebook `https://www.facebook.com/SinceMarketingEcuador`, LinkedIn `https://www.linkedin.com/company/since-marketing-digital-ecuador`, TikTok `https://www.tiktok.com/@sincemarketingecuador` (`_config.yml`, `social`) [confirmar].
- **Correos en nombre del cliente:** no autorizado.
- **Quién aprueba los cambios:** fuera del alcance web y SEO (Julián, 2026-12-08): los hace Julián y manda los resultados.

## Medición y publicación: GitHub Pages, rama main y Search Console `https://agenciamarketingecuador.com/`

- **Hosting y dominio:** `agenciamarketingecuador.com` en GitHub Pages con GitHub Actions (estado). Comprobado el 2026-12-08: `curl -sI https://agenciamarketingecuador.com/` devuelve `HTTP/1.1 200 OK` y `Server: GitHub.com`; `CNAME` contiene `agenciamarketingecuador.com`. Decisión de Julián (2026-12-02): pasará a Cloudflare Pages en la cuenta de Since, en un cambio aparte. A nombre de quién quedan dominio, hosting y cuentas: fuera del alcance web y SEO (Julián, 2026-12-08).
- **Cómo se publica:** rama `main` del repo privado `Klerpson/since-ecuador`; cada push corre `.github/workflows/publicar.yml` (Jekyll, esbuild, Pagefind y Pages). Comprobado el 2026-12-08: `git rev-parse --is-inside-work-tree` da `true`, `git remote -v` da `origin https://github.com/Klerpson/since-ecuador.git`, `git branch --show-current` da `main`, último commit `5d95800` del 2026-12-07, `git status --short` vacío. PR obligatorio: no [confirmar].
- **Search Console:** propiedad `https://agenciamarketingecuador.com/`, cuenta `seo` de Composio. Verificado el 2026-12-08: la cuenta `seo` lee esta propiedad (comprobación del equipo, sin captura en el repo).
- **Bing Webmaster Tools:** [dato] (el estado lo deja como `[confirmar]`).
- **GA4:** `properties/525233801` (estado); GTM `GTM-KMQGBW4K` (`_includes/head.html`, `_layouts/default.html`).
- **`_plans/material/`:** `.gitignore` lo excluye (`grep -c "_plans/material" .gitignore` da 1).

## Terceros aceptados en este sitio

Pendiente el inventario de `eq-controles` (`dependencias.py` y rastreo del sitio publicado). Hasta que corra, solo consta lo que el código declara.

| Tercero | Para qué | Por qué no se hizo con código propio |
|---|---|---|
| Google Tag Manager (`GTM-KMQGBW4K`) | Medición | Excepción de analítica |
| Pagefind 1.5.2 y esbuild 0.28.2 (`.github/workflows/publicar.yml`) | Buscador del sitio y minificado del JS en el build | [dato] confirmar con `eq-controles` |
| Go High Level (CRM del agente de IA) | CRM del servicio de IA (`_servicios/agente-ia-ventas.html`) | Parte del servicio que se vende, no del sitio |

## Equipo (documento «Webs since.pdf», sección EQUIPOS, 2026-12-16)

Lista oficial: Sebastián Rincón (CEO), Emilio Cruz (cofundador, solo en Ecuador, y trafficker digital), María Paula Torres (directora creativa), social media managers Dayana Moreno, Michelle Cosme, Kariane Acosta, Natalia Barraneche y Vanessa Castellanos; traffickers digitales Laura Torres, Sergio Cruz, Emilio Cruz y Jeferson Timote; Julián Franco (desarrollador web senior); ejecutivas comerciales Katherine Guarín y Albany Duarte; Natalia Valbuena (coordinadora administrativa y de operaciones); Michael Tilaguy (especialista en automatización e IA, Leadsy). El sitio muestra a los que tienen foto en el repo. Faltan por foto: Natalia Barraneche, Vanessa Castellanos y Jeferson Timote. Se quitaron del sitio María Camila, Julian Jaramillo, Daniel Pérez y Juliana Piedrahita.
