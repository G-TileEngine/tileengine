# QA review: step ART1e ground, kit r1

Verdict: **NOT YET.** The kit, trial and code all pass. There is one must-fix, and it is in the guide's wording only (M1 below). Fixing it changes no pin, no kit file and no code.

## What I checked

- **Shas.** PUSH-LIST `e514211c`, guide `990fc3a9` (150 lines), paste `efc1eb3d`, patch `495af8dc`, kit SUMS `3fbecfb6` and shipped test `de73ebb2` are as listed. The folder SUMS and the kit SUMS both check clean, and the kit has 15 files.
- **Trial.** `git am` of the patch onto `0c8cd0b8` gives tree `5d833671`. It changes 3 files: `tools/art-bake/ground.ts`, `tools/art-bake/stamps-flower.ts` and `tests/tools/art1e-ground.test.ts`, and the test is byte-equal to the kit's.
- **Green.** After a real `npm ci`, full `npm run green` exits 0 at 1238 tests, 1238 pass, 0 fail. Tools tsc shows the 3 base errors only.
- **Count.** 333/337: ground.ts 196/200, stamps-flower.ts 40/40, test 97/97.
- **Plants.** art1e 40/40, d3 32/32, d2 30/30, d1 31/31, c2 24/24, c1 34/34, b1 38/38, b2 18/18, f2b 25/25.
- **Bake.** Unchanged: 26 lines, manifest `7ae71cfa…`.
- **Law scans.** `??` in tools/art-bake is still 8. None of `Math.random`, `Date`, `performance`, `Math.hypot` or an empty catch appears. Rule 8 holds.
- **Ref.** `ref-art1e.py` reproduces `ref-art1e.json` and all 10 PNGs byte for byte.
- **Example pins.** The guide's Example pins hold in TS: `tileRgba(plainTile("grass", 32))` is `6bb439ae…`, and the 47 pond 48 px frame 1 tiles are `e2fe1954…`. `BLOB47` has 47 masks.
- **FLOWER.** It equals b-r3 `stamps.py` L203–L238 row for row; only the string delimiters differ. Its JSON sha256 is `1203ba58…`, matching the ref's pin.
- **Seams** (my own check, not in the kit). I built 4 random 16 × 16 logic maps per case, with random seeds 0–3 per tile, through `edgeTile` and `plainTile`. Cases: path, and pond in both frames, at 32 and 48 px.
  - Water never touches grass directly (0 contacts).
  - The class mismatch rate across seams is below the interior rate in every case.
  - Within each material, step changes across seams match interior pairs at 32 px. At 48 px they are a little higher (path 0.31 vs 0.25, pond f0 0.45 vs 0.36). That's because a seam always crosses a base-px and 2-px hash cell, while interior pairs only sometimes do. Nothing shows in the demo map.
- **Real pixels.** The demo map at 48 px has 24 colours. It shows a dark-rimmed path, a brown bank, a light shore line and darker deep water, with no visible seam.

## M1 (must-fix, guide wording): name every b-r2 number the ref changes

Rulings 2 and 3 say the ref takes b-r2 `style_b2.ground`'s terms and makes the noise tile-periodic at "scales 16 and 8". Only the 0.4 depth scale is named as a changed number. The ref also changes these b-r2 numbers, and the guide names none of them:

| b-r2 | ref |
|---|---|
| macro `fbm(X, Y, 70, 3, 3)` | scale 16 |
| path `fbm(X, Y, 9, 11, 2)` | scale 8 |
| water `fbm(X, Y, 30, 31, 2)` | scale 16 |
| ripple `Y * 0.9` | `Y * π/4` |
| ripple sway `sin(X * 0.11)` | `sin(X * π/16)`, about 1.8× faster |
| bank, `0 ≤ d < 0.22` outside the water | `BW = 0.16` inside the hole |

`1.5 * fbm * 6` → `9 * pfbm` is the same number and needs no note.

Each change follows from periodicity or the tile frame, so the code is fine. But the record will be built from the guide, and as written it would say these terms are b-r2's. Add one line to Ruling 3 (or 5) listing them, and add them to open question 6 for the CEO's ART2 eye pass.

## The three points EA asked about

- **Rulings 2, 3 and 5 (the ref).** I checked each term against b-r2 L40–L80. Grass, ticks (row above), specks, the flower carry-over, pebbles and their shadow, the path jitter and rim, the pond jitter, the lee, the dash and the bank shade all match b-r2, apart from the changes in M1. The Ruling 5 claim also holds up. A hole one side of a seam can't see is at least 1 − M = 0.8125 away, or 0.76 after the smin pull (K/4). The depth saturates at a hole distance of 0.56, so it never shows.
- **The blob47 bit order** (N1 NE2 E4 SE8 S16 SW32 W64 NW128, corners only beside two set edges) gives 47 masks. As far as I know it is also the common clockwise-from-north blob convention. That is not a source I checked, so the call stays with DSK. I see no QA objection.
- **FLOWER yellow mapped to glow 1** (`#f2c45a` for `#f2d050`) keeps palette.json as the single source. No QA objection; it is UX's call.

## Notes (no action)

- The ref imports `stamps` from the b-r6b path, not b-r3, but its FLOWER sha256 equals b-r3's, so the grid is the same.
- Every tile shares one unseeded macro field, so grass macro patches repeat once per tile. Open question 6 already sends the look to the CEO's ART2 eye pass.
- The `/tmp/b` in the Example and Acceptance lines is the bake output folder, as in earlier guides.
