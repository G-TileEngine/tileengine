# Phase 1c.1 Wave 1 Step A1-1f r1 Post-Merge Check (PR #222): Reference Palette and Underlay

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `eb4f965d547106fb9ec9c8bae555e87f4bbdb002` (`docs(qa): add step A1-1f r1 build review`, tree `4614aac9f6fdabe742e3c3f5cc39c25bb157739b`)
- **Merge commit on `origin/main` (`HEAD^`):** `504daa706ec4127a5b36a40a785ec8b6323ca60c` (`Merge PR #222: feat(art): Phase 1c.1 Wave 1 Step A1-1f r1 — Reference palette and underlay`)
- **Parents:** `201ca23d2ed0b5b9564ef11bd2b81b5536794821` (A1-1f r1 kit commit, `FLOOR 1651`) + `12a7913e2baaa4199b007b7c9d0cdd1d954e7835` (reviewed branch tip)
- **Tree:** `b9f9d09584207fbe12afb687e71a1dfc5258410e`
- **CEO merge OK:** `OK to merge 12a7913e` (2026-12-27, London time, UTC+0)

## 1. Git State

- `origin/main` is `eb4f965d547106fb9ec9c8bae555e87f4bbdb002`, with parent `504daa706ec4127a5b36a40a785ec8b6323ca60c` and tree `4614aac9f6fdabe742e3c3f5cc39c25bb157739b`. `git diff --name-status 504daa70 eb4f965d` adds only `docs/qa/step-a1-1f-r1-build-review.md` (blob `1140b9efe8cfce5fe69196728cf03d83e8f6e501`, `72` lines, `72 insertions(+)`), sha256 `ae055c818879f93ad567c80466c6183a3c343a189585577a30d5bd89a2fdfd32`, byte-identical to the locked build review (mode `444`).
- The merge `504daa706ec4127a5b36a40a785ec8b6323ca60c` has parents `201ca23d2ed0b5b9564ef11bd2b81b5536794821` and `12a7913e2baaa4199b007b7c9d0cdd1d954e7835`, and tree `b9f9d09584207fbe12afb687e71a1dfc5258410e`. All match the report, and the tree equals the reviewed tip tree and the branch review merge-tree.
- `origin/step/a1-1f-r1-chatA` and `refs/pull/222/head` are still `12a7913e2baaa4199b007b7c9d0cdd1d954e7835`. The remote `refs/heads/main` agrees with the clone.
- `git diff 12a7913e 504daa70` is empty (`0` lines), so the merge is exactly the reviewed branch tip. `git merge-tree --write-tree` of the two parents writes the same tree `b9f9d09584207fbe12afb687e71a1dfc5258410e`, exit 0.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees).
- Against `201ca23d`, the merge changes the 4 product files plus the 3 hand-back files (`7 files changed, 415 insertions(+), 1 deletion(-)`). `origin/main` adds only the build review on top of that.
- `docs/maker/steps/step-a1-1f.md` on `origin/main`: sha256 `b2078e54f8b16dec716c50feefdde3b70a177e9f15caf1e291a17008a7f5710c`, `452` lines. `docs/qa/step-a1-1f-r1-kit-review.md`: sha256 `dd435385c4b4d65512ad2d2465ff4edbe44cf5ced5005c4cab83e452aca3e201`.
- **Files table, 4/4 blobs match the branch review (same at `504daa70` and `eb4f965d`):**

| File | Action | Blob |
|---|---|---|
| `src/art/ref-palette.ts` | A | `fe4b850d35a5c72cd3312513476047473ce65b29` |
| `src/art/index.ts` | M | `b54125717913aed074d0d18eb5d580d39baa4ed0` |
| `tests/FLOOR` | M | `9d354c70e3d7fd4c4c2005ecd340df8e255e3c4f` |
| `tests/art/a1-1f-ref-palette.test.ts` | A | `674fc0e99a9fa266a80a8bc3bccba360abfc0152` |

- `tests/FLOOR` reads `1655`. `src/art/index.ts` gains one export line only (`src/art/index.ts:13`).
- **Step size:** `step-size: 336 changed lines (+335 -1) against 201ca23d: 150-400: normal`, measured on the merge `504daa70`, exit 0. On `origin/main` `eb4f965d` the same command prints `408 changed lines (+407 -1)`, because it counts the `72`-line QA build review doc added after the merge; the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `201ca23d`:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/shade-modes.ts`, `src/art/palette.json`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/` and `docs/maker/` all `0` diff. Under `docs/` only `docs/qa/step-a1-1f-r1-build-review.md` is added.
- **Hand-back:** `handback/step-a1-1f/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`. `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `201ca23d..12a7913e^`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, and `handback-paths.py` gives `handback paths: 0 hits`.

## 2. Automated Gates (freshly run on `origin/main` `eb4f965d`)

- `npm ci`: exit 0.
- `npm run green`: exit 0; `1655` tests, `1655` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1655, floor 1655)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`210` modules, `595` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main`. Run separately against `201ca23d`: `check:diff findings: 0 (base 201ca23d)`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `node --test tests/art/*.test.ts`: `55/55` pass. `node --test tests/art/a1-1f-ref-palette.test.ts`: `4/4` pass. The Done-means list of six art test files (A1-1f through A1-1a): `35/35` pass. The repo has no vitest dependency; its test runner is `node --test`, as in the A1-1e r1 post-merge check.
- `node tools/checks/box-paths.ts docs/qa/step-a1-1f-r1-build-review.md`: `box-paths PASS`; raw grep for the six box-path prefixes: `0` hits.
- `3x` b2s smoke, sequential, ports `4181`, `4182`, `4183`: each `37 ok`, `0` FAIL, `SMOKE PASS`.
- The working tree stayed clean after the gates, and `HEAD` stayed `eb4f965d`.

## 3. Verdict

**PASS (`POST-MERGE PASS`).** The merge matches the reviewed branch tip `12a7913e` exactly, the doc push adds only the locked build review, all gates and smokes pass, and `gh-pages` is untouched.
