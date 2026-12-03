"""ART2 Cleric-neck reference (EA kit r1, 2026-12-03): the Cleric's rows under UX's neck rule (CEO idle eye pass, 3 Dec 13:15 London)
in plain Python, the exact spec of the CLERIC rows in tools/art-bake/recipes/folk.ts. It reuses ART2b2's reference painter
(ref-art2b2.py, unchanged: mannequin, draw order, shading, line, cast, outline, marks) and ART2b3's Wolf (ref-art2b3.py, unchanged),
and swaps in the Cleric's new rows only: the collar (the yoke) is gone, and the robe's slab rises to the chin (top y 40, the head's
bottom, at half-width 2.6 and half-depth 3.6) and slopes out to the shoulders' old level (33.6) through (37, 6, 4.4). Usage:
python3 ref-art2-cleric-neck.py <png-out-dir>; writes cleric-32.png, the 5-unit silhouettes-32.png and the 6-unit silhouettes6-32.png;
prints the pins as JSON."""
import importlib.util, json, os, sys
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
def load(name, *parts):
    spec = importlib.util.spec_from_file_location(name, os.path.normpath(os.path.join(HERE, "..", "..", *parts)))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
R2 = load("ref_art2b2", "step-art2b2-folk", "ref", "ref-art2b2.py")
R3 = load("ref_art2b3", "step-art2b3-wolf", "ref", "ref-art2b3.py")
G, tube, boots, hair = R2.G, R2.tube, R2.boots, R2.hair
CLERIC = dict(name="cleric", w=0.88, skin=R2.SKIN, visor=False, rows=[boots("leather:3"),
    G("robe", "outer", "wall:5", ("slab", [(40, 2.6, 3.6), (37, 6, 4.4), (33.6, 7.6, 4.6), (24, 7.6, 5.4), (1.6, 14.5, 8.4)], 0, 0)),
    tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82)] + hair("hair:3"))
FOLK = [CLERIC if u["name"] == "cleric" else u for u in R2.FOLK]
def black(s): return np.where(s[..., 3:4] > 0, np.array([0, 0, 0, 255], np.uint8), np.zeros(4, np.uint8))
def main(outdir):
    os.makedirs(outdir, exist_ok=True)
    cells = [R2.view_px(CLERIC, v) for v in R2.VIEWS]; sheet = np.concatenate(cells, axis=1)
    Image.fromarray(sheet, "RGBA").save(os.path.join(outdir, "cleric-32.png"))
    cols = {tuple(c) for c in sheet.reshape(-1, 4) if c[3]}
    sheets = [sheet if u is CLERIC else np.concatenate([R2.view_px(u, v) for v in R2.VIEWS], axis=1) for u in FOLK]
    wolf = np.concatenate([R3.wolf_view(v) for v in R2.VIEWS], axis=1)
    sil5 = np.concatenate([black(s) for s in sheets], axis=0); sil6 = np.concatenate([black(s) for s in sheets + [wolf]], axis=0)
    Image.fromarray(sil5, "RGBA").save(os.path.join(outdir, "silhouettes-32.png")); Image.fromarray(sil6, "RGBA").save(os.path.join(outdir, "silhouettes6-32.png"))
    pins = {"cleric": dict(sheet=R2.sha(sheet), views=[R2.sha(c) for c in cells], colours=len(cols), front_px=int((cells[0][..., 3] > 0).sum())),
            "folk": {u["name"]: R2.sha(s) for u, s in zip(FOLK, sheets)}, "wolf": R2.sha(wolf), "silhouettes": R2.sha(sil5), "silhouettes6": R2.sha(sil6)}
    print(json.dumps(pins, indent=1))
if __name__ == "__main__":
    main(sys.argv[1])
