# Phase 1c.4 Step SB-1a r1 Branch Review: Bake Sketchbook shell and Sketch preview in the Maker

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `d26a13df`)

- **Reviewed:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/sb-1a-r1-chatA`
- **Tip:** `d26a13dfa4ae36704bff4219bf74aeb3c38c05a3` (`docs(handback): step SB-1a r1`, tree `4d9a7d17f5ebb46669f0446534f56ef5b71a750a`)
- **Code head:** `2de2f19fa1fbf9361fd0559352b8e778888b9da7` (`feat(maker): step SB-1a Bake Sketchbook shell and live Sketch preview`, tree `13fccd701d87e32c5972ed5c79dd94a7150aed48`)
- **Base:** `3612ce2d0a82213facf7e6cecd35904de1f3d00c` (`docs(maker,qa): add step SB-1a r1 kit, kit review and Phase 1c.4 plan amendments`), the kit docs commit and `origin/main`, on top of `8b544a884bb6a06797737ee673c0a79a6cdc999c`
- **`origin/main` at end of review:** `3612ce2d0a82213facf7e6cecd35904de1f3d00c`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Guide:** `docs/maker/steps/step-sb-1a.md`, `622` lines, sha256 `6acae251790f113c199a9505279cbb525c0cbf64daaf105b4953671909e21966`, matching the approved kit `sb-1a-v4`.
- **Kit review on the branch:** `docs/qa/step-sb-1a-r1-kit-review.md`, `197` lines, sha256 `3daede0435264f0595900b5695a0b61a5bdec1ca1f73db3b1cdc956dcab84ac3`, `OK TO SEND`; same content as the locked local v2 re-review. The v1 review (`140` lines, sha256 `82cf62575e2e6125e476d20b02ecec8d4c1b89259e7f4aa2ea477ff4cf4ec944`, NEEDS REWORK) is not on the branch.
- **Slice:** new `tools/maker/sketchbook.ts` (Bake Sketchbook sheet, nearest-neighbour preview, 1×/2×/4×, Grid, Foot, Bake, three empty states, fallback note). More → Bake Sketchbook opens it (`tools/maker/stage.ts:522`, `tools/maker/home.ts:364`). `studioShell` gains an optional 6th argument `tail` (`tools/maker/studio.ts:33`). `STUDIO_CAPS` becomes `["bakeSketchbook"]` (`tools/maker/tool-bar.ts:12`). New `tests/tools/sb-1a-sketchbook.test.ts` (8 tests). `tests/FLOOR` goes from `1742` to `1750`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `d26a13df`, tip tree `4d9a7d17`, code head (`HEAD^`) `2de2f19f` and code tree (`HEAD^^{tree}`) `13fccd70` all match the reported values. The code head's parent is `3612ce2d`.
- `git log 8b544a88..tip`: 3 commits, `3612ce2d` (kit docs), `2de2f19f` and `d26a13df`. All three have author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. So the branch adds 2 commits on the base, as claimed.
- Merge-base of `origin/main` and the tip is `3612ce2d`. `git merge-tree --write-tree origin/main HEAD` exits 0 and writes `4d9a7d17f5ebb46669f0446534f56ef5b71a750a`, the tip tree: clean fast-forward, no conflict.
- `git diff --name-status 8b544a88 3612ce2d`: 5 files, 925 insertions, 139 deletions, docs-only.

| Docs-commit file | Change | Lines | sha256 | Locked local copy |
|---|---|---:|---|---|
| `docs/maker/phase-1c4-checklist.md` | M | 30 | `17b47a7c05f03c374e1a405b5e62e3c59e91355a492dbfc5ef3d36120659101a` | `phase-1c4-docs-v2`, match |
| `docs/maker/phase-1c4-slice-plan.md` | M | 61 | `44b137aedade14be7fea02b0d982715c30e9c585940da737e9a80ec7bdfafc9c` | `phase-1c4-docs-v2`, match |
| `docs/maker/roll4-vary-rulings.md` | A | 35 | `60f00643b44fc2bf419ad1ba7c176d1302107a54485289b0bfcbc7d35d8f7ecb` | `phase-1c4-docs-v2`, match |
| `docs/maker/steps/step-sb-1a.md` | A | 622 | `6acae251790f113c199a9505279cbb525c0cbf64daaf105b4953671909e21966` | `sb-1a-v4/step-sb-1a.md`, match |
| `docs/qa/step-sb-1a-r1-kit-review.md` | A | 197 | `3daede0435264f0595900b5695a0b61a5bdec1ca1f73db3b1cdc956dcab84ac3` | kit review v2, match |

- **Trial tree.** From the code tree `13fccd70`, restoring `docs/maker/phase-1c4-checklist.md` and `docs/maker/phase-1c4-slice-plan.md` to their `8b544a88` blobs and removing the three added docs writes `cf02e4ab395a8697784d0ddc55a99eb8a222932c` exactly, the kit trial tree. No product delta, so there is no delta to report line by line.
- **Scope.** Code commit vs `3612ce2d`: exactly the 9 scoped files, 337 insertions, 8 deletions. Hand-back commit vs code head: adds only `handback/step-sb-1a/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`. Branch vs base: 12 files, +431 −8.
- Files-table blobs and line counts, 9/9 match: `tools/maker/studio.ts` 109 `593ab38a`, `tools/maker/tool-bar.ts` 110 `5af14c44`, `tools/maker/stage.ts` 990 `b3b2f94d`, `tools/maker/home.ts` 844 `bb94866b`, `tools/maker/sketchbook.ts` 186 `e29c60ee`, `tools/maker/app.css` 329 `5b1d3514`, `tests/tools/sb-1a-sketchbook.test.ts` 103 `125d919d`, `tests/tools/f4a-tools.test.ts` 148 `1b25fa3c`, `tests/FLOOR` 1 `cfdfb83d`.
- **Step size.** `bash scripts/step-size.sh 3612ce2d0a82213facf7e6cecd35904de1f3d00c`: `step-size: 345 changed lines (+337 -8) against 3612ce2d: 150-400: normal`, exit 0. Against `8b544a88`: `1409 changed lines (+1262 -147)`, exit 1, because that base also counts the kit docs. The hand-back quotes both lines.
- **Pins 7/7 unchanged** vs base: `tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` `04c152c4`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a`, `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `scripts/check-law.sh` `31fad1cf`, `package-lock.json` `85b42f99`. b2s `sha256sum -c SHA256SUMS`: 4/4 OK.
- **Goldens.** `tests/tools/golden`, `data/recipes`, `data/templates` and `src` are unchanged vs base. Re-baked `moss-crate@1` from the demo template: tile 32 `19x27` `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `27x40` `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`, both matching the pins.
- **Box paths.** `node tools/checks/box-paths.ts` on the three hand-back files and on the branch diff: `box-paths PASS`. Raw grep of the branch diff and hand-back files for the box prefixes: 0.

## 2. Gates (fresh anonymous clone, TMPDIR under the workspace)

| Gate | Result |
|---|---|
| `npm ci` | exit 0 |
| `npx tsc --noEmit -p tsconfig.json` | exit 0, no output |
| `npx tsc -p tools/tsconfig.json --noEmit` | exit 0, no output |
| `eslint --max-warnings 0` | exit 0 |
| `npm run green` | exit 0; tests 1750, suites 9, pass 1750, fail 0, cancelled 0, skipped 0, todo 0; `check:floor OK (pass 1750, floor 1750)`; depcruise `224 modules, 658 dependencies`, no violations; `check:state OK`; `check:law OK`; `check:diff findings: 0 (base 3612ce2d)` |
| Focused suites (`sb-1a-sketchbook`, `f1-look-kit`, `f4a-tools`, `maker-law`) | tests 22, pass 22, fail 0; SB-1a file alone 8/8 |
| depcruise `tools src` | `425 modules, 1422 dependencies`, no violations |
| b2s smoke, port 9261 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| b2s smoke, port 9262 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| b2s smoke, port 9263 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| f4b1 smoke, port 9264 (solo) | exit 0, 14 ok, 0 FAIL, `SMOKE PASS` |

- The four smokes ran one after another. Before each, no other smoke or headless Chrome was running. Ports 6081 and 5903 were not used.
- Each b2s run: GL equals the JS reference with 0 px off by more than 2, worst 1 (4 such lines with worst 1, plus 5 with worst 0). HUD ungraded: `0 of 631800 px` differ outside the board at 390 and `0 of 583200 px` at 360.

## 3. Visual recheck on the built branch

Built Maker (`tools/maker/build.ts`), served at `/maker/`, headless Chrome. Fresh demo project → More → Bake Sketchbook. Boxes are `getBoundingClientRect()` in CSS px. Page errors 0 on every viewport.

### 390×844 DPR 3 (default 4×)

| Control | x | y | w | h | right | bottom |
|---|---:|---:|---:|---:|---:|---:|
| `sb:close` ← | 16 | 16 | 48 | 44 | 64 | 60 |
| `sb:zoom:1` | 25 | 705 | 58.66 | 44 | 83.66 | 749 |
| `sb:zoom:2` | 89.66 | 705 | 58.67 | 44 | 148.33 | 749 |
| `sb:zoom:4` | 154.33 | 705 | 58.67 | 44 | 213 | 749 |
| `sb:grid` | 221 | 705 | 68 | 44 | 289 | 749 |
| `sb:foot` | 297 | 705 | 68 | 44 | 365 | 749 |
| `sb:bake` | 12 | 782 | 366 | 52 | 378 | **834** |

Parts: `h1` "Bake Sketchbook" `x=72, y=26.5, w=216.58, h=23, right=288.58`; `.sb-chip` `x=296.58, y=24.5, w=77.42, h=27, right=374`; `.studio-head` `h=75`; `.sb-card` `x=12, y=85, w=366, h=677, bottom=762`; `.sb-bar` `x=12, y=772, w=366, h=72, bottom=844`; `.sb-canvas` `x=157, y=363.5, w=76, h=108`.

### 360×800 DPR 3 and 360×800 DPR 1 (identical boxes)

| Control | x | y | w | h | right | bottom |
|---|---:|---:|---:|---:|---:|---:|
| `sb:close` ← | 16 | 16 | 48 | 44 | 64 | 60 |
| `sb:zoom:1` | 25 | 661 | 55.33 | 44 | 80.33 | 705 |
| `sb:zoom:2` | 86.33 | 661 | 55.34 | 44 | 141.67 | 705 |
| `sb:zoom:4` | 147.67 | 661 | 55.33 | 44 | 203 | 705 |
| `sb:grid` | 211 | 661 | 58 | 44 | 269 | 705 |
| `sb:foot` | 277 | 661 | 58 | 44 | 335 | 705 |
| `sb:bake` | 12 | 738 | 336 | 52 | 348 | **790** |

Parts: `h1` `x=72, y=26.5, w=186.58, h=23, right=258.58`; `.sb-chip` `x=266.58, y=24.5, w=77.42, h=27, right=344`; `.sb-card` `x=12, y=85, w=336, h=633, bottom=718`; `.sb-bar` `x=12, y=728, w=336, h=72, bottom=800`; `.sb-canvas` `x=142, y=341.5, w=76, h=108`.

### Results on all three viewports

- **Bake inside the viewport:** bottom `834` of `844`, and `790` of `800`, as expected. Same Bake box in the Grid, Grid+Foot, 2×, 1× and Bake states.
- **Every control inside `innerWidth`/`innerHeight`:** outside list empty in every state. Sheet computed `padding: 0px`, `gap: 0px`, `box-sizing: border-box` (`tools/maker/app.css:310`); sheet `scrollHeight` = `clientHeight` (844/844 and 800/800). No page scroll.
- **Bottom safe area:** `.sb-bar` keeps `padding: 10px 0 calc(10px + env(safe-area-inset-bottom))` (`tools/maker/app.css:325`); headless computed `padding-bottom: 10px`. Simulated by overriding `.sb-bar` `padding-bottom`: inset 34 (computed `44px`) → Bake bottom `800` of 844 and `756` of 800; inset 48 (computed `58px`) → `786` of 844 and `742` of 800. Outside list empty in both.
- **v3 CSS emulation** (`[data-studio="sketchbook"] { padding: 16px !important; gap: 10px !important; box-sizing: content-box !important; }`): Bake `x=28, y=798, w=334, h=52, bottom=850` at 390×844 and `x=28, y=754, w=304, h=52, bottom=806` at both 360×800 sizes; outside list `["sb:bake"]`. Removing the override returns Bake to `834` / `790`. The Done-means innerHeight check (`docs/maker/steps/step-sb-1a.md:154`) would catch the old CSS.
- **Tap targets:** all ≥ 44 px; smallest `48×44` (back) and `55.33×44` (zoom at 360). `tools/maker/app.css:323` sets `min-height: 44px; min-width: 44px`; `:326` sets Bake `min-height: 52px`.
- **Overlaps / clipping:** 0 control overlaps; 0 clipped text (title, name, chip, buttons, empty copy, note); no page scroll.
- **Look:** calm r62 light sheet, background `rgb(255, 255, 255)`; read-only `<span class="sb-name">Moss Crate</span>` with `v1`; Offline chip; `[role="tablist"]`/`[role="tab"]` count 0. Inline inspection of the screenshots: rounded Bake corners fully visible with a clear gap below, crisp crate pixels, Grid and Foot overlays drawn.

### Preview pixels

Canvas backing pixels (`getImageData`), demo project, default open, same on all three viewports:

| State | Canvas | Non-transparent px | Colours |
|---|---|---:|---:|
| 4× | 76×108 | 8144 | 15 |
| Grid on (4×) | 76×108 | 8159 | 44 |
| Grid + Foot (4×) | 76×108 | 8166 | 61 |
| 2× | 38×54 | 2036 | 15 |
| 1× | 19×27 | 509 | 15 |

- Computed `image-rendering: crisp-edges` (`tools/maker/app.css:320`).
- Crisp integer scaling: non-uniform pixels inside each zoom block `0` at 4×, 2× and 1×. Downsampling 2× and 4× to 1× differs from the 1× canvas in `0` pixels.
- Grid changes `3452` pixels vs plain 4×; Foot adds `183` changed pixels vs Grid-only.
- Bake: canvas after `sb:bake` differs from before in `0` pixels (76×108, 8144 non-transparent).
- DPR 1 screenshot decode: the 4× crop (76×108, top at device row 342) has `0` non-uniform pixels in 4×4 blocks and 16 distinct colours; the 1× crop (19×27) has 16 distinct colours.

### Empty states and fallback note

- **Starters (live):** fresh Empty project → More → Bake Sketchbook: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here." No canvas, no Bake.
- **Invalid (live):** Empty project with `recipes/broken@1.json` = `{"kind":"nope"}`, reloaded and reopened: "This project's art recipes can't be shown. Open a project with working recipes to see its art here."
- **Default (static):** `sketchSheet()` output for the empty template with no starters registered, injected into the built Maker page: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." The live Maker always registers starters, so this state is not reachable live.
- Priority invalid > starters confirmed in node: empty template + `recipes/broken@1.json` = `{bad` with starters registered gives `invalid`.
- Each empty state: title "No recipes in this game yet"; **Back to Stage** `x=12, y=782, w=366, h=52, bottom=834` at 390×844 and `x=12, y=738, w=336, h=52, bottom=790` at 360×800; back `48×44`; 0 outside, 0 small, 0 overlaps, 0 clipped, no tab bar. Tapping Back to Stage leaves 0 sketchbook nodes and the stage toolbar back.
- **Fallback (live):** demo map with `obj_bad` (`recipe.ref` `missing@9`, seed `"weird"`) at cell 0,0, tapped, then More → Bake Sketchbook: note "This object's recipe can't be shown. Showing Moss Crate.", name Moss Crate, meta `19×27 · 4×`, canvas 76×108 with 8144 non-transparent px and 15 colours. Note box `x=12, y=708, w=366, h=54, bottom=762` at 390×844 and `x=12, y=664, w=336, h=54, bottom=718` at 360×800. Zoom/Grid/Foot row moves up to `y=641` / `y=597`; Bake stays at bottom `834` / `790`. 0 outside, 0 small, 0 overlaps, 0 clipped.

### Law 10 (stored files preserved)

- Live demo: OPFS files before opening and after Grid, Foot, 1×, 2×, 4×, Bake and close: 0 files changed, on all three viewports.
- Live fallback project: files before opening with `obj_bad` selected and after zoom 1×, Grid, Foot, Bake, close, and opens with `obj_ok`, `obj_noseed` and `obj_inv` selected: 0 files changed.
- Live starters and invalid empty projects: 0 files changed.
- Node: demo files with `obj_ok` (seed 77), `obj_bad` (`missing@9`, seed `"weird"`), `obj_inv` (`recipe: "not-an-object"`) and `obj_noseed` (seed -3.5): unchanged after opens and `sb:zoom:1`, `sb:grid`, `sb:foot`, `sb:bake`, `sb:zoom:9`, `sb:unknown`. `obj_ok` → seed 77; `obj_bad` → toast, seed 0; `obj_noseed` → seed 0; `obj_inv`, unknown `no_such_obj` and selection `"garbage"` → no toast, Moss Crate shown. Invalid-only project: `invalid`, files unchanged.
- Live selections of cells 5,1 (`obj_ok`), 0,7 (`obj_noseed`) and 5,7 (`obj_inv`): no note, Moss Crate shown.

### Clock, performance, leaks

- `requestAnimationFrame` wrapper count on the open Sketchbook: `0` before and `0` after a 600 ms idle wait, on each viewport. Added `tools` lines contain 0 `requestAnimationFrame`, timer, `Math.random` or clock calls. `requestAnimationFrame` in `src` stays in `src/runtime/host/raf-driver.ts`.
- Idle 2 s (CDP Performance): TaskDuration `0.29 ms` (390×844 DPR 3), `0.28 ms` (360×800 DPR 3), `0.32 ms` (360×800 DPR 1); script, layout and recalc `0`.
- 8 open/close cycles on each viewport: DOM elements `281` while open and `256` after close, identical every cycle; JS event listeners `41` open and closed, constant; `0` leftover `[data-studio="sketchbook"]` nodes after each close; stage toolbar back each time. No leak.

## 4. Build law, network, phone rows

- Added `tools` lines (231): 0 network calls (`fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `EventSource`, `http`), 0 AI references. Page requests outside the local server during the visual probes: 0.
- Added CSS lines: 0 raw hex, `rgb(` or `rgba(` colours; tokens only.
- Law 12: 0 bare numeric literals after `??` in added lines. No new `kind ===`. No `tablist`.
- No trailing blank line at the end of any of the 9 changed files.
- `src/`, `tools/play-stage` and `tools/play-game` unchanged vs base. The only `turnTag` caller is `src/runtime/render/fx-look.ts:79`, `turnTag(angle, lite)`. No runtime or play path change, so **no phone rows are needed**.

## 5. Hand-back vs code

- `handback/step-sb-1a/r1/changed-files.txt` is byte-identical to `git diff --name-status 3612ce2d 2de2f19f`. `stat.txt` is byte-identical to `git diff --stat 3612ce2d HEAD -- tests tools`. `HANDBACK.md` is 75 lines.
- Green 1750/0, floor 1750, both tsc 0, focused 22/22, step-size 345, pins, blobs and test sha256 values (`679cae9c…` SB-1a test, `1444d94a…` f4a-tools) all match this review.
- VIEW PASS claim (`HANDBACK.md:41`): 0 page errors, no page scroll, 7 controls none under 44×44 or outside the viewport, full title, no tablist, and the Empty project's Back to Stage 52 px tall and inside the viewport all match this review. One figure does not: it says "baked canvas 76x108 with ink 2036". The 76×108 canvas is the 4× preview, which has `8144` non-transparent pixels; `2036` is the 2× canvas (38×54) count. The canvas is non-empty either way, so this is a reporting slip, not a product fault.

## 6. Non-blocking notes

1. **Hand-back ink count.** See section 5: `2036` belongs to the 2× canvas, not the 76×108 4× canvas.
2. **Hand-back gh-pages tip.** `HANDBACK.md:56` says the remote gh-pages tip at hand-back was `f025993bfbbb79732a59f7640b80066b013115e5`. The remote gh-pages tip is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (published 2026-12-26 16:19 UTC+0); `f025993b` is the previous gh-pages commit (2026-12-25 03:25 UTC+0). Nothing was published by this step.
3. **Hand-back tree check wording.** `HANDBACK.md:6` says `git rev-parse HEAD^{tree}` on the code commit; from the tip the code tree is `HEAD^^{tree}`. The stated tree `13fccd70` is correct.
4. **check:diff wording.** The hand-back quotes the pre-commit form `HEAD 3612ce2d is the base itself (main)`; this review's run on the committed tip prints `check:diff findings: 0 (base 3612ce2d)`. Same finding count.
5. **Kit review file.** The docs commit stores the v2 re-review under `docs/qa/step-sb-1a-r1-kit-review.md`; the v1 NEEDS REWORK review is not committed. Not a blocker.
6. **Malformed recipe file.** An Empty project with `recipes/broken@1.json` = `{bad` cannot be reopened from My games: the list shows "Can't open: recipes/broken@1.json Expected property name or '}' in JSON at position 1". The invalid empty state was reached with a parseable but invalid recipe instead. Project-loader behaviour, outside this slice's files.
7. **Carried from the kit review, observation only:** a project holding valid `moss-crate@1` plus `recipes/broken@1.json` = `{bad` opens the Sketchbook in the `invalid` empty state in node (`openSketchbook`), not on Moss Crate. Later slice.

## 7. Screenshots (mode 444, inspected inline)

Folder `sb-1a-qa-shots-build/`, 30 PNGs, for each of `390x844-dpr3`, `360x800-dpr3`, `360x800-dpr1`:
- `-default.png`, `-grid-foot.png`, `-1x.png`, `-bake.png`
- `-inset34.png` (simulated bottom inset 34)
- `-empty-starters.png`, `-empty-invalid.png`, `-empty-default.png`
- `-fallback-toast.png`
- `-v3css-emulated.png` (old CSS restored; Bake clipped)

## 8. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `d26a13df`. No must-fix items.
