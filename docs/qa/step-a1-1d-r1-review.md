# Phase 1c.1 Wave 1 Step A1-1d r1 Branch Review: 1x Readability Gate

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `bfcdc6df`)

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a1-1d-r1-chatA`
- **Tip:** `bfcdc6df4e42a7f87b3084ec7be34dfd89db3362` (tree `40708de712ea5aa550c5a7208cb1bb4dba95627c`)
- **Code head:** `faf033db20ed39e2026785408779d42fb93a9180` (tree `4548b4f5ec5885bb0bc3d5568aa57750b6b790b6`)
- **Base:** `origin/main` `20261f86fbf51dd78befbf5af2984f5e7e143e58` (`docs(maker,qa): add step A1-1d r1 kit and QA kit review`, `FLOOR 1639`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Kit review:** `docs/qa/step-a1-1d-r1-kit-review.md`, sha256 `5aff1b47b1756ac1714022721d8434dbb6e6fa247efa0706ed3fba773c7ec539`, `OK TO SEND`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of `origin/step/a1-1d-r1-chatA`: tip `bfcdc6df`, tip tree `40708de7`, code head (`HEAD^`) `faf033db` and code tree (`HEAD^^{tree}`) `4548b4f5` all match the reported values. The code head's parent is `20261f86`. The branch is 2 commits on top of the base: `feat(art): step A1-1d 1x readability gate` and `docs(handback): step A1-1d r1`. Both commits have noreply author and committer emails.
- `origin/main` is `20261f86fbf51dd78befbf5af2984f5e7e143e58`, and the merge-base of `origin/main` and the tip is the same commit. `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- `git merge-tree --write-tree origin/main HEAD` exits 0 with 0 conflicts and writes `40708de712ea5aa550c5a7208cb1bb4dba95627c`, equal to the tip tree.
- `git diff --name-status HEAD^..HEAD` adds only the 3 hand-back files. `git diff --name-status origin/main..HEAD^` changes exactly the 4 Files-table files.
- `docs/maker/steps/step-a1-1d.md` on `origin/main`: sha256 `a6c98c1a9d87e7433aaa2dd470a8c6447653a225971fdcc81b2aa0616b99d7b6`, `456` lines, byte-identical to the locked kit guide. `docs/qa/step-a1-1d-r1-kit-review.md` on `origin/main` is byte-identical to the locked kit review.
- **Files table, 4/4 blobs match the locked kit blobs byte-for-byte (same at the code head and the tip):**

| File | Action | Blob |
|---|---|---|
| `src/art/index.ts` | M | `827e864b2ac416b9f2bf69d76bdf4e0b80a13917` |
| `src/art/readability.ts` | A | `7418b1efe6275216c3c1bad415e6226ffe38dea8` |
| `tests/FLOOR` | M | `5b2b56c67c1b4a364fa5ec028f0f98fb3865ddd7` |
| `tests/art/a1-1d-readability.test.ts` | A | `5c558ac148d9a14770570024f7ffb24b39298e3a` |

- `tests/FLOOR` reads `1645`. `src/art/index.ts` gains one export line only. All four files end with a newline.
- **Step size:** `step-size: 347 changed lines (+346 -1)` against `20261f86`, under the `350` target and the `400` hard cap.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and `.dependency-cruiser.cjs` all `0` diff against `origin/main`. Against `origin/main` the tip differs only in the 4 product files and the 3 hand-back files.

## 2. Hand-back Audit

- `handback/step-a1-1d/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts` on the 3 hand-back files: `box-paths PASS`. Raw grep for box paths: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-a1-1d`: `handback paths: 0 hits`.
- `node tools/checks/qa-verify.ts pr --branch origin/step/a1-1d-r1-chatA --base 20261f86fbf51dd78befbf5af2984f5e7e143e58 --guide docs/maker/steps/step-a1-1d.md --skip-green`: `qa-verify PASS`, exit 0.
- `changed-files.txt` is identical to `git diff --name-status 20261f86 HEAD^`, and `stat.txt` is identical to `git diff --stat 20261f86 HEAD^` (`4 files changed, 346 insertions(+), 1 deletion(-)`).
- **HANDBACK claims checked against the branch:**
  - Guide sha256 `a6c98c1a...` and `456` lines: match.
  - Base `20261f86`, its parent `9d0e3c39` (a docs-only child of the A1-1c merge), code head `faf033db`, code tree `4548b4f5`, branch name: match. The kit commit adds only the guide (`456`) and the kit review (`82`).
  - The four blobs: match. Shipped sha256s `5e2de0e8...` (`readability.ts`) and `5778819e...` (A1-1d test): match. The A1-1d test file has `6` tests. `FLOOR 1639` to `1645`: match.
  - Pin values: `body.ts` blob `4977e22c...`, b2s `SHA256SUMS` sha256 `cb9e37b4...`, `core-types.ts` sha256 `897d51db...`, cruiser blob `6fa4688e...`, `art-health.ts` blob `6deebaab...`, `art-health-2.ts` blob `8c5257da...`: match.
  - Step size `347 (+346 -1)` against the kit commit: match, exit 0. Against `9d0e3c39` it prints `885 (+884 -1)`, exit 1, because the kit commit adds the guide (`456`) and the kit review (`82`): `347 + 538 = 885`. The explanation is correct, and the product count is `347`.
  - Green `1645/1645`, `FLOOR 1645`, depcruise `208` modules and `590` dependencies, targeted `25/25` with A1-1d `6/6`, smoke `37 ok`, `SMOKE PASS`, tsc exit 0: reproduced independently (section 3). The quoted smoke lines (GL equals the JS reference, worst `1`; zoom walk reallocates nothing; HUD ungraded `0` px outside the board) match this review's smoke output.
  - Code line refs: imports at `readability.ts:1`, the eight reasons at `:4`, `opAt` at `:47`, the iterative stack at `:50`, `gateReadability1x` at `:197`, `pass` and the `256` mark slice at `:207`, re-export at `index.ts:11`: all correct. The four `??` rights in `readability.ts` are named consts, and the test file's three `??` use `ZERO`.
  - gh-pages `d1ba6d57` not published by this step: matches the remote.
- CEO attributions: the only CEO mention says publishing waits for the CEO's typed OK. It claims no approval. No false attribution.
- The hand-back records its own Node `v22.24.0` and npm `11.21.1`. This review ran Node `v24.24.0` and npm `11.21.2` and reproduced the same counts.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: `1645` tests, `1645` pass, `0` fail, `0` skipped, `check:floor OK (pass 1645, floor 1645)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`208` modules, `590` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base 20261f86)`.
- `node --test tests/art/*.test.ts`: `45/45` pass. `node --test tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: `25/25` pass. `node --test tests/art/a1-1d-readability.test.ts`: `6/6` pass.
- `3x` b2s smoke, sequential, ports `8981`, `8982`, `8983`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.
- The working tree stayed clean after the gates.

## 4. Carried Non-Blocking Notes (from the kit review)

- `eyesMerged` also requires a horizontal span of at least `4` px, narrower than the gauntlet line, as the guide decides. `roleMissing` is a note, not a reason. Roles without a usable attribution leave both parts unchecked. A malformed `opIndex` outside `ops` can throw from the existing `opAt`, as the hand-back helper also noted. `eyeTooSmall` with no eyes has no marks. `speckle` is report-level. The fallback can read side leather, iron or steel on a prop as a weapon; `moss-crate` stays unchecked. None blocks the merge.

## 5. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `bfcdc6df`.
