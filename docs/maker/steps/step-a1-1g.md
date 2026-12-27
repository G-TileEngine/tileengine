# Step A1-1g r1: Debug Panels and Roll 4

- **Step id:** `step-a1-1g` (Phase 1c.1 Wave 1 Step `A1-1g r1`, debug panels and Roll 4, ChatA only)
- **Branch:** `step/a1-1g-r1-chatA`
- **Hand-back:** `handback/step-a1-1g/r1/HANDBACK.md`
- **Base:** `origin/main` `38de10351db04af2ce43f38dafd11241196ebe5b` (`FLOOR 1655`), or the docs-only commit that added `docs/maker/steps/step-a1-1g.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a1-1g.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Implement Phase 1c.1 Wave 1 Step `A1-1g` from `docs/maker/master-plan-2026-12-23.md` (1c.1: "debug panels + Roll 4"): the 4 creator-facing debug panels, the 2 Wave 1 diagnostic views, and the deterministic Roll 4 Variants, as pure `src/art/` functions that return raw RGBA pixel buffers. It follows the EA architecture slice row "A1-1g Debug panels + Roll 4" and section 4.7, the locked UX plan's 4-panel list (pure black silhouette, greyscale value check, 1x phone-on-stage beside 4x zoom, onion skin + foot-anchor crosshair), and the DSK data contract section 3.3 (Mulberry32, SHA-256 slot seeds, `moss-crate@1` vectors). The Sketchbook panel toggle and Roll 4 strip wait for the UX-owned Sketchbook screens. Bump `tests/FLOOR` from `1655` to `1659`.

### 1. Pure module `src/art/debug-panels.ts` (exported from `src/art/index.ts`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, Canvas2D, network, `src/core/`, `src/sim/`, or `tools/`.
- Types: `PanelPixels = { w, h, rgba }` (a `BakedRecipe` fits), `PanelId`, `DebugPanel = { id, w, h, rgba }`, `OnionFrames = { prev?, next? }`, `MarkPixel`, `OpIdMap = { w, h, opIndex }`, `VariantCandidate = { slot, seed, params, rgba, w, h, keeper, reasons }`, `RollResult`, `VariantPick = { seed, params }`.
- `DEBUG_PANEL_DEFAULTS` names every constant (Law 12): `variantsCount = 4`, `zoom = 4`, `panelGap = 1`, `maxSide = 256` (`RECIPE_MAX_DIM`), `valueShadowMax = 85`, `valueMidMax = 170`, `greyShadow = 48`, `greyMid = 128`, `greyHighlight = 220`, `onionMix = 0.5`, `opSalt = 0x9e3779b1`, `hashWordHex = 8`.
- Colours come from the project palette: light field `#f2eef0` (`fl_white`), stage `#5e7a26` (grass step 4), crosshair and previous-frame tint `#d03a2e`, next-frame tint `#3a66c8`, lint mark `#e86a9a`.
- Entry points: `debugPanels(px, foot, frames?)` returns the 4 UX panels in order. Each panel is also exported: `panelSilhouette`, `panelValueCheck`, `panelStageZoom`, `panelOnionFoot`. Diagnostic views: `panelOpId`, `opColour`, `panelLintOverlay`. Roll 4: `rollVariants`, `pickVariant`, `variantSeed`, `mulberry32`, `canonicalJson`, `recipeCanonicalHash`.

### 2. The 4 UX panels

1. `panelSilhouette`: every opaque pixel (alpha above 0) becomes pure black `#000000`; every other pixel becomes the flat light field. Output size is the sprite size, fully opaque.
2. `panelValueCheck`: every opaque pixel becomes one of 3 greys by Rec. 709 luma (the Art Health luma weights): luma below `85` is shadow `48`, below `170` is mid `128`, else highlight `220`. Other pixels become the light field. Output size is the sprite size.
3. `panelStageZoom`: width `w + 1 + 4w`, height `4h`, filled with the stage colour. The sprite is drawn at 1x at the top-left, and its 4x nearest-neighbour zoom starts at `x = w + 1`. Both are top-aligned. Transparent sprite pixels leave the stage colour.
4. `panelOnionFoot(px, foot, frames?)`: starts clear. The previous frame's opaque pixels, where the current frame is clear, are mixed half-way toward red; the next frame's are mixed half-way toward blue. A frame of a different size is ignored. The current frame is then drawn as baked. Last, a crosshair in `#d03a2e` is drawn over the full column `x = foot[0]` (`centerX`) and the full row `y = foot[1]` (`footBaselineY`); a line outside the canvas is not drawn. Output size is the sprite size.

### 3. Diagnostic views

- `panelOpId(attr)`: sprite size. A pixel owned by op index `i` gets `opColour(i)`, a stable colour from a fixed integer hash with each channel in `48..239`. `NO_OP` pixels (transparent, never painted, or outline) stay clear.
- `panelLintOverlay(px, marks)`: a copy of the sprite pixels with each mark pixel (from Art Health findings or the 1x readability `marks`) painted `#e86a9a`. Marks outside the canvas or with non-integer coordinates are skipped.
- The pre-outline normal/height view is Wave 2 and is not part of this slice.
- A pixel buffer with `w <= 0`, `h <= 0`, a non-integer side, a side above `256`, or an `rgba` (or `opIndex`) buffer shorter than the canvas returns an empty panel (`w 0`, `h 0`). Caller buffers are never mutated.

### 4. Roll 4 Variants

- `recipeCanonicalHash(doc)` is the lowercase SHA-256 of the RFC 8785 (JCS) text of the stored recipe document, using the pure `sha256Hex` from `A1-1f`. `moss-crate@1` gives `48148adc285cee0a9b20347f9a6a3949f52088f88ac79d672ad30b6d4913ab0b`.
- `variantSeed(hash, baseSeed, slot)` is the first 4 bytes, big-endian, of SHA-256 of UTF-8 `hash + ":" + baseSeed + ":" + slot`. `baseSeed` is the `seed` argument as uint32, absent `0`.
- `rollVariants(doc, params, seed, tile)` validates the document and returns its failure unchanged when invalid. Otherwise it returns `{ ok: true, canonicalHash, variants }` with exactly 4 candidates, slots `0..3`. Each slot is baked one at a time with `bakeRecipeInspect(doc, params, variantSeed, tile)`, then runs `lintArtHealth` and `gateReadability1x`. `keeper` is `health.ok && readability.pass`. `reasons` lists the non-info Art Health finding codes and the readability reasons. `params` is a copy of the caller's params (empty when absent).
- `moss-crate@1`, base seed `0`: slot seeds `579304887, 2103023141, 4000331814, 154446453`, and the first three Mulberry32 outputs of each match the contract table.
- v1 recipes vary only by seed. The v2 `vary` block (param nudges and `shift`) waits for the Wave 2 v2 schema.
- The input document is never mutated. `pickVariant(roll, slot)` returns `{ seed, params }` for that slot, or `null` for a failed roll or a slot outside `0..3`. Saving stays the caller's decision.

### 5. Tests and FLOOR (`tests/art/a1-1g-panels-variants.test.ts`, `tests/FLOOR`)

- 4 tests: (1) `moss-crate` tile 32 golden SHA-256 `5c8bbaec...` is unchanged, the canonical hash matches the JCS vector, and key sorting and `undefined` keys follow JCS; (2) the 4 panels come in UX order with sizes `[w, h]`, `[w, h]`, `[5w + 1, 4h]`, `[w, h]`, the input is unchanged, silhouette pixels are black or the light field, value pixels use only the 3 greys, and the 1x and 4x areas match the sprite over the stage colour with the gap in the stage colour; (3) the onion panel draws the crosshair column and row, tints a previous-frame ghost red, leaves clear pixels clear, ignores an outside foot, and degenerate, short, or oversized inputs give empty panels; the op-ID view is clear on `NO_OP` and repeats; the lint overlay paints a mark and skips outside marks; (4) Roll 4 returns 4 candidates with the contract slot seeds, repeats exactly, matches the Mulberry32 vectors, bakes each slot with its slot seed, copies params, does not mutate the recipe, `pickVariant` returns slot 2 and `null` for slot 4, and an invalid document fails.
- Update `tests/FLOOR` from `1655` to `1659`.

## Out of scope / do not touch

- Defer cleanly to `A1-1h` (sel-out + AO) and `1c.3` (`M1`-`M8` macros + tightened `recipe-lint` v1). The Sketchbook panel toggle, diagnostic tabs and Roll 4 strip are UX-owned Sketchbook screens (`1c.4`). The v2 `vary` nudges and the normal/height view wait for Wave 2.
- `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/shade-modes.ts`, `src/art/ref-palette.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts` and `src/art/palette.json` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).

## Decisions

- The module and test names follow the EA slice row: `src/art/debug-panels.ts` and `tests/art/a1-1g-panels-variants.test.ts`.
- The docs do not give the light-field, stage, grey, tint or crosshair colours, or the 3-value luma cuts. This slice names them: light field `fl_white`, stage grass step 4, greys `48/128/220`, cuts `85` and `170`, crosshair and previous tint team red, next tint team blue.
- Panel 3 puts the 1x sprite and the 4x zoom side by side, top-aligned, with a 1-px stage-coloured gap, so the panel is `5w + 1` by `4h`.
- Onion ghosts are drawn only where the current frame is clear, so the current frame stays readable; the ghosts show where an adjacent frame reached past it. v1 recipes have no frames, so the caller passes adjacent frames; with none, panel 4 shows the current frame and the crosshair.
- The crosshair is drawn on top of the sprite so the foot anchor stays visible.
- `keeper` uses the unified Art Health `ok` (no error finding) and the 1x readability `pass`. Warnings do not block a keeper but are listed in `reasons`.
- Each candidate carries its own `rgba` copy of the bake, so the 4 results are the only bakes kept.
- `step-size` is `312` counted lines (`+311 -1`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/debug-panels.ts` | new | 185 | `63c0b9066fdefad59622b32044d516cd76e0b822` |
| `src/art/index.ts` | update | 14 | `ae305e611034d30fed87e52853b5e31ac969dd76` |
| `tests/FLOOR` | update | 1 | `df05bdc04b0e017b717e28adf589a1b233fa559c` |
| `tests/art/a1-1g-panels-variants.test.ts` | new | 124 | `d1bbe8cf7c64aaf95e1fd24bb4573178a84287da` |

**Done means:**
- `bash scripts/step-size.sh 38de10351db04af2ce43f38dafd11241196ebe5b` <= `350` target, hard cap `400` (trial `312` changed lines, `+311 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1659 pass / 0 fail`, `FLOOR 1659`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a1-1g-panels-variants.test.ts tests/art/a1-1f-ref-palette.test.ts tests/art/a1-1e-shade-modes.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 6/6 permanent pins unchanged; `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` show no diff.
- Branch `step/a1-1g-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `b39defd6` on `38de1035`; full diff)

```diff
diff --git a/src/art/debug-panels.ts b/src/art/debug-panels.ts
new file mode 100644
index 0000000..63c0b90
--- /dev/null
+++ b/src/art/debug-panels.ts
@@ -0,0 +1,185 @@
+import { lintArtHealth } from "./art-health-2.ts";
+import { ART_HEALTH_DEFAULTS } from "./art-health.ts";
+import { PALETTE, rgb, type Rgb } from "./palette.ts";
+import { gateReadability1x } from "./readability.ts";
+import { bakeRecipeInspect, NO_OP } from "./recipe-inspect.ts";
+import { RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, validateArtRecipe, type RecipeFail } from "./recipe-validate.ts";
+import { type RecipeParamValues } from "./recipe-bake.ts";
+import { sha256Hex } from "./ref-palette.ts";
+export type PanelPixels = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };
+export type PanelId = "silhouette" | "valueCheck" | "stageZoom" | "onionFoot" | "opId" | "lintOverlay";
+export type DebugPanel = { readonly id: PanelId; readonly w: number; readonly h: number; readonly rgba: Uint8Array };
+export type OnionFrames = { readonly prev?: PanelPixels; readonly next?: PanelPixels };
+export type MarkPixel = { readonly x: number; readonly y: number };
+export type OpIdMap = { readonly w: number; readonly h: number; readonly opIndex: Int16Array };
+export type VariantCandidate = { readonly slot: number; readonly seed: number; readonly params: Readonly<Record<string, string | number | boolean>>; readonly rgba: Uint8Array; readonly w: number; readonly h: number; readonly keeper: boolean; readonly reasons: readonly string[] };
+export type RollResult = { readonly ok: true; readonly canonicalHash: string; readonly variants: readonly VariantCandidate[] } | RecipeFail;
+export type VariantPick = { readonly seed: number; readonly params: Readonly<Record<string, string | number | boolean>> };
+export const DEBUG_PANEL_DEFAULTS = {
+  variantsCount: 4, zoom: 4, panelGap: 1, maxSide: RECIPE_MAX_DIM, valueShadowMax: 85, valueMidMax: 170,
+  greyShadow: 48, greyMid: 128, greyHighlight: 220, onionMix: 0.5, opSalt: 0x9e3779b1, hashWordHex: 8,
+} as const;
+const D = DEBUG_PANEL_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3, OPAQUE = 255, SHIFT = 16;
+const NO_HEX = "#5e7a26", LIGHT: Rgb = rgb("#f2eef0"), BLACK: Rgb = rgb("#000000"), STAGE: Rgb = rgb(PALETTE.ramps["grass"]?.[4] ?? NO_HEX);
+const CROSS: Rgb = rgb("#d03a2e"), PREV_TINT: Rgb = rgb("#d03a2e"), NEXT_TINT: Rgb = rgb("#3a66c8"), MARK: Rgb = rgb("#e86a9a");
+const NO_PARAMS: RecipeParamValues = {}, NULL_TEXT = "null";
+const byteAt = (b: Uint8Array, i: number): number => b[i] ?? ZERO;
+const usable = (px: PanelPixels): boolean => Number.isInteger(px.w) && Number.isInteger(px.h) && px.w > ZERO && px.h > ZERO && px.w <= D.maxSide && px.h <= D.maxSide && px.rgba.length >= px.w * px.h * STRIDE;
+const empty = (id: PanelId): DebugPanel => ({ id, w: ZERO, h: ZERO, rgba: new Uint8Array(ZERO) });
+const opaque = (px: PanelPixels, x: number, y: number): boolean => byteAt(px.rgba, (y * px.w + x) * STRIDE + ALPHA) > ZERO;
+const put = (out: Uint8Array, i: number, c: Rgb, a: number): void => out.set([c[ZERO], c[ONE], c[2], a], i);
+function fill(out: Uint8Array, c: Rgb, a: number): void {
+  for (let i = ZERO; i < out.length; i += STRIDE) put(out, i, c, a);
+}
+const colourAt = (px: PanelPixels, i: number): Rgb => [byteAt(px.rgba, i), byteAt(px.rgba, i + ONE), byteAt(px.rgba, i + 2)];
+const lumaAt = (px: PanelPixels, i: number): number => {
+  const c = colourAt(px, i);
+  return ART_HEALTH_DEFAULTS.lumaR * c[ZERO] + ART_HEALTH_DEFAULTS.lumaG * c[ONE] + ART_HEALTH_DEFAULTS.lumaB * c[2];
+};
+export function panelSilhouette(px: PanelPixels): DebugPanel {
+  if (!usable(px)) return empty("silhouette");
+  const rgba = new Uint8Array(px.w * px.h * STRIDE);
+  fill(rgba, LIGHT, OPAQUE);
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (opaque(px, x, y)) {
+        put(rgba, (y * px.w + x) * STRIDE, BLACK, OPAQUE);
+      }
+    }
+  }
+  return { id: "silhouette", w: px.w, h: px.h, rgba };
+}
+export function panelValueCheck(px: PanelPixels): DebugPanel {
+  if (!usable(px)) return empty("valueCheck");
+  const rgba = new Uint8Array(px.w * px.h * STRIDE);
+  fill(rgba, LIGHT, OPAQUE);
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (!opaque(px, x, y)) continue;
+      const l = lumaAt(px, (y * px.w + x) * STRIDE), g = l < D.valueShadowMax ? D.greyShadow : l < D.valueMidMax ? D.greyMid : D.greyHighlight;
+      put(rgba, (y * px.w + x) * STRIDE, [g, g, g], OPAQUE);
+    }
+  }
+  return { id: "valueCheck", w: px.w, h: px.h, rgba };
+}
+function blit(dst: Uint8Array, dw: number, px: PanelPixels, ox: number, oy: number, zoom: number): void {
+  for (let y = ZERO; y < px.h * zoom; y++) {
+    for (let x = ZERO; x < px.w * zoom; x++) {
+      const sx = Math.floor(x / zoom), sy = Math.floor(y / zoom);
+      if (!opaque(px, sx, sy)) continue;
+      put(dst, ((oy + y) * dw + ox + x) * STRIDE, colourAt(px, (sy * px.w + sx) * STRIDE), OPAQUE);
+    }
+  }
+}
+export function panelStageZoom(px: PanelPixels): DebugPanel {
+  if (!usable(px)) return empty("stageZoom");
+  const w = px.w + D.panelGap + px.w * D.zoom, h = px.h * D.zoom, rgba = new Uint8Array(w * h * STRIDE);
+  fill(rgba, STAGE, OPAQUE);
+  blit(rgba, w, px, ZERO, ZERO, ONE);
+  blit(rgba, w, px, px.w + D.panelGap, ZERO, D.zoom);
+  return { id: "stageZoom", w, h, rgba };
+}
+function ghost(rgba: Uint8Array, px: PanelPixels, frame: PanelPixels | undefined, tint: Rgb): void {
+  if (frame === undefined || frame.w !== px.w || frame.h !== px.h || !usable(frame)) return;
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (!opaque(frame, x, y) || opaque(px, x, y)) continue;
+      const c = colourAt(frame, (y * px.w + x) * STRIDE), mix = (k: 0 | 1 | 2): number => Math.round(c[k] * (ONE - D.onionMix) + tint[k] * D.onionMix);
+      put(rgba, (y * px.w + x) * STRIDE, [mix(ZERO), mix(ONE), mix(2)], OPAQUE);
+    }
+  }
+}
+export function panelOnionFoot(px: PanelPixels, foot: readonly [number, number], frames?: OnionFrames): DebugPanel {
+  if (!usable(px)) return empty("onionFoot");
+  const rgba = new Uint8Array(px.w * px.h * STRIDE);
+  ghost(rgba, px, frames?.prev, PREV_TINT);
+  ghost(rgba, px, frames?.next, NEXT_TINT);
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (opaque(px, x, y)) {
+        put(rgba, (y * px.w + x) * STRIDE, colourAt(px, (y * px.w + x) * STRIDE), byteAt(px.rgba, (y * px.w + x) * STRIDE + ALPHA));
+      }
+    }
+  }
+  const fx = Math.trunc(foot[ZERO]), fy = Math.trunc(foot[ONE]);
+  if (fx >= ZERO && fx < px.w) {
+    for (let y = ZERO; y < px.h; y++) put(rgba, (y * px.w + fx) * STRIDE, CROSS, OPAQUE);
+  }
+  if (fy >= ZERO && fy < px.h) {
+    for (let x = ZERO; x < px.w; x++) put(rgba, (fy * px.w + x) * STRIDE, CROSS, OPAQUE);
+  }
+  return { id: "onionFoot", w: px.w, h: px.h, rgba };
+}
+export function opColour(index: number): Rgb {
+  let v = Math.imul(index + ONE, D.opSalt) >>> ZERO;
+  v ^= v >>> 15;
+  const ch = (shift: number): number => 48 + ((v >>> shift) & 191);
+  return [ch(ZERO), ch(8), ch(SHIFT)];
+}
+export function panelOpId(attr: OpIdMap): DebugPanel {
+  const ok = Number.isInteger(attr.w) && Number.isInteger(attr.h) && attr.w > ZERO && attr.h > ZERO && attr.w <= D.maxSide && attr.h <= D.maxSide && attr.opIndex.length >= attr.w * attr.h;
+  if (!ok) return empty("opId");
+  const rgba = new Uint8Array(attr.w * attr.h * STRIDE);
+  for (let i = ZERO; i < attr.w * attr.h; i++) {
+    const owner = attr.opIndex[i] ?? NO_OP;
+    if (owner !== NO_OP) {
+      put(rgba, i * STRIDE, opColour(owner), OPAQUE);
+    }
+  }
+  return { id: "opId", w: attr.w, h: attr.h, rgba };
+}
+export function panelLintOverlay(px: PanelPixels, marks: readonly MarkPixel[]): DebugPanel {
+  if (!usable(px)) return empty("lintOverlay");
+  const rgba = px.rgba.slice(ZERO, px.w * px.h * STRIDE);
+  for (const m of marks) {
+    if (!Number.isInteger(m.x) || !Number.isInteger(m.y) || m.x < ZERO || m.y < ZERO || m.x >= px.w || m.y >= px.h) continue;
+    put(rgba, (m.y * px.w + m.x) * STRIDE, MARK, OPAQUE);
+  }
+  return { id: "lintOverlay", w: px.w, h: px.h, rgba };
+}
+export function debugPanels(px: PanelPixels, foot: readonly [number, number], frames?: OnionFrames): readonly DebugPanel[] {
+  return [panelSilhouette(px), panelValueCheck(px), panelStageZoom(px), panelOnionFoot(px, foot, frames)];
+}
+export function canonicalJson(v: unknown): string {
+  if (Array.isArray(v)) return "[" + v.map((e: unknown) => canonicalJson(e)).join(",") + "]";
+  if (v !== null && typeof v === "object") {
+    const o = v as Record<string, unknown>;
+    return "{" + Object.keys(o).sort().filter((k) => o[k] !== undefined).map((k) => JSON.stringify(k) + ":" + canonicalJson(o[k])).join(",") + "}";
+  }
+  const text = JSON.stringify(v);
+  return text === undefined ? NULL_TEXT : text;
+}
+export const recipeCanonicalHash = (doc: unknown): string => sha256Hex(new TextEncoder().encode(canonicalJson(doc)));
+export function mulberry32(seed: number): () => number {
+  let a = seed >>> ZERO;
+  return () => {
+    a = (a + 0x6d2b79f5) >>> ZERO;
+    let t = a;
+    t = Math.imul(t ^ (t >>> 15), t | ONE);
+    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
+    return (t ^ (t >>> 14)) >>> ZERO;
+  };
+}
+export function variantSeed(canonicalHash: string, baseSeed: number, slot: number): number {
+  const hex = sha256Hex(new TextEncoder().encode(canonicalHash + ":" + String(baseSeed) + ":" + String(slot)));
+  return Number.parseInt(hex.slice(ZERO, D.hashWordHex), SHIFT);
+}
+export function rollVariants(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): RollResult {
+  const checked = validateArtRecipe(doc);
+  if (!checked.ok) return checked;
+  const baseSeed = seed === undefined ? RECIPE_DEFAULT_SEED : seed >>> ZERO, canonicalHash = recipeCanonicalHash(doc), given = params ?? NO_PARAMS;
+  const variants: VariantCandidate[] = [];
+  for (let slot = ZERO; slot < D.variantsCount; slot++) {
+    const vs = variantSeed(canonicalHash, baseSeed, slot), seen = bakeRecipeInspect(checked.recipe, params, vs, tile);
+    if (!seen.ok) return seen;
+    const health = lintArtHealth(seen.baked, seen.attribution), read = gateReadability1x(seen.baked, seen.attribution);
+    const reasons = [...health.findings.filter((f) => f.severity !== "info").map((f) => f.code), ...read.reasons];
+    variants.push({ slot, seed: vs, params: { ...given }, rgba: seen.baked.rgba, w: seen.baked.w, h: seen.baked.h, keeper: health.ok && read.pass, reasons });
+  }
+  return { ok: true, canonicalHash, variants };
+}
+export function pickVariant(roll: RollResult, slot: number): VariantPick | null {
+  if (!roll.ok) return null;
+  const v = roll.variants[slot];
+  return v === undefined ? null : { seed: v.seed, params: { ...v.params } };
+}
diff --git a/src/art/index.ts b/src/art/index.ts
index b541257..ae305e6 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -11,3 +11,4 @@ export { ART_HEALTH_2_DEFAULTS, lintArtHealth, lintArtHealthII, type ArtHealth2C
 export { READABILITY_DEFAULTS, gateReadability1x, type ReadPart, type ReadReason, type ReadabilityMetrics, type ReadabilityOptions, type ReadabilityReport } from "./readability.ts";
 export { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bayer4At, bayerStep, bayerThreshold, textureOffset, type ShadePassOptions, type ShadePixels, type ShadeRect, type ShadeWrap, type StepOffset, type TextureKind, type TextureOptions } from "./shade-modes.ts";
 export { REF_PALETTE_DEFAULTS, deltaE76, downscaleRef, extractRefPalette, guideMask, labToRgb, medianCutLab, rgbToLab, sha256Hex, type Downscaled, type Lab, type PaletteExtract, type RefPixels, type RefRamp, type RefUnderlay } from "./ref-palette.ts";
+export { DEBUG_PANEL_DEFAULTS, canonicalJson, debugPanels, mulberry32, opColour, panelLintOverlay, panelOnionFoot, panelOpId, panelSilhouette, panelStageZoom, panelValueCheck, pickVariant, recipeCanonicalHash, rollVariants, variantSeed, type DebugPanel, type MarkPixel, type OnionFrames, type OpIdMap, type PanelId, type PanelPixels, type RollResult, type VariantCandidate, type VariantPick } from "./debug-panels.ts";
diff --git a/tests/FLOOR b/tests/FLOOR
index 9d354c7..df05bdc 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1655
+1659
diff --git a/tests/art/a1-1g-panels-variants.test.ts b/tests/art/a1-1g-panels-variants.test.ts
new file mode 100644
index 0000000..d1bbe8c
--- /dev/null
+++ b/tests/art/a1-1g-panels-variants.test.ts
@@ -0,0 +1,124 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { DEBUG_PANEL_DEFAULTS, bakeRecipe, canonicalJson, debugPanels, mulberry32, panelLintOverlay, panelOnionFoot, panelOpId, panelSilhouette, panelStageZoom, panelValueCheck, pickVariant, recipeCanonicalHash, rollVariants, variantSeed, type ArtRecipe, type PanelPixels } from "../../src/art/index.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const MOSS = JSON.parse(readFileSync(root + "data/recipes/moss-crate@1.json", "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", MOSS_JCS = "48148adc285cee0a9b20347f9a6a3949f52088f88ac79d672ad30b6d4913ab0b";
+const SLOT_SEEDS: readonly number[] = [579304887, 2103023141, 4000331814, 154446453];
+const MULBERRY: readonly (readonly number[])[] = [[2229262207, 2041592542, 3898099608], [1581644207, 1688439312, 456122127], [4056875948, 1937851906, 699854619], [3961266686, 1536702202, 3759094224]];
+const ZERO = 0, OPAQUE = 255, STRIDE = 4, NO_SEED = 0;
+function img(w: number, h: number, fn: (x: number, y: number) => readonly number[]): PanelPixels {
+  const rgba = new Uint8Array(Math.max(ZERO, w * h) * STRIDE);
+  for (let y = ZERO; y < h; y++) {
+    for (let x = ZERO; x < w; x++) rgba.set(fn(x, y), (y * w + x) * STRIDE);
+  }
+  return { w, h, rgba };
+}
+const at = (p: { readonly w: number; readonly rgba: Uint8Array }, x: number, y: number): number[] => [...p.rgba.slice((y * p.w + x) * STRIDE, (y * p.w + x) * STRIDE + STRIDE)];
+const mossBake = (seed: number) => {
+  const b = bakeRecipe(MOSS, undefined, seed, 32);
+  assert.ok(b.ok);
+  return b.baked;
+};
+test("A1-1g moss-crate bakes unchanged and the canonical hash matches the JCS vector", () => {
+  assert.equal(createHash("sha256").update(mossBake(11).rgba).digest("hex"), MOSS_SHA);
+  assert.equal(recipeCanonicalHash(MOSS), MOSS_JCS);
+  assert.equal(recipeCanonicalHash({ b: 1, a: [true, null, "x"] }), createHash("sha256").update("{\"a\":[true,null,\"x\"],\"b\":1}").digest("hex"));
+  assert.equal(canonicalJson({ z: undefined, a: 1 }), "{\"a\":1}");
+});
+test("A1-1g the 4 UX panels have the expected sizes and colours", () => {
+  const b = mossBake(11), px = { w: b.w, h: b.h, rgba: b.rgba }, before = b.rgba.slice();
+  const panels = debugPanels(px, b.foot);
+  assert.deepEqual(panels.map((p) => p.id), ["silhouette", "valueCheck", "stageZoom", "onionFoot"]);
+  assert.deepEqual(panels.map((p) => [p.w, p.h]), [[b.w, b.h], [b.w, b.h], [b.w * 5 + 1, b.h * 4], [b.w, b.h]]);
+  assert.deepEqual(b.rgba, before);
+  const sil = panelSilhouette(px), val = panelValueCheck(px);
+  const greys = new Set<string>();
+  let black = ZERO;
+  for (let y = ZERO; y < b.h; y++) {
+    for (let x = ZERO; x < b.w; x++) {
+      const s = at(sil, x, y);
+      assert.equal(s[3], OPAQUE);
+      if (px.rgba[(y * b.w + x) * STRIDE + 3] !== ZERO) {
+        assert.deepEqual(s, [ZERO, ZERO, ZERO, OPAQUE]);
+        black++;
+        const v = at(val, x, y);
+        assert.equal(v[0], v[1]);
+        greys.add(v.join(","));
+      } else {
+        assert.deepEqual(s, [242, 238, 240, OPAQUE]);
+      }
+    }
+  }
+  assert.ok(black > ZERO);
+  for (const g of greys) assert.ok(["48,48,48,255", "128,128,128,255", "220,220,220,255"].includes(g));
+  const zoom = panelStageZoom(px);
+  for (let y = ZERO; y < b.h; y++) {
+    for (let x = ZERO; x < b.w; x++) {
+      const src = at(px, x, y), one = at(zoom, x, y);
+      if (src[3] !== ZERO) {
+        assert.deepEqual(one, [src[0], src[1], src[2], OPAQUE]);
+      }
+      for (let dy = ZERO; dy < 4; dy++) {
+        for (let dx = ZERO; dx < 4; dx++) {
+          const big = at(zoom, b.w + 1 + x * 4 + dx, y * 4 + dy);
+          if (src[3] !== ZERO) {
+            assert.deepEqual(big, [src[0], src[1], src[2], OPAQUE]);
+          }
+        }
+      }
+    }
+  }
+  assert.deepEqual(at(zoom, b.w, ZERO), [94, 122, 38, OPAQUE]);
+});
+test("A1-1g the onion panel draws the foot crosshair and tinted adjacent frames, and degenerate inputs stay bounded", () => {
+  const cur = img(5, 5, (x, y) => (x === 2 && y === 2 ? [10, 200, 10, OPAQUE] : [ZERO, ZERO, ZERO, ZERO]));
+  const prev = img(5, 5, (x, y) => (x === 1 && y === 2 ? [10, 10, 10, OPAQUE] : [ZERO, ZERO, ZERO, ZERO]));
+  const on = panelOnionFoot(cur, [2, 4], { prev });
+  assert.deepEqual(at(on, 2, 2), [208, 58, 46, OPAQUE]);
+  assert.deepEqual(at(on, 2, 0), [208, 58, 46, OPAQUE]);
+  assert.deepEqual(at(on, 0, 4), [208, 58, 46, OPAQUE]);
+  const g = at(on, 1, 2);
+  assert.ok((g[0] ?? ZERO) > (g[1] ?? ZERO) && g[3] === OPAQUE);
+  assert.deepEqual(at(on, 4, 0), [ZERO, ZERO, ZERO, ZERO]);
+  const off = panelOnionFoot(cur, [99, 99]);
+  assert.deepEqual(at(off, 2, 2), [10, 200, 10, OPAQUE]);
+  for (const bad of [{ w: 0, h: 3, rgba: new Uint8Array(ZERO) }, { w: 3, h: 0, rgba: new Uint8Array(ZERO) }, { w: 4, h: 4, rgba: new Uint8Array(3) }, { w: 257, h: 1, rgba: new Uint8Array(ZERO) }]) {
+    for (const p of debugPanels(bad, [0, 0])) assert.deepEqual([p.w, p.h, p.rgba.length], [ZERO, ZERO, ZERO]);
+    assert.equal(panelLintOverlay(bad, [{ x: 0, y: 0 }]).w, ZERO);
+  }
+  const ids = panelOpId({ w: 2, h: 1, opIndex: Int16Array.from([-1, 3]) });
+  assert.deepEqual(at(ids, 0, 0), [ZERO, ZERO, ZERO, ZERO]);
+  assert.equal(at(ids, 1, 0)[3], OPAQUE);
+  assert.deepEqual(panelOpId({ w: 2, h: 1, opIndex: Int16Array.from([-1, 3]) }), ids);
+  assert.equal(panelOpId({ w: 3, h: 3, opIndex: new Int16Array(2) }).w, ZERO);
+  const over = panelLintOverlay(cur, [{ x: 2, y: 2 }, { x: 9, y: 9 }, { x: -1, y: 0 }]);
+  assert.deepEqual(at(over, 2, 2), [232, 106, 154, OPAQUE]);
+});
+test("A1-1g Roll 4 returns exactly 4 deterministic candidates with the contract slot seeds and never mutates the recipe", () => {
+  const before = JSON.stringify(MOSS), roll = rollVariants(MOSS, { moss: 1 }, ZERO, 32);
+  assert.ok(roll.ok);
+  assert.equal(JSON.stringify(MOSS), before);
+  assert.equal(roll.canonicalHash, MOSS_JCS);
+  assert.equal(roll.variants.length, DEBUG_PANEL_DEFAULTS.variantsCount);
+  assert.deepEqual(roll.variants.map((v) => v.seed), SLOT_SEEDS);
+  assert.deepEqual(rollVariants(MOSS, { moss: 1 }, undefined, 32), roll);
+  for (const [slot, v] of roll.variants.entries()) {
+    assert.equal(v.slot, slot);
+    assert.equal(variantSeed(MOSS_JCS, ZERO, slot), SLOT_SEEDS[slot]);
+    const next = mulberry32(v.seed);
+    assert.deepEqual([next(), next(), next()], MULBERRY[slot]);
+    assert.deepEqual(v.rgba, mossBake(v.seed).rgba);
+    assert.deepEqual(v.params, { moss: 1 });
+    assert.equal(typeof v.keeper, "boolean");
+  }
+  const pick = pickVariant(roll, 2);
+  assert.deepEqual(pick, { seed: SLOT_SEEDS[2] ?? NO_SEED, params: { moss: 1 } });
+  assert.equal(pickVariant(roll, 4), null);
+  const bad = rollVariants({ kind: "nope" }, undefined, ZERO, 32);
+  assert.equal(bad.ok, false);
+  assert.equal(pickVariant(bad, ZERO), null);
+});
```
