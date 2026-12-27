# Step A1-1d r1: 1x Readability Gate

- **Step id:** `step-a1-1d` (Phase 1c.1 Wave 1 Step `A1-1d r1`, 1x readability gate, ChatA only)
- **Branch:** `step/a1-1d-r1-chatA`
- **Hand-back:** `handback/step-a1-1d/r1/HANDBACK.md`
- **Base:** `origin/main` `9d0e3c3958854fec256ac24a69238b90b1c3bd80` (`FLOOR 1639`), or the docs-only commit that added `docs/maker/steps/step-a1-1d.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a1-1d.md`)

## Goal

Implement Phase 1c.1 Wave 1 Step `A1-1d` from `docs/maker/master-plan-2026-12-23.md` (1c.1: "1x readability gate"): the strict 1x face-and-weapon readability gate, a pure `src/art/` check over baked pixels at the native 1x grid, using the `A1-1a` op-ID attribution when it is given. It follows the gate rules in the EA architecture (§4.3), the DSK data contract ("1x face-and-weapon readability gate") and the gauntlet thresholds (§2.2). Bump `tests/FLOOR` from `1639` to `1645`.

### 1. Pure module `src/art/readability.ts` (exported from `src/art/index.ts`; `art-health.ts` and `art-health-2.ts` untouched)

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- Entry point: `gateReadability1x(pixels, attribution?, opts?)`. `pixels` is `{ w, h, rgba }` (a `BakedRecipe` fits). `opts.roles` is an optional list of per-op role names indexed like `attribution.ops`.
- Types:
  - `ReadReason = "faceTooSmall" | "eyesMerged" | "eyeTooSmall" | "eyeContrast" | "weaponMerged" | "weaponTooSmall" | "weaponBroken" | "speckle"`
  - `ReadPart = { checked, pass, reasons }`
  - `ReadabilityMetrics = { facePixels, eyePixels, eyeClusters, eyeContrast, faceMinPixels, weaponPixels, weaponSeparation, weaponGaps, speckles }`
  - `ReadabilityReport = { pass, reasons, notes, marks, face, weapon, metrics }`. `notes` holds `"roleMissing"` (info) when a checked region came from the ramp fallback. `marks` lists the pixels behind the fail reasons, capped at `maxReportPixels` (Law 13).
- `READABILITY_DEFAULTS` names every threshold (Law 12): `eyeMinPx = 2`, `eyeLumaGap = 0.25`, `faceMinPx = 12`, `faceFloorPx = 8`, `faceScaleMin = 0.75`, `faceScaleMax = 2.5`, `baseW = 24`, `baseH = 28`, `headBox = [3, 1, 18, 8]`, `headTopFrac = 0.35`, `eyeBarMinWidth = 4`, `weaponLumaGap = 0.18`, `weaponSepShare = 0.6`, `weaponMinPx = 4`, `weaponBreaksMax = 1`, `speckleMax = 1`, `torsoInsetFrac = 0.25`, `maxReportPixels = 256`, `lumaScale = 255`. Luminance reuses the `A1-1b` weights `0.2126`, `0.7152`, `0.0722`, divided by 255 so gaps are on the 0..1 scale.
- The result is `{ pass, reasons, marks }` plus the data-contract parts `face` and `weapon` (`{ checked, pass, reasons }`). `pass` is false only when a fail reason is present. The gate is advisory for stored data: it never blocks save, Test or export (Law 10). It only decides whether a later Roll 4 candidate (`A1-1g`) is offered as a keeper.

### 2. Regions

- **Roles first:** when `opts.roles` names any `face`, `head` or `eyes` op, the face region is the opaque pixels owned by those ops, and eye pixels are the pixels owned by `eyes` ops. When it names any `weapon` or `held` op, the weapon region is the pixels owned by those ops.
- **v1 fallback (roles absent or all `"none"`, as every v1 op is):** the face region is the `skin` ramp pixels inside the master-base head box scaled from `24x28` to the canvas; if that box holds no skin, skin pixels in the top `35%` of the silhouette box. The weapon region is `iron`, `steel` or `leather` pixels outside the torso: outside the middle `50%` of the silhouette width, and not inside either head box (so dark eyes are never read as a weapon).
- Outline pixels (opaque pixels owned by no op, or, without attribution, pixels painted with an outline colour) never join a region.
- A region with no pixels is not checked. A prop with no face and no weapon, such as `moss-crate`, passes with both parts `checked: false`.

### 3. Checks (native 1x grid, 4-connected clusters found with an iterative stack, Law 13)

1. **Face area:** `faceTooSmall` when the largest contiguous face cluster plus eye pixels is below `max(8, round(12 * clamp((w * h) / (24 * 28), 0.75, 2.5)))`.
2. **Eye clusters:** without an `eyes` role, eye pixels are the non-face, non-outline opaque pixels inside the face box that touch a face pixel. `eyesMerged` when the eye pixels form exactly one cluster, hold at least 3 pixels, and span at least `eyeBarMinWidth = 4` px (the flat dark bar). `eyeTooSmall` when there are no eye pixels or any eye cluster has fewer than `eyeMinPx = 2` pixels.
3. **Eye contrast:** `eyeContrast` when the mean absolute luminance difference between eye pixels and their 4-adjacent face pixels is below `0.25`.
4. **Weapon size:** `weaponTooSmall` when the largest weapon cluster has fewer than `weaponMinPx = 4` pixels.
5. **Weapon breaks:** `weaponBroken` when the weapon box has more than `weaponBreaksMax = 1` gap along its longer axis.
6. **Weapon separation:** over the 4-adjacent border pairs between weapon pixels and other opaque pixels, a pair counts as separated when the neighbour is an outline line or the luminance gap is at least `0.18`. `weaponMerged` when the separated share is below `0.6`. A weapon with no touching neighbour passes.
7. **Speckle:** `speckle` when more than `speckleMax = 1` isolated 1-px colour speckles (a pixel whose 4 neighbours are all a different colour or clear) lie inside the face box or the weapon region.

### 4. Tests and FLOOR (`tests/art/a1-1d-readability.test.ts`, `tests/FLOOR`)

- 6 tests: (1) `moss-crate` via `bakeRecipeInspect` passes the gate unchecked at tile 32 and 48, its pixels equal `bakeRecipe`, and the tile 32 golden SHA-256 `5c8bbaec...` is unchanged; (2) two separated 2-px eyes with a bright side weapon pass with `roleMissing`, and one 6-px eye bar fails `eyesMerged` with marks; (3) two 1-px eyes fail `eyeTooSmall` (and `speckle`), low-contrast eyes fail `eyeContrast`, and a face with no eyes fails `eyeTooSmall`; (4) a dull weapon against the cloak fails `weaponMerged`, an outline line between them passes, a 2-px weapon fails `weaponTooSmall`, and a dashed weapon fails `weaponBroken`; (5) op roles pick the eyes, face and weapon regions and drop the `roleMissing` note; (6) `0x0`, `0x5`, `5x0` and `1x1` canvases pass unchecked, two runs match, speckles are reported, marks stay within 256, and inputs are not mutated.
- Update `tests/FLOOR` from `1639` to `1645`.

## Out of scope / do not touch

- Defer cleanly to `A1-1e` (Bayer/textures), `A1-1f` (reference palette + underlay), `A1-1g` (debug panels + Roll 4), `A1-1h` (sel-out + AO), and `1c.3` (`M1`-`M8` macros + tightened `recipe-lint` v1).
- `src/art/art-health.ts`, `src/art/art-health-2.ts`, `src/art/recipe-bake.ts` and `src/art/recipe-inspect.ts` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged; gate reports are never stored.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, or the 6 permanent pins (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`).

## Decisions

- Regions follow the data contract: op roles when given, otherwise the v1 ramp fallback, with `roleMissing` as an info note that does not fail the gate.
- Props are not checked. The fallback only finds a face from `skin` pixels and a weapon from `iron`/`steel`/`leather` pixels, so `moss-crate` (crate, leaf, and `steel8` rivets at tile 48) has neither region and passes.
- `eyesMerged` needs one eye cluster at least 4 px wide, matching the UX eye-bar width, so one compact 2x2 eye is not called a merged bar.
- Without an `eyes` role, eye pixels are non-face pixels touching the face inside the face box, so low-contrast or glowing eyes are still found and judged by `eyeContrast`.
- Face minimum uses the gauntlet scaling (`faceFloorPx 8`, clamp `0.75`..`2.5`), which gives 12 at `24x28` and 30 at `48x48`.
- Sel-out is `A1-1h`, so today only an outline line or a luminance gap separates a weapon from the body.
- `step-size` is `347` counted lines (`+346 -1`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/readability.ts` | new | 208 | `7418b1efe6275216c3c1bad415e6226ffe38dea8` |
| `src/art/index.ts` | update | 11 | `827e864b2ac416b9f2bf69d76bdf4e0b80a13917` |
| `tests/FLOOR` | update | 1 | `5b2b56c67c1b4a364fa5ec028f0f98fb3865ddd7` |
| `tests/art/a1-1d-readability.test.ts` | new | 136 | `5c558ac148d9a14770570024f7ffb24b39298e3a` |

**Done means:**
- `bash scripts/step-size.sh 9d0e3c3958854fec256ac24a69238b90b1c3bd80` <= `350` target, hard cap `400` (trial `347` changed lines, `+346 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1645 pass / 0 fail`, `FLOOR 1645`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a1-1d-readability.test.ts tests/art/a1-1c-art-health-2.test.ts tests/art/a1-1b-art-health-1.test.ts tests/art/a1-1a-op-attribution.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 6/6 permanent pins unchanged; `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json` show no diff.
- Branch `step/a1-1d-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `c9f23d82` on `9d0e3c39`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 970a771..827e864 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -8,3 +8,4 @@ export { createRecipeCache, RECIPE_CACHE_MAX_BYTES, RECIPE_CACHE_MAX_ENTRIES, ty
 export { bakeRecipeInspect, NO_OP, OP_ROLE_NONE, occludedOps, opAt, opSummary, type InspectResult, type OpAttribution, type OpBbox, type OpMeta } from "./recipe-inspect.ts";
 export { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthBox, type ArtHealthCode, type ArtHealthFinding, type ArtHealthMetrics, type ArtHealthOptions, type ArtHealthPixels, type ArtHealthPixel, type ArtHealthReport, type ArtHealthSeverity } from "./art-health.ts";
 export { ART_HEALTH_2_DEFAULTS, lintArtHealth, lintArtHealthII, type ArtHealth2Code, type ArtHealth2Metrics, type ArtHealth2Options, type ArtHealth2Report, type ArtHealthAllOptions, type ArtHealthAllReport, type ArtHealthAnyFinding } from "./art-health-2.ts";
+export { READABILITY_DEFAULTS, gateReadability1x, type ReadPart, type ReadReason, type ReadabilityMetrics, type ReadabilityOptions, type ReadabilityReport } from "./readability.ts";
diff --git a/src/art/readability.ts b/src/art/readability.ts
new file mode 100644
index 0000000..7418b1e
--- /dev/null
+++ b/src/art/readability.ts
@@ -0,0 +1,208 @@
+import { ART_HEALTH_DEFAULTS, type ArtHealthPixel, type ArtHealthPixels } from "./art-health.ts";
+import { PALETTE, outlineRgb, rgb, type Rgb } from "./palette.ts";
+import { NO_OP, opAt, type OpAttribution } from "./recipe-inspect.ts";
+export type ReadReason = "faceTooSmall" | "eyesMerged" | "eyeTooSmall" | "eyeContrast" | "weaponMerged" | "weaponTooSmall" | "weaponBroken" | "speckle";
+export type ReadPart = { readonly checked: boolean; readonly pass: boolean; readonly reasons: readonly ReadReason[] };
+export type ReadabilityMetrics = { readonly facePixels: number; readonly eyePixels: number; readonly eyeClusters: number; readonly eyeContrast: number; readonly faceMinPixels: number; readonly weaponPixels: number; readonly weaponSeparation: number; readonly weaponGaps: number; readonly speckles: number };
+export type ReadabilityReport = { readonly pass: boolean; readonly reasons: readonly ReadReason[]; readonly notes: readonly "roleMissing"[]; readonly marks: readonly ArtHealthPixel[]; readonly face: ReadPart; readonly weapon: ReadPart; readonly metrics: ReadabilityMetrics };
+export type ReadabilityOptions = { readonly roles?: readonly string[] };
+export const READABILITY_DEFAULTS = {
+  eyeMinPx: 2, eyeLumaGap: 0.25, faceMinPx: 12, faceFloorPx: 8, faceScaleMin: 0.75, faceScaleMax: 2.5, baseW: 24, baseH: 28,
+  headBox: [3, 1, 18, 8], headTopFrac: 0.35, eyeBarMinWidth: 4, weaponLumaGap: 0.18, weaponSepShare: 0.6, weaponMinPx: 4,
+  weaponBreaksMax: 1, speckleMax: 1, torsoInsetFrac: 0.25, maxReportPixels: 256, lumaScale: 255,
+} as const;
+const NO_HEXES: readonly string[] = [], NO_ROLE = "";
+const D = READABILITY_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3;
+const N4: readonly (readonly [number, number])[] = [[0, -1], [-1, 0], [1, 0], [0, 1]];
+const FACE_ROLES: readonly string[] = ["face", "head", "eyes"], WEAPON_ROLES: readonly string[] = ["weapon", "held"];
+type Box = { x0: number; y0: number; x1: number; y1: number };
+type Regions = { face: Uint8Array; eyes: Uint8Array; weapon: Uint8Array; faceByRole: boolean; weaponByRole: boolean; eyesByRole: boolean };
+type Part = { reasons: ReadReason[]; marks: ArtHealthPixel[]; checked: boolean };
+const byteAt = (b: Uint8Array, i: number): number => b[i] ?? ZERO;
+const inside = (px: ArtHealthPixels, x: number, y: number): boolean => x >= ZERO && y >= ZERO && x < px.w && y < px.h;
+const opaqueAt = (px: ArtHealthPixels, x: number, y: number): boolean => inside(px, x, y) && byteAt(px.rgba, (y * px.w + x) * STRIDE + ALPHA) > ZERO;
+const chan = (px: ArtHealthPixels, x: number, y: number, c: number): number => byteAt(px.rgba, (y * px.w + x) * STRIDE + c);
+const lumaAt = (px: ArtHealthPixels, x: number, y: number): number => (ART_HEALTH_DEFAULTS.lumaR * chan(px, x, y, ZERO) + ART_HEALTH_DEFAULTS.lumaG * chan(px, x, y, ONE) + ART_HEALTH_DEFAULTS.lumaB * chan(px, x, y, 2)) / D.lumaScale;
+const colourAt = (px: ArtHealthPixels, x: number, y: number): string => `${chan(px, x, y, ZERO)},${chan(px, x, y, ONE)},${chan(px, x, y, 2)}`;
+const keyOf = (c: Rgb): string => `${c[ZERO]},${c[ONE]},${c[2]}`;
+const rampKeys = (names: readonly string[]): ReadonlySet<string> => new Set(names.flatMap((n) => (PALETTE.ramps[n] ?? NO_HEXES).map((h) => keyOf(rgb(h)))));
+const FACE_KEYS = rampKeys(["skin"]), WEAPON_KEYS = rampKeys(["iron", "steel", "leather"]);
+const OUTLINE_KEYS: ReadonlySet<string> = new Set([...Object.keys(PALETTE.ramps).map((n) => keyOf(outlineRgb(n))), keyOf(rgb(PALETTE.outline.colour))]);
+const inBox = (b: Box, x: number, y: number): boolean => x >= b.x0 && x <= b.x1 && y >= b.y0 && y <= b.y1;
+const count = (m: Uint8Array): number => m.reduce((s, v) => s + v, ZERO);
+const listOf = (px: ArtHealthPixels, m: Uint8Array): ArtHealthPixel[] => [...m.keys()].filter((i) => m[i] === ONE).map((i) => ({ x: i % px.w, y: Math.floor(i / px.w) }));
+function maskBox(px: ArtHealthPixels, m: Uint8Array): Box | null {
+  let box: Box | null = null;
+  for (const p of listOf(px, m)) {
+    box = box === null ? { x0: p.x, y0: p.y, x1: p.x, y1: p.y } : { x0: Math.min(box.x0, p.x), y0: Math.min(box.y0, p.y), x1: Math.max(box.x1, p.x), y1: Math.max(box.y1, p.y) };
+  }
+  return box;
+}
+function outlineAt(px: ArtHealthPixels, attr: OpAttribution | undefined, x: number, y: number): boolean {
+  if (!opaqueAt(px, x, y)) return false;
+  if (attr !== undefined && x < attr.w && y < attr.h) return attr.opIndex[y * attr.w + x] === NO_OP;
+  return OUTLINE_KEYS.has(colourAt(px, x, y));
+}
+function roleAt(attr: OpAttribution | undefined, roles: readonly string[] | undefined, x: number, y: number): string {
+  const owner = attr === undefined || roles === undefined ? null : opAt(attr, x, y);
+  return owner === null || roles === undefined ? "" : roles[owner.index] ?? NO_ROLE;
+}
+function components(px: ArtHealthPixels, mask: Uint8Array): ArtHealthPixel[][] {
+  const seen = new Uint8Array(mask.length), out: ArtHealthPixel[][] = [];
+  for (let s = ZERO; s < mask.length; s++) {
+    if (mask[s] !== ONE || seen[s] === ONE) continue;
+    const group: ArtHealthPixel[] = [], stack = [s];
+    seen[s] = ONE;
+    while (stack.length > ZERO) {
+      const i = stack.pop() ?? ZERO, x = i % px.w, y = Math.floor(i / px.w);
+      group.push({ x, y });
+      for (const [dx, dy] of N4) {
+        const nx = x + dx, ny = y + dy, j = ny * px.w + nx;
+        if (!inside(px, nx, ny) || mask[j] !== ONE || seen[j] === ONE) continue;
+        seen[j] = ONE;
+        stack.push(j);
+      }
+    }
+    out.push(group);
+  }
+  return out;
+}
+const largest = (groups: readonly ArtHealthPixel[][]): number => groups.reduce((best, g) => Math.max(best, g.length), ZERO);
+function flag(out: Part, hit: boolean, reason: ReadReason, marks: readonly ArtHealthPixel[]): void {
+  if (!hit) return;
+  out.reasons.push(reason);
+  out.marks.push(...marks);
+}
+function findRegions(px: ArtHealthPixels, attr: OpAttribution | undefined, roles: readonly string[] | undefined): Regions {
+  const n = px.w * px.h, r: Regions = { face: new Uint8Array(n), eyes: new Uint8Array(n), weapon: new Uint8Array(n), faceByRole: false, weaponByRole: false, eyesByRole: false };
+  r.faceByRole = roles !== undefined && roles.some((v) => FACE_ROLES.includes(v));
+  r.weaponByRole = roles !== undefined && roles.some((v) => WEAPON_ROLES.includes(v));
+  r.eyesByRole = roles !== undefined && roles.includes("eyes");
+  const sil = maskBox(px, Uint8Array.from({ length: n }, (_, i) => (opaqueAt(px, i % px.w, Math.floor(i / px.w)) ? ONE : ZERO)));
+  if (sil === null) return r;
+  const [hx, hy, hw, hh] = D.headBox, sx = px.w / D.baseW, sy = px.h / D.baseH;
+  const boxes: readonly Box[] = [
+    { x0: Math.floor(hx * sx), y0: Math.floor(hy * sy), x1: Math.ceil((hx + hw) * sx) - ONE, y1: Math.ceil((hy + hh) * sy) - ONE },
+    { x0: sil.x0, y0: sil.y0, x1: sil.x1, y1: sil.y0 + Math.ceil((sil.y1 - sil.y0 + ONE) * D.headTopFrac) - ONE },
+  ];
+  const inset = Math.floor((sil.x1 - sil.x0 + ONE) * D.torsoInsetFrac);
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      if (!opaqueAt(px, x, y) || outlineAt(px, attr, x, y)) continue;
+      const i = y * px.w + x, role = roleAt(attr, roles, x, y), colour = colourAt(px, x, y);
+      const inHead = boxes.some((b) => inBox(b, x, y)), side = x < sil.x0 + inset || x > sil.x1 - inset;
+      r.face[i] = (r.faceByRole ? FACE_ROLES.includes(role) : inHead && FACE_KEYS.has(colour)) ? ONE : ZERO;
+      r.eyes[i] = r.eyesByRole && role === "eyes" ? ONE : ZERO;
+      r.weapon[i] = (r.weaponByRole ? WEAPON_ROLES.includes(role) : !inHead && side && WEAPON_KEYS.has(colour)) ? ONE : ZERO;
+    }
+  }
+  const hit = r.faceByRole ? undefined : boxes.find((b) => listOf(px, r.face).some((p) => inBox(b, p.x, p.y)));
+  for (const p of hit === undefined ? [] : listOf(px, r.face)) {
+    if (hit !== undefined && !inBox(hit, p.x, p.y)) {
+      r.face[p.y * px.w + p.x] = ZERO;
+    }
+  }
+  return r;
+}
+function checkFace(px: ArtHealthPixels, attr: OpAttribution | undefined, r: Regions, m: { facePixels: number; eyePixels: number; clusters: number; contrast: number; minPixels: number }): Part {
+  const out: Part = { reasons: [], marks: [], checked: count(r.face) + count(r.eyes) > ZERO };
+  if (!out.checked) return out;
+  const ratio = (px.w * px.h) / (D.baseW * D.baseH);
+  m.minPixels = Math.max(D.faceFloorPx, Math.round(D.faceMinPx * Math.min(D.faceScaleMax, Math.max(D.faceScaleMin, ratio))));
+  const area = maskBox(px, r.face);
+  if (!r.eyesByRole && area !== null) {
+    for (let y = area.y0; y <= area.y1; y++) {
+      for (let x = area.x0; x <= area.x1; x++) {
+        const i = y * px.w + x;
+        if (!opaqueAt(px, x, y) || outlineAt(px, attr, x, y) || r.face[i] === ONE || r.weapon[i] === ONE) continue;
+        if (N4.some(([dx, dy]) => inside(px, x + dx, y + dy) && r.face[(y + dy) * px.w + x + dx] === ONE)) {
+          r.eyes[i] = ONE;
+        }
+      }
+    }
+  }
+  m.facePixels = largest(components(px, r.face));
+  m.eyePixels = count(r.eyes);
+  const groups = components(px, r.eyes), eyeBox = maskBox(px, r.eyes);
+  m.clusters = groups.length;
+  flag(out, m.facePixels + m.eyePixels < m.minPixels, "faceTooSmall", listOf(px, r.face));
+  flag(out, groups.length === ONE && m.eyePixels >= D.eyeMinPx + ONE && eyeBox !== null && eyeBox.x1 - eyeBox.x0 + ONE >= D.eyeBarMinWidth, "eyesMerged", listOf(px, r.eyes));
+  flag(out, groups.length === ZERO || groups.some((g) => g.length < D.eyeMinPx), "eyeTooSmall", groups.filter((g) => g.length < D.eyeMinPx).flat());
+  let sum = ZERO, pairs = ZERO;
+  for (const e of listOf(px, r.eyes)) {
+    for (const [dx, dy] of N4) {
+      const nx = e.x + dx, ny = e.y + dy;
+      if (!inside(px, nx, ny) || r.face[ny * px.w + nx] !== ONE) continue;
+      sum += Math.abs(lumaAt(px, e.x, e.y) - lumaAt(px, nx, ny));
+      pairs += ONE;
+    }
+  }
+  m.contrast = pairs === ZERO ? ZERO : sum / pairs;
+  flag(out, m.eyePixels > ZERO && m.contrast < D.eyeLumaGap, "eyeContrast", listOf(px, r.eyes));
+  return out;
+}
+function axisGaps(px: ArtHealthPixels, mask: Uint8Array, box: Box): number {
+  const horizontal = box.x1 - box.x0 >= box.y1 - box.y0;
+  let gaps = ZERO, inGap = false;
+  for (let a = horizontal ? box.x0 : box.y0; a <= (horizontal ? box.x1 : box.y1); a++) {
+    let hit = false;
+    for (let b = horizontal ? box.y0 : box.x0; b <= (horizontal ? box.y1 : box.x1); b++) {
+      hit = hit || mask[(horizontal ? b : a) * px.w + (horizontal ? a : b)] === ONE;
+    }
+    gaps += !hit && !inGap ? ONE : ZERO;
+    inGap = !hit;
+  }
+  return gaps;
+}
+function checkWeapon(px: ArtHealthPixels, attr: OpAttribution | undefined, r: Regions, m: { weaponPixels: number; separation: number; gaps: number }): Part {
+  const out: Part = { reasons: [], marks: [], checked: count(r.weapon) > ZERO };
+  m.weaponPixels = count(r.weapon);
+  if (!out.checked) return out;
+  const main = components(px, r.weapon).reduce((best, g) => (g.length > best.length ? g : best), [] as ArtHealthPixel[]);
+  flag(out, main.length < D.weaponMinPx, "weaponTooSmall", main);
+  const box = maskBox(px, r.weapon);
+  m.gaps = box === null ? ZERO : axisGaps(px, r.weapon, box);
+  flag(out, m.gaps > D.weaponBreaksMax, "weaponBroken", listOf(px, r.weapon));
+  let border = ZERO, separated = ZERO;
+  const weak: ArtHealthPixel[] = [];
+  for (const p of listOf(px, r.weapon)) {
+    for (const [dx, dy] of N4) {
+      const nx = p.x + dx, ny = p.y + dy;
+      if (!opaqueAt(px, nx, ny) || r.weapon[ny * px.w + nx] === ONE) continue;
+      border += ONE;
+      const apart = outlineAt(px, attr, nx, ny) || Math.abs(lumaAt(px, p.x, p.y) - lumaAt(px, nx, ny)) >= D.weaponLumaGap;
+      separated += apart ? ONE : ZERO;
+      if (!apart) {
+        weak.push(p);
+      }
+    }
+  }
+  m.separation = border === ZERO ? ONE : separated / border;
+  flag(out, border > ZERO && m.separation < D.weaponSepShare, "weaponMerged", weak);
+  return out;
+}
+function speckles(px: ArtHealthPixels, attr: OpAttribution | undefined, r: Regions, faceChecked: boolean): ArtHealthPixel[] {
+  const area = maskBox(px, r.face), spots: ArtHealthPixel[] = [];
+  for (let y = ZERO; y < px.h; y++) {
+    for (let x = ZERO; x < px.w; x++) {
+      const i = y * px.w + x, inFace = faceChecked && area !== null && inBox(area, x, y), c = colourAt(px, x, y);
+      if (!opaqueAt(px, x, y) || outlineAt(px, attr, x, y) || (!inFace && r.weapon[i] !== ONE)) continue;
+      if (N4.every(([dx, dy]) => !opaqueAt(px, x + dx, y + dy) || colourAt(px, x + dx, y + dy) !== c)) {
+        spots.push({ x, y });
+      }
+    }
+  }
+  return spots;
+}
+export function gateReadability1x(pixels: ArtHealthPixels, attribution?: OpAttribution, opts?: ReadabilityOptions): ReadabilityReport {
+  const roles = opts?.roles, r = findRegions(pixels, attribution, roles);
+  const m = { facePixels: ZERO, eyePixels: ZERO, clusters: ZERO, contrast: ZERO, minPixels: ZERO, weaponPixels: ZERO, separation: ONE, gaps: ZERO };
+  const face = checkFace(pixels, attribution, r, m), weapon = checkWeapon(pixels, attribution, r, m);
+  const spots = speckles(pixels, attribution, r, face.checked);
+  const reasons: ReadReason[] = [...face.reasons, ...weapon.reasons], marks: ArtHealthPixel[] = [...face.marks, ...weapon.marks];
+  flag({ reasons, marks, checked: true }, spots.length > D.speckleMax, "speckle", spots);
+  const fallback = (face.checked && !r.faceByRole) || (weapon.checked && !r.weaponByRole);
+  const part = (p: Part): ReadPart => ({ checked: p.checked, pass: p.reasons.length === ZERO, reasons: p.reasons });
+  const metrics: ReadabilityMetrics = { facePixels: m.facePixels, eyePixels: m.eyePixels, eyeClusters: m.clusters, eyeContrast: m.contrast, faceMinPixels: m.minPixels, weaponPixels: m.weaponPixels, weaponSeparation: m.separation, weaponGaps: m.gaps, speckles: spots.length };
+  return { pass: reasons.length === ZERO, reasons, notes: fallback ? ["roleMissing"] : [], marks: marks.slice(ZERO, D.maxReportPixels), face: part(face), weapon: part(weapon), metrics };
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index 9c54547..5b2b56c 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1639
+1645
diff --git a/tests/art/a1-1d-readability.test.ts b/tests/art/a1-1d-readability.test.ts
new file mode 100644
index 0000000..5c558ac
--- /dev/null
+++ b/tests/art/a1-1d-readability.test.ts
@@ -0,0 +1,136 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { READABILITY_DEFAULTS, bakeRecipe, bakeRecipeInspect, gateReadability1x, outlineRgb, stepOf, type ArtRecipe, type OpAttribution } from "../../src/art/index.ts";
+const root = fileURLToPath(new URL("../..", import.meta.url));
+const MOSS = JSON.parse(readFileSync(`${root}data/recipes/moss-crate@1.json`, "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const STRIDE = 4, ALPHA = 3, OPAQUE = 255, ZERO = 0;
+type Px = { w: number; h: number; rgba: Uint8Array };
+const blank = (w: number, h: number): Px => ({ w, h, rgba: new Uint8Array(w * h * STRIDE) });
+const SKIN = stepOf("skin", 3), EYE = stepOf("iron", 0), CLOAK = stepOf("roof_slate", 2);
+const BLADE = stepOf("steel", 6), DULL = stepOf("steel", 2), GLOW = stepOf("straw", 2);
+function paint(px: Px, x: number, y: number, c: readonly number[]): void {
+  px.rgba.set([c[0] ?? ZERO, c[1] ?? ZERO, c[2] ?? ZERO, OPAQUE], (y * px.w + x) * STRIDE);
+}
+function fill(px: Px, x0: number, y0: number, w: number, h: number, c: readonly number[]): void {
+  for (let y = y0; y < y0 + h; y++) {
+    for (let x = x0; x < x0 + w; x++) paint(px, x, y, c);
+  }
+}
+function figure(eyes: string, weapon?: readonly number[], line?: readonly number[]): Px {
+  const px = blank(24, 28);
+  fill(px, 6, 2, 12, 8, SKIN);
+  fill(px, 6, 10, 12, 14, CLOAK);
+  if (eyes === "two") {
+    fill(px, 9, 6, 2, 1, EYE);
+    fill(px, 13, 6, 2, 1, EYE);
+  }
+  if (eyes === "bar") {
+    fill(px, 9, 6, 6, 1, EYE);
+  }
+  if (eyes === "pin") {
+    paint(px, 9, 6, EYE);
+    paint(px, 14, 6, EYE);
+  }
+  if (eyes === "low") {
+    fill(px, 9, 6, 2, 1, GLOW);
+    fill(px, 13, 6, 2, 1, GLOW);
+  }
+  if (line !== undefined) {
+    fill(px, 17, 10, 1, 14, line);
+  }
+  if (weapon !== undefined) {
+    fill(px, 18, 11, 1, 8, weapon);
+  }
+  return px;
+}
+test("A1-1d moss-crate passes the 1x gate at tile 32 and 48 with unchanged v1 golden pixels", () => {
+  for (const tile of [32, 48]) {
+    const seen = bakeRecipeInspect(MOSS, undefined, 11, tile);
+    assert.ok(seen.ok);
+    const plain = bakeRecipe(MOSS, undefined, 11, tile);
+    assert.ok(plain.ok);
+    assert.deepEqual(seen.baked.rgba, plain.baked.rgba);
+    const gate = gateReadability1x(seen.baked, seen.attribution);
+    assert.equal(gate.pass, true);
+    assert.deepEqual(gate.reasons, []);
+    assert.equal(gate.face.checked, false);
+    assert.equal(gate.weapon.checked, false);
+  }
+  const base = bakeRecipeInspect(MOSS, undefined, 11, 32);
+  assert.ok(base.ok);
+  assert.equal(createHash("sha256").update(base.baked.rgba).digest("hex"), MOSS_SHA);
+  assert.equal(READABILITY_DEFAULTS.maxReportPixels, 256);
+});
+test("A1-1d two separated 2-px eyes and a bright side weapon pass; a merged eye bar fails eyesMerged", () => {
+  const pass = gateReadability1x(figure("two", BLADE));
+  assert.equal(pass.pass, true);
+  assert.deepEqual(pass.reasons, []);
+  assert.equal(pass.face.checked, true);
+  assert.equal(pass.weapon.checked, true);
+  assert.equal(pass.metrics.eyeClusters, 2);
+  assert.deepEqual(pass.notes, ["roleMissing"]);
+  const bar = gateReadability1x(figure("bar"));
+  assert.equal(bar.pass, false);
+  assert.deepEqual(bar.reasons, ["eyesMerged"]);
+  assert.equal(bar.face.pass, false);
+  assert.ok(bar.marks.length > 0);
+});
+test("A1-1d pinpoint eyes fail eyeTooSmall and low-contrast eyes fail eyeContrast", () => {
+  assert.deepEqual(gateReadability1x(figure("pin")).reasons, ["eyeTooSmall", "speckle"]);
+  const low = gateReadability1x(figure("low"));
+  assert.deepEqual(low.reasons, ["eyeContrast"]);
+  assert.ok(low.metrics.eyeContrast < READABILITY_DEFAULTS.eyeLumaGap);
+  assert.deepEqual(gateReadability1x(figure("none")).reasons, ["eyeTooSmall"]);
+});
+test("A1-1d weapon merged into the cloak, tiny weapon, and broken weapon fail; an outline line separates", () => {
+  const merged = gateReadability1x(figure("two", DULL));
+  assert.deepEqual(merged.reasons, ["weaponMerged"]);
+  assert.equal(merged.metrics.weaponSeparation, 0);
+  assert.equal(merged.weapon.pass, false);
+  assert.equal(gateReadability1x(figure("two", DULL, outlineRgb("roof_slate"))).pass, true);
+  const tiny = figure("two");
+  fill(tiny, 18, 12, 1, 2, BLADE);
+  assert.deepEqual(gateReadability1x(tiny).reasons, ["weaponTooSmall"]);
+  const broken = figure("two");
+  fill(broken, 18, 11, 1, 2, BLADE);
+  fill(broken, 18, 14, 1, 2, BLADE);
+  fill(broken, 18, 17, 1, 2, BLADE);
+  assert.equal(gateReadability1x(broken).reasons.includes("weaponBroken"), true);
+});
+test("A1-1d op roles pick face, eyes and weapon regions without the roleMissing note", () => {
+  const px = figure("two", DULL);
+  const opIndex = Int16Array.from({ length: 24 * 28 }, (_, i) => {
+    const x = i % 24, y = Math.floor(i / 24), eye = y === 6 && ((x >= 9 && x <= 10) || (x >= 13 && x <= 14));
+    return px.rgba[i * STRIDE + ALPHA] === 0 ? -1 : eye ? 0 : x === 18 && y >= 11 && y < 19 ? 3 : y < 10 ? 1 : 2;
+  });
+  const ops: OpAttribution["ops"] = [0, 1, 2, 3].map((i) => ({ id: i, index: i, op: "put" as const, mat: null, role: "none" as const, paintedPixels: 1, visiblePixels: 1, bbox: null }));
+  const attr: OpAttribution = { w: 24, h: 28, opIndex, ops };
+  const byRole = gateReadability1x(px, attr, { roles: ["eyes", "face", "body", "weapon"] });
+  assert.deepEqual(byRole.reasons, ["weaponMerged"]);
+  assert.deepEqual(byRole.notes, []);
+  assert.equal(byRole.metrics.weaponPixels, 8);
+});
+test("A1-1d degenerate canvases pass unchecked, results repeat, and marks stay capped", () => {
+  for (const [w, h] of [[0, 0], [0, 5], [5, 0], [1, 1]] as const) {
+    const gate = gateReadability1x(blank(w, h));
+    assert.equal(gate.pass, true);
+    assert.equal(gate.face.checked, false);
+  }
+  const noisy = figure("two", BLADE);
+  for (let k = 0; k < 6; k++) paint(noisy, 7 + k * 2, 4, EYE);
+  const one = gateReadability1x(noisy), two = gateReadability1x(noisy);
+  assert.deepEqual(one, two);
+  assert.equal(one.reasons.includes("speckle"), true);
+  const wide = blank(300, 20);
+  fill(wide, 0, 0, 300, 20, SKIN);
+  for (let x = 0; x < 300; x += 2) paint(wide, x, 3, EYE);
+  const big = gateReadability1x(wide);
+  assert.ok(big.marks.length <= READABILITY_DEFAULTS.maxReportPixels);
+  const before = wide.rgba.slice();
+  gateReadability1x(wide);
+  assert.deepEqual(wide.rgba, before);
+});
```
