"""ART2b1 reference: three more pack terrains at 32 and 48 px, drawn from the paint ramps with ART1e's seamless noise and blob47
edge method (ref-art1e.py's Tile, holes, grass and band). stone: walkable cobbles (8 base px stones, alternate rows offset by 4,
rounded corners, top-left lit) inside a dark curb, on grass. rock: a blocking outcrop on grass: a fractal top with an emboss and
cracks, a dark lip, a 0.16 tile south face with vertical streaks, and a cast shadow on the grass offset (0.08, 0.1). bloom: a
flower bed tile (1 mask): petal_pink 2 x 2 blossoms on 4 base px cells over dark leafy grass. Then the pack sheet: ART2a's 425
cells (ref-art2.py) followed by stone (47), rock (47) and bloom (1), 16 columns. Prints the pins as JSON.
Needs Python 3, numpy 2.x and Pillow. Usage: PYTHONDONTWRITEBYTECODE=1 python3 ref-art2b1.py [png-dir]"""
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
Tile, holes, grass, band, rgba, sha, BLOB47 = R["Tile"], R["holes"], R["grass"], R["band"], R["rgba"], R["sha"], R["BLOB47"]
fl = np.floor
class At(Tile):  # the same noise read at other base px coordinates
    def __init__(self, X, Y): self.X, self.Y = X, Y
def new(T, seed):
    t = Tile(T, seed); mat = np.full((T, T), "", dtype=object); step = np.zeros((T, T), int); grass(t, mat, step); return t, mat, step
def cobble(t):
    X, Y = t.X, t.Y; row = fl(Y / 8); sx = X + (row % 2) * 4; col = fl(sx / 8)
    ex = np.abs(sx - col * 8 - 4); ey = np.abs(Y - row * 8 - 4); sz = 3 + 0.6 * t.h(col % 4, row % 4, 51)
    mortar = (ex > sz) | (ey > sz) | (ex + ey > sz * 1.6)
    lit = (8 - (sx - col * 8) - (Y - row * 8)) / 8
    L = 0.56 + 0.22 * (t.h(col % 4, row % 4, 50) - 0.5) + 0.12 * lit + 0.1 * (t.pfbm(16, 53, 2) - 0.5) + 0.1 * (t.h(t.xs, t.ys, 52) - 0.5)
    L = np.where((ex + ey > sz * 1.6 - 1.2) & (lit < 0), L - 0.16, L)
    return np.where(mortar, band(0.2 + 0.16 * (t.h(t.xs, t.ys, 54) - 0.5), 6), band(L, 6))
def stone(mask, T, seed=0):
    t, mat, step = new(T, seed)
    sd = -holes(t, mask) + (t.h(fl(t.X), fl(t.Y), 55) - 0.5) * 0.04
    inner = sd < -0.06; curb = (sd >= -0.06) & (sd < 0)
    mat[inner | curb] = "stone"; step[inner] = cobble(t)[inner]; step[curb] = band(0.34 + 0.12 * (t.h(t.xs, t.ys, 56) - 0.5), 6)[curb]
    return mat, step
def rock(mask, T, seed=0):
    t, mat, step = new(T, seed)
    n0 = t.pfbm(8, 61, 3); jit = (t.pfbm(8, 62, 2) - 0.5) * 0.12; rd = -holes(t, mask) + jit
    out = rd >= 0; shade = out & (-holes(t, mask, 0.08, 0.1) < 0) & (mat == "grass"); step[shade] = np.maximum(step[shade] - 2, 0)
    face = ~out & (-holes(t, mask, 0.0, -0.16) + jit >= 0); top = ~out & ~face
    fL = 0.3 + 0.1 * (t.h(t.xs, fl(t.Y / 3), 65) - 0.5) - 0.1 * (t.h(t.xs, np.zeros_like(t.xs), 66) > 0.6) + 0.12 * (n0 - 0.5)
    crack = np.abs(t.pv(4, 64) - 0.5) < 0.03; n1 = At(t.X + 1, t.Y + 1).pfbm(8, 61, 3)
    tL = 0.56 + 0.3 * (n0 - 0.5) + 3 * (n0 - n1) + 0.08 * (t.h(t.xs, t.ys, 63) - 0.5) - np.where(crack, 0.28, 0) - np.where(rd > -0.06, 0.2, 0)
    mat[~out] = "stone"; step[face] = band(fL, 6)[face]; step[top] = band(tL, 6)[top]
    return mat, step
def bloom(T, seed=0):
    t = Tile(T, seed); X, Y = t.X, t.Y; bi = fl(X / 4) % 8; bj = fl(Y / 4) % 8
    dx = fl(X) - fl(X / 4) * 4 - 1 - fl(t.h(bi, bj, 72) * 2); dy = fl(Y) - fl(Y / 4) * 4 - 1 - fl(t.h(bi, bj, 73) * 2)
    on = (t.h(bi, bj, 71) > 0.1 + 0.7 * At(bi * 4 + 2, bj * 4 + 2).pfbm(16, 74, 2) - 0.25) & (dx >= 0) & (dx <= 1)
    petal = on & (dy >= 0) & (dy <= 1)
    L = 0.36 + 0.2 * (t.pfbm(16, 3, 3) - 0.5) + 0.14 * (t.h(t.xs, t.ys, 5) - 0.5) - np.where(on & (dy == 2), 0.12, 0)
    mat = np.where(petal, "petal_pink", "grass").astype(object); step = np.where(petal, 2 - dx - dy, band(L, 8)).astype(int)
    return mat, step
pins = {"tiles": {}}
for T in (32, 48):
    s47 = [rgba(stone(m, T)) for m in BLOB47]; r47 = [rgba(rock(m, T)) for m in BLOB47]; b = rgba(bloom(T))
    pins["tiles"][str(T)] = dict(stone47=sha(s47), rock47=sha(r47), bloom=sha([b]), stone255=sha([s47[-1]]), rock0=sha([r47[0]]),
                                 bloom_seed1=sha([rgba(bloom(T, 1))]), stone_seed1=sha([rgba(stone(255, T, 1))]))
    if T == 32:
        new_cells = s47 + r47 + [b]
cells = R2["cells"] + new_cells; C, T = 16, 32; rows = (len(cells) + C - 1) // C
img = np.zeros((rows * T, C * T, 4), np.uint8)
for n, a in enumerate(cells): img[(n // C) * T:(n // C + 1) * T, (n % C) * T:(n % C + 1) * T] = a
pins.update(cells=len(cells), w=C * T, h=rows * T, sheet=hashlib.sha256(img.tobytes()).hexdigest(),
            art2a_rows=hashlib.sha256(img[:26 * T].tobytes()).hexdigest(), offsets=dict(stone=425, rock=472, bloom=519))
if out_dir:
    os.makedirs(out_dir, exist_ok=True); Image.fromarray(img, "RGBA").save(os.path.join(out_dir, "ground-32.png"))
print(json.dumps(pins, indent=1))
