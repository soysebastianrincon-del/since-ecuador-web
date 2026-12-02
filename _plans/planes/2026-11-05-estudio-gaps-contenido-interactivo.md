> Estado: en curso (2026-11-05). Pendiente del aval del usuario: no hay registro de aprobación. La primera jugada, el generador de link de WhatsApp, se publicó el 2026-11-30 (commit `c8170b8`); las demás siguen sin empezar.

# Estudio: gaps de competencia + estrategias internacionales de contenido interactivo — Since Ecuador

**Fecha:** 5 de noviembre de 2026
**Sitio:** agenciamarketingecuador.com
**Estado:** investigación terminada, **pendiente de tu aval**. No se tocó ningún archivo del sitio.

**Fuentes de datos usadas:**
- **Ubersuggest** (cuenta francojuliancho@gmail.com, plan tier0), ubicación **Ecuador (locId 2218)**, idioma español. Volúmenes = búsquedas mensuales estimadas en Ecuador. SD = dificultad SEO (0–100).
- **SERP Ecuador** vía Ubersuggest: "agencia de marketing digital ecuador" (recolectada el 29/09/2026), "crear link de whatsapp" y "mejores horas para publicar en instagram" (recolectadas hoy, 05/11/2026).
- **Repo local** `since-ecuador` (estructura actual, 34 posts, 7 servicios, `_plans/` previos).
- **Investigación web** de agencias y estudios de EE. UU./España (fuentes al final).

**Limitaciones (para que sepas qué tan firme es cada dato):**
- Ubersuggest no tiene datos de competidores orgánicos para el dominio en Ecuador (el sitio aún tiene muy pocas keywords detectadas: 14 en oct-2026, DA 5). Por eso los competidores salen de la SERP real, no de un "gap de keywords" automático.
- No pude abrir las webs de los competidores ecuatorianos (bloqueadas en esta sesión). Lo que digo de ellos sale de sus títulos en la SERP y de una búsqueda web. **No encontré** ninguna agencia ecuatoriana con calculadora, cotizador o herramienta gratuita; eso no prueba que no exista. Si quieres, lo confirmo entrando con tu navegador (te preguntaría primero con qué perfil).
- Varias estadísticas internacionales de conversión vienen de proveedores de herramientas interactivas (Interact, Outgrow), que tienen interés en que los números sean altos. Las uso como orientación, no como promesa.
- No volví a consultar Search Console. Uso la auditoría del 22/09/2026 del proyecto.

---

## 1. Resumen ejecutivo

1. **En Ecuador, ninguna agencia está usando herramientas interactivas.** En el top de "agencia de marketing digital ecuador" (140 búsquedas/mes, SD 27) solo hay páginas de servicio tradicionales y directorios. Los títulos que mejor funcionan meten pruebas concretas ("64 clientes", "Growth, Ads + IA"). Since compite en el mismo terreno que todos.
2. **En EE. UU. las agencias líderes no ganan con más artículos. Ganan con 3 cosas:** herramientas gratuitas (WebFX, HubSpot, Neil Patel), precios transparentes con calculadora (WebFX) y estudios con datos propios que les traen enlaces y citas en IA (Siege Media). Las tres se pueden adaptar a Since.
3. **Las herramientas interactivas resisten mejor a la IA de Google.** Las respuestas generadas por IA resumen bien las guías del tipo "qué es" o "cómo hacer". Una herramienta, en cambio, hay que usarla en la página. Matiz importante: Google ya genera calculadoras simples dentro de sus respuestas. Lo que sigue a salvo son **las herramientas que usan datos propios** (por ejemplo, los precios reales de Since en Ecuador). Por eso la recomendación es: **pocas herramientas, con datos que solo Since tiene.**
4. **La mayor oportunidad de tráfico real encontrada es WhatsApp.** "link de whatsapp" tiene 4.400/mes, y sus variantes para crear o generar el link suman unas 2.700/mes más. Todas tienen dificultad baja-media. Encaja directo con tus servicios de ventas por WhatsApp y el agente IA.
5. **La mayor oportunidad de conversión es un cotizador con tus precios reales**, dentro de los posts "cuánto cuesta" que ya rankean. Así no se crea ninguna URL nueva que canibalice.

---

## 2. Cómo está estructurado hoy el sitio (lo que tiene y lo que le falta)

**Tiene:**
- 34 posts, 7 servicios, 8 landings de ciudad/sector, 2 páginas de precios (`/precios-google-ads-ecuador/`, `/precios-redes-sociales-ecuador/`).
- Un clúster BOFU fuerte de "cuánto cuesta" (marketing, SEO, Google Ads, página web, branding, redes, video). Es tu motor de tráfico. Según el informe del 29/06, el post de marketing digital solo tenía el 36–40% de los clics.
- `/recursos-gratuitos/` con 3 ebooks PDF a cambio del correo. Es contenido estático y descargable.
- JS propio mínimo (`buscador.js`, `canales.js`, `parallax.js`, etc.). **Cero herramientas interactivas.**

**Le falta (gaps frente a las agencias top):**

| Gap | Agencias que lo hacen bien | Since hoy |
|---|---|---|
| Herramientas gratuitas que traen tráfico y leads | WebFX (/tools: calculadora de CPA, prueba de legibilidad, embudo), HubSpot (Website Grader, que analizó más de 4 millones de sitios), Neil Patel (SEO Analyzer) | No tiene |
| Calculadora de precios con tarifas reales | WebFX (precios públicos + calculadora de PPC), Fénix Byte en España (cotizador web en ~2 min) | Tiene posts de precios, pero ningún cálculo personalizado |
| Estudios con datos propios que ganan enlaces y citas en IA | Siege Media (estudios trimestrales para clientes: +3.500 enlaces para Huntress en 15 meses) | No tiene datos propios publicados |
| Diagnóstico o autoevaluación como gancho | HubSpot Website/AEO Grader, agencias con "website grader" | Solo el formulario de contacto |

**Pendiente técnico relacionado:** `recursos-gratuitos.html` y `testimonios-de-clientes.html` tienen el `canonical` apuntando a **agenciasincemarketing.com** (otro dominio) y `sitemap: false`. Ya estaba anotado en `_plans/archivo/2026-09-26-revision-visibilidad-organica.md`. Si `/recursos-gratuitos/` va a ser el hub de herramientas, **hay que arreglarlo antes**. Si no, la autoridad que ganen las herramientas se va a otro dominio.

---

## 3. Qué hacen los competidores en Ecuador (SERP real)

SERP de "agencia de marketing digital ecuador" en Ecuador (recolectada el 29/09/2026): AI Overview en la posición 1, luego agenciadigital.com.ec, un local pack (hellomediaec, agenciatrasciende, polimedios), monkeyplusbc.com, innovacenter.ec ("Growth, Ads + IA"), linkatomic (directorio), flamacreators, altitude.ec ("Generación de Leads"), serendipia.ec, simbolointeractivo (DA 36), bluenova ("Agencia de Marketing Quito 2026: 64 clientes").

**Lectura:**
- Todos usan el mismo formato: página de servicio + ciudad. **Nadie ofrece una herramienta.**
- La SERP ya tiene AI Overview y local pack. Para la keyword genérica, el clic orgánico está muy repartido.
- Hay dos patrones de título que vale la pena copiar y mejorar: **una cifra de prueba** ("64 clientes") y **una especialización clara** ("Generación de Leads", "Ads + IA").
- Mi conclusión: pelear solo la keyword genérica rinde poco. La diferenciación tiene que venir de **activos que nadie más tiene en Ecuador**.

---

## 4. Estrategias internacionales que sí funcionan (y cómo adaptarlas)

### 4.1 "Engineering as marketing": herramientas gratuitas
- HubSpot dice que su Website Grader (hoy grader.com) es la pieza de contenido que más leads le ha generado. Neil Patel atribuye a su SEO Analyzer la mayor parte de los leads de su sitio.
- WebFX tiene una sección /tools con calculadoras (CPA/CPM, embudo de ingresos) y utilidades.
- La regla que repiten las guías del sector: **la herramienta debe estar ligada al servicio que vendes.** Si no, trae tráfico pero no clientes.
- **Para Since:** las herramientas deben llevar a WhatsApp, a precios y a la auditoría, que es lo que vendes.

### 4.2 Precios transparentes + calculadora
- WebFX se diferencia publicando rangos de precio y calculadoras de costo.
- Agencias de diseño web en España lanzan cotizadores de presupuesto web con un cuestionario guiado.
- **Para Since:** ya tienes el clúster de precios. Falta el paso de "dime tu caso y te doy tu rango".

### 4.3 Datos propios (original research)
- Siege Media construye estudios con datos propios porque los periodistas, Google y los LLM los citan como fuente primaria.
- Sprout Social domina "best times to post" con un estudio propio (~2.000 millones de interacciones, ~307.000 perfiles).
- **Para Since:** en español, los resultados sobre horarios son genéricos (España, 2025). Un estudio con datos de Ecuador sería único.

### 4.4 Por qué ahora (IA y búsquedas sin clic)
- Las consultas de definición ("qué es…") son las que más pierden clics con los AI Overviews. Las herramientas y los datos propios son las que menos.
- **Ojo:** Google ya genera calculadoras y simulaciones dentro de la respuesta. Las calculadoras de fórmula pública (IMC, interés compuesto) son las más expuestas. Las que funcionan con **datos propios** son las menos.
- **Riesgo técnico:** los bots de IA (GPTBot, ClaudeBot, PerplexityBot) no ejecutan JavaScript. Si la herramienta se renderiza solo en el cliente, para ellos la página está vacía. Esto coincide con la regla del proyecto: **HTML semántico primero y JS que mejora la página, nunca una app que se renderiza solo en el cliente.**

---

## 5. Datos de demanda en Ecuador (Ubersuggest, locId 2218)

| Keyword | Vol./mes | SD | Lectura |
|---|---|---|---|
| whatsapp business | 22.200 | 53 | Mayormente navegacional (descargar); no se persigue directamente |
| **link de whatsapp** | **4.400** | 52 | Intención de herramienta |
| **crear link de whatsapp** | **880** | 19 | Intención de herramienta, dificultad baja |
| **generar link de whatsapp** | **720** | 31 | Ídem |
| **link de whatsapp gratis** | **590** | 14 | Ídem |
| generador de link de whatsapp | 210 | 20 | Ídem |
| community manager | 2.900 | 14 | Informacional; "qué es community manager" 260 |
| roi | 1.300 | 37 | Informacional; "que es el roi" 320, "roi fórmula" 320 |
| nombres para empresas / generador de nombres para empresas | 170 / 140 | 25 / 27 | Liga con branding; los generadores con IA compiten fuerte |
| nombre de marca | 170 | 26 | Ídem |
| mejores horas para publicar en instagram | 170 | 35 | La SERP actual es genérica (España, 2025) |
| mejores horas para publicar en tiktok | 140 | 33 | Ídem |
| generador de paleta de colores | 110 | 20 | Liga con branding |
| agencia de marketing digital ecuador | 140 | 27 | Comercial; SERP saturada |
| auditoría seo gratis / calcular roi marketing digital | 10 / 10 | — | Casi sin volumen: valen para conversión, no para tráfico |
| pagina web precio (y variantes) | ~10 c/u | — | Casi sin volumen con la palabra "calculadora/cotizador" |

**Descartado a propósito:** las calculadoras con mucho volumen en Ecuador pero fuera del negocio (liquidación 1.600, décimo tercer sueldo 1.600, IVA, IMC, etc.). Traerían visitas que nunca contratarían una agencia y diluirían la relevancia temática del sitio.

---

## 6. Propuestas priorizadas

Cada propuesta indica: qué es, dato que la respalda, cómo evitar la canibalización y esfuerzo.

### P1. Generador de link de WhatsApp para empresas *(tráfico TOFU + puente a servicio)*
- **Qué:** página-herramienta. El usuario pone su número (con +593 por defecto) y un mensaje prellenado, y obtiene su link wa.me, un **código QR** descargable y un **botón listo para pegar en su web**. Incluye una plantilla de mensajes por sector (clínica, restaurante, hotel, B2B), aprovechando los sectores que ya trabajas.
- **Mejora sobre lo que existe:** los resultados actuales son generadores genéricos, varios en inglés. La de Since sería la única pensada para negocios ecuatorianos, con QR, plantillas por sector y guía de "qué hacer después" (WhatsApp Business, catálogo, automatización con IA).
- **Demanda:** ~2.700/mes sumando variantes de intención de herramienta; la principal tiene 4.400/mes.
- **Canibalización:** URL nueva con intención distinta (herramienta) frente a `estrategia-ventas-whatsapp` y `automatizacion-marketing-whatsapp-ia-ecuador` (estrategia). La herramienta **enlaza** a esos posts y a `/servicios/agente-ia-ventas/`. No repite su contenido.
- **Esfuerzo:** bajo. JS vanilla; el QR se genera en el cliente. El texto explicativo, el FAQ y los ejemplos van en HTML estático.

### P2. Cotizador de marketing con precios reales de Since *(conversión BOFU)*
- **Qué:** un **include reutilizable** (`_includes/cotizador.html` + datos en `_data/precios.yml`) que se inserta **dentro** de los posts "cuánto cuesta" existentes y de las 2 páginas de precios. Pregunta 3–5 cosas (tamaño del negocio, objetivo, canales, alcance) y devuelve un rango en USD + "qué incluye" + botón de WhatsApp con el resultado ya escrito en el mensaje.
- **Por qué:** es la herramienta más difícil de copiar por la IA (usa tu tarifario) y ataca el problema documentado de **posiciones 1–9 con CTR 0%** en queries de precio. El snippet puede anunciar "calcula tu presupuesto".
- **Canibalización:** **no crea URLs nuevas.** Además, ayuda a separar intenciones: cada post muestra solo el cotizador de su servicio.
- **Requisito tuyo:** los rangos de precio reales y vigentes de Since. **No voy a inventar cifras.**
- **Esfuerzo:** medio.

### P3. Estudio "Mejores horas para publicar en Ecuador 2027" + mapa de calor interactivo *(datos propios, enlaces, citas en IA)*
- **Qué:** un estudio con datos de engagement **reales y anonimizados** de las cuentas que gestiona Since (Meta Business Suite / TikTok Analytics), publicado con un heatmap interactivo por red y sector, y metodología visible (estilo Sprout Social).
- **Demanda:** 170 + 140/mes solo en Instagram y TikTok en Ecuador; la SERP actual no tiene datos de Ecuador.
- **Por qué:** es el formato que más enlaces y citas en IA gana. Medios ecuatorianos (Primicias, El Universo, Ekos) ya publican estudios digitales de Mentinno y DataReportal; un estudio local nuevo es material de prensa.
- **Requisito tuyo:** acceso a los datos de clientes y su permiso para usarlos de forma agregada y anónima. **Sin datos reales, esta propuesta no se hace.**
- **Esfuerzo:** medio-alto; se puede actualizar cada año.

### P4. Diagnóstico de marketing en 2 minutos (quiz con puntaje) *(lead magnet)*
- **Qué:** 10–12 preguntas (web, Google, redes, WhatsApp, anuncios, medición) con un puntaje por área y 3 prioridades personalizadas. Reemplaza o complementa los ebooks de `/recursos-gratuitos/`. Es la versión de Since del Website Grader de HubSpot, pero sin backend: el sitio es Jekyll estático.
- **Demanda de búsqueda:** baja. **El valor está en convertir** el tráfico que ya tienes.
- **Opcional, fase 2:** consultar la API pública de PageSpeed Insights desde el navegador para sumar un dato técnico real del sitio del usuario.
- **Esfuerzo:** medio.

### P5. Informe anual "Estado del marketing digital en pymes de Ecuador" *(autoridad / EEAT, largo plazo)*
- **Qué:** una encuesta corta a pymes (clientes, prospectos, gremios) sobre presupuesto, canales y resultados, cruzada con datos públicos (Mentinno, DataReportal, INEC). Mentinno y DataReportal miden el **uso** de internet; **no encontré** un estudio de **inversión y resultados de marketing** de pymes ecuatorianas.
- **Esfuerzo:** alto. Para el segundo semestre, después de P1–P4.

### No recomendado por ahora
- **Generador de nombres o paleta de colores** (110–170/mes): compite con generadores de IA con mucha autoridad y lleva poco a la venta. Quizás más adelante, ligado a branding.
- **Post "qué es community manager"** (260/mes): es una consulta tipo "qué es", la más afectada por los AI Overviews. Además se pisa con `cuanto-cuesta-manejo-redes-sociales-ecuador` y `manejo-profesional-redes-sociales`. Mejor reforzar esos posts con una sección corta.

---

## 7. Arquitectura propuesta (siguiendo las reglas del proyecto)

- **Hub:** `/herramientas/` (o reutilizar `/recursos-gratuitos/` después de arreglar su canonical) con tarjetas hacia cada herramienta. Enlazado desde el footer y desde los posts relacionados.
- **Cada herramienta:**
  - `<form>` semántico con `<label>`, `<fieldset>` y `aria-live` para el resultado.
  - Funciona con teclado; el resultado se anuncia al lector de pantalla.
  - **Todo el texto (explicación, metodología, FAQ, ejemplos) en HTML estático**, legible para Google y para los bots de IA.
  - JS vanilla en un archivo por herramienta, con `defer`. Sin frameworks.
  - CSS: reutilizar los componentes y variables existentes; una sola hoja `herramientas.css` para lo nuevo.
  - Schema `WebApplication` + `FAQPage` + `BreadcrumbList`.
  - Medición: evento de GA4 al usar la herramienta y al hacer clic en el CTA.
- **Captura de leads:** sin muro obligatorio en P1 (maximiza uso y enlaces). El correo o WhatsApp se pide **después** de mostrar el resultado en P2 y P4. Es el patrón que recomiendan las guías de "free tools" para no matar el uso.

---

## 8. Orden sugerido de ejecución

| Fase | Qué | Depende de |
|---|---|---|
| 0 | Arreglar canonical/sitemap de `/recursos-gratuitos/` y `/testimonios-de-clientes/` | Tu aval |
| 1 | P1 Generador de link de WhatsApp | Tu aval |
| 2 | P2 Cotizador dentro de los posts de precios | Tus tarifas reales |
| 3 | P4 Diagnóstico en 2 minutos | Tu aval sobre preguntas y puntaje |
| 4 | P3 Estudio de horarios en Ecuador | Datos de clientes + permiso |
| 5 | P5 Informe anual de pymes | Encuesta |

---

## 9. Preguntas para ti antes de ejecutar

1. ¿Apruebas empezar por **P1 (WhatsApp)** como piloto?
2. Para **P2**, ¿me pasas (o confirmas) los rangos de precio vigentes por servicio? ¿Prefieres mostrar rangos ("desde $X") o un cálculo más fino?
3. Para **P3**, ¿Since tiene acceso a las estadísticas de las cuentas de clientes y permiso para publicarlas de forma agregada y anónima?
4. ¿El hub va en `/herramientas/` (nuevo) o reutilizamos `/recursos-gratuitos/`?
5. ¿Quieres que confirme en tu navegador si alguna agencia ecuatoriana ya tiene herramientas (para afinar la diferenciación)?

---

## Fuentes

- Ubersuggest (Ecuador, es): consultas del 05/11/2026; SERP "agencia de marketing digital ecuador" del 29/09/2026.
- WebFX — herramientas gratuitas: https://www.webfx.com/tools · índice de precios y calculadora de PPC: https://www.webfx.com/llms.txt
- HubSpot — Website Grader, más de 4 millones de sitios: https://blog.hubspot.com/blog/tabid/6307/bid/29274/HubSpot-Launches-Free-Marketing-Grader-Tool-to-Replace-Website-Grader.aspx
- Testimonios sobre grader.com y el SEO Analyzer de Neil Patel (fuente secundaria, vendedor de herramientas): https://siteauditor.com/tag/leads
- Siege Media — research reports: https://www.siegemedia.com/services/research-reports · caso Huntress: https://www.siegemedia.com/work/huntress-content-marketing
- Sprout Social — Best times to post 2026 (metodología): https://sproutsocial.com/insights/best-times-to-post-on-social-media/
- Fénix Byte — calculadora de presupuesto web (España): https://emprendedores.es/uncategorized/fenix-byte-lanza-una-calculadora-online-gratuita-para-estimar-el-precio-de-una-pagina-web/
- Herramientas en la respuesta generativa de Google y riesgo por tipo de calculadora: https://somethinginc.com/blog/generative-ui-ai-overviews-tool-page-playbook/
- Contenido interactivo invisible para los crawlers de IA si depende de JS: https://ziptie.dev/?p=1434
- Búsquedas sin clic por tipo de consulta: https://digitalapplied.com/blog/60-percent-searches-zero-click-crisis-2026-seo-strategy
- Conversión de quizzes (40,1%, dato de Interact, proveedor): https://www.webtonic.io/blog/interactive-marketing-statistics
- Ecuador Digital (Mentinno) vía El Universo: https://www.eluniverso.com/noticias/informes/185-millones-de-dispositivos-se-conectan-a-google-y-youtube-en-ecuador-nota/ · DataReportal Ecuador 2026: https://datareportal.com/reports/digital-2026-ecuador
