# QA review: Step M1-1f r1 branch handback (Part 1, Step M1-1f, I-DIM resize guardrail), branch step/m1-1f-r1-chatA

QA & Build Guard, 21 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and locked kits and pushed docs were not edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch is the approved r1 kit reference diff byte for byte on the kit commit, with the 3-file handback on top. Every gate passes on the tip. In the built Maker from the tip, in real headless Chrome at 390x844 and 360x800, the Demo map grows 6x9 to 12x12 with 144 of 144 cells pictured and 0 null ground tiles, re-fits the camera, and draws the same board after reload and Continue; back to 6x9 gives 54 of 54 pictured with the original margins, and Rooms Undo after a grow restores 6x9. Demo 6x9 to 4x5 asks with 8 lines (two team starts, two NPCs, four objects); Cancel keeps 6x9 with 4 objects, and Resize anyway leaves 4x5 with 0 objects (base asks 4 lines and keeps the 4 objects). An Empty project painted Floor and grown 1x1 to 4x4 (16 of 16 pictured, 0 nulls) takes house-red-32 at 0,3 and copies only its PNG (1173 bytes); Undo and Redo of the placement make 0 #app innerHTML writes and keep the same .grid node once the Rooms toast has gone; reload and Continue keep the house; shrinking to 1x1 asks "An object outside the new size will be removed" and leaves 0 objects (base asks nothing and keeps the house). The M1-1d oak crown tap opens "Tile 4,2", and the Play HUD #recentre is 88.92x48, visible and in view. 0 console or page errors, 0 page overflow. No blockers. Opening the PR and merging still waits for the CEO's typed OK.

## 1. Git, ancestry and trees

| Item | Result |
|---|---|
| origin/main | `7244d594a61914035c03f1ad451c4948c05d3c25`, child of e10af3de; adds only docs/maker/steps/step-m1-1f.md (368 lines), sha256 `5374bd7b5616718d4710eb8adfd4adf1323ec0530e22e0f78cd3a38276dd87d2`, byte-identical to the staged kit guide; FLOOR 1477 on e10af3de |
| Branch tip | origin/step/m1-1f-r1-chatA = `9496825ad20c815986cf9eadcbf9f89dfce18247`, tree `810840de70e4c1ab74a07bd1b729832a76d35e03` |
| Code head | `c7e6e2e2f7edea29f8474e1f2c189027c6dd0c9f`, tree `745b2ff32cb8f42c6acdc43fb92d30c268dcf9e0`, parent 7244d594 |
| Commits on branch | exactly two (origin/main..tip = 2): code commit c7e6e2e2, handback commit 9496825a |
| Branch diff vs kit | `git diff 7244d594 c7e6e2e2` and `git diff 7244d594 9496825a -- src tests tools` are both byte-identical to the kit reference diff (guide lines 54 to 346, sha256 `84f901a2f189c9cd440607d56a5d41e3566b3f4cc98b1b0c983d66dab0754d21`) |
| Files at c7e6e2e2 | only the 7 expected: M resize.ts, retile.ts, read-project.ts, tests/FLOOR, stage-rooms.test.ts, rooms.ts; A m1-1f-resize.test.ts |
| Blobs at c7e6e2e2 (and tip) | resize f29a244, retile 27d9d8e, read-project 89751d7, FLOOR 3d9eda7, stage-rooms 971e237, m1-1f test de78b0b, rooms cf91071: all match the Files table |
| Step size | `bash scripts/step-size.sh origin/main` at c7e6e2e2 and at 9496825a: 221 changed lines (+216 -5), under the 400 cap |
| Handback commit | `git diff --name-status c7e6e2e2 9496825a`: only A handback/step-m1-1f/r1/HANDBACK.md, changed-files.txt, stat.txt |
| Guide on branch | docs/maker/steps/step-m1-1f.md unchanged from 7244d594 |
| Remote refs | gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |

## 2. Handback (handback/step-m1-1f/r1)

- Exactly 3 files. changed-files.txt equals `git diff --name-status 7244d594 c7e6e2e2` (7 files). stat.txt equals `git diff --stat 7244d594 c7e6e2e2` (7 files, 216 insertions, 5 deletions).
- sha256: HANDBACK.md `13bf8c7ad8bf19171293e03b6335d6a6ca42bbdc672d227eef4607924f8da2e9`, changed-files.txt `0f58af4f652bf858ed1016978a7e97ce829ec89b57721439e589c52ae80d84be`, stat.txt `d364540a1cf158b0e19ac62ced396904d2af917694c0c885fc94f09e7e41ed90`.
- HANDBACK.md claims match reality: guide sha256 5374bd7b... and 368 lines, base 7244d594, code head c7e6e2e2, tree 745b2ff3, branch name, green 1482/0 with FLOOR 1482, tools tsc 0, check:diff 0 against 7244d594, step size 221 (+216 -5), Checks r1 7/7, b2s 37 ok SMOKE PASS on port 8987 with HUD 0 px differ outside the board, pins, test sha256 1f24ba05... and blob de78b0b, five tests, gh-pages 081c9b94, no banned glyphs or `kind === ` in tools/maker.
- The line references are correct: dimsOk resize.ts:75, plainFill resize.ts:87, sizedLayer resize.ts:107, trimObjects resize.ts:115, I-DIM check resize.ts:69, reader rows read-project.ts:131 and 133, object sentence rooms.ts:46, ask sheet rooms.ts:143, action gate home.ts:49, saveStage home.ts:224. The retile guard starts at retile.ts:37 (the condition; the early return is the next line).
- It explains that the code tree differs from the EA trial tree ba7da4cf because the branch starts from the kit commit, which is correct.
- It notes the builder ran Node v22.24.0 and did not re-run npm ci because node_modules was already installed; this review ran npm ci and Node v24.24.0 with the same results.
- Builder smoke used port 8987 with a Chromium build because google-chrome was not on its PATH. This review re-ran b2s with Google Chrome, three times, all passing.
- No false claim and no stale reference found.
- handback-paths.py: `handback paths: 0 hits`. box-paths PASS on handback/step-m1-1f. Raw grep for the six box-path prefixes named in the review checklist: 0 hits.

## 3. Gates on tip 9496825a (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1482 tests, 1482 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1482, floor 1482) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 (base 7244d594) |
| Empty-TMPDIR npm test | 1482 tests, 1482 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; 0 entries left in the folder; no qa-35g5a flake |
| Checks r1 / stage-rooms / M1-1a / M1-1a2 / M1-1b / M1-1c / M1-1d / M1-1e / M1-1f tests | 7/7, 2/2, 11/11, 4/4, 6/6, 6/6, 3/3, 4/4, 5/5 |
| b2s smoke | Google Chrome, ports 19441, 19442, 19443, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0; HUD and page outside the board 0 px differ at 390 and 360. b2s SHA256SUMS 4/4 OK |

## 4. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK); .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`; package-lock.json unchanged
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim, data/templates, docs: 0 changed paths against 7244d594
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## 5. Live Chrome (built Maker from tip 9496825a, headless Google Chrome, touch; Demo compared with base 7244d594)

| Check | 390x844 | 360x800 |
|---|---|---|
| Demo start 6x9 | 54/54 pictured; margins 51/51, 134/134; padding 0px; Recentre 98.66x44 | 54/54; margins 36/36, 112/112; padding 0px |
| Demo 6x9 to 12x12 | no ask; 144/144 pictured, scale 0.580, margins 27.9/27.9, 182.9/182.9, no overflow; saved terrain 144, ground 144, 0 nulls, 4 objects (same as base) | no ask; 144/144, scale 0.536, margins 25.7/25.7, 173.7/173.7 (same as base) |
| Reload, Continue | 144/144, same scale and margins, same saved map | same |
| Demo back to 6x9 | no ask; 54/54 pictured; margins back to 51/51, 134/134; 4 objects kept (same as base) | 54/54; 36/36, 112/112 (same as base) |
| Rooms Undo after grow to 12x12 | back to 6x9, 54/54 pictured, 4 objects (same as base) | same |
| Demo 6x9 to 4x5 ask | 8 lines: team start 0,8; team start 1,8; NPC 4,4; NPC 5,4; 4 x "An object outside the new size will be removed" (base: 4 lines) | same |
| Demo 4x5 ask, Cancel | stays 6x9 with 4 objects | same |
| Demo 4x5 after Resize anyway | 20/20 pictured; saved objects [] (base keeps oak-1, oak-2, house-1, moss-crate-1) | same |
| Empty new project files | catalogue/slice.json, map, project.json, setup, stage; no assets/, no recipes/ | same |
| Empty Floor painted, 1x1 to 4x4 | no ask; 16/16 pictured; terrain 16, ground 16, 0 nulls | same |
| Place house-red-32 at 0,3 | object at 0,3 drawn; adds assets/asset_4e35d3f410735c07.png (1173 B) | same |
| Undo / Redo placement (Rooms toast gone) | house removed / house back; #app innerHTML writes 0, replaceChildren 0, same .grid (same as base) | not repeated |
| Reload, Continue | 4x4, 16/16 pictured, house kept | same |
| Empty 4x4 to 1x1 | asks "An object outside the new size will be removed"; after Resize anyway 1x1, 0 objects (base: no ask, house kept at 0,3) | same |
| Demo oak crown tap over 4,1 (M1-1d) | cell sheet "Tile 4,2" (same as base) | same |
| Demo Play HUD #recentre | 88.92x48, visible, in view, not clipped (same as base) | same |
| Page overflow; console and page errors | none; none | none; none |

## Notes (not blocking)

1. The first Undo/Redo measurement on the Empty project counted 1 #app innerHTML write and a new .grid node. A probe showed the write happens with no tap at all: when the "Changed · Undo" Rooms toast from the earlier resize expires, the maker redraws #app once and mounts a new grid. Base 7244d594 does the same. With the toast already gone, Undo and Redo make 0 writes and keep the same .grid, on the tip and on base.
2. If the I-DIM check on the resize result ever fails, the maker words that row as a wall-edge line, as the guide says. No normal resize reaches it.
3. Build law on the branch is the same as the approved kit, since the code diff is byte-identical: no clock, rAF or timer added; UNIT and TILE pipes unchanged; no chess trees; own Maker entry; Law 12 named default NONE; Law 13 tile-count map local to one layer fill.
4. The existing qa-35g5a test did not flake in this review.

## Repro

1. Fresh anonymous clone; fetch gh-pages and step/m1-1f-r1-chatA; read origin/main, gh-pages and the branch tip; check parents, trees and the commit count; compare the guide on main with the staged kit.
2. `git diff 7244d594 c7e6e2e2` and `git diff 7244d594 9496825a -- src tests tools` against guide lines 54 to 346; name-status and blobs against the Files table; bash scripts/step-size.sh origin/main at the code head and the tip; name-status of the handback commit.
3. Read the 3 handback files; compare changed-files.txt and stat.txt with git; check the quoted hashes, counts and line references; box-paths, raw grep and handback-paths.py.
4. On the tip: npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted test files; npm test with TMPDIR at a fresh empty scratch folder, then count entries; b2s smoke three times on distinct ports with the full Chrome path; pins and do-not-touch trees.
5. Build the Maker from the tip and from base 7244d594, serve both locally, and in headless Chrome with touch at 390x844 and 360x800 run the Demo and Empty resize checks above through Game menu, Stages & maps, the map menu and Resize; count pictured cells, read the saved map from OPFS, and count #app innerHTML writes across Undo and Redo, both while the Rooms toast is showing and after it has gone.
