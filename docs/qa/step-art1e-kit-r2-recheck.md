# QA recheck: step ART1e ground, kit r2

Verdict: **OK TO SEND.** M1 from `docs/qa/step-art1e-kit-r1-review.md` is fixed.

## What I checked

- **New shas.** Guide `fcf0bb99…` (151 lines), paste `65c702a8…`, PUSH-LIST `5c6c9c34…`, VERIFY `695190c9…`, folder SUMS `28087668…`. Both SUMS files check clean.
- **Unchanged from r1.** The kit folder (SUMS `3fbecfb6`) is byte-identical to r1's, and so is the trial patch `495af8dc` (tree `5d833671`). So the r1 results stand: green 1238/0, count 333/337, all 9 plant sets caught, the ref reproducing its output, and my seam check.
- **Guide diff, r1 to r2.** Five lines change:
  - the Revision line and the Kit line;
  - one new line in Ruling 3 listing the b-r2 numbers changed for periodicity, matching my M1 table exactly;
  - Ruling 7 now notes that the ref loads `stamps` from the b-r6b path while the FLOWER sha equals b-r3's;
  - open question 6 carries the same list for the CEO's ART2 eye pass.
- **Paste diff.** Only the guide line changes, naming r2, sha `fcf0bb99` and 151 lines. Its base is still `0c8cd0b8`, which is current main.
- **PUSH-LIST diff.** Only the title, the note and the guide and paste shas change.

## Carries

The blob47 bit order (Data & Save Keeper) and the glow 1 flower yellow (Editor & UX Designer) are still defaults. If either changes, the kit comes back to QA as a delta.
