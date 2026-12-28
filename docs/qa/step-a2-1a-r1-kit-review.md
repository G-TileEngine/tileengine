# Phase 1c.2 Wave 2 Step A2-1a r1 Kit Review: SDF Primitives, Shape Raster, Attribution and v2 Bake Entry (slice 1 of 10)

**Verdict: `NEEDS REWORK`**. The kit integrity, trial tree, blobs, size, 7/7 pins, gates and 3x b2s smokes all pass. One must-fix remains: the tapered `capsule` primitive gives wrong signed distances, and drops pixels, when the two end points differ and one end disk fully contains the other. Details and repro are in section 5.

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/a2-1a-r1-chatA`
- **Base:** `origin/main` `9c479870422ad223644f08c220223057872accac` (`FLOOR 1666`), confirmed live at the start and at the end of the review. No remote `step/a2-1a*` branch. `origin/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged.

## 1. Locked Kit Integrity

- Kit directory mode `755`; all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-a2-1a.md: OK`. `SHA256SUMS` sha256 `3ce68cd8cc1144a42ed3b4515714fbdcedbc20c3a36124ce652fa2344055db48`.
- `step-a2-1a.md`: `525` lines, sha256 `c9537f95a6df3530534696260945f72f1e7130a6740e4b78b9139b66cfc54a3f`. The mirror copy beside the kit folder is byte-identical.
- `paste-chatA.txt`: `10` lines, sha256 `9eb671c95926d21a01dd04b4ed72a4c2e72561282c6ca97eeeef47446c2f9c99`. Line 5 quotes `525` lines and sha256 `c9537f95...`, matching the guide.
- The branch name is consistent: guide lines 4 and 88 and paste lines 6 and 7 say `step/a2-1a-r1-chatA`.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`, exit 0 (after `npm ci`; before install it cannot load `typescript`).
- Box paths: `node tools/checks/box-paths.ts` gives `box-paths PASS`. The raw grep finds only the standard builder temp-dir assignment (guide lines 7 and 84, paste line 10). No real box path.
- CEO attributions: none.
- The kit was not edited.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`432` lines) passes `git apply --check` and applies cleanly on `9c479870`.
- **Trial tree:** `88121422ceea34673fad1aa6204cb1d77bd67342` (exact match).
- **Step size:** `step-size: 347 changed lines (+337 -10)`, under the `350` target and the `400` hard cap.
- **Changed paths:** exactly 7, matching the Files table.

| Path | Blob | Lines |
| --- | --- | ---: |
| `src/art/sdf.ts` | `3a6f8ac9aa4d446f0615def13edcf2ce872a0959` | 143 |
| `src/art/recipe-v2-ops.ts` | `0e000f4165979f45b85bdaf9272ccf4e552b6c70` | 117 |
| `src/art/recipe-bake.ts` | `d480f0292588d2d0b996a862459d42fe0d8ee69b` | 167 |
| `src/art/index.ts` | `4551410342b15512c3a1112754f00c1e568f8d2b` | 17 |
| `tests/art/a2-1a-sdf.test.ts` | `ef4847749edf173a1e7fa6fcb8935ca2404b3951` | 55 |
| `tests/recipe-parity.test.ts` | `1cb9879d7aadb7dd4f3a32be6df2789f3db5f25c` | 45 |
| `tests/FLOOR` | `7fb595a3954a01dc28dfb1625809b227ddba2950` | 1 (`1669`) |

- Every blob and line count matches the Files table. Each changed file ends with a newline.
- **Pins 7/7 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- No file under `data/` and no golden changed. `src/art/recipe-validate.ts`, `src/art/recipe-inspect.ts`, `src/project/` and `src/types/` are unchanged.

## 3. Gates on the Trial Tree

- `npm ci`: ok.
- `npm run green`: exit 0. `tests 1669`, `pass 1669`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1669, floor 1669)`.
- `tsc --noEmit -p tsconfig.json` exit 0; `tsc -p tools/tsconfig.json --noEmit` exit 0. `eslint --max-warnings 0`: exit 0.
- `depcruise`: `no dependency violations found (215 modules, 618 dependencies cruised)`.
- `check:state OK (src)`, `check:law OK (src)`.
- `check:diff`: `findings: 0` inside green, and explicitly `node scripts/check-diff.ts origin/main`: `findings: 0 (base origin/main 9c479870)`, exit 0.
- Targeted `node --test tests/art/*.test.ts tests/project/*.test.ts tests/project/load/*.test.ts tests/recipe-parity.test.ts`: `134` tests, `134` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `4301`, `4302`, `4303`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`.

## 4. Build Law and Code Read

- `src/art/sdf.ts` and `src/art/recipe-v2-ops.ts` import only `src/art/` files. No Node, I/O, DOM or network. `src/project/` and `src/art/` stay isolated.
- Determinism: no `Math.random`, `Date`, `requestAnimationFrame` or timers. Arc angles use the fixed polynomial `sdfSin`/`sdfCos`; worst error against `Math.sin`/`Math.cos` over -1080..1080 degrees is `3.5e-6`, which is fine for pixel centres and identical on every engine.
- No new cache (Law 13). Caps and defaults are named in `SDF_LIMITS` and `V2_DEFAULTS` (Law 12). `check:diff` 0 covers Rule 8.
- Law 10: inputs are copied, never changed (probe in section 6).
- The v2 path shares the `writes` counter with v1-kind ops. Mixed budgets are correct: 2 full rects + 2 full shapes on 256x256 (`262144` writes) is accepted; 3 rects + 2 shapes, 2 shapes + 3 rects, 5 rects and 5 shapes are refused with `recipeOverBudget` `pixel writes exceeded 262144`.
- Evaluation budget: 16 full-canvas two-leaf shapes on 256x256 accepted, 17 refused with `sdf evaluations exceeded 2097152`; the box is counted in full even when it lies partly outside the canvas. Huge radius `1e9` and explicit bounds `100000 x 100000` are refused at once (0.1 ms), no hang.

## 5. Must-Fix: Contained Tapered Capsule

**Problem.** `sdfCapsule` handles `a = b` (returns a circle of the larger radius) but not the other contained case: `a != b` and `|r - rb| >= |b - a|`. In that case one end disk lies fully inside the other, so the rounded tapered limb is exactly the larger disk. The formula has no guard for it (`a2 = l2 - rr * rr` is zero or negative), and the result is wrong. No `NaN` appears, but the sign is wrong for many points, so the raster drops pixels that belong to the shape.

**Repro (trial tree).**
- `{ kind: "capsule", a: [8, 8], b: [9, 8], r: 5, rb: 1 }`: at `(8, 8)` the result is `0`, expected `-5`; at `(3, 8)` the result is `5`, expected `0`. `24` of `256` pixel centres in a 16x16 canvas get the wrong inside/outside answer. Baked as a `shape`, the left side of the disk is missing (for example row y=7 paints 5 pixels instead of 10).
- `{ kind: "capsule", a: [8, 8], b: [9, 8], r: 1, rb: 5 }`: `16` of `256` pixel centres wrong.
- `{ kind: "capsule", a: [8, 8], b: [9, 9], r: 3, rb: 1.2 }`: `10` of `256` pixel centres wrong.
- A scan over 30 contained combinations (radii pairs `5/1`, `1/5`, `3/1.2`, `1.2/3`, `6/0.5`, `4/2`; five offsets) found wrong signs in all 30.
- The boundary case `|r - rb| = |b - a|` (`r 4`, `rb 2`, length 2) is correct, and all non-contained tapered, rotated, straight and `a = b` cases match an independent reference.

**Why it blocks.** The grammar accepts these inputs (`r > 0`, `rb > 0`, any finite points), the data contract defines `capsule` as the rounded tapered limb (the convex hull of the two end disks), and this slice's job is the SDF primitives. A valid recipe silently bakes the wrong shape.

**Required change (one rework round).**
1. In `sdfCapsule`, when `|ra - rb| >= |b - a|` and `a != b`, return the signed distance of the larger end disk (the same result the `a = b` branch already gives). Keep the current formula for all other cases.
2. Add a test with at least one contained tapered capsule with `a != b` (for example `a [8, 8]`, `b [9, 8]`, `r 5`, `rb 1`, and the reversed radii), checking the centre distance and the raster coverage against the larger disk.
3. Update the guide's Decisions or primitive text if needed, and re-lock the kit with new hashes. Keep `step-size` within the `350` target if possible, and never above `400`.

## 6. Adversarial Probe Summary (other checks)

A scratch Node probe ran against the trial tree and was deleted afterwards.

**Primitives (exact distances).**
- `circle`, `box`, `roundBox` (`r 0` equals `box`; outer half-size `half + r`), `poly` (square, concave L with even-odd), `triangle` (both windings), `roofGable` (defaults, overhang, peak 0 and 1), straight, diagonal, thin and `a = b` capsules, and non-contained tapered capsules (including rotated): centre, boundary `== 0`, outside and symmetry values all correct. Non-contained tapered capsules match a densely sampled hull outline within `3.2e-7`.
- `arc`: clockwise from +x with y down, round caps, sweeps across 0 degrees, sweeps over 180 degrees, negative start angle: correct.
- Combinators: `union` = min, `intersect` = max, `subtract` = `max(a, -b)`; `smin` soft formula and range `[min - k/4, min]`; hard `smin` equals union. Node and leaf counts and bounds (including `smin` expansion and roof bounds) correct.
- Non-finite coordinates or radii (`NaN`, `Infinity`, `-Infinity`) are refused with `recipeInvalid` before baking.

**Shape raster and attribution.**
- Pixel-centre sampling and the `d <= 0` boundary rule are correct (box edges through pixel centres are included; an off-centre circle matches an independent test with 0 mismatches).
- Clipping: a circle centred on the canvas corner matches the independent test; a fully out-of-bounds shape and a far shape at `1e6` paint nothing and return `ok: true`. Explicit `bounds` clip the shape.
- `when` gates on `shape` ops work with defaults and overrides.
- Slots: `"$body"`/`"$trim"` resolve to the same pixels as the direct ramp names. Overlapping shapes: the later op owns the overlap. A `subtract` hole inside a tree keeps the earlier op's pixels.
- Hidden layers skip their ops. Inspect pixels equal plain pixels.
- Tones `dark`..`rim` give distinct steps on steel. Default light is top-left (top-left of a circle brighter than bottom-right); `light: "none"` gives flat `mid`. v2 `put` `tone: "rim"` equals `step 6` on steel, and `rect` `tone: "dark"` equals flat step 0.

**v2 bake entry.**
- `cases.json` has `16` valid v2 fixtures and `37` invalid v2 fixtures. All 16 valid fixtures bake with `ok: true`, no throw, identical bytes on repeat, and inspect pixels equal plain pixels. `shadow` is always a list. `v2 moss-crate place valid` matches the v1 golden.
- All `37` invalid v2 fixtures, and all invalid non-v2 fixtures, fail the bake with exactly the `validateArtRecipe` code and reason.
- v1 `moss-crate@1` (shipped and template copy) tile 32 RGBA SHA-256 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. The v2-lifted moss-crate matches at tiles 32 and 48 and with param overrides. All valid v1 parity cases still bake.
- Law 10: deep-frozen copies of all 16 valid v2 fixtures, the v2-lifted moss-crate and v1 moss-crate are unchanged after `bakeRecipe`, `createRecipeCache().getOrBake` (twice), `bakeRecipeInspect` and `rollVariants`, with no throw.
- Performance: 16 shapes of 2 leaves each on 256x256 baked in about 217 ms in this probe run (Node on the review machine, not a phone measurement).

**Design-note behaviour confirmed.** An op with `at` (shape or v1-kind) is skipped; `mirrorX` paints only the op's own pixels; `carve` does nothing; `finish` is ignored; `shadow: "auto"` returns an empty list; `smin` draws the hard union.

## 7. Ruling on the Engine Architect's Design Note

**Ruling: accepted as sound and well bounded for A2-1a.** Letting valid v2 documents bake without the later-slice features is the right interim for the first of 10 Wave 2 slices, and `tests/recipe-parity.test.ts` is updated to match.

- The choices avoid wrong placement rather than guessing: an op with `at` holds offsets, so skipping it is safer than painting it at absolute coordinates. `mirrorX` without its mirror copy, `carve` as a no-op, ignored `finish` and an empty `shadow: "auto"` list are all omissions, not misplaced paint. Returning a list for `shadow: "auto"` keeps cache, export and play away from a string.
- Invalid v2 documents still fail with the validator's exact code and reason, so no validation contract is weakened.
- The incompleteness is visible and disclosed in the guide's Decisions section, and each later slice owns its feature.
- Measured effect: the gauntlet fixtures bake with only their non-anchored ops. Opaque pixels: boss-monster `886`, dual-blade-rogue `191`, fire-spell `207`, hit-spark `164`, hooded-mage `270`, knight `228`, pine-tree `480`, skeleton `191`, slime `321`, stone-bridge `1170`, arbiter example `208`. `v2 hidden layer valid` bakes `0` opaque pixels because its body layer is hidden and its other ops are anchored. This is expected for now.
- Condition: these interim pictures must not be treated as gauntlet goldens or visual sign-off until A2-1b to A2-1e land. The parity test only checks `ok: true`, which is fine for this slice.

## 8. Non-Blocking Notes

- **Arc full turns.** `arc` with `a1 - a0` an exact multiple of 360 (for example `0` to `360`, or `a0 = a1`) becomes a zero sweep, which keeps only the part of the band on the start direction, not the full ring. `a0 0`, `a1 359.999` draws the full ring. The guide defines the sweep as `modulo 360`, so this follows the guide, and the `sweep >= fullTurn` check in `sdfArc` can never run. Worth a decision in a later slice if a full ring should be drawn for exact full turns.
- **Pin count wording.** The guide (lines 57 and 87) and the paste (line 8) say "6 permanent pins" and do not list `package-lock.json`. All 7 pins were checked and are unchanged.
- **Disjoint `intersect` bounds.** Two boxes that do not overlap give bounds `[11, 11, 4, 4]`, a non-empty box, because the overlap test is not clamped. It stays conservative, paints nothing and costs only evaluations, so it is harmless.
- The default `shape` shading follows the lighting rule (absent `light` = `"topLeft"`). The data contract line "absent shade and absent tone = tone mid" reads as applying with `light: "none"`, which is how the code behaves.

## 9. Verdict

`NEEDS REWORK`: fix the contained tapered `capsule` (section 5) and add its test. Everything else in the kit passes. The design note is accepted (section 7).
