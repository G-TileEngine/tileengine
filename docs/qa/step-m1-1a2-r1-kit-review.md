# QA kit review: Step M1-1a2 r1 (Part 1, Step M1-1a2, Dirty-cell stage-grid patching and persistent stage DOM), ChatA step kit

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit is intact, the paste is well formed, the reference diff gives the claimed tree, the step size is 398 of 400, and every gate reproduces. In real headless Chrome the Stage keeps `#app` and `.grid` and replaces only the changed cell buttons on edits, an identical repaint writes nothing and replaces no cell, stage scroll is kept, and every fallback path (region-count change, map sheet and resize, stage switch, Studio Sheet, Effect studio, My games, "Can't open", Test) leaves no stale DOM: after every step the trial's `#app` HTML equals the base build's after the same actions (blob URLs normalised). Patching re-arms after each return to the Stage. No must-fixes. Two non-blocking notes below.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | kit folder 755; step-m1-1a2.md, paste-chatA.txt and SHA256SUMS all 444 |
| sha256sum -c SHA256SUMS | step-m1-1a2.md OK, paste-chatA.txt OK |
| step-m1-1a2.md | sha256 `05611c5fe9dde1747cb13bb3714eccb010575060a03e66cfc2982b252c28b89f`, 560 lines |
| paste-chatA.txt | sha256 `19728df2ccefad3d6274abdc3cff6d5b222419a95321556cf9d13ed51c521933`, 10 lines |
| SHA256SUMS | sha256 `e2d2cd5677c62250d776b2d40be11e02ee3e9a0c85a53985258460a2f6386b3a` |

## 2. Paste

- L1 and L2 are byte-equal to the M1-1a r2 ChatA paste.
- L3 go-line names M1-1a2, dirty-cell patching, the fallbacks, noteHtml, the cell-keyed maps, 4 tests and FLOOR 1454 to 1458.
- L4 is the standard `Environment: export TMPDIR=/tmp` line.
- L5: guide sha256 05611c5f... matches, "560 lines" matches, no placeholder; EA trial commit 6fac4270, tree 3b3fae06.
- L6 Base: 7a9c4f9e, current origin/main 20a664d9 (docs-only child), or the M1-1a2 kit commit. L8 lists the 7 files of the Files table. L9 branch `step/m1-1a2-r1-chatA`, hand-back under handback/step-m1-1a2/r1/. L10 Checks: 1458/0, FLOOR 1458, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- Box paths: box-paths PASS on the kit files. Raw grep finds only the L4 environment line, not a leaked path.

## 3. origin/main and reference diff

- origin/main is `20a664d9e2fd97e5e17780714cfd1dbb7566a7cf`, the docs-only child of 7a9c4f9e that adds the 4 M1-1a QA docs. gh-pages is 081c9b94.
- Reference diff extracted from guide lines 57 to 550, sha256 eade3e17... `git apply --check` passes on 7a9c4f9e and on 20a664d9.
- On 7a9c4f9e the applied tree is `3b3fae068be43cb97295bb8c103fa1cdeeb0a0b8`, as claimed.
- On 20a664d9, git status shows exactly the 7 files. All blobs match the Files table: FLOOR 2794bbe, m1-1a-shell test ec22735, m1-1a2 test 8503185, grid-patch be4d4ed, home a7d3bbd, stage 8d1021a, studio f763eed.
- `bash scripts/step-size.sh HEAD`: 398 changed lines (+388 -10), under the 400 cap.

## 4. Gates on the trial applied to origin/main (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1458 tests, 1458 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (1458, floor 1458); tests/FLOOR 1458 |
| root tsc / typecheck:tools | exit 0 / exit 0 |
| eslint | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0 against 20a664d9 |
| Empty-TMPDIR npm test | 1458/1458 pass, then 0 entries left |
| Checks r1 tests | 7/7 |
| M1-1a tests | 11/11 |
| M1-1a2 tests | 4/4 |
| box-paths | PASS on the changed files and the kit files; no forbidden F1 glyphs in added lines |
| b2s smoke | Google Chrome (full resolved path), ports 19161, 19162, 19163: each 37 ok, 0 FAIL, SMOKE PASS; check 11 at 390 and 360: texStorage2D 0, GL canvas unchanged, 2D canvas resizes 0. b2s SHA256SUMS OK, unchanged |

## 5. Code audit

- **grid-patch.ts, Law 13:** module state is two single slots, `live` (the remembered mounted stage) and `fresh` (the stage read from the current paint). Both hold only derived strings: stage id, size signature, and the authored pieces of regions, body children and cells. No map keyed by stage, no game state copy. `patchStage` clears `live` at the start of every call; `keptStage()` promotes `fresh` after a full mount; `dropStage()` clears both. `dropStage()` is called for every non-stage mount, for the "Can't open" screen (in its own block before the unchanged `forgetMount()` block) and in `enterPlay` before Test. One stage at a time, so the single slot is enough.
- **Law 12 and Rule 8:** defaults are named constants (`NO_ATTRS`, `NO_CLASS`, `NO_ATTR_LIST`); check:diff 0.
- **Patch conditions:** patches only when a stage was remembered, the stage id and size signature (grid opening tag without class, plus cell count) match, the paint has no `studio-scrim`, `#app` still has `.body` and `.grid`, the body and grid keep their index, the top-level tag lists match and the child counts match. Otherwise it returns false before or the caller mounts in full.
- **Partial mutation:** `sync` can replace some children and then return false (a tag change at a later index, or a piece that does not parse to exactly one node). The following `mountHtml` then writes the full new HTML, because a changed paint differs from `lastHtml`; only an identical paint could be skipped, and an identical paint changes nothing. No stale DOM was seen in any live run.
- **`<template>` parsing:** `makeNodes` parses each authored piece with a template element; pieces are whole top-level regions, body children or cell buttons, so no table or other special parsing context applies. Replaced nodes keep working because the maker's click handling is delegated.
- **noteHtml:** after a successful patch, `noteHtml(html)` records the patched string as `lastHtml`, so the M1-1a identical-repaint skip stays correct afterwards. No path mounts `#app` outside `mount()`, the "Can't open" write, which calls both `dropStage()` and `forgetMount()`.
- **cellsHtml maps:** `marksBy`, `linksBy` and `seatsBy` only set a key when absent, so the first entry wins, the same as `placed.find`, `links.find` and `objs.find`. `coversBy` is set membership, which matches `placedAt` (last covering object wins) because that result is only used as a null check for `data-obj`. Duplicate entries on one cell therefore render as before.
- **m1-1a-shell test change:** only the source check `"  mountHtml(root, html);\n"` became `"mountHtml(root, html);\n"`, because the call is now indented inside the fallback branch. The other assertions in that test (forgetMount before the "Can't open" write, exactly one direct `root.innerHTML =`, no replaceChildren, replaceWith or append) are unchanged. No M1-1a guarantee is weakened.

## 6. Live Chrome (trial against base 20a664d9, 390x500 touch, demo project)

The Maker site was built for the trial and the base and served on two local ports. Both ran the same actions side by side. On the trial, the `#app` innerHTML setter was wrapped to count writes, and `#app`, `.grid` and every cell button were tagged to see which nodes survive. After each step the trial's `#app` HTML was compared with the base's, with blob URLs normalised.

| Step | Trial result | Parity with base |
|---|---|---|
| Open Paint tool (adds a region) | 1 write, full mount | equal |
| Pick water | 0 writes, grid kept, 54/54 cells kept | equal |
| Paint 4,1 with scroll 120 (or 90, 100) | 0 writes, `#app` and grid kept, only 4,1 replaced, it shows t-water, scroll kept | equal |
| Paint 4,2, then 5,2 | 0 writes, grid kept, only the painted cell and the previous selection replaced | equal |
| Identical repaint (dev write of the same text) | 0 writes, 0 cell replacements | equal |
| Switch to floor, repaint 4,1 | 0 writes, grid kept, 3 cells replaced | equal |
| Objects tool, tap 1,8 | 0 writes, grid kept, 2 cells replaced | equal |
| Cell tap with no tool (cell sheet opens), then close | 1 write each, full mount (region added or removed) | equal |
| Identical repaint with the cell sheet open | 0 writes, grid and all cells kept | equal |
| Unit Move (dock appears), move to 2,1 (dock goes, undo float appears) | move: 0 writes, grid kept, 2 cells replaced | equal |
| Objects ghost placement (dock appears), move ghost | 0 writes while the dock stays, grid kept | equal |
| Map resize 6x9 to 7x9 (toast appears), close menu | resize and menu close: 1 write each, full mount; first paint removes the toast: 1 write; later paints: 0 writes, grid kept, scroll 100 kept | equal |
| Add stage (new 1x1 stage, "Stage 2"), then switch back to Demo stage | stage switch: 1 write, full mount; painting on the returned stage: 0 writes, grid kept | equal (only the generated new stage id differs) |
| Studio Sheet (Unit page) open and Back to Stage, close menu, pick water, paint | open and back: 1 write each, full mount; paint after return: 0 writes, grid kept, 2 cells replaced | equal |
| Effect studio open and Back to Stage, close menu, paint | open and close: 1 write each, full mount; paint after return: 0 writes, grid kept | equal |
| My games, reopen the project, paint | leaving and reopening: full mount; paint: 0 writes, grid kept | equal (only the generated project id differs) |
| Test, Back to maker (twice) | return: 1 write, full mount, scroll 90 kept; paint after return: 0 writes, grid kept | equal |
| "Can't open" for a missing project, Back to maker, reopen, paint | "Can't open" shown, Back shows My games; paint after reopen: 0 writes, grid kept, only the painted cell replaced | equal |
| Page and console errors | none | none |

Cell taps and buttons still act after patching, so delegated listeners and cell identity behave as on the base.

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`
- .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780` (sha256 fe8dcf6c...)
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`
- tools/f3c-trial (9ca3f329), tools/f3c-b-trial (2f26cb95), src/core (711040ec), src/sim (c1c58bfc) trees equal 7a9c4f9e.

## Notes (not blocking)

1. Guide wording: the Known limits say non-Studio sheets over the Stage "are patched as regions, and the grid stays". That holds while such a sheet is open and a cell is edited. Opening or closing the cell sheet, the tool sheet or the game menu adds or removes a top-level region, so that paint mounts in full (1 `#app` write, grid replaced), which the first Known-limits sentence already allows. Behaviour is correct; the sentence is only loose.
2. Returning from Test or from the Studio Sheet clears the picked paint, as on the base. The next cell tap then opens the cell sheet (full mount); patching resumes once a paint is picked again.
3. 398 of 400 counted lines leaves the builder 2 lines of room. A builder must not exceed 400.
4. Horizontal scroll was not separately exercised; vertical stage scroll was kept across patched and full paints.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; check paste L1, L2, L4, L5 and branch; box-paths and raw grep on the kit.
2. Fresh anonymous clone; read origin/main.
3. Extract the diff block; git apply --check on 7a9c4f9e and 20a664d9; apply on 7a9c4f9e and write the tree; apply on 20a664d9; compare blobs with the Files table; bash scripts/step-size.sh HEAD.
4. npm ci; npm run green; tools tsc; root tsc; eslint; Checks r1, M1-1a and M1-1a2 tests; npm test with TMPDIR at a fresh empty folder, then count entries; box-paths on changed files.
5. Build the Maker site through tools/maker/build.ts for the trial and the base; serve both on non-zero ports; in headless Chrome create a demo project on each, wrap the trial's `#app` innerHTML setter, tag nodes, run the steps in section 6 and compare writes, node identity, scroll and normalised `#app` HTML.
6. b2s smoke three times on non-zero ports with the full Chrome path; pins and do-not-touch trees.
