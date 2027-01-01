# Step A2-1m2 r1 Post-Merge Check — PR #254, finish.holes fill and open

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Checked commit:** origin/main 1f963acb8b2b5e8f53a2fb487a05537251df6f9b
- **Setup:** fresh anonymous clone with no credentials, temporary files in a separate folder beside the clone, and the system Chrome.

## Verdict

**PASS.** Every reference claimed for PR #254 matches. The merged tree equals the reviewed tip tree, and both commits on top of the merge are docs only. All gates, both browser smokes, the binding fill/open test, the pelican checks and the regressions pass.

## 1. Refs and trees

| Check | Result |
| --- | --- |
| Merge | 7fc554fc72c516a8a379094a58c025ba4d3b811b, "Merge PR #254: Phase 1c.4 A2-1m2 r1: finish.holes fill and open". Tree **0565105bf5cfad079e6e1c296a113faaf3cd0a54** |
| Parents | First: ce805073c896c53ffd4cf99e96474598ba4faca0, the docs-only A2-1m2 v2 kit guide and kit review commit. Second: reviewed tip faf77af2931038a580985864afc29962f474f4c8. True merge with two parents |
| Reviewed tip | Parent is the code head. Tree 0565105bf5cfad079e6e1c296a113faaf3cd0a54, **equal to the merged tree**. The difference between the tip and the merge is empty |
| Code head | 91ef5dbf8cc96118635490913db8b83bb3d6017a, parent ce805073. Tree **a378f2c091289dd40a122d1328393f47c866e2f0** |
| Reviewed diff | git diff --abbrev=7 ce805073 91ef5dbf is byte-identical to the v2 kit diff, sha256 9d05b9d18ef93a880d204224af0fb5a7f247853c590c03e0cd9247ac145e5a42 |
| Recomputed trees | In a separate index, ce805073 plus the v2 kit diff writes a378f2c0. Adding the handback writes 0565105b. git merge-tree --write-tree on the two parents writes the same tree |
| Handback | The tip adds only handback/step-a2-1m2/r1/HANDBACK.md, changed-files.txt and stat.txt. HANDBACK.md sha256 c3205c61e6d959a3a57b31c1322c11830a233ef1435f3f7083da5e04e2b32b56, as reviewed. changed-files.txt and stat.txt equal the code diff |
| PR #254 | Public GitHub API: closed, merged true, merged at 2027-01-01 21:02:50 Europe/London. Base main, head faf77af2, merge commit 7fc554fc |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7 at the start and at the end, unchanged |

### Two docs commits after the merge

| Commit | Change |
| --- | --- |
| 698bbd2e078048ef9572ac7271f8177f747e0ec6 | Only parent is the merge. Adds only docs/qa/step-a2-1m2-r1-build-review.md |
| 1f963acb8b2b5e8f53a2fb487a05537251df6f9b | "docs(maker): combat-first order v3 + QA reviews v2 and v3". Only parent is 698bbd2e. Changes only the checklist, the slice plan and the new combat-first annex, and adds the two combat-first review docs |

| File | SHA-256 |
| --- | --- |
| docs/qa/step-a2-1m2-r1-build-review.md | b484d23fe92838a16fb83375b2f4456efcf2a7c8606e419015693e0c2517875b |
| share/combat-first-order-docs-v3/combat-first-order-v3.patch | a30970bb9922afc73afb7b97a0d28aa42b64736fcf18a21591d03efcc804032a |
| docs/maker/phase-1c4-combat-first-order.md (annex) | 3ea0d4143174d3ab773ed6250fcb3177b2bed35ee2f0106634f6878964942be4 |
| docs/maker/phase-1c4-slice-plan.md | 30e9eea9278b88207ef752b107ad38ef7655015daeaf9250a460f75b15d8caca |
| docs/maker/phase-1c4-checklist.md | c994bef1e7e9f48505f9d90836ed27f7ea3d35334ea10c09dfa078a1cdd8119a |
| docs/qa/step-combat-first-order-v2-review.md | 7930b18fbbff9cee265db4bb17fa0410f26f1aed53d4da45a38004a860d0a18f |
| docs/qa/step-combat-first-order-v3-review.md | 62f39572e18ff73ada2b2a6cf6e001d50e192319cfc273503d076fdd0f35ecd2 |

- Every file on main is byte-identical to its shared copy. The combat-first SHA256SUMS verifies 4/4.
- Applying the combat-first patch to 698bbd2e in a separate index, then adding the two combat-first reviews, writes exactly the main tree 1ecc96fccd215b4ff7d48912182d44fdc0b8ab58.
- The merge-to-main difference is exactly these six docs files. No src, test, tools, data, script or package file changed after the merge.

### Merged files and build law

| File | Base blob | Merged blob | Lines |
| --- | --- | --- | --- |
| src/art/recipe-finish.ts | 3fcff0cd6b3630aaf27c6437098e42fceaa800b5 | f6136e4f77b8ccccda2005fd0ac1374a27fa18c0 | +38 −2 |
| src/types/art-recipe-v2-grammar.ts | cf6739432c368d51965c3c3486148860afef8e3d | 954929a56d508c361d04b07809f5609fc033ce8f | +2 −1 |
| tests/FLOOR | e2241f09f57159f14fbce70aea841c01d59c3caf | a4a445d2a558c6292152a195d2ada75809fa1cff | +1 −1 |
| tests/art/a2-1m1-edges.test.ts | d23f2cf702897c0671e7cb3193fb0ef41abf2f52 | e4b82773215447b527173f68a4d8a635a4bf357a | +2 −2 |
| tests/art/a2-1m2-holes.test.ts | new | 972d15f41a5e4c942a78c60f609dfb09482cc03d | +164 |
| tests/fixtures/recipe-parity/cases.json | 2811534edbe566e9bbe6cae45672b48d0ccc46f7 | 82c1bdcd140ff615f32131e5715427745010e85d | +8 −2 |

- All 6 files are identical at the code head, the reviewed tip, the merge, current main and in the working tree, and match the Files table in docs/maker/steps/step-a2-1m2.md. scripts/step-size.sh at the code head against ce805073 reports 223 changed lines (+215 −8).
- **Permanent pins unchanged (7/7)** at ce805073, the code head, the reviewed tip, the merge, both later docs commits and in the working tree: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a (4/4 verify), .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99.
- src/art/readability.ts is unchanged at 1998b36ba67d84c33ca585f2e1bf7e8bba503712.
- **Build law:** the added product lines contain no requestAnimationFrame, timer, clock, random call, new Map or Set, network call, storage access or chess reference. UNIT and TILE pipes are unchanged. No copied chess trees and no new entry or pack. The only product files are src/art/recipe-finish.ts and src/types/art-recipe-v2-grammar.ts. FINISH_DEFAULTS.holes is "fill" (Law 12). Both readers leave the stored document unchanged, including for invalid values (Law 10). git diff --check from ce805073 to 1f963acb is clean.
- **Symlinks and box paths:** the only symlink is the pre-existing tools/maker/catalogue.json. box-paths.ts passes on the handback, the new docs, the tick folder and the combat-first docs folder. A raw grep of the full diff from ce805073 to 1f963acb finds 0 hits.

## 2. Automated gates on main 1f963acb

| Gate | Result |
| --- | --- |
| npm ci | exit 0, 135 packages added |
| npm run green | exit 0; **1828 tests, 1828 pass, 0 fail**, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1828, floor 1828) |
| tests/FLOOR | 1821 before the merge, **1828** on main: A2-1m1's 1821 plus the 7 A2-1m2 tests |
| Targeted | node --test on a2-1m2-holes, a2-1m1-edges, recipe-parity and a2-1c-finish: exit 0, **24 tests, 24 pass, 0 fail** |
| P-1 regression | tests/art/p-1-unarmed-readability.test.ts: exit 0, 7 tests, 7 pass, 0 fail |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0; 433 modules, 1457 dependencies, 0 violations |
| check-law | exit 0; check:law OK (src) |
| check-state | exit 0; check:state OK (src) |
| check-diff against ce805073 | exit 0; findings 0 |
| check-diff against 7fc554fc | exit 0; findings 0 |

Browser smokes ran after all automated gates and bake probes, one at a time. Each waited until no other test run or headless Chrome was running, and started on a free port.

| Smoke | Result |
| --- | --- |
| b2s, port 9622 | **One solo run, exit 0; 37 ok, 0 fail, SMOKE PASS.** No rerun needed |
| b2s check 11 at 390 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1216×2048 unchanged, **2D canvas resizes 0** |
| b2s check 11 at 360 | s 18 down to 5 and back, 27 steps: texStorage2D 0, GL canvas 1088×1920 unchanged, **2D canvas resizes 0** |
| f4b1, port 9623 | exit 0; **14 ok, 0 fail, SMOKE PASS** |

## 3. Binding test, pelican, goldens and regressions

**Binding test:** tests/art/a2-1m2-holes.test.ts lines 84–90, "A2-1m2 binding: holes fill and open give identical pixels wherever no enclosed holes exist", passed in green and in the targeted run. It compares real baked RGBA. Independent bakes at seed 0, tile 32:

| Recipe | Size | Enclosed holes | Absent | fill | open |
| --- | --- | --- | --- | --- | --- |
| moss-crate lifted to v2 | 19×27 | 0 | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 | identical | identical |
| stone-lantern@1 | 20×28 | 0 | 9ae5fe89179fd0992c65cf14e0e2356620cb2b35f187bff6a7b43ecef88f8bf1 | identical | identical |

**Pelican:** tests/fixtures/a2-1m1/pelican-bike.json, seed 0, tile 32, 36×32. The default recipe has 334 authored pixels and 75 enclosed non-authored pixels.

| Bake | Cleared | Added | Authored pixels changed | Opaque | Lint | Pixel SHA-256 |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| before, same on base ce805073 and main | 0 | 0 | 0 | 539 | 100 | 348e4729644b84b649f7779f9396bc450178b6ef803dcf9e8e832b807562361a |
| holes "fill" | 0 | 0 | 0 | 539 | 100 | 348e4729644b84b649f7779f9396bc450178b6ef803dcf9e8e832b807562361a |
| **holes "open"** | **70** | 0 | 0 | 469 | **100** | 87c47fe0054f28ac57bb2357e5fbffb5d23f14ecd1fb65ddd6d1de02d3786514 |
| **holes "open" plus outline false on the six thin parts** | **94** | 0 | 0 | 445 | **100** | 4b372059fce20b0202a8b16fa3f4c59c2c6dd9eb4c9c587ad21267d742b855f7 |
| **unarmed finish.outline "none"** | 205 | 0 | 0 | 334 | **100** | 505dace38a14352367a0dfa7ff252f0fa7929c74c6ce718fc229d3c5b598d7f0 |
| body_w marked weapon, "none" | 205 | 0 | 0 | 334 | 75, weaponMerged | 2954ddf56ed8ec65c3966a4c5cd9cbba26944b15bf8b309c4d7ee99f4b687dca |

- The before, "open" and "open" plus opt-out bakes are pixel-identical to the three 1x PNGs of the v2 kit.
- With finish.outline "none", holes absent, "fill" and "open" give identical pixels. The carried CN-039a test from the A2-1m1 post-merge check is now present and passes.
- Both readRecipeDoc and validateArtRecipe accept "fill" and "open", reject "Open" and "closed" with bad finish holes, and reject a bad outline together with bad holes with bad finish.

**Goldens:** 56 bakes on base ce805073 and on main 1f963acb are identical, including the full baked result. They cover data/recipes and all BG-1a hardened and naive fixtures at tiles 32 and 48. The default A2-1m2 pelican also matches base. The golden test additionally checks explicit "fill" on v2 recipes, including all 24 BG-1a fixtures.

**Demo map:** objectsWithRecipes on data/templates/demo.tileproj gives **c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da**, 4 objects, on both base and main. No render, frame, play-stage or runtime file changed. b2s check 17 finds the drawn play-stage picture 0 px off. Drawn play-stage pixels are unchanged, so no phone rows are required.

**P-1 regression:** unarmed B1 still scores **100** as a character and passes gateReadability1x with no reasons. Its pixels are 8b6e78ca67fd6b1c37c40b6a9ffc204590e351387872a9f0a514d906aaaecace. The unarmed, weapon-role and role-less B1 reports and pixels are identical to base.

The step is non-UI and adds no Maker or play-stage surface, so no separate UI smoke was run.

## 4. Checklist tick

- a2-1m2-docs-v2/checklist-tick-a2-1m2-after-merge.patch, sha256 d3476e2849867b81c44871fba2f2ffbfd45aeb56feb5356b743bbbbbd627872b, matches its SHA256SUMS.
- It contains two **<PR>** placeholders and two **<SHA>** placeholders. Replace every <PR> with **254** and every <SHA> with **7fc554fc**.
- On 1f963acb, git apply --check exits 0 for the original patch and for a filled copy. The filled copy has sha256 b9cb197bd44bb0f2e6e35e508be2a6026f07b724c115e2d198b1c4a930950b18 and no remaining placeholders.
- The filled copy was applied only to a separate index. It changes only docs/maker/phase-1c4-checklist.md (+2 −1): it marks the parent **A2-1m** done and adds a completed **A2-1m2** line after the A2-1m1 line, both recording merged PR #254 7fc554fc and FLOOR 1828. The shared patch was left unchanged.

## 5. End state

Remote main was 1f963acb8b2b5e8f53a2fb487a05537251df6f9b at the start, and all checks ran on that commit. During this check, main advanced to 536481d5c50f98eb412c676eedf63a34affa2c24, "docs(maker): N-1 UX sign-off and project-format r53", committed at 2027-01-01 21:11:01 Europe/London, with 1f963acb as its only parent. That later commit changes only docs/maker/data/project-format.md and docs/maker/n-1-ramps-decision.md. No src, test or pinned file changed. The original and filled tick both also pass git apply --check on 536481d5. gh-pages was still d1ba6d570ada9bb02cd916067ec0ef78e9d243c7. The working tree remained clean.

## 6. Non-blocking notes

1. Fill the four placeholders in the tick before pushing.
2. scripts/step-size.sh on current main against ce805073 reports 784 changed lines because it also counts the build review and the combat-first docs commit. The product step itself is 223.
3. npm ci reported 10 vulnerabilities (9 moderate, 1 critical). package.json and package-lock.json are unchanged by this merge.

**PASS.**
