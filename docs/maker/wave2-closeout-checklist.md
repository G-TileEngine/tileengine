# Phase 1c.2 Wave 2 closeout checklist

Audited against `origin/main` `34ef47dbbe755dde94ea0370ec8e87aeee3f52e4` (after PR #235, A2-1i) plus the A2-1j trial tree `37958e326a7918dd348deba36af9e4c1287bfb11`. Spec: `art-recipe-v2-bake-sketchbook-arch.md`. The audit read the implementing code and tests and ran extra bakes for SDF sizes, the write budget and all four body bases. **Shipped** means merged and implemented. **This slice** means A2-1j, not yet merged. **Parked** gives the reason.

## Slice delivery (section 7)

| Slice | What it owns | Verified in code | Status |
| --- | --- | --- | --- |
| DSK-v2 | `art-recipe` v2 grammar and dual readers | `src/types/art-recipe-v2-grammar.ts`, project readers, `tests/recipe-parity.test.ts` | Shipped (PR #225, #226) |
| A2-1a | SDF primitives, `shape` raster and attribution | `src/art/sdf.ts`, `src/art/recipe-v2-ops.ts`, `tests/art/a2-1a-sdf.test.ts` | Shipped (PR #227) |
| A2-1b | `smin`, subtract, intersect, union, standalone `carve` | `src/art/sdf.ts`, `src/art/recipe-v2-ops.ts`, `tests/art/a2-1b-bool-carve.test.ts` | Shipped (PR #228) |
| A2-1c | v2 finish: sel-out, AO, Bayer, textures | `src/art/recipe-finish.ts`, `tests/art/a2-1c-finish.test.ts` | Shipped (PR #229) |
| A2-1d | `bodyBase`, sockets, `{ at }` and `{ of, anchor }` | `src/art/sockets.ts`, `tests/art/a2-1d-sockets.test.ts` | Shipped (PR #230) |
| A2-1e | per-op `mirrorX`, `shadow: "auto"` | `src/art/sockets.ts`, `src/art/recipe-bake.ts`, `tests/art/a2-1e-mirror-shadow.test.ts` | Shipped (PR #231) |
| A2-1f | pre-outline normal map | `src/art/normal-map.ts`, `tests/art/a2-1f-normal-map.test.ts` | Shipped (PR #232) |
| A2-1g | seamless tiles, 4D torus noise, `tileSeam` | `src/art/tile-seamless.ts`, `tests/art/a2-1g-seamless-tiles.test.ts` | Shipped (PR #233) |
| A2-1h | 16-mask and 47-mask autotile baker | `src/art/autotile.ts`, `tests/art/a2-1h-autotile.test.ts` | Shipped (PR #234) |
| A2-1i | `cleanEdgeUpscale`, `portraitPixels` | `src/art/clean-edge.ts`, `tests/art/a2-1i-clean-edge.test.ts` | Shipped (PR #235) |
| A2-1j | `cleanEdgeRotate`, `c<n>` in `fx-look.ts` | trial: `src/art/clean-edge.ts`, `src/runtime/render/fx-look.ts`, `tests/art/a2-1j-clean-edge-rotate.test.ts` | This slice |

## 5.1 2D SDF primitives and smooth booleans

| Line | Spec item | Code evidence | Status |
| --- | --- | --- | --- |
| 244 | Module pair | `src/art/sdf.ts` is pure math; `src/art/recipe-v2-ops.ts` writes `mat`, `step`, `sh`, `nolin`, `owner` and the optional sink. `bakeRecipe` calls `applyV2Op`. | Shipped (A2-1a, A2-1b) |
| 246–250 | `capsule`, `poly`, `arc`, `roofGable` | `sdfCapsule` tapers between two radii; `sdfPoly` uses even-odd and nearest-edge distance; `sdfArc` is a capped arc band; `roofGable` builds a triangle with left and right overhang. `rasterShape` evaluates at `x + 0.5, y + 0.5`. | Shipped (A2-1a) |
| 251 | `circle`, `box`, `roundBox`, `triangle` | `leaf` in `sdf.ts` computes all four; negative inside. All eight primitives are accepted by `NODE_KEYS` in the shared grammar. | Shipped (A2-1a) |
| 253 | `smin` | `sdfSmin` uses the specified polynomial formula and named `SMIN_DEFAULT_K`. | Shipped (A2-1b) |
| 254–256 | `subtract`, `intersect`, `union` | `sdfEval`: `max(a, -b)`, `max(a, b)`, `min(a, b)`. Separate overlapping ops paint over earlier ops in order. | Shipped (A2-1b) |
| 257 | Separate `carve` op | `rasterCarve` clears `mat` and resets attribution through `sink.cleared`, leaving the SDF tree alone. | Shipped (A2-1b) |
| 258 | Group `shape` op | One `tree`, one `mat`, one shading choice. The shared grammar refuses more than 16 nodes or depth over 4 with `recipeOverBudget`. Written pixels carry the op index. | Shipped (A2-1a, A2-1b) |
| 259 | Shading from SDF distance | Default `litStep` derives sphere-like lighting from the SDF gradient with the top-left light; mirrored copies are re-lit by `litStepMirrored`. An explicit `shade` object uses the authored shading mode, including `sphere` over the shape box. The normal map uses the allowed alternative, a Chamfer distance transform per op region. | Shipped (A2-1a, A2-1e, A2-1f) |
| 260 | Hard coverage | `rasterShape` skips only distance > 0. Audit bakes of a full shape at 24×28 and 256×256 produced only alpha 255 on the shape. | Shipped (A2-1a) |
| 261 | Write budget | Shape writes, carve clears and mirrored copies share `recipe-bake.ts` `writes` and fail with `recipeOverBudget` above `RECIPE_MAX_WRITES` (262144). Audit bake: four full 256×256 shapes passed; five failed on pixel writes. | Shipped (A2-1a, A2-1b, A2-1e) |
| 261 | Evaluation budget | Shape and carve add leaf count × bounding area to `st.evals`; mirrored SDF shading adds gradient cost; over `SDF_LIMITS.maxEvals` (2097152) fails with `recipeOverBudget`. | Shipped (A2-1a, A2-1b, A2-1e) |
| 262 | Standard and HD scale | The same rasteriser uses the validated recipe size, up to `RECIPE_MAX_DIM` 256. Audit bake attributed all 672 pixels at 24×28 and all 65536 at 256×256, with five shading colours at each size. A 257-wide input is refused by validation. | Shipped (A2-1a) |
| §7 line 358 | v2 finish wiring | `bakeRecipe` calls `finishV2` only for v2 when `finish` or per-op shading modes are present. Per-op `shingle`, `brick`, `bark`, `leafCluster` and Bayer dither apply first, then sel-out, AO, finish dither and tinted or ink outline. Defaults are off; `tests/art/a2-1c-finish.test.ts` checks order and v1 parity. | Shipped (A2-1c) |

## 5.2 Semantic anchors / named sockets, `mirrorX`, `shadow: "auto"`

| Line | Spec item | Code evidence | Status |
| --- | --- | --- | --- |
| 266 | New module `src/art/sockets.ts` | `registerAnchors`, `resolveAt`, `placeAt`, mirroring and auto shadow live there. | Shipped (A2-1d, A2-1e) |
| 268 | Built-in character sockets | All four rigs define `ground_pivot`, `head`, `torso`, `pelvis`, `belt`, `hand_L`, `hand_R`, `shoulder_L`, `shoulder_R`. Every rig has `hand_L` at a smaller x than `hand_R` (screen-space left/right). Names come from DSK's grammar. | Shipped (A2-1d) |
| 268 | Remaining example socket names | `hat`, `frontLeg`, `backLeg`, `shoulderOrb`, `roof`, `door`, `win_left`, `win_right`, `chimney` are not built-in points. The spec lists names as examples, and a recipe may declare any of them in `sockets` (up to 32), which overrides or extends the rig. An audit document declaring and using all nine passed validation. | Shipped (A2-1d), as recipe-declared sockets |
| 269 | Anchor references | DSK grammar encodes a socket as an op field `"at": "hand_R"` with sibling `dx`/`dy`, rather than the nested `{ "at": ... }` draft in the spec; object anchors are `{ "of": ..., "anchor": ... }`. `bakeRecipe` calls `resolveAt` and `placeAt` before rasterising. Unknown names and forward references fail validation. | Shipped (A2-1d) |
| 270 | `bodyBase` B1 Standard | `arbiter-v2b@1`: 8 regions, `ground_pivot` [12, 26], hands at x 6 and 17 (names mapped in CN-038). | Shipped (A2-1d) |
| 270 | `bodyBase` B2 Broad | `v2b-broad@1`: 8 regions, `ground_pivot` [12, 26], wider hands at x 4 and 19. | Shipped (A2-1d) |
| 270 | `bodyBase` B3 Agile | `v2b-agile@1`: 8 regions, `ground_pivot` [12, 26], legs region spanning x 2–21. | Shipped (A2-1d) |
| 270 | `bodyBase` B4 Side-walk | `v2b-sidewalk@1`: 8 regions, `ground_pivot` [12, 26], hands closer together at x 10 and 14. | Shipped (A2-1d) |
| 270 | `bodyBase` paints nothing; v1 `base` unchanged | `registerAnchors` only builds a book. All four rigs baked to no pixels when the only op was a carve on an empty canvas, and stayed 24×28 with a placed op. Both validators refuse `base` after `ops[0]`. | Shipped (A2-1d) |
| 270 | North and west base templates | CN-038: only the four listed templates exist in Waves 1–2. | Parked: later base templates, outside Wave 2 by CN-038 |
| 271 | Per-op `mirrorX` | `mirrorX` is an op field only; document-level `mirrorX` fails validation. Default axis is `foot[0]`, `x' = 2A - x`. No socket is renamed. Mirroring runs after anchor resolution, and `mirrorShade` re-lights the copy. `stamp.flip` still reverses stamp rows. | Shipped (A2-1e) |
| 272 | `shadow: "auto"` | `autoShadow` measures the opaque span of the bottom `SHADOW_AUTO_FOOT_ROWS = 3` rows and returns one ellipse relative to `ground_pivot`, with `SHADOW_AUTO_RY = 1.5` and `SHADOW_AUTO_DX = 0.6`. It goes into `BakedRecipe.shadow`; an explicit array is kept and sprite pixels are not changed. | Shipped (A2-1e) |

## 5.3 Pre-outline 2D normal map export

| Line | Spec item | Code evidence | Status |
| --- | --- | --- | --- |
| 278 | Height field | `src/art/normal-map.ts`: two-pass Chamfer 3-4 per op region, normalised by region, plus pre-outline luminance × `NORMAL_LUMA_WEIGHT` (0.35). `bakeRecipeNormalMap` strips `finish` from a copy and excludes outline pixels. | Shipped (A2-1f) |
| 279 | Normals and packing | 3×3 Sobel, normalise, pack `n·0.5 + 0.5`; flat (128, 128, 255); transparent (0, 0, 0, 0). | Shipped (A2-1f) |
| 280 | Normal-map output | `bakeNormalMap` and `bakeRecipeNormalMap` return `{ w, h, rgba }` to the caller and are exported from `src/art/index.ts`. Nothing in `src/project/` stores them. | Shipped (A2-1f) |
| 280 | Sketchbook and export-tool display of normals | No tool caller of either function yet. | Parked: Sketchbook UI comes later; shipping normal PNGs in exported games awaits a DSK/export decision |
| 281 | Lighting consumers | `src/runtime/render/fx-light.ts` and `src/runtime/canvas/sun-gl.ts` do not read normal maps. | Parked: Wave 3 / Item 3 lighting work |
| 281 | Canvas2D ignores normals | `canvas2d.ts` draws ordinary RGBA and never calls the normal-map functions. | Shipped (A2-1f) |

## 5.4 Seamless tile and autotile baker

| Line | Spec item | Code evidence | Status |
| --- | --- | --- | --- |
| 287 | 4D torus noise | `torusNoise` samples 4D value noise or fbm at the cosine and sine of `2πx/W` and `2πy/H`, after wrapping coordinates. | Shipped (A2-1g) |
| 288 | Micro-variation | `TILE_VARIANTS = 4`; each variant uses `seed + variant`; `tileVariant` takes `hash2(c, r, seed)` modulo 4. The recipe entry `bakeRecipeSeamlessTile` calls both. | Shipped (A2-1g) |
| 288 | `firstMat` and `$slot` materials | `firstMat` skips `$slot` names and then takes the first palette ramp in `materials`, or grass. It can therefore differ from the first op's resolved slot. | Parked: follow-up, not assigned to a Wave 2 slice |
| 289–290 | 16-mask autotile | `bakeAutotile` takes `top` and `base` recipes and makes one tile for each of the 16 N/E/S/W masks. | Shipped (A2-1h) |
| 291 | 47-mask autotile | `canonicalBlobMask` keeps a corner only when both adjacent edges are set; `BLOB47_MASKS` filters 256 masks to 47. | Shipped (A2-1h) |
| 292 | Mask edge, noise and Bayer dither | Coverage combines base and top; torus noise perturbs the edge; within `AUTOTILE_DITHER_WIDTH = 2` (scaled for 16 px) `bayer4At` chooses the material. | Shipped (A2-1h) |
| 293 | Atlas, index table and tile sizes | Output has atlas `rgba` and `table` mapping mask to tile; default 32, also 16, with pixel sizes scaled by `scalePx`. | Shipped (A2-1h) |
| 294 | Seam lint, seamless tiles | `tileSeam` compares column 0 and row 0 with the samples one step past the opposite edges; A2-1g tests expect exactly 0. | Shipped (A2-1g) |
| 294 | Seam lint, autotiles | `autotileBorderSeam` is 0 for matching pairs at 32 and 16 px. 16-mask neighbours whose edge bits disagree can differ, as EA ruling A2-1h-R2 allows; the test records one such pair. | Shipped (A2-1h) |
| 289–293 | Runtime and editor callers for tiles | The seamless module is used by the autotile module; otherwise these are engine APIs exported by `src/art/index.ts`, with no runtime or editor caller. | Parked: user-facing tile and Sketchbook tools are outside the Wave 2 engine slices |

## 5.5 `cleanEdge` slope-aware upscaling, rotation and dialogue portraits

| Line | Spec item | Code evidence | Status |
| --- | --- | --- | --- |
| 300 | Slope-aware algorithm | `findCuts` compares premultiplied RGBA, finds corners where the two neighbours are similar and differ from the centre, and classifies 1:1, 2:1 and 1:2 edges. `cleanEdgeUpscale` blends analytic coverage from lowest to highest contrast, so the highest-contrast edge paints last. `sampleIndex` clamps borders. | Shipped (A2-1i) |
| 302 | `cleanEdgeUpscale` | Integer scales 2, 3, 4; others throw `RangeError`. | Shipped (A2-1i) |
| 303 | `cleanEdgeRotate` | Upscales, inverse-maps with nearest sampling; optional `keepUpscaled`. | This slice (A2-1j) |
| 304 | `portraitPixels` | Defaults to `PORTRAIT_DEFAULT_MODE = "nearest"`; opt-in `cleanEdge`; source capped at `PORTRAIT_MAX_SIDE = 96`. | Shipped (A2-1i) |
| 305 | `c<n>` wiring into `fx-look.ts` | `c<n>` calls `cleanEdgeCanRotate` and `cleanEdgeRotate`, otherwise falls back to `scale3x`; `lookBox` sizes it like `r<n>`; `r`/`n` goldens and cache tests remain. | This slice (A2-1j) |
| 305 | Existing callers emit `c<n>` | `pieceLook` calls `turnTag(angle, lite)`, so it still emits `r<n>`/`n<n>`. | Parked: switching existing callers is a separate choice; `c<n>` is opt-in |
| 306 | Dialogue hook export | `src/art/index.ts` exports `portraitPixels`. | Shipped (A2-1i) |
| 306 | Dialogue box UI | No dialogue renderer exists. | Parked: unassigned; spec says building it is not part of Waves 1–2 |
| 307 | Bounded memory | `cleanEdgeUpscale` returns one RGBA buffer of `w·scale × h·scale × 4` and refuses inputs over 256; it also uses a temporary premultiplied buffer. Rotation adds one returned buffer. | Shipped (A2-1i) |

## 8.1 Deterministic unit tests

Shared regressions and Wave 2 rows are listed. The Wave 1-only rows (op-ID coverage, lint, 1× readability, reference palette, panels/variants, lines 385–387 and 390–391) are outside this Wave 2 closeout.

| Line | Spec item | Code evidence | Status |
| --- | --- | --- | --- |
| 384 | v1 parity | A2-1a checks the `moss-crate@1` golden at both tile sizes and inspect equality; later Wave 2 tests repeat the golden. A2-1j adds the same golden. | Shipped (Wave 2); this slice keeps it |
| 388–389 | Wave 2 use of sel-out/AO and Bayer/textures | `tests/art/a2-1c-finish.test.ts`: boundary darkening by one step, same-material and outer outline untouched, AO radii, Bayer grids, four textures with clamped ramp steps. A2-1h checks textured neighbours. | Shipped (A2-1c, A2-1h) |
| 392 | SDF | A2-1a/A2-1b tests cover inside/outside samples for all eight primitives, `smin` range, `subtract`, attribution to the group op, and depth, node and evaluation refusals. | Shipped (A2-1a, A2-1b) |
| 393 | Sockets, mirror, `bodyBase`, shadow | A2-1d tests zero painted pixels, both anchor kinds and unknown names. A2-1e tests mirroring twice back to identity, no left/right swap, top-left light, and the B1 auto shadow. | Shipped (A2-1d, A2-1e) |
| 394 | Normals | A2-1f tests flat packing, outward edges and dome, transparent alpha, and independence from finish and outline. | Shipped (A2-1f) |
| 395 | Seamless and autotile borders | A2-1g tests wrap delta 0. A2-1h tests 16 and 47 distinct masks and identical borders for matching pairs, under A2-1h-R2. | Shipped (A2-1g, A2-1h) |
| 395 | Copy A2-1h-R2 into the spec | Spec line 395 still states the unconditional rule. | Parked: documentation follow-up for the spec owner |
| 396 | `cleanEdge` upscale and portraits | A2-1i tests 2×/3×/4× sizes, flat areas, slope smoothing, nearest default and opt-in portrait smoothing, and existing `r`/`n` tags. | Shipped (A2-1i) |
| 396 | Rotation keeps alpha crisp; `r`/`n` byte-identical | A2-1j tests assert every rotated pixel is an exact upscaled pixel or transparent, and compare seven `r`/`n` looks with base golden hashes. | This slice (A2-1j) |
| 397 | Law 10 | `readRecipeDoc` returns the parsed document without rewriting it. `placeAt` copies ops; `finishV2` copies steps; `bakeRecipeNormalMap` copies the document. Tests check inputs stay unchanged. | Shipped (DSK-v2 and Wave 2) |
| 397 | Law 12, Law 13, Rule 8, `check:law`, depcruise | Named defaults, input caps, and the gate commands in `npm run green`. New tests refuse invalid rotation input and oversized `keepUpscaled` output. | This slice (A2-1j gates) |

## 8.2 Mobile performance and memory budgets

| Line | Spec item | Code evidence | Status |
| --- | --- | --- | --- |
| 400 | Op-ID buffer ≤ 128 KiB | `recipe-inspect.ts` and v2 `owner` are `Int16Array(w × h)`: 256 × 256 × 2 = 128 KiB. A carve temporarily copies the owner array. | Shipped (A1-1a, A2-1a) |
| 400 | Lint marks ≤ 256 per check | `ART_HEALTH_DEFAULTS.maxReportPixels = 256`; the report slices the list to that length. | Shipped (Wave 1, unchanged) |
| 400 | Reference image ≤ 128×128 | `REF_PALETTE_DEFAULTS.maxSide = 128`; `downscaleRef` applies it. | Shipped (Wave 1, unchanged) |
| 400 | Variants = 4 sequential bakes | `rollVariants` loops synchronously over `variantsCount = 4`. Seamless tiles bake one selected variant per call. | Shipped (A1-1g, A2-1g) |
| 400 | Normals: one extra RGBA buffer ≤ 256 KiB | `bakeNormalMap` returns one RGBA buffer: 256 × 256 × 4 = 256 KiB. It uses additional temporary distance, region and height arrays, which are freed after the call. | Shipped (A2-1f) |
| 400 | `cleanEdgeUpscale` output ≤ 4× input side | `CLEAN_EDGE_MAX_SCALE = 4`. | Shipped (A2-1i) |
| 400 | `cleanEdgeRotate` memory cap | `keepUpscaled` refuses any output side above `CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE = 1024` (4 MiB), before allocating. Accepted smaller rotations can still exceed 4× their own input side, up to 8× for a 1×1 source at 4× (8×8). Default rotation returns `ceil(hypot(w, h))`. | This slice (A2-1j) |
| 400 | Portraits ≤ 96 px source | `PORTRAIT_MAX_SIDE = 96`; maximum output 384×384 = 576 KiB. | Shipped (A2-1i) |
| 401 | Inspect bake timing on Android WebView | No physical mid-range Android WebView measurement is recorded in the Wave 2 hand-backs. Audit Node bakes are not a substitute. The ~60 ms device target is therefore unconfirmed. | Parked: needs a measured run on a mid-range Android WebView |
| 402 | Runtime play path: no inspect allocations | Only `debug-panels.ts` and `normal-map.ts` call `bakeRecipeInspect`; `src/runtime/` does not. `tools/play-stage/recipe-objects.ts` uses the recipe cache, which calls `bakeRecipe` without a sink. v2 bakes still allocate their own `owner` and layer grids for carving, mirroring and finishing. | Shipped (Wave 2) |
| 402 | Runtime play path: cache limits | `RECIPE_CACHE_MAX_ENTRIES = 64` and `RECIPE_CACHE_MAX_BYTES = 8 MiB`; eviction enforces both. A2-1j does not change `recipe-cache.ts` or `LOOK.cacheBytes`. | Shipped (Wave 2); this slice keeps it |
| 402 | Runtime play path in A2-1j | Only explicit `c<n>` tags use the new path. Existing `r`/`n` output is byte-identical. | This slice (A2-1j) |
| 403 | WebGL is optional; Canvas2D always works | `canvas2d` needs only a 2D context. The WebGL sun pass is an extra in `raf-driver.ts`; `sun-gl.ts` documents that missing or lost WebGL draws the frame ungraded. A2-1j's cache test draws every `c<n>` bucket through a Canvas2D context. | Shipped (runtime); this slice keeps it for `c<n>` |

## 8.4 Done means

| Line | Spec item | Code evidence | Status |
| --- | --- | --- | --- |
| 410 | Merged slices | DSK-v2 PR #225–226 and A2-1a through A2-1i PR #227–235 are in the base history. | Shipped |
| 410 | Merge A2-1j | Last Wave 2 engine slice. | This slice (A2-1j) |
| 410 | v1 golden hashes and pins | `moss-crate@1` golden tests remain; `src/art/bases.ts` and all 7 permanent pins have no diff in the A2-1j tree. | Shipped; this slice keeps them |
| 411 | Sketchbook diagnostic views | Data functions exist (`bakeRecipeInspect`, `lintArtHealth`, `gateReadability1x`, `debugPanels`, `extractRefPalette`, `guideMask`, `rollVariants`). | Parked: the Sketchbook screens are UX-owned SB slices, per §7 |
| 412 | v2 SDF shapes, smooth blend and carve | `bakeRecipe` dispatches `shape` and `carve` to `applyV2Op`. | Shipped (A2-1a, A2-1b) |
| 412 | v2 sockets, `mirrorX`, `shadow: "auto"` | `bakeRecipe` calls `registerAnchors`, `resolveAt`, `mirrorNow` and `autoShadow`. | Shipped (A2-1d, A2-1e) |
| 412 | v2 sel-out, AO, dither, textures | `bakeRecipe` calls `finishV2` for v2 documents. | Shipped (A2-1c) |
| 412 | Export pre-outline normals | `bakeRecipeNormalMap` is exported from `src/art/index.ts`. | Shipped (A2-1f) |
| 412 | Seamless tiles and 16/47 autotiles | `bakeRecipeSeamlessTile`, `bakeAutotile` and `bakeAutotileDoc` are exported from `src/art/index.ts`. | Shipped (A2-1g, A2-1h) |
| 412 | Portraits | `portraitPixels` is exported from `src/art/index.ts`. | Shipped (A2-1i) |
| 412 | `cleanEdge` rotations | `cleanEdgeRotate` is exported and `fx-look.ts` renders `c<n>`. | This slice (A2-1j) |

## Open notes

- **`firstMat` `$slot`:** `src/art/tile-seamless.ts` `firstMat` reads `mat` and `materials` values that are palette ramp names. A `$slot` reference is not a ramp name, so it is skipped. Parked follow-up; not assigned to a Wave 2 slice.
- **EA ruling A2-1h-R2:** still to be copied into spec line 395. 47-mask: every real-grid neighbour pair has identical borders. 16-mask: identical borders only where the cross-side bits describe the shared edge the same way. Creators who need seam-clean edges on every layout should use 47-mask.
- **Dialogue box UI:** unassigned. Spec line 306 says building it is not part of Waves 1-2. `portraitPixels` is the exported hook.
- **EA ruling A2-1j-R1:** `src/art/clean-edge.ts` is import-free, with local `CLEAN_EDGE_MAX_DIM = 256` equal to `RECIPE_MAX_DIM`. `fx-look.ts` imports only `../../art/clean-edge.ts`. `render-core.test.ts` allows that one import from `fx-look.ts` only and checks that `clean-edge.ts` has no imports. `pause3-release-export.test.ts` exempts exactly `src/art/clean-edge.js` from the recipe-interpreter check. Chosen so `c<n>` looks the same in Test and in the exported game. No pin or `tools/` edits.
- **`c<n>` caller:** no runtime caller emits `c<n>` yet. `turnTag(deg, lite, true)` can emit it. Existing callers stay on `r<n>`/`n<n>`.
- **Sketchbook UI and Wave 3 lighting:** after Wave 2 engine work; not Wave 2 engine slices.

## Closing note

A2-1j r1 merged as PR #236 (`83e1bbf9`) with QA post-merge PASS. A2-1h-R2 is now recorded in section 9 of `docs/maker/art-recipe-v2-bake-sketchbook-arch.md`.
