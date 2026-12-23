# Step S1 r1 — Independent QA Kit Review (Phase 0 Sweep: Blank cells, Test banner clearance, toast overlaps)

**Verdict:** `OK TO SEND`
**Date:** 2026-12-23 (Europe/London)
**Scope:** P1-1 Blank stage cells >= 44 px and the unpainted-Blank Test floor grid; P1-2 Test-banner Dismiss vs the side-rail toggle; P1-3 plus the M1-1n/M1-1o toast overlaps. Base `origin/main` `64ec8d91c30f5471af0250423c390c587624e571` (FLOOR 1537).
All checks were rerun by QA on a fresh anonymous clone with its own temp folder. No EA verify script was run, no claim from another bot was trusted, the locked kit was not edited, and nothing was pushed, merged, published or messaged.

## 1. Kit integrity and prose

- Kit folder mode `755`; `SHA256SUMS`, `paste-chatA.txt`, `step-s1.md` all `444`. `sha256sum -c SHA256SUMS`: both OK.
  - `step-s1.md`: 247 lines, `73ca0388b85b3904d3356da8ab4c5268c779b5d24ae3c0682213a3a0e20fb27a`
  - `paste-chatA.txt`: 10 lines, `7739a200dda6a12b953df800f362bdb867e7de8183170775baf15fec224fa286`
  - `SHA256SUMS`: 2 lines, `dbb6ca2e0073503cc303b128578c12a6ba8d4b102f55aa64c2fbebd3de80d945`
- The separate locked copy `step-s1.md` is mode `444` and byte-identical (`cmp`) to the kit guide.
- Guide read in full: Done means (P1-1, P1-2, P1-3 + toast fixes, tests and floor), Scope & layer rules, Out of scope, Files table (6 entries), Tests, Environment, Base, Reference diff. The paste names the same guide sha and 247 lines, base `64ec8d91` (FLOOR 1537), the same 6 edit paths, branch `step/s1-r1-chatA` (ChatA reuse), the 3-file handback set and the gates (1541 / FLOOR 1541, check:diff 0, tools tsc 0, step-size <= 400, box-paths 7/7, b2s smoke 37 ok). No paste/guide mismatch.
- Out of scope is explicit: P1-5, P1-6 and P2-1..P2-9 are deferred to Sweep S2; pins, do-not-touch trees, the guide and `gh-pages` are listed.
- Box paths: `node tools/checks/box-paths.ts` on the kit files prints `box-paths PASS`. A raw grep for the box directory prefixes finds only the standard builder temp-folder setting line in Environment (guide line 58, paste line 10), the same standard line as earlier kits; no machine-specific path.
- CEO attribution: no mention of the CEO or of any ruling in the guide or paste, so no EA/QA choice is labelled as a CEO ruling.

## 2. Reference diff, tree, pins

- `git ls-remote`: `origin/main` = `64ec8d91c30f5471af0250423c390c587624e571`; `origin/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched). Fresh anonymous clone HEAD = `64ec8d91`.
- Embedded diff passes `git apply --check` and applies cleanly.
- Result tree `a33fdac7df9358234ff3c3e071c59d827f2afb69`, matches the kit.
- 6 changed paths, exactly the Files table; blob SHAs: `tests/FLOOR` `2760076`, `tests/tools/m1-1b-camera.test.ts` `a0f60e5`, `tests/tools/s1-sweep-touch-blank.test.ts` `a5cd636` (new), `tools/maker/app.css` `4e906c4`, `tools/maker/camera.ts` `b5bb748`, `tools/play-stage/looks.ts` `03d9781`.
- `scripts/step-size.sh 64ec8d91`: `step-size: 110 changed lines (+99 -11) against 64ec8d91: under 150: below the normal band`. Under the 400 cap; the warning is expected for this targeted sweep slice.
- Permanent pins unchanged: `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`.
- Do-not-touch trees unchanged: `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`, `src/runtime` `e5ee2ed5`, `src/editor` `c1000f93`; b2s folder tree `f39f521d` unchanged.

## 3. Diff audit against build law

- One clock: no `requestAnimationFrame`, `setInterval` or `setTimeout` added. No chess trees, no new entry or pack. Scope matches the Files table.
- Colour discipline: 0 CSS colour literals added in `tools/maker/`; the new `0x364863` is a packed pixel value in `tools/play-stage/looks.ts`, the same style as the existing `dressPx` colours there.
- `camera.ts`: `wide = Math.max(MIN_CELL / CELL, v.w / (ACROSS * CELL))`. Maps that fit at 48 px (`cols * CELL <= w`) still take the fit-and-centre branch, so Demo stays 48 px centred. Wide maps get scale 44/48, i.e. 44 px cells. User zoom-out below that is still allowed (S_MIN 0.25), as before; pan stays clamped by `clampCamera`.
- `looks.ts`: the border is written only into frame 0 of the 3-frame `play:ground` strip (offset `y * TILE * 3 + x`), top row and left column, so water and wall frames are untouched. It is used only when Test falls back to `play:ground`.
- `app.css`: 4 rules appended at the end. The tray-min rule is more specific than the earlier `.app:has(.tool-sheet)` rule; the top-safe-area rules are more specific and later. `.body.stage > .banner` only sets `margin-right`, so the existing `margin-top: 62px` on `:first-child` stays. `:has()` is supported in Chrome/WebView 105+, which covers current Android WebView.
- Law 10: no stored data rewritten. Law 12: no bare literal after `??` added. Law 13: no new caches. P2: no `kind === ` added in `tools/maker/*.ts`. `check:diff findings: 0`.
- Tests: the 2 updated camera assertions check `CELL * s >= MIN_CELL && s <= 1` instead of 13-16 tiles across, which matches the new rule. The 4 new tests check camera numbers, the ground-tile border and unit pixel resolution, and CSS text; layout itself is covered by the live touch pass below.

## 4. Gates on the trial tree

- `npm ci`: exit 0.
- `npm run green`: exit 0; **1541 tests, 1541 pass, 0 fail**; `check:floor OK (pass 1541, floor 1541)`; typecheck and tools typecheck clean; eslint clean; depcruise 0 violations (202 modules, 572 dependencies); check:state OK; check:law OK; `check:diff findings: 0`; 0 entries left in the temp folder.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- Targeted: `checks-box-paths` 7/7; `s1-sweep-touch-blank` 4/4; `m1-1b-camera` 6/6; `play-stage-looks` 5/5; `play-stage` 6/6; `m1-1n-tray-erase-events` 5/5.
- b2s smoke (Google Chrome 157): port 4251 **37 ok, 0 FAIL, SMOKE PASS**; port 4252 **37 ok, 0 FAIL, SMOKE PASS**; port 4253 **37 ok, 0 FAIL, SMOKE PASS**.

## 5. Live headless Chrome touch (390x844 and 360x800, DPR 3, touch + mobile)

Maker built from the trial tree and, for comparison, from base `64ec8d91`. 0 console errors and 0 page errors in every flow.

- **P1-1 camera:** Blank opens with cells **44x44 px** at 390 and at 360 (grid transform scale 0.916667), 252 cells (14x18) in the persistent `.grid`; page scroll width equals the viewport (390 / 360), so no horizontal overflow. Demo stays **48x48 px** centred (grid x 51 at 390, x 36 at 360).
- **P1-1 unpainted Blank Test:** Blank with Guard (NPC, 2,7), Bandit (Enemy, 5,9) and Hero (on team, Your team start, 3,11), no paint. Test shows a clear tactical floor grid (grid lines every 144 device px = 48 CSS px) and **3/3** placed units drawn (tan, red, blue squares) on open at both sizes; Recentre keeps all 3 in view. Base `64ec8d91` shows the same 3 units with **no** floor grid, so the grid is new in S1. Note: a "Your team start" whose unit is not on the team is only a marker and is not drawn in Test, on base and on S1 alike.
- **Demo Test:** 7/7 units drawn at both sizes; pixel diff vs base Demo Test **0 px** at 390 and 360; Demo maker screen also 0 px.
- **Painted Blank Test:** uses its tileset picture; vs base, the only differing pixels are the top/bottom edges of the Guard placeholder square (idle animation frame), no grid border added.
- **P1-2:** Blank, Test with no unit. 390: banner 10,62 324x74, Dismiss 242,75 79x48, rail toggle 346,64 44x44, overlap **0**, gap 25 px. 360: Dismiss 218,75 73x48, rail toggle 316,64 44x44, overlap **0**, gap 25 px. `elementFromPoint` at the right edge and centre of Dismiss returns Dismiss; a tap at the right edge dismissed the banner and the rail stayed shut.
- **P1-3 Effects studio:** Demo Archer spark, tint Fire, `.toast.above` at 16,752 358x76 (390) and 16,708 328x76 (360). Studio sheets get `padding-bottom: 96px`, `border-box`; the effect `.studio-body` now ends at 748 (390) / 704 (360), 4 px above the toast. Visible control area overlapping the toast: **0** at both sizes (`elementFromPoint` on the visible part of the hit-stop Reset to default returns the button). At the initial scroll position that Reset is partly cut by the studio-body's bottom edge (24 px at 390), not by the toast; scrolling down reveals it. Scrolled to the end, Duplicate and Test sit fully above the toast (base: Test, Duplicate and the used-by row were under it). Toast Undo hit test returns Undo.
- **Tray strip (`.tray-min`):** stage toast from creating a unit, then Paint opened and minimised. 390: toast 16,614 358x76 (bottom 154 px), tray strip 0,700 390x68, overlap **0**, gap 10 px. 360: toast 16,570 328x76, strip 0,656 360x68, overlap **0**. No tray control overlapped; Undo hit test returns Undo and the tap dismissed the toast; swipe-to-dismiss removed it at both sizes.
- **Expanded Paint drawer:** toast moves to the top (16,12, 76 tall) at both sizes; drawer overlap **0**, no drawer control overlapped; Undo tap and swipe both dismissed the toast.
- **Modal sheets Add here / Pick a unit:** toast at 16,12 358x76 (390) and 16,12 328x76 (360); overlap with the Add here sheet (top 527 / 483) and the Pick a unit sheet (top 671 / 627) **0**; no sheet control overlapped; the toast Undo hit test returns Undo; Undo tap and swipe both dismissed the toast and left the sheet open.

## 6. Non-blocking notes

1. While a modal sheet or expanded drawer is open, the stage toast at the top safe area covers the stage top bar (stage pill, Undo, Map, Test, More) at both sizes. The sheet is modal and its scrim already blocks those controls, and the Done-means line only asks for sheet/drawer controls to stay clear, so this is not blocking. A later polish could place the toast just under the top bar.
2. In the Effects studio at the initial scroll position, the control at the bottom edge of `.studio-body` is partly clipped by the scroll edge (not by the toast). It is reachable by scrolling.
3. The new CSS tests match rule text only; the live touch pass above is the layout proof.

## 7. Verdict

`OK TO SEND`. Kit integrity, prose, tree, pins, gates, smokes and the live touch checks all match the kit; P1-1, P1-2 and P1-3 plus the M1-1n/M1-1o toast overlaps are fixed at 390x844 and 360x800.
