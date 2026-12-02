#!/usr/bin/env python3
"""ART1d2 reference: bakes the three B r6b houses (red roof seed 1, slate seed 2, wood seed 3: recipes.py house, then the
r3 shingle variants, ridge, sills and flower boxes in b-r3/style_b3.py house3, the r3b finials and eave kicks in
b-r3b/style_b3b.py house3b, and the r6b chimney in b-r6b/style_b6b.py house6) at 32 and 48 px with the frozen Python in
../../step-art1a-bake-core/ref/styles-code, colourised by the r6b chain without the scene's far-depth haze, plus one extra
house per roof at another seed. Prints each sprite's RGBA pixel sha256, size, foot, scale k and contact-shadow shape (base
px from the foot, x right, y down: DSK 2026-11-28 art1c-shadow-ydown S1), the manifest hash for tiles [32] and [32, 48]
(sha256 over RGBA bytes in RECIPES order crate, barrel, rock, lantern, oak, bush, fence, house-red, house-slate,
house-wood, then tile order), the sha256 of the finial and eave-kick grids (as JSON) and of the chimney step grids.
Needs Python 3, numpy 2.x and Pillow.
Usage: PYTHONDONTWRITEBYTECODE=1 python3 ref-art1d2.py [png-dir]"""
import sys, os, json, hashlib, numpy as np
from PIL import Image
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.join(HERE, "..", "..", "step-art1a-bake-core", "ref", "styles-code", "b-r6b")]
import style_b6b
from style_b6b import S, b3, engine
import recipes, stamps as ST, stamps2 as ST2
out_dir = sys.argv[1] if len(sys.argv) > 1 else None
if out_dir: os.makedirs(out_dir, exist_ok=True)
KIND = dict(oak="tree", bush="bush", fence="fence", crate="crate", barrel="barrel", rock="rock", lantern="lantern")
HOUSES = {"house-red": ("roof_red", 1), "house-slate": ("roof_slate", 2), "house-wood": ("roof_wood", 3)}
def render(spr):
    rgb, a = engine.colourise(S, spr)
    return np.dstack([np.clip(rgb, 0, 255), np.clip(a * 255, 0, 255)]).astype(np.uint8)
def row_of(name, T, spr, shad, k, rgba):
    foot = [int(np.floor(spr.ax * spr.k + 0.5)), int(np.floor(spr.ay * spr.k + 0.5))]
    shadow = [[s[0], *[float(v) for v in s[1:]]] if s[0] == "e" else ["p", [[float(x), float(y)] for x, y in s[1]]] for s in shad]
    return dict(name=name, tile=T, w=int(rgba.shape[1]), h=int(rgba.shape[0]), foot=foot, k=float(k), shadow=shadow, sha256=hashlib.sha256(rgba.tobytes()).hexdigest())
def bake(name, T, file, **kw):
    b3.TIER = T
    kind = KIND[name]
    k = T / 32 * S["scale"].get(kind, 1.0)
    spr, shad = recipes.BUILD[kind](k, S, **kw)
    rgba = render(spr)
    return row_of(file, T, spr, shad, k, rgba), rgba.tobytes()
def house(name, T, file, roof, seed):
    b3.TIER = T
    k = T / 32 * S["scale"].get("house", 1.0)
    spr, shad = recipes.BUILD["house"](k, S, roof=roof, boxes=True, seed=seed)
    rgba = render(spr)
    if out_dir: Image.fromarray(rgba, "RGBA").save(os.path.join(out_dir, f"{file}-{T}.png"))
    return row_of(file, T, spr, shad, k, rgba), rgba.tobytes()
ORDER = ("crate", "barrel", "rock", "lantern", "oak", "bush", "fence")
rows, px = [], {}
for name in ORDER:
    for T in (32, 48):
        px[(name, T)] = bake(name, T, name)[1]
for name, (roof, seed) in HOUSES.items():
    for T in (32, 48):
        row, b = house(name, T, name, roof, seed); px[(name, T)] = b; rows.append(row)
extra = []
for name, (roof, seed) in HOUSES.items():
    for T in (32, 48):
        extra.append(house(name, T, f"{name}-seed9", roof, 9)[0])
def manifest_hash(tiles):
    h = hashlib.sha256()
    for name in ORDER + tuple(HOUSES):
        for T in tiles: h.update(px[(name, T)])
    return h.hexdigest()
def js(v): return hashlib.sha256(json.dumps(v, separators=(",", ":")).encode()).hexdigest()
grids = dict(FINIAL={str(t): ST2.FINIAL[t] for t in (32, 48)}, EAVE_KICK={str(t): ST2.EAVE_KICK[t] for t in (32, 48)})
chim = {}
for T in (32, 48):
    b3.TIER = T; St, above = style_b6b.chimney_grid(T); chim[str(T)] = dict(rows=St.tolist(), above=int(above))
print(json.dumps(dict(sprites=rows, extra=extra, hash32=manifest_hash((32,)), hash3248=manifest_hash((32, 48)),
                      grids_sha256=js(grids), chimney_sha256=js(chim)), indent=1))
