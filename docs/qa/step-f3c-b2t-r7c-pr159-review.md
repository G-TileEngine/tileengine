# QA review: F3c-b2t r7c builder handback, PR #159

QA & Build Guard, 2026-12-14 (London). Reviews PR #159 (G-TileEngine/tileengine), base `step/step-f3c-b2s-r7-chatA` (#158, tip `5ce08b15`, passed in `docs/qa/step-f3c-b2-r7c-pr158-review.md`, on main at `885f6885`). The design trial passed in `docs/qa/step-f3c-b2-r7c-kit-review.md` (trial tree `9223cd4b`). Every number below was rerun by QA. QA pushed nothing, edited no product code and ran neither of EA's verify scripts.

## Verdict: PASS (the code is merge-ready; publishing and the merge still need the CEO's steps below)

| Item | Result |
|---|---|
| Tip `e4f92472` (tree `4369b86d`), code head `d7155675` (tree `090c56e3`), base `5ce08b15` | as claimed |
| History | 2 commits, linear (0 merges); author and committer `G-TileEngine <…users.noreply.github.com>` on both |
| Files changed | the 6 Files-table paths in the code head (FLOOR, gate test, `build.ts`, `gate.ts`, `trial.ts`, `page.ts`), then `handback/step-f3c-b2t/r7/` (HANDBACK.md, changed-files.txt, stat.txt). Nothing else |
| Blobs | all 6 equal guide r7 `bab0b212` (`f9ec74ed`, `386d849c`, `97ed0079`, `f382b185`, `602d4ca7`, `0c8a51cd`) |
| Counted lines | numstat + and − over the 6 paths: 374 + 2 = **376**; FLOOR **1360** |
| Product bytes vs trial `9223cd4b` | `git diff 9223cd4b d7155675 -- src tests tools data fixtures package.json package-lock.json` is empty. The other differences are handback folders (added) and QA's r6 docs (only on main) |
| Green, tip and code head | 1360 pass, 0 fail; floor 1360/1360; check:diff 0; U4 gate 0 px off by more than 2; `npm run green` exit 0 on both |
| tsc | tools: only the three known lines, none in `tools/f3c-b-trial` or `tools/play-stage`; root 0 |
| Gate test | `node --test tests/tools/f3c-b-trial-gate.test.ts`: 2 pass, 0 fail (tip and head) |
| Handback | 0 path hits (the kit's `handback-paths.py` and QA's search); no log file in the folder |

### Local trial build from the tip
- Two builds from the tip are byte-identical across all 146 files.
- `trial.js` `93fec3f9`, `gate.js` `d8ee751b`, `table.js` `67ffb3fa`, `index.html` `f6146e1d`: as claimed. The code head's build has the same four hashes.
- Against the r7c trial's build (from trial tree `9223cd4b`), every file is identical except `build.json` and `trial.json`, which name the commit (`e4f92472` on the tip, `d7155675` on the code head, the trial's own commit on the trial). So the published files would be the trial's bytes; only the commit stamp differs.
- `index.html` has no board background (R4 stays fixed).

### Headless (built from the tip; Chrome, SwiftShader; proxy only)
QA ran 12 sets: the builder's nine, plus plain at dpr 2.8125, plain with a resize at 6 s, and the throttled RACE set.
- **Hard gates on all 12 sets:** GL check 0 px off by more than 2 (n/a with the look off); first drawn frame at the trial's seat (s 7, or s 6 at 360 and dpr 2.8125) PASS; GPU allocs before the seat 0 PASS; Test open 2 PASS with GL setup calls 0 (12 of 12); GL to 2D copies 0; context lost: no; page errors 0. Every row ≥ 600 frames.
- **Rows:** 47 of 48 PASS in the batch. The plain set's still row dropped 12/600 (2.0%, max frame 22 ms) while other QA builds were running. Rerun alone, the plain set is 4/4 PASS with 0/601 dropped. This is load noise, not the code.
- **Setup lines:** all PASS except the throttled 372 × 681 set's first graded frame (9.4 ms). That set is outside the builder's nine, and this is the known CPU × 4 proxy pattern; the phone is the gate.

### V2 plants (scratch worktree of the code head, throwaway commits, reset after each build)
- Hold removed, run with `?seatlate=3`: "first drawn frame at s 12, the trial's seat s 7 … **FAIL**".
- Pin removed, run with `RACE=1 ?cap=60`: "first drawn frame at s 12, the trial's seat s 7 … **FAIL**".
- Both caught (2 of 2), as the guide's acceptance line says.

### `?hold=1`
- `?hold=1` and `?hold=1&look=off` at 390 × 844, dpr 3: at +1.5 s and 10 s later there is no `pre` and no overlay, the seat is s 7 at camera 0, 0, and the look-on board shows the graded picture (about 1900 colours; pane visible). One touch tap on the board released the hold, and the table followed with 5 PASS lines and 0 errors.
- `?hold=1` is off by default, and the code is the trial's (see the product-byte row above).

### B's kit smoke check 17 on the b2t build (not run by the builder)
QA ran it with main's r7c B kit copy (`bc7ab1cf`): the full kit smoke gives **37 ok, SMOKE PASS**, and check 17 on the tip's trial build with `?hold=1` gives **0 off of 2 328 300 and 2 043 360 hole px** at 390 dpr 3 and 384 dpr 2.8125, SMOKE PASS.
**Judgement:** not running it does not matter for this PR. The b2t code is byte-identical to the trial, on which QA already ran check 17, and QA reran it here on the builder's build. B's acceptance list, not b2t's, owns it.

## Scratch merge onto current main (`885f6885`)
- #155 (`9d88aa4e`), then #158 (`5ce08b15`), then #159 (`e4f92472`): all three merge with exit 0 and no conflict.
- Product paths (`src`, `tests`, `tools`, `data`, `fixtures`, package files) in the result are byte-identical to trial `9223cd4b`.
- `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` is still `bc7ab1cf…` after each merge, and `git diff main result -- handoff` is empty. None of the three PRs changes `handoff/`; main has no b2t kit folder under `handoff/`.
- Guard after the real merges: that sum must print `bc7ab1cf3864…`, and `git diff <main before> <main after> -- handoff` must be empty.

## Build law
- **One clock:** `src/` is untouched by b2t. The trial wraps `window.requestAnimationFrame` to time the page's own frames; it schedules no loop of its own on a second clock. The hold waits on `setTimeout` polling and one `pointerdown`, with no rAF.
- **UNIT and TILE pipes:** no `src/core` or `src/sim` change.
- **Own entry and pack:** new files are the trial's own `tools/f3c-b-trial/` (build, trial, gate) and its gate test; no dependency; no new page beyond the trial page.
- **Scope:** `page.ts` changes only its existing dev-only `Object.assign` line, which gains `__load`. Nothing else outside the Files table.

## r7c carries
- **N2 (duplicate rule 13):** still open. Main's b2t guide still has "13. The zoom row, one-sided" and "13. `?hold=1`". Docs only; renumber at the next touch.
- **N3 (hold-load tables):** still open. The table header does not say it came from a hold load; checklist item 5 says a hold load's table is not recorded. CoS should discard any table from a `?hold=1` URL.
- N1 (restore the R3 test's `dispose()`) and N4 (no automated export look-on check) are unchanged carries.

## Doc-vs-code drift
None found. The HANDBACK's SHAs, blobs, counts, build hashes and plant lines agree with QA's reruns. Its note that the B trial tree was not in its clone is answered by QA's byte compare above (identical on the product paths).

## CEO steps next
1. Typed OK to publish, naming the exact b2t commit to build from: the tip `e4f92472` or the code head `d7155675`. Both build the same page bytes.
2. After publishing: a served check that the served files match the hashes above.
3. Phone rows on both phones, portrait: the Red Magic WebView set (stock Browser via Game Space) and the clean Chrome 120 Hz rerun, plus S21 Chrome, each with the two `?hold=1` screenshots.
4. Merge order: #155, then #158, then #159, only after the rows pass.
