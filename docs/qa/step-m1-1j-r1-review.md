# QA branch review: Step M1-1j r1 (Part 1, shell chrome slice j: shared searchable bottom drawer All / Fantasy / Neon / Store / Mine, and the pill:map Map Overview), branch step/m1-1j-r1-chatA

QA & Build Guard, 22 Dec 2026, 06:30 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no kit or earlier review doc was edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch matches the v2 kit that QA passed (OK TO SEND, kit review b0e37302). The code head is byte-identical to the v2 reference diff applied on the base. History, blobs, handback, step size, every gate, the b2s smoke three times and the pins all check out. In live Chrome at 390x844 and 360x800, Demo and Empty, the chip row fix holds and the drawer and Map Overview behave as Done means says. No must-fix. Notes are not blocking.

## 1. Git, history, blobs and handback

| Item | Result |
|---|---|
| origin/main | 65ae2631e6b18759b646ce5baf8ac3132a1680d7, the docs-only kit commit on afeb2ca7 (adds the guide and the QA kit review) |
| origin/gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b |
| origin/step/m1-1j-r1-chatA | 75b7b5bdcf8722d1c6887876e267ea3511e8e58f, tree e865550c71e8960d6b0c16ba4a7536aa3b669444 |
| Parent of tip | cfbb88b57e3e9dc30d7165115ec902f1dad101e2, tree 9dd72660b51baa513c0b0f38b90fc74927e41d72; parent of cfbb88b5 is 65ae2631 |
| Commits | 2: cfbb88b5 feat(maker) code, 75b7b5bd docs(handback) |
| Author / committer | both commits G-TileEngine <G-TileEngine noreply address> |
| docs/maker/steps/step-m1-1j.md | sha256 a47bc90923f88d34d85413fd858e78bb491ec6b9f4ad4cf08d85dffdad148925 (v2 guide) |
| docs/qa/step-m1-1j-r1-kit-review.md | sha256 b0e373021b4bfadf6572dca4b9fadc8f474bd4bb5766b44edeb7290790677fc2 (v2 kit review) |
| git diff --name-status 65ae2631..75b7b5bd | exactly 13 files: the 10 Files-table files plus handback/step-m1-1j/r1/HANDBACK.md, changed-files.txt and stat.txt; cfbb88b5..75b7b5bd adds only the 3 handback files |
| Blobs on 75b7b5bd (same on cfbb88b5) | FLOOR 4990204, m1-1h-chrome f0b061f, m1-1j-drawer 40b8e6a, re1d-editor-recipes 7d0e17f, app.css 4f337e6, chrome 021a710, drawer 3429881, home 977edc3, stage 04dcd95, tool-bar 8cf3874: all match the v2 Files table |
| v2 reference diff on 65ae2631 | the guide's embedded diff (lines 57 to 557, identical to the v2 kit) applies cleanly and gives tree 9dd72660, equal to the code head tree; diff against cfbb88b5 is empty |
| Step size | bash scripts/step-size.sh 65ae2631: 328 changed lines (+309 -19), under the 350 target and the 400 cap |

Handback:
- HANDBACK.md names base 65ae2631, code head cfbb88b5, tree 9dd72660, branch step/m1-1j-r1-chatA and guide sha a47bc909 (578 lines), all correct. It explains that the code tree includes the kit docs and so differs from the EA trial tree, which is correct.
- It reports green 1509/0, FLOOR 1509, tools tsc 0, step size 328 (+309 -19), b2s 37 ok SMOKE PASS, pins and gh-pages 081c9b94, and the new test sha256 7720afbd (matches) with 4 tests.
- Its line cites check out: drawer.ts:50 drawer markup, :43 Nothing matches, :10 scroll cap 16, :31 oldest key dropped, :70 Map Overview; tool-bar.ts:46 and :55 drawerHtml; chrome.ts:8 s:map; home.ts:71 scroll stored, :635 minimap tap; stage.ts:550 s:map; app.css:160 flex-shrink 0.
- changed-files.txt equals git diff --name-status 65ae2631 cfbb88b5; stat.txt equals git diff --stat 65ae2631 cfbb88b5.
- node tools/checks/box-paths.ts on the handback folder PASS; handback-paths.py prints 0 hits; raw grep hits only lines naming the Maker home module.

Build law: F1 (no triple-dot or play-triangle characters) and P2 (no "kind === ") clean in the added lines and all Maker files; no new rAF, timer or clock. Law 12: new fallbacks use named constants. Law 13: the kept-scroll map is capped at 16 keys. Law 10: no stored project data is rewritten.

## 2. Gates on 75b7b5bd

| Gate | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1509 tests, 1509 pass, 0 fail, 0 skipped / todo; check:floor OK (pass 1509, floor 1509); exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint / depcruise | exit 0 / 0 violations (202 modules) |
| check:state / check:law / check:diff | OK / OK / 0 findings (against 65ae2631) |
| npm test with TMPDIR at a fresh empty scratch folder | 1509 pass, 0 fail, 0 leftover entries |
| checks-box-paths / m1-1j-drawer / m1-1h-chrome / re1d-editor-recipes | 7/7, 4/4, 5/5, 4/4 |
| b2s smoke, Google Chrome 157, ports 19561, 19562, 19563 | each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS, 0 px off by more than 2, worst 1, at 390 and 360; HUD outside the board 0 px differ at 390 and 360; b2s SHA256SUMS all OK; worktree clean after |

Pins, base and tip unchanged: body.ts blob 4977e22c; core-types.ts sha256 897d51db (blob 04c152c4); b2s SHA256SUMS cb9e37b4; .dependency-cruiser.cjs blob 6fa4688e; package.json 577a9e44; scripts/check-law.sh 2f133fa9. Do-not-touch trees equal on base and tip: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 3. Live headless Chrome (touch, Maker built from 75b7b5bd)

| Check | 390x844 Demo / Empty | 360x800 Demo / Empty |
|---|---|---|
| Paint, Walls, Objects drawers | tool-sheet drawer, data-sheet paint / objects, Close 48x48 hit self | same |
| .drawer-chips | 46 px, flex-shrink 0, in all three drawers | 46 px, flex-shrink 0, in all three drawers |
| .drawer-chip | all 44 px, fully inside the row | all 44 px, fully inside the row |
| Bottom-edge hit (bottom - 2) | All, Fantasy, Neon, Store self; Mine self after scrolling the row to its end (42) | All, Fantasy, Neon, Store self; Mine self after scrolling to the end (72) |
| Real touch on Mine near its bottom edge | picks Mine; stays Mine with the row scroll after close, Paint, reopen | same |
| Search box | 44 px; "WALL" leaves Wall block and keeps focus; "zzz" shows Nothing matches; clearing restores | same |
| Kept state | Paint keeps search "wa" and chip-row scroll (42) when Walls reopens it; Objects keeps its own chip | same (scroll 72) |
| Map Overview | opens, Demo 6x9 = 54 cells, Empty 14x18 = 252 cells, 0 sheet studio; minimap tap moves the camera and closes; Fit and recentre closes and restores the fitted view; Stages & maps opens one Maps Studio Sheet, Back to Stage keeps the camera; Close and a second Map tap close it | same |
| Recentre pill, Camera lens, rail | Recentre pill restores the fitted view; Camera lens zoom in 1 to 1.25 (Demo) and lens Fit and recentre back to the fitted view; rail collapses and expands | same |
| Page overflow / errors | 0 / 0 console or page errors | 0 / 0 |

## Notes (not blocking)

1. The handback says its counted smoke ran on a Chromium headless shell because that machine had no google-chrome. QA's three smoke runs on Google Chrome 157 pass.
2. Carried from the kit reviews: at 360 the Map Overview minimap scrolls inside itself and cuts its bottom rows until scrolled; while the overview is open it covers the stage Recentre pill and the rail tab, and a drawer's Close if a drawer is open; minimap cells are 42 px on Demo and 21 px on Empty.

## Repro

1. Fresh anonymous clone; fetch all heads; read origin/main, gh-pages and the branch tip; log the two commits with trees, parents and identities.
2. Check the guide and kit review sha256 on the tip; git diff --name-status 65ae2631..75b7b5bd; compare blobs with the v2 Files table; apply the guide's embedded diff on 65ae2631 and compare the tree with cfbb88b5; bash scripts/step-size.sh 65ae2631.
3. Read the three handback files; compare changed-files.txt and stat.txt with git; check line cites; box-paths, handback-paths and raw grep; F1, P2 and clock greps on added lines.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff against 65ae2631; targeted suites; npm test with TMPDIR at a fresh empty scratch folder; b2s smoke three times; pins and do-not-touch trees.
5. Build the Maker from the tip, serve it, and in headless Chrome with touch at 390x844 and 360x800, Demo and Empty: measure the chip row and chips in Paint, Walls and Objects, hit-test 2 px above each visible chip's bottom, touch Mine near its bottom edge and reopen; search and clear; switch drawers and check kept state; use the Map Overview minimap, Fit and recentre, Stages & maps, Close and a second Map tap; use Recentre, the Camera lens and the rail.
