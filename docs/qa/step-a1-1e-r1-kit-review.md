# Phase 1c.1 Wave 1 Step A1-1e r1 Kit Review: Bayer Dithering and Micro-Textures

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a1-1e-r1-chatA`
- **Base:** `origin/main` `b30b30906dbc11a7755017f12310b6b1e45cee15` (`FLOOR 1645`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Slice:** ordered Bayer 4x4 dithering and the four micro-texture shade modes (`shingle`, `brick`, `bark`, `leafCluster`), pure `src/art/` (master plan 1c.1, EA architecture section 4.5, DSK data contract section 1.11).

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a1-1e.md: OK`.
- `step-a1-1e.md`: `450` lines, sha256 `c86388e614912e5ea7b6397db06fcdc38adbaf6268bc1c3d83f6d3b97368b7bd`. The top-level copy `step-a1-1e.md` is byte-identical (`cmp`), mode `444`.
- `paste-chatA.txt`: `10` lines, sha256 `f63a15b463853806ad88484041ca372e4efe66434b34f01c6d3893aa85a0a4bc`. Lines 1-2 are the standing builder lines, identical to the A1-1c r1 and A1-1d r1 pastes.
- The paste names `A1-1e r1`, branch `step/a1-1e-r1-chatA`, base `b30b30906dbc11a7755017f12310b6b1e45cee15`, guide `docs/maker/steps/step-a1-1e.md` with `450` lines and sha256 `c86388e6...`, hand-back `handback/step-a1-1e/r1/HANDBACK.md`, and `FLOOR 1651`. These match the guide.
- Box paths: `node tools/checks/box-paths.ts` on the guide, the paste and the top-level copy gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Environment line, guide Done means and paste line 10), the same as in the A1-1d kit.
- CEO attributions: none. The guide cites the EA architecture and the DSK data contract by name, and records the `textureOpSalt = 101`, `shingleW = 6`, bark layout and leaf share choices as design decisions, not CEO rulings.
- Done means is accurate: size `336` (`+335 -1`), both `tsc` runs exit 0, green `1651 pass / 0 fail` with `FLOOR 1651`, targeted art tests, b2s `37 ok`, goldens and pins unchanged.
- Deferral is clean: reference palette + underlay (`A1-1f`), debug panels + Roll 4 (`A1-1g`), sel-out + AO (`A1-1h`) and `M1`-`M8` macros (`1c.3`) are listed out of scope in the guide and paste; recipe wiring waits for `A2-1c`. The diff adds none of them.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `b30b30906dbc11a7755017f12310b6b1e45cee15`, `tests/FLOOR` reads `1645`. `docs/maker/steps/step-a1-1e.md` is not on `main` yet, so the docs-only base lookup finds nothing and the base is `b30b3090`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`361` lines) passes `git apply --check` and applies cleanly on `b30b3090`.
- **Trial tree:** `418b79ad710ef8cb76a078187357ff29c5dbf58c` (exact match).
- **Step size:** `step-size: 336 changed lines (+335 -1)`, under the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 4 files in the Files table.
- **Files table, 4/4 blobs match:**

| File | Action | Trial blob | Lines |
|---|---|---| ---: |
| `src/art/shade-modes.ts` | A | `0a91fb980fd9293b5035ffd389d0e47c55436e32` | 123 |
| `src/art/index.ts` | M | `7519baf499fcac154fac121af77f8b39f7e213e0` | 12 |
| `tests/FLOOR` | M | `49e657f9703eedf4735d25ca7983a5464809fb23` | 1 |
| `tests/art/a1-1e-shade-modes.test.ts` | A | `fe10b2bd2f2b9bc811fb6f9b77113c2043964ca4` | 210 |

- `tests/FLOOR` reads `1651`. `src/art/index.ts` gains one export line only.
- **Permanent pins unchanged (7/7 checked):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Out-of-scope paths:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` and `data/` all `0` diff.

## 3. Code and Edge-Case Audit

`src/art/shade-modes.ts` (`123` lines), `src/art/index.ts` and `tests/art/a1-1e-shade-modes.test.ts` (`210` lines, 6 tests) were read in full. Probes ran on the trial tree through the exported functions.

- **`BAYER4`:** 4x4, values are a bijection of `0..15`, and it matches the recursive Bayer construction from `[[0, 2], [3, 1]]`. It equals the EA section 4.5 matrix quoted in the guide.
- **`bayer4At`:** negative coordinates wrap as a tiled pattern: `(-1, -1)` and `(-5, -5)` give `5`, `(-4, -4)` and `(-100, -100)` give `0`, `(-1, 0)` gives `10`, `(0, -1)` gives `15`. Large ints (`1e9`, `-1e9`, `2^31`, `2^53`) stay in `0..15`. Non-integer and non-finite coordinates return `0` (see note 3).
- **`bayerThreshold`:** all 16 thresholds are distinct and lie strictly inside `(0, 1)`, from `0.03125` to `0.96875`. Over one 4x4 tile at fraction `0.5`, exactly `8/16` pixels step up; at `0.25` `4/16`, at `0.75` `12/16`, at `0` none, at `0.97` all `16`.
- **`bayerStep`:** at the threshold the result stays `s`; just above it becomes `s + 1`. `t = 0` and `t = 1` return themselves for 6 steps. Negative `t` clamps to `0`; `t` at or above `steps` clamps to `steps - 1`. `NaN`, `Infinity` and `-Infinity` return `0`. `steps` `0` or negative returns `0`; `steps = 1` always returns `0`. Ramp lengths `2`, `4` and `8` behave as specified.
- **`textureOffset`:** all four kinds return only `-1`, `0` or `+1` over `x, y` in `-20..39` and 6 seeds, and repeated calls are identical. `shingle` and `brick` ignore seed and op index. `shingle` and `brick` follow the staggered lip and joint rules, including negative coordinates. `bark`: `11396` runs over 33 seeds and negative coordinates, all `2..4` px long (`2`: `3779`, `3`: `3845`, `4`: `3772`), `0` sideways touches. `leafCluster` puts `+1` on the top-left and `-1` on the bottom-right of active 2x2 cells, including negative coordinates. The op-index salt holds: `(seed 7, opIndex op)` equals `seed 7 + op * 101` for `op` in `-3..3`.
- **Wrap:** with `opts.wrap`, bark never touches sideways across the seam (last column against column 0) for widths `5, 6, 7, 8, 12, 16, 18, 24`. Bark vertical runs stay `2..4` px when `wrap.h` is a multiple of `6`; heights `8` give some runs outside `2..4` (for example `22` over 12 seeds at `8x8`), which the guide records. Leaf clump pairs stay intact for even wrap sizes and break at odd sizes (`27` at `5`, `35` at `7`), also recorded in the guide. Wrap sizes `0`, negative, `1` or non-finite do not throw.
- **`applyTexture`:** on `1x1`, `3x5`, `7x1`, `1x9` and `5x3` buffers every pixel matches `clamp(step + offset)` for all four kinds. The ramp top and bottom clamp, so no pixel leaves the ramp. Alpha is kept, including alpha `1`, `5`, `128` and `254`; alpha `0` pixels are skipped. A short mask treats missing entries as outside. Negative rect sizes, `NaN` rect, a rect outside the canvas and a rect fully left of it change nothing. `0x0`, `0x5`, `5x0`, negative or `NaN` dimensions, a short `rgba` buffer, an empty ramp and `513x512` (over `maxPixels 262144`) change nothing and return `0`; `512x512` (exactly the cap) runs. Repeated calls on fresh copies are byte-identical. Applying brick twice changes pixels again, because each pass reads the current step (note 6).
- **`applyBayerDither`:** odd sizes match `bayerStep` of the shade map per pixel. A shade map of exactly the canvas length is accepted; a shorter one changes nothing. Shade entries `NaN` or `Infinity` map to step `0`; `99` clamps to the top and `-99` to `0`. The shade map is not mutated. Rect, mask, clear and off-ramp pixels are respected. The dither sets the absolute step from the shade map: a pixel at step `4` with shade `1.5` becomes step `1` or `2`, as the section 4.5 rule describes.
- **`moss-crate`:** tile `32` golden SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` unchanged; `bakeRecipeInspect` equals `bakeRecipe` at tiles `32` and `48`. `moss-crate` has `0` opaque pixels on the `bark` ramp, so the bark-ramp passes change `0` of its pixels; palette-lock and alpha violations `0`.
- **Build law:** `shade-modes.ts` imports only `./blocks.ts` (`clamp`, `hash2`) and the `Rgb` type from `./palette.ts`. No clock, `requestAnimationFrame`, timers, `Math.random`, Node builtin or DOM. Named defaults `SHADE_MODE_DEFAULTS` (Law 12). Passes are bounded by `maxPixels` and clipped rects (Law 13). No module-level mutable state or cache. Nothing is wired into recipes, save, Test or export. depcruise `209` modules, no violations. No schema bump. No `UNIT`/`TILE` use and no copied chess trees.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: `1651` tests, `1651` pass, `0` fail, `0` skipped, `check:floor OK (pass 1651, floor 1651)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`209` modules, `593` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`. Explicit `node scripts/check-diff.ts b30b30906dbc11a7755017f12310b6b1e45cee15`: `findings: 0`, exit 0.
- `node --test tests/art/*.test.ts`: `51/51` pass. `node --test tests/art/a1-1e-shade-modes.test.ts`: `6/6` pass. The Done-means list of five art test files: `31/31` pass.
- `3x` b2s smoke, sequential, ports `8971`, `8972`, `8973`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.

## 5. Non-Blocking Notes

1. **Unknown texture kinds draw leaf clumps.** `textureOffset` and `applyTexture` send any kind other than `"shingle"`, `"brick"` or `"bark"` to the leaf pattern, so `"sparkle"`, `"Bark"`, `""`, `undefined` and `null` all equal `leafCluster`. The type rules these out at compile time, and nothing reads a stored `shade.texture` yet (recipe wiring is `A2-1c`). When v2 wiring reads stored kinds, an unknown stored value should be kept and skipped rather than drawn as leaves (Law 10).
2. **`BAYER4` and `SHADE_MODE_DEFAULTS` are not frozen.** Both are typed readonly (`as const` for the defaults), but `Object.isFrozen` is `false` for the matrix, its rows and the defaults, so a caller could mutate them at runtime. The module itself never writes them.
3. **Odd numeric inputs.** `bayer4At` returns `0` for non-integer or non-finite coordinates, because the lookup misses. `bayerStep` returns `NaN` when `steps` is `NaN`, and a fractional index when `steps` is fractional (for example `1.5` for `steps 3.5`). `applyBayerDither` throws when the shade map is `null` or `undefined`. A rect with a fractional start writes nothing. Pixel coordinates and ramp lengths are integers in normal use.
4. **Test 6 wording is loose for bark.** The guide says wrapped coordinates equal the unwrapped pattern at the wrapped position. For bark, wrap makes column 0 look at the last column as its left neighbour, so the wrapped tile can differ from the unwrapped pattern inside the tile (seed `4`, wrap `8x8`: `27` mismatches). The kit test uses seed `2`, where they happen to agree, so it passes. The difference is the intended seam rule.
5. **Duplicate ramp colours.** A pixel's step is the first ramp entry with the same colour. With a ramp that repeats a colour, a move can land on the earlier duplicate's index. Palette ramps do not repeat colours.
6. **Passes are in place and not idempotent.** `applyTexture` and `applyBayerDither` write into the supplied buffer, as direct buffer passes, and a second texture pass works from the already moved steps.
7. **Pin count wording.** The guide and paste say "6 permanent pins"; this review checked 7, adding `package-lock.json`. All are unchanged.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, 4/4 blobs, size, pins, gates, targeted tests, smokes, and the Bayer and texture probes pass. Seven non-blocking notes (section 5).
