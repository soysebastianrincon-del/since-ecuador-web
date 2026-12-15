"""Similitud de texto entre una página de Ecuador y su par de Colombia (fase 2 del plan por país: meta < 0,30).

Mide Jaccard de 5-gramas de palabras sobre el texto del <main> (sin cabecera, pie ni scripts) de dos HTML construidos.
Uso:
  uv run -q --with beautifulsoup4 python _plans/herramientas/similitud.py C:/tmp/since-nuevo/ec C:/tmp/since-base/co /servicios/branding/ [/otra/ruta/ ...]
  Con --par /ruta-ec/=/ruta-co/ cuando la URL cambia entre países.
Sale con código 1 si alguna página pasa de 0,30.
"""
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup

META = 0.30


def texto(build: Path, ruta: str) -> list[str]:
    archivo = build / ruta.strip("/") / "index.html" if ruta != "/" else build / "index.html"
    if not archivo.exists():
        archivo = build / (ruta.strip("/") + ".html")
    sopa = BeautifulSoup(archivo.read_text(encoding="utf-8"), "html.parser")
    zona = sopa.find("main") or sopa.body
    for basura in zona.find_all(["script", "style", "noscript", "svg"]):
        basura.decompose()
    return re.findall(r"\w+", zona.get_text(" ").lower())


def tejas(palabras: list[str], n: int = 5) -> set[tuple[str, ...]]:
    return {tuple(palabras[i:i + n]) for i in range(len(palabras) - n + 1)}


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    pares = [a.split("=", 1)[1] for a in sys.argv[1:] if a.startswith("--par=")]
    ec, co, rutas = Path(args[0]), Path(args[1]), args[2:]
    mapa = [(r, r) for r in rutas] + [tuple(p.split("=", 1)) for p in pares]
    malo = False
    for r_ec, r_co in mapa:
        a, b = tejas(texto(ec, r_ec)), tejas(texto(co, r_co))
        j = len(a & b) / len(a | b) if a | b else 0.0
        marca = "OK" if j < META else "ALTA"
        malo |= j >= META
        print(f"{j:.3f} {marca}  {r_ec}  vs  {r_co}")
    return 1 if malo else 0


if __name__ == "__main__":
    sys.exit(main())
