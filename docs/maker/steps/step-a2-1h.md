# Step A2-1h r1: Autotile baker

- **Step id:** `step-a2-1h` (Phase 1c.2 Wave 2 Step `A2-1h r1`, Autotile baker, 8th of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1h-r1-chatA`
- **Hand-back:** `handback/step-a2-1h/r1/HANDBACK.md`
- **Base:** `origin/main` `189fcc6e1f73204421c2a5fc4792c7f8563cf587` (`FLOOR 1704`), or the docs-only commit that added `docs/maker/steps/step-a2-1h.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1h.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add the autotile baker. New module `src/art/autotile.ts` takes two material recipes, `top` (for example grass) and `base` (for example dirt), and bakes a 16-mask or 47-mask atlas RGBA plus a mask-to-tile index table. Each tile is the base material with the top material clipped by a mask shape whose edge is perturbed by A2-1g torus noise and finished with Bayer dither. `src/art/index.ts` exports it. This follows the EA architecture slice row "A2-1h Autotile baker" and section 5.4. The `art-autotile` v1 document kind is already filed by DSK (CN-038 section 5, `project-format.md` r48 section 6.11), so the baker reads that filed shape and adds no schema and no doc kind. Bump `tests/FLOOR` from `1704` to `1708`.

### 1. Two calls and the filed `art-autotile` document

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- `bakeAutotile(options)` is the explicit call. `options` is `{ masks: 16 | 47, tile?, top, base, topParams?, baseParams?, seed?, ditherWidth?, bevel?, overhang?, trim? }`, where `top` and `base` are `art-recipe` documents. A non-object `options` returns `recipeInvalid`.
- `bakeAutotileDoc(doc, recipes)` is the filed-document call. `doc` is an `art-autotile` v1 document and `recipes` is `{ top, base, topParams?, baseParams? }` holding the recipe documents the caller resolved for `doc.top` and `doc.base`.
- The document call checks: object, no unknown key, `kind: "art-autotile"`, `formatVersion: 1`, non-empty string `id` and `name`, `atlas` an object with only `cols` and `rows`, exactly `4` by `4` for 16-mask and `8` by `6` for 47-mask, and `top`/`base` refs written as `"<id>@<version>"`. The supplied recipe's own `id` and `version` must match that ref. A mismatch, including an unknown ref, returns `recipeInvalid` (CN-038).
- Both calls share one range check: `masks` 16 or 47, `tile` 16 or 32, `ditherWidth` integer `0..4`, `bevel` integer `0..2`, `overhang` integer `0..4`, `seed` uint32, and `trim` absent or a `src/art/palette.json` ramp. The explicit call validates `seed` and `trim` too.
- Both calls bake `top` and `base` with `bakeRecipe` at the autotile tile size and the autotile seed. A recipe failure is returned unchanged.
- Defaults on the explicit call: `tile` `AUTOTILE_TILE_DEFAULT = 32`, `seed` `RECIPE_DEFAULT_SEED`, `ditherWidth` `AUTOTILE_DITHER_WIDTH = 2`, `bevel` `0`, `overhang` `0`. On the document call, absent `ditherWidth` is `AUTOTILE_DITHER_WIDTH`.
- Input documents are never mutated. The result is `{ ok: true, atlas }` with `atlas = { masks, tile, cols, rows, w, h, rgba, table, tiles }`.

### 2. Masks, atlas layout and the mask table

- 16-mask bits: `N=1, E=2, S=4, W=8`. One tile per mask `0..15`, tile index equals the mask.
- 47-mask bits: `N=1, NE=2, E=4, SE=8, S=16, SW=32, W=64, NW=128`. A diagonal bit counts only when both adjacent cardinal bits are set. `canonicalBlobMask(mask)` clears any diagonal bit whose two edges are not both set. `BLOB47_MASKS` is the 47 canonical masks in ascending order, exactly the CN-038 list `0 1 4 5 7 16 17 20 21 23 28 29 31 64 65 68 69 71 80 81 84 85 87 92 93 95 112 113 116 117 119 124 125 127 193 197 199 209 213 215 221 223 241 245 247 253 255`. The tile index is the position of the canonical mask in that list.
- Atlas layout is row-major, slot = tile index. 16-mask: `AUTOTILE_ATLAS_16_COLS = 4` by `AUTOTILE_ATLAS_16_ROWS = 4`. 47-mask: `AUTOTILE_ATLAS_47_COLS = 8` by `AUTOTILE_ATLAS_47_ROWS = 6`, and slot 47 stays unused and fully transparent.
- `table` maps a mask to its tile index. For 16-mask it is `[0..15]`. For 47-mask it has 256 entries, and `table[m]` is the index of `canonicalBlobMask(m)`. `tiles[i]` is the mask drawn in slot `i`.
- `autotileTile(atlas, index)` copies one slot out as `{ w, h, rgba }`.
- Tile size defaults to 32. 16 is supported: pixel distances written at 32 are multiplied by `tile / AUTOTILE_REF_TILE`. The largest atlas is `256` by `192`, within `RECIPE_MAX_DIM` (`256`, Law 13).

### 3. One coverage field

- Every pixel, borders and corners included, comes from one signed-distance coverage field. Positive coverage is the top material.
- Coverage starts inside the top material. Each side whose connection bit is clear cuts the top back by the skirt `AUTOTILE_SKIRT_PX = 8`. The distance is measured on the output pixel, with the left and top edges at coordinate `0` and the right and bottom edges at coordinate `tile - 1`.
- Mask `0` has all four sides clear, so it is an isolated top island with all four skirts. Masks 15 and 255 have every side connected, so they are top on every pixel, corners included.
- The cut edge is moved by seamless noise: `(torusNoise(sx, sy, period, period, seed, { scale: AUTOTILE_NOISE_SCALE }) - 0.5) * 2 * AUTOTILE_NOISE_AMP_PX`, with `AUTOTILE_NOISE_SCALE = 6`, `AUTOTILE_NOISE_AMP_PX = 2`, and `period = tile - 1`. `sx` is `x`, except that pixel `tile - 1` uses `0`; `sy` likewise.
- 47-mask inner corner: when both edges of a corner are connected and that corner's diagonal bit is clear, the top is cut by a quarter circle whose radius equals the skirt, around that corner. There is no separate corner-radius constant.
- `bevel` `0..2` rounds the convex outer corners of the top shape. A convex corner is one where both adjacent sides are clear. The rounding is a quarter circle of radius `b` (`bevel` scaled to the tile) centred at `(cx, cy)`, `skirt + b` in from those two sides. Only in the outer quadrant beyond that centre, on the side towards both open edges, coverage also takes `b - hypot(x - cx, y - cy) + n`. The straight skirt runs elsewhere are unchanged, and bevel does not shrink the skirt.
- Dither: within `ditherWidth` pixels of the mask edge (default `AUTOTILE_DITHER_WIDTH = 2`), the pixel chooses top or base from the 4x4 Bayer matrix at `(sx, sy)`. `bayer4At` returns `0..15`, and the pixel is top when the normalized position across the band is greater than `(bayer4At(sx, sy) + 0.5) / 16`.
- `trim` with `overhang` `1..4` paints a band of the trim ramp, `overhang` pixels wide at 32 (scaled at 16), on the base side of the mask edge. The band runs through the borders, because borders use the same coverage field.
- Material pixels are sampled from the baked top and base recipes at `(sx, sy)`, wrapped by the recipe size.
- Skirt margin: at tile 32, skirt `8` minus noise amplitude `2` minus the largest dither width `4` is `2`. At tile 16 those distances halve, and the margin is `1`. So the skirt stays positive, and noise plus dither cannot push a base border pixel across to the opposite side of an open edge.

### 4. Shared lattice and `tileSeam`

- Noise, dither and material sampling use the lattice of period `tile - 1`, so pixel `tile - 1` samples the same point as pixel `0`. The output image stays `tile` by `tile`. This repeats one sample across each join. That repeat is the price of the spec's literal "identical border pixels".
- Coverage distance is measured on the output pixel, with edges at `0` and `tile - 1`.
- `autotileBorderSeam(a, b, side)` is a literal all-channel comparison of the touching edge lines. `side: "E"` compares `a`'s rightmost column with `b`'s leftmost column. `side: "S"` compares `a`'s bottom row with `b`'s top row. It returns `{ id: "tileSeam", delta, limit: LINT_SEAM_DELTA_MAX, level }`, and `level` is `"fail"` when `delta > 0`.
- Creators who need seam-clean edges on every layout should use 47-mask. See EA ruling A2-1h-R2.
- EA ruling A2-1g-R1 stays as ruled for seamless tiles. It measures the single-tile wrap seam and does not apply to autotile borders.

### 5. Tests and FLOOR

- `tests/art/a2-1h-autotile.test.ts` adds 4 tests: (1) `BLOB47_MASKS` equals the CN-038 list, a lone diagonal canonicalises away, and at tile 32 and tile 16 the 16-mask atlas is 4x4 with 16 distinct tiles and table `[0..15]`, and the 47-mask atlas is 8x6 with 47 distinct tiles and a 256-entry table that follows `canonicalBlobMask`; (2) mask 0 is an island, with top at its centre and base on its border, for both mask modes; with `bevel: 2` and `ditherWidth: 0`, the 16-mask mask 0 pixel at the bevel centre `(skirt + bevel, skirt + bevel)` is top, and the island has fewer top pixels than with `bevel: 0`, by at most 8; masks 15 and 255 equal the sampled top recipe at every pixel, corners included; a corridor (E and W set, N and S clear) has base at both ends of its border column and top in the middle, and top in the middle of its left border; (3) matching neighbours share identical border pixels for textured top and base recipes, at tile 32 and tile 16, with trim, overhang and bevel both off and nonzero, and with dither off; the test counts each pair it checks and asserts exactly 32 matching 16-mask pairs and exactly 644 matching 47-mask pairs for every tile size and look, the same test also builds two real terrain grids for every tile size and look: QA's repro grid `.1.` / `.11` / `.11` and an 8x8 grid whose cell is terrain when `hash2(x, y, 5) < 0.75`; each terrain cell's mask comes from its neighbours (16-mask from the four cardinal neighbours; 47-mask from the raw eight neighbour bits, then canonicalised), and cells outside the grid are not terrain; every east and south pair of adjacent terrain cells is checked. The repro has 5 adjacent terrain pairs and the 8x8 grid has 70. In 47-mask all of them are in the R1 matching set and have delta 0. In 16-mask, 3 repro pairs and 26 of the 8x8 pairs are in the R1 matching set and have delta 0. The test asserts these exact counts, asserts that the repro gives 16-mask masks 7 and 12, and asserts that their east border delta is greater than 0, which shows that the border check can fail; (4) the same inputs bake byte-identical atlases, a different seed changes the atlas, a filed `art-autotile` document bakes the same atlas as the explicit call and is left unchanged, and bad masks, a mismatched recipe ref, an atlas with an extra key, `ditherWidth: 5`, a bad recipe, tile 24, a bad explicit seed, an unknown explicit trim and a non-object explicit input are refused; the v1 `moss-crate@1` golden stays `5c8bbaec...`.
- Update `tests/FLOOR` from `1704` to `1708`.

## Out of scope / do not touch

- No schema change and no new doc kind. `art-autotile` v1 is already filed (CN-038). Do not edit `docs/maker/data/project-format.md`, `handoff/change-notices/`, `src/types/` or `src/project/`.
- No project-store lookup of recipe refs beyond checking that the supplied recipe's `id` and `version` match the ref. No map placement of autotiles, no Sketchbook or maker editor.
- Do not change `src/art/tile-seamless.ts`, including `firstMat`. The autotile baker does not call `firstMat`.
- Do not change the A2-1g wrap seam measurement in `tileSeam`.
- Zero schema bumps; `art-recipe` v1 goldens unchanged; atlas data is returned, never written into projects.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins: `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

### EA ruling A2-1h-R1

> - Every pixel, borders and corners included, comes from one signed-distance coverage field.
> - Mask 0 is an isolated top island. Fully connected masks (15 in 16-mask, 255 in 47-mask) are top on every pixel, corners included.
> - The 47-mask inner-corner cut radius equals the skirt, so it meets the neighbour's skirt.
> - Coverage distance is measured on the output pixel, with edges at `0` and `tile - 1`. To make literal border identity hold for any recipe, noise, dither and material sampling use a lattice of period `tile - 1`, so pixel `tile - 1` samples the same point as pixel `0`. Both sides of a shared edge then see the same inputs, and trim follows the same coverage field and lattice. The output image is `tile` by `tile`. This repeats one sample across each join, which is the price of the spec's literal "identical border pixels".
> - Matching neighbours, where identity is guaranteed:
>   - 16-mask east pair: left tile's E = 1 and right tile's W = 1, AND the two tiles agree on N and on S. The 16-mask has no corner bits, so pairs that disagree on the cross sides cannot match.
>   - 16-mask south pair: the upper tile's S = 1 and the lower tile's N = 1, AND the two tiles agree on E and on W.
>   - 47-mask east pair, after canonical corner gating: left tile's E = 1 and right tile's W = 1, AND left NE = right NW, left E = right W, and left SE = right SW.
>   - 47-mask south pair, after canonical corner gating: upper tile's S = 1 and lower tile's N = 1, AND upper SW = lower NW, upper S = lower N, and upper SE = lower NE.
>   - A pair where neither side connects is not a neighbour pair to check.
> - `autotileBorderSeam` is a literal all-channel comparison of the touching edge lines.

### EA ruling A2-1h-R2

> - A 16-mask tile knows only its four cardinal neighbours, so two adjacent cells can describe their shared edge differently. In 16-mask, the only way to make every real join identical is to give every connected edge one fixed profile, with constant corner pixels. That puts a visible flare or a row of notches through every field.
> - So A2-1h keeps the 16-mask coverage field as it is and narrows the acceptance, recorded here as the narrowing of spec line 395 for 16-mask:
>   - 47-mask: every neighbour pair that can occur in a real grid has identical borders. This is the seam-clean option.
>   - 16-mask: borders are identical wherever the two tiles' cross-side bits describe the shared edge the same way (the R1 pairs). Where they differ, the join may differ, because the four bits can't encode that shape.
> - Creators who need seam-clean edges on every layout should use 47-mask.

### Matching-pair counts

- 16-mask: 16 east pairs and 16 south pairs, 32 matching pairs.
- 47-mask: 322 east pairs and 322 south pairs, 644 matching pairs.
- These counts are the same at tile 32 and tile 16. The seam test asserts exactly 32 and exactly 644 for every tile size and look.

### `firstMat` and `$slot`

- The baker does not reuse `firstMat`, so the `$slot` fix QA noted there is not part of this slice. `tile-seamless.ts` stays unchanged.

### Named design choices for QA

- **Mask shape:** inset skirt `AUTOTILE_SKIRT_PX = 8` at tile 32, scaled by `tile / AUTOTILE_REF_TILE`. A side whose bit is clear cuts the top back by the skirt. Mask 0 is an island with all four skirts.
- **47 inner corner:** quarter circle whose radius equals the skirt.
- **Bevel:** rounds convex outer corners, radius `bevel` px at 32, range `0..2`. It does not shrink the skirt.
- **Noise amplitude:** `AUTOTILE_NOISE_AMP_PX = 2` at tile 32, from A2-1g `torusNoise` at `AUTOTILE_NOISE_SCALE = 6`.
- **Bayer matrix:** 4x4 (`bayer4At` returns `0..15`, threshold `(value + 0.5) / 16`), band width `AUTOTILE_DITHER_WIDTH = 2` px by default, range `0..4`.
- **Trim and overhang:** optional trim ramp paints a band `overhang` pixels wide on the base side of the edge, including on the borders.
- **Atlas layout:** 16-mask 4x4, tile index = mask; 47-mask 8x6, slot = index in the CN-038 canonical list, slot 47 unused and transparent. Row-major.
- **Document refs:** `bakeAutotileDoc` refuses `recipeInvalid` when the supplied top or base recipe's `id` and `version` do not match the document ref.
- **Bevel regression bound:** with bevel 2 and dither 0, the island may lose at most 8 top pixels compared with bevel 0 (the trial loses 4 at tile 32 and 3 at tile 16).
- **Real-grid test layouts:** QA's repro grid and an 8x8 grid from `hash2(x, y, 5)`, with terrain where the value is below 0.75; cells outside the grid are not terrain. Both run for every tile size and look.
- **Size:** the trial is `349` counted lines (`+348 -1`), under the `350` target and the `400` hard cap, so the slice is not split.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/autotile.ts` | new | 194 | `998591265f8380cdf5bf88072e6ac4137eac6ff7` |
| `src/art/index.ts` | update | 21 | `035b41ba903e43721d8a9be633e8c137b1458d8b` |
| `tests/art/a2-1h-autotile.test.ts` | new | 152 | `53336877b3ff796de314f62d7083618dcfede1b2` |
| `tests/FLOOR` | update | 1 | `5ceb2bca9bc8bc2cff898d1b1c994f35e6bc5a12` |

**Done means:**
- `bash scripts/step-size.sh 189fcc6e1f73204421c2a5fc4792c7f8563cf587` <= `350` target, hard cap `400` (trial `349` changed lines, `+348 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1708 pass / 0 fail`, `FLOOR 1708`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1h-autotile.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 7/7 permanent pins unchanged (`tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`); `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` show no diff.
- Branch `step/a2-1h-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `c64457ca` on `189fcc6e`; full diff)

```diff
diff --git a/src/art/autotile.ts b/src/art/autotile.ts
new file mode 100644
index 00000000..99859126
--- /dev/null
+++ b/src/art/autotile.ts
@@ -0,0 +1,194 @@
+import { at } from "./blocks.ts";
+import { PALETTE, ramp } from "./palette.ts";
+import { bakeRecipe, type RecipeParamValues } from "./recipe-bake.ts";
+import { RECIPE_DEFAULT_SEED, type RecipeFail } from "./recipe-validate.ts";
+import { bayer4At } from "./shade-modes.ts";
+import { LINT_SEAM_DELTA_MAX, torusNoise, type TileSeamReport } from "./tile-seamless.ts";
+export const AUTOTILE_DITHER_WIDTH = 2, AUTOTILE_TILE_DEFAULT = 32, AUTOTILE_REF_TILE = 32, AUTOTILE_SKIRT_PX = 8, AUTOTILE_NOISE_AMP_PX = 2, AUTOTILE_NOISE_SCALE = 6;
+export const AUTOTILE_ATLAS_16_COLS = 4, AUTOTILE_ATLAS_16_ROWS = 4, AUTOTILE_ATLAS_47_COLS = 8, AUTOTILE_ATLAS_47_ROWS = 6;
+export const AUTOTILE_DEFAULTS = { seed: RECIPE_DEFAULT_SEED, ditherWidth: AUTOTILE_DITHER_WIDTH, bevel: 0, overhang: 0, tile: AUTOTILE_TILE_DEFAULT } as const;
+const D = AUTOTILE_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, HALF = 0.5, BAYER_LEVELS = 16, BAYER_HALF = 0.5, SEED_MAX = 4294967295, FAR = 1e6;
+const N = 1, E = 2, S = 4, W = 8, B_NE = 2, B_E = 4, B_SE = 8, B_S = 16, B_SW = 32, B_W = 64, B_NW = 128;
+const REF_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*@[1-9][0-9]*$/;
+export const BLOB47_MASKS: readonly number[] = Array.from({ length: 256 }, (_, m) => m).filter((m) => canonicalBlobMask(m) === m);
+export type AutotileMasks = 16 | 47;
+export type AutotileTileSize = 16 | 32;
+export type AutotileOptions = { readonly masks: AutotileMasks; readonly tile?: AutotileTileSize; readonly top: unknown; readonly base: unknown; readonly topParams?: RecipeParamValues; readonly baseParams?: RecipeParamValues; readonly seed?: number; readonly ditherWidth?: number; readonly bevel?: number; readonly overhang?: number; readonly trim?: string };
+export type AutotileRecipes = { readonly top: unknown; readonly base: unknown; readonly topParams?: RecipeParamValues; readonly baseParams?: RecipeParamValues };
+export type AutotileAtlas = { readonly masks: AutotileMasks; readonly tile: number; readonly cols: number; readonly rows: number; readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly table: readonly number[]; readonly tiles: readonly number[] };
+export type AutotileResult = { readonly ok: true; readonly atlas: AutotileAtlas } | RecipeFail;
+type Paint = { readonly masks: AutotileMasks; readonly tile: AutotileTileSize; readonly top: unknown; readonly base: unknown; readonly topParams?: RecipeParamValues; readonly baseParams?: RecipeParamValues; readonly seed: number; readonly ditherWidth: number; readonly bevel: number; readonly overhang: number; readonly trim?: string };
+const fail = (reason: string): RecipeFail => ({ ok: false, code: "recipeInvalid", reason });
+const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
+export function canonicalBlobMask(mask: number): number {
+  let m = mask;
+  if ((mask & (N | B_E)) !== (N | B_E)) {
+    m &= ~B_NE;
+  }
+  if ((mask & (B_S | B_E)) !== (B_S | B_E)) {
+    m &= ~B_SE;
+  }
+  if ((mask & (B_S | B_W)) !== (B_S | B_W)) {
+    m &= ~B_SW;
+  }
+  if ((mask & (N | B_W)) !== (N | B_W)) {
+    m &= ~B_NW;
+  }
+  return m;
+}
+const scalePx = (v: number, tile: number): number => (v * tile) / AUTOTILE_REF_TILE;
+const lattice = (i: number, period: number): number => (i === period ? ZERO : i);
+function coverage(mask: number, x: number, y: number, sx: number, sy: number, period: number, tile: number, masks: AutotileMasks, seed: number, bevel: number): number {
+  const skirt = scalePx(AUTOTILE_SKIRT_PX, tile), edge = tile - ONE;
+  const n = (torusNoise(sx, sy, period, period, seed, { scale: AUTOTILE_NOISE_SCALE }) - HALF) * 2 * scalePx(AUTOTILE_NOISE_AMP_PX, tile);
+  const sBit = masks === 47 ? B_S : S, wBit = masks === 47 ? B_W : W, eBit = masks === 47 ? B_E : E;
+  const openN = (mask & N) === ZERO, openE = (mask & eBit) === ZERO, openS = (mask & sBit) === ZERO, openW = (mask & wBit) === ZERO;
+  let d = FAR;
+  if (openN) {
+    d = Math.min(d, y - skirt + n);
+  }
+  if (openS) {
+    d = Math.min(d, edge - y - skirt + n);
+  }
+  if (openW) {
+    d = Math.min(d, x - skirt + n);
+  }
+  if (openE) {
+    d = Math.min(d, edge - x - skirt + n);
+  }
+  const b = scalePx(bevel, tile), near = skirt + b, far = edge - skirt - b;
+  const bevels: readonly (readonly [boolean, number, number])[] = [[openN && openW, near - x, near - y], [openN && openE, x - far, near - y], [openS && openE, x - far, y - far], [openS && openW, near - x, y - far]];
+  for (const [on, dx, dy] of bevels) {
+    if (b > ZERO && on && dx > ZERO && dy > ZERO) {
+      d = Math.min(d, b - Math.hypot(dx, dy) + n);
+    }
+  }
+  const inners: readonly (readonly [boolean, number, number])[] = [[(mask & (N | B_W)) === (N | B_W) && (mask & B_NW) === ZERO, ZERO, ZERO], [(mask & (N | B_E)) === (N | B_E) && (mask & B_NE) === ZERO, edge, ZERO], [(mask & (B_S | B_E)) === (B_S | B_E) && (mask & B_SE) === ZERO, edge, edge], [(mask & (B_S | B_W)) === (B_S | B_W) && (mask & B_SW) === ZERO, ZERO, edge]];
+  for (const [on, cx, cy] of inners) {
+    if (masks === 47 && on) {
+      d = Math.min(d, Math.hypot(x - cx, y - cy) - skirt + n);
+    }
+  }
+  return d;
+}
+function sampleWrap(src: { w: number; h: number; rgba: Uint8Array }, x: number, y: number): readonly number[] {
+  const sx = ((x % src.w) + src.w) % src.w, sy = ((y % src.h) + src.h) % src.h, i = (sy * src.w + sx) * STRIDE;
+  return [src.rgba[i] ?? ZERO, src.rgba[i + ONE] ?? ZERO, src.rgba[i + 2] ?? ZERO, src.rgba[i + 3] ?? ZERO];
+}
+const intIn = (v: unknown, max: number): boolean => Number.isInteger(v) && (v as number) >= ZERO && (v as number) <= max;
+function checkedPaint(setting: Record<string, unknown>, recipes: AutotileRecipes): AutotileResult {
+  const masks = setting["masks"], tile = setting["tile"], ditherWidth = setting["ditherWidth"], bevel = setting["bevel"], overhang = setting["overhang"], seed = setting["seed"], trim = setting["trim"];
+  if (masks !== 16 && masks !== 47) {
+    return fail("masks must be 16 or 47");
+  }
+  if (tile !== 16 && tile !== 32) {
+    return fail("tile must be 16 or 32");
+  }
+  for (const [name, value, max] of [["ditherWidth", ditherWidth, 4], ["bevel", bevel, 2], ["overhang", overhang, 4], ["seed", seed, SEED_MAX]] as const) {
+    if (!intIn(value, max)) {
+      return fail(name === "seed" ? "seed must be uint32" : name + " out of range");
+    }
+  }
+  if (trim !== undefined && (typeof trim !== "string" || !Object.hasOwn(PALETTE.ramps, trim))) {
+    return fail("unknown trim ramp");
+  }
+  return paint({ masks, tile, top: recipes.top, base: recipes.base, seed: seed as number, ditherWidth: ditherWidth as number, bevel: bevel as number, overhang: overhang as number, ...(recipes.topParams === undefined ? {} : { topParams: recipes.topParams }), ...(recipes.baseParams === undefined ? {} : { baseParams: recipes.baseParams }), ...(trim === undefined ? {} : { trim }) });
+}
+function recipeMatches(ref: unknown, recipe: unknown): boolean {
+  if (typeof ref !== "string" || !REF_RE.test(ref) || !isObj(recipe)) {
+    return false;
+  }
+  const cut = ref.lastIndexOf("@");
+  return recipe["id"] === ref.slice(ZERO, cut) && recipe["version"] === Number(ref.slice(cut + ONE));
+}
+function paint(p: Paint): AutotileResult {
+  const topBake = bakeRecipe(p.top, p.topParams, p.seed, p.tile), baseBake = bakeRecipe(p.base, p.baseParams, p.seed, p.tile);
+  if (!topBake.ok) {
+    return topBake;
+  }
+  if (!baseBake.ok) {
+    return baseBake;
+  }
+  const cols = p.masks === 16 ? AUTOTILE_ATLAS_16_COLS : AUTOTILE_ATLAS_47_COLS, rows = p.masks === 16 ? AUTOTILE_ATLAS_16_ROWS : AUTOTILE_ATLAS_47_ROWS;
+  const tiles = p.masks === 16 ? Array.from({ length: 16 }, (_, i) => i) : [...BLOB47_MASKS];
+  const table = p.masks === 16 ? Array.from({ length: 16 }, (_, i) => i) : Array.from({ length: 256 }, (_, m) => BLOB47_MASKS.indexOf(canonicalBlobMask(m)));
+  const w = cols * p.tile, h = rows * p.tile, rgba = new Uint8Array(w * h * STRIDE), period = p.tile - ONE;
+  const trimRgb = p.trim === undefined ? null : at(ramp(p.trim), Math.min(2, ramp(p.trim).length - ONE));
+  const bandPx = scalePx(p.ditherWidth, p.tile), overPx = scalePx(p.overhang, p.tile);
+  for (let slot = ZERO; slot < tiles.length; slot++) {
+    const mask = at(tiles, slot), ox = (slot % cols) * p.tile, oy = Math.floor(slot / cols) * p.tile;
+    for (let y = ZERO; y < p.tile; y++) {
+      for (let x = ZERO; x < p.tile; x++) {
+        const sx = lattice(x, period), sy = lattice(y, period);
+        const d = coverage(mask, x, y, sx, sy, period, p.tile, p.masks, p.seed, p.bevel);
+        let useTop = d >= ZERO;
+        if (p.ditherWidth > ZERO && Math.abs(d) < bandPx) {
+          const t = (d + bandPx) / (2 * bandPx);
+          useTop = t > (bayer4At(sx, sy) + BAYER_HALF) / BAYER_LEVELS;
+        }
+        let px = useTop ? sampleWrap(topBake.baked, sx, sy) : sampleWrap(baseBake.baked, sx, sy);
+        if (trimRgb !== null && overPx > ZERO && d < ZERO && d >= -overPx) {
+          px = [trimRgb[ZERO] ?? ZERO, trimRgb[ONE] ?? ZERO, trimRgb[2] ?? ZERO, 255];
+        }
+        rgba.set(px, ((oy + y) * w + ox + x) * STRIDE);
+      }
+    }
+  }
+  return { ok: true, atlas: { masks: p.masks, tile: p.tile, cols, rows, w, h, rgba, table, tiles } };
+}
+export function bakeAutotile(options: AutotileOptions): AutotileResult {
+  if (!isObj(options)) {
+    return fail("autotile options must be an object");
+  }
+  return checkedPaint({ masks: options.masks, tile: options.tile ?? D.tile, ditherWidth: options.ditherWidth ?? D.ditherWidth, bevel: options.bevel ?? D.bevel, overhang: options.overhang ?? D.overhang, seed: options.seed ?? D.seed, trim: options.trim }, options);
+}
+export function bakeAutotileDoc(doc: unknown, recipes: AutotileRecipes): AutotileResult {
+  if (!isObj(doc)) {
+    return fail("art-autotile must be an object");
+  }
+  const keys = ["kind", "formatVersion", "id", "name", "masks", "tile", "atlas", "top", "base", "trim", "bevel", "overhang", "ditherWidth", "seed"];
+  if (Object.keys(doc).some((k) => !keys.includes(k))) {
+    return fail("unknown key");
+  }
+  if (doc["kind"] !== "art-autotile" || doc["formatVersion"] !== 1) {
+    return fail("kind must be art-autotile formatVersion 1");
+  }
+  if (typeof doc["id"] !== "string" || doc["id"].length === ZERO || typeof doc["name"] !== "string" || doc["name"].length === ZERO) {
+    return fail("id and name must be non-empty strings");
+  }
+  const atlas = doc["atlas"], cols = doc["masks"] === 16 ? AUTOTILE_ATLAS_16_COLS : AUTOTILE_ATLAS_47_COLS, rows = doc["masks"] === 16 ? AUTOTILE_ATLAS_16_ROWS : AUTOTILE_ATLAS_47_ROWS;
+  if (!isObj(atlas) || Object.keys(atlas).some((k) => k !== "cols" && k !== "rows") || atlas["cols"] !== cols || atlas["rows"] !== rows) {
+    return fail("atlas layout mismatch");
+  }
+  if (!isObj(recipes)) {
+    return fail("recipes must be an object");
+  }
+  if (!recipeMatches(doc["top"], recipes.top) || !recipeMatches(doc["base"], recipes.base)) {
+    return fail("top or base recipe does not match its ref");
+  }
+  return checkedPaint({ ...doc, ditherWidth: doc["ditherWidth"] ?? D.ditherWidth }, recipes);
+}
+export function autotileTile(atlas: AutotileAtlas, index: number): { w: number; h: number; rgba: Uint8Array } {
+  const tile = atlas.tile, ox = (index % atlas.cols) * tile, oy = Math.floor(index / atlas.cols) * tile, rgba = new Uint8Array(tile * tile * STRIDE);
+  for (let y = ZERO; y < tile; y++) {
+    for (let x = ZERO; x < tile; x++) {
+      const si = ((oy + y) * atlas.w + ox + x) * STRIDE;
+      rgba.set(atlas.rgba.slice(si, si + STRIDE), (y * tile + x) * STRIDE);
+    }
+  }
+  return { w: tile, h: tile, rgba };
+}
+const chan = (rgba: ArrayLike<number>, i: number, k: number): number => rgba[i * STRIDE + k] ?? ZERO;
+/** Literal shared-border tileSeam: max per-channel difference between the touching edge lines of two neighbouring autotiles. */
+export function autotileBorderSeam(a: { w: number; h: number; rgba: ArrayLike<number> }, b: { w: number; h: number; rgba: ArrayLike<number> }, side: "E" | "S"): TileSeamReport {
+  const tile = a.w;
+  let delta = ZERO;
+  for (let i = ZERO; i < tile; i++) {
+    for (let k = ZERO; k < STRIDE; k++) {
+      const ai = side === "E" ? i * tile + (tile - ONE) : (tile - ONE) * tile + i;
+      const bi = side === "E" ? i * tile : i;
+      delta = Math.max(delta, Math.abs(chan(a.rgba, ai, k) - chan(b.rgba, bi, k)));
+    }
+  }
+  return { id: "tileSeam", delta, limit: LINT_SEAM_DELTA_MAX, level: delta > LINT_SEAM_DELTA_MAX ? "fail" : "pass" };
+}
diff --git a/src/art/index.ts b/src/art/index.ts
index 1b8ffa01..035b41ba 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -18,3 +18,4 @@ export { V2_DEFAULTS, applyV2Op, resolveV2Mats, v2Material, type V2Sink, type V2
 export { ANCHOR_DEFAULT, AT_OFFSET_DEFAULT, AT_POS_DEFAULT, placeAt, registerAnchors, resolveAt, writtenBox, type AnchorBook, type AnchorBox, type AnchorPoint } from "./sockets.ts";
 export { NORMAL_BEVEL_PX, NORMAL_CHAMFER_DIAG, NORMAL_CHAMFER_ORTHO, NORMAL_HEIGHT_SCALE, NORMAL_LUMA_WEIGHT, bakeNormalMap, bakeRecipeNormalMap, type NormalMap, type NormalMapOptions, type NormalMapResult, type NormalMapSource } from "./normal-map.ts";
 export { LINT_SEAM_DELTA_MAX, TILE_SEAMLESS_DEFAULTS, TILE_VARIANTS, bakeRecipeSeamlessTile, bakeSeamlessTile, tileSeam, tileVariant, torusNoise, type SeamlessTile, type SeamlessTileOptions, type SeamlessTileResult, type TileCell, type TileSeamSource, type TileSeamReport, type TorusNoiseOptions } from "./tile-seamless.ts";
+export { AUTOTILE_DITHER_WIDTH, AUTOTILE_REF_TILE, AUTOTILE_SKIRT_PX, BLOB47_MASKS, autotileBorderSeam, autotileTile, bakeAutotile, bakeAutotileDoc, canonicalBlobMask, type AutotileAtlas } from "./autotile.ts";
diff --git a/tests/FLOOR b/tests/FLOOR
index a1efcad9..5ceb2bca 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1704
+1708
diff --git a/tests/art/a2-1h-autotile.test.ts b/tests/art/a2-1h-autotile.test.ts
new file mode 100644
index 00000000..53336877
--- /dev/null
+++ b/tests/art/a2-1h-autotile.test.ts
@@ -0,0 +1,152 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { at, hash2, autotileBorderSeam, autotileTile, bakeAutotile, bakeAutotileDoc, bakeRecipe, AUTOTILE_SKIRT_PX, AUTOTILE_REF_TILE, BLOB47_MASKS, canonicalBlobMask, type ArtRecipe, type AutotileAtlas } from "../../src/art/index.ts";
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex"), hex = (b: ArrayLike<number>): string => Buffer.from(Array.from(b)).toString("hex");
+const ground = (mat: string, step: number, id: string): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 1, id, version: 1, name: mat, size: { w: 32, h: 32 }, ops: [{ op: "rect", mat, x: 0, y: 0, w: 32, h: 32, shade: { kind: "flat", step, noise: { kind: "fbm", scale: 6, amp: 2 } } }] });
+const TOP = ground("grass", 4, "grass"), BASE = ground("dirt", 2, "dirt");
+const BLOB_LIST = [0, 1, 4, 5, 7, 16, 17, 20, 21, 23, 28, 29, 31, 64, 65, 68, 69, 71, 80, 81, 84, 85, 87, 92, 93, 95, 112, 113, 116, 117, 119, 124, 125, 127, 193, 197, 199, 209, 213, 215, 221, 223, 241, 245, 247, 253, 255];
+const LOOKS: readonly Record<string, unknown>[] = [{}, { trim: "bark", overhang: 2, bevel: 1 }, { trim: "bark", overhang: 4, bevel: 2, ditherWidth: 4 }, { ditherWidth: 0, bevel: 2 }];
+const atlasOf = (masks: 16 | 47, tile: 16 | 32, extra: Record<string, unknown> = {}): AutotileAtlas => {
+  const r = bakeAutotile({ masks, tile, top: TOP, base: BASE, seed: 5, ...extra });
+  assert.ok(r.ok, JSON.stringify(r));
+  return r.atlas;
+};
+const px = (t: { w: number; rgba: Uint8Array }, x: number, y: number): string => hex(t.rgba.slice((y * t.w + x) * 4, (y * t.w + x) * 4 + 4));
+const bit = (m: number, b: number): number => (m >> b) & 1;
+const east16 = (l: number, r: number): boolean => bit(l, 1) === 1 && bit(r, 3) === 1 && bit(l, 0) === bit(r, 0) && bit(l, 2) === bit(r, 2);
+const south16 = (u: number, d: number): boolean => bit(u, 2) === 1 && bit(d, 0) === 1 && bit(u, 1) === bit(d, 1) && bit(u, 3) === bit(d, 3);
+const east47 = (l: number, r: number): boolean => bit(l, 2) === 1 && bit(r, 6) === 1 && bit(l, 1) === bit(r, 7) && bit(l, 3) === bit(r, 5);
+const south47 = (u: number, d: number): boolean => bit(u, 4) === 1 && bit(d, 0) === 1 && bit(u, 5) === bit(d, 7) && bit(u, 3) === bit(d, 1);
+
+test("A2-1h 16-mask has 16 distinct tiles and 47-mask has the 47 canonical blob masks in DSK order", () => {
+  assert.deepEqual([...BLOB47_MASKS], BLOB_LIST);
+  assert.equal(canonicalBlobMask(2), 0);
+  for (const tile of [32, 16] as const) {
+    const a16 = atlasOf(16, tile), a47 = atlasOf(47, tile);
+    assert.deepEqual([a16.cols, a16.rows, a16.w, a16.h, a47.cols, a47.rows, a47.w, a47.h], [4, 4, 4 * tile, 4 * tile, 8, 6, 8 * tile, 6 * tile]);
+    assert.equal(new Set(Array.from({ length: 16 }, (_, i) => hex(autotileTile(a16, i).rgba))).size, 16);
+    assert.equal(new Set(a47.tiles.map((_, i) => hex(autotileTile(a47, i).rgba))).size, 47);
+    assert.deepEqual([...a16.table], Array.from({ length: 16 }, (_, i) => i));
+    assert.deepEqual([...a47.table], Array.from({ length: 256 }, (_, m) => BLOB_LIST.indexOf(canonicalBlobMask(m))));
+  }
+});
+
+test("A2-1h mask 0 is an island, masks 15 and 255 are top everywhere, and a corridor border is base at its ends and top in the middle", () => {
+  for (const tile of [32, 16] as const) {
+    const a16 = atlasOf(16, tile), a47 = atlasOf(47, tile);
+    const full = autotileTile(a16, 15), island = autotileTile(a16, 0), blob = autotileTile(a47, a47.tiles.indexOf(255)), blobIsland = autotileTile(a47, 0);
+    const mid = tile >> 1;
+    assert.equal(px(island, mid, mid), px(full, mid, mid));
+    assert.notEqual(px(island, 0, mid), px(full, 0, mid));
+    assert.notEqual(px(island, mid, 0), px(full, mid, 0));
+    assert.equal(px(blobIsland, mid, mid), px(blob, mid, mid));
+    assert.notEqual(px(blobIsland, 0, mid), px(blob, 0, mid));
+    const topBake = bakeRecipe(TOP, undefined, 5, tile);
+    assert.ok(topBake.ok);
+    const baked = topBake.baked;
+    for (const fullTile of [full, blob]) {
+      for (let i = 0; i < tile * tile; i++) {
+        const x = i % tile, y = Math.floor(i / tile);
+        assert.equal(px(fullTile, x, y), px(baked, (x % (tile - 1)) % baked.w, (y % (tile - 1)) % baked.h));
+      }
+    }
+    const plain = autotileTile(atlasOf(16, tile, { bevel: 0, ditherWidth: 0 }), 0), rounded = autotileTile(atlasOf(16, tile, { bevel: 2, ditherWidth: 0 }), 0);
+    const topCount = (img: { w: number; rgba: Uint8Array }): number => Array.from({ length: tile * tile }, (_, i) => i).filter((i) => px(img, i % tile, Math.floor(i / tile)) === px(full, i % tile, Math.floor(i / tile))).length;
+    const centre = ((AUTOTILE_SKIRT_PX + 2) * tile) / AUTOTILE_REF_TILE;
+    assert.equal(px(rounded, centre, centre), px(full, centre, centre));
+    const removed = topCount(plain) - topCount(rounded);
+    assert.ok(removed > 0 && removed <= 8, "bevel removed " + removed + " top pixels");
+    const corridor = autotileTile(a16, 2 | 8);
+    assert.notEqual(px(corridor, tile - 1, 0), px(full, tile - 1, 0));
+    assert.notEqual(px(corridor, tile - 1, tile - 1), px(full, tile - 1, tile - 1));
+    assert.equal(px(corridor, tile - 1, mid), px(full, tile - 1, mid));
+    assert.equal(px(corridor, 0, mid), px(full, 0, mid));
+  }
+});
+
+const seams = { 16: [["E", east16], ["S", south16]], 47: [["E", east47], ["S", south47]] } as const;
+const tilesByMask = (a: AutotileAtlas): ReturnType<typeof autotileTile>[] => {
+  const cut = a.tiles.map((_, i) => autotileTile(a, i));
+  return a.table.map((i) => at(cut, i));
+};
+const REPRO = [".1.", ".11", ".11"];
+const BIG = Array.from({ length: 8 }, (_, y) => Array.from({ length: 8 }, (_, x) => hash2(x, y, 5) < 0.75 ? "1" : ".").join(""));
+const DIRS = { 16: [[0, -1], [1, 0], [0, 1], [-1, 0]], 47: [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]] } as const;
+const gridMasks = (grid: readonly string[], masks: 16 | 47): number[][] => grid.map((row, y) => Array.from(row, (cell, x) => {
+  const raw = DIRS[masks].reduce((m, [dx, dy], i) => grid[y + dy]?.[x + dx] === "1" ? m | (1 << i) : m, 0);
+  return cell !== "1" ? -1 : masks === 16 ? raw : canonicalBlobMask(raw);
+}));
+function checkGrids(cut: ReturnType<typeof autotileTile>[], masks: 16 | 47): number[] {
+  const counts: number[] = [];
+  for (const grid of [REPRO, BIG]) {
+    const cells = gridMasks(grid, masks), w = at(grid, 0).length;
+    let pairs = 0, matching = 0;
+    cells.flat().forEach((l, i) => {
+      const x = i % w, y = Math.floor(i / w);
+      for (const [side, match] of seams[masks]) {
+        const r = side === "E" ? cells[y]?.[x + 1] : cells[y + 1]?.[x];
+        if (l >= 0 && r !== undefined && r >= 0) {
+          pairs++;
+          const same = match(l, r);
+          assert.ok(masks === 16 || same, "47-mask grid pair is outside R1");
+          matching += Number(same);
+          if (same) {
+            assert.equal(autotileBorderSeam(at(cut, l), at(cut, r), side).delta, 0);
+          }
+        }
+      }
+    });
+    counts.push(pairs, matching);
+  }
+  return counts;
+}
+
+test("A2-1h matching neighbours and real terrain grids share identical border pixels for textured recipes", () => {
+  for (const tile of [32, 16] as const) {
+    for (const look of LOOKS) {
+      for (const masks of [16, 47] as const) {
+        const a = atlasOf(masks, tile, look), cut = tilesByMask(a);
+        let pairs = 0;
+        for (const l of a.tiles) {
+          for (const r of a.tiles) {
+            for (const [side, match] of seams[masks]) {
+              if (match(l, r)) {
+                pairs++;
+                assert.equal(autotileBorderSeam(at(cut, l), at(cut, r), side).delta, 0);
+              }
+            }
+          }
+        }
+        assert.equal(pairs, masks === 16 ? 32 : 644);
+        assert.deepEqual(checkGrids(cut, masks), masks === 16 ? [5, 3, 70, 26] : [5, 5, 70, 70]);
+        if (masks === 16) {
+          assert.deepEqual(at(gridMasks(REPRO, 16), 1), [-1, 7, 12]);
+          assert.ok(autotileBorderSeam(at(cut, 7), at(cut, 12), "E").delta > 0);
+        }
+      }
+    }
+  }
+});
+
+test("A2-1h atlases are deterministic, read a filed art-autotile doc, refuse bad input, and keep the v1 golden", () => {
+  for (const masks of [16, 47] as const) {
+    assert.equal(hex(atlasOf(masks, 32).rgba), hex(atlasOf(masks, 32).rgba));
+    assert.notEqual(hex(atlasOf(masks, 32, { seed: 5 }).rgba), hex(atlasOf(masks, 32, { seed: 9 }).rgba));
+  }
+  const doc = { kind: "art-autotile", formatVersion: 1, id: "grass-dirt", name: "Grass Dirt", masks: 47, tile: 32, atlas: { cols: 8, rows: 6 }, top: "grass@1", base: "dirt@1", bevel: 0, overhang: 0, seed: 5 };
+  const snap = JSON.stringify(doc), fromDoc = bakeAutotileDoc(doc, { top: TOP, base: BASE });
+  assert.equal(fromDoc.ok && hex(fromDoc.atlas.rgba), hex(atlasOf(47, 32).rgba));
+  assert.equal(JSON.stringify(doc), snap);
+  const refused = [
+    ...[{ masks: 8 }, { top: "grass@2" }, { atlas: { cols: 8, rows: 6, pad: 0 } }, { ditherWidth: 5 }].map((bad) => bakeAutotileDoc({ ...doc, ...bad }, { top: TOP, base: BASE })),
+    ...[{ top: { kind: "nope" } }, { tile: 24 }, { seed: -1 }, { trim: "nope" }].map((bad) => bakeAutotile({ masks: 16, top: TOP, base: BASE, ...bad } as Parameters<typeof bakeAutotile>[0])),
+    bakeAutotile(null as unknown as Parameters<typeof bakeAutotile>[0]),
+  ];
+  assert.deepEqual(refused.map((r) => r.ok), Array.from({ length: 9 }, () => false));
+  const moss = bakeRecipe(MOSS, undefined, 0, 32);
+  assert.equal(moss.ok && sha(moss.baked.rgba), MOSS_SHA);
+});
```
