# Step RE1b — Declarative recipe interpreter + bounded LRU cache (r3)

- **Base:** `0350fd7d729ab397ad7dce6e277b2ed021f1e541` (on `main`: RE1a r1 PR #169 `1d1c0893`, rebuild docs `6a548c6b`, docs-only `78d35b23` RE1a r1 post-merge QA check and `bd450431` Checks A-C r1 kit and QA review, then Checks A-C r1 PR #170 `a7de0c44` with its record `0350fd7d`), or the **RE1b kit commit** (CoS's one docs-only push of this kit on `0350fd7d729ab397ad7dce6e277b2ed021f1e541` or a later docs-only `main`). Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-re1b.md` and cut `step/re1b-r1-chatA` from it if present on `main`; measure `step-size` against your base so kit docs are not counted.
- **Size:** **390 changed lines (+389 -1)** across 7 files (hard cap 400; 10 lines headroom).
- **Floor:** `1404` -> `1409` (+5 tests in `tests/art/re1b-recipe.test.ts`; r2 folds the r1 `sprite.put` bounds test into the moss-crate test and adds the bounded-work test).
- **Branch:** `step/re1b-r1-chatA` (one builder, ChatA only, no A/B). Never push `main`, never publish `gh-pages`.
- **Revision:** r2 is the kit rework after QA's r1 kit review (1 must-fix: unbounded rect/ellipse loops). r3 is a base refresh of r2 onto `0350fd7d` after Checks A-C r1 merged (QA's r2 kit review: OK TO SEND), with no code, design or scope change; only `tests/FLOOR` moves with the base. The builder has not built yet, so the branch name stays `step/re1b-r1-chatA`.

**Done means:** `src/art/` provides a pure browser-safe `art-recipe` v1 validator (`validateArtRecipe`), declarative interpreter (`bakeRecipe`, `resolveParams`, `canonicalParams`), and bounded LRU cache (`createRecipeCache`, `<= 64` entries and `<= 8 MiB` RGBA bytes); the `rect` and `ellipse` loops clip their bounds to the canvas before iterating, so work per op is bounded by the canvas (`<= 256x256`) while the `<= 262,144` write budget still applies and every in-canvas pixel is unchanged; `sprite.ts` bounds-checks `put` before recipe ops call it; `.dependency-cruiser.cjs` stays untouched and passes with 0 violations; a moss-crate-shaped sample recipe bakes deterministically at tile 32 to pinned sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; an ellipse with `rx=ry=1e9` and a rect `1e8` wide each bake in well under a second; `npm run green` exits 0 at 1409/0 with `tests/FLOOR` 1409; `b2s` passes 37/37; all 7 plants in `handoff/steps/tests/step-re1b/plants-re1b.py` are CAUGHT on a clean committed tree; the hand-back is the 3-file set `HANDBACK.md`, `changed-files.txt`, `stat.txt`; and all 3 permanent pins stay byte-identical.

## Rulings, spec alignment & deferred notes

1. **Spec source:** Follows `docs/maker/data/project-format.md` §6.10 & §16 and `handoff/change-notices/CN-032-art-recipe-format.md` (r45). No spec conflicts found.
2. **Validator (`src/art/recipe-validate.ts`):** Pure non-throwing `validateArtRecipe(doc)` returning `{ ok: true, recipe }` or `{ ok: false, code: "recipeInvalid" | "recipeOverBudget", reason }`. Enforces `kind: "art-recipe"`, integer `formatVersion === 1` (missing/non-int/newer -> `recipeInvalid`), `id` regex `/^[a-z0-9][a-z0-9_-]{0,47}$/`, integer `version >= 1`, `name` 1–40 chars, `size` ints 1..256 (`> 256` -> `recipeOverBudget`), optional `foot` / `k > 0` / `footprint`, `params` (`ramp|int|bool`, explicit default, int `min`/`max`, `<= 16` keys), non-empty `ops` `<= 256`, CN-030 `Shadow[]`, unknown ramp/step/op/base id, and `base` only at `ops[0]` (never repeated or later). Every default is a named constant (Law 12).
3. **Interpreter (`src/art/recipe-bake.ts`):** Supports `base` (bare lowercase built-in id via `BASES`, inheriting `foot`/`k`/`shadow` when omitted on recipe), `put`, `rect`, `ellipse`, `stamp` (`flip`, `shift`), `place` (`legend`, `keep`), optional `when` gate (`param` + `gte`/`lte`/`eq`, no expressions), `ArtRecipeShade` (`flat`/`sphere`/`lightShift` + optional seeded `vnoise`/`fbm` with `salt`). Enforces `<= 262,144` pixel writes per bake (`recipeOverBudget`). Unknown or out-of-range placement params fall back to declared default and emit `recipeParamInvalid` warnings without throwing.
4. **Bounded work (r2, QA must-fix):** `rect` computes `ry0 = max(y, 0)`, `ry1 = min(y + h, canvas h)`, `rx0 = max(x, 0)`, `rx1 = min(x + w, canvas w)` and loops only over that range; `ellipse` does the same with its bounding box (`floor(c - r)` .. `ceil(c + r)`, clipped to `0 .. size - 1`). Shading still uses the op's own `x, y, w, h` / `cx, cy, rx, ry`, so in-canvas pixels are identical to r1. `put`, `stamp` and `place` loop over stored points or rows, which the 64 KiB file cap bounds, and skip off-canvas cells; `put` is also bounds-checked in `sprite.ts`.
5. **Bounded LRU cache (`src/art/recipe-cache.ts`):** Pure in-memory `Map` LRU keyed by `(ref, canonicalParams, seed, tile)` where `canonicalParams` sorts declared keys and folds defaults in (absent === explicit default), `seed` defaults to named `RECIPE_DEFAULT_SEED = 0`, `tile` defaults to `RECIPE_DEFAULT_TILE = 32`. Named caps: `RECIPE_CACHE_MAX_ENTRIES = 64` and `RECIPE_CACHE_MAX_BYTES = 8 * 1024 * 1024` (8 MiB RGBA). Evicts least-recently-used on count or byte overflow; exposes `stats()` (`hits`, `misses`, `entries`, `bytes`) and `clear()`. No timers, no per-frame work. Cached results are shared objects: callers must treat a returned bake as read-only (see deferred note below).
6. **Scope boundary & deferred notes for RE1c/RE1d:** No project reader, `objects[].recipe`, Editor/Test rendering, or demo/fixture files in RE1b (those belong to RE1c–RE1e). Noted without deciding: QA's note on runtime vs editor rendering stays open for RE1c/RE1d. For RE1c: the cache trusts `ref` (published versions are immutable, so the reader must not reuse a ref for different content); the caller passes the resolved tile (`map.tile` -> `settings.tileSize` -> `16`; tile only picks 48 or 32 base art); a non-integer placement seed is H2 at the reader. QA r1 note 6 (unknown top-level or op keys, and an undeclared `when.param`, are accepted) is deferred pending a ruling.

## Files (exact blobs)

| File | Before (`0350fd7d`) | After (trial tip) | Lines |
|---|---|---|---|
| `src/art/index.ts` | `389674ea17d2c70f3ee78a01a8e16845b367abff` | `c3a18d1e854f0eac5d58a4c931e9b347692e0510` | +3 -0 |
| `src/art/recipe-bake.ts` | new | `05e4ea1b88093ffe581efb556f4d466a24094bac` | +135 -0 |
| `src/art/recipe-cache.ts` | new | `1432e9d567bb79e5d1387116d4a4ca41df5b4baf` | +46 -0 |
| `src/art/recipe-validate.ts` | new | `3fa74596744f1b07be8ccbd160410c88cce314e5` | +108 -0 |
| `src/art/sprite.ts` | `8f268bff0e6f21a4f7e49631e30d21d9ab909066` | `dfd5c5d413d9debdadd04c558e15f76febb616f5` | +1 -0 |
| `tests/FLOOR` | `ed45f450e2506725de6cb2baeda14fb924af4ce6` | `08507bb20953a04acc606345455ab5bab7c8eb9b` | +1 -1 |
| `tests/art/re1b-recipe.test.ts` | new | `67775d2f89a029d395ca5f4221d0c8f06a4902e1` | +95 -0 |

## Acceptance

1. `sh scripts/step-size.sh <base>` prints `390 changed lines (+389 -1)` (`<= 400`).
2. `npm ci && npm run green` exits 0 with `1409` pass, `0` fail, `tests/FLOOR` `1409`, `depcruise` 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`.
3. `npx eslint --max-warnings 0 .` exits 0; `npx tsc -p tools/tsconfig.json --noEmit` has only the 3 known error lines.
4. `b2s` smoke (explicit non-zero port, never 0) prints 37 `ok` lines and `SMOKE PASS`.
5. `python3 handoff/steps/tests/step-re1b/plants-re1b.py .` on a clean committed tree prints all 7 plants (`a`–`g`) `valid TS yes` and `CAUGHT`, `restored: clean`, and `PLANTS PASS`.
6. Permanent pins unchanged:
   - `tools/art-bake/body.ts` git blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
   - `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
   - `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`

## Hand-back

Commit the 3-file hand-back set in `handback/step-re1b/r1/` as the branch's last commit, per `handoff/HAND-BACK.md`:
- `HANDBACK.md`: tip sha and tree, base, test counts, the green summary only (never a test-output log), the step-size line, the tools tsc count, the plants lines, the b2s smoke lines, the three pin lines, § Decisions & deviations, and § Helpers & self-review.
- `changed-files.txt`: `git diff --name-status <base>..<head> -- . ':!handback'`.
- `stat.txt`: `git diff --stat <base>..<head> -- . ':!package-lock.json' ':!handback'`.

No local paths: `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-re1b` must print `handback paths: 0 hits`.

## Must NOT

- Do not edit files outside the Files table (except committing the 3-file hand-back set in `handback/step-re1b/r1/` as the final commit).
- Do not touch `.dependency-cruiser.cjs`, `src/core/**`, `src/sim/**`, `src/project/**`, `src/editor/**`, `src/runtime/**`, `tools/art-bake/**`, `data/**`, `fixtures/**`, `package.json`, `package-lock.json`, or any kit folder.
- Do not add any Node/CLI/PNG-I/O import or the literal substring `art-bake` under `src/`.
- Do not push `main`, force-push, open/merge a PR, or publish `gh-pages`.

## Exact code diff

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 389674e..c3a18d1 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -2,3 +2,6 @@ export { at, band, clamp, evalShade, fbm, hash2, LIGHT, lightShift, roundEven, s
 export { outlineRgb, PALETTE, ramp, rgb, stepOf, type Palette, type Rgb } from "./palette.ts";
 export { canvasSprite, colourise, ellipse, gridSprite, newCanvas, newGrid, outlineOf, place, put, rect, stamp, stampAt, type Canvas, type Grid, type Legend, type Made, type Shade, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 export { bakeBase, BASES, crateBase, crateGrid } from "./bases.ts";
+export { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_DEFAULT_TILE, RECIPE_MAX_DIM, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeNoise, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeCheck, type RecipeFail } from "./recipe-validate.ts";
+export { bakeRecipe, canonicalParams, resolveParams, type BakedRecipe, type BakeResult, type RecipeParamValues, type RecipeWarning } from "./recipe-bake.ts";
+export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, type RecipeCache, type RecipeCacheStats } from "./recipe-cache.ts";
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
new file mode 100644
index 0000000..05e4ea1
--- /dev/null
+++ b/src/art/recipe-bake.ts
@@ -0,0 +1,135 @@
+import { BASES } from "./bases.ts";
+import { at, clamp, fbm, sphere, vnoise } from "./blocks.ts";
+import { PALETTE, ramp } from "./palette.ts";
+import { colourise, type Shadow, type Sprite, type Tile } from "./sprite.ts";
+import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_DEFAULT_TILE, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
+export type RecipeParamValues = Readonly<Record<string, string | number | boolean>>;
+export type RecipeWarning = { readonly code: "recipeParamInvalid"; readonly param: string; readonly reason: string };
+export type BakedRecipe = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly warnings: readonly RecipeWarning[] };
+export type BakeResult = { readonly ok: true; readonly baked: BakedRecipe } | RecipeFail;
+const NO_PARAMS: Readonly<Record<string, ArtRecipeParam>> = {}, NO_SHADOW: readonly Shadow[] = [], ZERO_STEP = 0;
+function paramOk(s: ArtRecipeParam, v: unknown): boolean {
+  if (s.type === "ramp") return typeof v === "string" && Object.hasOwn(PALETTE.ramps, v);
+  if (s.type === "bool") return typeof v === "boolean";
+  return typeof v === "number" && Number.isInteger(v) && (s.min === undefined || v >= s.min) && (s.max === undefined || v <= s.max);
+}
+export function resolveParams(recipe: ArtRecipe, raw?: RecipeParamValues): { readonly resolved: Record<string, string | number | boolean>; readonly warnings: RecipeWarning[] } {
+  const schema = recipe.params === undefined ? NO_PARAMS : recipe.params;
+  const resolved: Record<string, string | number | boolean> = {}, warnings: RecipeWarning[] = [];
+  for (const k of raw === undefined ? [] : Object.keys(raw)) {
+    if (Object.hasOwn(schema, k)) continue;
+    warnings.push({ code: "recipeParamInvalid", param: k, reason: "unknown param" });
+  }
+  for (const k of Object.keys(schema).sort()) {
+    const def = schema[k], got = raw === undefined ? undefined : raw[k];
+    if (def === undefined) continue;
+    if (got !== undefined && !paramOk(def, got)) {
+      warnings.push({ code: "recipeParamInvalid", param: k, reason: "param value invalid" });
+    }
+    resolved[k] = got !== undefined && paramOk(def, got) ? got : def.default;
+  }
+  return { resolved, warnings };
+}
+export const canonicalParams = (recipe: ArtRecipe, raw?: RecipeParamValues): string => JSON.stringify(resolveParams(recipe, raw).resolved);
+const whenPasses = (w: ArtRecipeWhen | undefined, r: Readonly<Record<string, string | number | boolean>>): boolean => w === undefined || ((w.eq === undefined || r[w.param] === w.eq) && (w.gte === undefined || (typeof r[w.param] === "number" && (r[w.param] as number) >= w.gte)) && (w.lte === undefined || (typeof r[w.param] === "number" && (r[w.param] as number) <= w.lte)));
+function shadeCell(sh: ArtRecipeShade, mat: string, x: number, y: number, nx: number, ny: number, seed: number): readonly [number, number] {
+  const n = sh.noise === undefined ? 0 : ((sh.noise.kind === "vnoise" ? vnoise(x, y, sh.noise.scale, seed + (sh.noise.salt === undefined ? RECIPE_DEFAULT_SALT : sh.noise.salt)) : fbm(x, y, sh.noise.scale, seed + (sh.noise.salt === undefined ? RECIPE_DEFAULT_SALT : sh.noise.salt), sh.noise.octaves === undefined ? RECIPE_DEFAULT_OCTAVES : sh.noise.octaves)) - 0.5) * 2 * sh.noise.amp;
+  const top = ramp(mat).length - 1;
+  if (sh.kind === "flat") return "step" in sh ? (n === 0 ? [clamp(sh.step, 0, top), 0] : [-1, clamp(sh.step / Math.max(top, 1) + n, 0, 1)]) : [-1, clamp(sh.shade + n, 0, 1)];
+  if (sh.kind === "sphere") {
+    const rad = sh.r === undefined ? 1 : sh.r;
+    return [-1, clamp(sphere(clamp(sh.cx === undefined ? nx : (x - sh.cx) / rad, -1, 1), clamp(sh.cy === undefined ? ny : (y - sh.cy) / rad, -1, 1)) + n, 0, 1)];
+  }
+  return [clamp(Math.round(sh.base + (clamp(sphere(clamp(nx, -1, 1), clamp(ny, -1, 1)) + n, 0, 1) - 0.5) * 2 * sh.delta), 0, top), 0];
+}
+export function bakeRecipe(doc: unknown, params?: RecipeParamValues, seed = RECIPE_DEFAULT_SEED, tile: number = RECIPE_DEFAULT_TILE): BakeResult {
+  const checked = validateArtRecipe(doc);
+  if (!checked.ok) return checked;
+  const recipe = checked.recipe, { resolved, warnings } = resolveParams(recipe, params), w = recipe.size.w, h = recipe.size.h, n = w * h;
+  const mat: (string | null)[] = Array.from({ length: n }, () => null), step = Array.from({ length: n }, () => -1), sh = Array.from({ length: n }, () => 0), nolin = Array.from({ length: n }, () => false);
+  let writes = 0, foot: readonly [number, number] = recipe.foot === undefined ? [Math.floor(w / 2), h - 1] : recipe.foot;
+  let k = recipe.k === undefined ? RECIPE_DEFAULT_K : recipe.k, shadow: readonly Shadow[] = recipe.shadow === undefined ? NO_SHADOW : recipe.shadow;
+  const putPx = (x: number, y: number, m: string, st: number, s: number): boolean => {
+    if (x < 0 || y < 0 || x >= w || y >= h) return true;
+    writes += 1;
+    if (writes > RECIPE_MAX_WRITES) return false;
+    const i = y * w + x;
+    mat[i] = m;
+    step[i] = st;
+    sh[i] = s;
+    nolin[i] = false;
+    return true;
+  };
+  const applyOp = (op: ArtRecipeOp): boolean => {
+    if (!whenPasses(op.when, resolved)) return true;
+    if (op.op === "base") {
+      const make = BASES[op.id], baseTile: Tile = tile === 48 ? 48 : 32;
+      if (make === undefined) return false;
+      const made = make(baseTile), bs = made.sprite;
+      foot = recipe.foot === undefined ? bs.foot : foot;
+      k = recipe.k === undefined ? made.k : k;
+      shadow = recipe.shadow === undefined ? made.shadow : shadow;
+      for (let y = 0; y < bs.h; y++) {
+        for (let x = 0; x < bs.w; x++) {
+          const bi = y * bs.w + x, bm = at(bs.mat, bi);
+          if (bm !== null && !putPx(x, y, bm, at(bs.step, bi), at(bs.sh, bi))) return false;
+        }
+      }
+      return true;
+    }
+    if (op.op === "put") {
+      const st = op.step !== undefined ? op.step : op.shade !== undefined ? -1 : ZERO_STEP, sv = op.shade !== undefined ? op.shade : 0;
+      return op.points.every(([px, py]) => putPx(px, py, op.mat, st, sv));
+    }
+    if (op.op === "rect") {
+      const ry0 = Math.max(op.y, 0), ry1 = Math.min(op.y + op.h, h), rx0 = Math.max(op.x, 0), rx1 = Math.min(op.x + op.w, w);
+      for (let y = ry0; y < ry1; y++) {
+        for (let x = rx0; x < rx1; x++) {
+          const [st, sv] = shadeCell(op.shade, op.mat, x + 0.5, y + 0.5, ((x - op.x + 0.5) / op.w) * 2 - 1, ((y - op.y + 0.5) / op.h) * 2 - 1, seed);
+          if (!putPx(x, y, op.mat, st, sv)) return false;
+        }
+      }
+      return true;
+    }
+    if (op.op === "ellipse") {
+      const ey0 = Math.max(Math.floor(op.cy - op.ry), 0), ey1 = Math.min(Math.ceil(op.cy + op.ry), h - 1), ex0 = Math.max(Math.floor(op.cx - op.rx), 0), ex1 = Math.min(Math.ceil(op.cx + op.rx), w - 1);
+      for (let y = ey0; y <= ey1; y++) {
+        for (let x = ex0; x <= ex1; x++) {
+          const nx = (x + 0.5 - op.cx) / op.rx, ny = (y + 0.5 - op.cy) / op.ry;
+          if (nx * nx + ny * ny > 1) continue;
+          const [st, sv] = shadeCell(op.shade, op.mat, x + 0.5, y + 0.5, nx, ny, seed);
+          if (!putPx(x, y, op.mat, st, sv)) return false;
+        }
+      }
+      return true;
+    }
+    if (op.op === "stamp") {
+      const top = ramp(op.mat).length - 1, shift = op.shift === undefined ? 0 : op.shift;
+      for (let j = 0; j < op.rows.length; j++) {
+        const row = op.flip === true ? [...at(op.rows, j)].reverse() : [...at(op.rows, j)];
+        for (let i = 0; i < row.length; i++) {
+          const ch = at(row, i);
+          if (ch !== "." && ch !== " " && !putPx(op.x + i, op.y + j, op.mat, clamp(Number(ch) + shift, 0, top), 0)) return false;
+        }
+      }
+      return true;
+    }
+    const keepSet = op.keep === undefined ? null : new Set(op.keep);
+    for (let j = 0; j < op.rows.length; j++) {
+      const row = at(op.rows, j);
+      for (let i = 0; i < row.length; i++) {
+        const ch = row.charAt(i), px = op.x + i, py = op.y + j;
+        if (ch === "." || ch === " " || px < 0 || py < 0 || px >= w || py >= h) continue;
+        const cur = at(mat, py * w + px), entry = op.legend[ch];
+        if (entry === undefined || (keepSet !== null && (cur === null || !keepSet.has(cur)))) continue;
+        if (!putPx(px, py, entry.mat, entry.step, 0)) return false;
+      }
+    }
+    return true;
+  };
+  for (const op of recipe.ops) {
+    if (!applyOp(op)) return { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" };
+  }
+  const sprite: Sprite = { w, h, foot, mat, step, sh, nolin };
+  return { ok: true, baked: { w, h, rgba: colourise(sprite), foot, k, shadow, warnings } };
+}
diff --git a/src/art/recipe-cache.ts b/src/art/recipe-cache.ts
new file mode 100644
index 0000000..1432e9d
--- /dev/null
+++ b/src/art/recipe-cache.ts
@@ -0,0 +1,46 @@
+import { bakeRecipe, canonicalParams, type BakedRecipe, type BakeResult, type RecipeParamValues } from "./recipe-bake.ts";
+import { RECIPE_DEFAULT_SEED, RECIPE_DEFAULT_TILE, validateArtRecipe } from "./recipe-validate.ts";
+export const RECIPE_CACHE_MAX_ENTRIES = 64, RECIPE_CACHE_MAX_BYTES = 8 * 1024 * 1024;
+export type RecipeCacheStats = { readonly hits: number; readonly misses: number; readonly entries: number; readonly bytes: number };
+export type RecipeCache = { getOrBake(ref: string, doc: unknown, params?: RecipeParamValues, seed?: number, tile?: number): BakeResult; stats(): RecipeCacheStats; clear(): void };
+export function createRecipeCache(maxEntries = RECIPE_CACHE_MAX_ENTRIES, maxBytes = RECIPE_CACHE_MAX_BYTES): RecipeCache {
+  const store = new Map<string, BakedRecipe>();
+  let bytes = 0, hits = 0, misses = 0;
+  const evictOne = (): void => {
+    const oldest = store.keys().next();
+    if (oldest.done) return;
+    const prev = store.get(oldest.value);
+    store.delete(oldest.value);
+    bytes -= prev === undefined ? 0 : prev.rgba.byteLength;
+  };
+  return {
+    getOrBake(ref, doc, params, seed = RECIPE_DEFAULT_SEED, tile = RECIPE_DEFAULT_TILE): BakeResult {
+      const checked = validateArtRecipe(doc);
+      if (!checked.ok) return checked;
+      const key = JSON.stringify([ref, canonicalParams(checked.recipe, params), seed, tile]), got = store.get(key);
+      if (got !== undefined) {
+        hits += 1;
+        store.delete(key);
+        store.set(key, got);
+        return { ok: true, baked: got };
+      }
+      misses += 1;
+      const res = bakeRecipe(checked.recipe, params, seed, tile);
+      if (!res.ok) return res;
+      const sz = res.baked.rgba.byteLength;
+      if (sz <= maxBytes && maxEntries > 0) {
+        while (store.size >= maxEntries || bytes + sz > maxBytes) evictOne();
+        store.set(key, res.baked);
+        bytes += sz;
+      }
+      return res;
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
diff --git a/src/art/recipe-validate.ts b/src/art/recipe-validate.ts
new file mode 100644
index 0000000..3fa7459
--- /dev/null
+++ b/src/art/recipe-validate.ts
@@ -0,0 +1,108 @@
+import { BASES } from "./bases.ts";
+import { PALETTE } from "./palette.ts";
+import type { Shadow } from "./sprite.ts";
+export type ArtRecipeParam = { readonly type: "ramp" | "int" | "bool"; readonly default: string | number | boolean; readonly min?: number; readonly max?: number };
+export type ArtRecipeWhen = { readonly param: string; readonly gte?: number; readonly lte?: number; readonly eq?: string | number | boolean };
+export type ArtRecipeNoise = { readonly kind: "vnoise" | "fbm"; readonly scale: number; readonly amp: number; readonly octaves?: number; readonly salt?: number };
+export type ArtRecipeShade = ({ readonly kind: "flat"; readonly step: number } | { readonly kind: "flat"; readonly shade: number } | { readonly kind: "sphere"; readonly cx?: number; readonly cy?: number; readonly r?: number } | { readonly kind: "lightShift"; readonly base: number; readonly delta: number }) & { readonly noise?: ArtRecipeNoise };
+export type ArtRecipeOp = ({ readonly op: "base"; readonly id: string } | { readonly op: "put"; readonly points: readonly (readonly [number, number])[]; readonly mat: string; readonly step?: number; readonly shade?: number } | { readonly op: "rect"; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly mat: string; readonly shade: ArtRecipeShade } | { readonly op: "ellipse"; readonly cx: number; readonly cy: number; readonly rx: number; readonly ry: number; readonly mat: string; readonly shade: ArtRecipeShade } | { readonly op: "stamp"; readonly x: number; readonly y: number; readonly mat: string; readonly rows: readonly string[]; readonly flip?: boolean; readonly shift?: number } | { readonly op: "place"; readonly x: number; readonly y: number; readonly rows: readonly string[]; readonly legend: Readonly<Record<string, { readonly mat: string; readonly step: number }>>; readonly keep?: readonly string[] }) & { readonly when?: ArtRecipeWhen };
+export type ArtRecipe = { readonly kind: "art-recipe"; readonly formatVersion: 1; readonly id: string; readonly version: number; readonly name: string; readonly size: { readonly w: number; readonly h: number }; readonly foot?: readonly [number, number]; readonly k?: number; readonly footprint?: readonly [number, number]; readonly params?: Readonly<Record<string, ArtRecipeParam>>; readonly ops: readonly ArtRecipeOp[]; readonly shadow?: readonly Shadow[] };
+export type RecipeFail = { readonly ok: false; readonly code: "recipeInvalid" | "recipeOverBudget"; readonly reason: string };
+export type RecipeCheck = { readonly ok: true; readonly recipe: ArtRecipe } | RecipeFail;
+export const RECIPE_MAX_DIM = 256, RECIPE_MAX_OPS = 256, RECIPE_MAX_PARAMS = 16, RECIPE_MAX_WRITES = 262144;
+export const RECIPE_DEFAULT_K = 1, RECIPE_DEFAULT_SEED = 0, RECIPE_DEFAULT_TILE = 32, RECIPE_DEFAULT_OCTAVES = 4, RECIPE_DEFAULT_SALT = 0;
+const ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
+const isRec = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
+const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
+const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
+const isPair = (v: unknown, fn: (n: unknown) => boolean): boolean => Array.isArray(v) && v.length === 2 && fn(v[0]) && fn(v[1]);
+const fail = (reason: string, code: "recipeInvalid" | "recipeOverBudget" = "recipeInvalid"): RecipeFail => ({ ok: false, code, reason });
+const rampLen = (m: unknown): number => {
+  const r = typeof m === "string" ? PALETTE.ramps[m] : undefined;
+  return r === undefined ? -1 : r.length;
+};
+const goodStep = (m: string, s: unknown): boolean => isInt(s) && s >= 0 && s < rampLen(m);
+function checkShade(s: unknown, mat: string): string | null {
+  if (!isRec(s)) return "shade must be object";
+  const n = s.noise;
+  if (n !== undefined && (!isRec(n) || (n.kind !== "vnoise" && n.kind !== "fbm") || !isNum(n.scale) || n.scale <= 0 || !isNum(n.amp) || (n.octaves !== undefined && (!isInt(n.octaves) || n.octaves < 1 || n.octaves > 8)) || (n.salt !== undefined && !isInt(n.salt)))) return "bad noise";
+  if (s.kind === "flat") {
+    const hs = s.step !== undefined, hv = s.shade !== undefined;
+    if (hs === hv) return "flat needs step or shade";
+    return hs ? (goodStep(mat, s.step) ? null : "flat step out of range") : (isNum(s.shade) && s.shade >= 0 && s.shade <= 1 ? null : "flat shade out of range");
+  }
+  if (s.kind === "sphere") return (s.cx === undefined || isNum(s.cx)) && (s.cy === undefined || isNum(s.cy)) && (s.r === undefined || (isNum(s.r) && s.r > 0)) ? null : "bad sphere shade";
+  return s.kind === "lightShift" && isInt(s.base) && isInt(s.delta) ? null : "bad shade";
+}
+function checkParams(raw: unknown): RecipeFail | null {
+  if (raw === undefined) return null;
+  if (!isRec(raw)) return fail("params must be object");
+  const keys = Object.keys(raw);
+  if (keys.length > RECIPE_MAX_PARAMS) return fail("too many params", "recipeOverBudget");
+  for (const k of keys) {
+    const p = raw[k];
+    if (!isRec(p)) return fail(`param "${k}" must be object`);
+    if (p.type === "ramp" && rampLen(p.default) < 0) return fail(`param "${k}" bad ramp`);
+    if (p.type === "bool" && typeof p.default !== "boolean") return fail(`param "${k}" bad bool`);
+    if (p.type === "int") {
+      if (!isInt(p.default) || (p.min !== undefined && !isInt(p.min)) || (p.max !== undefined && !isInt(p.max))) return fail(`param "${k}" bad int`);
+      if ((p.min !== undefined && p.max !== undefined && p.min > p.max) || (p.min !== undefined && p.default < p.min) || (p.max !== undefined && p.default > p.max)) return fail(`param "${k}" int range`);
+    }
+    if (p.type !== "ramp" && p.type !== "int" && p.type !== "bool") return fail(`param "${k}" unknown type`);
+  }
+  return null;
+}
+function checkOp(o: unknown, i: number): string | null {
+  if (!isRec(o) || typeof o.op !== "string") return `op[${i}] invalid`;
+  const w = o.when;
+  if (w !== undefined && (!isRec(w) || typeof w.param !== "string" || w.param.length === 0 || (w.gte !== undefined && !isNum(w.gte)) || (w.lte !== undefined && !isNum(w.lte)) || (w.eq !== undefined && typeof w.eq !== "string" && typeof w.eq !== "number" && typeof w.eq !== "boolean"))) return `op[${i}] bad when`;
+  if (o.op === "base") return i !== 0 ? "base only allowed at ops[0]" : typeof o.id === "string" && Object.hasOwn(BASES, o.id) ? null : `unknown base "${String(o.id)}"`;
+  if (o.op === "put") {
+    if (rampLen(o.mat) < 0 || !Array.isArray(o.points) || !o.points.every((pt) => isPair(pt, isInt))) return `op[${i}] bad put`;
+    if ((o.step !== undefined && !goodStep(o.mat as string, o.step)) || (o.shade !== undefined && (!isNum(o.shade) || o.shade < 0 || o.shade > 1))) return `op[${i}] bad put value`;
+    return null;
+  }
+  if (o.op === "rect") return rampLen(o.mat) < 0 || !isInt(o.x) || !isInt(o.y) || !isInt(o.w) || !isInt(o.h) || o.w < 1 || o.h < 1 ? `op[${i}] bad rect` : checkShade(o.shade, o.mat as string);
+  if (o.op === "ellipse") return rampLen(o.mat) < 0 || !isNum(o.cx) || !isNum(o.cy) || !isNum(o.rx) || !isNum(o.ry) || o.rx <= 0 || o.ry <= 0 ? `op[${i}] bad ellipse` : checkShade(o.shade, o.mat as string);
+  if (o.op === "stamp") {
+    if (rampLen(o.mat) < 0 || !isInt(o.x) || !isInt(o.y) || !Array.isArray(o.rows) || o.rows.length === 0 || !o.rows.every((r) => typeof r === "string") || (o.flip !== undefined && typeof o.flip !== "boolean") || (o.shift !== undefined && !isInt(o.shift))) return `op[${i}] bad stamp`;
+    for (const r of o.rows as string[]) {
+      for (const ch of r) {
+        if (ch !== "." && ch !== " " && (ch < "0" || ch > "8" || !goodStep(o.mat as string, Number(ch)))) return `op[${i}] bad stamp pixel`;
+      }
+    }
+    return null;
+  }
+  if (o.op === "place") {
+    if (!isInt(o.x) || !isInt(o.y) || !Array.isArray(o.rows) || o.rows.length === 0 || !o.rows.every((r) => typeof r === "string") || !isRec(o.legend)) return `op[${i}] bad place`;
+    if (o.keep !== undefined && (!Array.isArray(o.keep) || !o.keep.every((m) => rampLen(m) >= 0))) return `op[${i}] bad place keep`;
+    for (const [k, v] of Object.entries(o.legend)) {
+      if (!isRec(v) || rampLen(v.mat) < 0 || !goodStep(v.mat as string, v.step)) return `op[${i}] bad legend "${k}"`;
+    }
+    for (const r of o.rows as string[]) {
+      for (const ch of r) {
+        if (ch !== "." && ch !== " " && !Object.hasOwn(o.legend, ch)) return `op[${i}] unknown legend "${ch}"`;
+      }
+    }
+    return null;
+  }
+  return `op[${i}] unknown op "${o.op}"`;
+}
+export function validateArtRecipe(doc: unknown): RecipeCheck {
+  if (!isRec(doc) || doc.kind !== "art-recipe") return fail("kind must be art-recipe");
+  if (!isInt(doc.formatVersion) || doc.formatVersion !== 1) return fail("formatVersion must be integer 1");
+  if (typeof doc.id !== "string" || !ID_RE.test(doc.id) || !isInt(doc.version) || doc.version < 1 || typeof doc.name !== "string" || doc.name.length < 1 || doc.name.length > 40) return fail("invalid header");
+  if (!isRec(doc.size) || !isInt(doc.size.w) || !isInt(doc.size.h) || doc.size.w < 1 || doc.size.h < 1) return fail("invalid size");
+  if (doc.size.w > RECIPE_MAX_DIM || doc.size.h > RECIPE_MAX_DIM) return fail("size exceeds 256", "recipeOverBudget");
+  if ((doc.foot !== undefined && !isPair(doc.foot, isInt)) || (doc.k !== undefined && (!isNum(doc.k) || doc.k <= 0)) || (doc.footprint !== undefined && !isPair(doc.footprint, (n) => isInt(n) && n >= 1))) return fail("invalid metrics");
+  const pe = checkParams(doc.params);
+  if (pe !== null) return pe;
+  if (doc.shadow !== undefined && (!Array.isArray(doc.shadow) || !doc.shadow.every((s) => Array.isArray(s) && ((s[0] === "e" && s.length === 5 && s.slice(1).every(isNum)) || (s[0] === "p" && s.length === 2 && Array.isArray(s[1]) && s[1].length >= 3 && s[1].every((pt) => isPair(pt, isNum))))))) return fail("invalid shadow");
+  if (!Array.isArray(doc.ops) || doc.ops.length === 0) return fail("ops must be non-empty array");
+  if (doc.ops.length > RECIPE_MAX_OPS) return fail("too many ops", "recipeOverBudget");
+  for (let i = 0; i < doc.ops.length; i++) {
+    const oe = checkOp(doc.ops[i], i);
+    if (oe !== null) return fail(oe);
+  }
+  return { ok: true, recipe: doc as ArtRecipe };
+}
diff --git a/src/art/sprite.ts b/src/art/sprite.ts
index 8f268bf..dfd5c5d 100644
--- a/src/art/sprite.ts
+++ b/src/art/sprite.ts
@@ -15,6 +15,7 @@ export function newGrid(w: number, h: number, mat: string | null): Grid {
   return { w, h, mat: arr(w * h, mat), step: arr(w * h, 0) };
 }
 export function put(grid: Grid, x: number, y: number, mat: string | null, step: number): void {
+  if (x < 0 || y < 0 || x >= grid.w || y >= grid.h) return;
   const i = y * grid.w + x;
   grid.mat[i] = mat;
   grid.step[i] = step;
diff --git a/tests/FLOOR b/tests/FLOOR
index ed45f45..08507bb 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1404
+1409
diff --git a/tests/art/re1b-recipe.test.ts b/tests/art/re1b-recipe.test.ts
new file mode 100644
index 0000000..67775d2
--- /dev/null
+++ b/tests/art/re1b-recipe.test.ts
@@ -0,0 +1,95 @@
+import assert from "node:assert/strict";
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import { test } from "node:test";
+import { bakeRecipe, canonicalParams, createRecipeCache, newGrid, put, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
+const MOSS_CRATE: ArtRecipe = {
+  kind: "art-recipe", formatVersion: 1, id: "moss-crate", version: 1, name: "Moss Crate", size: { w: 19, h: 27 },
+  params: { moss: { type: "int", default: 2, min: 0, max: 3 }, lush: { type: "bool", default: true }, trim: { type: "ramp", default: "leaf" } },
+  ops: [
+    { op: "base", id: "crate" },
+    { op: "place", x: 2, y: 1, rows: ["565..", "454..", "23..."], legend: { "2": { mat: "leaf", step: 2 }, "3": { mat: "leaf", step: 3 }, "4": { mat: "leaf", step: 4 }, "5": { mat: "leaf", step: 5 }, "6": { mat: "leaf", step: 6 } }, keep: ["crate"], when: { param: "moss", gte: 1 } },
+    { op: "put", points: [[3, 2], [5, 1]], mat: "leaf", step: 7, when: { param: "lush", eq: true } },
+    { op: "put", points: [[2, 12], [3, 12], [15, 23]], mat: "leaf", step: 2, when: { param: "moss", lte: 3 } },
+  ],
+};
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const sha = (buf: Uint8Array): string => createHash("sha256").update(buf).digest("hex");
+test("RE1b validator: accepts valid art-recipe v1 and rejects formatVersion, id, base placement, ramp/step, and budgets", () => {
+  assert.equal(validateArtRecipe(MOSS_CRATE).ok, true);
+  const cases: readonly (readonly [Record<string, unknown>, string])[] = [
+    [{ formatVersion: undefined }, "recipeInvalid"], [{ formatVersion: 1.5 }, "recipeInvalid"], [{ formatVersion: 2 }, "recipeInvalid"],
+    [{ id: "Bad_ID" }, "recipeInvalid"], [{ version: 0 }, "recipeInvalid"], [{ size: { w: 257, h: 16 } }, "recipeOverBudget"],
+    [{ ops: [] }, "recipeInvalid"], [{ ops: Array.from({ length: 257 }, () => ({ op: "put", points: [[0, 0]], mat: "leaf", step: 4 })) }, "recipeOverBudget"],
+    [{ params: Object.fromEntries(Array.from({ length: 17 }, (_, i) => [`p${i}`, { type: "bool", default: false }])) }, "recipeOverBudget"],
+    [{ ops: [{ op: "put", points: [[0, 0]], mat: "leaf", step: 4 }, { op: "base", id: "crate" }] }, "recipeInvalid"],
+    [{ ops: [{ op: "base", id: "crate" }, { op: "base", id: "crate" }] }, "recipeInvalid"], [{ ops: [{ op: "base", id: "nope" }] }, "recipeInvalid"],
+    [{ ops: [{ op: "put", points: [[0, 0]], mat: "missing", step: 1 }] }, "recipeInvalid"], [{ ops: [{ op: "put", points: [[0, 0]], mat: "leaf", step: 99 }] }, "recipeInvalid"],
+    [{ ops: [{ op: "unknown" }] }, "recipeInvalid"], [{ shadow: [["x", 1, 2]] }, "recipeInvalid"],
+  ];
+  for (const [patch, code] of cases) {
+    const r = validateArtRecipe({ ...MOSS_CRATE, ...patch });
+    assert.equal(r.ok ? "ok" : r.code, code);
+  }
+});
+test("RE1b interpreter: ops, when gate, keep mask, clipping, noise determinism/seed, warnings, and pixel budget", () => {
+  const rec: ArtRecipe = {
+    kind: "art-recipe", formatVersion: 1, id: "sample", version: 1, name: "Sample", size: { w: 12, h: 12 },
+    params: { lvl: { type: "int", default: 2, min: 0, max: 5 }, on: { type: "bool", default: true } },
+    ops: [
+      { op: "rect", x: -2, y: 0, w: 10, h: 10, mat: "crate", shade: { kind: "flat", shade: 0.5, noise: { kind: "vnoise", scale: 3, amp: 0.25, salt: 7 } } },
+      { op: "ellipse", cx: 6, cy: 6, rx: 4, ry: 3, mat: "stone", shade: { kind: "sphere", noise: { kind: "fbm", scale: 4, amp: 0.2, octaves: 3 } }, when: { param: "on", eq: true } },
+      { op: "rect", x: 1, y: 1, w: 3, h: 3, mat: "leaf", shade: { kind: "lightShift", base: 4, delta: 2 }, when: { param: "lvl", gte: 2, lte: 4 } },
+      { op: "stamp", x: 0, y: 0, mat: "leaf", rows: ["45", ".6"], flip: true, shift: 1 },
+      { op: "place", x: 0, y: 0, rows: ["MM", "MM"], legend: { M: { mat: "leaf", step: 5 } }, keep: ["crate"] },
+      { op: "put", points: [[-5, -5], [99, 99], [11, 11]], mat: "leaf", step: 4 },
+    ],
+  };
+  const a = bakeRecipe(rec, { lvl: 2, on: true }, 11, 32), b = bakeRecipe(rec, { lvl: 2, on: true }, 11, 32), c = bakeRecipe(rec, { lvl: 2, on: true }, 12, 32);
+  const gated = bakeRecipe(rec, { lvl: 5, on: false }, 11, 32), warned = bakeRecipe(rec, { lvl: 99, bogus: 1 }, 11, 32);
+  assert.ok(a.ok && b.ok && c.ok && gated.ok && warned.ok);
+  assert.deepEqual(a.baked.rgba, b.baked.rgba);
+  assert.notEqual(sha(a.baked.rgba), sha(c.baked.rgba));
+  assert.notEqual(sha(a.baked.rgba), sha(gated.baked.rgba));
+  assert.deepEqual(warned.baked.warnings.map((w) => [w.code, w.param]), [["recipeParamInvalid", "bogus"], ["recipeParamInvalid", "lvl"]]);
+  assert.deepEqual(warned.baked.rgba, a.baked.rgba);
+  const huge: ArtRecipe = { kind: "art-recipe", formatVersion: 1, id: "big", version: 1, name: "Big", size: { w: 256, h: 256 }, ops: Array.from({ length: 5 }, () => ({ op: "rect", x: 0, y: 0, w: 256, h: 256, mat: "stone", shade: { kind: "flat", step: 2 } })) };
+  const over = bakeRecipe(huge);
+  assert.equal(over.ok ? "ok" : over.code, "recipeOverBudget");
+});
+test("RE1b moss-crate sample: bakes deterministically at tile 32 to pinned sha256 with crate shadow and foot", () => {
+  const r1 = bakeRecipe(MOSS_CRATE, undefined, 0, 32), r2 = bakeRecipe(MOSS_CRATE, { moss: 2, lush: true, trim: "leaf" }, 0, 32);
+  assert.ok(r1.ok && r2.ok);
+  assert.deepEqual([r1.baked.w, r1.baked.h, r1.baked.foot, r1.baked.k, r1.baked.shadow.length], [19, 27, [10, 26], 1.3, 2]);
+  assert.deepEqual(r1.baked.rgba, r2.baked.rgba);
+  assert.equal(sha(r1.baked.rgba), MOSS_SHA);
+  const g = newGrid(2, 2, null);
+  for (const [x, y] of [[-1, 0], [2, 0], [0, 2]] as const) put(g, x, y, "leaf", 4);
+  assert.deepEqual(g.mat, [null, null, null, null]);
+});
+test("RE1b bounded LRU cache: canonicalParams, seed/tile keying, hit/miss, count and byte eviction", () => {
+  assert.deepEqual([RECIPE_CACHE_MAX_ENTRIES, RECIPE_CACHE_MAX_BYTES], [64, 8 * 1024 * 1024]);
+  assert.equal(canonicalParams(MOSS_CRATE, { trim: "leaf", moss: 2 }), canonicalParams(MOSS_CRATE, { moss: 2, lush: true, trim: "leaf" }));
+  const cache = createRecipeCache(2, 100000);
+  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 2 }, 0, 32).ok);
+  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { lush: true, moss: 2, trim: "leaf" }, 0, 32).ok);
+  assert.deepEqual(cache.stats(), { hits: 1, misses: 1, entries: 1, bytes: 19 * 27 * 4 });
+  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 1 }, 0, 32).ok);
+  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 2 }, 0, 32).ok);
+  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 0 }, 0, 32).ok);
+  assert.equal(cache.stats().entries, 2);
+  assert.ok(cache.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 2 }, 0, 32).ok);
+  assert.equal(cache.stats().hits, 3);
+  const byteCap = createRecipeCache(10, 19 * 27 * 4);
+  assert.ok(byteCap.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 1 }, 0, 32).ok);
+  assert.ok(byteCap.getOrBake("moss-crate@1", MOSS_CRATE, { moss: 1 }, 1, 32).ok);
+  assert.deepEqual([byteCap.stats().entries, byteCap.stats().bytes], [1, 19 * 27 * 4]);
+});
+const HUGE_SCRIPT = 'import { bakeRecipe } from "./src/art/index.ts"; const head = { kind: "art-recipe", formatVersion: 1, id: "huge", version: 1, name: "Huge", size: { w: 19, h: 27 } }, shade = { kind: "flat", step: 1 }, out = {}, t0 = performance.now(); for (const [k, op] of Object.entries({ ellipse: { op: "ellipse", cx: 5, cy: 5, rx: 1e9, ry: 1e9, mat: "leaf", shade }, full: { op: "rect", x: 0, y: 0, w: 19, h: 27, mat: "leaf", shade }, rect: { op: "rect", x: 0, y: 3, w: 1e8, h: 2, mat: "leaf", shade }, row: { op: "rect", x: 0, y: 3, w: 19, h: 2, mat: "leaf", shade } })) { const a = bakeRecipe({ ...head, ops: [op] }), b = bakeRecipe({ ...head, ops: [op] }); out[k] = a.ok && b.ok ? Buffer.from(a.baked.rgba).toString("hex") + (Buffer.from(a.baked.rgba).equals(Buffer.from(b.baked.rgba)) ? "" : "!") : "fail"; } console.log(JSON.stringify({ ...out, ms: performance.now() - t0 }));';
+test("RE1b bounded work: an ellipse with rx=ry=1e9 and a rect 1e8 wide bake in well under a second, deterministically", () => {
+  const run = spawnSync(process.execPath, ["--input-type=module", "-e", HUGE_SCRIPT], { encoding: "utf8", timeout: 5000, killSignal: "SIGKILL" });
+  assert.equal(run.status, 0, "huge off-canvas ellipse and rect must finish (child killed or failed otherwise)");
+  const got = JSON.parse(run.stdout.trim()) as Record<string, string | number>;
+  assert.ok(typeof got.ms === "number" && got.ms < 1000, `huge bakes took ${got.ms} ms`);
+  assert.ok(got.ellipse === got.full && got.rect === got.row && !String(got.ellipse).endsWith("!"), "huge bakes are deterministic and equal their in-canvas equivalents");
+});
```
