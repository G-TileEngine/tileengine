# DSK ruling: F4b object footprint and nudge (2026-11-29)

Asked by: CoS, 2026-11-29, for the roadmap r16 F4 row (796a31ff); the EA and UX flagged the gap. pf means data/project-format.md r41.

## N1. Footprint: the field already exists; F4b makes it live
- **Field:** `objects[].footprint?: {w, h}` on the map (pf §6.4 L1011, r9; r15 named it the one home for a placed object's size). core-types already has `CoreMapObject.footprint?` (L79, MAY-MOVE). **No new field and no asset-level size field:** `AssetMeta.tile` already means tileset cell px.
- **Cells:** unchanged from r16 CONFIRMED. `at` is the bottom-left cell, and `{w, h}` grows right and up. Integers ≥ 1.
- **F4b change:** the runtime honours the whole footprint for occupancy, `blocks` and hit-tests. `footprintIgnored` and the "plays as 1×1 for now" warning are retired once the EA's footprint slice lands. A footprint that runs off the map or overlaps another blocking object is a warning, and that object is skipped (law 10), as for an off-map object today. r42 moves it from PROPOSED to ACCEPTED.
- **Picker default (UX's gap):** the default size for a new placement comes from the picker entry, never project data (r15). For the art pack, the art-bake manifest row gains **`footprint: [w, h]`** (tiles), written by each recipe beside `foot`. That's bake-tool output (2026-11-28 P3): no project field and no CN. User-imported art defaults to 1×1.

## N2. Nudge: one new optional field, render-only
- **Field:** `objects[].nudge?: {x, y}`. Integer art px, added to the anchor's drawn position, x right and y down (the same axis as the 2026-11-28 shadow ruling S1). Absent means `{x:0, y:0}`. It's called `nudge`, not `offset`, because the runtime already uses `offset` for unit motion.
- **Bounds:** |x| ≤ tileW/2 and |y| ≤ tileH/2, using the map's tile size (`map.tile` or else `settings.tileSize`). Anything else, or a non-integer, gives the warning **`nudgeInvalid`** once per object, and it's drawn with no nudge. The stored value is kept and never rewritten.
- **Visual only:** it never changes `at`, the footprint, occupancy, hit-tests or draw order (still row-sorted by `at`). The contact shadow (2026-11-29 r16 R1) moves with the sprite.

## N3. Versions and CN
- **No bump and no migration:** map stays v5, and old maps load unchanged (absent nudge = 0, absent footprint = 1×1).
- **No core-types change.** Footprint is already in CoreMapObject. Nudge is render-only, like `objects[].lightSource` and `motion`, which r32 added with a format CN and no core-types change. core-types stays frozen at its current sha.
- **CN:** one format CN (pattern CN-012) for `nudge` + `nudgeInvalid`, footprint going live, `footprintIgnored` retired, and the manifest `footprint` column. I stage the text in data/staging once the F4 split is confirmed and send it to the EA, who files it with the F4b guide. The field rows go into project-format r42.
