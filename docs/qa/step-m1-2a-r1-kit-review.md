# QA kit review: Step M1-2a r1 kit (Part 1, Item 2, slice a: stepped bands replace Bayer in JS and GL), ChatA step kit

QA & Build Guard, 21 Dec 2026, 14:20 London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and the staged kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit, paste, reference diff, tree, blobs, size and every gate reproduce. In real headless Chrome (touch) at 390x844 and 360x800, at 1x and DPR 3, the patched Test board shows the sunny look without the Bayer / checker dots: the base build's scattered speckle over the grass, the shaft bands and the top sky band is gone, and the patched build shows flat stepped shaft strips and flat sky rows, with only the grass art's own texture left. On the art-pixel grid, the share of art pixels that differ by 1.5 or more in luma from all four art-pixel neighbours drops from base to patched: 16.99% to 9.46% (390 dpr 1), 19.99% to 11.07% (390 dpr 3), 18.35% to 10.22% (360 dpr 1 and dpr 3). In the 32 sky art rows the same measure drops from 48.70% to 14.09% (390 dpr 1), 48.87% to 14.57% (390 dpr 3) and 48.99% to 14.27% (360 dpr 1 and dpr 3). GL equals the JS reference on the captured pass with 0 px off by more than 2, worst 1, at the default zoom and at s 1, in all four views, on both builds. The Play HUD #recentre is 88.92x48, visible, in view and hit-tested to itself (x 233.1 to 322.0 at 390, x 207.1 to 296.0 at 360). Page overflow 0 in both directions. 0 console or page errors. No blockers.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder / files | folder 755; step-m1-2a.md, paste-chatA.txt and SHA256SUMS all 444 (rechecked at the end, unchanged) |
| sha256sum -c SHA256SUMS | step-m1-2a.md OK, paste-chatA.txt OK |
| step-m1-2a.md | sha256 `822b6ea8ef9d0695a06e43f51fbf930a1cfb6cb4a20c319a4ecd938157c9b589` (as claimed), 334 lines; opening fence ```diff on line 61, closing fence on line 317, reference diff on lines 62 to 316 |
| paste-chatA.txt | sha256 `1fa66fea75fd2d41b05d8ed852b995b722f50475650a0a8c0b04cf22c16af70a`, 10 lines |
| SHA256SUMS | sha256 `4d101a99d6c70dcee9dfcdae00e8f3af64adf2d37675dc5f0681f564c1aff965` |
| box-paths | node tools/checks/box-paths.ts PASS on the kit folder and on each of the three files |

## 2. Kit and spec audit

- L1 and L2 of the paste are byte-equal to the M1-1g and M1-1f r1 kit pastes. L4 is byte-equal to the standard TMPDIR environment line of those pastes (the project's box-paths checker passes it).
- L3 go-line matches Done means: Bayer / checker dots removed from src/runtime/render/sun.ts and src/runtime/canvas/sun-gl.ts; shafts 3 levels over 3/8 (level l starts at l x 1/8), level l taking l/3 of the shaft gain and ink where top is 0; sky band 8 solid row steps, step k at alpha 6/32 x (16 - 2k) / 16; BAYER, BAYER_N, SHAFT_BIT and SKY_BIT go, SHAFT_LEVELS, SHAFT_PEAK, SHAFT_MASK and SKY_SHIFT come; flags hold the shaft level in bits 1-2 and sky sixteenths in bits 3-6; GL equals JS with 0 px off by more than 2. It names the 3 code files, the 2 test files, the new pattern test and FLOOR 1487 to 1488, and keeps the rounding, sampling, mask, GL pane, capacity and fallback, M1-1a to M1-1g, the action gate and the save flushes.
- L5: guide sha256 822b6ea8... matches, "334 lines" matches; EA trial commit e9a80c44, tree a30fe13a on 287b96c6.
- L6 Base: 287b96c6, a docs-only child of the M1-1g merge 5c90f81, FLOOR 1487: correct. L8 lists exactly the 6 files of the Files table. L9 branch `step/m1-2a-r1-chatA` and the 3-file handback under handback/step-m1-2a/r1/. L10 Checks: 1488/0, FLOOR 1488, tools tsc 0, step size at most 400, Checks r1 7/7, b2s 37 ok.
- Spec: Milestone 1 plan Item 2 section 3.1 asks to replace the Bayer tests in sun.ts and the matching GLSL with stepped bands (a small fixed number of levels, for example 3, with per-level strength), make the sky band solid horizontal steps by row (step k of 8), keep QUANT rounding, rint, clamp and nearest-neighbour sampling, keep the cost per art pixel and table-driven, update the sun test references and add a pattern check. The kit does all of this. No CEO ruling is quoted or invented.
- No stale or contradictory instruction. Historical step docs (F3c-b1, F3c-b2, F3c-b2s) describe the old Bayer look as built then; they are records, not live guides, and the kit does not touch them.

## 3. origin/main and reference diff

- origin/main is `287b96c67ae7ae84e9aeac517372f7cd0992ff8a` (FLOOR 1487). gh-pages is `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`. No step/m1-2a branch on origin.
- Reference diff sha256 `1c80b19ce38dbab9d5b0eb5793add3180cb4c45c0a7ce844ca767b078d77f130` (255 lines); `git apply --check` passes on 287b96c6 and it applies cleanly.
- Applied tree `a30fe13a0c29351df2ab5919d81ce00595f8c47a`, as claimed. git status shows exactly the 6 files.
- All blobs match the Files table: sun-gl 828c816, index dd87319, sun eb41b90, FLOOR d310a7d, sun-gate 4faaada, sun test f1c4101.
- `bash scripts/step-size.sh 287b96c6`: 113 changed lines (+74 -39), under the 400 cap. git diff --stat: 6 files, 74 insertions, 39 deletions.

## 4. Gates on the trial applied to 287b96c6 (Node v24.24.0)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1488 tests, 1488 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; check:floor OK (pass 1488, floor 1488) |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | exit 0, no violations (201 modules, 568 dependencies) |
| check:state / check:law / check:diff | OK / OK / findings 0 |
| Empty-TMPDIR npm test | 1488 tests, 1488 pass, 0 fail; 0 entries left in the folder |
| sun.test.ts + sun-gate.test.ts + sun-driver.test.ts | 21 tests, 21 pass, 0 fail (sun.test.ts 6, including the new pattern test) |
| Checks r1 (checks-box-paths) | 7 tests, 7 pass |
| U4 gate line | "U4 gate: 22279 px off by more than 2, worst 42", as the kit states |
| b2s smoke | Google Chrome 157.0.8103.78, ports 19541, 19542, 19543, sequential: each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL equals JS @390 s 7 and s 1, @360 s 6 and s 1: 0 px off by more than 2, worst 1; HUD and page outside the board 0 px differ at 390 and 360 |

## 5. Code audit

- **sun.ts sunTables:** shaft field rounded up to 1/QUANT as before; `level = min(SHAFT_LEVELS, floor(shaft * SHAFT_LEVELS / SHAFT_PEAK))`; sky `band = sky && j < tileH ? 16 - SKY.keep * floor(SKY.steps * j / tileH) : 0`; `flags = level | band << SKY_SHIFT`. Max flag value 64, so bits 7-8 stay unused and the table stays 34 B per art px.
- **sun.ts sunApply:** `level = top == 0 ? f & 3 : 0`; `gain = 1 + (SHAFT.gain - 1) * level / 3`; shaft ink `SHAFT.ink * level / 3`; `skyA = SKY.alpha * (f >> 2) / 16`, `keep = 1 - skyA`; sky ink `SKY.ink * skyA`; rint and clamp unchanged. Operation order matches the old chain's layer order (shaft, then sky).
- **sun-gl.ts:** the same level, sky alpha, gain and ink formulas in GLSL, same order. The float64 tail (`ln`) is kept, so a far-tail field of 1/QUANT gives level 0 in both (1/QUANT x 8 is far below 1). The `layer` helper is now unused in the shader but harmless. Capacity, fallback, pane and setup code untouched.
- **index.ts:** exports SHAFT_LEVELS and SHAFT_PEAK instead of BAYER and BAYER_N. No remaining BAYER, SHAFT_BIT or SKY_BIT reference in src.
- **Probes (node, patched tree):**
  - Thresholds: level 0 below 0.125, 1 from 0.125, 2 from 0.25, 3 from 0.375. Shaft peak 0.3644 (32 art px tiles), 0.3629 (16), 0.3631 (48), so level 3 is never reached and the clamp is a guard only. Levels seen: 0, 1 and 2 on all 9 probed views (for example 192x128: 21543 / 2596 / 437 px).
  - Sky: every row is one flat value; at 32 art px tiles the first 32 rows are 16, 14, ..., 2 sixteenths, 4 rows each, then 0. At 16 px tiles 2 rows each; at 48 px tiles 6 rows each. Tables identical across two builds (deterministic).
  - On-top mask: with a mixed top mask, every top pixel equals the no-shaft result (0 mismatches); 697 unmasked shaft pixels differ from no-shaft, so shafts still light.
  - Grey 100 at shaft levels 0, 1, 2, 3 gives 100/100/100, 112/109/103, 123/118/106, 135/127/109 (monotonic). Sky sixteenths 0 to 16 step up evenly to 121/125/129.
- **Tests:** sun.test.ts checks BAYER is not exported and the shader has no Bayer table, checks flat sky rows and the 16..2 steps, adds the pattern test (constants, levels 0-2 present, 0 checkers, neighbour flips under 5%), and updates the mask test to `& ~3` and `(f & 3) !== 0`. sun-gate.test.ts re-pins the digest to 89f46c77... and pins the distance from the dithered r6b checkpoint at 22279 px instead of asserting 0; the digest still pins the exact output, and the no-mask test still requires more than 1000 channel values off. sun-driver.test.ts unchanged and passing.
- **Build law:** no rAF, timer or clock added; UNIT and TILE pipes unchanged; no chess trees; own Maker entry and pack; no scope creep (6 files, all in the table); table-driven per-art-pixel cost kept, so mobile performance is unchanged; touch untouched. Law 12: every new `??` right side is the named NONE, SAME or a non-literal. Law 13: no new cache; the one-look WeakMap and table bound are untouched; sunApply now computes skyA and keep per pixel instead of once, same cost class. Rule 8 passes through check:diff. src/core and src/sim untouched.

## 6. Live Chrome (dev-built Maker, headless Google Chrome, touch; base 287b96c6 built and compared)

| Check | 390x844 dpr 1 | 390x844 dpr 3 | 360x800 dpr 1 | 360x800 dpr 3 |
|---|---|---|---|---|
| Look, patched vs base | stepped bands, no dots (base: speckle) | same | same | same |
| Period-2 oscillation, board, base to patched | 16.99% to 9.46% | 19.99% to 11.07% | 18.35% to 10.22% | 18.35% to 10.22% |
| Period-2 oscillation, 32 sky art rows, base to patched | 48.70% to 14.09% | 48.87% to 14.57% | 48.99% to 14.27% | 48.99% to 14.27% |
| GL vs JS, patched, default zoom | s 2, 196x333: 0 off > 2, worst 1 | s 7, 168x285: 0 off > 2, worst 1 | s 2, 181x311: 0 off > 2, worst 1 | s 6, 181x311: 0 off > 2, worst 1 |
| GL vs JS, patched, s 1 | 391x665: 0 off > 2, worst 1 | 1171x1993: 0 off > 2, worst 1 | 361x621: 0 off > 2, worst 0 | 1081x1861: 0 off > 2, worst 1 |
| GL vs JS, base | same figures | same figures | same figures | same figures |
| #recentre | 88.92x48, x 233.1 to 322.0, visible, in view, hit-tested | same | 88.92x48, x 207.1 to 296.0, same | same |
| Overflow x / y; console and page errors | 0 / 0; none | 0 / 0; none | 0 / 0; none | 0 / 0; none |

## 7. Pins and do-not-touch

- tools/art-bake/body.ts blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; src/types/core-types.ts sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK); .dependency-cruiser.cjs blob `6fa4688e86cd71b71224138fc0c0657755b19780`
- package.json sha256 `577a9e449c6d4cfc5fc3b8c2d0ddafa1b677d0a9fd59729c6e713417f34c0b25`; scripts/check-law.sh sha256 `2f133fa9dd4c418ee9621d49dabb71a1fd4de3e9cb46437e477d543972a46f0f`
- tools/f3c-trial, tools/f3c-b-trial, src/core, src/sim and tools/export: 0 changed paths against 287b96c6
- gh-pages `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, unchanged

## Notes (not blocking)

1. The Milestone 1 plan asks for a pattern check on captured frames. The new unit test checks the shaft levels in the tables, not captured frames. The captured-frame check was done here in live Chrome (section 6), and the pinned gate digest fixes the output.
2. The U4 gate no longer requires the chain to be within 2 levels of the r6b checkpoint, because that checkpoint is dithered. It now pins the output digest and the exact distance (22279 px). This is disclosed in the kit.
3. Level 3 is reachable only if the shaft field reaches 3/8; the measured peak is about 0.364, so in practice the shafts show levels 0 to 2.
4. The shader's `layer` helper and two comments in sun-gl.ts still mention Bayer; cosmetic only.
5. sunApply now computes the sky alpha and keep for every pixel instead of once per call; negligible.

## Repro

1. Check kit modes and sha256sum -c SHA256SUMS; record hashes and line counts; compare paste L1, L2 and L4 with the M1-1g paste; check L5, base, branch and handback; box-paths and raw grep.
2. Fresh anonymous clone; read origin/main and gh-pages.
3. Extract guide lines 62 to 316; git apply --check and apply on 287b96c6; write the tree; compare blobs with the Files table; bash scripts/step-size.sh 287b96c6.
4. npm ci; npm run green; root and tools tsc; eslint; depcruise; check:state, check:law, check:diff; targeted sun test files; Checks r1; npm test with TMPDIR at a fresh empty scratch folder, then count entries.
5. b2s smoke three times on distinct ports with the full Chrome path; pins and do-not-touch trees; node probes for level thresholds, shaft peak, sky rows, flags range, on-top mask and level strength.
6. Commit the patched tree locally, build the dev Maker from it and from base 287b96c6, serve both, and in headless Chrome with touch at 390x844 and 360x800, dpr 1 and 3: New project, Continue, Create, Test; fix the camera at x 0, y 0 and the default zoom; screenshot and cut the board; compare GL read-back with the JS reference at the default zoom and s 1; measure period-2 oscillation on the art-pixel grid; check #recentre, overflow and errors.
