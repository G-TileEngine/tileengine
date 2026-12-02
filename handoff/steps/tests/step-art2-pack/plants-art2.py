#!/usr/bin/env python3
"""ART2 plants: each edit alone must make tests/tools/art2-pack.test.ts fail, or, for the law-12 `??` plants, ART1c1's
tests/tools/art1c1-stamps-bush.test.ts (on main), whose last test is the `??` fence for all of tools/art-bake. Run from the repo root
on a clean ART2 tree. Any pack.ts edit changes its sha in pack-manifest.json, so pack.ts plants run the test without its master-copy
test ("SKIP"), and must be caught by what they change. No anchor is a substring of another (checked below)."""
import subprocess, sys
TEST, FENCE_TEST = "tests/tools/art2-pack.test.ts", "tests/tools/art1c1-stamps-bush.test.ts"
PK, GR, MF = "tools/art-bake/pack.ts", "tools/art-bake/ground.ts", "tools/art-bake/pack-manifest.json"
SKIP = ["--test-skip-pattern", "master copy"]
P = [
 ("A1 the sheet 15 columns wide", PK, "export const COLUMNS = 16;", "export const COLUMNS = 15;", SKIP),
 ("A2 4 water frames", PK, "export const WATER_FRAMES = 8;", "export const WATER_FRAMES = 4;", SKIP),
 ("A3 the water frames 120 ms", PK, "export const WATER_MS = 150;", "export const WATER_MS = 120;", SKIP),
 ("A4 the flowers variant dropped", PK, 'variants: ["grass", "flowers"]', 'variants: ["grass"]', SKIP),
 ("A5 the path reads as floor", PK, 'name: "path", logic: "path"', 'name: "path", logic: "floor"', SKIP),
 ("A6 the pond reads as floor", PK, 'name: "pond", logic: "water"', 'name: "pond", logic: "floor"', SKIP),
 ("A7 the path with one mask", PK, 'variants: ["path"], masks: BLOB47', 'variants: ["path"], masks: [255]', SKIP),
 ("A8 another oak seed", PK, "oak(PACK_TILE, 400)", "oak(PACK_TILE, 401)", SKIP),
 ("A9 the second oak full size", PK, "417, 0.92)", "417, 1)", SKIP),
 ("A10 the slate house", PK, '"house-red", () => bakeOne("house-red"', '"house-red", () => bakeOne("house-slate"', SKIP),
 ("A11 the flowers variant drawn as grass", PK, 'variant === "flowers" ? "flowers" : "grass"', 'variant === "flowers" ? "grass" : "grass"', SKIP),
 ("A12 every pond frame the still", PK, "mask, PACK_TILE, f, 0, t.frames)", "mask, PACK_TILE, 0, 0, t.frames)", SKIP),
 ("A13 the anim on frame 1", PK, "tileProps[String(first)] = { logic: t.logic, anim: name };", "tileProps[String(first + 1)] = { logic: t.logic, anim: name };", SKIP),
 ("A14 the clip name without its dash", PK, "const name = `${variant}-${mask}`;", "const name = `${variant}${mask}`;", SKIP),
 ("A15 the clip ms fixed at 100", PK, "() => WATER_MS)", "() => 100)", SKIP),
 ("A16 the static logic is the terrain name", PK, "tileProps[String(first)] = { logic: t.logic };", "tileProps[String(first)] = { logic: t.name };", SKIP),
 ("A17 the terrain offset one late", PK, "offset: cells.length,", "offset: cells.length + 1,", SKIP),
 ("A18 the last sheet row dropped", PK, "Math.ceil(cells.length / COLUMNS)", "Math.floor(cells.length / COLUMNS)", SKIP),
 ("A19 the cells a pixel too close", PK, "(n % COLUMNS) * PACK_TILE", "(n % COLUMNS) * (PACK_TILE - 1)", SKIP),
 ("A20 the anchor a pixel low", PK, "y: sprite.foot[1], units", "y: sprite.foot[1] + 1, units", SKIP),
 ("A21 the sprite file without its tile", PK, "const file = `pack/${name}-${PACK_TILE}.png`;", "const file = `pack/${name}.png`;", SKIP),
 ("A22 the unused cells not transparent", PK, "new Uint8Array(w * rows * PACK_TILE * 4)", "new Uint8Array(w * rows * PACK_TILE * 4).fill(1)", SKIP),
 ("A23 the objects as images", PK, 'kind: "sprite", name', 'kind: "image", name', SKIP),
 ("A24 the manifest's pack name", MF, '"pack": "B r6b"', '"pack": "B r6"'),
 ("A25 the manifest's sheet rows", MF, '"rows": 27', '"rows": 26'),
 ("A26 the phase over 8 frames always", GR, "const f = (frame * 2) / c.n;", "const f = (frame * 2) / 8;"),
 ("A27 the sparkle the same every frame", GR, "|| spark(c, X, Y, frame) ?", "|| spark(c, X, Y, 0) ?"),
 ("A28 the frame count ignored", GR, "k: T / 32, n };", "k: T / 32, n: 2 };"),
 ("A29 9 frames accepted", GR, "frames > 8", "frames > 9"),
 ("A30 1 frame accepted", GR, "frames < 2", "frames < 1"),
 ("A31 a fractional frame accepted", GR, "!Number.isInteger(f) || ", ""),
 ("A32 frame n accepted", GR, "f >= frames", "f > frames"),
 ("A33 the mask message without the mask", GR, "edge mask ${mask} is not", "edge mask is not"),
 ("A34 the ramp message without the key", GR, 'paint ramp "${key}" (', "paint ramp ("),
 ("A35 a sheet cell read with a ?? default", PK, "tileRgba(at(cells, n))", "tileRgba(cells[n] ?? at(cells, 0))", FENCE_TEST),
 ("A36 a PNG read with a ?? default", PK, "sha(at(pngs, i))", "sha(pngs[i] ?? Buffer.alloc(0))", FENCE_TEST),
]
anchors = [p[2] for p in P]
assert not [(a, b) for a in anchors for b in anchors if a != b and a in b], "an anchor is a substring of another"
caught = 0
for name, path, old, new, *extra in P:
    src = open(path).read()
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "w").write(src.replace(old, new))
    args = [FENCE_TEST] if extra == [FENCE_TEST] else [*(extra[0] if extra else []), TEST]
    try:
        r = subprocess.run(["node", "--test", *args], capture_output=True, text=True)
    finally:
        open(path, "w").write(src)
    hit = r.returncode != 0
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
