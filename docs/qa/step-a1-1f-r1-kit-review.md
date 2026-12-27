# Phase 1c.1 Wave 1 Step A1-1f r1 Kit Review: Reference Palette and Underlay

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a1-1f-r1-chatA`
- **Base:** `origin/main` `fc1504cd293e82b7e51902fb9020292e54c163f9` (`FLOOR 1651`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Slice:** offline reference palette extractor (bounded box downscale, pure SHA-256 source hash, median-cut in CIE Lab, hue families, 4-5 stop ramps, nearest project ramp) and the faint `24x28` silhouette guide, as pure `src/art/` functions over caller-decoded RGBA pixels (master plan 1c.1, EA architecture section 4.6, DSK data contract section 2.1).

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a1-1f.md: OK`.
- `step-a1-1f.md`: `452` lines, sha256 `b2078e54f8b16dec716c50feefdde3b70a177e9f15caf1e291a17008a7f5710c`. The top-level copy `step-a1-1f.md` is byte-identical (`cmp`), mode `444`.
- `paste-chatA.txt`: `10` lines, sha256 `80cbf59b916406a14acf8c7f2b343eb8b2dc2ae0bd145f80d56d2150a3033cad`. Lines 1-2 are the standing builder lines, identical to the A1-1d r1 and A1-1e r1 pastes.
- The paste names `A1-1f r1`, branch `step/a1-1f-r1-chatA`, base `fc1504cd293e82b7e51902fb9020292e54c163f9`, guide `docs/maker/steps/step-a1-1f.md` with `452` lines and sha256 `b2078e54...`, hand-back `handback/step-a1-1f/r1/HANDBACK.md`, and `FLOOR 1655`. These match the guide.
- Box paths: `node tools/checks/box-paths.ts` on the guide, the paste and the top-level copy gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Environment line, guide Done means and paste line 10), the same as in the A1-1e kit.
- CEO attributions: none. A grep for CEO or RaiKynn finds no hit. The guide cites the master plan, the EA architecture and the DSK data contract by name, and records the family-count rule, `neutralChroma`, the hue-shift amounts and the `notes` codes as design decisions, not CEO rulings.
- Done means is accurate: size `336` (`+335 -1`), both `tsc` runs exit 0, green `1655 pass / 0 fail` with `FLOOR 1655`, targeted art tests, b2s `37 ok`, goldens and pins unchanged.
- Deferral is clean: debug panels + Roll 4 (`A1-1g`), sel-out + AO (`A1-1h`) and `M1`-`M8` macros (`1c.3`) are listed out of scope in the guide and paste; the Sketchbook drop-in, ramp panel and guide drawing wait for the UX-owned Sketchbook screens. The diff adds none of them.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `fc1504cd293e82b7e51902fb9020292e54c163f9`, `tests/FLOOR` reads `1651`. `docs/maker/steps/step-a1-1f.md` is not on `main` yet, so the docs-only base lookup finds nothing and the base is `fc1504cd`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`361` lines) passes `git apply --check` and applies cleanly on `fc1504cd`.
- **Trial tree:** `ef44e336d75e22a6713854c02538fb0fa03ab94e` (exact match).
- **Step size:** `step-size: 336 changed lines (+335 -1)`, under the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 4 files in the Files table.
- **Files table, 4/4 blobs match:**

| File | Action | Trial blob | Lines |
|---|---|---| ---: |
| `src/art/ref-palette.ts` | A | `fe4b850d35a5c72cd3312513476047473ce65b29` | 237 |
| `src/art/index.ts` | M | `b54125717913aed074d0d18eb5d580d39baa4ed0` | 13 |
| `tests/FLOOR` | M | `9d354c70e3d7fd4c4c2005ecd340df8e255e3c4f` | 1 |
| `tests/art/a1-1f-ref-palette.test.ts` | A | `674fc0e99a9fa266a80a8bc3bccba360abfc0152` | 96 |

- `tests/FLOOR` reads `1655`. `src/art/index.ts` gains one export line only.
- **Permanent pins unchanged (7/7 checked):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Out-of-scope paths:** `src/art/shade-modes.ts`, `src/art/readability.ts`, `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/palette.json`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` and `data/` all `0` diff.

## 3. Code, Math and Edge-Case Audit

`src/art/ref-palette.ts` (`237` lines), `src/art/index.ts` and `tests/art/a1-1f-ref-palette.test.ts` (`96` lines, 4 tests) were read in full. Probes ran on the trial tree through the exported functions.

- **`sha256Hex`:** `324` plain cases match `node:crypto` `createHash("sha256")`: empty, `abc`, the 56-byte `abcdbcdecdef...` vector, lengths `1, 54, 55, 56, 57, 63, 64, 65, 118, 119, 120, 127, 128, 129, 1000, 4096, 65536`, `300` random buffers and RGBA buffers up to `100x37`. `84` views with non-zero `byteOffset` (offsets `1, 2, 3, 4, 5, 7, 13`, lengths `0` to `1000`) also match, so there is no subarray offset bug: the input is copied with `Uint8Array.set`, which reads elements, not raw buffer bytes. `Buffer` and `Uint8ClampedArray` inputs match. Output is `64` lowercase hex characters. The input is not mutated. The 64-bit length field is split into high and low 32-bit words.
- **`rgbToLab`, `labToRgb`, `deltaE76`:** black `[0, 0, 0]`, white `[100, 0, 0]`, red `[53.24, 80.09, 67.20]`, green `[87.73, -86.18, 83.18]`, blue `[32.30, 79.19, -107.86]`, matching the standard sRGB D65 values. Round trip `labToRgb(rgbToLab(c))` over the sRGB grid at step 3 and a dense sweep (blue step 5): max channel error `0`, all outputs integers in `[0, 255]`. Out-of-gamut Lab (`a` or `b` of `+-120` to `+-200`, `L` `-10` and `150`) clamps to integer bytes. `deltaE76` is symmetric, `0` on identical colours, black to white `100.000004`, and `20000` random triples give `0` triangle-inequality violations. Non-finite inputs give `NaN` (note 3).
- **`downscaleRef`:** `sampleStep = max(1, ceil(longSide / 128))` and output `ceil(w / step)` by `ceil(h / step)` hold for `1x1`, `3x3`, `5x7`, `129x10`, `128x128`, `127x128`, `300x200`, `1000x3`, `7x513`, `256x256`, `257x1`, `4096x4096` and `4096x1`; the long side never exceeds `128`. Images at or under `128` pass through at step `1` (no upscaling). `256x1` box averages match the rounded mean exactly. A box of opaque red plus clear white gives `[255, 0, 0, 128]`, so clear pixels do not darken the colour; red `a=255` plus blue `a=64` gives `[204, 0, 51, 160]`, the alpha-weighted mean with mean alpha; an all-clear box stays `[0, 0, 0, 0]`. `0x0`, negative, `NaN`, `Infinity`, non-integer sides, a short buffer and `4097` wide return `0x0` with step `1`. A buffer longer than `w * h * 4` is accepted and only the used part is read. Input unchanged, output is a new buffer, repeated calls identical. Sparse-coverage rounding is note 1.
- **`medianCutLab`:** deterministic on every case. Empty gives `0` boxes; one colour gives `1`; two or three colours give `2` or `3`; five identical samples give `1`; `400` random colours give `24` boxes at `k = 24`, `300` at `k = 300` and `400` at `k = Infinity` (stops when no box can split); a `64`-step gray gradient gives `24`. `k` of `0`, `-3` or `NaN` gives `1` box (the unsplit mean). Pixel weights are conserved in every case, and no output channel is `NaN` for byte inputs. The input array is not mutated. The widest-axis tie order (L, then a, then b) and the sort tie order follow the guide by inspection.
- **`guideMask`:** always `28` rows of `24` characters from `0`/`1`. Alpha `0` is background; alpha `1`, `127`, `128`, `254` and `255` are foreground, as the guide defines (alpha above 0). Full opaque images, including `1x1`, `3x2` and `1000x3`, give all `1`; a left-half opaque `48x28` gives `12` ones then `12` zeros; a top-half `24x56` gives ones in rows `0..13` only. Fractional cell coverage matches an independent re-implementation on `37x51`, `13x7`, `101x99`, `24x28`, `7x213` and `250x180` (`0` mismatches). Degenerate and oversized sources give an all-`0` mask. Deterministic; input unchanged.
- **`extractRefPalette`:** the synthetic `64x64` reference gives `6` ramps, identical on repeat, input unchanged, `kind palette-extract`, `formatVersion 1`, `method median-cut-lab`, underlay `24x28` at alpha `0.35`. `source.hash` equals the `node:crypto` SHA-256 of the `w * h * 4` decoded bytes, including when the buffer is longer (only the prefix is hashed) and when the input is a view with non-zero `byteOffset`. `1x1` gives `1` ramp with `paletteExtractFewColors`; `3` colours give `3` ramps with that note; `4`, `5` and `6` distinct colours give `4`, `5` and `6` ramps; `7` and `12` give `6`. A transparent-only image gives no ramps, an all-`0` guide and no notes. Invalid sources (`0x5`, `5x0`, short buffer, `4097` wide, negative, `NaN`, non-integer) give `source { w: 0, h: 0, hash e3b0c442...b855 }` (the empty SHA-256), no ramps, an all-`0` guide and `paletteExtractInvalidSource`. Over `40` random references and the cases above, every ramp has `4` or `5` lowercase `#rrggbb` stops sorted dark to light, finite non-negative `nearest.deltaE`, confidences in falling order summing to `1`, and at most `6` ramps. `300` nearest-ramp results match an independent computation of the guide's stop-mapping rule. In `360` random ramps no ramp repeats a stop.
- **`moss-crate`:** tile `32` golden SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` unchanged; tile `48` `6c7079ff...3bd9`; `bakeRecipeInspect` equals `bakeRecipe` at tiles `32` and `48`. Fed as a reference, the baked `moss-crate` (`19x27` at tile `32`) gives `6` valid ramps and a `source.hash` equal to the golden.
- **Build law:** `ref-palette.ts` imports only `PALETTE` and `rgb` from `./palette.ts`. No Node builtin (the SHA-256 is pure JS), no DOM or canvas, no clock, `requestAnimationFrame`, timers or `Math.random`. Named defaults `REF_PALETTE_DEFAULTS` hold every constant, including the Lab white point and curve (Law 12). Sources are capped at `4096` per side, the downscale at `128`, median-cut at `24` colours and families at `6`; degenerate sources return safe results (Law 13). No module-level mutable state or cache (the SHA-256 round constants table is never written). Nothing is wired into recipes, save, Test or export. depcruise `210` modules, no violations. No schema bump. No `UNIT`/`TILE` use and no copied chess trees.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: `1655` tests, `1655` pass, `0` fail, `0` skipped, `0` cancelled, `0` todo, `check:floor OK (pass 1655, floor 1655)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`210` modules, `595` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`. Explicit `node scripts/check-diff.ts fc1504cd293e82b7e51902fb9020292e54c163f9`: `findings: 0`, exit 0.
- `node --test tests/art/*.test.ts`: `55/55` pass. `node --test tests/art/a1-1f-ref-palette.test.ts`: `4/4` pass. The Done-means list of six art test files: `35/35` pass.
- `3x` b2s smoke, sequential, ports `8961`, `8962`, `8963`: each `37 ok`, `0` not ok, `0` FAIL, `SMOKE PASS`.

## 5. Non-Blocking Notes

1. **Sparse foreground on large references can lose its palette.** The downscaled alpha is the mean alpha of the box rounded to a byte, and sampling keeps only downscaled pixels with alpha above `0`. When foreground covers less than about `0.5/255` of a sample box, the mean rounds to `0` and the colour is dropped, although the box did hold foreground. Repro: a `4096x4096` clear image with one fully opaque pixel per `32x32` block (step `32`) gives `0` downscaled pixels with alpha above `0`, `16384` downscaled pixels that still carry colour under alpha `0`, and `extractRefPalette` returns no ramps and `notes []`, the same as a transparent image. A `1024x1024` image with one alpha-`1` pixel per `8x8` block behaves the same. The same `128x128` pattern (step `1`) gives `1` ramp. One-pixel lines, diagonals, `2`-pixel outlines, an `8x8` object in `1024x1024` and full images at alpha `1` all keep their ramps. The guide defines the alpha as the mean alpha of the box, so this follows the written rule; a later slice could keep alpha at least `1` when a box holds any foreground.
2. **Large sources are slow on this box.** `extractRefPalette` on `4096x4096` took about `2.8` to `3.4` s (downscale about `0.4` s, guide about `0.1` s, the rest mostly the pure-JS SHA-256 of `64` MB). It is bounded and runs once per reference, but a phone will be slower; the Sketchbook screen that calls it should not block a frame.
3. **Odd inputs outside the type.** `extractRefPalette(null)`, `undefined`, or an object without `rgba` throws `TypeError`; `{}` returns the invalid-source result. `labToRgb` and `rgbToLab` return `NaN` channels for `NaN` input, and `deltaE76` returns `NaN`. A `medianCutLab` sample holding `NaN` gives a `NaN` mean. Callers pass decoded byte pixels, so none of this is reachable from valid input.
4. **Single-stop project ramps can win `nearest`.** `fl_pink`, `fl_purple` and `fl_white` have one stop, so every stop of a reference ramp is compared with that one colour. Light gray families matched `fl_white` and a purple family matched `fl_purple`. This follows the stated mapping and is harmless while `nearest` is informational.
5. **Neutral families can become several ramps.** A gray gradient gives `6` neutral ramps, because all neutrals merge into one family and the result is then only split up to `rampsMin = 4` when fewer than `4` families remain; median-cut had already produced up to `6`. Within the `4`-`6` range.
6. **`REF_PALETTE_DEFAULTS` is not frozen.** It is `as const`, but `Object.isFrozen` is `false`, so a caller could mutate it at runtime. The module itself never writes it.
7. **Test gaps.** Test 4 checks that degenerate sources give no ramps and an all-`0` guide, but not the `paletteExtractInvalidSource` note or the empty-hash `source`; test 3 checks the one-colour ramp count but not its note. The probes above confirm both behaviours.
8. **Pin count wording.** The guide and paste say "6 permanent pins"; this review checked 7, adding `package-lock.json`. All are unchanged.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, 4/4 blobs, size, pins, gates, targeted tests, smokes, and the SHA-256, Lab, downscale, median-cut, guide and extraction probes pass. Eight non-blocking notes (section 5).
