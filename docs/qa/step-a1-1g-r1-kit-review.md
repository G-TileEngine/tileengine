# Phase 1c.1 Wave 1 Step A1-1g r1 Kit Review: Debug Panels and Roll 4

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a1-1g-r1-chatA`
- **Base:** `origin/main` `38de10351db04af2ce43f38dafd11241196ebe5b` (`FLOOR 1655`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Slice:** the 4 creator-facing debug panels (pure black silhouette, 3-value greyscale value check, 1x sprite on the stage beside a 4x nearest-neighbour zoom, onion skin with the foot-anchor crosshair), the 2 Wave 1 diagnostic views (op-ID colours, lint overlay), and deterministic Roll 4 variants (RFC 8785 canonical JSON, SHA-256 slot seeds, Mulberry32), as pure `src/art/` functions that return raw RGBA buffers (master plan 1c.1, EA architecture section 4.7, DSK data contract section 3.3).

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a1-1g.md: OK`. `SHA256SUMS` sha256 `1d3c154cfd5faab5fbad5e20ae86fb3dc5783458ca4ebfc458632bc525fc450a`.
- `step-a1-1g.md`: `425` lines, sha256 `cbf03b5044f012b26e2208f360459a1b44bcb3d1cdfc5f6f923be15430f1bd46`. The top-level copy `step-a1-1g.md` is byte-identical (`cmp`), mode `444`.
- `paste-chatA.txt`: `10` lines, sha256 `0f64f95092dfeadbc41a322491625f2d6b5615db8005b29a0a9b39122a034af7`. Lines 1-2 are the standing builder lines, identical to the A1-1f r1 paste.
- The paste names `A1-1g r1`, branch `step/a1-1g-r1-chatA`, base `38de10351db04af2ce43f38dafd11241196ebe5b`, guide `docs/maker/steps/step-a1-1g.md` with `425` lines and sha256 `cbf03b50...`, hand-back `handback/step-a1-1g/r1/HANDBACK.md`, and `FLOOR 1659`. These match the guide.
- Box paths: `node tools/checks/box-paths.ts` on the guide and the paste gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Environment line, guide Done means and paste line 10), the same as in the A1-1f kit.
- CEO attributions: none. A grep for CEO or RaiKynn finds no hit. The guide cites the master plan, the EA architecture, the locked UX plan and the DSK data contract by name, and records the panel colours, the 3-value luma cuts, the side-by-side layout, the ghost rule and the keeper rule as design decisions, not CEO rulings.
- Done means is accurate: size `312` (`+311 -1`), both `tsc` runs exit 0, green `1659 pass / 0 fail` with `FLOOR 1659`, targeted art tests, b2s `37 ok`, goldens and pins unchanged.
- Deferral is clean: sel-out + AO (`A1-1h`) and `M1`-`M8` macros (`1c.3`) are listed out of scope in the guide and paste; the Sketchbook panel toggle, diagnostic tabs and Roll 4 strip wait for the UX-owned Sketchbook screens (`1c.4`); the v2 `vary` nudges and the normal/height view wait for Wave 2. The diff adds none of them.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`, and it reprints both kit hashes. The positional form with only the guide path is not supported by this checker (usage, exit 2).
- Fresh anonymous clone: `origin/main` is `38de10351db04af2ce43f38dafd11241196ebe5b`, `tests/FLOOR` reads `1655`. `docs/maker/steps/step-a1-1g.md` is not on `main` yet, so the docs-only base lookup finds nothing and the base is `38de1035`. No remote `step/a1-1g-r1-chatA` branch, and no pull request for A1-1g (latest is PR #222, A1-1f r1).

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`337` lines) passes `git apply --check` and applies cleanly on `38de1035`.
- **Trial tree:** `b39defd6170d7cdaaf39cd6ec666788a4a8d683a` (exact match).
- **Step size:** `step-size: 312 changed lines (+311 -1)`, under the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 4 files in the Files table.
- **Files table, 4/4 blobs match:**

| File | Action | Trial blob | Lines |
|---|---|---| ---: |
| `src/art/debug-panels.ts` | A | `63c0b9066fdefad59622b32044d516cd76e0b822` | 185 |
| `src/art/index.ts` | M | `ae305e611034d30fed87e52853b5e31ac969dd76` | 14 |
| `tests/FLOOR` | M | `df05bdc04b0e017b717e28adf589a1b233fa559c` | 1 |
| `tests/art/a1-1g-panels-variants.test.ts` | A | `d1bbe8cf7c64aaf95e1fd24bb4573178a84287da` | 124 |

- `tests/FLOOR` reads `1659`. `src/art/index.ts` gains one export line only.
- **Permanent pins, 7/7 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c` `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Out-of-scope paths:** `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/shade-modes.ts`, `src/art/ref-palette.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/palette.json`, `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs` and `data/` all `0` diff.

## 3. Code, Math and Edge-Case Audit

`src/art/debug-panels.ts` (`185` lines), `src/art/index.ts` and `tests/art/a1-1g-panels-variants.test.ts` (`124` lines, 4 tests) were read in full. Probes ran on the trial tree through the exported functions.

- **`mulberry32`:** `13824` draws over `216` seeds match an independent Mulberry32 reference, and every output is an integer in `[0, 4294967295]`. The 4 contract slot seeds reproduce the contract's first three outputs. Seed `-1` and seed `0xffffffff` give the same stream (`>>> 0`). `NaN`, `Infinity` and `2^32` behave as seed `0`; `1.5` behaves as seed `1`. Two generators from the same seed are independent and agree.
- **`canonicalJson` and `recipeCanonicalHash`:** top-level and nested keys sort by UTF-16 code unit, including the RFC 8785 sample order (`\r`, `1`, U+0080, euro, emoji, U+FB33). Arrays keep order, including nested arrays. An `undefined` object key is dropped; an `undefined` array element becomes `null`. `-0` writes `0`. Number text matches `JSON.stringify` on the sampled values, including `1e21` and `1e-7`. Empty objects, arrays and strings are kept. An own `__proto__` key from `JSON.parse` is written and does not pollute `Object.prototype`; `constructor` is an ordinary key. `moss-crate@1` hashes to `48148adc285cee0a9b20347f9a6a3949f52088f88ac79d672ad30b6d4913ab0b`, equal to `node:crypto` over the canonical text, and the hash is unchanged when the top-level keys or the keys inside each op are reversed. Sparse arrays and non-finite numbers are notes 1 and 2.
- **`variantSeed`:** `moss-crate@1`, base seed `0`, slots `0..3` give `579304887, 2103023141, 4000331814, 154446453`, matching the contract and the first 4 bytes, big-endian, of `node:crypto` SHA-256 of `hash + ":0:0"`. `50` base seeds by `8` slots give `400` distinct uint32 values, and `100` distinct recipe hashes by `4` slots give `400` distinct values. Repeated calls agree. Direct calls stringify the base seed as given (note 3); `rollVariants` coerces the seed to uint32 first.
- **`rollVariants`:** always `4` candidates, slots `0..3`; there is no count argument, so there is no custom count to clamp. Repeated calls are identical. The input document is not mutated, and the params on each candidate are separate copies (mutating the caller's params afterwards does not change them). An absent seed equals seed `0`; absent params give `{}`. Seed `-1` and seed `0xffffffff` give the same slot seeds; `NaN` equals `0`; `1.9` equals `1`. Invalid documents (`null`, `undefined`, `{}`, wrong kind, number, string, array) return `recipeInvalid`. Tiles `0`, `-1`, `NaN` and `1.5` fail with `invalidValue`; tile `48` gives `27x40`; tile `1000` is accepted by the existing bake and gives `19x27`. Each candidate's `rgba` equals `bakeRecipe` with that slot seed, and the 4 buffers are independent. `moss-crate` (no noise) gives 4 pixel-identical variants, all equal to the tile-32 golden `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, as the guide records. The RE1b noise recipe (vnoise and fbm) gives `4` distinct pixel hashes, `4` distinct hashes again at base seed `5`, and repeats exactly. All 4 moss candidates and all 4 noise candidates are keepers; the noise candidates list the warnings `orphanNoise` and `outlineTint`, which matches the rule that warnings do not block a keeper but are listed.
- **`pickVariant`:** slots `0..3` return `{ seed, params }` with a copy of the params. `-1`, `4`, `NaN`, `1.5`, `Infinity`, `null`, `undefined`, an empty variants list and a failed roll return `null`. The recipe is not mutated. The pick is the seed and params, not a re-baked recipe, as the guide defines it. A string slot is note 6.
- **`panelSilhouette`:** output is the sprite size and fully opaque. Alpha `0` becomes the light field `[242, 238, 240, 255]`; alpha `1`, `128`, `254` and `255` become black.
- **`panelValueCheck`:** on grey inputs the bands change exactly at `85` (`48` to `128`) and `170` (`128` to `220`). A grid of `165464` colours matches the Rec. 709 rule with the Art Health weights, `0` mismatches. Alpha `1` white is highlight `220`; clear pixels are the light field.
- **`panelStageZoom`:** size is `5w + 1` by `4h` (`3x2` gives `16x8`, `1x1` gives `6x4`, `7x3` gives `36x12`, `2x5` gives `11x20`, `256x256` gives `1281x1024`). The 1x copy is top-left, the gap column is the stage colour `[94, 122, 38, 255]`, and the 4x copy is nearest-neighbour: `96` zoomed pixels plus the 1x pixels, `0` mismatches. Clear sprite pixels and the area below the 1x sprite show the stage colour. Semi-transparent pixels are written opaque (note 4).
- **`panelOnionFoot`:** a previous-frame ghost alone is the half mix toward `#d03a2e`: `[10, 10, 10]` gives `[109, 34, 28, 255]`. A next-frame ghost is the half mix toward `#3a66c8`: `[250, 250, 250]` gives `[154, 176, 225, 255]`. The current frame wins where it is opaque, and a semi-transparent current pixel keeps its colour and alpha. Clear pixels with no ghost stay clear. The crosshair covers the full column and row in `[208, 58, 46, 255]`, including over the sprite. A foot outside the canvas, including negative, draws no line on that axis. `NaN` draws nothing. A frame of a different size, or a short frame buffer, is ignored. A `1x1` panel is the crosshair colour. Overlap and fractional feet are notes 5.
- **`opColour` and `panelOpId`:** every channel of `opColour` for indices `-5..299` is in `48..239`, with `0` duplicate colours, and repeats are identical. `NO_OP` (`-1`) stays clear; indices `0`, `2` and `-2` are opaque colours. Degenerate maps (`0` wide, `257` wide, non-integer side, short `opIndex`) give an empty panel. `opColour(-1)` is `[48, 48, 48]` but is never drawn for `NO_OP`. `NaN` colours as index `-1`; `1.5` colours as index `1`.
- **`panelLintOverlay`:** no marks returns an identical copy in a new buffer. In-bounds marks, including a mark on a clear pixel, become `[232, 106, 154, 255]`. Outside, negative, non-integer and `NaN` marks are skipped. A buffer longer than the canvas is trimmed to the canvas. The input is not mutated. `null` marks throw (note 6).
- **`debugPanels`:** returns `silhouette`, `valueCheck`, `stageZoom`, `onionFoot` in that order, sizes `[19, 27]`, `[19, 27]`, `[96, 108]`, `[19, 27]` on moss-crate. Repeated calls are identical, and the input buffer is unchanged. Outputs are new buffers.
- **Degenerate inputs:** `0x0`, negative, non-integer, `NaN`, `257` wide, `257` tall and a short buffer give empty panels (`w 0`, `h 0`) from all 4 panels and the lint overlay. `256x256` is accepted.
- **`moss-crate` goldens:** tile `32`, seed `11`: `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`. Tile `48`, seed `11`: `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both unchanged.
- **Build law:** `debug-panels.ts` imports only other `src/art/` modules. No `Math.random`, `Date`, `performance`, `requestAnimationFrame`, timers, DOM or canvas. Named defaults `DEBUG_PANEL_DEFAULTS` hold the counts, zoom, gap, side cap, luma cuts, greys, onion mix, op salt and hash width (Law 12). The input recipe is never rewritten (Law 10). Sides are capped at `256`, and degenerate, short or oversized inputs return empty panels (Law 13). No module-level mutable cache. Nothing is wired into recipes, save, Test or export. depcruise `211` modules, no violations. No schema bump. No `UNIT`/`TILE` use and no copied chess trees.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: `1659` tests, `1659` pass, `0` fail, `0` skipped, `0` cancelled, `0` todo, `check:floor OK (pass 1659, floor 1659)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`211` modules, `604` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`. Explicit `node scripts/check-diff.ts 38de10351db04af2ce43f38dafd11241196ebe5b`: `findings: 0`, exit 0.
- `node --test tests/art/*.test.ts`: `59/59` pass. `node --test tests/art/a1-1g-panels-variants.test.ts`: `4/4` pass. The Done-means list of seven art test files: `39/39` pass.
- `3x` b2s smoke, sequential, ports `4191`, `4192`, `4193`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 5. Non-Blocking Notes

1. **Sparse arrays are not valid JSON.** `canonicalJson([1, , 2])` returns `[1,,2]`, because `map` skips holes. `JSON.parse` never creates holes, so a stored recipe cannot reach this.
2. **Non-finite numbers and a missing value become `null`.** `NaN`, `Infinity` and `-Infinity` write `null`, and `canonicalJson(undefined)` is `null`, so `recipeCanonicalHash(undefined)` equals `recipeCanonicalHash(null)`. RFC 8785 rejects non-finite numbers. Recipe documents are JSON, which cannot hold them, and an invalid document is rejected by `rollVariants` before any candidate is returned.
3. **`variantSeed` does not coerce its base seed.** It hashes `String(baseSeed)`, so a direct call with `-1` differs from `0xffffffff`, and `undefined` hashes the text `undefined`. `rollVariants` applies `>>> 0` (absent seed `0`) before calling it, so rolls follow the uint32 rule.
4. **Semi-transparent pixels are drawn opaque on the stage panel.** `panelStageZoom` treats alpha above `0` as painted and writes alpha `255`, so a pixel at alpha `40` shows its full colour. The guide says transparent pixels leave the stage colour and does not define partial alpha. Baked recipe pixels are opaque or clear, so this is not reached from a bake.
5. **Onion overlap and fractional feet.** Where the previous and next frames both ghost the same clear pixel, the next frame is drawn second and wins. The guide does not name the overlap order. A fractional foot is truncated toward zero, so `-0.5` draws column `0`, and `1.7` draws column `1`. Feet from a bake are integers.
6. **Odd inputs outside the type.** `panelSilhouette(null)`, a panel input without `rgba`, `panelLintOverlay` with `null` marks or a `null` mark, and `panelOnionFoot` with an undefined foot throw `TypeError`. `pickVariant(roll, "1")` returns slot `1`, because the string is an array index. Callers pass typed pixels, mark lists and integer slots.
7. **Some neighbouring op colours are close.** Over op indices `0..255`, the smallest RGB distance between `opColour(i)` and `opColour(i + 1)` is `7.35`. Every channel stays in `48..239`, and no two of the `305` sampled indices share a colour. The guide asks for a stable colour, not a minimum contrast.
8. **`DEBUG_PANEL_DEFAULTS` is not frozen.** It is `as const`, but `Object.isFrozen` is `false`, so a caller could mutate it at runtime. The module itself never writes it.
9. **Test gaps.** The 4 tests do not check a noise recipe for distinct variant pixels, the exact luma cuts `85` and `170`, ghost overlap, or `pickVariant` for `-1` and non-integers. The probes above confirm those behaviours. The moss-crate variants being identical is stated in the guide.
10. **Pin count wording.** The guide and paste say "6 permanent pins"; this review checked 7, adding `package-lock.json`. All are unchanged.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, 4/4 blobs, size, pins, gates, targeted tests, smokes, and the Mulberry32, canonical JSON, slot seed, Roll 4, pick and panel probes pass. Ten non-blocking notes (section 5).
