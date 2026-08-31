# _plans/ — Bitácora del proyecto

Esta carpeta es el historial documentado de auditorías, decisiones técnicas y trabajos de fondo sobre el sitio. **No es configuración de Claude Code** (eso vive en `.claude/`, que se mantiene enfocado solo en skills, agentes y referencias de maquetación/redacción) — es documentación de proyecto para cualquiera (humano o IA) que necesite entender *por qué* el sitio está como está.

## Convención

Cada entrada de trabajo relevante (auditoría, migración, decisión de arquitectura, incidente) se documenta en un archivo:

```
YYYY-MM-DD-tema-corto.md
```

Una entrada debe registrar, como mínimo:

- **Contexto** — qué la originó (pedido del usuario, informe externo, incidente detectado)
- **Hallazgos** — qué se encontró, con evidencia (verificación en vivo, no solo lo que dijo un reporte)
- **Acciones** — qué se cambió, en qué archivos, y por qué
- **Pendientes** — qué queda abierto y por qué no se resolvió en esa entrada

Los reportes crudos de herramientas externas (CSVs, exports de auditorías SEO, etc.) **no se conservan indefinidamente** una vez procesados — se extrae lo accionable a una entrada de bitácora legible y se descarta el archivo original. El valor está en la síntesis, no en la data cruda repetida.

## Índice de entradas

| Fecha | Entrada | Resumen |
| --- | --- | --- |
| 2026-08-31 | [2026-08-31-auditoria-seo-tecnico.md](2026-08-31-auditoria-seo-tecnico.md) | Auditoría técnica SEO (38 reportes del 8-ago verificados contra repo + Google Search Console en vivo) y corrección de bugs de plantilla, schema duplicado, imágenes rotas y documentación de skills desactualizada |
| 2026-08-31 | [2026-08-31-plan-optimizacion-onpage-ctr.md](2026-08-31-plan-optimizacion-onpage-ctr.md) | Plan de optimización on-page (sin ejecutar) para home, `/servicios/posicionamiento-web-seo/` y el post de "mejores agencias" — diagnóstico con datos de GSC a nivel de query, no solo de página |
