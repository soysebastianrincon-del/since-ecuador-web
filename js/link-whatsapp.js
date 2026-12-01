/*
 * Generador de link de WhatsApp (/generador-link-whatsapp/).
 * JS vanilla, todo en el navegador: el número y el mensaje no se envían a ningún servidor
 * ni se guardan. Depende de js/qrcode-generator.js (qrcode()).
 *
 * Medición: empuja al dataLayer { event: 'tool_use', tool_name, tool_action, tool_sector }.
 * Nunca incluye el número ni el texto del mensaje.
 * Los enlaces wa.me de esta herramienta llevan data-track-ignore para que canales.js
 * no los cuente como contacto con Since.
 */
(function () {
  'use strict';

  var raiz = document.querySelector('[data-lw]');
  if (!raiz) return;

  // Los mensajes por tipo de negocio viven en el HTML (data-lw-ejemplo) y de ahí se leen,
  // para que lo que ve el lector y lo que se carga en el formulario sea siempre lo mismo.
  var PLANTILLAS = { general: 'Hola, vi tu publicación y quiero más información. ¿Me puedes ayudar?' };
  Array.prototype.forEach.call(raiz.querySelectorAll('[data-lw-ejemplo]'), function (nodo) {
    PLANTILLAS[nodo.getAttribute('data-lw-ejemplo')] = nodo.textContent.trim();
  });

  var el = {
    pais: raiz.querySelector('[data-lw-pais]'),
    numero: raiz.querySelector('[data-lw-numero]'),
    plantilla: raiz.querySelector('[data-lw-plantilla]'),
    mensaje: raiz.querySelector('[data-lw-mensaje]'),
    textoBoton: raiz.querySelector('[data-lw-texto-boton]'),
    error: raiz.querySelector('[data-lw-error]'),
    salida: raiz.querySelector('[data-lw-salida]'),
    vacio: raiz.querySelector('[data-lw-vacio]'),
    enlace: raiz.querySelector('[data-lw-enlace]'),
    probar: raiz.querySelector('[data-lw-probar]'),
    qr: raiz.querySelector('[data-lw-qr]'),
    codigo: raiz.querySelector('[data-lw-codigo]'),
    estado: raiz.querySelector('[data-lw-estado]')
  };
  if (!el.pais || !el.numero || !el.mensaje || !el.salida) return;

  var generadoAntes = false;
  var temporizador = null;

  function medir(accion) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'tool_use',
      tool_name: 'generador_link_whatsapp',
      tool_action: accion,
      tool_sector: el.plantilla ? el.plantilla.value : 'general'
    });
  }

  function soloDigitos(valor) {
    return String(valor || '').replace(/\D+/g, '');
  }

  // Devuelve el número completo (código de país + número) o '' si no es válido.
  function numeroCompleto() {
    var codigo = soloDigitos(el.pais.value);
    var local = soloDigitos(el.numero.value);
    // Si la persona escribió también el código, no lo repetimos.
    if (local.indexOf(codigo) === 0 && local.length > codigo.length + 5) {
      local = local.slice(codigo.length);
    }
    // En Ecuador y otros países el 0 inicial es de marcación local y no va en wa.me.
    local = local.replace(/^0+/, '');
    if (local.length < 6 || local.length > 12) return '';
    return codigo + local;
  }

  function construirEnlace(numero) {
    var texto = el.mensaje.value.trim();
    return 'https://wa.me/' + numero + (texto ? '?text=' + encodeURIComponent(texto) : '');
  }

  function escapar(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function construirBoton(enlace) {
    var texto = (el.textoBoton && el.textoBoton.value.trim()) || 'Escríbenos por WhatsApp';
    return '<a href="' + escapar(enlace) + '" target="_blank" rel="noopener noreferrer" ' +
      'style="display:inline-block;background:#25d366;color:#fff;padding:12px 22px;border-radius:8px;' +
      'font-family:Arial,sans-serif;font-size:16px;font-weight:700;text-decoration:none">' +
      escapar(texto) + '</a>';
  }

  function dibujarQR(enlace) {
    if (!el.qr || typeof window.qrcode !== 'function') return false;
    var q = window.qrcode(0, 'M');
    q.addData(enlace);
    q.make();
    var n = q.getModuleCount();
    var modulo = 8;
    var margen = 2;
    var lado = (n + margen * 2) * modulo;
    el.qr.width = lado;
    el.qr.height = lado;
    var ctx = el.qr.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, lado, lado);
    ctx.fillStyle = '#000000';
    for (var f = 0; f < n; f++) {
      for (var c = 0; c < n; c++) {
        if (q.isDark(f, c)) ctx.fillRect((c + margen) * modulo, (f + margen) * modulo, modulo, modulo);
      }
    }
    return true;
  }

  function avisar(texto) {
    if (el.estado) el.estado.textContent = texto;
  }

  function actualizar() {
    var numero = numeroCompleto();
    if (!numero) {
      el.salida.hidden = true;
      if (el.vacio) el.vacio.hidden = false;
      if (el.error) {
        el.error.textContent = el.numero.value.trim()
          ? 'Revisa el número: escríbelo sin espacios, entre 6 y 12 dígitos, sin el código de país.'
          : '';
      }
      return;
    }
    if (el.error) el.error.textContent = '';
    var enlace = construirEnlace(numero);
    el.enlace.value = enlace;
    if (el.probar) el.probar.href = enlace;
    if (el.codigo) el.codigo.value = construirBoton(enlace);
    var qrOk;
    try { qrOk = dibujarQR(enlace); } catch (e) { qrOk = false; }
    if (el.qr) el.qr.parentNode.hidden = !qrOk;
    el.salida.hidden = false;
    if (el.vacio) el.vacio.hidden = true;
    if (!generadoAntes) {
      generadoAntes = true;
      medir('generar_link');
    }
  }

  function programar() {
    clearTimeout(temporizador);
    temporizador = setTimeout(actualizar, 250);
  }

  function copiar(campo, accion, mensajeOk) {
    var valor = campo.value;
    function listo() { avisar(mensajeOk); medir(accion); }
    function respaldo() {
      campo.focus();
      campo.select();
      try {
        if (document.execCommand('copy')) listo();
        else avisar('No se pudo copiar. Selecciona el texto y cópialo con Ctrl+C.');
      } catch (e) {
        avisar('No se pudo copiar. Selecciona el texto y cópialo con Ctrl+C.');
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(valor).then(listo, respaldo);
    } else {
      respaldo();
    }
  }

  // Selección de plantilla (el <select> de la herramienta y los botones de los ejemplos).
  function aplicarPlantilla(clave) {
    if (!PLANTILLAS[clave]) return;
    el.mensaje.value = PLANTILLAS[clave];
    if (el.plantilla) el.plantilla.value = clave;
    medir('usar_plantilla');
    actualizar();
  }

  el.pais.addEventListener('change', programar);
  el.numero.addEventListener('input', programar);
  el.mensaje.addEventListener('input', programar);
  if (el.textoBoton) el.textoBoton.addEventListener('input', programar);
  if (el.plantilla) {
    el.plantilla.addEventListener('change', function () { aplicarPlantilla(el.plantilla.value); });
  }

  raiz.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lw-accion], [data-lw-usar]');
    if (!b || !raiz.contains(b)) return;
    var accion = b.getAttribute('data-lw-accion');
    if (b.hasAttribute('data-lw-usar')) {
      aplicarPlantilla(b.getAttribute('data-lw-usar'));
      var destino = raiz.querySelector('[data-lw-numero]');
      if (destino) destino.focus();
      return;
    }
    if (accion === 'copiar-enlace') copiar(el.enlace, 'copiar_link', 'Link copiado.');
    else if (accion === 'copiar-codigo') copiar(el.codigo, 'copiar_boton', 'Código del botón copiado.');
    else if (accion === 'descargar-qr' && el.qr) {
      el.qr.toBlob(function (blob) {
        if (!blob) return;
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'qr-whatsapp.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        avisar('Código QR descargado.');
        medir('descargar_qr');
      }, 'image/png');
    } else if (accion === 'probar-enlace') {
      medir('probar_link');
    }
  });

  if (el.mensaje.value.trim() === '') el.mensaje.value = PLANTILLAS.general;
})();
