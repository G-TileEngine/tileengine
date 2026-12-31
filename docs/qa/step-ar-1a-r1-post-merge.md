# Phase 1c.4 Step AR-1a r1 Post-Merge Check (PR #246): stone-lantern@2 Pagoda starter

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-31 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `5d92b5aad6242cfcdcf65aa8064a12f7f31ec6a8` (`docs(qa): add step AR-1a r1 build review`, tree `0658b54234b2366a846e75bb92110a96d68544d3`)
- **Merge commit on `origin/main` (`HEAD^`):** `0b9137974cbe22796733c69befd56bdac8c60f04` (`Merge PR #246: Phase 1c.4 AR-1a r1: stone-lantern@2 Pagoda starter`)
- **Parents:** `3297d0b465bde2a590fdab70f28e48ad495807ba` (`origin/main` before the merge, `FLOOR 1781`) + `fd0bd4f790c542005d231057c87b5c4886a5a7bc` (reviewed branch tip)
- **Tree:** `f029fe6943632b6b86049f6e6003790d4335f06e`

## 1. Git State and PR

- GitHub PR #246, "Phase 1c.4 AR-1a r1: stone-lantern@2 Pagoda starter", is closed and merged into `main` as `0b9137974cbe22796733c69befd56bdac8c60f04` at 13:36:53 GMT on 31 Dec 2026. Its head is `step/ar-1a-r1-chatA` at `fd0bd4f790c542005d231057c87b5c4886a5a7bc`; its base was `3297d0b4`. It has 2 commits and 13 changed files (`+425 -36`).
- `origin/main` is `5d92b5aad6242cfcdcf65aa8064a12f7f31ec6a8`, with the single parent `0b9137974cbe22796733c69befd56bdac8c60f04`. `git diff --name-status 0b913797 5d92b5aa` adds only `docs/qa/step-ar-1a-r1-build-review.md` (`1 file changed, 111 insertions(+)`).
- The merge's tree and the reviewed tip's tree are both `f029fe6943632b6b86049f6e6003790d4335f06e`. `git merge-tree --write-tree 3297d0b4 fd0bd4f7` writes the same tree (exit 0, 0 conflicts), and `git diff fd0bd4f7 0b913797` is empty.
- The reviewed tip `fd0bd4f7` has parent (code head) `297f394c6fabc6c1f657bee524a7e187d63efd50` (tree `59aedf9e4d590f0802fdf3be12c16deec2cb231a`), whose parent is `3297d0b4`.
- `origin/step/ar-1a-r1-chatA` and `refs/pull/246/head` are still `fd0bd4f790c542005d231057c87b5c4886a5a7bc`. The earlier post-merge docs commit, the kit docs commit, the branch commits, the merge commit and the latest docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `3297d0b4`, the merge changes the 10 product/test files plus the 3 hand-back files (`13 files changed, 425 insertions(+), 36 deletions(-)`). With the following docs commit, `origin/main` differs from `3297d0b4` in `14 files changed, 536 insertions(+), 36 deletions(-)`. The hand-back commit adds only `handback/step-ar-1a/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge 0b913797` with `pass 1782 fail 0 (floor 1782)`; the saved verify-push log records `RESULT PASS push 5d92b5aa` with the same test counts. The gates below were run again independently.

### Documentation on main

| File | Added in | Lines | sha256 | blob | Locked local copy |
|---|---|---:|---|---|---|
| `docs/qa/step-ar-1a-r1-build-review.md` | `5d92b5aa` | 111 | `a930d4834b41421066a90e7a504f974e775f2255e5531eb47c4a4e5163f84c8f` | `69d01b9484e78fefbdafbae8dd110eebbd22b2d5` | `step-ar-1a-r1-build-review.md`, identical |
| `docs/qa/step-a2-1n-r1-post-merge.md` | `3884ef61` | 131 | `6aa53a98f5125dd2798d54830fdd762927d744710012773f9e99f3720786365b` | `415930c4f5a7bfceb44e781d8debcd13dce2324f` | `step-a2-1n-r1-post-merge.md`, identical |
| `docs/qa/step-ar-1a-r1-kit-review.md` | `3297d0b4` | 150 | `0b85b8c76ca4bfbc50fca6389a12d946c7066e06d468d3f71132c072422f23ad` | `40da4dd38a33cec1f9ae5bb9e11afbfff1c1d657` | `step-ar-1a-r1-kit-review.md`, identical |
| `docs/maker/steps/step-ar-1a.md` | `3297d0b4` | 556 | `b3f098e25a5dea79b65c463c80ece1042e41c18f3454f0d8118ce122a4447031` | `4f249d401d88a639b3450ecf54536f5dc5755858` | `ar-1a/step-ar-1a.md`, identical |

- The A2-1n r1 post-merge report was added by `3884ef61`, the only commit between the previous checked main `727dc658` and the kit docs commit `3297d0b4`. `3884ef61` adds nothing else. `3297d0b4` changes only 4 docs: it adds the AR-1a step guide and kit review, ticks SB-1r and A2-1n in the checklist, and updates line 3 of the authoring guide to r3.2 (`4 files changed, 709 insertions(+), 3 deletions(-)`).

### Product, pins and hand-back

- **Product/test blobs (same at `297f394c`, `fd0bd4f7`, `0b913797`, `5d92b5aa` and in the working tree): 10/10 match** the blob hashes in `docs/maker/steps/step-ar-1a.md`. The deleted file is gone from all four commits; its row shows the base blob. `git diff 3297d0b4 297f394c` is byte-identical to the approved kit's `ar-1a-reference.diff` (sha256 `c6fc04819a0b50be1ea15375d48ad403f0b1d56f260b15e320e501928f23babc`).

| File | Action | Blob | Lines |
|---|---|---|---|
| `data/recipes/stone-lantern@2.json` | A | `72d3f5e67c69bacb2e98850b9ea584050d811dd1` | 140 |
| `data/templates/demo.tileproj/recipes/stone-lantern@1.json` | D | `5a53685e86d9f90544096d83faac2f718d1420b1` (base) | — |
| `data/templates/demo.tileproj/recipes/stone-lantern@2.json` | A | `72d3f5e67c69bacb2e98850b9ea584050d811dd1` | 140 |
| `tests/FLOOR` | M | `30161eb2aec89848323372c57f421a31a9004a08` | 1 |
| `tests/art/a2-1k-roll4-vary.test.ts` | M | `37f28ee7439cf14608fe63a2deaf6f07410db6e7` | 152 |
| `tests/tools/ar-1a-pagoda.test.ts` | A | `69bde4008c724eea251835879f1e40cf42755926` | 24 |
| `tests/tools/m1-1e-starter.test.ts` | M | `ab06ba833888dea6dd069a64b7fce625d5eaa62a` | 79 |
| `tests/tools/sb-1b-roll-ref.test.ts` | M | `6d805f41459bd3bc5fa52efdea75573c6afe9580` | 98 |
| `tests/tools/sb-1r-ref-row.test.ts` | M | `330b316f596a83bce79787f9ab0f0a6915702388` | 160 |
| `tools/project/pack-template.ts` | M | `fdeb4cbb1cf2e75b33d2e45924202c18bdad9afa` | 108 |

- From the code tree, in a separate index, removing `docs/maker/steps/step-ar-1a.md` and `docs/qa/step-ar-1a-r1-kit-review.md` and restoring the checklist and authoring guide from `3884ef61` writes `404371122ef8ac7579072c3510e953daa987ddab`, the approved kit trial tree.
- `tests/FLOOR` reads `1782` (base `1781`).
- **Step size:** the product step is `349` changed lines (`+313 -36`) against `3297d0b4`, under the `350` target and the `400` cap. On `origin/main`, `scripts/step-size.sh 3297d0b465bde2a590fdab70f28e48ad495807ba` prints `460 changed lines (+424 -36) against 3297d0b4: 400-500: needs a written reason in Decisions` (exit 0).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main, the merge and the base have the same blob.
- **Build law:** the `2` added `tools` lines, both in `tools/project/pack-template.ts`, have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, network calls, local/session storage, new `Map` or chess references. `src`, `scripts`, `tools/maker`, `tools/play-stage`, `tests/tools/golden`, `package.json` and `package-lock.json` are unchanged. `scripts/check-law.sh`: `check:law OK (src)`. The existing pack is reused; no new entry, pack or cache is added. No phone rows are needed (`docs/maker/steps/step-ar-1a.md:86`).
- **Hand-back:** `handback/step-ar-1a/r1/changed-files.txt` is byte-identical to `git diff --name-status 3297d0b4 297f394c`, and `stat.txt` is byte-identical to `git diff --stat 3297d0b4 297f394c`. `git diff --check 3297d0b4 5d92b5aa` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the four documentation files listed above, the pending architecture patch, the full diff `727dc658..5d92b5aa` and this post-merge document: `box-paths PASS`. Raw grep for box paths on this post-merge document: `0` hits. The only other raw-grep matches are approved builder instructions naming the standard temporary directory, at `docs/maker/steps/step-ar-1a.md:7`, `docs/maker/steps/step-ar-1a.md:97`.

## 2. Automated Gates (freshly run on `origin/main` `5d92b5aa`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1782` tests, `1782` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1782, floor 1782)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 664 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 5d92b5aa` is main. Run separately against `3297d0b4`: `check:diff findings: 0 (base 3297d0b4)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (430 modules, 1443 dependencies cruised)`.
- `npx depcruise --config .dependency-cruiser.cjs src`: exit 0, `no dependency violations found (225 modules, 664 dependencies cruised)`.
- Focused, `node --test tests/tools/ar-1a-pagoda.test.ts tests/art/a2-1k-roll4-vary.test.ts tests/tools/m1-1e-starter.test.ts`: `12 tests, 12 pass, 0 fail`.
- Smokes ran once each, one after another, after all other gates and the Maker check finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9602`: exit 0, `37` ok, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`. HUD ungraded: `0 of 631800 px` differ outside the board at `390` and `0 of 583200 px` at `360`.
  - f4b1, port `9603`: exit 0, `14` ok, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 3.00 ms | 3.80 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 2.80 ms | 3.10 ms |

- The working tree stayed clean after the gates, and `HEAD` stayed `5d92b5aa`. No Engine Architect verify script was run.

## 3. Bake, Pack, Maker and Docs Recheck on `origin/main` `5d92b5aa`

### Bakes and pack

| Default bake | Tile | Size | sha256 |
|---|---:|---|---|
| `data/recipes/moss-crate@1.json` | 32 | 19x27 | `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` |
| `data/recipes/moss-crate@1.json` | 48 | 27x40 | `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9` |
| `data/recipes/stone-lantern@2.json` | 32 | 23x30 | `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242` |
| `data/recipes/stone-lantern@2.json` | 48 | 23x30 | `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242` |
| `data/templates/demo.tileproj/recipes/stone-lantern@2.json` | 32 | 23x30 | `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242` |
| `data/templates/demo.tileproj/recipes/stone-lantern@2.json` | 48 | 23x30 | `fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242` |

- Both `stone-lantern@2` copies have sha256 `98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1`, equal to the kit source `ar-1a/source-ea102-stone-lantern-2.json`. Each has 64 ops, one per line. Lint with seed 0 at tile 32 gives 100, ok true, for both. Roll 4 for both copies at tiles 32 and 48 gives 4 distinct keepers with no reasons.
- `data/recipes/stone-lantern@1.json` is kept unchanged (sha256 `a589f9b4029ce1aaf86ac4a1b546dae98e5d5fc2d5782e329f3d27a01110c6f8`); the demo copy of `stone-lantern@1` is absent.
- `packTemplate()` returns **20** files. Its recipes are `data/templates/demo.tileproj/recipes/moss-crate@1.json` (sha256 `fb955a679b3781a9920b6844253fbed04453bfbbcac94bb7a8974db7d14db6e3`) and `data/templates/demo.tileproj/recipes/stone-lantern@2.json` (sha256 `98c2201f8660cd878d40c8eb0f6a4aad5c72e7c23116613fff62b780839db4e1`).

### Maker smoke

Built Maker (`node tools/maker/build.ts`) at commit `5d92b5aa`, served at `/maker/` on port `9601`, headless Chrome 157.0.8103.78 with touch, 390×844 DPR 3. Fresh demo project → More → Bake Sketchbook → recipe picker → Stone Lantern (Pagoda) → Roll 4 Variants.

- **Picker:** It ("2 recipes in this project") shows exactly two rows: `moss-crate@1` ("Moss Crate 19×27 px ✓ Current v1", 1623 non-transparent thumbnail pixels) and `stone-lantern@2` ("Stone Lantern (Pagoda) 23×30 px v2", 926 non-transparent thumbnail pixels). 0 overlaps, 0 controls under 44×44.
- **Sketchbook:** selecting stone-lantern@2 opened the Pagoda. Its four Roll 4 cards were undimmed keepers marked ✓.
- **Errors:** `0` console or page errors, `0` external requests.

DOM boxes are `getBoundingClientRect()` in CSS px, copied from the probe output:

| Control | x | y | w | h |
|---|---:|---:|---:|---:|
| Picker sheet | 0 | 220 | 390 | 624 |
| Picker `moss-crate@1` | 14 | 309 | 362 | 78 |
| Picker `stone-lantern@2` | 14 | 396 | 362 | 70 |
| Pagoda Roll 4 tile 1 ✓ | 12 | 684 | 87 | 80 |
| Pagoda Roll 4 tile 2 ✓ | 105 | 684 | 87 | 80 |
| Pagoda Roll 4 tile 3 ✓ | 198 | 684 | 87 | 80 |
| Pagoda Roll 4 tile 4 ✓ | 291 | 684 | 87 | 80 |

- **Screenshot pixels:** the decoded `picker-390x844.png` is 1170×2532, and its picker rows contain 1276, 608 distinct colours; the decoded `sketchbook-pagoda-390x844.png` is 1170×2532, and its Roll 4 cards contain 185, 211, 227, 196 distinct colours.
- **Inline inspection:** The picker shows Moss Crate v1 (current) and Stone Lantern (Pagoda) v2, each with its thumbnail and full name. The Sketchbook shows the Pagoda lantern at 4× above four undimmed Roll 4 cards marked ✓ and the Bake bar. The recipe button shows the shortened name "Stone Lantern (Pago…". Nothing overlaps.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `ar-1a-r1-qa-shots-postmerge/picker-390x844.png` | 1170×2532 | `b1e740ce9ccfbafb9e1fc1d5a89c4eaf93382bc0bdafe161117f8910a2f49ed7` |
| `ar-1a-r1-qa-shots-postmerge/sketchbook-pagoda-390x844.png` | 1170×2532 | `ba2431e3bf76ee49aa9db5ec5ff2397ac23a57cbe868cf2571fe76eb4dffc835` |

### Docs versus code

- The step guide's goal matches the merged change: two identical Pagoda copies, the old demo copy removed, the pack switched to `stone-lantern@2` (`tools/project/pack-template.ts:91-94`), and `data/recipes/stone-lantern@1.json` kept as a test fixture, as ART-R2 in `docs/maker/phase-1c4-checklist.md:52` requires.
- Previous documentation notes are now fixed: `docs/maker/phase-1c4-checklist.md:12-13` mark SB-1r and A2-1n as merged, and `docs/maker/art/recipe-authoring-guide.md:3` now identifies itself as Guide r3.2.
- **Status drift, non-blocking:** `docs/maker/phase-1c4-checklist.md:14` still lists AR-1a as unchecked (`- [ ]`), and its AR-1a gates entry at line 76 is also unchecked. `docs/maker/features.md:3` is explicitly a snapshot of `d0985ba1`.

### Pending architecture patch

- `ar-1a-docs-v2/arch-ramps-1-6.patch`, sha256 `d5a774d13eaee8f750b4cb1f04a6df22a06ac2fde7598a8d9bdc79476fa0a917`, matches its `SHA256SUMS`.
- On `5d92b5aa`, `git apply --check --verbose arch-ramps-1-6.patch` exits 0. The patch was not applied to the checked working tree.
- It changes only `docs/maker/art-recipe-v2-bake-sketchbook-arch.md`, at lines 20, 217, 352 and 390 (`4 insertions(+), 4 deletions(-)`), correcting the reference-ramp range from 4–6 to 1–6. The preimage blob `59a8ebd` matches main; the resulting blob is `381ec41e14ac09b6a0324bb35e19970953a8fddc`.
- The new wording matches `src/art/ref-palette.ts:8-9` (`rampsMin = 4`, `rampsMax = 6`) and `:225-236`. Synthetic images give 0 visible colours → 0 ramps; 1 visible colour → 1 ramp; 2 visible colours → 2 ramps; 3 visible colours → 3 ramps; 8 visible colours → 6 ramps.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/main` `5d92b5aad6242cfcdcf65aa8064a12f7f31ec6a8`, `refs/heads/step/ar-1a-r1-chatA` `fd0bd4f790c542005d231057c87b5c4886a5a7bc`, `refs/pull/246/head` `fd0bd4f790c542005d231057c87b5c4886a5a7bc`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the 111-line post-merge build review (349 + 111 = 460). Against `3884ef61` it prints `1172 changed lines (+1133 -39)`, exit 1; against `727dc658` it prints `1303 changed lines (+1264 -39)`, exit 1, because those bases also count earlier documentation. The product step remains `349`.
2. The checklist entries for AR-1a should be marked as merged in PR #246.
3. The pending architecture patch fixes the architecture document only. `docs/maker/bake-sketchbook-1c4-ux-v2.md:166-167` still describes 4–6 reference colour ramps.
4. The recipe button truncates "Stone Lantern (Pagoda)", as recorded in the build review; this is cosmetic and pre-existing. The build review's other notes remain environment or wording notes: the builder's 78 px tiles versus QA's 80 px, and the `HEAD^^{tree}` wording in `HANDBACK.md` line 6.
5. `npm ci` reported 10 vulnerabilities (9 moderate, 1 critical). `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #246 merged the reviewed tip `fd0bd4f7`, the merge tree equals the reviewed tree `f029fe69`, the following commit adds only the locked build review, the A2-1n post-merge report and the AR-1a kit review match their saved copies, the moss-crate and Pagoda bakes and both Pagoda copies match, the pack has 20 files, the Maker picker shows moss-crate@1 and stone-lantern@2 with 0 console errors, the pending architecture patch applies cleanly, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
