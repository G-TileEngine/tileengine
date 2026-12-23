# Step S1 r1 — Independent QA Branch Review

**Verdict:** `OK TO OPEN PR & MERGE`
**Date:** 2026-12-23 (Europe/London)
**Branch:** `origin/step/s1-r1-chatA`, tip `b45902d56cee0a0f2c6ffdba3737d23ada741419`
All checks were rerun by QA on a fresh anonymous clone with its own temp folder. No other bot's results were trusted, no verify script from another bot was run, and nothing was pushed, merged, published or messaged.

## 1. Refs and history

- `git ls-remote`: `refs/heads/main` = `d679f052407552424f1a87534acaae0d2d040f69`; `refs/heads/step/s1-r1-chatA` = `b45902d56cee0a0f2c6ffdba3737d23ada741419`; `refs/heads/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched). Checked again at the end: unchanged.
- Tip `b45902d5` "docs(handback): step S1 r1", tree `cba01347c5e70ca8a62fd0b54c53ceee10f97b03`.
- Code head `HEAD^` = `3f2b11912dc126357c8dee42ffa4cf4a3505c245` "feat(maker): step S1 r1 blank cells and toast clearance", tree `654024d8569f57734f46c4ba2e24dbbba316b487`.
- `HEAD^^` = `d679f052`, the S1 kit commit (adds only `docs/maker/steps/step-s1.md`, 247 lines), parent `64ec8d91`. `merge-base(HEAD, origin/main)` = `d679f052`. Linear history, one commit each for code and handback.
- Guide `docs/maker/steps/step-s1.md` at `d679f052`: sha256 `73ca0388b85b3904d3356da8ab4c5268c779b5d24ae3c0682213a3a0e20fb27a`, 247 lines, matches the approved kit. `tests/FLOOR` at the tip is 1541.

## 2. Code vs approved kit

- `git diff d679f052 3f2b1191 --name-status`: exactly the 6 Files-table paths. Blobs at `3f2b1191`: `tests/FLOOR` `2760076`, `tests/tools/m1-1b-camera.test.ts` `a0f60e5`, `tests/tools/s1-sweep-touch-blank.test.ts` `a5cd636` (new), `tools/maker/app.css` `4e906c4`, `tools/maker/camera.ts` `b5bb748`, `tools/play-stage/looks.ts` `03d9781`. All match the approved kit.
- The code diff is byte-identical (`cmp`) to the kit's embedded reference diff.
- `scripts/step-size.sh d679f052`: `step-size: 110 changed lines (+99 -11) against d679f052: under 150: below the normal band`. Under the 400 cap; expected for this targeted sweep.
- Permanent pins unchanged vs base: `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`.
- Do-not-touch trees unchanged: `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`, `src/runtime` `e5ee2ed5`, `src/editor` `c1000f93`.

## 3. Handback commit

- `git diff 3f2b1191 b45902d5 --name-status` adds only `handback/step-s1/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`.
- `changed-files.txt` is identical to `git diff --name-status d679f052 3f2b1191`; `stat.txt` is identical to `git diff --stat d679f052 3f2b1191` (6 files, +99 -11).
- Box paths: `node tools/checks/box-paths.ts handback/step-s1` prints `box-paths PASS`; `handback-paths.py handback/step-s1` prints `handback paths: 0 hits`. A raw grep for the box directory prefixes finds 3 hits, all on line 57, and all are the repo file name of the maker home module (a `tools/maker` source file ending in home.ts) with a line number, not a machine path.
- `HANDBACK.md` read in full. Verified: guide sha and 247 lines; base `d679f052`, code head `3f2b1191`, tree `654024d8`; six blobs; green 1541/1541, floor 1541, depcruise 202 modules / 572 dependencies; step size 110 (+99 -11); tools tsc 0; b2s 37 ok SMOKE PASS; pins; new test sha256 `cdeecca6…b6a8` and blob `a5cd636`, 4 tests; FLOOR 1537 to 1541; gh-pages `081c9b94`. Helper line references check out: `camera.ts:4` MIN_CELL, `camera.ts:8` wide floor, `looks.ts:72` border, `app.css:216` banner margin, `app.css:84` first-child top margin, `app.css:55` and `217-219` toast rules, the action gate, `patchStage` and `saveStage` in the maker home module (lines 55, 95, 280), `chrome.ts:44` aria-label Test.
- Small wording points, not blocking: the handback says `npm ci` was not re-run and names Node v22.24.0 (QA ran `npm ci` and the gates on Node v24, all green). It says "the four pins" while listing the body.ts blob, b2s sums, core-types sha and depcruise blob; QA checked all six permanent pins.

## 4. Gates on tip `b45902d5`

- `npm ci`: exit 0.
- `npm run green`: exit 0; **1541 tests, 1541 pass, 0 fail**, 0 cancelled, 0 skipped; `check:floor OK (pass 1541, floor 1541)`; typecheck and tools typecheck clean; eslint clean; depcruise 0 violations (202 modules, 572 dependencies); check:state OK; check:law OK; `check:diff findings: 0 (base d679f052)`; 0 entries left in the temp folder.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted: `checks-box-paths` 7/7; `s1-sweep-touch-blank` 4/4; `m1-1b-camera` 6/6; `play-stage-looks` 5/5.
- b2s smoke (Google Chrome 157): port 4261 **37 ok, 0 FAIL, SMOKE PASS**; port 4262 **37 ok, 0 FAIL, SMOKE PASS**; port 4263 **37 ok, 0 FAIL, SMOKE PASS**. Working tree clean afterwards.

## 5. Live headless Chrome touch on the tip (390x844 and 360x800, DPR 3, touch + mobile)

Maker built from the tip. 0 console errors and 0 page errors in every flow.

- **P1-1 camera:** Blank opens with cells **44x44 px** at 390 and 360; 252 cells (14x18) in the persistent `.grid`; scroll width equals the viewport. Demo **48x48 px** centred (grid x 51 at 390, x 36 at 360).
- **P1-1 unpainted Blank Test:** Blank with Guard (NPC 2,7), Bandit (Enemy 5,9), Hero (on team, Your team start 3,11), no paint. Test shows the tactical floor grid (lines every 144 device px = 48 CSS px) and **3/3** placed units drawn (tan, red, blue) at both sizes.
- **Demo Test:** **7/7** units drawn at both sizes (2 wolves, rock-side crate, Merchant, Villager, Knight, Archer).
- **P1-2:** 390: Dismiss 242,75 79x48, rail toggle 346,64 44x44, overlap **0**, gap 25 px. 360: Dismiss 218,75 73x48, rail toggle 316,64 44x44, overlap **0**, gap 25 px. `elementFromPoint` at the right edge and centre of Dismiss returns Dismiss; a tap at the right edge closed the banner and the rail stayed shut.
- **P1-3 Effects studio:** Demo Archer spark, tint Fire; `.toast.above` 752-828 (390) and 708-784 (360). Studio sheet padding-bottom 96 px; effect `.studio-body` ends at 748 / 704, above the toast. Visible control area overlapping the toast: **0** at both sizes, at the initial scroll position and scrolled to the end; every visible control's centre hit test returns the control. Toast Undo hit test returns Undo.
- **Collapsed tray strip (`.tray-min`):** 390: toast 16,614 358x76 (bottom 154 px), strip 0,700 390x68, overlap **0**, gap 10 px. 360: toast 16,570 328x76, strip 0,656 360x68, overlap **0**. No tray control overlapped; Undo tap and swipe each dismissed the toast and the strip stayed minimised.
- **Expanded Paint drawer:** toast at the top (y 12, 76 tall) at both sizes; drawer overlap **0**; Undo tap and swipe each dismissed the toast and the drawer stayed open.
- **Add here / Pick a unit sheets:** toast at the top (y 12) at both sizes; overlap with the Add here sheet (top 527 / 483) and Pick a unit sheet (top 671 / 627) **0**; no sheet control overlapped; Undo hit test returns Undo; Undo tap and swipe each dismissed the toast and left the sheets open.

## 6. Non-blocking notes (carried from the kit review)

1. While a modal sheet or expanded drawer is open, the stage toast at the top covers the stage top bar. The modal scrim already blocks those controls, and Done means only asks that sheet and drawer controls stay clear.
2. In the Effects studio at the initial scroll position, the control at the bottom edge of the panel can be partly clipped by the scroll edge, not by the toast; scrolling reveals it.
3. Handback wording points in section 3.

## 7. Verdict

`OK TO OPEN PR & MERGE` for tip `b45902d56cee0a0f2c6ffdba3737d23ada741419`. Refs, kit match, handback, pins, gates, smokes and the live touch pass all check out.
