#!/usr/bin/env python3
"""F3c-b art drift, before and after the sunny look (FINDING only, never fails). Kit tooling, not product code.
Usage (repo root): python3 handoff/steps/tests/step-f3c-b1/drift.py
Uses F3b's coherence measure (handoff/steps/tests/step-f3b-pack/coherence.py: dark outline share, light top-left minus bottom-right, distance from the house).
Before: each piece's frame 0 as stored. After: the same pixels through the F3c-b chain (sun.ts constants, no shaft: standing things never take one) at the place the
coherence composite puts them, in a Test view whose top-left is the map's top-left (32 px tiles, 12 x 11 tiles). Needs Pillow and numpy. Reads only repo files; prints no paths."""
import json, numpy as np
from PIL import Image
T, VW, VH = 32, 12, 11
man = json.load(open("tools/art-bake/pack-manifest.json"))
rows = {r["file"].split("/")[-1][:-7]: r for r in man["assets"]}
def frame0(name):
    r = rows[name]; im = Image.open(f"tools/art-bake/{r['file']}").convert("RGBA")
    return im.crop((0, 0, r["tile"]["w"], r["tile"]["h"])) if "tile" in r else im
def sstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t)
def graded(name, c, r):
    im = np.asarray(frame0(name)).astype(float); a = rows[name]["anchor"]; h, w = im.shape[:2]
    x0, y0 = c * T + T // 2 - a["x"], r * T + T - 2 - a["y"]
    ys, xs = np.mgrid[0:h, 0:w]; x = (xs + x0 + .5) / T; y = (ys + y0 + .5) / T
    sun = np.exp(-np.hypot(x, y) / 3.2)[..., None]
    vig = sstep(.55, 1.15, np.hypot((x - 6.5 / 12 * VW) / (6.5 / 12 * VW), (y - 5.4 / 11 * VH) / (6 / 11 * VH)))[..., None]
    p, t = .8 * x - .6 * y, .6 * x + .8 * y
    wash = np.clip(.9 * np.exp(-np.hypot(.8 * x, 1.05 * y) / 3.6) + .5 * np.exp(-(((p - .6) / 1.5) ** 2)) * np.exp(-t / 6.5), 0, 1)[..., None]
    g = im[..., :3] * (1 + .18 * sun) + np.array([60, 36, -10]) * .8 * sun
    g = g * (1 - .2 * vig) + np.array([6, -3, 12]) * vig
    g = g * (1 + .06 * wash) + np.array([14, 8, -6]) * wash
    out = np.concatenate([np.clip(np.rint(g), 0, 255), im[..., 3:]], 2).astype(np.uint8)
    return Image.fromarray(out, "RGBA")
def stats(im):
    a = np.asarray(im).astype(int); on = a[..., 3] == 255; h, w = on.shape
    pad = np.pad(on, 1); edge = on & ~(pad[:-2, 1:-1] & pad[2:, 1:-1] & pad[1:-1, :-2] & pad[1:-1, 2:])
    dark = (a[..., :3].sum(2)[edge] < 160).mean() if edge.any() else 0
    lum = .299 * a[..., 0] + .587 * a[..., 1] + .114 * a[..., 2]; ys, xs = np.mgrid[0:h, 0:w]; tl = on & (xs + ys < (w + h) / 2); br = on & ~tl
    return dark, lum[tl].mean() - lum[br].mean()
put = {"cleric": (5, 3), "wolf": (3, 4), "merchant": (4, 4), "villager": (5, 4), "house-red": (3, 6)}
pal = json.load(open("tools/art-bake/palette.json"))
known = {c.lower() for ramp in pal["ramps"].values() for c in ramp} | {pal["outline"]["colour"].lower()} | {c.lower() for c in pal["outlineBy"].values()}
def off(im):
    a = np.asarray(im); return {"#%02x%02x%02x" % tuple(p[:3]) for p in a[a[..., 3] == 255]} - known
def dist(s, house, term):
    return round(abs(s[0] - house[0]) * 4 + (0 if (s[1] > 0) == (house[1] > 0) else 1) + term, 2)
hb, ha = stats(frame0("house-red")), stats(graded("house-red", *put["house-red"]))
print("| piece | dark outline share before / after | light before / after | distance from house before / after |")
print("|---|---|---|---|")
for n in ["cleric", "villager", "merchant", "wolf"]:
    b, a = stats(frame0(n)), stats(graded(n, *put[n]))
    term = 0 if off(frame0(n)) else 1
    print(f"| {n} | {b[0]:.2f} / {a[0]:.2f} | {b[1]:+.1f} / {a[1]:+.1f} | {dist(b, hb, term)} / {dist(a, ha, term)} |")
print("The palette term (+1 when a piece has no off-palette colour) is held at its stored value: after the grade every pixel is off-palette, so it would say nothing.")
print(f"house (reference, graded at its own place): dark {hb[0]:.2f} / {ha[0]:.2f}, light {hb[1]:+.1f} / {ha[1]:+.1f}")
