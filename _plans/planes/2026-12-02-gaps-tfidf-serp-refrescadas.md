# Gaps TF-IDF con SERP refrescadas — Since Ecuador (2026-12-02)

Repite el análisis del 28-nov (`2026-11-28-caida-core-update-y-gaps-tfidf.md`) con las SERP de Google del 2-dic, sacadas del Chrome de Camilo (`gl=ec`, `hl=es`, `pws=0`) en vez de Ubersuggest: 0 créditos gastados. Cierra la tarjeta «Refrescar las SERP y repetir el TF-IDF antes de editar».

## Qué cambia frente al 28-nov

- Las 14 consultas (8 de Colombia, 6 de Ecuador) tienen SERP de hoy. «plan de marketing digital», «manejo de redes sociales» y «agencia de branding» ya tienen datos; antes venían vacías o con menos de 5 páginas.
- Ninguna página de Since Ecuador aparece en el top 10 de su consulta.
- Se leyeron las páginas del top con `curl`; las que no se pudieron leer (directorios como Sortlist, páginas con JavaScript o bloqueadas) se descartan y la última columna dice cuántas entraron.
- El patrón del 28-nov se mantiene: las páginas comerciales de Since son más largas que el top y repiten más la ciudad o el país.

## Tabla de gaps

Palabras y encabezados H2-H3: Since / mediana del top. Sobreuso: peso TF-IDF (por mil) en Since / media del top.

| Consulta → página | Palabras | H2-H3 | Mayor sobreuso | Subtemas del top que faltan | Top leído |
|---|---|---|---|---|---|
| agencia de marketing digital ecuador → `/` | 1.360 / 703 | 35 / 18 | «ventas» 14,2 / 4,5 | geo (6 de 7), digitales (6 de 7), datos (6 de 7), tecnologia (5 de 7) | 7 de 8 |
| agencia de marketing digital quito → `/marketing-digital-quito/` | 742 / 703 | 19 / 27 | «quito» 46,2 / 9,1 | posicionamiento (5 de 5), marca (5 de 5), digitales (5 de 5), desarrollo (5 de 5) | 5 de 7 |
| agencia seo ecuador → `/servicios/posicionamiento-web-seo/` | 1.546 / 984 | 37 / 34 | «mes» 19,3 / 2,9 | visibilidad (7 de 7), presencia (7 de 7), sitios (6 de 7), online (6 de 7) | 7 de 9 |
| mejores agencias de marketing digital ecuador → `/blog/mejores-agencias-marketing-digital-ecuador/` | 766 / 615 | 12 / 18 | «mes» 26,0 / 4,3 | tenemos (5 de 5), publicidad (5 de 5), datos (5 de 5), clientes (5 de 5) | 5 de 9 |
| plan de marketing digital → `/blog/plan-de-marketing-digital-como-hacerlo/` | 725 / 2.498 | 20 / 20 | «ecuador» 70,2 / 0,0 | vez (4 de 4), tiempo (4 de 4), solo (4 de 4), posicionamiento (4 de 4) | 4 de 6 |
| manejo de redes sociales → `/blog/manejo-profesional-redes-sociales/` | 783 / 558 | 15 / 14 | «ecuador» 44,9 / 2,0 | publicaciones (4 de 4), perfiles (4 de 4), metricas (4 de 4), mensajes (4 de 4) | 4 de 7 |
| manejo de redes sociales → `/servicios/administracion-redes-sociales/` | 1.107 / 558 | 31 / 14 | «ecuador» 53,0 / 2,0 | publicaciones (4 de 4), perfiles (4 de 4), mensajes (4 de 4), crear (4 de 4) | 4 de 7 |

## Lectura

- **Quito repite la ciudad ~5 veces más que el top** («quito» 46,2 / 9,1), y el post de «mejores agencias» tiene 12 encabezados H2-H3 contra 18 del top: sigue sin la ficha de cada agencia.
- **Home y servicio SEO más largos que el top** (1.360 / 703 y 1.546 / 984): se confirma que añadir texto no es la vía.
- **«Plan de marketing digital»** ya tiene datos: el post de Since tiene 725 palabras frente a 2.498 del top (4 páginas leídas), y «ecuador» pesa 70,2 contra 0.
- **«Manejo de redes sociales»** ya tiene datos y se comparó con el post y con el servicio de redes: ambos repiten «ecuador» (44,9 y 53,0 contra 2,0) y les faltan publicaciones, perfiles, mensajes y métricas.
- **Servicio SEO:** falta «visibilidad» y «presencia» (7 de 7), como el 28-nov.

## Cómo leerla y sus límites

- El script `since_tfidf.py` se reescribió porque el del 28-nov quedó en el scratchpad de la sesión. Los pesos **no son comparables** con los de la tabla del 28-nov; sí lo es la lectura (qué sobra y qué falta).
- Sin stopwords y sin acentos; se compara el texto de `main` o `article`. Los términos que faltan son los que aparecen en al menos el 60 % de las páginas leídas del top y menos de 2 veces en la página de Since. Los muy genéricos («tiempo», «solo») se pueden ignorar.
- Con 3 a 5 páginas leídas el resultado es orientativo, sobre todo en branding.
- La SERP del Chrome es la de la ubicación de Camilo con el país fijado por `gl`; puede diferir de la de Ubersuggest.
- Sin cambios en el sitio. La regla del 28-nov sigue: un tipo de cambio por página y no se tocan páginas existentes hasta el veredicto.

Archivos de trabajo (fuera de git): `Juli/since/tmp/serp-2026-12-02/` (`serps.json`, `since_tfidf.py`, `resultado.json`, `paginas/`).
