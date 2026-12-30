# Phase 1c.4 Step SB-1a2 r1 Branch Review: Bake Sketchbook recipe picker

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `0613a00b`)

- **Reviewed:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/sb-1a2-r1-chatA`
- **Tip:** `0613a00b513b7b4138dfac4bce2d9041d96a8e4e` (`docs(handback): step SB-1a2 r1`, tree `67b30eb3053e014623d8ec478436149a6b2b1bea`)
- **Code head:** `f109d75e1612b7b165dbc048c62b36d64aa2b0af` (`feat(maker): step SB-1a2 Bake Sketchbook recipe picker`, tree `bc51de989a659facebf8615c8f53d3ea7ea92f5f`)
- **Base:** `d11f0132f98cb40dd517b61f0ecc6f27ac680fa2` (`docs(maker,qa): add step SB-1a2 r1 kit and kit reviews`), the kit docs commit and `origin/main`, on top of `8801bfaa3229f3006434ce0921a54ae44d4bc4af`
- **`origin/main` at end of review:** `d11f0132f98cb40dd517b61f0ecc6f27ac680fa2`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Guide:** `docs/maker/steps/step-sb-1a2.md`, `629` lines, sha256 `a7584695b746a1145ba3c006d2ef329d3df98d32cf4ceba174b67caaff0fd1df`, matching the approved kit `sb-1a2-v2`.
- **Kit reviews on the branch:** `docs/qa/step-sb-1a2-r1-kit-review.md`, `119` lines, sha256 `834a26120d5fd2d39ccaeb9b8bf1ea25b6a3fbdb638bda256b83faf89928c9ed`, `OK TO SEND` (same content as the locked local v2 re-review); `docs/qa/step-sb-1a2-r1-kit-review-v1.md`, `117` lines, sha256 `eaab035d95b6211ff6617bdb6d48d616443628ad70afe568d20fb6e2334c0465` (v1, NEEDS REWORK).
- **Slice:** raised 48 px indigo recipe button (`recipeButtonHtml`, `tools/maker/sketchbook-picker.ts:75`) and the modal **Choose a recipe** bottom sheet (`pickerSheetHtml`, `tools/maker/sketchbook-picker.ts:77`), rendered as a sibling of `studioShell` (`tools/maker/sketchbook.ts:214`). Escape and a downward grab-swipe of at least `SB_SWIPE_CLOSE_PX` = 40 px close only the picker (`tools/maker/home.ts:803-821`). Lazy row thumbnails through `IntersectionObserver` with a cache capped at `RECIPE_MAX_PROJECT` (`tools/maker/sketchbook-picker.ts:51`). New `tests/tools/sb-1a2-picker.test.ts` (8 tests). `tests/FLOOR` goes from `1750` to `1758`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `0613a00b`, tip tree `67b30eb3`, code head (`HEAD^`) `f109d75e` and code tree (`HEAD^^{tree}`) `bc51de98` all match the reported values. The code head's parent is `d11f0132`, whose parent is `8801bfaa`.
- `git log 8801bfaa..tip`: 3 commits, `d11f0132` (kit docs), `f109d75e` and `0613a00b`. All three have author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. So the branch adds 2 commits on the base, as claimed.
- Merge-base of `origin/main` and the tip is `d11f0132`. `git merge-tree --write-tree origin/main HEAD` exits 0 and writes `67b30eb3053e014623d8ec478436149a6b2b1bea`, the tip tree: clean fast-forward, no conflict.
- `git diff --name-status 8801bfaa d11f0132`: 3 files, 865 insertions, 0 deletions, docs-only.

| Docs-commit file | Change | Lines | sha256 | Locked local copy |
|---|---|---:|---|---|
| `docs/maker/steps/step-sb-1a2.md` | A | 629 | `a7584695b746a1145ba3c006d2ef329d3df98d32cf4ceba174b67caaff0fd1df` | `sb-1a2-v2/step-sb-1a2.md`, match |
| `docs/qa/step-sb-1a2-r1-kit-review-v1.md` | A | 117 | `eaab035d95b6211ff6617bdb6d48d616443628ad70afe568d20fb6e2334c0465` | kit review v1, match |
| `docs/qa/step-sb-1a2-r1-kit-review.md` | A | 119 | `834a26120d5fd2d39ccaeb9b8bf1ea25b6a3fbdb638bda256b83faf89928c9ed` | kit review v2, match |

- **Trial tree.** From the code tree `bc51de98`, removing the three kit docs writes `7da62be7c7fb2d8e1c5078104111783cc718a8d7` exactly, the kit v2 trial tree. No product delta, so there is no delta to report line by line.
- **Scope.** Code commit vs `d11f0132`: exactly the 7 scoped files, 327 insertions, 21 deletions. Hand-back commit vs code head: adds only `handback/step-sb-1a2/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`. Branch vs base: 10 files, +421 −21.
- Files-table blobs and line counts, 7/7 match: `tools/maker/sketchbook-picker.ts` 122 `77d09792`, `tools/maker/sketchbook.ts` 215 `21bdbf9e`, `tools/maker/home.ts` 865 `e59ca847`, `tools/maker/app.css` 357 `f9d851dd`, `tests/tools/sb-1a-sketchbook.test.ts` 103 `aa56394b`, `tests/tools/sb-1a2-picker.test.ts` 106 `03525c9c`, `tests/FLOOR` 1 `11ad8113`.
- **Step size.** `bash scripts/step-size.sh d11f0132f98cb40dd517b61f0ecc6f27ac680fa2`: `step-size: 348 changed lines (+327 -21) against d11f0132: 150-400: normal`, exit 0, inside the 350 target. Against `8801bfaa`: `1213 changed lines (+1192 -21)`, exit 1, because that base also counts the kit docs. The hand-back quotes both lines.
- **Pins 7/7 unchanged** vs base: `tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` `04c152c4`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a`, `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `scripts/check-law.sh` `31fad1cf`, `package-lock.json` `85b42f99`. b2s `sha256sum -c SHA256SUMS`: 4/4 OK.
- **Goldens.** `tests/tools/golden`, `data/recipes`, `data/templates` and `src` are unchanged vs base. `tests/tools/golden/demo-parity.json` sha256 `90dde42a3f1aeec4845ea3d5997e1f6bf06b9ec039bc070309d4eb4a49a86839`. Re-baked `moss-crate@1`: tile 32 `19x27` `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `27x40` `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`, both matching the pins.
- **Box paths.** `node tools/checks/box-paths.ts` on the three hand-back files and on the branch diff: `box-paths PASS`. Raw grep of the branch diff and hand-back files for the box prefixes: 0.

## 2. Gates (fresh anonymous clone, TMPDIR under the workspace)

| Gate | Result |
|---|---|
| `npm ci` | exit 0 |
| `npx tsc --noEmit -p tsconfig.json` | exit 0, no output |
| `npx tsc -p tools/tsconfig.json --noEmit` | exit 0, no output |
| `eslint --max-warnings 0` | exit 0 |
| `npm run green` | exit 0; tests 1758, suites 9, pass 1758, fail 0, cancelled 0, skipped 0, todo 0; `check:floor OK (pass 1758, floor 1758)`; depcruise `224 modules, 658 dependencies`, no violations; `check:state OK`; `check:law OK`; `check:diff findings: 0 (base d11f0132)` |
| Focused suites (`sb-1a-sketchbook`, `sb-1a2-picker`, `f1-look-kit`, `f4a-tools`, `maker-law`) | tests 30, pass 30, fail 0; SB-1a2 file alone 8/8 |
| `npx depcruise --config .dependency-cruiser.cjs src tools` | exit 0; `426 modules, 1427 dependencies`, no violations, no circular import (the v1 kit cycle is gone) |
| `npx depcruise --config .dependency-cruiser.cjs src` | exit 0; `224 modules, 658 dependencies`, no violations |
| b2s smoke, port 9341 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| b2s smoke, port 9342 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| b2s smoke, port 9343 (solo) | exit 0, 37 ok, 0 FAIL, `SMOKE PASS` |
| f4b1 smoke, port 9344 (solo) | exit 0, 14 ok, 0 FAIL, `SMOKE PASS` |

- The four smokes ran one after another. Before each, no other smoke or headless Chrome was running. Ports 6081 and 5903 were not used.
- Each b2s run: GL equals the JS reference with 0 px off by more than 2, worst 1 (4 such lines). HUD ungraded: `0 of 631800 px` differ outside the board at 390 and `0 of 583200 px` at 360.

### Check 11 (zoom walk) per run

Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Run | Check 11 @390 | p95 @390 | Check 11 @360 | p95 @360 |
|---|---|---:|---|---:|
| b2s 1 | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0 | 2.90 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0 | 3.30 ms |
| b2s 2 | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0 | 3.10 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0 | 2.90 ms |
| b2s 3 | ok; texStorage2D 0, GL canvas 1216x2048 unchanged, 2D canvas resizes 0 | 2.90 ms | ok; texStorage2D 0, GL canvas 1088x1920 unchanged, 2D canvas resizes 0 | 3.30 ms |

- Engine Architect's single earlier failure (check 11 @390, 2D canvas resizes 4, p95 4.10 ms) did not reproduce: 0 of 3 solo runs failed at 390 or 360.

## 3. Visual recheck on the built branch

Built Maker (`tools/maker/build.ts`), served at `/maker/`, headless Chrome, touch taps. Fresh demo project → More → Bake Sketchbook. Boxes are `getBoundingClientRect()` in CSS px, listed as [x, y, w, h, right, bottom]. Page errors 0 on every viewport.

| Viewport | Closed recipe button | Closed Bake | Open picker sheet | Open close button | Open first row |
|---|---|---|---|---|---|
| 390×844 DPR 3 | [25, 98, 270.56, 48, 295.56, 146] | [12, 782, 366, 52, 378, **834**] | [0, 220, 390, **624**, 390, 844] | [334, 242, **44**, **44**, 378, 286] | [14, 309, 362, 78, 376, 387] |
| 360×800 DPR 3 | [25, 98, 240.56, 48, 265.56, 146] | [12, 738, 336, 52, 348, **790**] | [0, 210, 360, **590**, 360, 800] | [304, 232, **44**, **44**, 348, 276] | [14, 299, 332, 78, 346, 377] |
| 360×800 DPR 1 | [25, 98, 240.56, 48, 265.56, 146] | [12, 738, 336, 52, 348, **790**] | [0, 210, 360, **590**, 360, 800] | [304, 232, **44**, **44**, 348, 276] | [14, 299, 332, 78, 346, 377] |

Other closed controls:
- 390×844: back [16, 16, 48, 44, 64, 60]; 1×, 2×, 4×, Grid and Foot at y=705, h=44, bottom=749, widths 58.66, 58.67, 58.67, 68, 68, from x=25 to right=365.
- 360×800 (both DPR): back [16, 16, 48, 44, 64, 60]; the same five at y=661, h=44, bottom=705, widths 55.33, 55.34, 55.33, 58, 58, from x=25 to right=335.

### Results on all three viewports, closed and open

- **Sheet size:** height `624` at 390×844 and `590` at 360×800, bottom equal to `innerHeight`, right equal to `innerWidth`. Decoded open screenshots: the centre column turns from the dimmed scrim to white `(255, 255, 255)` exactly at CSS y `220` (390×844) and `210` (360×800), matching the measured sheet top. Sheet height rule `tools/maker/app.css:338`.
- **Close button** `44×44`, fully inside the sheet (`tools/maker/app.css:345`).
- **Bounds and tap targets:** 0 controls outside the viewport, 0 controls under 44 px (smallest 44×44 close, 48×44 back), 0 clipped text, no page scroll (scrollHeight = clientHeight: 844/844 and 800/800), `nestedStudio` 0. The `[data-studio="sketchbook"]` reset is kept (`tools/maker/app.css:310`).
- **Overlaps:** 0 button-to-button overlaps, closed or open. The raw overlap scan counted 2 pairs when open, both between the full-screen scrim `div` (`data-act="sb:pick:close"`, which sits behind the sheet) and the close button and the row; that is the intended layering, not a visual overlap.
- **Bottom safe area (open):** simulated `.sb-pick-sheet` `padding-bottom` 34 and 48: sheet and close boxes unchanged, 0 outside, 0 small. List `clientHeight` 547 → 513 → 499 at 390×844 and 513 → 479 → 465 at 360×800.
- **Lazy thumbnails:** first-row thumbnail canvas `48x48` with `1623` non-transparent pixels on every viewport.
- **Preview pixels (closed):** the Moss Crate crop is `180×264` device px at DPR 3 with 8 colours and `0` non-uniform 4×4 blocks (2970 blocks), so the 4× scaling is crisp; `60×88` at DPR 1 with 8 colours.
- **Look:** calm r62 light sheet, background `rgb(255, 255, 255)`; selected row highlight `(255, 243, 196)`. Inline inspection of the screenshots: recipe button with name, `v1` and chevron (chevron points up while open), rounded Bake fully visible, sheet header, grab handle, close button and rows fully drawn, nothing overlapping or clipped.

### Close triggers, focus and aria

- Close button tap, `Escape`, scrim tap (top centre) and a 55 px downward touch swipe on the grab handle each closed the picker (`pickLayers` 0), kept the Sketchbook open (`sbNodes` 1) and returned focus to `sb:pick:open`, on all three viewports. A 25 px swipe left the picker open.
- While the picker is open, `elementFromPoint` at the Bake centre returns the picker list, so the scrim and sheet block the controls behind.
- aria: sheet `role="dialog"`, `aria-modal="true"`, `aria-labelledby="sb-pick-title"` → "Choose a recipe"; recipe button is a `BUTTON` with `aria-haspopup="dialog"`, `aria-expanded` `false` closed and `true` open, label "Choose recipe, current Moss Crate, version 1"; close button `aria-label="Close"`; current row `aria-current="true"` with text "✓ Current". Subtitle "1 recipe in this project".
- Tab from the close button goes to `sb:pick:ref:moss-crate@1`, then leaves the sheet (BODY, then `m:switch` and stage cells). See note 3.

### 31-recipe project (live OPFS, all three viewports)

Demo project with 30 extra recipe files written into its OPFS `recipes/` folder (31 recipe files, 28 ids), reloaded and reopened.

- 31 rows; subtitle "28 recipes · 31 versions in this project". Order groups alphabetically by name; `blue-gem@2` before `blue-gem@1` with `Latest`; `moss-crate@10` (`Latest`) → `moss-crate@2` → `moss-crate@1`, then `oak-box@1`; duplicate-name rows show the id: `19×27 px · moss-crate`, `19×27 px · oak-box`.
- Row heights 78 (current row, with tag) and 70, all ≥ 64.
- **Scrolling:** list `scrollHeight` `2474` vs `clientHeight` `547` (390×844) and `513` (360×800). Touch drags scrolled the list to the bottom (scrollTop `1927` at 390, `1961` at 360); header stayed fixed (head top `238` / `228`), sheet unchanged, page did not scroll, picker stayed open.
- **Lazy thumbnails:** on open, the 7 visible rows were painted (1623 non-transparent px each) and the 24 off-screen rows were not; after scrolling to the bottom all 31 were painted, and every visible row was painted.
- 40-character name "Ancient Mossy Golden Treasure Chest Mark": ellipsis in the row (scrollWidth 324 vs clientWidth 236 at 390, 206 at 360) and in the recipe button (338 vs 179 at 390, 149 at 360); `v1` badge width 31.91 and chevron width 16 unchanged; full name in the accessible label.
- Picking `blue-gem@2` closed the sheet, changed the button to "Emerald Crate" `v2` and returned focus to `sb:pick:open`. Reopening showed "✓ Current" on `blue-gem@2`, scrolled so the current row is fully visible (list scrollTop `17` at 390, `51` at 360). Tapping the current row closed the sheet and left the preview canvas hash unchanged (`1506675877`, 76x108, before and after).
- **Law 10:** OPFS files before opening the Sketchbook and after opening, scrolling, picking, reopening and closing: 58 files, 0 changed, on all three viewports. Demo project (28 files): 0 changed on all three viewports.

### Clock, performance, leaks

- `requestAnimationFrame` calls over a 600 ms idle wait: `0` with the picker closed and `0` with it open, on each viewport. Added lines contain 0 `requestAnimationFrame`, timer, `Math.random` or clock calls. The only `requestAnimationFrame` in `tools/maker` is the pre-existing `tools/maker/fx-strip.ts:35`; in `src` it stays in `src/runtime/host/raf-driver.ts`.
- 8 picker open/close cycles on each viewport: DOM elements `304` open and `284` closed, identical every cycle; JS event listeners `42` open and closed, constant; 0 leftover `.sb-pick-layer` nodes. 8 Sketchbook close/open cycles: `256` closed and `284` open, 0 leftover `[data-studio="sketchbook"]` nodes. No leak.

## 4. Build law, network, phone rows

- Added `tools` lines (219): 0 network calls (`fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `EventSource`), 0 AI references, 0 storage writes. Page requests outside the local server during the probes: 0 (only same-origin `blob:` URLs).
- Added CSS lines: 0 raw hex, `rgb(` or `rgba(` colours; tokens only.
- Law 12: the `??` right sides in added lines are the named `ZERO` or a `new Set` expression; 0 bare numeric literals. Test file uses `NONE_STR`. No new `kind ===`. No `tablist`.
- Law 13: the thumbnail cache is a `Map` capped at `RECIPE_MAX_PROJECT` (256) (`tools/maker/sketchbook-picker.ts:51`), cleared on open, close and reset (`tools/maker/sketchbook.ts:76`, `:80`, `:105`); the observer is disconnected on re-mount, close and reset.
- One clock: no new animation loop; the picker is event-driven.
- UNIT and TILE pipes: the slice adds no runtime path; thumbnails and preview use the existing `bakeRecipe` and the stage's resolved tile.
- Own entry/pack: Maker entry stays `tools/maker/home.ts`; no new entry or pack.
- No copied chess trees. No scope creep: only the 7 scoped files.
- No trailing blank line at the end of any of the 7 changed files.
- `src/`, `scripts/`, `tools/play-stage`, `tools/play-game`, `package.json` and `package-lock.json` unchanged vs base. Built output vs base `d11f0132`: `play-stage` (192 files) and `play-game` (164 files) are byte-identical except the `commit` field of `build.json`; no play-stage or play-game file mentions the Sketchbook. The Maker output differs only in `app.css`, `home.js`, `sketchbook.js` and the new `sketchbook-picker.js`. The only `turnTag` caller is `src/runtime/render/fx-look.ts:79`. No runtime or play path change, and the slice is maker-only, so **no phone rows are needed**.

## 5. Hand-back vs code

- `handback/step-sb-1a2/r1/changed-files.txt` is byte-identical to `git diff --name-status d11f0132 f109d75e`. `stat.txt` is byte-identical to `git diff --stat d11f0132 f109d75e`. `HANDBACK.md` is 79 lines.
- Green 1758/0, floor 1758, both tsc 0, depcruise src+tools 426/1427/0, focused 30/30, step-size 348 (+327 −21), pins, Files-table blobs and test sha256 values (`bb859f60…` SB-1a2 test, `a2fcd70e…` SB-1a test) all match this review.
- Smoke claims (b2s 37 ok, GL lines, HUD lines, check 11 resizes 0, f4b1 14 ok) match this review's runs.
- VIEW claims (`HANDBACK.md:42-45`): sheet 624/590, close 44×44 at left 334 top 242 and left 304 top 232, recH 48, Bake bottom 834/790, thumb opaque 1623, Escape and scrim focus return all match this review.
- Pins section: `HANDBACK.md:54` gives the SHA256SUMS file sha256 `cb9e37b4…` and `:55` the `src/types/core-types.ts` sha256 `897d51db…`; both are correct content hashes, and the blobs match the pins.

## 6. Non-blocking notes

1. **Hand-back gh-pages tip.** `HANDBACK.md:61` says the remote gh-pages tip at hand-back was `f025993bfbbb79732a59f7640b80066b013115e5`. The remote gh-pages tip is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (2026-12-26 16:19 UTC+0); `f025993b` is the previous gh-pages commit (2026-12-25 03:25 UTC+0). Nothing was published by this step.
2. **check:diff wording.** `HANDBACK.md:21` quotes the pre-commit form `HEAD d11f0132 is the base itself (main)`; this review's run on the committed tip prints `check:diff findings: 0 (base d11f0132)`. Same finding count.
3. **Keyboard focus is not trapped in the dialog.** Tab from the last row moves focus to controls behind the sheet (`m:switch`, stage cells). Touch is blocked by the scrim, and the Done-means line does not require a focus trap. Observation for a later accessibility slice.
4. **check 11 flake.** Engine Architect's one failure did not reproduce in 3/3 solo runs.
5. **Carried from the kit reviews, observation only:** a project holding valid `moss-crate@1` plus an unparseable `recipes/broken@1.json` still fails to parse. Does not block SB-1a2.

## 7. Screenshots (mode 444, inspected inline)

Folder `sb-1a2-qa-shots-build/`, 24 PNGs, for each of `390x844-dpr3`, `360x800-dpr3`, `360x800-dpr1`:
- `-closed.png`, `-open.png`, `-open-inset34.png` (simulated bottom inset 34)
- `-multi31-open.png`, `-multi31-scrolled.png`, `-multi31-picked.png`, `-multi31-reopen.png`, `-multi31-longname.png`

## 8. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `0613a00b`. No must-fix items.
