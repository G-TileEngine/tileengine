# QA postmerge: step G1 gates (PR #142)

Verdict: **PASS** (one FAIL line from the check script was expected; one warning).

Merge 83461f6a: tree 38dba641 (the expected tree); parents 90a64514 and f7c7764e (the picked tip); noreply author and committer.

## What QA ran
- The postmerge script (`qa-postmerge.sh 83461f6a f7c7764e`) checked the merge against the tip.
  - The src, tests and tools diff is the same both ways (merge-base to tip, and parent 1 to merge).
  - Merge vs tip is clean.
  - Green exits 0 with 1326 pass and 0 fail; check:floor and check:diff are included. Smoke: 0 failed.
- **Pins FAIL, expected.** `package.json`, `.dependency-cruiser.cjs` and `scripts/check-law.sh` changed vs 90a64514. G1 changes all three on purpose, and on main each is byte-identical to kit r2's trial tree 373be396. Their new sha256 values on main are d132e4a0, 6c714e09 and 2f133fa9, which match Chief Of Staff's repinned values. QA accepted the drift. Not blocking, no edit required.
- **WARN, main moved one commit.** Main is now 867c445b, which changes only docs and the `handoff/steps/tests/step-f3c-a/` kit files: the F3c-a guide, the plan and T2 record edits, and three QA docs. No code changed.
- `tests/FLOOR` on main reads 1326.

## Notes
- A clone with a stale `origin/main` gets false check:diff findings, because the base comes from the merge-base with origin/main. Chief Of Staff saw 43 findings before fast-forwarding. Run `git fetch` before green.
- The next floors are G2 at 1329 and F3c-a at 1333 (base + 7).
