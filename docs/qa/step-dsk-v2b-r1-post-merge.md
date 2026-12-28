# Phase 1c.2 Step DSK-v2b r1 Post-Merge Check (PR #226): Dual art-recipe v2 Readers, Parity Fixtures, Interim Bake Guard (slice 2 of 2)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `f39428e4819d6580a2d986e6be17f60b47a41efe` (`docs(qa): add step DSK-v2b r1 build review`, tree `a5d6068ed8493ac3b40008921231fe8f8e42645b`)
- **Merge commit on `origin/main` (`HEAD^`):** `948de3ea1145fcf52010f79e15193de9cc10d935` (`Merge PR #226: Step DSK-v2b r1: dual art-recipe v2 readers and shared parity fixtures`)
- **Parents:** `59335182379e54c7358d832238043b2d264dc2ab` (`origin/main` before the merge, `FLOOR 1664`) + `b93e79a877daa517d60902a5e3dec8ebe7e28303` (reviewed branch tip)
- **Tree:** `3d8fc7c50ab5eb8256ed888cca83cb4d056df5a0`
- **CEO merge OK:** `OK to merge b93e79a8` (2026-12-28, London time, UTC+0)

## 1. Git State

- `origin/main` is `f39428e4819d6580a2d986e6be17f60b47a41efe`, with parent `948de3ea1145fcf52010f79e15193de9cc10d935` and tree `a5d6068ed8493ac3b40008921231fe8f8e42645b`. `git diff --name-status 948de3ea f39428e4` adds only `docs/qa/step-dsk-v2b-r1-build-review.md` (blob `88025a6c14010bc08d831bec63adc625a92ab3b0`, `83` lines, `83 insertions(+)`), sha256 `522806c39a1ce6d981d5f320893181eed56afda07d6dce555da233e18cfaa691`, byte-identical to the locked build review (mode `444`).
- The merge `948de3ea1145fcf52010f79e15193de9cc10d935` has parents `59335182379e54c7358d832238043b2d264dc2ab` and `b93e79a877daa517d60902a5e3dec8ebe7e28303`, and tree `3d8fc7c50ab5eb8256ed888cca83cb4d056df5a0`. All match the report, and the tree equals `git merge-tree --write-tree 59335182 b93e79a8` (`3d8fc7c50ab5eb8256ed888cca83cb4d056df5a0`, exit 0, 0 conflicts), the same tree the branch review recorded. `git diff --stat b93e79a8 948de3ea` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `b93e79a8` has parent (code head) `ad79df43e0f8a21904c0c08a4525b1f5d7d73585` (tree `e4753330c60c44301d7a7996bff922e8ce209c33`), whose parent is `59335182379e54c7358d832238043b2d264dc2ab`. The merge-base of `59335182` and `b93e79a8` is `59335182`.
- `origin/step/dsk-v2b-r1-chatA` and `refs/pull/226/head` are still `b93e79a877daa517d60902a5e3dec8ebe7e28303`. The remote `refs/heads/main` agrees with the clone.
- The merge, the branch tip and the docs commit all carry noreply author and committer emails.
- **PR #226** (GitHub API): title `Step DSK-v2b r1: dual art-recipe v2 readers and shared parity fixtures`, state `closed`, `merged: true`, merged at 00:25 London time (UTC+0), `merge_commit_sha` `948de3ea1145fcf52010f79e15193de9cc10d935`, head `step/dsk-v2b-r1-chatA` `b93e79a8`, base `main` `59335182`, `2` commits, `12` changed files, `+234 -6`. Open pull requests: `0`.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees, re-checked at the end).
- Against `59335182`, the merge changes the 9 product/test files plus the 3 hand-back files (`12 files changed, 234 insertions(+), 6 deletions(-)`). `origin/main` adds only the build review on top of that (`13 files changed, 317 insertions(+), 6 deletions(-)` against `59335182`).
- `docs/maker/steps/step-dsk-v2b.md` on `origin/main`: sha256 `b790f6abd1dda6c4af690ab06a97dfa1aa75fbafd6e19900063c2d45c10065b1`, `329` lines, the locked kit guide. `docs/qa/step-dsk-v2b-r1-kit-review.md`: sha256 `ce72508898b36b42ab09be9fee2f3457d805ed9ebce6fa066c03f36b468d8108`, `109` lines.
- **Product/test blobs (same at `948de3ea`, `b93e79a8` and `f39428e4`): 9/9 match.**

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/recipe-bake.ts` | M | `3dab6aa297f40e71bc412fc2e6fcfd6b0912a9a6` | 154 |
| `src/art/recipe-validate.ts` | M | `c93ebd697f64823cb3b0494e3ba4b03c41f6345d` | 138 |
| `src/project/read/recipe.ts` | M | `42c1e7145ac3a64fb24816d071c726d4424234c8` | 147 |
| `src/types/art-recipe-v2-grammar.ts` | M | `a51a3ed3a022997b886d4545bab159cbb51cbacd` | 333 |
| `tests/FLOOR` | M | `a8a4f74c24c04d923e5c890063b09cc1f648d50f` | 1 (`1666`) |
| `tests/art/re1b-recipe.test.ts` | M | `354c030f84aa9df23e17ebc633a14bc599f033e2` | 96 |
| `tests/fixtures/recipe-parity/cases.json` | A | `65eb2077799dde398f25bec8629200f1bbefcfc7` | 67 |
| `tests/project/re1c1-recipe-doc.test.ts` | M | `7c8844a61eccff176d82ad7dd34552ef686300cf` | 66 |
| `tests/recipe-parity.test.ts` | A | `86185c82a64a783ba19ddbe87f99d4349ff90b7a` | 48 |

- `tests/FLOOR` reads `1666`. `tests/fixtures/recipe-parity/cases.json` holds `65` cases.
- **Step size:** with the merge `948de3ea` checked out, `sh scripts/step-size.sh 59335182` prints `step-size: 141 changed lines (+135 -6) against 59335182: under 150: below the normal band`, exit 0, the same count the branch review recorded. On `origin/main` `f39428e4` the same command prints `224 changed lines (+218 -6)` (`150-400: normal`), because it counts the `83`-line QA build review doc added after the merge (`141 + 83 = 224`); the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `59335182`:** `src/core/`, `src/sim/`, `src/rules/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` and `data/` all `0` diff. Under `docs/` only `docs/qa/step-dsk-v2b-r1-build-review.md` is added.
- **Build law spot check:** the four source files have `0` uses of `requestAnimationFrame`, `setInterval`, `setTimeout` or `Math.random`.
- **Hand-back:** `handback/step-dsk-v2b/r1/` holds exactly `HANDBACK.md` (`80` lines), `changed-files.txt` (`9` lines) and `stat.txt` (`10` lines). `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `59335182..ad79df43` (`9 files changed, 135 insertions(+), 6 deletions(-)`). `node tools/checks/box-paths.ts handback/step-dsk-v2b/r1`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `f39428e4`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npm run green`: exit 0; `1666` tests, `1666` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1666, floor 1666)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (213 modules, 611 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main` (`HEAD f39428e4 is the base itself (main): only uncommitted lines are checked`). Run separately against `59335182379e54c7358d832238043b2d264dc2ab`: `check:diff findings: 0 (base 59335182)`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `node --test tests/art/*.test.ts tests/project/*.test.ts tests/project/load/*.test.ts tests/recipe-parity.test.ts`: `131` tests, `131` pass, `0` fail.
- `node --test tests/recipe-parity.test.ts`: `2` tests, `2` pass, `0` fail.
- `node tools/checks/box-paths.ts docs/qa/step-dsk-v2b-r1-build-review.md`: `box-paths PASS`; raw grep for box paths: `0` hits.
- `3x` b2s smoke, sequential, ports `4297`, `4298`, `4299`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference at 390 s 7, 390 s 1, 360 s 6 and 360 s 1 with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`, `27.89 MiB` at `360`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `f39428e4`.

## 3. Independent Probe on `origin/main`

- **Mandatory `put` `step` + `shade` fix (carried from the DSK-v2a post-merge check):** the fixture `v2 put step with shade` is rejected by `readRecipeDoc` and by `validateArtRecipe` with `recipeInvalid` / `tone conflicts with step/shade`. A synthetic `put` with `step: 2` and `shade: 0.5` and no `tone`, placed in the valid v2 `moss-crate` case, is rejected by both readers with the same code and reason. Controls with `step` only and `shade` only still pass in both readers. Line 189 of `src/types/art-recipe-v2-grammar.ts` now counts `tone`, `step` and `shade` and rejects the `put` when more than one is present.
- **Parity:** all `65` cases (`17` valid, `48` invalid) in `tests/fixtures/recipe-parity/cases.json` give the expected ok/fail in both readers, with matching codes, matching expected reasons, and matching reasons between readers for v2 cases. Mismatches: `0`.
- **Interim bake guard:** all `16` valid v2 fixtures, and `data/recipes/moss-crate@1.json` lifted to `formatVersion: 2` (accepted by both readers), are refused by `bakeRecipe` with `recipeInvalid` / `formatVersion must be integer 1`. Throws: `0`.
- v1 `moss-crate` (`data/recipes/moss-crate@1.json`) bakes at tile 32, 19x27, sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, the same hash the branch review recorded.
- `formatVersion: 3` is rejected by both readers with `recipeInvalid` and `needsMigration: true`.
- The scratch probe script was deleted with the temporary clone.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `f39428e4819d6580a2d986e6be17f60b47a41efe`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/dsk-v2b-r1-chatA` `b93e79a877daa517d60902a5e3dec8ebe7e28303`, `refs/pull/226/head` `b93e79a877daa517d60902a5e3dec8ebe7e28303`. All unchanged.

## 5. Carried Non-Blocking Notes

- The branch review's carried notes still apply and none blocks: the parity test asserts `CASES.length >= 60` and valid v2 count `>= 12`, not exactly `65` and `16` (the file holds `65` cases and the probe confirmed it); the bake loop asserts `ok: false` and the reason, not `code: recipeInvalid` (the probe confirmed the code); a v1 document over 64 KiB is still rejected by `readRecipeDoc` and accepted by `validateArtRecipe`, a split that predates the slice; the Objects picker lists a valid v2 `moss-crate` whose swatch stays empty because the bake guard refuses it, with no throw; `cases.json` is `67` lines.
- The interim bake guard that refuses `formatVersion` other than `1` stays until `A2-1a` adds the v2 bake.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `59335182` and the branch tip `b93e79a8`, the doc push adds only the locked build review, the 9 product/test blobs are the reviewed blobs, the `put` `step` + `shade` rejection is on `origin/main` and both readers enforce it, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
