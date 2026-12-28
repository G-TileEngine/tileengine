# Step A2-1e r1 — QA Kit Review

- **Step:** Phase 1c.2 Wave 2 Step `A2-1e r1` (`mirrorX` + `shadow: "auto"`, 5th of 10 Wave 2 slices)
- **Date:** 2026-12-28 (UTC)
- **Reviewer:** QA & Build Guard (independent review; no EA verify scripts run)
- **Verdict:** **NEEDS REWORK** (3 must-fix bugs in the embedded reference diff)

## 1. Kit Integrity & Pre-Send Gates

| Artifact | Mode | Lines | SHA-256 | Result |
| --- | --- | ---: | --- | --- |
| `a2-1e/` | `755` | — | — | OK |
| `a2-1e/step-a2-1e.md` | `444` | 506 | `3a6ca431b944e8dd0f1d32bd52ac2bee71a3337af9a906ca241116e271972672` | OK |
| `step-a2-1e.md` (mirror) | `444` | 506 | `3a6ca431b944e8dd0f1d32bd52ac2bee71a3337af9a906ca241116e271972672` | byte-identical |
| `a2-1e/paste-chatA.txt` | `444` | 10 | `00c9d7dd63b75327e4c5542917e6e408a456fd0117862e4f2ed6adf6dfbe0ac5` | OK |
| `a2-1e/SHA256SUMS` | `444` | 2 | `abc397374083ca0c0123c7df69857dad73726eae070672cdfad74a9b746216f2` | `sha256sum -c` 2/2 OK |

- `node tools/checks/kit-presend.ts`: **PASS**
- `node tools/checks/box-paths.ts`: **PASS** (0 box-path findings; only standard temp-dir env var in kit)
- `origin/main` verified: `0047943d5d22f5eb3b36feb1bd71f624e3a8d6e8` (tree `bf951080a6860d16de91bb0f7032d4158580f3f9`, `FLOOR 1685`)
- `origin/gh-pages` verified: `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (unchanged)

## 2. Applied Trial Tree & Gates

Embedded ref diff (414 lines) applied cleanly via `git apply --check` + `git apply` on a fresh anonymous clone:
- **Applied tree:** `feedac028691247974848c9579c106fe3d4f8b41` (exact match to claimed trial tree)
- **Step size:** `323` counted lines (`+313 -10`, under `350` target / `400` hard cap)
- **Permanent pins:** `7/7` exact blob match (`tools/art-bake/body.ts`, `src/types/core-types.ts` sha256 `897d51db…`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4…` 4/4 OK, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`, `package-lock.json`).
- **Root & tools `tsc`:** both exit `0`.
- **`npm run green`:** `1691 pass / 0 fail`, `FLOOR 1691`, `eslint 0`, `depcruise` `217 modules / 627 deps / 0 violations`, `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- **Targeted tests:** `13/13` pass (`a2-1e-mirror-shadow.test.ts`, `a2-1d-sockets.test.ts`, `recipe-parity.test.ts`); full `tests/art/*.test.ts` `89/89` pass.
- **`3× b2s` smokes (sequential, ports `8961`, `8962`, `8963`):** `SMOKE PASS` on all three runs.

| File | Action | Lines | Trailing NL | Blob SHA |
| --- | --- | ---: | --- | --- |
| `src/art/recipe-bake.ts` | M | 226 | YES | `e7f2bf9a25ffcc6730187b7a24679c43dca47663` |
| `src/art/recipe-v2-ops.ts` | M | 206 | YES | `4d8594b8dbe79cd9cc9d8ed61e6a4e1bf6de5260` |
| `src/art/sockets.ts` | M | 283 | YES | `194b50a571e48de45dc1eaf2fd7f3668910a7645` |
| `tests/art/a2-1e-mirror-shadow.test.ts` | A | 139 | YES | `3c2e5e75ef93c86724e78e9d013b3f31dbfaaf59` |
| `tests/FLOOR` | M | 1 | YES | `0fb26ffdf041e8eb37c652a945d19b937aaea516` |

## 3. Must-Fix Findings (Rework Required)

1. **Uncaught crash on `rect`/`ellipse` using a v2 `$slot` material with `sphere` or `lightShift` + `mirrorX` (`src/art/recipe-v2-ops.ts:196`).**
   - `bakeRecipe` passes the pre-`resolveV2Mats` op `placed` into `mirrorNow(placed)` -> `mirrorShade(...)`. In `mirrorShade`, the `shape` branch resolves `v2Material(op["mat"], doc)`, but the `rect`/`ellipse` branch passes `String(op["mat"])` directly to `shadeAt(...)`, which calls `ramp("$armor")` and throws `Error: art: no ramp "$armor"`.
   - **Repro:** v2 recipe with `materials: { armor: "bark" }` and `{ op: "ellipse", mat: "$armor", cx: 6, cy: 10, rx: 3, ry: 3, shade: { kind: "sphere" }, mirrorX: true }` (or `rect` with `lightShift`). Both throw `art: no ramp "$armor"`.
   - **Fix:** resolve `v2Material(op["mat"], doc)` in the `rect`/`ellipse` branch of `mirrorShade`.

2. **In-place overwrite clobbers right-half pixels in `mirrorOwned` when an op spans across the mirror axis (`src/art/sockets.ts:231-258`).**
   - `mirrorOwned` only snapshots pixel indices `src: number[]`, not the source pixel values (`mat`, `step`, `sh`, `nolin`, `ownLayer`). When an op owns both `(x, y)` and `(2A - x, y)`, processing the left pixel first overwrites the right pixel in place; when the loop later reaches the right pixel, it reads the clobbered values and copies them back onto the left pixel, destroying the right side's original pixels.
   - **Repro A (`stamp`):** `foot: [12, 26]`, `{ op: "stamp", mat: "wall", x: 10, y: 5, rows: ["01234"], mirrorX: true }`. Expected columns `10..14` steps `[4, 3, 2, 1, 0]` (mirrored copy wins); actual is `[0, 1, 2, 1, 0]` (steps 3 and 4 lost).
   - **Repro B (`place`):** `foot: [12, 26]`, `{ op: "place", x: 10, y: 5, legend: { A: { mat: "bark", step: 2 }, B: { mat: "dirt", step: 2 } }, rows: ["A...B"], mirrorX: true }`. Expected `x=10` `dirt`, `x=14` `bark`; actual is both `bark` (`dirt` lost).
   - **Fix:** snapshot source pixel values (`i`, `mat`, `step`, `sh`, `nolin`, `ownLayer`) before writing any mirrored copies.

3. **`shape` with `light: "none"` + `shade: { kind: "sphere", cx: ... }` + `mirrorX` does not mirror explicit `cx` (`src/art/recipe-v2-ops.ts:176-179`).**
   - The `rect`/`ellipse` branch of `mirrorShade` mirrors explicit `s["cx"]` via `lit["cx"] = dx + SDF_LIMITS.centre + (px - s["cx"])`, but the `shape` branch passes `s` unchanged to `shadeAt(...)`. Because `shadeCell` uses `(x - sh.cx) / rad` whenever `sh.cx !== undefined`, the mirrored copy evaluates the unmirrored `cx` instead of the mirrored normal.
   - **Repro:** `foot: [12, 26]`, `{ op: "shape", mat: "$body", tree: { kind: "circle", c: [6, 10], r: 3 }, light: "none", shade: { kind: "sphere", cx: 5, cy: 9, r: 3 }, mirrorX: true }`. All 44 mirrored pixels differ from the manually mirrored sphere (`cx: 20`).
   - **Fix:** apply the same explicit `cx` mirroring to `s` in the `shape` branch of `mirrorShade`.

## 4. Passing Probes & Build Law

- **v1 goldens:** `moss-crate@1` tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`.
- **Axis & bounds:** odd-width (`w=23`, `A=11`) and even-width (`w=24`, `A=11.5`) canvas axis, out-of-bounds clipping, chaining (`at` + `mirrorX: { axis: "<mirroredOp>" }` seeing the expanded box), `RECIPE_MAX_WRITES` (`262144`) overflow via mirror copies, and `SDF_MAX_EVALS` (`2097152`) overflow via mirror copies all pass.
- **Validation & safety:** self/forward ref (`anchorForwardRef`), unknown & prototype targets (`__proto__`, `constructor`, `toString`), hidden/`when`-skipped axis op (`anchorEmpty`), skipped op with `mirrorX` not failing, document-level `mirrorX` rejected, `carve` + `mirrorX` rejected, `stamp.flip` + `mirrorX` rejected (`mirrorX conflicts with flip`), no `_L`/`_R` socket swap.
- **`shadow: "auto"`:** B1 body rows `["e", 0.1, -1, 6, 1.5]` (outline-invariant), explicit shadow wins, `ground_pivot` override, all-carved empty canvas `[]`, mirrored pixels included in shadow bounds.
- **Immutability, inspect parity & build law:** input doc unmutated, `bakeRecipeInspect` rgba and shadow byte-identical to `bakeRecipe`, no timers/`rAF`/`Math.random`/caches, 100 mirrored SDF+sphere+finish+auto-shadow bakes in `113.1 ms` (`1.13 ms/bake`).
