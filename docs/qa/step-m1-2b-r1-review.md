# QA branch review: Step M1-2b r1 (Part 1, Item 2, slice b: time-of-day lighting regimes), branch step/m1-2b-r1-chatA

QA & Build Guard, 21 Dec 2026, 18:35 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no locked kit or pushed review doc was edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch holds exactly the reviewed kit. The code diff from 85f5340b to the code head b7689b2a is byte-identical to the embedded reference diff in docs/maker/steps/step-m1-2b.md, and all 13 blobs match the Files table. The tip adds only the 3-file handback, whose changed-files and stat match git and whose claims check out. Every gate passes on the tip. In real headless Chrome with touch at 390x844 and 360x800, at 1x and DPR 3, the tip's Test board plays day, morning, evening and night as four distinct looks; day matches the base 85f5340b board apart from small animated patches that also differ between base runs; stage over project (project night, stage morning) plays morning; stage.lighting null with project evening plays evening and stays null as stored. The shader's regime uniform reads 0, 1, 2, 3. GL equals the JS reference run with the expected regime, 0 px off by more than 2, worst 1, at the default zoom and at s 1, in all six cases and all four views. Shafts stay flat stepped strips and no Bayer / checker dots return. #recentre is visible, in view and hit-tested. Overflow 0, 0 console or page errors. No blockers.

## 1. Refs and history

| Ref | Value |
|---|---|
| origin/main | `85f5340b130e8c6bc7033d69e5ee4b2cd911b6b1`, parent 0eb65bac; adds only docs/maker/steps/step-m1-2b.md (sha256 `207b721497c85118f1fe7db93f7166d91db4b6954a2fb501164551440ec732df`) and docs/qa/step-m1-2b-r1-kit-review.md (sha256 `5735d6fcfce51e62280463f4ee7a07f90093a84174d992c25e9b8486078d77b7`) |
| origin/gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched) |
| origin/step/m1-2b-r1-chatA tip | `25159d1b19ed98cedb861a5057011d8d9ab53ef6`, tree `52b6fb9d119f713c2704960a42ed9c43edb3e65c`, "docs(handback): step M1-2b r1" |
| code head | `b7689b2ad51804726932d6df84e8aba64e83f048`, tree `c6b2ed85e510e419c89e76f7a176aff17f0c51d3`, parent 85f5340b, "feat(render): step M1-2b r1 time-of-day lighting regimes" |
| merge-base with main | 85f5340b |

- origin/main..tip is exactly two commits: b7689b2a then 25159d1b.
- Author and committer of both commits: G-TileEngine <G-TileEngine@users.noreply.github.com>.
- Commit messages: raw grep for box paths 0 hits.
- Code head vs main: the 13 Files-table files only, +305 -27.
- Tip vs main: the same 13 files plus handback/step-m1-2b/r1/HANDBACK.md, changed-files.txt and stat.txt, 16 paths in all. The tip differs from the code head only by the 3 handback files.
- Reference diff from the guide (sha256 `bc56513e2626260f1c4e47a6604306d9e56317a2ed0fe91d5abeebf728b80326`, 569 lines): byte-identical to the code head's diff against 85f5340b.
- Blobs at b7689b2a, equal to the Files table: load index f278f00, lighting 45d182a, read-project f860f46, sun-gl c52ce61, raf-driver c1daa36, render index 83b1c6c, sun 283c9e4, FLOOR 9639a4c, lighting test 87b899f, lighting-regimes test 8cb2aed, art 132da3c, looks 85bbe61, page 9cee499.
- `bash scripts/step-size.sh 85f5340b`: 332 changed lines (+305 -27), under the 400 cap.

## 2. Handback handback/step-m1-2b/r1/

- Exactly 3 files.
- changed-files.txt equals `git diff --name-status 85f5340b b7689b2a` (13 rows).
- stat.txt equals `git diff --stat 85f5340b b7689b2a` (13 files, +305 -27).
- HANDBACK.md: base 85f5340b, code head b7689b2a and tree c6b2ed85 are correct; step file sha256 and 660 lines correct; green 1496/0, floor 1496, tools tsc 0, check:diff 0, Checks r1 7/7, step size 332 (+305 -27), b2s 37 ok SMOKE PASS with HUD 0 px differ, and the pin lines all match this review. Test sha256 9c6b6c57... and 8b5efea4... and blobs 87b899f and 8cb2aed match. Cited line numbers point at the named symbols (lighting.ts 6, 9, 16, 33; read-project.ts 153; sun.ts 45, 52, 71, 76, 110; sun-gl.ts 42, 176; raf-driver.ts 37, 124; page.ts 34, 64, 70, 71; looks.ts 33, 77). The action gate and saveStage cites (home.ts 49, 224) point at those functions, and tools/maker is unchanged.
- Box paths: `handback-paths.py handback/step-m1-2b` prints "handback paths: 0 hits"; box-paths PASS on the folder and each file; raw grep 0 hits.
- Note: the builder ran its smoke on Chromium revision 1259 rather than Google Chrome, as it states. This review ran b2s on Google Chrome 157 and got the same result.

## 3. Gates on tip 25159d1b (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1496 tests, 1496 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1496, floor 1496); tests/FLOOR 1496 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (202 modules, 571 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 (base 85f5340b); check-diff against 85f5340b also 0 |
| Empty-TMPDIR npm test | 1496 tests, 1496 pass, 0 fail; 0 entries left |
| Targeted suites | lighting.test.ts 3/3; lighting-regimes.test.ts 5/5; sun.test.ts 6/6; sun-gate.test.ts 2/2; Checks r1 checks-box-paths 7/7 |
| U4 gate line | "U4 gate: 22279 px off by more than 2, worst 42" |
| b2s smoke | Google Chrome 157.0.8103.78, ports 19741, 19742, 19743, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS @390 s 7 and s 1, @360 s 6 and s 1: 0 px off by more than 2, worst 1; HUD and page outside the board 0 px differ at 390 and 360 |

## 4. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK)
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim, tools/export: 0 changed paths against origin/main
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## 5. Live Chrome (dev-built Maker from tip 25159d1b, headless Google Chrome, touch; base 85f5340b built and compared)

Lighting was written into the saved project's stored project.json / stage file, the maker reloaded, Continue, Test; camera x 0, y 0 at the default zoom. Pixel transfers used binary buffers encoded as base64, not JSON arrays.

| Case | Stored | Regime uniform | Board vs base day | GL vs JS (expected regime), default zoom and s 1 |
|---|---|---|---|---|
| day | nothing | 0 | identical at 360 dpr 3; elsewhere only small animated patches (632 to 3136 px) of the kind that also differ between base runs | 0 off > 2, worst 1 |
| morning | project morning | 1 | differs from base day across the board; paler, cooler | 0 off > 2, worst <= 1 |
| evening | stage evening | 2 | differs across the board; golden amber | 0 off > 2, worst <= 1 |
| night | project night | 3 | differs across the board; darker blue-green | 0 off > 2, worst <= 1 |
| stage over project | project night, stage morning | 1 | same as morning (identical at 390; only animated patches differ at 360) | 0 off > 2, worst <= 1 |
| stage null | project evening, stage null (kept null after Test) | 2 | same as evening (only animated patches differ) | 0 off > 2, worst <= 1 |

| View | GL capture, default zoom | GL capture, s 1 | Mean board RGB day / morning / evening / night | Board period-2 oscillation day / morning / evening / night | #recentre |
|---|---|---|---|---|---|
| 390x844 dpr 1 | s 2, 196x333 | 391x665 | 75.4/78.8/40.6; 74.8/82.3/50.0; 88.4/81.4/31.9; 42.9/52.6/45.0 | 3.99 / 3.99 / 3.85 / 4.26% (base day 3.97%) | 88.92x48, x 233.1 to 322.0, visible, in view, hit-tested |
| 390x844 dpr 3 | s 7, 168x285 | 1171x1993 | 86.8/89.2/41.8; 85.0/91.9/51.3; 101.2/92.3/32.8; 47.8/57.4/45.6 | 4.59 / 4.65 / 4.32 / 4.95% (base day 4.59%) | same |
| 360x800 dpr 1 | s 2, 181x311 | 361x621 | 81.1/84.2/41.2; 80.0/87.3/50.7; 94.8/87.0/32.4; 45.6/55.3/45.4 | 4.32 / 4.35 / 4.06 / 4.61% (base day 4.29%) | 88.92x48, x 207.1 to 296.0, same |
| 360x800 dpr 3 | s 6, 181x311 | 1081x1861 | 81.1/84.2/41.2; 80.0/87.3/50.7; 94.8/87.0/32.4; 45.6/55.3/45.4 | 4.32 / 4.35 / 4.06 / 4.60% (base day 4.32%) | same |

All 48 GL comparisons (6 cases x 4 views x 2 zooms): 0 px off by more than 2, worst 0 or 1. The non-day regimes' GL output compared with the day JS reference is off on every art pixel (65268 at 390 dpr 1, 47880 at 390 dpr 3, 56291 at 360), so the comparison is regime-sensitive. Period-2 oscillation on the art-pixel grid stays at the day level in every regime, so no checker dots return. Overflow 0 / 0 and 0 console or page errors in every case and view. Figures agree with the kit review. The demo stores no nightVariant, so the night swap is covered by the unit test and the kit review's code audit.

## Notes (not blocking)

1. The builder's handback says Node v22.24.0; this review used Node v24.24.0. Results agree.
2. The kit-review notes still apply: lighting-regimes.test.ts test 3 builds a sky-row set without asserting on it, and picturesFor loads night art in every regime.

## Repro

1. Fresh anonymous clone; git ls-remote for main, gh-pages and step/m1-2b-r1-chatA; log origin/main..tip; diff --name-status against main at code head and tip.
2. Extract the reference diff from docs/maker/steps/step-m1-2b.md on main (lines 74 to 642) and compare it with the code head's diff against 85f5340b; compare the 13 blobs with the Files table; bash scripts/step-size.sh 85f5340b.
3. Compare handback changed-files.txt and stat.txt with git; check HANDBACK.md claims and line cites; handback-paths.py, box-paths and raw grep.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted suites; npm test with TMPDIR at a fresh empty scratch folder, then count entries; b2s smoke three times on distinct ports; pins and do-not-touch trees.
5. Build the dev Maker from the tip and from base 85f5340b, serve both, and in headless Chrome with touch at 390x844 and 360x800, dpr 1 and 3: New project, Continue, Create; for each case write lighting into the stored project and stage files, reload, Continue, Test; fix the camera at x 0, y 0 and the default zoom; screenshot and cut the board; read the regime uniform and compare GL read-back with the JS reference run with the expected regime at the default zoom and s 1; compare boards across cases and with base; measure period-2 oscillation on the art-pixel grid; check #recentre, overflow and errors.
