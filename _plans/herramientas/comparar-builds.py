"""Compara dos builds de Jekyll URL por URL antes de publicar un lote del rediseño.

Uso: uv run --with beautifulsoup4 python comparar-builds.py <build_antes> <build_despues> [--dominio x.com] [--json salida.json] [--solo ruta,ruta]

Por cada página HTML compara: title, description, robots, canonical, og:*, H1, JSON-LD normalizado,
enlaces internos (conjunto de toda la página), H2/H3, palabras del texto visible del <body>, GTM y data-location.
Un lote se publica solo si no hay pérdidas: ningún title, description, canonical, robots, H1 ni schema distinto
sin motivo, ningún enlace interno perdido y ninguna página con menos palabras.
"""
import json, re, sys, argparse
from pathlib import Path
from urllib.parse import urlparse
from bs4 import BeautifulSoup


def normal_url(href, dominio):
    if not href or href.startswith(("mailto:", "tel:", "javascript:", "#", "data:")):
        return None
    u = urlparse(href)
    if u.scheme and u.scheme not in ("http", "https"):
        return None
    if u.netloc and u.netloc.replace("www.", "") != dominio:
        return None
    ruta = u.path or "/"
    if ruta.endswith("index.html"):
        ruta = ruta[: -len("index.html")]
    if ruta.endswith(".html"):
        ruta = ruta[:-5] + "/"
    if not ruta.endswith("/") and "." not in ruta.rsplit("/", 1)[-1]:
        ruta += "/"
    return ruta


def jsonld(soup):
    out = []
    for s in soup.find_all("script", type="application/ld+json"):
        try:
            out.append(json.loads(s.string or ""))
        except Exception:
            out.append({"_invalido": (s.string or "")[:80]})
    return json.dumps(out, sort_keys=True, ensure_ascii=False)


def texto(el):
    return " ".join(el.get_text(" ").split())


def leer(archivo, dominio):
    html = archivo.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(html, "html.parser")

    def meta(**k):
        m = soup.find("meta", attrs=k)
        return " ".join(m.get("content", "").split()) if m else None

    canon = soup.find("link", rel="canonical")
    og = {m["property"]: " ".join(m.get("content", "").split()) for m in soup.find_all("meta", property=re.compile("^og:"))}
    links = set()
    for a in soup.find_all("a", href=True):
        n = normal_url(a["href"], dominio)
        if n:
            links.add(n)
    schema = jsonld(soup)
    cuerpo = soup.body or soup
    for t in cuerpo(["script", "style", "noscript", "svg", "template"]):
        t.decompose()
    return {
        "title": " ".join((soup.title.get_text() or "").split()) if soup.title else None,
        "description": meta(name="description"),
        "robots": meta(name="robots"),
        "canonical": canon.get("href") if canon else None,
        "og": og,
        "h1": [texto(h) for h in soup.find_all("h1")],
        "h2": [texto(h) for h in soup.find_all("h2")],
        "h3": [texto(h) for h in soup.find_all("h3")],
        "schema": schema,
        "links": links,
        "palabras": len(texto(cuerpo).split()),
        "gtm": "GTM-" in html,
        "locations": sorted(set(re.findall(r'data-location="([^"]+)"', html))),
    }


def paginas(raiz):
    raiz = Path(raiz)
    for f in sorted(raiz.rglob("*.html")):
        rel = "/" + f.relative_to(raiz).as_posix()
        if rel.startswith(("/assets/", "/pagefind/")):
            continue
        if 'http-equiv="refresh"' in f.read_text(encoding="utf-8", errors="replace")[:800]:
            continue
        yield (rel[:-10] if rel.endswith("index.html") else rel), f


BLOQUEAN = ("title", "description", "robots", "canonical", "h1", "schema", "gtm", "enlaces_perdidos", "palabras", "falta_en_despues")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("antes"); ap.add_argument("despues")
    ap.add_argument("--dominio", default="agenciamarketingecuador.com")
    ap.add_argument("--json"); ap.add_argument("--solo")
    a = ap.parse_args()
    A = dict(paginas(a.antes)); D = dict(paginas(a.despues))
    solo = set(a.solo.split(",")) if a.solo else None
    informe, fallos = {}, 0
    for url in sorted(set(A) | set(D)):
        if solo and url not in solo:
            continue
        if url not in D:
            informe[url] = {"falta_en_despues": True}; fallos += 1; continue
        if url not in A:
            informe[url] = {"nueva": True}; continue
        x, y = leer(A[url], a.dominio), leer(D[url], a.dominio)
        dif = {}
        for k in ("title", "description", "robots", "canonical", "h1", "gtm"):
            if x[k] != y[k]:
                dif[k] = {"antes": x[k], "despues": y[k]}
        if x["schema"] != y["schema"]:
            dif["schema"] = {"antes": x["schema"], "despues": y["schema"]}
        og = {k: [x["og"].get(k), y["og"].get(k)] for k in set(x["og"]) | set(y["og"]) if x["og"].get(k) != y["og"].get(k)}
        if og:
            dif["og"] = og
        if x["links"] - y["links"]:
            dif["enlaces_perdidos"] = sorted(x["links"] - y["links"])
        if y["links"] - x["links"]:
            dif["enlaces_nuevos"] = sorted(y["links"] - x["links"])
        if y["palabras"] < x["palabras"]:
            dif["palabras"] = {"antes": x["palabras"], "despues": y["palabras"]}
        if x["h2"] != y["h2"] or x["h3"] != y["h3"]:
            dif["subtitulos"] = {"h2": [x["h2"], y["h2"]], "h3": [x["h3"], y["h3"]]}
        if set(x["locations"]) - set(y["locations"]):
            dif["data_location_perdidos"] = sorted(set(x["locations"]) - set(y["locations"]))
        if dif:
            informe[url] = dif
            if any(k in dif for k in BLOQUEAN):
                fallos += 1
    if a.json:
        Path(a.json).write_text(json.dumps(informe, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Páginas: {len(set(A) | set(D))} · con diferencias: {len(informe)} · con pérdidas que bloquean: {fallos}")
    for url, d in informe.items():
        marca = "!" if any(k in d for k in BLOQUEAN) else " "
        print(f" {marca} {url}: {', '.join(d)}")
    sys.exit(1 if fallos else 0)


if __name__ == "__main__":
    main()
