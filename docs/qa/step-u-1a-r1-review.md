# Phase 1b Maker Step U-1a r1 Branch Review: Units List, Bottom Toast, Unit Sheet Home & Tabs, Stats Inline Reset

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `step/u-1a-r1-chatA`
- **Tip:** `033a907442c3dfc3f3d10a05e3eaebf5880246c8`, tree `fd06ca6409f34184cb6f4e24faabc81bb7fc82f4`
- **Code head:** `0cf14c2cb28f87adbfd183fbb1286185a9bbb844`, tree `557ac146717be5b2f89e62f339796a5e89d957f9`
- **Base:** `origin/main` `0b7f15a7d19f3cf817c967b77f4df2641bee7d3e` (U-1a r1 kit commit). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Git, Mergeability, Blobs, Size, Pins

- Tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) match the reported values. The code head's parent is `0b7f15a7`. Merge-base of `origin/main` and the tip is `0b7f15a7`.
- Both branch commits are authored and committed by `G-TileEngine@users.noreply.github.com`. The range has `0` merge commits.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with no conflicts. The merge tree is `fd06ca6409f34184cb6f4e24faabc81bb7fc82f4`, the same as the tip tree.
- The tip adds only the 3 hand-back files on top of the code head. From `origin/main` to the code head, the only changes are the 6 Files-table files.
- `docs/maker/steps/step-u-1a.md` on `origin/main` is `578` lines, sha256 `990137f5209dfad97662b9db7fc2361ea7eab99632d5d8c07065ad26b1a1b6d1`, byte-identical to the locked kit guide.
- **6/6 Files-table blobs match the locked U-1a r1 kit review:**

| File | Branch blob |
|---|---|
| `tests/FLOOR` | `bc53f50fc41001b15824b185907439c81465770d` |
| `tests/editor/u1a-unit-sheet.test.ts` | `11822d6828884290c5e27beff5ea877766a8ce33` |
| `tools/maker/app.css` | `d7af626ec66a826075dbb996e2bf6a3d8983616b` |
| `tools/maker/home.ts` | `699dc8f78f4c0a5eaeeca0daf20b9c4ffb30ae6b` |
| `tools/maker/studio.ts` | `598139b390291790c5679eceab524a818b2c9fa9` |
| `tools/maker/units.ts` | `b5285ab34af47bac607d62ec17b92fb033a9408a` |

- **Step size:** `step-size: 341 changed lines (+304 -37)` against `0b7f15a7`, inside the `350` target and the `400` cap. `tests/FLOOR` is `1609`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched paths:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/`, `docs/` and `package.json` all `0` diff from `origin/main` to the tip.
- Locked kit review `step-u-1a-r1-kit-review.md` untouched, mode `444`, sha256 `731e714c3b76850c360d4ce0e68d9e2e120071b13575e1e1ebec15f0cce5ff1d`. The copy committed on `origin/main` has the same sha256 and `85` lines.

## 2. Hand-back Audit

- `handback/step-u-1a/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts` on that folder: `box-paths PASS`. Raw grep: `0` hits. `handback-paths.py handback/step-u-1a`: `handback paths: 0 hits`.
- `node tools/checks/qa-verify.ts pr --branch origin/step/u-1a-r1-chatA --base 0b7f15a7d19f3cf817c967b77f4df2641bee7d3e --guide docs/maker/steps/step-u-1a.md --skip-green`: exit `0`, `qa-verify PASS`.
- Claims checked against the branch:
  - Guide sha256 `990137f5...` and `578` lines: match.
  - Base `0b7f15a7`, its parent `42ec1076`, code head `0cf14c2c`, code tree `557ac146`: match. The kit commit adds only the guide (`578`) and the kit review (`85`), `663` lines.
  - `changed-files.txt` and `stat.txt` match `git diff` from the kit commit to the code head (`6` files, `+304 -37`).
  - Shipped sha256 values match: `tests/editor/u1a-unit-sheet.test.ts` `25e340bfd5b5f983655c9913e6fe050a7b4851f33b7abac0d9a8e067eadf6284`; `tools/maker/units.ts` `fb9a3e4776fa521cd199f9718dd041c0bd10b5d494f29469fbb6de938cab8e8a`.
  - The six blobs quoted in the hand-back match the Files table.
  - Step size against the kit commit is `341 (+304 -37)`. Against `42ec1076` it is `1004 (+967 -37)`, exit `1`, and the extra `663` lines are the two kit docs. That explanation is correct.
  - Green `1609/1609`, `FLOOR 1609`, and the new file has `4` tests: match this review.
  - Line references match: whole-card tap at `tools/maker/units.ts:127`; menu with `Edit` above `Delete` at `tools/maker/units.ts:143`; `TOAST_SWIPE_PX = 28` at `tools/maker/studio.ts:59`; scroll helper `studioScrollKey` at `tools/maker/studio.ts:61`; `home.ts:54`, `home.ts:94` (`patchStage`) and `home.ts:303` (`saveStage`) point at the named code; `chrome.ts:44` sets the Play label to `Test`.
  - Pins and `gh-pages` `f025993b` match.
- CEO mention: only the standing rule that Chief Of Staff publishes after the CEO's typed OK. No false design attribution.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1609` tests, `1609` pass, `0` fail, `0` skipped, `check:floor OK (pass 1609, floor 1609)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base 0b7f15a7)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- `node --test tests/editor/u1a-unit-sheet.test.ts`: `4/4` pass. With `units`, `ability-panel`, `add-ability`, `maker-law` and `checkpoint`: `24/24` pass.
- `3x` b2s smoke, sequential, ports `6261`, `6262`, `6263`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. Live Headless Chrome (touch on, Maker built from tip `033a9074`)

Viewports `360x800@3`, `360x800@1`, `390x844@3`. Demo project, More, Units. Results were the same on all three viewports unless noted.

- **Units list:** `7` whole-card rows. No chevron, no "Tap card to edit", no literal `⋯`/`▶`.
- **`•••` menu:** sheet titled with the unit name, buttons `Edit`, `Delete`, `Close` in that order. The Unit sheet is not opened. Tapping `Edit` opens the Unit sheet.
- **Whole-card tap:** tapping the card's own padding (target is the `div.card`) opens the Unit sheet.
- **Unit sheet:** `document.querySelectorAll('.sheet.studio .sheet.studio').length === 0`, one `section.sheet.studio`. Tabs `Abilities:true`, `Stats:false` on open. No `"Coming soon"`, no Art tab.
- **Stats edit:** Health `9` to `11` shows the `↺` reset (`48.0x44.0`) and the bottom `Changed · Undo` toast (`toast above`, `pointer-events: auto`). Toast spans `708` to `784` in an `800` tall viewport and `752` to `828` in an `844` tall viewport. Undo button `74.6x48.0`.
- **Reset and Undo:** `↺` resets Health to `9` and shows the toast. Toast `Undo` restores Health `11`, keeps the Unit sheet open, and stays on Stats.
- **Swipe:** a right swipe of about `80` px and a left swipe of about `60` px dismiss the toast and keep the value and the open sheet. A `10` px swipe leaves it.
- **Scroll preservation:** with the viewport shortened to `420` px tall, `.studio-body > .body` scrolls (`558/335`, and `502/335` at `390` wide). Scrolled to the bottom (`223`, or `167` at `390`), an Attack edit, the Attack reset and toast Undo all keep `scrollTop`. Switching tabs returns to the top, as the guide says.
- **Buttons:** every visible, hittable button on the Units list, the `•••` menu, the Abilities tab and the Stats tab with the toast open is at least `44.0x44.0` CSS px. `0` pairwise overlap, `0` horizontal overflow.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on all three viewports.
- **Screenshots inspected:** Units list, `•••` menu, Abilities tab and Stats tab with `↺` and the bottom toast. Calm r62 Maker look, single sheet, no double frame, no clipping or overlap.

## 5. Non-blocking Notes

- The hand-back records Node `v22.24.0` on the builder machine. This review ran Node `v24.24.0`. The gates passed here either way.
- The hand-back says `npm ci` was not re-run on the builder because `node_modules` was already installed. This review ran `npm ci` fresh.
- As in the kit review: Redo (`u:redo`) is wired and unit-tested, but no Redo control is shown in the Maker. Not required by the U-1a scope.

## 6. Sign-off

**Verdict: `OK TO OPEN PR & MERGE`.** The branch matches the locked U-1a r1 kit review blob for blob, the hand-back claims check out, `qa-verify pr` passes, the gates are `1609/1609` with `FLOOR 1609`, three sequential smokes pass, and every U-1a flow passed live on all three touch viewports. Merge still needs the CEO's typed OK naming `033a9074`.
