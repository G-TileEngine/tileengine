# Step A2-1e r1: mirrorX + shadow: "auto"

- **Step id:** `step-a2-1e` (Phase 1c.2 Wave 2 Step `A2-1e r1`, `mirrorX` + `shadow: "auto"`, 5th of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1e-r1-chatA`
- **Hand-back:** `handback/step-a2-1e/r1/HANDBACK.md`
- **Base:** `origin/main` `0047943d5d22f5eb3b36feb1bd71f624e3a8d6e8` (`FLOOR 1685`), or the docs-only commit that added `docs/maker/steps/step-a2-1e.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1e.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Make `formatVersion === 2` recipes honour per-op `mirrorX` and top-level `shadow: "auto"`. `mirrorX` copies the pixels an op wrote and still owns across a vertical axis, defaulting to `foot[0]`, with no `_L`/`_R` socket swap, and re-lights light-dependent copies so the light stays top-left. `shadow: "auto"` returns one CN-030 contact ellipse in `BakedRecipe.shadow` and changes no sprite pixel. This follows the EA architecture slice row "A2-1e `mirrorX` + `shadow: "auto"`" and section 5.2, CN-037 sections 2 and 4, and the DSK v2 data contract sections 1.7 and 1.9. Bump `tests/FLOOR` from `1685` to `1692`.

### 1. Mirror axis, mirror copy and auto shadow (`src/art/sockets.ts`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- `mirrorAxis(op, index, book, foot)` returns the axis `A`, or `null` when the op does not mirror.
  - `mirrorX` absent or `false` -> no mirror. `base` and `carve` never mirror.
  - `mirrorX: true` or `{ "axis": "foot" }` -> `A = foot[0]` (the resolved recipe `foot`; default `foot` is `[Math.floor(w/2), h-1]`, so `A = 12` on a 24-wide sprite). The axis is the recipe `foot`, not the `ground_pivot` socket.
  - `{ "axis": "canvas" }` -> `A = (w - 1) / 2` (`11.5` on a 24-wide sprite).
  - `{ "axis": "<opId>" }` -> `A = (x0 + x1) / 2` of that earlier op's written box, which includes that op's own mirror copies.
  - Same or later op id -> `recipeInvalid` `anchorForwardRef`. Earlier op that was skipped by `when` or a hidden layer, or that wrote no pixel -> `recipeInvalid` `anchorEmpty "<id>"`. A name that is not an earlier op id -> `recipeInvalid` `unknown anchor target "<name>"`. Validation already refuses the forward and unknown cases; the bake repeats them.
- `mirrorOwned(grids, op, A, relight, budget)` runs right after the op has painted.
  - Snapshot the pixels whose attribution equals this op (pixels this op wrote and still owns), together with their `mat`, `step`, `sh`, `nolin` and layer values, before any copy is written. A copy that lands on another pixel the same op owns therefore never feeds a later copy, even when the op spans the axis. Then, for each snapshot pixel, `x' = 2A - x`. Skip when `x' === x` or `x'` is outside the canvas.
  - The copy takes the source material, layer and op index. `relight` returns `null` to copy `step` and `sh`, or the recomputed `[step, sh]` for the destination.
  - Each in-canvas copy counts as a pixel write against `RECIPE_MAX_WRITES`. Copies are never mirrored again.
  - Copies report to the inspect sink, so `bakeRecipeInspect` attribution and op boxes include them, and a named op's written box includes its copies.
  - Sockets are never swapped: `at: "hand_L"` still resolves to `hand_L`, and the painted result is then mirrored.
- `autoShadow(mat, w, pivot)` follows DSK 1.9 on the pre-outline material grid.
  - `y1` is the lowest row with an opaque material pixel. No opaque pixel -> `[]`.
  - `xa`, `xb` are the min and max `x` of opaque pixels in rows `y1 - SHADOW_AUTO_FOOT_ROWS + 1 .. y1`, with `SHADOW_AUTO_FOOT_ROWS = 3`.
  - Result `[["e", (xa + xb) / 2 - pivot[0] + SHADOW_AUTO_DX, y1 - pivot[1], (xb - xa + 1) / 2 + 1, SHADOW_AUTO_RY]]`, with `SHADOW_AUTO_DX = 0.6` and `SHADOW_AUTO_RY = 1.5`.
- `shadowPivot(book, foot)` is recipe `sockets.ground_pivot`, else the `bodyBase` `ground_pivot`, else the resolved `foot`. The anchor book already lets recipe sockets override body-base sockets.

### 2. Re-light and bake wiring (`src/art/recipe-v2-ops.ts`, `src/art/recipe-bake.ts`)

- `mirrorShade(op, doc, state, shadeCell, seed, sx, sy, dx, dy)` decides the destination shade.
  - Copy the source shade for `put`, `stamp`, `place`, `tone`, `step`, flat shades, and `shape` with `light: "none"`.
  - `rect`/`ellipse` with `sphere` or `lightShift`: use the source pixel's shape normal with `nx` flipped and `ny` unchanged, and sample noise at the destination. A `sphere` with explicit `cx` uses a mirrored `cx`, which gives the same flipped normal. The material is resolved with `v2Material`, so a `$slot` material works.
  - `shape` with default `light: "topLeft"` and no `tone`/`shade`: SDF gradient at the source pixel with `gx` flipped, then the same `LIGHT` and banding as the source paint.
  - `shape` with a `sphere` or `lightShift` shade: source box normal with `nx` flipped, noise at the destination. A `sphere` with explicit `cx` uses the same mirrored `cx` as `rect`/`ellipse`.
  - Gradient re-evaluations count 4 SDF leaf evaluations per copied pixel against `SDF_MAX_EVALS`; over the cap -> `recipeOverBudget` `sdf evaluations exceeded 2097152`.
- `bakeRecipe` mirrors after every v2 op that painted: `shape` after `applyV2Op`, and `put`, `rect`, `ellipse`, `stamp`, `place` after the v1 loop. Skipped ops (hidden layer or failed `when`) and `base` are not mirrored. Mirroring runs before the op's written box is recorded.
- After colourise or finish, a v2 doc with `shadow: "auto"` sets `shadow` to `autoShadow(...)`. An explicit `shadow` array wins. A `base` at `ops[0]` does not supply its shadow when `shadow: "auto"`. v1 docs are unchanged.
- `src/art/recipe-validate.ts` is unchanged: the shared v2 grammar already accepts `mirrorX` and `shadow: "auto"` and refuses `mirrorX` with `stamp.flip` (`mirrorX conflicts with flip`) and `mirrorX` on `base` or `carve`.
- The input document is never mutated.

### 3. Tests and FLOOR

- `tests/art/a2-1e-mirror-shadow.test.ts` adds 7 tests: (1) foot axis maps columns `3, 4, 5` to `19, 20, 21`, `{ axis: "foot" }` equals `true`, canvas axis maps them to `18, 19, 20`, `mirrorX: false` equals no mirror, and an absent `foot` uses the default `foot[0]`; (2) mirroring the mirrored columns back around `12` restores them, `at: "hand_L"` with `mirrorX` owns columns `6` and `18` (not `17`), an op-id axis uses that op's box centre, and an empty axis op is `anchorEmpty "gone"`; (3) sphere ellipse (plain and explicit `cx`) and SDF circle keep the lighter pixels on the upper-left of both sides, and the source side equals the unmirrored bake; (4) `put`, `stamp`, `place`, `ellipse`, `shape` and `at` + `mirrorX`; (5) B1 body pixels with `shadow: "auto"` return `[["e", 0.1, -1, 6, 1.5]]`, also with an ink outline, pixels unchanged, explicit shadow wins, recipe `ground_pivot` `[10, 25]` gives `cx 2.1`, `cy 0`, empty bake gives `[]`; (6) inspect rgba equals bake rgba on mirror + sphere + finish + auto shadow, the input is unchanged, and v1 `moss-crate@1` golden `5c8bbaec...` stays; (7) rework regressions: `$armor` ellipse with `sphere` and `$armor` rect with `lightShift` plus `mirrorX` bake exactly like the resolved ramp `bark`; `stamp` `"01234"` at `x 10` across the axis equals stamp `"43210"`; `place` `"A...B"` at `x 10` across the axis equals `"B...A"`; `shape` circle at `c [6, 10]` with `light: "none"`, sphere `cx 5` and `mirrorX` equals the same circle plus a circle at `c [19, 10]` with sphere `cx 20`.
- Update `tests/FLOOR` from `1685` to `1692`.

## Out of scope / do not touch

- No document-level `mirrorX`, no `_L`/`_R` socket swap, no prop mirroring (CN-034 untouched).
- No Wave 3 features: normals, seamless tiles, autotiles, `cleanEdge`, `vary`.
- `src/art/recipe-validate.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts`, `src/art/bases.ts`, `src/art/recipe-finish.ts`, `src/art/recipe-inspect.ts` and `src/art/index.ts` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged; derived shadow data is returned, never written into projects.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins: `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

- The mirror axis default is the resolved recipe `foot[0]`, as CN-037 section 4 says, not a socket. With no `foot`, the v1 default `foot` applies.
- Re-light uses the source pixel's normal with the x component flipped, which is the mirrored surface normal at the destination. Evaluating the unmirrored shape at the destination would sample outside the shape.
- Where a mirrored copy lands on a pixel the same op already painted, the copy wins, as DSK 1.7 orders it.
- B1 expected shadow: the B1 master PNG without its outline pixels has its lowest body row at `y 25`, and the bottom 3 rows span `x 7..16`, so the ellipse is `["e", 0.1, -1, 6, 1.5]`. `bodyBase` paints 0 pixels, so the test paints those B1 body pixels with `put`. Including the outline row `y 26` would instead give `cy 0`, `rx 7`.
- `0.1` is stored as the floating value `(7 + 16) / 2 - 12 + 0.6`; tests compare it within `1e-9`.
- `src/art/recipe-v2-ops.ts` holds the re-light helper because the SDF lighting and shape paint rules live there. `src/art/recipe-validate.ts` needed no change.
- Rework after QA kit review: (1) `rect`/`ellipse` re-light resolves `$slot` materials; (2) `mirrorOwned` snapshots source pixel values before writing copies; (3) `shape` sphere re-light mirrors an explicit `cx`. The manual comparison for (3) places the second circle at `c [19, 10]`, because reflecting pixel columns `x -> 24 - x` moves a continuous centre `c` to `25 - c`; `cx 20` is `25 - 5`.
- This kit replaces the earlier `A2-1e r1` kit. The repo path stays `docs/maker/steps/step-a2-1e.md` and the branch stays `step/a2-1e-r1-chatA`.
- `step-size` is `345` counted lines (`+335 -10`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/sockets.ts` | update | 284 | `0e628726385faea20edfd8dea2cb72c94005fee4` |
| `src/art/recipe-bake.ts` | update | 226 | `e7f2bf9a25ffcc6730187b7a24679c43dca47663` |
| `src/art/recipe-v2-ops.ts` | update | 209 | `c2c31da4548a5097e40aad67469e5a6e742642fd` |
| `tests/art/a2-1e-mirror-shadow.test.ts` | new | 157 | `ff066a96c52408f8c0564559abaecf14a6785c00` |
| `tests/FLOOR` | update | 1 | `f245d2b6c8d0b322fd7345d3a39c0f87735d03a1` |

**Done means:**
- `bash scripts/step-size.sh 0047943d5d22f5eb3b36feb1bd71f624e3a8d6e8` <= `350` target, hard cap `400` (trial `345` changed lines, `+335 -10`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1692 pass / 0 fail`, `FLOOR 1692`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1e-mirror-shadow.test.ts tests/art/a2-1d-sockets.test.ts tests/recipe-parity.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 7/7 permanent pins unchanged (`tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`); `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` show no diff.
- Branch `step/a2-1e-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `b1648ef0` on `0047943d`; full diff)

```diff
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index ec95258..e7f2bf9 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -2,8 +2,8 @@ import { BASES } from "./bases.ts";
 import { at, clamp, fbm, sphere, vnoise } from "./blocks.ts";
 import { PALETTE, ramp } from "./palette.ts";
 import { colourise, type Shadow, type Sprite, type Tile } from "./sprite.ts";
-import { applyV2Op, resolveV2Mats, v2ShadowAuto, type V2State } from "./recipe-v2-ops.ts";
-import { placeAt, registerAnchors, resolveAt, writtenBox, type AnchorBook } from "./sockets.ts";
+import { applyV2Op, mirrorOverEvals, mirrorShade, resolveV2Mats, v2ShadowAuto, type V2State } from "./recipe-v2-ops.ts";
+import { autoShadow, mirrorAxis, mirrorOwned, placeAt, registerAnchors, resolveAt, shadowPivot, writtenBox, type AnchorBook } from "./sockets.ts";
 import { finishV2, v2FinishWanted } from "./recipe-finish.ts";
 import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
 export type RecipeParamValues = Readonly<Record<string, string | number | boolean>>;
@@ -101,7 +101,12 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
       if (r === "skip") return true;
       if (r !== "v1") {
         writes = v2s.writes;
-        return r === null ? true : r;
+        if (r !== null) {
+          return r;
+        }
+        const m = mirrorNow(placed);
+        writes = v2s.writes;
+        return m === null ? true : m;
       }
       op = resolveV2Mats(placed, v2doc) as ArtRecipeOp;
     }
@@ -123,7 +128,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     }
     if (op.op === "put") {
       const st = op.step !== undefined ? op.step : op.shade !== undefined ? -1 : ZERO_STEP, sv = op.shade !== undefined ? op.shade : 0;
-      return op.points.every(([px, py]) => putPx(px, py, op.mat, st, sv));
+      return op.points.every(([px, py]) => putPx(px, py, op.mat, st, sv)) ? mirrorNow(placed) : false;
     }
     if (op.op === "rect") {
       const ry0 = Math.max(op.y, 0), ry1 = Math.min(op.y + op.h, h), rx0 = Math.max(op.x, 0), rx1 = Math.min(op.x + op.w, w);
@@ -133,7 +138,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
           if (!putPx(x, y, op.mat, st, sv)) return false;
         }
       }
-      return true;
+      return mirrorNow(placed);
     }
     if (op.op === "ellipse") {
       const ey0 = Math.max(Math.floor(op.cy - op.ry), 0), ey1 = Math.min(Math.ceil(op.cy + op.ry), h - 1), ex0 = Math.max(Math.floor(op.cx - op.rx), 0), ex1 = Math.min(Math.ceil(op.cx + op.rx), w - 1);
@@ -145,7 +150,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
           if (!putPx(x, y, op.mat, st, sv)) return false;
         }
       }
-      return true;
+      return mirrorNow(placed);
     }
     if (op.op === "stamp") {
       const top = ramp(op.mat).length - 1, shift = op.shift === undefined ? 0 : op.shift;
@@ -156,7 +161,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
           if (ch !== "." && ch !== " " && !putPx(op.x + i, op.y + j, op.mat, clamp(Number(ch) + shift, 0, top), 0)) return false;
         }
       }
-      return true;
+      return mirrorNow(placed);
     }
     const keepSet = op.keep === undefined ? null : new Set(op.keep);
     for (let j = 0; j < op.rows.length; j++) {
@@ -169,7 +174,33 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
         if (!putPx(px, py, entry.mat, entry.step, 0)) return false;
       }
     }
-    return true;
+    return mirrorNow(placed);
+  };
+  const mirrorNow = (placed: unknown): boolean | RecipeFail => {
+    if (!v2 || book === null || typeof placed !== "object" || placed === null) {
+      return true;
+    }
+    const axis = mirrorAxis(placed as Record<string, unknown>, curOp, book, foot);
+    if (!axis.ok) {
+      return axis;
+    }
+    if (axis.a === null) {
+      return true;
+    }
+    const budget = { writes };
+    let over = false;
+    const relight = (sx: number, sy: number, dx: number, dy: number): readonly [number, number] | null => {
+      const lit = mirrorShade(placed as Record<string, unknown>, v2doc, v2s, shadeCell, seed, sx, sy, dx, dy);
+      over = over || mirrorOverEvals(lit);
+      return lit;
+    };
+    const m = mirrorOwned({ w, h, mat, step, sh, nolin, ownLayer, owner, sink }, curOp, axis.a, relight, budget);
+    writes = budget.writes;
+    v2s.writes = writes;
+    if (over) {
+      return { ok: false, code: "recipeOverBudget", reason: "sdf evaluations exceeded 2097152" };
+    }
+    return m === null ? true : m;
   };
   for (let oi = 0; oi < recipe.ops.length; oi++) {
     if (sink !== undefined) {
@@ -188,5 +219,8 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     }
   }
   const sprite: Sprite = { w, h, foot, mat, step, sh, nolin }, rgba = v2 && v2FinishWanted(v2doc, recipe.ops) ? finishV2(sprite, v2doc, recipe.ops, owner, seed) : colourise(sprite);
+  if (v2 && v2ShadowAuto(recipe.shadow) && book !== null) {
+    shadow = autoShadow(mat, w, shadowPivot(book, foot));
+  }
   return { ok: true, baked: { w, h, rgba, foot, k, shadow, warnings } };
 }
diff --git a/src/art/recipe-v2-ops.ts b/src/art/recipe-v2-ops.ts
index 9bcde69..c2c31da 100644
--- a/src/art/recipe-v2-ops.ts
+++ b/src/art/recipe-v2-ops.ts
@@ -162,3 +162,48 @@ export function resolveV2Mats(raw: unknown, doc: Obj): unknown {
   return out;
 }
 export const v2ShadowAuto = (s: unknown): boolean => s === "auto";
+const GRAD_EVALS = 4;
+/** Shade of a mirrored copy at destination (dx, dy), recomputed so the top-left light stays put (DSK 1.7). null = copy the source shade (tone, step, flat, stamp, place, light none). Sphere and lightShift use the source pixel's shape normal with nx flipped; SDF lighting uses the source gradient with gx flipped. Noise is sampled at the destination. */
+export function mirrorShade(op: Obj, doc: Obj, st: V2State, shadeAt: ShadeFn, seed: number, sx: number, sy: number, dx: number, dy: number): readonly [number, number] | null {
+  const kind = op["op"], s = op["shade"];
+  if (kind === "shape") {
+    if (typeof op["tone"] === "string" || isObj(s) || op["light"] === "none") {
+      if (!isObj(s) || typeof op["tone"] === "string" || s["kind"] === "flat") {
+        return null;
+      }
+    }
+    const [bx, by, bw, bh] = evalBox(op), mat = v2Material(op["mat"], doc), px = sx + SDF_LIMITS.centre, py = sy + SDF_LIMITS.centre;
+    if (isObj(s)) {
+      const nx = ONE - ((px - bx) / bw) * TWO, ny = ((py - by) / bh) * TWO - ONE, lit: Obj = { ...s };
+      if (s["kind"] === "sphere" && typeof s["cx"] === "number") {
+        lit["cx"] = dx + SDF_LIMITS.centre + (px - s["cx"]);
+      }
+      return shadeAt(lit as ArtRecipeShade, mat, dx + SDF_LIMITS.centre, dy + SDF_LIMITS.centre, nx, ny, seed);
+    }
+    st.evals += GRAD_EVALS * countSdfLeaves(op["tree"]);
+    if (st.evals > SDF_LIMITS.maxEvals) {
+      return [OVER_EVALS_STEP, ZERO];
+    }
+    return [litStepMirrored(op["tree"], px, py, ramp(mat).length), ZERO];
+  }
+  if ((kind !== "rect" && kind !== "ellipse") || typeof op["tone"] === "string" || !isObj(s) || s["kind"] === "flat") {
+    return null;
+  }
+  const px = sx + SDF_LIMITS.centre, py = sy + SDF_LIMITS.centre;
+  const nx = kind === "rect" ? ONE - (((sx - num(op["x"])) + SDF_LIMITS.centre) / num(op["w"])) * TWO : -((px - num(op["cx"])) / num(op["rx"]));
+  const ny = kind === "rect" ? (((sy - num(op["y"])) + SDF_LIMITS.centre) / num(op["h"])) * TWO - ONE : (py - num(op["cy"])) / num(op["ry"]);
+  const lit: Obj = { ...s };
+  if (s["kind"] === "sphere" && typeof s["cx"] === "number") {
+    lit["cx"] = dx + SDF_LIMITS.centre + (px - s["cx"]);
+  }
+  return shadeAt(lit as ArtRecipeShade, v2Material(op["mat"], doc), dx + SDF_LIMITS.centre, dy + SDF_LIMITS.centre, nx, ny, seed);
+}
+const OVER_EVALS_STEP = -2;
+export const mirrorOverEvals = (v: readonly [number, number] | null): boolean => v !== null && v[ZERO] === OVER_EVALS_STEP;
+function litStepMirrored(tree: unknown, px: number, py: number, n: number): number {
+  const g = V2_DEFAULTS.gradStep;
+  const gx = sdfEval(tree, px - g, py, false) - sdfEval(tree, px + g, py, false), gy = sdfEval(tree, px, py + g, false) - sdfEval(tree, px, py - g, false);
+  const nz = Math.sqrt(Math.max(ZERO, ONE - gx * gx - gy * gy)), len = Math.sqrt(gx * gx + gy * gy + nz * nz);
+  const t = len > ZERO ? V2_DEFAULTS.flatShade + V2_DEFAULTS.flatShade * (gx * at(LIGHT, ZERO) + gy * at(LIGHT, ONE) + nz * at(LIGHT, TWO)) / len : V2_DEFAULTS.flatShade;
+  return band(t, n);
+}
diff --git a/src/art/sockets.ts b/src/art/sockets.ts
index f6bf86b..0e62872 100644
--- a/src/art/sockets.ts
+++ b/src/art/sockets.ts
@@ -1,5 +1,5 @@
 import { RECIPE_V2_BODY_BASES } from "../types/art-recipe-v2-grammar.ts";
-import type { RecipeFail } from "./recipe-validate.ts";
+import { RECIPE_MAX_WRITES, type RecipeFail } from "./recipe-validate.ts";
 /** Inclusive pixel box [x0, y0, x1, y1]. null means the named op registered an empty entry. */
 export type AnchorBox = readonly [number, number, number, number];
 export type AnchorPoint = readonly [number, number];
@@ -193,3 +193,92 @@ export function writtenBox(owner: Int16Array, before: Int16Array | null, op: num
   }
   return x1 < ZERO ? null : [x0, y0, x1, y1];
 }
+export const SHADOW_AUTO_FOOT_ROWS = 3;
+export const SHADOW_AUTO_DX = 0.6;
+export const SHADOW_AUTO_RY = 1.5;
+export const MIRROR_AXIS_FOOT = "foot";
+export const MIRROR_AXIS_CANVAS = "canvas";
+type ShadowEllipse = readonly ["e", number, number, number, number];
+/** Mirror axis A for one op: true or axis "foot" = foot[0]; "canvas" = (w - 1) / 2; an earlier op id = centre x of that op's written box. null = no mirror. */
+export function mirrorAxis(op: Obj, index: number, book: AnchorBook, foot: readonly [number, number]): { readonly ok: true; readonly a: number | null } | RecipeFail {
+  const m = op["mirrorX"], kind = op["op"];
+  if (m === undefined || m === false || kind === "base" || kind === "carve") {
+    return { ok: true, a: null };
+  }
+  const axis = isObj(m) && typeof m["axis"] === "string" ? m["axis"] : MIRROR_AXIS_FOOT;
+  if (axis === MIRROR_AXIS_FOOT) {
+    return { ok: true, a: foot[ZERO] };
+  }
+  if (axis === MIRROR_AXIS_CANVAS) {
+    return { ok: true, a: (book.w - ONE) / TWO };
+  }
+  const idAt = book.ids.get(axis);
+  if (idAt !== undefined && idAt >= index) {
+    return fail("anchorForwardRef");
+  }
+  if (idAt === undefined) {
+    return fail(`unknown anchor target "${axis}"`);
+  }
+  const box = book.boxes.get(axis);
+  if (box === undefined || box === null) {
+    return fail(`anchorEmpty "${axis}"`);
+  }
+  return { ok: true, a: (box[ZERO] + box[TWO]) / TWO };
+}
+export type MirrorGrids = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[]; readonly ownLayer: (string | null)[]; readonly owner: Int16Array; readonly sink: { wrote(i: number): void } | undefined };
+type MirrorSrc = { readonly i: number; readonly mat: string | null; readonly step: number; readonly sh: number; readonly nolin: boolean; readonly layer: string | null };
+export type MirrorShade = (sx: number, sy: number, dx: number, dy: number) => readonly [number, number] | null;
+/** Copies each pixel this op wrote and still owns to x' = 2A - x (DSK 1.7). relight null keeps the copied shade (tone, step, flat); otherwise the shade is recomputed for the destination. Copies count as writes. Source values are snapshotted first, so a copy that lands on another owned pixel never feeds a later copy. */
+export function mirrorOwned(g: MirrorGrids, op: number, a: number, relight: MirrorShade, budget: { writes: number }): RecipeFail | null {
+  const src: MirrorSrc[] = [];
+  for (let i = ZERO; i < g.owner.length; i++) {
+    if (g.owner[i] === op) {
+      src.push({ i, mat: g.mat[i] ?? null, step: g.step[i] ?? -ONE, sh: g.sh[i] ?? ZERO, nolin: g.nolin[i] ?? false, layer: g.ownLayer[i] ?? null });
+    }
+  }
+  for (const p of src) {
+    const x = p.i % g.w, y = Math.floor(p.i / g.w), mx = TWO * a - x;
+    if (mx === x || mx < ZERO || mx >= g.w) {
+      continue;
+    }
+    budget.writes += ONE;
+    if (budget.writes > RECIPE_MAX_WRITES) {
+      return { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" };
+    }
+    const j = y * g.w + mx, lit = relight(x, y, mx, y);
+    g.mat[j] = p.mat;
+    g.step[j] = lit === null ? p.step : lit[ZERO];
+    g.sh[j] = lit === null ? p.sh : lit[ONE];
+    g.nolin[j] = p.nolin;
+    g.ownLayer[j] = p.layer;
+    g.owner[j] = op;
+    if (g.sink !== undefined) {
+      g.sink.wrote(j);
+    }
+  }
+  return null;
+}
+/** shadow: "auto" (DSK 1.9): one CN-030 ellipse from the pre-outline material grid. pivot = recipe ground_pivot, else bodyBase ground_pivot, else foot. */
+export function autoShadow(mat: readonly (string | null)[], w: number, pivot: AnchorPoint): readonly ShadowEllipse[] {
+  let y1 = -ONE;
+  for (let i = mat.length - ONE; i >= ZERO && y1 < ZERO; i--) {
+    if (mat[i] !== null && mat[i] !== undefined) {
+      y1 = Math.floor(i / w);
+    }
+  }
+  if (y1 < ZERO) {
+    return [];
+  }
+  let xa = w, xb = -ONE;
+  for (let y = Math.max(y1 - SHADOW_AUTO_FOOT_ROWS + ONE, ZERO); y <= y1; y++) {
+    for (let x = ZERO; x < w; x++) {
+      const m = mat[y * w + x];
+      if (m !== null && m !== undefined) {
+        xa = Math.min(xa, x);
+        xb = Math.max(xb, x);
+      }
+    }
+  }
+  return [["e", (xa + xb) / TWO - pivot[ZERO] + SHADOW_AUTO_DX, y1 - pivot[ONE], (xb - xa + ONE) / TWO + ONE, SHADOW_AUTO_RY]];
+}
+export const shadowPivot = (book: AnchorBook, foot: readonly [number, number]): AnchorPoint => own(book.sockets, "ground_pivot") ?? foot;
diff --git a/tests/FLOOR b/tests/FLOOR
index e41cd7a..f245d2b 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1685
+1692
diff --git a/tests/art/a2-1e-mirror-shadow.test.ts b/tests/art/a2-1e-mirror-shadow.test.ts
new file mode 100644
index 0000000..ff066a9
--- /dev/null
+++ b/tests/art/a2-1e-mirror-shadow.test.ts
@@ -0,0 +1,157 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { bakeRecipe, bakeRecipeInspect, type ArtRecipe } from "../../src/art/index.ts";
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", SEED = 0, TILE = 32, STRIDE = 4, CLEAR = 0, W = 24, H = 28;
+const B1_BODY: readonly (readonly [number, number])[] = [[10, 2], [11, 2], [12, 2], [13, 2], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3], [13, 3], [14, 3], [15, 3], [16, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 4], [4, 5], [5, 5], [18, 5], [19, 5], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [9, 7], [10, 7], [11, 7], [12, 7], [13, 7], [14, 7], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9], [13, 9], [14, 9], [15, 9], [6, 10], [7, 10], [8, 10], [10, 10], [11, 10], [12, 10], [13, 10], [15, 10], [16, 10], [17, 10], [5, 11], [6, 11], [7, 11], [8, 11], [10, 11], [11, 11], [12, 11], [13, 11], [15, 11], [16, 11], [17, 11], [18, 11], [5, 12], [6, 12], [7, 12], [8, 12], [10, 12], [11, 12], [12, 12], [13, 12], [15, 12], [16, 12], [17, 12], [18, 12], [5, 13], [6, 13], [7, 13], [10, 13], [11, 13], [12, 13], [13, 13], [16, 13], [17, 13], [18, 13], [5, 14], [6, 14], [10, 14], [11, 14], [12, 14], [13, 14], [17, 14], [18, 14], [5, 15], [6, 15], [10, 15], [11, 15], [12, 15], [13, 15], [17, 15], [18, 15], [9, 16], [10, 16], [11, 16], [12, 16], [13, 16], [14, 16], [8, 17], [9, 17], [10, 17], [11, 17], [12, 17], [13, 17], [14, 17], [15, 17], [7, 18], [8, 18], [9, 18], [10, 18], [11, 18], [12, 18], [13, 18], [14, 18], [15, 18], [16, 18], [7, 19], [8, 19], [9, 19], [10, 19], [11, 19], [12, 19], [13, 19], [14, 19], [15, 19], [16, 19], [7, 20], [8, 20], [9, 20], [10, 20], [13, 20], [14, 20], [15, 20], [16, 20], [7, 21], [8, 21], [9, 21], [14, 21], [15, 21], [16, 21], [8, 22], [9, 22], [14, 22], [15, 22], [8, 23], [9, 23], [14, 23], [15, 23], [8, 24], [9, 24], [14, 24], [15, 24], [7, 25], [8, 25], [9, 25], [14, 25], [15, 25], [16, 25]];
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+const same = (a: Uint8Array, b: Uint8Array): boolean => Buffer.from(a).equals(Buffer.from(b));
+const doc = (ops: readonly unknown[], extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "mirror-test", version: 1, name: "Mirror Test", size: { w: W, h: H }, foot: [12, 26], ops, ...extra });
+const baked = (d: unknown) => {
+  const b = bakeRecipe(d, undefined, SEED, TILE);
+  assert.equal(b.ok, true, JSON.stringify(b));
+  if (!b.ok) {
+    throw new Error("bake failed");
+  }
+  return b.baked;
+};
+const alphaAt = (rgba: Uint8Array, x: number, y: number, w: number = W): number => rgba[(y * w + x) * STRIDE + 3] ?? CLEAR;
+const lumAt = (rgba: Uint8Array, x: number, y: number): number => {
+  const i = (y * W + x) * STRIDE;
+  return (rgba[i] ?? CLEAR) + (rgba[i + 1] ?? CLEAR) + (rgba[i + 2] ?? CLEAR);
+};
+const cols = (d: unknown, y: number): number[] => {
+  const r = bakeRecipeInspect(d, undefined, SEED, TILE);
+  assert.equal(r.ok, true, JSON.stringify(r));
+  const out: number[] = [];
+  if (!r.ok) {
+    return out;
+  }
+  for (let x = 0; x < W; x++) {
+    if ((r.attribution.opIndex[y * W + x] ?? NO_OWNER) >= 0) {
+      out.push(x);
+    }
+  }
+  return out;
+};
+const FLAT = { kind: "flat", step: 2 }, NO_OWNER = -1, NO_SHADOW: readonly unknown[] = [], NO_NUM = 0;
+test("A2-1e mirrorX around foot[0] copies columns x to 24 - x, and canvas axis copies x to 23 - x", () => {
+  const plainDoc = doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT }]), plain = baked(plainDoc).rgba;
+  const footDoc = doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: true }]), foot = baked(footDoc).rgba;
+  const named = baked(doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: { axis: "foot" } }])).rgba;
+  const canvasDoc = doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: { axis: "canvas" } }]);
+  const off = baked(doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: false }])).rgba;
+  assert.deepEqual(cols(plainDoc, 5), [3, 4, 5]);
+  assert.deepEqual(cols(footDoc, 5), [3, 4, 5, 19, 20, 21]);
+  assert.equal(same(foot, named), true);
+  assert.deepEqual(cols(canvasDoc, 5), [3, 4, 5, 18, 19, 20]);
+  assert.equal(same(off, plain), true);
+  const noFoot = { ...doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT, mirrorX: true }]) };
+  delete noFoot["foot"];
+  assert.deepEqual(cols(noFoot, 5), [3, 4, 5, 19, 20, 21]);
+});
+test("A2-1e mirrorX twice is identity, and sockets keep their screen side (no _L/_R swap)", () => {
+  const once = cols(doc([{ op: "put", points: [[4, 8], [5, 8]], mat: "iron", step: 1, mirrorX: true }]), 8);
+  const twice = once.map((x) => 2 * 12 - x).sort((a, b) => a - b);
+  assert.deepEqual(once, [4, 5, 19, 20]);
+  assert.deepEqual(twice, [4, 5, 19, 20]);
+  const left = baked(doc([{ op: "put", at: "hand_L", points: [[0, 0]], mat: "iron", step: 1, mirrorX: true }], { bodyBase: "arbiter-v2b@1" })).rgba;
+  assert.equal(alphaAt(left, 6, 12) > CLEAR, true);
+  assert.equal(alphaAt(left, 18, 12) > CLEAR, true);
+  assert.deepEqual(cols(doc([{ op: "put", at: "hand_L", points: [[0, 0]], mat: "iron", step: 1, mirrorX: true }], { bodyBase: "arbiter-v2b@1" }), 12), [6, 18]);
+  const axisDoc = doc([{ op: "rect", id: "blk", x: 2, y: 4, w: 4, h: 2, mat: "crate", shade: FLAT }, { op: "put", points: [[3, 10]], mat: "iron", step: 1, mirrorX: { axis: "blk" } }]);
+  assert.deepEqual(cols(axisDoc, 10), [3, 4]);
+  const empty = bakeRecipe(doc([{ op: "rect", id: "gone", x: 2, y: 4, w: 2, h: 2, mat: "crate", shade: FLAT, when: { param: "show", eq: true } }, { op: "put", points: [[3, 10]], mat: "iron", step: 1, mirrorX: { axis: "gone" } }], { params: { show: { type: "bool", default: false } } }), undefined, SEED, TILE);
+  assert.equal(!empty.ok && empty.reason === "anchorEmpty \"gone\"", true, JSON.stringify(empty));
+});
+test("A2-1e mirrored sphere and SDF copies are re-lit, so the light stays top-left on both sides", () => {
+  const sph = baked(doc([{ op: "ellipse", cx: 8, cy: 14, rx: 3, ry: 6, mat: "steel", shade: { kind: "sphere" }, mirrorX: true }])).rgba;
+  assert.equal(lumAt(sph, 6, 12) > lumAt(sph, 10, 12), true);
+  assert.equal(lumAt(sph, 14, 12) > lumAt(sph, 18, 12), true);
+  const pin = baked(doc([{ op: "ellipse", cx: 8, cy: 14, rx: 3, ry: 6, mat: "steel", shade: { kind: "sphere", cx: 8, cy: 14, r: 3 }, mirrorX: true }])).rgba;
+  assert.equal(lumAt(pin, 6, 12) > lumAt(pin, 10, 12), true);
+  assert.equal(lumAt(pin, 14, 12) > lumAt(pin, 18, 12), true);
+  const sdf = baked(doc([{ op: "shape", tree: { kind: "circle", c: [8, 14], r: 4 }, mat: "steel", mirrorX: true }])).rgba;
+  assert.equal(lumAt(sdf, 6, 12) > lumAt(sdf, 10, 12), true);
+  assert.equal(lumAt(sdf, 14, 12) > lumAt(sdf, 18, 12), true);
+  const plain = baked(doc([{ op: "shape", tree: { kind: "circle", c: [8, 14], r: 4 }, mat: "steel" }])).rgba;
+  for (let y = 9; y <= 18; y++) {
+    for (let x = 3; x <= 12; x++) {
+      assert.equal(lumAt(sdf, x, y), lumAt(plain, x, y));
+    }
+  }
+});
+test("A2-1e mirrorX works on put, rect, ellipse, stamp, place and shape, and at places before mirroring", () => {
+  const putDoc = doc([{ op: "put", points: [[2, 3]], mat: "iron", step: 1, mirrorX: true }]);
+  assert.deepEqual(cols(putDoc, 3), [2, 22]);
+  const stampDoc = doc([{ op: "stamp", x: 2, y: 3, mat: "steel", rows: ["12"], mirrorX: true }]);
+  assert.deepEqual(cols(stampDoc, 3), [2, 3, 21, 22]);
+  const fill = { op: "rect", x: 0, y: 0, w: 24, h: 28, mat: "crate", shade: { kind: "flat", step: 3 } };
+  const place = baked(doc([fill, { op: "place", x: 2, y: 3, rows: ["1"], legend: { "1": { mat: "leaf", step: 5 } }, mirrorX: true }])).rgba;
+  const placeWant = baked(doc([fill, { op: "place", x: 2, y: 3, rows: ["1"], legend: { "1": { mat: "leaf", step: 5 } } }, { op: "place", x: 22, y: 3, rows: ["1"], legend: { "1": { mat: "leaf", step: 5 } } }])).rgba;
+  assert.equal(same(place, placeWant), true);
+  const ellDoc = doc([{ op: "ellipse", cx: 6, cy: 10, rx: 2, ry: 2, mat: "crate", shade: FLAT, mirrorX: true }]);
+  const ellWantDoc = doc([{ op: "ellipse", cx: 6, cy: 10, rx: 2, ry: 2, mat: "crate", shade: FLAT }, { op: "ellipse", cx: 18, cy: 10, rx: 2, ry: 2, mat: "crate", shade: FLAT }]);
+  assert.equal(cols(ellDoc, 10).length, cols(ellWantDoc, 10).length);
+  const atDoc = doc([{ op: "rect", at: "hand_L", w: 2, h: 2, mat: "crate", shade: FLAT, mirrorX: true }], { bodyBase: "arbiter-v2b@1" });
+  assert.deepEqual(cols(atDoc, 12), [6, 7, 17, 18]);
+  const shape = baked(doc([{ op: "shape", tree: { kind: "box", c: [5, 10], half: [1, 1] }, mat: "steel", tone: "mid", light: "none", mirrorX: true }])).rgba;
+  const shapeWant = baked(doc([{ op: "shape", tree: { kind: "box", c: [5, 10], half: [1, 1] }, mat: "steel", tone: "mid", light: "none" }, { op: "shape", tree: { kind: "box", c: [20, 10], half: [1, 1] }, mat: "steel", tone: "mid", light: "none" }])).rgba;
+  assert.equal(same(shape, shapeWant), true);
+  const carveDoc = doc([fill, { op: "carve", mask: { kind: "rect", x: 2, y: 3, w: 2, h: 1 } }]);
+  assert.deepEqual(cols(carveDoc, 3).includes(2), false);
+});
+test("A2-1e shadow auto matches B1 and respects explicit shadow, empty bake and ground_pivot", () => {
+  const b1 = doc([{ op: "put", points: B1_BODY, mat: "skin", step: 2 }], { bodyBase: "arbiter-v2b@1", shadow: "auto" });
+  const b1baked = baked(b1);
+  assert.equal(b1baked.shadow.length, 1);
+  const e: readonly unknown[] = b1baked.shadow[0] ?? NO_SHADOW;
+  assert.equal(e[0], "e");
+  assert.equal(Math.abs(Number(e[1] ?? NO_NUM) - 0.1) < 1e-9, true);
+  assert.deepEqual([e[2], e[3], e[4]], [-1, 6, 1.5]);
+  const ink = baked({ ...b1, finish: { outline: "ink" } });
+  assert.deepEqual(ink.shadow, b1baked.shadow);
+  const noShadowPixels = baked({ ...b1, shadow: undefined });
+  assert.equal(same(b1baked.rgba, noShadowPixels.rgba), true);
+  const explicit = baked({ ...b1, shadow: [["e", 0, 1, 7, 3]] });
+  assert.deepEqual(explicit.shadow, [["e", 0, 1, 7, 3]]);
+  const moved = baked({ ...b1, sockets: { ground_pivot: [10, 25] } });
+  const m: readonly unknown[] = moved.shadow[0] ?? NO_SHADOW;
+  assert.equal(Math.abs(Number(m[1] ?? NO_NUM) - 2.1) < 1e-9, true);
+  assert.deepEqual([m[2], m[3], m[4]], [0, 6, 1.5]);
+  const empty = baked(doc([{ op: "rect", x: 1, y: 1, w: 2, h: 2, mat: "crate", shade: FLAT, when: { param: "show", eq: true } }], { params: { show: { type: "bool", default: false } }, shadow: "auto" }));
+  assert.deepEqual(empty.shadow, []);
+  const plainV2 = baked(doc([{ op: "rect", x: 3, y: 5, w: 3, h: 2, mat: "crate", shade: FLAT }]));
+  assert.deepEqual(plainV2.shadow, []);
+});
+test("A2-1e inspect rgba matches bake rgba, input is not mutated, and v1 moss-crate golden stays", () => {
+  const rich = doc([{ op: "shape", id: "leg", tree: { kind: "capsule", a: [10, 19], b: [10, 25], r: 1.6 }, mat: "steel", mirrorX: true }, { op: "ellipse", cx: 8, cy: 8, rx: 3, ry: 3, mat: "skin", shade: { kind: "sphere" }, mirrorX: true }], { bodyBase: "arbiter-v2b@1", finish: { selout: true, ao: { radius: 1 }, outline: "tinted" }, shadow: "auto" });
+  const before = JSON.stringify(rich);
+  const b = bakeRecipe(rich, undefined, SEED, TILE);
+  const ins = bakeRecipeInspect(rich, undefined, SEED, TILE);
+  assert.equal(b.ok && ins.ok && same(b.baked.rgba, ins.baked.rgba), true);
+  assert.equal(JSON.stringify(rich), before);
+  assert.equal(b.ok && b.baked.shadow.length === 1, true);
+  const moss = bakeRecipe(MOSS, undefined, SEED, TILE);
+  assert.equal(moss.ok && sha(moss.baked.rgba) === MOSS_SHA, true);
+});
+test("A2-1e rework: slot materials, ops spanning the axis, and shape sphere cx mirror correctly", () => {
+  const slotEllipse = doc([{ op: "ellipse", mat: "$armor", cx: 6, cy: 10, rx: 3, ry: 3, shade: { kind: "sphere" }, mirrorX: true }], { materials: { armor: "bark" } });
+  const rampEllipse = doc([{ op: "ellipse", mat: "bark", cx: 6, cy: 10, rx: 3, ry: 3, shade: { kind: "sphere" }, mirrorX: true }]);
+  assert.equal(same(baked(slotEllipse).rgba, baked(rampEllipse).rgba), true);
+  const slotRect = doc([{ op: "rect", mat: "$armor", x: 3, y: 8, w: 5, h: 5, shade: { kind: "lightShift", base: 2, delta: 1 }, mirrorX: true }], { materials: { armor: "bark" } });
+  const rampRect = doc([{ op: "rect", mat: "bark", x: 3, y: 8, w: 5, h: 5, shade: { kind: "lightShift", base: 2, delta: 1 }, mirrorX: true }]);
+  assert.equal(same(baked(slotRect).rgba, baked(rampRect).rgba), true);
+  const stamp = baked(doc([{ op: "stamp", mat: "wall", x: 10, y: 5, rows: ["01234"], mirrorX: true }])).rgba;
+  assert.equal(same(stamp, baked(doc([{ op: "stamp", mat: "wall", x: 10, y: 5, rows: ["43210"] }])).rgba), true);
+  const fill = { op: "rect", x: 0, y: 0, w: 24, h: 28, mat: "crate", shade: { kind: "flat", step: 3 } };
+  const legend = { A: { mat: "bark", step: 2 }, B: { mat: "dirt", step: 2 } };
+  const place = baked(doc([fill, { op: "place", x: 10, y: 5, legend, rows: ["A...B"], mirrorX: true }])).rgba;
+  assert.equal(same(place, baked(doc([fill, { op: "place", x: 10, y: 5, legend, rows: ["B...A"] }])).rgba), true);
+  const sph = { kind: "sphere", cx: 5, cy: 9, r: 3 }, body = { materials: { body: "skin" } };
+  const shape = baked(doc([{ op: "shape", mat: "$body", tree: { kind: "circle", c: [6, 10], r: 3 }, light: "none", shade: sph, mirrorX: true }], body)).rgba;
+  const shapeWant = baked(doc([{ op: "shape", mat: "$body", tree: { kind: "circle", c: [6, 10], r: 3 }, light: "none", shade: sph }, { op: "shape", mat: "$body", tree: { kind: "circle", c: [19, 10], r: 3 }, light: "none", shade: { kind: "sphere", cx: 20, cy: 9, r: 3 } }], body)).rgba;
+  assert.equal(same(shape, shapeWant), true);
+});
```
