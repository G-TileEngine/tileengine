#!/usr/bin/env python3
"""ART1c2 reference: bakes the B r6b oak (b-r5/style_b5.py tree5) and fence (recipes.py fence) at 32 and 48 px with the
frozen Python in ../../step-art1a-bake-core/ref/styles-code, colourised by the r6b chain without the scene's far-depth
haze, plus two village oaks (seed 400; seed 417 at sc 0.92). Prints each sprite's RGBA pixel sha256, size, foot, scale
k and contact-shadow shapes (base px from the foot, x right, y down: DSK 2026-11-28 art1c-shadow-ydown S1), the
manifest hash for tiles [32] and [32, 48] (sha256 over RGBA bytes in RECIPES order crate, barrel, rock, lantern, oak,
bush, fence, then tile order), and the sha256 of all the stamp grids the recipes draw (LEAF, TUFT, BUSH at 32 and 48,
as JSON). Needs Python 3, numpy 2.x and Pillow.
Usage: PYTHONDONTWRITEBYTECODE=1 python3 ref-art1c2.py [png-dir]"""
import sys, os, json, hashlib, numpy as np
from PIL import Image
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.join(HERE, "..", "..", "step-art1a-bake-core", "ref", "styles-code", "b-r6b")]
import style_b6b
from style_b6b import S, b3, engine
import recipes, stamps as ST
out_dir = sys.argv[1] if len(sys.argv) > 1 else None
if out_dir: os.makedirs(out_dir, exist_ok=True)
KIND = dict(oak="tree", bush="bush", fence="fence", crate="crate", barrel="barrel", rock="rock", lantern="lantern")
def bake(name, T, file, **kw):
    b3.TIER = T
    kind = KIND[name]
    k = T / 32 * S["scale"].get(kind, 1.0)
    spr, shad = recipes.BUILD[kind](k, S, **kw)
    rgb, a = engine.colourise(S, spr)
    rgba = np.dstack([np.clip(rgb, 0, 255), np.clip(a * 255, 0, 255)]).astype(np.uint8)
    if out_dir: Image.fromarray(rgba, "RGBA").save(os.path.join(out_dir, f"{file}-{T}.png"))
    foot = [int(np.floor(spr.ax * spr.k + 0.5)), int(np.floor(spr.ay * spr.k + 0.5))]
    shadow = [[s[0], *[float(v) for v in s[1:]]] if s[0] == "e" else ["p", [[float(x), float(y)] for x, y in s[1]]] for s in shad]
    row = dict(name=file, tile=T, w=int(rgba.shape[1]), h=int(rgba.shape[0]), foot=foot, k=float(k), shadow=shadow, sha256=hashlib.sha256(rgba.tobytes()).hexdigest())
    return row, rgba.tobytes()
NEW = ("oak", "fence")
ORDER = ("crate", "barrel", "rock", "lantern") + ("oak", "bush", "fence")
rows, px = [], {}
for name in ORDER:
    for T in (32, 48):
        row, b = bake(name, T, name); px[(name, T)] = b
        if name in NEW: rows.append(row)
extra = []
for T in (32, 48):
    extra.append(bake("oak", T, "oak-400", seed=400)[0])
    extra.append(bake("oak", T, "oak-417", seed=417, sc=0.92)[0])
def manifest_hash(tiles):
    h = hashlib.sha256()
    for name in ORDER:
        for T in tiles: h.update(px[(name, T)])
    return h.hexdigest()
grids = {name: {str(t): getattr(ST, name)[t] for t in (32, 48)} for name in ("LEAF", "TUFT", "BUSH")}
print(json.dumps(dict(sprites=rows, extra=extra, hash32=manifest_hash((32,)), hash3248=manifest_hash((32, 48)), scale={n: S["scale"].get(KIND[n], 1.0) for n in NEW},
                      grids_sha256=hashlib.sha256(json.dumps(grids, separators=(",", ":")).encode()).hexdigest()), indent=1))
