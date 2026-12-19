# step-re1e: Test / runtime recipe draws, Editor↔Test parity smoke, moss-crate@1 fixture, recipeArtRows Test-gate wiring & resolveParams fix (RE Milestone 1, RE1e)

The rebuild record for RE1e (`step-re1e`), merged as PR #175. RE1e makes Test and the runtime (`tools/play-stage/`) draw placed `objects[].recipe` entries through `resolveRecipeTile(map, settings)` and one shared bounded LRU `createRecipeCache()`, and adds `data/recipes/moss-crate@1.json` as the canonical showcase fixture. `src/art/recipe-bake.ts` fixes `resolveParams` to use `Object.create(null)` and `Object.hasOwn(raw, k)`, so declared `"__proto__"` params keep their default and explicit value. `src/editor/stage/recipe-art.ts` adds optional `stageId` scoping to `recipeArtRows`, and `tools/maker/test-launch.ts` wires `recipeArtRows(parsed.files, input.stageId)` into `testGate`, so a bad recipe used on the Test stage blocks Test while unused or off-stage bad recipes only warn. `tools/play-stage/load.ts` adds optional `artRecipes` to `PlayDocs`, and `tools/play-stage/project.ts` attaches `load.project.recipes` in `openProject`. New `tools/play-stage/recipe-objects.ts` (`objectsWithRecipes` using `standAll`, the foot anchor and the `crate6` shadow) is wired into `tools/play-stage/board.ts`, which bypasses `sized()` for baked recipe pixels and keeps `fallbackPx` identity when no recipes are present. The Editor↔Test parity test checks byte-identical pixels/PNG, dimensions, foot anchor and `SceneLink` standing draws at tile 32 and 48. `demo.tileproj` placement and frozen PNG export stay deferred to RE1f. `.dependency-cruiser.cjs`, `src/core/` and `src/sim/` are untouched.

**Outcome.** RE1e r1 merged as PR #175 on 19 Dec 2026 at 05:16 London (GitHub records the merge at 05:18:51 London), merge `af321200`, after QA's review **OK TO OPEN PR & MERGE, no must-fix** and the CEO's typed merge OK. Green on the merge: 1436 pass / 0 fail, `tests/FLOOR` **1436**. One builder round, no rework. QA's post-merge check **PASS**, no must-fixes, checked at `2ed50b2e`: `docs/qa/step-re1e-postmerge-check.md` sha256 `6498c93088786750f37403233aad0700dd9c35eb3b1246d3fa08f617a6e9850e`. No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-re1e.md` (EA kit r1, 2026-12-19, sha256 `30f94242a8044fbe9bce10afddcf778ab83dab5327d40e59b06d5afc74346ae2`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| RE1d r1 post-merge docs | `55b717cf84e0ed8114be42d4e8c77daaa9bde704` (19 Dec 02:40:12), tree `f7e143e306c035968214691cf472199c953f9f7b`, parent `e7527fb0`: QA's RE1d r1 post-merge check and rebuild record, docs only |
| RE1e r1 kit-push and branch base | `5df159f58bd6604e626e8b18368a3002f4a36864` (19 Dec 03:05:24), tree `a6579cc61f5f47b00e2b6e1300fefba67d030f5d`, parent `55b717cf`: the RE1e guide r1 and `handoff/steps/tests/step-re1e/` (`plants-re1e.py`, `SHA256SUMS`). QA's kit review sha256 `5969aae7acd0b5d67fb7f697027f97e8c15d3263d706a2bb2f7f343999a7ef1e` marked it **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS at floor 1430 |
| RE1e r1 branch | `step/re1e-r1-chatA` from `5df159f5`, kept after the merge at `754a794a`. Code head `34563eee60b246c01eaa847b05adec7c027b9be3` (19 Dec 03:22:11, tree `e8a15a8cfffe8c90d6f874d9ee9d225f002fe3d8`); tip `754a794a74acb7425c36da81dbcb20e6f22f00f7` (19 Dec 04:13:45, tree `929e5d5b26aca80d3c7455efdbd8ca1a3a858f7c`) with the hand-back. Counted 199 (+187 −12). EA's RE1e r1 trial patch (sha256 `56db348c9eb7829f17d57768ffed2cba71b09aef1014218b0a5c07ddcaa0f093`) differs from the code diff only in the 10 `index` lines, where the patch abbreviates blob ids to 7 characters and git's diff to 8; with the `index` lines removed the two are byte-equal. The `src`, `tools`, `tests`, `data` and `fixtures` trees of the code head equal those of EA's trial tree `423660e6`; the whole trees differ only by the 6 docs and kit files added between `e7527fb0` and `5df159f5` |
| Chief Of Staff verify | PASS before PR #175: remote tip and tree match, merge-base `5df159f5`, ancestry (2 commits, no merges), code diff only the 10 Files-table paths and every after blob equal to the table, hand-back commit adds only `handback/step-re1e/r1/` (`HANDBACK.md`, `changed-files.txt`, `stat.txt`), green 1436 / 0 and `tests/FLOOR` 1436, check:floor, check:law and check:state OK, `check:diff` findings 0 against `5df159f5`, depcruise 0 violations, eslint clean, tools tsc only the three known lines, step size 199 (+187 −12), plants **PLANTS PASS** with 6/6 CAUGHT (a–f) and restored clean, b2s smoke 37/37 ok **SMOKE PASS** on the code head and on the base `5df159f5`, the four pins unchanged, handback paths 0 hits, 0 box paths and no tokens in the diff, merge-tree of main `5df159f5` and the tip `929e5d5b`. Note: CoS verification note (sha256 `f2843c87…`) |
| PR #175 | Opened by Chief Of Staff from `step/re1e-r1-chatA` into main at 05:02:27 London, not merged then |
| QA review, RE1e r1 | `docs/qa/step-re1e-r1-review.md` sha256 `14c76b68a568f28e6ca61338120b4862fe3ee787ab9df06564ffdec6dfe527ee`, **OK TO OPEN PR & MERGE, no must-fix**. QA reran everything from a fresh anonymous clone with `TMPDIR` set; the branch code is byte-equal to the r1 trial patch, and all 5 scope items behave as specified on the tip. QA's b2s smoke passed 37/37 on the tip and on the base |
| QA review docs push | `b865cca7c1f46c35f9fd1b94629d5d3df3b22139` (19 Dec 05:03:25), tree `7810811f3bbe6ad6a617de08d19c927220577b78`, parent `5df159f5`: the QA review and rebuild README row 80, docs only. `verify-push` **PASS** at main's floor 1430 |
| CEO merge OK | 19 Dec 05:11, "Ok to merge", typed by the CEO in QA's chat (message t1139u), checked first-hand before this merge |
| Merge #175 (RE1e r1) | `af32120079225c6d1dc550e4a656070a067a375c` (19 Dec 05:16:39; GitHub records the merge at 05:18:51 London), tree `cd69bc909713d7194e96fd3e1a4c7c661971e6db`. Parents `b865cca7c1f46c35f9fd1b94629d5d3df3b22139` and `754a794a74acb7425c36da81dbcb20e6f22f00f7`. `merge-pr.sh` with `--expect-tree cd69bc90…` (the `git merge-tree` result of main and the tip; it differs from the tip tree `929e5d5b` only by the 2 docs files on main); branch kept. `verify-merge` floor 1436: **PASS**; parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip only by the 2 docs files from main, tree matches, pins 5/5 unchanged, green 1436 / 0, smoke 0 failed |
| Row 80 merged | `2ed50b2ea75615dd913ecd1e570ed9dc0b8facd2` (19 Dec 05:22:13), tree `3f1faa2ab2f84163bac8ea52869e4487542ab5c8`, parent `af321200`: rebuild README row 80 set to merged, docs only. `verify-push` **PASS** at floor 1436 |
| QA post-merge | `docs/qa/step-re1e-postmerge-check.md` sha256 `6498c93088786750f37403233aad0700dd9c35eb3b1246d3fa08f617a6e9850e`, **PASS**, no must-fixes, checked at `2ed50b2e`; pushed with this record |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; `.dependency-cruiser.cjs` blob `6fa4688e86cd71b71224138fc0c0657755b19780` |
| Tests | Main before RE1e: 1430. RE1e adds 6: **1436 pass / 0 fail**, `tests/FLOOR` **1436** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any page publish needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `af321200` (blob) |
|---|---|---|
| `data/recipes/moss-crate@1.json` (new) | +15 −0 | `303d7a66b98ddebb24505eaef389c78b4a337254` |
| `src/art/recipe-bake.ts` | +2 −2 | `956f126eae76386b71969a30201e20d67c92cc4f` |
| `src/editor/stage/recipe-art.ts` | +4 −2 | `2f53b365e0c9ae876b4c9aaee9ca2bef2f91c8d1` |
| `tests/FLOOR` (1436) | +1 −1 | `ede42cd0f322001c26bb01c5ff3f8b6f6720c36a` |
| `tests/tools/re1e-runtime-recipes.test.ts` (new) | +116 −0 | `95e339e47d35325ba5153a7508013b8a14cdebf8` |
| `tools/maker/test-launch.ts` | +2 −1 | `4df4ccd81aba02d92d48eca2998f207aeffa687d` |
| `tools/play-stage/board.ts` | +4 −4 | `2303f7c222ad909f5ca1c561236be4b46242886d` |
| `tools/play-stage/load.ts` | +1 −1 | `2f4037b0193053dbd461f8c242ea58f6e419cce8` |
| `tools/play-stage/project.ts` | +1 −1 | `8395cb4dd6bcb7f57d3930595acaea747d0b6a53` |
| `tools/play-stage/recipe-objects.ts` (new) | +41 −0 | `ac431904879549575218e7a426d5b48affe4bb79` |
| **Total** | **199 (+187 −12)** | |

All 10 blobs equal the guide's Files table. Hand-back: `handback/step-re1e/r1/HANDBACK.md` (`2d85019a`), `changed-files.txt` (`64890a38`) and `stat.txt` (`dc8685a8`).

## (c) Key code and git commands

- **resolveParams.** `src/art/recipe-bake.ts` builds `resolved` with `Object.create(null)` and reads an own value with `Object.hasOwn(raw, k)`, so a declared param named `"__proto__"` (or another prototype name) keeps its default and its explicit value.
- **Test gate.** `recipeArtRows(files, stageId?)` in `src/editor/stage/recipe-art.ts` limits used refs to the tested stage's map when `stageId` resolves to a stage with a `mapRef`, and falls back to all maps when it is omitted. `tools/maker/test-launch.ts` passes `...recipeArtRows(parsed.files, input.stageId)` into `testGate`.
- **Runtime draws.** `tools/play-stage/load.ts` adds optional `artRecipes` to `PlayDocs`; `tools/play-stage/project.ts` attaches it from `load.project.recipes`. New `tools/play-stage/recipe-objects.ts` walks `objects[]` in list order under `standAll`, bakes each recipe object once through the module-level bounded `createRecipeCache()` at `resolveRecipeTile(map, settings)`, and emits the `SceneAsset` foot anchor and shadow. `tools/play-stage/board.ts` returns the baked pixels directly and keeps `fallbackPx` when no recipe pixels were baked.
- **Fixture.** `data/recipes/moss-crate@1.json` bakes to 19x27 with foot `[10, 26]` and pixel sha256 `5c8bbaec…` at tile 32, and 27x40 with foot `[14, 39]` at tile 48.
- **Tests.** `tests/tools/re1e-runtime-recipes.test.ts` adds 6 tests covering the 5 scope items and Editor↔Test parity.
- Full diff: `git diff 5df159f5 af321200 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. ChatA's hand-back reported the b2s smoke failing check 11 ("a zoom walk reallocates nothing") on its machine: 35 ok, 2 FAIL, with 2D canvas resizes 2 at 390 and 8 at 360, on both the base `5df159f5` and the tip, using Chromium headless shell. It did not claim SMOKE PASS. The CoS verification and QA's branch review and post-merge check all ran b2s with google-chrome and got 37/37 `SMOKE PASS`, with 0 2D canvas resizes, on the base, the tip and main. So the failure is tied to ChatA's browser build or environment, not to RE1e's code, and QA kept it as a note.
2. The first `verify-merge` run failed at `npm ci` with ENOSPC, because `/` had run out of inodes. Two worktrees kept by this merge's dry run and real run were removed, and the rerun passed.
3. Nothing else went wrong. One builder round, no rework; QA found no must-fix on RE1e r1 or in the post-merge check.

## (e) Do it right first time

- Set `TMPDIR` to a writable folder with free inodes before `npm ci`, green, plants, smoke and the verify scripts, and check `df -i /` before running the verify scripts, which clone into `/tmp`.
- When a builder reports a smoke failure that also happens on the base, rerun the smoke on the base and the tip with the same browser before treating it as a regression.
- When comparing a git diff with a patch made with a shorter `--abbrev`, compare with the `index` lines removed, or compare trees.
- When docs land on main between the branch and the merge, work out the expected merge tree with `git merge-tree` of current main and the tip.

## Notes (not blocking), from QA

1. ChatA's b2s check 11 failure on its own machine does not reproduce on main: check 11 passes with 0 2D canvas resizes. If it matters, it is a follow-up on ChatA's environment, outside this step.
2. The shipped gate test's off-stage fixture lacks `formatVersion`, so it checks `recipeArtRows` only.
3. RE1c1 plant g and RE1c2 plant a print NOT APPLIED, because earlier steps rewrote the lines they patch.
4. An unknown or empty `stageId` widens `recipeArtRows` to all maps.
5. `stageId` `"__proto__"` fails with "play: stage" (pre-existing).
6. `data/recipes/moss-crate@1.json` is placed in `demo.tileproj` only in RE1f.
7. A recipe object whose recipe file fails validation is silently not drawn in Test.
8. HANDBACK.md records that the builder ran Node v22.24.0 with a spec-reporter shim and Chromium headless shell. Neither is committed. QA reran on Node v24 with the plants as written, and the results agree.
9. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording.

## Carried to RE1f

1. Place `moss-crate@1` into `data/templates/demo.tileproj`.
2. Frozen PNG export baking, and removing the `recipeExportDeferred` guard.
3. A recipe authoring/editing UI (Sprite Studio / Recipe editor) stays post-M1.

## (f) Rebuild check

From a worktree at `af321200`, with `TMPDIR` set:

```
npm ci && npm run green
# 1436 pass / 0 fail
# check:floor OK (pass 1436, floor 1436)
sh scripts/step-size.sh 5df159f5
# step-size: 199 changed lines (+187 -12) against 5df159f5
python3 handoff/steps/tests/step-re1e/plants-re1e.py .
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

Each product file must have the git blob id in the "Landed" column in (b) at `af321200`.

## Next

RE1f, the next step of RE Milestone 1, including the RE1f carried items listed above.
