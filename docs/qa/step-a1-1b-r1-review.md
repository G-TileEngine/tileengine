# Phase 1c.1 Wave 1 Step A1-1b r1 Branch Review: Art Health Lint I

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a1-1b-r1-chatA`
- **Tip:** `017a8c2059d4ce1fa3af6fb76eb4c66f4cc8da1f` (tree `b19b141812374dca4888fdbd9b16ba172c8f4d63`)
- **Code head:** `d4b89d024eaad3849ba1ea7fbca6160c76cfbdac` (tree `dad77e9e5273d336b5757a7879ce46ca710eecff`)
- **Base:** `origin/main` `bc68de8e6ca20a5e7f7d9f86ee2fc1c45a9f28f4` (A1-1b r1 kit commit). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Kit review:** `docs/qa/step-a1-1b-r1-kit-review.md`, sha256 `3406b53f2238d55b411d30ecfc0a198ac40bbeb01cfee7279008f13ed9ea92d8`, `OK TO SEND`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of `origin/step/a1-1b-r1-chatA`: tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) all match the reported values. The code head's parent is `bc68de8e`. The branch is 2 commits on top of the base: `feat(art): step A1-1b art health lint I` and `docs(handback): step A1-1b r1`.
- `origin/main` is `bc68de8e6ca20a5e7f7d9f86ee2fc1c45a9f28f4`, and the merge-base of `origin/main` and the tip is the same commit. `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- `git merge-tree --write-tree origin/main HEAD` exits 0 with 0 conflicts and writes `b19b141812374dca4888fdbd9b16ba172c8f4d63`, equal to the tip tree.
- The tip adds only the 3 hand-back files on top of the code head. The code head changes exactly the 4 Files-table files against the base.
- `docs/maker/steps/step-a1-1b.md` on `origin/main`: sha256 `667fd6cd9dfbc34296e30b0ba9e1f9caccac6277174200292669bc60a9dfe0dc`, `450` lines, byte-identical to the locked kit guide. `docs/qa/step-a1-1b-r1-kit-review.md` on `origin/main` has the same sha256 as the locked kit review.
- **Files table, 4/4 blobs match the locked kit review byte-for-byte (same at the code head and the tip):**

| File | Action | Blob |
|---|---|---|
| `src/art/art-health.ts` | A | `6deebaab76e3f14ca62c2ec96cc5fab166065ce5` |
| `src/art/index.ts` | M | `d847fac21e4fed8405e62dcd34b72a0ee55cc04e` |
| `tests/FLOOR` | M | `a3845ee0f581a914742258097bd0a7371df1814e` |
| `tests/art/a1-1b-art-health-1.test.ts` | A | `b18797ceaf27f77bf38257129a983914bbea2bc6` |

- `tests/FLOOR` reads `1632`.
- **Step size:** `step-size: 347 changed lines (+346 -1)` against `bc68de8e`, under the `350` target and the `400` hard cap.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched paths:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `docs/`, `package.json`, `src/art/recipe-bake.ts` and `src/art/recipe-inspect.ts` all `0` diff against `origin/main`. Against `origin/main` the tip differs only in the 4 product files and the 3 hand-back files.
- The locked kit review is untouched: sha256 `3406b53f...`, mode `444`.

## 2. Hand-back Audit

- `handback/step-a1-1b/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-a1-1b/r1`: `box-paths PASS`. Raw grep for box paths: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-a1-1b`: `handback paths: 0 hits`.
- `node tools/checks/qa-verify.ts pr --branch origin/step/a1-1b-r1-chatA --base bc68de8e6ca20a5e7f7d9f86ee2fc1c45a9f28f4 --guide docs/maker/steps/step-a1-1b.md --skip-green`: `qa-verify PASS`, exit 0.
- `changed-files.txt` is identical to `git diff --name-status bc68de8e HEAD^`, and `stat.txt` is identical to `git diff --stat bc68de8e HEAD^` (`4 files changed, 346 insertions(+), 1 deletion(-)`).
- **HANDBACK claims checked against the branch:**
  - Guide sha256 `667fd6cd...` and `450` lines: match.
  - Base `bc68de8e`, its parent `fb7dea75` (docs-only child of the A1-1a merge), code head `d4b89d02`, code tree `dad77e9e`, branch name: match. The kit commit adds only the guide (`450`) and the kit review (`74`).
  - The four blobs: match. Shipped sha256s `e412ae5e...` (`art-health.ts`) and `7c96c726...` (A1-1b test): match. The A1-1b test file has `8` tests.
  - Pin values: `body.ts` blob `4977e22c...`, b2s `SHA256SUMS` sha256 `cb9e37b4...`, `core-types.ts` sha256 `897d51db...`, cruiser blob `6fa4688e...`: match.
  - Step size `347 (+346 -1)` against the kit commit: match. Against `fb7dea75` it prints `871 (+870 -1)`, exit 1, because the kit commit adds the guide (`450`) and the kit review (`74`): `347 + 524 = 871`. The explanation is correct, and the product count is `347`.
  - Green `1632/1632`, `FLOOR 1632`, depcruise `206` modules and `583` dependencies, targeted `12/12` with A1-1b `8/8`, smoke `37 ok`, `SMOKE PASS`, tsc exit 0: reproduced independently (section 3).
  - Code line refs: the only import at `art-health.ts:1`, the six codes at `art-health.ts:5`, `checkEdgeClip: false` at `:24`, `checkFootRow: false` at `:25`, `capPixels` at `:69`, `lintArtHealthI` at `:134`, the `ok` line at `:166`, re-export at `index.ts:9`: all correct.
  - Law 12: the five new `??` rights (`art-health.ts:135`-`:139`) are fields of `ART_HEALTH_DEFAULTS`, and the test file adds no `??`: correct.
  - gh-pages `d1ba6d57` not published by this step: matches the remote.
- CEO attributions: the only CEO mention (HANDBACK line 68) says publishing waits for the CEO's typed OK. It claims no approval. No false attribution.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1632` tests, `1632` pass, `0` fail, `0` skipped, `check:floor OK (pass 1632, floor 1632)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`206` modules, `583` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base bc68de8e)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- `node --test tests/art/*.test.ts tests/tools/re1e-runtime-recipes.test.ts`: `38/38` pass. `node --test tests/art/a1-1b-art-health-1.test.ts`: `8/8` pass.
- `3x` b2s smoke, sequential, ports `6421`, `6422`, `6423`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- The working tree stayed clean after the gates.

## 4. Carried Non-Blocking Notes (from the kit review)

- `footRow` defaults to `26` on every canvas size; callers on other sizes pass `opts.footRow`. `maxY 27` warns, as the guide's "differs" rule says. A synthetic blank attribution can pair `occludedOp` with `emptySprite`, which a real bake cannot produce. None blocks the merge.

## 5. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `017a8c20`.
