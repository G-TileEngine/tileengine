# Step M1-1f: I-DIM resize guardrail (Part 1, Item 1, slice f)

**Done means:** every map keeps the I-DIM invariant after a resize: `logic.terrain`, the optional `logic.lanes` and every `layers[].tiles` have exactly `cols * rows` entries, on grow and on shrink, on both axes. `resizeMap` in `src/editor/stage/resize.ts` now gives a present layer whose `tiles` array is missing a full array, fills the new cells of a plain picture layer (a layer with a tileset that is not `autotile: 8`) with that layer's most common tile instead of `null`, so grown cells draw art instead of a blank Floor box, and ends by checking I-DIM on its result; if the result still breaks I-DIM it reports one `mapEntryDropped` row with field `dims`, which the maker shows in the existing Resize ask sheet as a wall-edge line only if it ever happens. `retile` in `src/editor/stage/retile.ts` returns the map unchanged when `logic.terrain` does not have `cols * rows` entries, instead of writing tiles from a terrain array indexed by the wrong size; a layer whose tiles are short is still re-tiled, because re-tiling writes a full array. The reader (`readProject`) reports the existing hard H5 code `terrainLength` for a present layer whose `tiles` is missing or not an array, and for a present `logic.lanes` whose length is not `cols * rows`; absent `layers` stays valid, and the loader never repairs or drops (Data & Save Keeper's ruling). On shrink, a map object whose footprint (bottom-left cell `at`, width to the right, height upward) leaves the new map is removed and reported as `placementDropped` with list `objects`, so the Resize sheet asks "An object outside the new size will be removed" before applying, the same way it already asks for spawns, NPCs, enemies, links and wall edges. Undo of a resize uses the existing Rooms "Changed · Undo" toast and restores the earlier map. The M1-1a2 persistent stage DOM, the M1-1b camera and Recentre pill, the M1-1c selection and `MakerCommand` Undo/Redo, the M1-1d hit-testing, the M1-1e Empty starter-pack lazy copy, the action `gate` and the save flushes are unchanged. With 5 new tests in `tests/tools/m1-1f-resize.test.ts` (FLOOR `1477` -> `1482`), 221 counted numstat lines (+216 -5) in the EA trial.

## Scope & layer rules

- **Resize (`src/editor/stage/resize.ts`):** new exported `dimsOk(map)` checks I-DIM. `plainFill(layer)` returns the most common numeric tile of a plain picture layer, or `null` for autotile layers and layers without a tileset. `sizedLayer` resizes every present layer, including one with no `tiles` array. `trimObjects` removes objects whose footprint leaves the new map. The result is checked with `dimsOk`.
- **Retile (`src/editor/stage/retile.ts`):** returns the map unchanged when `logic.terrain` is not an array of `cols * rows` entries.
- **Reader (`src/project/load/read-project.ts`):** H5 `terrainLength` also covers a present layer with missing or non-array `tiles`, and a present `logic.lanes` of the wrong length. No new report code is added; EA's `mapDimsMismatch` is folded into DSK's existing `terrainLength`, as the plan suggests.
- **Maker (`tools/maker/rooms.ts`):** `say` gives the object drop its own plain sentence. No other Maker change.
- **Layer rules:** the maker only authors data and the engine runs the rules. `src/core/` and `src/sim/` are untouched. `tools/maker/*.ts` must not contain `kind === ` (P2) or the More or Play glyphs (F1).

## Out of scope / do not touch

- Warning `layerTileInvalid` for a tile entry that is not an integer or `null` (a DSK proposal, not part of I-DIM).
- Growing the Empty template past 1x1.
- Redo for Rooms changes: the Rooms toast offers Undo only, as before this step.
- M1-1g and later slices.
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-1f builder never publishes `gh-pages`.
- Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply.

## Files

| File | Action | Blob |
|---|---|---|
| `src/editor/stage/resize.ts` | M | `f29a244` |
| `src/editor/stage/retile.ts` | M | `27d9d8e` |
| `src/project/load/read-project.ts` | M | `89751d7` |
| `tests/FLOOR` | M | `3d9eda7` |
| `tests/editor/stage-rooms.test.ts` | M | `971e237` |
| `tests/tools/m1-1f-resize.test.ts` | A | `de78b0b` |
| `tools/maker/rooms.ts` | M | `cf91071` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

`tests/tools/m1-1f-resize.test.ts` has 5 tests:
1. Resize matrix on the Demo map: grow cols, grow rows, grow both, shrink cols, shrink rows, shrink both keep I-DIM, no `null` ground tiles, reader has no hard rows; 6x9 to 24x24 to 6x9 keeps I-DIM and gives back the original terrain.
2. Shrink drops objects whose footprint leaves the map and reports them; spawns, NPCs and links outside are dropped; objects fully inside stay.
3. Plain picture layer: grown cells get the layer's most common tile, not `null`; existing cells keep their tiles.
4. Empty project after M1-1e paint and placement: 1x1 to 4x4 and back to 1x1 keeps I-DIM and drawn ground.
5. Guard: `retile` leaves a map whose terrain breaks I-DIM unchanged, and `resizeMap` repairs a short map; the reader reports H5 `terrainLength` for a missing `tiles` array and a wrong `lanes` length; Demo and Empty templates stay clean.

`tests/editor/stage-rooms.test.ts`: the existing resize expectation gains the three `objects` drops (oak at 4,2, oak at 5,5, house at 3,6) that a 4x10 resize of the Demo map now reports.

## Base

- Build on main `e10af3de08a7f6f4420f71e6ffd64de3e628a72b` (FLOOR 1477). Current `origin/main` is that commit, a docs-only child of `5788998` (the M1-1e merge, PR #183) that adds the M1-1e QA kit review, branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-1f kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-1f.md` and cut `step/m1-1f-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `8f5fd3ee`, tree `ba7da4cf` on `e10af3de`; full diff)

```diff
diff --git a/src/editor/stage/resize.ts b/src/editor/stage/resize.ts
index 7f70913..f29a244 100644
--- a/src/editor/stage/resize.ts
+++ b/src/editor/stage/resize.ts
@@ -1,8 +1,9 @@
 type Obj = Record<string, unknown>;
 type Sq = { readonly c: number; readonly r: number };
-export type PlaceDrop = { readonly code: "placementDropped"; readonly stageId: string; readonly list: "playerSpawns" | "neutrals" | "enemyPool" | "links"; readonly index: number; readonly reason: "outsideMap"; readonly path: string; readonly sq: Sq | null; readonly unitId?: string };
-export type EdgeDrop = { readonly code: "mapEntryDropped"; readonly mapId: string; readonly field: "edges"; readonly index: number; readonly reason: "outsideMap"; readonly path: string };
+export type PlaceDrop = { readonly code: "placementDropped"; readonly stageId: string; readonly list: "playerSpawns" | "neutrals" | "enemyPool" | "links" | "objects"; readonly index: number; readonly reason: "outsideMap"; readonly path: string; readonly sq: Sq | null; readonly unitId?: string };
+export type EdgeDrop = { readonly code: "mapEntryDropped"; readonly mapId: string; readonly field: "edges" | "dims"; readonly index: number; readonly reason: "outsideMap"; readonly path: string };
 export type Drop = PlaceDrop | EdgeDrop;
+const NONE = 0;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const clone = <T>(v: T): T => structuredClone(v);
@@ -58,6 +59,79 @@ export function resizeMap(mapPath: string, map: Obj, stages: readonly { readonly
   const nextLogic: Obj = { ...logic, terrain: crop(list(logic["terrain"]), oldC, oldR, cols, rows, floor), palette, edges: keptEdges };
   if (Array.isArray(logic["lanes"])) nextLogic["lanes"] = crop(logic["lanes"], oldC, oldR, cols, rows, 0);
   const next = clone(map); next["cols"] = cols; next["rows"] = rows; next["logic"] = nextLogic;
-  if (Array.isArray(map["layers"])) next["layers"] = list(map["layers"]).map((layer) => (isObj(layer) && Array.isArray(layer["tiles"]) ? { ...layer, tiles: crop(layer["tiles"], oldC, oldR, cols, rows, null) } : layer));
+  if (Array.isArray(map["layers"])) {
+    next["layers"] = list(map["layers"]).map((layer) => sizedLayer(layer, oldC, oldR, cols, rows));
+  }
+  const keptObjects = trimObjects(map, cols, rows, mapPath, mapId, drops);
+  if (keptObjects !== null) {
+    next["objects"] = keptObjects;
+  }
+  if (!dimsOk(next)) {
+    drops.push({ code: "mapEntryDropped", mapId, field: "dims", index: 0, reason: "outsideMap", path: `${mapPath}#/logic/terrain` });
+  }
   return { map: next, stages: nextStages, rows: drops };
 }
+/** M1-1f I-DIM: logic.terrain, optional logic.lanes and every layers[].tiles have exactly cols * rows entries. */
+export function dimsOk(map: Obj): boolean {
+  const cols = typeof map["cols"] === "number" ? map["cols"] : -1, rows = typeof map["rows"] === "number" ? map["rows"] : -1, n = cols * rows;
+  const logic = isObj(map["logic"]) ? map["logic"] : {};
+  if (!Array.isArray(logic["terrain"]) || logic["terrain"].length !== n) {
+    return false;
+  }
+  if (logic["lanes"] !== undefined && (!Array.isArray(logic["lanes"]) || logic["lanes"].length !== n)) {
+    return false;
+  }
+  return list(map["layers"]).every((layer) => isObj(layer) && Array.isArray(layer["tiles"]) && layer["tiles"].length === n);
+}
+/** A plain picture layer (a tileset, not autotile 8) fills new cells with its most common tile, so grown cells draw art instead of a blank Floor box. */
+function plainFill(layer: Obj): number | null {
+  if (typeof layer["tileset"] !== "string" || layer["autotile"] === 8) {
+    return null;
+  }
+  const counts = new Map<number, number>();
+  for (const t of list(layer["tiles"])) {
+    if (typeof t === "number") {
+      counts.set(t, (counts.get(t) ?? NONE) + 1);
+    }
+  }
+  let best: number | null = null, bestN = 0;
+  for (const [t, k] of [...counts].sort((a, b) => a[0] - b[0])) {
+    if (k > bestN) {
+      best = t;
+      bestN = k;
+    }
+  }
+  return best;
+}
+/** One layer resized to cols x rows; a missing tiles array becomes a full array. */
+function sizedLayer(layer: unknown, oldC: number, oldR: number, cols: number, rows: number): unknown {
+  if (!isObj(layer)) {
+    return layer;
+  }
+  const fill = plainFill(layer), src = Array.isArray(layer["tiles"]) ? layer["tiles"] : [];
+  return { ...layer, tiles: crop(src, oldC, oldR, cols, rows, fill) };
+}
+/** M1-1f: objects whose footprint (bottom-left cell at, w right, h up) leaves the new map are removed and reported. */
+function trimObjects(map: Obj, cols: number, rows: number, mapPath: string, mapId: string, drops: Drop[]): unknown[] | null {
+  if (!Array.isArray(map["objects"])) {
+    return null;
+  }
+  const kept: unknown[] = [];
+  let changed = false;
+  map["objects"].forEach((obj, i) => {
+    const at = isObj(obj) ? atOf(obj, false) : null;
+    if (!isObj(obj) || at === null) {
+      kept.push(obj);
+      return;
+    }
+    const fp = isObj(obj["footprint"]) ? obj["footprint"] : {};
+    const w = typeof fp["w"] === "number" ? fp["w"] : 1, h = typeof fp["h"] === "number" ? fp["h"] : 1;
+    if (inside(at.c, at.r, cols, rows) && at.c + w <= cols && at.r - h + 1 >= 0) {
+      kept.push(obj);
+      return;
+    }
+    changed = true;
+    drops.push({ code: "placementDropped", stageId: mapId, list: "objects", index: i, reason: "outsideMap", path: `${mapPath}#/objects/${i}`, sq: at });
+  });
+  return changed ? kept : null;
+}
diff --git a/src/editor/stage/retile.ts b/src/editor/stage/retile.ts
index b8fb23e..27d9d8e 100644
--- a/src/editor/stage/retile.ts
+++ b/src/editor/stage/retile.ts
@@ -33,6 +33,10 @@ export function retile(map: Obj, manifest: unknown): Obj {
     const c = i % cols, r = Math.floor(i / cols), type = typeAt(c, r);
     return type === null ? null : tileFor(meta, type, maskAt(c, r, type));
   });
+  const logicIn = isObj(map["logic"]) ? map["logic"] : {}, terrainIn = logicIn["terrain"];
+  if (!Array.isArray(terrainIn) || terrainIn.length !== cols * rows) {
+    return map;
+  }
   const fit = (layer: unknown): boolean => isObj(layer) && layer["autotile"] === 8 && typeof layer["tileset"] === "string" && Object.hasOwn(assets, layer["tileset"]) && isObj(assets[layer["tileset"]]) && (assets[layer["tileset"]] as Obj)["kind"] === "tileset";
   if (!list(map["layers"]).some(fit)) return map;
   return { ...map, layers: list(map["layers"]).map((layer) => (fit(layer) && isObj(layer) ? { ...layer, tiles: tiles(assets[String(layer["tileset"])]) } : layer)) };
diff --git a/src/project/load/read-project.ts b/src/project/load/read-project.ts
index 71ea0f1..89751d7 100644
--- a/src/project/load/read-project.ts
+++ b/src/project/load/read-project.ts
@@ -128,7 +128,10 @@ export function readProject(files: ProjectFiles): ProjectLoad {
       const terrain = isObj(doc["logic"]) && Array.isArray(doc["logic"]["terrain"]) ? doc["logic"]["terrain"] : null;
       const badLen = terrain !== null && terrain.length !== n;
       if (badLen && terrain !== null) rows.push(row("terrainLength", "hard", `${path}#/logic/terrain`, `found ${terrain.length}`));
-      if (list(doc["layers"]).some((layer) => isObj(layer) && Array.isArray(layer["tiles"]) && layer["tiles"].length !== n)) rows.push(row("terrainLength", "hard", `${path}#/layers`));
+      if (list(doc["layers"]).some((layer) => isObj(layer) && (!Array.isArray(layer["tiles"]) || layer["tiles"].length !== n))) rows.push(row("terrainLength", "hard", `${path}#/layers`));
+      if (isObj(doc["logic"]) && doc["logic"]["lanes"] !== undefined && (!Array.isArray(doc["logic"]["lanes"]) || doc["logic"]["lanes"].length !== n)) {
+        rows.push(row("terrainLength", "hard", `${path}#/logic/lanes`));
+      }
       if (!badLen) note(readMap(doc), path, rows);
     } else if (slot === "stage") { if (id !== null) { stages[id] = doc; stageAt[id] = path; } note(readStage(doc, LIMITS), path, rows); }
     else if (slot === "unit") { if (id !== null) units[id] = doc; note(readUnit(doc), path, rows); }
diff --git a/tests/FLOOR b/tests/FLOOR
index 3ffc420..3d9eda7 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1477
+1482
diff --git a/tests/editor/stage-rooms.test.ts b/tests/editor/stage-rooms.test.ts
index 389524e..971e237 100644
--- a/tests/editor/stage-rooms.test.ts
+++ b/tests/editor/stage-rooms.test.ts
@@ -66,6 +66,9 @@ test("stages and maps", () => {
     ["neutrals", 1, "outsideMap", { c: 4, r: 4 }, "unit_01JDAN00000000000000000007", true],
     ["neutrals", 2, "outsideMap", { c: 5, r: 4 }, "unit_01JDAN00000000000000000005", true],
     ["playerSpawns", 0, "outsideMap", { c: 5, r: 0 }, null, true],
+    ["objects", 0, "outsideMap", { c: 4, r: 2 }, null, true],
+    ["objects", 1, "outsideMap", { c: 5, r: 5 }, null, true],
+    ["objects", 2, "outsideMap", { c: 3, r: 6 }, null, true],
   ]);
   assert.deepEqual(sized.rows.filter((row) => row.code === "mapEntryDropped"), [{ code: "mapEntryDropped", mapId, field: "edges", index: 1, reason: "outsideMap", path: `${mapHit.path}#/logic/edges/1` }]);
   const next: Record<string, Obj> = { ...files, [mapHit.path]: sized.map }; for (const item of sized.stages) next[item.path] = item.doc;
diff --git a/tests/tools/m1-1f-resize.test.ts b/tests/tools/m1-1f-resize.test.ts
new file mode 100644
index 0000000..de78b0b
--- /dev/null
+++ b/tests/tools/m1-1f-resize.test.ts
@@ -0,0 +1,124 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { dimsOk, resizeMap } from "../../src/editor/stage/resize.ts";
+import { retile } from "../../src/editor/stage/retile.ts";
+import { readProject } from "../../src/project/load/index.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { setStarter, starterGround, starterPlace } from "../../tools/maker/starter.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const readDir = (rel: string): Record<string, string> => {
+  const out: Record<string, string> = {};
+  const walk = (at: string, base: string): void => {
+    for (const name of readdirSync(at, { withFileTypes: true })) {
+      const path = join(at, name.name), key = base + name.name;
+      if (name.isDirectory()) {
+        walk(path, key + "/");
+      } else if (name.name.endsWith(".json")) {
+        out[key] = readFileSync(path, "utf8");
+      }
+    }
+  };
+  walk(join(root, rel), "");
+  return out;
+};
+const parsed = (text: Record<string, string>): Record<string, Obj> => {
+  const got = parseProject(text);
+  if (!got.ok) {
+    throw new Error(got.message);
+  }
+  return got.files as Record<string, Obj>;
+};
+const demoText = readDir("data/templates/demo.tileproj"), emptyText = readDir("data/templates/empty.tileproj");
+const demo = parsed(demoText), empty = parsed(emptyText);
+const demoMapPath = Object.keys(demo).find((p) => p.startsWith("maps/")) ?? "", emptyMapPath = Object.keys(empty).find((p) => p.startsWith("maps/")) ?? "";
+const stagesOf = (files: Record<string, Obj>): { path: string; doc: Obj }[] => Object.entries(files).filter(([p]) => p.startsWith("stages/")).map(([path, doc]) => ({ path, doc }));
+const layersOf = (m: Obj): Obj[] => (Array.isArray(m["layers"]) ? m["layers"].filter(isObj) : []);
+const hard = (files: Record<string, Obj>): string[] => readProject(files).report.filter((r) => r.severity === "hard").map((r) => r.code);
+const resized = (files: Record<string, Obj>, mapPath: string, cols: number, rows: number): { map: Obj; files: Record<string, Obj>; drops: number } => {
+  const sized = resizeMap(mapPath, files[mapPath] ?? {}, stagesOf(files), cols, rows), next: Record<string, Obj> = { ...files, [mapPath]: retile(sized.map, files["project.json"]) };
+  for (const st of sized.stages) {
+    next[st.path] = st.doc;
+  }
+  return { map: next[mapPath] ?? {}, files: next, drops: sized.rows.length };
+};
+const check = (m: Obj, c: number, r: number, drawn: boolean): void => {
+  const logic = isObj(m["logic"]) ? m["logic"] : {};
+  assert.equal(dimsOk(m), true);
+  assert.equal((logic["terrain"] as unknown[]).length, c * r);
+  for (const layer of layersOf(m)) {
+    assert.equal((layer["tiles"] as unknown[]).length, c * r);
+    if (drawn) {
+      assert.equal((layer["tiles"] as unknown[]).includes(null), false);
+    }
+  }
+};
+
+test("M1-1f resize matrix on the Demo map: grow cols, rows, both and shrink cols, rows, both keep I-DIM, no null ground tiles, reader clean; 6x9 to 24x24 to 6x9", () => {
+  for (const [c, r] of [[8, 9], [6, 12], [8, 12], [4, 9], [6, 5], [4, 5]] as const) {
+    const got = resized(demo, demoMapPath, c, r);
+    check(got.map, c, r, true);
+    assert.deepEqual(hard(got.files), []);
+  }
+  const big = resized(demo, demoMapPath, 24, 24), back = resized(big.files, demoMapPath, 6, 9);
+  check(big.map, 24, 24, true);
+  check(back.map, 6, 9, true);
+  assert.deepEqual((back.map["logic"] as Obj)["terrain"], (demo[demoMapPath]?.["logic"] as Obj)["terrain"]);
+});
+
+test("M1-1f shrink drops objects whose footprint leaves the map and reports them; spawns and units outside are dropped; objects fully inside stay", () => {
+  const small = resized(demo, demoMapPath, 4, 6);
+  const ids = (Array.isArray(small.map["objects"]) ? small.map["objects"].filter(isObj) : []).map((o) => o["id"]);
+  assert.deepEqual(ids, ["moss-crate-1"]);
+  assert.equal(small.drops >= 3, true);
+  assert.equal((resized(demo, demoMapPath, 6, 9).map["objects"] as unknown[]).length, 4);
+  for (const st of stagesOf(small.files)) {
+    for (const key of ["playerSpawns", "neutrals", "links"]) {
+      for (const e of Array.isArray(st.doc[key]) ? st.doc[key] as unknown[] : []) {
+        const at = isObj(e) && isObj(e["at"]) ? e["at"] : isObj(e) ? e : {};
+        assert.equal(Number(at["c"]) < 4 && Number(at["r"]) < 6, true, key);
+      }
+    }
+  }
+});
+
+test("M1-1f plain picture layer: grown cells get the layer's most common tile, not null (no blank Floor boxes); existing cells keep their tiles", () => {
+  const map: Obj = { id: "m", cols: 3, rows: 2, logic: { terrain: [0, 0, 0, 0, 0, 0], palette: { "0": "floor" }, edges: [] }, layers: [{ id: "ground", tileset: "asset_x", tiles: [7, 7, 3, 7, 3, 7] }] };
+  const layer = layersOf(resizeMap("maps/m.json", map, [], 5, 3).map)[0] ?? {}, tiles = layer["tiles"] as unknown[];
+  assert.equal(tiles.length, 15);
+  assert.equal(tiles.includes(null), false);
+  assert.deepEqual([tiles[0], tiles[2], tiles[4], tiles[10]], [7, 3, 7, 7]);
+});
+
+test("M1-1f Empty project after M1-1e paint and placement: 1x1 to 4x4 and back to 1x1 keeps I-DIM and drawn ground", () => {
+  setStarter(demoText, {});
+  const g = starterGround(emptyText, empty[emptyMapPath] ?? {});
+  const withOak = starterPlace(g.files, "asset_07aac8f778572536", null);
+  const files: Record<string, Obj> = { ...parsed(withOak), [emptyMapPath]: retile(g.map, parsed(withOak)["project.json"]) };
+  assert.equal(layersOf(files[emptyMapPath] ?? {}).length, 1);
+  const big = resized(files, emptyMapPath, 4, 4), back = resized(big.files, emptyMapPath, 1, 1);
+  check(big.map, 4, 4, true);
+  check(back.map, 1, 1, true);
+  assert.equal(layersOf(back.map).length, 1);
+  assert.deepEqual(hard(big.files), []);
+});
+
+test("M1-1f guard: retile leaves a map that breaks I-DIM unchanged and resizeMap repairs it; reader reports H5 terrainLength for a missing tiles array and a wrong lanes length", () => {
+  const broken: Obj = { id: "m", cols: 2, rows: 2, logic: { terrain: [0], palette: { "0": "floor" }, edges: [] }, layers: [{ id: "ground", tileset: "asset_1acb525986a436a3", autotile: 8, tiles: [0] }] };
+  assert.equal(dimsOk(broken), false);
+  assert.equal(retile(broken, demo["project.json"]), broken);
+  assert.equal(dimsOk(resizeMap("maps/m.json", broken, [], 2, 2).map), true);
+  const noTiles = structuredClone(demo), dm = noTiles[demoMapPath] ?? {};
+  dm["layers"] = layersOf(dm).map((layer) => Object.fromEntries(Object.entries(layer).filter(([k]) => k !== "tiles")));
+  assert.equal(hard(noTiles).includes("terrainLength"), true);
+  const lanes = structuredClone(demo), lm = lanes[demoMapPath] ?? {};
+  (lm["logic"] as Obj)["lanes"] = [0, 1];
+  assert.equal(hard(lanes).includes("terrainLength"), true);
+  assert.deepEqual(hard(demo), []);
+  assert.deepEqual(hard(empty), []);
+});
diff --git a/tools/maker/rooms.ts b/tools/maker/rooms.ts
index f42cd21..cf91071 100644
--- a/tools/maker/rooms.ts
+++ b/tools/maker/rooms.ts
@@ -43,6 +43,9 @@ const kept = (host: Host, banner: string | null): RoomHit => ({ files: host.file
 const who = (list: string): string => (list === "playerSpawns" ? "Your team start" : list === "neutrals" ? "NPC" : "Enemy");
 export function say(row: Drop, ask: boolean): string {
   if (row.code === "mapEntryDropped") return ask ? "A wall edge outside the new size will be removed" : "A wall edge was outside the map and was removed";
+  if (row.code === "placementDropped" && row.list === "objects") {
+    return ask ? "An object outside the new size will be removed" : "An object was outside the map and was removed";
+  }
   const at = row.sq === null ? "" : ` at ${row.sq.c},${row.sq.r}`;
   return ask ? `${who(row.list)}${at} will be removed` : `${who(row.list)}${at} was outside the map and was removed`;
 }
```

## Verification

- `npm run green`: 1482 pass, 0 fail (FLOOR 1482); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0 warnings.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh e10af3de`: 221 changed lines (+216 -5), under the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on port 8987: 37/37 ok (`SMOKE PASS`); HUD ungraded @390 and @360: 0 px differ outside the board between look on and off.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1482/0, and the folder keeps 0 entries.
- The reference diff applies with `git apply --check` on a clean `e10af3de` checkout and gives tree `ba7da4cf`.
- Chrome check of the built maker, headless, touch, at 390x844 and 360x800, compared with the base build (same results at both sizes):
  - Demo 6x9 to 12x12: 144 cells, 0 cells without a ground picture; terrain 144, ground layer 144 with 0 null tiles; camera re-fits (scale 0.580 at 390, 0.536 at 360), padding 0px, no overflow. Reload draws the same 12x12 board. Same as base.
  - Demo back to 6x9: 54 cells, all pictured, camera back to margins 51/51 and 134/134 at 390, 36/36 and 112/112 at 360; all 4 objects, spawns and NPCs kept. Same as base.
  - Demo 6x9 to 4x5: the ask sheet lists the two team starts, two NPCs and four objects outside the new size; after Resize anyway the map has 0 objects (base keeps 4 objects outside the map), 20 cells all pictured.
  - Rooms Undo after the grow restores 6x9; it writes `#app` once and mounts a new grid because the map size changes, the same as base. The Rooms toast has no Redo, as on base.
  - Empty project, Floor painted, 1x1 to 4x4: 16 cells, 0 without a picture; terrain 16, ground 16 with 0 null tiles.
  - house-red-32 placed at 0,3 on the 4x4 Empty map: drawn, and its PNG is copied (M1-1e). Undo and Redo of the placement: 0 `#app` writes, same grid node. Reload keeps the 4x4 board and the house.
  - Empty 4x4 with the house back to 1x1: asks "An object outside the new size will be removed"; after applying, 0 objects (base keeps the house at 0,3, whose 2-wide footprint is off the 1x1 map).
  - Oak crown tap over a neighbour cell selects the oak's own cell 4,2 (M1-1d). Demo Test opens with Play HUD Recentre 88.9x48, not clipped.
  - 0 console or page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched. `src/core/`, `src/sim/`, `tools/f3c-trial/` and `tools/f3c-b-trial/` are unchanged.
