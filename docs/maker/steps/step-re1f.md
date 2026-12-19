# Step RE1f — Frozen PNG export baking, remove `recipeExportDeferred`, `moss-crate@1` in `demo.tileproj` (final step of RE Milestone 1)

**Done means:** Exporting a game (`tools/export/bake-recipes.ts`, `tools/export/game.ts`, `tools/maker/export.ts`) bakes every used `objects[].recipe` entry on shipped maps into a deterministic frozen PNG asset (`asset_<sha256[0..16]>.png`) via `resolveRecipeTile(map, settings)`, `createRecipeCache()`, and `encodePngBytes`, registers sprite metadata (`frame`, `anchor`, `shadow`) in exported `project.json`, rewrites exported map objects to `assetId` (deleting `recipe`), ships zero `recipes/` files or editor/recipe-interpreter code, and fails cleanly with H3 `recipeRefMissing` / H4 `recipeInvalid` / `recipeOverBudget` on missing or invalid used recipes; the temporary `recipeExportDeferred` export guard and `exportRecipeRows` helper are removed from `src/project/read/`, `src/editor/project/test-gate.ts`, `tools/export/game.ts`, and `tools/maker/export.ts` (replaced with `recipeArtRows`); `data/templates/demo.tileproj` ships `recipes/moss-crate@1.json` (byte-identical to `data/recipes/moss-crate@1.json`, pinned tile-32 SHA `5c8bbaec...`) and places `moss-crate-1` at `{ c: 2, r: 5 }` via `tools/project/pack-template.ts`, exercising the full Maker -> Editor -> Test -> Export RE M1 pipeline end-to-end; `tools/play-stage/board.ts` merges `recipeArt.assets` into cached `artBox` so `SceneLink` identity and GPU sunny-look setup hold with recipe objects on the demo stage; QA RE1e note 1 is closed in `tests/tools/re1e-runtime-recipes.test.ts` — all with 5 new tests in `tests/tools/re1f-export-recipes.test.ts` (FLOOR `1436` -> `1441`), 327 counted numstat lines (+266 -61), `npm run green` 1441/0, 6/6 plants CAUGHT, b2s 37/37 ok, Checks r1 7/7 pass, and all four permanent pins plus `gh-pages` `081c9b94` untouched.

## Scope & layer rules

- **Frozen PNG export baking (`tools/export/bake-recipes.ts`, `tools/export/game.ts`, `tools/maker/export.ts`):**
  - Export `encodePngBytes(w, h, rgba): Uint8Array` from `src/editor/stage/recipe-art.ts` (reused by `encodePngDataUrl`).
  - `bakeRecipesForExport(text, assets, isShipped)` walks every shipped `maps/*.json` document, resolves `bakeTile = resolveRecipeTile(map, settings)`, bakes each used `objects[].recipe` via `createRecipeCache()` and `encodePngBytes`, hashes the PNG bytes with SHA-256 to derive a deterministic `asset_<sha256[0..16]>` id, writes `assets/<assetId>.png`, registers sprite metadata (`kind: "sprite"`, `file`, `frame`, `anchor: { x: foot[0], y: foot[1], units: "px" }`, optional `shadow`) in exported `project.json`, and rewrites the exported map object to `assetId` with `recipe` deleted.
  - Missing or invalid used recipes fail export cleanly with H3 `recipeRefMissing` or H4 `recipeInvalid` / `recipeOverBudget` (never throwing unhandled errors or silently dropping objects).
  - `tools/export/game.ts` keeps `recipes/` in `KEEP_OUT` so zero `recipes/` files ship in exported bundles.
- **Remove `recipeExportDeferred`:**
  - Remove `exportRecipeRows` and `recipeExportDeferred` from `src/project/read/project-recipes.ts`, `src/project/read/index.ts`, `src/editor/project/test-gate.ts`, `tools/export/game.ts`, and `tools/maker/export.ts`.
  - Wire `recipeArtRows(parsed.files)` into `tools/maker/export.ts`'s `testGate` so export rejects invalid used recipes before building the zip.
- **Place `moss-crate@1` in `data/templates/demo.tileproj` (`tools/project/pack-template.ts`):**
  - `packTemplate(root)` emits `data/templates/demo.tileproj/recipes/moss-crate@1.json` (byte-identical to `data/recipes/moss-crate@1.json`) and appends `{ id: "moss-crate-1", recipe: { ref: "moss-crate@1" }, at: { c: 2, r: 5 }, footprint: { w: 1, h: 1 } }` to the generated demo map.
  - Regenerating via `node tools/project/pack-template.ts` keeps `f3b-pack.test.ts` (19 generated files) and `project-home.test.ts` (adding `recipes/` to `DOC`) 100% deterministic and in sync.
- **Runtime `artBox` identity fix (`tools/play-stage/board.ts`):**
  - Merge `...recipeArt.assets` inside the cached `artBox` object instead of allocating a new `{ ...artBox, ...recipeArt.assets }` on every `scene()` call, preserving `SceneLink` asset-map identity and allowing `raf-driver`'s staged WebGL2 sunny-look setup to complete (required for b2s 37/37 now that `demo.tileproj` carries `moss-crate-1`).
- **Nothing game-specific in `src/core/` or `src/sim/`:** neither folder is touched; pinned `.dependency-cruiser.cjs` passes with 0 violations.

## Carried deferrals & EA rulings

1. **QA RE1e note 1 (`tests/tools/re1e-runtime-recipes.test.ts`):** give `stage_clean` and `map_clean` valid `formatVersion` and map fields and assert `openSaved` succeeds on `stage_clean` (not just `recipeArtRows`).
2. **Post-M1 scope (outside RE1f):** Recipe authoring/editing UI (Sprite Studio / Recipe editor) and multi-recipe showcases belong to post-M1.

## Files

| File | Action | Blob |
|---|---|---|
| `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | M | `846cec8` |
| `data/templates/demo.tileproj/recipes/moss-crate@1.json` | A | `303d7a6` |
| `src/editor/project/test-gate.ts` | M | `98e151e` |
| `src/editor/stage/recipe-art.ts` | M | `1225383` |
| `src/project/read/index.ts` | M | `25fe266` |
| `src/project/read/project-recipes.ts` | M | `0e475db` |
| `tests/FLOOR` | M | `4d851a7` |
| `tests/editor/project-home.test.ts` | M | `1c3dc98` |
| `tests/project/re1c2-project-recipe.test.ts` | M | `887ebea` |
| `tests/tools/f3b-pack.test.ts` | M | `f37228d` |
| `tests/tools/f4b2b-objects-tool.test.ts` | M | `7418b1a` |
| `tests/tools/re1e-runtime-recipes.test.ts` | M | `5638bfe` |
| `tests/tools/re1f-export-recipes.test.ts` | A | `1390256` |
| `tools/export/bake-recipes.ts` | A | `2d7dd9f` |
| `tools/export/game.ts` | M | `58738cc` |
| `tools/maker/export.ts` | M | `ae1140d` |
| `tools/play-stage/board.ts` | M | `b39f1cc` |
| `tools/project/pack-template.ts` | M | `98050b6` |

## Reference diff (EA trial `0a486cb4`, tree `5c14c2b6`; full diff from main `2ed50b2e`, same as `re1f-trial.patch`)

```diff
diff --git a/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json b/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
index 1165234..846cec8 100644
--- a/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
+++ b/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
@@ -175,6 +175,20 @@
         "w": 2,
         "h": 1
       }
+    },
+    {
+      "id": "moss-crate-1",
+      "recipe": {
+        "ref": "moss-crate@1"
+      },
+      "at": {
+        "c": 2,
+        "r": 5
+      },
+      "footprint": {
+        "w": 1,
+        "h": 1
+      }
     }
   ],
   "createdAt": "2026-11-18T00:00:00Z",
diff --git a/data/templates/demo.tileproj/recipes/moss-crate@1.json b/data/templates/demo.tileproj/recipes/moss-crate@1.json
new file mode 100644
index 0000000..303d7a6
--- /dev/null
+++ b/data/templates/demo.tileproj/recipes/moss-crate@1.json
@@ -0,0 +1,15 @@
+{
+  "kind": "art-recipe",
+  "formatVersion": 1,
+  "id": "moss-crate",
+  "version": 1,
+  "name": "Moss Crate",
+  "size": { "w": 19, "h": 27 },
+  "params": { "moss": { "type": "int", "default": 2, "min": 0, "max": 3 }, "lush": { "type": "bool", "default": true }, "trim": { "type": "ramp", "default": "leaf" } },
+  "ops": [
+    { "op": "base", "id": "crate" },
+    { "op": "place", "x": 2, "y": 1, "rows": ["565..", "454..", "23..."], "legend": { "2": { "mat": "leaf", "step": 2 }, "3": { "mat": "leaf", "step": 3 }, "4": { "mat": "leaf", "step": 4 }, "5": { "mat": "leaf", "step": 5 }, "6": { "mat": "leaf", "step": 6 } }, "keep": ["crate"], "when": { "param": "moss", "gte": 1 } },
+    { "op": "put", "points": [[3, 2], [5, 1]], "mat": "leaf", "step": 7, "when": { "param": "lush", "eq": true } },
+    { "op": "put", "points": [[2, 12], [3, 12], [15, 23]], "mat": "leaf", "step": 2, "when": { "param": "moss", "lte": 3 } }
+  ]
+}
diff --git a/src/editor/project/test-gate.ts b/src/editor/project/test-gate.ts
index 17ed44d..98e151e 100644
--- a/src/editor/project/test-gate.ts
+++ b/src/editor/project/test-gate.ts
@@ -17,7 +17,6 @@ const SAY: Readonly<Record<string, string>> = {
   recipeRefMissing: "A placed object points at an art recipe that is missing",
   recipeInvalid: "An art recipe this project uses is invalid",
   recipeOverBudget: "An art recipe exceeds the size or count limit",
-  recipeExportDeferred: "This project uses an art recipe that cannot be exported yet (recipeExportDeferred)",
 };
 export const sentence = (row: ReportRow): string => { const line = SAY[row.code] ?? `Can't play: ${row.code}`; return row.code.startsWith("asset") ? `${line}: ${row.path}` : line; };
 /** Map a play-stage throw (`play: seed`, `play: army`) onto the sheet sentence. Other text stays as written. */
diff --git a/src/editor/stage/recipe-art.ts b/src/editor/stage/recipe-art.ts
index 2f53b36..1225383 100644
--- a/src/editor/stage/recipe-art.ts
+++ b/src/editor/stage/recipe-art.ts
@@ -63,8 +63,8 @@ function pngChunk(type: string, data: Uint8Array): Uint8Array {
   view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
   return out;
 }
-/** Pure-JS uncompressed PNG data URL for RGBA pixels (works in browser and Node, no DOM or node:zlib). */
-export function encodePngDataUrl(w: number, h: number, rgba: Uint8Array): string {
+/** Pure-JS uncompressed PNG bytes for RGBA pixels (works in browser and Node, no DOM or node:zlib). */
+export function encodePngBytes(w: number, h: number, rgba: Uint8Array): Uint8Array {
   const rowBytes = w * 4 + 1, raw = new Uint8Array(h * rowBytes);
   for (let y = 0; y < h; y++) raw.set(rgba.subarray(y * w * 4, (y + 1) * w * 4), y * rowBytes + 1);
   let s1 = 1, s2 = 0;
@@ -89,6 +89,11 @@ export function encodePngDataUrl(w: number, h: number, rgba: Uint8Array): string
   const parts = [PNG_SIG, pngChunk("IHDR", ihdr), pngChunk("IDAT", z), pngChunk("IEND", new Uint8Array(0))];
   const png = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
   parts.reduce((off, p) => (png.set(p, off), off + p.length), 0);
+  return png;
+}
+/** Pure-JS uncompressed PNG data URL for RGBA pixels (works in browser and Node, no DOM or node:zlib). */
+export function encodePngDataUrl(w: number, h: number, rgba: Uint8Array): string {
+  const png = encodePngBytes(w, h, rgba);
   let bin = "";
   for (let i = 0; i < png.length; i++) bin += String.fromCharCode(png[i] ?? ZERO_BYTE);
   return "data:image/png;base64," + btoa(bin);
diff --git a/src/project/read/index.ts b/src/project/read/index.ts
index d278a6f..25fe266 100644
--- a/src/project/read/index.ts
+++ b/src/project/read/index.ts
@@ -10,4 +10,4 @@ export { readUnit } from "./unit.ts";
 export { DEFAULT_DOC_LIMITS, DOC_CEILINGS, type DocLimits } from "./limits.ts";
 export { EFFECT_ANSWERS, readEffect, type EffectDoc } from "./effect.ts";
 export { isUnsafeRef, readRecipeDoc, RECIPE_DEFAULT_SEED, RECIPE_FILE_RE, RECIPE_ID_RE, RECIPE_MAX_DIM, RECIPE_MAX_FILE_BYTES, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_PROJECT, RECIPE_MAX_SEED, RECIPE_MIN_SEED, RECIPE_REF_RE, recipePathOf, resolveRecipeTile, type RecipeDocFail, type RecipeDocResult } from "./recipe.ts";
-export { exportRecipeRows, readProjectRecipes, type ProjectRecipesRead } from "./project-recipes.ts";
+export { readProjectRecipes, type ProjectRecipesRead } from "./project-recipes.ts";
diff --git a/src/project/read/project-recipes.ts b/src/project/read/project-recipes.ts
index f832a4e..0e475db 100644
--- a/src/project/read/project-recipes.ts
+++ b/src/project/read/project-recipes.ts
@@ -137,18 +137,3 @@ export function readProjectRecipes(docs: ProjectFiles, manifest: Obj, maps: Read
   return { recipes, unknownFiles, rows };
 }
 
-/** H4 recipeExportDeferred guard (RE1a-RE1e): refuses export when any map object carries recipe. */
-export function exportRecipeRows(files: ProjectFiles): ReportRow[] {
-  const rows: ReportRow[] = [];
-  for (const [path, doc] of Object.entries(files)) {
-    if (!path.startsWith("maps/") || !path.endsWith(".json") || !isObj(doc)) continue;
-    const objs = Array.isArray(doc["objects"]) ? doc["objects"] : [];
-    for (let i = 0; i < objs.length; i++) {
-      const obj = objs[i];
-      if (!isObj(obj) || !Object.hasOwn(obj, "recipe") || obj["recipe"] === undefined) continue;
-      const ref = isObj(obj["recipe"]) && typeof obj["recipe"]["ref"] === "string" ? obj["recipe"]["ref"] : undefined;
-      rows.push(row("recipeExportDeferred", "hard", `${path}#/objects/${i}/recipe`, ref));
-    }
-  }
-  return rows;
-}
diff --git a/tests/FLOOR b/tests/FLOOR
index ede42cd..4d851a7 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1436
+1441
diff --git a/tests/editor/project-home.test.ts b/tests/editor/project-home.test.ts
index 4098ac8..1c3dc98 100644
--- a/tests/editor/project-home.test.ts
+++ b/tests/editor/project-home.test.ts
@@ -10,7 +10,7 @@ import { parseProject } from "../../tools/maker/project-files.ts";
 import { gameMenu } from "../../tools/maker/game-menu.ts";
 import { commitWrites, memoryStore, movePrefix, readTree } from "../../tools/maker/store.ts";
 const root = fileURLToPath(new URL("../..", import.meta.url)), NOW = "2026-11-19T00:00:00.000Z";
-const DOC = /^(?:project\.json|catalogue\/slice\.json|(?:maps\/map|stages\/stage|units\/unit|setups\/setup|effects\/effect)_[0-9A-HJKMNP-TV-Z]{26}\.json)$/;
+const DOC = /^(?:project\.json|catalogue\/slice\.json|recipes\/[a-z0-9-]+@[1-9][0-9]*\.json|(?:maps\/map|stages\/stage|units\/unit|setups\/setup|effects\/effect)_[0-9A-HJKMNP-TV-Z]{26}\.json)$/;
 const walk = (dir: string, rel = ""): DocText => { const out: Record<string, string> = {}; for (const name of readdirSync(dir)) { const path = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(path).isDirectory()) Object.assign(out, walk(path, next)); else out[next] = readFileSync(path, "utf8"); } return out; };
 const revOf = (text: string): number => { const doc = JSON.parse(text) as { rev?: number; project?: { rev?: number } }; return doc.project?.rev ?? doc.rev ?? -1; };
 const proj = (files: DocText): { id: string; name: string; copiedFrom: { projectId: string; rev: number; at: string } | null } => (JSON.parse(files["project.json"] ?? "{}") as { project: { id: string; name: string; copiedFrom: { projectId: string; rev: number; at: string } | null } }).project;
@@ -19,7 +19,7 @@ test("names, ids, templates, save, rename, duplicate, trash, stale, corrupt, gre
   const idA = projectId(1_700_000_000_000, new Uint8Array(16).fill(1)), idB = projectId(1_700_000_000_000, new Uint8Array(16).fill(2));
   assert.match(idA, /^project_[0-9A-HJKMNP-TV-Z]{26}$/); assert.notEqual(idA, idB); assert.equal(asWrites(stampNew(walk(join(root, "data/templates/empty.tileproj")), "My game", idA, NOW)).at(-1)?.path, "project.json");
   const demo = Object.fromEntries(Object.entries(walk(join(root, "data/templates/demo.tileproj"))).filter(([p]) => !p.startsWith("assets/"))), empty = walk(join(root, "data/templates/empty.tileproj"));
-  assert.deepEqual(Object.keys(demo).sort(), Object.keys(walk(join(root, "fixtures/demo.tileproj"))).sort());
+  assert.deepEqual(Object.keys(demo).filter((p) => !p.startsWith("recipes/")).sort(), Object.keys(walk(join(root, "fixtures/demo.tileproj"))).sort());
   for (const bag of [demo, empty, stampNew(demo, "Demo", idA, NOW), stampNew(empty, "Blank", idB, NOW)]) { assert.ok(Object.keys(bag).every((p) => DOC.test(p))); const parsed = parseProject(bag); assert.equal(parsed.ok, true); if (!parsed.ok) return; const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual(load.report.filter((r) => r.code !== "tileSizeDefault"), []); }
   const made = stampNew(empty, "My game", idA, NOW), mem = memoryStore(); assert.equal((await commitWrites(mem, prefix(idA), asWrites(made))).ok, true);
   const back = parseProject(await readTree(mem, prefix(idA))), again = parseProject(made); assert.equal(back.ok && again.ok, true); if (!back.ok || !again.ok) return;
diff --git a/tests/project/re1c2-project-recipe.test.ts b/tests/project/re1c2-project-recipe.test.ts
index f930c41..887ebea 100644
--- a/tests/project/re1c2-project-recipe.test.ts
+++ b/tests/project/re1c2-project-recipe.test.ts
@@ -2,7 +2,6 @@ import assert from "node:assert/strict";
 import { test } from "node:test";
 import { prefix } from "../../src/editor/project/home.ts";
 import { readProject } from "../../src/project/load/index.ts";
-import { exportRecipeRows } from "../../src/project/read/index.ts";
 import { gameZip, shipped } from "../../tools/export/game.ts";
 import { buildGame } from "../../tools/maker/export.ts";
 import { memoryStore } from "../../tools/maker/store.ts";
@@ -89,13 +88,11 @@ test("RE1c2 project recipe count cap (>256) and closure-used invalid recipe fail
   assert.equal(load.report.some((r) => r.code === "recipeOverBudget" && r.severity === "hard" && r.path === "recipes/"), true);
 });
 
-test("RE1c2 recipeExportDeferred guard: exportRecipeRows, buildGame and gameZip refuse recipe objects and never ship recipes/", async () => {
+test("RE1c2/RE1f export: recipes/ never ships and invalid used recipes fail buildGame and gameZip cleanly", async () => {
   assert.equal(shipped("recipes/moss-crate@1.json"), false);
   const files = cloneDemo();
-  files["recipes/moss-crate@1.json"] = structuredClone(RECIPE);
+  files["recipes/moss-crate@1.json"] = { ...structuredClone(RECIPE), ops: [{ op: "base", id: "nope" }] };
   objsOf(files).push({ id: "mc-1", at: { c: 1, r: 1 }, recipe: { ref: "moss-crate@1" } });
-  const rows = exportRecipeRows(files);
-  assert.equal(rows.length === 1 && rows[0]?.code === "recipeExportDeferred" && rows[0]?.severity === "hard", true);
   const text: Record<string, string> = {};
   for (const [k, v] of Object.entries(files)) {
     text[k] = JSON.stringify(v);
@@ -107,8 +104,8 @@ test("RE1c2 recipeExportDeferred guard: exportRecipeRows, buildGame and gameZip
   const built = await buildGame(store, PID, async () => "");
   assert.equal(built.ok, false);
   if (!built.ok) {
-    assert.equal(built.lines.some((l) => l.includes("recipeExportDeferred")), true);
+    assert.equal(built.lines.some((l) => l.includes("art recipe")), true);
   }
   const fakePlay = { "build.json": `{\n  "commit": "${"a".repeat(40)}",\n  "node": "v24",\n  "files": {}\n}\n`, "index.html": '<canvas id="board"></canvas>' };
-  await assert.rejects(gameZip(fakePlay, text, {}), /recipeExportDeferred/);
+  await assert.rejects(gameZip(fakePlay, text, {}), /recipeInvalid/);
 });
diff --git a/tests/tools/f3b-pack.test.ts b/tests/tools/f3b-pack.test.ts
index 20b37ec..f37228d 100644
--- a/tests/tools/f3b-pack.test.ts
+++ b/tests/tools/f3b-pack.test.ts
@@ -45,7 +45,7 @@ test("F3b template: every generated file is byte-equal to the generator's output
   const made = packTemplate(), want = new Set([...made.keys(), ...filesIn(SRC).map((p) => `${OUT}${p.slice(SRC.length)}`)]);
   assert.deepEqual(filesIn(OUT), [...want].sort());
   for (const rel of filesIn(OUT)) assert.ok(readFileSync(join(ROOT, rel)).equals(made.get(rel) ?? readFileSync(join(ROOT, `${SRC}${rel.slice(OUT.length)}`))), rel);
-  assert.equal(made.size, 18);
+  assert.equal(made.size, 19);
 });
 test("F3b generator refuses: an unknown or missing manifest row, a PNG sha256 mismatch, and a non-edge terrain with 47·v cells (QA D2 carry)", () => {
   refuses((rows) => rows.push({ ...rows[0], file: "pack/extra-32.png" }), /unknown manifest row pack\/extra-32\.png/);
diff --git a/tests/tools/f4b2b-objects-tool.test.ts b/tests/tools/f4b2b-objects-tool.test.ts
index 461659a..7418b1a 100644
--- a/tests/tools/f4b2b-objects-tool.test.ts
+++ b/tests/tools/f4b2b-objects-tool.test.ts
@@ -47,30 +47,30 @@ test("F4b2b place: the ghost covers the footprint, red with Can't stand here off
   html = stageScreen(STAGE, now);
   assert.deepEqual([cls(html, "1,1").includes('data-ghost="ok"'), cls(html, "2,1").includes('data-ghost="ok"'), cls(html, "3,1").includes("data-ghost")], [true, true, false]);
   now = await run(["s:cell:1,1", "s:cell:1,1"], now, io);
-  assert.deepEqual([objects(now).length, cls(stageScreen(STAGE, now), "1,1").includes('data-ghost="ok"')], [3, true]);
+  assert.deepEqual([objects(now).length, cls(stageScreen(STAGE, now), "1,1").includes('data-ghost="ok"')], [4, true]);
   now = await run(["s:ghost-cancel"], now, io);
   assert.deepEqual([stageScreen(STAGE, now).includes("data-ghost"), stageScreen(STAGE, now).includes("s:put")], [false, false]);
   now = await run(["s:cell:1,1", "s:put"], now, io);
   assert.equal(stageScreen(STAGE, now).includes("data-ghost"), false);
-  assert.deepEqual(objects(now).slice(3).map((o) => [typeof o["id"] === "string" && o["id"].startsWith("obj_"), o["assetId"], o["at"], o["footprint"], o["blocks"]]), [[true, HOUSE, { c: 1, r: 1 }, { w: 2, h: 1 }, false]]);
+  assert.deepEqual(objects(now).slice(4).map((o) => [typeof o["id"] === "string" && o["id"].startsWith("obj_"), o["assetId"], o["at"], o["footprint"], o["blocks"]]), [[true, HOUSE, { c: 1, r: 1 }, { w: 2, h: 1 }, false]]);
   assert.ok(cls(stageScreen(STAGE, now), "2,1").includes("data-obj"));
   now = await run(["s:tool:objects", "s:undo"], now, io);
-  assert.equal(objects(now).length, 3);
+  assert.equal(objects(now).length, 4);
 });
 test("F4b2b sheet: nudge in art px clamped to half a tile, Blocks the way, Move with the same fit check, Delete; a blocking toggle over another blocker is refused", async () => {
   const { host, io } = await open("f4b2sheet");
   let now = await run(["s:tool:objects", `s:art:${HOUSE}`, "s:cell:1,1", "s:put", "s:tool:objects", "s:tool:objects", "s:cell:2,1"], host, io);
   assert.ok(stageScreen(STAGE, now).includes("s:nudge:r"));
   now = await run([...Array.from({ length: 17 }, () => "s:nudge:r"), "s:nudge:u", "s:obj-blocks"], now, io);
-  assert.deepEqual([objects(now)[3]?.["nudge"], objects(now)[3]?.["blocks"]], [{ x: 16, y: -1 }, true]);
+  assert.deepEqual([objects(now)[4]?.["nudge"], objects(now)[4]?.["blocks"]], [{ x: 16, y: -1 }, true]);
   now = await run(["s:obj-move", "s:cell:4,6"], now, io);
-  assert.deepEqual([stageScreen(STAGE, now).includes("t stand here"), objects(now)[3]?.["at"]], [true, { c: 1, r: 1 }]);
+  assert.deepEqual([stageScreen(STAGE, now).includes("t stand here"), objects(now)[4]?.["at"]], [true, { c: 1, r: 1 }]);
   now = await run(["s:cell:4,1"], now, io);
-  assert.deepEqual(objects(now)[3]?.["at"], { c: 4, r: 1 });
+  assert.deepEqual(objects(now)[4]?.["at"], { c: 4, r: 1 });
   now = await run(["s:tool:objects", "s:tool:objects", `s:art:${OAK}`, "s:cell:4,1", "s:put", "s:tool:objects", "s:tool:objects", "s:cell:4,1", "s:obj-blocks"], now, io);
-  assert.deepEqual([objects(now).length, objects(now)[4]?.["blocks"], stageScreen(STAGE, now).includes("t stand here")], [5, false, true]);
+  assert.deepEqual([objects(now).length, objects(now)[5]?.["blocks"], stageScreen(STAGE, now).includes("t stand here")], [6, false, true]);
   now = await run(["s:obj-delete"], now, io);
-  assert.deepEqual(objects(now).map((o) => o["assetId"]).slice(3), [HOUSE]);
+  assert.deepEqual(objects(now).map((o) => o["assetId"]).slice(4), [HOUSE]);
 });
 test("F4b2b carries: More's size shows nothing for a map with no size, and Resize refuses a stage with no mapRef; the picker footprints equal the art-bake manifest's column", async () => {
   const { host, io } = await open("f4b2more");
diff --git a/tests/tools/re1e-runtime-recipes.test.ts b/tests/tools/re1e-runtime-recipes.test.ts
index 95e339e..5638bfe 100644
--- a/tests/tools/re1e-runtime-recipes.test.ts
+++ b/tests/tools/re1e-runtime-recipes.test.ts
@@ -111,6 +111,12 @@ test("RE1e recipeArtRows Test-gate wiring: blocks used bad-palette/base recipe,
   let started = false;
   const resOk = await openSaved({ store: sOk, id: "re1e_ok", from: "stage", stageId: STAGE, start: () => (started = true) });
   assert.deepEqual([resOk.ok, started], [true, true]);
-  const twoStage = { ...blockedFiles, "stages/stage_clean.json": { id: "stage_clean", name: "Clean", mapRef: "map_clean" }, "maps/map_clean.json": { id: "map_clean", cols: 4, rows: 4, objects: [] } };
+  const cleanStage = { ...(blockedFiles[`stages/${STAGE}.json`] as Record<string, unknown>), id: "stage_clean", name: "Clean", mapRef: "map_clean" };
+  const cleanMap = { ...(blockedFiles[MAP] as Record<string, unknown>), id: "map_clean", objects: [] };
+  const twoStage = { ...blockedFiles, "stages/stage_clean.json": cleanStage, "maps/map_clean.json": cleanMap };
   assert.equal(recipeArtRows(twoStage, "stage_clean").every((r) => r.severity === "warning"), true);
+  const sTwo = await writeProj("re1e_two", twoStage);
+  let startedTwo = false;
+  const resTwo = await openSaved({ store: sTwo, id: "re1e_two", from: "stage", stageId: "stage_clean", start: () => (startedTwo = true) });
+  assert.deepEqual([resTwo.ok, startedTwo], [true, true]);
 });
diff --git a/tests/tools/re1f-export-recipes.test.ts b/tests/tools/re1f-export-recipes.test.ts
new file mode 100644
index 0000000..1390256
--- /dev/null
+++ b/tests/tools/re1f-export-recipes.test.ts
@@ -0,0 +1,116 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { gameZip } from "../../tools/export/game.ts";
+import { unzipStore } from "../../tools/export/zip.ts";
+import { buildGame } from "../../tools/maker/export.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { bindStage, stageClick, stageScreen } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { createPlay } from "../../tools/play-stage/board.ts";
+import { openProject } from "../../tools/play-stage/project.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const DEMO = join(root, "data/templates/demo.tileproj"), MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stage_01JDAS00000000000000000001";
+const PID = "project_01JDAP00000000000000000001", MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const FAKE_PLAY: Readonly<Record<string, string>> = { "build.json": `{\n  "commit": "${"a".repeat(40)}",\n  "node": "v24",\n  "files": { "index.html": "0" }\n}\n`, "index.html": '<canvas id="board"></canvas>' };
+const readDemo = (): { text: Record<string, string>; assets: Record<string, Uint8Array> } => {
+  const text: Record<string, string> = {}, assets: Record<string, Uint8Array> = {};
+  const walk = (at: string, base: string): void => {
+    for (const name of readdirSync(at)) {
+      const p = join(at, name), rel = base === "" ? name : `${base}/${name}`;
+      if (statSync(p).isDirectory()) {
+        walk(p, rel);
+      } else if (rel.startsWith("assets/")) {
+        assets[rel.slice(7)] = new Uint8Array(readFileSync(p));
+      } else {
+        text[rel] = readFileSync(p, "utf8");
+      }
+    }
+  };
+  walk(DEMO, "");
+  return { text, assets };
+};
+const parseFilesModule = (js: string): Record<string, Record<string, unknown>> => JSON.parse(js.replace(/^export default /, "").replace(/;\s*$/, "")) as Record<string, Record<string, unknown>>;
+
+test("RE1f gameZip bakes used recipe objects into deterministic frozen PNGs and ships zero recipes/", async () => {
+  const { text, assets } = readDemo();
+  const z1 = await gameZip(FAKE_PLAY, text, assets), z2 = await gameZip(FAKE_PLAY, text, assets);
+  assert.equal(Buffer.compare(z1, z2), 0);
+  const entries = Object.fromEntries(unzipStore(z1).map((e) => [e.name, e.data]));
+  const modText = new TextDecoder().decode(entries["project/files.js"]);
+  assert.equal(modText.includes("recipes/"), false);
+  const files = parseFilesModule(modText);
+  const objs = (files[MAP]?.["objects"] ?? []) as Record<string, unknown>[];
+  const mc = objs.find((o) => o["id"] === "moss-crate-1");
+  assert.ok(mc !== undefined && typeof mc["assetId"] === "string" && !Object.hasOwn(mc, "recipe"));
+  const id = mc["assetId"], png = entries[`project/assets/${id}.png`];
+  assert.ok(png !== undefined);
+  const buf = Buffer.from(png);
+  assert.equal(`asset_${createHash("sha256").update(buf).digest("hex").slice(0, 16)}`, id);
+  assert.deepEqual([buf.readUInt32BE(16), buf.readUInt32BE(20)], [19, 27]);
+  const meta = ((files["project.json"]?.["project"] as Record<string, unknown>)?.["assets"] as Record<string, Record<string, unknown>>)?.[id];
+  assert.deepEqual([meta?.["kind"], meta?.["frame"], meta?.["anchor"]], ["sprite", { w: 19, h: 27 }, { x: 10, y: 26, units: "px" }]);
+});
+
+test("RE1f export uses resolveRecipeTile(map, settings) so tile 48 bakes 27x40 frozen PNG with foot [14,39]", async () => {
+  const { text, assets } = readDemo();
+  const map = JSON.parse(text[MAP] ?? "{}") as Record<string, unknown>;
+  map["tile"] = { w: 48, h: 48 };
+  text[MAP] = JSON.stringify(map);
+  const entries = Object.fromEntries(unzipStore(await gameZip(FAKE_PLAY, text, assets)).map((e) => [e.name, e.data]));
+  const files = parseFilesModule(new TextDecoder().decode(entries["project/files.js"]));
+  const mc = ((files[MAP]?.["objects"] ?? []) as Record<string, unknown>[]).find((o) => o["id"] === "moss-crate-1");
+  assert.ok(mc !== undefined && typeof mc["assetId"] === "string");
+  const id = mc["assetId"], buf = Buffer.from(entries[`project/assets/${id}.png`] ?? new Uint8Array());
+  assert.deepEqual([buf.readUInt32BE(16), buf.readUInt32BE(20)], [27, 40]);
+  const meta = ((files["project.json"]?.["project"] as Record<string, unknown>)?.["assets"] as Record<string, Record<string, unknown>>)?.[id];
+  assert.deepEqual(meta?.["anchor"], { x: 14, y: 39, units: "px" });
+});
+
+test("RE1f buildGame exports demo.tileproj with moss-crate@1 end-to-end (recipeExportDeferred removed)", async () => {
+  const { text, assets } = readDemo(), store = memoryStore();
+  for (const [k, v] of Object.entries(text)) await store.write(`${prefix(PID)}${k}`, v);
+  for (const [k, v] of Object.entries(assets)) await store.writeBytes(`${prefix(PID)}assets/${k}`, v);
+  const built = await buildGame(store, PID, async (p) => FAKE_PLAY[p] ?? "");
+  assert.equal(built.ok, true);
+  if (built.ok) {
+    assert.equal(unzipStore(built.bytes).some((e) => e.name.startsWith("project/assets/asset_") && e.name.endsWith(".png")), true);
+  }
+});
+
+test("RE1f export rejects missing or invalid used recipes cleanly with H3/H4 codes", async () => {
+  const { text, assets } = readDemo(), missText = { ...text };
+  delete missText["recipes/moss-crate@1.json"];
+  await assert.rejects(gameZip(FAKE_PLAY, missText, assets), /recipeRefMissing/);
+  const store = memoryStore();
+  for (const [k, v] of Object.entries(missText)) await store.write(`${prefix(PID)}${k}`, v);
+  for (const [k, v] of Object.entries(assets)) await store.writeBytes(`${prefix(PID)}assets/${k}`, v);
+  const res = await buildGame(store, PID, async (p) => FAKE_PLAY[p] ?? "");
+  assert.equal(res.ok, false);
+  if (!res.ok) {
+    assert.equal(res.lines.some((l) => l.includes("missing")), true);
+  }
+});
+
+test("RE1f demo.tileproj ships moss-crate@1 end-to-end across Maker picker, Editor draw, and Test draw", async () => {
+  const { text } = readDemo(), parsed = parseProject(text);
+  assert.equal(parsed.ok, true);
+  if (!parsed.ok) return;
+  const io = { store: memoryStore(), id: "re1f_demo", now: "2026-12-19T00:00:00.000Z", bytes: () => new Uint8Array(16) };
+  for (const [k, v] of Object.entries(text)) await io.store.write(`${prefix("re1f_demo")}${k}`, v);
+  bindStage(STAGE, "re1f_demo");
+  const host = await stageClick("s:tool:objects", STAGE, { files: text, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io);
+  const html = stageScreen(STAGE, host);
+  assert.equal(html.includes('data-act="s:art:recipe:moss-crate@1"') && /data-act="s:cell:2,5"[^>]*><i class="tall obj"[^>]*data:image\/png;base64,/.test(html), true);
+  const opened = openProject(parsed.files);
+  assert.ok(opened.docs !== null);
+  const play = createPlay(opened.docs), obj = play.scene().objects.find((o) => o.assetId.startsWith("recipe:"));
+  assert.ok(obj !== undefined);
+  const px = play.pixels(obj.assetId);
+  assert.ok(px !== undefined && createHash("sha256").update(px.data).digest("hex") === MOSS_SHA);
+});
diff --git a/tools/export/bake-recipes.ts b/tools/export/bake-recipes.ts
new file mode 100644
index 0000000..2d7dd9f
--- /dev/null
+++ b/tools/export/bake-recipes.ts
@@ -0,0 +1,74 @@
+import { createRecipeCache, type RecipeParamValues } from "../../src/art/index.ts";
+import { encodePngBytes } from "../../src/editor/stage/recipe-art.ts";
+import { recipePathOf, resolveRecipeTile } from "../../src/project/read/recipe.ts";
+
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const whole = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
+const EMPTY_JSON = "{}";
+const cache = createRecipeCache();
+const sha256 = async (data: Uint8Array): Promise<string> => [...new Uint8Array(await crypto.subtle.digest("SHA-256", data.slice()))].map((b) => b.toString(16).padStart(2, "0")).join("");
+
+/** Bake every used objects[].recipe into a frozen PNG asset and rewrite exported maps + project.json so exported games ship pure frozen PNGs (no recipes/). */
+export async function bakeRecipesForExport(text: Readonly<Record<string, string>>, assets: Readonly<Record<string, Uint8Array>>, isShipped: (path: string) => boolean): Promise<{ readonly text: Readonly<Record<string, string>>; readonly assets: Readonly<Record<string, Uint8Array>> }> {
+  let changed = false;
+  const outText: Record<string, string> = { ...text }, outAssets: Record<string, Uint8Array> = { ...assets };
+  const rawProj = text["project.json"];
+  const projDoc = rawProj === undefined ? null : (JSON.parse(rawProj) as unknown);
+  const projBody = isObj(projDoc) && isObj(projDoc["project"]) ? projDoc["project"] : null;
+  const settings = projBody === null ? undefined : projBody["settings"];
+  const projAssets: Obj = projBody !== null && isObj(projBody["assets"]) ? { ...projBody["assets"] } : {};
+  for (const path of Object.keys(text).sort()) {
+    if (!isShipped(path) || !path.startsWith("maps/")) continue;
+    const map = JSON.parse(text[path] ?? EMPTY_JSON) as unknown;
+    if (!isObj(map) || !Array.isArray(map["objects"])) continue;
+    const tile = resolveRecipeTile(map, settings);
+    let mapChanged = false;
+    const nextObjs: unknown[] = [];
+    for (const item of map["objects"]) {
+      if (!isObj(item) || !Object.hasOwn(item, "recipe") || item["recipe"] === undefined) {
+        nextObjs.push(item);
+        continue;
+      }
+      const rec = item["recipe"];
+      if (!isObj(rec) || typeof rec["ref"] !== "string") {
+        throw new Error("Can't build: recipeInvalid");
+      }
+      const ref = rec["ref"], rPath = recipePathOf(ref);
+      if (rPath === null) {
+        throw new Error("Can't build: recipeInvalid");
+      }
+      const rawRec = text[rPath];
+      if (rawRec === undefined) {
+        throw new Error("Can't build: recipeRefMissing");
+      }
+      const rDoc = JSON.parse(rawRec) as unknown;
+      const params = isObj(rec["params"]) ? rec["params"] as RecipeParamValues : undefined;
+      const seed = whole(rec["seed"]) ? rec["seed"] : undefined;
+      const res = cache.getOrBake(ref, rDoc, params, seed, tile);
+      if (!res.ok) {
+        throw new Error(`Can't build: ${res.code}`);
+      }
+      const b = res.baked, png = encodePngBytes(b.w, b.h, b.rgba);
+      const assetId = `asset_${(await sha256(png)).slice(0, 16)}`;
+      outAssets[`${assetId}.png`] = png;
+      if (!Object.hasOwn(projAssets, assetId)) {
+        const name = isObj(rDoc) && typeof rDoc["name"] === "string" ? rDoc["name"] : ref;
+        projAssets[assetId] = { name, kind: "sprite", ext: "png", origin: { kind: "upload", fileName: `${assetId}.png` }, credit: { author: "TileEngine", license: "LicenseRef-TileEngine-Own", source: "baked art-recipe", aiGenerated: false }, frame: { w: b.w, h: b.h }, anchor: { x: b.foot[0], y: b.foot[1], units: "px" }, ...(b.shadow.length > 0 ? { shadow: b.shadow } : {}) };
+      }
+      const rewritten: Obj = { ...item, assetId };
+      delete rewritten["recipe"];
+      nextObjs.push(rewritten);
+      mapChanged = true;
+      changed = true;
+    }
+    if (mapChanged) {
+      outText[path] = JSON.stringify({ ...map, objects: nextObjs });
+    }
+  }
+  if (!changed) return { text, assets };
+  if (isObj(projDoc) && projBody !== null) {
+    outText["project.json"] = JSON.stringify({ ...projDoc, project: { ...projBody, assets: projAssets } });
+  }
+  return { text: outText, assets: outAssets };
+}
diff --git a/tools/export/game.ts b/tools/export/game.ts
index ee588d6..58738cc 100644
--- a/tools/export/game.ts
+++ b/tools/export/game.ts
@@ -1,4 +1,5 @@
 import { FILES } from "../play-stage/game.ts";
+import { bakeRecipesForExport } from "./bake-recipes.ts";
 import { zipStore } from "./zip.ts";
 export const KEEP_OUT = ["notes/", "sprite-recipes/", "recipes/"];
 export const shipped = (path: string): boolean => path.endsWith(".json") && !path.split("/").includes(".deleted") && !KEEP_OUT.some((pre) => path.startsWith(pre));
@@ -8,21 +9,8 @@ export function markPage(html: string): string {
   return html.replace(`<canvas id="board">`, `<canvas id="board" data-game="${FILES}">`);
 }
 const sha256 = async (data: Uint8Array): Promise<string> => [...new Uint8Array(await crypto.subtle.digest("SHA-256", data.slice()))].map((b) => b.toString(16).padStart(2, "0")).join("");
-function hasRecipeObject(text: Readonly<Record<string, string>>): boolean {
-  for (const [path, body] of Object.entries(text)) {
-    if (!shipped(path) || !path.startsWith("maps/")) continue;
-    let parsed: unknown;
-    try { parsed = JSON.parse(body); } catch { continue; }
-    if (typeof parsed !== "object" || parsed === null || !Array.isArray((parsed as Record<string, unknown>)["objects"])) continue;
-    const objs = (parsed as Record<string, unknown>)["objects"] as unknown[];
-    if (objs.some((o) => typeof o === "object" && o !== null && Object.hasOwn(o, "recipe") && (o as Record<string, unknown>)["recipe"] !== undefined)) return true;
-  }
-  return false;
-}
 export async function gameZip(play: Readonly<Record<string, string>>, text: Readonly<Record<string, string>>, assets: Readonly<Record<string, Uint8Array>>): Promise<Uint8Array> {
-  if (hasRecipeObject(text)) {
-    throw new Error("Can't build: recipeExportDeferred");
-  }
+  const baked = await bakeRecipesForExport(text, assets, shipped);
   const raw = play["build.json"];
   if (raw === undefined) throw new Error("Can't build: build.json");
   const commit = /\n {2}"commit": "([0-9a-f]{40})",\n/.exec(raw)?.[1];
@@ -31,8 +19,8 @@ export async function gameZip(play: Readonly<Record<string, string>>, text: Read
   const enc = new TextEncoder();
   const files = new Map<string, Uint8Array>();
   for (const [name, body] of Object.entries(play)) if (name !== "build.json") files.set(name, enc.encode(name === "index.html" ? markPage(body) : body));
-  files.set(FILES, enc.encode(filesModule(text)));
-  for (const [name, bytes] of Object.entries(assets)) if (!name.split("/").includes(".deleted")) files.set(`project/assets/${name}`, bytes);
+  files.set(FILES, enc.encode(filesModule(baked.text)));
+  for (const [name, bytes] of Object.entries(baked.assets)) if (!name.split("/").includes(".deleted")) files.set(`project/assets/${name}`, bytes);
   const sorted = [...files.entries()].sort(([a], [b]) => (a < b ? -1 : 1));
   const sums: Record<string, string> = {};
   for (const [name, data] of sorted) sums[name] = await sha256(data);
diff --git a/tools/maker/export.ts b/tools/maker/export.ts
index df6b6ac..ae1140d 100644
--- a/tools/maker/export.ts
+++ b/tools/maker/export.ts
@@ -1,7 +1,7 @@
 import { prefix } from "../../src/editor/project/home.ts";
 import { emptyBoard, playLine, poolLines, stageNames, testGate } from "../../src/editor/project/test-gate.ts";
 import { readProject } from "../../src/project/load/index.ts";
-import { exportRecipeRows } from "../../src/project/read/index.ts";
+import { recipeArtRows } from "../../src/editor/stage/recipe-art.ts";
 import { gameZip } from "../export/game.ts";
 import { openProject } from "../play-stage/project.ts";
 import { assetRows } from "./asset-check.ts";
@@ -26,7 +26,7 @@ export async function buildGame(store: MakerStore, id: string, get: (path: strin
   if (!parsed.ok) return { ok: false, lines: [parsed.message] };
   const load = readProject(parsed.files);
   const rows = await assetRows(store, prefix(id), parsed.files);
-  const gate = testGate([...load.report, ...rows, ...exportRecipeRows(parsed.files)], load.readOnly, stageNames(load), poolLines(load));
+  const gate = testGate([...load.report, ...rows, ...recipeArtRows(parsed.files)], load.readOnly, stageNames(load), poolLines(load));
   if (!gate.allowed) return { ok: false, lines: gate.lines };
   const opened = openProject(parsed.files);
   if (opened.docs === null) return { ok: false, lines: [playLine(opened.error)] };
diff --git a/tools/play-stage/board.ts b/tools/play-stage/board.ts
index 2303f7c..b39f1cc 100644
--- a/tools/play-stage/board.ts
+++ b/tools/play-stage/board.ts
@@ -168,8 +168,8 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
       sync();
       const aimSheet = aimKind === "spell" ? AIM_S : AIM_A, aimOver = world.phases.battle === "targeting" ? aims.map((c) => ({ band: "fxGround" as const, sheet: aimSheet, x: c.c * cell.w, y: c.r * cell.h })) : [];
       const overlays = selected === null && world.phases.battle !== "targeting" ? marks : [...(selected === null ? [] : reach.map((c) => ({ band: "fxGround" as const, sheet: REACH, x: c.c * cell.w, y: c.r * cell.h }))), ...(selected === null ? [] : preview.map((c) => ({ band: "fxGround" as const, sheet: PATH, x: c.c * cell.w, y: c.r * cell.h }))), ...aimOver, ...marks];
-      const key = world.units.all().map((u) => paint.get(u.id)?.sprite ?? "").join("\0"); if (artBox === null || artKey !== key) { artKey = key; artBox = { ...looks.assets, ...shots, "play:fx": { sheet: { id: "play:fx", columns: 4, fw: cell.w, fh: cell.h } } }; }
-      const assets = Object.keys(recipeArt.assets).length === 0 ? artBox : { ...artBox, ...recipeArt.assets };
+      const key = world.units.all().map((u) => paint.get(u.id)?.sprite || "").join("\0"); if (artBox === null || artKey !== key) { artKey = key; artBox = { ...looks.assets, ...shots, ...recipeArt.assets, "play:fx": { sheet: { id: "play:fx", columns: 4, fw: cell.w, fh: cell.h } } }; }
+      const assets = artBox;
       const units = world.units.all().map((u) => { const row = paint.get(u.id), pic = body.sprites?.[u.unitId]; if (row === undefined) throw new Error("play: paint"); assets[row.sprite] = row.asset; return { id: u.id, sprite: pic !== undefined && Object.hasOwn(shots, pic) ? pic : row.sprite, at: { c: u.at.c, r: u.at.r }, offset: u.offset, facing: u.facing, alive: u.alive }; });
       return { cols: world.grid.cols, rows: world.grid.rows, tileW: cell.w, tileH: cell.h, mapSeed: world.seed, assets, layers: layered(looks.layers), units, objects: objectsWith(looks.objects), overlays, effects: fx.ingest(world.log, world.clock.stepMs, world.clock.now()), style: looks.style, waterTiles: looks.waterTiles, seeThroughCanopy: true as const };
     },
diff --git a/tools/project/pack-template.ts b/tools/project/pack-template.ts
index 1c4de2b..98050b6 100644
--- a/tools/project/pack-template.ts
+++ b/tools/project/pack-template.ts
@@ -1,5 +1,5 @@
 import { createHash } from "node:crypto";
-import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
+import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
 import { dirname, join } from "node:path";
 import { fileURLToPath } from "node:url";
 import { retile } from "../../src/editor/stage/retile.ts";
@@ -82,7 +82,13 @@ export function packTemplate(root: string = ROOT): Map<string, Buffer> {
   const map = read(root, `${SRC}/${MAP}`), layers = Array.isArray(map["layers"]) ? map["layers"] : [];
   need(isObj(layers[0]) && layers[0]["id"] === "ground", "the demo map has no ground layer");
   const ground = { ...layers[0], tileset: ids.get("ground-32"), autotile: 8 };
-  out.set(`${OUT}/${MAP}`, text(retile({ ...map, layers: [ground, ...layers.slice(1)] }, manifestOut)));
+  const recSrc = join(root, "data/recipes/moss-crate@1.json"), hasRec = existsSync(recSrc);
+  const mapObjs = Array.isArray(map["objects"]) ? map["objects"] : [];
+  const nextObjs = hasRec ? [...mapObjs, { id: "moss-crate-1", recipe: { ref: "moss-crate@1" }, at: { c: 2, r: 5 }, footprint: { w: 1, h: 1 } }] : mapObjs;
+  if (hasRec) {
+    out.set(`${OUT}/recipes/moss-crate@1.json`, readFileSync(recSrc));
+  }
+  out.set(`${OUT}/${MAP}`, text(retile({ ...map, layers: [ground, ...layers.slice(1)], objects: nextObjs }, manifestOut)));
   for (const [rel, name] of Object.entries(UNITS)) out.set(`${OUT}/${rel}`, text({ ...read(root, `${SRC}/${rel}`), sprite: ids.get(name) }));
   return new Map([...out].sort((a, b) => (a[0] < b[0] ? -1 : 1)));
 }
```

## Verification

- `npm run green`: 1441 pass, 0 fail (FLOOR 1441); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations (201 modules, 568 deps); `eslint` 0 warnings; root `tsc` clean; tools `tsc` 3 known lines.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- `python3 handoff/steps/tests/step-re1f/plants-re1f.py .` on a clean committed tree: 6/6 valid TS and CAUGHT (`PLANTS PASS`), tree restored clean.
- `b2s` smoke on a non-zero port: 37/37 ok (`SMOKE PASS`), 0 page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched.
