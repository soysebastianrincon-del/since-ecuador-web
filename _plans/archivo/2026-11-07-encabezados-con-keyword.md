> Estado: ejecutado (2026-11-07)

# Encabezados H1–H3 con keyword (2026-11-07)

## Contexto

Regla de Juli: cada H1–H3 lleva una keyword real, distinta en cada encabezado de la misma URL y elegida por intención de búsqueda. Leídos en orden, los encabezados cuentan la oferta. Se reescriben las fórmulas prohibidas ("Por qué elegir Since…", "Cómo trabajamos", "Conoce…", "¿Listo…?", "¿Tienes una empresa en…?", "Servicios relacionados:", "Ventajas…") y los encabezados sin keyword. Ningún encabezado ofrece algo gratis. Este sitio solo usa keywords de Ecuador. Complementa `estrategia/2026-09-28-mapa-keywords-subtitulos.md`.

## Hallazgos

GSC query × página, 90 días (2026-08-09 a 2026-11-07), 500 filas. Siguen en los encabezados las queries que ganan las URLs: "agencia seo quito" (pos. 26), "agencia digital guayaquil" (24), "agencia de pauta digital en quito" (34), "agencia digital en quito" (32), "gestión de redes sociales en ecuador" (18), "agencia de ia en ecuador" (19), "agencia de publicidad" (home, 38).

- `/marketing-digital-clinicas-ecuador/` recibe impresiones por "agencia de marketing medico" (22 / pos. 25). Esa keyword es de otro sitio de la agencia, así que sale de los encabezados.
- `/servicios/posicionamiento-web-seo/` tenía el H2 "Asesor SEO en Quito, Guayaquil y todo Ecuador", demasiado cerca de "consultor SEO", que también es de otro sitio.

## Acciones (191 encabezados en 54 archivos)

- **Home:** casos con su cifra (Haskell sin "Colombia" en el encabezado), H3 de precios con keyword ("Precio del manejo de redes sociales: desde $180/mes"…), "Cómo trabajamos…" → "Agencia de publicidad en Ecuador que mide estrategia, pauta y contenido en ventas". Las cifras "+57/6+/100%" de `/blog/` pasan a `<p class="h3">`.
- **Ciudades (6):** "Por qué elegir Since entre las agencias de…" → "Qué ofrece Since frente a otras agencias de… de [ciudad]"; "¿Tienes una empresa en [ciudad]?" → "Cotiza con una agencia de pauta digital en Quito", "…agencia digital en Guayaquil", etc.; sectores de Ambato, Loja y Manta con keyword.
- **Clínicas y hoteles:** "marketing médico" → "marketing para clínicas" y "captación de pacientes"; títulos del include `otras-ciudades` con keyword.
- **`/como-trabajamos/`:** H1 "Marketing digital a distancia para empresas de Ecuador desde Bogotá" y 10 encabezados más. El include `equipo-remoto` cambia sus 3 H3.
- **Servicios (7):** "Por qué elegir Since…" en campañas y SEO, procesos con keyword, "Agenda una demo gratuita" y "Contáctanos para una asesoría gratuita" sin oferta gratis, "Guía gratuita de…" → "Guía de…", "Asesor SEO…" → "Agencia de posicionamiento web en Quito, Guayaquil y todo Ecuador".
- **Precios:** "Empieza con Mercurio si…" / "Impulso si…" con la condición del cuerpo, "¿Listo para empezar?".
- **Posts (27):** los dos H3 de enlaces del cierre ("Servicios relacionados:", "Profundiza:", "Sigue aprendiendo:"…) llevan el tema del post; "Ventajas del marketing digital…", "¿Listo para elegir entre SEO y Google Ads?" y 3 H2 del post de costo de redes.
- **Plantillas:** `_layouts/categoria.html` (CTA y tarjetas) y `blog/index.html`.
- **Autores:** "Consultor SEO" → "Especialista SEO".

No se cambiaron URLs, titles, metas, cuerpo ni `last_modified_at`. Ediciones de una línea; los archivos con CRLF lo conservan.

## Pendientes

- Sin tocar: legales, 404, gracias, buscar, `landing-leadsy`, `testimonios-de-clientes` y `recursos-gratuitos` (noindex); preguntas exactas ("¿Qué es el marketing digital?", "¿Qué es el SEO?", "¿Qué es el GEO…?", "Cómo funciona el marketing digital/el SEO…"); nombres de caso y persona; etiquetas "Sin pauta profesional"/"Con Since"; H3 de pasos y fases que ya llevan el término del tema.
- El agente IA mantiene en el cuerpo la demo de 30 minutos "sin compromiso". El encabezado ya no dice "gratuita".
- `/blog/` muestra "+57 clientes", `servicios.html` dice +70.
- Medir en GSC a las 3–4 semanas con las mismas dimensiones.
