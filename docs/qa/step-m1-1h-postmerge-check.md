# QA post-merge check: Step M1-1h r1 (Part 1, Step M1-1h, Live Maker chrome), PR #188

QA & Build Guard, 21 Dec 2026, 23:45 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no locked file was edited. Nothing pushed, merged or published.

## Verdict: PASS

The merge commit 885aec2b on origin/main has tree 1e228d55, identical to the reviewed branch tip 9dc22553, and the diff between them is empty. Every gate passes on 885aec2b. In headless Chrome at 390x844 and 360x800 (touch), the Maker built from 885aec2b shows the 6-slot dock, the 4 pills, Recentre at (12, 120) clear of the painting Done chip, and the Unit editor (Knight) as a single studio sheet at (0, 0) with no horizontal overflow, from both the dock and the Game menu. The Empty project is 14x18 with 252 tiles. 0 console or page errors.

## 1. Git and merge integrity

| Ref | Value |
|---|---|
| origin/main | `885aec2bd8d7960b9d5e90691f839f03e17b87d5`, "Merge PR #188: Step M1-1h r1: Live Maker chrome" |
| parents | `08685e25e06b419657a8ae142520b247d9f06c98` and `9dc22553e33484867eb40f77bd89ad12a9f1cf43` |
| tree | `1e228d55e5ef07d304b796b58d36624a499a7604`, equal to 9dc22553 tree 1e228d55 |
| origin/gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched) |

- `git diff 9dc22553 885aec2b` is empty.
- `git diff --name-status 08685e25 885aec2b`: exactly 20 files, the 17 Files-table files (empty map, FLOOR, f2a2-menu-kit test, f4a-tools test, m1-1h-chrome test, app.css, chrome.ts, effects.ts, game-menu.ts, the Maker home module, icons.ts, stage.ts, starter.ts, studio.ts, tokens.css, tool-bar.ts, units.ts) plus handback/step-m1-1h/r1/HANDBACK.md, changed-files.txt and stat.txt.
- The 17 blobs on 885aec2b equal the reviewed branch blobs: 6f92b84, 9f43b76, c7047cf, 19800af, 7d2a657, 69a239f, d07c599, d9f2b06, 3007bc6, 9703e2e, fa3f789, af3f20a, 0d5e247, 35ee526, 9d4b55d, 97cdd77, 151f4bc.
- `bash scripts/step-size.sh 08685e25e06b419657a8ae142520b247d9f06c98`: 338 changed lines (+307 -31), normal, under the 400 cap.
- Author and committer of the merge and both branch commits: G-TileEngine with the users.noreply.github.com email.
- `node tools/checks/box-paths.ts handback/step-m1-1h/r1`: box-paths PASS.
- origin/main unchanged on re-check at the end; working tree clean.

## 2. Gates on 885aec2b (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1501 tests, 1501 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1501, floor 1501); tests/FLOOR 1501; check:diff findings 0 |
| root tsc / tools tsc | exit 0 / exit 0 |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (202 modules, 571 dependencies) |
| check:state / check:law | OK / OK |
| Empty-TMPDIR npm test | exit 0; 1501 tests, 1501 pass, 0 fail, 0 cancelled; 0 entries left |
| Targeted suites | checks-box-paths 7/7; checks-box-paths, m1-1h-chrome, f4a-tools, f2a2-menu-kit together 22/22 |
| b2s smoke | Google Chrome 157, ports 19411, 19412, 19413, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS with 0 px off by more than 2, worst 1, at 390 s 7 / s 1 and 360 s 6 / s 1; HUD ungraded 0 px differ outside the board at 390 and 360 |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK)
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94: identical trees on 885aec2b and 08685e25

## 4. Live Chrome spot-check (Maker built from 885aec2b, headless Google Chrome 157, touch)

| Check | 390x844 | 360x800 |
|---|---|---|
| Bottom dock | 6 slots (Paint, Walls, Objects, Units, Move, More), each 59.7x56, all hit-test to themselves | 6 slots, each 54.7x56, all hit-test to themselves |
| Top-right pills | 4, each 44x44, hit-test to themselves | same |
| Recentre | at 12,120, 98.7x44, hit-tests to itself | same |
| Overlaps / page overflow | 0 / 0 | 0 / 0 |
| Painting Done (tile tapped, Floor chosen) | at 299.5,706, 64.5x48, hit-tests to itself; Recentre stays at 12,120; no overlap | at 269.5,662, 64.5x48, hit-tests to itself; no overlap |
| Unit editor (Knight) from dock Units | exactly 1 SECTION .sheet.studio (data-studio unit), 0 nested, at 0,0, 390 wide, scrollWidth = clientWidth 390; Back to Stage at 32,32, 160.8x44; Back returns to the Units list, then the stage | 1 sheet, 0 nested, at 0,0, scrollWidth = clientWidth 360; Back at 32,32; returns cleanly |
| Unit editor (Knight) from Game menu Units | same: 1 sheet, 0 nested, at 0,0, no horizontal overflow, Back at 32,32; returns to the Units list, then the stage | same |
| Empty project | stage 252 cells in 14 columns; saved map 14x18, terrain 252, one ground layer with 252 tiles; after first paint and closing Paint: tileset asset_1acb525986a436a3, 252 painted | same |
| Console / page errors | 0 | 0 |

## Notes (not blocking)

1. The painting Done chip shows when painting starts from a tapped tile. Closing the Paint tool sheet ends painting (it commits like Done), so the chip is not shown on that path. Expected from the code, same as the branch review path.
2. Carried: Studio Sheet sections are taller than the viewport (876 px at 390x844, 832 px at 360x800) because sheet padding is added outside the 100dvh height; no horizontal overflow.
3. The branch review doc step-m1-1h-r1-review.md is intact: mode 444, sha256 8267ae86eaea08dd6c4a56bcbc47fe0871a44b777b9af1593622c23ca7b13d98.

## Repro

1. Fresh anonymous clone; fetch; verify origin/main 885aec2b, its parents and tree, 9dc22553 tree, git diff 9dc22553 885aec2b, origin/gh-pages; git diff --name-status 08685e25 885aec2b (20 files); author and committer emails; box-paths on the handback.
2. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state; check:law; npm test with TMPDIR at a fresh empty scratch folder, then count entries; targeted suites.
3. b2s smoke three times on distinct ports (arguments: repo path, then port); pins and do-not-touch trees.
4. Build the Maker from 885aec2b, serve it, and in headless Chrome with touch at 390x844 and 360x800 create a Demo project and measure the dock, pills and Recentre; tap a tile, choose Floor, and measure the Done chip; open Knight from dock Units and from Game menu Units and read the .sheet.studio count, nesting, rect, Back box and scrollWidth; create an Empty project and read the saved map from OPFS.
