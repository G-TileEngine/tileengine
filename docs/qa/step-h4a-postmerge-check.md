# Step H4a r1 Post-Merge Check (PR #206)

**Verdict: `PASS`**

- **Checked:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge commit on `origin/main`:** `716600f90894b4be1daa6f51c17055396f9eddec` (Merge PR #206: Step H4a r1)
- **Parents:** `69edbbb25b7b57fed5609a9096ab373fd5aed2f0` + `c0c0ec6d4c2fd7caf47289c679bc83f33fa69a9a`
- **Tree:** `cf158440fa6c7aca86c7a45cb52bb883fb2144af` (matches the reviewed branch tip tree)

## 1. Git State

- `origin/main` HEAD is `716600f9...`, with the two parents above and tree `cf158440...`.
- `git diff c0c0ec6d... 716600f9...` is empty (`0` lines).
- `origin/gh-pages` is still `07eff41d73a2a161953abb200985a528392bbe6f` (untouched).
- Merge vs `69edbbb2`: the 7 Files-table paths plus the 3 handback files, and nothing else.
- **Files table, 7/7 blobs match the locked H4a r1 kit review:**
  - `tests/FLOOR`: `5882485b11949f20cd1c239d14ef72512657eeb6`
  - `tests/runtime/h4a-roam-pause.test.ts`: `b53e24544a9fbbbd796dd5d75050fb98acf7e1c0`
  - `tools/play-stage/combat-demo.ts`: `ef1480ffc60465ca475be2140572a08bfe33276e`
  - `tools/play-stage/combat-hud.ts`: `51cea9a354fdbb5da99aad929155ef74c73e8524`
  - `tools/play-stage/page.ts`: `d2466ac820a9371634eb312f3320f98d85822de5`
  - `tools/play-stage/roam-afterglow.ts`: `e30e6df1769ae935b13f188876719fa845674f3d`
  - `tools/play-stage/roam-ui.ts`: `f96c1828aef090d6bf9c0b861600c0cb44588247`
- **Step size:** code head `a8b850d6` vs `69edbbb2` is `7 files changed, 304 insertions(+), 16 deletions(-)`, so `step-size: 320 changed lines (+304 -16)`.
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22c...`, `src/types/core-types.ts` sha256 `897d51db...`, b2s `SHA256SUMS` sha256 `cb9e37b4...` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`. `package-lock.json` unchanged (`85b42f99...`).
- **Untouched trees, 0 diff vs `69edbbb2`:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.
- **Handback:** `handback/step-h4a/r1/` has exactly `HANDBACK.md`, `changed-files.txt`, `stat.txt`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, raw grep `0` hits, `handback-paths.py` gives `handback paths: 0 hits`.
- **Locked QA docs untouched, mode `444`:** `step-h4a-r1-kit-review.md` sha256 `f24b54ace932c4eb61f85909845b8ab396d560d4db8b1635c99dd7668a8c0a92`, `step-h4a-r1-review.md` sha256 `e3dede4cce917d4c2e4f1dd83761c44369f54d38851e09c6a147d08c9dacffbf`.

## 2. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1585 pass, 0 fail`, `FLOOR 1585`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`. The step 8 link-rebuild budget measured median `0.85 ms`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- `3× b2s` smokes, run one after another on ports `6001`, `6002`, `6003`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 3. Live Headless Chrome on Merged `main` `716600f9` (touch on, unmodified play-stage build)

Same results on `360×800` DPR 3 and `390×844` DPR 3.

- **Combat -> `AREA CLEAR` -> Free Roam (real taps):**
  1. Combat idle: `W1/2 | 1X | ||`, D-pad hidden, `7` visible buttons, min `44×44`.
  2. Wave 1 cleared over two turns; `END` starts `W2/2`. Wave 2 cleared the same way.
  3. `AREA CLEAR` appears about `1.33 s` after the last `READY` and stays `827 ms` on `360` and `828 ms` on `390`, then Free Roam starts.
  4. Free Roam HUD text `HP ULT ROAM ||`: portrait with `HP` (ruby) + `ULT` bars, no `CTR` pips, combat deck and `END` hidden, 4-arm D-pad with arms `46×46`. Visible buttons: `||` plus 4 arms, min `44`, `0` overlap, `0` overflow.
- **Free Roam movement** (unit tiles read from screenshots):
  - Start: Arbiter `(4,2)`, Kestrel `(2,4)`.
  - D-pad `N` -> `(4,1)`, `E` -> `(5,1)`, `S` -> `(5,2)`, `W` -> `(4,2)`. On `360`, the row-1 sprite sits high under the HUD and the colour reader misses it; the `N` step and the north edge were confirmed by eye on the screenshots, and the camera shift matches.
  - Repeated `W` stops at column `0`; repeated `N` stops at row `1`.
  - Tap-to-move: tapping `(5,4)` glides Arbiter to `(5,4)`; from there, tapping `(6,2)` glides Arbiter to `(6,2)`.
  - Tapping the Kestrel tile `(2,4)`, Arbiter's own tile, or row `0` does nothing.
- **`||` Pause/Settings sheet:**
  - In Combat, `||` opens `PAUSED` and hides the HUD. The canvas animates while running (`9/11` frames differ) and is frozen while paused (`0/29` frames differ; identical bursts `700 ms` apart). It animates again after closing.
  - In Free Roam, `||` opens the same sheet and hides the HUD and D-pad; `RESUME` restores both.
  - Sheet: `ENTER FULLSCREEN`, `AUTO-FULLSCREEN ON FIRST TAP: OFF/ON`, `QTE Choice Bar — Coming in Q4`, `RESUME`. The 3 buttons are `272×48`, `0` overlap, `0` overflow.
  - `ENTER FULLSCREEN` enters fullscreen and the label becomes `EXIT FULLSCREEN`; the Auto-Fullscreen toggle switches to `ON`.
  - `Escape` and `RESUME` each close the sheet and resume.
  - Fullscreen fallback: with `fullscreenEnabled` forced `false`, with `requestFullscreen` rejecting, and with the API missing, the sheet shows `Fullscreen unavailable in this browser`, with `0` console/page errors and `0` unhandled rejections. The auto-fullscreen stage tap shows the same status.
- **H3 / H3b regressions:**
  - `IAIDO`, target `A`, then `WIRE`: the layer opens above `1: IAIDO [A]` with the gold anchor on `(2,3)`, Aura `40`, `-20`; `15` buttons, min `44`.
  - `SET WIRE > QUEUE`: `1: IAIDO [A] > 2: WIRE [TILE]`, Aura `40`, `-20`; `10` buttons.
  - `READY`: both steps execute, the tripwire is planted, Aura ends at `40`. HUD delta over 18 rAF frames: `0.000 px` (`52` elements).
  - Direct tile tap `(4,2)` queues `1: MOVE [4,2]`, and `READY` plays it.
- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`); a tile tap queues nothing; `||` opens the sheet and `RESUME` closes it.
- **`?preset=roam-demo`:** no combat HUD or Pause sheet; H1 D-pad 4 buttons `44×44`; `E` moves Arbiter one tile east.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `56` captured shots.
- **Errors:** `0` console or page errors, `0` unhandled rejections, `0` `readPixels` calls in every run.
- **Inline visual inspection:** `AREA CLEAR`, Free Roam HUD and D-pad, D-pad `N`, north and west edges, tap-to-move, Pause sheet in Combat and Free Roam, fullscreen fallback status, `WIRE` layer with the gold anchor on `(2,3)`, after `READY`, readonly, and roam-demo, on both viewports. All render cleanly and unclipped.

## 4. Non-blocking Notes

- On `360` wide, the Auto-Fullscreen label wraps onto two lines inside its `48 px` button (already noted in the branch review).
- Both foe cards show the name "Ronin" (carried from H3).

## 5. Result

**`PASS`**: merged `main` `716600f9` is identical to the reviewed tip `c0c0ec6d`, and all post-merge checks pass.
