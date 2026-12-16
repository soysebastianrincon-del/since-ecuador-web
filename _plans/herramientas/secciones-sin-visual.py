#!/usr/bin/env python3
"""Auditoría de secciones sin visual y de rejillas de más de 3 columnas.

Escanea un sitio Jekyll ya construido (carpeta _site o equivalente) y marca:

  A) Tramos de texto largos sin ningún elemento visual (modo estático).
     Recorre <main> en orden de documento, cuenta palabras visibles y reinicia
     el contador cuando aparece un visual (VISUALES_TAG / VISUALES_CLASE).
     Los bloques FAQ (details/.faq) cuentan como un solo tramo con etiqueta "faq".

  B) Rejillas (grid o flex-wrap) con más de 3 columnas en escritorio
     (modo --grillas, con Playwright y Chrome real a 1440x900).

Uso (desde cualquier carpeta):
  uv run --with playwright --with beautifulsoup4 secciones-sin-visual.py \
      --sitio C:/tmp/since-ec-v6 --grillas --json salida.json > salida.md

  Solo texto (sin Playwright):
  uv run --with beautifulsoup4 secciones-sin-visual.py --sitio C:/tmp/since-ec-v6

Opciones:
  --sitio CARPETA     carpeta del build (obligatoria)
  --palabras N        umbral de palabras sin visual (por defecto 250)
  --sin-faq           no reporta los tramos con etiqueta faq
  --grillas           además del análisis estático, mide las rejillas con Chrome
  --solo-grillas      solo el modo de rejillas
  --rutas A B ...     limita a rutas que empiecen por esos prefijos (/servicios/ ...)
  --json ARCHIVO      guarda todos los hallazgos en JSON
  --md ARCHIVO        escribe el resumen Markdown en un archivo (si no, a stdout)
  --concurrencia N    páginas en paralelo en el modo de rejillas (por defecto 6)
  --columnas N        máximo de columnas permitido (por defecto 3)
"""
import argparse
import asyncio
import functools
import http.server
import json
import re
import socket
import sys
import threading
import time
from collections import defaultdict
from pathlib import Path

from bs4 import BeautifulSoup, Comment, NavigableString, Tag

sys.setrecursionlimit(20000)

# ---------------------------------------------------------------------------
# Constantes ajustables
# ---------------------------------------------------------------------------

# Etiquetas que cuentan como visual. El <svg> solo cuenta si tiene tamaño
# (ver SVG_TAMANO_MINIMO): los iconos pequeños no rompen un tramo de texto.
# Una tabla también corta la lectura de corrido (precios, comparativas).
VISUALES_TAG = {"img", "picture", "video", "iframe", "canvas", "table"}
# Contenedores que el navegador llena con un visual (el formulario de Kommo se vuelve un iframe al cargar).
VISUALES_ID = {"kommo-form-placeholder"}

# Componentes del tema que son un visual, por clase exacta (token de class).
# Para ampliar la lista basta con añadir el nombre aquí.
VISUALES_CLASE = {
    "mk",                  # pantalla / maqueta
    "grupo",               # piezas
    "escena",
    "pasos",
    "cif__placa",
    "dif",
    "cas__tarjeta--foto",
    "muro",
    "equipo",
    "logos",
    "mapa",
}

# <svg> cuenta como visual si su ancho y alto (atributos o viewBox) son >= este valor.
SVG_TAMANO_MINIMO = 48
# <img> con ancho o alto declarado menor que esto se ignora (avatares, iconos, pixeles).
IMG_TAMANO_MINIMO = 48

# Zonas que no cuentan como contenido (texto ni visuales).
IGNORAR_TAG = {"nav", "script", "style", "noscript", "template", "dialog", "footer", "head"}
IGNORAR_CLASE = {
    "cabecera", "pie", "cookie-banner", "cookie-content", "buscador", "buscador-panel",
    "whatsapp-floating-container", "whatsapp-float", "scroll-to-top", "saltar",
    "u-sr-only", "visually-hidden",
}

# Bloques FAQ: <details> o estas clases. Se cuentan como un tramo con etiqueta "faq".
FAQ_CLASE = {"faq", "faq-item", "faq__item"}
# <details> que no son FAQ (se cuentan como texto normal).
DETAILS_NO_FAQ = {"video-testimonio-transcripcion"}

# Tipo de página por la URL. Se evalúa en orden; gana la primera que coincida.
TIPOS_PAGINA = [
    ("home", r"^/$"),
    ("posts", r"^/blog/(?!page/|categoria/|tag/)[^/]+/$"),
    ("servicios", r"^/(servicios/.+|precios-[^/]+/)$"),
    ("sectores", r"^/(sectores/|marketing-digital-(para|clinicas|hoteles|restaurantes|inmobiliarias)[^/]*/)"),
    ("ciudades", r"^/(ciudades/|publicidad-digital-[^/]+/|agencia-marketing-digital-[^/]+/|marketing-digital-[^/]+/)"),
]
# Páginas técnicas que no son parte del diseño (se omiten).
PAGINAS_OMITIDAS = re.compile(
    r"^/(404|buscar|gracias|GTM_ANALYTICS_SETUP_GUIDE|REFACTORING_SUMMARY|QUICK_START)(/|\.html)?")

# Rejillas: palabras mínimas para considerar tarjeta de texto un hijo.
GRILLA_PALABRAS_TARJETA = 8
# Mínimo de hijos de texto en la primera fila para marcar la rejilla.
GRILLA_MIN_TARJETAS_TEXTO = 4
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
VIEWPORT = {"width": 1440, "height": 900}

RE_PALABRA = re.compile(r"\w", re.UNICODE)


# ---------------------------------------------------------------------------
# Utilidades de rutas y páginas
# ---------------------------------------------------------------------------

def url_de(raiz: Path, archivo: Path) -> str:
    rel = archivo.relative_to(raiz).as_posix()
    if rel.endswith("index.html"):
        rel = rel[: -len("index.html")]
    return "/" + rel


def tipo_de(url: str) -> str:
    for nombre, patron in TIPOS_PAGINA:
        if re.search(patron, url):
            return nombre
    return "otros"


def es_redireccion(html: str) -> bool:
    return bool(re.search(r'<meta[^>]+http-equiv=["\']?refresh', html[:6000], re.I))


def listar_paginas(raiz: Path, rutas):
    """Devuelve [(url, archivo)] de las páginas auditables."""
    salida = []
    for f in sorted(raiz.rglob("*.html")):
        url = url_de(raiz, f)
        if PAGINAS_OMITIDAS.match(url):
            continue
        if rutas and not any(url.startswith(r) for r in rutas):
            continue
        try:
            html = f.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        if es_redireccion(html) or "<main" not in html:
            continue
        salida.append((url, f))
    return salida


# ---------------------------------------------------------------------------
# A) Tramos de texto sin visual
# ---------------------------------------------------------------------------

def clases(el: Tag):
    c = el.get("class") or []
    return c if isinstance(c, list) else str(c).split()


def numero(valor):
    m = re.match(r"\s*([\d.]+)", str(valor or ""))
    return float(m.group(1)) if m else None


def svg_con_tamano(el: Tag) -> bool:
    w, h = numero(el.get("width")), numero(el.get("height"))
    if w is None or h is None:
        vb = (el.get("viewBox") or el.get("viewbox") or "").replace(",", " ").split()
        if len(vb) == 4:
            try:
                w = w if w is not None else float(vb[2])
                h = h if h is not None else float(vb[3])
            except ValueError:
                return False
    if w is None or h is None:
        return False
    return w >= SVG_TAMANO_MINIMO and h >= SVG_TAMANO_MINIMO


def es_visual(el: Tag) -> bool:
    nombre = el.name
    if nombre == "img":
        w, h = numero(el.get("width")), numero(el.get("height"))
        return not ((w is not None and w < IMG_TAMANO_MINIMO) or (h is not None and h < IMG_TAMANO_MINIMO))
    if nombre == "svg":
        return svg_con_tamano(el)
    if nombre in VISUALES_TAG:
        return True
    if el.get("id") in VISUALES_ID:
        return True
    return bool(VISUALES_CLASE.intersection(clases(el)))


def es_ignorado(el: Tag) -> bool:
    if el.name in IGNORAR_TAG:
        return True
    if el.has_attr("hidden"):
        return True
    # Las piezas decorativas (.grupo, .mk) llevan aria-hidden y aun así cuentan como visual.
    if el.get("aria-hidden") == "true" and not VISUALES_CLASE.intersection(clases(el)):
        return True
    if el.get("role") == "dialog":
        return True
    return bool(IGNORAR_CLASE.intersection(clases(el)))


def es_faq(el: Tag) -> bool:
    c = clases(el)
    if el.name == "details":
        return not DETAILS_NO_FAQ.intersection(c)
    return bool(FAQ_CLASE.intersection(c))


class Recorrido:
    def __init__(self, umbral):
        self.umbral = umbral
        self.hallazgos = []
        self.h2 = ""
        self.h2_faq = False    # bajo un H2 «Preguntas frecuentes…» escrito en el texto (posts en markdown)
        self.ids = []          # pila de ids de ancestros
        self.reiniciar()

    def reiniciar(self):
        self.palabras = 0
        self.tipo = "texto"    # texto | faq
        self.h2_inicio = None
        self.seccion = None
        self.h2s = []

    def cerrar_tramo(self, motivo):
        if self.palabras > self.umbral:
            self.hallazgos.append({
                "palabras": self.palabras,
                "h2": self.h2_inicio or ("(sin H2 previo; primero: %s)" % self.h2s[0] if self.h2s else "(sin H2 previo)"),
                "seccion": self.seccion or "",
                "etiqueta": self.tipo,
                "h2_abarcados": len(self.h2s),
                "termina_en": motivo,
            })
        self.reiniciar()

    def sumar(self, n, en_faq):
        tipo = "faq" if (en_faq or self.h2_faq) else "texto"
        if self.palabras and self.tipo != tipo:
            self.cerrar_tramo("cambio a " + tipo)
        if not self.palabras:
            self.tipo = tipo
            self.h2_inicio = self.h2
            self.seccion = self.ids[-1] if self.ids else ""
        self.palabras += n

    def visitar(self, el, en_faq=False):
        if isinstance(el, Comment) or not isinstance(el, (Tag, NavigableString)):
            return
        if isinstance(el, NavigableString):
            n = sum(1 for t in str(el).split() if RE_PALABRA.search(t))
            if n:
                self.sumar(n, en_faq)
            return
        if es_ignorado(el):
            return
        if es_visual(el):
            # Un visual dentro de un bloque FAQ no lo parte: el FAQ es un solo tramo.
            if not en_faq:
                self.cerrar_tramo("visual <%s%s>" % (el.name, "." + ".".join(clases(el)) if clases(el) else ""))
            return
        if el.name == "h2":
            self.h2 = " ".join(el.get_text(" ", strip=True).split())
            self.h2_faq = self.h2.lower().startswith("preguntas frecuentes")
            if self.palabras:
                self.h2s.append(self.h2)
        faq_aqui = en_faq or es_faq(el)
        id_ = el.get("id")
        if id_:
            self.ids.append(id_)
        for hijo in el.children:
            self.visitar(hijo, faq_aqui)
        if id_:
            self.ids.pop()


def analizar_texto(html: str, umbral: int):
    sopa = BeautifulSoup(html, "html.parser")
    main = sopa.find("main")
    if main is None:
        return []
    r = Recorrido(umbral)
    for hijo in main.children:
        r.visitar(hijo)
    r.cerrar_tramo("fin de <main>")
    return r.hallazgos


# ---------------------------------------------------------------------------
# B) Rejillas con más de N columnas (Playwright)
# ---------------------------------------------------------------------------

JS_GRILLAS = r"""
([maxCols, minPalabras, minTarjetas]) => {
  const main = document.querySelector('main');
  if (!main) return [];
  const palabras = t => (t.match(/\S+/g) || []).filter(w => /\w/.test(w)).length;
  const visible = el => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden';
  };
  const selector = el => {
    let s = el.tagName.toLowerCase();
    if (el.classList.length) s += '.' + Array.from(el.classList).join('.');
    return s;
  };
  const seccion = el => {
    const a = el.closest('section[id],[id]');
    return a ? a.id : '';
  };
  const salida = [];
  for (const el of main.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    const d = cs.display;
    const esGrid = d === 'grid' || d === 'inline-grid';
    const esFlexWrap = (d === 'flex' || d === 'inline-flex') && cs.flexWrap !== 'nowrap';
    if (!esGrid && !esFlexWrap) continue;
    if (!visible(el)) continue;
    const hijos = Array.from(el.children).filter(h => visible(h) && getComputedStyle(h).position !== 'absolute');
    if (hijos.length <= maxCols) continue;
    const cajas = hijos.map(h => ({h, r: h.getBoundingClientRect()}));
    const top = Math.min(...cajas.map(c => c.r.top));
    const fila = cajas.filter(c => c.r.top - top < 10);
    const lefts = [];
    for (const c of fila) {
      if (!lefts.some(l => Math.abs(l - c.r.left) < 4)) lefts.push(c.r.left);
    }
    const columnas = lefts.length;
    if (columnas <= maxCols) continue;
    const conTexto = fila.filter(c => palabras(c.h.innerText || '') > minPalabras).length;
    const lista = fila.map(c => palabras(c.h.innerText || ''));
    salida.push({
      selector: selector(el),
      modo: esGrid ? 'grid' : 'flex-wrap',
      columnas,
      hijos_primera_fila: fila.length,
      tarjetas_texto: conTexto,
      palabras_por_hijo: lista.slice(0, 8),
      seccion: seccion(el),
      texto: conTexto >= minTarjetas,
    });
  }
  return salida;
}
"""


def puerto_libre():
    s = socket.socket()
    s.bind(("127.0.0.1", 0))
    p = s.getsockname()[1]
    s.close()
    return p


def servir(raiz: Path):
    class Manejador(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    puerto = puerto_libre()
    mane = functools.partial(Manejador, directory=str(raiz))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", puerto), mane)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, puerto


async def medir_grillas(paginas, raiz, maxcols, concurrencia):
    from playwright.async_api import async_playwright
    srv, puerto = servir(raiz)
    resultado = {}
    errores = {}
    sem = asyncio.Semaphore(concurrencia)
    async with async_playwright() as pw:
        navegador = await pw.chromium.launch(executable_path=CHROME, headless=True)
        ctx = await navegador.new_context(viewport=VIEWPORT, reduced_motion="reduce")

        async def una(url):
            async with sem:
                pagina = await ctx.new_page()
                try:
                    await pagina.goto("http://127.0.0.1:%d%s" % (puerto, url), wait_until="load", timeout=30000)
                    await pagina.wait_for_timeout(250)
                    res = await pagina.evaluate(JS_GRILLAS, [maxcols, GRILLA_PALABRAS_TARJETA, GRILLA_MIN_TARJETAS_TEXTO])
                    resultado[url] = res
                except Exception as e:  # noqa: BLE001
                    errores[url] = str(e)[:160]
                finally:
                    await pagina.close()

        await asyncio.gather(*(una(u) for u, _ in paginas))
        await navegador.close()
    srv.shutdown()
    return resultado, errores


# ---------------------------------------------------------------------------
# Informe
# ---------------------------------------------------------------------------

def md_celda(t):
    return str(t).replace("|", "\\|").replace("\n", " ")


def informe(sitio, paginas, hallazgos_a, hallazgos_b, errores, args, segundos):
    tipos = ["home", "servicios", "posts", "ciudades", "sectores", "otros"]
    paginas_tipo = defaultdict(int)
    for url, _ in paginas:
        paginas_tipo[tipo_de(url)] += 1
    l = []
    l.append("# Auditoría visual: %s" % sitio)
    l.append("")
    l.append("- Páginas auditadas: %d (se omiten redirecciones, 404 y páginas técnicas)" % len(paginas))
    l.append("- Umbral de texto sin visual: %d palabras%s" % (args.palabras, " (faq excluidos)" if args.sin_faq else ""))
    if args.grillas or args.solo_grillas:
        l.append("- Rejillas: más de %d columnas a %dx%d, con %d o más tarjetas de texto en la primera fila (solo estas se cuentan como hallazgo; el resto va aparte)" % (
            args.columnas, VIEWPORT["width"], VIEWPORT["height"], GRILLA_MIN_TARJETAS_TEXTO))
    l.append("- Duración: %.0f s" % segundos)
    l.append("")
    l.append("## Totales por tipo de página")
    l.append("")
    l.append("| Tipo | Páginas | Páginas con tramo sin visual | Tramos | Tramos faq | Páginas con rejilla > %d | Rejillas |" % args.columnas)
    l.append("|---|---|---|---|---|---|---|")
    tot = defaultdict(int)
    for t in tipos:
        a = [h for h in hallazgos_a if h["tipo_pagina"] == t]
        b = [h for h in hallazgos_b if h["tipo_pagina"] == t and h["texto"]]
        fila = (paginas_tipo[t], len({h["url"] for h in a}), len(a), sum(1 for h in a if h["etiqueta"] == "faq"),
                len({h["url"] for h in b}), len(b))
        for i, v in enumerate(fila):
            tot[i] += v
        l.append("| %s | %d | %d | %d | %d | %d | %d |" % ((t,) + fila))
    l.append("| **total** | %d | %d | %d | %d | %d | %d |" % tuple(tot[i] for i in range(6)))
    l.append("")

    if not args.solo_grillas:
        l.append("## A) Tramos de texto sin visual (peor primero)")
        l.append("")
        if hallazgos_a:
            l.append("| # | Palabras | Etiqueta | Página | H2 anterior | Sección (id) | H2 abarcados | Termina en |")
            l.append("|---|---|---|---|---|---|---|---|")
            for i, h in enumerate(hallazgos_a, 1):
                l.append("| %d | %d | %s | %s | %s | %s | %d | %s |" % (
                    i, h["palabras"], h["etiqueta"], h["url"], md_celda(h["h2"]), h["seccion"] or "-",
                    h["h2_abarcados"], md_celda(h["termina_en"])))
        else:
            l.append("Sin hallazgos.")
        l.append("")

    if args.grillas or args.solo_grillas:
        l.append("## B) Rejillas con más de %d columnas (peor primero)" % args.columnas)
        l.append("")
        con_texto = [h for h in hallazgos_b if h["texto"]]
        sin_texto = [h for h in hallazgos_b if not h["texto"]]
        if con_texto:
            l.append("| # | Columnas | Selector | Modo | Tarjetas con texto | Página | Sección (id) |")
            l.append("|---|---|---|---|---|---|---|")
            for i, h in enumerate(con_texto, 1):
                l.append("| %d | %d | `%s` | %s | %d de %d | %s | %s |" % (
                    i, h["columnas"], md_celda(h["selector"]), h["modo"], h["tarjetas_texto"],
                    h["hijos_primera_fila"], h["url"], h["seccion"] or "-"))
        else:
            l.append("Sin hallazgos con tarjetas de texto.")
        l.append("")
        l.append("Rejillas de más de %d columnas sin tarjetas de texto (iconos, chips, logos): %d. Están en el JSON (`texto: false`)." % (
            args.columnas, len(sin_texto)))
        l.append("")
        if errores:
            l.append("Páginas que no cargaron en Chrome: %d" % len(errores))
            for u, e in list(errores.items())[:20]:
                l.append("- %s: %s" % (u, e))
            l.append("")

    # Peores páginas
    por_url = defaultdict(lambda: {"a": 0, "b": 0, "max_pal": 0, "max_col": 0})
    for h in hallazgos_a:
        p = por_url[h["url"]]
        p["a"] += 1
        p["max_pal"] = max(p["max_pal"], h["palabras"])
    for h in hallazgos_b:
        if not h["texto"]:
            continue
        p = por_url[h["url"]]
        p["b"] += 1
        p["max_col"] = max(p["max_col"], h["columnas"])
    l.append("## Páginas con más hallazgos")
    l.append("")
    if por_url:
        l.append("| Página | Tipo | Tramos sin visual | Palabras del peor | Rejillas > %d | Columnas de la peor |" % args.columnas)
        l.append("|---|---|---|---|---|---|")
        orden = sorted(por_url.items(), key=lambda kv: (-(kv[1]["a"] + kv[1]["b"]), -kv[1]["max_pal"]))
        for u, p in orden[:40]:
            l.append("| %s | %s | %d | %d | %d | %d |" % (u, tipo_de(u), p["a"], p["max_pal"], p["b"], p["max_col"]))
    else:
        l.append("Sin hallazgos.")
    l.append("")
    return "\n".join(l)


def principal():
    ap = argparse.ArgumentParser(description="Auditoría de secciones sin visual y rejillas anchas.")
    ap.add_argument("--sitio", required=True, help="carpeta del build estático")
    ap.add_argument("--palabras", type=int, default=250)
    ap.add_argument("--sin-faq", action="store_true")
    ap.add_argument("--grillas", action="store_true")
    ap.add_argument("--solo-grillas", action="store_true")
    ap.add_argument("--rutas", nargs="*", default=None)
    ap.add_argument("--json", default=None)
    ap.add_argument("--md", default=None)
    ap.add_argument("--concurrencia", type=int, default=6)
    ap.add_argument("--columnas", type=int, default=3)
    args = ap.parse_args()

    raiz = Path(args.sitio).resolve()
    if not raiz.is_dir():
        sys.exit("No existe la carpeta: %s" % raiz)
    inicio = time.time()
    paginas = listar_paginas(raiz, args.rutas)
    print("Páginas a revisar: %d" % len(paginas), file=sys.stderr)

    hallazgos_a = []
    if not args.solo_grillas:
        for url, f in paginas:
            html = f.read_text(encoding="utf-8", errors="replace")
            for h in analizar_texto(html, args.palabras):
                if args.sin_faq and h["etiqueta"] == "faq":
                    continue
                h.update(url=url, tipo_pagina=tipo_de(url))
                hallazgos_a.append(h)
        hallazgos_a.sort(key=lambda h: -h["palabras"])

    hallazgos_b, errores = [], {}
    if args.grillas or args.solo_grillas:
        res, errores = asyncio.run(medir_grillas(paginas, raiz, args.columnas, args.concurrencia))
        for url, lista in res.items():
            for h in lista:
                h.update(url=url, tipo_pagina=tipo_de(url))
                hallazgos_b.append(h)
        hallazgos_b.sort(key=lambda h: (-h["columnas"], -h["tarjetas_texto"]))

    md = informe(str(raiz), paginas, hallazgos_a, hallazgos_b, errores, args, time.time() - inicio)
    if args.md:
        Path(args.md).parent.mkdir(parents=True, exist_ok=True)
        Path(args.md).write_text(md, encoding="utf-8")
    else:
        sys.stdout.buffer.write((md + "\n").encode("utf-8"))
    if args.json:
        Path(args.json).parent.mkdir(parents=True, exist_ok=True)
        Path(args.json).write_text(json.dumps({
            "sitio": str(raiz), "palabras": args.palabras, "tramos_sin_visual": hallazgos_a,
            "rejillas": hallazgos_b, "errores_chrome": errores,
        }, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    principal()
