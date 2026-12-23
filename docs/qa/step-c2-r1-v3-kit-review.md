# Step C2 r1 v3 — Independent QA Kit Review

- **Verdict:** `OK TO SEND`
- **Date:** 2026-12-23 (London, UTC+0)
- **Step / Branch:** Phase 1a `C2 r1 v3` (Tactical Choreography & Combat Demo Preset), `step/c2-r1-chatA`
- **Base:** `origin/main` `6419438a8765bc319f4f0fffd6c35413a9d36afd` (`FLOOR 1553`)
- **gh-pages:** `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched)
- **Trial tree SHA:** `50e7d9a3cf363a1514d6ab941ea1fa598a90b972`

## 1. Kit Integrity & Prose Check

- `c2-v3` is mode `755`; `step-c2.md`, `paste-chatA.txt`, `SHA256SUMS` and the root copy `step-c2-v3.md` are `444`.
- `sha256sum -c SHA256SUMS`: `step-c2.md: OK`, `paste-chatA.txt: OK`.
- `step-c2.md` and the byte-identical `step-c2-v3.md`: `581` lines, sha256 `91e7023817d61f3a0181924d278a5ddeae317fa5319f94cac7c64e7aaf1a7e51`.
- `paste-chatA.txt`: `10` lines, sha256 `301eaeff2044b2ca043d6954899ac730b291ba600c567d5e55c86144edf1619b`, branch `step/c2-r1-chatA`.
- `SHA256SUMS`: sha256 `50d317eee529dbc1f5b4ecd4436037ff3635263d2842de0666dd28f01f475610`.
- Earlier kits and review docs are untouched:
  - v1 `c2/`: `755`/`444`, sums OK, guide `1400c1f9…ca0a`, paste `ebc9aa5b…fed6`.
  - v2 `c2-v2/`: `755`/`444`, sums OK, guide `6d970569…51ce`, paste `599bb04c…7a96`.
  - v1 review doc `9ad67200…e3a7` and v2 review doc `20c4977e…09f1`: unchanged.
- `box-paths.ts`: PASS on both v3 files. Raw grep finds only the standard `export TMPDIR` env instruction.
- Prose: compared with v2, v3 updates the clamp text (only when `stage` is passed, `defaultStageCols` removed, `measurePxText` width probe, `y >= 0`), the default-path `{ cols, rows, rain: false }` text, the test text, the added test blob (`5bf1864`), the base (`6419438a`, in both the guide and the paste) and the reference tree (`50e7d9a3` on `6419438a`). The Files table still lists 8 files, and the base blobs match `6419438a`. "CEO Execution" is the move's established name, so there are **0 false CEO attributions**.

## 2. Fresh Clone, Ref Diff Apply, Size & Pins

- Fresh anonymous clone, checked out at `6419438a`. `git ls-remote`: `main` = `6419438a…`, `gh-pages` = `081c9b94…`.
- The embedded reference diff (`516` lines) passed `git apply --check` and `git apply`.
- Exactly the 8 Files-table files changed:
  - `src/runtime/render/feel.ts` (M): base `c103fc5`, trial `619231c7c41510cfc24be10b44ff3ffe8145c533`
  - `src/runtime/render/index.ts` (M): base `2c3f5ed`, trial `899441c21f66c305fe6684dc6055de20f7b2bc8d`
  - `src/runtime/render/pixel-ui.ts` (M): base `ecd2cad`, trial `22ce6f32a578cd7c08c36f8492e5081a8e6a8392`
  - `src/runtime/scene/combat-cues.ts` (M): base `4faa596`, trial `487e50766c7dc2522073d3f96b2ab5707131106e`
  - `tests/FLOOR` (M): base `6b6c6e5`, trial `9cb032d493761d82100d63f628f85d62aa88956d` (`1558`)
  - `tests/runtime/c2-tactical-choreography.test.ts` (A): trial `5bf18641e023226fdbf8c8a7ee8162e1644a3ed5`
  - `tools/play-stage/combat-demo.ts` (A): trial `39232ddd0384a10a92adab7180381978098c4079`
  - `tools/play-stage/page.ts` (M): base `88ca5dd`, trial `de955842e7614be9a4dda956bb77fadc82239bc5`
- Resulting tree: `50e7d9a3cf363a1514d6ab941ea1fa598a90b972` (exact match).
- `scripts/step-size.sh 6419438a…`: **`346` changed lines (`+326 -20`)**, under the 400 cap.
- All 6 permanent pins (b2s `SHA256SUMS` 4/4 OK) and the untouched trees (`tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/types`, `src/rules/battle`, `src/runtime/scene/match-link.ts`, `tools/play-stage/board.ts`, `tools/export`, `src/editor`): **0 diff lines**.

## 3. v3 Code Audit

Compared with the v2 reference diff, v3 changes only `combat-cues.ts`, the C2 test and `page.ts`.

- **M2 fix:**
  - `defaultStageCols` is removed.
  - `stageW = stage === undefined ? Infinity : stage.cols * tileW`.
  - `x` is the unclamped C1 centred value when `stage` is omitted, and is clamped to `[0, max(0, stageW - w)]` only when `stage` is passed.
  - `page.ts` line 109 now passes `{ cols: raw.cols, rows: raw.rows, rain: false }` on the default Maker Test path.
- **Node repro** (hit with `amount 1` and badge `STUNNED!`, `tileW 16`):

| Map / target | Call | `-1` pop | `STUNNED!` badge |
|---|---|---|---|
| 14 cols, `c13` | `stage {cols:14, rows:18, rain:false}` | `x=168`, `right=224` (inside `[0, 224]`, near `c13`) | `x=114`, `right=224` |
| 14 cols, `c13` | `stage` omitted | `x=188` (centred C1 position) | `x=161` (centred) |
| 6 cols, `c5` | `stage {cols:6, rows:9, rain:false}` | `x=40`, `right=96` | scale-1 `x=33`, `right=96` |
| 6 cols, `c5` | `stage` omitted | `x=60` (centred) | `x=33` (centred) |
| 6 cols, `c0` | `stage` passed | `x=0` | `x=0` |
| 6 cols, `c0` | `stage` omitted | `x=-20` (C1) | `x=-47` (C1) |

- **Rain:** with `rain: false`, the overlays contain **0** `cc:rain:` and 0 `cc:ink:`. The Combat Demo passes `rain: true` and still draws 1 rain overlay, which drops to 0 during the ink flash.
- **Width probe:** the fit test uses `measurePxText(text, 2).w + badgePad2 (16)`, which equals the scale-2 bake width for `EXECUTION!` (134), `STUNNED!` (110), `BONUS!` (86) and `CRIT!` (74). There is no per-frame uncached badge bake. The scale-1 `EXECUTION!` badge is `75×19`.
- **`y` clamp:** `y = max(0, …)` only when `stage` is passed. On the execution beat, the `-210` pop is at `y=0` (`x=24`, `right=128`), and the `EXECUTION!` badge `cc:bdg:EXECUTION!:1:s1` is at `x=53`, `right=128`.
- **Test:** it adds assertions that the `-210` pop has `y >= 0` and stays inside, and that the `c13` hit on a 14-column map stays `x > 128` and within `[0, 224]` with `stage`, and at its centred `x` with `stage` omitted. It stays at 5 tests, and `FLOOR` stays `1558`.
- **Build law:** no new rAF loop and no timers. `src/types` and `src/sim` have 0 diff. 0 `shadowBlur`/Gaussian in the touched sources. Afterimage caps are unchanged (≤4 per unit, ≤16 total). The `#demo-bar` `min-height: 44px` style is kept.

## 4. Automated Gates & Smokes

- `npm ci`: OK.
- `npm run green`: **PASS**. `1558` tests, `1558` pass, `0` fail; `check:floor OK (pass 1558, floor 1558)`; typecheck, typecheck:tools and eslint clean; depcruise `no dependency violations found (204 modules, 577 dependencies cruised)`; `check:state OK`; `check:law OK`; `check:diff findings: 0`; 0 TMPDIR leftovers. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- Targeted: `checks-box-paths.test.ts` **7/7**, `c2-tactical-choreography.test.ts` **5/5**, `c1-combat-cues.test.ts` **4/4**, `scene-fence.test.ts` **1/1**.
- b2s smoke, ports `4371`, `4372`, `4373`: **3/3 `SMOKE PASS`**, 37 ok each.

## 5. Live Headless Chrome Touch Verification (`390×844` & `360×800`, DPR 3)

Maker dev build of the v3 trial tree, served over local HTTP.

| Check | 390×844 | 360×800 |
|---|---|---|
| Demo Test: console/page errors | 0 | 0 |
| Demo Test `driver.stats.failed` / `errors` | 0 / 0 | 0 / 0 |
| Demo Test overflow / JS `gl.readPixels` | 0 / 0 | 0 / 0 |
| Demo Test rain visible | none (grass board unchanged) | none |
| Empty Test | "Place a unit on this stage to test it.", 0 errors | same |
| `?preset=combat-demo`: 6 buttons height | all `44` CSS px, 0 off screen | all `44` CSS px, 0 off screen |
| 5 beats tapped in order: new errors / overflow | 0 / 0 | 0 / 0 |
| Combat Demo JS `gl.readPixels` | 0 | 0 |
| `EXECUTION!` fully visible (`53..128` native) | Yes | Yes |
| `-210` fully visible (`y=0`) | Yes | Yes |

## Notes (not blocking)

- On the 6-column Demo map, a plated `STUNNED!` badge (`110` px) is wider than the `96` px map, so it would now draw at scale 1 (`63×19`) and clamp inside the map. This is intended by the fit rule. The default Demo Test emits no badges today.
- On maps narrower than 8 columns, right-edge damage pops are now kept inside the map (`c5` on 6 columns: `x=40` instead of the centred `x=60`). This is the intended clamp to the real map width.

## Verdict

`OK TO SEND`. M2 and the three notes from v2 are fixed, and there are no new must-fixes. Kit integrity, tree, size, pins, build law, gates, smoke and the live touch pass all pass.
