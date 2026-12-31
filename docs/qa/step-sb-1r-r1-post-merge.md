# Phase 1c.4 Step SB-1r r1 Post-Merge Check (PR #244): Reference row with worker decode

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-31 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `3ae8c68a3b9703f0e60dc90e2ea4e9881927419d` (`docs(qa): add step SB-1r r1 build review`, tree `4822e8d40efb36a3a426ee4ec233b272ade7ef71`)
- **Merge commit on `origin/main` (`HEAD^`):** `6817b753f87ca95d5dec78682a81f14bc6447e2a` (`Merge PR #244: Phase 1c.4 SB-1r r1: Reference row with worker decode`)
- **Parents:** `9e61ed27854dcb05ab72cef52eb064b54709a503` (`origin/main` before the merge, `FLOOR 1769`) + `e7db8c751bd2567ddbcca4f5c4a20defa91e6b80` (reviewed branch tip)
- **Tree:** `52f52126dde9f3d0a0e40a946f87531bb48c9955`

## 1. Git State and PR

- GitHub PR #244, "Phase 1c.4 SB-1r r1: Reference row with worker decode", is closed and merged into `main` as `6817b753f87ca95d5dec78682a81f14bc6447e2a` at 03:18:11 GMT on 31 Dec 2026. Its head is `step/sb-1r-r1-chatA` at `e7db8c751bd2567ddbcca4f5c4a20defa91e6b80`; its base was `9e61ed27`. It has 2 commits and 12 changed files (`+485 -9`).
- `origin/main` is `3ae8c68a3b9703f0e60dc90e2ea4e9881927419d`, with the single parent `6817b753f87ca95d5dec78682a81f14bc6447e2a`. `git diff --name-status 6817b753 3ae8c68a` adds only documentation: `docs/qa/step-sb-1r-r1-build-review.md` (blob `2736e81f908f4b141a676531a51ae856ef1dfee9`, `129` lines), sha256 `574d392565a959294a05cb64572cb126f381038b703727ead380a1faf84d868e`. Its blob equals the blob of the locked build review. Nothing else is on `origin/main` after the merge.
- The merge `6817b753f87ca95d5dec78682a81f14bc6447e2a` has parents `9e61ed27854dcb05ab72cef52eb064b54709a503` and `e7db8c751bd2567ddbcca4f5c4a20defa91e6b80`. Its tree and the reviewed tip's tree are both `52f52126dde9f3d0a0e40a946f87531bb48c9955`. `git merge-tree --write-tree 9e61ed27 e7db8c75` writes the same tree (exit 0, 0 conflicts), and `git diff e7db8c75 6817b753` is empty.
- The reviewed tip `e7db8c75` has parent (code head) `d547d5d656f884629b01f0c91a52f74e80e637cb` (tree `5f7b808fa338b086747a00bb321864485181e9e7`), whose parent is `9e61ed27`.
- `origin/step/sb-1r-r1-chatA` and `refs/pull/244/head` are still `e7db8c751bd2567ddbcca4f5c4a20defa91e6b80`. The kit docs commit, the branch commits, the merge commit and the build-review commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `9e61ed27`, the merge changes the 9 product/test files plus the 3 hand-back files (`12 files changed, 485 insertions(+), 9 deletions(-)`). `origin/main` adds only the build review (`13 files changed, 614 insertions(+), 9 deletions(-)`). The hand-back commit adds only `handback/step-sb-1r/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge 6817b753` with `pass 1775 fail 0 (floor 1775)`; the saved verify-push log records `RESULT PASS push 3ae8c68a` with the same test counts. The gates below were run again independently.

### Docs commit `9e61ed27`

Against its parent `36e99d64738385449527b2c1796881f34d20fab6`, `9e61ed27` adds 3 files, docs only (`1019 insertions(+)`). All three are unchanged on the merge and on current main.

| File | Lines | sha256 | Locked local copy |
|---|---:|---|---|
| `docs/maker/steps/step-sb-1r.md` | 664 | `74ec82cc2f3a096c61c6547d8ad0cd58ebd40600c07466479129523f85e581b8` | `sb-1r-v2/step-sb-1r.md`, identical |
| `docs/qa/step-sb-1r-r1-kit-review.md` | 170 | `f7183a5162bd039d1c4ef997ddc587e02e2821d3b656f97ef3dac7b8e68064dd` | `step-sb-1r-r1-kit-review.md`, identical |
| `docs/qa/step-sb-1r-r1-kit-review-v2.md` | 185 | `207ee297eae3cef1791902310493ca16bc07f6f8f014499eb3b4bf0c18d91ec4` | `step-sb-1r-r1-kit-review-v2.md`, identical |

### Product, pins and hand-back

- **Product/test blobs (same at `d547d5d6`, `e7db8c75`, `6817b753`, `3ae8c68a` and in the working tree): 9/9 match** the blob hashes in guide lines 91–99 and the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `tests/FLOOR` | M | `23f6521b133e0309984184c1de65dae0e4325e6b` | 1 (`1775`) |
| `tests/tools/sb-1b-roll-ref.test.ts` | M | `3b6f549328e99c24faa30cda493dfc3c3030ab77` | 98 |
| `tests/tools/sb-1r-ref-row.test.ts` | A | `6365e330de2d698284d9662a7856f37e0d331de4` | 160 |
| `tools/maker/app.css` | M | `447776666e1e5199eafb5966c63d75d9d8211ba5` | 377 |
| `tools/maker/build.ts` | M | `e40783974856c254acf886f669c8b20adcb0b257` | 45 |
| `tools/maker/home.ts` | M | `76b409bf2f9e5831a24850ea220e600404f6d18a` | 879 |
| `tools/maker/sketchbook-ref-worker.ts` | A | `7bb27c7fad7de67d9c398d286673d24adafe7a6e` | 26 |
| `tools/maker/sketchbook-ref.ts` | A | `ab2ee69c444a9e4c75576bbef7266ca465ca3d6f` | 124 |
| `tools/maker/sketchbook.ts` | M | `af601fe16e8bbb032efd2b924d2b158be56b0f5b` | 263 |

- From the code tree `5f7b808f`, in a separate index, removing the SB-1r guide, both kit reviews and CN-040, and restoring `docs/maker/data/project-format.md` and `docs/maker/art/recipe-authoring-guide.md` from `49f7b4ab`, writes `a962d3e0ba811a05be3cbcd639bf384bdba60423`, the approved kit trial tree.
- `tests/FLOOR` reads `1775` (base `1769`).
- **Step size:** the product step is `386` changed lines (`+377 -9`) against `9e61ed27`. It is above the `350` target; the guide's Decisions section (`docs/maker/steps/step-sb-1r.md:83`) gives the reason, and the step is under the `400` cap. On `origin/main`, `scripts/step-size.sh 9e61ed27854dcb05ab72cef52eb064b54709a503` prints `515 changed lines (+506 -9)`, exit 1, because it also counts the `129`-line QA build review (`386 + 129 = 515`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main, the merge and the base have the same blob.
- **Build law:** the `215` added `tools` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, network calls, local/session storage, new `Map` or chess references. `src`, `scripts`, `tools/play-stage`, `tools/play-game`, `tests/tools/golden`, `data`, `package.json` and `package-lock.json` are unchanged. `scripts/check-law.sh`: `check:law OK (src)`. The slice is Maker-only, so no phone rows are needed.
- **Hand-back:** `handback/step-sb-1r/r1/changed-files.txt` is byte-identical to `git diff --name-status 9e61ed27 d547d5d6`, and `stat.txt` is byte-identical to `git diff --stat 9e61ed27 d547d5d6`. `git diff --check 9e61ed27 3ae8c68a` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the build review, both kit reviews, the guide, the full diff `36e99d64..3ae8c68a` and this post-merge document: `box-paths PASS`. Raw grep for box paths on this post-merge document: `0` hits. The other scanned files have 4 raw-grep matches across the files and the diff, located in the files at `docs/maker/steps/step-sb-1r.md:7`, `docs/maker/steps/step-sb-1r.md:116`, and the same two lines repeated in the diff. Both are builder instructions in the approved guide naming the standard temporary directory.

## 2. Automated Gates (freshly run on `origin/main` `3ae8c68a`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1775` tests, `1775` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1775, floor 1775)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 663 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 3ae8c68a` is main. Run separately against `9e61ed27`: `check:diff findings: 0 (base 9e61ed27)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (430 modules, 1442 dependencies cruised)`.
- `npx depcruise --config .dependency-cruiser.cjs src`: exit 0, `no dependency violations found (225 modules, 663 dependencies cruised)`.
- Focused, `node --test tests/tools/sb-1r-ref-row.test.ts`: `6` tests, `6` pass, `0` fail.
- Smokes ran once each, one after another, after all other gates and the Maker check finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9552`: exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`. HUD ungraded: `0 of 631800 px` differ outside the board at `390` and `0 of 583200 px` at `360`.
  - f4b1, port `9553`: exit 0, `14 ok`, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 2.80 ms | 3.00 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 2.60 ms | 3.10 ms |

- The working tree stayed clean after the gates, and `HEAD` stayed `3ae8c68a`. No Engine Architect verify script was run.

## 3. Maker and Docs Recheck on `origin/main` `3ae8c68a`

### Maker smoke

Built Maker (`node tools/maker/build.ts`) at commit `3ae8c68a`, served at `/maker/` on port `9551`, headless Chrome 157.0.8103.78 with touch, 390×844 DPR 3. The bundle contains its own `tools/maker/sketchbook-ref-worker.js`. Fresh demo project → More → Bake Sketchbook → Stone Lantern → Roll 4 Variants. Input picture: the real 4000×3000 photograph `real-4000x3000.jpg` used in the branch review, sha256 `266866fb3fb6296db12d7d01e1ce2f63008c693d4841e82391bc539d6a5569ed`.

- **Full load (1× CPU):** starting from "No reference", the worker `sketchbook-ref-worker.js` returned ok with `4000×3000` and 6 ramps. The row showed `real-4000x3000.jpg` and "6 ramps" `7377` ms after setting the input. The 44×44 thumbnail canvas had `1452` non-transparent pixels and `1373` colours. Main-thread `createImageBitmap` calls: `0`. One idle worker remained until Close; Close terminated it (1 created, 1 terminated).
- **Close during Reading (4× CPU throttle):** after reopening and rolling, the same picture was loaded again. The row showed "Reading…", `aria-busy="true"`, with `Change` disabled. The pointerdown on Close recorded "Reading…" and `aria-busy="true"`. The Sketchbook closed `83` ms after the touch was sent, as measured by the probe. The second worker was terminated before returning a result (cumulative: 2 created, 2 terminated, 0 live).
- **Reopen:** After reopening and waiting 9 seconds, the row still showed "No reference" and the cancelled worker had delivered no result.
- **Errors:** `0` console errors, `0` page errors, `0` external requests.

DOM boxes are `getBoundingClientRect()` in CSS px, copied from the probe output with the picture loaded and Roll 4 open:

| Control | x | y | w | h | right | bottom |
|---|---:|---:|---:|---:|---:|---:|
| Reference row | 12 | 610 | 366 | 64 | 378 | 674 |
| Change | 288.33 | 620 | 78.67 | 44 | 367 | 664 |
| Roll 4 tile 1 | 12 | 684 | 87 | 80 | 99 | 764 |
| Roll 4 tile 2 | 105 | 684 | 87 | 80 | 192 | 764 |
| Roll 4 tile 3 | 198 | 684 | 87 | 80 | 285 | 764 |
| Roll 4 tile 4 | 291 | 684 | 87 | 80 | 378 | 764 |
| Bake | 12 | 782 | 179 | 52 | 191 | 834 |

- These match the guide's bounds table for 390×844 DPR 3. Initially, after loading and during Reading: `0` overlaps, `0` controls outside the viewport, `0` controls under 44×44, `0` clipped text, no page scroll (844/844 vertically, 390/390 horizontally).
- **Screenshot pixels:** the decoded loaded screenshot is 1170×2532. The reference thumbnail area contains 1410 distinct colours, and Bake at CSS point (25, 808) is blue `(47, 91, 255)`.
- **Inline inspection:** the loaded screenshot shows the landscape thumbnail, the full file name, "6 ramps" and the `Change` button, above four numbered Roll 4 cards and the Bake bar. The reopened screenshot shows "No reference" and a fresh Moss Crate view. Elements are rendered, and nothing overlaps or is clipped.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `sb-1r-qa-shots-postmerge/390x844-dpr3-loaded.png` | 1170×2532 | `7bf5930c134d4296959f2d45e03614cb7e24e5103dedfe87e3613e7d60a3591b` |
| `sb-1r-qa-shots-postmerge/390x844-dpr3-reopened.png` | 1170×2532 | `c0e310567bd3af64db580db2fe50c8086e55197565c60e8261d752eb62dc6331` |

### Docs versus code

- The guide's scope and rulings SB-1r-R1 through R8 match the merged code, as do all 9 file deltas and blobs. The worker is a separate build entry (`tools/maker/build.ts:7`, `:13`) and decodes with `createImageBitmap` and `OffscreenCanvas` (`tools/maker/sketchbook-ref-worker.ts:9-17`). Pictures up to 4096 px keep their native size (`src/art/ref-palette.ts:9`, `tools/maker/sketchbook-ref.ts:53-58`).
- Reset, open and Close each cancel the decode and increment `refSeq` (`tools/maker/sketchbook.ts:80-81`, `:86-87`, `:113-114`); stale results are ignored (`:167`, `:176`, `:180`). File changes are handled at `tools/maker/home.ts:825`.
- The reference row text "6 ramps" matches `docs/maker/bake-sketchbook-1c4-ux-v2.md:154` for the period before SB-1b2. The session-only behaviour on Close matches `docs/maker/art-recipe-v2-bake-sketchbook-arch.md:219`.
- **Status drift, non-blocking:** `docs/maker/phase-1c4-checklist.md:12` still lists SB-1r as unchecked (`- [ ]`), while line 11 marks SB-1b as merged with PR #243. `docs/maker/features.md:3` is explicitly a snapshot of `d0985ba1`.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `3ae8c68a3b9703f0e60dc90e2ea4e9881927419d`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/sb-1r-r1-chatA` `e7db8c751bd2567ddbcca4f5c4a20defa91e6b80`, `refs/pull/244/head` `e7db8c751bd2567ddbcca4f5c4a20defa91e6b80`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`515`, exit 1). Against `36e99d64` it prints `1534 changed lines (+1525 -9)`, exit 1, and against `49f7b4ab` `1750 changed lines (+1736 -14)`, exit 1, because those bases also count earlier documentation. The product step remains `386`.
2. The checklist entry for SB-1r should be marked as merged in PR #244.
3. The architecture note `docs/maker/art-recipe-v2-bake-sketchbook-arch.md:217` describes 4 to 6 ramps; the branch review recorded 3 ramps for a two-colour picture, which the step guide pins as the intended result. This older architecture wording does not affect this slice's behaviour.
4. The branch review's other notes still stand: one idle worker remains after a finished load until Close, the two occasional 50 ms and 56 ms long tasks near the end of a 4× load, and the builder's differing layout measurements.
5. `npm ci` printed that it found 10 dependency vulnerabilities (9 moderate, 1 critical), the same count as in the previous post-merge check. `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #244 merged the reviewed tip `e7db8c75`, the merge tree equals the reviewed tree `52f52126`, the following commit adds only the locked build review, the kit docs and the 9 product/test blobs match, the Maker loads a picture in the worker and closes during Reading with 0 console errors, the docs describe the merged code, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
