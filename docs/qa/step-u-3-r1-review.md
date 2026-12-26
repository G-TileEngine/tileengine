# Phase 1b Maker Step U-3 r1 Branch Review: Ability Details, Reach Pills + 7x7 Grid, Full-Bleed Effect Preview & Static Effect Cards

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/u-3-r1-chatA`
- **Tip:** `b35af2ecdc77716eb65b3fd5cbfdf8489584ec77` (tree `e091c62563d5b590e1c5b95670b9b2a4430ec91a`)
- **Code head:** `7973a59f02eeb3d0d2b7084e0529a6cae22faef4` (tree `0f9885761308c1417d7057bf630cec828a9ebbcc`)
- **Base:** `origin/main` `d3a5030848f15f4fb1f48c46899d0e1e66577172` (U-3 r1 kit commit). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`. Both unchanged at the end of the review.
- **Slice:** final Phase 1b Maker slice.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) match the reported values. Commits on the branch: `7973a59` `feat(maker): step U-3 ability details`, then `b35af2e` `docs(handback): step U-3 r1`.
- `origin/main` is `d3a5030848f15f4fb1f48c46899d0e1e66577172`, and the merge-base of `origin/main` and the tip is the same commit.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with `0` conflicts. The merge tree is `e091c62563d5b590e1c5b95670b9b2a4430ec91a`, equal to the tip tree.
- `origin/main` to code head changes exactly the 7 Files-table files (`+323 -28`). The tip adds only the 3 hand-back files on top of the code head.
- `docs/maker/steps/step-u-3.md` on `origin/main`: `553` lines, sha256 `87f5b1bbf1231544f8c657a29c61265f45c43b6166b59dbd320cbed4a37aa1b0`. Unchanged on the branch.
- **7/7 blobs match the locked U-3 r1 kit review byte-for-byte:**

| File | Action | Branch blob | Kit review blob |
|---|---|---|---|
| `tests/FLOOR` | M | `c7720795b1cfdeefc037a04d7be0e6654264d983` | same |
| `tests/editor/u3-ability-details.test.ts` | A | `41fd40a80ec1fe2beeed1243c296cd77b03b4258` | same |
| `tools/maker/ability-panel.ts` | M | `0d5d32b1fec412f5ef756015e7bf2635c039a0fd` | same |
| `tools/maker/app.css` | M | `9a6a1abd744592e30ff863b44239babe24d8e42b` | same |
| `tools/maker/studio.ts` | M | `1b3d485b27bc223519dc9618a46fac73f1d339b7` | same |
| `tools/maker/unit-diagram.ts` | M | `73a5a09cfb6eeddc13388a61fef573f1c439666d` | same |
| `tools/maker/units.ts` | M | `867edafc65f3728e269a6be7e7807fd062e94bb8` | same |

- `tests/FLOOR` reads `1620`.
- **Step size:** `step-size: 351 changed lines (+323 -28) against d3a50308`, 1 over the `350` target and inside the `400` hard cap.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/`, `docs/` and `package.json` all `0` diff from `origin/main` to the tip.
- **Locked kit review untouched:** `step-u-3-r1-kit-review.md` `b6dfed2377730e4ba80c55c42eeb49595e71df9f83694e83d3e9e1c89fd1aa1f`, mode `444`. The copy committed on `origin/main` at `docs/qa/step-u-3-r1-kit-review.md` has the same sha256.

## 2. Hand-back Audit

- `handback/step-u-3/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-u-3/r1`: `box-paths PASS`. Raw grep for box paths: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-u-3`: `handback paths: 0 hits`.
- `node tools/checks/qa-verify.ts pr --branch origin/step/u-3-r1-chatA --base d3a5030848f15f4fb1f48c46899d0e1e66577172 --guide docs/maker/steps/step-u-3.md --skip-green`: `qa-verify PASS`, exit `0`.
- **Claims checked against the branch, all correct:**
  - Base `d3a50308` (parent `5cf614a2`), code head `7973a59f`, code tree `0f988576`, branch name.
  - Guide sha256 `87f5b1bb...`, `553` lines.
  - `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` from the base to the code head.
  - Shipped sha256s: `u3-ability-details.test.ts` `7abe0454f6e3960849d47a658baa929f76b3d38adcc3d15eef7267e74e78f3c6`, `ability-panel.ts` `774f10150fecb9d2ad8880fbbd3a1358309b7e4dbd7f64e6189baf599ae63f75`, `unit-diagram.ts` `d0c1e3889a0c7de1441f2c1ee0922e62a65f2880b4ce61c925086db8301b2726`. All 7 blobs listed match.
  - Step size `351 (+323 -28)` against `d3a50308`. Against `5cf614a2` it prints `998 (+970 -28)`, exit 1; the extra `647` lines are the two kit docs (`553 + 94`), as the hand-back says.
  - Green `1620/1620`, `FLOOR 1620`, the `33/33` targeted run, b2s `37 ok`, `SMOKE PASS`, pins, gh-pages `f025993b`.
  - Code line references all point at the stated code: `ability-panel.ts:131` `abilityIsOpen`; `ability-panel.ts:145` `abilitySheet`; `units.ts:223` `abilityIsOpen` branch; `studio.ts:71` `data-ability` before `data-tab`; `ability-panel.ts:110` hero with `previewBox`; `ability-panel.ts:102` empty banner; `ability-panel.ts:84` Reach pills; `unit-diagram.ts:53` caster mark; `ability-panel.ts:98` `button.pick[data-fx-card]`; `home.ts:54`, `home.ts:307`; `grid-patch.ts:105` `patchStage`; `chrome.ts:44` Test label; `app.css:278` U-2a hidden rule. The three pre-existing prose ellipses (`home.ts:166`, `effects.ts:55`, `build-sheet.ts:5`) are where stated.
- CEO attributions: the only CEO mention is the standing rule that Chief Of Staff publishes only after the CEO's typed OK. No false attribution.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green` (tip, `TMPDIR` set, `CHROME` pointing at the system Chrome): `1620` tests, `1620` pass, `0` fail, `0` skipped, `check:floor OK (pass 1620, floor 1620)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base d3a50308)`.
- A first green run without `CHROME` set gave `1618` pass, `2` fail. Both failures are checker tests (`checks-kit-presend` pages/regressions, `checks-pixel-proof` Part 7) whose browser launch failed with `Executable doesn't exist` for Playwright's bundled headless shell, which is not installed on this machine. With `CHROME` set they pass. This is an environment requirement, not a branch defect.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- Targeted run (`u3-ability-details`, `u2a-abilities-picker`, `u1b-unit-art-preview`, `u1a-unit-sheet`, `units`, `ability-panel`, `add-ability`, `maker-law`, `checkpoint`, `effects-10c`, `effects-10d`, `f1-look-kit`): `51/51`, including `U-3` `4/4`. The hand-back's 8-file set: `33/33`.
- `3x` b2s smoke, sequential, ports `6361`, `6362`, `6363`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. Live Headless Chrome (touch on, Maker built from tip `b35af2ec`)

Viewports `360x800@3`, `360x800@1`, `390x844@3`. New project, Demo, Create, menu, Units, Archer (2 abilities). Same result on all three viewports unless noted.

- **Card `Test` and `×`:** `Test` on the Line Shot card opens Test (board shown, `Back to maker`) and does not open Ability Details; returning shows the Unit sheet `Abilities` tab. `×` on Basic Attack removes it with the bottom `Changed · Undo` toast; `Undo` restores it and keeps the Unit sheet open.
- **Open details:** tapping the Line Shot card opens one `section.sheet.studio[data-studio="ability-detail"]`, `0` nested.
- **Reach pills:** Line Shot shows `4` pills (`1 tile` `68.0x48.0`, `2`/`3`/`4 tiles` `74.6x48.0`), `3 tiles` pressed at start. Basic Attack shows `3` pills (`1`–`3 tiles`), matching the guide's cross range `1..3`.
- **`7x7` grid:** `49` cells, caster at index `24` (centre) with `data-caster="true"`; `12` cells `on` at reach 3.
- **Reach change:** `1 tile` presses that pill, the grid drops to `4` `on` cells, and the toast appears (Undo `74.6x48.0`). Toast `Undo` restores `3 tiles` and `12` `on` cells, and the details sheet stays open.
- **Full-bleed preview:** hero and `canvas[data-fx]` are `left 0`, `right 360`, width `360` on both `360` viewports, and `left 0`, `right 390`, width `390` on `390x844`. `image-rendering: pixelated`. `0` horizontal overflow.
- **Static effect cards:** `None` (`Default`), `Archer spark` (`Saved`, pressed at start), and `10` `Built-in` cards under the `Built-in` heading. No `"Coming soon"`.
- **Effect tap and scroll:** with the inner `.studio-body > .body` at `scrollTop 900`, tapping `Cut` by touch selects it, changes the hero label to `Cut`, and shows the toast; `scrollTop` stays `900`. Toast `Undo` restores `Archer spark` and keeps `900`.
- **Back:** `← Back` returns to the Unit sheet `Abilities` tab as one non-nested sheet. With the Unit sheet at `scrollTop 120`, Back restores `120` on all 3 viewports. The Line Shot card then shows `Range (tiles): 1` and `4` mini-grid `on` cells.

## 5. Kept Flows, Buttons, Errors, Screenshots

- **U-1a:** tapping the edge of the Archer card in the Units list opens the Unit sheet; no chevron and no "Tap card to edit". The `•••` menu lists `Edit` then `Delete`. Stats Health `6` to `12`, `↺` resets to the default `9` with the toast.
- **U-1b:** Preview-on-stage card present. Art tab shows `Sprite: archer-32`, linked asset and `36×48 px · 4×5 frames`. Crate (`sprite: null`) shows `No custom sprite linked — using default token`, with no `"null"` text and no broken images.
- **U-2a:** picker is one `ability-picker` sheet, `0` nested. `zzzzzz` hides both cards (`display: none`, no box) and shows the empty state alone. `LiNe` hides Basic Attack and leaves Line Shot. Picking Line Shot returns to the Abilities tab with the toast (Undo `74.6x48.0`); a horizontal swipe dismisses the toast and keeps the sheet open.
- **Buttons:** every hittable button in the sheet or toast on the Ability Details sheet (top, reach with toast, scrolled to effect cards with toast, after an effect tap), Basic Attack details, and the Unit sheet Abilities, Art and Stats tabs is at least `44.0x44.0` CSS px (smallest side `44.0`). `0` buttons outside the viewport sideways, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on all three viewports.
- **Screenshots inspected:** Ability Details top, Reach card at `360@1`, after the `1 tile` tap with the bottom toast, scrolled to the effect cards, after selecting `Cut`, the hero after `Cut` at `390`, Back to the Abilities tab, Units `•••` menu. Full-bleed crisp preview, Reach pills and `7x7` grid with the caster centred, calm r62 Maker look, no clipping.

## 6. Non-blocking Notes

- Step size `351` is 1 line over the `350` target, inside the `400` hard cap, as the guide and hand-back state.
- Green needs `CHROME` set to an installed Chrome on this machine, because Playwright's bundled headless shell is absent. See section 3.
- The bottom toast floats over the lower effect cards while open (on `360`, part of `Chain Hook`). The toast is the top hit target there. This is the standing bottom-toast behaviour.
- The earlier knob sections (Range slider and damage) still appear below the effect cards, carried over from the existing ability panel.
- Built-in card summaries read `3 steps · fire` before any built-in is picked and `1 step` / `2 steps` after the first built-in pick, because picking a built-in copies the bundled catalogue into the project (`withFx`, existing behaviour).

## 7. Sign-off

**Verdict: `OK TO OPEN PR & MERGE`.** The tip, trees, base, merge tree, 7/7 blobs, size `351`, pins and scope match. The hand-back is clean and its claims check out. Gates are `1620/1620` with `FLOOR 1620`, and three sequential smokes pass. On all 3 touch viewports the Ability Details sheet is single and non-nested, Reach pills and the `7x7` grid update live with Undo, the effect preview is full-bleed and pixelated, effect cards select with inner scroll kept, and Back restores the Unit sheet `Abilities` tab scroll. The kept U-1a, U-1b and U-2a flows pass. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `b35af2ec`.
