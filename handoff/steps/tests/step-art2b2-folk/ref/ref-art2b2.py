"""ART2b2 reference (EA kit r2, 2026-12-03): the body + garment recipe in plain Python, the exact spec of tools/art-bake/body.ts and
recipes/folk.ts. A skin mannequin on b-r5b skeleton5's bone lengths (THIGH, SHIN 6.9; UPPER 6.8, FORE 6.6; HIP_W 4.4, SH_W 10.2,
ANKLE_Y 3.2; model px at 48-px tiles, y up, z toward the viewer), garments as rows hung on its joints, drawn per view (front, back,
side facing right) at SCALE 0.8 into a 36 x 48 cell with the foot at (18, 46). Parts paint in draw order (back cloth, body, under,
outer, hat, held; arm parts +2.5; the far side in the side view first; back-only rows behind except in the back view). Each part
shades from its own mask (light where its own mask ends up or left, dark where it ends right (2 px) or down), takes its darkest
step (the line) where it borders an earlier part of another row, and a cast row darkens the pixel under it one step; empty pixels
next to a part take that part's darkest step (the outline). Eyes or a visor slit are marks in step 0. Ramp "name:n" shades with
steps n-2, n-1, n. Usage: python3 ref-art2b2.py <png-out-dir>; prints the pins as JSON."""
import hashlib, json, math, os, sys
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, "..", "..", "..", "..", ".."))
PAL = json.load(open(os.path.join(ROOT, "tools", "art-bake", "palette.json")))["ramps"]
THIGH, SHIN, UPPER, FORE, HIP_W, SH_W, ANKLE_Y = 6.9, 6.9, 6.8, 6.6, 4.4, 10.2, 3.2
SCALE, CW, CH, FX, FY = 0.8, 36, 48, 18, 46
VIEWS = ["front", "back", "side"]
ORDER = {"back": 0, "body": 1, "under": 2, "outer": 3, "hat": 4, "held": 5}

def bone(a, dx, dz, ln): return (a[0] + dx, a[1] - math.sqrt(ln * ln - dx * dx - dz * dz), a[2] + dz)
def joints(w):
    j = {"head": (0, 45.6, 0.6)}
    for s, d in (("L", -1), ("R", 1)):
        hip = (d * HIP_W * w, 16.5, 0); knee = bone(hip, d * 0.1, math.sqrt(THIGH * THIGH - 0.01 - 6.65 * 6.65), THIGH)
        ankle = bone(knee, d * 0.1, -knee[2], SHIN); sh = (d * SH_W * w, 33, -0.4); elbow = bone(sh, d * 0.6, 0.1, UPPER)
        j.update({"hip" + s: hip, "knee" + s: knee, "ankle" + s: ankle, "toe" + s: (ankle[0], 1.2, 2.6), "sh" + s: sh, "elbow" + s: elbow, "hand" + s: bone(elbow, d * 0.3, 1.1, FORE)})
    return j
def G(name, layer, ramp, shape, face=None, cast=False, hole=None): return dict(name=name, layer=layer, ramp=ramp, shape=shape, face=face, cast=cast, hole=hole)
def tube(name, layer, ramp, a, b, ra, rb, t0=0, t1=1): return G(name, layer, ramp, ("tube", a, b, ra, rb, t0, t1))
def ell(at, dx, dy, rx, ry, rz=None, dz=0): return ("ell", at, dx, dy, rx, ry, rx if rz is None else rz, dz)
def mannequin(u):
    sh = SH_W * u["w"]; w = u["w"]; sk = u["skin"]
    torso = [(35.4, sh - 4.2, 3.2), (33.4, sh - 1.6, 4.2), (26, 6 * w, 4.4), (21.5, 5.3 * w, 4), (17.5, 6.3 * w, 4.2), (15, 5 * w, 3.4)]
    return [tube("thigh", "body", sk, "hip*", "knee*", 2.9 * w, 2.3), tube("shin", "body", sk, "knee*", "ankle*", 2.3, 1.7),
            tube("foot", "body", sk, "ankle*", "toe*", 1.7, 1.5), G("torso", "body", sk, ("slab", torso, 0, 0)),
            G("neck", "body", sk, ("line", (0, 33.4, -0.4), (0, 39.2, -0.2), 2.1)), G("head", "body", sk, ell("head", 0, 0, 5.2, 5.6, 5)),
            tube("upper", "body", sk, "sh*", "elbow*", 2.1, 1.8), tube("fore", "body", sk, "elbow*", "hand*", 1.8, 1.5),
            G("hand", "body", sk, ell("hand*", 0, -1, 1.7, 1.9))]
def legs(r, layer, pad, t1=1): return [tube("thighs", layer, r, "hip*", "knee*", 3.2 + pad, 2.6 + pad), tube("shins", layer, r, "knee*", "ankle*", 2.6 + pad, 2 + pad, 0, t1)]
def sleeves(r, layer, pad, t1=1): return [tube("uppers", layer, r, "sh*", "elbow*", 2.4 + pad, 2.1 + pad), tube("fores", layer, r, "elbow*", "hand*", 2.1 + pad, 1.8 + pad, 0, t1)]
def boots(r): return tube("boots", "under", r, "ankle*", "toe*", 2, 1.8)
def shirt(name, r, layer, w, hem, wide): return G(name, layer, r, ("slab", [(35.8, SH_W * w - 3.8, 3.6), (33.6, SH_W * w - 1.2, 4.6), (26, 6.4 * w, 4.8), (hem, wide, 4.8)], 0, 0))
def hair(r): return [G("hair", "hat", r, ell("head", 0, 3.2, 5.6, 3.6, 5.4, -0.8), cast=True), G("hairback", "hat", r, ell("head", 0, 0.2, 5.6, 5.6, 4.4, -1.6), face="back")]
SKIN = "skin:4"
FOLK = [
 dict(name="knight", w=1, skin=SKIN, visor=True, rows=legs("steel:5", "under", 0) + [boots("steel:5")] + sleeves("steel:5", "under", 0) + [
   shirt("breastplate", "steel:5", "outer", 1, 15, 6), G("gauntlets", "outer", "steel:5", ell("hand*", 0, -0.8, 2.1, 2.3)),
   G("gorget", "outer", "steel:5", ell("head", 0, -8, 4.4, 2.6, 4), cast=True),
   G("belt", "outer", "gold:3", ("slab", [(23.4, 6.1, 4.6), (21.8, 6.2, 4.6)], 0, 0)),
   G("tabard", "outer", "team_blue:4", ("slab", [(21.8, 6.2, 1.2), (11.8, 6.8, 1.2)], 0, 4.8, 2.1)),
   G("pauldrons", "outer", "steel:5", ell("sh*", 0.4, 1, 4.2, 3.2, 3.6), cast=True),
   G("helm", "hat", "steel:5", ell("head", 0, 0.4, 5.8, 6.2, 5.8), cast=True)]),
 dict(name="archer", w=0.9, skin=SKIN, visor=False, rows=[G("quiver", "back", "leather:3", ("line", (6, 39, -5), (-3, 22, -5), 2.2), face="back")] +
   legs("pants:3", "under", 0) + [boots("leather:3")] + sleeves("shirt_green:4", "under", 0) + [
   shirt("jerkin", "leather:3", "outer", 0.9, 14.5, 6.6), G("belt", "outer", "pants:3", ("slab", [(23.2, 5.8, 4.8), (21.8, 5.9, 4.8)], 0, 0)),
   tube("bracers", "outer", "leather:3", "elbow*", "hand*", 2.3, 2.1, 0.35, 0.85),
   G("hood", "hat", "shirt_green:4", ell("head", 0, 0.8, 6.4, 6.6, 6.2), cast=True, hole=(-1.4, 3.8, 3.6, 2.6)),
   G("hoodtip", "hat", "shirt_green:4", ("line", (0, 50.5, -1), (0, 53.8, -4.2), 1.2))]),
 dict(name="cleric", w=0.88, skin=SKIN, visor=False, rows=[boots("leather:3"),
   G("robe", "outer", "wall:5", ("slab", [(35.8, 5.8, 3.8), (33.6, 7.6, 4.6), (24, 7.6, 5.4), (1.6, 14.5, 8.4)], 0, 0)),
   tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82), G("collar", "outer", "wall:5", ell("head", 0, -8.4, 4.6, 2.2, 4), cast=True)] + hair("hair:3")),
 dict(name="villager", w=0.82, skin=SKIN, visor=False, rows=legs("pants:3", "under", -0.2, 0.55) + [
   tube("cuffs", "under", "pants:3", "knee*", "ankle*", 2.6, 2.5, 0.45, 0.58), boots("hair:3"), shirt("shirt", "shirt_green:4", "under", 0.82, 15, 6.2),
   tube("sleeves", "under", "shirt_green:4", "sh*", "elbow*", 2.5, 2.2, 0, 0.55)] + hair("hair:3")),
 dict(name="merchant", w=0.95, skin=SKIN, visor=False, rows=legs("pants:3", "under", 0) + [boots("pants:3"),
   G("apron", "under", "straw:4", ("slab", [(27, 3.4, 0.8), (10.4, 3.8, 0.8)], 0, 4.6), face="front"),
   G("coat", "outer", "shirt_red:4", ("slab", [(35.8, 5.9, 3.8), (33.6, 8.6, 4.8), (26, 6.6, 5), (9.4, 8.2, 5.6)], 2.6, 0))] +
   sleeves("shirt_red:4", "outer", 0.2) + [G("brim", "hat", "straw:4", ell("head", 0, 3.4, 14, 1.6, 13), cast=True),
   G("crown", "hat", "straw:4", ell("head", 0, 5.6, 5, 3.4, 5))]),
]
def sxv(p, view): return p[0] if view == "front" else (-p[0] if view == "back" else p[2])
def capsule(a, b, ra, rb):
    dx = b[0] - a[0]; dy = b[1] - a[1]; ln = max(dx * dx + dy * dy, 1e-9)
    def f(x, y):
        t = min(max(((x - a[0]) * dx + (y - a[1]) * dy) / ln, 0), 1); ex = x - a[0] - t * dx; ey = y - a[1] - t * dy
        return math.sqrt(ex * ex + ey * ey) <= ra + (rb - ra) * t
    return f
def lerp(a, b, t): return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))
def slab(lv, gap, oz, view, notch=0):
    gap = gap if view == "front" else 0; oz = oz if view == "side" else 0
    def f(x, y):
        for i in range(len(lv) - 1):
            a, b = lv[i], lv[i + 1]
            if y > a[0] or y < b[0]: continue
            t = (a[0] - y) / max(a[0] - b[0], 1e-9)
            half = a[2] + (b[2] - a[2]) * t if view == "side" else a[1] + (b[1] - a[1]) * t
            slit = notch if view == "front" and notch and y < b[0] + 1.3 else gap
            return abs(x - oz) <= half and abs(x) >= slit
        return False
    return f
def parts(u, g, view):
    j = joints(u["w"]); name, _, top = g["ramp"].partition(":"); steps = PAL.get(name); n = int(top) if top.isdigit() else -1
    if steps is None or n < 2 or n > len(steps) - 1: raise ValueError(f'art-bake: garment "{g["name"]}" has ramp "{g["ramp"]}"')
    hi = n
    base = ORDER[g["layer"]] if g["face"] != "back" else (ORDER[g["layer"]] + 3.5 if view == "back" else -1)
    s = g["shape"]; out = []
    def add(side, key, f): out.append(dict(group=g["name"] + side, mat=name, hi=hi, key=key, cast=g["cast"], f=f))
    if s[0] == "slab": add("", base, slab(s[1], s[2], s[3], view, s[4] if len(s) > 4 else 0)); return out
    if s[0] == "line": add("", base, capsule((sxv(s[1], view), s[1][1]), (sxv(s[2], view), s[2][1]), s[3], s[3])); return out
    anchor = s[1]
    for side in (["L", "R"] if anchor.endswith("*") else [""]):
        key = base + (-10 if view == "side" and side == "L" else 0) + (2.5 if anchor.startswith(("sh", "elbow", "hand")) else 0)
        if s[0] == "tube":
            a0 = j[s[1].replace("*", side)]; b0 = j[s[2].replace("*", side)]; a = lerp(a0, b0, s[5]); b = lerp(a0, b0, s[6])
            add(side, key, capsule((sxv(a, view), a[1]), (sxv(b, view), b[1]), s[3], s[4])); continue
        _, at, dx, dy, rx, ry, rz, dz = s; c = j[at.replace("*", side)]
        cx = sxv((c[0] + (-dx if side == "L" else dx), c[1], c[2] + dz), view); rxx = rz if view == "side" else rx
        hole = None if view == "back" else g["hole"]
        def f(x, y, cx=cx, c=c, rxx=rxx, dy=dy, ry=ry, hole=hole):
            nx = (x - cx) / rxx; ny = (y - c[1] - dy) / ry
            if nx * nx + ny * ny > 1: return False
            if hole is None: return True
            hx = (x - cx - (hole[3] if view == "side" else 0)) / hole[1]; hy = (y - c[1] - hole[0]) / hole[2]
            return hx * hx + hy * hy > 1
        add(side, key, f)
    return out
def view_px(u, view):
    gs = [g for g in mannequin(u) + u["rows"] if not (g["face"] == "front" and view == "back")]
    lst = [p for g in gs for p in parts(u, g, view)]
    ps = [p for _, p in sorted(enumerate(lst), key=lambda e: (e[1]["key"], e[0]))]
    M = [[[p["f"]((x + 0.5 - FX) / SCALE, (FY - y - 0.5) / SCALE) for x in range(CW)] for y in range(CH)] for p in ps]
    ID = [[max([n for n in range(len(ps)) if M[n][y][x]], default=-1) for x in range(CW)] for y in range(CH)]
    inm = lambda n, x, y: 0 <= x < CW and 0 <= y < CH and M[n][y][x]
    ida = lambda x, y: ID[y][x] if 0 <= x < CW and 0 <= y < CH else -1
    mat = [[None] * CW for _ in range(CH)]; st = [[0] * CW for _ in range(CH)]
    for y in range(CH):
        for x in range(CW):
            n = ID[y][x]; near = [ida(x + 1, y), ida(x - 1, y), ida(x, y + 1), ida(x, y - 1)]
            if n < 0:
                hit = [q for q in near if q >= 0]; mat[y][x] = ps[hit[0]]["mat"] if hit else None; continue
            p = ps[n]; mat[y][x] = p["mat"]
            dark = not inm(n, x + 1, y) or not inm(n, x + 2, y) or not inm(n, x, y + 1); light = not inm(n, x - 1, y) or not inm(n, x, y - 1)
            ab = ida(x, y - 1); cast = ab > n and ps[ab]["cast"] and ps[ab]["group"] != p["group"]
            shade = (1 if dark == light else (2 if light else 0)) - (1 if cast else 0)
            line = any(q >= 0 and q < n and ps[q]["group"] != p["group"] for q in near)
            st[y][x] = 0 if line else p["hi"] - 2 + max(shade, 0)
    hd = joints(u["w"])["head"]
    visor = [(-3, -0.8), (-1.8, -0.8), (-0.6, -0.8), (0.6, -0.8), (1.8, -0.8), (3, -0.8), (-0.6, -2), (0.6, -2), (-0.6, -3.2), (0.6, -3.2)]
    front = visor if u["visor"] else [(-2.2, -3), (2.2, -3)]; side = [(2.4, -0.8), (3.6, -0.8), (4.8, -0.8)] if u["visor"] else [(3.2, -3)]
    mk = [] if view == "back" else ([(x + hd[2], y) for x, y in side] if view == "side" else front)
    for dx, dy in mk:
        yy = math.floor(FY - (hd[1] + dy) * SCALE); xx = math.floor(FX + dx * SCALE)
        if mat[yy][xx] is not None: st[yy][xx] = 0
    out = np.zeros((CH, CW, 4), np.uint8)
    for y in range(CH):
        for x in range(CW):
            if mat[y][x] is None: continue
            hx = PAL[mat[y][x]][st[y][x]]; out[y, x] = [int(hx[1:3], 16), int(hx[3:5], 16), int(hx[5:7], 16), 255]
    return out
sha = lambda a: hashlib.sha256(np.ascontiguousarray(a).tobytes()).hexdigest()
def main(outdir):
    os.makedirs(outdir, exist_ok=True); pins = {"cell": [CW, CH], "foot": [FX, FY], "units": {}}; sil = []
    for u in FOLK:
        cells = [view_px(u, v) for v in VIEWS]; sheet = np.concatenate(cells, axis=1)
        Image.fromarray(sheet, "RGBA").save(os.path.join(outdir, "%s-32.png" % u["name"]))
        cols = {tuple(c) for c in sheet.reshape(-1, 4) if c[3]}
        pins["units"][u["name"]] = dict(sheet=sha(sheet), views=[sha(c) for c in cells], colours=len(cols), front_px=int((cells[0][..., 3] > 0).sum()))
        sil.append(np.where(sheet[..., 3:4] > 0, np.array([0, 0, 0, 255], np.uint8), np.zeros(4, np.uint8)))
    s = np.concatenate(sil, axis=0); Image.fromarray(s, "RGBA").save(os.path.join(outdir, "silhouettes-32.png")); pins["silhouettes"] = sha(s)
    print(json.dumps(pins, indent=1))
if __name__ == "__main__":
    main(sys.argv[1])
