# SB-1a r1 Kit Re-review (v4 rework) — Part 1

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (Europe/London)
- **Scope:** Part 1 only (SB-1a r1 kit after its one rework round). Part 2 (Phase 1c.4 plan amendments v2) already passed in the v1 review and was not re-reviewed.
- **Previous review:** `step-sb-1a-r1-kit-review.md` (unchanged, sha256 `82cf62575e2e6125e476d20b02ecec8d4c1b89259e7f4aa2ea477ff4cf4ec944`).

## Verdict: OK TO SEND

- **M1 (Bake button clipped 6 px below the viewport): FIXED.**
- **M2 (trial tree SHA and step-size count mismatch): FIXED.**
- No new blocking finding. No scope added beyond the two fixes.

---

## 1. Kit integrity

| File | Lines | Mode | sha256 | SHA256SUMS |
| --- | ---: | --- | --- | --- |
| `step-sb-1a.md` | 622 | 444 | `6acae251790f113c199a9505279cbb525c0cbf64daaf105b4953671909e21966` | OK |
| `paste-chatA.txt` | 10 | 444 | `8a0e14c032e8fe90778475300e0155f71190fb5aa8a196fbb1ad3bdd231f832a` | OK |

- Base `origin/main` `8b544a884bb6a06797737ee673c0a79a6cdc999c` = `cd1079a2eca1f4c1957324afc96affc4d695ae18` + `docs/qa/step-a4-1-r1-post-merge.md` (sha256 `8a4dace07971e19c0e23ae5e74e6f34be073cf475ab88b477e8f4f02721e3c89`, exact match).
- `paste-chatA.txt` line 1 `export GH_BUILDER_TOKEN=<PASTE TOKEN HERE>` and line 2 `Use all your helper agents, take your time, never rush, and self-review before hand-back.` are present. Its guide-integrity line now quotes 622 lines and the v4 sha256 (the only paste change).
- The `**Done means:**` block is present.

## 2. v4 vs v3 diff — only M1 and M2 changed

Guide (`step-sb-1a.md`) changes, all tied to M1 or M2:
1. One new CSS bullet: reset the inherited sheet padding with `[data-studio="sketchbook"] { padding: 0; gap: 0; box-sizing: border-box; }`; `.sb-bar` keeps its safe-area padding (M1).
2. **Size:** line: trial tree now `cf02e4ab395a8697784d0ddc55a99eb8a222932c`, `345` changed lines (`+337 -8`); adds trial commit `313b4cd06042c2a363b9cd00d7cdb3275a8e667f` (M2).
3. Files table, `tools/maker/app.css`: 328 → 329 lines, blob `2c74a3c…` → `5b1d3514995973309fa8aaaffae767e0344be516` (M1).
4. **Done means:** step-size note: `343 (+335 -8)` → `345 (+337 -8)` (M2).
5. **Done means:** headless line gains "every control's `getBoundingClientRect().bottom` <= `innerHeight` and `top` >= 0" (M1).
6. Reference diff heading: trial tree `d0103027…` → `cf02e4ab…` (M2).
7. Reference diff, `tools/maker/app.css` hunk: index `2c74a3c` → `5b1d351`, hunk count `+305,24` → `+305,25`, and one added line `+[data-studio="sketchbook"] { padding: 0; gap: 0; box-sizing: border-box; }` (M1).

Paste change: only the guide-integrity line (622 lines, v4 sha256).

Product change between the v3 and v4 reference diffs: **one file, one hunk, one added line** — `tools/maker/app.css`, the reset rule above. No other product file, test, or FLOOR change. No scope creep.

## 3. Applied tree on base `8b544a88`

- `git apply --index` of the v4 reference diff: clean. `git write-tree` = `cf02e4ab395a8697784d0ddc55a99eb8a222932c` — **exact match**.
- Files-table blobs and line counts, 9/9 match:

| Path | Lines | Blob |
| --- | ---: | --- |
| `tools/maker/studio.ts` | 109 | `593ab38a181f09a7e2d92ff10b46768485e7554a` |
| `tools/maker/tool-bar.ts` | 110 | `5af14c44e9393bcc59adb4d0765dad4138dde2b2` |
| `tools/maker/stage.ts` | 990 | `b3b2f94d3983e967ce75d29599076791b9f71253` |
| `tools/maker/home.ts` | 844 | `bb94866b4e1c3e959514850e7197ad110213b3f6` |
| `tools/maker/sketchbook.ts` | 186 | `e29c60eedb974b7b5705f768791c48b51ab05223` |
| `tools/maker/app.css` | 329 | `5b1d3514995973309fa8aaaffae767e0344be516` |
| `tests/tools/sb-1a-sketchbook.test.ts` | 103 | `125d919d413a30ef5c78d789a6f59dedff859231` |
| `tests/tools/f4a-tools.test.ts` | 148 | `1b25fa3c602e2dec81a5fc729f1cf2c17d818424` |
| `tests/FLOOR` | 1 | `cfdfb83dc375ca0d417e7f09d6f9d3a0d520cf89` |

- `bash scripts/step-size.sh 8b544a884bb6a06797737ee673c0a79a6cdc999c` → `step-size: 345 changed lines (+337 -8) against 8b544a88: 150-400: normal`. `git diff --cached --numstat`: 337 insertions, 8 deletions.
- Counts agree everywhere: the **Size:** line says `345` (`+337 -8`), the **Done means:** line says `345` (`+337 -8`), and the paste quotes no size count. The old `343`/`344` figures are gone.
- The trial commit `313b4cd06042c2a363b9cd00d7cdb3275a8e667f` is not on the remote and not in the clone, so it could not be checked. The tree it names is the one that matters, and that matches. Non-blocking.

## 4. Standard gates (fresh anonymous clone, TMPDIR under the workspace)

| Gate | Result |
| --- | --- |
| `npm ci` | exit 0 |
| `npx tsc --noEmit -p tsconfig.json` | exit 0 |
| `npx tsc -p tools/tsconfig.json --noEmit` | exit 0 |
| `npm run green` | exit 0; `1750` tests, `1750 pass / 0 fail`; `check:floor OK (pass 1750, floor 1750)`; `tests/FLOOR` = `1750`; eslint 0; depcruise `224 modules, 658 dependencies`, no violations; `check:state OK`; `check:law OK`; `check:diff findings: 0` |
| Focused suites (`sb-1a-sketchbook`, `f1-look-kit`, `f4a-tools`, `maker-law`) | `22 pass / 0 fail` |
| depcruise incl. `tools` | `425 modules, 1422 dependencies`, no violations |
| Permanent pins | 7/7 unchanged (`tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`) |
| b2s `SHA256SUMS` | 4/4 OK |
| Goldens | `tests/tools/golden`, `data/recipes`, `data/templates` unchanged vs base; `moss-crate@1` pin `5c8bbaec…` intact; golden tests inside green pass |
| b2s smoke, port 9091 (solo) | `37 ok / 0 FAIL`, `SMOKE PASS` |
| b2s smoke, port 9092 (solo) | `37 ok / 0 FAIL`, `SMOKE PASS` |
| b2s smoke, port 9093 (solo) | `37 ok / 0 FAIL`, `SMOKE PASS` |
| f4b1 smoke, port 9094 (solo) | `14 ok / 0 FAIL`, `SMOKE PASS` |

Smokes ran one after another; before each, no other smoke or headless Chrome was running. Ports 6081 and 5903 were avoided.

## 5. innerHeight assertion

- The new check lives only in the guide's **Done means:** headless line. No automated test in the repo asserts it: `tests/tools/sb-1a-sketchbook.test.ts` is byte-identical to v3 (blob `125d919…`) and never reads `app.css`.
- Equivalent probe: on the v4 build in headless Chrome, the v3 sheet styling was restored with an injected override `[data-studio="sketchbook"] { padding: 16px !important; gap: 10px !important; box-sizing: content-box !important; }` (computed `padding: 16px`, `gap: 10px`, `box-sizing: content-box`). Result, `button[data-act="sb:bake"]`:
  - `390×844 DPR 3`: `x=28, y=798, w=334, h=52, right=362, bottom=850` → bottom > `innerHeight` 844, assertion **fails** (same as the v1 finding).
  - `360×800 DPR 3`: `x=28, y=754, w=304, h=52, right=332, bottom=806` → bottom > 800, **fails**.
  - `360×800 DPR 1`: `x=28, y=754, w=304, h=52, right=332, bottom=806` → bottom > 800, **fails**.
- With the override removed, Bake returns to bottom `834` at 390×844. So the Done-means check would catch the old CSS.

## 6. Visual recheck (built Maker, fresh demo project → More → Bake Sketchbook, headless Chrome)

Inputs: viewport and DPR as named; boxes from `getBoundingClientRect()` in CSS px.

### 390×844 DPR 3 (default 4×)

| Control | x | y | w | h | right | bottom |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `sb:close` ← | 16 | 16 | 48 | 44 | 64 | 60 |
| `sb:zoom:1` | 25 | 705 | 58.66 | 44 | 83.66 | 749 |
| `sb:zoom:2` | 89.66 | 705 | 58.67 | 44 | 148.33 | 749 |
| `sb:zoom:4` | 154.33 | 705 | 58.67 | 44 | 213 | 749 |
| `sb:grid` | 221 | 705 | 68 | 44 | 289 | 749 |
| `sb:foot` | 297 | 705 | 68 | 44 | 365 | 749 |
| `sb:bake` | 12 | 782 | 366 | 52 | 378 | **834** |

Parts: `h1` "Bake Sketchbook" `x=72, y=26.5, w=216.58, h=23, right=288.58`; `.sb-chip` `x=296.58, y=24.5, w=77.42, h=27, right=374, bottom=51.5`; `.studio-head` `h=75`; `.sb-card` `x=12, y=85, w=366, h=677, right=378, bottom=762`; `.sb-bar` `x=12, y=772, w=366, h=72, bottom=844`; `.sb-canvas` `x=157, y=363.5, w=76, h=108`.

### 360×800 DPR 3 and 360×800 DPR 1 (identical boxes)

| Control | x | y | w | h | right | bottom |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `sb:close` ← | 16 | 16 | 48 | 44 | 64 | 60 |
| `sb:zoom:1` | 25 | 661 | 55.33 | 44 | 80.33 | 705 |
| `sb:zoom:2` | 86.33 | 661 | 55.34 | 44 | 141.67 | 705 |
| `sb:zoom:4` | 147.67 | 661 | 55.33 | 44 | 203 | 705 |
| `sb:grid` | 211 | 661 | 58 | 44 | 269 | 705 |
| `sb:foot` | 277 | 661 | 58 | 44 | 335 | 705 |
| `sb:bake` | 12 | 738 | 336 | 52 | 348 | **790** |

Parts: `h1` `x=72, y=26.5, w=186.58, h=23, right=258.58`; `.sb-chip` `x=266.58, y=24.5, w=77.42, h=27, right=344`; `.sb-card` `x=12, y=85, w=336, h=633, right=348, bottom=718`; `.sb-bar` `x=12, y=728, w=336, h=72, bottom=800`; `.sb-canvas` `x=142, y=341.5, w=76, h=108`.

### Results on all three viewports

- **Bake inside the viewport:** bottom `834` of `844`, and `790` of `800` — 10 px clear on each, matching EA's figures. The same boxes hold in the Grid+Foot, 2×, 1× and Bake states.
- **Every control inside `innerWidth`/`innerHeight`:** outside list empty in every state measured. Sheet computed `padding: 0px`, `gap: 0px`, `box-sizing: border-box`; sheet `scrollHeight` = `clientHeight`.
- **Bottom safe area:** `.sb-bar` keeps `padding: 10px 0 calc(10px + env(safe-area-inset-bottom))` (`tools/maker/app.css:325`). Headless inset is 0, giving the 10 px gap. Simulated insets (override of `.sb-bar` `padding-bottom`): inset 34 → Bake bottom `800` of 844 and `756` of 800; inset 48 → `786` of 844 and `742` of 800. Still inside, with the inset kept clear.
- **Tap targets:** all ≥ 44 px; smallest `48×44` (back) and `55.33×44` (zoom at 360).
- **Overlaps / clipping:** 0 control overlaps; no clipped text (title, name, chip, buttons, empty copy, note); no page or body scroll.
- **Edges after padding removal:** back button left `16`; Offline chip right margin `16` (390 − 374, 360 − 344); card and Bake left/right margins `12`; back button top `16`; header `75` tall. Nothing is pushed against the screen edges.
- **Look:** calm r62 light sheet (`rgb(255, 255, 255)`), read-only `<span class="sb-name">`, no tab bar. Inline inspection of the screenshots confirms rounded Bake corners fully visible with a clear gap below.

### Preview pixels

Canvas backing pixels (`getImageData`), demo project, default open:

| State | Canvas | Non-transparent px | Colours | Hash |
| --- | --- | ---: | ---: | --- |
| 4× | 76×108 | 8144 | 15 | `2029066805` |
| Grid on (4×) | 76×108 | 8159 | 44 | `3710325874` |
| Grid + Foot (4×) | 76×108 | 8166 | 61 | `26796373` |
| 2× | 38×54 | 2036 | 15 | `1173561665` |
| 1× | 19×27 | 509 | 15 | `2369458246` |

- Same values on all three viewports. `image-rendering: crisp-edges`.
- Crisp integer scaling: non-uniform pixels inside each zoom block = `0` at 4×, 2× and 1×. Downsampling 2× and 4× back to 1× differs from the 1× canvas in `0` pixels.
- Grid changes `3452` pixels vs plain 4×; Foot adds a change of `183` pixels vs Grid-only.
- Bake: canvas after `sb:bake` is identical to before (`bakeSame: true`, hash `2029066805`), as expected for a re-bake with the same seed/params.
- Screenshot PNG decode (Pillow): at DPR 1 the 4× crop (76×108) has `0` non-uniform pixels in 4×4 blocks and the 1× crop (19×27) has `0`; 16 distinct colours; the crate is drawn. At DPR 3 the canvas top sits on a half CSS pixel (`y=363.5`), so device rows straddle block edges and a block-uniformity count is not meaningful there; the DPR 3 screenshots were inspected inline and show crisp, square pixels.

### Empty states and fallback toast

Rendered from `sketchSheet()` output for each state, with the built Maker CSS, at all three viewports:
- invalid (`recipes/broken@1.json` = `{bad` plus an unknown-shape recipe): "This project's art recipes can't be shown. Open a project with working recipes to see its art here."
- starters (empty template, starters registered): "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here."
- default (empty template, no starters): "This project doesn't have any art recipes. Open a project that includes recipes to see its art here."
- Priority invalid > starters confirmed (`invalid` returned when both apply).
- Each empty state shows **Back to Stage** at bottom `834` (390×844) / `790` (360×800), `366×52` / `336×52`; 0 outside, 0 small, 0 overlaps, 0 clipped.
- Fallback: selected object `obj_bad` with `recipe.ref = "missing@9"`, `seed = "weird"` → toast `"This object's recipe can't be shown. Showing Moss Crate."`, item `moss-crate@1`, seed `0` (default). Note box bottom `718` at 360×800; Bake bottom `834` / `790`; nothing outside or clipped. The fallback screenshots come from static sheet HTML, so their canvas is unpainted; the live preview pixels are covered above.

### Law 10 probes (inputs preserved verbatim)

- Demo files with `obj_bad` (`missing@9`, seed `"weird"`), `obj_inv` (`recipe: "not-an-object"`) and `obj_noseed` (seed `-3.5`): after opens and `sb:zoom:1`, `sb:grid`, `sb:foot`, `sb:bake`, `sb:zoom:9`, `sb:unknown`, the files are unchanged.
- `obj_ok` seed `77` → seed `77`; `obj_noseed` → default seed `0`; `obj_inv`, unknown selection `no_such_obj`, selection `"garbage"` → no toast, first recipe shown, no crash.
- Invalid-only project: files unchanged, `invalid` empty state.

### Clock, performance, leaks

- `requestAnimationFrame` calls counted by wrapper: `0` before and `0` after a 600 ms idle wait on each viewport. Added lines contain `0` `requestAnimationFrame`. One clock, no new loop.
- Idle 2 s (CDP Performance): TaskDuration `0.49 ms` (390×844 DPR 3), `0.58 ms` (360×800 DPR 3), `0.65 ms` (360×800 DPR 1); script, layout and recalc `0`.
- 10 Grid toggles including click round-trips: `399 ms`, `388 ms`, `442 ms` (about 40 ms per toggle, dominated by automation overhead).
- Open/close cycles at 390×844 DPR 3: DOM elements `281` while open and `256` after close, identical across 8 cycles; `0` leftover `[data-studio="sketchbook"]` nodes after 5 closes; JS listeners `47` constant. No leak.
- Added lines contain `0` network calls (`fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `http`); page requests outside the local server were only `blob:` URLs.
- No `src/`, play-stage or play-game file changed → no runtime/play-stage path change → **no phone rows required**.

## 7. Build law

- Laws 10, 12, 13: `check:law OK`, `check:diff findings: 0`; no bare numeric literal after `??` in added `tools/maker` lines; Law 10 probes above preserve stored values.
- CSS uses `var(--*)` tokens only (no raw `#`, `rgb(`, `rgba(` in added CSS); `maker-law` suite passes.
- No trailing blank line at EOF in any of the 9 changed files.
- Scope: only the listed Maker, test and FLOOR files; no schema bump, no CN, no tab bar, no picker.

## Screenshots (mode 444, inspected inline)

Folder `sb-1a-qa-shots-v2/`, for each of `390x844-dpr3`, `360x800-dpr3`, `360x800-dpr1`:
- `-default.png`, `-grid-foot.png`, `-1x.png`
- `-empty-invalid.png`, `-empty-starters.png`, `-empty-default.png`
- `-fallback-toast.png`
- `-v3css-emulated.png` (old CSS restored; Bake clipped)

## Non-blocking notes

1. The innerHeight check is a hand-back instruction in **Done means:**, not an automated repo test. It is still enough, since the equivalent probe fails on the v3 CSS.
2. Trial commit `313b4cd06042c2a363b9cd00d7cdb3275a8e667f` is not published, so it was not checked; the write-tree result is what was verified.
3. Carried from v1, observation only: `kit-presend` does not check paste lines 1–2 or `**Done means:**`. Not fixed here.
4. Side observation, not caused by this rework: when a project holds a valid `moss-crate@1` plus an invalid `recipes/broken@1.json`, opening the Sketchbook showed the `invalid` empty state instead of Moss Crate. It looks like one bad recipe file makes the whole project unreadable to the Sketchbook. Worth a look in a later slice; it does not block SB-1a.
