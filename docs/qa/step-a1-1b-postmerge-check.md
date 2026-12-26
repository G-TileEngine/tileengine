# Phase 1c.1 Wave 1 Step A1-1b r1 Post-Merge Check (PR #218): Art Health Lint I

**Verdict: PASS**

- **Checked:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge commit on `origin/main`:** `58455f2d44ab2815d2996e0f4c23689ce85f9106` (`Merge PR #218: Step A1-1b r1: Art Health Lint I (src/art/)`)
- **Parents:** `bc68de8e6ca20a5e7f7d9f86ee2fc1c45a9f28f4` (A1-1b r1 kit commit) + `017a8c2059d4ce1fa3af6fb76eb4c66f4cc8da1f` (reviewed branch tip)
- **Tree:** `b19b141812374dca4888fdbd9b16ba172c8f4d63`
- **CEO merge OK:** `OK to merge 017a8c20`

## 1. Git State

- `origin/main` is `58455f2d44ab2815d2996e0f4c23689ce85f9106`, with parents `bc68de8e6ca20a5e7f7d9f86ee2fc1c45a9f28f4` and `017a8c2059d4ce1fa3af6fb76eb4c66f4cc8da1f`, and tree `b19b141812374dca4888fdbd9b16ba172c8f4d63`. All match the report, and the tree equals the reviewed tip tree.
- `origin/step/a1-1b-r1-chatA` is still `017a8c2059d4ce1fa3af6fb76eb4c66f4cc8da1f`.
- `git diff 017a8c20 58455f2d` is empty (`0` lines), so the merge is exactly the reviewed branch tip. `git merge-tree --write-tree` of the two parents writes the same tree, exit 0.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `bc68de8e`, the merge changes the 4 product files plus the 3 hand-back files.
- `docs/maker/steps/step-a1-1b.md` on `origin/main`: sha256 `667fd6cd9dfbc34296e30b0ba9e1f9caccac6277174200292669bc60a9dfe0dc`.
- **Files table, 4/4 blobs match the locked kit review:**

| File | Blob |
|---|---|
| `src/art/art-health.ts` | `6deebaab76e3f14ca62c2ec96cc5fab166065ce5` |
| `src/art/index.ts` | `d847fac21e4fed8405e62dcd34b72a0ee55cc04e` |
| `tests/FLOOR` | `a3845ee0f581a914742258097bd0a7371df1814e` |
| `tests/art/a1-1b-art-health-1.test.ts` | `b18797ceaf27f77bf38257129a983914bbea2bc6` |

- `tests/FLOOR` reads `1632`.
- **Step size:** `step-size: 347 changed lines (+346 -1)` against `bc68de8e`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched paths vs `bc68de8e`:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `docs/`, `package.json`, `src/art/recipe-bake.ts` and `src/art/recipe-inspect.ts` all `0` diff.
- **Hand-back:** `handback/step-a1-1b/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, the raw grep finds `0` hits, and `handback-paths.py` gives `handback paths: 0 hits`.
- **Locked QA docs untouched:** the kit review `step-a1-1b-r1-kit-review.md` (sha256 `3406b53f2238d55b411d30ecfc0a198ac40bbeb01cfee7279008f13ed9ea92d8`) and the branch review `step-a1-1b-r1-review.md` (sha256 `4db7951f3d1675aa52efeca8250d4587dbfbba1aae5f7c03729b42967eefa3c2`), both mode `444`.

## 2. Automated Gates (freshly run on the merge)

- `npm ci`: exit 0.
- `npm run green`: `1632` tests, `1632` pass, `0` fail, `0` skipped, `check:floor OK (pass 1632, floor 1632)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`206` modules, `583` dependencies, no violations), `check:state OK`, `check:law OK`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main`. Run separately against `bc68de8e`: `check:diff findings: 0 (base bc68de8e)`, exit 0.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- `node --test tests/art/*.test.ts tests/tools/re1e-runtime-recipes.test.ts`: `38/38` pass. `node --test tests/art/a1-1b-art-health-1.test.ts`: `8/8` pass.
- `3x` b2s smoke, sequential, ports `6431`, `6432`, `6433`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- The working tree stayed clean after the gates.

## 3. Verdict

**PASS.** The merge matches the reviewed branch tip `017a8c20` exactly, all gates and smokes pass, and `gh-pages` is untouched.
