# Phase 1c.4 Step SB-1b1 r2 Post-Merge Check (PR #248): Sketchbook Debug tab and Sketch/Debug tab bar

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-31 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `dae04e620ed077bdb88efbf8022ef2911b54510c` (`docs(qa): add step SB-1b1 r2 build review`, tree `7f01f9a2f0d7613992237c3b3eb81afb7c6e9fc7`)
- **Merge commit on `origin/main` (`HEAD^`):** `7f8f882ba22fa537f4a2ad5b735078f7a8cd078b` (`Merge PR #248: Phase 1c.4 SB-1b1 r2: Sketchbook Debug tab and Sketch/Debug tab bar`)
- **Parents:** `8171c5bb0238142977677dcaa8d97df889412ae4` (`origin/main` before the merge, `FLOOR 1783`) + `c6e6fe88242a3a6ce12b809c8e0d34fae8bcd886` (reviewed branch tip)
- **Tree:** `608d0877bf867f2fe30ed0a63f403629f7e26721`

## 1. Git State and PR

- GitHub PR #248, "Phase 1c.4 SB-1b1 r2: Sketchbook Debug tab and Sketch/Debug tab bar", is closed and merged into `main` as `7f8f882ba22fa537f4a2ad5b735078f7a8cd078b` at 19:36:40 GMT on 31 Dec 2026. Its head is `step/sb-1b1-r2-chatA` at `c6e6fe88242a3a6ce12b809c8e0d34fae8bcd886`; its base was `8171c5bb`. It has 2 commits and 36 changed files (`+479 -19`).
- `origin/main` is `dae04e620ed077bdb88efbf8022ef2911b54510c`, with the single parent `7f8f882ba22fa537f4a2ad5b735078f7a8cd078b`. `git diff --name-status 7f8f882b dae04e62` adds only `docs/qa/step-sb-1b1-r2-build-review.md` (`1 file changed, 105 insertions(+)`).
- The merge's tree and the reviewed tip's tree are both `608d0877bf867f2fe30ed0a63f403629f7e26721`. `git merge-tree --write-tree 8171c5bb c6e6fe88` writes the same tree (exit 0, 0 conflicts), and `git diff c6e6fe88 7f8f882b` is empty.
- The reviewed tip `c6e6fe88` has parent (code head) `f2e5ffc4c722772561b2877437324ea30b49ef58` (tree `75b4d91199f9e18c235fab1e00659f06f591896a`), whose parent is `8171c5bb`.
- `origin/step/sb-1b1-r2-chatA` and `refs/pull/248/head` are still `c6e6fe88242a3a6ce12b809c8e0d34fae8bcd886`. The earlier post-merge docs commit, the kit docs commit, the branch commits, the merge commit and the latest docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `8171c5bb`, the merge changes the 9 product/test files plus 27 hand-back files (`36 files changed, 479 insertions(+), 19 deletions(-)`). With the following docs commit, `origin/main` differs from `8171c5bb` in `37 files changed, 584 insertions(+), 19 deletions(-)`. The hand-back commit adds 27 files under `handback/step-sb-1b1/r2/`: `HANDBACK.md`, `changed-files.txt`, `stat.txt` and 24 PNGs (1,608,974 bytes).
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge 7f8f882b` with `pass 1787 fail 0 (floor 1787)`; the saved verify-push log records `RESULT PASS push dae04e62` with the same test counts. The gates below were run again independently.

### Documentation on main

| File | Added in | Lines | sha256 | blob | Locked local copy |
|---|---|---:|---|---|---|
| `docs/qa/step-sb-1b1-r2-build-review.md` | `dae04e62` | 105 | `f8901b7ea783cd2c3a64b97aab8c54c26e86bd07beb30cf47df26b5f09e7d85b` | `16fc541730e53eb5dec9753a41c36908c9aa0e18` | `step-sb-1b1-r2-build-review.md`, identical |
| `docs/qa/step-ar-1b-r1-post-merge.md` | `cc7ef9c2` | 157 | `6f9171bb5be92c51f82e197db5a2aface92b7e6abda539446222fcc81465a5c3` | `eae80c4b0078ed4e6c8ac277e86425038376658b` | `step-ar-1b-r1-post-merge.md`, identical |
| `docs/qa/step-sb-1b1-r1-kit-review.md` | `8171c5bb` | 118 | `6a3a105094024e93a9b242b835ff143489110dca60f95350da1f46647ae6314b` | `b81dea5fd4cbb2e2b9072b27f3dc9dc30395aa9b` | `step-sb-1b1-r1-kit-review.md`, identical |
| `docs/qa/step-sb-1b1-r1-kit-review-v2.md` | `8171c5bb` | 102 | `094573a436085728aa36eae3ab90010ed3be5f5e01afadaacc61fcef30fa0cef` | `8d4b2efcd54ee931124daf8ad9ebe4f72114d9b0` | `step-sb-1b1-r1-kit-review-v2.md`, identical |
| `docs/maker/steps/step-sb-1b1.md` | `8171c5bb` | 644 | `a0a95e883f3873dc3c7abc1c0af18507f9d5559990a2ef6d4a8a248bdca85f11` | `00444ac63973271fbc3e7c4e0e9b59ba280954d9` | `sb-1b1-v2/step-sb-1b1.md`, identical |

- `cc7ef9c2`, the only commit between the previous checked main `3437c494` and the kit docs commit `8171c5bb`, adds the AR-1b r1 post-merge report and ticks AR-1b in the checklist (`2 files changed, 158 insertions(+), 1 deletion(-)`). `docs/maker/phase-1c4-checklist.md:15` now marks AR-1b as merged in PR #247 (`e807edd1`, `FLOOR` 1783).
- `8171c5bb` adds only the SB-1b1 step guide and both kit reviews (`3 files changed, 864 insertions(+)`).

### Product, pins and hand-back

- **Product/test blobs (same at `f2e5ffc4`, `c6e6fe88`, `7f8f882b`, `dae04e62` and in the working tree): 9/9 match** the blob hashes in `docs/maker/steps/step-sb-1b1.md`. `git diff 8171c5bb f2e5ffc4` is byte-identical to the approved v2 kit's `sb-1b1-v2/sb-1b1-reference.diff` (sha256 `0e962fe6a0092342082c9a108dc698c2a6ab4b896abe6973dd1aeb2d8439f987`).

| File | Action | Blob | Lines |
|---|---|---|---|
| `tests/FLOOR` | M | `2b8bb9e2cd8de8f58bf4a43e0f531b4330649868` | 1 |
| `tests/tools/sb-1a-sketchbook.test.ts` | M | `4ca5bb036ea570f557f19685e29b661587efd7c0` | 103 |
| `tests/tools/sb-1b-roll-ref.test.ts` | M | `42cdea161b9a2c1f802c4347ce01124e2664f354` | 98 |
| `tests/tools/sb-1b1-debug-tab.test.ts` | A | `bd1dbfce343601c144813e2e6a9c8eceeddde1e1` | 146 |
| `tests/tools/sb-1r-ref-row.test.ts` | M | `8801acbfa0adf0692dc1d90914de6aaaa4a17814` | 160 |
| `tools/maker/app.css` | M | `6a8b854849503ebc4c5249b2c7af53f27049814b` | 384 |
| `tools/maker/home.ts` | M | `e8c00132cf2e05b4f9d8fd506682c698d0cfb604` | 882 |
| `tools/maker/sketchbook-debug.ts` | A | `8a26435a388ad31c92236891c06a2b8267b6b348` | 144 |
| `tools/maker/sketchbook.ts` | M | `13106baf1fca130420747f17d90d90b08add65f5` | 310 |

- From the code tree, in a separate index, removing `docs/maker/steps/step-sb-1b1.md` and both kit reviews writes `1383bd1cc0c082b70369561b0803d9a5d17d1a90`, the approved kit trial tree.
- `tests/FLOOR` reads `1787` (base `1783`).
- **Step size:** the product step is `385` changed lines (`+366 -19`) against `8171c5bb`. It is above the `350` target; `docs/maker/steps/step-sb-1b1.md:7` explains that the extra lines over r1 implement and test the scroll-intent fix. It is under the `400` cap. On `origin/main`, `scripts/step-size.sh 8171c5bb0238142977677dcaa8d97df889412ae4` prints `490 changed lines (+471 -19) against 8171c5bb: 400-500: needs a written reason in Decisions` (exit 0).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main, the merge and the base have the same blob.
- **Build law:** the `216` added `tools` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, network calls, local/session storage, new `Map` or chess references. `src`, `scripts`, `tools/project`, `tools/play-stage`, `tools/play-game`, `data`, `tests/tools/golden`, `tools/maker/build.ts`, `package.json` and `package-lock.json` are unchanged. `scripts/check-law.sh`: `check:law OK (src)`. No new entry, pack or cache. The slice is Maker-only, so no phone rows are needed.
- **Hand-back:** `handback/step-sb-1b1/r2/changed-files.txt` is byte-identical to `git diff --name-status 8171c5bb f2e5ffc4`, and `stat.txt` is byte-identical to `git diff --stat 8171c5bb f2e5ffc4`. `git diff --check 8171c5bb dae04e62` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on all 27 hand-back files, the five documentation files listed above, the pending checklist patch, the full diff `3437c494..dae04e62` and this post-merge document: `box-paths PASS`. Raw grep on this post-merge document for all six box-path prefixes: `0` hits. Other raw-grep matches in the scanned text documents: `docs/maker/steps/step-sb-1b1.md:106`. This is an approved builder instruction in the step guide naming the standard temporary directory.

## 2. Automated Gates (freshly run on `origin/main` `dae04e62`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1787` tests, `1787` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1787, floor 1787)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 664 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- **Reported test count:** the CoS summary given for this check said "1783 tests, 0 failures", with FLOOR 1787. That summary is wrong. The actual count is **1787/1787**, four more than the previous main's 1783, matching FLOOR 1787 and CoS's saved verify logs.
- `check:diff` inside green checks uncommitted lines because `HEAD dae04e62` is main. Run separately against `8171c5bb`: `check:diff findings: 0 (base 8171c5bb)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (431 modules, 1447 dependencies cruised)`.
- `npx depcruise --config .dependency-cruiser.cjs src`: exit 0, `no dependency violations found (225 modules, 664 dependencies cruised)`.
- Focused, `node --test tests/tools/sb-1b1-debug-tab.test.ts tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/sb-1r-ref-row.test.ts`: `22 tests, 22 pass, 0 fail`.
- Smokes ran once each, one after another, after all other gates and the Maker check finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9622`: exit 0, `37` ok, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`. HUD ungraded: `0 of 631800 px` differ outside the board at `390` and `0 of 583200 px` at `360`.
  - f4b1, port `9623`: exit 0, `14` ok, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 2.80 ms | 3.60 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 2.60 ms | 3.20 ms |

- The working tree stayed clean after the gates, and `HEAD` stayed `dae04e62`. No Engine Architect verify script was run.

## 3. Bake, Pack, Maker and Docs Recheck on `origin/main` `dae04e62`

### Bakes and pack

| Default bake | Tile | Size | sha256 |
|---|---:|---|---|
| `data/recipes/moss-crate@1.json` | 32 | 19x27 | `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` |
| `data/recipes/moss-crate@1.json` | 48 | 27x40 | `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9` |
| `data/recipes/stone-lantern@2.json` | 32 | 23x30 | `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242` |
| `data/recipes/stone-lantern@2.json` | 48 | 23x30 | `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242` |
| `data/templates/demo.tileproj/recipes/stone-lantern@2.json` | 32 | 23x30 | `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242` |
| `data/templates/demo.tileproj/recipes/stone-lantern@2.json` | 48 | 23x30 | `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242` |
| `data/recipes/stone-lantern-kasuga@1.json` | 32 | 23x30 | `8fb75b069a951f5cef9f4e9282478beb170acc2bdc094340cb7dbdff3780bf50` |
| `data/recipes/stone-lantern-kasuga@1.json` | 48 | 23x30 | `8fb75b069a951f5cef9f4e9282478beb170acc2bdc094340cb7dbdff3780bf50` |
| `data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json` | 32 | 23x30 | `8fb75b069a951f5cef9f4e9282478beb170acc2bdc094340cb7dbdff3780bf50` |
| `data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json` | 48 | 23x30 | `8fb75b069a951f5cef9f4e9282478beb170acc2bdc094340cb7dbdff3780bf50` |

- `packTemplate()` returns **21** files. Its recipes are `moss-crate@1`, `stone-lantern-kasuga@1`, `stone-lantern@2`.

### Maker smoke

Built Maker (`node tools/maker/build.ts`) at commit `dae04e62`, served at `/maker/` on port `9621`, headless Chrome 157.0.8103.78 with touch, **360×800 DPR 3**. While serving, the local test server added one unsaved demo template recipe, Wide Wall: a copy of `stone-lantern@2` with id `wide-wall`, version 1 and size 80×32, as in `tests/tools/sb-1b1-debug-tab.test.ts`. The repository was not changed. Fresh demo project → More → Bake Sketchbook → Pagoda → Debug → each of the four panels → Sketch → Wide Wall → Debug.

- The Sketchbook opened on `Sketch`, and Debug opened on Silhouette. All four Pagoda panels are pixel-exact. Across all four views: 0 controls under 44×44, 0 overlapping controls, 0 controls outside the viewport, no page scroll (360×800) and no thumb bar.
- **Errors:** `0` console or page errors, `0` external requests.

DOM boxes are `getBoundingClientRect()` in CSS px, copied from the probe output:

| Pagoda panel | Header | Canvas px | Canvas x, y, w, h | Distinct canvas colours | Exact match to source panel |
|---|---|---|---|---:|---|
| Silhouette | Silhouette · 23×30 | 92×120 | 134, 412.5, 92, 120 | 2 | yes |
| Grey | Grey · 23×30 | 92×120 | 134, 412.5, 92, 120 | 4 | yes |
| 1× / 4× | 1× / 4× · 23×30 | 116×120 | 122, 412.5, 116, 120 | 10 | yes |
| Onion | Onion · 23×30 | 92×120 | 134, 412.5, 92, 120 | 11 | yes |

| Control | x | y | w | h |
|---|---:|---:|---:|---:|
| Stage | 25 | 222 | 310 | 501 |
| Tab Sketch | 18 | 91 | 160 | 44 |
| Tab Debug | 182 | 91 | 160 | 44 |
| Panel chip Silhouette | 12 | 746 | 79.5 | 44 |
| Panel chip Grey | 97.5 | 746 | 79.5 | 44 |
| Panel chip 1× / 4× | 183 | 746 | 79.5 | 44 |
| Panel chip Onion | 268.5 | 746 | 79.5 | 44 |

**Scroll intent, Wide Wall 80×32 at 360×800:**

| Step | Panel | Canvas px | Stage size | scrollLeft, scrollTop | Maximum scroll |
|---|---|---|---|---|---|
| Set scrollLeft to 12 | 1× / 4× · 80×32 | 320×161 | 308×499 | 12, 0 | 12, 0 |
| Switch to Onion | Onion · 80×32 | 240×96 | 308×499 | 0, 0 | 0, 0 |
| Switch to Silhouette | Silhouette · 80×32 | 240×96 | 308×499 | 0, 0 | 0, 0 |
| Switch to 1× / 4× | 1× / 4× · 80×32 | 320×161 | 308×499 | 12, 0 | 12, 0 |

- The position was 12, dropped to 0 on Onion and Silhouette because those narrower panels fit the stage, and returned to **12** on 1× / 4×. This is the sequence in `docs/maker/steps/step-sb-1b1.md:49`. All four Wide Wall canvases are also pixel-exact.
- **Screenshot pixels:** decoded screenshots give these numbers of distinct colours in the Pagoda canvas or, for Wide Wall, the stage: `360x800-pagoda-silhouette.png` 4, `360x800-pagoda-valueCheck.png` 6, `360x800-pagoda-stageZoom.png` 12, `360x800-pagoda-onionFoot.png` 12, `360x800-wide-before.png` 119, `360x800-wide-after.png` 119. The Wide Wall stage is pixel-identical before and after the panel switches.
- **Inline inspection:** The four Pagoda views show the black silhouette, the grey version, the 1× and 4× colour versions side by side, and the Onion version with its red foot crosshair. The selected Debug tab and the selected panel chip are highlighted. The Wide Wall view shows the stacked 1× / 4× panel. The Pagoda name is shortened with an ellipsis when the header label is long, as the guide allows. Nothing overlaps.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `sb-1b1-r2-qa-shots-postmerge/360x800-pagoda-silhouette.png` | 1080×2400 | `291fa80e3c3fe853d0478c08378301c1a34d287786f793673ddf25231d581058` |
| `sb-1b1-r2-qa-shots-postmerge/360x800-pagoda-valueCheck.png` | 1080×2400 | `df6ea4f2ed7af9e3cc5d75be3ac1c6ba813965690c659cb6e2b52837138b693b` |
| `sb-1b1-r2-qa-shots-postmerge/360x800-pagoda-stageZoom.png` | 1080×2400 | `069af1a6f89d07b77bb6ce1c2a294ca351751b2e7299ca88d20a6bf2dbc7fca8` |
| `sb-1b1-r2-qa-shots-postmerge/360x800-pagoda-onionFoot.png` | 1080×2400 | `80f4fd3ceb80019dc62e6dd9211b20c8e95055e49c885e58166aad8402c035fc` |
| `sb-1b1-r2-qa-shots-postmerge/360x800-wide-before.png` | 1080×2400 | `1f97dd8c88af529b86958d1338b6d7726da2bd794478e2056f2596a763dcb9b6` |
| `sb-1b1-r2-qa-shots-postmerge/360x800-wide-after.png` | 1080×2400 | `1f97dd8c88af529b86958d1338b6d7726da2bd794478e2056f2596a763dcb9b6` |

### Docs versus code

- The step guide's rulings match the merged code. The four panels are defined at `tools/maker/sketchbook-debug.ts:19-31`, and the scale fallback at `:33-39`. The restored and saved scroll position is handled at `tools/maker/sketchbook.ts:235-256` (SB-1b1-R1). The measured 360×800 values match the guide's table at `docs/maker/steps/step-sb-1b1.md:89`.
- **Status drift, non-blocking:** `docs/maker/phase-1c4-checklist.md:16` still lists SB-1b1 as unchecked (`- [ ]`); the pending patch below ticks it. `docs/maker/features.md:3` is explicitly a snapshot of `d0985ba1`.

### Pending checklist patch v2

- `sb-1b1-docs-v2/checklist-tick-sb-1b1-after-merge.patch`, sha256 `78bd549b0b097c82b488eb585b8df04ad6ef08b67636981bbdb79ac5945964fd`, matches its `SHA256SUMS`.
- On `dae04e62`, `git apply --check --verbose checklist-tick-sb-1b1-after-merge.patch` exits 0. The patch was not applied to the checked working tree.
- It changes only line 16 of `docs/maker/phase-1c4-checklist.md` and ticks SB-1b1 with FLOOR 1787, which is correct.
- **It still has two placeholders:** `<PR>` and `<SHA>`, in `merged PR #<PR>` and the backquoted `<SHA>` that follows, before `FLOOR` 1787. **Fill these in before pushing**, with PR **#248** and merge commit **`7f8f882b`**, or applying the patch as it is would write the literal placeholders into the checklist.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/main` `dae04e620ed077bdb88efbf8022ef2911b54510c`, `refs/heads/step/sb-1b1-r2-chatA` `c6e6fe88242a3a6ce12b809c8e0d34fae8bcd886`, `refs/pull/248/head` `c6e6fe88242a3a6ce12b809c8e0d34fae8bcd886`. All unchanged.

## 5. Non-Blocking Notes

1. CoS's summary reported 1783 tests with 0 failures alongside FLOOR 1787. The real result is 1787 tests and 1787 passes, with 0 failures. 1783 is the previous main's count.
2. The pending tick v2 needs `<PR>` replaced by 248 and `<SHA>` by `7f8f882b` before it is pushed.
3. `scripts/step-size.sh` on `origin/main` counts the 105-line post-merge build review (385 + 105 = 490). Against `cc7ef9c2` it prints `1354 changed lines (+1335 -19)`, exit 1; against `3437c494` it prints `1513 changed lines (+1493 -20)`, exit 1, because those bases also count earlier documentation. The product step remains `385`.
4. The hand-back still carries the wording notes from the build review, and resizing still loses the saved scroll position, as accepted in the kit review. The 24 hand-back PNGs remain in git history.
5. `docs/maker/bake-sketchbook-1c4-ux-v2.md:166-167` still describes 4–6 reference colour ramps.
6. `npm ci` reported 10 vulnerabilities (9 moderate, 1 critical). `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #248 merged the reviewed tip `c6e6fe88`, the merge tree equals the reviewed tree `608d0877`, the following commit adds only the locked build review, the earlier documentation is on main, the moss-crate, Pagoda and Kasuga bakes match, the pack has 21 files, the four Debug panels render exactly and the 80×32 scroll intent holds 12 across panel switches at 360 with 0 console errors, the pending checklist patch applies cleanly (its two placeholders still need filling), green passes 1787/1787, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
