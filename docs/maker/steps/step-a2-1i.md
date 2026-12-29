# Step A2-1i r1: cleanEdge core + portraits

- **Step id:** `step-a2-1i` (Phase 1c.2 Wave 2 Step `A2-1i r1`, `cleanEdge` core + portraits, 9th of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1i-r1-chatA`
- **Hand-back:** `handback/step-a2-1i/r1/HANDBACK.md`
- **Base:** `origin/main` `27409da920f099e3472786ee24f76ec71408400c` (`FLOOR 1708`), or the docs-only commit that added `docs/maker/steps/step-a2-1i.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1i.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add the pure `cleanEdge` slope-aware pixel-art upscaler and the dialogue-box speaker portrait helper. New module `src/art/clean-edge.ts` is pure RGBA -> RGBA with no DOM, exported from `src/art/index.ts`. This follows `art-recipe-v2-bake-sketchbook-arch.md` section 5.5 (lines 296-307), slice row 364 (`A2-1i cleanEdge core + portraits`), test plan line 396 (upscaling and portraits; rotation belongs to A2-1j), and memory budget line 400. Bump `tests/FLOOR` from `1708` to `1714`.

### 1. Module boundary and input caps

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- `CleanEdgeSource` is `{ readonly w: number; readonly h: number; readonly rgba: Uint8Array | Uint8ClampedArray }`.
- `CleanEdgeImage` is `{ readonly w: number; readonly h: number; readonly rgba: Uint8ClampedArray }`.
- `cleanEdgeUpscale(src, scale)` accepts integer `scale` in `2..4` (`CLEAN_EDGE_MIN_SCALE = 2`, `CLEAN_EDGE_MAX_SCALE = 4`) and integer source dimensions `1..RECIPE_MAX_DIM` (`256`, Law 13).
- `portraitPixels(src, scale, mode)` accepts integer `scale` in `2..4` and caps source dimensions at `PORTRAIT_MAX_SIDE = 96` (4x output <= `384x384`, <= 576 KiB).
- Both calls validate that `src` is a non-null plain object, `w` and `h` are integers within the cap, `rgba` is a `Uint8Array` or `Uint8ClampedArray` of length `w * h * 4`, and `scale` is an integer `2..4`. Invalid inputs throw `RangeError`.
- Allocate one output `Uint8ClampedArray(w * scale * h * scale * 4)` per call. Input buffers are never mutated.

### 2. `cleanEdgeUpscale` algorithm (section 5.5 line 300)

Ported from the offline `cleanEdge` reference prototype (`cleanedge.py`):

- **Premultiplied RGBA:** convert each source pixel to premultiplied `[r*a, g*a, b*a, a]` in `[0, 1]`. Transparent pixels become `(0, 0, 0, 0)`, so transparency counts as a colour and transparent RGB never bleeds.
- **Weighted perceptual distance:** `sqrt((dr^2 * 0.30 + dg^2 * 0.52 + db^2 * 0.18 + da^2 * 0.85) / 1.85) * 1.25` (`CLEAN_EDGE_WEIGHTS`, `CLEAN_EDGE_DIST_SCALE = 1.25`). Two colours are similar when distance `< CLEAN_EDGE_SIM_T` (`0.10`).
- **Border clamping:** neighbour reads clamp `x` to `0..w - 1` and `y` to `0..h - 1`, repeating edge pixels so borders do not invent fake edges.
- **Corner detection & slope classification:** for each source pixel `E` at `(x, y)` and each corner `(sx, sy)` in `{-1, 1} x {-1, 1}`, let `A = px(x + sx, y)` and `B = px(x, y + sy)`. A corner is an edge corner when `dist(A, B) < CLEAN_EDGE_SIM_T` and `contrast = dist(A, E) > CLEAN_EDGE_MIN_CONTRAST` (`0.10`). Check `farRow = similar(px(x + 2 * sx, y - sy), E)` and `farCol = similar(px(x - sx, y + 2 * sy), E)`:
  - `farRow && !farCol` -> `"shallow"` (2:1 slope)
  - `farCol && !farRow` -> `"steep"` (1:2 slope)
  - otherwise -> `"diag"` (45-degree 1:1 slope)
- **Competing edges:** sort the pixel's candidate cuts ascending by `contrast` and blend them in order, so the highest-contrast edge paints last and wins wherever two cuts overlap.
- **Analytic coverage:** for each output subpixel `(vx, vy)` in `0..scale - 1`, with `u = (vx + 0.5) / scale - 0.5`, `v = (vy + 0.5) / scale - 0.5`, `du = 0.5 - sx * u`, `dv = 0.5 - sy * v`:
  - `"diag"`: `f = 0.5 - du - dv`, `norm = sqrt(0.5)`
  - `"shallow"`: `f = 1 - du - 2 * dv`, `norm = sqrt(1.25)`
  - `"steep"`: `f = 1 - 2 * du - dv`, `norm = sqrt(1.25)`
  - `cov = clamp(0.5 + (f / norm) * scale, 0, 1)` (~1 output-pixel anti-aliased transition).
  - Blend `pixel = pixel * (1 - cov) + A * cov`, unpremultiply when `alpha > CLEAN_EDGE_ALPHA_EPS` (`1e-4`), else write `0`, and round to bytes via `Math.floor(v * 255 + 0.5)`.

### 3. `portraitPixels` (section 5.5 line 304)

- `portraitPixels(src, scale, mode?)` serves dedicated `32x32` speaker busts (up to `PORTRAIT_MAX_SIDE = 96`).
- Defaults to `PORTRAIT_DEFAULT_MODE = "nearest"` (spec section 5.5 line 304, `t3222u`: preserve pixel-art cohesiveness with the game world; never narrow or change this default). Write the default using the named constant (`mode ?? PORTRAIT_DEFAULT_MODE`, no bare literal after `??`, Law 12).
- `mode: "cleanEdge"` is opt-in and delegates to `cleanEdgeUpscale(src, scale)`.
- Any unknown `mode` throws `RangeError`.
- `src/art` returns RGBA only. The future dialogue box must draw the returned pixels with `imageSmoothingEnabled = false`.

### 4. Tests and FLOOR

- `tests/art/a2-1i-clean-edge.test.ts` adds 6 tests:
  1. 2x/3x/4x output sizes and byte counts; flat opaque and flat semi-transparent images stay byte-identical to nearest-neighbour.
  2. 45-degree diagonal becomes a straight slope (0 interior stair jumps vs nearest-neighbour's stair-steps at 3x and 4x); 2:1 shallow slope advances 2 output pixels per row; 1:2 steep slope advances 1 output pixel per 2 rows; on a multi-colour competing-edge fixture, the higher-contrast edge wins at the overlap.
  3. Transparency counts as a colour (diagonal against transparent `(0,0,0,0)` and `(255,0,0,0)` yields identical smooth alpha-blended output with no RGB bleed); border clamping keeps a vertical split crisp to the top and bottom edges.
  4. `portraitPixels` on a multi-colour 32x32 bust defaults to `"nearest"` (byte-identical to plain nearest-neighbour at 2x/3x/4x), matches plain nearest-neighbour on explicit `"nearest"`, and equals `cleanEdgeUpscale` (and differs from nearest-neighbour) on `"cleanEdge"`.
  5. Refusals: bad scale (`0, 1, 5, 2.5, NaN, -2`), oversize (`RECIPE_MAX_DIM + 1` for `cleanEdgeUpscale`, `PORTRAIT_MAX_SIDE + 1` for `portraitPixels`, while `96x96` succeeds), malformed input (`null`, zero dim, wrong `rgba.length`, non-typed-array `rgba`), and unknown portrait mode (`"bilinear"`).
  6. Determinism, input buffer immutability, existing `r`/`n` look tags (`turnTag`, `lookBox`) unchanged, and v1 `moss-crate@1` golden SHA-256 unchanged (`5c8bbaec...`).
- Update `tests/FLOOR` from `1708` to `1714`.

## Out of scope / do not touch

- No `cleanEdgeRotate` (section 5.5 line 303 and line 396's rotation check belong to A2-1j).
- No `src/runtime/render/fx-look.ts` edits or `c<n>` look tags (section 5.5 line 305 belongs to A2-1j).
- No dialogue box UI (section 5.5 line 306).
- Zero schema changes, zero doc kinds added, zero edits to `docs/maker/data/project-format.md`, `handoff/change-notices/`, `src/types/`, `src/project/`.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

### Named constants and design choices

- `CLEAN_EDGE_MIN_SCALE = 2`, `CLEAN_EDGE_MAX_SCALE = 4`: supported integer upscale factors (spec line 302).
- `CLEAN_EDGE_SIM_T = 0.1`, `CLEAN_EDGE_MIN_CONTRAST = 0.1`: similarity and minimum-contrast thresholds from the offline `cleanedge.py` prototype.
- `CLEAN_EDGE_WEIGHTS = { r: 0.3, g: 0.52, b: 0.18, a: 0.85 }`, `CLEAN_EDGE_DIST_SCALE = 1.25`: premultiplied RGBA perceptual distance weights and scale from `cleanedge.py`.
- `CLEAN_EDGE_ALPHA_EPS = 1e-4`: unpremultiply threshold below which output RGB is zeroed (from `cleanedge.py`).
- `PORTRAIT_DEFAULT_MODE = "nearest"`: locked default per spec section 5.5 line 304 (`t3222u`); never narrow or change the default.
- `PORTRAIT_MAX_SIDE = 96`: portrait source cap so 4x output stays <= 384x384 (<= 576 KiB, spec line 304).
- **Competing edges (highest-contrast wins):** candidate cuts are sorted ascending by `contrast` and blended in order so the highest-contrast cut paints last and wins where two cuts overlap. This matches the spec and the prototype's stated rule, correcting the descending sort in `cleanedge.py`.
- **Single output buffer:** `cleanEdgeUpscale` and `portraitPixels` allocate one `Uint8ClampedArray(w * scale * h * scale * 4)` per call (spec line 307); neighbour clamping is computed by index without allocating a padded copy.
- **Error handling:** invalid inputs throw `RangeError`, matching `bakeNormalMap` and `bakeSeamlessTile` in `src/art/`.
- **Dialogue draw contract:** `src/art/clean-edge.ts` returns pure RGBA only; the future dialogue box must draw portraits with `imageSmoothingEnabled = false`.
- **Size:** the EA trial against base `27409da920f099e3472786ee24f76ec71408400c` is `328` changed lines (`+327 -1`), under the `350` target and `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/clean-edge.ts` | new | 159 | `9e309ed1e8614c31884954c5c18d230c53e95060` |
| `src/art/index.ts` | update | 22 | `c62f70e6294b1a89cf8c5f6ab3378a7da539b137` |
| `tests/art/a2-1i-clean-edge.test.ts` | new | 166 | `0f51d5ecd403d10c7d0b4c297dcc70b1c04741b9` |
| `tests/FLOOR` | update | 1 | `589edfdcb580828c7324c1811632b585731134e9` |

**Done means:**
- Measure step-size against the kit docs commit you cut from: `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1i.md)"` <= `350` target, hard cap `400` (EA trial against base `27409da9`: `328` changed lines, `+327 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1714 pass / 0 fail`, `FLOOR 1714`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1i-clean-edge.test.ts tests/recipe-parity.test.ts tests/runtime/scene/fx-particles.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 7/7 permanent pins unchanged; `src/core/`, `src/sim/`, `src/runtime/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` show no diff.
- Branch `step/a2-1i-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `f7f0c7a2` on `27409da9`; full diff)

```diff
diff --git a/src/art/clean-edge.ts b/src/art/clean-edge.ts
new file mode 100644
index 00000000..9e309ed1
--- /dev/null
+++ b/src/art/clean-edge.ts
@@ -0,0 +1,159 @@
+import { clamp } from "./blocks.ts";
+import { RECIPE_MAX_DIM } from "./recipe-validate.ts";
+
+/** cleanEdge slope-aware pixel-art upscaler and dialogue portrait helper (A2-1i, EA section 5.5). Pure RGBA -> RGBA, no DOM. */
+export const CLEAN_EDGE_MIN_SCALE = 2;
+export const CLEAN_EDGE_MAX_SCALE = 4;
+export const CLEAN_EDGE_SIM_T = 0.1;
+export const CLEAN_EDGE_MIN_CONTRAST = 0.1;
+export const CLEAN_EDGE_DIST_SCALE = 1.25;
+export const CLEAN_EDGE_ALPHA_EPS = 1e-4;
+export const CLEAN_EDGE_WEIGHTS = { r: 0.3, g: 0.52, b: 0.18, a: 0.85 } as const;
+export const PORTRAIT_DEFAULT_MODE = "nearest" as const;
+export const PORTRAIT_MAX_SIDE = 96;
+
+export type CleanEdgeSource = { readonly w: number; readonly h: number; readonly rgba: Uint8Array | Uint8ClampedArray };
+export type CleanEdgeImage = { readonly w: number; readonly h: number; readonly rgba: Uint8ClampedArray };
+export type PortraitMode = "nearest" | "cleanEdge";
+
+type SlopeKind = "diag" | "shallow" | "steep";
+type Cut = { readonly contrast: number; readonly sx: number; readonly sy: number; readonly kind: SlopeKind; readonly colIndex: number };
+
+const STRIDE = 4, BYTE_MAX = 255, HALF = 0.5, ZERO = 0, ONE = 1, TWO = 2, MIN_DIM = 1;
+const W_SUM = CLEAN_EDGE_WEIGHTS.r + CLEAN_EDGE_WEIGHTS.g + CLEAN_EDGE_WEIGHTS.b + CLEAN_EDGE_WEIGHTS.a;
+const DIAG_NORM = Math.SQRT1_2, SLOPE_NORM = Math.sqrt(1.25);
+const CORNER_DIRS = [-1, 1] as const;
+
+function validateInput(src: CleanEdgeSource, scale: number, maxSide: number, label: string): void {
+  if (typeof src !== "object" || src === null || Array.isArray(src)) {
+    throw new RangeError(`art: ${label} source must be an object`);
+  }
+  const { w, h, rgba } = src;
+  if (!Number.isInteger(w) || !Number.isInteger(h) || w < MIN_DIM || h < MIN_DIM || w > maxSide || h > maxSide) {
+    throw new RangeError(`art: ${label} dimensions must be integers 1..${maxSide}`);
+  }
+  if (!(rgba instanceof Uint8Array || rgba instanceof Uint8ClampedArray) || rgba.length !== w * h * STRIDE) {
+    throw new RangeError(`art: ${label} rgba must be a byte array of length w * h * 4`);
+  }
+  if (!Number.isInteger(scale) || scale < CLEAN_EDGE_MIN_SCALE || scale > CLEAN_EDGE_MAX_SCALE) {
+    throw new RangeError(`art: ${label} scale must be an integer ${CLEAN_EDGE_MIN_SCALE}..${CLEAN_EDGE_MAX_SCALE}`);
+  }
+}
+
+function premultiply(rgba: Uint8Array | Uint8ClampedArray, count: number): Float32Array {
+  const premul = new Float32Array(count * STRIDE);
+  for (let i = ZERO; i < count * STRIDE; i += STRIDE) {
+    const a = (rgba[i + 3] ?? ZERO) / BYTE_MAX;
+    premul[i] = ((rgba[i] ?? ZERO) / BYTE_MAX) * a;
+    premul[i + 1] = ((rgba[i + 1] ?? ZERO) / BYTE_MAX) * a;
+    premul[i + 2] = ((rgba[i + 2] ?? ZERO) / BYTE_MAX) * a;
+    premul[i + 3] = a;
+  }
+  return premul;
+}
+
+function colorDist(premul: Float32Array, i: number, j: number): number {
+  const dr = (premul[i] ?? ZERO) - (premul[j] ?? ZERO), dg = (premul[i + 1] ?? ZERO) - (premul[j + 1] ?? ZERO);
+  const db = (premul[i + 2] ?? ZERO) - (premul[j + 2] ?? ZERO), da = (premul[i + 3] ?? ZERO) - (premul[j + 3] ?? ZERO);
+  const weighted = dr * dr * CLEAN_EDGE_WEIGHTS.r + dg * dg * CLEAN_EDGE_WEIGHTS.g + db * db * CLEAN_EDGE_WEIGHTS.b + da * da * CLEAN_EDGE_WEIGHTS.a;
+  return Math.sqrt(weighted / W_SUM) * CLEAN_EDGE_DIST_SCALE;
+}
+
+const sampleIndex = (x: number, y: number, w: number, h: number): number => (clamp(y, ZERO, h - ONE) * w + clamp(x, ZERO, w - ONE)) * STRIDE;
+
+function findCuts(premul: Float32Array, x: number, y: number, w: number, h: number, centerIndex: number): Cut[] {
+  const cuts: Cut[] = [];
+  for (const sx of CORNER_DIRS) {
+    for (const sy of CORNER_DIRS) {
+      const sideA = sampleIndex(x + sx, y, w, h), sideB = sampleIndex(x, y + sy, w, h);
+      if (colorDist(premul, sideA, sideB) >= CLEAN_EDGE_SIM_T) {
+        continue;
+      }
+      const contrast = colorDist(premul, sideA, centerIndex);
+      if (contrast <= CLEAN_EDGE_MIN_CONTRAST) {
+        continue;
+      }
+      const farRow = colorDist(premul, sampleIndex(x + TWO * sx, y - sy, w, h), centerIndex) < CLEAN_EDGE_SIM_T;
+      const farCol = colorDist(premul, sampleIndex(x - sx, y + TWO * sy, w, h), centerIndex) < CLEAN_EDGE_SIM_T;
+      const kind: SlopeKind = farRow && !farCol ? "shallow" : farCol && !farRow ? "steep" : "diag";
+      cuts.push({ contrast, sx, sy, kind, colIndex: sideA });
+    }
+  }
+  cuts.sort((a, b) => a.contrast - b.contrast);
+  return cuts;
+}
+
+function nearestUpscale(src: CleanEdgeSource, scale: number): CleanEdgeImage {
+  const outW = src.w * scale, outH = src.h * scale;
+  const rgba = new Uint8ClampedArray(outW * outH * STRIDE);
+  for (let y = ZERO; y < src.h; y++) {
+    for (let x = ZERO; x < src.w; x++) {
+      const si = (y * src.w + x) * STRIDE;
+      for (let vy = ZERO; vy < scale; vy++) {
+        const rowBase = (y * scale + vy) * outW;
+        for (let vx = ZERO; vx < scale; vx++) {
+          const oi = (rowBase + x * scale + vx) * STRIDE;
+          for (let ch = ZERO; ch < STRIDE; ch++) {
+            rgba[oi + ch] = src.rgba[si + ch] ?? ZERO;
+          }
+        }
+      }
+    }
+  }
+  return { w: outW, h: outH, rgba };
+}
+
+/** Slope-aware pixel-art upscaler at integer scale 2, 3 or 4. Allocates one output RGBA buffer per call and never mutates src. */
+export function cleanEdgeUpscale(src: CleanEdgeSource, scale: number): CleanEdgeImage {
+  validateInput(src, scale, RECIPE_MAX_DIM, "cleanEdge");
+  const { w, h } = src;
+  const premul = premultiply(src.rgba, w * h);
+  const outW = w * scale, outH = h * scale;
+  const rgba = new Uint8ClampedArray(outW * outH * STRIDE);
+  for (let y = ZERO; y < h; y++) {
+    for (let x = ZERO; x < w; x++) {
+      const ci = (y * w + x) * STRIDE;
+      const cuts = findCuts(premul, x, y, w, h, ci);
+      const er = premul[ci] ?? ZERO, eg = premul[ci + 1] ?? ZERO, eb = premul[ci + 2] ?? ZERO, ea = premul[ci + 3] ?? ZERO;
+      for (let vy = ZERO; vy < scale; vy++) {
+        const v = (vy + HALF) / scale - HALF, rowBase = (y * scale + vy) * outW;
+        for (let vx = ZERO; vx < scale; vx++) {
+          const u = (vx + HALF) / scale - HALF;
+          let r = er, g = eg, b = eb, a = ea;
+          for (const cut of cuts) {
+            const du = HALF - cut.sx * u, dv = HALF - cut.sy * v;
+            const f = cut.kind === "diag" ? HALF - du - dv : cut.kind === "shallow" ? ONE - du - TWO * dv : ONE - TWO * du - dv;
+            const norm = cut.kind === "diag" ? DIAG_NORM : SLOPE_NORM;
+            const cov = clamp(HALF + (f / norm) * scale, ZERO, ONE);
+            if (cov > ZERO) {
+              const inv = ONE - cov;
+              r = r * inv + (premul[cut.colIndex] ?? ZERO) * cov;
+              g = g * inv + (premul[cut.colIndex + 1] ?? ZERO) * cov;
+              b = b * inv + (premul[cut.colIndex + 2] ?? ZERO) * cov;
+              a = a * inv + (premul[cut.colIndex + 3] ?? ZERO) * cov;
+            }
+          }
+          const oi = (rowBase + x * scale + vx) * STRIDE, alpha = clamp(a, ZERO, ONE);
+          const outR = alpha > CLEAN_EDGE_ALPHA_EPS ? clamp(r / alpha, ZERO, ONE) : ZERO;
+          const outG = alpha > CLEAN_EDGE_ALPHA_EPS ? clamp(g / alpha, ZERO, ONE) : ZERO;
+          const outB = alpha > CLEAN_EDGE_ALPHA_EPS ? clamp(b / alpha, ZERO, ONE) : ZERO;
+          rgba[oi] = Math.floor(outR * BYTE_MAX + HALF);
+          rgba[oi + 1] = Math.floor(outG * BYTE_MAX + HALF);
+          rgba[oi + 2] = Math.floor(outB * BYTE_MAX + HALF);
+          rgba[oi + 3] = Math.floor(alpha * BYTE_MAX + HALF);
+        }
+      }
+    }
+  }
+  return { w: outW, h: outH, rgba };
+}
+
+/** Dialogue-box speaker portrait pixels. Defaults to Nearest-Neighbor (spec section 5.5 line 304, t3222u); opt-in "cleanEdge" calls cleanEdgeUpscale. Future dialogue box must draw with imageSmoothingEnabled = false. */
+export function portraitPixels(src: CleanEdgeSource, scale: number, mode?: PortraitMode): CleanEdgeImage {
+  const chosen = mode ?? PORTRAIT_DEFAULT_MODE;
+  if (chosen !== "nearest" && chosen !== "cleanEdge") {
+    throw new RangeError(`art: unknown portrait mode "${String(chosen)}"`);
+  }
+  validateInput(src, scale, PORTRAIT_MAX_SIDE, "portrait");
+  return chosen === "cleanEdge" ? cleanEdgeUpscale(src, scale) : nearestUpscale(src, scale);
+}
diff --git a/src/art/index.ts b/src/art/index.ts
index 035b41ba..c62f70e6 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -19,3 +19,4 @@ export { ANCHOR_DEFAULT, AT_OFFSET_DEFAULT, AT_POS_DEFAULT, placeAt, registerAnc
 export { NORMAL_BEVEL_PX, NORMAL_CHAMFER_DIAG, NORMAL_CHAMFER_ORTHO, NORMAL_HEIGHT_SCALE, NORMAL_LUMA_WEIGHT, bakeNormalMap, bakeRecipeNormalMap, type NormalMap, type NormalMapOptions, type NormalMapResult, type NormalMapSource } from "./normal-map.ts";
 export { LINT_SEAM_DELTA_MAX, TILE_SEAMLESS_DEFAULTS, TILE_VARIANTS, bakeRecipeSeamlessTile, bakeSeamlessTile, tileSeam, tileVariant, torusNoise, type SeamlessTile, type SeamlessTileOptions, type SeamlessTileResult, type TileCell, type TileSeamSource, type TileSeamReport, type TorusNoiseOptions } from "./tile-seamless.ts";
 export { AUTOTILE_DITHER_WIDTH, AUTOTILE_REF_TILE, AUTOTILE_SKIRT_PX, BLOB47_MASKS, autotileBorderSeam, autotileTile, bakeAutotile, bakeAutotileDoc, canonicalBlobMask, type AutotileAtlas } from "./autotile.ts";
+export { CLEAN_EDGE_ALPHA_EPS, CLEAN_EDGE_DIST_SCALE, CLEAN_EDGE_MAX_SCALE, CLEAN_EDGE_MIN_CONTRAST, CLEAN_EDGE_MIN_SCALE, CLEAN_EDGE_SIM_T, CLEAN_EDGE_WEIGHTS, PORTRAIT_DEFAULT_MODE, PORTRAIT_MAX_SIDE, cleanEdgeUpscale, portraitPixels, type CleanEdgeImage, type CleanEdgeSource, type PortraitMode } from "./clean-edge.ts";
diff --git a/tests/FLOOR b/tests/FLOOR
index 5ceb2bca..589edfdc 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1708
+1714
diff --git a/tests/art/a2-1i-clean-edge.test.ts b/tests/art/a2-1i-clean-edge.test.ts
new file mode 100644
index 00000000..0f51d5ec
--- /dev/null
+++ b/tests/art/a2-1i-clean-edge.test.ts
@@ -0,0 +1,166 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { CLEAN_EDGE_MAX_SCALE, PORTRAIT_DEFAULT_MODE, PORTRAIT_MAX_SIDE, RECIPE_MAX_DIM, bakeRecipe, cleanEdgeUpscale, portraitPixels, type ArtRecipe, type CleanEdgeImage, type CleanEdgeSource, type PortraitMode } from "../../src/art/index.ts";
+import { lookBox, turnTag } from "../../src/runtime/render/fx-look.ts";
+
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+
+type Rgba = readonly [number, number, number, number];
+const DARK: Rgba = [20, 22, 32, 255], LIGHT: Rgba = [240, 232, 212, 255], MID: Rgba = [140, 140, 140, 255];
+const HIGH_GREY: Rgba = [160, 160, 160, 255], LOW_GREY: Rgba = [120, 120, 120, 255];
+const CLEAR: Rgba = [0, 0, 0, 0], CLEAR_RED: Rgba = [255, 0, 0, 0], ZERO = 0, EMPTY = "";
+const DIAG_ROWS = ["........", "......#.", ".....##.", "....###.", "...####.", "..#####.", ".######.", "........"] as const;
+
+function gridImage(rows: readonly string[], palette: Readonly<Record<string, Rgba>>): CleanEdgeSource {
+  const h = rows.length, w = rows[0]?.length ?? ZERO;
+  const rgba = new Uint8ClampedArray(w * h * 4);
+  for (let y = 0; y < h; y++) {
+    const row = rows[y] ?? EMPTY;
+    for (let x = 0; x < w; x++) {
+      const col = palette[row[x] ?? EMPTY] ?? CLEAR;
+      rgba.set(col, (y * w + x) * 4);
+    }
+  }
+  return { w, h, rgba };
+}
+
+function plainNearest(src: CleanEdgeSource, scale: number): CleanEdgeImage {
+  const w = src.w * scale, h = src.h * scale;
+  const rgba = new Uint8ClampedArray(w * h * 4);
+  for (let y = 0; y < h; y++) {
+    const sy = Math.floor(y / scale);
+    for (let x = 0; x < w; x++) {
+      const si = (sy * src.w + Math.floor(x / scale)) * 4;
+      rgba.set(src.rgba.subarray(si, si + 4), (y * w + x) * 4);
+    }
+  }
+  return { w, h, rgba };
+}
+
+function firstBrightX(img: CleanEdgeImage, y: number, threshold: number): number {
+  for (let x = 0; x < img.w; x++) {
+    const i = (y * img.w + x) * 4;
+    if (0.3 * (img.rgba[i] ?? ZERO) + 0.59 * (img.rgba[i + 1] ?? ZERO) + 0.11 * (img.rgba[i + 2] ?? ZERO) >= threshold) {
+      return x;
+    }
+  }
+  return -1;
+}
+
+function countStairJumps(img: CleanEdgeImage, yStart: number, yEnd: number, threshold: number): number {
+  let jumps = 0;
+  for (let y = yStart + 1; y <= yEnd; y++) {
+    if (Math.abs(firstBrightX(img, y, threshold) - firstBrightX(img, y - 1, threshold)) !== 1) {
+      jumps++;
+    }
+  }
+  return jumps;
+}
+
+function makeBust32(): CleanEdgeSource {
+  const w = 32, h = 32;
+  const rgba = new Uint8ClampedArray(w * h * 4);
+  for (let y = 0; y < h; y++) {
+    for (let x = 0; x < w; x++) {
+      const dx = x - 15.5, dy = y - 11.5;
+      const head = Math.hypot(dx, dy);
+      const shoulder = y >= 20 && Math.abs(dx) <= 6 + (y - 20);
+      if (head <= 7.2) {
+        rgba.set(head > 6 ? [30, 26, 40, 255] : y < 9 ? [70, 48, 36, 255] : [232, 188, 152, 255], (y * w + x) * 4);
+      } else if (shoulder) {
+        rgba.set(Math.abs(dx) > 5 + (y - 20) ? [28, 32, 48, 255] : [68, 108, 168, 255], (y * w + x) * 4);
+      }
+    }
+  }
+  return { w, h, rgba };
+}
+
+test("A2-1i cleanEdgeUpscale scales 2x/3x/4x and keeps flat opaque and semi-transparent areas unchanged", () => {
+  const flatOpaque = gridImage(["#####", "#####", "#####", "#####"], { "#": LIGHT });
+  const flatSemi = gridImage(["sss", "sss"], { s: [90, 140, 200, 128] });
+  for (const scale of [2, 3, CLEAN_EDGE_MAX_SCALE]) {
+    const o = cleanEdgeUpscale(flatOpaque, scale);
+    assert.deepEqual([o.w, o.h, o.rgba.length], [5 * scale, 4 * scale, 5 * 4 * scale * scale * 4]);
+    assert.deepEqual(o.rgba, plainNearest(flatOpaque, scale).rgba);
+    assert.deepEqual(cleanEdgeUpscale(flatSemi, scale).rgba, plainNearest(flatSemi, scale).rgba);
+  }
+});
+
+test("A2-1i smooths 45-degree, 2:1 shallow and 1:2 steep slopes and lets highest contrast win", () => {
+  const diag = gridImage(DIAG_ROWS, { ".": DARK, "#": LIGHT });
+  for (const scale of [3, 4]) {
+    const smooth = cleanEdgeUpscale(diag, scale), near = plainNearest(diag, scale);
+    const y0 = 2 * scale, y1 = 5 * scale - 1;
+    assert.equal(countStairJumps(smooth, y0, y1, 128), 0);
+    assert.ok(countStairJumps(smooth, y0, y1, 128) < countStairJumps(near, y0, y1, 128));
+  }
+  const shallow = gridImage(["......##", "....####", "..######", "########"], { ".": DARK, "#": LIGHT });
+  const sh4 = cleanEdgeUpscale(shallow, 4);
+  assert.deepEqual([4, 5, 6, 7].map((y) => firstBrightX(sh4, y, 128)), [19, 17, 15, 13]);
+  const steep = gridImage(["...#", "...#", "..##", "..##", ".###", ".###", "####", "####"], { ".": DARK, "#": LIGHT });
+  const st4 = cleanEdgeUpscale(steep, 4);
+  assert.deepEqual([4, 6, 8, 10].map((y) => firstBrightX(st4, y, 128)), [12, 11, 10, 9]);
+  const compete = gridImage(["BBBBB", "BBBBB", "HHELB", "EEEEE"], { E: DARK, B: MID, H: HIGH_GREY, L: LOW_GREY });
+  const c4 = cleanEdgeUpscale(compete, 4);
+  const overlapR = c4.rgba[(8 * c4.w + 10) * 4] ?? ZERO;
+  assert.ok(overlapR > 145, "expected high-contrast H=160 to win over L=120, got " + overlapR);
+});
+
+test("A2-1i treats transparency as a colour and clamps borders without inventing edges", () => {
+  const a = cleanEdgeUpscale(gridImage(DIAG_ROWS, { ".": CLEAR, "#": LIGHT }), 3);
+  const b = cleanEdgeUpscale(gridImage(DIAG_ROWS, { ".": CLEAR_RED, "#": LIGHT }), 3);
+  assert.deepEqual(a.rgba, b.rgba);
+  let blendedAlpha = 0;
+  for (let i = 3; i < a.rgba.length; i += 4) {
+    const alpha = a.rgba[i] ?? ZERO;
+    if (alpha > 0 && alpha < 255) {
+      blendedAlpha++;
+    }
+  }
+  assert.ok(blendedAlpha > 0);
+  const split = gridImage(["..##", "..##", "..##", "..##"], { ".": DARK, "#": LIGHT });
+  assert.deepEqual(cleanEdgeUpscale(split, 3).rgba, plainNearest(split, 3).rgba);
+});
+
+test("A2-1i portraitPixels defaults to nearest on a 32x32 bust and matches cleanEdgeUpscale on opt-in", () => {
+  assert.equal(PORTRAIT_DEFAULT_MODE, "nearest");
+  const bust = makeBust32();
+  for (const scale of [2, 3, 4]) {
+    const expectedNear = plainNearest(bust, scale);
+    assert.deepEqual(portraitPixels(bust, scale).rgba, expectedNear.rgba);
+    assert.deepEqual(portraitPixels(bust, scale, "nearest").rgba, expectedNear.rgba);
+    const smooth = portraitPixels(bust, scale, "cleanEdge");
+    assert.deepEqual(smooth.rgba, cleanEdgeUpscale(bust, scale).rgba);
+    assert.notDeepEqual(smooth.rgba, expectedNear.rgba);
+  }
+});
+
+test("A2-1i refuses bad scale, oversize inputs, malformed sources and unknown portrait mode", () => {
+  const ok = gridImage(["##", "##"], { "#": LIGHT });
+  for (const badScale of [0, 1, 5, 2.5, Number.NaN, -2]) {
+    assert.throws(() => cleanEdgeUpscale(ok, badScale), RangeError);
+    assert.throws(() => portraitPixels(ok, badScale), RangeError);
+  }
+  assert.throws(() => cleanEdgeUpscale({ w: RECIPE_MAX_DIM + 1, h: 1, rgba: new Uint8ClampedArray((RECIPE_MAX_DIM + 1) * 4) }, 2), RangeError);
+  assert.throws(() => portraitPixels({ w: PORTRAIT_MAX_SIDE + 1, h: 1, rgba: new Uint8ClampedArray((PORTRAIT_MAX_SIDE + 1) * 4) }, 2), RangeError);
+  assert.equal(portraitPixels({ w: PORTRAIT_MAX_SIDE, h: PORTRAIT_MAX_SIDE, rgba: new Uint8ClampedArray(PORTRAIT_MAX_SIDE * PORTRAIT_MAX_SIDE * 4) }, 2).w, PORTRAIT_MAX_SIDE * 2);
+  assert.throws(() => cleanEdgeUpscale(null as unknown as CleanEdgeSource, 2), RangeError);
+  assert.throws(() => cleanEdgeUpscale({ w: 0, h: 2, rgba: new Uint8ClampedArray(0) }, 2), RangeError);
+  assert.throws(() => cleanEdgeUpscale({ w: 2, h: 2, rgba: new Uint8ClampedArray(8) }, 2), RangeError);
+  assert.throws(() => cleanEdgeUpscale({ w: 2, h: 2, rgba: Array.from({ length: 16 }, () => 0) as unknown as Uint8ClampedArray }, 2), RangeError);
+  assert.throws(() => portraitPixels(ok, 2, "bilinear" as unknown as PortraitMode), RangeError);
+});
+
+test("A2-1i is deterministic, leaves inputs unchanged, and preserves r/n look tags and v1 goldens", () => {
+  const bust = makeBust32(), snap = new Uint8ClampedArray(bust.rgba);
+  assert.deepEqual(cleanEdgeUpscale(bust, 3).rgba, cleanEdgeUpscale(bust, 3).rgba);
+  assert.deepEqual(portraitPixels(bust, 3).rgba, portraitPixels(bust, 3).rgba);
+  assert.deepEqual(bust.rgba, snap);
+  assert.deepEqual([turnTag(22.5, false), turnTag(30, true), lookBox(8, 4, "r4")], ["r1", "n2", { w: 9, h: 9, ox: 0.5, oy: 2.5 }]);
+  const moss = bakeRecipe(MOSS, undefined, 0, 32);
+  assert.ok(moss.ok);
+  assert.equal(createHash("sha256").update(moss.baked.rgba).digest("hex"), MOSS_SHA);
+});
```
