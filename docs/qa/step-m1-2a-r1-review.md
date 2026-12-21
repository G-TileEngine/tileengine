# QA branch review: Step M1-2a r1 (Part 1, Item 2, slice a: stepped bands replace Bayer in JS and GL), branch step/m1-2a-r1-chatA

QA & Build Guard, 21 Dec 2026, 15:12 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no locked kit or pushed review doc was edited. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch holds exactly the reviewed kit. The code diff from f6446d11 to the code head 950b359d is identical to the embedded reference diff in docs/maker/steps/step-m1-2a.md (apart from the index lines), and all 6 blobs match the Files table at the code head and the tip. The tip adds only the 3-file handback, whose changed-files and stat match git and whose claims check out. Every gate passes on the tip. In real headless Chrome with touch at 390x844 and 360x800, at 1x and DPR 3, the tip's Test board shows flat stepped shaft strips and flat sky rows with the base's Bayer speckle gone, GL equals the JS reference with 0 px off by more than 2 (worst 1) at the default zoom and at s 1, and the pattern figures match the kit review exactly. No blockers.

## 1. Refs and history

| Ref | Value |
|---|---|
| origin/main | `f6446d11671bb5692a1a6490d504be8bea4888d0`, parent 287b96c6; adds only docs/maker/steps/step-m1-2a.md (sha256 `822b6ea8ef9d0695a06e43f51fbf930a1cfb6cb4a20c319a4ecd938157c9b589`) and docs/qa/step-m1-2a-r1-kit-review.md (sha256 `001376588cded150617faf98f0ab54e17d233cae6dbe517e1c1d1e8e63d1d69f`) |
| origin/gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched) |
| origin/step/m1-2a-r1-chatA tip | `6cea539601ac94d71235facb3766433bad39ad6a`, tree `14f7a3f1073537eec0d8ce3daa00cb59b19b6b0b`, "docs(handback): step M1-2a r1" |
| code head | `950b359d35bb97c09b2736a916ad04a105d5f107`, tree `70386c05c112c8fcc168ab60a623e6be5f0128de`, parent f6446d11, "feat(render): step M1-2a r1 stepped bands replace Bayer" |
| merge-base with main | f6446d11 |

- origin/main..tip is exactly two commits: 950b359d then 6cea5396.
- Author and committer of both commits: G-TileEngine <G-TileEngine@users.noreply.github.com>.
- Commit messages: box-paths PASS; raw grep 0 hits.
- Code head vs main: the 6 Files-table files only (all M), +74 -39.
- Tip vs main: the same 6 files plus handback/step-m1-2a/r1/HANDBACK.md, changed-files.txt and stat.txt, 9 paths in all. The tip differs from the code head only by the 3 handback files.
- Reference diff from the guide (sha256 `1c80b19ce38dbab9d5b0eb5793add3180cb4c45c0a7ce844ca767b078d77f130`, 255 lines): identical to the code head's diff against f6446d11.
- Blobs at 950b359d, equal to the Files table: sun-gl 828c816, index dd87319, sun eb41b90, FLOOR d310a7d, sun-gate 4faaada, sun test f1c4101.
- `bash scripts/step-size.sh f6446d11`: 113 changed lines (+74 -39), under the 400 cap.

## 2. Handback handback/step-m1-2a/r1/

- Exactly 3 files.
- changed-files.txt equals `git diff --name-status f6446d11 950b359d` (6 rows).
- stat.txt equals `git diff --stat f6446d11 950b359d` (6 files, +74 -39).
- HANDBACK.md: base f6446d11, code head 950b359d and tree 70386c05 are correct; step file sha256 and 334 lines correct; green 1488/0, floor 1488, tools tsc 0, check:diff 0, Checks r1 7/7, step size 113 (+74 -39), b2s 37 ok SMOKE PASS with HUD 0 px differ, and the pin lines all match this review. Test sha256 25af7dcc... and dfe9d5bb... and blobs f1c4101 and 4faaada match. Cited line numbers point at the named symbols (sun.ts 15, 17, 39, 40, 54, 58, 59, 93, 95; sun-gl.ts 54, 58; index.ts 23).
- Box paths: `handback-paths.py handback/step-m1-2a` prints "handback paths: 0 hits"; box-paths PASS. A raw grep for the path prefixes hits only one repo file path on line 63 (the maker home module), which is not a box path; an anchored raw grep finds 0 hits.
- Note: the builder ran its smoke on Chromium revision 1259 rather than Google Chrome, as it states. This review ran b2s on Google Chrome 157 and got the same result.

## 3. Gates on tip 6cea5396 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1488 tests, 1488 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1488, floor 1488); tests/FLOOR 1488 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 (base f6446d11); check-diff against f6446d11 also 0 |
| Empty-TMPDIR npm test | 1488 tests, 1488 pass, 0 fail; 0 entries left |
| Targeted suites | sun.test.ts + sun-gate.test.ts 8/8; Checks r1 checks-box-paths 7/7 |
| U4 gate line | "U4 gate: 22279 px off by more than 2, worst 42" |
| b2s smoke | Google Chrome 157.0.8103.78, ports 19641, 19642, 19643, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS @390 s 7 and s 1, @360 s 6 and s 1: 0 px off by more than 2, worst 1; HUD and page outside the board 0 px differ at 390 and 360 |

## 4. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK)
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim, tools/export: 0 changed paths against origin/main
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`

## 5. Live Chrome (dev-built Maker from tip 6cea5396, headless Google Chrome, touch; base f6446d11 built and compared)

Pixel transfers used binary buffers encoded as base64, not JSON arrays.

| Check | 390x844 dpr 1 | 390x844 dpr 3 | 360x800 dpr 1 | 360x800 dpr 3 |
|---|---|---|---|---|
| Look, tip vs base | stepped bands, no dots (base: speckle) | same | same | same |
| Period-2 oscillation, board, base to tip | 16.99% to 9.46% | 19.99% to 11.07% | 18.35% to 10.22% | 18.35% to 10.22% |
| Period-2 oscillation, 32 sky art rows, base to tip | 48.70% to 14.09% | 48.87% to 14.57% | 48.99% to 14.27% | 48.99% to 14.27% |
| GL vs JS, tip, default zoom | s 2, 196x333: 0 off > 2, worst 1 | s 7, 168x285: 0 off > 2, worst 1 | s 2, 181x311: 0 off > 2, worst 1 | s 6, 181x311: 0 off > 2, worst 1 |
| GL vs JS, tip, s 1 | 391x665: 0 off > 2, worst 1 | 1171x1993: 0 off > 2, worst 1 | 361x621: 0 off > 2, worst 0 | 1081x1861: 0 off > 2, worst 1 |
| GL vs JS, base | same figures | same figures | same figures | same figures |
| #recentre | 88.92x48, x 233.1 to 322.0, visible, in view, hit-tested | same | 88.92x48, x 207.1 to 296.0, same | same |
| Overflow x / y; console and page errors | 0 / 0; none | 0 / 0; none | 0 / 0; none | 0 / 0; none |

- Tables on the tip at the Test views 168x285 and 181x311 (32 art px tiles): every sky row is flat; the first 32 rows are 16, 14, ..., 2 sixteenths, 4 rows each, then 0 (8 steps); shaft levels 0, 1 and 2 appear.

## Notes (not blocking)

1. The builder's handback says Node v22.24.0; this review used Node v24.24.0. Results agree.
2. The kit-review notes still apply: the U4 gate pins the digest and the distance to the dithered r6b checkpoint, level 3 is never reached at the measured peak, and the shader's unused `layer` helper and two Bayer comments are cosmetic.

## Repro

1. Fresh anonymous clone; git ls-remote for main, gh-pages and step/m1-2a-r1-chatA; log origin/main..tip; diff --name-status against main at code head and tip.
2. Extract the reference diff from docs/maker/steps/step-m1-2a.md on main and compare it with the code head's diff against f6446d11; compare the 6 blobs with the Files table; bash scripts/step-size.sh f6446d11.
3. Compare handback changed-files.txt and stat.txt with git; check HANDBACK.md claims and line cites; handback-paths.py, box-paths and raw grep.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted suites; npm test with TMPDIR at a fresh empty scratch folder, then count entries; b2s smoke three times on distinct ports; pins and do-not-touch trees.
5. Build the dev Maker from the tip and from base f6446d11, serve both, and in headless Chrome with touch at 390x844 and 360x800, dpr 1 and 3: New project, Continue, Create, Test; fix the camera at x 0, y 0 and the default zoom; screenshot and cut the board; compare GL read-back with the JS reference at the default zoom and s 1; measure period-2 oscillation on the art-pixel grid; check #recentre, overflow and errors.
