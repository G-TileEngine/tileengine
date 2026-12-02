#!/usr/bin/env python3
"""ART1d2 plants: each edit alone must make tests/tools/art1d2-house-top.test.ts fail, or, for the law-12 `??` plants, ART1c1's
tests/tools/art1c1-stamps-bush.test.ts (on main), whose last test is the `??` fence for all of tools/art-bake. Run from the repo root
on a clean ART1d2 tree."""
import subprocess, sys
TEST, FENCE_TEST = "tests/tools/art1d2-house-top.test.ts", "tests/tools/art1c1-stamps-bush.test.ts"
BAKE, TOP, ST = ("tools/art-bake/" + p for p in ("bake.ts", "recipes/house-top.ts", "stamps-top.ts"))
P = [
 ("T1 the left finial one pixel in", TOP, "[RX0 + 3, false]", "[RX0 + 4, false]"),
 ("T2 the right finial not flipped", TOP, "[RX1 - 3, true]", "[RX1 - 3, false]"),
 ("T3 the finials one pixel low", TOP, "roundEven(RY0 * k) - tip.length + 1", "roundEven(RY0 * k) - tip.length"),
 ("T4 the left eave kick one pixel out", TOP, "place(c, roundEven(RX0 * k) - 2,", "place(c, roundEven(RX0 * k) - 1,"),
 ("T5 the right eave kick one pixel in", TOP, "at(kick, 0).length + 2", "at(kick, 0).length + 1"),
 ("T6 the right eave kick not a step darker", TOP, "null, true, -1);", "null, true, 0);"),
 ("T7 the chimney body narrower at 48 px", TOP, "const w = wide ? 12 : 8;", "const w = wide ? 11 : 8;"),
 ("T8 the chimney cap shorter at 32 px", TOP, "const cap = wide ? 8 : 6;", "const cap = wide ? 8 : 5;"),
 ("T9 the chimney rim thinner at 48 px", TOP, "const rim = wide ? 2 : 1;", "const rim = wide ? 1 : 1;"),
 ("T10 the chimney body shorter", TOP, "const body = wide ? 11 : 6;", "const body = wide ? 11 : 7;"),
 ("T11 the chimney's mortar joints moved", TOP, "const joint = j % 3 === 2;", "const joint = j % 3 === 1;"),
 ("T12 the chimney's brick offset changed", TOP, "(x + 3 * (Math.floor(j / 3) % 2)) % 6 === 5", "(x + 2 * (Math.floor(j / 3) % 2)) % 6 === 5"),
 ("T13 the chimney one pixel left", TOP, "(CX + 15.5) * c.k", "(CX + 14.5) * c.k"),
 ("T14 the chimney one pixel low at 48 px", TOP, "(tile === 48 ? 2 : 1)", "(tile === 48 ? 1 : 1)"),
 ("T15 the chimney drawn with an outline", TOP, "      c.nolin[p] = false;", "      c.nolin[p] = true;"),
 ("T16 the roof shadow beside the chimney lighter", TOP, "c.step[i] = Math.max(st - 2, 0);", "c.step[i] = Math.max(st - 1, 0);"),
 ("T17 the roof shadow narrower at 48 px", TOP, "const sw = tile === 48 ? 3 : 2;", "const sw = tile === 48 ? 2 : 2;"),
 ("T18 the roof shadow widens faster", TOP, "Math.floor((j - 2) / 4)", "Math.floor((j - 2) / 3)"),
 ("T19 the chimney's side edges not darkened", TOP, "        c.step[(y0 + j) * c.w + x] = 0;\n", "        c.step[(y0 + j) * c.w + x] = 1;\n"),
 ("T20 the shadow below the chimney dropped", TOP, "for (let x = x0 - 1; x < x0 + w + 1; x++) {", "for (let x = x0 - 1; x < x0 - 1; x++) {"),
 ("T21 the shadow below the chimney one pixel short", TOP, "x < x0 + w + 1; x++) {", "x < x0 + w; x++) {"),
 ("T22 the slate house baked with the wood roof", BAKE, '"house-slate": (tile: Tile) => house(tile, "roof_slate", 2)', '"house-slate": (tile: Tile) => house(tile, "roof_wood", 2)'),
 ("T23 the wood house's seed changed", BAKE, '"roof_wood", 3)', '"roof_wood", 4)'),
 ("T24 the red house's seed changed", BAKE, '"roof_red", 1)', '"roof_red", 2)'),
 ("T25 the houses baked before the nature recipes", BAKE, "...CORE, ...HOUSES", "...HOUSES, ...CORE"),
 ("T26 one finial grid pixel changed", ST, "\n.54\n", "\n.55\n"),
 ("T27 one eave-kick grid pixel changed", ST, "\n4432.\n", "\n4433.\n"),
 ("T28 the finial read with a ?? default", TOP, "at(tip, 0).length / 2", '(tip[0] ?? "").length / 2', FENCE_TEST),
 ("T29 the chimney width read with a ?? default", TOP, "const w = at(rows, 0).length;", 'const w = (rows[0] ?? []).length;', FENCE_TEST),
 ("T30 a chimney step read with a ?? default", TOP, "const st = at(at(rows, j), i);", "const st = (rows[j] ?? [])[i] ?? 0;", FENCE_TEST),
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
