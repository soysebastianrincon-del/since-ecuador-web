#!/usr/bin/env python3
"""Avisa a IndexNow (Bing, Yandex, etc.) de las URLs que cambiaron en un push.

Uso:
  python3 scripts/indexnow.py --host agenciasincemarketing.com --key <clave> \
      --before <sha> --after <sha> [--dry-run] [--no-wait]

Lógica:
  1. git diff --name-only before..after -> archivos cambiados.
  2. Cambios solo de css/js/img/pdf/etc. se ignoran (no cambian el contenido).
  3. Cambios en _layouts, _includes, _data o _config.yml afectan a todo el sitio:
     se envían todas las URLs del sitemap.
  4. Páginas, servicios y posts se traducen a su URL (permalink del front matter,
     o ruta por convención) y solo se envían si existen en el sitemap en vivo.
  5. Si algún archivo de contenido no se puede traducir a una URL, se envía todo
     el sitemap (más seguro que dejar una página sin avisar).
"""
import argparse
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request

ENDPOINT = "https://api.indexnow.org/indexnow"
IGNORE_PREFIXES = ("css/", "js/", "img/", "pdf/", "videos/", ".github/", "scripts/",
                   ".claude/", ".vscode/", ".kilo/", "plans/", "_plans/", ".well-known/")
IGNORE_EXT = (".css", ".js", ".json", ".avif", ".jpg", ".jpeg", ".png", ".webp", ".svg",
              ".gif", ".pdf", ".mp4", ".woff", ".woff2", ".ico", ".txt", ".gitignore")
SITEWIDE_PREFIXES = ("_layouts/", "_includes/", "_data/")
SITEWIDE_FILES = ("_config.yml", "Gemfile", "Gemfile.lock")
NON_INDEXABLE = ("404.html", "gracias.html", "buscar.html", "feed.xml", "servicios-feed.xml",
                 "sitemap.xml", "robots.txt", "humans.txt", "llms.txt")


def run(*cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "since-indexnow/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def sitemap_urls(host):
    xml = get(f"https://{host}/sitemap.xml")
    return sorted(set(re.findall(r"<loc>\s*(https://[^<\s]+)\s*</loc>", xml)))


def changed_files(before, after):
    if not before or set(before) == {"0"}:
        return None  # push inicial o rama nueva: no hay base
    try:
        out = run("git", "diff", "--name-only", "--diff-filter=AM", before, after)
    except subprocess.CalledProcessError:
        return None
    return [l for l in out.splitlines() if l.strip()]


def front_matter(path):
    try:
        text = open(path, encoding="utf-8").read()
    except OSError:
        return {}
    m = re.match(r"^---\s*\n(.*?)\n---", text, re.S)
    if not m:
        return {}
    fm = {}
    for line in m.group(1).splitlines():
        mm = re.match(r"^(permalink|canonical):\s*[\"']?([^\"'\s]+)[\"']?\s*$", line)
        if mm:
            fm[mm.group(1)] = mm.group(2)
    return fm


def to_url(path, host, urls):
    """Devuelve la URL de un archivo de contenido, o None si no se puede deducir."""
    base = path.rsplit("/", 1)[-1]
    if base in NON_INDEXABLE:
        return ""  # se ignora a propósito
    fm = front_matter(path)
    if fm.get("permalink"):
        p = fm["permalink"]
        cand = f"https://{host}{p if p.endswith('/') else p + '/'}"
        return cand if cand in urls else None
    stem = re.sub(r"\.(html|md|markdown)$", "", base)
    if path.startswith("_posts/"):
        slug = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", stem)
        hits = [u for u in urls if u.rstrip("/").endswith("/" + slug)]
        return hits[0] if len(hits) == 1 else None
    if path.startswith("_servicios/"):
        cand = f"https://{host}/servicios/{stem}/"
        return cand if cand in urls else None
    if "/" not in path:
        if stem == "index":
            cand = f"https://{host}/"
        else:
            cand = f"https://{host}/{stem}/"
        return cand if cand in urls else None
    # blog/index.html, blog/<categoria>/index.html, autor/..., etc.
    if stem == "index":
        cand = f"https://{host}/{path.rsplit('/', 1)[0]}/"
        return cand if cand in urls else None
    return None


def pick_urls(files, host, urls):
    if files is None:
        return urls, "sin base de comparación: se envía todo el sitemap"
    todo = []
    for f in files:
        if f.startswith(IGNORE_PREFIXES) or f.lower().endswith(IGNORE_EXT):
            continue  # estilos, scripts e imágenes no cambian el contenido indexable
        if f in SITEWIDE_FILES or f.startswith(SITEWIDE_PREFIXES):
            return urls, f"cambio global ({f}): se envía todo el sitemap"
        todo.append(f)
    found, unknown = set(), []
    for f in todo:
        u = to_url(f, host, set(urls))
        if u == "":
            continue
        if u is None:
            unknown.append(f)
        else:
            found.add(u)
    if unknown:
        return urls, f"no se pudo traducir {unknown[:5]}: se envía todo el sitemap"
    return sorted(found), "solo URLs de contenido cambiado"


def wait_for_deploy(host, minutes):
    """Espera a que el sitio responda; Cloudflare Pages tarda 1-3 min en publicar."""
    deadline = time.time() + minutes * 60
    while time.time() < deadline:
        try:
            get(f"https://{host}/sitemap.xml")
            return True
        except Exception:
            time.sleep(15)
    return False


def submit(host, key, urls):
    ok = True
    for i in range(0, len(urls), 9000):
        chunk = urls[i:i + 9000]
        body = json.dumps({"host": host, "key": key,
                           "keyLocation": f"https://{host}/{key}.txt",
                           "urlList": chunk}).encode()
        req = urllib.request.Request(ENDPOINT, data=body, method="POST", headers={
            "Content-Type": "application/json; charset=utf-8", "User-Agent": "since-indexnow/1.0"})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                print(f"IndexNow {r.status}: {len(chunk)} URLs enviadas")
        except urllib.error.HTTPError as e:
            print(f"IndexNow HTTP {e.code}: {e.read().decode()[:200]}")
            ok = False
    return ok


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--host", required=True)
    ap.add_argument("--key", required=True)
    ap.add_argument("--before", default="")
    ap.add_argument("--after", default="HEAD")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--no-wait", action="store_true")
    a = ap.parse_args()

    if not re.fullmatch(r"[0-9a-fA-F]{8,128}", a.key):
        sys.exit("clave IndexNow no válida")
    if not a.no_wait and not a.dry_run:
        time.sleep(120)  # margen para que el despliegue termine
        if not wait_for_deploy(a.host, 5):
            sys.exit("el sitio no responde; no se envía nada")
    # la clave pública debe estar publicada, si no Bing rechaza el envío
    if not a.dry_run:
        if get(f"https://{a.host}/{a.key}.txt").strip() != a.key:
            sys.exit("el archivo de clave publicado no coincide")
    urls = sitemap_urls(a.host)
    files = changed_files(a.before, a.after)
    chosen, why = pick_urls(files, a.host, urls)
    print(f"{why}. Archivos cambiados: {files if files is None else len(files)}. URLs: {len(chosen)}")
    for u in chosen:
        print(" -", u)
    if a.dry_run or not chosen:
        return
    sys.exit(0 if submit(a.host, a.key, chosen) else 1)


if __name__ == "__main__":
    main()
