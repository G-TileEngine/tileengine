# Step N-1 r1 Kit Review — neon and night palette ramps

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Kit:** n-1
- **Branch named by the paste:** step/n-1-r1-chatA
- **Base:** 536481d5c50f98eb412c676eedf63a34affa2c24
- **Expected trial tree:** b68c3575a2715fb660c4a25ade8ec78667ae1180

## Verdict

**NEEDS REWORK.** One must-fix.

The kit applies on 536481d5 and produces trial tree b68c3575. The seven ramps, 34 stops, indices 38–44 and the 6-step neon_cyan luma match the locked memo. The palette data itself is right. The new test file does not typecheck, so npm run green does not pass.

## Must-fix

1. **Root tsc fails on the new test.** On the trial, npx tsc --noEmit -p tsconfig.json exits 2:

   tests/art/n-1-ramps.test.ts(113,13): error TS7022: 'hits' implicitly has type 'any' because it does not have a type annotation and is referenced directly or indirectly in its own initializer.

   npm run green runs that typecheck after the tests. The tests themselves report 1833 pass and 0 fail, and check:floor OK (pass 1833, floor 1833), then typecheck fails, so green does not exit 0. The guide says green is 1833 pass / 0 fail. Those test counts are true, but the green gate is not.

   Repro:
   1. Check out 536481d5 and apply n-1-reference.diff.
   2. Run npx tsc --noEmit -p tsconfig.json.
   3. Run npm run green and confirm it stops at that typecheck error.

   Fix the annotation in tests/art/n-1-ramps.test.ts line 113, keep the five tests, and rerun green.

## Notes

- **Base.** origin/main is 536481d5c50f98eb412c676eedf63a34affa2c24. Its parent is 1f963acb, so it is one docs commit on top of 1f963acb, not two. That one commit changes docs/maker/data/project-format.md and docs/maker/n-1-ramps-decision.md, and it records both the UX sign-off and EA N1-R2. The base is current main and is docs only.
- **Size.** scripts/step-size.sh against 536481d5 prints 167 changed lines (+156 −11). G7 excludes test fixtures. The new fixture tests/fixtures/n-1/neon-ramps.json is 1 line, so the G7 count is 166 (+155 −11). Both are inside 150–400. The guide's 167 is the step-size figure, not the G7 figure.
- **Gate carry-over.** The guide says the trial gates were measured on 1f963acb and carried over to 536481d5. The typecheck failure is on this trial, so the carried-over green claim does not hold.
- **combat-first-order.md line 29** still says N-1's gate is "DSK's CN decision (NEON-R1), and that CN landed if DSK requires one; the final indigo_robe and teal stops from DSK, recorded before the kit starts". That wording is stale. The memo on main says EA N1-R1: no CN is needed, and UX signed off all seven ramps. This is a note, not a must-fix: the condition it states is already met, and the guide tells the builder that no CN is needed. The wording patch does not touch this file. It belongs in that docs patch if the order annex is being brought in line with the amended plan row, because the annex says dependencies come from the plan row.
- **Sign-off.** docs/maker/n-1-ramps-decision.md on main says all seven ramps, including indigo_robe and teal, are signed off by UX (2027-01-01), stop colours now locked. The wording patch says the same and keeps the older sentence that the listed indigo_robe and teal stops are confirmed by the CEO (via CoS). The sign-off itself is UX, not the CEO.
- **Kit temp directory.** The guide and paste set TMPDIR to the system temporary directory. Not flagged.
- **Focused tests.** The six files named by the guide pass 30/30. That run does not typecheck.

## 1. Kit, base and tree

| Check | Result |
| --- | --- |
| Guide | 3c4de7d0c0448d4b8a64bf56c77fc97ef02435ff3b6f3beed9270e269cf5b936, 411 lines. The embedded diff is byte-identical to the reference diff |
| Paste | 38c949b66726e8fda8cc43af8c187afac171282db77edae146f18740d36a608b |
| Diff | b2e7d98b20ba9393beb530cae734653f3c15c76c460d0fe6027037466ac45124 |
| Kit SUMS | 2b8ae07a8e0866ba6c8811ffbc212dba90335d2fdf491de9ecafbed9c4907287, all 20 entries OK |
| Docs SUMS | 49b4a7cb464c936fe02757a5e2281a1cfa1a1b10fc6834cee3d89778353d12d0 |
| Wording patch | 7c107ea030d3c5490da05121c6eefdb9872bd1853761c0910178e21492733357 |
| Tick | d166c3573c454ad398ee32891d2f82601e61c3121bdd7c3fcc6b9ad037287424 |
| Trial tree | b68c3575a2715fb660c4a25ade8ec78667ae1180, matches |
| Files | All 10 trial blobs match the guide Files table |
| FLOOR | 1828 to 1833 |
| Modes | Kit and docs directories 755, files 444. No symlinks in the kit |
| Presend | kit-presend PASS |
| Box paths | box-paths PASS on the kit and docs. The raw grep finds only the system temporary directory setting |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |

## 2. Ramps

Both palette files parse to the same content. 45 ramps. chimney stays index 37. The new ramps are indices 38–44, in order: neon_cyan, neon_magenta, neon_amber, neon_lime, asphalt_night, indigo_robe, teal. They have 34 stops, matching docs/maker/n-1-ramps-decision.md section 2.

neon_cyan has 6 steps: #0b2238, #125070, #1ea8c8, #4fd8f0, #48f4ff, #e8fdff. Rec.709 integer luma 31 < 69 < 141 < 189 < 208 < 249. #48f4ff is step 4, 0-based. The guide says that at line 50. The memo names #48f4ff as the Arbiter V2-B visor. No shipped recipe uses the new ramp names; only the new test fixture does.

All 45 ramps in both palette files rise strictly in Rec.709 integer luma, with no #000000 or #ffffff. The existing 38 ramps stay identical, and outline, outlineBy and bias stay unchanged. src/art/palette.json stays one minified line. tools/art-bake/palette.json stays one ramp per line.

RECIPE_V2_RAMPS appends the same seven names and step counts.

## 3. Readers

On the trial, readRecipeDoc and validateArtRecipe accept the fixture and each new ramp name, and the stored document is unchanged.

On the base, both readers reject the fixture and each new name with unknown ramp "neon_cyan" (or the matching name). Law 10 holds.

The fixture bakes at 34×22, lint score 100, paletteLock pass. The kit fixture 1x and 8x PNGs match that bake, 0 differing pixels.

## 4. Gates rerun on the trial

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| Tests inside green | 1833 tests, 1833 pass, 0 fail. check:floor OK (pass 1833, floor 1833) |
| npm run green | Does not pass. Root typecheck fails, TS7022 at tests/art/n-1-ramps.test.ts line 113 |
| tsc --noEmit -p tsconfig.json | exit 2, the same error |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base 536481d5 |
| b2s, solo | exit 0. 37 ok, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, SMOKE PASS |
| 7 pins | unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| 31 recipes | data/recipes, demo template recipes and BG-1a fixtures, tiles 32 and 48: byte-identical to 536481d5 |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on base and trial. No play-stage or render file changed. A2-1k holds, so no phone rows |

## 5. Visual check

Decoded and viewed the kit PNGs at 390×844 and 360×800.

Fantasy before and after are byte-identical at both sizes, and the 1x fantasy PNGs are identical and match the stone-lantern@2 bake. The Sketchbook fantasy preview matches that bake with 0 mismatched opaque pixels at both sizes.

The Sketchbook fixture preview matches the fixture bake with 0 mismatched opaque pixels at both sizes.

Palette screenshots show 45 ramps. The seven new swatches match the locked stops: neon_cyan, neon_magenta, neon_amber and neon_lime on the palette shots, and neon_lime, asphalt_night, indigo_robe and teal on the palette-end shots, at both sizes.

The compare sheets show the seven ramps, the fixture, the Fantasy sprite before and after, and the Neon city reference. The fixture shows the seven ramps as columns of stops, dark at the bottom.

Sketchbook DOM records mismatchedPixels 0 for the fixture and the Fantasy sprite at both sizes, and fantasyBeforeAfterIdentical true.

## 6. Docs wording and tick

The guide quotes plan line 53 word for word as it is on 536481d5.

The wording patch is docs only. It changes checklist line 31 and plan lines 53, 325, 338 and 352. The plan stays 400 lines. It applies on 536481d5.

After the patch, the N-1 row says the kit pins all seven ramps to the locked table, that all seven ramps are signed off by UX and their stops are locked, and that indigo_robe and teal match the locked values in DSK's memo. The depends-on cell becomes DSK's recorded sign-off, with EA N1-R1 no CN needed and EA N1-R2.

The tick applies after the wording patch. It checks the N-1 checklist row and adds "(merged PR #<PR> <SHA>, FLOOR 1833)". It does not apply on the base before the wording patch, because it is written against the patched checklist line.

## 7. Done means and build law

Done means on the plan and checklist asks for all 7 ramps in both palette files, the same parsed content, the ramp-count assertion from 38 to 45, existing ramps byte-identical, goldens and bakes byte-identical, a fixture that uses each new ramp and passes lint, and an off-palette colour that still fails paletteLock. The data and tests meet those product checks. The green gate does not, because of the typecheck error.

- One clock: no requestAnimationFrame, timer or clock change.
- UNIT and TILE: unchanged.
- Scope: the ten Files-table files. No lint, reader logic or play-stage change.
- Law 10: readers do not rewrite the stored document.
- Law 12: no new default.
- Law 13: seven fixed ramps, 34 stops. No new cache.
- Non-UI data step. The Sketchbook shots are the visual evidence, not a new UI surface.

## Repro

1. Confirm origin/main is 536481d5 and that 1f963acb..536481d5 changes only project-format.md and n-1-ramps-decision.md.
2. Apply the reference diff on 536481d5 and compare the written tree with b68c3575.
3. Run bash scripts/step-size.sh 536481d5, and subtract the 1-line fixture for the G7 count.
4. Run npx tsc --noEmit -p tsconfig.json and npm run green.
5. Compare both palette files with the locked table, and check luma, indices and #48f4ff step 4.
6. Compare the 31 recipe bakes and the demo-map digest with 536481d5.
7. Run b2s alone, then f4b1.
8. Decode the Sketchbook PNGs and compare the fixture and Fantasy previews with the bakes.
9. Apply the wording patch, then the tick. Compare plan line 53 with the guide quote. Read combat-first-order.md line 29.
