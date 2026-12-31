# Phase 1c.4 Step SB-1b2a r2 Post-Merge Check (PR #249): Bake Sketchbook Palette tab, part A

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-31 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `fa9a53a01adc8d30968f5a30432d68354cc9808b` (`docs(qa): add step SB-1b2a r2 build review`, tree `31050898a8083bee736454cc4c3a63a05b311288`)
- **Merge commit on `origin/main` (`HEAD^`):** `9ae98468e0af8b51c1fc885bb8a5bdf7e17a1f4a` (`Merge PR #249: Phase 1c.4 SB-1b2a r2: Bake Sketchbook Palette tab, part A`)
- **Parents:** `323d0254e807c42a0a8ab2beb4a4af90ec416b48` (`origin/main` before the merge, `FLOOR 1787`) + `278302e1712d93a0cad86c75fb3af7ce5d5dadb5` (reviewed branch tip)
- **Tree:** `311c03acc04d0b88ad91c546a678965aa0ba177c`

## 1. Git State and PR

- GitHub PR #249, "feat(maker): step SB-1b2a Palette tab part A", is closed and merged into `main` as `9ae98468e0af8b51c1fc885bb8a5bdf7e17a1f4a` at 21:52:53 GMT on 31 Dec 2026. Its head is `step/sb-1b2a-r2-chatA` at `278302e1712d93a0cad86c75fb3af7ce5d5dadb5`. It has 2 commits and 25 changed files (`+444 -30`).
- `origin/main` is `fa9a53a01adc8d30968f5a30432d68354cc9808b`, with the single parent `9ae98468e0af8b51c1fc885bb8a5bdf7e17a1f4a`. `git diff --name-status 9ae98468 fa9a53a0` is docs only: it adds only `docs/qa/step-sb-1b2a-r2-build-review.md` (`1 file changed, 139 insertions(+)`).
- The merge's tree and the reviewed tip's tree are both `311c03acc04d0b88ad91c546a678965aa0ba177c`. `git merge-tree --write-tree 323d0254 278302e1` writes the same tree (exit 0, 0 conflicts), and `git diff 278302e1 9ae98468` is empty.
- The reviewed tip `278302e1` has parent (merged code head) `a89e756cca626daf54532a925081b431478b6e08` (tree `3df3cd26a8c79bae42fb4e3ac5823746d75474a1`), whose parent is `323d0254`. `git diff --name-status a89e756c 9ae98468` adds only the 15 hand-back files, so the merge's product content equals the reviewed code.
- `origin/step/sb-1b2a-r2-chatA` and `refs/pull/249/head` are still `278302e1712d93a0cad86c75fb3af7ce5d5dadb5`. `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- The commits from `6e87daa3` through `fa9a53a0` carry noreply author and committer emails.
- Against `323d0254`, the merge changes the 10 product/test files plus 15 hand-back files (`25 files changed, 444 insertions(+), 30 deletions(-)`). With the following docs commit, `origin/main` differs from `323d0254` in `26 files changed, 583 insertions(+), 30 deletions(-)`. The hand-back commit adds 15 files under `handback/step-sb-1b2a/r2/`: `HANDBACK.md`, `changed-files.txt`, `stat.txt` and 12 PNGs (1,093,895 bytes). No symlink was added; the only symlink is the pre-existing `tools/maker/catalogue.json`.

### Documentation on main

| File | Added in | Lines | sha256 | blob | Locked local copy |
|---|---|---:|---|---|---|
| `docs/qa/step-sb-1b2a-r2-build-review.md` | `fa9a53a0` | 139 | `e69d7ac1a462e056df4aa97d0a0f49bc90843bdb22d23bfc31bae9f1577a3d16` | `def55a8a8f0ca606e472b7c9ac91aa655d078f71` | `step-sb-1b2a-r2-build-review.md`, identical |
| `docs/qa/step-sb-1b1-r2-post-merge.md` | `6e87daa3` | 176 | `76c5ffbd2b63ec93217ec7b34c8bfd1593fc5a9f4c373ba51a9e443a60e66cfc` | `1f489f50441101bfdbe7bb6cbe1c4d96d65c639b` | `step-sb-1b1-r2-post-merge.md`, identical |
| `docs/maker/steps/step-sb-1b2a.md` | `323d0254` | 681 | `a15c46d4051cd0819ec234c14a7045efc371b99320938555510849da55144aa9` | `2db153afdd25f08c1c51bbbfb6856cd6b7286e5b` | `sb-1b2a-v2/step-sb-1b2a.md`, identical |
| `docs/qa/step-sb-1b2a-kit-review.md` | `323d0254` | 107 | `744f3e03c3a8db514a14f708fa4ad95cf5715d97e11c7555d6f72da90417478d` | `4ad57e37378cbd0483bf2d2d77a53528b2279b4c` | `step-sb-1b2a-kit-review.md`, identical |
| `docs/qa/step-sb-1b2a-r2-kit-review.md` | `323d0254` | 58 | `afa67dd62150802ef5211cf8c13a0a1c60dd1a2702b504f8b395b26267b464da` | `98fbbeadff39283220aa11fd7f021b11e1c7593e` | `step-sb-1b2a-r2-kit-review.md`, identical |

- Since the previous post-merge check on `dae04e62`, `6e87daa3` adds the SB-1b1 r2 post-merge report and ticks SB-1b1 (`docs/maker/phase-1c4-checklist.md:16`, PR #248 `7f8f882b`). `d7d8e215` adds the neon plan v8 changes and its two docs reviews.
- `323d0254` adds the SB-1b2a step guide and both kit reviews and applies the v2 plan-split patch. Both plan files equal the result of applying `sb-1b2a-docs-v2/plan-split-sb-1b2a-sb-1b2b.patch` to `d7d8e215`.

### Product, pins and hand-back

- **Product/test blobs (same at `a89e756c`, `278302e1`, `9ae98468`, `fa9a53a0` and in the working tree): 10/10 match** the blob hashes in `docs/maker/steps/step-sb-1b2a.md`. `git diff 323d0254 a89e756c` is byte-identical to the approved v2 kit's `sb-1b2a-v2/sb-1b2a-reference.diff` (sha256 `0147495378ba6675844f92b9428541ad4be1e909f25b9472036ca3269af34228`).

| File | Action | Blob | Lines |
|---|---|---|---|
| `tests/FLOOR` | M | `c670086acd059adb0d2f11d35266705a88248e28` | 1 |
| `tests/tools/sb-1b1-debug-tab.test.ts` | M | `0a97b6033a1f8a07affed141bba35ee01ef46838` | 146 |
| `tests/tools/sb-1b2a-palette-tab.test.ts` | A | `ce25fc46547cd564f02733cf2f601a6f7336ddd8` | 99 |
| `tests/tools/sb-1r-ref-row.test.ts` | M | `ecef009cabc14f11f93a9457caf1a1ad5f0381ad` | 160 |
| `tools/maker/app.css` | M | `d5a840638ead8c771f568f629ab798bb8dac0d37` | 408 |
| `tools/maker/home.ts` | M | `ba02f3587fd3a40c826a3afa0d3c59db57a37a1f` | 900 |
| `tools/maker/sketchbook-debug.ts` | M | `a0bea5b1dc4ba5a7b52898492be88a1a93b221eb` | 147 |
| `tools/maker/sketchbook-palette.ts` | A | `5cd6d2881a93472e5eddbd8d6da79c07c02373db` | 95 |
| `tools/maker/sketchbook-ref.ts` | M | `c10c784495b0bc4ee68c870ebb4d6e5a4cd2e2aa` | 124 |
| `tools/maker/sketchbook.ts` | M | `56a2549dbade99c551b53be480a7e38f99d1fc02` | 360 |

- From the code tree, in a separate index, removing the step guide and both kit reviews and restoring the slice plan and checklist from `d7d8e215` writes `c61e59ccef8d20ebc90e1f4152dc6acffa680c40`, the approved kit trial tree.
- `tests/FLOOR` reads `1790` (base `1787`).
- **Step size:** the product step is `349` changed lines (`+319 -30`) against `323d0254`, within the `350` target and the `400` cap. On `origin/main`, `scripts/step-size.sh 323d0254e807c42a0a8ab2beb4a4af90ec416b48` prints `488 changed lines (+458 -30) against 323d0254: 400-500: needs a written reason in Decisions` (exit 0).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main, the merge, the reviewed tip, the code head and the base have the same blob.
- **Build law:** of the `217` added `tools` lines, the only timer is `tools/maker/home.ts` reusing the existing 6000 ms toast timer for Clear Reference; Undo, dismissing the toast and closing the Sketchbook release the cleared reference. There are 0 added uses of `requestAnimationFrame`, intervals, `Math.random`, clocks, network calls, local/session storage, new `Map` or chess references. `src`, `scripts`, `tools/project`, `tools/play-stage`, `tools/play-game`, `data`, `tests/tools/golden`, `tools/maker/build.ts`, `package.json` and `package-lock.json` are unchanged. `scripts/check-law.sh`: `check:law OK (src)`. No new entry, pack or cache, and no SB-1b2b work. The slice is Maker-only, so no phone rows are needed.
- **Hand-back:** `handback/step-sb-1b2a/r2/changed-files.txt` is byte-identical to `git diff --name-status 323d0254 a89e756c`, and `stat.txt` is byte-identical to `git diff --stat 323d0254 a89e756c`. `git diff --check 323d0254 fa9a53a0` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on all 15 hand-back files, the five documentation files listed above, the pending checklist patch, the full diff `dae04e62..fa9a53a0` and this post-merge document: `box-paths PASS`. Raw grep on this post-merge document for all six box-path prefixes: `0` hits. Other raw-grep matches in the scanned text documents: `docs/maker/steps/step-sb-1b2a.md:92`. This is an approved builder instruction in the step guide naming the standard temporary directory.

## 2. Automated Gates (freshly run on `origin/main` `fa9a53a0`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1790` tests, `1790` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1790, floor 1790)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 664 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- Run separately: `npm run lint` (`eslint --max-warnings 0 .`), exit 0, no findings; `bash scripts/check-law.sh`, exit 0, `check:law OK (src)`; `npm run check:state`, exit 0, `check:state OK (src)`.
- `check:diff` inside green checks uncommitted lines because `HEAD fa9a53a0` is main. Run separately against `323d0254`: `check:diff findings: 0 (base 323d0254)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (432 modules, 1452 dependencies cruised)`.
- Focused, `node --test tests/tools/sb-1b2a-palette-tab.test.ts tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1r-ref-row.test.ts`: `13 tests, 13 pass, 0 fail`. This and the Maker check ran after the two browser smokes.
- Smokes ran once each, one after another, after the other automated gates finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9622`: exit 0, `37` ok, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with 0 px off by more than 2, worst 1. HUD ungraded: 0 of 631800 px differ outside the board at 390 and 0 of 583200 px at 360.
  - f4b1, port `9623`: exit 0, `14` ok, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 2.50 ms | 2.70 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 2.80 ms | 3.30 ms |

- The working tree stayed clean after the gates, and `HEAD` stayed `fa9a53a0`. No Engine Architect verify script was run.

## 3. Maker and Docs Recheck on `origin/main` `fa9a53a0`

### Palette tab smoke

Built Maker (`node tools/maker/build.ts`) at commit `fa9a53a0`, served at `/maker/` on port `9621`, headless Chrome 157.0.8103.78 with touch, at **390×844 DPR 3** and **360×800 DPR 3**. Fresh project → More → Bake Sketchbook → Palette (empty) → Go to Sketch → load a generated six-colour PNG with a transparent border as the reference → Palette (loaded). Then Guide on Sketch and the first ramp were selected, the tab was switched to Debug and back, and Clear Reference and Undo were tapped.

| Viewport | State | Controls | Under 44×44 | Overlapping pairs | Outside viewport | Disabled | Page scroll or sheet overflow |
|---|---|---:|---:|---:|---:|---:|---|
| 390×844 | empty | 5 | 0 | 0 | 0 | 0 | no |
| 390×844 | loaded | 12 | 0 | 0 | 0 | 0 | no |
| 360×800 | empty | 5 | 0 | 0 | 0 | 0 | no |
| 360×800 | loaded | 12 | 0 | 0 | 0 | 0 | no |

- Both sizes opened on Sketch and showed the three tabs Sketch · Palette · Debug. The empty Palette showed "No reference loaded. Tap Change on Sketch to pick a picture." and Go to Sketch, without the guide toggle or Clear Reference. Go to Sketch switched to Sketch, pulsed Change and left the picker closed.
- After loading, Sketch's reference row read `6 ramps · in Palette`. Palette showed the reference thumbnail and the 24×28 guide (48×56 canvas pixels for the guide; the thumbnail and guide both contain painted pixels). Guide on Sketch defaulted to Off, and there were six ramp rows.
- Guide On and the selected first ramp persisted across Debug and back. Clear Reference returned Palette to empty and showed the Undo toast. Undo restored the reference, Guide On and the selected first ramp.
- **Errors:** `0` console, page or HTTP errors, `0` external requests.

DOM boxes are `getBoundingClientRect()` in CSS px (x, y, width, height):

| Control | 390×844, empty | 390×844, loaded | 360×800, empty | 360×800, loaded |
|---|---|---|---|---|
| Back | 16, 16, 48, 44 | 16, 16, 48, 44 | 16, 16, 48, 44 | 16, 16, 48, 44 |
| Sketch | 18, 91, 115.33, 44 | 18, 91, 115.33, 44 | 18, 91, 105.33, 44 | 18, 91, 105.33, 44 |
| Palette | 137.33, 91, 115.33, 44 | 137.33, 91, 115.33, 44 | 127.33, 91, 105.33, 44 | 127.33, 91, 105.33, 44 |
| Debug | 256.66, 91, 115.34, 44 | 256.66, 91, 115.34, 44 | 236.66, 91, 105.34, 44 | 236.66, 91, 105.34, 44 |
| Go to Sketch | 12, 782, 366, 52 | — | 12, 738, 336, 52 | — |
| Guide on Sketch | — | 202.48, 220, 162.52, 85 | — | 202.48, 220, 132.52, 78 |
| Ramp team_blue | — | 27, 338, 336, 44 | — | 27, 331, 306, 44 |
| Ramp stone | — | 27, 388, 336, 44 | — | 27, 381, 306, 44 |
| Ramp leather | — | 27, 438, 336, 44 | — | 27, 431, 306, 44 |
| Ramp shirt_green | — | 27, 488, 336, 44 | — | 27, 481, 306, 44 |
| Ramp plume | — | 27, 538, 336, 44 | — | 27, 531, 306, 44 |
| Ramp gold | — | 27, 588, 336, 44 | — | 27, 581, 306, 44 |
| Clear Reference | — | 12, 782, 366, 52 | — | 12, 738, 336, 52 |

- **Inline inspection:** At both sizes the Palette tab is highlighted. The empty views show the centered empty message and the full-width Go to Sketch button. The loaded views show the striped reference thumbnail, the 24×28 guide, Guide on Sketch set to Off, six named ramp rows and Clear Reference. Nothing overlaps, and all text is readable.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `sb-1b2a-r2-qa-shots-postmerge/390x844-palette-empty.png` | 1170×2532 | `42b64531f56dd2f13fd85f576cd745d7072257e8042a2fb3e9b9fe256a1d3e7a` |
| `sb-1b2a-r2-qa-shots-postmerge/390x844-palette-loaded.png` | 1170×2532 | `34c79a22c74c5d0d3043edd0ff9c2ee524ed18277cc476d9249528ea67de0860` |
| `sb-1b2a-r2-qa-shots-postmerge/360x800-palette-empty.png` | 1080×2400 | `77c52e00a408484927d1dae79b1e00e6026cb880ead4166947f6b78b10a7bc93` |
| `sb-1b2a-r2-qa-shots-postmerge/360x800-palette-loaded.png` | 1080×2400 | `3a88517997f64ebb570247dbbf681013cd2c3e873964247594be117056ccf45f` |

### Docs versus code

- The step guide's rulings match the merged code. The empty and loaded Palette views are built in `tools/maker/sketchbook-palette.ts:12-24`, and the cleared reference resets to the default in `tools/maker/sketchbook.ts:163`. The checklist at `docs/maker/phase-1c4-checklist.md:18` still lists SB-1b2b as unchecked, matching the split.
- **Status drift, non-blocking:** `docs/maker/phase-1c4-checklist.md:17` still lists SB-1b2a as unchecked (`- [ ]`); the pending patch below ticks it. `docs/maker/features.md:3` is explicitly a snapshot of `d0985ba1`.

### Pending checklist patch v2

- `sb-1b2a-docs-v2/checklist-tick-sb-1b2a-after-merge.patch`, sha256 `23fd2b5f05830c0c3b2750089ec16957c07f9bf4601064e960d23896988e4dae`, matches its `SHA256SUMS`. It still contains the placeholders `<PR>` and `<SHA>`, once each.
- On `fa9a53a0`, `git apply --check --verbose` exits 0 for the original patch and for a copy with `<PR>` replaced by **249** and `<SHA>` by **`9ae98468`**. The filled copy has sha256 `f1e3679f6117b97808ad7f787b59bf3328be7aaeb324898abfbdc7ba8dcade35`.
- The filled copy was applied only to a separate index. It changes only line 17 of `docs/maker/phase-1c4-checklist.md`, which now ticks SB-1b2a as merged in PR #249, commit `9ae98468`, with `FLOOR` 1790. The checked working tree was not changed.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/main` `fa9a53a01adc8d30968f5a30432d68354cc9808b`, `refs/heads/step/sb-1b2a-r2-chatA` `278302e1712d93a0cad86c75fb3af7ce5d5dadb5`, `refs/pull/249/head` `278302e1712d93a0cad86c75fb3af7ce5d5dadb5`. All unchanged.

## 5. Non-Blocking Notes

1. The shared tick v2 still contains `<PR>` and `<SHA>`. Fill them with 249 and `9ae98468` before pushing; the shared patch itself was left unchanged.
2. `scripts/step-size.sh` on `origin/main` counts the 139-line post-merge build review (349 + 139 = 488). Against `d7d8e215` it prints `1342 changed lines (+1309 -33)`, exit 1; against `dae04e62` it prints `1738 changed lines (+1702 -36)`, exit 1, because those bases also count earlier documentation. The product step remains `349`.
3. `handback/step-sb-1b2a/r2/HANDBACK.md:100` still says "CSS was not edited.", although `tools/maker/app.css` changed by +25 −1. Line 6 still gives the wrong tree command for the code commit, and line 66 still says no new timer was added although the existing toast timer is reused. These are previously accepted documentation notes. Line 60 also gives the viewport sizes with width and height reversed (844 by 390 and 800 by 360).
4. The build review's cosmetic font notes and the pre-existing growth of detached DOM nodes when the Sketchbook is repeatedly closed and reopened remain for later work.
5. `docs/maker/bake-sketchbook-1c4-ux-v2.md:166-167` still describes 4–6 reference colour ramps, while this step supports 0–6.
6. `npm ci` reported 10 vulnerabilities (9 moderate, 1 critical). `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #249 merged the reviewed tip `278302e1`, the merge tree equals the reviewed tree `311c03ac`, the following commit adds only the locked build review, the four Palette views render correctly at 390 and 360 with 5 empty controls and 12 loaded controls, all controls at least 44×44 and 0 errors, the checklist patch with the filled PR number and merge commit applies cleanly, green passes 1790/1790, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
