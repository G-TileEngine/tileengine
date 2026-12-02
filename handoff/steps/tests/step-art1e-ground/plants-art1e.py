#!/usr/bin/env python3
"""ART1e plants: each edit alone must make tests/tools/art1e-ground.test.ts fail, or, for the law-12 `??` plants, ART1c1's
tests/tools/art1c1-stamps-bush.test.ts (on main), whose last test is the `??` fence for all of tools/art-bake. Run from the repo root
on a clean ART1e tree. No anchor is a substring of another (checked below)."""
import subprocess, sys
TEST, FENCE_TEST = "tests/tools/art1e-ground.test.ts", "tests/tools/art1c1-stamps-bush.test.ts"
GR, FL = "tools/art-bake/ground.ts", "tools/art-bake/stamps-flower.ts"
P = [
 ("G1 the edge inset changed", GR, "const M = 0.1875;", "const M = 0.25;"),
 ("G2 the hole strips cut short", GR, "const E = 2;", "const E = 0.05;"),
 ("G3 the edge corner rounding changed", GR, "const K = 0.2;", "const K = 0.25;"),
 ("G4 the pond bank wider", GR, "const BW = 0.16;", "const BW = 0.2;"),
 ("G5 a corner bit kept beside one set edge", GR, "has(mask, a) && has(mask, b) ? m", "has(mask, a) || has(mask, b) ? m"),
 ("G6 the seed stride changed", GR, "s + 101 * c.seed", "s + 102 * c.seed"),
 ("G7 the noise no longer one tile periodic", GR, "Math.floor(32 / sc)", "Math.floor(64 / sc)"),
 ("G8 the noise blend term flipped", GR, "(a - b - d + e) * sx * sy", "(a - b + d + e) * sx * sy"),
 ("G9 the octave seed stride changed", GR, "s + o * 31", "s + o * 37"),
 ("G10 the grass base light changed", GR, "0.54 + 0.2 * macro", "0.56 + 0.2 * macro"),
 ("G11 the grass tick shadow read from below", GR, "tick(c, x, wrap(c, y - 1))", "tick(c, x, wrap(c, y + 1))"),
 ("G12 the tile wrap off by one", GR, "(v + c.T) % c.T", "(v + c.T) % (c.T - 1)"),
 ("G13 more flower specks", GR, "h(c, x, y, 77) > 0.9985", "h(c, x, y, 77) > 0.998"),
 ("G14 the speck colour split moved", GR, "if (col < 0.4) return", "if (col < 0.5) return"),
 ("G15 one FLOWER stamp, not two", GR, "for (const n of [0, 1])", "for (const n of [0])"),
 ("G16 the stamp pick skips the third tuft", GR, "h(c, n, 0, 90) * 3", "h(c, n, 0, 90) * 2"),
 ("G17 the path rim wider", GR, "pd > -0.07 ? pL - 0.3", "pd > -0.05 ? pL - 0.3"),
 ("G18 the path edge jitter larger", GR, "9) - 0.5) * 0.06", "9) - 0.5) * 0.08"),
 ("G19 fewer pebbles", GR, "13) > 0.35", "13) > 0.45"),
 ("G20 the water lee offset swapped", GR, "u - 0.14, v - 0.18", "u - 0.18, v - 0.14"),
 ("G21 the second water frame a quarter phase", GR, "+ f * Math.PI)", "+ f * Math.PI / 2)"),
 ("G22 the sparkle seed shared by both frames", GR, "36 + f) > 0.985", "36) > 0.985"),
 ("G23 the bank reaches past the edge", GR, 'd < 0 ? ["bank"', 'd < 0.02 ? ["bank"'),
 ("G24 the water deepens slower", GR, "clamp(-dw / 0.4, 0, 1)", "clamp(-dw / 0.5, 0, 1)"),
 ("G25 the bank shade lighter", GR, "0.45 * sstep(0.12, 0, db)", "0.4 * sstep(0.12, 0, db)"),
 ("G26 a notch cut at a filled corner", GR, " && !has(mask, at(CORNERS, i)[0])", ""),
 ("G27 the east strip under the west bit", GR, "[BIT.E, [1 - M", "[BIT.W, [1 - M"),
 ("G28 a mask outside BLOB47 accepted", GR, "if (blobMask(mask) !== mask) {", "if (blobMask(mask) !== mask && mask < 0) {"),
 ("G29 rock reads the dirt ramp", GR, 'rock: "stone"', 'rock: "dirt"'),
 ("G30 a paint ramp cap of 1 step", GR, "hexes.length > 8", "hexes.length > 1"),
 ("G31 the alpha not opaque", GR, ", 255], i * 4", ", 254], i * 4"),
 ("G32 the plain bank tile read as a rim", GR, "bankL(c, x, y, 9)", "bankL(c, x, y, 0.05)"),
 ("G33 the water quantised to 6 steps", GR, "lee, f), 7)", "lee, f), 6)"),
 ("G34 the grass quantised to 7 steps", GR, "band(L, 8)", "band(L, 7)"),
 ("G35 the path quantised to 5 steps", GR, "band(pathL(c, x, y, pd), 6)", "band(pathL(c, x, y, pd), 5)"),
 ("G36 the pixel centre moved", GR, "const u = (x + 0.5) / T;", "const u = (x + 0.4) / T;"),
 ("G37 the yellow eye reads glow 2", FL, 'y: ["glow", 1]', 'y: ["glow", 2]'),
 ("G38 a FLOWER cell changed", FL, "\npyPyp\n", "\npyPyP\n"),
 ("G39 a tile step read with a ?? default", GR, "at(art.step, i)", "art.step[i] ?? 0", FENCE_TEST),
 ("G40 a stamp read with a ?? default", GR, "at(FLOWER[T], Math.floor(", "(FLOWER[T][0] ?? [])[Math.floor(", FENCE_TEST),
]
anchors = [p[2] for p in P]
assert not [(a, b) for a in anchors for b in anchors if a != b and a in b], "an anchor is a substring of another"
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
