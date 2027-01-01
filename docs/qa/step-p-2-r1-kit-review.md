# Step P-2 r1 Kit Review — Roll 4 vary.materials

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Kit:** p-2
- **Branch named by the paste:** step/p-2-r1-chatA
- **Kit base:** 8d930c30bb484bfe883ba1dc3d0522ef009816e7
- **Expected trial tree:** 1bc0d8da61bb97077e36dd7714e21f0e247d14ac

## Verdict

**NEEDS REWORK.** One must-fix. The kit is correct on its stated base 8d930c30, and the product behaviour matches CN-044 and P-2 Done means there. During this review, origin/main moved to 79f552f8c670a764ad3052bd808eece1ec15ad6f because N-1 merged. The reference diff does not apply on that main, and the guide does not say how to rebase, including how to set tests/FLOOR so N-1's tests are not lost.

## Must-fix

1. **Rebase instructions after N-1 merged.** origin/main is now 79f552f8, "docs(qa): add step N-1 r1 build review". 8d930c30 is an ancestor. N-1 changed src/types/art-recipe-v2-grammar.ts and tests/FLOOR.

   Repro:
   1. Check out 8d930c30 and apply the reference diff. The written tree is 1bc0d8da61bb97077e36dd7714e21f0e247d14ac.
   2. Check out current origin/main 79f552f8 and run git apply --check on the same reference diff. It fails on src/types/art-recipe-v2-grammar.ts and tests/FLOOR.
   3. git apply --3way leaves conflicts in those two files. In the grammar file, N-1's line keeps AT_LIMIT on the MAX_DIM line and adds the seven N-1 ramps, while the kit splits AT_LIMIT onto its own line and inserts VARY_MAX_MATERIAL_CHOICES = 16, and keeps the old 38-ramp list. In tests/FLOOR, ours is 1833 and theirs is 1834.
   4. The guide and paste still name base 8d930c30, FLOOR 1828 to 1834, and 38 palette ramps. They do not say to keep N-1's 45 ramps, keep the new named cap, or set FLOOR to the merged count plus the 6 P-2 tests. If N-1's FLOOR stays 1833, that result is 1839. Taking the kit's 1834 would drop tests.

   Fix: add rebase instructions for a builder who starts from current main. Keep N-1's ramp list. Keep VARY_MAX_MATERIAL_CHOICES. Set FLOOR to the current merged count plus 6. Do not change the product behaviour already verified on 8d930c30.

## 1. Kit, base and tree

| Check | Result |
| --- | --- |
| Base at start | origin/main was 8d930c30bb484bfe883ba1dc3d0522ef009816e7, "docs(maker): N-1 r1 v2 kit guide, wording updates and QA kit reviews" |
| Base later | origin/main is 79f552f8c670a764ad3052bd808eece1ec15ad6f. 8d930c30 is an ancestor. The new commits are N-1 r1 and its build review |
| Guide | 6d823fdf689371fbdc06426dadd909285fb891797bfd55d4da302d31bd3eed00, 491 lines, matches. The embedded diff is byte-identical to the reference diff |
| Paste | 1804b30f390e172f156fe5f8ce07e44fa87606e402e4321a0d8798e812a9d8fc, matches |
| Diff | 5c20bbfe4abb5df7e792c229d16873205a40706dcf0e18457ee602b517fa070d, matches |
| Kit SUMS | 41156f1d6f6c3d40083a5ebf43a00f25b9e9b1c2b946640688460f5028634119, sha256sum -c OK. Directory mode 755, files mode 444 |
| Docs SUMS | 1d3a3c2701b4d7f89cbec50eea84796900f90e1cd462ba1de6658a5bab775e79, sha256sum -c OK. Files mode 444 |
| Wording patch | 6184d0ea8bb524a2fb13f6321354eef2c267f98c9856f4207e244b01922d2009 |
| Tick | 2ce7f9ad84fea2c2fe18787f43ecd3b956dcd264284b456d1739d49f98e3c959 |
| Trial tree | Applying the reference diff on 8d930c30 writes 1bc0d8da61bb97077e36dd7714e21f0e247d14ac, matches |
| Size | scripts/step-size.sh reports 304 changed lines (+298 −6). G7 excludes test fixtures. The excluded lines are tests/fixtures/p-2/hooded-mage-original.json (1), tests/fixtures/p-2/hooded-mage-vary.json (1), tests/fixtures/p-2/existing-recipes.sha256 (62) and 9 added lines in tests/fixtures/recipe-parity/cases.json. All four are test fixtures. Nothing else is excluded. 304 − 73 = 231 counted lines |
| FLOOR on the kit base | 1828 to 1834 |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Pins | 7/7 unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Symlinks | Only the pre-existing tools/maker/catalogue.json |

Files match the guide table: src/art/index.ts 63cf6060, src/art/recipe-bake.ts 89687033, src/art/recipe-vary.ts 5d50f62b, src/types/art-recipe-v2-grammar.ts 1d0b9306, tests/FLOOR a13e5388, tests/art/p-2-vary-materials.test.ts 9c0f5531, tests/fixtures/p-2/existing-recipes.sha256 7c7af261, tests/fixtures/p-2/hooded-mage-original.json 685caf19, tests/fixtures/p-2/hooded-mage-vary.json 24b678b2, tests/fixtures/recipe-parity/cases.json 4c85d146.

## 2. Gates on the trial tree from 8d930c30

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0. 1834 tests, 1834 pass, 0 fail. check:floor OK (pass 1834, floor 1834) |
| Focused | node --test on p-2-vary-materials and recipe-parity: exit 0, 8 pass, 0 fail. The P-2 file itself has 6 tests, all passing |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0 |
| kit-presend | PASS |
| b2s, solo | The first two attempts exited 1 before the browser started, because PLAYWRIGHT_CORE was unset in this review setup. They are not product failures. The solo run with Playwright configured exited 0: 37 ok, 0 FAIL, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, SMOKE PASS |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on base and trial |
| Existing recipes | 62 lines in existing-recipes.sha256, covering 31 recipes at tiles 32 and 48. Bake, lint and Roll 4 hashes match both base and trial |
| Goldens | The 62 recipe bakes above are byte-identical between base and trial, including the full baked result. Green includes the v1 golden tests, and they passed. No separate set of 100 golden files was found |
| Frame path | No play-stage, render or frame file changed. b2s check 17 finds the drawn play-stage picture 0 px off. No phone rows on this base |

## 3. CN-044 and EA rulings

CN-044 is on main, added by 6db6382c. The kit matches it: optional vary.materials, slot declared in doc.materials, non-empty ramp choices from RECIPE_V2_RAMPS, caps 16 and 16, seed 0 returns authored materials, later draws happen after vary.params and vary.shift, and doc.materials is not mutated. Both readers agree on the nine new parity cases, and rejected documents stay unchanged.

| Ruling | Result |
| --- | --- |
| P2-R1 | Pass. deriveVaryMaterials(doc, 0) returns doc.materials itself. Seed 0 and an omitted seed bake the authored doc, and that bake equals the original hooded mage |
| P2-R2 | Pass on content. hooded-mage-original.json is the compact JSON of People study v1 hooded-mage@1: parsed content is identical, sha256 260e744e, 18023 bytes. The study file itself is pretty-printed, 26598 bytes, so it is not a byte-for-byte copy. The redo id is hooded-mage-vary, 6148 bytes, 9 ops, no when gates. Stored size falls by 11875 bytes, about 65.9%. Its ramps are existing ones: team_blue, petal_purple, team_red, glow, water, petal_pink. The nine redo ops match the original robe-0 geometry |
| P2-R3 | Pass. Sketchbook preview calls bakeRecipe. Roll 4 calls bakeRecipeInspect, which calls bakeRecipe. bakeRecipeSeamlessTile calls bakeRecipe. deriveVaryMaterials is called only from bakeRecipe. No Maker file changed |
| P2-R4 | Pass. The wording patch names CN-044 on the P-2 rows of the plan, checklist and combat-first order. Each file changes one line. The plan stays 400 lines. The tick applies after the wording patch, and not on the base before it. It has one PR placeholder and one SHA placeholder. The wording patch and the tick also apply on current main 79f552f8 |
| P2-R5 | Pass. Each slot is drawn independently. The same base seed repeats the same four variants. Base seed 10 gives four distinct combinations: petal_purple/glow, team_blue/petal_pink, team_blue/glow, team_red/glow. Base seed 0 repeats combinations, which the ruling allows |

## 4. Visual check

Decoded and viewed the two comparison sheets and the six Sketchbook screenshots, at 390×844 and 360×800.

The comparison sheets are labelled Roll 4 base seed 10. The top row is the four vary.materials variants, and the bottom row is the matching original duplicated-stamp combinations. The four pairs are purple robe, blue robe with pink orb, blue robe with the authored orb, and red robe. That matches the independent seed-10 roll. The left edge of the labels is clipped by the sheet edge. The pictures themselves are readable.

The Sketchbook preview shows the authored blue mage. The vary Roll 4 screenshots show four blue variants, which matches base seed 0: three of those four variants are team_blue/glow, and one is team_blue/water. The original Roll 4 screenshots show red, blue, purple and blue. DOM boxes in sketchbook-dom.json: preview 96×112, four Roll 4 cards 44×44 at both widths, 0 errors. No UI file changed.

Independent pixel check at seed 10: changed pixels are robe or orb pixels, plus unowned outline pixels next to robe or orb. No other authored pixel changed. Each variant is pixel-identical to one original colour combination.

## 5. Build law

- One clock and one rAF: no timer or animation-frame change.
- UNIT and TILE unchanged.
- No copied chess trees.
- Law 10: readers leave stored documents unchanged, including unknown vary keys, unknown top-level keys and invalid vary.materials. An independent write-back of the old recipe, the vary fixture and the rejected fixture left the file bytes unchanged. The Law 10 test checks the in-memory document and does not write a file, although its name says saves. Non-blocking, because the stored values stay as stored.
- Law 12: NO_VARY_MATERIALS is the named empty default, and VARY_MAX_MATERIAL_CHOICES is the named cap.
- Law 13: no new cache. Slots and choices are capped at 16.
- Scope: four product files, the new tests and fixtures, parity cases and FLOOR. No Maker UI, shipped recipe, golden or pin change.
- No trailing blank line at EOF.

## Notes

1. The guide says the People study source is copied byte-for-byte. The fixture matches the content, but it is compact JSON. The pinned sha is the compact file.
2. The comparison-sheet labels are clipped on the left. This does not hide the colour result.
3. Kits may set TMPDIR to the system temporary directory. The guide and paste do that. Not flagged.
4. The Law 10 test title says saves, but the test does not write a file.

## Repro for the must-fix

1. git apply --check the reference diff on 8d930c30. It succeeds, and the tree is 1bc0d8da.
2. git apply --check the same diff on 79f552f8. It fails on the grammar file and tests/FLOOR.
3. git apply --3way and read the conflict markers in those two files.
