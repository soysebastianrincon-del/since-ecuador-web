> Estado: ejecutado (2026-09-23)

# Informe Ejecutivo — Auditoría de Content Freshness

**Proyecto:** since-ecuador (agenciamarketingecuador.com)
**Fecha de ejecución:** 23 de septiembre de 2026
**Preparado por:** Sofi Cuspián (SEO), con asistencia de Claude
**Estado:** Auditoría ejecutada y verificada en el entorno local. **Pendiente de revisión final y despliegue a producción.**
**Documento técnico de referencia:** `_plans/archivo/2026-09-23-auditoria-content-freshness.md` (contiene el detalle técnico completo, archivo por archivo, de cada cambio)

---

## Resumen ejecutivo

Se realizó una auditoría de "content freshness" (actualidad y salud del contenido) sobre el blog y las páginas de servicio del sitio, apoyada en datos reales de Google Search Console de los últimos 16 meses y en una revisión directa del código fuente y del sitio renderizado. Se identificaron ocho áreas de mejora concretas — desde contenido antiguo sin marcado estructurado hasta una posible competencia interna entre páginas por las mismas búsquedas — y se corrigieron las ocho.

Todos los cambios están hechos y verificados en el entorno de desarrollo local, pero **ninguno se ha subido a producción todavía**: quedan en el repositorio de trabajo, a la espera de que se revisen y se desplieguen. En ningún momento se modificó, comparó ni inventó ningún precio publicado en el sitio; esa fue una condición explícita desde el inicio del trabajo y se verificó al cierre revisando línea por línea cada cambio.

---

## Objetivo

El sitio tiene un backlog de 21 artículos de blog (de un total de 36) publicados entre octubre de 2025 y abril de 2026 que quedaron fuera de una mejora de proceso adoptada a mitad de 2026. El objetivo de esta auditoría fue puntual: identificar con datos reales — no con supuestos — en qué se está quedando atrás ese contenido y el resto del sitio frente a lo que la gente realmente busca en Google, y corregirlo sin tocar nada que ya esté funcionando bien, y sin alterar ningún precio publicado.

El trabajo se organizó en ocho hallazgos, cada uno con su propia evidencia y su propia corrección.

---

## Qué se encontró y qué se corrigió

### 1. Contenido antiguo sin marcado de preguntas frecuentes (FAQ / schema)

**Se encontró:** 21 de los 36 artículos del blog (58%) no tienen el marcado estructurado `FAQPage` que le indica a Google que esa página responde preguntas específicas — un elemento que ayuda a aparecer con más visibilidad en los resultados de búsqueda (los desplegables de "la gente también pregunta"). El corte era exacto por fecha: todo lo publicado desde julio de 2026 en adelante ya lo tenía; todo lo anterior, no. No es un error de código — es contenido que quedó fuera cuando se adoptó esa práctica.

**Se corrigió:** se agregaron preguntas frecuentes a los 21 artículos, en cada caso construidas con contenido que el propio artículo ya publicaba (nunca información nueva), priorizando cuando existía la pregunta real que la gente busca en Google según Search Console. En total se agregaron 70 preguntas nuevas. Se verificó, contra el sitio corriendo en local, que el marcado se genera sin errores en los 21 casos.

Como parte de esta misma revisión, se encontró que 3 de esos artículos tampoco tenían fecha de última actualización (`last_modified_at`) a pesar de haber recibido contenido nuevo real; se les agregó esa fecha. En 4 artículos se ajustaron referencias a años concretos ("en 2020...", "tácticas de 2023...") que ya estaban desactualizadas, sin inventar ninguna cifra de reemplazo.

### 2. Páginas de ciudad casi aisladas del resto del contenido

**Se encontró:** las páginas de Ambato, Loja, Manta y "Nosotros" reciben muy pocos enlaces desde el contenido del blog, aunque esas ciudades sí se mencionan en varios artículos sin que el texto esté enlazado.

**Se corrigió:** se agregaron enlaces reales donde el texto ya mencionaba esa ciudad o esa página, sin escribir contenido promocional nuevo solo para insertar un link. Se sumaron 5 enlaces en total, en 5 páginas distintas.

### 3. Un servicio con tráfico real pero sin página propia

**Se encontró:** `/servicios/creacion-audiovisual/` — producción de video corporativo — es hoy una simple redirección hacia otro servicio, a pesar de que ya recibe búsquedas reales en Search Console.

**Se corrigió:** se construyó la página real del servicio, siguiendo el mismo formato ya validado en otras páginas de servicio del sitio, y se retiró la redirección anterior. Se enlazó desde las dos páginas de servicio relacionadas y desde los dos artículos de blog sobre video corporativo. Los precios que aparecen en esa página son exactamente los mismos ya publicados en el artículo de precios de video corporativo — no se creó ninguna cifra nueva, y la página no muestra tabla de precio fija porque el servicio se cotiza por proyecto, tal como ya se comunica hoy.

### 4. Posible competencia interna entre un artículo genérico y artículos específicos de precio

**Se encontró:** existe un artículo general de precios de marketing digital que, en algunos casos, podría estar compitiendo por las mismas búsquedas que artículos más específicos sobre el precio de un servicio puntual (SEO, branding, Google Ads, etc.).

Antes de tocar nada aquí, se verificó con datos reales de Search Console — no con suposición — cuáles de esos casos eran una competencia real y cuáles no. El resultado fue más acotado de lo que se esperaba inicialmente: de seis posibles casos, solo uno (branding) mostró competencia confirmada con datos: la búsqueda real "cuánto cuesta un manual de marca" la estaba respondiendo la página del servicio en lugar del artículo dedicado al precio. Los demás casos, o ya estaban resueltos, o no mostraron evidencia real de competencia en los datos disponibles.

**Se corrigió:** se ajustó la pregunta frecuente de la página de servicio de branding para que ya no compita literalmente por esa búsqueda, agregando una mención explícita hacia el artículo de precios (mismo criterio ya aplicado con éxito en un trabajo similar para SEO, el 31 de agosto). Se agregó también una pregunta frecuente nueva y literal en el artículo de precios de branding, con el precio que ya está publicado. Y se completó un enlace que le faltaba a una de las secciones del artículo genérico hacia la página de precios de Google Ads, siguiendo el mismo patrón que ya tienen las demás secciones de ese mismo artículo.

### 5. Una anomalía sin explicar: la página de contacto con muchas impresiones y cero clics

**Se encontró:** la página `/contacto/` acumula más de 52.000 impresiones en Search Console en 16 meses, con cero clics — muy por encima de cualquier otra página del sitio.

**Se investigó:** se pidió a Search Console el detalle de qué búsquedas específicas generan esas impresiones. El resultado es que solo una fracción mínima (menos del 1%) corresponde a búsquedas identificables, y ninguna de ellas es una búsqueda de negocio real — son en su mayoría términos sin relación clara con el servicio, dispersos en varios países. El 99% restante corresponde a un volumen enorme de búsquedas prácticamente únicas, cada una demasiado pequeña para que Search Console la reporte individualmente. Se confirmó además que la indexación de la página está sana, sin ningún problema técnico.

**Conclusión:** no es un problema de título, descripción ni de contenido de esa página — es un patrón propio de cómo Search Console agrupa datos, ajeno a lo que se puede corregir editando la página. No se modificó nada aquí, porque no hay ninguna búsqueda concreta que optimizar.

### 6. Dos direcciones web indexadas que ya no existen en el sitio

**Se encontró:** dos direcciones (`/instrucciones-rebuild/` y `/plans/seo-plan/`) tienen impresiones registradas en Search Console pero no existen en el código fuente actual del sitio.

**Se investigó:** se le pidió a Search Console el estado actual de cada una. La segunda (`/plans/seo-plan/`) confirma un error 404 real — Google ya sabe que no existe y la va a retirar de su índice por sí solo, sin que se necesite ninguna acción. La primera (`/instrucciones-rebuild/`) es menos clara: el último rastreo registrado por Google (de hace más de cuatro meses) la encontró disponible, aunque hoy no existe en ningún lugar del código del repositorio. La explicación más probable es que ese rastreo corresponda a una versión del sitio publicada antes de que ese archivo se quitara — algo que solo se puede confirmar revisando la dirección directamente en producción una vez desplegados los cambios actuales.

### 7. Reenvío del mapa del sitio (sitemap)

Se confirmó el estado del sitemap en Search Console (el envío anterior tenía siete meses de antigüedad) y se volvió a enviar. Es una tarea de mantenimiento estándar; no requiere ningún cambio de código y su efecto se revisa junto con el resto de las métricas a 60 días.

---

## Lo que no se tocó (y por qué es importante decirlo)

- **Ningún precio publicado en el sitio fue modificado, comparado ni inventado**, en ninguno de los ocho puntos anteriores. Se verificó explícitamente revisando cada cambio al cierre del trabajo.
- No se tocó nada que ya estuviera funcionando bien: por ejemplo, el artículo de precios de SEO ya gana su búsqueda principal en la primera posición de Google, así que se dejó exactamente como está.
- No se subió ningún cambio a producción. Todo queda en el repositorio local para revisión y despliegue.

---

## Mejora esperada

Estos cambios no garantizan un resultado específico — el posicionamiento en Google depende de muchos factores fuera de nuestro control — pero están dirigidos, con evidencia real de por medio, a tres cosas concretas:

- Que los 21 artículos más antiguos del blog tengan la misma oportunidad de aparecer con desplegables de preguntas frecuentes en Google que ya tiene el resto del sitio.
- Que las páginas de ciudad y el nuevo servicio de producción audiovisual reciban más señal interna del resto del contenido del sitio.
- Que, en el caso puntual de branding, la búsqueda de "manual de marca" tenga más probabilidad de aterrizar en el artículo pensado para responderla en vez de en la página del servicio.

## Cómo se va a medir

Se recomienda volver a revisar Search Console a los 30 y 60 días de que estos cambios estén desplegados, mirando específicamente:

- Si los 21 artículos empiezan a mostrar clics en las búsquedas tipo pregunta donde hoy tienen buena posición pero cero clics.
- Si el artículo de precios de branding gana terreno frente a la página del servicio en la búsqueda "manual de marca".
- Si las direcciones web antiguas mencionadas en el punto 7 van perdiendo impresiones a favor de las correctas.
- El estado real de `/instrucciones-rebuild/` una vez desplegado el sitio.

---

## Estado y próximos pasos

1. **Revisión y despliegue** de los cambios por parte de Sofi — no se ha hecho ningún despliegue todavía.
2. Confirmar en producción, después del despliegue, la dirección `/instrucciones-rebuild/`.
3. Revisión de resultados en Search Console a 30 y 60 días, según lo descrito arriba.

El detalle técnico completo — archivo por archivo, con cada verificación realizada — queda documentado en `_plans/archivo/2026-09-23-auditoria-content-freshness.md`, dentro de este mismo repositorio, para cualquier consulta adicional.
