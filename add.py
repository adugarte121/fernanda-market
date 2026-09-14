#!/usr/bin/env python3
"""Carga productos a partir de las fotos que están en inbox/.

Forma recomendada: una carpeta por producto dentro de inbox/, con este nombre:

    inbox/Sillón gris - 150000/        ← "nombre - precio" (o "nombre - consultar")
        foto1.jpg, foto2.heic, ...     ← la primera (orden alfabético) es la portada
        video.mp4                      ← opcional: los videos también se suben
        nota.txt                       ← opcional: descripción corta

y después correr, sin nada más:

    python3 add.py

También sirve para un solo producto con las fotos sueltas en inbox/:

    python3 add.py "Sillón gris" 150000 "Tiene una marquita en el apoyabrazos"

Las fotos se achican a JPEG de máx. 1600px (usa `sips` de macOS) y el producto se
agrega al final de products.js. Las carpetas ya cargadas se borran de inbox/.
"""
import json, re, shutil, subprocess, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).parent
INBOX, PHOTOS, DATA = ROOT / "inbox", ROOT / "photos", ROOT / "products.js"
IMAGE_EXT = {".jpg", ".jpeg", ".png", ".heic", ".heif", ".webp"}
VIDEO_EXT = {".mp4", ".mov", ".webm"}
FOLDER_NAME = re.compile(r"^(.+)\s+-\s+((?:ARS|\$)?\s*\d[\d.,]*|consultar.*)\s*$", re.IGNORECASE)


def parse_price(text):
    # Pesos sin decimales: acepta "150000", "150.000", "$150.000", "ARS 150.000".
    # "consultar" (o "Consultar por precio") = sin precio.
    if text.strip().lower().startswith("consultar"):
        return None
    digits = re.sub(r"[^0-9]", "", text)
    if not digits:
        sys.exit(f"Precio inválido: {text!r}")
    return int(digits)


def images_in(folder):
    return sorted((p for p in folder.iterdir() if p.suffix.lower() in IMAGE_EXT | VIDEO_EXT),
                  key=lambda p: p.name.lower())


def add_product(name, price, images, note=""):
    plain = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
    slug = re.sub(r"[^a-z0-9]+", "-", plain.lower()).strip("-") or "producto"
    dest, n = PHOTOS / slug, 2
    while dest.exists():
        dest, n = PHOTOS / f"{slug}-{n}", n + 1
    dest.mkdir(parents=True)

    paths = []
    for i, img in enumerate(images, 1):
        out = dest / f"{i}.jpg"
        if img.suffix.lower() in VIDEO_EXT:  # los videos se copian tal cual
            out = dest / f"{i}{img.suffix.lower()}"
            shutil.move(img, out)
        elif shutil.which("sips"):
            subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "80",
                            "-Z", "1600", str(img), "--out", str(out)],
                           check=True, capture_output=True)
            img.unlink()
        else:  # si no es una Mac: deja el archivo original tal cual
            out = dest / f"{i}{img.suffix.lower()}"
            shutil.move(img, out)
        paths.append(out.relative_to(ROOT).as_posix())

    entry = {"name": name, "photos": paths}
    if price is not None:
        entry = {"name": name, "price": price, "photos": paths}
    if note:
        entry["note"] = note
    block = "  " + json.dumps(entry, ensure_ascii=False, indent=2).replace("\n", "\n  ") + ",\n"
    text = DATA.read_text()
    end = text.rstrip().rfind("];")
    DATA.write_text(text[:end] + block + text[end:])
    shown = f"ARS {price:,}".replace(",", ".") if price is not None else "consultar precio"
    print(f"✓ {name} — {shown} — {len(paths)} archivo(s)")


# Modo 1: un producto con fotos sueltas en inbox/
if len(sys.argv) >= 3:
    images = images_in(INBOX)
    if not images:
        sys.exit("No hay fotos sueltas en inbox/ — primero poné las fotos ahí.")
    add_product(sys.argv[1], parse_price(sys.argv[2]), images,
                sys.argv[3] if len(sys.argv) > 3 else "")
    sys.exit()

# Modo 2: una carpeta por producto, "nombre - precio"
folders = sorted(p for p in INBOX.iterdir() if p.is_dir())
if not folders:
    sys.exit(__doc__)

for folder in folders:
    m = FOLDER_NAME.match(folder.name)
    images = images_in(folder)
    if not m:
        print(f"✗ {folder.name}: el nombre de la carpeta tiene que ser \"nombre - precio\"")
    elif not images:
        print(f"✗ {folder.name}: no tiene fotos")
    else:
        note_file = folder / "nota.txt"
        note = note_file.read_text().strip() if note_file.exists() else ""
        add_product(m.group(1).strip(), parse_price(m.group(2)), images, note)
        shutil.rmtree(folder)
