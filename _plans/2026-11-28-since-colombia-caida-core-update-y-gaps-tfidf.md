# Caída de noviembre y gaps frente al top 10 — Since Colombia (2026-11-28)

Copia para el equipo: el original está en `since-web/_plans/`, carpeta que git ignora en ese repo, así que esta es la versión que llega con `git pull`. El documento de Ecuador está al lado: `2026-11-28-caida-core-update-y-gaps-tfidf.md`.

Julián pidió revisar el diagnóstico del equipo sobre la caída de los dos sitios y convertirlo en trabajo. Fuentes: Search Console (propiedad `https://agenciasincemarketing.com/`), historial de git, SERP de Ubersuggest (Colombia, sin refrescar: recogidas entre el 3-sep y el 26-nov) y el HTML servido de cada página del top.

## Hallazgos

### Posición media 21,7 → 30,8 entre el 23-oct y el 26-nov

| Ventana | Clics | Impresiones | Posición |
|---|---|---|---|
| 23-oct a 5-nov | 123 | 23.909 | 21,7 |
| 13-nov a 26-nov | 99 | 20.999 | 30,8 |

Solo Colombia: 88 → 65 clics, posición 21,7 → 32,1. Con tan pocos clics, la posición es la señal fiable.

### El update y los cambios propios del 6 y 9-nov se pisan

- Core update: del 10 al 24-nov.
- 6-nov (`552007e`, `7939644`): titles, H1 y descripciones de SEO, diseño web y Bogotá; FAQ de home y Bogotá.
- 9-nov (`a8bf202`): H2/H3 con keyword en todo el sitio. Está en vivo; no es cierto que la home siguiera sin publicar.
- 9-nov (`0be4277`): el title de «Qué es B2B» perdió "Significado".
- 27-nov (`22ae8a4`): se volvió a tocar la meta de B2B en plena ventana de medición.

### Cada página cae en una fecha distinta

| Página | Cae el | Posición (Colombia) | Lectura |
|---|---|---|---|
| `/servicios/branding/` | 4-nov | 13 → 35 → 44 | Antes de los cambios y del update |
| `/servicios/posicionamiento-web-seo/` | 12-nov | 11 → 50 | Tres días después del cambio de H2; ya había perdido "agencia seo" el 2-nov |
| `/` | 15-nov | 31 → 43 | Seis días después del cambio |
| `/publicidad-digital-bogota/` | 19-nov | 28 → 42 | Mejoró del 9 al 14-nov (23-28) antes de caer |
| `/blog/que-es-b2b-…/` | 12-nov | sigue en 7-9 | Pierde impresiones: "que es b2b" pasa de 55-64 al día a casi cero |

### Las páginas de Since son más largas que el top y repiten más la keyword

| Consulta → página | Palabras Since / mediana top | H2-H3 Since / top | Sobreuso (peso TF-IDF Since / top) | Subtemas del top que faltan |
|---|---|---|---|---|
| agencia de marketing digital → home | 1.475 / 886 | 40 / 25 | "desde" 9,8 / 0,5 | datos y medición (8 y 7 de 10), canales, inteligencia artificial, diseño |
| agencia de publicidad → home | 1.475 / 728 | 40 / 16 | "google" 8,3 / 0,9 | "agencia de publicidad" como frase (0 en Since), creatividad, experiencia |
| agencia de marketing digital bogota → Bogotá | 930 / 860 | 25 / 21 | "bogota" 20,4 / 3,9 | redes sociales (7 de 9), marca, crecimiento, experiencia |
| agencia seo → servicio SEO | 1.222 / 848 | 30 / 25 | "conversion" 5,4 / 0 | visibilidad (5 de 5), enlaces (4 de 5), Google Business Profile y reseñas (3 de 5) |
| diseño de paginas web → diseño web | 1.366 / 669 | 32 / 25 | "codigo" 6,4 / 0 | tiendas virtuales, equipo, calidad |
| que es b2b → post | 1.147 / 968 | 25 / 25 | "marketing" 12,6 / 2,4 | ventas (8 de 9), relaciones comerciales, proceso, mercado |
| b2c → post | 1.034 / 950 | 25 / 21 | keyword 40 ‰ contra 18,9 ‰ | comercio electrónico (7 de 9), ventas, atención al cliente, ventajas |

Lectura:
- Falta de texto no es el problema: en las cinco páginas comerciales Since tiene entre un 8 % y un 100 % más de palabras que la mediana del top.
- Bogotá repite la ciudad cinco veces más que el top. Es coherente con la sospecha sobre los encabezados del 9-nov.
- Los posts de B2B y B2C hablan de marketing digital; el top habla de ventas y comercio. Hay desajuste de intención.
- "agencia de branding" no tuvo páginas suficientes en la SERP guardada para comparar.

### El top de cada consulta comercial lleva pack local

"agencia de marketing digital", "agencia de publicidad", "agencia seo", "diseño de paginas web" y "agencia de marketing digital bogota" muestran pack local; las tres primeras, además, AI Overview. "agencia de publicidad" está dominada por listados ("Top 10 de agencias…"). "que es b2b" y "b2c" los ocupan DocuSign, Wix, HubSpot, Salesforce y Wikipedia (autoridad 58-96): el retorno esperado de retocar esos posts es bajo.

### Lo que hacen las páginas en inglés, portugués, alemán y francés y falta aquí

Dos agentes abrieron 29 páginas (13 en inglés, 6 en portugués, 5 en alemán, 5 en francés). Los tipos de artículo ("cuánto cuesta", "cómo elegir agencia", "agencia vs. freelance") ya existen en español; lo que falta son bloques dentro de la página:

| Bloque | Ejemplo | Página de Since |
|---|---|---|
| Propiedad de dominio, hosting y accesos a nombre del cliente, sin permanencia | visualweb.com.au/web-design-melbourne/ · nyxmarketing.com.br ("Como a NYX cobra") | Todos los servicios |
| Plazo de entrega por plan junto al precio y precio por página extra | visualweb.com.au/web-design-melbourne/ | Diseño web |
| Costo del primer año y de los siguientes | moceri.fr/prix-creation-site-internet/ | Diseño web |
| Tabla de precios de mercado con fuente por fila y fecha de corte | eom.de/insights/seo-kosten/ | Posts de precio |
| Costo de nómina con prestaciones frente a agencia y freelance | eom.de · aintegrare.com.br/quanto-custa-gestao-redes-sociais | Post «cómo elegir agencia» |
| Cómo comparar cotizaciones y señales de propuesta barata | inrage.fr/blog/combien-coute-un-site-internet | Posts de precio |
| Equipo con nombre, cargo y años en la página de servicio; NIT visible | rapidseo.london | SEO, Bogotá, home |
| Ejemplos de cálculo por tipo de cliente y punto de equilibrio | eom.de | SEO, Ads |

Demanda de URLs nuevas en Colombia (Ubersuggest): "agencia o freelance" 0, "cuanto gana un community manager" 30, "mensajes para vender por whatsapp" 10. Por eso van como bloques y no como páginas nuevas.

Evidencia externa: Google evalúa el sitio completo en un core update; Sistrix midió caídas del 13 al 22 % en sitios de definiciones (Reino Unido, dic. 2025). No hay estudios sobre páginas de agencias ni sobre el update de noviembre de 2026: aplicarlo a Since es inferencia.

## Acciones

Ninguna en el sitio. Este documento y sus scripts de lectura (`since_gsc.py`, `since_dia.py`, `since_tfidf.py`, en el scratchpad de la sesión) son el único resultado.

## Pendientes

1. **Hasta el 3-dic, no tocar páginas existentes.** La medición compara 26-oct a 1-nov y 2 a 8-nov contra 25-nov a 1-dic.
2. **Pedir a Since ahora** los datos de los bloques: `[plazo de entrega por plan]`, `[a nombre de quién quedan dominio, hosting y cuentas]`, `[permanencia mínima y aviso]`, `[costo de renovación anual de una web]`, `[nombre, cargo y años de quien hace SEO]`, `[NIT]`.
3. **Desde el 3-dic, un tipo de cambio por página y como máximo un tercio de las páginas con clics a la vez:**
   - Servicio SEO: devolver los H2 anteriores al 9-nov si no se recupera; después, sección de SEO local (Google Business Profile, reseñas) y de enlaces, solo si Since lo ofrece.
   - «Qué es B2B»: devolver "Significado" al title.
   - Bogotá: bajar las repeticiones de la ciudad y sumar redes sociales con dato propio.
   - Diseño web: plazo por plan, propiedad y costo del primer año.
4. **Ficha de Google de Bogotá:** revisar categoría, servicios y reseñas; el pack local aparece en todas las consultas comerciales.
5. Refrescar las SERP de Ubersuggest (2 créditos cada una) antes de editar: varias son anteriores al update.

## 9 tarjetas en Trello para este sitio (tablero Juli, creadas el 28-nov)

| Lista | Tarjeta | Enlace |
|---|---|---|
| Julian | Pedir a Since los 6 datos de los bloques (1-dic) | https://trello.com/c/uA7yMWpS |
| Julian | Revisar la ficha de Google de Bogotá | https://trello.com/c/DRUsEjHq |
| Camilo | [CLAUDE] Medir el core update con base anterior al 6-nov (3-dic) | https://trello.com/c/RZm9jQfz |
| Camilo | [CLAUDE] Devolver los H2 del servicio SEO y «Significado» al title de B2B, si no hay recuperación | https://trello.com/c/ZEdKS6Zq |
| Camilo | [CLAUDE] SEO local y enlaces en el servicio SEO | https://trello.com/c/BAHF6yBg |
| Camilo | [CLAUDE] Refrescar las SERP y repetir el TF-IDF | https://trello.com/c/kN0K7wzo |
| Sofia | Bajar las repeticiones de «Bogotá» y «Quito» en las páginas de ciudad | https://trello.com/c/7YZk4kAO |
| Sofia | Plazo por plan, propiedad del dominio y costo del primer año en diseño web | https://trello.com/c/PhrdcGSn |
| Sofia | Costo de un empleado con prestaciones frente a la agencia en «cómo elegir agencia» | https://trello.com/c/BaDMWzsW |

Se crearon 13 en total; las otras 4 son solo del sitio hermano. Ninguna página existente se toca antes de la medición del 3-dic.
