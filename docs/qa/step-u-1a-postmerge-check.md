# Phase 1b Maker Step U-1a r1 Post-merge Check (PR #213)

**Verdict: `PASS`**

- **Checked:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge:** `a85b9b9a44c7c464d6be5ff629e8b60dffacb3b1` on `origin/main` (PR #213)
- **Parents:** `0b7f15a7d19f3cf817c967b77f4df2641bee7d3e` + `033a907442c3dfc3f3d10a05e3eaebf5880246c8`
- **Tree:** `fd06ca6409f34184cb6f4e24faabc81bb7fc82f4`
- **CEO OK:** `OK to merge 033a9074`

## 1. Git State

- `origin/main` is `a85b9b9a44c7c464d6be5ff629e8b60dffacb3b1`. Parents and tree match the reported values.
- `git diff 033a9074 a85b9b9a` is empty (`0` lines). The merge tree is the reviewed branch tip tree. `origin/step/u-1a-r1-chatA` is still `033a9074`.
- `origin/gh-pages` is still `f025993bfbbb79732a59f7640b80066b013115e5`.
- From `0b7f15a7` to the merge, the changes are the 6 Files-table files plus the 3 hand-back files.
- **6/6 Files-table blobs match the locked U-1a r1 kit review:**

| File | Merge blob |
|---|---|
| `tests/FLOOR` | `bc53f50fc41001b15824b185907439c81465770d` |
| `tests/editor/u1a-unit-sheet.test.ts` | `11822d6828884290c5e27beff5ea877766a8ce33` |
| `tools/maker/app.css` | `d7af626ec66a826075dbb996e2bf6a3d8983616b` |
| `tools/maker/home.ts` | `699dc8f78f4c0a5eaeeca0daf20b9c4ffb30ae6b` |
| `tools/maker/studio.ts` | `598139b390291790c5679eceab524a818b2c9fa9` |
| `tools/maker/units.ts` | `b5285ab34af47bac607d62ec17b92fb033a9408a` |

- **Step size:** `step-size: 341 changed lines (+304 -37)` against `0b7f15a7`. `tests/FLOOR` is `1609`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched paths vs `0b7f15a7`:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/`, `docs/` and `package.json` all `0` diff.
- `handback/step-u-1a/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `box-paths PASS`, raw grep `0` hits, `handback paths: 0 hits`.
- Locked QA docs untouched, both mode `444`: kit review `step-u-1a-r1-kit-review.md` sha256 `731e714c3b76850c360d4ce0e68d9e2e120071b13575e1e1ebec15f0cce5ff1d`; branch review `step-u-1a-r1-review.md` sha256 `eb1486c975b9cfd5e053737babc5c63c396c9fcbe365afaa1932af44252a351e`.

## 2. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1609` tests, `1609` pass, `0` fail, `0` skipped, `check:floor OK (pass 1609, floor 1609)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- On the merge commit, `check:diff` reports that `HEAD a85b9b9a` is the base itself, so it checks only uncommitted lines. Rerun with base `0b7f15a7`: `check:diff findings: 0 (base 0b7f15a7)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `node --test tests/editor/u1a-unit-sheet.test.ts`: `4/4` pass. With `units`, `ability-panel`, `add-ability`, `maker-law` and `checkpoint`: `24/24` pass.
- `3x` b2s smoke, sequential, ports `6271`, `6272`, `6273`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 3. Live Headless Chrome Spot-check (touch on, Maker built from merge `a85b9b9a`)

Viewports `360x800@3` and `390x844@3`. Demo project, More, Units. Same results on both.

- **Units list:** `7` whole-card rows, no chevron, no "Tap card to edit", no literal `⋯`/`▶`.
- **`•••` menu:** `Edit`, `Delete`, `Close` in that order; the Unit sheet is not opened. `Edit` opens the Unit sheet.
- **Whole-card tap:** tapping the card's own padding (target is the `div.card`) opens the Unit sheet.
- **Unit sheet:** `0` nested `.sheet.studio`, one `section.sheet.studio`. `Abilities` selected by default, `Stats` present, no `"Coming soon"`, no Art tab.
- **Stats edit:** Health `9` to `11` shows the `↺` reset (`48.0x44.0`) and the bottom `Changed · Undo` toast (spans `708` to `784` at `800` tall, `752` to `828` at `844` tall). Undo button `74.6x48.0`.
- **Reset and Undo:** `↺` resets Health to `9` and shows the toast. Toast `Undo` restores `11` and keeps the Unit sheet open on Stats.
- **Swipe:** a right swipe of about `80` px dismisses the toast and keeps Health `10` and the open sheet.
- **Buttons:** every visible, hittable button on the Units list, the menu, the Abilities tab and the Stats tab with the toast open is at least `44x44` CSS px. `0` overlap, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections.
- **Screenshots inspected:** Units list, `•••` menu, Abilities tab, Stats tab with `↺` and the bottom toast. Calm r62 Maker look, single sheet, no clipping or overlap.

## 4. Sign-off

**Verdict: `PASS`.** PR #213 is on `origin/main` as `a85b9b9a`, identical to the reviewed tip `033a9074`. Blobs, size, pins and hand-back match. Gates are `1609/1609` with `FLOOR 1609`, three sequential smokes pass, and the live Maker spot-check passes on both viewports. `gh-pages` was not changed.
