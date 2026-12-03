#!/usr/bin/env python3
"""ART2 Cleric-neck plants (CEO idle eye pass, 3 Dec 13:15 London; UX's neck rule): each edit alone must make
tests/tools/art2-cleric-neck.test.ts (with ART2b3's, ART2b2's and ART2a's tests) fail, or, for the law-12 `??` plant, ART1c1's
tests/tools/art1c1-stamps-bush.test.ts (on main), the `??` fence for all of tools/art-bake. Run from the repo root on a clean
step-art2-cleric-neck tree. Code plants run without ART2a's master-copy test ("SKIP"), so the shipped tests must catch them
themselves; the manifest plants run with it. No anchor is a substring of another (checked below)."""
import subprocess, sys
TESTS = ["tests/tools/art2-cleric-neck.test.ts", "tests/tools/art2b3-wolf.test.ts", "tests/tools/art2b2-folk.test.ts", "tests/tools/art2-pack.test.ts"]
FENCE_TEST = "tests/tools/art1c1-stamps-bush.test.ts"
FK, MF = "tools/art-bake/recipes/folk.ts", "tools/art-bake/pack-manifest.json"
SKIP = ["--test-skip-pattern", "master copy"]
COLLAR = '\n  { name: "collar", layer: "outer", ramp: "wall:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: -8.4, rx: 4.6, ry: 2.2, rz: 4 } },'
P = [
 ("N1 the collar (the yoke) back", FK, 'tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),', 'tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),' + COLLAR, SKIP),
 ("N2 the neckline a row under the chin", FK, "lv: [[40,", "lv: [[38.6,", SKIP),
 ("N3 a flat neckline wider than the jaw", FK, "[[40, 2.6,", "[[40, 5.6,", SKIP),
 ("N4 a thin neckline in the side view", FK, "2.6, 3.6]", "2.6, 1.2]", SKIP),
 ("N5 the shoulders not sloped up to the jaw", FK, "[37, 6, 4.4]", "[37, 2.8, 4.4]", SKIP),
 ("M1 the manifest's cleric pixels", MF, '"rgbaSha256": "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0"', '"rgbaSha256": "3dafab77e6a4d4af2e9590d65535326c4f079802475b725c65caad52c35d4e89"'),
 ("M2 the manifest's cleric file bytes", MF, '"pngSha256": "3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5"', '"pngSha256": "b4538797826a9b5e95eeb1ac4960b0a580445d5f522541a043de9a108a5bbe5e"'),
 ("Q1 the robe's ramp read with ??", FK, 'name: "robe", layer: "outer", ramp: "wall:5",', 'name: "robe", layer: "outer", ramp: "wall:5" ?? "",', FENCE_TEST),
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
