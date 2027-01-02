# Step W-1b — Art-recipe v2 clips (Part 2: action clips, AssetMeta clip runtime/warnings, atlas LRU & W1-R1 loader wiring)

- **Step:** Phase 1c.4, Step W-1 Part 2 (`w-1b`, r1, ChatA only) — Non-UI. Completes Step W-1 (DSK CN-043, EA rulings PPL-R8, W1-R1, W1-R2, W1-R2a, W1-R3–W1-R6, proposed W1-R7–W1-R9): action clips atlas bake & pixel check, exported `AssetMeta` `Clip.hitStop`/`Clip.offsets` runtime wiring & §13 warnings (`clipHitStopInvalid`, `clipOffsetsInvalid`), bounded atlas LRU cache (`RECIPE_ATLAS_CACHE_MAX = 32`), and W1-R1 256 KiB pre-read/pre-parse loader wiring across Maker storage, `parseProject`, Sketchbook, and Export. Part 2 r1 ships at 384 counted (385 − 1 fixture line, G7; +368 −17), within the 400 hard cap.
- **Branch:** `step/w-1b-r1-chatA` (never push to `main`).
- **Base:** `origin/main` `99b3ccd5de75beecd9f7b4624be6ade609df0bae` (or the docs-only commit that added `docs/maker/steps/step-w-1b.md`; resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-w-1b.md`).
- **Environment:** `export TMPDIR=/tmp`
- **Hand-back:** commit `handback/step-w-1b/r1/HANDBACK.md` (plus `changed-files.txt` and `stat.txt`) on `step/w-1b-r1-chatA`.

## Specs & EA rulings

- `docs/maker/phase-1c4-slice-plan.md` line 60 (W-1, Part 2 `w-1b`); `docs/maker/phase-1c4-checklist.md` line 39; `docs/maker/phase-1c4-combat-first-order.md` line 31.
- `handoff/change-notices/CN-043-recipe-frame-clips.md` and `docs/maker/data/project-format.md` r52 (§6.2 `clips[].hitStop` & `clips[].offsets`, §6.10.1, §13).
- **W1-R1:** The 256 KiB cap (`RECIPE_MAX_CLIP_BYTES = 262144`) applies only when a v2 recipe has `clips`; otherwise 64 KiB (`RECIPE_MAX_FILE_BYTES = 65536`). The 256 KiB hard check runs before reading or parsing JSON; the post-parse 64 KiB / 256 KiB check measures compact `JSON.stringify(doc)` UTF-8 bytes per CN-043 §3.1 step 4.
- **W1-R2 / W1-R2a:** Exported `AssetMeta.clips[]` optional `hitStop` and `offsets` are derived with no separate CN. Exported offset = `authored offset + (asset anchor - frame foot)`, matching `src/runtime/render/draw-list.ts:75`.
- **W1-R3:** Clip names are iterated in sorted lexicographical order (`Object.keys(clipsRaw).sort()`) so atlas layout, `frames[]`, and `clips[]` indices are deterministic regardless of JSON key order.
- **W1-R4:** Each `RecipeClipFrame` inherits root recipe fields (without `clips`) and resolves foot via CN-043 line 90: `C = clip.foot ?? doc.foot ?? [Math.floor(w / 2), h - 1]`, `F = frame.foot ?? C`.
- **W1-R5:** W-1 split into Part 1 (`w-1a`, merged PR #257 `44da265a`) and Part 2 (`w-1b`, this kit).
- **W1-R6:** Under Law 10, reading and baking a stored recipe never mutates stored text or parsed data, preserving formatting, unknown keys, and invalid stored values byte-for-byte.

## Proposed EA rulings

- **W1-R7 (proposed):** `tools/maker/store.ts` `readTree` checks `recipes/*.json` Blob metadata `.size` before reading bytes and re-checks actual byte length after reading (catching post-stat growth); files over `RECIPE_MAX_CLIP_BYTES` (256 KiB) are never read or passed to `JSON.parse`, instead returning `RECIPE_OVER_BUDGET_SENTINEL` which `parseProject` maps to `RECIPE_OVER_BUDGET_FAIL` so `readProjectRecipes` emits H4 (hard) when used in a selected stage's closure and a warning when unused, while `movePrefix` renames `recipes/` files directly so oversized stored files stay untouched on disk (Law 10). `readRecipeStream` stops after `RECIPE_MAX_CLIP_BYTES + 1` bytes and cancels the reader.
- **W1-R8 (proposed):** `createRecipeAtlasCache` in `src/art/recipe-cache.ts` enforces both `RECIPE_ATLAS_CACHE_MAX = 32` entries and `RECIPE_ATLAS_CACHE_MAX_BYTES = 32 * 1024 * 1024` (32 MiB, matching `BAKE_BUDGET` in CN-043 §3) via LRU eviction, cloning cached `BakedAtlas` buffers and metadata on return so callers cannot mutate cached entries.
- **W1-R9 (proposed):** In `src/runtime/scene/world-scene.ts`, tileset assets are identified by `asset.tileProps !== undefined || world.layers.some((l) => l.tileset === id)`; on tileset clips, `hitStop` and `offsets` are kept and ignored silently, whereas on sprite clips invalid `hitStop` or `offsets` (including `null`, wrong length, or non-safe-integer entries) emit `clipHitStopInvalid` (`clip "<name>" bad hitStop`) / `clipOffsetsInvalid` (`clip "<name>" bad offsets`) once per clip without mutating the stored `Clip` (Law 10).

## Done means

- Action clips fixture `tests/fixtures/w-1b/synthetic-action-clips.json` (sha256 `4df0a54c05705dfd514b826e5d54507d7b02be0523d0d97c8c5a680992774172`) bakes `idle` (24×28), `slash` (36×28, `loop: false`, `hitStop: "step"`, per-frame `ms`, `offset`, `foot`, 3 steps deduplicated to 2 unique frames `[1, 2, 1]`), and `walk_down` (36×28) into one deterministic 168×28 atlas with 0 pixel diff against separately baked frames; Law 10 read/bake/save keeps stored text byte-identical.
- `Clip` in `src/runtime/render/types.ts` carries optional `hitStop` and `offsets`; `clipHitStop`, `clipOffsets`, and `clipStepOffset` in `src/art/recipe-clips.ts` (with pure boolean validators `badClipHitStop` and `badClipOffsets` in `src/runtime/render/frames.ts`) resolve defaults (`DEFAULT_CLIP_HIT_STOP = "freeze"`, `CLIP_OFFSET_DEFAULT = [0, 0]`), reject shorter/longer/bad `offsets` whole without padding or trimming, and negate x only on mirrored fallback (`flipX = true`).
- `tools/play-stage/art.ts` `clipsOf` preserves `hitStop` and `offsets` only when present (including `null`), keeping clips without both keys byte-identical to r51.
- `src/runtime/scene/world-scene.ts` emits `clipHitStopInvalid` (`clip "<name>" bad hitStop`) and `clipOffsetsInvalid` (`clip "<name>" bad offsets`) once per sprite clip, ignores them silently on tileset clips, and leaves stored clip values unchanged (Law 10).
- `createRecipeAtlasCache` in `src/art/recipe-cache.ts` enforces `RECIPE_ATLAS_CACHE_MAX = 32` LRU and `RECIPE_ATLAS_CACHE_MAX_BYTES = 32 MiB` byte cap with buffer isolation.
- W1-R1 256 KiB pre-read and pre-parse checks wired across `tools/maker/store.ts` (`readTree`, `readRecipeBlob`, `readRecipeStream`, `movePrefix`), `tools/maker/project-files.ts` (`parseProject`), `src/project/read/project-recipes.ts` (`readProjectRecipes` H4 when used, warning when unused), Sketchbook (`listProjectRecipes`), and `tools/export/bake-recipes.ts` (`bakeRecipesForExport`).
- Full A2-1k gate passes (demo-map bakes byte-identical, b2s 37 ok with check 11 at 0 resizes, f4b1 14 ok, 62 recipe rows and 100 golden rows unchanged); `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0; `npm run green` passes with `tests/FLOOR = 1847`; decoded-pixel comparison, DOM bounding boxes, and screenshots at 390×844 and 360×800 verified.

## Out of scope

- Play-stage clip playback on the shared clock (W-2), packed-atlas play-stage loading (W-2), per-frame timing / hit-stop playback and AN-R1 impact markers (W-2b), and any UI changes.

## Architectural & style rules

- Rule 8: one statement per line; braced `if`s except single-line `return`/`continue`. No `kind ===` (P2). `exactOptionalPropertyTypes` is on.
- Law 12 named defaults (tests included); Law 10 stored data never rewritten; Law 13 bounded caps.
- Keep `src/art` mode-blind; no game rules in core or sim; no schema fields beyond CN-043; v1 goldens unchanged; no trailing blank line at EOF.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Files

| File | Base blob SHA | Trial blob SHA |
|---|---|---|
| `src/art/index.ts` | `4ebc2bd5c95020b6e0b457fb9941f4a3f9ff92cb` | `c52db13ff9c88920b20dbbfb77feb5a7ad30ec76` |
| `src/art/recipe-cache.ts` | `eb4f6ee631286b98b20137483a1041f502956cf3` | `869af0dcc203985a9a2ec72a48fda220a8f73cb9` |
| `src/art/recipe-clips.ts` | `f8b9d6661316d5599c8f297e062f2182954fa452` | `e7ac5a975305778f90cea288c948c95c56d73c58` |
| `src/project/read/index.ts` | `25fe26611e0b8a5da192b012136df074721ee26e` | `ff7fd5d65dc33353007a11c6692c9c71629e862c` |
| `src/project/read/project-recipes.ts` | `0e475dbbdb907f6d5785cd35d5ba9e29a57e5a38` | `ad33da52e341122e380defc701ed6bc1f91171d8` |
| `src/project/read/recipe.ts` | `058e676551b125ee1a45ab3d74fdfff288e45179` | `233c8d90cae4983527e3af7e24719a6cb8013e4a` |
| `src/runtime/render/frames.ts` | `ad23c6f5b5346dc8f9301cc27951ae0b2c7e800c` | `e10dced0258c528a926274780816a6e0058e1359` |
| `src/runtime/render/index.ts` | `6aec50fc8efa3b2488e44230f1e1195f059ac808` | `4cfa8885f7b485d7e766864aa84157feda4f534a` |
| `src/runtime/render/types.ts` | `2e1c04bfc643cbb0f511675177cc6e4f9e634ba4` | `797d52a46a436dcf35169d1ba490639ceddc1095` |
| `src/runtime/scene/world-scene.ts` | `fc8681161050132ea2881b082bcd0b1ee458bf9c` | `95682de3c13c68af43e1e3bcf6ff73856bc60451` |
| `tests/FLOOR` | `f625eb6ab6abaebfe94176fa9c5ad9b74e049598` | `e1d33be0896707f159a1aff1381ff6ee6964f204` |
| `tests/art/w-1b-clips-runtime.test.ts` | (new) | `611fbc96765d59c9b018fec39bec45000f7c85b1` |
| `tests/fixtures/w-1b/synthetic-action-clips.json` | (new) | `dca6b62d5636437f62a009fdfe4d3bb1ae848e11` |
| `tools/export/bake-recipes.ts` | `2d7dd9f4f19350065e6d2b8c30d478ddab04f870` | `576dc8fb3f998bdc07d9c6610a117c302be1c3b9` |
| `tools/maker/project-files.ts` | `a58f1f53c490449d8977501b15e08c9547fefde9` | `863cf64020a2326a1c3d5057efb3a0bec635c319` |
| `tools/maker/store.ts` | `ff4638b627b9611677980fde5911029c49356d58` | `1326d04cbd4de553e0113c6bbe5a1ff2886f6d3d` |
| `tools/play-stage/art.ts` | `392c37c3b1966cffe5b21125e46e59460de9a5fc` | `2164b02d864e4a05055f2f96d35ffac9224cb354` |

## Reference diff

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 4ebc2bd..c52db13 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -4,7 +4,7 @@ export { canvasSprite, colourise, ellipse, gridSprite, newCanvas, newGrid, outli
 export { bakeBase, BASES, crateBase, crateGrid } from "./bases.ts";
 export { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeNoise, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeCheck, type RecipeFail } from "./recipe-validate.ts";
 export { bakeRecipe, canonicalParams, RECIPE_BASE_TILE_32, RECIPE_BASE_TILE_48, resolveParams, type BakedRecipe, type BakeResult, type RecipeParamValues, type RecipeWarning } from "./recipe-bake.ts";
-export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, type RecipeCache, type RecipeCacheStats } from "./recipe-cache.ts";
+export { createRecipeAtlasCache, createRecipeCache, RECIPE_ATLAS_CACHE_MAX, RECIPE_ATLAS_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, type RecipeAtlasCache, type RecipeCache, type RecipeCacheStats } from "./recipe-cache.ts";
 export { bakeRecipeInspect, NO_OP, OP_ROLE_NONE, occludedOps, opAt, opSummary, type InspectResult, type OpAttribution, type OpBbox, type OpMeta } from "./recipe-inspect.ts";
 export { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthBox, type ArtHealthCode, type ArtHealthFinding, type ArtHealthMetrics, type ArtHealthOptions, type ArtHealthPixels, type ArtHealthPixel, type ArtHealthReport, type ArtHealthSeverity } from "./art-health.ts";
 export { ART_HEALTH_2_DEFAULTS, lintArtHealth, lintArtHealthII, type ArtHealth2Code, type ArtHealth2Metrics, type ArtHealth2Options, type ArtHealth2Report, type ArtHealthAllOptions, type ArtHealthAllReport, type ArtHealthAnyFinding } from "./art-health-2.ts";
@@ -24,4 +24,4 @@ export { AUTOTILE_DITHER_WIDTH, AUTOTILE_REF_TILE, AUTOTILE_SKIRT_PX, BLOB47_MAS
 export { CLEAN_EDGE_ALPHA_EPS, CLEAN_EDGE_DIST_SCALE, CLEAN_EDGE_MAX_DIM, CLEAN_EDGE_MAX_SCALE, CLEAN_EDGE_MIN_CONTRAST, CLEAN_EDGE_MIN_SCALE, CLEAN_EDGE_ROTATE_DEFAULT_SCALE, CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE, CLEAN_EDGE_SIM_T, CLEAN_EDGE_WEIGHTS, PORTRAIT_DEFAULT_MODE, PORTRAIT_MAX_SIDE, cleanEdgeCanRotate, cleanEdgeRotate, cleanEdgeUpscale, portraitPixels, type CleanEdgeImage, type CleanEdgeRotateOptions, type CleanEdgeSource, type PortraitMode } from "./clean-edge.ts";
 export { CVD_DEFAULTS, COLOUR_LINT_DELTA_E_MIN, CVD_MODES, CVD_SAFE_SWATCHES, cvdPairVerdict, deltaE00, simulateCvd, simulateCvdPixels, type CvdDeltaE00, type CvdLevel, type CvdLowest, type CvdMode, type CvdPairVerdict, type CvdPixels, type CvdRgb, type CvdSafeSwatch, type CvdView } from "./cvd.ts";
 export { NO_SHIFT, NO_VARY_MATERIALS, VARY_DEFAULTS, deriveVaryMaterials, deriveVaryShift, rollVaryParams, varyDraw, wrapCoord, type VaryShift } from "./recipe-vary.ts";
-export { bakeRecipeClips, CLIP_OFFSET_DEFAULT, DEFAULT_CLIP_HIT_STOP, packShelf, RECIPE_ATLAS_MAX_SIDE, RECIPE_CLIP_DEFAULTS, type AtlasBakeResult, type AtlasClip, type AtlasFrame, type BakedAtlas, type ClipHitStop } from "./recipe-clips.ts";
+export { bakeRecipeClips, CLIP_OFFSET_DEFAULT, clipHitStop, clipOffsets, clipStepOffset, DEFAULT_CLIP_HIT_STOP, packShelf, RECIPE_ATLAS_MAX_SIDE, RECIPE_CLIP_DEFAULTS, type AtlasBakeResult, type AtlasClip, type AtlasFrame, type BakedAtlas, type ClipHitStop, type ClipLike } from "./recipe-clips.ts";
diff --git a/src/art/recipe-cache.ts b/src/art/recipe-cache.ts
index eb4f6ee..869af0d 100644
--- a/src/art/recipe-cache.ts
+++ b/src/art/recipe-cache.ts
@@ -1,7 +1,10 @@
+import { RECIPE_ATLAS_CACHE_MAX } from "../types/art-recipe-v2-grammar.ts";
 import { bakeRecipe, canonicalParams, type BakedRecipe, type BakeResult, type RecipeParamValues } from "./recipe-bake.ts";
+import { bakeRecipeClips, type AtlasBakeResult, type AtlasClip, type BakedAtlas } from "./recipe-clips.ts";
 import { RECIPE_DEFAULT_SEED, validateArtRecipe } from "./recipe-validate.ts";
 import type { Shadow } from "./sprite.ts";
-export const RECIPE_CACHE_MAX_ENTRIES = 64, RECIPE_CACHE_MAX_BYTES = 8 * 1024 * 1024;
+export { RECIPE_ATLAS_CACHE_MAX };
+export const RECIPE_CACHE_MAX_ENTRIES = 64, RECIPE_CACHE_MAX_BYTES = 8 * 1024 * 1024, RECIPE_ATLAS_CACHE_MAX_BYTES = 32 * 1024 * 1024;
 export type RecipeCacheStats = { readonly hits: number; readonly misses: number; readonly entries: number; readonly bytes: number };
 export type RecipeCache = { getOrBake(ref: string, doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): BakeResult; stats(): RecipeCacheStats; clear(): void };
 const cloneShadow = (s: Shadow): Shadow => (s[0] === "e" ? ["e", s[1], s[2], s[3], s[4]] : ["p", s[1].map(([x, y]) => [x, y] as const)]);
@@ -49,3 +52,49 @@ export function createRecipeCache(maxEntries = RECIPE_CACHE_MAX_ENTRIES, maxByte
     },
   };
 }
+export type RecipeAtlasCache = { getOrBake(ref: string, doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): AtlasBakeResult; stats(): RecipeCacheStats; clear(): void };
+const cloneClip = (c: AtlasClip): AtlasClip => ({ ...c, frames: [...c.frames], ...(c.ms === undefined ? {} : { ms: [...c.ms] }), ...(c.offsets === undefined ? {} : { offsets: c.offsets.map(([x, y]) => [x, y] as const) }) });
+const cloneAtlas = (a: BakedAtlas): BakedAtlas => ({ w: a.w, h: a.h, rgba: new Uint8Array(a.rgba), anchor: [a.anchor[0], a.anchor[1]], k: a.k, shadow: a.shadow.map(cloneShadow), frames: a.frames.map((f) => ({ ...f })), clips: a.clips.map(cloneClip), warnings: a.warnings.map((w) => ({ ...w })) });
+export function createRecipeAtlasCache(maxEntries = RECIPE_ATLAS_CACHE_MAX, maxBytes = RECIPE_ATLAS_CACHE_MAX_BYTES): RecipeAtlasCache {
+  const store = new Map<string, BakedAtlas>();
+  let bytes = 0, hits = 0, misses = 0;
+  const evictOne = (): void => {
+    const oldest = store.keys().next();
+    if (oldest.done) return;
+    const prev = store.get(oldest.value);
+    store.delete(oldest.value);
+    bytes -= prev === undefined ? 0 : prev.rgba.byteLength;
+  };
+  return {
+    getOrBake(ref, doc, params, seed, tile): AtlasBakeResult {
+      if (typeof tile !== "number" || !Number.isInteger(tile) || tile < 1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };
+      seed = seed === undefined ? RECIPE_DEFAULT_SEED : seed;
+      const checked = validateArtRecipe(doc);
+      if (!checked.ok) return checked;
+      const key = JSON.stringify([ref, canonicalParams(checked.recipe, params), seed, tile]), got = store.get(key);
+      if (got !== undefined) {
+        hits += 1;
+        store.delete(key);
+        store.set(key, got);
+        return { ok: true, atlas: cloneAtlas(got) };
+      }
+      misses += 1;
+      const res = bakeRecipeClips(checked.recipe, params, seed, tile);
+      if (!res.ok) return res;
+      const sz = res.atlas.rgba.byteLength;
+      if (sz <= maxBytes && maxEntries > 0) {
+        while (store.size >= maxEntries || bytes + sz > maxBytes) evictOne();
+        store.set(key, res.atlas);
+        bytes += sz;
+      }
+      return { ok: true, atlas: cloneAtlas(res.atlas) };
+    },
+    stats: (): RecipeCacheStats => ({ hits, misses, entries: store.size, bytes }),
+    clear(): void {
+      store.clear();
+      bytes = 0;
+      hits = 0;
+      misses = 0;
+    },
+  };
+}
diff --git a/src/art/recipe-clips.ts b/src/art/recipe-clips.ts
index f8b9d66..e7ac5a9 100644
--- a/src/art/recipe-clips.ts
+++ b/src/art/recipe-clips.ts
@@ -106,3 +106,21 @@ export function bakeRecipeClips(doc: unknown, params?: RecipeParamValues, seed?:
   }
   return { ok: true, atlas: { w: packed.w, h: packed.h, rgba, anchor, k: baseRes.baked.k, shadow: baseRes.baked.shadow, frames, clips, warnings: [...baseRes.baked.warnings] } };
 }
+export type ClipLike = { readonly frames: readonly number[]; readonly hitStop?: unknown; readonly offsets?: unknown };
+const isOffsetPair = (v: unknown): v is readonly [number, number] => Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && Number.isSafeInteger(v[0]) && typeof v[1] === "number" && Number.isSafeInteger(v[1]);
+export function clipHitStop(clip: ClipLike): { readonly hitStop: ClipHitStop; readonly invalid: boolean } {
+  if (!Object.hasOwn(clip, "hitStop") || clip.hitStop === undefined) return { hitStop: DEFAULT_CLIP_HIT_STOP, invalid: false };
+  if (clip.hitStop === "freeze" || clip.hitStop === "step") return { hitStop: clip.hitStop, invalid: false };
+  return { hitStop: DEFAULT_CLIP_HIT_STOP, invalid: true };
+}
+export function clipOffsets(clip: ClipLike): { readonly offsets: readonly (readonly [number, number])[]; readonly invalid: boolean } {
+  const fallback = (): readonly (readonly [number, number])[] => clip.frames.map(() => CLIP_OFFSET_DEFAULT);
+  if (!Object.hasOwn(clip, "offsets") || clip.offsets === undefined) return { offsets: fallback(), invalid: false };
+  if (!Array.isArray(clip.offsets) || clip.offsets.length !== clip.frames.length || !clip.offsets.every(isOffsetPair)) return { offsets: fallback(), invalid: true };
+  return { offsets: clip.offsets.map((pair) => [pair[0], pair[1]] as const), invalid: false };
+}
+export function clipStepOffset(clip: ClipLike | undefined, step: number, flipX = false): readonly [number, number] {
+  if (clip === undefined || step < 0 || step >= clip.frames.length) return CLIP_OFFSET_DEFAULT;
+  const pair = clipOffsets(clip).offsets[step] ?? CLIP_OFFSET_DEFAULT;
+  return flipX ? [pair[0] === 0 ? 0 : -pair[0], pair[1]] : pair;
+}
diff --git a/src/project/read/index.ts b/src/project/read/index.ts
index 25fe266..ff7fd5d 100644
--- a/src/project/read/index.ts
+++ b/src/project/read/index.ts
@@ -9,5 +9,5 @@ export { readSetup, readStageOverrides } from "./setups.ts";
 export { readUnit } from "./unit.ts";
 export { DEFAULT_DOC_LIMITS, DOC_CEILINGS, type DocLimits } from "./limits.ts";
 export { EFFECT_ANSWERS, readEffect, type EffectDoc } from "./effect.ts";
-export { isUnsafeRef, readRecipeDoc, RECIPE_DEFAULT_SEED, RECIPE_FILE_RE, RECIPE_ID_RE, RECIPE_MAX_DIM, RECIPE_MAX_FILE_BYTES, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_PROJECT, RECIPE_MAX_SEED, RECIPE_MIN_SEED, RECIPE_REF_RE, recipePathOf, resolveRecipeTile, type RecipeDocFail, type RecipeDocResult } from "./recipe.ts";
+export { checkRecipeInput, checkRecipeReadSize, isRecipePreReadFail, isUnsafeRef, parseRecipeFile, readRecipeDoc, RECIPE_DEFAULT_SEED, RECIPE_FILE_RE, RECIPE_ID_RE, RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_DIM, RECIPE_MAX_FILE_BYTES, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_PROJECT, RECIPE_MAX_SEED, RECIPE_MIN_SEED, RECIPE_OVER_BUDGET_FAIL, RECIPE_OVER_BUDGET_SENTINEL, RECIPE_REF_RE, recipePathOf, resolveRecipeTile, type RecipeDocFail, type RecipeDocResult } from "./recipe.ts";
 export { readProjectRecipes, type ProjectRecipesRead } from "./project-recipes.ts";
diff --git a/src/project/read/project-recipes.ts b/src/project/read/project-recipes.ts
index 0e475db..ad33da5 100644
--- a/src/project/read/project-recipes.ts
+++ b/src/project/read/project-recipes.ts
@@ -1,5 +1,5 @@
 import type { Doc, ProjectFiles, ReportRow, Severity } from "../load/types.ts";
-import { isUnsafeRef, readRecipeDoc, RECIPE_FILE_RE, RECIPE_MAX_PROJECT, RECIPE_MAX_SEED, RECIPE_MIN_SEED, RECIPE_REF_RE, recipePathOf } from "./recipe.ts";
+import { isRecipePreReadFail, isUnsafeRef, readRecipeDoc, RECIPE_FILE_RE, RECIPE_MAX_PROJECT, RECIPE_MAX_SEED, RECIPE_MIN_SEED, RECIPE_REF_RE, recipePathOf } from "./recipe.ts";
 
 type Obj = Record<string, unknown>;
 export type ProjectRecipesRead = { readonly recipes: Readonly<Record<string, Doc>>; readonly unknownFiles: Readonly<Record<string, unknown>>; readonly rows: readonly ReportRow[] };
@@ -48,6 +48,13 @@ export function readProjectRecipes(docs: ProjectFiles, manifest: Obj, maps: Read
     if (!path.startsWith("recipes/")) continue;
     const doc = docs[path];
     const m = RECIPE_FILE_RE.exec(path);
+    if (m !== null && isRecipePreReadFail(doc)) {
+      recipeCount += 1;
+      const ref = `${m[1]}@${Number(m[2])}`;
+      seenRefs.add(ref);
+      pendingFails.push({ ref, path, code: doc.code, reason: doc.reason });
+      continue;
+    }
     if (m === null || !isObj(doc) || doc["kind"] !== "art-recipe") {
       unknownFiles[path] = doc;
       rows.push(row("unknownFile", "warning", path));
diff --git a/src/project/read/recipe.ts b/src/project/read/recipe.ts
index 058e676..233c8d9 100644
--- a/src/project/read/recipe.ts
+++ b/src/project/read/recipe.ts
@@ -1,7 +1,10 @@
 import type { Doc } from "../load/types.ts";
 import { TILE_SIZE_DEFAULT } from "./placed.ts";
 import { checkRecipeReadSize, checkRecipeTextSize, checkRecipeV2, RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_FILE_BYTES } from "../../types/art-recipe-v2-grammar.ts";
-export { RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_FILE_BYTES };
+export { checkRecipeReadSize, RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_FILE_BYTES };
+export const RECIPE_OVER_BUDGET_SENTINEL = "\u0000recipeOverBudget:256KiB";
+export const RECIPE_OVER_BUDGET_FAIL: RecipeDocFail = Object.freeze({ ok: false, code: "recipeOverBudget", reason: "file exceeds 256 KiB" });
+export const isRecipePreReadFail = (v: unknown): v is RecipeDocFail => isObj(v) && v["ok"] === false && v["code"] === "recipeOverBudget" && typeof v["reason"] === "string";
 
 type Obj = Record<string, unknown>;
 export const RECIPE_ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
diff --git a/src/runtime/render/frames.ts b/src/runtime/render/frames.ts
index ad23c6f..e10dced 100644
--- a/src/runtime/render/frames.ts
+++ b/src/runtime/render/frames.ts
@@ -46,3 +46,6 @@ export function instanceOffset(clip: Clip | undefined, stepMs: number, mapSeed:
   const loopMs = clip !== undefined && clip.frames.length > 0 ? clipMs(clip, stepMs).reduce((sum, n) => sum + n, 0) : 0;
   return loopMs > 0 ? hash32(mapSeed, assetId, c, r) % loopMs : 0;
 }
+const isOffsetPair = (v: unknown): boolean => Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && Number.isSafeInteger(v[0]) && typeof v[1] === "number" && Number.isSafeInteger(v[1]);
+export const badClipHitStop = (clip: Clip): boolean => Object.hasOwn(clip, "hitStop") && clip.hitStop !== undefined && clip.hitStop !== "freeze" && clip.hitStop !== "step";
+export const badClipOffsets = (clip: Clip): boolean => Object.hasOwn(clip, "offsets") && clip.offsets !== undefined && (!Array.isArray(clip.offsets) || clip.offsets.length !== clip.frames.length || !clip.offsets.every(isOffsetPair));
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 6aec50f..4cfa888 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -1,7 +1,7 @@
 export { BANDS, type Anchor, type Backdrop, type Band, type Cam, type Clip, type DrawCmd, type DrawList, type DrawOp, type Fit, type FrameStamp, type Overlay, type RenderScene, type Renderer, type SceneDot, type Sheet, type Standing, type TileLayer, type TileMotion } from "./types.ts";
 export { backingSize, fitView, scaleRange, snapScale } from "./fit.ts";
 export { clampCamera, easeCamera, px, snapCamera, toDevice } from "./camera.ts";
-export { badMs, clipMs, footAt, frameAt, hash32, instanceOffset } from "./frames.ts";
+export { badClipHitStop, badClipOffsets, badMs, clipMs, footAt, frameAt, hash32, instanceOffset } from "./frames.ts";
 export { buildDrawList } from "./draw-list.ts";
 export { CHUNK, chunkId, chunkedList, isStatic } from "./chunk-plan.ts";
 export { needsDraw, present } from "./dirty.ts";
diff --git a/src/runtime/render/types.ts b/src/runtime/render/types.ts
index 2e1c04b..797d52a 100644
--- a/src/runtime/render/types.ts
+++ b/src/runtime/render/types.ts
@@ -1,7 +1,7 @@
 import type { MotionPart } from "./motion.ts";
 /** Render core types (step 27). Pure data: the renderer reads these and never mutates engine state. */
 /** One clip, in the project-format §6.2 AssetMeta `clips[]` shape. */
-export type Clip = { readonly name: string; readonly frames: readonly number[]; readonly fps?: number; readonly ms?: readonly number[]; readonly loop?: boolean; readonly events?: unknown; readonly points?: unknown };
+export type Clip = { readonly name: string; readonly frames: readonly number[]; readonly fps?: number; readonly ms?: readonly number[]; readonly loop?: boolean; readonly events?: unknown; readonly points?: unknown; readonly hitStop?: unknown; readonly offsets?: unknown };
 /** AssetMeta `anchor` (§6.2). Absent, or "auto" until slice 30 resolves it, means bottom-centre. */
 export type Anchor = { readonly x: number; readonly y: number; readonly units: "px" | "norm" } | "auto";
 /** A frame sheet: an asset id plus its grid. `fw`/`fh` are the frame (or tile) size in art px. */
diff --git a/src/runtime/scene/world-scene.ts b/src/runtime/scene/world-scene.ts
index fc86811..95682de 100644
--- a/src/runtime/scene/world-scene.ts
+++ b/src/runtime/scene/world-scene.ts
@@ -1,5 +1,5 @@
 import type { Notice } from "../../core/notice.ts";
-import { SHADOW_ID, badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, FEEL, FX_PLAYER, frameAt, frameStart, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, contactOverlay, footAt, stampOf, castChunks, type Caster, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type Shadow, type Stamp, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
+import { SHADOW_ID, badClipHitStop, badClipOffsets, badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, FEEL, FX_PLAYER, frameAt, frameStart, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, contactOverlay, footAt, stampOf, castChunks, type Caster, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type Shadow, type Stamp, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
 
 export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean; readonly shadow?: readonly Shadow[] };
 export type SceneLayer = { readonly tileset: string | null; readonly aboveUnits: boolean; readonly visible: boolean; readonly tiles: readonly (number | null)[] };
@@ -14,6 +14,7 @@ export type SceneWorld = {
 export type SceneClock = { readonly tMs: number; readonly stepMs: number; readonly lite?: boolean; readonly reduce?: boolean; readonly shake?: ShakeSetting; readonly reduceFlashes?: boolean };
 export const NOTICES_MAX = 1024;
 export type SceneLink = { scene(world: SceneWorld, at?: SceneClock): RenderScene; readonly notices: readonly Notice[]; readonly fired: readonly LiveEvent[]; readonly views: Readonly<Record<string, number>>; pixels(id: string): Pixels | undefined; readonly shake: { readonly x: number; readonly y: number }; readonly lit: FxLit; readonly lagged: () => number };
+
 const AT_REST = { dx: 0, dy: 0 };
 const NO_OBJECTS: readonly SceneObject[] = [], NO_OVERLAYS: readonly Overlay[] = [], NO_LIT: FxLit = { lights: [] }; // one shared empty set, so a clockless frame keeps the plan cache (Ruling 6)
 
@@ -166,7 +167,7 @@ export function createSceneLink(source?: FrameSource): SceneLink {
   let prev: { assets: SceneWorld["assets"]; layers: SceneWorld["layers"]; objects: readonly SceneObject[]; overlays: readonly Overlay[]; key: string; scene: RenderScene; reduce: boolean; style: SceneWorld["style"]; water: SceneWorld["waterTiles"] } | undefined;
   let fxRev = 0, fxList: readonly LiveFx[] | undefined, seenRev: number | undefined, unitMemo: { rev: number; units: readonly SceneUnit[]; assets: SceneWorld["assets"]; cols: number; rows: number; tileW: number; tileH: number; seed: number; key: string } | undefined, shore: { tiles: readonly (number | null)[] | undefined; ids: readonly number[] | undefined; style: SceneWorld["style"]; cols: number; rows: number; tileW: number; tileH: number; seed: number; reduce: boolean; foam: Overlay[] } | undefined;
   const take = (): void => { while (copied < wm.notes.length) { const n = wm.notes[copied]; copied += 1; if (n !== undefined) push(n); } for (const n of notices) prior.add(`${n.code}\0${n.message}`); };
-  const note = (id: string, asset: SceneAsset): void => {
+  const note = (id: string, asset: SceneAsset, tileset: boolean): void => {
     if (seen.has(asset)) return;
     seen.add(asset);
     let fpsBad = false, lenBad = false, both = false, evBad = false, ptBad = false, capBad = false;
@@ -177,6 +178,14 @@ export function createSceneLink(source?: FrameSource): SceneLink {
       if (clip.fps !== undefined && !(typeof clip.fps === "number" && Number.isFinite(clip.fps) && clip.fps > 0)) fpsBad = true;
       if (clip.frames.length >= 1 && clip.events != null) for (const row of clipEvents(clip.events, clip.frames.length).notes) { if (row.code === "clipEventInvalid") evBad = true; else if (row.code === "clipEventsOverCap") capBad = true; }
       if (clip.frames.length >= 1 && clip.points != null && clipPoints(clip.points, clip.frames.length, asset.sheet.fw, asset.sheet.fh).notes.length > 0) ptBad = true;
+      if (!tileset) {
+        if (badClipHitStop(clip)) {
+          push({ code: "clipHitStopInvalid", message: `clip "${clip.name}" bad hitStop` });
+        }
+        if (badClipOffsets(clip)) {
+          push({ code: "clipOffsetsInvalid", message: `clip "${clip.name}" bad offsets` });
+        }
+      }
     }
     if (fpsBad) push({ code: "clipFpsInvalid", message: who(id, asset.sheet.id) });
     if (lenBad) push({ code: "clipMsLength", message: who(id, asset.sheet.id) });
@@ -204,7 +213,7 @@ export function createSceneLink(source?: FrameSource): SceneLink {
       const fxKey = finite && clock !== undefined && (effects?.length ?? 0) > 0 ? `${poseMs(clock.tMs, clock.lite === true)}:${clock.stepMs}:${clock.lite === true}:${clock.reduceFlashes === true}:${fxRev}` : "";
       const ukHit = unitMemo !== undefined && revN !== undefined && unitMemo.rev === revN && unitMemo.units === world.units && unitMemo.assets === world.assets && unitMemo.cols === world.cols && unitMemo.rows === world.rows && unitMemo.tileW === world.tileW && unitMemo.tileH === world.tileH && unitMemo.seed === world.mapSeed, uk = ukHit && unitMemo !== undefined ? unitMemo.key : unitKey(world); if (revN === undefined) unitMemo = undefined; else unitMemo = { rev: revN, units: world.units, assets: world.assets, cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, seed: world.mapSeed, key: uk }; const key = uk + fxKey + (reduce ? ":r" : ""), objects = world.objects.length === 0 ? NO_OBJECTS : world.objects, overlays = world.overlays.length === 0 ? NO_OVERLAYS : world.overlays, wake = Number.isFinite(due) ? due : undefined, cached = prev, stale = cached !== undefined && cached.scene.dueMs !== undefined && finite && cached.scene.dueMs <= (clock?.tMs ?? Infinity);
       if (cached !== undefined && !stale && cached.scene.dueMs === wake && cached.assets === world.assets && cached.layers === world.layers && cached.objects === objects && cached.overlays === overlays && cached.key === key && cached.style === world.style && cached.water === world.waterTiles && cached.reduce === reduce) { take(); return see(cached.scene, world.seeThroughCanopy); }
-      const reuse = cached !== undefined && cached.assets === world.assets && cached.layers === world.layers && cached.style === world.style && cached.reduce === reduce; if (!reuse) for (const [id, asset] of Object.entries(world.assets)) note(id, asset);
+      const reuse = cached !== undefined && cached.assets === world.assets && cached.layers === world.layers && cached.style === world.style && cached.reduce === reduce; if (!reuse) for (const [id, asset] of Object.entries(world.assets)) note(id, asset, asset.tileProps !== undefined || world.layers.some((l) => l.tileset === id));
       const built = reuse && cached !== undefined ? { ground: cached.scene.ground, above: cached.scene.above } : layersOf(world, wm, reduce);
       let tiles: readonly (number | null)[] | undefined, name: string | null = null; for (const layer of world.layers) if (layer.visible && !layer.aboveUnits && layer.tileset !== null) { tiles = layer.tiles; name = layer.tileset; }
       const ids = name === null || world.waterTiles === undefined ? undefined : world.waterTiles[name], kept = shore !== undefined && shore.tiles === tiles && shore.ids === ids && shore.style === world.style && shore.cols === world.cols && shore.rows === world.rows && shore.tileW === world.tileW && shore.tileH === world.tileH && shore.seed === world.mapSeed && shore.reduce === reduce ? shore.foam : undefined;
diff --git a/tests/FLOOR b/tests/FLOOR
index f625eb6..e1d33be 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1843
+1847
diff --git a/tests/art/w-1b-clips-runtime.test.ts b/tests/art/w-1b-clips-runtime.test.ts
new file mode 100644
index 0000000..611fbc9
--- /dev/null
+++ b/tests/art/w-1b-clips-runtime.test.ts
@@ -0,0 +1,169 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { bakeRecipe, bakeRecipeClips, CLIP_OFFSET_DEFAULT, clipHitStop, clipOffsets, clipStepOffset, createRecipeAtlasCache, DEFAULT_CLIP_HIT_STOP, RECIPE_ATLAS_CACHE_MAX, RECIPE_ATLAS_CACHE_MAX_BYTES } from "../../src/art/index.ts";
+import { readProjectRecipes, RECIPE_MAX_CLIP_BYTES, RECIPE_OVER_BUDGET_FAIL, RECIPE_OVER_BUDGET_SENTINEL } from "../../src/project/read/index.ts";
+import { createSceneLink, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
+import { bakeRecipesForExport } from "../../tools/export/bake-recipes.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { listProjectRecipes } from "../../tools/maker/sketchbook.ts";
+import { memoryStore, movePrefix, readRecipeBlob, readRecipeStream, readTree, type MakerStore, type RecipeBlobLike } from "../../tools/maker/store.ts";
+import { assetOf } from "../../tools/play-stage/art.ts";
+
+const ROOT = fileURLToPath(new URL("../..", import.meta.url));
+const ZERO = 0, TILE = 32, ACTION_SHA = "4df0a54c05705dfd514b826e5d54507d7b02be0523d0d97c8c5a680992774172";
+const text = (p: string): string => readFileSync(join(ROOT, p), "utf8");
+const sha = (b: string | Uint8Array): string => createHash("sha256").update(b).digest("hex");
+type Doc = Record<string, unknown>;
+const actionDoc = (): Doc => JSON.parse(text("tests/fixtures/w-1b/synthetic-action-clips.json")) as Doc;
+const cropRgba = (rgba: Uint8Array, atlasW: number, x: number, y: number, w: number, h: number): Uint8Array => {
+  const out = new Uint8Array(w * h * 4);
+  for (let row = 0; row < h; row++) {
+    out.set(rgba.subarray(((y + row) * atlasW + x) * 4, ((y + row) * atlasW + x + w) * 4), row * w * 4);
+  }
+  return out;
+};
+
+test("W-1b action clips fixture bakes deterministic atlas with slash deduplication, W1-R2a offsets and pixel-exact crops", () => {
+  const raw = text("tests/fixtures/w-1b/synthetic-action-clips.json");
+  assert.equal(sha(raw), ACTION_SHA);
+  const doc = actionDoc(), a = bakeRecipeClips(doc, undefined, ZERO, TILE), b = bakeRecipeClips(doc, undefined, ZERO, TILE);
+  if (!a.ok || !b.ok) {
+    throw new Error("action atlas bake failed");
+  }
+  assert.equal(Buffer.compare(a.atlas.rgba, b.atlas.rgba), 0);
+  assert.deepEqual([a.atlas.w, a.atlas.h], [168, 28]);
+  assert.deepEqual(a.atlas.frames.map((f) => [f.w, f.h]), [[24, 28], [36, 28], [36, 28], [36, 28], [36, 28]]);
+  assert.deepEqual(a.atlas.clips.map((c) => c.name), ["idle", "slash", "walk_down"]);
+  assert.deepEqual(a.atlas.clips[1], { name: "slash", frames: [1, 2, 1], ms: [90, 120, 110], loop: false, hitStop: "step", offsets: [[-7, 0], [-3, -1], [-6, 0]] });
+  const root: Doc = { ...doc }, clips = doc["clips"] as Record<string, Doc>, sf = clips["slash"]?.["frames"] as Doc[], wf = clips["walk_down"]?.["frames"] as Doc[];
+  delete root["clips"];
+  const seps = [
+    bakeRecipe(root, undefined, ZERO, TILE),
+    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: sf[0]?.["ops"] }, undefined, ZERO, TILE),
+    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: sf[1]?.["ops"] }, undefined, ZERO, TILE),
+    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: wf[0]?.["ops"] }, undefined, ZERO, TILE),
+    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: wf[1]?.["ops"] }, undefined, ZERO, TILE),
+  ];
+  for (const [i, fr] of a.atlas.frames.entries()) {
+    const sep = seps[i];
+    if (sep === undefined || !sep.ok) {
+      throw new Error("separate bake failed");
+    }
+    assert.equal(Buffer.compare(cropRgba(a.atlas.rgba, a.atlas.w, fr.x, fr.y, fr.w, fr.h), sep.baked.rgba), 0);
+  }
+  assert.equal(JSON.stringify(doc) + "\n", raw);
+});
+
+test("W-1b Clip hitStop/offsets runtime helpers, assetOf absence/Law 10 and world-scene §13 warnings", () => {
+  const plain = assetOf({ kind: "sprite", frame: { w: 16, h: 16 }, clips: [{ name: "idle", frames: [0, 1], fps: 8 }] }, "s", 32, 16, { w: 16, h: 16, from: "map" });
+  const cPlain = plain?.clips?.[0];
+  assert.deepEqual([cPlain !== undefined && Object.hasOwn(cPlain, "hitStop"), cPlain !== undefined && Object.hasOwn(cPlain, "offsets")], [false, false]);
+  assert.deepEqual(cPlain !== undefined ? clipHitStop(cPlain) : null, { hitStop: DEFAULT_CLIP_HIT_STOP, invalid: false });
+  assert.deepEqual(cPlain !== undefined ? clipOffsets(cPlain) : null, { offsets: [CLIP_OFFSET_DEFAULT, CLIP_OFFSET_DEFAULT], invalid: false });
+  const stepClip = { name: "slash", frames: [0, 1], hitStop: "step", offsets: [[3, -1], [0, 2]] };
+  assert.deepEqual([clipHitStop(stepClip), clipStepOffset(stepClip, 0, false), clipStepOffset(stepClip, 0, true), clipStepOffset(stepClip, 1, true)], [{ hitStop: "step", invalid: false }, [3, -1], [-3, -1], [0, 2]]);
+  const badMeta = { kind: "sprite", frame: { w: 16, h: 16 }, clips: [
+    { name: "a", frames: [0, 1], hitStop: null, offsets: [[1, 0]] },
+    { name: "b", frames: [0], hitStop: "pause", offsets: [[1.5, 0]] },
+    { name: "c", frames: [0], hitStop: "freeze", offsets: null },
+  ] };
+  const badSprite = assetOf(badMeta, "hero", 32, 16, { w: 16, h: 16, from: "map" });
+  const badTile = assetOf({ kind: "tileset", tile: { w: 16, h: 16 }, clips: [{ name: "water", frames: [0], hitStop: "bad", offsets: "nope" }] }, "tiles", 32, 16, { w: 16, h: 16, from: "map" });
+  if (badSprite === null || badTile === null) {
+    throw new Error("assetOf failed");
+  }
+  const world: SceneWorld = { cols: 2, rows: 2, tileW: 16, tileH: 16, mapSeed: ZERO, assets: { hero: badSprite, tiles: badTile }, layers: [{ tileset: "tiles", aboveUnits: false, visible: true, tiles: [0, 0, 0, 0] }], units: [], objects: [], overlays: [] };
+  const link = createSceneLink();
+  link.scene(world);
+  link.scene(world);
+  assert.deepEqual(link.notices.map((n) => `${n.code}:${n.message}`), [
+    'clipHitStopInvalid:clip "a" bad hitStop', 'clipOffsetsInvalid:clip "a" bad offsets',
+    'clipHitStopInvalid:clip "b" bad hitStop', 'clipOffsetsInvalid:clip "b" bad offsets',
+    'clipOffsetsInvalid:clip "c" bad offsets',
+  ]);
+  assert.deepEqual([badSprite.clips?.[0]?.hitStop, badSprite.clips?.[0]?.offsets, badSprite.clips?.[1]?.hitStop], [null, [[1, 0]], "pause"]);
+  const c0 = badSprite.clips?.[0];
+  assert.deepEqual(c0 !== undefined ? [clipHitStop(c0).hitStop, clipOffsets(c0).offsets] : [], [DEFAULT_CLIP_HIT_STOP, [CLIP_OFFSET_DEFAULT, CLIP_OFFSET_DEFAULT]]);
+});
+
+test("W-1b createRecipeAtlasCache enforces RECIPE_ATLAS_CACHE_MAX=32 LRU, byte cap and buffer isolation", () => {
+  assert.deepEqual([RECIPE_ATLAS_CACHE_MAX, RECIPE_ATLAS_CACHE_MAX_BYTES], [32, 32 * 1024 * 1024]);
+  const doc = actionDoc(), cache = createRecipeAtlasCache();
+  for (let i = 0; i < RECIPE_ATLAS_CACHE_MAX; i++) {
+    const r = cache.getOrBake(`r${i}@1`, doc, undefined, ZERO, TILE);
+    assert.equal(r.ok, true);
+  }
+  const hit0 = cache.getOrBake("r0@1", doc, undefined, ZERO, TILE);
+  assert.equal(hit0.ok, true);
+  if (hit0.ok) {
+    const saved = hit0.atlas.rgba[0];
+    hit0.atlas.rgba[0] = (saved ?? ZERO) ^ 255;
+    const again = cache.getOrBake("r0@1", doc, undefined, ZERO, TILE);
+    assert.equal(again.ok && again.atlas.rgba[0] === saved, true);
+  }
+  cache.getOrBake("r32@1", doc, undefined, ZERO, TILE);
+  assert.equal(cache.stats().entries, RECIPE_ATLAS_CACHE_MAX);
+  const hitsBefore = cache.stats().hits;
+  cache.getOrBake("r0@1", doc, undefined, ZERO, TILE);
+  assert.equal(cache.stats().hits, hitsBefore + 1);
+  cache.getOrBake("r1@1", doc, undefined, ZERO, TILE);
+  assert.equal(cache.stats().hits, hitsBefore + 1);
+  const tiny = createRecipeAtlasCache(RECIPE_ATLAS_CACHE_MAX, 20000);
+  tiny.getOrBake("a@1", doc, undefined, ZERO, TILE);
+  tiny.getOrBake("b@1", doc, undefined, ZERO, TILE);
+  assert.equal(tiny.stats().entries, 1);
+  tiny.clear();
+  assert.deepEqual(tiny.stats(), { hits: 0, misses: 0, entries: 0, bytes: 0 });
+});
+
+test("W-1b W1-R1 256 KiB pre-read and pre-parse wiring across Maker store, parseProject, Sketchbook and Export", async () => {
+  const overText = "{" + " ".repeat(RECIPE_MAX_CLIP_BYTES + 16) + "BROKEN";
+  let rawReadCalled = false;
+  const baseStore = memoryStore();
+  await baseStore.write("p/project.json", JSON.stringify({ kind: "tile-project", formatVersion: 6, project: { id: "p", name: "P", stages: ["s1"], assets: {} } }));
+  await baseStore.write("p/recipes/big@1.json", overText);
+  const spyStore: MakerStore = {
+    ...baseStore,
+    async read(path) {
+      if (path.endsWith("big@1.json")) {
+        rawReadCalled = true;
+      }
+      return baseStore.read(path);
+    },
+    async readBlob(path) {
+      if (path.endsWith("big@1.json")) {
+        const overBlob = { size: RECIPE_MAX_CLIP_BYTES + 1, arrayBuffer: () => Promise.resolve((rawReadCalled = true, new ArrayBuffer(0))) };
+        return overBlob as unknown as Blob;
+      }
+      return baseStore.readBlob(path);
+    },
+  };
+  const tree = await readTree(spyStore, "p/");
+  assert.deepEqual([rawReadCalled, tree["recipes/big@1.json"]], [false, RECIPE_OVER_BUDGET_SENTINEL]);
+  const grewBlob: RecipeBlobLike = { size: 100, async arrayBuffer() { return new Uint8Array(RECIPE_MAX_CLIP_BYTES + 1).buffer; } };
+  assert.deepEqual(await readRecipeBlob(grewBlob), RECIPE_OVER_BUDGET_FAIL);
+  let pulls = 0, cancelled = false;
+  const bigStream = { getReader: () => ({ read: () => Promise.resolve({ done: false, value: new Uint8Array((pulls += 1, 100000)) }), cancel: () => Promise.resolve((cancelled = true)) }) };
+  assert.deepEqual(await readRecipeStream(bigStream), RECIPE_OVER_BUDGET_FAIL);
+  assert.deepEqual([pulls, cancelled], [3, true]);
+  const parsed = parseProject({ "project.json": "{}", "recipes/big@1.json": overText });
+  assert.equal(parsed.ok, true);
+  if (!parsed.ok) {
+    throw new Error("parseProject failed");
+  }
+  assert.deepEqual(parsed.files["recipes/big@1.json"], RECIPE_OVER_BUDGET_FAIL);
+  assert.equal(listProjectRecipes(parsed.files).length, 0);
+  const unused = readProjectRecipes(parsed.files, { project: { stages: ["s1"] } }, { m1: { objects: [] } }, { s1: { mapRef: "m1" } }, { m1: "maps/m1.json" });
+  const used = readProjectRecipes(parsed.files, { project: { stages: ["s1"] } }, { m1: { objects: [{ recipe: { ref: "big@1" } }] } }, { s1: { mapRef: "m1" } }, { m1: "maps/m1.json" });
+  assert.deepEqual([unused.rows[0]?.code, unused.rows[0]?.severity, used.rows[0]?.code, used.rows[0]?.severity], ["recipeOverBudget", "warning", "recipeOverBudget", "hard"]);
+  const mapJson = JSON.stringify({ objects: [{ recipe: { ref: "big@1" } }] });
+  await assert.rejects(() => bakeRecipesForExport({ "project.json": "{}", "maps/m1.json": mapJson, "recipes/big@1.json": overText }, {}, () => true), /Can't build: recipeOverBudget/);
+  const noClipsOver = JSON.stringify({ kind: "art-recipe", formatVersion: 2, id: "big", version: 1, name: "Big", size: { w: 16, h: 16 }, ops: [{ op: "put", points: Array.from({ length: 12000 }, () => [0, 0]), mat: "leaf", step: 2 }] });
+  await assert.rejects(() => bakeRecipesForExport({ "project.json": "{}", "maps/m1.json": mapJson, "recipes/big@1.json": noClipsOver }, {}, () => true), /Can't build: recipeOverBudget/);
+  await movePrefix(baseStore, "p/", "q/");
+  assert.equal(await baseStore.read("q/recipes/big@1.json"), overText);
+});
diff --git a/tests/fixtures/w-1b/synthetic-action-clips.json b/tests/fixtures/w-1b/synthetic-action-clips.json
new file mode 100644
index 0000000..dca6b62
--- /dev/null
+++ b/tests/fixtures/w-1b/synthetic-action-clips.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"synth-striker","version":1,"name":"Synthetic Striker","size":{"w":24,"h":28},"foot":[12,26],"materials":{"body":"team_blue","trim":"gold","accent":"steel"},"layers":[{"id":"body"},{"id":"detail"}],"finish":{"outline":"tinted"},"shadow":"auto","ops":[{"op":"rect","id":"legs","layer":"body","role":"legs","x":9,"y":18,"w":6,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":7,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":12,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"belt","layer":"detail","role":"trim","x":7,"y":16,"w":10,"h":2,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}],"clips":{"idle":{"fps":4,"loop":true,"frames":[{"ops":[{"op":"rect","id":"legs","layer":"body","role":"legs","x":9,"y":18,"w":6,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":7,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":12,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"belt","layer":"detail","role":"trim","x":7,"y":16,"w":10,"h":2,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}]}]},"walk_down":{"size":{"w":36,"h":28},"ms":150,"loop":true,"frames":[{"foot":[18,26],"ops":[{"op":"rect","id":"leg_l","layer":"body","role":"legs","x":11,"y":18,"w":4,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"leg_r","layer":"body","role":"legs","x":20,"y":19,"w":4,"h":7,"mat":"$accent","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":13,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":18,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"arm_l","layer":"detail","role":"trim","x":8,"y":11,"w":5,"h":3,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}]},{"foot":[18,26],"offset":[1,-1],"ops":[{"op":"rect","id":"leg_l","layer":"body","role":"legs","x":12,"y":19,"w":4,"h":7,"mat":"$accent","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"leg_r","layer":"body","role":"legs","x":21,"y":18,"w":4,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":13,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":18,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"arm_r","layer":"detail","role":"trim","x":23,"y":11,"w":5,"h":3,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}]}]},"slash":{"size":{"w":36,"h":28},"foot":[18,26],"loop":false,"hitStop":"step","frames":[{"ms":90,"offset":[-1,0],"ops":[{"op":"rect","id":"leg_l","layer":"body","role":"legs","x":12,"y":18,"w":4,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"leg_r","layer":"body","role":"legs","x":19,"y":18,"w":4,"h":8,"mat":"$accent","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":13,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":18,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"blade_back","layer":"detail","role":"weapon","x":5,"y":8,"w":7,"h":3,"mat":"$accent","tone":"rim","shade":{"kind":"flat"}}]},{"ms":120,"offset":[3,-1],"ops":[{"op":"rect","id":"leg_l","layer":"body","role":"legs","x":11,"y":18,"w":4,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"leg_r","layer":"body","role":"legs","x":20,"y":18,"w":4,"h":8,"mat":"$accent","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":14,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":19,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"blade_arc","layer":"detail","role":"weapon","x":24,"y":10,"w":10,"h":4,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}]},{"ms":110,"ops":[{"op":"rect","id":"leg_l","layer":"body","role":"legs","x":12,"y":18,"w":4,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"leg_r","layer":"body","role":"legs","x":19,"y":18,"w":4,"h":8,"mat":"$accent","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":13,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":18,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"blade_back","layer":"detail","role":"weapon","x":5,"y":8,"w":7,"h":3,"mat":"$accent","tone":"rim","shade":{"kind":"flat"}}]}]}}}
diff --git a/tools/export/bake-recipes.ts b/tools/export/bake-recipes.ts
index 2d7dd9f..576dc8f 100644
--- a/tools/export/bake-recipes.ts
+++ b/tools/export/bake-recipes.ts
@@ -1,6 +1,6 @@
 import { createRecipeCache, type RecipeParamValues } from "../../src/art/index.ts";
 import { encodePngBytes } from "../../src/editor/stage/recipe-art.ts";
-import { recipePathOf, resolveRecipeTile } from "../../src/project/read/recipe.ts";
+import { parseRecipeFile, recipePathOf, RECIPE_OVER_BUDGET_SENTINEL, resolveRecipeTile } from "../../src/project/read/recipe.ts";
 
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
@@ -42,7 +42,14 @@ export async function bakeRecipesForExport(text: Readonly<Record<string, string>
       if (rawRec === undefined) {
         throw new Error("Can't build: recipeRefMissing");
       }
-      const rDoc = JSON.parse(rawRec) as unknown;
+      if (rawRec === RECIPE_OVER_BUDGET_SENTINEL) {
+        throw new Error("Can't build: recipeOverBudget");
+      }
+      const parsedRec = parseRecipeFile(rawRec);
+      if (!parsedRec.ok) {
+        throw new Error(`Can't build: ${parsedRec.code}`);
+      }
+      const rDoc = parsedRec.doc;
       const params = isObj(rec["params"]) ? rec["params"] as RecipeParamValues : undefined;
       const seed = whole(rec["seed"]) ? rec["seed"] : undefined;
       const res = cache.getOrBake(ref, rDoc, params, seed, tile);
diff --git a/tools/maker/project-files.ts b/tools/maker/project-files.ts
index a58f1f5..863cf64 100644
--- a/tools/maker/project-files.ts
+++ b/tools/maker/project-files.ts
@@ -1,10 +1,22 @@
 import type { ProjectFiles } from "../../src/project/load/types.ts";
+import { checkRecipeInput, RECIPE_OVER_BUDGET_FAIL, RECIPE_OVER_BUDGET_SENTINEL } from "../../src/project/read/recipe.ts";
 export type Unreadable = { readonly ok: false; readonly error: "unreadable"; readonly path: string; readonly message: string };
 const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
 export function parseProject(files: Readonly<Record<string, string>>): { readonly ok: true; readonly files: ProjectFiles } | Unreadable {
   const out: Record<string, unknown> = {};
   for (const [path, text] of Object.entries(files)) {
     if (!path.endsWith(".json")) { out[path] = text; continue; }
+    if (path.startsWith("recipes/")) {
+      if (text === RECIPE_OVER_BUDGET_SENTINEL) {
+        out[path] = RECIPE_OVER_BUDGET_FAIL;
+        continue;
+      }
+      const pre = checkRecipeInput(text);
+      if (pre !== null) {
+        out[path] = pre;
+        continue;
+      }
+    }
     try { const doc = JSON.parse(text) as unknown; if (!isObj(doc)) return { ok: false, error: "unreadable", path, message: `Can't open: ${path} is not a JSON object` }; out[path] = doc; }
     catch (e) { return { ok: false, error: "unreadable", path, message: `Can't open: ${path} ${e instanceof SyntaxError ? e.message : "invalid JSON"}` }; }
   }
diff --git a/tools/maker/store.ts b/tools/maker/store.ts
index ff4638b..1326d04 100644
--- a/tools/maker/store.ts
+++ b/tools/maker/store.ts
@@ -1,3 +1,4 @@
+import { checkRecipeReadSize, parseRecipeFile, RECIPE_MAX_CLIP_BYTES, RECIPE_OVER_BUDGET_FAIL, RECIPE_OVER_BUDGET_SENTINEL, type RecipeDocResult } from "../../src/project/read/recipe.ts";
 import { opfsStore, type Dir } from "../effect-designer/store.ts";
 export type MakerStore = { read(path: string): Promise<string | null>; readBlob(path: string): Promise<Blob | null>; write(path: string, text: string): Promise<void>; writeBytes(path: string, bytes: Uint8Array): Promise<void>; remove(path: string): Promise<void>; list(dir: string): Promise<string[]>; rename(from: string, to: string): Promise<void> };
 export type WriteResult = { readonly ok: true } | { readonly ok: false; readonly error: "writeFailed"; readonly path: string; readonly message: string; readonly rows: readonly { readonly code: "writeFailed"; readonly severity: "hard"; readonly path: string; readonly detail: string }[] };
@@ -16,10 +17,80 @@ export function makerStore(root: Dir): MakerStore {
   const base = opfsStore(root);
   return { read: (path) => base.read(path), async readBlob(path) { try { const parts = path.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, {}); const got = await (await dir.getFileHandle(leaf)).getFile(); return got instanceof Blob ? got : null; } catch (e) { if (e instanceof Error && (e.name === "NotFoundError" || e.name === "TypeMismatchError")) return null; throw e; } }, write: (path, text) => base.write(path, text), async writeBytes(path, bytes) { const parts = path.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, { create: true }); const w = await (await dir.getFileHandle(leaf, { create: true })).createWritable(); try { await (w.write as unknown as (data: Uint8Array) => Promise<void>)(bytes); await w.close(); } catch (e) { await w.abort?.(); throw e; } }, remove: (path) => base.remove(path), list: (dir) => base.list(dir), async rename(from, to) { const parts = from.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, {}); const handle = await dir.getFileHandle(leaf) as Handle, destParts = to.split("/"), destLeaf = destParts.pop() ?? ""; let dest = root; for (const part of destParts) dest = await dest.getDirectoryHandle(part, { create: true }); if (handle.move !== undefined) { await handle.move(dest, destLeaf); return; } const file = await (await dir.getFileHandle(leaf)).getFile() as unknown as Blob; if (!(file instanceof Blob)) throw new Error(`missing ${from}`); const w = await (await dest.getFileHandle(destLeaf, { create: true })).createWritable(); await (w.write as unknown as (data: Uint8Array) => Promise<void>)(new Uint8Array(await file.arrayBuffer())); await w.close(); await base.remove(from); } };
 }
+export type RecipeStreamReader = { read(): Promise<{ readonly done: boolean; readonly value?: Uint8Array }>; cancel?(): Promise<unknown> };
+export type RecipeBlobLike = { readonly size: number; arrayBuffer(): Promise<ArrayBuffer>; stream?(): { getReader(): RecipeStreamReader } };
+const isRecipePath = (rel: string): boolean => rel.startsWith("recipes/") && rel.endsWith(".json");
+export async function readRecipeStream(stream: { getReader(): RecipeStreamReader }, expectedId?: string, expectedVersion?: number): Promise<RecipeDocResult> {
+  const reader = stream.getReader(), chunks: Uint8Array[] = [];
+  let total = 0;
+  for (;;) {
+    const step = await reader.read();
+    if (step.done) {
+      break;
+    }
+    const chunk = step.value;
+    if (chunk === undefined || chunk.byteLength === 0) continue;
+    total += chunk.byteLength;
+    if (total > RECIPE_MAX_CLIP_BYTES) {
+      await reader.cancel?.();
+      return RECIPE_OVER_BUDGET_FAIL;
+    }
+    chunks.push(chunk);
+  }
+  const joined = new Uint8Array(total);
+  let off = 0;
+  for (const c of chunks) {
+    joined.set(c, off);
+    off += c.byteLength;
+  }
+  return parseRecipeFile(joined, expectedId, expectedVersion);
+}
+export async function readRecipeBlob(blob: RecipeBlobLike, expectedId?: string, expectedVersion?: number): Promise<RecipeDocResult> {
+  const meta = checkRecipeReadSize(blob.size);
+  if (meta !== null) return meta;
+  if (typeof blob.stream === "function") return readRecipeStream(blob.stream(), expectedId, expectedVersion);
+  const bytes = new Uint8Array(await blob.arrayBuffer()), actual = checkRecipeReadSize(bytes.byteLength);
+  return actual !== null ? actual : parseRecipeFile(bytes, expectedId, expectedVersion);
+}
 export async function readTree(store: MakerStore, folder: string): Promise<Record<string, string>> {
   const out: Record<string, string> = {}, pre = folder.endsWith("/") ? folder : `${folder}/`;
-  const walk = async (dir: string, rel: string): Promise<void> => { for (const name of await store.list(dir)) { if (rel === "" && name === "assets") continue; const child = `${dir}${name}`, next = rel === "" ? name : `${rel}/${name}`; let text: string | null = null, dirChild = false; try { text = await store.read(child); } catch (e) { if (e instanceof Error && e.name === "TypeMismatchError") dirChild = true; else throw e; } if (dirChild || (text === null && (await store.list(`${child}/`)).length > 0)) await walk(`${child}/`, next); else if (text !== null) out[next] = text; else throw new Error(`missing ${child}`); } };
-  await walk(pre, ""); return out;
+  const walk = async (dir: string, rel: string): Promise<void> => {
+    for (const name of await store.list(dir)) {
+      if (rel === "" && name === "assets") continue;
+      const child = `${dir}${name}`, next = rel === "" ? name : `${rel}/${name}`;
+      if (isRecipePath(next)) {
+        const blob = await store.readBlob(child);
+        if (blob !== null) {
+          if (checkRecipeReadSize(blob.size) !== null) {
+            out[next] = RECIPE_OVER_BUDGET_SENTINEL;
+            continue;
+          }
+          const bytes = new Uint8Array(await blob.arrayBuffer());
+          out[next] = checkRecipeReadSize(bytes.byteLength) !== null ? RECIPE_OVER_BUDGET_SENTINEL : new TextDecoder("utf-8").decode(bytes);
+          continue;
+        }
+      }
+      let text: string | null = null, dirChild = false;
+      try {
+        text = await store.read(child);
+      } catch (e) {
+        if (e instanceof Error && e.name === "TypeMismatchError") {
+          dirChild = true;
+        } else {
+          throw e;
+        }
+      }
+      if (dirChild || (text === null && (await store.list(`${child}/`)).length > 0)) {
+        await walk(`${child}/`, next);
+      } else if (text !== null) {
+        out[next] = text;
+      } else {
+        throw new Error(`missing ${child}`);
+      }
+    }
+  };
+  await walk(pre, "");
+  return out;
 }
 export async function commitWrites(store: MakerStore, folder: string, writes: readonly Write[]): Promise<WriteResult> {
   if (writes.length === 0) return { ok: true };
@@ -31,6 +102,7 @@ export async function commitWrites(store: MakerStore, folder: string, writes: re
 export async function movePrefix(store: MakerStore, from: string, to: string): Promise<void> {
   const src = from.endsWith("/") ? from : `${from}/`, dest = to.endsWith("/") ? to : `${to}/`;
   for (const name of await store.list(`${src}assets/`)) await store.rename(`${src}assets/${name}`, `${dest}assets/${name}`);
+  for (const name of await store.list(`${src}recipes/`)) await store.rename(`${src}recipes/${name}`, `${dest}recipes/${name}`);
   const files = await readTree(store, from), wrote: string[] = [];
   for (const [rel, text] of Object.entries(files)) { try { await store.write(`${dest}${rel}`, text); wrote.push(rel); } catch (e) { for (const relDone of wrote) await store.remove(`${dest}${relDone}`); throw e; } }
   for (const rel of Object.keys(files)) await store.remove(`${src}${rel}`);
diff --git a/tools/play-stage/art.ts b/tools/play-stage/art.ts
index 392c37c..2164b02 100644
--- a/tools/play-stage/art.ts
+++ b/tools/play-stage/art.ts
@@ -39,7 +39,8 @@ function clipsOf(meta: Obj, frames: number): Clip[] {
   return list(meta["clips"]).flatMap((c) => {
     if (!isObj(c) || typeof c["name"] !== "string" || !Array.isArray(c["frames"]) || c["frames"].length === 0 || !c["frames"].every((f) => index(f) && f < frames)) return [];
     const fps = c["fps"], ms = c["ms"], loop = c["loop"], points = c["points"], events = c["events"];
-    return [{ name: c["name"], frames: c["frames"] as number[], ...(typeof fps === "number" && fps > 0 ? { fps } : {}), ...(Array.isArray(ms) && ms.length > 0 && ms.every(index) ? { ms: ms as number[] } : {}), ...(typeof loop === "boolean" ? { loop } : {}), ...(points !== undefined ? { points } : {}), ...(events !== undefined ? { events } : {}) }];
+    const hasHitStop = Object.hasOwn(c, "hitStop") && c["hitStop"] !== undefined, hasOffsets = Object.hasOwn(c, "offsets") && c["offsets"] !== undefined;
+    return [{ name: c["name"], frames: c["frames"] as number[], ...(typeof fps === "number" && fps > 0 ? { fps } : {}), ...(Array.isArray(ms) && ms.length > 0 && ms.every(index) ? { ms: ms as number[] } : {}), ...(typeof loop === "boolean" ? { loop } : {}), ...(points !== undefined ? { points } : {}), ...(events !== undefined ? { events } : {}), ...(hasHitStop ? { hitStop: c["hitStop"] } : {}), ...(hasOffsets ? { offsets: c["offsets"] } : {}) }];
   });
 }
 /** §6.2 meta → a scene asset for a w × h picture (null if the meta is not an object). A tileset tile defaults to the cell width (h = w); a sprite frame to the whole picture. Null: margin, spacing, a packed layout or a frame bigger than the picture. */
```
