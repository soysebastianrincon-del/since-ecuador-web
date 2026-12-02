> Estado: ejecutado (2026-09-17). Fase del plan de Sofi: `archivo/2026-09-16-sofi-plan-seo-tecnico.md`.

# Fase 0 — Validación de datos y línea base

**Prioridad:** bloqueante (nada de las fases 1–3 se toca antes de esto)
**Objetivo:** confirmar qué hallazgos del CSV son reales en producción y guardar una línea base para comparar.
**Estado:** ✅ ejecutada — 2026-09-17

## Por qué

1. El CSV y PageSpeed (Ubersuggest, móvil, home) no coinciden: CLS 1.005 vs 0.000, LCP 3.9 s vs 2.0 s. Puede ser distinto dispositivo (desktop vs móvil), caché, o que la herramienta del CSV mida el CLS con el banner de cookies o sin CSS cargado.
2. El CSV solo da el puntaje. No dice **qué auditoría** baja SEO a 92 ni Best Practices a 75.
3. `_plans/archivo/2026-08-31-auditoria-seo-tecnico.md` dejó pendiente el deploy. Hay que confirmar que esos cambios están en producción antes de medir.

## Tareas

### 0.1 Confirmar estado del deploy

- [x] Revisar que el último commit en GitHub Pages incluye los fixes del 31-ago (canonical con `/`, og:image `-1920.avif`, un solo BlogPosting por post).
- [x] Si no están desplegados, desplegar primero y medir después. — **No hizo falta**, ya estaban desplegados.

**Resultado: los 3 fixes SÍ están en producción.**

- `git log`: HEAD es `73a40e9` ("Whatsapp fixed", 2026-09-13), rama `main` **up to date with origin/main** → todo lo que hay en el working tree ya está publicado en GitHub Pages.
- Los commits del 31-ago (`6350a40`, `d508823`) son ancestros de HEAD.
- `grep -n "canonical:" marketing-digital-cuenca.html marketing-digital-guayaquil.html precios-google-ads-ecuador.html` → **sin resultados**: el campo `canonical` ya no existe en las landings de ciudad (se eliminó, tal como quedó documentado que debía hacerse el 31-ago).
- `_includes/head.html` línea 2-4: `hero_meta_fallback` con `page.hero | replace: '.avif', '-1920.avif'` para todo layout que no sea `post`/`default` → presente y activo.
- `ls _includes/ | grep schema` → solo existe `schema.html`. `grep -rl "schema-article" _posts/` → **0 resultados**. El include duplicado de BlogPosting está eliminado de los 31 posts y el archivo `schema-article.html` ya no existe.

### 0.2 Datos de campo (CrUX) — lo que usa Google

- [x] Search Console → Experiencia → Core Web Vitals (móvil y ordenador). — **Bloqueado, sin acción posible.**
- [x] PageSpeed Insights → pestaña "Descubre lo que experimentan tus usuarios reales" para home y dominio (origin).
- [x] Si no hay datos de campo (poco tráfico), usar Lighthouse lab como referencia.

**Search Console: sin acceso.** Ni las cuentas de Google Search Console conectadas por Composio (`sofiacuspianseo-gnherramientas*`, `firk-warth`) ni la cuenta activa en el perfil de Chrome "Trabajo SEO" (`sofiacuspianseo@gmail.com`) tienen `agenciamarketingecuador.com` como propiedad verificada — las propiedades reales de esas cuentas son otros sitios (medipro.com.co, gnherramientas.com, grupoideas.co, etc.). Confirmado con Sofi: no se tiene acceso a Search Console de este sitio. **Pendiente para cuando exista una cuenta con acceso** — sin esto no se puede completar el resto de 0.2 con datos de campo reales, ni la fase 4.2/4.4 (monitoreo de 28 días en GSC).

**PageSpeed Insights (datos de campo / CrUX): sin datos.** Se probó en `pagespeed.web.dev` (no Ubersuggest, que solo da datos de laboratorio) para la home: la sección "Descubre lo que experimentan tus usuarios reales" devuelve **"No hay datos"**. Tráfico insuficiente para que Chrome UX Report tenga una muestra de esta URL ni del origen. Se usa el laboratorio (Lighthouse) como referencia, tal como prevé el punto 0.2 para este caso.

**Hallazgo clave sobre la discrepancia de datos (el motivo de esta fase):** se corrió PageSpeed Insights real (pagespeed.web.dev, no Ubersuggest) para la home, móvil:

| Fuente | CLS | LCP |
| --- | --- | --- |
| CSV original (Lighthouse lab, ago-2026) | 1.005 | 3.9 s |
| Ubersuggest (pagespeed_audit MCP) | 0.000 | 2.0 s |
| **PageSpeed Insights real (pagespeed.web.dev), móvil, 17-sept** | **1.005** | **5.8 s** |

El run real de PSI **reproduce casi exacto el CLS del CSV** (1.005 vs 1.005) y confirma un LCP alto (5.8 s, incluso peor que el CSV). La lectura de Ubersuggest (CLS 0.000) fue la anómala — probablemente una corrida cacheada o con condiciones distintas — **no el CSV**. Conclusión: el CSV es confiable, se descarta la hipótesis "el CSV está mal".

**Bono no pedido pero relevante para el criterio de salida:** la URL que el plan trata como "grupo de control" con CLS casi cero (`/blog/estrategia-ventas-whatsapp/`, CSV: CLS 0.001) **no lo es** — la corrida real de hoy da CLS 1.001 en esa misma URL (ver tabla 0.4). El patrón de CLS ≈ 1.0 es prácticamente universal en las 6 URLs probadas, no un caso aislado.

### 0.3 Lighthouse detallado en 6 URLs representativas (móvil)

Corrido con PageSpeed Insights real (pagespeed.web.dev, móvil) el 17-sept-2026, extrayendo el LHR completo (JSON) de cada reporte para tener auditorías exactas, no solo el puntaje.

- [x] **SEO:** qué auditoría falla.
- [x] **CLS:** en "Evitar grandes cambios de diseño", qué elementos se mueven.
- [x] **LCP:** qué elemento es el LCP y su desglose.
- [x] **Best Practices** de `agente-ia-ventas`: qué auditoría falla.
- [x] **Redirecciones:** cadena exacta.

**SEO (92 en las 6 URLs): una sola auditoría falla en todas — `link-text`** ("Los enlaces no tienen texto descriptivo"). Coincide con la candidata que ya sospechaba el plan (`href="#"` del botón de WhatsApp flotante, "Más información" del banner de cookies, "Leer más →" de las tarjetas de blog). Esto confirma directamente el punto 2.4 de la Fase 2: no hace falta seguir "verificando", ya se puede corregir con la acción que ahí se propone.

**CLS: el culpable es el hero, no el banner de cookies.** En las 6 URLs, el elemento con score de impacto ≈ 0.97–1.0 (o sea, prácticamente el 100% del cambio de diseño) es siempre:

- `body > header.hero > picture > img.hero-background` (home)
- `body > header.hero-services > picture > img.hero-background` (servicios, precios, blog)

El banner de cookies (`div#cookie-banner`) aparece en la lista pero con un score de **0.0002 a 0.015** — ruido, no la causa. Esto **descarta** la hipótesis original del plan (FOUC por CSS crítico incompleto / fuente Roboto) como causa principal y **confirma** que el problema está específicamente en cómo se reserva (o no se reserva) el espacio de la imagen del hero en `_includes/header.html`. Esto cambia el enfoque recomendado para la Fase 1.1: antes de tocar `critical.css` o la fuente, revisar por qué el `<img class="hero-background">` no tiene su espacio reservado (falta `aspect-ratio`/dimensiones fijas en el CSS que aplica a `.hero-background`, o el `<picture>` no está resolviendo el tamaño hasta que carga una imagen tardía).

**LCP:**

- Home: el elemento LCP es el **`<h1>` del hero** (`body > header.hero > div.hero-content > h1`), no la imagen. TTFB 2 ms (servidor rápido), pero el desglose de fases solo suma ~1.5 s de los 5.8 s totales — hay un salto sin explicar en el desglose de PSI entre fases (posible limitación del insight de PSI, se anota pero no se puede explicar con estos datos).
- En los demás layouts con hero de imagen (servicios, precios, blog), el LCP **sí es la imagen** `img.hero-background`.
- Blog `captacion-pacientes-redes-sociales-ecuador` (peor LCP, 7.4 s real vs 7.2 s del CSV): desglose = TTFB 2 ms + retraso de carga de recurso 100 ms + duración de carga 335 ms + retraso de renderizado 197 ms ≈ 634 ms explicados de 7428 ms totales — mismo salto sin explicar que en la home. Dato real igual se registra: la imagen tarda en pedirse y renderizar, consistente con la hipótesis del plan (heroes pesados, sin variantes responsive en `post`).

**Best Practices de `/servicios/agente-ia-ventas/`:** en la corrida de hoy el puntaje es **96** (no 75 como el CSV), con una sola auditoría fallando: `errors-in-console`. El detalle del error es exacto y **confirma la sospecha ya escrita en la Fase 3.1**:

```
TypeError: Cannot read properties of null (reading 'style')
    at https://agenciamarketingecuador.com/servicios/agente-ia-ventas/:1:59154
```

Esto es el bloque de `scripts.html` que busca `.floating-message` y usa `message.style` sin comprobar si el elemento existe — exactamente lo que la Fase 3.1 pedía confirmar. La diferencia de puntaje (75 en el CSV vs 96 hoy) probablemente sea porque el error de consola no siempre se dispara igual (depende de qué elementos existan en el DOM en el momento exacto del script), pero **el bug es real y está confirmado con evidencia**, no hace falta seguir "verificando" — se puede pasar directo a corregirlo en la Fase 3.

**Redirecciones:** las 6 URLs, pedidas tal cual (`https://…/con-barra-final/`), no redirigen (`redirects` audit: score 1, 0 ms) — coherente con que Google ya indexa esas URLs exactas. Pero al pedirle a PSI la home **sin protocolo ni barra final** (`http://agenciamarketingecuador.com`), la herramienta avisa: *"Mostrando resultados de la URL: https://agenciamarketingecuador.com/"* — confirma que existe una redirección **`http://` (sin `www`, sin `/`) → `https://…/` (con barra)**. Esa es la cadena real de los 630 ms que reporta el CSV. Sigue pendiente para la Fase 1.4 revisar que ningún enlace interno del sitio use esa forma (`http://`, sin barra final).

### 0.4 Guardar línea base

- [x] Completar la tabla con los valores de PageSpeed Insights real (móvil), 17-sept-2026.

| URL | Perf | CLS | LCP | TBT | SEO | BP | Auditoría SEO fallida |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 48 | 1.005 | 5.8 s | 94 ms | 92 | 96 | `link-text` |
| `/servicios/posicionamiento-web-seo/` | 60 | 1.011 | 3.5 s | 304 ms | 92 | 96 | `link-text` |
| `/servicios/agente-ia-ventas/` | 70 | 1.035 | 3.0 s | 28 ms | 92 | 96 | `link-text` (BP: `errors-in-console`) |
| `/blog/captacion-pacientes-redes-sociales-ecuador/` | 50 | 0.991 | 7.4 s | 136 ms | 92 | 96 | `link-text` |
| `/blog/estrategia-ventas-whatsapp/` | 76 | 1.001 | 1.5 s | 62 ms | 92 | 96 | `link-text` |
| `/precios-google-ads-ecuador/` | 54 | 1.009 | 5.1 s | 195 ms | 92 | 96 | `link-text` |

Accesibilidad en las 6: 90–96 (sin cambios relevantes respecto al CSV). Categoría nueva "Navegación agéntica" (no estaba en el CSV de agosto, es de una versión más reciente de Lighthouse): 2/3 en todas — no estaba en el alcance original, se deja anotado para revisar en otra fase si aplica.

No se guardó el JSON crudo de cada corrida como archivo (para no acumular reportes crudos sin procesar, según la convención de `_plans/README.md`) — todo lo accionable ya quedó extraído en esta sección. Si hace falta reproducir, correr de nuevo en pagespeed.web.dev con el mismo método (extraer `window.__LIGHTHOUSE_MOBILE_JSON__` del reporte).

## Criterio de salida

Cada hallazgo marcado "verificar" en las fases 1–3 queda **confirmado** o **descartado** en esta tabla.

- ✅ **Confirmado:** CLS ≈ 1.0 causado por el hero (`img.hero-background`), no por el banner de cookies ni por FOUC de CSS/fuente. *(Cambia el enfoque de la Fase 1.1.)*
- ✅ **Confirmado:** auditoría SEO que falla es `link-text` en las 6 URLs.
- ✅ **Confirmado:** el bug de consola en `agente-ia-ventas` (Fase 3.1, `.floating-message`/`message.style`) es real, con stack trace exacto.
- ✅ **Confirmado:** redirección `http://` sin `www` ni `/` → `https://…/` con barra (Fase 1.4).
- ✅ **Confirmado:** los 3 fixes del 31-ago están desplegados en producción.
- ❌ **Descartado:** el CSV tiene datos erróneos — se reproduce casi exacto con PSI real. La lectura distinta fue la de Ubersuggest.
- ❌ **Descartado:** `/blog/estrategia-ventas-whatsapp/` como caso de control sin problema de CLS — tiene el mismo problema que el resto.
- ⏳ **Sin resolver (bloqueado, no por falta de intento):** datos de campo de Search Console — no hay cuenta con acceso a esta propiedad. PageSpeed Insights de campo tampoco tiene datos (tráfico insuficiente). Se sigue con datos de laboratorio como referencia, tal como prevé el plan para este caso.

## Ejecución

**2026-09-17 — Sofi (con Claude).**

- Verificado el deploy: HEAD `73a40e9`, sincronizado con `origin/main`, incluye los 3 fixes del 31-ago (revisado con `git log` + `grep` en el código, no solo confiando en el historial).
- Intentado acceso a Search Console vía Composio (4 cuentas conectadas) y vía Chrome (perfil "Trabajo SEO", `sofiacuspianseo@gmail.com`): ninguna tiene `agenciamarketingecuador.com` verificado. Confirmado con Sofi que no hay acceso disponible — no es un error de la sesión, es una cuenta que falta conectar. Se avanzó con Lighthouse de laboratorio como referencia, según prevé el propio plan para este caso.
- Corrida PageSpeed Insights real (no Ubersuggest) en las 6 URLs, móvil, extrayendo el reporte Lighthouse completo (JSON) de cada una vía la consola del navegador para tener auditorías y elementos exactos, no solo puntajes.
- Ningún hallazgo se corrigió en esta fase — es solo de validación, tal como pide la regla de ejecución del plan. La Fase 1 queda desbloqueada para empezar, con el enfoque de CLS ajustado (hero, no CSS/FOUC) y sin necesidad de "verificar" nada de lo que en las Fases 1–3 decía "verificar en Fase 0".
- Pendiente real para retomar: conseguir acceso a Search Console de este dominio (cualquier cuenta con permiso de propietario/usuario completo) para poder hacer 0.2 de campo, y la Fase 4.2/4.4 de monitoreo de 28 días.
