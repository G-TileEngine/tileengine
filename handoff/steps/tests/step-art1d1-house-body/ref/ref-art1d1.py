"""ART1d1 reference: bakes the three B r3 house bodies (red roof seed 1, slate seed 2, wood seed 3: recipes.py house with every
chimney line removed, then b-r3/style_b3.py house3: shingle variants, ridge, sills and window boxes) at 32 and 48 px with the
frozen Python in ../../step-art1a-bake-core/ref/styles-code, colourised by the r6b chain, plus one extra body per roof at seed 9.
Prints each sprite's RGBA pixel sha256, size, foot, scale k and contact-shadow shape (base px from the foot, x right, y down:
DSK 2026-11-28 art1c-shadow-ydown S1), and the sha256 of every stamp grid the body draws (as JSON).
Needs Python 3, numpy 2.x and Pillow.
Usage: PYTHONDONTWRITEBYTECODE=1 python3 ref-art1d1.py [png-dir]"""
import sys, os, json, hashlib, numpy as np
from PIL import Image
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.join(HERE, "..", "..", "step-art1a-bake-core", "ref", "styles-code", "b-r6b")]
from style_b6b import S, b3, engine
import recipes, stamps as ST
out_dir = sys.argv[1] if len(sys.argv) > 1 else None
if out_dir: os.makedirs(out_dir, exist_ok=True)
HOUSES = {"house-red": ("roof_red", 1), "house-slate": ("roof_slate", 2), "house-wood": ("roof_wood", 3)}
def render(spr):
    rgb, a = engine.colourise(S, spr)
    return np.dstack([np.clip(rgb, 0, 255), np.clip(a * 255, 0, 255)]).astype(np.uint8)
def row_of(name, T, spr, shad, k, rgba):
    foot = [int(np.floor(spr.ax * spr.k + 0.5)), int(np.floor(spr.ay * spr.k + 0.5))]
    shadow = [[s[0], *[float(v) for v in s[1:]]] if s[0] == "e" else ["p", [[float(x), float(y)] for x, y in s[1]]] for s in shad]
    return dict(name=name, tile=T, w=int(rgba.shape[1]), h=int(rgba.shape[0]), foot=foot, k=float(k), shadow=shadow, sha256=hashlib.sha256(rgba.tobytes()).hexdigest())
def house(name, T, file, roof, seed):
    b3.TIER = T
    k = T / 32 * S["scale"].get("house", 1.0)
    spr, shad = b3.house3(k, S, roof=roof, boxes=True, seed=seed)
    rgba = render(spr)
    if out_dir: Image.fromarray(rgba, "RGBA").save(os.path.join(out_dir, f"{file}-{T}.png"))
    return row_of(file, T, spr, shad, k, rgba), rgba.tobytes()
rows = [house(name, T, name, roof, seed)[0] for name, (roof, seed) in HOUSES.items() for T in (32, 48)]
extra = [house(name, T, f"{name}-seed9", roof, 9)[0] for name, (roof, seed) in HOUSES.items() for T in (32, 48)]
def js(v): return hashlib.sha256(json.dumps(v, separators=(",", ":")).encode()).hexdigest()
grids = dict(SHINGLE={f"{t}-{kind}": ST.SHINGLE[(t, kind)] for t in (32, 48) for kind in ("tile", "slate")},
             RIDGE={str(t): ST.RIDGE[t] for t in (32, 48)}, SILL={str(t): ST.SILL[t] for t in (32, 48)}, BOX={str(t): ST.BOX[t] for t in (32, 48)},
             BOX_LEG={k: list(v) for k, v in ST.BOX_LEG.items()})
print(json.dumps(dict(sprites=rows, extra=extra, grids_sha256=js(grids)), indent=1))
