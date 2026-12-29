# Step A2-1g r1: Seamless tiles

- **Step id:** `step-a2-1g` (Phase 1c.2 Wave 2 Step `A2-1g r1`, Seamless tiles, 7th of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1g-r1-chatA`
- **Hand-back:** `handback/step-a2-1g/r1/HANDBACK.md`
- **Base:** `origin/main` `38851652068abfa56c4a393b0dca7899677a6922` (`FLOOR 1698`), or the docs-only commit that added `docs/maker/steps/step-a2-1g.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1g.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add seamless ground tiles. New module `src/art/tile-seamless.ts` samples noise on a 4D torus, bakes 4 deterministic micro-variants, picks a variant per map cell, and measures the section 4.2 `tileSeam` lint. `src/art/index.ts` exports it. This follows the EA architecture slice row "A2-1g Seamless tiles" and section 5.4. The v2 `tile?` field is already filed (CN-037, `project-format.md` r48 section 1.12) and already validated by `src/types/art-recipe-v2-grammar.ts`, so no schema change is needed. Bump `tests/FLOOR` from `1698` to `1704`.

### 1. 4D torus noise (`torusNoise`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- `torusNoise(x, y, w, h, seed, options?)` maps the pixel to the 4D torus exactly as section 5.4 writes it: `u = cos(2 pi x / W)`, `v = sin(2 pi x / W)`, `s = cos(2 pi y / H)`, `t = sin(2 pi y / H)`, with plain `Math.cos`/`Math.sin`.
- The shipped `vnoise`/`fbm` are 2D, so the module adds a 4D value noise with the same smoothstep fade and a 4-coordinate extension of the `hash2` mixer. `kind: "vnoise"` samples it once; `kind: "fbm"` (default) sums `octaves` (default `4`) octaves with halving amplitude, octave `o` at seed `seed + o * 31`, like `fbm`.
- Scale: the unit circle (`TILE_TORUS_RADIUS = 1`) is multiplied by `W / scale` on the x pair and `H / scale` on the y pair, so one pixel moves about `1 / scale` noise units along each circle. Default `scale` is `TILE_NOISE_SCALE = 6`.
- Exact wrap: before the angle is computed, `x` is reduced to `x mod W` in `[0, W)` and `y` to `y mod H` (section 4.5 wrapped coordinates). So `x` and `x + W` give bit-identical angles, and the value repeats exactly every `W` across and every `H` down, including negative and fractional samples.
- `w` and `h` must be integers from `1` to `RECIPE_MAX_DIM` (`256`); bad `kind`, `scale <= 0` or octaves outside `1..8` throw `RangeError`.

### 2. Seamless tile bake and micro-variants

- `bakeSeamlessTile({ w, h, seed?, variant?, mat?, kind?, scale?, octaves? })` returns `{ w, h, rgba, variant, seed, sample }`. Each pixel is the torus noise at variant seed `seed + variant` (section 5.4 "seed + v"), banded with `band` onto the material ramp. Every pixel is opaque and inside the ramp (palette lock). `sample(x, y)` evaluates the same pixel rule at any `x, y`, including `x = w` and `y = h`, from a private copy of the options. Defaults: seed `0`, variant `0`, mat `"grass"`.
- `TILE_VARIANTS = 4`. `variant` must be an integer `0..3`; `mat` must be a `src/art/palette.json` ramp; sizes as above. Otherwise `RangeError`.
- `tileVariant(c, r, seed, variants?)` picks the per-cell variant. `hash2` returns a uint32 divided by `2^32`, a fraction in `[0, 1)`, so `hash2(c, r, seed) & 3` would always be `0`. The picker recovers the uint32 exactly (`Math.round(hash2(...) * 4294967296)`) and takes it modulo the variant count, which equals `& 3` when the count is `4`, and matches DSK 1.12 "`hash2(c, r, seed) mod variants`". Default count `TILE_VARIANTS`; count must be `1..4`.

### 3. Recipe entry (`bakeRecipeSeamlessTile`)

- `bakeRecipeSeamlessTile(doc, params, seed, tile, cell?)` first calls `bakeRecipe`; a failure is returned unchanged.
- It reads the filed v2 `tile` flags: `seamless` absent = `false`, `variants` absent = `1`.
- Not seamless (v1, or v2 without `tile.seamless: true`): returns `{ ok: true, seamless: false, variant: 0, tile: null, baked }` with the plain `bakeRecipe` result, byte-identical.
- Seamless: picks `variant = tileVariant(c, r, seed, variants)` for the map cell (default cell `0, 0`) and returns `{ ok: true, seamless: true, variant, tile, baked }`, where `tile` is a seamless tile of the baked size. Its material is the first op `mat` that is a palette ramp, else the first `materials` slot value that is a ramp, else `"grass"`.
- `bakeRecipe` and `bakeRecipeInspect` are not modified. Their `rgba` stays byte-identical to each other, and v1 pixels stay unchanged. The input document is never mutated. Tiles are returned to the caller and never written into a project.

### 4. Seam lint (`tileSeam`)

- `tileSeam(source, seamless?)` takes `{ w, h, rgba, sample }`, which includes every tile returned by `bakeSeamlessTile` and every seamless recipe tile. It returns `{ id: "tileSeam", delta, limit: 0, level }`. `delta` is the max difference over all four RGBA channels between the stored pixel `(0, y)` and `sample(w, y)` for every row `y`, and between the stored pixel `(x, 0)` and `sample(x, h)` for every column `x`. `level` is `"fail"` only when `seamless` is `true` and `delta > LINT_SEAM_DELTA_MAX` (`0`). The extra samples are runtime-only and are not stored in a project.
- Inputs are never mutated. Bad sizes or a wrong `rgba` length throw `RangeError`.

### 5. Tests and FLOOR

- `tests/art/a2-1g-seamless-tiles.test.ts` adds 6 tests: (1) torus noise repeats exactly every `W` and `H`, whole and fractional samples, negative coordinates, `vnoise` and `fbm`; (2) seamless bakes laid into a 3x3 field: the pixel past the right edge equals column 0 and the pixel past the bottom edge equals row 0, all pixels opaque, tile not flat, for 16x16, 24x16, 32x32, 16x24 and seeds 0, 7, 123; (3) `tileSeam` is exactly 0 and passes for all four variants at all four sizes and three seeds, the corner sample past both edges matches, inputs are unchanged, a 1x1 tile passes, and a seamless recipe tile gives 0; a deliberately broken wrap on either axis fails when declared seamless and does not fail when not declared; (4) `TILE_VARIANTS` is 4, bakes are deterministic, the 4 variants differ from each other and each repeats across joins; (5) `tileVariant` deterministic, in range, covers all 4 over a field with negative cells, and count 1 gives 0; (6) recipe entry: non-seamless v2, `seamless: false` and v1 `moss-crate@1` return the plain bake byte-identical, inspect rgba equals bake rgba, seamless `variants: 4` picks all 4 variants over a 6x6 field and matches `bakeSeamlessTile` with mat `dirt`, absent `variants` gives variant 0, document unchanged, invalid recipe and `variants: 9` fail, bad sizes/variant/mat/scale/cell/count/buffer throw `RangeError`, v1 golden `5c8bbaec...` stays.
- Update `tests/FLOOR` from `1698` to `1704`.

## Out of scope / do not touch

- No autotile baker, no 16/47-mask tables, no `art-autotile` document (A2-1h). No literal single-tile edge lint; literal-edge equality across neighbouring tiles is A2-1h.
- No schema change: `tile?` is already filed and validated. `src/types/art-recipe-v2-grammar.ts`, `src/art/recipe-validate.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/blocks.ts`, `src/art/shade-modes.ts` and `src/project/` stay unchanged.
- `bakeRecipe` does not switch recipe noise or textures to wrapped coordinates; the seamless tile is a separate derived bake.
- No Sketchbook view, no map rendering of variants, no `recipe-lint` v1 report document.
- Zero schema bumps; `art-recipe` v1 goldens unchanged; derived tile data is returned, never written into projects.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins: `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

### EA ruling A2-1g-R1

> **EA ruling A2-1g-R1 (tileSeam meaning for seamless tiles):** for a tile declared `seamless`, "opposite edges match" means wrap continuity, not literal equality of column 0 and column W-1 (literal equality would double a column at every join). `tileSeam` is measured on the wrap seam: evaluate the seamless tile one sample past each edge (column W and row H, on the same torus) and report the max per-channel difference between column W and column 0, and between row H and row 0. Fail if that is `> LINT_SEAM_DELTA_MAX = 0`. Seamless bakes must report exactly 0. Choose the smallest clean API for this (for example an internal wrap-extended (W+1)×(H+1) bake, or a sampler-based `tileSeam`) and keep it pure and in `src/art/tile-seamless.ts`. Literal-edge equality across neighbouring tiles is A2-1h's autotile border check, so do not ship a literal single-tile edge lint in A2-1g, and remove the test that pins the literal delta above 0. Keep the 3×3 field continuity test and `torusNoise(x + W) === torusNoise(x)`.

### Named design choices for QA

- **Variant picker modulo:** `hash2` returns a fraction, so `tileVariant` recovers the uint32 before taking it modulo the variant count. For 4 variants this equals `& 3` on that uint32.
- **`TILE_NOISE_SCALE = 6`:** named EA default for the noise feature size; the spec gives no scale.
- **First ramp material, `recipe-bake.ts` untouched:** the recipe entry paints a torus tile for a seamless recipe using the first op `mat` that is a palette ramp, else the first ramp in `materials`, else `grass`. It does not re-run the recipe ops on wrapped coordinates, because that would need edits to `recipe-bake.ts`, which the slice row does not list. `bakeRecipe` output is unchanged for every recipe.
- **Seam lint API:** a sampler attached to the baked tile, so the lint compares the tile's stored first column and first row with the same function the bake used, evaluated at column W and row H. It evaluates only those extra samples, not a full extended image.
- `step-size` is `344` counted lines (`+343 -1`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/tile-seamless.ts` | new | 166 | `f81682ef8837f34e2367ad4699b3f46edee387c8` |
| `src/art/index.ts` | update | 20 | `1b8ffa0113dde44b09e7a2c861bd6676d13f817f` |
| `tests/art/a2-1g-seamless-tiles.test.ts` | new | 175 | `d49119b31af38f813c3fdc8650fd72ee198a3c3a` |
| `tests/FLOOR` | update | 1 | `a1efcad9e9f4e78abde101e54e0ade55295aa08f` |

**Done means:**
- `bash scripts/step-size.sh 38851652068abfa56c4a393b0dca7899677a6922` <= `350` target, hard cap `400` (trial `344` changed lines, `+343 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1704 pass / 0 fail`, `FLOOR 1704`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1g-seamless-tiles.test.ts tests/art/a2-1f-normal-map.test.ts tests/recipe-parity.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 7/7 permanent pins unchanged (`tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`); `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` show no diff.
- Branch `step/a2-1g-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `4727c350` on `38851652`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 3f4df33..1b8ffa0 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -17,3 +17,4 @@ export { SDF_LIMITS, SMIN_DEFAULT_K, countSdfLeaves, countSdfNodes, sdfBounds, s
 export { V2_DEFAULTS, applyV2Op, resolveV2Mats, v2Material, type V2Sink, type V2State, type V2Target } from "./recipe-v2-ops.ts";
 export { ANCHOR_DEFAULT, AT_OFFSET_DEFAULT, AT_POS_DEFAULT, placeAt, registerAnchors, resolveAt, writtenBox, type AnchorBook, type AnchorBox, type AnchorPoint } from "./sockets.ts";
 export { NORMAL_BEVEL_PX, NORMAL_CHAMFER_DIAG, NORMAL_CHAMFER_ORTHO, NORMAL_HEIGHT_SCALE, NORMAL_LUMA_WEIGHT, bakeNormalMap, bakeRecipeNormalMap, type NormalMap, type NormalMapOptions, type NormalMapResult, type NormalMapSource } from "./normal-map.ts";
+export { LINT_SEAM_DELTA_MAX, TILE_SEAMLESS_DEFAULTS, TILE_VARIANTS, bakeRecipeSeamlessTile, bakeSeamlessTile, tileSeam, tileVariant, torusNoise, type SeamlessTile, type SeamlessTileOptions, type SeamlessTileResult, type TileCell, type TileSeamSource, type TileSeamReport, type TorusNoiseOptions } from "./tile-seamless.ts";
diff --git a/src/art/tile-seamless.ts b/src/art/tile-seamless.ts
new file mode 100644
index 0000000..f81682e
--- /dev/null
+++ b/src/art/tile-seamless.ts
@@ -0,0 +1,166 @@
+import { at, band, hash2 } from "./blocks.ts";
+import { PALETTE, ramp } from "./palette.ts";
+import { bakeRecipe, type BakeResult, type RecipeParamValues } from "./recipe-bake.ts";
+import { RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, type RecipeFail } from "./recipe-validate.ts";
+export const TILE_VARIANTS = 4, TILE_NOISE_SCALE = 6, TILE_TORUS_RADIUS = 1, TILE_HASH_SPAN = 4294967296, TILE_VARIANT_DEFAULT = 1, TILE_NOT_DECLARED = false, LINT_SEAM_DELTA_MAX = 0;
+export const TILE_SEAMLESS_DEFAULTS = { seed: RECIPE_DEFAULT_SEED, variant: 0, scale: TILE_NOISE_SCALE, octaves: RECIPE_DEFAULT_OCTAVES, kind: "fbm", mat: "grass", cell: 0 } as const;
+const D = TILE_SEAMLESS_DEFAULTS, ZERO = 0, ONE = 1, MIN_DIM = 1, STRIDE = 4, OPAQUE = 255, TAU = Math.PI * 2, OCTAVES_MAX = 8, HALF = 0.5;
+const HASH_X = 374761393, HASH_Y = 668265263, HASH_Z = 1442695041, HASH_W = 2246822519, HASH_S = 3266489917, HASH_MIX = 1274126177;
+export type TorusNoiseOptions = { readonly kind?: "vnoise" | "fbm"; readonly scale?: number; readonly octaves?: number };
+export type SeamlessTileOptions = TorusNoiseOptions & { readonly w: number; readonly h: number; readonly seed?: number; readonly variant?: number; readonly mat?: string };
+export type TileSeamSource = { readonly w: number; readonly h: number; readonly rgba: ArrayLike<number>; readonly sample: (x: number, y: number) => ArrayLike<number> };
+export type SeamlessTile = TileSeamSource & { readonly rgba: Uint8Array; readonly variant: number; readonly seed: number };
+export type TileCell = { readonly c: number; readonly r: number };
+export type SeamlessTileResult = { readonly ok: true; readonly seamless: boolean; readonly variant: number; readonly tile: SeamlessTile | null; readonly baked: BakeResult & { readonly ok: true } } | RecipeFail;
+export type TileSeamReport = { readonly id: "tileSeam"; readonly delta: number; readonly limit: number; readonly level: "pass" | "fail" };
+const fade = (t: number): number => t * t * (3 - 2 * t);
+const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
+const wrapCoord = (v: number, n: number): number => ((v % n) + n) % n;
+const dimsOk = (w: number, h: number): boolean => Number.isInteger(w) && Number.isInteger(h) && w >= MIN_DIM && h >= MIN_DIM && w <= RECIPE_MAX_DIM && h <= RECIPE_MAX_DIM;
+function hash4(i: number, j: number, k: number, l: number, s: number): number {
+  const h = (Math.imul(i, HASH_X) + Math.imul(j, HASH_Y) + Math.imul(k, HASH_Z) + Math.imul(l, HASH_W) + Math.imul(s, HASH_S)) >>> ZERO;
+  const m = Math.imul(h ^ (h >>> 13), HASH_MIX) >>> ZERO;
+  return ((m ^ (m >>> 16)) >>> ZERO) / TILE_HASH_SPAN;
+}
+function vnoise4(x: number, y: number, z: number, w: number, s: number): number {
+  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), l = Math.floor(w);
+  const fx = fade(x - i), fy = fade(y - j), fz = fade(z - k), fw = fade(w - l);
+  let acc = ZERO;
+  for (let dl = ZERO; dl <= ONE; dl++) {
+    let az = ZERO;
+    for (let dk = ZERO; dk <= ONE; dk++) {
+      let ay = ZERO;
+      for (let dj = ZERO; dj <= ONE; dj++) {
+        ay = mix(ay, mix(hash4(i, j + dj, k + dk, l + dl, s), hash4(i + ONE, j + dj, k + dk, l + dl, s), fx), dj === ZERO ? ONE : fy);
+      }
+      az = mix(az, ay, dk === ZERO ? ONE : fz);
+    }
+    acc = mix(acc, az, dl === ZERO ? ONE : fw);
+  }
+  return acc;
+}
+function torusOpts(o: TorusNoiseOptions | undefined): { readonly kind: string; readonly scale: number; readonly octaves: number } {
+  const kind = o?.kind ?? D.kind, scale = o?.scale ?? D.scale, octaves = o?.octaves ?? D.octaves;
+  if ((kind !== "vnoise" && kind !== "fbm") || !Number.isFinite(scale) || scale <= ZERO || !Number.isInteger(octaves) || octaves < ONE || octaves > OCTAVES_MAX) {
+    throw new RangeError("torus noise options invalid");
+  }
+  return { kind, scale, octaves };
+}
+export function torusNoise(x: number, y: number, w: number, h: number, seed: number, options?: TorusNoiseOptions): number {
+  if (!dimsOk(w, h)) {
+    throw new RangeError("torus noise size must be integers 1..256");
+  }
+  const o = torusOpts(options), ax = (TAU * wrapCoord(x, w)) / w, ay = (TAU * wrapCoord(y, h)) / h;
+  const u = Math.cos(ax) * TILE_TORUS_RADIUS, v = Math.sin(ax) * TILE_TORUS_RADIUS, s = Math.cos(ay) * TILE_TORUS_RADIUS, t = Math.sin(ay) * TILE_TORUS_RADIUS;
+  const base = TILE_TORUS_RADIUS / o.scale;
+  if (o.kind === "vnoise") {
+    return vnoise4(u * w * base, v * w * base, s * h * base, t * h * base, seed);
+  }
+  let sum = ZERO, amp = ONE, tot = ZERO;
+  for (let oct = ZERO; oct < o.octaves; oct++) {
+    const f = base * 2 ** oct;
+    sum += amp * vnoise4(u * w * f, v * w * f, s * h * f, t * h * f, seed + oct * 31);
+    tot += amp;
+    amp *= HALF;
+  }
+  return sum / tot;
+}
+/** Per-cell micro-variant: hash2(c, r, seed) recovered as its uint32, modulo the variant count (EA 5.4 writes "& 3", which is modulo 4). */
+export function tileVariant(c: number, r: number, seed: number, variants?: number): number {
+  const count = variants ?? TILE_VARIANTS;
+  if (!Number.isInteger(c) || !Number.isInteger(r) || !Number.isInteger(count) || count < ONE || count > TILE_VARIANTS) {
+    throw new RangeError("tile variant needs integer cell and 1..4 variants");
+  }
+  const bits = Math.round(hash2(c, r, seed) * TILE_HASH_SPAN) >>> ZERO;
+  return bits % count;
+}
+function checkTile(o: SeamlessTileOptions): void {
+  if (!dimsOk(o.w, o.h)) {
+    throw new RangeError("seamless tile size must be integers 1..256");
+  }
+  const variant = o.variant ?? D.variant, seed = o.seed ?? D.seed;
+  if (!Number.isInteger(variant) || variant < ZERO || variant >= TILE_VARIANTS || !Number.isInteger(seed)) {
+    throw new RangeError("seamless tile variant must be 0..3 and seed an integer");
+  }
+  if (!Object.hasOwn(PALETTE.ramps, o.mat ?? D.mat)) {
+    throw new RangeError("seamless tile material must be a palette ramp");
+  }
+}
+export function bakeSeamlessTile(options: SeamlessTileOptions): SeamlessTile {
+  checkTile(options);
+  torusOpts(options);
+  const w = options.w, h = options.h, variant = options.variant ?? D.variant, seed = (options.seed ?? D.seed) + variant;
+  const colours = ramp(options.mat ?? D.mat), own = { ...options };
+  const sample = (x: number, y: number): readonly number[] => {
+    const c = at(colours, band(torusNoise(x, y, w, h, seed, own), colours.length));
+    return [c[ZERO], c[ONE], c[2], OPAQUE];
+  };
+  const rgba = new Uint8Array(w * h * STRIDE);
+  for (let y = ZERO; y < h; y++) {
+    for (let x = ZERO; x < w; x++) {
+      rgba.set(sample(x, y), (y * w + x) * STRIDE);
+    }
+  }
+  return { w, h, rgba, variant, seed, sample };
+}
+const tileFlags = (doc: unknown): { readonly seamless: boolean; readonly variants: number } => {
+  const t = typeof doc === "object" && doc !== null ? (doc as Record<string, unknown>)["tile"] : undefined;
+  if (typeof t !== "object" || t === null) {
+    return { seamless: false, variants: TILE_VARIANT_DEFAULT };
+  }
+  const rec = t as Record<string, unknown>;
+  return { seamless: rec["seamless"] === true, variants: typeof rec["variants"] === "number" ? rec["variants"] : TILE_VARIANT_DEFAULT };
+};
+function firstMat(recipe: unknown): string {
+  const ops = (recipe as Record<string, unknown>)["ops"];
+  for (const op of Array.isArray(ops) ? ops : []) {
+    const m = typeof op === "object" && op !== null ? (op as Record<string, unknown>)["mat"] : undefined;
+    if (typeof m === "string" && Object.hasOwn(PALETTE.ramps, m)) {
+      return m;
+    }
+  }
+  const slots = (recipe as Record<string, unknown>)["materials"];
+  if (typeof slots === "object" && slots !== null) {
+    for (const v of Object.values(slots)) {
+      if (typeof v === "string" && Object.hasOwn(PALETTE.ramps, v)) {
+        return v;
+      }
+    }
+  }
+  return D.mat;
+}
+/** Recipe entry. Reads the filed v2 tile flags. Not seamless: the plain bakeRecipe result, byte-identical. Seamless: a torus tile of the recipe size, variant picked for the map cell. */
+export function bakeRecipeSeamlessTile(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number, cell?: TileCell): SeamlessTileResult {
+  const baked = bakeRecipe(doc, params, seed, tile);
+  if (!baked.ok) {
+    return baked;
+  }
+  const flags = tileFlags(doc), base = seed ?? RECIPE_DEFAULT_SEED;
+  if (!flags.seamless) {
+    return { ok: true, seamless: false, variant: ZERO, tile: null, baked };
+  }
+  const c = cell?.c ?? D.cell, r = cell?.r ?? D.cell, variant = tileVariant(c, r, base, flags.variants);
+  const made = bakeSeamlessTile({ w: baked.baked.w, h: baked.baked.h, seed: base, variant, mat: firstMat(doc) });
+  return { ok: true, seamless: true, variant, tile: made, baked };
+}
+/** EA ruling A2-1g-R1: compare the stored column 0 and row 0 with samples one step past each edge, column w and row h, on the same source. Alpha is included. */
+export function tileSeam(pixels: TileSeamSource, seamless?: boolean): TileSeamReport {
+  const { w, h, rgba, sample } = pixels;
+  if (!dimsOk(w, h) || rgba.length !== w * h * STRIDE) {
+    throw new RangeError("tileSeam needs integers 1..256 and rgba length w * h * 4");
+  }
+  let delta = ZERO;
+  const cmp = (x: number, y: number, next: ArrayLike<number>): void => {
+    for (let k = ZERO; k < STRIDE; k++) {
+      delta = Math.max(delta, Math.abs((rgba[(y * w + x) * STRIDE + k] ?? ZERO) - (next[k] ?? ZERO)));
+    }
+  };
+  for (let y = ZERO; y < h; y++) {
+    cmp(ZERO, y, sample(w, y));
+  }
+  for (let x = ZERO; x < w; x++) {
+    cmp(x, ZERO, sample(x, h));
+  }
+  const level = (seamless ?? TILE_NOT_DECLARED) && delta > LINT_SEAM_DELTA_MAX ? "fail" : "pass";
+  return { id: "tileSeam", delta, limit: LINT_SEAM_DELTA_MAX, level };
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 4e43fed..a1efcad 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1698
+1704
diff --git a/tests/art/a2-1g-seamless-tiles.test.ts b/tests/art/a2-1g-seamless-tiles.test.ts
new file mode 100644
index 0000000..d49119b
--- /dev/null
+++ b/tests/art/a2-1g-seamless-tiles.test.ts
@@ -0,0 +1,175 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { bakeRecipe, bakeRecipeInspect, bakeRecipeSeamlessTile, bakeSeamlessTile, LINT_SEAM_DELTA_MAX, TILE_VARIANTS, tileSeam, tileVariant, torusNoise, type ArtRecipe } from "../../src/art/index.ts";
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", TILE = 32, STRIDE = 4, OPAQUE = 255;
+const COUNT_ZERO = 0, BAD_DIM = 0, BAD_SEAM = -1;
+const SIZES: readonly (readonly [number, number])[] = [[16, 16], [24, 16], [32, 32], [16, 24]];
+const SEEDS: readonly number[] = [0, 7, 123];
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+const hex = (b: ArrayLike<number>): string => Buffer.from(Array.from(b)).toString("hex");
+const doc = (extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "tile-test", version: 1, name: "Tile Test", size: { w: 24, h: 16 }, ops: [{ op: "rect", mat: "dirt", x: 0, y: 0, w: 24, h: 16, shade: { kind: "flat", step: 2 } }], ...extra });
+function field(tile: { readonly w: number; readonly h: number; readonly rgba: Uint8Array }, cols: number, rows: number): { w: number; h: number; rgba: Uint8Array } {
+  const w = tile.w * cols, h = tile.h * rows, rgba = new Uint8Array(w * h * STRIDE);
+  for (let y = 0; y < h; y++) {
+    for (let x = 0; x < w; x++) {
+      const si = ((y % tile.h) * tile.w + (x % tile.w)) * STRIDE;
+      rgba.set(tile.rgba.slice(si, si + STRIDE), (y * w + x) * STRIDE);
+    }
+  }
+  return { w, h, rgba };
+}
+const at = (f: { readonly w: number; readonly rgba: Uint8Array }, x: number, y: number): number[] => Array.from(f.rgba.slice((y * f.w + x) * STRIDE, (y * f.w + x) * STRIDE + STRIDE));
+
+test("A2-1g torus noise repeats exactly every W across and H down, for whole and fractional samples", () => {
+  for (const [w, h] of SIZES) {
+    for (const seed of SEEDS) {
+      for (let y = -h; y < 2 * h; y++) {
+        for (let x = -w; x < 2 * w; x++) {
+          const n = torusNoise(x, y, w, h, seed);
+          assert.equal(torusNoise(x + w, y, w, h, seed), n);
+          assert.equal(torusNoise(x, y + h, w, h, seed), n);
+          assert.equal(torusNoise(x + 0.5, y + 0.25, w, h, seed), torusNoise(x + 0.5 + w, y + 0.25 - h, w, h, seed));
+          assert.ok(n >= 0 && n <= 1);
+        }
+      }
+      assert.equal(torusNoise(1, 1, w, h, seed, { kind: "vnoise" }), torusNoise(1 + w, 1 + h, w, h, seed, { kind: "vnoise" }));
+    }
+  }
+});
+
+test("A2-1g seamless bakes repeat across tile joins: the pixel past the right or bottom edge equals column or row 0", () => {
+  for (const [w, h] of SIZES) {
+    for (const seed of SEEDS) {
+      const tile = bakeSeamlessTile({ w, h, seed }), f = field(tile, 3, 3);
+      for (let y = 0; y < f.h; y++) {
+        assert.deepEqual(at(f, w, y), at(f, 0, y));
+        assert.deepEqual(at(f, 2 * w, y), at(f, 0, y));
+      }
+      for (let x = 0; x < f.w; x++) {
+        assert.deepEqual(at(f, x, h), at(f, x, 0));
+        assert.deepEqual(at(f, x, 2 * h), at(f, x, 0));
+      }
+      assert.ok(Array.from({ length: w * h }, (_, i) => tile.rgba[i * STRIDE + STRIDE - 1]).every((a) => a === OPAQUE));
+      assert.ok(new Set(Array.from({ length: w * h }, (_, i) => hex(tile.rgba.slice(i * STRIDE, i * STRIDE + 3)))).size >= 2, "tile is not flat");
+    }
+  }
+});
+
+test("A2-1g tileSeam is exactly 0 across the wrap for every seamless size, seed and variant, and fails a broken wrap only when declared", () => {
+  assert.equal(LINT_SEAM_DELTA_MAX, 0);
+  for (const [w, h] of SIZES) {
+    for (const seed of SEEDS) {
+      for (let variant = 0; variant < TILE_VARIANTS; variant++) {
+        const tile = bakeSeamlessTile({ w, h, seed, variant }), before = hex(tile.rgba);
+        assert.deepEqual(tileSeam(tile, true), { id: "tileSeam", delta: 0, limit: 0, level: "pass" });
+        assert.deepEqual(tile.sample(w, h), at(tile, 0, 0));
+        assert.equal(hex(tile.rgba), before);
+      }
+    }
+  }
+  const tile = bakeSeamlessTile({ w: 8, h: 5, seed: 3 }), brokenX = tile.rgba.slice();
+  brokenX[3] = 0;
+  assert.deepEqual(tileSeam({ ...tile, rgba: brokenX }, true), { id: "tileSeam", delta: 255, limit: 0, level: "fail" });
+  const bottom = { ...tile, sample: (x: number, y: number) => y === tile.h && x === 4 ? [0, 0, 0, 0] : tile.sample(x, y) };
+  assert.equal(tileSeam(bottom, true).level, "fail");
+  assert.equal(tileSeam(bottom).level, "pass");
+  assert.deepEqual(tileSeam(bakeSeamlessTile({ w: 1, h: 1 })), { id: "tileSeam", delta: 0, limit: 0, level: "pass" });
+  const recipe = bakeRecipeSeamlessTile(doc({ tile: { seamless: true } }), undefined, 3, TILE);
+  assert.equal(recipe.ok && recipe.tile !== null ? tileSeam(recipe.tile, true).delta : BAD_SEAM, 0);
+});
+
+test("A2-1g TILE_VARIANTS is 4, bakes are deterministic, and the 4 micro-variants differ while each repeats across joins", () => {
+  assert.equal(TILE_VARIANTS, 4);
+  for (const [w, h] of SIZES) {
+    for (const seed of SEEDS) {
+      const seen = new Set<string>();
+      for (let v = 0; v < TILE_VARIANTS; v++) {
+        const a = bakeSeamlessTile({ w, h, seed, variant: v }), b = bakeSeamlessTile({ w, h, seed, variant: v });
+        assert.equal(hex(a.rgba), hex(b.rgba));
+        assert.equal(a.seed, seed + v);
+        assert.equal(a.variant, v);
+        const f = field(a, 2, 2);
+        assert.deepEqual(at(f, w, 3), at(f, 0, 3));
+        assert.deepEqual(at(f, 3, h), at(f, 3, 0));
+        seen.add(hex(a.rgba));
+      }
+      assert.equal(seen.size, TILE_VARIANTS);
+    }
+  }
+});
+
+test("A2-1g tileVariant is deterministic, stays in range, and covers all 4 variants over a field", () => {
+  for (const seed of SEEDS) {
+    const counts = [0, 0, 0, 0];
+    for (let r = -4; r < 12; r++) {
+      for (let c = -4; c < 12; c++) {
+        const v = tileVariant(c, r, seed);
+        assert.equal(tileVariant(c, r, seed), v);
+        assert.ok(v >= 0 && v < 4 && Number.isInteger(v));
+        counts[v] = (counts[v] ?? COUNT_ZERO) + 1;
+        for (let n = 1; n <= 4; n++) {
+          assert.ok(tileVariant(c, r, seed, n) < n);
+        }
+      }
+    }
+    for (const n of counts) {
+      assert.ok(n > 0, "every variant appears");
+    }
+  }
+  assert.equal(tileVariant(2, 3, 0, 1), 0);
+});
+
+test("A2-1g recipe entry keeps the non-seamless path byte-identical, reads filed tile flags, refuses bad input, and keeps the v1 golden", () => {
+  const plain = doc(), off = doc({ tile: { seamless: false, variants: 4 } });
+  for (const d of [plain, off, MOSS]) {
+    const base = bakeRecipe(d, undefined, 3, TILE), got = bakeRecipeSeamlessTile(d, undefined, 3, TILE, { c: 5, r: 2 });
+    assert.equal(base.ok, true);
+    assert.equal(got.ok, true);
+    if (base.ok && got.ok) {
+      assert.equal(got.seamless, false);
+      assert.equal(got.tile, null);
+      assert.equal(hex(got.baked.baked.rgba), hex(base.baked.rgba));
+      const seen = bakeRecipeInspect(d, undefined, 3, TILE);
+      assert.equal(seen.ok && hex(seen.baked.rgba), hex(base.baked.rgba));
+    }
+  }
+  const on = doc({ tile: { seamless: true, variants: 4 } }), snap = JSON.stringify(on);
+  const seen = new Set<string>(), picks = new Set<number>();
+  for (let r = 0; r < 6; r++) {
+    for (let c = 0; c < 6; c++) {
+      const got = bakeRecipeSeamlessTile(on, undefined, 3, TILE, { c, r });
+      assert.equal(got.ok, true);
+      if (got.ok && got.tile !== null) {
+        assert.equal(got.seamless, true);
+        assert.equal(got.variant, tileVariant(c, r, 3, 4));
+        assert.equal(got.tile.w, 24);
+        assert.equal(got.tile.h, 16);
+        assert.equal(hex(got.tile.rgba), hex(bakeSeamlessTile({ w: 24, h: 16, seed: 3, variant: got.variant, mat: "dirt" }).rgba));
+        seen.add(hex(got.tile.rgba));
+        picks.add(got.variant);
+      }
+    }
+  }
+  assert.equal(JSON.stringify(on), snap);
+  assert.equal(picks.size, 4);
+  assert.equal(seen.size, 4);
+  const one = bakeRecipeSeamlessTile(doc({ tile: { seamless: true } }), undefined, 3, TILE, { c: 4, r: 1 });
+  assert.equal(one.ok && one.variant, 0);
+  assert.equal(bakeRecipeSeamlessTile({ kind: "nope" }, undefined, 0, TILE).ok, false);
+  assert.equal(bakeRecipeSeamlessTile(doc({ tile: { seamless: true, variants: 9 } }), undefined, 0, TILE).ok, false);
+  for (const [w, h] of [[0, 4], [4, 0], [257, 4], [4, 2.5], [-1, 3]]) {
+    assert.throws(() => bakeSeamlessTile({ w: w ?? BAD_DIM, h: h ?? BAD_DIM }), RangeError);
+    assert.throws(() => torusNoise(0, 0, w ?? BAD_DIM, h ?? BAD_DIM, 0), RangeError);
+  }
+  assert.throws(() => bakeSeamlessTile({ w: 8, h: 8, variant: 4 }), RangeError);
+  assert.throws(() => bakeSeamlessTile({ w: 8, h: 8, mat: "no-such-ramp" }), RangeError);
+  assert.throws(() => bakeSeamlessTile({ w: 8, h: 8, scale: 0 }), RangeError);
+  assert.throws(() => tileVariant(0.5, 0, 0), RangeError);
+  assert.throws(() => tileVariant(0, 0, 0, 5), RangeError);
+  assert.throws(() => tileSeam({ w: 2, h: 2, rgba: new Uint8Array(3), sample: () => [] }), RangeError);
+  const moss = bakeRecipe(MOSS, undefined, 0, TILE);
+  assert.equal(moss.ok && sha(moss.baked.rgba), MOSS_SHA);
+});
```
