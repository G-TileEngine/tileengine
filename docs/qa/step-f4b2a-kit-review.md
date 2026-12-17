# Step F4b2a kit review (QA & Build Guard)

Kit: share folder f4b2a (guide step-f4b2a.md r1, paste, scope card step-f4b2.md r2, PUSH-LIST, VERIFY, QA note, trial patch, kit/step-f4b2a plants). Base: main 8f99af17 (CN-031 + project-format r44).
All checks were rerun by QA in a fresh scratch worktree. EA's verify script was not run, no kit file was edited, nothing was pushed and no one was messaged.

## Verdict: OK TO SEND

No must-fixes. Notes below are not blocking.

## Integrity

| Check | Result |
|---|---|
| Root SHA256SUMS | 5873f51ed701dfaa..., matches the claim; 21 entries, all OK |
| Kit SHA256SUMS | 6f4f3217..., matches; plants-f4b2a.py OK |
| Claimed hashes | all match: guide f67ace3c (571 lines), paste 29875fe7, scope card 4ee1b3aa, PUSH-LIST 8123f06d, VERIFY 220b7756, QA note 996fd117, plants 8a45347d; trial patch 0abe78bd and verify script 1f4bba9f match PUSH-LIST/VERIFY |
| Modes | folders 755, files 444 |
| Box paths | 0 hits in the whole kit folder |
| Main | origin/main is still 8f99af17. The F4b2a kit commit is not on main yet, and the guide's and paste's Base line covers both cases (8f99af17, or the kit commit found by git log on the guide path) |
| Guide diff vs trial patch | the guide's embedded diff is byte-equal to the trial patch (apart from the patch's format trailer) |

## Paste, PUSH-LIST, VERIFY

- Paste: L1 is the token export line and L2 the helper line, identical to the F4b0 paste. It is ChatA only ("ChatA builder only, no A/B"). It names the guide sha and 571 lines, the trial tree c67251ba, the 12 Files-table paths, 292 lines, FLOOR 1374, the plants, the b2s smoke, the pins and the Must NOT list. Consistent with the guide.
- PUSH-LIST: one docs-only kit commit on 8f99af17 with 4 files (guide, scope card r2, plants, kit sums), each with the sha QA measured. The paste is marked not pushed. Consistent.
- VERIFY: expected lines match QA's reruns below (tree, step size, green, tsc, plants, b2s).

## Apply and reruns (fresh worktree at 8f99af17, git am of the trial patch)

| Check | QA result |
|---|---|
| Apply | clean; tree c67251bab42606a8..., matches EA's trial tree |
| Files and blobs | exactly the 12 Files-table paths; every before and after blob matches the table |
| Numstat | equals numstat-f4b2a.tsv |
| Step size | 292 changed lines (+229 -63) against 8f99af17, as claimed |
| FLOOR | 1368 -> 1374 |
| green | 1374 tests, 1374 pass, 0 fail; check:floor OK 1374; check:state OK; check:law OK; check:diff findings 0 (base 8f99af17); exit 0 |
| tools tsc | exit 2, only the 3 known lines |
| Plants (kit script) | a (N4 skip removed) CAUGHT, fail 1; b (nudge bound dropped) CAUGHT, fail 3; c (manifest column dropped) CAUGHT, fail 1; restored: clean; PLANTS PASS |
| Manifest | node tools/art-bake/pack.ts regenerates pack-manifest.json byte-identical to the committed one |
| b2s smoke | 37 ok, SMOKE PASS, exit 0 |
| Pins | body.ts blob 4977e22c; b2s SHA256SUMS cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f; core-types.ts sha256 897d51dbb6cd4056...; PNG changes 0 |
| Tree after | clean |

## Build law

- One clock / rAF: no new rAF, timer or clock in the diff.
- Pipes: the new core file footprint.ts handles cells, footprints and blocks only, with no game rule. UNIT and TILE stay the only pipes.
- No copied chess trees. Own entry and pack unchanged.
- Scope: 12 files, all engine, Test (tools/play-stage) and the pack writer. Nothing under tools/maker, src/editor, src/sim, src/types, fixtures, data or docs. No F4b2b maker code leaks in. The manifest column is written by pack.ts, not body.ts.
- core-types.ts frozen (N3): unchanged.
- Mobile: the stand rule runs once per map load, checks a footprint by its corners before allocating, and holds at most one cell set per map. The nudge is a draw offset. No per-frame cost added.

## Docs against code

- Shared stand rule: footprint.ts standAll gives objectOffMap, then footprintOffMap, then footprintOverlap for a blocking object meeting an earlier standing blocking one. grid.ts now calls it and keeps the same notices and closed cells. Test's objectsOf runs the same rule, so QA N4 is fixed: a blocking overlapper is no longer drawn.
- Nudge: readNudge matches CN-031 §1-2 and project-format r44: integers, inclusive half-tile bounds per axis, tile size map.tile, then settings.tileSize, then 16. nudgeInvalid is one warning per bad row with its path, and the stored value is kept. Test adds the nudge to the footprint shift (x right, y down) for the picture and the cast shadow; row sort stays by the unshifted foot.
- Contact shadow (D5): CN-031 says the contact shadow moves with the sprite, but placed objects have no contact shadow in v1. The guide says so openly. Acceptable.
- Manifest column: the oaks [1, 1], the red house [2, 1], unit rows none. Matches CN-031 §4 and DSK N1.
- Done means: the guide has an explicit Done means line, and every item in it is met above.
- Scope card r2: records the split, F4b2a 292 and F4b2b 352, matching the guide.

## Notes (not blocking)

1. Scope card r2 keeps its r1 header lines: "Branch (when unblocked): step/step-f4b2-r1-chatA" and "Blocked on: DSK's format change notice ...". The split section below says the CN is on main. The card is not a build guide, so this is a wording nit for EA's next touch.
2. 292 + 352 = 644, while the whole F4b2 was counted at 640. The 4-line gap is plausible (shared lines counted once, or FLOOR counted once), but neither doc explains it. EA could add a word if asked.
3. Test 5 checks the drawn standing offsets, not the cast shadow position directly. The cast path uses the same objectShift, so the code is covered by reading, not by a test.
4. Test's tile size comes from cellOf, which ignores a tile side above 4096; the reader's nudgeTile has no upper cap. Only maps with a tile side over 4096 could differ, which is outside the format's normal range.

## Repro (QA)

- In the kit folder: sha256sum SHA256SUMS; sha256sum -c SHA256SUMS; (cd kit/step-f4b2a && sha256sum -c SHA256SUMS); find . -printf '%m %p\n'; scan for box paths.
- Fresh worktree at 8f99af17: git am f4b2a-trial.patch; compare the tree with c67251ba; git ls-tree HEAD for the 12 files; sh scripts/step-size.sh 8f99af17.
- npm ci; npm run green; npx tsc -p tools/tsconfig.json --noEmit; node tools/art-bake/pack.ts and compare the manifest; python3 <kit>/plants-f4b2a.py .; the b2s smoke; the pins.
