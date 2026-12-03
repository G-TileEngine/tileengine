#!/usr/bin/env python3
"""ART2b3 plants: each edit alone must make tests/tools/art2b3-wolf.test.ts (with ART2b2's and ART2a's tests) fail, or, for the
law-12 `??` plants, ART1c1's tests/tools/art1c1-stamps-bush.test.ts (on main), the `??` fence for all of tools/art-bake. Run from the
repo root on a clean ART2b3 tree. Code plants run without ART2a's master-copy test ("SKIP"), so the shipped tests must catch them
themselves; the manifest plant runs with it. No anchor is a substring of another (checked below)."""
import subprocess, sys
TESTS = ["tests/tools/art2b3-wolf.test.ts", "tests/tools/art2b2-folk.test.ts", "tests/tools/art2-pack.test.ts"]
FENCE_TEST = "tests/tools/art1c1-stamps-bush.test.ts"
BD, QD, WF, PK, MF = "tools/art-bake/body.ts", "tools/art-bake/quad.ts", "tools/art-bake/recipes/wolf.ts", "tools/art-bake/pack.ts", "tools/art-bake/pack-manifest.json"
SKIP = ["--test-skip-pattern", "master copy"]
P = [
 ("R1 longer front legs", QD, "FORE_UP: 6,", "FORE_UP: 6.6,", SKIP),
 ("R2 narrower hind legs", QD, "HIND_W: 3.4 }", "HIND_W: 2.8 }", SKIP),
 ("R3 the front legs not staggered", QD, "13, 7 - d]", "13, 7]", SKIP),
 ("R4 the hind legs not staggered", QD, "14, -7.5 + d]", "14, -7.5]", SKIP),
 ("R5 the hock not bent back", QD, "bone(hknee, 0, -2.8, QK.HIND_MID)", "bone(hknee, 0, 0, QK.HIND_MID)", SKIP),
 ("R6 the fore paw on the upper bone's length", QD, "bone(fknee, 0, 0.5, QK.FORE_LOW)", "bone(fknee, 0, 0.5, QK.FORE_UP)", SKIP),
 ("R7 the head lower", QD, "head: [0, 24, 10.6]", "head: [0, 22, 10.6]", SKIP),
 ("R8 shorter ears", QD, "[d * 3.2, 29.4, 9.2]", "[d * 3.2, 27.4, 9.2]", SKIP),
 ("R9 the tail held higher", QD, "tail1: [0, 7.6, -15.8]", "tail1: [0, 11.6, -15.8]", SKIP),
 ("R10 the face drawn in the back view", QD, 'name: "skull", layer: "hat", ramp: f, face: "front",', 'name: "skull", layer: "hat", ramp: f,', SKIP),
 ("R11 the muzzle over the skull", QD, 'tube("muzzle", "outer"', 'tube("muzzle", "hat"', SKIP),
 ("R12 the nape over the trunk", QD, 'name: "nape", layer: "back"', 'name: "nape", layer: "hat"', SKIP),
 ("R13 the body off the unit's fur ramp", QD, "const f = u.skin;", 'const f = "stone:3";', SKIP),
 ("R14 a thinner trunk", QD, "r: 4.4 * w }", "r: 3.6 * w }", SKIP),
 ("R15 the rig without its body", QD, "base: quadBody }", "base: () => [] }", SKIP),
 ("W1 a small ruff", WF, "rx: 6.6, ry: 6.2,", "rx: 3.6, ry: 6.2,", SKIP),
 ("W2 a grey ruff", WF, 'name: "ruff", layer: "outer", ramp: "wall:4"', 'name: "ruff", layer: "outer", ramp: "stone:5"', SKIP),
 ("W3 the ruff casts no shadow", WF, 'cast: true, shape: { k: "ell", at: "chest"', 'shape: { k: "ell", at: "chest"', SKIP),
 ("W4 a thin tail", WF, "ra: 1.6, rb: 2.8 }", "ra: 1.6, rb: 1.6 }", SKIP),
 ("W5 the tail drawn in front", WF, 'name: "tail", layer: "back", ramp: "stone:4", face: "back",', 'name: "tail", layer: "back", ramp: "stone:4",', SKIP),
 ("W6 a grey tail tip", WF, 'name: "tailtip", layer: "back", ramp: "wall:4"', 'name: "tailtip", layer: "back", ramp: "stone:4"', SKIP),
 ("W7 the wolf not mirrorable", WF, "visor: false, noMirror: false, rig: QUAD", "visor: false, noMirror: true, rig: QUAD", SKIP),
 ("W8 the nose in the back view", WF, 'ramp: "stone:2", face: "front",', 'ramp: "stone:2",', SKIP),
 ("W9 the wolf's source unnamed", WF, 'from: "new (UX)", w: 1', 'from: "new", w: 1', SKIP),
 ("W10 a pale wolf", WF, 'skin: "stone:4"', 'skin: "stone:5"', SKIP),
 ("B1 the rig's joints ignored", BD, "const j = u.rig.joints(u.w);", "const j = joints(u.w);", SKIP),
 ("B2 the rig's body ignored", BD, "[...u.rig.base(u), ...u.rows]", "[...mannequin(u), ...u.rows]", SKIP),
 ("B3 a missing joint without its row", BD, '${row} has no joint "${name}"', 'no joint "${name}"', SKIP),
 ("B4 the garment unnamed in the joint throw", BD, "const row = `garment \"${g.name}\"`;", "const row = `garment`;", SKIP),
 ("B5 the unit unnamed in the head throw", BD, '"head", `unit "${u.name}"`', '"head", `unit`', SKIP),
 ("B6 a notch of 0 cuts a slit (ART2b2 carry)", BD, " && s.notch !== 0 &&", " &&", SKIP),
 ("K1 the wolf left out of the pack", PK, ".concat(unitOf(WOLF))", "", SKIP),
 ("M1 the manifest's wolf file", MF, '"file": "pack/wolf-32.png"', '"file": "pack/wolf.png"'),
 ("Q1 a wolf radius read with ??", WF, "rx: 2.6, ry: 2.4 }", "rx: 2.6, ry: 2.4 ?? 1 }", FENCE_TEST),
 ("Q2 the rig's build read with ??", QD, "const w = u.w;", "const w = u.w ?? 1;", FENCE_TEST),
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
