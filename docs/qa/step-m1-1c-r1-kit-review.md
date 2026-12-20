# QA kit review: Step M1-1c r1 kit (Part 1, Step M1-1c, Selection and MakerCommand Undo/Redo), ChatA step kit

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit, paste, reference diff, tree, blobs, size and every gate reproduce. In real headless Chrome at 390x844 and 360x800 the selection highlight stays across sheet close, wheel zoom, pan and Recentre; 3 paints, 2 Undos and 2 Redos give back the exact boards with 0 full #app writes and the same #app and .grid nodes; Undo stays visible but disabled when only Redo is left; a new edit clears Redo; Studio Sheet Back to Stage gives back selection, camera, Undo and Redo; a stage switch clears selection, Undo and Redo; a reload keeps the saved board. The Undo, Redo and Recentre chips are at least 44x44 with no overlap or clipping, and the M1-1b camera centring is unchanged.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | folder 755; step-m1-1c.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1c.md OK, paste-chatA.txt OK |
| step-m1-1c.md | sha256 `9e4caa354f6d11f9de3c0c3da87c6e4823e8934529984d22a68c07fac1c172f1`, 571 lines; opening fence ```diff on line 54, closing fence on line 552, reference diff on lines 55 to 551 |
| paste-chatA.txt | sha256 `d39e9bf1194ace564db0f8d2f2cfe3a144bc85cf066b410d697f3892e659d5d2`, 10 lines |
| SHA256SUMS | sha256 `e305fae0a670b784a93d5ee859de13d9b96bc9ccef1a5f11777a305f76914b41` |

## 2. Paste

- L1 and L2 are byte-equal to the M1-1b r2 kit paste.
- L3 go-line names the selection model, labelled MakerCommand edits, Undo plus Redo bounded to MAX_UNDO = 50, new edit clears Redo, saves through the existing save functions, the unchanged Undo chip plus a Redo chip, Undo disabled while only Redo is available, Studio Sheet Back to Stage giving back Redo, 6 tests and FLOOR 1464 to 1470.
- L4 is byte-equal to the standard TMPDIR environment line used by the M1-1b r2 paste.
- L5: guide sha256 9e4caa35... matches, "571 lines" matches, no placeholder; EA trial commit 550b5278, tree 1ca00982 on b72ced14; applied on 31f009f4 gives tree 37519abd.
- L6 Base: 31f009f4, a docs-only child of b72ced14. L8 lists the 7 files of the Files table. L9 branch `step/m1-1c-r1-chatA` and the 3-file handback under handback/step-m1-1c/r1/. L10 Checks: 1470/0, FLOOR 1470, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- Box paths: box-paths PASS on the kit. Raw grep finds no box path (only the TMPDIR instruction line and a source import of the maker shell file match the pattern text).

## 3. origin/main and reference diff

- origin/main is `31f009f40313904442becfe3336c041aa3c4ceeb`. gh-pages is `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. No step/m1-1c branch on origin.
- Reference diff sha256 eb813ac6faf4c590... `git apply --check` passes on 31f009f4.
- Applied tree `37519abd9e4e65bfe6ad15ec1836934bede0896e`, as claimed. git status shows exactly the 7 files.
- All blobs match the Files table: FLOOR a84d4e6, m1-1c test 48ed383, app.css 046fa54, commands 2f02123, selection c28a199, stage 3c94f19, studio e16b4ec.
- `bash scripts/step-size.sh 31f009f4`: 344 changed lines (+306 -38), under the 400 cap.

## 4. Gates on the trial applied to 31f009f4 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1470 tests, 1470 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1470, floor 1470) |
| root tsc / typecheck:tools | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 |
| Empty-TMPDIR npm test | 1470/1470 pass, 0 fail, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b / M1-1c tests | 7/7, 11/11, 4/4, 6/6, 6/6 |
| box-paths | PASS; added lines contain no box path |
| b2s smoke | Google Chrome, ports 19311, 19312, 19313: each 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0 at 390 and 360; HUD and page outside the board 0 px differ at 390 and 360. b2s SHA256SUMS 4/4 OK |

## 5. Code audit

- **selection.ts:** `Selection` is `{ kind: "unit" | "tile" | "object", ref, c, r }` or null. `selCell` accepts the older `{ c, r }` shape. `validSelection` returns null for a cell off the map and turns a unit or object whose ref is gone into a tile selection. The kind check uses `includes`, so no `kind === ` in tools/maker.
- **stage.ts selection:** `pickSel` takes the unit mark on the cell, else the placed object covering it (id, or list index when it has no id), else the tile. All seven places that stored the tapped cell now store `pickSel`. `liveSel` runs on each stage screen build, cleans the stored selection and returns the cell for the same `.cell.on` class. `bindStage` starts a blank session (selection null, both stacks empty) when the stage or project changes.
- **commands.ts:** `MAX_UNDO = 50`. `recordEdit` pushes `{ label, snap }`, trims to the newest 50 and clears Redo. `undoEdit` moves the top edit to Redo with the current docs as `back` and returns its snapshot; `redoEdit` moves it back and returns `back`. Redo is also trimmed to 50. `snapOf` still reads bare snapshots. `dropUndo` clears both stacks.
- **stage.ts edits:** `commitMap`, `commitStage`, the paint stroke start, the tile-sheet paint start and Start new call `recordEdit`. `commitMap` and `commitStage` put both stacks back if the save fails. `s:undo` and `s:redo` share one branch and restore through `restoreSnap`, the old Undo restore code moved into a function, using the same `writeMap` and `saveDocs` save paths. Both close sheets and drop object drafts as Undo did.
- **Chips:** Undo markup and class unchanged. Undo is shown disabled when Undo is empty and Redo is available. Redo chip (`data-act="s:redo"`) only when Redo is available. CSS: left 124 px, min-width 44 px, min-height 48 px; disabled Undo span at opacity 0.45. Both chips are hidden while a sheet or tool is open, as Undo was.
- **studio.ts:** `StageSnap` gains optional `redo`; `studioOpen` stores it and `studioBack` restores it for the same stage.
- No rAF, timer or clock added. UNIT and TILE pipes unchanged. No chess trees. No scope creep: M1-1d tap-selection with no tool open is not added, and the separate sheet Undos are untouched. src/editor/stage/undo.ts untouched.

## 6. Live Chrome (built Maker, headless Google Chrome, touch, demo project)

| Check | 390x844 | 360x800 |
|---|---|---|
| Tap tile 1,1 selects (`.cell.on`); stays after sheet close | yes | yes |
| Stays after wheel zoom (scale 1.455) and after Recentre | yes | yes |
| Touch drag on the small map (clamped, camera stays) keeps selection | yes | yes |
| Taps on unit cells (2,0 enemy; 4,4), object cells (4,2 oak; 3,6 and 4,6 house) highlight that cell | yes | yes |
| 3 paints, Undo, Undo: boards equal paint 2 and paint 1 | yes | yes |
| Redo, Redo: boards equal paint 2 and paint 3 | yes | yes |
| Undo/Redo #app innerHTML writes; #app and .grid same nodes | 0; yes, yes | 0; yes, yes |
| 3 rapid Undos then 3 rapid Redos | back to start, then back to paint 3; 0 #app writes | same |
| Undo empty with Redo left: Undo visible and disabled; click on disabled Undo | no change | no change |
| New edit after Undo | Redo chip gone | Redo chip gone |
| Reload after Undo | undone board kept; no Undo or Redo chip; selection empty | same |
| Studio Sheet (unit Edit) then Back to Stage | Undo and Redo chips back; Redo then gives the newer board; camera kept exactly; selection kept | same |
| Stage switch (add Stage 2, then back to Demo stage) | chips gone, selection empty | not repeated |
| Shrink 6x9 to 4x7 with 5,8 selected | selection dropped | not repeated |
| Delete unit at 2,0 | cell stays highlighted; Undo and Redo work | not repeated |
| Undo chip / disabled Undo chip | 110.61x50 | 110.61x50 |
| Redo chip | 78.17x50, left 124, no text overflow | 78.17x50, left 124, no text overflow |
| Recentre pill | 98.66x44 | 98.66x44 |
| Overlap Undo/Redo, Redo/Recentre, Undo/Recentre; page overflow | none; none | none; none |
| Play / Test HUD #recentre | 88.92x48, visible, not clipped | 88.92x48, visible, not clipped |
| M1-1b: .body.stage padding; demo 6x9 margins L/R, T/B | 0px; 51/51, 134/134 | 0px; 36/36, 112/112 |
| Grow 6x9 to 24x24 | 576 cells, camera re-fits to scale 0.5804 | not repeated |
| Page and console errors | none | none |

Selection kind (unit, object or tile) is not shown in the DOM; the live checks confirm the highlighted cell, and the kind, priority and fallback rules are covered by M1-1c tests 1 and 3.

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22c`; src/types/core-types.ts sha256 `897d51db...`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4...`; .dependency-cruiser.cjs blob `6fa4688e`
- package.json sha256 `577a9e44...`; scripts/check-law.sh sha256 `2f133fa9...`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim trees equal 31f009f4
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## Notes (not blocking)

1. Known older behaviour, confirmed: while a tile-sheet paint waits for Done, the Recentre pill covers the Done button. Done spans x 299.5-364 at 390 and 269.5-334 at 360; the pill spans 279.3-378 and 249.3-348. The element at the Done centre is the Recentre pill at both sizes, and a touch tap on Done is intercepted. The pill and its CSS are unchanged by this step (it comes from M1-1b). Worth a fix in a later camera or chip slice.
2. Resize keeps the Undo and Redo stacks, as the guide says. Because a snapshot holds the whole map, Undo after a resize puts back the map at its old size (paint, resize 6x9 to 24x24, Undo gives 54 cells), and Redo of an edit undone before the resize does the same. The same Undo behaviour happens on base 31f009f4, so it is older behaviour, not new in this step.
3. `MakerCommand = { label, writes }` is declared but never built; recorded entries are `{ label, snap }`, which matches the guide's "labelled edit entry" wording.
4. If a save fails during Undo or Redo, the stacks have already moved. The older Undo behaved the same way on a failed restore.
5. The Studio Sheet type comment still says the camera joins in M1-1b. Comment only.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; compare paste L1, L2 and L4 with the M1-1b r2 paste; check L5, base, branch and handback; box-paths and raw grep.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 55 to 551; git apply --check and apply on 31f009f4; write the tree; compare blobs with the Files table; bash scripts/step-size.sh 31f009f4.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted test files; npm test with TMPDIR at a fresh empty folder, then count entries.
5. b2s smoke three times on ports 19311-19313 with the full Chrome path; pins and do-not-touch trees.
6. Commit the trial locally, build the Maker site, serve it locally, and in headless Chrome with touch at 390x844 and 360x800 run the selection, paint, Undo, Redo, reload, Studio Sheet, stage switch, resize and geometry checks above, counting #app innerHTML writes.
