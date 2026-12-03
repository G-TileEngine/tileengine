"""ART2 robe-family reference (EA kit r1, 2026-12-03): the five humanoids' rows under UX section 2 (the robe family) and the CEO's
13:23 line, in plain Python, the exact spec of the rows in tools/art-bake/recipes/folk.ts. It reuses ART2b2's reference painter
(ref-art2b2.py, unchanged: mannequin, draw order, shading, line, cast, outline, marks) and ART2b3's Wolf (ref-art2b3.py, unchanged),
and swaps in new rows only. Each humanoid wears one covering garment (a slab from the chin, top y 40, half-width 2.6, half-depth 3.8,
out to the shoulders and down to a hem at y 1.6) and covering sleeves; the mannequin's legs and arms stay as they are and hide under
them, so only the boots show below the hem. The tells: the Archer's hood (unchanged), the Villager's pointed hat (a brim ellipse and a
slab cone to y 56), the Merchant's book (an open tome of 1-px rows: two light straw pages with
their tops rising apart, a dark pants spine between them and a pants cover under them and up their outer edges, beside the right shoulder) and the Cleric's orb (a small glow:2 ellipse beside the right shoulder, UX look r4 ruling B); the Knight has none. Usage:
python3 ref-art2-robe-family.py <png-out-dir>; writes <unit>-32.png for the five, the 5-unit silhouettes-32.png and the 6-unit
silhouettes6-32.png; prints the pins as JSON."""
import importlib.util, json, os, sys
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
def load(name, *parts):
    spec = importlib.util.spec_from_file_location(name, os.path.normpath(os.path.join(HERE, "..", "..", *parts)))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
R2 = load("ref_art2b2", "step-art2b2-folk", "ref", "ref-art2b2.py")
R3 = load("ref_art2b3", "step-art2b3-wolf", "ref", "ref-art2b3.py")
G, tube, boots, hair, ell, SH_W, SKIN = R2.G, R2.tube, R2.boots, R2.hair, R2.ell, R2.SH_W, R2.SKIN
NECK = (40, 2.6, 3.8)
def robe(name, r, w, slope, hem, wide, deep):
    return G(name, "outer", r, ("slab", [NECK, (37, slope, 4.4), (33.6, SH_W * w - 1.4, 4.6), (24, SH_W * w - 1.4, 5.4), (hem, wide, deep)], 0, 0))
def tome(name, r, row, a, b, c=None):
    c = row if c is None else c
    return G(name, "hat", r, ("line", ((a - 17.5) / 0.8, (45.5 - row) / 0.8, (a - 42.5) / 0.8), ((b - 17.5) / 0.8, (45.5 - c) / 0.8, (b - 42.5) / 0.8), 0.7))
KNIGHT = dict(name="knight", w=1, skin=SKIN, visor=True, rows=[boots("steel:5"), robe("surcoat", "steel:5", 1, 7.2, 1.6, 11, 7),
    tube("sleeves", "outer", "steel:5", "sh*", "hand*", 2.6, 3.2, 0, 0.82), G("gauntlets", "outer", "steel:5", ell("hand*", 0, -0.8, 2.1, 2.3)),
    G("belt", "outer", "gold:3", ("slab", [(23.4, 6.1, 4.6), (21.8, 6.2, 4.6)], 0, 0)),
    G("tabard", "outer", "team_blue:4", ("slab", [(21.8, 6.2, 1.2), (11.8, 6.8, 1.2)], 0, 4.8, 2.1)),
    G("pauldrons", "outer", "steel:5", ell("sh*", 0.4, 1, 4.2, 3.2, 3.6), cast=True), G("helm", "hat", "steel:5", ell("head", 0, 0.4, 5.8, 6.2, 5.8), cast=True)])
ARCHER = dict(name="archer", w=0.9, skin=SKIN, visor=False, rows=[G("quiver", "back", "leather:3", ("line", (6, 39, -5), (-3, 22, -5), 2.2), face="back"),
    boots("leather:3"), robe("cloak", "leather:3", 0.9, 6.2, 1.6, 12.5, 8), tube("sleeves", "outer", "leather:3", "sh*", "hand*", 2.6, 3.4, 0, 0.82),
    G("belt", "outer", "pants:3", ("slab", [(23.2, 7.9, 5.6), (21.8, 8.1, 5.7)], 0, 0)),
    G("hood", "hat", "shirt_green:4", ell("head", 0, 0.8, 6.4, 6.6, 6.2), cast=True, hole=(-1.4, 3.8, 3.6, 2.6)),
    G("hoodtip", "hat", "shirt_green:4", ("line", (0, 50.5, -1), (0, 53.8, -4.2), 1.2))])
CLERIC = dict(name="cleric", w=0.88, skin=SKIN, visor=False, rows=[boots("leather:3"),
    G("robe", "outer", "wall:5", ("slab", [(40, 2.6, 3.6), (37, 6, 4.4), (33.6, 7.6, 4.6), (24, 7.6, 5.4), (1.6, 14.5, 8.4)], 0, 0)),
    tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82)] + hair("hair:3") + [
    G("orb", "hat", "glow:2", ell("shR", 4.15, 7.625, 1.8, 1.8, 1.8, -10.225))])
VILLAGER = dict(name="villager", w=0.82, skin=SKIN, visor=False, rows=[boots("hair:3"), robe("tunic", "shirt_green:4", 0.82, 6.2, 1.6, 8.6, 6),
    tube("sleeves", "outer", "shirt_green:4", "sh*", "hand*", 2.4, 3.2, 0, 0.82)] + hair("hair:3") + [
    G("brim", "hat", "petal_purple:2", ell("head", 0, 3.2, 7.6, 1.3, 7.2)), G("hat", "hat", "petal_purple:2", ("slab", [(56, 0.4, 0.4), (49.4, 4.8, 4.6)], 0, 0.2))])
MERCHANT = dict(name="merchant", w=0.95, skin=SKIN, visor=False, rows=[boots("pants:3"),
    G("coat", "outer", "shirt_red:4", ("slab", [NECK, (37, 6.7, 4.4), (33.6, 8.6, 4.8), (27, 7, 5), (1.6, 9.4, 6.4)], 0, 0)),
    G("apron", "outer", "straw:4", ("slab", [(27, 3.4, 0.8), (10.4, 3.8, 0.8)], 0, 4.6), face="front"),
    tube("sleeves", "outer", "shirt_red:4", "sh*", "hand*", 2.6, 2.6, 0, 0.82), tome("pages", "straw:4", 10, 28, 29), tome("pages", "straw:4", 10, 31, 32),
    tome("pages", "straw:4", 11, 28, 32), tome("pages", "straw:3", 12, 28, 32), tome("pages", "straw:4", 13, 28, 32), tome("spine", "pants:3", 11, 30, 30, 13),
    tome("cover", "pants:3", 14, 27, 33), tome("cover", "pants:3", 12, 27, 27, 13), tome("cover", "pants:3", 12, 33, 33, 13)] + [G("brim", "hat", "straw:4", ell("head", 0, 3.4, 14, 1.6, 13), cast=True),
    G("crown", "hat", "straw:4", ell("head", 0, 5.6, 5, 3.4, 5))])
FOLK = [KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT]
def black(s): return np.where(s[..., 3:4] > 0, np.array([0, 0, 0, 255], np.uint8), np.zeros(4, np.uint8))
def main(outdir):
    os.makedirs(outdir, exist_ok=True); pins = {"units": {}}; sheets = []
    for u in FOLK:
        cells = [R2.view_px(u, v) for v in R2.VIEWS]; sheet = np.concatenate(cells, axis=1); sheets.append(sheet)
        Image.fromarray(sheet, "RGBA").save(os.path.join(outdir, "%s-32.png" % u["name"]))
        cols = {tuple(c) for c in sheet.reshape(-1, 4) if c[3]}
        pins["units"][u["name"]] = dict(sheet=R2.sha(sheet), views=[R2.sha(c) for c in cells], colours=len(cols), front_px=int((cells[0][..., 3] > 0).sum()))
    wolf = np.concatenate([R3.wolf_view(v) for v in R2.VIEWS], axis=1)
    sil5 = np.concatenate([black(s) for s in sheets], axis=0); sil6 = np.concatenate([black(s) for s in sheets + [wolf]], axis=0)
    Image.fromarray(sil5, "RGBA").save(os.path.join(outdir, "silhouettes-32.png")); Image.fromarray(sil6, "RGBA").save(os.path.join(outdir, "silhouettes6-32.png"))
    pins.update(wolf=R2.sha(wolf), silhouettes=R2.sha(sil5), silhouettes6=R2.sha(sil6))
    print(json.dumps(pins, indent=1))
if __name__ == "__main__":
    main(sys.argv[1])
