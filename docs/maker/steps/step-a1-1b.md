# Step A1-1b r1: Art Health Lint I

- **Step id:** `step-a1-1b` (Phase 1c.1 Wave 1 Step `A1-1b r1`, Art Health lint I, ChatA only)
- **Branch:** `step/a1-1b-r1-chatA`
- **Hand-back:** `handback/step-a1-1b/r1/HANDBACK.md`
- **Base:** `origin/main` `fb7dea758824a8af53b0fde0957a93471812e58a` (`FLOOR 1624`), or the docs-only commit that added `docs/maker/steps/step-a1-1b.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a1-1b.md`)

## Goal

Implement Phase 1c.1 Wave 1 Step `A1-1b` from `docs/maker/master-plan-2026-12-23.md` (1c.1, 1c.3 and §2.3): Art Health lint I, a pure `src/art/` check over baked pixels and the `A1-1a` op-ID attribution. It reports empty sprites, fully covered ops, optional edge clips, optional foot-row drift, isolated specks, and washed-out outlines. Bump `tests/FLOOR` from `1624` to `1632`.

### 1. Pure module `src/art/art-health.ts` (exported from `src/art/index.ts`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- Types, kept open for `A1-1c` to add codes without changing signatures:
  - `ArtHealthSeverity = "info" | "warn" | "error"`
  - `ArtHealthCode = "emptySprite" | "occludedOp" | "edgeClip" | "footRow" | "orphanNoise" | "outlineTint"`
  - `ArtHealthFinding = { code, severity, message, opIndex?, pixels?, value?, limit? }` where `pixels` is a list of `{ x, y }`
  - `ArtHealthReport = { ok, width, height, findings, metrics }`
  - `metrics = { opaquePixels, silhouetteCoverage, bbox, occludedOpCount, orphanPixelCount }`. `bbox` is `{ minX, minY, maxX, maxY }` or `null`. `silhouetteCoverage` is opaque pixels divided by the bounding-box area (0 when empty).
- `ART_HEALTH_DEFAULTS` names every threshold (Law 12): `footRow32 = 26` (UX foot row `y=26`), `outlineMaxLuma = 60` (DSK `outlineTint` `L < 60`), `textureOps = ["dither", "noise", "texture", "speckle", "grain", "bayer"]`, `minCoverage = 0.35`, `maxCoverage = 0.95`, `maxReportPixels = 256` (Law 13 cap on each finding's pixel list), `outlineMaxBrightRatio = 0.4`, `checkEdgeClip = false`, `checkFootRow = false`, and the luminance weights `0.2126`, `0.7152`, `0.0722`.
- `lintArtHealthI(pixels, attribution, opts?)` reads `{ w, h, rgba }` (a `BakedRecipe` fits) and an `OpAttribution`. Options: `checkEdgeClip`, `checkFootRow`, `footRow`, `textureOps` (op indices or op kind names), `outlineMaxBrightRatio`.
- `ok` is false when any finding is `warn` or `error`. Findings are advisory and never block save (Law 10).

### 2. Part I diagnostics

1. **`emptySprite`** (`error`): 0 opaque pixels (alpha > 0).
2. **`occludedOp`** (`warn`): one finding per op from `occludedOps(attribution)`, that is `paintedPixels > 0` and `visiblePixels === 0`, with that `opIndex`. Ops that painted nothing are ignored.
3. **`edgeClip`** (`warn`, only when `checkEdgeClip` is true): opaque pixels on `x === 0`, `x === w - 1`, `y === 0`, or `y === h - 1`. `opIndex` is the owning op, or an authored 4-neighbour when the border pixel is outline.
4. **`footRow`** (`warn`, only when `checkFootRow` is true): lowest opaque row `bbox.maxY` differs from `footRow`, which defaults to `26`. The lowest opaque row includes the outline.
5. **`orphanNoise`** (`warn`): an authored opaque pixel (owned by an op) with no authored opaque pixel among its 8 neighbours. Outline pixels are opaque but unowned, so they do not join a speck to the body. Pixels whose op kind is in `textureOps`, or whose op index or kind is in the caller's `textureOps`, are excluded (DSK §6). The finding carries the first stray's `opIndex` and a pixel list capped at `maxReportPixels`. `orphanPixelCount` is the full count.
6. **`outlineTint`** (`warn`): silhouette boundary pixels are opaque pixels with at least one transparent or out-of-bounds 4-neighbour. Luminance is `L = 0.2126*R + 0.7152*G + 0.0722*B` on the 0..255 scale. If the share of boundary pixels with `L >= 60` is above `outlineMaxBrightRatio` (default `0.4`, the complement of DSK's dark share `>= 0.60`), warn. `opIndex` is the worst (brightest) boundary pixel's op, or an authored 4-neighbour when that pixel is outline.

`edgeClip` and `footRow` default off so the clean repo recipe `moss-crate` passes with no findings. `moss-crate` draws its outline on the canvas border.

### 3. Tests and FLOOR (`tests/art/a1-1b-art-health-1.test.ts`, `tests/FLOOR`)

- 8 tests: (1) `moss-crate` via `bakeRecipeInspect` passes with valid metrics, and its pixels stay byte-identical to `bakeRecipe` with golden SHA-256 `5c8bbaec...`; (2) `emptySprite` on a blank canvas; (3) `occludedOp` catches the fully overdrawn op at `opIndex 0` and ignores a `when`-skipped op; (4) `edgeClip` stays off by default, and when enabled catches border pixels and attributes `opIndex`; (5) `footRow` passes when the lowest opaque row is `y=26` on `32x32`, and flags `maxY = 20` and `maxY = 30`; (6) `orphanNoise` catches an isolated 1 px `put` stray with its `opIndex`, and excludes that stray when its op index is listed in `textureOps`; (7) `outlineTint` passes the dark shipped outline and flags a bright outline with `opIndex`; (8) two runs match, and a field of more than 256 isolated specks reports at most `maxReportPixels` coordinates while `orphanPixelCount` keeps the full count.
- Update `tests/FLOOR` from `1624` to `1632`.

## Out of scope / do not touch

- Defer cleanly to `A1-1c` (Art Health lint II: `eyeBar` with at least 2 runs, hot-core main cluster, palette/ramp/contrast checks), `A1-1d` (1x readability gate), `A1-1e` (Bayer/textures), `A1-1f` (reference palette + underlay), `A1-1g` (debug panels + Roll 4), `A1-1h` (sel-out + AO), and `1c.3` (`M1`-`M8` macros + tightened `recipe-lint` v1).
- Coverage bounds are named defaults and `silhouetteCoverage` is a metric only. Lint I does not emit a coverage finding.
- Zero schema bumps; `art-recipe` v1 goldens unchanged; lint reports are never stored.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).

## Decisions

- Followed the locked `A1-1b r1` Part I list (`emptySprite`, `occludedOp`, `edgeClip`, `footRow`, `orphanNoise`, `outlineTint`) rather than the older architecture cut row that named `floatIslands`, `fillRatio`, and `paletteLock`. Those stay available for later lint slices.
- `edgeClip` and `footRow` are opt-in. `moss-crate` paints outline on the outer border, so a default-on `edgeClip` would fail the clean-recipe test.
- `orphanNoise` counts authored pixels only. A lone `put` is ringed by outline pixels, so counting outline as a neighbour would hide every speck.
- `outlineTint` flags a bright boundary share above `0.4`, matching DSK's rule that the dark share (`L < 60`) should be at least `0.60`.
- `footRow` uses the lowest opaque row, including outline. On a `32x32` canvas a body that ends at `y=25` has its outline on `y=26`.
- `step-size` is `347` counted lines (`+346 -1`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/art-health.ts` | new | 168 | `6deebaab76e3f14ca62c2ec96cc5fab166065ce5` |
| `src/art/index.ts` | update | 9 | `d847fac21e4fed8405e62dcd34b72a0ee55cc04e` |
| `tests/FLOOR` | update | 1 | `a3845ee0f581a914742258097bd0a7371df1814e` |
| `tests/art/a1-1b-art-health-1.test.ts` | new | 176 | `b18797ceaf27f77bf38257129a983914bbea2bc6` |

**Done means:**
- `bash scripts/step-size.sh fb7dea758824a8af53b0fde0957a93471812e58a` <= `350` target, hard cap `400` (trial `347` changed lines, `+346 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1632 pass / 0 fail`, `FLOOR 1632`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 6/6 permanent pins unchanged; `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` show no diff.
- Branch `step/a1-1b-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `d71e4a38` on `fb7dea75`; full diff)

```diff
diff --git a/src/art/art-health.ts b/src/art/art-health.ts
new file mode 100644
index 0000000..6deebaa
--- /dev/null
+++ b/src/art/art-health.ts
@@ -0,0 +1,168 @@
+import { occludedOps, opAt, type OpAttribution, type OpMeta } from "./recipe-inspect.ts";
+
+/** Art Health lint I (A1-1b). Pure over baked pixels plus the A1-1a op-ID map. Lint II (A1-1c) adds codes to ArtHealthCode without changing these signatures. */
+export type ArtHealthSeverity = "info" | "warn" | "error";
+export type ArtHealthCode = "emptySprite" | "occludedOp" | "edgeClip" | "footRow" | "orphanNoise" | "outlineTint";
+export type ArtHealthPixel = { readonly x: number; readonly y: number };
+export type ArtHealthBox = { readonly minX: number; readonly minY: number; readonly maxX: number; readonly maxY: number };
+export type ArtHealthFinding = { readonly code: ArtHealthCode; readonly severity: ArtHealthSeverity; readonly message: string; readonly opIndex?: number; readonly pixels?: readonly ArtHealthPixel[]; readonly value?: number; readonly limit?: number };
+export type ArtHealthMetrics = { readonly opaquePixels: number; readonly silhouetteCoverage: number; readonly bbox: ArtHealthBox | null; readonly occludedOpCount: number; readonly orphanPixelCount: number };
+export type ArtHealthReport = { readonly ok: boolean; readonly width: number; readonly height: number; readonly findings: readonly ArtHealthFinding[]; readonly metrics: ArtHealthMetrics };
+/** Baked pixels the lint reads. BakedRecipe fits this shape. */
+export type ArtHealthPixels = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };
+export type ArtHealthOptions = { readonly checkEdgeClip?: boolean; readonly checkFootRow?: boolean; readonly footRow?: number; readonly textureOps?: readonly (string | number)[]; readonly outlineMaxBrightRatio?: number };
+
+/** Named defaults (Law 12). footRow32 is the UX foot row y=26. outlineMaxLuma is the DSK outlineTint cut L < 60. textureOps are op kinds orphanNoise ignores (DSK §6). Coverage bounds are the EA fillRatio limits, reported as metrics only in lint I. */
+export const ART_HEALTH_DEFAULTS = {
+  footRow32: 26,
+  outlineMaxLuma: 60,
+  textureOps: ["dither", "noise", "texture", "speckle", "grain", "bayer"],
+  minCoverage: 0.35,
+  maxCoverage: 0.95,
+  maxReportPixels: 256,
+  outlineMaxBrightRatio: 0.4,
+  checkEdgeClip: false,
+  checkFootRow: false,
+  lumaR: 0.2126,
+  lumaG: 0.7152,
+  lumaB: 0.0722,
+} as const;
+
+const RGBA_STRIDE = 4, ALPHA_OFFSET = 3, ALPHA_CLEAR = 0, ZERO = 0, ONE = 1;
+const N8: readonly (readonly [number, number])[] = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
+const N4: readonly (readonly [number, number])[] = [[0, -1], [-1, 0], [1, 0], [0, 1]];
+
+type Scan = { opaquePixels: number; bbox: ArtHealthBox | null; edge: ArtHealthPixel[]; edgeOp: number | undefined; boundary: number; bright: number; worstLuma: number; worst: ArtHealthPixel | null; worstOp: number | undefined; orphans: ArtHealthPixel[]; orphanOps: (number | undefined)[] };
+
+const byteAt = (rgba: Uint8Array, i: number): number => {
+  const v = rgba[i];
+  return v === undefined ? ZERO : v;
+};
+const opaqueAt = (px: ArtHealthPixels, x: number, y: number): boolean => {
+  if (x < ZERO || y < ZERO || x >= px.w || y >= px.h) return false;
+  return byteAt(px.rgba, (y * px.w + x) * RGBA_STRIDE + ALPHA_OFFSET) > ALPHA_CLEAR;
+};
+const lumaAt = (px: ArtHealthPixels, x: number, y: number): number => {
+  const i = (y * px.w + x) * RGBA_STRIDE;
+  return ART_HEALTH_DEFAULTS.lumaR * byteAt(px.rgba, i) + ART_HEALTH_DEFAULTS.lumaG * byteAt(px.rgba, i + ONE) + ART_HEALTH_DEFAULTS.lumaB * byteAt(px.rgba, i + ONE + ONE);
+};
+const ownerIndex = (attr: OpAttribution, x: number, y: number): number | undefined => {
+  const owner = opAt(attr, x, y);
+  return owner === null ? undefined : owner.index;
+};
+/** Authored opaque pixel: visible paint owned by a recipe op. Outline pixels added by colourise stay NO_OP, so they do not join specks to the body. */
+const authoredAt = (px: ArtHealthPixels, attr: OpAttribution, x: number, y: number): boolean => opaqueAt(px, x, y) && opAt(attr, x, y) !== null;
+const isTexture = (owner: OpMeta | null, extra: readonly (string | number)[]): boolean => {
+  if (owner === null) return false;
+  const kind: string = owner.op;
+  if (ART_HEALTH_DEFAULTS.textureOps.some((name) => name === kind)) return true;
+  return extra.some((tag) => tag === kind || tag === owner.index);
+};
+const onBorder = (x: number, y: number, w: number, h: number): boolean => x === ZERO || y === ZERO || x === w - ONE || y === h - ONE;
+const touchesClear = (px: ArtHealthPixels, x: number, y: number): boolean => N4.some(([dx, dy]) => !opaqueAt(px, x + dx, y + dy));
+const isolatedAuthored = (px: ArtHealthPixels, attr: OpAttribution, x: number, y: number): boolean => N8.every(([dx, dy]) => !authoredAt(px, attr, x + dx, y + dy));
+
+function growBox(box: ArtHealthBox | null, x: number, y: number): ArtHealthBox {
+  if (box === null) return { minX: x, minY: y, maxX: x, maxY: y };
+  return { minX: Math.min(box.minX, x), minY: Math.min(box.minY, y), maxX: Math.max(box.maxX, x), maxY: Math.max(box.maxY, y) };
+}
+function capPixels(list: readonly ArtHealthPixel[]): readonly ArtHealthPixel[] {
+  return list.length <= ART_HEALTH_DEFAULTS.maxReportPixels ? list : list.slice(ZERO, ART_HEALTH_DEFAULTS.maxReportPixels);
+}
+function withOptional(base: ArtHealthFinding, opIndex: number | undefined, pixels: readonly ArtHealthPixel[] | undefined, value: number | undefined, limit: number | undefined): ArtHealthFinding {
+  const a = opIndex === undefined ? base : { ...base, opIndex };
+  const b = pixels === undefined ? a : { ...a, pixels: capPixels(pixels) };
+  const c = value === undefined ? b : { ...b, value };
+  return limit === undefined ? c : { ...c, limit };
+}
+
+function scan(px: ArtHealthPixels, attr: OpAttribution, extraTexture: readonly (string | number)[]): Scan {
+  const out: Scan = { opaquePixels: ZERO, bbox: null, edge: [], edgeOp: undefined, boundary: ZERO, bright: ZERO, worstLuma: -ONE, worst: null, worstOp: undefined, orphans: [], orphanOps: [] };
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (!opaqueAt(px, x, y)) continue;
+      out.opaquePixels += ONE;
+      out.bbox = growBox(out.bbox, x, y);
+      if (onBorder(x, y, px.w, px.h)) {
+        out.edge.push({ x, y });
+        if (out.edgeOp === undefined) {
+          out.edgeOp = ownerIndex(attr, x, y);
+          if (out.edgeOp === undefined) {
+            out.edgeOp = neighbourOwner(attr, x, y);
+          }
+        }
+      }
+      if (touchesClear(px, x, y)) {
+        out.boundary += ONE;
+        const luma = lumaAt(px, x, y);
+        if (luma >= ART_HEALTH_DEFAULTS.outlineMaxLuma) {
+          out.bright += ONE;
+          if (luma > out.worstLuma) {
+            out.worstLuma = luma;
+            out.worst = { x, y };
+            out.worstOp = ownerIndex(attr, x, y);
+            if (out.worstOp === undefined) {
+              out.worstOp = neighbourOwner(attr, x, y);
+            }
+          }
+        }
+      }
+      const owner = opAt(attr, x, y);
+      if (owner !== null && isolatedAuthored(px, attr, x, y) && !isTexture(owner, extraTexture)) {
+        out.orphans.push({ x, y });
+        out.orphanOps.push(owner.index);
+      }
+    }
+  }
+  return out;
+}
+/** Outline pixels have no op. Attribute the worst bright boundary pixel to an authored 4-neighbour when the pixel itself is outline. */
+function neighbourOwner(attr: OpAttribution, x: number, y: number): number | undefined {
+  for (const [dx, dy] of N4) {
+    const owner = ownerIndex(attr, x + dx, y + dy);
+    if (owner !== undefined) return owner;
+  }
+  return undefined;
+}
+function coverageOf(opaquePixels: number, bbox: ArtHealthBox | null): number {
+  if (bbox === null) return ZERO;
+  const area = (bbox.maxX - bbox.minX + ONE) * (bbox.maxY - bbox.minY + ONE);
+  return area === ZERO ? ZERO : opaquePixels / area;
+}
+
+/** Art Health lint I. Findings are advisory (Law 10): ok is false when any warn or error is present. edgeClip and footRow stay off unless opted in, so a clean prop such as moss-crate passes. */
+export function lintArtHealthI(pixels: ArtHealthPixels, attribution: OpAttribution, opts?: ArtHealthOptions): ArtHealthReport {
+  const checkEdgeClip = opts?.checkEdgeClip ?? ART_HEALTH_DEFAULTS.checkEdgeClip;
+  const checkFootRow = opts?.checkFootRow ?? ART_HEALTH_DEFAULTS.checkFootRow;
+  const footRow = opts?.footRow ?? ART_HEALTH_DEFAULTS.footRow32;
+  const extraTexture = opts?.textureOps ?? ART_HEALTH_DEFAULTS.textureOps;
+  const brightLimit = opts?.outlineMaxBrightRatio ?? ART_HEALTH_DEFAULTS.outlineMaxBrightRatio;
+  const seen = scan(pixels, attribution, extraTexture);
+  const hidden = occludedOps(attribution);
+  const findings: ArtHealthFinding[] = [];
+  if (seen.opaquePixels === ZERO) {
+    findings.push({ code: "emptySprite", severity: "error", message: "Sprite has no opaque pixels.", value: ZERO, limit: ONE });
+  }
+  for (const op of hidden) {
+    findings.push({ code: "occludedOp", severity: "warn", message: "Op painted pixels but none remain visible.", opIndex: op.index, value: op.visiblePixels, limit: ONE });
+  }
+  if (checkEdgeClip && seen.edge.length > ZERO) {
+    findings.push(withOptional({ code: "edgeClip", severity: "warn", message: "Opaque pixels touch the outer border.", value: seen.edge.length, limit: ZERO }, seen.edgeOp, seen.edge, seen.edge.length, ZERO));
+  }
+  if (checkFootRow && seen.bbox !== null && seen.bbox.maxY !== footRow) {
+    findings.push({ code: "footRow", severity: "warn", message: "Lowest opaque row is not the foot row.", value: seen.bbox.maxY, limit: footRow });
+  }
+  if (seen.orphans.length > ZERO) {
+    const firstOp = seen.orphanOps[ZERO];
+    findings.push(withOptional({ code: "orphanNoise", severity: "warn", message: "Isolated opaque pixels are not part of the silhouette." }, firstOp, seen.orphans, seen.orphans.length, ZERO));
+  }
+  if (seen.boundary > ZERO) {
+    const share = seen.bright / seen.boundary;
+    if (share > brightLimit) {
+      const marks = seen.worst === null ? undefined : [seen.worst];
+      findings.push(withOptional({ code: "outlineTint", severity: "warn", message: "Silhouette outline is too bright." }, seen.worstOp, marks, share, brightLimit));
+    }
+  }
+  const ok = findings.every((f) => f.severity === "info");
+  return { ok, width: pixels.w, height: pixels.h, findings, metrics: { opaquePixels: seen.opaquePixels, silhouetteCoverage: coverageOf(seen.opaquePixels, seen.bbox), bbox: seen.bbox, occludedOpCount: hidden.length, orphanPixelCount: seen.orphans.length } };
+}
diff --git a/src/art/index.ts b/src/art/index.ts
index 357785d..d847fac 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -6,3 +6,4 @@ export { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_D
 export { bakeRecipe, canonicalParams, RECIPE_BASE_TILE_32, RECIPE_BASE_TILE_48, resolveParams, type BakedRecipe, type BakeResult, type RecipeParamValues, type RecipeWarning } from "./recipe-bake.ts";
 export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, type RecipeCache, type RecipeCacheStats } from "./recipe-cache.ts";
 export { bakeRecipeInspect, NO_OP, OP_ROLE_NONE, occludedOps, opAt, opSummary, type InspectResult, type OpAttribution, type OpBbox, type OpMeta } from "./recipe-inspect.ts";
+export { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthBox, type ArtHealthCode, type ArtHealthFinding, type ArtHealthMetrics, type ArtHealthOptions, type ArtHealthPixels, type ArtHealthPixel, type ArtHealthReport, type ArtHealthSeverity } from "./art-health.ts";
diff --git a/tests/FLOOR b/tests/FLOOR
index 6086cfb..a3845ee 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1624
+1632
diff --git a/tests/art/a1-1b-art-health-1.test.ts b/tests/art/a1-1b-art-health-1.test.ts
new file mode 100644
index 0000000..b18797c
--- /dev/null
+++ b/tests/art/a1-1b-art-health-1.test.ts
@@ -0,0 +1,176 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { ART_HEALTH_DEFAULTS, bakeRecipe, bakeRecipeInspect, lintArtHealthI, type ArtRecipe, type ArtRecipeOp, type OpAttribution } from "../../src/art/index.ts";
+
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const RGBA_STRIDE = 4, ALPHA_OFFSET = 3, OPAQUE = 255;
+const FLAT = { kind: "flat", step: 3 } as const;
+const sha = (buf: Uint8Array): string => createHash("sha256").update(buf).digest("hex");
+const recipe = (id: string, w: number, h: number, ops: readonly ArtRecipeOp[], extra: Partial<ArtRecipe> = {}): ArtRecipe => ({ kind: "art-recipe", formatVersion: 1, id, version: 1, name: id, size: { w, h }, ops, ...extra });
+
+function inspect(doc: unknown): { baked: { w: number; h: number; rgba: Uint8Array }; attribution: OpAttribution } {
+  const r = bakeRecipeInspect(doc, undefined, 11, 32);
+  assert.ok(r.ok, r.ok ? "" : r.reason);
+  return { baked: r.baked, attribution: r.attribution };
+}
+function blank(w: number, h: number): { w: number; h: number; rgba: Uint8Array } {
+  return { w, h, rgba: new Uint8Array(w * h * RGBA_STRIDE) };
+}
+function paint(px: { w: number; rgba: Uint8Array }, x: number, y: number, r: number, g: number, b: number): void {
+  const i = (y * px.w + x) * RGBA_STRIDE;
+  px.rgba[i] = r;
+  px.rgba[i + 1] = g;
+  px.rgba[i + 2] = b;
+  px.rgba[i + ALPHA_OFFSET] = OPAQUE;
+}
+function emptyAttr(w: number, h: number, ops: OpAttribution["ops"] = []): OpAttribution {
+  return { w, h, opIndex: new Int16Array(w * h).fill(-1), ops };
+}
+function codes(report: { findings: readonly { code: string }[] }): string[] {
+  return report.findings.map((f) => f.code);
+}
+
+test("A1-1b moss-crate passes lint I with valid metrics and unchanged v1 golden pixels", () => {
+  const seen = inspect(MOSS);
+  const plain = bakeRecipe(MOSS, undefined, 11, 32);
+  assert.ok(plain.ok);
+  assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
+  assert.equal(sha(seen.baked.rgba), MOSS_SHA);
+  const report = lintArtHealthI(seen.baked, seen.attribution);
+  assert.equal(report.ok, true);
+  assert.equal(report.width, seen.baked.w);
+  assert.equal(report.height, seen.baked.h);
+  assert.deepEqual(report.findings, []);
+  assert.ok(report.metrics.opaquePixels > 0);
+  assert.ok(report.metrics.silhouetteCoverage > 0 && report.metrics.silhouetteCoverage <= 1);
+  assert.ok(report.metrics.bbox !== null);
+  assert.equal(report.metrics.occludedOpCount, 0);
+  assert.equal(ART_HEALTH_DEFAULTS.footRow32, 26);
+  assert.equal(ART_HEALTH_DEFAULTS.outlineMaxLuma, 60);
+  assert.equal(ART_HEALTH_DEFAULTS.maxReportPixels, 256);
+});
+
+test("A1-1b emptySprite is an error on a blank canvas", () => {
+  const px = blank(8, 8);
+  const report = lintArtHealthI(px, emptyAttr(8, 8));
+  assert.equal(report.ok, false);
+  assert.deepEqual(codes(report), ["emptySprite"]);
+  assert.equal(report.findings[0]?.severity, "error");
+  assert.equal(report.metrics.opaquePixels, 0);
+  assert.equal(report.metrics.bbox, null);
+  assert.equal(report.metrics.silhouetteCoverage, 0);
+});
+
+test("A1-1b occludedOp reports a fully overdrawn op and ignores a zero-paint op", () => {
+  const doc = recipe("covered", 8, 8, [
+    { op: "rect", x: 2, y: 2, w: 2, h: 2, mat: "crate", shade: FLAT },
+    { op: "rect", x: 1, y: 1, w: 5, h: 5, mat: "stone", shade: FLAT },
+    { op: "put", points: [[7, 0]], mat: "leaf", step: 1, when: { param: "on", eq: true } },
+  ], { params: { on: { type: "bool", default: false } } });
+  const seen = inspect(doc);
+  const report = lintArtHealthI(seen.baked, seen.attribution);
+  const hits = report.findings.filter((f) => f.code === "occludedOp");
+  assert.equal(hits.length, 1);
+  assert.equal(hits[0]?.opIndex, 0);
+  assert.equal(hits[0]?.severity, "warn");
+  assert.equal(report.metrics.occludedOpCount, 1);
+  assert.equal(report.ok, false);
+});
+
+test("A1-1b edgeClip is off by default and catches border pixels with an opIndex when enabled", () => {
+  const doc = recipe("edge", 8, 8, [{ op: "rect", x: 0, y: 2, w: 3, h: 3, mat: "crate", shade: FLAT }]);
+  const seen = inspect(doc);
+  const quiet = lintArtHealthI(seen.baked, seen.attribution);
+  assert.equal(quiet.findings.some((f) => f.code === "edgeClip"), false);
+  const report = lintArtHealthI(seen.baked, seen.attribution, { checkEdgeClip: true });
+  const hit = report.findings.find((f) => f.code === "edgeClip");
+  assert.ok(hit);
+  assert.equal(hit.severity, "warn");
+  const edgePixels = hit.pixels === undefined ? [] : hit.pixels;
+  assert.ok(edgePixels.length > 0);
+  assert.ok(hit.pixels?.every((p) => p.x === 0 || p.y === 0 || p.x === seen.baked.w - 1 || p.y === seen.baked.h - 1));
+  assert.equal(hit.opIndex, 0);
+});
+
+test("A1-1b footRow passes at y=26 on 32x32 and flags maxY 20 or 30", () => {
+  const grounded = recipe("feet", 32, 32, [{ op: "rect", x: 12, y: 20, w: 6, h: 6, mat: "crate", shade: FLAT }]);
+  const seen = inspect(grounded);
+  const pass = lintArtHealthI(seen.baked, seen.attribution, { checkFootRow: true });
+  assert.equal(pass.metrics.bbox?.maxY, 26);
+  assert.equal(pass.findings.some((f) => f.code === "footRow"), false);
+  const high = inspect(recipe("high", 32, 32, [{ op: "rect", x: 12, y: 14, w: 6, h: 6, mat: "crate", shade: FLAT }]));
+  const highHit = lintArtHealthI(high.baked, high.attribution, { checkFootRow: true }).findings.find((f) => f.code === "footRow");
+  assert.ok(highHit);
+  assert.equal(highHit.value, 20);
+  assert.equal(highHit.limit, 26);
+  const low = inspect(recipe("low", 32, 32, [{ op: "rect", x: 12, y: 24, w: 6, h: 6, mat: "crate", shade: FLAT }]));
+  const lowHit = lintArtHealthI(low.baked, low.attribution, { checkFootRow: true }).findings.find((f) => f.code === "footRow");
+  assert.ok(lowHit);
+  assert.equal(lowHit.value, 30);
+});
+
+test("A1-1b orphanNoise catches a put stray and excludes a texture-op stray", () => {
+  const doc = recipe("stray", 12, 12, [
+    { op: "rect", x: 3, y: 3, w: 4, h: 4, mat: "crate", shade: FLAT },
+    { op: "put", points: [[10, 1]], mat: "leaf", step: 4 },
+  ]);
+  const seen = inspect(doc);
+  const report = lintArtHealthI(seen.baked, seen.attribution);
+  const hit = report.findings.find((f) => f.code === "orphanNoise");
+  assert.ok(hit);
+  assert.equal(hit.opIndex, 1);
+  assert.equal(hit.severity, "warn");
+  assert.equal(report.metrics.orphanPixelCount, 1);
+  assert.ok(hit.pixels?.some((p) => p.x === 10 && p.y === 1));
+  const excluded = lintArtHealthI(seen.baked, seen.attribution, { textureOps: [1] });
+  assert.equal(excluded.findings.some((f) => f.code === "orphanNoise"), false);
+  assert.equal(excluded.metrics.orphanPixelCount, 0);
+});
+
+test("A1-1b outlineTint passes a dark outline and flags a bright outline", () => {
+  const dark = inspect(recipe("dark", 10, 10, [{ op: "rect", x: 3, y: 3, w: 4, h: 4, mat: "crate", shade: FLAT }]));
+  const darkReport = lintArtHealthI(dark.baked, dark.attribution);
+  assert.equal(darkReport.findings.some((f) => f.code === "outlineTint"), false);
+  const px = blank(8, 8);
+  const attr = emptyAttr(8, 8, [{ id: 0, index: 0, op: "put", mat: "leaf", role: "none", paintedPixels: 4, visiblePixels: 4, bbox: { minX: 3, minY: 3, maxX: 4, maxY: 4 } }]);
+  for (const [x, y] of [[3, 3], [4, 3], [3, 4], [4, 4]] as const) {
+    paint(px, x, y, 240, 240, 220);
+    attr.opIndex[y * 8 + x] = 0;
+  }
+  const bright = lintArtHealthI(px, attr);
+  const hit = bright.findings.find((f) => f.code === "outlineTint");
+  assert.ok(hit);
+  assert.equal(hit.severity, "warn");
+  assert.equal(hit.opIndex, 0);
+  const brightShare = hit.value === undefined ? ART_HEALTH_DEFAULTS.outlineMaxBrightRatio : hit.value;
+  assert.ok(brightShare > ART_HEALTH_DEFAULTS.outlineMaxBrightRatio);
+});
+
+test("A1-1b lint I is deterministic and caps reported pixels", () => {
+  const seen = inspect(MOSS);
+  const a = lintArtHealthI(seen.baked, seen.attribution, { checkEdgeClip: true });
+  const b = lintArtHealthI(seen.baked, seen.attribution, { checkEdgeClip: true });
+  assert.deepEqual(a, b);
+  const side = 60, stride = 3;
+  const px = blank(side, side);
+  const ops = [{ id: 0, index: 0, op: "put" as const, mat: "leaf", role: "none" as const, paintedPixels: 400, visiblePixels: 400, bbox: { minX: 0, minY: 0, maxX: 57, maxY: 57 } }];
+  const attr = emptyAttr(side, side, ops);
+  for (let y = 0; y < side; y += stride) {
+    for (let x = 0; x < side; x += stride) {
+      paint(px, x, y, 40, 80, 30);
+      attr.opIndex[y * side + x] = 0;
+    }
+  }
+  const report = lintArtHealthI(px, attr);
+  const hit = report.findings.find((f) => f.code === "orphanNoise");
+  assert.ok(hit);
+  const listed = hit.pixels === undefined ? [] : hit.pixels;
+  assert.ok(listed.length <= ART_HEALTH_DEFAULTS.maxReportPixels);
+  assert.equal(hit.pixels?.length, ART_HEALTH_DEFAULTS.maxReportPixels);
+  assert.ok(report.metrics.orphanPixelCount > ART_HEALTH_DEFAULTS.maxReportPixels);
+});
```
