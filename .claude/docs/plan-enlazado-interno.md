# Plan de enlazado interno — Since Marketing Ecuador

Objetivo: distribuir autoridad, mejorar UX y SEO mediante enlaces internos entre posts, páginas de servicio y landings de ciudad.

---

## 0. Convenciones de enlaces

- **URLs internas en Liquid:** `[texto]({{ '/ruta/' | relative_url }} "Título")`
- **URLs internas en HTML:** `<a href="{{ '/ruta/' | relative_url }}" title="Título">texto</a>`
- **Atributo `title`:** Siempre descriptivo. Mejora SEO y accesibilidad.
- **Anchor text:** Descriptivo, nunca "clic aquí" o "leer más".
- **Enlaces externos:** `target="_blank" rel="noopener noreferrer"`.

---

## 1. Inventario de URLs

### 1.1 Páginas de servicio

| URL | Servicio |
| --- | --- |
| `/servicios/administracion-redes-sociales/` | Administración de redes sociales |
| `/servicios/campanas-ads-y-embudos-de-venta/` | Campañas Ads y embudos de venta |
| `/servicios/posicionamiento-web-seo/` | Posicionamiento web SEO |
| `/servicios/creacion-paginas-web/` | Creación de páginas web |
| `/servicios/branding/` | Branding y manual de marca |
| `/servicios/marketing-b2b/` | Marketing B2B |
| `/servicios/agente-ia-ventas/` | Agente de IA para ventas |
| `/precios-google-ads-ecuador/` | Precios Google Ads |
| `/precios-redes-sociales-ecuador/` | Precios redes sociales |

### 1.2 Landings de ciudad / sector

| URL | Mercado |
| --- | --- |
| `/marketing-digital-quito/` | Quito |
| `/marketing-digital-guayaquil/` | Guayaquil |
| `/marketing-digital-cuenca/` | Cuenca |
| `/marketing-digital-ambato/` | Ambato |
| `/marketing-digital-loja/` | Loja |
| `/marketing-digital-manta/` | Manta |
| `/marketing-digital-clinicas-ecuador/` | Clínicas y consultorios |
| `/marketing-digital-hoteles-ecuador/` | Hoteles y turismo |

### 1.3 Posts del blog

| URL del blog | Tema | Servicios a enlazar |
| --- | --- | --- |
| `/blog/agencia-marketing-digital-guayaquil-ecuador/` | Agencia en Guayaquil | campanas-ads, redes sociales, `/marketing-digital-guayaquil/` |
| `/blog/estrategias-marketing-digital/` | Estrategias generales | campanas-ads, posicionamiento-web-seo, redes sociales |
| `/blog/optimizacion-roi-campanas-ads/` | ROI en Ads | campanas-ads-y-embudos-de-venta |
| `/blog/como-vender-por-redes-sociales/` | Ventas por redes | administracion-redes-sociales |
| `/blog/manejo-profesional-redes-sociales/` | Gestión redes | administracion-redes-sociales |
| `/blog/publicidad-linkedin-ads-b2b/` | LinkedIn B2B | campanas-ads, marketing-b2b |
| `/blog/marketing-b2b-empresas/` | Marketing B2B | marketing-b2b, campanas-ads |
| `/blog/marketing-b2b-distribuidoras-importadoras-ecuador/` | B2B Ecuador | marketing-b2b |
| `/blog/como-elegir-agencia-marketing/` | Elección de agencia | Todas las páginas de servicio |
| `/blog/posicionamiento-seo-para-negocios/` | SEO | posicionamiento-web-seo |
| `/blog/cuanto-cuesta-seo-ecuador/` | Precio SEO | posicionamiento-web-seo |
| `/blog/cuanto-cuesta-google-ads-ecuador/` | Precio Ads | campanas-ads-y-embudos-de-venta |
| `/blog/cuanto-cuesta-marketing-digital-ecuador/` | Precio marketing | Todas las páginas de servicio |
| `/blog/caso-exito-distribucion-industrial/` | Caso de éxito | marketing-b2b, campanas-ads |
| `/blog/sistema-generacion-prospectos-empresas/` | Lead generation | campanas-ads, marketing-b2b |
| `/blog/guia-marketing-industrial/` | Marketing industrial | marketing-b2b |
| `/blog/estrategia-ventas-whatsapp/` | WhatsApp ventas | administracion-redes-sociales, campanas-ads |
| `/blog/tipos-influencers-para-tu-marca/` | Influencer marketing | administracion-redes-sociales |
| `/blog/marketing-restaurantes-ecuador/` | Restaurantes | administracion-redes-sociales, campanas-ads |
| `/blog/redes-sociales-hoteles-ecuador/` | Hoteles redes | administracion-redes-sociales, `/marketing-digital-hoteles-ecuador/` |
| `/blog/captacion-pacientes-redes-sociales-ecuador/` | Clínicas | administracion-redes-sociales, `/marketing-digital-clinicas-ecuador/` |
| `/blog/marketing-digital-consultorios-ecuador/` | Consultorios | campanas-ads, `/marketing-digital-clinicas-ecuador/` |
| `/blog/cuanto-cuesta-pagina-web-ecuador/` | Precio web | creacion-paginas-web |
| `/blog/seo-vs-google-ads-cual-elegir-ecuador/` | SEO vs Ads | posicionamiento-web-seo, campanas-ads |
| `/blog/plan-de-marketing-digital-como-hacerlo/` | Plan de marketing | administracion-redes-sociales, campanas-ads |
| `/blog/que-hace-una-agencia-de-marketing-digital/` | Qué hace una agencia | Todas las páginas de servicio |
| `/blog/automatizacion-marketing-whatsapp-ia-ecuador/` | WhatsApp con IA | agente-ia-ventas |

> Ojo: el slug `/blog/cuanto-cuesta-google-ads-ecuador/` trata "Cómo calcular el ROAS de Google Ads". Los anchors hacia él hablan de ROAS, no de precios.

---

## 2. Reglas de enlazado

### 2.1 Desde blog hacia servicios y landings

- Cada post: mínimo **3 enlaces internos** (2 a servicios + 1 a landing o página principal)
- Anchor text: descriptivo con keyword ("posicionamiento SEO en Ecuador", "campañas de Google Ads")
- Al final de cada post: CTA a `/contacto/` o al servicio principal del tema

### 2.2 Desde servicios hacia blog y landings

- Cada página de servicio: al menos 1 enlace a un post relacionado
- Al menos 1 enlace a la landing de la ciudad más relevante (Quito o Guayaquil)
- Bloque de FAQ si tiene preguntas frecuentes enlazando a posts relacionados

### 2.3 Entre servicios complementarios

| Servicio | Enlazar hacia |
| --- | --- |
| `administracion-redes-sociales` | campanas-ads, branding |
| `campanas-ads-y-embudos-de-venta` | creacion-paginas-web, posicionamiento-web-seo |
| `posicionamiento-web-seo` | creacion-paginas-web, campanas-ads |
| `creacion-paginas-web` | posicionamiento-web-seo, branding |
| `marketing-b2b` | campanas-ads, posicionamiento-web-seo |
| `branding` | creacion-paginas-web, administracion-redes-sociales |

### 2.4 Desde landings de ciudad hacia blog

- Cada landing: 2-3 enlaces a posts con keyword local (ej: "marketing digital en Quito")
- Enlace al hub de blog `/blog/` como señal de autoridad

---

## 3. Clusters de contenido

### Cluster: Campañas Ads y ROAS

**Hub:** `/servicios/campanas-ads-y-embudos-de-venta/`

Posts de soporte:
- `/blog/optimizacion-roi-campanas-ads/`
- `/blog/cuanto-cuesta-google-ads-ecuador/`
- `/blog/publicidad-linkedin-ads-b2b/`
- `/blog/sistema-generacion-prospectos-empresas/`

### Cluster: Redes sociales

**Hub:** `/servicios/administracion-redes-sociales/`

Posts de soporte:
- `/blog/como-vender-por-redes-sociales/`
- `/blog/manejo-profesional-redes-sociales/`
- `/blog/tipos-influencers-para-tu-marca/`
- `/blog/estrategia-ventas-whatsapp/`

### Cluster: SEO

**Hub:** `/servicios/posicionamiento-web-seo/`

Posts de soporte:
- `/blog/posicionamiento-seo-para-negocios/`
- `/blog/cuanto-cuesta-seo-ecuador/`
- `/blog/estrategias-marketing-digital/`

### Cluster: Marketing B2B

**Hub:** `/servicios/marketing-b2b/`

Posts de soporte:
- `/blog/marketing-b2b-empresas/`
- `/blog/marketing-b2b-distribuidoras-importadoras-ecuador/`
- `/blog/guia-marketing-industrial/`
- `/blog/publicidad-linkedin-ads-b2b/`
- `/blog/caso-exito-distribucion-industrial/`

### Cluster: Sectores (clínicas y hoteles)

**Hubs:** `/marketing-digital-clinicas-ecuador/` y `/marketing-digital-hoteles-ecuador/`

Posts de soporte:
- `/blog/captacion-pacientes-redes-sociales-ecuador/`
- `/blog/marketing-digital-consultorios-ecuador/`
- `/blog/redes-sociales-hoteles-ecuador/`
- `/blog/marketing-restaurantes-ecuador/`

---

## 4. Auditoría 2026-09-26 (informe de enlaces de GSC)

- Las 22 URLs del menú (`_includes/nav.html`) reciben 57-65 enlaces cada una porque el menú sale en todas las páginas. Esa cifra no mide prioridad. Mirar solo los enlaces en el cuerpo del texto.
- Antes: 3 posts huérfanos (`plan-de-marketing-digital-como-hacerlo`, `que-hace-una-agencia-de-marketing-digital`, `seo-vs-google-ads-cual-elegir-ecuador`) y `guia-marketing-industrial` sin enlaces entrantes. Las 6 landings de ciudad y `/servicios/agente-ia-ventas/` no enlazaban ningún post.
- Se añadieron 36 enlaces contextuales: 7 en servicios y precios, 14 en landings, 15 entre posts. Mínimo actual: 2 enlaces entrantes contextuales por post.
- Regla nueva: cada landing de ciudad enlaza 2 posts dentro de sus FAQ o de su intro, y cada servicio enlaza su post de precio.

---

## 5. Checklist por nuevo contenido

- [ ] **Nuevo post:** 3+ enlaces internos a servicios/landings en el cuerpo; `related_services` en front matter
- [ ] **Nueva página de servicio:** Enlace a 2 servicios complementarios + 1-2 posts relacionados + landing ciudad
- [ ] **Nueva landing de ciudad:** Enlace a servicios relevantes + 2-3 posts con datos locales
