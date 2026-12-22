# QA post-merge check: Step M1-1j r1 (Part 1, shell chrome slice j: shared searchable bottom drawer All / Fantasy / Neon / Store / Mine, and the pill:map Map Overview), PR #190

QA & Build Guard, 22 Dec 2026, 07:03 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no kit or earlier review doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

The merge on main is the reviewed branch tip unchanged: same tree, empty diff. The 13 changed files and all 10 Files-table blobs match the reviewed branch and the v2 kit. Every gate, the b2s smoke three times and the pins pass on the merge commit. In live Chrome at 390x844 and 360x800, Demo and Empty, the chip row fix holds and the drawer and Map Overview behave as in the branch review. No must-fix.

## 1. Git and merge integrity

| Item | Result |
|---|---|
| origin/main | 2336fcc6cf2bcfdfb6252dd88b0f3c5fd82778f2, "Merge PR #190: feat(maker): Part 1 Step M1-1j r1" |
| Parents | 65ae2631e6b18759b646ce5baf8ac3132a1680d7 and 75b7b5bdcf8722d1c6887876e267ea3511e8e58f |
| Tree | e865550c71e8960d6b0c16ba4a7536aa3b669444, equal to 75b7b5bd^{tree}; git diff 75b7b5bd 2336fcc6 is empty |
| origin/gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, untouched |
| origin/step/m1-1j-r1-chatA | 75b7b5bdcf8722d1c6887876e267ea3511e8e58f |
| Author / committer | merge commit and both branch commits: G-TileEngine noreply |
| git diff --name-status 65ae2631..2336fcc6 | exactly 13 files: the 10 Files-table files plus handback/step-m1-1j/r1/HANDBACK.md, changed-files.txt and stat.txt |
| Blobs on 2336fcc6 | FLOOR 4990204, m1-1h-chrome f0b061f, m1-1j-drawer 40b8e6a, re1d-editor-recipes 7d0e17f, app.css 4f337e6, chrome 021a710, drawer 3429881, home 977edc3, stage 04dcd95, tool-bar 8cf3874: all match the v2 Files table |
| Docs on main | guide docs/maker/steps/step-m1-1j.md sha256 a47bc909...8925; docs/qa/step-m1-1j-r1-kit-review.md sha256 b0e37302...7fc2 |
| Step size | bash scripts/step-size.sh 65ae2631: 328 changed lines (+309 -19) |
| Handback paths | node tools/checks/box-paths.ts handback/step-m1-1j/r1 PASS; handback-paths.py 0 hits; raw grep only lines naming the Maker home module |

## 2. Gates on 2336fcc6

| Gate | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1509 tests, 1509 pass, 0 fail, 0 skipped / todo; check:floor OK (pass 1509, floor 1509); exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint / depcruise | exit 0 / 0 violations (202 modules) |
| check:state / check:law / check:diff | OK / OK / 0 findings (against 65ae2631) |
| npm test with TMPDIR at a fresh empty scratch folder | 1509 pass, 0 fail, 0 leftover entries |
| checks-box-paths / m1-1j-drawer / m1-1h-chrome / re1d-editor-recipes | 7/7, 4/4, 5/5, 4/4 |
| b2s smoke, Google Chrome 157, ports 19581, 19582, 19583 | each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS, 0 px off by more than 2, worst 1, at 390 and 360; HUD outside the board 0 px differ at 390 and 360; b2s SHA256SUMS all OK; worktree clean after |

Pins, base and merge unchanged: body.ts blob 4977e22c; core-types.ts sha256 897d51db (blob 04c152c4); b2s SHA256SUMS cb9e37b4; .dependency-cruiser.cjs blob 6fa4688e; package.json 577a9e44; scripts/check-law.sh 2f133fa9. Do-not-touch trees equal on base and merge: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 3. Live headless Chrome (touch, Maker built from 2336fcc6)

| Check | 390x844 Demo / Empty | 360x800 Demo / Empty |
|---|---|---|
| Paint, Walls, Objects drawers | tool-sheet drawer, data-sheet paint / objects, Close 48x48 hit self | same |
| .drawer-chips | 46 px, flex-shrink 0, in all three drawers | 46 px, flex-shrink 0, in all three drawers |
| .drawer-chip | all 44 px, fully inside the row | all 44 px, fully inside the row |
| Bottom-edge hit (bottom - 2) | All, Fantasy, Neon, Store self; Mine self after scrolling the row to its end (42) | All, Fantasy, Neon, Store self; Mine self after scrolling to the end (72) |
| Real touch on Mine near its bottom edge | picks Mine; stays Mine with the row scroll after close, Paint, reopen | same |
| Search box | 44 px; "WALL" leaves Wall block and keeps focus; "zzz" shows Nothing matches; clearing restores | same |
| Kept state | Paint keeps search "wa" and chip-row scroll (42) when Walls reopens it; Objects keeps its own state | same (scroll 72) |
| Map Overview | opens, Demo 6x9 = 54 cells, Empty 14x18 = 252 cells, 0 sheet studio; minimap tap moves the camera and closes; Fit and recentre closes and restores the fitted view; Stages & maps opens one Maps Studio Sheet, Back to Stage keeps the camera; Close and a second Map tap close it | same |
| Recentre pill, Camera lens, rail | Recentre pill restores the fitted view; Camera lens zooms and lens Fit and recentre restores the fitted view; rail collapses (1 control) and expands (5) | same |
| Page overflow / errors | 0 / 0 console or page errors | 0 / 0 |

## Notes (not blocking, carried)

1. At 360 the Map Overview minimap scrolls inside itself and cuts its bottom rows until scrolled.
2. While the Map Overview is open it covers the stage Recentre pill and the rail tab, and a drawer's Close if a drawer is open.
3. Minimap cells are 42 px on Demo and 21 px on Empty; the guide sets no minimum for them.

## Repro

1. Fresh anonymous clone; fetch all heads; read origin/main, gh-pages and the branch; log the merge with tree, parents and identities; compare trees and diff 75b7b5bd against 2336fcc6.
2. git diff --name-status 65ae2631..2336fcc6; compare blobs with the v2 Files table; bash scripts/step-size.sh 65ae2631; box-paths, handback-paths and raw grep on the handback.
3. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff against 65ae2631; targeted suites; npm test with TMPDIR at a fresh empty scratch folder; b2s smoke three times; pins and do-not-touch trees.
4. Build the Maker from the merge, serve it, and in headless Chrome with touch at 390x844 and 360x800, Demo and Empty: measure the chip row and chips in Paint, Walls and Objects, hit-test 2 px above each visible chip's bottom, touch Mine near its bottom edge and reopen; search and clear; switch drawers and check kept state; use the Map Overview minimap, Fit and recentre, Stages & maps, Close and a second Map tap; use Recentre, the Camera lens and the rail.
