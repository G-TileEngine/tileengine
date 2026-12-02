"""ART1d3 reference: bakes the B r5 knight (pose D, blue team), the B r3 boy and farmer (recipes.py unit plus the r3 face and the
r3 straw hat) at 32 and 48 px with the frozen Python in ../../step-art1a-bake-core/ref/styles-code (the b-r6b chain), colourised
by the r6b chain, plus the red-team knight. Prints each sprite's RGBA pixel sha256, size, foot, scale k and contact-shadow shape
(base px from the foot, x right, y down: DSK 2026-11-28 art1c-shadow-ydown S1), the manifest hash for tiles [32] and [32, 48]
(sha256 over RGBA bytes in RECIPES order crate, barrel, rock, lantern, oak, bush, fence, house-red, house-slate, house-wood,
knight, boy, farmer, then tile order) and the sha256 of the knight, face and hat grids (as JSON).
Needs Python 3, numpy 2.x and Pillow.
Usage: PYTHONDONTWRITEBYTECODE=1 python3 ref-art1d3.py [png-dir]"""
import sys, os, json, hashlib, numpy as np
from PIL import Image
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
SC = os.path.join(HERE, "..", "..", "step-art1a-bake-core", "ref", "styles-code")
sys.path[:0] = [os.path.join(SC, "b-r6b"), os.path.join(SC, "b-r5")]
import style_b6b
from style_b6b import S, b3, engine
import recipes, stamps as ST, stamps2 as ST2
out_dir = sys.argv[1] if len(sys.argv) > 1 else None
if out_dir: os.makedirs(out_dir, exist_ok=True)
KIND = dict(oak="tree", bush="bush", fence="fence", crate="crate", barrel="barrel", rock="rock", lantern="lantern", knight="knight", boy="boy", farmer="farmer")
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
        px[(name, T)] = house(name, T, name, roof, seed)[1]
def unit(name, T, file, **kw):
    row, b = bake(name, T, file, **kw)
    if out_dir: Image.fromarray(np.frombuffer(b, np.uint8).reshape(row["h"], row["w"], 4), "RGBA").save(os.path.join(out_dir, f"{file}-{T}.png"))
    return row, b
for name in ("knight", "boy", "farmer"):
    for T in (32, 48):
        row, b = unit(name, T, name, **(dict(team="blue") if name == "knight" else {})); px[(name, T)] = b; rows.append(row)
extra = [unit("knight", T, "knight-red", team="red")[0] for T in (32, 48)]
def manifest_hash(tiles):
    h = hashlib.sha256()
    for name in ORDER + tuple(HOUSES) + ("knight", "boy", "farmer"):
        for T in tiles: h.update(px[(name, T)])
    return h.hexdigest()
def js(v): return hashlib.sha256(json.dumps(v, separators=(",", ":")).encode()).hexdigest()
import knight5_grids as KG
grids = dict(KNIGHT={str(T): KG.GRIDS[("D", T)] for T in (32, 48)}, FACE_LEG={k: list(v) for k, v in ST.FACE_LEG.items()}, FACE={str(T): ST.FACE[T] for T in (32, 48)}, HAT={str(T): ST.HAT[T] for T in (32, 48)})
print(json.dumps(dict(sprites=rows, extra=extra, hash32=manifest_hash((32,)), hash3248=manifest_hash((32, 48)),
                      grids_sha256=js(grids)), indent=1))
