#!/usr/bin/env python3
"""F3b plants: 32. Each edit alone must make tests/tools/f3b-pack.test.ts fail. Run from the repo root on a clean F3b tree; it must print 32/32 caught and exit 0. Every file is restored after each plant. P: text edits (old must appear once). F: file plants (QA Q-QA1 #4b, #4c)."""
import os, subprocess, sys
P = [
 ("R1 a corner counts without both edges", "src/editor/stage/retile.ts", "((m & a) !== 0 && (m & b) !== 0 ? m : m & ~bit)", "((m & a) !== 0 ? m : m & ~bit)"),
 ("R2 an off-map neighbour is not the same terrain", "src/editor/stage/retile.ts", "return out || typeAt(x, y) === type ? m | bit : m;", "return !out && typeAt(x, y) === type ? m | bit : m;"),
 ("R3 the raw mask is used, not its blob47 form", "src/editor/stage/retile.ts", "=== 0 ? MASKS.indexOf(blob(mask))", "=== 0 ? MASKS.indexOf(mask)"),
 ("R4 a map with no tileset layer is copied", "src/editor/stage/retile.ts", "  if (!list(map[\"layers\"]).some(fit)) return map;", "  if (!list(map[\"layers\"]).some(fit)) return { ...map };"),
 ("R5 every tile type uses variant 1", "src/editor/stage/retile.ts", "MASKS.indexOf(blob(mask)) : 0;", "MASKS.indexOf(blob(mask)) : 1;"),
 ("G1 a non-edge terrain with 47·v cells is let through", "tools/project/pack-template.ts", 'need(t["masks"].length !== 1 || cells % 47 !== 0,', "need(true,"),
 ("G2 no PNG sha256 check", "tools/project/pack-template.ts", 'need(sha(png) === row["pngSha256"],', "need(true,"),
 ("G3 an unknown manifest row is taken", "tools/project/pack-template.ts", 'KNOWN.includes(stem(row["file"]))', "true"),
 ("G4 a missing manifest row is not refused", "tools/project/pack-template.ts", 'need(made.some(([, meta]) => meta["name"] === name),', "need(true,"),
 ("G5 the template keeps the 16 px fallback", "tools/project/pack-template.ts", ", tileSize: 32 };", " };"),
 ("G6 the pond loses its anim clip", "tools/project/pack-template.ts", 'return { logic, anim: clip["name"] };', "return { logic };"),
 ("G7 path, stone and bloom get logic", "tools/project/pack-template.ts", 'const PAINT: Readonly<Record<string, string>> = { grass: "floor", pond: "water", rock: "wall-block" };', 'const PAINT: Readonly<Record<string, string>> = { grass: "floor", path: "floor", pond: "water", rock: "wall-block" };'),
 ("G8 the Crate gets a sprite", "tools/project/pack-template.ts", '"units/unit_01JDAN00000000000000000007.json": "merchant-32" };', '"units/unit_01JDAN00000000000000000007.json": "merchant-32", "units/unit_01JDAN00000000000000000006.json": "merchant-32" };'),
 ("G9 the shadow key is not stored", "tools/project/pack-template.ts", '...(row["shadow"] === undefined ? {} : { shadow: shadowOf(row) }), ', ""),
 ("D1a tileSizeDefault raised with tileSize stored", "src/project/load/read-project.ts", 'Object.hasOwn(settings, "tileSize") ? [] :', "false ? [] :"),
 ("D1b tileSizeDefault detail changed", "src/project/load/read-project.ts", "'{\"used\":16}'", "'{\"used\":32}'"),
 ("H1 the ground tileset is not a used id", "tools/maker/asset-check.ts", '  for (const layer of layers) used.add(isObj(layer) && typeof layer["tileset"] === "string" ? layer["tileset"] : "");\n', ""),
 ("H2 a unit sprite is not a used id", "tools/maker/asset-check.ts", '  for (const doc of Object.values(files)) used.add(isObj(doc) && typeof doc["sprite"] === "string" ? doc["sprite"] : "");\n', ""),
 ("U1 picture cells keep words and fill", "tools/maker/stage.ts", 'bare = pics !== "" && glyph === "" ? " pic-on" : "";', 'bare = "";'),
 ("U2 Simple blocks ignored", "tools/maker/stage.ts", 'const pics = sess.simple ? "" : cellPictures(', "const pics = cellPictures("),
 ("U3 Simple blocks starts On", "tools/maker/stage.ts", "gridOn: true, simple: false,", "gridOn: true, simple: true,"),
 ("U4 the View meta never says Simple blocks on", "tools/maker/tool-bar.ts", 'host.simple ? "Simple blocks on" : "Simple blocks off"', '"Simple blocks off"'),
 ("U5 no Simple blocks switch in View", "tools/maker/stage.ts", '${seg("Simple blocks", sess.simple, "s:simple")}', ""),
 ("U6 the chip swatch is 32 px", "tools/maker/map-pictures.ts", "const SWATCH = 28;", "const SWATCH = 32;"),
 ("U7 the chip swatch uses mask 0", "tools/maker/map-pictures.ts", "tileFor(meta, type, 255)", "tileFor(meta, type, 0)"),
 ("U8 chips drop the picture", "tools/maker/tool-bar.ts", 'chip.pic === "" ?', "true ?"),
 ("W1 a paint stroke is not re-tiled", "tools/maker/stage.ts", 'sess.draft = retile(paintCells(map, [cell], sess.painting), got.parsed["project.json"]);', "sess.draft = paintCells(map, [cell], sess.painting);"),
 ("W2 a resize is not re-tiled", "tools/maker/rooms.ts", '[mapPath]: retile(sized.map, bag["project.json"])', "[mapPath]: sized.map"),
 ("Qa a byte edited in the generated project.json", "data/templates/demo.tileproj/project.json", '"tileSize": 32', '"tileSize": 33'),
 ("Qb2 a pack manifest entry changed without regenerating", "tools/art-bake/pack-manifest.json", '"x": 40,\n    "y": 58,', '"x": 40,\n    "y": 57,'),
]
F = [
 ("Qb1 a pack PNG changed without regenerating", "tools/art-bake/pack/oak-400-32.png", b"\x00"),
 ("Qc a stray extra file in the template folder", "data/templates/demo.tileproj/units/stray.json", None),
]
TESTS = ["tests/tools/f3b-pack.test.ts"]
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
for name, path, tail in F:
    had = os.path.exists(path)
    src = open(path, "rb").read() if had else None
    assert (tail is None) != had, name
    open(path, "wb").write(src + tail if had else b"{}\n")
    try:
        hit = run()
    finally:
        if had:
            open(path, "wb").write(src)
        else:
            os.remove(path)
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
total = len(P) + len(F)
print(f"{caught}/{total} caught")
sys.exit(0 if caught == total else 1)
