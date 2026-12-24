# Step H4a r1 Branch Review: Combat -> Free Roam "Afterglow", Free Roam D-pad + Tap-to-Move, and `||` Pause/Settings Sheet

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/h4a-r1-chatA`
- **Tip:** `c0c0ec6d4c2fd7caf47289c679bc83f33fa69a9a` (tree `cf158440fa6c7aca86c7a45cb52bb883fb2144af`)
- **Code head:** `a8b850d64f2a6043eedd1b91a05050ef37e29656` (tree `d9f1888d87b968c454cd5433d028c1cbbc51e1ee`)
- **Base:** `origin/main` `69edbbb25b7b57fed5609a9096ab373fd5aed2f0` (the H4a r1 kit commit; merge-base is the same commit; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- The branch holds two commits on the base: code head `a8b850d6` (parent `69edbbb2`) and handback tip `c0c0ec6d` (parent `a8b850d6`).
- `git merge-tree --write-tree origin/main HEAD` exits `0` with `0` conflicts. The merge tree is `cf158440fa6c7aca86c7a45cb52bb883fb2144af`, equal to the tip tree.
- **Files table, 7/7 blobs match the locked kit review byte-for-byte:**
  - `tests/FLOOR`: `5882485b11949f20cd1c239d14ef72512657eeb6`
  - `tests/runtime/h4a-roam-pause.test.ts`: `b53e24544a9fbbbd796dd5d75050fb98acf7e1c0`
  - `tools/play-stage/combat-demo.ts`: `ef1480ffc60465ca475be2140572a08bfe33276e`
  - `tools/play-stage/combat-hud.ts`: `51cea9a354fdbb5da99aad929155ef74c73e8524`
  - `tools/play-stage/page.ts`: `d2466ac820a9371634eb312f3320f98d85822de5`
  - `tools/play-stage/roam-afterglow.ts`: `e30e6df1769ae935b13f188876719fa845674f3d`
  - `tools/play-stage/roam-ui.ts`: `f96c1828aef090d6bf9c0b861600c0cb44588247`
- The code head changes exactly these 7 files against the base (`7 files changed, 304 insertions(+), 16 deletions(-)`). The tip adds only the 3 handback files under `handback/step-h4a/r1/`.
- The guide `docs/maker/steps/step-h4a.md` on `origin/main` is sha256 `23ff1fa0264563f4c18f15feeea742111722fdf8863639a460767c7fe96d821b`, `538` lines.
- **Step size:** `step-size: 320 changed lines (+304 -16) against 69edbbb2`, within the `350` target and the `400` cap.
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22c...`, `src/types/core-types.ts` sha256 `897d51db...`, b2s `SHA256SUMS` sha256 `cb9e37b4...` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`. `package-lock.json` unchanged.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`, `docs/`.
- **Build law:** the added lines contain no `setTimeout`, `setInterval`, `requestAnimationFrame`, `shadowBlur`, `kind ===` or `readPixels`. The `AREA CLEAR` beat and the Free Roam glide use `clock.now()` in the driver's `view()`, so there is still one clock. No H4b leakage (passage, `Interactable`, Loot Crate, `INTERACT` pad).
- The locked kit review `step-h4a-r1-kit-review.md` is untouched: mode `444`, sha256 `f24b54ace932c4eb61f85909845b8ab396d560d4db8b1635c99dd7668a8c0a92`.

## 2. Handback Audit (`handback/step-h4a/r1/`)

- The set is exactly `HANDBACK.md`, `changed-files.txt`, `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-h4a/r1`: `box-paths PASS`. Raw grep: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-h4a`: `handback paths: 0 hits`.
- **Claims checked against the branch, all correct:**
  - Base `69edbbb2` (parent `f90b08bc`), code head `a8b850d6`, code tree `d9f1888d`, branch `step/h4a-r1-chatA`.
  - The explanation that the code tree differs from the EA trial tree `5bc78668` because the branch was cut from the kit commit, which adds the kit docs. The 7 blobs match the trial blobs.
  - Guide sha `23ff1fa0...`, `538` lines.
  - Shipped test sha256 `7910a19670e6ac3c5a7b78bee22b2bc73b6e2b45673cdc89bb8aa7aa7e855a8f`, blob `b53e2454`, `4` tests, FLOOR `1581` to `1585`.
  - `changed-files.txt` equals `git diff --name-status` and `stat.txt` equals `git diff --stat` from the base to the code head.
  - Step size `320 (+304 -16)`; green `1585/0`, `FLOOR 1585`; tools tsc `0`; depcruise `204` modules, `577` deps; pins; gh-pages `07eff41d`.
  - Code line refs: `advancePhase` `roam-afterglow.ts:9`, `roamHudView` `:14`, `roamStep` `:18`, `requestStageFullscreen` `:48`, `createRoamUi` `roam-ui.ts:7`, `onPause` `page.ts:284`, `END` wave guard `page.ts:340`, `clock.now()` `page.ts:229`, phase tick `page.ts:351`, roam `clientToStageTile` `page.ts:431`, roam-demo branch `page.ts:236`, `saveStage` `tools/maker/home.ts:301`, `patchStage` `:94`, Play label `tools/maker/chrome.ts:44`. All point at the named code.
  - Law 12: the added `??` right-hand sides are named defaults or a local.
- False CEO attributions: `0`. The only CEO mention says publishing needs the CEO's typed OK, which is the standing rule.

## 3. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`, first run: exit `1`, `1584 pass, 1 fail`. The failure was `tests/tools/autosave-links.test.ts` "step 8 link rebuild with the party carry and the autosave write fits the step 7 budget": median `4.48 ms` against the `4 ms` limit. That file is unchanged by this step, and the box load average was about `2`.
- `npm run green`, second and third runs: exit `0`, `1585 pass, 0 fail`, `FLOOR 1585`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`. The same budget test measured medians of `1.00 ms` and `0.91 ms`. `autosave-links.test.ts` alone passed `5/5` further runs (medians about `0.85`-`0.97 ms`). The first failure is treated as a load-related timing flake, not a product regression.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- Targeted tests (`h4a-roam-pause`, `h3b-wire-tile-layer`, `h3-smart-target-queue`, `h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `44 pass, 0 fail`.
- `3× b2s` smokes, run one after another on free ports `5991`, `5992`, `5993`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 4. Live Headless Chrome (touch on, unmodified play-stage build of tip `c0c0ec6d`)

### 4.1 Combat -> `AREA CLEAR` -> Free Roam (real taps)

Same on `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3:

1. Combat idle: `W1/2 | 1X | ||`, D-pad hidden, `7` visible buttons, min `44×44`.
2. Wave 1 cleared over two turns of `IAIDO [A]`, `IAIDO [B]`, `DASH [A]`, `DASH [B]` played with `READY`; `END` starts `W2/2`.
3. Wave 2 cleared the same way. `AREA CLEAR` appears about `1.34 s` after the last `READY` tap and stays for `829 ms` (DPR 3), `825 ms` (DPR 1) and `821 ms` (`390`), then Free Roam starts.
4. Free Roam: `ROAM | ||` top-right (`2X` hidden), portrait with `HP` (ruby) + `ULT` bars and no `CTR` pips, deck, `END` and orbs hidden, 4-arm D-pad with arms `46×46`. Visible buttons: `||` plus 4 arms, min `44`, `0` overlap, `0` overflow.

### 4.2 Free Roam movement (unit tiles read from screenshots)

- Start: Arbiter `(4,2)`, Kestrel `(2,4)`. D-pad `N` -> `(4,1)`, `E` -> `(5,1)`, `S` -> `(5,2)`, `W` -> `(4,2)`, on all 3 viewports.
- Repeated `W` stops at column `0`; repeated `N` stops at row `1` (seen on the screenshots).
- Tap-to-move: tapping `(5,4)` shows the cyan step path and tile reticle and glides Arbiter to `(5,4)`; from there, tapping `(6,2)` glides Arbiter to `(6,2)`.
- Tapping the Kestrel tile `(2,4)`, Arbiter's own tile, or row `0` does nothing.
- `||` in Free Roam opens the sheet and hides the HUD and D-pad; `RESUME` restores both.

### 4.3 `||` Pause/Settings sheet (all 3 viewports)

- In Combat, `||` opens `PAUSED` and hides the HUD. The canvas animates while running (`9`-`11` of `11` frames differ) and is frozen while paused (`0/29` frames differ; identical bursts `700 ms` apart). It animates again after closing.
- Sheet: `ENTER FULLSCREEN`, `AUTO-FULLSCREEN ON FIRST TAP: OFF/ON`, `QTE Choice Bar — Coming in Q4`, `RESUME`. The 3 buttons are `272.0×48.0`, `0` overlap, `0` overflow.
- `ENTER FULLSCREEN` enters fullscreen and the label becomes `EXIT FULLSCREEN`; the Auto-Fullscreen toggle switches to `ON`.
- `Escape`, `RESUME` and a backdrop tap each close the sheet and resume.
- Fullscreen fallback, on all 3 viewports: with `fullscreenEnabled` forced `false`, with `requestFullscreen` rejecting, with the API missing, and with it throwing, the sheet shows `Fullscreen unavailable in this browser`, with `0` console/page errors and `0` unhandled rejections. The auto-fullscreen stage tap shows the same status. Native fullscreen works with no status.
- `?frame=vertical`: the sheet opens and `Escape` closes it; buttons `272×48`.

### 4.4 H3 / H3b regressions (all 3 viewports and `?frame=vertical`)

- `IAIDO`, target `A`, then `WIRE`: the layer opens above `1: IAIDO [A]` with the gold anchor on `(2,3)`, Aura `40`, `-20`; `15` buttons, min `44`.
- `SET WIRE > QUEUE`: `1: IAIDO [A] > 2: WIRE [TILE]`, Aura `40`, `-20`; `10` buttons; ribbon `344/344` (`374/374` on `390`).
- `READY`: both steps execute, the tripwire is planted, Aura ends at `40`. HUD delta over 18 rAF frames: `0.000 px`.
- Direct tile tap `(4,2)` queues `1: MOVE [4,2]`, and `READY` plays it.

### 4.5 Other modes, pixels, errors

- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`); a tile tap queues nothing; `||` opens the sheet and `RESUME` closes it; `0` errors.
- **`?preset=roam-demo`:** no combat HUD or Pause sheet; H1 D-pad 4 buttons `44×44`; `E` moves Arbiter from `(1,3)` to `(2,3)`.
- **Default play-stage and Maker:** no combat HUD, D-pad or Pause sheet; `0` errors.
- **Buttons:** every visible button in every checked state is at least `44.0×44.0`, with `0` overlap and `0` overflow.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `103` captured combat-demo and roam-demo shots.
- **Errors:** `0` console or page errors, `0` unhandled rejections, `0` `readPixels` calls in every run.
- **Inline visual inspection:** Combat idle, `AREA CLEAR`, Free Roam HUD and D-pad, D-pad `N` and north edge, tap-to-move path and reticle, Pause sheet in Combat and Free Roam, fullscreen fallback status, `WIRE` layer, after `READY`, readonly, roam-demo, vertical Pause sheet, on the 3 viewports. All render cleanly and unclipped.

## 5. Non-blocking Notes

- The first `npm run green` hit a load-related timing flake in an unchanged step 8 budget test (see section 3). Two reruns passed.
- The handback reports the `AREA CLEAR` beat as about `760 ms` from a `40 ms` poll started after the killing tap. The measured banner time on the one clock is about `820`-`830 ms`, consistent with `800 ms`.
- On `360` wide, the Auto-Fullscreen label wraps onto two lines inside its `48 px` button.
- Both foe cards show the name "Ronin" (carried from H3).

## 6. Sign-off

**`OK TO OPEN PR & MERGE`** for tip `c0c0ec6d4c2fd7caf47289c679bc83f33fa69a9a`. The merge needs the CEO's typed `OK to merge c0c0ec6d`.
