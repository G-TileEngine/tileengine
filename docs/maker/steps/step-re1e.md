# Step RE1e — Test / runtime recipe draws, Editor↔Test parity smoke, moss-crate@1 fixture, recipeArtRows Test-gate wiring & resolveParams fix

**Done means:** Test / runtime (`tools/play-stage/`) draws placed `objects[].recipe` entries via `resolveRecipeTile(map, settings)` and the shared bounded LRU cache (`createRecipeCache()`, Law 13, zero per-frame rebake, exact foot anchor, `crate6` shadow, nearest-neighbour, pan preserved, exact reference identity when no recipes are present), Editor↔Test parity smoke verifies byte-identical pixels/PNG, dimensions, foot anchor, and `SceneLink` standing draws at tile 32 and 48, `data/recipes/moss-crate@1.json` ships as the canonical showcase fixture matching UX rulings and pinned SHA `5c8bbaec...`, `recipeArtRows` (with optional `stageId` scoping) is wired into `tools/maker/test-launch.ts`'s `testGate` so bake-time H4 errors on used recipes block Test while unused/off-stage bad recipes only warn, and `resolveParams` uses a null-prototype object + `Object.hasOwn` so declared `"__proto__"` params work cleanly — all with 6 new tests (FLOOR `1430` -> `1436`), 199 counted numstat lines (+187 -12), `npm run green` 1436/0, 6/6 plants CAUGHT, b2s 37/37 ok, Checks r1 7/7 pass, and all four permanent pins plus `gh-pages` `081c9b94` untouched.

## Scope & layer rules

- **Test / runtime recipe draws (`tools/play-stage/`):**
  - `PlayDocs` (`tools/play-stage/load.ts`) carries optional `artRecipes` (populated from `load.project.recipes` in `openProject` in `tools/play-stage/project.ts`).
  - `tools/play-stage/recipe-objects.ts` walks `objects[]` in list order under `standAll`, bakes recipe objects once via the module-level bounded `createRecipeCache()` using `resolveRecipeTile(map, settings)`, and emits `SceneObject` + `SceneAsset` (with `anchor: { x: foot[0], y: foot[1], units: "px" }` and `shadow`) + `Pixels`.
  - `tools/play-stage/board.ts` merges `recipeArt.assets` into `artBox` and returns `recipeArt.pixels.get(id) ?? fallbackPx(id)` (bypassing `sized()` so baked pixels stay at exact art resolution; when `recipeArt.pixels.size === 0`, `play.pixels` remains exact `fallbackPx` reference).
  - Zero imports from `src/editor/` in `tools/play-stage/` (respects `tools/play-stage/build.ts` browser bundle guard).
- **Nothing game-specific in `src/core/` or `src/sim/`:** neither folder is touched; pinned `.dependency-cruiser.cjs` passes with 0 violations.
- **Showcase fixture (`data/recipes/moss-crate@1.json`):** canonical `moss-crate@1` recipe matching UX rulings (17×25 inner / 19×27 outlined at tile 32, `k: 1.3`, `crate6` shadow, leaf steps 4–6 main, sparing 7, 2–3 shade, top-left lid cap, rim/base tufts, X-brace visible, pinned SHA `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`). `data/templates/demo.tileproj` is intentionally untouched here (demo placement & frozen PNG export are RE1f).

## Carried deferrals & EA rulings

1. **QA RE1d note 3 (`resolveParams` `"__proto__"` fix, `src/art/recipe-bake.ts`):** `resolved` is created via `Object.create(null)` and `got` checks `Object.hasOwn(raw, k)`, so a recipe declaring a param named `"__proto__"` honors its default and explicit own value cleanly without prototype interference or spurious warnings.
2. **QA RE1d note 5 (`recipeArtRows` selected-stage scope & Test-gate wiring, `src/editor/stage/recipe-art.ts`, `tools/maker/test-launch.ts`):** `recipeArtRows(files, stageId?)` restricts `used` to the tested stage's map when `stageId` resolves to a `stages/<stageId>.json` with `mapRef` (falling back to all maps when omitted), and `tools/maker/test-launch.ts` passes `...recipeArtRows(parsed.files, input.stageId)` into `testGate`.
3. **Explicit deferrals to RE1f / post-M1:**
   - Frozen PNG export baking, removing `recipeExportDeferred` guard, and placing `moss-crate@1` into `data/templates/demo.tileproj` -> **RE1f**.
   - Recipe authoring/editing UI (Sprite Studio / Recipe editor) -> **post-M1**.

## Files

| File | Action | Blob |
|---|---|---|
| `data/recipes/moss-crate@1.json` | A | `303d7a6` |
| `src/art/recipe-bake.ts` | M | `956f126` |
| `src/editor/stage/recipe-art.ts` | M | `2f53b36` |
| `tests/FLOOR` | M | `ede42cd` |
| `tests/tools/re1e-runtime-recipes.test.ts` | A | `95e339e` |
| `tools/maker/test-launch.ts` | M | `4df4ccd` |
| `tools/play-stage/board.ts` | M | `2303f7c` |
| `tools/play-stage/load.ts` | M | `2f4037b` |
| `tools/play-stage/project.ts` | M | `8395cb4` |
| `tools/play-stage/recipe-objects.ts` | A | `ac43190` |

## Reference diff (EA trial `9582f170`, tree `423660e6`; full diff from main `e7527fb0`, same as `re1e-trial.patch`)

```diff
diff --git a/data/recipes/moss-crate@1.json b/data/recipes/moss-crate@1.json
new file mode 100644
index 0000000..303d7a6
--- /dev/null
+++ b/data/recipes/moss-crate@1.json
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
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index 99674d7..956f126 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -16,13 +16,13 @@ function paramOk(s: ArtRecipeParam, v: unknown): boolean {
 }
 export function resolveParams(recipe: ArtRecipe, raw?: RecipeParamValues): { readonly resolved: Record<string, string | number | boolean>; readonly warnings: RecipeWarning[] } {
   const schema = recipe.params === undefined ? NO_PARAMS : recipe.params;
-  const resolved: Record<string, string | number | boolean> = {}, warnings: RecipeWarning[] = [];
+  const resolved = Object.create(null) as Record<string, string | number | boolean>, warnings: RecipeWarning[] = [];
   for (const k of raw === undefined ? [] : Object.keys(raw)) {
     if (Object.hasOwn(schema, k)) continue;
     warnings.push({ code: "recipeParamInvalid", param: k, reason: "unknown param" });
   }
   for (const k of Object.keys(schema).sort()) {
-    const def = schema[k], got = raw === undefined ? undefined : raw[k];
+    const def = schema[k], got = raw !== undefined && Object.hasOwn(raw, k) ? raw[k] : undefined;
     if (def === undefined) continue;
     if (got !== undefined && !paramOk(def, got)) {
       warnings.push({ code: "recipeParamInvalid", param: k, reason: "param value invalid" });
diff --git a/src/editor/stage/recipe-art.ts b/src/editor/stage/recipe-art.ts
index fda103f..2f53b36 100644
--- a/src/editor/stage/recipe-art.ts
+++ b/src/editor/stage/recipe-art.ts
@@ -23,10 +23,12 @@ export function recipeDocsOf(files: ProjectFiles): RecipeChoice[] {
   return out;
 }
 /** Bake-time palette and built-in base checks for recipes/: H4 recipeInvalid when used on any map, warning when unused (RE1c2 deferral). */
-export function recipeArtRows(files: ProjectFiles): ReportRow[] {
+export function recipeArtRows(files: ProjectFiles, stageId?: string): ReportRow[] {
+  const st = stageId === undefined ? undefined : files[`stages/${stageId}.json`];
+  const onlyMap = isObj(st) && typeof st["mapRef"] === "string" ? `maps/${st["mapRef"]}.json` : null;
   const used = new Set<string>(), rows: ReportRow[] = [];
   for (const [path, doc] of Object.entries(files)) {
-    if (!path.startsWith("maps/") || !isObj(doc) || !Array.isArray(doc["objects"])) continue;
+    if (!path.startsWith("maps/") || (onlyMap !== null && path !== onlyMap) || !isObj(doc) || !Array.isArray(doc["objects"])) continue;
     for (const obj of doc["objects"]) {
       if (isObj(obj) && isObj(obj["recipe"]) && typeof obj["recipe"]["ref"] === "string") {
         used.add(obj["recipe"]["ref"]);
diff --git a/tests/FLOOR b/tests/FLOOR
index 4efaa29..ede42cd 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1430
+1436
diff --git a/tests/tools/re1e-runtime-recipes.test.ts b/tests/tools/re1e-runtime-recipes.test.ts
new file mode 100644
index 0000000..95e339e
--- /dev/null
+++ b/tests/tools/re1e-runtime-recipes.test.ts
@@ -0,0 +1,116 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { bakeRecipe, resolveParams, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
+import { prefix } from "../../src/editor/project/home.ts";
+import { encodePngDataUrl, recipeArtRows } from "../../src/editor/stage/recipe-art.ts";
+import { readRecipeDoc } from "../../src/project/read/recipe.ts";
+import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
+import { recipeObjectPicture } from "../../tools/maker/recipe-pictures.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { openSaved } from "../../tools/maker/test-launch.ts";
+import { createPlay } from "../../tools/play-stage/board.ts";
+import { openProject } from "../../tools/play-stage/project.ts";
+import { loadFixture } from "./demo-fixture.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stage_01JDAS00000000000000000001";
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const MOSS_DOC = JSON.parse(readFileSync(join(root, "data/recipes/moss-crate@1.json"), "utf8")) as Record<string, unknown>;
+const demoWithRecipe = (tile?: number, extra: Record<string, unknown> = {}): Record<string, unknown> => {
+  const files: Record<string, unknown> = { ...(structuredClone(loadFixture()) as Record<string, unknown>), "recipes/moss-crate@1.json": structuredClone(MOSS_DOC), ...extra };
+  const map = files[MAP] as Record<string, unknown>;
+  if (tile !== undefined) {
+    map["tile"] = { w: tile, h: tile };
+  }
+  (map["objects"] as unknown[]).push({ id: "mc_1", recipe: { ref: "moss-crate@1" }, at: { c: 1, r: 1 }, footprint: { w: 1, h: 1 }, blocks: false });
+  return files;
+};
+
+test("RE1e carried resolveParams: declared __proto__ param honors default and explicit own value without prototype interference", () => {
+  const params = JSON.parse('{"__proto__":{"type":"int","default":2,"min":0,"max":3}}') as NonNullable<ArtRecipe["params"]>;
+  const rec: ArtRecipe = { kind: "art-recipe", formatVersion: 1, id: "p-test", version: 1, name: "P", size: { w: 4, h: 4 }, params, ops: [{ op: "put", points: [[1, 1]], mat: "leaf", step: 5, when: { param: "__proto__", eq: 3 } }] };
+  const def = resolveParams(rec, {}), ov = resolveParams(rec, JSON.parse('{"__proto__":3}') as Record<string, number>);
+  assert.deepEqual([def.warnings.length, def.resolved["__proto__"], ov.warnings.length, ov.resolved["__proto__"]], [0, 2, 0, 3]);
+  const bDef = bakeRecipe(rec, {}, 0, 32), bOv = bakeRecipe(rec, JSON.parse('{"__proto__":3}') as Record<string, number>, 0, 32);
+  assert.equal(bDef.ok && bOv.ok, true);
+  if (bDef.ok && bOv.ok) {
+    assert.notEqual(Buffer.compare(bDef.baked.rgba, bOv.baked.rgba), 0);
+  }
+});
+
+test("RE1e moss-crate@1 showcase fixture matches UX rulings and pinned SHA at tile 32, scales zero-crop at tile 48", () => {
+  assert.equal(readRecipeDoc(MOSS_DOC, "moss-crate", 1).ok && validateArtRecipe(MOSS_DOC).ok, true);
+  const r32 = bakeRecipe(MOSS_DOC, undefined, undefined, 32), r48 = bakeRecipe(MOSS_DOC, undefined, undefined, 48);
+  assert.equal(r32.ok && r48.ok, true);
+  if (!r32.ok || !r48.ok) return;
+  assert.deepEqual([r32.baked.w, r32.baked.h, r32.baked.k, r32.baked.shadow.length > 0], [19, 27, 1.3, true]);
+  assert.equal(createHash("sha256").update(r32.baked.rgba).digest("hex"), MOSS_SHA);
+  assert.deepEqual([r48.baked.w, r48.baked.h, r48.baked.foot], [27, 40, [14, 39]]);
+});
+
+test("RE1e Test/runtime draws recipe objects with exact baked pixels, anchor, shadow, and zero per-frame rebake", () => {
+  const opened = openProject(demoWithRecipe(32));
+  assert.ok(opened.docs !== null);
+  const play = createPlay(opened.docs), s1 = play.scene(), s2 = play.scene();
+  const obj = s1.objects.find((o) => o.assetId.startsWith("recipe:"));
+  assert.ok(obj !== undefined);
+  const asset = s1.assets[obj.assetId], px1 = play.pixels(obj.assetId), px2 = play.pixels(obj.assetId);
+  assert.ok(asset !== undefined && px1 !== undefined && px1 === px2);
+  assert.equal(s1.objects, s2.objects);
+  assert.deepEqual([asset.sheet.fw, asset.sheet.fh, asset.sheet.anchor, (asset.shadow?.length ?? 0) > 0], [19, 27, { x: 10, y: 26, units: "px" }, true]);
+  assert.equal(createHash("sha256").update(px1.data).digest("hex"), MOSS_SHA);
+});
+
+test("RE1e Test/runtime passes resolveRecipeTile(map, settings) so tile 48 bakes 27x40 foot [14,39]", () => {
+  const opened = openProject(demoWithRecipe(48));
+  assert.ok(opened.docs !== null);
+  const play = createPlay(opened.docs), scene = play.scene(), obj = scene.objects.find((o) => o.assetId.startsWith("recipe:"));
+  assert.ok(obj !== undefined);
+  const asset = scene.assets[obj.assetId], px = play.pixels(obj.assetId);
+  assert.deepEqual([asset?.sheet.fw, asset?.sheet.fh, asset?.sheet.anchor, px?.w, px?.h], [27, 40, { x: 14, y: 39, units: "px" }, 27, 40]);
+});
+
+test("RE1e Editor<->Test parity smoke: matching baked PNG/pixels, geometry, foot anchor, and SceneLink draw at tile 32 and 48", () => {
+  for (const tile of [32, 48] as const) {
+    const files = demoWithRecipe(tile), map = files[MAP] as Record<string, unknown>;
+    const edHtml = recipeObjectPicture(files, map, { ref: "moss-crate@1" }, 1, { x: 0, y: 0 });
+    const edUrl = edHtml.match(/url\((data:image\/png;base64,[^)]+)\)/)?.[1];
+    const opened = openProject(files);
+    assert.ok(edUrl !== undefined && opened.docs !== null);
+    const play = createPlay(opened.docs), world = play.scene(), obj = world.objects.find((o) => o.assetId.startsWith("recipe:"));
+    assert.ok(obj !== undefined);
+    const px = play.pixels(obj.assetId);
+    assert.ok(px !== undefined);
+    assert.equal(edUrl, encodePngDataUrl(px.w, px.h, new Uint8Array(px.data)));
+    const link = createSceneLink((id) => play.pixels(id)), rs = link.scene(world, { tMs: 0, stepMs: 16 });
+    assert.equal(rs.standing.some((d) => d.kind === "object" && d.sheet.id === obj.assetId), true);
+  }
+});
+
+test("RE1e recipeArtRows Test-gate wiring: blocks used bad-palette/base recipe, allows unused or off-stage bad recipe", async () => {
+  const badPal = { ...MOSS_DOC, ops: [{ op: "put", points: [[0, 0]], mat: "missing", step: 1 }] };
+  const badBase = { ...MOSS_DOC, id: "crate-bad", ops: [{ op: "base", id: "nope" }] };
+  const writeProj = async (id: string, files: Record<string, unknown>) => {
+    const store = memoryStore();
+    for (const [k, v] of Object.entries(files)) await store.write(`${prefix(id)}${k}`, typeof v === "string" ? v : JSON.stringify(v));
+    return store;
+  };
+  const blockedFiles = demoWithRecipe(32, { "recipes/moss-crate@1.json": badPal });
+  const sBlock = await writeProj("re1e_blk", blockedFiles);
+  const resBlock = await openSaved({ store: sBlock, id: "re1e_blk", from: "stage", stageId: STAGE, start: () => undefined });
+  assert.equal(resBlock.ok, false);
+  if (!resBlock.ok) {
+    assert.equal(resBlock.lines.some((l) => l.includes("art recipe")), true);
+  }
+  const okFiles = demoWithRecipe(32, { "recipes/crate-bad@1.json": badBase });
+  const sOk = await writeProj("re1e_ok", okFiles);
+  let started = false;
+  const resOk = await openSaved({ store: sOk, id: "re1e_ok", from: "stage", stageId: STAGE, start: () => (started = true) });
+  assert.deepEqual([resOk.ok, started], [true, true]);
+  const twoStage = { ...blockedFiles, "stages/stage_clean.json": { id: "stage_clean", name: "Clean", mapRef: "map_clean" }, "maps/map_clean.json": { id: "map_clean", cols: 4, rows: 4, objects: [] } };
+  assert.equal(recipeArtRows(twoStage, "stage_clean").every((r) => r.severity === "warning"), true);
+});
diff --git a/tools/maker/test-launch.ts b/tools/maker/test-launch.ts
index 23dbbad..4df4ccd 100644
--- a/tools/maker/test-launch.ts
+++ b/tools/maker/test-launch.ts
@@ -2,6 +2,7 @@ import { prefix, storedRev, type DocText } from "../../src/editor/project/home.t
 import { planSave } from "../../src/editor/project/save.ts";
 import { testGate, playLine, emptyBoard, stageNames, poolLines } from "../../src/editor/project/test-gate.ts";
 import { readProject } from "../../src/project/load/index.ts";
+import { recipeArtRows } from "../../src/editor/stage/recipe-art.ts";
 import { startOf } from "../../src/editor/stage/rooms.ts";
 import { settleSession } from "../../src/project/read/session.ts";
 import type { Notice } from "../../src/core/notice.ts";
@@ -28,7 +29,7 @@ function resumed(files: Parameters<typeof openProject>[0], save: SessionSave): {
 async function play(input: LaunchBag, text: DocText): Promise<Launch> {
   const parsed = parseProject(text);
   if (!parsed.ok) return fail([parsed.message], text, 0);
-  const load = readProject(parsed.files), rows = await assetRows(input.store, prefix(input.id), parsed.files), gate = testGate([...load.report, ...rows], load.readOnly, stageNames(load), poolLines(load)), rev = storedRev(parsed.files);
+  const load = readProject(parsed.files), rows = await assetRows(input.store, prefix(input.id), parsed.files), artRows = recipeArtRows(parsed.files, input.stageId), gate = testGate([...load.report, ...rows, ...artRows], load.readOnly, stageNames(load), poolLines(load)), rev = storedRev(parsed.files);
   if (!gate.allowed) return fail(gate.lines, text, rev);
   const opened = input.resume === undefined ? (input.stageId === undefined ? openProject(parsed.files) : openProject(parsed.files, input.stageId)) : resumed(parsed.files, input.resume);
   if (opened.docs === null) return fail([playLine(opened.error)], text, rev);
diff --git a/tools/play-stage/board.ts b/tools/play-stage/board.ts
index 56a14af..2303f7c 100644
--- a/tools/play-stage/board.ts
+++ b/tools/play-stage/board.ts
@@ -1,4 +1,4 @@
-import { objectsOf } from "./objects.ts";
+import { objectsWithRecipes } from "./recipe-objects.ts";
 import { installOne } from "../../src/rules/behaviours/registry.ts";
 import { reachCells, walkTo } from "../../src/rules/move/path.ts";
 import { STEP_PATTERN } from "../../src/rules/move/step-pattern.ts";
@@ -94,7 +94,7 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
   const player = createPlayer(world, { side: sides.me, moveMs, nextId: () => `p${n += 1}`, step, spellOf: (id) => { const u = world.units.get(id); return u === undefined ? undefined : spellRef(body.rules, u.unitId); } });
   const bot = botAbilityPriority({ setup: body.rules, stepReach: step.reach, actionsPerTurn: budget.actionsPerTurn });
   const cell = cellOf(body.manifest, body.map), REACH = sheet("play:reach-player", cell), PATH = sheet("play:path-player", cell), AIM_A = sheet("play:aim-attack", cell), AIM_S = sheet("play:aim-spell", cell);
-  const placed = objectsOf(body.map, cell);
+  const recipeArt = objectsWithRecipes(body.manifest, body.map, cell, body.artRecipes), placed = recipeArt.objects, fallbackPx = sized(pixelsOf, cell);
   const gestures = createGestureMapper({ cellPx: cell.w, tapMaxPx: 12, holdMs: 500 }, { cols: world.grid.cols, rows: world.grid.rows, unitAt: (at) => world.units.occupantAt(at) });
   const fx = createPlayFx(body.effects, (caster, ref) => { const id = world.units.get(caster)?.unitId; return id === undefined || body.fxOf === undefined ? undefined : body.fxOf[`${id}|${ref}`]; }, body.fxBuiltins, cell), paint = new Map<string, { readonly sprite: string; readonly asset: SceneAsset }>(), seen = new Map<string, string>();
   let looks = dress(world.grid, body.looks, false, cell), artBox: Record<string, SceneAsset> | null = null, artKey = "", shots: Readonly<Record<string, SceneAsset>> = {}, drawn: SceneLayer[] = [], memo = new WeakMap<readonly SceneLayer[], readonly SceneLayer[]>();
@@ -144,7 +144,7 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
     return stepped;
   };
   return {
-    world, step, intend, sync, bot, pixels: sized(pixelsOf, cell), autoWait, go, fx, looks, sides, cell,
+    world, step, intend, sync, bot, pixels: recipeArt.pixels.size === 0 ? fallbackPx : (id: string) => recipeArt.pixels.get(id) ?? fallbackPx(id), autoWait, go, fx, looks, sides, cell,
     bare(): void { looks = dress(world.grid, body.looks, true, cell); artBox = null; },
     /** Loaded tileset/sprite pictures (asset id, picture size). Returns the ids whose meta can't be drawn. */
     pictures(rows: readonly { readonly assetId: string; readonly w: number; readonly h: number }[]): string[] {
@@ -169,7 +169,7 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
       const aimSheet = aimKind === "spell" ? AIM_S : AIM_A, aimOver = world.phases.battle === "targeting" ? aims.map((c) => ({ band: "fxGround" as const, sheet: aimSheet, x: c.c * cell.w, y: c.r * cell.h })) : [];
       const overlays = selected === null && world.phases.battle !== "targeting" ? marks : [...(selected === null ? [] : reach.map((c) => ({ band: "fxGround" as const, sheet: REACH, x: c.c * cell.w, y: c.r * cell.h }))), ...(selected === null ? [] : preview.map((c) => ({ band: "fxGround" as const, sheet: PATH, x: c.c * cell.w, y: c.r * cell.h }))), ...aimOver, ...marks];
       const key = world.units.all().map((u) => paint.get(u.id)?.sprite ?? "").join("\0"); if (artBox === null || artKey !== key) { artKey = key; artBox = { ...looks.assets, ...shots, "play:fx": { sheet: { id: "play:fx", columns: 4, fw: cell.w, fh: cell.h } } }; }
-      const assets = artBox;
+      const assets = Object.keys(recipeArt.assets).length === 0 ? artBox : { ...artBox, ...recipeArt.assets };
       const units = world.units.all().map((u) => { const row = paint.get(u.id), pic = body.sprites?.[u.unitId]; if (row === undefined) throw new Error("play: paint"); assets[row.sprite] = row.asset; return { id: u.id, sprite: pic !== undefined && Object.hasOwn(shots, pic) ? pic : row.sprite, at: { c: u.at.c, r: u.at.r }, offset: u.offset, facing: u.facing, alive: u.alive }; });
       return { cols: world.grid.cols, rows: world.grid.rows, tileW: cell.w, tileH: cell.h, mapSeed: world.seed, assets, layers: layered(looks.layers), units, objects: objectsWith(looks.objects), overlays, effects: fx.ingest(world.log, world.clock.stepMs, world.clock.now()), style: looks.style, waterTiles: looks.waterTiles, seeThroughCanopy: true as const };
     },
diff --git a/tools/play-stage/load.ts b/tools/play-stage/load.ts
index a2c3722..2f4037b 100644
--- a/tools/play-stage/load.ts
+++ b/tools/play-stage/load.ts
@@ -21,7 +21,7 @@ export const RECIPES: Readonly<Record<string, Recipe>> = Object.freeze({
 export const recipeIn = (map: Readonly<Record<string, Recipe>>, id: string): Recipe => (Object.hasOwn(map, id) ? map[id] ?? fallback(id) : fallback(id));
 export const recipeOf = (id: string): Recipe => (Object.hasOwn(RECIPES, id) ? RECIPES[id] ?? fallback(id) : fallback(id));
 export type Looks = { readonly canopy: readonly (readonly [number, number])[]; readonly braziers: readonly (readonly [number, number])[] };
-export type PlayDocs = { readonly manifest: unknown; readonly map: unknown; readonly stage: unknown; readonly links?: readonly CoreLink[]; readonly rules: BattleSetup; readonly hostSeed?: number; readonly talk?: Readonly<Record<string, string>>; readonly effects?: readonly unknown[]; readonly fxOf?: Readonly<Record<string, string>>; readonly fxBuiltins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>; readonly looks?: Looks; readonly chosen?: readonly string[]; readonly bench?: readonly { readonly unitId: string; readonly hp: number }[]; readonly tiles?: readonly CoreTileType[]; readonly names?: Readonly<Record<string, string>>; readonly recipes: Readonly<Record<string, Recipe>>; readonly sprites?: Readonly<Record<string, string>>; readonly win?: WinRule; readonly levels?: LevelSetup; readonly backdrop?: readonly { readonly assetId: string; readonly file: string; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" }[]; readonly art?: (file: string) => Promise<Blob | null> };
+export type PlayDocs = { readonly manifest: unknown; readonly map: unknown; readonly stage: unknown; readonly links?: readonly CoreLink[]; readonly rules: BattleSetup; readonly hostSeed?: number; readonly talk?: Readonly<Record<string, string>>; readonly effects?: readonly unknown[]; readonly fxOf?: Readonly<Record<string, string>>; readonly fxBuiltins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>; readonly looks?: Looks; readonly chosen?: readonly string[]; readonly bench?: readonly { readonly unitId: string; readonly hp: number }[]; readonly tiles?: readonly CoreTileType[]; readonly names?: Readonly<Record<string, string>>; readonly recipes: Readonly<Record<string, Recipe>>; readonly artRecipes?: Readonly<Record<string, Readonly<Record<string, unknown>>>>; readonly sprites?: Readonly<Record<string, string>>; readonly win?: WinRule; readonly levels?: LevelSetup; readonly backdrop?: readonly { readonly assetId: string; readonly file: string; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" }[]; readonly art?: (file: string) => Promise<Blob | null> };
 export function docsToInput(docs: PlayDocs & { readonly talk: Readonly<Record<string, string>>; readonly chosen: readonly string[]; readonly tiles: readonly CoreTileType[] }): { input: SimInput; talk: Readonly<Record<string, string>> } {
   const stage = docs.stage, fromStage = typeof stage === "object" && stage !== null && "seed" in stage && typeof stage.seed === "number" ? stage.seed : undefined, hostSeed = docs.hostSeed ?? fromStage;
   if (hostSeed === undefined) throw new Error("play: seed");
diff --git a/tools/play-stage/project.ts b/tools/play-stage/project.ts
index 9bd5c5c..8395cb4 100644
--- a/tools/play-stage/project.ts
+++ b/tools/play-stage/project.ts
@@ -96,7 +96,7 @@ export function openProject(files: ProjectFiles, stageId?: string): { docs: (Pla
   try {
     const load = readProject(files), error = load.report.map((r) => [r.code, r.path, r.detail].filter((part) => part !== undefined).join(" ")).join("\n");
     if (!load.ok || load.readOnly || load.project === null) return { docs: null, error };
-    const looks: Looks = { canopy: [], braziers: [] }, docs = { ...playDocsOf(load.project, stageId), looks };
+    const looks: Looks = { canopy: [], braziers: [] }, docs = { ...playDocsOf(load.project, stageId), looks, ...(Object.keys(load.project.recipes).length > 0 ? { artRecipes: load.project.recipes } : {}) };
     docsToInput(docs);
     return { docs, error };
   } catch (e) { if (!(e instanceof Error)) throw e; return { docs: null, error: e.message }; }
diff --git a/tools/play-stage/recipe-objects.ts b/tools/play-stage/recipe-objects.ts
new file mode 100644
index 0000000..ac43190
--- /dev/null
+++ b/tools/play-stage/recipe-objects.ts
@@ -0,0 +1,41 @@
+import { createRecipeCache, type RecipeParamValues } from "../../src/art/index.ts";
+import { standAll } from "../../src/core/grid/index.ts";
+import { readNudge, seatOf, type TileSize } from "../../src/project/read/placed.ts";
+import { resolveRecipeTile } from "../../src/project/read/recipe.ts";
+import type { Pixels } from "../../src/runtime/render/bakes.ts";
+import type { SceneAsset, SceneObject } from "../../src/runtime/scene/world-scene.ts";
+
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const whole = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
+const recipeCache = createRecipeCache();
+
+export type BakedMapObjects = { readonly objects: readonly SceneObject[]; readonly assets: Readonly<Record<string, SceneAsset>>; readonly pixels: ReadonlyMap<string, Pixels> };
+
+/** Map placed objects (both assetId and recipe) in list order under standAll, with baked recipe SceneAssets and Pixels cached once via the shared bounded LRU cache (Law 13). */
+export function objectsWithRecipes(manifest: unknown, map: unknown, tile: TileSize | undefined, artRecipes?: Readonly<Record<string, Readonly<Record<string, unknown>>>>): BakedMapObjects {
+  const doc = isObj(map) ? map : {}, list: unknown[] = Array.isArray(doc["objects"]) ? doc["objects"] : [], cols = whole(doc["cols"]) ? doc["cols"] : 0, rows = whole(doc["rows"]) ? doc["rows"] : 0;
+  const proj = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, bakeTile = resolveRecipeTile(map, proj["settings"]);
+  const seats = list.map(seatOf), objects: SceneObject[] = [], assets: Record<string, SceneAsset> = {}, pixels = new Map<string, Pixels>();
+  standAll(seats, cols, rows).forEach((stand, i) => {
+    const item = list[i], seat = seats[i];
+    if (stand.code !== null || !isObj(item) || seat === undefined) return;
+    const nudge = tile === undefined ? null : readNudge(item["nudge"], tile).nudge;
+    if (typeof item["assetId"] === "string") {
+      objects.push({ assetId: item["assetId"], at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }) });
+      return;
+    }
+    const rec = item["recipe"];
+    if (!isObj(rec) || typeof rec["ref"] !== "string" || artRecipes === undefined || !Object.hasOwn(artRecipes, rec["ref"])) return;
+    const ref = rec["ref"], rdoc = artRecipes[ref], params = isObj(rec["params"]) ? rec["params"] as RecipeParamValues : undefined, seed = whole(rec["seed"]) ? rec["seed"] : undefined;
+    const res = recipeCache.getOrBake(ref, rdoc, params, seed, bakeTile);
+    if (!res.ok) return;
+    const b = res.baked, assetId = `recipe:${JSON.stringify([ref, params ?? null, seed ?? null, bakeTile])}`;
+    if (!Object.hasOwn(assets, assetId)) {
+      assets[assetId] = { sheet: { id: assetId, columns: 1, fw: b.w, fh: b.h, anchor: { x: b.foot[0], y: b.foot[1], units: "px" } }, ...(b.shadow.length > 0 ? { shadow: b.shadow } : {}) };
+      pixels.set(assetId, { w: b.w, h: b.h, data: new Uint8ClampedArray(b.rgba) });
+    }
+    objects.push({ assetId, at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }) });
+  });
+  return { objects, assets, pixels };
+}
```
