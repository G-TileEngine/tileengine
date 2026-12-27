# Step A1-1h r1: Sel-out and AO Engine

- **Step id:** `step-a1-1h` (Phase 1c.1 Wave 1 Step `A1-1h r1`, sel-out + AO engine, ChatA only)
- **Branch:** `step/a1-1h-r1-chatA`
- **Hand-back:** `handback/step-a1-1h/r1/HANDBACK.md`
- **Base:** `origin/main` `6d03acd70ffdcd1f6c089a2ffad83a49a84f0915` (`FLOOR 1659`), or the docs-only commit that added `docs/maker/steps/step-a1-1h.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a1-1h.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Implement Phase 1c.1 Wave 1 Step `A1-1h` from `docs/maker/master-plan-2026-12-23.md` (1c.1: "sel-out + AO"), the final Wave 1 slice: internal selective outlining on material/op boundaries and contact AO creases, as pure pre-outline passes in `src/art/`. It follows the EA architecture slice row "A1-1h Sel-out + AO engine" and section 4.4, section 8.1 ("boundary pixels between two ops of different materials darken by exactly the named steps; same-material neighbours untouched; outer outline unchanged"), and the DSK data contract section 1.11 (finish order ops, sel-out, AO, dither, outer outline; `ao.radius` 1 or 2). The pass is not wired into any recipe: recipe-driven v2 `finish` wiring waits for `A2-1c` after `DSK-v2`. Bump `tests/FLOOR` from `1659` to `1664`.

### 1. Pure module `src/art/sel-out.ts` (exported from `src/art/index.ts`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, Canvas2D, network, `src/core/`, `src/sim/`, or `tools/`.
- Input `SelOutGrid = { w, h, rgba, mat, step, opIndex }`: the pre-outline material grid (`mat` name or `null`, `step` locked step or `-1` for auto shade), the pre-outline RGBA, and the A1-1a `opIndex` (`NO_OP` = -1). Optional `SelOutRoles`: per-op part roles indexed by op index (`OpMeta.role`); absent or missing entries read as `"none"`.
- A pixel is authored when it is opaque, has a known ramp material, and has `opIndex` other than `NO_OP`. Outer outline pixels (added by `colourise`, `opIndex` `NO_OP`) and clear pixels are never authored, so they are never changed and never count as a neighbour.
- `SEL_OUT_DEFAULTS` names every constant (Law 12): `seloutSteps = 1` (`SELOUT_DEFAULT_STEPS`), `aoSteps = 1` (`AO_DEFAULT_STEPS`), `aoRadius = 1` (`AO_DEFAULT_RADIUS`), `aoMaxRadius = 2` (`AO_MAX_RADIUS`), `aoMinRadius = 0`, `minSteps = 0`, `maxSteps = 8`, `darkStep = 0`, `autoStep = -1`, `roleNone = "none"`, `maxSide = 256` (`RECIPE_MAX_DIM`).
- Entry points: `applySelOut(g, opts?)`, `applyContactAo(g, opts?)`, `applyFinishSelOutAo(g, finish?, roles?)`. Each returns `SelOutResult = { w, h, rgba, step, seloutPixels, aoPixels }` with new buffers. The caller's `rgba`, `mat`, `step` and `opIndex` are never mutated. Same inputs give byte-identical output.

### 2. Internal boundary and sel-out

- For each authored pixel `p`, look at its 4-connected neighbours `q`. `q` is a front part for `p` when `q` is authored, `opIndex[q] > opIndex[p]` (higher op index is drawn later, so it is in front), and `mat[q] !== mat[p]` or the roles of the two ops differ. The boundary is then internal.
- Sel-out darkens `p` (the back part's touching pixel) by `steps` ramp steps, default `1`. The front part keeps its colour. `opts.steps` is floored, non-finite values use the default, and it is clamped to `0..8`.
- Same-op neighbours, same-material neighbours with the same role, and neighbours of an earlier op never darken `p`. Diagonal-only contact is not a boundary.

### 3. Contact AO crease

- Seeds: every back-part pixel that 4-touches a front part across an internal boundary is at distance `1`. The crease then spreads 4-connected through authored pixels of the same back op, so distance `2` is the next ring inside the back part.
- `radius` defaults to `1` and is clamped to `0..2` (`radius 0` turns AO off). Fade: a pixel at distance `d` drops `max(1, aoSteps - (d - 1))` steps. With the default `1` step, radius `2` darkens both rings by `1`; with `2` steps, ring `1` drops `2` and ring `2` drops `1`.
- `applyFinishSelOutAo` follows the finish order sel-out then AO. Absent `selout` and absent `ao` mean off, so the pixels come back unchanged. `ao: true` or `ao: {}` uses radius `1`; `ao: { radius }` uses that radius, clamped.

### 4. Colour, clamps and bounds

- The shown step is the stored locked step when it is `0` or more; otherwise (auto shade, step `-1`) it is the ramp step whose colour the pre-outline pixel shows. A colour on no step of its ramp is left unchanged.
- The new step is `max(0, shown - drop)`, so it stops at the ramp's own dark end (step `0`) and never becomes pure black `#000000`, because no palette ramp has a black step `0`. The pixel takes that ramp colour; alpha is kept. The returned `step` grid holds the new locked step for changed pixels.
- When sel-out and AO both reach the same pixel, the drops add.
- `seloutPixels` and `aoPixels` count the authored pixels each pass selects, including pixels already at step `0`.
- A grid with `w <= 0`, `h <= 0`, a non-integer side, a side above `256`, or an `rgba`, `mat`, `step` or `opIndex` buffer shorter than the canvas returns an empty result (`w 0`, `h 0`, empty buffers).

### 5. Tests and FLOOR (`tests/art/a1-1h-sel-out.test.ts`, `tests/FLOOR`)

- 5 tests: (1) `moss-crate` tile 32 and 48 inspect bakes equal plain bakes, the tile 32 golden SHA-256 `5c8bbaec...` is unchanged, and the defaults are `1`, `1`, `1`, `2`; (2) sel-out darkens the back crate pixels that touch the later iron op by exactly one step, the step `0` back pixel stays at step `0` and not black, the iron front and untouched crate pixels keep their colour, the input is unchanged, and `steps: 2` drops two; (3) same-material neighbours of different ops stay untouched, a different material boundary darkens, and differing roles make a same-material boundary; (4) AO radius `1` darkens only the touching ring, radius `2` adds the next ring, `2` steps fade to `1` at distance `2`, radius `9` clamps to `2`, and radius `0` or negative changes nothing; (5) clear outline-side pixels stay clear, an auto-shaded back pixel drops from its shown step, finish absent or empty is off, `{ selout: true }` matches `applySelOut`, degenerate, oversized, short or non-integer inputs give an empty result, and two runs match.
- Update `tests/FLOOR` from `1659` to `1664`.

## Out of scope / do not touch

- Defer cleanly to `A2-1c` (recipe-driven v2 `finish` wiring of sel-out, AO, dither and textures after `DSK-v2`), `1c.3` (`M1`-`M8` macros + tightened `recipe-lint` v1), and `1c.4` (UX Sketchbook screens). The `outline: "ink"` option is a later DSK field and is not added.
- `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts`, `src/art/sprite.ts`, `src/art/shade-modes.ts`, `src/art/debug-panels.ts` and `src/art/palette.json` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).

## Decisions

- The module and test names follow the EA slice row: `src/art/sel-out.ts` and `tests/art/a1-1h-sel-out.test.ts`.
- The pass takes the pre-outline `mat` and `step` grids plus RGBA, because `BakedRecipe` and `bakeRecipeInspect` return only post-outline RGBA, and section 4.4 runs sel-out before the outer outline. `A2-1c` will pass the rasteriser's own grids.
- The boundary rule reads "`opIndex` differs and (`mat` differs or the roles differ)", with the later op in front. Different ops with the same material and the same role are not a boundary.
- The docs say the AO darkening "fades with distance" but give no curve. This slice names the fade `max(1, steps - (d - 1))`, so a 1-step crease stays visible at distance 2 and a deeper crease gets lighter outward.
- The AO crease spreads only inside the same back op, so it does not leak into a third part.
- Auto-shaded pixels (stored step `-1`) use the ramp step of the colour they show, so rim and shaded pixels darken along their own ramp.
- `applyFinishSelOutAo` is a pure helper for the later `finish` block shape; it reads no recipe and changes no v1 output.
- `step-size` is `259` counted lines (`+258 -1`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/sel-out.ts` | new | 137 | `01586bc7cba9ed7217c63c162905e8b63fff7692` |
| `src/art/index.ts` | update | 15 | `ddbd636f46c5a6bf5cf4ec394ace17b3b38a0e65` |
| `tests/FLOOR` | update | 1 | `eeda1003324b0b4f81e476a28ae6e5afd6b5673a` |
| `tests/art/a1-1h-sel-out.test.ts` | new | 119 | `cbcd69c18f55101c4d9786d811868805a14e71ce` |

**Done means:**
- `bash scripts/step-size.sh 6d03acd70ffdcd1f6c089a2ffad83a49a84f0915` <= `350` target, hard cap `400` (trial `259` changed lines, `+258 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1664 pass / 0 fail`, `FLOOR 1664`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a1-1h-sel-out.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a1-1f-ref-palette.test.ts tests/art/a1-1e-shade-modes.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 6/6 permanent pins unchanged; `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` show no diff.
- Branch `step/a1-1h-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `7364f306` on `6d03acd7`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index ae305e6..ddbd636 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -12,3 +12,4 @@ export { READABILITY_DEFAULTS, gateReadability1x, type ReadPart, type ReadReason
 export { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bayer4At, bayerStep, bayerThreshold, textureOffset, type ShadePassOptions, type ShadePixels, type ShadeRect, type ShadeWrap, type StepOffset, type TextureKind, type TextureOptions } from "./shade-modes.ts";
 export { REF_PALETTE_DEFAULTS, deltaE76, downscaleRef, extractRefPalette, guideMask, labToRgb, medianCutLab, rgbToLab, sha256Hex, type Downscaled, type Lab, type PaletteExtract, type RefPixels, type RefRamp, type RefUnderlay } from "./ref-palette.ts";
 export { DEBUG_PANEL_DEFAULTS, canonicalJson, debugPanels, mulberry32, opColour, panelLintOverlay, panelOnionFoot, panelOpId, panelSilhouette, panelStageZoom, panelValueCheck, pickVariant, recipeCanonicalHash, rollVariants, variantSeed, type DebugPanel, type MarkPixel, type OnionFrames, type OpIdMap, type PanelId, type PanelPixels, type RollResult, type VariantCandidate, type VariantPick } from "./debug-panels.ts";
+export { SEL_OUT_DEFAULTS, applyContactAo, applyFinishSelOutAo, applySelOut, type AoOptions, type FinishOptions, type SelOutGrid, type SelOutOptions, type SelOutResult, type SelOutRoles } from "./sel-out.ts";
diff --git a/src/art/sel-out.ts b/src/art/sel-out.ts
new file mode 100644
index 0000000..01586bc
--- /dev/null
+++ b/src/art/sel-out.ts
@@ -0,0 +1,137 @@
+import { clamp } from "./blocks.ts";
+import { PALETTE, ramp, type Rgb } from "./palette.ts";
+import { NO_OP } from "./recipe-inspect.ts";
+import { RECIPE_MAX_DIM } from "./recipe-validate.ts";
+
+/** Internal selective outlining (sel-out) and contact AO creases (A1-1h, EA architecture section 4.4). Pure pre-outline passes on the material grid, the pre-outline RGBA and the op-ID attribution. Recipe wiring waits for the v2 finish block (A2-1c). */
+export type SelOutGrid = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly opIndex: ArrayLike<number> };
+/** Optional per-op part roles, indexed by op index (OpMeta.role). Absent or missing entries read as "none". */
+export type SelOutRoles = readonly (string | undefined)[];
+export type SelOutOptions = { readonly steps?: number; readonly roles?: SelOutRoles };
+export type AoOptions = { readonly radius?: number; readonly steps?: number; readonly roles?: SelOutRoles };
+export type FinishOptions = { readonly selout?: boolean; readonly ao?: boolean | { readonly radius?: number } };
+export type SelOutResult = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly step: number[]; readonly seloutPixels: number; readonly aoPixels: number };
+/** Named defaults (Law 12), the EA section 4.4 values. AO fade: a back-part pixel at 4-connected distance d from the front part drops max(1, aoSteps - (d - 1)) steps, so radius 2 with 1 step darkens both rings by 1, and 2 steps darkens ring 1 by 2 and ring 2 by 1. */
+export const SEL_OUT_DEFAULTS = {
+  seloutSteps: 1, aoSteps: 1, aoRadius: 1, aoMaxRadius: 2, aoMinRadius: 0, minSteps: 0, maxSteps: 8,
+  darkStep: 0, autoStep: -1, roleNone: "none", maxSide: RECIPE_MAX_DIM,
+} as const;
+const D = SEL_OUT_DEFAULTS, ZERO = 0, ONE = 1, NONE = 0, SEL = 1, AO = 2, STRIDE = 4, ALPHA = 3, OFF = false;
+const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
+const NO_MAT = null;
+const NO_AO = false;
+const NO_RGB: Rgb = [ZERO, ZERO, ZERO], NO_COLOURS: readonly Rgb[] = [];
+const num = (a: ArrayLike<number>, i: number): number => a[i] ?? NO_OP;
+const byte = (a: Uint8Array, i: number): number => a[i] ?? ZERO;
+const usable = (g: SelOutGrid): boolean => Number.isInteger(g.w) && Number.isInteger(g.h) && g.w > ZERO && g.h > ZERO && g.w <= D.maxSide && g.h <= D.maxSide && g.rgba.length >= g.w * g.h * STRIDE && g.mat.length >= g.w * g.h && g.step.length >= g.w * g.h && g.opIndex.length >= g.w * g.h;
+const whole = (v: number | undefined, fallback: number): number => (v !== undefined && Number.isFinite(v) ? Math.floor(v) : fallback);
+const roleOf = (roles: SelOutRoles | undefined, op: number): string => roles?.[op] ?? D.roleNone;
+const known = (m: string | null): m is string => m !== NO_MAT && Object.hasOwn(PALETTE.ramps, m);
+const authored = (g: SelOutGrid, p: number): boolean => known(g.mat[p] ?? NO_MAT) && num(g.opIndex, p) !== NO_OP && byte(g.rgba, p * STRIDE + ALPHA) > ZERO;
+/** Locked step when the grid stores one, else the ramp step whose colour the pre-outline pixel shows (auto shade and rim). -1 when the colour is on no step of its ramp. */
+function stepShown(g: SelOutGrid, p: number): number {
+  const stored = g.step[p] ?? D.autoStep;
+  if (stored >= ZERO) {
+    return stored;
+  }
+  const m = g.mat[p] ?? NO_MAT, colours = m === NO_MAT ? NO_COLOURS : ramp(m), i = p * STRIDE;
+  return colours.findIndex((c) => c[0] === byte(g.rgba, i) && c[1] === byte(g.rgba, i + ONE) && c[2] === byte(g.rgba, i + 2));
+}
+function frontOf(g: SelOutGrid, p: number, q: number, roles: SelOutRoles | undefined): boolean {
+  if (!authored(g, q)) {
+    return false;
+  }
+  const a = num(g.opIndex, p), b = num(g.opIndex, q);
+  return b > a && (g.mat[q] !== g.mat[p] || roleOf(roles, b) !== roleOf(roles, a));
+}
+function eachNeighbour(g: SelOutGrid, p: number, visit: (q: number) => void): void {
+  const x = p % g.w, y = Math.floor(p / g.w);
+  for (const [dx, dy] of DIRS) {
+    const nx = x + dx, ny = y + dy;
+    if (nx >= ZERO && ny >= ZERO && nx < g.w && ny < g.h) {
+      visit(ny * g.w + nx);
+    }
+  }
+}
+/** Distance (1..radius) from each back-part pixel to the nearest front part across an internal boundary, spread 4-connected inside the same back op. 0 = not in a crease. */
+function creaseDistance(g: SelOutGrid, roles: SelOutRoles | undefined, radius: number): Uint8Array {
+  const n = g.w * g.h, dist = new Uint8Array(n), queue: number[] = [];
+  for (let p = ZERO; p < n; p++) {
+    if (!authored(g, p)) {
+      continue;
+    }
+    eachNeighbour(g, p, (q) => {
+      if (frontOf(g, p, q, roles)) {
+        dist[p] = ONE;
+      }
+    });
+    if (dist[p] === ONE) {
+      queue.push(p);
+    }
+  }
+  for (let head = ZERO; head < queue.length; head++) {
+    const p = queue[head] ?? ZERO, d = dist[p] ?? NONE;
+    if (d >= radius) {
+      continue;
+    }
+    eachNeighbour(g, p, (q) => {
+      if (authored(g, q) && (dist[q] ?? NONE) === NONE && num(g.opIndex, q) === num(g.opIndex, p)) {
+        dist[q] = d + ONE;
+        queue.push(q);
+      }
+    });
+  }
+  return dist;
+}
+const aoDrop = (d: number, steps: number): number => (d <= ZERO ? NONE : Math.max(ONE, steps - (d - ONE)));
+function run(g: SelOutGrid, mode: number, selSteps: number, aoSteps: number, radius: number, roles: SelOutRoles | undefined): SelOutResult {
+  if (!usable(g)) {
+    return { w: ZERO, h: ZERO, rgba: new Uint8Array(ZERO), step: [], seloutPixels: NONE, aoPixels: NONE };
+  }
+  const n = g.w * g.h, rgba = g.rgba.slice(ZERO, n * STRIDE), step = Array.from({ length: n }, (_, i) => g.step[i] ?? D.autoStep);
+  const dist = (mode & AO) !== NONE && radius > ZERO ? creaseDistance(g, roles, radius) : new Uint8Array(n);
+  let seloutPixels = NONE, aoPixels = NONE;
+  for (let p = ZERO; p < n; p++) {
+    if (!authored(g, p)) {
+      continue;
+    }
+    let sel = false;
+    if ((mode & SEL) !== NONE) {
+      eachNeighbour(g, p, (q) => {
+        sel = sel || frontOf(g, p, q, roles);
+      });
+    }
+    const a = aoDrop(dist[p] ?? NONE, aoSteps), s = sel ? selSteps : NONE;
+    if (s > NONE) {
+      seloutPixels++;
+    }
+    if (a > NONE) {
+      aoPixels++;
+    }
+    if (s + a === NONE) {
+      continue;
+    }
+    const cur = stepShown(g, p), m = g.mat[p] ?? NO_MAT, colours = m === NO_MAT ? NO_COLOURS : ramp(m);
+    if (cur < ZERO) {
+      continue;
+    }
+    const next = clamp(cur - s - a, D.darkStep, colours.length - ONE), c: Rgb = colours[next] ?? NO_RGB;
+    step[p] = next;
+    rgba.set([c[ZERO], c[ONE], c[2]], p * STRIDE);
+  }
+  return { w: g.w, h: g.h, rgba, step, seloutPixels, aoPixels };
+}
+/** Sel-out: every back-part pixel that 4-touches a later op of a different material or role moves down steps ramp steps (default 1). Returns new buffers; the input is never mutated. */
+export function applySelOut(g: SelOutGrid, opts?: SelOutOptions): SelOutResult {
+  return run(g, SEL, clamp(whole(opts?.steps, D.seloutSteps), D.minSteps, D.maxSteps), D.aoSteps, D.aoMinRadius, opts?.roles);
+}
+/** Contact AO: back-part pixels within radius (default 1, clamped to 0..2) of a front part drop steps (default 1) at distance 1 and max(1, steps - 1) at distance 2. */
+export function applyContactAo(g: SelOutGrid, opts?: AoOptions): SelOutResult {
+  return run(g, AO, D.minSteps, clamp(whole(opts?.steps, D.aoSteps), D.minSteps, D.maxSteps), clamp(whole(opts?.radius, D.aoRadius), D.aoMinRadius, D.aoMaxRadius), opts?.roles);
+}
+/** Finish order sel-out then AO, from a v2 finish block shape. Absent selout and absent ao mean off, so the pixels come back unchanged. */
+export function applyFinishSelOutAo(g: SelOutGrid, finish: FinishOptions | undefined, roles?: SelOutRoles): SelOutResult {
+  const sel = finish?.selout ?? OFF, ao = finish?.ao ?? NO_AO, mode = (sel ? SEL : NONE) | (ao !== NO_AO ? AO : NONE);
+  const radius = typeof ao === "object" ? ao.radius : undefined;
+  return run(g, mode, D.seloutSteps, D.aoSteps, clamp(whole(radius, D.aoRadius), D.aoMinRadius, D.aoMaxRadius), roles);
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index df05bdc..eeda100 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1659
+1664
diff --git a/tests/art/a1-1h-sel-out.test.ts b/tests/art/a1-1h-sel-out.test.ts
new file mode 100644
index 0000000..cbcd69c
--- /dev/null
+++ b/tests/art/a1-1h-sel-out.test.ts
@@ -0,0 +1,119 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { NO_OP, SEL_OUT_DEFAULTS, applyContactAo, applyFinishSelOutAo, applySelOut, bakeRecipe, bakeRecipeInspect, ramp, type ArtRecipe, type SelOutGrid } from "../../src/art/index.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const MOSS = JSON.parse(readFileSync(root + "data/recipes/moss-crate@1.json", "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const STRIDE = 4, ALPHA = 3, OPAQUE = 255, ZERO = 0, ONE = 1, AUTO = -1;
+const NO_RGB: readonly number[] = [], NO_CELL: Cell = { mat: null, step: ZERO, op: NO_OP };
+type Cell = { mat: string | null; step: number; op: number; role?: string };
+type Made = { g: SelOutGrid; roles: (string | undefined)[] };
+type ShadeRow = readonly (readonly number[] | undefined)[];
+const fill = (mat: string, step: number, op: number): Cell => ({ mat, step, op });
+/** Builds a pre-outline grid from rows of cells. A locked step paints its ramp colour; step -1 paints the colour given in shade. */
+function grid(rows: readonly (readonly Cell[])[], shade?: readonly ShadeRow[]): Made {
+  const h = rows.length, w = rows[ZERO]?.length ?? ZERO, n = w * h;
+  const rgba = new Uint8Array(n * STRIDE), mat: (string | null)[] = [], step: number[] = [], opIndex = new Int16Array(n), roles: (string | undefined)[] = [];
+  for (let p = ZERO; p < n; p++) {
+    const c = rows[Math.floor(p / w)]?.[p % w] ?? NO_CELL;
+    mat.push(c.mat);
+    step.push(c.step);
+    opIndex[p] = c.op;
+    if (c.mat === null) {
+      continue;
+    }
+    const col = c.step >= ZERO ? ramp(c.mat)[c.step] ?? NO_RGB : shade?.[Math.floor(p / w)]?.[p % w] ?? NO_RGB;
+    rgba.set([col[ZERO] ?? ZERO, col[ONE] ?? ZERO, col[2] ?? ZERO, OPAQUE], p * STRIDE);
+    if (c.role !== undefined) {
+      roles[c.op] = c.role;
+    }
+  }
+  return { g: { w, h, rgba, mat, step, opIndex }, roles };
+}
+const colourAt = (rgba: Uint8Array, w: number, x: number, y: number): string => [...rgba.slice((y * w + x) * STRIDE, (y * w + x) * STRIDE + ALPHA)].join(",");
+const stepColour = (m: string, s: number): string => (ramp(m)[s] ?? NO_RGB).join(",");
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+test("A1-1h moss-crate bakes unchanged and the sel-out defaults match the architecture", () => {
+  for (const tile of [32, 48]) {
+    const plain = bakeRecipe(MOSS, undefined, 11, tile), seen = bakeRecipeInspect(MOSS, undefined, 11, tile);
+    assert.ok(plain.ok);
+    assert.ok(seen.ok);
+    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
+  }
+  const moss = bakeRecipe(MOSS, undefined, 11, 32);
+  assert.ok(moss.ok);
+  assert.equal(sha(moss.baked.rgba), MOSS_SHA);
+  assert.equal(SEL_OUT_DEFAULTS.seloutSteps, ONE);
+  assert.equal(SEL_OUT_DEFAULTS.aoSteps, ONE);
+  assert.equal(SEL_OUT_DEFAULTS.aoRadius, ONE);
+  assert.equal(SEL_OUT_DEFAULTS.aoMaxRadius, 2);
+});
+test("A1-1h sel-out darkens only the back part's touching pixel by exactly one ramp step", () => {
+  const B = (s: number): Cell => fill("crate", s, ZERO), F = (s: number): Cell => fill("iron", s, ONE);
+  const made = grid([[B(4), B(4), B(3), F(2), F(2)], [B(4), B(4), B(ZERO), F(2), F(2)], [B(4), B(4), B(4), B(4), B(4)]]);
+  const before = made.g.rgba.slice(), out = applySelOut(made.g);
+  assert.deepEqual(made.g.rgba, before);
+  assert.equal(out.seloutPixels, 4);
+  assert.equal(colourAt(out.rgba, 5, 2, ZERO), stepColour("crate", 2));
+  assert.equal(colourAt(out.rgba, 5, 2, ONE), stepColour("crate", ZERO));
+  assert.equal(colourAt(out.rgba, 5, 3, ZERO), stepColour("iron", 2));
+  assert.equal(colourAt(out.rgba, 5, ONE, ZERO), stepColour("crate", 4));
+  assert.equal(colourAt(out.rgba, 5, ZERO, 2), stepColour("crate", 4));
+  assert.deepEqual(out.step, [4, 4, 2, 2, 2, 4, 4, ZERO, 2, 2, 4, 4, 4, 3, 3]);
+  assert.notEqual(colourAt(out.rgba, 5, 2, ONE), "0,0,0");
+  const two = applySelOut(made.g, { steps: 2 });
+  assert.equal(colourAt(two.rgba, 5, 2, ZERO), stepColour("crate", ONE));
+});
+test("A1-1h same-material neighbours of different ops stay untouched unless the roles differ", () => {
+  const made = grid([[fill("crate", 4, ZERO), fill("crate", 3, ONE), fill("leaf", 5, 2)]]);
+  const same = applySelOut(made.g);
+  assert.equal(same.seloutPixels, ONE);
+  assert.equal(colourAt(same.rgba, 3, ZERO, ZERO), stepColour("crate", 4));
+  assert.equal(colourAt(same.rgba, 3, ONE, ZERO), stepColour("crate", 2));
+  const roles = grid([[{ ...fill("crate", 4, ZERO), role: "body" }, { ...fill("crate", 3, ONE), role: "trim" }, fill("leaf", 5, 2)]]);
+  const diff = applySelOut(roles.g, { roles: roles.roles });
+  assert.equal(diff.seloutPixels, 2);
+  assert.equal(colourAt(diff.rgba, 3, ZERO, ZERO), stepColour("crate", 3));
+  const noRoles = applySelOut(roles.g);
+  assert.equal(noRoles.seloutPixels, ONE);
+});
+test("A1-1h contact AO fades with distance and clamps the radius to 0..2", () => {
+  const B = (): Cell => fill("crate", 4, ZERO), F = (): Cell => fill("iron", 2, ONE);
+  const made = grid([[B(), B(), B(), B(), F(), F()]]);
+  const r1 = applyContactAo(made.g);
+  assert.deepEqual(r1.step, [4, 4, 4, 3, 2, 2]);
+  assert.equal(r1.aoPixels, ONE);
+  const r2 = applyContactAo(made.g, { radius: 2 });
+  assert.deepEqual(r2.step, [4, 4, 3, 3, 2, 2]);
+  const deep = applyContactAo(made.g, { radius: 2, steps: 2 });
+  assert.deepEqual(deep.step, [4, 4, 3, 2, 2, 2]);
+  assert.deepEqual(applyContactAo(made.g, { radius: 9, steps: 2 }).step, deep.step);
+  assert.deepEqual(applyContactAo(made.g, { radius: ZERO }).step, [4, 4, 4, 4, 2, 2]);
+  assert.deepEqual(applyContactAo(made.g, { radius: -3 }).step, [4, 4, 4, 4, 2, 2]);
+  assert.equal(colourAt(r2.rgba, 6, 2, ZERO), stepColour("crate", 3));
+});
+test("A1-1h outer outline, clear pixels and auto-shaded pixels behave, and bad inputs give an empty result", () => {
+  const O: Cell = { mat: null, step: ZERO, op: NO_OP };
+  const made = grid([[O, fill("crate", 3, ZERO), fill("iron", 2, ONE), O], [O, { mat: "crate", step: AUTO, op: ZERO }, fill("iron", 2, ONE), O]], [[], [undefined, stepColour("crate", 4).split(",").map(Number)]]);
+  const out = applySelOut(made.g);
+  assert.equal(colourAt(out.rgba, 4, ZERO, ZERO), "0,0,0");
+  assert.equal(out.rgba[ALPHA], ZERO);
+  assert.equal(colourAt(out.rgba, 4, ONE, ZERO), stepColour("crate", 2));
+  assert.equal(colourAt(out.rgba, 4, ONE, ONE), stepColour("crate", 3));
+  assert.equal(out.step[5], 3);
+  const both = applyFinishSelOutAo(made.g, { selout: true, ao: { radius: 2 } });
+  assert.equal(colourAt(both.rgba, 4, ONE, ONE), stepColour("crate", 2));
+  const off = applyFinishSelOutAo(made.g, undefined);
+  assert.deepEqual(off.rgba, made.g.rgba);
+  assert.deepEqual(applyFinishSelOutAo(made.g, {}).rgba, made.g.rgba);
+  assert.deepEqual(applyFinishSelOutAo(made.g, { selout: true }).rgba, out.rgba);
+  for (const bad of [{ ...made.g, w: ZERO }, { ...made.g, w: 257 }, { ...made.g, h: 1.5 }, { ...made.g, rgba: new Uint8Array(2) }, { ...made.g, opIndex: new Int16Array(1) }]) {
+    const e = applySelOut(bad);
+    assert.equal(e.w, ZERO);
+    assert.equal(e.rgba.length, ZERO);
+  }
+  assert.deepEqual(applySelOut(made.g).rgba, out.rgba);
+});
```
