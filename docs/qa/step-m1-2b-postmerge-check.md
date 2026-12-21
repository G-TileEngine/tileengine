# QA post-merge check: Step M1-2b r1 (Part 1, Item 2, slice b: time-of-day lighting regimes), PR #187

QA & Build Guard, 21 Dec 2026, 19:11 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no locked kit or pushed review doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

origin/main fee175d0 is the merge of PR #187. Its tree 52b6fb9d is identical to the reviewed branch tip 25159d1b, and git diff between them is empty. The merge brings exactly the 13 Files-table files plus the 3 handback files, at 332 counted lines (+305 -27). Every gate passes on main, all pins and do-not-touch trees are unchanged, and the live Maker from main plays day, morning, evening and night, stage over project and stage.lighting null as in the branch review at 390x844 and 360x800, at 1x and DPR 3. gh-pages is untouched.

## 1. Refs and merge integrity

| Item | Result |
|---|---|
| origin/main | `fee175d08e760034361546bdea7e40f36d9df277`, "Merge PR #187: Step M1-2b r1: Time-of-day lighting regimes" |
| Tree | `52b6fb9d119f713c2704960a42ed9c43edb3e65c`, equal to tip 25159d1b |
| Parents | `85f5340b130e8c6bc7033d69e5ee4b2cd911b6b1` and `25159d1b19ed98cedb861a5057011d8d9ab53ef6` |
| git diff 25159d1b fee175d0 | empty (0 lines) |
| Author / committer | G-TileEngine <G-TileEngine@users.noreply.github.com> for both |
| Merge message and handback | merge message raw grep 0 hits; `handback-paths.py handback/step-m1-2b` prints "handback paths: 0 hits"; box-paths PASS; a raw grep matches only one repo file path in HANDBACK.md line 63 (the maker home module), not a box path |
| git diff --name-status 85f5340b fee175d0 | exactly 16 paths: the 13 Files-table files and handback/step-m1-2b/r1/HANDBACK.md, changed-files.txt, stat.txt |
| bash scripts/step-size.sh 85f5340b | 332 changed lines (+305 -27), under the 400 cap |
| docs/maker/steps/step-m1-2b.md | sha256 `207b721497c85118f1fe7db93f7166d91db4b6954a2fb501164551440ec732df`, unchanged |
| docs/qa/step-m1-2b-r1-kit-review.md | sha256 `5735d6fcfce51e62280463f4ee7a07f90093a84174d992c25e9b8486078d77b7`, unchanged |
| tests/FLOOR | 1496 |
| origin/gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched) |
| origin/step/m1-2b-r1-chatA | still `25159d1b19ed98cedb861a5057011d8d9ab53ef6` |

Blobs on main match the Files table: load index f278f00, lighting 45d182a, read-project f860f46, sun-gl c52ce61, raf-driver c1daa36, render index 83b1c6c, sun 283c9e4, FLOOR 9639a4c, lighting test 87b899f, lighting-regimes test 8cb2aed, art 132da3c, looks 85bbe61, page 9cee499.

## 2. Gates on origin/main fee175d0 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1496 tests, 1496 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1496, floor 1496) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (202 modules, 571 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0; also `node scripts/check-diff.ts 85f5340b`: findings 0 |
| Empty-TMPDIR npm test | 1496 tests, 1496 pass, 0 fail; 0 entries left |
| Targeted suites | lighting.test.ts 3/3; lighting-regimes.test.ts 5/5; sun.test.ts 6/6; sun-gate.test.ts 2/2; checks-box-paths 7/7 |
| U4 gate line | "U4 gate: 22279 px off by more than 2, worst 42" |
| b2s smoke | Google Chrome 157.0.8103.78, ports 19841, 19842, 19843, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS @390 s 7 and s 1, @360 s 6 and s 1: 0 px off by more than 2, worst 1; HUD and page outside the board 0 px differ at 390 and 360 |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK)
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim, tools/export: 0 changed paths against 85f5340b

## 4. Live Chrome (dev-built Maker from main fee175d0, headless Google Chrome, touch; base 85f5340b built and compared)

Lighting was written into the saved project's stored project.json / stage file, the maker reloaded, Continue, Test; camera x 0, y 0 at the default zoom. Pixel transfers used binary buffers encoded as base64, not JSON arrays.

| Case | Stored | Regime uniform | Board vs base day | GL vs JS (expected regime), default zoom and s 1 |
|---|---|---|---|---|
| day | nothing | 0 | identical in all four views | 0 off > 2, worst 1 |
| morning | project morning | 1 | differs across the board; paler, cooler | 0 off > 2, worst <= 1 |
| evening | stage evening | 2 | differs across the board; golden amber | 0 off > 2, worst <= 1 |
| night | project night | 3 | differs across the board; darker blue-green | 0 off > 2, worst <= 1 |
| stage over project | project night, stage morning | 1 | same as morning (identical at 390 dpr 1; only small animated patches, 2304 to 7742 px, differ elsewhere) | 0 off > 2, worst <= 1 |
| stage null | project evening, stage null (kept null after Test) | 2 | same as evening (only small animated patches, 256 to 10878 px, differ) | 0 off > 2, worst <= 1 |

| View | GL capture, default zoom | GL capture, s 1 | Mean board RGB day / morning / evening / night | Board period-2 oscillation day / morning / evening / night | #recentre |
|---|---|---|---|---|---|
| 390x844 dpr 1 | s 2, 196x333 | 391x665 | 75.4/78.8/40.6; 74.9/82.3/50.0; 88.4/81.4/31.9; 42.9/52.6/45.0 | 3.99 / 3.97 / 3.83 / 4.24% (base day 3.99%) | 88.92x48, x 233.1 to 322.0, visible, in view, hit-tested |
| 390x844 dpr 3 | s 7, 168x285 | 1171x1993 | 86.8/89.2/41.8; 85.0/91.9/51.3; 101.2/92.3/32.8; 47.8/57.4/45.6 | 4.59 / 4.65 / 4.32 / 4.93% (base day 4.59%) | same |
| 360x800 dpr 1 | s 2, 181x311 | 361x621 | 81.1/84.2/41.2; 80.0/87.3/50.7; 94.8/87.0/32.4; 45.6/55.3/45.4 | 4.32 / 4.35 / 4.08 / 4.60% (base day 4.32%) | 88.92x48, x 207.1 to 296.0, same |
| 360x800 dpr 3 | s 6, 181x311 | 1081x1861 | 81.1/84.2/41.2; 80.0/87.3/50.7; 94.8/87.0/32.4; 45.6/55.3/45.4 | 4.32 / 4.33 / 4.06 / 4.61% (base day 4.32%) | same |

All 48 GL comparisons (6 cases x 4 views x 2 zooms): 0 px off by more than 2, worst 0 or 1. The non-day regimes' GL output compared with the day JS reference is off on every art pixel (65268 at 390 dpr 1, 47880 at 390 dpr 3, 56291 at 360), so the comparison is regime-sensitive. Period-2 oscillation on the art-pixel grid stays at the day level in every regime, so no checker dots return. Overflow 0 / 0 and 0 console or page errors in every case and view. All live figures match the branch review. The demo stores no nightVariant, so the night swap is covered by the unit test and the kit review's code audit.

## Repro

1. Fresh anonymous clone; git ls-remote for main, gh-pages and step/m1-2b-r1-chatA; check the merge commit, tree and parents; git diff 25159d1b fee175d0; git diff --name-status 85f5340b fee175d0; bash scripts/step-size.sh 85f5340b; guide and kit review sha256; tests/FLOOR; blobs; box-paths and raw grep on the merge message and handback.
2. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff and check-diff against 85f5340b; targeted suites; npm test with TMPDIR at a fresh empty scratch folder, then count entries; b2s smoke three times on distinct ports; pins and do-not-touch trees.
3. Build the dev Maker from main and from base 85f5340b, serve both, and in headless Chrome with touch at 390x844 and 360x800, dpr 1 and 3: New project, Continue, Create; for each case write lighting into the stored project and stage files, reload, Continue, Test; fix the camera at x 0, y 0 and the default zoom; screenshot and cut the board; read the regime uniform and compare GL read-back with the JS reference run with the expected regime at the default zoom and s 1; compare boards across cases and with base; measure period-2 oscillation on the art-pixel grid; check #recentre, overflow and errors.
