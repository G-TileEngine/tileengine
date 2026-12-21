# QA kit review: Step M1-1h r1 v2 kit (Part 1, shell chrome slice h: live Maker chrome, studioShell, Recentre fix, CN-035 Empty template), re-check after the Unit editor fix

QA & Build Guard, 21 Dec 2026, 21:45 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and neither staged kit was edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The one must-fix from the r1 kit review is fixed. The Maker home module now puts `unitPage()` straight inside its `<div class="scrim studio-scrim">`, so the Unit editor (Knight) is exactly one `section.sheet.studio` at 0,0, full width, with no horizontal overflow, at 390x844 and 360x800, both from the Game menu Units list and from the dock Units slot. It matches the base fdd8ee72 Unit editor layout. The v2 kit, paste, reference diff, tree, all 17 blobs, size and every gate reproduce, and the chrome, Recentre, painting Done and Empty 14x18 results are unchanged from r1.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | folder 755; step-m1-1h.md, paste-chatA.txt and SHA256SUMS all 444 (rechecked at the end, unchanged) |
| sha256sum -c SHA256SUMS | step-m1-1h.md OK, paste-chatA.txt OK |
| step-m1-1h.md | sha256 `98b98d51146134b0f0840a735d6654ba64d48dd05c7f9ad01312c48a5c475df2` (as claimed), 737 lines; reference diff on lines 68 to 722 |
| paste-chatA.txt | sha256 `2ac0794293efb3f1fbb09e5b4b646ff4f5c91559f738186afda60a69442f0de4` (as claimed), 10 lines |
| SHA256SUMS | sha256 `73468d753dbc651006c6d42e65726c36ee627be8a33f7d89e76b399f3e157e58` (as claimed) |
| box-paths | node tools/checks/box-paths.ts PASS on the v2 kit files |
| raw grep | same hits as r1 only: the standard L4 environment line of the paste (TMPDIR set to the system temp folder), diff and table lines naming the Maker home module, and the b2s smoke line naming the Chrome binary. No box path. |
| r1 kit | folder m1-1h still 755, files 444, sums OK, hashes unchanged (step 4c00e8a0, paste c16ef5c3, sums 23e1f4bd), mtimes unchanged at 20:22 London |

## 2. r1 to v2 changes

Every changed line between the r1 and v2 kits was read.

- Paste: L3 FLOOR target 1500 becomes 1501; L5 guide sha256, 737 lines, EA trial commit 58e7404d and tree fdc22e43; L10 checks 1501/0, FLOOR 1501. L1, L2, L4, L6 to L9 unchanged.
- Guide prose: the studioShell bullet adds that the Maker home module puts unitPage() straight inside its scrim and no longer wraps it in a second sheet studio, so the Unit editor has exactly one sheet studio and fills the screen from 0,0. Tests bullet and Tests list: m1-1h-chrome.test.ts goes from 4 to 5 tests, with test 5 described; FLOOR 1496 to 1501.
- Files table: tests/FLOOR 3d86ec6 to 9f43b76, m1-1h-chrome.test.ts f9e959a to 7d2a657, the Maker home module 3f3b974 to 9703e2e. The other 14 blobs are unchanged.
- Reference diff: FLOOR 1501; the new fifth test; the home module line drops the inner sheet wrapper. Nothing else in the diff changed.
- Verification: 1501, 338 changed lines (+307 -31), empty-TMPDIR 1501/0, smoke port 18943; the Unit editor line now states one section with data-studio unit, rect from 0,0, Back to Stage at 32,32, scrollWidth equal to clientWidth; adds that the Effect editor, Units list, Effects list and Stages & maps each draw one un-nested sheet studio, and that the Effect editor opens over the Effects list, which stays mounted behind it.
- No new CEO ruling, no scope change.

Code difference between the r1 trial tree 079c7f37 and the v2 tree fdc22e43: exactly 3 files, 19 insertions and 2 deletions: the home module wrapper removal, the new test, FLOOR 1500 to 1501.

## 3. origin/main and reference diff

- origin/main is `fdd8ee72699ba33347479473801c279cad43daae` (FLOOR 1496). gh-pages is `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`.
- `git apply --check` passes on fdd8ee72 and the diff applies cleanly.
- Applied tree `fdc22e43f1a19cb3f68cf3597d7efcca528a8e0b`, as claimed. Exactly the 17 files of the Files table.
- All blobs match the Files table: empty map 6f92b84, FLOOR 9f43b76, f2a2 test c7047cf, f4a test 19800af, m1-1h test 7d2a657, app.css 69a239f, chrome d07c599, effects d9f2b06, game-menu 3007bc6, home 9703e2e, icons fa3f789, stage af3f20a, starter 0d5e247, studio 35ee526, tokens 9d4b55d, tool-bar 97cdd77, units 151f4bc.
- `bash scripts/step-size.sh fdd8ee72`: 338 changed lines (+307 -31), as claimed, under the 400 cap.
- tests/FLOOR is 1501.
- studioShell callers: effects.ts (effect editor), game-menu.ts (Stages & maps, Units list, Effects list) and units.ts (unitPage). Each of the first group places studioShell directly inside a scrim studio-scrim; home.ts now does the same for unitPage. No caller wraps studioShell in another sheet studio.

## 4. Gates

| Gate | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1501 tests, 1501 pass, 0 fail; check:floor OK (pass 1501, floor 1501); typecheck, tools typecheck, lint, deps, check:state, check:law, check:diff pass; exit 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint / depcruise | exit 0 / 0 violations |
| check:state / check:law / check:diff | OK / OK / 0 findings, also 0 against fdd8ee72 |
| npm test with TMPDIR at a fresh empty scratch folder | 1501 pass, 0 fail, 0 leftover entries |
| targeted suites (m1-1h-chrome, f4a-tools, f2a2-menu-kit, m1-1e-starter) | 19 tests, 19 pass |
| checks-box-paths | 7/7 |
| b2s smoke, ports 19211, 19212, 19213 | each 37 ok, 0 FAIL, SMOKE PASS; HUD outside the board 0 px differ at 390 and 360 in each run; b2s SHA256SUMS still 4/4 OK |

Pins and do-not-touch trees, all unchanged: body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s SHA256SUMS `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`; package.json `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`. Trees equal on base and tip: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 5. Live headless Chrome (touch, built Maker, v2 and base fdd8ee72)

Unit editor (Knight), v2:

| Path and size | .sheet.studio count | nested | sheet | Back to Stage | scrollWidth / clientWidth |
|---|---|---|---|---|---|
| Game menu, Units, Knight, 390x844 | 1 (SECTION data-studio unit, parent scrim studio-scrim) | 0 | 0,0 390 wide | 32,32 160.8x44, hit-tests to itself | 390 / 390 |
| dock Units, Knight, 390x844 | 1 | 0 | 0,0 390 wide | 32,32 160.8x44 | 390 / 390 |
| Game menu, Units, Knight, 360x800 | 1 | 0 | 0,0 360 wide | 32,32 160.8x44 | 360 / 360 |
| dock Units, Knight, 360x800 | 1 | 0 | 0,0 360 wide | 32,32 160.8x44 | 360 / 360 |
| base fdd8ee72, 390x844 | 1 (DIV data-studio unit) | 0 | 0,0 390 wide | 32,32 160.8x44 | 390 / 390 |

- Back to Stage from the Unit editor returns to the Units list; a second Back returns to the stage with the 6-slot dock and the same camera transform. Screenshots at 390 and 360 show the editor edge to edge, the same as base.
- r1 v1 had 2 nested sheets here, inner at 16,16, outer scrollWidth 422 at 390 and 392 at 360. Fixed.

Other Studio Sheets, v2:
- Units list, Effects list, Stages & maps: one SECTION sheet studio each at 0,0, scrollWidth equal to clientWidth at 390 and 360; Back to Stage returns to the stage.
- Effect editor (Archer spark): two .sheet.studio in the DOM, but nested count 0: the Effects list and the Effect editor are sibling scrims, each at 0,0 and full width with scrollWidth equal to clientWidth at 390 and 360. The Effects list Back is covered by the editor on top; the editor Back hit-tests to itself. Back from the editor returns to the Effects list, then to the stage. This matches EA's note.

Default chrome, v2, unchanged from r1:
- Dock at 390: Paint, Walls, Objects, Units, Move, More, each 59.7x56; at 360 each 54.7x56. All hit-test to themselves.
- Pills: Undo, Map, Play, More, each 44x44. All hit-test to themselves.
- Recentre 12,120 98.7x44 at both sizes, hit-tests to itself; no overlaps with dock or pills.
- Painting (tile sheet, Ground Floor, Done chip): Done 299.5,706 64.5x48 at 390 and 269.5,662 at 360, hit-tests to s:done; no overlap with Recentre or the Undo chip.
- Page overflow 0 in both directions at 390 and 360.
- Empty project: saved map 14x18, terrain 252, one ground layer with tileset null and 252 tiles; stage draws 252 cells in 14 columns.
- 0 console or page errors in every run.

## Notes (not blocking)

1. Carried from the r1 kit review: a tap on an empty tile while dock Move waits ends the wait but sets the note "Tap a unit or object to move".
2. Carried: Studio Sheet sections measure 876 px tall at 390x844 because sheet padding is added outside the 100dvh height; the page does not scroll. Older behaviour.
3. Carried: the placed-object title test checks the source text rather than the rendered title.
4. The earlier r1 kit review doc was not found in the shared folder at the time of this re-check; this re-check did not write to or remove it.

## Repro

1. Check v2 kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; diff the r1 and v2 kits; confirm the r1 kit hashes and mtimes; box-paths and raw grep.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 68 to 722; git apply --check and apply on fdd8ee72; write the tree; compare blobs with the Files table; bash scripts/step-size.sh fdd8ee72. Apply the r1 reference diff separately and diff the two trees.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted suites; checks-box-paths; npm test with TMPDIR at a fresh empty scratch folder, then count entries.
5. b2s smoke three times on distinct ports; pins and do-not-touch trees.
6. Build the Maker from the committed v2 tree and from base fdd8ee72, serve both, and in headless Chrome with touch at 390x844 and 360x800 open the Unit editor from the Game menu Units list and from dock Units, reading the .sheet.studio count, nesting, rect, Back to Stage box and scrollWidth; open the Effects list, Effect editor and Stages & maps; measure dock, pills, Recentre and painting Done; create an Empty project and read the saved map.
