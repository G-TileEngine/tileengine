# Step A2-1j r1: cleanEdge rotation + fx-look

- **Step id:** `step-a2-1j` (Phase 1c.2 Wave 2 Step `A2-1j r1`, `cleanEdge` rotation + `fx-look`, 10th of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1j-r1-chatA`
- **Hand-back:** `handback/step-a2-1j/r1/HANDBACK.md`
- **Base:** `origin/main` `34ef47dbbe755dde94ea0370ec8e87aeee3f52e4` (`FLOOR 1714`), or the docs-only commit that added `docs/maker/steps/step-a2-1j.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1j.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add `cleanEdgeRotate` to `src/art/clean-edge.ts`, export it from `src/art/index.ts`, and add the look tag `c<n>` in `src/runtime/render/fx-look.ts` beside `r<n>` and `n<n>`. Follow `art-recipe-v2-bake-sketchbook-arch.md` lines 77, 91, 303, 305 and 307, slice row 365, and test plan line 396. Bump `tests/FLOOR` from `1714` to `1723` (8 new tests in `tests/art/a2-1j-clean-edge-rotate.test.ts` and 1 new test in `tests/runtime/render/render-core.test.ts`).

Scope: `src/art/clean-edge.ts`, `src/art/index.ts`, `src/runtime/render/fx-look.ts`, `tests/art/a2-1j-clean-edge-rotate.test.ts`, `tests/runtime/render/render-core.test.ts`, `tests/tools/pause3-release-export.test.ts`, and `tests/FLOOR`. The rest of `src/runtime/` stays off limits. No one-line export elsewhere is required, because `src/runtime/render/index.ts` already re-exports `fx-look.ts`.

### 1. Import-free `clean-edge.ts` (EA ruling A2-1j-R1)

- Remove the imports of `clamp` and `RECIPE_MAX_DIM`. Add local `CLEAN_EDGE_MAX_DIM = 256`, with a comment saying it equals `RECIPE_MAX_DIM`, and a local `clamp`. Tests assert `CLEAN_EDGE_MAX_DIM === RECIPE_MAX_DIM`.
- A2-1i output pixels stay unchanged. The trial compared `cleanEdgeUpscale` and `portraitPixels` against the base module at 2x, 3x and 4x and they matched.
- `src/runtime/render/fx-look.ts` imports only `../../art/clean-edge.ts`. Importing `src/art/index.ts` would pull `palette.json`, which the device-page bundler cannot load.

### 2. `cleanEdgeRotate` (spec line 303)

- `cleanEdgeRotate(src, degrees, scale = CLEAN_EDGE_ROTATE_DEFAULT_SCALE, options?)`.
- Non-finite `degrees` throws `RangeError`. `cleanEdgeUpscale` refuses bad scale and sources outside `1..CLEAN_EDGE_MAX_DIM`.
- Default `scale` is `3`, matching `LOOK.up` for `r<n>`.
- Let `side = Math.ceil(Math.hypot(src.w, src.h))`. By default the output is the centred art-resolution square `side x side`, the same box `r<n>` uses. The pivot is the source centre, mapped to the output centre. Sampling is nearest, in the upscaled grid, with the same inverse map as `r<n>`: source x uses `cos * dx + sin * dy`, source y uses `-sin * dx + cos * dy`.
- `options.keepUpscaled = true` returns `(side * scale) x (side * scale)`. At 0 degrees, the centred upscaled image equals `cleanEdgeUpscale`.
- If `keepUpscaled` is true and `side * scale > CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE` (1024), throw `RangeError` before allocating. The default output is not subject to this extra cap.
- Export `cleanEdgeCanRotate(src, degrees, scale = 3)` and `CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE` from `src/art/clean-edge.ts` and `src/art/index.ts`. The predicate returns whether `cleanEdgeRotate` accepts that input with the default output size. It reuses `validateInput` and checks that the angle is finite. Invalid input returns false; unrelated errors are rethrown.
- Multiples of 90 degrees use exact cosine and sine, so 0 and 90 degrees do not drift by a floating-point index.
- Every output pixel is copied from the upscaled image, or left transparent. No new blended colours.
- The call allocates the upscaled buffer inside `cleanEdgeUpscale` and one returned output buffer. The upscaled buffer is temporary.

### 3. `c<n>` in `fx-look.ts` (spec line 305)

- `.dependency-cruiser.cjs` rule `only-runtime-editor-import-art` permits runtime to import `src/art`. `scripts/check-law.sh` has no rule against that import.
- `lookBox` and `lookSize` treat `c<n>` like `r<n>`.
- `lookPixels` accepts `c<n>` and applies `tn#`, `hw:` and `ol#` in the same order as `r<n>`.
- `c<n>` calls `cleanEdgeRotate` at `LOOK.up = 3`, with degrees `n * 22.5`.
- For every `c<n>`, `turned` calls `cleanEdgeCanRotate`. If it returns false, `turned` uses the `scale3x` rotation path instead of throwing. This covers non-integer dimensions, dimensions outside `1..CLEAN_EDGE_MAX_DIM`, a pixel buffer that is not a byte array or whose length is not `w * h * 4`, and a non-finite angle from an absurdly long digit string.
- `turnTag(deg, lite, clean = false)` returns `c<n>` only when `clean` is true and `lite` is false. `pieceLook` still calls `turnTag(angle, lite)`, so no existing caller emits `c<n>`.
- `r<n>` and `n<n>` pixels stay byte-identical. The cache stays within `LOOK.cacheBytes`.

### 4. Test allowlists (EA ruling A2-1j-R1)

- `tests/runtime/render/render-core.test.ts`: allow `../../art/clean-edge.ts` only when the file is `fx-look.ts`. Add one test that `src/art/clean-edge.ts` has no imports and passes the same banned-identifier check.
- `tests/tools/pause3-release-export.test.ts`: exempt exactly `src/art/clean-edge.js` from `interpreter()`. Every other `src/art/` file stays forbidden. Update the two test titles so they say that `src/art/clean-edge.js` is allowed.

### 5. Tests and FLOOR

`tests/art/a2-1j-clean-edge-rotate.test.ts` adds 8 tests:

1. Rotation keeps alpha crisp: every output pixel is an exact pixel of the upscaled image, at 2x/3x/4x, several angles, both output sizes.
2. 0 degrees with `keepUpscaled` equals the upscale, and 90 degrees is exact.
3. Sizes, `CLEAN_EDGE_MAX_DIM === RECIPE_MAX_DIM`, refusals, determinism and input immutability.
4. `c<n>` matches `cleanEdgeRotate`, `lookBox` equals `r<n>`, tags combine like `r<n>`, and an oversize source does not throw.
5. Base `r`/`n` golden hashes and the v1 `moss-crate@1` golden stay unchanged.
6. `c<n>` bakes stay within `LOOK.cacheBytes`.
7. Refused inputs fall back to `r<n>` `scale3x`: short, long and non-byte buffers, an oversize source, and a 400-digit tag through `lookPixels`. Fractional dimensions are checked through `cleanEdgeCanRotate` and `cleanEdgeRotate`, because a look id can only name integer dimensions.
8. `keepUpscaled` accepts 181×181 at 4× (1024×1024) and refuses 182×182 at 4× and 256×256 at 3×; a smaller scale and the default output still work.

## Out of scope / do not touch

- No edits in `src/runtime/` except `src/runtime/render/fx-look.ts`.
- Do not switch existing callers from `r<n>` to `c<n>`.
- Dialogue box UI is out of scope.
- No schema change. Zero edits to `src/types/`, `src/project/`.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

### EA ruling A2-1j-R1

- `src/art/clean-edge.ts` becomes import-free. Local `CLEAN_EDGE_MAX_DIM = 256`, asserted equal to `RECIPE_MAX_DIM`, and a local clamp. A2-1i output pixels stay unchanged.
- `fx-look.ts` imports only `../../art/clean-edge.ts`.
- `render-core.test.ts` allows that one import from `fx-look.ts` only, and asserts that `clean-edge.ts` has no imports and passes the banned-identifier check.
- `pause3-release-export.test.ts` exempts exactly `src/art/clean-edge.js`. The Pause3 rule keeps the recipe interpreter out of exported games. `clean-edge.ts` is a pure pixel kernel with no recipe, palette or I/O. Spec lines 91 and 305 already allow `fx-look.ts` to call `cleanEdge`.
- This keeps `c<n>` the same in Test and in the exported game. No pin edits and no `tools/` edits.

### Named constants and design choices

- `CLEAN_EDGE_MAX_DIM = 256`: local copy of `RECIPE_MAX_DIM`.
- `CLEAN_EDGE_ROTATE_DEFAULT_SCALE = 3`: matches `LOOK.up`.
- `CLEAN_EDGE_KEEP_UPSCALED_DEFAULT = false`: default output is the art-resolution square used by `r<n>`.
- **Output size and pivot:** centred square `ceil(hypot(w, h))`, same as `r<n>`. Optional `keepUpscaled` keeps `side * scale`.
- **Cost:** in this Node trial, `cleanEdgeRotate` averaged about 1.9 ms for a 32x32 source at 3x, about 48 ms for 256x256 at 3x, and about 53 ms for 256x256 at 4x. Each source pixel allocates a cuts array. `c<n>` uses 3x and the result is cached.
- **Fallback for refused `c<n>`:** one exported predicate, `cleanEdgeCanRotate`, reuses the validator used by `cleanEdgeUpscale` and `cleanEdgeRotate` and returns false on `RangeError`. `turned` falls back to the `scale3x` rotation path whenever it is false.
- **Memory cap for `keepUpscaled`:** named cap `CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE = CLEAN_EDGE_MAX_DIM * CLEAN_EDGE_MAX_SCALE = 1024`. An oversized request throws `RangeError` before allocating. 1024×1024×4 = 4,194,304 bytes (4 MiB), the largest output of `cleanEdgeUpscale`. Without the cap, 256×256 at 4× would return 1452×1452×4 = 8,433,216 bytes (about 8.04 MiB).
- **Reason for an absolute cap:** it keeps small sprites usable at 2×, 3× and 4×. A per-input limit of 4× the input side would refuse every 4× `keepUpscaled` request and the 8×8 blade at 3×. Accepted `keepUpscaled` outputs can still exceed 4× their own input side from spec line 400: about 5.7× for large square images at 4×, and at most 8× for a 1×1 source at 4× (8×8, 256 bytes) because of ceiling. This is the one exception. The `fx-look.ts` `c<n>` path never uses `keepUpscaled`.
- **How `c<n>` is produced:** only `turnTag(..., true)`. No runtime caller emits `c<n>` yet.
- **Exact right angles:** 0, 90, 180 and 270 degrees use exact cosine and sine.
- **Size:** EA trial against base `34ef47dbbe755dde94ea0370ec8e87aeee3f52e4` is `346` changed lines (`+331 -15`), under the `350` target and the `400` hard cap.

### Compact Wave 2 closeout

| Item | Status |
| --- | --- |
| DSK-v2; A2-1a through A2-1i | Shipped |
| 5.1 SDF primitives, combinators, `shape`, `carve`, distance shading, hard coverage, write and evaluation budgets, 24×28 to 256 HD | Shipped (A2-1a, A2-1b) |
| v2 finish wiring: sel-out, AO, dither, textures | Shipped (A2-1c) |
| 5.2 sockets, anchors, `bodyBase` B1–B4, `mirrorX`, `shadow: "auto"` | Shipped (A2-1d, A2-1e) |
| 5.3 normal map generation and output | Shipped (A2-1f) |
| Normal-map consumers | Parked: Sketchbook and export tools later; lighting in Wave 3; normal PNG export awaits DSK/export decision |
| 5.4 seamless tiles, variants, 16/47 autotiles, seam lint | Shipped (A2-1g, A2-1h) |
| 5.5 `cleanEdgeUpscale`, `portraitPixels` and its dialogue hook export | Shipped (A2-1i) |
| 5.5 `cleanEdgeRotate`, `c<n>`, fallback and rotation tests | This slice (A2-1j) |
| 8.1 Wave 2 tests and laws | Shipped; rotation and fallback checks in this slice |
| 8.2 memory budgets, runtime play path, cache limits, Canvas2D | Shipped; `keepUpscaled` cap in this slice |
| 8.2 Android WebView timing | Parked: needs a measured device run |
| 8.4 merges and engine completion | Shipped for earlier slices; this slice completes the engine after merge |
| `firstMat` `$slot` | Parked: unassigned follow-up |
| A2-1h-R2 into spec line 395 | Parked: documentation follow-up |
| Dialogue box UI | Parked: unassigned; not part of Waves 1–2 |
| `c<n>` runtime caller | Parked: existing callers stay on `r<n>`/`n<n>`; opt-in via `turnTag` |
| Sketchbook UI, tile tools, north and west base templates | Parked: outside the Wave 2 engine slices |

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/clean-edge.ts` | update | 242 | `453aa366f817505a388ca7ab917f2a46261f9976` |
| `src/art/index.ts` | update | 22 | `6ade1d141190407dd3f6d12aff81e5f5cd29eb94` |
| `src/runtime/render/fx-look.ts` | update | 89 | `ab8fcf1bc3fe5e6a3295306126f665bda2e1e5fa` |
| `tests/art/a2-1j-clean-edge-rotate.test.ts` | new | 212 | `d2cc1eb72f7d74039596362ff56156548bfc25df` |
| `tests/runtime/render/render-core.test.ts` | update | 136 | `944f0b057016f57ef8efe25409b71572133c64a4` |
| `tests/tools/pause3-release-export.test.ts` | update | 80 | `b65df01c5db0d72c8cf05ba357878ca7060cbe87` |
| `tests/FLOOR` | update | 1 | `9b5f360cc21234a16cd22d2897ac17bb6696420f` |

**Done means:**
- Measure step-size against the kit docs commit you cut from: `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1j.md)"` <= `350` target, hard cap `400` (EA trial against base `34ef47db`: `346` changed lines, `+331 -15`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1723 pass / 0 fail`, `FLOOR 1723`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1j-clean-edge-rotate.test.ts tests/art/a2-1i-clean-edge.test.ts tests/recipe-parity.test.ts tests/runtime/render/render-core.test.ts tests/tools/pause3-release-export.test.ts tests/runtime/scene/fx-particles.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- v1 goldens and base `r`/`n` look goldens unchanged; 7/7 permanent pins unchanged.
- Branch `step/a2-1j-r1-chatA`. Never push to main.


## Reference diff (EA trial tree `37958e32` on `34ef47db`; full diff)

```diff
diff --git a/src/art/clean-edge.ts b/src/art/clean-edge.ts
index 9e309ed1..453aa366 100644
--- a/src/art/clean-edge.ts
+++ b/src/art/clean-edge.ts
@@ -1,5 +1,6 @@
-import { clamp } from "./blocks.ts";
-import { RECIPE_MAX_DIM } from "./recipe-validate.ts";
+/** CLEAN_EDGE_MAX_DIM equals RECIPE_MAX_DIM (256); local so this module stays import-free (EA ruling A2-1j-R1). */
+export const CLEAN_EDGE_MAX_DIM = 256;
+const clamp = (v: number, lo: number, hi: number): number => Math.min(Math.max(v, lo), hi);
 
 /** cleanEdge slope-aware pixel-art upscaler and dialogue portrait helper (A2-1i, EA section 5.5). Pure RGBA -> RGBA, no DOM. */
 export const CLEAN_EDGE_MIN_SCALE = 2;
@@ -105,7 +106,7 @@ function nearestUpscale(src: CleanEdgeSource, scale: number): CleanEdgeImage {
 
 /** Slope-aware pixel-art upscaler at integer scale 2, 3 or 4. Allocates one output RGBA buffer per call and never mutates src. */
 export function cleanEdgeUpscale(src: CleanEdgeSource, scale: number): CleanEdgeImage {
-  validateInput(src, scale, RECIPE_MAX_DIM, "cleanEdge");
+  validateInput(src, scale, CLEAN_EDGE_MAX_DIM, "cleanEdge");
   const { w, h } = src;
   const premul = premultiply(src.rgba, w * h);
   const outW = w * scale, outH = h * scale;
@@ -157,3 +158,85 @@ export function portraitPixels(src: CleanEdgeSource, scale: number, mode?: Portr
   validateInput(src, scale, PORTRAIT_MAX_SIDE, "portrait");
   return chosen === "cleanEdge" ? cleanEdgeUpscale(src, scale) : nearestUpscale(src, scale);
 }
+
+export const CLEAN_EDGE_ROTATE_DEFAULT_SCALE = 3;
+const CLEAN_EDGE_KEEP_UPSCALED_DEFAULT = false;
+const CLEAN_EDGE_DEG_CIRCLE = 360, CLEAN_EDGE_DEG_HALF = 180, CLEAN_EDGE_DEG_90 = 90, CLEAN_EDGE_DEG_270 = 270;
+export type CleanEdgeRotateOptions = { readonly keepUpscaled?: boolean };
+
+export const CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE = CLEAN_EDGE_MAX_DIM * CLEAN_EDGE_MAX_SCALE;
+
+/** Whether cleanEdgeRotate accepts this source, angle and scale with the default output size; shares its validation. */
+export function cleanEdgeCanRotate(src: CleanEdgeSource, degrees: number, scale = CLEAN_EDGE_ROTATE_DEFAULT_SCALE): boolean {
+  if (typeof degrees !== "number" || !Number.isFinite(degrees)) {
+    return false;
+  }
+  try {
+    validateInput(src, scale, CLEAN_EDGE_MAX_DIM, "cleanEdge");
+    return true;
+  } catch (error) {
+    if (error instanceof RangeError) {
+      return false;
+    }
+    throw error;
+  }
+}
+
+/** Upscales with cleanEdgeUpscale, then rotates by inverse mapping with nearest sampling in the upscaled grid. Default output is the centred art-resolution square used by r<n>; keepUpscaled keeps side * scale. */
+export function cleanEdgeRotate(src: CleanEdgeSource, degrees: number, scale = CLEAN_EDGE_ROTATE_DEFAULT_SCALE, options?: CleanEdgeRotateOptions): CleanEdgeImage {
+  if (typeof degrees !== "number" || !Number.isFinite(degrees)) {
+    throw new RangeError("art: cleanEdgeRotate degrees must be a finite number");
+  }
+  validateInput(src, scale, CLEAN_EDGE_MAX_DIM, "cleanEdge");
+  const keep = options?.keepUpscaled ?? CLEAN_EDGE_KEEP_UPSCALED_DEFAULT;
+  const side = Math.ceil(Math.hypot(src.w, src.h));
+  if (keep && side * scale > CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE) {
+    throw new RangeError(`art: cleanEdgeRotate keepUpscaled side must be at most ${CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE}`);
+  }
+  const big = cleanEdgeUpscale(src, scale);
+  const outSide = keep ? side * scale : side;
+  const sampleMul = keep ? ONE : scale;
+  const halfOut = outSide * HALF;
+  const halfW = (keep ? big.w : src.w) * HALF;
+  const halfH = (keep ? big.h : src.h) * HALF;
+  const norm = ((degrees % CLEAN_EDGE_DEG_CIRCLE) + CLEAN_EDGE_DEG_CIRCLE) % CLEAN_EDGE_DEG_CIRCLE;
+  let cs: number;
+  let sn: number;
+  if (norm === ZERO) {
+    cs = ONE;
+    sn = ZERO;
+  } else if (norm === CLEAN_EDGE_DEG_90) {
+    cs = ZERO;
+    sn = ONE;
+  } else if (norm === CLEAN_EDGE_DEG_HALF) {
+    cs = -ONE;
+    sn = ZERO;
+  } else if (norm === CLEAN_EDGE_DEG_270) {
+    cs = ZERO;
+    sn = -ONE;
+  } else {
+    const rad = (degrees * Math.PI) / CLEAN_EDGE_DEG_HALF;
+    cs = Math.cos(rad);
+    sn = Math.sin(rad);
+  }
+  const rgba = new Uint8ClampedArray(outSide * outSide * STRIDE);
+  for (let y = ZERO; y < outSide; y++) {
+    const dy = y + HALF - halfOut;
+    const rowBase = y * outSide;
+    for (let x = ZERO; x < outSide; x++) {
+      const dx = x + HALF - halfOut;
+      const sx = Math.floor((cs * dx + sn * dy + halfW) * sampleMul);
+      const sy = Math.floor((-sn * dx + cs * dy + halfH) * sampleMul);
+      if (sx < ZERO || sy < ZERO || sx >= big.w || sy >= big.h) {
+        continue;
+      }
+      const si = (sy * big.w + sx) * STRIDE;
+      const oi = (rowBase + x) * STRIDE;
+      rgba[oi] = big.rgba[si] ?? ZERO;
+      rgba[oi + 1] = big.rgba[si + 1] ?? ZERO;
+      rgba[oi + 2] = big.rgba[si + 2] ?? ZERO;
+      rgba[oi + 3] = big.rgba[si + 3] ?? ZERO;
+    }
+  }
+  return { w: outSide, h: outSide, rgba };
+}
diff --git a/src/art/index.ts b/src/art/index.ts
index c62f70e6..6ade1d14 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -19,4 +19,4 @@ export { ANCHOR_DEFAULT, AT_OFFSET_DEFAULT, AT_POS_DEFAULT, placeAt, registerAnc
 export { NORMAL_BEVEL_PX, NORMAL_CHAMFER_DIAG, NORMAL_CHAMFER_ORTHO, NORMAL_HEIGHT_SCALE, NORMAL_LUMA_WEIGHT, bakeNormalMap, bakeRecipeNormalMap, type NormalMap, type NormalMapOptions, type NormalMapResult, type NormalMapSource } from "./normal-map.ts";
 export { LINT_SEAM_DELTA_MAX, TILE_SEAMLESS_DEFAULTS, TILE_VARIANTS, bakeRecipeSeamlessTile, bakeSeamlessTile, tileSeam, tileVariant, torusNoise, type SeamlessTile, type SeamlessTileOptions, type SeamlessTileResult, type TileCell, type TileSeamSource, type TileSeamReport, type TorusNoiseOptions } from "./tile-seamless.ts";
 export { AUTOTILE_DITHER_WIDTH, AUTOTILE_REF_TILE, AUTOTILE_SKIRT_PX, BLOB47_MASKS, autotileBorderSeam, autotileTile, bakeAutotile, bakeAutotileDoc, canonicalBlobMask, type AutotileAtlas } from "./autotile.ts";
-export { CLEAN_EDGE_ALPHA_EPS, CLEAN_EDGE_DIST_SCALE, CLEAN_EDGE_MAX_SCALE, CLEAN_EDGE_MIN_CONTRAST, CLEAN_EDGE_MIN_SCALE, CLEAN_EDGE_SIM_T, CLEAN_EDGE_WEIGHTS, PORTRAIT_DEFAULT_MODE, PORTRAIT_MAX_SIDE, cleanEdgeUpscale, portraitPixels, type CleanEdgeImage, type CleanEdgeSource, type PortraitMode } from "./clean-edge.ts";
+export { CLEAN_EDGE_ALPHA_EPS, CLEAN_EDGE_DIST_SCALE, CLEAN_EDGE_MAX_DIM, CLEAN_EDGE_MAX_SCALE, CLEAN_EDGE_MIN_CONTRAST, CLEAN_EDGE_MIN_SCALE, CLEAN_EDGE_ROTATE_DEFAULT_SCALE, CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE, CLEAN_EDGE_SIM_T, CLEAN_EDGE_WEIGHTS, PORTRAIT_DEFAULT_MODE, PORTRAIT_MAX_SIDE, cleanEdgeCanRotate, cleanEdgeRotate, cleanEdgeUpscale, portraitPixels, type CleanEdgeImage, type CleanEdgeRotateOptions, type CleanEdgeSource, type PortraitMode } from "./clean-edge.ts";
diff --git a/src/runtime/render/fx-look.ts b/src/runtime/render/fx-look.ts
index 53e65a88..ab8fcf1b 100644
--- a/src/runtime/render/fx-look.ts
+++ b/src/runtime/render/fx-look.ts
@@ -1,14 +1,17 @@
+import { cleanEdgeCanRotate, cleanEdgeRotate } from "../../art/clean-edge.ts";
 import type { Pixels } from "./bakes.ts";
 import { brightPixels, type Ramps } from "./fx-light.ts";
 export const LOOK = { outlineOverPx: 6, cacheBytes: 16 * 2 ** 20, buckets: 16, liteBuckets: 8, up: 3 } as const;
 export const lookBox = (fw: number, fh: number, look: string): { w: number; h: number; ox: number; oy: number } => {
-  let w = fw, h = fh, ox = 0, oy = 0; if (/(?:^|\|)[rn]\d/.test(look)) { const s = Math.ceil(Math.hypot(fw, fh)); ox = (s - fw) / 2; oy = (s - fh) / 2; w = s; h = s; } if (/(?:^|\|)ol#/.test(look)) { ox += 1; oy += 1; w += 2; h += 2; } return { w, h, ox, oy };
+  let w = fw, h = fh, ox = 0, oy = 0; if (/(?:^|\|)[rnc]\d/.test(look)) { const s = Math.ceil(Math.hypot(fw, fh)); ox = (s - fw) / 2; oy = (s - fh) / 2; w = s; h = s; } if (/(?:^|\|)ol#/.test(look)) { ox += 1; oy += 1; w += 2; h += 2; } return { w, h, ox, oy };
 };
 export const lookSize = (fw: number, fh: number, look: string): { w: number; h: number } => { const b = lookBox(fw, fh, look); return { w: b.w, h: b.h }; };
-export const turnTag = (deg: number | undefined, lite: boolean): string | null => {
-  if (typeof deg !== "number" || !Number.isFinite(deg)) return null;
+export const turnTag = (deg: number | undefined, lite: boolean, clean = false): string | null => {
+  if (typeof deg !== "number" || !Number.isFinite(deg)) {
+    return null;
+  }
   const n = lite ? LOOK.liteBuckets : LOOK.buckets, b = ((Math.round(deg / (360 / n)) % n) + n) % n;
-  return b === 0 ? null : lite ? `n${b * 2}` : `r${b}`;
+  return b === 0 ? null : lite ? `n${b * 2}` : clean ? `c${b}` : `r${b}`;
 };
 export const lookId = (id: string, frame: number, fw: number, fh: number, look: string): string => `${id}~fx${frame}~${fw}x${fh}~${look}`;
 export const rgbOf = (arg: string): [number, number, number] | null => { const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(arg); if (m?.[1] === undefined) return null; const h = m[1].length === 3 ? `${m[1][0]}${m[1][0]}${m[1][1]}${m[1][1]}${m[1][2]}${m[1][2]}` : m[1], n = Number.parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
@@ -26,7 +29,15 @@ const scale3x = (src: Pixels): Pixels => {
   return { w, h, data };
 };
 const turned = (src: Pixels, tag: string): Pixels => {
-  const rad = Number(tag.slice(1)) * 22.5 * Math.PI / 180, up = tag.startsWith("r"), big = up ? scale3x(src) : src, mul = up ? LOOK.up : 1, side = Math.ceil(Math.hypot(src.w, src.h)), data = new Uint8ClampedArray(side * side * 4), cs = Math.cos(rad), sn = Math.sin(rad);
+  if (tag.startsWith("c")) {
+    const input = { w: src.w, h: src.h, rgba: src.data };
+    const degrees = Number(tag.slice(1)) * 22.5;
+    if (cleanEdgeCanRotate(input, degrees, LOOK.up)) {
+      const rot = cleanEdgeRotate(input, degrees, LOOK.up);
+      return { w: rot.w, h: rot.h, data: rot.rgba };
+    }
+  }
+  const rad = Number(tag.slice(1)) * 22.5 * Math.PI / 180, up = tag.startsWith("r") || tag.startsWith("c"), big = up ? scale3x(src) : src, mul = up ? LOOK.up : 1, side = Math.ceil(Math.hypot(src.w, src.h)), data = new Uint8ClampedArray(side * side * 4), cs = Math.cos(rad), sn = Math.sin(rad);
   for (let y = 0; y < side; y += 1) for (let x = 0; x < side; x += 1) { const dx = x + 0.5 - side / 2, dy = y + 0.5 - side / 2; put(data, (y * side + x) * 4, pix(big, Math.floor((cs * dx + sn * dy + src.w / 2) * mul), Math.floor((-sn * dx + cs * dy + src.h / 2) * mul))); }
   return { w: side, h: side, data };
 };
@@ -50,7 +61,7 @@ export function lookPixels(id: string, source: Source, ramps: Ramps | undefined)
   const fw = Number(m[3]), fh = Number(m[4]), src = source(m[1] ?? "", Number(m[2]), fw, fh); if (src === undefined || src.w !== fw || src.h !== fh) return undefined;
   let img = src;
   for (const tag of (m[5] ?? NO_TAGS).split("|")) {
-    if (/^[rn]\d+$/.test(tag)) {
+    if (/^[rnc]\d+$/.test(tag)) {
       img = turned(img, tag);
     } else if (tag.startsWith("tn#")) {
       img = recolour(img, tag.slice(2), ramps);
diff --git a/tests/FLOOR b/tests/FLOOR
index 589edfdc..9b5f360c 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1714
+1723
diff --git a/tests/art/a2-1j-clean-edge-rotate.test.ts b/tests/art/a2-1j-clean-edge-rotate.test.ts
new file mode 100644
index 00000000..d2cc1eb7
--- /dev/null
+++ b/tests/art/a2-1j-clean-edge-rotate.test.ts
@@ -0,0 +1,212 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { CLEAN_EDGE_MAX_DIM, CLEAN_EDGE_ROTATE_DEFAULT_SCALE, CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE, cleanEdgeCanRotate, RECIPE_MAX_DIM, bakeRecipe, cleanEdgeRotate, cleanEdgeUpscale, type ArtRecipe, type CleanEdgeImage, type CleanEdgeSource } from "../../src/art/index.ts";
+import { canvas2d, type CanvasLike, type Ctx2D } from "../../src/runtime/canvas/canvas2d.ts";
+import { LOOK, fitView, lookBox, lookId, lookPixels, lookSize, turnTag } from "../../src/runtime/render/index.ts";
+import type { Pixels } from "../../src/runtime/render/bakes.ts";
+
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const ZERO = 0, EMPTY = "";
+const CLEAR: readonly [number, number, number, number] = [0, 0, 0, 0];
+const sha = (buf: Uint8Array | Uint8ClampedArray): string => createHash("sha256").update(buf).digest("hex");
+
+type Rgba = readonly [number, number, number, number];
+const BLADE_PAL: Readonly<Record<string, Rgba>> = {
+  ".": [0, 0, 0, 0],
+  A: [240, 220, 180, 255],
+  B: [60, 120, 200, 255],
+  C: [30, 24, 40, 255],
+};
+const BLADE_ROWS = ["......CC", ".....CAC", "....CAAB", "...CAABB", "..CAABBC", ".CAABBC.", "CAABBC..", "CCBBC..."] as const;
+
+function makeBlade(): CleanEdgeImage {
+  const h = BLADE_ROWS.length, w = BLADE_ROWS[0]?.length ?? ZERO;
+  const rgba = new Uint8ClampedArray(w * h * 4);
+  for (let y = ZERO; y < h; y++) {
+    const row = BLADE_ROWS[y] ?? EMPTY;
+    for (let x = ZERO; x < w; x++) {
+      rgba.set(BLADE_PAL[row[x] ?? EMPTY] ?? CLEAR, (y * w + x) * 4);
+    }
+  }
+  return { w, h, rgba };
+}
+
+function pixelSet(img: CleanEdgeImage): Set<string> {
+  const set = new Set<string>(["0,0,0,0"]);
+  for (let i = ZERO; i < img.rgba.length; i += 4) {
+    set.add(`${img.rgba[i] ?? ZERO},${img.rgba[i + 1] ?? ZERO},${img.rgba[i + 2] ?? ZERO},${img.rgba[i + 3] ?? ZERO}`);
+  }
+  return set;
+}
+
+const BASE_GOLDENS: readonly (readonly [string, number, string])[] = [
+  ["r1", 12, "5bc17ec82e9b76eb0f3c7bda431d4412a06fcae09bb75788ba92facd865d4dac"],
+  ["r2", 12, "d9297f9663041c5e4946a29552ee01418c3f88de85a06dfe010e2d6543627d01"],
+  ["r4", 12, "49ca747da0ebbca12f0263efd365fc7c18a7e2a7cbc3c4953f5515aa328074ba"],
+  ["n2", 12, "b7545b8647abaaa01817f52fa726cdbe4289d25f0d6397424b6cbc0462bd1a04"],
+  ["n4", 12, "49ca747da0ebbca12f0263efd365fc7c18a7e2a7cbc3c4953f5515aa328074ba"],
+  ["r2|ol#000000", 14, "f63dc76cc0c74c80fb06c95f71c82f695ace60c5c5824e7f062252d5ca03b303"],
+  ["r2|hw:white|ol#102030", 14, "2d7339016693ff213dc6810229d6872ccb6a1eb37bea2e0a1572709b23a7e4fa"],
+];
+
+test("A2-1j cleanEdgeRotate keeps alpha crisp with only exact pixels from the upscaled image", () => {
+  const blade = makeBlade();
+  for (const scale of [2, CLEAN_EDGE_ROTATE_DEFAULT_SCALE, 4]) {
+    const allowed = pixelSet(cleanEdgeUpscale(blade, scale));
+    for (const deg of [22.5, 45, 67.5, -30]) {
+      for (const keepUpscaled of [false, true]) {
+        const rot = cleanEdgeRotate(blade, deg, scale, { keepUpscaled });
+        for (let i = ZERO; i < rot.rgba.length; i += 4) {
+          const key = `${rot.rgba[i] ?? ZERO},${rot.rgba[i + 1] ?? ZERO},${rot.rgba[i + 2] ?? ZERO},${rot.rgba[i + 3] ?? ZERO}`;
+          assert.ok(allowed.has(key), "unexpected blended pixel " + key);
+        }
+      }
+    }
+  }
+});
+
+test("A2-1j cleanEdgeRotate 0 degrees equals the upscale and 90 degrees is exact", () => {
+  const blade = makeBlade();
+  const up = cleanEdgeUpscale(blade, 3);
+  const rot0 = cleanEdgeRotate(blade, 0, 3, { keepUpscaled: true });
+  const side = Math.ceil(Math.hypot(blade.w, blade.h)) * 3;
+  assert.deepEqual([rot0.w, rot0.h], [side, side]);
+  const ox = Math.floor((side - up.w) / 2), oy = Math.floor((side - up.h) / 2);
+  for (let y = ZERO; y < up.h; y++) {
+    for (let x = ZERO; x < up.w; x++) {
+      const ui = (y * up.w + x) * 4, ri = ((oy + y) * rot0.w + (ox + x)) * 4;
+      assert.deepEqual(rot0.rgba.subarray(ri, ri + 4), up.rgba.subarray(ui, ui + 4));
+    }
+  }
+  const rgba3 = new Uint8ClampedArray(3 * 3 * 4);
+  const cols: readonly Rgba[] = [[16, 16, 16, 255], [32, 32, 32, 255], [48, 48, 48, 255], [64, 64, 64, 255], CLEAR, CLEAR, [80, 80, 80, 255], CLEAR, CLEAR];
+  cols.forEach((c, i) => rgba3.set(c, i * 4));
+  const rot90 = cleanEdgeRotate({ w: 3, h: 3, rgba: rgba3 }, 90, 3);
+  assert.deepEqual([rot90.w, rot90.h], [5, 5]);
+  for (let y = ZERO; y < 5; y++) {
+    for (let x = ZERO; x < 5; x++) {
+      const want = x >= 1 && x <= 3 && y >= 1 && y <= 3 ? cols[(3 - x) * 3 + (y - 1)] ?? CLEAR : CLEAR;
+      const ri = (y * 5 + x) * 4;
+      assert.deepEqual([...rot90.rgba.subarray(ri, ri + 4)], [...want]);
+    }
+  }
+});
+
+test("A2-1j cleanEdgeRotate enforces sizes, refusals, determinism and input immutability", () => {
+  const blade = makeBlade(), snap = new Uint8ClampedArray(blade.rgba);
+  const a = cleanEdgeRotate(blade, 45, 3), b = cleanEdgeRotate(blade, 45, 3);
+  assert.equal(CLEAN_EDGE_MAX_DIM, RECIPE_MAX_DIM);
+  assert.deepEqual([a.w, a.h], [12, 12]);
+  assert.deepEqual(a.rgba, b.rgba);
+  assert.deepEqual(blade.rgba, snap);
+  for (const badDeg of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
+    assert.throws(() => cleanEdgeRotate(blade, badDeg, 3), RangeError);
+  }
+  for (const badScale of [1, 5, 2.5]) {
+    assert.throws(() => cleanEdgeRotate(blade, 45, badScale), RangeError);
+  }
+  assert.throws(() => cleanEdgeRotate({ w: RECIPE_MAX_DIM + 1, h: 1, rgba: new Uint8ClampedArray((RECIPE_MAX_DIM + 1) * 4) }, 45, 3), RangeError);
+  assert.throws(() => cleanEdgeRotate(null as unknown as CleanEdgeSource, 45, 3), RangeError);
+});
+
+test("A2-1j fx-look c<n> matches cleanEdgeRotate, shares lookBox with r<n>, composes tags and handles oversize safely", () => {
+  assert.deepEqual([turnTag(22.5, false), turnTag(22.5, false, true), turnTag(22.5, true, true), turnTag(0, false, true)], ["r1", "c1", "n2", null]);
+  assert.deepEqual(lookBox(8, 4, "c4|ol#000000"), lookBox(8, 4, "r4|ol#000000"));
+  assert.deepEqual(lookSize(8, 8, "c2"), lookSize(8, 8, "r2"));
+  const blade = makeBlade();
+  const sprite: Pixels = { w: blade.w, h: blade.h, data: blade.rgba };
+  const src = (id: string): Pixels | undefined => (id === "blade" ? sprite : undefined);
+  const c2 = lookPixels(lookId("blade", 0, 8, 8, "c2"), src, undefined);
+  assert.ok(c2 !== undefined);
+  const direct = cleanEdgeRotate(blade, 45, LOOK.up);
+  assert.deepEqual([c2.w, c2.h], [direct.w, direct.h]);
+  assert.deepEqual(c2.data, direct.rgba);
+  const combo = lookPixels(lookId("blade", 0, 8, 8, "c2|hw:white|ol#102030"), src, undefined);
+  assert.ok(combo !== undefined);
+  assert.deepEqual([combo.w, combo.h], [14, 14]);
+  const bigW = RECIPE_MAX_DIM + 1;
+  const big: Pixels = { w: bigW, h: 1, data: new Uint8ClampedArray(bigW * 4) };
+  const over = lookPixels(lookId("big", 0, bigW, 1, "c1"), (id) => (id === "big" ? big : undefined), undefined);
+  assert.ok(over !== undefined);
+  assert.deepEqual([over.w, over.h], [Math.ceil(Math.hypot(bigW, 1)), Math.ceil(Math.hypot(bigW, 1))]);
+});
+
+test("A2-1j preserves base r/n look golden hashes and v1 moss-crate@1 golden", () => {
+  const blade = makeBlade();
+  const sprite: Pixels = { w: blade.w, h: blade.h, data: blade.rgba };
+  const src = (id: string): Pixels | undefined => (id === "blade" ? sprite : undefined);
+  for (const [tag, side, expectedSha] of BASE_GOLDENS) {
+    const p = lookPixels(lookId("blade", 0, 8, 8, tag), src, undefined);
+    assert.ok(p !== undefined, "missing " + tag);
+    assert.deepEqual([p.w, p.h], [side, side]);
+    assert.equal(sha(p.data), expectedSha, "golden mismatch for " + tag);
+  }
+  const moss = bakeRecipe(MOSS, undefined, 0, 32);
+  assert.ok(moss.ok);
+  assert.equal(sha(moss.baked.rgba), MOSS_SHA);
+});
+
+test("A2-1j c<n> bakes stay within LOOK.cacheBytes in the runtime pixel cache", () => {
+  const g: Ctx2D = { imageSmoothingEnabled: false, globalCompositeOperation: "source-over", fillStyle: EMPTY, save: () => undefined, restore: () => undefined, beginPath: () => undefined, rect: () => undefined, clip: () => undefined, fillRect: () => undefined, translate: () => undefined, scale: () => undefined, drawImage: () => undefined, createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: () => undefined };
+  const cv = (w: number, h: number): CanvasLike => ({ width: w, height: h, getContext: () => g });
+  const blade = makeBlade();
+  const sprite: Pixels = { w: blade.w, h: blade.h, data: blade.rgba };
+  const r = canvas2d(cv(390, 844), { images: () => undefined, makeCanvas: cv, pixels: (id) => lookPixels(id, () => sprite, undefined) });
+  const fit = fitView(390, 844, 1, 160, 96);
+  for (let b = 1; b < LOOK.buckets; b++) {
+    r.beginFrame(fit, "#000000");
+    r.drawImage(lookId("blade", 0, 8, 8, `c${b}`), 0, 0, 12, 12, 0, 0, 12, 12, "normal", false);
+    r.endFrame();
+  }
+  assert.ok(r.stats.bytes > ZERO && r.stats.bytes <= LOOK.cacheBytes);
+});
+
+test("A2-1j fx-look c<n> falls back to r<n> scale3x whenever cleanEdgeRotate refuses the input", () => {
+  const blade = makeBlade();
+  const fractional = { w: 2.5, h: 2, rgba: new Uint8ClampedArray(20) };
+  const cases: readonly (readonly [CleanEdgeSource, number])[] = [
+    [fractional, 45],
+    [{ w: 2, h: 2.5, rgba: new Uint8ClampedArray(20) }, 45],
+    [{ w: 8, h: 8, rgba: blade.rgba.subarray(0, 8) }, 45],
+    [{ w: 8, h: 8, rgba: new Uint8ClampedArray(blade.rgba.length + 4) }, 45],
+    [{ w: 8, h: 8, rgba: [...blade.rgba] as unknown as Uint8ClampedArray }, 45],
+    [blade, Number("9".repeat(400)) * 22.5],
+  ];
+  assert.equal(cleanEdgeCanRotate(blade, 45, LOOK.up), true);
+  for (const [input, degrees] of cases) {
+    assert.equal(cleanEdgeCanRotate(input, degrees, LOOK.up), false);
+    assert.throws(() => cleanEdgeRotate(input, degrees, LOOK.up), RangeError);
+  }
+  const render: readonly (readonly [CleanEdgeSource, number])[] = [
+    ...cases,
+    [{ w: RECIPE_MAX_DIM + 1, h: 1, rgba: new Uint8ClampedArray((RECIPE_MAX_DIM + 1) * 4) }, 45],
+  ];
+  for (const [input, degrees] of render) {
+    if (!Number.isInteger(input.w) || !Number.isInteger(input.h)) {
+      continue;
+    }
+    const n = Number.isFinite(degrees) ? "2" : "9".repeat(400);
+    const sprite: Pixels = { w: input.w, h: input.h, data: input.rgba as Uint8ClampedArray };
+    const c = lookPixels(lookId("x", 0, input.w, input.h, "c" + n), () => sprite, undefined);
+    const r = lookPixels(lookId("x", 0, input.w, input.h, "r" + n), () => sprite, undefined);
+    assert.ok(c !== undefined && r !== undefined);
+    assert.deepEqual(c, r);
+  }
+});
+
+test("A2-1j keepUpscaled refuses output above CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE", () => {
+  const fits: CleanEdgeImage = { w: 181, h: 181, rgba: new Uint8ClampedArray(181 * 181 * 4) };
+  const over: CleanEdgeImage = { w: 182, h: 182, rgba: new Uint8ClampedArray(182 * 182 * 4) };
+  assert.equal(CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE, RECIPE_MAX_DIM * 4);
+  const ok = cleanEdgeRotate(fits, 45, 4, { keepUpscaled: true });
+  assert.deepEqual([ok.w, ok.h], [1024, 1024]);
+  assert.throws(() => cleanEdgeRotate(over, 45, 4, { keepUpscaled: true }), /keepUpscaled side must be at most 1024/);
+  const huge: CleanEdgeImage = { w: 256, h: 256, rgba: new Uint8ClampedArray(256 * 256 * 4) };
+  assert.throws(() => cleanEdgeRotate(huge, 0, 3, { keepUpscaled: true }), RangeError);
+  const normal = cleanEdgeRotate({ w: 256, h: 1, rgba: new Uint8ClampedArray(256 * 4) }, 0, 4);
+  assert.deepEqual([normal.w, normal.h], [257, 257]);
+  assert.equal(cleanEdgeRotate(over, 45, 2, { keepUpscaled: true }).w, Math.ceil(Math.hypot(182, 182)) * 2);
+});
diff --git a/tests/runtime/render/render-core.test.ts b/tests/runtime/render/render-core.test.ts
index cd7cc574..944f0b05 100644
--- a/tests/runtime/render/render-core.test.ts
+++ b/tests/runtime/render/render-core.test.ts
@@ -110,6 +110,7 @@ test("the dirty flag redraws on state, camera, size and anim ticks, and skips id
   const fake = new FakeRenderer(); present(fake, fit1, on, "#000"); assert.deepEqual(fake.calls, ["begin", ...on.cmds.map(() => "image"), "end"]);
 });
 
+const NO_SPEC = "";
 test("the render core stays pure: no DOM, no wall time, no frame loop, imports only its own folder (step 27)", () => {
   const dir = new URL("../../../src/runtime/render/", import.meta.url);
   const entries = readdirSync(dir, { withFileTypes: true });
@@ -120,7 +121,16 @@ test("the render core stays pure: no DOM, no wall time, no frame loop, imports o
   for (const entry of entries) {
     const text = readFileSync(new URL(entry.name, dir), "utf8").replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\*[\s\S]*?\*\/|\/\/.*$/gm, "$1");
     assert.equal(banned.test(text), false, entry.name);
-    for (const hit of text.matchAll(spec)) assert.match(hit[1] ?? "", /^\.\/[^/]+\.ts$|^\.\.\/\.\.\/types\/core-types\.ts$/, entry.name);
+    for (const hit of text.matchAll(spec)) assert.match(hit[1] ?? NO_SPEC, entry.name === "fx-look.ts" ? /^\.\/[^/]+\.ts$|^\.\.\/\.\.\/types\/core-types\.ts$|^\.\.\/\.\.\/art\/clean-edge\.ts$/ : /^\.\/[^/]+\.ts$|^\.\.\/\.\.\/types\/core-types\.ts$/, entry.name);
     for (const line of text.split("\n")) if (line.includes("types/core-types.ts")) assert.match(line, /^import type \{[^}]*\} from "\.\.\/\.\.\/types\/core-types\.ts";$/, entry.name); // 33b-3: type-only core-types imports (CN-018)
   }
 });
+
+test("A2-1j-R1: src/art/clean-edge.ts has no imports and passes the render-core banned-identifier check", () => {
+  const text = readFileSync(new URL("../../../src/art/clean-edge.ts", import.meta.url), "utf8").replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\*[\s\S]*?\*\/|\/\/.*$/gm, "$1");
+  const banned = /\b(document|window|globalThis|HTMLCanvasElement|CanvasRenderingContext2D|OffscreenCanvas|Image|Date|performance|requestAnimationFrame|setTimeout|setInterval|setImmediate|process|eval|Function|Intl|Temporal|global|self|require)\b|Math\.random|\bimport\s*\(/;
+  const spec = /(?:from|import)\s*[`'"]([^`'"]+)[`'"]/g;
+  assert.equal([...text.matchAll(spec)].length, 0);
+  assert.equal(/^\s*import\b/m.test(text), false);
+  assert.equal(banned.test(text), false, "clean-edge.ts");
+});
diff --git a/tests/tools/pause3-release-export.test.ts b/tests/tools/pause3-release-export.test.ts
index 95424f0d..b65df01c 100644
--- a/tests/tools/pause3-release-export.test.ts
+++ b/tests/tools/pause3-release-export.test.ts
@@ -22,9 +22,9 @@ const stamp = readdirSync(join(site, "maker")).find((name) => name !== "index.ht
 const filesIn = (dir: string): string[] => readdirSync(dir, { recursive: true, withFileTypes: true }).flatMap((e) => (e.isFile() ? [relative(dir, join(e.parentPath, e.name)).replaceAll("\\", "/")] : [])).sort();
 const tree = (dir: string): Record<string, string> => Object.fromEntries(filesIn(dir).map((rel) => [rel, readFileSync(join(dir, rel), "utf8")]));
 const sha = (text: string): string => createHash("sha256").update(text).digest("hex");
-const interpreter = (names: readonly string[]): string[] => names.filter((n) => n.startsWith("src/art/") || n.endsWith("recipe-objects.js") || n.endsWith("placed-frozen.js"));
+const interpreter = (names: readonly string[]): string[] => names.filter((n) => (n.startsWith("src/art/") && n !== "src/art/clean-edge.js") || n.endsWith("recipe-objects.js") || n.endsWith("placed-frozen.js"));
 
-test("Pause3 release tree: play-game/<stamp>/ ships no recipe interpreter, keeps the Test tree whole, and its build.json names every file by sha256", () => {
+test("Pause3 release tree: play-game/<stamp>/ ships no recipe interpreter (src/art/clean-edge.js, the pure pixel kernel used by fx-look c<n>, is allowed), keeps the Test tree whole, and its build.json names every file by sha256", () => {
   const testDir = join(site, "play-stage", stamp), gameDir = join(site, "play-game", stamp);
   assert.equal(statSync(join(gameDir, "build.json")).isFile(), true);
   const testFiles = filesIn(testDir), gameFiles = filesIn(gameDir);
@@ -48,7 +48,7 @@ test("Pause3 release tree: play-game/<stamp>/ ships no recipe interpreter, keeps
   assert.match(readFileSync(join(testDir, "tools/play-stage/placed-source.js"), "utf8"), /recipe-objects/);
 });
 
-test("Pause3 Build game reads the release tree, and the exported demo zip has zero src/art/*.js and zero recipe-objects.js", async () => {
+test("Pause3 Build game reads the release tree, and the exported demo zip has zero recipe-interpreter src/art/*.js (src/art/clean-edge.js allowed) and zero recipe-objects.js", async () => {
   assert.equal(gameBase("http://127.0.0.1/maker/abc123def456/tools/maker/home.js"), "http://127.0.0.1/play-game/abc123def456/");
   assert.equal(playBase("http://127.0.0.1/maker/abc123def456/tools/maker/home.js"), "http://127.0.0.1/play-stage/abc123def456/");
   assert.match(readFileSync(join(root, "tools/maker/home.ts"), "utf8"), /gameBase\(import\.meta\.url\)/);
```
