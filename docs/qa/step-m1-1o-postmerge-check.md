# Step M1-1o r1 — QA Post-merge Check (PR #196)

**Verdict:** `PASS`
**Date:** 2026-12-23 (Europe/London)
**Merge:** PR #196, merged after the CEO's typed `OK to merge 9338599e`.

## 1. Refs and diff

- Fresh anonymous clone under the workspace. `git ls-remote`: `main` `0b1b947d12495fa5070e84e392ee670e834c678e`, `gh-pages` `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, `step/m1-1o-r1-chatA` `9338599edada4e2ca90a0c16af680019e99c2407`.
- `origin/main` HEAD `0b1b947d`, tree `1a9f98f229de92db53cc3c36c0a92b1154b6b5da` (`Merge PR #196: feat(maker): Step M1-1o r1 — Toy-Box visual skin and Test-mode unit drawing fix`).
- Parents: first `c0b039b9a5eee1d01845f7b244d2ad5ddde1b2a1` (docs-only master-plan commit), second `9338599edada4e2ca90a0c16af680019e99c2407` (reviewed branch tip, tree `57228325408105a227a103f325630c0ac1f1b354`).
- `git diff 9338599e 0b1b947d --name-status`: only `A docs/maker/master-plan-2026-12-23.md`. Outside that file the merge tree equals the reviewed branch tree.
- `git diff c0b039b9 0b1b947d --name-status`: exactly the 12 Files-table paths plus the 3 handback files (`handback/step-m1-1o/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`); 15 files, +334 -14.
- The 12 code blobs on `main` match the approved kit: `tests/FLOOR` `07b0f42`, `m1-1k-radial.test.ts` `524775a`, `m1-1o-toybox-play-units.test.ts` `3953f34`, `app.css` `5907499`, `chrome.ts` `8137adf`, `radial.ts` `8d32e86`, `stage-sheets.ts` `00607a1`, `tokens.css` `cfab23e`, `tool-bar.ts` `160bfc4`, `toy-icons.ts` `7960199`, `camera-touch.ts` `88883ec`, `page.ts` `98fccac`. `tests/FLOOR` = 1537.
- Guide `docs/maker/steps/step-m1-1o.md` on `main` sha256 `1c0f9f206b1ef12221837451dc183649e16e095862a2b348504cc8a598c8ea44`, unchanged.
- `origin/gh-pages` untouched at `081c9b94`.

## 2. Pins and do-not-touch trees

- Permanent pins unchanged: `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`.
- Do-not-touch trees unchanged (equal to kit base `0e7b6eed`): `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`, `src/runtime` `e5ee2ed5`, `src/editor` `c1000f93`.
- `tools/play-stage/`: only `camera-touch.ts` and `page.ts` changed (`0c5d976b` -> `74057837`).

## 3. Gates on `0b1b947d`

- `npm ci`: exit 0.
- `npm run green` (TMPDIR under the workspace): exit 0; **1537 tests, 1537 pass, 0 fail**, 0 cancelled/skipped/todo; `check:floor OK (pass 1537, floor 1537)`; depcruise 0 violations (202 modules, 572 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0`; 0 TMPDIR leftovers.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `checks-box-paths.test.ts` 7/7, `m1-1o-toybox-play-units.test.ts` 4/4, `m1-1k-radial.test.ts` 5/5.
- b2s smoke on Google Chrome 157: port 4241 **37 ok, 0 FAIL, SMOKE PASS**; port 4242 **37 ok, 0 FAIL, SMOKE PASS**; port 4243 **37 ok, 0 FAIL, SMOKE PASS**.

## 4. Live headless Chrome touch (390x844 and 360x800, DPR 3, Maker built from `0b1b947d`)

0 console errors and 0 page errors in every flow.

- **Dock (Demo and Blank):** `Paint · Erase · Events · More`, each with its `data-tone` and one `.toy-ico`; 4 x 90 px at 390 (x 6..384) and 4 x 82.5 px at 360 (x 6..354), 56 px tall; no overlap; scroll width equals viewport. Pills 44x44; Play pill `aria-label="Test"`.
- **Themes:** Light and Dark repaint dock label ink with the toy tokens (`--toy-rim` `#ffffff` / `#3e4656`); Device with a dark colour scheme (`device/system`) resolves the dark toy palette and dock gradients.
- **Radial:** object wedges (`Move`, `Blocks`, `Details`, `Remove`), unit wedges (5) and tile wedges (`Object`, `Unit`) carry `data-tone` and `.toy-ico`, 58x58. The `House Red` hub is a white pill (`rgb(255,255,255)`, ink `rgb(18,20,26)`), legible.
- **Badges:** the `Effects` studio card in `More` has a `more` `.toy-badge` 40x40 outer; `Add here` rows `Your team start` / `NPC` / `Enemy` keep `btn ghost place-row`, 48 px tall, with `ok` / `events` / `erase` badges 40x40 outer.
- **Demo Test (P0-1):** `#board` backing `390x664` / `360x620`. On open the whole 6x9 map is framed. Pixel check: all **7/7** units drawn, non-grass share per unit cell 26.5-95.3% at 390 and 19.7-97.3% at 360, against 3.1-6.4% for empty grass cells. `Recentre` after a pan restores the opening frame (360: 0 px differ; 390: 2304 px differ only in a thin band over the Crate square, its idle animation). `Back to maker` returns to the Maker with the 4-slot dock.
- **Blank Test:** Blank Empty project with Guard (NPC, 5,7), Bandit (Enemy, 8,9) and Hero (on team, Your team start, 7,11). On open all 3 placed units are drawn inside the viewport at both sizes. Pans in two directions moved units off-screen; each `Recentre` restored the opening positions (within about 1 CSS px; leftover pixel diffs of 0-3888 px sit only on unit squares from idle animation). `Back to maker` returns cleanly.

## 5. Non-blocking notes

- New Blank units have no picture, so Test draws them as plain coloured placeholder squares; visible and framed, not part of this step.

## 6. Verdict

`PASS`. Refs, parents, merge content, pins, do-not-touch trees, gates, smokes and the live touch pass all match the reviewed branch; no regressions found.
