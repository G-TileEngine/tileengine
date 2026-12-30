# Step A4-1 r1: colourblind simulation and CIEDE2000

- **Step id:** `step-a4-1` (Phase 1c.4 slice `A4-1`, ChatA only)
- **Branch:** `step/a4-1-r1-chatA`
- **Hand-back:** `handback/step-a4-1/r1/HANDBACK.md`
- **Base:** `origin/main` `70c93e2e95228e321ff222bcb9ded41c8e8eedef` (`FLOOR 1734`), or the docs-only commit that added `docs/maker/steps/step-a4-1.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a4-1.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Start Phase 1c.4 with the non-UI colour maths. Add offline Viénot–Brettel simulation, CIEDE2000, the pair verdict, and the safe-swatch library. No Sketchbook screen in this slice.

Specs, all on main in `docs/maker/`:

- `docs/maker/bake-sketchbook-colour-format-rulings.md` §5. DSK rulings win on shapes.
- `docs/maker/phase-1c4-slice-plan.md`.
- `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 29.
- `docs/maker/accessibility-novelist-suite-ux.md` sections 2.3, 2.4 and 2.6, and the A4 row.
- `docs/maker/master-plan-2026-12-23.md` lines 71, 118 and 218. Master-plan line 71 wins on on-screen wording. This slice has no screen.
- `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` for the art-module laws.

Bump `tests/FLOOR` from `1734` to `1742` (8 new tests).

Scope: `src/art/cvd.ts`, `src/art/index.ts`, `tests/art/a4-1-cvd.test.ts`, and `tests/FLOOR`.

## 1. CIEDE2000

`deltaE00(lab1, lab2)` is CIEDE2000 with `kL = kC = kH = 1`. Reuse `rgbToLab` from `src/art/ref-palette.ts` when a colour starts as sRGB. Do not change `deltaE76`.

## 2. Simulation

`simulateCvd(rgb, mode)` takes three integer channels `0..255` and one of `protanopia`, `deuteranopia`, `tritanopia`.

Steps: sRGB to linear RGB, linear RGB to LMS, project onto the dichromat plane, LMS back to linear RGB, clamp to `0..1`, then sRGB bytes.

The matrices are the published Viénot, Brettel & Mollon 1999 values, applied to linear RGB:

- L = 17.8824 R + 43.5161 G + 4.11935 B
- M = 3.45565 R + 27.1554 G + 3.86714 B
- S = 0.0299566 R + 0.184309 G + 1.46709 B
- Protanopia: L' = 2.02344 M − 2.52581 S
- Deuteranopia: M' = 0.494207 L + 1.24827 S
- Tritanopia: S' = −0.395913 L + 0.801109 M
- Inverse: R = 0.0809444479 L − 0.130504409 M + 0.116721066 S; G = −0.0102485335 L + 0.0540193266 M − 0.113614708 S; B = −0.000365296938 L − 0.00412161469 M + 0.693511405 S

The accessibility spec names Hunt–Pointer–Estévez. This slice uses the Viénot 1999 RGB-to-LMS matrix, which is that Hunt–Pointer–Estévez transform carried through CIE XYZ.

`simulateCvdPixels(px, mode)` returns a new RGBA buffer. Alpha is copied. The input is not mutated. Width and height must be integers from 1 to `RECIPE_MAX_DIM` (256), and `rgba.length` must equal `w * h * 4`. Otherwise `RangeError`. A5-1 previews a native-pixel stage crop no larger than 256×256.

The sRGB decode uses a 256-entry lookup table. Encode uses the exact transfer curve, so pinned bytes stay exact.

Unknown mode or a bad colour throws `RangeError`.

## 3. Pair verdict

`cvdPairVerdict(a, b, shapeCue?)` returns the DSK §5 pair fields:

```
{ deltaE00: { normal, protanopia, deuteranopia, tritanopia }, lowest: { mode, value }, limit, level: "pass" | "warn", shapeCue }
```

Each `deltaE00` value is rounded to 1 decimal. `lowest` and `level` are decided from those rounded values, so the shown number and the verdict agree.

Named threshold: `COLOUR_LINT_DELTA_E_MIN = 20`. `limit` is that constant.

- `pass` only if the rounded ΔE00 is at least 20 in Normal and all three simulations.
- Otherwise `warn`.

`shapeCue` is recorded and never changes `level`. A5-1 uses it for card text. `shapeCue` defaults to `CVD_DEFAULTS.shapeCue`, which is `false`.

If two views tie for the lowest rounded value, keep the earlier view in the order Normal, protanopia, deuteranopia, tritanopia.

`CVD_MODES` and `CVD_DEFAULTS` are frozen.

## 4. Safe swatches

`CVD_SAFE_SWATCHES` is a frozen list of the three section 2.6 pairs. Each entry is frozen and has `{ ally, enemy, allyName, enemyName }`, with lowercase hex:

- `#1f6fd6` Cyan-Blue vs `#f09618` Amber
- `#6a3fd1` Violet vs `#f2c230` Gold
- `#1d2b53` Ink Navy vs `#f4efe2` Ivory

Under this implementation all three pass.

## 5. Tests

`tests/art/a4-1-cvd.test.ts`:

- All 34 Sharma, Wu, Dalal 2005 supplementary pairs, one pair per line, to 4 decimals.
- The four Normal mockup values: 70.6, 57.8, 76.6, 74.7.
- White, black and greys stay neutral.
- `deltaE00` is symmetric.
- Ally Green `#3EAA4E` vs Enemy Red `#CC343A` is pinned at 70.6, 30.6, 9.4, 68.3, warns, and the lowest view is deuteranopia. A shape cue leaves the level `warn`.
- All three safe swatches pass, and each swatch entry is frozen.
- Buffer validation, alpha preserved, input not mutated, and buffer pixels match `simulateCvd`.
- Pinned simulated outputs: `#3EAA4E` deuteranopia `149,149,82`; `#CC343A` deuteranopia `124,124,48`; `#1F6FD6` protanopia `105,105,214`; white tritanopia `255,255,255`.

Do not add a wall-clock assertion.

## 6. Measured preview

One measurement, not a test: `simulateCvdPixels` on a 256×256 buffer, deuteranopia, average of 20 calls, was 6.58 ms on this machine.

## 7. Mockup simulated values

Pin the computed Ally Green vs Enemy Red values: 70.6, 30.6, 9.4, 68.3. `docs/maker/bake-sketchbook-1c4-ux-v2.md` line 29 shows the same Green-Blind 9.4.

## Decisions

- EA ruling A4-1-R1: on-screen wording follows master-plan line 71. This slice has no screen.
- EA ruling A4-1-R2: linear Viénot 1999. Mockup simulated values stay illustrations.
- EA ruling A4-1-R3: level is `pass` or `warn`, decided from the 1-decimal values. `shapeCue` is recorded and never changes the level.
- DSK §5 wins on the verdict shape. No format change. No CN.
- **Size:** EA trial tree `9a674a81278ad4885db90b5ebd2dc22f0cafce24` is `331` changed lines (`+330 -1`), within the `350` target.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/cvd.ts` | new | 204 | `a9735a15628dbc1af49fda2f2793e32de005179e` |
| `src/art/index.ts` | update | 25 | `b8adae6a96232fe3114f132962afd8eeca765462` |
| `tests/art/a4-1-cvd.test.ts` | new | 124 | `858c449e3e04e4d6a5b012de3e58d972b1924bb5` |
| `tests/FLOOR` | update | 1 | `0975ddac68d44a950e4139c83549cb1600fb5b48` |

## Out of scope / do not touch

- No Sketchbook UI, no Copy-for-AI JSON, no Auto-Fix.
- No format change and zero schema bumps. No CN.
- Do not edit `src/core/`, `src/sim/`, `tools/`, or `scripts/`.
- Do not change `deltaE76`.
- No `c<n>` look tag.
- TE-ART1 share codes stay out.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-a4-1.md)"` <= 350 target, hard cap 400 (EA trial: 331 changed lines, `+330 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1742 pass / 0 fail`, `FLOOR 1742`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a4-1-cvd.test.ts tests/recipe-parity.test.ts` passes.
- v1 goldens unchanged.
- b2s smoke: `37 ok`, `SMOKE PASS`.
- 7/7 permanent pins unchanged.
- Branch `step/a4-1-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `9a674a81278ad4885db90b5ebd2dc22f0cafce24`, on base `70c93e2e`)

```diff
diff --git a/src/art/cvd.ts b/src/art/cvd.ts
new file mode 100644
index 00000000..a9735a15
--- /dev/null
+++ b/src/art/cvd.ts
@@ -0,0 +1,204 @@
+import { rgbToLab, type Lab } from "./ref-palette.ts";
+import { RECIPE_MAX_DIM } from "./recipe-validate.ts";
+
+/** Offline colour-vision simulation and CIEDE2000 pair verdict (Phase 1c.4 A4-1). Pure maths. Inputs are never mutated and nothing is stored. */
+export type CvdMode = "protanopia" | "deuteranopia" | "tritanopia";
+export type CvdView = "normal" | CvdMode;
+export type CvdLevel = "pass" | "warn";
+export type CvdRgb = readonly [number, number, number];
+export type CvdPixels = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };
+export type CvdDeltaE00 = { readonly normal: number; readonly protanopia: number; readonly deuteranopia: number; readonly tritanopia: number };
+export type CvdLowest = { readonly mode: CvdView; readonly value: number };
+export type CvdPairVerdict = {
+  readonly deltaE00: CvdDeltaE00;
+  readonly lowest: CvdLowest;
+  readonly limit: number;
+  readonly level: CvdLevel;
+  readonly shapeCue: boolean;
+};
+export type CvdSafeSwatch = { readonly ally: string; readonly enemy: string; readonly allyName: string; readonly enemyName: string };
+
+/** COLOUR_LINT_DELTA_E_MIN: a pair passes only when every view, rounded to 1 decimal, is at least this CIEDE2000 distance. */
+export const COLOUR_LINT_DELTA_E_MIN = 20;
+export const CVD_DEFAULTS = Object.freeze({ deltaE00Min: COLOUR_LINT_DELTA_E_MIN, shapeCue: false });
+
+const BYTE_MAX = 255, STRIDE = 4, ALPHA = 3, MIN_DIM = 1, ZERO = 0, ONE = 1;
+const DEG = 180 / Math.PI, RAD = Math.PI / 180;
+const POW25_7 = 6103515625;
+const KL = 1, KC = 1, KH = 1;
+
+const decode = (c: number): number => (c / BYTE_MAX <= 0.04045 ? c / BYTE_MAX / 12.92 : ((c / BYTE_MAX + 0.055) / 1.055) ** 2.4);
+const SRGB_TO_LINEAR = Float64Array.from({ length: BYTE_MAX + ONE }, (_, c) => decode(c));
+const encodeByte = (c: number): number => {
+  const v = Math.min(ONE, Math.max(ZERO, c));
+  const s = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
+  return Math.round(s * BYTE_MAX);
+};
+
+/** Viénot, Brettel & Mollon 1999, linear RGB. The RGB-to-LMS matrix is the Hunt-Pointer-Estevez transform carried through CIE XYZ, which is the matrix that paper publishes. */
+const LMS_L = [17.8824, 43.5161, 4.11935] as const;
+const LMS_M = [3.45565, 27.1554, 3.86714] as const;
+const LMS_S = [0.0299566, 0.184309, 1.46709] as const;
+const RGB_R = [0.0809444479, -0.130504409, 0.116721066] as const;
+const RGB_G = [-0.0102485335, 0.0540193266, -0.113614708] as const;
+const RGB_B = [-0.000365296938, -0.00412161469, 0.693511405] as const;
+
+export const CVD_MODES: readonly CvdMode[] = Object.freeze(["protanopia", "deuteranopia", "tritanopia"] as const);
+
+function modeOk(mode: string): mode is CvdMode {
+  return mode === "protanopia" || mode === "deuteranopia" || mode === "tritanopia";
+}
+
+function channelOk(c: number): boolean {
+  return Number.isInteger(c) && c >= ZERO && c <= BYTE_MAX;
+}
+
+function rgbOk(rgb: CvdRgb): boolean {
+  return Array.isArray(rgb) && rgb.length === 3 && channelOk(rgb[0]) && channelOk(rgb[1]) && channelOk(rgb[2]);
+}
+
+const dot = (m: readonly [number, number, number], r: number, g: number, b: number): number => m[0] * r + m[1] * g + m[2] * b;
+
+function project(l: number, m: number, s: number, mode: CvdMode): readonly [number, number, number] {
+  if (mode === "protanopia") {
+    return [2.02344 * m - 2.52581 * s, m, s];
+  }
+  if (mode === "deuteranopia") {
+    return [l, 0.494207 * l + 1.24827 * s, s];
+  }
+  return [l, m, -0.395913 * l + 0.801109 * m];
+}
+
+function simulateLinear(r: number, g: number, b: number, mode: CvdMode): CvdRgb {
+  const lr = SRGB_TO_LINEAR[r] ?? ZERO, lg = SRGB_TO_LINEAR[g] ?? ZERO, lb = SRGB_TO_LINEAR[b] ?? ZERO;
+  const lms = project(dot(LMS_L, lr, lg, lb), dot(LMS_M, lr, lg, lb), dot(LMS_S, lr, lg, lb), mode);
+  return [encodeByte(dot(RGB_R, lms[0], lms[1], lms[2])), encodeByte(dot(RGB_G, lms[0], lms[1], lms[2])), encodeByte(dot(RGB_B, lms[0], lms[1], lms[2]))];
+}
+
+/** Simulate one sRGB colour, channels 0..255, as that dichromat sees it. */
+export function simulateCvd(rgb: CvdRgb, mode: CvdMode): CvdRgb {
+  if (!rgbOk(rgb)) {
+    throw new RangeError("simulateCvd: rgb must be three integers 0..255");
+  }
+  if (!modeOk(mode)) {
+    throw new RangeError("simulateCvd: unknown mode");
+  }
+  return simulateLinear(rgb[0], rgb[1], rgb[2], mode);
+}
+
+function hueDeg(ap: number, b: number): number {
+  if (ap === ZERO && b === ZERO) {
+    return ZERO;
+  }
+  const h = Math.atan2(b, ap) * DEG;
+  return h < ZERO ? h + 360 : h;
+}
+
+/** CIEDE2000 with kL = kC = kH = 1. */
+export function deltaE00(lab1: Lab, lab2: Lab): number {
+  const l1 = lab1[0], a1 = lab1[1], b1 = lab1[2], l2 = lab2[0], a2 = lab2[1], b2 = lab2[2];
+  const c1 = Math.hypot(a1, b1), c2 = Math.hypot(a2, b2), cBar = (c1 + c2) / 2;
+  const g = 0.5 * (ONE - Math.sqrt(cBar ** 7 / (cBar ** 7 + POW25_7)));
+  const ap1 = (ONE + g) * a1, ap2 = (ONE + g) * a2;
+  const cp1 = Math.hypot(ap1, b1), cp2 = Math.hypot(ap2, b2);
+  const hp1 = hueDeg(ap1, b1), hp2 = hueDeg(ap2, b2);
+  const dL = l2 - l1, dC = cp2 - cp1;
+  let dhp = ZERO;
+  if (cp1 * cp2 !== ZERO) {
+    dhp = hp2 - hp1;
+    if (dhp > 180) {
+      dhp -= 360;
+    } else if (dhp < -180) {
+      dhp += 360;
+    }
+  }
+  const dH = 2 * Math.sqrt(cp1 * cp2) * Math.sin((dhp * RAD) / 2);
+  const lBar = (l1 + l2) / 2, cpBar = (cp1 + cp2) / 2;
+  let hBar = hp1 + hp2;
+  if (cp1 * cp2 !== ZERO) {
+    if (Math.abs(hp1 - hp2) > 180) {
+      hBar += hp1 + hp2 < 360 ? 360 : -360;
+    }
+    hBar /= 2;
+  }
+  const t = ONE - 0.17 * Math.cos((hBar - 30) * RAD) + 0.24 * Math.cos(2 * hBar * RAD) + 0.32 * Math.cos((3 * hBar + 6) * RAD) - 0.2 * Math.cos((4 * hBar - 63) * RAD);
+  const dTheta = 30 * Math.exp(-(((hBar - 275) / 25) ** 2));
+  const rc = 2 * Math.sqrt(cpBar ** 7 / (cpBar ** 7 + POW25_7));
+  const sl = ONE + (0.015 * (lBar - 50) ** 2) / Math.sqrt(20 + (lBar - 50) ** 2);
+  const sc = ONE + 0.045 * cpBar, sh = ONE + 0.015 * cpBar * t;
+  const rt = -Math.sin(2 * dTheta * RAD) * rc;
+  const tL = dL / (KL * sl), tC = dC / (KC * sc), tH = dH / (KH * sh);
+  return Math.sqrt(tL ** 2 + tC ** 2 + tH ** 2 + rt * tC * tH);
+}
+
+function labOf(rgb: CvdRgb): Lab {
+  return rgbToLab(rgb[0], rgb[1], rgb[2]);
+}
+
+function pairDelta(a: CvdRgb, b: CvdRgb, mode: CvdMode | "normal"): number {
+  if (mode === "normal") {
+    return deltaE00(labOf(a), labOf(b));
+  }
+  return deltaE00(labOf(simulateLinear(a[0], a[1], a[2], mode)), labOf(simulateLinear(b[0], b[1], b[2], mode)));
+}
+
+const round1 = (n: number): number => Math.round(n * 10) / 10;
+
+/** Four CIEDE2000 distances rounded to 1 decimal, the lowest rounded view, and pass or warn. shapeCue is recorded and does not change level. */
+export function cvdPairVerdict(a: CvdRgb, b: CvdRgb, shapeCue: boolean = CVD_DEFAULTS.shapeCue): CvdPairVerdict {
+  if (!rgbOk(a) || !rgbOk(b)) {
+    throw new RangeError("cvdPairVerdict: colours must be three integers 0..255");
+  }
+  if (typeof shapeCue !== "boolean") {
+    throw new RangeError("cvdPairVerdict: shapeCue must be boolean");
+  }
+  const deltaE00: CvdDeltaE00 = {
+    normal: round1(pairDelta(a, b, "normal")),
+    protanopia: round1(pairDelta(a, b, "protanopia")),
+    deuteranopia: round1(pairDelta(a, b, "deuteranopia")),
+    tritanopia: round1(pairDelta(a, b, "tritanopia")),
+  };
+  const views: readonly (readonly [CvdView, number])[] = [["normal", deltaE00.normal], ["protanopia", deltaE00.protanopia], ["deuteranopia", deltaE00.deuteranopia], ["tritanopia", deltaE00.tritanopia]];
+  let mode: CvdView = "normal", value = deltaE00.normal;
+  for (const view of views) {
+    if (view[1] < value) {
+      value = view[1];
+      mode = view[0];
+    }
+  }
+  const level: CvdLevel = value >= COLOUR_LINT_DELTA_E_MIN ? "pass" : "warn";
+  return { deltaE00, lowest: { mode, value }, limit: COLOUR_LINT_DELTA_E_MIN, level, shapeCue };
+}
+
+function pixelsOk(px: CvdPixels): boolean {
+  return Number.isInteger(px.w) && Number.isInteger(px.h) && px.w >= MIN_DIM && px.h >= MIN_DIM && px.w <= RECIPE_MAX_DIM && px.h <= RECIPE_MAX_DIM && px.rgba.length === px.w * px.h * STRIDE;
+}
+
+/** New RGBA buffer seen through one dichromacy. Alpha is copied. The input is not mutated. Size is capped at RECIPE_MAX_DIM. */
+export function simulateCvdPixels(px: CvdPixels, mode: CvdMode): CvdPixels {
+  if (!pixelsOk(px)) {
+    throw new RangeError("simulateCvdPixels: bad buffer");
+  }
+  if (!modeOk(mode)) {
+    throw new RangeError("simulateCvdPixels: unknown mode");
+  }
+  const rgba = new Uint8Array(px.rgba.length);
+  for (let i = ZERO; i < px.rgba.length; i += STRIDE) {
+    const sim = simulateLinear(px.rgba[i] ?? ZERO, px.rgba[i + 1] ?? ZERO, px.rgba[i + 2] ?? ZERO, mode);
+    rgba[i] = sim[0];
+    rgba[i + 1] = sim[1];
+    rgba[i + 2] = sim[2];
+    rgba[i + ALPHA] = px.rgba[i + ALPHA] ?? ZERO;
+  }
+  return { w: px.w, h: px.h, rgba };
+}
+
+const freezeSwatch = (s: CvdSafeSwatch): CvdSafeSwatch => Object.freeze(s);
+
+/** Accessibility spec section 2.6 safe pairs, checked in all three simulations. */
+export const CVD_SAFE_SWATCHES: readonly CvdSafeSwatch[] = Object.freeze([
+  freezeSwatch({ ally: "#1f6fd6", enemy: "#f09618", allyName: "Cyan-Blue", enemyName: "Amber" }),
+  freezeSwatch({ ally: "#6a3fd1", enemy: "#f2c230", allyName: "Violet", enemyName: "Gold" }),
+  freezeSwatch({ ally: "#1d2b53", enemy: "#f4efe2", allyName: "Ink Navy", enemyName: "Ivory" }),
+]);
+
diff --git a/src/art/index.ts b/src/art/index.ts
index ab42d7d7..b8adae6a 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -22,3 +22,4 @@ export { NORMAL_BEVEL_PX, NORMAL_CHAMFER_DIAG, NORMAL_CHAMFER_ORTHO, NORMAL_HEIG
 export { LINT_SEAM_DELTA_MAX, TILE_SEAMLESS_DEFAULTS, TILE_VARIANTS, bakeRecipeSeamlessTile, bakeSeamlessTile, tileSeam, tileVariant, torusNoise, type SeamlessTile, type SeamlessTileOptions, type SeamlessTileResult, type TileCell, type TileSeamSource, type TileSeamReport, type TorusNoiseOptions } from "./tile-seamless.ts";
 export { AUTOTILE_DITHER_WIDTH, AUTOTILE_REF_TILE, AUTOTILE_SKIRT_PX, BLOB47_MASKS, autotileBorderSeam, autotileTile, bakeAutotile, bakeAutotileDoc, canonicalBlobMask, type AutotileAtlas } from "./autotile.ts";
 export { CLEAN_EDGE_ALPHA_EPS, CLEAN_EDGE_DIST_SCALE, CLEAN_EDGE_MAX_DIM, CLEAN_EDGE_MAX_SCALE, CLEAN_EDGE_MIN_CONTRAST, CLEAN_EDGE_MIN_SCALE, CLEAN_EDGE_ROTATE_DEFAULT_SCALE, CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE, CLEAN_EDGE_SIM_T, CLEAN_EDGE_WEIGHTS, PORTRAIT_DEFAULT_MODE, PORTRAIT_MAX_SIDE, cleanEdgeCanRotate, cleanEdgeRotate, cleanEdgeUpscale, portraitPixels, type CleanEdgeImage, type CleanEdgeRotateOptions, type CleanEdgeSource, type PortraitMode } from "./clean-edge.ts";
+export { CVD_DEFAULTS, COLOUR_LINT_DELTA_E_MIN, CVD_MODES, CVD_SAFE_SWATCHES, cvdPairVerdict, deltaE00, simulateCvd, simulateCvdPixels, type CvdDeltaE00, type CvdLevel, type CvdLowest, type CvdMode, type CvdPairVerdict, type CvdPixels, type CvdRgb, type CvdSafeSwatch, type CvdView } from "./cvd.ts";
diff --git a/tests/FLOOR b/tests/FLOOR
index 463dcf16..0975ddac 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1734
+1742
diff --git a/tests/art/a4-1-cvd.test.ts b/tests/art/a4-1-cvd.test.ts
new file mode 100644
index 00000000..858c449e
--- /dev/null
+++ b/tests/art/a4-1-cvd.test.ts
@@ -0,0 +1,124 @@
+import assert from "node:assert/strict";
+import { test } from "node:test";
+import { COLOUR_LINT_DELTA_E_MIN, CVD_SAFE_SWATCHES, cvdPairVerdict, deltaE00, simulateCvd, simulateCvdPixels, type CvdRgb, type Lab } from "../../src/art/index.ts";
+
+const hex = (h: string): CvdRgb => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
+const near = (got: number, want: number): void => {
+  assert.equal(got.toFixed(4), want.toFixed(4));
+};
+const SHARMA: readonly (readonly [Lab, Lab, number])[] = [
+  [[50.0000, 2.6772, -79.7751], [50.0000, 0.0000, -82.7485], 2.0425],
+  [[50.0000, 3.1571, -77.2803], [50.0000, 0.0000, -82.7485], 2.8615],
+  [[50.0000, 2.8361, -74.0200], [50.0000, 0.0000, -82.7485], 3.4412],
+  [[50.0000, -1.3802, -84.2814], [50.0000, 0.0000, -82.7485], 1.0000],
+  [[50.0000, -1.1848, -84.8006], [50.0000, 0.0000, -82.7485], 1.0000],
+  [[50.0000, -0.9009, -85.5211], [50.0000, 0.0000, -82.7485], 1.0000],
+  [[50.0000, 0.0000, 0.0000], [50.0000, -1.0000, 2.0000], 2.3669],
+  [[50.0000, -1.0000, 2.0000], [50.0000, 0.0000, 0.0000], 2.3669],
+  [[50.0000, 2.4900, -0.0010], [50.0000, -2.4900, 0.0009], 7.1792],
+  [[50.0000, 2.4900, -0.0010], [50.0000, -2.4900, 0.0010], 7.1792],
+  [[50.0000, 2.4900, -0.0010], [50.0000, -2.4900, 0.0011], 7.2195],
+  [[50.0000, 2.4900, -0.0010], [50.0000, -2.4900, 0.0012], 7.2195],
+  [[50.0000, -0.0010, 2.4900], [50.0000, 0.0009, -2.4900], 4.8045],
+  [[50.0000, -0.0010, 2.4900], [50.0000, 0.0010, -2.4900], 4.8045],
+  [[50.0000, -0.0010, 2.4900], [50.0000, 0.0011, -2.4900], 4.7461],
+  [[50.0000, 2.5000, 0.0000], [50.0000, 0.0000, -2.5000], 4.3065],
+  [[50.0000, 2.5000, 0.0000], [73.0000, 25.0000, -18.0000], 27.1492],
+  [[50.0000, 2.5000, 0.0000], [61.0000, -5.0000, 29.0000], 22.8977],
+  [[50.0000, 2.5000, 0.0000], [56.0000, -27.0000, -3.0000], 31.9030],
+  [[50.0000, 2.5000, 0.0000], [58.0000, 24.0000, 15.0000], 19.4535],
+  [[50.0000, 2.5000, 0.0000], [50.0000, 3.1736, 0.5854], 1.0000],
+  [[50.0000, 2.5000, 0.0000], [50.0000, 3.2972, 0.0000], 1.0000],
+  [[50.0000, 2.5000, 0.0000], [50.0000, 1.8634, 0.5757], 1.0000],
+  [[50.0000, 2.5000, 0.0000], [50.0000, 3.2592, 0.3350], 1.0000],
+  [[60.2574, -34.0099, 36.2677], [60.4626, -34.1751, 39.4387], 1.2644],
+  [[63.0109, -31.0961, -5.8663], [62.8187, -29.7946, -4.0864], 1.2630],
+  [[61.2901, 3.7196, -5.3901], [61.4292, 2.2480, -4.9620], 1.8731],
+  [[35.0831, -44.1164, 3.7933], [35.0232, -40.0716, 1.5901], 1.8645],
+  [[22.7233, 20.0904, -46.6940], [23.0331, 14.9730, -42.5619], 2.0373],
+  [[36.4612, 47.8580, 18.3852], [36.2715, 50.5065, 21.2231], 1.4146],
+  [[90.8027, -2.0831, 1.4410], [91.1528, -1.6435, 0.0447], 1.4441],
+  [[90.9257, -0.5406, -0.9208], [88.6381, -0.8985, -0.7239], 1.5381],
+  [[6.7747, -0.2908, -2.4247], [5.8714, -0.0985, -2.2286], 0.6377],
+  [[2.0776, 0.0795, -1.1350], [0.9033, -0.0636, -0.5514], 0.9082],
+];
+
+test("A4-1 deltaE00 matches all 34 Sharma pairs to 4 decimals", () => {
+  assert.equal(SHARMA.length, 34);
+  for (const row of SHARMA) {
+    near(deltaE00(row[0], row[1]), row[2]);
+  }
+});
+
+test("A4-1 deltaE00 is symmetric and zero for equal colours", () => {
+  const a: Lab = [50, 2.5, 0], b: Lab = [73, 25, -18];
+  assert.equal(deltaE00(a, b), deltaE00(b, a));
+  assert.equal(deltaE00(a, a), 0);
+});
+
+test("A4-1 Normal mockup pairs match the four published Normal deltaE00 values", () => {
+  const pairs: readonly (readonly [string, string, number])[] = [["#3EAA4E", "#CC343A", 70.6], ["#1F6FD6", "#F09618", 57.8], ["#6A3FD1", "#F2C230", 76.6], ["#1D2B53", "#F4EFE2", 74.7]];
+  for (const pair of pairs) {
+    assert.equal(cvdPairVerdict(hex(pair[0]), hex(pair[1])).deltaE00.normal.toFixed(1), pair[2].toFixed(1));
+  }
+});
+
+test("A4-1 white, black and greys stay neutral under every simulation", () => {
+  const greys: readonly CvdRgb[] = [[255, 255, 255], [0, 0, 0], [128, 128, 128], [64, 64, 64]];
+  for (const grey of greys) {
+    for (const mode of ["protanopia", "deuteranopia", "tritanopia"] as const) {
+      const sim = simulateCvd(grey, mode);
+      assert.ok(Math.abs(sim[0] - sim[1]) <= 1 && Math.abs(sim[1] - sim[2]) <= 1, mode);
+    }
+  }
+});
+
+test("A4-1 ally and enemy warn under deuteranopia, and a shape cue does not change the level", () => {
+  const ally = hex("#3EAA4E"), enemy = hex("#CC343A");
+  const warn = cvdPairVerdict(ally, enemy);
+  assert.equal(warn.level, "warn");
+  assert.deepEqual(warn.deltaE00, { normal: 70.6, protanopia: 30.6, deuteranopia: 9.4, tritanopia: 68.3 });
+  assert.deepEqual(warn.lowest, { mode: "deuteranopia", value: 9.4 });
+  assert.equal(warn.limit, COLOUR_LINT_DELTA_E_MIN);
+  assert.ok(warn.deltaE00.deuteranopia < COLOUR_LINT_DELTA_E_MIN);
+  const cued = cvdPairVerdict(ally, enemy, true);
+  assert.equal(cued.level, "warn");
+  assert.equal(cued.shapeCue, true);
+});
+
+test("A4-1 all three safe swatches pass in Normal and all three simulations", () => {
+  assert.equal(CVD_SAFE_SWATCHES.length, 3);
+  assert.equal(Object.isFrozen(CVD_SAFE_SWATCHES), true);
+  for (const swatch of CVD_SAFE_SWATCHES) {
+    assert.equal(Object.isFrozen(swatch), true);
+    assert.equal(swatch.ally, swatch.ally.toLowerCase());
+    assert.equal(swatch.enemy, swatch.enemy.toLowerCase());
+    const verdict = cvdPairVerdict(hex(swatch.ally), hex(swatch.enemy));
+    assert.equal(verdict.level, "pass", swatch.allyName);
+    assert.ok(verdict.lowest.value >= COLOUR_LINT_DELTA_E_MIN, swatch.allyName);
+  }
+});
+
+test("A4-1 simulateCvdPixels keeps alpha, does not mutate input, and rejects bad buffers", () => {
+  const rgba = new Uint8Array([62, 170, 78, 200, 204, 52, 58, 0]);
+  const before = Uint8Array.from(rgba);
+  const out = simulateCvdPixels({ w: 2, h: 1, rgba }, "deuteranopia");
+  assert.deepEqual([...rgba], [...before]);
+  assert.notEqual(out.rgba, rgba);
+  assert.equal(out.rgba[3], 200);
+  assert.equal(out.rgba[7], 0);
+  assert.deepEqual([...out.rgba.slice(0, 3)], [...simulateCvd([62, 170, 78], "deuteranopia")]);
+  assert.deepEqual([...out.rgba.slice(4, 7)], [...simulateCvd([204, 52, 58], "deuteranopia")]);
+  assert.throws(() => simulateCvdPixels({ w: 0, h: 1, rgba }, "protanopia"), RangeError);
+  assert.throws(() => simulateCvdPixels({ w: 257, h: 1, rgba: new Uint8Array(257 * 4) }, "protanopia"), RangeError);
+  assert.throws(() => simulateCvdPixels({ w: 2, h: 1, rgba: new Uint8Array(4) }, "protanopia"), RangeError);
+  assert.throws(() => simulateCvd([1, 2] as unknown as CvdRgb, "protanopia"), RangeError);
+  assert.throws(() => simulateCvd([0, 0, 0], "nope" as never), RangeError);
+});
+
+test("A4-1 pinned simulated outputs from the linear Vienot 1999 matrices", () => {
+  assert.deepEqual([...simulateCvd(hex("#3EAA4E"), "deuteranopia")], [149, 149, 82]);
+  assert.deepEqual([...simulateCvd(hex("#CC343A"), "deuteranopia")], [124, 124, 48]);
+  assert.deepEqual([...simulateCvd(hex("#1F6FD6"), "protanopia")], [105, 105, 214]);
+  assert.deepEqual([...simulateCvd([255, 255, 255], "tritanopia")], [255, 255, 255]);
+});
```
