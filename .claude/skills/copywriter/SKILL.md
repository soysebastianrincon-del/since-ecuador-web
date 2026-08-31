---
name: copywriter
description: Creación de contenido NUEVO (posts, páginas de servicio, landing pages). Se activa con "escribe post", "crea contenido", "redacta página", "nuevo artículo", "/new-post", o cuando necesitas generar texto desde cero.
---

# Copywriter Skill

## Propósito

Crear contenido NUEVO optimizado para SEO y persuasión. Esta skill genera contenido desde cero, NO optimiza contenido existente.

## Cuándo ejecutar

**✅ USAR esta skill para:**

- Crear nuevo post de blog
- Redactar página de servicio
- Escribir landing page
- Generar contenido para sección del sitio

**❌ NO usar para:**

- Optimizar contenido existente → eso es `seo-onpage` skill
- Investigar keywords → eso es `keyword-research` skill (hacer ANTES de copywriter)
- Maquetación HTML → eso es `dev-jekyll` skill (hacer DESPUÉS de copywriter)

## Input requerido

**Obligatorio:**

- Keyword principal objetivo
- Tipo de contenido (blog post / página servicio / landing page)
- Contexto del proyecto (leer `.claude/CLAUDE.md` → Since Marketing, agencia de marketing digital en Latinoamérica)

**Altamente recomendado:**

- Keywords secundarias (de keyword-research)
- Análisis de competencia (de competitor-analysis)
- Tono/voz de Since Marketing: directo, conversacional, orientado a resultados, con datos concretos

**Opcional:**

- Longitud objetivo (si no se especifica, usar análisis de competencia)
- CTAs específicos
- Datos o estadísticas a incluir

## Assets del proyecto a consultar

**SIEMPRE revisar antes de escribir:**

```
.claude/CLAUDE.md              ← Contexto completo del proyecto Since Marketing
.claude/assets/ejemplos/       ← Ejemplos de posts y páginas
.claude/docs/
├── frontmatter-variables.md   ← Referencia de variables front matter
├── plan-enlazado-interno.md   ← Estrategia de enlaces internos
└── guia-tablas-blog.md        ← Guía de tablas en blog

Referencia directa del sitio:
_servicios/                    ← Páginas de servicios existentes (layout: servicios)
_posts/                        ← Posts de blog existentes (layout: post)
publicidad-digital-*.html      ← Landing pages por ciudad (layout: general)
```

**Propósito:** Replicar el estilo, tono y estructura de Since Marketing. El tono es directo, conversacional, con datos concretos y enfocado en resultados. NUNCA ofrecer descuentos ni sonar corporativo.

## Proceso de creación

### 1. Investigación previa (antes de escribir)

**Checklist pre-escritura:**

```markdown
- [ ] ¿Ya se hizo keyword-research? (Si NO → hacer primero)
- [ ] ¿Ya se analizó competencia? (Recomendado para contenido estratégico)
- [ ] ¿Revisé ejemplos del cliente en .claude/assets/ejemplos/?
- [ ] ¿Leí el CLAUDE.md del proyecto para entender nicho?
- [ ] ¿Tengo claro el search intent de la keyword?
```

**Si falta información crítica, PREGUNTAR antes de escribir:**

```
"Antes de escribir, necesito:
1. ¿Ya hiciste keyword research? Si no, ejecuta /keyword-research primero
2. ¿Quieres que analice la competencia? Puedo hacer /competitor-analysis
3. ¿Qué tono prefieres: profesional, cercano, educativo?"
```

---

### 2. Estructura del contenido

**Para BLOG POST:**

````markdown
---
layout: post
title: "[Keyword Principal]: [Beneficio Claro] | [Año]"
description: "[Meta description 150-155 chars con keyword + CTA]"
date: [YYYY-MM-DD]
author: [Nombre del autor]
categories: [categoria-principal]
tags: [keyword1, keyword2, keyword3]
image: /assets/images/[keyword-slug]-featured.webp
---

# [H1: Keyword Principal con Beneficio]

[INTRO: 150-200 palabras]

- Primeras 50 palabras: Respuesta DIRECTA a la búsqueda
- Hook emocional o dato sorprendente
- Preview de lo que encontrará en el artículo
- Keyword principal en primeras 100 palabras

## [H2: Subtema Principal #1]

[Contenido 300-400 palabras]

- Párrafos cortos (3-4 líneas máx)
- Bullet points para listas
- Keyword secundaria en H2 naturalmente
- Ejemplo o dato concreto

### [H3: Aspecto Específico]

[Contenido 150-200 palabras]

- Profundizar en punto específico
- Usar LSI keywords (relacionadas)

## [H2: Subtema Principal #2]

[Contenido 300-400 palabras]

- Continuar estructura lógica
- Internal link relevante insertado naturalmente
- Imagen ilustrativa

### [H3: Aspecto Específico]

[Contenido 150-200 palabras]

## [H2: Tabla Comparativa o Lista] ← DIFERENCIADOR

[Tabla HTML o lista numerada]

- Agregar valor con comparación visual
- Elemento que competencia no tiene

## [H2: Preguntas Frecuentes]

### ¿[Pregunta relacionada con keyword]?

[Respuesta 80-100 palabras concisa y directa]

### ¿[Pregunta relacionada con keyword]?

[Respuesta 80-100 palabras concisa y directa]

[Mínimo 5 FAQs, ideal 8-10 para schema FAQ]

## [H2: Conclusión]

[150-200 palabras]

- Resumen de puntos clave
- Beneficio principal reiterado
- **CTA claro**: Siguiente paso concreto

[Enlace a servicio relevante o contacto]

---

**Schema (JSON-LD):** no agregar ningún include manual al final del post. `_includes/schema.html` (cargado automáticamente por `head.html` en todas las páginas) ya genera `BlogPosting` para `layout: post` y `FAQPage` automáticamente si el front matter tiene `page.faq`. Agregar `schema-article.html` duplicaría el `BlogPosting` — ese include se eliminó del proyecto por esto mismo.

**Longitud objetivo post:**
- Mínimo: 1,000 palabras (thin content)
- Ideal: 1,500-2,500 palabras (según competencia)
- Máximo: 3,500 palabras (más largo = mejor solo si agrega valor)

---

**Para PÁGINA DE SERVICIO:**

```markdown
---
layout: servicios
title: "Posicionamiento SEO en Ecuador | Agencia Since"
description: "Posicionamiento web SEO que genera resultados en Ecuador. Auditoría técnica de 200+ puntos, estrategia de contenidos y autoridad ética. Cotiza ahora →"
h1: "Posicionamiento web SEO que genera resultados en Ecuador"
hero: /img/posicionamiento-web-seo.avif
jpg: /img/posicionamiento-web-seo-1440.jpg
excerpt: "Más visibilidad, más tráfico cualificado, más ventas"
sitemap: {changefreq: monthly, priority: 0.9}
---

# [H1: Servicio + Beneficio Diferencial]

[INTRO: 100-150 palabras]
- Qué resuelve el servicio (50 palabras)
- Dato concreto que valide la propuesta
- Keyword principal en primeras 100 palabras

## [H2: ¿Qué incluye nuestro servicio?]

[Lista de entregables concretos]
- Bullet points específicos
- Evitar vaguedades ("servicio de calidad" NO, "auditoría técnica de 200+ puntos" SÍ)

## [H2: Resultados que puedes esperar]

[3-5 beneficios con datos concretos]

### [H3: Beneficio #1 con dato]
[100 palabras con caso de éxito o métrica]

### [H3: Beneficio #2 con dato]
[100 palabras con caso de éxito o métrica]

## [H2: Proceso de trabajo]

[Paso a paso numerado]

1. **Diagnóstico**: [Descripción con entregable]
2. **Estrategia**: [Descripción con entregable]
3. **Ejecución**: [Descripción con entregable]
4. **Medición**: [Descripción con entregable]

## [H2: Preguntas Frecuentes]

[5-8 FAQs relevantes al servicio]

## [H2: CTA Final]

[Formulario embebido con {% include formulario.html %}]
- WhatsApp visible
- Sin presión pero con urgencia sutil
````

````

---

### 3. Estilo de redacción

**REFERENCIA OBLIGATORIA:** Antes de escribir cualquier texto, leer `.claude/assets/referencias/estilo-redaccion.md`. Ese archivo define la voz, tono, reglas de capitalización, patrones a evitar y técnicas de persuasión de Since Marketing.

**Resumen ejecutivo de la voz de Since:**

Since no habla como una agencia corporativa. Habla como alguien que conoce la industria por dentro y le dice al cliente lo que nadie más se atreve a decirle. El estilo es irreverente, autoritario y empático al mismo tiempo.

- **Irreverente:** expone contradicciones de la industria sin pudor. "La ironía es obvia: vendemos posicionamiento web pero no nos posicionamos nosotros mismos."
- **Autoritario:** afirma con convicción, sin pedir permiso. "No compitas por 'marketing digital'. Compite por 'agencia de marketing en Quito'."
- **Empático con datos:** "Entiendo tu frustración" solo funciona seguido de un diagnóstico concreto, nunca solo.

**Capitalización de subtítulos (regla fija):**
- Solo va en mayúscula la primera palabra o los nombres propios. NO cada palabra.
- INCORRECTO: `## Por Qué Las Agencias No Posicionan`
- CORRECTO: `## Por qué las agencias no posicionan`

**NUNCA ofrecer:**
- Descuentos, promociones o "primera sesión gratis"
- Frases corporativas: "Queremos ayudarte a...", "Somos tu aliado estratégico", "Soluciones integrales"
- Frases hechas de IA: "en este artículo aprenderás...", "en el cambiante mundo del marketing..."

**SIEMPRE aplicar:**
- Datos concretos sobre vaguedades
- Voz activa sobre pasiva
- Párrafos cortos con ritmo variado (no todos del mismo largo)
- Sesgos psicológicos éticos (escasez real, autoridad, prueba social)

---

### 4. Técnicas de persuasión a aplicar

**Según tipo de contenido:**

**Blog Post Informacional:**
- **Autoridad:** Citar estudios, estadísticas, expertos
- **Prueba social:** Mencionar "X personas ya han..." si aplica
- **Claridad:** Resolver la duda del lector RÁPIDO

**Página de Servicio:**
- **Escasez:** "Agenda limitada", "Solo X cupos por mes"
- **Urgencia:** "Contáctanos hoy", "Reserva tu cita ahora"
- **Prueba social:** Testimonios (si cliente los proporciona)
- **Autoridad:** Certificaciones, años de experiencia
- **Reciprocidad:** Cotización gratuita (sin compromisos)

**Landing Page:**
- **Beneficio > Característica:** "Recupera tu sonrisa" > "Tratamiento de ortodoncia"
- **CTA específico:** "Agenda tu evaluación" > "Contáctanos"
- **Eliminar fricción:** Formulario corto, WhatsApp directo

---

### 5. Optimización SEO integrada

**Mientras escribes, asegurar:**

```markdown
✅ Keyword principal en:
- [ ] Title tag (front matter)
- [ ] H1
- [ ] Primeras 100 palabras
- [ ] URL (permalink)
- [ ] Meta description
- [ ] Alt de imagen hero
- [ ] Al menos 2 H2s (variaciones)

✅ Keywords secundarias en:
- [ ] H2s o H3s (naturalmente)
- [ ] Distribuidas en el texto (no forzadas)
- [ ] Alt text de otras imágenes

✅ Enlaces:
- [ ] 3-5 enlaces internos a contenido relacionado
- [ ] 1-2 enlaces externos a fuentes autoritativas (si aplica)
- [ ] Anchor text descriptivo

✅ CTAs:
- [ ] Al menos 1 CTA intermedio (si artículo es largo)
- [ ] 1 CTA final claro y específico
````

---

### 6. Post-escritura: Validación

**Checklist antes de entregar:**

```markdown
## Validación de contenido

- [ ] Keyword research fue base de la redacción
- [ ] Intención de búsqueda resuelta en primeros 200 palabras
- [ ] Longitud cumple objetivo (o supera promedio de competencia)
- [ ] Tono consistente con ejemplos del cliente
- [ ] Sin errores de ortografía o gramática
- [ ] Sin "alucinaciones" (datos inventados)
- [ ] FAQs incluidas con schema preparado
- [ ] Front matter completo y correcto
- [ ] CTAs claros y específicos
- [ ] Sin ofertas de descuentos o gratis (salvo cotización)
```

---

## Output format

**El contenido debe entregarse como:**

```markdown
1. **Archivo completo listo para publicar**
   - Front matter correcto
   - Contenido formateado en markdown
   - Includes de schema comentados
   - Nombre de archivo: `YYYY-MM-DD-titulo-del-post.md`

2. **Resumen ejecutivo:**
   - Longitud: [N palabras]
   - Keyword principal: [keyword]
   - Keywords secundarias: [lista]
   - Schema incluido: [Article / FAQ / ambos]
   - CTAs: [descripción de CTAs usados]

3. **Próximos pasos:**
   - Agregar imagen hero en `/assets/images/[nombre].webp`
   - Revisar y publicar en `_posts/`
   - (Opcional) Maquetar con `dev-jekyll` si necesita diseño custom
```

---

## Ejemplos de aplicación

### Ejemplo 1: Blog post informacional

**Input:**

```
Keyword: "estrategias marketing digital ecuador"
Proyecto: Since Marketing
Intent: Informacional
Competencia: Promedio 2,000 palabras
```

**Estructura generada:**

```markdown
---
layout: post
title: "Estrategias de marketing digital en Ecuador: guía 2026"
description: "Las 4 estrategias de marketing digital que realmente funcionan en Ecuador. Datos reales, casos de éxito y pasos accionables →"
h1: "Estrategias de marketing digital en Ecuador que generan ventas en 2026"
category: estrategias-marketing
author: "Sebastián Rincón"
date: 2026-06-12 09:00:00 -0500
hero: /img/marketing-digital-ecuador-estrategias.avif
jpg: /img/marketing-digital-ecuador-estrategias.jpg
alt: "Estrategias de marketing digital en Ecuador"
tags: [marketing-digital-ecuador, estrategias-marketing, agencia-marketing]
sitemap: {changefreq: monthly, priority: 0.8}
related_services: [campanas-ads-y-embudos-de-venta, posicionamiento-web-seo]
---

# Estrategias de marketing digital en Ecuador que generan ventas en 2026

Ecuador no es Colombia ni Estados Unidos. Copiar tendencias globales sin adaptarlas al mercado local es la receta perfecta para quemar presupuesto.

En esta guía encontrarás las estrategias que realmente funcionan en Quito, Guayaquil y el mercado ecuatoriano, con datos concretos.

## Campañas de Ads segmentadas por ciudad

[Contenido detallado con datos de Quito, Guayaquil, Cuenca...]

## SEO local: domina las búsquedas en tu ciudad

[Contenido con estrategias locales...]

## Preguntas Frecuentes

### ¿Cuánto cuesta una estrategia de marketing digital en Ecuador?

[Respuesta con rangos reales...]

[8 FAQs más]

## Tu Siguiente Paso

Si necesitas una estrategia digital que genere resultados medibles, [agenda una consultoría](/contacto). Analizamos tu caso sin compromiso.
```

---

### Ejemplo 2: Landing page de ciudad

**Input:**

```
Ciudad: Cali
Tipo: Landing page local
Intent: Comercial/Transaccional
```

**Estructura generada:**

```html
---
layout: general
title: "Marketing Digital en Guayaquil | Agencia Since Marketing"
description: "Estrategias digitales para el motor comercial de Ecuador. La ciudad con mayor actividad empresarial del país y alta demanda de marketing efectivo."
hero: /img/marketing-digital-guayaquil-ecuador.avif
h1: "Marketing digital en Guayaquil para empresas que miden resultados"
excerpt: "El centro financiero de Ecuador con millones de personas buscando servicios"
canonical: /marketing-digital-guayaquil
---

[Secciones: razones, highlight card, servicios, resultados, diferenciadores, sectores, CTA con formulario]
[Seguir estructura de marketing-digital-quito.html o marketing-digital-cuenca.html]
```

---

## Reglas obligatorias

### ✅ SIEMPRE hacer:

- Leer assets de ejemplo del cliente antes de escribir
- Resolver intención de búsqueda en primeros 200 palabras
- Usar persuasión basada en psicología (no manipulación)
- Entregar contenido listo para publicar (front matter + markdown)
- Incluir CTAs específicos (no genéricos)

### ❌ NUNCA hacer:

- Ofrecer descuentos, promociones o "gratis" (salvo cotización)
- Sonar a ChatGPT: abstracciones introductorias, coletillas de transición, motivación artificial, párrafos uniformes
- Inventar datos o estadísticas (alucinaciones)
- Usar frases hechas ("en este artículo aprenderás", "en conclusión", "dicho esto")
- Capitalizar cada palabra de un subtítulo (inglés, no español)
- Repetir la introducción en la conclusión (conclusión circular)
- Ignorar el tono del cliente (revisar ejemplos)

### ⚠️ Advertencias:

- **Keyword research primero:** No escribir sin keywords objetivo
- **Competencia como guía:** Usar análisis para superar, no copiar
- **Tono del cliente > tono genérico:** Cada cliente es único
- **Persuasión ≠ Manipulación:** Sesgos psicológicos éticos

## Anti-patterns comunes

❌ **Escribir sin investigación previa**
✅ **Correcto:** "Basándome en keyword research (keyword X, 2,400 búsquedas/mes) y análisis de competencia (promedio 1,800 palabras), escribo 2,000 palabras..."

❌ **"En este artículo aprenderás..." (intro genérica de IA)**
✅ **Correcto:** "La rinoplastia en Cali tiene un costo promedio de $8M-$15M. Esta guía te mostrará..."

❌ **"¡Aprovecha nuestra promoción del 50%!"**
✅ **Correcto:** "Agenda tu consultoría. Disponibilidad limitada este mes."

❌ **Contenido genérico que aplica a cualquier agencia**
✅ **Correcto:** "Since Marketing ha posicionado empresas en Ecuador con estrategias de SEO y campañas Ads con ROAS medible" (específico de Since Ecuador)
