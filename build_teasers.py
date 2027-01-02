#!/usr/bin/env python3
"""Used automatically by GitHub Actions in its disposable publishing directory."""
import argparse
import hashlib
import json
import re
from pathlib import Path
from PIL import Image, ImageOps

ORDER = ("png","PNG","webp","jpg","jpeg","gif","avif","svg","JPG","JPEG","WEBP","GIF","AVIF","SVG")
ALLOWED = {x.lower() for x in ORDER}
MAX_SIZE = (680, 510)

def priority(path):
    ext = path.suffix[1:]
    return (ORDER.index(ext) if ext in ORDER else len(ORDER), path.name)

def digest(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024*1024), b""):
            h.update(chunk)
    return h.hexdigest()[:16]

def build(root):
    folder = root / "teaser"
    folder.mkdir(exist_ok=True)
    dest = folder / "previews"
    dest.mkdir(exist_ok=True)
    groups = {}
    for file in folder.iterdir():
        if file.is_file() and re.fullmatch(r"[0-9]+", file.stem) and file.suffix[1:].lower() in ALLOWED and file.stat().st_size:
            groups.setdefault(file.stem, []).append(file)
    images = {}
    preview_count = original_bytes = preview_bytes = 0
    for id, files in sorted(groups.items(),key=lambda p:(int(p[0]),p[0])):
        source = min(files, key=priority)
        if len(files)>1:
            print(f"Duplicate {id}: using {source.name}")
        hash_ = digest(source)
        entry={"original":source.name,"hash":hash_}
        original_size=source.stat().st_size
        original_bytes+=original_size
        out=dest/f"{id}-{hash_}.webp"
        if source.suffix.lower()!=".svg":
            try:
                with Image.open(source) as img:
                    # Do not flatten animated GIF/WebP or alter the original asset.
                    if getattr(img,"is_animated",False):
                        raise ValueError("animated image; use original")
                    img=ImageOps.exif_transpose(img)
                    img.thumbnail(MAX_SIZE,Image.Resampling.LANCZOS)
                    if img.mode not in ("RGB","RGBA"):
                        img=img.convert("RGBA" if "transparency" in img.info or "A" in img.getbands() else "RGB")
                    img.save(out,"WEBP",quality=82,method=4)
                if out.stat().st_size<original_size:
                    entry["preview"]="previews/"+out.name
                    preview_count+=1
                    preview_bytes+=out.stat().st_size
                else:
                    out.unlink()
                    preview_bytes+=original_size
            except (OSError,ValueError,Image.DecompressionBombError) as e:
                out.unlink(missing_ok=True)
                print(f"Using original {source.name}: {e}")
                preview_bytes+=original_size
        else:
            preview_bytes+=original_size
        images[id]=entry
    index=folder/"atlas-index.json"
    index.write_text(json.dumps({"version":1,"images":images},ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(f"Indexed {len(images)} papers; {preview_count} smaller previews.")
    print(f"Original total {original_bytes:,} bytes -> card image total {preview_bytes:,} bytes.")
    return images

if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root",type=Path,required=True)
    args=parser.parse_args()
    build(args.root.resolve())
