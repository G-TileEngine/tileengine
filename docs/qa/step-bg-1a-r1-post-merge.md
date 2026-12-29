# Phase 1c.3 Step BG-1a r1 Post-Merge Check (PR #237): AI Blindfold Gauntlet Recipe Lint (first half)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `43ddba2849b82a5ce15b3917c5c9daa2c2464207` (`docs(qa): add step BG-1a r1 build review`, tree `bbd1dc3ff8804691474670a2dcc41c9edb3d5e47`)
- **Merge commit on `origin/main` (`HEAD^`):** `f3543db34a631c27cd403408fc1662156572cffa` (`Merge PR #237: Step BG-1a r1: recipe-lint envelope`)
- **Parents:** `68b1e8999f2dfaf71b26f2eb9879ceb21235eaf1` (`origin/main` before the merge, `FLOOR 1723`) + `92396a6471434cec14081ff508c1045e3307cda6` (reviewed branch tip)
- **Tree:** `5b5e15a4ff433bc62774759e338fe3f35a83e2a0`

## 1. Git State and PR

- GitHub PR #237, "Step BG-1a r1: recipe-lint envelope", is closed and merged into `main` as `f3543db34a631c27cd403408fc1662156572cffa` at 19:05:13 GMT. Its head is `step/bg-1a-r1-chatA` at `92396a6471434cec14081ff508c1045e3307cda6`; its base was `68b1e899`. It has 2 commits and 32 changed files (`+482 -5`).
- The merge approval supplied for this check is the CEO's typed `OK to merge 92396a64` (t1424u, 19:01 GMT, 29 Dec 2026). That prefix is the reviewed tip and the merge's second parent. Both the merge commit (19:02:15 GMT) and GitHub's merge time (19:05:13 GMT) are later than 19:01 GMT.
- `origin/main` is `43ddba2849b82a5ce15b3917c5c9daa2c2464207`, with the single parent `f3543db34a631c27cd403408fc1662156572cffa`. `git diff --name-status f3543db3 43ddba28` adds only `docs/qa/step-bg-1a-r1-build-review.md` (blob `c6567c801d5aca65f78ed3164b588355d0dd9689`, `103` lines), sha256 `b8d92cc9be577b4ecafef70f6e969742f91806c610727d3bdedf82526cd55ac5`, byte-identical to the locked build review. Nothing else is on `origin/main` after the merge.
- The merge `f3543db34a631c27cd403408fc1662156572cffa` has parents `68b1e8999f2dfaf71b26f2eb9879ceb21235eaf1` and `92396a6471434cec14081ff508c1045e3307cda6`, and tree `5b5e15a4ff433bc62774759e338fe3f35a83e2a0`. `git merge-tree --write-tree 68b1e899 92396a64` writes the same tree (exit 0, 0 conflicts). `git diff --stat 92396a64 f3543db3` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `92396a64` has parent (code head) `2244c5cb6841316e907945fbdffa916b82863ec9` (tree `01ed47d4843789702592e49a0b6d83b07e1fbbb2`), whose parent is `68b1e8999f2dfaf71b26f2eb9879ceb21235eaf1`, the merge-base. `2244c5cb..92396a64` adds only the 3 hand-back files.
- `origin/step/bg-1a-r1-chatA` and `refs/pull/237/head` are still `92396a6471434cec14081ff508c1045e3307cda6`. The branch commits, the merge commit and the docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `68b1e899`, the merge changes the 29 product/test files plus the 3 hand-back files (`32 files changed, 482 insertions(+), 5 deletions(-)`). `origin/main` adds only the build review (`33 files changed, 585 insertions(+), 5 deletions(-)`).
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge f3543db3` with `pass 1729 fail 0 (floor 1729)`; the saved verify-push log records `RESULT PASS push 43ddba28` with the same test counts. The gates below were run again independently.
- **Kit:** `docs/maker/steps/step-bg-1a.md`: sha256 `b58bc160b7229acf3bbb0c60b7bddd590ea1fb9e8df768644647036fabc4844d`, `694` lines, matching the approved kit `bg-1a-v3`. `docs/qa/step-bg-1a-r1-kit-review.md`: sha256 `60a08a0a99cc6ed121b02b5ee562470a0f9eaa0662f2adb34048952369bbbc4c`, `66` lines, matching its locked local copy. The four other kit spec docs on the base also match the sha256 values in the branch review.
- **Product/test blobs (same at `2244c5cb`, `f3543db3`, `92396a64` and `43ddba28`): 29/29 match** the full blob hashes in the kit guide, including all 24 fixtures.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/index.ts` | M | `203c82e27711c4c5218f53e68e6f5c76d1fde731` | 23 |
| `src/art/readability.ts` | M | `3e352fd27fdfc53dfc30c563406d1588dcde782c` | 214 |
| `src/art/recipe-lint.ts` | A | `e602257acfaa5658780070a6b276e6d0fe651886` | 193 |
| `tests/FLOOR` | M | `32bb421c624168cd17d29596a84b7a5f4a6bd8c7` | 1 |
| `tests/art/bg-1a-recipe-lint.test.ts` | A | `e7f69715d18bcc15b10d8cee6a9b6b42310447d1` | 116 |

- **Fixtures:** `tests/fixtures/bg-1a/` has 12 hardened and 12 naive files. All **24/24** are byte-identical to DSK's originals, with no missing or extra files. DSK's `SHA256SUMS`: 25/25 OK (24 fixtures and the fixture source).
- `tests/FLOOR` reads `1729` (base `1723`).
- **Step size:** the product step is `350` changed lines (`+345 -5`) against `68b1e899`, at the `350` target and under the `400` cap. On `origin/main`, `bash scripts/step-size.sh 68b1e899` prints `453 changed lines (+448 -5)`, because it also counts the `103`-line QA build review (`350 + 103 = 453`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- The added `src` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, `fetch`, URLs, WebSocket or `new Map`. `bash scripts/check-law.sh`: `check:law OK (src)`.
- **Hand-back:** `handback/step-bg-1a/r1/changed-files.txt` matches `git diff --name-status 68b1e899 2244c5cb`, and `stat.txt` matches `git diff --stat 68b1e899 HEAD -- src tests`.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the build review, the full diff `68b1e899..43ddba28` and this post-merge document: `box-paths PASS`. Raw grep for box paths on the same files: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `43ddba28`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1729` tests, `1729` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1729, floor 1729)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (222 modules, 651 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 43ddba28` is main. Run separately against `68b1e899`: `check:diff findings: 0 (base 68b1e899)`, exit 0.
- `node --test tests/art/bg-1a-recipe-lint.test.ts`: `6` tests, `6` pass, `0` fail.
- Focused `node --test tests/art/bg-1a-recipe-lint.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts`: `24` tests, `24` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`23` files): `126` tests, `126` pass, `0` fail.
- `3x` b2s smoke, sequential, on distinct free ports `4241`, `4242`, `4243` (not 6081 or 5903), after all other gates and probes finished and with no other review work running: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (`2D canvas resizes 0`, look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `43ddba28`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main` `43ddba28`

- **v1 goldens:** `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match.
- **Hardened fixtures:** `12/12` return `ok: true`, score `100`, and no warn or fail.
- **Naive fixtures:** `12/12` return `ok: false`, with `36` tripped checks in all, the same checks as in the branch review.

| Naive fixture | Score | Tripped checks |
|---|---:|---|
| `boss-monster` | 39 | `edgeClip`, `floatIslands`, `footGap`, `readability1x(eyeTooSmall,speckle)` |
| `dual-blade-rogue` | 88 | `mirrorWeaponTrap` |
| `fire-spell` | 76 | `vfxGroundShadow`, `contrastSpan` |
| `hit-spark` | 52 | `edgeClip`, `fillRatio`, `vfxGroundShadow`, `contrastSpan` |
| `hooded-mage` | 63 | `footGap`, `readability1x(eyeTooSmall,eyeContrast,speckle)` |
| `knight` | 63 | `footGap`, `readability1x(eyesMerged,weaponMerged)` |
| `pine-tree` | 64 | `floatIslands`, `footGap`, `contrastSpan` |
| `skeleton` | 51 | `floatIslands`, `footGap`, `readability1x(eyesMerged)` |
| `slime` | 39 | `fillRatio`, `footGap`, `contrastSpan`, `readability1x(faceTooSmall,eyeTooSmall,eyeContrast,speckle)` |
| `stone-bridge` | 64 | `edgeClip`, `fillRatio`, `contrastSpan` |
| `tavern` | 52 | `edgeClip`, `floatIslands`, `footGap`, `contrastSpan` |
| `treasure-chest` | 52 | `fillRatio`, `footGap`, `occludedOps`, `contrastSpan` |

- All 24 reports have kind `recipe-lint`, `formatVersion` 1 and 11 checks. A second lint of each fixture gives the same report, and the input is unchanged.
- v1 `moss-crate@1`: `ok: false`, score 76, readability `checked: false`, as in the branch review. `null`, `undefined`, a number, a string, an array and an empty object each return `ok: false` without `checks` and do not throw.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `43ddba2849b82a5ce15b3917c5c9daa2c2464207`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/bg-1a-r1-chatA` `92396a6471434cec14081ff508c1045e3307cda6`, `refs/pull/237/head` `92396a6471434cec14081ff508c1045e3307cda6`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`453`). Against the earlier kit base `097533ef` it prints `1938`, exit 1, because it also counts the six kit docs. The product step remains `350`.
2. `npm ci` printed that it found 10 dependency vulnerabilities (9 moderate, 1 critical). `package.json` and `package-lock.json` are unchanged by this merge, so this slice did not introduce a dependency change.
3. The branch review's carried notes still apply and none blocks: the hand-back's earlier `check:diff` wording, and v1 readability passing with `checked: false` as the guide requires.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #237 merged the reviewed tip into the expected base, the merge tree equals the reviewed tip `92396a64`, the doc push adds only the locked build review, the kit and all 24 fixtures match, all 12 hardened fixtures score 100 and all 12 naive fixtures are caught, the v1 `moss-crate` goldens hold, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
