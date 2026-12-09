# QA review: step G1 gates hand-back r1 (PR #142)

Verdict: **OK TO MERGE**.

PR #142: tip f7c7764e (tree 38dba641), code head fbf08fa5 (tree dada4bf4), parent 90a64514 (main).

## What QA reran
- The kit r2 patch, applied with `git am` on d71290de, gives tree 373be396. Every file it changes is byte-identical in fbf08fa5. Between 90a64514 and fbf08fa5, only the 15 listed paths change. The tip adds only `handback/step-g1-gates/r1/` (HANDBACK.md, changed-files.txt, stat.txt).
- `tests/FLOOR` reads 1326.
- `npm run green` at the tip exits 0: 1326 pass and 0 fail. check:floor OK (1326/1326); check:state, check:law and check:diff report 0 findings (base 90a64514).
- `npm run check:diff` on its own gives 0 findings. Plants-g1 catch 38/38, and the tree is clean afterwards. Tools tsc shows the 3 base errors.
- All 25 smokes pass, s8c included.
- The `release()` code matches the probed kit r2 byte for byte, so the r2 recheck probes still apply.
- The hand-back names no box paths.

## Notes (not blocking)
- HANDBACK L12 still uses the same tip-sha wording as the earlier hand-backs. QA accepted the drift. Not blocking, no edit required.
- The builder did not run the F3c-T and F3c-T2 kit smokes. Chief Of Staff ran them: T2 passes, and the old F3c-T smoke fails the same way on base because it expects the page from before T2. QA accepted the drift. Not blocking, no edit required.
- After merge, G2's floor is 1329 and F3c-a's is 1332 (Ruling 11).
