# Step W-1b r1 Post-Merge Check — PR #258, action clips, atlas cache and loader caps

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Checked commit:** origin/main 926e0a4771b567658e82400a5121500446563c55
- **Setup:** fresh anonymous full-history clone over HTTPS, temporary files in a separate folder beside the clone, and the system Chrome.

## Verdict

**PASS.** PR #258 was merged correctly, and main 926e0a47 passes every requested ref check, gate, smoke and regression check. The W-1b checklist tick applies cleanly and closes the W-1 row.

## 1. Refs and trees

| Check | Result |
| --- | --- |
| PR #258 | Public GitHub API: HTTP 200, closed, merged true, merged at 2027-01-02 04:35:25 Europe/London. Base main, head step/w-1b-r1-chatA at 4b67162a, merge commit 68b6ee99 |
| Merge | 68b6ee99c0ae912dc530a4cf7c84b83705d1bff1, "Merge PR #258: Phase 1c.4 W-1b r1: action clips, atlas cache and loader caps". Tree **86b2cff302c986cc90365a42744946cc2109bf70** |
| Parents | First: a5ec3387de2a40e0a728f750e1c2209f9c14031f. Second: reviewed tip 4b67162a35cc0cb80a620a884aa282f41a9509c9. True merge with two parents |
| Pre-merge main | a5ec3387 has the kit base 99b3ccd5de75beecd9f7b4624be6ade609df0bae as its only parent and adds only docs/maker/steps/step-w-1b.md and docs/qa/step-w-1b-r1-kit-review.md |
| Reviewed tip | 4b67162a35cc0cb80a620a884aa282f41a9509c9, parent is the code head. Tree **86b2cff302c986cc90365a42744946cc2109bf70**, **equal to the merged tree**. git diff between the tip and the merge is empty |
| Code head | b7d15b6d2cbfa381f8bf65b925a0b99e8be1b9ae, parent a5ec3387. Tree **d10e8f0f50af994aea511d8e879d9282e167edc5** |
| Reviewed diff | git diff --abbrev=7 a5ec3387 b7d15b6d is byte-identical to the W-1b r1 kit diff, sha256 b9d878687dfa9371ef5a18b06d4440122b84123e75293c3af49df37f62856867 |
| Recomputed trees | In a separate index, 99b3ccd5 plus the kit diff writes the kit trial tree 61c085782c5c89db6bd6865668d5d255dd2942bd. The same diff on a5ec3387 writes d10e8f0f50af994aea511d8e879d9282e167edc5. git merge-tree --write-tree on the two parents writes 86b2cff3 |
| Handback | The tip adds only 5 files under handback/step-w-1b/r1/: HANDBACK.md, changed-files.txt, stat.txt and two atlas PNGs. HANDBACK.md sha256 b9d83229a4ed4105d8fdaa469bfcebdfb9af147adfdeb4d4bf1f15c141211a0d, as reviewed. changed-files.txt and stat.txt match the code diff |
| Identity | Author and committer of the base, code head, tip, merge and main are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7 at the start and at the end, unchanged |

### Docs commit after the merge

926e0a4771b567658e82400a5121500446563c55, "docs(qa): add step W-1b r1 build review", has the merge 68b6ee99 as its only parent. Its tree is 1fb4759bd999ded2fb1e52ab14a6649a53a05908. It adds only docs/qa/step-w-1b-r1-build-review.md.

| File on main | Blob | SHA-256 |
| --- | --- | --- |
| docs/qa/step-w-1b-r1-kit-review.md | ad3ba5d90770064d33ca075975816a08f2a9f94c | c6811396d51e21220a1746e95b8cd4b4c486129b25668074fa16e44b460fe2b8 |
| docs/qa/step-w-1b-r1-build-review.md | 53d418e9fea41383004a18ec73b19b028d028e8c | b91103fcd08169006924883db7dcad96bc4446ed60116da81d494296d5bc94c9 |
| docs/maker/steps/step-w-1b.md | 34f334861aa62f3b00c8bd44b5317857ea340d02 | a51f28cc453ab9f4ae32f00280c4fc7b3122799633cccc6a6c1b4bbfcd0e33e1 |

- Every file above is byte-identical to its shared copy.
- The W-1b r1 kit review c6811396 and the W-1b guide are unchanged from a5ec3387 through the code head, the tip, the merge and current main.
- The merge-to-main difference is exactly the build review. **No src or test file changed after the merge**, and neither did any tools, data, script or package file.

### Merged files and build law

| File | Base blob | Merged blob | Lines |
| --- | --- | --- | --- |
| src/art/index.ts | 4ebc2bd5c95020b6e0b457fb9941f4a3f9ff92cb | c52db13ff9c88920b20dbbfb77feb5a7ad30ec76 | +2 −2 |
| src/art/recipe-cache.ts | eb4f6ee631286b98b20137483a1041f502956cf3 | 869af0dcc203985a9a2ec72a48fda220a8f73cb9 | +50 −1 |
| src/art/recipe-clips.ts | f8b9d6661316d5599c8f297e062f2182954fa452 | e7ac5a975305778f90cea288c948c95c56d73c58 | +18 −0 |
| src/project/read/index.ts | 25fe26611e0b8a5da192b012136df074721ee26e | ff7fd5d65dc33353007a11c6692c9c71629e862c | +1 −1 |
| src/project/read/project-recipes.ts | 0e475dbbdb907f6d5785cd35d5ba9e29a57e5a38 | ad33da52e341122e380defc701ed6bc1f91171d8 | +8 −1 |
| src/project/read/recipe.ts | 058e676551b125ee1a45ab3d74fdfff288e45179 | 233c8d90cae4983527e3af7e24719a6cb8013e4a | +4 −1 |
| src/runtime/render/frames.ts | ad23c6f5b5346dc8f9301cc27951ae0b2c7e800c | e10dced0258c528a926274780816a6e0058e1359 | +3 −0 |
| src/runtime/render/index.ts | 6aec50fc8efa3b2488e44230f1e1195f059ac808 | 4cfa8885f7b485d7e766864aa84157feda4f534a | +1 −1 |
| src/runtime/render/types.ts | 2e1c04bfc643cbb0f511675177cc6e4f9e634ba4 | 797d52a46a436dcf35169d1ba490639ceddc1095 | +1 −1 |
| src/runtime/scene/world-scene.ts | fc8681161050132ea2881b082bcd0b1ee458bf9c | 95682de3c13c68af43e1e3bcf6ff73856bc60451 | +12 −3 |
| tests/FLOOR | f625eb6ab6abaebfe94176fa9c5ad9b74e049598 | e1d33be0896707f159a1aff1381ff6ee6964f204 | +1 −1 |
| tests/art/w-1b-clips-runtime.test.ts | new | 611fbc96765d59c9b018fec39bec45000f7c85b1 | +169 −0 |
| tests/fixtures/w-1b/synthetic-action-clips.json | new | dca6b62d5636437f62a009fdfe4d3bb1ae848e11 | +1 −0 |
| tools/export/bake-recipes.ts | 2d7dd9f4f19350065e6d2b8c30d478ddab04f870 | 576dc8fb3f998bdc07d9c6610a117c302be1c3b9 | +9 −2 |
| tools/maker/project-files.ts | a58f1f53c490449d8977501b15e08c9547fefde9 | 863cf64020a2326a1c3d5057efb3a0bec635c319 | +12 −0 |
| tools/maker/store.ts | ff4638b627b9611677980fde5911029c49356d58 | 1326d04cbd4de553e0113c6bbe5a1ff2886f6d3d | +74 −2 |
| tools/play-stage/art.ts | 392c37c3b1966cffe5b21125e46e59460de9a5fc | 2164b02d864e4a05055f2f96d35ffac9224cb354 | +2 −1 |

- All 17 files are identical at the code head, the reviewed tip, the merge, current main and in the working tree, and match the Files table in docs/maker/steps/step-w-1b.md. The seventeen sha256 values in HANDBACK.md match the shipped files.
- The code commit against a5ec3387 changes 385 lines (+368 −17). G7 excludes the 1-line test fixture tests/fixtures/w-1b/synthetic-action-clips.json, so the counted size is **384**, under the 400 counted cap.
- **Permanent pins unchanged (7/7)** at 99b3ccd5, a5ec3387, the code head, the reviewed tip, the merge, current main and in the working tree: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a (4/4 verify), .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99.
- **Build law:** the added product lines contain no requestAnimationFrame, timer, clock, Math.random, network call, storage access or chess reference. There is still one clock and one rAF. UNIT and TILE pipes are unchanged. No copied chess trees and no new entry or pack. The seventeen files are the guide's file list; no W-2 playback or UI change was added. The new atlas cache is the one sanctioned by CN-043 line 61 and is bounded by 32 entries and 32 MiB (Law 13). Invalid stored clip values remain unchanged (Law 10). git diff --check is clean on the code commit and on the post-merge docs commit; the handback file has one trailing space, noted below.
- **Symlinks and box paths:** the only symlink is the pre-existing tools/maker/catalogue.json. box-paths.ts passes on the handback, the two review docs and the tick folder. A raw grep of the full diff from a5ec3387 to 926e0a47 and of the commit messages finds 0 hits.

## 2. Automated gates on main 926e0a47

| Gate | Result |
| --- | --- |
| npm ci | exit 0, 135 packages added |
| npm run green | exit 0; **1847 tests, 1847 pass, 0 fail**, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1847, floor 1847) |
| tests/FLOOR | 1843 before the merge, **1847** on main: 1843 plus the 4 W-1b tests |
| Focused | node --test on tests/art/w-1b-clips-runtime.test.ts, tests/art/w-1a-recipe-clips.test.ts, tests/art/re1c1-cache.test.ts, tests/project/re1c1-recipe-doc.test.ts, tests/project/re1c2-project-recipe.test.ts, tests/recipe-parity.test.ts, tests/runtime/scene/world-scene.test.ts and tests/art/re1d-recipe-fixes.test.ts: exit 0, **41 tests, 41 pass, 0 fail** |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 434 modules, 1466 dependencies, 0 violations. In-green depcruise: 226 modules, 671 dependencies |
| check-law | exit 0; check:law OK (src) |
| check-state | exit 0; check:state OK (src) |
| check-diff on main | exit 0; findings 0 |
| check-diff against a5ec3387 | exit 0; findings 0 |
| check-diff against 68b6ee99 | exit 0; findings 0 |

Browser smokes ran after all automated gates and bake probes, one at a time. No other test run or browser smoke was running when each started, and each used a free port.

| Smoke | Result |
| --- | --- |
| b2s, port 9765 | **One solo run, exit 0; 37 ok, 0 fail, SMOKE PASS.** No rerun needed |
| b2s check 11 at 390 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1216×2048 unchanged, **2D canvas resizes 0** |
| b2s check 11 at 360 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1088×1920 unchanged, **2D canvas resizes 0** |
| f4b1, port 9766 | exit 0; **14 ok, 0 fail, SMOKE PASS** |

## 3. Clips, cache, goldens and regressions

**Action atlas:** baking tests/fixtures/w-1b/synthetic-action-clips.json gives one **168×28** atlas, RGBA sha256 ee775fa0c6820f5e200726d9b56bced9f51ee4d0a28cef4676b1acefd8abe101. A repeat bake is byte-identical. Frames are idle_0 24×28 at x 0, then slash_0, slash_1, walk_down_0 and walk_down_1, each 36×28, at x 24, 60, 96 and 132. Slash exports steps [1, 2, 1], ms [90, 120, 110], loop false, hitStop step and offsets [[-7, 0], [-3, -1], [-6, 0]]. Each of the five unique frames differs **0 px** from its separately baked frame.

**Cache bounds:** default limits are RECIPE_ATLAS_CACHE_MAX = 32 and RECIPE_ATLAS_CACHE_MAX_BYTES = 32 MiB (33554432), matching BAKE_BUDGET.
- After 40 distinct refs, the default cache holds **32 entries and 602112 bytes**. An entry refreshed by a hit stays, and the least recently used entry is evicted.
- With a byte limit of 20000, after 8 refs the cache holds **1 entry and 18816 bytes**. With a byte limit of 18815, one below that atlas size, the bake returns successfully and the cache stores 0 entries and 0 bytes.
- Mutating a returned atlas does not change the next hit. No product code in src or tools calls createRecipeAtlasCache; it is exported for later loading and is not on the frame path.

**world-scene note():** src/runtime/scene/world-scene.ts has one call to note(), at line 216, inside **if (!reuse)**. reuse holds when the cached scene has the same assets, layers, style and reduce setting. note() also returns immediately for an asset already in its seen set. A runtime probe tracked reads of a sprite's clips: the first scene read them once and emitted one clipHitStopInvalid and one clipOffsetsInvalid warning; the next nine clocked scenes read them 0 times. Changing layers caused a non-reuse pass, but the already seen asset was not scanned again. The tileset on the layer emitted no warning, and the stored invalid sprite values stayed unchanged.

**Screenshots:** the two handback PNGs stored on main were decoded and viewed. They are 1170×2531 for 390×844 and 1080×2399 for 360×800. Both show "idle slash walk atlas 168x28" and five figures: idle, two slash poses and two walk_down poses.

**Recipes and goldens:** 31 existing recipes baked at tiles 32 and 48 give **62 bakes**. All are byte-identical between base a5ec3387 and main 926e0a47, including the full baked result. The combined golden digest is **9e22cbae5b10872545dd3522a22ddfbc2745606dac0b5b810e70f128fc1fe7d2** on both, the same as at the W-1a post-merge check. The pelican at tiles 32 and 48 is identical as well.

The 62 entries in tests/fixtures/p-2/existing-recipes.sha256 were recomputed on base and main: **62 checked, 0 differences** in bake, lint and Roll 4 on either commit.

| Golden | SHA-256, same on base and main |
| --- | --- |
| v1 moss-crate | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 |
| moss-crate lifted to v2 | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 |
| CRATE_32 | 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88 |
| CRATE_48 | 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984 |

No stored data or existing golden file changed between a5ec3387 and main. The new test fixture is synthetic-action-clips.json; the only new PNGs are the two handback screenshots.

**N-1 ramps:** **45 ramps unchanged.** src/art/palette.json stays bfd10bf9029ec9a94ed5ac4c4ce056827655d529 and tools/art-bake/palette.json stays 61e14b76fc939f497f3f354d27336d9621fee3b1, byte-identical from N-1 main 79f552f8 through the W-1b base, tip, merge and current main. Both files parse to the same 45 ramps. RECIPE_V2_RAMPS is identical between base and main.

**P-2 behaviour:** src/art/recipe-bake.ts and src/art/recipe-vary.ts are unchanged. deriveVaryMaterials at seed 0 returns the authored materials. At tiles 32 and 48, the vary fixture at seed 0 and with the seed omitted, the same fixture without vary.materials at seed 0 and with the seed omitted, and the original hooded-mage fixture at seed 0 all give SHA-256 9cd67c270b91220e0e0bb8d6bb1ff95c00fc11c80117e4dd811228e867f430dd.

| Base seed | Variant 1 | Variant 2 | Variant 3 | Variant 4 |
| --- | --- | --- | --- | --- |
| 0 | team_blue / water, 59671488d737 | team_blue / glow, 9cd67c270b91 | team_blue / glow, 9cd67c270b91 | team_blue / glow, 9cd67c270b91 |
| 10 | petal_purple / glow, 5e057a1bab37 | team_blue / petal_pink, 094a09fc60f0 | team_blue / glow, 9cd67c270b91 | team_red / glow, 5a20258485cb |

The cells show robe / orb and the start of the bake hash. Rolling the same base seed again gives the same four variants. Both readRecipeDoc and validateArtRecipe accept the valid fixture and reject an unknown vary key, an unknown top-level key, an undeclared material, an unknown ramp, an empty choice list and 17 choices, without changing the stored document. The full probe output is identical on base and main and matches the P-2 post-merge check.

**W-1a behaviour:** tests/fixtures/w-1a/synthetic-clips.json still bakes a **96×28** atlas, RGBA sha256 5788c29da2a6972905673982d3a3b00cf000780f972b66a38bbcceafaf992c7d, with the same three frames. Each frame differs 0 px from its separate bake. Deleting loop from both clips exports **loop true** for both; explicit **loop false** stays false; explicit true stays true. Baking does not rewrite the input documents.

**Demo map:** objectsWithRecipes on data/templates/demo.tileproj gives **c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da**, 4 objects, on both base and main. The W-1b changes add clip metadata and validation helpers; tools/play-stage/art.ts preserves the new clip metadata, and world-scene.ts emits warnings once on non-reuse. b2s check 17 finds the drawn play-stage picture 0 px off at 390 and at 384. A2-1k holds, so no phone rows are required.

The step is non-UI and adds no Maker or play-stage surface, so no separate UI smoke was run.

## 4. Checklist tick

- w-1b-docs/checklist-tick-w-1b-after-merge.patch, sha256 2edcefaab787cbf9350f79627fb3579bfc1f4928f7249ce7abf2dc1e2c562566, matches its SHA256SUMS (edb82539d9828d8ca55f8c76b32f5abece6594e8b6590c38f90dad35d3a3b056).
- **The tick has no placeholders.** The only angle-bracket text is the pre-existing description term `walk_<direction>`.
- On 926e0a47, git apply --check exits 0 for the tick as given. It was applied only to a separate index. It changes only docs/maker/phase-1c4-checklist.md (+1 −1). Line 39 changes from "- [ ] **W-1** (Part 1 W-1a merged; Part 2 W-1b open)" to "- [x] **W-1** (Part 1 W-1a merged PR #257 44da265a; Part 2 W-1b merged, FLOOR 1847)". **This closes the W-1 row.** No other text on that line or in the file changes. The checklist stays 164 lines and the plan stays 400. The shared patch was left unchanged.

## 5. End state

Remote main was 926e0a4771b567658e82400a5121500446563c55 at the start and at the end. gh-pages was still d1ba6d570ada9bb02cd916067ec0ef78e9d243c7. The working tree remained clean.

## 6. Non-blocking notes

1. scripts/step-size.sh on current main against a5ec3387 reports 532 changed lines because it also counts the 147-line build review. The product step itself is 385, or 384 without the fixture line.
2. npm ci reported 10 vulnerabilities (9 moderate, 1 critical). package.json and package-lock.json are unchanged by this merge.
3. As recorded in the build review, the two handback screenshots are one pixel shorter than the device-scale viewport height, and their captured scale differs slightly from an exact 2× device block. The atlas bytes and the frame comparisons pass.
4. handback/step-w-1b/r1/HANDBACK.md line 120 has a trailing space, which git diff --check reports. The file is identical to the reviewed handback, and the code files are clean.

**PASS.**
