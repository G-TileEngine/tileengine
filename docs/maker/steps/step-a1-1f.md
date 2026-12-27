# Step A1-1f r1: Reference Palette and Underlay

- **Step id:** `step-a1-1f` (Phase 1c.1 Wave 1 Step `A1-1f r1`, reference palette and underlay, ChatA only)
- **Branch:** `step/a1-1f-r1-chatA`
- **Hand-back:** `handback/step-a1-1f/r1/HANDBACK.md`
- **Base:** `origin/main` `fc1504cd293e82b7e51902fb9020292e54c163f9` (`FLOOR 1651`), or the docs-only commit that added `docs/maker/steps/step-a1-1f.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a1-1f.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Implement Phase 1c.1 Wave 1 Step `A1-1f` from `docs/maker/master-plan-2026-12-23.md` (1c.1: "reference palette + underlay"): the offline reference palette extractor and the faint `24x28` silhouette guide, as pure `src/art/` functions over caller-decoded RGBA pixels. It follows the EA architecture slice row "A1-1f Reference palette + underlay" and section 4.6 (bounded downscale, median-cut, 4-6 ramps, palette match, 24x28 guide mask), and the DSK data contract section 2.1 (`palette-extract` v1, ephemeral). The Sketchbook UI that decodes a dropped file and draws the guide waits for the UX-owned Sketchbook screens. Bump `tests/FLOOR` from `1651` to `1655`.

### 1. Pure module `src/art/ref-palette.ts` (exported from `src/art/index.ts`)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`. The module imports `PALETTE` and `rgb` from `palette.ts`.
- Types: `RefPixels = { w, h, rgba }` (a `BakedRecipe` fits), `Lab`, `RefRamp = { id, stops, nearest: { ramp, deltaE }, confidence }`, `RefUnderlay = { w, h, alpha, mask }`, `PaletteExtract = { kind: "palette-extract", formatVersion: 1, source: { w, h, hash }, method: "median-cut-lab", sampleStep, ramps, underlay, notes }`, `Downscaled = { w, h, rgba, sampleStep }`.
- `REF_PALETTE_DEFAULTS` names every constant (Law 12): `maxSide = 128`, `maxColours = 24`, `rampsMin = 4`, `rampsMax = 6`, `stopsMin = 4`, `stopsMax = 5`, `guideW = 24`, `guideH = 28`, `guideCover = 0.5`, `underlayAlpha = 0.35`, `sourceMaxSide = 4096`, `neutralChroma = 10`, `fiveStopSpan = 24`, `coolB = 8`, `warmB = 8`, `warmA = 4`, `minSpread = 18`, and the Lab white point and curve constants.
- Helpers exported for tests and later slices: `sha256Hex`, `rgbToLab`, `labToRgb`, `deltaE76`, `downscaleRef`, `medianCutLab`, `guideMask`. The entry point is `extractRefPalette(px)`.

### 2. Bounded downscale and source hash

- `downscaleRef(px)` box-averages the image so the long side is at most `maxSide = 128`. `sampleStep` is `max(1, ceil(longSide / 128))`, and the output size is `ceil(w / sampleStep)` by `ceil(h / sampleStep)`. Each output pixel averages colour over the opaque source pixels in its box, weighted by alpha, and its alpha is the mean alpha of the box. A box with no opaque pixel stays clear.
- `source.hash` is the lowercase SHA-256 of the decoded RGBA bytes (`w * h * 4` bytes), from the pure synchronous `sha256Hex`. `source.w` and `source.h` are the decoded size.

### 3. Median-cut and hue families

- Opaque pixels of the downscaled image (alpha above 0) are counted by exact colour and converted to CIE Lab. Fully transparent pixels are ignored.
- `medianCutLab` splits the box with the largest Lab range, along its widest axis, at the median, until there are `maxColours = 24` boxes or no box can split. A tie for the widest axis picks L, then a, then b. Sorting by that axis breaks ties by L, then a, then b, lower value first. Each box becomes its weighted mean Lab colour.
- Hue families: each median-cut colour starts as its own family. The two families whose mean hues are closest merge until at most `rampsMax = 6` families remain. Colours with chroma below `neutralChroma = 10` count as neutral: two neutrals are distance 0, and a neutral and a chromatic colour are distance pi. If fewer than `rampsMin = 4` families remain, the family with the widest lightness range and more than one colour splits at its median L until there are 4, or until no family can split.
- If the reference has fewer than 4 distinct opaque colours, the result has as many ramps as colours and `notes` holds `paletteExtractFewColors`.

### 4. Ramps and palette match

- Each family becomes a ramp from its darkest to its lightest member L. If that span is below `minSpread = 18`, the span is widened to 18 around the family mean, kept within 0..100. The ramp has `stopsMax = 5` stops when the span is at least `fiveStopSpan = 24`, else `stopsMin = 4`.
- Stops are spaced evenly in L and use the family mean a and b, with a hue shift: shadows move toward cool (`b` lowered by up to `coolB`), highlights toward warm (`b` raised by up to `warmB`, `a` raised by up to `warmA`). Stops are lowercase `#rrggbb`, sorted dark to light by Lab L.
- `nearest` is the `src/art/palette.json` ramp with the lowest mean CIE76 deltaE. Stop `i` of `n` is matched to project stop `round(i * (m - 1) / (n - 1))`. A tie keeps the earlier ramp in `palette.json` order.
- `confidence` is the share of sampled opaque pixels in the family. Ramps are ordered by confidence, highest first, ties by id. Ids `r0`.. are given in family order before sorting.

### 5. Underlay guide and bounds (Law 13)

- `guideMask(px)` maps the reference onto `24x28` cells. A cell is `1` when its foreground (alpha above 0) area coverage is at least `guideCover = 0.5`, else `0`. The mask is 28 strings of 24 characters. `underlay` is `{ w: 24, h: 28, alpha: 0.35, mask }`. The guide is never baked.
- A source with `w <= 0`, `h <= 0`, a non-integer side, a side above `sourceMaxSide = 4096`, or an `rgba` buffer shorter than `w * h * 4` returns no ramps, an all-`0` guide, `source` `{ w: 0, h: 0, hash of empty bytes }`, and `notes` `["paletteExtractInvalidSource"]`. A valid image with no opaque pixel returns no ramps and an all-`0` guide.
- The caller buffer is never mutated. The result is ephemeral: nothing is written to the project or the recipe cache.

### 6. Tests and FLOOR (`tests/art/a1-1f-ref-palette.test.ts`, `tests/FLOOR`)

- 4 tests: (1) `moss-crate` via `bakeRecipeInspect` equals `bakeRecipe` at tile 32 and 48, the tile 32 golden SHA-256 `5c8bbaec...` is unchanged, and `sha256Hex` matches `node:crypto` for empty, `abc`, a 1000-byte pattern and the golden pixels; (2) a fixed synthetic 64x64 reference gives the same result twice, 4 to 6 ramps, 4 or 5 lowercase hex stops each sorted dark to light, a nearest project ramp, confidences that sum to 1 and fall in order, the source hash, and an unchanged input buffer; (3) the downscale long side never exceeds 128 and `sampleStep` follows the formula for 300x200, 129x10, 128x128, 1000x3 and 7x513, and two-colour and one-colour references give 2 and 1 ramps with `paletteExtractFewColors`; (4) the guide is 28 rows of 24 `0`/`1`, matches the underlay, is all `1` for a full opaque image and half `1` for a left-half opaque image, and `0x5`, `5x0`, short-buffer, 4097-wide and fully transparent sources stay bounded.
- Update `tests/FLOOR` from `1651` to `1655`.

## Out of scope / do not touch

- Defer cleanly to `A1-1g` (debug panels + Roll 4), `A1-1h` (sel-out + AO), and `1c.3` (`M1`-`M8` macros + tightened `recipe-lint` v1). The Sketchbook drop-in, ramp panel and guide drawing are UX-owned Sketchbook screens.
- `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/readability.ts`, `src/art/shade-modes.ts`, `src/art/recipe-bake.ts`, `src/art/recipe-inspect.ts` and `src/art/palette.json` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged; `palette-extract` v1 is an ephemeral result shape, not a stored format.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).

## Decisions

- The module and test names follow the EA slice row: `src/art/ref-palette.ts` and `tests/art/a1-1f-ref-palette.test.ts`.
- `source.hash` needs SHA-256, and `src/art/` cannot use `node:crypto`. This slice adds a small pure synchronous `sha256Hex`. The `A1-1g` Roll 4 seeds can reuse it.
- The docs do not say how to pick 4, 5 or 6 families. This slice merges closest hues down to at most 6, then splits the widest lightness range up to 4.
- The docs do not give the neutral cut or the hue-shift amounts. This slice names `neutralChroma = 10`, `coolB = 8`, `warmB = 8` and `warmA = 4`.
- A family with one colour has no lightness span, so a span below `minSpread = 18` is widened to 18 around the mean. A ramp uses 5 stops when its span is at least `fiveStopSpan = 24`, else 4.
- Foreground for the guide is alpha above 0. A fully opaque reference photo gives a full guide, because no background detection is specified.
- Downscale colour is averaged over opaque source pixels only, weighted by alpha, so clear pixels do not darken edge colours.
- `notes` is added to the result for `paletteExtractFewColors` and for an invalid or oversized source (`paletteExtractInvalidSource`). Sources above 4096 on a side are refused to keep memory bounded.
- Confidence uses the pixels of the median-cut colours grouped into each family.
- `step-size` is `336` counted lines (`+335 -1`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/ref-palette.ts` | new | 237 | `fe4b850d35a5c72cd3312513476047473ce65b29` |
| `src/art/index.ts` | update | 13 | `b54125717913aed074d0d18eb5d580d39baa4ed0` |
| `tests/FLOOR` | update | 1 | `9d354c70e3d7fd4c4c2005ecd340df8e255e3c4f` |
| `tests/art/a1-1f-ref-palette.test.ts` | new | 96 | `674fc0e99a9fa266a80a8bc3bccba360abfc0152` |

**Done means:**
- `bash scripts/step-size.sh fc1504cd293e82b7e51902fb9020292e54c163f9` <= `350` target, hard cap `400` (trial `336` changed lines, `+335 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1655 pass / 0 fail`, `FLOOR 1655`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a1-1f-ref-palette.test.ts tests/art/a1-1e-shade-modes.test.ts tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 6/6 permanent pins unchanged; `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` show no diff.
- Branch `step/a1-1f-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `ef44e336` on `fc1504cd`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 7519baf..b541257 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -10,3 +10,4 @@ export { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthBox, type ArtHealthC
 export { ART_HEALTH_2_DEFAULTS, lintArtHealth, lintArtHealthII, type ArtHealth2Code, type ArtHealth2Metrics, type ArtHealth2Options, type ArtHealth2Report, type ArtHealthAllOptions, type ArtHealthAllReport, type ArtHealthAnyFinding } from "./art-health-2.ts";
 export { READABILITY_DEFAULTS, gateReadability1x, type ReadPart, type ReadReason, type ReadabilityMetrics, type ReadabilityOptions, type ReadabilityReport } from "./readability.ts";
 export { BAYER4, SHADE_MODE_DEFAULTS, applyBayerDither, applyTexture, bayer4At, bayerStep, bayerThreshold, textureOffset, type ShadePassOptions, type ShadePixels, type ShadeRect, type ShadeWrap, type StepOffset, type TextureKind, type TextureOptions } from "./shade-modes.ts";
+export { REF_PALETTE_DEFAULTS, deltaE76, downscaleRef, extractRefPalette, guideMask, labToRgb, medianCutLab, rgbToLab, sha256Hex, type Downscaled, type Lab, type PaletteExtract, type RefPixels, type RefRamp, type RefUnderlay } from "./ref-palette.ts";
diff --git a/src/art/ref-palette.ts b/src/art/ref-palette.ts
new file mode 100644
index 0000000..fe4b850
--- /dev/null
+++ b/src/art/ref-palette.ts
@@ -0,0 +1,237 @@
+import { PALETTE, rgb } from "./palette.ts";
+export type RefPixels = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };
+export type Lab = readonly [number, number, number];
+export type RefRamp = { readonly id: string; readonly stops: readonly string[]; readonly nearest: { readonly ramp: string; readonly deltaE: number }; readonly confidence: number };
+export type RefUnderlay = { readonly w: number; readonly h: number; readonly alpha: number; readonly mask: readonly string[] };
+export type PaletteExtract = { readonly kind: "palette-extract"; readonly formatVersion: 1; readonly source: { readonly w: number; readonly h: number; readonly hash: string }; readonly method: "median-cut-lab"; readonly sampleStep: number; readonly ramps: readonly RefRamp[]; readonly underlay: RefUnderlay; readonly notes: readonly string[] };
+export type Downscaled = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly sampleStep: number };
+export const REF_PALETTE_DEFAULTS = {
+  maxSide: 128, maxColours: 24, rampsMin: 4, rampsMax: 6, stopsMin: 4, stopsMax: 5, guideW: 24, guideH: 28, guideCover: 0.5, underlayAlpha: 0.35, sourceMaxSide: 4096,
+  neutralChroma: 10, fiveStopSpan: 24, coolB: 8, warmB: 8, warmA: 4, minSpread: 18, labXn: 0.95047, labZn: 1.08883, labEps: 0.008856, labKappa: 7.787, labOffset: 16 / 116,
+} as const;
+const D = REF_PALETTE_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3, BYTE = 255, HEX = 16, BIG = 4294967296;
+const FEW = "paletteExtractFewColors", BAD = "paletteExtractInvalidSource";
+const NO_SAMPLES: readonly Sample[] = [];
+const byteAt = (b: Uint8Array | Uint32Array, i: number): number => b[i] ?? ZERO;
+const clampByte = (v: number): number => Math.min(BYTE, Math.max(ZERO, Math.round(v)));
+const K = new Uint32Array([0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
+const rotr = (x: number, n: number): number => (x >>> n) | (x << (32 - n));
+export function sha256Hex(bytes: Uint8Array): string {
+  const len = bytes.length, total = Math.ceil((len + 9) / 64) * 64, buf = new Uint8Array(total), view = new DataView(buf.buffer);
+  buf.set(bytes);
+  buf[len] = 0x80;
+  view.setUint32(total - 4, (len * 8) >>> ZERO, false);
+  view.setUint32(total - 8, Math.floor((len * 8) / BIG), false);
+  const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]), w = new Uint32Array(64);
+  for (let off = ZERO; off < total; off += 64) {
+    for (let i = ZERO; i < 16; i++) w[i] = view.getUint32(off + i * STRIDE, false);
+    for (let i = 16; i < 64; i++) {
+      const x = byteAt(w, i - 15), y = byteAt(w, i - 2);
+      w[i] = (byteAt(w, i - 16) + (rotr(x, 7) ^ rotr(x, 18) ^ (x >>> 3)) + byteAt(w, i - 7) + (rotr(y, 17) ^ rotr(y, 19) ^ (y >>> 10))) >>> ZERO;
+    }
+    let a = byteAt(h, 0), b = byteAt(h, 1), c = byteAt(h, 2), d = byteAt(h, 3), e = byteAt(h, 4), f = byteAt(h, 5), g = byteAt(h, 6), hh = byteAt(h, 7);
+    for (let i = ZERO; i < 64; i++) {
+      const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + byteAt(K, i) + byteAt(w, i)) >>> ZERO;
+      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> ZERO;
+      [hh, g, f, e, d, c, b, a] = [g, f, e, (d + t1) >>> ZERO, c, b, a, (t1 + t2) >>> ZERO];
+    }
+    const add = [a, b, c, d, e, f, g, hh];
+    for (let i = ZERO; i < 8; i++) h[i] = (byteAt(h, i) + (add[i] ?? ZERO)) >>> ZERO;
+  }
+  return [...h].map((v) => v.toString(HEX).padStart(8, "0")).join("");
+}
+const lin = (c: number): number => (c / BYTE <= 0.04045 ? c / BYTE / 12.92 : ((c / BYTE + 0.055) / 1.055) ** 2.4);
+const labF = (t: number): number => (t > D.labEps ? Math.cbrt(t) : D.labKappa * t + D.labOffset);
+const labInv = (t: number): number => (t ** 3 > D.labEps ? t ** 3 : (t - D.labOffset) / D.labKappa);
+const gamma = (c: number): number => clampByte((c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055) * BYTE);
+export function rgbToLab(r: number, g: number, b: number): Lab {
+  const R = lin(r), G = lin(g), B = lin(b), y = labF(0.2126729 * R + 0.7151522 * G + 0.072175 * B);
+  return [116 * y - 16, 500 * (labF((0.4124564 * R + 0.3575761 * G + 0.1804375 * B) / D.labXn) - y), 200 * (y - labF((0.0193339 * R + 0.119192 * G + 0.9503041 * B) / D.labZn))];
+}
+export function labToRgb(lab: Lab): readonly [number, number, number] {
+  const y = (lab[0] + 16) / 116, X = D.labXn * labInv(lab[1] / 500 + y), Y = labInv(y), Z = D.labZn * labInv(y - lab[2] / 200);
+  return [gamma(3.2404542 * X - 1.5371385 * Y - 0.4985314 * Z), gamma(-0.969266 * X + 1.8760108 * Y + 0.041556 * Z), gamma(0.0556434 * X - 0.2040259 * Y + 1.0572252 * Z)];
+}
+export const deltaE76 = (p: Lab, q: Lab): number => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
+const hexOf = (c: readonly number[]): string => `#${c.map((v) => v.toString(HEX).padStart(2, "0")).join("")}`;
+const labOfHex = (h: string): Lab => rgbToLab(...rgb(h));
+const usable = (px: RefPixels): boolean => Number.isInteger(px.w) && Number.isInteger(px.h) && px.w > ZERO && px.h > ZERO && px.w <= D.sourceMaxSide && px.h <= D.sourceMaxSide && px.rgba.length >= px.w * px.h * STRIDE;
+export function downscaleRef(px: RefPixels): Downscaled {
+  if (!usable(px)) return { w: ZERO, h: ZERO, rgba: new Uint8Array(ZERO), sampleStep: ONE };
+  const step = Math.max(ONE, Math.ceil(Math.max(px.w, px.h) / D.maxSide)), w = Math.ceil(px.w / step), h = Math.ceil(px.h / step), out = new Uint8Array(w * h * STRIDE);
+  for (let y = ZERO; y < h; y++) {
+    for (let x = ZERO; x < w; x++) {
+      let r = ZERO, g = ZERO, b = ZERO, a = ZERO, n = ZERO;
+      for (let sy = y * step; sy < Math.min(px.h, (y + ONE) * step); sy++) {
+        for (let sx = x * step; sx < Math.min(px.w, (x + ONE) * step); sx++) {
+          const i = (sy * px.w + sx) * STRIDE, al = byteAt(px.rgba, i + ALPHA);
+          [n, a, r, g, b] = [n + ONE, a + al, r + byteAt(px.rgba, i) * al, g + byteAt(px.rgba, i + ONE) * al, b + byteAt(px.rgba, i + 2) * al];
+        }
+      }
+      if (a > ZERO) {
+        out.set([clampByte(r / a), clampByte(g / a), clampByte(b / a), clampByte(a / Math.max(ONE, n))], (y * w + x) * STRIDE);
+      }
+    }
+  }
+  return { w, h, rgba: out, sampleStep: step };
+}
+type Sample = { lab: Lab; n: number };
+function samplesOf(d: Downscaled): Sample[] {
+  const map = new Map<number, number>();
+  for (let i = ZERO; i < d.w * d.h; i++) {
+    const o = i * STRIDE;
+    if (byteAt(d.rgba, o + ALPHA) === ZERO) continue;
+    const key = (byteAt(d.rgba, o) << 16) | (byteAt(d.rgba, o + ONE) << 8) | byteAt(d.rgba, o + 2);
+    map.set(key, (map.get(key) ?? ZERO) + ONE);
+  }
+  return [...map].map(([key, n]) => ({ lab: rgbToLab(key >> 16, (key >> 8) & BYTE, key & BYTE), n }));
+}
+const axisRange = (items: readonly Sample[], axis: number): number => items.reduce((m, s) => Math.max(m, s.lab[axis] ?? ZERO), -Infinity) - items.reduce((m, s) => Math.min(m, s.lab[axis] ?? ZERO), Infinity);
+function cmpLab(p: Sample, q: Sample, axis: number): number {
+  for (const ch of [axis, ZERO, ONE, 2]) {
+    const d = (p.lab[ch] ?? ZERO) - (q.lab[ch] ?? ZERO);
+    if (d !== ZERO) return d;
+  }
+  return ZERO;
+}
+const widestAxis = (items: readonly Sample[]): number => (axisRange(items, ONE) > axisRange(items, ZERO) ? (axisRange(items, 2) > axisRange(items, ONE) ? 2 : ONE) : axisRange(items, 2) > axisRange(items, ZERO) ? 2 : ZERO);
+const meanOf = (items: readonly Sample[]): Sample => {
+  const n = items.reduce((s, m) => s + m.n, ZERO), den = Math.max(ONE, n), sum = [ZERO, ONE, 2].map((ch) => items.reduce((s, m) => s + (m.lab[ch] ?? ZERO) * m.n, ZERO) / den);
+  return { lab: [sum[0] ?? ZERO, sum[1] ?? ZERO, sum[2] ?? ZERO], n };
+};
+export function medianCutLab(samples: readonly Sample[], maxColours: number): Sample[] {
+  const boxes: Sample[][] = samples.length === ZERO ? [] : [[...samples]];
+  while (boxes.length > ZERO && boxes.length < maxColours) {
+    let best = -ONE, bestRange = ZERO;
+    boxes.forEach((items, i) => {
+      const range = items.length < 2 ? ZERO : Math.max(axisRange(items, ZERO), axisRange(items, ONE), axisRange(items, 2));
+      if (range > bestRange) {
+        bestRange = range;
+        best = i;
+      }
+    });
+    if (best < ZERO) {
+      break;
+    }
+    const items = boxes[best] ?? NO_SAMPLES, axis = widestAxis(items), sorted = [...items].sort((p, q) => cmpLab(p, q, axis)), mid = Math.max(ONE, Math.floor(sorted.length / 2));
+    boxes.splice(best, ONE, sorted.slice(ZERO, mid), sorted.slice(mid));
+  }
+  return boxes.map(meanOf);
+}
+type Family = readonly Sample[];
+const chroma = (lab: Lab): number => Math.hypot(lab[1], lab[2]);
+function hueDist(p: Lab, q: Lab): number {
+  const pn = chroma(p) < D.neutralChroma, qn = chroma(q) < D.neutralChroma;
+  if (pn || qn) return pn && qn ? ZERO : Math.PI;
+  const d = Math.abs(Math.atan2(p[2], p[1]) - Math.atan2(q[2], q[1]));
+  return d > Math.PI ? Math.PI * 2 - d : d;
+}
+const famMean = (f: Family): Lab => meanOf(f).lab;
+function groupFamilies(colours: readonly Sample[], distinct: number): Family[] {
+  let families: Family[] = colours.map((c) => [c]);
+  while (families.length > Math.min(distinct, D.rampsMax) && families.length > ONE) {
+    let bi = ZERO, bj = ONE, best = Infinity;
+    for (let i = ZERO; i < families.length; i++) {
+      for (let j = i + ONE; j < families.length; j++) {
+        const d = hueDist(famMean(families[i] ?? NO_SAMPLES), famMean(families[j] ?? NO_SAMPLES));
+        if (d < best) {
+          best = d;
+          bi = i;
+          bj = j;
+        }
+      }
+    }
+    families[bi] = [...(families[bi] ?? NO_SAMPLES), ...(families[bj] ?? NO_SAMPLES)];
+    families = families.filter((_, i) => i !== bj);
+  }
+  while (families.length < Math.min(distinct, D.rampsMin)) {
+    let pick = -ONE, span = ZERO;
+    families.forEach((f, i) => {
+      const r = f.length > ONE ? axisRange(f, ZERO) : ZERO;
+      if (r > span) {
+        span = r;
+        pick = i;
+      }
+    });
+    if (pick < ZERO) {
+      break;
+    }
+    const sorted = [...(families[pick] ?? NO_SAMPLES)].sort((p, q) => cmpLab(p, q, ZERO)), mid = Math.max(ONE, Math.floor(sorted.length / 2));
+    families.splice(pick, ONE, sorted.slice(ZERO, mid), sorted.slice(mid));
+  }
+  return families;
+}
+function rampStops(f: Family): string[] {
+  const mean = famMean(f);
+  let lo = f.reduce((m, s) => Math.min(m, s.lab[0]), Infinity), hi = f.reduce((m, s) => Math.max(m, s.lab[0]), -Infinity);
+  if (hi - lo < D.minSpread) {
+    lo = Math.max(ZERO, mean[0] - D.minSpread / 2);
+    hi = Math.min(100, mean[0] + D.minSpread / 2);
+  }
+  const count = hi - lo >= D.fiveStopSpan ? D.stopsMax : D.stopsMin, stops: { hex: string; L: number }[] = [];
+  for (let i = ZERO; i < count; i++) {
+    const t = i / (count - ONE), c = labToRgb([lo + (hi - lo) * t, mean[1] + t * D.warmA, mean[2] - (ONE - t) * D.coolB + t * D.warmB]);
+    stops.push({ hex: hexOf(c), L: rgbToLab(c[0], c[1], c[2])[0] });
+  }
+  return stops.sort((p, q) => p.L - q.L).map((s) => s.hex);
+}
+function nearestRamp(stops: readonly string[]): { ramp: string; deltaE: number } {
+  const labs = stops.map(labOfHex);
+  let best = "", bestD = Infinity;
+  for (const [name, hexes] of Object.entries(PALETTE.ramps)) {
+    const pl = hexes.map(labOfHex);
+    if (pl.length === ZERO) continue;
+    let sum = ZERO;
+    for (let i = ZERO; i < labs.length; i++) {
+      const a = labs[i], b = pl[labs.length === ONE ? ZERO : Math.round((i * (pl.length - ONE)) / (labs.length - ONE))];
+      if (a !== undefined && b !== undefined) {
+        sum += deltaE76(a, b);
+      }
+    }
+    const mean = sum / Math.max(ONE, labs.length);
+    if (mean < bestD) {
+      bestD = mean;
+      best = name;
+    }
+  }
+  return { ramp: best, deltaE: bestD === Infinity ? ZERO : bestD };
+}
+export function guideMask(px: RefPixels): string[] {
+  const ok = usable(px), rows: string[] = [];
+  for (let gy = ZERO; gy < D.guideH; gy++) {
+    let row = "";
+    for (let gx = ZERO; gx < D.guideW; gx++) {
+      if (!ok) {
+        row += "0";
+        continue;
+      }
+      const x0 = (gx * px.w) / D.guideW, x1 = ((gx + ONE) * px.w) / D.guideW, y0 = (gy * px.h) / D.guideH, y1 = ((gy + ONE) * px.h) / D.guideH;
+      let cover = ZERO, area = ZERO;
+      for (let sy = Math.floor(y0); sy < Math.ceil(y1); sy++) {
+        for (let sx = Math.floor(x0); sx < Math.ceil(x1); sx++) {
+          const part = Math.max(ZERO, Math.min(x1, sx + ONE) - Math.max(x0, sx)) * Math.max(ZERO, Math.min(y1, sy + ONE) - Math.max(y0, sy));
+          area += part;
+          if (byteAt(px.rgba, (sy * px.w + sx) * STRIDE + ALPHA) > ZERO) {
+            cover += part;
+          }
+        }
+      }
+      row += area > ZERO && cover / area >= D.guideCover ? "1" : "0";
+    }
+    rows.push(row);
+  }
+  return rows;
+}
+export function extractRefPalette(px: RefPixels): PaletteExtract {
+  const base = { kind: "palette-extract", formatVersion: 1, method: "median-cut-lab" } as const;
+  const underlay: RefUnderlay = { w: D.guideW, h: D.guideH, alpha: D.underlayAlpha, mask: guideMask(px) };
+  if (!usable(px)) return { ...base, source: { w: ZERO, h: ZERO, hash: sha256Hex(new Uint8Array(ZERO)) }, sampleStep: ONE, ramps: [], underlay, notes: [BAD] };
+  const down = downscaleRef(px), samples = samplesOf(down), distinct = samples.length;
+  const families = groupFamilies(medianCutLab(samples, D.maxColours), distinct), total = samples.reduce((s, c) => s + c.n, ZERO);
+  const built = families.map((f, i) => {
+    const stops = rampStops(f);
+    return { id: `r${i}`, stops, nearest: nearestRamp(stops), confidence: total === ZERO ? ZERO : meanOf(f).n / total };
+  });
+  built.sort((p, q) => q.confidence - p.confidence || (p.id < q.id ? -ONE : p.id > q.id ? ONE : ZERO));
+  return { ...base, source: { w: px.w, h: px.h, hash: sha256Hex(px.rgba.subarray(ZERO, px.w * px.h * STRIDE)) }, sampleStep: down.sampleStep, ramps: built, underlay, notes: distinct > ZERO && distinct < D.rampsMin ? [FEW] : [] };
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 49e657f..9d354c7 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1651
+1655
diff --git a/tests/art/a1-1f-ref-palette.test.ts b/tests/art/a1-1f-ref-palette.test.ts
new file mode 100644
index 0000000..674fc0e
--- /dev/null
+++ b/tests/art/a1-1f-ref-palette.test.ts
@@ -0,0 +1,96 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { REF_PALETTE_DEFAULTS, bakeRecipe, bakeRecipeInspect, downscaleRef, extractRefPalette, guideMask, rgbToLab, sha256Hex, type ArtRecipe, type RefPixels } from "../../src/art/index.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const ZERO = 0, OPAQUE = 255, STRIDE = 4, HEX = /^#[0-9a-f]{6}$/, NO_STOP = "";
+const HUES: readonly (readonly number[])[] = [[200, 40, 40], [40, 160, 60], [40, 70, 190], [220, 190, 40], [150, 60, 170], [40, 180, 180], [230, 230, 230], [30, 30, 30]];
+const NO_HUE: readonly number[] = [];
+function img(w: number, h: number, fn: (x: number, y: number) => readonly number[]): RefPixels {
+  const rgba = new Uint8Array(Math.max(ZERO, w * h) * STRIDE);
+  for (let y = ZERO; y < h; y++) {
+    for (let x = ZERO; x < w; x++) rgba.set(fn(x, y), (y * w + x) * STRIDE);
+  }
+  return { w, h, rgba };
+}
+const synth = (): RefPixels => img(64, 64, (x, y) => {
+  const c = HUES[(Math.floor(x / 8) + Math.floor(y / 16)) % HUES.length] ?? NO_HUE, k = 0.6 + 0.4 * ((y % 16) / 15);
+  return [(c[0] ?? ZERO) * k, (c[1] ?? ZERO) * k, (c[2] ?? ZERO) * k, x > 4 && x < 60 && y > 4 && y < 60 ? OPAQUE : ZERO];
+});
+const lumaOf = (hex: string): number => rgbToLab(Number.parseInt(hex.slice(1, 3), 16), Number.parseInt(hex.slice(3, 5), 16), Number.parseInt(hex.slice(5, 7), 16))[0];
+test("A1-1f moss-crate bakes unchanged and the pure SHA-256 matches node:crypto", () => {
+  for (const tile of [32, 48]) {
+    const seen = bakeRecipeInspect(MOSS, undefined, 11, tile), plain = bakeRecipe(MOSS, undefined, 11, tile);
+    assert.ok(seen.ok);
+    assert.ok(plain.ok);
+    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
+  }
+  const moss = bakeRecipe(MOSS, undefined, 11, 32);
+  assert.ok(moss.ok);
+  assert.equal(createHash("sha256").update(moss.baked.rgba).digest("hex"), MOSS_SHA);
+  const pattern = new Uint8Array(1000);
+  for (let i = ZERO; i < pattern.length; i++) pattern[i] = (i * 7) & 255;
+  for (const bytes of [new Uint8Array(ZERO), new TextEncoder().encode("abc"), pattern, moss.baked.rgba]) assert.equal(sha256Hex(bytes), createHash("sha256").update(bytes).digest("hex"));
+});
+test("A1-1f a fixed synthetic reference yields fixed ramps, 4 to 6 of them, each with 4 or 5 sorted stops and a nearest project ramp", () => {
+  const px = synth(), before = px.rgba.slice(), got = extractRefPalette(px);
+  assert.deepEqual(px.rgba, before);
+  assert.deepEqual(extractRefPalette(synth()), got);
+  assert.equal(got.kind, "palette-extract");
+  assert.equal(got.method, "median-cut-lab");
+  assert.equal(got.source.hash, createHash("sha256").update(px.rgba).digest("hex"));
+  assert.deepEqual([got.source.w, got.source.h, got.sampleStep], [64, 64, 1]);
+  assert.ok(got.ramps.length >= REF_PALETTE_DEFAULTS.rampsMin && got.ramps.length <= REF_PALETTE_DEFAULTS.rampsMax);
+  assert.deepEqual(got.notes, []);
+  let share = ZERO;
+  for (const r of got.ramps) {
+    assert.match(r.id, /^r[0-5]$/);
+    assert.ok(r.stops.length === REF_PALETTE_DEFAULTS.stopsMin || r.stops.length === REF_PALETTE_DEFAULTS.stopsMax);
+    for (const s of r.stops) assert.match(s, HEX);
+    for (let i = 1; i < r.stops.length; i++) assert.ok(lumaOf(r.stops[i] ?? NO_STOP) >= lumaOf(r.stops[i - 1] ?? NO_STOP));
+    assert.ok(r.nearest.ramp.length > ZERO && Number.isFinite(r.nearest.deltaE));
+    share += r.confidence;
+  }
+  assert.ok(Math.abs(share - 1) < 1e-9);
+  for (let i = 1; i < got.ramps.length; i++) assert.ok((got.ramps[i - 1]?.confidence ?? ZERO) >= (got.ramps[i]?.confidence ?? ZERO));
+});
+test("A1-1f the bounded downscale never exceeds 128 on the long side, and fewer than 4 colours give fewer ramps with an info note", () => {
+  for (const [w, h] of [[300, 200], [129, 10], [128, 128], [1000, 3], [7, 513]] as const) {
+    const d = downscaleRef(img(w, h, (x, y) => [x & 255, y & 255, (x + y) & 255, OPAQUE]));
+    assert.ok(Math.max(d.w, d.h) <= REF_PALETTE_DEFAULTS.maxSide);
+    assert.equal(d.sampleStep, Math.max(1, Math.ceil(Math.max(w, h) / REF_PALETTE_DEFAULTS.maxSide)));
+    assert.equal(d.rgba.length, d.w * d.h * STRIDE);
+  }
+  const big = extractRefPalette(img(300, 200, (x, y) => [x & 255, y & 255, (x + y) & 255, OPAQUE]));
+  assert.equal(big.sampleStep, 3);
+  const two = extractRefPalette(img(16, 16, (x) => (x < 8 ? [255, ZERO, ZERO, OPAQUE] : [ZERO, ZERO, 255, OPAQUE])));
+  assert.equal(two.ramps.length, 2);
+  assert.deepEqual(two.notes, ["paletteExtractFewColors"]);
+  const one = extractRefPalette(img(8, 8, () => [90, 140, 60, OPAQUE]));
+  assert.equal(one.ramps.length, 1);
+});
+test("A1-1f the 24x28 underlay follows foreground area coverage and degenerate or oversized sources stay bounded", () => {
+  const px = synth(), mask = guideMask(px);
+  assert.equal(mask.length, REF_PALETTE_DEFAULTS.guideH);
+  for (const row of mask) assert.match(row, /^[01]{24}$/);
+  assert.deepEqual(extractRefPalette(px).underlay, { w: 24, h: 28, alpha: REF_PALETTE_DEFAULTS.underlayAlpha, mask });
+  assert.equal(mask[0], "0".repeat(24));
+  assert.ok(mask.join("").includes("1"));
+  const full = guideMask(img(24, 28, () => [1, 2, 3, OPAQUE]));
+  assert.ok(full.every((row) => row === "1".repeat(24)));
+  const half = guideMask(img(48, 28, (x) => [1, 2, 3, x < 24 ? OPAQUE : ZERO]));
+  assert.ok(half.every((row) => row === "1".repeat(12) + "0".repeat(12)));
+  for (const bad of [{ w: 0, h: 5, rgba: new Uint8Array(ZERO) }, { w: 5, h: 0, rgba: new Uint8Array(ZERO) }, { w: 4, h: 4, rgba: new Uint8Array(3) }, { w: 4097, h: 1, rgba: new Uint8Array(ZERO) }, img(6, 6, () => [9, 9, 9, ZERO])]) {
+    const got = extractRefPalette(bad);
+    assert.equal(got.ramps.length, ZERO);
+    assert.equal(got.underlay.mask.length, 28);
+    assert.ok(got.underlay.mask.every((row) => row === "0".repeat(24)));
+    if (bad.w !== 6) {
+      assert.equal(downscaleRef(bad).w, ZERO);
+    }
+  }
+});
```
