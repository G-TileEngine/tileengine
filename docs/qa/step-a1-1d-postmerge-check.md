# Phase 1c.1 Wave 1 Step A1-1d r1 Post-Merge Check (PR #220): 1x Readability Gate

**Verdict: PASS**

- **Checked:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge commit on `origin/main`:** `e6cd9c431350c555146ca61866b841db6fd09de1` (`Merge PR #220: feat(art): step A1-1d r1 1x readability gate`)
- **Parents:** `20261f86fbf51dd78befbf5af2984f5e7e143e58` (A1-1d r1 kit commit) + `bfcdc6df4e42a7f87b3084ec7be34dfd89db3362` (reviewed branch tip)
- **Tree:** `40708de712ea5aa550c5a7208cb1bb4dba95627c`
- **CEO merge OK:** `OK to merge bfcdc6df` (2026-12-27 02:57 London time, UTC+0)

## 1. Git State

- `origin/main` is `e6cd9c431350c555146ca61866b841db6fd09de1`, with parents `20261f86fbf51dd78befbf5af2984f5e7e143e58` and `bfcdc6df4e42a7f87b3084ec7be34dfd89db3362`, and tree `40708de712ea5aa550c5a7208cb1bb4dba95627c`. All match the report, and the tree equals the reviewed tip tree and the branch review merge-tree.
- `origin/step/a1-1d-r1-chatA` and `refs/pull/220/head` are still `bfcdc6df4e42a7f87b3084ec7be34dfd89db3362`.
- `git diff bfcdc6df e6cd9c43` is empty (`0` lines), so the merge is exactly the reviewed branch tip. `git merge-tree --write-tree` of the two parents writes the same tree, exit 0.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `20261f86`, the merge changes the 4 product files plus the 3 hand-back files (`7 files changed, 426 insertions(+), 1 deletion(-)`).
- `docs/maker/steps/step-a1-1d.md` on `origin/main`: sha256 `a6c98c1a9d87e7433aaa2dd470a8c6447653a225971fdcc81b2aa0616b99d7b6`.
- **Files table, 4/4 blobs match the locked kit and the branch review:**

| File | Blob |
|---|---|
| `src/art/index.ts` | `827e864b2ac416b9f2bf69d76bdf4e0b80a13917` |
| `src/art/readability.ts` | `7418b1efe6275216c3c1bad415e6226ffe38dea8` |
| `tests/FLOOR` | `5b2b56c67c1b4a364fa5ec028f0f98fb3865ddd7` |
| `tests/art/a1-1d-readability.test.ts` | `5c558ac148d9a14770570024f7ffb24b39298e3a` |

- `tests/FLOOR` reads `1645`.
- **Step size:** `step-size: 347 changed lines (+346 -1)` against `20261f86`.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `20261f86`:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and `.dependency-cruiser.cjs` all `0` diff.
- **Hand-back:** `handback/step-a1-1d/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, the raw grep finds `0` hits, and `handback-paths.py` gives `handback paths: 0 hits`.
- **Locked QA doc untouched:** the branch review `step-a1-1d-r1-branch-review.md`, sha256 `4dcc3fc6ba7a2c71c0458a95c2f1abb2089afd4dedd43edeff05b9c409fd3854`, mode `444`.

## 2. Automated Gates (freshly run on the merge)

- `npm ci`: exit 0.
- `npm run green`: `1645` tests, `1645` pass, `0` fail, `0` skipped, `check:floor OK (pass 1645, floor 1645)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`208` modules, `590` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main`. Run separately against `20261f86`: `check:diff findings: 0 (base 20261f86)`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `node --test tests/art/*.test.ts`: `45/45` pass. `node --test tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: `25/25` pass. `node --test tests/art/a1-1d-readability.test.ts`: `6/6` pass.
- `3x` b2s smoke, sequential, ports `8991`, `8992`, `8993`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- The working tree stayed clean after the gates.

## 3. Verdict

**PASS.** The merge matches the reviewed branch tip `bfcdc6df` exactly, all gates and smokes pass, and `gh-pages` is untouched.
