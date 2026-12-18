# step-re1c1: art-recipe v1 doc reader, strict validation & read-only cache (RE Milestone 1, RE1c1)

The rebuild record for RE1c1 (`step-re1c1`), merged as PR #172. RE1c1 makes cached bakes read-only by defensively cloning them in `src/art/recipe-cache.ts` on both miss and hit. `src/art/recipe-validate.ts` rejects unknown v1 keys and undeclared `when.param`, and `RECIPE_DEFAULT_TILE = 32` is removed so `tile` is a required input of `bakeRecipe` and `getOrBake`. A missing, 0, negative or non-integer tile returns `invalidValue`. Op and shade kinds are looked up with `Object.hasOwn` in both validators, so prototype-named op or shade kinds return `recipeInvalid` and never throw. New `src/project/read/recipe.ts` adds `readRecipeDoc`, `recipePathOf`, `isUnsafeRef` and `resolveRecipeTile`, exported from `src/project/read/index.ts`. Project-level `objects[].recipe` wiring is left to RE1c2. `.dependency-cruiser.cjs` is untouched. Nothing visible changes.

**Outcome.** RE1c1 r1 merged as PR #172 on 18 Dec 2026 at 22:27 London (GitHub records the merge at 22:29:55 London), merge `dab56b91`, after QA's review **OK TO MERGE, no must-fix** and the CEO's typed merge OK. Green on the merge: 1415 pass / 0 fail, `tests/FLOOR` **1415**. One builder round, no rework. QA's post-merge check **PASS**, no must-fixes, checked at `7d07fdc7` (main later moved to the docs-only RE1c2 kit commit `8f3befb7`, which does not change the verdict): `docs/qa/step-re1c1-postmerge-check.md` sha256 `7c3eeb6dc04364859342ddd0ca70c04862cfbca9c58fa2f272152a597951e426`. No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-re1c1.md` (EA kit r3, 2026-12-18, sha256 `1db46f5affaebae6d93155acf45d5213f58cfb0d67b6c0784b947d360fc463c5`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| RE1b r1 post-merge docs | `c2d9aba42b25890b7343b861a3a1bf36e380a415` (18 Dec 18:25:06), tree `cf27098a94e9cba9da2cba2ed46d8352b7c19bf3`, parent `f60600b4`: QA's RE1b r1 post-merge check, docs only |
| RE1c1 r3 kit-push and branch base | `6f38deb4b68ebeb8e635394f7b4f148712051cd7` (18 Dec 21:14:23), tree `aa4a05486bd5166bd28fc4bc5c4de0a6728e90d4`, parent `c2d9aba4`: the RE1c1 guide r3 and `handoff/steps/tests/step-re1c1/` (`plants-re1c1.py`, `SHA256SUMS`). QA's r3 kit review sha256 `c3d50e6c61886f01debd2dc497c0cd54d4e9122abfab776cfe60ee171c72f562` marked it **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS |
| RE1c1 r1 branch | `step/re1c1-r1-chatA` from `6f38deb4`. Code head `cf5be26ed4f3be9fabc0da49f25ec7f463fa61bf` (18 Dec 21:27:02, tree `07a8f5ad347ef684a50215b0d75f7ac5f5be44f3`); tip `1f501c2da7427bd9fdbbb1733d5e4f0d7981bf95` (18 Dec 21:38:17, tree `3219196fdf6d4c71b208cad17ba238dbb2bf7304`) with the hand-back. Counted 398 (+361 −37). The code tree `07a8f5ad` differs from EA's trial tree `4797cd56` only by the 6 docs/kit files added between `f60600b4` and `6f38deb4`; the `src`, `tools`, `tests`, `data` and `fixtures` trees are equal, and the code diff is byte-equal to the trial patch (sha256 `426f09cc…`) |
| Chief Of Staff verify | PASS before PR #172: remote tip and tree match, merge-base `6f38deb4`, ancestry (2 commits, no merges), code diff only the 10 Files-table paths and every after blob equal to the table, hand-back commit adds only `handback/step-re1c1/r1/` (`HANDBACK.md`, `changed-files.txt`, `stat.txt`), green 1415 / 0 and `tests/FLOOR` 1415, check:floor, check:law and check:state OK, `check:diff` findings 0 against `6f38deb4`, depcruise 0 violations, eslint clean, tools tsc only the three known lines, step size 398 (+361 −37), plants **PLANTS PASS** with 10 CAUGHT (a–j) and restored clean, b2s smoke 37 ok **SMOKE PASS**, the four pins unchanged, handback paths 0 hits, no box paths and no tokens in the diff, merge-tree `3219196f`. Note: CoS verification note (sha256 `1a7d744b…`) |
| PR #172 | Opened by Chief Of Staff from `step/re1c1-r1-chatA` into main (`6f38deb4`) at 22:11:57 London, not merged then |
| QA review, RE1c1 r1 | `docs/qa/step-re1c1-r1-review.md` sha256 `bf578d93572ba006d0de3f2a23e903d8f3c5b8b63e6fd55e149c4826c1e4445f`, **OK TO MERGE, no must-fix**. QA reran everything from a fresh anonymous clone with `TMPDIR` set; the code diff is byte-equal to the r3 trial patch, and 104 prototype-name calls all return `recipeInvalid` with no throw. No phone rows for this step: RE1c1 changes no visible screen |
| QA review docs push | `b0d74c94794c0d1584295cd812f07d502f9e026f` (18 Dec 22:24:02), tree `2d4ac06363f097b56af5b44bd114a73900c03d37`, parent `6f38deb4`: the QA review and rebuild README row 77, docs only. `verify-push` **PASS** at main's floor 1409 |
| CEO merge OK | 18 Dec 22:24, "Okay to merge", typed by the CEO in QA's chat (message t1128u), checked first-hand before this merge |
| Merge #172 (RE1c1 r1) | `dab56b91681ebd611aedb5e2f122d7c93c602769` (18 Dec 22:27:45; GitHub records the merge at 22:29:55 London), tree `1de5ab2465cb03e9853d2fec66638d0d014f1450`. Parents `b0d74c94794c0d1584295cd812f07d502f9e026f` and `1f501c2da7427bd9fdbbb1733d5e4f0d7981bf95`. `merge-pr.sh` with `--expect-tree 1de5ab24…` (the `git merge-tree` result of main and the tip; it differs from the tip tree `3219196f` only by the two docs files on main); branch kept. `verify-merge` floor 1415: **PASS**; parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip only by the 2 docs files from main, tree matches, pins 5/5 unchanged, green 1415 / 0, smoke 0 failed |
| Row 77 merged | `7d07fdc773bd3db01af823149b3280a1cd4ac547` (18 Dec 22:32:49), tree `2ac5c5b26699d5ff121c380d47270c6fd2ca5f59`, parent `dab56b91`: rebuild README row 77 set to merged, docs only. `verify-push` **PASS** at floor 1415 |
| RE1c2 r3 kit | `8f3befb70ba214a7452e384ee0a82567b6e321ae` (18 Dec 22:36:54), tree `a27fa52b0821da35c8e8aee067832dd4a2724ac6`, parent `7d07fdc7`: the RE1c2 guide r3 and `handoff/steps/tests/step-re1c2/`, docs and kit only |
| QA post-merge | `docs/qa/step-re1c1-postmerge-check.md` sha256 `7c3eeb6dc04364859342ddd0ca70c04862cfbca9c58fa2f272152a597951e426`, **PASS**, no must-fixes, checked at `7d07fdc7`; pushed with this record on `8f3befb7` |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; `.dependency-cruiser.cjs` blob `6fa4688e86cd71b71224138fc0c0657755b19780` |
| Tests | Main before RE1c1: 1409. RE1c1 adds 6: **1415 pass / 0 fail**, `tests/FLOOR` **1415** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any page publish needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `dab56b91` (blob) |
|---|---|---|
| `src/art/index.ts` | +1 −1 | `460d610673e102d632ccf3759279603b31d2f2f3` |
| `src/art/recipe-bake.ts` | +6 −4 | `6f972dc0ec17c5c02233e611fafd771a1be96266` |
| `src/art/recipe-cache.ts` | +10 −5 | `eb4f6ee631286b98b20137483a1041f502956cf3` |
| `src/art/recipe-validate.ts` | +49 −24 | `b6019a9f136254561c7df5ac5eb4d02d70c75d73` |
| `src/project/read/index.ts` | +1 −0 | `c83a2e2b6d22bdec288bbe62af02722a05d1633c` |
| `src/project/read/recipe.ts` (new) | +141 −0 | `cdb27b8bbb836d4c2505bbdf9bec0af2babf35cc` |
| `tests/FLOOR` (1415) | +1 −1 | `93aa9a4f3ad55a51eec62c07bb546b577b084a67` |
| `tests/art/re1b-recipe.test.ts` | +2 −2 | `83406fa40287b9b2d252118968578f536ea5980e` |
| `tests/art/re1c1-cache.test.ts` (new) | +85 −0 | `a31cbf9e21f553170c74ed1dd9b96706375899cf` |
| `tests/project/re1c1-recipe-doc.test.ts` (new) | +65 −0 | `7b0d7da20a408bdd73db4d0b0fa3c1150cfc8bb1` |
| **Total** | **398 (+361 −37)** | |

All 10 blobs equal the guide's Files table. Hand-back: `handback/step-re1c1/r1/HANDBACK.md` (`01ee53af`), `changed-files.txt` (`3f1068fb`) and `stat.txt` (`0cee9e67`).

## (c) Key code and git commands

- **Read-only cache.** `src/art/recipe-cache.ts` clones the baked result (`cloneBaked`) on both miss and hit, so a caller that mutates a returned bake cannot change later hits. The moss crate at tile 32 with moss 2 still hashes to `5c8bbaec…`.
- **Strict validation.** `src/art/recipe-validate.ts` rejects unknown v1 keys and undeclared `when.param`. `OP_KEYS` and `SHADE_KEYS` are looked up with `Object.hasOwn`, so prototype-named op or shade kinds return `recipeInvalid` and never throw.
- **Required tile.** `RECIPE_DEFAULT_TILE = 32` is removed; `bakeRecipe` and `getOrBake` require a positive-integer `tile` and return `invalidValue` for a missing, 0, negative or non-integer tile, without changing cache stats.
- **Doc reader.** New `src/project/read/recipe.ts`: `readRecipeDoc` (reads and validates a `recipes/<id>@<version>.json` doc), `recipePathOf`, `isUnsafeRef` (rejects path traversal in refs) and `resolveRecipeTile` (`map.tile`, then `settings.tileSize`, then `TILE_SIZE_DEFAULT` 16). `src/project/read/index.ts` exports them.
- **Tests.** `tests/art/re1c1-cache.test.ts` (+3) and `tests/project/re1c1-recipe-doc.test.ts` (+3) add 6 tests; `tests/art/re1b-recipe.test.ts` passes the now-required tile.
- Full diff: `git diff 6f38deb4 dab56b91 -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The kit went through three revisions before the build: r1 and r2 were not sent, and QA's r3 kit review was OK TO SEND. The build used r3.
2. EA's trial was built on `f60600b4`, while the builder branched from the kit commit `6f38deb4`. The whole trees differ by the docs added in between, so the comparison used the `src`, `tools`, `tests`, `data` and `fixtures` trees and the byte-equal code diff.
3. Nothing else went wrong. One builder round, no rework; QA found no must-fix on RE1c1 r1 or in the post-merge check.

## (e) Do it right first time

- Set `TMPDIR` to a writable folder with free inodes before `npm ci`, green, plants, smoke and the verify scripts.
- When the trial base differs from the branch base by docs only, compare subtrees and the code diff rather than whole tree ids.
- When docs land on main between the branch and the merge, work out the expected merge tree with `git merge-tree` of current main and the tip.

## Notes (not blocking), from QA

1. HANDBACK.md records that the builder ran Node v22.24.0 and used a throwaway spec-reporter shim and a Chromium headless shell. Neither is committed. QA reran on Node v24 with the plants as written, and the results agree.
2. The HANDBACK header's "PR: opened by Chief Of Staff from the branch" is template wording.
3. Plant j lets only 0 and −1 through its relaxed check; it is still CAUGHT.
4. The step is 398 of 400 lines.
5. Carried to RE1d: `baseTile = tile === 48 ? 48 : 32` uses bare 48/32 literals, a minor Law 12 naming issue carried unchanged from merged RE1b.
6. Carried to RE1d: at tile 48 on the 19x27 canvas, the 48 art is cropped and the foot falls outside (the tile-48 crop and foot caveat).
7. Carried to RE1d: unused prototype-named legend keys (`__proto__`, `constructor`, `toString`) are accepted by the validator, the reader and the bake, with no throw and no pollution (guide item 13).

## (f) Rebuild check

From a worktree at `dab56b91`, with `TMPDIR` set:

```
npm ci && npm run green
# 1415 pass / 0 fail
# check:floor OK (pass 1415, floor 1415)
sh scripts/step-size.sh 6f38deb4
# step-size: 398 changed lines (+361 -37) against 6f38deb4
python3 handoff/steps/tests/step-re1c1/plants-re1c1.py .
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

Each product file must have the git blob id in the "Landed" column in (b) at `dab56b91`.

## Next

RE1c2, project reader `recipes/`, `objects[].recipe` and the `recipeExportDeferred` guard, from the RE1c2 r3 kit on main (`8f3befb7`).
