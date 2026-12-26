# Phase 1b Maker Step U-2a r1 v2 Branch Review: Abilities Tab Cards, Bottom Add & Restyled Picker with Search on Top

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/u-2a-r1-chatA`
- **Tip:** `eafca4da2877504017fb254329d4d0555f84bef7` (tree `92a7ca3cf98ef8cdbc3ae44c1e28129ad297865d`)
- **Code head:** `60798e0423f724468b850760142a6bdfa3906c98` (tree `58fc8b1c0a209675e339aedd4d7384644d324da5`)
- **Base:** `origin/main` `068d4e6f48f24ebee1caf9e2db59054dee858e65` (U-2a r1 v2 kit commit). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`. Both unchanged at the end of the review.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) match the reported values. Commits on the branch: `60798e0` `feat(maker): step U-2a abilities picker`, then `eafca4d` `docs(handback): step U-2a r1`.
- `origin/main` is `068d4e6f48f24ebee1caf9e2db59054dee858e65`, and the merge-base of `origin/main` and the tip is the same commit.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with `0` conflicts. The merge tree is `92a7ca3cf98ef8cdbc3ae44c1e28129ad297865d`, equal to the tip tree.
- `origin/main` to code head changes exactly the 8 Files-table files (`+288 -38`). The tip adds only the 3 hand-back files on top of the code head.
- `docs/maker/steps/step-u-2a.md` on `origin/main`: `604` lines, sha256 `3f187cb4b0d0c1459c1eb917a96909a2563f6d11bb7cebebf258ecd2a95ae924`. Unchanged on the branch.
- **8/8 blobs match the locked U-2a r1 v2 kit review byte-for-byte:**

| File | Action | Branch blob | Kit review blob |
|---|---|---|---|
| `tests/FLOOR` | M | `eff9e161f00715d3eca588184ebb26b2d5dcc19a` | same |
| `tests/editor/u2a-abilities-picker.test.ts` | A | `6e9ab1b45efbbbf1dc2cd5c280b3468c54c698e6` | same |
| `tools/maker/ability-panel.ts` | M | `0e42135fc42a10bcad97a7d9c8a4c64dccf495af` | same |
| `tools/maker/add-ability.ts` | M | `971881da625712f3e8d78e66b1355435011b2b7c` | same |
| `tools/maker/app.css` | M | `6e7ef95b45d1d26038b23587d5d641f15b39d6e3` | same |
| `tools/maker/home.ts` | M | `9a3fb9afeb46d91ccaaff39a95f0e4462681be8d` | same |
| `tools/maker/studio.ts` | M | `1ca7ecc83d31cb6735e886ff95c7d160a6526d42` | same |
| `tools/maker/units.ts` | M | `7773e6738d70ab3d31417eaa24337975646dcdc1` | same |

- `tests/FLOOR` reads `1616`.
- **Step size:** `step-size: 326 changed lines (+288 -38) against 068d4e6f`, inside the `350` target and the `400` hard cap.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees:** `src/`, `tools/play-stage/`, `tools/export/`, `scripts/`, `docs/` and `package.json` all `0` diff from `origin/main` to the tip, apart from the hand-back folder, which is new under `handback/`.
- **Locked kit reviews untouched:** v1 `step-u-2a-r1-kit-review.md` `53698da68e687b8c3edccfa224d47b8cdda7b9da6a5765a090d591a191ac4efd`, mode `444`; v2 `step-u-2a-r1-v2-kit-review.md` `50ffa392cd17a9a2da98f397821a91684889eb22effe878b59ff946fef101c9c`, mode `444`.

## 2. Hand-back Audit

- `handback/step-u-2a/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-u-2a/r1`: `box-paths PASS`. Raw grep for box paths: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-u-2a`: `handback paths: 0 hits`.
- `node tools/checks/qa-verify.ts pr --branch origin/step/u-2a-r1-chatA --base 068d4e6f48f24ebee1caf9e2db59054dee858e65 --guide docs/maker/steps/step-u-2a.md --skip-green`: `qa-verify PASS`, exit `0`.
- **`qa-verify pr` without `--skip-green`:** with `TMPDIR` set to a folder under the workspace it gives `qa-verify PASS`, exit `0`, both with and without `PLAYWRIGHT_CORE`. With `TMPDIR` unset it gives `qa-verify FAIL (1 reasons)`: `pr: npm run green failed (status 1, pass 1603 < floor 1616)`. Running `npm run green` directly with `TMPDIR` unset reproduces `pass 1603`, `fail 13`. All 13 failures are checker tests (`checks-box-paths`, `checks-kit-presend`, `checks-pixel-proof`) that stop with `TMPDIR must be set; this test does not use the system temp folder`. So the `1603` result comes from `TMPDIR` being unset, not from `PLAYWRIGHT_CORE` and not from this branch. With `TMPDIR` set, the clean `npm run green` on the tip passes `1616/1616`.
- **Claims checked against the branch, all correct:**
  - Base `068d4e6f` (parent `95d03c66`), code head `60798e04`, code tree `58fc8b1c`, branch name.
  - Guide sha256 `3f187cb4...`, `604` lines.
  - `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` from the base to the code head.
  - Shipped sha256s: `u2a-abilities-picker.test.ts` `f691c51f...`, `units.ts` `d54ad4f4...`, `ability-panel.ts` `844ed4c8...`. All 8 blobs listed match.
  - Step size `326 (+288 -38)` against `068d4e6f`. Against `95d03c66` it prints `1130 (+1092 -38)`; the extra `804` lines are the three kit docs (`604 + 109 + 91`), as the hand-back says.
  - Green `1616/1616`, `FLOOR 1616`, the 20/20 targeted run, b2s `37 ok`, `SMOKE PASS`, pins, gh-pages `f025993b`.
  - Code line references all point at the stated code: `units.ts:25` `DEFAULT_TAB = "abilities"`; `ability-panel.ts:15` `MAX_CARD_TAGS = 3`; `ability-panel.ts:88` empty line; `ability-panel.ts:91` `ability-foot`; `units.ts:220` `addOpen()`; `add-ability.ts:50` Search input; `app.css:278` hidden rule; `u2a-abilities-picker.test.ts:63` rule assertion; `studio.ts:59` `MAX_SCROLL_KEYS = 8`; `add-ability.ts:91` `Changed · Undo`; `home.ts:54`, `home.ts:94`, `home.ts:307`; `chrome.ts:44` Test label. The three pre-existing prose ellipses (`home.ts:166`, `effects.ts:55`, `build-sheet.ts:5`) are where stated, and none is on an added line.
- CEO attributions: the only CEO mention is the standing rule that Chief Of Staff publishes only after the CEO's typed OK. No false attribution.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green` (tip, `TMPDIR` set): `1616` tests, `1616` pass, `0` fail, `0` skipped, `check:floor OK (pass 1616, floor 1616)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base 068d4e6f)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- `u2a-abilities-picker` `4/4`. The 8 related editor files (`u2a-abilities-picker`, `u1b-unit-art-preview`, `u1a-unit-sheet`, `units`, `ability-panel`, `add-ability`, `maker-law`, `checkpoint`) together `31/31`. The hand-back's 5-file set (`u2a`, `u1b`, `u1a`, `f5-abilities-effects`, `f2b-my-games`) `20/20`.
- `3x` b2s smoke, sequential, ports `6331`, `6332`, `6333`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. Live Headless Chrome (touch on, Maker built from tip `eafca4da`)

Viewports `360x800@3`, `360x800@1`, `390x844@3`. New project, Demo, Create, menu, Units. Same result on all three viewports unless noted.

- **Archer Abilities tab (default):** `Abilities` selected, Preview-on-stage card shown. 2 restyled cards, each with a 25-cell 5x5 mini diagram, name, summary, pill tags (3 and 2), card `Test` and `×`. `Add ability` is at the bottom of the tab (`296x48` at `360`, `326x48` at `390`).
- **Knight Abilities tab:** no equipped abilities, so it shows `No abilities yet. Add one below.` and `Add ability` at the bottom (`296x48` at top `588`). No `"Coming soon"`.
- **Picker:** one `section.sheet.studio[data-studio="ability-picker"]`, `0` nested. Search field at the top (`48.0` tall, top `119`), above the first card (top `271`).
- **M1, `zzzzzz`:** typed one character at a time; focus stayed in the field and the caret advanced 1 to 6. Both picker cards `hidden`, `display: none`, `boundingBox() === null`. `No abilities match your search.` shown alone (`display: block`).
- **M1, `LiNe`:** Basic Attack `display: none`, bounding box `null`. Only Line Shot visible (`display: flex`, `296x84.4` at `360`, `326x64.0` at `390`). Empty state `display: none`, box `null`. Focus kept, caret 1 to 4.
- **M1, `BASIC`:** only Basic Attack visible; Line Shot `display: none`, box `null`.
- **Cleared:** both cards back to `display: flex`.
- **Add and Undo:** tapping Line Shot returns to the Unit sheet `Abilities` tab with the new card marked `data-just-added` and the bottom `Changed · Undo` toast (Undo `74.6x48.0`). Toast `Undo` removes it and keeps the sheet open.
- **Remove and Undo:** card `×` removes the ability and shows the toast; `Undo` restores it and keeps the sheet open.
- **Card Test:** opens play Test for that unit and ability with `Back to maker`; returning shows the Unit sheet with the card still there.
- **Filtered pick:** typing `basic` hides the equipped Line Shot; tapping Basic Attack adds it and shows the toast.
- **U-1a and U-1b kept:** Preview-on-stage card, tabs `Abilities`/`Stats`/`Art`, Art metadata (`Sprite: knight-32`, `Linked asset: asset_341db3a88e232227`, `36×48 px · 4×5 frames`) with `0` buttons. Stats Health `9` to `12` shows `↺` (`48.0x44.0`) and the toast; `↺` resets Health to `9`. A right swipe of about `90` px dismisses the toast and keeps the sheet open.
- **Buttons:** every hittable button on the Units list, Archer Abilities (top and scrolled to bottom), the picker (open, `zzzzzz`, `LiNe`), after add with the toast, two cards, and Stats is at least `44.0x44.0` CSS px (smallest side `44.0`). `0` buttons outside the viewport sideways, `0` horizontal overflow. The only rect overlap is on the Archer scrolled to the bottom, where the first card passes under the header; the header stays on top, and the card is clipped by normal scrolling.
- **Errors:** `0` console errors, `0` page errors, `0` unhandled rejections on all three viewports.
- **Screenshots inspected:** Archer cards, Archer scrolled to the bottom, Knight empty, picker, `zzzzzz`, `LiNe`, `BASIC`, added with toast, removed with toast, two cards, Art, Stats. The `zzzzzz` shots show the empty line alone with no cards; the `LiNe` shots show only Line Shot. Calm r62 Maker look, crisp 5x5 mini diagrams, no clipping apart from normal scrolling under the header.

## 5. Non-blocking Notes

- `qa-verify pr` needs `TMPDIR` set to a writable folder; without it, 13 checker tests fail with `TMPDIR must be set`. This is an environment requirement, not a branch defect.
- Card summaries are the full catalogue text, so cards are tall. This matches the guide's "catalogue summary".

## 6. Sign-off

**Verdict: `OK TO OPEN PR & MERGE`.** The tip, trees, base, merge tree, 8/8 blobs, size `326`, pins and scope match. The hand-back is clean and its claims check out. Gates are `1616/1616` with `FLOOR 1616`, and three sequential smokes pass. M1 stays fixed live on all 3 touch viewports, and the U-2a, U-1a and U-1b flows pass. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `eafca4da`.
