# Phase 1c.1 Wave 1 Step A1-1c r1 Post-Merge Check (PR #219): Art Health Lint II

**Verdict: PASS**

- **Checked:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge commit on `origin/main`:** `a5d5ef61f90fa0487809f62c8e4b386050d00371` (`Merge PR #219: feat(art): step A1-1c r1 art health lint II`)
- **Parents:** `e740fece5d12b4310d26beecdef8b549e269c2e8` (A1-1c r1 kit commit) + `223fa10d3dd58a4bca6b1ca064f987652814b317` (reviewed branch tip)
- **Tree:** `de814e1c3ced838dc1ef382e6d22fe543583dbe8`
- **CEO merge OK:** `OK to merge 223fa10d` (2026-12-27 00:14 London time, UTC+0)

## 1. Git State

- `origin/main` is `a5d5ef61f90fa0487809f62c8e4b386050d00371`, with parents `e740fece5d12b4310d26beecdef8b549e269c2e8` and `223fa10d3dd58a4bca6b1ca064f987652814b317`, and tree `de814e1c3ced838dc1ef382e6d22fe543583dbe8`. All match the report, and the tree equals the reviewed tip tree and the branch review merge-tree.
- `origin/step/a1-1c-r1-chatA` is still `223fa10d3dd58a4bca6b1ca064f987652814b317`.
- `git diff 223fa10d a5d5ef61` is empty (`0` lines), so the merge is exactly the reviewed branch tip. `git merge-tree --write-tree` of the two parents writes the same tree, exit 0.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `e740fece`, the merge changes the 4 product files plus the 3 hand-back files.
- `docs/maker/steps/step-a1-1c.md` on `origin/main`: sha256 `1efeb2ccfe891b06c8f2a9f36c0950744f66e9f87f2e00bc1ed6f1e6ecdf75ff`.
- **Files table, 4/4 blobs match the locked kit review:**

| File | Blob |
|---|---|
| `src/art/art-health-2.ts` | `8c5257da174483cb1551f14b29acbecd1e4f6986` |
| `src/art/index.ts` | `970a77105c6ec68ce3c9fd26e12c7774072ec04b` |
| `tests/FLOOR` | `9c545476ff82f621d306b49d47ab03d8c52c806b` |
| `tests/art/a1-1c-art-health-2.test.ts` | `10129f10ba9c8cb1119d8ad006286e043aedf081` |

- `tests/FLOOR` reads `1639`.
- **Step size:** `step-size: 348 changed lines (+347 -1)` against `e740fece`.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `e740fece`:** `src/art/art-health.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and `.dependency-cruiser.cjs` all `0` diff.
- **Hand-back:** `handback/step-a1-1c/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, the raw grep finds `0` hits, and `handback-paths.py` gives `handback paths: 0 hits`.
- **Locked QA docs untouched:** the kit review `step-a1-1c-r1-kit-review.md` (sha256 `3b35773f1528d4873e2ae724146ab906931b59834fdae1ce0a5bfbbea5cbe145`) and the branch review `step-a1-1c-r1-branch-review.md` (sha256 `1fe54d0015a856db94931c9f78c070d957adbdfb3bd53d336dda49173a92eaa1`), both mode `444`.

## 2. Automated Gates (freshly run on the merge)

- `npm ci`: exit 0.
- `npm run green`: `1639` tests, `1639` pass, `0` fail, `0` skipped, `check:floor OK (pass 1639, floor 1639)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`207` modules, `586` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main`. Run separately against `e740fece`: `check:diff findings: 0 (base e740fece)`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `node --test tests/art/*.test.ts`: `39/39` pass. `node --test tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: `19/19` pass. `node --test tests/art/a1-1c-art-health-2.test.ts`: `7/7` pass.
- `3x` b2s smoke, sequential, ports `8961`, `8962`, `8963`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- The working tree stayed clean after the gates.

## 3. Verdict

**PASS.** The merge matches the reviewed branch tip `223fa10d` exactly, all gates and smokes pass, and `gh-pages` is untouched.
