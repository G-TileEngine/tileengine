# Phase 1b Maker Step U-1a r1 Kit Review: Units List, Bottom Toast, Unit Sheet Home & Tabs, Stats Inline Reset

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/u-1a-r1-chatA`
- **Base:** `origin/main` `42ec10763c51d5d2c81cdeed61d4363075c0a3ec` (`FLOOR 1605`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`. Both unchanged at the end of the review.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `step-u-1a.md: OK`, `paste-chatA.txt: OK`.
- `step-u-1a.md`: `578` lines, sha256 `990137f5209dfad97662b9db7fc2361ea7eab99632d5d8c07065ad26b1a1b6d1`. The top-level copy `step-u-1a.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `41b3ccec432b3795d78ac5dbb27c05f155a078749bfba84dfe00fdedacae3f2f`.
- `SHA256SUMS`: sha256 `9bc6d11b774ee1c19f637cce7e1b0c2db7defc85e27a13e5cc329b4ffbb8b2fa`.
- The paste names branch `step/u-1a-r1-chatA`, base `42ec10763c51d5d2c81cdeed61d4363075c0a3ec`, guide `578` lines and sha256 `990137f5...`, hand-back `handback/step-u-1a/r1/HANDBACK.md`, trial `341` (`+304 -37`), and `FLOOR 1609`. These match the guide. No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the kit folder gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10).
- CEO attributions: the only CEO mention is the standing rule "nothing public without CEO SEND via CoS". No design detail is attributed to the CEO.
- Deferrals are stated cleanly: Preview-on-stage card and read-only Art tab to `U-1b`; Abilities tab cards, bottom Add and picker Search to `U-2a`; Ability details, Reach pills, `7x7` grid and full-bleed effect preview to `U-3`.
- `node tools/checks/kit-presend.ts` without and with `--ui` (built Maker page): both exit `0`, `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `42ec10763c51d5d2c81cdeed61d4363075c0a3ec` and `origin/gh-pages` is `f025993bfbbb79732a59f7640b80066b013115e5`. The trial was applied on `42ec1076`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`499` lines) applies cleanly with `git apply` on `42ec1076`.
- **Trial tree:** `722480efe1eacb79477ac69d2d949f3b3d4d53f8` (exact match).
- **Step size:** `step-size: 341 changed lines (+304 -37)`, inside the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 6 files in the Files table.
- **Files table, 6/6 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `tests/FLOOR` | M | `f1c7d2b9800105fbdbb9efd666d3331b84fec34d` | `bc53f50fc41001b15824b185907439c81465770d` | 1 |
| `tests/editor/u1a-unit-sheet.test.ts` | A | (new) | `11822d6828884290c5e27beff5ea877766a8ce33` | 103 |
| `tools/maker/app.css` | M | `7b2af432b976a92a8dd4464c7ef6fc747c72f82b` | `d7af626ec66a826075dbb996e2bf6a3d8983616b` | 234 |
| `tools/maker/home.ts` | M | `60441c4d9f38cf9db4b087d8c3852fd8af11663a` | `699dc8f78f4c0a5eaeeca0daf20b9c4ffb30ae6b` | 802 |
| `tools/maker/studio.ts` | M | `53ad68f0ec06a4eeda447a366197c4c56d3ed896` | `598139b390291790c5679eceab524a818b2c9fa9` | 90 |
| `tools/maker/units.ts` | M | `c64dde4fb52ab7bad7e7364bacf999a1f55e02cd` | `b5285ab34af47bac607d62ec17b92fb033a9408a` | 291 |

- `tests/FLOOR` reads `1609`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Out-of-scope paths:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/` and `package.json` all `0` diff.

## 3. Code and Build-Law Audit

- Units list: each card container carries `data-act="u:open:<id>"` alongside the inner `card-hit` button, so the thumbnail and card padding open the Unit editor. No chevron and no "Tap card to edit". The `•••` menu renders `Edit` above `Delete` above `Close`.
- Added lines contain no literal `⋯` or `▶`, no `"Coming soon"`, no `kind ===`, no raw colours (new CSS uses tokens only), and no `setTimeout`, `setInterval`, `requestAnimationFrame` or `Math.random()`. The Test button's play triangle is the existing SVG `icon("play")`, not a literal glyph.
- Unit sheet: `unitPage` returns one `studioShell("unit", ...)`, plus the rename and role dialogs, which are plain `.sheet` dialogs, not `.sheet.studio`. Tabs are `Abilities` (default on `openUnit`) and `Stats`; there is no Art tab.
- Stats rows: label, live value, slider, and either a `Default` tag or an inline `↺` reset (`u:reset:<key>`). The live slider path swaps the `Default` tag for the `↺` button in place. Edits, resets and deletes record through `MakerCommand` (`recordEdit`, `undoEdit`, `redoEdit`, bounded by `MAX_UNDO`). Undo of an edit on a still-existing unit keeps `mode === "edit"`, so the sheet stays open.
- Toast: `.toast` gains `pointer-events: auto` and the sheet shadow; it stays bottom-anchored with the existing `above` rule while the Unit sheet is open. Swipe dismissal now also fires on `pointerup` through `toastSwipeDismiss` (threshold `28`) and removes the toast with `syncToast()`.
- Scroll: `captureStudioScroll` / `restoreStudioScroll` run around `mount()`, keyed by `data-studio`, `data-unit` and `data-tab`.
- No `U-1b`, `U-2a` or `U-3` scope creep.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1609` tests, `1609` pass, `0` fail, `0` skipped, `check:floor OK (pass 1609, floor 1609)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `node --test tests/editor/u1a-unit-sheet.test.ts`: `4/4` pass. Related editor files: `units` `4/4`, `ability-panel` `2/2`, `add-ability` `10/10`, `maker-law` `1/1`, `checkpoint` `3/3`. The five files u1a + units + ability-panel + add-ability + maker-law together give `21/21`. The reported `26/26` targeted count was not reproduced as a named set; every related file passes and the full suite is `1609/1609`.
- `3x` b2s smoke, sequential, ports `6251`, `6252`, `6253`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 5. Live Headless Chrome (touch on, built Maker from the trial)

Viewports `360x800@3`, `360x800@1`, `390x844@3`. Demo project, More, Units. Results were the same on all three viewports unless noted.

- **Units list:** `7` whole-card rows. No chevron path, no "Tap card to edit", no literal `⋯`/`▶`.
- **`•••` menu:** opens a sheet titled with the unit name, with `Edit`, `Delete`, `Close` in that order. The Unit sheet is not opened (`0`). Tapping `Edit` opens the Unit sheet (`1` sheet, `0` nested).
- **Whole-card tap:** tapping the thumbnail opens the Unit sheet. Tapping the card's own padding (target is the `div.card`, not the inner button) also opens it. Tapping the empty area of the row opens it.
- **Unit sheet:** `document.querySelectorAll('.sheet.studio .sheet.studio').length === 0`, one `section.sheet.studio`. Tabs `Abilities:true`, `Stats:false` on open. No `"Coming soon"`, no Art tab.
- **Stats edit:** Health `9` to `11` shows the `↺` reset (`48.0x44.0`) and the bottom `Changed · Undo` toast (`toast above`). Toast box `[16, 708, 344, 784]` in an `800` tall viewport and `[16, 752, 374, 828]` in an `844` tall viewport, so it sits at the bottom. `pointer-events: auto`, shadow present. Undo button `74.6x48.0`.
- **Reset and Undo:** `↺` resets Health to `9`, hides itself, shows `Default`, and shows the toast. Tapping toast `Undo` restores Health `11` with the reset button, keeps the Unit sheet open, and stays on the Stats tab.
- **Swipe:** a right swipe of about `80` px dismisses the toast and keeps the edited value and the open sheet. A left swipe of about `60` px and an upward swipe of `50` px also dismiss it. A `10` px swipe leaves it. A plain tap on the toast text leaves it and changes nothing.
- **Scroll preservation:** at full height the Stats body does not overflow. With the viewport shortened to `420` px tall, `.studio-body > .body` scrolls (`558/335`, and `502/335` at `390` wide). Scrolled to the bottom (`223`, or `167` at `390`), an Attack slider edit, the Attack reset and toast Undo all keep `scrollTop` (`223` / `223` / `223`, and `167` / `167` / `167`). Switching tabs returns to the top, as the guide says.
- **Buttons:** every visible, hittable button on the Units list, the `•••` menu, the Abilities tab and the Stats tab with the toast open is at least `44.0x44.0` CSS px (smallest: Back `160.8x44.0`, `↺` `48.0x44.0`). `0` pairwise overlap among visible buttons, `0` horizontal overflow. Cards are `328x98` at `360` and `358x98` at `390`.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on all three viewports.
- **Screenshots inspected:** Units list, `•••` menu, Abilities tab, Stats tab with `↺` and the bottom toast, at `360x800@3`, `360x800@1` and `390x844@3`. Calm r62 Maker look, single sheet, no double frame, no clipping or overlap.

## 6. Non-blocking Notes

- Redo (`u:redo`) is wired and covered by the unit test, but no Redo control is shown in the Maker UI, and the toast offers only `Undo`. After one toast `Undo` the toast closes, so a second Undo is not reachable from the toast. Not required by the U-1a scope.
- The Abilities tab still shows the existing "Add ability" and Test controls. Restyling that tab belongs to `U-2a`.

## 7. Sign-off

**Verdict: `OK TO SEND`.** The lock, trial tree `722480ef`, 6/6 blobs, size `341`, pins and scope match. Gates are `1609/1609` with `FLOOR 1609`, and three sequential smokes pass. Every U-1a flow passed live on all three touch viewports. The kit may go to the builder on branch `step/u-1a-r1-chatA`.
