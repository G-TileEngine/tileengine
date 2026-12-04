#!/usr/bin/env python3
"""ART2b4 walks plants: each edit alone must make tests/tools/art2b4-walks.test.ts, art2b2-folk.test.ts, art2b3-wolf.test.ts,
art2-robe-family.test.ts, art2-cleric-neck.test.ts or art2-pack.test.ts fail, or, for the law-12 `??` plant, ART1c1's
tests/tools/art1c1-stamps-bush.test.ts (the `??` fence for all of tools/art-bake). Run from the repo root on a clean ART2b4 tree.
Code plants run without ART2a's master-copy test ("SKIP"), so the shipped tests must catch them themselves; the manifest plants
run with it. No anchor is a substring of another (checked below)."""
import subprocess, sys
TESTS = ["tests/tools/art2b4-walks.test.ts", "tests/tools/art2b2-folk.test.ts", "tests/tools/art2b3-wolf.test.ts", "tests/tools/art2-robe-family.test.ts", "tests/tools/art2-cleric-neck.test.ts", "tests/tools/art2-pack.test.ts"]
FENCE_TEST = "tests/tools/art1c1-stamps-bush.test.ts"
WK, PK, MF = "tools/art-bake/walk.ts", "tools/art-bake/pack.ts", "tools/art-bake/pack-manifest.json"
SKIP = ["--test-skip-pattern", "master copy"]
P = [
 ("W1 the walk clips at 100 ms", PK, "export const WALK_MS = 150;", "export const WALK_MS = 100;", SKIP),
 ("W2 the walk clips one cell late", PK, "FACINGS.length * (i + 1) + f)", "FACINGS.length * (i + 1) + f + 1)", SKIP),
 ("W3 the sheet one row short", PK, "rows: FRAMES + 1 }", "rows: FRAMES }", SKIP),
 ("W4 no idle-left clip", PK, "const idle = FACINGS.map(", "const idle = FACINGS.slice(0, 3).map(", SKIP),
 ("W5 a 3-frame walk", WK, "export const FRAMES = 4;", "export const FRAMES = 3;", SKIP),
 ("W6 left and right swapped in the sheet", WK, '["down", "up", "right", "left"];', '["down", "up", "left", "right"];', SKIP),
 ("W7 the idle row drawn mid-stride", WK, "...FACINGS.map((facing) => view(u, facing))", "...FACINGS.map((facing) => view(pose(u, (j) => frameOf(u)(j, 0)), facing))", SKIP),
 ("W8 the arms swing", WK, "return { ...j, ...leg(j, \"R\"", "return { ...j, elbowR: bone(get(j, \"shR\"), 0.6, 1.6, SK.UPPER), ...leg(j, \"R\"", SKIP),
 ("W9 the head bobs", WK, "...leg(j, \"L\", at(s, 2) - FAR, at(s, 3)) };", "...leg(j, \"L\", at(s, 2) - FAR, at(s, 3)), head: [0, 46.4, 0.6] };", SKIP),
 ("W10 the standing foot sunk into the ground", WK, "SK.ANKLE_Y + lift - at(hip, 1)", "SK.ANKLE_Y - 0.6 + lift - at(hip, 1)", SKIP),
 ("W11 the knee bent backward", WK, "(a * dz - h * dy) / reach", "(a * dz + h * dy) / reach", SKIP),
 ("W12 the shin a bone too long", WK, "z - at(knee, 2), SK.SHIN)", "z - at(knee, 2), SK.SHIN + 0.4)", SKIP),
 ("W14 no stride", WK, "export const STRIDE = 4.4;", "export const STRIDE = 0;", SKIP),
 ("W15 the left drawn unturned", WK, "const a = unitView(t, \"side\");", "const a = unitView(u, \"side\");", SKIP),
 ("W16 the left's eyes on the back of the head", WK, "at(right, mirror(i)) && at(a.mat, i) !== null ? 0 :", "false ? 0 :", SKIP),
 ("W17 the turned ellipses keep their depth", WK, "dx: -s.dx, ...(s.dz === undefined ? {} : { dz: -s.dz })", "dx: -s.dx", SKIP),
 ("W18 the line rows not turned", WK, "return { ...s, a: turn(s.a), b: turn(s.b) };", "return s;", SKIP),
 ("W19 the slab offsets not turned", WK, "{ ...s, oz: -s.oz }", "{ ...s, oz: s.oz }", SKIP),
 ("W20 the hood's face hole not turned", WK, "-at(g.hole, 3)]", "at(g.hole, 3)]", SKIP),
 ("W21 the Wolf paces (the hind-right with the front-right)", WK, '...hind("R", at(p, 0), at(p, 1))', '...hind("R", at(p, 2), at(p, 3))', SKIP),
 ("W22 the Wolf's paws never lift", WK, "export const FLEX = 0.8;", "export const FLEX = 0;", SKIP),
 ("W23 the Wolf's legs stretch", WK, "* Math.sin(th), len);", "* Math.sin(th), len + 0.5);", SKIP),
 ("W24 the Wolf walks on the humanoid cycle", WK, "(u.rig === QUAD ? quadFrame : bipedFrame)", "(u.rig === QUAD ? bipedFrame : bipedFrame)", SKIP),
 ("W25 the units' sheets back to the idle 3 cells", PK, "const sheet = walkSheet(u);", "const sheet = { ...walkSheet(u), w: 108 };", SKIP),
 ("W26 the trailing heel flat at contact (a front cell frozen on the stand)", WK, "export const HEEL = 1.1;", "export const HEEL = 0;", SKIP),
 ("W27 the far leg not set back (the side contacts repeat)", WK, "export const FAR = 1.0;", "export const FAR = 0;", SKIP),
 ("W28 the swing foot parked under the robe at z 0", WK, "[PASS, 0, -PASS, LIFT], [-STRIDE, HEEL, STRIDE, 0], [-PASS, LIFT, PASS, 0]]", "[0, 0, 0, LIFT], [-STRIDE, HEEL, STRIDE, 0], [0, LIFT, 0, 0]]", SKIP),
 ("M1 the manifest's wolf pixels", MF, '"rgbaSha256": "b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396"', '"rgbaSha256": "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946"'),
 ("M2 the manifest's knight file bytes", MF, '"pngSha256": "341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1"', '"pngSha256": "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"'),
 ("Q1 a walk joint read with ??", WK, "const v = j[name];", "const v = j[name] ?? [0, 0, 0];", FENCE_TEST),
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
