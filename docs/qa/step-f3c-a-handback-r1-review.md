# Step F3c-a handback r1 review (QA)

Verdict: **OK TO MERGE PR #143, held by the CEO merge gate.** Merge only after the F3c-T2 phone tables pass Ruling 10. No rework round needed.

## What was checked

- Branch `step/step-f3c-a-r1-chatA`, tip `dec0ad391dc7b46e6af9bd8d3b098f5c6f92fdaf`, tree `0ed81f6a0298494dd78e953d58c07907b106d1f4` (matches expect-tree).
- Code head `c55d539f`, tree `ae8e2543`, parent `4298d59b`.
- Kit r2 trial patch applied on `4298d59b` gives a tree equal to the code head on every path except `tests/FLOOR` (trial 1326, code 1333). The shipped code is the r2 code QA rechecked (032718c2); M1 fix (bounded stamp slots) is present unchanged.
- Changed paths: 12 (the Files list plus `tests/FLOOR`). 377 additions, 12 deletions, counted 389 of 400. Under the gate.
- Hand-back commit adds only `handback/step-f3c-a/r1/` (HANDBACK.md, changed-files.txt, stat.txt, 3 shots).
- Merge tree onto `33776e2d` is `e1bc9f24` (matches CoS). Onto current main `65fa47ad` it is `a965e65c`, clean (G2 kit is docs and kit only).

## Gates rerun by QA

- `npm run green` exit 0: tests 1333, pass 1333, fail 0. check:floor OK (pass 1333, floor 1333). typecheck, lint, deps, check:state, check:law OK. check:diff findings 0 (base 4298d59b).
- Plants: f3c-a 38/38, f3b 32/32 (with the Ruling 10 edits).
- Kit smoke: 10 ok, SMOKE PASS at 390 and 360.
- 25 smokes: 25/25 PASS, s8c-baseline-walk 8 ok, no flake this run.

## Notes (not blocking, no edit required)

- HANDBACK L12 tip-sha wording, extra changed-files.txt and stat.txt, and shots differing from the EA previews only in the status and bottom bars: QA accepted the drift. Not blocking, no edit required.
- Kit smoke draw counts at 390 differ from the handback (QA 54 draws and 3024 pixels, handback 60 and 3360). Camera position varies by run; wrong 0 and bleed 0 in both. QA accepted the drift. Not blocking, no edit required.
- "every earlier set" of plants: four older plant scripts (art1a, art1c2, art2-cleric-neck, art2-pack) stop on an AssertionError, and they stop the same way on the base `4298d59b`. Not caused by this step. Carry for EA: those plant sets are stale against current main.
- Floor ordering: G2 sets FLOOR 1329 and F3c-a 1333, both off 1326. Whichever merges second must re-sum its floor (1326 + 3 + 7 = 1336) and rerun green before merge.

## Next

- Wait for the F3c-T2 phone tables. When they pass Ruling 10, CoS may merge; QA runs postmerge on the merge.
