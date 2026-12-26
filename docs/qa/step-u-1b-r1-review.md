# Phase 1b Maker Step U-1b r1 Branch Review: Preview-on-stage Card & Read-only Art Tab

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `step/u-1b-r1-chatA`
- **Tip:** `707f63ddcc1a15ca3639a42e47c3f2ee8d3a3848`, tree `d20a3d3d8ad24e7fec0eff0e869239bd0081c155`
- **Code head:** `d3c6ef17743e211861e34c134e014629e68cf789`, tree `95663cc747b7c6ace2a6214338e965f2587317fa`
- **Base:** `origin/main` `066e1be3445101d30f439dc651b12491a8adcb47` (U-1b r1 kit commit). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Git, Mergeability, Blobs, Size, Pins

- Tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) match the reported values. The code head's parent is `066e1be3`. Merge-base of `origin/main` and the tip is `066e1be3`.
- Both branch commits are authored and committed by `G-TileEngine@users.noreply.github.com`. The range has `0` merge commits.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with no conflicts. The merge tree is `d20a3d3d8ad24e7fec0eff0e869239bd0081c155`, the same as the tip tree.
- The tip adds only the 3 hand-back files on top of the code head. From `origin/main` to the code head, the only changes are the 5 Files-table files.
- `docs/maker/steps/step-u-1b.md` on `origin/main` is `356` lines, sha256 `90c26f58aa729d95653898675f897f2295cde4f3a7d45e12af45592707e03f9a`, byte-identical to the locked kit guide.
- **5/5 Files-table blobs match the locked U-1b r1 kit review:**

| File | Branch blob |
|---|---|
| `tests/FLOOR` | `9e8e0f451d44d01535e304511decfecffc543136` |
| `tests/editor/u1a-unit-sheet.test.ts` | `f2196dfded7d73c32f318055afa9128b12d067dd` |
| `tests/editor/u1b-unit-art-preview.test.ts` | `ff0eeb494712b41b3432215c2ff686f3d3c2319b` |
| `tools/maker/app.css` | `99bd4d1f695aa22ef33a6d9b00d74f67d57f0dbe` |
| `tools/maker/units.ts` | `12a2b9112db6a5600483cc2c5ad74e008555575d` |

- **Step size:** `step-size: 211 changed lines (+202 -9)` against `066e1be3`, inside the `350` target and the `400` cap. `tests/FLOOR` is `1612`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched paths:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/`, `docs/` and `package.json` all `0` diff from `origin/main` to the tip.
- Locked kit review `step-u-1b-r1-kit-review.md` untouched, mode `444`, sha256 `89437c17d2b547cb6daebc846efb3b3fad03881ad0bfbdd7c2cfdea21719e543`. The copy committed on `origin/main` has the same sha256.

## 2. Hand-back Audit

- `handback/step-u-1b/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts` on that folder: `box-paths PASS`. Raw grep: `0` hits. `handback-paths.py handback/step-u-1b`: `handback paths: 0 hits`.
- `node tools/checks/qa-verify.ts pr --branch origin/step/u-1b-r1-chatA --base 066e1be3445101d30f439dc651b12491a8adcb47 --guide docs/maker/steps/step-u-1b.md --skip-green`: exit `0`, `qa-verify PASS`.
- Claims checked against the branch:
  - Guide sha256 `90c26f58...` and `356` lines: match.
  - Base `066e1be3`, its parent `0976690f`, code head `d3c6ef17`, code tree `95663cc7`: match. The kit commit adds only the guide (`356`) and the kit review (`88`), `444` lines.
  - `changed-files.txt` and `stat.txt` match `git diff` from the kit commit to the code head (`5` files, `+202 -9`).
  - Shipped sha256 values match: `tests/editor/u1b-unit-art-preview.test.ts` `e2476e4016eae2bdc76e5c1e0737729d6acfbfea2414209ea7acadc319bda4d9`; `tools/maker/units.ts` `32f6769fb4e4bddb122aef4c96826b45625c910d7cdd94c8ea75f26ebfb207b5`.
  - The five blobs quoted in the hand-back match the Files table.
  - Step size against the kit commit is `211 (+202 -9)`. Against `0976690f` it is `655 (+646 -9)`, exit `1`, and the extra `444` lines are the two kit docs. That explanation is correct.
  - Green `1612/1612`, `FLOOR 1612`, `7/7` for the U-1a and U-1b files, and the new file has `3` tests: match this review.
  - Line references match: `NO_SPRITE` at `tools/maker/units.ts:127`; `FLOOR_TYPE` at `tools/maker/units.ts:128`; the Art tab button at `tools/maker/units.ts:230`; the preview placed between the header and the tabs at `tools/maker/units.ts:233`; the tab switch at `tools/maker/units.ts:282`, before the read-only guard at `tools/maker/units.ts:292`; `home.ts:54`, `home.ts:303` (`saveStage`) and `grid-patch.ts:105` (`patchStage`) point at the named code; `chrome.ts:44` sets the Play label to `Test`.
  - Pins and `gh-pages` `f025993b` match.
- CEO mention: only the standing rule that Chief Of Staff publishes after the CEO's typed OK. No false design attribution.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1612` tests, `1612` pass, `0` fail, `0` skipped, `check:floor OK (pass 1612, floor 1612)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base 066e1be3)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `u1a-unit-sheet.test.ts` + `u1b-unit-art-preview.test.ts`: `7/7` pass. With `units`, `ability-panel`, `add-ability`, `maker-law` and `checkpoint`: `27/27` pass.
- `3x` b2s smoke, sequential, ports `6291`, `6292`, `6293`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. Live Headless Chrome (touch on, Maker built from tip `707f63dd`)

Viewports `360x800@3`, `360x800@1`, `390x844@3`. New project, Demo, menu, Units. Results were the same on all three viewports unless noted.

- **Units list:** `7` whole-card rows. Tapping the Knight thumbnail opens the Unit sheet.
- **Knight (linked sprite) home:** Preview-on-stage card visible above the tabs with `Abilities` selected. Swatch `92x92` with the floor picture (decoded `512x1056`) and the Knight sprite (source `144x240`, drawn `42.0x56.0`), both `image-rendering: pixelated`. Text `PREVIEW ON STAGE / Knight / On your team / Starts on your team's start tiles.`. No `<img>`, no `null`/`undefined` text.
- **Tabs:** `Abilities`, `Stats`, `Art`. Each `93.3x48.0` at `360` and `103.3x48.0` at `390`. `0` overlap, `0` horizontal overflow.
- **Knight Art tab:** enlarged swatch `152x152`, sprite drawn `67.2x89.6`, pixelated. Metadata `Sprite: knight-32`, `Linked asset: asset_341db3a88e232227`, `36×48 px · 4×5 frames`. `0` buttons in the Art panel, no `"Coming soon"`.
- **Crate (`sprite: null`) home:** preview card shows the default `thumb("units")` token on the floor swatch, pixelated. Text `Crate / Stage NPC / Not on your team, so it starts as a stage NPC.`. No `null`, no `undefined`, no broken image.
- **Crate Art tab:** enlarged fallback token on the floor swatch and `No custom sprite linked — using default token`. `0` buttons, no `null`/`undefined`, no broken image.
- **Single sheet:** one `section.sheet.studio`, `0` nested, on every tab.
- **U-1a kept:** Health `9` to `11` shows the `↺` reset (`48.0x44.0`) and the bottom `Changed · Undo` toast (`toast above`, box bottom `784` of `800`, and `828` of `844`; `pointer-events: auto`). Undo button `74.6x48.0`. Toast `Undo` restores Health `9`, keeps the sheet open and stays on Stats. A right swipe of about `80` px dismisses the toast, keeps Health `12` and the open sheet. `↺` resets Health to `9` and shows the toast again.
- **Scroll preservation:** viewport shortened to `420` px tall, toast closed, Stats scrolled to the bottom (`376` at `360`, `320` at `390`). An Attack edit, the Attack reset and toast `Undo` all keep `scrollTop` (`376` / `376` / `376`, and `320` / `320` / `320`); Undo restored Attack `2`. Switching to Art returns to the top, as the guide says.
- **Buttons:** every visible, hittable button on the Units list, the Abilities, Stats and Art tabs, and Stats with the toast open is at least `44.0x44.0` CSS px. `0` pairwise overlap, `0` buttons outside the viewport, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on all three viewports.
- **Screenshots inspected:** Knight home, Knight Art, Knight Stats with the toast, Crate home and Crate Art, across `360x800@3`, `360x800@1` and `390x844@3`. Crisp pixelated sprite and floor, calm fallback token, calm r62 Maker look, single sheet, no clipping or overlap.

## 5. Non-blocking Notes

- The hand-back records Node `v22.24.0` on the builder machine. This review ran Node `v24.24.0`. The gates passed here either way.
- The hand-back says `npm ci` was not re-run on the builder because `node_modules` was already installed. This review ran `npm ci` fresh.
- The hand-back says its smoke used Chromium through Playwright because `google-chrome` was not on its PATH. This review ran the smoke with `google-chrome`; all three runs passed.
- As in the kit review: while the toast is open the sheet gets extra bottom padding. If Stats was scrolled to the very bottom while the toast was showing, toast `Undo` removes that padding and the browser clamps `scrollTop` to the new bottom. This is the existing U-1a toast padding rule, not a U-1b regression.
- The fallback token for `sprite: null` is the generic units person icon, including for the Crate, as the guide specifies.

## 6. Sign-off

**Verdict: `OK TO OPEN PR & MERGE`.** The branch matches the locked U-1b r1 kit review blob for blob, the hand-back claims check out, `qa-verify pr` passes, the gates are `1612/1612` with `FLOOR 1612`, three sequential smokes pass, and every U-1b flow and the kept U-1a flows passed live on all three touch viewports. Merge still needs the CEO's typed OK naming `707f63dd`.
