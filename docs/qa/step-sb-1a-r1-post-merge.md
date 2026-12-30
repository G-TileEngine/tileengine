# Phase 1c.4 Step SB-1a r1 Post-Merge Check (PR #240): Bake Sketchbook Shell and Sketch Preview in the Maker

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `507e54c6680fc5fe59bd0fe720f418edf2d9ba6a` (`docs(qa): add step SB-1a r1 build review`, tree `d0f23f35aeefb18fcdeac0357c330f65396aa640`)
- **Merge commit on `origin/main` (`HEAD^`):** `23c4da5a0d5b0d44ce0648602bcdf5393cfd13d7` (`Merge PR #240: Step SB-1a r1: Bake Sketchbook shell and live Sketch preview`)
- **Parents:** `3612ce2d0a82213facf7e6cecd35904de1f3d00c` (`origin/main` before the merge, `FLOOR 1742`) + `d26a13dfa4ae36704bff4219bf74aeb3c38c05a3` (reviewed branch tip)
- **Tree:** `4d9a7d17f5ebb46669f0446534f56ef5b71a750a`

## 1. Git State and PR

- GitHub PR #240, "Step SB-1a r1: Bake Sketchbook shell and live Sketch preview", is closed and merged into `main` as `23c4da5a0d5b0d44ce0648602bcdf5393cfd13d7` at 06:20:48 GMT on 30 Dec 2026. Its head is `step/sb-1a-r1-chatA` at `d26a13dfa4ae36704bff4219bf74aeb3c38c05a3`; its base was `3612ce2d`. It has 2 commits and 12 changed files (`+431 -8`).
- **CEO's typed OK:** the CEO typed `OK to merge d26a13df` in QA's chat (t1437u, 06:17 GMT, 30 Dec 2026). This approves the reviewed tip, which is the merge's second parent. The merge commit (06:17:59 GMT) and GitHub's merge time (06:20:48 GMT) come after that OK.
- `origin/main` is `507e54c6680fc5fe59bd0fe720f418edf2d9ba6a`, with the single parent `23c4da5a0d5b0d44ce0648602bcdf5393cfd13d7`. `git diff --name-status 23c4da5a 507e54c6` adds only `docs/qa/step-sb-1a-r1-build-review.md` (blob `88c34a2fe014de87e9dfc55976a3d68666e94707`, `177` lines), sha256 `a819860fa63bff6ae6e604cd03178f9293e4efba4fcb1299ec634beb9f97024e`, byte-identical to the locked build review. Nothing else is on `origin/main` after the merge.
- The merge `23c4da5a0d5b0d44ce0648602bcdf5393cfd13d7` has parents `3612ce2d0a82213facf7e6cecd35904de1f3d00c` and `d26a13dfa4ae36704bff4219bf74aeb3c38c05a3`, and tree `4d9a7d17f5ebb46669f0446534f56ef5b71a750a`. `git merge-tree --write-tree 3612ce2d d26a13df` writes the same tree (exit 0, 0 conflicts). `git diff --stat d26a13df 23c4da5a` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `d26a13df` has parent (code head) `2de2f19fa1fbf9361fd0559352b8e778888b9da7` (tree `13fccd701d87e32c5972ed5c79dd94a7150aed48`), whose parent is `3612ce2d0a82213facf7e6cecd35904de1f3d00c`, the merge-base.
- `origin/step/sb-1a-r1-chatA` and `refs/pull/240/head` are still `d26a13dfa4ae36704bff4219bf74aeb3c38c05a3`. The branch commits, the merge commit and the docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `3612ce2d`, the merge changes the 9 product/test files plus the 3 hand-back files (`12 files changed, 431 insertions(+), 8 deletions(-)`). `origin/main` adds only the build review (`13 files changed, 608 insertions(+), 8 deletions(-)`).
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge 23c4da5a` with `pass 1750 fail 0 (floor 1750)`; the saved verify-push log records `RESULT PASS push 507e54c6` with the same test counts. The gates below were run again independently.

### Docs commit `3612ce2d`

Against its parent `8b544a884bb6a06797737ee673c0a79a6cdc999c`, `3612ce2d` changes 5 files, docs only (`925 insertions(+), 139 deletions(-)`). All five are unchanged on current main.

| File | Change | Lines | sha256 | Locked local copy |
|---|---|---:|---|---|
| `docs/maker/phase-1c4-checklist.md` | M | 30 | `17b47a7c05f03c374e1a405b5e62e3c59e91355a492dbfc5ef3d36120659101a` | `phase-1c4-docs-v2`, identical |
| `docs/maker/phase-1c4-slice-plan.md` | M | 61 | `44b137aedade14be7fea02b0d982715c30e9c585940da737e9a80ec7bdfafc9c` | `phase-1c4-docs-v2`, identical |
| `docs/maker/roll4-vary-rulings.md` | A | 35 | `60f00643b44fc2bf419ad1ba7c176d1302107a54485289b0bfcbc7d35d8f7ecb` | `phase-1c4-docs-v2`, identical |
| `docs/maker/steps/step-sb-1a.md` | A | 622 | `6acae251790f113c199a9505279cbb525c0cbf64daaf105b4953671909e21966` | `sb-1a-v4/step-sb-1a.md`, identical |
| `docs/qa/step-sb-1a-r1-kit-review.md` | A | 197 | `3daede0435264f0595900b5695a0b61a5bdec1ca1f73db3b1cdc956dcab84ac3` | kit review v2, identical |

- All **8/8** documents in the local `phase-1c4-docs-v2` folder, including the five that `3612ce2d` did not change, are byte-identical to `docs/maker/` on main.
- **Kit review v1** (`82cf62575e2e6125e476d20b02ecec8d4c1b89259e7f4aa2ea477ff4cf4ec944`, `140` lines, local locked copy, NEEDS REWORK) was **not added** by `3612ce2d` and is not on main. Only the v2 re-review is committed, and it cites the v1 sha256. The branch review recorded the same thing as non-blocking.

### Product, pins and hand-back

- **Product/test blobs (same at `2de2f19f`, `23c4da5a`, `d26a13df` and `507e54c6`): 9/9 match** the full blob hashes in the kit guide.

| File | Action | Blob | Lines |
|---|---|---|---|
| `tests/FLOOR` | M | `cfdfb83dc375ca0d417e7f09d6f9d3a0d520cf89` | 1 (`1750`) |
| `tests/tools/f4a-tools.test.ts` | M | `1b25fa3c602e2dec81a5fc729f1cf2c17d818424` | 148 |
| `tests/tools/sb-1a-sketchbook.test.ts` | A | `125d919d413a30ef5c78d789a6f59dedff859231` | 103 |
| `tools/maker/app.css` | M | `5b1d3514995973309fa8aaaffae767e0344be516` | 329 |
| `tools/maker/home.ts` | M | `bb94866b4e1c3e959514850e7197ad110213b3f6` | 844 |
| `tools/maker/sketchbook.ts` | A | `e29c60eedb974b7b5705f768791c48b51ab05223` | 186 |
| `tools/maker/stage.ts` | M | `b3b2f94d3983e967ce75d29599076791b9f71253` | 990 |
| `tools/maker/studio.ts` | M | `593ab38a181f09a7e2d92ff10b46768485e7554a` | 109 |
| `tools/maker/tool-bar.ts` | M | `5af14c44e9393bcc59adb4d0765dad4138dde2b2` | 110 |

- `tests/FLOOR` reads `1750` (base `1742`).
- **Step size:** the product step is `345` changed lines (`+337 -8`) against `3612ce2d`, under the `350` target and the `400` cap. On `origin/main`, `bash scripts/step-size.sh 3612ce2d` prints `522 changed lines (+514 -8)`, exit 1, because it also counts the `177`-line QA build review (`345 + 177 = 522`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- The added `tools` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks or network calls. `src`, `tests/tools/golden`, `data/recipes` and `data/templates` are unchanged. `bash scripts/check-law.sh`: `check:law OK (src)`.
- **Hand-back:** `handback/step-sb-1a/r1/changed-files.txt` matches `git diff --name-status 3612ce2d 2de2f19f`, and `stat.txt` matches `git diff --stat 3612ce2d HEAD -- src tests tools`.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the build review, the full diff `3612ce2d..507e54c6` and this post-merge document: `box-paths PASS`. Raw grep for box paths on the same files: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `507e54c6`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1750` tests, `1750` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1750, floor 1750)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (224 modules, 658 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 507e54c6` is main. Run separately against `3612ce2d`: `check:diff findings: 0 (base 3612ce2d)`.
- Focused, the guide's command `node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts`: `22` tests, `22` pass, `0` fail. `tests/tools/sb-1a-sketchbook.test.ts` alone: `8` tests, `8` pass, `0` fail.
- **v1 goldens:** `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match.
- Smokes ran one after another after all other gates and the visual recheck finished, on distinct free ports (not 6081 or 5903), with no other review work running:
  - b2s, ports `4271`, `4272`, `4273`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (`2D canvas resizes 0`, look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
  - f4b1, port `4274`: exit 0, `14 ok`, `0` FAIL, `SMOKE PASS`.
- The working tree stayed clean after the gates, and `HEAD` stayed `507e54c6`. No Engine Architect verify script was run.

## 3. Visual Recheck on `origin/main` `507e54c6`

Built Maker, headless Chrome with touch. For each viewport: fresh project → More → Bake Sketchbook. Boxes are `getBoundingClientRect()` in CSS px, copied from the probe output. Page errors, console errors and external requests: `0` on every viewport.

| Viewport | Bake bottom / innerHeight | Canvas position (x, y) | Canvas backing px | Non-uniform px at 4× | Difference from source bake | Screenshot opaque device px matching source |
|---|---:|---:|---:|---:|---:|---:|
| 390x844-dpr3 | 834 / 844 | 157, 363.5 | 76×108 | 0 | 0 | 73296 / 73296 |
| 360x800-dpr3 | 790 / 800 | 142, 341.5 | 76×108 | 0 | 0 | 73296 / 73296 |
| 360x800-dpr1 | 790 / 800 | 142, 341.5 | 76×108 | 0 | 0 | 8144 / 8144 |

### 390×844 DPR 3 (default)

| Control | x | y | w | h | right | bottom |
|---|---:|---:|---:|---:|---:|---:|
| `sb:close` | 16 | 16 | 48 | 44 | 64 | 60 |
| `sb:zoom:1` | 25 | 705 | 58.66 | 44 | 83.66 | 749 |
| `sb:zoom:2` | 89.66 | 705 | 58.67 | 44 | 148.33 | 749 |
| `sb:zoom:4` | 154.33 | 705 | 58.67 | 44 | 213 | 749 |
| `sb:grid` | 221 | 705 | 68 | 44 | 289 | 749 |
| `sb:foot` | 297 | 705 | 68 | 44 | 365 | 749 |
| `sb:bake` | 12 | 782 | 366 | 52 | 378 | 834 |

### 360×800 DPR 3 and 360×800 DPR 1 (default, identical boxes)

| Control | x | y | w | h | right | bottom |
|---|---:|---:|---:|---:|---:|---:|
| `sb:close` | 16 | 16 | 48 | 44 | 64 | 60 |
| `sb:zoom:1` | 25 | 661 | 55.33 | 44 | 80.33 | 705 |
| `sb:zoom:2` | 86.33 | 661 | 55.34 | 44 | 141.67 | 705 |
| `sb:zoom:4` | 147.67 | 661 | 55.33 | 44 | 203 | 705 |
| `sb:grid` | 211 | 661 | 58 | 44 | 269 | 705 |
| `sb:foot` | 277 | 661 | 58 | 44 | 335 | 705 |
| `sb:bake` | 12 | 738 | 336 | 52 | 348 | 790 |

- **Bounds, tap targets, overlaps:** on all three viewports and in all six states measured (default 4×, Grid, Grid + Foot, 2×, 1×, after Bake), there are `7` controls: `0` outside the viewport, `0` smaller than 44×44 px, `0` overlaps, `0` controls whose centre is covered, `0` clipped text elements and `0` page scroll. The title, chip, card, bar and canvas are also inside the viewport. The sheet's `scrollHeight` equals its `clientHeight`: `844/844` at 390×844 and `800/800` at both 360×800 sizes. Bake bottom stays `834` and `790` in every state.
- **Crisp 4× preview:** the default opens at 4× on Moss Crate v1, `19×27 · 4×`. The canvas is 76×108 with `8144` non-transparent pixels and computed `image-rendering: crisp-edges`. Every source pixel becomes a uniform 4×4 block, and `0` canvas pixels differ from the nearest-neighbour enlargement of the v1 bake. The 2× (38×54) and 1× (19×27) canvases also have `0` differences.
- **Screenshot pixels:** in each decoded default screenshot, every device pixel covering an opaque source pixel exactly equals that source colour (`73296/73296` at each DPR 3 viewport, `8144/8144` at DPR 1). The canvas is laid out at a half CSS pixel vertically (`y=363.5` and `y=341.5`); the browser paints it one half CSS pixel lower, on whole CSS rows, without blurring.
- Closing the sheet leaves `0` Sketchbook nodes and the stage toolbar is back, on every viewport.
- **Inline inspection:** all three screenshots show the calm light editor sheet, the full "Bake Sketchbook" title, the Offline chip, a crisp Moss Crate centred in the preview, the selected 4× button and a fully visible rounded Bake button with space below it. No overlap or clipping is visible.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `sb-1a-qa-shots-pm/390x844-dpr3-default.png` | 1170×2532 | `ae688f0dd1f42d5578c46ce8d15cf198e70f5167aeafc44490b0108ad27fc6c9` |
| `sb-1a-qa-shots-pm/360x800-dpr3-default.png` | 1080×2400 | `f695d756ac4f0380a19a59c6c2598db294db2f01f36c8ed00e967220dadd55c8` |
| `sb-1a-qa-shots-pm/360x800-dpr1-default.png` | 360×800 | `900c3147c08dc335d9f6e9feb7f08eb95f806a46ea82e1e440d8885e3d9a509f` |

All three screenshots are byte-identical to the corresponding default screenshots from the branch review.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `507e54c6680fc5fe59bd0fe720f418edf2d9ba6a`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/sb-1a-r1-chatA` `d26a13dfa4ae36704bff4219bf74aeb3c38c05a3`, `refs/pull/240/head` `d26a13dfa4ae36704bff4219bf74aeb3c38c05a3`. All unchanged.

## 5. Non-Blocking Notes

1. The v1 kit review (NEEDS REWORK) is not committed; main holds only the approving v2 re-review. As recorded in the branch review, this does not block.
2. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`522`, exit 1). Against the earlier base `8b544a88` it prints `1586`. The product step remains `345`.
3. The branch review's other notes still stand: the hand-back's ink count (this check measured `8144` non-transparent pixels at 4× and `2036` at 2×), the hand-back's older gh-pages tip, the hand-back's wording, and the malformed-recipe loading behaviour.
4. `npm ci` printed that it found 10 dependency vulnerabilities (9 moderate, 1 critical), the same count as in the previous post-merge check. `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #240 merged the reviewed tip approved by the CEO, the merge tree equals the reviewed tip `d26a13df`, the doc push adds only the locked build review, the kit, the v2 kit review, the Phase 1c.4 v2 docs and the 9 blobs match, the Sketchbook layout and crisp 4× preview hold on all three viewports, the v1 `moss-crate` goldens hold, all gates and four smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
