"""ART2 reference: the pack's ground tileset at 32 px, laid out like sheet layout v1 (terrain, variant, mask, frame; 16
columns, row-major, unused cells transparent). Grass has 2 variants (grass, flowers) and 1 mask; path and pond have the 47
BLOB47 masks; pond has 8 water frames. It reuses ART1e's ref-art1e.py (the B r6b ground terms) and changes only the water
frame: frame j of n has ripple phase (2 j / n) pi and sparkle seed 36 + j, so n = 2 gives ART1e's two frames exactly.
Prints the pins as JSON. Needs Python 3, numpy 2.x and Pillow.
Usage: PYTHONDONTWRITEBYTECODE=1 python3 ref-art2.py [png-dir]"""
import sys, os, io, json, hashlib, contextlib, numpy as np
from PIL import Image
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
ART1E = os.path.join(HERE, "..", "..", "step-art1e-ground", "ref", "ref-art1e.py")
out_dir = sys.argv[1] if len(sys.argv) > 1 else None
argv, sys.argv = sys.argv, [ART1E]
R = {"__file__": ART1E, "__name__": "ref_art1e"}
with contextlib.redirect_stdout(io.StringIO()):
    exec(compile(open(ART1E).read(), ART1E, "exec"), R)
sys.argv = argv
T, COLS, N = 32, 16, 8
def water_l(t, dw, lee, jn):  # ART1e's water_l with the frame as (j, n)
    j, n = jn; fl = np.floor; clamp, sstep = R["clamp"], R["sstep"]
    depth = clamp(-dw / 0.4)
    wL = 0.6 - 0.32 * sstep(0, 1, depth) + 0.05 * (t.pfbm(16, 31, 2) - 0.5) + 0.1 * (t.h(fl(t.X), fl(t.Y), 35) - 0.5)
    rip = np.sin(t.Y * np.pi / 4 + 2.2 * np.sin(t.X * np.pi / 16) + 9 * t.pfbm(16, 33, 2) + (j * 2 / n) * np.pi)
    dash = ((rip > 0.94) & (t.h(fl(t.X / 3), fl(t.Y), 34) > 0.62)) | (t.h(fl(t.X / 2), fl(t.Y), 36 + j) > 0.985)
    wL = wL + 0.3 * dash + np.where(dw > -0.05, 0.22, 0) + 0.12 * sstep(-0.35, -0.05, dw)
    return wL - 0.22 * (lee & (dw > -0.3))
R["water_l"] = water_l
rgba, plain, edge, BLOB47, sha = R["rgba"], R["plain"], R["edge"], R["BLOB47"], R["sha"]
grass = [rgba(plain("grass", T)), rgba(plain("flowers", T))]
path = [rgba(edge("path", m, T)) for m in BLOB47]
pond = [rgba(edge("pond", m, T, (j, N))) for m in BLOB47 for j in range(N)]
two = [rgba(edge("pond", m, T, (j, 2))) for j in (0, 1) for m in BLOB47]
cells = grass + path + pond
rows = (len(cells) + COLS - 1) // COLS
img = np.zeros((rows * T, COLS * T, 4), np.uint8)
for n, a in enumerate(cells): img[(n // COLS) * T:(n // COLS + 1) * T, (n % COLS) * T:(n % COLS + 1) * T] = a
pins = dict(cells=len(cells), w=COLS * T, h=rows * T, sheet=hashlib.sha256(img.tobytes()).hexdigest(), grass=sha(grass),
            path47=sha(path), pond47x8=sha(pond), frame=[sha([pond[i * N + j] for i in range(47)]) for j in range(N)],
            two_frames=[sha(two[:47]), sha(two[47:])])
if out_dir:
    os.makedirs(out_dir, exist_ok=True); Image.fromarray(img, "RGBA").save(os.path.join(out_dir, "ground-32.png"))
print(json.dumps(pins, indent=1))
