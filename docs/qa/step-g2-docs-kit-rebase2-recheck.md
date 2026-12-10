# QA recheck: step G2 docs kit r1-rebase2 (base 867c445b)

Verdict: **OK TO SEND**. QA's earlier OK on G2 (r1 patch 7a90e624, re-base 399da0d0) stands for this re-base.

Kit: root sums 70dfa7e3 (every line OK), guide 0c396437, paste 728146ae, PUSH-LIST d0a63af7, patch ea63ebdb.

## What QA reran
- Compared to the d71290de re-base patch (399da0d0), the only new change line is `tests/FLOOR` 1326 → 1329.
- The patch applies with `git am` on 867c445b. The tree is 108b4b12, as stated, with 172 counted lines.
- `npm run green` exits 0: 1329 pass, 0 fail. check:floor reads OK (1329/1329) and check:diff finds 0 (base 867c445b).
- Plants: G2 21/21, and the tree is clean afterwards.

## Carry: Rule 8 hits in p19 (not blocking)
The kit copy `handoff/steps/tests/step-g1-gates/tests/tools/play-stage-p19.test.ts` is byte-identical to the live `tests/tools/play-stage-p19.test.ts`. The 2 lines that break Rule 8 predate it, and G1 did not change them, so check:diff (changed lines only, `handoff/` not scanned) passes by design. They go on the carries list: whichever step next edits p19 must fix those lines, and check:diff will enforce that. QA accepted the drift. Not blocking, no edit required.
