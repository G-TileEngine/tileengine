# Step M1-1o r1 — Independent QA Branch Review

**Verdict:** `OK TO OPEN PR & MERGE`
**Date:** 2026-12-23 (Europe/London)
**Branch:** `step/m1-1o-r1-chatA`

## 1. Refs and history

- Fresh anonymous clone under the workspace. `git ls-remote`: `main` `c0b039b9a5eee1d01845f7b244d2ad5ddde1b2a1`, `gh-pages` `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, `step/m1-1o-r1-chatA` `9338599edada4e2ca90a0c16af680019e99c2407`.
- Tip `9338599e`, tree `57228325408105a227a103f325630c0ac1f1b354` (handback commit, `docs(handback): step M1-1o r1`).
- Code head `9338599e^` = `2693b6e392eeb5bc46adcfdecc48ad2c2db4da60`, tree `5e00728ae885330bf9202e258c83e59a6a7925ae` (`feat(maker): step M1-1o r1 toy-box skin`), parent `0e7b6eed`.
- 2 commits on top of `0e7b6eed5703ba316a37f1fb7d4f7f30d5d328ab`: the code commit, then the handback commit. `git merge-base origin/main origin/step/m1-1o-r1-chatA` = `0e7b6eed`.
- `0e7b6eed` is the kit commit (adds only `docs/maker/steps/step-m1-1o.md`), child of `9ebd5790`. `tests/FLOOR` on base: 1533.
- `origin/main` `c0b039b9` is one docs-only child on top of `0e7b6eed`: it adds only `docs/maker/master-plan-2026-12-23.md`, with zero overlap with the 12 M1-1o files or the handback set.
- The guide on `0e7b6eed` hashes to `1c0f9f206b1ef12221837451dc183649e16e095862a2b348504cc8a598c8ea44`, identical to the approved locked kit; the branch does not change `docs/`.
- `origin/gh-pages` untouched at `081c9b94`.

## 2. Code vs approved kit

- `0e7b6eed..2693b6e3` changes exactly the 12 Files-table paths. Blob SHAs 12/12 match the kit: `tests/FLOOR` `07b0f42`, `m1-1k-radial.test.ts` `524775a`, `m1-1o-toybox-play-units.test.ts` `3953f34`, `app.css` `5907499`, `chrome.ts` `8137adf`, `radial.ts` `8d32e86`, `stage-sheets.ts` `00607a1`, `tokens.css` `cfab23e`, `tool-bar.ts` `160bfc4`, `toy-icons.ts` `7960199`, `camera-touch.ts` `88883ec`, `page.ts` `98fccac`.
- The code diff is byte-identical to the kit's embedded reference diff (`cmp` equal, 431 lines each). The kit review's approved trial tree was cut from `9ebd5790`; the code tree here also contains the kit guide, so the tree SHAs differ by design while the content diff is the same.
- `scripts/step-size.sh 0e7b6eed`: `step-size: 254 changed lines (+240 -14) against 0e7b6eed: 150-400: normal` (exit 0).
- Permanent pins unchanged on the tip: `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`.
- Do-not-touch trees unchanged (tip equals `0e7b6eed`): `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`, `src/runtime` `e5ee2ed5`, `src/editor` `c1000f93`; b2s folder `f39f521d` unchanged.
- `tools/play-stage/`: only `camera-touch.ts` and `page.ts` changed (`0c5d976b` -> `74057837`).

## 3. Handback commit

- `2693b6e3..9338599e` adds exactly the 3-file set: `handback/step-m1-1o/r1/HANDBACK.md` (69 lines), `changed-files.txt` (12 lines), `stat.txt` (13 lines).
- `changed-files.txt` equals `git diff --name-status 0e7b6eed 2693b6e3`; `stat.txt` equals `git diff --stat 0e7b6eed 2693b6e3` (12 files, +240 -14).
- `HANDBACK.md` quotes the code head `2693b6e3`, tree `5e00728a`, base `0e7b6eed`, guide sha, green 1537/0 with FLOOR 1537, check:diff 0, step-size 254, tools tsc 0, b2s smoke (37 ok, SMOKE PASS), pin lines, the new test sha256 `fe9901e0…5153` (matches), and a Helpers & self-review section. It explains why the code tree differs from the EA trial tree.
- Cited line refs check out: `camera-touch.ts` 11 (`backingOf`), 20 (`centreTarget`); `page.ts` 44 (`band` uses `backingOf`), 58 (`seatKey`), 83 (`recentre`); `chrome.ts` 29 (dock `data-tone` after `aria-pressed`), 45 (pill `aria-label`); `radial.ts` 42 (`<span>` label); `tool-bar.ts` 89 (`toyBadge`); `stage-sheets.ts` 9 (`btn ghost place-row`); `app.css` 203 (press dip), 213 (hub pill); `home.ts` 55, 95, 280.
- Box paths: `node tools/checks/box-paths.ts` on the handback files prints `box-paths PASS`; `handback-paths.py handback/step-m1-1o` prints `handback paths: 0 hits`; raw grep for absolute box prefixes: 0 hits.

## 4. Gates on tip `9338599e`

- `npm ci`: exit 0.
- `npm run green` (TMPDIR under the workspace): exit 0; **1537 tests, 1537 pass, 0 fail**, 0 cancelled/skipped/todo; `check:floor OK (pass 1537, floor 1537)`; depcruise 0 violations (202 modules, 572 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0 (base 0e7b6eed)`; 0 TMPDIR leftovers. `tests/FLOOR` = 1537.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `checks-box-paths.test.ts` 7/7, `m1-1o-toybox-play-units.test.ts` 4/4, `m1-1k-radial.test.ts` 5/5.
- b2s smoke on Google Chrome: port 4231 **37 ok, 0 FAIL, SMOKE PASS**; port 4232 **37 ok, 0 FAIL, SMOKE PASS**; port 4233 **37 ok, 0 FAIL, SMOKE PASS**.

## 5. Live headless Chrome touch (390x844 and 360x800, DPR 3, Maker built from `9338599e`)

0 console errors and 0 page errors in every flow.

- **Dock (Demo and Blank):** `Paint · Erase · Events · More`, each with its `data-tone` and one `.toy-ico`; 4 x 90 px at 390 (x 6..384) and 4 x 82.5 px at 360 (x 6..354), 56 px tall; no overlap; scroll width equals viewport. Pills 44x44; Play pill `aria-label="Test"`.
- **Themes:** Light and Dark repaint the dock gradients and label ink with the toy tokens (`--toy-rim` `#ffffff` / `#3e4656`); Device with a dark colour scheme (`data-appearance="system"`) resolves the dark toy palette.
- **Radial:** object wedges (`Move`, `Blocks`, `Details`, `Remove`), unit wedges (`What do they do?`, `Move`, `Details`, `Test`, `Remove`) and tile wedges (`Object`, `Unit`) carry `data-tone` and `.toy-ico`, 58x58. `House Red` hub is a white pill (`rgb(255,255,255)`, ink `rgb(18,20,26)`), legible.
- **More / Add here:** the `Effects` studio card has a `more` `.toy-badge` 40x40 outer; `Add here` rows `Your team start` / `NPC` / `Enemy` keep `btn ghost place-row`, 48 px tall, badges `ok` / `events` / `erase` 40x40 outer.
- **Demo Test (P0-1):** `#board` backing `390x664` / `360x620`. On open the whole 6x9 map is framed. All **7/7** units are inside the board and drawn: non-grass pixel share per unit cell 26-95% at 390 and 20-97% at 360, against 3-6% for empty grass cells. `Recentre` after a pan restores the opening frame (390: 0 px differ; 360: 2304 px differ only in a thin band over the Crate square, its idle animation). `Back to maker` returns to the Maker with the 4-slot dock.
- **Blank Test:** Blank Empty project with Guard (NPC, 5,7), Bandit (Enemy, 8,9) and Hero (on team, Your team start, 7,11). On open all 3 placed units are drawn (about 45-48 CSS px) inside the viewport at both sizes. Pans in two directions moved them; each `Recentre` restored the opening positions (360 first `Recentre`: 0 px differ; other restores differ only by 1296-3888 px on the unit squares from idle animation). `Back to maker` returns cleanly.

## 6. Non-blocking notes

- New Blank units have no picture, so Test draws them as plain coloured placeholder squares; visible and framed, not part of this step.
- The first combined script run did not enter Blank Test because a settings sheet from the Device-theme check stayed open; rerunning Blank Test in a clean flow entered Test normally at both sizes. Test-script issue, not a product defect.
- Cosmetic indentation nit in `chrome.ts` and `radial.ts` (8 spaces), as noted in the kit review.

## 7. Verdict

`OK TO OPEN PR & MERGE`. Refs, history, kit match (byte-identical diff, 12/12 blobs), step size, handback, pins, do-not-touch trees, gates, smokes and the live touch pass (including P0-1 on Demo and Blank) all pass; no must-fixes. Merge still needs the CEO's typed OK.
