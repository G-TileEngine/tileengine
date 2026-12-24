# Step H3b r1 v2 Kit Review: `WIRE` Directional `TILE` & Orientation Layer + Direct Tile-Tap `MOVE`

**Verdict: `OK TO SEND`** (the v1 must-fix M1 is resolved live and in the test)

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/h3b-r1-chatA`
- **Base:** `origin/main` `06762c29fd345c1ddece4d31fe02bcd61c1e83a7` (`FLOOR 1576`; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)
- **Rework scope:** v2 fixes the single v1 must-fix M1 (after a queued `IAIDO [A]`, the default `WIRE` tile was the projected actor tile `(3,3)`, so the default `WIRE` was cancelled and refunded).

## 1. Locked Kit Integrity and Diff vs v1

- v2 directory mode `755`, all 3 files mode `444`, `sha256sum -c SHA256SUMS` OK (`step-h3b.md: OK`, `paste-chatA.txt: OK`). The top-level copy `step-h3b-v2.md` is byte-identical (`cmp`).
- `step-h3b.md`: `666` lines, sha256 `5c1c5265035526f5275aa2327b7ed700cc11a7f74f2f04acb1b05d35b55fa9ec`
- `paste-chatA.txt`: `10` lines, sha256 `2dc1a0f32b94042857adc5bd3da3224bebb3b35e08ae46c04ed3f513a0be39e3`
- `SHA256SUMS`: `2` lines, sha256 `005dad56bb2e47f503b5fac918db885f12ce6d380af5caeca6f5ea891ded128c`
- The paste names branch `step/h3b-r1-chatA`, base `06762c29...` (`FLOOR 1576`), the v2 guide sha `5c1c5265...` and `666` lines, the same 8 files as the Files table, the 3-file handback set under `handback/step-h3b/r1/`, and the `1581` / `FLOOR 1581` gates. All consistent. No stale references.
- Box paths: `node tools/checks/box-paths.ts` on the v2 directory and the top-level copy gives `box-paths PASS`. A raw grep finds only the standard builder `TMPDIR` line (guide L61, paste L10).
- False CEO attributions: `0`.
- **v1 untouched:** the v1 kit directory is `755` with files `444`, and its hashes are unchanged (guide `9e11117f...`, paste `4d2c8d8d...`, sums `2c4b86ae...`). The top-level v1 guide is `9e11117f...`. The v1 review `step-h3b-r1-kit-review.md` is mode `444`, sha256 `e6052991509e6bb7d39a30b34fe0ddb7bedae9036b0804caf1139717ccd39fd1`.
- **Guide prose changes vs v1:** the title gets "(v2 kit)". "Done means" says legal `WIRE` tiles exclude the actor's projected position after earlier queued steps, and that after `1: IAIDO [A]` the default is `(2,3)`, never `(3,3)`. The `page.ts` description, test 3 and the live check add the M1 case (confirm the default, Aura stays `40` with `-20`, `READY` plants the `WIRE`). The trial size is `348`, and the reference tree is `7cb4864e`.
- **Reference diff changes vs v1:** only 3 files differ: `h3b-wire-tile-layer.test.ts`, `combat-queue.ts` and `page.ts`. `tests/FLOOR`, `combat-demo.ts`, `combat-hud-model.ts`, `combat-hud.ts` and `stage-frame.ts` are byte-identical to v1.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`589` lines) passes `git apply --check` and applies cleanly on `06762c29`.
- **Trial tree:** `7cb4864e818a6161e79c2ece273537a3c4073cdf` (exact match).
- **Step size:** `step-size: 348 changed lines (+306 -42)`, within the `350` target and the `400` cap.
- **Files table, 8/8 blobs match (full trial blobs, for the branch review to compare):**
  - `tests/FLOOR`: base `340b351`, trial `6ad20cc130f59996215bed2357cb534ed56700a2`
  - `tests/runtime/h3b-wire-tile-layer.test.ts`: new, trial `ffeb37c111ae4e52a4d9e28e38d5fe57eece13a0`
  - `tools/play-stage/combat-demo.ts`: base `d7cb2ac`, trial `c52864ee7d37f0518a7252bdb94ab3355574adbe`
  - `tools/play-stage/combat-hud-model.ts`: base `ce87481`, trial `5714c19ea5ec64526046e899fc8a367e715ed629`
  - `tools/play-stage/combat-hud.ts`: base `890edcf`, trial `0ca7876d1fe4b6d7618d6ffb3ce4b06c30e0a35e`
  - `tools/play-stage/combat-queue.ts`: base `16cb634`, trial `1143c7515f01d0436251a281fca4c6f65d3cc1e8`
  - `tools/play-stage/page.ts`: base `e66c1a4`, trial `10ecdcc1088c5920e4bd52cb3e5f1f277a304475`
  - `tools/play-stage/stage-frame.ts`: base `16dab6f`, trial `1105d57ce776624a1a918c64567da3fc1d33c9cf`
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22c...`, `src/types/core-types.ts` sha256 `897d51db...`, b2s `SHA256SUMS` sha256 `cb9e37b4...` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`. `package-lock.json` unchanged.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.

## 3. M1 Fix Inspection and Build Law

- `page.ts`: the legal-tile list for highlights, the default tile and canvas taps while the `WIRE` layer is open now also excludes `prev.projectedPos`. The projected position comes from `previewQueue` over the current queue, so it follows queued `IAIDO`, `DASH` and `MOVE` steps. The `prev` computation in the canvas handler moved above the `wireState` branch; behaviour for direct `MOVE` taps is unchanged.
- `combat-queue.ts`: `legalWireTiles` is rewritten from nested loops to `Array.from(...).filter(...)`. It returns the same tiles in the same order.
- **Test 3** now also covers M1: after `IAIDO [A]` the projected actor tile is `(3,3)`, the old current-position default was `(3,3)`, the projected-excluded legal set does not contain `(3,3)` and the new default is not `(3,3)`. `previewQueue` marks the `WIRE` valid with `auraDelta -20` and `projectedAura 40`, and playback executes `IAIDO` (actor to `(3,3)`) and then the `WIRE` (`executed`, Aura `40`).
- **Edge cases (live, `360×800` DPR 3):**
  - Tapping `(3,3)` while `WIRE` is open after `IAIDO [A]`: the anchor stays on `(2,3)`. The stage area of the screenshots before and after the tap is pixel-identical on `360×800` DPR 3 and DPR 1, and the anchor is visibly unchanged on `390×844`.
  - `MOVE [2,2]` then `WIRE`: the default anchor is `(3,2)`. Tapping the projected actor tile `(2,2)` does not move it. Confirm gives `1: MOVE [2,2] > 2: WIRE [TILE]` with Aura `40` and `-20`, and `READY` ends at Aura `40` with the tripwire planted.
  - Removing the `1: IAIDO [A]` chip while `WIRE` is open: the layer stays open and Aura stays `40` with `-20`. `(3,3)` becomes selectable again, and tapping it moves the anchor there. Confirm gives `1: WIRE [TILE]`, and `READY` ends at Aura `40` with the tripwire planted.
  - `CLEAR` while `WIRE` is open: closes the layer, empties the queue and restores Aura `60`. `< BACK` closes the layer and keeps `1: IAIDO [A]`.
  - A second `WIRE` after `IAIDO [A]` and a queued `WIRE`: opens with `-40`, the queued `WIRE` tile is excluded, and both `WIRE` steps execute (Aura ends at `20`).
- **Build law:** the added lines contain no `setTimeout`, `setInterval`, `requestAnimationFrame`, `shadowBlur`, `kind ===` or `readPixels`. There is still one clock. Play/Test-side only. `check:diff findings: 0`. No scope creep.

## 4. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1581 pass, 0 fail`, `FLOOR 1581`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- Targeted tests (`h3b-wire-tile-layer`, `h3-smart-target-queue`, `h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `40 pass, 0 fail`.
- `3× b2s` smokes, run one after another on free ports `5931`, `5932`, `5933`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 5. Live Headless Chrome (touch on, unmodified v2 trial build)

### 5.1 Exact M1 repro (same on `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3)

1. Tap `IAIDO`, then target `A`: ribbon `1: IAIDO [A]`, Aura `60`.
2. Tap `WIRE`: the layer opens above the ribbon, the gold anchor is on **`(2,3)`**, Aura `40` with `-20`.
3. Tap `(3,3)`: the anchor stays on `(2,3)`.
4. Tap `SET WIRE > QUEUE` without changing the tile: ribbon `1: IAIDO [A] > 2: WIRE [TILE]`, Aura stays **`40`** with the **`-20`** pill.
5. Tap `READY`: `IAIDO` hits `A` for `-45`, Arbiter lands on `(3,3)`, then `WIRE SET!` shows and the horizontal cyan tripwire is planted on `(2,3)`. Aura ends at **`40`**.

### 5.2 Buttons, flows and modes

| State | Visible buttons | Min button | Small (<44) | Overlap | Overflow | Ribbon scroll |
|---|---|---|---|---|---|---|
| idle | 7 | `44.0×44.0` | 0 | 0 | 0 | none |
| `WIRE` layer from idle | 13 | `44.0×44.0` | 0 | 0 | 0 | none |
| 1 queued (`1: IAIDO [A]`) | 9 | `44.0×44.0` | 0 | 0 | 0 | no |
| `WIRE` layer above `1: IAIDO [A]` | 15 | `44.0×44.0` | 0 | 0 | 0 | no |
| `1: IAIDO [A] > 2: WIRE [TILE]` | 10 | `44.0×44.0` | 0 | 0 | 0 | no |
| 3 chips mixed (`... > 3: MOVE [2,2]`) | 11 | `44.0×44.0` | 0 | 0 | 0 | no |
| 4 chips mixed (`... > 4: MOVE [1,1]`) | 12 | `44.0×44.0` | 0 | 0 | 0 | no |
| `1: MOVE [4,2]` | 9 | `44.0×44.0` | 0 | 0 | 0 | no |

- Queue chips are `76.0×44.0` and unclipped. Ribbon `scrollWidth` equals `clientWidth` (`344` on `360`, `374` on `390`).
- `WIRE` from idle opens with `-20`, and `< BACK` restores Aura `60`.
- **HUD during playback:** over the 18 rAF frames of `READY` playback of the 4-chip mixed queue, all `47` visible HUD elements moved **`0.000 px`** on all 3 viewports. Aura ends at `40`.
- **Direct tile-tap `MOVE`:** tapping `(4,2)` queues `1: MOVE [4,2]` at `0` Aura, and `READY` walks Arbiter there (checked visually).
- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`). The `WIRE` layer does not open, and a tile tap queues nothing.
- **`?preset=roam-demo`:** `#combat-hud` absent, D-pad 4 buttons `44×44`, East tap moves Arbiter one tile east.
- **`?frame=vertical`:** `WIRE` layer above `1: IAIDO [A]`, `15` buttons, min `44`, `-20`, default anchor `(2,3)`. Confirm keeps Aura `40` with `-20`, and `READY` ends at `40`.
- **Default play-stage and Maker:** `#combat-hud` absent.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `69` captured shots.
- **Errors:** `0` console or page errors and `0` `readPixels` calls in every run.
- **Inline visual inspection:** M1 open, `(3,3)` tap, queued and playback frames on all 3 viewports; `MOVE [2,2]` then `WIRE`; chip removal while open; `CLEAR`; second `WIRE`; 2- and 4-chip ribbons; `MOVE` played; roam before and after East; readonly; vertical. Units, HP bars, legal-tile highlights, the gold anchor on `(2,3)`, the cyan beam, tray, chips and skill dock render cleanly and unclipped.

## 6. Non-blocking Notes

- Both foe cards show the name "Ronin" (carried from H3).
- The chip text is `9px`, small but legible (carried from H3 v2).

## 7. Sign-off

**`OK TO SEND`**: M1 is fixed, and all other checks pass. Engine Architect may hand the v2 push list and verbatim `ChatA` paste to Chief Of Staff.
