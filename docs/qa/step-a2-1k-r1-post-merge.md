# Phase 1c.4 Step A2-1k r1 Post-Merge Check (PR #242): Roll 4 vary + stone-lantern@1 starter

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `7c6f7d99a7f3011d49194ea5a3603dc3cc21d7e3` (`docs(qa): add step A2-1k r1 build review`, tree `7522fc64e3d35452dd43ebfd3bd0d82d39f06e2d`)
- **Merge commit on `origin/main` (`HEAD^`):** `e0a15bae6416908b6cc2e6dda239c30377783aca` (`Merge PR #242: Step A2-1k r1: Roll 4 vary.params and vary.shift`)
- **Parents:** `39274c1a8eeaee2f4963d8fe2e2b785829c264c1` (`origin/main` before the merge, `FLOOR 1758`) + `96b9406c58acde4194dbd6f5b3e5edbd93dd27b1` (reviewed branch tip)
- **Tree:** `a880fb946c7f3abc12371735a2978c99a26a4516`

## 1. Git State and PR

- GitHub PR #242, "Step A2-1k r1: Roll 4 vary.params and vary.shift", is closed and merged into `main` as `e0a15bae6416908b6cc2e6dda239c30377783aca` at 18:49:29 GMT on 30 Dec 2026. Its head is `step/a2-1k-r1-chatA` at `96b9406c58acde4194dbd6f5b3e5edbd93dd27b1`; its base was `39274c1a`. It has 2 commits and 16 changed files (`+415 -35`).
- **CEO's typed OK:** the CEO typed `OK to merge 96b9406c` in QA's chat (t1446u, 30 Dec 2026). This approves the reviewed tip, which is the merge's second parent.
- `origin/main` is `7c6f7d99a7f3011d49194ea5a3603dc3cc21d7e3`, with the single parent `e0a15bae6416908b6cc2e6dda239c30377783aca`. `git diff --name-status e0a15bae 7c6f7d99` adds only `docs/qa/step-a2-1k-r1-build-review.md` (blob `be8a14cae317fb211a93012965fa5a0a9b75af05`, `115` lines), sha256 `6797663cb9770c1ceae61b5723c47316ca41e624b4c337a49ac8a7ca12f0313a`, byte-identical to the locked build review. Nothing else is on `origin/main` after the merge.
- The merge `e0a15bae6416908b6cc2e6dda239c30377783aca` has parents `39274c1a8eeaee2f4963d8fe2e2b785829c264c1` and `96b9406c58acde4194dbd6f5b3e5edbd93dd27b1`, and tree `a880fb946c7f3abc12371735a2978c99a26a4516`. `git merge-tree --write-tree 39274c1a 96b9406c` writes the same tree (exit 0, 0 conflicts). `git diff --stat 96b9406c e0a15bae` is empty, so the merge tree is the reviewed tip tree.
- The reviewed tip `96b9406c` has parent (code head) `4ed219e4a9d21933cb7042cfa6c4e88b56253312` (tree `04b0f6aaf4c31699e17d2b9f9b97d9d04f4d0d0c`), whose parent is `39274c1a8eeaee2f4963d8fe2e2b785829c264c1`, the merge-base.
- `origin/step/a2-1k-r1-chatA` and `refs/pull/242/head` are still `96b9406c58acde4194dbd6f5b3e5edbd93dd27b1`. The kit docs commit, the branch commits, the merge commit and the build-review commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `39274c1a`, the merge changes the 13 product/test files plus the 3 hand-back files (`16 files changed, 415 insertions(+), 35 deletions(-)`). `origin/main` adds only the build review (`17 files changed, 530 insertions(+), 35 deletions(-)`). The hand-back commit adds only `handback/step-a2-1k/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge e0a15bae` with `pass 1765 fail 0 (floor 1765)`; the saved verify-push log records `RESULT PASS push 7c6f7d99` with the same test counts. The gates below were run again independently.

### Docs commit `39274c1a`

Against its parent `d0985ba18bb8650222df93c5afe87471f20341aa`, `39274c1a` changes 4 files, docs only (`903 insertions(+), 6 deletions(-)`). All four are unchanged on the branch tip, the merge and current main.

| File | Change | Lines | sha256 at `39274c1a` | Locked local copy |
|---|---|---:|---|---|
| `docs/maker/features.md` | M | 143 | `038f069f2102c558f7e763f3aa44ee71795da6da717b2f75e1e487ed44bb41d0` | `a2-1k-docs/features.md`, identical |
| `docs/maker/phase-1c4-slice-plan.md` | M | 61 | `df7f39f29dc7501a29e9d95a4a1da58b8ed0c7000dbd0f7cf98c175d0a1449ca` | `a2-1k-docs/phase-1c4-slice-plan.md`, identical |
| `docs/maker/steps/step-a2-1k.md` | A | 753 | `bbce5dff1d5b2991558de46e5fd06e12790f4f531b8ce7adb73430f12ce87a13` | `a2-1k-v2/step-a2-1k.md`, identical |
| `docs/qa/step-a2-1k-r1-kit-review.md` | A | 124 | `5f5c3222fe15c98e7a673e55f0dcb77a8b9407ec4a86c6b6edd1d1d17ff38c0a` | `step-a2-1k-r1-kit-review.md` (OK TO SEND), identical |

- The kit review was already on main at `39274c1a`, and remains byte-identical on `7c6f7d99`.

### Product, pins and hand-back

- **Product/test blobs (same at `4ed219e4`, `96b9406c`, `e0a15bae`, `7c6f7d99` and in the working tree): 13/13 match** the blob hashes in guide lines 135–147 and the branch review.

| File | Action | Blob | Lines |
|---|---|---|---|
| `data/recipes/stone-lantern@1.json` | A | `5a53685e86d9f90544096d83faac2f718d1420b1` | 28 |
| `data/templates/demo.tileproj/recipes/stone-lantern@1.json` | A | `5a53685e86d9f90544096d83faac2f718d1420b1` | 28 |
| `src/art/debug-panels.ts` | M | `26e3c61dcdbf7e76ef8f7f0a150458223ea695ba` | 178 |
| `src/art/index.ts` | M | `0dc3b8806929283f49393bf05d8da2d8ae4a76e2` | 26 |
| `src/art/recipe-bake.ts` | M | `bd89e80893ef3853ee6596ab7f5158b435a98454` | 230 |
| `src/art/recipe-finish.ts` | M | `7a7ea4d339b02f131ef24d981255c6b4bf1d7306` | 96 |
| `src/art/recipe-vary.ts` | A | `efd7d90a1973a8870af7a7b99e4626fc099af0f4` | 61 |
| `src/art/tile-seamless.ts` | M | `dfa904be26b925fb3bd3c4dbba40565593ba8bd4` | 168 |
| `tests/FLOOR` | M | `fdd3a56258401def803da0365a19e61b17f1704a` | 1 (`1765`) |
| `tests/art/a2-1k-roll4-vary.test.ts` | A | `dbbc7e11c725c062448ce4d09b333e3f01697043` | 151 |
| `tests/tools/f3b-pack.test.ts` | M | `443e4077da22de16a913b266f53e96931e29a633` | 98 |
| `tests/tools/m1-1e-starter.test.ts` | M | `9fb3be57df62cae4f9969d0db5f3658c016cabc6` | 79 |
| `tools/project/pack-template.ts` | M | `fa26419b51792e53194854359a936d492697973a` | 108 |

- Reverting the four kit docs from the code tree `04b0f6aa` to their `d0985ba1` state in a separate index (removing the two added docs and restoring the two modified docs) writes `ddf55fc18b77fd8ac14bb8a21a4f250687ba3916`, the approved kit v2 trial tree.
- `tests/FLOOR` reads `1765` (base `1758`).
- **Step size:** the product step is `346` changed lines (`+311 -35`) against `39274c1a`, under the `350` target and the `400` cap. On `origin/main`, `bash scripts/step-size.sh 39274c1a8eeaee2f4963d8fe2e2b785829c264c1` prints `461 changed lines (+426 -35)`, exit 0 (400–500: needs a written reason in Decisions), because it also counts the `115`-line QA build review (`346 + 115 = 461`).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main and the base have the same blob.
- **Build law:** the `311` added code-commit lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, network calls, local/session storage or new `Map`/`WeakMap`. `requestAnimationFrame` in `src` appears only in `src/runtime/host/raf-driver.ts`. `src/art/recipe-vary.ts` has no imports. The only imports from `src/art` to outside it are the two existing imports of `../types/art-recipe-v2-grammar.ts`. Unchanged since base: `src/types/`, `src/art/recipe-validate.ts`, `src/art/recipe-cache.ts`, `tools/maker/`, `scripts/`, `package.json`, `package-lock.json`, `tools/play-stage/`, `tools/play-game/`. `src/runtime/` and `tests/tools/golden/` are also unchanged. `bash scripts/check-law.sh`: `check:law OK (src)`. No phone rows are needed for this recipe-bake slice.
- **Hand-back:** `handback/step-a2-1k/r1/changed-files.txt` is byte-identical to `git diff --name-status 39274c1a 4ed219e4`, and `stat.txt` is byte-identical to `git diff --stat 39274c1a 4ed219e4`. `git diff --check 39274c1a 7c6f7d99` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the build review, the four kit docs, the full diff `d0985ba1..7c6f7d99` and this post-merge document: `box-paths PASS`. Raw grep for box paths on this post-merge document: `0` hits. Across the other files, the only raw-grep hits are the approved kit guide's generic temp-directory setting at `docs/maker/steps/step-a2-1k.md:7` and `:162`, repeated in the full diff. Both lines are builder instructions naming the standard temporary directory, not a path on this machine.

## 2. Automated Gates (freshly run on `origin/main` `7c6f7d99`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1765` tests, `1765` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1765, floor 1765)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 663 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 7c6f7d99` is main. Run separately against `39274c1a`: `check:diff findings: 0 (base 39274c1a)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (427 modules, 1432 dependencies cruised)`.
- `npx depcruise --config .dependency-cruiser.cjs src`: exit 0, `no dependency violations found (225 modules, 663 dependencies cruised)`.
- Focused, `node --test tests/art/a2-1k-roll4-vary.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a2-1c-finish.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/tools/f3b-pack.test.ts tests/tools/m1-1e-starter.test.ts`: `34` tests, `34` pass, `0` fail. `tests/art/a2-1k-roll4-vary.test.ts` alone: `7` tests, `7` pass, `0` fail.
- **v1 goldens:** re-baked `data/recipes/moss-crate@1.json` with default params and the default seed: tile 32, 19x27, RGBA sha256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48, 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match.
- Smokes ran once each, one after another, after all other gates finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9462`: exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`. HUD ungraded: `0 of 631800 px` differ outside the board at `390` and `0 of 583200 px` at `360`.
  - f4b1, port `9463`: exit 0, `14 ok`, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 3.30 ms | 3.80 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 2.80 ms | 3.10 ms |

- Engine Architect's earlier single check 11 failure at 390 (2D canvas resizes 4) did not reproduce.
- The working tree stayed clean after the gates, and `HEAD` stayed `7c6f7d99`. No verify script was run.

## 3. Recipe Recheck on `origin/main` `7c6f7d99`

Base comparisons used a separate extraction of `39274c1a`.

- **v1 `moss-crate@1`:** both `moss-crate@1.json` files (`data/recipes/` and the demo template) are byte-identical to base. The only data changes are the two new `stone-lantern@1.json` files. `tests/tools/golden/demo-parity.json` sha256 `90dde42a3f1aeec4845ea3d5997e1f6bf06b9ec039bc070309d4eb4a49a86839`. The two golden bakes above are identical to base. `moss-crate@1` bakes with default params, seeds 0..63, tile 32: `64/64` identical to base. `rollVariants` on `moss-crate@1` with default params, base seeds `0, 1, 7, 12345, 4294967295` × tiles 32 and 48: `10/10` identical to base (seeds, params, RGBA, keeper).
- **`stone-lantern@1` bakes:** `validateArtRecipe` ok. The two copies in `data/recipes/` and the demo template are byte-identical and bake to identical pixels. With default params and default seed 0, at both tile 32 and tile 48: ok, 20x28, foot `[10, 26]`, RGBA sha256 `9ae5fe89179fd0992c65cf14e0e2356620cb2b35f187bff6a7b43ecef88f8bf1`. The recipe declares a fixed 20×28 size.
- **Shift 0:** `src/art/recipe-bake.ts:89` keeps `shadeCell` itself when (dx, dy) is (0, 0); the finishing pass in `src/art/recipe-finish.ts` uses the original coordinates when there is no shift. All 24 v2 fixture recipes on base (`tests/fixtures/bg-1a`), each as stored, with `vary.shift` removed, and with `vary.shift` set to 0, baked with default params at seeds `0, 1, 5, 7, 42, 999` × tiles 32 and 48: `864/864` RGBA and foot identical to base.
- **New starter, shift 0:** `stone-lantern@1` with default params, seeds 0..19 × tiles 32 and 48: `40/40` default bakes succeeded. With `vary.shift` set to 0, `deriveVaryShift` returned `NO_SHIFT` in `40/40`, and the result equals the same recipe with `vary.shift` removed (RGBA, foot and shadow) in `40/40`. With the stored shift 2, the derived shift was nonzero in `40/40` and the pixels differed from shift 0 in `40/40`. `bakeRecipeInspect` equals `bakeRecipe` in `40/40`.
- **Roll 4:** `rollVariants` on `stone-lantern@1` with default params, base seeds 0..19 × tiles 32 and 48 (stored shift 2, each param drawn from 0..2): `40/40` rolls gave 4 variants with distinct RGBA. Re-baking each saved pick from `pickVariant` equals the preview RGBA in `160/160` slots.

Base seed 0, tile 32. Tile 48 gave the same values for these four slots.

| Slot | Seed | height | moss | tint | Shift (dx, dy) | Keeper | RGBA sha256 |
|---|---:|---:|---:|---:|---|---|---|
| 0 | 1754645187 | 1 | 0 | 1 | (-2, -2) | yes | `cb34f07ea6c9df41a81675f734d03c66129527b9fee9a165129be4fd213fb61c` |
| 1 | 3609970365 | 2 | 2 | 0 | (1, 2) | yes | `7803b9cb2fe87b8ff00b3f6d705908a3d26a76c86cfe834a02f8a01fab1a5eb9` |
| 2 | 956428117 | 1 | 2 | 2 | (-1, 2) | yes | `461edc20b8268e2a9ad0f010fdc08a6967c4f28c6d16f49825f307d63ba88316` |
| 3 | 3855597146 | 0 | 2 | 1 | (2, -1) | yes | `64f3a1105e9bf0a3f35af470d18afbbd5b98419720fc58c7d7d356997a4f266a` |

- **Pack and maps:** `packTemplate` output is 20 files vs 19 on base. The only added file is `recipes/stone-lantern@1.json`; none were removed or changed. The demo map still places only `moss-crate@1` (`tools/project/pack-template.ts:87`), while `stone-lantern@1` is only copied into the pack (`:91-93`). No map references `stone-lantern`, and `rollVariants` has no caller outside `src/art`. This slice has no UI, so no visual recheck was needed.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/main` `7c6f7d99a7f3011d49194ea5a3603dc3cc21d7e3`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1k-r1-chatA` `96b9406c58acde4194dbd6f5b3e5edbd93dd27b1`, `refs/pull/242/head` `96b9406c58acde4194dbd6f5b3e5edbd93dd27b1`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge build review (`461`, exit 0). Against the earlier base `d0985ba1` it prints `1370 changed lines (+1329 -41)`, exit 1, because it also counts the kit docs. The product step remains `346`.
2. The branch review's other notes still stand: the hand-back's pre-commit `check:diff` wording, the different Node and npm versions, the builder skipping `npm ci`, sphere lighting staying in place while only the noise or dither origin moves, and the kit test name at `tests/art/a2-1k-roll4-vary.test.ts:79`.
3. `npm ci` printed that it found 10 dependency vulnerabilities (9 moderate, 1 critical), the same count as in the previous post-merge check. `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #242 merged the reviewed tip approved by the CEO, the merge tree equals the reviewed tip `96b9406c`, the doc push adds only the locked build review, the kit docs, the kit review and the 13 product/test blobs match, `stone-lantern@1` bakes and rolls 4 distinct variants, shift 0 equals the unshifted path, the v1 `moss-crate` goldens hold, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
