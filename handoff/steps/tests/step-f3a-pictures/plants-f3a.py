#!/usr/bin/env python3
"""F3a plants: 24. Each edit alone must make tests/tools/f3a-pictures.test.ts fail. Run from the repo root on a clean F3a tree; it must print 24/24 caught and exit 0. Every file is restored after each plant."""
import subprocess, sys
P = [
 ("A1 no settings.tileSize falls back to 32, not 16", "tools/play-stage/art.ts", '{ w: TILE, h: TILE, from: "fallback" }', '{ w: 32, h: 32, from: "fallback" }'),
 ("A2 map.tile ignored", "tools/play-stage/art.ts", 'if (w !== undefined && h !== undefined) return { w, h, from: "map" };', 'if (w === -1) return { w, h, from: "map" };'),
 ("A3 settings.tileSize ignored", "tools/play-stage/art.ts", 'return size === undefined ? { w: TILE', 'return size !== -1 ? { w: TILE'),
 ("A4 map.tile read as square from w", "tools/play-stage/art.ts", 'h = side(tile["h"]);', 'h = side(tile["w"]);'),
 ("A5 a tileset tile defaults to the whole picture width", "tools/play-stage/art.ts", "side(box[\"w\"]) ?? (tiled ? cell.w : w)", "side(box[\"w\"]) ?? w"),
 ("A6 grid margin accepted", "tools/play-stage/art.ts", '(grid["margin"] ?? 0) !== 0 || ', ''),
 ("A7 tileProps anim dropped", "tools/play-stage/art.ts", '? [[k, { anim: p["anim"] }]] : []', '? [] : []'),
 ("A8 placeholders not resized to the cell", "tools/play-stage/art.ts", "  if (cell.w === TILE && cell.h === TILE) return get;\n", "  return get;\n"),
 ("A9 a picture listed twice", "tools/play-stage/art.ts", "return [...ids].sort().map(", "return [...ids, ...ids].sort().map("),
 ("A10 a sprite picture marked as tiles", "tools/play-stage/art.ts", 'tiles: meta["kind"] === "tileset" }', 'tiles: true }'),
 ("B1 the map's picture layers never drawn", "tools/play-stage/board.ts", "(drawn.length === 0 ? base :", "(drawn.length !== -1 ? base :"),
 ("B2 a pictured unit keeps its placeholder", "tools/play-stage/board.ts", "sprite: pic !== undefined && Object.hasOwn(shots, pic) ? pic : row.sprite,", "sprite: row.sprite,"),
 ("B3 an undrawable picture not reported", "tools/play-stage/board.ts", "return got.flatMap(([id, asset]) => (asset === null ? [id] : []));", "return [];"),
 ("B4 overlay sheets stay 16 px", "tools/play-stage/board.ts", "({ id, columns: 1, fw: cell.w, fh: cell.h })", "({ id, columns: 1, fw: 16, fh: 16 })"),
 ("B5 the light grid stays 16 px", "tools/play-stage/looks.ts", "tileW: cell.w, tileH: cell.h, blocks", "tileW: 16, tileH: 16, blocks"),
 ("B6 unit sprites not collected from unit files", "tools/play-stage/project.ts", '(typeof unit["sprite"] === "string" ? [[id, unit["sprite"]]] : [])', '([] as [string, string][])'),
 ("B7 a new layers array every frame (the scene cache misses)", "tools/play-stage/board.ts", "(memo.get(base) ?? memo.set(base, [...drawn, ...base.slice(1)]).get(base) ?? base)", "[...drawn, ...base.slice(1)]"),
 ("C1 templates read as utf8 text", "tools/maker/build.ts", "bag.set(key, readFileSync(path));", 'bag.set(key, readFileSync(path, "utf8"));'),
 ("C2 template pictures written after project.json", "tools/maker/store.ts", "({ path, bytes })), ...writes];", "({ path, bytes }))].concat(writes).reverse();"),
 ("C3 any template file counts as a picture", "tools/maker/store.ts", "/\\.tileproj\\/assets\\/[^/]+$/", "/\\.tileproj\\/[^/]+/"),
 ("C4 boot reads template pictures as text", "tools/maker/home.ts", "return new Uint8Array(await got.arrayBuffer());", "return new TextEncoder().encode(await got.text());"),
 ("C5 boot also reads template pictures as text", "tools/maker/home.ts", '|| !templatePicture(f))) {', '|| true)) {'),
 ("M1 the tall sprite cut to the tile height", "tools/maker/map-pictures.ts", "height:${sheet.fh * ky}px", "height:${CELL_CSS}px"),
 ("M2 maker pictures catch taps", "tools/maker/app.css", "bottom: -1px; pointer-events: none; image-rendering", "bottom: -1px; image-rendering"),
]
TESTS = ["tests/tools/f3a-pictures.test.ts"]
caught = 0
for name, path, old, new in P:
    src = open(path).read()
    assert src.count(old) == 1, (name, src.count(old))
    open(path, "w").write(src.replace(old, new))
    try:
        r = subprocess.run(["node", "--test", *TESTS], capture_output=True, text=True)
    finally:
        open(path, "w").write(src)
    hit = r.returncode != 0
    caught += hit
    print(("CAUGHT " if hit else "MISSED ") + name)
print(f"{caught}/{len(P)} caught")
sys.exit(0 if caught == len(P) else 1)
