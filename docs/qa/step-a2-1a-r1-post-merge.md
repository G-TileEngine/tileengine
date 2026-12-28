# Phase 1c.2 Wave 2 Step A2-1a r1 Post-Merge Check (PR #227): SDF Primitives, Shape Raster, Attribution and v2 Bake Entry (slice 1 of 10)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `0bb3ea27abfc7b965d386a4d597409d60409d6f8` (`docs(qa): add step A2-1a r1 build review`, tree `e2f61b9bb49616dc116f25f53a3f6f819de824ae`)
- **Merge commit on `origin/main` (`HEAD^`):** `8ef7667ff318c3013d249d272b7ece88bb0d25ad` (`Merge PR #227: feat(art): Phase 1c.2 Wave 2 Step A2-1a r1 (SDF primitives + shape raster + v2 bake entry)`)
- **Parents:** `1216138954b2fe629a8518b658d1560a8cd80079` (`origin/main` before the merge, `FLOOR 1666`) + `355ad245d32ffbf71a2104b15ffa530755b2ed2f` (reviewed branch tip)
- **Tree:** `06da9d897a5b10bb73b060f5a748c7e8db0f0810`
- **CEO merge OK:** `OK to merge 355ad245` (2026-12-28, London time, UTC+0)

## 1. Git State

- `origin/main` is `0bb3ea27abfc7b965d386a4d597409d60409d6f8`, with parent `8ef7667ff318c3013d249d272b7ece88bb0d25ad` and tree `e2f61b9bb49616dc116f25f53a3f6f819de824ae`. `git diff --name-status 8ef7667f 0bb3ea27` adds only `docs/qa/step-a2-1a-r1-build-review.md` (blob `4a0757faa2f27a5bbcfaa21c37acd0e26223a1f1`, `83` lines, `83 insertions(+)`), sha256 `bf2ce5d64be666066063d7fcc85b4c01375a47497b7d85fb64f8c5c6cc318e70`, byte-identical to the locked build review (mode `444`).
- The merge `8ef7667ff318c3013d249d272b7ece88bb0d25ad` has parents `1216138954b2fe629a8518b658d1560a8cd80079` and `355ad245d32ffbf71a2104b15ffa530755b2ed2f`, and tree `06da9d897a5b10bb73b060f5a748c7e8db0f0810`. All match the report, and the tree equals `git merge-tree --write-tree 12161389 355ad245` (`06da9d897a5b10bb73b060f5a748c7e8db0f0810`, exit 0, 0 conflicts), the same tree the branch review recorded. `git diff --stat 355ad245 8ef7667f` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `355ad245` has parent (code head) `16c1bd880eaee26bc3ddc4fe6604970b5e7487ee` (tree `0011fa2b9c62aeb4f311c0bc62c7c4f8a7936bd7`), whose parent is `1216138954b2fe629a8518b658d1560a8cd80079`. The merge-base of `12161389` and `355ad245` is `12161389`.
- `origin/step/a2-1a-r1-chatA` and `refs/pull/227/head` are still `355ad245d32ffbf71a2104b15ffa530755b2ed2f`. The remote `refs/heads/main` agrees with the clone.
- The merge, the branch commits and the docs commit all carry noreply author and committer emails.
- **PR #227** (GitHub API): title `feat(art): Phase 1c.2 Wave 2 Step A2-1a r1 (SDF primitives + shape raster + v2 bake entry)`, state `closed`, `merged: true`, merged at 03:45 London time (UTC+0), `merge_commit_sha` `8ef7667ff318c3013d249d272b7ece88bb0d25ad`, head `step/a2-1a-r1-chatA` `355ad245`, base `main` `12161389`, `2` commits, `10` changed files, `+433 -10`. Open pull requests: `0`.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees, re-checked at the end).
- Against `12161389`, the merge changes the 7 product/test files plus the 3 hand-back files (`10 files changed, 433 insertions(+), 10 deletions(-)`). `origin/main` adds only the build review on top of that (`11 files changed, 516 insertions(+), 10 deletions(-)` against `12161389`).
- `docs/maker/steps/step-a2-1a.md` on `origin/main`: sha256 `6679f7f4ee5bda5d678de8e84264bb7f5134dd0514aa77c996cdaf030f952d8c`, `529` lines, the locked v2 kit guide. `docs/qa/step-a2-1a-r1-kit-review-v2.md`: sha256 `f3855da96289c2a08ad89f1ae871c418946e3706882f210b325ff8cd165ce9fe`, `86` lines.
- **Product/test blobs (same at `8ef7667f`, `355ad245` and `0bb3ea27`): 7/7 match.**

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/sdf.ts` | A | `50be7ebf6c18cd1c65182a6de5410ebd24cda3e7` | 143 |
| `src/art/recipe-v2-ops.ts` | A | `0e000f4165979f45b85bdaf9272ccf4e552b6c70` | 117 |
| `src/art/recipe-bake.ts` | M | `d480f0292588d2d0b996a862459d42fe0d8ee69b` | 167 |
| `src/art/index.ts` | M | `4551410342b15512c3a1112754f00c1e568f8d2b` | 17 |
| `tests/art/a2-1a-sdf.test.ts` | A | `bce2057ef216c80e8b9ecd7287e521f0a38eb84a` | 58 |
| `tests/recipe-parity.test.ts` | M | `1cb9879d7aadb7dd4f3a32be6df2789f3db5f25c` | 45 |
| `tests/FLOOR` | M | `7fb595a3954a01dc28dfb1625809b227ddba2950` | 1 (`1669`) |

- `tests/FLOOR` reads `1669`.
- **Step size:** the product step is `350` changed lines (`+340 -10`) against `12161389` (`git diff --stat 12161389 16c1bd88`: `7 files changed, 340 insertions(+), 10 deletions(-)`), the count the branch review recorded, at the `<= 350` target and under the `400` cap. On `origin/main` `0bb3ea27`, `bash scripts/step-size.sh 12161389` prints `433 changed lines (+423 -10)` (`400-500: needs a written reason in Decisions`), because it also counts the `83`-line QA build review doc added after the merge (`350 + 83 = 433`); the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `12161389`:** `src/core/`, `src/sim/`, `src/rules/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` and `data/` all `0` diff. Under `docs/` only `docs/qa/step-a2-1a-r1-build-review.md` is added.
- **Build law spot check:** the added lines under `src/` have `0` uses of `requestAnimationFrame`, `setTimeout`, `setInterval` or `Math.random`.
- **Hand-back:** `handback/step-a2-1a/r1/` holds exactly `HANDBACK.md` (`78` lines), `changed-files.txt` (`7` lines) and `stat.txt` (`8` lines). `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `12161389..16c1bd88` (`7 files changed, 340 insertions(+), 10 deletions(-)`). `node tools/checks/box-paths.ts handback/step-a2-1a/r1 docs/qa/step-a2-1a-r1-build-review.md`: `box-paths PASS`; raw grep for box paths: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `0bb3ea27`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `bash scripts/check-law.sh`: `check:law OK (src)`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1669` tests, `1669` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1669, floor 1669)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`no dependency violations found (215 modules, 618 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main` (`HEAD 0bb3ea27 is the base itself (main): only uncommitted lines are checked`). Run separately against `1216138954b2fe629a8518b658d1560a8cd80079`: `check:diff findings: 0 (base 12161389)`, exit 0.
- `node --test tests/art/a2-1a-sdf.test.ts tests/recipe-parity.test.ts`: `5` tests, `5` pass, `0` fail.
- `node --test tests/art/*.test.ts`: `67` tests, `67` pass, `0` fail.
- `3x` b2s smoke, sequential, ports `4321`, `4322`, `4324`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference at 390 s 7, 390 s 1, 360 s 6 and 360 s 1 with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`, `27.89 MiB` at `360`); HUD ungraded `0` px differ outside the board. A first attempt on port `4323` was cut off by an interrupted check session before it finished (`35 ok`, `0` FAIL, no final line); it was not a smoke failure and was replaced by the complete run on `4324`.
- The working tree stayed clean after the gates, and `HEAD` stayed `0bb3ea27`.

## 3. Independent Probe on `origin/main`

- **Contained tapered capsule, `r > rb`:** `a [8, 8]`, `b [9, 8]`, `r 5`, `rb 1`: `sdfCapsule` and `sdfEval` give `-5` at the centre `(8, 8)` and `0` at the rim `(3, 8)`.
- **Contained tapered capsule, `rb > r`:** `a [8, 8]`, `b [9, 8]`, `r 1`, `rb 5`: `-5` at the centre `(9, 8)` and `0` at the rim `(14, 8)`.
- **Raster parity:** for both repros, on 16x16 and on 32x32, the contained capsule baked as a `shape` gives the same owner grid and the same RGBA hash as the larger disk baked as a `circle`, and the owner grid equals an independent pixel-centre circle mask (`80` painted pixels). `bakeRecipeInspect` gives the same RGBA as `bakeRecipe`. Mismatches: `0`.
- **Sweep:** `104` capsule combinations (`13` radius pairs times `8` offsets, including `a = b`), of which `77` meet the shipped contained guard `|ra - rb| >= |b - a|`. Owner grids and RGBA hashes match the larger `circle` on 16x16 and 32x32 in every contained case (raster diffs `0`). Sampled distances equal the larger disk within `3.6e-15` (floating-point rounding only), with `0` sign mismatches and `0` `NaN`. `a = b` with equal radii gives the circle (`-3` at the centre for `r 3`).
- **v1 `moss-crate`** (`data/recipes/moss-crate@1.json`): tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match the expected goldens, and `bakeRecipeInspect` gives the same RGBA. The v2-lifted `moss-crate` (`formatVersion: 2`) bakes to the same hashes at tiles 32 and 48.
- The scratch probe script was deleted with the temporary clone.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `0bb3ea27abfc7b965d386a4d597409d60409d6f8`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1a-r1-chatA` `355ad245d32ffbf71a2104b15ffa530755b2ed2f`, `refs/pull/227/head` `355ad245d32ffbf71a2104b15ffa530755b2ed2f`. All unchanged.

## 5. Carried Non-Blocking Notes

- The branch review's carried notes still apply and none blocks: guide line 16 still lists `eps = 1e-9` among the `SDF_LIMITS` fields, but the shipped `SDF_LIMITS` has no `eps` (doc drift only); the guide and the paste say "6 permanent pins" and do not list `package-lock.json` (all 7 pins were checked and are unchanged); later-slice features are interim by design (ops with `at` are skipped, `mirrorX` paints only its own pixels, `carve` does nothing, `finish` is ignored, and `shadow: "auto"` returns an empty list), so these interim pictures must not be treated as gauntlet goldens until A2-1b to A2-1e land; the v1 notes on `arc` exact full turns and disjoint `intersect` bounds stay non-blocking.
- The branch review counted `81` contained cases in the same `104`-combination sweep; this check counts `77` by the shipped guard `|ra - rb| >= |b - a|`. Both found `0` raster diffs, so the count difference is a bookkeeping difference only.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `12161389` and the branch tip `355ad245`, the doc push adds only the locked build review, the 7 product/test blobs are the reviewed blobs, the contained tapered capsule fix is on `origin/main` and matches the larger disk, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
