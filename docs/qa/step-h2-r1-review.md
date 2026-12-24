# Step H2 r1 Branch Review — Triple-A Combat HUD v2 Shell

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/h2-r1-chatA`

## 1. Git State & Mergeability

- Tip `54fefe5b613eba78924e5e304a23343290851b9f`, tree `8b90ffd0cf75c1663fe4ee47a03762e8f98af9d4` (handback commit, parent = code head).
- Code head `8bace9e30675cdd52085b986fb05b5c56b2242ac`, tree `5b471c443b0d66c90b429c182823263cae9246c4` (parent = base).
- Base / merge-base `5a8d254a3e6a7dcede2d643346169ff95ffcd042` = current `origin/main` (docs-only H2 kit commit; `docs/maker/steps/step-h2.md` sha256 `365006d2fab2dbbc3034ec8c6f7019c26e22ce629bcebffa36c70ca974f42bb0`, matches the locked kit).
- `origin/gh-pages` `07eff41d73a2a161953abb200985a528392bbe6f` (untouched).
- Log since merge-base: exactly 2 commits (code, then handback).
- Dry-run merge onto `origin/main`: clean, 0 conflicts; merge tree `8b90ffd0cf75c1663fe4ee47a03762e8f98af9d4`.
- Code head vs base: exactly the 5 Files-table files. Tip vs code head: exactly the 3 handback files.

## 2. Blobs, Size, Pins, Scope

- 5/5 Files-table blobs match the locked H2 r1 kit review trial blobs byte-for-byte:
  - `tests/FLOOR`: `0a02468565f691ea43bb68d3f7f937bee635005a`
  - `tests/runtime/h2-combat-hud.test.ts`: `adcff27c455608ccdf75bcbb338af00d68753eb2`
  - `tools/play-stage/combat-hud-model.ts`: `f75b35371b30829ddb09ba081e3a6779ac5f8c03`
  - `tools/play-stage/combat-hud.ts`: `22430dd7246d3edd1eb4d13529016fed6d62353a`
  - `tools/play-stage/page.ts`: `21be84cd400758f41a6748c0b4bad6bb2305dfdc`
- `bash scripts/step-size.sh 5a8d254a`: `338 changed lines (+319 -19)` (under 350 target / 400 cap).
- Permanent pins 6/6 unchanged vs base: `tools/art-bake/body.ts` blob `4977e22c…`, `src/types/core-types.ts` sha256 `897d51db…`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4…` (4/4 OK), `.dependency-cruiser.cjs` blob `6fa4688e…`, `package.json` blob `6c78dd73…`, `scripts/check-law.sh` blob `31fad1cf…`.
- Untouched trees (`src/core`, `src/sim`, `src/rules`, `src/types`, `src/editor`, `tools/maker`, `tools/export`, `docs`): 0 diff lines.
- Law scan of new files and page diff: 0 hits for `setInterval`, `setTimeout`, extra `requestAnimationFrame`, `shadowBlur`, `kind ===`, `readPixels`. Speed/pause drive the existing clock.

## 3. Handback Audit (`handback/step-h2/r1/`)

- Exact 3-file set: `HANDBACK.md` (71 lines), `changed-files.txt` (5 lines), `stat.txt` (6 lines).
- `node tools/checks/box-paths.ts handback/step-h2/r1`: `box-paths PASS`; raw grep: 0 hits; `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-h2`: `handback paths: 0 hits`.
- CEO mentions: one, a statement of the publish rule (publish only after the CEO's typed OK); no false attribution.
- Claims checked against the branch: base/head/tree shas, 5 changed files, stat `5 files changed, 319 insertions(+), 19 deletions(-)`, step size 338 (+319 -19), green 1572/0 floor 1572, tools tsc 0, pins, shipped sha256 of the 3 new files (`12956fa0…`, `798a04d2…`, `00f2eeff…`), and helper line references all match. No factual drift.

## 4. Automated Gates & Smokes

- `npm ci` OK.
- `npm run green`: exit 0 — `1572 pass, 0 fail`, `check:floor OK (pass 1572, floor 1572)`, `depcruise` 0 violations (204 modules, 577 deps), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0 (base 5a8d254a)`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted tests (`h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `31 pass, 0 fail`.
- 3x b2s smoke on ports 5301, 5302, 5303: each exit 0, `37 ok`, 0 FAIL, `SMOKE PASS`.

## 5. Live Headless Chrome (unmodified builds from the branch tip, touch enabled)

- `?preset=combat-demo` at `360×800` DPR 3, `360×800` DPR 1, `390×844` DPR 3:
  - 7 buttons all `>= 44×44` CSS px and on-screen: speed/pause `44×44`, END `72×44`, 4 skill tiles `61×60` (360) / `69×60` (390); 0 pairwise button overlap, 0 plate overlap, 0 plate/deck-button overlap, 0 horizontal/vertical overflow.
  - Top-right `.ch-topr` strictly `["W1/2", "1X", "||"]` (`138×48`); speed `1X -> 2X -> 1X`, pause `|| -> ▶ -> ||` on tap.
  - `32×32` NN bust drawn at `64×64` CSS px (2x); default CTR `3/3` amber segments; companion badge present.
  - ULT crit-ko: max HUD rect delta `0.0 px` over 18 rAF frames on all 3 viewports (11 HUD elements), while the board changed on all 18 frames.
  - IAIDO tap shows `-45`; ULT shows `CRIT!` / `-148`; END keeps layout valid (0 issues).
  - PNG pixels: `leftGutterPx 0`, `rightGutterPx 0`, `bottomBgRows 0` on all 3 viewports.
  - 0 console/page errors, 0 `readPixels`, `#roam-dpad` absent in Combat.
- Variants at `360×800` DPR 3: `?ctr=1&companion=0` -> 1 CTR segment, companion omitted; `?ctr=2` -> 2 segments; `?frame=vertical` -> HUD + 4 sprites clean; all 0 issues, 0 gutters, 0 bottom void.
- `?preset=roam-demo`: `#combat-hud` omitted, `#roam-dpad` present with 4 buttons `44×44`, East tap changes the frame, 0 overflow, 0 `readPixels`. Note: `?preset=combat-demo&mode=roam` is not a Roam entry on base or branch (the page selects Roam only via `preset=roam-demo`), so it shows Combat; this is pre-existing, not an H2 change.
- Default play-stage: `#combat-hud` absent, 0 overflow, 0 `readPixels`, 0 errors.
- Maker Demo Test: Test opens the stage board, no Combat HUD, 0 errors, 0 `readPixels`; editor stays calm r62 with no Combat HUD. Maker Empty Test: stays in the maker with the "Place a unit on this stage to test it." notice, no Combat HUD, 0 errors.
- Inline visual inspection (8 screenshots: 360 DPR 3 idle, IAIDO, ULT crit, vertical, roam, ctr1/no-companion; 360 DPR 1 idle; 390 DPR 3 idle): crisp gold-chamfered triple-A HUD, legible labels, all 4 idle units and their HP bars visible and clear of HUD plates, no clipping, overlap or layout glitch.

## 6. Observation (non-blocking)

- The `readOnly` off-turn dim is implemented in the model and DOM shell (END and skill tiles disabled) and covered by the unit test, but `page.ts` never sets `readOnly`, so it cannot be reached from the live Combat Demo. The H2 done-means line lists it as an optional view-model flag, so this is not a blocker; a later HUD step can wire a live trigger if wanted.

## 7. Sign-Off

**`OK TO OPEN PR & MERGE`** for `54fefe5b613eba78924e5e304a23343290851b9f`.
