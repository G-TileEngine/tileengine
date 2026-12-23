# Step M1-1o r1 — Independent QA Kit Review

**Verdict:** `OK TO SEND`
**Date:** 2026-12-23 (Europe/London)
**Scope:** QA P0-1 fix (Test mode frames and draws units on Demo and Blank; `Recentre` restores fitted zoom and centred framing) in `tools/play-stage/camera-touch.ts` and `tools/play-stage/page.ts`; Slice D Toy-Box visual skin and offline multi-tone picture icons in `tools/maker/`. Base `origin/main` `9ebd5790fff1b1cf6c0ad7da7f2b557d29b187f1` (FLOOR 1533).

## 1. Kit integrity

- Locked kit folder `m1-1o`: directory `755`; `SHA256SUMS`, `paste-chatA.txt`, `step-m1-1o.md` all `444`.
- `sha256sum -c SHA256SUMS`: both OK.
  - `step-m1-1o.md`: 508 lines, `1c0f9f206b1ef12221837451dc183649e16e095862a2b348504cc8a598c8ea44`
  - `paste-chatA.txt`: 10 lines, `dee855593ea5918f26600a3d61a6c4860ea0e67521e6fb8936485c0d7f0cf364`
  - `SHA256SUMS`: 2 lines, `91a08fbad1bb317dde4006ea2a67680077e164096c6cd89b3bec349238f1834b`
- The separate locked copy `step-m1-1o.md` is mode `444` and byte-identical (`cmp`) to the kit guide.
- Box paths: `node tools/checks/box-paths.ts` on the 3 kit files prints `box-paths PASS`. A raw grep for the box directory prefixes finds only the standard builder temp-directory setting line (TMPDIR pointing at the system temp folder; guide line 67, paste line 10), the same line present in the M1-1n kit; no machine-specific path.
- Guide read in full: Done means, Scope & layer rules, Out of scope, Files table (12 entries), Tests, Environment, Base, Reference diff. The paste names the same guide sha and 508 lines, base `9ebd5790` (FLOOR 1533), the same 12 edit paths, branch `step/m1-1o-r1-chatA` (ChatA reuse), the 3-file handback set `handback/step-m1-1o/r1/` and the gates (1537/FLOOR 1537, check:diff 0, tools tsc 0, step-size <= 400, box-paths 7/7, b2s smoke). No paste/guide mismatch.
- Out of scope is explicit: the remaining P1/P2 items from the pre-sweep Blank & Demo audit are deferred to the post-M1-1o clean-code and regression sweep; permanent pins, do-not-touch trees, the guide and `gh-pages` are listed.

## 2. Reference diff, tree, pins

- Fresh anonymous clone. `origin/main` = `9ebd5790fff1b1cf6c0ad7da7f2b557d29b187f1`; `origin/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (also `git ls-remote`). The M1-1o guide is not yet on `main`.
- Embedded diff (431 lines) passes `git apply --check` and applies cleanly on `9ebd5790`.
- Result tree `d8d9fb4aae686ada72467bf114b17935cb33e768`, matches the kit.
- 12 changed paths, exactly the Files table; 12/12 blob SHAs match: `tests/FLOOR` `07b0f42`, `m1-1k-radial.test.ts` `524775a`, `m1-1o-toybox-play-units.test.ts` `3953f34` (new), `app.css` `5907499`, `chrome.ts` `8137adf`, `radial.ts` `8d32e86`, `stage-sheets.ts` `00607a1`, `tokens.css` `cfab23e`, `tool-bar.ts` `160bfc4`, `toy-icons.ts` `7960199` (new), `camera-touch.ts` `88883ec`, `page.ts` `98fccac`.
- `scripts/step-size.sh 9ebd5790`: `step-size: 254 changed lines (+240 -14) against 9ebd5790: 150-400: normal` (exit 0).
- Permanent pins unchanged: `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`.
- Do-not-touch trees unchanged: `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`, `src/runtime` `e5ee2ed5`, `src/editor` `c1000f93`; the b2s folder tree `f39f521d` unchanged.
- `tools/play-stage/`: only `camera-touch.ts` and `page.ts` changed (tree `0c5d976b` -> `74057837`).

## 3. Diff audit against build law and scope

- One clock: no `requestAnimationFrame`, `setInterval` or `setTimeout` added. No chess trees. No new entry or pack; `toy-icons.ts` is a Maker module.
- Colour discipline: 0 raw colour literals (`#`, `rgb(`, `rgba(`, `hsl(`, `hsla(`) added outside `tools/maker/tokens.css`. `tokens.css` gains only lines (nothing removed); all 3 theme blocks (`:root`, `html[data-theme="dark"]`, `@media (prefers-color-scheme: dark)` + `html[data-appearance="system"]`) define `--toy-rim`, `--toy-shadow` and all 18 per-tone `-a`/`-b`/`-ink` tokens (20/20 each). `--toy-lip` already existed in all 3 blocks.
- `tools/maker/icons.ts` untouched; `toy-icons.ts` holds 19 offline inline SVGs using only `var(--toy-*)`, no external URL.
- Law 12: the only `?? ""` in added lines is the pre-existing fallback carried over in the `m1-1k-radial` `wedges` regex; `STUDIO_ART[entry.id] ?? DEFAULT_STUDIO_ART` uses a named constant. `check:diff findings: 0`.
- Law 10: no stored data is read-rewritten. Law 13: no new caches, maps or sets. P2 one-parser: no `kind === ` added in `tools/maker/*.ts` (only in the new test).
- `backingOf` edge probes: CSS-backed `390x664` -> `{390, 664, 1}`; hi-DPI `1170x1992` -> ratio 3; default `300x150` -> `client * dpr`; `0x0` canvas -> fallback; a single 0 dimension falls back on that axis only; `clientW 0` -> ratio falls back to dpr; dpr 0/NaN -> 1; DPR 2 with `780x1328` -> ratio 2. `centreTarget(null, 14, 18)` -> `{7, 9}`, `(null, 6, 9)` -> `{3, 4}`, non-null passes through.
- `seat()` returns early while `canvas.clientWidth <= 0` without setting `seatKey`, so it retries on the next frame; `seatKey = "<devW>x<devH>"` re-seats once when the backing size changes; `resize` sets `seated = false`. `Recentre` restores the fitted scale (`seatCam`) and centres on the player unit or the map centre.
- Cosmetic: the new `const art = ...` lines in `chrome.ts` and `radial.ts` are indented 8 spaces instead of 4.

## 4. Gates

- `npm ci`: exit 0.
- `npm run green` (TMPDIR under the workspace): exit 0; **1537 tests, 1537 pass, 0 fail**; `check:floor OK (pass 1537, floor 1537)`; root and tools typecheck clean; depcruise 0 violations (202 modules, 572 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0`; 0 leftovers right after green.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `checks-box-paths.test.ts`: 7/7 pass. `m1-1o-toybox-play-units.test.ts`: 4/4 pass. `m1-1k-radial.test.ts`: 5/5 pass.
- b2s smoke on Google Chrome 157: port 4221 **37 ok, 0 FAIL, SMOKE PASS**; port 4222 **37 ok, 0 FAIL, SMOKE PASS**; port 4223 **37 ok, 0 FAIL, SMOKE PASS**.

## 5. Live headless Chrome touch (390x844 and 360x800, DPR 3, built Maker + Play-Stage)

0 console errors and 0 page errors in every flow.

- **Dock (Demo and Blank):** `Paint · Erase · Events · More`, each with `data-tone` (`paint`/`erase`/`events`/`more`) and one `.toy-ico`; widths `90px` x4 at 390 (x 6..384) and `82.5px` x4 at 360 (x 6..354), 56 px tall; no overlap; horizontal scroll width equals viewport. Top pills 44x44.
- **Themes:** Light, Dark and Device (with a dark colour scheme, `data-appearance="system"`) each resolve the toy tokens (`--toy-rim` `#ffffff` light, `#3e4656` dark) and repaint the dock gradients and ink. Label-ink contrast against the tone gradients is 5.11-8.27:1 in light and 7.63-10.86:1 in dark.
- **Radial:** object wedges (`Move`, `Blocks`, `Details`, `Remove`) and unit wedges (`What do they do?`, `Move`, `Details`, `Test`, `Remove`) carry `data-tone` and `.toy-ico`, 58x58; tile radial `Object`/`Unit` too. `.radial-hub` on `House Red` is a white pill (`rgb(255,255,255)`, ink `rgb(18,20,26)`, 1 px border, radius 999 px), contrast 18.4:1, label legible on one line.
- **More:** studio card `Effects` shows a `.toy-badge` (`more`), 40x40 outer (36 content + 2 px rim each side); card 56 px tall.
- **Add here (Blank tile radial, Unit):** `Your team start`, `NPC`, `Enemy` rows keep `btn ghost place-row`, 48 px tall, badges `ok`/`events`/`erase` 40x40 outer with 2 px rim.
- **Demo Test (P0-1):** `#board` backing is `390x664` / `360x620` (CSS-sized). On open the whole 6x9 map is framed (192 device px cells at 390, 180 at 360) instead of the old 3x over-zoom. All **7/7** units (Wolf 2,0; Wolf 3,0; Crate 3,4; Merchant 4,4; Villager 5,4; Knight 0,8; Archer 1,8) lie inside the board viewport, and each unit cell shows non-grass pixels well above empty-grass cells (for example 26-95% vs 3-6% at 390; Villager is lower because of its green clothes but is clearly drawn). At 360 the Villager stands at the right map edge and is drawn. After a pan, `Recentre` returns a frame identical to open (0 px differ) at both sizes. `Back to maker` returns to the Maker with the 4-slot dock.
- **Blank Test:** Blank Empty project, 3 units created in Units (Guard NPC at 5,7; Bandit Enemy at 8,9; Hero on team as Your team start at 7,11). On open all 3 placed units are drawn (about 45-48 CSS px squares) inside the viewport at both sizes. Pan 1 moved the units off-screen; `Recentre` restored the opening positions exactly. Pan 2 the other way also restored exactly (small leftover pixel diffs sit only on the NPC square and match its idle animation). `Back to maker` returns cleanly.

## 6. Non-blocking notes

- Blank Test draws the created units as plain coloured placeholder squares because new Blank units have no picture; they are visible and framed, but this is placeholder art, not part of this step.
- The `Changed · Undo` toast after creating units can sit over the `Add here` / `Pick a unit` sheet until it auto-dismisses (about 8 s); toast placement is a deferred audit item.
- The `restart` handler in `page.ts` was reformatted onto several lines; behaviour unchanged.
- Indentation nit in `chrome.ts` and `radial.ts` (see section 3).

## 7. Verdict

`OK TO SEND`. Kit integrity, tree, Files table, step size, pins, do-not-touch trees, build law, colour discipline, gates, smokes and the live touch suite (including P0-1 on Demo and Blank) all pass; no must-fixes.
