# QA kit review: ART1c split, ART1c1 r1 and ART1c2 r1 (2026-11-28)

Verdicts:
- ART1c1 (step-art1c1-stamps-bush): OK TO SEND.
- ART1c2 (step-art1c2-oak-fence): OK TO SEND. Its base waits on ART1c1's merge.

This follows `step-art1c-kit-review.md` (e01e52cd).

Reviewed: `/workspace/share/art1c1/` (top `SHA256SUMS` 3cb79834) and `/workspace/share/art1c2/` (top 2ff83260). Both pass `sha256sum -c`. QA reran everything in a fresh worktree on main `74bfde03`.

## ART1c1

- `git am art1c1-trial.patch` gives tree `b510333b`, as stated.
- Green 1220 pass, 0 fail. tsc shows only the 3 base errors.
- Plants: art1c1 34/34, art1b1 38/38, art1b2 18/18, f2b 25/25. The tree is clean afterwards.
- Counted: 292 (+280/−12, 8 files), under 303 and under 400.
- The shipped test equals the kit file byte for byte.
- The law-12 must-fix is cleared. `at<T>()` is exported from `blocks.ts` and throws "art-bake: index i is outside a list of n". It is generic, so the bigint words go through it too, and the test asserts `at([7n], 1)` throws. The patch adds no `??` to tools/.
- The shipped test also pins the full set of `??` lines in tools/art-bake, read recursively, so `recipes/` is covered. The set is the 7 ART1a shim and bias lines in `sprite.ts` plus `bake.ts`'s CLI line. Their contents match my earlier list; only the line numbers moved.
- Plants S28–S31 put back a `??` and are caught.
- Rule 8: the only braceless forms are `continue`, `return` and `throw`, with no chained statements.

## ART1c2 (applied on top of the ART1c1 trial)

- `git am art1c2-trial.patch` gives tree `8d8335ef`, as stated.
- Green 1223 pass, 0 fail. tsc shows only the 3 base errors.
- Plants: art1c2 24/24, art1c1 34/34, art1b1 38/38, art1b2 18/18, f2b 25/25. The tree is clean afterwards.
- Counted: 243 (+237/−6, 9 files), under 253 and under 400.
- The shipped test equals the kit file.
- Check (2): ART1c2 changes exactly one line of the ART1c1 test, the RECIPES keys at L18, adding oak and fence.
- Check (3): T20–T22 run against the ART1c1 test (`FENCE_TEST`), which holds the `??` fence, and all three are caught.
- Rule 8 is clean.
- The fence's `SCALE` 1.0 is now labelled as the EA's identity value with no Python counterpart (guide L41).
- Shadows follow the DSK file `handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md` (sha256 6d68d7ca, matches) S1: y down, with the numbers as the Python gives them. This is a DSK ruling, not a CEO ruling.

## For CoS

- The DSK y-down file must land on main before ART1c1's go-line, as both push lists say.
- ART1c2's paste base `<ART1c1 merge sha: CoS fills in>` must be a merge whose tree equals `b510333b` (or a docs-only commit on top of it).
- After ART1c2 merges, the ART1c1 kit's test copy no longer matches main at L18. That is expected, and it follows the same pattern as the ART1b2 re-pins.
