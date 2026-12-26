# Phase 1b Maker Step U-1b r1 Post-merge Check (PR #214)

**Verdict: `PASS`**

- **Checked:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge:** `434b31a6f1315f7e75513ef12ff5bb732a0247df` on `origin/main` (PR #214)
- **Parents:** `066e1be3445101d30f439dc651b12491a8adcb47` + `707f63ddcc1a15ca3639a42e47c3f2ee8d3a3848`
- **Tree:** `d20a3d3d8ad24e7fec0eff0e869239bd0081c155`
- **CEO OK:** `OK to merge 707f63dd`

## 1. Git State

- `origin/main` is `434b31a6f1315f7e75513ef12ff5bb732a0247df`. Parents and tree match the reported values.
- `git diff 707f63dd 434b31a6` is empty (`0` lines). The merge tree is the reviewed branch tip tree. `origin/step/u-1b-r1-chatA` is still `707f63dd`.
- `origin/gh-pages` is still `f025993bfbbb79732a59f7640b80066b013115e5`.
- From `066e1be3` to the merge, the changes are the 5 Files-table files plus the 3 hand-back files.
- **5/5 Files-table blobs match the locked U-1b r1 kit review:**

| File | Merge blob |
|---|---|
| `tests/FLOOR` | `9e8e0f451d44d01535e304511decfecffc543136` |
| `tests/editor/u1a-unit-sheet.test.ts` | `f2196dfded7d73c32f318055afa9128b12d067dd` |
| `tests/editor/u1b-unit-art-preview.test.ts` | `ff0eeb494712b41b3432215c2ff686f3d3c2319b` |
| `tools/maker/app.css` | `99bd4d1f695aa22ef33a6d9b00d74f67d57f0dbe` |
| `tools/maker/units.ts` | `12a2b9112db6a5600483cc2c5ad74e008555575d` |

- **Step size:** `step-size: 211 changed lines (+202 -9)` against `066e1be3`. `tests/FLOOR` is `1612`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched paths vs `066e1be3`:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/`, `docs/` and `package.json` all `0` diff.
- `handback/step-u-1b/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `box-paths PASS`, raw grep `0` hits, `handback paths: 0 hits`.
- Locked QA docs untouched, both mode `444`: kit review `step-u-1b-r1-kit-review.md` sha256 `89437c17d2b547cb6daebc846efb3b3fad03881ad0bfbdd7c2cfdea21719e543`; branch review `step-u-1b-r1-review.md` sha256 `b1c8f7eb0d59104d410f2015606226d3ec5eb21a542892a2f62277fc9e86f795`.

## 2. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1612` tests, `1612` pass, `0` fail, `0` skipped, `check:floor OK (pass 1612, floor 1612)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- On the merge commit, `check:diff` reports that `HEAD 434b31a6` is the base itself, so it checks only uncommitted lines. Rerun with base `066e1be3`: `check:diff findings: 0 (base 066e1be3)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `u1a-unit-sheet.test.ts` + `u1b-unit-art-preview.test.ts`: `7/7` pass. With `units`, `ability-panel`, `add-ability`, `maker-law` and `checkpoint`: `27/27` pass.
- `3x` b2s smoke, sequential, ports `6301`, `6302`, `6303`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 3. Live Headless Chrome Spot-check (touch on, Maker built from merge `434b31a6`)

Viewports `360x800@3` and `390x844@3`. New project, Demo, menu, Units. Same results on both.

- **Units list:** `7` whole-card rows. Tapping the Knight thumbnail opens the Unit sheet.
- **Knight (linked sprite) home:** Preview-on-stage card visible above the tabs with `Abilities` selected. Swatch `92x92` with the floor picture (decoded `512x1056`) and the Knight sprite (source `144x240`, drawn `42.0x56.0`), both `image-rendering: pixelated`. No `<img>`, no `null`/`undefined` text.
- **Tabs:** `Abilities`, `Stats`, `Art`. Each `93.3x48.0` at `360` and `103.3x48.0` at `390`. `0` overlap, `0` horizontal overflow.
- **Knight Art tab:** enlarged swatch `152x152`, sprite drawn `67.2x89.6`, pixelated. Metadata `Sprite: knight-32`, `Linked asset: asset_341db3a88e232227`, `36×48 px · 4×5 frames`. `0` buttons in the Art panel, no `"Coming soon"`.
- **Crate (`sprite: null`):** preview card and Art tab both show the default `thumb("units")` token on the floor swatch, pixelated. The Art tab reads `No custom sprite linked — using default token` and has `0` buttons. No `null`, no `undefined`, no broken image.
- **Single sheet:** one `section.sheet.studio`, `0` nested, on every tab.
- **Stats:** Health `9` to `11` shows the `↺` reset (`48.0x44.0`) and the bottom `Changed · Undo` toast (spans `708` to `784` at `800` tall, `752` to `828` at `844` tall). Undo button `74.6x48.0`. Toast `Undo` restores Health `9` and keeps the sheet open on Stats. `↺` resets Health to `9` and shows the toast again.
- **Buttons:** every visible, hittable button on the Abilities, Stats and Art tabs, and Stats with the toast open, is at least `44.0x44.0` CSS px. `0` pairwise overlap, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections.
- **Screenshots inspected:** Knight home, Knight Art, Knight Stats with the toast, Crate home and Crate Art. Crisp pixelated sprite and floor, calm fallback token, calm r62 Maker look, single sheet, no clipping or overlap.

## 4. Sign-off

**Verdict: `PASS`.** PR #214 is on `origin/main` as `434b31a6`, identical to the reviewed tip `707f63dd`. Blobs, size, pins and hand-back match. Gates are `1612/1612` with `FLOOR 1612`, three sequential smokes pass, and the live Maker spot-check passes on both viewports. `gh-pages` was not changed.
