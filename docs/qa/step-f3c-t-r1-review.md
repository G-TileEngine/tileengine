# QA review: F3c-T handback r1 (PR #140)

Verdict: **OK TO MERGE.** Expected merge tree 38906bd9 onto main d3aa6de6. Postmerge floor 1311. No pin.

Branch step/step-f3c-t-r1-chatA: tip 5b04d3a5 (tree 38906bd9), code head 2f44e3c6 (tree 66143d8a), base d3aa6de6 (the kit push, current main).

## What QA checked itself
- Code: `git diff bd2272ab 2f44e3c6 -- src tools tests package.json` is empty, so the code is byte-identical to the r2 trial QA rechecked. Counted 392/400. The handback commit only adds `handback/step-f3c-t/r1/**`.
- Green on tip 5b04d3a5 (QA rerun): tests 1311, pass 1311, fail 0, exit 0.
- No box paths in the handback folder.
- Shots: the 4× crop is crisp whole pixels; the cast and contact shadows and the faint shafts read as intended; the sky decision (screen, by eye, both modes pass) is sound. No art-style drift.
- tsc, Rule 8, plants and the 25 smokes are as handed back and as CoS's read-only verify found. QA did not rerun them on this tree because the code tree matches the trial QA ran them on (tsc 3 base errors, Rule 8 0, plants 18/18, kit smoke PASS).

## Law 12
Decisions names every `??` in the four trial files and build.ts except one: page.ts L115 `Object.assign(g ?? {}, { imageSmoothingEnabled: false })` in `crop4`, the smoke-only crop helper. QA names it here: if a 2D context is missing, smoothing is set on a throwaway object and the next line's `g?.drawImage` draws nothing, so the crop comes back blank (the smoke would fail on it, not pass silently). Source: builder. QA accepted the drift: not blocking, no edit required.

## Notes for the phone run (not blocking, no edit required)
The desktop proxy is not a phone number, but two proxy figures sit near the plan § (i) thresholds and are the ones to read first on the phone:
- C chunk rebuild was 19.7 ms against ≤ 16 ms.
- C layer memory was 7.4 MiB against ≤ 8 MiB extra.
C still also had one 186.9 ms max frame (probably the first-draw spike). Read the phone's p99 and max, not only p95.
