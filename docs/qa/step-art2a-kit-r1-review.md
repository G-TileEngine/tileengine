# QA review: step ART2a pack kit, r1

Verdict: **OK TO SEND.** No must-fixes. Two wording nits and two notes, below.

Reviewed:

| Item | sha256 | Lines |
|---|---|---|
| Guide `step-art2-pack.md` | `eea97d4d4ddc0516757d40cc2b9283dcdae5d0297eb745ddd8141c165dd73f3f` | 173 |
| Paste | `f95b556a…` | 11 |
| Kit `SHA256SUMS` | `92db3486…` | 6 files, all OK |
| Trial patch | `fdbf90ea…` | |

The trial patch applies with `git am` on `8826c473` and gives tree `a145f64d6ad8e223207d6f48009afe7f60e616ad`, as the guide says.

## Checked on the trial (own worktree, fresh `npm ci`, kit copied in untracked)

- Files: exactly the 9 Files-list paths.
- Count: 256 added + 11 removed = **267** of 280, with `pack-manifest.json` excluded.
  - pack.ts 112 of 120, ground.ts 25 of 30 (205 lines, cap 210), package.json 2 of 2, test 128 of 128.
  - Plan L176 does name `pack-manifest.json` as generated, so excluding it is the plan's ruling.
- `npm run green`: 1244 tests, 1244 pass, 0 fail. Tools tsc: only the 3 base errors. The shipped test is `4cf98121…`.
- Plants: art2 36/36, art1e 40/40, art1d3 32/32, art1d2 30/30, art1d1 31/31, art1c2 24/24, art1c1 34/34, art1b1 38/38, art1b2 18/18, f2b 25/25.
- `node tools/art-bake/pack.ts` prints the four Example lines and leaves `git status` clean. `bake.ts /tmp/b 32 48` prints 26 lines, and the manifest hash is still `7ae71cfa…`.
- `grep -rnI '??' tools/art-bake` gives 8 lines. No `Math.random`, `Date`, `performance`, `getRandomValues` or `catch` in pack.ts or ground.ts.
- Rule 8 holds in pack.ts and in the ground.ts diff: only innermost one-statement `for` loops and braceless `return` ifs share a line. Index reads go through `at()`.
- The test reads only `tools/art-bake/` files; `ref/` appears in one comment.
- The ref reproduces. `ref-art2.py` re-run gives `ground-32.png` byte-equal to the kit's expected file, its stdout equals `ref-art2.json`, and the kit PNG's pixels equal the committed `pack/ground-32.png`.
- ground.ts against the base: my own two-module compare (all five plain kinds and both edge sets at 32 and 48, frames 0 and 1, several seeds, blobMask 0–255, exports, paintRamps) gives 1177 cases with 1 difference. That difference is the edge-mask throw text, which Ruling 10 changes on purpose. Default `frames = 2` gives `f = frame`, so ART1e's pair is unchanged. ART1e's 40 anchors still hold (its plants are 40/40).
- The ART1e carry is done. `edgeTile` names the mask and `paintRamps` names the key and the palette ramp.
- Real-pixel check on the committed PNGs (decoded, not baked buffers):
  - None of the 425 used cells is flat.
  - The 7 padding cells are alpha 0.
  - All 329 pond frames 1–7 differ from their still, and mask 0 has 8 distinct frames.
  - Colours: ground 24, each oak 15, the house 47.
- The 390 px sheet (kit record) shows the path loop and the pond on grass with no visible seams, the two oaks and the red house.
- No box paths in the guide, paste or kit. Every sha the guide cites (plan `a688e5ef`, project-format `7d89c4f4`, the two DSK rulings, the ART1e guide, QA review and record) matches main `8826c473`. The QA review L35 and record L66 cites land on the carry.

## Nits (wording; optional, and if you change the guide, send me only the new sha256)

1. **Depends on, the catalogue line.** It reads as if `slice.json` L45 is the `path` type. L45 there is an ability knob. "L45" is the setup-format §12.5 label (project-format L19, L934); the `path` type is at `slice.json` L3031. Say "setup-format §12.5 L45" or give the real line.
2. **ground.ts frame throw.** The message `water frame ${f} of ${frames} is not a whole frame 0 to frames - 1 of 2-8 frames` reads awkwardly. Something like `art-bake: water frame ${f} of ${frames} (need 2-8 frames, frame 0 to frames - 1)` is clearer. A34/A31/A32 anchor on other text, so this doesn't touch the plants. Optional.

## Notes (not for this kit)

- **Plan drift.** Ruling 1 (an EA ruling) splits ART2 into ART2a and ART2b and moves the CEO's 390 px eye gate (plan L162) to after ART2b. Plan L80 and L158–L162 still describe one ART2 of 200–300 lines. ART2a alone is 267, so ART2 in total will pass 300. The plan's owner should update L80 to match when ART2b's kit goes out.
- **Padding cells.** The sheet pads to 27 full rows, leaving 7 transparent cells. Project-format r12 says "the stored/measured sheet holds only used cells" (the code-tile paragraph). DSK should confirm at F3 that row padding counts as allowed, or say how `cells.used` treats it.
- **For the CEO's eye pass, not QA:** every flowers tile uses the same tuft placement (seed 0), so the pink and purple tufts repeat in the same spot on each flowers tile. The oak-417 at 0.92 and 8 × 150 ms water are EA defaults (OQ3, OQ6).
