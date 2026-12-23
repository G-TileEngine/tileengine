# Step M1-1n r1 — QA Post-merge Check (PR #195)

**Verdict:** `PASS`
**Date:** 2026-12-23 (Europe/London)

## 1. Merge refs

- Fresh anonymous clone under the workspace. `git ls-remote`: `main` `d66b47827f7dc767897a522213a02e196032513f`, `gh-pages` `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, `step/m1-1n-r1-chatA` and `refs/pull/195/head` both `0319e542377d208fade9a5ae7ad28ff3beefff1a`.
- `origin/main` = `d66b47827f7dc767897a522213a02e196032513f` (`Merge PR #195: feat(maker): Step M1-1n r1 — collapsible active-canvas tray, Erase and Events dock tools`).
- Merge tree `a3c95bc93d4d403611b32cd7eed4df0519190654`, identical to the reviewed branch tip tree. `git diff 0319e542 d66b4782` is empty (0 lines).
- Parents: `6a13b176fb7a6e3537bcbb249e15f6c677da26eb` and `0319e542377d208fade9a5ae7ad28ff3beefff1a`, as expected.
- `origin/gh-pages` untouched at `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`.
- `6a13b176..d66b4782` changes the 12 Files-table paths plus the 3 handback files. Blobs match the approved kit 12/12: `tests/FLOOR` `04cad1a`, `f1-look-kit.test.ts` `294ddec`, `f4a-tools.test.ts` `46fa713`, `f4b2b-objects-tool.test.ts` `14ecf6a`, `m1-1h-chrome.test.ts` `5a7d7d6`, `m1-1j-drawer.test.ts` `c392eaf`, `m1-1n-tray-erase-events.test.ts` `7b283e1`, `app.css` `adf8f9d`, `chrome.ts` `52fe41e`, `drawer.ts` `9f17489`, `stage.ts` `0e82da2`, `tool-bar.ts` `50d9ed8`. `tests/FLOOR` is 1533.

## 2. Pins and do-not-touch trees

- Permanent pins unchanged: `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`.
- Do-not-touch trees unchanged: `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`, `tools/play-stage` `0c5d976b`, `src/runtime` `e5ee2ed5`, `src/editor` `c1000f93`.

## 3. Gates on `d66b4782`

- `npm ci`: exit 0.
- `npm run green` (TMPDIR under the workspace): exit 0; **1533 tests, 1533 pass, 0 fail**, 0 cancelled/skipped/todo; `check:floor OK (pass 1533, floor 1533)`; depcruise 0 violations (202 modules, 572 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0`; 0 leftovers.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `checks-box-paths.test.ts`: 7/7 pass. `m1-1n-tray-erase-events.test.ts`: 5/5 pass. Working tree clean afterwards.
- b2s smoke on Google Chrome 157: port 4211 **37 ok, 0 FAIL, SMOKE PASS**; port 4212 **37 ok, 0 FAIL, SMOKE PASS**; port 4213 **37 ok, 0 FAIL, SMOKE PASS**; 0 leftovers.

## 4. Live headless Chrome touch (built Maker from `d66b4782`, 390x844 and 360x800, DPR 3)

**66/66 PASS (33 per viewport), 0 console/page errors.**

- Dock `Paint · Erase · Events · More`, even columns `90px` x4 at 390 (last right 384) and `82.5px` x4 at 360 (last right 354), 56 px tall, no overlap or overflow; same on Blank.
- Paint tray: opens expanded with Minimize (48x48); Minimize gives the 68 px strip on the dock top; Expand reopens; picking `Wall block` auto-minimizes with pill `Wall block`; a canvas tap while expanded paints and minimizes; collapsed painting and Undo/Redo work; fresh open is expanded; the same `.grid` node is kept throughout.
- Objects tray (tile radial, Object): expanded with Minimize, no link chips; Minimize/Expand; art pick auto-minimizes; same `.grid` node across toggles; placement works while collapsed.
- Events tray: Minimize then pill expand keeps the same `.grid` node; Door pick auto-minimizes; on the one-stage Demo Stairs/Door/Gate are disabled.
- Erase: strip with `Done` 74x48; clears wall (1,2) to Floor, removes the whole House from (4,6), leaves units (7 -> 7, NPC stays); Undo restores the House; Done closes the strip.
- Combined erase: on Stage 2, cell (4,2) with wall-block + prop + Door: one Erase tap gives Floor with no prop; **one Undo** restores wall + prop + link together; Redo re-erases.
- Events: Door on (4,2) opens `Door goes to`; placed link shows dashed `.cell.ev` while Events is open, gone when closed; Undo/Redo work; tapping the link shows `Door to Demo stage · Tile 4,2` with `Autosave here` and `Remove link`. `Add here` shows only Your team start, NPC, Enemy, Close.
- Blank: Paint swatches Floor, Water, Wall block; painting Wall block while collapsed; Erase back to Floor.

## 5. Verdict

`PASS`. `origin/main` `d66b4782` is byte-identical to the reviewed tip `0319e542`, and all gates, smokes and live touch checks pass on merged main.
