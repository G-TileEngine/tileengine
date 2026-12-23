# Step M1-1n r1 — Independent QA Branch Review

**Verdict:** `OK TO OPEN PR & MERGE`
**Date:** 2026-12-23 (Europe/London)
**Branch:** `step/m1-1n-r1-chatA`

## 1. Refs and history

- Fresh anonymous clone under the workspace. `git ls-remote`: `main` `6a13b176fb7a6e3537bcbb249e15f6c677da26eb`, `gh-pages` `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, `step/m1-1n-r1-chatA` `0319e542377d208fade9a5ae7ad28ff3beefff1a`.
- Tip `0319e542`, tree `a3c95bc93d4d403611b32cd7eed4df0519190654` (handback commit, `docs(handback): step M1-1n r1`).
- Code head `0319e542^` = `4a88a708a7466f582df95ee82da14c313ceaf639`, tree `0a090fd6d7bf15109e38d31bc2c88df6718e0bf6` (`feat(maker): step M1-1n r1 tray erase events`).
- 2 commits on top of `origin/main` `6a13b176`; merge-base is `6a13b176`. `6a13b176` is the kit commit, a docs-only child of `534657b8` that adds only `docs/maker/steps/step-m1-1n.md`. `tests/FLOOR` on base: 1528.
- The guide on `main` hashes to `993430d2a2a65e53e5bbee6b36a0b6cce136e52f65e49f2a0a04bf4954f0175e`, identical to the approved locked kit; the branch does not change it.

## 2. Code vs approved kit

- `origin/main..4a88a708` changes exactly the 12 Files-table paths. Blob SHAs 12/12 match the kit: `tests/FLOOR` `04cad1a`, `f1-look-kit.test.ts` `294ddec`, `f4a-tools.test.ts` `46fa713`, `f4b2b-objects-tool.test.ts` `14ecf6a`, `m1-1h-chrome.test.ts` `5a7d7d6`, `m1-1j-drawer.test.ts` `c392eaf`, `m1-1n-tray-erase-events.test.ts` `7b283e1`, `app.css` `adf8f9d`, `chrome.ts` `52fe41e`, `drawer.ts` `9f17489`, `stage.ts` `0e82da2`, `tool-bar.ts` `50d9ed8`.
- The code diff `6a13b176..4a88a708` is byte-identical to the kit's embedded reference diff (`cmp` equal, 638 lines).
- `scripts/step-size.sh 6a13b176` on the code head: `step-size: 349 changed lines (+304 -45) against 6a13b176: 150-400: normal`.
- Permanent pins unchanged on the tip: `tools/art-bake/body.ts` blob `4977e22c`; `src/types/core-types.ts` sha256 `897d51db`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4` (4/4 OK); `.dependency-cruiser.cjs` blob `6fa4688e`; `package.json` sha256 `577a9e44`; `scripts/check-law.sh` sha256 `2f133fa9`.
- Do-not-touch trees unchanged (tip equals main): `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`, `tools/play-stage` `0c5d976b`, `src/runtime` `e5ee2ed5`, `src/editor` `c1000f93`.

## 3. Handback commit

- `4a88a708..0319e542` adds exactly the 3-file set the kit specifies: `handback/step-m1-1n/r1/HANDBACK.md` (`c8834d1`), `changed-files.txt` (`4d18f3e`), `stat.txt` (`e407d44`).
- `changed-files.txt` equals `git diff --name-status 6a13b176 4a88a708`; `stat.txt` equals `git diff --stat 6a13b176 4a88a708` (12 files, +304 -45). The handback carries no separate patch file; the kit did not ask for one.
- `HANDBACK.md` quotes the code head `4a88a708` and tree `0a090fd6`, base `6a13b176`, green 1533/0 with FLOOR 1533, step-size 349, tools tsc 0, b2s smoke lines, the pin lines, and a Helpers & self-review section. It explains that the handback commit cannot store its own sha. Cited line numbers check out (for example `drawer.ts` 73/78, `stage.ts` 541, `app.css` 195); `eraseStrip` is at `tool-bar.ts` 101 and `eventTail` at `stage.ts` 241, one and six lines off the cited lines. Cosmetic only.
- Box paths: `node tools/checks/box-paths.ts` on the handback files prints `box-paths PASS`; `handback-paths.py handback/step-m1-1n` prints `handback paths: 0 hits`. A raw grep for those prefixes as absolute paths finds 0 hits; the only substring match is a repo-relative maker source file name.

## 4. Gates on tip `0319e542`

- `npm ci`: exit 0.
- `npm run green` (TMPDIR under the workspace): exit 0; **1533 tests, 1533 pass, 0 fail**, 0 cancelled/skipped/todo; `check:floor OK (pass 1533, floor 1533)`; depcruise 0 violations (202 modules, 572 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0 (base 6a13b176)`; 0 leftovers.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `checks-box-paths.test.ts`: 7/7 pass. `m1-1n-tray-erase-events.test.ts`: 5/5 pass. Working tree clean afterwards.
- b2s smoke on Google Chrome 157: port 4201 **37 ok, 0 FAIL, SMOKE PASS**; port 4202 **37 ok, 0 FAIL, SMOKE PASS**; port 4203 **37 ok, 0 FAIL, SMOKE PASS**; 0 leftovers.

## 5. Live headless Chrome touch (built Maker from `0319e542`, 390x844 and 360x800, DPR 3)

**66/66 PASS (33 per viewport), 0 console/page errors.**

- Dock `Paint · Erase · Events · More`, even columns `90px` x4 at 390 (last right 384) and `82.5px` x4 at 360 (last right 354), 56 px tall, no overlap or overflow; same on Blank.
- Paint tray: opens expanded with Minimize (48x48); Minimize gives the 68 px strip on the dock top; Expand reopens; picking `Wall block` auto-minimizes with pill `Wall block`; a canvas tap while expanded paints and minimizes; collapsed painting and Undo/Redo work; fresh open is expanded; the same `.grid` node is kept throughout.
- Objects tray (tile radial, Object): expanded with Minimize, no link chips; Minimize/Expand; art pick auto-minimizes; same `.grid` node across toggles; placement works while collapsed.
- Events tray: Minimize then pill expand keeps the same `.grid` node; Door pick auto-minimizes; on the one-stage Demo Stairs/Door/Gate are disabled.
- Erase: strip with `Done` 74x48; clears wall (1,2) to Floor, removes the whole House from (4,6), leaves units (7 -> 7, NPC stays); Undo restores the House; Done closes the strip.
- Combined erase: on Stage 2, cell (4,2) with wall-block + prop + Door: one Erase tap gives Floor with no prop; **one Undo** restores wall + prop + link together; Redo re-erases.
- Events: Door on (4,2) opens `Door goes to`; placed link shows dashed `.cell.ev` while Events is open, gone when closed; Undo/Redo work; tapping the link shows `Door to Demo stage · Tile 4,2` with `Autosave here` and `Remove link`. `Add here` shows only Your team start, NPC, Enemy, Close.
- Blank: Paint swatches Floor, Water, Wall block; painting Wall block while collapsed; Erase back to Floor.

## 6. Non-blocking notes

- Collapsed Objects strip pill shows the stored art label (`house-red-32`), as noted in the kit.
- Two handback line citations are slightly off (see section 3).

## 7. Verdict

`OK TO OPEN PR & MERGE` for tip `0319e542377d208fade9a5ae7ad28ff3beefff1a`.
