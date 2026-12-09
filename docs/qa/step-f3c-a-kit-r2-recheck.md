# QA recheck: step F3c-a (shadows) kit r2

Verdict: **OK TO SEND**. M1 is fixed. This closes the one rework round.

Kit r2: guide ba412c91, root sums fdb04d46 (every line OK), trial patch e040adfb, doc patch 4f285d60 (unchanged from r1). Base d71290de.

## What QA reran
- The trial applies with `git am` on d71290de. Tree is 30c47b09, as stated; 387 counted lines.
- M1: `createSceneLink` now keeps one slot per sprite id, keyed by the shape list's JSON. QA's r1 repro (1000 `scene()` calls with fresh, equal shape lists) now leaves 1 served stamp. A second probe (1000 changed shape lists) also leaves 1. A scene costs about 0.004 ms with one shadowed unit. Bound is SLOTS_PER_SPRITE = 1, named in the guide.
- `npm run green`: exit 0, 1321 pass and 0 fail.
- Plants: F3c-a 38/38 (W8 and W9 are new); F3b 32/32.
- Tools tsc: 3 base errors.
- G1 `check-diff.ts` against d71290de: 0 findings.
- Kit smoke: SMOKE PASS.
- The 25 smokes were not rerun. r2 changes only the stamp cache and its test, and all 25 passed in r1 apart from the known s8c flake.

## Notes (not blocking)
- The bound is per sprite id seen in the session: a slot is not dropped when its asset leaves the project. That is at most one small stamp per asset id the session has shown. QA accepted the drift. Not blocking, no edit required.
- `JSON.stringify(shapes)` runs per shown unit per scene. The cost is measured and small; F4b's cast layer should key by list identity first if it reuses this path.
- s8c record: the kit's smokes.txt line for s8c-baseline-walk is a solo rerun that replaced a first-run fail at 390. EA disclosed this. The hand-back and the step record should say "first run FAIL at 390 (known s8c flake), solo rerun PASS" rather than show only the rerun.
- Ruling 11 is now FLOOR = base pass + 7 (1333 with G1 alone). The merge gate on the T2 phone tables stands.
