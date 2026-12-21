# QA kit review: Step M1-1f r1 kit (Part 1, Step M1-1f, I-DIM resize guardrail), ChatA step kit

QA & Build Guard, 21 Dec 2026, London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit, paste, reference diff, tree, blobs, size and every gate reproduce. In real headless Chrome at 390x844 and 360x800, the Demo map grows 6x9 to 12x12 with 144 of 144 cells pictured, terrain 144 and ground 144 with 0 null tiles, re-fits the camera (scale 0.580 at 390, 0.536 at 360) and draws the same board after reload and Continue; back to 6x9 gives 54 of 54 cells pictured and the original margins (51/51 and 134/134 at 390, 36/36 and 112/112 at 360), with all 4 objects kept. Demo 6x9 to 4x5 opens the Resize ask with 8 lines (two team starts, two NPCs, four objects); after Resize anyway the saved map is 4x5 with 0 objects, while base e10af3de lists only the 4 spawn and NPC lines and keeps all 4 objects off the map. An Empty project painted Floor, grown 1x1 to 4x4 (16 of 16 cells pictured, ground 16 with 0 nulls), with house-red-32 placed at 0,3 (2x1 footprint, house PNG 1173 bytes copied by the M1-1e lazy copy): Undo and Redo of the placement make 0 #app innerHTML writes and 0 replaceChildren calls and keep the same #app and .grid nodes; reload and Continue keep the 4x4 board and the house; shrinking to 1x1 asks "An object outside the new size will be removed" and leaves 0 objects (base asks nothing and keeps the house at 0,3). Rooms Undo after a grow restores 6x9, and Cancel on the 4x5 ask leaves 6x9 with 4 objects. The M1-1d oak crown tap over 4,1 opens "Tile 4,2", and the Play HUD #recentre is 88.92x48, visible and in view. 0 console or page errors. No blockers.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | folder 755; step-m1-1f.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1f.md OK, paste-chatA.txt OK |
| step-m1-1f.md | sha256 `5374bd7b5616718d4710eb8adfd4adf1323ec0530e22e0f78cd3a38276dd87d2`, 368 lines; opening fence ```diff on line 53, closing fence on line 347, reference diff on lines 54 to 346 |
| paste-chatA.txt | sha256 `d81e1f9fa006b2f0a9839716ad9c3ea6f03f56b4877f79bdfd926f319f833a12`, 10 lines |
| SHA256SUMS | sha256 `e3fb4af370401ddb29c6aca4fd743f49149416415bb13080cd0f5bab3ce3f084` |

## 2. Paste

- L1 and L2 are byte-equal to the M1-1e r1 kit paste.
- L3 go-line names the I-DIM invariant, the missing-tiles layer repair, the plain picture layer fill with its most common tile, removal and reporting of objects whose footprint leaves the map, the I-DIM check on the resize result, the retile guard, the reader H5 terrainLength rows and absent layers staying valid; it names the 4 code files, the stage-rooms expectation, 5 tests and FLOOR 1477 to 1482, keeps M1-1a2 to M1-1e, the action gate and save flushes, and puts M1-1g out of scope.
- L4 is byte-equal to the standard TMPDIR environment line used by the M1-1e paste.
- L5: guide sha256 5374bd7b... matches, "368 lines" matches; EA trial commit 8f5fd3ee, tree ba7da4cf on e10af3de.
- L6 Base: e10af3de, a docs-only child of the M1-1e merge 57889989. L8 lists the 7 files of the Files table. L9 branch `step/m1-1f-r1-chatA` and the 3-file handback under handback/step-m1-1f/r1/. L10 Checks: 1482/0, FLOOR 1482, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- No stale or contradictory instruction.
- Box paths: box-paths PASS on both kit files. Raw grep finds no box path (the only TMPDIR mention is the instruction on L4 of the paste).

## 3. origin/main and reference diff

- origin/main is `e10af3de08a7f6f4420f71e6ffd64de3e628a72b` (FLOOR 1477; adds only the three M1-1e QA docs over 57889989). gh-pages is `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. No step/m1-1f branch on origin.
- Reference diff sha256 `84f901a2f189c9cd440607d56a5d41e3566b3f4cc98b1b0c983d66dab0754d21` (293 lines); `git apply --check` passes on e10af3de.
- Applied tree `ba7da4cfb017e8d1187de38291dad30f3575176b`, as claimed. git status shows exactly the 7 files.
- All blobs match the Files table: resize f29a244, retile 27d9d8e, read-project 89751d7, FLOOR 3d9eda7, stage-rooms 971e237, m1-1f test de78b0b, rooms cf91071.
- `bash scripts/step-size.sh e10af3de`: 221 changed lines (+216 -5), under the 400 cap.

## 4. Gates on the trial applied to e10af3de (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1482 tests, 1482 pass, 0 fail; check:floor OK (pass 1482, floor 1482) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 |
| Empty-TMPDIR npm test | 1482 tests, 1482 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; 0 entries left in the folder; no qa-35g5a flake |
| Checks r1 / stage-rooms / M1-1a / M1-1a2 / M1-1b / M1-1c / M1-1d / M1-1e / M1-1f tests | 7/7, 2/2, 11/11, 4/4, 6/6, 6/6, 3/3, 4/4, 5/5 |
| box-paths | PASS |
| b2s smoke | Google Chrome, ports 19421, 19422, 19423, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0; HUD and page outside the board 0 px differ at 390 and 360. b2s SHA256SUMS 4/4 OK |

## 5. Code audit

- **resize.ts:** `dimsOk` checks terrain length, optional lanes length and every layer's tiles length against cols x rows. `plainFill` returns null for autotile layers and layers without a tileset, otherwise the most common numeric tile; ties go to the lower tile index (counts sorted ascending, strict greater-than), and a layer with no numeric tiles gives null. `sizedLayer` gives every present object layer a tiles array, including one with no tiles, and fills new or missing cells through `crop`. `trimObjects` keeps an object only when its anchor is on the new map and its footprint (w to the right, h upward) stays inside, the same rule as core `footprintCells`; removed objects are reported as `placementDropped` with list `objects`. Objects that are not objects or have no anchor are kept. If the result still fails `dimsOk`, one `mapEntryDropped` row with field `dims` is added.
- **retile.ts:** returns the same map object when logic.terrain is missing, not an array or not cols x rows long; otherwise unchanged behaviour, so an autotile layer with short tiles is still rewritten to a full array. The guard sits after the local closures are defined but before any layer is written.
- **read-project.ts:** H5 `terrainLength` now also covers a present layer whose tiles is missing or not an array, and a present logic.lanes that is not an array or has the wrong length. No new code; absent layers stays valid; the reader does not change the document.
- **rooms.ts:** `say` gives object drops the sentence "An object outside the new size will be removed" (ask) or "... was outside the map and was removed". The existing ask path lists every drop, and the Resize anyway / Cancel buttons are unchanged. Save and the Rooms Undo snapshot path are unchanged.
- **Probes (node, patched tree):** layer with tiles deleted, resized 4x3 to 6x4: 24-entry array, dimsOk true; non-array tiles: same. Tie 7 vs 3: new cells 3. All-null tiles: new cells null. Empty tiles array: 15 nulls, dimsOk true. Autotile layer: new cells null before retile, as intended. Short tiles at the same size: filled to 12, dimsOk true. lanes grow 12 to 24 and shrink to 4; a wrong-length lanes [1,1] is cropped and padded to 12, dimsOk true. 2-wide house at c 2 on a 3-col map removed and reported; house at c 1 = newCols - 1 removed; object with h 2 at r 0 on a 1-row map removed; object without footprint treated as 1x1. Reader: missing tiles gives terrainLength at #/layers; lanes [0,1] and lanes "x" give terrainLength at #/logic/lanes; correct-length lanes and absent layers give no hard rows; the document is left as read. retile with short layer tiles and valid terrain gives 54 tiles; with wrong-length or missing terrain it returns the same object.
- Build law: no rAF, timer or clock added; UNIT and TILE pipes unchanged; no chess trees; own Maker entry; src/core, src/sim, tools/f3c-trial and tools/f3c-b-trial unchanged; no scope creep; depcruise 0. Law 12: the only new `??` in src uses the named constant NONE. Law 13: plainFill's count map is a local bounded by the layer's tile count; no cache added. Rule 8 passes through check:diff.
- Doc/code: Done means matches the code, tests and live results.

## 6. Live Chrome (built Maker, headless Google Chrome, touch; base e10af3de built and compared)

| Check | 390x844 | 360x800 |
|---|---|---|
| Demo start 6x9 | 54/54 pictured; margins 51/51, 134/134; padding 0px; Recentre 98.66x44 | 54/54; margins 36/36, 112/112; padding 0px |
| Demo 6x9 to 12x12 | no ask; 144/144 pictured, scale 0.580, margins 27.9/27.9, 182.9/182.9, no overflow; saved terrain 144, ground 144, 0 nulls, 4 objects (same as base) | no ask; 144/144, scale 0.536, margins 25.7/25.7, 173.7/173.7 (same as base) |
| Reload, Continue | 144/144, same scale and margins | same |
| Demo back to 6x9 | no ask; 54/54 pictured; margins back to 51/51, 134/134; 4 objects kept (same as base) | 54/54; 36/36, 112/112 (same as base) |
| Rooms Undo after grow to 12x12 | back to 6x9, 4 objects | not repeated |
| Demo 6x9 to 4x5 ask | 8 lines: team start 0,8; team start 1,8; NPC 4,4; NPC 5,4; 4 x "An object outside the new size will be removed" (base: 4 lines) | same |
| Demo 4x5 after Resize anyway | 20/20 pictured; saved objects [] (base keeps oak-1, oak-2, house-1, moss-crate-1) | same |
| Demo 4x5 ask, Cancel | stays 6x9 with 4 objects | not repeated |
| Empty new project files | no assets/, no recipes/ | same |
| Empty Floor painted, 1x1 to 4x4 | no ask; 16/16 pictured; terrain 16, ground 16, 0 nulls | same |
| Place house-red-32 at 0,3 | object at 0,3, footprint 2x1; adds assets/asset_4e35d3f410735c07.png (1173 B) | same |
| Undo / Redo placement | house removed / house back; #app innerHTML writes 0, replaceChildren 0, same #app and .grid | same |
| Reload, Continue | 4x4, 16/16 pictured, house kept | same |
| Empty 4x4 to 1x1 | asks "An object outside the new size will be removed"; after Resize anyway 1x1, 0 objects (base: no ask, house kept at 0,3) | same |
| Demo oak crown tap over 4,1 (M1-1d) | cell sheet "Tile 4,2" (same as base) | same |
| Demo Play HUD #recentre | 88.92x48, visible, in view, not clipped (same as base) | same |
| Page overflow; console and page errors | none; none | none; none |

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7a...`; src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK); .dependency-cruiser.cjs blob `6fa4688e86cd...`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim unchanged against e10af3de (0 changed paths)
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. If the I-DIM check on the resize result ever fails, the maker words that row as "A wall edge outside the new size will be removed", because rooms.ts treats every mapEntryDropped row as a wall edge. The guide says this ("as a wall-edge line only if it ever happens"). No normal resize reaches it, since resizeMap repairs every case probed.
2. A plain picture layer whose tiles array is missing, empty or all null has no most common tile, so resizeMap gives it a full array of nulls. That meets I-DIM; there is no tile to copy.
3. On a tie for the most common tile, the lower tile index is used.
4. After a placement Redo in the Empty project, the stage file is rewritten in compact JSON (307 to 291 bytes), as noted in the M1-1e review. Harmless and not caused by this step.
5. The Demo ground layer is autotile, so its grown cells are filled by retile after resizeMap; the plain-layer fill is covered by unit test 3 and the probes.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; compare paste L1, L2 and L4 with the M1-1e paste; check L5, base, branch and handback; box-paths and raw grep.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 54 to 346; git apply --check and apply on e10af3de; write the tree; compare blobs with the Files table; bash scripts/step-size.sh e10af3de.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted test files; npm test with TMPDIR at a fresh empty scratch folder, then count entries.
5. b2s smoke three times on distinct ports with the full Chrome path; pins and do-not-touch trees.
6. Build the Maker site from the patched tree and from base e10af3de, serve both locally, and in headless Chrome with touch at 390x844 and 360x800 run the Demo and Empty resize checks above through Game menu, Stages & maps, the map menu and Resize; count pictured cells, read the saved map from OPFS, count #app innerHTML writes across Undo and Redo, and compare with base.
