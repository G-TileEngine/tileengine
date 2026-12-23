# Step M1-1m r1 — Independent QA Branch Review

**Verdict:** `OK TO OPEN PR & MERGE`
**Date:** 2026-12-22 (UTC)
**Branch:** `step/m1-1m-r1-chatA` on `G-TileEngine/tileengine`

## 1. Refs & Ancestry (fresh anonymous clone)

- `origin/main` = `3c05dba9def01f1aa47a18237539b566212b1a16` (M1-1m v2 kit commit; parent `124c22fc`; adds `docs/maker/steps/step-m1-1m.md` and `docs/qa/step-m1-1m-r1-v2-kit-review.md`).
- `origin/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, untouched.
- Tip `2cae4e58880f31e71e89d85cc50b9bf60da84e48`, tree `9eae56d6049ad529722bd7988a2aad70dedad035`, "docs(handback): step M1-1m r1".
- Code head `6b5ef5867204699875881a9bafda48b9cb7b05b6`, tree `34db500602c4489ac9290f085838d808206a26fb`, "feat(maker): step M1-1m r1 dock slimming".
- Ancestry: `3c05dba9` -> `6b5ef586` -> `2cae4e58`; merge-base with `origin/main` is `3c05dba9`. Author and committer on both branch commits: G-TileEngine.
- Tip adds only the 3 handback files on top of the code head.

## 2. Changed Files & Blobs

- `origin/main` -> tip: exactly the 21 Files-table entries + 3 handback files (`handback/step-m1-1m/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`). 24 paths total.
- All 21/21 code blobs match the approved v2 kit Files table, including `tools/maker/app.css` `bbaf974` and `tests/tools/m1-1m-dock-studios-bugs.test.ts` `0cda5dd`.
- The guide on main is byte-identical to the approved v2 kit guide (sha256 `9af7f0ca…8581ea`), and the committed v2 kit review matches the locked review doc (sha256 `e85d8708…cf03`).
- Applying the v2 kit reference diff on `124c22fc` gives tree `8840979b`. Comparing that tree with the code head shows only the 2 kit docs added by `3c05dba9`; all code and tests are identical to the approved v2 trial.

## 3. Handback

- `handback-paths.py handback/step-m1-1m`: `handback paths: 0 hits`. Repo box-path checker: PASS. Raw grep for box directory prefixes: only the repo file name `home.ts`; 0 absolute box paths.
- `HANDBACK.md` quotes base `3c05dba9`, code head `6b5ef586`, tree `34db5006`, the guide sha `9af7f0ca` (905 lines), 21 changed files, green 1528/1528 with FLOOR 1528, tools tsc 0, depcruise 0 (202/572), check:diff 0, step-size 328 (+233 -95), b2s 37 ok SMOKE PASS, the 4 pins and gh-pages `081c9b94`, new test sha256 `3214c8a6…` / blob `0cda5dd`, and a Helpers & self-review section. All match this review.
- Spot-checked the line references in Helper 1 (`DOCK_CAPS` chrome.ts:6, `DOCK_MAX` registry.ts:4, dock reset app.css:139, `STUDIO_GROUPS` tool-bar.ts:15, fresh `m:close` stage.ts:510, This stage game-menu.ts:41, tile radial radial.ts:19, `friendlyName` stage.ts:188, hub stage.ts:578, `starterGroundId` starter.ts:96, fallback map-pictures.ts:60, `TOAST_SWIPE_PX` home.ts:586, toast tap guard home.ts:674, cell filter app.css:127): all correct.
- `changed-files.txt` lists the 21 files; `stat.txt` matches `git diff --stat` (21 files, +233 -95).
- Minor note, not blocking: the header says "PR: opened by Chief Of Staff from the branch", but no PR head on origin points at `2cae4e58` or `6b5ef586` yet.

## 4. Size, Floor, Pins

- `bash scripts/step-size.sh 3c05dba9…`: `step-size: 328 changed lines (+233 -95) against 3c05dba9: 150-400: normal` (exit 0, under the 400 cap).
- `tests/FLOOR` = 1528.
- Pins unchanged: `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`.
- Do-not-touch trees unchanged (main = tip): `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`; also `tools/play-stage` `0c5d976b`, `src/runtime` `e5ee2ed5`.

## 5. Gates

- `npm ci`: exit 0.
- `npm run green` (empty TMPDIR): exit 0; **1528 tests, 1528 pass, 0 fail**; `check:floor OK (pass 1528, floor 1528)`; root and tools `tsc` clean; eslint clean; depcruise 0 violations (202 modules, 572 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0 (base 3c05dba9)`; **0 leftovers**. Tools `tsc` on its own: exit 0.
- `checks-box-paths.test.ts`: 7/7. `m1-1m-dock-studios-bugs.test.ts`: 4/4.
- b2s smoke on Google Chrome 157:
  - Port 4181, first run: 36 ok, **1 FAIL**, SMOKE FAIL. Failed check: `11 a zoom walk reallocates nothing @390 ... 2D canvas resizes 4`.
  - Ports 4183, 4185, and reruns on 4187 and 4189: **37 ok, 0 FAIL, SMOKE PASS** each, with check 11 at 0 2D canvas resizes and HUD diff 0 px.
  - The branch does not touch `tools/play-stage`, `src/runtime` or the b2s folder, and the same code passed check 11 in the v2 kit review. Treated as a one-off timing flake under box load (load average about 6-8), not a regression. Not blocking.

## 6. Live Headless Chrome Touch Spot-check (built from `2cae4e58`, 390x844 & 360x800, DPR 3)

- **Dock:** computed columns `186px 186px` at 390 (`Paint` x 6-192, `More` x 198-384) and `171px 171px` at 360 (`Paint` x 6-177, `More` x 183-354), on Demo and Empty; both 56 tall; strictly `Paint`, `More`; retired items gone; 0 overflow.
- **More launcher:** one flat `Effects` card, 0 eyebrows, no stage actions; 358x56 / 328x56; opens Effects with Back to Stage.
- **Game Menu & Stages & maps:** Units kept, Effects dropped; `This stage` Rename, Resize, Start new (danger), all 44 tall; each opens the right sheet; Start new closes the switcher first.
- **Radials:** tile touch-hold radial stays open with `Object`, `Unit` (58x58); `Add here` has only Your team start, NPC, Enemy, Close. House radial: Move, Blocks, Details, Remove, hub `House Red`; outside tap closes. NPC radial has no Edit. `placedSheet` titled `House Red`, precision-only, controls >= 44.
- **Blank Empty project:** starter swatches with pictures for Floor, Water, Wall block; painting Water works, no banner, same `.grid` node.
- **Toast:** bottom-anchored (752-828 of 844; 708-784 of 800), clear of Back to Stage; taps over dock `Paint`, dock `More` and `Reset` do not click through; body tap keeps it; swipe up, horizontal and down dismiss; drag under 28px does not; Undo (75x48) reverts; tap after swipe-dismiss is not swallowed. The toast auto-hides after about 6 s, so the toast checks were re-run with a fresh toast right before each action; all passed.
- **House stacking:** `.pic` 0, `.tall.obj` 1, `.cell.on::after` 2, outline none, pressed cell filter none.
- **0 console/page errors** on both viewports.

## 7. Verdict

`OK TO OPEN PR & MERGE` for tip `2cae4e58`. Merge still needs the CEO's typed merge OK.
