# Phase 1c.4 Step SB-1b2b r1 Post-Merge Check (PR #250): Bake Sketchbook Palette tab, part B

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2027-01-01 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `fc6fb58a7a207d8feceb35b04dac41e19901ef63` (`docs(qa): add step SB-1b2b r1 build review`, tree `a0fb55fe91123d5e543f0a59dda48ed64027079d`)
- **Merge commit on `origin/main` (`HEAD^`):** `bd7fc52c2c03f18251836d090be8f96ab478a75c` (`Merge PR #250: Phase 1c.4 SB-1b2b r1: Bake Sketchbook Palette tab, part B`)
- **Parents:** `47d0efa20411d4aaab0cad051005b917e8912530` (`origin/main` before the merge, `FLOOR 1790`) + `f03ebe8a15554cd8934b3fd0f1a5ac4ef54e3065` (reviewed branch tip)
- **Tree:** `1e3fd4787a252627fa1d2d63d5859081da143c3e`

## 1. Git State and PR

- GitHub PR #250, "feat(maker): step SB-1b2b Palette tab part B", is closed and merged into `main` as `bd7fc52c2c03f18251836d090be8f96ab478a75c` at 01:19:39 GMT on 1 Jan 2027. Its head is `step/sb-1b2b-r1-chatA` at `f03ebe8a15554cd8934b3fd0f1a5ac4ef54e3065`. It has 2 commits and 24 changed files (`+448 -53`).
- `origin/main` is `fc6fb58a7a207d8feceb35b04dac41e19901ef63`, with the single parent `bd7fc52c2c03f18251836d090be8f96ab478a75c`. `git diff --name-status bd7fc52c fc6fb58a` is docs only: it adds only `docs/qa/step-sb-1b2b-r1-build-review.md` (`1 file changed, 128 insertions(+)`).
- The merge's tree and the reviewed tip's tree are both `1e3fd4787a252627fa1d2d63d5859081da143c3e`. `git merge-tree --write-tree 47d0efa2 f03ebe8a` writes the same tree (exit 0, 0 conflicts), and `git diff f03ebe8a bd7fc52c` is empty.
- The reviewed tip `f03ebe8a` has parent (code head) `0b6050b34a18615cf2634c51cff6f1954f817727` (tree `34a4dc137319d696d1bd27747901a3953e619210`), whose parent is `47d0efa2`. Between the code head and the merge, only the 18 hand-back files are added.
- `origin/step/sb-1b2b-r1-chatA` and `refs/pull/250/head` are still `f03ebe8a15554cd8934b3fd0f1a5ac4ef54e3065`. `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- The commits from `c177f7e1` through `fc6fb58a` carry noreply author and committer emails.
- Against `47d0efa2`, the merge changes the 6 product/test files plus 18 hand-back files (`24 files changed, 448 insertions(+), 53 deletions(-)`). With the following docs commit, `origin/main` differs from `47d0efa2` in `25 files changed, 576 insertions(+), 53 deletions(-)`. The hand-back commit adds 18 files under `handback/step-sb-1b2b/r1/`: `HANDBACK.md`, `changed-files.txt`, `stat.txt` and 15 PNGs (1,702,132 bytes). No symlink was added; the only symlink is the pre-existing `tools/maker/catalogue.json`.

### Documentation on main

| File | Added in | Lines | sha256 | blob | Locked local copy |
|---|---|---:|---|---|---|
| `docs/qa/step-sb-1b2b-r1-build-review.md` | `fc6fb58a` | 128 | `cc4090dc1c437c534998629ca8cae24a09d591226895b533210fe6b3024c4735` | `7a118a3334b04bc6016bd185aae164238b613be2` | `step-sb-1b2b-r1-build-review.md`, identical |
| `docs/qa/step-sb-1b2a-r2-post-merge.md` | `c177f7e1` | 152 | `92ff93eea1c64504d39be3f6f491bc563f45ed7340f413ec4088621376f4f48d` | `d5dab18b965812d39c1f97765f6df8d482a55114` | `step-sb-1b2a-r2-post-merge.md`, identical |
| `docs/maker/steps/step-sb-1b2b.md` | `47d0efa2` | 682 | `3e26e0948321621ed2eef5ae6cf7194bad0dfa554426f24ff958009a5b0d797d` | `91ac3c0acb51b77d62991210a84705a972858fcd` | `sb-1b2b-v4/step-sb-1b2b.md`, identical |
| `docs/qa/step-sb-1b2b-kit-review.md` | `47d0efa2` | 129 | `2a64a1677a907d7174a28facb16c6dca913ab13a2755071fa39f9fd8ea0e20e7` | `c7db06fb7f2139e1e6be95c7211379b821072c6c` | `step-sb-1b2b-kit-review.md`, identical |
| `docs/qa/step-sb-1b2b-r2-kit-review.md` | `47d0efa2` | 159 | `1dc121a39180d02751a29b8d56534b50c241e36c98dd778d107de54b6407a511` | `f260661a24053f40105a27779f463da9a26c11a3` | `step-sb-1b2b-r2-kit-review.md`, identical |

- Since the previous post-merge check on `fa9a53a0`, `c177f7e1` adds the SB-1b2a r2 post-merge report and ticks SB-1b2a (`docs/maker/phase-1c4-checklist.md:17`, PR #249 `9ae98468`). `b9496c86`, `a557a5fb` and `ff31ea7f` add the people plan v9, v10b and v11b changes and their docs reviews.
- `47d0efa2` adds only the SB-1b2b step guide and both kit reviews.

### Product, pins and hand-back

- **Product/test blobs (same at `0b6050b3`, `f03ebe8a`, `bd7fc52c`, `fc6fb58a` and in the working tree): 6/6 match** the blob hashes in `docs/maker/steps/step-sb-1b2b.md`. `git diff 47d0efa2 0b6050b3` is byte-identical to the approved v4 kit's `sb-1b2b-v4/sb-1b2b-reference.diff` (sha256 `694e73687d702c5e47821e38bf253a0cbb492e79695e1a3df82c287a5ac6f4a6`).

| File | Action | Blob | Lines |
|---|---|---|---|
| `tests/FLOOR` | M | `b4c6992e70a85109ce93ea5cd60d637566337372` | 1 |
| `tests/tools/sb-1b2b-palette-part-b.test.ts` | A | `b1541ede380371f92e897caeeecf49d4bff3bb2d` | 153 |
| `tools/maker/app.css` | M | `c27fd1f23b8747e4113b4deff8fe04e652b95c2b` | 425 |
| `tools/maker/home.ts` | M | `3aa60fb33ab69f351c926284fe28e7702947a280` | 912 |
| `tools/maker/sketchbook-palette.ts` | M | `618c814af6de923ef54ec464706193bced3ad909` | 173 |
| `tools/maker/sketchbook.ts` | M | `4aeb3d5ab62857e0dd58acd2df9974e52093afec` | 373 |

- From the code tree, in a separate index, removing the step guide and both kit reviews writes `aaeda838aa024a084e2710e69172b19e458ebbbc`, the approved kit trial tree.
- `tests/FLOOR` reads `1796` (base `1790`).
- **Step size:** the product step is `379` changed lines (`+326 -53`) against `47d0efa2`. It is above the `350` target; `docs/maker/steps/step-sb-1b2b.md:7-8` explains that the extra lines come from the toast ownership model and the M1/M2 tests. It is under the `400` cap. On `origin/main`, `scripts/step-size.sh 47d0efa20411d4aaab0cad051005b917e8912530` prints `507 changed lines (+454 -53) against 47d0efa2: over 500: rejected (split the step)` (exit 1), because it also counts the 128-line build review.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main, the merge, the reviewed tip, the code head and the base have the same blob.
- **Build law:** the `172` added `tools` lines consolidate the existing 6000 ms toast timers into `tools/maker/home.ts:136-150`, which now runs each toast's release action when the toast ends. The only other clock use found is the pre-existing `Date.now()` in the project restore function, whose line changed only to end the toast through the shared helper. There are 0 added uses of `requestAnimationFrame`, intervals, `Math.random`, network calls, local/session storage, new `Map` or chess references. `src`, `scripts`, `tools/project`, `tools/play-stage`, `tools/play-game`, `data`, `tests/tools/golden`, `tools/maker/build.ts`, `package.json` and `package-lock.json` are unchanged. `scripts/check-law.sh`: `check:law OK (src)`. No new entry, pack or cache. The slice is Maker-only, so no phone rows are needed.
- **Hand-back:** `handback/step-sb-1b2b/r1/changed-files.txt` is byte-identical to `git diff --name-status 47d0efa2 0b6050b3`, and `stat.txt` is byte-identical to `git diff --stat 47d0efa2 0b6050b3`. `git diff --check 47d0efa2 fc6fb58a` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on all 18 hand-back files, the five documentation files listed above, the pending checklist patch, the full diff `fa9a53a0..fc6fb58a` and this post-merge document: `box-paths PASS`. Raw grep on this post-merge document for all six box-path prefixes: `0` hits. Other raw-grep matches in the scanned text documents: `docs/maker/steps/step-sb-1b2b.md:72`. This is an approved builder instruction in the step guide naming the standard temporary directory.

## 2. Automated Gates (freshly run on `origin/main` `fc6fb58a`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1796` tests, `1796` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1796, floor 1796)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 664 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- Run separately: `npm run lint` (`eslint --max-warnings 0 .`), exit 0, no findings; `bash scripts/check-law.sh`, exit 0, `check:law OK (src)`; `npm run check:state`, exit 0, `check:state OK (src)`.
- `check:diff` inside green checks uncommitted lines because `HEAD fc6fb58a` is main. Run separately against `47d0efa2`: `check:diff findings: 0 (base 47d0efa2)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (432 modules, 1452 dependencies cruised)`.
- Focused, `node --test tests/tools/sb-1b2b-palette-part-b.test.ts tests/tools/sb-1b2a-palette-tab.test.ts tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1r-ref-row.test.ts`: `19 tests, 19 pass, 0 fail`. This and the Maker check ran after the two browser smokes.
- Smokes ran once each, one after another, after the other automated gates finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9622`: exit 0, `37` ok, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with 0 px off by more than 2, worst 1. HUD ungraded: 0 of 631800 px differ outside the board at 390 and 0 of 583200 px at 360.
  - f4b1, port `9623`: exit 0, `14` ok, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 1.60 ms | 2.00 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 3.30 ms | 3.90 ms |

- The working tree stayed clean after the gates, and `HEAD` stayed `fc6fb58a`. No Engine Architect verify script was run.

## 3. Maker and Docs Recheck on `origin/main` `fc6fb58a`

### Palette tab part B smoke

Built Maker (`node tools/maker/build.ts`) at commit `fc6fb58a`, served at `/maker/` on port `9621`, headless Chrome 157.0.8103.78 with touch, at **390×844 DPR 3** and **360×800 DPR 3**. Fresh demo project → More → Bake Sketchbook → Stone Lantern (Pagoda) → Palette (empty) → open and close the Locked palette accordion → Copy Ramps for AI → Sketch → load a reference picture → Palette → Copy Ramps for AI → Clear Reference → Copy Ramps for AI. Then close the Sketchbook → Menu → My games → delete the project → Undo → reload.

| Viewport | State | Controls | Under 44×44 | Overlapping pairs | Outside viewport | Disabled | Page scroll or sheet overflow |
|---|---|---:|---:|---:|---:|---:|---|
| 390×844 | empty | 7 | 0 | 0 | 0 | 0 | no |
| 390×844 | accordion | 7 | 0 | 0 | 0 | 0 | no |
| 390×844 | loaded | 14 | 0 | 0 | 0 | 0 | no |
| 390×844 | My games, deleted | 3 | 0 | 0 | 0 | 0 | no |
| 360×800 | empty | 7 | 0 | 0 | 0 | 0 | no |
| 360×800 | accordion | 7 | 0 | 0 | 0 | 0 | no |
| 360×800 | loaded | 14 | 0 | 0 | 0 | 0 | no |
| 360×800 | My games, deleted | 3 | 0 | 0 | 0 | 0 | no |

- **390:** the accordion started closed, opened with 38 rows (5 marked as used) and closed again. Inner list height/scroll height: 148/1374 px. Recipe card: `Stone Lantern (Pagoda) · v2`. On Sketch, `Stone Lantern (Pagoda)` has 0 px horizontal clipping in a 48 px high button.
- **360:** the accordion started closed, opened with 38 rows (5 marked as used) and closed again. Inner list height/scroll height: 148/1374 px. Recipe card: `Stone Lantern (Pagoda) · v2`. On Sketch, `Stone Lantern (Pagoda)` has 0 px horizontal clipping in a 48 px high button.
- Overlaps are counted on the parts of controls visible after clipping by their parent containers. In the loaded view, the extracted ramp list scrolls inside its own area (`tools/maker/app.css:398`). Unclipped bounding boxes of rows below that area intersect the controls underneath (0 pairs at 390, 1 at 360), but no visible parts overlap. Scrolling to the last extracted ramp made it fully visible and reachable at both sizes.

| Viewport | Toast | Message | Undo buttons |
|---|---|---|---:|
| 390 | Copy, no reference | Copied 38 ramps for AI. | 0 |
| 390 | Copy, with reference | Copied 6 ramps for AI. | 0 |
| 390 | Clear Reference | Reference cleared · Undo | 1 |
| 390 | Copy after Clear Reference | Copied 38 ramps for AI. | 0 |
| 390 | Delete project | Deleted · Undo | 1 |
| 360 | Copy, no reference | Copied 38 ramps for AI. | 0 |
| 360 | Copy, with reference | Copied 6 ramps for AI. | 0 |
| 360 | Clear Reference | Reference cleared · Undo | 1 |
| 360 | Copy after Clear Reference | Copied 38 ramps for AI. | 0 |
| 360 | Delete project | Deleted · Undo | 1 |

- At both sizes, deleting `My game` removed the project from My games. Undo (at least 44×44) restored the project list and all 30 files in browser storage, with identical file contents; the same project and files were still present after reloading. The delete toast disappeared after Undo.
- The Maker check was run a second time, alone, to count overlaps only between visible parts of controls and to confirm that the last extracted ramp can be reached by scrolling. The second run also waited for the earlier copy toast to disappear before measuring the loaded view. The results here are from the second run; the first run had the same control counts, no errors and the same toast and Undo results.
- **Errors:** `0` console or page errors, `0` external requests.

DOM boxes of the Palette controls are `getBoundingClientRect()` in CSS px (x, y, width, height):

| Control | 390 empty | 390 accordion | 390 loaded | 360 empty | 360 accordion | 360 loaded |
|---|---|---|---|---|---|---|
| Back | 16, 16, 48, 44 | 16, 16, 48, 44 | 16, 16, 48, 44 | 16, 16, 48, 44 | 16, 16, 48, 44 | 16, 16, 48, 44 |
| Sketch | 18, 91, 115.33, 44 | 18, 91, 115.33, 44 | 18, 91, 115.33, 44 | 18, 91, 105.33, 44 | 18, 91, 105.33, 44 | 18, 91, 105.33, 44 |
| Palette | 137.33, 91, 115.33, 44 | 137.33, 91, 115.33, 44 | 137.33, 91, 115.33, 44 | 127.33, 91, 105.33, 44 | 127.33, 91, 105.33, 44 | 127.33, 91, 105.33, 44 |
| Debug | 256.66, 91, 115.34, 44 | 256.66, 91, 115.34, 44 | 256.66, 91, 115.34, 44 | 236.66, 91, 105.34, 44 | 236.66, 91, 105.34, 44 | 236.66, 91, 105.34, 44 |
| Locked palette | 25, 711, 340, 44 | 25, 555, 340, 44 | 25, 711, 340, 44 | 25, 667, 310, 44 | 25, 511, 310, 44 | 25, 667, 310, 44 |
| Go to Sketch | 12, 782, 179, 52 | 12, 782, 179, 52 | — | 12, 738, 164, 52 | 12, 738, 164, 52 | — |
| Copy Ramps for AI | 199, 782, 179, 52 | 199, 782, 179, 52 | 199, 782, 179, 52 | 184, 738, 164, 52 | 184, 738, 164, 52 | 184, 738, 164, 52 |
| Guide on Sketch | — | — | 202.48, 298, 162.52, 85 | — | — | 202.48, 298, 132.52, 78 |
| Ramp team_blue | — | — | 27, 416, 336, 44 | — | — | 27, 409, 306, 44 |
| Ramp fence | — | — | 27, 466, 336, 44 | — | — | 27, 459, 306, 44 |
| Ramp fl_white | — | — | 27, 516, 336, 44 | — | — | 27, 509, 306, 44 |
| Ramp shirt_green | — | — | 27, 566, 336, 44 | — | — | 27, 559, 306, 44 |
| Ramp glow | — | — | 27, 616, 336, 44 | — | — | 27, 609, 306, 44 |
| Ramp plume | — | — | 27, 666, 336, 44 | — | — | 27, 659, 306, 44 |
| Clear Reference | — | — | 12, 782, 179, 52 | — | — | 12, 738, 164, 52 |

- **Inline inspection:** At both sizes, the open Locked palette accordion shows the colour ramps inside a scrolling list, with used ramps marked by a dot. The copy toast reads "Copied 38 ramps for AI." and has no button. The delete toast reads "Deleted · Undo" and has one Undo button. At 360, the Copy Ramps for AI label wraps onto two lines and remains fully inside its button. Nothing overlaps.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `sb-1b2b-r1-qa-shots-postmerge/390x844-accordion.png` | 1170×2532 | `e60c0820126e640ab07fede78ea63083515a1bd5c70a1762d4f2880880976e52` |
| `sb-1b2b-r1-qa-shots-postmerge/390x844-deleted.png` | 1170×2532 | `38d57f7b03bae3b4e5f310b4bc7481f8df39c636f562faf0072685f03da8afae` |
| `sb-1b2b-r1-qa-shots-postmerge/360x800-accordion.png` | 1080×2400 | `31530d5074f4efeb07d281e600634a95cfc636a3a8c26b78e7a7e5c120aeb51f` |
| `sb-1b2b-r1-qa-shots-postmerge/360x800-deleted.png` | 1080×2400 | `91565ddefe2f9eed30ed40e238163b11d7f53e2c1529fb0141deae15c97172fd` |
| `sb-1b2b-r1-qa-shots-postmerge/390x844-copy-empty.png` | 1170×2532 | `ccac2cf5bd661184018f81d58848fcce28c0c22fb62b4120e08cfd8c577d3305` |
| `sb-1b2b-r1-qa-shots-postmerge/360x800-copy-empty.png` | 1080×2400 | `340e3ece471ed96dd992a25c4d0c13e29c852ca463a7a42f74a9b0d987235e6e` |

### Docs versus code

- The step guide's rulings match the merged code. The recipe card and Locked palette accordion are built in `tools/maker/sketchbook-palette.ts:72`, within the empty and loaded Palette views at `:75` and `:84`. Toast ownership is in `tools/maker/home.ts:136-150`.
- **Status drift, non-blocking:** `docs/maker/phase-1c4-checklist.md:18` still lists SB-1b2b as unchecked (`- [ ]`); the pending patch below ticks it. `docs/maker/features.md:3` is explicitly a snapshot of `d0985ba1`.

### Pending checklist patch v4

- `sb-1b2b-docs-v4/checklist-tick-sb-1b2b-after-merge.patch`, sha256 `f2b5fc5c63bf1fc3591db14bc479d04b11129dc58b77fceb4791d35db1cb917a`, matches its `SHA256SUMS`. It still contains the placeholders `<PR>` and `<SHA>`, once each.
- On `fc6fb58a`, `git apply --check --verbose` exits 0 for the original patch and for a copy with `<PR>` replaced by **250** and `<SHA>` by **`bd7fc52c`**. The filled copy has sha256 `a83788b5e60db8b4cc89cf788c232ef268780ced8ae57fac1c5591c7f7a32467`.
- The filled copy was applied only to a separate index. It changes only line 18 of `docs/maker/phase-1c4-checklist.md`, which now ticks SB-1b2b as merged in PR #250, commit `bd7fc52c`, with `FLOOR` 1796. The checked working tree was not changed.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/main` `fc6fb58a7a207d8feceb35b04dac41e19901ef63`, `refs/heads/step/sb-1b2b-r1-chatA` `f03ebe8a15554cd8934b3fd0f1a5ac4ef54e3065`, `refs/pull/250/head` `f03ebe8a15554cd8934b3fd0f1a5ac4ef54e3065`. All unchanged.

## 5. Non-Blocking Notes

1. The shared tick v4 still contains `<PR>` and `<SHA>`. Fill them with 250 and `bd7fc52c` before pushing; the shared patch itself was left unchanged.
2. `scripts/step-size.sh` on `origin/main` counts the 128-line post-merge build review (379 + 128 = 507), so it reports the step as over 500 and exits 1. Against `ff31ea7f` it prints `1477 changed lines (+1424 -53)`, exit 1; against `fa9a53a0` it prints `2252 changed lines (+2177 -75)`, exit 1, because those bases also count earlier documentation. The product step remains `379`.
3. `handback/step-sb-1b2b/r1/HANDBACK.md:7` still gives the wrong tree command for the code commit, as noted in the build review. The hand-back also records that the builder did not rerun `npm ci`; this check did.
4. The build review's cosmetic font notes remain: the DejaVu Sans fallback changes the back-button and Undo widths.
5. `docs/maker/bake-sketchbook-1c4-ux-v2.md:166-167` still describes 4–6 reference colour ramps, while Palette supports 0–6.
6. `npm ci` reported 10 vulnerabilities (9 moderate, 1 critical). `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #250 merged the reviewed tip `f03ebe8a`, the merge tree equals the reviewed tree `1e3fd478`, the following commit adds only the locked build review, Palette part B renders at 390 and 360 with 38 accordion rows, all controls at least 44×44 and 0 errors, the copy toast has no Undo, the delete toast has one Undo and Undo restores the project, the checklist patch with the filled PR number and merge commit applies cleanly, green passes 1796/1796, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.

