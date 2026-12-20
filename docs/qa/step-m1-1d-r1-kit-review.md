# QA kit review: Step M1-1d r1 kit (Part 1, Step M1-1d, Unified hit-testing and tall unit/object tap-selection), ChatA step kit

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit, paste, reference diff, tree, blobs, size and every gate reproduce. In real headless Chrome at 390x844 and 360x800, with no tool open, a tap on the Wolf 3,0 head above the top map edge selects 3,0 (base does nothing), the Oak 4,2 crown over 4,1 selects 4,2 at default zoom, at scale 2, zoomed and panned, and after Recentre (base selects 4,1), and the House 3,6 roof over 4,5 selects 3,6. A tap on empty stage outside the grid with no tall picture selects nothing. A Wolf placed on 4,1 under the Oak crown wins over the crown. Where the two Wolf heads overlap, the later drawn Wolf 3,0 wins, also above the map edge. With the Objects tool open, during a unit move, during tile-sheet painting and with the Paint tool, the tap stays on the cell under the finger. Keyboard Enter, Space and element click on cell 4,1 are not re-aimed. M1-1c Undo/Redo still writes #app 0 times and keeps the same #app and .grid nodes, and the M1-1b camera centring and chip geometry are unchanged. No blockers.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | folder 755; step-m1-1d.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1d.md OK, paste-chatA.txt OK |
| step-m1-1d.md | sha256 `7fdf5c97a6f3d85f9b6d7fa50d0bfb89ddf0abe255ab964caf20a2e888a27807`, 283 lines; opening fence ```diff on line 46, closing fence on line 256, reference diff on lines 47 to 255 |
| paste-chatA.txt | sha256 `714663f4d5856c955961939062b3e7f5e905141e279a8ce340a33001dbc69c81`, 10 lines |
| SHA256SUMS | sha256 `628e0ede9be87df8dffbe76bd5996366b2f543176d873ff9dd75765b69dc9caa` |

## 2. Paste

- L1 and L2 are byte-equal to the M1-1c r1 kit paste.
- L3 go-line names the shared hit test (pointer point to grid cell through the camera-transformed grid box, then unit on the cell, else topmost tall picture, else object footprint, else tile), passing the tap to the existing cell action of the owning cell, including a tall picture past the map edge, unchanged selection highlight and cell sheet, unchanged taps with a tool open, moving or painting, the new hit-test.ts, stageIdle and stageTapCell in stage.ts, aimTap on the click and long-press paths in home.ts, 3 tests and FLOOR 1470 to 1473.
- L4 is byte-equal to the standard TMPDIR environment line used by the M1-1c paste.
- L5: guide sha256 7fdf5c97... matches, "283 lines" matches, no placeholder; EA trial commit 477165d0, tree f4d9913f on 3303a40b.
- L6 Base: 3303a40b, a docs-only child of d00fcccf. L8 lists the 5 files of the Files table. L9 branch `step/m1-1d-r1-chatA` and the 3-file handback under handback/step-m1-1d/r1/. L10 Checks: 1473/0, FLOOR 1473, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- No stale or contradictory instruction.
- Box paths: box-paths PASS on both kit files. Raw grep finds only the TMPDIR instruction line on L4 of the paste.

## 3. origin/main and reference diff

- origin/main is `3303a40b8169f481ae2e3421c72b4d1c413c538a` (FLOOR 1470; adds only the three M1-1c QA docs over d00fcccf). gh-pages is `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. No step/m1-1d branch on origin.
- Reference diff sha256 ace8c2569ab4c8d6... ; `git apply --check` passes on 3303a40b.
- Applied tree `f4d9913f51509f23177fb3a13d20b6a920718ea7`, as claimed. git status shows exactly the 5 files.
- All blobs match the Files table: FLOOR 2478883, m1-1d test a358d65, hit-test a249fc5, home 67055a5, stage 15fd68f.
- `bash scripts/step-size.sh 3303a40b`: 140 changed lines (+136 -4), under the 400 cap (below the normal 150 band, as the guide notes).

## 4. Gates on the trial applied to 3303a40b (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1473 tests, 1473 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1473, floor 1473) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 |
| Empty-TMPDIR npm test | 1473/1473 pass, 0 fail, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b / M1-1c / M1-1d tests | 7/7, 11/11, 4/4, 6/6, 6/6, 3/3 |
| box-paths | PASS; added lines contain no box path |
| b2s smoke | Google Chrome, ports 19361, 19362, 19364: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0 at 390 and 360; HUD and page outside the board 0 px differ at 390 and 360. b2s SHA256SUMS 4/4 OK |

## 5. Code audit

- **hit-test.ts:** pure, no DOM. `cellAt` divides by the cell size taken from the transformed grid box, returns null off the map, on the far edges and for an empty grid. `resolveHit`: unit on the tapped cell first; then tall pictures, unit pictures before object pictures, each kind scanned from the end of the list (later in DOM order, which is later drawn for the same kind); then an object footprint covering the cell; else the tile. No `kind === ` in tools/maker.
- **stage.ts:** `stageIdle` is true only when tool, moving and painting are all null. Object moving and object placement run inside the Objects tool, so tool is not null there. `stageTapCell` returns null on a bundle error or when not idle; off the map it resolves only against tall pictures and returns null for a plain tile; on the map it returns the resolved owning cell.
- **home.ts:** `aimTap` leaves the act alone unless it is a cell act on the stage screen with a pointer point; keyboard and synthetic clicks (clientX and clientY both 0) are not re-aimed. It reads `.body.stage > .grid` with getBoundingClientRect (camera transform included), cols from the grid template, rows from cell count / cols, and each `.cell .tall` box with its owner cell button and kind. The click path re-aims cell acts unless the gesture was a drag (`board.dirty`); the long-press path (pointerup after 500 ms, same cell, not dirty) re-aims too. A clean tap on `.body.stage` itself with no act is sent to the owning cell only when the hit test finds a tall picture there.
- Tall pictures have pointer-events none, so a tap on a crown or head lands on the cell button under it, or on .body.stage outside the grid, and both paths are covered.
- Build law: no rAF, timer or clock added; UNIT and TILE pipes unchanged; no chess trees; own Maker entry; no scope creep (no radial, no Stage CSS or chrome change, no M1-1e/f/g work); Law 12 named defaults NO_ACT and NO_COLS; Law 13 no cache. Tap cost is one rect read per tall picture, fine on mobile.
- Doc/code: Done means matches the code and the live results. Small wording points only, see notes.

## 6. Live Chrome (built Maker, headless Google Chrome, touch unless noted, demo project; base 3303a40b built and compared)

| Check | 390x844 | 360x800 |
|---|---|---|
| Wolf 3,0 head above top edge, mouse and touch (element there is .body.stage) | selects 3,0, "Wolf · Enemy" (base: nothing) | same |
| Wolf 3,0 head 1, 2, 3 and 6 px above the edge, touch | selects 3,0 | same |
| Wolf 2,0 head above edge; Knight 0,8 picture left of the grid edge | selects 2,0; selects 0,8 | same |
| Wolves 2,0 and 3,0 overlap, above the edge and inside row 0 | selects 3,0 (later drawn) | same |
| Empty stage outside grid: above left, left, below (touch and mouse) | no selection, no sheet | same |
| Plain tile 0,3; Wolf own cell 3,0 | 0,3 "Add here"; 3,0 "Wolf · Enemy" (same as base) | same |
| Oak 4,2 crown over 4,1 (element under finger s:cell:4,1) | selects 4,2 (base 4,1) | same |
| House 3,6 roof over 4,5 | selects 3,6 (base 4,5) | same |
| Recipe crate 2,5 top | selects 2,5 | same |
| Oak crown at scale 2.000 | selects 4,2 | same |
| Oak crown zoomed scale 2 and panned | selects 4,2 | same |
| Oak crown after Recentre (scale 1) | selects 4,2 | same |
| Wolf placed on 4,1 under Oak crown; tap 4,1 centre and crown point | selects 4,1 "Wolf · Enemy" | same |
| Merchant 4,4 unit picture overlapping tree 5,5, on cell 4,4 | selects 4,4 Merchant | not repeated |
| House 3,6 and tree 5,5 overlap on cell 5,5 | selects 3,6 (later drawn object; base 5,5) | not repeated |
| Long-press on Oak crown over 4,1 (Wolf on 4,1) | selects 4,1 | same |
| Touch drag starting on Oak crown over 4,1 | no selection change, no sheet | not repeated |
| Keyboard Enter / Space on focused cell 4,1; element click on 4,1 | 4,1 / 4,1 / 4,1 | same |
| Objects tool open, tap Oak crown over 4,1 | stays 4,1 | same |
| Unit move active, tap Oak crown over 4,1 | Wolf moved to 4,1, not 4,2 | same |
| Tile-sheet painting, tap Oak crown over 4,1 | 4,1 painted water, 4,2 floor | same |
| Paint tool (Water), tap House roof over 4,5 | 4,5 painted water, 3,6 floor | same |
| 3 water paints (one edit), Undo, Redo: #app innerHTML writes; #app, .body.stage, .grid same nodes | 0; yes, yes, yes; Redo gives painted board | same |
| Undo / Redo / Recentre chips | 110.61x50 / 78.17x50 at left 124 / 98.66x44, no overlap | same |
| Controls outside the grid under 44 px; page overflow | none; none (390/844) | none; none (360/800) |
| M1-1b: .body.stage padding; demo 6x9 margins L/R, T/B | 0px; 51/51, 134/134 | 0px; 36/36, 112/112 |
| Play / Test HUD #recentre | 88.92x48, visible, in view | 88.92x48, visible, in view |
| Page and console errors | none | none |

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim unchanged against 3303a40b
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. Tall pictures are hit by their element box, not by drawn pixels. The boxes include transparent padding, so a tap in a transparent corner of a picture box, or on a transparent gap between two pictures, can pick that picture's owner. Acceptable for touch; could be refined later with alpha if it bothers anyone.
2. Object pictures have z-index 1 and unit pictures auto, so an object picture can be drawn above a unit picture. The hit test still prefers the unit picture, as the guide states ("a unit picture before an object picture"). This only matters where a unit picture and an object picture overlap away from the unit's own cell.
3. The stageTapCell comment says it returns null "when the tap stays on its own cell", but on the map it returns the resolved cell even when that is the tapped cell. Behaviour is the same; comment only.
4. The 3 new tests are unit tests of cellAt and resolveHit plus source-wiring checks; the DOM behaviour is covered by this live check, so the branch review should repeat the live taps.
5. Known older behaviour, unchanged here: while a tile-sheet paint waits for Done, the Recentre pill covers the right part of Done (Done was pressed through script in the Undo/Redo check). The guide lists this as left for a later chrome fix.
6. The guide's known limit about Chrome touch adjustment near the map edge was not reproduced: touch taps 1 to 3 px above the edge on the Wolf head selected 3,0 at both sizes.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; compare paste L1, L2 and L4 with the M1-1c paste; check L5, base, branch and handback; box-paths and raw grep.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 47 to 255; git apply --check and apply on 3303a40b; write the tree; compare blobs with the Files table; bash scripts/step-size.sh 3303a40b.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted test files; npm test with TMPDIR at a fresh empty scratch folder, then count entries.
5. b2s smoke three times on distinct ports with the full Chrome path; pins and do-not-touch trees.
6. Build the Maker site from the patched tree and from base 3303a40b, serve both locally, and in headless Chrome with touch at 390x844 and 360x800 create the demo project and run the taps above, reading .cell.on and the open sheet; count #app innerHTML writes across Undo and Redo.
