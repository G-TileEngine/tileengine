# QA review: F3c-b2s r7c builder handback, PR #158

QA & Build Guard, 2026-12-13 (London). Reviews PR #158 (G-TileEngine/tileengine), branch `step/step-f3c-b2s-r7-chatA`, base `step/step-f3c-b2-r6-chatA` (the #155 tip, `9d88aa4e`). The design trial was passed in `docs/qa/step-f3c-b2-r7c-kit-review.md` (sha256 `9f35a851…`, trial tree `77ff62f7`). Every number below was rerun by QA; the builder's and CoS's greens were not counted. QA pushed nothing, edited no product code and ran neither of EA's verify scripts.

## Verdict: PASS (merge-ready on the code; the CEO's phone rows still gate the merge)

| Item | Result |
|---|---|
| Tip `5ce08b15` (tree `dd6df81b`), code head `5c8e4d1f` (tree `3c5a9341`), base `9d88aa4e` | as claimed |
| History | 2 commits, linear (0 merge commits), author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>` on both |
| Files changed | 9 Files-list paths (code head) + `handback/step-f3c-b2s/r7/` (3 files: HANDBACK.md, changed-files.txt, stat.txt). GitHub shows 12 files, mergeable, state clean. No file added, none outside the list |
| Counted lines | numstat + and − over the 9 paths: 308 + 92 = **400** (cap 400); per-file numbers identical to the trial's |
| Product bytes vs trial tree `77ff62f7` | all 9 blobs identical to the trial tree and to guide r7's Files table (`4299284e`, `0dfddc8c`, `2072ec16`, `8f478001`, `7776e09b`, `35298c89`, `1816d591`, `58de0c51`, `2d6c95fd`) |
| Green (code head and tip, each) | 1358 pass, 0 fail; check:floor 1358/1358; check:diff 0; U4 gate 0 px off by more than 2 (worst 2); typecheck, lint, deps, check:state, check:law exit 0; `npm run green` exit 0 |
| tsc | tools: only the three known lines (effect-designer/page.ts(101,28); home.ts in tools/maker at (194,221) and (194,266)); root 0 errors |
| Plants | F3c-b2s r7c **46/46**; b1 without M5 34/34; F3c-a 38/38; T3 21/21; T2 18/18; T 18/18; on the base: plants-f3c-b2 43/43, plants-f3c-b1 35/35. Every counted blob matched again afterward |
| 25 smokes (plain repo, no hook) | **25/25 SMOKE PASS, 0 FAIL lines, first run**; every ok count equals the handback's @390 + @360 pair (s6c-checkpoint 18, s3-test 18, and so on) |
| Kit smoke (main's r7c kit copy, `SHA256SUMS` `bc7ab1cf`, installed beside the tip tree; plain, no hook) | **37 ok, SMOKE PASS**, exit 0; checks 5, 15, 16, 17 as in the trial |
| Handback box paths | 0 hits (QA's search of the handback folder, and the kit's `handback-paths.py`: "0 hits") |

### Why the byte comparison needs an explanation
`git diff` of the code head tree against trial tree `77ff62f7` shows 22 paths. All of them are outside the product paths: 15 added files under `handback/step-f3c-b2/r6/` (A's own handback, which is on the #155 branch but not on the trial's base, main) and 7 deleted `docs/qa/` files (QA's r6 docs, on main but not on the #155 branch). Nothing in `src/`, `tests/`, `tools/`, `data/`, `fixtures/` or `package*.json` differs.
QA then merged the #155 head and the #158 head, in that order, into a scratch copy of main (`b5110e3f`): both merges were conflict-free, and the merged tree's `src`, `tests`, `tools`, `data` and `fixtures` are byte-identical to the trial tree. This is the only way the code lands on main.

## Notes you asked about

### 1. The smoke memory hook: a harness carry, not a FAIL
- **Rerun.** The kit smoke on the stock repo, with no hook and nothing edited, passed with 37 ok at 390 and 360. Checks 5 (the full-frame GL compare, s 7 and s 1) printed 0 px off by more than 2, worst 1, at both widths. The 25 smokes also passed with no hook.
- **Where the memory goes.** Check 5 at s 1 compares a 1171 × 1993 art view (about 9.3 M bytes of colour plus a 2.3 M-px mask), and Playwright's default serialiser wraps each sample in its own object. QA's box has 16 GB and the run's sampled peak, summed over the node process and its Chrome processes, was about 5.3 GB (an upper bound: shared pages count once per process). The builder's host stopped it. So the smoke needs a host with several GB free; it is not a repo defect.
- **Why it is not a FAIL.** The kit smoke is not part of `npm run green` and the repo's own tests don't need the hook. The compare is unchanged and the repo needs no hook: the stock kit passes on a bigger host with identical numbers. QA does not read "passes only with an outside hook" as a repo-green failure here, because a plain run passed.
- **Carry for EA (kit, not this PR):** make check 5 compare inside the page and return counts (or pass the arrays as one typed or base64 buffer) so a small host can run it. Until then CoS should run the kit smoke on a host with at least 8 GB free.
- **Repro of the failure mode.** Run the kit smoke on a host or container limited to 4 GB or less and watch the node process reach the memory limit in check 5 after the s 7 line. QA could not reproduce that limit on this box.

### 2. The r6 kit folder on the branch: carry, no block
- **What the branch has.** At the tip, `handoff/steps/tests/step-f3c-b2s/` holds r6's kit (`SHA256SUMS` `cc097708`). PR #158 does not touch `handoff/` at all (its `handoff` diff against the base is empty). The r6 kit comes from the #155 branch, where the two branches share their ancestor `1cdc3226` ("kits, QA r6 kit review") with main.
- **What main has.** The r7c kit copy: `SHA256SUMS` `bc7ab1cf` (main `b5110e3f`).
- **What a merge does.** Both the branch and main started from `1cdc3226`; only main changed that folder since. A three-way merge keeps main's side. QA merged #155 and then #158 into a copy of main: no conflict, and after both merges the folder's `SHA256SUMS` is still `bc7ab1cf` (the r7c kit). Squash merging gives the same result, since it is the same three-way merge against the same ancestor.
- **Verdict:** carry. The stale kit would land only if someone resolved a conflict by taking the branch's side, or force-restored the folder. Exact guard: after the merge, `sha256sum handoff/steps/tests/step-f3c-b2s/SHA256SUMS` must print `bc7ab1cf3864…`, and `git diff main^ main -- handoff` must be empty. If it is not, restore the folder from the commit before the merge.

### 3. "s3-test printed twice": not reproduced
The handback's smoke list prints `s3-test: 9, 9` once (one line in HANDBACK.md; the PR body does not name it). It lists 25 distinct smokes, which equal the 25 `s*` folders under `handoff/steps/tests/` with no duplicate and nothing missing. QA's per-smoke ok counts equal the handback's pairs for all 25. No carry; if CoS has a text with s3-test twice, it is not the committed HANDBACK.md.

## Build law
- **One clock:** `src/runtime/host/raf-driver.ts` still has its one frame loop on the env's `requestAnimationFrame`; the diff adds none (the one added hit is the test rig's fake rAF queue). No `setInterval`, `setTimeout`, `Date.now`, `performance.now` or `Math.random` is added.
- **UNIT and TILE pipes:** nothing in `src/core`, `src/sim`, `src/project` or `src/rules`; no import of them added.
- **No read-back, no GL to 2D copy:** the diff adds no `getImageData`, `readPixels` or `texImage2D`; `preserveDrawingBuffer` stays false; the kit smoke's GL to 2D copies counter is 0.
- **Own entry and pack:** no file added; no new entry or dependency; `package.json` and the lock are untouched.
- **Scope and touch:** no scope creep beyond the Files list. `stage-links.test.ts` carries its one accepted assertion. The board has `touch-action: none` and the pane and clip `pointer-events: none` (kit smoke, check 16 and 17 at both widths).
- **Copied chess trees:** none.

## r7c carries, still recorded (QA doc on main)
`docs/qa/step-f3c-b2-r7c-kit-review.md` lists N1 to N4 (restore the R3 test's `dispose()`; the duplicate rule 13 in the b2t guide; label hold-load tables; no automated export look-on check). The branch's `sun-driver.test.ts` is byte-identical to the trial's, so N1 is still open as recorded. The carries live in the QA doc only; neither the HANDBACK nor the guide names them, which is fine, but CoS should keep that doc in the merge notes.

## Doc-vs-code drift
None found. The HANDBACK's head, tree, base, changed files, counts (400; 1358; 46/46; 37 ok) and smoke list agree with the code. Its check:diff base shows `1cdc3226` (the branch's own base) where the trial said `c6f45d7c`; that is expected.

## For the merge
- Order: #155, then #158 (it is stacked on #155). The merge order tested above gave a clean tree.
- The CEO's phone rows (WebView set, clean Chrome 120 Hz rerun, S21 Chrome, with the two `?hold=1` screenshots) are unchanged and still gate the merge.
