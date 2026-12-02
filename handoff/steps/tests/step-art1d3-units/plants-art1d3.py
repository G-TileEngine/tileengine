#!/usr/bin/env python3
"""ART1d3 plants: each edit alone must make tests/tools/art1d3-units.test.ts fail, or, for the law-12 `??` plants, ART1c1's
tests/tools/art1c1-stamps-bush.test.ts (on main), whose last test is the `??` fence for all of tools/art-bake. Run from the repo root
on a clean ART1d3 tree."""
import subprocess, sys
TEST, FENCE_TEST = "tests/tools/art1d3-units.test.ts", "tests/tools/art1c1-stamps-bush.test.ts"
BAKE, UN, SP, ST = ("tools/art-bake/" + p for p in ("bake.ts", "recipes/units.ts", "sprite.ts", "stamps-unit.ts"))
P = [
 ("T1 the knight's scale changed", UN, "const k = (tile / 32) * 1.4;", "const k = (tile / 32) * 1.45;"),
 ("T2 the 48 px knight's foot moved", UN, "tile === 48 ? 27 : 19", "tile === 48 ? 26 : 19"),
 ("T3 the knight canvas one row short", UN, '? 0 : y + 1)', '? 0 : y)'),
 ("T4 the team colour steps shifted", UN, "[`team_${team}`, i] as const", "[`team_${team}`, i + 1] as const"),
 ("T5 the blue knight baked in red", BAKE, 'knight(tile, "blue")', 'knight(tile, "red")'),
 ("T6 a gold legend step changed", UN, 'y: ["gold", 1]', 'y: ["gold", 2]'),
 ("T7 a plume legend step changed", UN, 'a: ["plume", 0]', 'a: ["plume", 1]'),
 ("T8 a leather legend step changed", UN, 'L: ["leather", 1]', 'L: ["leather", 2]'),
 ("T9 the knight's shadow changed", UN, '["e", 0.6, -0.4, 8.6, 2.6]', '["e", 0.6, -0.4, 8.6, 2.5]'),
 ("T10 the knight canvas one pixel narrow", UN, "at(grid, 0).length / k", "(at(grid, 0).length - 1) / k"),
 ("T11 the legs lighter", UN, "ny > 0.75 ? 0.15", "ny > 0.7 ? 0.15"),
 ("T12 the torso narrower", UN, "ellipse(c, CX, FY - 10, 4.8, 4.8, shirt,", "ellipse(c, CX, FY - 10, 4.7, 4.8, shirt,"),
 ("T13 the arms thinner", UN, "CX + sd * 4.8, FY - 9.5, 1.5, 3", "CX + sd * 4.8, FY - 9.5, 1.4, 3"),
 ("T14 the head lighter", UN, "0.25 + 0.75 * sphere(nx, ny)", "0.3 + 0.7 * sphere(nx, ny)"),
 ("T15 the boy's hair narrower", UN, 'FY - 18, 3.9, 2.6, "hair"', 'FY - 18, 3.8, 2.6, "hair"'),
 ("T16 the face one pixel high", UN, "(FY - 15.4) * c.k", "(FY - 15.0) * c.k"),
 ("T17 the face drawn outside the skin", UN, 'FACE_LEG, false, 0, "skin");', "FACE_LEG, false, 0);"),
 ("T18 the hat one pixel high", UN, "(FY - 15.6) * c.k", "(FY - 15.0) * c.k"),
 ("T19 the farmer's straw kept under the hat", UN, 'c.mat[i] === "straw"', 'c.mat[i] === "none"'),
 ("T20 the farmer's brim one pixel low", UN, 'FY - 18.2, 7.2', 'FY - 17.2, 7.2'),
 ("T21 the farmer in a green shirt", UN, 'body(c, "shirt_red")', 'body(c, "shirt_green")'),
 ("T22 the hat's band step changed", UN, '{ b: ["leather", 1] }', '{ b: ["leather", 2] }'),
 ("T23 place() keep inverted", SP, "at(c.mat, p) !== keep", "at(c.mat, p) === keep"),
 ("T24 one knight grid pixel changed", ST, "\n...................db.................\n", "\n...................da.................\n"),
 ("T25 one face grid pixel changed", ST, "\nKekkkek\n", "\nKekkkEk\n"),
 ("T26 one hat grid pixel changed", ST, "\n.....444333322.....\n", "\n.....444333332.....\n"),
 ("T27 the eye legend step changed", ST, 'e: ["hair", 0]', 'e: ["hair", 1]'),
 ("T28 the units baked before the houses", BAKE, "...HOUSES, ...UNITS }", "...UNITS, ...HOUSES }"),
 ("T29 the boy baked as the farmer", BAKE, "knight: (tile: Tile) => knight(tile, \"blue\"), boy, farmer", "knight: (tile: Tile) => knight(tile, \"blue\"), boy: farmer, farmer"),
 ("T30 the face width read with a ?? default", UN, "at(grid, 0).length / 2", '(grid[0] ?? "").length / 2', FENCE_TEST),
 ("T31 the hat width read with a ?? default", UN, "at(hat, 0).length / 2", '(hat[0] ?? "").length / 2', FENCE_TEST),
 ("T32 the knight width read with a ?? default", UN, "at(grid, 0).length / k", '(grid[0] ?? "").length / k', FENCE_TEST),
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
