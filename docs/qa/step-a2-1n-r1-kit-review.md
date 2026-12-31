# Step A2-1n r1 Kit Review — Roll 4 readability-gate parity with lint

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Kit:** step-a2-1n.md, paste-chatA.txt, a2-1n-reference.diff, SHA256SUMS
- **Plan:** docs/maker/phase-1c4-slice-plan.md on main, status "amended plan for Phase 1c.4 (v7d, 18 slices)", row 7 A2-1n. Checklist docs/maker/phase-1c4-checklist.md, A2-1n lines.
- **Base:** 3ae8c68a3b9703f0e60dc90e2ea4e9881927419d

## Verdict

**OK TO SEND.** No must-fix.

The trial tree matches. Roll 4 now uses lint's shared role rule. Every keeper flip matches plan row 7, and the flips are the ones the plan intends: v2 props and buildings with no face, eyes, weapon or held role stop being judged by the colour fallback, and v2 recipes that do have those roles are gated with their roles, so lint failures become Roll 4 rejections. Lint reports, bake bytes and candidate pixels are unchanged. The A2-1k gate passes, so phone rows are not required.

## 1. Kit integrity and base

| Check | Result |
| --- | --- |
| step-a2-1n.md | 329 lines, sha256 a897adbef25d640800a2c47bc9b179a13bdb0181c9cee263ef111d6e463fa115 |
| paste-chatA.txt | 11 lines, sha256 c51e32f04cc12a0daad18ebbde678c3cbabddef23ef4e5fb2b098211f4442c0e |
| a2-1n-reference.diff | 195 lines, sha256 0f471a6c069d3b9de65a0d72822f330db0cdf11b8d6302faaaf6c4a3eaa08fe8 |
| SHA256SUMS | 3c78920a…5fd7; all three files OK |
| Embedded diff vs reference diff | byte-identical |
| origin/main | f9f947cc628a813fd67b827b2f156feacc046e13, one commit after 3ae8c68a, docs only: docs/qa/step-sb-1r-r1-post-merge.md |
| Step file on main | not present; the base named by the kit is 3ae8c68a |
| Fresh anonymous clone at 3ae8c68a, embedded diff applied with git apply --index | git write-tree 0171c5a2e7e579b25cadcaf38b627a30cb72b392 — exact match |
| step-size against 3ae8c68a | 140 changed lines (+134 −6): under 150: below the normal band. Exit 0. Under the 400 cap and the 350 target |
| FLOOR | 1775 → 1781 |
| Files | debug-panels.ts +4 −2 d280bad4; recipe-lint.ts +10 −3 c68303b4; tests/FLOOR +1 −1 68194d97; tests/art/a2-1n-roll4-gate.test.ts +119 3b9668c0. All match the kit Files table |
| 7 pins | body.ts 4977e22c, b2s SHA256SUMS 879c838a, core-types 04c152c4, depcruise 6fa4688e, package.json 6c78dd73, lock 85b42f99, check-law 31fad1cf — unchanged on the trial tree and on origin/main |

## 2. Gates

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0; tests 1781, pass 1781, fail 0; check:floor OK (1781/1781); check:state OK; check:law OK; check:diff findings 0 |
| tsc -p tsconfig.json and tsc -p tools/tsconfig.json | both exit 0 |
| depcruise src tools | exit 0; 430 modules, 1443 dependencies, no violations |
| Focused tests named in the kit | 28 pass / 0 fail |
| b2s smoke, 3 solo runs, ports 9551–9553 | exit 0 each; 37 ok, SMOKE PASS; check 11 at 0 resizes at 390 and 360 in all runs |
| f4b1 smoke, port 9554 | exit 0; 14 ok, SMOKE PASS |

## 3. Shared helper and Roll 4

- recipeReadGate(doc) is exported from src/art/recipe-lint.ts and returns { roles, run }. It holds the moved rule: v2 only when formatVersion is 2; roles are the op roles on v2 and "none" on v1; run is true unless the recipe is v2 and no role is face, eyes, weapon or held.
- lintRecipe calls recipeReadGate(doc) instead of the inline rule, then runs gateReadability1x with { roles } or leaves the gate null.
- rollVariants calls recipeReadGate(doc) once before the slot loop. Each candidate uses gateReadability1x(..., { roles: gate.roles }) when gate.run, otherwise the named GATE_SKIPPED { pass: true, reasons: [] }. The candidate push line is unchanged.
- The rule is not copied into debug-panels.ts. The test file does restate the spec rule; see question 2.

## 4. Keeper flips against plan row 7

Compared rollVariants on base 3ae8c68a and on the trial tree, tiles 32 and 48, all 4 candidates. Tile 48 flips match tile 32.

| Fixture | Lint score | Lint readability1x | Before | After | Plan row 7 |
| --- | ---: | --- | --- | --- | --- |
| hardened/treasure-chest | 100 | pass | ✕ [weaponMerged] | ✓ [] | repro: all 4 keepers; before, weaponMerged. Match |
| hardened/knight | 100 | pass | ✕ [paletteCount, eyeTooSmall] | ✓ [paletteCount] | ✕→✓. Match |
| hardened/dual-blade-rogue | 100 | pass | ✕ [paletteCount, eyeTooSmall] | ✓ [paletteCount] | ✕→✓. Match |
| naive/dual-blade-rogue | 88 | pass | ✕ [eyeTooSmall] | ✓ [] | ✕→✓. Match |
| naive/tavern | 52 | pass | ✕ [lumaContrast, weaponMerged] | ✓ [lumaContrast] | ✕→✓. Match |
| naive/boss-monster | 39 | fail eyeTooSmall, speckle | ✓ [] | ✕ [eyeTooSmall, speckle] | ✓→✕, matching lint fail. Match |
| naive/skeleton | 51 | fail eyesMerged | ✓ [] | ✕ [eyesMerged] | ✓→✕, matching lint fail. Match |
| naive/slime | 39 | fail faceTooSmall, eyeTooSmall, eyeContrast, speckle | ✓ [lumaContrast] | ✕ [lumaContrast, faceTooSmall, eyeTooSmall, eyeContrast, speckle] | ✓→✕, matching lint fail. Match |
| naive/knight | 63 | fail eyesMerged, weaponMerged | ✕ [faceTooSmall, weaponMerged] | ✕ [eyesMerged, weaponMerged] | reasons become eyesMerged, weaponMerged. Match |
| stone-lantern@1 | 100 | pass | ✓ ✓ ✓ ✓ [paletteCount on slot 4] | unchanged | unchanged. Match |
| moss-crate@1 | 76 | pass | ✓ [] | unchanged | unchanged. Match |

The other 15 BG-1a fixtures keep the same keeper flags and reasons. Candidate pixel hashes are identical before and after on all 26 docs, at both tiles.

These flips are what the plan intends. hardened/treasure-chest and naive/tavern are v2 with no face, eyes, weapon or held role, so the shared rule skips the gate, and the old colour fallback no longer rejects them. The character flips come from passing the op roles, so Roll 4 uses the role regions instead of the colour fallback. Where lint readability1x fails, Roll 4 now rejects the same way.

Lint reports of all 24 BG-1a fixtures are identical before and after: score, readability1x reasons, and the 16-hex report hash. The hashes match the pins in the new test.

A2-1n-R1 defers stone-lantern@2, stone-lantern-kasuga@1 and moss-crate@2. Those recipes are not on main (data/recipes has only moss-crate@1 and stone-lantern@1), so the deferral is consistent.

## 5. A2-1k gate and play stage

| Proof | Result |
| --- | --- |
| Demo-map bake | objectsWithRecipes on the demo map, tiles 32 and 48: hash dab7f6da…ab90 before and after |
| Demo moss-crate@1 | tile 32 19x27 5c8bbaec…; tile 48 27x40 6c7079ff… |
| 26 recipes | 24 BG-1a fixtures plus the two starters, baked at tiles 32 and 48 with seeds 0, 1 and 7: identical before and after |
| Goldens, fixtures, data | no file under tests/tools/golden, tests/fixtures or data changed |
| b2s / f4b1 | 37 ok with check 11 at 0 resizes; 14 ok |
| Frame path | no play-stage frame or render module edited. Changed files are only src/art/debug-panels.ts, src/art/recipe-lint.ts, tests/FLOOR and the new test |

debug-panels.ts is included in the play-stage build because src/art/index.ts re-exports it. The play stage imports only createRecipeCache from that index. No play-stage module calls rollVariants, debugPanels, recipeReadGate or lintRecipe. The changed code does not draw on the play stage or on any frame path. The built play-stage files differ from the base only in debug-panels.js, recipe-lint.js and build.json. Phone rows are not required.

## 6. Timing

Headless Node, 24 BG-1a fixtures, one rollVariants each at tile 32, median of 20 rounds after 5 warm-up rounds.

| Run | Before (ms) | After (ms) | Ratio |
| --- | ---: | ---: | ---: |
| 1 | 162.17 | 152.62 | 0.941 |
| 2 | 162.26 | 149.41 | 0.921 |
| 3 | 184.81 | 151.47 | 0.820 |

All ratios are at or under 1.1.

## 7. EA question 1 — size 140 against the plan's 40–80

140 is within the 400 hard cap and the 350 target. It is above the plan's "about 40–80" estimate, and step-size labels it below the normal band because it is under 150.

The source change is 19 lines (debug-panels +4 −2, recipe-lint +10 −3, FLOOR +1 −1). The new test is 119 lines. That test pins the treasure-chest repro, per-fixture and per-candidate keepers on all 24 BG-1a fixtures, the two starters, the 24 lint report hashes, skip parity on 26 docs, and the dimmed non-keeper. Plan row 7 asks for the repro and the measured keeper flips to be pinned. The extra lines are that pin, not new product scope. The test bulk is justified.

## 8. EA question 2 — skip-parity test

The skip-parity test computes lintRuns from specRuns, a copy of the role rule written in the test, and compares recipeReadGate(doc).run with that copy. It then checks lint's actual readability1x reasons against the role-aware gate when the copy says the gate runs, and checks each Roll 4 candidate's reasons and keeper against Art Health plus that same decision.

It is not a direct comparison of Roll 4 with lintRecipe's run/skip decision. lintRecipe does not return that decision. When the gate runs and passes with no reasons, a skip and a pass look the same in the lint report, so a lint readout alone would not always show the decision.

It is not circular in practice. The expected Roll 4 reasons are built from the copied spec rule and from gateReadability1x, not from rollVariants itself, and the lint side uses lintRecipe's real report. A change in one place is caught:

| Mutation, one place only | Failing tests |
| --- | --- |
| rollVariants always runs the gate with roles, ignoring the skip | repro, keeper pins, skip parity (3 of 6) |
| rollVariants runs the gate without roles | keeper pins, skip parity (2 of 6) |
| recipeReadGate always returns run: true | repro, keeper pins, lint hash pin, skip parity (4 of 6) |
| lintRecipe ignores the shared gate and calls gateReadability1x with no roles | repro, lint hash pin, skip parity (3 of 6) |
| rollVariants always skips the gate | keeper pins, skip parity, dimmed non-keeper (3 of 6) |

The files were restored afterwards, and the trial tree was again 0171c5a2.

Comparing against lintRecipe's actual output would be stronger where that output differs. It is not required for this kit, because the keeper pins and the lint hash pin already catch the one-place changes above. Note only.

## 9. Law 12 and Law 13

- Law 12: GATE_SKIPPED and NO_GATE_REASONS are named. The test uses named NONE, TILE, SLOTS and READ_ROLES. The two new `?? NONE` uses are named, not bare literals. check:diff findings 0.
- Law 13: recipeReadGate builds a roles array per call and stores nothing. No new cache or map.

## 10. Drift

- The paste matches the guide: 329 lines, sha256 a897adbe…a115, base 3ae8c68a, branch step/a2-1n-r1-chatA, FLOOR 1781, the four files, and rulings ART-R1, ART-R6, A2-1n-R1 and A2-1n-R2.
- Plan row 7, quoted in the guide, matches the row on main.
- DSK guide r3.2: recipe-authoring-guide.md sha256 d9fdbd89…a56e, 269 lines; SHA256SUMS efdd3f95…26c2; both OK. Main still has guide r3.1, which says Roll 4 ignores roles. r3.2 is not in the builder diff, as A2-1n-R2 says.
  - Line 78: "lintRecipe, Roll 4 and the finish passes read them". Matches the trial tree.
  - Line 154: "lintRecipe and Roll 4 apply the same rule. On v2 it runs only if some op has role face, eyes, weapon or held." Matches.
  - Line 156: weapon fallback "Once the gate runs". Matches: the fallback stays inside gateReadability1x, which both callers now reach with the same roles.
  - Line 158: rollVariants passes the op roles and skips exactly when lintRecipe does; a failed gate or Art Health sets keeper false and dims the candidate. Matches, and the dimming test pins data-dim="1".
- No behaviour drift found.

## 11. Visual check

No tools/maker file changed. The Roll 4 strip markup is unchanged; only keeper flags change, which changes the ✓/✕ mark and the dimming.

The maker Roll 4 strip on the demo Moss Crate, which does not flip, was opened at 390×844 DPR 3 and 360×800 DPR 3. Tiles are 87×80 at 390 and 79.5×80 at 360, all four keepers, 0 controls under 44×44, 0 page errors.

The Roll 4 strip HTML from rollStripHtml was also drawn with the maker CSS and the candidate pixels, before and after, at both widths:

| Strip | Before | After | Tile box |
| --- | --- | --- | --- |
| hardened/treasure-chest | 4 flagged, ✕, dimmed | 4 keepers, ✓ | 87×80 at 390; 79.5×80 at 360 |
| naive/knight | 4 flagged, ✕ | 4 flagged, ✕ | same |
| stone-lantern@1 | 4 keepers, ✓ | 4 keepers, ✓ | same |

The screenshots show the treasure chest dimmed with ✕ before and bright with ✓ after, and the same chest pixels in both. Shots are in the A2-1n QA shots folder beside this review.

## 12. Notes

1. Size 140 is above the plan's 40–80 estimate and below the step-size normal band, but inside the 400 cap. The extra lines are test pins the plan asks for.
2. The skip-parity test uses a copied spec rule for the run/skip decision. One-place mutations were still caught. Not a must-fix.
3. recipeReadGate is not re-exported from src/art/index.ts. The test imports it from src/art/recipe-lint.ts, as the kit says.
