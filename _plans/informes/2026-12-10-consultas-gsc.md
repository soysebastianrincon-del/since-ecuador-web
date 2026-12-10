# Consultas reales de Search Console: 2 URL de Ecuador (lectura previa a editar)

- **Fecha de la lectura:** 2026-12-10. Modo: lector, medición. No se editó ninguna página.
- **Fuente:** Search Console (API vía Composio), propiedad `https://agenciamarketingecuador.com/`, búsqueda web. Cuenta: conector Composio `google_search_console_omit-pelves` (alias `sofiacuspianseo-gnherramientas-v2`). La ficha dice cuenta «seo»; ningún alias se llama así. Hay dos cuentas con alias `sofiacuspianseo-gnherramientas…` que lista la misma propiedad. Usé la predeterminada y no cruzé con la otra.
- **Filtros:** `country = ecu`; página con `equals` y URL completa con barra final. Sin filtro de dispositivo.
- **Periodo actual:** 2026-11-10 a 2026-12-07 (28 días, 4 semanas completas; termina 3 días antes del 10-dic).
- **Periodo anterior:** 2026-10-13 a 2026-11-09 (28 días, mismos días de la semana).
- **CTR:** el conector lo da en fracción; aquí va ya en %.
- **Limpieza:** consultas de marca («since»): 0 impresiones en las dos URL y en los dos periodos. Consultas basura: no quité ninguna; la suma de las filas de consulta coincide con el total de cada página en las cuatro series.

## Advertencia de ventana: periodo actual contaminado

El core update del 10-nov-2026 (13 días, hasta el 23-nov aprox.; boletín `novedades/google.md`) cae dentro del periodo actual; el anterior termina el día antes de que empiece. Cualquier diferencia entre periodos puede venir del update: se anota «contaminada» y no se diagnostica ninguna caída con ella. El boletín (2-dic) menciona un core de diciembre preanunciado sin fecha; hoy no comprobé en el Search Status Dashboard si ya empezó.

## Registro de cambios

`_plans/registro-cambios-seo.md` no existe en `since-ecuador` (comprobado con `ls` el 2026-12-10). No hay filas `[experimento]` ni de otro tipo sobre estas dos URL. Quien las edite debe pasar la página y el cambio a `seo-analitica` para abrir el registro.

## Resumen por URL

| URL | Clics act. | Clics ant. | Impr. act. | Impr. ant. | Pos. act. | Pos. ant. | CTR act. |
|---|---|---|---|---|---|---|---|
| `/marketing-digital-quito/` | 3 | 1 | 888 | 404 | 53,8 | 38,8 | 0,34 % |
| `/blog/como-elegir-agencia-marketing/` | 1 | 0 | 111 | 145 | 33,8 | 12,4 | 0,90 % |

Lectura honesta: volúmenes minúsculos (4 clics entre las dos en 28 días). La posición promedio del blog empeora de 12,4 a 33,8, pero el periodo actual está contaminado por el core update y son 111 impresiones: se anota, no se diagnostica.

## 1. `/marketing-digital-quito/` (archivo `since-ecuador/marketing-digital-quito.html`)

Top 15 del periodo actual (por clics, luego impresiones):

| Consulta | Clics | Impr. | Pos. | Dónde aparece hoy en la página | Estado |
|---|---|---|---|---|---|
| agencia de marketing digital quito | 2 | 34 | 26,4 | frase exacta no aparece; sí «agencia de marketing digital en Quito» en el H1 y la description (front matter) y en el alt/title de la imagen de la sección del H2 «Marketing y publicidad digital en Quito medidos en clientes» | cubierta por variante, proteger |
| agencia de marketing precios | 1 | 5 | 25,0 | frase exacta no aparece; «precios» en H3 «Precios de marketing digital claros desde el primer día» y en el botón «Ver planes y precios» | débil, proteger el H3 de precios |
| agencia de marketing | 0 | 144 | 70,1 | front matter (2 campos), sección del H2 «Marketing y publicidad digital en Quito…» y FAQ | cubierta |
| agencia de marketing digital | 0 | 139 | 67,7 | front matter (2 campos), sección del mismo H2 y FAQ | cubierta |
| agencia marketing digital | 0 | 77 | 65,0 | no aparece | falta |
| agencia de marketing digital en quito | 0 | 35 | 26,5 | H1, description y alt de imagen | cubierta |
| marketing digital quito | 0 | 30 | 43,5 | frase exacta no aparece (sí «Marketing digital en Quito» con «en») | cubierta por variante |
| agencia de pauta digital en quito | 0 | 23 | 30,5 | H3 «Cotiza con una agencia de pauta digital en Quito» | cubierta |
| agencia marketing ecommerce quito | 0 | 22 | 40,0 | no aparece (sí H3 «Diseño de páginas web y ecommerce en Quito») | débil |
| agencia digital en quito | 0 | 20 | 34,9 | H3 «Agencia digital en Quito sin intermediarios» | cubierta |
| agencias digitales | 0 | 20 | 40,0 | no aparece | falta |
| agencia ecommerce | 0 | 19 | 43,2 | no aparece | falta |
| agencias marketing digital ecuador | 0 | 18 | 67,2 | no aparece | falta (otro alcance: Ecuador, no Quito) |
| agency marketing | 0 | 18 | 70,8 | no verificado en el texto | inglés, ruido |
| agencia de ecommerce | 0 | 16 | 30,9 | no verificado en el texto | débil |

Periodo anterior (contexto): el clic fue «agencia marketing digital» (26 impr., pos. 56,7), que no está en el texto. Con más impresiones y buena posición: «agencias de publicidad quito» 46 impr. (pos. 17,8) y «agencias de marketing quito» 44 impr. (pos. 22,2); esta última casa con el title actual «Agencias de marketing en Quito: conoce Since…». «marketing digital quito precios» 8 impr. en pos. 13,0.

Para el redactor: conservar «agencia de marketing digital en Quito» en H1 y description, «agencias de marketing en Quito» en el title, el H3 «Precios de marketing digital claros…» y el H3 «agencia de pauta digital en Quito». Ninguna tiene clics sostenidos (1 a 3 clics), pero son las únicas señales reales. Observación de canibalización: «agencia de marketing digital» y «agencia de marketing» salen también en el blog (sección 2); la página de Quito tiene 5 veces más impresiones.

## 2. `/blog/como-elegir-agencia-marketing/` (archivo `since-ecuador/_posts/2026-02-19-como-elegir-agencia-marketing.md`)

Top 15 del periodo actual:

| Consulta | Clics | Impr. | Pos. | Dónde aparece hoy en la página | Estado |
|---|---|---|---|---|---|
| agencia de marketing digital | 1 | 27 | 37,0 | front matter (4 campos), H2 «Los 3 tipos de agencias de marketing en Ecuador…» (como «agencias de marketing») y H2 «Cómo elegir agencia de marketing digital en Ecuador según el riesgo» | cubierta, proteger |
| agencia marketing digital | 0 | 23 | 37,8 | no aparece | falta |
| agencias de marketing digital | 0 | 12 | 21,2 | H2 «Cómo elegir agencia de marketing digital en Ecuador según el riesgo» (sección, y enlaces del final) | cubierta |
| mejor agencia digital | 0 | 7 | 27,3 | no aparece | falta |
| agencia de marketing digital ecuador | 0 | 6 | 81,3 | H2 «Cómo elegir agencia de marketing digital en Ecuador…» | cubierta por variante |
| agencia de marketing | 0 | 5 | 48,8 | front matter y varios H2 | cubierta |
| agencia digital marketing | 0 | 5 | 21,4 | no verificado en el texto | falta |
| cómo elegir una agencia de diseño web en quito | 0 | 5 | 30,2 | no aparece | otra URL (diseño web) |
| mejores agencias de marketing digital | 0 | 4 | 19,5 | solo en el enlace «Las mejores agencias de marketing digital en Ecuador: comparativa 2026» | otra URL |
| agencia de marketing digital en ecuador | 0 | 2 | 79,0 | H2 «Cómo elegir agencia de marketing digital en Ecuador…» | cubierta |
| asesoria marketing digital | 0 | 2 | 11,0 | no aparece | falta |
| consultoria marketing digital | 0 | 2 | 17,5 | no aparece | falta |
| cual es la mejor agencia de marketing | 0 | 2 | 7,5 | no aparece | falta |
| agencia de márketing | 0 | 1 | 11,0 | no verificado | ruido |
| agencia marketing | 0 | 1 | 11,0 | no verificado | ruido |

Periodo anterior (contexto, 0 clics): «agencia de marketing digital» 60 impr. en pos. 10,3; «agencia marketing digital» 14 (pos. 16,4); «mejores agencias de marketing digital» 10 (pos. 10,5); «agencias de marketing digital» 9; «mejores agencias de marketing en ecuador» 4 (pos. 5,0). Es decir, la consulta principal pasó de 60 a 27 impresiones y de pos. 10,3 a 37,0 entre periodos, con el actual contaminado por el core update.

Para el redactor: el único clic es «agencia de marketing digital»; no quitar esa frase ni «agencia de marketing digital en Ecuador» de los H2 ni del front matter. Observación de canibalización: esa consulta también la sirve `/marketing-digital-quito/` (139 impr.) y el blog enlaza a `/blog/mejores-agencias-marketing-digital-ecuador/`, que es quien debería llevar «mejores agencias…» (no medí esa URL).

## Verificado y sin verificar

- **Verificado:** cifras por URL y por consulta (API de Search Console, 4 llamadas de totales por página y 4 de consultas para Ecuador); suma de filas = total por página en las cuatro series; encabezados y frases salen del archivo fuente en el repo (comparación sin tildes ni mayúsculas, con el encabezado más cercano), no del HTML renderizado. Falta de `_plans/registro-cambios-seo.md` comprobada.
- **Sin verificar:** ubicación de las frases en el HTML publicado (el repo puede diferir del sitio en vivo; último commit de la ficha: 2026-12-07); que la cuenta usada sea «la seo» de la ficha; si el core de diciembre ya empezó; Bing y GA4 (no pedidos; sin cifras de contactos, por lo que nada de esto es resultado de negocio); consultas marcadas «no verificado» en el texto.
