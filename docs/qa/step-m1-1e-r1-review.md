# QA review: Step M1-1e r1 branch handback (Part 1, Step M1-1e, Empty project starter-pack and recipe access, lazy copy), branch step/m1-1e-r1-chatA

QA & Build Guard, 21 Dec 2026, London (UTC+0). Fresh anonymous clone, TMPDIR on the same filesystem. No EA verify script was run, and locked kits and pushed docs were not edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch is the approved r1 kit reference diff byte for byte on the kit commit, with the 3-file handback on top. Every gate passes on the tip, apart from an intermittent failure of the existing, untouched qa-35g5a test (note 1). In the built Maker from the tip, in real headless Chrome at 390x844 and 360x800, a new Empty project is saved lean, the first Floor paint copies only the starter tileset PNG (66398 bytes), oak-400-32 copies only its PNG (585 bytes, drawn 150x207), and Moss Crate copies only its recipe (929 bytes, drawn 57x81). Undo and Redo write #app innerHTML 0 times and keep the same #app and .grid nodes. Continue after a reload draws the same board with the saved files unchanged. house-red-32 is refused on the 1x1 map without copying, and after a resize to 4x4 it places and copies only its PNG (1173 bytes). The Demo project matches base 0d6d859a for M1-1b, M1-1d and the Play HUD. No blockers. Opening the PR and merging still waits for the CEO's typed OK.

## 1. Git, ancestry and trees

| Item | Result |
|---|---|
| origin/main | `0d6d859abc75b3e49e61b01f5f258f6c05b30133`, child of 8545e15d; adds only docs/maker/steps/step-m1-1e.md (517 lines), sha256 `c87864e71923ce943dd1311167f0e68f16200cdd2912db6d3f0759e7855da77d`, byte-identical to the staged kit guide; FLOOR 1473 |
| Branch tip | origin/step/m1-1e-r1-chatA = `a939dd7bfa8984a0ed4ac733c94cc2418a165166`, tree `8d579bb52fb7e76470587567bd31efebe4d70591` |
| Code head | `0830c5a1c94fd851bd801a9875738beb5acba330`, tree `894b01a57e99b29782f1434cd2f48c5721db6218`, parent 0d6d859a |
| Commits on branch | exactly two (origin/main..tip = 2): code commit 0830c5a1, handback commit a939dd7b |
| Branch diff vs kit | `git diff 0d6d859a 0830c5a1` sha256 `5aa5fd48d9716dff0dbca74b54c1f3c83f66a2c1435d2f56ebb26a22723acb12`, byte-identical to the kit reference diff (guide lines 53 to 495) |
| Files at 0830c5a1 | only the 7 expected: M tests/FLOOR, A tests/tools/m1-1e-starter.test.ts, M home.ts, map-pictures.ts, recipe-pictures.ts, stage.ts, A starter.ts |
| Blobs at 0830c5a1 (and tip) | FLOOR 3ffc420, m1-1e-starter.test.ts c42ecff, home ade2298, map-pictures ce88e25, recipe-pictures 7433a51, stage 2dd4935, starter 6852e3b: all match the Files table |
| Step size | `bash scripts/step-size.sh 0d6d859a` at 0830c5a1 and at a939dd7b: 274 changed lines (+256 -18), under the 400 cap |
| Handback commit | `git diff --name-status 0830c5a1 a939dd7b`: only A handback/step-m1-1e/r1/HANDBACK.md, changed-files.txt, stat.txt |
| Guide on branch | docs/maker/steps/step-m1-1e.md unchanged from 0d6d859a |
| Remote refs | gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`; step/m1-1e-r1-chatA is the only m1-1e branch |

## 2. Handback (handback/step-m1-1e/r1)

- changed-files.txt equals `git diff --name-status 0d6d859a 0830c5a1` (7 files). stat.txt equals `git diff --stat 0d6d859a 0830c5a1` (7 files, 256 insertions, 18 deletions).
- HANDBACK.md claims match reality: guide sha256 c87864e7... and 517 lines, base 0d6d859a, code head 0830c5a1, tree 894b01a5, branch name, green 1477/0 with FLOOR 1477, tools tsc 0, check:diff 0 against 0d6d859a, step size 274 (+256 -18), Checks r1 7/7, b2s 37 ok SMOKE PASS on port 8977 with HUD 0 px differ outside the board, pins, test sha256 02166b15... and blob c42ecff, four tests, gh-pages 081c9b94, no banned glyphs or `kind === ` in tools/maker.
- The line references are correct: action gate home.ts:49, setStarter home.ts:448, starterEmpty starter.ts:28, starterBytes starter.ts:82, starterGround starter.ts:96, starterPlace starter.ts:106 called at stage.ts:580, starterSave stage.ts:114 called at stage.ts:126 and 135, painted stage.ts:208, starterMetaIn map-pictures.ts:49, starterRecipeDoc recipe-pictures.ts:34.
- It explains that the code tree differs from the EA trial tree 57dc5dc7 because the branch starts from the kit commit, which is correct.
- It notes the builder ran Node v22.24.0 and did not re-run npm ci because node_modules was already installed; this review ran npm ci and Node v24.24.0 with the same results.
- Builder smoke used port 8977 with a Chromium build because google-chrome was not on its PATH. This review re-ran b2s with Google Chrome, three times, all passing.
- No false claim and no stale reference found.
- handback-paths.py: `handback paths: 0 hits`. box-paths PASS on all 3 files. Raw grep: 0 hits.

## 3. Gates on tip a939dd7b (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1477 tests, 1477 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1477, floor 1477) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint | exit 0 |
| depcruise | exit 0, 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 (base 0d6d859a, clean tree) |
| Empty-TMPDIR npm test | runs 1 and 2: 1476/1 on the existing qa-35g5a test; run 3: 1477/1477 pass, 0 fail; 0 leaked entries each time (note 1) |
| Checks r1 / M1-1a / M1-1a2 / M1-1b / M1-1c / M1-1d / M1-1e tests | 7/7, 11/11, 4/4, 6/6, 6/6, 3/3, 4/4 |
| b2s smoke | Google Chrome, ports 19401, 19402, 19403: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; 2D canvas resizes 0; HUD and page outside the board 0 px differ at 390 and 360. b2s SHA256SUMS 4/4 OK |

## 4. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`; package-lock.json unchanged
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim, src/editor, data/templates unchanged against 0d6d859a
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## 5. Live Chrome (built Maker from tip a939dd7b, headless Google Chrome, touch; Demo compared with base 0d6d859a)

| Check | 390x844 | 360x800 |
|---|---|---|
| New Empty project saved files | catalogue/slice.json, map, project.json, setup, stage; no assets/, no recipes/ | same |
| Objects picker in the Empty project | oak-400-32, house-red-32, oak-417-32, Moss Crate, each with a picture | same |
| Paint Floor, leave Paint tool | cell and Paint chips draw the starter pictures; adds tileset meta and assets/asset_1acb525986a436a3.png (66398 B) only | same |
| Place oak-400-32 | 150x207; adds only assets/asset_07aac8f778572536.png (585 B); house, oak-417 and Moss Crate not copied | same |
| Undo oak / Redo oak / Undo oak | oak gone, ground stays / oak back / oak gone; #app innerHTML writes 0, replaceChildren 0, same #app and .grid; oak PNG kept | same |
| Place Moss Crate | 57x81; adds only recipes/moss-crate@1.json (929 B) | same |
| Undo / Redo Moss Crate | crate gone / crate back, same board; #app innerHTML writes 0, same nodes; recipe kept | same |
| Reload, My games, Continue | same ground and Moss Crate; saved files unchanged | same |
| Copied bytes vs demo template | SHA-256 prefixes of the stored tileset PNG, oak PNG and Moss Crate recipe equal the shipped demo template files | same |
| Test on Empty project | "Place a unit on this stage to test it." (no units, out of scope) | same |
| house-red-32 on 1x1 | "Can't stand here", no Place here, nothing drawn, files unchanged (no assets/) | same |
| Resize Empty 1x1 to 4x4 (Stages & maps, map menu, Resize) | 16 cells; resize copies nothing | same |
| Paint then place house-red-32 on 4x4 at 1,1 | Place here offered, draws 240x198; adds only assets/asset_4e35d3f410735c07.png (1173 B) | same |
| Demo: Objects chips | oak-400-32, house-red-32, oak-417-32, Moss Crate, same as base | same |
| Demo: .body.stage padding; margins L/R, T/B; Recentre | 0px; 51/51, 134/134; 98.66x44 (same as base) | 0px; 36/36, 112/112; 98.66x44 (same as base) |
| Demo: tap centre of 4,1 under Oak 4,2 crown (M1-1d) | selects 4,2 (same as base) | selects 4,2 (same as base) |
| Demo: Play HUD #recentre | 88.92x48, visible, in view | 88.92x48, visible, in view |
| Demo files after the checks; page overflow; page and console errors | unchanged; none; none | unchanged; none; none |

## Notes (not blocking)

1. The existing qa-35g5a test (tests/tools/qa-35g5a.test.ts, unchanged by this branch, as are tools/device-page) failed in the first two empty-TMPDIR `npm test` runs with empty stdout from the device-page check CLI. The third run passed 1477/0, and `npm run green` passed 1477/0. The same intermittent failure was seen in the kit review, where later runs also passed. It is not an M1-1e defect.
2. After an oak Redo in an Empty project, the stage file is rewritten in compact JSON (307 to 291 bytes). The content is otherwise the same. Same as noted in the kit review; harmless.
3. Build law on the branch is the same as the approved kit, since the code diff is byte-identical: no clock, rAF or timer added; UNIT and TILE pipes unchanged; no chess trees; own Maker entry; Law 12 named defaults; Law 13 starter URL map bounded by the demo template's pictures.

## Repro

1. Fresh anonymous clone; fetch all heads; read origin/main, gh-pages and origin/step/m1-1e-r1-chatA; check parents, trees and the commit count; compare the guide on main with the staged kit.
2. `git diff 0d6d859a 0830c5a1` against guide lines 53 to 495; name-status and blobs against the Files table; bash scripts/step-size.sh 0d6d859a at the code head and the tip; name-status of the handback commit.
3. Read the 3 handback files; compare changed-files.txt and stat.txt with git; check the quoted hashes, counts and line references; box-paths, raw grep and handback-paths.py.
4. On the tip: npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted test files; npm test with TMPDIR at a fresh empty scratch folder, then count entries; b2s smoke three times on distinct ports with the full Chrome path; pins and do-not-touch trees.
5. Build the Maker from the tip and from base 0d6d859a, serve both locally, and in headless Chrome with touch at 390x844 and 360x800 run the Empty and Demo checks above, listing OPFS files with sizes and SHA-256 prefixes and counting #app innerHTML writes across Undo and Redo.
