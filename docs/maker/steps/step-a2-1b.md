# Step A2-1b r1: Smooth Booleans and Standalone Carve

- **Step id:** `step-a2-1b` (Phase 1c.2 Wave 2 Step `A2-1b r1`, smooth booleans `smin` + standalone `carve` op, 2nd of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1b-r1-chatA`
- **Hand-back:** `handback/step-a2-1b/r1/HANDBACK.md`
- **Base:** `origin/main` `85858e07f366fa301a77d6eeb686aa90ec25e932` (`FLOOR 1669`), or the docs-only commit that added `docs/maker/steps/step-a2-1b.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1b.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Turn on the polynomial smooth blend for `smin` trees in the v2 `shape` raster, and make the standalone v2 `carve` op erase painted pixels. This follows the EA architecture slice row "A2-1b Smooth booleans + carve" and section 5.1 (combinators, separate `carve` op, group op, coverage, budget), section 8.1 ("SDF: ... `smin` result within `[min(a,b) − k/4, min(a,b)]`; `subtract` removes exactly the carved region; attribution equals the group op index; caps refused with `recipeOverBudget`"), CN-037 sections 4, 5 and 7, and `docs/maker/data/project-format.md` r48 (v2 ops). Bump `tests/FLOOR` from `1669` to `1673`.

### 1. Smooth `smin` in `src/art/sdf.ts` (exported from `src/art/index.ts`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- `sdfSmin(a, b, k)` is the DSK polynomial smooth min: `h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1)`, `smin = b * (1 - h) + a * h - k * h * (1 - h)`.
- Named default `SMIN_DEFAULT_K = 1` (`SDF_LIMITS.sminK`, Law 12). `sdfSmin` uses it when `k` is omitted, and `sdfEval` reads an absent `k` as `SMIN_DEFAULT_K`. The grammar requires `smin` `k > 0`, so every validated tree carries its own `k`; the default only matters for direct calls.
- Guards: when `k <= 0` or `k` is not finite (`NaN`, `Infinity`), `sdfSmin` returns the hard union `Math.min(a, b)`. When the computed result is not finite (extreme `k` such as `1e308`), it also returns `Math.min(a, b)`. For finite inputs the result is always finite, never `NaN`.
- `sdfEval(tree, px, py, hardSmin)`: `smin` folds its items left to right with `sdfSmin` when `hardSmin` is false. `hardSmin = true` still reads `smin` as a plain union, kept only for callers that ask for it. `union` = min, `intersect` = max, `subtract` = `max(a, -b)` are unchanged. `smin` is commutative in its two arguments but not associative, so the left-to-right fold order is the defined order.
- Depth and node caps stay validation-time checks in `src/types/art-recipe-v2-grammar.ts`: `SDF_MAX_DEPTH = 4`, `SDF_MAX_NODES = 16`, refused with `recipeOverBudget` (`sdf depth exceeded 4`, `sdf nodes exceeded 16`) for every combinator.
- `sdfBounds` already expands a tree box by the sum of its `smin` `k` values, so the smooth blend never paints outside the evaluation box. Unchanged.

### 2. Smooth raster and standalone `carve` in `src/art/recipe-v2-ops.ts`

- The `shape` raster now evaluates coverage with `sdfEval(tree, x + 0.5, y + 0.5, false)`, and the default top-left light gradient uses the same smooth field, so an `smin` tree draws and shades its smooth blend. Coverage stays a hard pixel test (`distance <= 0`), no partial alpha.
- `applyV2Op` runs a `carve` op instead of skipping it. Hidden layers, failed `when`, and ops with `at` are still skipped before that, so a `carve` with `at` stays unpainted until `A2-1d` resolves anchors (its mask coordinates are offsets).
- `carve` contract (CN-037 section 5): `{ op: "carve", mask, target? }`. `mask` is `{ kind: "rect", x, y, w, h }` (integer pixels `[x, x + w) x [y, y + h)`, the v1 `rect` coverage), `{ kind: "ellipse", cx, cy, rx, ry }` (the v1 `ellipse` test at pixel centres), or `{ kind: "shape", tree }` (SDF `distance <= 0` at pixel centres, smooth `smin` included). `carve` has no `bounds`, `mat`, `tone`, `shade` or `mirrorX`.
- Erase: every painted pixel inside the mask becomes exactly a never-painted pixel: `mat` = `null`, `step` = `-1`, `sh` = `0`, `nolin` = `false` (the initial grid values in `recipe-bake.ts`). Unpainted pixels and pixels outside the mask are untouched. A later op may paint a carved pixel again, and it then belongs to that later op.
- `target`: when `target` names a layer, only pixels whose current owner op is on that layer are erased. The owner is the op that last painted the pixel. Without `target`, every painted pixel inside the mask is erased.
- Attribution: the sink gets an optional `cleared(i)` call, and `bakeRecipeInspect` sets `opIndex[i]` to `-1` (`NO_OP`) for it. This matters when the carved pixel becomes an outline pixel, because the inspect finish only clears `opIndex` where alpha is 0. Other pixels' `opIndex` values are not changed.
- Evaluation budget: a `shape` mask adds `countSdfLeaves(tree) * boxW * boxH`; a `rect` or `ellipse` mask adds `1 * boxW * boxH`. The box is the mask box rounded outward and counted in full, even outside the canvas. When the bake total passes `SDF_LIMITS.maxEvals` (`2097152`), the bake returns `{ ok: false, code: "recipeOverBudget", reason: "sdf evaluations exceeded 2097152" }`.
- Write budget: each pixel actually erased counts one write toward the shared `RECIPE_MAX_WRITES` budget (`pixel writes exceeded 262144`). Pixels that are already unpainted, or kept by `target`, cost no write.
- The input document is never changed.

### 3. Layer ownership in `src/art/recipe-bake.ts` and `src/art/recipe-inspect.ts`

- For v2 documents only, `bakeRecipe` keeps an `ownLayer` grid (the layer of the op that last painted each pixel) and the current op's `layer`. Every v1-kind write (`putPx`) and every `shape` write records it, and `carve` reads it for `target`. v1 documents allocate an empty grid and behave exactly as before.
- `AttributionSink` gains optional `cleared?(i: number)`. `recipe-inspect.ts` implements it by writing `NO_OP`.

### 4. Tests and FLOOR (`tests/art/a2-1b-bool-carve.test.ts`, `tests/FLOOR`)

- 4 new tests: (1) `smin` with `k = 6` between two circles of radius 3 fills more pixels than their `union`, lowers the neck distance, stays within `[min - k/4, min]`, `hardSmin = true` equals the union, `k` of `0`, `-2`, `NaN` and `Infinity` fall back to `min`, the default argument and absent `k` use `SMIN_DEFAULT_K = 1`, extreme `k = 1e308` stays finite, a 3-item `smin` equals the left-to-right fold, and `sdfSmin` is commutative; (2) nested `subtract`, `intersect`, `union` and `smin` trees, ring samples for `subtract`, depth 4 and 16 nodes accepted, depth 5 refused with `sdf depth exceeded 4`, 17 nodes refused with `sdf nodes exceeded 16`; (3) `carve` with `rect`, `ellipse` and `shape` masks: the rect and shape carves match the same box drawn with SDF `subtract` pixel for pixel (outline included), carved pixels have `opIndex` `-1`, a later gold box repaints a carved pixel with its own index `2`, `target: "a"` erases only layer `a` pixels, no `target` erases all, `when` false, a hidden layer and `at` leave the plate unchanged, and the input is unchanged; (4) 16 full-canvas two-leaf shapes plus one shape-mask `carve` are refused with `sdf evaluations exceeded 2097152`, 33 full-canvas rect `carve` ops are refused the same way and 32 are accepted, and v1 `moss-crate` tile 32 keeps golden `5c8bbaec...` (tile 48 bakes).
- `tests/art/a2-1a-sdf.test.ts` needed no change: its `smin` check calls `sdfSmin` directly, and no test asserted the plain-union placeholder.
- Update `tests/FLOOR` from `1669` to `1673`.

## Out of scope / do not touch

- Defer cleanly to `A2-1c` (recipe-driven v2 `finish`: sel-out, AO, dither, textures), `A2-1d` (`bodyBase`, sockets, `at` anchors), and `A2-1e` (`mirrorX`, `shadow: "auto"`).
- `src/art/recipe-validate.ts`, `src/art/sprite.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts` and `src/art/palette.json` stay unchanged. Validation already checks `smin` `k`, carve masks, `target` layers and the depth/node caps, and stays in parity with `readRecipeDoc` (`tests/recipe-parity.test.ts`).
- Zero schema bumps; `art-recipe` v1 goldens unchanged.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins: `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

- `SMIN_DEFAULT_K = 1`: no spec or data contract names a number for it, and the grammar requires `k > 0` on every `smin`, so the default is only a fallback for direct calls with an absent `k`. `1` matches the recipe-level default `k = 1`.
- `hardSmin` stays in the `sdfEval` signature so existing callers and the `A2-1a` tests keep compiling; the raster and the light gradient pass `false`.
- `carve` `target` is read as "erase only pixels currently owned by an op on that layer". CN-037 says only "optional `target` layer". This needs the owner layer per pixel, hence the small `ownLayer` grid in v2 bakes. All gauntlet `carve` ops carry `at`, so they stay skipped until `A2-1d`.
- `recipe-inspect.ts` is touched only to add `cleared`, because a carved pixel that turns into an outline pixel keeps alpha 255, and the finish pass would otherwise leave the old op index.
- Rect and ellipse masks count one evaluation per mask-box pixel, so large carve masks still count toward `SDF_MAX_EVALS`.
- Interim handling carried from `A2-1a`: ops with `at` are not painted, `mirrorX` paints only the op's own pixels, `finish`, `tile` and `vary` are ignored, `shadow: "auto"` returns no shadow. Gauntlet v2 fixtures bake but stay incomplete until `A2-1c`-`A2-1e` land, so interim bakes are not gauntlet goldens or visual sign-off.
- The two sink type lines now separate members with commas, because adding `; cleared?` to the old semicolon list tripped the Rule 8 paired-line check.
- `step-size` is `183` counted lines (`+165 -18`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/sdf.ts` | update | 146 | `ebdccebb4a9b1b30643f05f9b1b32bb1fe909ad2` |
| `src/art/recipe-v2-ops.ts` | update | 163 | `d348a66112d5227ac3f6437c7ca105a3da4b9590` |
| `src/art/recipe-bake.ts` | update | 169 | `29f556407484d520f0b108f92dc9091f251e944b` |
| `src/art/recipe-inspect.ts` | update | 80 | `c1e0c89628f37b6c585b11b3fa4d54957de973fe` |
| `src/art/index.ts` | update | 17 | `97883788f08ca89873e9ff361966b9e4e2cfb506` |
| `tests/art/a2-1b-bool-carve.test.ts` | new | 92 | `316a966dfd2aefc5d63a03f661dbaa0089f06b8f` |
| `tests/FLOOR` | update | 1 | `e889d753021e246210069767100fe04589f4e975` |

**Done means:**
- `bash scripts/step-size.sh 85858e07f366fa301a77d6eeb686aa90ec25e932` <= `350` target, hard cap `400` (trial `183` changed lines, `+165 -18`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1673 pass / 0 fail`, `FLOOR 1673`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1a-sdf.test.ts tests/recipe-parity.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 7/7 permanent pins unchanged (`tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`); `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` show no diff.
- Branch `step/a2-1b-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `0f6bc302` on `85858e07`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 4551410..9788378 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -13,5 +13,5 @@ export { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bayer4At,
 export { REF_PALETTE_DEFAULTS, deltaE76, downscaleRef, extractRefPalette, guideMask, labToRgb, medianCutLab, rgbToLab, sha256Hex, type Downscaled, type Lab, type PaletteExtract, type RefPixels, type RefRamp, type RefUnderlay } from "./ref-palette.ts";
 export { DEBUG_PANEL_DEFAULTS, canonicalJson, debugPanels, mulberry32, opColour, panelLintOverlay, panelOnionFoot, panelOpId, panelSilhouette, panelStageZoom, panelValueCheck, pickVariant, recipeCanonicalHash, rollVariants, variantSeed, type DebugPanel, type MarkPixel, type OnionFrames, type OpIdMap, type PanelId, type PanelPixels, type RollResult, type VariantCandidate, type VariantPick } from "./debug-panels.ts";
 export { SEL_OUT_DEFAULTS, applyContactAo, applyFinishSelOutAo, applySelOut, type AoOptions, type FinishOptions, type SelOutGrid, type SelOutOptions, type SelOutResult, type SelOutRoles } from "./sel-out.ts";
-export { SDF_LIMITS, countSdfLeaves, countSdfNodes, sdfBounds, sdfCapsule, sdfCos, sdfEval, sdfPoly, sdfSin, sdfSmin, type SdfBox } from "./sdf.ts";
+export { SDF_LIMITS, SMIN_DEFAULT_K, countSdfLeaves, countSdfNodes, sdfBounds, sdfCapsule, sdfCos, sdfEval, sdfPoly, sdfSin, sdfSmin, type SdfBox } from "./sdf.ts";
 export { V2_DEFAULTS, applyV2Op, resolveV2Mats, v2Material, type V2Sink, type V2State, type V2Target } from "./recipe-v2-ops.ts";
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index d480f02..29f5564 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -10,7 +10,7 @@ export type BakedRecipe = { readonly w: number; readonly h: number; readonly rgb
 export type BakeResult = { readonly ok: true; readonly baked: BakedRecipe } | RecipeFail;
 export const RECIPE_BASE_TILE_32: Tile = 32, RECIPE_BASE_TILE_48: Tile = 48;
 /** Optional inspect-only attribution sink (A1-1a): the rasteriser reports the canvas size once, then each op index and every in-canvas pixel write. Absent on the runtime path, so bakeRecipe allocates nothing extra. */
-export type AttributionSink = { start(w: number, h: number): void; beginOp(index: number): void; wrote(i: number): void };
+export type AttributionSink = { start(w: number, h: number): void; beginOp(index: number): void, wrote(i: number): void, cleared?(i: number): void };
 const NO_SINK: AttributionSink | undefined = undefined;
 const NO_PARAMS: Readonly<Record<string, ArtRecipeParam>> = {}, NO_SHADOW: readonly Shadow[] = [], ZERO_STEP = 0;
 function paramOk(s: ArtRecipeParam, v: unknown): boolean {
@@ -61,8 +61,8 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     sink.start(w, h);
   }
   let writes = 0, foot: readonly [number, number] = recipe.foot === undefined ? [Math.floor(w / 2), h - 1] : recipe.foot;
-  let k = recipe.k === undefined ? RECIPE_DEFAULT_K : recipe.k, shadow: readonly Shadow[] = recipe.shadow === undefined || v2ShadowAuto(recipe.shadow) ? NO_SHADOW : recipe.shadow;
-  const v2 = (recipe.formatVersion as number) === 2, v2doc = recipe as unknown as Record<string, unknown>, v2s: V2State = { writes: 0, evals: 0 };
+  let curLayer: string | null = null, k = recipe.k === undefined ? RECIPE_DEFAULT_K : recipe.k, shadow: readonly Shadow[] = recipe.shadow === undefined || v2ShadowAuto(recipe.shadow) ? NO_SHADOW : recipe.shadow;
+  const v2 = (recipe.formatVersion as number) === 2, ownLayer: (string | null)[] = v2 ? Array.from({ length: n }, () => null) : [], v2doc = recipe as unknown as Record<string, unknown>, v2s: V2State = { writes: 0, evals: 0 };
   const putPx = (x: number, y: number, m: string, st: number, s: number): boolean => {
     if (x < 0 || y < 0 || x >= w || y >= h) return true;
     writes += 1;
@@ -72,6 +72,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     step[i] = st;
     sh[i] = s;
     nolin[i] = false;
+    ownLayer[i] = curLayer;
     if (sink !== undefined) {
       sink.wrote(i);
     }
@@ -81,7 +82,8 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     let op = rawOp;
     if (v2) {
       v2s.writes = writes;
-      const r = applyV2Op(rawOp, v2doc, { w, h, mat, step, sh, nolin, sink }, v2s, resolved, shadeCell, seed);
+      curLayer = typeof (rawOp as unknown as Record<string, unknown>)["layer"] === "string" ? ((rawOp as unknown as Record<string, unknown>)["layer"] as string) : null;
+      const r = applyV2Op(rawOp, v2doc, { w, h, mat, step, sh, nolin, sink, ownLayer, layer: curLayer }, v2s, resolved, shadeCell, seed);
       if (r === "skip") return true;
       if (r !== "v1") {
         writes = v2s.writes;
diff --git a/src/art/recipe-inspect.ts b/src/art/recipe-inspect.ts
index 1ee4de6..c1e0c89 100644
--- a/src/art/recipe-inspect.ts
+++ b/src/art/recipe-inspect.ts
@@ -34,6 +34,10 @@ function createSink(ops: readonly ArtRecipeOp[]): { readonly sink: AttributionSi
       opIndex[i] = cur;
       at(tally, cur).painted += 1;
     },
+    cleared(i): void {
+      if (i < 0 || i >= opIndex.length) return;
+      opIndex[i] = NO_OP;
+    },
   };
   const finish = (rgba: Uint8Array): OpAttribution => {
     for (let i = 0; i < opIndex.length; i++) {
diff --git a/src/art/recipe-v2-ops.ts b/src/art/recipe-v2-ops.ts
index 0e000f4..d348a66 100644
--- a/src/art/recipe-v2-ops.ts
+++ b/src/art/recipe-v2-ops.ts
@@ -3,10 +3,10 @@ import { ramp } from "./palette.ts";
 import { countSdfLeaves, sdfBounds, sdfEval, SDF_LIMITS, type SdfBox } from "./sdf.ts";
 import { RECIPE_MAX_WRITES, type ArtRecipeShade, type RecipeFail } from "./recipe-validate.ts";
 /** The optional A1-1a attribution sink (same shape as the recipe-bake AttributionSink), typed here to avoid an import cycle. */
-export type V2Sink = { start(w: number, h: number): void; beginOp(index: number): void; wrote(i: number): void };
+export type V2Sink = { start(w: number, h: number): void; beginOp(index: number): void, wrote(i: number): void, cleared?(i: number): void };
 export type Obj = Record<string, unknown>;
 /** Grids the v2 rasteriser writes, shared with the v1 bake loop. */
-export type V2Target = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[]; readonly sink: V2Sink | undefined };
+export type V2Target = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[]; readonly sink: V2Sink | undefined; readonly ownLayer: (string | null)[]; readonly layer: string | null };
 export type V2State = { writes: number; evals: number };
 export const V2_DEFAULTS = { tone: "mid", light: "topLeft", gradStep: 0.5, flatShade: 0.5, autoStep: -1 } as const;
 const TONE_T: Readonly<Record<string, number>> = { dark: 0, shadow: 0.25, mid: 0.5, light: 0.75, rim: 1 };
@@ -35,7 +35,7 @@ function evalBox(op: Obj): readonly [number, number, number, number] {
 }
 function litStep(tree: unknown, px: number, py: number, n: number): number {
   const g = V2_DEFAULTS.gradStep;
-  const gx = sdfEval(tree, px + g, py, true) - sdfEval(tree, px - g, py, true), gy = sdfEval(tree, px, py + g, true) - sdfEval(tree, px, py - g, true);
+  const gx = sdfEval(tree, px + g, py, false) - sdfEval(tree, px - g, py, false), gy = sdfEval(tree, px, py + g, false) - sdfEval(tree, px, py - g, false);
   const nz = Math.sqrt(Math.max(ZERO, ONE - gx * gx - gy * gy)), len = Math.sqrt(gx * gx + gy * gy + nz * nz);
   const t = len > ZERO ? V2_DEFAULTS.flatShade + V2_DEFAULTS.flatShade * (gx * at(LIGHT, ZERO) + gy * at(LIGHT, ONE) + nz * at(LIGHT, TWO)) / len : V2_DEFAULTS.flatShade;
   return band(t, n);
@@ -61,7 +61,7 @@ function rasterShape(op: Obj, doc: Obj, tg: V2Target, st: V2State, shadeAt: Shad
   for (let y = y0; y < y1; y++) {
     for (let x = x0; x < x1; x++) {
       const px = x + SDF_LIMITS.centre, py = y + SDF_LIMITS.centre;
-      if (sdfEval(tree, px, py, true) > ZERO) continue;
+      if (sdfEval(tree, px, py, false) > ZERO) continue;
       st.writes += ONE;
       if (st.writes > RECIPE_MAX_WRITES) return OVER_WRITES;
       const i = y * tg.w + x, [pst, psh] = paintOf(op, mat, tree, px, py, [bx, by, bw, bh], shadeAt, seed);
@@ -69,6 +69,7 @@ function rasterShape(op: Obj, doc: Obj, tg: V2Target, st: V2State, shadeAt: Shad
       tg.step[i] = pst;
       tg.sh[i] = psh;
       tg.nolin[i] = false;
+      tg.ownLayer[i] = tg.layer;
       if (tg.sink !== undefined) {
         tg.sink.wrote(i);
       }
@@ -76,13 +77,58 @@ function rasterShape(op: Obj, doc: Obj, tg: V2Target, st: V2State, shadeAt: Shad
   }
   return null;
 }
+type Box = readonly [number, number, number, number];
+/** Carve mask box [x, y, w, h]: rect is its own box, ellipse is its extent rounded outward, shape uses the tree box. Counted in full, even outside the canvas. */
+function maskBox(m: Obj): Box {
+  if (m["kind"] === "rect") return [num(m["x"]), num(m["y"]), num(m["w"]), num(m["h"])];
+  if (m["kind"] === "ellipse") {
+    const cx = num(m["cx"]), cy = num(m["cy"]), rx = num(m["rx"]), ry = num(m["ry"]), x0 = Math.floor(cx - rx), y0 = Math.floor(cy - ry);
+    return [x0, y0, Math.ceil(cx + rx) - x0 + ONE, Math.ceil(cy + ry) - y0 + ONE];
+  }
+  const t: SdfBox = sdfBounds(m["tree"]), x0 = Math.floor(t[ZERO]), y0 = Math.floor(t[ONE]);
+  return [x0, y0, Math.ceil(t[TWO]) - x0, Math.ceil(t[3]) - y0];
+}
+const num = (v: unknown): number => v as number;
+/** Hard mask test at the pixel centre (px, py): rect covers [x, x + w) x [y, y + h), ellipse the v1 ellipse test, shape distance <= 0. */
+function maskHit(m: Obj, px: number, py: number): boolean {
+  if (m["kind"] === "rect") return px >= num(m["x"]) && px < num(m["x"]) + num(m["w"]) && py >= num(m["y"]) && py < num(m["y"]) + num(m["h"]);
+  if (m["kind"] === "ellipse") {
+    const nx = (px - num(m["cx"])) / num(m["rx"]), ny = (py - num(m["cy"])) / num(m["ry"]);
+    return nx * nx + ny * ny <= ONE;
+  }
+  return sdfEval(m["tree"], px, py, false) <= ZERO;
+}
+/** Standalone carve (A2-1b): every painted pixel inside the mask becomes exactly a never-painted pixel (mat null, step -1, sh 0, nolin false) and the sink resets its opIndex to -1. With target, only pixels whose current owner op is on that layer are erased. */
+function rasterCarve(op: Obj, tg: V2Target, st: V2State): RecipeFail | null {
+  const m = op["mask"] as Obj, [bx, by, bw, bh] = maskBox(m), target = typeof op["target"] === "string" ? op["target"] : null;
+  st.evals += (m["kind"] === "shape" ? countSdfLeaves(m["tree"]) : ONE) * bw * bh;
+  if (st.evals > SDF_LIMITS.maxEvals) return OVER_EVALS;
+  const y0 = Math.max(by, ZERO), y1 = Math.min(by + bh, tg.h), x0 = Math.max(bx, ZERO), x1 = Math.min(bx + bw, tg.w);
+  for (let y = y0; y < y1; y++) {
+    for (let x = x0; x < x1; x++) {
+      const i = y * tg.w + x;
+      if (tg.mat[i] === null || tg.mat[i] === undefined || (target !== null && tg.ownLayer[i] !== target) || !maskHit(m, x + SDF_LIMITS.centre, y + SDF_LIMITS.centre)) continue;
+      st.writes += ONE;
+      if (st.writes > RECIPE_MAX_WRITES) return OVER_WRITES;
+      tg.mat[i] = null;
+      tg.step[i] = -ONE;
+      tg.sh[i] = ZERO;
+      tg.nolin[i] = false;
+      tg.ownLayer[i] = null;
+      if (tg.sink !== undefined && tg.sink.cleared !== undefined) {
+        tg.sink.cleared(i);
+      }
+    }
+  }
+  return null;
+}
 /** Runs one v2 op. Returns "v1" when the op is a v1 op kind that the v1 loop should rasterise (with its material resolved). */
 export function applyV2Op(raw: unknown, doc: Obj, tg: V2Target, st: V2State, resolved: Readonly<Record<string, string | number | boolean>>, shadeAt: ShadeFn, seed: number): RecipeFail | null | "v1" | "skip" {
   if (!isObj(raw)) return "skip";
   if (typeof raw["layer"] === "string" && hiddenLayers(doc).has(raw["layer"])) return "skip";
   if (!whenPasses(raw["when"], resolved)) return "skip";
   if (raw["at"] !== undefined) return "skip";
-  if (raw["op"] === "carve") return "skip";
+  if (raw["op"] === "carve") return isObj(raw["mask"]) ? rasterCarve(raw, tg, st) : "skip";
   if (raw["op"] === "shape") return rasterShape(raw, doc, tg, st, shadeAt, seed);
   return "v1";
 }
diff --git a/src/art/sdf.ts b/src/art/sdf.ts
index 50be7eb..ebdcceb 100644
--- a/src/art/sdf.ts
+++ b/src/art/sdf.ts
@@ -2,7 +2,7 @@ type Obj = Record<string, unknown>;
 type Pt = readonly [number, number];
 export type SdfBox = readonly [number, number, number, number];
 /** Named caps and defaults (Law 12, Law 13) for the v2 SDF engine (A2-1a, EA architecture section 5.1, DSK data contract sections 1.4 and 1.8). */
-export const SDF_LIMITS = { maxDepth: 4, maxNodes: 16, maxEvals: 2097152, peak: 0.5, overhang: 0, fullTurn: 360, halfTurn: 180, quarterTurn: 90, centre: 0.5 } as const;
+export const SDF_LIMITS = { maxDepth: 4, maxNodes: 16, maxEvals: 2097152, peak: 0.5, overhang: 0, fullTurn: 360, halfTurn: 180, quarterTurn: 90, centre: 0.5, sminK: 1 } as const;
 const L = SDF_LIMITS, ZERO = 0, ONE = 1, TWO = 2, ORIGIN: Pt = [ZERO, ZERO];
 const num = (v: unknown): number => v as number;
 const pair = (v: unknown): Pt => (Array.isArray(v) ? [num(v[ZERO]), num(v[ONE])] : ORIGIN);
@@ -61,10 +61,13 @@ export function sdfArc(px: number, py: number, c: Pt, r: number, t: number, a0:
   if (within || sweep >= L.fullTurn) return Math.abs(hypot(dx, dy) - r) - half;
   return Math.min(hypot(dx - r * sx, dy - r * sy), hypot(dx - r * ex, dy - r * ey)) - half;
 }
-/** Polynomial smooth minimum (DSK section 1.8). A2-1b owns its use in trees; exported so the math lives in one place. */
-export function sdfSmin(a: number, b: number, k: number): number {
-  const t = Math.min(Math.max(L.centre + (L.centre * (b - a)) / k, ZERO), ONE);
-  return b * (ONE - t) + a * t - k * t * (ONE - t);
+/** Named default blend radius for a smooth min whose k is absent (Law 12). The grammar requires k > 0, so validated trees always carry k. */
+export const SMIN_DEFAULT_K = SDF_LIMITS.sminK;
+/** Polynomial smooth minimum (DSK section 1.8). k absent uses SMIN_DEFAULT_K; k <= 0 or a non-finite k falls back to the hard union min(a, b); a non-finite result also falls back, so the output is always finite for finite inputs. */
+export function sdfSmin(a: number, b: number, k: number = SMIN_DEFAULT_K): number {
+  if (!(k > ZERO) || !Number.isFinite(k)) return Math.min(a, b);
+  const t = Math.min(Math.max(L.centre + (L.centre * (b - a)) / k, ZERO), ONE), s = b * (ONE - t) + a * t - k * t * (ONE - t);
+  return Number.isFinite(s) ? s : Math.min(a, b);
 }
 const LEAVES = new Set(["circle", "box", "roundBox", "capsule", "poly", "triangle", "arc", "roofGable"]);
 function leaf(t: Obj, px: number, py: number): number {
@@ -85,7 +88,7 @@ function leaf(t: Obj, px: number, py: number): number {
   }
   return sdfPoly(px, py, k === "poly" ? (t["points"] as unknown[]).map(pair) : [pair(t["a"]), pair(t["b"]), pair(t["c"])]);
 }
-/** Signed distance of a validated v2 SDF tree at (px, py). hardSmin (A2-1a interim) reads smin as a plain union until A2-1b. */
+/** Signed distance of a validated v2 SDF tree at (px, py). smin is the polynomial smooth min (A2-1b), and hardSmin = true reads smin as a plain union. Combinators fold their items left to right. */
 export function sdfEval(tree: unknown, px: number, py: number, hardSmin: boolean): number {
   const t = tree as Obj, k = t["kind"];
   if (typeof k === "string" && LEAVES.has(k)) return leaf(t, px, py);
@@ -94,7 +97,7 @@ export function sdfEval(tree: unknown, px: number, py: number, hardSmin: boolean
   let d = sdfEval(items[ZERO], px, py, hardSmin);
   for (let i = ONE; i < items.length; i++) {
     const e = sdfEval(items[i], px, py, hardSmin);
-    d = k === "intersect" ? Math.max(d, e) : k === "smin" && !hardSmin ? sdfSmin(d, e, num(t["k"])) : Math.min(d, e);
+    d = k === "intersect" ? Math.max(d, e) : k === "smin" && !hardSmin ? sdfSmin(d, e, opt(t["k"], SMIN_DEFAULT_K)) : Math.min(d, e);
   }
   return d;
 }
diff --git a/tests/FLOOR b/tests/FLOOR
index 7fb595a..e889d75 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1669
+1673
diff --git a/tests/art/a2-1b-bool-carve.test.ts b/tests/art/a2-1b-bool-carve.test.ts
new file mode 100644
index 0000000..316a966
--- /dev/null
+++ b/tests/art/a2-1b-bool-carve.test.ts
@@ -0,0 +1,92 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { SDF_LIMITS, SMIN_DEFAULT_K, bakeRecipe, bakeRecipeInspect, countSdfNodes, sdfEval, sdfSmin, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", ZERO = 0, SIDE = 16;
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+const v2 = (ops: readonly unknown[], extra: Record<string, unknown> = {}, size = SIDE): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "bool-test", version: 1, name: "Bool Test", size: { w: size, h: size }, ops, ...extra });
+const shape = (tree: unknown, extra: Record<string, unknown> = {}): Record<string, unknown> => ({ op: "shape", mat: "steel", tree, light: "none", tone: "mid", ...extra });
+const circle = (x: number, y: number, r: number): Record<string, unknown> => ({ kind: "circle", c: [x, y], r });
+const rgbaOf = (doc: unknown): Uint8Array => {
+  const b = bakeRecipe(doc, undefined, 0, 32);
+  assert.equal(b.ok, true, JSON.stringify(b));
+  return b.ok ? b.baked.rgba : new Uint8Array(0);
+};
+const owners = (doc: unknown): string => {
+  const b = bakeRecipeInspect(doc, undefined, 0, 32);
+  assert.equal(b.ok, true, JSON.stringify(b));
+  return b.ok ? [...b.attribution.opIndex].map((o) => (o >= ZERO ? String(o) : ".")).join("") : "";
+};
+const filled = (doc: unknown): number => rgbaOf(doc).filter((_, i) => i % 4 === 3 && rgbaOf(doc)[i] !== ZERO).length;
+test("A2-1b smin: fillet between circles, range, default k, hard fallback for k <= 0, finite extremes, left-to-right fold", () => {
+  const a = circle(6, 8, 3), b = circle(10, 8, 3), union = { kind: "union", items: [a, b] }, smooth = { kind: "smin", k: 6, items: [a, b] };
+  assert.equal(filled(v2([shape(smooth)])) > filled(v2([shape(union)])), true);
+  assert.equal(sdfEval(smooth, 8, 4.5, false) < sdfEval(union, 8, 4.5, false), true);
+  for (const [x, y] of [[8, 4.5], [8, 8.5], [3.5, 2.5], [12.5, 12.5]] as const) {
+    const s = sdfEval(smooth, x, y, false), m = sdfEval(union, x, y, false);
+    assert.equal(s >= m - 6 / 4 - 1e-12 && s <= m + 1e-12, true);
+    assert.equal(sdfEval({ kind: "smin", k: 6, items: [a, b] }, x, y, true), m);
+  }
+  assert.deepEqual([sdfSmin(0.2, 0.4, 0), sdfSmin(0.2, 0.4, -2), sdfSmin(0.2, 0.4, NaN), sdfSmin(0.2, 0.4, Infinity)], [0.2, 0.2, 0.2, 0.2]);
+  assert.deepEqual([sdfSmin(0.2, 0.4), sdfSmin(0.2, 0.4, SMIN_DEFAULT_K), SMIN_DEFAULT_K, Number.isFinite(sdfSmin(0.2, 0.4, 1e308)), Number.isFinite(sdfSmin(-1e308, 1e308, 1e308))], [sdfSmin(0.2, 0.4, 1), sdfSmin(0.2, 0.4, 1), 1, true, true]);
+  assert.equal(sdfEval({ kind: "smin", items: [a, b] }, 8, 4.5, false), sdfEval({ kind: "smin", k: SMIN_DEFAULT_K, items: [a, b] }, 8, 4.5, false));
+  const c = circle(8, 12, 3), k = 2;
+  assert.equal(sdfEval({ kind: "smin", k, items: [a, b, c] }, 7.5, 9.5, false), sdfSmin(sdfSmin(sdfEval(a, 7.5, 9.5, false), sdfEval(b, 7.5, 9.5, false), k), sdfEval(c, 7.5, 9.5, false), k));
+  assert.equal(sdfSmin(0.3, -0.1, k), sdfSmin(-0.1, 0.3, k));
+});
+test("A2-1b combinator trees: subtract, intersect, union and smin nest to depth 4 and 16 nodes; deeper or larger trees are refused", () => {
+  const ring = { kind: "subtract", a: circle(8, 8, 6), b: circle(8, 8, 3) };
+  const tree = { kind: "smin", k: 1, items: [{ kind: "union", items: [ring, { kind: "intersect", items: [circle(8, 8, 5), circle(10, 8, 5)] }] }, circle(2, 2, 1)] };
+  assert.equal(countSdfNodes(tree), 9);
+  assert.deepEqual([sdfEval(ring, 8.5, 8.5, false) > ZERO, sdfEval(ring, 12.5, 8.5, false) <= ZERO, sdfEval(ring, 15.5, 8.5, false) > ZERO], [true, true, true]);
+  assert.equal(owners(v2([shape(tree)])).includes("0"), true);
+  const d4 = { kind: "union", items: [{ kind: "union", items: [{ kind: "union", items: [circle(8, 8, 3), circle(6, 8, 2)] }, circle(10, 8, 2)] }, circle(8, 5, 2)] };
+  const d5 = { kind: "union", items: [d4, circle(8, 11, 1)] };
+  const n16 = { kind: "union", items: Array.from({ length: 5 }, (_, i) => ({ kind: "union", items: [circle(3 + i * 2, 8, 1.5), circle(3 + i * 2, 6, 1)] })) };
+  const n17 = { kind: "union", items: [...(n16.items as unknown[]), circle(8, 12, 1)] };
+  const code = (t: unknown): unknown => {
+    const r = validateArtRecipe(v2([shape(t)]));
+    return r.ok ? "ok" : [r.code, r.reason];
+  };
+  assert.deepEqual([countSdfNodes(d4), countSdfNodes(n16), code(d4), code(n16)], [7, 16, "ok", "ok"]);
+  assert.deepEqual([code(d5), code(n17)], [["recipeOverBudget", "sdf depth exceeded 4"], ["recipeOverBudget", "sdf nodes exceeded 16"]]);
+  assert.deepEqual([SDF_LIMITS.maxDepth, SDF_LIMITS.maxNodes], [4, 16]);
+});
+test("A2-1b carve: rect, ellipse and shape masks erase to never-painted pixels, reset opIndex, honour target, when, hidden layers and at", () => {
+  const plate = shape({ kind: "box", c: [8, 8], half: [6, 6] });
+  const hole = { op: "carve", mask: { kind: "rect", x: 6, y: 6, w: 4, h: 4 } };
+  const cut = v2([plate, hole]), before = JSON.stringify(cut);
+  assert.equal(sha(rgbaOf(cut)), sha(rgbaOf(v2([shape({ kind: "subtract", a: { kind: "box", c: [8, 8], half: [6, 6] }, b: { kind: "box", c: [8, 8], half: [2, 2] } })]))));
+  assert.equal(owners(cut).slice(6 * SIDE + 6, 6 * SIDE + 10), "....");
+  assert.equal(owners(cut)[5 * SIDE + 6], "0");
+  assert.equal(JSON.stringify(cut), before);
+  const again = owners(v2([plate, hole, shape({ kind: "box", c: [8, 8], half: [1, 1] }, { mat: "gold" })]));
+  assert.equal(again[8 * SIDE + 8], "2");
+  const ell = v2([plate, { op: "carve", mask: { kind: "ellipse", cx: 8, cy: 8, rx: 3, ry: 2 } }]), tree = v2([plate, { op: "carve", mask: { kind: "shape", tree: circle(8, 8, 3) } }]);
+  assert.equal(owners(ell)[8 * SIDE + 8], ".");
+  assert.equal(owners(ell)[8 * SIDE + 11], "0");
+  assert.equal(sha(rgbaOf(tree)), sha(rgbaOf(v2([shape({ kind: "subtract", a: { kind: "box", c: [8, 8], half: [6, 6] }, b: circle(8, 8, 3) })]))));
+  const layers = { layers: [{ id: "a" }, { id: "b" }, { id: "off", visible: false }] };
+  const la = { op: "rect", x: 2, y: 2, w: 5, h: 12, mat: "steel", shade: { kind: "flat", step: 2 }, layer: "a" }, lb = shape({ kind: "box", c: [11, 8], half: [3, 6] }, { layer: "b" });
+  const targeted = owners(v2([la, lb, { op: "carve", mask: { kind: "rect", x: 0, y: 0, w: 16, h: 16 }, target: "a" }], layers));
+  assert.deepEqual([targeted.includes("0"), targeted.includes("1")], [false, true]);
+  assert.equal(owners(v2([la, lb, { op: "carve", mask: { kind: "rect", x: 0, y: 0, w: 16, h: 16 } }], layers)).includes("1"), false);
+  const params = { cut: { type: "bool", default: false } };
+  assert.equal(owners(v2([plate, { ...hole, when: { param: "cut", eq: true } }], { params })), owners(v2([plate])));
+  assert.equal(owners(v2([plate, { ...hole, layer: "off" }], layers)), owners(v2([plate])));
+  assert.equal(owners(v2([plate, { ...hole, at: "canvas" }])), owners(v2([plate])));
+});
+test("A2-1b budgets and v1 goldens: carve evaluations count toward SDF_MAX_EVALS, and moss-crate stays byte-identical", () => {
+  const full = { op: "carve", mask: { kind: "shape", tree: { kind: "union", items: [circle(128, 128, 4), circle(120, 120, 3)] } } };
+  const many = v2(Array.from({ length: 17 }, () => shape({ kind: "union", items: [circle(128, 128, 4), circle(120, 120, 3)] }, { bounds: [0, 0, 256, 256] })), {}, 256);
+  const over = bakeRecipe({ ...many, ops: [...(many["ops"] as unknown[]).slice(0, 16), full] }, undefined, 0, 32);
+  const wide = v2(Array.from({ length: 33 }, () => ({ op: "carve", mask: { kind: "rect", x: 0, y: 0, w: 256, h: 256 } })), {}, 256);
+  const rectOver = bakeRecipe(wide, undefined, 0, 32), rectOk = bakeRecipe({ ...wide, ops: (wide["ops"] as unknown[]).slice(0, 32) }, undefined, 0, 32);
+  assert.deepEqual([!over.ok && over.reason, !rectOver.ok && rectOver.reason, rectOk.ok], ["sdf evaluations exceeded 2097152", "sdf evaluations exceeded 2097152", true]);
+  for (const tile of [32, 48]) {
+    const b = bakeRecipe(MOSS, undefined, 0, tile);
+    assert.equal(b.ok && (tile === 48 || sha(b.baked.rgba) === MOSS_SHA), true);
+  }
+});
```
