# Phase 1b Maker Step U-2a r1 v2 Kit Review: Abilities Tab Cards, Bottom Add & Restyled Picker with Search on Top

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/u-2a-r1-chatA`
- **Base:** `origin/main` `95d03c66e443390d3a77f998c93deb6a572a9102` (`FLOOR 1612`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`. Both unchanged at the end of the review.
- **Rework of:** v1 kit review `NOT OK` (M1: picker Search left non-matching cards visible and tappable).

## 1. M1 Status: Fixed

- v1 finding: `.card, .choice { display: flex; }` overrode the browser `[hidden] { display: none; }`, so picker cards marked `hidden` stayed visible and tappable.
- v2 adds one CSS rule at the end of `tools/maker/app.css`: `.card[hidden], .ability-add[hidden], .picker-empty[hidden] { display: none; }`. Its specificity beats `.card`, and it is the only CSS change from v1. The picker test gains 2 lines that assert this rule is present in `app.css`.
- The only element that puts `hidden` on a `.card` is the picker card (`button.card.ability-add`), so the rule has no side effect elsewhere.
- Live repro on all 3 viewports (`360x800@3`, `360x800@1`, `390x844@3`): see section 6. Non-matching cards now have `display: none` and no bounding box, and the empty state shows alone.

## 2. Locked Kit Integrity

- v2 kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `step-u-2a.md: OK`, `paste-chatA.txt: OK`.
- `step-u-2a.md`: `604` lines, sha256 `3f187cb4b0d0c1459c1eb917a96909a2563f6d11bb7cebebf258ecd2a95ae924`. The top-level copy `step-u-2a-v2.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `0008fab8e285b7c3f0a5cabe7e14fdd4fde3c442f672668f025c55706630831d`.
- `SHA256SUMS`: sha256 `1a9d517661ee4c6d99fd656e1650fa9e08325ce248c4a50a85b6a847523e25c0`.
- The paste names `U-2a r1 v2`, branch `step/u-2a-r1-chatA`, base `95d03c66e443390d3a77f998c93deb6a572a9102`, guide `604` lines and sha256 `3f187cb4...`, hand-back `handback/step-u-2a/r1/HANDBACK.md`, and `FLOOR 1616`. These match the v2 guide. Every 40-hex reference in the guide and paste is the base or a Files-table blob. FLOOR mentions are only `1612` (base) and `1616` (target). No v1 tree `455af0f8` or v1 guide sha remains.
- Box paths: `node tools/checks/box-paths.ts` on the v2 kit folder and on both files gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10).
- CEO attributions: none.
- `node tools/checks/kit-presend.ts` without and with `--ui` (built Maker page, all 3 viewports): both `kit-presend PASS`.
- **v1 untouched:** v1 kit directory `755`, its 3 files `444`, `sha256sum -c` OK; v1 guide `c899ea7a6141260dd146f17e63779641533ff5e589c55c77e79b7f7b9cbbb7fc`, v1 paste `6316a234382e67bebc003e6b13cd2839e36800a34ffec8d508618e4ff0902c3e`, v1 `SHA256SUMS` `49070c92acbd373de1a4fb3e76320e385fe40f8f212b3401671ccfd802591f26`; top-level v1 `step-u-2a.md` `c899ea7a...`; v1 review `step-u-2a-r1-kit-review.md` `53698da68e687b8c3edccfa224d47b8cdda7b9da6a5765a090d591a191ac4efd`, mode `444`. All v1 files keep their earlier modification times.
- Fresh anonymous clone: `origin/main` is `95d03c66e443390d3a77f998c93deb6a572a9102` and `origin/gh-pages` is `f025993bfbbb79732a59f7640b80066b013115e5`.

## 3. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `95d03c66`.
- **Trial tree:** `d416e4c973db4def05fe5153813f5138a02d6aad` (exact match).
- **Step size:** `step-size: 326 changed lines (+288 -38)`, inside the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 8 files in the Files table.
- **Files table, 8/8 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `tests/FLOOR` | M | `9e8e0f451d44d01535e304511decfecffc543136` | `eff9e161f00715d3eca588184ebb26b2d5dcc19a` | 1 |
| `tests/editor/u2a-abilities-picker.test.ts` | A | (new) | `6e9ab1b45efbbbf1dc2cd5c280b3468c54c698e6` | 113 |
| `tools/maker/ability-panel.ts` | M | `7fcb099576787d3381079e35c10b373fee28cfb9` | `0e42135fc42a10bcad97a7d9c8a4c64dccf495af` | 143 |
| `tools/maker/add-ability.ts` | M | `f024ba09622d2f4a42df434a0a4642ea41305ee0` | `971881da625712f3e8d78e66b1355435011b2b7c` | 94 |
| `tools/maker/app.css` | M | `99bd4d1f695aa22ef33a6d9b00d74f67d57f0dbe` | `6e7ef95b45d1d26038b23587d5d641f15b39d6e3` | 278 |
| `tools/maker/home.ts` | M | `699dc8f78f4c0a5eaeeca0daf20b9c4ffb30ae6b` | `9a3fb9afeb46d91ccaaff39a95f0e4462681be8d` | 826 |
| `tools/maker/studio.ts` | M | `598139b390291790c5679eceab524a818b2c9fa9` | `1ca7ecc83d31cb6735e886ff95c7d160a6526d42` | 108 |
| `tools/maker/units.ts` | M | `12a2b9112db6a5600483cc2c5ad74e008555575d` | `7773e6738d70ab3d31417eaa24337975646dcdc1` | 371 |

- Compared with v1, only `tests/editor/u2a-abilities-picker.test.ts` and `tools/maker/app.css` changed. The other 6 blobs are the same as v1.
- `tests/FLOOR` reads `1616`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Out-of-scope paths:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/` and `package.json` all `0` diff.
- Added lines contain no raw colours, no literal `⋯` or `▶`, and no `setTimeout`, `setInterval` or `requestAnimationFrame`. `"Coming soon"` appears only inside the test's ban assertion.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1616` tests, `1616` pass, `0` fail, `0` skipped, `check:floor OK (pass 1616, floor 1616)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- Targeted: `u2a-abilities-picker` `4/4`, `u1b-unit-art-preview` `3/3`, `u1a-unit-sheet` `4/4`, `units` `4/4`, `ability-panel` `2/2`, `add-ability` `10/10`, `maker-law` `1/1`, `checkpoint` `3/3`.
- `3x` b2s smoke, sequential, ports `6321`, `6322`, `6323`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 5. Live Headless Chrome: M1 Repro (touch on, built Maker from the v2 trial)

Viewports `360x800@3`, `360x800@1`, `390x844@3`. New project, Demo, Create, menu, Units, Knight, `Add ability`. Same result on all three viewports unless noted.

- **Picker open:** one `section.sheet.studio[data-studio="ability-picker"]`, `0` nested. Both cards `display: flex` with boxes (`296.0x84.4` at `360`, `326.0x84.4` at `390`). Empty state `display: none`, bounding box `null`.
- **`zzzzzz`:** typed one character at a time; the field kept focus and the caret advanced 1 to 6. Both `[data-picker-card]` elements: `hidden` true, `getComputedStyle().display === "none"`, `boundingBox() === null`. `.picker-empty` (`No abilities match your search.`) is shown alone (`display: block`, box present). Only the `← Back` button is hittable in the sheet.
- **`LiNe`:** Basic Attack `display: none`, bounding box `null`. Only Line Shot is visible (`display: flex`, `296.0x84.4` at `360`, `326.0x64.0` at `390`, where the name fits on one line). `.picker-empty` `display: none`, bounding box `null`. Focus stayed in the field and the caret advanced 1 to 4.
- **`BASIC`:** Basic Attack visible, Line Shot `display: none` with bounding box `null`. Case-insensitive.
- **Cleared:** both cards back to `display: flex` with boxes; empty state hidden.
- **Pick after clearing:** tapping Line Shot returns to the Unit sheet `Abilities` tab with the new card and the bottom `Changed · Undo` toast (Undo `74.6x48.0`). Toast `Undo` removes it and keeps the Unit sheet open.
- **Remove:** card `×` removes the ability and shows the toast; `Undo` restores it and keeps the sheet open.
- **Pick from a filtered list:** typing `basic` hides the equipped Line Shot and leaves Basic Attack visible; tapping it adds Basic Attack, returns to the Abilities tab and shows the toast.

## 6. Kept Flows, Buttons, Errors, Screenshots

- **U-1a and U-1b kept:** Art tab metadata (`Sprite: knight-32`, `Linked asset: asset_341db3a88e232227`, `36×48 px · 4×5 frames`) with the Preview-on-stage card. Stats Health `9` to `12` shows `↺` (`48.0x44.0`) and the toast.
- **Buttons:** every hittable button on the Knight Abilities tab, the picker (open, `zzzzzz`, `LiNe`), after add with the toast, two cards, and Stats after an edit is at least `44.0x44.0` CSS px (smallest side `44.0`). `0` pairwise overlap, `0` buttons outside the viewport sideways, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on all three viewports.
- **Screenshots inspected:** `zzzzzz` empty state and `LiNe` filtered state at all 3 viewports, plus picker, cleared, added with toast, and two cards. The `zzzzzz` shots show Search, the list heading and `No abilities match your search.` alone, with no cards. The `LiNe` shots show only the Line Shot card. Calm r62 Maker look, no clipping or overlap.

## 7. Non-blocking Notes

- The new test assertion checks that the CSS rule text is present in `app.css`, not the computed display in a browser. The live check above covers the displayed result.
- The v1 notes still apply: the Demo Knight starts with no abilities, and card summaries are the full catalogue text.

## 8. Sign-off

**Verdict: `OK TO SEND`.** M1 is fixed: on all 3 touch viewports, non-matching picker cards are `display: none` with no bounding box and cannot be tapped, and the empty state shows alone. The v2 lock, trial tree `d416e4c9`, 8/8 blobs, size `326`, pins and scope match. Gates are `1616/1616` with `FLOOR 1616`, and three sequential smokes pass. The kept U-2a, U-1a and U-1b flows still pass. The v1 kit and v1 review are untouched. The v2 kit may go to the builder on branch `step/u-2a-r1-chatA`.
