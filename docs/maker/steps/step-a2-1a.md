# Step A2-1a r1: SDF Primitives and v2 Shape Raster

- **Step id:** `step-a2-1a` (Phase 1c.2 Wave 2 Step `A2-1a r1`, SDF primitives + `shape` op raster + attribution + v2 bake entry, first of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1a-r1-chatA`
- **Hand-back:** `handback/step-a2-1a/r1/HANDBACK.md`
- **Base:** `origin/main` `9c479870422ad223644f08c220223057872accac` (`FLOOR 1666`), or the docs-only commit that added `docs/maker/steps/step-a2-1a.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1a.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add the v2 SDF engine and let `bakeRecipe` bake `art-recipe` v2 documents. This follows the EA architecture slice row "A2-1a SDF primitives" and section 5.1, section 8.1 ("SDF: inside/outside samples for each primitive; ... attribution equals the group op index; caps refused with `recipeOverBudget`"), CN-037 sections 4, 5 and 7, and the DSK `art-recipe` v2 data contract sections 1.4, 1.6 and 1.8. `DSK-v2` already made both readers accept v2 through `src/types/art-recipe-v2-grammar.ts`; this slice removes the temporary bake guard that refused v2. Bump `tests/FLOOR` from `1666` to `1669`.

### 1. Pure math module `src/art/sdf.ts` (exported from `src/art/index.ts`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- `SDF_LIMITS` names every cap and default (Law 12, Law 13): `maxDepth = 4` (`SDF_MAX_DEPTH`), `maxNodes = 16` (`SDF_MAX_NODES`), `maxEvals = 2097152` (`SDF_MAX_EVALS`), `peak = 0.5`, `overhang = 0`, `fullTurn = 360`, `halfTurn = 180`, `quarterTurn = 90`, `centre = 0.5`, `eps = 1e-9`.
- Signed distances are negative inside, 0 on the boundary, positive outside, and are evaluated at pixel centres `(x + 0.5, y + 0.5)`. Field names are exactly the grammar's: `circle { c, r }`, `box { c, half }`, `roundBox { c, half, r }`, `capsule { a, b, r, rb? }`, `poly { points }`, `triangle { a, b, c }`, `arc { c, r, thickness, a0, a1 }`, `roofGable { x, y, w, h, overhang?, peak? }`.
- `capsule`: tapered round cone from `a` (radius `r`) to `b` (radius `rb`, absent = `r`). When one end disk fully contains the other, that is when `|r - rb| >= |b - a|` (this includes `a = b`), the capsule is exactly the larger end disk: `hypot(p - a) - r` if `r >= rb`, else `hypot(p - b) - rb`. All other cases keep the round-cone formula.
- `poly`: closed polygon, even-odd inside test, distance to the nearest edge. `triangle` uses the same polygon math on `a`, `b`, `c`.
- `roundBox`: `half` is the half-size of the inner box and the corner radius `r` is added outside it, so the outer half-size is `half + r`.
- `arc`: circular band of radius `r` to the band centre line and `thickness`, from `a0` to `a1` degrees, clockwise from +x with y down, round caps at both ends. The sweep is `(a1 - a0)` modulo 360. Angles use the fixed polynomial `sdfSin`/`sdfCos` (Taylor series to x^9 on [-pi/4, pi/4] with quadrant reduction), and the inside-sweep test uses cross products of those directions, so no `Math.atan2`, `Math.sin` or `Math.cos` is used.
- `roofGable`: gable triangle with eaves from `x - overhang` to `x + w + overhang` at `y + h`, and the ridge at `(x + peak * w, y)`. `overhang` absent = `0`, `peak` absent = `0.5`.
- `sdfEval(tree, px, py, hardSmin)` evaluates a validated tree: `union` = min, `intersect` = max, `subtract` = `max(a, -b)`, `smin` = the polynomial smooth min folded left to right when `hardSmin` is false, and a plain union when `hardSmin` is true.
- `sdfSmin(a, b, k)` is the DSK polynomial smooth min, exported so the math lives in one place.
- `countSdfNodes(tree)` counts leaves and combinators (the grammar's node count). `countSdfLeaves(tree)` counts primitive leaves only.
- `sdfBounds(tree)` returns the conservative box `[minX, minY, maxX, maxY]` of the tree, expanded by the sum of its `smin` `k` values. `subtract` uses the box of `a`; `intersect` uses the overlap of its items.

### 2. v2 raster module `src/art/recipe-v2-ops.ts`

- `applyV2Op(raw, doc, target, state, resolved, shadeCell, seed)` handles one v2 op. It returns `"skip"` for an op on a hidden layer (`layers[].visible === false`), an op whose `when` fails, an op with `at` (anchors, `A2-1d`), and a `carve` op (`A2-1b`). It returns `"v1"` for a v1 op kind, which the v1 loop rasterises. It rasterises `shape`.
- `shape` evaluation box: explicit `bounds` `[x, y, w, h]`, else `sdfBounds(tree)` rounded outward (`floor` on the minimums, `ceil` on the maximums). The box counts in full for evaluations, even outside the canvas, and is clipped to the canvas for writing.
- Evaluation budget: each `shape` op adds `countSdfLeaves(tree) * boxW * boxH` to the bake total. When the total passes `SDF_LIMITS.maxEvals`, the bake returns `{ ok: false, code: "recipeOverBudget", reason: "sdf evaluations exceeded 2097152" }`.
- Coverage: a pixel is written when `sdfEval(tree, x + 0.5, y + 0.5, true) <= 0` (hard test, no partial alpha). Each written in-canvas pixel counts toward the shared `RECIPE_MAX_WRITES` budget (`pixel writes exceeded 262144`), sets `nolin` false, and reports to the optional attribution sink, so `bakeRecipeInspect` stamps the `shape` op's own index.
- Material: `"$slot"` resolves through `materials` to a palette ramp (`v2Material`).
- Shading of a `shape` pixel, in this order: `tone` gives the fixed step `band(t, N)` with `t` = 0, 0.25, 0.5, 0.75, 1 for `dark`, `shadow`, `mid`, `light`, `rim`; else `shade` uses the v1 `shadeCell` with `nx`, `ny` from the evaluation box; else `light: "none"` gives tone `mid`; else the default top-left light uses the SDF gradient: central differences at `+-0.5` px give `(gx, gy)`, `nz = sqrt(max(0, 1 - gx^2 - gy^2))`, `t = 0.5 + 0.5 * dot(normalize(gx, gy, nz), LIGHT)`, stored as the locked step `band(t, N)`.
- `resolveV2Mats(op, doc)` returns a copy of a v1-kind op with `"$slot"` materials resolved in `mat`, `legend` and `keep`, and with `tone` turned into a fixed `step` (`put`) or a flat `shade` step (`rect`, `ellipse`). The input document is never changed (Law 10).
- `V2_DEFAULTS`: `tone = "mid"`, `light = "topLeft"`, `gradStep = 0.5`, `flatShade = 0.5`, `autoStep = -1`.

### 3. v2 bake entry in `src/art/recipe-bake.ts`

- Remove the temporary guard `if (checked.recipe.formatVersion !== 1) return { ok: false, code: "recipeInvalid", reason: "formatVersion must be integer 1" };`.
- For `formatVersion === 2`, each op goes through `applyV2Op` first; v1 documents never enter that path, so v1 pixels are unchanged.
- `shadow: "auto"` returns an empty `shadow` list until `A2-1e` builds the auto contact shadow, so cache, export and play never see a string where a list is expected.
- `src/art/recipe-validate.ts` is unchanged: it already routes v2 to `checkRecipeV2`, stays in parity with `readRecipeDoc`, and keeps strict lowercase material slots.

### 4. Tests and FLOOR (`tests/art/a2-1a-sdf.test.ts`, `tests/recipe-parity.test.ts`, `tests/FLOOR`)

- 3 new tests: (1) v1 `moss-crate` tile 32 and 48 plain and inspect bakes agree, the tile 32 golden `5c8bbaec...` is unchanged, the same recipe as v2 bakes to the same golden, and the caps are `4`, `16`, `2097152`; (2) inside and outside samples for all eight primitives and for `union`, `intersect` and `subtract`, plus node count, leaf count, circle bounds and the `smin` range; also contained tapered capsules with `a != b` in both directions (`a: [8, 8], b: [9, 8], r: 5, rb: 1` and `r: 1, rb: 5`), asserting `-5` at the larger disk centre and `0` at its rim, and pixel-for-pixel owner-grid parity with the larger disk drawn as a `circle` (`c: [8, 8], r: 5` and `c: [9, 8], r: 5`); (3) a `shape` box with a `"$body"` slot plus a later gold circle give the exact owner grid, inspect pixels equal plain pixels, a hidden layer paints nothing, two runs match and the input is unchanged, 17 full-canvas 256 x 256 two-leaf shapes are refused with `recipeOverBudget` / `sdf evaluations exceeded 2097152`, and 16 are accepted.
- `tests/recipe-parity.test.ts`: the `DSK-v2b` test that asserted the interim v2 bake refusal now asserts that every valid v2 parity fixture bakes (`ok: true`), and its name says `A2-1a` bakes valid v2 documents.
- Update `tests/FLOOR` from `1666` to `1669`.

## Out of scope / do not touch

- Defer cleanly to `A2-1b` (smooth `smin` blending in trees, standalone `carve`), `A2-1c` (recipe-driven v2 `finish`: sel-out, AO, dither, textures), `A2-1d` (`bodyBase`, sockets, `at` anchors), and `A2-1e` (`mirrorX`, `shadow: "auto"`).
- `src/art/recipe-validate.ts`, `src/art/recipe-inspect.ts`, `src/art/sprite.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts` and `src/art/palette.json` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).

## Decisions

- Hard combinators `union`, `intersect` and `subtract` are evaluated in `A2-1a` because they are plain min/max and the slice row asks for the `shape` op raster. `smin` nodes are read as a plain union for now (`hardSmin = true`), so an `smin` tree draws the hard union of its items until `A2-1b` turns on the smooth blend. `sdfSmin` is already implemented and tested for that slice.
- Interim handling of later-slice features, chosen so a valid v2 document bakes without crashing and without painting in the wrong place: an op with `at` is not painted (its coordinates are offsets, so painting them as absolute would put it in the wrong place); `mirrorX` paints the op's own pixels but not the mirrored copy; `carve` does nothing; `finish`, `tile` and `vary` are ignored; `shadow: "auto"` returns no shadow. The gauntlet v2 fixtures therefore bake, but they are incomplete until `A2-1b`-`A2-1e` land. Only `"v2 moss-crate place valid"` uses none of these features, and it matches the v1 golden.
- `recipe-validate.ts` needed no change, because `DSK-v2b` already wired v2 validation.
- The attribution sink type is redeclared in `recipe-v2-ops.ts` as `V2Sink`, because importing it from `recipe-bake.ts` makes a dependency cycle (`no-circular`).
- The inspect op table still shows the raw `mat` of a v2 op (for example `"$cape"`), because `recipe-inspect.ts` is unchanged in this slice.
- Shade `texture` and `dither` on a `shape` are ignored until `A2-1c`.
- Kit review rework: the r1 `sdfCapsule` only guarded `a = b`, so a contained tapered capsule with `a != b` returned wrong distances (for example `0` instead of `-5` at `(8, 8)` for `r: 5, rb: 1`). The guard is now `l2 <= rr * rr`, which covers `a = b` too, so the unused `eps` constant was removed from `SDF_LIMITS`.
- `step-size` is `350` counted lines (`+340 -10`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/sdf.ts` | new | 143 | `50be7ebf6c18cd1c65182a6de5410ebd24cda3e7` |
| `src/art/recipe-v2-ops.ts` | new | 117 | `0e000f4165979f45b85bdaf9272ccf4e552b6c70` |
| `src/art/recipe-bake.ts` | update | 167 | `d480f0292588d2d0b996a862459d42fe0d8ee69b` |
| `src/art/index.ts` | update | 17 | `4551410342b15512c3a1112754f00c1e568f8d2b` |
| `tests/art/a2-1a-sdf.test.ts` | new | 58 | `bce2057ef216c80e8b9ecd7287e521f0a38eb84a` |
| `tests/recipe-parity.test.ts` | update | 45 | `1cb9879d7aadb7dd4f3a32be6df2789f3db5f25c` |
| `tests/FLOOR` | update | 1 | `7fb595a3954a01dc28dfb1625809b227ddba2950` |

**Done means:**
- `bash scripts/step-size.sh 9c479870422ad223644f08c220223057872accac` <= `350` target, hard cap `400` (trial `350` changed lines, `+340 -10`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1669 pass / 0 fail`, `FLOOR 1669`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1a-sdf.test.ts tests/recipe-parity.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 6/6 permanent pins unchanged; `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` show no diff.
- Branch `step/a2-1a-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `bad2dccf` on `9c479870`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index ddbd636..4551410 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -13,3 +13,5 @@ export { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bayer4At,
 export { REF_PALETTE_DEFAULTS, deltaE76, downscaleRef, extractRefPalette, guideMask, labToRgb, medianCutLab, rgbToLab, sha256Hex, type Downscaled, type Lab, type PaletteExtract, type RefPixels, type RefRamp, type RefUnderlay } from "./ref-palette.ts";
 export { DEBUG_PANEL_DEFAULTS, canonicalJson, debugPanels, mulberry32, opColour, panelLintOverlay, panelOnionFoot, panelOpId, panelSilhouette, panelStageZoom, panelValueCheck, pickVariant, recipeCanonicalHash, rollVariants, variantSeed, type DebugPanel, type MarkPixel, type OnionFrames, type OpIdMap, type PanelId, type PanelPixels, type RollResult, type VariantCandidate, type VariantPick } from "./debug-panels.ts";
 export { SEL_OUT_DEFAULTS, applyContactAo, applyFinishSelOutAo, applySelOut, type AoOptions, type FinishOptions, type SelOutGrid, type SelOutOptions, type SelOutResult, type SelOutRoles } from "./sel-out.ts";
+export { SDF_LIMITS, countSdfLeaves, countSdfNodes, sdfBounds, sdfCapsule, sdfCos, sdfEval, sdfPoly, sdfSin, sdfSmin, type SdfBox } from "./sdf.ts";
+export { V2_DEFAULTS, applyV2Op, resolveV2Mats, v2Material, type V2Sink, type V2State, type V2Target } from "./recipe-v2-ops.ts";
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index 3dab6aa..d480f02 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -2,6 +2,7 @@ import { BASES } from "./bases.ts";
 import { at, clamp, fbm, sphere, vnoise } from "./blocks.ts";
 import { PALETTE, ramp } from "./palette.ts";
 import { colourise, type Shadow, type Sprite, type Tile } from "./sprite.ts";
+import { applyV2Op, resolveV2Mats, v2ShadowAuto, type V2State } from "./recipe-v2-ops.ts";
 import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
 export type RecipeParamValues = Readonly<Record<string, string | number | boolean>>;
 export type RecipeWarning = { readonly code: "recipeParamInvalid"; readonly param: string; readonly reason: string };
@@ -50,7 +51,6 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
   if (typeof tile !== "number" || !Number.isInteger(tile) || tile < 1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };
   const checked = validateArtRecipe(doc);
   if (!checked.ok) return checked;
-  if (checked.recipe.formatVersion !== 1) return { ok: false, code: "recipeInvalid", reason: "formatVersion must be integer 1" };
   seed = seed === undefined ? RECIPE_DEFAULT_SEED : seed;
   const recipe = checked.recipe, { resolved, warnings } = resolveParams(recipe, params), baseTile: Tile = tile === RECIPE_BASE_TILE_48 ? RECIPE_BASE_TILE_48 : RECIPE_BASE_TILE_32;
   const first = recipe.ops[0], baseMake = first !== undefined && first.op === "base" && whenPasses(first.when, resolved) && Object.hasOwn(BASES, first.id) ? BASES[first.id] : undefined;
@@ -61,7 +61,8 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     sink.start(w, h);
   }
   let writes = 0, foot: readonly [number, number] = recipe.foot === undefined ? [Math.floor(w / 2), h - 1] : recipe.foot;
-  let k = recipe.k === undefined ? RECIPE_DEFAULT_K : recipe.k, shadow: readonly Shadow[] = recipe.shadow === undefined ? NO_SHADOW : recipe.shadow;
+  let k = recipe.k === undefined ? RECIPE_DEFAULT_K : recipe.k, shadow: readonly Shadow[] = recipe.shadow === undefined || v2ShadowAuto(recipe.shadow) ? NO_SHADOW : recipe.shadow;
+  const v2 = (recipe.formatVersion as number) === 2, v2doc = recipe as unknown as Record<string, unknown>, v2s: V2State = { writes: 0, evals: 0 };
   const putPx = (x: number, y: number, m: string, st: number, s: number): boolean => {
     if (x < 0 || y < 0 || x >= w || y >= h) return true;
     writes += 1;
@@ -76,7 +77,18 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     }
     return true;
   };
-  const applyOp = (op: ArtRecipeOp): boolean => {
+  const applyOp = (rawOp: ArtRecipeOp): boolean | RecipeFail => {
+    let op = rawOp;
+    if (v2) {
+      v2s.writes = writes;
+      const r = applyV2Op(rawOp, v2doc, { w, h, mat, step, sh, nolin, sink }, v2s, resolved, shadeCell, seed);
+      if (r === "skip") return true;
+      if (r !== "v1") {
+        writes = v2s.writes;
+        return r === null ? true : r;
+      }
+      op = resolveV2Mats(rawOp, v2doc) as ArtRecipeOp;
+    }
     if (!whenPasses(op.when, resolved)) return true;
     if (op.op === "base") {
       const make = Object.hasOwn(BASES, op.id) ? BASES[op.id] : undefined;
@@ -147,7 +159,8 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     if (sink !== undefined) {
       sink.beginOp(oi);
     }
-    if (!applyOp(at(recipe.ops, oi))) return { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" };
+    const done = applyOp(at(recipe.ops, oi));
+    if (done !== true) return done === false ? { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" } : done;
   }
   const sprite: Sprite = { w, h, foot, mat, step, sh, nolin };
   return { ok: true, baked: { w, h, rgba: colourise(sprite), foot, k, shadow, warnings } };
diff --git a/src/art/recipe-v2-ops.ts b/src/art/recipe-v2-ops.ts
new file mode 100644
index 0000000..0e000f4
--- /dev/null
+++ b/src/art/recipe-v2-ops.ts
@@ -0,0 +1,117 @@
+import { at, band, LIGHT } from "./blocks.ts";
+import { ramp } from "./palette.ts";
+import { countSdfLeaves, sdfBounds, sdfEval, SDF_LIMITS, type SdfBox } from "./sdf.ts";
+import { RECIPE_MAX_WRITES, type ArtRecipeShade, type RecipeFail } from "./recipe-validate.ts";
+/** The optional A1-1a attribution sink (same shape as the recipe-bake AttributionSink), typed here to avoid an import cycle. */
+export type V2Sink = { start(w: number, h: number): void; beginOp(index: number): void; wrote(i: number): void };
+export type Obj = Record<string, unknown>;
+/** Grids the v2 rasteriser writes, shared with the v1 bake loop. */
+export type V2Target = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[]; readonly sink: V2Sink | undefined };
+export type V2State = { writes: number; evals: number };
+export const V2_DEFAULTS = { tone: "mid", light: "topLeft", gradStep: 0.5, flatShade: 0.5, autoStep: -1 } as const;
+const TONE_T: Readonly<Record<string, number>> = { dark: 0, shadow: 0.25, mid: 0.5, light: 0.75, rim: 1 };
+const OVER_WRITES: RecipeFail = { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" };
+const OVER_EVALS: RecipeFail = { ok: false, code: "recipeOverBudget", reason: "sdf evaluations exceeded 2097152" };
+const ZERO = 0, ONE = 1, TWO = 2;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+/** "$slot" names a v2 material slot; any other name is a ramp. */
+export function v2Material(m: unknown, doc: Obj): string {
+  const slots = isObj(doc["materials"]) ? doc["materials"] : {}, r = typeof m === "string" && m.startsWith("$") ? slots[m.slice(ONE)] : m;
+  return typeof r === "string" ? r : typeof m === "string" ? m : "";
+}
+const hiddenLayers = (doc: Obj): ReadonlySet<string> => new Set((Array.isArray(doc["layers"]) ? doc["layers"] : []).filter((l) => isObj(l) && l["visible"] === false).map((l) => String((l as Obj)["id"])));
+const whenPasses = (w: unknown, r: Readonly<Record<string, string | number | boolean>>): boolean => {
+  if (!isObj(w) || typeof w["param"] !== "string") return true;
+  const v = r[w["param"]];
+  return (w["eq"] === undefined || v === w["eq"]) && (w["gte"] === undefined || (typeof v === "number" && v >= (w["gte"] as number))) && (w["lte"] === undefined || (typeof v === "number" && v <= (w["lte"] as number)));
+};
+/** Evaluation box: explicit bounds, else the tree box rounded outward. Counted in full, even outside the canvas. */
+function evalBox(op: Obj): readonly [number, number, number, number] {
+  const b = op["bounds"];
+  if (Array.isArray(b)) return [b[ZERO] as number, b[ONE] as number, b[TWO] as number, b[3] as number];
+  const t: SdfBox = sdfBounds(op["tree"]);
+  const x0 = Math.floor(t[ZERO]), y0 = Math.floor(t[ONE]);
+  return [x0, y0, Math.ceil(t[TWO]) - x0, Math.ceil(t[3]) - y0];
+}
+function litStep(tree: unknown, px: number, py: number, n: number): number {
+  const g = V2_DEFAULTS.gradStep;
+  const gx = sdfEval(tree, px + g, py, true) - sdfEval(tree, px - g, py, true), gy = sdfEval(tree, px, py + g, true) - sdfEval(tree, px, py - g, true);
+  const nz = Math.sqrt(Math.max(ZERO, ONE - gx * gx - gy * gy)), len = Math.sqrt(gx * gx + gy * gy + nz * nz);
+  const t = len > ZERO ? V2_DEFAULTS.flatShade + V2_DEFAULTS.flatShade * (gx * at(LIGHT, ZERO) + gy * at(LIGHT, ONE) + nz * at(LIGHT, TWO)) / len : V2_DEFAULTS.flatShade;
+  return band(t, n);
+}
+function paintOf(op: Obj, mat: string, tree: unknown, px: number, py: number, box: readonly [number, number, number, number], shadeAt: ShadeFn, seed: number): readonly [number, number] {
+  const n = ramp(mat).length;
+  if (typeof op["tone"] === "string") return [band(TONE_T[op["tone"]] ?? V2_DEFAULTS.flatShade, n), ZERO];
+  const s = op["shade"];
+  if (isObj(s)) {
+    const nx = ((px - box[ZERO]) / box[TWO]) * TWO - ONE, ny = ((py - box[ONE]) / box[3]) * TWO - ONE;
+    return shadeAt(s as ArtRecipeShade, mat, px, py, nx, ny, seed);
+  }
+  if (op["light"] === "none") return [band(TONE_T[V2_DEFAULTS.tone] ?? V2_DEFAULTS.flatShade, n), ZERO];
+  return [litStep(tree, px, py, n), ZERO];
+}
+export type ShadeFn = (sh: ArtRecipeShade, mat: string, x: number, y: number, nx: number, ny: number, seed: number) => readonly [number, number];
+function rasterShape(op: Obj, doc: Obj, tg: V2Target, st: V2State, shadeAt: ShadeFn, seed: number): RecipeFail | null {
+  const [bx, by, bw, bh] = evalBox(op), tree = op["tree"];
+  st.evals += countSdfLeaves(tree) * bw * bh;
+  if (st.evals > SDF_LIMITS.maxEvals) return OVER_EVALS;
+  const mat = v2Material(op["mat"], doc);
+  const y0 = Math.max(by, ZERO), y1 = Math.min(by + bh, tg.h), x0 = Math.max(bx, ZERO), x1 = Math.min(bx + bw, tg.w);
+  for (let y = y0; y < y1; y++) {
+    for (let x = x0; x < x1; x++) {
+      const px = x + SDF_LIMITS.centre, py = y + SDF_LIMITS.centre;
+      if (sdfEval(tree, px, py, true) > ZERO) continue;
+      st.writes += ONE;
+      if (st.writes > RECIPE_MAX_WRITES) return OVER_WRITES;
+      const i = y * tg.w + x, [pst, psh] = paintOf(op, mat, tree, px, py, [bx, by, bw, bh], shadeAt, seed);
+      tg.mat[i] = mat;
+      tg.step[i] = pst;
+      tg.sh[i] = psh;
+      tg.nolin[i] = false;
+      if (tg.sink !== undefined) {
+        tg.sink.wrote(i);
+      }
+    }
+  }
+  return null;
+}
+/** Runs one v2 op. Returns "v1" when the op is a v1 op kind that the v1 loop should rasterise (with its material resolved). */
+export function applyV2Op(raw: unknown, doc: Obj, tg: V2Target, st: V2State, resolved: Readonly<Record<string, string | number | boolean>>, shadeAt: ShadeFn, seed: number): RecipeFail | null | "v1" | "skip" {
+  if (!isObj(raw)) return "skip";
+  if (typeof raw["layer"] === "string" && hiddenLayers(doc).has(raw["layer"])) return "skip";
+  if (!whenPasses(raw["when"], resolved)) return "skip";
+  if (raw["at"] !== undefined) return "skip";
+  if (raw["op"] === "carve") return "skip";
+  if (raw["op"] === "shape") return rasterShape(raw, doc, tg, st, shadeAt, seed);
+  return "v1";
+}
+/** Copy of a v1-kind op with "$slot" materials resolved to ramp names. The input op is never changed. */
+export function resolveV2Mats(raw: unknown, doc: Obj): unknown {
+  if (!isObj(raw)) return raw;
+  const out: Obj = { ...raw };
+  if (typeof out["mat"] === "string") {
+    out["mat"] = v2Material(out["mat"], doc);
+  }
+  if (isObj(out["legend"])) {
+    const lg: Obj = {};
+    for (const [k, v] of Object.entries(out["legend"])) {
+      lg[k] = isObj(v) ? { ...v, mat: v2Material(v["mat"], doc) } : v;
+    }
+    out["legend"] = lg;
+  }
+  if (Array.isArray(out["keep"])) {
+    out["keep"] = out["keep"].map((m) => v2Material(m, doc));
+  }
+  if (typeof out["tone"] === "string") {
+    const ts = band(TONE_T[out["tone"]] ?? V2_DEFAULTS.flatShade, ramp(String(out["mat"])).length);
+    if (out["op"] === "put" && out["step"] === undefined && out["shade"] === undefined) {
+      out["step"] = ts;
+    }
+    if (out["op"] === "rect" || out["op"] === "ellipse") {
+      out["shade"] = { kind: "flat", step: ts };
+    }
+  }
+  return out;
+}
+export const v2ShadowAuto = (s: unknown): boolean => s === "auto";
diff --git a/src/art/sdf.ts b/src/art/sdf.ts
new file mode 100644
index 0000000..50be7eb
--- /dev/null
+++ b/src/art/sdf.ts
@@ -0,0 +1,143 @@
+type Obj = Record<string, unknown>;
+type Pt = readonly [number, number];
+export type SdfBox = readonly [number, number, number, number];
+/** Named caps and defaults (Law 12, Law 13) for the v2 SDF engine (A2-1a, EA architecture section 5.1, DSK data contract sections 1.4 and 1.8). */
+export const SDF_LIMITS = { maxDepth: 4, maxNodes: 16, maxEvals: 2097152, peak: 0.5, overhang: 0, fullTurn: 360, halfTurn: 180, quarterTurn: 90, centre: 0.5 } as const;
+const L = SDF_LIMITS, ZERO = 0, ONE = 1, TWO = 2, ORIGIN: Pt = [ZERO, ZERO];
+const num = (v: unknown): number => v as number;
+const pair = (v: unknown): Pt => (Array.isArray(v) ? [num(v[ZERO]), num(v[ONE])] : ORIGIN);
+const kids = (t: Obj): readonly unknown[] => (Array.isArray(t["items"]) ? t["items"] : []);
+const hypot = (x: number, y: number): number => Math.sqrt(x * x + y * y);
+const opt = (v: unknown, d: number): number => (v === undefined ? d : num(v));
+/** Fixed polynomial sine and cosine (Taylor series to x^9 on [-pi/4, pi/4], quadrant reduction), so arc angles give the same doubles on every engine. */
+export function sdfSin(deg: number): number {
+  let d = deg % L.fullTurn;
+  d -= d > L.halfTurn ? L.fullTurn : d < -L.halfTurn ? -L.fullTurn : ZERO;
+  if (d > L.quarterTurn) {
+    d = L.halfTurn - d;
+  } else if (d < -L.quarterTurn) {
+    d = -L.halfTurn - d;
+  }
+  const x = (d * Math.PI) / L.halfTurn, x2 = x * x;
+  return x * (ONE - (x2 / 6) * (ONE - (x2 / 20) * (ONE - (x2 / 42) * (ONE - x2 / 72))));
+}
+export const sdfCos = (deg: number): number => sdfSin(deg + L.quarterTurn);
+function segDist(px: number, py: number, a: Pt, b: Pt): number {
+  const vx = b[ZERO] - a[ZERO], vy = b[ONE] - a[ONE], wx = px - a[ZERO], wy = py - a[ONE], len2 = vx * vx + vy * vy;
+  const t = len2 > ZERO ? Math.min(Math.max((wx * vx + wy * vy) / len2, ZERO), ONE) : ZERO;
+  return hypot(wx - vx * t, wy - vy * t);
+}
+/** Tapered capsule (round cone) from a with radius ra to b with radius rb. When one end disk contains the other (|ra - rb| >= |b - a|, including a = b), it is the larger end disk. */
+export function sdfCapsule(px: number, py: number, a: Pt, b: Pt, ra: number, rb: number): number {
+  const bax = b[ZERO] - a[ZERO], bay = b[ONE] - a[ONE], l2 = bax * bax + bay * bay, rr = ra - rb;
+  if (l2 <= rr * rr) return ra >= rb ? hypot(px - a[ZERO], py - a[ONE]) - ra : hypot(px - b[ZERO], py - b[ONE]) - rb;
+  const a2 = l2 - rr * rr, il2 = ONE / l2, pax = px - a[ZERO], pay = py - a[ONE];
+  const y = pax * bax + pay * bay, z = y - l2, qx = pax * l2 - bax * y, qy = pay * l2 - bay * y, x2 = qx * qx + qy * qy;
+  const k = Math.sign(rr) * rr * rr * x2;
+  if (Math.sign(z) * a2 * z * z * l2 > k) return Math.sqrt(x2 + z * z * l2) * il2 - rb;
+  if (Math.sign(y) * a2 * y * y * l2 < k) return Math.sqrt(x2 + y * y * l2) * il2 - ra;
+  return (Math.sqrt(x2 * a2 * il2) + y * rr) * il2 - ra;
+}
+/** Closed polygon: even-odd inside test, distance to the nearest edge. */
+export function sdfPoly(px: number, py: number, pts: readonly Pt[]): number {
+  let d = Infinity, inside = false;
+  for (let i = ZERO, j = pts.length - ONE; i < pts.length; j = i, i += ONE) {
+    const a = pts[i] ?? ORIGIN, b = pts[j] ?? ORIGIN;
+    d = Math.min(d, segDist(px, py, a, b));
+    if ((a[ONE] > py) !== (b[ONE] > py) && px < ((b[ZERO] - a[ZERO]) * (py - a[ONE])) / (b[ONE] - a[ONE]) + a[ZERO]) {
+      inside = !inside;
+    }
+  }
+  return inside ? -d : d;
+}
+/** Circular arc band: radius r to the band centre line, thickness t, angles a0 to a1 in degrees, clockwise from +x with y down. Round caps at both ends. The angle test uses cross and dot products with polynomial directions, no atan2. */
+export function sdfArc(px: number, py: number, c: Pt, r: number, t: number, a0: number, a1: number): number {
+  const dx = px - c[ZERO], dy = py - c[ONE], half = t / TWO;
+  let sweep = (a1 - a0) % L.fullTurn;
+  sweep += sweep < ZERO ? L.fullTurn : ZERO;
+  const sx = sdfCos(a0), sy = sdfSin(a0), ex = sdfCos(a0 + sweep), ey = sdfSin(a0 + sweep);
+  const fromStart = sx * dy - sy * dx >= ZERO, beforeEnd = dx * ey - dy * ex >= ZERO;
+  const within = sweep <= L.halfTurn ? fromStart && beforeEnd : fromStart || beforeEnd;
+  if (within || sweep >= L.fullTurn) return Math.abs(hypot(dx, dy) - r) - half;
+  return Math.min(hypot(dx - r * sx, dy - r * sy), hypot(dx - r * ex, dy - r * ey)) - half;
+}
+/** Polynomial smooth minimum (DSK section 1.8). A2-1b owns its use in trees; exported so the math lives in one place. */
+export function sdfSmin(a: number, b: number, k: number): number {
+  const t = Math.min(Math.max(L.centre + (L.centre * (b - a)) / k, ZERO), ONE);
+  return b * (ONE - t) + a * t - k * t * (ONE - t);
+}
+const LEAVES = new Set(["circle", "box", "roundBox", "capsule", "poly", "triangle", "arc", "roofGable"]);
+function leaf(t: Obj, px: number, py: number): number {
+  const k = t["kind"];
+  if (k === "circle") return hypot(px - pair(t["c"])[ZERO], py - pair(t["c"])[ONE]) - num(t["r"]);
+  if (k === "box" || k === "roundBox") {
+    const c = pair(t["c"]), hf = pair(t["half"]), dx = Math.abs(px - c[ZERO]) - hf[ZERO], dy = Math.abs(py - c[ONE]) - hf[ONE];
+    return hypot(Math.max(dx, ZERO), Math.max(dy, ZERO)) + Math.min(Math.max(dx, dy), ZERO) - (k === "roundBox" ? num(t["r"]) : ZERO);
+  }
+  if (k === "capsule") {
+    const r = num(t["r"]);
+    return sdfCapsule(px, py, pair(t["a"]), pair(t["b"]), r, opt(t["rb"], r));
+  }
+  if (k === "arc") return sdfArc(px, py, pair(t["c"]), num(t["r"]), num(t["thickness"]), num(t["a0"]), num(t["a1"]));
+  if (k === "roofGable") {
+    const x = num(t["x"]), y = num(t["y"]), w = num(t["w"]), h = num(t["h"]), o = opt(t["overhang"], L.overhang);
+    return sdfPoly(px, py, [[x - o, y + h], [x + opt(t["peak"], L.peak) * w, y], [x + w + o, y + h]]);
+  }
+  return sdfPoly(px, py, k === "poly" ? (t["points"] as unknown[]).map(pair) : [pair(t["a"]), pair(t["b"]), pair(t["c"])]);
+}
+/** Signed distance of a validated v2 SDF tree at (px, py). hardSmin (A2-1a interim) reads smin as a plain union until A2-1b. */
+export function sdfEval(tree: unknown, px: number, py: number, hardSmin: boolean): number {
+  const t = tree as Obj, k = t["kind"];
+  if (typeof k === "string" && LEAVES.has(k)) return leaf(t, px, py);
+  if (k === "subtract") return Math.max(sdfEval(t["a"], px, py, hardSmin), -sdfEval(t["b"], px, py, hardSmin));
+  const items = kids(t);
+  let d = sdfEval(items[ZERO], px, py, hardSmin);
+  for (let i = ONE; i < items.length; i++) {
+    const e = sdfEval(items[i], px, py, hardSmin);
+    d = k === "intersect" ? Math.max(d, e) : k === "smin" && !hardSmin ? sdfSmin(d, e, num(t["k"])) : Math.min(d, e);
+  }
+  return d;
+}
+const children = (t: Obj): readonly unknown[] => (t["kind"] === "subtract" ? [t["a"], t["b"]] : kids(t));
+/** Node count of a tree (leaves and combinators), the grammar's SDF node count. */
+export const countSdfNodes = (tree: unknown): number => ONE + children(tree as Obj).reduce((n: number, c) => n + countSdfNodes(c), ZERO);
+/** Primitive leaves of a tree: each costs one evaluation per evaluated pixel centre. */
+export function countSdfLeaves(tree: unknown): number {
+  const t = tree as Obj;
+  return typeof t["kind"] === "string" && LEAVES.has(t["kind"]) ? ONE : children(t).reduce((n: number, c) => n + countSdfLeaves(c), ZERO);
+}
+const around = (c: Pt, ex: number, ey: number): SdfBox => [c[ZERO] - ex, c[ONE] - ey, c[ZERO] + ex, c[ONE] + ey];
+const hull = (pts: readonly Pt[]): SdfBox => [Math.min(...pts.map((p) => p[ZERO])), Math.min(...pts.map((p) => p[ONE])), Math.max(...pts.map((p) => p[ZERO])), Math.max(...pts.map((p) => p[ONE]))];
+function rawBounds(tree: unknown): SdfBox {
+  const t = tree as Obj, k = t["kind"];
+  if (k === "circle") return around(pair(t["c"]), num(t["r"]), num(t["r"]));
+  if (k === "box" || k === "roundBox") {
+    const hf = pair(t["half"]), r = k === "roundBox" ? num(t["r"]) : ZERO;
+    return around(pair(t["c"]), hf[ZERO] + r, hf[ONE] + r);
+  }
+  if (k === "capsule") {
+    const a = pair(t["a"]), b = pair(t["b"]), r = num(t["r"]), rb = opt(t["rb"], r);
+    return [Math.min(a[ZERO] - r, b[ZERO] - rb), Math.min(a[ONE] - r, b[ONE] - rb), Math.max(a[ZERO] + r, b[ZERO] + rb), Math.max(a[ONE] + r, b[ONE] + rb)];
+  }
+  if (k === "arc") {
+    const e = num(t["r"]) + num(t["thickness"]) / TWO;
+    return around(pair(t["c"]), e, e);
+  }
+  if (k === "roofGable") {
+    const x = num(t["x"]), o = opt(t["overhang"], L.overhang);
+    return [x - o, num(t["y"]), x + num(t["w"]) + o, num(t["y"]) + num(t["h"])];
+  }
+  if (k === "poly" || k === "triangle") return hull(k === "poly" ? (t["points"] as unknown[]).map(pair) : [pair(t["a"]), pair(t["b"]), pair(t["c"])]);
+  if (k === "subtract") return rawBounds(t["a"]);
+  const bs = kids(t).map(rawBounds), pick = k === "intersect" ? Math.max : Math.min, pick2 = k === "intersect" ? Math.min : Math.max;
+  return [pick(...bs.map((q) => q[ZERO])), pick(...bs.map((q) => q[ONE])), pick2(...bs.map((q) => q[TWO])), pick2(...bs.map((q) => q[3]))];
+}
+const sminSum = (tree: unknown): number => {
+  const t = tree as Obj;
+  return (t["kind"] === "smin" ? num(t["k"]) : ZERO) + children(t).reduce((n: number, c) => n + sminSum(c), ZERO);
+};
+/** Conservative bounding box of a tree, expanded by the sum of its smin k values. */
+export function sdfBounds(tree: unknown): SdfBox {
+  const b = rawBounds(tree), e = sminSum(tree);
+  return [b[ZERO] - e, b[ONE] - e, b[TWO] + e, b[3] + e];
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index a8a4f74..7fb595a 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1666
+1669
diff --git a/tests/art/a2-1a-sdf.test.ts b/tests/art/a2-1a-sdf.test.ts
new file mode 100644
index 0000000..bce2057
--- /dev/null
+++ b/tests/art/a2-1a-sdf.test.ts
@@ -0,0 +1,58 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { SDF_LIMITS, bakeRecipe, bakeRecipeInspect, countSdfLeaves, countSdfNodes, sdfBounds, sdfEval, sdfSmin, type ArtRecipe } from "../../src/art/index.ts";
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", ZERO = 0;
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+const v2 = (ops: readonly unknown[], extra: Record<string, unknown> = {}, size = 16): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "sdf-test", version: 1, name: "SDF Test", size: { w: size, h: size }, ops, ...extra });
+const shape = (tree: unknown, extra: Record<string, unknown> = {}): Record<string, unknown> => ({ op: "shape", mat: "steel", tree, light: "none", tone: "mid", ...extra });
+const inside = (tree: unknown, x: number, y: number): boolean => sdfEval(tree, x, y, false) <= ZERO;
+function owners(doc: unknown): string {
+  const b = bakeRecipeInspect(doc, undefined, 0, 32);
+  assert.equal(b.ok, true, JSON.stringify(b));
+  return b.ok ? [...b.attribution.opIndex].map((o) => (o >= ZERO ? String(o) : ".")).join("") : "";
+}
+test("A2-1a v1 moss-crate goldens stay byte-identical, v2 moss-crate matches, and the SDF caps are the named values", () => {
+  for (const tile of [32, 48]) {
+    const b = bakeRecipe(MOSS, undefined, 0, tile), i = bakeRecipeInspect(MOSS, undefined, 0, tile);
+    assert.equal(b.ok && i.ok && sha(b.baked.rgba) === sha(i.baked.rgba), true);
+  }
+  const m32 = bakeRecipe(MOSS, undefined, 0, 32), v2moss = bakeRecipe({ ...(MOSS as unknown as Record<string, unknown>), formatVersion: 2 }, undefined, 0, 32);
+  assert.deepEqual([m32.ok && sha(m32.baked.rgba), v2moss.ok && sha(v2moss.baked.rgba)], [MOSS_SHA, MOSS_SHA]);
+  assert.deepEqual([SDF_LIMITS.maxDepth, SDF_LIMITS.maxNodes, SDF_LIMITS.maxEvals], [4, 16, 2097152]);
+});
+test("A2-1a primitives and hard combinators: inside and outside samples, node counts, bounds, smin range", () => {
+  const ell = [[2, 2], [14, 2], [14, 6], [6, 6], [6, 14], [2, 14]], cap = { kind: "capsule", a: [4, 8], b: [12, 8], r: 2, rb: 0.5 };
+  const arc = { kind: "arc", c: [8, 8], r: 5, thickness: 2, a0: 0, a1: 90 }, lens = { kind: "intersect", items: [{ kind: "circle", c: [7, 8], r: 3 }, { kind: "circle", c: [9, 8], r: 3 }] };
+  const u = { kind: "union", items: [{ kind: "circle", c: [5, 8], r: 2 }, { kind: "circle", c: [11, 8], r: 2 }] }, sm = sdfSmin(0.2, 0.4, 1);
+  const samples: readonly (readonly [unknown, number, number, boolean])[] = [
+    [{ kind: "circle", c: [8, 8], r: 3 }, 8, 8, true], [{ kind: "circle", c: [8, 8], r: 3 }, 11.5, 8, false],
+    [{ kind: "box", c: [8, 8], half: [3, 1] }, 10.9, 8.9, true], [{ kind: "box", c: [8, 8], half: [3, 1] }, 8, 9.1, false],
+    [{ kind: "roundBox", c: [8, 8], half: [2, 2], r: 1 }, 10.9, 8, true], [{ kind: "roundBox", c: [8, 8], half: [2, 2], r: 1 }, 10.8, 10.8, false],
+    [cap, 11.5, 8.8, false], [cap, 4, 9.9, true], [{ kind: "poly", points: ell }, 4, 10, true], [{ kind: "poly", points: ell }, 10, 10, false],
+    [{ kind: "triangle", a: [2, 14], b: [14, 14], c: [8, 2] }, 8, 10, true], [{ kind: "triangle", a: [2, 14], b: [14, 14], c: [8, 2] }, 3, 4, false],
+    [arc, 11.5, 11.5, true], [arc, 4.5, 4.5, false], [arc, 8, 8, false],
+    [{ kind: "roofGable", x: 4, y: 4, w: 8, h: 6, overhang: 1 }, 8, 9, true], [{ kind: "roofGable", x: 4, y: 4, w: 8, h: 6, overhang: 1 }, 3.5, 4.5, false], [{ kind: "roofGable", x: 4, y: 4, w: 8, h: 6 }, 3.5, 9.5, false],
+    [u, 5, 8, true], [u, 11, 8, true], [u, 8, 8, false], [lens, 8, 8, true], [lens, 4.5, 8, false],
+    [{ kind: "subtract", a: { kind: "circle", c: [8, 8], r: 4 }, b: { kind: "circle", c: [8, 8], r: 2 } }, 8, 8, false], [{ kind: "subtract", a: { kind: "circle", c: [8, 8], r: 4 }, b: { kind: "circle", c: [8, 8], r: 2 } }, 10.5, 8, true],
+  ];
+  assert.deepEqual(samples.map(([t, x, y]) => inside(t, x, y)), samples.map((s) => s[3]));
+  assert.deepEqual([countSdfNodes(u), countSdfLeaves(u), sdfBounds({ kind: "circle", c: [8, 8], r: 3 }), sm >= -0.05 && sm <= 0.2], [3, 2, [5, 5, 11, 11], true]);
+  const big = { kind: "capsule", a: [8, 8], b: [9, 8], r: 5, rb: 1 }, bigB = { kind: "capsule", a: [8, 8], b: [9, 8], r: 1, rb: 5 };
+  assert.deepEqual([sdfEval(big, 8, 8, true), sdfEval(big, 3, 8, true), sdfEval(bigB, 9, 8, true), sdfEval(bigB, 14, 8, true)], [-5, 0, -5, 0]);
+  assert.deepEqual([owners(v2([shape(big)])) === owners(v2([shape({ kind: "circle", c: [8, 8], r: 5 })])), owners(v2([shape(bigB)])) === owners(v2([shape({ kind: "circle", c: [9, 8], r: 5 })])), owners(v2([shape(big)])).includes("0")], [true, true, true]);
+});
+test("A2-1a shape raster: hard pixel test, slots, hidden layers, attribution, determinism, and the evaluation budget", () => {
+  const doc = v2([shape({ kind: "box", c: [8, 8], half: [3, 3] }, { mat: "$body", id: "b" }), shape({ kind: "circle", c: [8, 8], r: 1.5 }, { mat: "gold", tone: "rim" })], { materials: { body: "steel" } });
+  const rows = owners(doc), before = JSON.stringify(doc);
+  assert.equal(rows, ".".repeat(5 * 16) + ".....000000.....".repeat(2) + ".....001100.....".repeat(2) + ".....000000.....".repeat(2) + ".".repeat(5 * 16));
+  const ins = bakeRecipeInspect(doc, undefined, 0, 32), plain = bakeRecipe(doc, undefined, 0, 32);
+  assert.equal(ins.ok && plain.ok && sha(ins.baked.rgba) === sha(plain.baked.rgba), true);
+  assert.equal(owners(v2([shape({ kind: "box", c: [8, 8], half: [3, 3] }, { layer: "a" })], { layers: [{ id: "a", visible: false }] })).includes("0"), false);
+  assert.deepEqual([owners(doc), JSON.stringify(doc)], [rows, before]);
+  const wide = v2(Array.from({ length: 17 }, () => shape({ kind: "union", items: [{ kind: "box", c: [128, 128], half: [4, 4] }, { kind: "circle", c: [120, 120], r: 3 }] }, { bounds: [0, 0, 256, 256] })), {}, 256);
+  const r = bakeRecipe(wide, undefined, 0, 32), ok = bakeRecipe({ ...wide, ops: (wide["ops"] as unknown[]).slice(0, 16) }, undefined, 0, 32);
+  assert.deepEqual([!r.ok && r.code, !r.ok && r.reason, ok.ok], ["recipeOverBudget", "sdf evaluations exceeded 2097152", true]);
+});
diff --git a/tests/recipe-parity.test.ts b/tests/recipe-parity.test.ts
index 86185c8..1cb9879 100644
--- a/tests/recipe-parity.test.ts
+++ b/tests/recipe-parity.test.ts
@@ -31,15 +31,12 @@ test("DSK-v2 parity: readRecipeDoc and validateArtRecipe agree on every shared v
     }
   }
 });
-test("DSK-v2 parity: v2 documents are read, v1 stays frozen, and the v2 bake waits for A2-1a", () => {
+test("DSK-v2 parity: v2 documents are read, v1 stays frozen, and A2-1a bakes valid v2 documents", () => {
   const v2 = CASES.filter((c) => c.ok && c.name.startsWith("v2"));
   assert.equal(v2.length >= 12, true);
   for (const c of v2) {
     const b = bakeRecipe(c.doc, undefined, 0, 32);
-    assert.equal(b.ok, false, c.name);
-    if (!b.ok) {
-      assert.equal(b.reason, "formatVersion must be integer 1");
-    }
+    assert.equal(b.ok, true, c.name);
   }
   const moss = CASES[0];
   assert.equal(moss === undefined ? false : bakeRecipe(moss.doc, undefined, 0, 32).ok, true);
```
