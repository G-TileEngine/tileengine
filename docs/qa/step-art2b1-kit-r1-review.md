# QA review: step ART2b1 terrains, kit r1 (EA)

Verdict: **OK TO SEND.** No must-fixes. Both EA items are accepted.

Reviewed: guide `step-art2b1-terrains.md` sha256 `ba170c0a…9fce` (174 lines), paste `b577328d…`, kit folder `handoff/steps/tests/step-art2b1-terrains/` (SHA256SUMS `e84cf2f5…`, clean), trial patch `ca7bdcb8…`. Base main `7f10d5d1` (tree `23abee22`): ART2a's merge `7691a9a2` plus docs only.

## Trial rebuilt in my own worktree

`git am` of the trial patch on `7f10d5d1` gives tree `40842a50a0783a801da454d88d3a47a2a31a8f8b`, as the guide says. Then a real `npm ci`:

| Check | Result |
|---|---|
| green | 1249 tests, 1249 pass, 0 fail (floor 1244 + 5) |
| tools tsc | only the 3 base errors |
| Files | exactly the 6 Files paths |
| counted | 194 of 202; ground.ts 55/60 (file 254/260), pack.ts 19/22 (file 124/126), art2-pack test 14/14, new test 106/106, PNG 0 |
| test files | `a8c56853` and `f7888238`, equal to the kit copies; the art2-pack diff is exactly the 7 ruled lines |
| `??` in tools/art-bake | 8, unchanged |
| banned APIs, empty catch | none |
| `node tools/art-bake/pack.ts` | prints the 4 Example lines (ground 512x1056 `3636f31b…`); git status clean |
| bake `32 48` | 26 lines, hash `7ae71cfa`, unchanged |
| kit ref | `ref/ref-art2b1.py` output equals `ref-art2b1.json`; the expected PNG's pixels equal the committed sheet |
| plants | ART2b1 38/38; ART2a 34/34 via the guide's one-liner (unmodified script stops at A10, as ruled); ART1e 40/40, ART1d3 32/32, ART1d2 30/30, ART1d1 31/31, ART1c2 24/24, ART1c1 34/34, ART1b1 38/38, ART1b2 18/18, F2b 25/25 |

## Base equivalence (my own compare, trial vs ART2a's tree)

1580 cases, 0 diffs. Covered: plainTile for grass, flowers, path, pond and bank, and edgeTile for path and pond over all BLOB47 masks, at 32 and 48 px, seeds 0, 1 and 7, pond frames at 2 and 8. Also sheet rows 0–25 byte-equal, cells 416–424 pixel-equal, the first three terrains, every ART2a tileProps entry, the 47 clips, and the three sprite rows and images.

New layout: stone `floor` at offset 425, rock `wall-block` at 472, bloom `floor` at 519, 191 tileProps, grid 16 × 33. `writePack` prints nothing (0 console calls). The frame throw reads `art-bake: water frame 9 of 8 (need 2-8 frames, frame 0 to frames - 1)`.

## Real-pixel smoke (committed sheet PNG)

No flat cell among the 95 new cells. Stone and rock have 47 distinct cells each. Stone mask 255 and rock mask 255 differ. The 8 padding cells (520–527) are alpha 0. Colour counts: stone 9, rock 13, bloom 6.

## EA items

1. **`tests/tools/art2-pack.test.ts` changes on exactly 7 lines: accepted.** The changes are only the sheet sha, the size and grid, `slice(0, 3)` on terrains, the padding loop (8 cells) and the tileProps count. No assertion is loosened beyond what the taller sheet needs, and the master-copy test is unchanged.
2. **ART2a anchors A10 and A25 retired: accepted.** Carry c2 removes the house tuple and the sheet grows, so both anchors must go. B34 (`bakeOne("house-red", PACK_TILE)`) and B35 (`"rows": 33`) catch the same bugs. This follows the ART1b1 precedent. ART2a's other 34 plants run 34/34.

The ART2a carries are done: c1 (throw range), c2 (writePack prints nothing; CLI prints; no tuple; `pack/ground-${PACK_TILE}.png`), and the catalogue label (path is slice.json L3031, checked). Every guide citation I checked resolves at the base: the plan, project-format and ART2a record shas; slice.json L2901, L3021 and L3031; and QA r1 L35 and L42–L44.

## Notes (no action needed to send)

1. `edgeTile("stone" | "rock", …)` accepts `f` and `frames` and ignores them. For example, `f = 1` draws the same tile as `f = 0`. This is the guide's Ruling 7, so it is not a fault here. A later touch could throw when a non-pond kind is given a frame other than 0.
2. For the eye pass (Open question 5): bloom is a single-mask terrain, so every bed ends in a hard rectangle in the preview sheet. The stone curb and the rock's cast shadow are faint at 1×. Both go with the CEO's gate; this is not a QA ruling.
3. `plan-update.diff` is for UX or CoS to apply. Open questions 1–4 go to UX and DSK as listed.
