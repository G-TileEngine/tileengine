# Step M1-1l r1 — Independent QA Kit Review

**Verdict:** `OK TO SEND`
**Date:** 2026-12-22 (UTC)
**Scope:** Maker top-row collapse, side-rail & Map Overview cleanup, spriteless unit token styling, and blank-project `staleRev` + `sess.ask` false-success fix.

## 1. Kit Integrity & Doc Audit

- **Permissions:** kit directory `755`, all 3 files `444`.
- **Line counts & SHA-256 (verified via `sha256sum -c SHA256SUMS` — OK):**
  - `step-m1-1l.md`: 775 lines, `9ef0e853a6bd9e40a57b639424c5a39e18800bee1a6b533bba9379b62e694e9e`
  - `paste-chatA.txt`: 10 lines, `eaa12bb2b5fac03f80e4bd1728867b3f8cfb5c14856e29344119430b4650d7c9`
  - `SHA256SUMS`: 2 lines, `e726ea923c407e59863cfcbf08b75097b0f0162855490f5708620bec3ab423ca`
- **Box-paths audit:** `node tools/checks/box-paths.ts` reported `box-paths PASS`; raw pattern scan confirmed 0 box-path leaks (only repo file paths `home.ts` and standard builder command lines).
- **Spec & build-law check:** `Done means`, 20-file Files table, scope boundaries (Maker UI & tests only; zero changes to `src/core/`, `src/sim/`, `src/runtime/`, or schemas), one-clock/rAF, UNIT/TILE pipes, `>= 44px` touch targets, `f1-look-kit` stroke-only `redo` icon law, and Law 10/12/13 are all clear and consistent.

## 2. Reference Diff & Tree Verification

- **Base verified:** `origin/main` at `b10091b0c4229a9a5e5f9ce6241426193ad1147e` (`FLOOR 1519`); `origin/gh-pages` untouched at `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`.
- **Clean apply:** Embedded diff extracted from `step-m1-1l.md` passes `git apply --check` and applies cleanly on `b10091b0`.
- **Tree & Files table match:** Resulting tree SHA `b3f0750353b74c94bec5713e755c7e8c7356aa32` matches the kit's trial tree exactly; all 20/20 changed files and 7-char blob SHAs match the Files table.
- **Step size:** `bash scripts/step-size.sh b10091b0` = **289 counted lines (+208 -81)** (normal, under 350 target / 400 cap).
- **Code audit:** Line-by-line inspection of all 8 `tools/maker/*` files confirmed clean CSS re-anchoring (only `.topbar` retains `--header-h`), `.stage-pill` truncation rules with and without `.pill-split`, `.body.stage > .banner:first-child` clearance (`margin-top: 62px`), `placeRadial` re-anchor to `.pills, .stage-pill`, `savedRev` syncing `storedRev` after `starterSave`, `s:rail:paint:*` chaining updated `out` host, and `s:unit:` guarding `sess.ask` behind `out.banner === null`.

## 3. Independent Gate Rerun

- `npm ci`: clean.
- `npm run green`: **1524 pass, 0 fail**, `check:floor OK (pass 1524, floor 1524)`, `tsc` (root & tools) 0 errors, `eslint --max-warnings 0 .` 0 warnings/errors, `depcruise` 0 violations (202 modules, 572 dependencies), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `node --test tests/tools/checks-box-paths.test.ts`: **7/7 pass**.
- `node --test tests/tools/m1-1l-chrome-cleanup.test.ts`: **5/5 pass**.
- Empty-`TMPDIR` `npm test`: **1524 pass, 0 fail**, **0 leftovers**.
- `b2s` smoke on Google Chrome 157 across 3 ports (`4179`, `4181`, `4183`): **37 ok, 0 FAIL (`SMOKE PASS`)** on all 3 ports; HUD diff **0 px** at both `390` and `360`.
- **Permanent pins & do-not-touch trees unchanged:**
  - `tools/art-bake/body.ts` blob `4977e22c`
  - `src/types/core-types.ts` sha256 `897d51db`
  - `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4`
  - `.dependency-cruiser.cjs` blob `6fa4688e`
  - `package.json` sha256 `577a9e44`
  - `scripts/check-law.sh` sha256 `2f133fa9`
  - `origin/gh-pages` `081c9b94`
  - `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`.

## 4. Live Headless Chrome Touch Verification (`390x844` & `360x800`, DPR 3)

**32/32 PASS, 0 FAIL, 0 console/page errors** across both viewports:
- **Single floating top row:** Retired `header.topbar`, `.undo-chip`, `.redo-chip`, and `.recentre-pill` are absent; `.stage-pill` and `.pills` never collide (`390`: `159 < 186`, with split `138 < 140`; `360`: `154 < 156`, with split `108 < 110`); all pill targets are `44x44px`; `pill:play` keeps `aria-label="Test"`; 0 horizontal/vertical overflow.
- **`Undo | Redo` split capsule & persistent DOM:** Undo stays visible while Paint is open; `grid-patch.ts` preserves `.grid` and untouched cell DOM nodes across paint, Undo, and Redo; both split capsule halves are `44x44px` and real touch taps undo/redo cleanly.
- **Banner clearance:** `.body.stage > .banner:first-child` renders at `top: 62px` below floating top row (`bottom: 54px`).
- **Side rail & Map Overview:** Rail shows `lighting`, `rules`, `view` (`View & Art`: `Grid lines`, `Simple blocks`, `Background art`) with `colours` and `camera` retired; Map Overview `-`/`+` zoom buttons (`69x44` @390, `59x44` @360) update stage scale (`scale(1) -> scale(1.25) -> scale(1)`) with `Stages & maps` removed.
- **M1-1k radial regression check:** Touch hold opens the 5-wedge radial wheel clamped below the floating top row (`top 244/222 >= 54`), stays open after lift, and closes on outside tap.
- **Blank-project `"Yo"` repro:** Creating unit `"Yo"` in an Empty project, painting + closing Paint, and placing `"Yo"` as NPC succeeds with 0 `staleRev` banner, opens `"What do they do?"`, and `"Just stand here"` renders `.who.token.npc` (`"Y"`) with 0 errors.
