# Step M1-1m r1 — Independent QA Post-merge Check

**Result:** `PASS`
**Date:** 2026-12-23 (UTC)
**Merge:** `origin/main` `403b43ef08e281a2f5cd42ab0d2a77d797af119b` (PR #194)

## 1. Merge Commit (fresh anonymous clone)

- `origin/main` = `403b43ef08e281a2f5cd42ab0d2a77d797af119b`, "Merge PR #194: feat(maker): step M1-1m r1 — dock slimming, studios launcher & bug fixes". Author and committer: G-TileEngine.
- Parents: `3c05dba9def01f1aa47a18237539b566212b1a16` and `2cae4e58880f31e71e89d85cc50b9bf60da84e48`. `refs/pull/194/head` = `2cae4e58`.
- Tree `9eae56d6049ad529722bd7988a2aad70dedad035`, equal to the reviewed branch tip `2cae4e58` tree; `git diff 2cae4e58 403b43ef` is empty (0 lines).
- `origin/gh-pages` = `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, untouched.
- First parent to merge: 24 paths, exactly the 21 Files-table entries + 3 handback files (`handback/step-m1-1m/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`).
- All 21/21 code blobs match the approved v2 kit Files table (guide on main byte-identical to the v2 kit, sha256 `9af7f0ca…8581ea`), including `app.css` `bbaf974` and `m1-1m-dock-studios-bugs.test.ts` `0cda5dd`.
- `handback-paths.py handback/step-m1-1m`: `handback paths: 0 hits`.
- `tests/FLOOR` = 1528.
- `scripts/step-size.sh 3c05dba9`: `328 changed lines (+233 -95)`, normal.

## 2. Pins & Do-not-touch Trees

- `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`. All unchanged.
- Do-not-touch trees unchanged (first parent = main): `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`; also `tools/play-stage` `0c5d976b`, `src/runtime` `e5ee2ed5`.

## 3. Gates

- `npm ci`: exit 0.
- `npm run green` (empty TMPDIR): exit 0; **1528 tests, 1528 pass, 0 fail**; `check:floor OK (pass 1528, floor 1528)`; root and tools `tsc` clean; eslint clean; depcruise 0 violations (202 modules, 572 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0`; **0 leftovers**.
- `checks-box-paths.test.ts`: 7/7. `m1-1m-dock-studios-bugs.test.ts`: 4/4.
- b2s smoke on Google Chrome 157: port 4181 **37 ok, 0 FAIL, SMOKE PASS**; port 4183 **37 ok, 0 FAIL, SMOKE PASS**; port 4185 **37 ok, 0 FAIL, SMOKE PASS**. HUD diff 0 px at 390 and 360. 0 leftovers.

## 4. Live Headless Chrome Touch Spot-check (built from `403b43ef`, 390x844 & 360x800, DPR 3)

- **Dock:** computed columns `186px 186px` at 390 (`Paint` x 6-192, `More` x 198-384) and `171px 171px` at 360 (`Paint` x 6-177, `More` x 183-354), on Demo and Empty; both 56 tall; strictly `Paint`, `More`; retired items gone; 0 overflow.
- **More launcher:** one flat `Effects` card, 0 eyebrows, no stage actions; 358x56 / 328x56; opens Effects with Back to Stage.
- **Game Menu & Stages & maps:** Units kept, Effects dropped; `This stage` Rename (182x44 / 167x44), Resize (168x44 / 153x44), Start new danger (358x44 / 328x44); each opens the right sheet; Start new closes the switcher first.
- **Radials:** tile touch-hold radial stays open with `Object`, `Unit` (58x58); `Add here` only Your team start, NPC, Enemy, Close. House radial: Move, Blocks, Details, Remove, hub `House Red`; outside tap closes. NPC radial has no Edit. `placedSheet` titled `House Red`, precision-only, controls >= 44.
- **Blank Empty project:** starter swatches with pictures for Floor, Water, Wall block; painting Water works, no banner, same `.grid` node.
- **Toast:** bottom-anchored (752-828 of 844; 708-784 of 800), clear of Back to Stage; taps over dock `Paint`, dock `More` and `Reset` do not click through; body tap keeps it; swipe up, horizontal and down dismiss; drag under 28px does not; Undo (75x48) reverts; tap after swipe-dismiss is not swallowed.
- **House stacking:** `.pic` 0, `.tall.obj` 1, `.cell.on::after` 2, outline none, pressed cell filter none.
- **0 console/page errors** on both viewports.
- Suite logged 88/90. The 2 logged failures ("tap on toast over s:tool:more") were a harness mistake: the overlap point landed on the toast's own Undo button, which correctly undid the change and closed the toast. Re-run with a point on the toast body over dock `More` (outside Undo): no click-through, More sheet stays closed, toast stays; the Undo button itself still works. Corrected result: **90/90 PASS**.

## 5. Result

`PASS`. The merge matches the reviewed branch tip exactly, and all file, pin, gate, smoke and live checks pass.
