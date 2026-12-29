# Step A2-1h r1 — QA Kit Review

- **Step:** Phase 1c.2 Wave 2 Step `A2-1h r1` (Autotile baker, 8th of 10 Wave 2 slices)
- **Kit:** v3 only, `a2-1h-v3/`. The superseded `a2-1h/` and `a2-1h-v2/` were not reviewed.
- **Date:** 2026-12-29 (Europe/London)
- **Reviewer:** QA & Build Guard (independent review; no EA verify scripts run; kit not edited)
- **Verdict:** **NEEDS REWORK**

## 1. Kit Integrity

| Artifact | Mode | Lines | SHA-256 | Result |
| --- | --- | ---: | --- | --- |
| `a2-1h-v3/` | `755` | — | — | OK |
| `a2-1h-v3/step-a2-1h.md` | `444` | 492 | `14ce7c0b41fccfc7874b6cd549b54553b3e045df4e6683cef3d98ab7c05ad995` | OK |
| `step-a2-1h-v3.md` (mirror) | `444` | 492 | `14ce7c0b41fccfc7874b6cd549b54553b3e045df4e6683cef3d98ab7c05ad995` | byte-identical |
| `a2-1h-v3/paste-chatA.txt` | `444` | 10 | `0c32b0a52a634df269bcf23eafe0e0caea53071f9714cb360ad632a9d25aef67` | OK |
| `a2-1h-v3/SHA256SUMS` | `444` | 2 | `bb9e6e76db5eae72992a138317201645979a7cbdf4aee6b8c78ea10dfcb78f4e` | `sha256sum -c` 2/2 OK |

- `box-paths PASS` on the kit. Raw path grep hits only the standard temp-dir environment lines.
- `paste-chatA.txt` names branch `step/a2-1h-r1-chatA`, base `189fcc6e1f73204421c2a5fc4792c7f8563cf587`, guide 492 lines and the matching sha256, `FLOOR 1708`, and excludes a new schema, a new doc kind, and `cleanEdge` (A2-1i). Paste matches the guide.
- `origin/main` `189fcc6e1f73204421c2a5fc4792c7f8563cf587`, `docs(qa): add step A2-1g r1 post-merge check`, `FLOOR 1704`. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.

## 2. Applied Trial Tree and Gates

- Fresh anonymous clone. Applied tree: `de88f4be30ddcf326d02e6246d85562d116119c8`. Matches the claimed trial tree.
- `step-size`: `340` changed lines (`+339 -1`) against `189fcc6e`.
- `npm ci`: exit 0. Root and tools `tsc`: exit 0.
- `npm run green`: `1708 pass / 0 fail`, `check:floor OK (pass 1708, floor 1708)`, `eslint 0`, `depcruise` 220 modules / 643 dependencies / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- Targeted `a2-1h-autotile.test.ts` + `a2-1g-seamless-tiles.test.ts` + `recipe-parity.test.ts`: `12/12`. Full `tests/art/*.test.ts`: `106/106`.
- 3 sequential b2s smokes, ports `9011`, `9012`, `9013`: each `37 ok / 0 not ok`, `SMOKE PASS`.
- 7/7 permanent pins unchanged. b2s `SHA256SUMS` 4/4 OK.
- v1 `moss-crate@1`: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.

| File | Action | Lines | Trailing NL | Blob SHA |
| --- | --- | ---: | --- | --- |
| `src/art/autotile.ts` | A | 194 | YES | `998591265f8380cdf5bf88072e6ac4137eac6ff7` |
| `src/art/index.ts` | M | 21 | YES | `035b41ba903e43721d8a9be633e8c137b1458d8b` |
| `tests/art/a2-1h-autotile.test.ts` | A | 143 | YES | `ddf62ac26c250cc76f3c0111074d0961d2b874be` |
| `tests/FLOOR` | M | 1 | YES | `5ceb2bca9bc8bc2cff898d1b1c994f35e6bc5a12` |

## 3. Must-Fix

### M1. Real 16-mask neighbours do not share identical border pixels

Architecture acceptance (line 395): "neighbouring autotiles share identical border pixels." Section 5.4 says mask edges "meet cleanly across tiles", and the seam lint must report delta 0 "on matching autotile borders". EA ruling A2-1h-R1 narrows 16-mask identity to pairs that also agree on the cross sides. That narrower set is not every pair that actually sits next to each other in a grid.

16-mask bits are `N=1, E=2, S=4, W=8`. A cell's mask is computed from its four neighbours. Two adjacent top-terrain cells always connect across the shared edge, but their cross-side bits come from different cells, so they often disagree. When they disagree, the perpendicular skirts cut the shared border differently.

Repro, tile 32, seed 5, textured grass over dirt:

```
grid (1 = top terrain)
. 1 .
. 1 1
. 1 1
```

16-mask values:

```
. 4 .
. 7 12
. 3 9
```

- East neighbours masks `7` and `12`: `autotileBorderSeam(..., "E")` delta `51`, level `fail`.
- Same grid at tile 16: delta `46`, level `fail`.
- The same cells in 47-mask are masks `29` and `112`, and that east border delta is `0`.

A second clear case, flat colours, dither 0: 16-mask mask `5` (vertical corridor, `N|S`) above mask `15` (full). The corridor's bottom row is `BBBBBBBBBTTTTTTTTTTTTTTBBBBBBBBB`. The full tile's top row is all top. Delta `50`.

Across all 4x4 binary grids plus structured and random 7x7 grids, 16-mask tile 32: `197200` east neighbour pairs, `123226` border failures, and those failures are exactly the pairs outside the cross-side agreement rule. South pairs: `197207` pairs, `123230` failures, same equality. Tile 16 has the same pair counts and the same failure counts. 47-mask on the same grids: `0` border failures, and `0` real neighbour pairs outside the three-bit agreement rule.

The shipped test asserts identical borders only for the restricted matching pairs (32 and 644). It does not place a real 16-mask grid.

Fix: make every pair of 16-mask tiles that can be east or south neighbours in a real grid share identical border pixels, including pairs whose cross-side bits differ, or change the acceptance only with a ruling that says those joins may differ. Add a real-grid check that builds 16-mask and 47-mask layouts from neighbour bits and compares the touching borders.

## 4. Rulings on the Five EA Points

None of these is a CEO ruling.

### 4.1 EA ruling A2-1h-R1, one coverage field. Accept, apart from the border consequence in M1.

- One signed-distance field paints every pixel. Coverage uses the output pixel, edges at `0` and `tile - 1`.
- Mask 0 is an island: centre is top, and the whole border is base. Tile 32: `128` border samples base, `0` top, island top pixels `222`. Tile 16: `64` border samples base, island top pixels `48`. Same for 16-mask and 47-mask.
- Masks 15 and 255 are top on every pixel, corners included: `0` mismatches against the sampled top recipe, including the lattice repeat on the last column and row.
- 47-mask inner corner, mask `5` (`N|E`, NE clear), dither 0: the NE corner is base, and the diagonal becomes top just past the skirt. Tile 32 skirt `8`: base through distance `7.07`, top from `8.49`. Tile 16 skirt `4`: base through `2.83`, top from `4.24`. The radius equals the skirt, within the noise offset.
- Bevel 2, dither 0: island top pixels `222` to `218`, removed `4`, and the bevel centre stays top.

### 4.2 Literal borders and the period `tile - 1` lattice. Accept for the pairs it covers; not sufficient for all 16-mask neighbours.

- Noise, dither and material sampling map pixel `tile - 1` to `0`. On a fully connected tile, the right column equals the left column on all 32 rows, which is the repeated sample.
- `autotileBorderSeam` compares the touching edge lines on all channels and fails when delta > 0.
- `src/art/tile-seamless.ts` is not in the diff, so A2-1g-R1 is unchanged.
- Literal identity holds for textured recipes on the restricted matching pairs, and on every real 47-mask neighbour pair in the grids above.
- It does not hold for every real 16-mask neighbour pair. See M1.
- Corners where four top-terrain tiles meet: `37057` checks, `0` corner-pixel disagreements, for 16-mask and 47-mask, tile 32 and tile 16. The four corner pixels agree even where the 16-mask edge line differs.

### 4.3 Matching-pair counts. Counts are correct; coverage of real 16-mask neighbours is not.

- Independent recount: 16-mask east `16` + south `16` = `32`. 47-mask east `322` + south `322` = `644`, over the 47 canonical masks.
- Every restricted pair that the test counts had border delta 0 in the shipped test, and the 47-mask real grids agree.
- Not every real 16-mask neighbour pair is in that set, and the omitted pairs do not have identical borders. See M1.
- Every real 47-mask neighbour pair in the probed grids is in the 644, and those borders are identical.

### 4.4 No schema change. Accept.

- CN-038 section 5 and the DSK contract section 2.5 file `art-autotile` v1: `kind`, `formatVersion: 1`, `id`, `name`, `masks: 16 | 47`, `tile: 16 | 32`, `atlas: { cols, rows }`, `top`, `base` refs, optional `trim`, `bevel 0..2`, `overhang 0..4`, `ditherWidth 0..4` absent `2`, `seed` uint32. Atlas `4x4` or `8x6`. `project-format.md` r48 line 1455 names the kind.
- No `src/types/` or project-format edit. No separate runtime validator exists outside the baker. None is required by this slice: the kind is not referenced by maps in Waves 1–2, and the slice forbids editing `src/types/`. `bakeAutotileDoc` is the runtime check.
- Fields read match the filed schema. Unknown key, wrong kind or version, empty id or name, bad masks or tile, atlas extra key or wrong layout, ref mismatch, unknown ref, bad ref syntax, and out-of-range `ditherWidth`, `bevel`, `overhang`, `seed` or `trim` return `recipeInvalid`. Absent required `bevel`, `overhang` or `seed` is refused. Absent `ditherWidth` uses 2. The document is unchanged after the call.
- `bakeAutotileDoc` takes caller-resolved recipes and refuses a mismatched id or version.

### 4.5 Named EA choices. Accept as named choices, non-blocking.

- The spec names `AUTOTILE_DITHER_WIDTH = 2`. It does not name skirt `8`, noise amplitude `2`, or noise scale `6`. Those are named constants in the module.
- Bevel rounds convex outer corners. Trim with overhang paints a band on the base side: `225` pixels changed, `0` of them were top.
- `firstMat` is not called, and `tile-seamless.ts` is unchanged. Top and base are full recipe bakes through `bakeRecipe`. `$slot` materials resolve from the recipe's own `materials` map. A `topParams` override did not change a recipe that declares no params, which is `bakeRecipe` behaviour, not a first-material pick.
- Only tile 16 and 32 are accepted. Skirt is `8` at 32 and `4` at 16. Half the tile is `16` and `8`, so the skirt does not reach half. Tile 8 and tile 24 are refused. Island borders stay base.

## 5. Other Probes

- `BLOB47_MASKS` matches the CN-038 list, 47 entries. Slot 47 of the 8x6 atlas is unused and fully transparent. Atlas size `256x192`.
- Same inputs bake byte-identical atlases. Input recipes are unchanged.
- Invalid explicit inputs return `recipeInvalid`: non-object, masks, tile, seed, bevel, overhang, dither, trim.

## 6. Build Law

- Added source lines have no animation-frame loop, timer, `Math.random`, clock, `Map` or cache.
- No canvas draw, so UNIT/TILE pipes are not involved.
- Constants are named. Atlas dimensions stay within `RECIPE_MAX_DIM` 256.
- Scope is the new module, one export line, the new test and `FLOOR`.

## 7. Non-Blocking Notes

- `autotileBorderSeam` treats any side other than `"E"` as south. The type only allows `"E" | "S"`.
- `autotileTile` with index `99` returns a transparent `32x32` tile instead of refusing. Not required by the slice.

## 8. Done Means

Size `340`, both `tsc` exit 0, `npm run green` `1708/1708` with `FLOOR 1708`, targeted tests pass, b2s `37 ok` `SMOKE PASS` three times, v1 goldens unchanged, 7/7 pins unchanged. The acceptance gap in M1 remains.
