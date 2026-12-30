# Phase 1c.4 Step A4-1 r1 Branch Review: offline colourblind simulation and CIEDE2000 (slice 1)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `fb151a17`)

- **Reviewed:** 2026-12-30 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a4-1-r1-chatA`
- **Tip:** `fb151a175661d19111b23937825ac015d40ee68d` (`docs(handback): step A4-1 r1`, tree `af1edd6bf9b43742a654c5d888cb7819376b7646`)
- **Code head:** `b964a80f86e09246d7a88cc05fb9ada102726274` (`feat(art): step A4-1 colourblind simulation and CIEDE2000`, tree `745ea1f87732c22ceed5f0f9774ac52ac3ab316c`)
- **Base:** `1d9db565b084a9bbe68523795d0edca81d98d55e` (`docs(maker,qa): add step A4-1 r1 kit, kit review and Phase 1c.4 docs`), the kit docs commit on top of `70c93e2e95228e321ff222bcb9ded41c8e8eedef`, the commit the kit was cut from
- **`origin/main` at end of review:** `1d9db565b084a9bbe68523795d0edca81d98d55e`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review:** `docs/qa/step-a4-1-r1-kit-review.md`, `70` lines, sha256 `717ac5a3161cf6df24dd38cc08b21d59a27e88915590ec513bc6c64a3e5ab61a`, `OK TO SEND`; same content as the locked local copy.
- **Guide:** `docs/maker/steps/step-a4-1.md`, `505` lines, sha256 `d087702ef4d6110f4578b8fb3b742b76c346cd469684230305484f87801123d4`, matching the approved kit `a4-1`.
- **Slice:** new `src/art/cvd.ts` adds `simulateCvd`, `simulateCvdPixels`, `deltaE00`, `cvdPairVerdict`, `CVD_SAFE_SWATCHES`, `CVD_MODES`, `CVD_DEFAULTS` and `COLOUR_LINT_DELTA_E_MIN` (`20`). `src/art/index.ts` re-exports them. New `tests/art/a4-1-cvd.test.ts` (8 tests). `tests/FLOOR` goes from `1734` to `1742`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `fb151a17`, tip tree `af1edd6b`, code head (`HEAD^`) `b964a80f` and code tree (`HEAD^^{tree}`) `745ea1f8` all match the reported values. The code head's parent is `1d9db565`.
- `git log 70c93e2e..tip`: 3 commits, `1d9db565` (kit docs), `b964a80f feat(art): step A4-1 colourblind simulation and CIEDE2000` and `fb151a17 docs(handback): step A4-1 r1`. All have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `1d9db565`. `git diff --name-status 70c93e2e 1d9db565`: 9 added docs, 1464 insertions, docs-only. All 9 match the locked local copies by sha256, and the 7 phase docs also pass their own `SHA256SUMS` (7/7 OK).

| Docs-commit file | Lines | sha256 |
|---|---:|---|
| `docs/maker/accessibility-novelist-suite-ux.md` | 211 | `3df9055c5f89b3869f0988b8204504e4efdcbf4df69bee98503861320f827d43` |
| `docs/maker/bake-sketchbook-1c4-ux-v2.md` | 297 | `d8de2a044712f18712de536b93338d584e205df3aeecd4faf408ede9fcd3c9a7` |
| `docs/maker/bake-sketchbook-colour-format-rulings.md` | 121 | `2b7346806835bf8773762bc032beabf9842d4d8e4958ac7d86c412e4dafb012f` |
| `docs/maker/grok-build-sketchbook.md` | 58 | `6bd0cf5662f887175b10b143fc2f060fabd8740e2bbeca4c5cfad3500feea37f` |
| `docs/maker/offline-art-vfx-3wave-ux.md` | 43 | `7ff13c2eafd13d2a7d1224e8b53b425c793017c885460f08f06cde51434fa70b` |
| `docs/maker/phase-1c4-checklist.md` | 64 | `2e6f6179bde8b27f35d169aa603949499f3fe93b564be9638d3050c3c950649e` |
| `docs/maker/phase-1c4-slice-plan.md` | 95 | `55e642d157590d146fd702857539ff26f91aae72db291157b0593e86cfbba57d` |
| `docs/maker/steps/step-a4-1.md` | 505 | `d087702ef4d6110f4578b8fb3b742b76c346cd469684230305484f87801123d4` |
| `docs/qa/step-a4-1-r1-kit-review.md` | 70 | `717ac5a3161cf6df24dd38cc08b21d59a27e88915590ec513bc6c64a3e5ab61a` |

- **Trial tree.** Removing those nine docs-commit files from the code tree `745ea1f8` writes `9a674a81278ad4885db90b5ebd2dc22f0cafce24` exactly, the kit trial tree. No product delta, so there is no delta to report line by line.
- `git merge-tree --write-tree origin/main origin/step/a4-1-r1-chatA`: exit 0, 0 conflicts, writes `af1edd6bf9b43742a654c5d888cb7819376b7646` (the tip tree).
- `git diff --stat 1d9db565 HEAD`: 7 files, `+416 -1`. The 4 in-scope files plus the 3 hand-back files: `A src/art/cvd.ts` (`+204`), `M src/art/index.ts` (`+1`), `M tests/FLOOR` (`+1 -1`, `1734` to `1742`), `A tests/art/a4-1-cvd.test.ts` (`+124`), and `A handback/step-a4-1/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. `HEAD^..HEAD` adds only the 3 hand-back files. No change under `src/core/`, `src/sim/`, `src/runtime/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` or `src/art/ref-palette.ts`, so `deltaE76` is unchanged. No UI or runtime file changed.
- Blobs and line counts against the guide Files table: **4/4 match**.

| File | Blob | Lines |
|---|---|---:|
| `src/art/cvd.ts` | `a9735a15628dbc1af49fda2f2793e32de005179e` | 204 |
| `src/art/index.ts` | `b8adae6a96232fe3114f132962afd8eeca765462` | 25 |
| `tests/art/a4-1-cvd.test.ts` | `858c449e3e04e4d6a5b012de3e58d972b1924bb5` | 124 |
| `tests/FLOOR` | `0975ddac68d44a950e4139c83549cb1600fb5b48` | 1 (`1742`) |

- The four sha256 values in the hand-back "Shipped tests (sha256)" list match.
- `scripts/step-size.sh 1d9db565`: `step-size: 331 changed lines (+330 -1)`, `150-400: normal`, exit 0. Under the `350` target and the `400` hard cap. Against `70c93e2e` it prints `1795` (`+1794 -1`), exit 1, because the nine kit docs (211 + 297 + 121 + 58 + 43 + 64 + 95 + 505 + 70 = 1464) are counted: 331 + 1464 = 1795. The hand-back discloses this.
- **Pins 7/7 unchanged** on the tip and on `1d9db565`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/cvd.ts` imports only `src/art/` modules: `ref-palette` and `recipe-validate`.

## 2. Hand-back

- `handback/step-a4-1/r1/changed-files.txt` is byte-identical to `git diff --name-status 1d9db565 b964a80f` (4 paths).
- `stat.txt` is byte-identical to `git diff --stat 1d9db565 HEAD -- src tests`.
- `HANDBACK.md` (77 lines) names base `1d9db565`, code head `b964a80f`, tree `745ea1f8`, branch `step/a4-1-r1-chatA`, guide sha256 and 505 lines, step size `331 (+330 -1)`, green `1742/0` with `FLOOR 1742`, focused `10` pass, depcruise 224 modules / 658 dependencies / 0 violations, b2s `37 ok` `SMOKE PASS` with GL worst `1` and HUD `0 px`, the 34 Sharma pairs, the ally/enemy values `70.6`, `30.6`, `9.4`, `68.3` with a warn, and gh-pages `d1ba6d57`. All of these match this review. It explains that the code tree includes the kit docs and is not the trial tree, which the reconstruction above confirms. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path; neither was committed. It claims no product deviation, and none was found. Its depcruise note matches: one new module and three edges, 223/655 to 224/658.
- Helper citations match the source: `KL`, `KC` and `KH` are `1` at `src/art/cvd.ts:28`; `deltaE00` runs from the comment at line 97 through the closing brace at line 132; `round1` is at line 145; the level decision is at line 169.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either, and nothing in the added lines.

## 3. Gates on the Branch Tip

- `npm ci`: exit 0, 135 packages added.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0. `eslint --max-warnings 0`: exit 0.
- `npm run green`: exit 0. `tests 1742`, `suites 9`, `pass 1742`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1742, floor 1742)`. `depcruise`: `no dependency violations found (224 modules, 658 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base 1d9db565)`.
- Explicit `node scripts/check-diff.ts 1d9db565`: `check:diff findings: 0`, exit 0.
- Focused `node --test tests/art/a4-1-cvd.test.ts tests/recipe-parity.test.ts`: `10` tests, `10` pass, `0` fail.
- All `tests/art/*.test.ts` (25 files): `139` tests, `139` pass, `0` fail.
- v1 `moss-crate@1` goldens: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both unchanged. The A2-1j test that holds the base `r`/`n` look golden hashes passes, `8/8`.
- b2s smoke, 3 sequential runs on ports `9161`, `9162`, `9163` (not 6081 or 5903), with no other review work running at the same time: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with worst `1` in every run. HUD ungraded: `0` px differ outside the board at 390 and at 360 in every run. Check 11, the zoom walk, reports `2D canvas resizes 0` at both 390 and 360 in every run. All three finished, and their results were collected, before this document was written.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. Colour Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip. `38` checks passed, `0` failed. Measured values below are copied from the probe output.

- **Sharma pairs.** All `34` pairs in the shipped test match `deltaE00` to 4 decimals, including hue-wrap pair 17, measured `27.1492` against expected `27.1492`. Largest absolute difference across the 34: `0.000049498977271467126`. Swapping each pair gives the same value. `deltaE00` of a colour with itself is `0`.
- **Neutral greys.** All 256 greys `[0,0,0]` through `[255,255,255]`, in protanopia, deuteranopia and tritanopia: max channel drift `0`.
- **Pinned simulations.** `simulateCvd(#3EAA4E, deuteranopia)` is `[149,149,82]`, `simulateCvd(#CC343A, deuteranopia)` is `[124,124,48]`, `simulateCvd(#1F6FD6, protanopia)` is `[105,105,214]`, and white in tritanopia is `[255,255,255]`.
- **Ally Green vs Enemy Red.** `#3EAA4E` `[62,170,78]` vs `#CC343A` `[204,52,58]`: `normal 70.6`, `protanopia 30.6`, `deuteranopia 9.4`, `tritanopia 68.3`, `lowest { mode: "deuteranopia", value: 9.4 }`, `limit 20`, `level "warn"`, `shapeCue false`. With `shapeCue: true` the level stays `"warn"` and the four values are unchanged. This matches the kit review.
- **Safe swatches.** `CVD_SAFE_SWATCHES` has 3 entries; the array and each entry are frozen, and mutating an entry throws `TypeError`.
  - Cyan-Blue `#1f6fd6` vs Amber `#f09618`: `57.8`, `68.1`, `74.4`, `83.8`; lowest `normal 57.8`; `pass`.
  - Violet `#6a3fd1` vs Gold `#f2c230`: `76.6`, `82.7`, `81.8`, `74.5`; lowest `tritanopia 74.5`; `pass`.
  - Ink Navy `#1d2b53` vs Ivory `#f4efe2`: `74.7`, `74.7`, `76.6`, `80.9`; lowest `normal 74.7`; `pass`.
  - These match the kit review's lowest values.
- **Tie.** `[80,80,80]` vs `[120,120,120]`: all four views `14.9`, `lowest.mode "normal"`, `warn`.
- **Rounding before the decision.** `[6,6,6]` vs `[74,74,74]`: raw `19.911060459624274` in all four views, rounded `19.9`, `warn`. `[10,10,10]` vs `[76,76,76]`: raw `19.950772929105202`, rounded `20`, `pass`. Both match the kit review. A scan of every grey pair found `0` cases where `lowest` or `level` disagreed with the 1-decimal values: `29` pairs whose raw minimum is in `[19.95, 20)` pass, and `58` whose raw minimum is in `[19.85, 19.95)` warn.
- **`simulateCvdPixels`.** Returns a new buffer, copies alpha (`200`, `0`, `128` kept), leaves the input unchanged, and matches `simulateCvd` per pixel. Repeated calls match. On the `256×256` deterministic gradient, alpha stays `255` and the input is unchanged.
- **Invalid inputs.** Each throws `RangeError`: a 2-channel colour, a non-integer channel, channel `256`, channel `-1`, an unknown mode, mode `"normal"` passed to `simulateCvd`, a bad verdict colour, a non-boolean `shapeCue`, pixel width `0`, width `257`, a short `rgba`, an unknown pixel mode, and a non-integer dimension.
- **Build law.** The added source lines contain no `requestAnimationFrame`, timer, `Math.random`, clock, `fetch`, URL, WebSocket or AI call. `requestAnimationFrame` stays only in `src/runtime/host/raf-driver.ts`. No new cache. UNIT/TILE pipes are untouched. No UI or runtime change. The only references to the new exports outside `src/art/cvd.ts` are the re-export in `src/art/index.ts`. The only `turnTag` caller is `src/runtime/render/fx-look.ts:79`, `turnTag(angle, lite)`, so no live caller is opted into `c<n>`.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `1d9db565b084a9bbe68523795d0edca81d98d55e`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a4-1-r1-chatA` `fb151a175661d19111b23937825ac015d40ee68d`. `origin/main` did not move during the review.

## 6. Non-Blocking Notes

1. **Step-size base.** A step-size run against `70c93e2e` counts the nine kit docs (`1795`). The product count against `1d9db565` is `331`.
2. **Hand-back check:diff wording.** The hand-back quotes `check:diff findings: 0 (HEAD 1d9db565 is the base itself (main): only uncommitted lines are checked)`, the form printed before the code commit exists. This review's run on the committed tip prints `check:diff findings: 0 (base 1d9db565)`. The finding count is the same.
3. **Preview timing.** The kit review measured the `256×256` deuteranopia preview at `7.40 ms`, and the hand-back cites the guide's `6.58 ms`. This review's average of 20 calls is `9.39 ms` (min `6.70`, max `20.04`). No timing is a gate or a test, and the result is not a merge blocker.
4. **Trailing blank line.** `src/art/cvd.ts` ends with a blank line 204, as the kit review noted. `eslint --max-warnings 0` is clean.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `fb151a17`. No must-fix items.
