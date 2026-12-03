# QA review: ART2b1 terrains r1 (PR #130)

QA & Build Guard, 2026-12-03 ~01:35 London. Verdict: **OK TO MERGE** onto main `d1c275c7` with `--expect-tree 49456f2b1424fe57a2495881ef670e558989c283`. No must-fixes.

## What was checked

- PR #130. Tip `5a79222d9a318aa13f9b646b3aa7057185d34fb6`, tree `6ffd629f`. Its parent is the code head `48201edb3f933017bf9b9faf6f0d1be423b53865`, tree `f7a63c67`. The branch base is `76fba607`, the ART2b1 kit push.
- Main moved by one docs-only commit, `d1c275c7`, the plan update QA cleared. `git merge-tree --write-tree d1c275c7 5a79222d` gives `49456f2b1424fe57a2495881ef670e558989c283`, with no conflicts.
- The diff against `76fba607` touches only the guide's 6 Files-list paths and `handback/step-art2b1-terrains/r1/`.
- Counted lines: 197 of 202. `pack-manifest.json` is generated and not counted, and the PNG counts 0.

  | File | Counted / cap | File lines / max |
  |---|---|---|
  | `ground.ts` | 58 / 60 | 257 / 260 |
  | `pack.ts` | 19 / 22 | 124 / 126 |
  | `art2-pack.test.ts` | 14 (exact) | |
  | `art2b1-terrains.test.ts` | 106 (exact) | |

- Run in a fresh worktree after a real `npm ci`:
  - green: 1249 pass, 0 fail, which is the floor.
  - tools tsc: only the 3 base errors (`page.ts` L101 TS18047, `home.ts` L192 TS7053 ×2).
  - `??` in `tools/art-bake`: 8, as allowed.
  - Kit `SHA256SUMS`: clean.
  - No new catch, clock or rAF. Rule 8 holds.
  - The handback has no tokens and no box paths beyond the accepted `/tmp/b` bake folder.
- Pack and bake:
  - `node tools/art-bake/pack.ts` prints the guide's 4 Example lines, including `pack/ground-32.png 512x1056 3636f31b…`, and leaves `git status` clean. Its output is byte-equal to the EA trial's.
  - `bake.ts /tmp/b 32 48` prints 26 lines, and the manifest hash is unchanged at `7ae71cfa`.
- Plants, all at their expected counts:

  | Plant script | Caught |
  |---|---|
  | ART2b1 | 38/38 |
  | ART2a, run with the guide's one-liner | 34/34 |
  | ART1e | 40/40 |
  | ART1d3 | 32/32 |
  | ART1d2 | 30/30 |
  | ART1d1 | 31/31 |
  | ART1c2 | 24/24 |
  | ART1c1 | 34/34 |
  | ART1b1 | 38/38 |
  | ART1b2 | 18/18 |
  | F2b | 25/25 |

## Drift from the EA trial (`d98a1c79`, tree `40842a50`): accepted after a behaviour check

- These match the trial byte for byte: both tests, `tools/art-bake/package.json` and `pack/ground-32.png`.
- `pack-manifest.json` differs in one leaf only, `script.sha256`. That is the sha of `pack.ts`.
- `pack.ts` changes one CLI line. The print loop now walks `pack.images` by index with `at()`, where the trial walked `pack.rows`. The printed lines are byte-equal.
- `ground.ts` is 257 lines against the trial's 254:
  - `cobble` is inlined into `stoneCell`.
  - `rockCell` and `bloomCell` now work out their values first and return after.
- QA compared the tip with the trial in **4737 cases, 0 diffs**:
  - `plainTile` for all 8 kinds, at 32, 48 and 64 px, seeds 0, 1, 7 and 13, frames 0 and 1;
  - `edgeTile` for path, stone, rock and bloom on every BLOB47 mask;
  - pond at frames 0 and 1 of 2, and 0 and 5 of 8;
  - a non-BLOB47 mask on stone and rock;
  - the water-frame throw for 6 bad inputs;
  - the whole `groundSheet()` (image and row);
  - every `buildPack()` row and image.

## Notes (not blocking)

1. In `ground.ts`, `stoneCell` now works out the cobble for every pixel, even mortar and grass ones, and `rockCell` calls `grassCell` for every pixel, even rock ones. This only affects bake time in Node, not the app or phones, and the pixels don't change.
2. Carried from the kit review: `edgeTile` for stone and rock ignores `f` and `frames`. A later step that touches it could throw when `f ≠ 0` on kinds that aren't pond.
3. Carried for the CEO's eye pass at the ART2 gate:
   - bloom beds end in hard rectangles;
   - the stone curb and the rock's cast shadow are faint at 1×.
