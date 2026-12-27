# Phase 1c.1 Wave 1 Step A1-1c r1 Branch Review: Art Health Lint II

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a1-1c-r1-chatA`
- **Tip:** `223fa10d3dd58a4bca6b1ca064f987652814b317` (tree `de814e1c3ced838dc1ef382e6d22fe543583dbe8`)
- **Code head:** `006964b48a2d8074796c999da1334b9dab334a89` (tree `7f5438b8df1d3853b0319b2dc0f9e8db8361453e`)
- **Base:** `origin/main` `e740fece5d12b4310d26beecdef8b549e269c2e8` (`docs(maker,qa): add step A1-1c r1 kit and QA kit review`, `FLOOR 1632`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Kit review:** `docs/qa/step-a1-1c-r1-kit-review.md`, sha256 `3b35773f1528d4873e2ae724146ab906931b59834fdae1ce0a5bfbbea5cbe145`, `OK TO SEND`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of `origin/step/a1-1c-r1-chatA`: tip `223fa10d`, tip tree `de814e1c`, code head (`HEAD^`) `006964b4` and code tree (`HEAD^^{tree}`) `7f5438b8` all match the reported values. The code head's parent is `e740fece`. The branch is 2 commits on top of the base: `feat(art): step A1-1c art health lint II` and `docs(handback): step A1-1c r1`. Both commits have noreply author and committer emails.
- `origin/main` is `e740fece5d12b4310d26beecdef8b549e269c2e8`, and the merge-base of `origin/main` and the tip is the same commit. `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- `git merge-tree --write-tree origin/main HEAD` exits 0 with 0 conflicts and writes `de814e1c3ced838dc1ef382e6d22fe543583dbe8`, equal to the tip tree.
- `git diff --name-status HEAD^..HEAD` adds only the 3 hand-back files. `git diff --name-status origin/main..HEAD^` changes exactly the 4 Files-table files.
- `docs/maker/steps/step-a1-1c.md` on `origin/main`: sha256 `1efeb2ccfe891b06c8f2a9f36c0950744f66e9f87f2e00bc1ed6f1e6ecdf75ff`, `452` lines, byte-identical to the locked kit guide. `docs/qa/step-a1-1c-r1-kit-review.md` on `origin/main` is byte-identical to the locked kit review.
- **Files table, 4/4 blobs match the locked kit review byte-for-byte (same at the code head and the tip):**

| File | Action | Blob |
|---|---|---|
| `src/art/art-health-2.ts` | A | `8c5257da174483cb1551f14b29acbecd1e4f6986` |
| `src/art/index.ts` | M | `970a77105c6ec68ce3c9fd26e12c7774072ec04b` |
| `tests/FLOOR` | M | `9c545476ff82f621d306b49d47ab03d8c52c806b` |
| `tests/art/a1-1c-art-health-2.test.ts` | A | `10129f10ba9c8cb1119d8ad006286e043aedf081` |

- `tests/FLOOR` reads `1639`. `src/art/index.ts` gains one export line only.
- **Step size:** `step-size: 348 changed lines (+347 -1)` against `e740fece`, under the `350` target and the `400` hard cap.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths:** `src/art/art-health.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and `.dependency-cruiser.cjs` all `0` diff against `origin/main`. Against `origin/main` the tip differs only in the 4 product files and the 3 hand-back files.

## 2. Hand-back Audit

- `handback/step-a1-1c/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts` on the 3 hand-back files: `box-paths PASS`. Raw grep for box paths: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-a1-1c`: `handback paths: 0 hits`.
- `node tools/checks/qa-verify.ts pr --branch origin/step/a1-1c-r1-chatA --base e740fece5d12b4310d26beecdef8b549e269c2e8 --guide docs/maker/steps/step-a1-1c.md`: `qa-verify PASS`, exit 0, both with `--skip-green` and with its own green run.
- `changed-files.txt` is identical to `git diff --name-status e740fece HEAD^`, and `stat.txt` is identical to `git diff --stat e740fece HEAD^` (`4 files changed, 347 insertions(+), 1 deletion(-)`).
- **HANDBACK claims checked against the branch:**
  - Guide sha256 `1efeb2cc...` and `452` lines: match.
  - Base `e740fece`, its parent `5955478f` (docs-only child of the A1-1b merge), code head `006964b4`, code tree `7f5438b8`, branch name: match. The kit commit adds only the guide (`452`) and the kit review (`75`).
  - The four blobs: match. Shipped sha256s `3bccbe1d...` (`art-health-2.ts`) and `453a1ab6...` (A1-1c test): match. The A1-1c test file has `7` tests.
  - Pin values: `body.ts` blob `4977e22c...`, b2s `SHA256SUMS` sha256 `cb9e37b4...`, `core-types.ts` sha256 `897d51db...`, cruiser blob `6fa4688e...`, `art-health.ts` blob `6deebaab...`: match.
  - Step size `348 (+347 -1)` against the kit commit: match. Against `5955478f` it prints `875 (+874 -1)`, exit 1, because the kit commit adds the guide (`452`) and the kit review (`75`): `348 + 527 = 875`. The explanation is correct, and the product count is `348`.
  - Green `1639/1639`, `FLOOR 1639`, depcruise `207` modules and `586` dependencies, targeted `19/19` with A1-1c `7/7`, smoke `37 ok`, `SMOKE PASS`, tsc exit 0: reproduced independently (section 3).
  - Code line refs: imports at `art-health-2.ts:1`, the five codes at `:5`, the pixel cap at `:45`, the hot-core visited map and stack at `:74`, `lintArtHealthII` at `:140`, lint II `ok` at `:168`, `lintArtHealth` running I then II at `:173`, Part I before Part II at `:174`, unified `ok` at `:175`, re-export at `index.ts:10`: all correct.
  - gh-pages `d1ba6d57` not published by this step: matches the remote.
- CEO attributions: the only CEO mention says publishing waits for the CEO's typed OK. It claims no approval. No false attribution.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1639` tests, `1639` pass, `0` fail, `0` skipped, `check:floor OK (pass 1639, floor 1639)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`207` modules, `586` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base e740fece)`.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `node --test tests/art/*.test.ts`: `39/39` pass. `node --test tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: `19/19` pass. `node --test tests/art/a1-1c-art-health-2.test.ts`: `7/7` pass.
- `3x` b2s smoke, sequential, ports `8951`, `8952`, `8953`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- The working tree stayed clean after the gates.

## 4. Carried Non-Blocking Notes (from the kit review)

- `eyeBar` counts any separated dark run, so a wide bar plus a 1-px dark speck on the same row passes; this matches the guide's "separated dark runs". The `eyeBar` `value` is the maximum run count over head-band rows. Opt-in `eyeBar` on `moss-crate` reports its dark band, and the check is off by default. The kit's `eyeBar` pass test uses 2-px eyes, below the minimum run of 4, though probes confirmed correct behaviour with 4-px eyes. Unified `ok` ignores warnings, as the guide states. None blocks the merge.

## 5. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `223fa10d`.
