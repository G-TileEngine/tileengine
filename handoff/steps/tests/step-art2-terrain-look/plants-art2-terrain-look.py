#!/usr/bin/env python3
"""ART2 terrain-look plants (UX look r3 sections 3-5; EA rulings R7-R9): each look edit alone must make
tests/tools/art2-terrain-look.test.ts fail by itself (its look checks alone, no pins), including a return to the slab grid, the
4 px cell lattice or six lit masses; the manifest plants must make ART2a's tests/tools/art2-pack.test.ts fail (its master copy);
the law-12 `??` plants must make ART1c1's tests/tools/art1c1-stamps-bush.test.ts (on main), the `??` fence for all of
tools/art-bake, fail. Run from the repo root on a clean step-art2-terrain-look tree. No anchor is a substring of another (checked
below)."""
import subprocess, sys
LOOK = ["tests/tools/art2-terrain-look.test.ts"]
PACK = ["tests/tools/art2-pack.test.ts"]
FENCE = ["tests/tools/art1c1-stamps-bush.test.ts"]
GR, OK, MF = "tools/art-bake/ground.ts", "tools/art-bake/recipes/oak.ts", "tools/art-bake/pack-manifest.json"
P = [
 ("R1 the rock casts a shadow on the grass again", GR, "if (rd >= 0) return grassCell(c, x, y);", 'if (rd >= 0) return -holes(mask, u - 0.08, v - 0.1) < 0 ? ["grass", 0] : grassCell(c, x, y);', LOOK),
 ("R2 a darker south face on the rock again", GR, 'if (crack) return ["stone", 1];', 'if (crack || -holes(mask, u, v + 0.16) + jit >= 0) return ["stone", 1];', LOOK),
 ("R3 smooth form lighting on the rock fill", GR, 'return ["stone", 3];', 'return ["stone", 2 + Math.floor(3 * pfbm(X, Y, 8, 66, 3))];', LOOK),
 ("R4 a 2 px contact line", GR, "if (out(1, 0) || out(-1, 0)", "if (rd > -0.06 || out(1, 0) || out(-1, 0)", LOOK),
 ("R5 no dark contact", GR, '|| out(0, -1)) return ["stone", 0];', '|| out(0, -1)) return ["stone", 3];', LOOK),
 ("R6 the 16 px slabs back (staggered rows, wobbled seams)", GR, "const crack = Math.abs(pv(X, Y, 4, 64) - 0.5) < 0.03", "const wy = Y + 4 * (pv(X, Y, 8, 65) - 0.5);\n  const wx = X + (Math.floor(wy / 16) % 2) * 8 + 4 * (pv(X, Y, 8, 61) - 0.5);\n  const crack = wx % 16 < 1 || wy % 16 < 1 || Math.abs(pv(X, Y, 4, 64) - 0.5) < 0.03", LOOK),
 ("R7 a straight 8 px seam grid", GR, "&& pv(X, Y, 8, 67) > 0.45;", "&& pv(X, Y, 8, 67) > 0.45 || X % 8 < 1 || Y % 8 < 1;", LOOK),
 ("R8 facets tiled as a checkerboard", GR, "if (pfbm(X, Y, 8, 66, 2) > 0.72)", "if ((Math.floor(X / 8) + Math.floor(Y / 8)) % 2 === 0)", LOOK),
 ("L1 a darker grass under the bloom", GR, 'if (g[0] !== "grass") return g;', 'if (g[0] !== "grass") return g;\n  if (g[1] > 0 && !flower(c, x, y)) return ["grass", g[1] - 1];', LOOK),
 ("L2 2 x 2 blossoms", GR, "if (flower(c, x, y)) return", "if (flower(c, x, y) || flower(c, wrap(c, x - 1), y) || flower(c, x, wrap(c, y - 1)) || flower(c, wrap(c, x - 1), wrap(c, y - 1))) return", LOOK),
 ("L3 one mark per 4 px cell, jittered", GR, "=> h(c, x, y, 71) >", "=> (x % (4 * c.k) === Math.floor(h(c, Math.floor(x / (4 * c.k)), Math.floor(y / (4 * c.k)), 72) * 4 * c.k) && y % (4 * c.k) === Math.floor(h(c, Math.floor(x / (4 * c.k)), Math.floor(y / (4 * c.k)), 73) * 4 * c.k)) || 0 * h(c, x, y, 71) >", LOOK),
 ("L4 marks on a plain 4 px grid", GR, "&& bud(c, x, y, 1);", "&& bud(c, x, y, 1) || (x % 4 === 0 && y % 4 === 0);", LOOK),
 ("L5 sparse marks", GR, "1.3 - 1.4 * pfbm(", "1.3 - 0.4 * pfbm(", LOOK),
 ("L6 the lawn's specks rewritten as petals", GR, "const g = grassCell(c, x, y);", 'const g0 = grassCell(c, x, y);\n  const g = g0[0] === "grass" ? g0 : (["petal_pink", 1] as const);', LOOK),
 ("L7 the bed adds its own fl_white", GR, 'h(c, x, u, 74) < 0.3 && free(c, x, y, 0, 1)) return ["petal_pink", 1];', 'h(c, x, u, 74) < 0.3 && free(c, x, y, 0, 1)) return ["fl_white", 0];', LOOK),
 ("L8 a twin on every flower (3 px marks)", GR, "if (flower(c, l, y) && bud(c, l, y, 2) && h(c, l, y, 74) > 0.6 && free(c, x, y, 1, 0))", "if (flower(c, l, y))", LOOK),
 ("O1 stamped leaves on the crown", OK, "return { sprite: canvasSprite(c), k,", 'c.step.forEach((s, i) => (c.mat[i] === "leaf" ? (c.step[i] = 4) : 0));\n  return { sprite: canvasSprite(c), k,', LOOK),
 ("O2 six sphere-lit masses for a crown", OK, 'area(c, crown, "leaf", (x, y) => {', 'for (const [mx, my, mr] of [[0, -0.55, 0.5], [-0.52, -0.2, 0.46], [0.5, -0.25, 0.48], [0.02, 0.06, 0.52], [-0.45, 0.52, 0.44], [0.48, 0.5, 0.45]] as const) {\n    area(c, (x, y) => Math.hypot((x - cx) / rx - mx, (y - cy) / ry - my) <= mr, "leaf", (x, y) => 0.14 + 0.44 * Math.max(0, 1 - Math.hypot((x - cx) / rx - mx + 0.3 * mr, (y - cy) / ry - my + 0.3 * mr) / mr));\n  }\n  area(c, () => false, "leaf", (x, y) => {', LOOK),
 ("O3 sphere lighting over the one crown", OK, "return 0.6;", "return 0.2 + 0.5 * Math.max(0, 1 - Math.hypot((x - cx) / rx + 0.3, (y - cy) / ry + 0.3));", LOOK),
 ("O4 the crown darker than the bush", OK, "if (n > 0.66 && ny < 0.3) return 0.75;", "if (n > 0.66 && ny < 0.3) return 0.55;\n    if (n > 0) return 0.42;", LOOK),
 ("O5 a plain round crown, no lobes", OK, "const lob = 1 + 0.08 * Math.cos(ang * 5 + seed)", "const lob = 1 + 0 * Math.cos(ang * 5 + seed)", LOOK),
 ("O6 the trunk stops under the crown", OK, "rect(c, ox - tw, oy - 22 * sc,", "rect(c, ox - tw, oy - 9 * sc,", LOOK),
 ("O7 the oak canvas taller", OK, "const bh = 58 * sc + 6;", "const bh = 62 * sc + 6;", LOOK),
 ("M1 the manifest keeps the old oak-400 pixels", MF, '"rgbaSha256": "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4"', '"rgbaSha256": "43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0"', PACK),
 ("M2 the manifest keeps the old ground file bytes", MF, '"pngSha256": "1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94"', '"pngSha256": "ce5672570095de2200552576acb8a8816f14f7c3984bd4ad043f92d21da947ba"', PACK),
 ("Q1 the bloom's left neighbour read with ??", GR, "const l = wrap(c, x - 1);", "const l = wrap(c, x - 1) ?? 0;", FENCE),
 ("Q2 the oak's crown turn read with ??", OK, "const tilt = rs.random() * 2 * Math.PI;", "const tilt = (rs.random() ?? 0) * 2 * Math.PI;", FENCE),
]
anchors = [p[2] for p in P]
assert not [(a, b) for a in anchors for b in anchors if a != b and a in b], "an anchor is a substring of another"
caught = 0
for name, path, old, new, tests in P:
    src = open(path).read()
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "w").write(src.replace(old, new))
    try:
        r = subprocess.run(["node", "--test", *tests], capture_output=True, text=True)
    finally:
        open(path, "w").write(src)
    hit = r.returncode != 0
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
