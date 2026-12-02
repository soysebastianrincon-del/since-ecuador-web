> Estado: ejecutado (2026-10-08)

# 2026-10-08 — Objeciones "equipo en Colombia" y "quiero grabación presencial"

## Contexto

Los prospectos de Ecuador escriben más que los de Colombia, pero no se ha cerrado ninguna venta. Según el usuario hay dos motivos:
1. Se enteran de que el equipo está en Colombia y desconfían.
2. Quieren que quien maneja sus redes vaya a su negocio a grabar y editar.

Since trabaja a distancia con clientes de todas las ciudades y no ofrece producción audiovisual desde el 2026-06-30.

## Hallazgos

**El sitio escondía el origen**
- Ninguna página decía dónde está el equipo, y el schema declaraba `addressCountry: "EC"` sin dirección.
- Contacto afirmaba "8 años dominando el mercado ecuatoriano". El prospecto descubría Colombia después, por pistas sueltas: testimonios de Haskell Colombia, el archivo `agencia-marketing-bogota.avif` con alt "en Ecuador" y el autor "Consultor SEO en Colombia".

**La objeción presencial no tenía respuesta**
- Lo remoto aparecía solo en FAQs de una línea.
- Nada explicaba quién graba el material.

**Contacto tenía afirmaciones insostenibles**
- "Tu marca escala en 90 días. O no pagas": esa garantía no existe en el sitio de Colombia.
- "2 cupos disponibles para Q2 2026", ya vencido.
- "ESTRATEGA ONLINE AHORA" fijo.
- Un testimonio anónimo con ROAS y "+280%" sin fuente.

**Datos de GA4 (propiedad 525233801, 2026-07-07 a 2026-10-07)**
- 32 eventos `whatsapp_contact`. Por página:
  - `/contacto/`: 8 (6 desde Ecuador);
  - `/servicios/marketing-b2b/`: 6;
  - home: 4;
  - `/nosotros/`: 6 (4 desde EE. UU.);
  - redes sociales: 4.
- GA4 subreporta desde mayo (ver 2026-09-26), así que estas cifras sirven como tendencia y no como totales.

**GSC (2026-07-07 a 2026-10-05)**
- Las páginas con más clics son el post de precios de marketing digital (149), redes sociales (58), influencers (40) y video corporativo (32, ya redirigido a redes).
- No hay demanda de búsqueda para "agencia remota" ni "a distancia" en Ecuador (Ubersuggest, locId 2218). "Community manager remoto" son búsquedas de empleo.

## Acciones

**Página nueva**
- `como-trabajamos.html` (`/como-trabajamos/`): página de apoyo a la conversión, sin keyword propia para no canibalizar la home. Tiene:
  - la oficina de Bogotá;
  - el caso Holographic Ecuador;
  - el proceso en 5 pasos;
  - qué hace el cliente y qué hace Since;
  - por qué no se envía a alguien a grabar;
  - 2 testimonios reales;
  - FAQ con FAQPage;
  - CTA con `data-location="como-trabajamos-cierre"`.

**Bloque reutilizable**
- `_includes/equipo-remoto.html`, con el parámetro `ciudad`. Dice "Nuestro equipo está en Bogotá y trabaja con empresas de [ciudad]" y tiene tres puntos:
  - mismo horario;
  - equipo completo;
  - tu equipo graba y Since hace el resto.
- Está incluido en:
  - la home, tras "Cómo trabajamos";
  - las 6 landings de ciudad, antes de las FAQ;
  - el servicio de redes sociales, tras "Cómo gestionamos";
  - el servicio B2B, antes de los planes.

**Páginas existentes**
- **Home:** FAQ "¿Dónde está ubicada Since?" y "¿Van a venir a grabar a mi negocio?".
- **Redes sociales:**
  - FAQ "¿Van a venir a grabar fotos y videos?" y "¿Dónde está el equipo?";
  - la FAQ de Quito y Guayaquil ahora menciona Bogotá.
- **Nosotros:**
  - alts corregidos (Bogotá);
  - la sección "presencia en Ecuador, Colombia y Venezuela" pasa a "Oficina en Bogotá, clientes en Ecuador, Colombia, Venezuela y Panamá", con la dirección y un enlace a `/como-trabajamos/`.
- **Contacto, reescrito con datos verificables:**
  - 8+ años, 70+ empresas, 4 países, 0 permanencia;
  - testimonio real de Belleza Vital (+35%);
  - FAQ de ubicación y grabación;
  - `data-location` en los dos WhatsApp;
  - fuera los cupos, la garantía de 90 días, "online ahora" y el testimonio anónimo.
  - Se borraron de `contacto.css` las reglas que quedaron sin uso: `urgency-badge`, `urgency-dot`, `live-status`, `pulse-dot`, `escasez-alert` y sus keyframes.
  - Se corrigieron dos desbordes: el correo largo con `overflow-wrap`, y `.testimonio-destacado-content` con `min-width: min(280px, 100%)`, que desbordaba 9 px a 320 también en producción.

**Componentes y metadatos**
- **Schema:** `ProfessionalService.address` con la dirección real de Bogotá, la misma de since-web.
- **`_includes/button.html`:** parámetros opcionales `location` (que genera `data-location`) y `wa_text` (que va como `?text=` en el `href`). El número sale de `site.telefono` en lugar de estar fijo en el include.
- **`_includes/header.html`:** `location="hero"` en los heroes de los layouts general y servicios.
- **Footer:** enlace "Cómo trabajamos".
- **`llms.txt`:** oficina en Bogotá y enlace a `/como-trabajamos/`.

**Kit comercial**
- `_plans/informes/2026-10-08-kit-comercial-ecuador.md`: guion de WhatsApp, respuestas a objeciones, guion del video del equipo, estructura de la propuesta, guía de grabación para el cliente y qué medir.

**QA**
- Build OK y JSON-LD válido en las 7 páginas tocadas.
- Sin desborde horizontal a 390 y 320 px en `/como-trabajamos/`, `/contacto/`, `/nosotros/`, Quito, Manta, redes y B2B.
- Las alertas de `auditoria.py` que quedan sobre esas páginas son enlaces globales que ya existían (footer, flotante, home).

## Datos confirmados por Since (2026-10-08, segunda vuelta)

- Since entrega guiones y ejemplos de grabación: una guía completa.
- La edición de video está incluida en todos los planes. Lo único que no hace Since es tomar las fotos y los videos.
- Pago desde Ecuador: apps de pagos entre Ecuador y Colombia, sin sobrecostos.
- Holographic Ecuador es la referencia con nombre (empezó en Colombia y creció en Ecuador).

Se aplicaron en:
- `/como-trabajamos/`: pasos 2 a 4, "qué hacemos", FAQ de grabación y FAQ nueva "¿Cómo pago desde Ecuador?" en lugar de la de moneda;
- el bloque `equipo-remoto`;
- las FAQ de la home, redes sociales y contacto. En redes, "Los planes superiores suman video" pasa a "Todos los planes incluyen edición de video";
- el kit comercial, que ya no tiene `[confirmar]`.

## Segunda vuelta: mejoras pedidas

**`style=` de las landings de ciudad:** 126 atributos (21 por página) reemplazados por clases al final de `_includes/css/pages.css`:
- `.service-individual-content--compacta`, con su `h3`;
- `.contact_info--claro`;
- `u-mt-1`, `u-mt-15`, `u-mt-2`, `u-mb-3`, `u-mb-4`, `u-mx-auto` y `u-my-4`.

Verificación: estilos computados de los 128 elementos (126 de ciudades y 2 de la home) antes y después, a 390 y 1280 px, con 0 diferencias. Solo queda el `<noscript>` oficial de GTM.

**"ROAS 5x" de la home:**
- se presentaba como "retorno promedio" y ahora dice "Retorno en el caso Haskell Venezuela", con enlace al caso;
- el "CTR +7%" se atribuye al caso Holographic Ecuador.

**H1 de Ambato a 320 px:** "agroindustria" desbordaba 2 px, también en producción. En `critical.css`, `.header_general h1` baja a 2.75rem solo por debajo de 360 px.

**QA:** sin desborde a 320 y 390 en la home, las 6 ciudades, hoteles, clínicas, `/como-trabajamos/`, contacto y nosotros. JSON-LD válido.

## Tercera vuelta: correcciones restantes

**`style=` en redes sociales, campañas, hoteles y clínicas:** 27 atributos reemplazados por clases en `pages.css`:
- `u-mb-1`, `u-mb-15`, `u-p-4-0` y `u-mw-700`;
- `.nota-suave`, `.highlight--precio` y `.numero-grande`.

Estilos computados de los 29 elementos antes y después, a 390 y 1280 px: 0 diferencias.

**ROAS sin fuente en `/servicios/campanas-ads-y-embudos-de-venta/`:**
- el title y la description ya no dicen "ROAS 2.5x";
- la FAQ explica que el objetivo se fija con los números del cliente y cita el caso Haskell Venezuela (5x);
- se quitaron los rangos "ROAS esperado" de los tres planes y la frase "El 60% de empresas… 2.5x promedio";
- la "Garantía: ROAS mínimo de 2.5x en 3 meses" pasa a "Compromiso: revisión estratégica sin costo si a los 30 días no hay tendencia positiva", que es lo que ya decía la FAQ de esa página.

Ninguna de esas cifras existía en el sitio de Colombia.

**Botón flotante de WhatsApp:**
- `WhatsAppModule.hideWhileHero()` en `js/code.js` observa el hero con IntersectionObserver y pone `hero-visible` en `<body>`;
- `universal.css` oculta el botón y el globo con esa clase, con transición y respeto a `prefers-reduced-motion`;
- probado en una página de ciudad, en redes y en la home: oculto arriba, visible tras el hero y oculto otra vez al volver.

**QA:** sin desborde a 320 y 390 en las 4 páginas. JSON-LD válido. El auditor no reporta las clases nuevas como sin uso.

## Cuarta vuelta: layout de categorías del blog

**`_layouts/categoria.html`:** los 15 `style=` y los `onmouseover`/`onmouseout` que simulaban el hover se reemplazaron por clases `cat-*` al final de `pages.css`. El hover ahora es `:hover` y `:focus-visible` en CSS.

**Verificación:**
- estilos computados de los 54 elementos de las 4 categorías antes y después, a 390 y 1280 px: 0 diferencias;
- hover forzado con CDP: borde izquierdo de 3 px dorado y padding de 1.25rem, igual que el JS anterior;
- `.cat-encabezado h1` baja a 2.75rem por debajo de 360 px, porque "Herramientas" desbordaba 8 px a 320. Sin desborde a 320 y 390.

## Decisiones tomadas sin confirmación del cliente

- Que el cliente graba con el celular siguiendo la parrilla. Se deduce de que Since no hace producción audiovisual y de que los planes incluyen "parrilla de contenido". El sitio no promete edición de video.
- Que "Desde 2018" y "más de 70 empresas" se mantienen como cifras oficiales (ya estaban publicadas).

## Pendientes

- Grabar el video del equipo (guion en el kit).
- Medir 30–60 días después del deploy:
  - `whatsapp_contact` por `button_location` (`hero`, `contacto-whatsapp`, `contacto-cierre`, `como-trabajamos-cierre`);
  - visitas a `/como-trabajamos/`;
  - objeciones en las conversaciones;
  - cierres en Ecuador (línea base: 0).
- Queda el `--items-count` de los carruseles de logos (`logos-slider.html`, `slider.html`), que Liquid calcula según la cantidad de logos. Se deja así a propósito.
