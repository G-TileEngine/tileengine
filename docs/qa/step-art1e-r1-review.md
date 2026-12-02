# QA review: step ART1e ground, r1 (PR #128)

Verdict: **OK TO MERGE.**

- PR #128 head `d40d32ba73a4530688b07f90e745a0fdc21fa614` (tree `849a766ada368f3c542f045c50fc84d3786bfe17`), code commit `4f9789a47f6510edd49581a55aa3b73979089736`.
- Base and main `79d2756e404bb83be98405e9a837f501cb4e77aa`. It is `0c8cd0b8` plus the kit push only: the guide (`fcf0bb99…`), the 15 kit files (byte-equal to the kit as cleared at r2, SUMS clean) and the two QA kit docs (`dc950b15…`, `16798d86…`). No change in src, tests or tools. The guide names `0c8cd0b8` as its base; the gap is that kit push, so it is not drift.
- Expected merge tree: `git merge-tree --write-tree 79d2756e d40d32ba` gives `849a766a…`, equal to the tip tree.
- Postmerge floor: **1238**.

## What I checked on the tip (own worktree, fresh `npm ci`)

- Files: only `tools/art-bake/ground.ts`, `tools/art-bake/stamps-flower.ts`, `tests/tools/art1e-ground.test.ts` and `handback/step-art1e-ground/r1/**`.
- `npm run green`: 1238 tests, 1238 pass, 0 fail.
- Tools tsc: only the 3 base errors.
- Count: 200 + 40 + 97 = 337, the guide's limit. Each file is exactly on its cap.
- The shipped test is `de73ebb2…`, byte for byte the kit's. `stamps-flower.ts` and the test equal the trial (trial patch re-applied on `0c8cd0b8` gives tree `5d833671…`, as the guide says).
- Plants: ART1e 40/40, ART1d3 32/32, ART1d2 30/30, ART1d1 31/31, ART1c2 24/24, ART1c1 34/34, ART1b1 38/38, ART1b2 18/18, F2b 25/25.
- Bake: 26 lines, manifest `"hash"` `7ae71cfa…`; the tip's bake output and the trial's bake output are identical (`diff -r` clean).
- `??` count in `tools/art-bake` is 8 (unchanged). No `Math.random`, `Date`, `performance`, `hypot` or `catch` in `ground.ts`.
- Rule 8 holds: one statement per line. Six long lines (up to 246 chars) are each a single expression; the trial had four. Not a law issue.

## Flag 1: ground.ts differs from the trial (accepted)

The tip's `ground.ts` is a rewrite of the trial's (132 added, 128 removed against tree `5d833671…`): comments dropped, STRIPS and CORNERS one entry per line, helpers inlined or renamed, `pv` lattice index through a `mod` helper, `tileRgba` with a for loop and `at()`. I compared the two modules directly in one node script:

- Exports, `BIT`, `BLOB47`, `PAINT_SOURCE`, `paintRamps()`, `FLOWER`, `FLOWER_LEG`: equal.
- `blobMask(m)` for m = 0–255: equal.
- `plainTile` for all five Plain kinds at 32 and 48, frames 0 and 1, seeds 0, 1, 7 and 12345: `mat`, `step` and `tileRgba` bytes equal.
- `edgeTile` for path and pond, all 47 masks, 32 and 48, frames 0 and 1, seeds 0 and 3: `tileRgba` bytes equal.
- Example pins: `tileRgba(plainTile("grass",32))` `6bb439ae…`; pond 48 frame 1 in BLOB47 order `e2fe1954…`.
- 1177 cases, 1 difference: the error message text (below). Because every tile is byte-equal to the trial, the trial's seam check carries over.

The `mod` helper is `((i % n) + n) % n`. It equals `%` for non-negative indexes and is safer for negative ones. No behaviour change in range.

Carry (note, not a must-fix): the two throws lost their context. `edgeTile` now throws `"not a BLOB47 mask"` (trial: `art-bake: <mask> is not a BLOB47 mask`), and `paintRamps` throws `"art-bake: paint ramp is not 2-8 steps"` (trial named the key and source). The guide only says "throws", so this meets the guide, but a maker sees less. Worth putting the value back in the next step that touches `ground.ts`.

Note: a kind outside the `Plain` type (for example `"water"`) is not refused at run time and falls to a grass-like tile, in the trial and the tip alike (the outputs differ between them). The type stops it at compile time; ART2's pack reader should check kinds against the list before calling.

## Flag 2: 337 against 333 (accepted)

337 is the limit and each file is on its cap, so it is inside the guide. The 4 lines over the trial come from the one-per-line STRIPS and CORNERS. No scope creep: nothing outside the three Files-list paths.

## Handback

Six files under `handback/step-art1e-ground/r1/`. Its paths are `/tmp/...` scratch logs and the `/tmp/b` bake folder, the accepted precedent. No other box paths.

## Laws

One clock: no timers or rAF added. UNIT and TILE untouched. No chess code. Own entry and pack: nothing outside `tools/art-bake` and its test. Law 12: no new `??`, no empty catch. Law 13: fixed-size buffers per tile. Mobile: no app change.
