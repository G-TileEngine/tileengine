# Step A1-1a r1: Op-ID Attribution

- **Step id:** `step-a1-1a` (Phase 1c.1 Wave 1 Step `A1-1a r1`, first Wave 1 engine slice, ChatA only)
- **Branch:** `step/a1-1a-r1-chatA`
- **Hand-back:** `handback/step-a1-1a/r1/HANDBACK.md`
- **Base:** `origin/main` `db2901b9c5c3ccf6a22e97179586e32bce3b339d` (`FLOOR 1620`), or the docs-only commit that added `docs/maker/steps/step-a1-1a.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a1-1a.md`)

## Goal

Implement Phase 1c.1 Wave 1 Step `A1-1a` from `docs/maker/master-plan-2026-12-23.md` (1c.1 and §2.3) and the locked Bake Sketchbook architecture (§4.1 Op-ID attribution buffer): the engine remembers which recipe op last painted each pixel, through an inspect-only bake that returns exactly the same pixels as `bakeRecipe`, plus a per-pixel op-ID map and an op table. Bump `tests/FLOOR` from `1620` to `1624`.

### 1. Optional attribution sink in the rasteriser (`src/art/recipe-bake.ts`)

- Add `export type AttributionSink = { start(w, h); beginOp(index); wrote(i) }` and one optional last parameter `sink: AttributionSink | undefined = NO_SINK` on `bakeRecipe`. Existing 4-argument callers and the runtime cache are unchanged.
- When the sink is present: call `sink.start(w, h)` once the canvas size is known, `sink.beginOp(oi)` before each op (loop by index), and `sink.wrote(i)` inside `putPx` only after an in-canvas write that passed the write budget. Out-of-bounds writes return before that point, so they never reach the sink.
- When the sink is absent (every runtime, Test, and Export bake), there is no allocation and the pixels are byte-identical.

### 2. Inspect bake, op table, and helpers (`src/art/recipe-inspect.ts`, `src/art/index.ts`)

- `NO_OP = -1`: transparent, never painted, or outline pixel (outline pixels added by `colourise` are never an authored op).
- `bakeRecipeInspect(doc, params, seed, tile): InspectResult` validates the doc, runs `bakeRecipe` with a sink, and returns `{ ok: true, baked, attribution }` with the same `baked` as `bakeRecipe`, or the same `RecipeFail`.
- `attribution.opIndex` is one `Int16Array(w * h)` (at most 128 KiB at `256x256`), filled with `NO_OP`. Last writer wins (painter's order). After the bake, any pixel whose final `rgba` alpha is `0` is reset to `NO_OP` (v1 has no erase op; this keeps the clear rule ready for the later v2 `carve`).
- `attribution.ops: readonly OpMeta[]`, one entry per recipe op in order: `{ id, index, op, mat, role, paintedPixels, visiblePixels, bbox }`. `id` equals `index` (position in `ops`). `mat` is the op's material, or `null` for `base` and `place`. `role` is `"none"` for every v1 op (v2 roles wait for the DSK format change). `paintedPixels` counts in-canvas writes when the op ran; `visiblePixels` and `bbox` (`{ minX, minY, maxX, maxY }` or `null`) describe pixels the op still owns in the final map. Ops skipped by `when` have `paintedPixels 0`.
- Helpers: `opAt(attr, x, y)` returns the owning `OpMeta`, or `null` for out-of-bounds, non-integer, transparent, never painted, or outline pixels. `opSummary(attr)` returns the op table. `occludedOps(attr)` returns ops with `paintedPixels > 0` and `visiblePixels === 0` (fully covered by later ops), ready for the Art Health lint in `A1-1b`.
- Export all of the above from `src/art/index.ts`. `src/art/` imports only `src/art/` (mode-blind, no Node, I/O, DOM, or network).

### 3. Tests and FLOOR (`tests/art/a1-1a-op-attribution.test.ts`, `tests/FLOOR`)

- 4 tests: (1) golden parity, `bakeRecipeInspect` pixels byte-identical (width, height, bytes, SHA-256) to `bakeRecipe` for `moss-crate@1` and crate-base recipes at tile 32 and 48 and for shape recipes, pinned `moss-crate` SHA-256 `5c8bbaec...` unchanged, identical failures for invalid docs and bad tile; (2) later ops win overlaps, earlier ops keep non-overlapped pixels, unpainted and out-of-bounds or non-integer coordinates give `null`, painted/visible counts and bbox; (3) a fully covered op has `paintedPixels 4`, `visiblePixels 0`, `bbox null` and is listed by `occludedOps`, a `when`-skipped op is not, every alpha `0` pixel is `NO_OP`, outline pixels stay `NO_OP`; (4) determinism across repeated inspect bakes, every owned pixel has alpha `> 0` and a valid op, visible counts sum to owned pixels, `visiblePixels <= paintedPixels`, `bbox null` exactly when nothing is visible, and the `256x256` buffer is within 128 KiB.
- Update `tests/FLOOR` from `1620` to `1624`.

## Out of scope / do not touch

- Defer cleanly to `A1-1b`-`A1-1h`: Art Health lint I/II (`A1-1b`/`A1-1c`), `1x` readability gate (`A1-1d`), Bayer/textures (`A1-1e`), reference palette + underlay (`A1-1f`), debug panels + Roll 4 (`A1-1g`), sel-out + AO (`A1-1h`).
- Zero schema bumps; `art-recipe` v1 goldens unchanged; attribution is never stored in projects and never cached.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).

## Decisions

- Followed the locked architecture naming: `bakeRecipeInspect`, `Int16Array` op-ID map, `NO_OP = -1`, module `src/art/recipe-inspect.ts`. The op table adds `id`, `paintedPixels`, `visiblePixels`, and `bbox` on top of the architecture's `{ index, op, mat, role }` so `A1-1b` can read fully covered ops.
- Used an optional sink object rather than a boolean flag so the inspect module owns the buffer and `recipe-bake.ts` stays free of attribution bookkeeping. The optional 5th parameter is internal; `BakedRecipe` and all existing calls are unchanged.
- `paintedPixels` counts writes, so an op that writes the same pixel twice counts it twice; `visiblePixels` counts distinct surviving pixels, so `visiblePixels <= paintedPixels` always holds.
- `step-size` is `231` counted lines (`+227 -4`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/index.ts` | update | 8 | `357785d92508dff7f6366552280a1cd5094e7ff9` |
| `src/art/recipe-bake.ts` | update | 153 | `7145690c6a0dc7d1d4b7fb123ab5fcded08aa85a` |
| `src/art/recipe-inspect.ts` | new | 76 | `1ee4de6f2b977514effe1661732f088529e43911` |
| `tests/FLOOR` | update | 1 | `6086cfb0df18551ec37f5d0ca3d966a670916257` |
| `tests/art/a1-1a-op-attribution.test.ts` | new | 134 | `b48b55de969d28d30159e7b2a4e2bcb6f758cd99` |

**Done means:**
- `bash scripts/step-size.sh db2901b9c5c3ccf6a22e97179586e32bce3b339d` <= `350` target, hard cap `400` (trial `231` changed lines, `+227 -4`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1624 pass / 0 fail`, `FLOOR 1624`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a1-1a-op-attribution.test.ts tests/art/re1a-bake-core.test.ts tests/art/re1b-recipe.test.ts tests/art/re1c1-cache.test.ts tests/art/re1d-recipe-fixes.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 6/6 permanent pins unchanged; `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` show no diff.
- Branch `step/a1-1a-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `8a574753` on `db2901b9`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 50a7259..357785d 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -5,3 +5,4 @@ export { bakeBase, BASES, crateBase, crateGrid } from "./bases.ts";
 export { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeNoise, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeCheck, type RecipeFail } from "./recipe-validate.ts";
 export { bakeRecipe, canonicalParams, RECIPE_BASE_TILE_32, RECIPE_BASE_TILE_48, resolveParams, type BakedRecipe, type BakeResult, type RecipeParamValues, type RecipeWarning } from "./recipe-bake.ts";
 export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, type RecipeCache, type RecipeCacheStats } from "./recipe-cache.ts";
+export { bakeRecipeInspect, NO_OP, OP_ROLE_NONE, occludedOps, opAt, opSummary, type InspectResult, type OpAttribution, type OpBbox, type OpMeta } from "./recipe-inspect.ts";
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index 956f126..7145690 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -8,6 +8,9 @@ export type RecipeWarning = { readonly code: "recipeParamInvalid"; readonly para
 export type BakedRecipe = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly warnings: readonly RecipeWarning[] };
 export type BakeResult = { readonly ok: true; readonly baked: BakedRecipe } | RecipeFail;
 export const RECIPE_BASE_TILE_32: Tile = 32, RECIPE_BASE_TILE_48: Tile = 48;
+/** Optional inspect-only attribution sink (A1-1a): the rasteriser reports the canvas size once, then each op index and every in-canvas pixel write. Absent on the runtime path, so bakeRecipe allocates nothing extra. */
+export type AttributionSink = { start(w: number, h: number): void; beginOp(index: number): void; wrote(i: number): void };
+const NO_SINK: AttributionSink | undefined = undefined;
 const NO_PARAMS: Readonly<Record<string, ArtRecipeParam>> = {}, NO_SHADOW: readonly Shadow[] = [], ZERO_STEP = 0;
 function paramOk(s: ArtRecipeParam, v: unknown): boolean {
   if (s.type === "ramp") return typeof v === "string" && Object.hasOwn(PALETTE.ramps, v);
@@ -43,7 +46,7 @@ function shadeCell(sh: ArtRecipeShade, mat: string, x: number, y: number, nx: nu
   }
   return [clamp(Math.round(sh.base + (clamp(sphere(clamp(nx, -1, 1), clamp(ny, -1, 1)) + n, 0, 1) - 0.5) * 2 * sh.delta), 0, top), 0];
 }
-export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): BakeResult {
+export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number, sink: AttributionSink | undefined = NO_SINK): BakeResult {
   if (typeof tile !== "number" || !Number.isInteger(tile) || tile < 1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };
   const checked = validateArtRecipe(doc);
   if (!checked.ok) return checked;
@@ -53,6 +56,9 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
   const baseMade = baseMake === undefined ? null : baseMake(baseTile);
   const w = Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.w, baseMade === null ? 0 : baseMade.sprite.w)), h = Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.h, baseMade === null ? 0 : baseMade.sprite.h)), n = w * h;
   const mat: (string | null)[] = Array.from({ length: n }, () => null), step = Array.from({ length: n }, () => -1), sh = Array.from({ length: n }, () => 0), nolin = Array.from({ length: n }, () => false);
+  if (sink !== undefined) {
+    sink.start(w, h);
+  }
   let writes = 0, foot: readonly [number, number] = recipe.foot === undefined ? [Math.floor(w / 2), h - 1] : recipe.foot;
   let k = recipe.k === undefined ? RECIPE_DEFAULT_K : recipe.k, shadow: readonly Shadow[] = recipe.shadow === undefined ? NO_SHADOW : recipe.shadow;
   const putPx = (x: number, y: number, m: string, st: number, s: number): boolean => {
@@ -64,6 +70,9 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     step[i] = st;
     sh[i] = s;
     nolin[i] = false;
+    if (sink !== undefined) {
+      sink.wrote(i);
+    }
     return true;
   };
   const applyOp = (op: ArtRecipeOp): boolean => {
@@ -133,8 +142,11 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     }
     return true;
   };
-  for (const op of recipe.ops) {
-    if (!applyOp(op)) return { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" };
+  for (let oi = 0; oi < recipe.ops.length; oi++) {
+    if (sink !== undefined) {
+      sink.beginOp(oi);
+    }
+    if (!applyOp(at(recipe.ops, oi))) return { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" };
   }
   const sprite: Sprite = { w, h, foot, mat, step, sh, nolin };
   return { ok: true, baked: { w, h, rgba: colourise(sprite), foot, k, shadow, warnings } };
diff --git a/src/art/recipe-inspect.ts b/src/art/recipe-inspect.ts
new file mode 100644
index 0000000..1ee4de6
--- /dev/null
+++ b/src/art/recipe-inspect.ts
@@ -0,0 +1,76 @@
+import { at } from "./blocks.ts";
+import { bakeRecipe, type AttributionSink, type BakedRecipe, type BakeResult, type RecipeParamValues } from "./recipe-bake.ts";
+import { validateArtRecipe, type ArtRecipeOp, type RecipeFail } from "./recipe-validate.ts";
+/** Sentinel op-ID for transparent, never painted, or outline pixels (added by colourise, never an authored op). */
+export const NO_OP = -1;
+export const OP_ROLE_NONE = "none";
+const ALPHA_OFFSET = 3, RGBA_STRIDE = 4, ALPHA_CLEAR = 0, ZERO_PIXELS = 0;
+export type OpBbox = { readonly minX: number; readonly minY: number; readonly maxX: number; readonly maxY: number };
+/** One recipe op: index is its position in ops (also its op-ID); paintedPixels counts in-canvas writes when it ran; visiblePixels and bbox describe the pixels it still owns in the final opIndex. */
+export type OpMeta = { readonly id: number; readonly index: number; readonly op: ArtRecipeOp["op"]; readonly mat: string | null; readonly role: typeof OP_ROLE_NONE; readonly paintedPixels: number; readonly visiblePixels: number; readonly bbox: OpBbox | null };
+/** opIndex: Int16Array(w * h), value = index of the op that last painted the pixel, NO_OP = transparent / never painted / outline. */
+export type OpAttribution = { readonly w: number; readonly h: number; readonly opIndex: Int16Array; readonly ops: readonly OpMeta[] };
+export type InspectResult = { readonly ok: true; readonly baked: BakedRecipe; readonly attribution: OpAttribution } | RecipeFail;
+type Tally = { painted: number; visible: number; minX: number; minY: number; maxX: number; maxY: number };
+const NO_MAT: string | null = null;
+const cell = (buf: Int16Array | Uint8Array, i: number): number => {
+  const v = buf[i];
+  return v === undefined ? NO_OP : v;
+};
+function createSink(ops: readonly ArtRecipeOp[]): { readonly sink: AttributionSink, finish(rgba: Uint8Array): OpAttribution } {
+  let w = 0, h = 0, cur = NO_OP, opIndex = new Int16Array(0);
+  const tally: Tally[] = ops.map(() => ({ painted: ZERO_PIXELS, visible: ZERO_PIXELS, minX: 0, minY: 0, maxX: 0, maxY: 0 }));
+  const sink: AttributionSink = {
+    start(sw, sh): void {
+      w = sw;
+      h = sh;
+      opIndex = new Int16Array(w * h).fill(NO_OP);
+    },
+    beginOp(index): void {
+      cur = index;
+    },
+    wrote(i): void {
+      if (i < 0 || i >= opIndex.length || cur === NO_OP) return;
+      opIndex[i] = cur;
+      at(tally, cur).painted += 1;
+    },
+  };
+  const finish = (rgba: Uint8Array): OpAttribution => {
+    for (let i = 0; i < opIndex.length; i++) {
+      if (cell(rgba, i * RGBA_STRIDE + ALPHA_OFFSET) === ALPHA_CLEAR) {
+        opIndex[i] = NO_OP;
+      }
+      const owner = cell(opIndex, i);
+      if (owner === NO_OP) continue;
+      const t = at(tally, owner), x = i % w, y = Math.floor(i / w);
+      t.minX = t.visible === ZERO_PIXELS ? x : Math.min(t.minX, x);
+      t.maxX = t.visible === ZERO_PIXELS ? x : Math.max(t.maxX, x);
+      t.minY = t.visible === ZERO_PIXELS ? y : Math.min(t.minY, y);
+      t.maxY = t.visible === ZERO_PIXELS ? y : Math.max(t.maxY, y);
+      t.visible += 1;
+    }
+    const table = ops.map((op, index): OpMeta => {
+      const t = at(tally, index), bbox = t.visible === ZERO_PIXELS ? null : { minX: t.minX, minY: t.minY, maxX: t.maxX, maxY: t.maxY };
+      return { id: index, index, op: op.op, mat: "mat" in op ? op.mat : NO_MAT, role: OP_ROLE_NONE, paintedPixels: t.painted, visiblePixels: t.visible, bbox };
+    });
+    return { w, h, opIndex, ops: table };
+  };
+  return { sink, finish };
+}
+/** Inspect-only bake: the same pixels as bakeRecipe plus the per-pixel op-ID attribution and op table. Never cached, never stored. */
+export function bakeRecipeInspect(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): InspectResult {
+  const checked = validateArtRecipe(doc);
+  if (!checked.ok) return checked;
+  const tracker = createSink(checked.recipe.ops), result: BakeResult = bakeRecipe(doc, params, seed, tile, tracker.sink);
+  if (!result.ok) return result;
+  return { ok: true, baked: result.baked, attribution: tracker.finish(result.baked.rgba) };
+}
+/** The op that owns pixel (x, y), or null for out-of-bounds, transparent, never painted, or outline pixels. */
+export function opAt(attr: OpAttribution, x: number, y: number): OpMeta | null {
+  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= attr.w || y >= attr.h) return null;
+  const owner = cell(attr.opIndex, y * attr.w + x);
+  return owner === NO_OP ? null : at(attr.ops, owner);
+}
+export const opSummary = (attr: OpAttribution): readonly OpMeta[] => attr.ops;
+/** Ops that painted at least one pixel but own none in the final map (fully covered by later ops). */
+export const occludedOps = (attr: OpAttribution): readonly OpMeta[] => attr.ops.filter((o) => o.paintedPixels > ZERO_PIXELS && o.visiblePixels === ZERO_PIXELS);
diff --git a/tests/FLOOR b/tests/FLOOR
index c772079..6086cfb 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1620
+1624
diff --git a/tests/art/a1-1a-op-attribution.test.ts b/tests/art/a1-1a-op-attribution.test.ts
new file mode 100644
index 0000000..b48b55d
--- /dev/null
+++ b/tests/art/a1-1a-op-attribution.test.ts
@@ -0,0 +1,134 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { bakeRecipe, bakeRecipeInspect, NO_OP, occludedOps, opAt, opSummary, type ArtRecipe, type ArtRecipeOp, type OpAttribution } from "../../src/art/index.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const ALPHA_OFFSET = 3, RGBA_STRIDE = 4, ALPHA_CLEAR = 0;
+const sha = (buf: Uint8Array): string => createHash("sha256").update(buf).digest("hex");
+const FLAT = { kind: "flat", step: 3 } as const;
+const recipe = (id: string, w: number, h: number, ops: readonly ArtRecipeOp[], extra: Partial<ArtRecipe> = {}): ArtRecipe => ({ kind: "art-recipe", formatVersion: 1, id, version: 1, name: id, size: { w, h }, ops, ...extra });
+const CRATE_ONLY = recipe("crate-only", 4, 4, [{ op: "base", id: "crate" }]);
+const SHAPES = recipe("shapes", 16, 16, [
+  { op: "rect", x: 2, y: 2, w: 8, h: 8, mat: "crate", shade: { kind: "flat", shade: 0.5 } },
+  { op: "ellipse", cx: 10, cy: 10, rx: 4, ry: 3, mat: "stone", shade: { kind: "sphere" } },
+  { op: "stamp", x: 1, y: 12, mat: "leaf", rows: ["45", ".6"], flip: true },
+  { op: "place", x: 3, y: 3, rows: ["MM", "MM"], legend: { M: { mat: "leaf", step: 5 } }, keep: ["crate"] },
+  { op: "put", points: [[-5, -5], [99, 99], [14, 1]], mat: "leaf", step: 4 },
+]);
+const OVERLAP = recipe("overlap", 8, 8, [
+  { op: "rect", x: 1, y: 1, w: 4, h: 4, mat: "crate", shade: FLAT },
+  { op: "rect", x: 3, y: 3, w: 4, h: 4, mat: "stone", shade: FLAT },
+  { op: "put", points: [[-1, 0], [8, 8], [0, -3]], mat: "leaf", step: 2 },
+]);
+const COVERED = recipe("covered", 8, 8, [
+  { op: "rect", x: 2, y: 2, w: 2, h: 2, mat: "crate", shade: FLAT },
+  { op: "rect", x: 1, y: 1, w: 5, h: 5, mat: "stone", shade: FLAT },
+  { op: "put", points: [[7, 0]], mat: "leaf", step: 1, when: { param: "on", eq: true } },
+], { params: { on: { type: "bool", default: false } } });
+function inspect(doc: unknown, params?: Record<string, string | number | boolean>, seed?: number, tile = 32): { baked: { w: number; h: number; rgba: Uint8Array }; attribution: OpAttribution } {
+  const r = bakeRecipeInspect(doc, params, seed, tile);
+  assert.ok(r.ok, r.ok ? "" : r.reason);
+  return { baked: r.baked, attribution: r.attribution };
+}
+const alphaAt = (rgba: Uint8Array, i: number): number => rgba[i * RGBA_STRIDE + ALPHA_OFFSET] ?? ALPHA_CLEAR;
+test("A1-1a golden parity: bakeRecipeInspect returns byte-identical pixels to bakeRecipe for v1 recipes", () => {
+  const cases: readonly (readonly [ArtRecipe, number])[] = [[MOSS, 32], [MOSS, 48], [CRATE_ONLY, 32], [CRATE_ONLY, 48], [SHAPES, 32], [OVERLAP, 32], [COVERED, 32]];
+  for (const [doc, tile] of cases) {
+    const plain = bakeRecipe(doc, undefined, 11, tile), seen = bakeRecipeInspect(doc, undefined, 11, tile);
+    assert.ok(plain.ok && seen.ok);
+    assert.equal(seen.baked.w, plain.baked.w);
+    assert.equal(seen.baked.h, plain.baked.h);
+    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
+    assert.equal(sha(seen.baked.rgba), sha(plain.baked.rgba));
+    assert.deepEqual(seen.baked.foot, plain.baked.foot);
+  }
+  assert.equal(sha(inspect(MOSS, undefined, 11).baked.rgba), MOSS_SHA);
+  const bad = bakeRecipeInspect({ kind: "art-recipe" }, undefined, undefined, 32), badPlain = bakeRecipe({ kind: "art-recipe" }, undefined, undefined, 32);
+  assert.deepEqual(bad, badPlain);
+  assert.deepEqual(bakeRecipeInspect(MOSS, undefined, undefined, 0), bakeRecipe(MOSS, undefined, undefined, 0));
+});
+test("A1-1a per-pixel attribution: later ops win overlaps, earlier ops keep the rest, unpainted and out-of-bounds are null", () => {
+  const { attribution: a } = inspect(OVERLAP);
+  assert.equal(a.opIndex instanceof Int16Array, true);
+  assert.equal(a.opIndex.length, a.w * a.h);
+  assert.equal(opAt(a, 1, 1)?.index, 0);
+  assert.equal(opAt(a, 2, 2)?.index, 0);
+  assert.equal(opAt(a, 3, 3)?.index, 1);
+  assert.equal(opAt(a, 4, 4)?.index, 1);
+  assert.equal(opAt(a, 6, 6)?.index, 1);
+  assert.equal(opAt(a, 1, 1)?.op, "rect");
+  assert.equal(opAt(a, 3, 3)?.mat, "stone");
+  assert.equal(opAt(a, 0, 0), null);
+  for (const [x, y] of [[-1, 0], [0, -1], [a.w, 0], [0, a.h], [1.5, 1], [Number.NaN, 2]] as const) {
+    assert.equal(opAt(a, x, y), null);
+  }
+  assert.equal(a.ops.length, 3);
+  assert.equal(a.ops[2]?.paintedPixels, 0);
+  assert.deepEqual(a.ops.map((o) => [o.id, o.index, o.role]), [[0, 0, "none"], [1, 1, "none"], [2, 2, "none"]]);
+  assert.equal(a.ops[0]?.paintedPixels, 16);
+  assert.equal(a.ops[0]?.visiblePixels, 12);
+  assert.equal(a.ops[1]?.paintedPixels, 16);
+  assert.equal(a.ops[1]?.visiblePixels, 16);
+  assert.deepEqual(a.ops[1]?.bbox, { minX: 3, minY: 3, maxX: 6, maxY: 6 });
+  const moss = inspect(MOSS).attribution;
+  assert.deepEqual(moss.ops.map((o) => o.op), ["base", "place", "put", "put"]);
+  assert.equal(moss.ops[0]?.mat, null);
+  assert.ok(moss.ops[0] !== undefined && moss.ops[0].visiblePixels > 0);
+});
+test("A1-1a occlusion and clear: fully covered ops are reported, transparent pixels carry NO_OP", () => {
+  const { baked, attribution: a } = inspect(COVERED);
+  const covered = a.ops[0];
+  assert.ok(covered !== undefined);
+  assert.equal(covered.paintedPixels, 4);
+  assert.equal(covered.visiblePixels, 0);
+  assert.equal(covered.bbox, null);
+  assert.deepEqual(occludedOps(a).map((o) => o.index), [0]);
+  assert.equal(a.ops[2]?.paintedPixels, 0);
+  assert.equal(occludedOps(a).some((o) => o.index === 2), false);
+  assert.equal(opSummary(a), a.ops);
+  let clear = 0, outline = 0;
+  for (let i = 0; i < a.opIndex.length; i++) {
+    const owner = a.opIndex[i] ?? NO_OP;
+    if (alphaAt(baked.rgba, i) === ALPHA_CLEAR) {
+      clear += 1;
+      assert.equal(owner, NO_OP);
+    } else if (owner === NO_OP) outline += 1;
+    else assert.ok(owner >= 0 && owner < a.ops.length);
+  }
+  assert.ok(clear > 0);
+  assert.ok(outline > 0);
+  assert.equal(opAt(a, 0, 0), null);
+});
+test("A1-1a determinism and bounds: repeated inspect bakes agree and every owned pixel is visible", () => {
+  for (const doc of [MOSS, CRATE_ONLY, SHAPES, OVERLAP, COVERED]) {
+    const one = inspect(doc, undefined, 5), two = inspect(doc, undefined, 5);
+    assert.deepEqual(one.attribution.opIndex, two.attribution.opIndex);
+    assert.deepEqual(opSummary(one.attribution), opSummary(two.attribution));
+    assert.deepEqual(occludedOps(one.attribution), occludedOps(two.attribution));
+    const a = one.attribution;
+    let owned = 0;
+    for (let y = 0; y < a.h; y++) {
+      for (let x = 0; x < a.w; x++) {
+        const i = y * a.w + x, owner = a.opIndex[i] ?? NO_OP, meta = opAt(a, x, y);
+        if (owner === NO_OP) {
+          assert.equal(meta, null);
+          continue;
+        }
+        owned += 1;
+        assert.equal(meta?.index, owner);
+        assert.ok(alphaAt(one.baked.rgba, i) > ALPHA_CLEAR);
+      }
+    }
+    assert.equal(a.ops.reduce((sum, o) => sum + o.visiblePixels, 0), owned);
+    for (const o of a.ops) {
+      assert.ok(o.visiblePixels <= o.paintedPixels);
+      assert.equal(o.bbox === null, o.visiblePixels === 0);
+    }
+  }
+  const big = inspect(recipe("big", 256, 256, [{ op: "rect", x: 0, y: 0, w: 256, h: 256, mat: "stone", shade: FLAT }])).attribution;
+  assert.equal(big.opIndex.byteLength <= 128 * 1024, true);
+});
```
