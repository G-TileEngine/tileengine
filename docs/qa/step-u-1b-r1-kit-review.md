# Phase 1b Maker Step U-1b r1 Kit Review: Preview-on-stage Card & Read-only Art Tab

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/u-1b-r1-chatA`
- **Base:** `origin/main` `0976690f8cf490986fe2a7764d2bfc9b3363ce39` (`FLOOR 1609`). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`. Both unchanged at the end of the review.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `step-u-1b.md: OK`, `paste-chatA.txt: OK`.
- `step-u-1b.md`: `356` lines, sha256 `90c26f58aa729d95653898675f897f2295cde4f3a7d45e12af45592707e03f9a`. The top-level copy `step-u-1b.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `fab1bfaf34c575b88c7201abcf6641ea2727b8e5f3784105a138a64aa8f30778`.
- `SHA256SUMS`: sha256 `92ec679139ee8a47f07ddd6eb7ac0711d0599200fe1c33e2e59c1171c3b8fabc`.
- The paste names branch `step/u-1b-r1-chatA`, base `0976690f8cf490986fe2a7764d2bfc9b3363ce39`, guide `356` lines and sha256 `90c26f58...`, hand-back `handback/step-u-1b/r1/HANDBACK.md`, trial `211` (`+202 -9`), and `FLOOR 1612`. These match the guide. Every commit reference in the guide and paste is the base, the trial tree, or a Files-table blob. No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the kit folder and on both files gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10).
- CEO attributions: the only CEO mention is the standing rule "nothing public without CEO SEND via CoS". No design detail is attributed to the CEO.
- Deferrals are stated cleanly: Abilities tab cards, bottom Add and picker Search to `U-2a`; Ability details, Reach pills, `7x7` grid, full-bleed effect preview and static effect cards to `U-3`. Sprite picking, Clear sprite, Import image and Sprite Studio are kept out of the Art tab.
- `node tools/checks/kit-presend.ts` without and with `--ui` (built Maker page, all 3 viewports): both exit `0`, `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `0976690f8cf490986fe2a7764d2bfc9b3363ce39` and `origin/gh-pages` is `f025993bfbbb79732a59f7640b80066b013115e5`. The trial was applied on `0976690f`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`279` lines) applies cleanly with `git apply` on `0976690f`.
- **Trial tree:** `09f0cd815d0f055eca5e185f218a58688f24bcfe` (exact match).
- **Step size:** `step-size: 211 changed lines (+202 -9)`, inside the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 5 files in the Files table.
- **Files table, 5/5 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `tests/FLOOR` | M | `bc53f50fc41001b15824b185907439c81465770d` | `9e8e0f451d44d01535e304511decfecffc543136` | 1 |
| `tests/editor/u1a-unit-sheet.test.ts` | M | `11822d6828884290c5e27beff5ea877766a8ce33` | `f2196dfded7d73c32f318055afa9128b12d067dd` | 104 |
| `tests/editor/u1b-unit-art-preview.test.ts` | A | (new) | `ff0eeb494712b41b3432215c2ff686f3d3c2319b` | 104 |
| `tools/maker/app.css` | M | `d7af626ec66a826075dbb996e2bf6a3d8983616b` | `99bd4d1f695aa22ef33a6d9b00d74f67d57f0dbe` | 256 |
| `tools/maker/units.ts` | M | `b5285ab34af47bac607d62ec17b92fb033a9408a` | `12a2b9112db6a5600483cc2c5ad74e008555575d` | 357 |

- `tests/FLOOR` reads `1612`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Out-of-scope paths:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/` and `package.json` all `0` diff. `tools/maker/tokens.css`, `map-pictures.ts`, `home.ts` and `studio.ts` are untouched.

## 3. Code and Build-Law Audit

- Preview-on-stage card: `previewCard` renders `section.stage-preview[data-stage-preview]` between the identity header and the tabs, so it shows on open with `Abilities` selected. It reuses `chipPicture` (floor swatch, type `floor`) and `artPicture` (linked sprite) from `tools/maker/map-pictures.ts`; no second sprite renderer. The card shows the unit name, `On your team` or `Stage NPC`, and a short summary.
- Fallback: `linkedSprite` maps a missing, empty or `null` sprite to `NO_SPRITE`. When `artPicture` returns `""` (no sprite, or picture not loaded) the swatch shows the existing `thumb("units")` token. No `<img>`, no `null` text.
- Art tab: `UnitTab` gains `"art"`; the tab switch handles `u:tab:art` and stays before the read-only guard, so read-only users can open it. `openUnit` still defaults to `Abilities`. `artPanel` shows the enlarged swatch plus `Sprite: <label>`, `Linked asset: <id>` and frame size / sheet grid when recorded, or the fallback token with `No custom sprite linked — using default token`. The Art panel contains no buttons.
- `.unit-tabs` becomes `repeat(3, minmax(0, 1fr))`. New CSS uses only `tokens.css` variables (`--muted`, `--surface`, `--line`, `--radius`, `--ink`, `--surface-2`). Sprite, floor and token set `image-rendering: pixelated`.
- Added lines contain no raw colours, no `"Coming soon"`, no literal `⋯` or `▶`, no `kind ===`, and no `setTimeout`, `setInterval`, `requestAnimationFrame` or `Math.random()`.
- The Unit sheet still returns one `studioShell("unit", ...)`; the preview card is a plain `section.stage-preview`, not a sheet.
- `U-1a` test change: the assertion that forbade `data-act="u:tab:art"` now requires it; the `"Coming soon"` ban stays.
- No `U-2a` or `U-3` scope creep.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1612` tests, `1612` pass, `0` fail, `0` skipped, `check:floor OK (pass 1612, floor 1612)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `u1a-unit-sheet.test.ts` `4/4`, `u1b-unit-art-preview.test.ts` `3/3`, together `7/7` as the guide states. Related editor files: `units` `4/4`, `ability-panel` `2/2`, `add-ability` `10/10`, `maker-law` `1/1`, `checkpoint` `3/3`. All seven files together: `27/27`.
- `3x` b2s smoke, sequential, ports `6281`, `6282`, `6283`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 5. Live Headless Chrome (touch on, built Maker from the trial)

Viewports `360x800@3`, `360x800@1`, `390x844@3`. New project, Demo, menu, Units. Results were the same on all three viewports unless noted.

- **Units list:** `7` whole-card rows. Tapping the Knight thumbnail opens the Unit sheet.
- **Knight (linked sprite) home:** Preview-on-stage card visible above the tabs with `Abilities` selected. Swatch `92x92` with the floor picture (decoded `512x1056`) and the Knight sprite (source `144x240`, drawn `42.0x56.0`), both `image-rendering: pixelated`. Text `PREVIEW ON STAGE / Knight / On your team / Starts on your team's start tiles.`. No `<img>`, no `null`/`undefined` text.
- **Tabs:** `Abilities`, `Stats`, `Art`. Each `93.3x48.0` at `360` and `103.3x48.0` at `390`. `0` overlap, `0` horizontal overflow.
- **Knight Art tab:** enlarged swatch `152x152`, sprite drawn `67.2x89.6`, pixelated. Metadata `Sprite: knight-32`, `Linked asset: asset_341db3a88e232227`, `36×48 px · 4×5 frames`. `0` buttons and `0` disabled controls in the Art panel, no `"Coming soon"`.
- **Archer (linked sprite) home:** preview card shows the Archer sprite on the floor swatch, pixelated.
- **Crate (`sprite: null`) home:** preview card shows the default `thumb("units")` token on the floor swatch, pixelated. Text `Crate / Stage NPC / Not on your team, so it starts as a stage NPC.`. No `null`, no `undefined`, no broken image.
- **Crate Art tab:** enlarged fallback token on the floor swatch and `No custom sprite linked — using default token`. `0` buttons, no `null`/`undefined`, no broken image.
- **Single sheet:** one `section.sheet.studio`, `0` nested, on every tab.
- **U-1a kept:** Health `9` to `11` shows the `↺` reset (`48.0x44.0`) and the bottom `Changed · Undo` toast (`toast above`, box bottom `784` of `800`, and `828` of `844`; `pointer-events: auto`). Undo button `74.6x48.0`. Toast `Undo` restores Health `9`, keeps the sheet open and stays on Stats. A right swipe of about `80` px dismisses the toast, keeps Health `12` and the open sheet. `↺` resets Health to `9` and shows the toast again.
- **Scroll preservation:** viewport shortened to `420` px tall, Stats scrolled to the bottom (`376` at `360`, `320` at `390`). An Attack edit, the Attack reset and toast `Undo` all keep `scrollTop` (`376` / `376` / `376`, and `320` / `320` / `320`). Switching to Art returns to the top, as the guide says.
- **Buttons:** every visible, hittable button on the Units list, the Abilities, Stats and Art tabs, and Stats with the toast open is at least `44.0x44.0` CSS px. `0` pairwise overlap, `0` buttons outside the viewport, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on all three viewports.
- **Screenshots inspected:** Knight home, Knight Art, Knight Stats with the toast, Crate home and Crate Art, at `360x800@3`, `360x800@1` and `390x844@3`. Crisp pixelated sprite and floor, calm fallback token, calm r62 Maker look, single sheet, no clipping or overlap.

## 6. Non-blocking Notes

- While the toast is open the sheet gets extra bottom padding, so the scroll range grows. If the Stats body was scrolled to the very bottom while the toast was showing, toast `Undo` removes that padding and the browser clamps `scrollTop` to the new bottom (`488` to `376` at `360`). The content stays in view; this is the existing U-1a toast padding rule, not a U-1b regression.
- The fallback token for `sprite: null` is the generic units person icon, including for the Crate. This matches the guide (`thumb("units")`).
- The Abilities tab still shows the existing "Add ability" and Test controls. Restyling that tab belongs to `U-2a`.

## 7. Sign-off

**Verdict: `OK TO SEND`.** The lock, trial tree `09f0cd81`, 5/5 blobs, size `211`, pins and scope match. Gates are `1612/1612` with `FLOOR 1612`, and three sequential smokes pass. Every U-1b flow and the kept U-1a flows passed live on all three touch viewports. The kit may go to the builder on branch `step/u-1b-r1-chatA`.
