"""ART2b4 walks reference (EA kit r1, 2026-12-04): the six units' walk sheets in plain Python, the exact spec of
tools/art-bake/walk.ts and the unit rows pack.ts writes. It reuses the robe-family reference (ref-art2-robe-family.py: the five
humanoids' rows), ART2b2's painter (ref-art2b2.py, unchanged) and ART2b3's Wolf (ref-art2b3.py, unchanged), and only poses joints.
A sheet is 4 columns x 5 rows of 36 x 48 cells: row 0 is the idle (front, back, side, and the rest pose seen from the left); rows
1-4 are walk-down (front), walk-up (back), walk-right (side) and walk-left, frames 0-3. Humanoid legs only, under the still robe:
each hip drops DROP (hidden under the robe), and two-bone IK (THIGH, SHIN, the rest's 0.1 x step per bone, the knee forward) puts
the ankle at (z, ANKLE_Y + lift); the toe hangs 2 down and 2.6 forward of the ankle; the far (L) leg's z is FAR further back. Frames
(R z, R lift, L z, L lift): (S, 0, -S, HEEL), (PASS, 0, -PASS, LIFT), (-S, HEEL, S, 0), (-PASS, LIFT, PASS, 0). Head, shoulders, elbows and hands never move.
The Wolf trots: each leg's segments turn about x by the swing (the paw's lower segments by swing - flex), the front-left with the hind-right; frames (pair A swing,
flex, pair B swing, flex): (SW, 0, -SW, 0), (0, 0, 0, FX), (-SW, 0, SW, 0), (0, FX, 0, 0). The left cell is the posed joints turned
about y, (x, y, z) -> (-x, y, -z), with every row turned the same way (line ends; slab oz, ell dx and dz, the hood hole's side
offset negated), drawn as the side view, and its eye or visor marks at the mirror column (35 - x) of the side view's.
Usage: python3 ref-art2b4-walks.py <png-out-dir>; writes <unit>-32.png for the six and prints the pins as JSON."""
import importlib.util, json, math, os, sys
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
def load(name, *parts):
    spec = importlib.util.spec_from_file_location(name, os.path.normpath(os.path.join(HERE, "..", "..", *parts)))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
RF = load("ref_art2_robe_family", "step-art2-robe-family", "ref", "ref-art2-robe-family.py")
R2, R3 = RF.R2, RF.R3
S, LIFT, DROP, PASS, HEEL, FAR, SW, FX = 4.4, 1.8, 0.6, 2.2, 1.1, 1.0, 0.2, 0.8
STEPS = [(S, 0, -S, HEEL), (PASS, 0, -PASS, LIFT), (-S, HEEL, S, 0), (-PASS, LIFT, PASS, 0)]
PAIRS = [(SW, 0, -SW, 0), (0, 0, 0, FX), (-SW, 0, SW, 0), (0, FX, 0, 0)]
FACINGS = [("down", "front"), ("up", "back"), ("right", "side"), ("left", "side")]
def leg(j, s, z, lift):
    d = -1 if s == "L" else 1; top = j["hip" + s]; hip = (top[0], top[1] - DROP, top[2])
    t = math.sqrt(R2.THIGH ** 2 - 0.01); n = math.sqrt(R2.SHIN ** 2 - 0.01); dy = R2.ANKLE_Y + lift - hip[1]; dz = z - hip[2]
    r = math.hypot(dy, dz); a = (t * t - n * n + r * r) / (2 * r); h = math.sqrt(t * t - a * a)
    knee = R2.bone(hip, d * 0.1, (a * dz - h * dy) / r, R2.THIGH); ankle = R2.bone(knee, d * 0.1, z - knee[2], R2.SHIN)
    return {"hip" + s: hip, "knee" + s: knee, "ankle" + s: ankle, "toe" + s: R2.bone(ankle, 0, 2.6, math.hypot(2, 2.6))}
def biped(j, f):
    rz, rl, lz, ll = STEPS[f]; out = dict(j); out.update(leg(j, "R", rz, rl)); out.update(leg(j, "L", lz - FAR, ll)); return out
def chain(j, names, lens, th, flex):
    out = {}; prev = j[names[0]]
    for k in range(1, len(names)):
        o, q = j[names[k - 1]], j[names[k]]; a = th + (flex if k > 1 else 0)
        prev = R2.bone(prev, q[0] - o[0], (q[2] - o[2]) * math.cos(a) - (q[1] - o[1]) * math.sin(a), lens[k - 1]); out[names[k]] = prev
    return out
def quad(j, f):
    a, fa, b, fb = PAIRS[f]; out = dict(j)
    for s, th, fl in (("L", a, fa), ("R", b, fb)):
        out.update(chain(j, ["fhip" + s, "fknee" + s, "fpaw" + s], [R3.FORE_UP, R3.FORE_LOW], th, -fl))
    for s, th, fl in (("R", a, fa), ("L", b, fb)):
        out.update(chain(j, ["hhip" + s, "hknee" + s, "hhock" + s, "hpaw" + s], [R3.HIND_UP, R3.HIND_MID, R3.HIND_LOW], th, -fl))
    return out
def tp(p): return (-p[0], p[1], -p[2])
def turn_row(g):
    s = g["shape"]
    if s[0] == "line": s = ("line", tp(s[1]), tp(s[2]), s[3])
    elif s[0] == "slab": s = (s[0], s[1], s[2], -s[3]) + tuple(s[4:])
    elif s[0] == "ell": s = ("ell", s[1], -s[2], s[3], s[4], s[5], s[6], -s[7])
    hole = None if g["hole"] is None else (g["hole"][0], g["hole"][1], g["hole"][2], -g["hole"][3])
    return dict(g, shape=s, hole=hole)
def marks(u, j):
    hd = j["head"]; side = [(2.4, -0.8), (3.6, -0.8), (4.8, -0.8)] if u["visor"] else [(3.2, -3)]
    return [(math.floor(R2.FX + (x + hd[2]) * R2.SCALE), math.floor(R2.FY - (hd[1] + y) * R2.SCALE)) for x, y in side]
def cell(u, rest, base, pose, facing, view):
    j = pose(rest(u["w"]))
    keep = (R2.joints, R2.mannequin)
    try:
        R2.mannequin = base
        R2.joints = lambda w: j
        if facing != "left": return R2.view_px(u, view)
        right = R2.view_px(u, "side")
        R2.joints = lambda w: {k: tp(v) for k, v in j.items()}; R2.mannequin = lambda one: [turn_row(g) for g in base(one)]
        t = dict(u, rows=[turn_row(g) for g in u["rows"]]); out = R2.view_px(t, "side"); other = R2.view_px(dict(t, visor=not t["visor"]), "side")
        for x, y in marks(u, {k: tp(v) for k, v in j.items()}):
            if out[y, x, 3]: out[y, x] = other[y, x]
        for x, y in marks(u, j):
            if right[y, x, 3]: out[y, R2.CW - 1 - x] = right[y, x]
        return out
    finally: R2.joints, R2.mannequin = keep
def sheet(u, rest, base, step):
    rows = [[cell(u, rest, base, lambda j: j, fc, v) for fc, v in FACINGS]]
    rows += [[cell(u, rest, base, lambda j, f=f: step(j, f), fc, v) for f in range(4)] for fc, v in FACINGS]
    return np.concatenate([np.concatenate(r, axis=1) for r in rows], axis=0)
def main(outdir):
    os.makedirs(outdir, exist_ok=True); pins = {"grid": [4, 5], "units": {}}
    units = [(u, R2.joints, R2.mannequin, biped) for u in RF.FOLK] + [(R3.WOLF, R3.quad_joints, R3.quad_body, quad)]
    for u, rest, base, step in units:
        s = sheet(u, rest, base, step); Image.fromarray(s, "RGBA").save(os.path.join(outdir, "%s-32.png" % u["name"]))
        cells = [s[r * 48:(r + 1) * 48, c * 36:(c + 1) * 36] for r in range(5) for c in range(4)]
        pins["units"][u["name"]] = dict(sheet=R2.sha(s), idle3=R2.sha(s[:48, :108]), cells=[R2.sha(c)[:16] for c in cells])
    print(json.dumps(pins, indent=1))
if __name__ == "__main__":
    main(sys.argv[1])
