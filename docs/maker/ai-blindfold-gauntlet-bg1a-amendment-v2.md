# AI Blindfold Gauntlet: BG-1a Amendment v2 (DSK rulings for Phase 1c.3 slice BG-1a)

| Item | Value |
|---|---|
| Owner | Data & Save Format Keeper |
| Status | LOCKED amendment. It amends, and does not replace, `ai-blindfold-gauntlet-lint-macros.md` (sha256 `0d27cce1bd2a9923e0052b0851fc4e2a6de9bce9599c638e6bdc65f87e70995c`, 341 lines), which is unchanged, so its line numbers still hold. |
| Base checked | `origin/main` `097533ef9e826dafec30e16aed300875fea4dc58` (Wave 2 merged) |
| Scope | Slice BG-1a only. The v2.1 addendum stays out of scope. No new format fields, no new hard errors, no schema change. |
| Fixtures | `ai-blindfold-gauntlet-bg1a/` (12 naive + 12 hardened recipe JSON, the original fixture module, `SHA256SUMS`) |
| Supersedes | **This v2 supersedes and completely replaces** the first amendment `ai-blindfold-gauntlet-bg1a-amendment.md` (sha256 `8c1e13702c4265d178948aa7997ab10a8915f690f9caee567adff63250467438`, 118 lines). Carry only this file into the repo. |
| Precedence | Where this amendment and the locked spec disagree, this amendment wins for BG-1a. For BG-1a it also replaces the `outlineDoubles` formula of `art-recipe-v2-data-contract.md` line 505. |
| Changes in v2 | Corrects `outlineDoubles` (A9), `floatIslands` (A4, A10), the `slime-naive` `eyeContrast` entry (A3, A6) and the implementation location of the readability changes (A3). A6 covers all 15 checks of spec §2.1. |

## A0. Why the §5 numbers differ from the shipped bake

The §1 and §5 numbers came from the December prototype harness (still present on the studio box; re-run today it reproduces §5 exactly: 24/24 schema, 12/12 naive caught, 12/12 hardened clean). That prototype differs from the shipped Wave 2 code in four ways:

1. **SDF sampling point.** The prototype evaluates `shape` trees at the pixel corner `(x, y)` (prototype `bakeRecipeV2`, `lx = x - ox`). The shipped `rasterShape` evaluates at the pixel centre `(x + 0.5, y + 0.5)` (`src/art/recipe-v2-ops.ts` line 63). Centre sampling moves every SDF edge by half a pixel, which is why 11 of 12 hardened pre-outline boxes differ. Only stone-bridge, built from `rect` and `carve`, matches.
2. **No outline in the prototype raster.** The prototype never paints the outer outline into the grid (§6 line 295 says so). The shipped v2 finish paints the outline inside the recipe grid, on transparent pixels 4-adjacent to the silhouette (`src/art/recipe-finish.ts` lines 82-90). So on the shipped bake, outline pixels sit on the border whenever the authored art is inset by exactly 1 px.
3. **No `speckle` reason.** The prototype `readability1x` never computes `speckle`. The shipped `gateReadability1x` does.
4. **Region and pair rules.** The prototype builds the face region from `role: "face"` only and measures eye contrast only against `face` pixels. The shipped gate treats `face`, `head` and `eyes` as face-region roles, so an eye pixel's neighbour that is also an eye enters the `eyeContrast` mean.

Ruling: **the shipped Wave 2 bake and gates on `097533ef` are the source of truth for BG-1a measurements.** §5 stays as the historical prototype record. The shipped-bake numbers are in A6.

## A1. Ruling 1: tavern and treasure-chest `anchorForwardRef`

Reproduced: on `097533ef`, `validateArtRecipe` returns `recipeInvalid` `anchorForwardRef` for spec line 219 (`tavern-v2`, op 5 `id: "door"`, `at: "door"`) and spec line 237 (`treasure-chest-v2`, op 5 `id: "clasp"`, `at: "clasp"`).

**Approved.** In the BG-1a kit fixtures, rename the tavern op id `door` to `door_op` and the chest op id `clasp` to `clasp_op`. The grammar rule stays exactly as it is: an `at` target that names the same or a later op id is `anchorForwardRef`, even when a socket has that name (CN-037 §3, project-format §6.10.1 line 1439). The sockets `door` and `clasp` keep their names. No other op refers to the renamed ids (`sign_board` anchors to `sign_arm`). Both renamed starters validate and bake. The renamed JSON is in `ai-blindfold-gauntlet-bg1a/hardened/`.

## A2. Ruling 2: measurements and foot baseline

Tests assert the **shipped bake**, not the §5 prototype numbers. The hardened starters are meant to pass cleanly, so DSK re-tuned five of them with the smallest geometry change that puts the pre-outline bottom on `foot[1]` without putting authored pixels on the bottom row:

| Starter | Change (spec §4 JSON) | Shipped pre-outline bbox before -> after | footGap before -> after |
|---|---|---|---|
| `hooded-mage` | `ops[0]` robe poly bottom points y `26` -> `27` | `[6,1,18,25]` -> `[6,1,18,26]` | 1 -> 0 |
| `dual-blade-rogue` | `ops[1]` `leg_l` capsule `b[1]` `25` -> `26` | `[2,2,20,25]` -> `[2,2,20,26]` | 1 -> 0 |
| `skeleton` | `ops[0]` `leg_l` capsule `b[1]` `25` -> `26` | `[5,3,20,25]` -> `[5,3,20,26]` | 1 -> 0 |
| `boss-monster` | `ops[0]` `leg_l` capsule `b[1]` `42` -> `43` | `[5,3,42,45]` -> `[5,3,42,46]` | 1 -> 0 |
| `slime` | `ops[0]` base `roundBox` `c[1]` `19` -> `18.5`, `half[1]` `3` -> `2.5` | `[2,5,21,23]` -> `[2,5,21,22]` | -1 -> 0 |

Slime had 16 authored pixels on its bottom row `y = 23`, a real `edgeClip` and a sunk baseline. Raising the base by 1 px fixes both. The mirror copies of the leg ops follow their source op, so one edit per starter is enough.

Unchanged starters keep their shipped measurements, which replace the §5 values: knight `[3,1,20,26]`, pine-tree `[4,4,27,38]`, stone-bridge `[2,5,45,30]`, tavern `[6,4,43,46]`, treasure-chest `[3,6,19,22]`, fire-spell `[6,4,19,20]`, hit-spark `[4,4,19,19]`.

Measurement basis for `footGap`, `fillRatio` and the pre-outline bbox: **authored pixels only** (`opIndex >= 0`). Outline pixels (`opIndex = NO_OP = -1`) are excluded, as §2.1 line 82 already says for `footGap`.

## A3. Ruling 3: `readability1x` (`speckle`, `eyeContrast`, `eyesMerged`)

Reproduced with each op's document `role` passed in: knight, dual-blade-rogue and slime fail `eyeContrast` and `speckle`; hooded-mage, skeleton and boss-monster fail `speckle`. Speckle counts were knight 5, mage 4, rogue 3, slime 10, skeleton 5, boss 19.

**`speckle` stays a `fail` reason** (Roll-4 gate), with the same limit `speckleMax = 1`. Its definition is narrowed so it counts only true isolated dots:

- Shipped `speckles()` (`src/art/readability.ts` lines 184-196) counts a pixel when none of its **4** neighbours has its colour. Almost every flagged pixel on the hardened starters is a shading step, sel-out edge or silhouette corner that continues diagonally: of the 46 flagged pixels, 42 have a same-colour **8**-neighbour. Only 4 are isolated in all 8 directions (boss 1, mage 1, knight 1, slime 1).
- **BG-1a definition:** a speckle is an opaque, non-outline pixel inside the face box or the weapon region whose colour differs from **all 8** neighbours (clear counts as different). Limit unchanged: more than 1 speckle fails.
- This does not weaken the check against real noise: the naive fixtures that carry `speckle` (boss-monster, hooded-mage, slime) still report 2 true speckles each and still fail it.
- **Single implementation:** BG-1a makes both the `speckle` and the `eyeContrast` changes inside `src/art/readability.ts`, and the lint layer calls `gateReadability1x`. This replaces the first amendment's sentence that left `readability.ts` unchanged. Engine Architect reports that the existing A1 tests still pass and that the only Roll-4 change on the fixtures is that hardened knight and rogue no longer report `speckle`. DSK repeated these checks in a scratch copy containing EA's change: `tests/art/a1-*.test.ts` passes 44/44, and the first Roll-4 variant across the 24 fixtures changes only by those two removed `speckle` reasons.

**`eyeContrast`** follows the spec wording (line 102, "adjacent face") and the prototype: the mean `|L(eye) - L(neighbour)|` is taken over pairs where the neighbour is a face-region pixel that is **not** an eye (`face` or `head` role). Eye-to-eye neighbours inside one 2-px eye have `ΔL = 0` and drag the shipped mean down: knight and rogue measure 0.198 shipped, but 0.277 against face pixels only; slime measures 0.242 shipped, but 0.322. Threshold `0.25` unchanged. With this definition hardened knight, rogue and slime pass, and `mage-naive` still fails `eyeContrast` (0.153). If the eyes have **no** adjacent face or head pixel at all, keep the shipped result: use the original pairs, with contrast 0 when there are none, and fail when eye pixels exist and the contrast is below 0.25. `slime-naive` is that case: its two eyes touch only `body`, so its contrast is 0 and it fails `eyeContrast`. The first amendment's model wrongly cleared that failure when there were zero face pairs; A6 includes it.

**`eyesMerged`:** the **shipped** rule wins: one eye cluster, `eyePx >= 3`, and eye-box width `>= 4` (`eyeBarMinWidth = 4`, `readability.ts` line 129). The width test stops a compact 2x2 eye from being called a merged bar (A1-1d decision). Line 100 omitted it; read line 100 with this width test added. `knight-naive` and `skeleton-naive` still fail `eyesMerged`.

**Applies-to:** `readability1x` applies to a v2 recipe only when at least one op has `role` `face`, `eyes`, `weapon` or `held` (spec line 87, "or v1 fallback" for v1 and role-less recipes). The shipped gate falls back to ramp-name weapon detection when roles are given but none is a weapon role (A1-1d step, line 57). On `treasure-chest` that fallback reads the `iron` bands as a weapon and reports `weaponMerged` (separation 0.147). BG-1a must not run `readability1x` on v2 recipes without those roles, so props and buildings are not judged as faces or weapons.

## A4. Ruling 4: `edgeClip`, `floatIslands` and `contrastSpan`

**`edgeClip` counts authored pixels only** (`opIndex >= 0`). A generated outline pixel on the border is not clipping: the outline is drawn inside the grid, so an outline on the border means the authored art is inset by 1 px and its outline is fully drawn. The check's own message, "outline will clip", describes authored art on the border, whose outline would fall outside the grid.

Reproduced: with outline pixels counted, the hardened knight, hooded-mage, pine-tree, stone-bridge, tavern and treasure-chest trip `edgeClip` with 0 authored border pixels. After the slime re-tune, no hardened starter has an authored pixel on the border.

The bottom-row exemption in line 79 is unchanged. `contrastSpan` and `floatIslands` also use authored pixels only for the value span and the silhouette (see A10). Outline pixels are dark, and counting them hides flat art: `hit-spark-naive` has authored `ΔL = 0.000` but `0.462` with the outline included. With authored pixels only, it trips `contrastSpan` as §5 records.

Consequence for naive fixtures: `dual-blade-rogue-naive`, `fire-spell-naive` and `pine-tree-naive` touch the border only with outline pixels, so they no longer trip `edgeClip`. Each is still caught by other checks (A6).

## A5. Ruling 5: the 12 naive fixtures and the §5 harness

They still exist. They were not reconstructed.

- Fixture module: the December gauntlet fixture module, copied unchanged to `ai-blindfold-gauntlet-bg1a/gauntlet-fixtures.source.mjs` (sha256 `9852efd110db66bf2b086c32e7a76b26b2f2c3fdb5150190790ecb13a7307df0`). It exports `ARCHETYPES`, 12 entries each with `naive` and `hardened`. All 12 `hardened` entries are identical to the spec §4 JSON.
- §5 harness: the prototype validator, baker and lint, its runner and the UX advisory probe, plus the recorded run JSON, are all still present on the studio box beside the fixture module. They are not copied here because the prototype reads the palette through an absolute filesystem path.
- The 12 naive recipes are copied unchanged to `ai-blindfold-gauntlet-bg1a/naive/<archetype>.json`, and the fixture module is copied to `ai-blindfold-gauntlet-bg1a/gauntlet-fixtures.source.mjs`.

## A6. Verification on `097533ef` (shipped bake, rulings A1-A4, A7, A9 and A10 applied, re-tuned starters)

Model: each of the 15 checks of spec §2.1 was checked for applicability, and every applicable check ran, over `bakeRecipeInspect` output (tile 32), with roles from the document and the readability changes in `readability.ts`. Kinds come from the fixture module. **CLEAN** means 0 warn and 0 fail; info-level `sdfBoundsHint` is listed separately and does not make a sprite fail. No project background was supplied, so `bgContrast` is not evaluated in this table (Law 12: no silent default background).

| Archetype | Hardened: pre-outline bbox | fill | footGap | Hardened result | Naive result on shipped bake |
|---|---|---|---|---|---|
| knight | `[3,1,20,26]` | 0.632 | 0 | CLEAN | CAUGHT: `footGap`, `readability1x(eyesMerged,weaponMerged)` |
| hooded-mage | `[6,1,18,26]` | 0.808 | 0 | CLEAN | CAUGHT: `footGap`, `readability1x(eyeTooSmall,eyeContrast,speckle)` |
| dual-blade-rogue | `[2,2,20,26]` | 0.512 | 0 | CLEAN | CAUGHT: `mirrorWeaponTrap` |
| slime | `[2,5,21,22]` | 0.736 | 0 | CLEAN | CAUGHT: `fillRatio`, `footGap`, `contrastSpan`, `readability1x(faceTooSmall,eyeTooSmall,eyeContrast,speckle)` |
| skeleton | `[5,3,20,26]` | 0.568 | 0 | CLEAN | CAUGHT: `floatIslands`, `footGap`, `readability1x(eyesMerged)` |
| boss-monster | `[5,3,42,46]` | 0.572 | 0 | CLEAN (+ info: `sdfBoundsHint`) | CAUGHT: `edgeClip`, `floatIslands`, `footGap`, `readability1x(eyeTooSmall,speckle)` (+ info: `sdfBoundsHint`) |
| tavern | `[6,4,43,46]` | 0.745 | 0 | CLEAN | CAUGHT: `edgeClip`, `floatIslands`, `footGap`, `contrastSpan` (+ info: `sdfBoundsHint`) |
| pine-tree | `[4,4,27,38]` | 0.448 | 0 | CLEAN | CAUGHT: `floatIslands`, `footGap`, `contrastSpan` |
| stone-bridge | `[2,5,45,30]` | 0.733 | 0 | CLEAN | CAUGHT: `edgeClip`, `fillRatio`, `contrastSpan` |
| treasure-chest | `[3,6,19,22]` | 0.882 | 0 | CLEAN | CAUGHT: `fillRatio`, `footGap`, `occludedOps`, `contrastSpan` |
| fire-spell | `[6,4,19,20]` | 0.634 | 0 | CLEAN | CAUGHT: `vfxGroundShadow`, `contrastSpan` |
| hit-spark | `[4,4,19,19]` | 0.406 | -7 | CLEAN | CAUGHT: `edgeClip`, `fillRatio`, `vfxGroundShadow`, `contrastSpan` |

Totals: **24/24 validate** (after the A1 renames). **12/12 hardened pass cleanly** (0 warn, 0 fail). **12/12 naive are caught.** Across the 12 naive fixtures there are **36 warn/fail trips**. Boss-monster (hardened and naive) and tavern-naive each carry an info-level `sdfBoundsHint` (3 info results); info is advisory and does not count as a warning or failure.

### A6.1 All 24 runs, with outline and island counts

| Archetype | Variant | Pre-outline bbox | fill | footGap | Authored 4-connected components | `outlineDoubles` old formula | `outlineDoubles` new | Naive / hardened result |
|---|---|---|---|---|---|---|---|---|
| knight | naive | `[7,3,16,23]` | 0.781 | 3 | 164 | 38 | 0 | CAUGHT: `footGap`, `readability1x(eyesMerged,weaponMerged)` |
| knight | hardened | `[3,1,20,26]` | 0.632 | 0 | 296 | 40 | 0 | CLEAN |
| hooded-mage | naive | `[6,2,18,25]` | 0.766 | 1 | 239 | 60 | 0 | CAUGHT: `footGap`, `readability1x(eyeTooSmall,eyeContrast,speckle)` |
| hooded-mage | hardened | `[6,1,18,26]` | 0.808 | 0 | 273 | 48 | 0 | CLEAN |
| dual-blade-rogue | naive | `[4,3,20,26]` | 0.453 | 0 | 185 | 47 | 0 | CAUGHT: `mirrorWeaponTrap` |
| dual-blade-rogue | hardened | `[2,2,20,26]` | 0.512 | 0 | 243 | 34 | 0 | CLEAN |
| slime | naive | `[5,6,18,17]` | 1 | 5 | 168 | 44 | 0 | CAUGHT: `fillRatio`, `footGap`, `contrastSpan`, `readability1x(faceTooSmall,eyeTooSmall,eyeContrast,speckle)` |
| slime | hardened | `[2,5,21,22]` | 0.736 | 0 | 265 | 26 | 0 | CLEAN |
| skeleton | naive | `[7,3,15,25]` | 0.715 | 1 | 56, 48, 44 | 50 | 0 | CAUGHT: `floatIslands`, `footGap`, `readability1x(eyesMerged)` |
| skeleton | hardened | `[5,3,20,26]` | 0.568 | 0 | 218 | 53 | 0 | CLEAN |
| boss-monster | naive | `[0,0,47,41]` | 0.409 | 5 | 616, 100, 96, 12 | 37 | 0 | CAUGHT: `edgeClip`, `floatIslands`, `footGap`, `readability1x(eyeTooSmall,speckle)` (+ info: `sdfBoundsHint`) |
| boss-monster | hardened | `[5,3,42,46]` | 0.572 | 0 | 956 | 50 | 0 | CLEAN (+ info: `sdfBoundsHint`) |
| tavern | naive | `[1,0,46,43]` | 0.621 | 3 | 1240, 16 | 94 | 0 | CAUGHT: `edgeClip`, `floatIslands`, `footGap`, `contrastSpan` (+ info: `sdfBoundsHint`) |
| tavern | hardened | `[6,4,43,46]` | 0.745 | 0 | 1217 | 95 | 0 | CLEAN |
| pine-tree | naive | `[6,1,25,34]` | 0.394 | 4 | 240, 28 | 40 | 0 | CAUGHT: `floatIslands`, `footGap`, `contrastSpan` |
| pine-tree | hardened | `[4,4,27,38]` | 0.448 | 0 | 376 | 40 | 0 | CLEAN |
| stone-bridge | naive | `[0,10,47,30]` | 1 | 0 | 1008 | 92 | 0 | CAUGHT: `edgeClip`, `fillRatio`, `contrastSpan` |
| stone-bridge | hardened | `[2,5,45,30]` | 0.733 | 0 | 838 | 104 | 0 | CLEAN |
| treasure-chest | naive | `[4,8,19,18]` | 1 | 4 | 176 | 46 | 0 | CAUGHT: `fillRatio`, `footGap`, `occludedOps`, `contrastSpan` |
| treasure-chest | hardened | `[3,6,19,22]` | 0.882 | 0 | 255 | 42 | 0 | CLEAN |
| fire-spell | naive | `[4,1,19,19]` | 0.526 | 1 | 160 | 22 | 0 | CAUGHT: `vfxGroundShadow`, `contrastSpan` |
| fire-spell | hardened | `[6,4,19,20]` | 0.634 | 0 | 147, 2, 1, 1 | 10 | 0 | CLEAN |
| hit-spark | naive | `[0,0,22,22]` | 0.166 | -10 | 88 | 72 | 0 | CAUGHT: `edgeClip`, `fillRatio`, `vfxGroundShadow`, `contrastSpan` |
| hit-spark | hardened | `[4,4,19,19]` | 0.406 | -7 | 100, 1, 1, 1, 1 | 8 | 0 | CLEAN |

### A6.2 Coverage of every spec check

| Check | Result across the 24 fixtures |
|---|---|
| `edgeClip`, `floatIslands`, `fillRatio`, `footGap`, `vfxGroundShadow`, `occludedOps`, `mirrorWeaponTrap`, `contrastSpan`, `readability1x`, `outlineDoubles`, `sdfBoundsHint` | Evaluated on all 24; every trip is listed above. |
| `paletteLock` | **0/24 fail.** Authored pixels must be colours of the active palette ramps. A generated outline pixel (`opIndex = -1`) may also use the palette's own derived outline colours (`outlineRgb` for each ramp and the ink colour). If those derived colours were rejected, every generated outline would fail: each of the 24 fixtures has at least 52 such pixels. |
| `frameJitter` | **Not applicable, 24/24.** All fixtures are single frames. |
| `tileSeam` | **Not applicable, 24/24.** No fixture declares `tile.seamless: true`. |
| `bgContrast` | **Not applicable without project background ramps.** Supplementary run only: using the outer edge of the final sprite (the outline, where present) against the middle stop of `grass` (#5e7a26), `dirt` (#906338) and `water` (#14405c), with the WCAG relative-luminance ratio, 23/24 pass; `hit-spark-naive` warns on water (ratio 1.13). The spec does not fix how a whole ramp is reduced to one comparison, so this supplementary run is not part of the acceptance table. BG-1a evaluates `bgContrast` only when the caller supplies project backgrounds. |

Before any ruling or re-tune, with the spec rules read literally on the shipped pixels (outline included, shipped `speckle` and `eyeContrast`, fallback readability on props), the original starters gave 2 invalid (tavern, chest), 2 clean (fire-spell, hit-spark) and 8 with findings.

Naive checks that differ from §5, while every fixture is still caught:
- `knight-naive`: `floatIslands` no longer fires (one authored component on the shipped bake), and `faceTooSmall` no longer fires.
- `hooded-mage-naive`: adds `footGap` and `speckle`; no longer reports `weaponMerged`.
- `dual-blade-rogue-naive`: `edgeClip` (outline only) and `floatIslands` (the shipped raster leaves one authored component) no longer fire.
- `slime-naive`: adds `eyeContrast` and `speckle`.
- `skeleton-naive`: the same checks fire; `floatIslands` now counts 2 detached islands where the prototype counted 1.
- `boss-monster-naive`: `faceTooSmall` no longer fires because the shipped face region also includes `head` pixels; `speckle` is added.
- `fire-spell-naive` and `pine-tree-naive`: `edgeClip` (outline only) no longer fires.
- The other naive fixtures trip the same checks as in §5, apart from the info-level hints listed above. `tavern-naive` and `skeleton-naive` both retain `floatIslands`.

## A7. Engine Architect's two calls

1. **Roles into `gateReadability1x`: agreed.** Pass each op's document `role`, and `"none"` only when the role is absent or the recipe is v1. `recipe-inspect.ts` stores `"none"` for every op today, so read roles from the document, as `finishV2` does. Apply the A3 applies-to rule.
2. **`tileSeam`: agreed.** Use the shipped wrap-continuity check from A2-1g-R1 (`src/art/tile-seamless.ts` `tileSeam`: column 0 and row 0 compared with samples one step past the edge, `sample(w, y)` and `sample(x, h)`), not a literal comparison of opposite edges. Line 93 is read that way.

## A8. Laws

Law 10: every check stays a warning, an info or a Roll-4 gate result. Nothing here blocks a save or adds a hard error. Law 12: thresholds are unchanged and named (`speckleMax = 1`, `eyeLumaGap = 0.25`, `eyeBarMinWidth = 4`). Law 13: no new unbounded work; the 8-neighbour test and the `outlineDoubles` test are constant per pixel, and attribution search is bounded by the recipe grid. No new format fields.

## A9. Ruling 6: `outlineDoubles`

**The old formula is replaced.** Spec line 88 counts an outer-outline pixel 4-adjacent to at least 2 outline pixels and at least 1 opaque pixel; the data contract line 505 says the same. An ordinary straight edge or corner of a 1-px outline usually satisfies it. The reported counts reproduce: hardened knight 40, stone-bridge 104, hit-spark 8. Under that formula all 24 fixtures warn, including all 12 hardened starters.

**Shipped baker.** `outlineOf` (`src/art/sprite.ts` lines 37-54) looks at the original sprite and marks only an empty pixel that is 4-adjacent to an authored pixel whose `nolin` is false. `finishV2` applies that single pass for both tinted and ink outlines, and `colourise` uses the same pass when no v2 finish runs. Shipped v2 baking sets `nolin` to false. Because generated outline pixels are never used as sources for more outline, the shipped baker draws exactly one 4-neighbour ring and cannot draw a second ring. None is drawn outside the grid.

**BG-1a definition:** count every opaque generated outline pixel (`opIndex = -1`) that has **no opaque authored 4-neighbour** (`opIndex >= 0`). Neighbours outside the grid do not count. Warn when the count is greater than 0. Do not hard-code the result to 0: the count is computed from the baked pixels, so it will catch a doubled outline if the baker ever produces one.

EA's proposal (count a generated outline pixel if all four of its neighbours are outline, or if it has no authored 8-neighbour) also returns 0 on all 24 fixtures and also detects every doubled test case below. Every pixel EA counts is also counted by this definition. This definition is chosen because it is the exact inverse of the shipped rule and counts every pixel of a second ring, including those near corners and diagonal ends.

| Image | Old formula | EA proposal | BG-1a count |
|---|---:|---:|---:|
| All 24 shipped fixtures (2,190 generated outline pixels) | all 24 warn | 0 on all 24 | **0 on all 24** |
| Same 24 baked images plus a second ring on every transparent pixel 4-adjacent to the first outline (1,972 pixels added) | — | 1,373 | **1,972; 24/24 detected** |
| Synthetic 3×3 block, single 4-neighbour outline | 4 | 0 | **0** |
| Synthetic single authored pixel, single 4-neighbour outline | 0 | 0 | **0** |
| Synthetic 3×3 block, two 4-neighbour outline rings | 12 | 12 | **16** |
| Synthetic 3×3 block, two full rings including diagonal corners | 12 | 28 | **28** |

This definition follows the shipped 4-neighbour outline. A hypothetical single outline that also fills the four diagonal corner pixels would report those 4 corners; the shipped baker does not draw such corners. If the baker is ever changed to draw diagonal corners, this check must be reviewed with it.

**Authored pixels that look like outlines do not count.** The check is defined on outer-outline pixels. No colour of a palette ramp exactly equals one of the generated outline colours, but many authored edges are dark: hardened boss-monster has 70 of 168 outline pixels beside an authored pixel with luminance below 40, and hardened dual-blade-rogue has 52 of 79. Shipped bake of a 4×4 block inside a dark authored `iron` ring adds its normal outer outline around the ring (24 outline pixels) and returns 0. Classify pixels only by `opIndex`, never by colour. An authored dark border and the sel-out or rim pixels inside the silhouette remain authored art. Outline colour itself is handled separately by the `outlineTint` advisory.

Keep id `outlineDoubles`, severity `warn`, attribution to the nearest authored neighbour, and the existing `fixHint` shape. Change the message to `"N doubled outline px detected"`. For a second-ring pixel whose immediate neighbours are all outline, use the nearest authored pixel (search outward by increasing 4-step distance; tie goes to the first in row-major order) so that attribution still names an op.

## A10. Ruling 7: `floatIslands`

**EA is right: keep authored pixels only and correct A6.** `floatIslands` warns when the number of 4-connected components of opaque authored pixels (`opIndex >= 0`), minus 1, exceeds 0 for grounded sprites or 6 for VFX. An empty sprite counts 0 islands. Islands of 1 or 2 pixels are still tagged as specks, but they still count toward the number of islands. Two authored pixels that touch only at a diagonal corner are separate components.

**Cause of the first amendment's error.** It was not 4-connectivity versus 8-connectivity, and it was not a threshold. DSK's first model computed the authored components, but then decided the check from a second pass over **all** opaque pixels, outlines included. That contradicted the written A4 rule. Generated outlines bridge the gap between nearby authored parts:
- `tavern-naive`: authored components 1,240 and 16 → **1 island**. The 16-pixel part is also separate under 8-connectivity. With outlines: 1 component.
- `skeleton-naive`: authored components 56, 48 and 44 → **2 islands**. These are also 3 separate components under 8-connectivity. With outlines: 1 component.

A generated outline must not hide separate authored art. All 24 corrected results are in A6.1. Four naive grounded fixtures warn: tavern (1), skeleton (2), boss-monster (3) and pine-tree (1). All 12 hardened starters remain clean for this check: the 10 grounded starters are single authored components, and the two VFX are within the limit (fire-spell 3 islands, hit-spark 4).
