# QA review: step F3a pictures r1 hand-back

Verdict: OK TO MERGE. No must-fixes. Two notes, not blocking, no rework round.

PR #137, branch step/step-f3a-pictures-r1-chatA. Tip da3bf785 (tree 883c80f1). Code head 347fa67d (tree eb2d8f97). Base ca00501e (main). Expected merge tree: 883c80f1 (fast-forward).

## What QA checked
- Fast-forward onto ca00501e. Two commits. The last commit adds only HANDBACK.md, changed-files.txt and stat.txt.
- Code tree eb2d8f97 equals the kit trial tree c59b7bc3 plus the ten paths of the kit push ca00501e, and nothing else. So every one of the 20 Files-list blobs is the trial blob QA already ran at kit r1.
- QA's own green on the tip: 1293/1293, 0 fail, exit 0 (floor 1293).
- Tools tsc: exactly page.ts(101,28) TS18047 and home.ts(194,221) and (194,266) TS7053. Root tsc: 0.
- Plants, shots and smokes: the code is byte-equal to the trial, where QA ran F3a 24/24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13 (tree clean after each), shots pixel-equal with the fallback-24 plant DIFFERENT, and 25/25 smokes at 390 and 360. QA did not rerun them on the tip. The HANDBACK counts match.
- Green section has summary lines only (CEO "Okay" to the summary-only handback, 4 Dec, via CoS).
- Law: no new rAF or timer, the memo is a WeakMap, the catch names the picture. Scope clean (no src, data, art-bake, export, demo fixture, docs or package changes).

## Notes (not blocking, no edit required)
1. Law 12: the Decisions & deviations section does not name assetOf's frame-box defaults (frame width falls back to the cell for a tileset or the whole picture width for a sprite, frame height to the frame width or picture height, columns to floor(width / frame width)). The code matches the guide source, so the values were chosen by the guide, not the builder. QA accepted the drift; the next kit should list them in its Decisions note.
2. Hygiene: the Helpers section names a one-off command file by its box path under the temp folder. It is a pointer to a file that is not in the repo, not code. Future hand-backs should name such files without a box path.

## Next
Postmerge check against tree 883c80f1, floor 1293.
