# Phase 1c.4 Step AR-1b r1 Post-Merge Check (PR #247): stone-lantern-kasuga@1 Kasuga starter

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-31 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `3437c494497e644fecb89714c7b8638dff4ac408` (`docs(qa): add step AR-1b r1 build review`, tree `b403a30a52c72e528cba1db6c933bf86477a8525`)
- **Merge commit on `origin/main` (`HEAD^`):** `e807edd15ea0135e20a69943880d5581db1f35ab` (`Merge PR #247: Phase 1c.4 AR-1b r1: stone-lantern-kasuga@1 Kasuga starter`)
- **Parents:** `7b6f5668a28a7eb2f160602000ec2e2b7f1d86b2` (`origin/main` before the merge, `FLOOR 1782`) + `84595c9f979d232a216fedb075d01d5256e51bae` (reviewed branch tip)
- **Tree:** `e2a8f028afb3604be627a058f6916fd09b104a6c`

## 1. Git State and PR

- GitHub PR #247, "Phase 1c.4 AR-1b r1: stone-lantern-kasuga@1 Kasuga starter", is closed and merged into `main` as `e807edd15ea0135e20a69943880d5581db1f35ab` at 16:46:59 GMT on 31 Dec 2026. Its head is `step/ar-1b-r1-chatA` at `84595c9f979d232a216fedb075d01d5256e51bae`; its base was `7b6f5668`. It has 2 commits and 10 changed files (`+411 -3`).
- `origin/main` is `3437c494497e644fecb89714c7b8638dff4ac408`, with the single parent `e807edd15ea0135e20a69943880d5581db1f35ab`. `git diff --name-status e807edd1 3437c494` adds only `docs/qa/step-ar-1b-r1-build-review.md` (`1 file changed, 112 insertions(+)`).
- The merge's tree and the reviewed tip's tree are both `e2a8f028afb3604be627a058f6916fd09b104a6c`. `git merge-tree --write-tree 7b6f5668 84595c9f` writes the same tree (exit 0, 0 conflicts), and `git diff 84595c9f e807edd1` is empty.
- The reviewed tip `84595c9f` has parent (code head) `6db8a7a117bb55518037299012837114bcef4c96` (tree `439edde35af84190bdd6a2900bc1b272121bbe18`), whose parent is `7b6f5668`.
- `origin/step/ar-1b-r1-chatA` and `refs/pull/247/head` are still `84595c9f979d232a216fedb075d01d5256e51bae`. The earlier post-merge docs commit, the kit docs commit, the branch commits, the merge commit and the latest docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `7b6f5668`, the merge changes the 7 product/test files plus the 3 hand-back files (`10 files changed, 411 insertions(+), 3 deletions(-)`). With the following docs commit, `origin/main` differs from `7b6f5668` in `11 files changed, 523 insertions(+), 3 deletions(-)`. The hand-back commit adds only `handback/step-ar-1b/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge e807edd1` with `pass 1783 fail 0 (floor 1783)`; the saved verify-push log records `RESULT PASS push 3437c494` with the same test counts. The gates below were run again independently.

### Documentation on main

| File | Added in | Lines | sha256 | blob | Locked local copy |
|---|---|---:|---|---|---|
| `docs/qa/step-ar-1b-r1-build-review.md` | `3437c494` | 112 | `fa91a099a277f03229a34b26c23e8e55c860f3874135fc8448e32ba1edc1852e` | `13ad9646be17d7049bb50b16a468d9f87087dbc3` | `step-ar-1b-r1-build-review.md`, identical |
| `docs/qa/step-ar-1a-r1-post-merge.md` | `56266214` | 152 | `f1d7f9b40cc2bd114a2eb80a3bf922ae02c88c370c7b0af0965d458929a2a379` | `ae1a20b22990f19b0611b53e93ad4b05017f6088` | `step-ar-1a-r1-post-merge.md`, identical |
| `docs/qa/step-ar-1b-r1-kit-review.md` | `7b6f5668` | 114 | `a87116be3ff2c0da9ed5ab72548ec02976e3f31f24e8b5cf5ca01a8b220b04f2` | `6a22a27f4526f4b5606b261a5bfaf1bd18b886fa` | `step-ar-1b-r1-kit-review.md`, identical |
| `docs/maker/steps/step-ar-1b.md` | `7b6f5668` | 464 | `40a2da5c2425e17278db36bc72a37a5861389b5bc1693a728ba215e936cee6f8` | `b020ca5ecb644f5f28b2c7676c79e26df8875e0c` | `ar-1b/step-ar-1b.md`, identical |

- `56266214`, the only commit between the previous checked main `5d92b5aa` and the kit docs commit `7b6f5668`, adds the AR-1a r1 post-merge report and changes only one other file, `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` (`2 files changed, 156 insertions(+), 4 deletions(-)`). That architecture document is at blob `381ec41e14ac09b6a0324bb35e19970953a8fddc`, the result predicted for `ar-1a-docs-v2/arch-ramps-1-6.patch` in the AR-1a post-merge report. Reversing that patch passes `git apply --reverse --check`, so the v2 change is on main.
- `7b6f5668` changes only 3 docs: it adds the AR-1b step guide and kit review and ticks AR-1a in the checklist (`3 files changed, 579 insertions(+), 1 deletion(-)`). `docs/maker/phase-1c4-checklist.md:14` is ticked and records AR-1a as merged in PR #246 (`0b913797`, `FLOOR` 1782). Reversing `ar-1b-docs/checklist-tick-ar-1a.patch` also passes `git apply --reverse --check`.

### Product, pins and hand-back

- **Product/test blobs (same at `6db8a7a1`, `84595c9f`, `e807edd1`, `3437c494` and in the working tree): 7/7 match** the blob hashes in `docs/maker/steps/step-ar-1b.md`. `git diff 7b6f5668 6db8a7a1` is byte-identical to the approved kit's `ar-1b-reference.diff` (sha256 `265bc34ca0340de8fd9c83ffd0f4d3aab891087df66153b63deb1cfedf2e673c`).

| File | Action | Blob | Lines |
|---|---|---|---|
| `data/recipes/stone-lantern-kasuga@1.json` | A | `6242bc4d2c4e03b3008b2e5499282dd8752a5628` | 136 |
| `data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json` | A | `6242bc4d2c4e03b3008b2e5499282dd8752a5628` | 136 |
| `tests/FLOOR` | M | `7e8e81804fe3a3208ff827658ca5c1707c66d5ef` | 1 |
| `tests/tools/ar-1b-kasuga.test.ts` | A | `c825d3c750dd21b5271400c9750776e2bf9ed064` | 24 |
| `tests/tools/f3b-pack.test.ts` | M | `54123052a907709dd63a3f8a54c8dd7157fcc5e1` | 98 |
| `tests/tools/m1-1e-starter.test.ts` | M | `eb97631461f76ab08447944ed6add63966b7173d` | 79 |
| `tools/project/pack-template.ts` | M | `de67cdf94dd3ad3c46a1c4195e00534786cb3f66` | 112 |

- From the code tree, in a separate index, removing `docs/maker/steps/step-ar-1b.md` and `docs/qa/step-ar-1b-r1-kit-review.md` and restoring the checklist from `56266214` writes `ac2603bc984e95e7f1f7000ddcfa22575c46602e`, the approved kit trial tree.
- `tests/FLOOR` reads `1783` (base `1782`).
- **Step size:** the product step is `306` changed lines (`+303 -3`) against `7b6f5668`, under the `350` target and the `400` cap. On `origin/main`, `scripts/step-size.sh 7b6f5668a28a7eb2f160602000ec2e2b7f1d86b2` prints `418 changed lines (+415 -3) against 7b6f5668: 400-500: needs a written reason in Decisions` (exit 0).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main, the merge and the base have the same blob.
- **Build law:** the `4` added `tools` lines, all in `tools/project/pack-template.ts`, have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, network calls, local/session storage, new `Map` or chess references. `src`, `scripts`, `tools/maker`, `tools/play-stage`, `tests/tools/golden`, `package.json` and `package-lock.json` are unchanged. `scripts/check-law.sh`: `check:law OK (src)`. The existing pack is reused; no new entry, pack or cache is added. No phone rows are needed (`docs/maker/steps/step-ar-1b.md:78`).
- **Hand-back:** `handback/step-ar-1b/r1/changed-files.txt` is byte-identical to `git diff --name-status 7b6f5668 6db8a7a1`, and `stat.txt` is byte-identical to `git diff --stat 7b6f5668 6db8a7a1`. `git diff --check 7b6f5668 3437c494` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the four documentation files listed above, the pending checklist patch, the full diff `5d92b5aa..3437c494` and this post-merge document: `box-paths PASS`. Raw grep for box paths on this post-merge document: `0` hits. Other raw-grep matches in the scanned documents: `docs/maker/steps/step-ar-1b.md:7`, `docs/maker/steps/step-ar-1b.md:89`. These are approved builder instructions in the step guide naming the standard temporary directory.

## 2. Automated Gates (freshly run on `origin/main` `3437c494`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1783` tests, `1783` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1783, floor 1783)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 664 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 3437c494` is main. Run separately against `7b6f5668`: `check:diff findings: 0 (base 7b6f5668)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (430 modules, 1443 dependencies cruised)`.
- `npx depcruise --config .dependency-cruiser.cjs src`: exit 0, `no dependency violations found (225 modules, 664 dependencies cruised)`.
- Focused, `node --test tests/tools/ar-1b-kasuga.test.ts tests/tools/ar-1a-pagoda.test.ts tests/tools/f3b-pack.test.ts tests/tools/m1-1e-starter.test.ts`: `12 tests, 12 pass, 0 fail`.
- Smokes ran once each, one after another, after all other gates and the Maker check finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9612`: exit 0, `37` ok, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`. HUD ungraded: `0 of 631800 px` differ outside the board at `390` and `0 of 583200 px` at `360`.
  - f4b1, port `9613`: exit 0, `14` ok, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 2.90 ms | 4.30 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 3.40 ms | 3.80 ms |

- The working tree stayed clean after the gates, and `HEAD` stayed `3437c494`. No Engine Architect verify script was run.

## 3. Bake, Pack, Maker and Docs Recheck on `origin/main` `3437c494`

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

- Both `stone-lantern-kasuga@1` copies have sha256 `803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d`, equal to the kit source `ar-1b/source-ea102-stone-lantern-kasuga-1.json`. Each has 60 ops, one per line. Lint with seed 0 at tile 32 gives 100, ok true, for both. Roll 4 for both copies at tiles 32 and 48 gives 4 distinct keepers with no reasons.
- The moss-crate and Pagoda files above and `data/recipes/stone-lantern@1.json` (sha256 `a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8`) are byte-identical to base `7b6f5668`.
- `packTemplate()` returns **21** files. Compared with `packTemplate()` from base `7b6f5668` (20 files), it adds only `data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json`; the other 20 files are byte-identical and none are removed. Its recipes are:
  - `data/templates/demo.tileproj/recipes/moss-crate@1.json` (sha256 `fb955a679b3781a9920b6844253fbed04453bfbbcac94bb7a8974db7d14db6e3`)
  - `data/templates/demo.tileproj/recipes/stone-lantern-kasuga@1.json` (sha256 `803c559b0e8d91835d96b5e22683eec9ec96b79f0d87652ff47a63e63ef6f01d`)
  - `data/templates/demo.tileproj/recipes/stone-lantern@2.json` (sha256 `98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1`)

### Maker smoke

Built Maker (`node tools/maker/build.ts`) at commit `3437c494`, served at `/maker/` on port `9611`, headless Chrome 157.0.8103.78 with touch, 390×844 DPR 3. Fresh demo project → More → Bake Sketchbook → recipe picker → Stone Lantern (Kasuga) → Roll 4 Variants.

- **Picker:** Subtitle "3 recipes in this project". It shows exactly three rows: `moss-crate@1` ("Moss Crate 19×27 px ✓ Current v1", 1623 non-transparent thumbnail pixels); `stone-lantern-kasuga@1` ("Stone Lantern (Kasuga) 23×30 px v1", 760 non-transparent thumbnail pixels); `stone-lantern@2` ("Stone Lantern (Pagoda) 23×30 px v2", 926 non-transparent thumbnail pixels). 0 overlaps, 0 controls under 44×44.
- **Sketchbook:** selecting stone-lantern-kasuga@1 opened the Kasuga lantern. Its four Roll 4 cards were undimmed keepers marked ✓.
- **Errors:** `0` console or page errors, `0` external requests.

DOM boxes are `getBoundingClientRect()` in CSS px, copied from the probe output:

| Control | x | y | w | h |
|---|---:|---:|---:|---:|
| Picker sheet | 0 | 220 | 390 | 624 |
| Picker `moss-crate@1` | 14 | 309 | 362 | 78 |
| Picker `stone-lantern-kasuga@1` | 14 | 396 | 362 | 70 |
| Picker `stone-lantern@2` | 14 | 475 | 362 | 70 |
| Kasuga Roll 4 tile 1 ✓ | 12 | 684 | 87 | 80 |
| Kasuga Roll 4 tile 2 ✓ | 105 | 684 | 87 | 80 |
| Kasuga Roll 4 tile 3 ✓ | 198 | 684 | 87 | 80 |
| Kasuga Roll 4 tile 4 ✓ | 291 | 684 | 87 | 80 |

- **Screenshot pixels:** the decoded `picker-390x844.png` is 1170×2532, and its picker rows contain 1276, 606, 608 distinct colours; the decoded `sketchbook-kasuga-390x844.png` is 1170×2532, and its Roll 4 cards contain 185, 215, 225, 199 distinct colours.
- **Inline inspection:** The picker shows Moss Crate v1 (current), Stone Lantern (Kasuga) v1 and Stone Lantern (Pagoda) v2, each with its thumbnail and full name. The Sketchbook shows the Kasuga lantern at 4× above four undimmed Roll 4 cards marked ✓ and the Bake bar. The recipe button shows the shortened name "Stone Lantern (Kasu…". Nothing overlaps.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `ar-1b-r1-qa-shots-postmerge/picker-390x844.png` | 1170×2532 | `490b7ec2a8021384320f8b8dcc39798a966efed80a263bc6885edc4d967d2491` |
| `ar-1b-r1-qa-shots-postmerge/sketchbook-kasuga-390x844.png` | 1170×2532 | `076d74bef3e99200d396dd99d5e415ae22e73fc6480a85c585c3fc7a842bb4dc` |

### Docs versus code

- The step guide's goal matches the merged change: Kasuga is a separate starter in two identical copies, registered in the existing pack at `tools/project/pack-template.ts:95-98`. The other starters and their bakes are unchanged.
- The AR-1a checklist row, unchecked at the previous post-merge check, is now ticked, and the architecture document describes 1–6 reference colour ramps.
- **Status drift, non-blocking:** `docs/maker/phase-1c4-checklist.md:15` still lists AR-1b as unchecked (`- [ ]`). The detailed gates entries for AR-1a (line 76) and AR-1b (line 77) are also unchecked. `docs/maker/features.md:3` is explicitly a snapshot of `d0985ba1`.

### Pending checklist patch

- `ar-1b-docs/checklist-tick-ar-1b-after-merge.patch`, sha256 `86c508b1a7cb41302a0ab4529e2dc8b8ab6840ca85b12c6b1f1e3eb1ec670763`, matches its entry in `ar-1b-docs/SHA256SUMS`.
- On `3437c494`, `git apply --check --verbose checklist-tick-ar-1b-after-merge.patch` exits 0. The patch was not applied to the checked working tree.
- It changes only line 15 of `docs/maker/phase-1c4-checklist.md`, ticking AR-1b and adding the note "merged, FLOOR 1783". The resulting checklist blob, computed in a separate copy, is `c9d194d50df73fdd142604054d67f0bb083b482b`.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/main` `3437c494497e644fecb89714c7b8638dff4ac408`, `refs/heads/step/ar-1b-r1-chatA` `84595c9f979d232a216fedb075d01d5256e51bae`, `refs/pull/247/head` `84595c9f979d232a216fedb075d01d5256e51bae`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the 112-line post-merge build review (306 + 112 = 418). Against `56266214` it prints `998 changed lines (+994 -4)`, exit 1; against `5d92b5aa` it prints `1158 changed lines (+1150 -8)`, exit 1, because those bases also count earlier documentation. The product step remains `306`.
2. The pending patch ticks the main AR-1b row. Unlike the AR-1a row, it gives neither the PR number nor the merge commit, and it leaves the detailed gates entries unchecked.
3. `docs/maker/bake-sketchbook-1c4-ux-v2.md:166-167` still describes 4–6 reference colour ramps.
4. The recipe button truncates "Stone Lantern (Kasuga)", as recorded in the build review; this is cosmetic and pre-existing. The build review's other notes remain environment or wording notes: font-dependent measurements, the `HEAD^^{tree}` wording in `HANDBACK.md` line 6, and the kit review's loose description of the older recipe files.
5. `npm ci` reported 10 vulnerabilities (9 moderate, 1 critical). `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #247 merged the reviewed tip `84595c9f`, the merge tree equals the reviewed tree `e2a8f028`, the following commit adds only the locked build review, the earlier documentation is on main, the moss-crate, Pagoda and Kasuga bakes and both Kasuga copies match, the pack has 21 files, the Maker picker shows all three starters with 0 console errors, the pending checklist patch applies cleanly, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
