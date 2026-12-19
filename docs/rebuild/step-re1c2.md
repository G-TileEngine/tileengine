# step-re1c2: project reader `recipes/`, `objects[].recipe` & `recipeExportDeferred` guard (RE Milestone 1, RE1c2)

The rebuild record for RE1c2 (`step-re1c2`), merged as PR #173. RE1c2 adds new `src/project/read/project-recipes.ts` with `readProjectRecipes`, which reads `recipes/<id>@<version>.json` files and reports `unknownFile` warnings, a 256 project cap, and closure-scoped H4 `recipeInvalid`/`recipeOverBudget` rows versus unused warnings. An object with both or neither of `assetId` and `recipe` is H2 `invalidValue`. A ref with path traversal is H4 `recipeInvalid`, a malformed ref is H2 `invalidValue`, and a well-formed missing ref is H3 `recipeRefMissing`. A seed must be a uint32 0..4294967295, else H2 `invalidValue`; bad params give `recipeParamInvalid` warnings. `exportRecipeRows` reports H4 `recipeExportDeferred`. `recipes` is added to `ProjectStore` in `src/project/load/types.ts`, `readProjectRecipes` is wired into `src/project/load/read-project.ts` and exported from `src/project/read/index.ts`, and SAY entries are added in `src/editor/project/test-gate.ts`. `tools/export/game.ts` excludes `recipes/` and guards `gameZip` with `recipeExportDeferred`, and `tools/maker/export.ts` wires `exportRecipeRows` into `buildGame`. `.dependency-cruiser.cjs` and `src/art/` are untouched. Nothing visible changes.

**Outcome.** RE1c2 r1 merged as PR #173 on 18 Dec 2026 at 23:40 London (GitHub records the merge at 23:42:35 London), merge `091fe9f3`, after QA's review **OK TO MERGE, no must-fix** and the CEO's typed merge OK. Green on the merge: 1420 pass / 0 fail, `tests/FLOOR` **1420**. One builder round, no rework. QA's post-merge check **PASS**, no must-fixes, checked at `c6a2a482`: `docs/qa/step-re1c2-postmerge-check.md` sha256 `1cc6ccd25a6ffd901e111660c8d557537e8f48ef6fb66226bb4f05304e41bdf0`. No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-re1c2.md` (EA kit r3, 2026-12-18, sha256 `75e3cc59e1a2a3294732891b3a4244655e1c57051fdb850e37d7aafb0d8105b3`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| RE1c1 r1 post-merge docs | `8e37d405d33351c3a98c437c22c42098f7145697` (18 Dec 22:48:02), tree `007228440ac32a97f4e8e3cad86d260484889dff`, parent `8f3befb7`: QA's RE1c1 r1 post-merge check and rebuild record, docs only |
| RE1c2 r3 kit-push and branch base | `8f3befb70ba214a7452e384ee0a82567b6e321ae` (18 Dec 22:36:54), tree `a27fa52b0821da35c8e8aee067832dd4a2724ac6`, parent `7d07fdc7`: the RE1c2 guide r3 and `handoff/steps/tests/step-re1c2/` (`plants-re1c2.py`, `SHA256SUMS`). r3 is a restack of the r2 kit onto RE1c1 r3 with no RE1c2 code change; QA's r3 restack check sha256 `b563a9366e39a2ee5a5502452609e01443c8e787a759f287102e31c0aecf19c3` marked it **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS at floor 1415 |
| RE1c2 r1 branch | `step/re1c2-r1-chatA` from `8f3befb7`. Code head `fea8ba83a01faa091f819b704ca9037a8c993650` (18 Dec 22:49:29, tree `bbb6d2c403a299e796b32cf1a31444e6205990a3`); tip `4bd9498eb012de346ba0353453961640f1e06eaa` (18 Dec 22:59:05, tree `c879a849dc30ba9d4d1fc104c9dfde70b5dc9e4e`) with the hand-back. Counted 309 (+302 −7). The code diff is byte-equal to EA's RE1c2 r3 trial patch (sha256 `fa788991e83580949ae267acf0ba6da1778e23cde1839099f0ddaac3ffc27d05`), and the `src`, `tools`, `tests`, `data` and `fixtures` trees of the code head equal those of EA's trial tree `56e1e143`; the whole trees differ only by the 13 docs, hand-back and kit files added between `f60600b4` and `8f3befb7` |
| Chief Of Staff verify | PASS before PR #173: remote tip and tree match, merge-base `8f3befb7`, ancestry (2 commits, no merges), code diff only the 9 Files-table paths and every after blob equal to the table, hand-back commit adds only `handback/step-re1c2/r1/` (`HANDBACK.md`, `changed-files.txt`, `stat.txt`), green 1420 / 0 and `tests/FLOOR` 1420, check:floor, check:law and check:state OK, `check:diff` findings 0 against `8f3befb7`, depcruise 0 violations, eslint clean, tools tsc only the three known lines, step size 309 (+302 −7), plants **PLANTS PASS** with 7 CAUGHT (a, b, c, d, g, e, f) and restored clean, RE1c1 plants 10/10 CAUGHT, b2s smoke 37 ok **SMOKE PASS**, the four pins unchanged, handback paths 0 hits, no box paths and no tokens in the diff, merge-tree of main `8e37d405` and the tip `e22a2259`. Note: CoS verification note (sha256 `7a29d481…`) |
| PR #173 | Opened by Chief Of Staff from `step/re1c2-r1-chatA` into main (`8e37d405`) at 23:19:55 London, not merged then |
| QA review, RE1c2 r1 | `docs/qa/step-re1c2-r1-review.md` sha256 `3d293678001312d5418a2392178fa5cc24ee46464e7f5fc2dd52319b66607a52`, **OK TO MERGE, no must-fix**. QA reran everything from a fresh anonymous clone with `TMPDIR` set; the code diff is byte-equal to the r3 trial patch, and the seed, ref, prototype-name and export-guard behaviours hold on the branch. No phone rows for this step: RE1c2 changes no visible screen |
| QA review docs push | `2f6d38fc9790dbfe877ce6524f60a532a099d602` (18 Dec 23:36:00), tree `da6645f989620f2a1dc8d378f8fd4e08ebaf55b2`, parent `8e37d405`: the QA review and rebuild README row 78, docs only. `verify-push` **PASS** at main's floor 1415 |
| CEO merge OK | 18 Dec 23:39, "Ok to merge", typed by the CEO in QA's chat (message t1131u), checked first-hand before this merge |
| Merge #173 (RE1c2 r1) | `091fe9f31d500381f902772540a888802d73668e` (18 Dec 23:40:17; GitHub records the merge at 23:42:35 London), tree `2001b45340c92395080f5e98ea819fc202809d1b`. Parents `2f6d38fc9790dbfe877ce6524f60a532a099d602` and `4bd9498eb012de346ba0353453961640f1e06eaa`. `merge-pr.sh` with `--expect-tree 2001b453…` (the `git merge-tree` result of main and the tip; it differs from the tip tree `c879a849` only by the 4 docs files on main); branch kept. `verify-merge` floor 1420: **PASS**; parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip only by the 4 docs files from main, tree matches, pins 5/5 unchanged, green 1420 / 0, smoke 0 failed |
| Row 78 merged | `c6a2a482580dbc2a40c9c00f5777eab88a2d4aec` (18 Dec 23:45:33), tree `ce0f0c24bad85cf35a3bf0a37b25af7e6b65dfbe`, parent `091fe9f3`: rebuild README row 78 set to merged, docs only. `verify-push` **PASS** at floor 1420 |
| QA post-merge | `docs/qa/step-re1c2-postmerge-check.md` sha256 `1cc6ccd25a6ffd901e111660c8d557537e8f48ef6fb66226bb4f05304e41bdf0`, **PASS**, no must-fixes, checked at `c6a2a482`; pushed with this record |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; `.dependency-cruiser.cjs` blob `6fa4688e86cd71b71224138fc0c0657755b19780` |
| Tests | Main before RE1c2: 1415. RE1c2 adds 5: **1420 pass / 0 fail**, `tests/FLOOR` **1420** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any page publish needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `091fe9f3` (blob) |
|---|---|---|
| `src/editor/project/test-gate.ts` | +4 −0 | `17ed44d98a602b0a187a12b3c8732131bdae317f` |
| `src/project/load/read-project.ts` | +11 −4 | `71ea0f1781a78d2146af430802200a4a210a3035` |
| `src/project/load/types.ts` | +1 −0 | `2301d81c92134778eb54ced485672d45c9c4f413` |
| `src/project/read/index.ts` | +1 −0 | `d278a6f037e46bda8bfea83728df968f833f433b` |
| `src/project/read/project-recipes.ts` (new) | +153 −0 | `73135b072a78e3cb5bf376372f84f2488ce58859` |
| `tests/FLOOR` (1420) | +1 −1 | `aa10053ba7d8c7bf74ee87d60b42b22052acf872` |
| `tests/project/re1c2-project-recipe.test.ts` (new) | +114 −0 | `f930c416a7785b39ce5330f0409d7b1ae9ef6145` |
| `tools/export/game.ts` | +15 −1 | `ee588d69905447e2cd06859eb698fddf35ff86af` |
| `tools/maker/export.ts` | +2 −1 | `df6b6ac82c622e27c4891d2a18793df070f709a9` |
| **Total** | **309 (+302 −7)** | |

All 9 blobs equal the guide's Files table. Hand-back: `handback/step-re1c2/r1/HANDBACK.md` (`98099a17`), `changed-files.txt` (`7f2f25fe`) and `stat.txt` (`26e02a57`).

## (c) Key code and git commands

- **Project recipe reader.** New `src/project/read/project-recipes.ts`: `readProjectRecipes` reads `recipes/<id>@<version>.json` through RE1c1's `readRecipeDoc`, `recipePathOf` and `isUnsafeRef`, reports `unknownFile` warnings, caps the project at `RECIPE_MAX_PROJECT` 256, and makes a bad recipe hard only when an active map uses it, otherwise a warning.
- **Object recipes.** An `objects[]` row may carry `assetId` or `recipe`, not both or neither (H2 `invalidValue`, `project-recipes.ts:83`). A ref with traversal is H4 `recipeInvalid` (`:103`), a well-formed missing ref is H3 `recipeRefMissing` (`:112`), and a seed that is not a uint32 is H2 `invalidValue` (`:95`); an absent seed stays 0.
- **Export guard.** `exportRecipeRows` reports H4 `recipeExportDeferred` for any map object that carries `recipe` (`:140`, `:149`); `gameZip` throws before it builds (`tools/export/game.ts:23`), and `KEEP_OUT` excludes `recipes/` (`tools/export/game.ts:3`). `buildGame` feeds the rows to `testGate` (`tools/maker/export.ts:29`).
- **Tests.** `tests/project/re1c2-project-recipe.test.ts` adds 5 tests.
- Full diff: `git diff 8f3befb7 091fe9f3 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The kit went through three revisions before the build: r1 and r2 were not built, and r3 restacked r2 onto RE1c1 r3. QA's r3 restack check was OK TO SEND. The build used r3.
2. After the branch was cut, main gained the docs-only RE1c1 post-merge commit `8e37d405`. Step size against `8e37d405` counts those docs (496), so it was measured against the kit commit `8f3befb7` (309), and the expected merge tree was worked out with `git merge-tree`.
3. Nothing else went wrong. One builder round, no rework; QA found no must-fix on RE1c2 r1 or in the post-merge check.

## (e) Do it right first time

- Set `TMPDIR` to a writable folder with free inodes before `npm ci`, green, plants, smoke and the verify scripts.
- Measure step size from the kit commit the branch was cut from, not from a later main that has docs commits.
- When the trial base differs from the branch base by docs only, compare subtrees and the code diff rather than whole tree ids.

## Notes (not blocking), from QA

1. HANDBACK.md calls the kit commit's parent `7d07fdc7` "the RE1c1 r1 record"; it is the rebuild README row 77 merged commit. The sha is correct, and the commit is docs only.
2. HANDBACK.md records that the builder ran Node v22.24.0 and used a throwaway spec-reporter shim and a Chromium headless shell. Neither is committed. QA reran on Node v24 with the plants as written, and the results agree.
3. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording.
4. The six RE1c2 RE1d items from the guide stay deferred: runtime vs editor renders recipes (item 8), the tile chain caller (item 9), palette and base-id rows (item 10), `recipeRefMissing` detail (item 11), export guard scope (item 12), and invalid JSON under `recipes/` (item 13).
5. Carried to RE1d: `baseTile = tile === 48 ? 48 : 32` uses bare 48/32 literals, a minor Law 12 naming issue carried unchanged from merged RE1b.
6. Carried to RE1d: at tile 48 on the 19x27 canvas, the 48 art is cropped and the foot falls outside (the tile-48 crop and foot caveat).
7. Carried to RE1d: unused prototype-named legend keys (`__proto__`, `constructor`, `toString`) are accepted by the validator, the reader and the bake, with no throw and no pollution (RE1c1 guide item 13).
8. Carried to RE1d: an object with `assetId` and `"recipe": null` reports "both assetId and recipe"; the refusal is right, only the wording is loose.
9. Carried to RE1d: a params key `"__proto__"` gives no `recipeParamInvalid` row, unlike the other prototype names, because `project-recipes.ts:124` looks up the declared param with `decls[k]`, a plain lookup that finds `Object.prototype`. The param is never used before RE1d bakes, and there is no throw and no pollution. Fix in RE1d with `Object.hasOwn` at `project-recipes.ts:124`.

## (f) Rebuild check

From a worktree at `091fe9f3`, with `TMPDIR` set:

```
npm ci && npm run green
# 1420 pass / 0 fail
# check:floor OK (pass 1420, floor 1420)
sh scripts/step-size.sh 8f3befb7
# step-size: 309 changed lines (+302 -7) against 8f3befb7
python3 handoff/steps/tests/step-re1c2/plants-re1c2.py .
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

Each product file must have the git blob id in the "Landed" column in (b) at `091fe9f3`.

## Next

RE1d, the next step of RE Milestone 1, including the RE1d carried items listed in the notes.
