# Phase 1c.4 Step SB-1c r1 Post-Merge Check (PR #251): Bake Sketchbook Debug tab additions

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2027-01-01 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `1d4c51c1d173e867c5accfe094116a9c63f28898` (`docs(qa): add step SB-1c r1 build review`, tree `e5c71f466158db5af4bf4044ffd3ba0ef083da7f`)
- **Merge commit on `origin/main` (`HEAD^`):** `a9a0ab9ab0dda28dcfe42607295ed976928c577a` (`Merge PR #251: Phase 1c.4 SB-1c r1: Bake Sketchbook Debug tab additions`)
- **Parents:** `c7c953afee6c42b77045a8c704b1d4610c2d6f49` (`origin/main` before the merge, `FLOOR 1796`) + `7f22978d538f367613242f25b06eb3afc6abca44` (reviewed branch tip)
- **Tree:** `ba48d7a3c33eb7d59c23bb60402357865144cab6`

## 1. Git State and PR

- GitHub PR #251, "feat(maker): step SB-1c Debug tab additions", checked through the public GitHub API without authentication, is closed and merged into `main` as `a9a0ab9ab0dda28dcfe42607295ed976928c577a` at 04:00:28 GMT on 1 Jan 2027. Its head is `step/sb-1c-r1-chatA` at `7f22978d538f367613242f25b06eb3afc6abca44`. It has 2 commits and 33 changed files (`+495 -31`).
- `origin/main` is `1d4c51c1d173e867c5accfe094116a9c63f28898`, with the single parent `a9a0ab9ab0dda28dcfe42607295ed976928c577a`. `git diff --name-status a9a0ab9a 1d4c51c1` adds only `docs/qa/step-sb-1c-r1-build-review.md` (`1 file changed, 131 insertions(+)`). Nothing else changed.
- The merge's tree and the reviewed tip's tree are both `ba48d7a3c33eb7d59c23bb60402357865144cab6`. `git merge-tree --write-tree c7c953af 7f22978d` writes the same tree (exit 0, 0 conflicts), and `git diff 7f22978d a9a0ab9a` is empty.
- The reviewed tip `7f22978d` has parent (code head) `24f4386f925fa2cf593ed1843eb0732dff86f0f8` (tree `054ceabfe4b094f9b5110ad404b1a50fa90129d7`), whose parent is `c7c953af`. Between the code head and the merge, only the 24 hand-back files are added.
- `origin/step/sb-1c-r1-chatA` and `refs/pull/251/head` are still `7f22978d538f367613242f25b06eb3afc6abca44`. `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- The commits from `f19f0f79` through `1d4c51c1` carry noreply author and committer emails.
- Against `c7c953af`, the merge changes the 9 product/test files plus 24 hand-back files (`33 files changed, 495 insertions(+), 31 deletions(-)`). With the following docs commit, `origin/main` differs from `c7c953af` in `34 files changed, 626 insertions(+), 31 deletions(-)`. The hand-back commit adds 24 files under `handback/step-sb-1c/r1/`: `HANDBACK.md`, `changed-files.txt`, `stat.txt` and 21 PNGs (3,406,064 bytes). No symlink was added; the only symlink is the pre-existing `tools/maker/catalogue.json`.

### Documentation on main

| File | Added in | Lines | sha256 | blob | Locked local copy |
|---|---|---:|---|---|---|
| `docs/qa/step-sb-1c-r1-build-review.md` | `1d4c51c1` | 131 | `b3ebd9899ed9df59aeca52bdfb813200a0d031a71ab760b2b13d841cb06848f3` | `2109180ea1a92ea5499b3e7027ed25c56cdec868` | `step-sb-1c-r1-build-review.md`, identical |
| `docs/qa/step-sb-1b2b-r1-post-merge.md` | `f19f0f79` | 173 | `0b95b8206a193bf39846c98181763881ff094c83c42b5373d7430930c79540af` | `2d1cd342d86e4a98d7497b8d1d8e5e6d799e8e02` | `step-sb-1b2b-r1-post-merge.md`, identical |
| `docs/maker/steps/step-sb-1c.md` | `c7c953af` | 742 | `8fe546f1c24a74f10760b1d0db7675530074d710ff37fdbcc71e26fd39b947fc` | `6d6206782a002bef1a1a099ddd7ffccff7e129ac` | `sb-1c-v3/step-sb-1c.md`, identical |
| `docs/qa/step-sb-1c-v3-kit-review.md` | `c7c953af` | 139 | `0a43f17e2ad066573683493573b64e1bfa19b0a9f022575b9f5373cb393013ef` | `cbd222e1dad267a4c93d7a8b6679c38f200eb2cd` | `step-sb-1c-v3-kit-review.md`, identical |

- Since the previous post-merge check on `fc6fb58a`, `f19f0f79` adds the SB-1b2b r1 post-merge report and ticks SB-1b2b (`docs/maker/phase-1c4-checklist.md:18`, PR #250 `bd7fc52c`). `22683ea4`, `aa84cb02` and `87aedc80` add the people plan v12b, v13u and v14b changes, the CTR annex and their docs reviews.
- `c7c953af` adds only the SB-1c step guide and the v3 kit review.

### Product, pins and hand-back

- **Product/test blobs (same at `24f4386f`, `7f22978d`, `a9a0ab9a`, `1d4c51c1` and in the working tree): 9/9 match** the blob hashes in `docs/maker/steps/step-sb-1c.md`. `git diff c7c953af 24f4386f` is byte-identical to the approved v3 kit's `sb-1c-v3/sb-1c-reference.diff` (sha256 `c8b75a71d0cca2f6b6641831cb1ed6d9c542d6b710ee7e77ede5658d8e3158a3`).

| File | Action | Blob | Lines |
|---|---|---|---|
| `tests/FLOOR` | M | `8522d8c37137a8d33d4a51ed3bd5e8bc3436dc46` | 1 |
| `tests/tools/sb-1b1-debug-tab.test.ts` | M | `4d274ac1ee48deb006b577100db858a32be9df93` | 146 |
| `tests/tools/sb-1c-debug-additions.test.ts` | A | `b4f60f55c8efcf83cc6e48c2e3aec225ea968782` | 153 |
| `tools/maker/app.css` | M | `16d7a1e1c53c1d5f4f84d196cdee24ee536d37e9` | 454 |
| `tools/maker/home.ts` | M | `e45f92127e73532db2702d5eee771935c48bd51e` | 922 |
| `tools/maker/sketchbook-debug.ts` | M | `87a2d6764703a04801416f4e9bdcc47f244a43ba` | 155 |
| `tools/maker/sketchbook-health.ts` | A | `97171264b683740aa6306b889939cd73932223d0` | 97 |
| `tools/maker/sketchbook-palette.ts` | M | `2207190b9d5707282e60a4d662cc27975ccab164` | 173 |
| `tools/maker/sketchbook.ts` | M | `dedba45bc359db0bd9ca32bfdb47e7e0b9da1949` | 414 |

- From the code tree, in a separate index, removing the step guide and the kit review writes `b72a514a744fa9b2e3884279b773436f5850ded8`, the approved kit trial tree.
- `tests/FLOOR` reads `1806` (base `1796`).
- **Step size:** the product step is `400` changed lines (`+369 -31`) against `c7c953af`. It is above the `350` target and exactly at the `400` cap; `docs/maker/steps/step-sb-1c.md:7-8` (SB-1c-R1) explains why it ships as one step. On `origin/main`, `scripts/step-size.sh c7c953afee6c42b77045a8c704b1d4610c2d6f49` prints `531 changed lines (+500 -31) against c7c953af: over 500: rejected (split the step)` (exit 1), because it also counts the 131-line build review.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main, the merge, the reviewed tip, the code head, the base and the previous checked main have the same blob.
- **Build law:** the `214` added `tools` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, network calls, local/session storage, new `Map` or chess references. `src`, `scripts`, `tools/project`, `tools/play-stage`, `tools/play-game`, `data`, `tests/tools/golden`, `tools/maker/build.ts`, `package.json` and `package-lock.json` are unchanged. `scripts/check-law.sh`: `check:law OK (src)`. No new entry, pack or cache. The slice is Maker-only, so no phone rows are needed.
- **Hand-back:** `handback/step-sb-1c/r1/changed-files.txt` is byte-identical to `git diff --name-status c7c953af 24f4386f`, and `stat.txt` is byte-identical to `git diff --stat c7c953af 24f4386f`. `git diff --check c7c953af 1d4c51c1` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on all 24 hand-back files, the four documentation files listed above, the pending checklist patch, the full diff `fc6fb58a..1d4c51c1` and this post-merge document: `box-paths PASS`. Raw grep on this post-merge document for all six box-path prefixes: `0` hits. Other raw-grep matches in the scanned files: `docs/maker/steps/step-sb-1c.md:120`. This is an approved builder instruction in the step guide naming the standard temporary directory.

## 2. Automated Gates (freshly run on `origin/main` `1d4c51c1`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1806` tests, `1806` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1806, floor 1806)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 664 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- Run separately: `npm run lint` (`eslint --max-warnings 0 .`), exit 0, no findings; `bash scripts/check-law.sh`, exit 0, `check:law OK (src)`; `npm run check:state`, exit 0, `check:state OK (src)`.
- `check:diff` inside green checks uncommitted lines because `HEAD 1d4c51c1` is main. Run separately against `c7c953af`: `check:diff findings: 0 (base c7c953af)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (433 modules, 1457 dependencies cruised)`.
- Focused, `node --test` on the eight test files listed in `docs/maker/steps/step-sb-1c.md:123`: `49 tests, 49 pass, 0 fail`.
- Smokes ran once each, one after another, after all automated gates and the Maker build finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9622`: exit 0, `37` ok, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with 0 px off by more than 2, worst 1. HUD ungraded: 0 of 631800 px differ outside the board at 390 and 0 of 583200 px at 360.
  - f4b1, port `9623`: exit 0, `14` ok, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 3.10 ms | 5.70 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 2.40 ms | 2.60 ms |

- The working tree stayed clean after the gates, and `HEAD` stayed `1d4c51c1`. No Engine Architect verify script was run.

## 3. Maker and Docs Recheck on `origin/main` `1d4c51c1`

### SB-1c UI smoke

Built Maker (`node tools/maker/build.ts`) at commit `1d4c51c1`, served at `/maker/` on port `9621`, headless Chrome 157.0.8103.78 with touch, at **390×844 DPR 3** and **360×800 DPR 3**. This ran alone after the two browser smokes. Fresh demo project → More → Bake Sketchbook → Moss Crate → Debug (Art Health) → Op-ID → tap the centre of the picture → expand and collapse the note where the note button is shown → Marks → Normals → open Macros → close Macros and use Show M5 → Palette → open Locked palette. Each view was left idle for one second before measuring.

| Viewport | State | Controls | Under 44×44 | Overflow | Overlapping pairs | Idle rAF / timeouts / intervals |
|---|---|---:|---:|---:|---:|---:|
| 390×844 | Art Health | 19 | 0 | 0 | 0 | 0 / 0 / 0 |
| 390×844 | Op-ID | 19 | 0 | 0 | 0 | 0 / 0 / 0 |
| 390×844 | Marks | 19 | 0 | 0 | 0 | 0 / 0 / 0 |
| 390×844 | Normals | 19 | 0 | 0 | 0 | 0 / 0 / 0 |
| 390×844 | Macros | 27 | 0 | 0 | 0 | 0 / 0 / 0 |
| 390×844 | Palette | 7 | 0 | 0 | 0 | 0 / 0 / 0 |
| 390×844 | Palette, locked list open | 7 | 0 | 0 | 0 | 0 / 0 / 0 |
| 360×800 | Art Health | 19 | 0 | 0 | 0 | 0 / 0 / 0 |
| 360×800 | Op-ID | 20 | 0 | 0 | 0 | 0 / 0 / 0 |
| 360×800 | Op-ID, note expanded | 20 | 0 | 0 | 0 | 0 / 0 / 0 |
| 360×800 | Marks | 19 | 0 | 0 | 0 | 0 / 0 / 0 |
| 360×800 | Normals | 19 | 0 | 0 | 0 | 0 / 0 / 0 |
| 360×800 | Macros | 27 | 0 | 0 | 0 | 0 / 0 / 0 |
| 360×800 | Palette | 7 | 0 | 0 | 0 | 0 / 0 / 0 |
| 360×800 | Palette, locked list open | 7 | 0 | 0 | 0 | 0 / 0 / 0 |

- **390:** Art Health opened by default (score 76, two warnings, 1× OK), with Macros closed. Op-ID tap showed `Step 1 · crate`. The Op-ID, Marks and Normals headers named their views. Macros showed 8 rows, and Show M5 opened it with one macro focused. Palette showed the display-only `✓ Palette lock` pill before and after opening the locked list. Smallest measured width 48 px, smallest measured height 44 px; 0 disabled controls and 0 controls outside the viewport.
- **360:** Art Health opened by default (score 76, two warnings, 1× OK), with Macros closed. Op-ID tap showed `Step 1 · crate`. The note's ? button expanded and collapsed the note. The Op-ID, Marks and Normals headers named their views. Macros showed 8 rows, and Show M5 opened it with one macro focused. Palette showed the display-only `✓ Palette lock` pill before and after opening the locked list. Smallest measured width 44 px, smallest measured height 44 px; 0 disabled controls and 0 controls outside the viewport.

- **Errors:** `0` page errors, `0` console errors, `0` external requests.
- **Inline inspection:** At both sizes, Art Health shows a score of 76, two warnings with suggested fixes and the 1× OK pill. Op-ID shows the coloured picture and the note "Step 1 · crate". Macros shows M1 with its Copy button above the fixed copy bar. Palette shows the green "✓ Palette lock" pill on the Moss Crate card. At 360, the Debug content continues below the visible area and scrolls, and Copy Macros for AI wraps onto two lines inside its button. Nothing overlaps.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `sb-1c-r1-qa-shots-postmerge/390x844-art-health.png` | 1170×2532 | `7e797e8fb148dc63b24531d5dfc9e7fdf07150bf8739b053305593a50fcf1080` |
| `sb-1c-r1-qa-shots-postmerge/390x844-op-id.png` | 1170×2532 | `66ae49420be66d312d01721b81f8e21abf35370f73a7e9e2157e1bf4b8a5c80b` |
| `sb-1c-r1-qa-shots-postmerge/390x844-macros.png` | 1170×2532 | `440953650b59b5144f510c8c90842fbf34d5c8a660ce09836f938bb22ef48afb` |
| `sb-1c-r1-qa-shots-postmerge/390x844-palette.png` | 1170×2532 | `f4b6fe4e1f67eda99c82101c890764e805c8d7a85fecd7c7c71d2656f14f2e38` |
| `sb-1c-r1-qa-shots-postmerge/360x800-art-health.png` | 1080×2400 | `afa7c8a911e255bf0742d7a298eebc0ccfc83c843e730577a0331e34bbf9f7cc` |
| `sb-1c-r1-qa-shots-postmerge/360x800-op-id.png` | 1080×2400 | `c1b7324101ab30a83103bd2ee990dd4bf888f5c786425e9991db4075b0852226` |
| `sb-1c-r1-qa-shots-postmerge/360x800-macros.png` | 1080×2400 | `df299ad3426e0ab68c4b4381ec07382fe12bc6d75f3e087898a314df6ea17143` |
| `sb-1c-r1-qa-shots-postmerge/360x800-palette.png` | 1080×2400 | `56ad7469adc3c286e4c9e02d845f4203ca0c45db55fdacfdbcfcfaed3869bda3` |

### Docs versus code

- The step guide's rulings match the merged code. The three added views are defined in `tools/maker/sketchbook-health.ts:9`, Art Health is built at `tools/maker/sketchbook-health.ts:69`, Macros at `:81` and the Palette lock pill at `:92`.
- **Status drift, non-blocking:** `docs/maker/phase-1c4-checklist.md:19` still lists SB-1c as unchecked (`- [ ]`); the pending patch below ticks it. `docs/maker/features.md:3` is explicitly a snapshot of `d0985ba1`.

### Pending checklist patch v3

- `sb-1c-docs-v3/checklist-tick-sb-1c-after-merge.patch`, sha256 `adb4fdf876daab67fa02092c927b1aef1f72eaa79779b6b0497aef849fd80f10`, matches its `SHA256SUMS`. It contains the placeholders `<PR>` and `<SHA>`, once each. Replace `<PR>` with **251** and `<SHA>` with **`a9a0ab9a`**.
- On `1d4c51c1`, `git apply --check --verbose` exits 0 for the original patch and for a copy with those values filled in. The filled copy has sha256 `cc9aefcd506512d87c7c40479da55aec42da13bbf6a9b4c379d1b8fb87c99c60`.
- The filled copy was applied only to a separate index. It changes only line 19 of `docs/maker/phase-1c4-checklist.md`, ticking SB-1c with `FLOOR` 1806. The checked working tree was not changed.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/main` `1d4c51c1d173e867c5accfe094116a9c63f28898`, `refs/heads/step/sb-1c-r1-chatA` `7f22978d538f367613242f25b06eb3afc6abca44`, `refs/pull/251/head` `7f22978d538f367613242f25b06eb3afc6abca44`. All unchanged.

## 5. Non-Blocking Notes

1. The shared tick v3 still contains `<PR>` and `<SHA>`. Fill them with 251 and `a9a0ab9a` before pushing; the shared patch itself was left unchanged.
2. `scripts/step-size.sh` on `origin/main` counts the 131-line post-merge build review (400 + 131 = 531), so it reports the step as over 500 and exits 1. Against `87aedc80` it prints `1412 changed lines (+1381 -31)`, exit 1; against `fc6fb58a` it prints `2574 changed lines (+2493 -81)`, exit 1, because those bases also count earlier documentation. The product step remains `400`.
3. `handback/step-sb-1c/r1/HANDBACK.md:63-64,66` still says "CSS was not changed", although `tools/maker/app.css` adds 29 lines. This is the wording drift accepted in the build review. The build review's cosmetic font notes also remain.
4. The commit message of `f19f0f79` says "SB-1b2b r2 post-merge PASS", but it added the SB-1b2b r1 post-merge report, which is byte-identical to the locked local copy.
5. `docs/maker/bake-sketchbook-1c4-ux-v2.md:166-167` still describes 4–6 reference colour ramps, while Palette supports 0–6.
6. `npm ci` reported 10 vulnerabilities (9 moderate, 1 critical). `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #251 merged the reviewed tip `7f22978d`, the merge tree equals the reviewed tree `ba48d7a3`, the following commit adds only the locked build review, Art Health, Op-ID, Macros and Palette render at 390 and 360 with 0 overflow, all controls at least 44×44, 0 idle animation frames and 0 errors, the checklist patch applies cleanly (its two placeholders still need filling), green passes 1806/1806, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
