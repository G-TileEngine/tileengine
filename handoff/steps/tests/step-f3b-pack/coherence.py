#!/usr/bin/env python3
"""F3b coherence gate (UX U6, CEO 5 Dec 10:02). Kit tooling, not product code.
Usage (repo root): python3 handoff/steps/tests/step-f3b-pack/coherence.py <out dir>
Writes <out>/coherence-crop-4x.png: a 4x nearest-neighbour render of the demo template's cols 0-5, rows 2-7 at 32 px (ground tiles as stored,
plus two grass columns so the second oak fits; the merchant and villager where the stage puts them), with the house, both oaks and the knight,
archer, cleric and wolf composited at their manifest anchors on grass cells, the house just below the units. Prints the drift table's measured columns (Markdown) for the HANDBACK.
The house is the reference look (CEO 5 Dec 10:02): its 5 off-palette outline and rim blends are the target, not drift.
Needs Pillow. Reads only repo files; prints no paths."""
import json, os, sys
from PIL import Image, ImageDraw
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
T, K = 32, 4
TPL = "data/templates/demo.tileproj"
man = json.load(open("tools/art-bake/pack-manifest.json"))
pal = json.load(open("tools/art-bake/palette.json"))
known = {c.lower() for ramp in pal["ramps"].values() for c in ramp} | {pal["outline"]["colour"].lower()} | {c.lower() for c in pal["outlineBy"].values()}
rows = {r["file"].split("/")[-1][:-7]: r for r in man["assets"]}
img = {n: Image.open(f"tools/art-bake/{r['file']}").convert("RGBA") for n, r in rows.items()}
project = json.load(open(f"{TPL}/project.json"))["project"]
mp = json.load(open(f"{TPL}/maps/map_01JDAM00000000000000000001.json"))
cols, tiles = mp["cols"], mp["layers"][0]["tiles"]
g = img["ground"]
def cell(n):
    return g.crop(((n % 16) * T, (n // 16) * T, (n % 16) * T + T, (n // 16) * T + T))
def frame0(name):
    r = rows[name]
    if "tile" in r:
        return img[name].crop((0, 0, r["tile"]["w"], r["tile"]["h"]))
    return img[name]
C0, R0, W, H = 0, 2, 8, 6
art = Image.new("RGBA", (W * T, H * T), (0, 0, 0, 255))
for r in range(H):
    for c in range(W):
        art.alpha_composite(cell(tiles[(R0 + r) * cols + C0 + c] if c < cols else 0), (c * T, r * T))
put = [("knight", 3, 3), ("archer", 4, 3), ("cleric", 5, 3), ("wolf", 3, 4), ("merchant", 4, 4), ("villager", 5, 4), ("oak-400", 1, 6), ("house-red", 3, 6), ("oak-417", 6, 6)]
for name, c, r in sorted(put, key=lambda p: p[2]):
    a = rows[name]["anchor"]
    art.alpha_composite(frame0(name), ((c - C0) * T + T // 2 - a["x"], (r - R0) * T + T - 2 - a["y"]))
big = art.resize((W * T * K, H * T * K), Image.NEAREST)
out = Image.new("RGBA", (big.width, big.height + 40), (255, 255, 255, 255))
out.alpha_composite(big, (0, 40))
ImageDraw.Draw(out).text((12, 12), "composite: oaks/house not placeable until F4b", fill=(0, 0, 0, 255))
out.convert("RGB").save(f"{OUT}/coherence-crop-4x.png")
def stats(im):
    px = [im.getpixel((x, y)) for y in range(im.size[1]) for x in range(im.size[0]) if im.getpixel((x, y))[3] == 255]
    cols_ = {"#%02x%02x%02x" % p[:3] for p in px}
    off = sorted(cols_ - known)
    w, h = im.size
    edge = [im.getpixel((x, y)) for y in range(h) for x in range(w) if im.getpixel((x, y))[3] == 255 and any(not (0 <= x + dx < w and 0 <= y + dy < h) or im.getpixel((x + dx, y + dy))[3] == 0 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))]
    dark = sum(1 for p in edge if sum(p[:3]) < 160) / max(1, len(edge))
    lum = lambda p: 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]
    tl = [lum(im.getpixel((x, y))) for y in range(h) for x in range(w) if im.getpixel((x, y))[3] == 255 and x + y < (w + h) / 2]
    br = [lum(im.getpixel((x, y))) for y in range(h) for x in range(w) if im.getpixel((x, y))[3] == 255 and x + y >= (w + h) / 2]
    light = (sum(tl) / max(1, len(tl))) - (sum(br) / max(1, len(br)))
    box = im.getbbox() or (0, 0, 0, 0)
    return {"off": off, "dark": dark, "light": light, "h": box[3] - box[1], "n": len(cols_)}
pieces = [("grass", 0), ("path", 2), ("pond", 49 + 46 * 8), ("stone", 425 + 46), ("rock", 472 + 46), ("bloom", 519)]
S = {n: stats(cell(i)) for n, i in pieces}
for n in ["oak-400", "oak-417", "house-red", "knight", "archer", "cleric", "villager", "merchant", "wolf"]:
    S[n] = stats(frame0(n))
house = S["house-red"]
hb = set(house["off"])
def dist(s, tile):
    blends = len(set(s["off"]) & hb)
    d = (0 if tile else abs(s["dark"] - house["dark"]) * 4) + (0 if (s["light"] > 0) == (house["light"] > 0) else 1) + (0 if tile or s["off"] or not hb else 1)
    return blends, round(d, 2), "near" if d < 1 else "mid" if d < 2 else "far"
print("| piece | off-palette colours | shares house rim blends | dark outline share of edge px | light (top-left minus bottom-right) | height px | distance from house |")
print("|---|---|---|---|---|---|---|")
for n, s in S.items():
    tile = n in dict(pieces)
    b, d, word = dist(s, tile)
    ref = "reference (target look)" if n == "house-red" else f"{word} ({d})"
    print(f"| {n} | {len(s['off'])} | {b}/{len(hb)} | {'n/a (tile)' if tile else f'{s[chr(100) + chr(97) + chr(114) + chr(107)]:.2f}'} | {s['light']:+.1f} | {s['h']} | {ref} |")
print(f"house off-palette blends (target look): {' '.join(house['off'])}")
