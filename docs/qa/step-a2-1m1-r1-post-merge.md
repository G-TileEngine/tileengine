# Step A2-1m1 r1 Post-Merge Check — PR #253, outline and sel-out opt-outs

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Checked commit:** origin/main 6ea6d1460887bfe0ebd4096323d4c682c21e96df
- **Setup:** fresh anonymous clone with no credentials, temporary files in a separate folder beside the clone, and the system Chrome.

## Verdict

**PASS.** Every reference claimed for PR #253 matches. The merged tree equals the reviewed tip tree. All gates, both browser smokes, the pelican checks and the P-1 regression check pass.

## 1. Refs and trees

| Check | Result |
| --- | --- |
| Merge | 443b7dfccc8f7960cbba840576437205608370d4, "Merge PR #253: Phase 1c.4 A2-1m1 r1: outline and sel-out opt-outs". Tree **10243879e2dfb148c070690e7365eb17828772ca** |
| Parents | First: 67982c3bf7e76efd571991d00b83813959d4d489, the A2-1m1 v2 kit-docs commit. Second: reviewed tip 9ab17f5cb6db2d6c947b23674c62626f037d107d. True merge with two parents |
| Reviewed tip | Parent is the code head. Tree 10243879e2dfb148c070690e7365eb17828772ca, **equal to the merged tree**. The difference between the tip and the merge is empty |
| Code head | cb21c5124d21c4069029036d50a71de53acfbcd6, parent 67982c3b. Tree **7a3c473cb1979f582125ce9d8a76eccecaa374e6** |
| Reviewed diff | git diff --abbrev=7 67982c3b cb21c512 is byte-identical to the v2 kit diff, sha256 6d0940237b16e4c0e8186b3f22cc520c43dc869ded6842d3716b92a12d46ce11 |
| Recomputed trees | In a separate index, 67982c3b plus the v2 kit diff writes 7a3c473c. Adding the handback writes 10243879. git merge-tree --write-tree on the two parents writes the same tree |
| Handback | The tip adds only handback/step-a2-1m1/r1/HANDBACK.md, changed-files.txt and stat.txt. HANDBACK.md sha256 5dc07e91764e2c9c8ba2bb19e301c56ae3d70fb213e193d7fb825b72b0772adc, as reviewed. changed-files.txt and stat.txt equal the code diff |
| Main | 6ea6d1460887bfe0ebd4096323d4c682c21e96df, tree bca373734e52ab6380f62e5c1668a5308c290c4b. Its only parent is the merge. It adds only docs/qa/step-a2-1m1-r1-build-review.md |
| Build review | sha256 2181a870b3e0bc2e9801f94096f30e16e615a9fc7811f7658ca1cdc53f5fde52, byte-identical to the local locked review |
| PR #253 | Public GitHub API: closed, merged true, merged at 2027-01-01 16:41:14 Europe/London. Base main, head 9ab17f5c, merge commit 443b7dfc |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7 at the start and at the end, unchanged |

| File | Base blob | Merged blob | Lines |
| --- | --- | --- | --- |
| src/art/recipe-bake.ts | bd89e80893ef3853ee6596ab7f5158b435a98454 | 4bbb9c958cdc28e879bbb19dfad0391e7ee743d9 | +2 −2 |
| src/art/recipe-finish.ts | 7a7ea4d339b02f131ef24d981255c6b4bf1d7306 | 3fcff0cd6b3630aaf27c6437098e42fceaa800b5 | +19 −3 |
| src/art/sel-out.ts | d9bccb9c8af4ec411ebba7da657d2cb4168cc429 | b777a75cf434b32321582e93d6518b4918e1e5c5 | +5 −4 |
| src/art/sprite.ts | dfd5c5d413d9debdadd04c558e15f76febb616f5 | 82ceacae7a78377c81e02f6ebfec52a13e02df71 | +5 −4 |
| src/types/art-recipe-v2-grammar.ts | a51a3ed3a022997b886d4545bab159cbb51cbacd | cf6739432c368d51965c3c3486148860afef8e3d | +6 −2 |
| tests/FLOOR | b4a9699cfcab1ee4145ff528b45b79a9cb626b76 | e2241f09f57159f14fbce70aea841c01d59c3caf | +1 −1 |
| tests/art/a2-1m1-edges.test.ts | new | d23f2cf702897c0671e7cb3193fb0ef41abf2f52 | +173 |
| tests/fixtures/a2-1m1/pelican-bike.json | new | fb5716bf3771ab7ad9dd4977ac2b872d5b11269e | +1 |
| tests/fixtures/recipe-parity/cases.json | 65eb2077799dde398f25bec8629200f1bbefcfc7 | 2811534edbe566e9bbe6cae45672b48d0ccc46f7 | +11 −1 |

- All 9 files are identical at the code head, the reviewed tip, the merge, current main and in the working tree, and match the Files table in docs/maker/steps/step-a2-1m1.md. The step is 240 changed lines (+223 −17), within the 350 target.
- **Permanent pins unchanged (7/7)** at 67982c3b, the code head, the reviewed tip, the merge, current main and in the working tree: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a (4/4 verify), .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99.
- P-1's src/art/readability.ts is unchanged at 1998b36ba67d84c33ca585f2e1bf7e8bba503712.
- **Build law:** the added product lines contain no requestAnimationFrame, timer, clock, random call, new Map or Set, network call, storage access or chess reference. UNIT and TILE pipes are unchanged. The only changed product files are the four src/art files and src/types/art-recipe-v2-grammar.ts. No new entry or pack. git diff --check from 67982c3b to 6ea6d146 is clean.
- **Symlinks and box paths:** the only symlink is the pre-existing tools/maker/catalogue.json. box-paths.ts passes on the handback, the build review and the tick folder. A raw grep of the full diff from 67982c3b to 6ea6d146 finds 0 hits.

## 2. Automated gates on main 6ea6d146

| Gate | Result |
| --- | --- |
| npm ci | exit 0, 135 packages added |
| npm run green | exit 0; **1821 tests, 1821 pass, 0 fail**, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1821, floor 1821) |
| tests/FLOOR | 1813 before the merge, **1821** on main: P-1's 1813 plus the 8 A2-1m1 tests |
| Focused | node --test on a2-1m1-edges, recipe-parity, a2-1c-finish and a1-1h-sel-out: exit 0, **22 tests, 22 pass, 0 fail** |
| P-1 regression | tests/art/p-1-unarmed-readability.test.ts: exit 0, 7 tests, 7 pass, 0 fail |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 433 modules, 1457 dependencies, 0 violations |
| check-law | exit 0; check:law OK (src) |
| check-state | exit 0; check:state OK (src) |
| check-diff against 67982c3b | exit 0; findings 0 |

Browser smokes ran after all automated gates and bake probes, one at a time. Each waited until no other test run or headless Chrome was running, and started on a free port.

| Smoke | Result |
| --- | --- |
| b2s, port 9622 | **One solo run, exit 0; 37 ok, 0 fail, SMOKE PASS.** No rerun needed |
| b2s check 11 at 390 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1216×2048 unchanged, **2D canvas resizes 0** |
| b2s check 11 at 360 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1088×1920 unchanged, **2D canvas resizes 0** |
| f4b1, port 9623 | exit 0; **14 ok, 0 fail, SMOKE PASS** |

## 3. Pelican, goldens and P-1 regression

Pelican bakes use tests/fixtures/a2-1m1/pelican-bike.json, seed 0, tile 32. The default recipe has 334 authored pixels.

| Bake | Cleared | Added | Authored pixels changed | Opaque | Lint |
| --- | ---: | ---: | ---: | ---: | --- |
| before, same on base 67982c3b and main | 0 | 0 | 0 | 539 | 100 |
| opt-out only, outline false on the six thin parts | 46 | 0 | 0 | 493 | 100 |
| per-op outline true | 0 | 0 | 0 | 539 | 100 |
| **unarmed finish.outline "none"** | 205 | 0 | 0 | 334 | **100** |
| "none" plus per-op outline true | 205 | 0 | 0 | 334 | 100 |
| "none" plus per-op outline false | 205 | 0 | 0 | 334 | 100 |
| body_w marked weapon, outline ink | 0 | 0 | 0 | 539 | 100 |
| **body_w marked weapon, "none"** | 205 | 0 | 0 | 334 | **75**, readability1x fails only on **weaponMerged** |

- Under "none", per-op outline true, false and absent produce identical pixels, sha256 505dace38a14352367a0dfa7ff252f0fa7929c74c6ce718fc229d3c5b598d7f0.
- The weapon-marked copy is compared with its own before bake. Its "none" bake differs from the unarmed "none" bake in 23 pixels, all owned by body_w, as recorded in the build review.
- The before, opt-out and "none" bakes are pixel-identical to the three 1x PNGs of the v2 kit and, enlarged with nearest neighbour, to its three 8x PNGs. The opt-out bake is also pixel-identical to DSK's pelican-outline-false-thin-1x.png.
- No baked input document changed. Both readers still reject finish.holes "open" and "fill", and finish.outline "None", with bad finish, without rewriting the document.

**Goldens:** 170 bakes on base 67982c3b and on main 6ea6d146 are identical, including the full baked result. They cover data/recipes, all 24 BG-1a fixtures, moss-crate lifted to v2, and explicit "tinted" and "ink", at tiles 32 and 48. moss-crate@1 at tile 32 is 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6.

**Demo map:** objectsWithRecipes on data/templates/demo.tileproj gives **c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da**, 4 objects, on both base and main. No render, frame, play-stage or runtime file changed. b2s check 17 finds the drawn play-stage picture 0 px off. Drawn play-stage pixels are unchanged, so no phone rows are required.

**P-1 regression:** unarmed B1 still scores **100** as a character and passes gateReadability1x with no reasons. Its pixels are 8b6e78ca67fd6b1c37c40b6a9ffc204590e351387872a9f0a514d906aaaecace. The unarmed, weapon-role and role-less B1 reports and pixels are identical to base. The weapon-role copy still gets the weapon check, and the role-less copy keeps the fallback.

The step is non-UI and adds no Maker or play-stage surface, so no separate UI smoke was run.

## 4. Checklist tick

- a2-1m1-docs-v2/checklist-tick-a2-1m1-after-merge.patch, sha256 3b70700100b74943e711904e466ec8409dbd6bf3bdd6c418aac152bd2012dc35, matches its SHA256SUMS.
- It contains the placeholders PR and SHA, once each. In the patch they are written between angle brackets. Replace the PR placeholder with **253** and the SHA placeholder with **443b7dfc**.
- On 6ea6d146, git apply --check exits 0 for the original patch and for a filled copy. The filled copy has sha256 fd6243f7439c9114e822225e313f6e3b0be0620899e0fbd647a2d818910697a6.
- The filled copy was applied only to a separate index. It adds one line after line 20 of docs/maker/phase-1c4-checklist.md, recording A2-1m1 as merged with FLOOR 1821. A2-1m stays open until A2-1m2 (finish.holes) merges. The shared patch was left unchanged.

## 5. End state

Remote main was still 6ea6d1460887bfe0ebd4096323d4c682c21e96df and gh-pages was still d1ba6d570ada9bb02cd916067ec0ef78e9d243c7. The working tree remained clean.

## 6. Non-blocking notes

1. Fill the two placeholders in the tick before pushing.
2. The reference table in docs/maker/steps/step-a2-1m1.md, lines 112–113, still prints lint 75 for the unarmed "none" pelican. The current value is 100 since P-1. Guide lines 39 and 53, the tests and the committed handback give the correct values. This drift was already accepted in the build review.
3. A2-1m2 still needs the carried pixel test from CN-039a: with finish.outline "none", finish.holes absent, "fill" and "open" give identical pixels. The plan, the checklist and this guide do not name that specific test.
4. scripts/step-size.sh on current main against 67982c3b reports 351 changed lines because it also counts the 111-line build review. The product step itself is 240.
5. npm ci reported 10 vulnerabilities (9 moderate, 1 critical). package.json and package-lock.json are unchanged by this merge.

**PASS.**
