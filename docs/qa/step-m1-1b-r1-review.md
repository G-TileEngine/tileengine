# QA review: Step M1-1b r1 branch hand-back (kit revision r2, Maker camera and Recentre pill), ChatA

QA & Build Guard, 20 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run. No locked kit or pushed doc was edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch is exactly the r2 kit: 2 commits on the kit commit 4b59d2fd, only the 8 Files-table paths changed in the code commit, all 8 blobs match the guide, and the code diff is byte-equal to the r2 reference diff. The hand-back is the 3 expected files and its claims check out. Every gate, the leak check and the b2s smoke reproduce on Node v24. In real headless Chrome at 390x844 and 360x800 the B1 and B2 fixes hold, the persistent stage DOM and Studio Sheet restore work, and there are no page or console errors.

## 1. Git, ancestry and integrity

| Item | Result |
|---|---|
| origin/main | `4b59d2fd7b66e5eb80c6eb60d52bd8f695c64ec9`, the M1-1b kit commit; parent e84a8b51; adds only docs/maker/steps/step-m1-1b.md (465 lines) |
| Guide on 4b59d2fd | sha256 `dbb391bc81e750b484706b113b94a0a7e4d1d1e4e64aadb10240dc9acfc1bd9d`, byte-identical to the staged r2 kit guide |
| Branch tip | `2e4e9399bdbc622619d1277f10dbc82b71eb2dc1`, tree `15d1f5557825c0659efefd73b1f7193fb1d845c2` |
| Code head | `692c34cd19f1e3bc15e07c8ede39a4697cf232cd`, tree `d3dd55f7663c01be2a94a0f6a1939e89f3abbcac`, parent 4b59d2fd |
| Commits on base | 2 (code head, then hand-back) |
| Code diff | `git diff 4b59d2fd 692c34cd` sha256 `ee0e879be050d2e222568054ed08605c142c3896116ae966297634c2e50fffbb`, byte-identical to the r2 kit reference diff (guide lines 60 to 445) |
| Blobs | FLOOR d1d4b21, m1-1b-camera.test.ts c3c74d3, app.css 2776f1b, camera.ts fd1e13d, home.ts 66fcfb9, stage.ts 9a448fc, studio.ts 317ebb4, hud.ts 5fb8812: all match the Files table |
| Step size | `bash scripts/step-size.sh 4b59d2fd` at 692c34cd: 270 changed lines (+265 -5), under the 400 cap |
| Hand-back commit | 692c34cd..2e4e9399 adds only handback/step-m1-1b/r1/HANDBACK.md, changed-files.txt and stat.txt |
| Guide | unchanged between 4b59d2fd and the tip |
| Remote refs | only step/m1-1b-r1-chatA for this step; no stray retry refs. gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` |

The code tree d3dd55f7 differs from the EA trial tree a7672ad4 only because the branch is cut from the kit commit, which adds the guide. The code diff is the same.

## 2. Hand-back audit

- Files: HANDBACK.md, changed-files.txt, stat.txt.
- changed-files.txt lists the 8 code paths with their M/A status, matching `git diff --name-status 4b59d2fd 692c34cd`. stat.txt is identical to `git diff --stat 4b59d2fd 692c34cd`. There is no diff.patch in this hand-back set; the paste asks for these 3 files.
- HANDBACK.md quotes code head 692c34cd, tree d3dd55f7, base 4b59d2fd, guide sha256 dbb391bc..., green 1464/0 with FLOOR 1464, check:diff 0 against 4b59d2fd, step size 270 (+265 -5), tools tsc 0, b2s 37 ok SMOKE PASS with HUD 0 px differ, the pins, and the test sha256 ee523c59..., which matches the shipped test. It says npm ci was not re-run because node_modules was already installed, and that its smoke used Chromium headless shell. QA re-ran everything from a clean npm ci on Node v24 with Google Chrome, with the same results.
- `handback-paths.py handback/step-m1-1b`: handback paths: 0 hits. box-paths PASS. Raw grep hits are only the suffix of the repo path tools/maker/<home file>.ts, not a box path.

## 3. Gates on the tip 2e4e9399 (Node v24)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1464 tests, 1464 pass, 0 fail, 0 cancelled, 0 skipped; check:floor OK (1464, floor 1464) |
| root tsc / tools tsc | exit 0 / exit 0 |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 (base 4b59d2fd) |
| Empty-TMPDIR npm test | 1464/1464 pass, then 0 entries left |
| Checks r1 / M1-1a / M1-1a2 / M1-1b | 7/7, 11/11, 4/4, 6/6 |
| b2s smoke | Google Chrome, ports 19281, 19282, 19283: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; check 11 at 390 and 360: texStorage2D 0, GL canvas unchanged, 2D canvas resizes 0; check 4 at 390 and 360: HUD and page outside the board 0 px differ. b2s SHA256SUMS 4/4 OK |

## 4. Live Chrome (Maker built from 2e4e9399, headless Google Chrome, touch, demo project)

| Check | 390x844 | 360x800 |
|---|---|---|
| B1a demo 6x9 | padding 0px; margins L/R 51/51, T/B 134/134 | padding 0px; 36/36, 112/112 |
| B2 grow 6x9 to 24x24 | `0, 15.71, 0.5804`, 14.00 tiles across, left edge at 0 | `0, 19.43, 0.5357`, 14.00 tiles across |
| B1b wheel in / out, unclamped | drift 0 px / 0 px | 0 px / 0 px |
| B1b pinch out / in, unclamped | drift 0 px / 0 px | 0 px / 0 px |
| Drag pan past 12 px, water picked | pans, no tile changed | same |
| Edit tap while panned and zoomed | floor to water, 0 `#app` writes, `#app` and `.grid` same nodes, camera kept | same |
| Studio Sheet (Knight) then Back to Stage | camera kept exactly | same |
| B1c 24x24 at scale 2, top-left | grid left/top = body left/top | same |
| B1c 24x24 at scale 2, bottom-right | grid right 390 = body 390, bottom 775 = 775, 0 px clip | right 360 = 360, bottom 731 = 731, 0 px clip |
| Recentre pill | 98.7x44 px, right edge 378, not clipped, on top; resets to `0, 15.71, 0.5804` | 98.7x44 px, right edge 348; resets to `0, 19.43, 0.5357` |
| B2 shrink panned and zoomed 24x24 to 6x9 | `51, 134, 1`, margins 51/51, 134/134 | `36, 112, 1`, margins 36/36, 112/112 |
| Play / Test HUD #recentre | 88.9x48 px, not clipped, no overflow | 88.9x48 px, not clipped, no overflow |
| Page and console errors | none | none |

## 5. Pins and do-not-touch

- tools/art-bake/body.ts blob 4977e22c; .dependency-cruiser.cjs blob 6fa4688e
- src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f
- package.json sha256 577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25; scripts/check-law.sh sha256 2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f
- tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc: equal to 4b59d2fd
- gh-pages 081c9b94

## Notes (not blocking)

1. The camera key holds map size but not view size, so a viewport change without a repaint or gesture can keep the old camera until the next pan, zoom or repaint. Same as the r2 kit review.
2. The builder's own helper review listed risks that belong to the guide's reference code (a pointer released outside the stage body, stage chrome, wider desktop frames). The phone checks at 390 and 360 passed.

## Repro

1. Fresh anonymous clone; fetch all heads; read origin/main, the branch tip, parents and trees; compare the guide on 4b59d2fd with the staged r2 kit.
2. Compare `git diff 4b59d2fd 692c34cd` with guide lines 60 to 445; compare blobs with the Files table; step size at 692c34cd; diff stat of the hand-back commit; list remote refs.
3. Read the 3 hand-back files; compare changed-files.txt and stat.txt with git; run handback-paths.py, box-paths and raw grep.
4. Check out the tip; npm ci; npm run green; root and tools tsc; eslint; targeted tests; npm test with TMPDIR at a fresh empty folder, then count entries.
5. b2s smoke three times with the full Chrome path; pins and do-not-touch trees.
6. Build the Maker with tools/maker/build.ts, serve locally, and run the live checks in section 4 at 390x844 and 360x800.
