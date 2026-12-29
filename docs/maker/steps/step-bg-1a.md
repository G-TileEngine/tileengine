# Step BG-1a r1: AI Blindfold Gauntlet lint

- **Step id:** `step-bg-1a` (Phase 1c.3 slice `BG-1a`, AI Blindfold Gauntlet lint, ChatA only)
- **Branch:** `step/bg-1a-r1-chatA`
- **Hand-back:** `handback/step-bg-1a/r1/HANDBACK.md`
- **Base:** `origin/main` `097533ef9e826dafec30e16aed300875fea4dc58` (`FLOOR 1723`), or the docs-only commit that added `docs/maker/steps/step-bg-1a.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-bg-1a.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add the derived `recipe-lint` v1 report and fold the amended `speckle` and `eyeContrast` rules into `src/art/readability.ts`. Follow:

- `docs/maker/ai-blindfold-gauntlet-lint-macros.md` lines 71-106 (tightened `recipe-lint` v1 and `readability1x`) and lines 291-341 (UX reconciliation).
- `docs/maker/ai-blindfold-fix-rules.md` section 3, lines 106-120, the UX check list.
- `docs/maker/ai-blindfold-gauntlet-bg1a-amendment-v2.md` (amendment v2, sha256 `e22535e4179a7d3f8c6f5251629e15bcd4cb64b54fd3048f0d86a85e75879894`, 198 lines).
- `docs/maker/recipe-lint-v1-envelope-rulings.md` (37 lines, sha256 `833655bdeca2595e37b9617719639244f020aca74aa85a82034c6bb9d332ad39`). Where this file disagrees with earlier texts on the envelope, it wins.

Bump `tests/FLOOR` from `1723` to `1729` (6 new tests).

Scope: `src/art/recipe-lint.ts`, `src/art/readability.ts`, `src/art/index.ts`, `tests/art/bg-1a-recipe-lint.test.ts`, the 24 files under `tests/fixtures/bg-1a/`, and `tests/FLOOR`.

### 1. Shared readability (EA ruling BG-1a-R1)

- Keep one readability implementation in `src/art/readability.ts`.
- `speckle` counts a pixel only when all 8 neighbours differ. Limit `speckleMax = 1`.
- `eyeContrast` compares an eye only with a face-region neighbour that is not an eye. If there is no such pair, keep the shipped mean, including 0.
- `eyesMerged` keeps `eyeBarMinWidth = 4`.
- Do not edit `src/art/debug-panels.ts`.

### 2. Envelope

Return `{ kind: "recipe-lint", formatVersion: 1, ok, recipeRef, score, metrics, checks }`.

- `formatVersion` is always `1`. Do not store the recipe format version.
- `recipeRef` is `"<id>@<version>"`, where `version` is the recipe revision.
- `checks[].level` is `"pass" | "info" | "warn" | "fail"`. Only `sdfBoundsHint` uses `"info"`. Info does not make `ok` false and does not lower `score`.
- `score` is `max(0, 100 - 25 * fail - 12 * warn)`.
- `contrastSpan` is 0..1 in the metric and in the check `value` and `limit`. `limit` is `0.28`.
- Do not put `fixHint` on the BG-1a check type.
- Every check fills `value`, `limit`, `message`, `suggestion` and `pixels`.
- Jitter metrics `interFrameCentroidJitterPx` and `interFrameFootJitterPx` are `null` until BG-1b.
- `orphanPixelCount` is `lintArtHealthI(...).metrics.orphanPixelCount`. An orphan is an authored opaque pixel with no authored 8-neighbour, ignoring texture ops.

### 3. Caller kind and v1 recipes

- `kind` is caller context. The default when it is omitted is `"character"`.
- `kind: "vfx"` relaxes `floatIslands` to 6, uses fill minimum 0.25, suppresses `footGap`, and enables `vfxGroundShadow`.
- `mirrorWeaponTrap` applies only when `kind` is `"character"` or `"creature"`, including the default.
- A v1 recipe is linted. Pass every role as `"none"` and run `readability1x` with the spec v1 fallback.
- On v2, run `readability1x` only when some op has role `face`, `eyes`, `weapon` or `held`. The hardened chest does not run it.

### 4. The 11 BG-1a checks

| Check | Rule |
|---|---|
| `edgeClip` | Authored border pixels only. Bottom row exempt only for grounded sprites with `foot[1] >= h - 1`. Warn above 0. `opIndex` is the first clipped authored pixel. |
| `floatIslands` | 4-connected authored components minus 1. Grounded limit 0, VFX limit 6. `opIndex` is the first pixel of the largest detached island. |
| `fillRatio` | Authored count / authored bbox area. Recipe-level. |
| `footGap` | `foot[1] - bbox.y1` on the authored box. Warn if `> 0` or `< -1`. Suppressed for VFX. `opIndex` is the bottom-most authored op. |
| `vfxGroundShadow` | VFX only. Warn if `shadow` is `"auto"` or a non-empty array. Top-level field, no op. |
| `occludedOps` | Reuse `occludedOps`, ignore `carve`. `opIndex` is the first occluded op. |
| `mirrorWeaponTrap` | Characters and creatures. Warn if `mirrorX` is set on a `weapon` or `held` op. `opIndex` is that op. |
| `contrastSpan` | Authored max luma minus min luma, 0..1. Warn below 0.28. Recipe-level. |
| `readability1x` | Call `gateReadability1x`. Fail if any reason remains. `pixels` are the gate marks, capped at 256. `opIndex` is the op of the first mark. |
| `outlineDoubles` | Generated outline pixels with no authored 4-neighbour. Warn above 0. Message `"N doubled outline px detected"`. One shared scan, `outlineDoublePixels`. Attribute with one multi-source pass to the nearest authored pixel, row-major on ties. |
| `sdfBoundsHint` | Info when a `shape` omits `bounds` on a canvas with `w * h >= 2304`. `opIndex` is that op. |

Do not attach `pixels` or `opIndex` to a passing check. Cap `pixels` at 256.

### 5. Fixtures

Each of the 24 recipes is its own file, one recipe per line, under `tests/fixtures/bg-1a/naive/` and `tests/fixtures/bg-1a/hardened/`. Do not pack them into one line.

## Out of scope / do not touch

- **BG-1b (EA ruling BG-1a-R2):** `bgContrast`, `frameJitter`, `tileSeam`, `paletteLock`, `fixHint`, macros M1-M8, and alias-only M9 `bust32_face`.
- BG-1b estimate from the earlier trial code for those four checks, plus bounds checks, `fixHint`, and the macro catalog: about 120 counted lines.
- BG-1b notes:
  - Bound the number of backgrounds and frames.
  - Validate background hex colours.
  - Do not silently pass `tileSeam` when the seamless bake fails.
  - Give `frameJitter` a `limit` that matches its `value`. The earlier trial compared foot shift and centroid jump, but reported `limit` as the foot limit `0`.
- No schema change. Do not edit `src/art/debug-panels.ts`, `src/core/`, `src/sim/`, `tools/`, or `scripts/`.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

- **EA ruling BG-1a-R2:** balance the split. BG-1a keeps the envelope, readability, and the 11 fixture checks. BG-1b takes the four checks the fixtures do not exercise, `fixHint`, and the macros.
- Default `kind` is `"character"`.
- A v1 recipe is accepted. Roles are passed as `"none"`, and readability uses the v1 fallback.
- **Size:** EA trial tree `a98b5af215f6fe936f800e444e2ad1649ee3f922` is `350` changed lines (`+345 -5`), at the `350` target and within the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/recipe-lint.ts` | new | 193 | `e602257acfaa5658780070a6b276e6d0fe651886` |
| `src/art/readability.ts` | update | 214 | `3e352fd27fdfc53dfc30c563406d1588dcde782c` |
| `src/art/index.ts` | update | 23 | `203c82e27711c4c5218f53e68e6f5c76d1fde731` |
| `tests/art/bg-1a-recipe-lint.test.ts` | new | 116 | `e7f69715d18bcc15b10d8cee6a9b6b42310447d1` |
| `tests/fixtures/bg-1a/naive/boss-monster.json` | new | 1 | `01d14695edc3ee7017ca9ee7eb8f1a14b02e0375` |
| `tests/fixtures/bg-1a/naive/dual-blade-rogue.json` | new | 1 | `f3f3867011d4448cade20b9ea902092b2fd0d614` |
| `tests/fixtures/bg-1a/naive/fire-spell.json` | new | 1 | `bb6a44192ca3bf1de2e279fa42137b86dbae2467` |
| `tests/fixtures/bg-1a/naive/hit-spark.json` | new | 1 | `ddf9a7c5f8a01dfd099962643a411233704803d8` |
| `tests/fixtures/bg-1a/naive/hooded-mage.json` | new | 1 | `5a778508c3c3e2e048c800f5153a5c815d53158a` |
| `tests/fixtures/bg-1a/naive/knight.json` | new | 1 | `e779168f77022d7683e8314c17846a711a566e8a` |
| `tests/fixtures/bg-1a/naive/pine-tree.json` | new | 1 | `207b58a6db7711587bd9407fd806872f50e28cbc` |
| `tests/fixtures/bg-1a/naive/skeleton.json` | new | 1 | `d7397dd3643a044eb7468e484484c45b9178245a` |
| `tests/fixtures/bg-1a/naive/slime.json` | new | 1 | `64da0845a3c4a374cdeb4864ff981eea8f0031a3` |
| `tests/fixtures/bg-1a/naive/stone-bridge.json` | new | 1 | `30e252d91a8b42779b894189a9660382e698e39f` |
| `tests/fixtures/bg-1a/naive/tavern.json` | new | 1 | `82740647d0e7f684065071a8ce65fadb46bfa4d8` |
| `tests/fixtures/bg-1a/naive/treasure-chest.json` | new | 1 | `18413591a8ced1a24fa702844c04404b6b677693` |
| `tests/fixtures/bg-1a/hardened/boss-monster.json` | new | 1 | `76b02500fa0d48bb6b6370b3966cdcd61fa28a08` |
| `tests/fixtures/bg-1a/hardened/dual-blade-rogue.json` | new | 1 | `333827de2e149363a1fe4402577674e98fea3af9` |
| `tests/fixtures/bg-1a/hardened/fire-spell.json` | new | 1 | `8400b6b494da2e75d2225d1516fa449f7bb8522c` |
| `tests/fixtures/bg-1a/hardened/hit-spark.json` | new | 1 | `2740adfac7583fc960e3a121bddce5f93d67e217` |
| `tests/fixtures/bg-1a/hardened/hooded-mage.json` | new | 1 | `ae3785686ebdfee69328d493d707170bb692e029` |
| `tests/fixtures/bg-1a/hardened/knight.json` | new | 1 | `74860f806ea618cf5a5eac8e6f3a8e22a4997ac4` |
| `tests/fixtures/bg-1a/hardened/pine-tree.json` | new | 1 | `db34ef7012b486c64c794db298958e3ab611fae8` |
| `tests/fixtures/bg-1a/hardened/skeleton.json` | new | 1 | `f21702fd82db1a5b2d0b2f6256bbe5a049d4fd40` |
| `tests/fixtures/bg-1a/hardened/slime.json` | new | 1 | `8a8596c927b6c5b94c5e9b2a42a80dcd3f224735` |
| `tests/fixtures/bg-1a/hardened/stone-bridge.json` | new | 1 | `2b67e7018ddda5e8427dfa1b967a3ac2668cbfe8` |
| `tests/fixtures/bg-1a/hardened/tavern.json` | new | 1 | `1572deaf9470f2bb26a1874734bd6ec4b93fafc5` |
| `tests/fixtures/bg-1a/hardened/treasure-chest.json` | new | 1 | `1de18690cd95b24756b75aeb478e722bd8d2bdbe` |
| `tests/FLOOR` | update | 1 | `32bb421c624168cd17d29596a84b7a5f4a6bd8c7` |

**Done means:**
- Measure step-size against the kit docs commit: `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-bg-1a.md)"` <= `350` target, hard cap `400` (EA trial: `350` changed lines, `+345 -5`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1729 pass / 0 fail`, `FLOOR 1729`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/bg-1a-recipe-lint.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts` passes cleanly.
- v1 goldens and base `r`/`n` look goldens unchanged.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- 7/7 permanent pins unchanged.
- Branch `step/bg-1a-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `a98b5af215f6fe936f800e444e2ad1649ee3f922`, on base `097533ef`)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 6ade1d14..203c82e2 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -8,6 +8,7 @@ export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, ty
 export { bakeRecipeInspect, NO_OP, OP_ROLE_NONE, occludedOps, opAt, opSummary, type InspectResult, type OpAttribution, type OpBbox, type OpMeta } from "./recipe-inspect.ts";
 export { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthBox, type ArtHealthCode, type ArtHealthFinding, type ArtHealthMetrics, type ArtHealthOptions, type ArtHealthPixels, type ArtHealthPixel, type ArtHealthReport, type ArtHealthSeverity } from "./art-health.ts";
 export { ART_HEALTH_2_DEFAULTS, lintArtHealth, lintArtHealthII, type ArtHealth2Code, type ArtHealth2Metrics, type ArtHealth2Options, type ArtHealth2Report, type ArtHealthAllOptions, type ArtHealthAllReport, type ArtHealthAnyFinding } from "./art-health-2.ts";
+export { RECIPE_LINT_DEFAULTS, lintRecipe, outlineDoublePixels, type RecipeLintCheck, type RecipeLintId, type RecipeLintKind, type RecipeLintLevel, type RecipeLintOptions, type RecipeLintReport, type RecipeLintResult } from "./recipe-lint.ts";
 export { READABILITY_DEFAULTS, gateReadability1x, type ReadPart, type ReadReason, type ReadabilityMetrics, type ReadabilityOptions, type ReadabilityReport } from "./readability.ts";
 export { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bayer4At, bayerStep, bayerThreshold, textureOffset, type ShadePassOptions, type ShadePixels, type ShadeRect, type ShadeWrap, type StepOffset, type TextureKind, type TextureOptions } from "./shade-modes.ts";
 export { REF_PALETTE_DEFAULTS, deltaE76, downscaleRef, extractRefPalette, guideMask, labToRgb, medianCutLab, rgbToLab, sha256Hex, type Downscaled, type Lab, type PaletteExtract, type RefPixels, type RefRamp, type RefUnderlay } from "./ref-palette.ts";
diff --git a/src/art/readability.ts b/src/art/readability.ts
index 7418b1ef..3e352fd2 100644
--- a/src/art/readability.ts
+++ b/src/art/readability.ts
@@ -14,6 +14,7 @@ export const READABILITY_DEFAULTS = {
 const NO_HEXES: readonly string[] = [], NO_ROLE = "";
 const D = READABILITY_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3;
 const N4: readonly (readonly [number, number])[] = [[0, -1], [-1, 0], [1, 0], [0, 1]];
+const N8: readonly (readonly [number, number])[] = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
 const FACE_ROLES: readonly string[] = ["face", "head", "eyes"], WEAPON_ROLES: readonly string[] = ["weapon", "held"];
 type Box = { x0: number; y0: number; x1: number; y1: number };
 type Regions = { face: Uint8Array; eyes: Uint8Array; weapon: Uint8Array; faceByRole: boolean; weaponByRole: boolean; eyesByRole: boolean };
@@ -128,16 +129,21 @@ function checkFace(px: ArtHealthPixels, attr: OpAttribution | undefined, r: Regi
   flag(out, m.facePixels + m.eyePixels < m.minPixels, "faceTooSmall", listOf(px, r.face));
   flag(out, groups.length === ONE && m.eyePixels >= D.eyeMinPx + ONE && eyeBox !== null && eyeBox.x1 - eyeBox.x0 + ONE >= D.eyeBarMinWidth, "eyesMerged", listOf(px, r.eyes));
   flag(out, groups.length === ZERO || groups.some((g) => g.length < D.eyeMinPx), "eyeTooSmall", groups.filter((g) => g.length < D.eyeMinPx).flat());
-  let sum = ZERO, pairs = ZERO;
+  let sum = ZERO, pairs = ZERO, faceSum = ZERO, facePairs = ZERO;
   for (const e of listOf(px, r.eyes)) {
     for (const [dx, dy] of N4) {
       const nx = e.x + dx, ny = e.y + dy;
       if (!inside(px, nx, ny) || r.face[ny * px.w + nx] !== ONE) continue;
-      sum += Math.abs(lumaAt(px, e.x, e.y) - lumaAt(px, nx, ny));
+      const diff = Math.abs(lumaAt(px, e.x, e.y) - lumaAt(px, nx, ny));
+      sum += diff;
       pairs += ONE;
+      if (r.eyes[ny * px.w + nx] !== ONE) {
+        faceSum += diff;
+        facePairs += ONE;
+      }
     }
   }
-  m.contrast = pairs === ZERO ? ZERO : sum / pairs;
+  m.contrast = facePairs > ZERO ? faceSum / facePairs : pairs === ZERO ? ZERO : sum / pairs;
   flag(out, m.eyePixels > ZERO && m.contrast < D.eyeLumaGap, "eyeContrast", listOf(px, r.eyes));
   return out;
 }
@@ -187,7 +193,7 @@ function speckles(px: ArtHealthPixels, attr: OpAttribution | undefined, r: Regio
     for (let x = ZERO; x < px.w; x++) {
       const i = y * px.w + x, inFace = faceChecked && area !== null && inBox(area, x, y), c = colourAt(px, x, y);
       if (!opaqueAt(px, x, y) || outlineAt(px, attr, x, y) || (!inFace && r.weapon[i] !== ONE)) continue;
-      if (N4.every(([dx, dy]) => !opaqueAt(px, x + dx, y + dy) || colourAt(px, x + dx, y + dy) !== c)) {
+      if (N8.every(([dx, dy]) => !opaqueAt(px, x + dx, y + dy) || colourAt(px, x + dx, y + dy) !== c)) {
         spots.push({ x, y });
       }
     }
diff --git a/src/art/recipe-lint.ts b/src/art/recipe-lint.ts
new file mode 100644
index 00000000..e602257a
--- /dev/null
+++ b/src/art/recipe-lint.ts
@@ -0,0 +1,193 @@
+import { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthPixels } from "./art-health.ts";
+import { bakeRecipeInspect, occludedOps, NO_OP, type OpAttribution } from "./recipe-inspect.ts";
+import { gateReadability1x, type ReadReason } from "./readability.ts";
+import { validateArtRecipe, type RecipeFail } from "./recipe-validate.ts";
+import type { RecipeParamValues } from "./recipe-bake.ts";
+export const RECIPE_LINT_DEFAULTS = {
+  edgeClipMax: 0, islandMax: 0, islandVfxMax: 6, fillMin: 0.35, fillVfxMin: 0.25, fillMax: 0.92,
+  footGapMax: 0, footGapMin: -1, contrastSpanMin: 0.28, maxMarks: 256, sdfBoundsArea: 2304,
+  warnPenalty: 12, failPenalty: 25, scoreMax: 100, tile: 32,
+} as const;
+export type RecipeLintKind = "character" | "creature" | "prop" | "building" | "vfx";
+export type RecipeLintLevel = "pass" | "warn" | "fail" | "info";
+export type RecipeLintId = "edgeClip" | "floatIslands" | "fillRatio" | "footGap" | "vfxGroundShadow" | "occludedOps" | "mirrorWeaponTrap" | "contrastSpan" | "readability1x" | "outlineDoubles" | "sdfBoundsHint";
+export type RecipeLintCheck = { readonly id: RecipeLintId; readonly level: RecipeLintLevel; readonly value: number; readonly limit: number; readonly opIndex?: number; readonly reasons?: readonly ReadReason[]; readonly message: string; readonly suggestion: string; readonly pixels: readonly number[] };
+export type RecipeLintOptions = { readonly kind?: RecipeLintKind; readonly tile?: number; readonly params?: RecipeParamValues; readonly seed?: number };
+export type RecipeLintReport = {
+  readonly kind: "recipe-lint"; readonly formatVersion: 1; readonly ok: boolean; readonly recipeRef: string; readonly score: number;
+  readonly metrics: {
+    readonly bbox: readonly [number, number, number, number] | null; readonly fillRatio: number; readonly footGapPx: number | null; readonly contrastSpan: number;
+    readonly uniqueColors: number; readonly outlineDoubles: number; readonly orphanPixelCount: number; readonly occludedOps: readonly number[];
+    readonly faceReadability1x: { readonly checked: boolean; readonly pass: boolean; readonly reasons: readonly ReadReason[] };
+    readonly weaponReadability1x: { readonly checked: boolean; readonly pass: boolean; readonly reasons: readonly ReadReason[] };
+    readonly interFrameCentroidJitterPx: null; readonly interFrameFootJitterPx: null;
+  };
+  readonly checks: readonly RecipeLintCheck[];
+};
+export type RecipeLintResult = RecipeLintReport | RecipeFail;
+const D = RECIPE_LINT_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3;
+const N4: readonly (readonly [number, number])[] = [[0, -1], [-1, 0], [1, 0], [0, 1]];
+const READ_ROLES: readonly string[] = ["face", "eyes", "weapon", "held"];
+const MIRROR_KINDS: readonly RecipeLintKind[] = ["character", "creature"];
+const DEFAULT_KIND: RecipeLintKind = "character";
+const NO_REASONS: readonly ReadReason[] = [], READ_UNCHECKED = false, READ_PASS = true;
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const byte = (b: Uint8Array, i: number): number => b[i] ?? ZERO;
+const owner = (attr: OpAttribution, x: number, y: number): number => attr.opIndex[y * attr.w + x] ?? NO_OP;
+const opaque = (px: ArtHealthPixels, x: number, y: number): boolean => x >= ZERO && y >= ZERO && x < px.w && y < px.h && byte(px.rgba, (y * px.w + x) * STRIDE + ALPHA) > ZERO;
+const authored = (px: ArtHealthPixels, attr: OpAttribution, x: number, y: number): boolean => opaque(px, x, y) && owner(attr, x, y) >= ZERO;
+const generated = (px: ArtHealthPixels, attr: OpAttribution, x: number, y: number): boolean => opaque(px, x, y) && owner(attr, x, y) === NO_OP;
+const luma = (px: ArtHealthPixels, i: number): number => (ART_HEALTH_DEFAULTS.lumaR * byte(px.rgba, i * STRIDE) + ART_HEALTH_DEFAULTS.lumaG * byte(px.rgba, i * STRIDE + ONE) + ART_HEALTH_DEFAULTS.lumaB * byte(px.rgba, i * STRIDE + 2)) / 255;
+const keyAt = (px: ArtHealthPixels, i: number): string => byte(px.rgba, i * STRIDE) + "," + byte(px.rgba, i * STRIDE + ONE) + "," + byte(px.rgba, i * STRIDE + 2);
+function check(id: RecipeLintId, bad: boolean, level: RecipeLintLevel, value: number, limit: number, message: string, suggestion: string, extra: Partial<RecipeLintCheck> = {}): RecipeLintCheck {
+  const base: RecipeLintCheck = { id, level: bad ? level : "pass", value, limit, message: bad ? message : "ok", suggestion, pixels: [] };
+  if (!bad) return base;
+  return { ...base, ...extra };
+}
+function components(px: ArtHealthPixels, attr: OpAttribution): number[][] {
+  const seen = new Uint8Array(px.w * px.h), out: number[][] = [];
+  for (let s = ZERO; s < seen.length; s++) {
+    if (seen[s] === ONE || !authored(px, attr, s % px.w, Math.floor(s / px.w))) continue;
+    const group: number[] = [], stack = [s];
+    seen[s] = ONE;
+    while (stack.length > ZERO) {
+      const i = stack.pop() ?? ZERO, x = i % px.w, y = Math.floor(i / px.w);
+      group.push(i);
+      for (const [dx, dy] of N4) {
+        const nx = x + dx, ny = y + dy, j = ny * px.w + nx;
+        if (!authored(px, attr, nx, ny) || seen[j] === ONE) continue;
+        seen[j] = ONE;
+        stack.push(j);
+      }
+    }
+    out.push(group);
+  }
+  return out.sort((a, b) => b.length - a.length);
+}
+function nearestOwnerMap(px: ArtHealthPixels, attr: OpAttribution): Int16Array {
+  const n = px.w * px.h, owners = new Int16Array(n), seen = new Uint8Array(n), queue: number[] = [];
+  owners.fill(NO_OP);
+  for (let i = ZERO; i < n; i++) {
+    if (!authored(px, attr, i % px.w, Math.floor(i / px.w))) continue;
+    owners[i] = owner(attr, i % px.w, Math.floor(i / px.w));
+    seen[i] = ONE;
+    queue.push(i);
+  }
+  for (let head = ZERO; head < queue.length; head++) {
+    const i = queue[head] ?? ZERO, x = i % px.w, y = Math.floor(i / px.w);
+    for (const [dx, dy] of N4) {
+      const nx = x + dx, ny = y + dy;
+      if (nx < ZERO || ny < ZERO || nx >= px.w || ny >= px.h) continue;
+      const j = ny * px.w + nx;
+      if (seen[j] === ONE) continue;
+      seen[j] = ONE;
+      owners[j] = owners[i] ?? NO_OP;
+      queue.push(j);
+    }
+  }
+  return owners;
+}
+export function outlineDoublePixels(px: ArtHealthPixels, attr: OpAttribution): number[] {
+  const out: number[] = [];
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (generated(px, attr, x, y) && !N4.some(([dx, dy]) => authored(px, attr, x + dx, y + dy))) {
+        out.push(y * px.w + x);
+      }
+    }
+  }
+  return out;
+}
+export function lintRecipe(doc: unknown, options: RecipeLintOptions = {}): RecipeLintResult {
+  const checked = validateArtRecipe(doc);
+  if (!checked.ok) return checked;
+  const seen = bakeRecipeInspect(doc, options.params, options.seed, options.tile ?? D.tile);
+  if (!seen.ok) return seen;
+  const raw = doc as Obj, px = seen.baked, attr = seen.attribution, w = px.w, h = px.h;
+  const kind = options.kind ?? DEFAULT_KIND, vfx = kind === "vfx", foot = seen.baked.foot;
+  let x0 = w, y0 = h, x1 = -ONE, y1 = -ONE, count = ZERO, edge = ZERO, minL = ONE, maxL = ZERO, edgeOp: number | undefined;
+  const edgePx: number[] = [], colours = new Set<string>();
+  for (let y = ZERO; y < h; y++) {
+    for (let x = ZERO; x < w; x++) {
+      const i = y * w + x;
+      if (!opaque(px, x, y)) continue;
+      colours.add(keyAt(px, i));
+      if (!authored(px, attr, x, y)) continue;
+      count += ONE;
+      x0 = Math.min(x0, x);
+      y0 = Math.min(y0, y);
+      x1 = Math.max(x1, x);
+      y1 = Math.max(y1, y);
+      const l = luma(px, i);
+      minL = Math.min(minL, l);
+      maxL = Math.max(maxL, l);
+      const bottomExempt = !vfx && foot[1] >= h - ONE && y === h - ONE;
+      if (x === ZERO || y === ZERO || x === w - ONE || (y === h - ONE && !bottomExempt)) {
+        edge += ONE;
+        edgePx.push(i);
+        edgeOp = edgeOp ?? owner(attr, x, y);
+      }
+    }
+  }
+  const bbox = count === ZERO ? null : [x0, y0, x1, y1] as const;
+  const fill = count / (bbox === null ? ONE : (x1 - x0 + ONE) * (y1 - y0 + ONE));
+  const footGap = bbox === null ? null : foot[1] - y1;
+  const span = count === ZERO ? ZERO : maxL - minL;
+  const comps = components(px, attr), islands = Math.max(ZERO, comps.length - ONE), islandLimit = vfx ? D.islandVfxMax : D.islandMax;
+  const fillMin = vfx ? D.fillVfxMin : D.fillMin;
+  const shadow = raw["shadow"], hasShadow = shadow === "auto" || (Array.isArray(shadow) && shadow.length > ZERO);
+  const hidden = occludedOps(attr).filter((op) => String(op.op) !== "carve").map((op) => op.index);
+  const ops = Array.isArray(raw["ops"]) ? raw["ops"] : [];
+  const mirrorApplies = MIRROR_KINDS.includes(kind);
+  const mirrored = !mirrorApplies ? [] : ops.flatMap((op, i) => isObj(op) && op["mirrorX"] !== undefined && op["mirrorX"] !== false && (op["role"] === "weapon" || op["role"] === "held") ? [i] : []);
+  const recipeVersion = raw["formatVersion"] === 2 ? 2 : 1;
+  const roles = recipeVersion === 2 ? ops.map((op) => isObj(op) && typeof op["role"] === "string" ? op["role"] : "none") : ops.map(() => "none");
+  const read = recipeVersion !== 2 || roles.some((role) => READ_ROLES.includes(role)) ? gateReadability1x(px, attr, { roles }) : null;
+  const reasons = read === null ? [] : [...read.reasons];
+  const missingBounds = w * h < D.sdfBoundsArea ? [] : ops.flatMap((op, i) => isObj(op) && op["op"] === "shape" && op["bounds"] === undefined ? [i] : []);
+  const doubles = outlineDoublePixels(px, attr);
+  const near = doubles.length === ZERO ? null : nearestOwnerMap(px, attr);
+  const doubleOwner = near === null ? NO_OP : near[doubles[0] ?? ZERO] ?? NO_OP;
+  const island = comps[ONE];
+  const islandPixel = island === undefined ? undefined : Math.min(...island);
+  const islandOp = islandPixel === undefined ? undefined : owner(attr, islandPixel % w, Math.floor(islandPixel / w));
+  let footOp: number | undefined;
+  if (bbox !== null) {
+    for (let x = ZERO; x < w; x++) {
+      if (footOp === undefined && authored(px, attr, x, y1)) {
+        footOp = owner(attr, x, y1);
+      }
+    }
+  }
+  const readMarks = read === null ? [] : read.marks.map((m) => m.y * w + m.x);
+  const readPixel = readMarks[ZERO];
+  const readOp = readPixel === undefined ? undefined : owner(attr, readPixel % w, Math.floor(readPixel / w));
+  const health = lintArtHealthI(px, attr);
+  const checks: RecipeLintCheck[] = [
+    check("edgeClip", edge > D.edgeClipMax, "warn", edge, D.edgeClipMax, edge + " opaque px touch outer 1-px border (outline will clip)", "Inset the silhouette by 1 px.", { pixels: edgePx.slice(ZERO, D.maxMarks), ...(edgeOp === undefined ? {} : { opIndex: edgeOp }) }),
+    check("floatIslands", islands > islandLimit, "warn", islands, islandLimit, islands + " disconnected island(s) detached from main silhouette", "Attach detached parts.", { pixels: comps.slice(ONE).flat().slice(ZERO, D.maxMarks), ...(islandOp === undefined || islandOp < ZERO ? {} : { opIndex: islandOp }) }),
+    check("fillRatio", count > ZERO && (fill < fillMin || fill > D.fillMax), "warn", Number(fill.toFixed(3)), fill < fillMin ? fillMin : D.fillMax, "Silhouette fillRatio outside range", "Carve or thicken the silhouette."),
+    check("footGap", !vfx && footGap !== null && (footGap > D.footGapMax || footGap < D.footGapMin), "warn", footGap ?? ZERO, D.footGapMax, "Sprite bottom misses the foot row", "Align the lowest authored row to foot[1].", footOp === undefined ? {} : { opIndex: footOp }),
+    check("vfxGroundShadow", vfx && hasShadow, "warn", vfx && hasShadow ? ONE : ZERO, ZERO, "Emissive/VFX recipe declares a ground shadow", "Set shadow to []."),
+    check("occludedOps", hidden.length > ZERO, "warn", hidden.length, ZERO, "Ops wrote pixels but own 0 final pixels", "Reorder the hidden op.", hidden[0] === undefined ? {} : { opIndex: hidden[0] }),
+    check("mirrorWeaponTrap", mirrored.length > ZERO, "warn", mirrored.length, ZERO, "mirrorX used on weapon/held op", "Author each hand explicitly.", mirrored[0] === undefined ? {} : { opIndex: mirrored[0] }),
+    check("contrastSpan", count > ZERO && span < D.contrastSpanMin, "warn", Number(span.toFixed(3)), D.contrastSpanMin, "Low value span", "Widen the value span."),
+    check("readability1x", reasons.length > ZERO, "fail", reasons.length, ZERO, "1x readability gate failed: " + reasons.join(", "), "Fix the 1x face or weapon.", { reasons, pixels: readMarks.slice(ZERO, D.maxMarks), ...(readOp === undefined || readOp < ZERO ? {} : { opIndex: readOp }) }),
+    check("outlineDoubles", doubles.length > ZERO, "warn", doubles.length, ZERO, doubles.length + " doubled outline px detected", "Remove the extra outline ring.", { pixels: doubles.slice(ZERO, D.maxMarks), ...(doubleOwner < ZERO ? {} : { opIndex: doubleOwner }) }),
+    check("sdfBoundsHint", missingBounds.length > ZERO, "info", missingBounds.length, ZERO, "Large shape op omits bounds", "Add tight bounds.", missingBounds[0] === undefined ? {} : { opIndex: missingBounds[0] }),
+  ];
+  const tripped = checks.filter((c) => c.level === "warn" || c.level === "fail");
+  const score = Math.max(ZERO, D.scoreMax - tripped.reduce((sum, c) => sum + (c.level === "fail" ? D.failPenalty : D.warnPenalty), ZERO));
+  return {
+    kind: "recipe-lint", formatVersion: 1, ok: tripped.length === ZERO, recipeRef: String(raw["id"]) + "@" + String(raw["version"]), score,
+    metrics: {
+      bbox, fillRatio: Number(fill.toFixed(3)), footGapPx: footGap, contrastSpan: Number(span.toFixed(3)),
+      uniqueColors: colours.size, outlineDoubles: doubles.length, orphanPixelCount: health.metrics.orphanPixelCount, occludedOps: hidden,
+      faceReadability1x: { checked: read?.face.checked ?? READ_UNCHECKED, pass: read?.face.pass ?? READ_PASS, reasons: read?.face.reasons ?? NO_REASONS },
+      weaponReadability1x: { checked: read?.weapon.checked ?? READ_UNCHECKED, pass: read?.weapon.pass ?? READ_PASS, reasons: read?.weapon.reasons ?? NO_REASONS },
+      interFrameCentroidJitterPx: null, interFrameFootJitterPx: null,
+    },
+    checks,
+  };
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 9b5f360c..32bb421c 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1723
+1729
diff --git a/tests/art/bg-1a-recipe-lint.test.ts b/tests/art/bg-1a-recipe-lint.test.ts
new file mode 100644
index 00000000..e7f69715
--- /dev/null
+++ b/tests/art/bg-1a-recipe-lint.test.ts
@@ -0,0 +1,116 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { bakeRecipeInspect, gateReadability1x, lintArtHealthI, lintRecipe, outlineDoublePixels, type RecipeLintKind, type RecipeLintReport, type RecipeLintResult } from "../../src/art/index.ts";
+const KINDS: Readonly<Record<string, RecipeLintKind>> = {
+  knight: "character", "hooded-mage": "character", "dual-blade-rogue": "character", slime: "creature", skeleton: "character",
+  "boss-monster": "creature", tavern: "building", "pine-tree": "prop", "stone-bridge": "building", "treasure-chest": "prop",
+  "fire-spell": "vfx", "hit-spark": "vfx",
+};
+const NAMES = Object.keys(KINDS), DEFAULT_KIND: RecipeLintKind = "character", NO_ROLE = "none", NO_MARKS = 0;
+const kindOf = (name: string): RecipeLintKind => KINDS[name] ?? DEFAULT_KIND;
+const load = (folder: string, name: string): unknown => JSON.parse(readFileSync(new URL("../fixtures/bg-1a/" + folder + "/" + name + ".json", import.meta.url), "utf8"));
+function reportOf(result: RecipeLintResult): RecipeLintReport {
+  assert.equal("checks" in result, true);
+  return result as RecipeLintReport;
+}
+const tripped = (report: RecipeLintReport): string[] => report.checks.filter((c) => c.level === "warn" || c.level === "fail").map((c) => c.id + (c.reasons !== undefined && c.reasons.length > 0 ? "(" + c.reasons.join(",") + ")" : ""));
+const levelOf = (report: RecipeLintReport, id: string): string | undefined => report.checks.find((c) => c.id === id)?.level;
+const rolesOf = (doc: unknown): string[] => (doc as { ops: { role?: string }[] }).ops.map((op) => op.role ?? NO_ROLE);
+const NAIVE: Readonly<Record<string, readonly string[]>> = {
+  knight: ["footGap", "readability1x(eyesMerged,weaponMerged)"], "hooded-mage": ["footGap", "readability1x(eyeTooSmall,eyeContrast,speckle)"],
+  "dual-blade-rogue": ["mirrorWeaponTrap"], slime: ["fillRatio", "footGap", "contrastSpan", "readability1x(faceTooSmall,eyeTooSmall,eyeContrast,speckle)"],
+  skeleton: ["floatIslands", "footGap", "readability1x(eyesMerged)"], "boss-monster": ["edgeClip", "floatIslands", "footGap", "readability1x(eyeTooSmall,speckle)"],
+  tavern: ["edgeClip", "floatIslands", "footGap", "contrastSpan"], "pine-tree": ["floatIslands", "footGap", "contrastSpan"],
+  "stone-bridge": ["edgeClip", "fillRatio", "contrastSpan"], "treasure-chest": ["fillRatio", "footGap", "occludedOps", "contrastSpan"],
+  "fire-spell": ["vfxGroundShadow", "contrastSpan"], "hit-spark": ["edgeClip", "fillRatio", "vfxGroundShadow", "contrastSpan"],
+};
+test("BG-1a envelope, formatVersion 1, score, and info", () => {
+  const knight = reportOf(lintRecipe(load("hardened", "knight"), { kind: "character" }));
+  assert.equal(knight.formatVersion, 1);
+  assert.deepEqual(knight.checks.map((c) => c.id), ["edgeClip", "floatIslands", "fillRatio", "footGap", "vfxGroundShadow", "occludedOps", "mirrorWeaponTrap", "contrastSpan", "readability1x", "outlineDoubles", "sdfBoundsHint"]);
+  assert.equal(knight.metrics.interFrameCentroidJitterPx, null);
+  assert.equal(knight.metrics.interFrameFootJitterPx, null);
+  for (const check of knight.checks) assert.equal("fixHint" in check, false);
+  const naive = reportOf(lintRecipe(load("naive", "knight"), { kind: "character" }));
+  const fails = naive.checks.filter((c) => c.level === "fail").length, warns = naive.checks.filter((c) => c.level === "warn").length;
+  assert.equal(naive.score, Math.max(0, 100 - 25 * fails - 12 * warns));
+  assert.equal(naive.ok, false);
+  const boss = reportOf(lintRecipe(load("hardened", "boss-monster"), { kind: "creature" }));
+  assert.equal(levelOf(boss, "sdfBoundsHint"), "info");
+  assert.equal(boss.ok, true);
+  assert.equal(boss.score, 100);
+});
+test("BG-1a 12 hardened starters are clean and 12 naive fixtures are caught", () => {
+  for (const name of NAMES) {
+    const hard = reportOf(lintRecipe(load("hardened", name), { kind: kindOf(name) }));
+    assert.equal(hard.ok, true, name);
+    assert.deepEqual(tripped(hard), [], name);
+    const naive = reportOf(lintRecipe(load("naive", name), { kind: kindOf(name) }));
+    assert.equal(naive.ok, false, name);
+    assert.deepEqual(tripped(naive), NAIVE[name], name);
+    for (const check of [...hard.checks, ...naive.checks]) assert.ok(check.pixels.length <= 256);
+  }
+});
+test("BG-1a chest skips readability, VFX kind switches rules, and default kind is character", () => {
+  const chest = reportOf(lintRecipe(load("hardened", "treasure-chest"), { kind: "prop" }));
+  assert.equal(levelOf(chest, "readability1x"), "pass");
+  assert.equal(chest.metrics.faceReadability1x.checked, false);
+  const doc = load("hardened", "fire-spell");
+  assert.equal(reportOf(lintRecipe(doc, { kind: "vfx" })).checks.find((c) => c.id === "floatIslands")?.limit, 6);
+  assert.equal(reportOf(lintRecipe(doc, { kind: "character" })).checks.find((c) => c.id === "floatIslands")?.limit, 0);
+  assert.equal(levelOf(reportOf(lintRecipe(doc, { kind: "vfx" })), "footGap"), "pass");
+  assert.equal(levelOf(reportOf(lintRecipe(load("naive", "dual-blade-rogue"))), "mirrorWeaponTrap"), "warn");
+  assert.equal(levelOf(reportOf(lintRecipe(load("naive", "dual-blade-rogue"), { kind: "prop" })), "mirrorWeaponTrap"), "pass");
+});
+test("BG-1a speckle uses 8 neighbours and eyeContrast uses face neighbours or the shipped fallback", () => {
+  const mageDoc = load("naive", "hooded-mage");
+  const mage = bakeRecipeInspect(mageDoc, undefined, 0, 32);
+  assert.equal(mage.ok, true);
+  if (!mage.ok) return;
+  assert.equal(gateReadability1x(mage.baked, mage.attribution, { roles: rolesOf(mageDoc) }).reasons.includes("speckle"), true);
+  const slimeDoc = load("naive", "slime");
+  const slime = bakeRecipeInspect(slimeDoc, undefined, 0, 32);
+  assert.equal(slime.ok, true);
+  if (!slime.ok) return;
+  const slimeGate = gateReadability1x(slime.baked, slime.attribution, { roles: rolesOf(slimeDoc) });
+  assert.equal(slimeGate.reasons.includes("eyeContrast"), true);
+  assert.equal(slimeGate.metrics.eyeContrast, 0);
+  const knightDoc = load("hardened", "knight");
+  const knight = bakeRecipeInspect(knightDoc, undefined, 0, 32);
+  assert.equal(knight.ok, true);
+  if (!knight.ok) return;
+  const knightGate = gateReadability1x(knight.baked, knight.attribution, { roles: rolesOf(knightDoc) });
+  assert.equal(knightGate.reasons.includes("eyeContrast"), false);
+  assert.ok(knightGate.metrics.eyeContrast >= 0.25);
+});
+test("BG-1a outlineDoubles, orphans, op attribution, and passing checks", () => {
+  const doc = load("hardened", "knight");
+  assert.equal(reportOf(lintRecipe(doc, { kind: "character" })).checks.find((c) => c.id === "outlineDoubles")?.value, 0);
+  const rgba = new Uint8Array([10, 10, 10, 255, 20, 20, 20, 255, 20, 20, 20, 255, 0, 0, 0, 0]);
+  assert.equal(outlineDoublePixels({ w: 4, h: 1, rgba }, { w: 4, h: 1, opIndex: Int16Array.from([0, -1, -1, -1]), ops: [] }).length, 1);
+  const pine = load("naive", "pine-tree");
+  const seen = bakeRecipeInspect(pine, undefined, 0, 32);
+  assert.equal(seen.ok, true);
+  if (!seen.ok) return;
+  assert.equal(reportOf(lintRecipe(pine, { kind: "prop" })).metrics.orphanPixelCount, lintArtHealthI(seen.baked, seen.attribution).metrics.orphanPixelCount);
+  const naive = reportOf(lintRecipe(load("naive", "skeleton"), { kind: "character" }));
+  for (const id of ["floatIslands", "footGap", "readability1x"]) assert.equal(typeof naive.checks.find((c) => c.id === id)?.opIndex, "number", id);
+  assert.ok((naive.checks.find((c) => c.id === "readability1x")?.pixels.length ?? NO_MARKS) > 0);
+  for (const check of reportOf(lintRecipe(doc, { kind: "character" })).checks) {
+    if (check.level !== "pass") continue;
+    assert.deepEqual(check.pixels, []);
+    assert.equal(check.opIndex, undefined);
+  }
+});
+test("BG-1a keeps input unchanged, repeats, rejects invalid input, and lints v1", () => {
+  const doc = load("naive", "knight"), before = JSON.stringify(doc);
+  assert.deepEqual(lintRecipe(doc, { kind: "character" }), lintRecipe(doc, { kind: "character" }));
+  assert.equal(JSON.stringify(doc), before);
+  assert.equal("checks" in lintRecipe({ kind: "art-recipe" }), false);
+  const v1 = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as { formatVersion: number };
+  assert.equal(v1.formatVersion, 1);
+  const report = reportOf(lintRecipe(v1));
+  assert.equal(report.formatVersion, 1);
+  assert.equal(report.recipeRef, "moss-crate@1");
+});
diff --git a/tests/fixtures/bg-1a/hardened/boss-monster.json b/tests/fixtures/bg-1a/hardened/boss-monster.json
new file mode 100644
index 00000000..76b02500
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/boss-monster.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"boss-monster-v2","version":1,"name":"Boss Monster Starter","size":{"w":48,"h":48},"foot":[24,46],"sockets":{"ground_pivot":[24,46],"head":[24,14],"eyes":[24,15],"claw_L":[9,30],"claw_R":[39,30]},"materials":{"hide":"roof_slate","belly":"team_red","horn":"wall","eye":"glow","claw":"steel8"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[16,34],"b":[14,43],"r":4},"mat":"$hide","tone":"dark","light":"none","mirrorX":{"axis":"canvas"}},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"smin","k":3,"items":[{"kind":"circle","c":[24,27],"r":12},{"kind":"capsule","a":[14,22],"b":[9,30],"r":4},{"kind":"capsule","a":[34,22],"b":[39,30],"r":4}]},"mat":"$hide","bounds":[4,12,40,30]},{"op":"ellipse","id":"chest","layer":"body","role":"trim","cx":24,"cy":29,"rx":6,"ry":5,"mat":"$belly","shade":{"kind":"sphere"}},{"op":"shape","id":"horn_l","layer":"gear","role":"head","tree":{"kind":"capsule","a":[19,12],"b":[11,4],"r":2.5,"rb":1},"mat":"$horn","tone":"light","light":"none","mirrorX":{"axis":"canvas"}},{"op":"ellipse","id":"face_plate","layer":"body","role":"face","at":"head","rx":7,"ry":5,"mat":"$hide","tone":"dark","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-4,0],[-3,0],[-4,1],[-3,1],[2,0],[3,0],[2,1],[3,1]],"mat":"$eye","tone":"rim"},{"op":"shape","id":"claw_r","layer":"gear","role":"weapon","at":"claw_R","tree":{"kind":"capsule","a":[-2,0],"b":[4,5],"r":2.2,"rb":1.1},"mat":"$claw","tone":"rim","light":"none","bounds":[35,26,12,12]},{"op":"shape","id":"claw_l","layer":"gear","role":"held","at":"claw_L","tree":{"kind":"capsule","a":[2,0],"b":[-4,5],"r":2.2,"rb":1.1},"mat":"$claw","tone":"rim","light":"none","bounds":[1,26,12,12]}],"finish":{"selout":true,"ao":{"radius":2},"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/hardened/dual-blade-rogue.json b/tests/fixtures/bg-1a/hardened/dual-blade-rogue.json
new file mode 100644
index 00000000..333827de
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/dual-blade-rogue.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"dual-blade-rogue-v2","version":1,"name":"Dual-Blade Rogue Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"suit":"pants","scarf":"plume","blade":"steel8","skin":"skin","hair":"hair"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"scarf_tail","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[11,9],[5,19],[3,17]]},"mat":"$scarf","tone":"mid","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,26],"r":1.5},"mat":"$suit","tone":"shadow","light":"none","mirrorX":{"axis":"canvas"}},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[11.5,13],"half":[3.5,4],"r":1},"mat":"$suit","tone":"dark","light":"none"},{"op":"rect","id":"scarf_neck","layer":"gear","role":"trim","at":"chest","x":-4,"y":-3,"w":8,"h":2,"mat":"$scarf","tone":"rim","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"hair","layer":"body","role":"hair","at":{"of":"head","anchor":"topCenter"},"x":-4,"y":-1,"w":9,"h":3,"mat":"$hair","tone":"dark","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"dagger_r","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[-2,0],"b":[3,-6],"r":0.9},"mat":"$blade","tone":"rim","light":"none"},{"op":"shape","id":"dagger_l","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"capsule","a":[2,0],"b":[-3,5],"r":0.9},"mat":"$blade","tone":"rim","light":"none"}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/hardened/fire-spell.json b/tests/fixtures/bg-1a/hardened/fire-spell.json
new file mode 100644
index 00000000..8400b6b4
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/fire-spell.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"fire-spell-v2","version":1,"name":"Fire Spell Starter","size":{"w":24,"h":24},"foot":[12,20],"sockets":{"core":[12,16]},"materials":{"outer":"plume","mid":"gold","core":"glow","hot":"fl_white"},"layers":[{"id":"flame"},{"id":"embers"}],"ops":[{"op":"shape","id":"outer_flame","layer":"flame","role":"body","tree":{"kind":"smin","k":2,"items":[{"kind":"circle","c":[12,15],"r":6},{"kind":"triangle","a":[12,3],"b":[18,16],"c":[6,16]},{"kind":"triangle","a":[16,6],"b":[19,15],"c":[12,15]}]},"mat":"$outer","tone":"shadow","light":"none","bounds":[4,2,17,20]},{"op":"shape","id":"mid_flame","layer":"flame","role":"trim","tree":{"kind":"smin","k":1.5,"items":[{"kind":"circle","c":[12,16],"r":4.2},{"kind":"triangle","a":[12,7],"b":[16,16],"c":[8,16]}]},"mat":"$mid","tone":"light","light":"none","bounds":[6,6,12,16]},{"op":"ellipse","id":"hot_core","layer":"flame","role":"trim","at":"core","rx":2.5,"ry":3,"mat":"$core","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"flame","role":"trim","at":"core","points":[[0,0],[0,-1],[-1,0]],"mat":"$hot","tone":"rim"},{"op":"put","layer":"embers","role":"trim","points":[[6,5],[7,5],[18,4],[19,8]],"mat":"$core","tone":"rim"}],"shadow":[]}
diff --git a/tests/fixtures/bg-1a/hardened/hit-spark.json b/tests/fixtures/bg-1a/hardened/hit-spark.json
new file mode 100644
index 00000000..2740adfa
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/hit-spark.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"hit-spark-v2","version":1,"name":"Hit Spark Starter","size":{"w":24,"h":24},"foot":[12,12],"sockets":{"impact":[12,12]},"materials":{"rim":"plume","mid":"gold","core":"glow","hot":"fl_white"},"layers":[{"id":"burst"},{"id":"sparks"}],"ops":[{"op":"shape","id":"spikes","layer":"burst","role":"body","tree":{"kind":"union","items":[{"kind":"triangle","a":[12,2],"b":[15,12],"c":[9,12]},{"kind":"triangle","a":[12,21],"b":[15,12],"c":[9,12]},{"kind":"triangle","a":[2,12],"b":[12,9],"c":[12,15]},{"kind":"triangle","a":[21,12],"b":[12,9],"c":[12,15]},{"kind":"circle","c":[12,12],"r":4.5}]},"mat":"$rim","tone":"shadow","light":"none","bounds":[1,1,22,22]},{"op":"shape","id":"inner_star","layer":"burst","role":"trim","tree":{"kind":"union","items":[{"kind":"triangle","a":[12,5],"b":[14,12],"c":[10,12]},{"kind":"triangle","a":[12,18],"b":[14,12],"c":[10,12]},{"kind":"triangle","a":[5,12],"b":[12,10],"c":[12,14]},{"kind":"triangle","a":[18,12],"b":[12,10],"c":[12,14]}]},"mat":"$mid","tone":"light","light":"none","bounds":[4,4,16,16]},{"op":"ellipse","id":"core","layer":"burst","role":"trim","at":"impact","rx":2.5,"ry":2.5,"mat":"$core","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"burst","role":"trim","at":"impact","points":[[0,0],[-1,0],[1,0],[0,-1],[0,1]],"mat":"$hot","tone":"rim"},{"op":"put","layer":"sparks","role":"trim","points":[[5,5],[18,5],[5,18],[18,18]],"mat":"$core","tone":"rim"}],"shadow":[]}
diff --git a/tests/fixtures/bg-1a/hardened/hooded-mage.json b/tests/fixtures/bg-1a/hardened/hooded-mage.json
new file mode 100644
index 00000000..ae378568
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/hooded-mage.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"hooded-mage-v2","version":1,"name":"Hooded Mage Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"robe":"team_blue","hood_dark":"iron","trim":"gold","staff":"straw","orb":"glow"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"robe","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[17,27],[7,27]]},"mat":"$robe","tone":"shadow","light":"none"},{"op":"rect","id":"sash","layer":"detail","role":"trim","at":"belt","x":-4,"y":0,"w":9,"h":2,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"shape","id":"hood_outer","layer":"body","role":"head","tree":{"kind":"poly","points":[[12,2],[18,8],[16,11],[8,11],[6,8]]},"mat":"$robe","tone":"mid","light":"none"},{"op":"rect","id":"hood_shadow","layer":"body","role":"face","at":{"of":"face","anchor":"center"},"x":-3,"y":-1,"w":7,"h":4,"mat":"$hood_dark","tone":"dark","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$orb","tone":"rim"},{"op":"shape","id":"staff","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[1,13],"b":[1,-7],"r":1},"mat":"$staff","tone":"light","light":"none"},{"op":"ellipse","id":"orb","layer":"detail","role":"held","at":{"of":"staff","anchor":"topCenter","dy":-1},"rx":2,"ry":2,"mat":"$orb","tone":"rim","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/hardened/knight.json b/tests/fixtures/bg-1a/hardened/knight.json
new file mode 100644
index 00000000..74860f80
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/knight.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/hardened/pine-tree.json b/tests/fixtures/bg-1a/hardened/pine-tree.json
new file mode 100644
index 00000000..db34ef70
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/pine-tree.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"pine-tree-v2","version":1,"name":"Pine Tree Starter","size":{"w":32,"h":40},"foot":[16,38],"sockets":{"ground_pivot":[16,38],"trunkTop":[16,27]},"materials":{"leaf":"leaf","bark":"bark"},"layers":[{"id":"trunk"},{"id":"canopy"}],"ops":[{"op":"shape","id":"trunk","layer":"trunk","role":"body","tree":{"kind":"smin","k":1.5,"items":[{"kind":"capsule","a":[16,24],"b":[16,37],"r":2.6,"rb":3.6},{"kind":"capsule","a":[15,36],"b":[11,38],"r":1.4},{"kind":"capsule","a":[17,36],"b":[21,38],"r":1.4}]},"mat":"$bark","shade":{"kind":"sphere","texture":"bark"},"light":"none","bounds":[8,22,16,17]},{"op":"shape","id":"tier_low","layer":"canopy","role":"roof","tree":{"kind":"triangle","a":[16,15],"b":[28,30],"c":[4,30]},"mat":"$leaf","shade":{"kind":"flat","step":2,"texture":"leafCluster"},"light":"none","bounds":[3,14,26,17]},{"op":"shape","id":"tier_mid","layer":"canopy","role":"roof","tree":{"kind":"triangle","a":[16,9],"b":[25,23],"c":[7,23]},"mat":"$leaf","shade":{"kind":"flat","step":4,"texture":"leafCluster"},"light":"none","bounds":[6,8,20,16]},{"op":"shape","id":"tier_top","layer":"canopy","role":"roof","tree":{"kind":"triangle","a":[16,3],"b":[22,15],"c":[10,15]},"mat":"$leaf","shade":{"kind":"flat","step":6,"texture":"leafCluster"},"light":"none","bounds":[9,2,14,14]}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/hardened/skeleton.json b/tests/fixtures/bg-1a/hardened/skeleton.json
new file mode 100644
index 00000000..f21702fd
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/skeleton.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"skeleton-v2","version":1,"name":"Skeleton Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"bone":"wall","shade_bone":"stone","socket":"iron","blade":"steel8"},"layers":[{"id":"bones"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"leg_l","layer":"bones","role":"legs","tree":{"kind":"capsule","a":[9.5,17],"b":[9.5,26],"r":1.2},"mat":"$bone","tone":"mid","light":"none","mirrorX":{"axis":"canvas"}},{"op":"shape","id":"pelvis","layer":"bones","role":"body","tree":{"kind":"roundBox","c":[11.5,17],"half":[3.5,1.5],"r":0.5},"mat":"$shade_bone","tone":"mid","light":"none"},{"op":"shape","id":"rib_block","layer":"bones","role":"body","tree":{"kind":"roundBox","c":[11.5,12.5],"half":[4,3.5],"r":1},"mat":"$bone","tone":"light","light":"none"},{"op":"carve","layer":"detail","at":{"of":"rib_block","anchor":"center"},"mask":{"kind":"rect","x":-3,"y":-1,"w":2,"h":1},"target":"bones"},{"op":"carve","layer":"detail","at":{"of":"rib_block","anchor":"center"},"mask":{"kind":"rect","x":1,"y":-1,"w":2,"h":1},"target":"bones"},{"op":"carve","layer":"detail","at":{"of":"rib_block","anchor":"center"},"mask":{"kind":"rect","x":-3,"y":1,"w":2,"h":1},"target":"bones"},{"op":"carve","layer":"detail","at":{"of":"rib_block","anchor":"center"},"mask":{"kind":"rect","x":1,"y":1,"w":2,"h":1},"target":"bones"},{"op":"shape","id":"arm_l","layer":"bones","role":"body","tree":{"kind":"capsule","a":[7,10],"b":[6,15],"r":1},"mat":"$bone","tone":"mid","light":"none","mirrorX":{"axis":"canvas"}},{"op":"ellipse","id":"skull","layer":"bones","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$bone","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$socket","tone":"dark"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[-1,0],"b":[3,-7],"r":1},"mat":"$blade","tone":"dark","light":"none"}],"finish":{"selout":true,"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/hardened/slime.json b/tests/fixtures/bg-1a/hardened/slime.json
new file mode 100644
index 00000000..8a8596c9
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/slime.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"slime-v2","version":1,"name":"Slime Starter","size":{"w":24,"h":24},"foot":[12,22],"sockets":{"ground_pivot":[12,22],"core":[12,15],"eyes":[12,14]},"materials":{"gel":"water","core":"leaf","gloss":"fl_white","pupil":"iron"},"layers":[{"id":"body"},{"id":"detail"}],"ops":[{"op":"shape","id":"blob","layer":"body","role":"body","tree":{"kind":"smin","k":2.5,"items":[{"kind":"circle","c":[12,14],"r":7},{"kind":"roundBox","c":[12,18.5],"half":[8,2.5],"r":1.5},{"kind":"circle","c":[11,9],"r":4}]},"mat":"$gel"},{"op":"ellipse","id":"inner_core","layer":"body","role":"face","at":"core","rx":4,"ry":3,"mat":"$core","tone":"light","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$pupil","tone":"dark"},{"op":"put","layer":"detail","role":"trim","at":"core","points":[[-4,-5],[-3,-6],[-2,-6]],"mat":"$gloss","tone":"rim"}],"finish":{"selout":true,"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/hardened/stone-bridge.json b/tests/fixtures/bg-1a/hardened/stone-bridge.json
new file mode 100644
index 00000000..2b67e701
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/stone-bridge.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"stone-bridge-v2","version":1,"name":"Stone Bridge Starter","size":{"w":48,"h":32},"foot":[24,30],"sockets":{"ground_pivot":[24,30],"archCenter":[24,29]},"materials":{"stone":"stone","deck":"wall","trim":"steel8"},"layers":[{"id":"masonry"},{"id":"deck"},{"id":"cutout"}],"ops":[{"op":"rect","id":"base_wall","layer":"masonry","role":"wall","x":3,"y":12,"w":42,"h":19,"mat":"$stone","shade":{"kind":"flat","step":2,"texture":"brick"}},{"op":"carve","layer":"cutout","at":"archCenter","mask":{"kind":"ellipse","cx":0,"cy":1,"rx":11,"ry":10},"target":"masonry"},{"op":"rect","id":"deck","layer":"deck","role":"roof","x":2,"y":10,"w":44,"h":4,"mat":"$deck","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"parapet","layer":"deck","role":"trim","x":3,"y":7,"w":42,"h":3,"mat":"$stone","shade":{"kind":"flat","step":4,"texture":"brick"}},{"op":"rect","id":"post_l","layer":"deck","role":"trim","x":3,"y":5,"w":4,"h":5,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"post_r","layer":"deck","role":"trim","x":41,"y":5,"w":4,"h":5,"mat":"$trim","tone":"mid","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/hardened/tavern.json b/tests/fixtures/bg-1a/hardened/tavern.json
new file mode 100644
index 00000000..1572deaf
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/tavern.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"tavern-v2","version":1,"name":"Tavern Starter","size":{"w":48,"h":48},"foot":[24,46],"sockets":{"ground_pivot":[24,46],"door":[24,46],"signMount":[39,30]},"materials":{"roof":"roof_red","wall":"wall","timber":"timber","door":"door","win":"glow","stone":"stone"},"layers":[{"id":"structure"},{"id":"roof"},{"id":"detail"}],"ops":[{"op":"rect","id":"plinth","layer":"structure","role":"wall","x":7,"y":42,"w":34,"h":5,"mat":"$stone","shade":{"kind":"flat","step":2,"texture":"brick"}},{"op":"rect","id":"walls","layer":"structure","role":"wall","x":8,"y":21,"w":32,"h":22,"mat":"$wall","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"beam_l","layer":"detail","role":"trim","x":8,"y":21,"w":2,"h":22,"mat":"$timber","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"beam_r","layer":"detail","role":"trim","x":38,"y":21,"w":2,"h":22,"mat":"$timber","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"beam_mid","layer":"detail","role":"trim","x":8,"y":31,"w":32,"h":2,"mat":"$timber","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"door_op","layer":"detail","role":"trim","at":"door","x":-4,"y":-11,"w":8,"h":11,"mat":"$door","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"win_l","layer":"detail","role":"trim","x":12,"y":24,"w":6,"h":5,"mat":"$win","tone":"rim","shade":{"kind":"flat"}},{"op":"rect","id":"win_r","layer":"detail","role":"trim","x":30,"y":24,"w":6,"h":5,"mat":"$win","tone":"rim","shade":{"kind":"flat"}},{"op":"rect","id":"sign_arm","layer":"detail","role":"trim","at":"signMount","x":0,"y":0,"w":5,"h":1,"mat":"$timber","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"sign_board","layer":"detail","role":"trim","at":{"of":"sign_arm","anchor":"bottomRight"},"x":-3,"y":0,"w":4,"h":5,"mat":"$roof","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"chimney","layer":"roof","role":"wall","x":32,"y":5,"w":5,"h":14,"mat":"$stone","shade":{"kind":"flat","step":3,"texture":"brick"}},{"op":"shape","id":"roof","layer":"roof","role":"roof","tree":{"kind":"roofGable","x":8,"y":4,"w":32,"h":18,"overhang":3},"mat":"$roof","shade":{"kind":"sphere","texture":"shingle"},"light":"none","bounds":[4,3,40,20]}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/hardened/treasure-chest.json b/tests/fixtures/bg-1a/hardened/treasure-chest.json
new file mode 100644
index 00000000..1de18690
--- /dev/null
+++ b/tests/fixtures/bg-1a/hardened/treasure-chest.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"treasure-chest-v2","version":1,"name":"Treasure Chest Starter","size":{"w":24,"h":24},"foot":[12,22],"sockets":{"ground_pivot":[12,22],"clasp":[12,14]},"materials":{"wood":"crate","band":"iron","lock":"gold"},"layers":[{"id":"wood"},{"id":"metal"}],"ops":[{"op":"rect","id":"front","layer":"wood","role":"body","x":4,"y":13,"w":16,"h":10,"mat":"$wood","tone":"shadow","shade":{"kind":"flat"}},{"op":"ellipse","id":"lid","layer":"wood","role":"roof","cx":11.5,"cy":11,"rx":8.5,"ry":4.5,"mat":"$wood","shade":{"kind":"sphere"}},{"op":"rect","id":"seam","layer":"metal","role":"trim","x":4,"y":13,"w":16,"h":1,"mat":"$band","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"band_l","layer":"metal","role":"trim","x":6,"y":8,"w":2,"h":15,"mat":"$band","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"band_r","layer":"metal","role":"trim","x":16,"y":8,"w":2,"h":15,"mat":"$band","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"clasp_op","layer":"metal","role":"trim","at":"clasp","x":-2,"y":-1,"w":4,"h":4,"mat":"$lock","tone":"rim","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/boss-monster.json b/tests/fixtures/bg-1a/naive/boss-monster.json
new file mode 100644
index 00000000..01d14695
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/boss-monster.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"boss-naive","version":1,"name":"Boss Naive","size":{"w":48,"h":48},"foot":[24,46],"materials":{"hide":"roof_slate","horn":"wall","eye":"glow"},"ops":[{"op":"shape","id":"body","role":"body","tree":{"kind":"circle","c":[24,28],"r":14},"mat":"$hide","tone":"shadow","light":"none"},{"op":"shape","id":"horn_l","role":"head","tree":{"kind":"capsule","a":[14,14],"b":[0,0],"r":2.5},"mat":"$horn","tone":"light","light":"none","mirrorX":true},{"op":"rect","id":"face","role":"face","x":21,"y":18,"w":6,"h":4,"mat":"$hide","tone":"dark","shade":{"kind":"flat"}},{"op":"put","role":"eyes","points":[[22,19],[25,19]],"mat":"$eye","tone":"rim"},{"op":"ellipse","id":"orb_float","role":"trim","cx":6,"cy":36,"rx":2,"ry":2,"mat":"$eye","tone":"rim","shade":{"kind":"flat"}}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/dual-blade-rogue.json b/tests/fixtures/bg-1a/naive/dual-blade-rogue.json
new file mode 100644
index 00000000..f3f38670
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/dual-blade-rogue.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"rogue-naive","version":1,"name":"Rogue Naive","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"suit":"pants","scarf":"shirt_red","blade":"steel8","skin":"skin"},"ops":[{"op":"shape","id":"legs","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,26],"r":1.4},"mat":"$suit","tone":"dark","light":"none","mirrorX":true},{"op":"shape","id":"torso","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[3.5,4],"r":1},"mat":"$suit","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":3.5,"ry":3,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"put","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"dagger_mirrored","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,0],"b":[3,-6],"r":0.9},"mat":"$blade","tone":"rim","light":"none","mirrorX":true}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/fire-spell.json b/tests/fixtures/bg-1a/naive/fire-spell.json
new file mode 100644
index 00000000..bb6a4419
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/fire-spell.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"fire-naive","version":1,"name":"Fire Naive","size":{"w":24,"h":24},"foot":[12,20],"materials":{"flame":"plume"},"ops":[{"op":"shape","id":"tongue","role":"body","tree":{"kind":"triangle","a":[12,0],"b":[20,20],"c":[4,20]},"mat":"$flame","tone":"mid","light":"none"}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/hit-spark.json b/tests/fixtures/bg-1a/naive/hit-spark.json
new file mode 100644
index 00000000..ddf9a7c5
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/hit-spark.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"spark-naive","version":1,"name":"Spark Naive","size":{"w":24,"h":24},"foot":[12,12],"materials":{"core":"glow"},"ops":[{"op":"shape","id":"cross","role":"body","tree":{"kind":"union","items":[{"kind":"capsule","a":[12,0],"b":[12,23],"r":0.6},{"kind":"capsule","a":[0,12],"b":[23,12],"r":0.6}]},"mat":"$core","tone":"mid","light":"none"}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/hooded-mage.json b/tests/fixtures/bg-1a/naive/hooded-mage.json
new file mode 100644
index 00000000..5a778508
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/hooded-mage.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"mage-naive","version":1,"name":"Mage Naive","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"robe":"roof_slate","staff":"bark","orb":"glow","skin":"skin"},"ops":[{"op":"shape","id":"robe","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,26],[6,26]]},"mat":"$robe","tone":"dark","light":"none"},{"op":"ellipse","id":"hood","role":"face","at":{"of":"face","anchor":"center"},"rx":3.5,"ry":3,"mat":"$skin","tone":"rim","shade":{"kind":"flat"}},{"op":"put","role":"eyes","at":"eyes","points":[[-2,0],[1,0]],"mat":"$orb","tone":"rim"},{"op":"shape","id":"staff","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[1,10],"b":[1,-9],"r":0.9},"mat":"$staff","tone":"dark","light":"none"}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/knight.json b/tests/fixtures/bg-1a/naive/knight.json
new file mode 100644
index 00000000..e779168f
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/knight.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"knight-naive","version":1,"name":"Knight Naive","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cloak":"iron","blade":"steel","skin":"skin","plume":"plume"},"ops":[{"op":"shape","id":"legs","role":"legs","tree":{"kind":"capsule","a":[10,18],"b":[10,23],"r":1.5},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"mid","light":"none"},{"op":"rect","id":"visor","role":"face","at":{"of":"face","anchor":"center"},"x":-2,"y":-1,"w":4,"h":2,"mat":"$skin","tone":"mid","shade":{"kind":"flat"}},{"op":"put","role":"eyes","at":"eyes","points":[[-2,0],[-1,0],[0,0],[1,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"sword","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[-2,0],"b":[-1,-8],"r":1.1},"mat":"$blade","tone":"mid","light":"none"}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/pine-tree.json b/tests/fixtures/bg-1a/naive/pine-tree.json
new file mode 100644
index 00000000..207b58a6
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/pine-tree.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"pine-naive","version":1,"name":"Pine Naive","size":{"w":32,"h":40},"foot":[16,38],"materials":{"leaf":"leaf","bark":"bark"},"ops":[{"op":"rect","id":"trunk","role":"body","x":14,"y":28,"w":4,"h":7,"mat":"$bark","tone":"mid","shade":{"kind":"flat"}},{"op":"shape","id":"tier_1","role":"roof","tree":{"kind":"triangle","a":[16,0],"b":[26,24],"c":[6,24]},"mat":"$leaf","tone":"mid","light":"none"}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/skeleton.json b/tests/fixtures/bg-1a/naive/skeleton.json
new file mode 100644
index 00000000..d7397dd3
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/skeleton.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"skeleton-naive","version":1,"name":"Skeleton Naive","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"bone":"wall","dark":"iron"},"ops":[{"op":"rect","id":"legs","role":"legs","x":9,"y":18,"w":6,"h":8,"mat":"$bone","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"ribs","role":"body","x":8,"y":10,"w":8,"h":7,"mat":"$bone","tone":"light","shade":{"kind":"flat"}},{"op":"ellipse","id":"skull","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$bone","tone":"rim","shade":{"kind":"flat"}},{"op":"put","role":"eyes","at":"eyes","points":[[-2,0],[-1,0],[0,0],[1,0],[2,0]],"mat":"$dark","tone":"dark"}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/slime.json b/tests/fixtures/bg-1a/naive/slime.json
new file mode 100644
index 00000000..64da0845
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/slime.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"slime-naive","version":1,"name":"Slime Naive","size":{"w":24,"h":24},"foot":[12,22],"materials":{"gel":"water"},"ops":[{"op":"rect","id":"blob","role":"body","x":5,"y":6,"w":14,"h":12,"mat":"$gel","tone":"mid","shade":{"kind":"flat"}},{"op":"put","role":"eyes","points":[[9,12],[14,12]],"mat":"$gel","tone":"shadow"}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/stone-bridge.json b/tests/fixtures/bg-1a/naive/stone-bridge.json
new file mode 100644
index 00000000..30e252d9
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/stone-bridge.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"bridge-naive","version":1,"name":"Bridge Naive","size":{"w":48,"h":32},"foot":[24,30],"materials":{"stone":"stone"},"ops":[{"op":"rect","id":"block","role":"wall","x":0,"y":10,"w":48,"h":21,"mat":"$stone","tone":"mid","shade":{"kind":"flat"}}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/tavern.json b/tests/fixtures/bg-1a/naive/tavern.json
new file mode 100644
index 00000000..82740647
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/tavern.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"tavern-naive","version":1,"name":"Tavern Naive","size":{"w":48,"h":48},"foot":[24,46],"materials":{"roof":"roof_wood","wall":"timber","win":"glow"},"ops":[{"op":"rect","id":"walls","role":"wall","x":8,"y":20,"w":32,"h":24,"mat":"$wall","tone":"dark","shade":{"kind":"flat"}},{"op":"shape","id":"roof","role":"roof","tree":{"kind":"roofGable","x":4,"y":0,"w":40,"h":21,"overhang":4},"mat":"$roof","tone":"dark","light":"none"},{"op":"rect","id":"sign_float","role":"trim","x":42,"y":28,"w":4,"h":4,"mat":"$roof","tone":"shadow","shade":{"kind":"flat"}}],"shadow":"auto"}
diff --git a/tests/fixtures/bg-1a/naive/treasure-chest.json b/tests/fixtures/bg-1a/naive/treasure-chest.json
new file mode 100644
index 00000000..18413591
--- /dev/null
+++ b/tests/fixtures/bg-1a/naive/treasure-chest.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"chest-naive","version":1,"name":"Chest Naive","size":{"w":24,"h":24},"foot":[12,22],"materials":{"wood":"crate","band":"iron","lock":"gold"},"ops":[{"op":"rect","id":"band_hidden","role":"trim","x":6,"y":8,"w":2,"h":10,"mat":"$band","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"body","role":"body","x":4,"y":8,"w":16,"h":11,"mat":"$wood","tone":"mid","shade":{"kind":"flat"}}],"shadow":"auto"}
```
