# Step S2 r1 (v2) — Independent QA Kit Review

**Verdict:** `OK TO SEND`
**Date:** 2026-12-23 (UTC)
**Reviewer:** QA & Build Guard
**Kit reviewed:** `s2-v2/` (`step-s2.md`, `paste-chatA.txt`, `SHA256SUMS`) and standalone mirror `step-s2-v2.md`
**Target repo guide path:** `docs/maker/steps/step-s2.md`
**Target branch:** `step/s2-r1-chatA`
**Base commit:** `7c8a9d87dd651e60b0976f8e647be5eb6f9420c9` (`FLOOR 1541`; note `origin/main` is at `312c35ccbe00a0a1a5a71e03488620924467ae41`, one docs-only Master Plan r3.2 commit ahead of `7c8a9d87`, which the guide and ChatA paste explicitly handle via `git log -1 --format=%H origin/main -- docs/maker/steps/step-s2.md`; `origin/gh-pages` is untouched at `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`).

---

## 1. Kit Integrity & Prose Check

- **Permissions:** `s2-v2/` is `755`; `step-s2.md`, `paste-chatA.txt`, `SHA256SUMS`, and standalone `step-s2-v2.md` are all `444`.
- **Checksums & line counts (`sha256sum -c SHA256SUMS` OK):**
  - `step-s2.md`: `982` lines, sha256 `14dec2d7cd00b42d2d20d75a010a7ae2c56f815ce9699c28ddf83bee81be9acd` (byte-identical to standalone `step-s2-v2.md`).
  - `paste-chatA.txt`: `10` lines, sha256 `f363901da64663d1216afa5e265d0e8997dfd409c172b9956bdf8e75b7e6869c`.
  - `SHA256SUMS`: `2` lines, sha256 `8528924edffbf2b6fe15a78f564a42f5bb776b8ac04331ce42e7f4b983a6266f`.
- **Box-paths check:** `node tools/checks/box-paths.ts` returned `box-paths PASS` on all 3 kit files; raw grep confirmed 0 leaked box paths (only the standard temp-dir env line and repo paths ending in `home.ts`).
- **Attribution & prose:** `Done means`, 32-file Files table, base SHA, build-law rules, and tests match the embedded diff. CEO attribution is limited to the 2 phone-test bugs and 2 visual polish items actually surfaced by the CEO; 0 false CEO attributions.

---

## 2. Fresh Clone, Trial Apply & Diff Audit

- **Apply:** Embedded reference diff extracted from `step-s2.md` passed `git apply --check` and `git apply` cleanly on `7c8a9d87dd651e60b0976f8e647be5eb6f9420c9`.
- **Tree & size:**
  - Resulting tree SHA: `9059ea1ea319b31a162f2ab9b1e2260783c56fa5` (exact match).
  - Changed files: `32` (30 modified, 2 added: `tools/maker/html.ts`, `tests/tools/s2-sweep-labels-cleanup.test.ts`); **0 blob mismatches** against the Files table.
  - `bash scripts/step-size.sh 7c8a9d87dd651e60b0976f8e647be5eb6f9420c9`: `355 changed lines (+256 -99): 150-400: normal` (under 400 cap).
- **Permanent pins (6/6 untouched, `pins-diff 0`):**
  - `tools/art-bake/body.ts`: blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`
  - `src/types/core-types.ts`: sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`
  - `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`: sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (4/4 OK)
  - `.dependency-cruiser.cjs`: blob `6fa4688e86cd71b71224138fc0c0657755b19780`
  - `package.json`: blob `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e` (0 diff)
  - `scripts/check-law.sh`: blob `31fad1cf8014b953a13f0a8896565da58693d912` (0 diff)
- **Out-of-scope trees:** `tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `tools/export`, `src/runtime`, and `src/art` are completely untouched. Only `src/editor/rules/levels.ts` inside `src/editor/` has the explicitly scoped 1-line P2-4 unused export removal (`curveTotal`).
- **Scope audit:**
  - **P1-5:** `objectArt()` routes all chip labels through `friendlyName()`; zero raw slugs in drawer or collapsed `.tray-min .tray-pill`.
  - **P1-6:** `railHtml()` computes `"Lighting / " + nameOf(lightingOf(manifestOf(host.files), host.stage))` dynamically for rail button `aria-label` and `.rail-panel h2`.
  - **P2-1..P2-4 & P2-6:** Dead CSS (`.test-wrap`, `.btn.soon`), unused exports (`drawerState`, `curveTotal`, `LINK_TYPES`), and unused `book` param in `bot-ability-priority.ts` cleanly removed with 0 live references left; `toolHtml` `host` rightly kept for Events.
  - **P2-7:** `tools/maker/html.ts` escapes all 5 HTML entities (`& < > " '`) with Law 12 compliance; 19 Maker modules import it with 0 stray local `const esc`.
  - **P2-8:** `POINTER_EVENTS` loop in `tools/maker/home.ts` unifies capture (`toastPointer` + `track`) and bubble (`cameraPointer` + `holdPointer`) dispatchers cleanly.
  - **P2-9 part 2:** `tools/play-stage/page.ts:115` verified using `getContext("2d", { willReadFrequently: true })` with 0 JS `gl.readPixels` and 0 per-frame `getImageData`.
  - **CEO Bug 1:** `blockBusyAt` splits unit/link collision from `closedType` wall tiles; Demo `house-1` has `"blocks": true` in both `fixtures/demo.tileproj` and `data/templates/demo.tileproj`; `blockReason` + `placedSheet(..., note)` escapes `note` via `esc(note)` and shows plain-English feedback in Details and on radial tap.
  - **CEO Bug 2:** `toastHtml()` + `syncToast()` inside `u:stat:` early-return path updates `.toast` and calls `forgetMount()` without rebuilding `<input type="range">`.
  - **CEO Visual Polish:** `.map-acts + .stage-row { margin-top: 10px; }` and `.pill-btn.primary .ico { transform: translateX(1.5px); }`.

---

## 3. Automated Gates on Trial Tree

- `npm ci`: PASS (exit 0)
- `npm run green`: **1549 pass, 0 fail** (`tests/FLOOR` = `1549`, `eslint --max-warnings 0 .` 0, `depcruise` 0, `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`, 0 temp-dir leaks).
- `npm run typecheck`: PASS (exit 0, 0 errors).
- `npx tsc -p tools/tsconfig.json --noEmit`: PASS (exit 0, 0 errors).
- Targeted tests: `tests/tools/checks-box-paths.test.ts` (7/7 PASS) + `tests/tools/s2-sweep-labels-cleanup.test.ts` (8/8 PASS) = 15/15 PASS.
- **3x `b2s` smoke** (`handoff/steps/tests/step-f3c-b2s/smoke.mjs`):
  - Port `4291`: **37/37 ok, SMOKE PASS**
  - Port `4292`: **37/37 ok, SMOKE PASS**
  - Port `4293`: **37/37 ok, SMOKE PASS**

---

## 4. Independent Live Headless Chrome Touch Check (`390x844` & `360x800`, DPR 3)

Single local build server from the S2 v2 trial tree; **28/28 PASS, 0 FAIL**, **0 console errors**, **0 page errors**:

- **Demo & Blank S1 preservation:** Demo `48x48` cells, Blank `44x44` cells, `overflow: false` at both widths.
- **P1-5:** Objects drawer shows `["Oak 400","House Red","Oak 417","Moss Crate"]` on Demo & Blank (0 raw slugs); collapsed `.tray-min .tray-pill` shows `"House Red"`.
- **P1-6:** Rail button `aria-label` and `.rail-panel h2` track `"Lighting / Day"` -> `"Lighting / Night"`.
- **P2-8:** Tap cell opens radial (`open=1`), outside tap closes radial (`closed=0`), long-press opens radial (`longPress=1`).
- **P2-9:** Demo Test opens cleanly with `glReads=0` and `imgReads` fixed at `9` load-time calls (0 per-frame `getImageData` across `draws=13->24` at 390 and `12->23` at 360).
- **CEO Bug 1:** Demo `house-1` opens with `"House Red · Blocks the way"` (`aria-pressed="true"`), toggles Off/On cleanly on its closed/wall tile; blocking a unit-occupied 2x1 object closes the radial and surfaces `"Can't block here — a unit is standing on this spot."` inside the Details sheet.
- **CEO Bug 2:** Adjusting `unit_hp` range slider keeps `sameNode=true`, shows `Changed · Undo` toast immediately, and tapping `Undo` restores `9 -> 10 -> 9`.
- **CEO Visual Polish:** `.map-acts + .stage-row` computed `marginTop === "10px"`; `.pill-btn.primary .ico` computed `transform === "matrix(1, 0, 0, 1, 1.5, 0)"`.
