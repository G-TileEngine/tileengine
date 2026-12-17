# step-f4b2a: the shared stand rule, the nudge in Test, and the manifest footprint column (F4b2, engine part)

Step id: step-f4b2a          Revision: **r1** (EA kit, 2026-12-17)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main `8f99af172f221b74c7d76f656c7fb5762fb10096`** (CN-031 and project-format r44, docs only), **or the F4b2a kit commit**: CoS's one docs-only push of this kit to main (this guide, the updated scope card `docs/maker/steps/step-f4b2.md`, and `handoff/steps/tests/step-f4b2a/`), made directly on `8f99af17`. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-f4b2a.md`. Cut your branch from the kit commit if it is on main; never from a later main that has other work.
Step size: measure from your base, **`8f99af172f221b74c7d76f656c7fb5762fb10096`**, or from the kit commit when the kit commit is your base (measuring from `8f99af17` then would count the kit's docs): `sh scripts/step-size.sh 8f99af172f221b74c7d76f656c7fb5762fb10096`, or `sh scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-f4b2a.md)"`. Run it on a clean tree with no untracked files; the script counts every line of an untracked file. It must print `step-size: 292 changed lines (+229 -63) against <your base's first 8>: 150-400: normal`.
Branch: **step/f4b2a-r1-chatA**, from that base. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA only, no A/B), one QA review, and a rework round only if QA finds must-fixes. Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/f4b2a-r1-chatA` only.
Hand-back location: handback/step-f4b2a/r1/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths). HANDBACK.md quotes the tip sha and the test counts.
Order: F4b1 (merged) → **F4b2a (this step)** → F4b2b (the maker's Objects tool; after F4b2a merges and UX rules the ghost) → F5 → F6 → RE.

**Done means:** the grid, Test and (later) the maker share one stand rule, so Test no longer draws a blocking object that overlaps an earlier blocking one (QA N4); a placed object's `nudge` moves its picture and its cast shadow in Test by integer art px within half a tile, and a bad nudge gives `nudgeInvalid` once per object and draws as none; the pack manifest's three object rows carry `footprint`; green 1374 pass / 0 fail with FLOOR 1374; 292 counted lines; the three plants are caught; b2s SHA256SUMS `cb9e37b4`, `body.ts` blob `4977e22c` and `core-types.ts` sha256 `897d51db` unchanged; the baked PNGs byte-identical.

Depends on (read only): `handoff/change-notices/CN-031-nudge-footprint-format.md`, `docs/maker/data/project-format.md` r44 (§6.4 `objects[]`, §13, §16), `docs/maker/steps/step-f4b2.md` (scope card r2), `docs/maker/steps/step-f4b1.md` (r2, Carry table), `docs/qa/step-f4b-kit-review.md` N4, `handoff/dsk-rulings/2026-11-29-f4b-footprint-nudge.md`.
Kit: `handoff/steps/tests/step-f4b2a/` (`plants-f4b2a.py`, `SHA256SUMS`), on main in the kit commit, so it is at your base. Check it with `(cd handoff/steps/tests/step-f4b2a && sha256sum -c SHA256SUMS)`. Never edit the guide or the kit.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal (plain words)
F4b2 lets a maker place trees and houses on the map and nudge them a little. This first half builds the engine side, with nothing new on screen in the demo. First, one shared rule decides whether a placed object can stand somewhere, and Test now uses it too, so Test stops drawing a blocking object that the game skips because it overlaps another. Second, Test reads a placed object's `nudge` and draws the object (and its cast shadow) that many art pixels to the side or up and down. Third, the art pack's list says how many tiles each object covers by default, so the maker's picker (F4b2b) can use it.

## Why this step exists
- **Split (EA ruling, 17 Dec 2026).** The whole of F4b2 on `8f99af17` counted 640 lines, over the 400 hard cap. It is split into F4b2a (engine, this step, 292) and F4b2b (maker, 352 on F4b2a).
- **QA N4** (`docs/qa/step-f4b-kit-review.md`): the grid skips a blocking object whose footprint overlaps an earlier blocking one (`footprintOverlap`), but Test's `objectsOf` still drew and cast it. One shared helper fixes it.

## Decisions
- **D1 One stand rule in core.** `src/core/grid/footprint.ts` holds `footprintCells` and `standAll`: in list order, `objectOffMap`, `footprintOffMap`, then `footprintOverlap` for a blocking object that meets an earlier standing blocking one. The grid's object loop now calls it and gives the same notices and the same closed cells as before (the F4b1 grid tests are unchanged and pass). The core stays game-agnostic: cells, footprints and `blocks` only.
- **D2 Test uses the same rule.** `objectsOf` (`tools/play-stage/objects.ts`) runs `standAll` over every row in list order, then skips rows with no `assetId`. A row with no asset still holds its cells, as in the grid. A row with no integer `at` is read as standing nowhere, so it is `objectOffMap`. A footprint that is not two integers ≥ 1 reads as absent (1 × 1), as F4b1 read it.
- **D3 The nudge reader.** `src/project/read/placed.ts` holds `readNudge` and `nudgeTile` (CN-031 §1–2): integer `x` and `y`, `|x| ≤ tileW/2`, `|y| ≤ tileH/2`, inclusive. The tile size is `map.tile {w, h}`, else `settings.tileSize` square, else 16. The project reader adds one `nudgeInvalid` warning per bad row, with path `maps/<id>.json#/objects/<i>/nudge`. The stored value is never rewritten. `seatOf` reads a raw row's cells for Test and, later, the maker.
- **D4 Test draws the nudge.** `SceneObject` gains `nudge?`. `objectShift` returns `{ox, oy}`: the footprint shift plus the nudge, x right and y down. The picture and the cast shadow both use it. `at`, the footprint, occupancy, hit-tests and the row sort never change. `board.ts` passes the map's tile size (`cell`) to `objectsOf`.
- **D5 Contact shadows.** CN-031 says the object's contact shadow moves with the sprite. Placed objects have no contact shadow in v1 (contact shadows are drawn for units only, `world-scene.ts` `contacts`), so only the cast shadow moves. Nothing to do.
- **D6 The manifest column.** `tools/art-bake/pack.ts`, the pack-manifest writer, adds `footprint: [w, h]` to its three sprite rows: oaks `[1, 1]`, the red house `[2, 1]` (art-style L78). Unit rows get none. The manifest's `script.sha256` changes with `pack.ts`. The PNGs do not change. `tools/art-bake/body.ts` is not touched. Nothing is written into a project.
- **D7 Named defaults (Law 12).** `ONE_CELL` (absent footprint = 1 × 1), `NO_OBJECTS` (a map with no `objects` places nothing), `NO_NUDGE` (absent nudge = {0, 0}), `TILE_SIZE_DEFAULT` 16, `NOWHERE` (a row with no integer `at`), `ONE_TILE` `[1, 1]` and `HOUSE_FOOTPRINT` `[2, 1]` in `pack.ts`.
- **D8 Bounded memory (Law 13).** `footprintCells` checks the footprint by its two corners before it builds any cells, so a huge footprint never allocates. `standAll` holds one set of occupied cells, at most one per map cell.

## Files (every file's blob must equal this table)
| File | Blob before (8f99af17) | Blob after | Counted (+/−) |
|---|---|---|---|
| `src/core/grid/footprint.ts` | new | `668c3611c739003b6d7e2bdf4156a3615f2c076e` | +43 −0 |
| `src/core/grid/grid.ts` | `3332effd46715d0f4be5fa5ae366c834bd8084b9` | `c48adfb188a3eab8631e91046b50d40d3cc51c3d` | +13 −32 |
| `src/core/grid/index.ts` | `d681b292f05b6098f514dc5aa43d6e447a33b0a3` | `a268c7688531911bd7a44078a3f8ae6db273d03d` | +1 −0 |
| `src/project/load/read-project.ts` | `ef628d7c37d9fc57552730ded34917fb18d9f099` | `905ba1a413a4c8354824541c9dd5882f1a5975cd` | +7 −0 |
| `src/project/read/placed.ts` | new | `64129b47755545ed10a14e241404dcbd523a5ef9` | +40 −0 |
| `src/runtime/scene/world-scene.ts` | `dc2a3e3599d1d45cd416c7fe468739d9dd95ed78` | `b4c7b15a5b886bece40d2990f860702673db222b` | +12 −6 |
| `tests/FLOOR` | `8a055dcf596dc8600070821303bc3a07a8375415` | `74d3d6057fa5d388feed6762e488cc2b9371bc83` | +1 −1 |
| `tests/tools/f4b2a-stand-nudge.test.ts` | new | `f8807b4a3f3742a20ba34f3afdb20fba1b698114` | +75 −0 |
| `tools/art-bake/pack-manifest.json` | `1cabf6a94dff1b431d690da5f1d74ec90944c84a` | `77991ee6c7ff1b363f27f3ccfbc76ee7208496d7` | +13 −1 |
| `tools/art-bake/pack.ts` | `3cb4412f2a2ad9c92344ad62204ea2c48054e1c1` | `bd56d59081f0ac0d315fd81b5098a414c77c90e5` | +10 −4 |
| `tools/play-stage/board.ts` | `8cd693bb68131e955d8313e7c713dbb617be9fe7` | `56a14af183f90775b189ad66a872daea9ad89619` | +1 −1 |
| `tools/play-stage/objects.ts` | `5927ce7975e5acb4072846653eceb462a6599c3a` | `f66f0966cbf1a1c26c346c88e2198bb44c6b9a22` | +13 −18 |
| **Total** | | | **292 (+229 −63)** |

Check with `git ls-tree HEAD <file>` on your tip. The diff below is exact; apply it as written. `tools/art-bake/pack-manifest.json` is regenerated by `node tools/art-bake/pack.ts` after the `pack.ts` edit.

## The code (make exactly this)
```diff
diff --git a/src/core/grid/footprint.ts b/src/core/grid/footprint.ts
new file mode 100644
index 0000000..668c361
--- /dev/null
+++ b/src/core/grid/footprint.ts
@@ -0,0 +1,43 @@
+import type { Sq } from "../../types/core-types.ts";
+/** A placed object's size in cells (project-format §6.4, r44): `at` is the bottom-left cell, and w x h grows right and up. */
+export type Footprint = { readonly w: number; readonly h: number };
+export type Standee = { readonly at: Sq; readonly footprint?: Footprint; readonly blocks?: boolean };
+export type StandCode = "objectOffMap" | "footprintOffMap" | "footprintOverlap";
+export type Stand = { readonly code: StandCode | null; readonly blocks: boolean; readonly cells: readonly Sq[] };
+/** Law 12: an absent footprint is one cell (r44: absent = 1x1). */
+export const ONE_CELL: Footprint = { w: 1, h: 1 };
+export const STAND_MESSAGE: Readonly<Record<StandCode, string>> = { objectOffMap: "object off the map", footprintOffMap: "footprint off the map", footprintOverlap: "footprint overlaps another blocking object" };
+const inside = (at: Sq, cols: number, rows: number): boolean => Number.isInteger(at.c) && Number.isInteger(at.r) && at.c >= 0 && at.c < cols && at.r >= 0 && at.r < rows;
+/** The cells of a footprint that lies wholly on a cols x rows map (columns c..c+w-1, rows r-h+1..r), or null when any cell is off it. Checked by its corners first, so a huge footprint never allocates (law 13). */
+export function footprintCells(at: Sq, fp: Footprint, cols: number, rows: number): Sq[] | null {
+  const whole = Number.isInteger(fp.w) && Number.isInteger(fp.h) && fp.w >= 1 && fp.h >= 1;
+  if (!whole || !inside(at, cols, rows) || !inside({ c: at.c + fp.w - 1, r: at.r - fp.h + 1 }, cols, rows)) {
+    return null;
+  }
+  const out: Sq[] = [];
+  for (let dc = 0; dc < fp.w; dc += 1) {
+    for (let dr = 0; dr < fp.h; dr += 1) out.push({ c: at.c + dc, r: at.r - dr });
+  }
+  return out;
+}
+/** The one stand rule (the grid, Test's objectsOf and the maker's fit check; QA N4), in list order: an `at` off the map is objectOffMap, a footprint cell off the map is footprintOffMap, and a blocking object whose cells meet an earlier standing blocking object's cells is footprintOverlap. Each of those is skipped. A non-blocking object never conflicts. */
+export function standAll(list: readonly Standee[], cols: number, rows: number): Stand[] {
+  const held = new Set<number>();
+  return list.map((obj) => {
+    const blocks = obj.blocks === true;
+    if (!inside(obj.at, cols, rows)) {
+      return { code: "objectOffMap", blocks, cells: [] };
+    }
+    const cells = footprintCells(obj.at, obj.footprint ?? ONE_CELL, cols, rows);
+    if (cells === null) {
+      return { code: "footprintOffMap", blocks, cells: [] };
+    }
+    if (blocks && cells.some((at) => held.has(at.r * cols + at.c))) {
+      return { code: "footprintOverlap", blocks, cells };
+    }
+    if (blocks) {
+      for (const at of cells) held.add(at.r * cols + at.c);
+    }
+    return { code: null, blocks, cells };
+  });
+}
diff --git a/src/core/grid/grid.ts b/src/core/grid/grid.ts
index 3332eff..c48adfb 100644
--- a/src/core/grid/grid.ts
+++ b/src/core/grid/grid.ts
@@ -1,11 +1,14 @@
-import type { CoreMap, CoreTileType, Sq } from "../../types/core-types.ts";
+import type { CoreMap, CoreMapObject, CoreTileType, Sq } from "../../types/core-types.ts";
 import type { Notice } from "../notice.ts";
 import { DIRS, type Dir, type ForceCheck, type Grid, type GridOptions } from "./types.ts";
+import { STAND_MESSAGE, standAll } from "./footprint.ts";
 
 const BIT: Record<Dir, number> = { n: 1, e: 2, s: 4, w: 8 };
 const OPP: Record<Dir, Dir> = { n: "s", e: "w", s: "n", w: "e" };
 const DC: Record<Dir, number> = { n: 0, e: 1, s: 0, w: -1 };
 const DR: Record<Dir, number> = { n: -1, e: 0, s: 1, w: 0 };
+/** Law 12: a map with no `objects` places nothing. */
+const NO_OBJECTS: readonly CoreMapObject[] = [];
 const OPEN_FLOOR: CoreTileType = { id: "floor", open: true, push_can_enter: true };
 
 function note(list: Notice[], code: string, message: string, at?: Sq): void {
@@ -65,39 +68,17 @@ export function createGrid(map: CoreMap, tileTypes: readonly CoreTileType[], opt
       walls[j] = (walls[j] ?? 0) | (BIT[OPP[side]] ?? 0);
     }
   }
-  const ONE = { w: 1, h: 1 } as const;
-  const held = new Set<number>();
-  for (const obj of map.objects ?? []) {
-    if (!inBounds(obj.at)) {
-      note(notices, "objectOffMap", "object off the map", obj.at);
-      continue;
+  const placed = map.objects ?? NO_OBJECTS;
+  standAll(placed, cols, rows).forEach((stand, i) => {
+    const at = placed[i]?.at;
+    if (stand.code !== null) {
+      note(notices, stand.code, STAND_MESSAGE[stand.code], at);
+      return;
     }
-    const fp = obj.footprint ?? ONE, cells: number[] = [];
-    let off = false;
-    for (let dc = 0; dc < fp.w; dc += 1) {
-      for (let dr = 0; dr < fp.h; dr += 1) {
-        const at = { c: obj.at.c + dc, r: obj.at.r - dr };
-        if (inBounds(at)) {
-          cells.push(index(at));
-        } else {
-          off = true;
-        }
-      }
-    }
-    if (off) {
-      note(notices, "footprintOffMap", "footprint off the map", obj.at);
-      continue;
+    if (stand.blocks) {
+      for (const cell of stand.cells) shut[index(cell)] = 1;
     }
-    if (obj.blocks !== true) continue;
-    if (cells.some((i) => held.has(i))) {
-      note(notices, "footprintOverlap", "footprint overlaps another blocking object", obj.at);
-      continue;
-    }
-    for (const i of cells) {
-      held.add(i);
-      shut[i] = 1;
-    }
-  }
+  });
   const openAt = (i: number): boolean => types[i]?.open === true && shut[i] !== 1;
   const hasWall = (at: Sq, dir: Dir): boolean => inBounds(at) && ((walls[index(at)] ?? 0) & BIT[dir]) !== 0;
   const step = (at: Sq, dir: Dir): Sq | null => {
diff --git a/src/core/grid/index.ts b/src/core/grid/index.ts
index d681b29..a268c76 100644
--- a/src/core/grid/index.ts
+++ b/src/core/grid/index.ts
@@ -1,3 +1,4 @@
 export type { Dir, ForceBlock, ForceCheck, Grid, GridOptions } from "./types.ts";
 export { DIRS } from "./types.ts";
 export { createGrid } from "./grid.ts";
+export { footprintCells, ONE_CELL, standAll, STAND_MESSAGE, type Footprint, type Stand, type StandCode, type Standee } from "./footprint.ts";
diff --git a/src/project/load/read-project.ts b/src/project/load/read-project.ts
index ef628d7..905ba1a 100644
--- a/src/project/load/read-project.ts
+++ b/src/project/load/read-project.ts
@@ -1,3 +1,4 @@
+import { nudgeTile, readNudge } from "../read/placed.ts";
 import { readShadow } from "../read/shadow.ts";
 import { readManifest, readMap, readSetup, readStage, readUnit, type ReadResult } from "../read/index.ts";
 import { mapEntryDrops, placementDrops } from "./drops.ts";
@@ -90,6 +91,12 @@ function warns(slice: Obj, project: Obj, maps: Readonly<Record<string, Doc>>, se
     for (const key of Object.keys(palette)) { const name = palette[key]; if (tiles.size > 0 && typeof name === "string" && !tiles.has(name)) rows.push(row("unknownRef", "warning", `maps/${id}.json#/logic/palette/${key}`, name)); }
     const layers = list(isObj(map["background"]) ? map["background"]["layers"] : undefined); if (layers.length > 3) rows.push(row("overCap", "warning", `maps/${id}.json#/background/layers`, String(layers.length)));
     layers.forEach((layer, i) => { if (!isObj(layer)) return; const depth = layer["depth"]; if (typeof depth === "number" && (depth < 0 || depth > 1)) rows.push(row("outOfRange", "warning", `maps/${id}.json#/background/layers/${i}/depth`)); if (!advanced && (layer["fit"] === "cover" || layer["fit"] === "stretch")) rows.push(row("advancedRenderInactive", "info", `maps/${id}.json#/background/layers/${i}/fit`, "fit")); });
+    const tile = nudgeTile(map, settings);
+    list(map["objects"]).forEach((obj, i) => {
+      if (isObj(obj) && readNudge(obj["nudge"], tile).bad) {
+        rows.push(row("nudgeInvalid", "warning", `maps/${id}.json#/objects/${i}/nudge`));
+      }
+    });
   }
 }
 
diff --git a/src/project/read/placed.ts b/src/project/read/placed.ts
new file mode 100644
index 0000000..64129b4
--- /dev/null
+++ b/src/project/read/placed.ts
@@ -0,0 +1,40 @@
+/** A placed object's nudge (project-format r44, CN-031): integer art px added to its drawn foot, x right and y down. Visual only. */
+export type Nudge = { readonly x: number; readonly y: number };
+export type NudgeRead = { readonly nudge: Nudge | null; readonly bad: boolean };
+export type TileSize = { readonly w: number; readonly h: number };
+/** Law 12: r42 `tileSizeDefault` when neither `map.tile` nor `settings.tileSize` is set. */
+export const TILE_SIZE_DEFAULT = 16;
+const NONE: NudgeRead = { nudge: null, bad: false };
+const BAD: NudgeRead = { nudge: null, bad: true };
+const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
+const side = (v: unknown): number | null => (typeof v === "number" && Number.isInteger(v) && v >= 1 ? v : null);
+/** The tile size a map's nudges are bounded by: `map.tile {w, h}`, else `settings.tileSize` square, else TILE_SIZE_DEFAULT. */
+export function nudgeTile(map: unknown, settings: unknown): TileSize {
+  const tile = isObj(map) && isObj(map["tile"]) ? map["tile"] : {}, w = side(tile["w"]), h = side(tile["h"]);
+  if (w !== null && h !== null) {
+    return { w, h };
+  }
+  const size = isObj(settings) ? side(settings["tileSize"]) : null;
+  return size === null ? { w: TILE_SIZE_DEFAULT, h: TILE_SIZE_DEFAULT } : { w: size, h: size };
+}
+/** One `objects[]` row's stored nudge on a tile-sized map. Absent is no nudge and not bad. Anything that isn't an object with integer x and y, each within half a tile either way (inclusive), is `nudgeInvalid`: drawn with no nudge, and the stored value is never rewritten. */
+export function readNudge(raw: unknown, tile: TileSize): NudgeRead {
+  if (raw === undefined) {
+    return NONE;
+  }
+  const x = isObj(raw) ? raw["x"] : undefined, y = isObj(raw) ? raw["y"] : undefined;
+  if (typeof x !== "number" || typeof y !== "number" || !Number.isInteger(x) || !Number.isInteger(y)) {
+    return BAD;
+  }
+  return Math.abs(x) <= tile.w / 2 && Math.abs(y) <= tile.h / 2 ? { nudge: { x, y }, bad: false } : BAD;
+}
+const whole = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
+/** A placed row's cells and blocking, as the shared stand rule reads them. */
+export type Seat = { readonly at: { readonly c: number; readonly r: number }; readonly footprint?: { readonly w: number; readonly h: number }; readonly blocks: boolean };
+/** Law 12: a row with no integer `at` stands nowhere, so the stand rule reads it as off the map. */
+export const NOWHERE = { c: -1, r: -1 } as const;
+/** One raw `objects[]` row as a seat: integer `at` (else NOWHERE), a footprint of integers >= 1 (else absent, 1 x 1), and `blocks === true`. */
+export function seatOf(item: unknown): Seat {
+  const row = isObj(item) ? item : {}, at = isObj(row["at"]) && whole(row["at"]["c"]) && whole(row["at"]["r"]) ? { c: row["at"]["c"], r: row["at"]["r"] } : NOWHERE, fp = row["footprint"];
+  return { at, ...(isObj(fp) && whole(fp["w"]) && whole(fp["h"]) && fp["w"] >= 1 && fp["h"] >= 1 ? { footprint: { w: fp["w"], h: fp["h"] } } : {}), blocks: row["blocks"] === true };
+}
diff --git a/src/runtime/scene/world-scene.ts b/src/runtime/scene/world-scene.ts
index dc2a3e3..b4c7b15 100644
--- a/src/runtime/scene/world-scene.ts
+++ b/src/runtime/scene/world-scene.ts
@@ -4,7 +4,7 @@ import { SHADOW_ID, badMs, clipEvents, clipPoints, createFxLive, createSeeThroug
 export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean; readonly shadow?: readonly Shadow[] };
 export type SceneLayer = { readonly tileset: string | null; readonly aboveUnits: boolean; readonly visible: boolean; readonly tiles: readonly (number | null)[] };
 export type SceneUnit = { readonly id: string; readonly sprite: string; readonly at: { readonly c: number; readonly r: number }; readonly offset: { readonly dx: number; readonly dy: number } | null; readonly facing: "N" | "E" | "S" | "W" | null; readonly alive: boolean; readonly action?: string };
-export type SceneObject = { readonly assetId: string; readonly at: { readonly c: number; readonly r: number }; readonly z?: number; readonly motion?: Motion | null; readonly footprint?: { readonly w: number; readonly h: number } };
+export type SceneObject = { readonly assetId: string; readonly at: { readonly c: number; readonly r: number }; readonly z?: number; readonly motion?: Motion | null; readonly footprint?: { readonly w: number; readonly h: number }; readonly nudge?: { readonly x: number; readonly y: number } };
 export type SceneWorld = {
   readonly cols: number; readonly rows: number; readonly tileW: number; readonly tileH: number; readonly mapSeed: number;
   readonly assets: Readonly<Record<string, SceneAsset>>; readonly layers: readonly SceneLayer[];
@@ -45,8 +45,13 @@ function layersOf(world: SceneWorld, wm: WorldMotion, reduce: boolean): { ground
   return { ground, above };
 }
 
-/** A placed object's foot moves from its `at` cell's centre to the bottom-centre of its footprint's bottom row (art px; `at` is the bottom-left cell, the footprint grows right and up). */
-const objectShift = (o: SceneObject, world: SceneWorld): number => (((o.footprint ?? ONE_TILE).w - 1) * world.tileW) / 2;
+/** A placed object's foot moves from its `at` cell's centre to the bottom-centre of its footprint's bottom row (art px; `at` is the bottom-left cell, the footprint grows right and up), then by its checked nudge (r44: x right, y down). */
+const objectShift = (o: SceneObject, world: SceneWorld): { readonly ox: number; readonly oy: number } => {
+  const nudge = o.nudge ?? NO_NUDGE;
+  return { ox: (((o.footprint ?? ONE_TILE).w - 1) * world.tileW) / 2 + nudge.x, oy: nudge.y };
+};
+/** Law 12 (r44): an absent nudge is {x: 0, y: 0}. */
+const NO_NUDGE = { x: 0, y: 0 } as const;
 const ONE_TILE = { w: 1, h: 1 } as const;
 /** Placed objects move to the bottom-centre of their footprint as a draw offset (ox), so the row sort stays by `at` (standings pushes one object entry per object whose asset is known, in list order). */
 function placeObjects(list: Standing[], world: SceneWorld): Standing[] {
@@ -61,8 +66,8 @@ function placeObjects(list: Standing[], world: SceneWorld): Standing[] {
     if (o === undefined) {
       return st;
     }
-    const ox = objectShift(o, world);
-    return ox === 0 ? st : { ...st, ox };
+    const { ox, oy } = objectShift(o, world);
+    return ox === 0 && oy === 0 ? st : { ...st, ...(ox === 0 ? {} : { ox }), ...(oy === 0 ? {} : { oy }) };
   });
 }
 function standings(world: SceneWorld, wm: WorldMotion, reduce: boolean): Standing[] {
@@ -146,7 +151,8 @@ export function createSceneLink(source?: FrameSource): SceneLink {
         continue;
       }
       const foot = footAt(o.at.c, o.at.r, world.tileW, world.tileH);
-      casters.push({ x: foot.x + objectShift(o, world), y: foot.y, shapes });
+      const { ox, oy } = objectShift(o, world);
+      casters.push({ x: foot.x + ox, y: foot.y + oy, shapes });
     }
     const chunks = castChunks(casters, world.cols, world.rows, world.tileW, world.tileH, castRev);
     for (const ch of chunks) {
diff --git a/tests/FLOOR b/tests/FLOOR
index 8a055dc..74d3d60 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1368
+1374
diff --git a/tests/tools/f4b2a-stand-nudge.test.ts b/tests/tools/f4b2a-stand-nudge.test.ts
new file mode 100644
index 0000000..f8807b4
--- /dev/null
+++ b/tests/tools/f4b2a-stand-nudge.test.ts
@@ -0,0 +1,75 @@
+import assert from "node:assert/strict";
+import { readFileSync, readdirSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { createGrid, footprintCells, standAll } from "../../src/core/grid/index.ts";
+import { readProject } from "../../src/project/load/read-project.ts";
+import { nudgeTile, readNudge, TILE_SIZE_DEFAULT } from "../../src/project/read/placed.ts";
+import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
+import { picturesFor } from "../../tools/play-stage/art.ts";
+import { createPlay } from "../../tools/play-stage/board.ts";
+import { ROOT } from "../../tools/play-stage/build.ts";
+import { sourceOf } from "../../tools/play-stage/looks.ts";
+import { objectsOf } from "../../tools/play-stage/objects.ts";
+import { openProject } from "../../tools/play-stage/project.ts";
+const DEMO = "data/templates/demo.tileproj", MAP = "maps/map_01JDAM00000000000000000001.json", HOUSE = "asset_4e35d3f410735c07";
+function files(dir: string, base = ""): Record<string, unknown> {
+  const out: Record<string, unknown> = {};
+  for (const name of readdirSync(join(ROOT, dir, base))) {
+    const rel = base === "" ? name : `${base}/${name}`;
+    if (statSync(join(ROOT, dir, rel)).isDirectory()) {
+      Object.assign(out, files(dir, rel));
+    } else if (rel.endsWith(".json")) {
+      out[rel] = JSON.parse(readFileSync(join(ROOT, dir, rel), "utf8")) as unknown;
+    }
+  }
+  return out;
+}
+const withNudge = (nudge: unknown): Record<string, unknown> => {
+  const all = files(DEMO), map = structuredClone(all[MAP]) as { objects: Record<string, unknown>[] };
+  map.objects = map.objects.map((o) => (o["id"] === "house-1" ? { ...o, nudge } : o));
+  return { ...all, [MAP]: map };
+};
+test("F4b2a stand rule: in list order, off-map at, off-map footprint and a blocking overlap are named and skipped; non-blocking never conflicts; a huge footprint is refused by its corners", () => {
+  const list = [{ at: { c: 0, r: 2 }, footprint: { w: 2, h: 2 }, blocks: true }, { at: { c: 1, r: 2 }, blocks: true }, { at: { c: 1, r: 1 } }, { at: { c: 5, r: 0 } }, { at: { c: 2, r: 0 }, footprint: { w: 2, h: 1 } }, { at: { c: 0, r: 0 }, footprint: { w: 1e9, h: 1e9 }, blocks: true }, { at: { c: 2, r: 2 }, blocks: true }];
+  assert.deepEqual(standAll(list, 3, 3).map((s) => [s.code, s.cells.length]), [[null, 4], ["footprintOverlap", 1], [null, 1], ["objectOffMap", 0], ["footprintOffMap", 0], ["footprintOffMap", 0], [null, 1]]);
+  assert.deepEqual(footprintCells({ c: 1, r: 2 }, { w: 2, h: 2 }, 3, 3), [{ c: 1, r: 2 }, { c: 1, r: 1 }, { c: 2, r: 2 }, { c: 2, r: 1 }]);
+  assert.equal(footprintCells({ c: 0, r: 0 }, { w: 0, h: 1 }, 3, 3), null);
+});
+test("F4b2a N4: Test's objectsOf skips the blocking overlapper the grid skips, and only that row", () => {
+  const objects = [{ id: "a", assetId: "x", at: { c: 0, r: 1 }, footprint: { w: 2, h: 1 }, blocks: true }, { id: "b", assetId: "y", at: { c: 1, r: 1 }, blocks: true }, { id: "c", assetId: "z", at: { c: 1, r: 1 } }];
+  const grid = createGrid({ kind: "map", formatVersion: 5, id: "m", rev: 1, cols: 3, rows: 2, logic: { palette: { "0": "floor" }, terrain: [0, 0, 0, 0, 0, 0], edges: [] }, objects }, [{ id: "floor", open: true, push_can_enter: true }]);
+  assert.deepEqual(grid.notices.map((n) => n.code), ["footprintOverlap"]);
+  assert.deepEqual(objectsOf({ cols: 3, rows: 2, objects }).map((o) => o.assetId), ["x", "z"]);
+});
+test("F4b2a nudge reader: integer art px within half the map's tile size (inclusive, per axis); anything else is bad and draws as none; the tile size is map.tile, then settings.tileSize, then 16", () => {
+  const sq = { w: 32, h: 32 };
+  assert.deepEqual([undefined, { x: 0, y: 0 }, { x: 16, y: -16 }].map((v) => readNudge(v, sq)), [{ nudge: null, bad: false }, { nudge: { x: 0, y: 0 }, bad: false }, { nudge: { x: 16, y: -16 }, bad: false }]);
+  assert.deepEqual([{ x: 17, y: 0 }, { x: 0.5, y: 0 }, { x: 1 }, null, [1, 1], { x: Number.NaN, y: 0 }, { x: Infinity, y: 0 }, "1,1"].map((v) => readNudge(v, sq).bad), [true, true, true, true, true, true, true, true]);
+  assert.deepEqual([readNudge({ x: 8, y: 6 }, { w: 16, h: 12 }).bad, readNudge({ x: 8, y: 7 }, { w: 16, h: 12 }).bad], [false, true]);
+  assert.deepEqual([nudgeTile({ tile: { w: 16, h: 12 } }, { tileSize: 32 }), nudgeTile({}, { tileSize: 32 }), nudgeTile({}, {})], [{ w: 16, h: 12 }, { w: 32, h: 32 }, { w: TILE_SIZE_DEFAULT, h: TILE_SIZE_DEFAULT }]);
+});
+test("F4b2a nudgeInvalid: once per bad object, with its path; the stored value is kept", () => {
+  const all = withNudge({ x: 40, y: 0 }), report = readProject(all as never).report.filter((r) => r.code === "nudgeInvalid");
+  assert.deepEqual(report.map((r) => [r.severity, r.path]), [["warning", `${MAP}#/objects/2/nudge`]]);
+  assert.deepEqual((all[MAP] as { objects: Record<string, unknown>[] }).objects[2]?.["nudge"], { x: 40, y: 0 });
+  assert.equal(readProject(withNudge({ x: 3, y: -2 }) as never).report.some((r) => r.code === "nudgeInvalid"), false);
+});
+test("F4b2a Test: the house's nudge adds to its footprint shift (x right, y down) and never moves at, the row sort or the grid; a bad nudge draws as none", () => {
+  const drawn = (nudge: unknown): (string | number)[] => {
+    const opened = openProject(withNudge(nudge)), docs = opened.docs ?? assert.fail(opened.error ?? "no docs"), play = createPlay(docs);
+    play.pictures(picturesFor(docs.manifest, docs.map, docs.sprites ?? {}).map((p) => {
+      const b = readFileSync(join(ROOT, DEMO, `assets/${p.assetId}.png`));
+      return { assetId: p.assetId, w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
+    }));
+    const st = createSceneLink(sourceOf(() => undefined)).scene(play.scene(), { tMs: 0, stepMs: 16 }).standing.find((s) => s.kind === "object" && s.sheet.id === HOUSE);
+    return st === undefined ? [] : [st.c, st.r, st.ox ?? 0, st.oy ?? 0, play.world.grid.isOpen({ c: 3, r: 6 }) ? 1 : 0];
+  };
+  assert.deepEqual([drawn({ x: 3, y: -2 }), drawn({ x: 99, y: 0 })], [[3, 6, 19, -2, 1], [3, 6, 16, 0, 1]]);
+});
+test("F4b2a manifest column: each pack object row carries its default footprint [w, h] (oaks 1 x 1, the red house 2 x 1); unit rows and the project's assets carry none", () => {
+  const manifest = JSON.parse(readFileSync(join(ROOT, "tools/art-bake/pack-manifest.json"), "utf8")) as { assets: Record<string, unknown>[] };
+  assert.deepEqual(manifest.assets.filter((a) => a["footprint"] !== undefined).map((a) => [a["name"], a["footprint"]]), [["oak-400", [1, 1]], ["oak-417", [1, 1]], ["house-red", [2, 1]]]);
+  const assets = (files(DEMO)["project.json"] as { project: { assets: Record<string, Record<string, unknown>> } }).project.assets;
+  assert.equal(Object.values(assets).some((meta) => "footprint" in meta), false);
+});
diff --git a/tools/art-bake/pack-manifest.json b/tools/art-bake/pack-manifest.json
index 1cabf6a..77991ee 100644
--- a/tools/art-bake/pack-manifest.json
+++ b/tools/art-bake/pack-manifest.json
@@ -4,7 +4,7 @@
  "layout": "v1: terrain, variant, mask, frame",
  "script": {
   "file": "tools/art-bake/pack.ts",
-  "sha256": "d85c4156d01a33800cfc634704e20fe2c5cb7eaa47adc54c9cfb67fde495c6a5"
+  "sha256": "0218f4fffc50f1db2937fd52f3a0216473d9b6a4d8b2e4d9900fb1ed9a3e25fc"
  },
  "assets": [
   {
@@ -2011,6 +2011,10 @@
      8
     ]
    ],
+   "footprint": [
+    1,
+    1
+   ],
    "pngSha256": "07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140",
    "bytes": 585
   },
@@ -2037,6 +2041,10 @@
      7.36
     ]
    ],
+   "footprint": [
+    1,
+    1
+   ],
    "pngSha256": "fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d",
    "bytes": 512
   },
@@ -2085,6 +2093,10 @@
      ]
     ]
    ],
+   "footprint": [
+    2,
+    1
+   ],
    "pngSha256": "4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c",
    "bytes": 1173
   },
diff --git a/tools/art-bake/pack.ts b/tools/art-bake/pack.ts
index 3cb4412..bd56d59 100644
--- a/tools/art-bake/pack.ts
+++ b/tools/art-bake/pack.ts
@@ -23,7 +23,13 @@ export type Clip = { readonly name: string; readonly frames: readonly number[];
 export type TileProp = { readonly logic: string; readonly anim?: string };
 export type PackImage = { readonly file: string; readonly w: number; readonly h: number; readonly rgba: Uint8Array };
 export type TilesetRow = { readonly file: string; readonly kind: "tileset"; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly tile: { readonly w: number; readonly h: number }; readonly grid: { readonly columns: number; readonly rows: number }; readonly terrains: readonly Terrain[]; readonly tileProps: Readonly<Record<string, TileProp>>; readonly clips: readonly Clip[] };
-export type SpriteRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly k: number; readonly shadow: readonly Shadow[] };
+export type SpriteRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly k: number; readonly shadow: readonly Shadow[] ; readonly footprint: Footprint };
+/** A sprite's default footprint in tiles, [w, h] (DSK N1; CN-031 §4): bake output the maker's Objects picker reads, never a project field. */
+export type Footprint = readonly [number, number];
+/** Law 12: pack art stands on one tile unless its recipe says otherwise. */
+export const ONE_TILE: Footprint = [1, 1];
+/** The red house is two tiles wide, one deep (art-style L78). */
+export const HOUSE_FOOTPRINT: Footprint = [2, 1];
 export type UnitRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: "body"; readonly from: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly tile: { readonly w: number; readonly h: number }; readonly grid: { readonly columns: number; readonly rows: number }; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly clips: readonly Clip[]; readonly noMirror: boolean; readonly shadow: readonly Shadow[] };
 export type Row = TilesetRow | SpriteRow | UnitRow;
 export type Pack = { readonly images: readonly PackImage[]; readonly rows: readonly Row[] };
@@ -84,13 +90,13 @@ export function groundSheet(): { readonly image: PackImage; readonly row: Tilese
     row: { file, kind: "tileset", w, h: height, rgbaSha256: sha(rgba), tile: { w: PACK_TILE, h: PACK_TILE }, grid: { columns: COLUMNS, rows }, terrains, tileProps, clips },
   };
 }
-function spriteOf(name: string, recipe: string, made: Made): { readonly image: PackImage; readonly row: SpriteRow } {
+function spriteOf(name: string, recipe: string, made: Made, footprint: Footprint = ONE_TILE): { readonly image: PackImage; readonly row: SpriteRow } {
   const file = `pack/${name}-${PACK_TILE}.png`;
   const sprite = made.sprite;
   const rgba = colourise(sprite);
   return {
     image: { file, w: sprite.w, h: sprite.h, rgba },
-    row: { file, kind: "sprite", name, recipe, w: sprite.w, h: sprite.h, rgbaSha256: sha(rgba), anchor: { x: sprite.foot[0], y: sprite.foot[1], units: "px" }, k: made.k, shadow: made.shadow },
+    row: { file, kind: "sprite", name, recipe, w: sprite.w, h: sprite.h, rgbaSha256: sha(rgba), anchor: { x: sprite.foot[0], y: sprite.foot[1], units: "px" }, k: made.k, shadow: made.shadow, footprint },
   };
 }
 function unitOf(u: (typeof FOLK)[number]): { readonly image: PackImage; readonly row: UnitRow } {
@@ -111,7 +117,7 @@ export function buildPack(): Pack {
   const rows: Row[] = [ground.row];
   const oak400 = spriteOf("oak-400", "oak", oak(PACK_TILE, 400));
   const oak417 = spriteOf("oak-417", "oak", oak(PACK_TILE, 417, 0.92));
-  const red = spriteOf("house-red", "house-red", bakeOne("house-red", PACK_TILE));
+  const red = spriteOf("house-red", "house-red", bakeOne("house-red", PACK_TILE), HOUSE_FOOTPRINT);
   images.push(oak400.image, oak417.image, red.image);
   rows.push(oak400.row, oak417.row, red.row);
   for (const unit of FOLK.map((one) => unitOf(one)).concat(unitOf(WOLF))) {
diff --git a/tools/play-stage/board.ts b/tools/play-stage/board.ts
index 8cd693b..56a14af 100644
--- a/tools/play-stage/board.ts
+++ b/tools/play-stage/board.ts
@@ -94,7 +94,7 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
   const player = createPlayer(world, { side: sides.me, moveMs, nextId: () => `p${n += 1}`, step, spellOf: (id) => { const u = world.units.get(id); return u === undefined ? undefined : spellRef(body.rules, u.unitId); } });
   const bot = botAbilityPriority({ setup: body.rules, stepReach: step.reach, actionsPerTurn: budget.actionsPerTurn });
   const cell = cellOf(body.manifest, body.map), REACH = sheet("play:reach-player", cell), PATH = sheet("play:path-player", cell), AIM_A = sheet("play:aim-attack", cell), AIM_S = sheet("play:aim-spell", cell);
-  const placed = objectsOf(body.map);
+  const placed = objectsOf(body.map, cell);
   const gestures = createGestureMapper({ cellPx: cell.w, tapMaxPx: 12, holdMs: 500 }, { cols: world.grid.cols, rows: world.grid.rows, unitAt: (at) => world.units.occupantAt(at) });
   const fx = createPlayFx(body.effects, (caster, ref) => { const id = world.units.get(caster)?.unitId; return id === undefined || body.fxOf === undefined ? undefined : body.fxOf[`${id}|${ref}`]; }, body.fxBuiltins, cell), paint = new Map<string, { readonly sprite: string; readonly asset: SceneAsset }>(), seen = new Map<string, string>();
   let looks = dress(world.grid, body.looks, false, cell), artBox: Record<string, SceneAsset> | null = null, artKey = "", shots: Readonly<Record<string, SceneAsset>> = {}, drawn: SceneLayer[] = [], memo = new WeakMap<readonly SceneLayer[], readonly SceneLayer[]>();
diff --git a/tools/play-stage/objects.ts b/tools/play-stage/objects.ts
index 5927ce7..f66f096 100644
--- a/tools/play-stage/objects.ts
+++ b/tools/play-stage/objects.ts
@@ -1,26 +1,21 @@
+import { standAll } from "../../src/core/grid/index.ts";
+import { readNudge, seatOf, type TileSize } from "../../src/project/read/placed.ts";
 import type { SceneObject } from "../../src/runtime/scene/world-scene.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
-const ONE = 1;
 const whole = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
-/** A map's placed objects (`objects[]`, read from the raw map doc, which keeps `assetId`) as scene objects. Default footprint 1 x 1. Objects with no asset, off the map, or whose footprint runs off the map are skipped, as the grid skips them (footprintOffMap). F4b2 adds the nudge. */
-export function objectsOf(map: unknown): SceneObject[] {
-  const doc = isObj(map) ? map : {}, list = Array.isArray(doc["objects"]) ? doc["objects"] : [], cols = whole(doc["cols"]) ? doc["cols"] : 0, rows = whole(doc["rows"]) ? doc["rows"] : 0;
-  const out: SceneObject[] = [];
-  for (const item of list) {
-    if (!isObj(item) || typeof item["assetId"] !== "string" || !isObj(item["at"])) {
-      continue;
+/** A map's placed objects (`objects[]`, read from the raw map doc, which keeps `assetId`) as scene objects, in list order. The grid's own stand rule (`standAll`) skips the same rows the grid skips: off the map, a footprint off the map, or a blocking footprint over an earlier blocking one (QA N4). Rows with no asset are skipped after that, so they still hold their cells. With a tile size, a valid nudge rides along; a bad one is dropped (`nudgeInvalid` is the reader's). Default footprint 1 x 1. */
+export function objectsOf(map: unknown, tile?: TileSize): SceneObject[] {
+  const doc = isObj(map) ? map : {}, list: unknown[] = Array.isArray(doc["objects"]) ? doc["objects"] : [], cols = whole(doc["cols"]) ? doc["cols"] : 0, rows = whole(doc["rows"]) ? doc["rows"] : 0;
+  const seats = list.map(seatOf), out: SceneObject[] = [];
+  standAll(seats, cols, rows).forEach((stand, i) => {
+    const item = list[i], seat = seats[i];
+    if (stand.code !== null || !isObj(item) || seat === undefined || typeof item["assetId"] !== "string") {
+      return;
     }
-    const c = item["at"]["c"], r = item["at"]["r"];
-    if (!whole(c) || !whole(r) || c < 0 || r < 0 || c >= cols || r >= rows) {
-      continue;
-    }
-    const fp = item["footprint"], footprint = isObj(fp) && whole(fp["w"]) && whole(fp["h"]) && fp["w"] >= 1 && fp["h"] >= 1 ? { w: fp["w"], h: fp["h"] } : undefined;
-    if (c + (footprint?.w ?? ONE) > cols || r + ONE < (footprint?.h ?? ONE)) {
-      continue;
-    }
-    out.push({ assetId: item["assetId"], at: { c, r }, ...(footprint === undefined ? {} : { footprint }) });
-  }
+    const nudge = tile === undefined ? null : readNudge(item["nudge"], tile).nudge;
+    out.push({ assetId: item["assetId"], at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }) });
+  });
   return out;
 }
 /** The asset ids the map's objects name, each once. */
```

## Tests (6 new; FLOOR 1368 → 1374)
`tests/tools/f4b2a-stand-nudge.test.ts`:
1. The stand rule: in list order, off-map `at`, off-map footprint and a blocking overlap are named and skipped; a non-blocking object never conflicts; a huge footprint is refused by its corners.
2. N4: Test's `objectsOf` skips the blocking overlapper the grid skips, and only that row.
3. The nudge reader: integer art px within half the tile size (inclusive, per axis); anything else is bad; the tile size order `map.tile`, `settings.tileSize`, 16.
4. `nudgeInvalid`: once per bad object, with its path; the stored value is kept.
5. Test: the house's nudge adds to its footprint shift (x right, y down) and never moves `at`, the row sort or the grid; a bad nudge draws as none.
6. The manifest column: the oaks `[1, 1]`, the red house `[2, 1]`; unit rows and the project's assets carry none.

## Plants (kit, not counted)
`python3 handoff/steps/tests/step-f4b2a/plants-f4b2a.py .` applies three plants one at a time, runs the F4b2a tests, and restores each file (plant c also regenerates the manifest):
- **a** N4 skip removed in Test's object loader (`tools/play-stage/objects.ts`): tests exit 1, fail 1, CAUGHT.
- **b** nudge bound check dropped (`src/project/read/placed.ts`): tests exit 1, fail 3, CAUGHT.
- **c** manifest `footprint` column dropped (`tools/art-bake/pack.ts`, manifest regenerated): tests exit 1, fail 1, CAUGHT.
It ends with `restored: clean` and `PLANTS PASS`.

## Acceptance
1. Every blob in the Files table matches (`git ls-tree HEAD <file>`).
2. `npm ci && npm run green` exits 0: 1374 pass, 0 fail, `check:floor OK (pass 1374, floor 1374)`, `check:law OK (src)`, `check:diff findings: 0`.
3. Step size 292 (+229 −63) against your base.
4. `npx tsc -p tools/tsconfig.json --noEmit` shows only the three known error lines.
5. The plants print `PLANTS PASS`.
6. The b2s smoke (`handoff/steps/tests/step-f3c-b2s/smoke.mjs`) prints 37 ok and `SMOKE PASS`.
7. `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51db…`; `git diff --stat <base> HEAD -- tools/art-bake/pack` is empty.
8. HANDBACK.md is the last commit, quotes the tip sha and test counts, and has § Helpers & self-review; `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f4b2a` prints `handback paths: 0 hits`.

## Must NOT
- No edits outside the Files table; no maker change (`tools/maker/**`, `src/editor/**` are F4b2b); no game rule in `src/core/**` or `src/sim/**`; no format change, version bump or dependency.
- `src/types/core-types.ts`, `tools/art-bake/body.ts`, the baked PNGs, `docs/**`, any kit folder, `package.json` and `package-lock.json` stay as they are.
- Never publish a page.

## EA trial record (2026-12-17, London UTC+0)
Fresh clone at `8f99af17`, trial commit tree `c67251ba…`: step size 292 (+229 −63); green 1374 pass / 0 fail, floor OK, check:law OK, check:diff 0; tools tsc 3 known lines; plants a, b, c CAUGHT; b2s smoke 37 ok, SMOKE PASS; b2s SHA256SUMS `cb9e37b4`; body.ts `4977e22c`; core-types `897d51db`; baked PNGs unchanged. An earlier green run overlapped a plant run in the same folder and failed the two manifest tests; the clean rerun passed.
