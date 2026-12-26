# Phase 1c.1 Wave 1 Step A1-1a r1 Branch Review: Op-ID Attribution

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a1-1a-r1-chatA`
- **Tip:** `5873d6eb21dc06a299a90219281c26017324a1cb` (tree `2ac1a609f85c8129c1c824a0227618e278381764`)
- **Code head:** `ea19957bf7e09dd9c03f617e9e61e1ea66f38b68` (tree `d281ce5f2131ac151043b83de5a5a1b10735c6f9`)
- **Base:** `origin/main` `80429361735abdebe1b10459c3fbe3dff49c52f4` (A1-1a r1 kit commit). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Kit review:** `docs/qa/step-a1-1a-r1-kit-review.md`, sha256 `e743ab85240d6ecc4124c9176cdb5950a804e63309f50ebc269e0d5b782702e3`, `OK TO SEND`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of `origin/step/a1-1a-r1-chatA`: tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) all match the reported values. The code head's parent is `80429361`. The branch is 2 commits on top of the base: `feat(art): step A1-1a op-id attribution` and `docs(handback): step A1-1a r1`.
- `origin/main` is `80429361735abdebe1b10459c3fbe3dff49c52f4`, and the merge-base of `origin/main` and the tip is the same commit. `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- `git merge-tree --write-tree origin/main HEAD` exits 0 with 0 conflicts and writes `2ac1a609f85c8129c1c824a0227618e278381764`, equal to the tip tree.
- The tip adds only the 3 hand-back files on top of the code head. The code head changes exactly the 5 Files-table files against the base.
- `docs/maker/steps/step-a1-1a.md` on `origin/main`: sha256 `64e77289ed8511468b591a5393b48da3b50f5d18a9ca124282da432996035f71`, `362` lines. `docs/qa/step-a1-1a-r1-kit-review.md` on `origin/main` has the same sha256 as the locked kit review.
- **Files table, 5/5 blobs match the locked kit review byte-for-byte (same at the code head and the tip):**

| File | Action | Blob |
|---|---|---|
| `src/art/index.ts` | M | `357785d92508dff7f6366552280a1cd5094e7ff9` |
| `src/art/recipe-bake.ts` | M | `7145690c6a0dc7d1d4b7fb123ab5fcded08aa85a` |
| `src/art/recipe-inspect.ts` | A | `1ee4de6f2b977514effe1661732f088529e43911` |
| `tests/FLOOR` | M | `6086cfb0df18551ec37f5d0ca3d966a670916257` |
| `tests/art/a1-1a-op-attribution.test.ts` | A | `b48b55de969d28d30159e7b2a4e2bcb6f758cd99` |

- `tests/FLOOR` reads `1624`.
- **Step size:** `step-size: 231 changed lines (+227 -4)` against `80429361`, under the `350` target and the `400` hard cap.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched paths:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `docs/` and `package.json` all `0` diff against `origin/main`. Against `origin/main` the tip differs only in the 5 product files and the 3 hand-back files.
- The locked kit review is untouched: sha256 `e743ab85...`, mode `444`.

## 2. Hand-back Audit

- `handback/step-a1-1a/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-a1-1a/r1`: `box-paths PASS`. Raw grep for box paths: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-a1-1a`: `handback paths: 0 hits`.
- `node tools/checks/qa-verify.ts pr --branch origin/step/a1-1a-r1-chatA --base 80429361735abdebe1b10459c3fbe3dff49c52f4 --guide docs/maker/steps/step-a1-1a.md --skip-green`: `qa-verify PASS`, exit 0.
- `changed-files.txt` is identical to `git diff --name-status 80429361 HEAD^`, and `stat.txt` is identical to `git diff --stat 80429361 HEAD^` (`5 files changed, 227 insertions(+), 4 deletions(-)`).
- **HANDBACK claims checked against the branch:**
  - Guide sha256 `64e77289...` and `362` lines: match.
  - Base `80429361`, its parent `db2901b9`, code head `ea19957b`, code tree `d281ce5f`, branch name: match.
  - The five blobs and the shipped sha256s `06661ee5...` (A1-1a test) and `b05b81ba...` (`recipe-inspect.ts`): match.
  - Pin values: `body.ts` blob `4977e22c...`, b2s `SHA256SUMS` sha256 `cb9e37b4...`, `core-types.ts` sha256 `897d51db...`, cruiser blob `6fa4688e...`: match.
  - Step size `231 (+227 -4)` against the kit commit: match. Against `db2901b9` it prints `666 (+662 -4)`, exit 1, because the kit commit adds the guide (`362`) and the kit review (`73`): `231 + 435 = 666`. The explanation is correct, and the product count is `231`.
  - Green `1624/1624`, `FLOOR 1624`, depcruise `205` modules and `581` dependencies, targeted `24/24`, A1-1a `4/4`, smoke `37 ok`, `SMOKE PASS`, tsc exit 0: reproduced independently (section 3).
  - Code line refs: `AttributionSink` at `recipe-bake.ts:12`, `NO_SINK` default at `recipe-bake.ts:49`, `NO_OP` at `recipe-inspect.ts:5`, doc validation at `recipe-inspect.ts:62`, re-export at `index.ts:8`: all correct.
  - Law 12: product sources add no `??`; the test file has three `??`, each with `ALPHA_CLEAR` or `NO_OP`: correct.
  - gh-pages `d1ba6d57` not published by this step: matches the remote.
- CEO attributions: the only CEO mention (HANDBACK line 68) says publishing waits for the CEO's typed OK. It claims no approval. No false attribution.
- The hand-back repeats the kit review's non-blocking note: `bakeRecipeInspect` validates the doc before the tile is checked, so a doc that is both invalid and on a bad tile returns the doc failure. Still non-blocking.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1624` tests, `1624` pass, `0` fail, `0` skipped, `check:floor OK (pass 1624, floor 1624)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`205` modules, `581` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base 80429361)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- `node --test tests/art/*.test.ts`: `24/24` pass, including `A1-1a` `4/4`. `tests/tools/re1e-runtime-recipes.test.ts`: `6/6` pass.
- `3x` b2s smoke, sequential, ports `6391`, `6392`, `6393`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- The working tree stayed clean after the gates.

## 4. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `5873d6eb`.
