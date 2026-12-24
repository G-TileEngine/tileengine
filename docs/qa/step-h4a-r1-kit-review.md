# Step H4a r1 Kit Review: Combat -> Free Roam "Afterglow", Free Roam D-pad + Tap-to-Move, and `||` Pause/Settings Sheet

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/h4a-r1-chatA`
- **Base:** `origin/main` `f90b08bc67205e4fdc4e6a9a8e1049fbae9e646f` (`FLOOR 1581`; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `step-h4a.md: OK`, `paste-chatA.txt: OK`.
- `step-h4a.md`: `538` lines, sha256 `23ff1fa0264563f4c18f15feeea742111722fdf8863639a460767c7fe96d821b`. The top-level copy is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `e23e00aef7e4b2e03c24b2b308f972147637e99a7e1ebcbdac517ebeac49aa53`.
- `SHA256SUMS`: `2` lines, sha256 `e9ea018e0060730583867d45b635826f48f28e6dfc04ecfa272b351e5354c099`.
- The paste names branch `step/h4a-r1-chatA`, base `f90b08bc...` (`FLOOR 1581`), guide `538` lines with sha `23ff1fa0...`, the same 7 files as the Files table, the 3-file handback set under `handback/step-h4a/r1/`, and the `1585` / `FLOOR 1585` gates. No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the kit directory and the top-level copy gives `box-paths PASS`. A raw grep finds only the standard builder `TMPDIR` line (guide L61, paste L10).
- CEO attributions: the guide and paste contain no mention of the CEO, so no design detail is attributed to the CEO.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`461` lines) passes `git apply --check` and applies cleanly on `f90b08bc`.
- **Trial tree:** `5bc786689d113872a164983b135b49b515299787` (exact match).
- **Step size:** `step-size: 320 changed lines (+304 -16)`, within the `350` target and the `400` cap.
- **Files table, 7/7 blobs match (full trial blobs, for the branch review to compare):**
  - `tests/FLOOR`: base `6ad20cc`, trial `5882485b11949f20cd1c239d14ef72512657eeb6`
  - `tests/runtime/h4a-roam-pause.test.ts`: new, trial `b53e24544a9fbbbd796dd5d75050fb98acf7e1c0`
  - `tools/play-stage/combat-demo.ts`: base `c52864e`, trial `ef1480ffc60465ca475be2140572a08bfe33276e`
  - `tools/play-stage/combat-hud.ts`: base `0ca7876`, trial `51cea9a354fdbb5da99aad929155ef74c73e8524`
  - `tools/play-stage/page.ts`: base `10ecdcc`, trial `d2466ac820a9371634eb312f3320f98d85822de5`
  - `tools/play-stage/roam-afterglow.ts`: new, trial `e30e6df1769ae935b13f188876719fa845674f3d`
  - `tools/play-stage/roam-ui.ts`: new, trial `f96c1828aef090d6bf9c0b861600c0cb44588247`
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22c...`, `src/types/core-types.ts` sha256 `897d51db...`, b2s `SHA256SUMS` sha256 `cb9e37b4...` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`. `package-lock.json` unchanged.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.
- **Build law:** the added lines contain no `setTimeout`, `setInterval`, `requestAnimationFrame`, `shadowBlur`, `kind ===` or `readPixels`. The `AREA CLEAR` beat is timed by `advancePhase` against `clock.now()` inside the driver's `view()`, and the Free Roam glide uses the same clock. There is still one clock. Play/Test-side only, no copied chess trees, `check:diff findings: 0`.
- **No H4b leakage:** no passage (`>>`/`<<`), `Interactable`, Loot Crate or `INTERACT` pad in the added lines.

## 3. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1585 pass, 0 fail`, `FLOOR 1585`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- Targeted tests (`h4a-roam-pause`, `h3b-wire-tile-layer`, `h3-smart-target-queue`, `h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `44 pass, 0 fail`.
- `3× b2s` smokes, run one after another on free ports `5981`, `5982`, `5983`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 4. Live Headless Chrome (touch on, unmodified build of the trial tree)

### 4.1 Combat -> `AREA CLEAR` -> Free Roam (real taps, no mocking)

Same on `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3:

1. Combat idle: `W1/2 | 1X | ||`, D-pad hidden, `7` visible buttons, min `44×44`.
2. Wave 1: two turns of `IAIDO [A]`, `IAIDO [B]`, `DASH [A]`, `DASH [B]` queued and played with `READY`. After turn 2 both foes are down, and `END` starts `W2/2`.
3. Wave 2: the same two turns. After the second `READY`, `AREA CLEAR` appears about `1.34 s` after the tap (once playback ends) and stays for `825 ms` (DPR 3), `812 ms` (DPR 1) and `827 ms` (`390`), then Free Roam starts.
4. Free Roam: top-right `ROAM | ||` (`2X` hidden, `||` `44×44`), top-left plate with portrait and `HP` (ruby) + `ULT` bars and no `CTR` pips or companion badge, deck, `END`/`READY` and orbs gone (opacity `0`, slid down, `pointer-events: none`), bottom-left 4-arm D-pad `#roam-dpad.h4a` with each arm `46×46`.
5. With `prefers-reduced-motion`, `AREA CLEAR` still shows (`808 ms`), the D-pad slide-in animation is `none`, and the transition reaches Free Roam.

### 4.2 Free Roam movement

Unit tiles were read from the rendered screenshots (Arbiter and Kestrel located by sprite colour, camera inferred from Kestrel at `(2,4)`).

- Start: Arbiter `(4,2)`, Kestrel `(2,4)`.
- D-pad `N`: `(4,1)`. `E`: `(5,1)`. `S`: `(5,2)`. `W`: `(4,2)`. All 4 directions move one tile, on all 3 viewports.
- West edge: repeated `W` stops at column `0`. North edge: repeated `N` stops at row `1`.
- Three `E` taps in a row during a glide move only one tile (new movement is ignored while gliding).
- Tap-to-move: from the west edge, tapping `(5,4)` shows the cyan step path and tile reticle and glides Arbiter to `(5,4)`. From `(5,4)`, tapping `(6,2)` glides Arbiter to `(6,2)`.
- Blocked taps do nothing: the Kestrel tile `(2,4)`, Arbiter's own tile, and row `0`.
- Pause during a glide: `||` tapped about `60 ms` into a `N` glide opens the sheet, and the canvas stays frozen (`0/23` frames differ over about `2 s`). `Escape` resumes, and the glide finishes at `(4,1)`.

### 4.3 `||` Pause/Settings sheet (Combat and Free Roam, all 3 viewports)

- In Combat, `||` opens the sheet (`PAUSED`) and hides `#combat-hud`. The canvas animates while running (`9`-`11` of `11` frames differ) and is fully frozen while paused (`0/29` frames differ, identical bursts `700 ms` apart). After closing, it animates again.
- Sheet contents: `ENTER FULLSCREEN`, `AUTO-FULLSCREEN ON FIRST TAP: OFF/ON`, the non-interactive slot `QTE Choice Bar — Coming in Q4`, `RESUME`. The 3 buttons are `272.0×48.0` each, `0` overlap, `0` overflow.
- `ENTER FULLSCREEN` enters fullscreen and the label becomes `EXIT FULLSCREEN`. The Auto-Fullscreen toggle switches to `ON`, and the next stage tap uses it once.
- `Escape`, `RESUME` and a tap on the dim backdrop each close the sheet and resume.
- In Free Roam, `||` opens the same sheet and hides the HUD and the D-pad. `RESUME` restores both.
- `?frame=vertical`: the sheet opens and `Escape` closes it, buttons `272×48`.
- **Fullscreen fallback:** with `fullscreenEnabled` forced to `false`, with `requestFullscreen` rejecting, with the API missing, and with `requestFullscreen` throwing, the sheet shows the calm inline status `Fullscreen unavailable in this browser`, stays usable, and logs `0` console/page errors and `0` unhandled rejections. The auto-fullscreen stage tap shows the same status.
- `||` during the `AREA CLEAR` beat opens the sheet. The beat holds while paused (`AREA CLEAR` still on and not yet in roam after `2.0 s`), and `RESUME` finishes the beat into Free Roam. This matches the one-clock timing.

### 4.4 H3 / H3b regressions (all 3 viewports)

- `IAIDO`, target `A`: `1: IAIDO [A]`. `WIRE` opens above the ribbon with the gold anchor on `(2,3)`, Aura `40`, `-20`. `15` visible buttons, min `44`.
- `SET WIRE > QUEUE`: `1: IAIDO [A] > 2: WIRE [TILE]`, Aura stays `40` with `-20`. `10` buttons, min `44`, ribbon not scrolling (`344/344`, `374/374` on `390`).
- `READY`: both steps execute, the tripwire is planted, Aura ends at `40`. Over the 18 rAF frames of playback, every HUD element present kept its place within `0.000 px`. The element list changes only because `READY`/`CLEAR` and the ribbon return to `END`.
- Direct tile tap `(4,2)` from idle queues `1: MOVE [4,2]` at `0` Aura, and `READY` plays it.

### 4.5 Buttons, other modes, pixels, errors

| State | Visible buttons | Min button | Overlap | Overflow |
|---|---|---|---|---|
| Combat idle | 7 | `44.0×44.0` | 0 | 0 |
| `WIRE` open above `1: IAIDO [A]` | 15 | `44.0×44.0` | 0 | 0 |
| `1: IAIDO [A] > 2: WIRE [TILE]` | 10 | `44.0×44.0` | 0 | 0 |
| Pause sheet in Combat | 3 | `48.0` | 0 | 0 |
| Free Roam | 5 (`||` + 4 arms) | `44.0×44.0` (arms `46×46`) | 0 | 0 |
| Pause sheet in Free Roam | 3 | `48.0` | 0 | 0 |
| `?readonly=1` Combat | 7 | `44.0×44.0` | 0 | 0 |
| `?preset=roam-demo` | 4 | `44.0×44.0` | 0 | 0 |

- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`). A tile tap queues nothing. `||` still opens the Pause sheet (a view setting), and `RESUME` closes it, with `0` errors.
- **`?preset=roam-demo`:** `#combat-hud` and the Pause sheet are absent. The H1 `#roam-dpad` keeps its `44×44` arms, and `E` moves Arbiter from `(1,3)` to `(2,3)`.
- **Default play-stage and Maker:** `#combat-hud`, `#roam-dpad` and the Pause sheet are absent.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `152` captured shots.
- **Errors:** `0` console or page errors, `0` unhandled rejections and `0` `readPixels` calls in every run.
- **Inline visual inspection:** Combat idle, `AREA CLEAR` beat, Free Roam HUD with D-pad, D-pad steps, tap-to-move path and reticle, Pause sheet in Combat and Free Roam, fullscreen on, fullscreen fallback status, `AREA CLEAR` while paused, reduced motion, readonly, roam-demo, vertical. All render cleanly and unclipped.

## 5. Non-blocking Notes

- On `360` wide, the Auto-Fullscreen label wraps onto two lines inside its `48 px` button. It stays legible and inside the button.
- The Combat deck and `END` stay in the DOM in Free Roam, hidden by opacity and moved below the viewport. They are not visible, not tappable and not reachable as visible controls.
- Both foe cards show the name "Ronin" (carried from H3).

## 6. Sign-off

**`OK TO SEND`**: every check passes. Engine Architect may hand the push list and verbatim `ChatA` paste to Chief Of Staff.
