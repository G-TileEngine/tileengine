"""ART2b3 reference (EA kit r1, 2026-12-03): the quadruped rig and the Wolf's idle in plain Python, the exact spec of
tools/art-bake/quad.ts and recipes/wolf.ts. It reuses ART2b2's reference painter (ref-art2b2.py, unchanged: draw order, shading,
line, cast, outline, marks), swapping in the quadruped joints and bare body for the Wolf only. Model px at 48-px tiles, y up, z the
way the unit faces. Legs hang by bone(a, dx, dz, len) with fixed lengths (QK); the far side's front leg stands 1 forward and its hind
leg 1 back in z (a wider stance), which only the side view shows. The head is drawn twice: its back (nape, ears; layer back) under the trunk
in every view, its face (skull; hat; front-only) over the ruff, and the muzzle (outer; front-only) hidden by the skull in the front
view. Usage: python3 ref-art2b3.py <png-out-dir>; writes wolf-32.png and the 6-unit silhouettes-32.png; prints the pins as JSON."""
import importlib.util, json, math, os, sys
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
R2P = os.path.normpath(os.path.join(HERE, "..", "..", "step-art2b2-folk", "ref", "ref-art2b2.py"))
spec = importlib.util.spec_from_file_location("ref_art2b2", R2P); R2 = importlib.util.module_from_spec(spec); spec.loader.exec_module(R2)
G, tube, ell, bone = R2.G, R2.tube, R2.ell, R2.bone
FORE_UP, FORE_LOW, HIND_UP, HIND_MID, HIND_LOW, FORE_W, HIND_W = 6, 5.6, 5.6, 4.6, 3.6, 3, 3.4
def quad_joints(w):
    j = {"chest": (0, 14.2, 5), "head": (0, 24, 10.6), "snout": (0, 18.8, 16.2), "tail0": (0, 15.6, -10.6), "tail1": (0, 7.6, -15.8)}
    for s, d in (("L", -1), ("R", 1)):
        fhip = (d * FORE_W * w, 13, 7 - d); fknee = bone(fhip, 0, -0.4, FORE_UP)
        hhip = (d * HIND_W * w, 14, -7.5 + d); hknee = bone(hhip, 0, 1.8, HIND_UP); hhock = bone(hknee, 0, -2.8, HIND_MID)
        j.update({"fhip" + s: fhip, "fknee" + s: fknee, "fpaw" + s: bone(fknee, 0, 0.5, FORE_LOW), "hhip" + s: hhip, "hknee" + s: hknee,
                  "hhock" + s: hhock, "hpaw" + s: bone(hhock, 0, 0.6, HIND_LOW), "ear" + s: (d * 2.4, 25.8, 9.6), "eartip" + s: (d * 3.2, 29.4, 9.2)})
    return j
def quad_body(u):
    f = u["skin"]; w = u["w"]
    return [tube("haunch", "body", f, "hhip*", "hknee*", 2.6 * w, 1.8), tube("hshin", "body", f, "hknee*", "hhock*", 1.5, 1.2),
            tube("hfoot", "body", f, "hhock*", "hpaw*", 1.2, 1.3), tube("fleg", "body", f, "fhip*", "fknee*", 2 * w, 1.4),
            tube("fshin", "body", f, "fknee*", "fpaw*", 1.4, 1.3),
            G("trunk", "body", f, ("line", (0, 14.6, 5), (0, 14.4, -6.6), 4.4 * w)), G("neck", "body", f, ("line", (0, 16, 6.4), (0, 21, 9.6), 2.8 * w)),
            G("nape", "back", f, ell("head", 0, -2.2, 4.6, 4, 4)), tube("ears", "back", f, "ear*", "eartip*", 1.5, 0.3),
            G("skull", "hat", f, ell("head", 0, -2.2, 4.6, 4, 4), face="front"), dict(tube("muzzle", "outer", f, "head", "snout", 1.8, 1.2, 0.45), face="front")]
WOLF = dict(name="wolf", w=1, skin="stone:4", visor=False, rows=[
    G("tail", "back", "stone:4", ("tube", "tail0", "tail1", 1.6, 2.8, 0, 1), face="back"),
    G("tailtip", "back", "wall:4", ell("tail1", 0, -0.6, 2.6, 2.4), face="back"),
    G("ruff", "outer", "wall:4", ell("chest", 0, 3, 6.6, 6.2, 3.8, 2.4), cast=True),
    G("nose", "held", "stone:2", ell("snout", 0, -0.4, 1, 0.9, None, 0.6), face="front")])
def wolf_view(view):
    keep = (R2.joints, R2.mannequin)
    R2.joints, R2.mannequin = quad_joints, quad_body
    try: return R2.view_px(WOLF, view)
    finally: R2.joints, R2.mannequin = keep
def main(outdir):
    os.makedirs(outdir, exist_ok=True)
    cells = [wolf_view(v) for v in R2.VIEWS]; sheet = np.concatenate(cells, axis=1)
    Image.fromarray(sheet, "RGBA").save(os.path.join(outdir, "wolf-32.png"))
    cols = {tuple(c) for c in sheet.reshape(-1, 4) if c[3]}
    sheets = [np.concatenate([R2.view_px(u, v) for v in R2.VIEWS], axis=1) for u in R2.FOLK] + [sheet]
    folk = {u["name"]: R2.sha(s) for u, s in zip(R2.FOLK, sheets)}
    sil = np.concatenate([np.where(s[..., 3:4] > 0, np.array([0, 0, 0, 255], np.uint8), np.zeros(4, np.uint8)) for s in sheets], axis=0)
    Image.fromarray(sil, "RGBA").save(os.path.join(outdir, "silhouettes-32.png"))
    pins = {"wolf": dict(sheet=R2.sha(sheet), views=[R2.sha(c) for c in cells], colours=len(cols), front_px=int((cells[0][..., 3] > 0).sum()),
            side_px=int((cells[2][..., 3] > 0).sum())), "folk": folk, "silhouettes6": R2.sha(sil)}
    print(json.dumps(pins, indent=1))
if __name__ == "__main__":
    main(sys.argv[1])
