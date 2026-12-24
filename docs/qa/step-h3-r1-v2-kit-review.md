# Step H3 r1 v2 Kit Review: Smart Target Picker + Queue -> `READY`

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/h3-r1-chatA`
- **Base:** `origin/main` `46576cf53602cc315beb55b71f0b0067eed097e7` (`FLOOR 1572`; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)
- **Rework scope:** v2 fixes the single v1 must-fix (queue chips were `86.3×19.0` / `80.2×19.0` CSS px).

## 1. Locked Kit Integrity and Diff vs v1

- v2 directory mode `755`, all 3 files mode `444`, `sha256sum -c SHA256SUMS` OK (`step-h3.md: OK`, `paste-chatA.txt: OK`). The top-level copy `step-h3-v2.md` is byte-identical (`cmp -s`).
- `step-h3.md`: `599` lines, sha256 `18bfb26cb6557d002d983ac57615e3b1bda2959ea9e418b0be2211d4b7a9d223`
- `paste-chatA.txt`: `10` lines, sha256 `0c74069970f9c5f818df43a3fdc579a065c31d705a3bbe9804880a7e3b2f9581`
- `SHA256SUMS`: `2` lines, sha256 `bef780c266a1ce5756511d0774fc484e93280931b6b7144d575765fc8b3fb0db`
- The paste names branch `step/h3-r1-chatA`, base `46576cf5...`, the v2 guide sha `18bfb26c...`, the same 7 files as the Files table, the 3-file handback set under `handback/step-h3/r1/`, and the `FLOOR 1576` gates. All consistent.
- Box paths: `node tools/checks/box-paths.ts` on the v2 directory and the top-level copy gives `box-paths PASS`. A raw grep finds only the standard builder `TMPDIR` line.
- False CEO attributions: `0`.
- **v1 untouched:** the v1 kit directory is `755` with files `444`, and its hashes are unchanged (guide `2deb6e1e...`, paste `799bf2a1...`, sums `9493f375...`). The top-level v1 guide is `2deb6e1e...`. The v1 review `step-h3-r1-kit-review.md` is mode `444`, sha256 `733738e51a1ddaee5e2f0d8218d39a3a58a929c5b024ba36b4097ba0de08c3f2`.
- **Guide prose changes vs v1:** the title gets "(v2 kit)". "Done means" adds that every `.ch-qchip` is a `≥44×44` tap target for 1 to 4 queued actions. The layout description names `queueH: 48` and `queueChips` (`76×44`, `chipStep: 84`). Test 4 and the live check now include the chips. The reference tree is `f55ddd56`.
- **Reference diff changes vs v1:** only 3 files differ: `h3-smart-target-queue.test.ts`, `combat-hud-model.ts` and `combat-hud.ts`. `combat-demo.ts`, `combat-queue.ts`, `page.ts` and `tests/FLOOR` are byte-identical to v1.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff passes `git apply --check` and applies cleanly on `46576cf5`.
- **Trial tree:** `f55ddd56d4b877b2478e654d0e78146a29c0f07a` (exact match).
- **Step size:** `step-size: 350 changed lines (+319 -31)`, at the `350` target and under the `400` cap.
- **Files table, 7/7 blobs match:**
  - `tests/FLOOR`: `340b3519a5d90e562d088561582bcf18c32734d0`
  - `tests/runtime/h3-smart-target-queue.test.ts`: `9bc38931558a12feadd0691851ab077c2f419abb`
  - `tools/play-stage/combat-demo.ts`: `d7cb2ac1c5acf1ca3d3ee9ee5005fe9b64c26099`
  - `tools/play-stage/combat-hud-model.ts`: `ce87481d8f1b730d03dab746033be387e7de26c6`
  - `tools/play-stage/combat-hud.ts`: `890edcf6e7deef48ccba2b010cef13b8047b83da`
  - `tools/play-stage/combat-queue.ts`: `16cb63436c4749077f2f114b55561c360b9515c5`
  - `tools/play-stage/page.ts`: `e66c1a427364c62f4caf3a77cd26a25cc7d16686`
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22c...`, `src/types/core-types.ts` sha256 `897d51db...`, b2s `SHA256SUMS` sha256 `cb9e37b4...` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.

## 3. v2 Code Inspection and Build Law

- `HUD_DEFAULTS`: `queueH` goes from `30` to `48`. New named defaults are `chipW: 76`, `chipStep: 84`, `ribbonInset: 6` and `ribbonBorder: 2`.
- `.ch-qchip`: `min-width: 44px; min-height: 44px; width: 76px`, `9px` monospace, flex-centred. `.ch-queue` uses `gap: 2px; padding: 0 4px; overflow: hidden`.
- `planH3OverlayLayout` now returns `queueChips`: up to 4 rects of `76×44`, placed inside the ribbon.
- **Test 4** now checks `≥44×44` and no overflow for the 2-chip and 4-chip `queueChips`, and checks `full.queueChips.length === 4`. Its pairwise overlap set includes the 4 chips, so chips are checked against each other, `CLEAR`, `READY`/`END`, the skill tiles, the orb plate and the picker controls. It runs on `360×800` and `390×844`. This genuinely covers the v1 gap at the model level, and the live DOM check below confirms the rendered sizes.
- **Build law:** the added lines contain no `setTimeout`, `setInterval`, second `requestAnimationFrame`, `shadowBlur`, `kind ===` or `readPixels`. The change stays Play/Test-side. `check:diff` reports 0 findings. `WIRE` is unchanged and still a 1-tap beat, so the directional layer stays in `H3b`.

## 4. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1576 pass, 0 fail`, `FLOOR 1576`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- Targeted tests (`h3-smart-target-queue`, `h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `35 pass, 0 fail`.
- `3× b2s` smokes, run one after another on ports `5601`, `5602`, `5603`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 5. Live Headless Chrome (touch on, unmodified v2 trial builds)

Every visible `<button>` in `#combat-hud`, including every `.ch-qchip`, was measured with `getBoundingClientRect()`. Results are the same on `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3 unless noted.

| State | Visible buttons | Chips (each) | Small (<44) | Overlap | Overflow | Ribbon scroll |
|---|---|---|---|---|---|---|
| idle | 7 | none | 0 | 0 | 0 | none |
| picker open (`IAIDO`) | 10 | none | 0 | 0 | 0 | none |
| 1 queued | 9 | `76.0×44.0` | 0 | 0 | 0 | no |
| 2 queued (`1: IAIDO [A] > 2: DASH [B]`, `-15`) | 10 | `76.0×44.0` | 0 | 0 | 0 | no |
| 3 queued | 11 | `76.0×44.0` | 0 | 0 | 0 | no |
| 4 queued (`... > 3: IAIDO [A] > 4: IAIDO [B]`) | 12 | `76.0×44.0` | 0 | 0 | 0 | no (`scrollWidth` = `clientWidth`) |
| 3 queued + `DASH` picker open | 14 | `76.0×44.0` | 0 | 0 | 0 | no |

- Chips sit fully inside the `48` px ribbon. On `360` the ribbon is `348` wide, and the 4 chips run from x `12.0` to x `346.1`. On `390` the ribbon is `378` wide. No chip text is clipped (`scrollWidth` ≤ `clientWidth`).
- Overlap checks covered buttons against each other, and chips against the portrait, top-right, orb plate and picker tray.
- At 4 queued, all 4 skills are disabled (queue cap), as designed.
- Tapping chip 3 of 4 removed it (`4: IAIDO [B]` dropped, 3 chips left). `CLEAR` emptied the queue and restored `END` and aura `60`.
- **`READY` playback:** `IAIDO` then `DASH` play in order. Over the 18 rAF frames right after tapping `READY`, the HUD and every visible HUD element moved **`0.000 px`** on all 3 viewports. Aura ends at `45`.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `36` captured shots.
- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`), and the picker does not open. `1X` and `||` stay active, as in H2.
- **`?preset=roam-demo`:** `#combat-hud` is absent and `#roam-dpad` shows 4 buttons of `44×44`. An East tap moves Arbiter one tile east (checked visually).
- **`?frame=vertical`:** 2 queued chips are `76.0×44.0`, with 0 small, overlap or overflow.
- **Default play-stage and Maker:** `#combat-hud` is absent.
- **Errors:** `0` console or page errors and `0` `readPixels` calls in every run.
- **Inline visual inspection:** 2-chip and 4-chip queued states at `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3, the picker, 3 chips with the picker open, playback, readonly, roam before and after East, and vertical. The taller `48` px ribbon sits over the empty floor rows below the units. All 4 units, their HP bars, the orbs, `CLEAR`, `READY` and the skill dock stay fully visible and unclipped. The 4 chips and their `>` separators fit on one line, and the `9px` chip text is legible.

## 6. Non-blocking Notes (carried from v1, unchanged)

- `page.ts` sets `hazards` to an empty list, so `!HAZ` never appears live. The guide calls it optional.
- While the picker is open, the preview path goes to the first living foe.
- Both foe cards show the name "Ronin".
- The chip text is `9px`, which is small but legible at DPR 3 and DPR 1.

## 7. Sign-off

**`OK TO SEND`**: the v1 chip must-fix is resolved live and in test 4. Engine Architect may hand the v2 push list and verbatim `ChatA` paste to Chief Of Staff.
