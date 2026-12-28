# Step A2-1c r1: v2 Finish Wiring

- **Step id:** `step-a2-1c` (Phase 1c.2 Wave 2 Step `A2-1c r1`, v2 finish wiring: recipe-driven sel-out, AO, dither, textures and ink outline for v2 docs only, 3rd of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1c-r1-chatA`
- **Hand-back:** `handback/step-a2-1c/r1/HANDBACK.md`
- **Base:** `origin/main` `f31f4cddb155064ccde94fbcfa9dd4b97239d4c0` (`FLOOR 1673`), or the docs-only commit that added `docs/maker/steps/step-a2-1c.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1c.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Make `formatVersion === 2` recipes use the v2 `finish` block (`selout`, `ao`, `dither`, `outline`) and the per-op v2 shade modes (`shade.texture`, `shade.dither`), through the shipped `src/art/sel-out.ts` (A1-1h) and `src/art/shade-modes.ts` (A1-1e) passes. This follows the EA architecture slice row "A2-1c v2 finish wiring" and sections 4.4 and 4.5, CN-037 sections 2, 4 and 6, and `docs/maker/data/project-format.md` r48 section 6.10.1 (`finish`, shade additions). CN-037 section 6 order: ops, sel-out, AO, dither, outer outline. All `finish` fields absent = off, so the v1 look is kept. Bump `tests/FLOOR` from `1673` to `1680`.

### 1. Owner tracking in `src/art/recipe-bake.ts` and `src/art/recipe-v2-ops.ts`

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- For v2 documents only, `bakeRecipe` keeps an `owner` grid (`Int16Array`, one op index per pixel, `-1` = none) and the current op index `curOp`, on every bake, whether or not the inspect sink is present. Every v1-kind write (`putPx`) and every `shape` write records `curOp`; `carve` resets the pixel to `-1`. v1 documents allocate an empty grid and behave exactly as before.
- `V2Target` gains `owner` and `op`. This is what lets `bakeRecipe(...)` run sel-out and AO without the inspect sink, so `bakeRecipeInspect(doc).rgba` stays byte-identical to `bakeRecipe(doc).rgba` with `finish` on.
- After the op loop, a v2 document that has a `finish` object or any op with a known `shade.texture` or `shade.dither: "bayer4"` goes through `finishV2`. Every other v2 document, and every v1 document, still ends with the unchanged `colourise(sprite)`.

### 2. New module `src/art/recipe-finish.ts`

- `v2FinishWanted(doc, ops)` decides whether the finish path runs. `finishV2(sprite, doc, ops, owner, seed)` returns the final RGBA and never mutates its inputs (Law 10).
- **Per-op shade modes (ops stage).** For each pixel, the op that still owns it (after later overwrites and `carve`) is read. If that op's `shade` object has a known `texture` (`"shingle" | "brick" | "bark" | "leafCluster"`) or `dither: "bayer4"`, the pixel gets a locked step: first dither, then texture. This works for v1-kind ops inside v2 docs (`rect`, `ellipse`, including `tone` with a flat shade) and for v2 `shape` ops. Pixels owned by a later op without shade modes, carved pixels, and outline pixels are untouched.
  - Continuous ramp position: a locked step is its own position. An auto pixel (`step` `-1`) uses exactly the `colourise` value: `clamp(fround(sh + fround(bias)) + rim, 0, 1) * (N - 1)`, where `rim` is the existing top/left rim.
  - Dither: `bayerStep(continuous, x, y, N)` (A1-1e). Texture: add `textureOffset(kind, x, y, { seed, opIndex })` in `{-1, 0, +1}`, seeded by `seed + opIndex * textureOpSalt`. The result is clamped to the ramp, so palette lock holds.
  - An unknown stored `shade.texture` value is skipped (Law 10). Validation already refuses it (`op[i] bad texture`), and `texture` with `noise` is already refused (`texture conflicts with noise`).
- **Pre-outline picture.** `colourise` runs on the sprite with the shade-mode steps. Outline pixels (material `null`) are then cleared to transparent, which leaves the pre-outline interior exactly as `colourise` drew it, rim included.
- **Sel-out and AO.** When `finish.selout` is `true` or `finish.ao` is present, `applyFinishSelOutAo` runs on the pre-outline RGBA, `mat`, the shade-mode steps and the `owner` grid, with per-op roles read from each op's `role` (absent = `"none"`). `selout` absent = `false`; `ao.radius` absent = `1`, allowed `1` or `2`. Sel-out moves the back part's touching pixel down 1 step; AO drops 1 step at distance 1 and, with radius 2, 1 step at distance 2. Both together add up, clamped at the ramp's dark end.
- **Finish dither.** `finish.dither: "bayer4"` runs after AO and before the outer outline, over every authored pixel: `bayerStep` of its continuous ramp position. A locked step, a shade-mode step, or a sel-out/AO step is its own position (fraction 0), so it does not move. Only auto-shaded pixels with a fractional position dither. `finish.dither` absent or `"none"` = off.
- **Outer outline.** Outline pixels are copied back from the `colourise` output. `finish.outline: "tinted"` (absent) keeps today's tinted `outlineOf` look. `finish.outline: "ink"` paints every outer outline pixel with `PALETTE.outline.colour` (`#2a1630`, the DSK v2 data contract ink colour). Interior pixels never change in this pass.
- Finish passes count no recipe writes. `SDF_MAX_EVALS`, `RECIPE_MAX_WRITES` and `RECIPE_MAX_DIM` (`256`) are unchanged.

### 3. `src/art/sel-out.ts`

- `sel-out.ts` imported `NO_OP` from `recipe-inspect.ts`, which imports `recipe-bake.ts`. Once `recipe-bake.ts` uses sel-out, that is an import cycle (`no-circular`). `sel-out.ts` now keeps the same sentinel as a local `const NO_OP = -1`. No behaviour change; the A1-1h tests are unchanged and pass.

### 4. Tests and FLOOR (`tests/art/a2-1c-finish.test.ts`, `tests/FLOOR`)

- 7 new tests: (1) v2-lifted `moss-crate` with `finish` absent, `{}`, or every field at its off default is byte-identical to v1 `moss-crate@1` at tile 32 and 48, tile 32 keeps golden `5c8bbaec...`, and a v1 doc with `finish` is still refused; (2) `selout: true` darkens the back crate pixels touching the front steel box from step 3 to step 2, leaves pixels one step further in and the front steel unchanged, leaves the outer outline unchanged, leaves same-material same-role neighbours untouched, and darkens same-material neighbours when the roles differ; (3) `ao: {}` darkens the contact ring only, `ao: { radius: 2 }` adds the second ring, and sel-out plus AO radius 2 takes the contact pixel from step 3 to step 1; (4) `finish.dither: "bayer4"` changes a sphere-shaded rect, per-op `shade.dither: "bayer4"` gives the same pixels, both together equal per-op alone (no double dither), a flat locked step does not dither, and a sphere-shaded `shape` matches the finish dither; (5) all four textures on `rect`, `ellipse` and `shape` match `textureOffset` per owned pixel, and a later plain op covering a textured op removes the texture; (6) `outline: "ink"` paints every outer outline pixel `#2a1630`, keeps interior colours and alpha, and `"tinted"` equals the plain bake; (7) inspect parity with all finish options on for several docs, including a textured sphere and lifted `moss-crate`, outer outline pixels keep `opIndex` `-1`, a carved textured doc keeps parity and `opIndex` `-1` on carved pixels, and the v1 `moss-crate@1` golden is unchanged.
- Update `tests/FLOOR` from `1673` to `1680`.

## Out of scope / do not touch

- Defer cleanly to `A2-1d` (`bodyBase`, sockets, `at` anchors) and `A2-1e` (`mirrorX`, `shadow: "auto"`). Ops with `at` stay skipped, `mirrorX` paints only the op's own pixels, `shadow: "auto"` returns no shadow.
- `src/art/recipe-validate.ts`, `src/art/sprite.ts`, `src/art/shade-modes.ts`, `src/art/recipe-inspect.ts`, `src/art/index.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts` and `src/art/palette.json` stay unchanged. Validation already checks `finish` and the shade additions and stays in parity with `readRecipeDoc` (`tests/recipe-parity.test.ts`).
- Seamless wrapped textures (`tile.seamless`) belong to the tile slices (`A2-1g`/`A2-1h`); textures here use canvas coordinates.
- Zero schema bumps; `art-recipe` v1 goldens unchanged.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins: `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

- New module `src/art/recipe-finish.ts` holds the finish wiring, instead of growing `recipe-bake.ts`. The slice row lists `recipe-bake.ts`, `recipe-v2-ops.ts`, `sel-out.ts` and `shade-modes.ts`; `shade-modes.ts` needed no change because its exported functions already fit.
- `sel-out.ts` keeps `NO_OP` locally to avoid the `recipe-bake -> recipe-finish -> sel-out -> recipe-inspect -> recipe-bake` cycle that `depcruise` refuses.
- Order inside one op's shade modes: dither first, then texture, so the texture offset stays visible on top of the dithered step.
- Double dither: per-op dither and shade modes write locked steps, and finish dither reads a locked step as its own position, so a pixel is never dithered twice. Finish dither therefore only affects auto-shaded pixels (sphere, flat `shade`, noise, shape light) whose continuous position is fractional.
- Finish dither runs on the continuous position that `colourise` uses, rim and bias included, so a dithered pixel stays within one step of the undithered picture.
- Roles: the inspect op table still reports `role: "none"` for every op (roles are not yet filled there), so the finish reads `role` straight from each op. Same-material boundaries between ops with different roles count as internal, as section 4.4 says.
- Ink colour: `PALETTE.outline.colour` = `#2a1630`, as the DSK v2 data contract defines `"ink"`. There is no ink ramp in `palette.json`.
- A `finish` object whose fields are all absent or off still takes the finish path, but produces exactly the `colourise` pixels.
- Interim handling carried from `A2-1a`/`A2-1b`: ops with `at` are not painted, `mirrorX` paints only the op's own pixels, `shadow: "auto"` returns no shadow. Gauntlet v2 fixtures stay incomplete until `A2-1d` and `A2-1e` land, so interim bakes are not gauntlet goldens or visual sign-off.
- `step-size` is `267` counted lines (`+259 -8`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/recipe-finish.ts` | new | 92 | `52e106005486ce7f023b5d610de3a6b7c0330f81` |
| `src/art/recipe-bake.ts` | update | 174 | `9392eec9337314be7d35f647e47fd102ba37ed62` |
| `src/art/recipe-v2-ops.ts` | update | 165 | `132912a96f344b232b7218755df23f485cf04fc6` |
| `src/art/sel-out.ts` | update | 138 | `d9bccb9c8af4ec411ebba7da657d2cb4168cc429` |
| `tests/art/a2-1c-finish.test.ts` | new | 151 | `3ad27ff81c12c31c0a2060533df2c898542e4e14` |
| `tests/FLOOR` | update | 1 | `b3892d90113f76ed33c803a311f8954c9826fa37` |

**Done means:**
- `bash scripts/step-size.sh f31f4cddb155064ccde94fbcfa9dd4b97239d4c0` <= `350` target, hard cap `400` (trial `267` changed lines, `+259 -8`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1680 pass / 0 fail`, `FLOOR 1680`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1c-finish.test.ts tests/art/a1-1h-sel-out.test.ts tests/art/a1-1e-shade-modes.test.ts tests/recipe-parity.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 7/7 permanent pins unchanged (`tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`); `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` show no diff.
- Branch `step/a2-1c-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `535b48d4` on `f31f4cdd`; full diff)

```diff
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index 29f5564..9392eec 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -3,6 +3,7 @@ import { at, clamp, fbm, sphere, vnoise } from "./blocks.ts";
 import { PALETTE, ramp } from "./palette.ts";
 import { colourise, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 import { applyV2Op, resolveV2Mats, v2ShadowAuto, type V2State } from "./recipe-v2-ops.ts";
+import { finishV2, v2FinishWanted } from "./recipe-finish.ts";
 import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
 export type RecipeParamValues = Readonly<Record<string, string | number | boolean>>;
 export type RecipeWarning = { readonly code: "recipeParamInvalid"; readonly param: string; readonly reason: string };
@@ -62,7 +63,9 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
   }
   let writes = 0, foot: readonly [number, number] = recipe.foot === undefined ? [Math.floor(w / 2), h - 1] : recipe.foot;
   let curLayer: string | null = null, k = recipe.k === undefined ? RECIPE_DEFAULT_K : recipe.k, shadow: readonly Shadow[] = recipe.shadow === undefined || v2ShadowAuto(recipe.shadow) ? NO_SHADOW : recipe.shadow;
-  const v2 = (recipe.formatVersion as number) === 2, ownLayer: (string | null)[] = v2 ? Array.from({ length: n }, () => null) : [], v2doc = recipe as unknown as Record<string, unknown>, v2s: V2State = { writes: 0, evals: 0 };
+  const v2 = (recipe.formatVersion as number) === 2, owner = new Int16Array(v2 ? n : ZERO_STEP).fill(-1);
+  let curOp = ZERO_STEP;
+  const ownLayer: (string | null)[] = v2 ? Array.from({ length: n }, () => null) : [], v2doc = recipe as unknown as Record<string, unknown>, v2s: V2State = { writes: 0, evals: 0 };
   const putPx = (x: number, y: number, m: string, st: number, s: number): boolean => {
     if (x < 0 || y < 0 || x >= w || y >= h) return true;
     writes += 1;
@@ -73,6 +76,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     sh[i] = s;
     nolin[i] = false;
     ownLayer[i] = curLayer;
+    owner[i] = curOp;
     if (sink !== undefined) {
       sink.wrote(i);
     }
@@ -83,7 +87,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     if (v2) {
       v2s.writes = writes;
       curLayer = typeof (rawOp as unknown as Record<string, unknown>)["layer"] === "string" ? ((rawOp as unknown as Record<string, unknown>)["layer"] as string) : null;
-      const r = applyV2Op(rawOp, v2doc, { w, h, mat, step, sh, nolin, sink, ownLayer, layer: curLayer }, v2s, resolved, shadeCell, seed);
+      const r = applyV2Op(rawOp, v2doc, { w, h, mat, step, sh, nolin, sink, ownLayer, layer: curLayer, owner, op: curOp }, v2s, resolved, shadeCell, seed);
       if (r === "skip") return true;
       if (r !== "v1") {
         writes = v2s.writes;
@@ -161,9 +165,10 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     if (sink !== undefined) {
       sink.beginOp(oi);
     }
+    curOp = oi;
     const done = applyOp(at(recipe.ops, oi));
     if (done !== true) return done === false ? { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" } : done;
   }
-  const sprite: Sprite = { w, h, foot, mat, step, sh, nolin };
-  return { ok: true, baked: { w, h, rgba: colourise(sprite), foot, k, shadow, warnings } };
+  const sprite: Sprite = { w, h, foot, mat, step, sh, nolin }, rgba = v2 && v2FinishWanted(v2doc, recipe.ops) ? finishV2(sprite, v2doc, recipe.ops, owner, seed) : colourise(sprite);
+  return { ok: true, baked: { w, h, rgba, foot, k, shadow, warnings } };
 }
diff --git a/src/art/recipe-finish.ts b/src/art/recipe-finish.ts
new file mode 100644
index 0000000..52e1060
--- /dev/null
+++ b/src/art/recipe-finish.ts
@@ -0,0 +1,92 @@
+import { at, band, clamp } from "./blocks.ts";
+import { PALETTE, ramp, rgb, type Rgb } from "./palette.ts";
+import { applyFinishSelOutAo, type FinishOptions } from "./sel-out.ts";
+import { bayerStep, textureOffset, type TextureKind } from "./shade-modes.ts";
+import { colourise, outlineOf, type Sprite } from "./sprite.ts";
+/** v2 finish wiring (A2-1c): per-op shade.texture / shade.dither after the ops, then the CN-037 section 6 finish order sel-out, AO, dither, outer outline. v2 documents only; v1 bakes never call this module. */
+export type Obj = Record<string, unknown>;
+/** Named defaults (Law 12). The ink outline colour is PALETTE.outline.colour (#2a1630), the DSK v2 data contract ink colour. */
+export const FINISH_DEFAULTS = { selout: false, dither: "none", outline: "tinted", autoStep: -1, noBias: 0, clear: 0 } as const;
+const NO_OP = -1, F = FINISH_DEFAULTS, STRIDE = 4, ALPHA = 3, RED = 0, GREEN = 1, BLUE = 2, ZERO = 0, ONE = 1;
+const TEXTURES: ReadonlySet<string> = new Set(["shingle", "brick", "bark", "leafCluster"]);
+const NO_RGB: Rgb = [ZERO, ZERO, ZERO];
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const shadeOf = (op: unknown): Obj | null => (isObj(op) && isObj(op["shade"]) ? op["shade"] : null);
+/** True when a v2 op carries a known shade.texture or shade.dither "bayer4". Unknown stored texture values are skipped (Law 10). */
+function shaded(op: unknown): boolean {
+  const s = shadeOf(op);
+  return s !== null && ((typeof s["texture"] === "string" && TEXTURES.has(s["texture"])) || s["dither"] === "bayer4");
+}
+const finishOf = (doc: Obj): Obj | null => (isObj(doc["finish"]) ? doc["finish"] : null);
+/** True when a v2 document asks for any per-op shade mode or any finish pass, so the bake must track opIndex. */
+export function v2FinishWanted(doc: Obj, ops: readonly unknown[]): boolean {
+  return finishOf(doc) !== null || ops.some(shaded);
+}
+/** Continuous ramp position (in ramp steps) and shown step of an authored pixel, exactly as colourise computes them: a locked step is its own value, an auto pixel uses sh + bias + the top/left rim. */
+function shadeAt(s: Sprite, i: number, m: string): readonly [number, number] {
+  const n = ramp(m).length, st = at(s.step, i);
+  if (st >= ZERO) {
+    return [st, st];
+  }
+  const rim = !at(s.nolin, i) && (!(i >= s.w && at(s.mat, i - s.w) !== null) || !(i % s.w > ZERO && at(s.mat, i - ONE) !== null));
+  const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? F.noBias)) + (rim ? PALETTE.rim : ZERO);
+  return [clamp(t, ZERO, ONE) * (n - ONE), band(t, n)];
+}
+const put = (rgba: Uint8Array, i: number, c: Rgb): void => {
+  rgba.set([c[RED], c[GREEN], c[BLUE]], i * STRIDE);
+};
+/** Per-op shade modes on the pixels each op still owns: dither picks the step from the continuous shade with Bayer 4x4, then texture adds its -1/0/+1 offset. The result is a locked step. */
+function opShadeModes(s: Sprite, step: number[], owner: Int16Array, ops: readonly unknown[], seed: number): void {
+  for (let i = ZERO; i < owner.length; i++) {
+    const o = owner[i] ?? NO_OP, m = at(s.mat, i), sh = o === NO_OP || m === null ? null : shadeOf(ops[o]);
+    if (sh === null || m === null || !shaded(ops[o])) {
+      continue;
+    }
+    const x = i % s.w, y = Math.floor(i / s.w), n = ramp(m).length, [cont, shown] = shadeAt(s, i, m);
+    const dithered = sh["dither"] === "bayer4" ? bayerStep(cont, x, y, n) : shown, tex = sh["texture"];
+    const off = typeof tex === "string" && TEXTURES.has(tex) ? textureOffset(tex as TextureKind, x, y, { seed, opIndex: o }) : ZERO;
+    step[i] = clamp(dithered + off, ZERO, n - ONE);
+  }
+}
+/** Whole-sprite finish dither on the pre-outline RGBA: each authored pixel takes bayerStep of its continuous ramp position (a locked or sel-out/AO step is its own position, so it stays). */
+function finishDither(w: number, h: number, rgba: Uint8Array, mat: readonly (string | null)[], step: readonly number[], sh: readonly number[], nolin: readonly boolean[], owner: Int16Array): void {
+  const s: Sprite = { w, h, foot: [ZERO, ZERO], mat, step, sh, nolin };
+  for (let i = ZERO; i < owner.length; i++) {
+    const m = at(mat, i);
+    if (m === null || (owner[i] ?? NO_OP) === NO_OP || (rgba[i * STRIDE + ALPHA] ?? F.clear) === F.clear) {
+      continue;
+    }
+    const colours = ramp(m), [cont] = shadeAt(s, i, m), next = bayerStep(cont, i % w, Math.floor(i / w), colours.length);
+    put(rgba, i, colours[next] ?? NO_RGB);
+  }
+}
+/** Runs the v2 finish for one baked sprite and returns the final RGBA. Order: per-op shade modes, colourise, sel-out, AO, finish dither, outer outline (tinted or ink). Inputs are never mutated. */
+export function finishV2(sprite: Sprite, doc: Obj, ops: readonly unknown[], owner: Int16Array, seed: number): Uint8Array {
+  const { w, h, mat, nolin } = sprite, step = [...sprite.step], fin = finishOf(doc);
+  opShadeModes(sprite, step, owner, ops, seed);
+  const shadedSprite: Sprite = { ...sprite, step }, full = colourise(shadedSprite), edge = outlineOf(shadedSprite), rgba = full.slice();
+  for (let i = ZERO; i < edge.length; i++) {
+    if (at(mat, i) === null) {
+      rgba.fill(F.clear, i * STRIDE, i * STRIDE + STRIDE);
+    }
+  }
+  const sel = fin?.["selout"] === true, ao = fin !== null && isObj(fin["ao"]) ? fin["ao"] : undefined;
+  const roles = ops.map((op) => (isObj(op) && typeof op["role"] === "string" ? op["role"] : undefined));
+  const finishOpts: FinishOptions = ao === undefined ? { selout: sel } : { selout: sel, ao: typeof ao["radius"] === "number" ? { radius: ao["radius"] } : {} };
+  const so = sel || ao !== undefined ? applyFinishSelOutAo({ w, h, rgba, mat, step, opIndex: owner }, finishOpts, roles) : null;
+  const out = so === null ? rgba : so.rgba, outStep = so === null ? step : so.step;
+  if (fin?.["dither"] === "bayer4") {
+    finishDither(w, h, out, mat, outStep, sprite.sh, nolin, owner);
+  }
+  const ink = (fin?.["outline"] ?? F.outline) === "ink" ? rgb(PALETTE.outline.colour) : null;
+  for (let i = ZERO; i < edge.length; i++) {
+    if (at(mat, i) !== null || at(edge, i) === null) {
+      continue;
+    }
+    out.set(full.subarray(i * STRIDE, i * STRIDE + STRIDE), i * STRIDE);
+    if (ink !== null) {
+      put(out, i, ink);
+    }
+  }
+  return out;
+}
diff --git a/src/art/recipe-v2-ops.ts b/src/art/recipe-v2-ops.ts
index d348a66..132912a 100644
--- a/src/art/recipe-v2-ops.ts
+++ b/src/art/recipe-v2-ops.ts
@@ -6,13 +6,13 @@ import { RECIPE_MAX_WRITES, type ArtRecipeShade, type RecipeFail } from "./recip
 export type V2Sink = { start(w: number, h: number): void; beginOp(index: number): void, wrote(i: number): void, cleared?(i: number): void };
 export type Obj = Record<string, unknown>;
 /** Grids the v2 rasteriser writes, shared with the v1 bake loop. */
-export type V2Target = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[]; readonly sink: V2Sink | undefined; readonly ownLayer: (string | null)[]; readonly layer: string | null };
+export type V2Target = { readonly w: number; readonly h: number; readonly mat: (string | null)[]; readonly step: number[]; readonly sh: number[]; readonly nolin: boolean[]; readonly sink: V2Sink | undefined; readonly ownLayer: (string | null)[]; readonly layer: string | null; readonly owner: Int16Array; readonly op: number };
 export type V2State = { writes: number; evals: number };
 export const V2_DEFAULTS = { tone: "mid", light: "topLeft", gradStep: 0.5, flatShade: 0.5, autoStep: -1 } as const;
 const TONE_T: Readonly<Record<string, number>> = { dark: 0, shadow: 0.25, mid: 0.5, light: 0.75, rim: 1 };
 const OVER_WRITES: RecipeFail = { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" };
 const OVER_EVALS: RecipeFail = { ok: false, code: "recipeOverBudget", reason: "sdf evaluations exceeded 2097152" };
-const ZERO = 0, ONE = 1, TWO = 2;
+const ZERO = 0, ONE = 1, TWO = 2, NO_OWNER = -1;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 /** "$slot" names a v2 material slot; any other name is a ramp. */
 export function v2Material(m: unknown, doc: Obj): string {
@@ -70,6 +70,7 @@ function rasterShape(op: Obj, doc: Obj, tg: V2Target, st: V2State, shadeAt: Shad
       tg.sh[i] = psh;
       tg.nolin[i] = false;
       tg.ownLayer[i] = tg.layer;
+      tg.owner[i] = tg.op;
       if (tg.sink !== undefined) {
         tg.sink.wrote(i);
       }
@@ -115,6 +116,7 @@ function rasterCarve(op: Obj, tg: V2Target, st: V2State): RecipeFail | null {
       tg.sh[i] = ZERO;
       tg.nolin[i] = false;
       tg.ownLayer[i] = null;
+      tg.owner[i] = NO_OWNER;
       if (tg.sink !== undefined && tg.sink.cleared !== undefined) {
         tg.sink.cleared(i);
       }
diff --git a/src/art/sel-out.ts b/src/art/sel-out.ts
index 01586bc..d9bccb9 100644
--- a/src/art/sel-out.ts
+++ b/src/art/sel-out.ts
@@ -1,7 +1,8 @@
 import { clamp } from "./blocks.ts";
 import { PALETTE, ramp, type Rgb } from "./palette.ts";
-import { NO_OP } from "./recipe-inspect.ts";
 import { RECIPE_MAX_DIM } from "./recipe-validate.ts";
+/** Sentinel op-ID for transparent, never painted, or outline pixels (same value as recipe-inspect NO_OP; kept local so recipe-bake can use sel-out without an import cycle). */
+const NO_OP = -1;
 
 /** Internal selective outlining (sel-out) and contact AO creases (A1-1h, EA architecture section 4.4). Pure pre-outline passes on the material grid, the pre-outline RGBA and the op-ID attribution. Recipe wiring waits for the v2 finish block (A2-1c). */
 export type SelOutGrid = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly opIndex: ArrayLike<number> };
diff --git a/tests/FLOOR b/tests/FLOOR
index e889d75..b3892d9 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1673
+1680
diff --git a/tests/art/a2-1c-finish.test.ts b/tests/art/a2-1c-finish.test.ts
new file mode 100644
index 0000000..3ad27ff
--- /dev/null
+++ b/tests/art/a2-1c-finish.test.ts
@@ -0,0 +1,151 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { bakeRecipe, bakeRecipeInspect, bayerStep, textureOffset, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
+import { PALETTE, ramp, rgb } from "../../src/art/palette.ts";
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", SIDE = 16, SEED = 0, TILE = 32, STRIDE = 4, NO_OP = -1, CLEAR = 0;
+const NO_RGB: readonly number[] = [];
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+const v2 = (ops: readonly unknown[], extra: Record<string, unknown> = {}, size = SIDE): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "finish-test", version: 1, name: "Finish Test", size: { w: size, h: size }, ops, ...extra });
+const rgbaOf = (doc: unknown): Uint8Array => {
+  const b = bakeRecipe(doc, undefined, SEED, TILE);
+  assert.equal(b.ok, true, JSON.stringify(b));
+  return b.ok ? b.baked.rgba : new Uint8Array(0);
+};
+const same = (a: Uint8Array, b: Uint8Array): boolean => Buffer.from(a).equals(Buffer.from(b));
+const colourAt = (rgba: Uint8Array, x: number, y: number, w = SIDE): string => [...rgba.subarray((y * w + x) * STRIDE, (y * w + x) * STRIDE + 3)].join(",");
+const stepColour = (m: string, s: number): string => (ramp(m)[s] ?? NO_RGB).join(",");
+const alphaAt = (rgba: Uint8Array, x: number, y: number, w = SIDE): number => rgba[(y * w + x) * STRIDE + 3] ?? CLEAR;
+const owners = (doc: unknown): Int16Array => {
+  const b = bakeRecipeInspect(doc, undefined, SEED, TILE);
+  assert.equal(b.ok, true, JSON.stringify(b));
+  return b.ok ? b.attribution.opIndex : new Int16Array(0);
+};
+const inspectSame = (doc: unknown): boolean => {
+  const b = bakeRecipeInspect(doc, undefined, SEED, TILE);
+  return b.ok && same(b.baked.rgba, rgbaOf(doc));
+};
+const BACK = { op: "rect", x: 2, y: 2, w: 10, h: 10, mat: "crate", shade: { kind: "flat", step: 3 } };
+const FRONT = { op: "rect", x: 7, y: 5, w: 6, h: 5, mat: "steel", shade: { kind: "flat", step: 4 } };
+const SPHERE = { op: "rect", x: 2, y: 2, w: 12, h: 12, mat: "crate", shade: { kind: "sphere" } };
+const LIFTED = { ...MOSS, formatVersion: 2 };
+test("A2-1c finish off: v2-lifted moss-crate, finish absent or all defaults off, stays byte-identical to v1 moss-crate@1", () => {
+  for (const tile of [32, 48]) {
+    const v1 = bakeRecipe(MOSS, undefined, SEED, tile);
+    assert.equal(v1.ok && (tile === 48 || sha(v1.baked.rgba) === MOSS_SHA), true);
+    for (const extra of [{}, { finish: {} }, { finish: { selout: false } }, { finish: { dither: "none" } }, { finish: { outline: "tinted" } }]) {
+      const v2b = bakeRecipe({ ...LIFTED, ...extra }, undefined, SEED, tile);
+      assert.equal(v1.ok && v2b.ok && same(v1.baked.rgba, v2b.baked.rgba), true, JSON.stringify(extra));
+    }
+  }
+  assert.equal(validateArtRecipe({ ...MOSS, finish: { selout: true } }).ok, false);
+});
+test("A2-1c sel-out: internal material boundaries darken the back part by 1 step, same-material neighbours and the outer outline stay", () => {
+  const plain = rgbaOf(v2([BACK, FRONT])), sel = rgbaOf(v2([BACK, FRONT], { finish: { selout: true } }));
+  assert.equal(colourAt(plain, 6, 6), stepColour("crate", 3));
+  assert.equal(colourAt(sel, 6, 6), stepColour("crate", 2));
+  assert.equal(colourAt(sel, 8, 4), stepColour("crate", 2));
+  assert.equal(colourAt(sel, 5, 6), stepColour("crate", 3));
+  assert.equal(colourAt(sel, 7, 6), stepColour("steel", 4));
+  for (const [x, y] of [[1, 1], [1, 6], [6, 1], [13, 6], [6, 12]] as const) {
+    assert.equal(colourAt(sel, x, y), colourAt(plain, x, y));
+  }
+  const twin = { ...FRONT, mat: "crate", shade: { kind: "flat", step: 3 } };
+  assert.equal(same(rgbaOf(v2([BACK, twin], { finish: { selout: true } })), rgbaOf(v2([BACK, twin]))), true);
+  const roles = [{ ...BACK, role: "body" }, { ...twin, role: "cloak" }];
+  assert.equal(colourAt(rgbaOf(v2(roles, { finish: { selout: true } })), 6, 6), stepColour("crate", 2));
+});
+test("A2-1c AO: radius 1 darkens the contact ring, radius 2 adds the second ring, both 1 step with the default AO steps", () => {
+  const ao1 = rgbaOf(v2([BACK, FRONT], { finish: { ao: {} } })), ao2 = rgbaOf(v2([BACK, FRONT], { finish: { ao: { radius: 2 } } }));
+  assert.equal(colourAt(ao1, 6, 6), stepColour("crate", 2));
+  assert.equal(colourAt(ao1, 5, 6), stepColour("crate", 3));
+  assert.equal(colourAt(ao2, 6, 6), stepColour("crate", 2));
+  assert.equal(colourAt(ao2, 5, 6), stepColour("crate", 2));
+  assert.equal(colourAt(ao2, 4, 6), stepColour("crate", 3));
+  assert.equal(colourAt(ao2, 7, 6), stepColour("steel", 4));
+  const both = rgbaOf(v2([BACK, FRONT], { finish: { selout: true, ao: { radius: 2 } } }));
+  assert.equal(colourAt(both, 6, 6), stepColour("crate", 1));
+  assert.equal(colourAt(both, 5, 6), stepColour("crate", 2));
+});
+test("A2-1c dither: finish.dither and per-op shade.dither follow bayerStep of the continuous shade, and never dither twice", () => {
+  const plain = rgbaOf(v2([SPHERE])), fin = rgbaOf(v2([SPHERE], { finish: { dither: "bayer4" } })), op = rgbaOf(v2([{ ...SPHERE, shade: { kind: "sphere", dither: "bayer4" } }]));
+  let changed = 0;
+  for (let i = 0; i < plain.length; i++) {
+    changed += plain[i] === fin[i] ? 0 : 1;
+  }
+  assert.equal(changed > 0, true);
+  assert.equal(same(fin, op), true);
+  assert.equal(same(rgbaOf(v2([{ ...SPHERE, shade: { kind: "sphere", dither: "bayer4" } }], { finish: { dither: "bayer4" } })), op), true);
+  assert.equal(same(rgbaOf(v2([BACK], { finish: { dither: "bayer4" } })), rgbaOf(v2([BACK]))), true);
+  const n = ramp("crate").length;
+  assert.equal(bayerStep(3, 2, 2, n), 3);
+  const shapeSphere = { op: "shape", mat: "stone", tree: { kind: "circle", c: [8, 8], r: 6 }, light: "none", shade: { kind: "sphere", dither: "bayer4" } };
+  assert.equal(same(rgbaOf(v2([shapeSphere])), rgbaOf(v2([{ ...shapeSphere, shade: { kind: "sphere" } }], { finish: { dither: "bayer4" } }))), true);
+});
+test("A2-1c textures: shingle, brick, bark and leafCluster offset owned pixels by textureOffset on rect, ellipse and shape ops", () => {
+  const ell = { op: "ellipse", cx: 8, cy: 8, rx: 5, ry: 5, mat: "crate", shade: { kind: "flat", step: 3 } };
+  const shp = { op: "shape", mat: "crate", tree: { kind: "circle", c: [8, 8], r: 5 }, light: "none", shade: { kind: "flat", step: 3 } };
+  for (const kind of ["shingle", "brick", "bark", "leafCluster"] as const) {
+    for (const base of [BACK, ell, shp]) {
+      const shade = { ...(base.shade as Record<string, unknown>), texture: kind }, doc = v2([{ ...base, shade }]);
+      const got = rgbaOf(doc), own = owners(doc);
+      let checked = 0, moved = 0;
+      for (let y = 0; y < SIDE; y++) {
+        for (let x = 0; x < SIDE; x++) {
+          if ((own[y * SIDE + x] ?? NO_OP) !== 0) {
+            continue;
+          }
+          const off = textureOffset(kind, x, y, { seed: SEED, opIndex: 0 });
+          assert.equal(colourAt(got, x, y), stepColour("crate", Math.max(0, Math.min(ramp("crate").length - 1, 3 + off))), `${kind} ${x},${y}`);
+          checked++;
+          moved += off === 0 ? 0 : 1;
+        }
+      }
+      assert.equal(checked > 0 && moved > 0, true, kind);
+      assert.equal(inspectSame(doc), true);
+    }
+  }
+  const covered = v2([{ ...BACK, shade: { kind: "flat", step: 3, texture: "brick" } }, BACK]);
+  assert.equal(same(rgbaOf(covered), rgbaOf(v2([BACK]))), true);
+});
+test("A2-1c outline ink: outer outline pixels take the palette outline colour, interior and alpha stay, inspect matches bake", () => {
+  const plain = rgbaOf(v2([BACK, FRONT])), ink = rgbaOf(v2([BACK, FRONT], { finish: { outline: "ink" } })), tinted = rgbaOf(v2([BACK, FRONT], { finish: { outline: "tinted" } }));
+  const inkColour = rgb(PALETTE.outline.colour).join(",");
+  assert.equal(same(plain, tinted), true);
+  let outline = 0;
+  for (let y = 0; y < SIDE; y++) {
+    for (let x = 0; x < SIDE; x++) {
+      const isOutline = alphaAt(plain, x, y) === 255 && colourAt(plain, x, y) !== colourAt(plain, 4, 4) && colourAt(plain, x, y) !== colourAt(plain, 8, 6);
+      assert.equal(alphaAt(ink, x, y), alphaAt(plain, x, y));
+      if (isOutline) {
+        assert.equal(colourAt(ink, x, y), inkColour);
+        outline++;
+      } else {
+        assert.equal(colourAt(ink, x, y), colourAt(plain, x, y));
+      }
+    }
+  }
+  assert.equal(outline > 0, true);
+  assert.notEqual(colourAt(plain, 1, 6), inkColour);
+});
+test("A2-1c order and parity: ops, sel-out, AO, dither, outer outline; bakeRecipeInspect rgba equals bakeRecipe rgba with every finish on", () => {
+  const all = { selout: true, ao: { radius: 2 }, dither: "bayer4", outline: "ink" };
+  const docs = [v2([BACK, FRONT], { finish: all }), v2([SPHERE, FRONT], { finish: all }), v2([{ ...SPHERE, shade: { kind: "sphere", texture: "leafCluster" } }, FRONT], { finish: all }), { ...LIFTED, finish: all }];
+  for (const doc of docs) {
+    assert.equal(inspectSame(doc), true);
+  }
+  const noOutlineInk = rgbaOf(v2([BACK, FRONT], { finish: { selout: true, ao: { radius: 2 } } })), withInk = rgbaOf(v2([BACK, FRONT], { finish: { selout: true, ao: { radius: 2 }, outline: "ink" } }));
+  assert.equal(colourAt(withInk, 6, 6), colourAt(noOutlineInk, 6, 6));
+  assert.equal(colourAt(withInk, 6, 6), stepColour("crate", 1));
+  const own = owners(v2([BACK, FRONT], { finish: all }));
+  assert.equal(own[1 * SIDE + 6], -1);
+  const carved = v2([{ ...BACK, shade: { kind: "flat", step: 3, texture: "brick" } }, { op: "carve", mask: { kind: "rect", x: 4, y: 4, w: 2, h: 2 } }], { finish: all });
+  assert.equal(inspectSame(carved), true);
+  assert.equal(owners(carved)[4 * SIDE + 4], -1);
+  for (const tile of [32, 48]) {
+    const b = bakeRecipe(MOSS, undefined, SEED, tile);
+    assert.equal(b.ok && (tile === 48 || sha(b.baked.rgba) === MOSS_SHA), true);
+  }
+});
```
