# Step M1-1m r1 v2 — Independent QA Kit Re-review

**Verdict:** `OK TO SEND`
**Date:** 2026-12-22 (UTC)
**Scope:** v2 fixes the v1 must-fix (the 2-slot `Paint · More` dock did not fill the bar evenly). This re-review checks the v2 kit, the v1 to v2 delta, the gates, and the full live touch suite again.

## 1. Kit Integrity & v1 to v2 Delta

- **Permissions:** `m1-1m-v2` directory `755`; `SHA256SUMS`, `paste-chatA.txt`, `step-m1-1m.md` all `444`.
- **Line counts & SHA-256 (`sha256sum -c SHA256SUMS` OK):**
  - `step-m1-1m.md`: 905 lines, `9af7f0cad0ccd8972d5a2673112173973354ff5d6166a14b6e277bfc7e8581ea`
  - `paste-chatA.txt`: 10 lines, `6734d4f68657d4161d376e530413ce516d9e2c12420c25eccb3dd719c16538fa`
  - `SHA256SUMS`: 2 lines, `b462437a32d5c793bf71670fbb1f02a82a1ba2938ce5f034543d330409913b01`
- **Box paths:** the repo box-path checker printed PASS on the v2 kit files. The raw grep for box directory prefixes hits only repo-relative names ending in home.ts and the standard builder TMPDIR line; a grep for those prefixes as absolute paths finds 0 hits.
- **v1 untouched:** v1 kit files still hash to `e7e0b3f6…` (guide), `583c7feb…` (paste), `92605b79…` (sums), modes unchanged; v1 review doc unchanged (`4cb7a88d…`, `444`).
- **Delta v1 to v2 (guide):** only the expected changes:
  - Done means dock line now requires `grid-template-columns: none;` before `grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr);`, with a note that the base `.toolbar { grid-template-columns: repeat(4, 1fr); }` otherwise keeps 4 columns.
  - Files table: `tests/tools/m1-1m-dock-studios-bugs.test.ts` `4a26a75` to `0cda5dd`; `tools/maker/app.css` `e510f78` to `bbaf974`.
  - Tests list item 4 adds the dock column-reset lock.
  - Reference diff header: trial `ddb6c2b8`, tree `8840979b`.
  - Embedded diff: test file grows from 83 to 84 lines with one added assertion for the dock reset; the `.toolbar.dock6` rule gains `grid-template-columns: none;`.
  - Verification: step-size 327 to 328, plus a v2 note on the dock measurements.
- **Delta v1 to v2 (paste):** only the guide line count (903 to 905) and guide sha256. Base, file list, branch, handback and gates are unchanged, and the paste matches the v2 guide.

## 2. Reference Diff & Tree

- **Base:** fresh anonymous clone; `origin/main` = `124c22fc35799ee5ebb0866270e5f67820cf622d` (FLOOR 1524); `origin/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (also confirmed with ls-remote).
- **Apply:** embedded diff (lines 92-880) passes `git apply --check` and applies cleanly.
- **Tree:** `8840979bac405e0fc4f8555a76a57ca9d591affb`, matches the kit. 21 changed paths, identical to the Files table; 21/21 blob SHAs match, including `app.css` `bbaf974` and the new test `0cda5dd`.
- **Step size:** `step-size: 328 changed lines (+233 -95) against 124c22fc: 150-400: normal` (exit 0).
- **Must-fix in code:** `tools/maker/app.css` line 139 is `.toolbar.dock6 { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); ... }`; the new test asserts that rule.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`; `origin/gh-pages` `081c9b94`.
- **Do-not-touch trees unchanged:** `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`; also `tools/play-stage` `0c5d976b` and `src/runtime` `e5ee2ed5`.
- **Build law:** the v2 delta is one CSS declaration and one CSS assertion. No clock, pipe, scope or Law 10/12/13 change from v1, which already passed these checks.

## 3. Gates

- `npm ci`: exit 0.
- `npm run green` (empty TMPDIR): exit 0; **1528 tests, 1528 pass, 0 fail**; `check:floor OK (pass 1528, floor 1528)`; root and tools `tsc` clean; eslint clean; depcruise 0 violations (202 modules, 572 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0`; **0 leftovers**.
- `checks-box-paths.test.ts`: 7/7 pass. `m1-1m-dock-studios-bugs.test.ts`: 4/4 pass.
- b2s smoke on Google Chrome 157: port 4181 **37 ok, 0 FAIL, SMOKE PASS**; port 4183 **37 ok, 0 FAIL, SMOKE PASS**; port 4185 **37 ok, 0 FAIL, SMOKE PASS**; HUD diff 0 px at 390 and 360; 0 leftovers after smokes.

## 4. Live Headless Chrome Touch (390x844 & 360x800, DPR 3)

**Dock must-fix verified fixed:**
- 390x844, Demo and Empty: computed `grid-template-columns` = `186px 186px`. `Paint` x 6-192, `More` x 198-384, both 186x56; nav spans 0-390 with 6px padding.
- 360x800, Demo and Empty: computed `171px 171px`. `Paint` x 6-177, `More` x 183-354, both 171x56; nav spans 0-360.
- Dock is strictly `Paint`, `More`; retired Walls/Objects/Units/Move and gated Erase/Events absent; no overlap; 0 horizontal overflow. Screenshots confirm both buttons fill the bar.

**Full M1-1m suite re-run on both viewports, 0 console/page errors.** The suite logged 86/90; the 4 logged failures were harness mistakes, re-checked as passes:
- Two "swipe down dismisses toast" failures: the toast was not present when the swipe ran, because re-tapping the already-selected Dirt chip makes no change and shows no toast. Re-run with a toast confirmed present: down swipe dismisses on both viewports.
- Two tile-radial failures: the script split `s:rad:object:Object` on ":" and compared the wrong field. The logged wedges are `s:rad:object:Object:58x58` and `s:rad:unit:Unit:58x58`, which is the expected result.
- Corrected result: **90/90 PASS**.

Passing checks:
- `More` launcher: one flat `Effects` card, 0 eyebrows, no stage actions; card 358x56 / 328x56; opens Effects on `studioShell` with Back to Stage.
- Game Menu keeps `Units`, drops `Effects`. `Stages & maps` `This stage`: Rename (182x44 / 167x44), Resize (168x44 / 153x44), Start new danger (358x44 / 328x44). Rename and Resize open their sheets; Start new closes the switcher and opens the confirm.
- Tile touch-hold radial stays open after lift, strictly `Object`, `Unit`, 58x58. `Add here` shows only Your team start, NPC, Enemy, Close.
- House radial stays open after lift; Move, Blocks, Details, Remove (no Close), 58x58; hub `House Red`; outside tap closes. NPC radial has no Edit. `placedSheet` titled `House Red`, precision-only (Blocks, 4 nudges 48x48, Done), no Move/Delete.
- Blank Empty project: Floor, Water, Wall block swatches with starter pictures (101-137 x 48); painting Water works with no banner and the same `.grid` node.
- Toast in Effects: bottom-anchored (752-828 of 844; 708-784 of 800), clear of Back to Stage. Taps on the toast over the underlying dock `Paint`, dock `More` and `Reset` controls do not click through. Swipe up, horizontal and down dismiss; a drag under 28px does not; Undo (75x48) works; the first tap after a swipe-dismiss is not swallowed.
- House stacking: `.pic` z-index 0, `.tall.obj` 1, `.cell.on::after` 2, outline none, pressed cell filter none; sprite intact.

**Non-blocking observation (carried from v1):** the Object radial hub label `House Red` is drawn over the house window and is hard to read. `placedSheet` shows it clearly. Not a Done means failure.

## 5. Verdict

`OK TO SEND`. The v1 must-fix is applied and verified live, the v2 delta contains nothing else, and all integrity, tree, gate, pin, smoke and touch checks pass.
