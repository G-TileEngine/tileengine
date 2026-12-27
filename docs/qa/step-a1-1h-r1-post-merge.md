# Phase 1c.1 Wave 1 Step A1-1h r1 Post-Merge Check (PR #224): Sel-out and AO Engine

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `e65b3a59c6139b78f19e77a42cbe72b8a7753692` (`docs(qa): add step A1-1h r1 build review`, tree `b7ec2794dcb5d19b85d6285aa43fe7fdf2bb5ab3`)
- **Merge commit on `origin/main` (`HEAD^`):** `517b6d6f9270653736dbe84bc49d6a7f1f5d8918` (`Merge PR #224: Step A1-1h r1: sel-out and AO engine`)
- **Parents:** `b3d1df61278ef470a855e8af09b5288c65f43c64` (A1-1h r1 kit commit, `FLOOR 1659`) + `054a0cc8c2a4a0edf6263d8775a028fe51fcd0e2` (reviewed branch tip)
- **Tree:** `ab09599decc268bcc1dcd243309a3d7847c30815`
- **CEO merge OK:** `OK to merge 054a0cc8` (2026-12-27, London time, UTC+0)

## 1. Git State

- `origin/main` is `e65b3a59c6139b78f19e77a42cbe72b8a7753692`, with parent `517b6d6f9270653736dbe84bc49d6a7f1f5d8918` and tree `b7ec2794dcb5d19b85d6285aa43fe7fdf2bb5ab3`. `git diff --name-status 517b6d6f e65b3a59` adds only `docs/qa/step-a1-1h-r1-build-review.md` (blob `d40ad9982e25ebd3f5107b49eea502a2b01f2fc3`, `76` lines, `76 insertions(+)`), sha256 `007a041c8fba8cf1d9ab07ed144c6a974cf6e2d1f91074c83861bece04355eb9`, byte-identical to the locked build review (mode `444`).
- The merge `517b6d6f9270653736dbe84bc49d6a7f1f5d8918` has parents `b3d1df61278ef470a855e8af09b5288c65f43c64` and `054a0cc8c2a4a0edf6263d8775a028fe51fcd0e2`, and tree `ab09599decc268bcc1dcd243309a3d7847c30815`. All match the report, and the tree equals the reviewed tip tree.
- The reviewed tip `054a0cc8` has parent (code head) `7945a55bfb56a7aa99f19c744e6c30640317a707` (tree `dead94a3cfec92d8be7250863e70865c0b250996`), whose parent is the base `b3d1df61`.
- `origin/step/a1-1h-r1-chatA` and `refs/pull/224/head` are still `054a0cc8c2a4a0edf6263d8775a028fe51fcd0e2`. The remote `refs/heads/main` agrees with the clone.
- `git diff 054a0cc8 517b6d6f` is empty (`0` lines), so the merge is exactly the reviewed branch tip. `git merge-tree --write-tree b3d1df61 054a0cc8` writes the same tree `ab09599decc268bcc1dcd243309a3d7847c30815`, exit 0.
- **PR #224** (GitHub API): title `Step A1-1h r1: sel-out and AO engine`, state `closed`, `merged: true`, merged at 18:35 London time (UTC+0), `merge_commit_sha` `517b6d6f9270653736dbe84bc49d6a7f1f5d8918`, head `step/a1-1h-r1-chatA` `054a0cc8`, base `main` `b3d1df61`, `7` changed files, `+338 -1`. Open pull requests: `0`.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees).
- Against `b3d1df61`, the merge changes the 4 product files plus the 3 hand-back files (`7 files changed, 338 insertions(+), 1 deletion(-)`). `origin/main` adds only the build review on top of that.
- `docs/maker/steps/step-a1-1h.md` on `origin/main`: sha256 `0ecd930b277bea19aa8a7a0c601b39745e7e2debc7041e408100f969c8b0e79b`, `369` lines. `docs/qa/step-a1-1h-r1-kit-review.md`: sha256 `869e8f4190be0472b6bc9931ed2e41095d8befde4d832da244c25b19aaa6dca8`. Both match the locked copies.
- **Files table, 4/4 blobs match the branch review (same at `517b6d6f`, `054a0cc8` and `e65b3a59`):**

| File | Action | Blob |
|---|---|---|
| `src/art/sel-out.ts` | A | `01586bc7cba9ed7217c63c162905e8b63fff7692` |
| `src/art/index.ts` | M | `ddbd636f46c5a6bf5cf4ec394ace17b3b38a0e65` |
| `tests/FLOOR` | M | `eeda1003324b0b4f81e476a28ae6e5afd6b5673a` |
| `tests/art/a1-1h-sel-out.test.ts` | A | `cbcd69c18f55101c4d9786d811868805a14e71ce` |

- `tests/FLOOR` reads `1664` (was `1659`). `src/art/index.ts` gains one export line only (`src/art/index.ts:15`).
- **Step size:** `step-size: 259 changed lines (+258 -1) against b3d1df61: 150-400: normal`, measured with the merge `517b6d6f` checked out, exit 0. On `origin/main` `e65b3a59` the same command prints `335 changed lines (+334 -1)`, because it counts the `76`-line QA build review doc added after the merge; the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `b3d1df61`:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/shade-modes.ts`, `src/art/ref-palette.ts`, `src/art/palette.json`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/` and `docs/maker/` all `0` diff. Under `docs/` only `docs/qa/step-a1-1h-r1-build-review.md` is added.
- **Build law spot check:** `src/art/sel-out.ts` has `0` uses of `requestAnimationFrame`, `setInterval` or `setTimeout`, and imports only from `./blocks.ts`, `./palette.ts`, `./recipe-inspect.ts` and `./recipe-validate.ts`.
- **Hand-back:** `handback/step-a1-1h/r1/` holds exactly `HANDBACK.md` (`71` lines), `changed-files.txt` and `stat.txt`. `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `b3d1df61..7945a55b` (`4 files changed, 258 insertions(+), 1 deletion(-)`). `node tools/checks/box-paths.ts` gives `box-paths PASS`, and `handback-paths.py` gives `handback paths: 0 hits`.

## 2. Automated Gates (freshly run on `origin/main` `e65b3a59`)

- `npm ci`: exit 0.
- `npm run green`: exit 0; `1664` tests, `1664` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1664, floor 1664)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`212` modules, `609` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main`. Run separately against `b3d1df61`: `check:diff findings: 0 (base b3d1df61)`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `node --test tests/art/*.test.ts`: `64/64` pass. `node --test tests/art/a1-1h-sel-out.test.ts`: `5/5` pass. The Done-means list of eight art test files (A1-1a through A1-1h): `44/44` pass. The repo has no vitest dependency; its test runner is `node --test`, as in the A1-1g r1 post-merge check.
- `node tools/checks/box-paths.ts docs/qa/step-a1-1h-r1-build-review.md`: `box-paths PASS`; raw grep for the six box-path prefixes: `0` hits.
- `3x` b2s smoke, sequential, ports `4241`, `4242`, `4243`: each `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing; HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `e65b3a59`.

## 3. Carried Non-Blocking Notes

- The branch review's carried notes still apply and none blocks: AO `steps: 0` still darkens (only radius `0` turns AO off); `colours[next] ?? NO_RGB` at `src/art/sel-out.ts:118` can write pure black for a non-integer stored step such as `1.5`, outside the integer grid contract; `SEL_OUT_DEFAULTS` is not frozen. The passes are not wired into any recipe; recipe-driven v2 `finish` wiring waits for `A2-1c`.

## 4. Verdict

**PASS (`POST-MERGE PASS`).** The merge matches the reviewed branch tip `054a0cc8` exactly, the doc push adds only the locked build review, all gates and smokes pass, and `gh-pages` is untouched.
