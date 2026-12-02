> Estado: ejecutado (2026-09-17). Fase del plan de Sofi: `archivo/2026-09-16-sofi-plan-seo-tecnico.md`.

# Fase 3 — JavaScript y Total Blocking Time

**Prioridad:** media
**Depende de:** Fase 1 (medir TBT después de corregir CSS, porque cambia el reparto de trabajo del hilo principal)

## Evidencia

- TBT del CSV: 0–820 ms. Peores: `/blog/categoria/estrategias-marketing/` 820 ms, `/servicios/creacion-paginas-web/` 680 ms, `/blog/captacion-pacientes-redes-sociales-ecuador/` y `/blog/como-elegir-agencia-marketing/` 650 ms, `/servicios/agente-ia-ventas/` 600 ms.
- PSI de la home: **Time to Interactive 5.6 s**, "Unused JavaScript 134 KB" (probablemente GTM y sus etiquetas).
- JS propio que se carga en **todas** las páginas:

| Recurso | Tamaño | Observación |
| --- | --- | --- |
| `js/lead-whatsapp.js` | 28 KB | `defer`, todas las páginas |
| `js/code.js` | 25 KB | `defer`, todas las páginas |
| `js/astronauts.js` | 6 KB | `defer`, todas las páginas. ¿Se usa fuera de la home? |
| `_includes/scripts.html` | inline | Solo en producción |
| Parallax inline en `default.html` | inline | Listener de `scroll` sin `passive` ni `requestAnimationFrame` |
| GTM | externo | Carga en `<head>` |

## Acciones

### 3.1 Código que se ejecuta sin necesidad

- [ ] `scripts.html`: busca `.floating-message` y usa `message.style` sin comprobar si existe. Confirmar en DevTools si hay `TypeError` en consola (cuenta para Best Practices). Añadir `if (!message) return;` o eliminar el bloque si el elemento ya no existe.
- [ ] `astronauts.js`: cargarlo solo en las páginas que tienen el elemento que anima (condición Liquid como la de `lordicon.js`).
- [ ] Parallax: cargarlo solo si la página tiene `#parallaxCta`. Usar `{ passive: true }` y `requestAnimationFrame`. Respetar `prefers-reduced-motion`.

### 3.2 Animaciones en el hilo principal

- [ ] Slider `.tarjeta-blog` (`scripts.html`): hace `requestAnimationFrame` infinito cambiando `scrollLeft` en cada frame, aunque el slider no esté en pantalla. Pausar con `IntersectionObserver` cuando no sea visible, o reemplazarlo por animación CSS (`@keyframes` con `transform`) que corre en el compositor.
- [ ] Observer de `.animate-element`: quita y pone clases cada vez que el elemento entra y sale de la vista. Hacerlo una sola vez (`observer.unobserve` al entrar) y respetar `prefers-reduced-motion`.

### 3.3 Mover JS inline a archivos cacheables

- [ ] Pasar el contenido de `scripts.html` y el parallax a un archivo en `js/` con `defer`. El HTML pesa menos y el JS queda en caché entre páginas.
- [ ] Revisar si `code.js` y `lead-whatsapp.js` repiten lógica de WhatsApp (ambos gestionan `data-whatsapp-link`). Unificar si se solapan.

### 3.4 Terceros

- [ ] En GTM, revisar qué etiquetas se disparan en "All Pages" y cuáles se pueden retrasar (p. ej. disparador "Window Loaded" o después de interacción).
- [ ] `/servicios/agente-ia-ventas/` (Best Practices 75, TBT 600 ms): con el resultado de Fase 0.3, corregir la causa concreta (error de consola, cookie de terceros o recurso externo).
- [ ] `/nosotros/`: `lordicon.js` desde CDN externo. Medir su costo; si es alto, sustituir por SVG estático o cargarlo cuando el icono sea visible.

## Criterio de salida

- TBT < 200 ms (lab móvil) en las 5 URLs peores.
- Consola sin errores en home, post y servicio.
- Best Practices ≥ 96 en `/servicios/agente-ia-ventas/`.

## Ejecución

**Fecha:** 2026-09-17
**Nota:** igual que en las fases 1 y 2, todo con código fuente y build local (`_site/`). A diferencia de las fases anteriores, esta vez sí hubo verificación con datos reales adicionales: `device_bash` no tiene acceso a internet, pero el navegador Chrome de Sofi sí, así que se usó para abrir `http://127.0.0.1:4000` (el `jekyll serve --watch` que ya tenía corriendo) y leer la consola real del navegador en home, un servicio y un post. Sigue pendiente todo lo que necesita PageSpeed Insights contra una URL pública (TBT real, Best Practices con puntaje) — mismo bloqueo de siempre (falta decisión de deploy).

### Hallazgo que cambió el enfoque de toda la fase

Antes de tocar nada, se comparó `_includes/scripts.html` (lo que el plan describía como "el JS que se ejecuta sin necesidad") contra `js/code.js`. Resultado: **`code.js` ya tiene una reimplementación completa y mejor de todo lo que hace `scripts.html`** — `AnimationsModule` (`.animate-element` + IntersectionObserver), `BlogSliderModule` (slider `.tarjeta-blog`) y `FloatingMessageModule` (`.floating-message`), cada uno cargado condicionalmente según lo que exista en el DOM (`determineModulesToLoad()`), con `cleanup()` en `beforeunload` y pausa en `visibilitychange`. `scripts.html` se seguía incluyendo en producción **en paralelo** (`_layouts/default.html`, `{% if jekyll.environment == 'production' %}`), así que en cada página real corrían **dos** `IntersectionObserver` separados sobre los mismos `.animate-element`, y donde hubiera `.tarjeta-blog` habrían corrido dos bucles de `requestAnimationFrame` independientes moviendo el mismo `scrollLeft`. Esto redefinió el alcance de 3.1/3.2/3.3: en vez de "mover `scripts.html` a un archivo cacheable" (como decía el plan original), lo correcto era dejar de incluirlo, porque ya estaba duplicado. Detalle de cada punto abajo.

### 3.1 — hecho

- **`scripts.html` (el bug de `.floating-message`/`message.style` sin guardia, confirmado con stack trace real en la Fase 0):** no se parcheó — se quitó el `{% include scripts.html %}` de `_layouts/default.html` y se dejó un comentario explicando por qué. El archivo sigue en el repo sin usar (mismo criterio que `blog-post-card.html` en la Fase 2: no se borra sin preguntar). Esto elimina el `TypeError: Cannot read properties of null (reading 'style')` que la Fase 0 confirmó en `/servicios/agente-ia-ventas/` — y en realidad en **todas** las páginas, porque `.floating-message` no existe en ningún HTML del sitio (verificado con una búsqueda completa del repo), así que el bloque sin guardia iba a fallar siempre, no solo ahí. `FloatingMessageModule` de `code.js` ya tiene la guardia (`if (!this.message) return`) y además solo se carga si el elemento existe.
- **`astronauts.js` (6 KB) fuera de la home:** confirmado con una búsqueda en todo el repo que `.astronaut-floating` solo aparece en `index.html`. Se condicionó su `<script src>` en `default.html` a `{% if page.url == '/' or page.url == '/index.html' %}` (mismo patrón que ya se usaba para `lordicon.js`). Antes se descargaba y parseaba en las ~90 páginas restantes sin usarse (el propio archivo ya se auto-protegía y no hacía nada, pero el costo de red/parseo estaba en todas partes).
- **Parallax (`#parallaxCta`):** se sacó del `<script>` inline de `default.html` a `js/parallax.js` (nuevo, con `defer`). Cambios: el listener de `scroll` ahora es `{ passive: true }`, el cálculo se limita a una vez por frame con `requestAnimationFrame` (antes corría en cada evento de scroll), y respeta `prefers-reduced-motion` (no se agrega el listener si el usuario lo pidió). La condición `if (parallaxCta) return` sigue igual — solo hace algo en las 7 páginas que tienen `#parallaxCta`.

### 3.2 — hecho (con hallazgo de alcance en el slider)

- **`.animate-element` — una sola vez, no cada vez que entra/sale de la vista:** en `AnimationsModule` (`js/code.js`), `handleIntersection` ahora recibe el `observer` y llama `observer.unobserve(element)` apenas el elemento se revela. Antes se le quitaba `is-visible` y se le volvía a poner `is-hidden` cada vez que el usuario subía y bajaba la página — la animación se repetía sin parar. **Nota de alcance:** esto cambia el comportamiento visible (las secciones ya no vuelven a aparecer/desaparecer si el usuario hace scroll hacia arriba y abajo repetidamente); se hizo porque es exactamente lo que pedía el punto 3.2 del plan, pero queda anotado por si Sofi prefiere el comportamiento anterior.
- **`prefers-reduced-motion` en las animaciones de scroll:** dos capas. (a) JS: `AnimationsModule.init()` y `BlogSliderModule` comprueban `window.matchMedia('(prefers-reduced-motion: reduce)').matches` — si está activo, `AnimationsModule` ni monta el `IntersectionObserver` (los elementos quedan visibles por CSS, ver siguiente punto) y `BlogSliderModule` no arranca el auto-scroll (el slider se puede seguir recorriendo a mano). (b) CSS: se agregó `.animate-element { opacity:1 !important; transform:none !important; transition:none !important; }` dentro del bloque `@media (prefers-reduced-motion: reduce)` que ya existía en `_includes/css/universal.css` (antes solo cubría `.whatsapp-float`, `.scroll-to-top` y `.three_columns img`) — así, aunque el JS tarde en cargar, nadie con esta preferencia se queda viendo contenido en `opacity:0`.
- **Slider `.tarjeta-blog` — pausar fuera de pantalla:** se agregó un `IntersectionObserver` por slider en `BlogSliderModule` que llama `cancelAnimationFrame` cuando el slider sale del viewport y reanuda cuando vuelve a entrar (antes solo se pausaba con hover/touch/drag, nunca por visibilidad). **Hallazgo importante:** `.tarjeta-blog` **no se renderiza en ninguna página real del sitio hoy** — vive en `_includes/category-section.html`, que solo lo incluye `_includes/posts-categories.html`, y ese archivo es el mismo código muerto que la Fase 2 ya había encontrado ("no se incluye en ninguna página del sitio"). Se aplicó el fix igual, por consistencia con el resto del módulo y por si el equipo reactiva ese include, pero **no es la causa de los 820 ms de TBT que el plan reporta en `/blog/categoria/estrategias-marketing/`** — esa página no tiene ningún `.tarjeta-blog` ni `.digital-item` (verificado en el HTML compilado). El TBT de esa URL específica sigue sin una causa de código confirmada; lo más probable, sin poder medirlo en real (bloqueo de siempre: hace falta la URL pública o Lighthouse local), es la combinación de las dos duplicaciones de 3.1 (que sí corrían ahí) más el peso de la página (78 `<img>` en el listado).

### 3.3 — hecho (con alcance distinto al que proponía el plan)

- **`scripts.html` → archivo cacheable en `js/`:** no se hizo la migración que pedía el plan porque, como se explica arriba, mover el contenido habría sido mover código duplicado. Se optó por eliminar el `include` (ver 3.1). El parallax sí se movió a `js/parallax.js` como pedía este punto.
- **`code.js` y `lead-whatsapp.js` — duplicación real en el manejo de WhatsApp, confirmada y corregida:** `WhatsAppModule.setupWhatsAppLinks()` (en `code.js`) hacía dos cosas que pisaban a `lead-whatsapp.js`:
  1. Al cargar la página, reescribía el `href` de los 3 botones `[data-whatsapp-link]` reales (flotante, footer, CTA `button-whatsapp.html`) con un mensaje genérico propio ("¡Hola! Necesito más información sobre los servicios que vi en tu página web") — **distinto** del mensaje real por página que la Fase 2.4 dejó listo en `data-wa-message` del `<body>`. Como `lead-whatsapp.js` prioriza el `?text=` que ya trae el `href` sobre el mensaje del `<body>` (por diseño, documentado en su propia cabecera), el mensaje real nunca llegaba a usarse en esos 3 botones — se enviaba siempre el genérico de `code.js`.
  2. Le agregaba su propio listener de clic a esos enlaces que, en escritorio, hacía `preventDefault()` y `window.open()` por su cuenta — en paralelo al listener de `document` que ya pone `lead-whatsapp.js`.

  Se quitó `setupWhatsAppLinks()`, `generateWhatsAppUrl()` y `openWhatsAppWithFallback()` de `WhatsAppModule`. Ya no toca el `href` ni agrega su propio listener de apertura; `lead-whatsapp.js` queda como único responsable de medir el clic, componer el mensaje y abrir WhatsApp (tal como dice el comentario en `default.html`). **Verificado en real** (Chrome de Sofi contra `127.0.0.1:4000/servicios/agente-ia-ventas/`, con `javascript_tool`): los `href` de los `[data-whatsapp-link]` ya no traen el texto genérico de `code.js` — quedan con el mensaje real de la Fase 2.4 o sin `?text=` (para que `lead-whatsapp.js` use el mensaje contextual del `<body>`, que en esa página lee *"...marketing digital (Agente de IA que vende por ti las 24 horas en Ecuador)"*).

  De paso se encontraron **~200 líneas de código muerto** en el mismo módulo: `setupExitIntent()`, `setupVisibilityTracking()`, `showExitIntentPopup()`, `showRecoveryPopup()` y `createWhatsAppModal()` (con un `<style>` completo embebido) nunca se llamaban desde `init()` — ya estaban comentadas por un cambio anterior que dejó un comentario explicando que competían con el cuadro de recuperación de `lead-whatsapp.js`, pero el código en sí nunca se borró. Se quitó todo junto con las propiedades que solo usaba (`hasClickedWhatsApp`, `exitIntentShown`, `whatsappClickTime`, `isMobile`, `phone`). `js/code.js` pasó de **24.9 KB a 14.9 KB** (-40%) solo con esta limpieza — coincide directamente con el "Unused JavaScript 134 KB" que reportaba PSI en la evidencia del plan (no se puede confirmar que sea *toda* la causa sin volver a correr PSI contra una URL pública, pero es una fuente real y confirmada, no la única sospecha original de "probablemente GTM").

### 3.4 — parcial (dos hallazgos resueltos con datos reales, uno bloqueado)

- **`/servicios/agente-ia-ventas/` (Best Practices 75/96, TBT 600 ms):** la causa ya estaba confirmada desde la Fase 0 (el `TypeError` de `.floating-message`). Con el fix de 3.1 (scripts.html ya no se incluye), **se verificó en vivo** contra `127.0.0.1:4000` con el Chrome de Sofi: consola sin ningún mensaje (ni error ni warning) en home, en esta página de servicio y en un post de blog. El puntaje Best Practices con número real sigue pendiente de PSI contra URL pública (bloqueo de siempre).
- **`lordicon.js` en `/nosotros/`:** no se pudo medir su costo en bytes (sin acceso a red desde `device_bash`, y el plan pedía "si es alto, sustituir"), pero la búsqueda en todo el repo encontró algo más concluyente: **no existe ningún elemento `<lord-icon>` en `nosotros.html` ni en ninguna otra página del sitio.** El script se descargaba desde el CDN de LordIcon en esa página para animar cero iconos. Se quitó el `<script src="https://cdn.lordicon.com/lordicon.js">` de `default.html` por completo — mejor resultado que "cargarlo cuando sea visible", porque no hay nada que cargar. **Hallazgo para decisión de Sofi/Julian (no se tocó):** `aviso-legal.md`, sección "Propiedad Intelectual e Industrial", atribuye los "diseños y desarrollos de los íconos animados" a LordIcon.com — sugiere que en algún momento sí hubo iconos animados en el sitio (probablemente en `nosotros.html`) que se perdieron en algún cambio y nadie lo notó porque el script seguía "funcionando" en silencio sin hacer nada. Queda para que el equipo decida si actualiza esa mención legal o si los iconos se reintroducen — no se inventó ningún icono ni se tocó el contenido legal.
- **GTM — revisar qué etiquetas se disparan en "All Pages":** **bloqueado**, no por falta de intento. El contenedor (`GTM-KMQGBW4K`) solo aparece en el repo como el `id` que carga `gtm.js`; sus tags/triggers/variables viven en la consola de Google Tag Manager, no en el código. `device_bash` no tiene acceso a internet para bajar el contenedor publicado, y no hay una cuenta de GTM conectada a esta sesión. Necesita que Sofi (o Julian) revise el contenedor directamente en tagmanager.google.com — mismo tipo de bloqueo que Search Console.

### Verificación de build

- `node -c` sobre `js/code.js` y `js/parallax.js`: sintaxis válida.
- Build local (`_site/`, regenerado solo por el `jekyll serve --watch` de Sofi): las 91 páginas HTML se recompilaron sin errores tras cada cambio (se comprobó por fecha de modificación). Se verificó explícitamente que `astronauts.js` aparece en `_site/index.html` y no en `_site/servicios/agente-ia-ventas/index.html`; que `lordicon` no aparece en ningún HTML compilado; que `closeFloatingMessage` (de `scripts.html`) ya no aparece en ningún HTML compilado; y que la nueva regla de `prefers-reduced-motion` para `.animate-element` sí quedó en los tres bundles compilados (`css/styles.css`, `css/styles-pages.css`, `css/styles-home.css`).
- **Verificación en navegador real** (Chrome de Sofi, con permiso explícito de cuál perfil usar, contra `http://127.0.0.1:4000`): consola sin mensajes en `/`, `/servicios/agente-ia-ventas/`, `/nosotros/` y `/blog/captacion-pacientes-redes-sociales-ecuador/`. Se confirmó con `javascript_tool` que los `href` de WhatsApp ya no llevan el mensaje genérico de `code.js`.

### Resumen de archivos tocados en esta fase

- `_layouts/default.html` — se quitó el `include` de `scripts.html`; `astronauts.js` condicionado a la home; `lordicon.js` eliminado; parallax movido a `js/parallax.js`.
- `js/code.js` — `WhatsAppModule` reescrito (sin duplicar `lead-whatsapp.js`, sin código muerto de exit-intent/recuperación); `AnimationsModule` con `unobserve` y `prefers-reduced-motion`; `BlogSliderModule` con pausa por visibilidad y `prefers-reduced-motion`.
- `js/parallax.js` — nuevo (antes inline en `default.html`): passive, `requestAnimationFrame`, `prefers-reduced-motion`.
- `_includes/css/universal.css` — `.animate-element` agregado al bloque `@media (prefers-reduced-motion: reduce)`.
- `_includes/scripts.html` — sin cambios, pero ya no se incluye en ninguna página (queda como código muerto anotado, igual que `blog-post-card.html`).

### Pendiente para cerrar la Fase 3

1. **Re-medición real de TBT y Best Practices** (PageSpeed Insights contra URL pública, o Lighthouse local en Chrome DevTools) — mismo bloqueo de siempre: falta decisión de deploy. Lo que sí se pudo verificar con datos reales fue la consola del navegador (limpia) contra el servidor local.
2. **Causa del TBT alto en páginas de listado de blog** (p. ej. `/blog/categoria/estrategias-marketing/`, 820 ms en el CSV): no tiene una causa de código confirmada más allá de las duplicaciones ya corregidas en 3.1. Candidato más probable sin poder medirlo: peso de página (78 imágenes en esa URL). Revisar en la Fase 4 o con una re-medición real.
3. **GTM:** Sofi o Julian necesitan revisar el contenedor `GTM-KMQGBW4K` en tagmanager.google.com para ver qué triggers corren en "All Pages" y si alguno se puede retrasar.
4. **`aviso-legal.md` menciona iconos animados de LordIcon.com que ya no existen en el sitio** — decisión de contenido/legal para Sofi/Julian (actualizar el texto legal, o reintroducir los iconos).
5. **Comportamiento cambiado en `.animate-element`:** las animaciones de scroll ahora se disparan una sola vez por elemento (antes se repetían cada vez que el usuario subía/bajaba la página). Si no es el comportamiento deseado, es un cambio de una línea revertir (quitar el `observer.unobserve(element)` en `AnimationsModule.handleIntersection`).
6. **`_includes/scripts.html`** queda sin usar en el repo (ya no se incluye desde ningún layout). Igual que `_includes/blog-post-card.html` de la Fase 2: no se borró por precaución, decidir si se limpia.
