# Phase 1b Maker Step U-3 r1 Kit Review: Ability Details, Reach Pills + 7x7 Grid, Full-Bleed Effect Preview & Static Effect Cards

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/u-3-r1-chatA`
- **Base:** `origin/main` `5cf614a247f62117937aa24e6940090877c321be` (`FLOOR 1616`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`. Both unchanged at the end of the review.
- **Slice:** final Phase 1b Maker slice (master plan 1b.4 `U-3`).

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `step-u-3.md: OK`, `paste-chatA.txt: OK`.
- `step-u-3.md`: `553` lines, sha256 `87f5b1bbf1231544f8c657a29c61265f45c43b6166b59dbd320cbed4a37aa1b0`. The top-level copy `step-u-3.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `1e6c0d0d123b9e29d5458a721663f9254ad9a315b0d7065751d805dec57377aa`.
- `SHA256SUMS`: sha256 `1889130ee00c99603eaef9eafe38f2c91bedf4873c20bc77c05c70a6e52d2cd5`.
- The paste names `U-3 r1`, branch `step/u-3-r1-chatA`, base `5cf614a247f62117937aa24e6940090877c321be`, guide `553` lines and sha256 `87f5b1bb...`, hand-back `handback/step-u-3/r1/HANDBACK.md`, and `FLOOR 1620`. These match the guide.
- Every hex reference in the guide and paste is the base, the trial tree `bf5091ea`, a Files-table blob, or a diff index line of those blobs. FLOOR mentions are only `1616` (base) and `1620` (target). No stale base, FLOOR or commit reference.
- Box paths: `node tools/checks/box-paths.ts` on the guide and paste gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10).
- CEO attributions: none.
- `node tools/checks/kit-presend.ts` without and with `--ui` (built Maker page, all 3 viewports): both `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `5cf614a247f62117937aa24e6940090877c321be` and `origin/gh-pages` is `f025993bfbbb79732a59f7640b80066b013115e5`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `5cf614a2`.
- **Trial tree:** `bf5091eacb5eed2602e446855994cf5d4f42bb82` (exact match).
- **Step size:** `step-size: 351 changed lines (+323 -28)`, over the `350` target by 1 line and inside the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 7 files in the Files table.
- **Files table, 7/7 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `tests/FLOOR` | M | `eff9e161f00715d3eca588184ebb26b2d5dcc19a` | `c7720795b1cfdeefc037a04d7be0e6654264d983` | 1 |
| `tests/editor/u3-ability-details.test.ts` | A | (new) | `41fd40a80ec1fe2beeed1243c296cd77b03b4258` | 131 |
| `tools/maker/ability-panel.ts` | M | `0e42135fc42a10bcad97a7d9c8a4c64dccf495af` | `0d5d32b1fec412f5ef756015e7bf2635c039a0fd` | 256 |
| `tools/maker/app.css` | M | `6e7ef95b45d1d26038b23587d5d641f15b39d6e3` | `9a6a1abd744592e30ff863b44239babe24d8e42b` | 307 |
| `tools/maker/studio.ts` | M | `1ca7ecc83d31cb6735e886ff95c7d160a6526d42` | `1b3d485b27bc223519dc9618a46fac73f1d339b7` | 109 |
| `tools/maker/unit-diagram.ts` | M | `fd5fd928edb000af67e8e0239a7fd4ee5d17f6e1` | `73a5a09cfb6eeddc13388a61fef573f1c439666d` | 58 |
| `tools/maker/units.ts` | M | `7773e6738d70ab3d31417eaa24337975646dcdc1` | `867edafc65f3728e269a6be7e7807fd062e94bb8` | 380 |

- `tests/FLOOR` reads `1620`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Out-of-scope paths:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/` and `package.json` all `0` diff.

## 3. Code and Build-Law Audit

- Added lines contain no raw colours (new CSS uses `var(--...)` tokens only), no literal `⋯` or `▶`, and no `setTimeout`, `setInterval` or `requestAnimationFrame`. The play glyph on `Test` is the existing SVG icon. `"Coming soon"` appears only inside the new test's ban assertions.
- The Ability Details sheet is rendered by `unitPage` as one `studioShell("ability-detail", ...)`, so it replaces the Unit sheet instead of nesting inside it. Live: `1` sheet, `0` nested.
- The effect preview reuses `previewBox` / `previewValues` / `mountPreview` (single preview pipeline). `studioScrollKey` keys on `data-ability` before `data-tab`. `u:back` now also calls `abilityShut()`.
- Scope: Maker-side only, no `U-2b` work, no schema change.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1620` tests, `1620` pass, `0` fail, `0` skipped, `check:floor OK (pass 1620, floor 1620)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- Targeted run (`u3-ability-details`, `u2a-abilities-picker`, `u1b-unit-art-preview`, `u1a-unit-sheet`, `units`, `ability-panel`, `add-ability`, `maker-law`, `checkpoint`, plus `effects-10c`, `effects-10d`, `f1-look-kit`): `51/51` pass, including `U-3` `4/4`, `U-2a` `4/4`, `U-1b` `3/3`, `U-1a` `4/4`.
- `3x` b2s smoke, sequential, ports `6351`, `6352`, `6353`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 5. Live Headless Chrome: U-3 Flows (touch on, built Maker from the trial)

Viewports `360x800@3`, `360x800@1`, `390x844@3`. New project, Demo, Create, menu, Units, Archer (2 abilities). Same result on all three viewports unless noted.

- **Card `Test` and `×`:** tapping `Test` on the Line Shot card opens Test (board shown, `Back to maker` returns to the Unit sheet `Abilities` tab) and does not open Ability Details. Tapping `×` on Basic Attack removes it and shows the bottom `Changed · Undo` toast (Undo `74.6x48.0`); `Undo` restores the card and keeps the Unit sheet open.
- **Open details:** tapping the Line Shot card opens one `section.sheet.studio[data-studio="ability-detail"]`, `0` nested, title `Line Shot (stops on first hit)`, `← Back` `90.6x44.0`.
- **Reach pills:** Line Shot shows `4` pills (`1 tile` `68.0x48.0`, `2`/`3`/`4 tiles` `74.6x48.0`), `3 tiles` pressed at start. Basic Attack shows `3` pills (`1`–`3 tiles`), which matches the guide's cross range `1..3`.
- **`7x7` grid:** `49` cells, caster at index `24` (row 4, column 4, centre) with `data-caster="true"` and label `You`; `12` cells `on` at reach 3. Legend `Caster` / `In reach`.
- **Reach change:** tapping `1 tile` presses it, the grid drops to `4` `on` cells, and the bottom `Changed · Undo` toast appears. Tapping toast `Undo` restores `3 tiles` and `12` `on` cells, and the Ability Details sheet stays open.
- **Full-bleed preview:** hero and `canvas[data-fx]` measure `left 0`, `right 360`, width `360` on both `360` viewports, and `left 0`, `right 390`, width `390` on `390x844`. Canvas `image-rendering: pixelated`. `0` horizontal overflow. The preview animates, and its frames differ between `Archer spark`, `Holy Blade` and `Default effect`.
- **Static effect cards:** `None` (`Default`), `Archer spark` (`Saved`, pressed at start), and `10` `Built-in` cards under the `Built-in` heading. No `"Coming soon"`, no dead buttons.
- **Effect tap and scroll:** with the inner `.studio-body > .body` at `scrollTop 900`, tapping `Cut` by touch selects it, changes the hero label to `Cut`, and shows the toast; `scrollTop` stays `900`. Toast `Undo` restores `Archer spark` and keeps `900`. At `360`, `scrollTop 580` leaves `Cut` partly below the fold; a direct touch on its visible part keeps `580` through tap and Undo. (Playwright's own locator tap scrolls such a card into view first, which is why a locator tap can move the scroll; that is the test tool, not the app.)
- **Back:** `← Back` returns to the Unit sheet `Abilities` tab as one non-nested sheet. With the Unit sheet at `scrollTop 120`, Back restores `120` on all 3 viewports (also checked at `250` and `400`, and `372` at the `390` maximum). The Line Shot card then shows `Range (tiles): 1` and `4` mini-grid `on` cells, matching the new reach. Reopening Line Shot restores its own details scroll (`500`).

## 6. Kept Flows, Buttons, Errors, Screenshots

- **U-1a:** tapping the edge of the Archer card in the Units list opens the Unit sheet; no chevron and no "Tap card to edit". The `•••` menu lists `Edit` then `Delete`. Stats Health `12`, `↺` (`48.0x44.0`) resets to the default `9` with the toast, and `Undo` returns `12`.
- **U-1b:** Preview-on-stage card present. Art tab shows `Sprite: archer-32`, linked asset and `36×48 px · 4×5 frames`. Crate (`sprite: null`) shows `No custom sprite linked — using default token`, with no `"null"` text and no broken images.
- **U-2a:** Abilities cards with bottom `Add ability`. Picker is one `ability-picker` sheet with Search on top. `zzzzzz` hides both cards (`display: none`, no box) and shows `No abilities match your search.` alone. `LiNe` hides Basic Attack and leaves Line Shot. Picking Line Shot returns to the Abilities tab with the toast; a horizontal swipe dismisses the toast.
- **Buttons:** every hittable button in the sheet or toast on the Ability Details sheet (top, reach with toast, scrolled to effect cards with toast, after an effect tap), Basic Attack details, the Unit sheet Abilities, Art and Stats tabs is at least `44.0x44.0` CSS px (smallest side `44.0`). `0` buttons outside the viewport sideways, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on all three viewports.
- **Screenshots inspected:** Ability Details top (full-bleed preview, Reach pills, `7x7` grid), after the `1 tile` tap with the bottom toast, scrolled to the effect cards, after selecting `Cut`, the hero after selecting `Cut`, the bottom of the details sheet, Basic Attack details, Back to the Abilities cards, Art tab, picker states. Crisp pixelated preview edge to edge, calm r62 Maker look, no clipping.

## 7. Non-blocking Notes

- Step size `351` is 1 line over the `350` target, inside the `400` hard cap, as the guide itself states.
- The bottom `Changed · Undo` toast floats over the lower part of the sheet, so on `360` wide screens it covers part of an effect card (for example `Chain Hook`) while open. The toast is the top hit target there and is dismissed by Undo or swipe. This is the standing bottom-toast behaviour, not a layout collision.
- Below the effect cards, the details sheet still shows the earlier knob sections (`Which directions, and how far?` with the `Range (tiles)` slider and `Reset to default`, and the collapsed damage section). These come from the existing ability panel and still work; the Range slider duplicates the Reach pills.
- Built-in card summaries read `3 steps · fire` before any built-in is picked, and `1 step` / `2 steps` after the first built-in pick. Picking a built-in copies the bundled catalogue into the project (`withFx`, existing behaviour), which changes what `previewValues` reads for those rows. Selection and preview still work.
- At `390` the Basic Attack details title is shortened with an ellipsis in the header.

## 8. Sign-off

**Verdict: `OK TO SEND`.** The lock, trial tree `bf5091ea`, 7/7 blobs, size `351`, pins and scope match. Gates are `1620/1620` with `FLOOR 1620`, and three sequential smokes pass. On all 3 touch viewports the Ability Details sheet is single and non-nested, Reach pills and the `7x7` grid update live with Undo, the effect preview is full-bleed and pixelated, effect cards select with inner scroll kept, and Back restores the Unit sheet `Abilities` tab scroll. The kept U-1a, U-1b and U-2a flows still pass. The kit may go to the builder on branch `step/u-3-r1-chatA`.
