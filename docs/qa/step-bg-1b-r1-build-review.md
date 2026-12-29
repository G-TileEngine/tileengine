# Phase 1c.3 Step BG-1b r1 Branch Review: AI Blindfold Gauntlet remaining lint checks and macros (second and last half)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `6de81dfb`)

- **Reviewed:** 2026-12-29 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/bg-1b-r1-chatA`
- **Tip:** `6de81dfbf19ddb99dfd5e1a917677862243b9d1d` (`docs(handback): step BG-1b r1`, tree `1b5dfc4421013da6c7fd66a0a679827a13e83473`)
- **Code head:** `43ff180be34cc3adf2e263724e12098d5840bb28` (`feat(art): step BG-1b remaining lint checks and macros`, tree `824e1c651f92fc14042c3f651349e765cc9d68dd`)
- **Base:** `5671cbf44b3af34445b59b2ce947709d634f446d` (`docs(maker,qa): add step BG-1b r1 kit and kit review`), the kit docs commit on top of `cf4b007b2c1fd8b03307dfa9010611592a56938b`, the commit the kit was cut from
- **`origin/main` at end of review:** `5671cbf44b3af34445b59b2ce947709d634f446d`, unchanged
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review:** `docs/qa/step-bg-1b-r1-kit-review.md`, `59` lines, sha256 `b413375062ee6beccb482522022cf1cfab249faae20f9c5463922d07b6d5081f`, `OK TO SEND`; same content as the locked local copy.
- **Guide:** `docs/maker/steps/step-bg-1b.md`, `617` lines, sha256 `812acb75047a8384d827077ea791c6b005d920b85cc14d460017ca4b2ef303cd`, matching the approved kit `bg-1b`.
- **Slice:** `src/art/recipe-lint.ts` adds `bgContrast`, `frameJitter`, `tileSeam` and `paletteLock`, so the report carries 15 checks, and adds `fixHint` on every non-pass check, including info. It exports the shared `paletteLockPixels`. A sunk `footGap` reports `limit: -1`. An unknown `kind` throws `RangeError` before the bake. New `src/art/recipe-macros.ts` holds the deep-frozen `RECIPE_MACROS` (M1–M9) and `RECIPE_MACRO_ALIASES`. `src/art/index.ts` re-exports both. New `tests/art/bg-1b-recipe-lint.test.ts` (5 tests). `tests/art/bg-1a-recipe-lint.test.ts` updates the check-id list and the `fixHint` assertion. `tests/FLOOR` goes from `1729` to `1734`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `6de81dfb`, tip tree `1b5dfc44`, code head (`HEAD^`) `43ff180b` and code tree (`HEAD^^{tree}`) `824e1c65` all match the reported values. The code head's parent is `5671cbf4`.
- `git log cf4b007b..tip`: 3 commits, `5671cbf4` (kit docs), `43ff180b feat(art): step BG-1b remaining lint checks and macros` and `6de81dfb docs(handback): step BG-1b r1`. All have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `5671cbf4`. `git diff --name-status cf4b007b 5671cbf4`: 2 added docs, 676 insertions, docs-only.
  - `docs/maker/steps/step-bg-1b.md`: 617 lines, sha256 `812acb75047a8384d827077ea791c6b005d920b85cc14d460017ca4b2ef303cd`, matches the locked kit.
  - `docs/qa/step-bg-1b-r1-kit-review.md`: 59 lines, sha256 `b413375062ee6beccb482522022cf1cfab249faae20f9c5463922d07b6d5081f`, matches the locked kit review.
- The four Gauntlet specs on the tip are unchanged from BG-1a: lint macros `0d27cce1…` (341), fix rules `6be15958…` (149), amendment v2 `e22535e4…` (198), envelope rulings `833655bd…` (37).
- **Trial tree.** Removing those two docs-commit files from the code tree `824e1c65` writes `0fa4d566145d0c4c1098dbe1aa9dab120e908b53` exactly, the kit trial tree. No product delta, so there is no delta to report line by line.
- `git merge-tree --write-tree origin/main origin/step/bg-1b-r1-chatA`: exit 0, 0 conflicts, writes `1b5dfc4421013da6c7fd66a0a679827a13e83473` (the tip tree).
- `git diff --stat 5671cbf4 HEAD`: 9 files, `+426 -14`. The 6 in-scope files plus the 3 hand-back files: `M src/art/index.ts` (`+2 -1`), `M src/art/recipe-lint.ts` (`+195 -10`), `A src/art/recipe-macros.ts` (`+37`), `M tests/FLOOR` (`+1 -1`), `M tests/art/bg-1a-recipe-lint.test.ts` (`+2 -2`), `A tests/art/bg-1b-recipe-lint.test.ts` (`+97`), and `A handback/step-bg-1b/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. `HEAD^..HEAD` adds only the 3 hand-back files. No change under `src/core/`, `src/sim/`, `src/runtime/`, `src/types/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` or `tests/fixtures/`.
- Blobs and line counts against the guide Files table: **6/6 match**.

| File | Blob | Lines |
|---|---|---:|
| `src/art/recipe-lint.ts` | `da04e3b6e482ddf23c4d49d8f6aaf2c58428f982` | 378 |
| `src/art/recipe-macros.ts` | `a1c0301f5fa37adaf8e31e22defa36b3910f526f` | 37 |
| `src/art/index.ts` | `ab42d7d7e57662beadd731b7abb0f272cbba565d` | 24 |
| `tests/art/bg-1b-recipe-lint.test.ts` | `26e216f8c7666d35c7160d9e027a4325370e78be` | 97 |
| `tests/art/bg-1a-recipe-lint.test.ts` | `f286008c415092f32026be8cad39c92cb42ead74` | 116 |
| `tests/FLOOR` | `463dcf162c7f2a5478b2eaed003ec3b00f903cff` | 1 (`1734`) |

- The six sha256 values in the hand-back "Shipped tests (sha256)" list match.
- `scripts/step-size.sh 5671cbf4`: `step-size: 348 changed lines (+334 -14)`, `150-400: normal`, exit 0. Under the `350` target and the `400` hard cap. Against `cf4b007b` it prints `1024` (`+1010 -14`), exit 1, because the two kit docs (617 + 59 = 676) are counted: 348 + 676 = 1024. The hand-back discloses this.
- **Pins 7/7 unchanged** on the tip and on `5671cbf4`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/recipe-macros.ts` has no imports. The new `recipe-lint.ts` imports stay inside `src/art/`: `palette`, `ref-palette`, `tile-seamless`, and `RECIPE_MAX_DIM` from `recipe-validate`.

## 2. Hand-back and Closeout Checklist

- `handback/step-bg-1b/r1/changed-files.txt` is byte-identical to `git diff --name-status 5671cbf4 43ff180b` (6 paths).
- `stat.txt` is byte-identical to `git diff --stat 5671cbf4 HEAD -- src tests`.
- `HANDBACK.md` (79 lines) names base `5671cbf4`, code head `43ff180b`, tree `824e1c65`, branch `step/bg-1b-r1-chatA`, guide sha256 and 617 lines, step size `348 (+334 -14)`, green `1734/0` with `FLOOR 1734`, focused `19` pass, depcruise 223 modules / 655 dependencies / 0 violations, b2s `37 ok` `SMOKE PASS` with GL worst `1` and HUD `0 px`, unchanged goldens, the four spec hashes, and gh-pages `d1ba6d57`. All of these match this review. It explains that the code tree includes the kit docs and is not the trial tree, which the reconstruction above confirms. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path; neither was committed. It claims no product deviation, and none was found. Its depcruise note matches: one new module and four new edges (three imports in `recipe-lint.ts`, one re-export in `index.ts`), 222/651 to 223/655.
- Helper citations match the source: option validation starts at `recipe-lint.ts:196`, and the `tileSeam` catch rethrows anything that is not a `RangeError` at line 332.
- **Closeout checklist** (locked local copy, 118 lines, sha256 `37276a29d14086398d80e0eaddea1b8963c2b251bb1c5d0cafaf31c056b982bb`) is not on the branch. Chief Of Staff plans to push it after the post-merge check, so its absence is not a failure. Its BG-1b rows match the code: `bgContrast` only with supplied backgrounds, `frameJitter` from caller frames with tagged motion as caller context, `tileSeam` as A2-1g-R1, `paletteLock` via the shared helper with no format change, sunk `footGap` `limit: -1`, M1–M6 spec blocks, M7 and M8 minimal, M9 alias only, the eight §6.2 aliases only in the alias map, `fixHint` optional and only on non-pass, and the 24-run result kept. It says no runtime or editor caller uses `lintRecipe` or the macro catalog yet, which matches the source. Parked items (v2.1 addendum and the advisory notes) are not implemented.
- `node tools/checks/box-paths.ts` on the three hand-back files, the full branch diff and the closeout checklist: `box-paths PASS`. A raw grep for the box prefixes finds nothing in them, and nothing in the added lines.

## 3. Gates on the Branch Tip

- `npm ci`: completed, 135 packages added.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0. `eslint --max-warnings 0`: exit 0.
- `npm run green`: `tests 1734`, `suites 9`, `pass 1734`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1734, floor 1734)`. `depcruise`: `no dependency violations found (223 modules, 655 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base 5671cbf4)`. The log ends on that check:diff line.
- Explicit `node scripts/check-diff.ts 5671cbf4`: `check:diff findings: 0`, exit 0.
- Focused, the guide's four-file command `node --test tests/art/bg-1a-recipe-lint.test.ts tests/art/bg-1b-recipe-lint.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/recipe-parity.test.ts`: `19` tests, `19` pass, `0` fail. The new file alone: `5/5`.
- All `tests/art/*.test.ts` (24 files): `131` tests, `131` pass, `0` fail.
- v1 `moss-crate@1` goldens: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both unchanged. The A2-1j test that holds the base `r`/`n` look golden hashes passes, `8/8`.
- b2s smoke, 3 sequential runs on ports `8961`, `8962`, `8963` (not 6081 or 5903), with no other review work running at the same time: each `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with worst `1` in every run. HUD ungraded: `0` px differ outside the board at 390 and at 360 in every run. Check 11, the zoom walk, reports `2D canvas resizes 0` at both 390 and 360 in every run. All three finished before this document was written.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. Lint Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip and against the base sources extracted from `5671cbf4`. `188` checks passed, `0` failed.

- **24 BG-1a fixtures.** **12/12 hardened** return `ok: true`, score `100`. **12/12 naive** return `ok: false`. For all 24, `ok`, score and the set of non-pass checks with their levels equal the BG-1a base lint. `bgContrast`, `frameJitter`, `tileSeam` and `paletteLock` pass on all 24 when no backgrounds or frames are supplied. Every report has the 15 ids in order: `edgeClip`, `floatIslands`, `fillRatio`, `footGap`, `vfxGroundShadow`, `occludedOps`, `mirrorWeaponTrap`, `contrastSpan`, `readability1x`, `outlineDoubles`, `bgContrast`, `frameJitter`, `tileSeam`, `paletteLock`, `sdfBoundsHint`.
- **`fixHint`.** On all 24, a check carries `fixHint` exactly when its level is not `pass`. Hardened boss-monster's info `sdfBoundsHint` carries `{ action: "addTightBounds" }`.
- **Sunk `footGap`.** Hardened hit-spark linted as `prop` warns with value `-7` and `limit: -1`. The eight floating `footGap` trips on the naive fixtures (knight 3, hooded-mage 1, slime 5, skeleton 1, boss-monster 5, tavern 3, pine-tree 4, treasure-chest 4) all report `limit: 0`.
- **Unknown kind.** `kind: "boss"` throws `RangeError`, including when the document is `null`, so the check runs before the bake. A numeric kind also throws `RangeError`.
- **`bgContrast`.** With no backgrounds the check passes. Naive hit-spark against `#ffffff` passes with `limit: 18`. Against `#5e7a26`, `#906338`, `#14405c` it warns with `limit: 18`, value below 18, and `fixHint` `enableTintedOutlineOrShiftRim`. Hardened knight against `#000000` warns with the ratio pair: value `1.235`, `limit: 1.4`. Eight backgrounds are accepted; nine throw `RangeError`. `"blue"`, `"#fff"` and a non-string throw `RangeError`. `#FFFFFF` is accepted.
- **`frameJitter` and `taggedMotion`.** No frames, or one frame: both jitter metrics are `null` and the check passes. Two identical frames: pass, foot jitter `0`. A foot moved by 2 px: warn, value `2`, `limit: 0`, `interFrameFootJitterPx` `2`. The same pair with `taggedMotion: true`: pass, and the metrics still report foot jitter `2`. A 2 px horizontal pixel shift with the same foot: warn, centroid-only, value `2`, `limit: 1.5`, foot jitter `0`. Eight frames are accepted; nine throw `RangeError`. A wrong `rgba` length, width 257, width 0, a non-integer width, a `NaN` foot and a one-element foot each throw `RangeError`.
- **`tileSeam`.** A tile without `seamless` passes, and `tile.seamless: true` passes. `seed: 1.5` on the seamless tile fails with `fixHint` `{ action: "enableSeamlessWrap", field: "tile.seamless" }`. The same bad seed without `seamless` leaves the check at pass. The catch at line 332 rethrows any error that is not a `RangeError`. The seamless bake and `tileSeam` themselves throw only `RangeError`.
- **`paletteLockPixels`.** Hardened knight and `moss-crate@1` pass. One authored pixel repainted `1,2,3` on a copied buffer is reported at that index. A generated outline pixel repainted `1,2,3` is reported. A derived `outlineRgb` colour and the palette outline colour, painted onto an authored pixel, are both reported. The same two colours on a generated pixel are allowed, matching amendment A6.2. The helper does not write its input.
- **M1–M9.** Ids are M1 through M9. `RECIPE_MACROS` and `RECIPE_MACRO_ALIASES` are frozen, including nested blocks, and a mutation throws `TypeError`. The seven JSON blocks of M1–M6 (M2 has two) are deep-equal to the `json` blocks in `docs/maker/ai-blindfold-gauntlet-lint-macros.md` §3. M7 and M8 are `minimal: true` with one block each. M9 is `aliasOnly: true` with no blocks. The alias map is exactly `eyes_v2b` M2, `held_item` M3 and M4, `tint_outline` M3, `contact_shadow` M1, `cluster_tiers` M7, `roof_34` M6, `vfx_three_band` M8, `bust32_face` M9. Each macro block validates and bakes inside its host recipe.
- **Determinism, inputs, invalid inputs.** Two lints of the naive knight are identical. The input recipe and a caller frame buffer are unchanged. `null`, `undefined`, a number, a string, an array, an empty object and a partial recipe each return `ok: false` without a `checks` array, and none throws.
- **Build law.** The added source lines contain no `requestAnimationFrame`, timer, `Math.random`, clock, `fetch`, URL, WebSocket or AI call. `requestAnimationFrame` stays only in `src/runtime/host/raf-driver.ts`. No new cache. UNIT/TILE pipes are untouched. No live caller of `lintRecipe`, `paletteLockPixels` or the macro catalog exists outside `src/art/index.ts`. The only `turnTag` caller is `src/runtime/render/fx-look.ts:79`, `turnTag(angle, lite)`, so no live caller is opted into `c<n>`.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `5671cbf44b3af34445b59b2ce947709d634f446d`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/bg-1b-r1-chatA` `6de81dfbf19ddb99dfd5e1a917677862243b9d1d`. `origin/main` did not move during the review.

## 6. Non-Blocking Notes

1. **Step-size base.** A step-size run against `cf4b007b` counts the two kit docs (`1024`). The product count against `5671cbf4` is `348`.
2. **Hand-back check:diff wording.** The hand-back quotes `check:diff findings: 0 (HEAD 5671cbf4 is the base itself (main): only uncommitted lines are checked)`, the form printed before the code commit exists. This review's run on the committed tip prints `check:diff findings: 0 (base 5671cbf4)`. The finding count is the same.
3. **Ratio-only value.** The kit review recorded the ratio-only `bgContrast` case at `1.252 / 1.4`. On hardened knight against `#000000` this review measures `1.235 / 1.4`, still a warn below `1.4`. The shipped test asserts only that the value is below `1.4`. Not a merge blocker.
4. **Closeout checklist.** Not on the branch, by plan. Compare it again in the post-merge check after it is pushed.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `6de81dfb`. No must-fix items.
