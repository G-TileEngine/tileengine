# QA post-merge check: Step M1-2a r1 (Part 1, Item 2, slice a: stepped bands replace Bayer in JS and GL), PR #186

QA & Build Guard, 21 Dec 2026, 15:47 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and no locked kit or pushed review doc was edited. Nothing pushed, merged or published.

## Verdict: PASS

origin/main ec0a672a is the merge of PR #186. Its tree 14f7a3f1 is identical to the reviewed branch tip 6cea5396, and git diff between them is empty. The merge brings exactly the 6 Files-table files plus the 3 handback files, at 113 counted lines (+74 -39). Every gate passes on main, all pins and do-not-touch trees are unchanged, and the live Maker from main shows the stepped bands as in the branch review at 390x844 and 360x800, at 1x and DPR 3. gh-pages is untouched.

## 1. Refs and merge integrity

| Item | Result |
|---|---|
| origin/main | `ec0a672aa187f848edd390b3c416db62fd2ef8d6`, "Merge PR #186: feat(render): step M1-2a r1 stepped bands replace Bayer" |
| Tree | `14f7a3f1073537eec0d8ce3daa00cb59b19b6b0b`, equal to tip 6cea5396 |
| Parents | `f6446d11671bb5692a1a6490d504be8bea4888d0` and `6cea539601ac94d71235facb3766433bad39ad6a` |
| git diff 6cea5396 ec0a672a | empty (0 lines) |
| Author / committer | G-TileEngine <G-TileEngine@users.noreply.github.com> for both |
| Merge message and handback | box-paths PASS; `handback-paths.py handback/step-m1-2a` prints "handback paths: 0 hits"; a raw grep matches only one repo file path in HANDBACK.md line 63 (the maker home module), not a box path |
| git diff --name-status f6446d11 ec0a672a | exactly 9 paths: the 6 Files-table files (all M) and handback/step-m1-2a/r1/HANDBACK.md, changed-files.txt, stat.txt |
| bash scripts/step-size.sh f6446d11 | 113 changed lines (+74 -39), under the 400 cap |
| docs/maker/steps/step-m1-2a.md | sha256 `822b6ea8ef9d0695a06e43f51fbf930a1cfb6cb4a20c319a4ecd938157c9b589`, unchanged |
| docs/qa/step-m1-2a-r1-kit-review.md | sha256 `001376588cded150617faf98f0ab54e17d233cae6dbe517e1c1d1e8e63d1d69f`, unchanged |
| tests/FLOOR | 1488 |
| origin/gh-pages | `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched) |
| origin/step/m1-2a-r1-chatA | still `6cea539601ac94d71235facb3766433bad39ad6a` |

Blobs on main match the Files table: sun-gl 828c816, index dd87319, sun eb41b90, FLOOR d310a7d, sun-gate 4faaada, sun test f1c4101.

## 2. Gates on origin/main ec0a672a (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1488 tests, 1488 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1488, floor 1488) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (201 modules, 568 dependencies) |
| check:state / check:law | OK / OK |
| check:diff | findings 0; also `node scripts/check-diff.ts f6446d11`: findings 0 |
| Empty-TMPDIR npm test | 1488 tests, 1488 pass, 0 fail; 0 entries left |
| Targeted suites | sun.test.ts + sun-gate.test.ts 8/8; checks-box-paths 7/7 |
| U4 gate line | "U4 gate: 22279 px off by more than 2, worst 42" |
| b2s smoke | Google Chrome 157.0.8103.78, ports 19741, 19742, 19743, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS @390 s 7 and s 1, @360 s 6 and s 1: 0 px off by more than 2, worst 1; HUD and page outside the board 0 px differ at 390 and 360 |

## 3. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK)
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim, tools/export: 0 changed paths against f6446d11

## 4. Live Chrome (dev-built Maker from main ec0a672a, headless Google Chrome, touch; base f6446d11 built and compared)

Pixel transfers used binary buffers encoded as base64, not JSON arrays.

| Check | 390x844 dpr 1 | 390x844 dpr 3 | 360x800 dpr 1 | 360x800 dpr 3 |
|---|---|---|---|---|
| Look, main vs base | stepped bands, no dots (base: speckle) | same | same | same |
| Period-2 oscillation, board, base to main | 16.99% to 9.46% | 19.99% to 11.07% | 18.35% to 10.22% | 18.35% to 10.22% |
| Period-2 oscillation, 32 sky art rows, base to main | 48.70% to 14.09% | 48.87% to 14.57% | 48.99% to 14.27% | 48.99% to 14.27% |
| GL vs JS, main, default zoom | s 2, 196x333: 0 off > 2, worst 1 | s 7, 168x285: 0 off > 2, worst 1 | s 2, 181x311: 0 off > 2, worst 1 | s 6, 181x311: 0 off > 2, worst 1 |
| GL vs JS, main, s 1 | 391x665: 0 off > 2, worst 1 | 1171x1993: 0 off > 2, worst 1 | 361x621: 0 off > 2, worst 0 | 1081x1861: 0 off > 2, worst 1 |
| GL vs JS, base | same figures | same figures | same figures | same figures |
| #recentre | 88.92x48, x 233.1 to 322.0, visible, in view, hit-tested | same | 88.92x48, x 207.1 to 296.0, same | same |
| Overflow x / y; console and page errors | 0 / 0; none | 0 / 0; none | 0 / 0; none | 0 / 0; none |

- Tables on main at the Test views 168x285 and 181x311 (32 art px tiles): every sky row is flat; the first 32 rows are 16, 14, ..., 2 sixteenths, 4 rows each, then 0 (8 steps); shaft levels 0, 1 and 2 appear.
- All live figures match the branch review.

## Repro

1. Fresh anonymous clone; git ls-remote for main, gh-pages and step/m1-2a-r1-chatA; check the merge commit, tree and parents; git diff 6cea5396 ec0a672a; git diff --name-status f6446d11 ec0a672a; bash scripts/step-size.sh f6446d11; guide and kit review sha256; tests/FLOOR; blobs; box-paths and raw grep on the merge message and handback.
2. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff and check-diff against f6446d11; targeted suites; npm test with TMPDIR at a fresh empty scratch folder, then count entries; b2s smoke three times on distinct ports; pins and do-not-touch trees.
3. Build the dev Maker from main and from base f6446d11, serve both, and in headless Chrome with touch at 390x844 and 360x800, dpr 1 and 3: New project, Continue, Create, Test; fix the camera at x 0, y 0 and the default zoom; screenshot and cut the board; compare GL read-back with the JS reference at the default zoom and s 1; measure period-2 oscillation on the art-pixel grid; check #recentre, overflow and errors.
