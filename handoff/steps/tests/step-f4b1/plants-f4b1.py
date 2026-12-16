#!/usr/bin/env python3
"""F4b1 plants. Each edit alone must make one of the F4b1 tests fail. Run from the repo root on a clean F4b1 tree;
it must print N/N caught and exit 0. Every file is restored after each plant.
F = footprint live in the grid, C = the cast raster and per-chunk cast layer, S = the scene (cast overlays, foot shift, served pixels, cache),
O = Test's placed objects (objectsOf, pictures, board), D = demo data."""
import subprocess, sys
GR = "src/core/grid/grid.ts"; CA = "src/runtime/render/cast.ts"; WS = "src/runtime/scene/world-scene.ts"
OB = "tools/play-stage/objects.ts"; AR = "tools/play-stage/art.ts"; BO = "tools/play-stage/board.ts"
FX = "fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json"
P = [
 ("F1 footprint plays 1x1 again (only `at` is closed)", GR, "    for (let dc = 0; dc < fp.w; dc += 1) {\n      for (let dr = 0; dr < fp.h; dr += 1) {", "    for (let dc = 0; dc < 1; dc += 1) {\n      for (let dr = 0; dr < 1; dr += 1) {"),
 ("F2 the footprint grows down, not up", GR, "const at = { c: obj.at.c + dc, r: obj.at.r - dr };", "const at = { c: obj.at.c + dc, r: obj.at.r + dr };"),
 ("F3 a footprint off the map is not skipped (its in-map cells close)", GR, "    if (off) {\n      note(notices, \"footprintOffMap\", \"footprint off the map\", obj.at);\n      continue;\n    }", "    if (off) {\n      note(notices, \"footprintOffMap\", \"footprint off the map\", obj.at);\n    }"),
 ("F4 no footprintOffMap notice", GR, "note(notices, \"footprintOffMap\", \"footprint off the map\", obj.at);", "void 0;"),
 ("F5 a blocking overlap is not skipped", GR, "    if (cells.some((i) => held.has(i))) {", "    if (cells.some((i) => held.has(i)) && false) {"),
 ("F6 a non-blocking object closes its footprint", GR, "    if (obj.blocks !== true) continue;\n", ""),
 ("C1 shadows stack (no max-alpha merge)", CA, "|| (out.data[i + 3] ?? NO_ALPHA) >= alpha) {", ") {\n          out.data.set([...SHADE.ink, Math.min(SHADE.alphaMax, (out.data[i + 3] ?? NO_ALPHA) + alpha)], i);\n          continue;\n        }\n        if (false) {"),
 ("C2 cast strength 8/32 -> 12/32 (the contact strength)", CA, "export const CAST32 = 8;", "export const CAST32 = 12;"),
 ("C3 one layer for the whole map (no chunks)", CA, "const x = cx * CHUNK * tileW, y = cy * CHUNK * tileH, w = (Math.min(cols, (cx + 1) * CHUNK) - cx * CHUNK) * tileW, h = (Math.min(rows, (cy + 1) * CHUNK) - cy * CHUNK) * tileH;", "if (cx + cy > 0) {\n        continue;\n      }\n      const x = 0, y = 0, w = cols * tileW, h = rows * tileH;"),
 ("C4 every chunk gets a layer, even with no shadow in it", CA, "      if (near.length === 0) {\n        continue;\n      }\n", ""),
 ("C5 no pad: a shadow ending on a chunk edge misses the neighbour", CA, "const PAD = 1;", "const PAD = -40;"),
 ("C6 the cast layer drawn as a normal blend", CA, "x, y, op: \"multiply\" } });", "x, y } });"),
 ("S1 the cast layer drawn over the contact shadows", WS, "[...cast, ...contact", "[...contact, ...cast"),
 ("S2 objects drawn and cast from the at cell (no footprint shift)", WS, "(((o.footprint ?? ONE_TILE).w - 1) * world.tileW) / 2;", "0 * world.tileW;"),
 ("S3 the cast pixels are not served", WS, " ?? casts.get(id),", ","),
 ("S4 the cast layer rebuilt every frame", WS, "    if (castKey === world.objects && castAssets === world.assets) {", "    if (false) {"),
 ("S5 the cast layer never rebuilt after the first list", WS, "    castKey = world.objects;\n    castAssets = world.assets;\n    castRev += 1;", "    if (castKey !== null) {\n      return castList;\n    }\n    castKey = world.objects;\n    castAssets = world.assets;\n    castRev += 1;"),
 ("O5 a new objects array every frame (the cast layer and the scene cache rebuild each frame; the look never sets up)", BO, "objects: objectsWith(looks.objects),", "objects: [...looks.objects, ...placed],"),
 ("O1 Test draws no placed objects", BO, "const placed = objectsOf(body.map);", "const placed = objectsOf(null);"),
 ("O2 object pictures are not loaded", AR, "...objectAssets(map)", "...objectAssets(null)"),
 ("O3 the footprint is dropped when read", OB, "...(footprint === undefined ? {} : { footprint })", ""),
 ("O4 a footprint off the map is drawn", OB, "    if (c + (footprint?.w ?? ONE) > cols || r + ONE < (footprint?.h ?? ONE)) {", "    if (false) {"),
 ("D1 the demo house made blocking", FX, "\"at\": {\"c\": 3, \"r\": 6}, \"footprint\": {\"w\": 2, \"h\": 1}}", "\"at\": {\"c\": 3, \"r\": 6}, \"footprint\": {\"w\": 2, \"h\": 1}, \"blocks\": true}"),
 ("D2 the demo house 2x2 (roadmap L123: 2x1)", FX, "\"at\": {\"c\": 3, \"r\": 6}, \"footprint\": {\"w\": 2, \"h\": 1}}", "\"at\": {\"c\": 3, \"r\": 6}, \"footprint\": {\"w\": 2, \"h\": 2}}"),
]
TESTS = ["tests/core/grid.test.ts", "tests/runtime/render/f4b-cast.test.ts", "tests/tools/f4b1-objects.test.ts", "tests/tools/f3b-pack.test.ts"]
def run():
    return subprocess.run(["node", "--test", *TESTS], capture_output=True, text=True).returncode != 0
caught = 0
for name, path, old, new in P:
    src = open(path, "rb").read().decode("utf8")
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "wb").write(src.replace(old, new).encode("utf8"))
    try:
        hit = run()
    finally:
        open(path, "wb").write(src.encode("utf8"))
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
