#!/usr/bin/env python3
"""ART2 robe-family plants: each edit alone must make tests/tools/art2-robe-family.test.ts, art2-cleric-neck.test.ts,
art2b3-wolf.test.ts, art2b2-folk.test.ts or art2-pack.test.ts fail, or, for the law-12 `??` plant, ART1c1's
tests/tools/art1c1-stamps-bush.test.ts (the `??` fence for all of tools/art-bake). Run from the repo root on a clean robe-family
tree. Code plants run without ART2a's master-copy test ("SKIP"), so the shipped tests must catch them themselves; the manifest
plants run with it. No anchor is a substring of another (checked below)."""
import subprocess, sys
TESTS = ["tests/tools/art2-robe-family.test.ts", "tests/tools/art2-cleric-neck.test.ts", "tests/tools/art2b3-wolf.test.ts", "tests/tools/art2b2-folk.test.ts", "tests/tools/art2-pack.test.ts"]
FENCE_TEST = "tests/tools/art1c1-stamps-bush.test.ts"
FK, MF = "tools/art-bake/recipes/folk.ts", "tools/art-bake/pack-manifest.json"
SKIP = ["--test-skip-pattern", "master copy"]
P = [
 ("R1 the Knight's surcoat to the knee", FK, '"steel:5", 1, 7.2, 1.6, 11, 7)', '"steel:5", 1, 7.2, 12, 11, 7)', SKIP),
 ("R2 the Archer's cloak to the shin", FK, "0.9, 6.2, 1.6, 12.5, 8)", "0.9, 6.2, 8, 12.5, 8)", SKIP),
 ("R3 the Villager's tunic to the knee", FK, "0.82, 6.2, 1.6, 8.6, 6)", "0.82, 6.2, 12, 8.6, 6)", SKIP),
 ("R4 the Merchant's coat to the knee", FK, "[1.6, 9.4, 6.4]", "[12, 9.4, 6.4]", SKIP),
 ("R5 the Knight's sleeves to the elbow", FK, '"steel:5", "sh*", "hand*", 2.6, 3.2, 0, 0.82)', '"steel:5", "sh*", "hand*", 2.6, 3.2, 0, 0.45)', SKIP),
 ("R6 the Archer's sleeves thinner than the arm", FK, '"leather:3", "sh*", "hand*", 2.6, 3.4, 0, 0.82)', '"leather:3", "sh*", "hand*", 1.6, 1.6, 0, 0.82)', SKIP),
 ("R7 the Merchant without sleeves", FK, 'tube("sleeves", "outer", "shirt_red:4", "sh*", "hand*", 2.6, 2.6, 0, 0.82),', "", SKIP),
 ("R8 the Villager's sleeves short", FK, '"shirt_green:4", "sh*", "hand*", 2.4, 3.2, 0, 0.82)', '"shirt_green:4", "sh*", "hand*", 2.4, 3.2, 0, 0.5)', SKIP),
 ("N1 the neckline a row under the chin", FK, "const NECK: Level = [40,", "const NECK: Level = [38.6,", SKIP),
 ("N2 a flat neckline wider than the jaw", FK, "2.6, 3.8];", "5.6, 3.8];", SKIP),
 ("N3 the shoulders not sloped up to the jaw", FK, "[37, slope, 4.4]", "[37, 2.6, 4.4]", SKIP),
 ("N4 the Merchant's coat a row under the chin", FK, "lv: [NECK, [37, 6.7, 4.4]", "lv: [[38.6, 2.6, 3.8], [37, 6.7, 4.4]", SKIP),
 ("O1 the orb against the shoulder", FK, "dx: 4.15, dy: 7.625", "dx: 2.4, dy: 6", SKIP),
 ("O2 the orb casts a shadow", FK, '{ name: "orb", layer: "hat",', '{ name: "orb", layer: "hat", cast: true,', SKIP),
 ("O3 the orb back in wall:5, not glow", FK, 'ramp: "glow:2"', 'ramp: "wall:5"', SKIP),
 ("O4 an orb on both shoulders", FK, 'at: "shR"', 'at: "sh*"', SKIP),
 ("O5 the orb held", FK, '"orb", layer: "hat", ramp', '"orb", layer: "held", ramp', SKIP),
 ("O6 the glow exception spread to the Merchant's book", FK, 'tome("pages", "straw:4", 13, 28, 32),', 'tome("pages", "glow:2", 13, 28, 32),', SKIP),
 ("O7 the orb front-only with a hole (ruling A)", FK, '"glow:2", shape: { k: "ell"', '"glow:2", face: "front", hole: [0, 0, 1, 1], shape: { k: "ell"', SKIP),
 ("B1 the book down on the shoulder", FK, "(45.5 - row) / SCALE", "(43 - row) / SCALE", SKIP),
 ("B2 a brown rectangle, no pages", FK, '({ name, layer: "hat", ramp, shape: { k: "line"', '({ name, layer: "hat", ramp: "pants:3", shape: { k: "line"', SKIP),
 ("B3 the book without its spine", FK, 'tome("spine", "pants:3", 11, 30, 30, 13),', "", SKIP),
 ("B4 the book held", FK, 'layer: "hat", ramp, shape: { k: "line", a: [(a', 'layer: "held", ramp, shape: { k: "line", a: [(a', SKIP),
 ("B5 the side book into the body", FK, "(b - 42.5) / SCALE", "(b - 30) / SCALE", SKIP),
 ("B6 the pages one flat-topped block", FK, 'tome("pages", "straw:4", 10, 28, 29),', 'tome("pages", "straw:4", 10, 28, 32),', SKIP),
 ("B7 the book without the cover under it", FK, 'tome("cover", "pants:3", 14, 27, 33),', "", SKIP),
 ("H1 a flat villager hat", FK, "lv: [[56, 0.4, 0.4],", "lv: [[50, 4.8, 4.6],", SKIP),
 ("H2 a narrow hat brim", FK, "rx: 7.6, ry: 1.3, rz: 7.2", "rx: 4.4, ry: 1.3, rz: 4.4", SKIP),
 ("H3 the hat named the Archer's hood", FK, '{ name: "hat", layer: "hat", ramp: "petal_purple:2"', '{ name: "hood", layer: "hat", ramp: "petal_purple:2"', SKIP),
 ("H4 the hat floating over the head", FK, "[49.4, 4.8, 4.6]], oz: 0.2", "[52, 3, 3]], oz: 0.2", SKIP),
 ("A1 the apron under the coat", FK, 'name: "apron", layer: "outer"', 'name: "apron", layer: "under"', SKIP),
 ("K1 the Knight's tabard gone", FK, '{ name: "tabard", layer: "outer", ramp: "team_blue:4",', '{ name: "tabard", layer: "back", ramp: "team_blue:4",', SKIP),
 ("M1 the manifest's knight pixels", MF, '"rgbaSha256": "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b"', '"rgbaSha256": "93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff"'),
 ("M2 the manifest's merchant pixels", MF, '"rgbaSha256": "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b"', '"rgbaSha256": "a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5"'),
 ("Q1 the orb's depth read with ??", FK, "rz: 1.8, dz: -10.225 }", "rz: 1.8, dz: -10.225 ?? 0 }", FENCE_TEST),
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
