# QA review: Step M1-1d r1 branch handback (Part 1, Step M1-1d, Unified hit-testing and tall unit/object tap-selection), branch step/m1-1d-r1-chatA

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and locked kits and pushed docs were not edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch is the approved r1 kit reference diff byte for byte on the kit commit, with the 3-file handback on top. Every gate passes on the tip. In the built Maker in real headless Chrome at 390x844 and 360x800, with no tool open, the Wolf 3,0 head above the top map edge selects 3,0, the Oak 4,2 crown over 4,1 selects 4,2 at default zoom, at scale 2, zoomed and panned, and after Recentre, and the House 3,6 roof over 4,5 selects 3,6. Empty stage outside the grid selects nothing. A unit on 4,1 under the Oak crown wins. With the Objects tool open, during a unit move, during tile-sheet painting and with the Paint tool, taps stay on the cell under the finger, and keyboard Enter and Space are not re-aimed. M1-1c Undo/Redo still writes #app 0 times and keeps the same nodes, and the M1-1b camera and chips are intact. No blockers.

## 1. Git, ancestry and trees

| Item | Result |
|---|---|
| origin/main | `7779550718a36c12bb49f46914dd2ded4bc820a4`, child of 3303a40b; adds only docs/maker/steps/step-m1-1d.md (283 lines), sha256 `7fdf5c97a6f3d85f9b6d7fa50d0bfb89ddf0abe255ab964caf20a2e888a27807`, byte-identical to the staged kit guide |
| Branch tip | origin/step/m1-1d-r1-chatA = `4fffb3d35f9e6e3e40df5ee20c52bbe6c508c143`, tree `28157d158798e69edf85294e49bd2e98e3dc422b` |
| Code head | `c728b20f659be326fe1c174602fb125acc8cc0d6`, tree `a4d966891cf26c1f8769a0d8d75db7d595666c76`, parent 77795507 |
| Commits on branch | exactly two (origin/main..tip = 2): code commit c728b20f, handback commit 4fffb3d3 |
| Branch diff vs kit | `git diff 77795507 c728b20f` sha256 `ace8c2569ab4c8d66e26f0edcbc4e106dd50d3eed852350463abed6fda2bf8c8`, byte-identical to the kit reference diff (guide lines 47 to 255); same stable patch-id 339753150539350e... |
| Blobs at c728b20f | FLOOR 2478883, m1-1d-hit-test.test.ts a358d65, hit-test.ts a249fc5, home.ts 67055a5, stage.ts 15fd68f: all match the Files table |
| Step size | `bash scripts/step-size.sh 77795507` at c728b20f and at 4fffb3d3: 140 changed lines (+136 -4), under the 400 cap |
| Handback commit | `git diff --name-status c728b20f 4fffb3d3`: only A handback/step-m1-1d/r1/HANDBACK.md, changed-files.txt, stat.txt |
| Guide on branch | docs/maker/steps/step-m1-1d.md unchanged from 77795507 |
| Remote refs | gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`; step/m1-1d-r1-chatA is the only m1-1d ref |

## 2. Handback (handback/step-m1-1d/r1)

- changed-files.txt equals `git diff --name-status 77795507 c728b20f` (5 files). stat.txt equals `git diff --stat 77795507 c728b20f` (5 files, 136 insertions, 4 deletions).
- HANDBACK.md claims match reality: guide sha256 7fdf5c97... and 283 lines, base 77795507, code head c728b20f, tree a4d96689, branch name, green 1473/0 with FLOOR 1473, tools tsc 0, check:diff 0 against 77795507, step size 140 (+136 -4), Checks r1 7/7, b2s 37 ok SMOKE PASS on port 8961 with HUD 0 px differ outside the board, pins, test sha256 782d39b0... and blob a358d65, gh-pages 081c9b94. The line references (cellAt hit-test.ts:9, resolveHit hit-test.ts:21, stageIdle stage.ts:56, stageTapCell stage.ts:65, aimTap home.ts:544, click path home.ts:576, long-press home.ts:581, stage body tap home.ts:568, action gate home.ts:48) are correct.
- It explains that the code tree differs from the EA trial tree f4d9913f because the branch starts from the kit commit, which is correct.
- It notes the builder ran Node v22.24.0 and did not re-run npm ci because node_modules was already installed; this review ran npm ci and Node v24.24.0 with the same results.
- Builder smoke used port 8961 with a Chromium build because google-chrome was not on its PATH. This review re-ran b2s with Google Chrome, three times, all passing.
- No false claim and no stale reference found.
- handback-paths.py: `handback paths: 0 hits`. box-paths PASS on all 3 files. Raw grep: 0 hits.

## 3. Gates on tip 4fffb3d3 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1473 tests, 1473 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1473, floor 1473) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | clean tree: findings 0 (base 77795507); 77795507 to 4fffb3d3: findings 0; 77795507 to c728b20f: findings 0 |
| Empty-TMPDIR npm test | 1473/1473 pass, 0 fail, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b / M1-1c / M1-1d tests | 7/7, 11/11, 4/4, 6/6, 6/6, 3/3 |
| b2s smoke | Google Chrome, sequential runs on ports 19371, 19372, 19373: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0 at 390 and 360; HUD and page outside the board 0 px differ at 390 and 360 |

## 4. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK); .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim unchanged against 77795507
- app.css, camera.ts, commands.ts, selection.ts, studio.ts, src/editor, package.json and package-lock.json unchanged from 77795507
- No `kind === ` and no forbidden glyph in tools/maker/*.ts

## 5. Live Chrome (built Maker from tip 4fffb3d3, headless Google Chrome, touch unless noted, demo project)

| Check | 390x844 | 360x800 |
|---|---|---|
| Wolf 3,0 head above top edge, mouse and touch | selects 3,0, "Wolf · Enemy" | same |
| Wolf 3,0 head 1 px and 3 px above the edge, touch | selects 3,0 | same |
| Wolves 2,0 and 3,0 overlap above the edge | selects 3,0 (later drawn) | same |
| Empty stage outside grid: above left, left, below | no selection change, no sheet | same |
| Plain tile 0,3 | selects 0,3, "Add here" | same |
| Oak 4,2 crown over 4,1, default zoom | selects 4,2 | same |
| Oak crown at scale 2.000 | selects 4,2 | same |
| Oak crown zoomed scale 2 and panned | selects 4,2 | same |
| Oak crown after Recentre | selects 4,2 | same |
| House 3,6 roof over 4,5 | selects 3,6 | same |
| Keyboard Enter / Space on focused cell 4,1 (under Oak crown) | 4,1 / 4,1 | same |
| Objects tool open, tap Oak crown over 4,1 | stays 4,1 | same |
| Wolf placed on 4,1 under Oak crown, tap 4,1 | selects 4,1 "Wolf · Enemy" | same |
| Unit move active (Wolf 3,0), tap Oak crown over 4,1, fresh demo | Wolf moved from 3,0 to 4,1, not 4,2 | same |
| Tile-sheet painting, tap Oak crown over 4,1 | 4,1 painted water, 4,2 floor | same |
| Paint tool (Water), tap House roof over 4,5 | 4,5 painted water, 3,6 floor | same |
| 3 water paints (one edit), Undo, Redo: #app innerHTML writes; #app, .body.stage, .grid same nodes | 0; yes, yes, yes; Undo changes board, Redo restores painted board | same |
| Undo / Redo / Recentre chips | 110.61x50 / 78.17x50 at left 124 / 98.66x44, no overlap | same |
| Controls outside the grid under 44 px; page overflow | none; none (390/844) | none; none (360/800) |
| M1-1b: .body.stage padding; demo 6x9 margins L/R, T/B | 0px; 51/51, 134/134 | 0px; 36/36, 112/112 |
| Play / Test HUD #recentre | 88.92x48 | 88.92x48 |
| Page and console errors | none | none |

## Notes (not blocking)

1. Carried from the kit review: tall pictures are hit by their element box, including transparent padding; object pictures have z-index 1, but the hit test prefers a unit picture, as the guide states; the stageTapCell comment says null "when the tap stays on its own cell" although on the map it returns the resolved cell. None changes the required behaviour.
2. Known older behaviour, unchanged here: while a tile-sheet paint waits for Done, the Recentre pill covers the right part of Done (Done was pressed through script in the Undo/Redo check).
3. The guide's known limit about Chrome touch adjustment near the map edge was not reproduced: touch taps 1 px and 3 px above the edge on the Wolf head selected 3,0 at both sizes.

## Repro

1. Fresh anonymous clone; git ls-remote origin; check origin/main, its diff from 3303a40b and the guide sha256; check tip, trees and parents.
2. Compare `git diff 77795507 c728b20f` with guide lines 47 to 255; compare blobs with the Files table; bash scripts/step-size.sh 77795507 at c728b20f and 4fffb3d3; git diff --name-status c728b20f 4fffb3d3.
3. Compare handback changed-files.txt and stat.txt with git; read HANDBACK.md; run handback-paths.py, box-paths and raw grep.
4. On 4fffb3d3: npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted tests; npm test with TMPDIR at a fresh empty folder, then count entries; b2s smoke sequentially on ports 19371-19373 with Google Chrome; pins and do-not-touch trees.
5. Build the Maker site with tools/maker/build.ts, serve it locally, and in headless Chrome with touch at 390x844 and 360x800 create the demo project and run the taps above, reading .cell.on and the open sheet; count #app innerHTML writes across Undo and Redo.
