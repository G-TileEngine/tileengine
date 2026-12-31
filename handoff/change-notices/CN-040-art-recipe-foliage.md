# CN-040 v2: `art-recipe` v2 foliage: `tile.wrap`, the `clump` op and the `leafBunches` texture (format only)

Filed by: Data & Save Format Keeper, 2026-12-31 London. Asked by Engine Architect (Phase 1c.5 foliage group `FO-1`–`FO-3`; base `main` `ef605cce`, project-format r49).
Source rulings: Engine Architect `FOL-R2` (ops wrap across tile edges), `FOL-R3` (seeded `clump` op), `FOL-R4` (new cluster leaf texture; `leafCluster` unchanged), `DEC-R2` (recipe sway), and the UX foliage study (grass tile, moss crate, tree canopy).
Number: **CN-040**. `CN-036` stays reserved for the `TE-*` offline share-code envelope; `CN-039` is the per-op `outline` / `selout` and `finish.holes` change.
Kind: format only, additive, optional, inside `art-recipe` `formatVersion: 2`. **No `core-types.ts` change** (`src/types/core-types.ts` stays byte-pinned at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`). No version bump, no migration: `tile-project` stays **v6**, `map` **v5**, and `art-recipe` stays `formatVersion: 2`. Old projects, all v1 recipes and all existing v2 recipes load unchanged and bake byte-identical pixels.

Doc: project-format **r50** (§6.4 `objects[].motion`, §6.10.1), staged with this CN.

Revision: **v2**, 2026-12-31 London. Applies Engine Architect rulings CN040-R1 (mirrored `clump` tones recomputed with top-left light), CN040-R2 (wrapped-position foot-axis mirror accepted), CN040-R3 (named recipe-sway default) and CN040-R4 (`leafBunches` tuned to read as bunches). v1 is unchanged.

## 1. Why a CN, and why no version bump

- **A CN is needed.** The change adds stored keys and one stored op kind to `art-recipe` v2 documents: `tile.wrap`, the `clump` op, and the `shade.texture` value `leafBunches`. It also fixes the meaning of the existing `objects[].motion` on recipe objects (§6).
- **No version bump.** Every new key is optional, and an absent key or unused op means exactly today's behaviour. No existing key changes meaning, type or default. `tile.seamless` keeps its meaning: torus noise in `bakeRecipeSeamlessTile`, and wrap of the `vary.shift` sample origin only.
- **Older v2 readers reject files that use the new keys.** A reader built before this CN reports `recipeInvalid`: `bad tile` for `tile.wrap`, `op[i] unknown op "clump"` for a `clump`, and `op[i] bad texture` for `leafBunches`. This is acceptable before release, as for CN-039: the rejection is the existing H4 "art can't be produced" outcome, never a silent misread.
- v1 files: `clump` in a `formatVersion: 1` file is `op[i] unknown op "clump"` (`validateArtRecipe`) or `op[i] unknown op` (`readRecipeDoc`), as for any unknown op today. `tile` in a v1 file stays `unknown key`.

## 2. Keys, defaults

| Key | Where | Type | Absent / default | Meaning |
|---|---|---|---|---|
| `tile.wrap?` | doc-level, inside `tile` | `"ops"` | absent = no wrap | `"ops"`: op pixels and carve masks that fall outside the canvas wrap modulo `w` / `h` (§3). |
| `clump` | op kind | see §4 | — | seeded leaf bundle, 3 tones, lit top-left, stepped edge. |
| `shade.texture: "leafBunches"` | any `shade` that accepts `texture` | texture name | — | cluster leaf shading (§5). |

- **Placement of `wrap`.** `tile` already holds the tile flags `seamless` and `variants`, so the wrap flag lives there. No new top-level key, and no reuse of `seamless`, whose meaning stays as it is.
- `tile.wrap` is independent of `tile.seamless`. `"tile": {"wrap": "ops"}` alone is valid. With both, `bakeRecipe` wraps the ops, and `bakeRecipeSeamlessTile` still returns today's torus-noise tile image; its `baked` field is the wrapped `bakeRecipe` result.
- Explicit absence and the value `"ops"` are the only valid states. There is no `"none"` value; omit the key.

## 3. `tile.wrap: "ops"` (FOL-R2)

### 3.1 What wraps

- **Painted pixels.** Every pixel an op paints at integer position `(x, y)`, inside or outside the canvas, is written at `(x mod w, y mod h)`. This covers `put`, `rect`, `ellipse`, `stamp`, `place`, `shape` and `clump`, and the pixels of the `base` op (always inside the canvas).
- **Carve.** A `carve` tests its mask at the unwrapped position and clears the wrapped pixel, so a notch that crosses an edge continues on the opposite edge. `target` still checks the layer of the pixel that is cleared.
- **Off-canvas today** means dropped. With wrap, nothing an op paints is dropped for being outside, unless the op's own extent is outside and wraps onto a pixel; writes still count toward the 262,144 write cap.
- The op is evaluated in unwrapped coordinates, so shade, noise and SDF lighting use the unwrapped position. Only the destination wraps.

### 3.2 Interactions

- **`mirrorX`.** The copy of each pixel the op owns is placed at `x' = 2A − x`, computed from that pixel's wrapped position `x`, and `x'` is then wrapped modulo `w`. A copy that lands on its source is skipped, as today. Mirror shading is recomputed at the wrapped destination. A pixel that wrapped onto the opposite edge is mirrored from that wrapped position, so a foot-axis mirror can differ from the same op without wrap when the op crosses an edge. CN040-R2: with wrap on, the wrapped-position rule applies to foot-axis mirrors, and the 1 px difference from the unwrapped mirror is accepted because it is deterministic. That 1 px was measured before CN040-R1. After CN040-R1 recomputes the mirrored tones, the same prototype probe (16×12, `clump` at `x = 2`, `rx = 3`) differs by 2 pixels between wrap off and wrap on, for both the canvas-axis mirror and the foot-axis mirror (`mirrorX: true`), at `(0, 3)` and `(0, 4)` for the canvas axis and `(1, 3)` and `(1, 4)` for the foot axis. The difference stays deterministic.
- **Anchors and `writtenBox`.** The recorded box of an op is the box of the pixels it wrote or cleared, after wrapping. An op that crosses an edge therefore records a box that can span the full width or height, and later `at` or `mirrorX` references use that box. Prototype: a `clump` centred on `x = 0` of a 16-wide canvas, with wrap, recorded a box spanning `x = 0..15`, so a `put` at `topCenter` landed at `x = 7`; without wrap the same `put` landed at `x = 1`.
- **Sockets** stay fixed points inside the canvas. An op placed by `at` from a socket wraps like any other op.
- **Finish passes.** With wrap, neighbour lookups wrap modulo `w` / `h`: the outer outline ring, sel-out, contact AO, the top/left rim of auto-shaded pixels, and the enclosed-hole flood of `finish.holes`. Pattern sampling (`shade.noise`, `shade.texture`, `shade.dither`, `finish.dither`) wraps modulo `w` / `h`, the same way `tile.seamless` wraps it today. `vary.shift` is added before that wrap.
- **`foot`, `shadow`, sockets** are not moved by wrap.
- **Seamless tiles.** `bakeRecipeSeamlessTile` with `tile.seamless: true` keeps producing the torus-noise image from the recipe size, seed, variant and first material. Wrap changes only its `baked` field. Prototype: the seamless tile image of a wrapped recipe equals the seamless tile image of the same recipe without `wrap`.
- A transparent tile edge is not required: a ground tile is usually filled, and wrap lets tufts cross the edge without being cut.

## 4. The `clump` op (FOL-R3)

| Key | Type | Absent / default | Rule |
|---|---|---|---|
| `op` | `"clump"` | required | |
| `x`, `y` | number | required unless `at` is present (then `0`) | centre of the bundle, in pixel-edge coordinates, like `ellipse` `cx`, `cy`. Pixel `(X, Y)` is tested at its centre `(X + 0.5, Y + 0.5)`. |
| `rx`, `ry` | number | required | `0 < rx ≤ 256`, `0 < ry ≤ 256`. |
| `seed` | integer | `0` | `0..4294967295`. |
| `mat` | ramp or `$slot` | required | the bundle's material. |
| `outline?`, `selout?` | boolean | `true` | the CN-039 per-op keys, as on `shape`. `clump` joins the CN-039 painting-op list. Until A2-1m implements CN-039, these keys are `op[i] unknown key` on every op, `clump` included (prototype). |
| `id?`, `at?`, `dx?`, `dy?`, `mirrorX?`, `when?`, `layer?`, `role?`, `part?` | as other ops | — | same rules as `ellipse`. |

- `clump` has no `shade`, `tone`, `light`, `flip` or `shift`. Those keys → `op[i] unknown key`.
- Bad `x`, `y`, `rx`, `ry` or `seed` → `op[i] bad clump`. Missing or bad `mat` → `op[i] bad material` or `unknown ramp "…"`, as for other ops.

### 4.1 Seed

`clumpSeed = (placementSeed + seed) mod 2^32`, where `placementSeed` is the bake seed (`objects[].recipe.seed`, default `0`). Roll 4 changes a candidate through `vary.params` and `vary.shift`; `vary.shift` does not move a `clump`, because a clump samples no pattern. Different placement seeds give different bundles. The op index is not mixed in, so two clumps with the same `seed` and centre draw the same bundle.

### 4.2 Algorithm (deterministic)

Named constants (Law 12): `lobes = 3`, `lobeReach = 0.3`, `edgeCells = 8`, `edgeJitter = 0.14`, `litAt = 0.12`, `shadeAt = -0.3`, tone positions `0.25`, `0.5`, `0.75`, salts `11`, `23`, `37`. `hash2` is the shipped `src/art/blocks.ts` hash.

1. `u = (X + 0.5 − x) / rx`, `v = (Y + 0.5 − y) / ry`.
2. Base distance `d = sqrt(u² + v²)`.
3. Phase `φ = hash2(0, 0, clumpSeed + 37) · 2π`. For lobe `k = 0, 1, 2`: angle `φ + k · 2π / 3`, reach `0.3 · (0.6 + 0.4 · hash2(k, 1, clumpSeed + 11))`, lobe radius `0.62 + 0.1 · hash2(k, 2, clumpSeed + 11)`. Lobe distance = distance from `(u, v)` to the lobe centre, divided by the lobe radius. `d` = the minimum of the base distance and the three lobe distances.
4. Edge cell = `floor((atan2(v, u) + π) / 2π · 8) mod 8`. Limit = `1 + (hash2(cell, 3, clumpSeed + 23) − 0.5) · 2 · 0.14`. The pixel is painted when `d ≤ limit`. This gives the stepped, broken edge.
5. Light `L = −(u + v) / √2` (top-left is positive). Tone = light when `L ≥ 0.12`, shadow when `L ≤ −0.3`, otherwise mid.
6. Steps: `round((n − 1) · t)` for `t` = `0.25`, `0.5`, `0.75`, where `n` is the ramp length. The pixel is a locked step, owner = this op, layer = this op's layer.
7. The tested box is `x ± (rx + 1)`, `y ± (ry + 1)`, clipped to the canvas unless `tile.wrap` is `"ops"`, in which case destinations wrap.

8. **`mirrorX` (CN040-R1).** A sprite has one light, from the top-left. The copy keeps the mirrored geometry: each owned pixel moves to `x' = 2A − x`, wrapped modulo `w` when `tile.wrap` is `"ops"` (§3.2). Its tone is recomputed with top-left lighting, so the copy is never lit as a mirror image.
   - Recover the source pixel's unwrapped position `(ux, uy)`. Without wrap, `(ux, uy)` is the stored position. With wrap, `(ux, uy)` is the last position in raster order (increasing `y`, then increasing `x`) inside the tested box of step 7 whose wrapped position is the stored position. If no such position is in the box, the stored position is used.
   - `u = (ux + 0.5 − x) / rx`, `v = (uy + 0.5 − y) / ry`, the source local coordinates.
   - Mirrored local coordinates: `u' = −u`, `v' = v`.
   - Light `L = −(u' + v') / √2`. Tone = light when `L ≥ 0.12`, shadow when `L ≤ −0.3`, otherwise mid, the same thresholds as step 5.
   - The copy's step is `round((n − 1) · t)` for that tone, as in step 6, and `sh` is `0`.
   - Prototype, 16×12, `clump` at `x = 2`, `rx = 3`, no wrap, canvas-axis mirror: the source row `112230` is copied as `011122`, light on the copy's left, not the reversed `032211` of a copied tone.

Hidden layers and false `when` skip the op. A `clump` records its written box for anchors, like other ops.

## 5. `shade.texture: "leafBunches"` (FOL-R4)

- New `TextureKind` value `leafBunches`, allowed wherever `shade.texture` is allowed. `leafCluster` is unchanged, including the BG-1a hardened `pine-tree` and the `a1-1e` and `a2-1c` pins.
- Unknown texture names stay `op[i] bad texture`.
- Algorithm, step offset in `{-1, 0, +1}`, seed = bake seed + op index · 101 (the shipped texture seed). Tuned under CN040-R4. Named constants (Law 12): cell size `7`, centre offset `1.5`, centre jitter `4`, bunch radius `2.8`, tone salt `7`, centre salts `8` and `9`, light cut `−1.4`, shadow cut `1.4`, tone split `0.5`.
  1. Cell size 7. For the pixel's cell `(floor(X / 7), floor(Y / 7))` and its 8 neighbours, every cell `(gx, gy)` holds one bunch.
  2. Bunch centre = `(gx · 7 + 1.5 + 4 · hash2(gx, gy, seed + 8), gy · 7 + 1.5 + 4 · hash2(gx, gy, seed + 9))`.
  3. Pick the nearest bunch centre, by Euclidean distance from the pixel centre `(X + 0.5, Y + 0.5)`. If that distance is > 2.8, offset `0`.
  4. The bunch is a light bunch when `hash2(gx, gy, seed + 7) < 0.5`, otherwise a shadow bunch, using the nearest centre's cell.
  5. `lit = −((X + 0.5 − cx) + (Y + 0.5 − cy))`, where `(cx, cy)` is the nearest centre.
  6. Light bunch: offset `0` when `lit < −1.4`, otherwise `+1`. Shadow bunch: offset `0` when `lit > 1.4`, otherwise `−1`. The result is added to the pixel's step and clamped to the ramp, as for other textures.
- Cluster check (CN040-R4), on the demo's 32×32 canvas and `leaf` ramp, using the demo's ground and `canopy_base` ellipse (the op that carries the texture), with the `clump` ops left out so they do not cover the texture, and no `finish`. Same tone = same RGBA. Connectivity = 4-neighbour. Measured over the pixels inside the canopy ellipse.
  - `leafCluster`: 75 clusters, 200 pixels, mean size **2.667**.
  - `leafBunches` before tuning: mean size **2.817** (1.06× `leafCluster`).
  - `leafBunches` after tuning: 29 clusters, 200 pixels, mean size **6.897** (**2.59×** `leafCluster`), at least 2×.
  - 8-neighbour, same pixels: `leafCluster` 5.128, before 6.667, after 13.333 (2.60×).
  - The full demo, clumps included, does not reach 2×, because the canopy clumps cover most of the textured ellipse: 4-neighbour canopy mean `leafCluster` 5.405, `leafBunches` after 5.882 (1.09×).
- With `tile.wrap: "ops"` or `tile.seamless: true`, the texture is evaluated on wrapped coordinates, as other textures are on seamless tiles.

## 6. Recipe objects and `objects[].motion` (DEC-R2 check)

Checked on `ef605cce`:

- **Stored form is already valid.** `MapObject` lists `motion?: Motion | null` for every placed object (§16), and §6.4 describes `objects[].motion?` as a per-placement switch. The map reader `readMap` (`src/project/read/map.ts` lines 19–27) checks only `id`, `at`, `blocks` and `footprint`, and the recipe-object checks (`src/project/read/project-recipes.ts` lines 82–132) check the `assetId` / `recipe` pair, `ref` and `seed`. Neither rejects `motion` on a recipe object.
- **The runtime drops it.** `tools/play-stage/recipe-objects.ts` lines 36–39 build the recipe `SceneAsset` without `motion`, and line 39 builds the `SceneObject` without `motion`. The asset-object path drops it too (`tools/play-stage/recipe-objects.ts` line 26 and `tools/play-stage/objects.ts` line 18). The scene can play it when present (`src/runtime/scene/world-scene.ts` line 75, `pickMotion(asset.motion, undefined, o.motion)`).
- **No recipe sway defaults are specified.** `sway.trunkFrom` is required (`src/runtime/render/motion.ts` line 36); `edge` defaults to `2` and `ms` to `400` (§6.2). Nothing names a `trunkFrom` for recipe objects, and a recipe object has no asset motion to inherit.

Because the runtime drops it and the defaults are unspecified, this CN adds the following. **No new stored key.**

- A recipe object (`recipe: {ref, …}`) may carry `objects[].motion`, with the same `Motion` shape, checks and warnings as an asset placement: `motionInvalid`, `motionTooLarge` (64-frame product), stored value never rewritten (Law 10).
- **Absent `motion`:** the recipe object has no motion. There is nothing to inherit. Absent stays as today.
- **`null`:** no motion.
- **Named defaults for a recipe object whose `motion.sway` is present (Law 12):**
  - `trunkFrom` absent → `RECIPE_SWAY_DEFAULTS.trunkFrom`, which is `"foot[1]"`: `foot[1]` of the baked recipe (the recipe `foot`, or `[floor(w/2), h − 1]` when `foot` is absent). Rows above that row can sway; the foot row and below stay still.
  - `edge` absent → `RECIPE_SWAY_DEFAULTS.edge` (`2`); `ms` absent → `RECIPE_SWAY_DEFAULTS.ms` (`400`), the existing §6.2 defaults.
  - CN040-R3 confirms this default: rows above the foot sway and the foot row stays put. The named constant is `RECIPE_SWAY_DEFAULTS = { trunkFrom: "foot[1]", edge: 2, ms: 400 }` in `src/runtime/render/motion.ts` (prototype).
- On an asset placement, `sway.trunkFrom` stays required; an absent `trunkFrom` there stays `motionInvalid`.
- Caps (Law 13): the existing 64-frame product cap and the 32 MB motion cache (`BAKE_BUDGET`). No new cap.
- Export keeps `objects[].motion` when it rewrites a recipe object to its frozen `assetId` (`tools/export/bake-recipes.ts` copies the item), and FO-4 bakes the sway poses. This CN does not change export bytes of objects without `motion`.

## 7. Validation (shared grammar `src/types/art-recipe-v2-grammar.ts`, both readers)

| Input | Result |
|---|---|
| `tile.wrap` present and not `"ops"` (`"none"`, `true`, `"Ops"`, `null`) | `recipeInvalid`, reason `bad tile wrap` |
| `tile` not an object, or an unknown `tile` key | `recipeInvalid`, reason `bad tile` (unchanged) |
| `tile.wrap` bad and another `tile` field bad | `bad tile` (the existing `tile` checks run first) |
| `clump` with bad `x`, `y`, `rx`, `ry` or `seed`, or `rx`/`ry` outside `(0, 256]` | `recipeInvalid`, reason `op[i] bad clump` |
| `shade`, `tone`, `light` or another unknown key on `clump` | `recipeInvalid`, reason `op[i] unknown key` |
| `clump` with missing `mat` | `recipeInvalid`, reason `op[i] bad material` |
| `shade.texture` not a known name | `recipeInvalid`, reason `op[i] bad texture` (unchanged; `leafBunches` is known) |
| `clump` in a v1 file | `recipeInvalid`, `op[i] unknown op "clump"` / `op[i] unknown op` |

Severity unchanged: **H4** in a selected stage's closure, **Warning** when unused. Still exactly six hard errors H1–H6. Prototype: every row above gave the listed reason from both readers.

## 8. Out of scope

- `FOL-R1` tile lint kind: a `lintRecipe` call option, not stored. No format change.
- `FOL-R5` foliage macros (`scatterAlong`, `edgeBreak`, ground scatter) and `FOL-R6` (holes): guide text only.
- Tall-grass terrain id (`TALL-R1`) and recipe-to-tileset conversion (`FO-7a`): checked separately; neither needs a format change (user-defined `terrain.tile_types` item; ordinary tileset asset with `tileProps[].logic` and `tileProps[].motion`).

## 9. Evidence (throwaway prototype on `ef605cce`, never committed)

- Keys absent: **128/128** recorded bakes byte-identical to `ef605cce`: v1 `moss-crate@1` at tile 32 (`5c8bbaec…`) and tile 48, the 10 A2-1c lifted-v2 bakes (tile 32 and 48), `stone-lantern@1`, all 24 BG-1a fixtures, `CRATE_32` (`99ef690d…`) and `CRATE_48` (`97047142…`), 24 a2-1g seamless / non-seamless tile bakes (4 seeds × 3 cells), and all 65 `tests/fixtures/recipe-parity/cases.json` results (validation outcome and bake).
- Full `npm test` on the prototype: **1769/1769 pass**, 0 fail. `tsc --noEmit` passes. One prototype failure was fixed first: a local named `phase` in the clump raster was reported by `check:state` as a direct phase write, and was renamed. It did not change any pixel.
- `leafCluster` offsets are byte-identical to `ef605cce` (sha256 `beddd603…` over seeds 0, 1, 7, 101 and coordinates −4..63). The 128 goldens are byte-identical to `ef605cce` after v2.
- Wrap, 16×16 probe: a `clump` centred on the left edge (`x = 0`) and a `clump` near the right edge (`x = 15`) appear on both sides; a `stamp` at `x = 13` whose rows are 3 wide reaches the right edge; a `carve` rect at `x = −1`, `w = 2` opens the notch on both `x = 0` and `x = 15` (without wrap it opens only `x = 0`).
- Demo `foliage-demo-cn040@1` (32×32) uses `tile.wrap: "ops"`, nine `clump` ops and `shade.texture: "leafBunches"`. It validates in both readers and bakes with 14 colours. As `prop` it lints 76 with `edgeClip` and `fillRatio` warnings, which is expected for a tile-filling ground (the `tile` lint kind is FOL-R1, not stored).

## 10. Laws and pins

- **Law 10:** readers never rewrite a stored recipe or map object. A bad value is rejected with the reasons in §7, never dropped or coerced.
- **Law 12:** defaults are named: `tile.wrap` absent = no wrap; `clump.seed` absent `0`; per-op `outline` / `selout` absent `true`; recipe-object sway `trunkFrom` absent = baked `foot[1]`, `edge` `2`, `ms` `400`.
- **Law 13:** `rx`, `ry` ≤ 256; clump and wrap work stays inside the existing write cap; motion keeps the 64-frame and 32 MB caps.
- **Law 17:** invalid new keys are hard errors under the existing H4, and block Test and export when used. No new hard error.
- `src/types/core-types.ts` stays frozen at `897d51db`; `tools/art-bake/body.ts` stays `4977e22c`.
- Parity: `FO-1`–`FO-3` add cases for the §7 rows to `tests/fixtures/recipe-parity/cases.json`; existing cases stay unchanged.

## 11. Engine Architect rulings applied in v2

- **CN040-R1:** mirrored `clump` tones are recomputed with top-left lighting (§4.2 step 8), and the prototype does this.
- **CN040-R2:** wrapped-position rule applies to foot-axis mirrors; the deterministic difference is accepted (§3.2). After R1 the probe difference is 2 pixels, not 1.
- **CN040-R3:** recipe sway `trunkFrom` defaults to the baked `foot[1]`, named `RECIPE_SWAY_DEFAULTS` (§6).
- **CN040-R4:** `leafBunches` tuned; canopy-ellipse 4-neighbour mean cluster size 6.897, 2.59× `leafCluster` (§5).
