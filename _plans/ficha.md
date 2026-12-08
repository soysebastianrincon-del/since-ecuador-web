# Ficha de Since Marketing Ecuador (since-ecuador)

> Actualizada: 2026-12-08 · Fuente de cada dato entre paréntesis · Creada por `cli-arranque` con lo que hay en el repo; un dato tomado del sitio entra como `[confirmar]` y se pide a Since (regla 3 del protocolo).
> Sitio hermano por país: `~/dev/sitios/since-web` (Colombia) y `~/dev/sitios/since-mexico` (México). Cada país es un proyecto independiente con su propia ficha.

## Negocio

- **Nombre comercial y razón social:** Since Marketing Ecuador (`_config.yml`, `title`) [confirmar]. Razón social: [dato]. Marca y diseño: ver el punto siguiente.
- **Marca y diseño (Since, 2026-12-08):** el mismo diseño en los tres países, con el tema compartido `since-tema`. Logo amarillo y blanco sobre fondo negro; menú y página en blanco; separadores de sección plateados o difuminados; pie negro (el detalle lo decide el equipo). Nada de naranja. Cada sitio se presenta como agencia de su país: este, como agencia de Ecuador. Grafía oficial del nombre en cada país: [dato].
- **Identificación fiscal:** [dato]. Ecuador pregunta por el RUC que factura (estado, pendiente de Since 6). `aviso-legal.md` y `terminos-condiciones.md` imprimen `{{site.nit}}`, variable que `_config.yml` no define: hoy sale vacío (hallazgo).
- **Sector:** agencia de marketing digital (`.claude/CLAUDE.md`) [confirmar]. Sector con normas propias (salud, legal, financiero): no.
- **Sedes y dirección:** no hay oficina en Ecuador. El equipo trabaja a distancia desde Bogotá, Cra. 59 #152-52, piso 4, con el mismo horario que Quito y Guayaquil (`como-trabajamos.html`, `_includes/schema.html`, kit comercial Ecuador confirmado por Since el 2026-10-08). El sitio publica esa dirección de Bogotá en el schema y en el mapa de `_config.yml` [confirmar] si Since quiere mostrarla en el sitio de Ecuador.
- **Teléfono, WhatsApp y correo:**
  - Ecuador: +593995171362, que se muestra como +593 99 517 1362 (`.claude/CLAUDE.md`; `_config.yml`: `telefono`, `telefono_visible`) [confirmar].
  - Correo: contacto@agenciasincemarketing.com (`_config.yml`: `email`) [confirmar]. Correo con el dominio de Ecuador: [dato].
  - El `.claude/CLAUDE.md` de este repo aún lista los teléfonos de Colombia y Venezuela: no son de este mercado (ver informe).
- **Horario:** lunes a viernes, 09:00 a 18:00 (`_includes/schema.html`, `openingHours`) [confirmar]. Zona horaria que se publica: [dato].

## Mercado

- **Alcance:** un país (decisión de Julián, 2026-12-08).
- **Países y ciudades:** Ecuador. Ciudades con página: Quito, Guayaquil, Cuenca, Ambato, Loja y Manta (archivos del sitio `marketing-digital-<ciudad>.html` y `publicidad-digital-cuenca.html`) [confirmar] cuáles atiende Since; Julián decidió el mercado, no la lista de ciudades. Colombia, Venezuela y Panamá salen del mercado de este sitio.
  - Sectores con página: clínicas y hoteles (`marketing-digital-clinicas-ecuador.html`, `marketing-digital-hoteles-ecuador.html`) [confirmar].
  - Hoy el schema de Ecuador lista como `areaServed` también Colombia, Venezuela y Panamá, y el `.claude/CLAUDE.md` los lista como mercado secundario: por corregir (ver informe).
- **Presentación:** el sitio se presenta como agencia de Ecuador (Since, 2026-12-08); Since atiende en remoto desde Bogotá.
- **Idiomas y variantes:** español de Ecuador (`_config.yml`: `lang: "es"`) [confirmar]. Palabras propias del mercado ecuatoriano que Since quiere usar: [dato].
- **Moneda y unidades:** dólares estadounidenses (USD), con el signo $ sin código en las tarjetas: $180/mes (`_servicios/administracion-redes-sociales.html`; «Precios en dólares», `contacto.html`; kit de Ecuador, confirmado por Since el 2026-10-08).

## Oferta

Precios que hoy publica el sitio, todos `[confirmar]`.

| Servicio | Precio | Cómo se escribe el precio | Fuente |
|---|---|---|---|
| Manejo de redes sociales, plan de $180 | se deja de ofrecer (Since, 2026-12-08) | no se publica | `_servicios/administracion-redes-sociales.html` publica «desde $180/mes» hasta el cambio |
| Manejo de redes sociales, planes de $400, $525 y $975 al mes | en revisión | [dato] | `_servicios/administracion-redes-sociales.html` |
| Manejo de redes sociales, «desde» nuevo | [dato] | [dato] | planes nuevos que Since va a definir |
| Google Ads, Meta Ads y LinkedIn Ads (gestión, pauta aparte) | desde $220/mes | «desde $220/mes, mes a mes» | `_servicios/campanas-ads-y-embudos-de-venta.html` |
| Posicionamiento web SEO | desde $375/mes, o $45,5 por hora; en revisión para 2027 | [dato] | `_servicios/posicionamiento-web-seo.html` |
| Creación de páginas web (corporativa, catálogo, tienda Shopify) | desde $750, pago único; en revisión para 2027 | [dato] | `_servicios/creacion-paginas-web.html` |
| Branding: Brandbook Basic, Standar y Classic | $200, $500 y $850 | «desde $200 USD» | `_servicios/branding.html` |
| Marketing B2B | [dato] | [dato] | `_servicios/marketing-b2b.html` (sin precio en el `description`) |
| Agente de IA para ventas | [dato] | [dato] | `_servicios/agente-ia-ventas.html` (sin precio en el `description`) |

- **Precios en revisión (Since, 2026-12-08):** Since deja de ofrecer el plan más pequeño de manejo de redes, por lo que cambia el «desde» de los tres países; los planes nuevos son [dato] porque Since los va a modificar. Pidió además revisar los precios de páginas web y SEO de los tres países para 2027: hasta entonces esos montos son [confirmar] y no se publican como definitivos.
- **Servicios que se ofrecen:** administración de redes sociales, campañas Ads y embudos de venta, posicionamiento web SEO, creación de páginas web, branding, marketing B2B y agente de IA para ventas (carpeta `_servicios/`) [confirmar].
- **Lo que se ofrece sin costo:** nada confirmado. El `generador-link-whatsapp.html` es una herramienta gratuita del sitio («Gratis, sin registro»; publicada el 2026-11-30) y `recursos-gratuitos.html` agrupa recursos: son herramientas, no una oferta comercial [confirmar]. `landing-leadsy.html` no se usa como oferta.
- **Descuentos y promociones vigentes:** ninguno. Regla de Since para el sitio: nunca ofrecer descuentos ni promociones (`.claude/CLAUDE.md`).
- **Condiciones confirmadas por Since el 2026-10-08 (kit comercial):** contrato mes a mes, sin permanencia y cancelación sin penalización (`como-trabajamos.html`); precios en dólares; pago por transferencia con apps de pagos entre Ecuador y Colombia, sin sobrecostos para el cliente; la pauta se paga aparte, directo a Google o Meta. Permanencia mínima y aviso siguen como pendiente de Since en el estado (pendiente 3): [confirmar] que lo del kit sigue vigente. Costo de renovación anual de una web: [dato]. Cómo se factura desde Ecuador: [dato].
- **Garantías:** ninguna. SEO sin promesa de #1 (`description` del servicio SEO) [confirmar].
- **Lo que este negocio no hace:**
  - Creación audiovisual y producción de video: Since ya no la ofrece (decisión de Julián, 2026-12-08; `.claude/CLAUDE.md`). `/servicios/creacion-audiovisual/` redirige a redes sociales.
  - Tomar fotos y videos en el negocio del cliente: no; el cliente graba con el guion que le da Since (kit; `como-trabajamos.html`).
  - Contradicción por resolver: el kit y la página de redes dicen «todos los planes incluyen edición de video del material que graba tu equipo» y el `.claude/CLAUDE.md` dice que Since no hace video. No se elige entre las dos: [dato] si la edición del material del cliente sigue incluida.

## Afirmaciones

- **Permitidas (con su prueba):**
  - Oficina en Bogotá y mismo horario que Ecuador (`como-trabajamos.html`; kit, confirmado por Since el 2026-10-08).
  - «Desde 2018» y «más de 70 empresas» (`como-trabajamos.html`, `contacto.html`) [confirmar] con su criterio de conteo. La cifra es de la agencia entera; solo se publica con la aclaración de que suma clientes de Ecuador, Colombia, Venezuela y Panamá, no como clientes de Ecuador (mapa de mercados, punto 8.2 n.º 5, `since-web/_plans/informes/2026-12-08-mercados.md`).
  - Holographic Ecuador como referencia con nombre: marca colombiana que entró al mercado ecuatoriano con Since, aceptó ser referencia (kit, confirmado por Since el 2026-10-08). Las cifras publicadas en `casos-exito.html` (más de 15 leads cualificados al día, CTR superior al 7%) son [confirmar].
  - Otros casos en `casos-exito.html`: Haskell Venezuela y Dr. Edgar Chávez (cirujano plástico, Venezuela). No son casos de Ecuador: [confirmar] si se muestran en este sitio.
- **Prohibidas:** resultados garantizados o «#1» asegurado, descuentos y promociones, «gratis» sin confirmación, mostrar un caso extranjero como si fuera ecuatoriano.
- **Casos y clientes locales documentados:** solo Holographic Ecuador. El resto de clientes de Ecuador: [dato].

## Personas y credenciales

La agencia no tiene credencial profesional que verificar en un registro público.

| Persona | Cargo | Credencial verificable | Número de registro | Enlace al registro | Verificada el |
|---|---|---|---|---|---|
| Sebastián Rincón | CEO de Since (kit); autor «Especialista en Marketing Digital - Since Marketing Ecuador» (`_data/authors.yml`) | No aplica | No aplica | No aplica | [dato] |
| Julián Franco | autor «Desarrollador Web & Consultor SEO en Colombia» (`_data/authors.yml`) | No aplica | No aplica | No aplica | [dato] |

Nombre, cargo y años de experiencia de quien hace SEO: [dato] (pendiente de Since 5).

## Conversión

- **Acción principal del sitio:** WhatsApp (`_includes/button-whatsapp.html`, `_includes/button.html`) [confirmar].
- **Mensaje prellenado base:** «Hola, quiero información sobre sus servicios de marketing digital» (`_includes/button-whatsapp.html`) [confirmar]. Mensaje propio de Ecuador: [dato].
- **Qué pasa después del contacto:** el equipo comercial responde por WhatsApp, avisa desde el primer mensaje que está en Bogotá, propone videollamada y envía propuesta en PDF con el plan recomendado (kit comercial Ecuador, `_plans/informes/2026-10-08-kit-comercial-ecuador.md`) [confirmar] que sigue vigente. Tiempo de respuesta: [dato].
- **Línea base de cierres:** 0 cierres en Ecuador antes del 2026-10-08 (kit).
- **Eventos de contacto en GA4:** `whatsapp_contact`, que se dispara al abrir WhatsApp desde el 2026-11-18 (commit `d4a850d`; estado). Lista completa de eventos clave: la averigua el equipo en GA4; no se pide a Since.

## Canales y permisos

- **Perfil de Google:** no existe ficha en Ecuador. Una ficha se abre solo si hay una sede real donde se atiende a clientes, nunca con una dirección fiscal ni donde nadie atiende (`seo-local.md`, línea 89; `directorios-y-plataformas-por-pais.md`, línea 216). Since atiende en remoto desde Bogotá y no tiene sede en Ecuador: no se abre ficha. La de Bogotá es la de Colombia.
- **Redes:** Instagram `https://www.instagram.com/sincemarketingecuador`, Facebook `https://www.facebook.com/SinceMarketingEcuador`, LinkedIn `https://www.linkedin.com/company/since-marketing-digital-ecuador`, TikTok `https://www.tiktok.com/@sincemarketingecuador` (`_config.yml`, `social`) [confirmar].
- **Correos en nombre del cliente:** no autorizado.
- **Quién aprueba los cambios:** Julián decide el calendario SEO y las mediciones (estado); por parte de Since: [dato].

## Medición y publicación: GitHub Pages, rama main y Search Console `https://agenciamarketingecuador.com/`

- **Hosting y dominio:** `agenciamarketingecuador.com` en GitHub Pages con GitHub Actions (estado). Comprobado el 2026-12-08: `curl -sI https://agenciamarketingecuador.com/` devuelve `HTTP/1.1 200 OK` y `Server: GitHub.com`; `CNAME` contiene `agenciamarketingecuador.com`. Decisión de Julián (2026-12-02): pasará a Cloudflare Pages en la cuenta de Since, en un cambio aparte. A nombre de quién quedan dominio, hosting y cuentas: [dato].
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
