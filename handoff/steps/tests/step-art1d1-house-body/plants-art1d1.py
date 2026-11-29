#!/usr/bin/env python3
"""ART1d1 plants: each edit alone must make tests/tools/art1d1-house-body.test.ts fail, or, for the law-12 `??` plants, ART1c1's
tests/tools/art1c1-stamps-bush.test.ts (on main), whose last test is the `??` fence for all of tools/art-bake. Run from the repo root
on a clean ART1d1 tree."""
import subprocess, sys
TEST, FENCE_TEST = "tests/tools/art1d1-house-body.test.ts", "tests/tools/art1c1-stamps-bush.test.ts"
SP, HOUSE, ST = ("tools/art-bake/" + p for p in ("sprite.ts", "recipes/house.ts", "stamps-house.ts"))
P = [
 ("T1 the shingle chance changed", HOUSE, "rs.random() > 0.11", "rs.random() > 0.12"),
 ("T2 the shingle generator reseeded", HOUSE, "defaultRng(seed + 300)", "defaultRng(seed + 301)"),
 ("T3 the window-box flowers reseeded", HOUSE, "defaultRng(seed + 50)", "defaultRng(seed + 51)"),
 ("T4 the smallest shingle cell raised", HOUSE, "cell.length < 6", "cell.length < 7"),
 ("T5 the variant odds changed", HOUSE, "const cdf = [0.45, 0.45 + 0.4, 0.45 + 0.4 + 0.15];", "const cdf = [0.3, 0.3 + 0.55, 0.3 + 0.55 + 0.15];"),
 ("T6 the shingle step offset changed", HOUSE, "Number(ch) + mid - 4", "Number(ch) + mid - 3"),
 ("T7 the dark moss step changed", HOUSE, '(ch === "M" ? 5 : 3)', '(ch === "M" ? 5 : 4)'),
 ("T8 the light moss not drawn as moss", HOUSE, 'const moss = ch === "M" || ch === "m";', 'const moss = ch === "M";'),
 ("T9 the median step truncated before rounding", HOUSE, "roundEven(Math.fround(at(c.sh, i) * (n - 1)))", "Math.trunc(Math.fround(at(c.sh, i) * (n - 1)))"),
 ("T10 the ridge one pixel low", HOUSE, "place(c, x0, roundEven(RY0 * k) - 1, RIDGE[tile]", "place(c, x0, roundEven(RY0 * k), RIDGE[tile]"),
 ("T11 the ridge stamps spaced one pixel wider", HOUSE, "x0 += ridge)", "x0 += ridge + 1)"),
 ("T12 the sills sit higher", HOUSE, "roundEven((WY0 + 11.5) * k)", "roundEven((WY0 + 11) * k)"),
 ("T13 the window boxes shifted right", HOUSE, "roundEven((wx - 7) * k)", "roundEven((wx - 6) * k)"),
 ("T14 the window boxes sit lower", HOUSE, "roundEven((WY1 + 1.5) * k) - BOX[tile].length", "roundEven((WY1 + 2) * k) - BOX[tile].length"),
 ("T15 the wall top band lighter", HOUSE, "return y < WY0 + 3.2 ? base - 0.42 : base;", "return y < WY0 + 3.2 ? base - 0.3 : base;"),
 ("T16 the tile and column swapped in the roof hash", HOUSE, "hash2(col, r, seed)", "hash2(r, col, seed)"),
 ("T17 the slate row height changed", HOUSE, 'const rowh = roof === "roof_slate" ? 4.0 : 5.0;', 'const rowh = roof === "roof_slate" ? 4.5 : 5.0;'),
 ("T18 the door grain changed", HOUSE, "% 2.7 < 0.7", "% 2.7 < 0.8"),
 ("T19 the house's shadow polygon changed", HOUSE, "[41, 4]", "[41, 5]"),
 ("T20 the house's scale changed", HOUSE, "k: tile / 32,", "k: tile / 30,"),
 ("T21 the house's foot moved", HOUSE, "newCanvas(80, 66, CX, FY, tile / 32)", "newCanvas(80, 66, CX, FY + 1, tile / 32)"),
 ("T22 a flipped stamp not flipped", SP, "const row = flip ? [...line].reverse() : [...line];\n", "const row = [...line];\n"),
 ("T23 the stamp shift dropped", SP, "clamp(base + shift, 0, top)", "clamp(base, 0, top)"),
 ("T24 a missing legend letter only caught when there is no legend", SP, "if (hit === undefined) {", "if (hit === undefined && legend === null) {"),
 ("T25 one shingle grid pixel changed", ST, "\n1666665\n", "\n1666655\n"),
 ("T26 one ridge grid pixel changed", ST, "\n444442\n", "\n444443\n"),
 ("T27 one sill grid pixel changed", ST, "\n555555555554\n", "\n555555555544\n"),
 ("T28 a window-box legend step changed", ST, 'p: ["petal_pink", 1]', 'p: ["petal_pink", 2]'),
 ("T29 the variant read with a ?? default", HOUSE, "at(variants, cdf.filter((edge) => edge / at(cdf, 2) <= u).length)", "(variants[cdf.filter((edge) => edge / at(cdf, 2) <= u).length] ?? [])", FENCE_TEST),
 ("T30 the pixel's cell offset read with a ?? default", HOUSE, "at(local, i)", "(local[i] ?? [0, 0])", FENCE_TEST),
 ("T31 a stamp pixel read with a ?? default", SP, "const ch = at(row, i);", 'const ch = row[i] ?? ".";', FENCE_TEST),
]
caught = 0
for name, path, old, new, *test in P:
    src = open(path).read()
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "w").write(src.replace(old, new))
    try:
        r = subprocess.run(["node", "--test", *(test or [TEST])], capture_output=True, text=True)
    finally:
        open(path, "w").write(src)
    hit = r.returncode != 0
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
