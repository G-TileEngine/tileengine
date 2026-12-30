# Phase 1c.4 Step A4-1 r1 Post-Merge Check (PR #239): Offline Colourblind Simulation and CIEDE2000 (first slice)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `cd1079a2eca1f4c1957324afc96affc4d695ae18` (`docs(qa): add step A4-1 r1 build review`, tree `3610d1d17159b74397df74cb5887716a300c79d7`)
- **Merge commit on `origin/main` (`HEAD^`):** `edd7d762bf16dca83874ae10473449e48ac04d40` (`Merge PR #239: Step A4-1 r1: colourblind simulation and CIEDE2000`)
- **Parents:** `1d9db565b084a9bbe68523795d0edca81d98d55e` (`origin/main` before the merge, `FLOOR 1734`) + `fb151a175661d19111b23937825ac015d40ee68d` (reviewed branch tip)
- **Tree:** `af1edd6bf9b43742a654c5d888cb7819376b7646`

## 1. Git State and PR

- GitHub PR #239, "Step A4-1 r1: colourblind simulation and CIEDE2000", is closed and merged into `main` as `edd7d762bf16dca83874ae10473449e48ac04d40` at 02:47:09 GMT on 30 Dec 2026. Its head is `step/a4-1-r1-chatA` at `fb151a175661d19111b23937825ac015d40ee68d`; its base was `1d9db565`. It has 2 commits and 7 changed files (`+416 -1`).
- **CEO's typed OK:** the CEO typed `OK to merge fb151a17` in QA's chat (t1432u, 02:43 GMT, 30 Dec 2026). This approves the reviewed tip, which is the merge's second parent. The merge commit (02:44:17 GMT) and GitHub's merge time (02:47:09 GMT) come after that OK.
- `origin/main` is `cd1079a2eca1f4c1957324afc96affc4d695ae18`, with the single parent `edd7d762bf16dca83874ae10473449e48ac04d40`. `git diff --name-status edd7d762 cd1079a2` adds only `docs/qa/step-a4-1-r1-build-review.md` (blob `6482c260f1d347329b996bf55e7ff17ccc6ea234`, `104` lines), sha256 `2d5e6e555359bf13ae1847ee77fa0821621538ff0735419e83f8052c56964195`, byte-identical to the locked build review. Nothing else is on `origin/main` after the merge.
- The merge `edd7d762bf16dca83874ae10473449e48ac04d40` has parents `1d9db565b084a9bbe68523795d0edca81d98d55e` and `fb151a175661d19111b23937825ac015d40ee68d`, and tree `af1edd6bf9b43742a654c5d888cb7819376b7646`. `git merge-tree --write-tree 1d9db565 fb151a17` writes the same tree (exit 0, 0 conflicts). `git diff --stat fb151a17 edd7d762` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `fb151a17` has parent (code head) `b964a80f86e09246d7a88cc05fb9ada102726274` (tree `745ea1f87732c22ceed5f0f9774ac52ac3ab316c`), whose parent is `1d9db565b084a9bbe68523795d0edca81d98d55e`, the merge-base.
- `origin/step/a4-1-r1-chatA` and `refs/pull/239/head` are still `fb151a175661d19111b23937825ac015d40ee68d`. The branch commits, the merge commit and the docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `1d9db565`, the merge changes the 4 product/test files plus the 3 hand-back files (`7 files changed, 416 insertions(+), 1 deletion(-)`). `origin/main` adds only the build review (`8 files changed, 520 insertions(+), 1 deletion(-)`).
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge edd7d762` with `pass 1742 fail 0 (floor 1742)`; the saved verify-push log records `RESULT PASS push cd1079a2` with the same test counts. The gates below were run again independently.
- **Kit:** `docs/maker/steps/step-a4-1.md`: sha256 `d087702ef4d6110f4578b8fb3b742b76c346cd469684230305484f87801123d4`, `505` lines, byte-identical to the approved kit `a4-1`. `docs/qa/step-a4-1-r1-kit-review.md`: sha256 `717ac5a3161cf6df24dd38cc08b21d59a27e88915590ec513bc6c64a3e5ab61a`, `70` lines.
- **Phase 1c.4 docs: 7/7** in `docs/maker/` are byte-identical to the local Phase 1c.4 copies and pass its checksum list (7/7 OK):

| File | Lines | sha256 |
|---|---:|---|
| `docs/maker/accessibility-novelist-suite-ux.md` | 211 | `3df9055c5f89b3869f0988b8204504e4efdcbf4df69bee98503861320f827d43` |
| `docs/maker/bake-sketchbook-1c4-ux-v2.md` | 297 | `d8de2a044712f18712de536b93338d584e205df3aeecd4faf408ede9fcd3c9a7` |
| `docs/maker/bake-sketchbook-colour-format-rulings.md` | 121 | `2b7346806835bf8773762bc032beabf9842d4d8e4958ac7d86c412e4dafb012f` |
| `docs/maker/grok-build-sketchbook.md` | 58 | `6bd0cf5662f887175b10b143fc2f060fabd8740e2bbeca4c5cfad3500feea37f` |
| `docs/maker/offline-art-vfx-3wave-ux.md` | 43 | `7ff13c2eafd13d2a7d1224e8b53b425c793017c885460f08f06cde51434fa70b` |
| `docs/maker/phase-1c4-checklist.md` | 64 | `2e6f6179bde8b27f35d169aa603949499f3fe93b564be9638d3050c3c950649e` |
| `docs/maker/phase-1c4-slice-plan.md` | 95 | `55e642d157590d146fd702857539ff26f91aae72db291157b0593e86cfbba57d` |

- **Product/test blobs (same at `b964a80f`, `edd7d762`, `fb151a17` and `cd1079a2`): 4/4 match** the full blob hashes in the kit guide. All four content sha256 values also match the hand-back.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/cvd.ts` | A | `a9735a15628dbc1af49fda2f2793e32de005179e` | 204 |
| `src/art/index.ts` | M | `b8adae6a96232fe3114f132962afd8eeca765462` | 25 |
| `tests/FLOOR` | M | `0975ddac68d44a950e4139c83549cb1600fb5b48` | 1 (`1742`) |
| `tests/art/a4-1-cvd.test.ts` | A | `858c449e3e04e4d6a5b012de3e58d972b1924bb5` | 124 |

- `tests/FLOOR` reads `1742` (base `1734`).
- **Step size:** the product step is `331` changed lines (`+330 -1`) against `1d9db565`, under the `350` target and the `400` cap. On `origin/main`, `bash scripts/step-size.sh 1d9db565` prints `435 changed lines (+434 -1)`, because it also counts the `104`-line QA build review (`331 + 104 = 435`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- The added `src` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, `fetch`, URLs, WebSocket or `new Map`. `bash scripts/check-law.sh`: `check:law OK (src)`. Outside `src/art/cvd.ts`, the only reference to the new functions in `src` and `tools` is the re-export in `src/art/index.ts`.
- **Hand-back:** `handback/step-a4-1/r1/changed-files.txt` matches `git diff --name-status 1d9db565 b964a80f`, and `stat.txt` matches `git diff --stat 1d9db565 HEAD -- src tests`.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the build review, the full diff `1d9db565..cd1079a2` and this post-merge document: `box-paths PASS`. Raw grep for box paths on the same files: `0` hits.

## 2. Automated Gates (freshly run on `origin/main` `cd1079a2`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0; `1742` tests, `1742` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1742, floor 1742)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (224 modules, 658 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD cd1079a2` is main. Run separately against `1d9db565`: `check:diff findings: 0 (base 1d9db565)`, exit 0.
- `node --test tests/art/a4-1-cvd.test.ts`: `8` tests, `8` pass, `0` fail.
- Focused `node --test tests/art/a4-1-cvd.test.ts tests/recipe-parity.test.ts`: `10` tests, `10` pass, `0` fail.
- `node --test tests/art/*.test.ts` (`25` files): `139` tests, `139` pass, `0` fail.
- `3x` b2s smoke, sequential, on distinct free ports `4261`, `4262`, `4263` (not 6081 or 5903), after all other gates and probes finished and with no other review work running: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (`2D canvas resizes 0`, look memory `33.25 MiB` at `390`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `cd1079a2`. No Engine Architect verify script was run.

## 3. Independent Probe on `origin/main` `cd1079a2`

Scratch Node probes: `6` checks passed, `0` failed.

- **v1 goldens:** `data/recipes/moss-crate@1.json`: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match.
- **Sharma pairs:** `34/34` match `deltaE00` to 4 decimals, including hue-wrap pair 17 (`27.1492`). The largest absolute difference is `0.0000495`. Swapping each pair gives the same value, and a colour compared with itself gives `0`.
- **Ally Green vs Enemy Red and safe swatches:**

| Pair | Normal | Protanopia | Deuteranopia | Tritanopia | Level |
|---|---:|---:|---:|---:|---|
| Ally Green `#3EAA4E` vs Enemy Red `#CC343A` | 70.6 | 30.6 | 9.4 | 68.3 | `warn` |
| Cyan-Blue `#1f6fd6` vs Amber `#f09618` | 57.8 | 68.1 | 74.4 | 83.8 | `pass` |
| Violet `#6a3fd1` vs Gold `#f2c230` | 76.6 | 82.7 | 81.8 | 74.5 | `pass` |
| Ink Navy `#1d2b53` vs Ivory `#f4efe2` | 74.7 | 74.7 | 76.6 | 80.9 | `pass` |

- The Ally Green / Enemy Red lowest value is deuteranopia `9.4` against limit `20`; with `shapeCue: true` the values and the `warn` level are unchanged. `CVD_SAFE_SWATCHES` holds exactly the 3 swatches above, all passing; the array and each entry are frozen.
- **Simulation:** all 256 greys are unchanged in all three modes. `simulateCvd(#3EAA4E, deuteranopia)` is `[149,149,82]` and `simulateCvd(#CC343A, deuteranopia)` is `[124,124,48]`. Simulating the 32 tile `moss-crate` bake in all three modes matches the per-colour result, preserves alpha, leaves the input unchanged and repeats identically. Five invalid inputs throw `RangeError`.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `cd1079a2eca1f4c1957324afc96affc4d695ae18`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a4-1-r1-chatA` `fb151a175661d19111b23937825ac015d40ee68d`, `refs/pull/239/head` `fb151a175661d19111b23937825ac015d40ee68d`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`435`). Against the earlier kit base `70c93e2e` it prints `1899`, exit 1, because it also counts the nine kit docs. The product step remains `331`.
2. `npm ci` printed that it found 10 dependency vulnerabilities (9 moderate, 1 critical), the same count as in the previous post-merge check. `package.json` and `package-lock.json` are unchanged by this merge.
3. As the branch review noted, `src/art/cvd.ts` still ends with a blank line 204; green's lint is clean. Preview timing is not a gate.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #239 merged the reviewed tip approved by the CEO, the merge tree equals the reviewed tip `fb151a17`, the doc push adds only the locked build review, the kit, the 7 Phase 1c.4 docs and the 4 blobs match, all 34 Sharma pairs match, the Ally Green / Enemy Red verdict and the 3 safe swatches are as expected, the v1 `moss-crate` goldens hold, all gates and smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
