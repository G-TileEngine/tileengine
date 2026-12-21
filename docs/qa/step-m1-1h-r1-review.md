# QA branch review: Step M1-1h r1 (Part 1, Step M1-1h, Live Maker chrome), branch step/m1-1h-r1-chatA

QA & Build Guard, 21 Dec 2026, 23:10 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no locked file was edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch holds exactly the approved v2 kit. The code head tree ada9465c is byte-identical to the v2 reference diff applied on the base 08685e25, and all 17 blobs match the Files table at both the code head and the tip. The tip adds only the 3-file handback, whose changed-files and stat match git and whose claims check out. Every gate passes on the tip. In real headless Chrome at 390x844 and 360x800 (touch), the 6-slot dock, the 4 pills, Recentre, the painting Done chip and the Unit editor opened from both the Game menu and the dock all behave as in the v2 kit review; the r1 must-fix (nested studio sheet in the Unit editor) is gone. The base 08685e25 still shows painting Done hit-testing to Recentre. No blockers.

## 1. Refs and history

| Ref | Value |
|---|---|
| origin/main | `08685e25e06b419657a8ae142520b247d9f06c98`, parent fdd8ee72; "docs(maker): step M1-1h r1 guide and QA kit review"; adds only docs/maker/steps/step-m1-1h.md (sha256 `98b98d51146134b0f0840a735d6654ba64d48dd05c7f9ad01312c48a5c475df2`, 737 lines, byte-equal to the approved v2 kit guide) and docs/qa/step-m1-1h-r1-kit-review.md (sha256 `2fd87f2740f988029bc61978087fcf24472cc8535345c212c88c8d87e18b0423`, byte-equal to the v2 kit review, "OK TO SEND") |
| origin/gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched) |
| origin/step/m1-1h-r1-chatA tip | `9dc22553e33484867eb40f77bd89ad12a9f1cf43`, tree `1e228d55e5ef07d304b796b58d36624a499a7604`, "docs(handback): step M1-1h r1" |
| code head | `40f7c81f47a1387857e91b7b59128392d7027b04`, tree `ada9465c5da852ee75f7e77469d452b6bae58011`, parent 08685e25, "feat(maker): step M1-1h r1 live maker chrome" |
| merge-base with main | 08685e25 |

- All refs match the Chief Of Staff claims. Both branch commits use the noreply author and committer.
- origin/main..tip is exactly two commits: 40f7c81f then 9dc22553.
- Code head vs main: the 17 Files-table files only.
- Tip vs main: the same 17 files plus handback/step-m1-1h/r1/HANDBACK.md, changed-files.txt and stat.txt; exactly 20 files, no other path.
- v2 reference diff from the guide (lines 68 to 722) applied on 08685e25 gives tree ada9465c, equal to the code head tree; git diff between the reference tree and 40f7c81f is empty. So the code head is byte-for-byte identical to the approved v2 reference, with no delta to inspect.
- Blobs at 40f7c81f and 9dc22553, all equal to the reference tree and the Files table: empty map 6f92b84, FLOOR 9f43b76, f2a2-menu-kit c7047cf, f4a-tools 19800af, m1-1h-chrome test 7d2a657, app.css 69a239f, chrome d07c599, effects d9f2b06, game-menu 3007bc6, home 9703e2e, icons fa3f789, stage af3f20a, starter 0d5e247, studio 35ee526, tokens 9d4b55d, tool-bar 97cdd77, units 151f4bc.
- `bash scripts/step-size.sh 08685e25e06b419657a8ae142520b247d9f06c98`: step-size: 338 changed lines (+307 -31) against 08685e25: 150-400: normal. Under the 400 cap.

## 2. Handback handback/step-m1-1h/r1/

- Exactly 3 files.
- changed-files.txt equals `git diff --name-status 08685e25 40f7c81f` (17 rows).
- stat.txt equals `git diff --stat 08685e25 40f7c81f`.
- HANDBACK.md: step file sha256 98b98d51... and 737 lines correct; base 08685e25, code head 40f7c81f and tree ada9465c correct; green 1501/0, floor 1501, FLOOR 1501, tools tsc 0, check:diff 0, Checks r1 7/7, step size 338 (+307 -31), b2s on port 18943 with 37 ok, SMOKE PASS, GL equals JS (worst 1) and HUD 0 px differ, and the pin lines all match this review. Test sha256 62985733...c628 and blob 7d2a657 match.
- Helper 1 line cites: all 18 were checked against the code head. 16 land on the named symbol. Two are within one or two lines of it: the Maker home module at line 162 (the studioBack call is on line 163) and at line 174 (the studioOpen call is on line 175). Harmless.
- CEO mentions: only the standing rule that Chief Of Staff publishes, and only after the CEO's typed OK. No CEO ruling is fabricated.
- Box paths: box-paths PASS; raw grep for the box prefixes finds only repo-relative source file names, and no box path.
- Note: the builder ran its smoke on Chromium revision 1259 rather than Google Chrome, as it states. This review ran b2s on Google Chrome 157 and got the same result.

## 3. Gates on tip 9dc22553 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1501 tests, 1501 pass, 0 fail, 0 cancelled; check:floor OK (pass 1501, floor 1501); tests/FLOOR 1501; all sub-gates OK; check:diff 0 (base 08685e25) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations |
| check:state / check:law | OK / OK |
| check:diff | findings 0 (default); findings 0 against 08685e25 |
| Empty-TMPDIR npm test | first attempt was aborted by a parallel job on this review's side (1 test cancelled, pending promise); rerun in a fresh empty folder: 1501 tests, 1501 pass, 0 fail, 0 cancelled; 0 entries left |
| Targeted suites | checks-box-paths 7/7; m1-1h-chrome, f4a-tools, f2a2-menu-kit, m1-1e-starter together 19/19 |
| b2s smoke | Google Chrome, ports 19311, 19312, 19313, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS with 0 px off by more than 2, worst 1, at 390 s 7 / s 1 and 360 s 6 / s 1; HUD ungraded 0 px differ at 390 and 360 |

## 4. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK)
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94: identical trees on the tip and origin/main
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`; working tree clean; refs unchanged on re-check at the end.

## 5. Live Chrome (Maker built from tip 9dc22553, headless Google Chrome 157, touch; base 08685e25 built for comparison)

| Check | 390x844 | 360x800 |
|---|---|---|
| Bottom dock | 6 slots (Paint, Walls, Objects, Units, Move, More), each 59.7x56, all hit-test to themselves | 6 slots, each 54.7x56, all hit-test to themselves |
| Top-right pills | 4 (Undo, Map, Play, More), each 44x44, hit-test to themselves | same |
| Recentre | at 12,120, 98.7x44 | at 12,120 |
| Overlaps / page overflow | 0 / 0 both directions | 0 / 0 |
| Painting Done | at 299.5,706, hit-tests to itself; no overlap with Recentre or the Undo chip | at 269.5,662, hit-tests to itself |
| Base 08685e25 painting Done | Recentre at 279.3,724 over Done at 299.5,713; Done hit-tests to Recentre | Recentre at 249.3,680 over Done at 269.5,669; Done hit-tests to Recentre |
| Unit editor (Knight) from Game menu Units | exactly 1 .sheet.studio (SECTION, data-studio unit), 0 nested, at 0,0, full width, scrollWidth = clientWidth; Back to Stage at 32,32, 160.8x44; Back 1 returns to Units list, Back 2 to stage | same |
| Unit editor (Knight) from dock Units | same: 1 sheet, 0 nested, 0,0, no horizontal overflow, Back at 32,32, returns cleanly | same |
| Stages & maps, Units list, Effects list | one sheet each at 0,0, no overflow; Back returns to stage | same |
| Effect editor | opens over the Effects list as a sibling scrim (2 sheets, 0 nested); Back returns to the Effects list, then the stage | same |
| Levels | stays a bottom sheet | same |
| Walls | opens Paint with Wall block pressed; a second tap closes it | same |
| Move | "Tap a unit or object to move"; tapping Knight shows "Moving Knight · Tap a tile" with Cancel | same |
| Resize re-clamp | camera y 130.5 to 30.5 on shrink; restored on grow | 108.5 to 8.5; restored |
| Test HUD #recentre | 88.9x48, not clipped, hit-tests to itself, no overflow | same |
| Empty project | stage 252 cells in 14 columns; saved map 14x18, terrain 252, one ground layer, 252 tiles; first paint (Floor on 3,3) then closing Paint gives tileset asset_1acb525986a436a3 and 252 painted, kept after reload | same |
| Console / page errors | 0 in every run | 0 |

Note on the Empty first paint: read while the Paint sheet was still open, the saved map still showed tileset null and 0 painted. After the Paint sheet was closed and the save flushed, the starter tileset and 252 painted tiles were saved, matching the v2 kit review. This was a read-timing artefact of the check, not a defect.

## Notes (not blocking)

1. Carried from the kit reviews: after tapping a unit in dock Move, the hint "Tap a unit or object to move" stays visible next to "Moving Knight · Tap a tile".
2. Carried: Studio Sheet sections are taller than the viewport because sheet padding is added outside the 100dvh height; the page does not scroll horizontally. Older behaviour.
3. Carried: the placed-object title test checks the source text rather than the rendered title.
4. The r1 (NOT OK TO SEND) kit review doc was not in the shared folder during this review; this review did not write to or remove it.

## Repro

1. Fresh anonymous clone; fetch; verify origin/main 08685e25, origin/gh-pages 081c9b94, origin/step/m1-1h-r1-chatA 9dc22553 (tree 1e228d55), HEAD^ 40f7c81f (tree ada9465c), merge-base with main; git diff --name-status origin/main..tip (20 files).
2. Extract guide lines 68 to 722 from docs/maker/steps/step-m1-1h.md; apply on 08685e25; write the tree; compare with ada9465c; compare the 17 blobs at 40f7c81f and 9dc22553 with the Files table; bash scripts/step-size.sh 08685e25.
3. Read the 3 handback files; diff changed-files.txt and stat.txt against git; check the HANDBACK cites; box-paths and raw grep on the handback and the diff.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff (default and against 08685e25); targeted suites; checks-box-paths; npm test with TMPDIR at a fresh empty scratch folder, then count entries.
5. b2s smoke three times on distinct ports; pins and do-not-touch trees.
6. Build the Maker from 9dc22553 and from 08685e25, serve both, and in headless Chrome with touch at 390x844 and 360x800 measure the dock, pills, Recentre and painting Done; open the Unit editor from the Game menu and from the dock and read the .sheet.studio count, nesting, rect, Back box and scrollWidth; open Stages & maps, Units, Effects, Effect editor, Walls, Move, Test; resize; create an Empty project, paint Floor on 3,3, close Paint, and read the saved map from OPFS.
