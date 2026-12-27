# Step A1-1e r1: Bayer Dithering and Micro-Textures

- **Step id:** `step-a1-1e` (Phase 1c.1 Wave 1 Step `A1-1e r1`, Bayer dithering and procedural textures, ChatA only)
- **Branch:** `step/a1-1e-r1-chatA`
- **Hand-back:** `handback/step-a1-1e/r1/HANDBACK.md`
- **Base:** `origin/main` `b30b30906dbc11a7755017f12310b6b1e45cee15` (`FLOOR 1645`), or the docs-only commit that added `docs/maker/steps/step-a1-1e.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a1-1e.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Implement Phase 1c.1 Wave 1 Step `A1-1e` from `docs/maker/master-plan-2026-12-23.md` (1c.1: "Bayer/textures"): ordered Bayer 4x4 dithering and the four micro-texture shade modes, as pure `src/art/` functions plus direct buffer passes. It follows the EA architecture slice row "A1-1e Bayer + micro-textures" and section 4.5, and the DSK data contract section 1.11 (`shade.texture`, `shade.dither: "bayer4"`, `finish.dither`). Recipe wiring waits for the v2 `finish` and texture fields (Wave 2, `A2-1c`). Bump `tests/FLOOR` from `1645` to `1651`.

### 1. Pure module `src/art/shade-modes.ts` (exported from `src/art/index.ts`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`. The module imports `clamp` and `hash2` from `blocks.ts` and the `Rgb` type from `palette.ts`.
- Types: `ShadePixels = { w, h, rgba }` (a `BakedRecipe` fits), `ShadeRect = { x, y, w, h }`, `TextureKind = "shingle" | "brick" | "bark" | "leafCluster"`, `StepOffset = -1 | 0 | 1`, `ShadeWrap = { w, h }`, `TextureOptions = { seed?, opIndex?, wrap? }`, `ShadePassOptions = TextureOptions & { rect?, mask? }`.
- `BAYER4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]`, the EA section 4.5 matrix.
- `SHADE_MODE_DEFAULTS` names every constant (Law 12): `bayerN = 4`, `bayerLevels = 16`, `bayerHalf = 0.5`, `seed = 0`, `opIndex = 0`, `textureOpSalt = 101`, `noWrap = 0`, `shingleRowH = 3`, `shingleW = 6`, `brickRowH = 3`, `brickW = 5`, `barkCellH = 6`, `barkMinLen = 2`, `barkLenSpan = 3`, `barkColumnShare = 0.45`, `barkGapShare = 0.25`, `barkGapSalt = 1`, `barkLenSalt = 2`, `barkStartSalt = 3`, `leafCell = 2`, `leafShare = 0.6`, `maxPixels = 262144` (the recipe write cap, Law 13).

### 2. Bayer 4x4

- `bayer4At(x, y)` returns the matrix value 0..15 at `(x mod 4, y mod 4)`; negative coordinates wrap like a tiled pattern.
- `bayerThreshold(x, y)` returns `(BAYER4[y & 3][x & 3] + 0.5) / 16`.
- `bayerStep(t, x, y, steps)` takes a continuous shade `t` in ramp steps, splits it into `s = floor(t)` and `frac(t)`, and returns `s + 1` when `frac(t) > bayerThreshold(x, y)`, else `s`, clamped to `0..steps-1`. A non-finite `t` or `steps <= 0` returns 0. It is a pure function of `(x, y)` with no randomness.
- `applyBayerDither(pixels, ramp, shade, opts?)` takes a shade map of continuous ramp steps, one per pixel, row-major. Each opaque pixel whose colour is on the supplied ramp takes `bayerStep` of its shade. A shade map shorter than the canvas changes nothing. It returns the changed pixel count.

### 3. Micro-textures

- `textureOffset(kind, x, y, opts?)` returns a step offset in `{-1, 0, +1}`. The seed is `seed + opIndex * textureOpSalt`, as the data contract states. With `opts.wrap`, the texture is evaluated at `x mod wrap.w` and `y mod wrap.h`, so patterns continue across tile edges.
- `shingle`: rows every `shingleRowH = 3` px, a dark 1-px lower lip on the last row of each band, and a dark 1-px vertical joint every `shingleW = 6` px, shifted by half a shingle (3 px) on odd bands.
- `brick`: rows every `brickRowH = 3` px, a dark mortar row on the last row of each band, and dark vertical joints every `brickW = 5` px, shifted by `floor(5 / 2) = 2` px on odd bands.
- `bark`: vertical broken streaks, 1 px wide, 2-4 px long, sparse. A column is a streak column when `hash2(x, 0, seed) < barkColumnShare`, and it is skipped when its left neighbour is also a streak column, so streaks never touch sideways (with wrap, the left neighbour of column 0 is the last column). Each streak column is split into 6-px cells; a cell is empty when `hash2 < barkGapShare`, otherwise it holds one streak of length `2 + floor(hash * 3)` placed so it ends before the cell's last row, which keeps every run between 2 and 4 px.
- `leafCluster`: 2x2 cells. A cell is active when `hash2(cellX, cellY, seed) < leafShare`. An active cell has a +1 highlight on its top-left pixel and a -1 shadow on its bottom-right pixel.
- `shingle` and `brick` are fixed patterns, so the seed does not change them. `bark` and `leafCluster` vary with the seed and the op index.
- `applyTexture(pixels, ramp, kind, opts?)` moves each opaque pixel whose colour is on the supplied ramp by that pixel's offset, clamped to the ramp, so the palette lock holds. Clear pixels, pixels off the ramp, and pixels outside `rect` or `mask` stay as they are. It returns the changed pixel count.

### 4. Bounds (Law 13)

- A canvas with `w <= 0`, `h <= 0`, more than `maxPixels` pixels, or an `rgba` buffer shorter than `w * h * 4` is left unchanged and returns 0. An empty ramp changes nothing.
- `rect` is clipped to the canvas, so negative or oversized rects never write outside it. A mask shorter than the canvas treats missing entries as outside the mask.
- Alpha is kept. The passes write only the three colour bytes of pixels they change.

### 5. Tests and FLOOR (`tests/art/a1-1e-shade-modes.test.ts`, `tests/FLOOR`)

- 6 tests: (1) `moss-crate` via `bakeRecipeInspect` equals `bakeRecipe` at tile 32 and 48, the tile 32 golden SHA-256 `5c8bbaec...` is unchanged, and `BAYER4` matches the architecture matrix with all 16 values; (2) `bayerStep` keeps `s` at the threshold and picks `s + 1` just above it for all 16 cells, clamps both ends, and `applyBayerDither` on a flat 2.5 shade moves exactly half of 64 pixels, repeats byte-identically, and ignores a short shade map; (3) `shingle` and `brick` match the staggered lip and joint rules over 12x18; (4) bark runs are 2-4 px long, never touch sideways, and stay sparse, bark and leaf vary with the seed, the op-index salt matches, and leaf clumps put +1 top-left and -1 bottom-right; (5) all four texture passes stay on the ramp and clamp at step 0, and rect, mask, clear pixels and off-ramp pixels are respected; (6) wrapped coordinates equal the unwrapped pattern at the wrapped position for negative and large coordinates, and `0x0`, `0x5`, `5x0`, oversized and out-of-rect cases change nothing.
- Update `tests/FLOOR` from `1645` to `1651`.

## Out of scope / do not touch

- Defer cleanly to `A1-1f` (reference palette + underlay), `A1-1g` (debug panels + Roll 4), `A1-1h` (sel-out + AO), and `1c.3` (`M1`-`M8` macros + tightened `recipe-lint` v1). Recipe-driven dither and textures wait for Wave 2 `A2-1c`; seamless tiles and autotile dithered edges wait for `A2-1g` and `A2-1h`.
- `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts` and `src/art/recipe-inspect.ts` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged; no recipe reads `shade.texture` or `dither` yet.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).

## Decisions

- The module and test names follow the EA slice row: `src/art/shade-modes.ts` and `tests/art/a1-1e-shade-modes.test.ts`.
- Only Bayer 4x4 is added, because the architecture and the data contract name only `"bayer4"`.
- The docs give no value for `TEXTURE_OP_SALT`; this slice names it `textureOpSalt = 101`.
- The docs do not give a shingle width, so `shingleW = 6` is chosen to make the half-tile stagger a whole 3 px. Shingle also gets vertical joints, so the stagger is visible.
- The docs say bark streaks are 1 px wide, 2-4 px long and sparse, without a layout. This slice uses sparse streak columns with a left-neighbour skip, and 6-px cells that each hold at most one streak ending before the cell's last row.
- Leaf clumps are active by seeded hash (`leafShare = 0.6`), so the seed changes the leaf pattern as the seeded-texture rule asks.
- Buffer passes find a pixel's ramp step by matching its colour in the supplied ramp. Pixels whose colour is not on that ramp are left alone, which keeps outlines and other materials unchanged.
- `applyBayerDither` needs a shade map, because the section 4.5 rule dithers a continuous shade between ramp steps. Whole-sprite finish dither without a shade map is left to the v2 wiring.
- Wrapped bark and leaf patterns line up across tile edges when the tile size is a multiple of the pattern cell (6 px for bark, 2 px for leaf); other sizes still repeat the same tile, but a streak or clump can be cut at the edge.
- `step-size` is `336` counted lines (`+335 -1`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/shade-modes.ts` | new | 123 | `0a91fb980fd9293b5035ffd389d0e47c55436e32` |
| `src/art/index.ts` | update | 12 | `7519baf499fcac154fac121af77f8b39f7e213e0` |
| `tests/FLOOR` | update | 1 | `49e657f9703eedf4735d25ca7983a5464809fb23` |
| `tests/art/a1-1e-shade-modes.test.ts` | new | 210 | `fe10b2bd2f2b9bc811fb6f9b77113c2043964ca4` |

**Done means:**
- `bash scripts/step-size.sh b30b30906dbc11a7755017f12310b6b1e45cee15` <= `350` target, hard cap `400` (trial `336` changed lines, `+335 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1651 pass / 0 fail`, `FLOOR 1651`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a1-1e-shade-modes.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 6/6 permanent pins unchanged; `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` show no diff.
- Branch `step/a1-1e-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `418b79ad` on `b30b3090`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 827e864..7519baf 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -9,3 +9,4 @@ export { bakeRecipeInspect, NO_OP, OP_ROLE_NONE, occludedOps, opAt, opSummary, t
 export { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthBox, type ArtHealthCode, type ArtHealthFinding, type ArtHealthMetrics, type ArtHealthOptions, type ArtHealthPixels, type ArtHealthPixel, type ArtHealthReport, type ArtHealthSeverity } from "./art-health.ts";
 export { ART_HEALTH_2_DEFAULTS, lintArtHealth, lintArtHealthII, type ArtHealth2Code, type ArtHealth2Metrics, type ArtHealth2Options, type ArtHealth2Report, type ArtHealthAllOptions, type ArtHealthAllReport, type ArtHealthAnyFinding } from "./art-health-2.ts";
 export { READABILITY_DEFAULTS, gateReadability1x, type ReadPart, type ReadReason, type ReadabilityMetrics, type ReadabilityOptions, type ReadabilityReport } from "./readability.ts";
+export { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bayer4At, bayerStep, bayerThreshold, textureOffset, type ShadePassOptions, type ShadePixels, type ShadeRect, type ShadeWrap, type StepOffset, type TextureKind, type TextureOptions } from "./shade-modes.ts";
diff --git a/src/art/shade-modes.ts b/src/art/shade-modes.ts
new file mode 100644
index 0000000..0a91fb9
--- /dev/null
+++ b/src/art/shade-modes.ts
@@ -0,0 +1,123 @@
+import { clamp, hash2 } from "./blocks.ts";
+import type { Rgb } from "./palette.ts";
+
+/** Bayer 4x4 ordered dither and micro-texture shade modes (A1-1e, EA architecture section 4.5). Pure functions plus direct buffer passes. Recipe wiring waits for the v2 finish and texture fields (A2-1c). */
+export type ShadePixels = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };
+export type ShadeRect = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
+export type TextureKind = "shingle" | "brick" | "bark" | "leafCluster";
+export type StepOffset = -1 | 0 | 1;
+export type ShadeWrap = { readonly w: number; readonly h: number };
+export type TextureOptions = { readonly seed?: number; readonly opIndex?: number; readonly wrap?: ShadeWrap };
+export type ShadePassOptions = TextureOptions & { readonly rect?: ShadeRect; readonly mask?: Uint8Array };
+/** The EA section 4.5 matrix. */
+export const BAYER4: readonly (readonly number[])[] = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
+/** Named defaults (Law 12). Row and brick sizes are the EA section 4.5 values. shingleW 6 gives the half-tile stagger of 3. Bark streaks are 2-4 px long inside 6-px cells, end before the cell's last row, and skip a column whose left neighbour is a streak column, so streaks stay 1 px wide and broken. leafShare is the active share of 2x2 leaf cells. maxPixels is the recipe write cap. */
+export const SHADE_MODE_DEFAULTS = {
+  bayerN: 4, bayerLevels: 16, bayerHalf: 0.5, seed: 0, opIndex: 0, textureOpSalt: 101, noWrap: 0,
+  shingleRowH: 3, shingleW: 6, brickRowH: 3, brickW: 5,
+  barkCellH: 6, barkMinLen: 2, barkLenSpan: 3, barkColumnShare: 0.45, barkGapShare: 0.25, barkGapSalt: 1, barkLenSalt: 2, barkStartSalt: 3,
+  leafCell: 2, leafShare: 0.6, maxPixels: 262144,
+} as const;
+const D = SHADE_MODE_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3, DOWN = -1, UP = 1;
+const NO_ROW: readonly number[] = [], NO_RGB: readonly number[] = [];
+const mod = (v: number, n: number): number => ((v % n) + n) % n;
+function mixedSeed(o: TextureOptions | undefined): number {
+  return (o?.seed ?? D.seed) + (o?.opIndex ?? D.opIndex) * D.textureOpSalt;
+}
+const wrapAt = (v: number, n: number): number => (n > ZERO ? mod(v, n) : v);
+/** Bayer value 0..15 at (x, y). Negative coordinates wrap like a tiled pattern. */
+export function bayer4At(x: number, y: number): number {
+  const row = BAYER4[mod(y, D.bayerN)] ?? NO_ROW;
+  return row[mod(x, D.bayerN)] ?? ZERO;
+}
+/** Threshold (BAYER4 + 0.5) / 16 at (x, y), the EA section 4.5 cut. */
+export const bayerThreshold = (x: number, y: number): number => (bayer4At(x, y) + D.bayerHalf) / D.bayerLevels;
+/** Ramp step for continuous shade t (in ramp steps) at (x, y): s + 1 when frac(t) > threshold, clamped to 0..steps-1. */
+export function bayerStep(t: number, x: number, y: number, steps: number): number {
+  if (!Number.isFinite(t) || steps <= ZERO) {
+    return ZERO;
+  }
+  const s = Math.floor(t), up = t - s > bayerThreshold(x, y) ? ONE : ZERO;
+  return clamp(s + up, ZERO, steps - ONE);
+}
+function mortar(x: number, y: number, rowH: number, cellW: number): StepOffset {
+  const row = Math.floor(y / rowH), shift = mod(row, 2) === ONE ? Math.floor(cellW / 2) : ZERO;
+  return mod(y, rowH) === rowH - ONE || mod(x + shift, cellW) === ZERO ? DOWN : ZERO;
+}
+const barkColumn = (x: number, seed: number): boolean => hash2(x, ZERO, seed) < D.barkColumnShare;
+function barkAt(x: number, y: number, seed: number, wrapW: number): StepOffset {
+  const left = wrapW > ZERO && x === ZERO ? wrapW - ONE : x - ONE;
+  if (!barkColumn(x, seed) || barkColumn(left, seed)) {
+    return ZERO;
+  }
+  const cell = Math.floor(y / D.barkCellH), top = cell * D.barkCellH;
+  if (hash2(x, cell, seed + D.barkGapSalt) < D.barkGapShare) {
+    return ZERO;
+  }
+  const len = D.barkMinLen + Math.floor(hash2(x, cell, seed + D.barkLenSalt) * D.barkLenSpan);
+  const start = top + Math.floor(hash2(x, cell, seed + D.barkStartSalt) * (D.barkCellH - len));
+  return y >= start && y < start + len ? DOWN : ZERO;
+}
+function leafAt(x: number, y: number, seed: number): StepOffset {
+  if (hash2(Math.floor(x / D.leafCell), Math.floor(y / D.leafCell), seed) >= D.leafShare) {
+    return ZERO;
+  }
+  const lx = mod(x, D.leafCell), ly = mod(y, D.leafCell);
+  return lx === ZERO && ly === ZERO ? UP : lx === ONE && ly === ONE ? DOWN : ZERO;
+}
+/** Step offset in {-1, 0, +1} for one texture at (x, y), seeded by seed + opIndex * textureOpSalt. wrap evaluates on x mod wrap.w and y mod wrap.h. */
+export function textureOffset(kind: TextureKind, x: number, y: number, opts?: TextureOptions): StepOffset {
+  const wrap = opts?.wrap, px = wrap === undefined ? x : wrapAt(x, wrap.w), py = wrap === undefined ? y : wrapAt(y, wrap.h), seed = mixedSeed(opts);
+  if (kind === "shingle") {
+    return mortar(px, py, D.shingleRowH, D.shingleW);
+  }
+  if (kind === "brick") {
+    return mortar(px, py, D.brickRowH, D.brickW);
+  }
+  return kind === "bark" ? barkAt(px, py, seed, wrap?.w ?? D.noWrap) : leafAt(px, py, seed);
+}
+const usable = (px: ShadePixels): boolean => px.w > ZERO && px.h > ZERO && px.w * px.h <= D.maxPixels && px.rgba.length >= px.w * px.h * STRIDE;
+type Visit = (x: number, y: number, i: number, step: number) => boolean;
+function eachRampPixel(px: ShadePixels, ramp: readonly Rgb[], o: ShadePassOptions | undefined, visit: Visit): number {
+  let changed = ZERO;
+  if (!usable(px) || ramp.length === ZERO) {
+    return changed;
+  }
+  const r = o?.rect, mask = o?.mask;
+  const x0 = r === undefined ? ZERO : Math.max(ZERO, r.x), y0 = r === undefined ? ZERO : Math.max(ZERO, r.y);
+  const x1 = r === undefined ? px.w : Math.min(px.w, r.x + r.w), y1 = r === undefined ? px.h : Math.min(px.h, r.y + r.h);
+  for (let y = y0; y < y1; y++) {
+    for (let x = x0; x < x1; x++) {
+      const p = y * px.w + x, i = p * STRIDE;
+      if ((px.rgba[i + ALPHA] ?? ZERO) === ZERO || (mask !== undefined && (mask[p] ?? ZERO) === ZERO)) {
+        continue;
+      }
+      const step = ramp.findIndex((c) => c[0] === px.rgba[i] && c[1] === px.rgba[i + ONE] && c[2] === px.rgba[i + 2]);
+      if (step >= ZERO && visit(x, y, i, step)) {
+        changed++;
+      }
+    }
+  }
+  return changed;
+}
+function moveTo(rgba: Uint8Array, i: number, ramp: readonly Rgb[], step: number, next: number): boolean {
+  const c = ramp[next] ?? NO_RGB;
+  if (next === step || c.length < 3) {
+    return false;
+  }
+  rgba[i] = c[0] ?? ZERO;
+  rgba[i + ONE] = c[1] ?? ZERO;
+  rgba[i + 2] = c[2] ?? ZERO;
+  return true;
+}
+/** Moves opaque pixels on the ramp by the texture's step offset, clamped to the ramp. Pixels off the ramp, clear pixels, and pixels outside rect or mask stay as they are. Returns the changed pixel count. */
+export function applyTexture(px: ShadePixels, ramp: readonly Rgb[], kind: TextureKind, opts?: ShadePassOptions): number {
+  return eachRampPixel(px, ramp, opts, (x, y, i, step) => moveTo(px.rgba, i, ramp, step, clamp(step + textureOffset(kind, x, y, opts), ZERO, ramp.length - ONE)));
+}
+/** Bayer 4x4 dither on the ramp from a shade map of continuous ramp steps (one per pixel, row-major). Each opaque ramp pixel takes bayerStep of its shade. A shade map shorter than the canvas changes nothing. Returns the changed pixel count. */
+export function applyBayerDither(px: ShadePixels, ramp: readonly Rgb[], shade: ArrayLike<number>, opts?: ShadePassOptions): number {
+  if (shade.length < px.w * px.h) {
+    return ZERO;
+  }
+  return eachRampPixel(px, ramp, opts, (x, y, i, step) => moveTo(px.rgba, i, ramp, step, bayerStep(shade[y * px.w + x] ?? step, x, y, ramp.length)));
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 5b2b56c..49e657f 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1645
+1651
diff --git a/tests/art/a1-1e-shade-modes.test.ts b/tests/art/a1-1e-shade-modes.test.ts
new file mode 100644
index 0000000..fe10b2b
--- /dev/null
+++ b/tests/art/a1-1e-shade-modes.test.ts
@@ -0,0 +1,210 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bakeRecipe, bakeRecipeInspect, bayer4At, bayerStep, bayerThreshold, ramp, textureOffset, type ArtRecipe, type TextureKind } from "../../src/art/index.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const STRIDE = 4, ALPHA = 3, OPAQUE = 255, ZERO = 0, NO_COLOUR: readonly number[] = [];
+const KINDS: readonly TextureKind[] = ["shingle", "brick", "bark", "leafCluster"];
+const STONE = ramp("stone"), BARK = ramp("bark");
+type Px = { w: number; h: number; rgba: Uint8Array };
+function filled(w: number, h: number, colours: readonly (readonly number[])[], step: number): Px {
+  const px = { w, h, rgba: new Uint8Array(Math.max(ZERO, w * h) * STRIDE) }, c = colours[step] ?? NO_COLOUR;
+  for (let i = 0; i < w * h; i++) {
+    px.rgba.set([c[0] ?? ZERO, c[1] ?? ZERO, c[2] ?? ZERO, OPAQUE], i * STRIDE);
+  }
+  return px;
+}
+const stepAt = (px: Px, colours: readonly (readonly number[])[], x: number, y: number): number => {
+  const i = (y * px.w + x) * STRIDE;
+  return colours.findIndex((c) => c[0] === px.rgba[i] && c[1] === px.rgba[i + 1] && c[2] === px.rgba[i + 2]);
+};
+const offsets = (kind: TextureKind, w: number, h: number, seed: number, wrap?: { w: number; h: number }): number[] => {
+  const out: number[] = [];
+  for (let y = 0; y < h; y++) {
+    for (let x = 0; x < w; x++) {
+      out.push(wrap === undefined ? textureOffset(kind, x, y, { seed }) : textureOffset(kind, x, y, { seed, wrap }));
+    }
+  }
+  return out;
+};
+test("A1-1e moss-crate bakes unchanged and the Bayer 4x4 matrix matches the architecture", () => {
+  for (const tile of [32, 48]) {
+    const seen = bakeRecipeInspect(MOSS, undefined, 11, tile);
+    const plain = bakeRecipe(MOSS, undefined, 11, tile);
+    assert.ok(seen.ok);
+    assert.ok(plain.ok);
+    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
+  }
+  const base = bakeRecipe(MOSS, undefined, 11, 32);
+  assert.ok(base.ok);
+  assert.equal(createHash("sha256").update(base.baked.rgba).digest("hex"), MOSS_SHA);
+  assert.deepEqual(BAYER4, [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]);
+  const flat = BAYER4.flat().slice().sort((a, b) => a - b);
+  assert.deepEqual(flat, Array.from({ length: 16 }, (_, i) => i));
+  assert.equal(bayer4At(5, 6), bayer4At(1, 2));
+  assert.equal(bayer4At(-1, -1), 5);
+  assert.equal(bayerThreshold(0, 0), 0.5 / 16);
+});
+test("A1-1e bayerStep picks the upper ramp step only above the ordered threshold", () => {
+  for (let y = 0; y < 4; y++) {
+    for (let x = 0; x < 4; x++) {
+      const cut = (bayer4At(x, y) + 0.5) / 16;
+      assert.equal(bayerStep(2 + cut, x, y, 6), 2);
+      assert.equal(bayerStep(2 + cut + 0.001, x, y, 6), 3);
+      assert.equal(bayerStep(2, x, y, 6), 2);
+    }
+  }
+  assert.equal(bayerStep(-0.5, 1, 1, 6), 0);
+  assert.equal(bayerStep(7.9, 1, 1, 6), 5);
+  assert.equal(bayerStep(Number.NaN, 1, 1, 6), 0);
+  const px = filled(8, 8, STONE, 2);
+  const shade = new Float64Array(64).fill(2.5);
+  const before = px.rgba.slice();
+  assert.equal(applyBayerDither(px, STONE, shade), 32);
+  let up = 0;
+  for (let y = 0; y < 8; y++) {
+    for (let x = 0; x < 8; x++) {
+      const s = stepAt(px, STONE, x, y);
+      assert.equal(s, bayerStep(2.5, x, y, STONE.length));
+      if (s === 3) {
+        up++;
+      }
+    }
+  }
+  assert.equal(up, 32);
+  const again = filled(8, 8, STONE, 5);
+  applyBayerDither(again, STONE, shade);
+  assert.deepEqual(again.rgba, px.rgba);
+  assert.notDeepEqual(before, px.rgba);
+  const short = filled(8, 8, STONE, 5);
+  const keep = short.rgba.slice();
+  assert.equal(applyBayerDither(short, STONE, new Float64Array(10)), 0);
+  assert.deepEqual(short.rgba, keep);
+});
+test("A1-1e shingle and brick draw staggered dark rows and joints", () => {
+  for (let y = 0; y < 12; y++) {
+    for (let x = 0; x < 18; x++) {
+      const row = Math.floor(y / 3), odd = row % 2 === 1;
+      const shingle = y % 3 === 2 || (x + (odd ? 3 : 0)) % 6 === 0 ? -1 : 0;
+      const brick = y % 3 === 2 || (x + (odd ? 2 : 0)) % 5 === 0 ? -1 : 0;
+      assert.equal(textureOffset("shingle", x, y), shingle);
+      assert.equal(textureOffset("brick", x, y), brick);
+    }
+  }
+  assert.equal(SHADE_MODE_DEFAULTS.shingleRowH, 3);
+  assert.equal(SHADE_MODE_DEFAULTS.brickW, 5);
+});
+test("A1-1e bark streaks are 1 px wide and 2-4 px long, and leaf clumps highlight top-left and shade bottom-right", () => {
+  for (let seed = 0; seed < 8; seed++) {
+    let dark = 0;
+    for (let x = 0; x < 40; x++) {
+      let run = 0;
+      for (let y = 0; y <= 60; y++) {
+        const d = y < 60 && textureOffset("bark", x, y, { seed }) === -1;
+        if (d) {
+          dark++;
+          run++;
+          assert.notEqual(textureOffset("bark", x + 1, y, { seed }), -1);
+        } else if (run > 0) {
+          assert.ok(run >= 2 && run <= 4);
+          run = 0;
+        }
+      }
+    }
+    assert.ok(dark > 0 && dark < 40 * 60 * 0.25);
+  }
+  assert.notDeepEqual(offsets("bark", 24, 24, 1), offsets("bark", 24, 24, 2));
+  assert.notDeepEqual(offsets("leafCluster", 24, 24, 1), offsets("leafCluster", 24, 24, 2));
+  assert.deepEqual(offsets("bark", 24, 24, 3, undefined), offsets("bark", 24, 24, 3));
+  assert.deepEqual(offsets("bark", 16, 16, 4), (() => {
+    const out: number[] = [];
+    for (let y = 0; y < 16; y++) {
+      for (let x = 0; x < 16; x++) {
+        out.push(textureOffset("bark", x, y, { seed: 4 + 2 * SHADE_MODE_DEFAULTS.textureOpSalt, opIndex: -2 }));
+      }
+    }
+    return out;
+  })());
+  let plus = 0, minus = 0;
+  for (let y = 0; y < 32; y++) {
+    for (let x = 0; x < 32; x++) {
+      const o = textureOffset("leafCluster", x, y, { seed: 5 });
+      if (o === 1) {
+        plus++;
+        assert.equal(x % 2, 0);
+        assert.equal(y % 2, 0);
+        assert.equal(textureOffset("leafCluster", x + 1, y + 1, { seed: 5 }), -1);
+      }
+      if (o === -1) {
+        minus++;
+        assert.equal(x % 2, 1);
+        assert.equal(y % 2, 1);
+      }
+      if (o !== 0 && (x + y) % 2 === 1) {
+        assert.fail("leaf offset outside the clump corners");
+      }
+    }
+  }
+  assert.ok(plus > 0);
+  assert.equal(plus, minus);
+});
+test("A1-1e texture passes stay on the ramp, clamp at its ends, and respect rect, mask and clear pixels", () => {
+  for (const kind of KINDS) {
+    const px = filled(16, 16, BARK, 1);
+    const changed = applyTexture(px, BARK, kind, { seed: 3 });
+    assert.ok(changed > 0);
+    for (let y = 0; y < 16; y++) {
+      for (let x = 0; x < 16; x++) {
+        const want = Math.min(BARK.length - 1, Math.max(0, 1 + textureOffset(kind, x, y, { seed: 3 })));
+        assert.equal(stepAt(px, BARK, x, y), want);
+      }
+    }
+    const low = filled(12, 12, BARK, 0);
+    applyTexture(low, BARK, kind, { seed: 3 });
+    for (let i = 0; i < 144; i++) {
+      assert.ok(stepAt(low, BARK, i % 12, Math.floor(i / 12)) >= 0);
+    }
+  }
+  const px = filled(10, 10, STONE, 3);
+  const before = px.rgba.slice();
+  const mask = new Uint8Array(100);
+  mask[5 * 10 + 5] = 1;
+  applyTexture(px, STONE, "brick", { rect: { x: -4, y: 2, w: 9, h: 3 }, mask });
+  for (let i = 0; i < 100; i++) {
+    if (i !== 55) {
+      assert.deepEqual(px.rgba.slice(i * STRIDE, i * STRIDE + STRIDE), before.slice(i * STRIDE, i * STRIDE + STRIDE));
+    }
+  }
+  const clear = filled(6, 6, STONE, 6);
+  clear.rgba[ALPHA] = 0;
+  const kept = clear.rgba.slice();
+  applyTexture(clear, STONE, "shingle");
+  assert.deepEqual(clear.rgba.slice(0, STRIDE), kept.slice(0, STRIDE));
+  const other = filled(6, 6, BARK, 3);
+  const otherKept = other.rgba.slice();
+  assert.equal(applyTexture(other, STONE, "leafCluster", { seed: 1 }), 0);
+  assert.deepEqual(other.rgba, otherKept);
+});
+test("A1-1e wrapped coordinates repeat across tile edges and degenerate canvases change nothing", () => {
+  for (const kind of KINDS) {
+    for (let y = -3; y < 20; y++) {
+      for (let x = -3; x < 20; x++) {
+        assert.equal(textureOffset(kind, x, y, { seed: 2, wrap: { w: 8, h: 8 } }), textureOffset(kind, ((x % 8) + 8) % 8, ((y % 8) + 8) % 8, { seed: 2 }));
+      }
+    }
+  }
+  for (const [w, h] of [[0, 0], [0, 5], [5, 0]] as const) {
+    const px = { w, h, rgba: new Uint8Array(0) };
+    assert.equal(applyTexture(px, STONE, "bark"), 0);
+    assert.equal(applyBayerDither(px, STONE, new Float64Array(0)), 0);
+  }
+  const big = { w: 600, h: 600, rgba: new Uint8Array(0) };
+  assert.equal(applyTexture(big, STONE, "brick"), 0);
+  const one = filled(1, 1, STONE, 2);
+  applyTexture(one, STONE, "leafCluster", { seed: 1, rect: { x: 3, y: 3, w: 2, h: 2 } });
+  assert.equal(stepAt(one, STONE, 0, 0), 2);
+});
```
