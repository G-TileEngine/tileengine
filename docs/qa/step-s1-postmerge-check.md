# Step S1 r1 — Independent QA Post-Merge Check

**Verdict:** `PASS`
**Date:** 2026-12-23 (Europe/London)
**Merge:** PR #197, `origin/main` `9cedd51eef9a61138d87e36c6ab3dbe46d5d3fcd`
All checks were rerun by QA on a fresh anonymous clone with its own temp folder. No other bot's results were trusted, and nothing was pushed, merged, published or messaged.

## 1. Refs and diff

- `git ls-remote`: `refs/heads/main` = `9cedd51eef9a61138d87e36c6ab3dbe46d5d3fcd`; `refs/heads/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b` (untouched); `refs/heads/step/s1-r1-chatA` = `b45902d56cee0a0f2c6ffdba3737d23ada741419`.
- Clone HEAD = `9cedd51e`, "Merge PR #197: feat(maker): Step S1 r1 — Phase 0 sweep (Blank cells, Blank Test grid, and phone touch overlaps)".
- Tree `cba01347c5e70ca8a62fd0b54c53ceee10f97b03`, the same tree as the reviewed tip.
- Parents: `HEAD^1` = `d679f052407552424f1a87534acaae0d2d040f69`, `HEAD^2` = `b45902d56cee0a0f2c6ffdba3737d23ada741419`.
- `git diff b45902d5 9cedd51e`: 0 lines. Main is byte-identical to the reviewed tip.
- `git diff d679f052 9cedd51e --name-status`: exactly the 6 Files-table paths plus the 3 handback files (`handback/step-s1/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`).
- Code blobs on main: `tests/FLOOR` `2760076`, `tests/tools/m1-1b-camera.test.ts` `a0f60e5`, `tests/tools/s1-sweep-touch-blank.test.ts` `a5cd636`, `tools/maker/app.css` `4e906c4`, `tools/maker/camera.ts` `b5bb748`, `tools/play-stage/looks.ts` `03d9781`. 6/6 match the approved kit.
- Guide `docs/maker/steps/step-s1.md` sha256 `73ca0388b85b3904d3356da8ab4c5268c779b5d24ae3c0682213a3a0e20fb27a`. `tests/FLOOR` 1541.
- `scripts/step-size.sh d679f052` on main: 110 changed lines (+99 -11), under the 400 cap.
- Permanent pins unchanged vs `d679f052`: `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`.
- Do-not-touch trees unchanged: `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`, `src/runtime` `e5ee2ed5`, `src/editor` `c1000f93`.
- `node tools/checks/box-paths.ts handback/step-s1`: `box-paths PASS`.

## 2. Gates on `9cedd51e`

- `npm ci`: exit 0.
- `npm run green`: exit 0; **1541 tests, 1541 pass, 0 fail**, 0 cancelled, 0 skipped; `check:floor OK (pass 1541, floor 1541)`; typecheck and tools typecheck clean; eslint clean; depcruise 0 violations (202 modules, 572 dependencies); check:state OK; check:law OK; `check:diff findings: 0`; 0 entries left in the temp folder.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted: `checks-box-paths` 7/7; `s1-sweep-touch-blank` 4/4; `m1-1b-camera` 6/6; `play-stage-looks` 5/5.
- b2s smoke (Google Chrome 157): port 4271 **37 ok, 0 FAIL, SMOKE PASS**; port 4272 **37 ok, 0 FAIL, SMOKE PASS**; port 4273 **37 ok, 0 FAIL, SMOKE PASS**. Working tree clean afterwards.

## 3. Live headless Chrome touch on `9cedd51e` (390x844 and 360x800, DPR 3, touch + mobile)

0 console errors and 0 page errors in every flow.

- **P1-1 camera:** Blank opens with cells **44x44 px** at 390 and 360; 252 cells (14x18) in the persistent `.grid`; scroll width equals the viewport. Demo **48x48 px** centred (grid x 51 at 390, x 36 at 360).
- **P1-1 unpainted Blank Test:** Blank with Guard (NPC 2,7), Bandit (Enemy 5,9), Hero (on team, Your team start 3,11), no paint. Test shows the tactical floor grid (lines every 144 device px = 48 CSS px) and **3/3** placed units drawn (tan, red, blue) at both sizes.
- **Demo Test:** **7/7** units drawn at both sizes.
- **P1-2:** 390: Dismiss right edge 321, rail toggle left edge 346, no horizontal overlap, gap 25 px. 360: Dismiss right edge 291, rail toggle left edge 316, gap 25 px. `elementFromPoint` at the right edge and centre of Dismiss returns Dismiss; a tap at the right edge closed the banner and the rail stayed shut.
- **P1-3 Effects studio:** `.toast.above` 752-828 (390) and 708-784 (360); studio sheet padding-bottom 96 px; effect panel bottom 748 / 704, above the toast. Visible control area overlapping the toast: **0** at both sizes, initial and scrolled to the end; every visible control's centre hit test returns the control. Toast Undo hit test returns Undo.
- **Collapsed tray strip (`.tray-min`):** 390: toast 16,614 358x76 (bottom 154 px), strip top 700, overlap **0**, gap 10 px. 360: toast 16,570 328x76, strip top 656, overlap **0**. Undo tap and swipe each dismissed the toast; the strip stayed minimised.
- **Expanded Paint drawer:** toast at the top (y 12) at both sizes; drawer overlap **0**; Undo tap and swipe each dismissed the toast; the drawer stayed open.
- **Add here / Pick a unit sheets:** toast at the top (y 12) at both sizes; overlap with the Add here sheet (top 527 / 483) and Pick a unit sheet (top 671 / 627) **0**; Undo hit test returns Undo; Undo tap and swipe each dismissed the toast and left the sheets open.

## 4. Non-blocking notes (carried)

1. While a modal sheet or expanded drawer is open, the stage toast at the top covers the stage top bar; the modal scrim already blocks those controls, and Done means only asks that sheet and drawer controls stay clear.
2. In the Effects studio at the initial scroll position, the control at the bottom edge of the panel can be partly clipped by the scroll edge, not by the toast.

## 5. Verdict

`PASS`. Main `9cedd51e` is identical to the reviewed tip `b45902d5`; refs, blobs, pins, do-not-touch trees, gates, smokes and the live touch pass all match the branch review.
