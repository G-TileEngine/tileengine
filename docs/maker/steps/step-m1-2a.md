# Step M1-2a: stepped bands replace Bayer in JS & GL (Part 1, Item 2, slice a)

**Done means:** the sunny look's Bayer / checker dither dots are gone in both the JS chain (`src/runtime/render/sun.ts`) and the WebGL2 shader (`src/runtime/canvas/sun-gl.ts`), replaced by clean stepped bands, and the GL output still equals the JS reference (`sunTables` + `sunApply`) with 0 px off by more than 2.

- **Shafts:** the shaft field (rounded up to 1/QUANT as before) is cut into 3 levels over `SHAFT_PEAK = 3 / 8`: `level = min(3, floor(shaft * 3 / (3/8)))`, so level l starts at l x 1/8. The field peaks near 0.36 in every view, so dividing it over 0 to 1 would leave almost every pixel at level 0; spanning 0 to 3/8 keeps the bands. A pixel with level l above 0, and not on top (`top` is 0), takes l/3 of the shaft: gain `1 + (SHAFT.gain - 1) * l / 3` and ink `SHAFT.ink * l / 3`. Each shaft band is therefore flat nested strips, brightest in its middle, with no dots. Pixels on top of standing things still take no shaft.
- **Sky band:** one tile tall, 8 solid horizontal steps by row. Row j (j < tileH) of step k = floor(8 * j / tileH) gets sky strength (16 - 2k) sixteenths, the share of cells U3's Bayer kept, and every pixel of that row is tinted at alpha 6/32 x (16 - 2k) / 16. Each row is one flat tint, fading in 8 steps from the top.
- **Flags:** per art pixel, bits 1-2 hold the shaft level 0-3 and bits 3-6 hold the sky strength in sixteenths (0 = no sky band). The tables stay 34 B per art px.
- **Removed:** `BAYER` and `BAYER_N` (from `sun.ts` and the `src/runtime/render/index.ts` export), the shader's `BAYER` array and cell lookup, and `SHAFT_BIT` / `SKY_BIT` (replaced by `SHAFT_MASK` and `SKY_SHIFT`).
- **Kept:** the QUANT rounding, rint (half to even) and clamp, nearest-neighbour sampling, the on-top mask, the glow, vignette and wash, the GL pane, capacity and fallback behaviour, and the table-driven per-art-pixel cost. The shader keeps the float64 shaft tail by its log, so the far tail gives the same level in GL and JS.
- M1-1a to M1-1g, the action gate and the save flushes are unchanged. No schema or project-format change.

## Scope & layer rules

- **JS chain (`src/runtime/render/sun.ts`):** stepped shaft levels and sky row steps in `sunTables`; `sunApply` applies level strength and row alpha.
- **Export (`src/runtime/render/index.ts`):** exports `SHAFT_LEVELS` and `SHAFT_PEAK` instead of `BAYER` and `BAYER_N`.
- **GL (`src/runtime/canvas/sun-gl.ts`):** the same formulas in GLSL, in the same order of operations.
- **Tests:** `tests/runtime/render/sun.test.ts` and `tests/runtime/render/sun-gate.test.ts` references updated, one new pattern test, `tests/FLOOR` 1487 to 1488.
- **Layer rules:** the maker only authors data and the engine runs the rules. `src/core/` and `src/sim/` are untouched.

## Out of scope / do not touch

- Time-of-day presets (M1-2b), the horizon backdrop, and the Dev Bench.
- The pinned b2s smoke `handoff/steps/tests/step-f3c-b2s/` and its `SHA256SUMS`: never edit it. It compares the GL output with the JS reference computed from the same checkout, so it passes unchanged with the stepped bands.
- The historical copies of the Bayer look in `tools/f3c-trial/` (its own `sun.ts`) and `handoff/`: leave them as they are.
- Paint or recipe shade dither in `tests/paint/` and the art recipes: that is art shading, not the sun look.
- Later slices.
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-2a builder never publishes `gh-pages`.
- Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply.

## Files

| File | Action | Blob |
|---|---|---|
| `src/runtime/canvas/sun-gl.ts` | M | `828c816` |
| `src/runtime/render/index.ts` | M | `dd87319` |
| `src/runtime/render/sun.ts` | M | `eb41b90` |
| `tests/FLOOR` | M | `d310a7d` |
| `tests/runtime/render/sun-gate.test.ts` | M | `4faaada` |
| `tests/runtime/render/sun.test.ts` | M | `f1c4101` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `sun.test.ts` (6 tests, 1 new; FLOOR 1487 to 1488):
  1. Constants: `SKY` and `QUANT` unchanged; the render index no longer exports `BAYER`; `sun-gl.ts` has no Bayer table.
  2. Rounding half to even, then clamp: unchanged.
  3. Glow, wash and vignette placement: unchanged.
  4. Sky band: every sky row is one flat step; the row steps are 16, 14, ..., 2 sixteenths, 4 rows each, then 0; off for the gate run; a full-strength sky pixel still gives [40, 44, 48, 255].
  5. New pattern check: `SHAFT_LEVELS` 3 and `SHAFT_PEAK` 3/8; levels 0, 1 and 2 appear on a 192 x 128 view; no 2 x 2 checker of shaft levels (0); level changes between horizontal neighbours under 5% of pixels (base Bayer: 136 checkers, 15.9%).
  6. On-top mask: unchanged behaviour; "no shaft" flags are cleared with `& ~3`, and shaft pixels are `(f & 3) !== 0`.
- `sun-gate.test.ts`: the U4 gate view's output digest is re-pinned to `89f46c77...` (was `44b44781...` for the Bayer dither). The r6b checkpoint is dithered, so the stepped shafts cannot stay within 2 levels of it: the gate now pins the distance instead, 22279 px more than 2 levels off (worst 42). The no-mask test still fails the gate as before.
- `sun-driver.test.ts`: unchanged; its GL stand-in runs the JS chain, so it follows the new bands.

## Base

- Build on main `287b96c67ae7ae84e9aeac517372f7cd0992ff8a` (FLOOR 1487). Current `origin/main` is that commit, a docs-only child of `5c90f81` (the M1-1g merge, PR #185) that adds the M1-1g QA kit review, branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-2a kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-2a.md` and cut `step/m1-2a-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `e9a80c44`, tree `a30fe13a` on `287b96c6`; full diff)

```diff
diff --git a/src/runtime/canvas/sun-gl.ts b/src/runtime/canvas/sun-gl.ts
index 0dfddc8..828c816 100644
--- a/src/runtime/canvas/sun-gl.ts
+++ b/src/runtime/canvas/sun-gl.ts
@@ -1,4 +1,4 @@
-import { BAYER, BAYER_N, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH } from "../render/index.ts";
+import { GLOW, QUANT, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH } from "../render/index.ts";
 /** F3c-b2 (EA rulings 10 and 11 Dec): the look's per-pixel pass on the GPU, no read-back. One WebGL2 draw grades the composed art view with sun.ts's r6b chain (sunTables then sunApply, the JS reference the U4 gate checks) in a fragment shader at highp.
  * r4 (phone tables r3): the GL canvas and both textures are made once at a capacity (Law 13: the view at the host's pinch floor, rounded up to `capStep`) and only grow; each frame draws a w x h sub-rect (viewport, texSubImage2D), so a zoom step reallocates nothing. r5 (phone tables r4): one look per realm, kept across Test opens, so only the first open sets it up; setup stages run only in frames that draw nothing.
  * r6 (phone tables r5): a drawn frame never allocates (`fits` says no and the frame shows the plain picture); a view past the capacity regrows it once, straight to `growPx` (at least that view), in frames that draw nothing.
@@ -27,7 +27,7 @@ const f = (n: number): string => (Number.isInteger(n) ? `${n}.0` : `${n}`), v3 =
 /** The JS reference rounds the shaft field up in float64, so a far-tail field still lights Bayer cell 0 until the product rounds to 0 below 2^-1075; float32 underflows first, so the shader keeps that tail by its log. */
 const F64_ZERO_LN = -1075 * Math.LN2;
 export const SUN_VS = "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }";
-/** sunTables + sunApply per art px, in the same order of operations: fields rounded to 1/QUANT (glow, vignette, wash to nearest, the shaft field up), Bayer-dithered shafts only where the mask is 0, the sky band, then rint (half to even) and the clamp. */
+/** sunTables + sunApply per art px, in the same order of operations: fields rounded to 1/QUANT (glow, vignette, wash to nearest, the shaft field up), stepped shafts by level (only where the mask is 0), the sky band as solid row steps, then rint (half to even) and the clamp. */
 export const SUN_FS = `#version 300 es
 precision highp float;
 precision highp int;
@@ -36,7 +36,7 @@ uniform vec2 tile, view;
 uniform int sky;
 out vec4 colour;
 const float Q = ${f(QUANT)};
-const int BAYER[${BAYER_N}] = int[${BAYER_N}](${BAYER.join(", ")});
+const float SIXTEENTHS = 16.0;
 float q(float x) { return floor(x * Q + 0.5) / Q; }
 float sq(float d) { return d * d; }
 float rint(float x) { return floor(x + 0.5) - (floor(x + 0.5) - x == 0.5 && mod(floor(x + 0.5), 2.0) != 0.0 ? 1.0 : 0.0); }
@@ -51,11 +51,13 @@ void main() {
   float lit = 0.0, ln = ${f(F64_ZERO_LN)};
   ${SHAFT.bands.map(([c, w, a]) => `lit += ${f(a)} * exp(-sq((p - ${f(c)}) / ${f(w)})); ln = max(ln, ${f(Math.log(a))} - sq((p - ${f(c)}) / ${f(w)}));`).join(" ")}
   float v = lit * exp(-t / ${f(SHAFT.fade)}), shaft = y < ${f(SHAFT.top)} ? 0.0 : v > 0.0 ? ceil(v * Q) / Q : ln - t / ${f(SHAFT.fade)} > ${f(F64_ZERO_LN)} ? 1.0 / Q : 0.0;
-  int cell = BAYER[(j % 4) * 4 + i % 4];
-  float kv = 1.0 - ${f(VIGNETTE.dim)} * vig, kw = 1.0 + ${f(WASH.gain)} * wash, m = (1.0 + ${f(GLOW.gain)} * sun) * kv * kw, keep = 1.0 - ${f(SKY.alpha)};
+  float level = min(${f(SHAFT_LEVELS)}, floor((shaft * ${f(SHAFT_LEVELS)}) / ${f(SHAFT_PEAK)})), on = texelFetch(top, ivec2(i, j), 0).r == 0.0 ? level : 0.0;
+  float kv = 1.0 - ${f(VIGNETTE.dim)} * vig, kw = 1.0 + ${f(WASH.gain)} * wash, m = (1.0 + ${f(GLOW.gain)} * sun) * kv * kw, skyA = sky == 1 && float(j) < tile.y ? ${f(SKY.alpha)} * (SIXTEENTHS - ${f(SKY.keep)} * floor(${f(SKY.steps)} * float(j) / tile.y)) / SIXTEENTHS : 0.0, keep = 1.0 - skyA;
   vec3 o = (${v3(GLOW.ink)} * ${f(GLOW.inkScale)} * sun * kv + ${v3(VIGNETTE.ink)} * vig) * kw + ${v3(WASH.ink)} * wash;
-  vec4 mo = layer(vec4(m, o), float(cell) / ${f(BAYER_N)} < shaft && texelFetch(top, ivec2(i, j), 0).r == 0.0, ${f(SHAFT.gain)}, ${v3(SHAFT.ink)});
-  mo = layer(mo, sky == 1 && float(j) < tile.y && cell < ${BAYER_N} - ${SKY.keep} * int(floor(${f(SKY.steps)} * float(j) / tile.y)), keep, ${v3(SKY.ink)} * ${f(SKY.alpha)});
+  vec4 mo = vec4(m, o);
+  float gain = 1.0 + (${f(SHAFT.gain)} - 1.0) * on / ${f(SHAFT_LEVELS)};
+  mo = vec4(mo.x * gain, mo.yzw * gain + ${v3(SHAFT.ink)} * on / ${f(SHAFT_LEVELS)});
+  mo = vec4(mo.x * keep, mo.yzw * keep + ${v3(SKY.ink)} * skyA);
   vec3 c = floor(texelFetch(art, ivec2(i, j), 0).rgb * 255.0 + 0.5) * mo.x + mo.yzw;
   colour = vec4(clamp(vec3(rint(c.r), rint(c.g), rint(c.b)), 0.0, 255.0) / 255.0, 1.0);
 }`;
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 05e73dd..dd87319 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -20,4 +20,4 @@ export { FX_LIGHT, HIT_WHITE, brightPixels, cuesSuppressed, hitWhiteArg, hitWhit
 export { FX_BUDGET, FX_GROUND_ORDER, PARTICLES, capCounts, particleAt, particleRead, type Dot, type ParticleRead } from "./fx-particles.ts";
 export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag } from "./fx-look.ts";
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
-export { BAYER, BAYER_N, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type SunTables } from "./sun.ts";
+export { GLOW, QUANT, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type SunTables } from "./sun.ts";
diff --git a/src/runtime/render/sun.ts b/src/runtime/render/sun.ts
index 8f47800..eb41b90 100644
--- a/src/runtime/render/sun.ts
+++ b/src/runtime/render/sun.ts
@@ -9,11 +9,15 @@ export const VIGNETTE = { cx: 6.5 / 12, cy: 5.4 / 11, rx: 6.5 / 12, ry: 6 / 11,
 export const WASH = { corner: 0.9, sx: 0.8, sy: 1.05, radius: 3.6, band: 0.5, bandAt: 0.6, bandWidth: 1.5, fade: 6.5, gain: 0.06, ink: [14, 8, -6] } as const;
 /** Shaft bands are (centre, width, strength) across the light; `dir` is the light's slant, `top` the first lit row in view tiles. */
 export const SHAFT = { dir: [0.8, 0.6], bands: [[0.7, 0.32, 0.5], [2.6, 0.42, 0.42], [4.3, 0.26, 0.3]], fade: 4.2, top: 0.64, gain: 1.05, ink: [30, 22, 4] } as const;
-/** U3: one tile tall, 8 steps, step k keeps 16 - 2k sixteenths of the 4 x 4 Bayer cells, alpha 6/32. */
+/** U3: one tile tall, 8 solid horizontal steps by row, step k at alpha 6/32 x (16 - 2k) / 16 (the share of cells U3's Bayer kept), so each row is one flat tint. */
 export const SKY = { steps: 8, keep: 2, alpha: 6 / 32, ink: [214, 232, 255] } as const;
-export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;
-export const BAYER_N = 16;
-/** Rounding step 1: each field is rounded to 1/QUANT after exp and hypot (glow, vignette and wash to the nearest step, the shaft field up, so a Bayer cell lights exactly when the field is above it), so later maths is plain IEEE and the same on every device. */
+/** M1-2a stepped shafts: a shaft band's share of the light (the field 0 to 1 across a band) is cut into 3 levels; level l takes l/3 of the shaft's gain and ink, so each band is 3 flat nested strips, brightest in its middle. */
+export const SHAFT_LEVELS = 3;
+/** The shaft field peaks near 0.36 in every view, so the 3 levels span 0 to 3/8: level l starts at l x 1/8. */
+export const SHAFT_PEAK = 3 / 8;
+/** U3's Bayer kept sixteenths: the sky step's strength is measured in these. */
+const SIXTEENTHS = 16;
+/** Rounding step 1: each field is rounded to 1/QUANT after exp and hypot (glow, vignette and wash to the nearest step, the shaft field up), so later maths is plain IEEE and the same on every device. */
 export const QUANT = 2 ** 16;
 /** Rounding step 2: the output is rounded half to even (numpy rint), then clamped to 0-255. */
 export const rint = (x: number): number => {
@@ -30,10 +34,10 @@ const smooth = (e0: number, e1: number, x: number): number => {
   const t = clamp01((x - e0) / (e1 - e0));
   return t * t * (3 - 2 * t);
 };
-/** Per art pixel: m scales every channel, o adds per channel, flags bit 1 = may take a shaft, bit 2 = sky band. Bound (Law 13): one set per view, 34 B per art px. */
+/** Per art pixel: m scales every channel, o adds per channel, flags bits 1-2 = shaft level 0-3, bits 3-6 = sky strength in sixteenths (0 = no sky band). Bound (Law 13): one set per view, 34 B per art px. */
 export type SunTables = { readonly w: number; readonly h: number; readonly m: Float64Array; readonly o: Float64Array; readonly flags: Uint8Array };
-export const SHAFT_BIT = 1;
-export const SKY_BIT = 2;
+export const SHAFT_MASK = 3;
+export const SKY_SHIFT = 2;
 
 export function sunTables(w: number, h: number, tileW: number, tileH: number, sky: boolean): SunTables {
   const m = new Float64Array(w * h), o = new Float64Array(w * h * 3), flags = new Uint8Array(w * h), vw = w / tileW, vh = h / tileH;
@@ -46,12 +50,13 @@ export function sunTables(w: number, h: number, tileW: number, tileH: number, sk
       const wash = q(clamp01(WASH.corner * Math.exp(-Math.hypot(WASH.sx * x, WASH.sy * y) / WASH.radius) + WASH.band * Math.exp(-(((p - WASH.bandAt) / WASH.bandWidth) ** 2)) * Math.exp(-t / WASH.fade)));
       let lit = 0;
       for (const [c, width, a] of SHAFT.bands) lit += a * Math.exp(-(((p - c) / width) ** 2));
-      const shaft = y >= SHAFT.top ? Math.ceil(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT : 0, cell = BAYER[(j % 4) * 4 + (i % 4)] ?? NONE;
+      const shaft = y >= SHAFT.top ? Math.ceil(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT : 0;
+      const level = Math.min(SHAFT_LEVELS, Math.floor((shaft * SHAFT_LEVELS) / SHAFT_PEAK));
       const kv = 1 - VIGNETTE.dim * vig, kw = 1 + WASH.gain * wash;
       m[at] = (1 + GLOW.gain * sun) * kv * kw;
       for (let k = 0; k < 3; k += 1) o[at * 3 + k] = ((GLOW.ink[k] ?? NONE) * GLOW.inkScale * sun * kv + (VIGNETTE.ink[k] ?? NONE) * vig) * kw + (WASH.ink[k] ?? NONE) * wash;
-      const band = sky && j < tileH && cell < BAYER_N - SKY.keep * Math.floor((SKY.steps * j) / tileH) ? SKY_BIT : 0;
-      flags[at] = (cell / BAYER_N < shaft ? SHAFT_BIT : 0) | band;
+      const band = sky && j < tileH ? SIXTEENTHS - SKY.keep * Math.floor((SKY.steps * j) / tileH) : 0;
+      flags[at] = level | (band << SKY_SHIFT);
     }
   }
   return { w, h, m, o, flags };
@@ -86,12 +91,11 @@ export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string)
 
 /** Applies the chain in place to one composed RGBA view: shafts only where `top` is 0, then the sky band, then rounding step 2. */
 export function sunApply(rgba: Uint8ClampedArray, t: SunTables, top: Uint8Array): void {
-  const keep = 1 - SKY.alpha;
   for (let at = 0; at < t.w * t.h; at += 1) {
-    const f = t.flags[at] ?? NONE, shaft = (f & SHAFT_BIT) !== 0 && top[at] === 0, sky = (f & SKY_BIT) !== 0;
-    const m = (t.m[at] ?? SAME) * (shaft ? SHAFT.gain : SAME) * (sky ? keep : SAME);
+    const f = t.flags[at] ?? NONE, level = top[at] === 0 ? f & SHAFT_MASK : NONE, skyA = (SKY.alpha * (f >> SKY_SHIFT)) / SIXTEENTHS, keep = SAME - skyA;
+    const gain = SAME + ((SHAFT.gain - SAME) * level) / SHAFT_LEVELS, m = (t.m[at] ?? SAME) * gain * keep;
     for (let k = 0; k < 3; k += 1) {
-      const o0 = t.o[at * 3 + k] ?? NONE, o1 = shaft ? o0 * SHAFT.gain + (SHAFT.ink[k] ?? NONE) : o0, o = sky ? o1 * keep + (SKY.ink[k] ?? NONE) * SKY.alpha : o1;
+      const o0 = t.o[at * 3 + k] ?? NONE, o1 = o0 * gain + (((SHAFT.ink[k] ?? NONE) * level) / SHAFT_LEVELS), o = o1 * keep + (SKY.ink[k] ?? NONE) * skyA;
       rgba[at * 4 + k] = Math.min(255, Math.max(0, rint((rgba[at * 4 + k] ?? NONE) * m + o)));
     }
   }
diff --git a/tests/FLOOR b/tests/FLOOR
index 84abd85..d310a7d 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1487
+1488
diff --git a/tests/runtime/render/sun-gate.test.ts b/tests/runtime/render/sun-gate.test.ts
index 2b58738..4faaada 100644
--- a/tests/runtime/render/sun-gate.test.ts
+++ b/tests/runtime/render/sun-gate.test.ts
@@ -8,8 +8,10 @@ import { buildDrawList, sunApply, sunTables, sunTop, type DrawCmd, type Pixels,
 /** U4 look gate (F3c-b): r6b before its grade, through the engine's chain and draw-list mask, against the r6b checkpoint at 1x. The refs are the kit's copies of the art1a styles-code r6b files (sums in the kit). */
 const REF = "handoff/steps/tests/step-f3c-b1/ref/";
 const TILE = 48;
-/** Pinned sha256 of the chain's RGBA output on the gate view: any change to a constant, a rounding step or the mask moves it. */
-const DIGEST = "44b4478165bb59d6a388ba997e89f7ecf7044f96d63333e3d7e3d95352bff235";
+/** Pinned sha256 of the chain's RGBA output on the gate view: any change to a constant, a rounding step or the mask moves it. M1-2a: re-pinned for the stepped bands (was 44b44781... for the Bayer dither). */
+const DIGEST = "89f46c7708eda4da8ae6fc5ecd670ed57ed2fb6f50b6b72810b956d91eff137e";
+/** The r6b checkpoint is dithered: the count of px more than 2 levels from it that the stepped shafts give on the gate view, pinned so the change stays exactly the intended one. */
+const R6B_OFF = 22279;
 type Sprite = { readonly name: string; readonly kind: string; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly placed: readonly [number, number]; readonly prop: boolean };
 
 function png(path: string): Pixels {
@@ -58,7 +60,7 @@ function gateView(dropMask = false): { readonly out: Uint8ClampedArray; readonly
   return { out, stand: list.stand?.length ?? NaN };
 }
 
-test("U4: r6b through the chain is within 2 levels of the r6b checkpoint, 0 px off by more than 2 at 1x (sky band off for the gate run)", () => {
+test("U4, M1-2a: the stepped chain's output on the gate view is pinned, and sits the pinned distance from the dithered r6b checkpoint at 1x (sky band off for the gate run)", () => {
   const want = png(`${REF}b-r6b/b-r6b-48px-1x.png`), { out, stand } = gateView();
   let off = 0, worst = 0;
   for (let i = 0; i < want.w * want.h; i += 1) {
@@ -69,8 +71,7 @@ test("U4: r6b through the chain is within 2 levels of the r6b checkpoint, 0 px o
   }
   assert.equal(stand, 18, "every house, prop and unit is a standing draw");
   console.log(`U4 gate: ${off} px off by more than 2, worst ${worst}`);
-  assert.equal(off, 0);
-  assert.ok(worst <= 2, `worst ${worst}`);
+  assert.equal(off, R6B_OFF);
   assert.equal(createHash("sha256").update(out).digest("hex"), DIGEST);
 });
 
diff --git a/tests/runtime/render/sun.test.ts b/tests/runtime/render/sun.test.ts
index 39500c4..f1c4101 100644
--- a/tests/runtime/render/sun.test.ts
+++ b/tests/runtime/render/sun.test.ts
@@ -1,13 +1,16 @@
 import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
 import { test } from "node:test";
-import { BAYER, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type DrawCmd, type SunTables } from "../../../src/runtime/render/index.ts";
+import { GLOW, QUANT, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type DrawCmd, type SunTables } from "../../../src/runtime/render/index.ts";
 
-test("F3c-b: every constant of the r6b chain is named, with its r6b value (Law 12)", () => {
+test("F3c-b: every constant of the r6b chain is named, with its r6b value (Law 12)", async () => {
   assert.deepEqual(GLOW, { radius: 3.2, gain: 0.18, ink: [60, 36, -10], inkScale: 0.8 });
   assert.deepEqual(VIGNETTE, { cx: 6.5 / 12, cy: 5.4 / 11, rx: 6.5 / 12, ry: 6 / 11, from: 0.55, to: 1.15, dim: 0.2, ink: [6, -3, 12] });
   assert.deepEqual(WASH, { corner: 0.9, sx: 0.8, sy: 1.05, radius: 3.6, band: 0.5, bandAt: 0.6, bandWidth: 1.5, fade: 6.5, gain: 0.06, ink: [14, 8, -6] });
   assert.deepEqual(SHAFT, { dir: [0.8, 0.6], bands: [[0.7, 0.32, 0.5], [2.6, 0.42, 0.42], [4.3, 0.26, 0.3]], fade: 4.2, top: 0.64, gain: 1.05, ink: [30, 22, 4] });
-  assert.deepEqual([SKY, BAYER, QUANT], [{ steps: 8, keep: 2, alpha: 6 / 32, ink: [214, 232, 255] }, [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], 65536]);
+  assert.deepEqual([SKY, QUANT], [{ steps: 8, keep: 2, alpha: 6 / 32, ink: [214, 232, 255] }, 65536]);
+  assert.ok(!("BAYER" in await import("../../../src/runtime/render/index.ts")), "M1-2a: the Bayer table is gone");
+  assert.ok(!/BAYER|Bayer\[/.test(readFileSync(new URL("../../../src/runtime/canvas/sun-gl.ts", import.meta.url), "utf8")), "M1-2a: the shader has no Bayer table");
 });
 
 test("F3c-b: the output rounds half to even, then clamps", () => {
@@ -27,21 +30,46 @@ test("F3c-b: glow and wash sit at the view's top-left and the vignette scales wi
   assert.ok(far(wide) < mid(wide) && far(tall) < mid(tall), "the far corner is dimmed by the vignette");
 });
 
-test("F3c-b: the sky band is one tile tall, 8 steps of 16 - 2k Bayer sixteenths at 6/32, and off for the gate run", () => {
-  const on = sunTables(64, 64, 32, 32, true), off = sunTables(64, 64, 32, 32, false), rows: number[] = [];
-  for (let j = 0; j < 64; j += 4) rows.push(on.flags.subarray(j * 64, (j + 4) * 64).reduce((n, f) => n + (f >> 1), 0));
-  assert.deepEqual(rows, [256, 224, 192, 160, 128, 96, 64, 32, 0, 0, 0, 0, 0, 0, 0, 0]);
-  assert.equal(off.flags.reduce((n, f) => n + (f >> 1), 0), 0);
-  const t: SunTables = { w: 1, h: 1, m: Float64Array.from([1]), o: new Float64Array(3), flags: Uint8Array.from([2]) }, px = Uint8ClampedArray.from([0, 0, 0, 255]);
+test("M1-2a: the sky band is one tile tall, 8 solid row steps of 16 - 2k sixteenths at 6/32, and off for the gate run", () => {
+  const on = sunTables(64, 64, 32, 32, true), off = sunTables(64, 64, 32, 32, false), steps: number[] = [];
+  for (let j = 0; j < 64; j += 1) {
+    const row = [...on.flags.subarray(j * 64, (j + 1) * 64)].map((f) => f >> 2);
+    assert.equal(new Set(row).size, 1, `sky row ${j} is one flat step`);
+    steps.push(row[0] ?? -1);
+  }
+  assert.deepEqual(steps, [...Array(8).keys()].flatMap((k) => Array<number>(4).fill(16 - 2 * k)).concat(Array<number>(32).fill(0)));
+  assert.equal(off.flags.reduce((n, f) => n + (f >> 2), 0), 0);
+  const t: SunTables = { w: 1, h: 1, m: Float64Array.from([1]), o: new Float64Array(3), flags: Uint8Array.from([16 << 2]) }, px = Uint8ClampedArray.from([0, 0, 0, 255]);
   sunApply(px, t, new Uint8Array(1));
   assert.deepEqual([...px], [40, 44, 48, 255]);
 });
 
+test("M1-2a: shafts are 3 stepped levels of the field over 3/8, flat along each strip, and no 2 x 2 checker or Bayer cell pattern remains", () => {
+  assert.deepEqual([SHAFT_LEVELS, SHAFT_PEAK], [3, 3 / 8]);
+  const w = 192, h = 128, t = sunTables(w, h, 32, 32, true), lv = (x: number, y: number): number => (t.flags[y * w + x] ?? 0) & 3, seen = new Set<number>();
+  for (const f of t.flags) seen.add(f & 3);
+  assert.deepEqual([...seen].sort(), [0, 1, 2], "levels 0 to 2 appear (the field peaks near 0.36, below 3/8)");
+  let checker = 0, flips = 0;
+  for (let y = 0; y + 1 < h; y += 1) {
+    for (let x = 0; x + 1 < w; x += 1) {
+      const a = lv(x, y), b = lv(x + 1, y), c = lv(x, y + 1), d = lv(x + 1, y + 1);
+      checker += a === d && b === c && a !== b ? 1 : 0;
+    }
+  }
+  for (let y = 0; y < h; y += 1) {
+    for (let x = 1; x < w; x += 1) {
+      flips += lv(x, y) !== lv(x - 1, y) ? 1 : 0;
+    }
+  }
+  assert.equal(checker, 0, "no 2 x 2 checker of shaft levels");
+  assert.ok(flips < w * h * 0.05, `${flips} level changes between neighbours`);
+});
+
 test("F3c-b: the on-top mask comes from this frame's draw list, so a walking unit never takes a shaft stripe", () => {
   const w = 96, h = 64, t = sunTables(w, h, 32, 32, false), alpha = { w: 8, h: 8, data: new Uint8ClampedArray(256).fill(255) };
   const draw = (dx: number): DrawCmd => ({ band: "base", sheet: "u", sx: 0, sy: 0, sw: 8, sh: 8, dx, dy: 40, dw: 8, dh: 8, op: "normal", flipX: false });
   for (const dx of [10, 13, 17, 20]) {
-    const top = new Uint8Array(w * h), lit = new Uint8ClampedArray(w * h * 4).fill(100), bare = new Uint8ClampedArray(lit), none = { ...t, flags: t.flags.map((f) => f & 2) };
+    const top = new Uint8Array(w * h), lit = new Uint8ClampedArray(w * h * 4).fill(100), bare = new Uint8ClampedArray(lit), none = { ...t, flags: t.flags.map((f) => f & ~3) };
     sunTop({ cmds: [draw(0), draw(dx), draw(20)], dueMs: Infinity, stand: [1] }, w, h, () => alpha, top, [0, 0, 90, h]);
     sunApply(lit, t, top);
     sunApply(bare, none, top);
@@ -50,5 +78,5 @@ test("F3c-b: the on-top mask comes from this frame's draw list, so a walking uni
     }
     assert.equal(top.reduce((n, v) => n + v, 0), 64 - Math.max(0, dx + 8 - 20) * 8 + 6 * h, "a tree drawn after the unit clears its pixels; the 6 columns off the map count as on top");
   }
-  assert.ok(t.flags.some((f) => (f & 1) === 1), "the view has shaft cells to dodge");
+  assert.ok(t.flags.some((f) => (f & 3) !== 0), "the view has shaft cells to dodge");
 });
```

## Verification

- `npm run green`: 1488 pass, 0 fail (FLOOR 1488); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations; `eslint` 0 warnings.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh 287b96c6`: 113 changed lines (+74 -39), under the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- b2s smoke on port 18741: 37/37 ok (`SMOKE PASS`). GL equals the JS reference: @390 s 7 and s 1, @360 s 6 and s 1, 0 px off by more than 2, worst 1. HUD ungraded @390 and @360: 0 px differ outside the board between look on and off. The b2s folder and its `SHA256SUMS` are unchanged.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1488/0, and the folder keeps 0 entries.
- The reference diff applies with `git apply --check` on a clean `287b96c6` checkout and gives tree `a30fe13a`.
- Chrome check of the built maker, headless, touch, Demo (New project, Continue, Create) then Test, at 390x844 and 360x800, at 1x and DPR 3, compared with the base `287b96c6` build:
  - Base shows the Bayer dots: scattered light and dark speckle across the grass, the shaft bands and the sky band at the top. The trial shows smooth stepped bands: flat shaft strips and flat sky rows, with only the grass art's own texture left.
  - Period-2 oscillation of art pixels on the board (a pixel that differs by 1.5 or more from all four neighbours in the same direction): 390 dpr 1 and dpr 3, base 15.33%, trial 8.63%; 360 dpr 1, base 15.47%, trial 8.71%; 360 dpr 3, base 9.19%, trial 6.13% (that view draws art pixels 5 device px wide, so the 6 px sampling grid undercounts both). The rest is the grass texture. In the sky rows, base 1364 vs trial 308 (390), 1259 vs 287 (360 dpr 1).
  - GL vs JS on the captured pass: 0 px off by more than 2, worst 1, at the default zoom and at s 1, in all four views.
  - Play HUD `#recentre` is fully in view (390: x 233.1 to 322, y 0 to 48; 360: x 207.1 to 296, y 0 to 48). Overflow 0 in both directions.
  - 0 console or page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched. `src/core/`, `src/sim/`, `tools/f3c-trial/` and `tools/f3c-b-trial/` are unchanged.
