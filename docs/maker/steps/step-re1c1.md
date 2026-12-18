# Step RE1c1 — Art-recipe v1 doc reader, strict validation & read-only cache (r3)

- **Base:** `f60600b499dd824c23fe0b57e2ad5bfefee918f1` (on `main`: RE1b r1 PR #171 `b5bfc5de` and its record `f60600b4`; `tests/FLOOR` 1409), or the **RE1c1 kit commit** (CoS's one docs-only push of this kit on `f60600b499dd824c23fe0b57e2ad5bfefee918f1` or a later docs-only `main`). Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-re1c1.md` and cut `step/re1c1-r1-chatA` from it if present on `main`; measure `step-size` against your base so kit docs are not counted. Since this kit was drafted, `main` gained one docs-only commit, `c2d9aba42b25890b7343b861a3a1bf36e380a415` (RE1b r1 post-merge QA check, docs under `docs/qa/` and `docs/rebuild/` only); CoS decides whether to push the kit on that newer `main`, and the later-docs-only rule above covers it.
- **Size:** **398 changed lines (+361 -37)** across 10 files (hard cap 400; RE1c was split into RE1c1 + RE1c2 to stay under the 400-line cap without cramping).
- **Revision:** r2 applied DSK's 18 Dec 19:11 UTC rulings on the seed range, the bake tile chain and the caller-supplied tile. r3 is the single rework round after QA's RE1c1 r2 kit review (NOT OK TO SEND, one must-fix: prototype-named op and shade kinds made both validators throw) and folds in QA notes 1, 3, 4 and 5. Neither the r1 nor the r2 kit was built, so the branch name stays `step/re1c1-r1-chatA` (same precedent as RE1b r2/r3).
- **Floor:** `1409` -> `1415` (+6 tests: 3 in `tests/art/re1c1-cache.test.ts`, 3 in `tests/project/re1c1-recipe-doc.test.ts`). r3 adds no new test cases; its new assertions sit inside two existing tests, so the floor stays 1415.
- **Branch:** `step/re1c1-r1-chatA` (one builder, ChatA only, no A/B). Never push `main`, never publish `gh-pages`.

**Done means:** `src/art/recipe-cache.ts` defensively clones returned bakes (`rgba`, `foot`, `shadow`, `warnings`) on both miss and hit so mutating a returned bake never alters cached entries; `src/art/recipe-validate.ts` enforces strict v1 unknown-key rejection at every level and rejects undeclared `when.param` with `recipeInvalid`; `src/project/read/recipe.ts` provides `readRecipeDoc`, `recipePathOf`, `isUnsafeRef`, `resolveRecipeTile`, and named Law 12 constants (`RECIPE_DEFAULT_SEED = 0`, uint32 seed bounds `RECIPE_MIN_SEED = 0` and `RECIPE_MAX_SEED = 4294967295`, 64 KiB file cap, 256 project recipe cap), with `resolveRecipeTile` ending at the existing `TILE_SIZE_DEFAULT = 16` without importing `src/art/` (`.dependency-cruiser.cjs` stays untouched at blob `6fa4688e86cd71b71224138fc0c0657755b19780` with 0 violations); `RECIPE_DEFAULT_TILE` is removed from `src/art/recipe-validate.ts` and `src/art/index.ts`, and `bakeRecipe` and `RecipeCache.getOrBake` take `tile` as a required input while the cache key stays `(ref, canonicalParams, seed, tile)`; an op name or `shade.kind` that matches an `Object.prototype` member (`constructor`, `__proto__`, `toString`, `valueOf`, `hasOwnProperty` and the rest) returns `recipeInvalid` and never throws, in `validateArtRecipe`, `bakeRecipe`, `getOrBake` and `readRecipeDoc`, because every key table and user-keyed lookup in the recipe files uses `Object.hasOwn`; a tile passed to `bakeRecipe` or `getOrBake` that is missing, 0, negative or not an integer returns `invalidValue` (H2) and nothing is baked or cached; `npm run green` exits 0 at 1415/0 with `tests/FLOOR` 1415; `b2s` passes 37/37 on a non-zero port; Checks r1 tests pass 7/7; all 10 plants in `handoff/steps/tests/step-re1c1/plants-re1c1.py` are CAUGHT on a clean committed tree; hand-back is the 3-file set `HANDBACK.md`, `changed-files.txt`, `stat.txt`; and all 4 permanent pins stay byte-identical.

## Carried deferrals & EA rulings

1. **Read-only cache return (QA r2 note 4 / RE1b cache mutation safety):** Applied here in `src/art/recipe-cache.ts` via `cloneBaked` on both miss and hit; proved behaviourally in `tests/art/re1c1-cache.test.ts`.
2. **Ref trust:** Applied here via `isUnsafeRef` and `recipePathOf` in `src/project/read/recipe.ts` (accepts only `<id>@<version>` resolving to `recipes/<id>@<version>.json`, rejecting `/`, `\\`, `..`, and absolute-path prefixes); wired into `readProject` in RE1c2.
3. **Default tile (Law 12) — DSK ruling 2 (18 Dec 19:11 UTC):** `resolveRecipeTile(map, settings)` reads `map.tile` (`min(w, h)` when not square), else `settings.tileSize`, else the existing `TILE_SIZE_DEFAULT = 16` from `src/project/read/placed.ts` (r42 D1, the same chain `nudgeTile` uses). `RECIPE_FALLBACK_TILE` is removed entirely; no new default constant is defined.
4. **Seed bounds — DSK ruling 1 (18 Dec 19:11 UTC):** `objects[].recipe.seed` is uint32 `[0, 4294967295]`, matching the §6.2 terrain seed. Named constants `RECIPE_DEFAULT_SEED = 0`, `RECIPE_MIN_SEED = 0`, `RECIPE_MAX_SEED = 4294967295` are defined here; enforced on `objects[].recipe.seed` in RE1c2 (absent reads as 0; non-integer or out of range is H2 `invalidValue`).
5. **Strict v1 unknown keys & undeclared `when.param`:** Enforced in both `src/art/recipe-validate.ts` and `src/project/read/recipe.ts` (`recipeInvalid`).
6. **`recipeExportDeferred` guard:** Implemented in RE1c2.
7. **QA r2 note 3 (1000 ms wall-clock test in RE1b):** Left untouched — wide margin (~18–150 ms) and out of scope for the reader split.
8. **QA note 2 (runtime vs editor renders recipes):** Stays deferred to RE1d.
9. **Layer boundary (`.dependency-cruiser.cjs` pin):** `src/project/` may not import `src/art/`. `src/project/read/recipe.ts` owns format/schema/budget/strict-key/`when.param`/filename/ref-trust validation; palette ramp & built-in base membership stay owned by `src/art/recipe-validate.ts`.
10. **Caller-supplied tile — DSK ruling 3 (18 Dec 19:11 UTC):** the RE1b interpreter takes the tile from its caller and carries no default of its own. `RECIPE_DEFAULT_TILE = 32` is removed from `src/art/recipe-validate.ts` and from the `src/art/index.ts` export. `bakeRecipe(doc, params, seed, tile)` and `getOrBake(ref, doc, params, seed, tile)` declare `params` and `seed` as `... | undefined` and `tile: number` as required, so a caller must pass the tile (and may pass `undefined` for params or seed; an `undefined` seed still reads as `RECIPE_DEFAULT_SEED = 0`). The cache key stays `(ref, canonicalParams, seed, tile)`. Two RE1b test call sites relied on the 32 default and now pass `32` explicitly: `bakeRecipe(huge)` in `tests/art/re1b-recipe.test.ts` and the two `bakeRecipe({ ...head, ops: [op] })` calls in its bounded-work child script. No other caller exists under `src/`, `tests/` or `tools/`. This fits RE1c1 (371 of 400 lines), so it is not moved to RE1c2.

11. **QA r2 must-fix 1 (prototype-named op and shade kinds), fixed in r3:** r2 stored the allowed-key tables `OP_KEYS` and `SHADE_KEYS` as plain objects, so an op or `shade.kind` named like an `Object.prototype` member found an inherited function and `allowed.has` threw. Both validators (`src/art/recipe-validate.ts` and `src/project/read/recipe.ts`) now look these tables up with `Object.hasOwn`, so every such input returns `recipeInvalid`, as merged RE1b did. The same check covers the other plain-object lookups keyed by user data in these files: `PALETTE.ramps[m]` in `recipe-validate.ts`, and `BASES[op.id]` and the place legend `op.legend[ch]` in `recipe-bake.ts`. Legend membership and `when.param` were already checked with `Object.hasOwn` or a `Set`.
12. **QA r2 note 3 (caller tile), EA ruling, applied in r3:** the tile passed to `bakeRecipe` or `getOrBake` must be a positive integer. A missing, 0, negative or non-integer tile returns `{ ok: false, code: "invalidValue" }` (H2) before validation, baking or any cache lookup, so nothing is baked or cached. The silent 32 came from `baseTile: Tile = tile === 48 ? 48 : 32` in the base op, which maps every tile other than 48 to the 32-pixel base. That line stays as the base-art choice for valid positive tiles (only 32 and 48 base art exists; tile 16 is a valid project tile), and it can no longer be reached with a bad tile. `RecipeFail.code` gains `"invalidValue"` for this result. Any positive integer is accepted, including 16.
13. **QA r2 note 2 (reader legend checks), EA ruling, NOT applied:** making `readRecipeDoc` reject place-row characters missing from the legend, and legend keys `__proto__` / `constructor`, was tried. With the must-fix and note 3 in, it pushed the step over the 400-line cap (the compact version counted 405 before Rule 8 splits), so it is left out as the ruling allows. `validateArtRecipe` and `bakeRecipe` already reject place rows that use a character missing from the legend, so nothing invalid renders. Note for later: on the r2 and r3 trees `validateArtRecipe` accepts a legend that merely *has* an unused `__proto__` or `constructor` key (checked 18 Dec), so the bake-time validator does not reject those keys either; RE1d can decide whether unused prototype-named legend keys need a rule.
14. **QA r2 note 1 (trial patch), fixed in r3:** `re1c1-trial.patch` is now the full diff from base `f60600b4` to the r3 trial, and `git apply --check` passes on `f60600b4`. The reference diff below is the same diff.
15. **QA r2 note 4 (64 KiB cap counts re-serialised JSON), no code change:** `readRecipeDoc` measures `JSON.stringify(doc)` of the parsed document. The check on the file's own bytes belongs to whoever reads the file, which is the RE1c2 project reader.
16. **QA r2 note 5 (step-size against c2d9aba4), no code change:** on a tree that also carries the docs-only `c2d9aba4`, `sh scripts/step-size.sh f60600b4` counts those docs too. Always measure against your own base: the kit commit when the kit commit is your base.

## Files

| File | Action | Blob |
|---|---|---|
| `src/art/index.ts` | M | `460d610` |
| `src/art/recipe-bake.ts` | M | `6f972dc` |
| `src/art/recipe-cache.ts` | M | `eb4f6ee` |
| `src/art/recipe-validate.ts` | M | `b6019a9` |
| `src/project/read/index.ts` | M | `c83a2e2` |
| `src/project/read/recipe.ts` | A | `cdb27b8` |
| `tests/FLOOR` | M | `93aa9a4` |
| `tests/art/re1b-recipe.test.ts` | M | `83406fa` |
| `tests/art/re1c1-cache.test.ts` | A | `a31cbf9` |
| `tests/project/re1c1-recipe-doc.test.ts` | A | `7b0d7da` |

## Reference diff (EA trial `5b0710fc`, tree `4797cd56`; full diff from base `f60600b4`, same as `re1c1-trial.patch`)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index c3a18d1..460d610 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -2,6 +2,6 @@ export { at, band, clamp, evalShade, fbm, hash2, LIGHT, lightShift, roundEven, s
 export { outlineRgb, PALETTE, ramp, rgb, stepOf, type Palette, type Rgb } from "./palette.ts";
 export { canvasSprite, colourise, ellipse, gridSprite, newCanvas, newGrid, outlineOf, place, put, rect, stamp, stampAt, type Canvas, type Grid, type Legend, type Made, type Shade, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 export { bakeBase, BASES, crateBase, crateGrid } from "./bases.ts";
-export { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_DEFAULT_TILE, RECIPE_MAX_DIM, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeNoise, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeCheck, type RecipeFail } from "./recipe-validate.ts";
+export { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeNoise, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeCheck, type RecipeFail } from "./recipe-validate.ts";
 export { bakeRecipe, canonicalParams, resolveParams, type BakedRecipe, type BakeResult, type RecipeParamValues, type RecipeWarning } from "./recipe-bake.ts";
 export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, type RecipeCache, type RecipeCacheStats } from "./recipe-cache.ts";
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index 05e4ea1..6f972dc 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -2,7 +2,7 @@ import { BASES } from "./bases.ts";
 import { at, clamp, fbm, sphere, vnoise } from "./blocks.ts";
 import { PALETTE, ramp } from "./palette.ts";
 import { colourise, type Shadow, type Sprite, type Tile } from "./sprite.ts";
-import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_DEFAULT_TILE, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
+import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
 export type RecipeParamValues = Readonly<Record<string, string | number | boolean>>;
 export type RecipeWarning = { readonly code: "recipeParamInvalid"; readonly param: string; readonly reason: string };
 export type BakedRecipe = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly warnings: readonly RecipeWarning[] };
@@ -42,9 +42,11 @@ function shadeCell(sh: ArtRecipeShade, mat: string, x: number, y: number, nx: nu
   }
   return [clamp(Math.round(sh.base + (clamp(sphere(clamp(nx, -1, 1), clamp(ny, -1, 1)) + n, 0, 1) - 0.5) * 2 * sh.delta), 0, top), 0];
 }
-export function bakeRecipe(doc: unknown, params?: RecipeParamValues, seed = RECIPE_DEFAULT_SEED, tile: number = RECIPE_DEFAULT_TILE): BakeResult {
+export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): BakeResult {
+  if (typeof tile !== "number" || !Number.isInteger(tile) || tile < 1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };
   const checked = validateArtRecipe(doc);
   if (!checked.ok) return checked;
+  seed = seed === undefined ? RECIPE_DEFAULT_SEED : seed;
   const recipe = checked.recipe, { resolved, warnings } = resolveParams(recipe, params), w = recipe.size.w, h = recipe.size.h, n = w * h;
   const mat: (string | null)[] = Array.from({ length: n }, () => null), step = Array.from({ length: n }, () => -1), sh = Array.from({ length: n }, () => 0), nolin = Array.from({ length: n }, () => false);
   let writes = 0, foot: readonly [number, number] = recipe.foot === undefined ? [Math.floor(w / 2), h - 1] : recipe.foot;
@@ -63,7 +65,7 @@ export function bakeRecipe(doc: unknown, params?: RecipeParamValues, seed = RECI
   const applyOp = (op: ArtRecipeOp): boolean => {
     if (!whenPasses(op.when, resolved)) return true;
     if (op.op === "base") {
-      const make = BASES[op.id], baseTile: Tile = tile === 48 ? 48 : 32;
+      const make = Object.hasOwn(BASES, op.id) ? BASES[op.id] : undefined, baseTile: Tile = tile === 48 ? 48 : 32;
       if (make === undefined) return false;
       const made = make(baseTile), bs = made.sprite;
       foot = recipe.foot === undefined ? bs.foot : foot;
@@ -120,7 +122,7 @@ export function bakeRecipe(doc: unknown, params?: RecipeParamValues, seed = RECI
       for (let i = 0; i < row.length; i++) {
         const ch = row.charAt(i), px = op.x + i, py = op.y + j;
         if (ch === "." || ch === " " || px < 0 || py < 0 || px >= w || py >= h) continue;
-        const cur = at(mat, py * w + px), entry = op.legend[ch];
+        const cur = at(mat, py * w + px), entry = Object.hasOwn(op.legend, ch) ? op.legend[ch] : undefined;
         if (entry === undefined || (keepSet !== null && (cur === null || !keepSet.has(cur)))) continue;
         if (!putPx(px, py, entry.mat, entry.step, 0)) return false;
       }
diff --git a/src/art/recipe-cache.ts b/src/art/recipe-cache.ts
index 1432e9d..eb4f6ee 100644
--- a/src/art/recipe-cache.ts
+++ b/src/art/recipe-cache.ts
@@ -1,8 +1,11 @@
 import { bakeRecipe, canonicalParams, type BakedRecipe, type BakeResult, type RecipeParamValues } from "./recipe-bake.ts";
-import { RECIPE_DEFAULT_SEED, RECIPE_DEFAULT_TILE, validateArtRecipe } from "./recipe-validate.ts";
+import { RECIPE_DEFAULT_SEED, validateArtRecipe } from "./recipe-validate.ts";
+import type { Shadow } from "./sprite.ts";
 export const RECIPE_CACHE_MAX_ENTRIES = 64, RECIPE_CACHE_MAX_BYTES = 8 * 1024 * 1024;
 export type RecipeCacheStats = { readonly hits: number; readonly misses: number; readonly entries: number; readonly bytes: number };
-export type RecipeCache = { getOrBake(ref: string, doc: unknown, params?: RecipeParamValues, seed?: number, tile?: number): BakeResult; stats(): RecipeCacheStats; clear(): void };
+export type RecipeCache = { getOrBake(ref: string, doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): BakeResult; stats(): RecipeCacheStats; clear(): void };
+const cloneShadow = (s: Shadow): Shadow => (s[0] === "e" ? ["e", s[1], s[2], s[3], s[4]] : ["p", s[1].map(([x, y]) => [x, y] as const)]);
+const cloneBaked = (b: BakedRecipe): BakedRecipe => ({ w: b.w, h: b.h, rgba: new Uint8Array(b.rgba), foot: [b.foot[0], b.foot[1]], k: b.k, shadow: b.shadow.map(cloneShadow), warnings: b.warnings.map((w) => ({ ...w })) });
 export function createRecipeCache(maxEntries = RECIPE_CACHE_MAX_ENTRIES, maxBytes = RECIPE_CACHE_MAX_BYTES): RecipeCache {
   const store = new Map<string, BakedRecipe>();
   let bytes = 0, hits = 0, misses = 0;
@@ -14,7 +17,9 @@ export function createRecipeCache(maxEntries = RECIPE_CACHE_MAX_ENTRIES, maxByte
     bytes -= prev === undefined ? 0 : prev.rgba.byteLength;
   };
   return {
-    getOrBake(ref, doc, params, seed = RECIPE_DEFAULT_SEED, tile = RECIPE_DEFAULT_TILE): BakeResult {
+    getOrBake(ref, doc, params, seed, tile): BakeResult {
+      if (typeof tile !== "number" || !Number.isInteger(tile) || tile < 1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };
+      seed = seed === undefined ? RECIPE_DEFAULT_SEED : seed;
       const checked = validateArtRecipe(doc);
       if (!checked.ok) return checked;
       const key = JSON.stringify([ref, canonicalParams(checked.recipe, params), seed, tile]), got = store.get(key);
@@ -22,7 +27,7 @@ export function createRecipeCache(maxEntries = RECIPE_CACHE_MAX_ENTRIES, maxByte
         hits += 1;
         store.delete(key);
         store.set(key, got);
-        return { ok: true, baked: got };
+        return { ok: true, baked: cloneBaked(got) };
       }
       misses += 1;
       const res = bakeRecipe(checked.recipe, params, seed, tile);
@@ -33,7 +38,7 @@ export function createRecipeCache(maxEntries = RECIPE_CACHE_MAX_ENTRIES, maxByte
         store.set(key, res.baked);
         bytes += sz;
       }
-      return res;
+      return { ok: true, baked: cloneBaked(res.baked) };
     },
     stats: (): RecipeCacheStats => ({ hits, misses, entries: store.size, bytes }),
     clear(): void {
diff --git a/src/art/recipe-validate.ts b/src/art/recipe-validate.ts
index 3fa7459..b6019a9 100644
--- a/src/art/recipe-validate.ts
+++ b/src/art/recipe-validate.ts
@@ -7,25 +7,48 @@ export type ArtRecipeNoise = { readonly kind: "vnoise" | "fbm"; readonly scale:
 export type ArtRecipeShade = ({ readonly kind: "flat"; readonly step: number } | { readonly kind: "flat"; readonly shade: number } | { readonly kind: "sphere"; readonly cx?: number; readonly cy?: number; readonly r?: number } | { readonly kind: "lightShift"; readonly base: number; readonly delta: number }) & { readonly noise?: ArtRecipeNoise };
 export type ArtRecipeOp = ({ readonly op: "base"; readonly id: string } | { readonly op: "put"; readonly points: readonly (readonly [number, number])[]; readonly mat: string; readonly step?: number; readonly shade?: number } | { readonly op: "rect"; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly mat: string; readonly shade: ArtRecipeShade } | { readonly op: "ellipse"; readonly cx: number; readonly cy: number; readonly rx: number; readonly ry: number; readonly mat: string; readonly shade: ArtRecipeShade } | { readonly op: "stamp"; readonly x: number; readonly y: number; readonly mat: string; readonly rows: readonly string[]; readonly flip?: boolean; readonly shift?: number } | { readonly op: "place"; readonly x: number; readonly y: number; readonly rows: readonly string[]; readonly legend: Readonly<Record<string, { readonly mat: string; readonly step: number }>>; readonly keep?: readonly string[] }) & { readonly when?: ArtRecipeWhen };
 export type ArtRecipe = { readonly kind: "art-recipe"; readonly formatVersion: 1; readonly id: string; readonly version: number; readonly name: string; readonly size: { readonly w: number; readonly h: number }; readonly foot?: readonly [number, number]; readonly k?: number; readonly footprint?: readonly [number, number]; readonly params?: Readonly<Record<string, ArtRecipeParam>>; readonly ops: readonly ArtRecipeOp[]; readonly shadow?: readonly Shadow[] };
-export type RecipeFail = { readonly ok: false; readonly code: "recipeInvalid" | "recipeOverBudget"; readonly reason: string };
+export type RecipeFail = { readonly ok: false; readonly code: "recipeInvalid" | "recipeOverBudget" | "invalidValue"; readonly reason: string };
 export type RecipeCheck = { readonly ok: true; readonly recipe: ArtRecipe } | RecipeFail;
 export const RECIPE_MAX_DIM = 256, RECIPE_MAX_OPS = 256, RECIPE_MAX_PARAMS = 16, RECIPE_MAX_WRITES = 262144;
-export const RECIPE_DEFAULT_K = 1, RECIPE_DEFAULT_SEED = 0, RECIPE_DEFAULT_TILE = 32, RECIPE_DEFAULT_OCTAVES = 4, RECIPE_DEFAULT_SALT = 0;
+export const RECIPE_DEFAULT_K = 1, RECIPE_DEFAULT_SEED = 0, RECIPE_DEFAULT_OCTAVES = 4, RECIPE_DEFAULT_SALT = 0;
 const ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
+const DOC_KEYS = new Set(["kind", "formatVersion", "id", "version", "name", "size", "foot", "k", "footprint", "params", "ops", "shadow"]);
+const SIZE_KEYS = new Set(["w", "h"]);
+const INT_PARAM_KEYS = new Set(["type", "default", "min", "max"]);
+const SIMPLE_PARAM_KEYS = new Set(["type", "default"]);
+const WHEN_KEYS = new Set(["param", "gte", "lte", "eq"]);
+const NOISE_KEYS = new Set(["kind", "scale", "amp", "octaves", "salt"]);
+const LEGEND_KEYS = new Set(["mat", "step"]);
+const SHADE_KEYS: Readonly<Record<string, ReadonlySet<string>>> = {
+  flat: new Set(["kind", "step", "shade", "noise"]),
+  sphere: new Set(["kind", "cx", "cy", "r", "noise"]),
+  lightShift: new Set(["kind", "base", "delta", "noise"]),
+};
+const OP_KEYS: Readonly<Record<string, ReadonlySet<string>>> = {
+  base: new Set(["op", "id", "when"]),
+  put: new Set(["op", "points", "mat", "step", "shade", "when"]),
+  rect: new Set(["op", "x", "y", "w", "h", "mat", "shade", "when"]),
+  ellipse: new Set(["op", "cx", "cy", "rx", "ry", "mat", "shade", "when"]),
+  stamp: new Set(["op", "x", "y", "mat", "rows", "flip", "shift", "when"]),
+  place: new Set(["op", "x", "y", "rows", "legend", "keep", "when"]),
+};
+const onlyKeys = (o: Record<string, unknown>, allowed: ReadonlySet<string>): boolean => Object.keys(o).every((k) => allowed.has(k));
 const isRec = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
 const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
 const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
 const isPair = (v: unknown, fn: (n: unknown) => boolean): boolean => Array.isArray(v) && v.length === 2 && fn(v[0]) && fn(v[1]);
 const fail = (reason: string, code: "recipeInvalid" | "recipeOverBudget" = "recipeInvalid"): RecipeFail => ({ ok: false, code, reason });
 const rampLen = (m: unknown): number => {
-  const r = typeof m === "string" ? PALETTE.ramps[m] : undefined;
+  const r = typeof m === "string" && Object.hasOwn(PALETTE.ramps, m) ? PALETTE.ramps[m] : undefined;
   return r === undefined ? -1 : r.length;
 };
 const goodStep = (m: string, s: unknown): boolean => isInt(s) && s >= 0 && s < rampLen(m);
 function checkShade(s: unknown, mat: string): string | null {
-  if (!isRec(s)) return "shade must be object";
+  if (!isRec(s) || typeof s.kind !== "string") return "shade must be object";
+  const sk = Object.hasOwn(SHADE_KEYS, s.kind) ? SHADE_KEYS[s.kind] : undefined;
+  if (sk === undefined || !onlyKeys(s, sk)) return "bad shade";
   const n = s.noise;
-  if (n !== undefined && (!isRec(n) || (n.kind !== "vnoise" && n.kind !== "fbm") || !isNum(n.scale) || n.scale <= 0 || !isNum(n.amp) || (n.octaves !== undefined && (!isInt(n.octaves) || n.octaves < 1 || n.octaves > 8)) || (n.salt !== undefined && !isInt(n.salt)))) return "bad noise";
+  if (n !== undefined && (!isRec(n) || !onlyKeys(n, NOISE_KEYS) || (n.kind !== "vnoise" && n.kind !== "fbm") || !isNum(n.scale) || n.scale <= 0 || !isNum(n.amp) || (n.octaves !== undefined && (!isInt(n.octaves) || n.octaves < 1 || n.octaves > 8)) || (n.salt !== undefined && !isInt(n.salt)))) return "bad noise";
   if (s.kind === "flat") {
     const hs = s.step !== undefined, hv = s.shade !== undefined;
     if (hs === hv) return "flat needs step or shade";
@@ -42,20 +65,23 @@ function checkParams(raw: unknown): RecipeFail | null {
   for (const k of keys) {
     const p = raw[k];
     if (!isRec(p)) return fail(`param "${k}" must be object`);
-    if (p.type === "ramp" && rampLen(p.default) < 0) return fail(`param "${k}" bad ramp`);
-    if (p.type === "bool" && typeof p.default !== "boolean") return fail(`param "${k}" bad bool`);
+    if (p.type === "ramp" && (!onlyKeys(p, SIMPLE_PARAM_KEYS) || rampLen(p.default) < 0)) return fail(`param "${k}" bad ramp`);
+    if (p.type === "bool" && (!onlyKeys(p, SIMPLE_PARAM_KEYS) || typeof p.default !== "boolean")) return fail(`param "${k}" bad bool`);
     if (p.type === "int") {
-      if (!isInt(p.default) || (p.min !== undefined && !isInt(p.min)) || (p.max !== undefined && !isInt(p.max))) return fail(`param "${k}" bad int`);
+      if (!onlyKeys(p, INT_PARAM_KEYS) || !isInt(p.default) || (p.min !== undefined && !isInt(p.min)) || (p.max !== undefined && !isInt(p.max))) return fail(`param "${k}" bad int`);
       if ((p.min !== undefined && p.max !== undefined && p.min > p.max) || (p.min !== undefined && p.default < p.min) || (p.max !== undefined && p.default > p.max)) return fail(`param "${k}" int range`);
     }
     if (p.type !== "ramp" && p.type !== "int" && p.type !== "bool") return fail(`param "${k}" unknown type`);
   }
   return null;
 }
-function checkOp(o: unknown, i: number): string | null {
+function checkOp(o: unknown, i: number, paramKeys: ReadonlySet<string>): string | null {
   if (!isRec(o) || typeof o.op !== "string") return `op[${i}] invalid`;
+  const ok = Object.hasOwn(OP_KEYS, o.op) ? OP_KEYS[o.op] : undefined;
+  if (ok === undefined) return `op[${i}] unknown op "${o.op}"`;
+  if (!onlyKeys(o, ok)) return `op[${i}] unknown key`;
   const w = o.when;
-  if (w !== undefined && (!isRec(w) || typeof w.param !== "string" || w.param.length === 0 || (w.gte !== undefined && !isNum(w.gte)) || (w.lte !== undefined && !isNum(w.lte)) || (w.eq !== undefined && typeof w.eq !== "string" && typeof w.eq !== "number" && typeof w.eq !== "boolean"))) return `op[${i}] bad when`;
+  if (w !== undefined && (!isRec(w) || !onlyKeys(w, WHEN_KEYS) || typeof w.param !== "string" || !paramKeys.has(w.param) || (w.gte !== undefined && !isNum(w.gte)) || (w.lte !== undefined && !isNum(w.lte)) || (w.eq !== undefined && typeof w.eq !== "string" && typeof w.eq !== "number" && typeof w.eq !== "boolean"))) return `op[${i}] bad when`;
   if (o.op === "base") return i !== 0 ? "base only allowed at ops[0]" : typeof o.id === "string" && Object.hasOwn(BASES, o.id) ? null : `unknown base "${String(o.id)}"`;
   if (o.op === "put") {
     if (rampLen(o.mat) < 0 || !Array.isArray(o.points) || !o.points.every((pt) => isPair(pt, isInt))) return `op[${i}] bad put`;
@@ -73,26 +99,24 @@ function checkOp(o: unknown, i: number): string | null {
     }
     return null;
   }
-  if (o.op === "place") {
-    if (!isInt(o.x) || !isInt(o.y) || !Array.isArray(o.rows) || o.rows.length === 0 || !o.rows.every((r) => typeof r === "string") || !isRec(o.legend)) return `op[${i}] bad place`;
-    if (o.keep !== undefined && (!Array.isArray(o.keep) || !o.keep.every((m) => rampLen(m) >= 0))) return `op[${i}] bad place keep`;
-    for (const [k, v] of Object.entries(o.legend)) {
-      if (!isRec(v) || rampLen(v.mat) < 0 || !goodStep(v.mat as string, v.step)) return `op[${i}] bad legend "${k}"`;
-    }
-    for (const r of o.rows as string[]) {
-      for (const ch of r) {
-        if (ch !== "." && ch !== " " && !Object.hasOwn(o.legend, ch)) return `op[${i}] unknown legend "${ch}"`;
-      }
+  if (!isInt(o.x) || !isInt(o.y) || !Array.isArray(o.rows) || o.rows.length === 0 || !o.rows.every((r) => typeof r === "string") || !isRec(o.legend)) return `op[${i}] bad place`;
+  if (o.keep !== undefined && (!Array.isArray(o.keep) || !o.keep.every((m) => rampLen(m) >= 0))) return `op[${i}] bad place keep`;
+  for (const [k, v] of Object.entries(o.legend)) {
+    if (!isRec(v) || !onlyKeys(v, LEGEND_KEYS) || rampLen(v.mat) < 0 || !goodStep(v.mat as string, v.step)) return `op[${i}] bad legend "${k}"`;
+  }
+  for (const r of o.rows as string[]) {
+    for (const ch of r) {
+      if (ch !== "." && ch !== " " && !Object.hasOwn(o.legend, ch)) return `op[${i}] unknown legend "${ch}"`;
     }
-    return null;
   }
-  return `op[${i}] unknown op "${o.op}"`;
+  return null;
 }
 export function validateArtRecipe(doc: unknown): RecipeCheck {
   if (!isRec(doc) || doc.kind !== "art-recipe") return fail("kind must be art-recipe");
+  if (!onlyKeys(doc, DOC_KEYS)) return fail("unknown key");
   if (!isInt(doc.formatVersion) || doc.formatVersion !== 1) return fail("formatVersion must be integer 1");
   if (typeof doc.id !== "string" || !ID_RE.test(doc.id) || !isInt(doc.version) || doc.version < 1 || typeof doc.name !== "string" || doc.name.length < 1 || doc.name.length > 40) return fail("invalid header");
-  if (!isRec(doc.size) || !isInt(doc.size.w) || !isInt(doc.size.h) || doc.size.w < 1 || doc.size.h < 1) return fail("invalid size");
+  if (!isRec(doc.size) || !onlyKeys(doc.size, SIZE_KEYS) || !isInt(doc.size.w) || !isInt(doc.size.h) || doc.size.w < 1 || doc.size.h < 1) return fail("invalid size");
   if (doc.size.w > RECIPE_MAX_DIM || doc.size.h > RECIPE_MAX_DIM) return fail("size exceeds 256", "recipeOverBudget");
   if ((doc.foot !== undefined && !isPair(doc.foot, isInt)) || (doc.k !== undefined && (!isNum(doc.k) || doc.k <= 0)) || (doc.footprint !== undefined && !isPair(doc.footprint, (n) => isInt(n) && n >= 1))) return fail("invalid metrics");
   const pe = checkParams(doc.params);
@@ -100,8 +124,9 @@ export function validateArtRecipe(doc: unknown): RecipeCheck {
   if (doc.shadow !== undefined && (!Array.isArray(doc.shadow) || !doc.shadow.every((s) => Array.isArray(s) && ((s[0] === "e" && s.length === 5 && s.slice(1).every(isNum)) || (s[0] === "p" && s.length === 2 && Array.isArray(s[1]) && s[1].length >= 3 && s[1].every((pt) => isPair(pt, isNum))))))) return fail("invalid shadow");
   if (!Array.isArray(doc.ops) || doc.ops.length === 0) return fail("ops must be non-empty array");
   if (doc.ops.length > RECIPE_MAX_OPS) return fail("too many ops", "recipeOverBudget");
+  const paramKeys = new Set(isRec(doc.params) ? Object.keys(doc.params) : []);
   for (let i = 0; i < doc.ops.length; i++) {
-    const oe = checkOp(doc.ops[i], i);
+    const oe = checkOp(doc.ops[i], i, paramKeys);
     if (oe !== null) return fail(oe);
   }
   return { ok: true, recipe: doc as ArtRecipe };
diff --git a/src/project/read/index.ts b/src/project/read/index.ts
index 41279c2..c83a2e2 100644
--- a/src/project/read/index.ts
+++ b/src/project/read/index.ts
@@ -9,3 +9,4 @@ export { readSetup, readStageOverrides } from "./setups.ts";
 export { readUnit } from "./unit.ts";
 export { DEFAULT_DOC_LIMITS, DOC_CEILINGS, type DocLimits } from "./limits.ts";
 export { EFFECT_ANSWERS, readEffect, type EffectDoc } from "./effect.ts";
+export { isUnsafeRef, readRecipeDoc, RECIPE_DEFAULT_SEED, RECIPE_FILE_RE, RECIPE_ID_RE, RECIPE_MAX_DIM, RECIPE_MAX_FILE_BYTES, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_PROJECT, RECIPE_MAX_SEED, RECIPE_MIN_SEED, RECIPE_REF_RE, recipePathOf, resolveRecipeTile, type RecipeDocFail, type RecipeDocResult } from "./recipe.ts";
diff --git a/src/project/read/recipe.ts b/src/project/read/recipe.ts
new file mode 100644
index 0000000..cdb27b8
--- /dev/null
+++ b/src/project/read/recipe.ts
@@ -0,0 +1,141 @@
+import type { Doc } from "../load/types.ts";
+import { TILE_SIZE_DEFAULT } from "./placed.ts";
+
+type Obj = Record<string, unknown>;
+export const RECIPE_ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
+export const RECIPE_REF_RE = /^[a-z0-9][a-z0-9_-]{0,47}@[1-9][0-9]*$/;
+export const RECIPE_FILE_RE = /^recipes\/([a-z0-9][a-z0-9_-]{0,47})@([1-9][0-9]*)\.json$/;
+export const RECIPE_MAX_DIM = 256;
+export const RECIPE_MAX_OPS = 256;
+export const RECIPE_MAX_PARAMS = 16;
+export const RECIPE_MAX_FILE_BYTES = 65536;
+export const RECIPE_MAX_PROJECT = 256;
+export const RECIPE_DEFAULT_SEED = 0;
+/** DSK 18 Dec: objects[].recipe.seed is uint32, matching the §6.2 terrain seed. */
+export const RECIPE_MIN_SEED = 0;
+export const RECIPE_MAX_SEED = 4294967295;
+export type RecipeDocFail = { readonly ok: false; readonly code: "recipeInvalid" | "recipeOverBudget"; readonly reason: string; readonly needsMigration?: boolean };
+export type RecipeDocResult = { readonly ok: true; readonly ref: string; readonly doc: Doc } | RecipeDocFail;
+
+const DOC_KEYS = new Set(["kind", "formatVersion", "id", "version", "name", "size", "foot", "k", "footprint", "params", "ops", "shadow"]);
+const SIZE_KEYS = new Set(["w", "h"]);
+const INT_PARAM_KEYS = new Set(["type", "default", "min", "max"]);
+const SIMPLE_PARAM_KEYS = new Set(["type", "default"]);
+const WHEN_KEYS = new Set(["param", "gte", "lte", "eq"]);
+const NOISE_KEYS = new Set(["kind", "scale", "amp", "octaves", "salt"]);
+const LEGEND_KEYS = new Set(["mat", "step"]);
+const SHADE_KEYS: Readonly<Record<string, ReadonlySet<string>>> = {
+  flat: new Set(["kind", "step", "shade", "noise"]),
+  sphere: new Set(["kind", "cx", "cy", "r", "noise"]),
+  lightShift: new Set(["kind", "base", "delta", "noise"]),
+};
+const OP_KEYS: Readonly<Record<string, ReadonlySet<string>>> = {
+  base: new Set(["op", "id", "when"]),
+  put: new Set(["op", "points", "mat", "step", "shade", "when"]),
+  rect: new Set(["op", "x", "y", "w", "h", "mat", "shade", "when"]),
+  ellipse: new Set(["op", "cx", "cy", "rx", "ry", "mat", "shade", "when"]),
+  stamp: new Set(["op", "x", "y", "mat", "rows", "flip", "shift", "when"]),
+  place: new Set(["op", "x", "y", "rows", "legend", "keep", "when"]),
+};
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
+const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
+const isPair = (v: unknown, fn: (n: unknown) => boolean): boolean => Array.isArray(v) && v.length === 2 && fn(v[0]) && fn(v[1]);
+const onlyKeys = (o: Obj, allowed: ReadonlySet<string>): boolean => Object.keys(o).every((k) => allowed.has(k));
+const fail = (reason: string, code: "recipeInvalid" | "recipeOverBudget" = "recipeInvalid", needsMigration?: boolean): RecipeDocFail => (needsMigration ? { ok: false, code, reason, needsMigration } : { ok: false, code, reason });
+const side = (v: unknown): number | null => (isInt(v) && v >= 1 ? v : null);
+
+/** True when ref contains path separators, parent traversal, or an absolute-path prefix. */
+export function isUnsafeRef(ref: string): boolean {
+  return ref.includes("/") || ref.includes("\\") || ref.includes("..") || ref.startsWith("~") || /^[A-Za-z]:/.test(ref);
+}
+
+/** Strictly resolves a recipe ref "<id>@<version>" to "recipes/<id>@<version>.json", or null if malformed or unsafe. */
+export function recipePathOf(ref: unknown): string | null {
+  if (typeof ref !== "string" || isUnsafeRef(ref) || !RECIPE_REF_RE.test(ref)) return null;
+  return `recipes/${ref}.json`;
+}
+
+/** Bake tile from the project's tile size: map.tile (min(w, h)), else settings.tileSize, else TILE_SIZE_DEFAULT (16, r42 D1), the same chain nudge uses. */
+export function resolveRecipeTile(map: unknown, settings: unknown): number {
+  const tile = isObj(map) && isObj(map["tile"]) ? map["tile"] : {};
+  const w = side(tile["w"]);
+  const h = side(tile["h"]);
+  if (w !== null && h !== null) return Math.min(w, h);
+  const s = isObj(settings) ? side(settings["tileSize"]) : null;
+  return s === null ? TILE_SIZE_DEFAULT : s;
+}
+
+function checkShade(s: unknown): string | null {
+  if (!isObj(s) || typeof s["kind"] !== "string") return "shade must be object";
+  const sk = Object.hasOwn(SHADE_KEYS, s["kind"]) ? SHADE_KEYS[s["kind"]] : undefined;
+  if (sk === undefined || !onlyKeys(s, sk)) return "bad shade";
+  const n = s["noise"];
+  if (n !== undefined && (!isObj(n) || !onlyKeys(n, NOISE_KEYS) || (n["kind"] !== "vnoise" && n["kind"] !== "fbm") || !isNum(n["scale"]) || n["scale"] <= 0 || !isNum(n["amp"]) || (n["octaves"] !== undefined && (!isInt(n["octaves"]) || n["octaves"] < 1 || n["octaves"] > 8)) || (n["salt"] !== undefined && !isInt(n["salt"])))) return "bad noise";
+  if (s["kind"] === "flat") {
+    const hs = s["step"] !== undefined;
+    const hv = s["shade"] !== undefined;
+    if (hs === hv) return "flat needs step or shade";
+    return hs ? (isInt(s["step"]) && s["step"] >= 0 ? null : "bad flat step") : (isNum(s["shade"]) && s["shade"] >= 0 && s["shade"] <= 1 ? null : "bad flat shade");
+  }
+  if (s["kind"] === "sphere") return (s["cx"] === undefined || isNum(s["cx"])) && (s["cy"] === undefined || isNum(s["cy"])) && (s["r"] === undefined || (isNum(s["r"]) && s["r"] > 0)) ? null : "bad sphere";
+  return s["kind"] === "lightShift" && isInt(s["base"]) && isInt(s["delta"]) ? null : "bad shade";
+}
+
+function checkOp(o: unknown, i: number, paramKeys: ReadonlySet<string>): string | null {
+  if (!isObj(o) || typeof o["op"] !== "string") return `op[${i}] invalid`;
+  const ok = Object.hasOwn(OP_KEYS, o["op"]) ? OP_KEYS[o["op"]] : undefined;
+  if (ok === undefined) return `op[${i}] unknown op`;
+  if (!onlyKeys(o, ok)) return `op[${i}] unknown key`;
+  const w = o["when"];
+  if (w !== undefined && (!isObj(w) || !onlyKeys(w, WHEN_KEYS) || typeof w["param"] !== "string" || !paramKeys.has(w["param"]) || (w["gte"] !== undefined && !isNum(w["gte"])) || (w["lte"] !== undefined && !isNum(w["lte"])) || (w["eq"] !== undefined && typeof w["eq"] !== "string" && typeof w["eq"] !== "number" && typeof w["eq"] !== "boolean"))) return `op[${i}] bad when`;
+  if (o["op"] === "base") return i !== 0 ? "base only at ops[0]" : typeof o["id"] === "string" && o["id"].length > 0 ? null : "bad base";
+  if (o["op"] === "put") return typeof o["mat"] === "string" && o["mat"].length > 0 && Array.isArray(o["points"]) && o["points"].every((pt) => isPair(pt, isInt)) && (o["step"] === undefined || (isInt(o["step"]) && o["step"] >= 0)) && (o["shade"] === undefined || (isNum(o["shade"]) && o["shade"] >= 0 && o["shade"] <= 1)) ? null : `op[${i}] bad put`;
+  if (o["op"] === "rect") return typeof o["mat"] === "string" && o["mat"].length > 0 && isInt(o["x"]) && isInt(o["y"]) && isInt(o["w"]) && isInt(o["h"]) && o["w"] >= 1 && o["h"] >= 1 ? checkShade(o["shade"]) : `op[${i}] bad rect`;
+  if (o["op"] === "ellipse") return typeof o["mat"] === "string" && o["mat"].length > 0 && isNum(o["cx"]) && isNum(o["cy"]) && isNum(o["rx"]) && isNum(o["ry"]) && o["rx"] > 0 && o["ry"] > 0 ? checkShade(o["shade"]) : `op[${i}] bad ellipse`;
+  if (o["op"] === "stamp") return typeof o["mat"] === "string" && o["mat"].length > 0 && isInt(o["x"]) && isInt(o["y"]) && Array.isArray(o["rows"]) && o["rows"].length > 0 && o["rows"].every((r) => typeof r === "string") && (o["flip"] === undefined || typeof o["flip"] === "boolean") && (o["shift"] === undefined || isInt(o["shift"])) ? null : `op[${i}] bad stamp`;
+  if (!isInt(o["x"]) || !isInt(o["y"]) || !Array.isArray(o["rows"]) || o["rows"].length === 0 || !o["rows"].every((r) => typeof r === "string") || !isObj(o["legend"])) return `op[${i}] bad place`;
+  if (o["keep"] !== undefined && (!Array.isArray(o["keep"]) || !o["keep"].every((m) => typeof m === "string" && m.length > 0))) return `op[${i}] bad keep`;
+  for (const v of Object.values(o["legend"])) {
+    if (!isObj(v) || !onlyKeys(v, LEGEND_KEYS) || typeof v["mat"] !== "string" || v["mat"].length === 0 || !isInt(v["step"]) || v["step"] < 0) return `op[${i}] bad legend`;
+  }
+  return null;
+}
+
+/** Validates one art-recipe v1 JSON document strictly (unknown keys, undeclared when.param, caps, optional filename match). */
+export function readRecipeDoc(doc: unknown, expectedId?: string, expectedVersion?: number): RecipeDocResult {
+  if (!isObj(doc) || doc["kind"] !== "art-recipe") return fail("kind must be art-recipe");
+  if (!onlyKeys(doc, DOC_KEYS)) return fail("unknown key");
+  if (!isInt(doc["formatVersion"])) return fail("formatVersion must be integer");
+  if (doc["formatVersion"] !== 1) return fail("formatVersion must be 1", "recipeInvalid", true);
+  if (typeof doc["id"] !== "string" || !RECIPE_ID_RE.test(doc["id"]) || !isInt(doc["version"]) || doc["version"] < 1 || typeof doc["name"] !== "string" || doc["name"].length < 1 || doc["name"].length > 40) return fail("invalid header");
+  if ((expectedId !== undefined && doc["id"] !== expectedId) || (expectedVersion !== undefined && doc["version"] !== expectedVersion)) return fail("filename mismatch");
+  if (!isObj(doc["size"]) || !onlyKeys(doc["size"], SIZE_KEYS) || !isInt(doc["size"]["w"]) || !isInt(doc["size"]["h"]) || doc["size"]["w"] < 1 || doc["size"]["h"] < 1) return fail("invalid size");
+  if (doc["size"]["w"] > RECIPE_MAX_DIM || doc["size"]["h"] > RECIPE_MAX_DIM) return fail("size exceeds 256", "recipeOverBudget");
+  if ((doc["foot"] !== undefined && !isPair(doc["foot"], isInt)) || (doc["k"] !== undefined && (!isNum(doc["k"]) || doc["k"] <= 0)) || (doc["footprint"] !== undefined && !isPair(doc["footprint"], (n) => isInt(n) && n >= 1))) return fail("invalid metrics");
+  if (doc["shadow"] !== undefined && (!Array.isArray(doc["shadow"]) || !doc["shadow"].every((s) => Array.isArray(s) && ((s[0] === "e" && s.length === 5 && s.slice(1).every(isNum) && (s[3] as number) > 0 && (s[4] as number) > 0) || (s[0] === "p" && s.length === 2 && Array.isArray(s[1]) && s[1].length >= 3 && s[1].every((pt) => isPair(pt, isNum))))))) return fail("invalid shadow");
+  const paramKeys = new Set<string>();
+  if (doc["params"] !== undefined) {
+    if (!isObj(doc["params"])) return fail("params must be object");
+    const keys = Object.keys(doc["params"]);
+    if (keys.length > RECIPE_MAX_PARAMS) return fail("too many params", "recipeOverBudget");
+    for (const k of keys) {
+      const p = doc["params"][k];
+      if (!isObj(p)) return fail(`param "${k}" invalid`);
+      if (p["type"] === "ramp" && (!onlyKeys(p, SIMPLE_PARAM_KEYS) || typeof p["default"] !== "string" || p["default"].length === 0)) return fail(`param "${k}" bad ramp`);
+      else if (p["type"] === "bool" && (!onlyKeys(p, SIMPLE_PARAM_KEYS) || typeof p["default"] !== "boolean")) return fail(`param "${k}" bad bool`);
+      else if (p["type"] === "int") {
+        if (!onlyKeys(p, INT_PARAM_KEYS) || !isInt(p["default"]) || (p["min"] !== undefined && !isInt(p["min"])) || (p["max"] !== undefined && !isInt(p["max"])) || (isInt(p["min"]) && isInt(p["max"]) && p["min"] > p["max"]) || (isInt(p["min"]) && p["default"] < p["min"]) || (isInt(p["max"]) && p["default"] > p["max"])) return fail(`param "${k}" bad int`);
+      } else if (p["type"] !== "ramp" && p["type"] !== "bool") return fail(`param "${k}" unknown type`);
+      paramKeys.add(k);
+    }
+  }
+  if (!Array.isArray(doc["ops"]) || doc["ops"].length === 0) return fail("ops must be non-empty");
+  if (doc["ops"].length > RECIPE_MAX_OPS) return fail("too many ops", "recipeOverBudget");
+  for (let i = 0; i < doc["ops"].length; i++) {
+    const oe = checkOp(doc["ops"][i], i, paramKeys);
+    if (oe !== null) return fail(oe);
+  }
+  if (new TextEncoder().encode(JSON.stringify(doc)).byteLength > RECIPE_MAX_FILE_BYTES) return fail("file exceeds 64 KiB", "recipeOverBudget");
+  return { ok: true, ref: `${doc["id"]}@${doc["version"]}`, doc };
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 08507bb..93aa9a4 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1409
+1415
diff --git a/tests/art/re1b-recipe.test.ts b/tests/art/re1b-recipe.test.ts
index 67775d2..83406fa 100644
--- a/tests/art/re1b-recipe.test.ts
+++ b/tests/art/re1b-recipe.test.ts
@@ -54,7 +54,7 @@ test("RE1b interpreter: ops, when gate, keep mask, clipping, noise determinism/s
   assert.deepEqual(warned.baked.warnings.map((w) => [w.code, w.param]), [["recipeParamInvalid", "bogus"], ["recipeParamInvalid", "lvl"]]);
   assert.deepEqual(warned.baked.rgba, a.baked.rgba);
   const huge: ArtRecipe = { kind: "art-recipe", formatVersion: 1, id: "big", version: 1, name: "Big", size: { w: 256, h: 256 }, ops: Array.from({ length: 5 }, () => ({ op: "rect", x: 0, y: 0, w: 256, h: 256, mat: "stone", shade: { kind: "flat", step: 2 } })) };
-  const over = bakeRecipe(huge);
+  const over = bakeRecipe(huge, undefined, undefined, 32);
   assert.equal(over.ok ? "ok" : over.code, "recipeOverBudget");
 });
 test("RE1b moss-crate sample: bakes deterministically at tile 32 to pinned sha256 with crate shadow and foot", () => {
@@ -85,7 +85,7 @@ test("RE1b bounded LRU cache: canonicalParams, seed/tile keying, hit/miss, count
   assert.ok(byteCap.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 1 }, 1, 32).ok);
   assert.deepEqual([byteCap.stats().entries, byteCap.stats().bytes], [1, 19 * 27 * 4]);
 });
-const HUGE_SCRIPT = 'import { bakeRecipe } from "./src/art/index.ts"; const head = { kind: "art-recipe", formatVersion: 1, id: "huge", version: 1, name: "Huge", size: { w: 19, h: 27 } }, shade = { kind: "flat", step: 1 }, out = {}, t0 = performance.now(); for (const [k, op] of Object.entries({ ellipse: { op: "ellipse", cx: 5, cy: 5, rx: 1e9, ry: 1e9, mat: "leaf", shade }, full: { op: "rect", x: 0, y: 0, w: 19, h: 27, mat: "leaf", shade }, rect: { op: "rect", x: 0, y: 3, w: 1e8, h: 2, mat: "leaf", shade }, row: { op: "rect", x: 0, y: 3, w: 19, h: 2, mat: "leaf", shade } })) { const a = bakeRecipe({ ...head, ops: [op] }), b = bakeRecipe({ ...head, ops: [op] }); out[k] = a.ok && b.ok ? Buffer.from(a.baked.rgba).toString("hex") + (Buffer.from(a.baked.rgba).equals(Buffer.from(b.baked.rgba)) ? "" : "!") : "fail"; } console.log(JSON.stringify({ ...out, ms: performance.now() - t0 }));';
+const HUGE_SCRIPT = 'import { bakeRecipe } from "./src/art/index.ts"; const head = { kind: "art-recipe", formatVersion: 1, id: "huge", version: 1, name: "Huge", size: { w: 19, h: 27 } }, shade = { kind: "flat", step: 1 }, out = {}, t0 = performance.now(); for (const [k, op] of Object.entries({ ellipse: { op: "ellipse", cx: 5, cy: 5, rx: 1e9, ry: 1e9, mat: "leaf", shade }, full: { op: "rect", x: 0, y: 0, w: 19, h: 27, mat: "leaf", shade }, rect: { op: "rect", x: 0, y: 3, w: 1e8, h: 2, mat: "leaf", shade }, row: { op: "rect", x: 0, y: 3, w: 19, h: 2, mat: "leaf", shade } })) { const a = bakeRecipe({ ...head, ops: [op] }, undefined, undefined, 32), b = bakeRecipe({ ...head, ops: [op] }, undefined, undefined, 32); out[k] = a.ok && b.ok ? Buffer.from(a.baked.rgba).toString("hex") + (Buffer.from(a.baked.rgba).equals(Buffer.from(b.baked.rgba)) ? "" : "!") : "fail"; } console.log(JSON.stringify({ ...out, ms: performance.now() - t0 }));';
 test("RE1b bounded work: an ellipse with rx=ry=1e9 and a rect 1e8 wide bake in well under a second, deterministically", () => {
   const run = spawnSync(process.execPath, ["--input-type=module", "-e", HUGE_SCRIPT], { encoding: "utf8", timeout: 5000, killSignal: "SIGKILL" });
   assert.equal(run.status, 0, "huge off-canvas ellipse and rect must finish (child killed or failed otherwise)");
diff --git a/tests/art/re1c1-cache.test.ts b/tests/art/re1c1-cache.test.ts
new file mode 100644
index 0000000..a31cbf9
--- /dev/null
+++ b/tests/art/re1c1-cache.test.ts
@@ -0,0 +1,85 @@
+import assert from "node:assert/strict";
+import { test } from "node:test";
+import { bakeRecipe, createRecipeCache, validateArtRecipe } from "../../src/art/index.ts";
+
+const SAMPLE = {
+  kind: "art-recipe",
+  formatVersion: 1,
+  id: "moss-crate",
+  version: 1,
+  name: "Moss Crate",
+  size: { w: 19, h: 27 },
+  params: { moss: { type: "int", default: 1, min: 0, max: 3 } },
+  shadow: [["e", 0, 1, 7, 3]],
+  ops: [
+    { op: "base", id: "crate" },
+    { op: "put", points: [[3, 3]], mat: "leaf", step: 2, when: { param: "moss", gte: 1 } },
+  ],
+};
+
+test("RE1c1 cache read-only: mutating a returned bake on miss or hit never alters cached hits", () => {
+  const cache = createRecipeCache();
+  const first = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 99 }, 0, 32);
+  assert.equal(first.ok, true);
+  if (!first.ok) return;
+  const origRgba = Uint8Array.from(first.baked.rgba);
+  const origFoot = [...first.baked.foot];
+  const origShadow = structuredClone(first.baked.shadow);
+  const origWarn = structuredClone(first.baked.warnings);
+  (first.baked.rgba as Uint8Array)[0] = (first.baked.rgba[0] ?? 0) ^ 0xff;
+  (first.baked.foot as unknown as number[])[0] = 999;
+  (first.baked.shadow as unknown[]).push(["e", 9, 9, 9, 9]);
+  (first.baked.warnings as unknown[]).push({ code: "recipeParamInvalid", param: "fake", reason: "mutated" });
+  const second = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 99 }, 0, 32);
+  assert.equal(second.ok, true);
+  if (!second.ok) return;
+  assert.deepEqual(second.baked.rgba, origRgba);
+  assert.deepEqual(second.baked.foot, origFoot);
+  assert.deepEqual(second.baked.shadow, origShadow);
+  assert.deepEqual(second.baked.warnings, origWarn);
+  (second.baked.rgba as Uint8Array)[1] = (second.baked.rgba[1] ?? 0) ^ 0xff;
+  const third = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 99 }, 0, 32);
+  assert.equal(third.ok, true);
+  if (!third.ok) return;
+  assert.deepEqual(third.baked.rgba, origRgba);
+  assert.equal(cache.stats().hits, 2);
+});
+test("RE1c1 caller tile: the cache keys on the caller's tile, so the same recipe at tile 48 is a separate bake from tile 32", () => {
+  const cache = createRecipeCache();
+  const t32 = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 1 }, undefined, 32);
+  const t48 = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 1 }, undefined, 48);
+  const again = cache.getOrBake("moss-crate@1", SAMPLE, { moss: 1 }, undefined, 32);
+  assert.equal(t32.ok && t48.ok && again.ok, true);
+  if (!t32.ok || !t48.ok || !again.ok) return;
+  assert.notDeepEqual(t48.baked.rgba, t32.baked.rgba);
+  assert.deepEqual(again.baked.rgba, t32.baked.rgba);
+  assert.deepEqual([cache.stats().misses, cache.stats().hits], [2, 1]);
+});
+
+test("RE1c1 strict validateArtRecipe: rejects unknown keys and undeclared when.param with recipeInvalid", () => {
+  assert.equal(validateArtRecipe(SAMPLE).ok, true);
+  const badDocs = [
+    { ...SAMPLE, extra: 1 },
+    { ...SAMPLE, size: { w: 19, h: 27, d: 1 } },
+    { ...SAMPLE, params: { moss: { type: "bool", default: true, min: 0 } } },
+    { ...SAMPLE, ops: [{ op: "base", id: "crate", extra: true }] },
+    { ...SAMPLE, ops: [{ op: "put", points: [[1, 1]], mat: "leaf", step: 1, when: { param: "ghost", eq: 1 } }] },
+    { ...SAMPLE, ops: [{ op: "rect", x: 0, y: 0, w: 2, h: 2, mat: "leaf", shade: { kind: "flat", step: 1, extra: 1 } }] },
+  ];
+  for (const doc of badDocs) {
+    const res = validateArtRecipe(doc);
+    assert.equal(res.ok, false);
+    assert.equal(!res.ok && res.code === "recipeInvalid", true);
+  }
+  const cache = createRecipeCache();
+  for (const name of ["constructor", "__proto__", "toString", "valueOf", "hasOwnProperty"]) {
+    for (const op of [{ op: name }, { op: "rect", x: 0, y: 0, w: 2, h: 2, mat: "leaf", shade: { kind: name } }]) {
+      const doc = { ...SAMPLE, ops: [...SAMPLE.ops, op] };
+      assert.deepEqual([validateArtRecipe(doc), bakeRecipe(doc, undefined, 0, 32), cache.getOrBake("p", doc, undefined, 0, 32)].map((r) => (r.ok ? "ok" : r.code)), ["recipeInvalid", "recipeInvalid", "recipeInvalid"], name);
+    }
+  }
+  for (const t of [undefined, 0, -1, 1.5, Number.NaN, "32"]) {
+    assert.deepEqual([bakeRecipe(SAMPLE, undefined, 0, t as number), cache.getOrBake("moss-crate@1", SAMPLE, undefined, 0, t as number)].map((r) => (r.ok ? "ok" : r.code)), ["invalidValue", "invalidValue"], String(t));
+  }
+  assert.deepEqual([cache.stats().entries, cache.stats().misses, bakeRecipe(SAMPLE, undefined, 0, 16).ok, cache.getOrBake("moss-crate@1", SAMPLE, undefined, 0, 48).ok], [0, 0, true, true]);
+});
diff --git a/tests/project/re1c1-recipe-doc.test.ts b/tests/project/re1c1-recipe-doc.test.ts
new file mode 100644
index 0000000..7b0d7da
--- /dev/null
+++ b/tests/project/re1c1-recipe-doc.test.ts
@@ -0,0 +1,65 @@
+import assert from "node:assert/strict";
+import { test } from "node:test";
+import { isUnsafeRef, readRecipeDoc, recipePathOf, resolveRecipeTile } from "../../src/project/read/index.ts";
+import { TILE_SIZE_DEFAULT } from "../../src/project/read/placed.ts";
+
+const VALID = {
+  kind: "art-recipe",
+  formatVersion: 1,
+  id: "moss-crate",
+  version: 1,
+  name: "Moss Crate",
+  size: { w: 19, h: 27 },
+  params: { moss: { type: "int", default: 1, min: 0, max: 3 } },
+  shadow: [["e", 0, 1, 7, 3]],
+  ops: [
+    { op: "base", id: "crate" },
+    { op: "rect", x: 1, y: 1, w: 4, h: 4, mat: "leaf", shade: { kind: "flat", step: 2 }, when: { param: "moss", gte: 1 } },
+  ],
+};
+
+test("RE1c1 readRecipeDoc: accepts valid v1, enforces filename match and formatVersion needsMigration", () => {
+  const ok = readRecipeDoc(VALID, "moss-crate", 1);
+  assert.equal(ok.ok, true);
+  assert.equal(ok.ok && ok.ref === "moss-crate@1", true);
+  const mis = readRecipeDoc(VALID, "other", 1);
+  assert.equal(mis.ok, false);
+  assert.equal(!mis.ok && mis.code === "recipeInvalid", true);
+  const v2 = readRecipeDoc({ ...VALID, formatVersion: 2 });
+  assert.equal(v2.ok, false);
+  if (!v2.ok) {
+    assert.equal(v2.code, "recipeInvalid");
+    assert.equal(v2.needsMigration, true);
+  }
+});
+
+test("RE1c1 readRecipeDoc: rejects unknown keys, undeclared when.param, and over-budget docs", () => {
+  const extra = readRecipeDoc({ ...VALID, bonus: true });
+  assert.equal(extra.ok === false && extra.code === "recipeInvalid", true);
+  const badWhen = readRecipeDoc({ ...VALID, ops: [{ op: "put", points: [[0, 0]], mat: "leaf", when: { param: "nope", eq: true } }] });
+  assert.equal(badWhen.ok === false && badWhen.code === "recipeInvalid", true);
+  const bigDim = readRecipeDoc({ ...VALID, size: { w: 257, h: 16 } });
+  assert.equal(bigDim.ok === false && bigDim.code === "recipeOverBudget", true);
+  const bigFile = readRecipeDoc({ ...VALID, ops: [{ op: "put", points: Array.from({ length: 12000 }, (_, i) => [i, 0]), mat: "leaf", step: 1 }] });
+  assert.equal(bigFile.ok === false && bigFile.code === "recipeOverBudget", true);
+});
+
+test("RE1c1 ref trust & default tile: recipePathOf rejects traversal/separators; resolveRecipeTile uses map.tile, then settings.tileSize, then TILE_SIZE_DEFAULT 16", () => {
+  assert.equal(recipePathOf("moss-crate@1"), "recipes/moss-crate@1.json");
+  for (const bad of ["../x@1", "a/b@1", "a\\b@1", "/etc/passwd@1", "C:crate@1", "~/crate@1"]) {
+    assert.equal(isUnsafeRef(bad), true, bad);
+    assert.equal(recipePathOf(bad), null, bad);
+  }
+  assert.equal(recipePathOf("bad@0"), null);
+  assert.equal(resolveRecipeTile({ tile: { w: 24, h: 24 } }, { tileSize: 16 }), 24);
+  assert.equal(resolveRecipeTile({ tile: { w: 16, h: 12 } }, { tileSize: 32 }), 12);
+  assert.equal(resolveRecipeTile({}, { tileSize: 48 }), 48);
+  assert.equal(resolveRecipeTile({}, {}), TILE_SIZE_DEFAULT);
+  assert.equal(TILE_SIZE_DEFAULT, 16);
+  for (const name of ["constructor", "__proto__", "toString", "valueOf", "hasOwnProperty"]) {
+    for (const op of [{ op: name }, { op: "rect", x: 0, y: 0, w: 2, h: 2, mat: "leaf", shade: { kind: name } }]) {
+      const r = readRecipeDoc({ ...VALID, ops: [...VALID.ops, op] });
+      assert.equal(!r.ok && r.code === "recipeInvalid", true, name);
+    }
+  }
+});
```
