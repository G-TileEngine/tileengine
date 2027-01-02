# Step W-2t r1 Kit Review — Companion Phone Trial Page for W-2

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Kit:** w-2t-v2 (the rejected locked draft w-2t was not used)
- **Guide:** step-w-2t.md, 492 lines, sha256 04d5bc0c58a74c10687b0e186fe9a6ec4582a118a3bc029e41c3bbb1a3a771c5
- **Docs base:** origin/main c71c037de4880acc1cf8f04b098a5b63c2152162
- **Code base:** c71c037d + W-2 v3 reference diff = W-2 tree 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653
- **Reference trial tree:** 270e7f096398f3ebbbc4684a1d6d0c40be838eaa

## Verdict

**NEEDS REWORK.** The reference diff, trees, size, zero `src/**` change, gates, solo smokes, full-bleed pixels and the four rulings hold. Two kit instructions do not: the paste tells the builder to verify that `step/w-2-r1-chatA` has tree `8ab3c18b`, but that branch tip tree is `d4b24c55` because the W-2 hand-back is committed on top of `8ab3c18b`; and guide §3 item 7 does not repeat the locked phone-row wording.

## 1. Must-fixes

1. **Paste base check names a tree the W-2 branch tip does not have.**
   - **Where:** paste-chatA.txt line 6: "verify its tree equals 8ab3c18b on c71c037d (or 2a397c5c if branched from 4d841e1f before c71c037d)". Guide line 6 is softer ("verify its code matches W-2's tree") and is not the failing sentence.
   - **Fact:** origin/step/w-2-r1-chatA is 2462340f5aa86a3da3619512aa0b54b7c40bcbb0, tree d4b24c55c7f83f9a9a240da013aa5d03ac8b531f. Its parent 30d68588 has tree 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653. The tip differs from 8ab3c18b only by handback/step-w-2/r1/ (HANDBACK.md, changed-files.txt, stat.txt, walk-360x800.png, walk-390x844.png). Product files are identical.
   - **Why it blocks:** a builder who checks out the branch and compares `HEAD^{tree}` to `8ab3c18b` gets a mismatch and can stop, even though the code is the reviewed W-2 tree.
   - **Repro:**
     1. Fresh anonymous full-history clone of the TileEngine repo.
     2. `git rev-parse origin/step/w-2-r1-chatA origin/step/w-2-r1-chatA^{tree}` prints 2462340f and d4b24c55.
     3. `git rev-parse origin/step/w-2-r1-chatA^^{tree}` prints 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653.
     4. `git diff --name-only 8ab3c18b origin/step/w-2-r1-chatA -- . ':(exclude)handback'` is empty.
     5. Read paste-chatA.txt line 6. It requires the checked-out tree to equal 8ab3c18b, with no hand-back exception.
   - **Fix direction:** tell the builder to compare the code tree, excluding `handback/`, or to compare the parent of the hand-back commit, and to branch `step/w-2t-r1-chatA` from the W-2 branch tip so the hand-back stays in history. Do not require the tip tree itself to be 8ab3c18b.

2. **Phone-row pass bars do not match the locked plan wording.**
   - **Where:** guide line 53: "Pass bars (both gated rows, max 1 rerun per device): `frame p95 <= 8.3 ms`, `dropped <= 1%`, `probe p50 <= 2.0 ms`, `worst other setup frame <= 8.0 ms`."
   - **Locked wording:** docs/maker/master-plan-2026-12-23.md lines 33–38 and docs/maker/phase-1c4-slice-plan.md line 61: portrait only; Samsung Galaxy S21 Ultra Chrome GATED; Red Magic 9 Pro Game Space stock Browser (Android WebView) GATED; `p95 ≤ 8.3 ms`, `dropped ≤ 1%`, `probe p50 ≤ 2.0 ms`, setup frames excluding context init and the first graded frame `≤ 8.0 ms`; at most 1 rerun; Red Magic 9 Pro Chrome report-only.
   - **What differs:** line 53 replaces "setup frames excluding context init and the first graded frame" with the readout label "worst other setup frame", writes `<=` instead of `≤`, and writes "frame p95" instead of "p95". The devices, portrait rule and report-only row are present on lines 46–52, and the numbers are the same, so this is wording drift, not a changed budget. The brief requires the locked wording exactly. Guide line 23 does use "setup frames (excluding context init and first graded frame)", so the guide is also internally inconsistent with line 53.
   - **Repro:**
     1. Read guide lines 46–53.
     2. Read master-plan lines 33–38 and slice-plan line 61.
     3. Compare the setup-frame clause. Line 53 says "worst other setup frame <= 8.0 ms". The locked text says "setup frames excluding context init and the first graded frame ≤ 8.0 ms".

## 2. Hashes, modes, trees

| Check | Result |
| --- | --- |
| Kit SUMS | 7b2be54f94145699a1b529395aa9a9c23a284a93af81e70640826e9f5253b88f, 6/6 OK |
| Paste | 367a879062ef8f71449603f4c2e816a0f0202e97a94aeeac9d76948de4691505 |
| Diff | 676bcdcd0d23fde264481ed3ae8145d2922fa42d1e13eac83201d9e928c57f47 |
| Modes | kit directory 755, all 6 files 444 |
| Guide §7 vs diff | byte-identical, 26789 bytes |
| box-paths on kit | PASS. Raw path grep hits only the paste line that sets TMPDIR to the system temp directory before tests |
| origin/main | c71c037de4880acc1cf8f04b098a5b63c2152162 |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, untouched by this review |
| 4d841e1f..c71c037d | docs only: phase-1c4-checklist.md, step-w-2.md, and the two W-2 QA reviews. No src, tools, tests, package or scripts change |
| W-2 v3 diff on 4d841e1f | tree 2a397c5c1fd35d97d3e1a63b9076efc6ca550876 |
| Same W-2 v3 diff on c71c037d | tree 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653 |
| Why the trees differ | c71c037d adds only the docs above, so the W-2 code content is the same and the tree id changes because those docs are in the tree |
| W-2 branch vs 8ab3c18b | only the five hand-back paths |
| W-2t diff on 8ab3c18b | trial tree 270e7f096398f3ebbbc4684a1d6d0c40be838eaa |
| Files | 6: tests/FLOOR, tests/tools/w-2-trial.test.ts, tools/w-2-trial/build.ts, model.ts, served.ts, trial.ts |
| src/** | `git diff --name-only 8ab3c18b 270e7f09 -- src` empty |
| Size | numstat +346 −1 = 347 counted lines, under target 350 and cap 400 |
| FLOOR | 1852 → 1855 |
| Blobs | match guide §6: FLOOR 7dbf0f4f, test 6aa8694a, build e4e5bcb8, model 04efebed, served 376612e2, trial 25a73e4a. Base FLOOR blob 881d9860 |
| Post-merge patch | the w-2-postmerge tick-and-align patch is not in the W-2t diff |

## 3. Gates (independent rerun on the trial index)

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0, 1855 tests, 1855 pass, 0 fail, floor 1855 |
| root tsc | exit 0 |
| tools tsc | exit 0 |
| depcruise solo | exit 0, 438 modules, 1491 dependencies, 0 violations |
| eslint --max-warnings 0 | exit 0 |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0 (HEAD is c71c037d, so uncommitted lines are checked, including the stacked W-2 lines) |
| focused | w-2-trial + w-2-clip-playback + recipe-parity: 10/10. The guide does not itself claim a focused 10/10 |
| b2s solo | exit 0, 37 ok, 0 FAIL, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0, 14 ok, SMOKE PASS |
| A2-1k demo map | objectsWithRecipes on data/templates/demo.tileproj: 4 objects, digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da on c71c037d, on 8ab3c18b and on 270e7f09. data/ is byte-identical between base and trial |
| Pins | 7/7 unchanged blobs: body.ts 4977e22c, core-types.ts 04c152c4, b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| served.ts | exit 0, ok true, reasons empty, at 390×844 DPR 3, 360×800 DPR 3 and 360×800 DPR 1 |
| kit-presend --pixels | PASS on the served shots and on the kit PNGs, fullBleed true. L=0 R=0 bot=0 on each shot |

## 4. Served page: pixels, DOM, screenshots

| Viewport | Board box | Clip box | Pixel gutters / bottom background | Shot vs kit PNG |
| --- | --- | --- | --- | --- |
| 390×844 DPR 3 | x 0, y 0, 390×844 CSS px; backing 390×844 | x 0, y 0, 390×844 | L 0, R 0, bottom 0 | byte-identical, 7e67a131 |
| 360×800 DPR 3 | x 0, y 0, 360×800 CSS px; backing 360×800 | x 0, y 0, 360×800 | L 0, R 0, bottom 0 | kit b174805e, served 5a774325. 8568 pixels differ, all inside x 402–899, y 1044–1391, the two characters. Edges and corners match. Both are full-bleed slate with two characters |
| 360×800 DPR 1 | x 0, y 0, 360×800 CSS px; backing 360×800 | x 0, y 0, 360×800 | L 0, R 0, bottom 0 | byte-identical, d2d18378 |

Corners are slate (42, 55, 76) and (38, 50, 70), not the old background #101420. No side gutter and no dark bottom rows. The GL pane `#board-look` is visibility hidden on the held frame, default 300×150, and does not cover the stage. The visible stage is `#board`, edge to edge.

Long readout at 390×844 DPR 3 (`frames=600&minms=10000`): table box x 0, y 711, 390×133, overlay at the bottom. Text:

```
W-2t · Chrome · X11; Linux x86_64 · dpr 3 · board 390x844 s 2 · packed frames 3
gates: frame p95 <= 8.3 ms, dropped <= 1%, probe p50 <= 2 ms, setup (excl. context & first graded) <= 8 ms · panel 16.7 ms (60 Hz)
setup frames: context 4.8 ms (excluded), first graded 0.0 ms (excluded), worst other setup frame 4.6 ms PASS
walk 601 | frame p50 1.0 p95 1.5 max 4.6 | probe p50 0.6 ms | dropped 0/601 0.0% | PASS
```

No buttons. Tap-target 44 px does not apply to a control that is not there. The readout is selectable text.

## 5. Guide line → code → test → match

| Guide | Claim | Code | Test / check | Match |
| --- | --- | --- | --- | --- |
| 5 | Docs base c71c037d, parent 4d841e1f | origin/main is c71c037d | git log | Yes |
| 6 | Code base 8ab3c18b; branch from step/w-2-r1-chatA | W-2 diff on c71c037d writes 8ab3c18b | tree compare | Code yes. Paste line 6 tip-tree check no. See MF-1 |
| 9 | Trial tree 270e7f09 | index tree 270e7f09 | write-tree | Yes |
| 10 | 347 counted lines, 6 files | +346 −1 | numstat | Yes |
| 11 | FLOOR 1855 | tests/FLOOR is 1855 | green floor | Yes |
| 20 W2T-R1 | trial.ts before page.js; hold #board; one createDriver; no per-sprite timers | index.html loads trial.js then page.js. trial.ts renames #board to w2-board before load, restores id, starts one createDriver. page.ts boots only if #board exists. Only rAF use is a wrapper around the driver callback. No setTimeout or setInterval | Test 1 checks script order. Held page: about 31 rAF calls in 500 ms, one loop | Yes |
| 21 W2T-R2 | fixtures read at build, written to out/project/files.js, digests in trial.json, not copied into git | build.ts reads the two fixture paths and writes files.js | Test 1. trial.json digests match the repo fixtures. Diff has no fixture file | Yes |
| 22 W2T-R3 | repeat both slate floor, full bleed, E→S→W→N, never fullBleed false | backdrop repeat "both". served.ts line 48 analyzeImage fullBleed true. No "fullBleed": false in product code | Test 2 facings E, S, W, N at 0, 480, 960, 1440. Pixel checks L/R/bottom 0 | Yes |
| 23 W2T-R4 | reuse gate.ts and table.ts; print frames, p95, dropped, probe p50, setup, browser label | model.ts imports DROP_PCT, dropOk, dropText from f3c-b-trial/gate.ts and DROP, dropped, stats from f3c-trial/table.ts. trial.ts imports CAP_MS, FLOOR, ends, stats from table.ts. No copied gate or table file | Test 3 and served readout | Yes |
| 31 §3a-1 | build modelled on f3c-b-trial, trial before page, trial.json | build.ts | Test 1 | Yes |
| 32 §3a-2 | recipe atlas cache and packed assetOf | trial.ts createRecipeAtlasCache and assetOf packed | served packedFrames >= 3, 36×28, draws >= 2 | Yes |
| 33 §3a-3 | four-direction loop, one clock | walkUnitsAt | Test 2 | Yes |
| 34 §3a-4 | readout fields | formatReadout | Test 3 | Yes |
| 35 §3a-5 | served check at 3 viewports | served.ts | served exit 0 | Yes |
| 36 §3a-6 | zero src | diff | name-only src empty | Yes |
| 37, 45, 90 | CoS publishes gh-pages w-2/ only after CEO typed OK | paste: do not push to gh-pages. Builder is not told to publish or merge | text | Yes |
| 38 | size | 347 | numstat | Yes |
| 39 | kit-presend pixels full-bleed | served fullBleed true | kit-presend --pixels PASS | Yes |
| 46–52 | portrait; S21 Chrome gated; RM Game Space stock Browser gated; RM Chrome report-only | checklist | text | Yes |
| 53 | pass bars | line 53 | compare locked plan | No. See MF-2 |
| 54 | W-2 merge waits on both gated rows | text | text | Yes |
| 60–67 | 7 pins | unchanged | blob ids | Yes |
| 73–85 | done means gates | rerun | all exit 0 | Yes |
| 88 | no play-stage changes | tools/play-stage not in W-2t diff | name-only | Yes |
| 96–103 | files table | blobs | ls-tree | Yes |

## 6. Build law

- UNIT and TILE stay the only pipes. W-2t adds no pipe and changes no src.
- No chess tree is copied.
- Own entry: tools/w-2-trial/, loaded before page.js.
- No scope creep: 6 files, tools and tests plus FLOOR.
- Law 19: one clock, one requestAnimationFrame. The wrapper does not schedule a second loop.
- Law 12 and Rule 8 (BUILD_GUIDE.md line 125): check-diff findings 0.
- Law 10 and Law 13: no stored-data rewrite and no new cache policy; fixtures are read by reference.
- Publishing stays CoS-only after the CEO's typed OK.

## 7. Notes

1. The 360×800 DPR 3 kit PNG is not byte-identical to the served shot. The difference is confined to the character pixels, consistent with a different walk phase. Both pass full-bleed.
2. formatReadout treats a missing probe p50 as not failing (`probeP50 === null || probeP50 <= 2`). The short served readout uses `frames=20&minms=150`, so probe p50 can be n/a. The long run reached probe p50 0.6 ms. Not a phone-row failure by itself.
3. The first graded setup sample on the long desktop readout was 0.0 ms. It is excluded from the setup gate.
4. Board backing store equals the CSS viewport (390×844 and 360×800), not viewport times DPR. The screenshots are still device-pixel sized and full-bleed.
5. step-size.sh measures against a commit. The trial is an index tree, so size is the numstat of 8ab3c18b..270e7f09, +346 −1 = 347.
