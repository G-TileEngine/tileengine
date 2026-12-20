# QA review: Step M1-1c r1 branch handback (Part 1, Step M1-1c, Selection and MakerCommand Undo/Redo), branch step/m1-1c-r1-chatA

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and locked kits and pushed docs were not edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch is the r1 kit reference diff byte for byte on the kit commit, with the 3-file handback on top. Every gate passes on the tip, and the built Maker in real headless Chrome at 390x844 and 360x800 meets Done means: selection highlight persists, 3 paints then 2 Undos and 2 Redos give back the exact boards with 0 full #app writes, Undo stays visible and disabled when only Redo is left, a new edit clears Redo, reload keeps the board, and Studio Sheet Back to Stage gives back Undo, Redo, selection and camera. Chips are at least 44x44 with no overlap or clipping, and the M1-1b camera is intact.

## 1. Git, ancestry and trees

| Item | Result |
|---|---|
| origin/main | `62a5e9c17a05ccf9322340aa6823136a56363c2a`, child of 31f009f4; adds only docs/maker/steps/step-m1-1c.md (571 lines), sha256 `9e4caa354f6d11f9de3c0c3da87c6e4823e8934529984d22a68c07fac1c172f1`, byte-identical to the staged kit guide |
| Branch tip | origin/step/m1-1c-r1-chatA = `287bc93163537ce5f5f039dcca0d400f64333441`, tree `9f9d84fe08702b0a29adba498b4ef222df82037b` |
| Code head | `9f23a21bbb9b383bc7e11166fb50435d1a1dfdaa`, tree `f2e08e798f0b9e81ee014311bf10ffc109717ceb`, parent 62a5e9c1 |
| Commits on branch | exactly two: code commit 9f23a21b, handback commit 287bc931 |
| Branch diff vs kit | `git diff 62a5e9c1 9f23a21b` sha256 `eb813ac6faf4c590d08e649ac2c38fbcb3196defc46759515a4c7c545953e305`, byte-identical to the kit reference diff (guide lines 55 to 551) |
| Blobs at 9f23a21b | FLOOR a84d4e6, m1-1c-selection-undo.test.ts 48ed383, app.css 046fa54, commands.ts 2f02123, selection.ts c28a199, stage.ts 3c94f19, studio.ts e16b4ec: all match the Files table |
| Step size | `bash scripts/step-size.sh 62a5e9c1` at 9f23a21b: 344 changed lines (+306 -38), under the 400 cap |
| Handback commit | `git diff --name-status 9f23a21b 287bc931`: only A handback/step-m1-1c/r1/HANDBACK.md, changed-files.txt, stat.txt |
| Guide on branch | docs/maker/steps/step-m1-1c.md unchanged from 62a5e9c1 (sha256 9e4caa35...) |
| Remote refs | gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`; no m1-1c retry branch or other m1-1c ref |

## 2. Handback (handback/step-m1-1c/r1)

- changed-files.txt equals `git diff --name-status 62a5e9c1 9f23a21b` (7 files). stat.txt equals `git diff --stat 62a5e9c1 9f23a21b`.
- HANDBACK.md claims match reality: base 62a5e9c1, code head 9f23a21b, tree f2e08e79, 7 blobs, green 1470/0 FLOOR 1470, tools tsc 0, check:diff 0 against 62a5e9c1, step size 344 (+306 -38), b2s 37 ok SMOKE PASS, Checks r1 7/7, pins, test sha256 64bdd248... and blob 48ed3839..., gh-pages 081c9b94. It explains that the code tree differs from the EA trial tree because the branch starts from the kit commit, which is correct.
- It notes the builder ran Node v22.24.0; this review ran Node v24.24.0 with the same results.
- Builder smoke used port 8893 with a Chromium build because google-chrome was not on its PATH. This review re-ran b2s with Google Chrome, three times, all passing.
- Helper 1 points, all as in the guide's reference code: Start new does not roll the stacks back if its save fails; Redo writes the docs captured at Undo; pickSel takes the first covering object. Not blocking; see notes.
- handback-paths.py: `handback paths: 0 hits`. box-paths PASS. Raw grep: 0 hits.

## 3. Gates on tip 287bc931 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1470 tests, 1470 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1470, floor 1470) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 (base 62a5e9c1) |
| Empty-TMPDIR npm test | 1470/1470 pass, 0 fail, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b / M1-1c tests | 7/7, 11/11, 4/4, 6/6, 6/6 |
| b2s smoke | Google Chrome, ports 19331, 19332, 19333: each 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0 at 390 and 360; HUD and page outside the board 0 px differ at 390 and 360 |

## 4. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22c`; src/types/core-types.ts sha256 `897d51db...`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4...`; .dependency-cruiser.cjs blob `6fa4688e`
- package.json sha256 `577a9e44...`; scripts/check-law.sh sha256 `2f133fa9...`; b2s SHA256SUMS 4/4 OK
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim trees equal 62a5e9c1
- The maker shell file, the camera file, src/editor/stage/undo.ts, package.json and package-lock.json unchanged from 62a5e9c1
- No `kind === ` and no forbidden glyph in tools/maker/*.ts

## 5. Live Chrome (built Maker from 287bc931, headless Google Chrome, touch, demo project)

| Check | 390x844 | 360x800 |
|---|---|---|
| Tap tile 1,1 selects (.cell.on); stays after sheet close | yes | yes |
| Stays after wheel zoom (scale 1.455) and after Recentre | yes | yes |
| Taps on unit cell 2,0, object cells 4,2 and 3,6 highlight that cell | yes | yes |
| 3 paints, Undo, Undo: boards equal paint 2 and paint 1 | yes | yes |
| Redo (touch tap), Redo: boards equal paint 2 and paint 3 | yes | yes |
| Undo and Redo: #app innerHTML writes; #app and .grid same nodes | 0; yes, yes | 0; yes, yes |
| 3 rapid Undos then 3 rapid Redos | back to start, then back to paint 3; 0 #app writes | same |
| Undo empty with Redo left: Undo visible and disabled; click on disabled Undo | no change | no change |
| New edit after Undo | Redo chip gone | Redo chip gone |
| Reload after Undo | undone board kept; no Undo or Redo chip; selection empty | same |
| Studio Sheet (unit Edit) then Back to Stage | Undo and Redo chips back; Redo gives the newer board; board unchanged; camera kept; selection kept | same |
| Undo chip (with Redo shown) / Redo chip | 110.61x50 / 78.17x50, left 124, no text overflow | same |
| Recentre pill | 98.66x44 | 98.66x44 |
| Overlap Undo/Redo, Redo/Recentre, Undo/Recentre; page overflow | none; none | none; none |
| Play / Test HUD #recentre | 88.92x48, not clipped | 88.92x48, not clipped |
| M1-1b: .body.stage padding; demo 6x9 margins L/R, T/B | 0px; 51/51, 134/134 | 0px; 36/36, 112/112 |
| Page and console errors | none | none |

## Notes (not blocking)

1. Known older behaviour, confirmed again: while a tile-sheet paint waits for Done, the Recentre pill covers the Done button (Done x 299.5-364 at 390, 269.5-334 at 360; the element at the Done centre is the Recentre pill). From M1-1b; unchanged here.
2. Undo or Redo after a map resize puts back the old map size, because snapshots hold the whole map. Same on the base; older behaviour.
3. Start new does not put the stacks back if its save fails, unlike commitMap and commitStage. This is the guide's reference code.
4. The `MakerCommand` type is declared but recorded entries are `{ label, snap }`, as in the kit review.

## Repro

1. Fresh anonymous clone; git ls-remote origin; check origin/main, its diff from 31f009f4 and the guide sha256; check tip, trees and parents.
2. Compare `git diff 62a5e9c1 9f23a21b` with guide lines 55 to 551; compare blobs with the Files table; bash scripts/step-size.sh 62a5e9c1 at 9f23a21b; git diff --name-status 9f23a21b 287bc931.
3. Compare handback changed-files.txt and stat.txt with git; read HANDBACK.md; run handback-paths.py, box-paths and raw grep.
4. On 287bc931: npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted tests; npm test with TMPDIR at a fresh empty folder, then count entries; b2s smoke on ports 19331-19333 with Google Chrome; pins and do-not-touch trees.
5. Build the Maker site with tools/maker/build.ts, serve it locally, and in headless Chrome with touch at 390x844 and 360x800 run the selection, paint, Undo, Redo, reload, Studio Sheet and geometry checks above, counting #app innerHTML writes.
