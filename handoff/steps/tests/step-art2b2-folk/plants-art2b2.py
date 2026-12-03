#!/usr/bin/env python3
"""ART2b2 plants: each edit alone must make tests/tools/art2b2-folk.test.ts or tests/tools/art2-pack.test.ts fail, or, for the
law-12 `??` plants, ART1c1's tests/tools/art1c1-stamps-bush.test.ts (on main), the `??` fence for all of tools/art-bake. Run from the
repo root on a clean ART2b2 tree. Code plants run without ART2a's master-copy test ("SKIP"), so the shipped test must catch them
itself; the manifest plants run with it. No anchor is a substring of another (checked below)."""
import subprocess, sys
TESTS = ["tests/tools/art2b2-folk.test.ts", "tests/tools/art2-pack.test.ts"]
FENCE_TEST = "tests/tools/art1c1-stamps-bush.test.ts"
BD, FK, PK, MF, GR = "tools/art-bake/body.ts", "tools/art-bake/recipes/folk.ts", "tools/art-bake/pack.ts", "tools/art-bake/pack-manifest.json", "tools/art-bake/ground.ts"
SKIP = ["--test-skip-pattern", "master copy"]
P = [
 ("C1 the thigh longer than skeleton5's", BD, "THIGH: 6.9,", "THIGH: 7.2,", SKIP),
 ("C2 the hips wider", BD, "HIP_W: 4.4,", "HIP_W: 4,", SKIP),
 ("C3 the model drawn at another scale", BD, "export const SCALE = 0.8;", "export const SCALE = 0.75;", SKIP),
 ("C4 the foot a row higher", BD, "foot: [18, 46] }", "foot: [18, 45] }", SKIP),
 ("C5 the side cell before the back", BD, '= ["front", "back", "side"];', '= ["front", "side", "back"];', SKIP),
 ("C6 the outer layer under the under-layer", BD, "under: 2, outer: 3,", "under: 3, outer: 2,", SKIP),
 ("C7 hair and hats under the body", BD, "hat: 4, held: 5", "hat: 1.5, held: 5", SKIP),
 ("C8 the knees bent less", BD, "- 0.01 - 6.65 * 6.65)", "- 0.01 - 6.6 * 6.6)", SKIP),
 ("C9 the shoulders higher", BD, "[d * SK.SH_W * w, 33, -0.4]", "[d * SK.SH_W * w, 33.5, -0.4]", SKIP),
 ("C10 the forearm the upper arm's length", BD, "bone(elbow, d * 0.3, 1.1, SK.FORE)", "bone(elbow, d * 0.3, 1.1, SK.UPPER)", SKIP),
 ("C11 a narrower head", BD, "rx: 5.2, ry: 5.6, rz: 5 }", "rx: 4.8, ry: 5.6, rz: 5 }", SKIP),
 ("C12 smaller hands", BD, "rx: 1.7, ry: 1.9 }", "rx: 1.2, ry: 1.9 }", SKIP),
 ("C13 the capsules not tapered", BD, "<= ra + (rb - ra) * t;", "<= ra;", SKIP),
 ("C14 the slab gap in every view", BD, 'const gap = view === "front" ? or(s.gap, 0) : 0;', "const gap = or(s.gap, 0);", SKIP),
 ("C15 the side offset in every view", BD, 'const oz = view === "side" ? or(s.oz, 0) : 0;', "const oz = or(s.oz, 0);", SKIP),
 ("C16 the side view uses the width", BD, 'const half = view === "side" ? a[2]', 'const half = view === "never" ? a[2]', SKIP),
 ("C19 the tabard notch runs the full length", BD, "y < b[0] + 1.3 ? s.notch", "y < a[0] + 1.3 ? s.notch", SKIP),
 ("C17 back-facing rows drawn in front", BD, "+ 3.5 : -1;", "+ 3.5 : ORDER[g.layer];", SKIP),
 ("C18 the arms not over the torso", BD, "? 2.5 : 0)", "? 0 : 0)", SKIP),
 ("C20 the left ellipse not mirrored", BD, '(side === "L" ? -s.dx : s.dx)', "(s.dx)", SKIP),
 ("C21 the hood opening in the back view", BD, 'const hole = view === "back" ? undefined : g.hole;', "const hole = g.hole;", SKIP),
 ("C22 the side hood opening not offset", BD, '(view === "side" ? hole[3] : 0)', "(0)", SKIP),
 ("C23 the light from the bottom", BD, "|| !inMask(n, x, y - 1);", "|| !inMask(n, x, y + 1);", SKIP),
 ("C24 the dark side 1 px", BD, " || !inMask(n, x + 2, y)", "", SKIP),
 ("C25 no contact shadow", BD, "- (cast ? 1 : 0);", ";", SKIP),
 ("C26 a part shadows itself", BD, "const cast = above > n", "const cast = above >= n", SKIP),
 ("C27 lines on the later part too", BD, "q >= 0 && q < n)", "q >= 0 && q !== n)", SKIP),
 ("C28 4 shading steps", BD, "p.hi - 2 + Math.max(shade, 0)", "p.hi - 3 + Math.max(shade, 0)", SKIP),
 ("C29 the outline from the first part", BD, ": at(ps, hit).mat;", ": at(ps, 0).mat;", SKIP),
 ("C30 one eye", BD, "[[-2.2, -3], [2.2, -3]]", "[[-2.2, -3]]", SKIP),
 ("C31 the visor without its T stem", BD, ", [-0.6, -3.2], [0.6, -3.2]]", "]", SKIP),
 ("C32 the cells reversed in the sheet", BD, "(y * w + v * CELL.w) * 4", "(y * w + (2 - v) * CELL.w) * 4", SKIP),
 ("C33 a bad garment ramp is baked", BD, "if (hi < 0) {", "if (false) {", SKIP),
 ("F1 the tabard without its hem notch", FK, "oz: 4.8, notch: 2.1 }", "oz: 4.8 }", SKIP),
 ("F21 the tabard flap not past the legs", FK, "lv: [[21.8, 6.2, 1.2], [11.8, 6.8, 1.2]], oz: 4.8", "lv: [[21.8, 6.2, 1.2], [11.8, 6.8, 1.2]], oz: 0", SKIP),
 ("F2 the helm casts no shadow", FK, 'name: "helm", layer: "hat", ramp: "steel:5", cast: true,', 'name: "helm", layer: "hat", ramp: "steel:5",', SKIP),
 ("F3 small pauldrons", FK, "rx: 4.2, ry: 3.2,", "rx: 2.4, ry: 3.2,", SKIP),
 ("F4 the knight with eyes, not a visor", FK, 'w: 1, skin: "skin:4", visor: true,', 'w: 1, skin: "skin:4", visor: false,', SKIP),
 ("F5 the archer mirrored", FK, 'w: 0.9, skin: "skin:4", visor: false, noMirror: true', 'w: 0.9, skin: "skin:4", visor: false, noMirror: false', SKIP),
 ("F6 a round hood", FK, "[0, 53.8, -4.2]", "[0, 50.5, -4.2]", SKIP),
 ("F7 the quiver on the chest", FK, 'ramp: "leather:3", face: "back", shape: { k: "line"', 'ramp: "leather:3", shape: { k: "line"', SKIP),
 ("F8 a hood with no face opening", FK, "hole: [-1.4, 3.8, 3.6, 2.6], ", "", SKIP),
 ("F9 a straight robe", FK, "[1.6, 14.5, 8.4]", "[1.6, 7.6, 8.4]", SKIP),
 ("F10 no shadow under the collar", FK, 'name: "collar", layer: "outer", ramp: "wall:5", cast: true,', 'name: "collar", layer: "outer", ramp: "wall:5",', SKIP),
 ("F11 a broad villager", FK, 'w: 0.82, skin: "skin:4"', 'w: 0.95, skin: "skin:4"', SKIP),
 ("F12 a narrow brim", FK, "rx: 14, ry: 1.6,", "rx: 8, ry: 1.6,", SKIP),
 ("F13 no shadow under the brim", FK, 'name: "brim", layer: "hat", ramp: "straw:4", cast: true,', 'name: "brim", layer: "hat", ramp: "straw:4",', SKIP),
 ("F14 the merchant's coat closed", FK, "[9.4, 8.2, 5.6]], gap: 2.6 }", "[9.4, 8.2, 5.6]] }", SKIP),
 ("F15 the hair over the eyes", FK, "dy: 3.2, rx: 5.6, ry: 3.6,", "dy: 2.2, rx: 5.6, ry: 3.6,", SKIP),
 ("F16 the back hair over the face", FK, 'name: "hairback", layer: "hat", ramp, face: "back",', 'name: "hairback", layer: "hat", ramp,', SKIP),
 ("F17 the knight's source unnamed", FK, 'from: "knight5 (ART1d3)"', 'from: "knight5"', SKIP),
 ("F18 the archer first", FK, "= [KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT];", "= [ARCHER, KNIGHT, CLERIC, VILLAGER, MERCHANT];", SKIP),
 ("F19 straight legs", FK, "3.2 + pad, 2.6 + pad", "3.2 + pad, 3.2 + pad", SKIP),
 ("F20 square shirt shoulders", FK, "SK.SH_W * w - 3.8, 3.6]", "SK.SH_W * w - 2.8, 3.6]", SKIP),
 ("P1 a faster idle", PK, "IDLE_MS = 150;", "IDLE_MS = 100;", SKIP),
 ("P2 the clips named by view alone", PK, "name: `idle-${facing}`", "name: `${facing}`", SKIP),
 ("P3 the sheet one column wide", PK, "grid: { columns: VIEWS.length, rows: 1 }", "grid: { columns: 1, rows: 1 }", SKIP),
 ("P4 the anchor off the foot", PK, "anchor: { x: CELL.foot[0], y: CELL.foot[1],", "anchor: { x: CELL.foot[0], y: CELL.h,", SKIP),
 ("P5 a smaller unit shadow", PK, 'shadow: [["e", 0, -0.3, 7, 2.4]]', 'shadow: [["e", 0, -0.3, 6, 2.4]]', SKIP),
 ("P6 every unit mirrored", PK, "noMirror: u.noMirror", "noMirror: false", SKIP),
 ("P7 the recipe named folk", PK, 'recipe: "body", name', 'recipe: "folk", name', SKIP),
 ("P8 the unit file not named by PACK_TILE", PK, "`pack/${u.name}-${PACK_TILE}.png`", "`pack/${u.name}.png`", SKIP),
 ("P9 the knight left out of the pack", PK, "for (const unit of FOLK.map(", "for (const unit of FOLK.slice(1).map(", SKIP),
 ("M1 the manifest's merchant source", MF, '"from": "farmer (ART1d3)"', '"from": "farmer"'),
 ("M2 the manifest's knight source", MF, '"from": "knight5 (ART1d3)"', '"from": "knight"'),
 ("G1 the one-frame throw for paths only", GR, 'if (kind !== "pond" && f !== 0) {', 'if (kind === "path" && f !== 0) {', SKIP),
 ("G2 the one-frame throw without its kind", GR, "`art-bake: ${kind} edges have one frame, not frame ${f}`", "`art-bake: edges have one frame`", SKIP),
 ("Q1 the body's default read with ??", BD, "(v === undefined ? d : v);", "(v ?? d);", FENCE_TEST),
 ("Q2 a folk ramp read with ??", FK, 'name: "crown", layer: "hat", ramp: "straw:4",', 'name: "crown", layer: "hat", ramp: "straw:4" ?? "",', FENCE_TEST),
 ("Q3 a unit row's name read with ??", PK, "name: u.name, from", 'name: u.name ?? "", from', FENCE_TEST),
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
