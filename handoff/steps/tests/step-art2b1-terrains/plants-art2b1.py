#!/usr/bin/env python3
"""ART2b1 plants: each edit alone must make tests/tools/art2b1-terrains.test.ts or tests/tools/art2-pack.test.ts fail, or, for the
law-12 `??` plants, ART1c1's tests/tools/art1c1-stamps-bush.test.ts (on main), the `??` fence for all of tools/art-bake. Run from the
repo root on a clean ART2b1 tree. Any pack.ts edit changes its sha in pack-manifest.json, so pack.ts plants run without ART2a's
master-copy test ("SKIP"). B34 and B35 replace ART2a's A10 and A25, whose anchors carry c2 and the taller sheet retire.
No anchor is a substring of another (checked below)."""
import subprocess, sys
TESTS = ["tests/tools/art2b1-terrains.test.ts", "tests/tools/art2-pack.test.ts"]
FENCE_TEST = "tests/tools/art1c1-stamps-bush.test.ts"
GR, PK, MF = "tools/art-bake/ground.ts", "tools/art-bake/pack.ts", "tools/art-bake/pack-manifest.json"
SKIP = ["--test-skip-pattern", "master copy"]
P = [
 ("B1 the cobbles 7 base px", GR, "const row = Math.floor(Y / 8);", "const row = Math.floor(Y / 7);"),
 ("B2 the cobble rows not staggered", GR, "mod(row, 2) * 4", "mod(row, 2) * 0"),
 ("B3 the cobble sizes vary less", GR, "3 + 0.6 * h(c, mod(col, 4), mod(row, 4), 51)", "3 + 0.3 * h(c, mod(col, 4), mod(row, 4), 51)"),
 ("B4 the cobble corners cut less", GR, "ex + ey > sz * 1.6)", "ex + ey > sz * 1.8)"),
 ("B5 the mortar lighter", GR, "band(0.2 + 0.16 *", "band(0.3 + 0.16 *"),
 ("B6 the cobbles lit from the bottom-left", GR, "const lit = (8 - (sx - col * 8) - (Y - row * 8)) / 8;", "const lit = ((Y - row * 8) - (sx - col * 8)) / 8;"),
 ("B7 the cobble rim shade on the lit side", GR, "sz * 1.6 - 1.2 && lit < 0", "sz * 1.6 - 1.2 && lit > 0"),
 ("B8 the stone curb narrower", GR, "if (sd < -0.06) return cobble", "if (sd < -0.03) return cobble"),
 ("B9 the stone curb lighter", GR, "band(0.34 + 0.12", "band(0.44 + 0.12"),
 ("B10 the rock edge jitter larger", GR, "(pfbm(X, Y, 8, 62, 2) - 0.5) * 0.12", "(pfbm(X, Y, 8, 62, 2) - 0.5) * 0.2"),
 ("B11 the rock shadow cast north-west", GR, "u - 0.08, v - 0.1", "u + 0.08, v + 0.1"),
 ("B12 the rock shadow fainter", GR, "Math.max(g[1] - 2, 0)", "Math.max(g[1] - 1, 0)"),
 ("B13 the rock face shorter", GR, "v + 0.16) + jit", "v + 0.1) + jit"),
 ("B14 fewer face streaks", GR, "h(c, x, 0, 66) > 0.6", "h(c, x, 0, 66) > 0.9"),
 ("B15 the rock cracks wider", GR, "- 0.5) < 0.03", "- 0.5) < 0.06"),
 ("B16 the rock emboss weaker", GR, "3 * (n0 - pfbm(X + 1, Y + 1", "2 * (n0 - pfbm(X + 1, Y + 1"),
 ("B17 the rock lip lighter", GR, "(rd > -0.06 ? 0.2 : 0)", "(rd > -0.06 ? 0.1 : 0)"),
 ("B18 the bloom pattern repeats every 4 cells", GR, "const bi = mod(Math.floor(X / 4), 8);", "const bi = mod(Math.floor(X / 4), 4);"),
 ("B19 fewer blossoms", GR, "> 0.1 + 0.7 * pfbm(", "> 0.3 + 0.7 * pfbm("),
 ("B20 the blossoms flat", GR, '["petal_pink", 2 - dx - dy]', '["petal_pink", 1]'),
 ("B21 the bed leaves lighter", GR, "const leaf = 0.36 + 0.2 *", "const leaf = 0.46 + 0.2 *"),
 ("B22 the blossom shadow a row low", GR, "(on && dy === 2 ? 0.12 : 0)", "(on && dy === 3 ? 0.12 : 0)"),
 ("B23 the frame throw without its range (carry c1)", GR, " (need 2-8 frames, frame 0 to frames - 1)", ""),
 ("B24 rock drawn by the stone cell", GR, "(c, x, y, u, v) => rockCell(", "(c, x, y, u, v) => stoneCell("),
 ("B25 bloom drawn as plain grass", GR, "(c, x, y) => bloomCell(c, x, y)", "(c, x, y) => grassCell(c, x, y)"),
 ("B26 rock walkable", PK, 'logic: "wall-block"', 'logic: "floor"', SKIP),
 ("B27 stone typed as path", PK, 'name: "stone", logic: "floor"', 'name: "stone", logic: "path"', SKIP),
 ("B28 bloom with two masks", PK, 'variants: ["bloom"], masks: [255]', 'variants: ["bloom"], masks: [255, 255]', SKIP),
 ("B29 the pack's rock cells drawn as stone", PK, "edgeTile(t.name, mask, PACK_TILE)", 'edgeTile("stone", mask, PACK_TILE)', SKIP),
 ("B30 the pack's bloom drawn as flowers", PK, 'plainTile("bloom", PACK_TILE)', 'plainTile("flowers", PACK_TILE)', SKIP),
 ("B31 the ground file not named by PACK_TILE (carry c2)", PK, "`pack/ground-${PACK_TILE}.png`", "`pack/ground.png`", SKIP),
 ("B32 writePack prints again (carry c2)", PK, "    writeFileSync(join(dir, image.file), png);\n", "    writeFileSync(join(dir, image.file), png);\n    console.log(image.file);\n", SKIP),
 ("B33 bloom before stone in the sheet", PK, '    fill(cells, tileProps, clips, { name: "stone"', '    fill(cells, tileProps, clips, { name: "bloom", logic: "floor", variants: ["bloom"], masks: [255], frames: 1 }),\n    fill(cells, tileProps, clips, { name: "stone"', SKIP),
 ("B34 the slate house (was ART2a A10)", PK, 'bakeOne("house-red", PACK_TILE)', 'bakeOne("house-slate", PACK_TILE)', SKIP),
 ("B35 the manifest's sheet rows (was ART2a A25)", MF, '"rows": 33', '"rows": 32'),
 ("B36 the manifest's rock renamed", MF, '"name": "rock",', '"name": "rocks",'),
 ("B37 a cobble id read with a ?? default", GR, "mod(col, 4), mod(row, 4), 50)", "(col % 4) ?? 0, mod(row, 4), 50)", FENCE_TEST),
 ("B38 a pack terrain read with a ?? default", PK, 'if (t.name === "bloom")', 'if ((t.name ?? "") === "bloom")', FENCE_TEST),
]
anchors = [p[2] for p in P]
assert not [(a, b) for a in anchors for b in anchors if a != b and a in b], "an anchor is a substring of another"
caught = 0
for name, path, old, new, *extra in P:
    src = open(path).read()
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "w").write(src.replace(old, new))
    args = [FENCE_TEST] if extra == [FENCE_TEST] else [*(extra[0] if extra else []), *TESTS]
    try:
        r = subprocess.run(["node", "--test", *args], capture_output=True, text=True)
    finally:
        open(path, "w").write(src)
    hit = r.returncode != 0
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
