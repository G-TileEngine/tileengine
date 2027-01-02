# Step P-2 r1 Post-Merge Check — PR #256, Roll 4 vary.materials slot remap

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Checked commit:** origin/main c887be40a9c76bbc78c1ab651d70281a7f308ef9
- **Setup:** fresh anonymous full-history clone over HTTPS, temporary files in a separate folder beside the clone, and the system Chrome.

## Verdict

**PASS.** Every reference claimed for PR #256 matches. The merged tree equals the reviewed tip tree, and the only change after the merge is the P-2 build review. All gates, both browser smokes, P2-R1, the material variation checks and the recipe and golden regressions pass.

## 1. Refs and trees

| Check | Result |
| --- | --- |
| PR #256 | Public GitHub API: HTTP 200, closed, merged true, merged at 2027-01-02 00:02:10 Europe/London. Base main ecaae67e, head step/p-2-r1-chatA at 1b2f850b, merge commit 4e679691 |
| Merge | 4e6796914a079e9f872294c2f78681e9c435843d, "Merge PR #256: Phase 1c.4 P-2 r1: vary.materials slot remap". Tree **6e890caf631cf541bcd9f3351408b64d3ab0db2b** |
| Parents | First: ecaae67e2d1e8c16beccc26f5a07f287e19ea0a5. Second: reviewed tip 1b2f850b43e21d92f1d039e347390e0574dbc43c. True merge with two parents |
| Reviewed tip | 1b2f850b43e21d92f1d039e347390e0574dbc43c, parent is the code head. Tree **6e890caf631cf541bcd9f3351408b64d3ab0db2b**, **equal to the merged tree**. git diff between the tip and the merge is empty |
| Code head | 1fc25f6c5a07cc8e9036ed21cc4dfe41fee1420b, parent ecaae67e. Tree **d4d22cadf63d8b1a2722565dd239e0b032233822** |
| Reviewed diff | git diff --abbrev=7 ecaae67e 1fc25f6c is byte-identical to the v2 kit diff, sha256 b230bc52639f009b597dc7fb6142bb580ad475aae3087019749288423cb1d143 |
| Recomputed trees | In a separate index, ecaae67e plus the v2 kit diff writes d4d22cad. The same diff on 6e2c8765 writes the kit trial tree f6c696ad76a4168aabcfb035a943be039214ac82. git merge-tree --write-tree on the two parents writes 6e890caf |
| Handback | The tip adds only 5 files under handback/step-p-2/r1/: HANDBACK.md, changed-files.txt, stat.txt and two Sketchbook PNGs. HANDBACK.md sha256 7bef8b3266d9226342cb984c547dc72d8ae2baf0d424becad2c033be75fc05d7, as reviewed. changed-files.txt and stat.txt equal the code diff |
| Identity | Author and committer of the base, code head, tip, merge and main are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7 at the start and at the end, unchanged |

### Docs commit after the merge

c887be40a9c76bbc78c1ab651d70281a7f308ef9, "docs(qa): add step P-2 r1 build review", has the merge 4e679691 as its only parent. Its tree is c954cabdd97beadd878773c4e63cdac0b54bf36d. It adds only docs/qa/step-p-2-r1-build-review.md.

| File on main | Blob | SHA-256 |
| --- | --- | --- |
| docs/qa/step-p-2-r1-build-review.md | f2df8309296720358a28c1042dc5a50ffc233703 | 29f8e8dd8369d9b210789fbe773cb5c508d7da8552cd4504da937ada2b524897 |
| docs/qa/step-p-2-r1-kit-review.md | 682ec8cd3813d043332272480a5fe38093d2a269 | e59a5bdc72a0eab3ade92c2cd42298b887e98088d8df2a4ae6b67c4daaa3aa9a |
| docs/qa/step-p-2-r1-kit-review-v2.md | da337f21ecc2f8713665e62817e9bdc6df886925 | 96acf059296d11ff48fb48dd8a0797c0edd981a6c623a89ff53fb1f62072c268 |
| docs/maker/steps/step-p-2.md | 423c2bae96a4a12b5af2e8920a7068d62bdd6489 | ee9c2bc52c79085f38af18d3eb4b91beeba468f96d6b09f9acf49d1e490a50f9 |

- Every file above is byte-identical to its shared copy.
- Both kit reviews, v1 e59a5bdc and v2 96acf059, and the v2 guide are unchanged from ecaae67e through the code head, the tip, the merge and current main.
- The merge-to-main difference is exactly the build review. **No src or test file changed after the merge**, and neither did any tools, data, script or package file.

### Merged files and build law

| File | Base blob | Merged blob | Lines |
| --- | --- | --- | --- |
| src/art/index.ts | 0dc3b8806929283f49393bf05d8da2d8ae4a76e2 | 63cf6060a6a2f8ee6289e9421f21e1ce2799726d | +1 −1 |
| src/art/recipe-bake.ts | 4bbb9c958cdc28e879bbb19dfad0391e7ee743d9 | 8968703379184e283ffe462d32fcf1cb0e1ae172 | +5 −2 |
| src/art/recipe-vary.ts | efd7d90a1973a8870af7a7b99e4626fc099af0f4 | 5d50f62bfdcf6efbcfb492dbc439290abe010487 | +33 −0 |
| src/types/art-recipe-v2-grammar.ts | 3c639989c442311606c49574b6fd51eee61203f7 | 5f8c0e20a88894834e3aaa32ac1dd2a14bf90cda | +17 −1 |
| tests/FLOOR | 12ac2f5ef1f1b1eced732b35165fb748c97bd8c6 | c5a86fa8bb561d8ec9b0f893ab9be4bf8e525099 | +1 −1 |
| tests/art/p-2-vary-materials.test.ts | new | a9d0a3395856e4bd0ac74bd06db4342bb61579f3 | +166 −0 |
| tests/fixtures/p-2/existing-recipes.sha256 | new | 7c7af2611e2dd7308b46b7cf3ed3f3099d60aa89 | +62 −0 |
| tests/fixtures/p-2/hooded-mage-original.json | new | 685caf1915c96a68c9673d683f1a86c2662ff61c | +1 −0 |
| tests/fixtures/p-2/hooded-mage-vary.json | new | 24b678b2219644909f1e597eb098565d056f7ca6 | +1 −0 |
| tests/fixtures/recipe-parity/cases.json | 82c1bdcd140ff615f32131e5715427745010e85d | 4c85d146c09e815880ff4d1c1cfc4f78c7e9ae51 | +9 −0 |

- All 10 files are identical at the code head, the reviewed tip, the merge, current main and in the working tree, and match the Files table in docs/maker/steps/step-p-2.md. The ten sha256 values in HANDBACK.md match the shipped files.
- scripts/step-size.sh at the code head against ecaae67e reports 301 changed lines (+296 −5). G7 excludes 73 fixture lines, so the counted size is 228.
- **Permanent pins unchanged (7/7)** at ecaae67e, the code head, the reviewed tip, the merge, current main and in the working tree: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a (4/4 verify), .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99.
- **Build law:** the added product lines contain no requestAnimationFrame, timer, clock, Math.random, new Map or Set, network call, storage access or chess reference. Material draws are seeded. UNIT and TILE pipes are unchanged. No copied chess trees and no new entry or pack. The only product files are src/art/index.ts, src/art/recipe-bake.ts, src/art/recipe-vary.ts and src/types/art-recipe-v2-grammar.ts. The only new fallback is the named NO_VARY_MATERIALS (Law 12), no new cache (Law 13), and both readers leave stored documents unchanged (Law 10). git diff --check from ecaae67e to c887be40 is clean.
- **Symlinks and box paths:** the only symlink is the pre-existing tools/maker/catalogue.json. box-paths.ts passes on the handback, the three review docs and the tick folder. A raw grep of the full diff from ecaae67e to c887be40 and of the commit messages finds 0 hits.

## 2. Automated gates on main c887be40

| Gate | Result |
| --- | --- |
| npm ci | exit 0, 135 packages added |
| npm run green | exit 0; **1839 tests, 1839 pass, 0 fail**, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1839, floor 1839) |
| tests/FLOOR | 1833 before the merge, **1839** on main: 1833 plus the 6 P-2 tests |
| Focused | node --test on tests/art/p-2-vary-materials.test.ts and tests/recipe-parity.test.ts: exit 0, **8 tests, 8 pass, 0 fail**. Six are P-2 tests and two are recipe-parity tests |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 433 modules, 1457 dependencies, 0 violations. In-green depcruise: 225 modules, 664 dependencies |
| check-law | exit 0; check:law OK (src) |
| check-state | exit 0; check:state OK (src) |
| check-diff on main | exit 0; findings 0 |
| check-diff against ecaae67e | exit 0; findings 0 |
| check-diff against 4e679691 | exit 0; findings 0 |

Browser smokes ran after all automated gates and bake probes, one at a time. No other test run or browser smoke was running when each started, and each used a free port.

| Smoke | Result |
| --- | --- |
| b2s, port 9761 | **One solo run, exit 0; 37 ok, 0 fail, SMOKE PASS.** No rerun needed |
| b2s check 11 at 390 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1216×2048 unchanged, **2D canvas resizes 0** |
| b2s check 11 at 360 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1088×1920 unchanged, **2D canvas resizes 0** |
| f4b1, port 9762 | exit 0; **14 ok, 0 fail, SMOKE PASS** |

## 3. Material variation, goldens and regressions

**P2-R1:** deriveVaryMaterials(doc, 0) on tests/fixtures/p-2/hooded-mage-vary.json returns the authored doc.materials object itself, by the same reference. The authored materials are robe team_blue, dark iron, gold gold, skin skin, staff crate and orb glow.

At tiles 32 and 48, these bakes are byte-identical: the vary fixture at seed 0, the vary fixture with the seed omitted, the same fixture with vary.materials removed at seed 0 and with the seed omitted. The original hooded-mage fixture at seed 0 gives the same pixels too. SHA-256 **9cd67c270b91220e0e0bb8d6bb1ff95c00fc11c80117e4dd811228e867f430dd**. The stored document was unchanged.

| Base seed | Variant 1 | Variant 2 | Variant 3 | Variant 4 |
| --- | --- | --- | --- | --- |
| 0 | team_blue / water, 59671488d737 | team_blue / glow, 9cd67c270b91 | team_blue / glow, 9cd67c270b91 | team_blue / glow, 9cd67c270b91 |
| 10 | petal_purple / glow, 5e057a1bab37 | team_blue / petal_pink, 094a09fc60f0 | team_blue / glow, 9cd67c270b91 | team_red / glow, 5a20258485cb |

The cells show robe / orb and the start of the bake hash. Rolling the same base seed again gives the same four variants. This matches the reviewed build.

Both readRecipeDoc and validateArtRecipe accept the valid fixture. Both reject an unknown vary key (bad vary), an unknown top-level key (unknown key), an undeclared material (bad vary material "cloak"), an unknown ramp and an empty choice list (bad vary material "robe"), and 17 choices (vary material "robe" exceeds 16). In every case the stored document is unchanged.

**Screenshots:** the two Sketchbook PNGs stored on main under handback/step-p-2/r1/ were decoded and viewed. They are 1170×2532 for 390×844 and 1080×2400 for 360×800. At both sizes the preview shows the authored Hooded Mage, and the four Roll 4 cards match the open seed 0: the first card has the water orb, and the other three have the glow orb.

**Recipes and goldens:** 31 existing recipes baked at tiles 32 and 48 give **62 bakes**. All are byte-identical between base ecaae67e and main c887be40, including the full baked result. The combined golden digest is **9e22cbae5b10872545dd3522a22ddfbc2745606dac0b5b810e70f128fc1fe7d2** on both. The same bake list also equals the one recorded at the N-1 post-merge check. The pelican at tiles 32 and 48 is identical as well.

The 62 entries in tests/fixtures/p-2/existing-recipes.sha256 were recomputed on base and main: **62 checked, 0 differences** in bake, lint and Roll 4 on either commit.

| Golden | SHA-256, same on base and main |
| --- | --- |
| v1 moss-crate | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 |
| moss-crate lifted to v2 | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 |
| CRATE_32 | 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88 |
| CRATE_48 | 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984 |

The existing golden tests, including the five N-1 tests, the A2-1m2 golden test and the demo-template parity test, passed in green. No stored data or golden file changed between ecaae67e and main.

**N-1 ramps:** **45 ramps unchanged.** src/art/palette.json stays bfd10bf9029ec9a94ed5ac4c4ce056827655d529 and tools/art-bake/palette.json stays 61e14b76fc939f497f3f354d27336d9621fee3b1, byte-identical from N-1 main 79f552f8 through the P-2 base, tip, merge and current main. Both files parse to the same 45 ramps. RECIPE_V2_RAMPS is identical between base and main.

**Demo map:** objectsWithRecipes on data/templates/demo.tileproj gives **c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da**, 4 objects, on both base and main. No render, frame, play-stage or runtime file changed. b2s check 17 finds the drawn play-stage picture 0 px off at 390 and at 384. A2-1k holds, so no phone rows are required.

The step is non-UI and adds no Maker or play-stage surface, so no separate UI smoke was run.

## 4. Checklist tick

- p-2-docs-v2/checklist-tick-p-2-after-merge.patch, sha256 4c673b44149ba0842608685f34e2d34f12a8d4b8035a12cfcdd0b43c8a848176, matches its SHA256SUMS.
- The wording patch p-2-wording-in-place.patch, sha256 6184d0ea8bb524a2fb13f6321354eef2c267f98c9856f4207e244b01922d2009, is already on main: git apply --reverse --check on c887be40 exits 0.
- The tick contains one **<PR>** placeholder and one **<SHA>** placeholder. Replace <PR> with **256** and <SHA> with **4e679691**.
- On c887be40, git apply --check exits 0 for the original patch and for a filled copy. The filled copy has sha256 1dc73eb673d7dd918cf755aebb8b1a61e58bf5ab2b792005b68a45b0affb1acd and no remaining placeholders.
- The filled copy was applied only to a separate index. It changes only docs/maker/phase-1c4-checklist.md (+1 −1), marking P-2 on line 38 as done: "- [x] **P-2** (merged PR #256 4e679691, FLOOR 1839)". The checklist stays 164 lines and the plan stays 400. The shared patch was left unchanged.

## 5. End state

Remote main was c887be40a9c76bbc78c1ab651d70281a7f308ef9 at the start and at the end. gh-pages was still d1ba6d570ada9bb02cd916067ec0ef78e9d243c7. The working tree remained clean.

## 6. Non-blocking notes

1. Fill the two placeholders in the tick with PR 256 and SHA 4e679691 before pushing.
2. scripts/step-size.sh on current main against ecaae67e reports 452 changed lines because it also counts the 151-line build review. The product step itself is 301, or 228 without the fixture lines.
3. npm ci reported 10 vulnerabilities (9 moderate, 1 critical). package.json and package-lock.json are unchanged by this merge.
4. As recorded in the build review, three of the four Roll 4 cards at open seed 0 share one colour combination. P2-R5 allows repeated combinations.

**PASS.**
