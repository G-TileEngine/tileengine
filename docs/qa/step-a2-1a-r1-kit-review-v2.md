# Phase 1c.2 Wave 2 Step A2-1a r1 Kit Review v2: SDF Primitives, Shape Raster, Attribution and v2 Bake Entry (rework round)

**Verdict: `OK TO SEND`**. The reworked kit fixes the v1 must-fix (contained tapered `capsule`). Kit integrity, trial tree, blobs, size, 7/7 pins, gates, 3x b2s smokes, the contained-capsule probe and the regression probes all pass. One non-blocking doc drift remains (guide line 16 still lists `eps`), see section 6.

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Previous review:** v1 kit review, sha256 `b4ef2b0d45453a05d0ca6f2b527891115a42ee361aa4896cd5b150f8aa3db67c`, verdict `NEEDS REWORK` (contained tapered capsule with `a != b`).
- **Branch:** `step/a2-1a-r1-chatA`
- **Base:** `origin/main` `9c479870422ad223644f08c220223057872accac` (`FLOOR 1666`), confirmed live at the start and at the end. No remote `step/a2-1a*` branch. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged.

## 1. Locked v2 Kit Integrity

- Kit directory mode `755`; all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a2-1a.md: OK`. `SHA256SUMS` sha256 `8c6a1e984c760c78fda6ffbde4892b21a4605e4787fe0161c3dd6233bb4fafff`.
- `step-a2-1a.md`: `529` lines, sha256 `6679f7f4ee5bda5d678de8e84264bb7f5134dd0514aa77c996cdaf030f952d8c`. The mirror copy beside the kit folder is byte-identical.
- `paste-chatA.txt`: `10` lines, sha256 `fa4b0cd42df07e3d95f452196047b06e1c54a63b5043d851cc0b76cba6d70c29`. Line 5 quotes `529` lines and sha256 `6679f7f4...`, matching the guide. The paste differs from v1 only on line 5.
- Branch name is consistent: guide lines 4 and 89 and paste lines 6 and 7 say `step/a2-1a-r1-chatA`.
- `node tools/checks/kit-presend.ts --kit <v2 kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`, exit 0.
- `node tools/checks/box-paths.ts`: `box-paths PASS`. The raw grep finds only the standard builder temp-dir assignment (guide lines 7 and 85, paste line 10). No real box path. No CEO attributions.
- **v1 untouched:** v1 kit folder still mode `755` with files `444`; v1 `step-a2-1a.md` sha256 `c9537f95a6df3530534696260945f72f1e7130a6740e4b78b9139b66cfc54a3f` (mirror identical), v1 paste `9eb671c95926d21a01dd04b4ed72a4c2e72561282c6ca97eeeef47446c2f9c99`, v1 `SHA256SUMS` `3ce68cd8cc1144a42ed3b4515714fbdcedbc20c3a36124ce652fa2344055db48`. The v1 review doc is unchanged: sha256 `b4ef2b0d45453a05d0ca6f2b527891115a42ee361aa4896cd5b150f8aa3db67c`, `126` lines, mode `444`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`435` lines) passes `git apply --check` and applies cleanly on `9c479870`.
- **Trial tree:** `bad2dccf062572e2d19013f7189d04ebe6a062f9` (exact match).
- **Step size:** `step-size: 350 changed lines (+340 -10)`, equal to the `350` target and under the `400` hard cap.
- **Changed paths:** exactly 7, matching the Files table.

| Path | Blob | Lines |
| --- | --- | ---: |
| `src/art/sdf.ts` | `50be7ebf6c18cd1c65182a6de5410ebd24cda3e7` | 143 |
| `src/art/recipe-v2-ops.ts` | `0e000f4165979f45b85bdaf9272ccf4e552b6c70` | 117 |
| `src/art/recipe-bake.ts` | `d480f0292588d2d0b996a862459d42fe0d8ee69b` | 167 |
| `src/art/index.ts` | `4551410342b15512c3a1112754f00c1e568f8d2b` | 17 |
| `tests/art/a2-1a-sdf.test.ts` | `bce2057ef216c80e8b9ecd7287e521f0a38eb84a` | 58 |
| `tests/recipe-parity.test.ts` | `1cb9879d7aadb7dd4f3a32be6df2789f3db5f25c` | 45 |
| `tests/FLOOR` | `7fb595a3954a01dc28dfb1625809b227ddba2950` | 1 (`1669`) |

- Every blob and line count matches the Files table. Each changed file ends with a newline.
- **Diff against the v1 kit:** only `src/art/sdf.ts` and `tests/art/a2-1a-sdf.test.ts` changed. The other 5 files keep their v1 blobs.
  - `sdf.ts`: the `a = b` guard (`l2 <= eps`) is replaced by `if (l2 <= rr * rr) return ra >= rb ? hypot(p - a) - ra : hypot(p - b) - rb;`, where `rr = ra - rb`. This returns the larger end disk exactly when `|ra - rb| >= |b - a|`, which includes `a = b`. The now unused `eps` entry is removed from `SDF_LIMITS`, and the function comment is updated. The round-cone formula for all other cases is unchanged.
  - `a2-1a-sdf.test.ts`: 3 lines added inside test (2). They check `a [8, 8]`, `b [9, 8]` with `r 5, rb 1` and with `r 1, rb 5`: `-5` at the larger disk centre, `0` at its rim, and owner-grid parity with the larger disk drawn as a `circle`, plus a check that the shape paints something.
- **Pins 7/7 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- No file under `data/` and no golden changed.

## 3. Gates on the Trial Tree

- `npm ci`: ok.
- `npm run green`: exit 0. `tests 1669`, `pass 1669`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1669, floor 1669)`.
- `tsc --noEmit -p tsconfig.json` exit 0; `tsc -p tools/tsconfig.json --noEmit` exit 0; `eslint --max-warnings 0 .` exit 0.
- `depcruise`: `no dependency violations found (215 modules, 618 dependencies cruised)`.
- `check:state OK (src)`, `check:law OK (src)`.
- `check:diff`: `findings: 0` inside green, and explicitly `node scripts/check-diff.ts origin/main`: `findings: 0 (base origin/main 9c479870)`, exit 0.
- Targeted `node --test tests/art/*.test.ts tests/project/*.test.ts tests/project/load/*.test.ts tests/recipe-parity.test.ts`: `134` tests, `134` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `4304`, `4305`, `4306`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. Contained Tapered Capsule Probe

A scratch Node probe ran against the trial tree and was deleted afterwards.

- `104` capsule combinations: `13` radius pairs (`5/1`, `1/5`, `3/1.2`, `1.2/3`, `6/0.5`, `0.5/6`, `4/2`, `2/4`, `2/2.5`, `2.5/2`, `3/3`, `7/1`, `1/7`) times `8` offsets (axis-aligned, diagonal, negative, and `a = b`). Of these, `87` are contained: `13` with `a = b`, `4` on the boundary `|r - rb| = |b - a|`, and `70` strictly contained with `a != b`. Both `r > rb` and `rb > r` are covered. The other `17` are non-contained.
- **Exact distances:** for every contained case, distances were compared with the larger end disk at three sample offsets per pixel over a 32x32 area. `0` cases differ, `0` sign mismatches, `0` `NaN`.
- **Raster parity:** each contained capsule baked as a `shape` was compared with the larger disk baked as a `circle`, on 16x16 and on 32x32: owner grids and RGBA hashes. `0` mismatching cases on either size, and each result matches an independent pixel-centre circle mask.
- **Original v1 repro:** `a [8, 8]`, `b [9, 8]`, `r 5, rb 1` now gives `-5` at `(8, 8)` and `0` at `(3, 8)`; reversed radii give `-5` at `(9, 8)` and `0` at `(14, 8)`.
- **Non-contained tapered capsules** (straight, rotated, reversed taper, equal radii, thin, and just outside the containment boundary) match a densely sampled hull outline within `1e-5`, with `0` sign mismatches. The distance is continuous across the containment boundary (largest jump under `1e-3` for a `0.0002` px change in length).
- `a = b` with `rb` absent still gives the circle of radius `r`.

## 5. Regression Probe and Design Note

- **Primitives and combinators:** `circle`, `box`, `roundBox` (`r 0` and corner arc), straight and diagonal `capsule`, `poly` (square and concave), `triangle`, `arc` (including across 0 degrees), `roofGable` (default and overhang), `union`, `intersect`, `subtract`, `smin` (hard and soft), counts and bounds: all exact, as in v1. Non-finite capsule coordinates are refused with `recipeInvalid`.
- **Raster and attribution:** pixel-centre sampling, `d <= 0` boundary included, corner clipping, fully out-of-bounds empty, explicit `bounds` clip, `when` default, hidden layer, inspect equals plain, slot resolution, later op owns overlap, tree `subtract` keeps the earlier owner, contained capsule attribution count equals the larger disk: all pass.
- **Budgets:** 16 full-canvas two-leaf shapes accepted, 17 refused with `sdf evaluations exceeded 2097152`; huge radius `1e9` refused. Shared write budget: 2 rects + 2 shapes on 256x256 accepted; 3 rects + 2 shapes and 2 shapes + 3 rects refused with `pixel writes exceeded 262144`.
- **Fixtures:** `16` valid v2 fixtures all bake `ok: true`, deterministic, inspect equals plain, `shadow` is a list. `37` invalid v2 fixtures and all invalid non-v2 fixtures fail with exactly the `validateArtRecipe` code and reason. Valid v1 parity cases still bake.
- **v1 goldens:** `moss-crate@1` tile 32 RGBA SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` (shipped and template copy); tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. v2-lifted moss-crate matches at tiles 32 and 48.
- **Law 10:** deep-frozen copies of all 16 valid v2 fixtures and the v2-lifted moss-crate are unchanged after `bakeRecipe`, `createRecipeCache().getOrBake` (twice), `bakeRecipeInspect` and `rollVariants`, with no throw.
- **Design note (later-slice features):** carried forward as **accepted**. Ops with `at` are skipped, `mirrorX` paints only its own pixels, `carve` does nothing, `finish` is ignored, and `shadow: "auto"` returns an empty list, as in v1. These interim pictures must not be treated as gauntlet goldens until A2-1b to A2-1e land.
- Probe total: `208` checks, `0` failures.

## 6. Non-Blocking Notes

- **Doc drift on `eps`.** Guide line 16 still says `SDF_LIMITS` names `eps = 1e-9`, but the reworked `SDF_LIMITS` no longer has `eps` (the Decisions section, line 67, correctly says it was removed). The reference diff and Files-table blob decide the code, so this does not change the build. It can be corrected in a later docs pass.
- **Pin count wording.** The guide (lines 57 and 88) and the paste (line 8) still say "6 permanent pins" and do not list `package-lock.json`. All 7 pins were checked and are unchanged.
- The v1 notes on `arc` exact full turns and disjoint `intersect` bounds still apply and stay non-blocking.

## 7. Verdict

`OK TO SEND`. The contained tapered capsule fix is correct and tested, with no regressions found.
