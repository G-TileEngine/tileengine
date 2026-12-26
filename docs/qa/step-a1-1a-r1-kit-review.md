# Phase 1c.1 Wave 1 Step A1-1a r1 Kit Review: Op-ID Attribution

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-26 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a1-1a-r1-chatA`
- **Base:** `origin/main` `db2901b9c5c3ccf6a22e97179586e32bce3b339d` (`FLOOR 1620`). `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. Both unchanged at the end of the review.
- **Slice:** first Phase 1c.1 Wave 1 engine slice (master plan 1c.1, op-ID attribution), pure `src/art/`.

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a1-1a.md: OK`.
- `step-a1-1a.md`: `362` lines, sha256 `64e77289ed8511468b591a5393b48da3b50f5d18a9ca124282da432996035f71`. The top-level copy `step-a1-1a.md` is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `1be31f2c83ece050892433242204f0d51ef435115774366ecfe42980771d969a`.
- `SHA256SUMS`: sha256 `fb11d4c1152b466be54330ce5ba90cedfe3f8f2a21cf0e7ce3bcfc3d6784d790`.
- The paste names `A1-1a r1`, branch `step/a1-1a-r1-chatA`, base `db2901b9c5c3ccf6a22e97179586e32bce3b339d`, guide `362` lines and sha256 `64e77289...`, hand-back `handback/step-a1-1a/r1/HANDBACK.md`, and `FLOOR 1624`. These match the guide.
- Every hex reference in the guide and paste is the base, the trial tree `8a574753`, a Files-table blob, a diff index line of those blobs, the `moss-crate` golden `5c8bbaec...`, or the `tools/art-bake/body.ts` pin. FLOOR mentions are only `1620` (base) and `1624` (target). No stale base, FLOOR or commit reference.
- Box paths: `node tools/checks/box-paths.ts` on the kit directory, guide and paste gives `box-paths PASS`. A raw grep finds only the standard builder temp-dir assignment (guide Done means and paste line 10).
- CEO attributions: none.
- Deferral is clean: Art Health lint I/II (`A1-1b`/`A1-1c`), `1x` readability gate (`A1-1d`), Bayer/textures (`A1-1e`), reference palette + underlay (`A1-1f`), debug panels + Roll 4 (`A1-1g`), sel-out + AO (`A1-1h`) are listed out of scope in the guide and paste, and the diff adds none of them.
- `node tools/checks/kit-presend.ts --kit ... --paste ... --guide ...`: `kit-presend PASS`.
- Fresh anonymous clone: `origin/main` is `db2901b9c5c3ccf6a22e97179586e32bce3b339d` and `origin/gh-pages` is `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`. The guide is not yet on `origin/main`, so the trial is applied on `db2901b9`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`295` lines) applies cleanly with `git apply` on `db2901b9`.
- **Trial tree:** `8a574753fccc3c506095f0604a3cd23c3b8aa2df` (exact match).
- **Step size:** `step-size: 231 changed lines (+227 -4)`, under the `350` target and the `400` hard cap. `check:diff findings: 0`.
- **Changed paths:** exactly the 5 files in the Files table.
- **Files table, 5/5 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob | Lines |
|---|---|---|---| ---: |
| `src/art/index.ts` | M | `50a72591d9f8d2ab87ac36db00a771bf27ef95a5` | `357785d92508dff7f6366552280a1cd5094e7ff9` | 8 |
| `src/art/recipe-bake.ts` | M | `956f126eae76386b71969a30201e20d67c92cc4f` | `7145690c6a0dc7d1d4b7fb123ab5fcded08aa85a` | 153 |
| `src/art/recipe-inspect.ts` | A | (new) | `1ee4de6f2b977514effe1661732f088529e43911` | 76 |
| `tests/FLOOR` | M | `c7720795b1cfdeefc037a04d7be0e6654264d983` | `6086cfb0df18551ec37f5d0ca3d966a670916257` | 1 |
| `tests/art/a1-1a-op-attribution.test.ts` | A | (new) | `b48b55de969d28d30159e7b2a4e2bcb6f758cd99` | 134 |

- `tests/FLOOR` reads `1624`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Out-of-scope paths:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `tools/`, `scripts/` and `package.json` all `0` diff. Under `src/` only the 3 `src/art/` files change.

## 3. Code and Edge-Case Audit

Both `src/art/recipe-bake.ts` (`153` lines) and `src/art/recipe-inspect.ts` (`76` lines) were read in full.

- **Sink hooks:** `sink.start(w, h)` runs once after the canvas size is known. `sink.beginOp(oi)` runs before every op, including `when`-skipped ops, so a skipped op keeps `paintedPixels 0`. `sink.wrote(i)` runs inside `putPx` only after the out-of-bounds return and after the write-budget check, so out-of-bounds and over-budget writes never reach the sink. With no sink, nothing is allocated and the raster path is unchanged.
- **Every v1 op kind reports:** v1 has exactly `base`, `put`, `rect`, `ellipse`, `stamp` and `place`, and all of them write only through `putPx`. There is no erase/clear, dither, polygon, line, mirror or post-pass op in v1. Probe results: `base` painted `425` at tile 32 and `950` at tile 48; `rect`, `ellipse`, `stamp` (with `flip` and `shift`, clipped at the edge), `place` and `put` each own exactly the pixels they wrote. `place` cells skipped by `keep` or a missing legend entry are not counted, and a `place` whose `keep` matches nothing has `paintedPixels 0`.
- **Clear vs transparent vs painted:** `colourise` writes alpha `255` for every painted pixel and every outline pixel, and leaves alpha `0` elsewhere. After the bake, every alpha `0` pixel is reset to `NO_OP`. Outline pixels added by `colourise` were never written by an op, so they stay `NO_OP` (probe: `8` outline pixels on an `8x8` rect recipe). No op paints a transparent colour.
- **paintedPixels / visiblePixels / occludedOps:** `paintedPixels` counts writes, so a `put` that lists the same point twice counts `2` painted and `1` visible, as the guide's Decisions state. `visiblePixels` equals the exact count of `opIndex[i] === index` for every op checked. A fully covered `2x2` rect gives `paintedPixels 4`, `visiblePixels 0`, `bbox null` and is listed by `occludedOps`. A partially covered `4x4` rect keeps its non-overlapped pixels. Ops that painted nothing (off-canvas rect, off-canvas `put` points, `when`-skipped, `keep`-skipped, skipped `base`) have `paintedPixels 0` and are not listed by `occludedOps`.
- **bbox:** covers surviving visible pixels only, and is `null` exactly when `visiblePixels === 0`.
- **opAt:** returns `null` for `x < 0`, `y < 0`, `x >= w`, `y >= h`, non-integer (`1.5`, `0.0001`, `-0.5`), `NaN`, `Infinity` and `-Infinity`, and for transparent, never painted and outline pixels.
- **Buffer:** one `Int16Array(w * h)`, `131072` bytes at `256x256` (128 KiB). `256` ops (the v1 maximum) fit, with the last op index `255` stored correctly.
- **Pixel parity:** `120` `moss-crate` bakes across tiles `32`, `48`, `16`, `1`, `64`, 4 seeds and 6 param sets, plus shape, overlap, covered, off-canvas, budget, crate-base and skipped-base recipes: inspect pixels, `w`, `h`, `foot`, `k`, `shadow` and `warnings` are identical to `bakeRecipe`. `moss-crate` SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6` unchanged. The over-budget failure is identical.
- **Build law:** `recipe-inspect.ts` imports only `./blocks.ts`, `./recipe-bake.ts` and `./recipe-validate.ts`. Added lines contain no `setTimeout`, `setInterval`, `requestAnimationFrame`, `Math.random()` or `kind ===`. depcruise `205` modules, no violations. `check:state OK`, `check:law OK`, `check:diff findings: 0` (Rule 8, Law 12). No schema bump (`formatVersion` untouched). Existing `bakeRecipe` callers (runtime cache, runtime/editor tests) still use 4 arguments.

## 4. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1624` tests, `1624` pass, `0` fail, `0` skipped, `check:floor OK (pass 1624, floor 1624)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`205` modules, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0.
- Targeted art tests `node --test tests/art/*.test.ts` (`a1-1a-op-attribution`, `re1a-bake-core`, `re1b-recipe`, `re1c1-cache`, `re1d-recipe-fixes`): `24/24` pass, including `A1-1a` `4/4`. `tests/tools/re1e-runtime-recipes.test.ts`: `6/6` pass. (Passing `tests/art/` as a bare directory is not supported by this Node version and is not a product failure.)
- `3x` b2s smoke, sequential, ports `6381`, `6382`, `6383`: each `37 ok`, `0` FAIL, `SMOKE PASS`, exit 0.

## 5. Non-Blocking Note

- **Failure order when both the doc and the tile are invalid.** `bakeRecipe` checks the tile before validating the doc; `bakeRecipeInspect` validates the doc first. With an invalid doc and an invalid tile the two return different failures. Repro on the trial tree: `bakeRecipe({ kind: "art-recipe" }, undefined, undefined, 0)` gives `{"ok":false,"code":"invalidValue","reason":"tile must be a positive integer"}`, while `bakeRecipeInspect` with the same arguments gives `{"ok":false,"code":"recipeInvalid","reason":"formatVersion must be integer 1"}`. Each input invalid on its own returns the same failure from both, which is what the guide's test list asks for, and both calls still fail, so no pixels or attribution are affected. Not a must-fix. If exact parity is wanted later, `A1-1b` can check the tile before validating, or the guide can state that doc validation comes first.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, 5/5 blobs, size, pins, gates, targeted tests, smokes and the attribution audit all pass. One non-blocking note (section 5).
