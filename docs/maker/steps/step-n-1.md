# Step N-1 — Neon and night palette ramps

- **Step:** Phase 1c.4, Step N-1 (r1, ChatA only) — Non-UI. Data only. Tier 1 step 1 of the combat-first order (`docs/maker/phase-1c4-combat-first-order.md` line 29). A2-1m2 merged as PR #254, and A2-1m is closed on this base. Kit v2 reworks the first N-1 kit by giving `hits` in `tests/art/n-1-ramps.test.ts` an explicit `number[]` type.
- **Branch:** `step/n-1-r1-chatA` (never push to `main`).
- **Base:** `origin/main` `ad003877813a472fa7d61fafbd44a3a0fcde0260` (or the docs-only commit that added `docs/maker/steps/step-n-1.md`; find it with `git log -1 --format=%H origin/main -- docs/maker/steps/step-n-1.md`). At kit time that lookup is empty because the guide is not on main yet. This commit records the A2-1m2 post-merge result: it updates the A2-1m and A2-1m2 entries of `docs/maker/phase-1c4-checklist.md` and adds `docs/qa/step-a2-1m2-r1-post-merge.md`. It includes project-format r53 and the signed-off N-1 memo. `tests/FLOOR` is 1828.
- **Expected trial tree:** `faea835a258eeafed4119dd67593674a40aab034` on `ad003877` (`tests/FLOOR` `1828` -> `1833`).
- **Environment:** `export TMPDIR=/tmp`
- **Step size:** 167 changed lines (+156 −11), within the <= 350 target and <= 400 hard cap. Without the 1-line test fixture, the G7 count is 166 changed lines.
- **Hand-back:** `handback/step-n-1/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.

## Specification

`docs/maker/phase-1c4-slice-plan.md` line 53, row N-1, quoted word for word:

> | N-1 | N-1 | Non-UI. Data only. Neon and night palette ramps (EA ruling NEON-R1): add `neon_cyan`, `neon_magenta`, `neon_amber`, `neon_lime`, `asphalt_night`, `indigo_robe` and `teal` (PPL-R6) to `src/art/palette.json` (read by `src/art/palette.ts`) and the matching `tools/art-bake/palette.json` (read by `tools/art-bake/palette.ts` and `tools/play-stage/looks.ts`). Both keep their existing formatting. The kit pins the Neon colours from the UX Neon study, and pins `indigo_robe` and `teal` to the final stops DSK sets in its CN; the builder must have those final stops before starting. The listed `indigo_robe` and `teal` stops (#2a2158, #372a6c, #3a2c70, #3d2f7a, #4a3a8f for `indigo_robe`; #33504a, #44685f for `teal`) are confirmed by the CEO (via CoS); the stops stay provisional until DSK CN. This is a data edit in `src/art`. Done means: all 7 ramps are present in both palette files, including `indigo_robe` and `teal`, whose stops exactly match the final values in DSK's CN, both files parse to the same content, and the ramp-count assertion in `tests/art/re1a-bake-core.test.ts` goes from 38 to 45; every existing ramp is byte-identical in each file; the goldens and bakes remain byte-identical; a test fixture that uses each new ramp bakes with those colours and passes lint (no `paletteLock` failure), and a colour outside the palette still fails `paletteLock`. Done means, with the new keys or ops absent: all v1 goldens, the existing FO-1 golden set, all 24 BG-1a bakes and the demo-map bakes stay byte-identical. Gate: the full A2-1k gate (demo-map bakes byte-identical, b2s smoke gives 37 ok with check 11 at 0 resizes, and the frame path is unchanged); if any of those proofs fails, or the slice changes drawn play-stage pixels or the play-stage frame path, LOCKED gated phone rows (`docs/maker/master-plan-2026-12-23.md` lines 33–38; portrait only; S21 Ultra Chrome and Red Magic 9 Pro Game Space stock-Browser WebView, p95 ≤ 8.3 ms, dropped ≤ 1%, probe p50 ≤ 2.0 ms, setup frames excluding context init and the first graded frame ≤ 8.0 ms, at most 1 rerun; Red Magic 9 Pro Chrome report-only) are required. Visual check of all seven new ramps and a fixture sprite using them at 390×844 and 360×800 against the CEO's Neon city reference GIF (the matching crop in the UX Neon study). Evidence for every visual check in this entry: decoded-pixel comparison of all seven ramp swatches and the baked fixture, and an existing Fantasy sprite before and after; DOM bounding boxes for all seven ramp swatches and the fixture sprite in the Sketchbook preview; and screenshots at 390×844 and 360×800. About 60–120 counted lines, including tests; target ≤350, hard cap 400; if over 400, split into N-1a (palette data) and N-1b (remaining tests and checks). | DSK's CN decision (NEON-R1), and that CN landed if DSK requires one; the final `indigo_robe` and `teal` stops from DSK, recorded before the kit starts |

Specs, all on main at the base:

- `docs/maker/phase-1c4-slice-plan.md` line 53 (N-1), and notes 32 (NEON-R1), 43 (PPL-R6), 55, 56 and 70.
- `docs/maker/n-1-ramps-decision.md` (DSK decision memo, EA rulings N1-R1 and N1-R2; the §2 table is the source of truth).
- `docs/maker/data/project-format.md` r53 (introduced in r52), §6.10.1.
- `handoff/dsk-rulings/2026-11-28-art1-palette-addendum.md` §A1 (strict luma, no pure black or white).
- `docs/qa/step-phase-1c5-formats-review.md`, `docs/qa/step-phase-1c5-formats-review-v2.md` and `docs/qa/step-phase-1c5-formats-v3-review.md`.
- `docs/maker/phase-1c4-checklist.md` line 32 (N-1).
- `docs/maker/phase-1c4-combat-first-order.md` line 29.
- `docs/maker/master-plan-2026-12-23.md` lines 33–38 (phone rows, only if the A2-1k gate fails).

Ruling applied: **EA ruling N1-R2, signed off by UX**, recorded on main in project-format r53 and `docs/maker/n-1-ramps-decision.md`. `neon_cyan` has 6 steps: `#4fd8f0` is inserted between `#1ea8c8` and `#48f4ff`. There are 34 stops across the 7 new ramps. No CN is needed (EA N1-R1). The plan row above is quoted from the base; a separate docs-only patch updates its stale sign-off wording in place, keeping the plan at 400 lines.

## Goal

Append seven ramps immediately after `chimney` to `src/art/palette.json`, `tools/art-bake/palette.json` and `RECIPE_V2_RAMPS` in `src/types/art-recipe-v2-grammar.ts`, in this order. Indices are 0-based: `grass` = 0, `chimney` = 37, new ramps 38–44, 45 ramps in total.

| Index | Ramp | Steps | Hex stops (dark -> light) | Rec.709 integer luma |
| --- | --- | --- | --- | --- |
| 38 | `neon_cyan` | 6 | `#0b2238`, `#125070`, `#1ea8c8`, `#4fd8f0`, `#48f4ff`, `#e8fdff` | 31 < 69 < 141 < 189 < 208 < 249 |
| 39 | `neon_magenta` | 5 | `#2c0a2a`, `#661258`, `#b81e8c`, `#ff2ec4`, `#ffd6f4` | 20 < 41 < 71 < 101 < 225 |
| 40 | `neon_amber` | 5 | `#2e1406`, `#6a2e0c`, `#b85c14`, `#ff9e24`, `#fff0c4` | 25 < 56 < 106 < 170 < 240 |
| 41 | `neon_lime` | 5 | `#0e2810`, `#1e5a1e`, `#46a828`, `#88f438`, `#e8ffc4` | 33 < 73 < 138 < 207 < 246 |
| 42 | `asphalt_night` | 6 | `#12141e`, `#1c2030`, `#282e42`, `#384058`, `#4c5670`, `#687490` | 20 < 32 < 46 < 64 < 86 < 115 |
| 43 | `indigo_robe` | 5 | `#2a2158`, `#372a6c`, `#3a2c70`, `#3d2f7a`, `#4a3a8f` | 39 < 50 < 52 < 55 < 68 |
| 44 | `teal` | 2 | `#33504a`, `#44685f` | 73 < 96 |

- Keep each file's existing formatting: `src/art/palette.json` is one minified line, `tools/art-bake/palette.json` has one ramp per line. Both parse to the same content.
- Every ramp's rounded Rec.709 integer luma, `round(0.2126*R + 0.7152*G + 0.0722*B)`, rises strictly from dark to light. No pure `#000000` or `#ffffff`.
- The existing 38 ramps stay byte-identical. `outlineBy` and `bias` stay unchanged.
- Defaults: this step adds no default and no document field. New ramps use the existing default tinted outline (`PALETTE.outline`, mix `rampWeight` 0.45 and `colourWeight` 0.55) when `finish.outline` is `"tinted"`. Existing defaults stay unchanged: `FINISH_DEFAULTS` = { `selout`: false, `dither`: `"none"`, `outline`: `"tinted"`, `holes`: `"fill"`, `autoStep`: -1, `noBias`: 0, `clear`: 0 }; `OP_EDGE_DEFAULTS` = { `outline`: true, `selout`: true }. Tests use the named constants `SEED` 0 and `TILE` 32.
- No new schema field, op, cap or validator message beyond r53 §6.10.1. No version bump and no migration: `tile-project` v6, `map` v5, `stage` v2, `art-recipe` `formatVersion` 2.
- Both readers, `readRecipeDoc` (`src/project/read/recipe.ts`) and `validateArtRecipe` (`src/art/recipe-validate.ts`), accept the seven new names. Readers built before N-1 reject them with `recipeInvalid`: `unknown ramp "<name>"`. An unknown name still gives the same message after N-1.
- Later recipes: under N1-R2 the Arbiter visor colour `#48f4ff` is `neon_cyan` step 4 (0-based), not step 3 as it would have been in the proposed 5-step ramp.

## Done means

1. All seven ramps are present in both palette files and `RECIPE_V2_RAMPS`, in the order and with the stops above. Both palette files parse to the same content. The ramp-count assertions in `tests/art/re1a-bake-core.test.ts`, `tests/tools/art1a-bake.test.ts`, `tests/tools/art1b1-shade-core.test.ts` and `tests/tools/sb-1b2b-palette-part-b.test.ts` go from 38 to 45.
2. A test checks strict dark-to-light luma for every ramp in both palette files.
3. Every existing ramp is byte-identical in each palette file. All 31 existing recipes (4 in `data/recipes`, 3 in the demo template, 24 BG-1a fixtures) bake byte-identically at 32 and 48 px. v1 moss-crate `5c8bbaec…`, CRATE_32 `99ef690d…`, CRATE_48 `97047142…`, A2-1c lifted v2, the FO-1 golden set and the demo-map bakes stay byte-identical.
4. The fixture `tests/fixtures/n-1/neon-ramps.json` uses every stop of each new ramp, bakes with those colours and passes lint (score 100, `paletteLock` pass). A colour outside the palette still fails `paletteLock`.
5. Both readers accept every new ramp without rewriting the stored document, and reject an unknown ramp with `unknown ramp "<name>"`.
6. All gates pass: `npm run green` (`FLOOR 1833`), `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0, b2s 37 ok, f4b1 14 ok, and the A2-1k gate. The 7 permanent pins stay unchanged. Phone rows only if the A2-1k gate fails.
7. Visual evidence at 390×844 and 360×800 is in the kit: Sketchbook screenshots, DOM bounding boxes and decoded-pixel comparisons for the seven swatches and the fixture, the Fantasy sprite before and after, and a comparison against the CEO's Neon city reference GIF.

## Out of scope

- `steppedHalo` (N-2), motion, weather, Neon decor and character ports.
- The additional effect colours listed in plan note 70.
- Any lint, Sketchbook UI or reader logic change.
- Docs, shipped data recipes, goldens, play-stage frame or render modules, and the 7 permanent pins.

## Files

| File | Action | Base blob SHA (`ad003877`) | Trial blob SHA |
| --- | --- | --- | --- |
| `src/art/palette.json` | edit (+1 −1), append 7 ramps | `de27468ef3e1a36cf17943cc5b727519bc8d3a70` | `bfd10bf9029ec9a94ed5ac4c4ce056827655d529` |
| `src/types/art-recipe-v2-grammar.ts` | edit (+1 −1), append 7 names and step counts to `RECIPE_V2_RAMPS` | `954929a56d508c361d04b07809f5609fc033ce8f` | `3c639989c442311606c49574b6fd51eee61203f7` |
| `tests/FLOOR` | edit (+1 −1), 1828 -> 1833 | `a4a445d2a558c6292152a195d2ada75809fa1cff` | `12ac2f5ef1f1b1eced732b35165fb748c97bd8c6` |
| `tests/art/n-1-ramps.test.ts` | new (+137 −0), 5 tests | — | `853e0d7d0bb11323cfa9a784b5f1fba095b5315c` |
| `tests/art/re1a-bake-core.test.ts` | edit (+1 −1), ramp count 38 -> 45 | `0455112c8270cd10036ba095812f8555386adf4b` | `f72844ee3ed15f7cd01b26dee407d261ccacfbd7` |
| `tests/fixtures/n-1/neon-ramps.json` | new (+1 −0), uses all 34 new stops | — | `95e5523e23f22b6154d3842c3cc5dc0d40ef4a12` |
| `tests/tools/art1a-bake.test.ts` | edit (+1 −1), ramp count 38 -> 45 | `db66563b12d49cc7b7b4839ef298dd58e2b1331f` | `68f53a435faee233d1d0832e13f7d11674a48cbd` |
| `tests/tools/art1b1-shade-core.test.ts` | edit (+1 −1), ramp count 38 -> 45 | `3567899bbcdbd70e66aa2443e54c922567b134b0` | `8d38a860c5d25cd83326724fb269384aa7224491` |
| `tests/tools/sb-1b2b-palette-part-b.test.ts` | edit (+4 −4), ramp count 38 -> 45 | `b1541ede380371f92e897caeeecf49d4bff3bb2d` | `83a9b7c0a76cc62b386eb4e575fa105b27bdfa26` |
| `tools/art-bake/palette.json` | edit (+8 −1), append 7 ramps | `e2f2fb73559048deda5657733e33d314b1ad4bcf` | `61e14b76fc939f497f3f354d27336d9621fee3b1` |

## Architectural & style rules

- Rule 8: one statement per line. No `kind ===` (P2). `exactOptionalPropertyTypes` is on.
- Named defaults (Law 12), including in tests. Stored data is never rewritten (Law 10). Bounded memory (Law 13): seven fixed ramps, 34 stops.
- Keep `src/art` mode-blind. Nothing game-specific in `src/core` or `src/sim`. v1 goldens unchanged.
- No trailing blank line at EOF.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Trial gate results

All gates ran sequentially under the test lock on this v2 trial, on `ad003877`, with `TMPDIR=/tmp`. The gated tree is the expected trial tree above.

- Full `npm run green`, as defined in `package.json`, including both type checks: exit 0; 1833 pass / 0 fail; `FLOOR 1833`; lint, dependency, state and law checks pass; check:diff findings 0.
- Root `npx tsc --noEmit`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0; 433 modules, 1457 dependencies, 0 violations.
- b2s: exit 0; 37 ok, SMOKE PASS; check 11 at 0 resizes at 390 and 360.
- f4b1: exit 0; 14 ok, SMOKE PASS.
- A2-1k gate: exit 0. Demo-map bakes from `objectsWithRecipes` on `data/templates/demo.tileproj` are byte-identical before and after. b2s check 11 stays at 0 resizes. No play-stage frame or render module changes. No phone rows are required.
- 7/7 permanent pins unchanged.
- Byte comparisons against a clean `ad003877` clone: all 31 existing recipes at 32 and 48 px (62 bakes), exit 0; the golden dump of moss-crate v1, lifted v2, `data/recipes/`, all 24 BG-1a fixtures, the pelican and explicit `"tinted"`/`"ink"` bakes (100 lines), exit 0; demo-map bakes, exit 0. All are byte-identical. The readers on the clean base reject the fixture with `unknown ramp "neon_cyan"`.

## Reference pixel measurements (trial build)

The trial served a separate build of the maker. Only that build's demo template contained the test fixture, added so Sketchbook could open it; the builder diff does not add the fixture to any shipped project.

| Sketchbook element | 390×844: x, y, width × height (CSS px) | 360×800: x, y, width × height (CSS px) | Decoded pixels |
| --- | --- | --- | --- |
| `neon_cyan` | 25, 607, 338 × 34 | 25, 563, 308 × 34 | All stops match |
| `neon_magenta` | 25, 645, 338 × 34 | 25, 601, 308 × 34 | All stops match |
| `neon_amber` | 25, 683, 338 × 34 | 25, 639, 308 × 34 | All stops match |
| `neon_lime` | 25, 721, 338 × 34 | 25, 677, 308 × 34 | All stops match |
| `asphalt_night` | 25, 721, 338 × 34 | 25, 677, 308 × 34 | All stops match |
| `indigo_robe` | 25, 721, 338 × 34 | 25, 677, 308 × 34 | All stops match |
| `teal` | 25, 721, 338 × 34 | 25, 677, 308 × 34 | All stops match |
| Fixture `neon-ramps@1` | 127, 378.5, 136 × 88 | 112, 356.5, 136 × 88 | All 34 stops present; 0 / 0 px differ from the bake |
| Fantasy `stone-lantern@2` | 149, 362.5, 92 × 120 | 134, 340.5, 92 × 120 | Before and after identical at both sizes: yes; 0 / 0 px differ from the bake |

The locked palette list scrolls inside Sketchbook, so each ramp row was scrolled into view before measuring. Full swatch boxes and colours are in `sketchbook-dom.json`.

Screenshots: `sketchbook-<size>-fixture.png`, `sketchbook-<size>-palette.png`, `sketchbook-<size>-palette-end.png` and `sketchbook-<size>-fantasy-before.png` / `sketchbook-<size>-fantasy-after.png`.
Comparison sheets at both sizes, `n-1-compare-390x844.png` and `n-1-compare-360x800.png`, show all seven ramps, the fixture, the Fantasy sprite and the CEO's Neon city reference.
Lint of the fixture: score 100, all checks pass.

## Gates & hand-back

Run with `export TMPDIR=/tmp`:

1. `npx depcruise --config .dependency-cruiser.cjs src tools` (exits 0)
2. `npx tsc --noEmit -p tsconfig.json && npx tsc -p tools/tsconfig.json --noEmit` (exit 0)
3. `npm run green` (`1833 pass / 0 fail`, `FLOOR 1833`, `check:diff 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`)
4. `node --test tests/art/n-1-ramps.test.ts tests/art/re1a-bake-core.test.ts tests/tools/art1a-bake.test.ts tests/tools/art1b1-shade-core.test.ts tests/tools/sb-1b2b-palette-part-b.test.ts tests/recipe-parity.test.ts`
5. Sequential smokes: b2s (37 ok `SMOKE PASS`, check 11 at 0 resizes) and f4b1 (14 ok `SMOKE PASS`).
6. A2-1k gate: demo-map bakes byte-identical, b2s check 11 at 0 resizes, frame path unchanged.
7. `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-n-1.md)"` (<= 400 cap, target <= 350).
8. Commit `handback/step-n-1/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt` on `step/n-1-r1-chatA`.

## Reference diff

```diff
diff --git a/src/art/palette.json b/src/art/palette.json
index de27468..bfd10bf 100644
--- a/src/art/palette.json
+++ b/src/art/palette.json
@@ -1 +1 @@
-{"style":"B r6b (CEO 2026-11-27 20:14 and 20:16 London; docs/maker/art-style.md)","outline":{"colour":"#2a1630","rampWeight":0.45,"colourWeight":0.55},"outlineBy":{"leaf":"#1a1628"},"rim":0.16,"bias":{"steel":-0.16,"stone":-0.1},"ramps":{"grass":["#1f2c2c","#283e2a","#365226","#486624","#5e7a26","#7a8a2c","#9c9a34","#c4aa4a"],"leaf":["#0e1824","#12282c","#173a2e","#204e26","#30621f","#477822","#64902a","#8ea832","#c8c04a"],"bark":["#2a1828","#4a2a2a","#6a3e2c","#8a5634","#a8703e"],"dirt":["#4a3018","#6e4b28","#906338","#ad7d48","#c2925a","#d6ad78"],"bank":["#20160e","#3a2716","#5a3d22","#7a5532","#94704a"],"water":["#0c2234","#0f3048","#14405c","#18506e","#226482","#3a7e9a","#76b0c4"],"roof_red":["#3e180f","#5e2416","#83321c","#a44426","#c05632","#d97044","#ec9660"],"roof_slate":["#1c1f2a","#2a2e3c","#3a3e4e","#4c5062","#5f6477","#767c90","#9aa0b2"],"roof_wood":["#2c1a0e","#432a17","#5c3b22","#764e2e","#8f633c","#a97b4f","#c49a6a"],"wall":["#4a3a28","#7c6648","#a89070","#cdb894","#e4d3ae","#f2e6c6"],"timber":["#1e130a","#352214","#4e331e","#6a4a2c","#86633c"],"glass":["#141a24","#1f2a3a","#2e4258","#5a7a96","#a4c2d8"],"door":["#261609","#3e2512","#5a381c","#764d29","#8e6336"],"stone":["#26262a","#3c3c42","#56565c","#717176","#8e8e92","#adadb0"],"crate":["#2e1c0e","#4e3219","#6e4924","#8e6232","#ab7c44","#c69a60"],"barrel":["#2a180c","#46291a","#664024","#86582f","#a5713e","#bf8e58"],"fence":["#24160c","#3e2716","#5c3c21","#7a532f","#97693c","#b4844e"],"iron":["#16141f","#262638","#3a3c52","#56596e"],"glow":["#c88a2a","#f2c45a","#fff2b0"],"steel":["#1c1a2e","#2e3048","#454b68","#5f6886","#8089a2","#a8b0c0","#dcd8d0"],"leather":["#2c1a0e","#4a2e18","#6c4626","#8a5e34"],"plume":["#5a1420","#962030","#cc3a34","#f06a44"],"team_blue":["#0e1e4e","#18327a","#2448a6","#3a66c8","#5e8ae0"],"team_red":["#4a0c10","#7a1418","#a82422","#d03a2e","#ec6248"],"gold":["#7a5410","#b8861e","#e6b832","#fae070"],"shirt_green":["#14301a","#1e4a24","#2c6630","#3e8240","#5aa052"],"shirt_red":["#3a140c","#5e2214","#86341e","#a8482a","#c4663c"],"pants":["#1e140c","#33231a","#4a3626","#614a36"],"skin":["#5a3220","#8a5236","#b8784e","#dca070","#f2c294"],"hair":["#1a0e08","#3a2212","#5a3820","#7a522e"],"straw":["#6a4e1e","#9a7632","#c6a04c","#e2c26e","#f4e0a0"],"fl_pink":["#e86a9a"],"fl_purple":["#9a6ad8"],"fl_white":["#f2eef0"],"petal_pink":["#b0406a","#e86a9a","#f6b0c8"],"petal_purple":["#6a46a8","#9a6ad8","#c8aef2"],"steel8":["#18161f","#2c2c3a","#454857","#646876","#878b97","#acb0b9","#d7d9dd","#fbf8f0"],"chimney":["#26232a","#3d393f","#585459","#737073","#8f8b8c","#aca7a4","#cdc7be","#e6e0d3"]}}
+{"style":"B r6b (CEO 2026-11-27 20:14 and 20:16 London; docs/maker/art-style.md)","outline":{"colour":"#2a1630","rampWeight":0.45,"colourWeight":0.55},"outlineBy":{"leaf":"#1a1628"},"rim":0.16,"bias":{"steel":-0.16,"stone":-0.1},"ramps":{"grass":["#1f2c2c","#283e2a","#365226","#486624","#5e7a26","#7a8a2c","#9c9a34","#c4aa4a"],"leaf":["#0e1824","#12282c","#173a2e","#204e26","#30621f","#477822","#64902a","#8ea832","#c8c04a"],"bark":["#2a1828","#4a2a2a","#6a3e2c","#8a5634","#a8703e"],"dirt":["#4a3018","#6e4b28","#906338","#ad7d48","#c2925a","#d6ad78"],"bank":["#20160e","#3a2716","#5a3d22","#7a5532","#94704a"],"water":["#0c2234","#0f3048","#14405c","#18506e","#226482","#3a7e9a","#76b0c4"],"roof_red":["#3e180f","#5e2416","#83321c","#a44426","#c05632","#d97044","#ec9660"],"roof_slate":["#1c1f2a","#2a2e3c","#3a3e4e","#4c5062","#5f6477","#767c90","#9aa0b2"],"roof_wood":["#2c1a0e","#432a17","#5c3b22","#764e2e","#8f633c","#a97b4f","#c49a6a"],"wall":["#4a3a28","#7c6648","#a89070","#cdb894","#e4d3ae","#f2e6c6"],"timber":["#1e130a","#352214","#4e331e","#6a4a2c","#86633c"],"glass":["#141a24","#1f2a3a","#2e4258","#5a7a96","#a4c2d8"],"door":["#261609","#3e2512","#5a381c","#764d29","#8e6336"],"stone":["#26262a","#3c3c42","#56565c","#717176","#8e8e92","#adadb0"],"crate":["#2e1c0e","#4e3219","#6e4924","#8e6232","#ab7c44","#c69a60"],"barrel":["#2a180c","#46291a","#664024","#86582f","#a5713e","#bf8e58"],"fence":["#24160c","#3e2716","#5c3c21","#7a532f","#97693c","#b4844e"],"iron":["#16141f","#262638","#3a3c52","#56596e"],"glow":["#c88a2a","#f2c45a","#fff2b0"],"steel":["#1c1a2e","#2e3048","#454b68","#5f6886","#8089a2","#a8b0c0","#dcd8d0"],"leather":["#2c1a0e","#4a2e18","#6c4626","#8a5e34"],"plume":["#5a1420","#962030","#cc3a34","#f06a44"],"team_blue":["#0e1e4e","#18327a","#2448a6","#3a66c8","#5e8ae0"],"team_red":["#4a0c10","#7a1418","#a82422","#d03a2e","#ec6248"],"gold":["#7a5410","#b8861e","#e6b832","#fae070"],"shirt_green":["#14301a","#1e4a24","#2c6630","#3e8240","#5aa052"],"shirt_red":["#3a140c","#5e2214","#86341e","#a8482a","#c4663c"],"pants":["#1e140c","#33231a","#4a3626","#614a36"],"skin":["#5a3220","#8a5236","#b8784e","#dca070","#f2c294"],"hair":["#1a0e08","#3a2212","#5a3820","#7a522e"],"straw":["#6a4e1e","#9a7632","#c6a04c","#e2c26e","#f4e0a0"],"fl_pink":["#e86a9a"],"fl_purple":["#9a6ad8"],"fl_white":["#f2eef0"],"petal_pink":["#b0406a","#e86a9a","#f6b0c8"],"petal_purple":["#6a46a8","#9a6ad8","#c8aef2"],"steel8":["#18161f","#2c2c3a","#454857","#646876","#878b97","#acb0b9","#d7d9dd","#fbf8f0"],"chimney":["#26232a","#3d393f","#585459","#737073","#8f8b8c","#aca7a4","#cdc7be","#e6e0d3"],"neon_cyan":["#0b2238","#125070","#1ea8c8","#4fd8f0","#48f4ff","#e8fdff"],"neon_magenta":["#2c0a2a","#661258","#b81e8c","#ff2ec4","#ffd6f4"],"neon_amber":["#2e1406","#6a2e0c","#b85c14","#ff9e24","#fff0c4"],"neon_lime":["#0e2810","#1e5a1e","#46a828","#88f438","#e8ffc4"],"asphalt_night":["#12141e","#1c2030","#282e42","#384058","#4c5670","#687490"],"indigo_robe":["#2a2158","#372a6c","#3a2c70","#3d2f7a","#4a3a8f"],"teal":["#33504a","#44685f"]}}
diff --git a/src/types/art-recipe-v2-grammar.ts b/src/types/art-recipe-v2-grammar.ts
index 954929a..3c63998 100644
--- a/src/types/art-recipe-v2-grammar.ts
+++ b/src/types/art-recipe-v2-grammar.ts
@@ -3,7 +3,7 @@ export type RecipeV2Fail = { readonly ok: false; readonly code: "recipeInvalid"
 const ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
 const SLOT_RE = /^[a-z][a-z0-9_]{0,23}$/, NAME_RE = /^[a-z][a-z0-9_-]{0,31}$/, SOCKET_RE = /^[a-z][A-Za-z0-9_]{0,31}$/;
 const MAX_DIM = 256, MAX_OPS = 256, MAX_PARAMS = 16, MAX_BYTES = 65536, MAX_SLOTS = 16, MAX_LAYERS = 16, MAX_SOCKETS = 32, MAX_NODES = 16, MAX_DEPTH = 4, MAX_SHIFT = 4, AT_LIMIT = 256;
-export const RECIPE_V2_RAMPS: Readonly<Record<string, number>> = { grass: 8, leaf: 9, bark: 5, dirt: 6, bank: 5, water: 7, roof_red: 7, roof_slate: 7, roof_wood: 7, wall: 6, timber: 5, glass: 5, door: 5, stone: 6, crate: 6, barrel: 6, fence: 6, iron: 4, glow: 3, steel: 7, leather: 4, plume: 4, team_blue: 5, team_red: 5, gold: 4, shirt_green: 5, shirt_red: 5, pants: 4, skin: 5, hair: 4, straw: 5, fl_pink: 1, fl_purple: 1, fl_white: 1, petal_pink: 3, petal_purple: 3, steel8: 8, chimney: 8 };
+export const RECIPE_V2_RAMPS: Readonly<Record<string, number>> = { grass: 8, leaf: 9, bark: 5, dirt: 6, bank: 5, water: 7, roof_red: 7, roof_slate: 7, roof_wood: 7, wall: 6, timber: 5, glass: 5, door: 5, stone: 6, crate: 6, barrel: 6, fence: 6, iron: 4, glow: 3, steel: 7, leather: 4, plume: 4, team_blue: 5, team_red: 5, gold: 4, shirt_green: 5, shirt_red: 5, pants: 4, skin: 5, hair: 4, straw: 5, fl_pink: 1, fl_purple: 1, fl_white: 1, petal_pink: 3, petal_purple: 3, steel8: 8, chimney: 8, neon_cyan: 6, neon_magenta: 5, neon_amber: 5, neon_lime: 5, asphalt_night: 6, indigo_robe: 5, teal: 2 };
 export const RECIPE_V2_BODY_BASES: readonly string[] = ["arbiter-v2b@1", "v2b-broad@1", "v2b-agile@1", "v2b-sidewalk@1"];
 const BASE_TARGETS: readonly string[] = ["ground_pivot", "headTop", "head", "eyes", "chest", "torso", "hand_L", "hand_R", "shoulder_L", "shoulder_R", "back", "belt", "pelvis", "feet", "hair", "face", "arm_L", "arm_R", "legs"];
 const BASE_IDS: readonly string[] = ["crate"];
diff --git a/tests/FLOOR b/tests/FLOOR
index a4a445d..12ac2f5 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1828
+1833
diff --git a/tests/art/n-1-ramps.test.ts b/tests/art/n-1-ramps.test.ts
new file mode 100644
index 0000000..853e0d7
--- /dev/null
+++ b/tests/art/n-1-ramps.test.ts
@@ -0,0 +1,137 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync, readdirSync } from "node:fs";
+import { test } from "node:test";
+import { bakeBase, bakeRecipe, bakeRecipeInspect, colourise, lintRecipe, PALETTE, paletteLockPixels, rgb } from "../../src/art/index.ts";
+import { validateArtRecipe } from "../../src/art/recipe-validate.ts";
+import { readRecipeDoc } from "../../src/project/read/recipe.ts";
+import { RECIPE_V2_RAMPS } from "../../src/types/art-recipe-v2-grammar.ts";
+type Doc = Record<string, unknown>;
+type PaletteFile = { ramps: Record<string, string[]> };
+const root = new URL("../../", import.meta.url);
+const text = (p: string): string => readFileSync(new URL(p, root), "utf8");
+const sha = (b: Uint8Array | string): string => createHash("sha256").update(b).digest("hex");
+const NEW_RAMPS: Readonly<Record<string, readonly string[]>> = {
+  neon_cyan: ["#0b2238", "#125070", "#1ea8c8", "#4fd8f0", "#48f4ff", "#e8fdff"],
+  neon_magenta: ["#2c0a2a", "#661258", "#b81e8c", "#ff2ec4", "#ffd6f4"],
+  neon_amber: ["#2e1406", "#6a2e0c", "#b85c14", "#ff9e24", "#fff0c4"],
+  neon_lime: ["#0e2810", "#1e5a1e", "#46a828", "#88f438", "#e8ffc4"],
+  asphalt_night: ["#12141e", "#1c2030", "#282e42", "#384058", "#4c5670", "#687490"],
+  indigo_robe: ["#2a2158", "#372a6c", "#3a2c70", "#3d2f7a", "#4a3a8f"],
+  teal: ["#33504a", "#44685f"],
+};
+const OLD_COUNT = 38, NEW_COUNT = 45, RECIPE_COUNT = 31, SEED = 0, TILE = 32, STRIDE = 4, ALPHA = 3, CLEAR = 0, ONE = 1, NO_OP = -1;
+const LUMA = { r: 0.2126, g: 0.7152, b: 0.0722 } as const;
+const FILES = [
+  { p: "src/art/palette.json", end: ',"neon_cyan":[', close: "}}\n", sha: "cd9006188b21ba6372f0b491cbbcba424b4245b65346531f1920771bfbc8e691" },
+  { p: "tools/art-bake/palette.json", end: ',\n    "neon_cyan": [', close: "\n  }\n}\n", sha: "da5ff0aeace540b1a6df9c3211ca9f2a15cd2047ebd922e692aceaba067b4f6b" },
+] as const;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const CRATE_32_SHA = "99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88";
+const CRATE_48_SHA = "97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984";
+const RECIPES_SHA = "9e22cbae5b10872545dd3522a22ddfbc2745606dac0b5b810e70f128fc1fe7d2";
+const DIRS = ["data/recipes", "data/templates/demo.tileproj/recipes", "tests/fixtures/bg-1a/hardened", "tests/fixtures/bg-1a/naive"];
+const tiles = [32, 48] as const;
+const fixture = (): Doc => JSON.parse(text("tests/fixtures/n-1/neon-ramps.json")) as Doc;
+const palette = (p: string): PaletteFile => JSON.parse(text(p)) as PaletteFile;
+
+test("N-1 ramps: seven ramps are appended at 0-based indices 38 to 44 in both palettes and the recipe grammar", () => {
+  assert.deepEqual(JSON.parse(text(FILES[0].p)), JSON.parse(text(FILES[1].p)));
+  assert.deepEqual(Object.entries(PALETTE.ramps).slice(OLD_COUNT), Object.entries(NEW_RAMPS));
+  assert.equal(Object.keys(PALETTE.ramps).length, NEW_COUNT);
+  assert.deepEqual(Object.entries(RECIPE_V2_RAMPS), Object.entries(PALETTE.ramps).map(([name, stops]) => [name, stops.length]));
+  assert.equal(Object.keys(PALETTE.ramps)[OLD_COUNT - ONE], "chimney");
+});
+
+test("N-1 luma: every ramp in both palettes rises strictly dark to light, with no pure black or white", () => {
+  for (const f of FILES) {
+    for (const [name, stops] of Object.entries(palette(f.p).ramps)) {
+      const ys = stops.map((hex) => {
+        assert.equal(hex !== "#000000" && hex !== "#ffffff", true, name + " " + hex);
+        const [r, g, b] = rgb(hex);
+        return Math.round(LUMA.r * r + LUMA.g * g + LUMA.b * b);
+      });
+      for (let i = ONE; i < ys.length; i++) {
+        assert.equal((ys[i] ?? CLEAR) > (ys[i - ONE] ?? CLEAR), true, f.p + " " + name + " step " + String(i));
+      }
+    }
+  }
+});
+
+test("N-1 preserved: the existing 38 ramps and everything else in both palette files stay byte-identical", () => {
+  for (const f of FILES) {
+    const s = text(f.p), at = s.indexOf(f.end);
+    assert.equal(at > NO_OP, true, f.p);
+    assert.equal(sha(s.slice(CLEAR, at) + f.close), f.sha, f.p);
+  }
+});
+
+test("N-1 goldens: all 31 existing recipes, moss-crate, lifted moss-crate and CRATE_32/48 stay byte-identical", () => {
+  const h = createHash("sha256");
+  let count = 0;
+  for (const dir of DIRS) {
+    for (const f of readdirSync(new URL(dir, root)).filter((n) => n.endsWith(".json")).sort()) {
+      const p = dir + "/" + f, d: unknown = JSON.parse(text(p));
+      count += ONE;
+      for (const tile of tiles) {
+        const b = bakeRecipe(d, undefined, SEED, tile);
+        assert.equal(b.ok, true, p + " " + JSON.stringify(b));
+        if (b.ok) {
+          h.update(p + " " + String(tile) + " ");
+          h.update(b.baked.rgba);
+          h.update(JSON.stringify([b.baked.w, b.baked.h, b.baked.foot, b.baked.k, b.baked.shadow, b.baked.warnings]));
+        }
+      }
+    }
+  }
+  assert.equal(count, RECIPE_COUNT);
+  const digest = h.digest("hex");
+  assert.equal(digest, RECIPES_SHA);
+  const moss = JSON.parse(text("data/recipes/moss-crate@1.json")) as Doc;
+  for (const d of [moss, { ...moss, formatVersion: 2 }]) {
+    const b = bakeRecipe(d, undefined, SEED, TILE);
+    assert.equal(b.ok ? sha(b.baked.rgba) : b.reason, MOSS_SHA);
+  }
+  assert.equal(sha(colourise(bakeBase("crate", 32).sprite)), CRATE_32_SHA);
+  assert.equal(sha(colourise(bakeBase("crate", 48).sprite)), CRATE_48_SHA);
+});
+
+test("N-1 fixture: both readers accept every new ramp, the fixture bakes every stop, passes lint, and off-palette colour fails paletteLock", () => {
+  const d = fixture(), before = JSON.stringify(d);
+  assert.equal(readRecipeDoc(d).ok, true);
+  assert.equal(validateArtRecipe(d).ok, true);
+  assert.equal(JSON.stringify(d), before);
+  const seen = bakeRecipeInspect(d, undefined, SEED, TILE);
+  assert.equal(seen.ok, true, JSON.stringify(seen));
+  if (!seen.ok) {
+    return;
+  }
+  let index = 0;
+  for (const [name, stops] of Object.entries(NEW_RAMPS)) {
+    for (const hex of stops) {
+      const i = index;
+      const hits: number[] = [...seen.attribution.opIndex].flatMap((own, p) => (own === i ? [p] : []));
+      assert.equal(hits.length > CLEAR, true, name);
+      for (const p of hits) {
+        assert.deepEqual([...seen.baked.rgba.subarray(p * STRIDE, p * STRIDE + ALPHA)], [...rgb(hex)], name + " " + hex);
+      }
+      index += ONE;
+    }
+    const base = { kind: "art-recipe", formatVersion: 2, id: "n1-reader", version: 1, name: "N1 Reader", size: { w: 16, h: 16 } };
+    const direct = { ...base, ops: [{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: name, shade: { kind: "flat", step: 0 } }] };
+    assert.equal(readRecipeDoc(direct).ok, true, name);
+    assert.equal(validateArtRecipe(direct).ok, true, name);
+  }
+  const lint = lintRecipe(d);
+  assert.equal(lint.ok, true, JSON.stringify(lint));
+  assert.equal("checks" in lint ? lint.checks.find((c) => c.id === "paletteLock")?.level : lint, "pass");
+  assert.deepEqual(paletteLockPixels(seen.baked, seen.attribution), []);
+  const rgba = seen.baked.rgba.slice();
+  const hit = [...seen.attribution.opIndex].findIndex((own) => own !== NO_OP);
+  rgba.set([1, 2, 3], hit * STRIDE);
+  assert.deepEqual(paletteLockPixels({ w: seen.baked.w, h: seen.baked.h, rgba }, seen.attribution), [hit]);
+  const unknown = { ...d, materials: { ...(d["materials"] as Doc), neon_cyan: "neon_missing" } };
+  for (const r of [readRecipeDoc(unknown), validateArtRecipe(unknown)]) {
+    assert.equal(!r.ok && r.reason, 'unknown ramp "neon_missing"');
+  }
+});
diff --git a/tests/art/re1a-bake-core.test.ts b/tests/art/re1a-bake-core.test.ts
index 0455112..f72844e 100644
--- a/tests/art/re1a-bake-core.test.ts
+++ b/tests/art/re1a-bake-core.test.ts
@@ -11,7 +11,7 @@ const CRATE_32_SHA = "99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0
 const CRATE_48_SHA = "97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984";
 test("RE1a palette: matches palette.json data, exposes ramps, stepOf and outlineBy", () => {
   assert.deepEqual(PALETTE, JSON.parse(readFileSync("tools/art-bake/palette.json", "utf8")));
-  assert.equal(Object.keys(PALETTE.ramps).length, 38);
+  assert.equal(Object.keys(PALETTE.ramps).length, 45);
   assert.deepEqual([stepOf("crate", 0), outlineRgb("leaf"), outlineRgb("crate")], [rgb("#2e1c0e"), rgb("#1a1628"), [43, 24, 32]]);
   assert.throws(() => ramp("missing"), /no ramp "missing"/);
   assert.throws(() => stepOf("crate", 99), /no step 99/);
diff --git a/tests/fixtures/n-1/neon-ramps.json b/tests/fixtures/n-1/neon-ramps.json
new file mode 100644
index 0000000..95e5523
--- /dev/null
+++ b/tests/fixtures/n-1/neon-ramps.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"neon-ramps","version":1,"name":"Neon Ramps","size":{"w":34,"h":22},"foot":[17,18],"materials":{"neon_cyan":"neon_cyan","neon_magenta":"neon_magenta","neon_amber":"neon_amber","neon_lime":"neon_lime","asphalt_night":"asphalt_night","indigo_robe":"indigo_robe","teal":"teal"},"ops":[{"op":"rect","x":3,"y":17,"w":4,"h":2,"mat":"$neon_cyan","shade":{"kind":"flat","step":0}},{"op":"rect","x":3,"y":15,"w":4,"h":2,"mat":"$neon_cyan","shade":{"kind":"flat","step":1}},{"op":"rect","x":3,"y":13,"w":4,"h":2,"mat":"$neon_cyan","shade":{"kind":"flat","step":2}},{"op":"rect","x":3,"y":11,"w":4,"h":2,"mat":"$neon_cyan","shade":{"kind":"flat","step":3}},{"op":"rect","x":3,"y":9,"w":4,"h":2,"mat":"$neon_cyan","shade":{"kind":"flat","step":4}},{"op":"rect","x":3,"y":7,"w":4,"h":2,"mat":"$neon_cyan","shade":{"kind":"flat","step":5}},{"op":"rect","x":7,"y":17,"w":4,"h":2,"mat":"$neon_magenta","shade":{"kind":"flat","step":0}},{"op":"rect","x":7,"y":15,"w":4,"h":2,"mat":"$neon_magenta","shade":{"kind":"flat","step":1}},{"op":"rect","x":7,"y":13,"w":4,"h":2,"mat":"$neon_magenta","shade":{"kind":"flat","step":2}},{"op":"rect","x":7,"y":11,"w":4,"h":2,"mat":"$neon_magenta","shade":{"kind":"flat","step":3}},{"op":"rect","x":7,"y":9,"w":4,"h":2,"mat":"$neon_magenta","shade":{"kind":"flat","step":4}},{"op":"rect","x":11,"y":17,"w":4,"h":2,"mat":"$neon_amber","shade":{"kind":"flat","step":0}},{"op":"rect","x":11,"y":15,"w":4,"h":2,"mat":"$neon_amber","shade":{"kind":"flat","step":1}},{"op":"rect","x":11,"y":13,"w":4,"h":2,"mat":"$neon_amber","shade":{"kind":"flat","step":2}},{"op":"rect","x":11,"y":11,"w":4,"h":2,"mat":"$neon_amber","shade":{"kind":"flat","step":3}},{"op":"rect","x":11,"y":9,"w":4,"h":2,"mat":"$neon_amber","shade":{"kind":"flat","step":4}},{"op":"rect","x":15,"y":17,"w":4,"h":2,"mat":"$neon_lime","shade":{"kind":"flat","step":0}},{"op":"rect","x":15,"y":15,"w":4,"h":2,"mat":"$neon_lime","shade":{"kind":"flat","step":1}},{"op":"rect","x":15,"y":13,"w":4,"h":2,"mat":"$neon_lime","shade":{"kind":"flat","step":2}},{"op":"rect","x":15,"y":11,"w":4,"h":2,"mat":"$neon_lime","shade":{"kind":"flat","step":3}},{"op":"rect","x":15,"y":9,"w":4,"h":2,"mat":"$neon_lime","shade":{"kind":"flat","step":4}},{"op":"rect","x":19,"y":17,"w":4,"h":2,"mat":"$asphalt_night","shade":{"kind":"flat","step":0}},{"op":"rect","x":19,"y":15,"w":4,"h":2,"mat":"$asphalt_night","shade":{"kind":"flat","step":1}},{"op":"rect","x":19,"y":13,"w":4,"h":2,"mat":"$asphalt_night","shade":{"kind":"flat","step":2}},{"op":"rect","x":19,"y":11,"w":4,"h":2,"mat":"$asphalt_night","shade":{"kind":"flat","step":3}},{"op":"rect","x":19,"y":9,"w":4,"h":2,"mat":"$asphalt_night","shade":{"kind":"flat","step":4}},{"op":"rect","x":19,"y":7,"w":4,"h":2,"mat":"$asphalt_night","shade":{"kind":"flat","step":5}},{"op":"rect","x":23,"y":17,"w":4,"h":2,"mat":"$indigo_robe","shade":{"kind":"flat","step":0}},{"op":"rect","x":23,"y":15,"w":4,"h":2,"mat":"$indigo_robe","shade":{"kind":"flat","step":1}},{"op":"rect","x":23,"y":13,"w":4,"h":2,"mat":"$indigo_robe","shade":{"kind":"flat","step":2}},{"op":"rect","x":23,"y":11,"w":4,"h":2,"mat":"$indigo_robe","shade":{"kind":"flat","step":3}},{"op":"rect","x":23,"y":9,"w":4,"h":2,"mat":"$indigo_robe","shade":{"kind":"flat","step":4}},{"op":"rect","x":27,"y":17,"w":4,"h":2,"mat":"$teal","shade":{"kind":"flat","step":0}},{"op":"rect","x":27,"y":15,"w":4,"h":2,"mat":"$teal","shade":{"kind":"flat","step":1}}],"finish":{"outline":"ink"},"shadow":[]}
diff --git a/tests/tools/art1a-bake.test.ts b/tests/tools/art1a-bake.test.ts
index db66563..68f53a4 100644
--- a/tests/tools/art1a-bake.test.ts
+++ b/tests/tools/art1a-bake.test.ts
@@ -75,7 +75,7 @@ test("ART1a sprite: a 1 px margin, steps clipped to the ramp, foot at the bottom
 });
 
 test("ART1a palette: one palette.json, every recipe reads its ramps by material name; the B r6b ramps and outline, never pure black or white", () => {
-  assert.equal(Object.keys(PALETTE.ramps).length, 38);
+  assert.equal(Object.keys(PALETTE.ramps).length, 45);
   assert.deepEqual(PALETTE.ramps["crate"], ["#2e1c0e", "#4e3219", "#6e4924", "#8e6232", "#ab7c44", "#c69a60"]);
   assert.deepEqual(PALETTE.ramps["steel8"], ["#18161f", "#2c2c3a", "#454857", "#646876", "#878b97", "#acb0b9", "#d7d9dd", "#fbf8f0"]);
   assert.deepEqual(PALETTE.outline, { colour: "#2a1630", rampWeight: 0.45, colourWeight: 0.55 });
diff --git a/tests/tools/art1b1-shade-core.test.ts b/tests/tools/art1b1-shade-core.test.ts
index 3567899..8d38a86 100644
--- a/tests/tools/art1b1-shade-core.test.ts
+++ b/tests/tools/art1b1-shade-core.test.ts
@@ -88,6 +88,6 @@ test("ART1b1 law 12: rgb takes only #rrggbb, the palette contract throws, and a
   assert.doesNotThrow(() => checkPalette(withRamp("near", ["#010000"])));
   assert.deepEqual([luma(rgb("#000000")), luma(rgb("#ffffff")), luma(rgb("#e86a9a")), luma(rgb("#9a6ad8")), luma(rgb("#f2eef0")), luma(rgb("#ff0000")), luma(rgb("#004c00"))], [0, 255, 136, 124, 239, 54, 54]);
   assert.deepEqual([PALETTE.ramps["fl_pink"]?.length, PALETTE.ramps["leaf"]?.length, PALETTE.rim, PALETTE.bias], [1, 9, 0.16, { steel: -0.16, stone: -0.1 }]);
-  assert.equal(Object.keys(PALETTE.ramps).length, 38);
+  assert.equal(Object.keys(PALETTE.ramps).length, 45);
   assert.doesNotMatch(readFileSync(new URL("../../tools/art-bake/sprite.ts", import.meta.url), "utf8"), /\?\? \[0, 0, 0\]/);
 });
diff --git a/tests/tools/sb-1b2b-palette-part-b.test.ts b/tests/tools/sb-1b2b-palette-part-b.test.ts
index b1541ed..83a9b7c 100644
--- a/tests/tools/sb-1b2b-palette-part-b.test.ts
+++ b/tests/tools/sb-1b2b-palette-part-b.test.ts
@@ -8,7 +8,7 @@ import * as makerStoreMod from "../../tools/maker/store.ts";
 import { copyToastText, formatCopyRamps, recipeUsedRamps, SB_PALETTE_DEFAULTS, type CopyDoc } from "../../tools/maker/sketchbook-palette.ts";
 import * as sketchMod from "../../tools/maker/sketchbook.ts";
 import { mountSketchCanvas, openSketchbook, sketchAct, sketchCopyRamps, sketchReset, sketchSetRef, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
-const T = { root: process.cwd() + "/data/templates/demo.tileproj/", stage: "stage_01JDAS00000000000000000001", zero: 0, one: 1, two: 2, stride: 4, width: 2, full: 255, empty: "", ramps: 38, savedTop: 42 };
+const T = { root: process.cwd() + "/data/templates/demo.tileproj/", stage: "stage_01JDAS00000000000000000001", zero: 0, one: 1, two: 2, stride: 4, width: 2, full: 255, empty: "", ramps: 45, savedTop: 42 };
 const demoFiles = (): Record<string, string> => Object.fromEntries(["project.json", "stages/" + T.stage + ".json", "maps/map_01JDAM00000000000000000001.json", "recipes/moss-crate@1.json", "recipes/stone-lantern@2.json"].map((rel) => [rel, readFileSync(T.root + rel, "utf8")]));
 function fakeRef(): RefPixels {
   const [stone, wood] = [rgb(PALETTE.ramps.stone?.[T.two] ?? T.empty), rgb(PALETTE.ramps.roof_wood?.[T.two] ?? T.empty)];
@@ -36,10 +36,10 @@ test("SB-1b2b: current recipe card, selected-ramp subtitle, SB-1b2a state intact
   assert.match(sketchSheet(), /Selected ramp: highlights on Sketch/);
   assert.equal(JSON.stringify(files), snap);
 });
-test("SB-1b2b: locked palette accordion closed by default, 38 ramps, used-here markers match recipe, and inner scroll", () => {
+test("SB-1b2b: locked palette accordion closed by default, 45 ramps, used-here markers match recipe, and inner scroll", () => {
   const files = setup();
   const closed = sketchSheet();
-  assert.match(closed, /data-act="sb:pal:lock" aria-expanded="false"[^>]*>.*38 ramps · • used here/);
+  assert.match(closed, /data-act="sb:pal:lock" aria-expanded="false"[^>]*>.*45 ramps · • used here/);
   assert.doesNotMatch(closed, /data-sb-lock-list="1"/);
   sketchAct("sb:pal:lock");
   const open = sketchSheet();
@@ -57,7 +57,7 @@ test("SB-1b2b: Copy Ramps for AI text format with and without a reference, and l
   assert.match(sketchSheet(), /data-act="sb:pal:goSketch"[^>]*>Go to Sketch[\s\S]*data-act="sb:pal:copy"[^>]*>Copy Ramps for AI/);
   const used = recipeUsedRamps(sketchState().item?.doc);
   const noRef = formatCopyRamps(null, used).split("\n");
-  assert.deepEqual([noRef[T.zero], noRef.length], ["Locked palette (38 ramps)", T.ramps + T.one]);
+  assert.deepEqual([noRef[T.zero], noRef.length], ["Locked palette (45 ramps)", T.ramps + T.one]);
   assert.match(noRef.join("\n"), /^stone: #[0-9a-f]{6}.* • used$/m);
   sketchSetRef("ref.png", fakeRef());
   assert.match(sketchSheet(), /data-act="sb:pal:clear"[^>]*>Clear Reference[\s\S]*data-act="sb:pal:copy"[^>]*>Copy Ramps for AI/);
diff --git a/tools/art-bake/palette.json b/tools/art-bake/palette.json
index e2f2fb7..61e14b7 100644
--- a/tools/art-bake/palette.json
+++ b/tools/art-bake/palette.json
@@ -42,6 +42,13 @@
     "petal_pink": ["#b0406a", "#e86a9a", "#f6b0c8"],
     "petal_purple": ["#6a46a8", "#9a6ad8", "#c8aef2"],
     "steel8": ["#18161f", "#2c2c3a", "#454857", "#646876", "#878b97", "#acb0b9", "#d7d9dd", "#fbf8f0"],
-    "chimney": ["#26232a", "#3d393f", "#585459", "#737073", "#8f8b8c", "#aca7a4", "#cdc7be", "#e6e0d3"]
+    "chimney": ["#26232a", "#3d393f", "#585459", "#737073", "#8f8b8c", "#aca7a4", "#cdc7be", "#e6e0d3"],
+    "neon_cyan": ["#0b2238", "#125070", "#1ea8c8", "#4fd8f0", "#48f4ff", "#e8fdff"],
+    "neon_magenta": ["#2c0a2a", "#661258", "#b81e8c", "#ff2ec4", "#ffd6f4"],
+    "neon_amber": ["#2e1406", "#6a2e0c", "#b85c14", "#ff9e24", "#fff0c4"],
+    "neon_lime": ["#0e2810", "#1e5a1e", "#46a828", "#88f438", "#e8ffc4"],
+    "asphalt_night": ["#12141e", "#1c2030", "#282e42", "#384058", "#4c5670", "#687490"],
+    "indigo_robe": ["#2a2158", "#372a6c", "#3a2c70", "#3d2f7a", "#4a3a8f"],
+    "teal": ["#33504a", "#44685f"]
   }
 }
```
