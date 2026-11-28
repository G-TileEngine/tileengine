#!/usr/bin/env python3
"""ART1c1 plants: each edit alone must make tests/tools/art1c1-stamps-bush.test.ts fail. Run from the repo root on a clean ART1c1 tree."""
import subprocess, sys
RNG, SP, BL, BUSH, BAKE, ST = ("tools/art-bake/" + p for p in ("rng.ts", "sprite.ts", "blocks.ts", "recipes/bush.ts", "bake.ts", "stamps.ts"))
P = [
 ("S1 the PCG64 multiplier changed", RNG, "0x2360ed051fc65da44385df649fccf645n", "0x2360ed051fc65da44385df649fccf647n"),
 ("S2 random() keeps 52 bits, not 53", RNG, "Number(next64() >> 11n) / 9007199254740992", "Number(next64() >> 12n) / 4503599627370496"),
 ("S3 integers() drops the spare 32-bit half", RNG, "    spare = Number(v >> 32n);\n", "    spare = null;\n"),
 ("S4 integers(1) spends a draw", RNG, "    if (n === 1) return 0;\n", ""),
 ("S5 integers() keeps the low bits (modulo, not Lemire)", RNG, "return Number(m >> 32n);", "return Number(m & 0xffffffffn) % n;"),
 ("S6 a seed over 32 bits passes silently", RNG, "seed < 0 || seed > M32", "seed < 0"),
 ("S7 integers(0) passes silently", RNG, "!Number.isInteger(n) || n < 1 || n > M32", "!Number.isInteger(n) || n > M32"),
 ("S8 the SeedSequence hash constant changed", RNG, "const konst = { v: 0x43b0d7e5 };", "const konst = { v: 0x43b0d7e6 };"),
 ("S9 a stamp's shifted digit not clamped to the ramp", SP, "const st = clamp(Number(ch) + shift, 0, top);", "const st = Number(ch) + shift;"),
 ("S10 flip ignored", SP, 'const row = flip ? [...line].reverse().join("") : line;', "const row = line;"),
 ("S11 a stamp off the left edge not clipped", SP, '(ch === "." || x < 0 || y < 0', '(ch === "." || y < 0'),
 ("S12 the stamp's step not locked", SP, "      c.step[y * c.w + x] = st;\n", ""),
 ("S13 stampAt rounds half up", SP, "roundEven(by * c.k - grid.length / 2)", "Math.round(by * c.k - grid.length / 2)"),
 ("S14 the sprite loses the locked steps", SP, "mat: c.mat, step: c.step, sh: c.sh,", "mat: c.mat, step: Array.from({ length: c.mat.length }, () => -1), sh: c.sh,"),
 ("S15 a letter in a stamp passes silently", SP, "      if (!/^[0-9]$/.test(ch)) {\n", "      if (/^[a-z]$/.test(ch) && false) {\n"),
 ("S16 lightShift's offset changed", BL, "-0.3 + g * 4.4", "-0.2 + g * 4.4"),
 ("S17 lightShift capped at 3", BL, "py / ry)), 0, 4);", "py / ry)), 0, 3);"),
 ("S18 smoothstep made linear", BL, "  return t * t * (3 - 2 * t);\n", "  return t;\n"),
 ("S19 arange steps by step, not numpy's fill delta", BL, "start + i * delta", "start + i * step"),
 ("S20 the bush's seed offset changed", BUSH, "defaultRng(seed + 900)", "defaultRng(seed + 901)"),
 ("S21 the bush's lower rows shifted more", BUSH, "(y > -1 ? 1.6 : 0)", "(y > -1 ? 1.8 : 0)"),
 ("S22 the 48 px bush spacing as 32", BUSH, "tile === 32 ? 3.6 : 3.9", "tile === 32 ? 3.6 : 3.6"),
 ("S23 the bush's clump cut-off tighter", BUSH, "> 0.85) continue;", "> 0.75) continue;"),
 ("S24 the bush's jitter halved", BUSH, "const bx = cx + x + (rs.random() - 0.5);", "const bx = cx + x + (rs.random() - 0.5) * 0.5;"),
 ("S25 the bush's scale changed", BUSH, "const SCALE = 1.2;", "const SCALE = 1.25;"),
 ("S26 the bush body lighter", BUSH, "0.1 + 0.3 * sphere", "0.2 + 0.3 * sphere"),
 ("S27 the bush shadow taller", BUSH, '["e", 4, -1.5, 10, 3.8]', '["e", 4, -1.5, 10, 4]'),
 ("S28 the BUSH clump read with a ?? default", BUSH, "at(clumps, rs.integers(clumps.length))", "clumps[rs.integers(clumps.length)] ?? []"),
 ("S29 the rng pool read with a ?? default", RNG, "hashmix(at(pool, i % 4), out,", "hashmix(pool[i % 4] ?? 0, out,"),
 ("S30 a seed word read with a ?? default", RNG, "at(w, i + 3) << 32n", "(w[i + 3] ?? 0n) << 32n"),
 ("S31 stampAt reads the width with a ?? default", SP, "at(grid, 0).length / 2", "(grid[0] ?? \"\").length / 2"),
 ("S32 at() stops throwing on a missing index", BL, "  if (v === undefined) {\n", "  if (v === undefined && false) {\n"),
 ("S33 the bush moved before the props in RECIPES", BAKE, "{ ...PROPS, ...NATURE }", "{ ...NATURE, ...PROPS }"),
 ("S34 one bush stamp pixel changed", ST, "..4.43..", "..4.33.."),
]
caught = 0
for name, path, old, new in P:
    src = open(path).read()
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "w").write(src.replace(old, new))
    try:
        r = subprocess.run(["node", "--test", "tests/tools/art1c1-stamps-bush.test.ts"], capture_output=True, text=True)
    finally:
        open(path, "w").write(src)
    hit = r.returncode != 0
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
