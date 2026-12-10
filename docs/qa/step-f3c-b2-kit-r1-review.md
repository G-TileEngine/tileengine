# step-f3c-b2 kit r1: QA review (OK TO SEND?)

QA & Build Guard, 2026-12-10 (London). EA's F3c-b2 kit r1 (root SHA256SUMS 9221f6b3, 106 files; guide `step-f3c-b2.md` 56a7a53d; paste 0c7bc432; kit sums 5e1b146a; patch `f3c-b2-trial.patch` 536dbc63; F3c-b1's patch under `b1/` fbb99bab) on main `9f9e70b4` plus F3c-b1's patch. This is QA's one review of the kit; the must-fixes below go to one rework round.

## Verdict: NOT OK TO SEND (2 must-fixes)

## What QA reran (QA's own runs)

| Check | Result |
|---|---|
| Kit sums | root and kit-folder sums verify; dirs 755, files 444 |
| Main | `9f9e70b4` holds QA's reviews 9a2f8f18 and dcfa14e8 (CoS push confirmed) |
| `git am` | F3c-b1's patch, then F3c-b2's, apply on `9f9e70b4`; all 7 counted blobs equal the guide's Files table; the shipped test is verbatim |
| Size | 370 counted lines (360 + 10), under 400 |
| `npm run green` | 1352 pass, 0 fail, FLOOR 1352 (1346 + 6); `U4 gate: 0 px off by more than 2, worst 2` |
| plants-f3c-b2.py | 11/11 caught |
| plants-f3c-b1.py | 35/35 caught on this tree |
| Kit smoke | SMOKE PASS at 390 and 360: check 4 shows 0 px differ outside the board with the look on and off (631800 and 583200 px); PROXY look p95 3.3 and 3.0 ms; FITBUILD worst 96.4 and 79.2 ms |
| Trial page | `tools/f3c-b-trial/build.ts` builds on a clean tree and refuses a dirty one |

Not rerun by QA this round (EA's results, not counted as QA's): the 25 smokes, the s8c v2 solo rates, and the render plant lanes other than F3c-b1. QA reruns them on r2.

Build law: no clock or rAF in `src/**` for this step (timing is on the trial page); UNIT and TILE untouched; nothing stored; `sun` is off by default and on only in `tools/play-stage/page.ts`; caches are bounded by count (`FIT_TABLES_MAX`, `imagesMax`). QA's r1 must-fixes 2 to 4 and the F3c-b1 `Set` note landed as the guide's table says.

## Must-fixes

1. **The look's memory gate fails at a zoom Test can reach, and the phone trial cannot show it.** Test's pinch floor is `floorS(kx, cell)` = ceil(44 × kx / cell) (`tools/play-stage/camera-touch.ts` lines 9 and 15, kx = backing px per CSS px). For a 48 px cell on the trial page's 1170 × 1992 board (kx 3) that is s 3, an art view of 390 × 664: one fit's tables are about 8.15 MiB, over the 8 MiB gate on their own, before the view's 9 B per px and before `FIT_TABLES_MAX` keeps two more fits. That matches EA's open point 1 (8.6 MB at s 1). Ruling 5's "about 7.0 MB" holds only at the trial's play zoom. The open point says the phone row's MB column will show it, but it cannot: QA's probe of the built trial page shows its bundled project uses the 16 px fallback cell (Test seats at s 12 at 390 and s 11 at 360), the page then sets its own s from `VIEW_ART`, and the zoom row only steps in from there (`ZOOMS` 0, 1, 2). A pinch also walks every integer s between two levels, so one gesture can build more fits than the cache holds, which the three-level zoom row never shows.
   Done means: the look stays within 8 MiB at every zoom Test allows, with a test (one way is a byte bound on the held fits that always keeps the current one; the design is EA's); Ruling 5 states that bound in bytes; and the trial's zoom row includes Test's pinch floor for a 48 px cell and walks more than `FIT_TABLES_MAX` levels, so the largest view, evictions and their rebuilds all appear in the phone rows. If one fit alone cannot fit in 8 MiB, the guide says so plainly as a question for the CEO instead of passing it.
2. **Ruling 6 decides a CEO question.** The CEO's typed Ruling 10 says "No rebuild may ever exceed 8 ms (half a frame)." Ruling 6 and the kit smoke's FITBUILD line class the per-fit table build as outside Ruling 10. That is EA's reading, not a CEO ruling, and the builds run 79 to 96 ms at boot and about 7 to 23 ms on a zoom change in QA's headless run (phones will be slower). Done means: Ruling 6 and the FITBUILD label state the fit build as an open question for the CEO, to be put to him by CoS with the phone tables (the `fit builds` and `worst ms` columns), and the merge waits on his answer as well as the gates.

## Notes, not blocking

1. The skip's signature runs `JSON.stringify` over every cmd on every drawn frame. On the pan row nothing is reused, and the trial's look timer starts at `getImageData`, so the signature's cost shows only in frame time. Frame p95 already gates it.
2. The scripted 25-smoke run used s8c replacement v1, and VERIFY says so. QA reruns the 25 smokes with v2 on r2.
