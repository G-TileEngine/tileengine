# ART1d1 r1 (house body) — QA review

**Verdict: OK TO MERGE.** PR #125, head `cacd48e2`, base main `0a1f0dc3`.
Expected merge tree `cf6844c54f0933e6bf33eefb59ec9d35ae830803`. Postmerge floor **1225**.

## What I re-ran myself

- `git merge-tree --write-tree 0a1f0dc3 cacd48e2` gives `cf6844c5`, clean.
- On that merge tree: `npm ci && npm run green` passes. Tests 1225, pass 1225, fail 0. Typecheck, lint, deps, check:state and check:law all pass.
- Changed product paths are the five in the Files list (`stamps.ts` 1/1, `sprite.ts` +38, `stamps-house.ts` +131, `recipes/house.ts` +136, the 49-line test), plus `handback/**`.
- No new `??`, `Math.random`, `Date`, `performance` or empty catch in the added `tools/art-bake` lines.

## Rulings on CoS's three flags

**Flag 1, tools files differ from EA trial `ba564f60`: ACCEPTED.** I ruled on behaviour, not text.
I put the trial's `sprite.ts`, `stamps-house.ts` and `recipes/house.ts` beside the builder's and compared the output. Both read the same `blocks.ts`, `palette.ts`, `rng.ts` and `stamps.ts`, which are unchanged from the trial.
- `bodyCanvas` for 32 and 48 px, red, slate and wood roofs, and seeds 0 to 59 (360 canvases): `mat`, `step`, `sh` and `nolin` are identical in every pixel. The `houseBody` sprites are identical too.
- The `stamps-house.ts` exports are equal as data, and the export names match the trial in both modules.
- Line by line, the differences are equivalent:
  - Helpers are inlined in the same draw order, with the same seed offsets (+50 flowers, +300 shingles).
  - `0.62 - 0.25*(c?1:0)` equals `0.62 - (c?0.25:0)`.
  - The ridge loop `x0 < A - ridge + 1` is the same as `x0 <= A - ridge` on integers.
  - The shingle median is computed before any shingle is drawn, but each pixel sits in exactly one cell and each cell is visited once, so the medians match.
  - The moss step is now clamped. The leaf ramp has 9 steps, so 5 and 3 are unchanged.
- `place()`: the digit range test is the same as `/^[0-9]$/` on one character. The error text changed from "stamp pixel" to "stamp digit has no material" and "stamp letter … is not in the legend". The shipped test asserts `/not in the legend/` and `/no material/`, and both still match. Nothing else in the repo matches on the old place() wording. `area` only moved.

**Flag 2, counted 356 vs trial 377: ACCEPTED.** It is under every cap, and the grid rows are still one per line.

**Flag 3, base `b402fbee` instead of the paste's `0a778b79`: ACCEPTED.** The difference is docs-only, and the merge onto `0a1f0dc3` is clean.

## Carry

None for this step. Postmerge as usual: `qa-postmerge.sh <merge> cacd48e2 --qa-tree cf6844c5 --floor 1225`.
