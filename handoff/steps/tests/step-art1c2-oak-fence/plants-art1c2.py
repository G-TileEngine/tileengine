#!/usr/bin/env python3
"""ART1c2 plants: each edit alone must make tests/tools/art1c2-oak-fence.test.ts fail, or, for the law-12 `??` plants, ART1c1's
tests/tools/art1c1-stamps-bush.test.ts (on main), whose last test is the `??` fence for all of tools/art-bake. Run from the repo root
on a clean ART1c2 tree."""
import subprocess, sys
TEST, FENCE_TEST = "tests/tools/art1c2-oak-fence.test.ts", "tests/tools/art1c1-stamps-bush.test.ts"
SP, BL, OAK, FENCE, BAKE, ST = ("tools/art-bake/" + p for p in ("sprite.ts", "blocks.ts", "recipes/oak.ts", "recipes/fence.ts", "bake.ts", "stamps.ts"))
P = [
 ("T1 the area fill ignores its outline", SP, "    if (!inside(x, y)) continue;\n", "    if (inside(x, y) === null) continue;\n"),
 ("T2 the oak's scale changed", OAK, "const SCALE = 1.08;", "const SCALE = 1.1;"),
 ("T3 the oak's lobes don't follow the seed", OAK, "Math.cos(ang * 5 + seed)", "Math.cos(ang * 5)"),
 ("T4 the 48 px leaf spacing changed", OAK, "(tile === 32 ? 6.2 : 5.6)", "(tile === 32 ? 6.2 : 5.8)"),
 ("T5 the leaf clusters not drawn back to front", OAK, "  pts.sort((a, b) => a[1] - b[1]);\n", ""),
 ("T6 the leaf flip inverted", OAK, '"leaf", rs.random() < 0.5, lightShift(x, y, rx, ry)', '"leaf", rs.random() >= 0.5, lightShift(x, y, rx, ry)'),
 ("T7 the rim tufts drawn from leaf stamps", OAK, "const tufts = TUFT[tile];", "const tufts = LEAF[tile];"),
 ("T8 the tufts sit one pixel high", OAK, "roundEven((cy + yy) * k) - t.length + 1", "roundEven((cy + yy) * k) - t.length"),
 ("T9 the oak shadow's y not scaled", OAK, '["e", 11 * sc, -3.5 * sc,', '["e", 11 * sc, -3.5,'),
 ("T10 the trunk narrower", OAK, "const tw = 2.7 * sc;", "const tw = 2.5 * sc;"),
 ("T11 the oak ignores its seed", OAK, "const rs = defaultRng(seed);", "const rs = defaultRng(1);"),
 ("T12 the lower rail moved", FENCE, "[4.5, 9.0]", "[4.5, 9.5]"),
 ("T13 the wood grain reseeded", FENCE, "vnoise(x * 0.5, y * 3, 1, 9)", "vnoise(x * 0.5, y * 3, 1, 8)"),
 ("T14 the post caps darker", FENCE, '"fence", 0.92);', '"fence", 0.8);'),
 ("T15 the fence shadow thinner", FENCE, "[len + 4, 3]", "[len + 4, 2]"),
 ("T16 the posts closer together", FENCE, "Math.min(18,", "Math.min(17,"),
 ("T17 the fence three tiles long", FENCE, "n = 4", "n = 3"),
 ("T18 one leaf stamp pixel changed", ST, "..4433..", "..4443.."),
 ("T19 numpy linspace's last element not stop", BL, "(i === num - 1 ? stop : i * step + start)", "i * step + start"),
 ("T20 the leaf clump read with a ?? default", OAK, "at(leaf, rs.integers(leaf.length))", "leaf[rs.integers(leaf.length)] ?? []", FENCE_TEST),
 ("T21 the tuft read with a ?? default", OAK, "at(tufts, rs.integers(tufts.length))", "tufts[rs.integers(tufts.length)] ?? []", FENCE_TEST),
 ("T22 the tuft width read with a ?? default", OAK, "at(t, 0).length / 2", "(t[0] ?? \"\").length / 2", FENCE_TEST),
 ("T23 the bush baked before the oak", BAKE, "{ oak, bush, fence }", "{ bush, oak, fence }"),
 ("T24 one tuft stamp pixel changed", ST, ".4..4.", ".4..3."),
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
