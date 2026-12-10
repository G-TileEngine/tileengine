# EA probe (F3c-b): how close can each grade design get to the r6b checkpoint? Run from the kit's ref/ folder: python3 probe/lookgate-probe.py (needs numpy and Pillow).
# Base: b-r6b-sprites/ref-r6b-48px-nograde.png (r6b before grade and light, shadows in). Target: b-r6b/b-r6b-48px-1x.png. Gate: within 2 levels, 0 px off by more than 2.
import numpy as np
from PIL import Image
P = 48
a = np.asarray(Image.open("b-r6b-sprites/ref-r6b-48px-nograde.png").convert("RGB")).astype(float)
b = np.asarray(Image.open("b-r6b/b-r6b-48px-1x.png").convert("RGB")).astype(int)
H, W = a.shape[:2]; ys, xs = np.mgrid[0:H, 0:W]; u = (xs + .5) / P; v = (ys + .5) / P - 1
clamp = lambda x: np.clip(x, 0, 1)
def sstep(e0, e1, x): t = clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t)
def report(name, g):
    m = abs(np.rint(np.clip(g, 0, 255)).astype(int) - b).max(2)
    print(f"{name}: within 2 = {(m <= 2).mean() * 100:.2f}%, px off by more than 2 = {(m > 2).sum()} of {m.size}, worst = {m.max()}")
# 1. D4 as ruled: grade 2/32 of [255,214,160] and vignette rings 0.75/0.85/0.95 at 2/4/6 of [30,20,36], one multiply (F3c-T Ruling 7)
f = lambda k, ink: 1 - (k / 32) * (1 - np.array(ink) / 255)
r = np.hypot((xs + .5) / (W / 2) - 1, (ys + .5) / (H / 2) - 1); ring = (r > .75).astype(int) + (r > .85) + (r > .95)
d4 = a * f(2, [255, 214, 160]) * (1 - (np.array([0, 2, 4, 6])[ring][..., None] / 32) * (1 - np.array([30, 20, 36]) / 255))
report("D4 grade + vignette", d4)
# 2. r6b's own chain, in float: b2 sun glow + smoothstep vignette, b3 golden wash, b4/b5 Bayer shafts (no ground/tree mask)
sun = np.exp(-np.hypot(u, v + 1) / 3.2)[..., None]; vig = sstep(.55, 1.15, np.hypot((u - 6.5) / 6.5, (v - 4.4) / 6.0))[..., None]
g = a * (1 + .18 * sun) + np.array([60, 36, -10]) * sun * .8
g = g * (1 - .2 * vig) + np.array([6, -3, 12]) * vig
w = clamp(.9 * np.exp(-np.hypot(u * .8, (v + 1) * 1.05) / 3.6) + .5 * np.exp(-(((u * .8 - (v + 1) * .6) - .6) / 1.5) ** 2) * np.exp(-(u * .6 + (v + 1) * .8) / 6.5))[..., None]
g = g * (1 + .06 * w) + np.array([14, 8, -6]) * w
report("r6b chain, no shafts", g)
BAY = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16
p = u * .8 - (v + 1) * .6; t = u * .6 + (v + 1) * .8
I = sum(A * np.exp(-((p - c) / ww) ** 2) for c, ww, A in ((.7, .32, .5), (2.6, .42, .42), (4.3, .26, .3))) * np.exp(-t / 4.2) * (v >= -.36)
on = (BAY[ys % 4, xs % 4] < I)[..., None]
report("r6b chain + shafts on every pixel", np.where(on, g * 1.05 + np.array([30, 22, 4]), g))
print("shaft pixels:", int(on.sum()))
