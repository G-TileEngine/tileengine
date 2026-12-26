# Step A1-1c r1: Art Health Lint II

- **Step id:** `step-a1-1c` (Phase 1c.1 Wave 1 Step `A1-1c r1`, Art Health lint II, ChatA only)
- **Branch:** `step/a1-1c-r1-chatA`
- **Hand-back:** `handback/step-a1-1c/r1/HANDBACK.md`
- **Base:** `origin/main` `5955478f54ba1668cee043d7e34f7076a17360ef` (`FLOOR 1632`), or the docs-only commit that added `docs/maker/steps/step-a1-1c.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a1-1c.md`)

## Goal

Implement Phase 1c.1 Wave 1 Step `A1-1c` from `docs/maker/master-plan-2026-12-23.md` (1c.1, 1c.3 and §2.3): Art Health lint II, a pure `src/art/` check over baked pixels and the `A1-1a` op-ID attribution, extending `A1-1b`'s lint I. It reports too many colours, flat luminance, one oversized bright cluster, a merged eye bar, and coverage outside its bounds, and adds a unified entry point that runs lint I and lint II together. Bump `tests/FLOOR` from `1632` to `1639`.

### 1. Pure module `src/art/art-health-2.ts` (exported from `src/art/index.ts`; `src/art/art-health.ts` untouched)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- Types:
  - `ArtHealth2Code = "paletteCount" | "lumaContrast" | "hotCore" | "eyeBar" | "coverageBounds"`
  - `ArtHealthAnyFinding`: the `A1-1b` finding shape with `code` widened to `ArtHealthCode | ArtHealth2Code`, so lint I findings pass through unchanged.
  - `ArtHealth2Metrics = { opaquePixels, paletteColors, lumaSpread, hotCorePixels, hotCoreShare, canvasCoverage, eyeBarRuns }`
  - `ArtHealth2Report = { ok, width, height, findings, metrics }`
  - `ArtHealth2Options = { checkEyeBar?, checkCoverage?, maxPaletteColors?, minLumaSpread?, hotCoreMinLuma?, maxHotCoreShare?, eyeBarMaxLuma?, eyeBarMinRun?, eyeBarMinRuns? }`
  - `ArtHealthAllOptions = ArtHealthOptions & ArtHealth2Options`, `ArtHealthAllReport` with metrics `ArtHealthMetrics & ArtHealth2Metrics`.
- `ART_HEALTH_2_DEFAULTS` names every threshold (Law 12): `maxPaletteColors = 16`, `minLumaSpread = 45`, `hotCoreMinLuma = 220`, `maxHotCoreShare = 0.25`, `eyeBarMaxLuma = 75`, `eyeBarMinRun = 4`, `eyeBarMinRuns = 2`, `eyeBarTopFrac = 0.15`, `eyeBarBottomFrac = 0.45`, `minCoverage = 0.04`, `maxCoverage = 0.85`, `maxReportPixels = 256` (Law 13 cap on each finding's pixel list), `checkEyeBar = false`, `checkCoverage = false`. Luminance reuses the `A1-1b` weights `0.2126`, `0.7152`, `0.0722`.
- `lintArtHealthII(pixels, attribution, opts?)` reads `{ w, h, rgba }` (a `BakedRecipe` fits) and an `OpAttribution`. Its `ok` is false when any finding is `warn` or `error`, as in lint I.
- `lintArtHealth(pixels, attribution, opts?)` runs `lintArtHealthI` then `lintArtHealthII`, lists Part I findings followed by Part II findings, merges both metric sets, and sets `ok` to `findings.every((f) => f.severity !== "error")`.
- Findings are advisory and never block save (Law 10). Attribution uses `opAt`; when the pixel itself is outline (`NO_OP`), the first authored 4-neighbour is used.

### 2. Part II diagnostics

1. **`paletteCount`** (`warn`): counts distinct opaque RGB colours (`alpha > 0`). Flags when the count exceeds `maxPaletteColors`. `opIndex` is the op that first introduced a colour beyond the limit (the colour-spilling op). `pixels` lists the first pixel of each spilling colour, capped at `maxReportPixels`. `value` is the colour count, `limit` is `maxPaletteColors`.
2. **`lumaContrast`** (`warn`): luminance spread `maxLuma - minLuma` across opaque pixels, with `L = 0.2126*R + 0.7152*G + 0.0722*B`. Flags when `opaquePixels > 0` and the spread is below `minLumaSpread`.
3. **`hotCore`** (`warn`, DSK §6 main cluster): finds the largest 4-connected cluster of bright opaque pixels (`L >= hotCoreMinLuma`) with an iterative stack over one `Uint8Array(w * h)` visited map (no recursion, Law 13). Flags when `mainClusterSize / opaquePixels > maxHotCoreShare`. `opIndex` is the dominant op of that cluster (ties go to the lower index). `pixels` lists the cluster, capped. Small scattered highlights pass even when all bright pixels together exceed 25%, because no single cluster is large.
4. **`eyeBar`** (`warn`, only when `checkEyeBar` is true, opt-in for character/unit sprites; DSK §6 at least 2 runs): scans rows in the head band `[floor(h * eyeBarTopFrac), ceil(h * eyeBarBottomFrac))` for horizontal runs of dark interior opaque pixels (`L <= eyeBarMaxLuma`; interior means all 4 neighbours are opaque, so the dark outer outline does not count as an eye run). A row flags when its widest dark run is at least `eyeBarMinRun` long and the row has fewer than `eyeBarMinRuns` separated dark runs. Two separated eyes pass; one merged bar flags. `opIndex` is the op of the first flagged bar.
5. **`coverageBounds`** (`warn`, only when `checkCoverage` is true): flags a non-empty sprite whose canvas coverage `opaquePixels / (w * h)` is below `minCoverage` (too sparse) or above `maxCoverage` (blocky/overfilled).

`eyeBar` and `coverageBounds` default off. `moss-crate` fills `99.2%` of its `19x27` canvas, so a default-on `coverageBounds` would fail the clean-recipe test, and `eyeBar` only applies to sprites with faces.

### 3. Tests and FLOOR (`tests/art/a1-1c-art-health-2.test.ts`, `tests/FLOOR`)

- 7 tests: (1) `moss-crate` via `bakeRecipeInspect` passes `lintArtHealthII` and unified `lintArtHealth` with no findings, and its pixels stay byte-identical to `bakeRecipe` with golden SHA-256 `5c8bbaec...`; (2) `paletteCount` passes 16 colours and flags 17 with the spilling `opIndex`; (3) `lumaContrast` passes a high-contrast sprite and flags a flat one; (4) `hotCore` passes a checkerboard of single bright sparkles whose total bright share exceeds 25% and flags one 4-connected bright block above 25% with its `opIndex`; (5) `eyeBar` stays off by default, passes two separated eye runs when enabled, and flags one merged dark bar with its `opIndex`; (6) `coverageBounds` stays off by default, passes a mid-coverage sprite when enabled, and flags sparse (`< 4%`) and overfilled (`> 85%`) sprites; (7) unified `lintArtHealth` reports `emptySprite` as an error with `ok` false, two runs match, a many-colour sprite reports at most `maxReportPixels` coordinates, and the merged findings list Part I before Part II.
- Update `tests/FLOOR` from `1632` to `1639`.

## Out of scope / do not touch

- Defer cleanly to `A1-1d` (1x readability gate), `A1-1e` (Bayer/textures), `A1-1f` (reference palette + underlay), `A1-1g` (debug panels + Roll 4), `A1-1h` (sel-out + AO), and `1c.3` (`M1`-`M8` macros + tightened `recipe-lint` v1).
- `src/art/art-health.ts` and `lintArtHealthI` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged; lint reports are never stored.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).

## Decisions

- Followed the locked `A1-1c r1` Part II list (`paletteCount`, `lumaContrast`, `hotCore`, `eyeBar`, `coverageBounds`) rather than the older architecture cut row that named `bgContrast`, `frameJitter`, `tileSeam` and a score. Those stay available for later lint slices.
- `coverageBounds` is opt-in (`checkCoverage`), like `A1-1b`'s `edgeClip` and `footRow`. `moss-crate` has canvas coverage `0.992`, above `maxCoverage 0.85`, so a default-on check would contradict the clean-recipe requirement.
- `eyeBar` is opt-in (`checkEyeBar`) because it applies to faces only, and it counts interior dark pixels only, so a dark outline on both sides of a head cannot add fake eye runs.
- `hotCore` measures the largest 4-connected bright cluster, not the total bright share (DSK §6 main cluster).
- Lint II `ok` follows lint I (false on any `warn`). The unified `lintArtHealth` `ok` is false only on an `error`, as the locked scope states.
- `step-size` is `348` counted lines (`+347 -1`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/art-health-2.ts` | new | 176 | `8c5257da174483cb1551f14b29acbecd1e4f6986` |
| `src/art/index.ts` | update | 10 | `970a77105c6ec68ce3c9fd26e12c7774072ec04b` |
| `tests/FLOOR` | update | 1 | `9c545476ff82f621d306b49d47ab03d8c52c806b` |
| `tests/art/a1-1c-art-health-2.test.ts` | new | 169 | `10129f10ba9c8cb1119d8ad006286e043aedf081` |

**Done means:**
- `bash scripts/step-size.sh 5955478f54ba1668cee043d7e34f7076a17360ef` <= `350` target, hard cap `400` (trial `348` changed lines, `+347 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1639 pass / 0 fail`, `FLOOR 1639`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 6/6 permanent pins unchanged; `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` show no diff.
- Branch `step/a1-1c-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `397a6ec3` on `5955478f`; full diff)

```diff
diff --git a/src/art/art-health-2.ts b/src/art/art-health-2.ts
new file mode 100644
index 0000000..8c5257d
--- /dev/null
+++ b/src/art/art-health-2.ts
@@ -0,0 +1,176 @@
+import { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthCode, type ArtHealthMetrics, type ArtHealthOptions, type ArtHealthPixel, type ArtHealthPixels, type ArtHealthSeverity } from "./art-health.ts";
+import { opAt, type OpAttribution } from "./recipe-inspect.ts";
+
+/** Art Health lint II (A1-1c). Pure over baked pixels plus the A1-1a op-ID attribution. */
+export type ArtHealth2Code = "paletteCount" | "lumaContrast" | "hotCore" | "eyeBar" | "coverageBounds";
+export type ArtHealthAnyFinding = { readonly code: ArtHealthCode | ArtHealth2Code; readonly severity: ArtHealthSeverity; readonly message: string; readonly opIndex?: number; readonly pixels?: readonly ArtHealthPixel[]; readonly value?: number; readonly limit?: number };
+export type ArtHealth2Metrics = { readonly opaquePixels: number; readonly paletteColors: number; readonly lumaSpread: number; readonly hotCorePixels: number; readonly hotCoreShare: number; readonly canvasCoverage: number; readonly eyeBarRuns: number };
+export type ArtHealth2Report = { readonly ok: boolean; readonly width: number; readonly height: number; readonly findings: readonly ArtHealthAnyFinding[]; readonly metrics: ArtHealth2Metrics };
+export type ArtHealth2Options = { readonly checkEyeBar?: boolean; readonly checkCoverage?: boolean; readonly maxPaletteColors?: number; readonly minLumaSpread?: number; readonly hotCoreMinLuma?: number; readonly maxHotCoreShare?: number; readonly eyeBarMaxLuma?: number; readonly eyeBarMinRun?: number; readonly eyeBarMinRuns?: number };
+export type ArtHealthAllOptions = ArtHealthOptions & ArtHealth2Options;
+export type ArtHealthAllReport = { readonly ok: boolean; readonly width: number; readonly height: number; readonly findings: readonly ArtHealthAnyFinding[]; readonly metrics: ArtHealthMetrics & ArtHealth2Metrics };
+
+/** Named defaults (Law 12). hotCore judges the largest 4-connected bright cluster (DSK §6 main cluster). eyeBar needs at least 2 separated dark runs in the head band (DSK §6). maxReportPixels caps each finding's pixel list (Law 13). */
+export const ART_HEALTH_2_DEFAULTS = {
+  maxPaletteColors: 16, minLumaSpread: 45, hotCoreMinLuma: 220, maxHotCoreShare: 0.25,
+  eyeBarMaxLuma: 75, eyeBarMinRun: 4, eyeBarMinRuns: 2, eyeBarTopFrac: 0.15, eyeBarBottomFrac: 0.45,
+  minCoverage: 0.04, maxCoverage: 0.85, maxReportPixels: 256, checkEyeBar: false, checkCoverage: false,
+} as const;
+
+const STRIDE = 4, ALPHA = 3, ZERO = 0, ONE = 1, SEEN = 1, NONE = -1;
+const N4: readonly number[] = [0, -1, -1, 0, 1, 0, 0, 1];
+const byteAt = (b: Uint8Array, i: number): number => b[i] ?? ZERO;
+const opaqueAt = (px: ArtHealthPixels, x: number, y: number): boolean => x >= ZERO && y >= ZERO && x < px.w && y < px.h && byteAt(px.rgba, (y * px.w + x) * STRIDE + ALPHA) > ZERO;
+const lumaAt = (px: ArtHealthPixels, x: number, y: number): number => {
+  const i = (y * px.w + x) * STRIDE;
+  return ART_HEALTH_DEFAULTS.lumaR * byteAt(px.rgba, i) + ART_HEALTH_DEFAULTS.lumaG * byteAt(px.rgba, i + ONE) + ART_HEALTH_DEFAULTS.lumaB * byteAt(px.rgba, i + ONE + ONE);
+};
+const colourAt = (px: ArtHealthPixels, x: number, y: number): number => {
+  const i = (y * px.w + x) * STRIDE;
+  return (byteAt(px.rgba, i) << 16) | (byteAt(px.rgba, i + ONE) << 8) | byteAt(px.rgba, i + ONE + ONE);
+};
+const brightAt = (px: ArtHealthPixels, x: number, y: number, min: number): boolean => opaqueAt(px, x, y) && lumaAt(px, x, y) >= min;
+/** Owning op index, or the first authored 4-neighbour when the pixel itself is outline, else NONE. */
+function ownerNear(attr: OpAttribution, x: number, y: number): number {
+  const own = opAt(attr, x, y);
+  if (own !== null) return own.index;
+  for (let k = ZERO; k < N4.length; k += 2) {
+    const near = opAt(attr, x + (N4[k] ?? ZERO), y + (N4[k + ONE] ?? ZERO));
+    if (near !== null) return near.index;
+  }
+  return NONE;
+}
+const interior = (px: ArtHealthPixels, x: number, y: number): boolean => opaqueAt(px, x - ONE, y) && opaqueAt(px, x + ONE, y) && opaqueAt(px, x, y - ONE) && opaqueAt(px, x, y + ONE);
+function warn(code: ArtHealth2Code, message: string, op: number, pixels: readonly ArtHealthPixel[], value: number, limit: number): ArtHealthAnyFinding {
+  const list = pixels.slice(ZERO, ART_HEALTH_2_DEFAULTS.maxReportPixels);
+  const base: ArtHealthAnyFinding = { code, severity: "warn", message, pixels: list, value, limit };
+  return op === NONE ? base : { ...base, opIndex: op };
+}
+
+type Scan2 = { opaque: number; colours: Set<number>; spill: ArtHealthPixel[]; spillOp: number; min: number; max: number; core: ArtHealthPixel[]; coreOp: number; runs: number; bars: ArtHealthPixel[]; barOp: number };
+
+function scanColours(px: ArtHealthPixels, attr: OpAttribution, maxColours: number, out: Scan2): void {
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (!opaqueAt(px, x, y)) continue;
+      out.opaque += ONE;
+      const colour = colourAt(px, x, y);
+      if (!out.colours.has(colour) && out.colours.size >= maxColours) {
+        out.spill.push({ x, y });
+        if (out.spillOp === NONE) {
+          out.spillOp = ownerNear(attr, x, y);
+        }
+      }
+      out.colours.add(colour);
+      const luma = lumaAt(px, x, y);
+      out.min = Math.min(out.min, luma);
+      out.max = Math.max(out.max, luma);
+    }
+  }
+}
+
+/** Largest 4-connected cluster of bright opaque pixels. Iterative stack over one visited map (Law 13). */
+function scanHotCore(px: ArtHealthPixels, attr: OpAttribution, hotLuma: number, out: Scan2): void {
+  const visited = new Uint8Array(px.w * px.h), stack: number[] = [], votes = new Map<number, number>();
+  for (let start = ZERO; start < visited.length; start++) {
+    if (visited[start] === SEEN || !brightAt(px, start % px.w, Math.floor(start / px.w), hotLuma)) continue;
+    const cluster: ArtHealthPixel[] = [];
+    votes.clear();
+    stack.push(start);
+    visited[start] = SEEN;
+    while (stack.length > ZERO) {
+      const i = stack.pop() ?? start, x = i % px.w, y = Math.floor(i / px.w), owner = ownerNear(attr, x, y);
+      cluster.push({ x, y });
+      if (owner !== NONE) {
+        votes.set(owner, (votes.get(owner) ?? ZERO) + ONE);
+      }
+      for (let k = ZERO; k < N4.length; k += 2) {
+        const nx = x + (N4[k] ?? ZERO), ny = y + (N4[k + ONE] ?? ZERO), ni = ny * px.w + nx;
+        if (!brightAt(px, nx, ny, hotLuma) || visited[ni] === SEEN) continue;
+        visited[ni] = SEEN;
+        stack.push(ni);
+      }
+    }
+    if (cluster.length <= out.core.length) continue;
+    out.core = cluster;
+    out.coreOp = dominant(votes);
+  }
+}
+function dominant(votes: ReadonlyMap<number, number>): number {
+  let best = NONE, bestCount = ZERO;
+  for (const [op, count] of votes) {
+    if (count > bestCount || (count === bestCount && op < best)) {
+      best = op;
+      bestCount = count;
+    }
+  }
+  return best;
+}
+
+/** Head-band rows: dark interior runs. A row flags when it holds a wide dark run and fewer than eyeBarMinRuns separated dark runs. */
+function scanEyeBar(px: ArtHealthPixels, attr: OpAttribution, opts: ArtHealth2Options | undefined, out: Scan2): void {
+  const eyeLuma = opts?.eyeBarMaxLuma ?? ART_HEALTH_2_DEFAULTS.eyeBarMaxLuma, minRun = opts?.eyeBarMinRun ?? ART_HEALTH_2_DEFAULTS.eyeBarMinRun, minRuns = opts?.eyeBarMinRuns ?? ART_HEALTH_2_DEFAULTS.eyeBarMinRuns;
+  const top = Math.floor(px.h * ART_HEALTH_2_DEFAULTS.eyeBarTopFrac), bottom = Math.min(px.h, Math.ceil(px.h * ART_HEALTH_2_DEFAULTS.eyeBarBottomFrac));
+  for (let y = top; y < bottom; y++) {
+    let runs = ZERO, len = ZERO, widest = ZERO, widestAt = ZERO;
+    for (let x = ZERO; x <= px.w; x++) {
+      if (x < px.w && interior(px, x, y) && lumaAt(px, x, y) <= eyeLuma) {
+        if (len === ZERO) {
+          runs += ONE;
+        }
+        len += ONE;
+        continue;
+      }
+      if (len > widest) {
+        widest = len;
+        widestAt = x - len;
+      }
+      len = ZERO;
+    }
+    out.runs = Math.max(out.runs, runs);
+    if (widest < minRun || runs >= minRuns) continue;
+    for (let x = widestAt; x < widestAt + widest; x++) out.bars.push({ x, y });
+    if (out.barOp === NONE) {
+      out.barOp = ownerNear(attr, widestAt, y);
+    }
+  }
+}
+
+/** Art Health lint II. Findings are advisory (Law 10). eyeBar and coverageBounds stay off unless opted in, so a clean prop such as moss-crate passes. */
+export function lintArtHealthII(pixels: ArtHealthPixels, attribution: OpAttribution, opts?: ArtHealth2Options): ArtHealth2Report {
+  const maxColours = opts?.maxPaletteColors ?? ART_HEALTH_2_DEFAULTS.maxPaletteColors, minSpread = opts?.minLumaSpread ?? ART_HEALTH_2_DEFAULTS.minLumaSpread;
+  const hotShare = opts?.maxHotCoreShare ?? ART_HEALTH_2_DEFAULTS.maxHotCoreShare;
+  const out: Scan2 = { opaque: ZERO, colours: new Set(), spill: [], spillOp: NONE, min: Infinity, max: NONE, core: [], coreOp: NONE, runs: ZERO, bars: [], barOp: NONE };
+  scanColours(pixels, attribution, maxColours, out);
+  scanHotCore(pixels, attribution, opts?.hotCoreMinLuma ?? ART_HEALTH_2_DEFAULTS.hotCoreMinLuma, out);
+  if (opts?.checkEyeBar ?? ART_HEALTH_2_DEFAULTS.checkEyeBar) {
+    scanEyeBar(pixels, attribution, opts, out);
+  }
+  const area = pixels.w * pixels.h, coverage = area === ZERO ? ZERO : out.opaque / area;
+  const spread = out.opaque === ZERO ? ZERO : out.max - out.min, coreShare = out.opaque === ZERO ? ZERO : out.core.length / out.opaque;
+  const findings: ArtHealthAnyFinding[] = [];
+  if (out.colours.size > maxColours) {
+    findings.push(warn("paletteCount", "Sprite uses more distinct colours than the palette limit.", out.spillOp, out.spill, out.colours.size, maxColours));
+  }
+  if (out.opaque > ZERO && spread < minSpread) {
+    findings.push(warn("lumaContrast", "Sprite luminance spread is flat or muddy.", NONE, [], spread, minSpread));
+  }
+  if (coreShare > hotShare) {
+    findings.push(warn("hotCore", "One bright cluster covers too much of the sprite.", out.coreOp, out.core, coreShare, hotShare));
+  }
+  if (out.bars.length > ZERO) {
+    findings.push(warn("eyeBar", "Head band has one wide dark bar instead of separated eyes.", out.barOp, out.bars, out.runs, opts?.eyeBarMinRuns ?? ART_HEALTH_2_DEFAULTS.eyeBarMinRuns));
+  }
+  if ((opts?.checkCoverage ?? ART_HEALTH_2_DEFAULTS.checkCoverage) && out.opaque > ZERO && (coverage < ART_HEALTH_2_DEFAULTS.minCoverage || coverage > ART_HEALTH_2_DEFAULTS.maxCoverage)) {
+    findings.push(warn("coverageBounds", "Silhouette coverage is too sparse or overfilled.", NONE, [], coverage, coverage < ART_HEALTH_2_DEFAULTS.minCoverage ? ART_HEALTH_2_DEFAULTS.minCoverage : ART_HEALTH_2_DEFAULTS.maxCoverage));
+  }
+  const metrics: ArtHealth2Metrics = { opaquePixels: out.opaque, paletteColors: out.colours.size, lumaSpread: spread, hotCorePixels: out.core.length, hotCoreShare: coreShare, canvasCoverage: coverage, eyeBarRuns: out.runs };
+  return { ok: findings.every((f) => f.severity === "info"), width: pixels.w, height: pixels.h, findings, metrics };
+}
+
+/** Unified Art Health: Part I findings followed by Part II findings. ok is false only when a finding is an error. */
+export function lintArtHealth(pixels: ArtHealthPixels, attribution: OpAttribution, opts?: ArtHealthAllOptions): ArtHealthAllReport {
+  const one = lintArtHealthI(pixels, attribution, opts), two = lintArtHealthII(pixels, attribution, opts);
+  const findings: ArtHealthAnyFinding[] = [...one.findings, ...two.findings];
+  return { ok: findings.every((f) => f.severity !== "error"), width: pixels.w, height: pixels.h, findings, metrics: { ...one.metrics, ...two.metrics } };
+}
diff --git a/src/art/index.ts b/src/art/index.ts
index d847fac..970a771 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -7,3 +7,4 @@ export { bakeRecipe, canonicalParams, RECIPE_BASE_TILE_32, RECIPE_BASE_TILE_48,
 export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, type RecipeCache, type RecipeCacheStats } from "./recipe-cache.ts";
 export { bakeRecipeInspect, NO_OP, OP_ROLE_NONE, occludedOps, opAt, opSummary, type InspectResult, type OpAttribution, type OpBbox, type OpMeta } from "./recipe-inspect.ts";
 export { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthBox, type ArtHealthCode, type ArtHealthFinding, type ArtHealthMetrics, type ArtHealthOptions, type ArtHealthPixels, type ArtHealthPixel, type ArtHealthReport, type ArtHealthSeverity } from "./art-health.ts";
+export { ART_HEALTH_2_DEFAULTS, lintArtHealth, lintArtHealthII, type ArtHealth2Code, type ArtHealth2Metrics, type ArtHealth2Options, type ArtHealth2Report, type ArtHealthAllOptions, type ArtHealthAllReport, type ArtHealthAnyFinding } from "./art-health-2.ts";
diff --git a/tests/FLOOR b/tests/FLOOR
index a3845ee..9c54547 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1632
+1639
diff --git a/tests/art/a1-1c-art-health-2.test.ts b/tests/art/a1-1c-art-health-2.test.ts
new file mode 100644
index 0000000..10129f1
--- /dev/null
+++ b/tests/art/a1-1c-art-health-2.test.ts
@@ -0,0 +1,169 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { ART_HEALTH_2_DEFAULTS, bakeRecipe, bakeRecipeInspect, lintArtHealth, lintArtHealthII, type ArtRecipe, type OpAttribution } from "../../src/art/index.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const STRIDE = 4, ALPHA = 3, OPAQUE = 255, ZERO_VALUE = 0;
+type Px = { w: number; h: number; rgba: Uint8Array };
+const blank = (w: number, h: number): Px => ({ w, h, rgba: new Uint8Array(w * h * STRIDE) });
+const OPS: OpAttribution["ops"] = [0, 1, 2, 3, 4].map((i) => ({ id: i, index: i, op: "put" as const, mat: "leaf", role: "none" as const, paintedPixels: 1, visiblePixels: 1, bbox: null }));
+const attr = (w: number, h: number): OpAttribution => ({ w, h, opIndex: new Int16Array(w * h).fill(-1), ops: OPS });
+function paint(px: Px, x: number, y: number, r: number, g: number, b: number): void {
+  const i = (y * px.w + x) * STRIDE;
+  px.rgba[i] = r;
+  px.rgba[i + 1] = g;
+  px.rgba[i + 2] = b;
+  px.rgba[i + ALPHA] = OPAQUE;
+}
+function fill(px: Px, x0: number, y0: number, w: number, h: number, c: readonly [number, number, number]): void {
+  for (let y = y0; y < y0 + h; y++) {
+    for (let x = x0; x < x0 + w; x++) paint(px, x, y, c[0], c[1], c[2]);
+  }
+}
+const codes = (r: { findings: readonly { code: string }[] }): string[] => r.findings.map((f) => f.code);
+const MID: readonly [number, number, number] = [120, 110, 90], DARK: readonly [number, number, number] = [20, 18, 16], BRIGHT: readonly [number, number, number] = [250, 250, 245];
+test("A1-1c moss-crate passes lint II and unified lint with unchanged v1 golden pixels", () => {
+  const seen = bakeRecipeInspect(MOSS, undefined, 11, 32);
+  assert.ok(seen.ok);
+  const plain = bakeRecipe(MOSS, undefined, 11, 32);
+  assert.ok(plain.ok);
+  assert.equal(createHash("sha256").update(seen.baked.rgba).digest("hex"), MOSS_SHA);
+  assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
+  const two = lintArtHealthII(seen.baked, seen.attribution);
+  assert.equal(two.ok, true);
+  assert.deepEqual(two.findings, []);
+  const all = lintArtHealth(seen.baked, seen.attribution);
+  assert.equal(all.ok, true);
+  assert.deepEqual(all.findings, []);
+  assert.equal(ART_HEALTH_2_DEFAULTS.maxReportPixels, 256);
+  assert.equal(ART_HEALTH_2_DEFAULTS.eyeBarMinRuns, 2);
+});
+test("A1-1c paletteCount passes 16 colours and flags 17 with the spilling op", () => {
+  const px = blank(16, 16), a = attr(16, 16);
+  fill(px, 2, 2, 12, 12, MID);
+  for (let k = 0; k < 15; k++) {
+    paint(px, 2 + k % 12, 2 + Math.floor(k / 12), 10 + k * 12, 40, 200);
+    a.opIndex[(2 + Math.floor(k / 12)) * 16 + 2 + k % 12] = 1;
+  }
+  const pass = lintArtHealthII(px, a);
+  assert.equal(pass.metrics.paletteColors, 16);
+  assert.equal(codes(pass).includes("paletteCount"), false);
+  paint(px, 13, 13, 250, 5, 5);
+  a.opIndex[13 * 16 + 13] = 3;
+  const fail = lintArtHealthII(px, a);
+  const hit = fail.findings.find((f) => f.code === "paletteCount");
+  assert.ok(hit);
+  assert.equal(hit.opIndex, 3);
+  assert.equal(hit.value, 17);
+  assert.equal(fail.ok, false);
+});
+test("A1-1c lumaContrast passes a high-contrast sprite and flags a flat one", () => {
+  const px = blank(12, 12), a = attr(12, 12);
+  fill(px, 1, 1, 10, 10, DARK);
+  fill(px, 3, 3, 6, 6, BRIGHT);
+  const pass = lintArtHealthII(px, a);
+  assert.equal(codes(pass).includes("lumaContrast"), false);
+  assert.ok(pass.metrics.lumaSpread >= ART_HEALTH_2_DEFAULTS.minLumaSpread);
+  const flat = blank(12, 12);
+  fill(flat, 1, 1, 10, 10, MID);
+  fill(flat, 3, 3, 6, 6, [130, 118, 96]);
+  const fail = lintArtHealthII(flat, a);
+  const hit = fail.findings.find((f) => f.code === "lumaContrast");
+  assert.ok(hit);
+  assert.ok((hit.value ?? ZERO_VALUE) < ART_HEALTH_2_DEFAULTS.minLumaSpread);
+});
+test("A1-1c hotCore passes scattered sparkles and flags one large bright cluster", () => {
+  const px = blank(20, 20), a = attr(20, 20);
+  fill(px, 1, 1, 18, 18, MID);
+  let sparkles = 0;
+  for (let y = 2; y < 18; y++) {
+    for (let x = 2 + (y % 2); x < 18; x += 2) {
+      paint(px, x, y, BRIGHT[0], BRIGHT[1], BRIGHT[2]);
+      sparkles++;
+    }
+  }
+  const pass = lintArtHealthII(px, a);
+  assert.equal(codes(pass).includes("hotCore"), false);
+  assert.ok(sparkles / pass.metrics.opaquePixels > ART_HEALTH_2_DEFAULTS.maxHotCoreShare);
+  assert.equal(pass.metrics.hotCorePixels, 1);
+  const big = blank(20, 20);
+  fill(big, 1, 1, 18, 18, MID);
+  fill(big, 4, 4, 10, 10, BRIGHT);
+  for (let y = 4; y < 14; y++) {
+    for (let x = 4; x < 14; x++) a.opIndex[y * 20 + x] = 2;
+  }
+  const fail = lintArtHealthII(big, a);
+  const hit = fail.findings.find((f) => f.code === "hotCore");
+  assert.ok(hit);
+  assert.equal(hit.opIndex, 2);
+  assert.ok((hit.value ?? ZERO_VALUE) > ART_HEALTH_2_DEFAULTS.maxHotCoreShare);
+});
+test("A1-1c eyeBar is opt-in, passes two separated eyes, and flags one merged dark bar", () => {
+  const px = blank(20, 20), a = attr(20, 20);
+  fill(px, 2, 1, 16, 18, MID);
+  fill(px, 6, 6, 2, 1, DARK);
+  fill(px, 12, 6, 2, 1, DARK);
+  assert.equal(codes(lintArtHealthII(px, a)).includes("eyeBar"), false);
+  const eyes = lintArtHealthII(px, a, { checkEyeBar: true });
+  assert.equal(codes(eyes).includes("eyeBar"), false);
+  assert.equal(eyes.metrics.eyeBarRuns >= 2, true);
+  const bar = blank(20, 20);
+  fill(bar, 2, 1, 16, 18, MID);
+  fill(bar, 6, 6, 8, 1, DARK);
+  for (let x = 6; x < 14; x++) a.opIndex[6 * 20 + x] = 4;
+  const fail = lintArtHealthII(bar, a, { checkEyeBar: true });
+  const hit = fail.findings.find((f) => f.code === "eyeBar");
+  assert.ok(hit);
+  assert.equal(hit.opIndex, 4);
+  assert.equal(hit.value, 1);
+});
+test("A1-1c coverageBounds is opt-in and flags sparse and overfilled sprites", () => {
+  const a = attr(20, 20);
+  const sparse = blank(20, 20);
+  fill(sparse, 9, 9, 2, 2, MID);
+  assert.equal(codes(lintArtHealthII(sparse, a)).includes("coverageBounds"), false);
+  const s = lintArtHealthII(sparse, a, { checkCoverage: true });
+  assert.equal(codes(s).includes("coverageBounds"), true);
+  const full = blank(20, 20);
+  fill(full, 0, 0, 20, 20, MID);
+  fill(full, 0, 0, 20, 2, DARK);
+  const f = lintArtHealthII(full, a, { checkCoverage: true });
+  const hit = f.findings.find((x) => x.code === "coverageBounds");
+  assert.ok(hit);
+  assert.ok((hit.value ?? ZERO_VALUE) > ART_HEALTH_2_DEFAULTS.maxCoverage);
+  const mid = blank(20, 20);
+  fill(mid, 4, 4, 12, 12, MID);
+  fill(mid, 4, 4, 12, 2, DARK);
+  assert.equal(codes(lintArtHealthII(mid, a, { checkCoverage: true })).includes("coverageBounds"), false);
+});
+test("A1-1c unified lint merges Part I and Part II findings and caps reported pixels", () => {
+  const px = blank(60, 60), a = attr(60, 60);
+  const all = lintArtHealth(px, a);
+  assert.equal(all.ok, false);
+  assert.deepEqual(codes(all), ["emptySprite"]);
+  const many = blank(40, 40), b = attr(40, 40);
+  fill(many, 0, 0, 40, 40, MID);
+  let n = 0;
+  for (let y = 0; y < 40 && n < 300; y++) {
+    for (let x = 0; x < 40 && n < 300; x++) {
+      paint(many, x, y, n % 256, Math.floor(n / 256) * 40 + 3, (n * 7) % 256);
+      n++;
+    }
+  }
+  const one = lintArtHealthII(many, b);
+  const two = lintArtHealthII(many, b);
+  assert.deepEqual(one, two);
+  const hit = one.findings.find((f) => f.code === "paletteCount");
+  assert.ok(hit);
+  assert.equal(hit.pixels?.length, ART_HEALTH_2_DEFAULTS.maxReportPixels);
+  const merged = lintArtHealth(many, b);
+  const partOne = merged.findings.filter((f) => !one.findings.some((g) => g.code === f.code));
+  assert.deepEqual(merged.findings.slice(partOne.length).map((f) => f.code), one.findings.map((f) => f.code));
+  assert.equal(merged.ok, true);
+  assert.equal(merged.metrics.paletteColors, one.metrics.paletteColors);
+});
```
