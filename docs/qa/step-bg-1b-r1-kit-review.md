# Step BG-1b r1 Kit Review

**Verdict: OK TO SEND** (0 must-fix items)

Independent QA review of the `bg-1b` kit for Phase 1c.3 Step `BG-1b r1` (AI Blindfold Gauntlet lint, second and final half).

## 1. Kit Integrity & Gate Verification

| Artifact / Gate | Claimed | Verified | Status |
|---|---|---|---|
| `step-bg-1b.md` | 617 lines, sha256 `812acb75…03cd` | 617 lines, mode 444, sha256 `812acb75047a8384d827077ea791c6b005d920b85cc14d460017ca4b2ef303cd` | PASS |
| Mirror `step-bg-1b.md` | — | 617 lines, mode 444, byte-identical | PASS |
| `paste-chatA.txt` | 10 lines, sha256 `0a5784d2…1602` | 10 lines, mode 444, sha256 `0a5784d28282660811e36d69134e779cd1ea9f3fc77b3fcc24c960690bcb1602` | PASS |
| `SHA256SUMS` | — | 2 lines, mode 444, sha256 `f765889a77e87b64238c74ef5552b8c9ec01fb048c57f8adf1d5ad95a8419c9b`, `sha256sum -c` 2/2 OK | PASS |
| Base `origin/main` | `cf4b007b2c1fd8b03307dfa9010611592a56938b` | `cf4b007b2c1fd8b03307dfa9010611592a56938b` = `43ddba28` + `docs/qa/step-bg-1a-r1-post-merge.md` (sha256 `b46f28e5b90bfcd45cbe7c41713364965e3ad210dabed24d2c2a6c4a6feb5b1a`) | PASS |
| Applied trial tree | `0fa4d566145d0c4c1098dbe1aa9dab120e908b53` | `0fa4d566145d0c4c1098dbe1aa9dab120e908b53` (6 changed files) | PASS |
| `step-size.sh` | 348 (+334 -14) | `348 changed lines (+334 -14)` against `cf4b007b` (within 350 target, 400 cap) | PASS |
| `npm ci` + both `tsc` | exit 0 | `npm ci`, `tsconfig.json`, `tools/tsconfig.json` all exit 0 | PASS |
| `npm run green` | 1734/1734, FLOOR 1734 | `1734 pass / 0 fail`, `check:floor OK (1734)`, `eslint 0`, `depcruise` 223 modules / 655 deps / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0` | PASS |
| Focused + `tests/art` | pass | 4 focused files `19/19`; full `tests/art/*.test.ts` `131/131` | PASS |
| 3 sequential b2s smokes | 3 × 37 ok | Ports `9061`, `9062`, `9063` (solo on box): each `37 ok / 0 fail`, `SMOKE PASS` | PASS |
| 7 permanent pins | unchanged | 0 diff on all 7 pins; b2s `SHA256SUMS` 4/4 OK | PASS |
| v1 `moss-crate@1` goldens | unchanged | tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9` | PASS |
| Closeout checklist | sha256 `37276a29…982bb` | 118 lines, mode 444, sha256 `37276a29d14086398d80e0eaddea1b8963c2b251bb1c5d0cafaf31c056b982bb`, `box-paths PASS` | PASS |

## 2. Rulings on the Five Points

### Point 1 — EA ruling BG-1b-R1 (`paletteLock` via shared `paletteLockPixels`, no format change) — **Accept**
- **Premise verified:** Inspecting `src/art/` confirms every authored pixel (`opIndex >= 0`) is indexed strictly from `PALETTE.ramps` stops (validated by `validateArtRecipe`), every generated outline pixel (`opIndex = -1`) is either `outlineRgb(name)` or `PALETTE.outline.colour` (`#2a1630`), and `shadow` is metadata not rasterised into `baked.rgba`. No valid recipe can produce an off-palette pixel.
- **Implementation:** `paletteLockPixels(px, attr)` is shared between `lintRecipe` and the tests. Adversarial probes confirmed it catches off-palette authored pixels, derived `outlineRgb` painted onto authored pixels, and off-palette generated pixels, while passing all 24 BG-1a fixtures, `data/recipes/moss-crate@1.json`, and `data/templates/demo.tileproj/recipes/`.

### Point 2 — `bgContrast` and `frameJitter` semantics and 8-item caps — **Accept**
- `bgContrast` runs only when `backgrounds` is supplied, validates up to `maxBackgrounds = 8` `#rrggbb` strings (`RangeError` otherwise), computes nearest supplied background per outer-edge pixel for CIE76 ΔE and WCAG luminance ratio separately, takes the median of each, and switches `value`/`limit` to the ratio pair (`1.4`) when only ratio fails (verified at `1.252 / 1.4`).
- `frameJitter` validates up to `maxFrames = 8` caller frames (integer dims in `1..RECIPE_MAX_DIM`, exact `rgba` byte length, finite 2-element `foot`; `RangeError` otherwise), computes adjacent-frame max Euclidean foot shift and opaque centroid jump, populates `interFrameFootJitterPx` and `interFrameCentroidJitterPx` whenever `frames.length > 1` (including when `taggedMotion: true` suppresses the warning), and reports `limit: 0` for foot shift or `limit: 1.5` for centroid-only jump.

### Point 3 — `tileSeam` failure handling and error propagation — **Accept**
- Runs only when `tile.seamless === true`. Uses A2-1g-R1 `tileSeam` on `bakeRecipeSeamlessTile`. Fails (`level: "fail"`, `fixHint: { action: "enableSeamlessWrap", field: "tile.seamless" }`) when the seamless bake returns not ok, returns `tile: null`, or throws `RangeError` (verified with `seed: 1.5`).
- Confirmed in `src/art/recipe-lint.ts:323`: `if (!(err instanceof RangeError)) { throw err; }`, so non-`RangeError` exceptions are never swallowed.

### Point 4 — M7 & M8 minimal blocks and M9 alias-only — **Accept**
- M1–M6 blocks match `docs/maker/ai-blindfold-gauntlet-lint-macros.md` §3 JSON blocks.
- M7 and M8 have no JSON in the spec; both provide minimal rule-compliant blocks marked `minimal: true`, and all macro blocks validate and bake inside host recipes.
- M9 (`bust32_face`) is `aliasOnly: true` with `blocks: []`. All 8 §6.2 UX aliases live only in `RECIPE_MACRO_ALIASES`. Both `RECIPE_MACROS` and `RECIPE_MACRO_ALIASES` are deep-frozen (verified mutation throws `TypeError`).

### Point 5 — Two BG-1a QA notes fixed — **Accept**
- Sunk `footGap` (`< -1`) now reports `limit: -1`; floating `footGap` (`> 0`) reports `limit: 0`.
- Unknown `kind` throws `RangeError` before baking.
- Existing callers are unaffected: no runtime or editor caller invokes `lintRecipe` yet, and all existing tests pass.

## 3. Additional Checks

- **24 BG-1a fixtures:** 12/12 hardened remain `ok: true, score: 100` (with `boss-monster` carrying `info:sdfBoundsHint` + `fixHint: { action: "addTightBounds" }`); 12/12 naive remain `ok: false`; `checks.length === 15`; `fixHint` is present on every non-`"pass"` check (including `"info"`) and absent on every `"pass"` check.
- **`c<n>` live caller check:** Only `turnTag` caller in `src/` is `src/runtime/render/fx-look.ts:79` (`turnTag(angle, lite)`). No live caller is opted into `c<n>`, so S21 Ultra Chrome and Red Magic 9 Pro Game Space WebView phone rows are not required.
- **Phase 1c.3 closeout checklist:** Every item marked `BG-1a` or `BG-1b` matches real landed/kit code, and all parked items (v2.1 addendum, §6 info advisories, deferred visual-style checks, §6.3 tweaks, fix-rules author advice) are accurately marked `Parked`. No drift between `phase-1c3-closeout-checklist.md` and the compact table in `step-bg-1b.md`.
- **Offline, build law & paste:** 0 network/AI calls, 0 rAF/timers/`Math.random`/wall-clock, 0 new caches, named defaults in `RECIPE_LINT_DEFAULTS`, Law 10 preserved (no hard save errors), Laws 12 & 13 satisfied, UNIT/TILE pipes untouched, determinism and input immutability verified, `paste-chatA.txt` matches `step-bg-1b.md`.

## 4. Non-Blocking Notes

- None. Both BG-1a notes were resolved cleanly in BG-1b.
