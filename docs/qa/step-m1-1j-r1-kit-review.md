# QA kit re-check: Step M1-1j r1 v2 kit (Part 1, shell chrome slice j: shared searchable bottom drawer All / Fantasy / Neon / Store / Mine, and the pill:map Map Overview)

QA & Build Guard, 22 Dec 2026, 04:40 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no kit or earlier review doc was edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The v1 must-fix is fixed. In the Objects drawer the pack chip row is now 46 px tall, and every chip is 44 px tall, fully inside the row and hit-testable 2 px above its bottom edge, at 390x844 and 360x800, in Demo and Empty, for Paint, Walls and Objects. The kit, paste, reference diff, tree, all 10 blobs, step size, every gate, the b2s smoke and the pins reproduce EA's claims. Search, chip filtering, kept state and the Map Overview still behave as Done means says. No must-fix. One new non-blocking note on the Map Overview minimap at 360 (note 1).

## 1. Kit integrity and diff vs v1

| Item | Result |
|---|---|
| v2 folder / files | folder 755; step-m1-1j.md, paste-chatA.txt and SHA256SUMS all 444 (rechecked at the end, unchanged) |
| sha256sum -c SHA256SUMS | step-m1-1j.md OK, paste-chatA.txt OK |
| step-m1-1j.md | sha256 a47bc90923f88d34d85413fd858e78bb491ec6b9f4ad4cf08d85dffdad148925 (as claimed), 578 lines; reference diff on lines 57 to 557 |
| paste-chatA.txt | sha256 b603fb62a95e8bd7693ffd9013109507206c9dcaaed9c7bf562144d18e9c212c (as claimed), 10 lines |
| SHA256SUMS | sha256 5f71f9b98821bcb69baf0e05fb1814c2eea4d3d3745bfe65fdfa4fcb61022626 (as claimed) |
| box-paths | node tools/checks/box-paths.ts PASS on the v2 kit folder |
| raw grep | hits only on the standard paste environment line (TMPDIR set to the system temp folder), lines naming the Maker home module, and the b2s smoke line naming the Chrome binary. No box path. |
| v1 kit untouched | v1 folder 755, files 444; step-m1-1j.md 1818c10d...cd75989 (574 lines), paste-chatA.txt 941b089b...ca95900b, SHA256SUMS 3869660d...9c3d, as in the v1 review |
| v1 review doc untouched | step-m1-1j-r1-kit-review.md 444, sha256 92a9a0483fca79d7be88088520e6ad818a14dfa694c0a78a7eca5b5423137fe2, last written 04:02 |

Guide v1 to v2, only the expected changes:
- Line 7, pack chips: adds that the chip row does not shrink (flex-shrink: 0), so in the Objects drawer the row stays 46 px and every chip stays fully drawn and tappable over its whole 44 px; the item list gives up the height instead.
- Files table: m1-1j-drawer blob cae20fd to 40b8e6a; app.css blob 45e7cdc to 4f337e6.
- Tests item 3: adds the check that the .drawer-chips rule sets flex-shrink: 0 (or flex: none).
- Reference diff header: trial 93709a13 / tree 52907223 to 71d6b096 / c91506e9.
- Test file: index line, hunk count 116 to 119, and 3 added lines that read app.css and assert the chip row rule does not shrink.
- app.css: index line, and flex-shrink: 0 added to .drawer-chips.
- Verification: step size 325 (+306 -19) to 328 (+309 -19); smoke port 18947 to 18948; new chip row height bullet; core-types now cited as sha256 897d51db.

Paste v1 to v2: only line 5 changed (guide sha, 578 lines, trial commit 71d6b096..., tree c91506e9...). Base, FLOOR, file list, branch, handback and checks are unchanged.

## 2. Reference diff

- origin/main afeb2ca7b6a9940954230cd81c3e518b8931c8a7 (FLOOR 1505); gh-pages 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b.
- git apply --check passes and the diff applies cleanly on afeb2ca7.
- Applied tree c91506e930ff14f38a9cdc73a10bcbd802c2f1d6, as claimed; exactly the 10 Files-table files.
- Blobs, all matching the Files table: FLOOR 4990204, m1-1h-chrome f0b061f, m1-1j-drawer 40b8e6a, re1d-editor-recipes 7d0e17f, app.css 4f337e6, chrome 021a710, drawer 3429881, home 977edc3, stage 04dcd95, tool-bar 8cf3874. Only the test file and app.css differ from v1.
- bash scripts/step-size.sh afeb2ca7: 328 changed lines (+309 -19), as claimed, under the 350 target and the 400 cap.
- F1 (no triple-dot or play-triangle characters) and P2 (no "kind === ") clean in the added lines; no new rAF, timer or clock.

## 3. Gates

| Gate | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1509 tests, 1509 pass, 0 fail, 0 skipped / todo; check:floor OK (pass 1509, floor 1509); exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint / depcruise | exit 0 / 0 violations (202 modules) |
| check:state / check:law / check:diff | OK / OK / 0 findings (default and against afeb2ca7) |
| npm test with TMPDIR at a fresh empty scratch folder | 1509 pass, 0 fail, 0 leftover entries |
| m1-1j-drawer / m1-1h-chrome / re1d-editor-recipes | 4/4, 5/5, 4/4 |
| checks-box-paths | 7/7 |
| b2s smoke, Google Chrome 157, ports 19541, 19542, 19543 | each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS, 0 px off by more than 2, worst 1, at 390 and 360; HUD outside the board 0 px differ at 390 and 360; b2s SHA256SUMS all OK |

Pins, all unchanged: body.ts blob 4977e22c; core-types.ts sha256 897d51db (blob 04c152c4); b2s SHA256SUMS cb9e37b4; .dependency-cruiser.cjs blob 6fa4688e; package.json 577a9e44; scripts/check-law.sh 2f133fa9. Do-not-touch trees equal on base and patched tree: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 4. Live headless Chrome (touch, Maker built from the patched tree)

Chip row check, Objects drawer:

| Size / project | .drawer-chips | chips | chips inside row | bottom-edge hit (bottom - 2) | search box | page overflow |
|---|---|---|---|---|---|---|
| 390x844 Demo | 529..575, 46 px, flex-shrink 0 | all 44 px, 529..573 | yes | All, Fantasy, Neon, Store self; Mine self after scrolling the row to its end (42) | 44 px | 0 |
| 390x844 Empty | 529..575, 46 px | all 44 px | yes | same | 44 px | 0 |
| 360x800 Demo | 505.2..551.2, 46 px | all 44 px, 505.2..549.2 | yes | All, Fantasy, Neon, Store self; Mine self after scrolling the row to its end (72) | 44 px | 0 |
| 360x800 Empty | 505.2..551.2, 46 px | all 44 px | yes | same | 44 px | 0 |

- Paint drawer (dock Paint) and Walls (opens Paint): chip row 46 px, chips 44 px fully inside, bottom-edge hits self for every visible chip, at both sizes in Demo and Empty.
- Screenshots of the Objects drawer at 360 and 390 show the chips with their full rounded outline, bottom border included.
- A real touch 2 px above the bottom edge of Mine, after scrolling the row, picks Mine in all four runs; Mine stays picked after close and reopen.
- The Objects item list gives up the height: 80.7 px at 390 (content 104) and 60.4 px at 360 (content 104), and it scrolls.

Sanity, both sizes, Demo and Empty:
- Search: "MOSS" leaves Moss Crate and the box keeps focus; "mosszz" shows Nothing matches; clearing restores the items.
- Chips: Demo Objects Fantasy shows Nothing matches; Empty Objects Fantasy shows the 4 starter items.
- Kept state: Objects keeps its chip and chip-row scroll (42 at 390, 72 at 360) and its list scroll across close, opening Paint and reopening; Walls opens Paint with the Paint search "wa" kept. Chip row stays 46 px throughout.
- Map Overview: opens with 54 cells (Demo) or 252 (Empty), 0 sheet studio. After zooming in, a minimap tap on a visible cell moves the camera and closes it; Fit and recentre closes it and restores the fitted view; Stages & maps opens one Maps Studio Sheet with the overview closed, and Back to Stage keeps the camera; Close and a second Map tap close it; the Recentre pill works.
- 0 console or page errors in every run.

## Notes (not blocking)

1. At 360x800 the Map Overview minimap is shorter than its content (visible 356.8 px, content 386 px on Demo and 395 px on Empty), and it scrolls inside itself. The bottom rows are cut at the minimap's lower edge until it is scrolled: Demo row 8 (6 cells, the cut shows the unit marks of that row partly), Empty rows 16 and 17 (28 cells). Scrolling the minimap to its end brings them fully into view and tappable. At 390 all cells are reachable without scrolling. The v2 change touches only .drawer-chips, so this is not caused by the fix; the v1 review did not record it. Worth a later slice or a ruling on whether the minimap should fit all rows at 360.
2. Carried from v1: while the Map Overview is open it covers the stage Recentre pill and the side rail tab; if a drawer is open, the overview covers the drawer's Close.
3. Carried from v1: minimap cells are 42 px on Demo and 21 px on Empty; the guide sets no minimum for them.

## Repro

1. Check v2 kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; box-paths and raw grep; confirm the v1 kit and the v1 review doc hashes are unchanged; diff v1 and v2 guide and paste.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 57 to 557; git apply --check and apply on afeb2ca7; write the tree; compare blobs with the Files table; bash scripts/step-size.sh afeb2ca7.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted suites; checks-box-paths; npm test with TMPDIR at a fresh empty scratch folder.
5. b2s smoke three times on distinct ports; pins and do-not-touch trees.
6. Build the Maker from the patched tree, serve it, and in headless Chrome with touch at 390x844 and 360x800, Demo and Empty: open Paint, Walls and Objects; measure .drawer-chips and each .drawer-chip, check each chip lies inside the row, and hit-test 2 px above each visible chip's bottom, at the start of the row and after scrolling it to the end; check the search box and page overflow; run the search, chip, kept-state and Map Overview checks; open the Map Overview and count minimap cells whose centre hits that cell.
