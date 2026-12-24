# Step H3 r1 Kit Review: Smart Target Picker + Queue -> `READY`

**Verdict: `NOT OK` (1 must-fix: the queue chips are tappable buttons below the 44x44 CSS px touch minimum)**

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/h3-r1-chatA`
- **Base:** `origin/main` `46576cf53602cc315beb55b71f0b0067eed097e7` (`FLOOR 1572`; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)

## Must-fix

1. **Queue chips are under 44x44 CSS px.** Each queue chip is a `<button class="ch-qchip">` that removes its queued action when tapped (guide "Done means": "tap any chip to remove" and "Every interactive button holds `≥44×44 CSS px`"). Live measurement on the unmodified trial page, `?preset=combat-demo`, after queuing `1: IAIDO [A] > 2: DASH [B]`:
   - `360×800` DPR 3: `1: IAIDO [A]` `86.3×19.0`, `2: DASH [B]` `80.2×19.0` CSS px.
   - `360×800` DPR 1: same, `86.3×19.0` and `80.2×19.0`.
   - `390×844` DPR 3: same, `86.3×19.0` and `80.2×19.0`.
   - The ribbon `#combat-queue` is `30` CSS px tall (`HUD_DEFAULTS.queueH: 30`), and `.ch-qchip` sets no minimum height, so a chip cannot reach `44` px inside it.
   - Repro: open `?preset=combat-demo`, tap `IAIDO`, tap card `A`, tap `DASH`, tap card `B`, then read `getBoundingClientRect()` of each `.ch-qchip`.
   - The new layout test does not catch this: test 4 in `h3-smart-target-queue.test.ts` checks `base.buttons`, `clearBtn`, `pickerBack` and `targetCards`, but never the chips. EA's reported "Queue -> READY ... 8 buttons, min 44x44" also leaves the chips out (the 8 are speed, pause, READY, CLEAR and 4 skills).
   - Fix for the kit: give each chip a hit area of at least `44×44` CSS px (for example a taller ribbon, or a chip hit area that extends beyond the visible ribbon without overlapping CLEAR, READY, the orb plate, the skill dock or the picker tray), keep 0 overlap and 0 overflow on `360×800` and `390×844`, and add the chips to test 4's `≥44×44` and overlap checks.

## 1. Locked Kit Integrity

- Directory mode `755`, all 3 kit files mode `444`, `sha256sum -c SHA256SUMS` OK (`step-h3.md: OK`, `paste-chatA.txt: OK`). The top-level copy of `step-h3.md` is byte-identical (`cmp -s`).
- `step-h3.md`: `599` lines, sha256 `2deb6e1e2e48168727e115f507aa152b1fdc3d6867ed272b116b0cc7b9beabcf`
- `paste-chatA.txt`: `10` lines, sha256 `799bf2a142cadabb2ebdef918cd16318e685f9065bd6d9bf2f648387530040e1`
- `SHA256SUMS`: `2` lines, sha256 `9493f3751f527626da81eacf09c414528059e9f2e56d209569580fac69f208f9`
- The paste names branch `step/h3-r1-chatA`, base `46576cf53602cc315beb55b71f0b0067eed097e7`, the guide sha, the same 7 files as the Files table, the 3-file handback set under `handback/step-h3/r1/`, and the `FLOOR 1576` gates. All consistent with the guide.
- Box paths: `node tools/checks/box-paths.ts` on the kit directory and on the top-level guide copy gives `box-paths PASS`. A raw grep finds only the standard builder `TMPDIR` export line (guide Gates, paste Checks line).
- False CEO attributions: `0` hits for CEO, RaiKynn, ruling or approved.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff passes `git apply --check` and applies cleanly on `46576cf5`.
- **Trial tree:** `e8b0f617e995e9c7514d9a9c11148c063e7f8ff5` (exact match).
- **Step size:** `step-size: 350 changed lines (+319 -31)`, at the `350` target and under the `400` cap.
- **Files table, 7/7 blobs match:**
  - `tests/FLOOR`: `0a02468` -> `340b3519a5d90e562d088561582bcf18c32734d0`
  - `tests/runtime/h3-smart-target-queue.test.ts` (A): `6e2c2a0961be549bc91cf29611f4f9cf79150b32`
  - `tools/play-stage/combat-demo.ts`: `0880b12` -> `d7cb2ac1c5acf1ca3d3ee9ee5005fe9b64c26099`
  - `tools/play-stage/combat-hud-model.ts`: `f75b353` -> `ab9d84a3c500aefadd95bd2beb9207f0f4e73415`
  - `tools/play-stage/combat-hud.ts`: `22430dd` -> `0070fd4162ab44b0bb963d79e5cef3f45fd5a9e2`
  - `tools/play-stage/combat-queue.ts` (A): `16cb63436c4749077f2f114b55561c360b9515c5`
  - `tools/play-stage/page.ts`: `21be84c` -> `e66c1a427364c62f4caf3a77cd26a25cc7d16686`
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` blob `4977e22c...`, `src/types/core-types.ts` sha256 `897d51db...`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4...` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.

## 3. Build Law and Scope Audit

- **One clock:** `READY` playback ticks inside the existing driver `view()` through `onCombatTick(clock.now())`. The added lines contain no `setTimeout`, `setInterval` or second `requestAnimationFrame`. `||` pauses playback on the same clock: pausing mid-playback held the DASH step, and resuming finished it.
- **Play/Test-side only:** changes are limited to `tools/play-stage/` and `tests/`.
- **Static checks:** no added `shadowBlur`, `kind ===` or `readPixels`. `check:diff` reports 0 findings. `QUEUE_DEFAULTS` holds the named defaults, and the queue (`4`) and BFS visited count (`128`) are bounded.
- **`cancel_and_refund`:** `createQueuePlayback` re-checks the actor, target, skill and path before each step. An invalid step records `cancel_and_refund` and refunds that step's cost, which `READY` had reserved up front. This is unit-tested (refund `15`, aura `45` -> `60`).
- **`WIRE`:** stays a 1-tap demo beat (live: aura `60` -> `40`, no picker). No orientation chips or `SET WIRE` UI were added, so the directional layer stays in `H3b`.

## 4. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1576 pass, 0 fail`, `FLOOR 1576`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- Targeted tests (`h3-smart-target-queue`, `h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `35 pass, 0 fail`.
- `3× b2s` smokes, run one after another on ports `5501`, `5502`, `5503`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 5. Live Headless Chrome (touch on, unmodified trial builds)

- **Smart Target picker** (`360×800` DPR 3, `360×800` DPR 1, `390×844` DPR 3): tapping `IAIDO`, `DASH` or `ULT` opens the "SKILL > TARGET" tray with cards `A`/`B` (gold badge, name, HP bar, HP readout) and `< BACK` (`64×44`). The picker has `10` buttons, all `≥44×44`, with 0 overlap and 0 overflow. `< BACK` closes the tray. The stage shows cyan auto-walk path markers and cyan corner brackets on both foes.
- **Queue -> `READY`:** the ribbon reads `1: IAIDO [A] > 2: DASH [B]`. `CLEAR` is `56×44` and `READY` is `72×44` with a cyan glow. The cyan orb shows the projected `45` with a `-15` delta badge. Tapping a chip removes that step, and `CLEAR` empties the queue and restores `END` and aura `60`. Cost disabling works: with projected aura `10`, `DASH` and `WIRE` are disabled. **The chips themselves are `19` CSS px tall (see Must-fix).** Apart from the chips, `10` buttons are shown and all are `≥44×44`.
- **`READY` playback:** steps run one after another. `IAIDO` hits `A` (`-45`), then `DASH` hits `B` (`-45`, `BONUS!!`). Input is locked while playing (END, CLEAR and the 4 skills disabled). Aura ends at `45`.
- **Shake steadiness:** over 18 rAF frames straight after tapping `READY`, the HUD and every visible HUD element moved **`0.000 px`** at `360×800` DPR 3 and `390×844` DPR 3. The queued `ULT` case was also `0.000 px`.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on every captured shot (all 3 viewports, idle, picker, queued, after READY, readonly, roam, vertical).
- **`?readonly=1`** (all 3 viewports): `END` and the 4 skills are disabled and dimmed (opacity `0.45`). Tapping `IAIDO` does not open the picker. `1X` and `||` stay active, as in H2.
- **`?preset=roam-demo`:** `#combat-hud` is absent and `#roam-dpad` shows 4 buttons of `44×44`. An East tap moves Arbiter one tile east.
- **`?frame=vertical`:** the picker opens cleanly, and all buttons except the chips are `≥44×44`.
- **Default play-stage and Maker:** `#combat-hud` is absent.
- **Errors:** `0` console or page errors and `0` `readPixels` calls in every run.
- **Inline visual inspection:** idle, picker open, queued with READY and the -15 badge, playback frames (IAIDO hit, then DASH with afterimages), paused mid-playback, readonly, roam before and after East, vertical picker, DPR 1 queued, and `390×844` queued. The HUD is crisp and nothing is clipped. The chips are visibly thin strips inside the ribbon.

## 6. Non-blocking Notes

- `page.ts` sets `hazards` to an empty list, so the live demo never shows `!HAZ` or a hazard detour. The hazard logic is covered only by unit test 1. The guide calls `!HAZ` optional.
- While the picker is open, the stage preview path always goes to the first living foe, not to a chosen card.
- Both foe cards show the name "Ronin".

## 7. Sign-off

**`NOT OK`**: fix the queue chip hit area (must-fix 1) and return the kit for re-review. Everything else checked passes.
