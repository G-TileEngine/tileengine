# Step RE1d — Editor recipe draws, Objects picker & carried RE1b/RE1c fixes

**Done means:** the maker's Objects picker lists valid project `recipes/<id>@<version>.json` entries (with nearest-neighbour 28 px PNG swatches and zero recipe-editing UI), tapping and placing a recipe writes `objects[].recipe = { ref }` without `assetId` and renders it on the editor grid via `resolveRecipeTile(map, settings)` (foot-aligned, nearest-neighbour, pan preserved, no overflow at 360 px, Blocks/Nudge/Move/Delete/Undo all working), and all five carried RE1b/RE1c fixes plus `recipeRefMissing` structured detail and `recipeArtRows` (H4 when used, warning when unused) land with 10 new tests (FLOOR `1420` -> `1430`), 385 counted numstat lines (+359 -26), `npm run green` 1430/0, 8/8 plants CAUGHT, b2s 37/37 ok, Checks r1 7/7 pass, and all four permanent pins plus `gh-pages` `081c9b94` untouched.

## Scope & layer rules

- **Editor-only draws in RE1d:** runtime/Test canvas recipe drawing and the moss-crate showcase fixture in `data/templates/demo.tileproj` are explicitly deferred to **RE1e** (keep Editor/Test parity-ready: both use `resolveRecipeTile(map, settings)` and the shared `src/art/` baker).
- **Zero recipe-editing UI in M1:** Objects picker lists recipe chips alongside object sprites; placed recipe objects open the existing `placedSheet` (Blocks, Nudge, Move, Delete, Done) with no `<input>`, `<textarea>`, or `<select>`.
- **Layer rules (pinned `.dependency-cruiser.cjs`):** `src/project/` never imports `src/art/`; `src/editor/stage/recipe-art.ts` stays pure/stateless (`check:state OK`); module-level bounded caches (`createRecipeCache()` + 64-entry PNG data-URL cache) live in `tools/maker/recipe-pictures.ts` next to `tools/maker/map-pictures.ts`. Pure-JS uncompressed PNG encoding (`encodePngDataUrl`) avoids Node builtins so `tools/maker/build.ts` bundles cleanly for browser mobile-first (390x844 / 360 px).
- **Nothing game-specific in `src/core/` or `src/sim/`:** neither folder is touched.

## Carried deferrals & EA rulings

1. **Named Law 12 baseTile constants (`src/art/recipe-bake.ts`, `src/art/index.ts`):** `RECIPE_BASE_TILE_32 = 32` and `RECIPE_BASE_TILE_48 = 48` exported from `src/art/index.ts`.
2. **Tile-48 crop and foot mapping fix (`src/art/recipe-bake.ts`, RE1b origin):** when `ops[0]` is an active `base` op, `baseMade = baseMake(baseTile)` is computed upfront and the canvas expands to `Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.w, baseMade.sprite.w))` x `Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.h, baseMade.sprite.h))`. At tile 32 on 19x27 moss-crate, output is byte-identical (`5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, 19x27, foot `[10, 26]`); at tile 48, canvas expands to 27x40 (zero crop) with foot `[14, 39]` strictly inside bounds.
3. **Unused prototype-named legend keys (`src/art/recipe-validate.ts`, `src/project/read/recipe.ts`, QA RE1c1 r2/r3):** both validators reject legend keys where `k.length !== 1 || Object.hasOwn(Object.prototype, k)`.
4. **Tightened `recipe: null` check/wording (`src/project/read/project-recipes.ts`):** `hasRecipe` excludes `null`; `nullRecipe` triggers H2 `invalidValue` with detail `"bad recipe object"`, never `"both assetId and recipe"`.
5. **Prototype-named `params` keys (`src/project/read/project-recipes.ts`, QA RE1c2 post-merge):** `params` lookup uses `Object.hasOwn(decls, k) ? decls[k] : undefined` so `"__proto__"`, `"toString"`, `"constructor"` emit `recipeParamInvalid` warning.
6. **Structured `recipeRefMissing` detail (`src/project/read/project-recipes.ts`):** detail is `JSON.stringify({ ref, objectId, mapId })` (CN-032 / r45).
7. **Bake-time palette/base validation severity (`src/editor/stage/recipe-art.ts`):** `recipeArtRows(files)` emits H4 `recipeInvalid` when a recipe with a bad palette/base is referenced on any map, and a `warning` when unused.
8. **Explicit deferrals to RE1e / later:**
   - Runtime/Test canvas recipe drawing, Editor/Test visual parity smoke, and moss-crate showcase fixture in `data/templates/demo.tileproj` -> **RE1e**.
   - Wiring `recipeArtRows` into Test/Build gate if project-load needs bake-time palette/base blocking before Test -> **RE1e** (helper already shipped in `src/editor/stage/recipe-art.ts`).
   - `recipeExportDeferred` removal / export baking -> **post-M1**.
   - Recipe authoring/editing UI (Sprite Studio / Recipe editor) -> **post-M1**.

## Files

| File | Action | Blob |
|---|---|---|
| `src/art/index.ts` | M | `50a7259` |
| `src/art/recipe-bake.ts` | M | `99674d7` |
| `src/art/recipe-validate.ts` | M | `6ff8a94` |
| `src/editor/stage/objects.ts` | M | `c9370dc` |
| `src/editor/stage/recipe-art.ts` | A | `fda103f` |
| `src/project/read/project-recipes.ts` | M | `f832a4e` |
| `src/project/read/recipe.ts` | M | `3334473` |
| `tests/FLOOR` | M | `4efaa29` |
| `tests/art/re1d-recipe-fixes.test.ts` | A | `0d5d3d2` |
| `tests/tools/re1d-editor-recipes.test.ts` | A | `f383a3f` |
| `tools/maker/recipe-pictures.ts` | A | `cf22df7` |
| `tools/maker/stage.ts` | M | `1d7edbb` |

## Reference diff (EA trial `46b2ac98`, tree `8d680a86`; full diff from main `c6a2a482`, same as `re1d-trial.patch`)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 460d610..50a7259 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -3,5 +3,5 @@ export { outlineRgb, PALETTE, ramp, rgb, stepOf, type Palette, type Rgb } from "
 export { canvasSprite, colourise, ellipse, gridSprite, newCanvas, newGrid, outlineOf, place, put, rect, stamp, stampAt, type Canvas, type Grid, type Legend, type Made, type Shade, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 export { bakeBase, BASES, crateBase, crateGrid } from "./bases.ts";
 export { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_OPS, RECIPE_MAX_PARAMS, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeNoise, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeCheck, type RecipeFail } from "./recipe-validate.ts";
-export { bakeRecipe, canonicalParams, resolveParams, type BakedRecipe, type BakeResult, type RecipeParamValues, type RecipeWarning } from "./recipe-bake.ts";
+export { bakeRecipe, canonicalParams, RECIPE_BASE_TILE_32, RECIPE_BASE_TILE_48, resolveParams, type BakedRecipe, type BakeResult, type RecipeParamValues, type RecipeWarning } from "./recipe-bake.ts";
 export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, type RecipeCache, type RecipeCacheStats } from "./recipe-cache.ts";
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index 6f972dc..99674d7 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -2,11 +2,12 @@ import { BASES } from "./bases.ts";
 import { at, clamp, fbm, sphere, vnoise } from "./blocks.ts";
 import { PALETTE, ramp } from "./palette.ts";
 import { colourise, type Shadow, type Sprite, type Tile } from "./sprite.ts";
-import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
+import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
 export type RecipeParamValues = Readonly<Record<string, string | number | boolean>>;
 export type RecipeWarning = { readonly code: "recipeParamInvalid"; readonly param: string; readonly reason: string };
 export type BakedRecipe = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly foot: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly warnings: readonly RecipeWarning[] };
 export type BakeResult = { readonly ok: true; readonly baked: BakedRecipe } | RecipeFail;
+export const RECIPE_BASE_TILE_32: Tile = 32, RECIPE_BASE_TILE_48: Tile = 48;
 const NO_PARAMS: Readonly<Record<string, ArtRecipeParam>> = {}, NO_SHADOW: readonly Shadow[] = [], ZERO_STEP = 0;
 function paramOk(s: ArtRecipeParam, v: unknown): boolean {
   if (s.type === "ramp") return typeof v === "string" && Object.hasOwn(PALETTE.ramps, v);
@@ -47,7 +48,10 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
   const checked = validateArtRecipe(doc);
   if (!checked.ok) return checked;
   seed = seed === undefined ? RECIPE_DEFAULT_SEED : seed;
-  const recipe = checked.recipe, { resolved, warnings } = resolveParams(recipe, params), w = recipe.size.w, h = recipe.size.h, n = w * h;
+  const recipe = checked.recipe, { resolved, warnings } = resolveParams(recipe, params), baseTile: Tile = tile === RECIPE_BASE_TILE_48 ? RECIPE_BASE_TILE_48 : RECIPE_BASE_TILE_32;
+  const first = recipe.ops[0], baseMake = first !== undefined && first.op === "base" && whenPasses(first.when, resolved) && Object.hasOwn(BASES, first.id) ? BASES[first.id] : undefined;
+  const baseMade = baseMake === undefined ? null : baseMake(baseTile);
+  const w = Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.w, baseMade === null ? 0 : baseMade.sprite.w)), h = Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.h, baseMade === null ? 0 : baseMade.sprite.h)), n = w * h;
   const mat: (string | null)[] = Array.from({ length: n }, () => null), step = Array.from({ length: n }, () => -1), sh = Array.from({ length: n }, () => 0), nolin = Array.from({ length: n }, () => false);
   let writes = 0, foot: readonly [number, number] = recipe.foot === undefined ? [Math.floor(w / 2), h - 1] : recipe.foot;
   let k = recipe.k === undefined ? RECIPE_DEFAULT_K : recipe.k, shadow: readonly Shadow[] = recipe.shadow === undefined ? NO_SHADOW : recipe.shadow;
@@ -65,9 +69,9 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
   const applyOp = (op: ArtRecipeOp): boolean => {
     if (!whenPasses(op.when, resolved)) return true;
     if (op.op === "base") {
-      const make = Object.hasOwn(BASES, op.id) ? BASES[op.id] : undefined, baseTile: Tile = tile === 48 ? 48 : 32;
+      const make = Object.hasOwn(BASES, op.id) ? BASES[op.id] : undefined;
       if (make === undefined) return false;
-      const made = make(baseTile), bs = made.sprite;
+      const made = baseMade === null ? make(baseTile) : baseMade, bs = made.sprite;
       foot = recipe.foot === undefined ? bs.foot : foot;
       k = recipe.k === undefined ? made.k : k;
       shadow = recipe.shadow === undefined ? made.shadow : shadow;
diff --git a/src/art/recipe-validate.ts b/src/art/recipe-validate.ts
index b6019a9..6ff8a94 100644
--- a/src/art/recipe-validate.ts
+++ b/src/art/recipe-validate.ts
@@ -102,7 +102,7 @@ function checkOp(o: unknown, i: number, paramKeys: ReadonlySet<string>): string
   if (!isInt(o.x) || !isInt(o.y) || !Array.isArray(o.rows) || o.rows.length === 0 || !o.rows.every((r) => typeof r === "string") || !isRec(o.legend)) return `op[${i}] bad place`;
   if (o.keep !== undefined && (!Array.isArray(o.keep) || !o.keep.every((m) => rampLen(m) >= 0))) return `op[${i}] bad place keep`;
   for (const [k, v] of Object.entries(o.legend)) {
-    if (!isRec(v) || !onlyKeys(v, LEGEND_KEYS) || rampLen(v.mat) < 0 || !goodStep(v.mat as string, v.step)) return `op[${i}] bad legend "${k}"`;
+    if (k.length !== 1 || Object.hasOwn(Object.prototype, k) || !isRec(v) || !onlyKeys(v, LEGEND_KEYS) || rampLen(v.mat) < 0 || !goodStep(v.mat as string, v.step)) return `op[${i}] bad legend "${k}"`;
   }
   for (const r of o.rows as string[]) {
     for (const ch of r) {
diff --git a/src/editor/stage/objects.ts b/src/editor/stage/objects.ts
index ce1c092..c9370dc 100644
--- a/src/editor/stage/objects.ts
+++ b/src/editor/stage/objects.ts
@@ -5,17 +5,33 @@ type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const side = (v: unknown): number => (typeof v === "number" && Number.isInteger(v) ? v : 0);
-/** A placed object the maker shows: its list index, asset, standing cells, and its drawn nudge (none when bad). */
-export type Placed = { readonly index: number; readonly assetId: string; readonly seat: Seat; readonly cells: readonly Sq[]; readonly nudge: { readonly x: number; readonly y: number } };
+/** A placed recipe reference on a map object. */
+export type PlacedRecipe = { readonly ref: string; readonly params?: Readonly<Record<string, string | number | boolean>>; readonly seed?: number };
+/** A placed object the maker shows: its list index, asset or recipe, standing cells, and its drawn nudge (none when bad). */
+export type Placed = { readonly index: number; readonly assetId: string | null; readonly recipe: PlacedRecipe | null; readonly seat: Seat; readonly cells: readonly Sq[]; readonly nudge: { readonly x: number; readonly y: number } };
 const NO_NUDGE = { x: 0, y: 0 } as const;
 const rowsOf = (map: Obj): unknown[] => [...list(map["objects"])];
-/** The map's standing objects (the grid's rule, standAll) that name an asset, in list order. */
+function recipeOf(row: Obj): PlacedRecipe | null {
+  const rec = row["recipe"];
+  if (!isObj(rec) || typeof rec["ref"] !== "string" || rec["ref"].length === 0) return null;
+  const out: { ref: string; params?: Readonly<Record<string, string | number | boolean>>; seed?: number } = { ref: rec["ref"] };
+  if (isObj(rec["params"])) {
+    out.params = rec["params"] as Readonly<Record<string, string | number | boolean>>;
+  }
+  if (typeof rec["seed"] === "number" && Number.isInteger(rec["seed"])) {
+    out.seed = rec["seed"];
+  }
+  return out;
+}
+/** The map's standing objects (the grid's rule, standAll) that name an asset or a recipe, in list order. */
 export function placedRows(map: Obj, tile: TileSize): Placed[] {
   const rows = rowsOf(map), seats = rows.map(seatOf), out: Placed[] = [];
   standAll(seats, side(map["cols"]), side(map["rows"])).forEach((stand, index) => {
     const row = rows[index], seat = seats[index];
-    if (stand.code === null && isObj(row) && typeof row["assetId"] === "string" && seat !== undefined) {
-      out.push({ index, assetId: row["assetId"], seat, cells: stand.cells, nudge: readNudge(row["nudge"], tile).nudge ?? NO_NUDGE });
+    if (stand.code !== null || !isObj(row) || seat === undefined) return;
+    const assetId = typeof row["assetId"] === "string" ? row["assetId"] : null, recipe = assetId === null ? recipeOf(row) : null;
+    if (assetId !== null || recipe !== null) {
+      out.push({ index, assetId, recipe, seat, cells: stand.cells, nudge: readNudge(row["nudge"], tile).nudge ?? NO_NUDGE });
     }
   });
   return out;
@@ -42,6 +58,10 @@ const edit = (map: Obj, index: number, change: (row: Obj) => Obj): Obj => withRo
 export function addObject(map: Obj, id: string, assetId: string, at: Sq, fp: Footprint = ONE_CELL, blocks = false): Obj {
   return withRows(map, [...rowsOf(map), { id, assetId, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);
 }
+/** A new recipe `objects[]` row at the end of the list: id, `recipe: { ref }`, `at`, footprint and blocks. */
+export function addRecipeObject(map: Obj, id: string, ref: string, at: Sq, fp: Footprint = ONE_CELL, blocks = false): Obj {
+  return withRows(map, [...rowsOf(map), { id, recipe: { ref }, at: { c: at.c, r: at.r }, footprint: { w: fp.w, h: fp.h }, blocks }]);
+}
 export const moveObject = (map: Obj, index: number, at: Sq): Obj => edit(map, index, (row) => ({ ...row, at: { c: at.c, r: at.r } }));
 export const setBlocks = (map: Obj, index: number, on: boolean): Obj => edit(map, index, (row) => ({ ...row, blocks: on }));
 export const removeObject = (map: Obj, index: number): Obj => withRows(map, rowsOf(map).filter((_row, i) => i !== index));
diff --git a/src/editor/stage/recipe-art.ts b/src/editor/stage/recipe-art.ts
new file mode 100644
index 0000000..fda103f
--- /dev/null
+++ b/src/editor/stage/recipe-art.ts
@@ -0,0 +1,93 @@
+import { validateArtRecipe } from "../../art/index.ts";
+import { ONE_CELL, type Footprint } from "../../core/grid/index.ts";
+import type { Doc, ProjectFiles, ReportRow } from "../../project/load/types.ts";
+import { RECIPE_FILE_RE, readRecipeDoc } from "../../project/read/recipe.ts";
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const ZERO_BYTE = 0, BLOCK_MAX = 65535, ADLER_MOD = 65521, PNG_SIG = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
+/** Prefix for recipe chips in the Objects picker (Law 12). */
+export const RECIPE_CHIP_PREFIX = "recipe:";
+export const recipeRefOfChip = (id: string): string | null => (id.startsWith(RECIPE_CHIP_PREFIX) ? id.slice(RECIPE_CHIP_PREFIX.length) : null);
+export type RecipeChoice = { readonly ref: string; readonly name: string; readonly footprint: Footprint; readonly doc: Doc };
+/** Valid art-recipe v1 docs in the project, sorted by ref, for the Objects picker. */
+export function recipeDocsOf(files: ProjectFiles): RecipeChoice[] {
+  const out: RecipeChoice[] = [];
+  for (const path of Object.keys(files).sort()) {
+    const m = RECIPE_FILE_RE.exec(path), raw = files[path];
+    if (m === null || m[1] === undefined || !isObj(raw)) continue;
+    const rd = readRecipeDoc(raw, m[1], Number(m[2]));
+    if (!rd.ok || !validateArtRecipe(raw).ok) continue;
+    const fp = Array.isArray(raw["footprint"]) && typeof raw["footprint"][0] === "number" && typeof raw["footprint"][1] === "number" ? { w: raw["footprint"][0], h: raw["footprint"][1] } : ONE_CELL;
+    out.push({ ref: rd.ref, name: typeof raw["name"] === "string" ? raw["name"] : rd.ref, footprint: fp, doc: raw });
+  }
+  return out;
+}
+/** Bake-time palette and built-in base checks for recipes/: H4 recipeInvalid when used on any map, warning when unused (RE1c2 deferral). */
+export function recipeArtRows(files: ProjectFiles): ReportRow[] {
+  const used = new Set<string>(), rows: ReportRow[] = [];
+  for (const [path, doc] of Object.entries(files)) {
+    if (!path.startsWith("maps/") || !isObj(doc) || !Array.isArray(doc["objects"])) continue;
+    for (const obj of doc["objects"]) {
+      if (isObj(obj) && isObj(obj["recipe"]) && typeof obj["recipe"]["ref"] === "string") {
+        used.add(obj["recipe"]["ref"]);
+      }
+    }
+  }
+  for (const path of Object.keys(files).sort()) {
+    const m = RECIPE_FILE_RE.exec(path), raw = files[path];
+    if (m === null || m[1] === undefined || !isObj(raw)) continue;
+    const rd = readRecipeDoc(raw, m[1], Number(m[2]));
+    if (!rd.ok) continue;
+    const checked = validateArtRecipe(raw);
+    if (!checked.ok) {
+      rows.push({ code: checked.code, severity: used.has(rd.ref) ? "hard" : "warning", path, detail: checked.reason });
+    }
+  }
+  return rows;
+}
+function crc32(buf: Uint8Array): number {
+  let c = 0xffffffff;
+  for (let i = 0; i < buf.length; i++) {
+    c ^= buf[i] ?? ZERO_BYTE;
+    for (let b = 0; b < 8; b++) c = (c & 1) !== 0 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
+  }
+  return (c ^ 0xffffffff) >>> 0;
+}
+function pngChunk(type: string, data: Uint8Array): Uint8Array {
+  const out = new Uint8Array(12 + data.length), view = new DataView(out.buffer);
+  view.setUint32(0, data.length);
+  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
+  out.set(data, 8);
+  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
+  return out;
+}
+/** Pure-JS uncompressed PNG data URL for RGBA pixels (works in browser and Node, no DOM or node:zlib). */
+export function encodePngDataUrl(w: number, h: number, rgba: Uint8Array): string {
+  const rowBytes = w * 4 + 1, raw = new Uint8Array(h * rowBytes);
+  for (let y = 0; y < h; y++) raw.set(rgba.subarray(y * w * 4, (y + 1) * w * 4), y * rowBytes + 1);
+  let s1 = 1, s2 = 0;
+  for (let i = 0; i < raw.length; i++) {
+    s1 = (s1 + (raw[i] ?? ZERO_BYTE)) % ADLER_MOD;
+    s2 = (s2 + s1) % ADLER_MOD;
+  }
+  const blocks = Math.max(1, Math.ceil(raw.length / BLOCK_MAX)), z = new Uint8Array(2 + blocks * 5 + raw.length + 4);
+  z.set([0x78, 0x01], 0);
+  let pos = 2;
+  for (let off = 0, b = 0; b < blocks; b++, off += BLOCK_MAX) {
+    const len = Math.min(BLOCK_MAX, raw.length - off), nlen = (~len) & 0xffff;
+    z.set([b === blocks - 1 ? 1 : 0, len & 0xff, (len >>> 8) & 0xff, nlen & 0xff, (nlen >>> 8) & 0xff], pos);
+    z.set(raw.subarray(off, off + len), pos + 5);
+    pos += 5 + len;
+  }
+  new DataView(z.buffer).setUint32(pos, ((s2 << 16) | s1) >>> 0);
+  const ihdr = new Uint8Array(13), iv = new DataView(ihdr.buffer);
+  iv.setUint32(0, w);
+  iv.setUint32(4, h);
+  ihdr.set([8, 6], 8);
+  const parts = [PNG_SIG, pngChunk("IHDR", ihdr), pngChunk("IDAT", z), pngChunk("IEND", new Uint8Array(0))];
+  const png = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
+  parts.reduce((off, p) => (png.set(p, off), off + p.length), 0);
+  let bin = "";
+  for (let i = 0; i < png.length; i++) bin += String.fromCharCode(png[i] ?? ZERO_BYTE);
+  return "data:image/png;base64," + btoa(bin);
+}
diff --git a/src/project/read/project-recipes.ts b/src/project/read/project-recipes.ts
index 73135b0..f832a4e 100644
--- a/src/project/read/project-recipes.ts
+++ b/src/project/read/project-recipes.ts
@@ -79,9 +79,10 @@ export function readProjectRecipes(docs: ProjectFiles, manifest: Obj, maps: Read
       if (!isObj(obj)) continue;
       const hasAsset = typeof obj["assetId"] === "string" && obj["assetId"].length > 0;
       const badAsset = Object.hasOwn(obj, "assetId") && obj["assetId"] !== undefined && !hasAsset;
-      const hasRecipe = Object.hasOwn(obj, "recipe") && obj["recipe"] !== undefined;
-      if (badAsset || hasAsset === hasRecipe) {
-        rows.push(row("invalidValue", "hard", `${mp}#/objects/${i}`, hasAsset && hasRecipe ? "both assetId and recipe" : "needs assetId or recipe"));
+      const hasRecipe = Object.hasOwn(obj, "recipe") && obj["recipe"] !== undefined && obj["recipe"] !== null;
+      const nullRecipe = Object.hasOwn(obj, "recipe") && obj["recipe"] === null;
+      if (badAsset || nullRecipe || hasAsset === hasRecipe) {
+        rows.push(row("invalidValue", "hard", `${mp}#/objects/${i}`, nullRecipe ? "bad recipe object" : hasAsset && hasRecipe ? "both assetId and recipe" : "needs assetId or recipe"));
         continue;
       }
       if (!hasRecipe) continue;
@@ -109,7 +110,7 @@ export function readProjectRecipes(docs: ProjectFiles, manifest: Obj, maps: Read
         continue;
       }
       if (!seenRefs.has(ref)) {
-        rows.push(row("recipeRefMissing", "hard", `${base}/ref`, ref));
+        rows.push(row("recipeRefMissing", "hard", `${base}/ref`, JSON.stringify({ ref, objectId: typeof obj["id"] === "string" ? obj["id"] : "", mapId: mid })));
         continue;
       }
       const rdoc = recipes[ref];
@@ -121,7 +122,7 @@ export function readProjectRecipes(docs: ProjectFiles, manifest: Obj, maps: Read
       }
       const decls = isObj(rdoc["params"]) ? rdoc["params"] : {};
       for (const [k, v] of Object.entries(rawP)) {
-        const d = decls[k];
+        const d = Object.hasOwn(decls, k) ? decls[k] : undefined;
         if (!isObj(d)) {
           rows.push(row("recipeParamInvalid", "warning", `${base}/params/${k}`, "unknown param"));
           continue;
diff --git a/src/project/read/recipe.ts b/src/project/read/recipe.ts
index cdb27b8..3334473 100644
--- a/src/project/read/recipe.ts
+++ b/src/project/read/recipe.ts
@@ -96,8 +96,8 @@ function checkOp(o: unknown, i: number, paramKeys: ReadonlySet<string>): string
   if (o["op"] === "stamp") return typeof o["mat"] === "string" && o["mat"].length > 0 && isInt(o["x"]) && isInt(o["y"]) && Array.isArray(o["rows"]) && o["rows"].length > 0 && o["rows"].every((r) => typeof r === "string") && (o["flip"] === undefined || typeof o["flip"] === "boolean") && (o["shift"] === undefined || isInt(o["shift"])) ? null : `op[${i}] bad stamp`;
   if (!isInt(o["x"]) || !isInt(o["y"]) || !Array.isArray(o["rows"]) || o["rows"].length === 0 || !o["rows"].every((r) => typeof r === "string") || !isObj(o["legend"])) return `op[${i}] bad place`;
   if (o["keep"] !== undefined && (!Array.isArray(o["keep"]) || !o["keep"].every((m) => typeof m === "string" && m.length > 0))) return `op[${i}] bad keep`;
-  for (const v of Object.values(o["legend"])) {
-    if (!isObj(v) || !onlyKeys(v, LEGEND_KEYS) || typeof v["mat"] !== "string" || v["mat"].length === 0 || !isInt(v["step"]) || v["step"] < 0) return `op[${i}] bad legend`;
+  for (const [k, v] of Object.entries(o["legend"])) {
+    if (k.length !== 1 || Object.hasOwn(Object.prototype, k) || !isObj(v) || !onlyKeys(v, LEGEND_KEYS) || typeof v["mat"] !== "string" || v["mat"].length === 0 || !isInt(v["step"]) || v["step"] < 0) return `op[${i}] bad legend`;
   }
   return null;
 }
diff --git a/tests/FLOOR b/tests/FLOOR
index aa10053..4efaa29 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1420
+1430
diff --git a/tests/art/re1d-recipe-fixes.test.ts b/tests/art/re1d-recipe-fixes.test.ts
new file mode 100644
index 0000000..0d5d3d2
--- /dev/null
+++ b/tests/art/re1d-recipe-fixes.test.ts
@@ -0,0 +1,64 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { test } from "node:test";
+import { bakeRecipe, RECIPE_BASE_TILE_32, RECIPE_BASE_TILE_48, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
+import { recipeArtRows } from "../../src/editor/stage/recipe-art.ts";
+import { readProject } from "../../src/project/load/index.ts";
+import { readRecipeDoc } from "../../src/project/read/recipe.ts";
+import { loadFixture } from "../tools/demo-fixture.ts";
+const MAP = "maps/map_01JDAM00000000000000000001.json";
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
+const demoWith = (objs: unknown[], extra: Record<string, unknown> = {}): Record<string, unknown> => {
+  const files = { ...(structuredClone(loadFixture()) as Record<string, unknown>), ...extra };
+  (files[MAP] as { objects: unknown[] }).objects.push(...objs);
+  return files;
+};
+test("RE1d Law 12 baseTile constants + tile-48 zero-crop canvas & foot inside bounds (tile-32 hash unchanged)", () => {
+  assert.deepEqual([RECIPE_BASE_TILE_32, RECIPE_BASE_TILE_48], [32, 48]);
+  const r32 = bakeRecipe(MOSS_CRATE, undefined, undefined, 32), r48 = bakeRecipe(MOSS_CRATE, undefined, undefined, 48);
+  assert.equal(r32.ok && r48.ok, true);
+  if (!r32.ok || !r48.ok) return;
+  assert.deepEqual([r32.baked.w, r32.baked.h, r32.baked.foot], [19, 27, [10, 26]]);
+  assert.equal(createHash("sha256").update(r32.baked.rgba).digest("hex"), "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6");
+  assert.deepEqual([r48.baked.w, r48.baked.h, r48.baked.foot], [27, 40, [14, 39]]);
+  assert.equal(r48.baked.foot[0] >= 0 && r48.baked.foot[0] < r48.baked.w && r48.baked.foot[1] >= 0 && r48.baked.foot[1] < r48.baked.h, true);
+});
+test("RE1d unused prototype-named legend keys rejected by validateArtRecipe and readRecipeDoc", () => {
+  for (const badKey of ["toString", "constructor", "valueOf"]) {
+    const bad = { ...MOSS_CRATE, ops: [{ op: "place", x: 0, y: 0, rows: ["m"], legend: { m: { mat: "leaf", step: 4 }, [badKey]: { mat: "leaf", step: 5 } } }] };
+    assert.deepEqual([validateArtRecipe(bad).ok, readRecipeDoc(bad, "moss-crate", 1).ok], [false, false]);
+  }
+});
+test("RE1d recipe: null triggers H2 invalidValue bad recipe object, never both assetId and recipe", () => {
+  const load = readProject(demoWith([{ id: "o1", assetId: "asset_07aac8f778572536", recipe: null, at: { c: 0, r: 0 } }, { id: "o2", recipe: null, at: { c: 1, r: 0 } }]));
+  assert.equal(load.report.some((r) => (r.detail ?? "").includes("both assetId and recipe")), false);
+  assert.equal(load.report.filter((r) => r.code === "invalidValue" && r.severity === "hard" && r.detail === "bad recipe object").length, 2);
+});
+test("RE1d recipeRefMissing detail carries structured {ref, objectId, mapId}", () => {
+  const load = readProject(demoWith([{ id: "obj_miss", recipe: { ref: "moss-crate@1" }, at: { c: 0, r: 0 } }]));
+  const row = load.report.find((r) => r.code === "recipeRefMissing");
+  assert.ok(row?.detail !== undefined);
+  assert.deepEqual(JSON.parse(row.detail), { ref: "moss-crate@1", objectId: "obj_miss", mapId: "map_01JDAM00000000000000000001" });
+});
+test("RE1d recipeArtRows: H4 recipeInvalid when used on a map, warning when unused", () => {
+  const badPal = { ...MOSS_CRATE, ops: [{ op: "put", points: [[0, 0]], mat: "missing", step: 1 }] };
+  const badBase = { ...MOSS_CRATE, id: "crate-bad", ops: [{ op: "base", id: "nope" }] };
+  const rows = recipeArtRows(demoWith([{ id: "o1", recipe: { ref: "moss-crate@1" }, at: { c: 0, r: 0 } }], { "recipes/moss-crate@1.json": badPal, "recipes/crate-bad@1.json": badBase }));
+  assert.equal(rows.some((r) => r.path === "recipes/moss-crate@1.json" && r.code === "recipeInvalid" && r.severity === "hard"), true);
+  assert.equal(rows.some((r) => r.path === "recipes/crate-bad@1.json" && r.code === "recipeInvalid" && r.severity === "warning"), true);
+});
+test("RE1d params key __proto__ and prototype names emit recipeParamInvalid warning via Object.hasOwn", () => {
+  const params = JSON.parse('{"__proto__":1,"toString":1}') as Record<string, unknown>;
+  const load = readProject(demoWith([{ id: "o_proto", recipe: { ref: "moss-crate@1", params }, at: { c: 0, r: 0 } }], { "recipes/moss-crate@1.json": MOSS_CRATE }));
+  const paths = load.report.filter((r) => r.code === "recipeParamInvalid" && r.severity === "warning").map((r) => r.path);
+  assert.equal(paths.some((p) => p.endsWith("/params/__proto__")) && paths.some((p) => p.endsWith("/params/toString")), true);
+});
diff --git a/tests/tools/re1d-editor-recipes.test.ts b/tests/tools/re1d-editor-recipes.test.ts
new file mode 100644
index 0000000..f383a3f
--- /dev/null
+++ b/tests/tools/re1d-editor-recipes.test.ts
@@ -0,0 +1,79 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { prefix, storedRev } from "../../src/editor/project/home.ts";
+import { encodePngDataUrl } from "../../src/editor/stage/recipe-art.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { recipeObjectPicture } from "../../tools/maker/recipe-pictures.ts";
+import { bindStage, stageClick, stageScreen, type Host } from "../../tools/maker/stage.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000000000000001.json", NOW = "2026-12-18T00:00:00.000Z";
+const MOSS_RECIPE = JSON.stringify({
+  kind: "art-recipe", formatVersion: 1, id: "moss-crate", version: 1, name: "Moss Crate", size: { w: 19, h: 27 },
+  params: { moss: { type: "int", default: 2, min: 0, max: 3 } },
+  ops: [{ op: "base", id: "crate" }, { op: "put", points: [[3, 2], [5, 1]], mat: "leaf", step: 7 }],
+});
+const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).filter((n) => !n.endsWith(".png")).map((n) => {
+  const p = join(at, n), next = base === "" ? n : `${base}/${n}`;
+  return statSync(p).isDirectory() ? readDir(p, next) : { [next]: readFileSync(p, "utf8") };
+}));
+type Io = { store: ReturnType<typeof memoryStore>; id: string; now: string; bytes: () => Uint8Array };
+async function open(id: string, mapTile?: number): Promise<{ host: Host; io: Io }> {
+  const files: Record<string, string> = { ...readDir(join(root, "data/templates/demo.tileproj")), "recipes/moss-crate@1.json": MOSS_RECIPE };
+  if (mapTile !== undefined) {
+    const map = JSON.parse(files[MAP] ?? "{}") as Record<string, unknown>;
+    map["tile"] = { w: mapTile, h: mapTile };
+    files[MAP] = JSON.stringify(map);
+  }
+  const parsed = parseProject(files);
+  if (!parsed.ok) {
+    throw new Error(parsed.message);
+  }
+  const io = { store: memoryStore(), id, now: NOW, bytes: () => new Uint8Array(16) };
+  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
+  bindStage(STAGE, id);
+  return { host: { files, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io };
+}
+const objects = (host: Host): Record<string, unknown>[] => (JSON.parse(host.files[MAP] ?? "{}") as { objects: Record<string, unknown>[] }).objects;
+async function run(acts: readonly string[], host: Host, io: Io): Promise<Host> {
+  let now = host;
+  for (const act of acts) now = await stageClick(act, STAGE, now, io);
+  return now;
+}
+test("RE1d picker lists recipe chips with PNG swatch and zero recipe-editing UI", async () => {
+  const { host, io } = await open("re1d_pick");
+  const html = stageScreen(STAGE, await run(["s:tool:objects"], host, io));
+  assert.equal(html.includes('data-act="s:art:recipe:moss-crate@1"') && html.includes("Moss Crate"), true);
+  assert.equal(/data-act="s:art:recipe:moss-crate@1"[^>]*><i class="sw"[^>]*data:image\/png;base64,/.test(html), true);
+  assert.equal(/<input|<textarea|<select/.test(html), false);
+});
+test("RE1d place draws recipe PNG via resolveRecipeTile (tile 32 vs 48) and writes recipe without assetId", async () => {
+  const a = await open("re1d_32", 32);
+  const h32 = await run(["s:tool:objects", "s:art:recipe:moss-crate@1", "s:cell:1,1", "s:put"], a.host, a.io);
+  const added = objects(h32).at(-1);
+  assert.deepEqual([added?.["assetId"], added?.["recipe"]], [undefined, { ref: "moss-crate@1" }]);
+  const cellUrl = (h: Host): string | undefined => stageScreen(STAGE, h).match(/data-act="s:cell:1,1"[^>]*><i class="tall obj"[^>]*url\((data:image\/png;base64,[^)]+)\)/)?.[1];
+  const u32 = cellUrl(h32);
+  assert.equal(objects(await run(["s:tool:objects", "s:undo"], h32, a.io)).length, objects(a.host).length);
+  const b = await open("re1d_48", 48);
+  const h48 = await run(["s:tool:objects", "s:art:recipe:moss-crate@1", "s:cell:1,1", "s:put"], b.host, b.io);
+  const u48 = cellUrl(h48);
+  assert.ok(u32 !== undefined && u48 !== undefined && u32 !== u48);
+});
+test("RE1d placed recipe object supports Blocks, Nudge, Move, and Delete with zero recipe-editing UI", async () => {
+  const { host, io } = await open("re1d_edit", 32);
+  let now = await run(["s:tool:objects", "s:art:recipe:moss-crate@1", "s:cell:1,1", "s:put", "s:tool:objects", "s:tool:objects", "s:cell:1,1"], host, io);
+  const sheet = stageScreen(STAGE, now);
+  assert.equal(sheet.includes("Moss Crate") && sheet.includes("s:obj-blocks") && !/<input|<textarea|<select/.test(sheet), true);
+  now = await run(["s:obj-blocks", "s:nudge:r", "s:obj-move", "s:cell:2,1"], now, io);
+  assert.deepEqual([objects(now).at(-1)?.["blocks"], objects(now).at(-1)?.["at"], objects(now).at(-1)?.["nudge"]], [true, { c: 2, r: 1 }, { x: 1, y: 0 }]);
+  assert.equal(objects(await run(["s:cell:2,1", "s:obj-delete"], now, io)).length, objects(host).length);
+});
+test("RE1d encodePngDataUrl emits valid PNG bytes and missing recipe ref draws empty string", () => {
+  const bytes = Buffer.from(encodePngDataUrl(2, 1, new Uint8Array([255, 0, 0, 255, 0, 255, 0, 255])).replace("data:image/png;base64,", ""), "base64");
+  assert.deepEqual([[...bytes.subarray(0, 8)], bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [[137, 80, 78, 71, 13, 10, 26, 10], 2, 1]);
+  assert.equal(recipeObjectPicture({}, {}, { ref: "missing@1" }, 1, { x: 0, y: 0 }), "");
+});
diff --git a/tools/maker/recipe-pictures.ts b/tools/maker/recipe-pictures.ts
new file mode 100644
index 0000000..cf22df7
--- /dev/null
+++ b/tools/maker/recipe-pictures.ts
@@ -0,0 +1,60 @@
+import { createRecipeCache, type BakedRecipe } from "../../src/art/index.ts";
+import type { PlacedRecipe } from "../../src/editor/stage/objects.ts";
+import { encodePngDataUrl } from "../../src/editor/stage/recipe-art.ts";
+import type { ProjectFiles } from "../../src/project/load/types.ts";
+import { recipePathOf, resolveRecipeTile } from "../../src/project/read/recipe.ts";
+import { cellOf } from "../play-stage/art.ts";
+
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const CELL_CSS = 48;
+const SWATCH = 28;
+const URL_CACHE_MAX = 64;
+const cache = createRecipeCache();
+const urls = new Map<string, string>();
+
+function urlOf(key: string, baked: BakedRecipe): string {
+  const got = urls.get(key);
+  if (got !== undefined) return got;
+  const url = encodePngDataUrl(baked.w, baked.h, baked.rgba);
+  if (urls.size >= URL_CACHE_MAX) {
+    const oldest = urls.keys().next();
+    if (!oldest.done) {
+      urls.delete(oldest.value);
+    }
+  }
+  urls.set(key, url);
+  return url;
+}
+
+function bakeFor(files: ProjectFiles, map: Obj, rec: PlacedRecipe): { readonly baked: BakedRecipe; readonly url: string } | null {
+  const path = recipePathOf(rec.ref);
+  if (path === null) return null;
+  const doc = files[path];
+  if (!isObj(doc)) return null;
+  const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
+  const tile = resolveRecipeTile(map, project["settings"]);
+  const res = cache.getOrBake(rec.ref, doc, rec.params, rec.seed, tile);
+  if (!res.ok) return null;
+  const key = JSON.stringify([rec.ref, rec.params ?? null, rec.seed ?? null, tile, res.baked.w, res.baked.h]);
+  return { baked: res.baked, url: urlOf(key, res.baked) };
+}
+
+/** A recipe chip's 28 px swatch in the Objects picker (nearest-neighbour via app.css i.sw). */
+export function recipeArtPicture(files: ProjectFiles, map: Obj, ref: string): string {
+  const got = bakeFor(files, map, { ref });
+  if (got === null) return "";
+  const k = SWATCH / Math.max(got.baked.w, got.baked.h), w = got.baked.w * k, h = got.baked.h * k;
+  return '<i class="sw" style="width:' + w + "px;height:" + h + "px;background:url(" + got.url + ") 0 0 / " + w + "px " + h + 'px no-repeat"></i>';
+}
+
+/** A placed recipe object's picture in its at cell: foot-aligned, nearest-neighbour via app.css .cell .tall. */
+export function recipeObjectPicture(files: ProjectFiles, map: Obj, rec: PlacedRecipe, wide: number, nudge: { readonly x: number; readonly y: number }): string {
+  const got = bakeFor(files, map, rec);
+  if (got === null) return "";
+  const cell = cellOf(files["project.json"], map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, b = got.baked;
+  const ml = ((wide - 1) * CELL_CSS) / 2 + (b.w / 2 - b.foot[0]) * kx + nudge.x * kx;
+  const mb = -(b.h - 1 - b.foot[1] + nudge.y) * ky;
+  const w = b.w * kx, h = b.h * ky;
+  return '<i class="tall obj" style="margin-left:' + ml + "px;margin-bottom:" + mb + "px;width:" + w + "px;height:" + h + "px;background:url(" + got.url + ") 0 0 / " + w + "px " + h + 'px no-repeat"></i>';
+}
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index 94ead47..1d7edbb 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -15,10 +15,12 @@ import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, uni
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon } from "./icons.ts";
 import { artPicture, cellPictures, chipPicture, objectPicture } from "./map-pictures.ts";
+import { recipeArtPicture, recipeObjectPicture } from "./recipe-pictures.ts";
 import { seg } from "./widgets.ts";
 import { aimOf, ghostLine, moreSheet, objectsSheet, paintSheet, placedSheet, toolBar, toolOf, type Chip, type LinkKind, type Tool } from "./tool-bar.ts";
 import { ONE_CELL } from "../../src/core/grid/index.ts";
-import { addObject, moveObject, nudgeObject, objectFits, placedAt, placedRows, removeObject, setBlocks, type Placed } from "../../src/editor/stage/objects.ts";
+import { addObject, addRecipeObject, moveObject, nudgeObject, objectFits, placedAt, placedRows, removeObject, setBlocks, type Placed } from "../../src/editor/stage/objects.ts";
+import { RECIPE_CHIP_PREFIX, recipeDocsOf, recipeRefOfChip } from "../../src/editor/stage/recipe-art.ts";
 import { nudgeTile, type TileSize } from "../../src/project/read/placed.ts";
 import { footprintFor } from "./pack-footprints.ts";
 type Obj = Record<string, unknown>;
@@ -130,19 +132,27 @@ function objectArt(got: Got): Chip[] {
       worn.add(doc["sprite"]);
     }
   }
-  return Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && meta["clips"] === undefined && !worn.has(id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id, tone: "other", pic: artPicture(got.parsed, got.map, id) }] : []));
+  const assets = Object.entries(isObj(project["assets"]) ? project["assets"] : {}).flatMap(([id, meta]) => (isObj(meta) && meta["kind"] === "sprite" && meta["clips"] === undefined && !worn.has(id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id, tone: "other", pic: artPicture(got.parsed, got.map, id) }] : []));
+  const recipes = recipeDocsOf(got.parsed).map((r) => ({ id: `${RECIPE_CHIP_PREFIX}${r.ref}`, label: r.name, tone: "other", pic: recipeArtPicture(got.parsed, got.map, r.ref) }));
+  return [...assets, ...recipes];
 }
 /** A blocking object may not stand on a closed tile, a unit or a link (the maker's own check; the grid rule is objectFits). */
 const busyAt = (got: Got, placed: readonly Mark[]) => (cell: Cell): boolean => closedType(got.slice, tileId(got.map, cell.c, cell.r)) || placed.some((item) => same(item, cell)) || linkOn(got.stage, cell.c, cell.r) !== null;
 const openRow = (got: Got): Placed | null => placedRows(got.map, tileOf(got)).find((row) => row.index === sess.obj) ?? null;
 function ghostOf(got: Got): { readonly at: Cell; readonly w: number; readonly h: number; readonly blocks: boolean; readonly skip: number | null } | null {
-  const moving = sess.objMoving === null ? null : placedRows(got.map, tileOf(got)).find((row) => row.index === sess.objMoving) ?? null, fp = moving === null ? footprintFor(sess.art ?? NO_NAME) : moving.seat.footprint ?? ONE_CELL;
+  const moving = sess.objMoving === null ? null : placedRows(got.map, tileOf(got)).find((row) => row.index === sess.objMoving) ?? null, fp = moving === null ? artFootprint(got, sess.art ?? NO_NAME) : moving.seat.footprint ?? ONE_CELL;
   return sess.ghost === null || (moving === null && sess.art === null) ? null : { at: sess.ghost, w: fp.w, h: fp.h, blocks: moving === null ? PLACE_BLOCKS : moving.seat.blocks, skip: moving === null ? null : moving.index };
 }
+const artFootprint = (got: Got, id: string): { readonly w: number; readonly h: number } => {
+  const ref = recipeRefOfChip(id);
+  return ref === null ? footprintFor(id) : recipeDocsOf(got.parsed).find((r) => r.ref === ref)?.footprint ?? ONE_CELL;
+};
 function objectsHtml(got: Got, others: boolean): string {
   const row = sess.obj === null ? null : openRow(got), art = objectArt(got);
   if (row !== null) {
-    return placedSheet(art.find((chip) => chip.id === row.assetId)?.label ?? row.assetId, row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"));
+    const cid = row.recipe !== null ? `${RECIPE_CHIP_PREFIX}${row.recipe.ref}` : row.assetId ?? NO_NAME;
+    const fallback = row.recipe !== null ? row.recipe.ref : row.assetId ?? NO_NAME;
+    return placedSheet(art.find((chip) => chip.id === cid)?.label ?? fallback, row.seat.blocks, row.nudge, seg("Blocks the way", row.seat.blocks, "s:obj-blocks"));
   }
   return objectsSheet(sess.aim, others, art, sess.art, "");
 }
@@ -218,7 +228,8 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
     const hit = list(stage["links"]).find((link) => isObj(link) && isObj(link["at"]) && link["at"]["c"] === c && link["at"]["r"] === r), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
     const who = mark === null ? "" : `<span class="who">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
     const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
-    const sit = objs.find((row) => row.seat.at.c === c && row.seat.at.r === r), art = sit === undefined || sess.simple ? "" : objectPicture(files, map, sit.assetId, (sit.seat.footprint ?? ONE_CELL).w, sit.nudge);
+    const sit = objs.find((row) => row.seat.at.c === c && row.seat.at.r === r), wide = sit === undefined ? 1 : (sit.seat.footprint ?? ONE_CELL).w;
+    const art = sit === undefined || sess.simple ? "" : sit.recipe !== null ? recipeObjectPicture(files, map, sit.recipe, wide, sit.nudge) : sit.assetId === null ? "" : objectPicture(files, map, sit.assetId, wide, sit.nudge);
     const pics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id) + art, bare = pics !== "" && glyph === "" ? " pic-on" : "";
     const marked = `${placedAt(objs, { c, r }) === null ? "" : " data-obj"}${ghost.cells.has(`${c},${r}`) ? ` data-ghost="${ghost.cls}"` : ""}`;
     html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"${marked}>${pics}<span>${esc(text)}</span>${who}${star}</button>`;
@@ -421,10 +432,11 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     return kept(host);
   }
   if (act === "s:put" && sess.art !== null && sess.ghost !== null) {
-    const fp = footprintFor(sess.art), at = sess.ghost;
+    const fp = artFootprint(got, sess.art), at = sess.ghost, ref = recipeRefOfChip(sess.art);
     if (io.bytes === undefined || !objectFits(got.map, at, fp, PLACE_BLOCKS, null, busyAt(got, placed))) return kept(host);
     sess.ghost = null;
-    return commitMap(io, host, addObject(got.map, `obj_${ulid(Date.parse(io.now), io.bytes())}`, sess.art, at, fp, PLACE_BLOCKS), got.map);
+    const id = `obj_${ulid(Date.parse(io.now), io.bytes())}`;
+    return commitMap(io, host, ref === null ? addObject(got.map, id, sess.art, at, fp, PLACE_BLOCKS) : addRecipeObject(got.map, id, ref, at, fp, PLACE_BLOCKS), got.map);
   }
   const row = openRow(got);
   if (act === "s:obj-blocks" && row !== null) {
```
