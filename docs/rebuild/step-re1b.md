# step-re1b: declarative recipe interpreter + bounded LRU cache (RE Milestone 1, RE1b)

The rebuild record for RE1b (`step-re1b`), merged as PR #171. RE1b adds to `src/art/` a pure browser-safe `art-recipe` v1 validator (`recipe-validate.ts`, `validateArtRecipe`), a declarative interpreter (`recipe-bake.ts`: `bakeRecipe`, `resolveParams`, `canonicalParams`) for base, put, rect, ellipse, stamp and place ops with a `when` gate, `keep` mask, `ShadeSpec` shading and seeded `vnoise`/`fbm` noise, and a bounded LRU cache (`recipe-cache.ts`, `createRecipeCache`, at most 64 entries and 8 MiB of RGBA). The `rect` and `ellipse` loops clip their bounds to the canvas before iterating, so work per op is bounded by the canvas while the 262,144 write budget still applies. `sprite.ts` bounds-checks `put`, and `index.ts` exports the new modules. `.dependency-cruiser.cjs` is untouched. Nothing outside `src/art/` imports it yet, so nothing visible changes.

**Outcome.** RE1b r1 merged as PR #171 on 18 Dec 2026 at 18:01 London (GitHub records the merge at 18:04:29 London), merge `b5bfc5de`, after QA's review **OK TO OPEN PR & MERGE, no must-fix** and the CEO's typed merge OK. Green on the merge: 1409 pass / 0 fail, `tests/FLOOR` **1409**. One builder round, no rework. QA's post-merge check **PASS** at `f60600b4`: `docs/qa/step-re1b-postmerge-check.md` sha256 `79f26fbf87585ac7ae24b124ab9dcf6732993576352bb5ae05de4868d256e556`. No gh-pages publish: `gh-pages` stays `081c9b94`.

Guide: `docs/maker/steps/step-re1b.md` (EA kit r3, 2026-12-18, sha256 `bab731acf8f25a50e7cb37862d458ea3ed20445ca7e5b58938bc3ae2e2c98264`).

## (a) Start bases, merge commits, PRs and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Checks A-C r1 post-merge docs | `b01e5de8a0cc14959db68209ae299f6b9acf7612` (18 Dec 16:05:05), tree `f03485cc98c25fa28407a09f917d8917c8f0e03e`, parent `0350fd7d`: QA's Checks r1 post-merge check, docs only |
| RE1b r3 kit-push and branch base | `da1dd677bd5fd714e59d4e4df720df46a08ef9ff` (18 Dec 16:37:35), tree `9f7154f6a031fce2ea4b514ed9a241b4d937cc10`, parent `b01e5de8`: the RE1b guide r3 and `handoff/steps/tests/step-re1b/` (`plants-re1b.py`, `SHA256SUMS`). r3 is a base refresh of the r2 kit, which QA's r2 kit review sha256 `7bbe5a2f41e7214c8bb65ab2dc92c1560e689fa688bce403ed199dd7ea2b4d87` marked **OK TO SEND**. Pushed by Chief Of Staff; `verify-push` PASS at floor 1404 |
| RE1b r1 branch | `step/re1b-r1-chatA` from `da1dd677`. Code head `70bea7c8a07952224ebb052c4b49a0e2e1a3953b` (18 Dec 16:54:22, tree `9431a9bf70402045d1e6e8c67af1e01005a84db0`); tip `fef2bfc299d8f89fdbd3329dd102223f1abb400d` (18 Dec 17:03:31, tree `32d18d6d48e2234f3d528e80d49546a8fefaefec`) with the hand-back. Counted 390 (+389 −1). The `src`, `tools`, `tests`, `data` and `fixtures` trees of the code head equal those of EA's trial tree `b96959f4`, and the code diff is byte-equal to the trial diff |
| Chief Of Staff verify | PASS before PR #171: remote tip and tree match, merge-base `da1dd677`, ancestry (2 commits, no merges), code diff only the 7 Files-table paths and every before and after blob equal to the table, hand-back commit adds only `handback/step-re1b/r1/` (`HANDBACK.md`, `changed-files.txt`, `stat.txt`), green 1409 / 0 and `tests/FLOOR` 1409, check:floor, check:law and check:state OK, `check:diff` findings 0 against `da1dd677`, depcruise 0 violations, eslint clean, tools tsc only the three known lines, step size 390 (+389 −1), plants **PLANTS PASS** with 7 CAUGHT (a–g) and restored clean, b2s smoke 37 ok **SMOKE PASS**, the three merge-guard pins unchanged, handback paths 0 hits, no box paths and no tokens in the diff, merge-tree `32d18d6d`. Note: CoS verification note (sha256 `217646d6…`).|
| QA review, RE1b r1 | `docs/qa/step-re1b-r1-review.md` sha256 `c05f2f78be5a5cc66ef0584e83b8b020120cae22e6494c62b6d4682d62667653`, **OK TO OPEN PR & MERGE, no must-fix**. QA reran everything from a fresh anonymous clone with `TMPDIR` set; the code diff is byte-equal to the r3 trial patch, and the r1 kit must-fix (unbounded rect/ellipse loops) still holds on the built code. No phone rows for this step: RE1b changes no visible screen |
| QA review docs push | `b8fa52880af06dbe07d3e65e479fb5dee9305d8f` (18 Dec 17:44:08), tree `ac48c9c3ae883dddcc50ed8744a5daa5eeb17a5e`, parent `da1dd677`: the QA review and rebuild README row 76, docs only. `verify-push` **PASS** at main's floor 1404 |
| PR #171 | Opened by Chief Of Staff from `step/re1b-r1-chatA` into main (`b8fa5288`) at 17:47 London, not merged then |
| CEO merge OK | 18 Dec 17:58, "Ok to merge", typed by the CEO in QA's chat (message t1121u), checked first-hand by Chief Of Staff before this merge |
| Merge #171 (RE1b r1) | `b5bfc5de7b0f4695858e5bd5ca65443cc726f588` (18 Dec 18:01:56; GitHub records the merge at 18:04:29 London), tree `81c7140639712a7de8cf1c1f60ed1f0476373a16`. Parents `b8fa52880af06dbe07d3e65e479fb5dee9305d8f` and `fef2bfc299d8f89fdbd3329dd102223f1abb400d`. `merge-pr.sh` with `--expect-tree 81c71406…` (the `git merge-tree` result of main and the tip; it differs from the tip tree `32d18d6d` only by the two docs files on main); branch kept. `verify-merge` floor 1409: **PASS**; parent 2 is the picked tip, noreply, src/tests/tools diff equal, merge differs from the tip only by the 2 docs files from main, tree matches, pins 5/5 unchanged, green 1409 / 0, smoke 0 failed |
| QA post-merge | `docs/qa/step-re1b-postmerge-check.md` sha256 `79f26fbf87585ac7ae24b124ab9dcf6732993576352bb5ae05de4868d256e556`, **PASS**, checked at `f60600b4` |
| Merge guard | `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f` |
| Tests | Main before RE1b: 1404. RE1b adds 5: **1409 pass / 0 fail**, `tests/FLOOR` **1409** |
| Publish | No gh-pages publish. `gh-pages` stays `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. Any page publish needs the CEO's typed OK |

## (b) Files

| File | + / − | Landed at `b5bfc5de` (blob) |
|---|---|---|
| `src/art/index.ts` | +3 −0 | `c3a18d1e854f0eac5d58a4c931e9b347692e0510` |
| `src/art/recipe-bake.ts` (new) | +135 −0 | `05e4ea1b88093ffe581efb556f4d466a24094bac` |
| `src/art/recipe-cache.ts` (new) | +46 −0 | `1432e9d567bb79e5d1387116d4a4ca41df5b4baf` |
| `src/art/recipe-validate.ts` (new) | +108 −0 | `3fa74596744f1b07be8ccbd160410c88cce314e5` |
| `src/art/sprite.ts` | +1 −0 | `dfd5c5d413d9debdadd04c558e15f76febb616f5` |
| `tests/FLOOR` (1409) | +1 −1 | `08507bb20953a04acc606345455ab5bab7c8eb9b` |
| `tests/art/re1b-recipe.test.ts` (new) | +95 −0 | `67775d2f89a029d395ca5f4221d0c8f06a4902e1` |
| **Total** | **390 (+389 −1)** | |

All 7 blobs equal the guide's Files table. Hand-back: `handback/step-re1b/r1/HANDBACK.md` (`be443cad`), `changed-files.txt` (`3baec24f`) and `stat.txt` (`7c8626ef`).

## (c) Key code and git commands

- **Validator.** `src/art/recipe-validate.ts` is a non-throwing art-recipe v1 validator: kind, integer `formatVersion` 1, id regex, version, size 1..256, at most 16 params, at most 256 ops, `base` only at `ops[0]`, known built-in base id, valid ramps and steps, CN-030 `Shadow[]`, typed `recipeInvalid`/`recipeOverBudget` results, and named Law 12 defaults.
- **Interpreter.** `src/art/recipe-bake.ts` runs base, put, rect, ellipse, stamp and place ops with the `when` gate, `keep` mask and `ShadeSpec` shading, clips out-of-bounds writes, clips rect and ellipse loop bounds to the canvas before iterating, enforces the 262,144 pixel-write budget, and warns `recipeParamInvalid` with a default fallback; `canonicalParams` sorts and folds defaults.
- **Cache.** `src/art/recipe-cache.ts` is a pure in-memory LRU keyed by (ref, canonicalParams, seed, tile), capped at 64 entries and 8 MiB, with hits, misses, entries and bytes counters. A hit returns the stored object, which callers must treat as read-only.
- **Sprite.** `src/art/sprite.ts` `put` returns early when x or y is outside the grid.
- **Tests.** `tests/art/re1b-recipe.test.ts` adds 5 tests, including the deterministic moss-crate sha256 `5c8bbaec…` at tile 32 and a bounded-work test with a huge ellipse and rect.
- Full diff: `git diff da1dd677 b5bfc5de -- . ':!handback' ':!docs'`.

## (d) What went wrong, in order, and the fix

1. The Checks r1 tests need `TMPDIR` set; with it unset, 5 of the 7 throw and green fails. The builder paste added a line telling the builder to set `TMPDIR`, and every run set it.
2. The builder's plants run used a throwaway spec-reporter shim on its Node v22, and its b2s smoke used a Chromium headless shell. Neither was committed. Chief Of Staff and QA ran both as written, and all seven plants were CAUGHT.
3. Nothing else went wrong. One builder round, no rework; QA found no must-fix on RE1b r1.

## (e) Do it right first time

- Set `TMPDIR` to a writable folder with free inodes before `npm ci`, green, plants, smoke and the verify scripts.
- Measure step size from the kit commit on main, not from the kit's own base, or the kit docs are counted.
- When docs land on main between the branch and the merge, work out the expected merge tree with `git merge-tree` of current main and the tip.

## Notes (not blocking), from QA

1. HANDBACK.md quotes the code head and its tree, not the tip, and explains why; the quoted values are correct.
2. The HANDBACK header says "PR: opened by Chief Of Staff from the branch", template wording written before the PR existed.
3. The builder counted plants with a throwaway spec-reporter shim and ran b2s with Chromium headless shell. Neither is committed.
4. The earlier QA notes still stand as recorded deferrals: the cache returns its stored object (callers must treat it as read-only), and the RE1c reader items.

## (f) Rebuild check

From a worktree at `b5bfc5de`, with `TMPDIR` set:

```
npm ci && npm run green
# 1409 pass / 0 fail
# check:floor OK (pass 1409, floor 1409)
sh scripts/step-size.sh da1dd677
# step-size: 390 changed lines (+389 -1) against da1dd677
python3 handoff/steps/tests/step-re1b/plants-re1b.py .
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

Each product file must have the git blob id in the "Landed" column in (b) at `b5bfc5de`.

## Next

RE1c, the next step of RE Milestone 1, by the builder order in the RE1b guide.
