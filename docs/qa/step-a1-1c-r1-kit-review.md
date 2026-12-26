# Phase 1c.1 Wave 1 Step A1-1c r1 Kit Review: Art Health Lint II

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a1-1c-r1-chatA`
- **Base:** `origin/main` `5955478f54ba1668cee043d7e34f7076a17360ef` (`FLOOR 1632`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Slice:** Art Health lint II plus unified `lintArtHealth` (master plan 1c.1, DSK §6 reconciliation), pure `src/art/`.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a1-1c.md: OK`.
- `step-a1-1c.md`: `452` lines, sha256 `1efeb2ccfe891b06c8f2a9f36c0950744f66e9f87f2e00bc1ed6f1e6ecdf75ff`. The top-level copy `step-a1-1c.md` is byte-identical (`cmp`), mode `444`.
- `paste-chatA.txt`: `10` lines, sha256 `5cf9b928b8587dca1cd3c8ba6f9a32d765fbd68bd893905a146d1f9b17517ee7`. Lines 1-2 are the standing builder lines, identical to the A1-1b r1 paste.
- The paste names `A1-1c r1`, branch `step/a1-1c-r1-chatA`, base `5955478f54ba1668cee043d7e34f7076a17360ef`, guide `docs/maker/steps/step-a1-1c.md` with `452` lines and sha256 `1efeb2cc...`, hand-back `handback/step-a1-1c/r1/HANDBACK.md`, and `FLOOR 1639`. These match the guide.
- Box paths: `node tools/checks/box-paths.ts` on the guide and paste gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10), the same as in the A1-1b kit.
- CEO attributions: none. DSK §6 is cited as DSK, and the coverage and eye-bar opt-in choices are stated as design decisions, not CEO rulings.
- Done means is accurate: size `348` (`+347 -1`), both `tsc` runs exit 0, green `1639 pass / 0 fail` with `FLOOR 1639`, targeted art tests, b2s `37 ok`, goldens and pins unchanged.
- Deferral is clean: `1x` readability gate (`A1-1d`), Bayer/textures (`A1-1e`), reference palette + underlay (`A1-1f`), debug panels + Roll 4 (`A1-1g`), sel-out + AO (`A1-1h`) and `M1`-`M8` macros (`1c.3`) are listed out of scope in the guide and paste, and the diff adds none of them. The guide records that the older architecture row (`bgContrast`, `frameJitter`, `tileSeam`, score) is not part of this locked Part II list.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `5955478f54ba1668cee043d7e34f7076a17360ef`, `tests/FLOOR` reads `1632`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`373` lines) passes `git apply --check` and applies cleanly on `5955478f`.
- **Trial tree:** `397a6ec3dd3411e345d194e7136d2679cfba4945` (exact match).
- **Step size:** `step-size: 348 changed lines (+347 -1)`, under the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 4 files in the Files table.
- **Files table, 4/4 blobs match:**

| File | Action | Trial blob | Lines |
|---|---|---| ---: |
| `src/art/art-health-2.ts` | A | `8c5257da174483cb1551f14b29acbecd1e4f6986` | 176 |
| `src/art/index.ts` | M | `970a77105c6ec68ce3c9fd26e12c7774072ec04b` | 10 |
| `tests/FLOOR` | M | `9c545476ff82f621d306b49d47ab03d8c52c806b` | 1 |
| `tests/art/a1-1c-art-health-2.test.ts` | A | `10129f10ba9c8cb1119d8ad006286e043aedf081` | 169 |

- `tests/FLOOR` reads `1639`. `src/art/index.ts` gains one export line only.
- **Permanent pins unchanged (7/7 checked):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Out-of-scope paths:** `src/art/art-health.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` and `.dependency-cruiser.cjs` all `0` diff.

## 3. Code and Edge-Case Audit

`src/art/art-health-2.ts` (`176` lines), `src/art/art-health.ts`, `src/art/index.ts` and `tests/art/a1-1c-art-health-2.test.ts` (`169` lines, 7 tests) were read in full. Probes ran on the trial tree through `lintArtHealthII`, `lintArtHealth`, `lintArtHealthI` and `bakeRecipeInspect`.

- **`paletteCount`:** distinct opaque RGB (`alpha > 0`). `16` colours pass, `17` flag with `value 17` and `opIndex` of the first spilling colour (`16` in the generated probe, `3` in the kit test). `20` colours list `4` spill pixels, one per spilling colour. A spill pixel that is outline (`NO_OP`) is attributed to its authored 4-neighbour (`opIndex 5`). Same RGB with different alpha counts once. `opts.maxPaletteColors` works (`4` flags 5 colours, `5` passes). `1600` colours list exactly `256` pixels.
- **`lumaContrast`:** spread `maxL - minL` over opaque pixels, `L = 0.2126 R + 0.7152 G + 0.0722 B`. Spread `44` flags, `45` and `46` pass (strictly below `45`). A single opaque pixel has spread `0` and flags. Black-to-white spread is `255`. `minLumaSpread: 0` disables it. An empty canvas never flags.
- **`hotCore`:** largest 4-connected cluster of opaque pixels with `L >= 220`, iterative stack over one visited map. Grey `220` counts as bright, grey `219` does not. Share exactly `16/64 = 0.25` passes, `17/64` flags (strictly above `0.25`). A diagonal chain of `8` bright pixels gives `hotCorePixels 1`, so connectivity is 4-way. A bright run along the canvas edge stays one cluster with no wrap. Dominant op: a `18`/`18` tie picks the lower index `1`; a majority picks `3`. Transparent bright pixels are ignored. A fully white `40x40` canvas lists `256` of `1600` cluster pixels. `maxHotCoreShare: 1` disables it.
- **`eyeBar`:** off by default (`eyeBarRuns` stays `0` and no finding). Head band on `20x20` is rows `[3, 9)`: a bar on row `2` or row `9` is ignored, bars on rows `3` and `8` flag. With the check on, one interior dark run of `4` flags, one of `3` passes; two separated `4`-runs pass (`runs 2`); two adjacent `4`-runs merge into one `8`-run and flag. Grey `75` counts as dark, grey `76` does not. A dark outline ring around a lighter body gives no run, because outline pixels are not interior. `eyeBarMinRuns: 3` flags two runs. `opIndex 4` is reported for the attributed bar. Six full-width bars on a `300`-wide canvas list exactly `256` pixels.
- **`coverageBounds`:** off by default. Opted in, canvas coverage `399/10000 = 0.0399` flags with `limit 0.04`; `0.04` and `0.0401` pass; `0.85` passes; `0.8501` and `1` flag with `limit 0.85`. Exact bounds are inclusive. An empty canvas opted in does not flag `coverageBounds`. A `1x1` opaque pixel flags as overfilled (`value 1`).
- **Degenerate inputs:** `0x0`, `0x5`, `5x0` and blank `1x1` give lint II `ok true` with zero metrics and no `NaN`; unified gives `emptySprite` with `ok false`. Transparent pixels with RGB set count as empty. `alpha 1` counts as opaque. An attribution smaller than the canvas and an `rgba` buffer shorter than `w * h` do not throw. Inputs are not mutated.
- **Unified `lintArtHealth`:** findings are Part I then Part II (`orphanNoise`, `outlineTint`, then `lumaContrast`). The same `opts` object reaches both parts: Part I `checkEdgeClip`, `checkFootRow` with `footRow` override, and `textureOps` take effect; Part II `checkEyeBar`, `checkCoverage`, `maxPaletteColors` and `minLumaSpread` take effect. Metrics merge both sets (`11` keys) and `opaquePixels` agrees between parts. `ok` is false only on an `error`: a warn-only sprite gives lint I `ok false`, lint II `ok false`, unified `ok true`, as the guide states and test 7 asserts. An empty sprite gives `emptySprite` and `ok false`. Two runs are identical.
- **`moss-crate`:** the only recipe under `data/recipes/`. At tile `32` (`19x27`, `509` opaque, `14` colours, spread `135.0`, coverage `0.9922`) default lint II and unified lint give no findings and `ok true`; golden SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` unchanged and inspect pixels equal `bakeRecipe` pixels. At tile `48` (`27x40`, `16` colours) default lint II and unified lint are also clean, and inspect pixels equal bake pixels. With `checkCoverage: true` both sizes report `coverageBounds`, as the guide explains.
- **Build law:** `art-health-2.ts` imports only `./art-health.ts` and `./recipe-inspect.ts`. No clock, `requestAnimationFrame`, timers, `Math.random`, Node builtin or DOM. Named defaults (Law 12). Every finding pixel list is capped at `256` (Law 13). No module-level mutable state or cache. Findings are advisory (Law 10). depcruise `207` modules, no violations. No schema bump.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: `1639` tests, `1639` pass, `0` fail, `0` skipped, `check:floor OK (pass 1639, floor 1639)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`207` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `node --test tests/art/*.test.ts`: `39/39` pass. `node --test tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: `19/19` pass, including `A1-1c` `7/7`.
- `3x` b2s smoke, sequential, ports `8944`, `8945`, `8946`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.

## 5. Non-Blocking Notes

1. **`eyeBar` counts any separated dark run.** A single `8`-px interior dark bar plus one `1`-px dark interior speck on the same row counts `2` runs and passes. The guide says "separated dark runs" without a minimum length for the second run, so the code matches the guide text. A later tightening could require each counted run to reach a minimum length.
2. **`eyeBar` `value` is the maximum run count over all head-band rows.** A bar on row `6` with three short runs on row `4` reports `value 3` against `limit 2`. The finding is still correct; only the reported number can look inconsistent.
3. **Opt-in `eyeBar` on a prop.** `moss-crate` at tile `32` with `checkEyeBar: true` reports `eyeBar` for the dark band on row `12`. The check is off by default and meant for faces, so default reports are unaffected.
4. **Kit `eyeBar` pass case uses `2`-px eyes.** Each test eye is `2` px wide, below `eyeBarMinRun 4`, so a single `2`-px run would also pass. The probe above confirms two separated `4`-px eyes pass and one `4`-px run flags, so behaviour is correct; the test itself is weak.
5. **Unified `ok` differs from Part I and Part II `ok`.** Unified `ok` ignores warnings. This is stated in the guide and asserted by test 7; callers that want warn-level failure should read `findings` or the Part reports.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, 4/4 blobs, size, pins, gates, targeted tests, smokes, all five Part II diagnostics and the unified `lintArtHealth` probes pass. Five non-blocking notes (section 5).
