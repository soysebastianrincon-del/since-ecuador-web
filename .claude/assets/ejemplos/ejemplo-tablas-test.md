# Ejemplo de tablas en blog — Since Marketing Ecuador

Referencia visual de cómo usar las clases CSS de tablas en los posts.
Ver `.claude/docs/guia-tablas-blog.md` para la guía completa de implementación.

---

## Tabla estándar: comparativa de servicios

```html
<div class="table-wrapper">
  <table>
    <thead>
      <tr>
        <th>Servicio</th>
        <th>Incluye</th>
        <th class="text-right">Desde (USD/mes)</th>
        <th class="text-center">Resultado principal</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Redes sociales</td>
        <td>Gestión + contenido + reportes</td>
        <td class="text-right">$350</td>
        <td class="text-center"><span class="badge badge--success">Visibilidad</span></td>
      </tr>
      <tr>
        <td>Google Ads</td>
        <td>Campaña + landing + seguimiento</td>
        <td class="text-right">$550</td>
        <td class="text-center"><span class="badge badge--success">Leads</span></td>
      </tr>
      <tr>
        <td>SEO</td>
        <td>Auditoría + contenido + links</td>
        <td class="text-right">$200</td>
        <td class="text-center"><span class="badge badge--warning">Tráfico orgánico</span></td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Tabla compacta con bordes y caption

```html
<div class="table-wrapper">
  <table class="table-compact table-bordered">
    <caption>Canales digitales para empresas en Ecuador — 2026</caption>
    <thead>
      <tr>
        <th>Canal</th>
        <th>Tipo de resultado</th>
        <th class="text-center">Velocidad</th>
        <th class="text-right">Desde (USD/mes)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Google Ads</td>
        <td>Leads calificados inmediatos</td>
        <td class="text-center"><span class="badge badge--success">Rápido</span></td>
        <td class="text-right">$550</td>
      </tr>
      <tr>
        <td>SEO</td>
        <td>Tráfico orgánico sostenido</td>
        <td class="text-center"><span class="badge badge--warning">Lento</span></td>
        <td class="text-right">$200</td>
      </tr>
      <tr>
        <td>Redes sociales</td>
        <td>Comunidad y confianza</td>
        <td class="text-center"><span class="badge badge--warning">Lento</span></td>
        <td class="text-right">$350</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Clases disponibles

| Clase | Efecto |
| --- | --- |
| `table-compact` | Reduce padding para más filas |
| `table-bordered` | Añade bordes entre columnas |
| `text-center` | Centra el contenido de la celda |
| `text-right` | Alinea a la derecha (números/precios en USD) |
| `badge--success` | Etiqueta verde |
| `badge--warning` | Etiqueta amarilla |
| `badge--info` | Etiqueta azul claro |
| `badge--primary` | Etiqueta dorada (color de marca) |
