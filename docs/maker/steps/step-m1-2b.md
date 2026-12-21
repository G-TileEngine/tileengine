# Step M1-2b: time-of-day lighting regimes (Part 1, Item 2, slice b)

**Done means:** a stage plays in one of four time-of-day regimes, `day`, `morning`, `evening` or `night`, picked by the stored lighting fields, and the play/Test board shows it through the existing sunny look (JS reference in `src/runtime/render/sun.ts`, GPU pass in `src/runtime/canvas/sun-gl.ts`), with GL equal to JS (0 px off by more than 2) and no Bayer / checker dots in every regime.

- **Reader (`src/project/load/lighting.ts`, new):** follows project-format **r47** and CN-033. `project.settings.lighting?` and `stage.lighting?` are `"day" | "morning" | "evening" | "night"`. Precedence: `stage.lighting` (if set and valid), then `project.settings.lighting` (if set and valid), then `"day"`. **`stage.lighting` inherits by omission only: `null` is invalid** (r47 §6.5 and CN-033 §2: "Omission-only inherit. No `null`"), as is `null` on the project. `null`, an unknown string or a wrong type gives the warning `lightingInvalid` (severity warning, path `project.json#/project/settings/lighting` or `stages/<id>.json#/lighting`, detail the value as text); that level is skipped and the next level is used. The stored value is never rewritten (Law 10). `readProject` adds these warnings; `lightingOf(manifest, stage)` resolves the regime for play. `tile-project` stays v6 and `stage` stays v2.
- **Regimes (`src/runtime/render/sun.ts`):** `REGIMES` holds one engine-constant parameter set per regime. Each scales the day chain's glow, wash, vignette and shaft gain and ink, sets the sky band's ink and alpha scale, then tones every channel (`x tone + add`) before rounding step 2. The shaft levels and sky row steps (the M1-2a bands) are unchanged, so every regime keeps flat stepped bands.
  - `day`: the identity (all scales 1, tone [1, 1, 1], add [0, 0, 0], sky ink [214, 232, 255]). It draws exactly the M1-2a look, byte for byte.
  - `morning`: its own tuned look, a cool pale early light (glow 0.8, shaft 0.7 with ink 0.6, sky ink [226, 236, 255], tone [0.97, 1, 1.04], add [4, 6, 8]).
  - `evening`: golden hour, warm amber (glow 1.2 with ink 1.3, wash 1.4, shaft 1.3 with ink 1.4, sky 1.2 with ink [255, 196, 140], tone [1.04, 0.96, 0.84], add [6, 0, -6]).
  - `night`: a darker blue base (glow 0.3, shaft 0.35, vignette 1.6, sky 0.6 with ink [120, 150, 220], tone [0.5, 0.56, 0.74], add [0, 2, 10]), plus the deeper night wash and the `nightVariant` swap below.
- **GL (`src/runtime/canvas/sun-gl.ts`):** the same formulas in the same order. A new `uniform int regime` (0 day, 1 morning, 2 evening, 3 night) picks each regime value from the same `REGIMES` table; for regime 0 every pick returns the day value, so the day arithmetic is the M1-2a arithmetic.
- **Driver (`src/runtime/host/raf-driver.ts`):** new option `lighting?` (default `LIGHTING_DEFAULT`, `"day"`), passed to `look.apply`.
- **Play (`tools/play-stage/page.ts`, `looks.ts`, `art.ts`):** the page resolves `regime = lightingOf(docs.manifest, docs.stage)` and gives it to the driver and to `litPlan`. `REGIME_WASH` keeps today's `WASH` (0.5) for day, morning and evening and uses 0.8 at night. On night only, `nightSwap(manifest)` maps each day asset to its `nightVariant` (r30: on the day asset) when the night asset exists, is not the day asset, has no `nightVariant` of its own (no chain or cycle) and matches geometry (kind, tile/grid or frame/layout/frames); otherwise the day asset is drawn. `createMoonlit` swaps the scene's sheets. `picturesFor` also loads night art so the swapped sheets have pictures.
- M1-1a to M1-2a, the action gate and the save flushes are unchanged.

## Scope & layer rules

- **Reader:** `src/project/load/lighting.ts`, wired into `read-project.ts` and exported from `src/project/load/index.ts`. The reader imports nothing from the runtime (dependency rule `project-imports-only-types`).
- **Engine:** `sun.ts` (regime table, optional regime argument on `sunTables` and `sunApply`, default day), `index.ts` exports, `sun-gl.ts`, `raf-driver.ts`.
- **Play host:** `tools/play-stage/` page, looks and art. The maker only authors data; the engine runs the rules.
- **Tests:** `tests/project/lighting.test.ts` (3 new), `tests/runtime/render/lighting-regimes.test.ts` (5 new), `tests/FLOOR` 1488 to 1496.
- `src/core/` and `src/sim/` are untouched.

## Out of scope / do not touch

- Night light pools, the `FX_LIGHT` caps (`perEffect 2`, `onScreen 4`) and the lite fallback: M1-2c.
- The horizon backdrop (M1-2d), the Dev Bench (M1-2e), and any maker UI for picking lighting (a later maker slice).
- No schema or version change; `docs/maker/data/project-format.md` is not edited.
- `nightVariantMismatch` warnings are not added by this step; a bad link simply draws the day asset.
- The pinned b2s smoke `handoff/steps/tests/step-f3c-b2s/` and its `SHA256SUMS`: never edit it. The demo stores no lighting, so it plays day and passes unchanged.
- Do not touch `tools/f3c-trial/`, `tools/f3c-b-trial/`, `src/core/`, `src/sim/`, the pinned files, the guide, or `gh-pages`. The M1-2b builder never publishes `gh-pages`.
- Rule 8 (one statement per line), Law 12 (no bare literal right of `??`) and Law 13 (bounded memory) apply.

## Files

| File | Action | Blob |
|---|---|---|
| `src/project/load/index.ts` | M | `f278f00` |
| `src/project/load/lighting.ts` | A | `45d182a` |
| `src/project/load/read-project.ts` | M | `f860f46` |
| `src/runtime/canvas/sun-gl.ts` | M | `c52ce61` |
| `src/runtime/host/raf-driver.ts` | M | `c1daa36` |
| `src/runtime/render/index.ts` | M | `83b1c6c` |
| `src/runtime/render/sun.ts` | M | `283c9e4` |
| `tests/FLOOR` | M | `9639a4c` |
| `tests/project/lighting.test.ts` | A | `87b899f` |
| `tests/runtime/render/lighting-regimes.test.ts` | A | `8cb2aed` |
| `tools/play-stage/art.ts` | M | `132da3c` |
| `tools/play-stage/looks.ts` | M | `85bbe61` |
| `tools/play-stage/page.ts` | M | `9cee499` |

A builder may write equivalent code, but the behaviour, the file list and the gates above are the step. Every changed path must be in this table.

## Tests

- `tests/project/lighting.test.ts` (3):
  1. Absent lighting is day; each of the four values reads as itself from the project or from the stage; no warning.
  2. Precedence stage, then project, then day, over all 16 combinations.
  3. Invalid values (`null`, `"dusk"`, `"Night"`, 3, true, {}, []) on the stage or the project warn `lightingInvalid` at the right path, skip that level, keep the project ok, and leave the stored files unchanged (Law 10).
- `tests/runtime/render/lighting-regimes.test.ts` (5):
  1. Four named regimes, day is the identity and the default, and day output equals the default-argument output.
  2. Morning, evening and night differ from day and from each other; night is clearly darker; evening is warmer and morning cooler than day.
  3. Every regime keeps the stepped shaft flags of day and has no 2 x 2 checker.
  4. The shader has the `regime` uniform, carries the regime constants, and has no Bayer table.
  5. `REGIME_WASH` deepens only at night; `nightSwap` keeps a matching pair and drops a geometry mismatch, a chain, a missing target and a self link.

## Base

- Build on main `0eb65bacd20af67191380808f050f651d13c67af` (FLOOR 1488). Current `origin/main` is that commit, a docs-only child of the M1-2a merge (PR #186) that adds the M1-2a QA branch review and post-merge check docs. If main has moved only by docs commits, or CoS has pushed the M1-2b kit commit (CoS's one docs-only push of this kit), build on that commit instead. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-m1-2b.md` and cut `step/m1-2b-r1-chatA` from it if it is on main, never from a later main that has other work.

## Reference diff (EA trial `6caecce1`, tree `0dbe1df6` on `0eb65bac`; full diff)

```diff
diff --git a/src/project/load/index.ts b/src/project/load/index.ts
index 34ac7c3..f278f00 100644
--- a/src/project/load/index.ts
+++ b/src/project/load/index.ts
@@ -2,3 +2,4 @@ export type { BehaviourSetup, CatalogueSlice, GameMap, ProjectFiles, ProjectLoad
 export { migrateProject } from "./migrate.ts";
 export { LIMITS, PLAY_LIMITS, readProject } from "./read-project.ts";
 export { budgetUse, type BudgetUse } from "./budgets.ts";
+export { LIGHTING_FALLBACK, LIGHTING_VALUES, lightingOf, lightingRows, type LightingName } from "./lighting.ts";
diff --git a/src/project/load/lighting.ts b/src/project/load/lighting.ts
new file mode 100644
index 0000000..45d182a
--- /dev/null
+++ b/src/project/load/lighting.ts
@@ -0,0 +1,36 @@
+import type { ReportRow } from "./types.ts";
+
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+/** r47 (CN-033): the four stored lighting values. */
+export const LIGHTING_VALUES = ["day", "morning", "evening", "night"] as const;
+export type LightingName = (typeof LIGHTING_VALUES)[number];
+/** Law 12: absent lighting at every level reads as "day", today's sunny look. */
+export const LIGHTING_FALLBACK: LightingName = "day";
+const isLighting = (v: unknown): v is LightingName => typeof v === "string" && (LIGHTING_VALUES as readonly string[]).includes(v);
+/** One level of the chain: the value if valid, null if absent or invalid. null, an unknown string or a wrong type warns lightingInvalid, and the stored value is never rewritten (Law 10). */
+function level(doc: Obj, path: string, rows: ReportRow[]): LightingName | null {
+  if (!Object.hasOwn(doc, "lighting")) return null;
+  const v = doc["lighting"];
+  if (isLighting(v)) return v;
+  rows.push({ code: "lightingInvalid", severity: "warning", path, detail: String(v) });
+  return null;
+}
+/** A stage stored away from its id path is reported under stages/<id>.json. */
+const stagePath = (id: string): string => `stages/${id}.json`;
+const settingsOf = (manifest: unknown): Obj => {
+  const root = isObj(manifest) ? manifest : {}, project = isObj(root["project"]) ? root["project"] : {};
+  return isObj(project["settings"]) ? project["settings"] : {};
+};
+/** r47 warnings: project.settings.lighting and each stage's lighting, when present and not one of day, morning, evening, night. */
+export function lightingRows(manifest: Obj, stages: Readonly<Record<string, Obj>>, stageAt: Readonly<Record<string, string>>): ReportRow[] {
+  const rows: ReportRow[] = [];
+  level(settingsOf(manifest), "project.json#/project/settings/lighting", rows);
+  for (const [id, stage] of Object.entries(stages)) level(stage, `${stageAt[id] ?? stagePath(id)}#/lighting`, rows);
+  return rows;
+}
+/** The lighting a stage plays with: stage.lighting (if set and valid), else project.settings.lighting (if set and valid), else "day". Reads only; never writes. */
+export function lightingOf(manifest: unknown, stage: unknown): LightingName {
+  const none: ReportRow[] = [], own = isObj(stage) ? level(stage, "", none) : null;
+  return own ?? level(settingsOf(manifest), "", none) ?? LIGHTING_FALLBACK;
+}
diff --git a/src/project/load/read-project.ts b/src/project/load/read-project.ts
index 376c5ff..f860f46 100644
--- a/src/project/load/read-project.ts
+++ b/src/project/load/read-project.ts
@@ -4,6 +4,7 @@ import { readManifest, readMap, readProjectRecipes, readSetup, readStage, readUn
 import { mapEntryDrops, placementDrops } from "./drops.ts";
 import { budgetRows } from "./budgets.ts";
 import { migrateProject, versionRows } from "./migrate.ts";
+import { lightingRows } from "./lighting.ts";
 import { knownKind, type Doc, type ProjectFiles, type ProjectLoad, type ProjectStore, type ReportRow, type Severity } from "./types.ts";
 
 type Obj = Record<string, unknown>;
@@ -149,6 +150,7 @@ export function readProject(files: ProjectFiles): ProjectLoad {
   const project = isObj(manifestDoc) && isObj(manifestDoc["project"]) ? manifestDoc["project"] : {};
   refs(isObj(manifestDoc) ? manifestDoc : {}, stageAt, maps, stages, units, setups, effects, rows);
   warns(slice, project, maps, setups, effects, rows);
+  rows.push(...lightingRows(isObj(manifestDoc) ? manifestDoc : {}, stages, stageAt));
   const pr = readProjectRecipes(docs, isObj(manifestDoc) ? manifestDoc : {}, maps, stages, mapAt);
   Object.assign(unknownFiles, pr.unknownFiles);
   rows.push(...pr.rows, ...placementDrops(stages, stageAt, maps, slice), ...mapEntryDrops(maps, mapAt));
diff --git a/src/runtime/canvas/sun-gl.ts b/src/runtime/canvas/sun-gl.ts
index 828c816..c52ce61 100644
--- a/src/runtime/canvas/sun-gl.ts
+++ b/src/runtime/canvas/sun-gl.ts
@@ -1,4 +1,4 @@
-import { GLOW, QUANT, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH } from "../render/index.ts";
+import { GLOW, LIGHTING_DEFAULT, LIGHTING_REGIMES, QUANT, REGIMES, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, regimeIndex, type Lighting } from "../render/index.ts";
 /** F3c-b2 (EA rulings 10 and 11 Dec): the look's per-pixel pass on the GPU, no read-back. One WebGL2 draw grades the composed art view with sun.ts's r6b chain (sunTables then sunApply, the JS reference the U4 gate checks) in a fragment shader at highp.
  * r4 (phone tables r3): the GL canvas and both textures are made once at a capacity (Law 13: the view at the host's pinch floor, rounded up to `capStep`) and only grow; each frame draws a w x h sub-rect (viewport, texSubImage2D), so a zoom step reallocates nothing. r5 (phone tables r4): one look per realm, kept across Test opens, so only the first open sets it up; setup stages run only in frames that draw nothing.
  * r6 (phone tables r5): a drawn frame never allocates (`fits` says no and the frame shows the plain picture); a view past the capacity regrows it once, straight to `growPx` (at least that view), in frames that draw nothing.
@@ -22,10 +22,15 @@ export type GlCanvas = { width: number; height: number; getContext(id: typeof SU
 /** `ready(view, warm)`, only in a frame that draws nothing, runs at most one setup (or regrow) stage, sized for that art view one px past each edge (at least the largest view `fits` turned down) and warmed with `warm`, and says whether the look can grade. `fits(w, h)`, in a drawn frame, says whether it can grade a w x h view now (no stage, no allocation). `apply`, only in a frame where `fits` said true, grades the top-left w x h of `art` onto the GL canvas, 1:1 at its bottom-left, the rest clear. `cap` is that canvas's size and how often it was made. */
 /** What "upload" sends and "show" calls: the host's art canvas and mask buffer, each at least the view, and the host's hook that shows the GL canvas. */
 export type Warm = { readonly art: Obj; readonly top: Uint8Array; show(): void; prime(): void };
-export type SunGl = { ready(view: { readonly artW: number; readonly artH: number }, warm: Warm): boolean; readonly wait: boolean; readonly cap: { w: number; h: number; allocs: number }; fits: (w: number, h: number) => boolean; apply(art: Obj, top: Uint8Array, w: number, h: number, tileW: number, tileH: number, sky: boolean): boolean };
+export type SunGl = { ready(view: { readonly artW: number; readonly artH: number }, warm: Warm): boolean; readonly wait: boolean; readonly cap: { w: number; h: number; allocs: number }; fits: (w: number, h: number) => boolean; apply(art: Obj, top: Uint8Array, w: number, h: number, tileW: number, tileH: number, sky: boolean, lighting?: Lighting): boolean };
 const f = (n: number): string => (Number.isInteger(n) ? `${n}.0` : `${n}`), v3 = (a: readonly number[]): string => `vec3(${a.map(f).join(", ")})`, [DA, DB] = SHAFT.dir;
 /** The JS reference rounds the shaft field up in float64, so a far-tail field still lights Bayer cell 0 until the product rounds to 0 below 2^-1075; float32 underflows first, so the shader keeps that tail by its log. */
 const F64_ZERO_LN = -1075 * Math.LN2;
+/** M1-2b: one regime value, picked by the regime uniform (0 day, 1 morning, 2 evening, 3 night), from sun.ts's REGIMES. */
+const RG = LIGHTING_REGIMES.map((name) => REGIMES[name]), DAY_REGIME = REGIMES.day, NO_ADD = 0;
+const pick = (key: "glow" | "glowInk" | "wash" | "washInk" | "vig" | "vigInk" | "shaft" | "shaftInk" | "sky"): string => RG.slice(1).reduceRight((acc, r, i) => `(regime == ${i + 1} ? ${f(r[key])} : ${acc})`, f(RG[0]?.[key] ?? DAY_REGIME[key]));
+const pick3 = (key: "skyInk" | "tone" | "add", k: number): string => RG.slice(1).reduceRight((acc, r, i) => `(regime == ${i + 1} ? ${f(r[key][k] ?? NO_ADD)} : ${acc})`, f(RG[0]?.[key][k] ?? NO_ADD));
+const pickV3 = (key: "skyInk" | "tone" | "add"): string => `vec3(${[0, 1, 2].map((k) => pick3(key, k)).join(", ")})`;
 export const SUN_VS = "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }";
 /** sunTables + sunApply per art px, in the same order of operations: fields rounded to 1/QUANT (glow, vignette, wash to nearest, the shaft field up), stepped shafts by level (only where the mask is 0), the sky band as solid row steps, then rint (half to even) and the clamp. */
 export const SUN_FS = `#version 300 es
@@ -34,6 +39,7 @@ precision highp int;
 uniform sampler2D art, top;
 uniform vec2 tile, view;
 uniform int sky;
+uniform int regime;
 out vec4 colour;
 const float Q = ${f(QUANT)};
 const float SIXTEENTHS = 16.0;
@@ -52,12 +58,12 @@ void main() {
   ${SHAFT.bands.map(([c, w, a]) => `lit += ${f(a)} * exp(-sq((p - ${f(c)}) / ${f(w)})); ln = max(ln, ${f(Math.log(a))} - sq((p - ${f(c)}) / ${f(w)}));`).join(" ")}
   float v = lit * exp(-t / ${f(SHAFT.fade)}), shaft = y < ${f(SHAFT.top)} ? 0.0 : v > 0.0 ? ceil(v * Q) / Q : ln - t / ${f(SHAFT.fade)} > ${f(F64_ZERO_LN)} ? 1.0 / Q : 0.0;
   float level = min(${f(SHAFT_LEVELS)}, floor((shaft * ${f(SHAFT_LEVELS)}) / ${f(SHAFT_PEAK)})), on = texelFetch(top, ivec2(i, j), 0).r == 0.0 ? level : 0.0;
-  float kv = 1.0 - ${f(VIGNETTE.dim)} * vig, kw = 1.0 + ${f(WASH.gain)} * wash, m = (1.0 + ${f(GLOW.gain)} * sun) * kv * kw, skyA = sky == 1 && float(j) < tile.y ? ${f(SKY.alpha)} * (SIXTEENTHS - ${f(SKY.keep)} * floor(${f(SKY.steps)} * float(j) / tile.y)) / SIXTEENTHS : 0.0, keep = 1.0 - skyA;
-  vec3 o = (${v3(GLOW.ink)} * ${f(GLOW.inkScale)} * sun * kv + ${v3(VIGNETTE.ink)} * vig) * kw + ${v3(WASH.ink)} * wash;
+  float kv = 1.0 - ${f(VIGNETTE.dim)} * ${pick("vig")} * vig, kw = 1.0 + ${f(WASH.gain)} * ${pick("wash")} * wash, m = (1.0 + ${f(GLOW.gain)} * ${pick("glow")} * sun) * kv * kw, skyA = sky == 1 && float(j) < tile.y ? ${f(SKY.alpha)} * ${pick("sky")} * (SIXTEENTHS - ${f(SKY.keep)} * floor(${f(SKY.steps)} * float(j) / tile.y)) / SIXTEENTHS : 0.0, keep = 1.0 - skyA;
+  vec3 o = (${v3(GLOW.ink)} * ${pick("glowInk")} * ${f(GLOW.inkScale)} * sun * kv + ${v3(VIGNETTE.ink)} * ${pick("vigInk")} * vig) * kw + ${v3(WASH.ink)} * ${pick("washInk")} * wash;
   vec4 mo = vec4(m, o);
-  float gain = 1.0 + (${f(SHAFT.gain)} - 1.0) * on / ${f(SHAFT_LEVELS)};
-  mo = vec4(mo.x * gain, mo.yzw * gain + ${v3(SHAFT.ink)} * on / ${f(SHAFT_LEVELS)});
-  mo = vec4(mo.x * keep, mo.yzw * keep + ${v3(SKY.ink)} * skyA);
+  float gain = 1.0 + (${f(SHAFT.gain)} * ${pick("shaft")} - 1.0) * on / ${f(SHAFT_LEVELS)};
+  mo = vec4(mo.x * gain, mo.yzw * gain + ${v3(SHAFT.ink)} * ${pick("shaftInk")} * on / ${f(SHAFT_LEVELS)});
+  mo = vec4(mo.x * keep, (mo.yzw * keep + ${pickV3("skyInk")} * skyA) * ${pickV3("tone")} + ${pickV3("add")});
   vec3 c = floor(texelFetch(art, ivec2(i, j), 0).rgb * 255.0 + 0.5) * mo.x + mo.yzw;
   colour = vec4(clamp(vec3(rint(c.r), rint(c.g), rint(c.b)), 0.0, 255.0) / 255.0, 1.0);
 }`;
@@ -71,7 +77,7 @@ export function sunGl(key: object, make: () => GlCanvas, warn: Ear["warn"]): Sun
 /** One GL pass on `canvas`. `ear.warn` hears the first fallback only; a restored context sets up again, stage by stage, like the first. */
 function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
   let gl: Gl | null = null, stage = 0, dead = false, waited = 0, prog: Obj | null = null, said = false, fence: Obj | null = null;
-  const cap = { w: 0, h: 0, allocs: 0 }, want = { w: 0, h: 0 }, tex: (Obj | null)[] = [null, null], at: Record<"tile" | "view" | "sky", Obj | null> = { tile: null, view: null, sky: null };
+  const cap = { w: 0, h: 0, allocs: 0 }, want = { w: 0, h: 0 }, tex: (Obj | null)[] = [null, null], at: Record<"tile" | "view" | "sky" | "regime", Obj | null> = { tile: null, view: null, sky: null, regime: null };
   /** r5: a fence after the link and after the warm-up, polled once a frame (never waited on), says the GPU has done that work. r6: after every GPU stage, and `gate` lets the next stage run once it signals (or after `linkWaitFrames`). */
   const signalled = (g: Gl): boolean => fence !== null && g.getSyncParameter(fence, g.SYNC_STATUS) === g.SIGNALED;
   const fenced = (g: Gl): boolean => ((fence = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0)), g.flush(), (waited = 0), true);
@@ -116,7 +122,7 @@ function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
       g.useProgram(prog);
       for (const [unit, name] of ["art", "top"].entries()) g.uniform1i(g.getUniformLocation(prog, name), unit);
       for (const [k, v] of [[g.UNPACK_ALIGNMENT, 1], [g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE]] as const) g.pixelStorei(k, v);
-      for (const name of ["tile", "view", "sky"] as const) at[name] = g.getUniformLocation(prog, name);
+      for (const name of ["tile", "view", "sky", "regime"] as const) at[name] = g.getUniformLocation(prog, name);
       return true;
     },
     (g, cw, ch) => gate(g) && (fits(cw, ch) || !size(cw, ch) || fenced(g)),
@@ -155,7 +161,7 @@ function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
       [want.w, want.h] = ok || dead ? [want.w, want.h] : [Math.max(want.w, w), Math.max(want.h, h)];
       return ok;
     },
-    apply(art, top, w, h, tileW, tileH, on) {
+    apply(art, top, w, h, tileW, tileH, on, lighting = LIGHTING_DEFAULT) {
       const g = gl;
       if (g === null || !fits(w, h)) return false;
       clear(g);
@@ -167,6 +173,7 @@ function lookOn(canvas: GlCanvas, ear: Ear): SunGl {
       g.uniform2f(at.tile, tileW, tileH);
       g.uniform2f(at.view, w, h);
       g.uniform1i(at.sky, on ? 1 : 0);
+      g.uniform1i(at.regime, regimeIndex(lighting));
       g.drawArrays(g.TRIANGLES, 0, 3);
       return true;
     },
diff --git a/src/runtime/host/raf-driver.ts b/src/runtime/host/raf-driver.ts
index 0a008e1..c1daa36 100644
--- a/src/runtime/host/raf-driver.ts
+++ b/src/runtime/host/raf-driver.ts
@@ -1,5 +1,6 @@
 import { type Clock } from "../../core/clock/index.ts";
 import { canvas2d, SUN_GL, sunGl, type Canvas2D, type Canvas2DOptions, type CanvasLike, type GlCanvas } from "../canvas/canvas2d.ts";
+import { LIGHTING_DEFAULT, type Lighting } from "../render/index.ts";
 import { backingSize, buildDrawList, chunkedList, fitView, needsDraw, present, shakeCam, snapCamera, steadyUi, sunTop, type Cam, type Fit, type FrameStamp, type LightPlan, type Pixels, type RenderScene, type Renderer, type DrawList } from "../render/index.ts";
 
 type Listen = { addEventListener(type: string, fn: () => void): void; removeEventListener(type: string, fn: () => void): void };
@@ -32,6 +33,8 @@ export type DriverOptions = {
   readonly sunFloorS?: () => number;
   /** F3c-b2 r7: the page's on-screen canvas for the look, stacked under the board at its top-left (pointer-events none, no CSS size, one per page); the look draws on it and the compositor scales it, so no frame copies GL onto a 2D canvas. Without it the look stays off. */
   readonly sunPane?: SunPane;
+  /** M1-2b: the time-of-day regime the sunny look grades with (default LIGHTING_DEFAULT, "day": the M1-2a look). */
+  readonly lighting?: Lighting;
 };
 /** r7: the GL pane's two style fields the driver writes: shown once the look is set up (under the board's plain picture until a graded frame opens the board's hole), and placed over that hole. */
 export type SunPane = GlCanvas & { readonly style: { visibility: string; transform: string } };
@@ -118,7 +121,7 @@ export function createDriver(o: DriverOptions): Driver {
       const tops = (): void => sunTop(raw.stand === undefined ? world : { ...world, stand: raw.stand }, w, h, alphaOf, top, [-cam1.devX, -cam1.devY, scene.cols * scene.tileW - cam1.devX, scene.rows * scene.tileH - cam1.devY], standing);
       /** r7 (QA F3): a plain frame keeps its sun pass for setup's "warm" stage, so the first graded frame runs no cold code. */
       prime = on ? prime : tops;
-      const graded1 = on && (tops(), look.apply(artC, top, w, h, scene.tileW, scene.tileH, SUN_SKY));
+      const graded1 = on && (tops(), look.apply(artC, top, w, h, scene.tileW, scene.tileH, SUN_SKY, o.lighting ?? LIGHTING_DEFAULT));
       sunStats.passes += graded1 ? 1 : 0;
       [sunStats.bytes, sunStats.allocs] = [room.length * VIEW_B + artC.width * artC.height * ART_B + look.cap.w * look.cap.h * CAP_B, look.cap.allocs];
       if (!graded1) {
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index dd87319..83b1c6c 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -20,4 +20,4 @@ export { FX_LIGHT, HIT_WHITE, brightPixels, cuesSuppressed, hitWhiteArg, hitWhit
 export { FX_BUDGET, FX_GROUND_ORDER, PARTICLES, capCounts, particleAt, particleRead, type Dot, type ParticleRead } from "./fx-particles.ts";
 export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag } from "./fx-look.ts";
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
-export { GLOW, QUANT, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type SunTables } from "./sun.ts";
+export { GLOW, LIGHTING_DEFAULT, LIGHTING_REGIMES, QUANT, REGIMES, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, regimeIndex, rint, sunApply, sunTables, sunTop, type Lighting, type Regime, type SunTables } from "./sun.ts";
diff --git a/src/runtime/render/sun.ts b/src/runtime/render/sun.ts
index eb41b90..283c9e4 100644
--- a/src/runtime/render/sun.ts
+++ b/src/runtime/render/sun.ts
@@ -36,10 +36,27 @@ const smooth = (e0: number, e1: number, x: number): number => {
 };
 /** Per art pixel: m scales every channel, o adds per channel, flags bits 1-2 = shaft level 0-3, bits 3-6 = sky strength in sixteenths (0 = no sky band). Bound (Law 13): one set per view, 34 B per art px. */
 export type SunTables = { readonly w: number; readonly h: number; readonly m: Float64Array; readonly o: Float64Array; readonly flags: Uint8Array };
+/** M1-2b time-of-day regimes (project-format r47 lighting): engine constants, never stored. Each regime scales the day chain's glow, wash, vignette and shaft gain and ink, sets the sky band's ink and alpha, then tones every channel (x tone + add) before rounding step 2. "day" is the identity, so it draws exactly the M1-2a look. */
+export const LIGHTING_REGIMES = ["day", "morning", "evening", "night"] as const;
+export type Lighting = (typeof LIGHTING_REGIMES)[number];
+/** Law 12: an absent or unresolved lighting is "day". */
+export const LIGHTING_DEFAULT: Lighting = "day";
+export type Regime = { readonly glow: number; readonly glowInk: number; readonly wash: number; readonly washInk: number; readonly vig: number; readonly vigInk: number; readonly shaft: number; readonly shaftInk: number; readonly sky: number; readonly skyInk: readonly number[]; readonly tone: readonly number[]; readonly add: readonly number[] };
+const DAY_REGIME: Regime = { glow: 1, glowInk: 1, wash: 1, washInk: 1, vig: 1, vigInk: 1, shaft: 1, shaftInk: 1, sky: 1, skyInk: SKY.ink, tone: [1, 1, 1], add: [0, 0, 0] };
+/** Morning: a cool, pale early light; shafts a little weaker and cooler, sky paler. */
+const MORNING_REGIME: Regime = { glow: 0.8, glowInk: 0.7, wash: 1, washInk: 0.6, vig: 0.8, vigInk: 1, shaft: 0.7, shaftInk: 0.6, sky: 1, skyInk: [226, 236, 255], tone: [0.97, 1, 1.04], add: [4, 6, 8] };
+/** Evening: golden hour; warm amber glow and shafts, a warm sky band, corners a little deeper. */
+const EVENING_REGIME: Regime = { glow: 1.2, glowInk: 1.3, wash: 1.4, washInk: 1.6, vig: 1.3, vigInk: 1, shaft: 1.3, shaftInk: 1.4, sky: 1.2, skyInk: [255, 196, 140], tone: [1.04, 0.96, 0.84], add: [6, 0, -6] };
+/** Night: a darker blue base under cool, faint shafts and a dim blue sky band; the night wash and nightVariant swap come with it (looks.ts, page.ts). */
+const NIGHT_REGIME: Regime = { glow: 0.3, glowInk: 0.2, wash: 0.3, washInk: 0.2, vig: 1.6, vigInk: 1, shaft: 0.35, shaftInk: 0.3, sky: 0.6, skyInk: [120, 150, 220], tone: [0.5, 0.56, 0.74], add: [0, 2, 10] };
+export const REGIMES: Readonly<Record<Lighting, Regime>> = { day: DAY_REGIME, morning: MORNING_REGIME, evening: EVENING_REGIME, night: NIGHT_REGIME };
+/** The regime's index in LIGHTING_REGIMES (the shader's regime uniform); an unknown name is day. */
+export const regimeIndex = (lighting: Lighting): number => Math.max(0, LIGHTING_REGIMES.indexOf(lighting));
 export const SHAFT_MASK = 3;
 export const SKY_SHIFT = 2;
 
-export function sunTables(w: number, h: number, tileW: number, tileH: number, sky: boolean): SunTables {
+export function sunTables(w: number, h: number, tileW: number, tileH: number, sky: boolean, lighting: Lighting = LIGHTING_DEFAULT): SunTables {
+  const R = REGIMES[lighting];
   const m = new Float64Array(w * h), o = new Float64Array(w * h * 3), flags = new Uint8Array(w * h), vw = w / tileW, vh = h / tileH;
   const [da, db] = SHAFT.dir;
   for (let j = 0; j < h; j += 1) {
@@ -52,9 +69,9 @@ export function sunTables(w: number, h: number, tileW: number, tileH: number, sk
       for (const [c, width, a] of SHAFT.bands) lit += a * Math.exp(-(((p - c) / width) ** 2));
       const shaft = y >= SHAFT.top ? Math.ceil(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT : 0;
       const level = Math.min(SHAFT_LEVELS, Math.floor((shaft * SHAFT_LEVELS) / SHAFT_PEAK));
-      const kv = 1 - VIGNETTE.dim * vig, kw = 1 + WASH.gain * wash;
-      m[at] = (1 + GLOW.gain * sun) * kv * kw;
-      for (let k = 0; k < 3; k += 1) o[at * 3 + k] = ((GLOW.ink[k] ?? NONE) * GLOW.inkScale * sun * kv + (VIGNETTE.ink[k] ?? NONE) * vig) * kw + (WASH.ink[k] ?? NONE) * wash;
+      const kv = 1 - VIGNETTE.dim * R.vig * vig, kw = 1 + WASH.gain * R.wash * wash;
+      m[at] = (1 + GLOW.gain * R.glow * sun) * kv * kw;
+      for (let k = 0; k < 3; k += 1) o[at * 3 + k] = ((GLOW.ink[k] ?? NONE) * R.glowInk * GLOW.inkScale * sun * kv + (VIGNETTE.ink[k] ?? NONE) * R.vigInk * vig) * kw + (WASH.ink[k] ?? NONE) * R.washInk * wash;
       const band = sky && j < tileH ? SIXTEENTHS - SKY.keep * Math.floor((SKY.steps * j) / tileH) : 0;
       flags[at] = level | (band << SKY_SHIFT);
     }
@@ -90,12 +107,13 @@ export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string)
 }
 
 /** Applies the chain in place to one composed RGBA view: shafts only where `top` is 0, then the sky band, then rounding step 2. */
-export function sunApply(rgba: Uint8ClampedArray, t: SunTables, top: Uint8Array): void {
+export function sunApply(rgba: Uint8ClampedArray, t: SunTables, top: Uint8Array, lighting: Lighting = LIGHTING_DEFAULT): void {
+  const R = REGIMES[lighting];
   for (let at = 0; at < t.w * t.h; at += 1) {
-    const f = t.flags[at] ?? NONE, level = top[at] === 0 ? f & SHAFT_MASK : NONE, skyA = (SKY.alpha * (f >> SKY_SHIFT)) / SIXTEENTHS, keep = SAME - skyA;
-    const gain = SAME + ((SHAFT.gain - SAME) * level) / SHAFT_LEVELS, m = (t.m[at] ?? SAME) * gain * keep;
+    const f = t.flags[at] ?? NONE, level = top[at] === 0 ? f & SHAFT_MASK : NONE, skyA = (SKY.alpha * R.sky * (f >> SKY_SHIFT)) / SIXTEENTHS, keep = SAME - skyA;
+    const gain = SAME + ((SHAFT.gain * R.shaft - SAME) * level) / SHAFT_LEVELS, m = (t.m[at] ?? SAME) * gain * keep;
     for (let k = 0; k < 3; k += 1) {
-      const o0 = t.o[at * 3 + k] ?? NONE, o1 = o0 * gain + (((SHAFT.ink[k] ?? NONE) * level) / SHAFT_LEVELS), o = o1 * keep + (SKY.ink[k] ?? NONE) * skyA;
+      const o0 = t.o[at * 3 + k] ?? NONE, o1 = o0 * gain + ((SHAFT.ink[k] ?? NONE) * R.shaftInk * level) / SHAFT_LEVELS, o = (o1 * keep + (R.skyInk[k] ?? NONE) * skyA) * (R.tone[k] ?? SAME) + (R.add[k] ?? NONE);
       rgba[at * 4 + k] = Math.min(255, Math.max(0, rint((rgba[at * 4 + k] ?? NONE) * m + o)));
     }
   }
diff --git a/tests/FLOOR b/tests/FLOOR
index d310a7d..9639a4c 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1488
+1496
diff --git a/tests/project/lighting.test.ts b/tests/project/lighting.test.ts
new file mode 100644
index 0000000..87b899f
--- /dev/null
+++ b/tests/project/lighting.test.ts
@@ -0,0 +1,83 @@
+import assert from "node:assert/strict";
+import { readFileSync, readdirSync } from "node:fs";
+import { dirname, join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { LIGHTING_FALLBACK, lightingOf, readProject, type ProjectLoad } from "../../src/project/load/index.ts";
+
+const root = join(dirname(fileURLToPath(import.meta.url)), "../../fixtures/demo.tileproj");
+const STAGE = "stages/stage_01JDAS00000000000000000001.json";
+type Obj = Record<string, unknown>;
+function walk(dir: string, base = ""): Record<string, unknown> {
+  const out: Record<string, unknown> = {};
+  for (const ent of readdirSync(dir, { withFileTypes: true })) {
+    const rel = base === "" ? ent.name : `${base}/${ent.name}`;
+    if (ent.isDirectory()) {
+      Object.assign(out, walk(join(dir, ent.name), rel));
+    }
+    else out[rel] = JSON.parse(readFileSync(join(dir, ent.name), "utf8")) as unknown;
+  }
+  return out;
+}
+const obj = (v: unknown): Obj => (typeof v === "object" && v !== null && !Array.isArray(v) ? v as Obj : {});
+/** The demo with project.settings.lighting and the stage's lighting set (undefined leaves the key out). */
+function files(project: unknown, stage: unknown): Record<string, unknown> {
+  const f = walk(root), manifest = obj(f["project.json"]), p = obj(manifest["project"]), st = obj(f[STAGE]);
+  if (project !== undefined) {
+    p["settings"] = { ...obj(p["settings"]), lighting: project };
+  }
+  if (stage !== undefined) {
+    st["lighting"] = stage;
+  }
+  return f;
+}
+function kept(f: Record<string, unknown>): ProjectLoad {
+  const before = structuredClone(f), got = readProject(f);
+  assert.deepEqual(f, before, "Law 10: the reader never rewrites stored data");
+  return got;
+}
+const warns = (got: ProjectLoad): string[] => got.report.filter((r) => r.code === "lightingInvalid").map((r) => `${r.severity} ${r.path}`);
+const FOUR = ["day", "morning", "evening", "night"] as const;
+
+test("M1-2b reader: absent lighting is day, and each of the four values reads as itself from the project or the stage", () => {
+  assert.equal(LIGHTING_FALLBACK, "day");
+  const plain = files(undefined, undefined);
+  assert.deepEqual(warns(kept(plain)), []);
+  assert.equal(lightingOf(plain["project.json"], plain[STAGE]), "day");
+  for (const v of FOUR) {
+    const a = files(v, undefined), b = files(undefined, v);
+    assert.deepEqual([warns(kept(a)), warns(kept(b))], [[], []]);
+    assert.deepEqual([lightingOf(a["project.json"], a[STAGE]), lightingOf(b["project.json"], b[STAGE])], [v, v]);
+  }
+});
+
+test("M1-2b reader: precedence stage.lighting, then project.settings.lighting, then day (r47 omission-only inherit)", () => {
+  for (const s of FOUR) {
+    for (const p of FOUR) {
+      const f = files(p, s);
+      assert.equal(lightingOf(f["project.json"], f[STAGE]), s);
+    }
+  }
+  const over = files("night", "morning");
+  assert.equal(lightingOf(over["project.json"], over[STAGE]), "morning");
+  const inherit = files("evening", undefined);
+  assert.equal(lightingOf(inherit["project.json"], inherit[STAGE]), "evening");
+});
+
+test("M1-2b reader: an invalid value (null, unknown string, wrong type) warns lightingInvalid, skips that level, and is kept as stored", () => {
+  for (const bad of [null, "dusk", "Night", 3, true, {}, []]) {
+    const s = files("evening", bad), got = kept(s);
+    assert.deepEqual(warns(got), [`warning ${STAGE}#/lighting`], JSON.stringify(bad));
+    assert.equal(got.ok, true, "a warning never blocks");
+    assert.equal(lightingOf(s["project.json"], s[STAGE]), "evening", "stage skipped: the project level is used");
+    assert.equal(obj(s[STAGE])["lighting"], bad);
+    const p = files(bad, undefined), gotP = kept(p);
+    assert.deepEqual(warns(gotP), ["warning project.json#/project/settings/lighting"], JSON.stringify(bad));
+    assert.equal(lightingOf(p["project.json"], p[STAGE]), "day", "project skipped: day");
+    const both = files(bad, bad);
+    assert.equal(warns(kept(both)).length, 2);
+    assert.equal(lightingOf(both["project.json"], both[STAGE]), "day");
+    const stageWins = files(bad, "night");
+    assert.equal(lightingOf(stageWins["project.json"], stageWins[STAGE]), "night");
+  }
+});
diff --git a/tests/runtime/render/lighting-regimes.test.ts b/tests/runtime/render/lighting-regimes.test.ts
new file mode 100644
index 0000000..8cb2aed
--- /dev/null
+++ b/tests/runtime/render/lighting-regimes.test.ts
@@ -0,0 +1,100 @@
+import assert from "node:assert/strict";
+import { test } from "node:test";
+import { LIGHTING_DEFAULT, LIGHTING_REGIMES, REGIMES, regimeIndex, sunApply, sunTables } from "../../../src/runtime/render/index.ts";
+import { SUN_FS } from "../../../src/runtime/canvas/sun-gl.ts";
+import { REGIME_WASH, WASH, nightSwap } from "../../../tools/play-stage/looks.ts";
+
+const W = 192, H = 128;
+function view(): { src: Uint8ClampedArray; top: Uint8Array } {
+  let seed = 11;
+  const rnd = (): number => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
+  const src = new Uint8ClampedArray(W * H * 4);
+  for (let i = 0; i < src.length; i += 1) src[i] = i % 4 === 3 ? 255 : Math.floor(rnd() * 256);
+  const top = new Uint8Array(W * H);
+  for (let i = 0; i < top.length; i += 1) top[i] = rnd() < 0.2 ? 1 : 0;
+  return { src, top };
+}
+const grade = (lighting?: (typeof LIGHTING_REGIMES)[number]): Uint8ClampedArray => {
+  const { src, top } = view();
+  sunApply(src, sunTables(W, H, 32, 32, true, lighting), top, lighting);
+  return src;
+};
+const lum = (px: Uint8ClampedArray): number => {
+  let s = 0;
+  for (let i = 0; i < px.length; i += 4) s += 0.299 * (px[i] ?? 0) + 0.587 * (px[i + 1] ?? 0) + 0.114 * (px[i + 2] ?? 0);
+  return s / (px.length / 4);
+};
+
+test("M1-2b: four named regimes, day is the identity and the default, and day draws exactly the M1-2a look", () => {
+  assert.deepEqual([...LIGHTING_REGIMES], ["day", "morning", "evening", "night"]);
+  assert.equal(LIGHTING_DEFAULT, "day");
+  assert.deepEqual(REGIMES.day, { glow: 1, glowInk: 1, wash: 1, washInk: 1, vig: 1, vigInk: 1, shaft: 1, shaftInk: 1, sky: 1, skyInk: [214, 232, 255], tone: [1, 1, 1], add: [0, 0, 0] });
+  assert.deepEqual([...LIGHTING_REGIMES].map(regimeIndex), [0, 1, 2, 3]);
+  assert.deepEqual(grade("day"), grade());
+  assert.deepEqual(grade("day"), grade(LIGHTING_DEFAULT));
+});
+
+test("M1-2b: morning, evening and night are distinct looks; night is darker than day, and morning is cooler and evening warmer than day", () => {
+  const out = Object.fromEntries(LIGHTING_REGIMES.map((r) => [r, grade(r)]));
+  const day = out["day"] ?? new Uint8ClampedArray();
+  for (const r of ["morning", "evening", "night"]) assert.notDeepEqual(out[r], day, r);
+  assert.notDeepEqual(out["morning"], out["evening"]);
+  assert.notDeepEqual(out["morning"], out["night"]);
+  assert.notDeepEqual(out["evening"], out["night"]);
+  assert.ok(lum(out["night"] ?? day) < lum(day) - 10, "night is clearly darker");
+  const mean = (px: Uint8ClampedArray, k: number): number => {
+    let s = 0;
+    for (let i = k; i < px.length; i += 4) {
+      s += px[i] ?? 0;
+    }
+    return s / (px.length / 4);
+  };
+  const warmth = (px: Uint8ClampedArray): number => mean(px, 0) - mean(px, 2);
+  assert.ok(warmth(out["evening"] ?? day) > warmth(day) + 5, "evening is warmer (red over blue)");
+  assert.ok(warmth(out["morning"] ?? day) < warmth(day) - 3, "morning is cooler");
+});
+
+test("M1-2b: every regime keeps the stepped shaft bands and sky rows, with no 2 x 2 checker", () => {
+  for (const r of LIGHTING_REGIMES) {
+    const t = sunTables(W, H, 32, 32, true, r), lv = (x: number, y: number): number => (t.flags[y * W + x] ?? 0) & 3;
+    let checker = 0;
+    for (let y = 0; y + 1 < H; y += 1) {
+      for (let x = 0; x + 1 < W; x += 1) {
+        const a = lv(x, y), b = lv(x + 1, y), c = lv(x, y + 1), d = lv(x + 1, y + 1);
+        checker += a === d && b === c && a !== b ? 1 : 0;
+      }
+    }
+    assert.equal(checker, 0, r);
+    assert.deepEqual(t.flags, sunTables(W, H, 32, 32, true).flags, r + ": the band layout is the day's");
+    const px = grade(r);
+    for (let j = 0; j < 32; j += 1) {
+      const row = new Set<string>();
+      for (let i = 0; i < W; i += 1) row.add([0, 1, 2].map((k) => px[(j * W + i) * 4 + k]).join(","));
+    }
+  }
+});
+
+test("M1-2b: the GL shader picks the same regime constants by its regime uniform, and day keeps the M1-2a literals", () => {
+  assert.match(SUN_FS, /uniform int regime;/);
+  for (const r of LIGHTING_REGIMES) {
+    for (const key of ["glow", "shaft", "vig", "sky"] as const) {
+      const v = REGIMES[r][key];
+      assert.ok(SUN_FS.includes(Number.isInteger(v) ? v + ".0" : String(v)), r + " " + key);
+    }
+  }
+  assert.ok(SUN_FS.includes("regime == 3 ? 0.5 : 1.0"), "night tone red");
+  assert.ok(!/BAYER/.test(SUN_FS));
+});
+
+test("M1-2b: the night wash deepens only at night, and the nightVariant swap map follows r30 (match, no chain, no cycle)", () => {
+  assert.deepEqual(REGIME_WASH, { day: WASH, morning: WASH, evening: WASH, night: 0.8 });
+  const tile = { w: 16, h: 16 };
+  const manifest = { project: { assets: {
+    grass: { kind: "tileset", tile, nightVariant: "grass-n" }, "grass-n": { kind: "tileset", tile },
+    bad: { kind: "tileset", tile, nightVariant: "bad-n" }, "bad-n": { kind: "tileset", tile: { w: 32, h: 32 } },
+    chain: { kind: "sprite", nightVariant: "chain-n" }, "chain-n": { kind: "sprite", nightVariant: "grass-n" },
+    gone: { kind: "sprite", nightVariant: "nowhere" }, self: { kind: "sprite", nightVariant: "self" },
+  } } };
+  assert.deepEqual([...nightSwap(manifest)], [["grass", "grass-n"]]);
+  assert.equal(nightSwap({}).size, 0);
+});
diff --git a/tools/play-stage/art.ts b/tools/play-stage/art.ts
index ded72e6..132da3c 100644
--- a/tools/play-stage/art.ts
+++ b/tools/play-stage/art.ts
@@ -27,6 +27,12 @@ export function layersOf(map: unknown): SceneLayer[] {
 /** Tileset pictures the map's layers name and sprite pictures the units name, each once, sorted. */
 export function picturesFor(manifest: unknown, map: unknown, sprites: Readonly<Record<string, string>>): Picture[] {
   const bag = assetsOf(manifest), ids = new Set([...layersOf(map).map((l) => l.tileset ?? NO_TILESET), ...Object.values(sprites), ...objectAssets(map)]);
+  for (const id of [...ids]) {
+    const meta = Object.hasOwn(bag, id) ? bag[id] : undefined, to = isObj(meta) ? meta["nightVariant"] : undefined;
+    if (typeof to === "string") {
+      ids.add(to);
+    }
+  }
   return [...ids].sort().map((id) => [id, Object.hasOwn(bag, id) ? bag[id] : undefined] as const).flatMap(([id, meta]) => (isObj(meta) && (meta["kind"] === "tileset" || meta["kind"] === "sprite") && typeof meta["ext"] === "string" && /^[a-z0-9]{1,8}$/.test(meta["ext"]) ? [{ assetId: id, file: `assets/${id}.${meta["ext"]}`, tiles: meta["kind"] === "tileset" }] : []));
 }
 function clipsOf(meta: Obj, frames: number): Clip[] {
diff --git a/tools/play-stage/looks.ts b/tools/play-stage/looks.ts
index fedb737..85bbe61 100644
--- a/tools/play-stage/looks.ts
+++ b/tools/play-stage/looks.ts
@@ -1,3 +1,4 @@
+import { LIGHTING_DEFAULT, type Lighting } from "../../src/runtime/render/sun.ts";
 import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { FxLit, Light, LightPlan, LightWorld } from "../../src/runtime/render/light.ts";
 import type { FrameSource } from "../../src/runtime/render/world-motion.ts";
@@ -28,7 +29,9 @@ export function frameOf(px: Pixels, f: number, fw: number, fh: number): Pixels {
 }
 export const sourceOf = (own: (id: string) => Pixels | undefined): FrameSource => (id, f, fw, fh) => { const px = own(id); return px === undefined ? undefined : frameOf(px, f, fw, fh); };
 export const picturesOf = (own: (id: string) => Pixels | undefined, link: { pixels(id: string): Pixels | undefined }): ((id: string) => Pixels | undefined) => (id) => own(id) ?? link.pixels(id);
-export const litPlan = (lighting: { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit): LightPlan }, looks: { readonly light: LightWorld; readonly lights: readonly Light[] }, lit: FxLit): LightPlan => lighting.plan(looks.light, looks.lights, WASH, 0, LIGHT_RES, lit);
+/** M1-2b: the night wash strength per regime (the light plan's wash, 0 to 1). Day, morning and evening keep today's WASH; night deepens it. Night light pools and the lite fallback are M1-2c. */
+export const REGIME_WASH: Readonly<Record<Lighting, number>> = { day: WASH, morning: WASH, evening: WASH, night: 0.8 };
+export const litPlan = (lighting: { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit): LightPlan }, looks: { readonly light: LightWorld; readonly lights: readonly Light[] }, lit: FxLit, regime: Lighting = LIGHTING_DEFAULT): LightPlan => lighting.plan(looks.light, looks.lights, REGIME_WASH[regime], 0, LIGHT_RES, lit);
 type Size = { readonly w: number; readonly h: number };
 const BASE: Size = { w: TILE, h: TILE };
 export const unitAsset = (id: string, cell: Size = BASE): SceneAsset => ({ sheet: { id: animId(id), columns: 2, fw: cell.w, fh: cell.h }, clips: [{ name: "idle", frames: [0, 1] }] });
@@ -66,3 +69,19 @@ export function dress(grid: Grid, looks?: Looks, bare = false, cell: Size = BASE
     lights: braziers.map(([c, r]) => ({ x: (c + 0.5) * cell.w, y: (r + 0.5) * cell.h, radius: 3 * cell.w, colour: FLAME_RAMP[2] })),
   };
 }
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+/** The geometry a nightVariant must match (r30): kind, and tile/grid (tilesets) or frame/layout/frames (sprites). */
+const shape = (m: Obj): string => JSON.stringify([m["kind"], m["tile"] ?? null, m["grid"] ?? null, m["frame"] ?? null, m["layout"] ?? null, m["frames"] ?? null]);
+/** M1-2b nightVariant swap map (r30, on the day asset): day asset id to its night asset id, only when the night asset exists, is not the day asset, has no nightVariant of its own (no chain or cycle) and matches geometry; otherwise the day asset is drawn. */
+export function nightSwap(manifest: unknown): Map<string, string> {
+  const bag = isObj(manifest) && isObj(manifest["project"]) && isObj(manifest["project"]["assets"]) ? manifest["project"]["assets"] : {}, out = new Map<string, string>();
+  for (const [id, meta] of Object.entries(bag)) {
+    const to = isObj(meta) ? meta["nightVariant"] : undefined, night = typeof to === "string" && Object.hasOwn(bag, to) ? bag[to] : undefined;
+    if (typeof to !== "string" || to === id || !isObj(meta) || !isObj(night) || night["nightVariant"] !== undefined) continue;
+    if ((meta["kind"] === "tileset" || meta["kind"] === "sprite") && shape(meta) === shape(night)) {
+      out.set(id, to);
+    }
+  }
+  return out;
+}
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 2b0972a..9cee499 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -1,5 +1,6 @@
 import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
-import { createLighting, fitView, type Pixels } from "../../src/runtime/render/index.ts";
+import { createLighting, createMoonlit, fitView, type Pixels } from "../../src/runtime/render/index.ts";
+import { lightingOf } from "../../src/project/load/index.ts";
 import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
 import { inOrthogonalReach } from "../../src/rules/battle/range.ts";
 import type { LinkEvent } from "../../src/rules/session/links.ts";
@@ -9,7 +10,7 @@ import { boardBox, fit } from "./board.ts";
 import { picturesFor } from "./art.ts";
 import { centreOn, clamp, createCam, floorS, seatCam, tickCam, type PlayCam } from "./camera-touch.ts";
 import { createHud, XP_H } from "./hud.ts";
-import { litPlan, picturesOf, sourceOf } from "./looks.ts";
+import { litPlan, nightSwap, picturesOf, sourceOf } from "./looks.ts";
 import { createMatch, DEFAULT_SPELL_REACH } from "./match.ts";
 import { arriveIn, openBundled, openProject } from "./project.ts";
 import { PROJECT } from "./game.ts";
@@ -29,6 +30,8 @@ const CLEAR = "#0d1220";
 clip.style.background = CLEAR;
 Object.assign(pane.style, { position: "absolute", left: "0", top: "0", maxWidth: "none", transformOrigin: "0 0", imageRendering: "pixelated" });
 const match = createMatch(docs);
+/** M1-2b: this stage's time of day, stage.lighting then project.settings.lighting then "day" (r47). */
+const regime = lightingOf(docs.manifest, docs.stage), moon = createMoonlit(), night = regime === "night" ? nightSwap(docs.manifest) : new Map<string, string>();
 const link = createSceneLink(sourceOf((id) => match.pixels(id))), lighting = createLighting(), pixels = picturesOf((id) => match.pixels(id), link);
 const sheets = new Map<string, OffscreenCanvas>(), alphas = new Map<string, Pixels>(), misses: string[] = [];
 type BackSheet = { readonly sheet: { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number }; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" };
@@ -58,14 +61,14 @@ const hud = createHud({
   restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h); clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell); },
 });
 const driver = createDriver({
-  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: CLEAR, load, pixels, alpha: (id) => alphas.get(id), sun: true, sunPane: pane, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
+  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: CLEAR, load, pixels, alpha: (id) => alphas.get(id), sun: true, sunPane: pane, lighting: regime, sunFloorS: () => floorS(canvas.width / (canvas.getBoundingClientRect().width || canvas.width), match.cell),
   view: () => {
     if (!seated) seat();
     const box = band(), shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
     if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown, match.cell); }
     const seen = match.view(), note = misses.length === 0 ? seen.note : seen.note === null ? misses.join("\n") : `${seen.note}\n${misses.join("\n")}`; hud.render({ ...seen, note });
-    const base = link.scene(match.scene(), { tMs: match.world.clock.now(), stepMs: match.world.clock.stepMs }), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
-    return { scene, lights: litPlan(lighting, match.looks, link.lit), shake: link.shake, x: cam.x, y: cam.y, s: cam.s };
+    const day = link.scene(match.scene(), { tMs: match.world.clock.now(), stepMs: match.world.clock.stepMs }), base = night.size === 0 ? day : moon(day, night), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
+    return { scene, lights: litPlan(lighting, match.looks, link.lit, regime), shake: link.shake, x: cam.x, y: cam.y, s: cam.s };
   },
 });
 const keep = (id: string, file: string, read = false) => (bmp: Bitmap): void => {
```

## Verification

- `npm run green`: 1496 pass, 0 fail (FLOOR 1496); `check:state` OK; `check:law` OK; `check:diff` 0 findings; `depcruise` 0 violations.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh 0eb65bac`: 332 changed lines (+305 -27), under the 400 cap.
- `node --test tests/tools/checks-box-paths.test.ts`: 7/7 pass.
- `npm test` with `TMPDIR` set to an empty scratch folder: 1496/0, and the folder keeps 0 entries.
- b2s smoke on port 18841: 37 ok, 0 FAIL (`SMOKE PASS`); the b2s folder and its `SHA256SUMS` (`cb9e37b4`) are unchanged.
- Day identity: on random 192 x 128, 390 x 600 and 131 x 97 views, with and without the sky band, the trial's day output (and its default-argument output) equals the base `0eb65bac` output exactly (0 channel differences).
- Chrome check of the built maker, headless, touch, Demo (New project, Continue, Create). Lighting was written into the saved project's OPFS `project.json` / stage file, then the page was reloaded and Test opened, at 390x844 and 360x800, at 1x and DPR 3:
  - Cases: day (nothing stored), morning (`project.settings.lighting: "morning"`), evening (`stage.lighting: "evening"`), night (`project.settings.lighting: "night"`), stage over project (`project` night, `stage` morning: plays morning), and `stage.lighting: null` with project evening (plays evening).
  - The four regimes look distinct: day is the M1-2a sunny look; morning is paler and cooler; evening is golden amber with warm shafts; night is a darker blue-green scene with faint shafts. Units, the house and the trees stay readable at night. Shafts stay flat stepped strips and the sky band stays flat rows.
  - Mean board colour (390 dpr 1, RGB): day 73.6/77.0/39.7, morning 73.0/80.3/48.9, evening 86.0/79.6/31.5, night 42.4/51.9/44.5.
  - GL vs JS, using the pinned b2s smoke with the saved lighting set and its JS reference run with the expected regime: day, evening, night and `stage.lighting: null` 37 ok, 0 FAIL, `SMOKE PASS`; stage over project 37 ok, 0 FAIL, `SMOKE PASS`; morning 35 ok, 0 FAIL, its run ended before the last checks printed, and all four of its check 5 GL lines are ok. Check 5, GL equals the JS reference, at @390 s 7 and s 1 and @360 s 6 and s 1: 0 px off by more than 2, worst 1, in every regime and both precedence cases.
  - Play HUD `#recentre` is fully in view and hit-tested (390: x 233.1 to 322.0, y 0 to 48; 360: x 207.1 to 296, y 0 to 48). Overflow 0 in both directions. 0 console or page errors.
- Permanent pins unchanged: `tools/art-bake/body.ts` `4977e22c`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `cb9e37b4`, `src/types/core-types.ts` `897d51db`, `.dependency-cruiser.cjs` `6fa4688e`; `gh-pages` `081c9b94` untouched. `src/core/`, `src/sim/`, `tools/f3c-trial/` and `tools/f3c-b-trial/` are unchanged.
