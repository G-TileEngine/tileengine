# QA review: step ART2a pack, r1 (PR #129)

Verdict: **OK TO MERGE.**

- PR #129 head `81e336b9a273850b7b98bf87bc4430db0f0fdd92` (tree `cfdfb947`), code commit `29567415` (tree `f4aef91d`), base = main `a0748b2f`.
- Base check: `a0748b2f` is `8826c473` plus the kit push only (guide `eea97d4d`, kit SHA256SUMS clean, my kit review `1f08d4b6`, no src, tests or tools change).
- Expected merge tree: `git merge-tree --write-tree a0748b2f 81e336b9` gives `cfdfb9472705c41fd8006a95c8747b05b4a79e0c`. Floor 1244.
- Diff touches only the 9 Files paths plus `handback/step-art2-pack/r1/`.

## Checks (own worktree, real `npm ci`)

| Check | Result |
|---|---|
| green | 1244 tests, 1244 pass, 0 fail |
| tools tsc | 3 base errors only |
| test file | sha256 `4cf98121`, verbatim |
| kit SHA256SUMS | clean |
| `node tools/art-bake/pack.ts` | prints the 4 Example lines exactly; git status clean |
| bake `32 48` | 26 lines, manifest hash `7ae71cfa`, unchanged |
| `??` in tools/art-bake | 8, unchanged |
| banned APIs, empty catch | none |
| plants | ART2 36/36, ART1e 40/40, ART1d3 32/32, ART1d2 30/30, ART1d1 31/31, ART1c2 24/24, ART1c1 34/34, ART1b1 38/38, ART1b2 18/18, F2b 25/25 |
| counted lines | 276 of 280; pack.ts 119/120, ground.ts 27/30 (file 205/210), package.json 2/2, test 128/128 |

## Behaviour against the kit trial

Compared the tip with the kit's trial tree (ART2a guide patch on `8826c473`) in 1508 cases, 0 diffs:
the 1177 ART1e-shape ground cases, pond edge tiles at 8 frames (all BLOB47 masks, 32 and 48, frames 0, 3, 7),
path edge tiles with a frames argument, and `buildPack()` rows and RGBA. All 4 PNGs are byte-equal to the trial.
The manifest differs only in `script.sha256` (`9fc6d4df` vs `7863c330`), which is the hash of pack.ts itself.

## Flag rulings

**Flag 1 (pack.ts and ground.ts differ from the guide paste): accepted.** Output is equal everywhere it can be observed, the anchors hold (plants caught), and the extra helpers (`paint`, `fill`, `spriteOf`) are plain functions with no new pipe or clock.
- The shortened frame throw, `art-bake: water frame ${f} of ${frames}`, still names both values and fires on every bad input tried (1 frame, 9 frames, f = frames, f = 1.5, f = -1). It drops the allowed range from the message. Carry, optional: add the range back the next time ground.ts is touched.
- Path now passes `frames` into `draw`. Path tiles ignore the frame count, and the compare shows no change.

**Flag 2 (276 counted lines vs 267 in the trial): accepted.** Within 280, and each per-file cap holds.

## Notes (no action needed for merge)

1. `writePack()` now prints the asset lines itself, so any caller prints, not only the command line. Harmless today.
2. pack.ts L90 builds a `["house-red", () => bakeOne(...)] as const` tuple, which reads like it was shaped to keep a plant anchor. Fine, but simpler code would be welcome in a later touch.
3. `"pack/ground-32.png"` is spelt out while the sprite names use `PACK_TILE`. Equal while the tile is 32.
4. The handback mentions a scratch plant-log folder under `/tmp`. Not a repo path; noted only.
5. Carried from the kit review: the plan still describes ART2 as one 200-300 line step; the 7 transparent padding cells are a point for the format owner; every flowers tile has the same tuft spot (for the CEO's eye pass).

## After merge

`qa-postmerge.sh <merge> 81e336b9a273850b7b98bf87bc4430db0f0fdd92 --qa-tree cfdfb9472705c41fd8006a95c8747b05b4a79e0c --floor 1244`
