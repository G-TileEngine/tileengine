# Step H2 r1 Post-Merge Check — Triple-A Combat HUD v2 Shell (PR #203)

**Verdict: `PASS`**

- **Checked:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)

## 1. Git & Diff Integrity

- `origin/main` HEAD `f246b2613833090be8e127bd74944af70ac0c848` ("Merge PR #203: Step H2 r1: Triple-A Combat HUD v2 shell").
- Parents: `5a8d254a3e6a7dcede2d643346169ff95ffcd042` + `54fefe5b613eba78924e5e304a23343290851b9f` (exactly 2).
- Tree `8b90ffd0cf75c1663fe4ee47a03762e8f98af9d4`.
- `git diff 54fefe5b..f246b261`: 0 lines (merged tree is the reviewed branch tip tree).
- `origin/step/h2-r1-chatA` still `54fefe5b613eba78924e5e304a23343290851b9f`.
- `origin/gh-pages` `07eff41d73a2a161953abb200985a528392bbe6f` (untouched).
- Base `5a8d254a` to merge: exactly the 5 Files-table files + the 3 handback files.
- 5/5 Files-table blobs:
  - `tests/FLOOR`: `0a02468565f691ea43bb68d3f7f937bee635005a`
  - `tests/runtime/h2-combat-hud.test.ts`: `adcff27c455608ccdf75bcbb338af00d68753eb2`
  - `tools/play-stage/combat-hud-model.ts`: `f75b35371b30829ddb09ba081e3a6779ac5f8c03`
  - `tools/play-stage/combat-hud.ts`: `22430dd7246d3edd1eb4d13529016fed6d62353a`
  - `tools/play-stage/page.ts`: `21be84cd400758f41a6748c0b4bad6bb2305dfdc`
- 3/3 handback files: `HANDBACK.md` `1a37313e…`, `changed-files.txt` `f8ca189c…`, `stat.txt` `a539be7a…`; `box-paths PASS`, raw grep 0 hits, `handback paths: 0 hits`.
- Step size vs `5a8d254a`: `338 changed lines (+319 -19)`.
- Permanent pins 6/6 unchanged vs base (`body.ts` blob `4977e22c…`, `core-types.ts` sha256 `897d51db…`, b2s `SHA256SUMS` sha256 `cb9e37b4…` with 4/4 OK, `.dependency-cruiser.cjs` `6fa4688e…`, `package.json` `6c78dd73…`, `check-law.sh` `31fad1cf…`).
- Untouched trees (`src/core`, `src/sim`, `src/rules`, `src/types`, `src/editor`, `tools/maker`, `tools/export`, `docs`): 0 diff lines.

## 2. Automated Gates & Smokes

- `npm ci` OK.
- `npm run green`: exit 0 — `1572 pass, 0 fail`, `check:floor OK (pass 1572, floor 1572)`, `depcruise` 0 violations (204 modules, 577 deps), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted tests (`h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `31 pass, 0 fail`.
- b2s smokes, first run on ports 5401, 5402, 5403 in parallel:
  - 5401: crashed in check 16 (`afterBack`) with `page.evaluate: TypeError: Failed to execute 'getComputedStyle' on 'Window': parameter 1 is not of type 'Element'` after 33 ok, 0 FAIL.
  - 5402: exit 0, `37 ok`, `SMOKE PASS`.
  - 5403: `FAIL 11 a zoom walk reallocates nothing @360 … 2D canvas resizes 4`, then `SMOKE FAIL`.
- Rerun one at a time on ports 5411, 5412, 5413: each exit 0, `37 ok`, 0 FAIL, `SMOKE PASS` (3/3).
- Reading: both first-run failures are in maker Test / GL zoom-walk checks of the pinned b2s smoke, which does not open `preset=combat-demo`. H2 changes only `tools/play-stage/` combat HUD files, tests and FLOOR, so they look like load-dependent flakes from running three smokes at once plus the Chrome QA run. The clean sequential rerun supports that. Worth watching if it recurs.

## 3. Live Headless Chrome on Merged `origin/main` (unmodified builds, touch enabled)

- `?preset=combat-demo` at `360×800` DPR 3 and `390×844` DPR 3:
  - 7 buttons all `>= 44×44` CSS px: speed/pause `44×44`, END `72×44`, skill tiles `61×60` (360) / `69×60` (390); 0 overlap, 0 plate overlap, 0 overflow, 0 issues.
  - Top-right `["W1/2", "1X", "||"]`; speed tap `1X -> 2X`, pause tap `|| -> ▶`.
  - `32×32` bust at `64×64` CSS px; CTR `3/3`.
  - ULT crit-ko: max HUD rect delta `0.0 px` over 18 rAF frames (11 HUD elements), board changed on 18/18 frames.
  - PNG pixels: `leftGutterPx 0`, `rightGutterPx 0`, `bottomBgRows 0`.
  - 0 console/page errors, 0 `readPixels`.
- `?preset=roam-demo` at `360×800` DPR 3: `#combat-hud` omitted, `#roam-dpad` 4 buttons `44×44`, East tap changes the frame, 0 overflow, 0 `readPixels`, 0 errors.
- Maker at `360×800` DPR 3: Demo Test opens the stage board, no Combat HUD, 0 errors, 0 `readPixels`; Empty Test stays in the maker with "Place a unit on this stage to test it."; editor has no Combat HUD.
- Inline visual inspection (5 screenshots: 360 DPR 3 idle, 360 DPR 3 after ULT, 390 DPR 3 idle, roam, Maker Demo Test): crisp triple-A HUD, all 4 idle units and HP bars visible and clear of HUD plates, no clipping or overlap; Maker Test shows its normal game HUD with no Combat HUD.

## 4. Carried Observation (non-blocking)

- As noted in the branch review, the `readOnly` off-turn dim is implemented and unit-tested but not triggered by `page.ts` in the live Combat Demo.

## 5. Sign-Off

**`PASS`** — merged `origin/main` `f246b261` matches the reviewed branch tip. gh-pages publish still waits for the CEO's typed OK.
