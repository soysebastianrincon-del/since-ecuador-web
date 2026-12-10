> Estado: vigente (2026-11-28). Sin cambios en el sitio hasta medir el 3-dic.

# Caída de noviembre y gaps frente al top 10 — Since Ecuador (2026-11-28)

Documento hermano en `since-web/_plans/planes/2026-11-28-caida-core-update-y-gaps-tfidf.md`. Complementa los tres estudios del 5-nov (`2026-11-05-*`), que proponen herramientas nuevas y no analizan la caída.

Julián pidió revisar el diagnóstico del equipo sobre la caída de los dos sitios y convertirlo en trabajo. Fuentes: Search Console (propiedad `https://agenciamarketingecuador.com/`), historial de git, SERP de Ubersuggest (Ecuador, sin refrescar: recogidas entre el 31-ago y el 22-nov) y el HTML servido de cada página del top.

## Hallazgos

### Posición media 16,3 → 23,7 entre el 23-oct y el 26-nov

| Ventana | Clics | Impresiones | Posición |
|---|---|---|---|
| 23-oct a 5-nov | 70 | 5.397 | 16,3 |
| 13-nov a 26-nov | 50 | 6.298 | 23,7 |

- Solo Ecuador: 57 → 44 clics, posición 17,0 → 24,2. En móvil, 28 → 10 clics.
- Parte del empeoramiento es mezcla: "plan de marketing digital" pasó de 6 a 276 impresiones en posición 27.
- La home sí cayó: 13 → 3 clics, posición 24,4 → 33,4, desde el 12-nov.
- La guía de costos pasó de 14 a 5 clics (posición 4,3 → 6,3).
- Suben «Qué es el SEO» (0 → 7 clics) e influencers (1 → 6).

### El update y los cambios propios del 6 y 9-nov se pisan

- Core update: del 10 al 24-nov.
- 6-nov (`b6a2751`): title de Guayaquil, H1 y descripción del servicio SEO.
- 9-nov (`06b8fa5`, `0a48db9`): 191 encabezados con keyword en 54 archivos; title y encabezado de Quito.
- 24 y 25-nov (`acf3ebb`, `bab0dc6`): guía de costos y precios actualizados, dentro de la ventana de medición.

### Las páginas de Since son más largas que el top y repiten más la keyword

| Consulta → página | Palabras Since / mediana top | H2-H3 Since / top | Sobreuso (peso TF-IDF Since / top) | Subtemas del top que faltan |
|---|---|---|---|---|
| agencia de marketing digital ecuador → home | 1.193 / 525 | 37 / 21 | "equipo" 8,7 / 1,0 | inversión, datos, marcas (4 de 9 cada uno) |
| agencia de marketing digital quito → Quito | 906 / 787 | 19 / 21 | "quito" 17,5 / 3,0 | marcas, datos, desarrollo (4 de 6); casos de éxito |
| agencia seo ecuador → servicio SEO | 1.632 / 848 | 37 / 25 | "intencion" 4,7 / 0 | visibilidad (6 de 9), inteligencia artificial, ChatGPT y Gemini (5 de 9), indexación |
| mejores agencias de marketing digital ecuador → post | 760 / 906 | 12 / 25 | "ecuador" 18,3 / 2,2 | enfoque y clientes de cada agencia, años, especialidad |

Lectura:
- Home y servicio SEO duplican la extensión del top. Añadir texto no es la vía.
- Quito y el post de "mejores agencias" repiten la ciudad o el país seis y ocho veces más que el top.
- El post de "mejores agencias" es la única página más corta que su top y tiene la mitad de encabezados: le falta la ficha de cada agencia.
- "plan de marketing digital" y "manejo de redes sociales" no tienen SERP guardada en Ubersuggest para Ecuador; quedan sin comparar.

### El pack local ocupa las tres primeras posiciones en Quito

"agencia de marketing digital quito" abre con pack local (hellomediaec.com, intelligenta.studio, northdigital3.com) y "agencia seo ecuador" también lo lleva. Since atiende desde Bogotá y no tiene ficha en Ecuador: esas posiciones no están a su alcance con contenido.

### Lo que hacen las páginas en inglés, portugués, alemán y francés y falta aquí

Dos agentes abrieron 29 páginas. En Ecuador el hueco es mayor que en Colombia:

| Bloque | Ejemplo | Página de Since |
|---|---|---|
| Tabla de precios de mercado con fuente por fila, fecha de corte y aviso de que no es la tarifa propia | nyxmarketing.com.br/quanto-custa-agencia-marketing-digital-brasilia/ · eom.de/insights/seo-kosten/ | `/precios-redes-sociales-ecuador/`, `/precios-google-ads-ecuador/`, posts de precio |
| Costo de un empleado con beneficios de ley frente a $180/mes de agencia | eom.de · aintegrare.com.br/quanto-custa-gestao-redes-sociais | `/blog/como-elegir-agencia-marketing/`, servicio de redes |
| Cómo se cobra y cómo se accede a las cuentas sin pedir contraseñas | nyxmarketing.com.br ("Como a NYX cobra") · permanent-media.de/social-media-pakete/ | Servicios y `/como-trabajamos/` |
| Costo del primer año y de los siguientes | moceri.fr/prix-creation-site-internet/ | Diseño web, `/blog/cuanto-cuesta-pagina-web-ecuador/` |
| Cómo comparar cotizaciones y señales de propuesta barata | inrage.fr/blog/combien-coute-un-site-internet | Páginas de precio |
| Comparativa de agencias con método, fecha, precio publicado y "cuándo no elegirnos" | gigabit.agency/dental/guides/best-dental-marketing-companies/ | `/blog/mejores-agencias-marketing-digital-ecuador/` |
| Mensajes de WhatsApp listos por tipo de negocio y etapa | rdstation.com/blog/conversacional/como-vender-pelo-whatsapp/ | Junto al generador de link de WhatsApp del estudio del 5-nov |
| Cómo cobrar dentro del chat (PayPhone, Deuna) | mercadopago.com.br/blog/receber-pagamentos-pix-whatsapp | Post nuevo, enlazado al agente de IA |

Demanda en Ecuador (Ubersuggest, que subestima este país): "link de pago" 260/mes, "como vender por whatsapp" 20, "mensajes de bienvenida whatsapp business" 10, "cuanto gana un community manager" 10, "estadisticas redes sociales ecuador" 0. La única URL nueva con demanda clara sigue siendo el generador de link de WhatsApp (4.400/mes la principal).

### El canonical de `/recursos-gratuitos/` y `/testimonios-de-clientes/` apunta a Colombia a propósito

Los dos archivos llevan `canonical: https://agenciasincemarketing.com/…` y `sitemap: false`. Es el tratamiento correcto de una página duplicada entre dominios. La "prioridad 0" del estudio del 5-nov solo aplica si `/recursos-gratuitos/` pasa a ser el hub de herramientas con contenido propio de Ecuador.

## Acciones

Ninguna en el sitio. Este documento y sus scripts de lectura (en el scratchpad de la sesión) son el único resultado.

## Pendientes

1. **Hasta el 3-dic, no tocar páginas existentes.** La medición compara 26-oct a 1-nov y 2 a 8-nov contra 25-nov a 1-dic.
2. **Se puede empezar ya, porque es una URL nueva:** generador de link de WhatsApp (P1 del estudio del 5-nov) con los mensajes por tipo de negocio como contenido en HTML.
3. **Pedir a Since ahora** los datos de los bloques: `[cómo se factura y se paga desde Ecuador]`, `[a nombre de quién quedan dominio, hosting y cuentas]`, `[permanencia mínima y aviso]`, `[costo de renovación anual de una web]`, `[nombre, cargo y años de quien hace SEO]`, `[RUC o NIT que factura]`.
4. **Desde el 3-dic, un tipo de cambio por página y como máximo un tercio de las páginas con clics a la vez:**
   - `/blog/mejores-agencias-marketing-digital-ecuador/` (posición 53-65, sin clics que proteger): ficha por agencia, método y fecha.
   - Páginas de precios: fuente por fila y fecha de corte.
   - Quito: bajar las repeticiones de la ciudad si no se recupera.
   - Servicio SEO: sección de visibilidad en ChatGPT y Gemini, solo si Since lo ofrece.
5. Refrescar las SERP de Ubersuggest (2 créditos cada una) antes de editar: varias son anteriores al update.

## 10 tarjetas en Trello para este sitio (tablero Juli, creadas el 28-nov)

| Lista | Tarjeta | Enlace |
|---|---|---|
| Julian | Pedir a Since los 6 datos de los bloques (1-dic) | https://trello.com/c/uA7yMWpS |
| Camilo | [CLAUDE] Medir el core update con base anterior al 6-nov (3-dic) | https://trello.com/c/RZm9jQfz |
| Camilo | [CLAUDE] Generador de link de WhatsApp con mensajes por tipo de negocio | https://trello.com/c/50a7nfIC |
| Camilo | [CLAUDE] Visibilidad en ChatGPT y Gemini en el servicio SEO | https://trello.com/c/hopUAGC6 |
| Camilo | [CLAUDE] Refrescar las SERP y repetir el TF-IDF | https://trello.com/c/kN0K7wzo |
| Sofia | Ficha de cada agencia en el post de mejores agencias | https://trello.com/c/eyKs4RNH |
| Sofia | Bajar las repeticiones de «Bogotá» y «Quito» en las páginas de ciudad | https://trello.com/c/7YZk4kAO |
| Sofia | Plazo por plan, propiedad del dominio y costo del primer año en diseño web | https://trello.com/c/PhrdcGSn |
| Sofia | Fuente por fila y fecha de corte en los precios de redes y Google Ads | https://trello.com/c/uq4LZlTH |
| Sofia | Costo de un empleado con prestaciones frente a la agencia en «cómo elegir agencia» | https://trello.com/c/BaDMWzsW |

Se crearon 13 en total; las otras 3 son solo del sitio hermano. Ninguna página existente se toca antes de la medición del 3-dic.

## Lectura del 3-dic (hecha el 4-dic): no hay recuperación

Search Console, solo Ecuador. Clics / impresiones / posición. Base 1 = 26-oct a 1-nov; base 2 = 2 a 8-nov; después = 25-nov a 1-dic.

| Página | Base 1 | Base 2 | Después | Lectura |
|---|---|---|---|---|
| Sitio completo | 24 / 2.225 / 16,5 | 37 / 2.202 / 15,8 | 26 / 3.654 / 29,5 | No recuperó la posición; las impresiones suben |
| `/` | 1 / 383 / 26,2 | 2 / 413 / 25,3 | 0 / 843 / 31,5 | No recuperó |
| `/blog/cuanto-cuesta-marketing-digital-ecuador/` | 0 / 51 / 6,5 | 1 / 73 / 2,5 | 0 / 72 / 8,1 | No recuperó |
| `/marketing-digital-quito/` | 1 / 131 / 31,7 | 0 / 127 / 34,6 | 0 / 335 / 56,3 | No recuperó |

Decisión: sin reversiones en Ecuador (no hay una página con un cambio propio que explique la caída). Se vuelve a leer el 10-dic con la ventana del 2 al 8-dic. El 4-dic se publicaron cambios de repetición en el plan de marketing, manejo de redes y el servicio de redes (`e91c38f`).

## Veredicto del 10-dic: no hay recuperación; sin reversiones en Ecuador

El «December 2026 core update» sigue solo preanunciado al 10-dic (Search Status Dashboard), así que la ventana vale. El «December 2026 spam update» empezó el 8-dic y toca el último día.

Search Console, solo Ecuador (`ecu`). Clics / impresiones / posición. Base 1 = 26-oct a 1-nov; base 2 = 2 a 8-nov; después = 2 a 8-dic.

| Página | Base 1 | Base 2 | Después | Lectura |
|---|---|---|---|---|
| Sitio completo | 24 / 2.225 / 16,5 | 37 / 2.202 / 15,8 | 27 / 3.391 / 30,2 | No recuperó la posición; impresiones +54 % |
| `/` | 1 / 383 / 26,2 | 2 / 413 / 25,3 | 1 / 790 / 36,5 | No recuperó |
| `/blog/mejores-agencias-marketing-digital-ecuador/` | 0 / 166 / 59,1 | 0 / 209 / 47,4 | 0 / 257 / 75,8 | No recuperó |
| `/marketing-digital-quito/` | 1 / 131 / 31,7 | 0 / 127 / 34,6 | 2 / 324 / 51,7 | No recuperó (página de Sofía) |
| `/servicios/posicionamiento-web-seo/` | 0 / 121 / 39,7 | 0 / 105 / 37,3 | 1 / 330 / 41,8 | Igual; impresiones ×3 |
| `/marketing-digital-guayaquil/` | 0 / 35 / 18,6 | 0 / 20 / 23,9 | 0 / 156 / 54,0 | Más impresiones, peor posición |
| `/servicios/administracion-redes-sociales/` | 0 / 26 / 19,8 | 1 / 29 / 14,5 | 1 / 143 / 32,3 | Fuera de la comparación (cambio `e91c38f` del 4-dic) |
| `/blog/cuanto-cuesta-marketing-digital-ecuador/` | 0 / 51 / 6,5 | 1 / 73 / 2,5 | 2 / 66 / 5,6 | Estable |
| `/blog/que-es-seo-y-como-funciona-ecuador/` | 0 / 31 / 27,3 | 0 / 79 / 22,7 | 2 / 86 / 26,4 | Estable |
| `/blog/como-elegir-agencia-marketing/` | 0 / 62 / 11,8 | 0 / 44 / 12,0 | 0 / 8 / 36,9 | No recuperó |

Decisión: sin reversiones aquí. Ninguna página de Ecuador tiene un cambio propio de noviembre que explique su caída; la posición media baja por la entrada de consultas nuevas con peor posición (más impresiones). Las reversiones de la tarjeta https://trello.com/c/ZEdKS6Zq solo aplican a Colombia (`since-web`, commit `5c509be`). Los cambios de las respuestas del 8-dic quedan desbloqueados, con un tipo de cambio por página.
