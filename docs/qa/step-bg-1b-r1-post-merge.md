# Phase 1c.3 Step BG-1b r1 Post-Merge Check (PR #238): AI Blindfold Gauntlet Remaining Lint Checks and Macros (second and last half)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-29 to 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `e73f9ae6fd08aa14b53aabdf12f02b0834745135` (`docs(qa): add step BG-1b r1 build review`, tree `547404dd1a092b0317333dbe8b6f722603c79644`)
- **Merge commit on `origin/main` (`HEAD^`):** `4b104d2390d79b80c9877e2858651cdf2e5afdd4` (`Merge PR #238: Step BG-1b r1: remaining lint checks and macros`)
- **Parents:** `5671cbf44b3af34445b59b2ce947709d634f446d` (`origin/main` before the merge, `FLOOR 1729`) + `6de81dfbf19ddb99dfd5e1a917677862243b9d1d` (reviewed branch tip)
- **Tree:** `1b5dfc4421013da6c7fd66a0a679827a13e83473`

## 1. Git State and PR

- GitHub PR #238, "Step BG-1b r1: remaining lint checks and macros", is closed and merged into `main` as `4b104d2390d79b80c9877e2858651cdf2e5afdd4` at 23:45:42 GMT on 29 Dec 2026. Its head is `step/bg-1b-r1-chatA` at `6de81dfbf19ddb99dfd5e1a917677862243b9d1d`; its base was `5671cbf4`. It has 2 commits and 9 changed files (`+426 -14`).
- **CEO's typed OK:** the CEO typed `OK to merge 6de81dfb` in QA's chat (t1428u, 23:42 GMT, 29 Dec 2026). This approves the reviewed tip, which is the merge's second parent. The merge commit (23:42:58 GMT) and GitHub's merge time (23:45:42 GMT) come after that OK.
- `origin/main` is `e73f9ae6fd08aa14b53aabdf12f02b0834745135`, with the single parent `4b104d2390d79b80c9877e2858651cdf2e5afdd4`. `git diff --name-status 4b104d23 e73f9ae6` adds only `docs/qa/step-bg-1b-r1-build-review.md` (blob `402d688499aa69a603c5462a3812da5c1a917b95`, `94` lines), sha256 `4d9c2c4a957a175f537b45901eed02016ba3c71e93234d6d4eb276b99ab006b4`, byte-identical to the locked build review. Nothing else is on `origin/main` after the merge.
- The merge `4b104d2390d79b80c9877e2858651cdf2e5afdd4` has parents `5671cbf44b3af34445b59b2ce947709d634f446d` and `6de81dfbf19ddb99dfd5e1a917677862243b9d1d`, and tree `1b5dfc4421013da6c7fd66a0a679827a13e83473`. `git merge-tree --write-tree 5671cbf4 6de81dfb` writes the same tree (exit 0, 0 conflicts). `git diff --stat 6de81dfb 4b104d23` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `6de81dfb` has parent (code head) `43ff180be34cc3adf2e263724e12098d5840bb28` (tree `824e1c651f92fc14042c3f651349e765cc9d68dd`), whose parent is `5671cbf44b3af34445b59b2ce947709d634f446d`, the merge-base.
- `origin/step/bg-1b-r1-chatA` and `refs/pull/238/head` are still `6de81dfbf19ddb99dfd5e1a917677862243b9d1d`. The branch commits, the merge commit and the docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `5671cbf4`, the merge changes the 6 product/test files plus the 3 hand-back files (`9 files changed, 426 insertions(+), 14 deletions(-)`). `origin/main` adds only the build review (`10 files changed, 520 insertions(+), 14 deletions(-)`).
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge 4b104d23` with `pass 1734 fail 0 (floor 1734)`; the saved verify-push log records `RESULT PASS push e73f9ae6` with the same test counts. The gates below were run again independently.
- **Kit:** `docs/maker/steps/step-bg-1b.md`: sha256 `812acb75047a8384d827077ea791c6b005d920b85cc14d460017ca4b2ef303cd`, `617` lines, byte-identical to the approved kit `bg-1b`. `docs/qa/step-bg-1b-r1-kit-review.md`: sha256 `b413375062ee6beccb482522022cf1cfab249faae20f9c5463922d07b6d5081f`, `59` lines. The four Phase 1c.3 specs are unchanged since the BG-1a kit.
- **Product/test blobs (same at `43ff180b`, `4b104d23`, `6de81dfb` and `e73f9ae6`): 6/6 match** the full blob hashes in the kit guide. All six content sha256 values also match the hand-back.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/index.ts` | M | `ab42d7d7e57662beadd731b7abb0f272cbba565d` | 24 |
| `src/art/recipe-lint.ts` | M | `da04e3b6e482ddf23c4d49d8f6aaf2c58428f982` | 378 |
| `src/art/recipe-macros.ts` | A | `a1c0301f5fa37adaf8e31e22defa36b3910f526f` | 37 |
| `tests/FLOOR` | M | `463dcf162c7f2a5478b2eaed003ec3b00f903cff` | 1 (`1734`) |
| `tests/art/bg-1a-recipe-lint.test.ts` | M | `f286008c415092f32026be8cad39c92cb42ead74` | 116 |
| `tests/art/bg-1b-recipe-lint.test.ts` | A | `26e216f8c7666d35c7160d9e027a4325370e78be` | 97 |

- The 24 BG-1a fixtures are unchanged and identical to DSK's originals.
- `tests/FLOOR` reads `1734` (base `1729`).
- **Step size:** the product step is `348` changed lines (`+334 -14`) against `5671cbf4`, under the `350` target and the `400` cap. On `origin/main`, `bash scripts/step-size.sh 5671cbf4` prints `442 changed lines (+428 -14)`, because it also counts the `94`-line QA build review (`348 + 94 = 442`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- The added `src` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, `fetch`, URLs, WebSocket or `new Map`. `bash scripts/check-law.sh`: `check:law OK (src)`.
- **Hand-back:** `handback/step-bg-1b/r1/changed-files.txt` matches `git diff --name-status 5671cbf4 43ff180b`, and `stat.txt` matches `git diff --stat 5671cbf4 HEAD -- src tests`.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the build review, the full diff `5671cbf4..e73f9ae6`, the local closeout checklist and this post-merge document: `box-paths PASS`. Raw grep for box paths on the same files: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `e73f9ae6`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1734` tests, `1734` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1734, floor 1734)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (223 modules, 655 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD e73f9ae6` is main. Run separately against `5671cbf4`: `check:diff findings: 0 (base 5671cbf4)`, exit 0.
- `node --test tests/art/bg-1b-recipe-lint.test.ts`: `5` tests, `5` pass, `0` fail.
- Focused `node --test tests/art/bg-1a-recipe-lint.test.ts tests/art/bg-1b-recipe-lint.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts`: `19` tests, `19` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`24` files): `131` tests, `131` pass, `0` fail.
- `3x` b2s smoke, sequential, on distinct free ports `4251`, `4252`, `4253` (not 6081 or 5903), after all other gates and probes finished and with no other review work running: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (`2D canvas resizes 0`, look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `e73f9ae6`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main` `e73f9ae6`

Scratch Node probes against main and the pre-merge sources extracted from `5671cbf4`: `8` checks passed, `0` failed.

- **v1 goldens:** `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match.
- **24 BG-1a fixtures:** `12/12` hardened return `ok: true`, score `100`. `12/12` naive return `ok: false` (scores 39 to 88). All 24 have the same `ok`, score and non-pass checks as the BG-1a base. Repeated lints are identical and the input is unchanged.
- **15 check ids:** every report lists, in order, `edgeClip`, `floatIslands`, `fillRatio`, `footGap`, `vfxGroundShadow`, `occludedOps`, `mirrorWeaponTrap`, `contrastSpan`, `readability1x`, `outlineDoubles`, `bgContrast`, `frameJitter`, `tileSeam`, `paletteLock`, `sdfBoundsHint`.
- **`fixHint`:** all `39` non-pass checks across the 24 fixtures carry a `fixHint` with an action, and none of the `321` passing checks carries one. Hardened boss-monster's info `sdfBoundsHint` carries `{ action: "addTightBounds", opIndex: 0 }`, the shape in the spec.
- **New checks:** a foot moved by 2 px makes `frameJitter` warn with `lockGroundPivot`, and the same pair passes with `taggedMotion: true`. A seamless tile passes `tileSeam`, and `seed: 1.5` fails it with `enableSeamlessWrap`. `paletteLockPixels` reports one off-palette pixel. A sunk `footGap` reports `limit: -1`. An unknown kind throws `RangeError`.
- **M1–M9:** the catalog ids are M1 through M9. The 7 blocks of M1–M6 are deep-equal to the JSON blocks in the lint-macros spec. M7 and M8 are minimal with one block each; M9 is alias only with no blocks. The 8 aliases match the spec. All 119 objects in the catalog and alias map are frozen, and a mutation throws `TypeError`. All 9 blocks validate and bake inside their host recipes.

## 4. Closeout Checklist

- The local Phase 1c.3 closeout checklist (locked, `118` lines, sha256 `37276a29d14086398d80e0eaddea1b8963c2b251bb1c5d0cafaf31c056b982bb`) is not on `origin/main`, as expected; Chief Of Staff plans to push it after this check.
- **No drift found** against the merged code. The 15 checks, eight readability reasons, M1–M9, the eight aliases and the 24-fixture result match. `bgContrast` runs only with supplied backgrounds, `frameJitter` uses caller frames and accepts `taggedMotion`, `tileSeam` uses the A2-1g seam check, `paletteLock` uses the shared helper without a format change, sunk `footGap` reports `limit: -1`, and `fixHint` appears only on non-pass checks. No runtime or editor caller uses `lintRecipe` or the macro catalog; both are exported from `src/art/index.ts`. The parked advisory and deferred checks are not in the lint implementation. The 63 simple source references in the checklist were checked against the spec files with no mismatch.

## 5. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `e73f9ae6fd08aa14b53aabdf12f02b0834745135`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/bg-1b-r1-chatA` `6de81dfbf19ddb99dfd5e1a917677862243b9d1d`, `refs/pull/238/head` `6de81dfbf19ddb99dfd5e1a917677862243b9d1d`. All unchanged.

## 6. Non-Blocking Notes

1. **Correction to the kit review, line 33 (ratio-only `bgContrast`).** The kit review recorded `1.252 / 1.4`. `lintRecipe` on the hardened knight with `kind: "character"` and `backgrounds: ["#000000"]` measures **`1.235`**, limit `1.4`, level `warn`. This matches the build review. The result is still a warning below the limit.
2. **Correction to the kit review, line 38 (`tileSeam` rethrow).** The kit review cites `src/art/recipe-lint.ts:323`. In the merged code the rethrow starts at **`src/art/recipe-lint.ts:332`**, `if (!(err instanceof RangeError)) {`, and `throw err;` is on line 333. Non-`RangeError` exceptions are still rethrown.
3. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`442`). Against the earlier kit base `cf4b007b` it prints `1118`. The product step remains `348`.
4. `npm ci` printed that it found 10 dependency vulnerabilities (9 moderate, 1 critical), the same count as in the BG-1a post-merge check. `package.json` and `package-lock.json` are unchanged by this merge.

## 7. Verdict

**PASS (`POST-MERGE PASS`).** PR #238 merged the reviewed tip approved by the CEO, the merge tree equals the reviewed tip `6de81dfb`, the doc push adds only the locked build review, the kit and the 6 blobs match, all 12 hardened fixtures score 100 and all 12 naive fixtures are caught, the 15 checks, `fixHint` and M1–M9 behave as specified, the closeout checklist matches the merged code, the v1 `moss-crate` goldens hold, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
