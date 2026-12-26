# Phase 1b Maker Step U-2a r1 Kit Review: Abilities Tab Cards, Bottom Add & Restyled Picker with Search on Top

**Verdict: `NOT OK`** (1 must-fix: the Ability Picker Search does not hide non-matching cards on screen)

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/u-2a-r1-chatA`
- **Base:** `origin/main` `95d03c66e443390d3a77f998c93deb6a572a9102` (`FLOOR 1612`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`. Both unchanged at the end of the review.

## 1. Must-fix

**M1. Picker Search marks non-matching cards `hidden`, but they stay visible and tappable.**

- Cause: the picker cards are `button.card.ability-add`, and `.card, .choice { display: flex; ... }` in `tools/maker/app.css` overrides the browser default `[hidden] { display: none }`. The drawer already handles this with `.drawer-item[hidden], .drawer-empty[hidden] { display: none; }`; the picker cards have no such rule. The new picker CSS does not add one.
- Live result on all 3 viewports (`360x800@3`, `360x800@1`, `390x844@3`):
  - Typing `LiNe` sets `hidden` on Basic Attack, but Basic Attack stays on screen next to Line Shot.
  - Typing `zzzzzz` sets `hidden` on both cards, but both stay on screen, with `No abilities match your search.` shown underneath them. The empty state is not calm because the non-matching cards are still there.
  - After `zzzzzz`, tapping the still-visible Basic Attack card adds it and returns to the Unit sheet with the `Changed · Undo` toast.
- The input itself keeps focus and the caret while typing, and the `hidden` flags are set correctly. Only the visual hiding fails.
- Why the gates missed it: the new test `U-2a Ability Picker: single non-nested studio sheet, Search on top, live filter & empty state` checks the HTML string for `hidden>`, not whether the card is actually displayed. `kit-presend --ui` checks only the Maker start page.
- Repro:
  1. Apply the kit reference diff on `95d03c66` and build the Maker.
  2. New project, Demo, Create. Menu, Units, open Knight.
  3. Tap `Add ability`. Tap the `Search abilities...` field and type `zzzzzz`.
  4. Expected: both picker cards disappear and only `No abilities match your search.` shows. Actual: both cards stay visible above that message, and tapping one adds it.
  5. Clear the field and type `LiNe`. Expected: only Line Shot shows. Actual: Basic Attack and Line Shot both show.
- Done when: on all 3 viewports, non-matching picker cards are not displayed and cannot be tapped, the empty state shows alone when nothing matches, and a test checks the displayed state (for example computed `display`), not only the `hidden` attribute.

## 2. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `step-u-2a.md: OK`, `paste-chatA.txt: OK`.
- `step-u-2a.md`: `599` lines, sha256 `c899ea7a6141260dd146f17e63779641533ff5e589c55c77e79b7f7b9cbbb7fc`. The top-level copy `step-u-2a.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `6316a234382e67bebc003e6b13cd2839e36800a34ffec8d508618e4ff0902c3e`.
- `SHA256SUMS`: sha256 `49070c92acbd373de1a4fb3e76320e385fe40f8f212b3401671ccfd802591f26`.
- The paste names branch `step/u-2a-r1-chatA`, base `95d03c66e443390d3a77f998c93deb6a572a9102`, guide `599` lines and sha256 `c899ea7a...`, hand-back `handback/step-u-2a/r1/HANDBACK.md`, and `FLOOR 1616`. These match the guide. Every 40-hex reference in the guide and paste is the base or a Files-table blob. FLOOR mentions are only `1612` (base) and `1616` (target). No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the kit folder and on both files gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10).
- CEO attributions: none. No design detail is attributed to the CEO.
- Deferrals are stated cleanly: `U-2b` (7 goal tiles) and `U-3` (Ability details, Reach pills + `7x7` grid, full-bleed effect preview, static effect cards).
- `node tools/checks/kit-presend.ts` without and with `--ui` (built Maker page, all 3 viewports): both exit `0`, `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `95d03c66e443390d3a77f998c93deb6a572a9102` and `origin/gh-pages` is `f025993bfbbb79732a59f7640b80066b013115e5`.

## 3. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `95d03c66`.
- **Trial tree:** `455af0f895aaccde215282ce35ec66e5601ceb28` (exact match).
- **Step size:** `step-size: 323 changed lines (+285 -38)`, inside the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 8 files in the Files table.
- **Files table, 8/8 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `tests/FLOOR` | M | `9e8e0f451d44d01535e304511decfecffc543136` | `eff9e161f00715d3eca588184ebb26b2d5dcc19a` | 1 |
| `tests/editor/u2a-abilities-picker.test.ts` | A | (new) | `5994ded4a53f51bbc0ae37f75e3769237434d672` | 111 |
| `tools/maker/ability-panel.ts` | M | `7fcb099576787d3381079e35c10b373fee28cfb9` | `0e42135fc42a10bcad97a7d9c8a4c64dccf495af` | 143 |
| `tools/maker/add-ability.ts` | M | `f024ba09622d2f4a42df434a0a4642ea41305ee0` | `971881da625712f3e8d78e66b1355435011b2b7c` | 94 |
| `tools/maker/app.css` | M | `99bd4d1f695aa22ef33a6d9b00d74f67d57f0dbe` | `295c7eb28fc7d7a6f6bcc3c8f29f34264d0ff934` | 277 |
| `tools/maker/home.ts` | M | `699dc8f78f4c0a5eaeeca0daf20b9c4ffb30ae6b` | `9a3fb9afeb46d91ccaaff39a95f0e4462681be8d` | 826 |
| `tools/maker/studio.ts` | M | `598139b390291790c5679eceab524a818b2c9fa9` | `1ca7ecc83d31cb6735e886ff95c7d160a6526d42` | 108 |
| `tools/maker/units.ts` | M | `12a2b9112db6a5600483cc2c5ad74e008555575d` | `7773e6738d70ab3d31417eaa24337975646dcdc1` | 371 |

- `tests/FLOOR` reads `1616`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Out-of-scope paths:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/` and `package.json` all `0` diff.

## 4. Code and Build-Law Audit

- Abilities tab: each equipped ability is `article.card.ability-card` with a 5x5 mini diagram (`.reach-grid.mini`, 25 cells), plain name, catalogue summary, up to `MAX_CARD_TAGS = 3` pill tags, and `Test` plus `×` (`aria-label="Remove ..."`). `Add ability` sits in `div.ability-foot` after the cards and the whole-unit Test. With no abilities the tab shows `No abilities yet. Add one below.`.
- Picker: when `addOpen()` is true, `unitPage` returns `addSheet(...)` directly, so the picker is one `section.sheet.studio[data-studio="ability-picker"]`. `g:open` goes straight to the card list (`view = "cards"`), and `g:back`/`g:close` close the picker. The Search input (`data-picker-find`, `Search abilities...`, `min-height: 44px`) is first in the picker body. `filterPicker` in `home.ts` toggles `el.hidden` on `[data-picker-card]` and `[data-picker-empty]` without remounting, which keeps focus. See M1 for why `hidden` does not hide the cards.
- Add and remove: `g:add:` returns `toast: "Changed · Undo"` and `added`, closes the picker, returns to the Abilities tab and marks the new card `data-just-added="true"`, which `paint()` scrolls into view with `block: "nearest"`. `a:drop:` keeps its existing `Changed · Undo` toast.
- Scroll memory: `studio.ts` keeps a bounded `Map` (`MAX_SCROLL_KEYS = 8`) keyed by studio kind, unit and tab, and restores the remembered position when the snap key differs, which covers the picker round trip.
- `studioShell` gains an optional 5th argument `backLabel`, default `"← Back to Stage"`, so existing callers are unchanged.
- Added lines contain no raw colours, no `"Coming soon"`, no literal `⋯` or `▶`, no `kind ===`, and no `setTimeout`, `setInterval`, `requestAnimationFrame` or `Math.random()`.
- No `U-2b` or `U-3` scope creep.

## 5. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1616` tests, `1616` pass, `0` fail, `0` skipped, `check:floor OK (pass 1616, floor 1616)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- Targeted: `u2a-abilities-picker` `4/4`, `u1b-unit-art-preview` `3/3`, `u1a-unit-sheet` `4/4`, `units` `4/4`, `ability-panel` `2/2`, `add-ability` `10/10`, `maker-law` `1/1`, `checkpoint` `3/3`. With `f5-abilities-effects` and `f2b-my-games` the combined run is `40/40`.
- `3x` b2s smoke, sequential, ports `6311`, `6312`, `6313`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 6. Live Headless Chrome (touch on, built Maker from the trial)

Viewports `360x800@3`, `360x800@1`, `390x844@3`. New project, Demo, menu, Units. Results were the same on all three viewports unless noted.

- **Knight Abilities tab (default):** `Abilities` is selected, Preview-on-stage card shown. The Demo Knight has no equipped abilities, so the tab shows the calm empty state `No abilities yet. Add one below.`, the whole-unit `Test` (`296.0x48.0`) and `Add ability` at the bottom (`296.0x48.0`). Archer shows the restyled cards.
- **Archer cards:** 2 cards, each with a 5x5 mini diagram, name, full catalogue summary and pill tags (`Reach: custom-cross`, `Custom reach north-south: 3`, `Custom reach east-west: 3`; `Range (tiles): 3`, `Damage: 2`), plus card `Test` (`92.6x44.0`) and `×` (`44.0x44.0`). `Add ability` follows at the bottom.
- **Picker:** `Add ability` opens one `section.sheet.studio[data-studio="ability-picker"]`, `0` nested, header `← Back` + `Add ability`. Search field at the top (`296.0x48.0`, top `119`), above the first card (top `271`).
- **Typing:** `L`, `i`, `N`, `e` typed one by one: the value grows `L`, `Li`, `LiN`, `LiNe`, focus stays in the field and the caret follows (1, 2, 3, 4). `BASIC` matches Basic Attack only in the `hidden` flags; `straight` matches both (both summaries contain it). **FAIL (M1):** the non-matching cards stay visible in every case, on all 3 viewports.
- **No match:** `zzzzzz` shows `No abilities match your search.`, but both cards remain visible above it on all 3 viewports, and tapping one adds it. **FAIL (M1).** Clearing the field brings back both cards in the flags and on screen.
- **Pick/add:** tapping Line Shot returns to the Unit sheet `Abilities` tab with the new card (`data-just-added="true"`) and the bottom `Changed · Undo` toast. Undo button `74.6x48.0`. Toast `Undo` removes the added ability and keeps the Unit sheet open.
- **Remove:** card `×` removes the ability and shows the bottom `Changed · Undo` toast. `Undo` restores it and keeps the Unit sheet open.
- **Card Test:** opens the play Test for that unit and ability (`YOUR TURN`, Knight `9/9`), no crash. `Back to maker` returns to the Unit sheet with the card still there.
- **Scroll preservation:** with the viewport shortened to `460` px, the Abilities body scrolled to `120`: removing a card and toast `Undo` both keep `120`; Stats then back to Abilities keeps `120`. Picker round trip: opening the picker from the top (`0`, programmatic) returns to `0`. Opening it by tapping `Add ability`, which sits at the bottom of the tab, returns to the bottom, because the tap first scrolls that button into view. Back to the Units list and reopening the Archer keeps the remembered `200`.
- **U-1a and U-1b kept:** Preview-on-stage card, tabs `Abilities`/`Stats`/`Art`, Art metadata (`Sprite: knight-32`, `Linked asset: asset_341db3a88e232227`, `36×48 px · 4×5 frames`), Units list `•••` menu with `Edit` above `Delete`. Stats Health `9` to `12` shows `↺` (`48.0x44.0`) and the toast. A right swipe of about `90` px dismisses the toast and keeps the sheet open with both cards.
- **Buttons:** every hittable button on the Units list, Knight Abilities, the picker (unfiltered, filtered, no match), after add with the toast, two cards with the toast, scrolled to the bottom with the toast, and Stats after an edit is at least `44.0x44.0` CSS px (smallest side `44.0`). `0` pairwise overlap among hittable buttons, `0` horizontal overflow. One rect overlap at `390x844@3` scrolled to the bottom is the first card passing under the sticky header; the header stays on top and tappable.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on all three viewports.
- **Screenshots inspected:** Knight Abilities empty, picker, picker filtered `LiNe`, picker `zzzzzz`, added card with toast, card Test, removed with toast, two cards, two cards scrolled to the bottom with toast, Stats and Art, at `360x800@3`, `360x800@1` and `390x844@3`. Calm r62 Maker look, crisp 5x5 mini diagrams, no clipping apart from normal scrolling under the header. The filtered and no-match shots show the M1 failure.

## 7. Non-blocking Notes

- The Demo Knight has no equipped abilities, so the card layout is seen on the Archer or after adding an ability to the Knight.
- Card summaries are the full catalogue text (several lines on Basic Attack), so each card is tall and the card `Test`/`×` row sits below the fold on the Archer at `360x800`. The guide asks for the "catalogue summary", so this matches the kit; a shorter summary could be considered later.
- The whole-unit `Test` button stays between the cards and the bottom `Add ability` button, as before this step.

## 8. Sign-off

**Verdict: `NOT OK`.** The lock, trial tree `455af0f8`, 8/8 blobs, size `323`, pins and scope match, and gates are `1616/1616` with `FLOOR 1616` and three sequential smokes passing. But live on all 3 touch viewports the Ability Picker Search does not hide non-matching cards, and a no-match search still shows and adds them (M1). The kit should not go to the builder until M1 is fixed and re-reviewed.
