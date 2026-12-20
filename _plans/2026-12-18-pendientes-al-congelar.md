# Pendientes de Since Ecuador al congelar (18-dic-2026)

Juli congeló a Since el 18-dic-2026. Esto viene de la tarjeta de Trello «[CLAUDE] Confirmar que formulario y contacto de Since Ecuador siguen midiendo tras el cambio del 24-nov», archivada ese día.

## contact_click en /contacto/ sí mide
- 18-dic: prueba real desde celular en producción, en incógnito y con el aviso de cookies aceptado. GA4 tiempo real (propiedad 525233801) registró 2 contact_click (teléfono y correo). Esos 2 eventos son de prueba.
- El 0 de contact_click de la semana anterior no era falla: nadie llamó ni escribió por correo desde la web; quien contacta usa WhatsApp, que sí se mide. Código y contenedor GTM-KMQGBW4K revisados el 14-dic sin cambios.
- Ojo: un navegador con la elección «Solo esenciales» del aviso de cookies no envía analítica y el banner queda oculto. Es lo esperado, pero explica pruebas que no registran nada.
- /contacto/ no tiene formulario (WhatsApp, teléfono y correo), así que form_submit no aplica ahí. El formulario de recursos depende del Apps Script del equipo de Since (tarjeta #124).
- Pendiente: excluir de GA4 las visitas con el parámetro codex_qa (pruebas del 1-dic, campaña since_ec_phone_r3_20261201).
- Pendiente heredado: Since Ecuador no tenía dimensiones personalizadas button_location y contact_method en GA4 (14-nov).
