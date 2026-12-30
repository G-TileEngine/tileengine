# Phase 1c.4 Step SB-1a2 r1 Post-Merge Check (PR #241): Bake Sketchbook Recipe Picker Bottom Sheet

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `cef14e7ee1b6f6f08b18af9a47f150ed42e3d098` (`docs(qa): add step SB-1a2 r1 build review`, tree `16cb24b1aadb7586dd7a45c3bf9b61d6ea7d785f`)
- **Merge commit on `origin/main` (`HEAD^`):** `0375478df2a4d32ae49c5896ad870a8385180abc` (`Merge PR #241: Step SB-1a2 r1: Bake Sketchbook recipe picker bottom sheet`)
- **Parents:** `d11f0132f98cb40dd517b61f0ecc6f27ac680fa2` (`origin/main` before the merge, `FLOOR 1750`) + `0613a00b513b7b4138dfac4bce2d9041d96a8e4e` (reviewed branch tip)
- **Tree:** `67b30eb3053e014623d8ec478436149a6b2b1bea`

## 1. Git State and PR

- GitHub PR #241, "Step SB-1a2 r1: Bake Sketchbook recipe picker bottom sheet", is closed and merged into `main` as `0375478df2a4d32ae49c5896ad870a8385180abc` at 16:07:43 GMT on 30 Dec 2026. Its head is `step/sb-1a2-r1-chatA` at `0613a00b513b7b4138dfac4bce2d9041d96a8e4e`; its base was `d11f0132`. It has 2 commits and 10 changed files (`+421 -21`).
- **CEO's typed OK:** the CEO typed `OK to merge 0613a00b` in QA's chat (t1442u, 30 Dec 2026). This approves the reviewed tip, which is the merge's second parent.
- `origin/main` is `cef14e7ee1b6f6f08b18af9a47f150ed42e3d098`, with the single parent `0375478df2a4d32ae49c5896ad870a8385180abc`. `git diff --name-status 0375478d cef14e7e` adds only `docs/qa/step-sb-1a2-r1-build-review.md` (blob `be28b24706d48caef45155ebe41357cdf9da8fef`, `156` lines), sha256 `24acea0b5d77217e50dd580f5f40e990fee58d1fe90d6c0b55fd74c537a18875`, byte-identical to the locked build review. Nothing else is on `origin/main` after the merge.
- The merge `0375478df2a4d32ae49c5896ad870a8385180abc` has parents `d11f0132f98cb40dd517b61f0ecc6f27ac680fa2` and `0613a00b513b7b4138dfac4bce2d9041d96a8e4e`, and tree `67b30eb3053e014623d8ec478436149a6b2b1bea`. `git merge-tree --write-tree d11f0132 0613a00b` writes the same tree (exit 0, 0 conflicts). `git diff --stat 0613a00b 0375478d` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `0613a00b` has parent (code head) `f109d75e1612b7b165dbc048c62b36d64aa2b0af` (tree `bc51de989a659facebf8615c8f53d3ea7ea92f5f`), whose parent is `d11f0132f98cb40dd517b61f0ecc6f27ac680fa2`, the merge-base.
- `origin/step/sb-1a2-r1-chatA` and `refs/pull/241/head` are still `0613a00b513b7b4138dfac4bce2d9041d96a8e4e`. The kit docs commit, the branch commits, the merge commit and the build-review commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `d11f0132`, the merge changes the 7 product/test files plus the 3 hand-back files (`10 files changed, 421 insertions(+), 21 deletions(-)`). `origin/main` adds only the build review (`11 files changed, 577 insertions(+), 21 deletions(-)`). The hand-back commit adds only `handback/step-sb-1a2/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge 0375478d` with `pass 1758 fail 0 (floor 1758)`; the saved verify-push log records `RESULT PASS push cef14e7e` with the same test counts. The gates below were run again independently.

### Docs commit `d11f0132`

Against its parent `8801bfaa3229f3006434ce0921a54ae44d4bc4af`, `d11f0132` adds 3 files, docs only (`865 insertions(+)`). All three are unchanged on the merge and on current main.

| File | Change | Lines | sha256 at `d11f0132` | Locked local copy |
|---|---|---:|---|---|
| `docs/maker/steps/step-sb-1a2.md` | A | 629 | `a7584695b746a1145ba3c006d2ef329d3df98d32cf4ceba174b67caaff0fd1df` | `sb-1a2-v2/step-sb-1a2.md`, identical |
| `docs/qa/step-sb-1a2-r1-kit-review-v1.md` | A | 117 | `eaab035d95b6211ff6617bdb6d48d616443628ad70afe568d20fb6e2334c0465` | kit review v1 (`step-sb-1a2-r1-kit-review.md`, NEEDS REWORK), identical |
| `docs/qa/step-sb-1a2-r1-kit-review.md` | A | 119 | `834a26120d5fd2d39ccaeb9b8bf1ea25b6a3fbdb638bda256b83faf89928c9ed` | kit review v2 (`step-sb-1a2-r1-kit-review-v2.md`, OK TO SEND), identical |

- Both kit reviews were already on main at `d11f0132`, and both remain byte-identical on `cef14e7e`.

### Product, pins and hand-back

- **Product/test blobs (same at `f109d75e`, `0613a00b`, `0375478d` and `cef14e7e`): 7/7 match** the blob hashes in the hand-back and the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `tests/FLOOR` | M | `11ad8113c23abb178fc61af4fc94af676447e5f7` | 1 (`1758`) |
| `tests/tools/sb-1a-sketchbook.test.ts` | M | `aa56394bf2f92d89b0679f12086f5f08433d3315` | 103 |
| `tests/tools/sb-1a2-picker.test.ts` | A | `03525c9c3a9d13ad13d06a37b28bb14d61d7ded2` | 106 |
| `tools/maker/app.css` | M | `f9d851dd7debe8fed2ae13e1446b721fbceb4cb8` | 357 |
| `tools/maker/home.ts` | M | `e59ca8475549d34d2ea46d5a43149e48426b75de` | 865 |
| `tools/maker/sketchbook-picker.ts` | A | `77d09792a47c20a903552606d1de73aae76686e7` | 122 |
| `tools/maker/sketchbook.ts` | M | `21bdbf9e2c1801084ae37578605d207ef911dad4` | 215 |

- Removing the three kit docs from the code tree `bc51de98` in a separate index writes `7da62be7c7fb2d8e1c5078104111783cc718a8d7`, the approved kit v2 trial tree.
- `tests/FLOOR` reads `1758` (base `1750`).
- **Step size:** the product step is `348` changed lines (`+327 -21`) against `d11f0132`, under the `350` target and the `400` cap. On `origin/main`, `bash scripts/step-size.sh d11f0132f98cb40dd517b61f0ecc6f27ac680fa2` prints `504 changed lines (+483 -21)`, exit 1, because it also counts the `156`-line QA build review (`348 + 156 = 504`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main and the base have the same blob.
- **v1 kit M1 fix holds:** `SketchRecipeItem` and `Canvas2DLike` are defined in `tools/maker/sketchbook-picker.ts:4-5`; the picker does not import from `sketchbook.ts`. `tools/maker/sketchbook.ts:8` imports from the picker and `:11` re-exports both types.
- The `219` added `tools` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, network calls or local/session storage. `src`, `tests/tools/golden`, `data/recipes`, `data/templates`, `scripts`, `tools/play-stage` and `tools/play-game` are unchanged. `bash scripts/check-law.sh`: `check:law OK (src)`. The slice is Maker-only, so no phone rows are needed.
- **Hand-back:** `handback/step-sb-1a2/r1/changed-files.txt` is byte-identical to `git diff --name-status d11f0132 f109d75e`, and `stat.txt` is byte-identical to `git diff --stat d11f0132 f109d75e`.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the build review, both kit reviews, the full diff `d11f0132..cef14e7e` and this post-merge document: `box-paths PASS`. Raw grep for box paths on the same files: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `cef14e7e`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1758` tests, `1758` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1758, floor 1758)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (224 modules, 658 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD cef14e7e` is main. Run separately against `d11f0132`: `check:diff findings: 0 (base d11f0132)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (426 modules, 1427 dependencies cruised)`.
- `npx depcruise --config .dependency-cruiser.cjs src`: exit 0, `no dependency violations found (224 modules, 658 dependencies cruised)`. `npx depcruise src` gives the same result, exit 0.
- Focused, `node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts`: `30` tests, `30` pass, `0` fail. `tests/tools/sb-1a2-picker.test.ts` alone: `8` tests, `8` pass, `0` fail.
- **v1 goldens:** re-baked `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match.
- Smokes ran once each, one after another, after all other gates and the visual recheck finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9452`: exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`. HUD ungraded: `0 of 631800 px` differ outside the board at `390` and `0 of 583200 px` at `360`.
  - f4b1, port `9453`: exit 0, `14 ok`, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 2.90 ms | 3.80 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 3.50 ms | 3.90 ms |

- Engine Architect's earlier single check 11 failure at 390 (2D canvas resizes 4) did not reproduce.
- The working tree stayed clean after the gates, and `HEAD` stayed `cef14e7e`. No verify script was run.

## 3. Visual Recheck on `origin/main` `cef14e7e`

Built Maker (`tools/maker/build.ts`), served at `/maker/` on port `9451`, headless Chrome with touch, 390×844 DPR 3. Fresh demo project → More → Bake Sketchbook → tap the recipe button → tap the sheet's close button. Boxes are `getBoundingClientRect()` in CSS px, copied from the probe output.

| State | Control | x | y | w | h | right | bottom |
|---|---|---:|---:|---:|---:|---:|---:|
| Closed | Recipe button | 25 | 98 | 270.56 | 48 | 295.56 | 146 |
| Closed | Bake | 12 | 782 | 366 | 52 | 378 | 834 |
| Open | Picker sheet | 0 | 220 | 390 | 624 | 390 | 844 |
| Open | Close button | 334 | 242 | 44 | 44 | 378 | 286 |
| Open | First row | 14 | 309 | 362 | 78 | 376 | 387 |

- **Open:** tapping the recipe button opens the **Choose a recipe** sheet (`role="dialog"`, `aria-modal="true"`), subtitle "1 recipe in this project". The sheet is `624` px high and ends at the viewport bottom, `844`. The close button is `44×44`, labelled "Close", fully inside the sheet, and receives the hit at its centre. The recipe button's `aria-expanded` changes from `false` to `true`. The Moss Crate row is current; its thumbnail is `48x48` with `1623` non-transparent pixels.
- **Close:** tapping the close button leaves `0` picker layers, keeps `1` Sketchbook node, sets `aria-expanded` back to `false` and returns focus to `sb:pick:open`. DOM elements: `284` closed, `304` open, `284` after closing.
- **Bounds, tap targets, overlaps:** closed, open and after closing, `0` controls are outside the viewport, `0` are under 44 px and `0` text elements are clipped. Button and content overlaps are `0`. The raw open scan counted 2 pairs, as in the branch review, between the full-screen scrim behind the sheet and the sheet's controls. No page scroll (`844/844` vertically, `390/390` horizontally).
- **Screenshot pixels:** in the decoded open screenshot, the centre column (CSS x `195`) changes from the dimmed pixel `(124, 126, 135)` to white `(255, 255, 255)` at device y `660`, which is CSS y `220`, matching the measured sheet top. The selected row's highlight is `(255, 243, 196)`. The after-close screenshot is pixel-identical to the initial closed screenshot.
- **Clock, storage and errors:** `requestAnimationFrame` calls over a 600 ms idle wait: `0` closed and `0` open. OPFS: `28` files, `0` changed (Law 10). Page errors and console errors: `0`. External requests: `0` (only same-origin `blob:` URLs).
- **Inline inspection:** the open screenshot shows the rounded white sheet, grab handle, full "Choose a recipe" title and subtitle, close button and the highlighted Moss Crate row with thumbnail, "✓ Current" and `v1`, over a dimmed background. The closed and after-close screenshots show the Moss Crate recipe button with its downward chevron, the centred crate and the fully visible Bake button. Nothing is overlapping or clipped.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `sb-1a2-qa-shots-postmerge/390x844-dpr3-closed.png` | 1170×2532 | `907ab98c5a9bc2a973ce5dd528c4d35f4d097c15274d90016406515f75c05d23` |
| `sb-1a2-qa-shots-postmerge/390x844-dpr3-open.png` | 1170×2532 | `80c2558629ab0a6b5896414902f679c288b588a18f4e2a024e66b240aba1ffbd` |
| `sb-1a2-qa-shots-postmerge/390x844-dpr3-after-close.png` | 1170×2532 | `907ab98c5a9bc2a973ce5dd528c4d35f4d097c15274d90016406515f75c05d23` |

The closed and open screenshots are byte-identical to the corresponding screenshots from the branch review.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `cef14e7ee1b6f6f08b18af9a47f150ed42e3d098`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/sb-1a2-r1-chatA` `0613a00b513b7b4138dfac4bce2d9041d96a8e4e`, `refs/pull/241/head` `0613a00b513b7b4138dfac4bce2d9041d96a8e4e`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`504`, exit 1). Against the earlier base `8801bfaa` it prints `1369 changed lines (+1348 -21)`, exit 1, because it also counts the kit docs. The product step remains `348`.
2. The branch review's other notes still stand: the hand-back's older gh-pages tip (`f025993b`, the previous gh-pages commit; the remote is `d1ba6d57`), the hand-back's pre-commit `check:diff` wording, keyboard focus not being trapped in the dialog, and the malformed-recipe loading behaviour.
3. `npm ci` printed that it found 10 dependency vulnerabilities (9 moderate, 1 critical), the same count as in the previous post-merge check. `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #241 merged the reviewed tip approved by the CEO, the merge tree equals the reviewed tip `0613a00b`, the doc push adds only the locked build review, the kit guide, both kit reviews and the 7 product/test blobs match, the picker's v1 dependency cycle remains fixed, the picker opens and closes correctly at 390 with a 44×44 close button, the v1 `moss-crate` goldens hold, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
