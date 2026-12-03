"""ART2 terrain-look reference (UX look r3 sections 3-5): the rock (rockCell) as one flat outcrop, the bloom bed as the lawn plus
petal_pink marks, and the oak as one crown, from the same paint ramps, noise and edges as the earlier kits. rock: on the blob47
edges of ref-art2b1.py (the same jittered mask edge), grass outside with no cast shadow; inside, a 1 px stone step 0 contact where a
4-neighbour pixel is outside, the old tile-periodic crack (kept where a second noise is above 0.45) as step 1, a few irregular step
4 facet regions where a tile-periodic fbm is above 0.72, and a flat step 3 everywhere else. bloom: the lawn tile (ref-art1e.py's
grass, specks and all) unchanged, plus petal_pink on lawn-grass pixels: a flower where the pixel's hash beats a clustering fbm
threshold and every 8-neighbour's hash, and a twin pixel to the right or below for some flowers that lead their 5 x 5, never
touching a third flower pixel. oak: ref-art1c2.py's oak canvas, trunk (22 base px) and root flares, then one lobed crown shape
(3 cosine lobes, one turned by the oak's first seeded draw) with a notch where the trunk comes out, filled flat (0.6) with drawn
marks: dark mass lines (0.36) on a noise contour, a darker underside band (0.47) and light patches (0.75) on the upper crown.
Then the pack sheet as ref-art2b1.py lays it out. Prints the pins as JSON. Needs Python 3, numpy 2.x and Pillow.
Usage: PYTHONDONTWRITEBYTECODE=1 python3 ref-art2-terrain-look.py [png-dir]"""
import sys, os, io, contextlib, json, hashlib, numpy as np
from PIL import Image
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
TESTS = os.path.join(HERE, "..", "..")
out_dir = sys.argv[1] if len(sys.argv) > 1 else None
def load(path):
    g = {"__file__": path, "__name__": "ref"}; argv, sys.argv = sys.argv, [path]
    with contextlib.redirect_stdout(io.StringIO()):
        exec(compile(open(path).read(), path, "exec"), g)
    sys.argv = argv
    return g
R = load(os.path.join(TESTS, "step-art1e-ground", "ref", "ref-art1e.py"))
R2 = load(os.path.join(TESTS, "step-art2-pack", "ref", "ref-art2.py"))
RB = load(os.path.join(TESTS, "step-art2b1-terrains", "ref", "ref-art2b1.py"))
RC = load(os.path.join(TESTS, "step-art1c2-oak-fence", "ref", "ref-art1c2.py"))
Tile, holes, grass, rgba, sha, BLOB47, At, stone = R["Tile"], R["holes"], R["grass"], R["rgba"], R["sha"], R["BLOB47"], RB["At"], RB["stone"]
fl = np.floor
def rock(mask, T, seed=0):
    t, mat, step = RB["new"](T, seed); k = T / 32
    rd = -holes(t, mask) + (t.pfbm(8, 62, 2) - 0.5) * 0.12; inside = rd < 0
    out = lambda dx, dy: -holes(t, mask, -dx / T, -dy / T) + (At(t.X + dx / k, t.Y + dy / k).pfbm(8, 62, 2) - 0.5) * 0.12 >= 0
    contact = inside & (out(1, 0) | out(-1, 0) | out(0, 1) | out(0, -1))
    crack = (np.abs(t.pv(4, 64) - 0.5) < 0.03) & (t.pv(8, 67) > 0.45)
    st = np.where(crack, 1, np.where(t.pfbm(8, 66, 2) > 0.72, 4, 3)); st = np.where(contact, 0, st)
    mat[inside] = "stone"; step[inside] = st[inside]
    return mat, step
def bloom(T, seed=0):
    t, mat, step = RB["new"](T, seed); H = t.h(t.xs, t.ys, 71)
    at = lambda A, dx, dy: np.roll(A, (-dy, -dx), (0, 1))  # A read at (x + dx, y + dy), wrapped
    def bud(r):
        top = np.ones(H.shape, bool)
        for j in range(-r, r + 1):
            for i in range(-r, r + 1):
                if i or j: top &= at(H, i, j) < H
        return top
    F = (H > 1.3 - 1.4 * t.pfbm(16, 70, 2)) & bud(1); B2 = bud(2); H74 = t.h(t.xs, t.ys, 74)
    free = lambda dx, dy: ~at(F, dx, dy) & ~at(F, dy, dx) & ~at(F, -dy, -dx)
    left = at(F & B2 & (H74 > 0.6), -1, 0) & free(1, 0); up = at(F & B2 & (H74 < 0.3), 0, -1) & free(0, 1)
    on = (mat == "grass") & (F | left | up)
    step[:] = np.where(on, np.where(F & (t.h(t.xs, t.ys, 75) > 0.75), 2, 1), step); mat[on] = "petal_pink"
    return mat, step
b3, engine, S_ = RC["b3"], RC["engine"], RC["S"]
from common import Spr, vnoise
def oak(k, S, seed=1, sc=1.0):
    s = Spr(40 * sc + 6, 58 * sc + 6, 0, 0, k); ox, oy = s.W / k / 2, s.H / k - 3; s.ax, s.ay = ox, oy; rs = np.random.default_rng(seed)
    tw = 2.7 * sc
    s.rect(ox - tw, oy - 22 * sc, ox + tw, oy + 0.5, "bark", lambda X, Y, nx, ny: 0.8 - nx * 0.6 + 0.1 * (vnoise(X * 3, Y * 0.6, 1, seed) - 0.5))
    for sd in (-1, 1):
        s.rect(ox + sd * tw - (1.8 if sd < 0 else 0) * sc, oy - 2.4 * sc, ox + sd * tw + (1.8 if sd > 0 else 0) * sc, oy + 0.5, "bark", 0.38 if sd > 0 else 0.62)
    rx, ry = 16.0 * sc, 17.5 * sc; cx, cy = ox, oy - (10.5 * sc + ry); tilt = rs.random() * 2 * np.pi
    nx = (s.X - cx) / rx; ny = (s.Y - cy) / ry; ang = np.arctan2(ny, nx)
    lob = 1 + 0.08 * np.cos(ang * 5 + seed) + 0.05 * np.cos(ang * 9 + seed * 2) + 0.05 * np.cos(ang * 3 + tilt)
    crown = (np.sqrt(nx * nx + ny * ny) <= lob) & ~((np.abs(s.X - ox) < tw + 0.6) & (ny > 0.72))
    n = vnoise(s.X, s.Y, 5 * sc, seed + 7)
    sh = np.where(np.abs(n - 0.5) < 0.035, 0.36, np.where(ny > 0.42 + 0.25 * (vnoise(s.X, s.Y, 4 * sc, seed + 9) - 0.5), 0.47, np.where((n > 0.66) & (ny < 0.3), 0.75, 0.6)))
    s._put(crown, "leaf", sh)
    return s, [("e", 11 * sc, -3.5 * sc, 16.5 * sc, 8 * sc)]
RC["recipes"].BUILD["tree"] = oak
pins = {"tiles": {}}
for T in (32, 48):
    s47 = [rgba(stone(m, T)) for m in BLOB47]; r47 = [rgba(rock(m, T)) for m in BLOB47]; b = rgba(bloom(T))
    pins["tiles"][str(T)] = dict(stone47=sha(s47), rock47=sha(r47), bloom=sha([b]), rock0=sha([r47[0]]), bloom_seed1=sha([rgba(bloom(T, 1))]),
                                 stone_seed1=sha([rgba(stone(255, T, 1))]))
    if T == 32: new_cells = s47 + r47 + [b]
cells = R2["cells"] + new_cells; C, T = 16, 32; rows = (len(cells) + C - 1) // C
img = np.zeros((rows * T, C * T, 4), np.uint8)
for n, a in enumerate(cells): img[(n // C) * T:(n // C + 1) * T, (n % C) * T:(n % C + 1) * T] = a
pins.update(cells=len(cells), w=C * T, h=rows * T, sheet=hashlib.sha256(img.tobytes()).hexdigest(), art2a_rows=hashlib.sha256(img[:26 * T].tobytes()).hexdigest())
if out_dir: os.makedirs(out_dir, exist_ok=True); Image.fromarray(img, "RGBA").save(os.path.join(out_dir, "ground-32.png"))
RC["out_dir"] = out_dir; oaks = []
for T in (32, 48):
    oaks.append(RC["bake"]("oak", T, "oak")[0]); oaks.append(RC["bake"]("oak", T, "oak-400", seed=400)[0]); oaks.append(RC["bake"]("oak", T, "oak-417", seed=417, sc=0.92)[0])
pins["oaks"] = oaks
print(json.dumps(pins, indent=1))
