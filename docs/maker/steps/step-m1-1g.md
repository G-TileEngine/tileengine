# Step M1-1g: optional object facing end-to-end (Part 1, Item 1, slice g)

**Done means:** a placed map object may carry optional `facing` (`"N"`, `"E"`, `"S"` or `"W"`, project-format r47 CN-034). Absent means no stored facing. The reader keeps stored data and never rewrites it. A present `facing` that is `null` or anything other than those four letters is hard H2 `invalidValue` at `maps/<id>.json#/objects/<i>/facing`. A valid `facing` on a recipe-backed object, or on an asset whose `clips[]` names no facing clip, is warning `objectFacingUnused`, and the object is drawn as today.

One resolver in `src/project/read/placed.ts` picks the frame for the Editor, Test and exported games. An object asset is directional when its `clips[]` names a facing clip, bare `down`/`left`/`right`/`up` or `idle-<facing>` (`down` = S, `left` = W, `right` = E, `up` = N). The frame is the exact facing clip, else `down`, else the default frame (frame 0, as drawn today). A directional asset with `facing` omitted draws `down`, else the default frame. Objects are never mirrored and never rotated. `footprint`, `blocks`, `blocks_los` and `blocks_shots` never change with facing. `map` stays v5 and `core-types.ts` is untouched.

The Editor draws the picked frame for a placed asset object. The placed-object sheet shows a Facing row (South, North, East, West) only when the object's asset is directional, and a facing whose own frame was not drawn is not offered. Each tap stores that facing as one map edit, so Undo and Redo step it, and the choice survives reload. The Objects picker also offers a project sprite that has facing clips and is not worn by a unit; sprites without clips stay as before. The shell registry declares the object Turn / Facing action behind capability `multiFacing`; no radial is mounted by this step.

Test and exported games carry the picked frame on the scene object (`SceneObject.frame`), and the scene passes it to the standing it draws. Recipe objects ignore facing and draw their one baked picture. Export keeps `facing` on the exported row as stored; recipe bakes and their content-addressed PNG ids are unchanged, so `tools/export/bake-recipes.ts` is not edited.

M1-1a2 persistent stage DOM, M1-1b camera and Recentre pill, M1-1c selection and `MakerCommand` Undo/Redo, M1-1d hit-testing, M1-1e Empty starter-pack lazy copy, M1-1f I-DIM resize guardrail, the action gate and the save flushes are unchanged. With 5 new tests in `tests/tools/m1-1g-facing.test.ts` (FLOOR `1482` -> `1487`), 262 counted numstat lines (+237 -25) in the EA trial.

## Scope & layer rules

- **Reader helper (`src/project/read/placed.ts`):** `readObjectFacing`, `objectDirectional`, `objectDrawnFacing`, `objectFrame`.
- **Reader (`src/project/load/read-project.ts`):** H2 `invalidValue` for a bad `objects[].facing`; warning `objectFacingUnused` when facing is set on a recipe object or a non-directional asset.
- **Editor data (`src/editor/stage/objects.ts`):** `Placed.facing` carries the stored value; `setFacing` writes or removes it.
- **Editor draw (`tools/maker/map-pictures.ts`, `tools/maker/stage.ts`):** placed asset objects draw the picked frame.
- **Editor sheet (`tools/maker/stage.ts`, `tools/maker/tool-bar.ts`):** Facing row and `s:obj-face:<F>` action.
- **Registry (`tools/maker/registry.ts`):** declares `radial:object-face` (Turn / Facing, needs `multiFacing`).
- **Scene (`src/runtime/scene/world-scene.ts`):** optional `SceneObject.frame`, passed to the object standing.
- **Play (`tools/play-stage/objects.ts`, `recipe-objects.ts`, `placed-frozen.ts`):** asset objects get the picked frame from the manifest clips; recipe objects unchanged.
- **Layer rules:** the maker only authors data and the engine runs the rules. `src/core/` and `src/sim/` are untouched. `tools/maker/*.ts` must not contain `kind === ` (P2) or the More or Play glyphs (F1).

## Out of scope / do not touch

- Recipe facing variants: not in Milestone 1. A recipe object with facing keeps the warning and draws its single picture.
- Mirroring props to fake a facing.
- Mounting the radial wheel.
- The pre-existing overlap of the M1-1b Recentre pill with the tile-sheet painting Done button: M1-1g does not own stage chrome and does not change it.
- Later slices.
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-1g builder never publishes `gh-pages`.
- Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply.

## Files

| File | Action | Blob |
|---|---|---|
| `src/editor/stage/objects.ts` | M | `f1452fa` |
| `src/project/load/read-project.ts` | M | `376c5ff` |
| `src/project/read/placed.ts` | M | `25617ca` |
| `src/runtime/scene/world-scene.ts` | M | `fc86811` |
| `tests/FLOOR` | M | `84abd85` |
| `tests/tools/m1-1g-facing.test.ts` | A | `57fef07` |
| `tools/maker/map-pictures.ts` | M | `aac79d3` |
| `tools/maker/registry.ts` | M | `2af97eb` |
| `tools/maker/stage.ts` | M | `3ff7190` |
| `tools/maker/tool-bar.ts` | M | `6059e2e` |
| `tools/play-stage/objects.ts` | M | `86abb0a` |
| `tools/play-stage/placed-frozen.ts` | M | `9254522` |
| `tools/play-stage/recipe-objects.ts` | M | `6ea9b0b` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

`tests/tools/m1-1g-facing.test.ts` has 5 tests:
1. Resolver: S/N/E/W pick frames 0/1/2/3 on the knight clips; omitted, null and bad draw down; a missing left falls back to down, else the default frame; a non-directional asset returns null; `readObjectFacing` marks null and `"e"` bad.
2. Reader: null, `"down"` and `1` are hard `invalidValue`; facing on the house (no facing clips) or on a recipe object warns `objectFacingUnused`; omitted facing is clean.
3. Test draw: the placed object carries frames 0, 1, 2, 3 for S, N, E, W and frame 0 when omitted on a directional asset; the house carries no frame; without the manifest no frame is set.
4. Editor: the object sheet shows Facing on the directional object; tapping East stores `"E"` and presses East; Undo removes it; the house sheet has no Facing row; `setFacing(..., null)` removes the field; the registry declares `radial:object-face`.
5. Export: `facing` is kept on the exported rows, footprint and asset unchanged, and the recipe bake's asset id equals the base export.

## Base

- Build on main `696faabd1360f77d1ebff547882c8aafc003c52e` (FLOOR 1482). Current `origin/main` is that commit, a docs-only child of `a697b639` (the M1-1f merge, PR #184) that adds the M1-1f QA kit review, branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1g kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1g.md` and cut `step/m1-1g-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `120419d3`, tree `b652f914` on `696faabd`; full diff)

```diff
diff --git a/src/editor/stage/objects.ts b/src/editor/stage/objects.ts
index c9370dc..f1452fa 100644
--- a/src/editor/stage/objects.ts
+++ b/src/editor/stage/objects.ts
@@ -1,5 +1,5 @@
 import { footprintCells, ONE_CELL, standAll, type Footprint } from "../../core/grid/index.ts";
-import { readNudge, seatOf, type Seat, type TileSize } from "../../project/read/placed.ts";
+import { readNudge, seatOf, type ObjFacing, type Seat, type TileSize } from "../../project/read/placed.ts";
 import type { Sq } from "../../types/core-types.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
@@ -8,7 +8,7 @@ const side = (v: unknown): number => (typeof v === "number" && Number.isInteger(
 /** A placed recipe reference on a map object. */
 export type PlacedRecipe = { readonly ref: string; readonly params?: Readonly<Record<string, string | number | boolean>>; readonly seed?: number };
 /** A placed object the maker shows: its list index, asset or recipe, standing cells, and its drawn nudge (none when bad). */
-export type Placed = { readonly index: number; readonly assetId: string | null; readonly recipe: PlacedRecipe | null; readonly seat: Seat; readonly cells: readonly Sq[]; readonly nudge: { readonly x: number; readonly y: number } };
+export type Placed = { readonly index: number; readonly assetId: string | null; readonly recipe: PlacedRecipe | null; readonly seat: Seat; readonly cells: readonly Sq[]; readonly nudge: { readonly x: number; readonly y: number }; readonly facing?: unknown };
 const NO_NUDGE = { x: 0, y: 0 } as const;
 const rowsOf = (map: Obj): unknown[] => [...list(map["objects"])];
 function recipeOf(row: Obj): PlacedRecipe | null {
@@ -31,7 +31,7 @@ export function placedRows(map: Obj, tile: TileSize): Placed[] {
     if (stand.code !== null || !isObj(row) || seat === undefined) return;
     const assetId = typeof row["assetId"] === "string" ? row["assetId"] : null, recipe = assetId === null ? recipeOf(row) : null;
     if (assetId !== null || recipe !== null) {
-      out.push({ index, assetId, recipe, seat, cells: stand.cells, nudge: readNudge(row["nudge"], tile).nudge ?? NO_NUDGE });
+      out.push({ index, assetId, recipe, seat, cells: stand.cells, nudge: readNudge(row["nudge"], tile).nudge ?? NO_NUDGE, ...(Object.hasOwn(row, "facing") ? { facing: row["facing"] } : {}) });
     }
   });
   return out;
@@ -63,6 +63,11 @@ export function addRecipeObject(map: Obj, id: string, ref: string, at: Sq, fp: F
   return withRows(map, [...rowsOf(map), { id, recipe: { ref }, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);
 }
 export const moveObject = (map: Obj, index: number, at: Sq): Obj => edit(map, index, (row) => ({ ...row, at: { c: at.c, r: at.r } }));
+/** M1-1g: sets one placed object's facing (one undoable map edit); null removes it. */
+export const setFacing = (map: Obj, index: number, facing: ObjFacing | null): Obj => edit(map, index, (row) => {
+    const rest = Object.fromEntries(Object.entries(row).filter(([k]) => k !== "facing"));
+    return facing === null ? rest : { ...rest, facing };
+  });
 export const setBlocks = (map: Obj, index: number, on: boolean): Obj => edit(map, index, (row) => ({ ...row, blocks: on }));
 export const removeObject = (map: Obj, index: number): Obj => withRows(map, rowsOf(map).filter((_row, i) => i !== index));
 /** One nudge-pad step in art px, kept within half a tile on each axis (CN-031 bounds). A bad stored nudge starts from 0, 0. {0, 0} removes the key. Null when the step changes nothing. */
diff --git a/src/project/load/read-project.ts b/src/project/load/read-project.ts
index 89751d7..376c5ff 100644
--- a/src/project/load/read-project.ts
+++ b/src/project/load/read-project.ts
@@ -1,4 +1,4 @@
-import { nudgeTile, readNudge } from "../read/placed.ts";
+import { nudgeTile, objectDirectional, readNudge, readObjectFacing } from "../read/placed.ts";
 import { readShadow } from "../read/shadow.ts";
 import { readManifest, readMap, readProjectRecipes, readSetup, readStage, readUnit, type ReadResult } from "../read/index.ts";
 import { mapEntryDrops, placementDrops } from "./drops.ts";
@@ -92,10 +92,17 @@ function warns(slice: Obj, project: Obj, maps: Readonly<Record<string, Doc>>, se
     const layers = list(isObj(map["background"]) ? map["background"]["layers"] : undefined); if (layers.length > 3) rows.push(row("overCap", "warning", `maps/${id}.json#/background/layers`, String(layers.length)));
     layers.forEach((layer, i) => { if (!isObj(layer)) return; const depth = layer["depth"]; if (typeof depth === "number" && (depth < 0 || depth > 1)) rows.push(row("outOfRange", "warning", `maps/${id}.json#/background/layers/${i}/depth`)); if (!advanced && (layer["fit"] === "cover" || layer["fit"] === "stretch")) rows.push(row("advancedRenderInactive", "info", `maps/${id}.json#/background/layers/${i}/fit`, "fit")); });
     const tile = nudgeTile(map, settings);
+    const bag = isObj(project["assets"]) ? project["assets"] : {};
     list(map["objects"]).forEach((obj, i) => {
       if (isObj(obj) && readNudge(obj["nudge"], tile).bad) {
         rows.push(row("nudgeInvalid", "warning", `maps/${id}.json#/objects/${i}/nudge`));
       }
+      if (isObj(obj) && Object.hasOwn(obj, "facing")) {
+        const face = readObjectFacing(obj["facing"]), aid = obj["assetId"], meta = typeof aid === "string" && Object.hasOwn(bag, aid) ? bag[aid] : undefined;
+        if (face.bad) {
+          rows.push(row("invalidValue", "hard", `maps/${id}.json#/objects/${i}/facing`, "objects[].facing"));
+        } else if (face.facing !== undefined && (typeof obj["recipe"] === "object" || !objectDirectional(isObj(meta) ? meta["clips"] : undefined))) rows.push(row("objectFacingUnused", "warning", `maps/${id}.json#/objects/${i}/facing`));
+      }
     });
   }
 }
diff --git a/src/project/read/placed.ts b/src/project/read/placed.ts
index 64129b4..25617ca 100644
--- a/src/project/read/placed.ts
+++ b/src/project/read/placed.ts
@@ -38,3 +38,31 @@ export function seatOf(item: unknown): Seat {
   const row = isObj(item) ? item : {}, at = isObj(row["at"]) && whole(row["at"]["c"]) && whole(row["at"]["r"]) ? { c: row["at"]["c"], r: row["at"]["r"] } : NOWHERE, fp = row["footprint"];
   return { at, ...(isObj(fp) && whole(fp["w"]) && whole(fp["h"]) && fp["w"] >= 1 && fp["h"] >= 1 ? { footprint: { w: fp["w"], h: fp["h"] } } : {}), blocks: row["blocks"] === true };
 }
+/** M1-1g placed-object facing (project-format r47, CN-034): "N" | "E" | "S" | "W", render only. */
+const SOUTH: ObjFacing = "S";
+export type ObjFacing = "N" | "E" | "S" | "W";
+/** One objects[] row's stored facing: absent is omitted; any other value (null included) is bad and drawn as omitted, and the stored value is never rewritten. */
+export function readObjectFacing(v: unknown): { readonly facing?: ObjFacing; readonly bad: boolean } {
+  return v === undefined ? { bad: false } : v === "N" || v === "E" || v === "S" || v === "W" ? { facing: v, bad: false } : { bad: true };
+}
+const FACE_CLIP = { N: "up", E: "right", S: "down", W: "left" } as const;
+const clipFrame = (clips: unknown, name: string): number | null => {
+  for (const c of Array.isArray(clips) ? clips : []) {
+    const f: unknown = isObj(c) && c["name"] === name && Array.isArray(c["frames"]) ? c["frames"][0] : undefined;
+    if (whole(f) && f >= 0) return f;
+  }
+  return null;
+};
+const faceOf = (clips: unknown, dir: string): number | null => clipFrame(clips, dir) ?? clipFrame(clips, "idle-" + dir);
+/** An object asset is directional when its clips[] names a facing clip (bare down/left/right/up or idle-<facing>). */
+export const objectDirectional = (clips: unknown): boolean => ["down", "left", "right", "up"].some((dir) => faceOf(clips, dir) !== null);
+/** The frame a placed object draws: exact facing clip, then down, then the default frame (null = frame 0, as drawn today). Omitted, null or bad facing on a directional asset draws down. Never mirrored. */
+export function objectFrame(clips: unknown, facing: unknown): number | null {
+  if (!objectDirectional(clips)) return null;
+  const got = readObjectFacing(facing).facing ?? SOUTH, dir = FACE_CLIP[got];
+  return faceOf(clips, dir) ?? (dir === "down" ? null : faceOf(clips, "down"));
+}
+/** True when the asset drew this facing's own clip (exact match), so the Maker offers that facing. */
+export function objectDrawnFacing(clips: unknown, facing: ObjFacing): boolean {
+  return faceOf(clips, FACE_CLIP[facing]) !== null;
+}
diff --git a/src/runtime/scene/world-scene.ts b/src/runtime/scene/world-scene.ts
index b4c7b15..fc86811 100644
--- a/src/runtime/scene/world-scene.ts
+++ b/src/runtime/scene/world-scene.ts
@@ -4,7 +4,7 @@ import { SHADOW_ID, badMs, clipEvents, clipPoints, createFxLive, createSeeThroug
 export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean; readonly shadow?: readonly Shadow[] };
 export type SceneLayer = { readonly tileset: string | null; readonly aboveUnits: boolean; readonly visible: boolean; readonly tiles: readonly (number | null)[] };
 export type SceneUnit = { readonly id: string; readonly sprite: string; readonly at: { readonly c: number; readonly r: number }; readonly offset: { readonly dx: number; readonly dy: number } | null; readonly facing: "N" | "E" | "S" | "W" | null; readonly alive: boolean; readonly action?: string };
-export type SceneObject = { readonly assetId: string; readonly at: { readonly c: number; readonly r: number }; readonly z?: number; readonly motion?: Motion | null; readonly footprint?: { readonly w: number; readonly h: number }; readonly nudge?: { readonly x: number; readonly y: number } };
+export type SceneObject = { readonly assetId: string; readonly at: { readonly c: number; readonly r: number }; readonly z?: number; readonly motion?: Motion | null; readonly footprint?: { readonly w: number; readonly h: number }; readonly nudge?: { readonly x: number; readonly y: number }; readonly frame?: number };
 export type SceneWorld = {
   readonly cols: number; readonly rows: number; readonly tileW: number; readonly tileH: number; readonly mapSeed: number;
   readonly assets: Readonly<Record<string, SceneAsset>>; readonly layers: readonly SceneLayer[];
@@ -72,7 +72,7 @@ function placeObjects(list: Standing[], world: SceneWorld): Standing[] {
 }
 function standings(world: SceneWorld, wm: WorldMotion, reduce: boolean): Standing[] {
   const out: Standing[] = [];
-  for (const o of world.objects) { const asset = world.assets[o.assetId]; if (asset === undefined) continue; const chosen = reduce ? null : pickMotion(asset.motion, undefined, o.motion); const planned = chosen === null ? null : wm.plan(chosen, asset.styled === true ? world.style?.ramps : undefined, false /* EA 33i A/B ruling 2: objects never play a clip yet, so clips never block sway */, asset.sheet.fw, asset.sheet.fh, who(o.assetId, asset.sheet.id)); out.push({ kind: "object", sheet: asset.sheet, c: o.at.c, r: o.at.r, ...(o.z === undefined ? {} : { z: o.z }), ...(planned === null ? {} : { motion: planned }) }); }
+  for (const o of world.objects) { const asset = world.assets[o.assetId]; if (asset === undefined) continue; const chosen = reduce ? null : pickMotion(asset.motion, undefined, o.motion); const planned = chosen === null ? null : wm.plan(chosen, asset.styled === true ? world.style?.ramps : undefined, false /* EA 33i A/B ruling 2: objects never play a clip yet, so clips never block sway */, asset.sheet.fw, asset.sheet.fh, who(o.assetId, asset.sheet.id)); out.push({ kind: "object", sheet: asset.sheet, c: o.at.c, r: o.at.r, ...(o.z === undefined ? {} : { z: o.z }), ...(o.frame === undefined ? {} : { frame: o.frame }), ...(planned === null ? {} : { motion: planned }) }); }
   for (const u of shown(world).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))) { const asset = world.assets[u.sprite]; if (asset === undefined) continue; const pick = pickClip(asset, u.action ?? "idle", u.facing); out.push({ kind: "unit", sheet: asset.sheet, c: u.at.c, r: u.at.r, key: u.id, ...(u.offset === null ? {} : { dx: u.offset.dx * world.tileW, dy: u.offset.dy * world.tileH }), ...(pick.clip === undefined ? {} : { clip: pick.clip }), ...(pick.frame === undefined ? {} : { frame: pick.frame }), ...(pick.flipX ? { flipX: true } : {}) }); }
   return out;
 }
diff --git a/tests/FLOOR b/tests/FLOOR
index 3d9eda7..84abd85 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1482
+1487
diff --git a/tests/tools/m1-1g-facing.test.ts b/tests/tools/m1-1g-facing.test.ts
new file mode 100644
index 0000000..57fef07
--- /dev/null
+++ b/tests/tools/m1-1g-facing.test.ts
@@ -0,0 +1,149 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { setFacing } from "../../src/editor/stage/objects.ts";
+import { readProject } from "../../src/project/load/index.ts";
+import type { ReportRow } from "../../src/project/load/types.ts";
+import { objectDirectional, objectFrame, readObjectFacing } from "../../src/project/read/placed.ts";
+import { gameZip } from "../../tools/export/game.ts";
+import { unzipStore } from "../../tools/export/zip.ts";
+import { loadPictures } from "../../tools/maker/map-pictures.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { REGISTRY } from "../../tools/maker/registry.ts";
+import { bindStage, stageClick, stageScreen } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { createPlay } from "../../tools/play-stage/board.ts";
+import { objectsOf } from "../../tools/play-stage/objects.ts";
+import { openProject } from "../../tools/play-stage/project.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const DEMO = join(root, "data/templates/demo.tileproj"), MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stage_01JDAS00000000000000000001";
+const KNIGHT = "asset_341db3a88e232227", HOUSE = "asset_4e35d3f410735c07";
+const FAKE_PLAY: Readonly<Record<string, string>> = { "build.json": "{\n  \"commit\": \"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\",\n  \"node\": \"v24\",\n  \"files\": { \"index.html\": \"0\" }\n}\n", "index.html": '<canvas id="board"></canvas>' };
+type Obj = Record<string, unknown>;
+const readDemo = (): { text: Record<string, string>; assets: Record<string, Uint8Array> } => {
+  const text: Record<string, string> = {}, assets: Record<string, Uint8Array> = {};
+  const walk = (at: string, base: string): void => {
+    for (const name of readdirSync(at)) {
+      const p = join(at, name), rel = base === "" ? name : `${base}/${name}`;
+      if (statSync(p).isDirectory()) {
+        walk(p, rel);
+      } else if (rel.startsWith("assets/")) assets[rel.slice(7)] = new Uint8Array(readFileSync(p));
+      else text[rel] = readFileSync(p, "utf8");
+    }
+  };
+  walk(DEMO, "");
+  return { text, assets };
+};
+/** The demo with house-1 on the knight's 4-facing sheet (frames idle down 0, up 1, right 2, left 3) and the given facing. */
+const faced = (facing?: unknown, assetId = KNIGHT, recipe = false): { text: Record<string, string>; assets: Record<string, Uint8Array> } => {
+  const d = readDemo(), map = JSON.parse(d.text[MAP] ?? "{}") as Obj;
+  map["objects"] = (map["objects"] as Obj[]).map((o) => {
+    if (o["id"] !== "house-1") return o;
+    const row: Obj = recipe ? { ...o, recipe: { ref: "moss-crate@1" } } : { ...o, assetId };
+    if (!recipe && assetId !== HOUSE) {
+      row["assetId"] = assetId;
+    }
+    if (facing !== undefined) {
+      row["facing"] = facing;
+    }
+    return row;
+  });
+  d.text[MAP] = JSON.stringify(map);
+  return d;
+};
+const rows = (d: { text: Record<string, string> }): ReportRow[] => {
+  const p = parseProject(d.text);
+  return (p.ok ? readProject(p.files).report : []).filter((r) => r.path.includes("/objects/") && r.path.endsWith("/facing"));
+};
+const clips = [["idle-down", 0], ["idle-up", 1], ["idle-right", 2], ["idle-left", 3]].map(([name, f]) => ({ name, frames: [f] }));
+
+test("M1-1g facing resolver: exact clip, then down, then default; never mirrored; omitted draws down", () => {
+  assert.deepEqual(["S", "N", "E", "W"].map((f) => objectFrame(clips, f)), [0, 1, 2, 3]);
+  assert.deepEqual([objectFrame(clips, undefined), objectFrame(clips, null), objectFrame(clips, "down")], [0, 0, 0]);
+  const noLeft = clips.filter((c) => c.name !== "idle-left");
+  assert.equal(objectFrame(noLeft, "W"), 0);
+  assert.equal(objectFrame([{ name: "right", frames: [5] }, { name: "left", frames: [6] }], "W"), 6);
+  assert.equal(objectFrame([{ name: "right", frames: [5] }], "W"), null);
+  assert.deepEqual([objectDirectional([]), objectDirectional(clips), objectFrame(undefined, "E")], [false, true, null]);
+  assert.deepEqual([readObjectFacing(undefined), readObjectFacing("E"), readObjectFacing(null), readObjectFacing("e")], [{ bad: false }, { facing: "E", bad: false }, { bad: true }, { bad: true }]);
+});
+
+test("M1-1g reader: null or other facing is H2 invalidValue; facing on a 1-frame asset or recipe warns objectFacingUnused; stored data kept", () => {
+  assert.deepEqual(rows(faced()), []);
+  assert.deepEqual(rows(faced("E")).map((r) => [r.code, r.severity]), []);
+  assert.deepEqual(rows(faced(null)).map((r) => [r.code, r.severity]), [["invalidValue", "hard"]]);
+  assert.deepEqual(rows(faced("down")).map((r) => [r.code, r.severity]), [["invalidValue", "hard"]]);
+  assert.deepEqual(rows(faced(1)).map((r) => [r.code, r.severity]), [["invalidValue", "hard"]]);
+  assert.deepEqual(rows(faced("E", HOUSE)).map((r) => [r.code, r.severity]), [["objectFacingUnused", "warning"]]);
+  assert.deepEqual(rows(faced("E", HOUSE, true)).map((r) => [r.code, r.severity]), [["objectFacingUnused", "warning"]]);
+  assert.deepEqual(rows(faced(undefined, HOUSE)).map((r) => r.code), []);
+});
+
+test("M1-1g Test draw: placed object carries its facing frame; recipes and 1-frame assets stay frame 0 as today", () => {
+  const scene = (d: { text: Record<string, string> }) => {
+    const p = parseProject(d.text);
+    assert.equal(p.ok, true);
+    const o = openProject(p.ok ? p.files : {});
+    assert.ok(o.docs !== null);
+    return createPlay(o.docs).scene().objects;
+  };
+  const frameAt = (d: { text: Record<string, string> }, id: string) => scene(d).find((o) => o.at.c === 3 && o.at.r === 6 && (id === "" || o.assetId === id))?.frame;
+  assert.deepEqual(["S", "N", "E", "W"].map((f) => frameAt(faced(f), KNIGHT)), [0, 1, 2, 3]);
+  assert.equal(frameAt(faced(), KNIGHT), 0);
+  assert.equal(frameAt(faced("E", HOUSE), HOUSE), undefined);
+  assert.equal(objectsOf(JSON.parse(faced("W").text[MAP] ?? "{}"), undefined, JSON.parse(faced("W").text["project.json"] ?? "{}"))[2]?.frame, 3);
+  assert.equal(objectsOf(JSON.parse(faced("W").text[MAP] ?? "{}"))[2]?.frame, undefined);
+});
+
+test("M1-1g Editor: object sheet shows Facing only on a directional asset, a tap stores it as one undoable edit, and the editor draws the facing frame", async () => {
+  const d = faced(), parsed = parseProject(d.text);
+  console.log("BEFORE", stageScreen.length);
+  assert.equal(parsed.ok, true);
+  if (!parsed.ok) return;
+  const io = { store: memoryStore(), id: "m1_1g", now: "2026-12-21T00:00:00.000Z", bytes: () => new Uint8Array(16) };
+  for (const [k, v] of Object.entries(d.text)) await io.store.write(`${prefix("m1_1g")}${k}`, v);
+  for (const [k, v] of Object.entries(d.assets)) await io.store.writeBytes(`${prefix("m1_1g")}assets/${k}`, v);
+  bindStage(STAGE, "m1_1g");
+  await loadPictures(io.store, prefix("m1_1g"), d.text);
+  let host = await stageClick("s:tool:objects", STAGE, { files: d.text, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io);
+  host = await stageClick("s:cell:3,6", STAGE, host, io);
+  let html = stageScreen(STAGE, host);
+  assert.equal(html.includes('aria-label="Facing: East"'), true);
+  host = await stageClick("s:obj-face:E", STAGE, host, io);
+  const saved = parseProject(host.files), objs = saved.ok ? ((saved.files[MAP] as Obj)["objects"] as Obj[]) : [];
+  assert.equal(objs.find((o) => o["id"] === "house-1")?.["facing"], "E");
+  html = stageScreen(STAGE, host);
+  const knightTall = html.match(/data-act="s:cell:3,6"[^>]*>(?:(?!<\/button>).)*?<i class="tall obj" style="[^"]*background:url\([^)]*\) (-?[\d.]+)px/)?.[1];
+  assert.equal(knightTall !== undefined && Number(knightTall) < 0, true);
+  assert.equal(html.includes('aria-pressed="true" aria-label="Facing: East"'), true);
+  host = await stageClick("s:undo", STAGE, host, io);
+  const undone = parseProject(host.files);
+  assert.equal(undone.ok && Object.hasOwn(((undone.files[MAP] as Obj)["objects"] as Obj[]).find((o) => o["id"] === "house-1") ?? {}, "facing"), false);
+  const h = faced(undefined, HOUSE), hp = parseProject(h.text);
+  if (!hp.ok) return;
+  bindStage(STAGE, "m1_1g_h");
+  let hh = await stageClick("s:tool:objects", STAGE, { files: h.text, rev: storedRev(hp.files), readOnly: false, banner: null, dirty: false }, { ...io, id: "m1_1g_h" });
+  hh = await stageClick("s:cell:3,6", STAGE, hh, { ...io, id: "m1_1g_h" });
+  assert.equal(stageScreen(STAGE, hh).includes('aria-label="Facing:'), false);
+  assert.deepEqual(setFacing({ objects: [{ id: "a", facing: "N" }] }, 0, null), { objects: [{ id: "a" }] });
+  assert.equal(REGISTRY.some((r) => r.id === "radial:object-face" && r.needs.includes("multiFacing")), true);
+});
+
+test("M1-1g export: facing is kept on the exported map, footprint and blocks unchanged, and recipe bakes are unchanged", async () => {
+  const d = faced("W"), map = JSON.parse(d.text[MAP] ?? "{}") as Obj;
+  (map["objects"] as Obj[]).push({ id: "moss-2", recipe: { ref: "moss-crate@1" }, at: { c: 0, r: 0 }, facing: "E" });
+  d.text[MAP] = JSON.stringify(map);
+  const entries = Object.fromEntries(unzipStore(await gameZip(FAKE_PLAY, d.text, d.assets)).map((e) => [e.name, e.data]));
+  const files = JSON.parse(new TextDecoder().decode(entries["project/files.js"]).replace(/^export default /, "").replace(/;\s*$/, "")) as Record<string, Obj>;
+  const objs = (files[MAP]?.["objects"] ?? []) as Obj[], house = objs.find((o) => o["id"] === "house-1"), moss = objs.find((o) => o["id"] === "moss-2");
+  assert.deepEqual([house?.["facing"], house?.["footprint"], house?.["assetId"]], ["W", { w: 2, h: 1 }, KNIGHT]);
+  assert.deepEqual([moss?.["facing"], typeof moss?.["assetId"], Object.hasOwn(moss ?? {}, "recipe")], ["E", "string", false]);
+  const base = readDemo(), bEntries = Object.fromEntries(unzipStore(await gameZip(FAKE_PLAY, base.text, base.assets)).map((e) => [e.name, e.data]));
+  const bFiles = JSON.parse(new TextDecoder().decode(bEntries["project/files.js"]).replace(/^export default /, "").replace(/;\s*$/, "")) as Record<string, Obj>;
+  const bMoss = ((bFiles[MAP]?.["objects"] ?? []) as Obj[]).find((o) => o["id"] === "moss-crate-1");
+  assert.equal(moss?.["assetId"], bMoss?.["assetId"]);
+});
diff --git a/tools/maker/map-pictures.ts b/tools/maker/map-pictures.ts
index ce88e25..aac79d3 100644
--- a/tools/maker/map-pictures.ts
+++ b/tools/maker/map-pictures.ts
@@ -2,6 +2,7 @@ import type { DocText } from "../../src/editor/project/home.ts";
 import type { ProjectFiles } from "../../src/project/load/types.ts";
 import type { Sheet } from "../../src/runtime/render/types.ts";
 import { tileFor } from "../../src/editor/stage/retile.ts";
+import { objectFrame } from "../../src/project/read/placed.ts";
 import { pickClip } from "../../src/runtime/scene/world-scene.ts";
 import { assetOf, assetsOf, cellOf, layersOf } from "../play-stage/art.ts";
 import { readPicture } from "../play-stage/picture.ts";
@@ -66,10 +67,11 @@ export function artPicture(files: ProjectFiles, map: Obj, id: string): string {
   const k = asset === null ? 0 : SWATCH / Math.max(asset.sheet.fw, asset.sheet.fh);
   return asset === null || pic === undefined ? "" : frame(pic, asset.sheet, 0, k, k, "sw");
 }
+const FIRST_FRAME = 0;
 /** A placed object's picture in its `at` cell (F4b2): frame 0, foot at the bottom-centre of the footprint's bottom row, moved by its nudge (art px, y down). */
-export function objectPicture(files: ProjectFiles, map: Obj, id: string, wide: number, nudge: { readonly x: number; readonly y: number }): string {
+export function objectPicture(files: ProjectFiles, map: Obj, id: string, wide: number, nudge: { readonly x: number; readonly y: number }, facing?: unknown): string {
   const cell = cellOf(files["project.json"], map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, bag = assetsOf(files["project.json"]), pic = Object.hasOwn(pics, id) ? pics[id] : undefined;
   const asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : starterMetaIn(files, id), id, pic.w, pic.h, cell);
-  const art = asset === null || pic === undefined ? "" : frame(pic, asset.sheet, 0, kx, ky, "tall obj");
+  const art = asset === null || pic === undefined ? "" : frame(pic, asset.sheet, objectFrame(asset.clips, facing) ?? FIRST_FRAME, kx, ky, "tall obj");
   return art.replace(' style="', ` style="margin-left:${((wide - 1) * CELL_CSS) / 2 + nudge.x * kx}px;margin-bottom:${-nudge.y * ky}px;`);
 }
diff --git a/tools/maker/registry.ts b/tools/maker/registry.ts
index 6bc74e0..2af97eb 100644
--- a/tools/maker/registry.ts
+++ b/tools/maker/registry.ts
@@ -16,7 +16,8 @@ export const REGISTRY: readonly Item[] = [
   row("rail:colours", "rail", "Colours / Materials"), row("rail:lighting", "rail", "Lighting / Night", ["lighting"]), row("rail:camera", "rail", "Camera"), row("rail:rules", "rail", "Stage Rules"),
   row("drawer:terrain", "drawer", "Terrain"), row("drawer:props", "drawer", "Props"), row("drawer:recipes", "drawer", "Recipes", ["recipes"]), row("drawer:units", "drawer", "Units"), row("drawer:links", "drawer", "Links"),
   row("pill:undo", "pill", "Undo", [], editable), row("pill:map", "pill", "Map"), row("pill:play", "pill", "Play"), row("pill:more", "pill", "More"),
-  row("radial:unit", "radial", "Unit actions", [], on("unit")), row("radial:object", "radial", "Object actions", [], on("object")), row("radial:tile", "radial", "Tile actions", [], on("tile")),
+  row("radial:unit", "radial", "Unit actions", [], on("unit")), row("radial:object", "radial", "Object actions", [], on("object")),
+  row("radial:object-face", "radial", "Turn / Facing", ["multiFacing"], on("object")), row("radial:tile", "radial", "Tile actions", [], on("tile")),
   row("sheet:effects", "sheet", "Effect Studio"), row("sheet:unit", "sheet", "Unit Studio"), row("sheet:stages", "sheet", "Stages & maps"),
 ];
 /** A row shows only when its when(ctx) holds and ctx grants every capability it needs. */
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 2dd4935..3ff7190 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -25,9 +25,9 @@ import { recipeArtPicture, recipeObjectPicture } from "./recipe-pictures.ts";
 import { seg } from "./widgets.ts";
 import { aimOf, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolBar, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
 import { ONE_CELL } from "../../src/core/grid/index.ts";
-import { addObject, addRecipeObject, moveObject, nudgeObject, objectFits, placedAt, placedRows, removeObject, setBlocks, type Placed } from "../../src/editor/stage/objects.ts";
+import { addObject, addRecipeObject, moveObject, nudgeObject, objectFits, placedAt, placedRows, removeObject, setBlocks, setFacing, type Placed } from "../../src/editor/stage/objects.ts";
 import { RECIPE_CHIP_PREFIX, recipeDocsOf, recipeRefOfChip } from "../../src/editor/stage/recipe-art.ts";
-import { nudgeTile, type TileSize } from "../../src/project/read/placed.ts";
+import { nudgeTile, objectDirectional, objectDrawnFacing, readObjectFacing, type ObjFacing, type TileSize } from "../../src/project/read/placed.ts";
 import { footprintFor } from "./pack-footprints.ts";
 type Obj = Record<string, unknown>;
 type Cell = { readonly c: number; readonly r: number };
@@ -178,7 +178,7 @@ function objectArt(got: Got): Chip[] {
       worn.add(doc["sprite"]);
     }
   }
-  const assets = Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && meta["clips"] === undefined && !worn.has(id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id, tone: "other", pic: artPicture(got.parsed, got.map, id) }] : []));
+  const assets = Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && (meta["clips"] === undefined || objectDirectional(meta["clips"])) && !worn.has(id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id, tone: "other", pic: artPicture(got.parsed, got.map, id) }] : []));
   const recipes = recipeDocsOf(got.parsed).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "other", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
   const extra = starterObjects(got.parsed).map((o) => ({ id: o.id, label: o.label, tone: "other", pic: artPicture(got.parsed, got.map, o.id) }));
   const more = recipeDocsStarter(starterFiles(got.parsed)).filter((r) => !recipes.some((c) => c.id === `${RECIPE_CHIP_PREFIX}${r.ref}`)).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "other", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
@@ -195,12 +195,22 @@ const artFootprint = (got: Got, id: string): { readonly w: number; readonly h: n
   const ref = recipeRefOfChip(id);
   return ref === null ? footprintFor(id) : recipeDocsStarter(starterFiles(got.parsed)).find((r) => r.ref === ref)?.footprint ?? ONE_CELL;
 };
+const SOUTH_FACE = "S";
+/** M1-1g: Facing buttons on the placed-object sheet, only for a directional asset; a facing whose own frame was not drawn is not offered. */
+function faceRow(got: Got, row: Placed): string {
+  if (row.assetId === null) return "";
+  const root = got.parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {}, bag = isObj(project["assets"]) ? project["assets"] : {}, meta = Object.hasOwn(bag, row.assetId) ? bag[row.assetId] : undefined, clips = isObj(meta) ? meta["clips"] : undefined;
+  if (!objectDirectional(clips)) return "";
+  const cur = readObjectFacing(row.facing).facing ?? SOUTH_FACE, faces: readonly (readonly [ObjFacing, string])[] = [["S", "South"], ["N", "North"], ["E", "East"], ["W", "West"]];
+  const opts = faces.filter(([f]) => f === cur || objectDrawnFacing(clips, f)).map(([f, word]) => `<button type="button" class="seg-opt" aria-pressed="${f === cur}" aria-label="Facing: ${word}"${f === cur ? "" : ` data-act="s:obj-face:${f}"`}><span>${word}</span></button>`).join("");
+  return `<div class="seg-row"><span class="seg-label">Facing</span><span class="seg" role="group">${opts}</span></div>`;
+}
 function objectsHtml(got: Got, others: boolean): string {
   const row = sess.obj === null ? null : openRow(got), art = objectArt(got);
   if (row !== null) {
     const cid = row.recipe !== null ? `${RECIPE_CHIP_PREFIX}${row.recipe.ref}` : row.assetId ?? NO_NAME;
     const fallback = row.recipe !== null ? row.recipe.ref : row.assetId ?? NO_NAME;
-    return placedSheet(art.find((chip) => chip.id === cid)?.label ?? fallback, row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"));
+    return placedSheet(art.find((chip) => chip.id === cid)?.label ?? fallback, row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"), faceRow(got, row));
   }
   return objectsSheet(sess.aim, others, art, sess.art, "");
 }
@@ -330,7 +340,7 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
     const who = mark === null ? "" : `<span class="who">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
     const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
     const sit = seatsBy.get(`${c},${r}`), wide = sit === undefined ? 1 : (sit.seat.footprint ?? ONE_CELL).w;
-    const art = sit === undefined || sess.simple ? "" : sit.recipe !== null ? recipeObjectPicture(files, map, sit.recipe, wide, sit.nudge) : sit.assetId === null ? "" : objectPicture(files, map, sit.assetId, wide, sit.nudge);
+    const art = sit === undefined || sess.simple ? "" : sit.recipe !== null ? recipeObjectPicture(files, map, sit.recipe, wide, sit.nudge) : sit.assetId === null ? "" : objectPicture(files, map, sit.assetId, wide, sit.nudge, sit.facing);
     const pics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id) + art, bare = pics !== "" && glyph === "" ? " pic-on" : "";
     const marked = `${coversBy.has(`${c},${r}`) ? " data-obj" : ""}${ghost.cells.has(`${c},${r}`) ? ` data-ghost="${ghost.cls}"` : ""}`;
     html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"${marked}>${pics}<span>${esc(text)}</span>${who}${star}</button>`;
@@ -580,6 +590,10 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     return commitMap(io, { ...host, files: starterPlace(host.files, art, ref) }, ref === null ? addObject(got.map, id, art, at, fp, PLACE_BLOCKS) : addRecipeObject(got.map, id, ref, at, fp, PLACE_BLOCKS), got.map);
   }
   const row = openRow(got);
+  if (act.startsWith("s:obj-face:") && row !== null) {
+    const f = act.slice(11);
+    return f === "N" || f === "E" || f === "S" || f === "W" ? commitMap(io, host, setFacing(got.map, row.index, f), got.map) : kept(host);
+  }
   if (act === "s:obj-blocks" && row !== null) {
     if (!row.seat.blocks && !objectFits(got.map, row.seat.at, row.seat.footprint ?? ONE_CELL, true, row.index, busyAt(got, placed))) {
       sess.note = CANT;
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index 4ceb368..6059e2e 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -59,9 +59,9 @@ export function ghostLine(fits: boolean, place: boolean): string {
 }
 const ARROWS: readonly (readonly [string, string, string])[] = [["l", "←", "Nudge left"], ["u", "↑", "Nudge up"], ["d", "↓", "Nudge down"], ["r", "→", "Nudge right"]];
 /** A placed object's sheet (F4b2): blocks, the 4-arrow nudge pad in art px, Move and Delete. */
-export function placedSheet(name: string, blocks: boolean, nudge: { readonly x: number; readonly y: number }, block: string): string {
+export function placedSheet(name: string, blocks: boolean, nudge: { readonly x: number; readonly y: number }, block: string, face = ""): string {
   const pad = ARROWS.map(([dir, glyph, label]) => `<button type="button" class="btn icon" data-act="s:nudge:${dir}" aria-label="${label}">${glyph}</button>`).join("");
-  const body = `${block}<p class="sub">Nudge ${nudge.x}, ${nudge.y} px</p><div class="pad">${pad}</div><button type="button" class="btn ghost" data-act="s:obj-move">Move</button><button type="button" class="btn danger" data-act="s:obj-delete">Delete</button><button type="button" class="btn ghost" data-act="s:obj-done">Done</button>`;
+  const body = `${face}${block}<p class="sub">Nudge ${nudge.x}, ${nudge.y} px</p><div class="pad">${pad}</div><button type="button" class="btn ghost" data-act="s:obj-move">Move</button><button type="button" class="btn danger" data-act="s:obj-delete">Delete</button><button type="button" class="btn ghost" data-act="s:obj-done">Done</button>`;
   return toolSheet("objects", `${esc(name)}${blocks ? " · Blocks the way" : ""}`, body);
 }
 function row(act: string, glyph: IconName, name: string, meta: string, danger: boolean): string {
diff --git a/tools/play-stage/objects.ts b/tools/play-stage/objects.ts
index f66f096..86abb0a 100644
--- a/tools/play-stage/objects.ts
+++ b/tools/play-stage/objects.ts
@@ -1,11 +1,12 @@
 import { standAll } from "../../src/core/grid/index.ts";
-import { readNudge, seatOf, type TileSize } from "../../src/project/read/placed.ts";
+import { objectFrame, readNudge, seatOf, type TileSize } from "../../src/project/read/placed.ts";
 import type { SceneObject } from "../../src/runtime/scene/world-scene.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const whole = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
 /** A map's placed objects (`objects[]`, read from the raw map doc, which keeps `assetId`) as scene objects, in list order. The grid's own stand rule (`standAll`) skips the same rows the grid skips: off the map, a footprint off the map, or a blocking footprint over an earlier blocking one (QA N4). Rows with no asset are skipped after that, so they still hold their cells. With a tile size, a valid nudge rides along; a bad one is dropped (`nudgeInvalid` is the reader's). Default footprint 1 x 1. */
-export function objectsOf(map: unknown, tile?: TileSize): SceneObject[] {
+/** M1-1g: with the project manifest, a placed object on a directional asset carries the frame its facing picks. */
+export function objectsOf(map: unknown, tile?: TileSize, manifest?: unknown): SceneObject[] {
   const doc = isObj(map) ? map : {}, list: unknown[] = Array.isArray(doc["objects"]) ? doc["objects"] : [], cols = whole(doc["cols"]) ? doc["cols"] : 0, rows = whole(doc["rows"]) ? doc["rows"] : 0;
   const seats = list.map(seatOf), out: SceneObject[] = [];
   standAll(seats, cols, rows).forEach((stand, i) => {
@@ -13,10 +14,14 @@ export function objectsOf(map: unknown, tile?: TileSize): SceneObject[] {
     if (stand.code !== null || !isObj(item) || seat === undefined || typeof item["assetId"] !== "string") {
       return;
     }
-    const nudge = tile === undefined ? null : readNudge(item["nudge"], tile).nudge;
-    out.push({ assetId: item["assetId"], at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }) });
+    const nudge = tile === undefined ? null : readNudge(item["nudge"], tile).nudge, frame = objectFrame(clipsIn(manifest, item["assetId"]), item["facing"]);
+    out.push({ assetId: item["assetId"], at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }), ...(frame === null ? {} : { frame }) });
   });
   return out;
 }
+const clipsIn = (manifest: unknown, id: unknown): unknown => {
+  const proj = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, bag = isObj(proj["assets"]) ? proj["assets"] : {}, meta = typeof id === "string" && Object.hasOwn(bag, id) ? bag[id] : undefined;
+  return isObj(meta) ? meta["clips"] : undefined;
+};
 /** The asset ids the map's objects name, each once. */
 export const objectAssets = (map: unknown): string[] => [...new Set(objectsOf(map).map((o) => o.assetId))].sort();
diff --git a/tools/play-stage/placed-frozen.ts b/tools/play-stage/placed-frozen.ts
index b37f5af..9254522 100644
--- a/tools/play-stage/placed-frozen.ts
+++ b/tools/play-stage/placed-frozen.ts
@@ -6,6 +6,6 @@ import type { SceneAsset, SceneObject } from "../../src/runtime/scene/world-scen
 export type BakedMapObjects = { readonly objects: readonly SceneObject[]; readonly assets: Readonly<Record<string, SceneAsset>>; readonly pixels: ReadonlyMap<string, Pixels> };
 
 /** Release seam for exported games: every used recipe is already a frozen PNG assetId (RE1f), so only assetId rows are drawn and no recipe interpreter ships. */
-export function objectsWithRecipes(_manifest: unknown, map: unknown, tile: TileSize | undefined): BakedMapObjects {
-  return { objects: objectsOf(map, tile), assets: {}, pixels: new Map<string, Pixels>() };
+export function objectsWithRecipes(manifest: unknown, map: unknown, tile: TileSize | undefined): BakedMapObjects {
+  return { objects: objectsOf(map, tile, manifest), assets: {}, pixels: new Map<string, Pixels>() };
 }
diff --git a/tools/play-stage/recipe-objects.ts b/tools/play-stage/recipe-objects.ts
index ac43190..6ea9b0b 100644
--- a/tools/play-stage/recipe-objects.ts
+++ b/tools/play-stage/recipe-objects.ts
@@ -1,6 +1,6 @@
 import { createRecipeCache, type RecipeParamValues } from "../../src/art/index.ts";
 import { standAll } from "../../src/core/grid/index.ts";
-import { readNudge, seatOf, type TileSize } from "../../src/project/read/placed.ts";
+import { objectFrame, readNudge, seatOf, type TileSize } from "../../src/project/read/placed.ts";
 import { resolveRecipeTile } from "../../src/project/read/recipe.ts";
 import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { SceneAsset, SceneObject } from "../../src/runtime/scene/world-scene.ts";
@@ -22,7 +22,8 @@ export function objectsWithRecipes(manifest: unknown, map: unknown, tile: TileSi
     if (stand.code !== null || !isObj(item) || seat === undefined) return;
     const nudge = tile === undefined ? null : readNudge(item["nudge"], tile).nudge;
     if (typeof item["assetId"] === "string") {
-      objects.push({ assetId: item["assetId"], at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }) });
+      const proj = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, bag = isObj(proj["assets"]) ? proj["assets"] : {}, meta = Object.hasOwn(bag, item["assetId"]) ? bag[item["assetId"]] : undefined, frame = objectFrame(isObj(meta) ? meta["clips"] : undefined, item["facing"]);
+      objects.push({ assetId: item["assetId"], at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }), ...(frame === null ? {} : { frame }) });
       return;
     }
     const rec = item["recipe"];
```

## Verification

- `npm run green`: 1487 pass, 0 fail (FLOOR 1487); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0 warnings.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh 696faabd`: 262 changed lines (+237 -25), under the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on port 8988: 37/37 ok (`SMOKE PASS`); HUD ungraded @390 and @360: 0 px differ outside the board between look on and off.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1487/0, and the folder keeps 0 entries.
- The reference diff applies with `git apply --check` on a clean `696faabd` checkout and gives tree `b652f914`.
- Chrome check of the built maker, headless, touch, at 390x844 and 360x800, compared with the base build (same results at both sizes). The served Demo template's house-1 was pointed at the knight sheet (idle down 0, up 1, right 2, left 3) so the placed object is directional:
  - Before any facing, the directional object draws frame 0 (down): background offset -0px. The object sheet shows Facing: South (pressed), North, East, West.
  - Facing East stores `"E"` and draws frame 2 (offset -108px); West stores `"W"`, frame 3 (-162px); North stores `"N"`, frame 1 (-54px). The grid node is the same after the tap (no stage rebuild). Base shows no Facing row and keeps offset -0px.
  - With the Objects tool closed, Undo returns to `"W"` (-162px) and Redo to `"N"` (-54px).
  - Reload keeps `"N"` and frame 1. Overflow 0.
  - Demo Test opens; Play HUD Recentre is 88.9x48. The Test screenshots are byte-identical to base, but in this Test view the placed object is outside the visible board at 390 and drawn as a plain tan square at 360 on both builds, so the live Test picture does not show the facing frame. Test frame choice is covered by unit test 3.
  - The house as the 1-frame house-red-32 shows no Facing row, and its sheet still has Blocks the way.
  - 0 console or page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched. `src/core/`, `src/sim/`, `tools/f3c-trial/` and `tools/f3c-b-trial/` are unchanged.
