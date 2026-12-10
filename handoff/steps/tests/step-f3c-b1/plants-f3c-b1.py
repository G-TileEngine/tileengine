#!/usr/bin/env python3
"""F3c-b1 plants. Each edit alone must make tests/runtime/render/sun.test.ts or tests/runtime/render/sun-gate.test.ts fail. Run from the repo root on a clean F3c-b1 tree;
it must print N/N caught and exit 0. Every file is restored after each plant. QA (3): a nudge of each constant (grade, vignette, wash, sun glow, shaft) and of the rounding mode;
QA (4): the mask dropped, so shafts land on a house. G = the r6b glow/grade/vignette constants, A = the chain, M = the mask, R = rounding, S = the sky band. The driver's plants (rebuild key, default, HUD split) ship with F3c-b2."""
import subprocess, sys
S = "src/runtime/render/sun.ts"; L = "src/runtime/render/draw-list.ts"
P = [
 ("G1 glow radius 3.2 -> 3.3", S, "radius: 3.2,", "radius: 3.3,"),
 ("G2 glow gain 0.18 -> 0.2", S, "gain: 0.18,", "gain: 0.2,"),
 ("G3 glow ink red 60 -> 64", S, "ink: [60, 36, -10]", "ink: [64, 36, -10]"),
 ("G4 glow ink scale 0.8 -> 0.85", S, "inkScale: 0.8 }", "inkScale: 0.85 }"),
 ("V1 vignette centre x 6.5/12 -> 6/12 (true centre)", S, "cx: 6.5 / 12,", "cx: 6 / 12,"),
 ("V2 vignette centre y 5.4/11 -> 5.5/11", S, "cy: 5.4 / 11,", "cy: 5.5 / 11,"),
 ("V3 vignette radius x 6.5/12 -> 7/12", S, "rx: 6.5 / 12,", "rx: 7 / 12,"),
 ("V4 vignette inner edge 0.55 -> 0.6", S, "from: 0.55,", "from: 0.6,"),
 ("V5 vignette dim 0.2 -> 0.22", S, "dim: 0.2,", "dim: 0.22,"),
 ("V6 vignette ink blue 12 -> 14", S, "ink: [6, -3, 12]", "ink: [6, -3, 14]"),
 ("W1 wash corner 0.9 -> 0.95", S, "corner: 0.9,", "corner: 0.95,"),
 ("W2 wash radius 3.6 -> 3.8", S, "radius: 3.6,", "radius: 3.8,"),
 ("W3 wash band 0.5 -> 0.55", S, "band: 0.5,", "band: 0.55,"),
 ("W4 wash gain 0.06 -> 0.07", S, "gain: 0.06,", "gain: 0.07,"),
 ("W5 wash ink red 14 -> 16", S, "ink: [14, 8, -6]", "ink: [16, 8, -6]"),
 ("H1 shaft band 1 centre 0.7 -> 0.75", S, "[[0.7, 0.32, 0.5],", "[[0.75, 0.32, 0.5],"),
 ("H2 shaft fade 4.2 -> 4.4", S, "fade: 4.2,", "fade: 4.4,"),
 ("H3 shaft first row 0.64 -> 0.6", S, "top: 0.64,", "top: 0.6,"),
 ("H4 shaft gain 1.05 -> 1.06", S, "gain: 1.05,", "gain: 1.06,"),
 ("H5 shaft ink red 30 -> 33", S, "ink: [30, 22, 4]", "ink: [33, 22, 4]"),
 ("H6 shaft slant 0.8 -> 0.82", S, "dir: [0.8, 0.6]", "dir: [0.82, 0.6]"),
 ("R1 output rounds half up", S, "return r - x === 0.5 && r % 2 !== 0 ? r - 1 : r;", "return r;"),
 ("R2 output rounds down", S, "  const r = Math.round(x);\n", "  const r = Math.floor(x);\n"),
 ("R3 fields are not rounded to 1/QUANT", S, "const q = (x: number): number => Math.round(x * QUANT) / QUANT;", "const q = (x: number): number => x;"),
 ("R4 the shaft field rounds to nearest", S, "Math.ceil(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT", "Math.round(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT"),
 ("R5 QUANT 2^16 -> 2^12", S, "export const QUANT = 2 ** 16;", "export const QUANT = 2 ** 12;"),
 ("M1 the mask is dropped (shafts land on a house)", S, "shaft = (f & SHAFT_BIT) !== 0 && top[at] === 0,", "shaft = (f & SHAFT_BIT) !== 0,"),
 ("M2 the draw list marks no standing thing", L, "      stand.push(at);\n", ""),
 ("M3 a standing draw is masked by its whole rect", S, "if (px === undefined || (px.data[(sy * px.w + sx) * 4 + 3] ?? NONE) > 0) {", "if (px !== null) {"),
 ("M4 a tree drawn later does not clear the mask", S, "on = stand.has(i) ? 1 : 0;", "on = 1;"),
 ("M5 the off-map edge takes shafts", S, "x < mx0 || y < my0 || x >= mx1 || y >= my1 ? 1 : 0;", "0;"),
 ("S1 sky alpha 6/32 -> 7/32", S, "alpha: 6 / 32,", "alpha: 7 / 32,"),
 ("S2 sky ink blue 255 -> 250", S, "ink: [214, 232, 255]", "ink: [214, 232, 250]"),
 ("S3 sky steps keep 16 - 1k", S, "keep: 2,", "keep: 1,"),
 ("S4 the sky band ignores its switch", S, "const band = sky && j < tileH", "const band = j < tileH"),
]
TESTS = ["tests/runtime/render/sun.test.ts", "tests/runtime/render/sun-gate.test.ts"]
def run():
    return subprocess.run(["node", "--test", *TESTS], capture_output=True, text=True).returncode != 0
caught = 0
for name, path, old, new in P:
    src = open(path, "rb").read().decode("utf8")
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "wb").write(src.replace(old, new).encode("utf8"))
    try:
        hit = run()
    finally:
        open(path, "wb").write(src.encode("utf8"))
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
