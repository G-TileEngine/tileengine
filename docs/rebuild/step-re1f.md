# step-re1f: frozen PNG export baking, remove `recipeExportDeferred`, `moss-crate@1` in `demo.tileproj` (RE Milestone 1, RE1f, final step of RE Milestone 1)

The rebuild record for RE1f (`step-re1f`), merged as PR #176, the final step of RE Milestone 1. RE1f makes exporting a game bake every used `objects[].recipe` entry on shipped maps into a deterministic frozen PNG asset (`asset_<sha256[0..16]>.png`) through `resolveRecipeTile(map, settings)`, the bounded `createRecipeCache()` and `encodePngBytes`, now exported from `src/editor/stage/recipe-art.ts`. New `tools/export/bake-recipes.ts` (`bakeRecipesForExport`) registers sprite metadata (frame, anchor, shadow) in the exported `project.json` and rewrites exported map objects to `assetId`, deleting `recipe`. It is wired into `tools/export/game.ts`, which keeps `recipes/` out of the zip. `tools/maker/export.ts` passes `recipeArtRows` to `testGate`, and the temporary `recipeExportDeferred` export guard and `exportRecipeRows` helper are removed from `src/project/read/project-recipes.ts`, `src/project/read/index.ts` and `src/editor/project/test-gate.ts`. `tools/project/pack-template.ts` is updated and `data/templates/demo.tileproj` regenerated so it ships `recipes/moss-crate@1.json` and places `moss-crate-1` at `{ c: 2, r: 5 }`. `tools/play-stage/board.ts` merges `recipeArt.assets` into the cached `artBox`, so `scene().assets` keeps its identity across calls with recipe objects on the demo. RE1f also applies the QA RE1e note 1 touch-up in `tests/tools/re1e-runtime-recipes.test.ts`. `.dependency-cruiser.cjs`, `src/core/` and `src/sim/` are untouched.

**Outcome.** RE1f r1 merged as PR #176 on 19 Dec 2026 at 07:49 London (GitHub records the merge at 07:51:48 London), merge `7f0aef56`, after QA's review **OK TO OPEN PR & MERGE, no must-fix** and the CEO's typed merge OK. Green on the merge: 1441 pass / 0 fail, `tests/FLOOR` **1441**. One builder round, no rework. QA's post-merge check **PASS**, no must-fixes, checked at `a276b940`: `docs/qa/step-re1f-postmerge-check.md` sha256 `91b85905aa7eeba291b6ca4ae6b09cebaf825489e7ee7e45e591a737361ccf85`. With RE1f merged and QA's post-merge check passed, RE Milestone 1 is complete on `main`. No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-re1f.md` (EA kit r1, 2026-12-19, sha256 `e46aca39b1db1664a40a3bbb38d3a64975b06484edaed7894cd20e83205e20ca`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| RE1e r1 post-merge docs | `c1335a548d0727a2e45cb45f8f71daaaaa24a71b` (19 Dec 05:37:21), tree `90b445668b101069d0b2904f0d2a98efd4482352`, parent `2ed50b2e`: QA's RE1e r1 post-merge check and rebuild record, docs only |
| RE1f r1 kit-push and branch base | `15ec42c6f27b79a426d9ce284aa97009bae059b6` (19 Dec 06:23:13), tree `b52ae53eb164901c4d0508e01753981d7ae3dc02`, parent `c1335a54`: the RE1f guide r1 and `handoff/steps/tests/step-re1f/` (`plants-re1f.py`, `SHA256SUMS`). QA's kit review sha256 `32830cda491ad8d88127d308f228dd06df20da4e1cdb3b92e5068c54c1ef5a5a` marked it **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS at floor 1436 |
| RE1f r1 branch | `step/re1f-r1-chatA` from `15ec42c6`, kept after the merge at `6cf5be21`. Code head `933cb7b4366d17585f22036134cb4c9911bd366f` (19 Dec 06:43:50, tree `60853ed2afb3b4e60bbe937d3d247e45145e118f`); tip `6cf5be21e31d42cdbb905e1fb23cd69aa53207f9` (19 Dec 06:58:45, tree `65165711bbbf6ab9ae5bb97e8201b291f7fe8056`) with the hand-back. Counted 327 (+266 −61). EA's RE1f r1 trial patch (sha256 `c1c7d5c83fb15006ff4cc7d934053d21de7e2088111619105b1eb23abefc20c2`) differs from the code diff only in the 18 `index` lines, where the patch abbreviates blob ids to 7 characters and CoS's `git diff` to 8; with the `index` lines removed the two are byte-equal, and QA found the code diff byte-equal to the patch on its own clone. The `src`, `tools`, `tests`, `data` and `fixtures` trees of the code head equal those of EA's trial tree `5c14c2b6`; the whole trees differ only by the 6 docs and kit files added between `2ed50b2e` and `15ec42c6` |
| Chief Of Staff verify | PASS before PR #176: remote tip and tree match, merge-base `15ec42c6`, ancestry (2 commits, no merges), code diff only the 18 Files-table paths and every after blob equal to the table, hand-back commit adds only `handback/step-re1f/r1/` (`HANDBACK.md`, `changed-files.txt`, `stat.txt`), green 1441 / 0 and `tests/FLOOR` 1441, check:floor, check:law and check:state OK, `check:diff` findings 0 against `15ec42c6`, depcruise 0 violations (201 modules, 568 dependencies), tools tsc only the three known lines, step size 327 (+266 −61), plants **PLANTS PASS** with 6/6 CAUGHT (a–f) and restored clean, b2s smoke 37/37 ok **SMOKE PASS**, the four pins unchanged, handback paths 0 hits, 0 box paths and no tokens in the diff, merge-tree of main `15ec42c6` and the tip `65165711`. Note: CoS verification note (sha256 `3ce74c9755470ca00ef88278e3517ce1bbf0811fcf42e6b742476414b73c5440`) |
| PR #176 | Opened by Chief Of Staff from `step/re1f-r1-chatA` into main at 07:34:46 London, not merged then |
| QA review, RE1f r1 | `docs/qa/step-re1f-r1-review.md` sha256 `a6af92a494c56fc90d34c1fe6cca2ce02a1f7d9c429e4a1d294068e1159a9b8b`, **OK TO OPEN PR & MERGE, no must-fix**. QA reran everything from a fresh anonymous clone with `TMPDIR` set; the branch code is byte-equal to the r1 trial patch, and all 4 RE1f behaviours hold on the tip. QA's b2s smoke passed 37/37 |
| QA review docs push | `132fb5b448398acf1b80273428faba3f51f75de9` (19 Dec 07:31:31), tree `250c9fba6b6857fe7c32ffa766182ab7524c8d76`, parent `15ec42c6`: the QA review and rebuild README row 81, docs only. `verify-push` **PASS** at main's floor 1436 |
| CEO merge OK | 19 Dec 07:35, "Ok to merge", typed by the CEO in QA's chat (message t1143u), checked first-hand before this merge |
| Merge #176 (RE1f r1) | `7f0aef567d7ae2bbe45f8940e8b2be952cd05871` (19 Dec 07:49:26; GitHub records the merge at 07:51:48 London), tree `d126dd5c9c0a5cae832b095bad84561dd900c70e`. Parents `132fb5b448398acf1b80273428faba3f51f75de9` and `6cf5be21e31d42cdbb905e1fb23cd69aa53207f9`. `merge-pr.sh` with `--expect-tree d126dd5c…` (the `git merge-tree` result of main and the tip; it differs from the tip tree `65165711` only by the 2 docs files on main); branch kept. `verify-merge` floor 1441: **PASS**; parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip only by the 2 docs files from main, tree matches, pins 5/5 unchanged, green 1441 / 0, smoke 0 failed |
| Row 81 merged | `a276b940f58df65e3383e1e5822a848af1d91204` (19 Dec 07:54:58), tree `f088e8e67cdcedd955ca1350d0765159e860ebfc`, parent `7f0aef56`: rebuild README row 81 set to merged, docs only. `verify-push` **PASS** at floor 1441 |
| QA post-merge | `docs/qa/step-re1f-postmerge-check.md` sha256 `91b85905aa7eeba291b6ca4ae6b09cebaf825489e7ee7e45e591a737361ccf85`, **PASS**, no must-fixes, checked at `a276b940`; pushed with this record |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; `.dependency-cruiser.cjs` blob `6fa4688e86cd71b71224138fc0c0657755b19780` |
| Tests | Main before RE1f: 1436. RE1f adds 5: **1441 pass / 0 fail**, `tests/FLOOR` **1441** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any page publish needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `7f0aef56` (blob) |
|---|---|---|
| `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | +14 −0 | `846cec896809afa569ff7d689be313ae068a0f06` |
| `data/templates/demo.tileproj/recipes/moss-crate@1.json` (new) | +15 −0 | `303d7a66b98ddebb24505eaef389c78b4a337254` |
| `src/editor/project/test-gate.ts` | +0 −1 | `98e151ef9cc075050a28ed4616f2cb4386c301da` |
| `src/editor/stage/recipe-art.ts` | +7 −2 | `12253835df54b45518aea430618bfb7bbe720e73` |
| `src/project/read/index.ts` | +1 −1 | `25fe26611e0b8a5da192b012136df074721ee26e` |
| `src/project/read/project-recipes.ts` | +0 −15 | `0e475dbbdb907f6d5785cd35d5ba9e29a57e5a38` |
| `tests/FLOOR` (1441) | +1 −1 | `4d851a7800ac5ba55237c8e624462b5f045609c8` |
| `tests/editor/project-home.test.ts` | +2 −2 | `1c3dc989219643b0aa06b8feca09eeab1660cf3f` |
| `tests/project/re1c2-project-recipe.test.ts` | +4 −7 | `887ebeaaaf639ffb4180d34f561909b687974e86` |
| `tests/tools/f3b-pack.test.ts` | +1 −1 | `f37228d98b2867ceb9d2b6c2723fac54e4bc880f` |
| `tests/tools/f4b2b-objects-tool.test.ts` | +8 −8 | `7418b1ae0524ac9ca2d953dbd94fff4387210420` |
| `tests/tools/re1e-runtime-recipes.test.ts` | +7 −1 | `5638bfe7290ab7297d4bd3a2ee3419879c2f2350` |
| `tests/tools/re1f-export-recipes.test.ts` (new) | +116 −0 | `1390256c0f5982a60fb6253f2a78dd18b4ca3e24` |
| `tools/export/bake-recipes.ts` (new) | +74 −0 | `2d7dd9f4f19350065e6d2b8c30d478ddab04f870` |
| `tools/export/game.ts` | +4 −16 | `58738cc104d65eedb1d62b59b5e00a6644ed5920` |
| `tools/maker/export.ts` | +2 −2 | `ae1140db99fef37b3e4d90ef4d38defc28faceeb` |
| `tools/play-stage/board.ts` | +2 −2 | `b39f1cc4270ce3a3baee36373b0e6129c53fa69c` |
| `tools/project/pack-template.ts` | +8 −2 | `98050b6c9894003820d50620e859519f12f9bff1` |
| **Total** | **327 (+266 −61)** | |

All 18 blobs equal the guide's Files table. Hand-back: `handback/step-re1f/r1/HANDBACK.md` (`fe520890`), `changed-files.txt` (`d36336a3`) and `stat.txt` (`9e5fa461`).

## (c) Key code and git commands

- **Frozen PNG bake.** New `tools/export/bake-recipes.ts` bakes each used recipe object on a shipped map at `resolveRecipeTile(map, settings)` through one module-level bounded `createRecipeCache()`, encodes the PNG with `encodePngBytes`, names it `asset_` plus the first 16 hex characters of the PNG's sha256, registers the sprite metadata in `project.json`, and rewrites the exported object to `assetId` without `recipe`. Missing or invalid used recipes fail with `recipeRefMissing`, `recipeInvalid` or `recipeOverBudget`.
- **Export wiring.** `tools/export/game.ts` calls `bakeRecipesForExport` and keeps `recipes/` out of the zip. `tools/maker/export.ts` passes `recipeArtRows(parsed.files)` to `testGate` instead of `exportRecipeRows`.
- **Guard removed.** `exportRecipeRows` and `recipeExportDeferred` are removed from `src/project/read/project-recipes.ts`, `src/project/read/index.ts` and `src/editor/project/test-gate.ts`. In src, tools and tests the only remaining mention is the title of the new RE1f end-to-end test.
- **Demo.** `data/templates/demo.tileproj/recipes/moss-crate@1.json` is byte-identical to `data/recipes/moss-crate@1.json` (blob `303d7a66`), and the demo map places `moss-crate-1` at `{ c: 2, r: 5 }`. On export at tile 32 the crate becomes `asset_9b136bdd2e33d976`, a 19x27 PNG whose RGBA sha256 is `5c8bbaec…`.
- **artBox identity.** `tools/play-stage/board.ts` merges `recipeArt.assets` into the cached `artBox`, so repeated `scene()` calls return the same assets object with recipe objects on the demo.
- **Tests.** `tests/tools/re1f-export-recipes.test.ts` adds 5 tests. The other test edits follow the new demo recipe file and object, and `tests/tools/re1e-runtime-recipes.test.ts` gets the QA RE1e note 1 touch-up.
- Full diff: `git diff 15ec42c6 7f0aef56 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The RE1f merge took three `merge-pr.sh` attempts because of GitHub connection failures: the first stopped at the branch push on a TLS handshake failure, and the second stopped at `gh pr create`. After each failure the remote was checked: main, the branch and the PR were unchanged, and no duplicate PR was created. The third attempt succeeded and reused the open PR #176.
2. Nothing else went wrong. One builder round, no rework; QA found no must-fix on RE1f r1 or in the post-merge check.

## (e) Do it right first time

- Set `TMPDIR` to a writable folder with free inodes before `npm ci`, green, plants, smoke and the verify scripts, and point `COS_TMP` at a folder with free inodes when `/` is short of them.
- When a push or merge script stops on a network error, check the remote refs and the PR state before retrying, so a retry does not create a duplicate PR or push twice.
- When comparing a git diff with a patch made with a shorter `--abbrev`, compare with the `index` lines removed, or compare trees.
- When docs land on main between the branch and the merge, work out the expected merge tree with `git merge-tree` of current main and the tip.

## Notes (not blocking), from QA

1. `box-paths` on the committed `docs/qa/step-re1f-r1-review.md` reports one hit at line 43, which quotes the search pattern itself; it is not a leaked path.
2. The exported play-stage runtime still includes the RE1e recipe-interpreter modules, as before RE1f; no `recipes/` data or editor code ships.
3. The guide's "file" metadata wording differs from the code's `origin.fileName`, which matches the existing sprites. Wording only.
4. Direct `gameZip` on invalid recipe JSON throws a raw JSON error, while the Maker path refuses cleanly.
5. On main, `check:diff` with no base only looks at uncommitted lines; QA's 0 in the post-merge check is from running it against `132fb5b4`.
6. From the branch review: HANDBACK.md records that the builder ran Node v22.24.0 with a spec-reporter shim and Chromium headless shell, and did not re-run `npm ci`. Nothing of that is committed. QA reran on Node v24 with a fresh `npm ci`, and the results agree.
7. From the branch review: the HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording.

## Carried after RE Milestone 1

1. A recipe authoring/editing UI (Sprite Studio / Recipe editor) and multi-recipe showcases belong to post-M1.

## (f) Rebuild check

From a worktree at `7f0aef56`, with `TMPDIR` set:

```
npm ci && npm run green
# 1441 pass / 0 fail
# check:floor OK (pass 1441, floor 1441)
sh scripts/step-size.sh 15ec42c6
# step-size: 327 changed lines (+266 -61) against 15ec42c6
python3 handoff/steps/tests/step-re1f/plants-re1f.py .
# PLANTS PASS
git rev-parse HEAD:tools/art-bake/body.ts
# 4977e22cad7ab3a146442c6eca93aadbef3cdef6
git show HEAD:handoff/steps/tests/step-f3c-b2s/SHA256SUMS | sha256sum
# cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
git show HEAD:src/types/core-types.ts | sha256sum
# 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
```

The b2s smoke needs `PLAYWRIGHT_CORE` and `CHROME`: `node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port>` prints 37 ok and `SMOKE PASS`.

## Blob check

Each product file must have the git blob id in the "Landed" column in (b) at `7f0aef56`.

## Next

RE Milestone 1 is complete on `main`. The recipe authoring/editing UI and multi-recipe showcases are post-M1.
