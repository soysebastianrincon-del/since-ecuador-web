# Rediseño de Ecuador con el tema since-tema v0.5.0 y fase 2 por país (2026-12-15)

Pedido de Julián (2026-12-15): aplicar el rediseño aprobado de México a Ecuador como piloto y después a Colombia, publicar de una vez y cuidar sobre todo el contenido SEO. Se pueden sumar secciones si respetan el diseño establecido. Plan aprobado: `planes/2026-12-14-plan-rediseno-colombia-ecuador.md` (biblioteca del proyecto de Claude).

## Qué ya está hecho (infraestructura)

- Tema `~/dev/sitios/since-tema` v0.5.0 (sin publicar aún): capa `compat` (`_sass/since/compat.css`) que da la piel nueva a las páginas viejas, ganchos `head-extra`, `cuerpo-atributos`, `cierre-body`, `menu-extra`, `pie-extra`, menú con secciones (`_data/menu.yml`) y `tema/hero-pagina.html`.
- Ecuador encadenado al tema: `_layouts/default.html` usa `layout: tema-base`. Con `tema: componentes` en el front matter, la página no lleva el hero viejo ni el CSS viejo: solo su contenido con los componentes del tema. Sin esa marca, la página conserva su HTML con la piel compat.
- `_layouts/servicios.html`: con `tema: componentes` imprime solo `{{ content }}` (la página trae hero, preguntas, otros servicios y cierre). El schema (`_includes/schema.html`) no cambia y ya emite el FAQPage con `page.faq`: en `tema/faq.html` va sin `json`.
- Herramientas: `_plans/herramientas/comparar-builds.py` (antes/después SEO) y `_plans/herramientas/similitud.py` (Jaccard de 5-gramas contra Colombia, meta < 0,30).

## Cómo se rehace una página con componentes

- Modelo: `~/dev/sitios/since-mexico/servicios/*.html` e `index.html`. Componentes y parámetros: comentario al inicio de cada archivo de `~/dev/sitios/since-tema/_includes/tema/`. Clases de maqueta disponibles en `~/dev/sitios/since-tema/_sass/since/tema.css` y `portada.css` (banda, banda--plata, ancho, pila, cabeza, cabeza--centro, columnas, columnas__fija, filas, nota, tabla stack, scroll, cta, aparece, avatares…). No se crean clases nuevas ni CSS nuevo; cero `style=`.
- Front matter: se conserva `layout:` (nunca se cambia), `title`, `description`, `h1` (el H1 del componente debe dar el mismo texto que `page.h1`, partido en `h1` + `h1_marca`), `hero`, `jpg`, `alt`, `excerpt`, `faq`, `sitemap`, `date`, y se suman `tema: componentes` y `css: [portada]`. `last_modified_at` se actualiza solo si cambia el contenido.
- Precios: en `bento` y `srv` se usa `desde:` (precio ya en USD) y `unidad:`; `desde_cop` no se usa en Ecuador. El signo es `$` y la moneda sale de `site.moneda` (USD).
- CTA: `tema/hero.html`, `tema/boton-cta.html`, `tema/dif.html`, `tema/cierre.html` con `mensaje` prellenado propio de la página y `ubicacion` única en la página (data-location). Un solo sólido por pantalla.
- Fotos reales disponibles: `img/equipo-sebastian-rincon.avif`, `equipo-julian-franco.avif`, `equipo-maria-paula-torres.avif`, `equipo-laura-torres.avif`, `equipo-juliana-piedrahita.avif`, `img/logos-partners/*.avif` y las fotos del propio sitio.
- Alianza con Julián Franco (asociado que gerencia la web y el SEO, enlace a https://juli.com.co/): `_includes/alianza.html` (parámetros en su comentario). Va en SEO, páginas web y nosotros; nunca en la home.

## Reglas de contenido (fase 2 por país, ficha del 2026-12-12)

- Keyword de Ecuador por URL: `informes/2026-12-08-keywords-ecuador.md` §4. Keyword en title, description, H1, primer párrafo, al menos 5 H2 y 3 H3; variantes en alt, title de imágenes y enlaces. Gancho emocional y respuesta directa a la intención en el primer párrafo.
- Precios en USD de la ficha: redes desde $250/mes (los planes de $400, $525 y $975 están en revisión: `<span class="pendiente">[dato]</span>`; el de $180 ya no existe); Ads desde $270/mes mes a mes, pauta aparte; SEO desde $400/mes (hora $45,5); web corporativa desde $900, catálogo $1.000, Shopify $1.500; branding $230 (Basic), $500, $850; B2B `[dato]`; agente de IA sin precio.
- Prohibido: Bogotá, oficina o dirección en Colombia, «se atiende desde otro país», «gratis» y ofertas sin costo, video o edición de video como parte de un plan, permanencia mínima (no existe: es mes a mes), descuentos, resultados garantizados, caso extranjero presentado como de Ecuador. «Más de 70» pasa a «más de 100 empresas» siempre con la aclaración de que suma todos los países donde trabaja Since. «Desde 2018».
- Caso local: solo Holographic Ecuador (marca colombiana que entró al mercado ecuatoriano; cifras `[confirmar]`). Haskell Venezuela y otros: si se mencionan, como casos de otros países.
- Similitud con la misma URL de Colombia < 0,30 (`similitud.py` contra `C:/tmp/since-base/co`).
- No se pierde texto SEO: el comparador no puede dar pérdidas (palabras, enlaces internos, H1, title, description, canonical). Los cambios de schema que salen de editar el FAQ se revisan a mano.
- Redacción: `~/dev/claude-personal/reglas-redaccion.md` y `.claude/assets/referencias/estilo-redaccion.md`. Sin mayúscula en cada palabra; subtítulos específicos (prueba del competidor).

## Reparto

| Parte | Quién | Archivos |
|---|---|---|
| Home y hub de servicios | sesión principal | `index.html`, `servicios.html` |
| Redes sociales y Ads | agente 1 | `_servicios/administracion-redes-sociales.html`, `_servicios/campanas-ads-y-embudos-de-venta.html` |
| SEO y páginas web | agente 2 | `_servicios/posicionamiento-web-seo.html`, `_servicios/creacion-paginas-web.html` |
| Branding, B2B y agente IA | agente 3 | `_servicios/branding.html`, `_servicios/marketing-b2b.html`, `_servicios/agente-ia-ventas.html` |
| Contacto y nosotros | agente 4 | `contacto.html`, `nosotros.html` |
| Limpieza de fase 2 en el resto | agente 5 | todo lo demás con Bogotá, gratis, video, «más de 70», $180 |

## Verificación antes de publicar

Build (`JEKYLL_ENV=production bundle exec jekyll build -d C:/tmp/since-nuevo/ec`), comparador sin pérdidas, similitud < 0,30, QA a 1280, 390 y 320 px con y sin movimiento reducido, `tema.css` ≤ 6 KB gzip. Push a `main` (GitHub Actions publica) con la gema `since-tema` en `git:` y `tag: v0.5.0`.
