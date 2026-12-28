# Step A2-1d r1: bodyBase + sockets/anchors

- **Step id:** `step-a2-1d` (Phase 1c.2 Wave 2 Step `A2-1d r1`, `bodyBase` + sockets/anchors, 4th of 10 Wave 2 slices, ChatA only)
- **Branch:** `step/a2-1d-r1-chatA`
- **Hand-back:** `handback/step-a2-1d/r1/HANDBACK.md`
- **Base:** `origin/main` `11003131328efe0af94008737f14f88c947deb4a` (`FLOOR 1680`), or the docs-only commit that added `docs/maker/steps/step-a2-1d.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1d.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Make `formatVersion === 2` recipes resolve `bodyBase`, recipe `sockets`, `{ at }` socket references and `{ of, anchor }` object anchors, so ops that carry `at` paint at the resolved point instead of being skipped. This follows the EA architecture slice row "A2-1d `bodyBase` + sockets/anchors" and section 5.2, CN-037 sections 2 and 3, CN-038 section 1, and `docs/maker/data/project-format.md` r48 sections 6.10.1 and 6.11. `bodyBase` registers sockets and regions only and paints 0 pixels. Bump `tests/FLOOR` from `1680` to `1685`.

### 1. New module `src/art/sockets.ts`

- `src/art/` imports only `src/art/` and `src/types/`. No Node builtins, I/O, DOM, network, `src/core/`, `src/sim/`, or `tools/`.
- `registerAnchors(doc, w, h, foot)` builds the anchor book for one v2 bake. It paints nothing.
  - Built-in rigs: `arbiter-v2b@1` uses the CN-038 coordinates exactly. `v2b-broad@1`, `v2b-agile@1` and `v2b-sidewalk@1` use the same derivation rule stated for B1 (head and belt from the V2-B `headBox`/`beltBox`, other regions from the zone-letter boxes, `face` covering `f` + `e`, legs covering `g` + `d`), read from the `24x28` V2-B master-base anchor sheet. B4 has no `r` zone, so `arm_R` is the 3x3 box around its weapon-hand socket `[14, 13]`. B4 `eyes` is the midpoint of its two eye pixels, `[13, 7]`.
  - Recipe `sockets` override a body-base socket of the same name.
  - Region boxes are stored inclusive `[x, y, x+w-1, y+h-1]`.
- `resolveAt(op, index, book)` turns one op's `at` into an absolute point `P`.
  - String form `"at": "hand_R"` uses sibling `dx`/`dy` (absent `0`) and anchor `center`.
  - Object form `{ of, anchor?, dx?, dy? }` uses `anchor` absent = `"center"` and `dx`/`dy` absent `0`.
  - Target order: `"canvas"` -> an earlier op `id` -> recipe `sockets` -> `bodyBase` socket -> `bodyBase` region. A socket resolves every anchor name to its own point. A socket name wins over a region of the same name.
  - Box anchors use the CN-037 table, halves with `Math.floor`: `topLeft`, `topCenter`, `topRight`, `centerLeft`, `center`, `centerRight`, `bottomLeft`, `bottomCenter`, `bottomRight`, `foot`. On `"canvas"`, `foot` is the resolved recipe `foot`. On an op or region, `foot` is that box's `bottomCenter`.
  - `"canvas"` box is `[0, 0, w-1, h-1]`.
  - Same or later op id -> `recipeInvalid` `anchorForwardRef`. Earlier op that was skipped by `when` or a hidden layer, or that wrote no in-canvas pixel -> `recipeInvalid` `anchorEmpty "<id>"`. No target -> `recipeInvalid` `unknown anchor target "<name>"`.
- `placeAt(op, P)` returns a copy. Position fields become offsets from `P`: `rect`/`stamp`/`place` `x`,`y` (absent `0`); `ellipse` `cx`,`cy` (absent `0`); `put` points; every `shape` node coordinate and `bounds` `x`,`y`; `carve` mask coordinates. A sphere shade `cx`/`cy`, when present, shifts by the same `P`. The input document is never mutated.
- `writtenBox` is the inclusive post-clip box of pixels that op itself wrote, taken right after the op. For `carve`, it is the pixels that op cleared. No such pixel -> empty.

### 2. Bake wiring (`src/art/recipe-bake.ts`, `src/art/recipe-v2-ops.ts`, `src/art/index.ts`)

- `applyV2Op` no longer skips ops that carry `at`.
- For v2 docs, `bakeRecipe` registers the anchor book once, resolves `at` before rasterising (unless the op is hidden or fails `when`), and records each named op's written box after it runs.
- `bodyBase` is a top-level field, not an op. It adds no inspect row and paints 0 pixels.
- `mirrorX` and `shadow: "auto"` stay deferred to `A2-1e`. An op with `mirrorX` still paints only its own unmirrored pixels, including when `at` placed it. `shadow: "auto"` still returns no shadow.
- `src/art/recipe-validate.ts` is unchanged and stays in parity with `readRecipeDoc`.
- `src/art/index.ts` re-exports the public `sockets.ts` symbols.

### 3. Tests and FLOOR

- `tests/art/a2-1d-sockets.test.ts` adds 5 tests: (1) `bodyBase` paints 0 pixels when the only drawing op is gated off, and adding `bodyBase` does not change a plain v2 bake; inspect rgba matches bake rgba; (2) socket `at` on `shape`, `put` eyes, `carve`, and a sibling offset matches the hand-placed equivalent; (3) all 10 anchor names on `canvas` and on region `face`; (4) unknown target is `recipeInvalid` `unknown anchor target "no_such_socket"`, and a `when`-skipped earlier id is `anchorEmpty "gone"`; (5) inspect parity on `bodyBase` + `at` + `carve` + `finish`, recipe socket override of `hand_R`, and v1 `moss-crate@1` golden `5c8bbaec...`.
- `tests/art/a2-1b-bool-carve.test.ts`: the interim check that `carve` with `at: "canvas"` was skipped now expects that carve placed at the canvas centre `(7, 7)` on the 16x16 canvas, equal to the absolute mask at `(13, 13)`.
- `tests/recipe-parity.test.ts`: reader parity is unchanged. The bake check for reader-valid v2 docs now expects `v2 hidden layer valid` to fail at bake time with `anchorEmpty "head"`, because layer `body` is hidden, op `head` registers empty, and later op `helm` references it. Every other reader-valid v2 fixture still bakes.
- Update `tests/FLOOR` from `1680` to `1685`.

## Out of scope / do not touch

- Defer cleanly to `A2-1e` (`mirrorX`, `shadow: "auto"`).
- `src/art/recipe-validate.ts`, `src/project/read/recipe.ts`, `src/types/art-recipe-v2-grammar.ts`, `src/art/bases.ts` and `src/art/recipe-inspect.ts` stay unchanged.
- Zero schema bumps; `art-recipe` v1 goldens unchanged.
- Zero edits to `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, or any of the 7 permanent pins: `tools/art-bake/body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Decisions

- `bodyBase` is the top-level CN-037 field, not an op. There is no `bodyBase` op to process in order.
- B2, B3 and B4 coordinates are not listed in CN-038. They are derived from the V2-B guide rows by the B1 rule, and B4 `arm_R` is inferred because that template has no `r` zone. QA should treat those three rigs as derived, not as a filed coordinate table.
- `anchorEmpty` is a bake-time refusal, as CN-037 section 7 says. The parity fixture `v2 hidden layer valid` is reader-valid and now fails the bake for that reason.
- Earlier-op boxes use pixels the op itself wrote, not the final visible box after later overwrites.
- Interim gauntlet pictures that still use `mirrorX` or `shadow: "auto"` are not visual sign-off until `A2-1e`.
- `step-size` is `314` counted lines (`+307 -7`), under the `350` target and the `400` hard cap.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `src/art/sockets.ts` | new | 195 | `f6bf86b9f0b3566a49bd699d81879355ac5a4a0c` |
| `src/art/recipe-bake.ts` | update | 192 | `ec95258e65aaeacf9fc41ecf368c0204a260eb03` |
| `src/art/recipe-v2-ops.ts` | update | 164 | `9bcde6903e505f6d8b28e0c43bb9bdfae3a979de` |
| `src/art/index.ts` | update | 18 | `22715726805b4d85d425db3519da95095eddf5ff` |
| `tests/art/a2-1d-sockets.test.ts` | new | 83 | `3cd3bd34c50012ae37b33d1f37eba1e401e42aaa` |
| `tests/art/a2-1b-bool-carve.test.ts` | update | 92 | `0f6789dc4b5dc81213e49b92071627d0fe0dc48d` |
| `tests/recipe-parity.test.ts` | update | 49 | `e5fadfe5496ae8c0210492dd46f4510444743be5` |
| `tests/FLOOR` | update | 1 | `e41cd7af590171037af34321d044d3e5954ed300` |

**Done means:**
- `bash scripts/step-size.sh 11003131328efe0af94008737f14f88c947deb4a` <= `350` target, hard cap `400` (trial `314` changed lines, `+307 -7`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1685 pass / 0 fail`, `FLOOR 1685`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1d-sockets.test.ts tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1c-finish.test.ts tests/recipe-parity.test.ts` passes cleanly.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- All `art-recipe` v1 golden hashes unchanged; 7/7 permanent pins unchanged (`tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`); `src/core/`, `src/sim/`, `tools/`, `scripts/`, `package.json`, `package-lock.json` show no diff.
- Branch `step/a2-1d-r1-chatA`. Never push to main.

## Reference diff (EA trial tree `f0182b99` on `11003131`; full diff)

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 9788378..2271572 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -15,3 +15,4 @@ export { DEBUG_PANEL_DEFAULTS, canonicalJson, debugPanels, mulberry32, opColour,
 export { SEL_OUT_DEFAULTS, applyContactAo, applyFinishSelOutAo, applySelOut, type AoOptions, type FinishOptions, type SelOutGrid, type SelOutOptions, type SelOutResult, type SelOutRoles } from "./sel-out.ts";
 export { SDF_LIMITS, SMIN_DEFAULT_K, countSdfLeaves, countSdfNodes, sdfBounds, sdfCapsule, sdfCos, sdfEval, sdfPoly, sdfSin, sdfSmin, type SdfBox } from "./sdf.ts";
 export { V2_DEFAULTS, applyV2Op, resolveV2Mats, v2Material, type V2Sink, type V2State, type V2Target } from "./recipe-v2-ops.ts";
+export { ANCHOR_DEFAULT, AT_OFFSET_DEFAULT, AT_POS_DEFAULT, placeAt, registerAnchors, resolveAt, writtenBox, type AnchorBook, type AnchorBox, type AnchorPoint } from "./sockets.ts";
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index 9392eec..ec95258 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -3,6 +3,7 @@ import { at, clamp, fbm, sphere, vnoise } from "./blocks.ts";
 import { PALETTE, ramp } from "./palette.ts";
 import { colourise, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 import { applyV2Op, resolveV2Mats, v2ShadowAuto, type V2State } from "./recipe-v2-ops.ts";
+import { placeAt, registerAnchors, resolveAt, writtenBox, type AnchorBook } from "./sockets.ts";
 import { finishV2, v2FinishWanted } from "./recipe-finish.ts";
 import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
 export type RecipeParamValues = Readonly<Record<string, string | number | boolean>>;
@@ -82,18 +83,27 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     }
     return true;
   };
+  const book: AnchorBook | null = v2 ? registerAnchors(v2doc, w, h, foot) : null;
   const applyOp = (rawOp: ArtRecipeOp): boolean | RecipeFail => {
     let op = rawOp;
+    let placed: unknown = rawOp;
     if (v2) {
+      const src = rawOp as unknown as Record<string, unknown>;
+      const hiddenNow = typeof src["layer"] === "string" && Array.isArray(v2doc["layers"]) && v2doc["layers"].some((l) => typeof l === "object" && l !== null && (l as Record<string, unknown>)["id"] === src["layer"] && (l as Record<string, unknown>)["visible"] === false);
+      if (src["at"] !== undefined && book !== null && !hiddenNow && whenPasses(rawOp.when, resolved)) {
+        const hit = resolveAt(src, curOp, { ...book, foot });
+        if (!hit.ok) return hit;
+        placed = placeAt(src, hit.p);
+      }
       v2s.writes = writes;
-      curLayer = typeof (rawOp as unknown as Record<string, unknown>)["layer"] === "string" ? ((rawOp as unknown as Record<string, unknown>)["layer"] as string) : null;
-      const r = applyV2Op(rawOp, v2doc, { w, h, mat, step, sh, nolin, sink, ownLayer, layer: curLayer, owner, op: curOp }, v2s, resolved, shadeCell, seed);
+      curLayer = typeof src["layer"] === "string" ? src["layer"] : null;
+      const r = applyV2Op(placed, v2doc, { w, h, mat, step, sh, nolin, sink, ownLayer, layer: curLayer, owner, op: curOp }, v2s, resolved, shadeCell, seed);
       if (r === "skip") return true;
       if (r !== "v1") {
         writes = v2s.writes;
         return r === null ? true : r;
       }
-      op = resolveV2Mats(rawOp, v2doc) as ArtRecipeOp;
+      op = resolveV2Mats(placed, v2doc) as ArtRecipeOp;
     }
     if (!whenPasses(op.when, resolved)) return true;
     if (op.op === "base") {
@@ -166,8 +176,16 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
       sink.beginOp(oi);
     }
     curOp = oi;
-    const done = applyOp(at(recipe.ops, oi));
+    const rawOp = at(recipe.ops, oi);
+    const src = rawOp as unknown as Record<string, unknown>;
+    const before = v2 && src["op"] === "carve" ? owner.slice() : null;
+    const done = applyOp(rawOp);
     if (done !== true) return done === false ? { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" } : done;
+    if (book !== null && typeof src["id"] === "string") {
+      const hidden = typeof src["layer"] === "string" && Array.isArray(v2doc["layers"]) && v2doc["layers"].some((l) => typeof l === "object" && l !== null && (l as Record<string, unknown>)["id"] === src["layer"] && (l as Record<string, unknown>)["visible"] === false);
+      const skipped = hidden || !whenPasses(rawOp.when, resolved);
+      book.boxes.set(src["id"], skipped ? null : writtenBox(owner, before, oi, w, src["op"] === "carve"));
+    }
   }
   const sprite: Sprite = { w, h, foot, mat, step, sh, nolin }, rgba = v2 && v2FinishWanted(v2doc, recipe.ops) ? finishV2(sprite, v2doc, recipe.ops, owner, seed) : colourise(sprite);
   return { ok: true, baked: { w, h, rgba, foot, k, shadow, warnings } };
diff --git a/src/art/recipe-v2-ops.ts b/src/art/recipe-v2-ops.ts
index 132912a..9bcde69 100644
--- a/src/art/recipe-v2-ops.ts
+++ b/src/art/recipe-v2-ops.ts
@@ -129,7 +129,6 @@ export function applyV2Op(raw: unknown, doc: Obj, tg: V2Target, st: V2State, res
   if (!isObj(raw)) return "skip";
   if (typeof raw["layer"] === "string" && hiddenLayers(doc).has(raw["layer"])) return "skip";
   if (!whenPasses(raw["when"], resolved)) return "skip";
-  if (raw["at"] !== undefined) return "skip";
   if (raw["op"] === "carve") return isObj(raw["mask"]) ? rasterCarve(raw, tg, st) : "skip";
   if (raw["op"] === "shape") return rasterShape(raw, doc, tg, st, shadeAt, seed);
   return "v1";
diff --git a/src/art/sockets.ts b/src/art/sockets.ts
new file mode 100644
index 0000000..f6bf86b
--- /dev/null
+++ b/src/art/sockets.ts
@@ -0,0 +1,195 @@
+import { RECIPE_V2_BODY_BASES } from "../types/art-recipe-v2-grammar.ts";
+import type { RecipeFail } from "./recipe-validate.ts";
+/** Inclusive pixel box [x0, y0, x1, y1]. null means the named op registered an empty entry. */
+export type AnchorBox = readonly [number, number, number, number];
+export type AnchorPoint = readonly [number, number];
+type Obj = Record<string, unknown>;
+type Rig = { readonly sockets: Readonly<Record<string, AnchorPoint>>; readonly regions: Readonly<Record<string, AnchorBox>> };
+export type AnchorBook = { readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly sockets: Readonly<Record<string, AnchorPoint>>; readonly regions: Readonly<Record<string, AnchorBox>>; readonly boxes: Map<string, AnchorBox | null>; readonly ids: ReadonlyMap<string, number> };
+export const ANCHOR_DEFAULT = "center";
+export const AT_OFFSET_DEFAULT = 0;
+export const AT_POS_DEFAULT = 0;
+const ZERO = 0, ONE = 1, TWO = 2;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const boxOf = (x: number, y: number, w: number, h: number): AnchorBox => [x, y, x + w - ONE, y + h - ONE];
+/** CN-038 arbiter-v2b@1, plus B2/B3/B4 derived from the same V2-B guide rows (headBox, beltBox, zone boxes). */
+const RIGS: Readonly<Record<string, Rig>> = {
+  "arbiter-v2b@1": {
+    regions: { head: boxOf(3, 1, 18, 8), hair: boxOf(4, 2, 16, 3), face: boxOf(9, 6, 6, 3), torso: boxOf(8, 9, 8, 6), belt: boxOf(9, 15, 6, 4), arm_L: boxOf(5, 10, 4, 6), arm_R: boxOf(15, 10, 4, 6), legs: boxOf(7, 17, 10, 9) },
+    sockets: { ground_pivot: [12, 26], headTop: [12, 1], head: [12, 4], eyes: [12, 7], chest: [12, 12], torso: [12, 12], hand_L: [6, 12], hand_R: [17, 12], shoulder_L: [6, 9], shoulder_R: [17, 9], back: [12, 11], belt: [12, 16], pelvis: [12, 17], feet: [12, 26] },
+  },
+  "v2b-broad@1": {
+    regions: { head: boxOf(3, 1, 18, 8), hair: boxOf(4, 2, 16, 3), face: boxOf(9, 6, 6, 3), torso: boxOf(8, 9, 8, 5), belt: boxOf(7, 13, 10, 6), arm_L: boxOf(2, 9, 5, 7), arm_R: boxOf(17, 9, 6, 7), legs: boxOf(5, 17, 14, 9) },
+    sockets: { ground_pivot: [12, 26], headTop: [12, 1], head: [12, 4], eyes: [12, 7], chest: [12, 12], torso: [12, 12], hand_L: [4, 12], hand_R: [19, 12], shoulder_L: [4, 9], shoulder_R: [19, 9], back: [12, 11], belt: [12, 15], pelvis: [12, 17], feet: [12, 26] },
+  },
+  "v2b-agile@1": {
+    regions: { head: boxOf(3, 1, 18, 8), hair: boxOf(4, 2, 16, 3), face: boxOf(9, 6, 6, 3), torso: boxOf(8, 9, 8, 6), belt: boxOf(10, 15, 5, 3), arm_L: boxOf(4, 10, 5, 6), arm_R: boxOf(15, 10, 5, 6), legs: boxOf(2, 17, 20, 9) },
+    sockets: { ground_pivot: [12, 26], headTop: [12, 1], head: [12, 4], eyes: [12, 7], chest: [12, 12], torso: [12, 12], hand_L: [6, 12], hand_R: [17, 12], shoulder_L: [6, 9], shoulder_R: [17, 9], back: [12, 11], belt: [12, 16], pelvis: [12, 17], feet: [12, 26] },
+  },
+  "v2b-sidewalk@1": {
+    regions: { head: boxOf(2, 1, 20, 8), hair: boxOf(3, 2, 18, 13), face: boxOf(11, 7, 5, 2), torso: boxOf(10, 9, 6, 6), belt: boxOf(10, 15, 6, 4), arm_L: boxOf(9, 10, 3, 6), arm_R: boxOf(13, 12, 3, 3), legs: boxOf(6, 17, 13, 9) },
+    sockets: { ground_pivot: [12, 26], headTop: [12, 1], head: [12, 4], eyes: [13, 7], chest: [12, 12], torso: [12, 12], hand_L: [10, 12], hand_R: [14, 13], shoulder_L: [10, 9], shoulder_R: [14, 9], back: [12, 11], belt: [12, 16], pelvis: [12, 17], feet: [12, 26] },
+  },
+};
+const own = <T>(rec: Readonly<Record<string, T>>, k: string): T | undefined => (Object.hasOwn(rec, k) ? rec[k] : undefined);
+/** Registers bodyBase sockets/regions and recipe sockets. Paints nothing. Recipe sockets override body-base sockets of the same name. */
+export function registerAnchors(doc: Obj, w: number, h: number, foot: readonly [number, number]): AnchorBook {
+  const baseName = typeof doc["bodyBase"] === "string" ? doc["bodyBase"] : "";
+  const rig = RECIPE_V2_BODY_BASES.includes(baseName) ? own(RIGS, baseName) : undefined;
+  const sockets: Record<string, AnchorPoint> = {};
+  if (rig !== undefined) {
+    for (const [k, p] of Object.entries(rig.sockets)) sockets[k] = p;
+  }
+  if (isObj(doc["sockets"])) {
+    for (const [k, p] of Object.entries(doc["sockets"])) {
+      if (Array.isArray(p) && typeof p[ZERO] === "number" && typeof p[ONE] === "number") {
+        sockets[k] = [p[ZERO], p[ONE]];
+      }
+    }
+  }
+  const ids = new Map<string, number>();
+  const ops = Array.isArray(doc["ops"]) ? doc["ops"] : [];
+  for (let i = 0; i < ops.length; i++) {
+    const o = ops[i];
+    if (isObj(o) && typeof o["id"] === "string" && o["op"] !== "base") {
+        ids.set(o["id"], i);
+      }
+  }
+  return { w, h, foot, sockets, regions: rig === undefined ? {} : rig.regions, boxes: new Map(), ids };
+}
+function anchorOnBox(box: AnchorBox, anchor: string, canvas: boolean, foot: readonly [number, number]): AnchorPoint {
+  const [x0, y0, x1, y1] = box, mx = Math.floor((x0 + x1) / TWO), my = Math.floor((y0 + y1) / TWO);
+  if (anchor === "topLeft") return [x0, y0];
+  if (anchor === "topCenter") return [mx, y0];
+  if (anchor === "topRight") return [x1, y0];
+  if (anchor === "centerLeft") return [x0, my];
+  if (anchor === "centerRight") return [x1, my];
+  if (anchor === "bottomLeft") return [x0, y1];
+  if (anchor === "bottomCenter") return [mx, y1];
+  if (anchor === "bottomRight") return [x1, y1];
+  if (anchor === "foot") return canvas ? [foot[ZERO], foot[ONE]] : [mx, y1];
+  return [mx, my];
+}
+const fail = (reason: string): RecipeFail => ({ ok: false, code: "recipeInvalid", reason });
+/** Resolves one op's at to an absolute point. Unknown targets are already refused by validation; bake repeats the same reasons. */
+export function resolveAt(op: Obj, index: number, book: AnchorBook): { readonly ok: true; readonly p: AnchorPoint } | RecipeFail {
+  const raw = op["at"];
+  const name = typeof raw === "string" ? raw : isObj(raw) && typeof raw["of"] === "string" ? raw["of"] : "";
+  const anchor = isObj(raw) && typeof raw["anchor"] === "string" ? raw["anchor"] : ANCHOR_DEFAULT;
+  const dx = typeof raw === "string" ? (typeof op["dx"] === "number" ? op["dx"] : AT_OFFSET_DEFAULT) : isObj(raw) && typeof raw["dx"] === "number" ? raw["dx"] : AT_OFFSET_DEFAULT;
+  const dy = typeof raw === "string" ? (typeof op["dy"] === "number" ? op["dy"] : AT_OFFSET_DEFAULT) : isObj(raw) && typeof raw["dy"] === "number" ? raw["dy"] : AT_OFFSET_DEFAULT;
+  const idAt = book.ids.get(name);
+  if (idAt !== undefined && idAt >= index) return fail("anchorForwardRef");
+  let point: AnchorPoint | undefined;
+  if (name === "canvas") {
+    point = anchorOnBox([ZERO, ZERO, book.w - ONE, book.h - ONE], anchor, true, book.foot);
+  }
+  else if (idAt !== undefined && idAt < index) {
+    const box = book.boxes.get(name);
+    if (box === undefined || box === null) return fail(`anchorEmpty "${name}"`);
+    point = anchorOnBox(box, anchor, false, book.foot);
+  } else {
+    const sock = own(book.sockets, name);
+    if (sock !== undefined) {
+      point = sock;
+    }
+    else {
+      const reg = own(book.regions, name);
+      if (reg !== undefined) {
+        point = anchorOnBox(reg, anchor, false, book.foot);
+      }
+    }
+  }
+  if (point === undefined) return fail(`unknown anchor target "${name}"`);
+  return { ok: true, p: [point[ZERO] + dx, point[ONE] + dy] };
+}
+const shiftPair = (v: unknown, dx: number, dy: number): unknown => (Array.isArray(v) && typeof v[ZERO] === "number" && typeof v[ONE] === "number" ? [v[ZERO] + dx, v[ONE] + dy] : v);
+function shiftTree(tree: unknown, dx: number, dy: number): unknown {
+  if (!isObj(tree)) return tree;
+  const t: Obj = { ...tree }, k = t["kind"];
+  if (k === "circle" || k === "box" || k === "roundBox" || k === "arc") {
+    t["c"] = shiftPair(t["c"], dx, dy);
+  }
+  if (k === "capsule") {
+    t["a"] = shiftPair(t["a"], dx, dy);
+    t["b"] = shiftPair(t["b"], dx, dy);
+  }
+  if (k === "triangle") {
+    t["a"] = shiftPair(t["a"], dx, dy);
+    t["b"] = shiftPair(t["b"], dx, dy);
+    t["c"] = shiftPair(t["c"], dx, dy);
+  }
+  if (k === "poly" && Array.isArray(t["points"])) {
+    t["points"] = t["points"].map((p) => shiftPair(p, dx, dy));
+  }
+  if (k === "roofGable") {
+    if (typeof t["x"] === "number") {
+      t["x"] = t["x"] + dx;
+    }
+    if (typeof t["y"] === "number") {
+      t["y"] = t["y"] + dy;
+    }
+  }
+  if (k === "subtract") {
+    t["a"] = shiftTree(t["a"], dx, dy);
+    t["b"] = shiftTree(t["b"], dx, dy);
+  }
+  if ((k === "union" || k === "intersect" || k === "smin") && Array.isArray(t["items"])) {
+    t["items"] = t["items"].map((c) => shiftTree(c, dx, dy));
+  }
+  return t;
+}
+const numOr = (v: unknown, d: number): number => (typeof v === "number" ? v : d);
+/** Copy of an op with at applied: position fields become absolute. The input op is never changed. */
+export function placeAt(op: Obj, p: AnchorPoint): Obj {
+  const out: Obj = { ...op }, dx = p[ZERO], dy = p[ONE], kind = out["op"];
+  if (kind === "rect" || kind === "stamp" || kind === "place") {
+    out["x"] = numOr(out["x"], AT_POS_DEFAULT) + dx;
+    out["y"] = numOr(out["y"], AT_POS_DEFAULT) + dy;
+  } else if (kind === "ellipse") {
+    out["cx"] = numOr(out["cx"], AT_POS_DEFAULT) + dx;
+    out["cy"] = numOr(out["cy"], AT_POS_DEFAULT) + dy;
+  } else if (kind === "put" && Array.isArray(out["points"])) {
+    out["points"] = out["points"].map((q) => shiftPair(q, dx, dy));
+  } else if (kind === "shape") {
+    out["tree"] = shiftTree(out["tree"], dx, dy);
+    if (Array.isArray(out["bounds"]) && typeof out["bounds"][ZERO] === "number" && typeof out["bounds"][ONE] === "number") {
+      out["bounds"] = [out["bounds"][ZERO] + dx, out["bounds"][ONE] + dy, out["bounds"][TWO], out["bounds"][3]];
+    }
+  } else if (kind === "carve" && isObj(out["mask"])) {
+    const m: Obj = { ...out["mask"] };
+    if (m["kind"] === "rect") {
+      m["x"] = numOr(m["x"], AT_POS_DEFAULT) + dx;
+      m["y"] = numOr(m["y"], AT_POS_DEFAULT) + dy;
+    } else if (m["kind"] === "ellipse") {
+      m["cx"] = numOr(m["cx"], AT_POS_DEFAULT) + dx;
+      m["cy"] = numOr(m["cy"], AT_POS_DEFAULT) + dy;
+    } else if (m["kind"] === "shape") m["tree"] = shiftTree(m["tree"], dx, dy);
+    out["mask"] = m;
+  }
+  if (isObj(out["shade"]) && out["shade"]["kind"] === "sphere") {
+    const s: Obj = { ...out["shade"] };
+    if (typeof s["cx"] === "number") {
+      s["cx"] = s["cx"] + dx;
+    }
+    if (typeof s["cy"] === "number") {
+      s["cy"] = s["cy"] + dy;
+    }
+    out["shade"] = s;
+  }
+  return out;
+}
+/** Inclusive box of pixels this op itself wrote (owner === op) or, for carve, pixels whose owner changed to none. null if none. */
+export function writtenBox(owner: Int16Array, before: Int16Array | null, op: number, w: number, carve: boolean): AnchorBox | null {
+  let x0 = w, y0 = owner.length, x1 = -ONE, y1 = -ONE;
+  for (let i = 0; i < owner.length; i++) {
+    const hit = carve ? before !== null && before[i] !== -ONE && owner[i] === -ONE : owner[i] === op;
+    if (!hit) continue;
+    const x = i % w, y = Math.floor(i / w);
+    x0 = Math.min(x0, x);
+    y0 = Math.min(y0, y);
+    x1 = Math.max(x1, x);
+    y1 = Math.max(y1, y);
+  }
+  return x1 < ZERO ? null : [x0, y0, x1, y1];
+}
diff --git a/tests/FLOOR b/tests/FLOOR
index b3892d9..e41cd7a 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1680
+1685
diff --git a/tests/art/a2-1b-bool-carve.test.ts b/tests/art/a2-1b-bool-carve.test.ts
index 316a966..0f6789d 100644
--- a/tests/art/a2-1b-bool-carve.test.ts
+++ b/tests/art/a2-1b-bool-carve.test.ts
@@ -76,7 +76,7 @@ test("A2-1b carve: rect, ellipse and shape masks erase to never-painted pixels,
   const params = { cut: { type: "bool", default: false } };
   assert.equal(owners(v2([plate, { ...hole, when: { param: "cut", eq: true } }], { params })), owners(v2([plate])));
   assert.equal(owners(v2([plate, { ...hole, layer: "off" }], layers)), owners(v2([plate])));
-  assert.equal(owners(v2([plate, { ...hole, at: "canvas" }])), owners(v2([plate])));
+  assert.equal(owners(v2([plate, { ...hole, at: "canvas" }])), owners(v2([plate, { op: "carve", mask: { kind: "rect", x: 13, y: 13, w: 4, h: 4 } }])));
 });
 test("A2-1b budgets and v1 goldens: carve evaluations count toward SDF_MAX_EVALS, and moss-crate stays byte-identical", () => {
   const full = { op: "carve", mask: { kind: "shape", tree: { kind: "union", items: [circle(128, 128, 4), circle(120, 120, 3)] } } };
diff --git a/tests/art/a2-1d-sockets.test.ts b/tests/art/a2-1d-sockets.test.ts
new file mode 100644
index 0000000..3cd3bd3
--- /dev/null
+++ b/tests/art/a2-1d-sockets.test.ts
@@ -0,0 +1,83 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { bakeRecipe, bakeRecipeInspect, validateArtRecipe, type ArtRecipe } from "../../src/art/index.ts";
+const MOSS = JSON.parse(readFileSync(new URL("../../data/recipes/moss-crate@1.json", import.meta.url), "utf8")) as ArtRecipe;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6", SEED = 0, TILE = 32, STRIDE = 4, CLEAR = 0, W = 24, H = 28;
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+const same = (a: Uint8Array, b: Uint8Array): boolean => Buffer.from(a).equals(Buffer.from(b));
+const doc = (ops: readonly unknown[], extra: Record<string, unknown> = {}): Record<string, unknown> => ({ kind: "art-recipe", formatVersion: 2, id: "socket-test", version: 1, name: "Socket Test", size: { w: W, h: H }, foot: [12, 26], ops, ...extra });
+const rgbaOf = (d: unknown): Uint8Array => {
+  const b = bakeRecipe(d, undefined, SEED, TILE);
+  assert.equal(b.ok, true, JSON.stringify(b));
+  return b.ok ? b.baked.rgba : new Uint8Array(0);
+};
+const alphaAt = (rgba: Uint8Array, x: number, y: number): number => rgba[(y * W + x) * STRIDE + 3] ?? CLEAR;
+const RECT = { op: "rect", x: 0, y: 0, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 } };
+test("A2-1d bodyBase registers sockets and paints 0 pixels", () => {
+  const only = doc([{ op: "rect", x: 1, y: 1, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 }, when: { param: "show", eq: true } }], { bodyBase: "arbiter-v2b@1", params: { show: { type: "bool", default: false } } });
+  const rgba = rgbaOf(only);
+  assert.equal(rgba.every((v, i) => i % STRIDE !== 3 || v === CLEAR), true);
+  const plain = doc([RECT]);
+  const withBase = doc([RECT], { bodyBase: "arbiter-v2b@1" });
+  assert.equal(same(rgbaOf(plain), rgbaOf(withBase)), true);
+  const ins = bakeRecipeInspect(withBase, undefined, SEED, TILE);
+  assert.equal(ins.ok && same(ins.baked.rgba, rgbaOf(withBase)), true);
+});
+test("A2-1d at socket places shape and carve like the hand-placed equivalent", () => {
+  const shapeAt = doc([{ op: "shape", at: "hand_R", tree: { kind: "circle", c: [0, 0], r: 1.2 }, mat: "steel", light: "none", tone: "mid" }], { bodyBase: "arbiter-v2b@1" });
+  const shapeAbs = doc([{ op: "shape", tree: { kind: "circle", c: [17, 12], r: 1.2 }, mat: "steel", light: "none", tone: "mid" }], { bodyBase: "arbiter-v2b@1" });
+  assert.equal(same(rgbaOf(shapeAt), rgbaOf(shapeAbs)), true);
+  const eyes = doc([{ op: "put", at: "eyes", points: [[-3, 0], [-2, 0], [1, 0], [2, 0]], mat: "iron", tone: "dark" }], { bodyBase: "arbiter-v2b@1" });
+  const eyePx = rgbaOf(eyes);
+  for (const pt of [[9, 7], [10, 7], [13, 7], [14, 7]] as const) assert.equal(alphaAt(eyePx, pt[0], pt[1]) > CLEAR, true);
+  const fill = { op: "rect", x: 2, y: 2, w: 20, h: 22, mat: "crate", shade: { kind: "flat", step: 3 } };
+  const carveAt = doc([fill, { op: "carve", at: "chest", mask: { kind: "rect", x: -1, y: -1, w: 3, h: 3 } }], { bodyBase: "arbiter-v2b@1" });
+  const carveAbs = doc([fill, { op: "carve", mask: { kind: "rect", x: 11, y: 11, w: 3, h: 3 } }], { bodyBase: "arbiter-v2b@1" });
+  assert.equal(same(rgbaOf(carveAt), rgbaOf(carveAbs)), true);
+  const off = doc([{ op: "rect", at: "hand_R", dx: 1, dy: -2, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 } }], { bodyBase: "arbiter-v2b@1" });
+  const offAbs = doc([{ op: "rect", x: 18, y: 10, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 } }], { bodyBase: "arbiter-v2b@1" });
+  assert.equal(same(rgbaOf(off), rgbaOf(offAbs)), true);
+});
+test("A2-1d object anchors hit every anchor name on the canvas box and on a region", () => {
+  const anchors = ["topLeft", "topCenter", "topRight", "centerLeft", "center", "centerRight", "bottomLeft", "bottomCenter", "bottomRight", "foot"] as const;
+  const canvasPt: Record<string, readonly [number, number]> = { topLeft: [0, 0], topCenter: [11, 0], topRight: [23, 0], centerLeft: [0, 13], center: [11, 13], centerRight: [23, 13], bottomLeft: [0, 27], bottomCenter: [11, 27], bottomRight: [23, 27], foot: [12, 26] };
+  for (const a of anchors) {
+    const p = canvasPt[a] === undefined ? ([0, 0] as const) : canvasPt[a];
+    const got = doc([{ op: "put", at: { of: "canvas", anchor: a }, points: [[0, 0]], mat: "iron", step: 1 }]);
+    const want = doc([{ op: "put", points: [[p[0], p[1]]], mat: "iron", step: 1 }]);
+    assert.equal(same(rgbaOf(got), rgbaOf(want)), true, a);
+  }
+  const face: Record<string, readonly [number, number]> = { topLeft: [9, 6], topCenter: [11, 6], topRight: [14, 6], centerLeft: [9, 7], center: [11, 7], centerRight: [14, 7], bottomLeft: [9, 8], bottomCenter: [11, 8], bottomRight: [14, 8], foot: [11, 8] };
+  for (const a of anchors) {
+    const p = face[a] === undefined ? ([0, 0] as const) : face[a];
+    const got = doc([{ op: "put", at: { of: "face", anchor: a }, points: [[0, 0]], mat: "iron", step: 1 }], { bodyBase: "arbiter-v2b@1" });
+    const want = doc([{ op: "put", points: [[p[0], p[1]]], mat: "iron", step: 1 }], { bodyBase: "arbiter-v2b@1" });
+    assert.equal(same(rgbaOf(got), rgbaOf(want)), true, a);
+  }
+  const skull = doc([{ op: "ellipse", id: "skull", at: { of: "face", anchor: "center", dy: -1 }, rx: 4, ry: 3.5, mat: "skin", tone: "light", shade: { kind: "flat" } }, { op: "rect", at: { of: "skull", anchor: "topCenter" }, x: -4, y: -1, w: 9, h: 3, mat: "hair", tone: "dark", shade: { kind: "flat" } }], { bodyBase: "arbiter-v2b@1" });
+  assert.equal(bakeRecipe(skull, undefined, SEED, TILE).ok, true);
+});
+test("A2-1d unknown socket, unknown target, and empty earlier op are refused", () => {
+  const unknown = doc([{ op: "put", at: "no_such_socket", points: [[0, 0]], mat: "iron", step: 1 }], { bodyBase: "arbiter-v2b@1" });
+  const u = bakeRecipe(unknown, undefined, SEED, TILE);
+  assert.equal(!u.ok && u.code === "recipeInvalid" && u.reason === "unknown anchor target \"no_such_socket\"", true, JSON.stringify(u));
+  const v = validateArtRecipe(unknown);
+  assert.equal(!v.ok && v.reason === "unknown anchor target \"no_such_socket\"", true);
+  const empty = doc([{ op: "rect", id: "gone", x: 2, y: 2, w: 2, h: 2, mat: "crate", shade: { kind: "flat", step: 2 }, when: { param: "show", eq: true } }, { op: "put", at: { of: "gone", anchor: "center" }, points: [[0, 0]], mat: "iron", step: 1 }], { params: { show: { type: "bool", default: false } } });
+  const e = bakeRecipe(empty, undefined, SEED, TILE);
+  assert.equal(!e.ok && e.code === "recipeInvalid" && e.reason === "anchorEmpty \"gone\"", true, JSON.stringify(e));
+});
+test("A2-1d inspect rgba matches bake rgba, and v1 moss-crate golden stays", () => {
+  const rich = doc([{ op: "shape", id: "body", tree: { kind: "circle", c: [12, 14], r: 6 }, mat: "skin", light: "none", tone: "mid" }, { op: "carve", at: "chest", mask: { kind: "rect", x: -1, y: -1, w: 2, h: 2 } }, { op: "rect", at: "hand_L", w: 2, h: 2, mat: "leather", shade: { kind: "flat", step: 2 } }], { bodyBase: "arbiter-v2b@1", finish: { selout: true, ao: { radius: 1 }, outline: "tinted" } });
+  const b = bakeRecipe(rich, undefined, SEED, TILE);
+  const ins = bakeRecipeInspect(rich, undefined, SEED, TILE);
+  assert.equal(b.ok && ins.ok && same(b.baked.rgba, ins.baked.rgba), true, JSON.stringify(b.ok ? "ok" : b));
+  const moss = bakeRecipe(MOSS, undefined, SEED, TILE);
+  assert.equal(moss.ok && sha(moss.baked.rgba) === MOSS_SHA, true);
+  const over = doc([{ op: "rect", x: 1, y: 1, w: 1, h: 1, mat: "crate", shade: { kind: "flat", step: 1 } }], { sockets: { hand_R: [3, 4] }, bodyBase: "arbiter-v2b@1" });
+  const moved = { ...over, ops: [{ op: "put", at: "hand_R", points: [[0, 0]], mat: "iron", step: 1 }] };
+  const abs = doc([{ op: "put", points: [[3, 4]], mat: "iron", step: 1 }]);
+  assert.equal(same(rgbaOf(moved), rgbaOf(abs)), true);
+});
diff --git a/tests/recipe-parity.test.ts b/tests/recipe-parity.test.ts
index 1cb9879..e5fadfe 100644
--- a/tests/recipe-parity.test.ts
+++ b/tests/recipe-parity.test.ts
@@ -36,6 +36,10 @@ test("DSK-v2 parity: v2 documents are read, v1 stays frozen, and A2-1a bakes val
   assert.equal(v2.length >= 12, true);
   for (const c of v2) {
     const b = bakeRecipe(c.doc, undefined, 0, 32);
+    if (c.name === "v2 hidden layer valid") {
+      assert.equal(!b.ok && b.code === "recipeInvalid" && b.reason === 'anchorEmpty "head"', true, c.name);
+      continue;
+    }
     assert.equal(b.ok, true, c.name);
   }
   const moss = CASES[0];
```
