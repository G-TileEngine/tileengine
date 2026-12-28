# Phase 1c.2 Wave 2 Step A2-1b r1 Kit Review: Smooth Booleans (smin) and Standalone Carve

**Verdict: `OK TO SEND`**. Kit integrity, trial tree, blobs, size, 7/7 pins, gates, 3x b2s smokes, and the adversarial `smin` and `carve` probes all pass. No must-fix. Two non-blocking notes are in section 6.

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a2-1b-r1-chatA` (no remote `step/a2-1b*` branch yet)
- **Base:** `origin/main` `85858e07f366fa301a77d6eeb686aa90ec25e932` (`FLOOR 1669`), confirmed live at the start and at the end. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged.

## 1. Locked Kit Integrity

- Kit directory mode `755`; all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a2-1b.md: OK`. `SHA256SUMS` sha256 `472e5e7ad44b436cc7fca1cb2e6244ac3719c5517d039869e3b3340119d5c6ec`.
- `step-a2-1b.md`: `413` lines, sha256 `d332828f85d28c2f1a1128828c633cc852fae464a49772db6b762a5c10d7237b`. The mirror copy beside the kit folder is byte-identical (mode `444`).
- `paste-chatA.txt`: `10` lines, sha256 `115f664b5e91a00bc945501e117da601789ce0c0caf7601fb3affba2d7c5e757`. Lines 1 and 2 are byte-identical to the standing L1/L2 of the A2-1a v2 paste. Line 5 quotes `413` lines and sha256 `d332828f...`, matching the guide. Line 8 lists all 7 permanent pins by path.
- Branch name is consistent: guide lines 4 and 90 and paste lines 6 and 7 say `step/a2-1b-r1-chatA`.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`, exit 0.
- `node tools/checks/box-paths.ts` on the kit folder and the mirror: `box-paths PASS`. The raw grep for the box prefixes finds only the standard builder temp-dir assignment (guide lines 7 and 79, paste line 10). No real box path.
- The locked kit was not edited. It was re-checked unchanged after the trial.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`325` lines) passes `git apply --check` and applies cleanly on `85858e07`, in the review clone and again in a second fresh clone.
- **Trial tree:** `0f6bc302a1fbfd1733c7f0081ee86edaecc5905f` (exact match in both clones).
- **Step size:** `step-size: 183 changed lines (+165 -18)`, under the `350` target and the `400` hard cap.
- **Changed paths:** exactly 7, matching the Files table. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `data/`, `package.json`, `package-lock.json`, or `src/art/recipe-validate.ts`.

| Path | Blob | Lines |
| --- | --- | ---: |
| `src/art/sdf.ts` | `ebdccebb4a9b1b30643f05f9b1b32bb1fe909ad2` | 146 |
| `src/art/recipe-v2-ops.ts` | `d348a66112d5227ac3f6437c7ca105a3da4b9590` | 163 |
| `src/art/recipe-bake.ts` | `29f556407484d520f0b108f92dc9091f251e944b` | 169 |
| `src/art/recipe-inspect.ts` | `c1e0c89628f37b6c585b11b3fa4d54957de973fe` | 80 |
| `src/art/index.ts` | `97883788f08ca89873e9ff361966b9e4e2cfb506` | 17 |
| `tests/art/a2-1b-bool-carve.test.ts` | `316a966dfd2aefc5d63a03f661dbaa0089f06b8f` | 92 |
| `tests/FLOOR` | `e889d753021e246210069767100fe04589f4e975` | 1 (`1673`) |

- Every blob and line count matches the Files table. Each changed file ends with a newline.
- **Pins 7/7 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/` imports stay inside `src/art/`. No Node, I/O, DOM or network import was added.

## 3. Gates on the Trial Tree

- `npm ci`: ok.
- `bash scripts/check-law.sh`: `check:law OK (src)`.
- `npx tsc --noEmit -p tsconfig.json` exit 0; `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `npm run green`: exit 0. `tests 1673`, `pass 1673`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1673, floor 1673)`. `eslint --max-warnings 0` clean. `depcruise`: `no dependency violations found (215 modules, 618 dependencies cruised)`. `check:state OK (src)`, `check:law OK (src)`. `check:diff findings: 0`.
- Targeted `node --test tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1a-sdf.test.ts tests/recipe-parity.test.ts`: `9` tests, `9` pass, `0` fail.
- All `tests/art/*.test.ts`: `71` tests, `71` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `4331`, `4332`, `4333`: each `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. `smin` Probes

Scratch Node probes ran against the trial tree and were removed with the clone.

- **Fallback:** `k` of `0`, `-0`, `-2`, `-1e-9`, `NaN`, `Infinity` and `-Infinity` returns `Math.min(a, b)` exactly, over 8 input pairs including negatives and equals.
- **Range and formula:** for `k` of `0.25`, `1`, `2`, `4` and `6`, the result stays within `[min(a,b) - k/4, min(a,b)]` and matches the DSK polynomial formula. Equal inputs give `a - k/4`. When `|a - b| >= k`, the result is exactly `Math.min(a, b)`.
- **Symmetry:** `sdfSmin(a, b, k)` and `sdfSmin(b, a, k)` agree to within `4.5e-16` (a few units in the last place from the `b - a` term). Not a defect.
- **Default k:** an omitted argument uses `SMIN_DEFAULT_K = 1`, and a tree with absent `k` evaluates as `k = 1`. The grammar requires `smin` `k > 0` (absent, `0` and negative `k` are `recipeInvalid` `op[0] bad smin k`), so the default only matters for direct calls. `1` matches the recipe-level `k` default `1` in the data contract. The architecture names `SMIN_DEFAULT_K` without a number, as the guide's Decisions section says.
- **Extremes:** `k = 1e308` stays finite (`-2.5e307` for inputs `0.2, 0.4`; `-1e308` for `-1e308, 1e308`, the hard-union fallback).
- **Folds:** a 3-item `smin` equals the left-to-right fold. Nested `smin`, `subtract` of `smin`, and `intersect` of `smin` match their definitions exactly. `hardSmin = true` reads `smin` as the union; `false` gives the smooth value.
- **Bounds bulge (critical check):** the smooth blend does grow outside the union of the child boxes. Measured outward reach past `union(box)`: about `1.0` for two circles with `k 8`, `4.8` for `k 20`, `1.1` for boxes, `0.1` for capsules, `0.6` for overlapping circles, `1.6` and `6.0` for 8 colinear circles with `k 4` and `k 10`, `0.4` for an 8-circle ring with `k 6`. Separated circles with `k 4`, tangent circles with `k 2`, and the nested case did not leave the union box. In every case the painted region stayed inside `sdfBounds`, which expands by the sum of the `smin` `k` values.
- **Multi-item fold vs the `k` expansion:** folding 8 equal inputs reduces the distance by about `0.673 k`, below `k`, so one `k` per `smin` node still covers an 8-item fold. Raster coverage on a 64x64 canvas (8-circle ring `k 2/8/20`, 8 colinear `k 12/30`, 8 identical circles `k 6`, nested `smin`) matched `sdfEval(..., false) <= 0` at every pixel centre: `0` missing, `0` extra.
- **Raster and light:** the kit geometry (two radius-3 circles, `k 6`) paints `12` more pixels with `smin` than with `union`. With default top-left light, all `68` painted pixels match the shade step computed from the smooth field; `27` of them differ from the hard-union gradient, so the light gradient uses the smooth field.

## 5. `carve` Probes

- **Mask conventions:** a rect mask erases exactly `[x, x + w) x [y, y + h)`, including a rect starting at negative coordinates. An ellipse mask erases exactly the pixels the v1 `ellipse` op paints for the same `cx, cy, rx, ry` (pixel-centre test `<= 1`). A shape mask erases exactly `distance <= 0` at pixel centres. A shape mask with an `smin` tree erases the smooth blend: `12` more pixels than the same circles under `union`.
- **Layers and target:** layer A painted by a v1 `rect` or by a v2 `shape`, then layer B painted over part of A by a v1 `rect` or a v2 `shape` (4 combinations). `carve` with `target: "a"` over the full canvas erased every pixel still owned by A and kept every pixel owned by B, including pixels A had painted earlier. With B painted first and A over it, `target: "b"` erased nothing, because A owns every remaining pixel. No `target` erased every painted pixel in the mask. A targeted carve leaves unlayered pixels alone. A non-existent `target` cannot reach the bake: validation refuses it with `recipeInvalid` `op[1] unknown layer "nope"`.
- **Skips:** a carve on a hidden layer, a carve whose `when` is false, and a carve with `at` (string or object form) leave the plate unchanged. The same `when` with the param true does carve.
- **Attribution (`cleared`):** a 4x4 hole in a plate: all `16` hole pixels have `opIndex -1`, of which `12` became outline pixels (alpha 255) and `4` became transparent, so no stale index remains. Op 0 `visiblePixels` went from `100` to `84`, equal to the count of pixels it still owns. After a later gold box repaints the centre, that pixel is owned by op `2`; op 2 owns its `4` pixels and op 0 keeps `84`. The carve op itself reports `paintedPixels 0`, `visiblePixels 0`.
- **`nolin`:** recipe bakes never set `nolin` true (no recipe field does), and carve resets it to `false`, the never-painted value. The outline drawn inside a carved hole shows the reset works.
- **Budgets:** 16 full-canvas two-leaf shapes plus one shape-mask carve is refused with `sdf evaluations exceeded 2097152`; 15 plus that carve is accepted. 32 full-canvas rect carves accepted, 33 refused the same way. Ellipse masks count their outward-rounded box (`401 x 401` for `rx = ry = 200`), and 30 of them are refused. A shape mask with radius `1e9` is refused. Write budget: 4 full-canvas rects on 256x256 use exactly `262144` writes and are accepted; adding a carve that erases them is refused with `pixel writes exceeded 262144`, and so is a carve whose `target` matches. The same carve with a non-matching `target` is accepted. 3 full rects plus a full carve (exactly `262144`) plus a second carve over the now-empty area is accepted, so empty space and non-matching targets cost no write.
- **Validation parity:** 20 carve and `smin` cases (valid rect, ellipse, shape and target; unknown target; target with no layers; zero width; float rect; zero radius; missing mask; `mat`, `mirrorX`, `tone`, `shade` on carve; unknown mask kind; `smin` ok, `k 0`, negative `k`, missing `k`, 1 item, 9 items, 8 items; `smin` carve mask; carve with `at`) give the same accept/reject result, code and reason from `validateArtRecipe` and `readRecipeDoc`. `0` mismatches.
- **Input document:** unchanged after `bakeRecipe` and `bakeRecipeInspect`.
- **v1 goldens:** `moss-crate@1` tile 32 RGBA SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.

## 6. Non-Blocking Notes

- **v1 owner grid grows.** The guide says v1 documents allocate an empty `ownLayer` grid. `putPx` still assigns `ownLayer[i] = curLayer` on v1 bakes, so that empty array grows as v1 pixels are written (always `null`, since `curLayer` only changes for v2). Pixels, goldens and results are unchanged. It is a small extra allocation on the v1 path, not a behaviour change.
- **Carve attribution count.** A carve reports `paintedPixels 0` in the inspect op table, because `cleared` does not count erasures. The contract only requires the carved pixel's `opIndex` to become `-1`, which holds. Worth knowing for later inspect UI work.
- Interim items carried from A2-1a stay deferred as the guide says: ops with `at` (including gauntlet carves) are skipped until A2-1d, and `mirrorX`, `shadow: "auto"` and recipe-driven finish wait for A2-1c to A2-1e.
