# step-f3c-b1 kit r1: QA review (OK TO SEND?)

QA & Build Guard, 2026-12-10 (London). EA's F3c-b1 kit r1 (root SHA256SUMS fb0ca3b1, 119 files; guide `step-f3c-b1.md` 69b93f18; PUSH-LIST de65e01e; patch `f3c-b1-trial.patch` fbb99bab) on base `96810856`. EA split F3c-b into F3c-b1 and F3c-b2 after QA's F3c-b kit r1 review (9a2f8f18). This is the rework round for that review.

## Verdict: OK TO SEND

## What QA reran (QA's own runs)

| Check | Result |
|---|---|
| Kit sums | 0 failures; dirs 755, files 444 |
| Pushed paths | no box paths in the guide or the kit folder (only the path checker's own pattern) |
| `git am` on `96810856` | applies; tree `cec4bb94155edd4daa9d987ec3b7d2d0a7ea4ae3`, equal to EA's |
| Size | 242 counted lines (238 + 4), under 400 |
| Scope | 8 files: `sun.ts`, the draw-list marks, types, index, a canvas2d type, FLOOR, two tests. Nothing in `src/runtime/host/**`, `tools/**`, `src/core/**` or `src/sim/**`; no caller of the look, so it merges dark |
| `npm run green` | 1346 pass, 0 fail, FLOOR 1346 (1339 + 7); `U4 gate: 0 px off by more than 2, worst 2`; check:law OK; check:diff 0 findings |
| plants-f3c-b1.py | 35/35 caught |
| 25 smokes | 25/25 PASS, s8c included on this run |

Build law: no clock and no rAF added; UNIT and TILE untouched; every constant named in `GLOW`, `VIGNETTE`, `WASH`, `SHAFT`, `SKY`, `BAYER`, `QUANT`; both rounding steps named; nothing stored. `DrawList.stand` is added only when non-empty, so other callers' lists are unchanged.

## QA's r1 must-fixes

The guide's mapping table sends must-fixes 1 to 4 and (a) to F3c-b2, with the merge gated on phone tables. QA accepts that mapping. F3c-b1 puts nothing on screen, so no phone cost reaches players from this step. QA will hold F3c-b2 to the table: phone tables before merge, `FIT_TABLES_MAX` with Ruling 14 restated, the split timer and hitch counter, and the ungraded HUD with UX's byte-identical shot.

## Notes, not blocking

1. The `SunTables` comment says 34 B per art px. The tables are 33 B (8 + 24 + 1), as the r1 smoke printed. 34 is still a true upper bound. QA accepted the drift. Not blocking, no edit required.
2. `sunTop` builds a `Set` of the standing indices on every call. F3c-b2's hitch counter should cover it with the read-back.
3. EA's s8c solo counts (trial 13/16, base 15/16) are the old shop-hero flake. F3c-b1 changes no drawing path that s8c reads. QA saw 25/25 on its run.
