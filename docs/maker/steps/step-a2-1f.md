# Step A2-1f r1: Normal map export

- **Step id:** `step-a2-1f` (Phase 1c.2 Wave 2 Step `A2-1f r1`, Normal map export, 6th of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1f-r1-chatA`
- **Hand-back:** `handback/step-a2-1f/r1/HANDBACK.md`
- **Base:** `origin/main` `a832211bfe6b1d151be15ff0dff1ae81007cc165` (`FLOOR 1692`), or the docs-only commit that added `docs/maker/steps/step-a2-1f.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1f.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add a derived pre-outline 2D normal map for Sketchbook and later lighting. New module `src/art/normal-map.ts` builds a tangent-space RGB8 map from pre-outline colour and op attribution, and `src/art/index.ts` exports it. This follows the EA architecture slice row "A2-1f Normal map export" and section 5.3, and CN-038 `normal-meta` v1. Bump `tests/FLOOR` from `1692` to `1698`.

### 1. Height, normals and packing (`src/art/normal-map.ts`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- `bakeNormalMap(src, options?)` takes `{ w, h, rgba, owner? }` and returns `{ w, h, rgba }` with `rgba` a `Uint8ClampedArray`.
  - A pixel is inside a region when its alpha is not 0 and, when `owner` is given, its owner is `>= 0`. Owner `< 0` marks outer-outline or unowned pixels, which count as outside. With no `owner`, every opaque pixel is one region.
  - `w` and `h` must be integers from `1` to `RECIPE_MAX_DIM` (`256`). Otherwise, or when `rgba` length is not `w * h * 4` or `owner` length is not `w * h`, throw `RangeError`. Inputs are never mutated.
- **Height:** two-pass Chamfer 3-4 distance (`NORMAL_CHAMFER_ORTHO = 3`, `NORMAL_CHAMFER_DIAG = 4`) from each region pixel to the nearest pixel outside its own region. A different owner, a transparent pixel, an owner `< 0` pixel, and the canvas border all count as outside. The stored SDF is not kept after the bake, so Chamfer on the alpha mask is the distance used for every op, v1 and v2.
- **Per-op normalisation:** each owner region's distance is divided by that region's own span, `min(region max distance, NORMAL_BEVEL_PX * 3)`, with `NORMAL_BEVEL_PX = 4`. Distances at or past the span become height `1`. A region whose max distance is `0` gets height `0`. Two touching ops therefore keep a seam instead of merging into one distance blob, and the interior of a wide region is flat.
- **Luminance:** height = shape height + `lumaWeight` * Rec. 709 luminance of the input colour (`0.2126 R + 0.7152 G + 0.0722 B`, divided by `255`). Default `lumaWeight` is `NORMAL_LUMA_WEIGHT = 0.35`. `lumaWeight: 0` disables the mix. Brighter pixels are higher, so neighbouring normals tilt away from a bright patch, like a small bump.
- **Normals:** 3x3 Sobel on the height field, divided by `8`. Outside the canvas and outside every region, height reads as `0`. `nx = -gx * NORMAL_HEIGHT_SCALE`, `ny = -gy * NORMAL_HEIGHT_SCALE`, `nz = 1`, with `NORMAL_HEIGHT_SCALE = 2`, then normalise. The y axis is down, matching CN-038 `yAxis: "down"` and the shipped `LIGHT` (top-left light has negative y).
- **Packing:** `Math.round(clamp(n * 0.5 + 0.5, 0, 1) * 255)`. Flat `(0, 0, 1)` packs to `(128, 128, 255, 255)`. Outside pixels are `(0, 0, 0, 0)`. Opaque output alpha is `255`. Left edge `R < 128`, right edge `R > 128`, top edge `G < 128` (tilts up), bottom edge `G > 128` (tilts down).

### 2. Recipe helper (`bakeRecipeNormalMap`)

- `bakeRecipeNormalMap(doc, params, seed, tile, options?)` returns `{ ok: true, normal }` or the recipe failure from validation/bake.
- It shallow-copies the document. For `formatVersion === 2`, it deletes `finish` on the copy only, so sel-out, AO, finish dither and ink outline are not applied. Per-op `shade.texture` and `shade.dither` stay, because they are part of the painted colour before sel-out.
- It calls `bakeRecipeInspect` on the copy. Outer-outline pixels are opaque with attribution `-1`, so passing `opIndex` as `owner` drops them. The result is the pre-outline, pre-sel-out map. Toggling sel-out, AO, finish dither or outline style does not change it.
- `bakeRecipe` and `bakeRecipeInspect` are not modified. Their `rgba` stays byte-identical to each other, and v1 pixels stay unchanged. The input document is never mutated. The map is returned to the caller and never written into a project.

### 3. Tests and FLOOR

- `tests/art/a2-1f-normal-map.test.ts` adds 6 tests: (1) flat packing `(128, 128, 255, 255)`, empty buffer all zero, `1x1` flat, wide interior flat, output is `Uint8ClampedArray`; (2) left/right/top/bottom edges tilt outward, opaque alpha `255`, blue above `128`; (3) touching ops with different owners keep a seam, a one-pixel region is flat, and an all-`-1` owner clears the map; (4) a bright patch tilts the pixel left of it to `R < 128` and the pixel right of it to `R > 128`, and `lumaWeight: 0` leaves the flat interior flat; (5) a v2 recipe with sel-out, AO, finish dither and ink outline matches the same recipe with no finish, outline pixels are transparent in the map, the document is unchanged, and inspect rgba equals bake rgba; (6) a flat ellipse dome points outward on all four sides, inputs are unchanged, two runs match, zero/oversized/mismatched buffers throw `RangeError`, an invalid recipe fails, and v1 `moss-crate@1` golden `5c8bbaec...` stays.
- Update `tests/FLOOR` from `1692` to `1698`.

## Out of scope / do not touch

- No Sketchbook view, no PNG export, no `fx-light`, no WebGL lighting, no stored `normal-meta` document.
- No Wave 3 features: seamless tiles, autotiles, `cleanEdge`.
- `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/recipe-finish.ts`, `src/art/recipe-validate.ts`, `src/art/sel-out.ts` and `src/project/` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged; derived normal data is returned, never written into projects.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins: `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

- The slice edits only `src/art/index.ts` besides the new module and tests, so the pre-outline buffer is obtained by baking a copy with v2 `finish` removed, not by changing the bake.
- Chamfer 3-4 on the alpha mask is used instead of the SDF, because the SDF is not retained after rasterising and v1 ops have no SDF.
- `NORMAL_BEVEL_PX = 4` caps the normalised Chamfer height. Without the cap, a wide rectangle is a roof whose interior keeps a constant slope, so the interior would not be flat. The cap is an EA choice; the locked spec names the distance and the per-op normalisation, not a bevel width.
- `NORMAL_LUMA_WEIGHT = 0.35` and `NORMAL_HEIGHT_SCALE = 2` are named defaults. The spec names `NORMAL_LUMA_WEIGHT` but gives no value.
- Sign convention: outward normals, y down. Top edge green is below `128`.
- `step-size` is `276` counted lines (`+275 -1`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/normal-map.ts` | new | 130 | `7290bfd8bc8bc5ffd061ebde08fa1f9b300e5fae` |
| `src/art/index.ts` | update | 19 | `3f4df3318b93dafcffc479d3ab52d88e0c68d8b9` |
| `tests/art/a2-1f-normal-map.test.ts` | new | 143 | `ce540d603c7a62ecb2b1c16e9703567fb497454a` |
| `tests/FLOOR` | update | 1 | `4e43fed58372fd7e9db11476f0c56bf30f751c06` |

**Done means:**
- `bash scripts/step-size.sh a832211bfe6b1d151be15ff0dff1ae81007cc165` <= `350` target, hard cap `400` (trial `276` changed lines, `+275 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1698 pass / 0 fail`, `FLOOR 1698`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1f-normal-map.test.ts tests/art/a2-1e-mirror-shadow.test.ts tests/recipe-parity.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 7/7 permanent pins unchanged (`tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`); `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` show no diff.
- Branch `step/a2-1f-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `6e0c1ed7` on `a832211b`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 2271572..3f4df33 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -16,3 +16,4 @@ export { SEL_OUT_DEFAULTS, applyContactAo, applyFinishSelOutAo, applySelOut, typ
 export { SDF_LIMITS, SMIN_DEFAULT_K, countSdfLeaves, countSdfNodes, sdfBounds, sdfCapsule, sdfCos, sdfEval, sdfPoly, sdfSin, sdfSmin, type SdfBox } from "./sdf.ts";
 export { V2_DEFAULTS, applyV2Op, resolveV2Mats, v2Material, type V2Sink, type V2State, type V2Target } from "./recipe-v2-ops.ts";
 export { ANCHOR_DEFAULT, AT_OFFSET_DEFAULT, AT_POS_DEFAULT, placeAt, registerAnchors, resolveAt, writtenBox, type AnchorBook, type AnchorBox, type AnchorPoint } from "./sockets.ts";
+export { NORMAL_BEVEL_PX, NORMAL_CHAMFER_DIAG, NORMAL_CHAMFER_ORTHO, NORMAL_HEIGHT_SCALE, NORMAL_LUMA_WEIGHT, bakeNormalMap, bakeRecipeNormalMap, type NormalMap, type NormalMapOptions, type NormalMapResult, type NormalMapSource } from "./normal-map.ts";
diff --git a/src/art/normal-map.ts b/src/art/normal-map.ts
new file mode 100644
index 0000000..7290bfd
--- /dev/null
+++ b/src/art/normal-map.ts
@@ -0,0 +1,130 @@
+import { bakeRecipeInspect } from "./recipe-inspect.ts";
+import { RECIPE_MAX_DIM, type RecipeFail } from "./recipe-validate.ts";
+import type { RecipeParamValues } from "./recipe-bake.ts";
+/** Pre-outline 2D normal map export (A2-1f, EA section 5.3, CN-038 normal-meta v1). Derived only: never stored in projects, never written back into inputs. */
+/** NORMAL_BEVEL_PX: distance from the region edge, in pixels, after which the Chamfer height stays 1, so a wide interior is flat. NORMAL_LUMA_WEIGHT: share of the pre-outline luminance added to the normalised Chamfer height. NORMAL_HEIGHT_SCALE: Sobel gradient multiplier. Chamfer 3-4 costs are in third-pixels. */
+export const NORMAL_LUMA_WEIGHT = 0.35, NORMAL_HEIGHT_SCALE = 2, NORMAL_FLAT_Z = 1, NORMAL_BEVEL_PX = 4;
+export const NORMAL_CHAMFER_ORTHO = 3, NORMAL_CHAMFER_DIAG = 4, NORMAL_NO_OWNER = -1, NORMAL_WHOLE_REGION = 0;
+export const NORMAL_LUMA_R = 0.2126, NORMAL_LUMA_G = 0.7152, NORMAL_LUMA_B = 0.0722, NORMAL_BYTE_MAX = 255, NORMAL_HALF = 0.5, NORMAL_PACK_MID = 128;
+const STRIDE = 4, ALPHA = 3, RED = 0, GREEN = 1, BLUE = 2, ZERO = 0, ONE = 1, INF = 1e9, MIN_DIM = 1;
+const SOBEL_SIDE = 2, SOBEL_CORNER = 1, SOBEL_DIV = 8;
+/** Direct input: pre-outline RGBA (alpha 0 = outside the shape) and optional op attribution (owner < 0 marks outline or unowned pixels, which count as outside). */
+export type NormalMapSource = { readonly w: number; readonly h: number; readonly rgba: Uint8Array | Uint8ClampedArray; readonly owner?: ArrayLike<number> };
+export type NormalMapOptions = { readonly lumaWeight?: number };
+/** Tangent-space RGB8 normal map, y axis down: flat = (128, 128, 255, 255), outside = (0, 0, 0, 0). */
+export type NormalMap = { readonly w: number; readonly h: number; readonly rgba: Uint8ClampedArray };
+export type NormalMapResult = { readonly ok: true; readonly normal: NormalMap } | RecipeFail;
+const byte = (buf: ArrayLike<number>, i: number): number => buf[i] ?? ZERO;
+const dimsOk = (w: number, h: number): boolean => Number.isInteger(w) && Number.isInteger(h) && w >= MIN_DIM && h >= MIN_DIM && w <= RECIPE_MAX_DIM && h <= RECIPE_MAX_DIM;
+const pack = (n: number): number => Math.round(Math.min(Math.max(n * NORMAL_HALF + NORMAL_HALF, ZERO), ONE) * NORMAL_BYTE_MAX);
+/** Two-pass Chamfer 3-4 distance from each region pixel to the nearest pixel outside its own region (other region, outside, or canvas border). */
+function chamfer(region: Int32Array, w: number, h: number): Float64Array {
+  const d = new Float64Array(w * h);
+  for (let i = ZERO; i < d.length; i++) {
+    d[i] = byte(region, i) === NORMAL_NO_OWNER ? ZERO : INF;
+  }
+  const relax = (i: number, x: number, y: number, dx: number, dy: number, cost: number): void => {
+    const nx = x + dx, ny = y + dy;
+    if (nx < ZERO || ny < ZERO || nx >= w || ny >= h) {
+      d[i] = Math.min(byte(d, i), cost);
+      return;
+    }
+    const j = ny * w + nx, outside = byte(region, j) !== byte(region, i), cand = outside ? cost : byte(d, j) + cost;
+    d[i] = Math.min(byte(d, i), cand);
+  };
+  for (let y = ZERO; y < h; y++) {
+    for (let x = ZERO; x < w; x++) {
+      const i = y * w + x;
+      if (byte(region, i) === NORMAL_NO_OWNER) {
+        continue;
+      }
+      relax(i, x, y, -ONE, ZERO, NORMAL_CHAMFER_ORTHO);
+      relax(i, x, y, ZERO, -ONE, NORMAL_CHAMFER_ORTHO);
+      relax(i, x, y, -ONE, -ONE, NORMAL_CHAMFER_DIAG);
+      relax(i, x, y, ONE, -ONE, NORMAL_CHAMFER_DIAG);
+    }
+  }
+  for (let y = h - ONE; y >= ZERO; y--) {
+    for (let x = w - ONE; x >= ZERO; x--) {
+      const i = y * w + x;
+      if (byte(region, i) === NORMAL_NO_OWNER) {
+        continue;
+      }
+      relax(i, x, y, ONE, ZERO, NORMAL_CHAMFER_ORTHO);
+      relax(i, x, y, ZERO, ONE, NORMAL_CHAMFER_ORTHO);
+      relax(i, x, y, ONE, ONE, NORMAL_CHAMFER_DIAG);
+      relax(i, x, y, -ONE, ONE, NORMAL_CHAMFER_DIAG);
+    }
+  }
+  return d;
+}
+/** Height at a sample: outside the canvas or outside every region reads as 0, so shape edges slope down to the outside. */
+const heightAt = (height: Float64Array, region: Int32Array, w: number, h: number, x: number, y: number): number => (x < ZERO || y < ZERO || x >= w || y >= h || byte(region, y * w + x) === NORMAL_NO_OWNER ? ZERO : byte(height, y * w + x));
+/** Builds the normal map from a pre-outline RGBA buffer. Inputs are never mutated. Invalid, zero or oversized dimensions throw a RangeError. */
+export function bakeNormalMap(src: NormalMapSource, options?: NormalMapOptions): NormalMap {
+  const { w, h, rgba, owner } = src;
+  if (!dimsOk(w, h)) {
+    throw new RangeError("art: normal map size must be integers 1..256");
+  }
+  if (rgba.length !== w * h * STRIDE) {
+    throw new RangeError("art: normal map rgba length must be w * h * 4");
+  }
+  if (owner !== undefined && owner.length !== w * h) {
+    throw new RangeError("art: normal map owner length must be w * h");
+  }
+  const weight = options?.lumaWeight ?? NORMAL_LUMA_WEIGHT, n = w * h, region = new Int32Array(n);
+  for (let i = ZERO; i < n; i++) {
+    const solid = byte(rgba, i * STRIDE + ALPHA) !== ZERO && (owner === undefined || byte(owner, i) >= ZERO);
+    region[i] = solid ? (owner === undefined ? NORMAL_WHOLE_REGION : byte(owner, i)) : NORMAL_NO_OWNER;
+  }
+  const dist = chamfer(region, w, h), peak = new Map<number, number>();
+  for (let i = ZERO; i < n; i++) {
+    const r = byte(region, i);
+    if (r !== NORMAL_NO_OWNER) {
+      peak.set(r, Math.max(peak.get(r) ?? ZERO, byte(dist, i)));
+    }
+  }
+  const height = new Float64Array(n);
+  for (let i = ZERO; i < n; i++) {
+    const r = byte(region, i);
+    if (r === NORMAL_NO_OWNER) {
+      continue;
+    }
+    const top = peak.get(r) ?? ZERO, span = Math.min(top, NORMAL_BEVEL_PX * NORMAL_CHAMFER_ORTHO), shape = span > ZERO ? Math.min(byte(dist, i), span) / span : ZERO;
+    const luma = (NORMAL_LUMA_R * byte(rgba, i * STRIDE + RED) + NORMAL_LUMA_G * byte(rgba, i * STRIDE + GREEN) + NORMAL_LUMA_B * byte(rgba, i * STRIDE + BLUE)) / NORMAL_BYTE_MAX;
+    height[i] = shape + weight * luma;
+  }
+  const out = new Uint8ClampedArray(n * STRIDE);
+  for (let y = ZERO; y < h; y++) {
+    for (let x = ZERO; x < w; x++) {
+      const i = y * w + x;
+      if (byte(region, i) === NORMAL_NO_OWNER) {
+        continue;
+      }
+      const s = (dx: number, dy: number): number => heightAt(height, region, w, h, x + dx, y + dy);
+      const gx = (SOBEL_CORNER * s(ONE, -ONE) + SOBEL_SIDE * s(ONE, ZERO) + SOBEL_CORNER * s(ONE, ONE) - SOBEL_CORNER * s(-ONE, -ONE) - SOBEL_SIDE * s(-ONE, ZERO) - SOBEL_CORNER * s(-ONE, ONE)) / SOBEL_DIV;
+      const gy = (SOBEL_CORNER * s(-ONE, ONE) + SOBEL_SIDE * s(ZERO, ONE) + SOBEL_CORNER * s(ONE, ONE) - SOBEL_CORNER * s(-ONE, -ONE) - SOBEL_SIDE * s(ZERO, -ONE) - SOBEL_CORNER * s(ONE, -ONE)) / SOBEL_DIV;
+      const nx = -gx * NORMAL_HEIGHT_SCALE, ny = -gy * NORMAL_HEIGHT_SCALE, len = Math.sqrt(nx * nx + ny * ny + NORMAL_FLAT_Z * NORMAL_FLAT_Z);
+      out[i * STRIDE + RED] = pack(nx / len);
+      out[i * STRIDE + GREEN] = pack(ny / len);
+      out[i * STRIDE + BLUE] = pack(NORMAL_FLAT_Z / len);
+      out[i * STRIDE + ALPHA] = NORMAL_BYTE_MAX;
+    }
+  }
+  return { w, h, rgba: out };
+}
+/** Recipe helper: inspect bake of a copy whose v2 finish keeps only its pre-sel-out passes, then drops outer-outline pixels (owner < 0). The input document is never mutated; bakeRecipe output is unchanged. */
+export function bakeRecipeNormalMap(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number, options?: NormalMapOptions): NormalMapResult {
+  const copy = typeof doc === "object" && doc !== null && !Array.isArray(doc) ? { ...(doc as Record<string, unknown>) } : doc;
+  if (typeof copy === "object" && copy !== null && (copy as Record<string, unknown>)["formatVersion"] === 2) {
+    const fin = (copy as Record<string, unknown>)["finish"];
+    if (typeof fin === "object" && fin !== null) {
+      delete (copy as Record<string, unknown>)["finish"];
+    }
+  }
+  const seen = bakeRecipeInspect(copy, params, seed, tile);
+  if (!seen.ok) {
+    return seen;
+  }
+  return { ok: true, normal: bakeNormalMap({ w: seen.baked.w, h: seen.baked.h, rgba: seen.baked.rgba, owner: seen.attribution.opIndex }, options) };
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index f245d2b..4e43fed 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1692
+1698
diff --git a/tests/art/a2-1f-normal-map.test.ts b/tests/art/a2-1f-normal-map.test.ts
new file mode 100644
index 0000000..ce540d6
--- /dev/null
+++ b/tests/art/a2-1f-normal-map.test.ts
@@ -0,0 +1,143 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { bakeNormalMap, bakeRecipe, bakeRecipeInspect, bakeRecipeNormalMap, NORMAL_LUMA_WEIGHT, type ArtRecipe } from "../../src/art/index.ts";
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", SEED = 0, TILE = 32, STRIDE = 4, CLEAR = 0, OPAQUE = 255, FLAT_R = 128, FLAT_B = 255;
+const NO_OWNER = -1;
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+const same = (a: ArrayLike<number>, b: ArrayLike<number>): boolean => Buffer.from(Array.from(a)).equals(Buffer.from(Array.from(b)));
+const doc = (ops: readonly unknown[], extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "normal-test", version: 1, name: "Normal Test", size: { w: 24, h: 28 }, foot: [12, 26], ops, ...extra });
+const px = (m: { readonly w: number; readonly rgba: Uint8ClampedArray }, x: number, y: number): number[] => Array.from(m.rgba.slice((y * m.w + x) * STRIDE, (y * m.w + x) * STRIDE + STRIDE));
+const solid = (w: number, h: number, x0: number, y0: number, x1: number, y1: number, rgb: readonly number[] = [120, 120, 120]): Uint8Array => {
+  const rgba = new Uint8Array(w * h * STRIDE);
+  for (let y = y0; y <= y1; y++) {
+    for (let x = x0; x <= x1; x++) {
+      rgba.set([rgb[0] ?? CLEAR, rgb[1] ?? CLEAR, rgb[2] ?? CLEAR, OPAQUE], (y * w + x) * STRIDE);
+    }
+  }
+  return rgba;
+};
+const normalOf = (d: unknown) => {
+  const r = bakeRecipeNormalMap(d, undefined, SEED, TILE);
+  assert.equal(r.ok, true, JSON.stringify(r));
+  if (!r.ok) {
+    throw new Error("normal bake failed");
+  }
+  return r.normal;
+};
+test("A2-1f packs flat as (128, 128, 255, 255), outside as (0, 0, 0, 0), and returns a clamped buffer", () => {
+  assert.equal(Math.round((0 * 0.5 + 0.5) * 255), FLAT_R);
+  assert.equal(Math.round((1 * 0.5 + 0.5) * 255), OPAQUE);
+  const one = bakeNormalMap({ w: 1, h: 1, rgba: new Uint8Array([10, 20, 30, OPAQUE]) });
+  assert.deepEqual(Array.from(one.rgba), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
+  assert.equal(one.rgba instanceof Uint8ClampedArray, true);
+  const empty = bakeNormalMap({ w: 3, h: 2, rgba: new Uint8Array(3 * 2 * STRIDE) });
+  assert.equal(empty.rgba.every((v) => v === CLEAR), true);
+  const big = bakeNormalMap({ w: 40, h: 40, rgba: solid(40, 40, 2, 2, 37, 37) }, { lumaWeight: 0 });
+  assert.deepEqual(px(big, 20, 20), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
+  assert.deepEqual(px(big, 0, 0), [CLEAR, CLEAR, CLEAR, CLEAR]);
+  assert.equal(NORMAL_LUMA_WEIGHT > 0, true);
+});
+test("A2-1f edge normals point outward: left R < 128, right R > 128, top G < 128, bottom G > 128", () => {
+  const m = bakeNormalMap({ w: 16, h: 16, rgba: solid(16, 16, 3, 3, 12, 12) }, { lumaWeight: 0 });
+  const left = px(m, 3, 8), right = px(m, 12, 8), top = px(m, 8, 3), bottom = px(m, 8, 12);
+  assert.equal((left[0] ?? OPAQUE) < FLAT_R, true);
+  assert.equal(left[1], FLAT_R);
+  assert.equal((right[0] ?? CLEAR) > FLAT_R, true);
+  assert.equal(right[1], FLAT_R);
+  assert.equal((top[1] ?? OPAQUE) < FLAT_R, true);
+  assert.equal(top[0], FLAT_R);
+  assert.equal((bottom[1] ?? CLEAR) > FLAT_R, true);
+  assert.equal(bottom[0], FLAT_R);
+  for (let i = 0; i < 16 * 16; i++) {
+    if ((m.rgba[i * STRIDE + 3] ?? CLEAR) !== CLEAR) {
+      assert.equal(m.rgba[i * STRIDE + 3], OPAQUE);
+      assert.equal((m.rgba[i * STRIDE + 2] ?? CLEAR) > FLAT_R, true);
+    }
+  }
+});
+test("A2-1f normalises Chamfer height per op region, so two touching ops keep their own edges", () => {
+  const w = 16, h = 8, rgba = solid(w, h, 1, 1, 14, 6), owner = new Int16Array(w * h).fill(-1);
+  for (let y = 1; y <= 6; y++) {
+    for (let x = 1; x <= 14; x++) {
+      owner[y * w + x] = x < 8 ? 0 : 1;
+    }
+  }
+  const merged = bakeNormalMap({ w, h, rgba }, { lumaWeight: 0 }), split = bakeNormalMap({ w, h, rgba, owner }, { lumaWeight: 0 });
+  assert.equal((px(merged, 7, 3)[0] ?? CLEAR) === FLAT_R, true);
+  assert.equal((px(split, 7, 3)[0] ?? CLEAR) > FLAT_R, true);
+  assert.equal((px(split, 8, 3)[0] ?? OPAQUE) < FLAT_R, true);
+  const lone = new Uint8Array(STRIDE);
+  lone.set([200, 10, 10, OPAQUE]);
+  assert.deepEqual(px(bakeNormalMap({ w: 1, h: 1, rgba: lone, owner: new Int16Array([0]) }), 0, 0), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
+  const outline = new Int16Array(w * h).fill(-1);
+  const masked = bakeNormalMap({ w, h, rgba, owner: outline }, { lumaWeight: 0 });
+  assert.equal(masked.rgba.every((v) => v === CLEAR), true);
+});
+test("A2-1f luminance raises height on brighter pixels and lumaWeight 0 disables the mix", () => {
+  const w = 40, h = 40, rgba = solid(w, h, 2, 2, 37, 37, [40, 40, 40]);
+  for (let y = 18; y <= 21; y++) {
+    for (let x = 18; x <= 21; x++) {
+      rgba.set([240, 240, 240, OPAQUE], (y * w + x) * STRIDE);
+    }
+  }
+  const lit = bakeNormalMap({ w, h, rgba }), off = bakeNormalMap({ w, h, rgba }, { lumaWeight: 0 });
+  assert.equal((px(lit, 17, 20)[0] ?? OPAQUE) < FLAT_R, true);
+  assert.equal((px(lit, 22, 20)[0] ?? CLEAR) > FLAT_R, true);
+  assert.deepEqual(px(off, 17, 20), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
+  assert.deepEqual(px(off, 20, 20), [FLAT_R, FLAT_R, FLAT_B, OPAQUE]);
+});
+test("A2-1f recipe normals ignore sel-out, AO, finish dither and the outer outline, and never mutate the document", () => {
+  const ops = [{ op: "rect", mat: "bark", x: 6, y: 6, w: 10, h: 12, shade: { kind: "flat", step: 2 } }, { op: "rect", mat: "dirt", x: 8, y: 9, w: 4, h: 4, shade: { kind: "flat", step: 1 } }];
+  const plain = doc(ops), finished = doc(ops, { finish: { selout: true, ao: { radius: 2 }, dither: "bayer4", outline: "ink" } });
+  const before = JSON.stringify(finished);
+  const a = normalOf(plain), b = normalOf(finished);
+  assert.equal(same(a.rgba, b.rgba), true);
+  assert.equal(JSON.stringify(finished), before);
+  const seen = bakeRecipeInspect(finished, undefined, SEED, TILE);
+  assert.equal(seen.ok, true);
+  if (!seen.ok) {
+    return;
+  }
+  let outline = 0;
+  for (let i = 0; i < a.w * a.h; i++) {
+    const alpha: number = seen.baked.rgba[i * STRIDE + 3] ?? CLEAR, owner = seen.attribution.opIndex[i] ?? NO_OWNER;
+    if (alpha !== CLEAR && owner < 0) {
+      outline += 1;
+      assert.equal(b.rgba[i * STRIDE + 3], CLEAR);
+    }
+  }
+  assert.equal(outline > 0, true);
+  const baked = bakeRecipe(finished, undefined, SEED, TILE), inspect = bakeRecipeInspect(finished, undefined, SEED, TILE);
+  assert.equal(baked.ok && inspect.ok, true);
+  if (baked.ok && inspect.ok) {
+    assert.equal(same(baked.baked.rgba, inspect.baked.rgba), true);
+  }
+});
+test("A2-1f dome normals point outward, inputs stay unchanged, bad sizes throw, and the v1 moss-crate golden stays", () => {
+  const dome = normalOf(doc([{ op: "ellipse", mat: "bark", cx: 12, cy: 14, rx: 7, ry: 7, shade: { kind: "flat", step: 3 } }]));
+  assert.equal((px(dome, 5, 14)[0] ?? OPAQUE) < FLAT_R, true);
+  assert.equal((px(dome, 18, 14)[0] ?? CLEAR) > FLAT_R, true);
+  assert.equal((px(dome, 12, 7)[1] ?? OPAQUE) < FLAT_R, true);
+  assert.equal((px(dome, 12, 20)[1] ?? CLEAR) > FLAT_R, true);
+  const rgba = solid(8, 8, 1, 1, 6, 6), copy = rgba.slice(), owner = new Int16Array(64).fill(0), ownerCopy = owner.slice();
+  const first = bakeNormalMap({ w: 8, h: 8, rgba, owner }), second = bakeNormalMap({ w: 8, h: 8, rgba, owner });
+  assert.equal(same(rgba, copy), true);
+  assert.equal(same(new Uint8Array(owner.buffer), new Uint8Array(ownerCopy.buffer)), true);
+  assert.equal(same(first.rgba, second.rgba), true);
+  assert.throws(() => bakeNormalMap({ w: 0, h: 4, rgba: new Uint8Array(0) }), RangeError);
+  assert.throws(() => bakeNormalMap({ w: 257, h: 1, rgba: new Uint8Array(257 * STRIDE) }), RangeError);
+  assert.throws(() => bakeNormalMap({ w: 2, h: 2, rgba: new Uint8Array(STRIDE) }), RangeError);
+  assert.throws(() => bakeNormalMap({ w: 2, h: 2, rgba: new Uint8Array(4 * STRIDE), owner: new Int16Array(3) }), RangeError);
+  const bad = bakeRecipeNormalMap({ kind: "nope" }, undefined, SEED, TILE);
+  assert.equal(bad.ok, false);
+  const moss = bakeRecipe(MOSS, undefined, SEED, TILE);
+  assert.equal(moss.ok, true);
+  if (moss.ok) {
+    assert.equal(sha(moss.baked.rgba), MOSS_SHA);
+  }
+  const mossNormal = normalOf(MOSS);
+  assert.equal(mossNormal.rgba.length, mossNormal.w * mossNormal.h * STRIDE);
+});
```
