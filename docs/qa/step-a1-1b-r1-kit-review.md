# Phase 1c.1 Wave 1 Step A1-1b r1 Kit Review: Art Health Lint I

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a1-1b-r1-chatA`
- **Base:** `origin/main` `fb7dea758824a8af53b0fde0957a93471812e58a` (`FLOOR 1624`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Slice:** Art Health lint I (master plan 1c.1, DSK §6 reconciliation), pure `src/art/`.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a1-1b.md: OK`.
- `step-a1-1b.md`: `450` lines, sha256 `667fd6cd9dfbc34296e30b0ba9e1f9caccac6277174200292669bc60a9dfe0dc`. The top-level copy `step-a1-1b.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `579b7b85d2b4dca28f02a79c95c93c3d651923db82a90b053e8c3d4a7ec22667`. Lines 1-2 are the standing builder lines, identical to the A1-1a r1 paste.
- `SHA256SUMS`: sha256 `7bc25040f251a6403965493c10cb4a0e40ceb7d79e3b7eaab14d89f706e4c658`.
- The paste names `A1-1b r1`, branch `step/a1-1b-r1-chatA`, base `fb7dea758824a8af53b0fde0957a93471812e58a`, guide `450` lines and sha256 `667fd6cd...`, hand-back `handback/step-a1-1b/r1/HANDBACK.md`, and `FLOOR 1632`. These match the guide.
- Every hex reference in the guide and paste is the base, the trial tree `d71e4a38`, a Files-table blob, a diff index line of those blobs, the `moss-crate` golden `5c8bbaec...`, or the `tools/art-bake/body.ts` pin. FLOOR mentions are only `1624` (base) and `1632` (target). No stale base, FLOOR or commit reference.
- Box paths: `node tools/checks/box-paths.ts` on the kit directory, guide and paste gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10).
- CEO attributions: none.
- Deferral is clean: Art Health lint II (`A1-1c`), `1x` readability gate (`A1-1d`), Bayer/textures (`A1-1e`), reference palette + underlay (`A1-1f`), debug panels + Roll 4 (`A1-1g`), sel-out + AO (`A1-1h`) and `M1`-`M8` macros (`1c.3`) are listed out of scope in the guide and paste, and the diff adds none of them. Coverage bounds stay metrics only.
- `node tools/checks/kit-presend.ts --kit ... --paste ... --guide ...`: `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `fb7dea758824a8af53b0fde0957a93471812e58a` and `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. `docs/maker/steps/step-a1-1b.md` is not yet on `origin/main`, so the trial is applied on `fb7dea75`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`372` lines) applies cleanly with `git apply` on `fb7dea75`.
- **Trial tree:** `d71e4a38d791c9af9d642cbcb46fba95e000eece` (exact match).
- **Step size:** `step-size: 347 changed lines (+346 -1)`, under the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 4 files in the Files table.
- **Files table, 4/4 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `src/art/art-health.ts` | A | (new) | `6deebaab76e3f14ca62c2ec96cc5fab166065ce5` | 168 |
| `src/art/index.ts` | M | `357785d92508dff7f6366552280a1cd5094e7ff9` | `d847fac21e4fed8405e62dcd34b72a0ee55cc04e` | 9 |
| `tests/FLOOR` | M | `6086cfb0df18551ec37f5d0ca3d966a670916257` | `a3845ee0f581a914742258097bd0a7371df1814e` | 1 |
| `tests/art/a1-1b-art-health-1.test.ts` | A | (new) | `b18797ceaf27f77bf38257129a983914bbea2bc6` | 176 |

- `tests/FLOOR` reads `1632`. `src/art/index.ts` gains one export line only.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Out-of-scope paths:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts` and `data/` all `0` diff.

## 3. Code and Edge-Case Audit

`src/art/art-health.ts` (`168` lines) and `tests/art/a1-1b-art-health-1.test.ts` (`176` lines, 8 tests) were read in full. Probes ran on the trial tree through `lintArtHealthI` and `bakeRecipeInspect`.

- **`emptySprite`:** a blank `8x8` canvas, with and without `checkEdgeClip` and `checkFootRow`, gives exactly one finding, `emptySprite` (`error`), `ok false`, `bbox null`, coverage `0`. RGB with alpha `0` still counts as empty. A non-empty sprite never reports `emptySprite`. Alpha `1` counts as opaque (guide: alpha > 0).
- **`occludedOp`:** uses `occludedOps(attribution)`. A `2x2` rect fully covered by a later `5x5` rect gives one `occludedOp` at `opIndex 0`. A `when`-skipped `put` and an off-canvas rect both have `paintedPixels 0` and are ignored. A partially covered rect (`16` painted, `12` visible) is not flagged. Two fully covered ops give two findings, `opIndex 0` and `1`.
- **`edgeClip`:** off by default. When enabled, rects touching the left, right, top and bottom borders each give one `warn` with `opIndex 0` and only border pixels listed. A corner pixel is caught. An inset sprite (outline included) gives no `edgeClip`. An outline-only border (rect at `x=1`, outline on `x=0`, op map `NO_OP`) is attributed to the authored 4-neighbour, `opIndex 0`. `moss-crate` with the check on lists `84` border pixels, `opIndex 0`.
- **`footRow`:** off by default. On `32x32`, a rect whose outline ends at `maxY 26` passes; `maxY 20` (floating), `maxY 27` and `maxY 30` (sunken) each warn with `value` = `maxY` and `limit 26`. `opts.footRow` overrides the default (`footRow: 20` passes a sprite with `maxY 20`). An empty canvas with the check on reports only `emptySprite`. The default is the fixed `footRow32 = 26` on every canvas size, as the guide states ("defaults to `26`"); there is no proportional scaling (see note 1).
- **`orphanNoise`:** 8-neighbour rule over authored (op-owned) opaque pixels, as the guide states. A lone `put` stray is flagged with `opIndex 1`. A single authored pixel is flagged. A 2-pixel orthogonal pair and a 2-pixel diagonal pair are not flagged (8-connected). A stray separated from the body by outline pixels is still flagged, because outline pixels are unowned. Each default texture kind (`dither`, `noise`, `texture`, `speckle`, `grain`, `bayer`) excludes its stray; `put` does not. A caller `textureOps` entry that is an op index (`1` or `0`) or a kind name (`"put"`) excludes it. v1 op kinds are `base`, `put`, `rect`, `ellipse`, `stamp` and `place`, so the default kind list only takes effect for later texture ops.
- **`outlineTint`:** boundary = opaque pixel with a transparent or out-of-bounds 4-neighbour. Luma `0.2126 R + 0.7152 G + 0.0722 B`. Grey `59` (`L 59`) passes and grey `60` (`L 60`) counts as bright, matching `L < 60` dark. Bright share `2/5 = 0.4` passes and `3/5 = 0.6` warns, so the rule is strictly above `0.4`. A bright interior inside a dark border does not warn. A bright shipped-style outline ring is attributed to the body op (`opIndex 0`); the shipped 4-neighbour outline never paints diagonal corners, so every outline pixel has an authored 4-neighbour. `moss-crate` boundary: `84` pixels, `0` bright, luma `24.1`-`28.6`.
- **Law 13 cap:** a `60x60` field of isolated specks lists exactly `256` pixels while `orphanPixelCount` keeps the full count. A fully painted `80x80` canvas has `316` border pixels; `edgeClip` lists `256` and `value` stays `316`.
- **`moss-crate`:** `19x27`, `509` opaque pixels, `bbox maxY 26`, default report `ok true` with no findings; two runs with both optional checks on are identical. Inspect pixels equal `bakeRecipe` pixels, SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` unchanged. With both optional checks on, `moss-crate` reports `edgeClip` only (its outline sits on the canvas border, as the guide says).
- **Build law:** `art-health.ts` imports only `./recipe-inspect.ts`. No `setTimeout`, `setInterval`, `requestAnimationFrame`, `Math.random`, wall clock, Node builtin or DOM. Named defaults (Law 12). Findings are advisory and nothing stores or blocks on them (Law 10). depcruise `206` modules, no violations. `check:state OK`, `check:law OK`, `check:diff findings: 0`. No schema bump (`formatVersion` stays `1`).

## 4. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1632` tests, `1632` pass, `0` fail, `0` skipped, `check:floor OK (pass 1632, floor 1632)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`206` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- Targeted tests `node --test tests/art/*.test.ts tests/tools/re1e-runtime-recipes.test.ts`: `38/38` pass. `node --test tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts`: `12/12` pass, including `A1-1b` `8/8`.
- `3x` b2s smoke, sequential, ports `6411`, `6412`, `6413`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.

## 5. Non-Blocking Notes

1. **`footRow` on canvases other than `32x32`.** The default foot row is always `26`. `moss-crate` baked at tile `48` is `27x40` with `bbox maxY 39`, so `checkFootRow: true` reports `footRow` unless the caller passes `footRow`. A `16x16` probe reports `limit 26`, which no row on that canvas can reach. The guide says the default is `26` and exposes `opts.footRow`, so this matches the guide. Later callers on other sizes should pass `footRow`.
2. **`footRow` one row below the foot row.** `maxY 27` warns. DSK §6.1 `footGap` allows one row of sink (`footGapPx < -1`) and measures the pre-outline row. The guide says any difference from `footRow` warns and that the lowest opaque row includes the outline, so the code matches the guide.
3. **Synthetic empty attribution.** A hand-built blank canvas whose op table says an op painted `4` pixels reports `emptySprite` and `occludedOp`. A real bake cannot reach this: a covered op is covered by opaque later paint, so the canvas is not empty. Blank canvases from real inputs report `emptySprite` only.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, 4/4 blobs, size, pins, gates, targeted tests, smokes and the six Part I diagnostic probes all pass. Three non-blocking notes (section 5).
