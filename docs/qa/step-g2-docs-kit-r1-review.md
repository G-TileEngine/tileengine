# Step G2 (doc drift) kit r1: QA kit review

Verdict: **OK TO SEND.** Base main 76738471. Kit guide c6a7c2b9, paste 3d39845f, PUSH-LIST 478f94e6, VERIFY 5f20e4b6, root sums be2f54eb (all OK), patch 7a90e624.

## What QA ran (own runs)
- `git am` on a clean worktree of main: tree 8cf85bde, as stated. Counted lines 170, inside 150–400.
- `npm run green`: exit 0, tests 1314/1314, 0 skipped or todo; check:state and check:law OK.
- Plants G2: 21/21 caught.

## QA's own doc
The kit edits `docs/qa/handback-checklist.md` in three places: line 4 (the workflow-answer source named in words, since it is not in this repo), the G7 row (adds `scripts/step-size.sh`, binary files count 0, and the per-file cap is listed in the step's Files section), and §5 item 2 (150–400 changed lines with the 400–500 and over-500 rules and per-file caps). All three match BUILD_GUIDE §7 and what QA applies. QA accepted the drift. Not blocking, no edit required.

## Order
G2 is independent of G1 and F3c-T2 and can merge in any order. QA ran G1's check:diff over G2's lines (base 76738471): 0 findings, so a G1-first order needs no G2 edits.
