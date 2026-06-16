# Guía de uso: tablas en el blog — Since Marketing Ecuador

Estilos CSS para tablas en artículos del blog, usando las variables del sitio, diseñadas para un ancho máximo de 860px (wrapper del post).

---

## Variables CSS utilizadas

```css
--color-principal: #16262e   /* Azul oscuro */
--color-secundario: #111313  /* Negro - gradiente header */
--color-accion: #b3953b      /* Dorado - acentos y bordes */
--color-gris1: #797b84       /* Gris medio */
--color-gris2: #c1c4ce       /* Gris claro */
--color-blanco: #fbfbfb
--radius: 24px
```

---

## Estructura básica

Siempre envuelve la tabla en `<div class="table-wrapper">` para scroll horizontal en móvil.

```html
<div class="table-wrapper">
  <table>
    <thead>
      <tr>
        <th>Columna 1</th>
        <th>Columna 2</th>
        <th>Columna 3</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Dato 1</td>
        <td>Dato 2</td>
        <td>Dato 3</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Variantes de tablas

### Tabla compacta (más filas, menos padding)

```html
<div class="table-wrapper">
  <table class="table-compact">
    <!-- contenido -->
  </table>
</div>
```

### Tabla con bordes (separación visual más clara)

```html
<div class="table-wrapper">
  <table class="table-bordered">
    <!-- contenido -->
  </table>
</div>
```

### Combinar variantes

```html
<table class="table-compact table-bordered">
```

---

## Clases de alineación

```html
<td class="text-center">Centrado</td>
<td class="text-right">$550</td>  <!-- ideal para números/precios en USD -->
```

---

## Badges (etiquetas de estado)

```html
<span class="badge badge--success">Activo</span>
<span class="badge badge--warning">En proceso</span>
<span class="badge badge--info">Nuevo</span>
<span class="badge badge--primary">Destacado</span>
```

---

## Caption (pie de tabla)

```html
<table>
  <caption>Precios actualizados junio 2026</caption>
  <thead>...</thead>
  <tbody>...</tbody>
</table>
```

---

## Ejemplos de uso para Since Marketing Ecuador

### Comparativa de servicios

```html
<div class="table-wrapper">
  <table>
    <thead>
      <tr>
        <th>Servicio</th>
        <th>Incluye</th>
        <th class="text-right">Desde (USD/mes)</th>
        <th class="text-center">Tiempo de resultados</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Redes sociales</td>
        <td>Gestión + contenido + reportes</td>
        <td class="text-right">$350</td>
        <td class="text-center"><span class="badge badge--success">30 días</span></td>
      </tr>
      <tr>
        <td>Google Ads</td>
        <td>Campaña + landing + seguimiento</td>
        <td class="text-right">$550</td>
        <td class="text-center"><span class="badge badge--success">7-14 días</span></td>
      </tr>
      <tr>
        <td>SEO</td>
        <td>Auditoría + contenido + links</td>
        <td class="text-right">$200</td>
        <td class="text-center"><span class="badge badge--warning">90 días</span></td>
      </tr>
    </tbody>
  </table>
</div>
```

### Comparativa de canales digitales

```html
<div class="table-wrapper">
  <table class="table-compact">
    <caption>Comparativa de canales para empresas en Ecuador</caption>
    <thead>
      <tr>
        <th>Canal</th>
        <th>Tipo de resultado</th>
        <th class="text-center">Velocidad</th>
        <th class="text-center">Costo relativo</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Google Ads</td>
        <td>Leads calificados inmediatos</td>
        <td class="text-center"><span class="badge badge--success">Rápido</span></td>
        <td class="text-center">Alto</td>
      </tr>
      <tr>
        <td>SEO</td>
        <td>Tráfico orgánico sostenido</td>
        <td class="text-center"><span class="badge badge--warning">Lento</span></td>
        <td class="text-center">Bajo</td>
      </tr>
      <tr>
        <td>Redes sociales</td>
        <td>Visibilidad + comunidad</td>
        <td class="text-center"><span class="badge badge--success">Medio</span></td>
        <td class="text-center">Medio</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Responsividad

Las tablas son completamente responsivas sin configuración adicional:

- **Desktop (>768px):** Tabla a ancho completo (max 860px), hover en filas
- **Tablet/Móvil (≤768px):** Scroll horizontal automático, min-width 600px

---

## Errores comunes

```html
<!-- MAL: sin wrapper = problemas en móvil -->
<table>...</table>

<!-- BIEN: siempre con wrapper -->
<div class="table-wrapper">
  <table>...</table>
</div>
```

---

## Ubicación del CSS

```text
_includes/css/pages.css
```

---

## Cuándo usar tablas en el blog

- Comparativas de servicios o precios
- Antes/Después con métricas (ej: tráfico antes vs después de SEO)
- Cronogramas de estrategia por meses
- Comparativa de canales digitales
- FAQ estructuradas (solo si hay muchas columnas; si no, usar listas)

No usar tablas para layouts de página ni listas simples.
