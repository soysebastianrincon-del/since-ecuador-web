# Plan de enlazado interno — SR Expertos en Piel

Objetivo: distribuir autoridad, mejorar UX y SEO mediante enlaces internos entre **posts**, **páginas de servicio** y **páginas principales**.

---

## 0. Convenciones de enlaces (SEO y accesibilidad)

Al añadir enlaces en el contenido (Markdown o HTML) hay que cumplir:

- **URLs internas**: Usar Liquid para que la URL sea correcta con `baseurl`:
  - En Markdown: `[texto]({{ "/ruta/" | relative_url }} "Título descriptivo")`
  - En HTML/Liquid: `<a href="{{ '/ruta/' | relative_url }}" title="Título descriptivo">texto</a>`
- **Atributo `title`**: Incluir en todos los enlaces un `title` descriptivo (qué encontrará el usuario y, si aplica, mención de SR Expertos en Piel / Bogotá). Mejora SEO y accesibilidad (tooltip y contexto para lectores de pantalla).
- **Enlaces externos** (p. ej. WhatsApp): Añadir `target="_blank"` y `rel="noopener noreferrer"`. En Kramdown: `[texto](https://... "Título"){: target="_blank" rel="noopener noreferrer" }`.
- **Texto del enlace**: Descriptivo (evitar "clic aquí"). Preferir anclas que describan el destino (ej. "tratamiento con Sculptra en Bogotá", "agenda tu valoración").
- **Imágenes**: Usar `relative_url` en `src` cuando se use Liquid, y `alt` descriptivo siempre.

---

## 1. Inventario de URLs

### 1.1 Páginas principales (hub / corporativas)

| URL | Título / rol |
|-----|----------------|
| `/` | Inicio |
| `/blog/` | Blog (hub de contenido) |
| `/tratamientos-esteticos/` | Hub de tratamientos estéticos |
| `/sobre-nosotros/` | Sobre nosotros |
| `/contacto/` | Contacto |
| `/medicina-funcional-y-homeopatica/` | Estética holística |
| `/preguntas-frecuentes/` | FAQ |
| `/testimonios/` | Testimonios |
| `/landing/` | Landing (si se usa) |

### 1.2 Páginas de servicio (por tema)

**Rejuvenecimiento / flacidez / bioestimuladores**

| URL | Enlazar desde |
|-----|----------------|
| `/flacidez-facial/` | Ultherapy, rejuvenecimiento, Sculptra, Radiesse |
| `/ultherapy-rejuvenecimiento-facial/` | Flacidez, post Ultherapy |
| `/sculptra-rejuvenecimiento-natural-bogota/` | Flacidez, volumen, post Radiesse vs Sculptra |
| `/radiesse-relleno-dermico-bioestimulador/` | Flacidez, volumen, post Radiesse vs Sculptra |
| `/perdida-volumen-facial/` | Sculptra, Radiesse, líneas de expresión |
| `/eliminacion-lineas-expresion/` | Toxina (post), rejuvenecimiento |
| `/tensamax-rejuvenecimiento-facial/` | Flacidez, rejuvenecimiento |
| `/casmara-rejuvenecimiento-facial/` | Rejuvenecimiento, cuidado facial |
| `/skin-quality-renovacion-piel/` | Hidratación, piel porosa/opaca (post), manchas |
| `/nanopore-renovacion-profunda/` | Acné/cicatrices, rejuvenecimiento, textura |
| `/dermaplaning-exfoliacion-renovacion/` | Piel porosa/opaca, limpieza, textura |

**Manchas / acné / cicatrices**

| URL | Enlazar desde |
|-----|----------------|
| `/melan-sr-tratamiento-manchas/` | Manchas, piel opaca (post) |
| `/colormax-laser-para-manchas/` | Manchas |
| `/tratamiento-acne-y-cicatrices/` | Acné, Nanopore, iBlaze, limpieza |
| `/iblaze-co2-cicatrices-acne/` | Acné, cicatrices, Nanopore |
| `/limpieza-facial-medicalizada/` | Acné, cuidado facial, Dermaplaning |

**Medicina funcional / bienestar**

| URL | Enlazar desde |
|-----|----------------|
| `/homeopatia-y-sueroterapia-bogota/` | Post sueroterapia, medicina funcional |
| `/slim-fit-perdida-peso/` | Medicina funcional |
| `/medicina-funcional-y-homeopatica/` | Sueroterapia, Slim Fit, sobre nosotros |

### 1.3 Posts del blog

| URL | Tema principal | Servicios y páginas a enlazar |
|-----|----------------|-------------------------------|
| `/blog/ultherapy-lifting-sin-cirugia/` | Ultherapy | `/flacidez-facial/`, `/ultherapy-rejuvenecimiento-facial/`, `/tratamientos-esteticos/` |
| `/blog/toxina-botulinica-dudas-frecuentes/` | Toxina botulínica | `/eliminacion-lineas-expresion/`, `/tratamientos-esteticos/` |
| `/blog/sueroterapia-beneficios-salud-belleza/` | Sueroterapia | `/homeopatia-y-sueroterapia-bogota/`, `/medicina-funcional-y-homeopatica/` |
| `/blog/radiesse-vs-sculptra-comparativa/` | Radiesse vs Sculptra | `/radiesse-relleno-dermico-bioestimulador/`, `/sculptra-rejuvenecimiento-natural-bogota/`, `/flacidez-facial/`, `/perdida-volumen-facial/`, `/tratamientos-esteticos/` |
| `/blog/guia-piel-porosa-vs-opaca/` | Textura / brillo piel | `/skin-quality-renovacion-piel/`, `/dermaplaning-exfoliacion-renovacion/`, `/limpieza-facial-medicalizada/`, `/tratamientos-esteticos/` |

---

## 2. Reglas de enlazado

### 2.1 Desde el sitio hacia el blog

- **Inicio**: enlace a “Blog” (ya en nav) y opcionalmente 1–2 posts destacados o “Últimos artículos”.
- **Tratamientos estéticos**: en la intro o al final, bloque “Lee en el blog” con posts relacionados (Ultherapy, Radiesse vs Sculptra, etc.).
- **Cada página de servicio**: al menos 1 enlace contextual a un post relacionado (si existe) + “Más en el blog” → `/blog/`.

### 2.2 Desde el blog hacia servicios y principales

- **Cada post**: mínimo 2–3 enlaces internos a servicios o páginas principales (no solo “contacto”).
- **Anchor text**: variado y descriptivo (ej. “tratamiento con Sculptra en Bogotá”, “Ultherapy y Bomba de Colágeno”, “agenda tu valoración”).
- **Al final del post**: CTA a contacto/WhatsApp y, si aplica, a la página de servicio principal del tema.

### 2.3 Entre servicios (misma categoría o complementarios)

- **Flacidez**: en flacidez-facial enlazar a Ultherapy, Sculptra, Radiesse, Tensamax.
- **Bioestimuladores**: en Sculptra y Radiesse enlazar uno al otro y a flacidez-facial y volumen facial.
- **Acné/cicatrices**: en tratamiento-acne-y-cicatrices enlazar a Nanopore, iBlaze, limpieza; en cada uno de esos enlazar de vuelta al hub de acné/cicatrices.
- **Manchas**: en Melan SR y ColorMax enlazar entre sí y a limpieza / Skin Quality si aplica.

### 2.4 Hub → servicios

- **Tratamientos estéticos** (`/tratamientos-esteticos/`): ya enlaza a servicios vía `_data/tratamientos.yml`. Revisar que cada `url` sea la URL real del servicio (con `/`).
- Añadir en la página, si no existe, un párrafo con enlace a “Blog” y a “Preguntas frecuentes”.

### 2.5 Páginas principales entre sí

- **Sobre nosotros**: enlace a medicina funcional, blog, tratamientos estéticos, contacto.
- **Contacto**: enlace a tratamientos estéticos, preguntas frecuentes, blog.
- **Blog**: en sidebar o al final, enlaces a tratamientos estéticos, testimonios, contacto.

---

## 3. Matriz de enlaces por tipo de página

### 3.1 Posts → Dónde enlazar (mínimo recomendado)

| Post | Servicios a enlazar | Otras páginas |
|------|---------------------|----------------|
| Ultherapy lifting sin cirugía | flacidez-facial, ultherapy-rejuvenecimiento-facial | tratamientos-esteticos, blog, contacto |
| Toxina botulínica | eliminacion-lineas-expresion | tratamientos-esteticos, blog, contacto |
| Sueroterapia beneficios | homeopatia-y-sueroterapia-bogota | medicina-funcional-y-homeopatica, blog, contacto |
| Radiesse vs Sculptra | radiesse, sculptra, flacidez-facial, perdida-volumen-facial | tratamientos-esteticos, testimonios, blog, contacto |
| Piel porosa vs opaca | skin-quality-renovacion-piel, dermaplaning, limpieza-facial-medicalizada | tratamientos-esteticos, blog, contacto |

### 3.2 Servicios → Dónde enlazar (mínimo recomendado)

- **Todas**: Inicio (`/`), Tratamientos estéticos (`/tratamientos-esteticos/`), Contacto (o CTA).
- **Por tema**: ver tabla de 1.2; además cada servicio enlaza a 1–2 servicios relacionados y, si hay post, al post.

### 3.3 Principales → Dónde enlazar

- **Inicio**: Blog, Tratamientos estéticos, Contacto, Testimonios (si están en nav o hero).
- **Tratamientos estéticos**: Blog (bloque “Lee más”), cada servicio vía datos, Contacto.
- **Blog**: Tratamientos estéticos, Contacto, Testimonios, Preguntas frecuentes.
- **Sobre nosotros / Contacto**: Tratamientos estéticos, Blog, Medicina funcional (si aplica), Contacto/Sobre nosotros entre sí.

---

## 4. Implementación técnica (Jekyll)

### 4.1 Posts

- Mantener en el contenido del post enlaces manuales en el cuerpo del texto (Markdown) a servicios y a `/tratamientos-esteticos/`, `/blog/`, `/contacto/`.
- El layout `post.html` ya muestra “Artículos relacionados” por `category`; asegurar que cada post tenga `category` (singular) coherente para que ese bloque sea útil.
- Opcional: en `post.html`, añadir sección “Tratamientos relacionados” que lea desde front matter, por ejemplo:
  - `related_services: [flacidez-facial, sculptra-rejuvenecimiento-natural-bogota]`
  - y se generen enlaces a `/flacidez-facial/`, etc.

### 4.2 Servicios

- En cada servicio, en el HTML de contenido, añadir un bloque tipo “Tratamientos relacionados” o “Lee en el blog” con enlaces a 1–2 servicios y 0–1 post, ya sea con `include` parametrizado o con variables en front matter (ej. `related_services`, `related_posts`).

### 4.3 Tratamientos estéticos (hub)

- Comprobar que `_data/tratamientos.yml` use URLs correctas (ej. `url: /ultherapy-rejuvenecimiento-facial/` o el path que use el sitio).
- Añadir sección “Artículos del blog” con enlaces a los 3–5 últimos posts o a posts con tag/categoría “rejuvenecimiento” / “tratamientos”.

### 4.4 Navegación

- El menú (`nav.html`) ya enlaza a Blog, Tratamientos (vía dropdowns), Contacto, Sobre nosotros, Testimonios, Preguntas. Mantener y no duplicar enlaces en el mismo bloque.

---

## 5. Checklist por nuevo contenido

- [ ] **Nuevo post**: Añadir 2–3 enlaces a servicios/páginas principales en el cuerpo; revisar `category` para “Artículos relacionados”.
- [ ] **Nueva página de servicio**: Añadir enlaces a Inicio, Tratamientos estéticos, 1–2 servicios relacionados, 0–1 post relacionado, Contacto/CTA.
- [ ] **Nueva página principal**: Enlazar a Blog, Tratamientos estéticos, Contacto y a la sección que corresponda (ej. Medicina funcional).

---

## 6. Resumen de prioridades

1. **Alta**: Posts con enlaces a servicios y a `/tratamientos-esteticos/` y `/contacto/`.
2. **Alta**: Servicios con enlace a hub Tratamientos estéticos y a 1–2 servicios relacionados.
3. **Media**: Bloque “Blog” / “Artículos relacionados” en Tratamientos estéticos y en servicios clave.
4. **Media**: Coherencia de `category` en posts para el bloque “Artículos relacionados” del layout.
5. **Baja**: Enlaces desde Sobre nosotros / FAQ a servicios y blog; revisar `tratamientos.yml` (URLs y categorías).

Documento de referencia. Para aplicar enlaces concretos en cada post o servicio, usar este plan como guía y editar el contenido o el front matter según la tabla correspondiente.
