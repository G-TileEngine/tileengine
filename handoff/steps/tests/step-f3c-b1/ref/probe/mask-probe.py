# EA probe 2 (F3c-b): shaft mask variants and vignette anchoring vs the r6b checkpoint. Run from the kit's ref/ folder: python3 probe/mask-probe.py (needs numpy and Pillow).
import json, numpy as np
from PIL import Image
P = 48
a = np.asarray(Image.open("b-r6b-sprites/ref-r6b-48px-nograde.png").convert("RGB")).astype(float)
b = np.asarray(Image.open("b-r6b/b-r6b-48px-1x.png").convert("RGB")).astype(int)
H, W = a.shape[:2]; ys, xs = np.mgrid[0:H, 0:W]; u = (xs + .5) / P; v = (ys + .5) / P - 1
clamp = lambda x: np.clip(x, 0, 1)
def sstep(e0, e1, x): t = clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t)
m = json.load(open("b-r6b-sprites/manifest.json"))
def mask(rule, dil):
    ok = np.ones((H, W), bool)
    for s in sorted(m["sprites"], key=lambda s: (s["uv"][1], s["uv"][0])):
        al = np.asarray(Image.open("b-r6b-sprites/" + s["file"]).convert("RGBA"))[..., 3] > 0
        if dil:
            d = al.copy(); d[1:] |= al[:-1]; d[:-1] |= al[1:]; d[:, 1:] |= al[:, :-1]; d[:, :-1] |= al[:, 1:]; al = d
        x0 = s["placed"][0] - s["foot"][0]; y0 = s["placed"][1] - s["foot"][1]
        hh, ww = al.shape
        for yy in range(hh):
            Y = y0 + yy
            if Y < 0 or Y >= H: continue
            for xx in np.nonzero(al[yy])[0]:
                X = x0 + xx
                if 0 <= X < W: ok[Y, X] = rule(s)
    return ok
def chain(cx, cy, rx, ry, ok):
    sun = np.exp(-np.hypot(u, v + 1) / 3.2)[..., None]; vig = sstep(.55, 1.15, np.hypot((u - cx) / rx, (v - cy) / ry))[..., None]
    g = a * (1 + .18 * sun) + np.array([60, 36, -10]) * sun * .8
    g = g * (1 - .2 * vig) + np.array([6, -3, 12]) * vig
    w = clamp(.9 * np.exp(-np.hypot(u * .8, (v + 1) * 1.05) / 3.6) + .5 * np.exp(-(((u * .8 - (v + 1) * .6) - .6) / 1.5) ** 2) * np.exp(-(u * .6 + (v + 1) * .8) / 6.5))[..., None]
    g = g * (1 + .06 * w) + np.array([14, 8, -6]) * w
    BAY = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16
    p = u * .8 - (v + 1) * .6; t = u * .6 + (v + 1) * .8
    I = sum(A * np.exp(-((p - c) / ww) ** 2) for c, ww, A in ((.7, .32, .5), (2.6, .42, .42), (4.3, .26, .3))) * np.exp(-t / 4.2) * (v >= -.36)
    on = ((BAY[ys % 4, xs % 4] < I) & ok)[..., None]
    return np.where(on, g * 1.05 + np.array([30, 22, 4]), g)
def report(name, g, rnd=np.rint):
    d = abs(np.clip(rnd(g), 0, 255).astype(int) - b).max(2)
    print(f"{name}: px off by more than 2 = {(d > 2).sum()}, off by 1-2 = {((d > 0) & (d <= 2)).sum()}, worst = {d.max()}")
tree = lambda s: s["kind"] == "tree"
R = (6.5, 4.4, 6.5, 6.0)
report("A r6b mask (tree ok, alpha dilated 1px)", chain(*R, mask(tree, True)))
report("B tree ok, alpha not dilated", chain(*R, mask(tree, False)))
report("C every standing thing blocks (dilated)", chain(*R, mask(lambda s: False, True)))
report("D only units block (props incl. house ok)", chain(*R, mask(lambda s: s["prop"], True)))
okA = mask(tree, True)
report("E vignette at exact view centre (6, 4.5), radii 6.5x6.0", chain(6.0, 4.5, 6.5, 6.0, okA))
report("F rounding floor instead of rint", chain(*R, okA), np.floor)
report("G rounding half-up instead of rint", chain(*R, okA), lambda x: np.floor(x + .5))
okB = mask(tree, False)
blocked = ~mask(lambda s: s["kind"] == "tree", False) # non-tree alpha in sort order
nt = ~mask(lambda s: True if s["kind"] == "tree" else False, False)
allnon = np.zeros((H, W), bool); treea = np.zeros((H, W), bool)
for s in m["sprites"]:
    al = np.asarray(Image.open("b-r6b-sprites/" + s["file"]).convert("RGBA"))[..., 3] > 0
    x0 = s["placed"][0] - s["foot"][0]; y0 = s["placed"][1] - s["foot"][1]; hh, ww = al.shape
    ys0, xs0 = np.nonzero(al); Y = ys0 + y0; X = xs0 + x0; k = (Y >= 0) & (Y < H) & (X >= 0) & (X < W)
    (treea if s["kind"] == "tree" else allnon)[Y[k], X[k]] = True
report("H trees always on top (engine above-layer order)", chain(*R, ~allnon | treea))
print("pixels where B and H masks differ:", int((okB != (~allnon | treea)).sum()))
report("I units only block, trees+props ok (no dilation)", chain(*R, mask(lambda s: s["prop"], False)))
