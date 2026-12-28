# Step A2-1f r1 — QA Kit Review

- **Step:** Phase 1c.2 Wave 2 Step `A2-1f r1` (Normal map export, 6th of 10 Wave 2 slices)
- **Date:** 2026-12-28 (UTC)
- **Reviewer:** QA & Build Guard (independent review; no EA verify scripts run)
- **Verdict:** **OK TO SEND**

## 1. Kit Integrity

| Artifact | Mode | Lines | SHA-256 | Result |
| --- | --- | ---: | --- | --- |
| `a2-1f/` | `755` | — | — | OK |
| `a2-1f/step-a2-1f.md` | `444` | 376 | `183f3c74336661d4bd9f5ddb87da4d0016b44157f35ac876b21b6b6ce24a9716` | OK |
| `step-a2-1f.md` (mirror) | `444` | 376 | `183f3c74336661d4bd9f5ddb87da4d0016b44157f35ac876b21b6b6ce24a9716` | byte-identical |
| `a2-1f/paste-chatA.txt` | `444` | 10 | `d7109a62856437c0d735fb4e603979af1b5a677276d9260df081a9d508959957` | OK |
| `a2-1f/SHA256SUMS` | `444` | 2 | `fd6ce4788ac0a574a715df7af8434a2acfeaa9b04f9d4d9b14411c11b9c1c191` | `sha256sum -c` 2/2 OK |

- `kit-presend PASS`. `box-paths PASS`. Raw path grep hits only the standard temp-dir environment lines.
- `paste-chatA.txt` names branch `step/a2-1f-r1-chatA`, base `a832211bfe6b1d151be15ff0dff1ae81007cc165`, guide 376 lines and the matching sha256, `FLOOR 1698`.
- `origin/main` `a832211bfe6b1d151be15ff0dff1ae81007cc165` (tree `de132ae77af6683ba788a2ec0bd455bbf4adcdf8`, `FLOOR 1692`), the A2-1e post-merge QA doc on top of `1cf2ecdf`. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.

## 2. Spec Check

- Architecture section 5.3 (lines 274-280): height is a per-op-region normalised Chamfer 3-4 distance on the alpha mask, mixed with pre-outline luminance (`NORMAL_LUMA_WEIGHT`, named, no value given); taken before sel-out and before the outer outline; 3x3 Sobel; pack `n * 0.5 + 0.5`; flat `(128, 128, 255)`; transparent `(0, 0, 0, 0)`; returned to the caller, not stored.
- Architecture acceptance line 394: flat region `(128,128,255)`; a dome's normals point outward; transparent alpha 0; computed before outline.
- CN-038 section 4 (lines 51-53): `encoding: "tangent-rgb8"`, `yAxis: "down"`, `preOutline: true`, `preSelout: true`, same pack and flat/transparent values.
- The guide matches these. No Sketchbook view, PNG export or lighting is in the diff. Scope is `src/art/normal-map.ts`, `src/art/index.ts`, the new test and `tests/FLOOR`.
- Build law: no animation-frame loop, timer, `Math.random` or clock in the added lines. Constants are named (Law 12). Dimensions are bounded by `RECIPE_MAX_DIM` 256 (Law 13). Derived map is not stored (Law 10). `Done means` lines are testable commands and counts.

## 3. Applied Trial Tree and Gates

- Applied tree: `6e0c1ed7fbe0eecba3a978c186d4fe66f0059096`
- `step-size`: `276` (`+275 -1`)
- Root and tools `tsc`: exit 0
- `npm run green`: `1698 pass / 0 fail`, `FLOOR 1698`, `eslint 0`, `depcruise` 218 modules / 631 deps / 0 violations, `check:state OK`, `check:law OK`, `check:diff findings: 0`
- Targeted `a2-1f-normal-map.test.ts` + `a2-1e-mirror-shadow.test.ts` + `recipe-parity.test.ts`: `15/15`
- Full `tests/art/*.test.ts`: `96/96`
- `3x` sequential b2s smokes, ports `8981`, `8982`, `8983`: each `37 ok / 0 fail`, `SMOKE PASS`
- 7/7 permanent pins unchanged. b2s `SHA256SUMS` 4/4 OK.
- v1 `moss-crate@1`: tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.

| File | Action | Lines | Trailing NL | Blob SHA |
| --- | --- | ---: | --- | --- |
| `src/art/index.ts` | M | 19 | YES | `3f4df3318b93dafcffc479d3ab52d88e0c68d8b9` |
| `src/art/normal-map.ts` | A | 130 | YES | `7290bfd8bc8bc5ffd061ebde08fa1f9b300e5fae` |
| `tests/art/a2-1f-normal-map.test.ts` | A | 143 | YES | `ce540d603c7a62ecb2b1c16e9703567fb497454a` |
| `tests/FLOOR` | M | 1 | YES | `4e43fed58372fd7e9db11476f0c56bf30f751c06` |

## 4. Live Probes

- Flat rect interior is `(128, 128, 255, 255)`. Left edge `R 70`, right edge `R 185`, top edge `G 70`, bottom edge `G 185`. Outward, y down, matching CN-038 `yAxis: "down"`. Outside pixels are `(0, 0, 0, 0)`. No NaN, no partial alpha, blue never below 128 on opaque pixels. Output is `Uint8ClampedArray`.
- 1-px dot is flat. Horizontal line ends tilt outward (`R 70` left end, `R 185` right end); vertical line ends tilt outward (`G 70` top, interior flat).
- Shape filling the canvas: canvas border counts as outside. Corner `97, 97, 248`, edges tilt outward, centre flat.
- Wide rect: edge `R 70`, then `97`, then flat from about 4 px inward. The bevel cap is doing what the guide says.
- Carve hole is transparent in the map, and the pixels around the hole tilt toward the hole.
- Two touching ops keep a seam (`158` and `97` on the shared edge).
- v1 moss-crate: 84 outline pixels, 0 kept in the normal map, 0 body pixels missing. v2 ink outline: 36 outline pixels, 0 kept.
- v2 finish sel-out + AO + dither + ink, and tinted outline, produce the same normal map as no finish. Per-op dither did not change the painted colour in the probe, so it did not change the map.
- `mirrorX` with `lumaWeight: 0`: mirrored-side `R` equals `255 - R` of the source side (within 1) and `G` matches, for flat and sphere. With the default luminance mix, a sphere's mirrored side does not exactly flip `R`, because A2-1e re-lights the copy so the light stays top-left. That is consistent with screen-space lighting, not a mirror bug.
- `$armor` slot matches ramp `bark`. Tile 32 and tile 48 give the same `24x28` map for a v2 recipe.
- Repeated bakes match. Input document, input rgba and owner buffer are unchanged. Regular `bakeRecipe` rgba is unchanged after a normal-map call, and `finish` stays on the input.
- Invalid sizes (0, 257, non-integer, negative) and length mismatches throw `RangeError`. A 256x256 map takes about `45 ms`.

## 5. Design-Note Rulings

- **(a) `NORMAL_BEVEL_PX = 4`.** Acceptable, non-blocking. It is a named constant, so Law 12 holds. The locked spec (architecture 5.3) says the distance is normalised per op region and does not name a bevel width. The cap changes that normalisation: distances past `4` px become height 1, so a wide interior is flat instead of a roof that keeps rising to the region's own maximum. The guide states this choice openly. It does not break the acceptance checks (flat region, outward dome, before outline). Record it as a documented EA choice, not a must-fix. A later spec note could name the bevel width.
- **(b) Copy without v2 `finish`, outline pixels dropped.** Acceptable. Deleting `finish` on a shallow copy removes sel-out, AO, finish dither and outline style. Outer-outline pixels are opaque with attribution `-1`, and `owner < 0` is treated as outside, so they are dropped for v1 and v2. Probes show finish toggles do not change the map, and outline pixels are transparent in it. The input document keeps its `finish`.

## 6. Non-Blocking Notes

- `lumaWeight` is not validated. `NaN` or `Infinity` packs opaque pixels to `(0, 0, 0, 255)` rather than throwing. No NaN bytes escape, because the output is clamped. Callers pass a finite weight.
- depcruise counts rose from 217/627 to 218/631 because of the new module, with 0 violations.

## 7. Done Means

Size `276`, both `tsc` exit 0, `npm run green` `1698/1698` with `FLOOR 1698`, targeted tests pass, b2s `37 ok` `SMOKE PASS` three times, v1 goldens unchanged, 7/7 pins unchanged, protected paths untouched.
