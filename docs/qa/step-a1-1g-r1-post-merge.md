# Phase 1c.1 Wave 1 Step A1-1g r1 Post-Merge Check (PR #223): Debug Panels and Roll 4

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `5035f759449684bbbf8d82e8e7e48e91eec926a6` (`docs(qa): add step A1-1g r1 build review`, tree `2281d109f1d66d74c3f5bf67e6783f1134736bba`)
- **Merge commit on `origin/main` (`HEAD^`):** `2527207c859e2a58f1888d54daf39e97ea8a3e82` (`Merge PR #223: feat(art): Phase 1c.1 Wave 1 Step A1-1g r1 — Debug panels and Roll 4`)
- **Parents:** `6c4a83fdcaca53dae04cbf1078020b52f70ccc1e` (A1-1g r1 kit commit, `FLOOR 1655`) + `4e246253f2e81cfb0106cde20f797d134136c4b3` (reviewed branch tip)
- **Tree:** `ec467bbcedea5e674c82b3f99698f7347cdcad26`
- **CEO merge OK:** `OK to merge 4e246253` (2026-12-27, London time, UTC+0)

## 1. Git State

- `origin/main` is `5035f759449684bbbf8d82e8e7e48e91eec926a6`, with parent `2527207c859e2a58f1888d54daf39e97ea8a3e82` and tree `2281d109f1d66d74c3f5bf67e6783f1134736bba`. `git diff --name-status 2527207c 5035f759` adds only `docs/qa/step-a1-1g-r1-build-review.md` (blob `263c6a3f7e3046f9281179a04c172bdd412bab85`, `74` lines, `74 insertions(+)`), sha256 `64008fd0309941b934af7646fe83b9f81094d50daf999af05c029be2793ac4c8`, byte-identical to the locked build review (mode `444`).
- The merge `2527207c859e2a58f1888d54daf39e97ea8a3e82` has parents `6c4a83fdcaca53dae04cbf1078020b52f70ccc1e` and `4e246253f2e81cfb0106cde20f797d134136c4b3`, and tree `ec467bbcedea5e674c82b3f99698f7347cdcad26`. All match the report, and the tree equals the reviewed tip tree and the branch review merge-tree.
- The reviewed tip `4e246253` has parent (code head) `de2ba45aca2afbe0a0e08566395991ee84fa6b11` (tree `eca3b4870562da0e782ceefdef252fdba4c716c4`), whose parent is the base `6c4a83fd`.
- `origin/step/a1-1g-r1-chatA` and `refs/pull/223/head` are still `4e246253f2e81cfb0106cde20f797d134136c4b3`. The remote `refs/heads/main` agrees with the clone.
- `git diff 4e246253 2527207c` is empty (`0` lines), so the merge is exactly the reviewed branch tip. `git merge-tree --write-tree 6c4a83fd 4e246253` writes the same tree `ec467bbcedea5e674c82b3f99698f7347cdcad26`, exit 0.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees).
- Against `6c4a83fd`, the merge changes the 4 product files plus the 3 hand-back files (`7 files changed, 391 insertions(+), 1 deletion(-)`). `origin/main` adds only the build review on top of that.
- `docs/maker/steps/step-a1-1g.md` on `origin/main`: sha256 `cbf03b5044f012b26e2208f360459a1b44bcb3d1cdfc5f6f923be15430f1bd46`, `425` lines. `docs/qa/step-a1-1g-r1-kit-review.md`: sha256 `f5ecf69c217137b07c000f34e1357ace6bd0ab66c77f793a92c4c63aa6b1510b`.
- **Files table, 4/4 blobs match the branch review (same at `2527207c` and `5035f759`):**

| File | Action | Blob |
|---|---|---|
| `src/art/debug-panels.ts` | A | `63c0b9066fdefad59622b32044d516cd76e0b822` |
| `src/art/index.ts` | M | `ae305e611034d30fed87e52853b5e31ac969dd76` |
| `tests/FLOOR` | M | `df05bdc04b0e017b717e28adf589a1b233fa559c` |
| `tests/art/a1-1g-panels-variants.test.ts` | A | `d1bbe8cf7c64aaf95e1fd24bb4573178a84287da` |

- `tests/FLOOR` reads `1659` (was `1655`). `src/art/index.ts` gains one export line only (`src/art/index.ts:14`).
- **Step size:** `step-size: 312 changed lines (+311 -1) against 6c4a83fd: 150-400: normal`, measured with the merge `2527207c` checked out, exit 0. On `origin/main` `5035f759` the same command prints `386 changed lines (+385 -1)`, because it counts the `74`-line QA build review doc added after the merge; the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `6c4a83fd`:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/shade-modes.ts`, `src/art/ref-palette.ts`, `src/art/palette.json`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/` and `docs/maker/` all `0` diff. Under `docs/` only `docs/qa/step-a1-1g-r1-build-review.md` is added.
- **Hand-back:** `handback/step-a1-1g/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`. `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `6c4a83fd..4e246253^` (`4 files changed, 311 insertions(+), 1 deletion(-)`). `node tools/checks/box-paths.ts` gives `box-paths PASS`, and `handback-paths.py` gives `handback paths: 0 hits`.

## 2. Automated Gates (freshly run on `origin/main` `5035f759`)

- `npm ci`: exit 0.
- `npm run green`: exit 0; `1659` tests, `1659` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1659, floor 1659)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`211` modules, `604` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main`. Run separately against `6c4a83fd`: `check:diff findings: 0 (base 6c4a83fd)`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `node --test tests/art/*.test.ts`: `59/59` pass. `node --test tests/art/a1-1g-panels-variants.test.ts`: `4/4` pass. The Done-means list of seven art test files (A1-1a through A1-1g): `39/39` pass. The repo has no vitest dependency; its test runner is `node --test`, as in the A1-1f r1 post-merge check.
- `node tools/checks/box-paths.ts docs/qa/step-a1-1g-r1-build-review.md`: `box-paths PASS`; raw grep for the six box-path prefixes: `0` hits.
- `3x` b2s smoke, sequential, ports `4211`, `4212`, `4213`: each `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing; HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `5035f759`.

## 3. Verdict

**PASS (`POST-MERGE PASS`).** The merge matches the reviewed branch tip `4e246253` exactly, the doc push adds only the locked build review, all gates and smokes pass, and `gh-pages` is untouched.
