# Step BG-1b r1: AI Blindfold Gauntlet lint, second half

- **Step id:** `step-bg-1b` (Phase 1c.3 slice `BG-1b`, ChatA only)
- **Branch:** `step/bg-1b-r1-chatA`
- **Hand-back:** `handback/step-bg-1b/r1/HANDBACK.md`
- **Base:** `origin/main` `cf4b007b2c1fd8b03307dfa9010611592a56938b` (`FLOOR 1729`), or the docs-only commit that added `docs/maker/steps/step-bg-1b.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-bg-1b.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Finish Phase 1c.3. BG-1a merged as PR #237. Add the four remaining checks, `fixHint`, and the read-only macro catalog.

Specs, all on main in `docs/maker/`:

- `ai-blindfold-gauntlet-lint-macros.md` (341 lines, sha256 `0d27cce1bd2a9923e0052b0851fc4e2a6de9bce9599c638e6bdc65f87e70995c`)
- `ai-blindfold-fix-rules.md` (149 lines, sha256 `6be15958797d97c28cef41cfe22b70ea17c7da9e701981414160900ba63cf3e8`)
- `ai-blindfold-gauntlet-bg1a-amendment-v2.md` (198 lines, sha256 `e22535e4179a7d3f8c6f5251629e15bcd4cb64b54fd3048f0d86a85e75879894`). Amendment v2 wins over the original spec.
- `recipe-lint-v1-envelope-rulings.md` (37 lines, sha256 `833655bdeca2595e37b9617719639244f020aca74aa85a82034c6bb9d332ad39`). Envelope rulings win on the envelope.

Bump `tests/FLOOR` from `1729` to `1734` (5 new tests).

Scope: `src/art/recipe-lint.ts`, `src/art/recipe-macros.ts`, `src/art/index.ts`, `tests/art/bg-1b-recipe-lint.test.ts`, `tests/art/bg-1a-recipe-lint.test.ts` only where it pins the old 11-check list or the absence of `fixHint`, and `tests/FLOOR`.

## 1. Caller options

Validate options before baking.

- Unknown `kind` throws `RangeError`.
- `backgrounds` is optional. At most `maxBackgrounds = 8`. Each entry must be a string matching `#rrggbb`. Otherwise `RangeError`.
- `frames` is optional. At most `maxFrames = 8`. Each frame needs integer `w` and `h` in `1..RECIPE_MAX_DIM`, `rgba.length === w * h * 4`, and a finite two-number `foot`. Otherwise `RangeError`.
- `taggedMotion` is caller context for the spec phrase "unless tagged motion".

## 2. Four new checks

| Check | Rule |
|---|---|
| `bgContrast` | Runs only when the caller supplies backgrounds. Uses the outer edge of the final sprite, outline included. For each edge pixel, take the nearest supplied background for CIE76 ΔE and, separately, the nearest for the WCAG relative-luminance ratio. Combine several backgrounds by those per-pixel nearest values, then take the median of each list. Warn if median ΔE `< 18` or median ratio `< 1.4`. If ΔE fails, or both pass, `value`/`limit` are the ΔE pair (`limit` 18). If only the ratio fails, they are the ratio pair (`limit` 1.4). Attribute the first outer-edge pixel, or its nearest authored op when that pixel is generated outline. Message: `"Low contrast against stage background ramps"`. Compute the outer edge only when backgrounds are supplied. With no backgrounds the check passes and is not evaluated. |
| `frameJitter` | Multi-frame only, from caller-supplied frames. Compare adjacent frames. Foot shift is the largest Euclidean move of `foot`. Centroid jump is the largest Euclidean move of the opaque centroid. Warn if foot shift `> 0` or centroid jump `> 1.5`, unless `taggedMotion` is true. Fill `interFrameFootJitterPx` and `interFrameCentroidJitterPx` whenever more than one frame is supplied, including tagged motion. Otherwise both stay `null`. If the foot moved, `value`/`limit` are the foot pair (`limit` 0). If the foot stayed and the centroid jumped, they are the centroid pair (`limit` 1.5). Otherwise the foot pair. Message: `"Frame jitter exceeded (foot > 0 px or centroid > 1.5 px)"`. |
| `tileSeam` | Only when `tile.seamless` is true. Use A2-1g-R1 `tileSeam` on the seamless bake: column 0 and row 0 against samples one step past the edge. Fail if that bake returns not ok, returns no tile, or throws `RangeError`. Rethrow any other error. Do not silently pass. When it fails, attribute an opaque pixel on column 0 or row 0, or the nearest authored op. Message: `"Seamless tile edges do not wrap cleanly"`. |
| `paletteLock` | Fail if any authored opaque pixel is not a ramp colour. A generated outline pixel (`opIndex = -1`) may also use `outlineRgb` of each ramp and the ink `#2a1630`. Shared helper `paletteLockPixels(px, attr)` returns the offending pixel indices, the same way `outlineDoublePixels` works. `lintRecipe` uses that helper. No format change (EA ruling BG-1b-R1). The failing test copies a baked buffer and paints one authored pixel off-palette. Message: `"Pixel colour outside locked palette"`. |

`nearestOwnerMap` runs at most once per `lintRecipe` call, and only when a check needs it.

The 24 fixtures stay as BG-1a left them: all 12 hardened score 100, all 12 naive fail. `paletteLock` passes those fixtures, the v1 recipe `data/recipes/moss-crate@1.json`, and the copy under `data/templates/demo.tileproj/recipes/`. No other derived colour newly fails them.

## 3. fixHint

`fixHint` is a typed union of the §2.1 shapes. It is present on every check whose level is not `"pass"`, including `info`, and absent on `"pass"`.

Use `D.contrastSpanMin` and `D.bgDeltaEMin` in the hints. Name the margin and overlap values `HINT_MARGIN_PX = 1` and `HINT_OVERLAP_PX = 1`.

## 4. Macros

`src/art/recipe-macros.ts` is a read-only catalog.

- M1–M6 blocks equal the spec §3 JSON exactly.
- M7 and M8 have no JSON block in the spec. Each has a minimal block that follows its rule, marked `minimal: true`.
- M9 `bust32_face` is alias-only, reserved, with no recipe.
- Aliases live only in `RECIPE_MACRO_ALIASES`: `eyes_v2b`→M2, `held_item`→M3+M4, `tint_outline`→M3, `contact_shadow`→M1, `cluster_tiers`→M7, `roof_34`→M6, `vfx_three_band`→M8, `bust32_face`→M9.
- Deep-freeze the catalog and the alias map.
- Every macro block validates and bakes inside a host recipe.

## 5. QA notes

- `footGap` reports `limit: -1` on the sunk side, and `limit: 0` otherwise.
- An unknown `kind` is rejected with a `RangeError`.

## Out of scope / do not touch

- The v2.1 addendum stays out.
- No format change.
- Zero schema bumps.
- Do not edit `src/core/`, `src/sim/`, `tools/`, or `scripts/`.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Phase 1c.3 closeout

| Item | Where | Note |
|---|---|---|
| `edgeClip` | BG-1a | Authored border. |
| `floatIslands` | BG-1a | Authored 4-connected components minus 1. |
| `fillRatio` | BG-1a | |
| `footGap` | BG-1a | BG-1b sets sunk `limit` to `-1`. |
| `vfxGroundShadow` | BG-1a | |
| `occludedOps` | BG-1a | |
| `mirrorWeaponTrap` | BG-1a | |
| `contrastSpan` | BG-1a | |
| `readability1x` | BG-1a | |
| `outlineDoubles` | BG-1a | |
| `sdfBoundsHint` | BG-1a | Info. |
| `bgContrast` | BG-1b | Caller backgrounds only. |
| `frameJitter` | BG-1b | Caller frames only. |
| `tileSeam` | BG-1b | A2-1g-R1. |
| `paletteLock` | BG-1b | Shared `paletteLockPixels`. |
| Readability reasons `faceTooSmall`, `eyesMerged`, `eyeTooSmall`, `eyeContrast`, `weaponMerged`, `weaponTooSmall`, `weaponBroken`, `speckle` | BG-1a | |
| M1, M2, M3, M4, M5, M6 | BG-1b | Spec JSON blocks. |
| M7, M8 | BG-1b | Minimal blocks, because the spec has no JSON. |
| M9 `bust32_face` | BG-1b | Alias only, no recipe. |
| UX aliases `eyes_v2b`, `held_item`, `tint_outline`, `contact_shadow`, `cluster_tiers`, `roof_34`, `vfx_three_band`, `bust32_face` | BG-1b | Alias map only. |
| Adopted UX ids `eyeBar`, `heldItemSeparation`, `footBaselineClamp`, `floatingParts` | BG-1a | Aliases of existing checks. |
| Info advisories `silhouetteNegativeSpace`, `outlineTint`, `orphanNoise`, `vfxHotCore`, `vfxThreeBand`, `contactShadow` | Parked | Harness signals beside the report. They never change `checks`, `ok`, or `score`. |
| Deferred `vfxSpikeShape`, `topDown34Ratio`, `foliageTiers`, `pillowShade` | Parked | Spec defers them as visual-style checks. |
| Amendment A0 sampling and outline differences | BG-1a | Explains §5 versus the shipped bake. |
| A1 `anchorForwardRef` | BG-1a | |
| A2 measurements and foot baseline | BG-1a | |
| A3 `speckle`, `eyeContrast`, `eyesMerged` | BG-1a | |
| A4 `edgeClip`, `floatIslands`, `contrastSpan` | BG-1a | |
| A5 naive fixtures | BG-1a | |
| A6 / A6.1 24-run verification | BG-1a | Kept by BG-1b. |
| A6.2 `paletteLock`, `frameJitter`, `tileSeam`, `bgContrast` coverage | BG-1b | |
| A7 roles into readability | BG-1a | |
| A7 `tileSeam` uses A2-1g-R1 | BG-1b | |
| A8 laws | BG-1a and BG-1b | |
| A9 `outlineDoubles` | BG-1a | |
| A10 `floatIslands` | BG-1a | |
| Envelope §1 one `formatVersion` | BG-1a | Always 1. |
| Envelope §2 `info` | BG-1a | |
| Envelope §3 `contrastSpan` scale | BG-1a | |
| Envelope §4 `fixHint` | BG-1b | Optional, only on non-pass, §2.1 shapes. |
| v2.1 addendum | Parked | Out of this phase. |
| Fix-rules author guidance and failure catalogue | Parked | Author advice, not a lint implementation item. Macros from that doc are the §3 catalog above. |

## Decisions

- Several backgrounds combine by the nearest background per outer-edge pixel, then the median.
- EA ruling BG-1b-R1: no format change for `paletteLock`. Test the failing case on a copied pixel buffer.
- **Size:** EA trial tree `0fa4d566145d0c4c1098dbe1aa9dab120e908b53` is `348` changed lines (`+334 -14`), within the `350` target.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/recipe-lint.ts` | update | 378 | `da04e3b6e482ddf23c4d49d8f6aaf2c58428f982` |
| `src/art/recipe-macros.ts` | new | 37 | `a1c0301f5fa37adaf8e31e22defa36b3910f526f` |
| `src/art/index.ts` | update | 24 | `ab42d7d7e57662beadd731b7abb0f272cbba565d` |
| `tests/art/bg-1b-recipe-lint.test.ts` | new | 97 | `26e216f8c7666d35c7160d9e027a4325370e78be` |
| `tests/art/bg-1a-recipe-lint.test.ts` | update | 116 | `f286008c415092f32026be8cad39c92cb42ead74` |
| `tests/FLOOR` | update | 1 | `463dcf162c7f2a5478b2eaed003ec3b00f903cff` |

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-bg-1b.md)"` <= 350 target, hard cap 400 (EA trial: 348 changed lines, `+334 -14`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1734 pass / 0 fail`, `FLOOR 1734`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/bg-1a-recipe-lint.test.ts tests/art/bg-1b-recipe-lint.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts` passes.
- v1 goldens and base `r`/`n` look goldens unchanged.
- b2s smoke: `37 ok`, `SMOKE PASS`.
- 7/7 permanent pins unchanged.
- Branch `step/bg-1b-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `0fa4d566145d0c4c1098dbe1aa9dab120e908b53`, on base `cf4b007b`)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 203c82e2..ab42d7d7 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -8,7 +8,8 @@ export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, ty
 export { bakeRecipeInspect, NO_OP, OP_ROLE_NONE, occludedOps, opAt, opSummary, type InspectResult, type OpAttribution, type OpBbox, type OpMeta } from "./recipe-inspect.ts";
 export { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthBox, type ArtHealthCode, type ArtHealthFinding, type ArtHealthMetrics, type ArtHealthOptions, type ArtHealthPixels, type ArtHealthPixel, type ArtHealthReport, type ArtHealthSeverity } from "./art-health.ts";
 export { ART_HEALTH_2_DEFAULTS, lintArtHealth, lintArtHealthII, type ArtHealth2Code, type ArtHealth2Metrics, type ArtHealth2Options, type ArtHealth2Report, type ArtHealthAllOptions, type ArtHealthAllReport, type ArtHealthAnyFinding } from "./art-health-2.ts";
-export { RECIPE_LINT_DEFAULTS, lintRecipe, outlineDoublePixels, type RecipeLintCheck, type RecipeLintId, type RecipeLintKind, type RecipeLintLevel, type RecipeLintOptions, type RecipeLintReport, type RecipeLintResult } from "./recipe-lint.ts";
+export { RECIPE_LINT_DEFAULTS, lintRecipe, outlineDoublePixels, paletteLockPixels, type RecipeLintCheck, type RecipeLintId, type RecipeLintKind, type RecipeLintLevel, type RecipeLintOptions, type RecipeLintReport, type RecipeLintResult, type RecipeLintFixHint, type RecipeLintFrame } from "./recipe-lint.ts";
+export { RECIPE_MACROS, RECIPE_MACRO_ALIASES, type RecipeMacro, type RecipeMacroId, type RecipeMacroBlock } from "./recipe-macros.ts";
 export { READABILITY_DEFAULTS, gateReadability1x, type ReadPart, type ReadReason, type ReadabilityMetrics, type ReadabilityOptions, type ReadabilityReport } from "./readability.ts";
 export { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bayer4At, bayerStep, bayerThreshold, textureOffset, type ShadePassOptions, type ShadePixels, type ShadeRect, type ShadeWrap, type StepOffset, type TextureKind, type TextureOptions } from "./shade-modes.ts";
 export { REF_PALETTE_DEFAULTS, deltaE76, downscaleRef, extractRefPalette, guideMask, labToRgb, medianCutLab, rgbToLab, sha256Hex, type Downscaled, type Lab, type PaletteExtract, type RefPixels, type RefRamp, type RefUnderlay } from "./ref-palette.ts";
diff --git a/src/art/recipe-lint.ts b/src/art/recipe-lint.ts
index e602257a..da04e3b6 100644
--- a/src/art/recipe-lint.ts
+++ b/src/art/recipe-lint.ts
@@ -1,18 +1,31 @@
 import { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthPixels } from "./art-health.ts";
 import { bakeRecipeInspect, occludedOps, NO_OP, type OpAttribution } from "./recipe-inspect.ts";
 import { gateReadability1x, type ReadReason } from "./readability.ts";
-import { validateArtRecipe, type RecipeFail } from "./recipe-validate.ts";
+import { validateArtRecipe, RECIPE_MAX_DIM, type RecipeFail } from "./recipe-validate.ts";
+import { PALETTE, outlineRgb, rgb } from "./palette.ts";
+import { deltaE76, rgbToLab } from "./ref-palette.ts";
+import { bakeRecipeSeamlessTile, tileSeam } from "./tile-seamless.ts";
 import type { RecipeParamValues } from "./recipe-bake.ts";
 export const RECIPE_LINT_DEFAULTS = {
   edgeClipMax: 0, islandMax: 0, islandVfxMax: 6, fillMin: 0.35, fillVfxMin: 0.25, fillMax: 0.92,
   footGapMax: 0, footGapMin: -1, contrastSpanMin: 0.28, maxMarks: 256, sdfBoundsArea: 2304,
   warnPenalty: 12, failPenalty: 25, scoreMax: 100, tile: 32,
+  bgDeltaEMin: 18, bgLumaRatioMin: 1.4, maxBackgrounds: 8, maxFrames: 8, footJitterMax: 0, centroidJitterMax: 1.5,
 } as const;
+const NO_BACKGROUNDS: readonly string[] = [], NO_FRAMES: readonly RecipeLintFrame[] = [], HINT_MARGIN_PX = 1, HINT_OVERLAP_PX = 1;
 export type RecipeLintKind = "character" | "creature" | "prop" | "building" | "vfx";
 export type RecipeLintLevel = "pass" | "warn" | "fail" | "info";
-export type RecipeLintId = "edgeClip" | "floatIslands" | "fillRatio" | "footGap" | "vfxGroundShadow" | "occludedOps" | "mirrorWeaponTrap" | "contrastSpan" | "readability1x" | "outlineDoubles" | "sdfBoundsHint";
-export type RecipeLintCheck = { readonly id: RecipeLintId; readonly level: RecipeLintLevel; readonly value: number; readonly limit: number; readonly opIndex?: number; readonly reasons?: readonly ReadReason[]; readonly message: string; readonly suggestion: string; readonly pixels: readonly number[] };
-export type RecipeLintOptions = { readonly kind?: RecipeLintKind; readonly tile?: number; readonly params?: RecipeParamValues; readonly seed?: number };
+export type RecipeLintId = "edgeClip" | "floatIslands" | "fillRatio" | "footGap" | "vfxGroundShadow" | "occludedOps" | "mirrorWeaponTrap" | "contrastSpan" | "readability1x" | "outlineDoubles" | "bgContrast" | "frameJitter" | "tileSeam" | "paletteLock" | "sdfBoundsHint";
+export type RecipeLintFixHint =
+  | { readonly action: "insetOrExpandCanvas"; readonly opIndex?: number; readonly marginPx: typeof HINT_MARGIN_PX } | { readonly action: "attachToParentAnchor"; readonly opIndex?: number; readonly minOverlapPx: typeof HINT_OVERLAP_PX }
+  | { readonly action: "addCarveNegativeSpace" | "thickenCoreMass"; readonly targetFill: readonly [number, number] } | { readonly action: "alignFootBaseline"; readonly currentY1: number; readonly targetFootY: number }
+  | { readonly action: "removeShadow"; readonly field: "shadow" } | { readonly action: "reorderOpAfterOccluder"; readonly occludedOps: readonly number[] } | { readonly action: "removeMirrorXOnWeapon"; readonly opIndex?: number }
+  | { readonly action: "widenValueSpan"; readonly minDeltaL: typeof D.contrastSpanMin } | { readonly action: "fixReadability1x"; readonly reasons: readonly ReadReason[] } | { readonly action: "smoothCornerOrAddCarve"; readonly opIndex?: number }
+  | { readonly action: "enableTintedOutlineOrShiftRim"; readonly minDeltaE: typeof D.bgDeltaEMin } | { readonly action: "lockGroundPivot"; readonly targetFoot: readonly [number, number] }
+  | { readonly action: "enableSeamlessWrap"; readonly field: "tile.seamless" } | { readonly action: "snapToNearestRampStop"; readonly opIndex?: number } | { readonly action: "addTightBounds"; readonly opIndex?: number };
+export type RecipeLintCheck = { readonly id: RecipeLintId; readonly level: RecipeLintLevel; readonly value: number; readonly limit: number; readonly opIndex?: number; readonly reasons?: readonly ReadReason[]; readonly message: string; readonly suggestion: string; readonly pixels: readonly number[]; readonly fixHint?: RecipeLintFixHint };
+export type RecipeLintFrame = { readonly pixels: ArtHealthPixels; readonly foot: readonly [number, number] };
+export type RecipeLintOptions = { readonly kind?: RecipeLintKind; readonly backgrounds?: readonly string[]; readonly frames?: readonly RecipeLintFrame[]; readonly taggedMotion?: boolean; readonly tile?: number; readonly params?: RecipeParamValues; readonly seed?: number };
 export type RecipeLintReport = {
   readonly kind: "recipe-lint"; readonly formatVersion: 1; readonly ok: boolean; readonly recipeRef: string; readonly score: number;
   readonly metrics: {
@@ -20,7 +33,7 @@ export type RecipeLintReport = {
     readonly uniqueColors: number; readonly outlineDoubles: number; readonly orphanPixelCount: number; readonly occludedOps: readonly number[];
     readonly faceReadability1x: { readonly checked: boolean; readonly pass: boolean; readonly reasons: readonly ReadReason[] };
     readonly weaponReadability1x: { readonly checked: boolean; readonly pass: boolean; readonly reasons: readonly ReadReason[] };
-    readonly interFrameCentroidJitterPx: null; readonly interFrameFootJitterPx: null;
+    readonly interFrameCentroidJitterPx: number | null; readonly interFrameFootJitterPx: number | null;
   };
   readonly checks: readonly RecipeLintCheck[];
 };
@@ -88,6 +101,74 @@ function nearestOwnerMap(px: ArtHealthPixels, attr: OpAttribution): Int16Array {
   }
   return owners;
 }
+
+const KINDS: readonly RecipeLintKind[] = ["character", "creature", "prop", "building", "vfx"];
+const HEX = /^#[0-9a-f]{6}$/i, WCAG_CUT = 0.04045, WCAG_DIV = 12.92, WCAG_ADD = 0.055, WCAG_SCALE = 1.055, WCAG_POW = 2.4, WCAG_LIFT = 0.05;
+function channel(c: number): number {
+  const s = c / 255;
+  return s <= WCAG_CUT ? s / WCAG_DIV : ((s + WCAG_ADD) / WCAG_SCALE) ** WCAG_POW;
+}
+const relLuma = (r: number, g: number, b: number): number => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
+const lumaRatio = (a: number, b: number): number => (Math.max(a, b) + WCAG_LIFT) / (Math.min(a, b) + WCAG_LIFT);
+const median = (values: readonly number[]): number => [...values].sort((a, b) => a - b)[Math.floor((values.length - ONE) / 2)] ?? ZERO;
+const keyOf = (c: readonly number[]): string => c[0] + "," + c[1] + "," + c[2];
+function rampKeys(outline: boolean): Set<string> {
+  const out = new Set<string>();
+  for (const stops of Object.values(PALETTE.ramps)) {
+    for (const hex of stops) {
+      out.add(keyOf(rgb(hex)));
+    }
+  }
+  if (!outline) return out;
+  out.add(keyOf(rgb(PALETTE.outline.colour)));
+  for (const name of Object.keys(PALETTE.ramps)) out.add(keyOf(outlineRgb(name)));
+  return out;
+}
+function outerEdge(px: ArtHealthPixels): number[] {
+  const out: number[] = [];
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (opaque(px, x, y) && N4.some(([dx, dy]) => !opaque(px, x + dx, y + dy))) {
+        out.push(y * px.w + x);
+      }
+    }
+  }
+  return out;
+}
+function centroidOf(px: ArtHealthPixels): readonly [number, number] | null {
+  let sx = ZERO, sy = ZERO, n = ZERO;
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (!opaque(px, x, y)) continue;
+      sx += x;
+      sy += y;
+      n += ONE;
+    }
+  }
+  return n === ZERO ? null : [sx / n, sy / n];
+}
+function fixHintFor(c: RecipeLintCheck, foot: readonly [number, number], y1: number, fill: number, hidden: readonly number[], fillMin: number): RecipeLintFixHint {
+  const op = c.opIndex === undefined ? {} : { opIndex: c.opIndex };
+  if (c.id === "edgeClip") return { action: "insetOrExpandCanvas", marginPx: HINT_MARGIN_PX, ...op };
+  if (c.id === "floatIslands") return { action: "attachToParentAnchor", minOverlapPx: HINT_OVERLAP_PX, ...op };
+  if (c.id === "fillRatio") return { action: fill > D.fillMax ? "addCarveNegativeSpace" : "thickenCoreMass", targetFill: [fillMin, D.fillMax] };
+  if (c.id === "footGap") return { action: "alignFootBaseline", currentY1: y1, targetFootY: foot[1] };
+  if (c.id === "vfxGroundShadow") return { action: "removeShadow", field: "shadow" };
+  if (c.id === "occludedOps") return { action: "reorderOpAfterOccluder", occludedOps: hidden };
+  if (c.id === "mirrorWeaponTrap") return { action: "removeMirrorXOnWeapon", ...op };
+  if (c.id === "contrastSpan") return { action: "widenValueSpan", minDeltaL: D.contrastSpanMin };
+  if (c.id === "readability1x") return { action: "fixReadability1x", reasons: c.reasons ?? NO_REASONS };
+  if (c.id === "outlineDoubles") return { action: "smoothCornerOrAddCarve", ...op };
+  if (c.id === "bgContrast") return { action: "enableTintedOutlineOrShiftRim", minDeltaE: D.bgDeltaEMin };
+  if (c.id === "frameJitter") return { action: "lockGroundPivot", targetFoot: foot };
+  if (c.id === "tileSeam") return { action: "enableSeamlessWrap", field: "tile.seamless" };
+  if (c.id === "paletteLock") return { action: "snapToNearestRampStop", ...op };
+  return { action: "addTightBounds", ...op };
+}
+function attributedOp(attr: OpAttribution, i: number, owners: () => Int16Array): number | undefined {
+  const own = attr.opIndex[i] ?? NO_OP, pick = own >= ZERO ? own : owners()[i] ?? NO_OP;
+  return pick >= ZERO ? pick : undefined;
+}
 export function outlineDoublePixels(px: ArtHealthPixels, attr: OpAttribution): number[] {
   const out: number[] = [];
   for (let y = ZERO; y < px.h; y++) {
@@ -99,7 +180,36 @@ export function outlineDoublePixels(px: ArtHealthPixels, attr: OpAttribution): n
   }
   return out;
 }
+export function paletteLockPixels(px: ArtHealthPixels, attr: OpAttribution): number[] {
+  const ramps = rampKeys(false), outlines = rampKeys(true), out: number[] = [];
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (!opaque(px, x, y)) continue;
+      const i = y * px.w + x, key = keyAt(px, i), own = owner(attr, x, y);
+      if (own >= ZERO ? ramps.has(key) : outlines.has(key)) continue;
+      out.push(i);
+    }
+  }
+  return out;
+}
 export function lintRecipe(doc: unknown, options: RecipeLintOptions = {}): RecipeLintResult {
+  if (options.kind !== undefined && !KINDS.includes(options.kind)) {
+    throw new RangeError("lintRecipe kind must be character, creature, prop, building or vfx");
+  }
+  const backgrounds = options.backgrounds ?? NO_BACKGROUNDS;
+  if (backgrounds.length > D.maxBackgrounds || backgrounds.some((hex) => typeof hex !== "string" || !HEX.test(hex))) {
+    throw new RangeError("lintRecipe backgrounds must be at most " + D.maxBackgrounds + " #rrggbb colours");
+  }
+  const frames = options.frames ?? NO_FRAMES;
+  if (frames.length > D.maxFrames) {
+    throw new RangeError("lintRecipe frames must be at most " + D.maxFrames);
+  }
+  for (const frame of frames) {
+    const fp = frame.pixels;
+    if (!Number.isInteger(fp.w) || !Number.isInteger(fp.h) || fp.w < ONE || fp.h < ONE || fp.w > RECIPE_MAX_DIM || fp.h > RECIPE_MAX_DIM || fp.rgba.length !== fp.w * fp.h * STRIDE || frame.foot.length !== 2 || !Number.isFinite(frame.foot[0]) || !Number.isFinite(frame.foot[1])) {
+      throw new RangeError("lintRecipe frame needs a w by h rgba buffer within 1.." + RECIPE_MAX_DIM + " and a finite foot");
+    }
+  }
   const checked = validateArtRecipe(doc);
   if (!checked.ok) return checked;
   const seen = bakeRecipeInspect(doc, options.params, options.seed, options.tile ?? D.tile);
@@ -147,8 +257,12 @@ export function lintRecipe(doc: unknown, options: RecipeLintOptions = {}): Recip
   const reasons = read === null ? [] : [...read.reasons];
   const missingBounds = w * h < D.sdfBoundsArea ? [] : ops.flatMap((op, i) => isObj(op) && op["op"] === "shape" && op["bounds"] === undefined ? [i] : []);
   const doubles = outlineDoublePixels(px, attr);
-  const near = doubles.length === ZERO ? null : nearestOwnerMap(px, attr);
-  const doubleOwner = near === null ? NO_OP : near[doubles[0] ?? ZERO] ?? NO_OP;
+  let near: Int16Array | undefined;
+  const owners = (): Int16Array => {
+    near ??= nearestOwnerMap(px, attr);
+    return near;
+  };
+  const doubleOwner = doubles.length === ZERO ? NO_OP : owners()[doubles[0] ?? ZERO] ?? NO_OP;
   const island = comps[ONE];
   const islandPixel = island === undefined ? undefined : Math.min(...island);
   const islandOp = islandPixel === undefined ? undefined : owner(attr, islandPixel % w, Math.floor(islandPixel / w));
@@ -164,19 +278,90 @@ export function lintRecipe(doc: unknown, options: RecipeLintOptions = {}): Recip
   const readPixel = readMarks[ZERO];
   const readOp = readPixel === undefined ? undefined : owner(attr, readPixel % w, Math.floor(readPixel / w));
   const health = lintArtHealthI(px, attr);
+
+  const rim = backgrounds.length > ZERO ? outerEdge(px) : [];
+  let bgValue: number = D.bgDeltaEMin, bgLimit: number = D.bgDeltaEMin, bgBad = false, bgOp: number | undefined;
+  if (backgrounds.length > ZERO && rim.length > ZERO) {
+    const backs = backgrounds.map((hex) => rgb(hex));
+    const des: number[] = [], ratios: number[] = [];
+    for (const i of rim) {
+      const r = byte(px.rgba, i * STRIDE), g = byte(px.rgba, i * STRIDE + ONE), b = byte(px.rgba, i * STRIDE + 2), lab = rgbToLab(r, g, b), lum = relLuma(r, g, b);
+      des.push(Math.min(...backs.map((c) => deltaE76(lab, rgbToLab(c[0], c[1], c[2])))));
+      ratios.push(Math.min(...backs.map((c) => lumaRatio(lum, relLuma(c[0], c[1], c[2])))));
+    }
+    const medE = median(des), medR = median(ratios), ratioOnly = medE >= D.bgDeltaEMin && medR < D.bgLumaRatioMin;
+    bgBad = medE < D.bgDeltaEMin || medR < D.bgLumaRatioMin;
+    bgValue = Number((ratioOnly ? medR : medE).toFixed(3));
+    bgLimit = ratioOnly ? D.bgLumaRatioMin : D.bgDeltaEMin;
+    bgOp = attributedOp(attr, rim[ZERO] ?? ZERO, owners);
+  }
+  let footJitter: number | null = null, centroidJitter: number | null = null, jitterValue: number = D.footJitterMax, jitterLimit: number = D.footJitterMax, jitterBad = false;
+  if (frames.length > ONE) {
+    let footJump = ZERO, centJump = ZERO;
+    for (let i = ONE; i < frames.length; i++) {
+      const prev = frames[i - ONE], cur = frames[i];
+      if (prev === undefined || cur === undefined) continue;
+      footJump = Math.max(footJump, Math.hypot(cur.foot[0] - prev.foot[0], cur.foot[1] - prev.foot[1]));
+      const a = centroidOf(prev.pixels), b = centroidOf(cur.pixels);
+      if (a !== null && b !== null) {
+        centJump = Math.max(centJump, Math.hypot(b[0] - a[0], b[1] - a[1]));
+      }
+    }
+    footJitter = Number(footJump.toFixed(3));
+    centroidJitter = Number(centJump.toFixed(3));
+    const centroidOnly = footJump <= D.footJitterMax && centJump > D.centroidJitterMax;
+    jitterValue = centroidOnly ? centroidJitter : footJitter;
+    jitterLimit = centroidOnly ? D.centroidJitterMax : D.footJitterMax;
+    jitterBad = options.taggedMotion !== true && (footJump > D.footJitterMax || centJump > D.centroidJitterMax);
+  }
+  const seamless = isObj(raw["tile"]) && raw["tile"]["seamless"] === true;
+  let seamOp: number | undefined;
+  let seamValue = ZERO, seamBad = false;
+  if (seamless) {
+    try {
+      const made = bakeRecipeSeamlessTile(doc, options.params, options.seed, options.tile ?? D.tile);
+      if (!made.ok || made.tile === null) {
+        seamBad = true;
+        seamValue = ONE;
+      } else {
+        const report = tileSeam(made.tile, true);
+        seamValue = report.delta;
+        seamBad = report.level !== "pass";
+      }
+    } catch (err) {
+      if (!(err instanceof RangeError)) {
+        throw err;
+      }
+      seamBad = true;
+      seamValue = ONE;
+    }
+  }
+  if (seamBad) {
+    const edge = [...Array(h).keys()].map((y) => y * w).concat([...Array(w).keys()]).find((i) => opaque(px, i % w, Math.floor(i / w)));
+    if (edge !== undefined) {
+      seamOp = attributedOp(attr, edge, owners);
+    }
+  }
+  const palettePx = paletteLockPixels(px, attr);
+  const paletteFirst = palettePx[ZERO], paletteOp = paletteFirst === undefined ? undefined : attributedOp(attr, paletteFirst, owners);
   const checks: RecipeLintCheck[] = [
     check("edgeClip", edge > D.edgeClipMax, "warn", edge, D.edgeClipMax, edge + " opaque px touch outer 1-px border (outline will clip)", "Inset the silhouette by 1 px.", { pixels: edgePx.slice(ZERO, D.maxMarks), ...(edgeOp === undefined ? {} : { opIndex: edgeOp }) }),
     check("floatIslands", islands > islandLimit, "warn", islands, islandLimit, islands + " disconnected island(s) detached from main silhouette", "Attach detached parts.", { pixels: comps.slice(ONE).flat().slice(ZERO, D.maxMarks), ...(islandOp === undefined || islandOp < ZERO ? {} : { opIndex: islandOp }) }),
     check("fillRatio", count > ZERO && (fill < fillMin || fill > D.fillMax), "warn", Number(fill.toFixed(3)), fill < fillMin ? fillMin : D.fillMax, "Silhouette fillRatio outside range", "Carve or thicken the silhouette."),
-    check("footGap", !vfx && footGap !== null && (footGap > D.footGapMax || footGap < D.footGapMin), "warn", footGap ?? ZERO, D.footGapMax, "Sprite bottom misses the foot row", "Align the lowest authored row to foot[1].", footOp === undefined ? {} : { opIndex: footOp }),
+    check("footGap", !vfx && footGap !== null && (footGap > D.footGapMax || footGap < D.footGapMin), "warn", footGap ?? ZERO, footGap !== null && footGap < D.footGapMin ? D.footGapMin : D.footGapMax, "Sprite bottom misses the foot row", "Align the lowest authored row to foot[1].", footOp === undefined ? {} : { opIndex: footOp }),
     check("vfxGroundShadow", vfx && hasShadow, "warn", vfx && hasShadow ? ONE : ZERO, ZERO, "Emissive/VFX recipe declares a ground shadow", "Set shadow to []."),
     check("occludedOps", hidden.length > ZERO, "warn", hidden.length, ZERO, "Ops wrote pixels but own 0 final pixels", "Reorder the hidden op.", hidden[0] === undefined ? {} : { opIndex: hidden[0] }),
     check("mirrorWeaponTrap", mirrored.length > ZERO, "warn", mirrored.length, ZERO, "mirrorX used on weapon/held op", "Author each hand explicitly.", mirrored[0] === undefined ? {} : { opIndex: mirrored[0] }),
     check("contrastSpan", count > ZERO && span < D.contrastSpanMin, "warn", Number(span.toFixed(3)), D.contrastSpanMin, "Low value span", "Widen the value span."),
     check("readability1x", reasons.length > ZERO, "fail", reasons.length, ZERO, "1x readability gate failed: " + reasons.join(", "), "Fix the 1x face or weapon.", { reasons, pixels: readMarks.slice(ZERO, D.maxMarks), ...(readOp === undefined || readOp < ZERO ? {} : { opIndex: readOp }) }),
     check("outlineDoubles", doubles.length > ZERO, "warn", doubles.length, ZERO, doubles.length + " doubled outline px detected", "Remove the extra outline ring.", { pixels: doubles.slice(ZERO, D.maxMarks), ...(doubleOwner < ZERO ? {} : { opIndex: doubleOwner }) }),
+    check("bgContrast", bgBad, "warn", bgValue, bgLimit, "Low contrast against stage background ramps", "Use a tinted outline or shift the rim.", { pixels: rim.slice(ZERO, D.maxMarks), ...(bgOp === undefined ? {} : { opIndex: bgOp }) }),
+    check("frameJitter", jitterBad, "warn", jitterValue, jitterLimit, "Frame jitter exceeded (foot > 0 px or centroid > 1.5 px)", "Lock the ground pivot.", {}),
+    check("tileSeam", seamBad, "fail", seamValue, ZERO, "Seamless tile edges do not wrap cleanly", "Bake the seamless wrap.", seamOp === undefined ? {} : { opIndex: seamOp }),
+    check("paletteLock", palettePx.length > ZERO, "fail", palettePx.length, ZERO, "Pixel colour outside locked palette", "Snap the pixel to the nearest ramp stop.", { pixels: palettePx.slice(ZERO, D.maxMarks), ...(paletteOp === undefined ? {} : { opIndex: paletteOp }) }),
     check("sdfBoundsHint", missingBounds.length > ZERO, "info", missingBounds.length, ZERO, "Large shape op omits bounds", "Add tight bounds.", missingBounds[0] === undefined ? {} : { opIndex: missingBounds[0] }),
   ];
+  const hinted = checks.map((c) => c.level === "pass" ? c : { ...c, fixHint: fixHintFor(c, foot, y1, fill, hidden, fillMin) });
   const tripped = checks.filter((c) => c.level === "warn" || c.level === "fail");
   const score = Math.max(ZERO, D.scoreMax - tripped.reduce((sum, c) => sum + (c.level === "fail" ? D.failPenalty : D.warnPenalty), ZERO));
   return {
@@ -186,8 +371,8 @@ export function lintRecipe(doc: unknown, options: RecipeLintOptions = {}): Recip
       uniqueColors: colours.size, outlineDoubles: doubles.length, orphanPixelCount: health.metrics.orphanPixelCount, occludedOps: hidden,
       faceReadability1x: { checked: read?.face.checked ?? READ_UNCHECKED, pass: read?.face.pass ?? READ_PASS, reasons: read?.face.reasons ?? NO_REASONS },
       weaponReadability1x: { checked: read?.weapon.checked ?? READ_UNCHECKED, pass: read?.weapon.pass ?? READ_PASS, reasons: read?.weapon.reasons ?? NO_REASONS },
-      interFrameCentroidJitterPx: null, interFrameFootJitterPx: null,
+      interFrameCentroidJitterPx: centroidJitter, interFrameFootJitterPx: footJitter,
     },
-    checks,
+    checks: hinted,
   };
 }
diff --git a/src/art/recipe-macros.ts b/src/art/recipe-macros.ts
new file mode 100644
index 00000000..a1c0301f
--- /dev/null
+++ b/src/art/recipe-macros.ts
@@ -0,0 +1,37 @@
+export type RecipeMacroId = "M1" | "M2" | "M3" | "M4" | "M5" | "M6" | "M7" | "M8" | "M9";
+export type RecipeMacroBlock = Readonly<Record<string, unknown>> | readonly Readonly<Record<string, unknown>>[];
+export type RecipeMacro = { readonly id: RecipeMacroId; readonly name: string; readonly rule: string; readonly blocks: readonly RecipeMacroBlock[]; readonly minimal: boolean; readonly aliasOnly: boolean };
+const M7_BLOCK = [
+  { op: "shape", id: "trunk", layer: "trunk", role: "body", tree: { kind: "smin", k: 1.5, items: [{ kind: "capsule", a: [16, 24], b: [16, 37], r: 2.6, rb: 3.6 }, { kind: "capsule", a: [15, 36], b: [11, 38], r: 1.4 }, { kind: "capsule", a: [17, 36], b: [21, 38], r: 1.4 }] }, mat: "$bark", shade: { kind: "sphere", texture: "bark" }, light: "none" }, { op: "shape", id: "tier_low", layer: "canopy", role: "roof", tree: { kind: "triangle", a: [16, 15], b: [28, 30], c: [4, 30] }, mat: "$leaf", shade: { kind: "flat", step: 2, texture: "leafCluster" }, light: "none" },
+  { op: "shape", id: "tier_mid", layer: "canopy", role: "roof", tree: { kind: "triangle", a: [16, 9], b: [25, 23], c: [7, 23] }, mat: "$leaf", shade: { kind: "flat", step: 4, texture: "leafCluster" }, light: "none" }, { op: "shape", id: "tier_top", layer: "canopy", role: "roof", tree: { kind: "triangle", a: [16, 3], b: [22, 15], c: [10, 15] }, mat: "$leaf", shade: { kind: "flat", step: 6, texture: "leafCluster" }, light: "none" },
+] as const;
+const M8_BLOCK = [
+  { shadow: [] }, { op: "shape", id: "outer_flame", layer: "flame", role: "body", tree: { kind: "circle", c: [12, 15], r: 6 }, mat: "$outer", tone: "shadow", light: "none" },
+  { op: "shape", id: "mid_flame", layer: "flame", role: "trim", tree: { kind: "circle", c: [12, 16], r: 4.2 }, mat: "$mid", tone: "light", light: "none" }, { op: "ellipse", id: "hot_core", layer: "flame", role: "trim", at: "core", rx: 2.5, ry: 3, mat: "$core", tone: "rim", shade: { kind: "flat" } },
+] as const;
+function deepFreeze<T>(value: T): T {
+  if (typeof value !== "object" || value === null || Object.isFrozen(value)) return value;
+  Object.freeze(value);
+  for (const child of Object.values(value)) {
+    deepFreeze(child);
+  }
+  return value;
+}
+export const RECIPE_MACROS: readonly RecipeMacro[] = deepFreeze( [
+  { id: "M1", name: "Grounded shadow and foot baseline", rule: "Every grounded character, creature, prop, or building sets foot [cx, h - 2], extends its lowest leg or base so footGapPx is 0, and sets shadow auto.", blocks: [{ foot: [12, 26], shadow: "auto" }], minimal: false, aliasOnly: false },
+  { id: "M2", name: "High-contrast 1x face and eyes", rule: "Face area at least 12 px at 24x28. Two separate eye clusters of at least 2 px with a 1 px face gap. Eye and face luma differ by at least 0.25.", blocks: [
+    [{ op: "ellipse", id: "head", layer: "body", role: "face", at: { of: "face", anchor: "center", dy: -1 }, rx: 4, ry: 3.5, mat: "$skin", tone: "light", shade: { kind: "flat" } }, { op: "put", layer: "detail", role: "eyes", at: "eyes", points: [[-3, 0], [-2, 0], [1, 0], [2, 0]], mat: "iron", tone: "dark" }],
+    [{ op: "rect", id: "hood_shadow", layer: "body", role: "face", at: { of: "face", anchor: "center" }, x: -3, y: -1, w: 7, h: 4, mat: "$hood_dark", tone: "dark", shade: { kind: "flat" } }, { op: "put", layer: "detail", role: "eyes", at: "eyes", points: [[-3, 0], [-2, 0], [1, 0], [2, 0]], mat: "$orb", tone: "rim" }],
+  ], minimal: false, aliasOnly: false },
+  { id: "M3", name: "Cloak versus weapon separation", rule: "Keep cloak and body dark and weapon or held light, or invert that, and set finish selout, ao radius 1, and tinted outline.", blocks: [{ finish: { selout: true, ao: { radius: 1 }, outline: "tinted" } }], minimal: false, aliasOnly: false },
+  { id: "M4", name: "Handed weapon and limb mirror", rule: "Mirror symmetric legs, arms, or horns on the canvas axis. Never put mirrorX on weapon or held. Author each hand explicitly.", blocks: [[
+    { op: "shape", id: "leg_l", layer: "body", role: "legs", tree: { kind: "capsule", a: [10, 17], b: [10, 25], r: 1.5 }, mat: "$suit", tone: "shadow", light: "none", mirrorX: { axis: "canvas" } }, { op: "shape", id: "dagger_r", layer: "gear", role: "weapon", at: "hand_R", tree: { kind: "capsule", a: [-2, 0], b: [3, -6], r: 0.9 }, mat: "$blade", tone: "rim", light: "none" },
+    { op: "shape", id: "dagger_l", layer: "gear", role: "held", at: "hand_L", tree: { kind: "capsule", a: [2, 0], b: [-3, 5], r: 0.9 }, mat: "$blade", tone: "rim", light: "none" },
+  ]], minimal: false, aliasOnly: false },
+  { id: "M5", name: "Carve negative space", rule: "Pass target on carve so cutouts erase only the named layer. Keep at least 2 px of solid mass.", blocks: [[{ op: "rect", id: "base_wall", layer: "masonry", role: "wall", x: 3, y: 12, w: 42, h: 19, mat: "$stone", shade: { kind: "flat", step: 2, texture: "brick" } }, { op: "carve", layer: "cutout", at: "archCenter", mask: { kind: "ellipse", cx: 0, cy: 1, rx: 11, ry: 10 }, target: "masonry" }]], minimal: false, aliasOnly: false },
+  { id: "M6", name: "Three-quarter pitched roof", rule: "Draw roofGable last with sphere shingle shade, light none, and tight bounds. Inset the overhang at least 2 px.", blocks: [{ op: "shape", id: "roof", layer: "roof", role: "roof", tree: { kind: "roofGable", x: 8, y: 4, w: 32, h: 18, overhang: 3 }, mat: "$roof", shade: { kind: "sphere", texture: "shingle" }, light: "none", bounds: [4, 3, 40, 20] }], minimal: false, aliasOnly: false },
+  { id: "M7", name: "Stepped canopy and root trunk", rule: "Build the trunk with a tapered capsule and two root flares on the foot row. Stack three overlapping canopy tiers with ascending leaf steps.", blocks: [M7_BLOCK], minimal: true, aliasOnly: false },
+  { id: "M8", name: "Emissive flame stack", rule: "Set shadow to an empty list. Stack three or four concentric temperature ramps and keep detached sparks at most 6 components, inset 2 px.", blocks: [M8_BLOCK], minimal: true, aliasOnly: false },
+  { id: "M9", name: "Bust face alias", rule: "bust32_face is reserved as an alias only. It has no recipe block.", blocks: [], minimal: false, aliasOnly: true },
+]);
+export const RECIPE_MACRO_ALIASES = deepFreeze({ eyes_v2b: ["M2"], held_item: ["M3", "M4"], tint_outline: ["M3"], contact_shadow: ["M1"], cluster_tiers: ["M7"], roof_34: ["M6"], vfx_three_band: ["M8"], bust32_face: ["M9"] });
diff --git a/tests/FLOOR b/tests/FLOOR
index 32bb421c..463dcf16 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1729
+1734
diff --git a/tests/art/bg-1a-recipe-lint.test.ts b/tests/art/bg-1a-recipe-lint.test.ts
index e7f69715..f286008c 100644
--- a/tests/art/bg-1a-recipe-lint.test.ts
+++ b/tests/art/bg-1a-recipe-lint.test.ts
@@ -28,10 +28,10 @@ const NAIVE: Readonly<Record<string, readonly string[]>> = {
 test("BG-1a envelope, formatVersion 1, score, and info", () => {
   const knight = reportOf(lintRecipe(load("hardened", "knight"), { kind: "character" }));
   assert.equal(knight.formatVersion, 1);
-  assert.deepEqual(knight.checks.map((c) => c.id), ["edgeClip", "floatIslands", "fillRatio", "footGap", "vfxGroundShadow", "occludedOps", "mirrorWeaponTrap", "contrastSpan", "readability1x", "outlineDoubles", "sdfBoundsHint"]);
+  assert.deepEqual(knight.checks.map((c) => c.id), ["edgeClip", "floatIslands", "fillRatio", "footGap", "vfxGroundShadow", "occludedOps", "mirrorWeaponTrap", "contrastSpan", "readability1x", "outlineDoubles", "bgContrast", "frameJitter", "tileSeam", "paletteLock", "sdfBoundsHint"]);
   assert.equal(knight.metrics.interFrameCentroidJitterPx, null);
   assert.equal(knight.metrics.interFrameFootJitterPx, null);
-  for (const check of knight.checks) assert.equal("fixHint" in check, false);
+  for (const check of knight.checks) assert.equal("fixHint" in check, check.level !== "pass");
   const naive = reportOf(lintRecipe(load("naive", "knight"), { kind: "character" }));
   const fails = naive.checks.filter((c) => c.level === "fail").length, warns = naive.checks.filter((c) => c.level === "warn").length;
   assert.equal(naive.score, Math.max(0, 100 - 25 * fails - 12 * warns));
diff --git a/tests/art/bg-1b-recipe-lint.test.ts b/tests/art/bg-1b-recipe-lint.test.ts
new file mode 100644
index 00000000..26e216f8
--- /dev/null
+++ b/tests/art/bg-1b-recipe-lint.test.ts
@@ -0,0 +1,97 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { bakeRecipe, bakeRecipeInspect, lintRecipe, paletteLockPixels, RECIPE_MACROS, RECIPE_MACRO_ALIASES, validateArtRecipe, type RecipeLintKind, type RecipeLintOptions, type RecipeLintReport } from "../../src/art/index.ts";
+const load = (folder: string, name: string): unknown => JSON.parse(readFileSync(new URL("../fixtures/bg-1a/" + folder + "/" + name + ".json", import.meta.url), "utf8"));
+function checkOf(doc: unknown, id: string, options: RecipeLintOptions = {}) {
+  const result = lintRecipe(doc, options);
+  assert.equal("checks" in result, true);
+  const check = (result as RecipeLintReport).checks.find((c) => c.id === id);
+  assert.ok(check);
+  return check;
+}
+const CLEAR = 0;
+const tileDoc = (extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "tile-test", version: 1, name: "Tile Test", size: { w: 24, h: 16 }, ops: [{ op: "rect", mat: "dirt", x: 0, y: 0, w: 24, h: 16, shade: { kind: "flat", step: 2 } }], ...extra });
+test("BG-1b bgContrast passes and fails on supplied backgrounds", () => {
+  const spark = load("naive", "hit-spark"), knight = load("hardened", "knight");
+  const pass = checkOf(spark, "bgContrast", { kind: "vfx", backgrounds: ["#ffffff"] });
+  assert.deepEqual([pass.level, pass.limit, "fixHint" in pass], ["pass", 18, false]);
+  assert.equal(checkOf(spark, "bgContrast", { kind: "vfx" }).level, "pass");
+  const fail = checkOf(spark, "bgContrast", { kind: "vfx", backgrounds: ["#5e7a26", "#906338", "#14405c"] });
+  assert.deepEqual([fail.level, fail.limit, fail.fixHint?.action, typeof fail.opIndex], ["warn", 18, "enableTintedOutlineOrShiftRim", "number"]);
+  assert.ok(fail.value < 18);
+  const ratio = checkOf(knight, "bgContrast", { kind: "character", backgrounds: ["#000000"] });
+  assert.deepEqual([ratio.level, ratio.limit], ["warn", 1.4]);
+  assert.ok(ratio.value < 1.4);
+  assert.throws(() => lintRecipe(spark, { backgrounds: ["blue"] }), RangeError);
+  assert.throws(() => lintRecipe(spark, { backgrounds: [1 as never] }), RangeError);
+});
+test("BG-1b frameJitter passes, fails, and honours tagged motion", () => {
+  const doc = load("hardened", "knight"), seen = bakeRecipeInspect(doc, undefined, 0, 32);
+  assert.equal(seen.ok, true);
+  if (!seen.ok) return;
+  const still = { pixels: seen.baked, foot: seen.baked.foot }, moved = { pixels: seen.baked, foot: [seen.baked.foot[0], seen.baked.foot[1] + 2] as const };
+  const shifted = new Uint8Array(seen.baked.rgba.length), w = seen.baked.w;
+  for (let y = 0; y < seen.baked.h; y++) shifted.set(seen.baked.rgba.slice(y * w * 4, (y * w + w - 2) * 4), (y * w + 2) * 4);
+  const pass = lintRecipe(doc, { kind: "character", frames: [still, still] }) as RecipeLintReport;
+  assert.deepEqual([checkOf(doc, "frameJitter", { kind: "character", frames: [still, still] }).level, pass.metrics.interFrameFootJitterPx], ["pass", 0]);
+  const fail = checkOf(doc, "frameJitter", { kind: "character", frames: [still, moved] });
+  assert.deepEqual([fail.level, fail.limit, fail.fixHint?.action], ["warn", 0, "lockGroundPivot"]);
+  assert.ok(fail.value > 0);
+  const centroid = checkOf(doc, "frameJitter", { kind: "character", frames: [still, { pixels: { w, h: seen.baked.h, rgba: shifted }, foot: seen.baked.foot }] });
+  assert.deepEqual([centroid.level, centroid.limit], ["warn", 1.5]);
+  assert.ok(centroid.value > 1.5);
+  assert.equal(checkOf(doc, "frameJitter", { kind: "character", frames: [still, moved], taggedMotion: true }).level, "pass");
+  assert.equal((lintRecipe(doc, { kind: "character" }) as RecipeLintReport).metrics.interFrameFootJitterPx, null);
+  assert.throws(() => lintRecipe(doc, { frames: [{ pixels: { w: 2, h: 2, rgba: new Uint8Array(3) }, foot: [0, 0] }] }), RangeError);
+  assert.throws(() => lintRecipe(doc, { frames: [{ pixels: { w: 257, h: 1, rgba: new Uint8Array(1028) }, foot: [0, 0] }] }), RangeError);
+});
+test("BG-1b tileSeam passes a seamless bake and fails when that bake fails", () => {
+  assert.deepEqual([checkOf(tileDoc(), "tileSeam").level, checkOf(tileDoc({ tile: { seamless: true } }), "tileSeam").level], ["pass", "pass"]);
+  const bad = checkOf(tileDoc({ tile: { seamless: true } }), "tileSeam", { seed: 1.5 });
+  assert.deepEqual([bad.level, bad.fixHint?.action, typeof bad.opIndex], ["fail", "enableSeamlessWrap", "number"]);
+});
+test("BG-1b paletteLock passes recipes and fails one off-palette copied pixel", () => {
+  const doc = load("hardened", "knight"), knight = checkOf(doc, "paletteLock", { kind: "character" });
+  assert.deepEqual([knight.level, knight.value, knight.limit], ["pass", 0, 0]);
+  assert.equal(checkOf(JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")), "paletteLock").level, "pass");
+  const seen = bakeRecipeInspect(doc, undefined, 0, 32);
+  assert.equal(seen.ok, true);
+  if (!seen.ok) return;
+  assert.deepEqual(paletteLockPixels(seen.baked, seen.attribution), []);
+  const rgba = seen.baked.rgba.slice();
+  const hit = [...seen.attribution.opIndex].findIndex((own, i) => own >= 0 && (rgba[i * 4 + 3] ?? CLEAR) > 0);
+  assert.ok(hit >= 0);
+  rgba.set([1, 2, 3], hit * 4);
+  assert.deepEqual(paletteLockPixels({ w: seen.baked.w, h: seen.baked.h, rgba }, seen.attribution), [hit]);
+});
+test("BG-1b fixHint, footGap sunk limit, unknown kind, and macro catalog", () => {
+  const naive = lintRecipe(load("naive", "knight"), { kind: "character" }) as RecipeLintReport;
+  for (const check of naive.checks) assert.equal("fixHint" in check, check.level !== "pass");
+  assert.equal(checkOf(load("hardened", "hit-spark"), "footGap", { kind: "prop" }).limit, -1);
+  assert.throws(() => lintRecipe(load("hardened", "knight"), { kind: "boss" as RecipeLintKind }), RangeError);
+  assert.deepEqual([Object.isFrozen(RECIPE_MACROS), Object.isFrozen(RECIPE_MACRO_ALIASES)], [true, true]);
+  assert.deepEqual(RECIPE_MACROS.map((m) => m.id), ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9"]);
+  assert.deepEqual(RECIPE_MACROS.filter((m) => m.minimal || m.aliasOnly).map((m) => m.id + ":" + m.blocks.length), ["M7:1", "M8:1", "M9:0"]);
+  assert.deepEqual([RECIPE_MACRO_ALIASES.held_item, RECIPE_MACRO_ALIASES.bust32_face], [["M3", "M4"], ["M9"]]);
+  const hosts = new Map([["M1", "knight"], ["M2", "knight"], ["M3", "knight"], ["M4", "dual-blade-rogue"], ["M5", "stone-bridge"], ["M6", "tavern"], ["M7", "pine-tree"], ["M8", "fire-spell"]]);
+  for (const macro of RECIPE_MACROS) {
+    for (const block of macro.blocks) {
+      const hostName = hosts.get(macro.id);
+      assert.ok(hostName);
+      const host = load("hardened", hostName) as Record<string, unknown>, parts = Array.isArray(block) ? block : [block];
+      const ops = parts.filter((part) => typeof part === "object" && part !== null && "op" in part);
+      if (ops.length > 0) {
+        host["ops"] = ops;
+      }
+      for (const part of parts) {
+        if (typeof part === "object" && part !== null && !("op" in part)) {
+          Object.assign(host, part);
+        }
+      }
+      host["materials"] = { ...(host["materials"] as object), hood_dark: "iron", orb: "glow" };
+      assert.equal(validateArtRecipe(host).ok, true, macro.id);
+      assert.equal(bakeRecipe(host, undefined, 0, 32).ok, true, macro.id);
+    }
+  }
+});
```
