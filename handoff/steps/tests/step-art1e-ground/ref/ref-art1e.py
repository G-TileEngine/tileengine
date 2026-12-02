"""ART1e reference: the B r6b ground as square tiles. Grass (with the b-r2 flower specks), flowers (grass plus two b-r3
FLOWER stamps), path, pond (2 water frames) and bank, each T x T at 32 and 48 px, plus the blob47 edge sets for path on
grass and pond (water with a bank rim) on grass, 47 masks each (pond: both frames). The texture formulas are b-r2
style_b2.ground's grass, path, water and bank terms in tile-local base px (X = x / (T/32)), minus the map-wide terms (sun,
vignette, wash, cast shadow; those are engine passes, art-style.md 4.4), with value noise made periodic over one tile and unseeded
(32 base px) so every tile is seamless. Edge shapes are signed distances to the mask's holes, joined with common.smin.
Colours come from the frozen r6b ramps (S["ramps"], equal to tools/art-bake/palette.json). Prints the pins as JSON.
Needs Python 3, numpy 2.x and Pillow.
Usage: PYTHONDONTWRITEBYTECODE=1 python3 ref-art1e.py [png-dir]"""
import sys, os, json, hashlib, numpy as np
from PIL import Image
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
SC = os.path.join(HERE, "..", "..", "step-art1a-bake-core", "ref", "styles-code")
sys.path[:0] = [os.path.join(SC, "b-r6b"), os.path.join(SC, "b-r5")]
import style_b6b
from style_b6b import S
from common import hash2, smin, sstep, clamp
import stamps as ST
RAMPS = S["ramps"]
out_dir = sys.argv[1] if len(sys.argv) > 1 else None
if out_dir: os.makedirs(out_dir, exist_ok=True)
M, E, K, BW = 0.1875, 2.0, 0.2, 0.16
N_, NE, E_, SE, S_, SW, W_, NW = 1, 2, 4, 8, 16, 32, 64, 128
def blob_mask(v):  # a corner bit counts only when both edges beside it are set
    for c, a, b in ((NE, N_, E_), (SE, S_, E_), (SW, S_, W_), (NW, N_, W_)):
        if not (v & a and v & b): v &= ~c
    return v
BLOB47 = [v for v in range(256) if blob_mask(v) == v]
FLC = dict(g=("grass", 5), G=("grass", 6), d=("grass", 2), p=("petal_pink", 1), P=("petal_pink", 2), w=("fl_white", 0),
           y=("glow", 1), u=("petal_purple", 1), U=("petal_purple", 2))
def band(L, n): return np.clip(np.rint(clamp(L) * (n - 1)).astype(int), 0, n - 1)
class Tile:
    def __init__(self, T, seed):
        self.T = T; k = T / 32; self.ys, self.xs = np.mgrid[0:T, 0:T]
        self.X = self.xs / k; self.Y = self.ys / k; self.seed = seed
        self.u = (self.xs + 0.5) / T; self.v = (self.ys + 0.5) / T
    def h(self, i, j, s): return hash2(i, j, s + 101 * self.seed)
    def pv(self, sc, s):
        n = int(32 // sc); x = self.X / sc; y = self.Y / sc; i = np.floor(x).astype(np.int64); j = np.floor(y).astype(np.int64)
        fx = x - i; fy = y - j  # unseeded: the macro field is one map-wide field, so seed variants meet without a seam
        a, b = hash2(i % n, j % n, s), hash2((i + 1) % n, j % n, s); c, d = hash2(i % n, (j + 1) % n, s), hash2((i + 1) % n, (j + 1) % n, s)
        sx = fx * fx * (3 - 2 * fx); sy = fy * fy * (3 - 2 * fy)
        return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy
    def pfbm(self, sc, s, oct):
        t, amp, tot = 0, 1.0, 0
        for o in range(oct): t = t + amp * self.pv(sc / 2 ** o, s + o * 31); tot += amp; amp *= 0.5
        return t / tot
def grass(t, mat, step):
    fl = np.floor
    macro = t.pfbm(16, 3, 3) - 0.5; grain = t.h(t.xs, t.ys, 5) - 0.5
    tick = t.h(t.xs, t.ys // 2, 6) > 0.84; up = np.roll(tick, 1, 0)
    speck = (t.h(t.xs, t.ys, 8) > 0.985) & (t.h(fl(t.X / 6), fl(t.Y / 6), 81) > 0.45)
    L = 0.54 + 0.2 * macro + 0.14 * grain + 0.12 * tick - 0.08 * up + 0.22 * speck
    mat[:] = "grass"; step[:] = band(L, 8)
    f = t.h(t.xs, t.ys, 77); c = t.h(t.xs, t.ys, 78); fp = np.roll(f, 1, 1); cp = np.roll(c, 1, 1)
    on = (f > 0.9985) | ((fp > 0.9985) & (c > 0.5)); c = np.where(fp > 0.9985, cp, c)
    for m, lo, hi, name, st in ((on, 0.0, 0.4, "petal_pink", 1), (on, 0.4, 0.7, "fl_white", 0), (on, 0.7, 2.0, "petal_purple", 1)):
        sel = m & (c >= lo) & (c < hi); mat[sel] = name; step[sel] = st
def path_l(t, pd):
    fl = np.floor
    pL = 0.62 + 0.14 * (t.pfbm(8, 11, 2) - 0.5)
    peb = (t.h(fl(t.X / 2), fl(t.Y / 2), 12) > 0.86) & (t.h(fl(t.X), fl(t.Y), 13) > 0.35)
    pL = pL + 0.22 * peb - 0.18 * np.roll(peb, 1, 0) * ~peb
    return np.where(pd > -0.07, pL - 0.3, pL)
def holes(t, mask, du=0.0, dv=0.0):
    u = t.u - du; v = t.v - dv; c = np.full(u.shape, 9.0)
    rects = []
    if not mask & N_: rects.append((-E, -E, 1 + E, M))
    if not mask & E_: rects.append((1 - M, -E, 1 + E, 1 + E))
    if not mask & S_: rects.append((-E, 1 - M, 1 + E, 1 + E))
    if not mask & W_: rects.append((-E, -E, M, 1 + E))
    if mask & N_ and mask & E_ and not mask & NE: rects.append((1 - M, -E, 1 + E, M))
    if mask & S_ and mask & E_ and not mask & SE: rects.append((1 - M, 1 - M, 1 + E, 1 + E))
    if mask & S_ and mask & W_ and not mask & SW: rects.append((-E, 1 - M, M, 1 + E))
    if mask & N_ and mask & W_ and not mask & NW: rects.append((-E, -E, M, M))
    for x0, y0, x1, y1 in rects:
        dx = np.maximum(x0 - u, u - x1); dy = np.maximum(y0 - v, v - y1)
        ax = np.maximum(dx, 0); ay = np.maximum(dy, 0)
        c = smin(c, np.sqrt(ax * ax + ay * ay) + np.minimum(np.maximum(dx, dy), 0), K)
    return c
def water_l(t, dw, lee, f):
    fl = np.floor
    depth = clamp(-dw / 0.4)  # saturates before a hole another tile cannot see (>= 0.76 away) can reach it
    wL = 0.6 - 0.32 * sstep(0, 1, depth) + 0.05 * (t.pfbm(16, 31, 2) - 0.5) + 0.1 * (t.h(fl(t.X), fl(t.Y), 35) - 0.5)
    rip = np.sin(t.Y * np.pi / 4 + 2.2 * np.sin(t.X * np.pi / 16) + 9 * t.pfbm(16, 33, 2) + f * np.pi)
    dash = ((rip > 0.94) & (t.h(fl(t.X / 3), fl(t.Y), 34) > 0.62)) | (t.h(fl(t.X / 2), fl(t.Y), 36 + f) > 0.985)
    wL = wL + 0.3 * dash + np.where(dw > -0.05, 0.22, 0) + 0.12 * sstep(-0.35, -0.05, dw)
    return wL - 0.22 * (lee & (dw > -0.3))
def bank_l(t, db):
    fl = np.floor
    return 0.62 - 0.45 * sstep(0.12, 0.0, db) + 0.18 * (t.h(fl(t.X / 2), fl(t.Y / 2), 40) - 0.5)
def edge(kind, mask, T, f=0, seed=0):
    t = Tile(T, seed); mat = np.full((T, T), "", dtype=object); step = np.zeros((T, T), int)
    grass(t, mat, step); fl = np.floor
    if kind == "path":
        pd = -holes(t, mask) + (t.h(fl(t.X), fl(t.Y), 9) - 0.5) * 0.06
        inside = pd < 0; mat[inside] = "dirt"; step[inside] = band(path_l(t, pd), 6)[inside]
        return mat, step
    d = -holes(t, mask) + (t.h(fl(t.X), fl(t.Y), 21) - 0.5) * 0.03
    lee = -holes(t, mask, 0.14, 0.18) + BW > 0
    wet = d < -BW; bk = (d >= -BW) & (d < 0)
    mat[wet] = "water"; step[wet] = band(water_l(t, d + BW, lee, f), 7)[wet]
    mat[bk] = "bank"; step[bk] = band(bank_l(t, d + BW), 5)[bk]
    return mat, step
def plain(kind, T, f=0, seed=0):
    if kind == "path": return edge("path", 255, T, 0, seed)
    if kind == "pond": return edge("pond", 255, T, f, seed)
    t = Tile(T, seed); mat = np.full((T, T), "", dtype=object); step = np.zeros((T, T), int); grass(t, mat, step)
    if kind == "bank":
        mat[:] = "bank"; step[:] = band(bank_l(t, np.full((T, T), 9.0)), 5)
    if kind == "flowers":
        for n in range(2):
            g = ST.FLOWER[T][int(t.h(n, 0, 90) * 3)]; h, w = len(g), len(g[0])
            x0 = int(t.h(n, 1, 90) * (T - w + 1)); y0 = int(t.h(n, 2, 90) * (T - h + 1))
            for j, row in enumerate(g):
                for i, ch in enumerate(row):
                    if ch != ".": mat[y0 + j, x0 + i], step[y0 + j, x0 + i] = FLC[ch]
    return mat, step
def rgba(ms):
    mat, step = ms; T = mat.shape[0]; out = np.zeros((T, T, 4), np.uint8); out[..., 3] = 255
    for y in range(T):
        for x in range(T): out[y, x, :3] = RAMPS[mat[y, x]][step[y, x]]
    return out
def sha(arrs): return hashlib.sha256(b"".join(a.tobytes() for a in arrs)).hexdigest()
def js(v): return hashlib.sha256(json.dumps(v, separators=(",", ":")).encode()).hexdigest()
SPECKS = {m: 0 for m in ("petal_pink", "fl_white", "petal_purple")}  # b-r2 speck colours over 64 seeds of the 32 px grass
for seed in range(64):
    mat = plain("grass", 32, 0, seed)[0]
    for m in SPECKS: SPECKS[m] += int((mat == m).sum())
PLAIN = [("grass", 0), ("flowers", 0), ("path", 0), ("pond", 0), ("pond", 1), ("bank", 0)]
pins = dict(blob47=BLOB47, blob47_sha256=js(BLOB47), flower_sha256=js({str(T): ST.FLOWER[T] for T in (32, 48)}),
            specks=SPECKS, paint=dict(grass=[], dirt=[], stone=[], rock=[], water=[], bloom=[]), tiles={})
for key, src in (("grass", "grass"), ("dirt", "dirt"), ("stone", "stone"), ("rock", "stone"), ("water", "water"), ("bloom", "petal_pink")):
    pins["paint"][key] = ["#%02x%02x%02x" % tuple(int(c) for c in row) for row in RAMPS[src]]
for T in (32, 48):
    plains = [rgba(plain(k, T, f)) for k, f in PLAIN]
    path47 = [rgba(edge("path", m, T)) for m in BLOB47]
    pond47 = [[rgba(edge("pond", m, T, f)) for m in BLOB47] for f in (0, 1)]
    seed1 = rgba(plain("grass", T, 0, 1))
    pins["tiles"][str(T)] = dict(plain=sha(plains), each={f"{k}{f if k == 'pond' else ''}": sha([a]) for (k, f), a in zip(PLAIN, plains)},
                                 path47=sha(path47), pond47=[sha(pond47[0]), sha(pond47[1])], grass_seed1=sha([seed1]),
                                 mask0_path=sha([path47[0]]), mask0_pond=sha([pond47[0][0]]))
    if out_dir:
        def sheet(tiles, cols=8):
            rows = (len(tiles) + cols - 1) // cols; img = np.zeros((rows * T, cols * T, 4), np.uint8)
            for n, a in enumerate(tiles): img[(n // cols) * T:(n // cols + 1) * T, (n % cols) * T:(n % cols + 1) * T] = a
            return img
        Image.fromarray(sheet(plains, 6), "RGBA").save(os.path.join(out_dir, f"plain-{T}.png"))
        Image.fromarray(sheet(path47), "RGBA").save(os.path.join(out_dir, f"path47-{T}.png"))
        for f in (0, 1): Image.fromarray(sheet(pond47[f]), "RGBA").save(os.path.join(out_dir, f"pond47-f{f}-{T}.png"))
        LOGIC = ["gggggggggggg", "gpppppgggggg", "gpgggpgggwwg", "gpgggppppwwg", "gppgggggwwwg", "ggpggwwwwwgg", "ggppggwwgggg", "gggggggggggg"]
        def at(r, c): return LOGIC[r][c] if 0 <= r < 8 and 0 <= c < 12 else "g"
        demo = np.zeros((8 * T, 12 * T, 4), np.uint8)
        for r in range(8):
            for c in range(12):
                ch = at(r, c)
                if ch == "g":
                    a = rgba(plain("flowers" if (r * 5 + c * 3) % 7 == 0 else "grass", T))
                else:
                    bits = 0
                    for b, dr, dc in ((N_, -1, 0), (NE, -1, 1), (E_, 0, 1), (SE, 1, 1), (S_, 1, 0), (SW, 1, -1), (W_, 0, -1), (NW, -1, -1)):
                        if at(r + dr, c + dc) == ch: bits |= b
                    a = rgba(edge("path" if ch == "p" else "pond", blob_mask(bits), T))
                demo[r * T:(r + 1) * T, c * T:(c + 1) * T] = a
        Image.fromarray(demo, "RGBA").save(os.path.join(out_dir, f"demo-map-{T}.png"))
print(json.dumps(pins, indent=1))
