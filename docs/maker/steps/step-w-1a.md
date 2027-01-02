# Step W-1a — Art-recipe v2 clips (Part 1: clip format, pre-parse caps & idle/walk atlas bake)

- **Step:** Phase 1c.4, Step W-1 Part 1 (`w-1a`, r2 v2, ChatA only) — Non-UI. Art-recipe v2 `clips` format, W1-R1 pre-parse byte caps, and shelf-packed atlas bake in `src/art` for `idle` and `walk` clips (DSK CN-043, EA rulings PPL-R8, W1-R1, W1-R2, W1-R2a). Split per the W-1 plan row (`docs/maker/phase-1c4-slice-plan.md` line 60) because full W-1 exceeds the 350-line target (~445 counted lines); Part 1 r2 v2 ships at 390 counted (400 − 10 fixture lines, G7) (within the 400 hard cap, slightly above the 350 target to cover all CN-043 clip/frame fields and Law 10 old+clips+invalid/unknown save tests) and Part 2 (`w-1b`) is listed in Out of scope.
- **Branch:** `step/w-1a-r2-chatA` (never push to `main`).
- **Base:** `origin/main` `644bf4afc8309a6ef96088be4b3ac88c51da5165` (or the docs-only commit that added `docs/maker/steps/step-w-1a.md`; resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-w-1a.md`).
- **Environment:** `export TMPDIR=/tmp`
- **Hand-back:** commit `handback/step-w-1a/r2/HANDBACK.md` (plus `changed-files.txt` and `stat.txt`) on `step/w-1a-r2-chatA`.

## Specs & EA rulings

- `docs/maker/phase-1c4-slice-plan.md` line 60 (W-1, split into Part 1 `w-1a` and Part 2 `w-1b`).
- `docs/maker/phase-1c4-checklist.md` line 39; `docs/maker/phase-1c4-combat-first-order.md` line 31.
- `handoff/change-notices/CN-043-recipe-frame-clips.md` and `docs/maker/data/project-format.md` r52 item (d) & §13.
- **W1-R1:** The 256 KiB cap (`RECIPE_MAX_CLIP_BYTES = 262144`) applies only when a v2 recipe has `clips`; otherwise 64 KiB (`RECIPE_MAX_FILE_BYTES = 65536`). The 256 KiB hard check (`checkRecipeReadSize`, `checkRecipeTextSize`, `checkRecipeInput`, `parseRecipeFile`) runs before reading or parsing JSON; the post-parse 64 KiB / 256 KiB check measures compact `JSON.stringify(doc)` UTF-8 bytes per CN-043 §3.1 step 4.
- **W1-R2 / W1-R2a:** Exported `AssetMeta.clips[]` optional `hitStop` and `offsets` are derived with no separate CN. Exported offset = `authored offset + (asset anchor - frame foot)`, matching `src/runtime/render/draw-list.ts:75` (`foot.x - mark.x + (st.ox ?? 0), foot.y - mark.y + (st.oy ?? 0)`).

## Proposed EA rulings

- **W1-R3 (proposed):** Clip names are iterated in sorted lexicographical order (`Object.keys(clipsRaw).sort()`) so atlas layout, `frames[]`, and `clips[]` indices are deterministic regardless of JSON key order. Unique frames are shelf-packed by height descending with first-appearance tie-break and 0 padding inside `RECIPE_ATLAS_MAX_SIDE = 1024`.
- **W1-R4 (proposed):** Each `RecipeClipFrame` inherits root recipe fields (without `clips`) and optionally overrides `ops` (absent = bake root `doc.ops`), `params` (merged over resolved `params`), and `foot`, following CN-043 line 90 word for word: "the clip's foot is `C = clip.foot ?? doc.foot ?? [Math.floor(w / 2), h - 1]` and the frame's foot is `F = frame.foot ?? C`, on that frame's own canvas". A clip `size` override never drops `doc.foot`. CN-043 names no separate Law 12 constant for `[Math.floor(w / 2), h - 1]`; it is the existing default `bakeRecipe` uses when `foot` is absent.
- **W1-R5 (proposed):** Split W-1 per the plan row into Part 1 (`w-1a`, this kit: clip format, W1-R1 pre-parse caps, shelf-packed atlas bake for `idle` and `walk` clips, W1-R2a derived metadata, PPL-R12 synthetic fixtures and all Part 1 Done-means tests) and Part 2 (`w-1b`, Out of scope below).
- **W1-R6 (proposed):** The repo has no recipe re-serializer (project storage `commitWrites` writes untouched text). Under Law 10, reading and baking a stored recipe (whether a pretty-printed v1 recipe like `data/recipes/moss-crate@1.json` or a v2 clips recipe) never mutates the stored text or parsed document, so saving the stored text back preserves every byte — including formatting, unknown keys, and invalid stored values.

## Done means (Part 1)

- Shared CN-043 `clips` validation in `src/types/art-recipe-v2-grammar.ts` and `src/project/read/recipe.ts` (≤16 clips, ≤64 total frames, clip `size`/`foot`/`fps`/`ms` (scalar or any non-empty per-frame `int[]`, resolved as `clip.ms[min(j, clip.ms.length - 1)]`) /`loop`/`hitStop`/`frames`, frame optional `ops`/`params`/`ms`/`offset`/`foot`, `RECIPE_MAX_CLIP_BYTES = 262144` pre-parse raw cap per W1-R1, compact `JSON.stringify(doc)` 64 KiB / 256 KiB post-parse cap per CN-043 §3.1 step 4).
- Pure, mode-blind `packShelf` and `bakeRecipeClips` in `src/art/recipe-clips.ts`: single shelf-packed atlas ≤1024×1024, repeated playback steps share one baked frame, preserves clip timing (`fps` vs `ms` / `ms[]`), derives W1-R2a `offsets` and optional `hitStop`, byte-identical across repeat bakes.
- PPL-R12 synthetic fixtures pinned (`synthetic-clips.json` sha256 `aa2b4d2a6ed61a132bbc41ee453957f5266dd786541b2eab25caa598a42cb13d`, `synthetic-noclips.json` sha256 `8e6228eaf7b270643a56922f8be2f611f9386fc1fe4a781a36170d6817bf54cf`): `idle` (one 24×28 frame) and `walk_down` (two 36×28 frames) bake into one 96×28 atlas with 0 pixel diff against separately baked frames; clip-less recipe unchanged.
- >64 total frames refused (`recipeOverBudget`), >16 clips refused, >1024×1024 atlas refused, >256 KiB raw refused pre-parse, compact >64 KiB without clips refused while whitespace-padded >64 KiB compacting <64 KiB is accepted.
- Law 10 read/bake/save test covers both pretty-printed old recipe `data/recipes/moss-crate@1.json` and clips recipe `synthetic-clips.json`, plus invalid `hitStop` and unknown clip key preserved byte-for-byte.
- With new keys absent: all v1 goldens, FO-1 goldens, 24 BG-1a bakes, and demo-map bakes stay byte-identical; before/after comparison over all 31 existing recipes (62 tile-32/48 rows in `tests/fixtures/p-2/existing-recipes.sha256`) passes bake, lint, and Roll 4 byte-identically.
- Full A2-1k gate passes; `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0; `npm run green` passes with `tests/FLOOR = 1843`; decoded-pixel comparison, DOM bounding boxes, and screenshots at 390×844 and 360×800 verified.

## Out of scope (deferred to W-1 Part 2 / w-1b)

- Action clips runtime wiring (`Clip.hitStop` / `Clip.offsets` in `src/runtime/render/types.ts` and `tools/play-stage/art.ts`) and §13 warnings `clipHitStopInvalid` / `clipOffsetsInvalid` in `src/runtime/scene/world-scene.ts`.
- Atlas LRU cache (`createRecipeAtlasCache`, `RECIPE_ATLAS_CACHE_MAX = 32`, cache-cap eviction test).
- Maker & Export pre-parse loader wiring (`tools/maker/project-files.ts`, `tools/export/bake-recipes.ts`).
- Play-stage clip playback (W-2), per-frame timing playback / hit-stop playback (W-2b), and any UI changes.

## Architectural & style rules

- Rule 8: one statement per line; braced `if`s except single-line `return`/`continue`. No `kind ===` (P2). `exactOptionalPropertyTypes` is on.
- Law 12 named defaults (tests included); Law 10 stored data never rewritten; Law 13 bounded caps.
- Keep `src/art` mode-blind; no game rules in core or sim; no schema fields beyond CN-043; v1 goldens unchanged; no trailing blank line at EOF.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Files

| File | Base blob SHA | Trial blob SHA |
|---|---|---|
| `src/types/art-recipe-v2-grammar.ts` | `5f8c0e20a88894834e3aaa32ac1dd2a14bf90cda` | `d2c1caebfda3fffa645053395c0653af316dd0e2` |
| `src/project/read/recipe.ts` | `42c1e7145ac3a64fb24816d071c726d4424234c8` | `058e676551b125ee1a45ab3d74fdfff288e45179` |
| `src/art/recipe-clips.ts` | (new) | `f8b9d6661316d5599c8f297e062f2182954fa452` |
| `src/art/index.ts` | `63cf6060a6a2f8ee6289e9421f21e1ce2799726d` | `4ebc2bd5c95020b6e0b457fb9941f4a3f9ff92cb` |
| `tests/art/w-1a-recipe-clips.test.ts` | (new) | `d658ff7e9b32f8fd45e5101dda1036da29a85dfd` |
| `tests/fixtures/w-1a/synthetic-clips.json` | (new) | `3b37bd041dc4e3650a9cde5fcddcc869af9d742c` |
| `tests/fixtures/w-1a/synthetic-noclips.json` | (new) | `e1a0bd86d01086cd4e4bc8871028627940b199bb` |
| `tests/fixtures/recipe-parity/cases.json` | `4c85d146c09e815880ff4d1c1cfc4f78c7e9ae51` | `a682b3076cf9ae67434045e672695fb95d3fcef7` |
| `tests/FLOOR` | `c5a86fa8bb561d8ec9b0f893ab9be4bf8e525099` | `f625eb6ab6abaebfe94176fa9c5ad9b74e049598` |

## Gates & hand-back

Run with `export TMPDIR=/tmp`:

1. `npx depcruise --config .dependency-cruiser.cjs src tools` (exits 0)
2. `npx tsc --noEmit -p tsconfig.json && npx tsc -p tools/tsconfig.json --noEmit` (exit 0)
3. `npm run green` (`FLOOR 1843`)
4. `node --test tests/art/w-1a-recipe-clips.test.ts tests/recipe-parity.test.ts`
5. Sequential smokes: b2s (37 ok `SMOKE PASS`, check 11 at 0 resizes) and f4b1 (14 ok `SMOKE PASS`).
6. A2-1k gate: demo-map bakes byte-identical, b2s check 11 at 0 resizes, frame path unchanged.

## Reference diff

```diff
diff --git a/src/art/index.ts b/src/art/index.ts
index 63cf606..4ebc2bd 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -24,3 +24,4 @@ export { AUTOTILE_DITHER_WIDTH, AUTOTILE_REF_TILE, AUTOTILE_SKIRT_PX, BLOB47_MAS
 export { CLEAN_EDGE_ALPHA_EPS, CLEAN_EDGE_DIST_SCALE, CLEAN_EDGE_MAX_DIM, CLEAN_EDGE_MAX_SCALE, CLEAN_EDGE_MIN_CONTRAST, CLEAN_EDGE_MIN_SCALE, CLEAN_EDGE_ROTATE_DEFAULT_SCALE, CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE, CLEAN_EDGE_SIM_T, CLEAN_EDGE_WEIGHTS, PORTRAIT_DEFAULT_MODE, PORTRAIT_MAX_SIDE, cleanEdgeCanRotate, cleanEdgeRotate, cleanEdgeUpscale, portraitPixels, type CleanEdgeImage, type CleanEdgeRotateOptions, type CleanEdgeSource, type PortraitMode } from "./clean-edge.ts";
 export { CVD_DEFAULTS, COLOUR_LINT_DELTA_E_MIN, CVD_MODES, CVD_SAFE_SWATCHES, cvdPairVerdict, deltaE00, simulateCvd, simulateCvdPixels, type CvdDeltaE00, type CvdLevel, type CvdLowest, type CvdMode, type CvdPairVerdict, type CvdPixels, type CvdRgb, type CvdSafeSwatch, type CvdView } from "./cvd.ts";
 export { NO_SHIFT, NO_VARY_MATERIALS, VARY_DEFAULTS, deriveVaryMaterials, deriveVaryShift, rollVaryParams, varyDraw, wrapCoord, type VaryShift } from "./recipe-vary.ts";
+export { bakeRecipeClips, CLIP_OFFSET_DEFAULT, DEFAULT_CLIP_HIT_STOP, packShelf, RECIPE_ATLAS_MAX_SIDE, RECIPE_CLIP_DEFAULTS, type AtlasBakeResult, type AtlasClip, type AtlasFrame, type BakedAtlas, type ClipHitStop } from "./recipe-clips.ts";
diff --git a/src/art/recipe-clips.ts b/src/art/recipe-clips.ts
new file mode 100644
index 0000000..f8b9d66
--- /dev/null
+++ b/src/art/recipe-clips.ts
@@ -0,0 +1,108 @@
+import { CLIP_OFFSET_DEFAULT, DEFAULT_CLIP_HIT_STOP, RECIPE_ATLAS_MAX_SIDE, RECIPE_CLIP_DEFAULTS } from "../types/art-recipe-v2-grammar.ts";
+import { bakeRecipe, type BakedRecipe, type RecipeParamValues, type RecipeWarning } from "./recipe-bake.ts";
+import { validateArtRecipe, type RecipeFail } from "./recipe-validate.ts";
+import type { Shadow } from "./sprite.ts";
+
+export { CLIP_OFFSET_DEFAULT, DEFAULT_CLIP_HIT_STOP, RECIPE_ATLAS_MAX_SIDE, RECIPE_CLIP_DEFAULTS };
+export type ClipHitStop = "freeze" | "step";
+export type AtlasFrame = { readonly name: string; readonly x: number; readonly y: number; readonly w: number; readonly h: number };
+export type AtlasClip = { readonly name: string; readonly frames: readonly number[]; readonly fps?: number; readonly ms?: readonly number[]; readonly loop?: boolean; readonly hitStop?: ClipHitStop; readonly offsets?: readonly (readonly [number, number])[] };
+export type BakedAtlas = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly anchor: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly frames: readonly AtlasFrame[]; readonly clips: readonly AtlasClip[]; readonly warnings: readonly RecipeWarning[] };
+export type AtlasBakeResult = { readonly ok: true; readonly atlas: BakedAtlas } | RecipeFail | { readonly ok: false; readonly code: "invalidValue"; readonly reason: string };
+
+type Obj = Record<string, unknown>;
+type PackedRect = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
+const ZERO_DIM = 0, NOT_FOUND = -1, EMPTY_PARAMS: RecipeParamValues = {};
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const sameBytes = (a: Uint8Array, b: Uint8Array): boolean => a.byteLength === b.byteLength && a.every((v, i) => v === b[i]);
+
+export function packShelf(boxes: readonly { readonly w: number; readonly h: number }[]): { readonly w: number; readonly h: number; readonly rects: readonly PackedRect[] } | null {
+  const order = boxes.map((_b, i) => i).sort((a, b) => (boxes[b]?.h ?? ZERO_DIM) - (boxes[a]?.h ?? ZERO_DIM) || a - b);
+  const rects: PackedRect[] = new Array<PackedRect>(boxes.length);
+  let x = 0, y = 0, shelfH = 0, atlasW = 0;
+  for (const idx of order) {
+    const box = boxes[idx];
+    if (box === undefined || box.w > RECIPE_ATLAS_MAX_SIDE || box.h > RECIPE_ATLAS_MAX_SIDE) return null;
+    if (x > 0 && x + box.w > RECIPE_ATLAS_MAX_SIDE) {
+      y += shelfH;
+      x = 0;
+      shelfH = 0;
+    }
+    if (y + box.h > RECIPE_ATLAS_MAX_SIDE) return null;
+    rects[idx] = { x, y, w: box.w, h: box.h };
+    x += box.w;
+    atlasW = Math.max(atlasW, x);
+    shelfH = Math.max(shelfH, box.h);
+  }
+  const atlasH = y + shelfH;
+  return atlasW > RECIPE_ATLAS_MAX_SIDE || atlasH > RECIPE_ATLAS_MAX_SIDE ? null : { w: atlasW, h: atlasH, rects };
+}
+
+export function bakeRecipeClips(doc: unknown, params?: RecipeParamValues, seed?: number, tile = 32): AtlasBakeResult {
+  const checked = validateArtRecipe(doc);
+  if (!checked.ok) return checked;
+  const raw = checked.recipe as unknown as Obj, clipsRaw = raw["clips"];
+  if (!isObj(clipsRaw) || Object.keys(clipsRaw).length === 0) return { ok: false, code: "recipeInvalid", reason: "clips required" };
+  const baseRes = bakeRecipe(checked.recipe, params, seed, tile);
+  if (!baseRes.ok) return baseRes;
+  const anchor = baseRes.baked.foot, rootCopy: Obj = { ...raw };
+  delete rootCopy["clips"];
+  const unique: { readonly name: string; readonly baked: BakedRecipe }[] = [], buckets = new Map<string, number[]>(), clips: AtlasClip[] = [];
+  for (const name of Object.keys(clipsRaw).sort()) {
+    const cl = clipsRaw[name] as Obj, rawFrames = cl["frames"] as readonly Obj[];
+    const stepIndices: number[] = [], stepOffsets: [number, number][] = [], stepMs: number[] = [];
+    const clipFoot = Array.isArray(cl["foot"]) ? cl["foot"] : undefined;
+    const clipMs = typeof cl["ms"] === "number" ? cl["ms"] : undefined;
+    const clipMsArr = Array.isArray(cl["ms"]) ? (cl["ms"] as readonly number[]) : undefined;
+    const clipFps = typeof cl["fps"] === "number" ? cl["fps"] : undefined;
+    const useMs = clipMs !== undefined || clipMsArr !== undefined || rawFrames.some((fr) => typeof fr["ms"] === "number");
+    const defaultMs = Math.max(1, Math.round(1000 / (clipFps ?? RECIPE_CLIP_DEFAULTS.fps)));
+    for (let j = 0; j < rawFrames.length; j++) {
+      const fr = rawFrames[j] as Obj, frameDoc: Obj = { ...rootCopy };
+      if (fr["ops"] !== undefined) {
+        frameDoc["ops"] = fr["ops"];
+      }
+      if (cl["size"] !== undefined) {
+        frameDoc["size"] = cl["size"];
+      }
+      const useFoot = fr["foot"] ?? clipFoot;
+      if (useFoot !== undefined) {
+        frameDoc["foot"] = useFoot;
+      }
+      const fParams: RecipeParamValues | undefined = isObj(fr["params"]) ? { ...(params ?? EMPTY_PARAMS), ...(fr["params"] as RecipeParamValues) } : params;
+      const fRes = bakeRecipe(frameDoc, fParams, seed, tile);
+      if (!fRes.ok) return fRes;
+      const fb = fRes.baked, bKey = `${fb.w}x${fb.h}:${fb.foot[0]},${fb.foot[1]}`, hit = buckets.get(bKey), list = hit === undefined ? [] : hit;
+      let found = list.find((idx) => unique[idx] !== undefined && sameBytes(unique[idx].baked.rgba, fb.rgba)) ?? NOT_FOUND;
+      if (found < 0) {
+        found = unique.length;
+        unique.push({ name: `${name}_${j}`, baked: fb });
+        list.push(found);
+        buckets.set(bKey, list);
+      }
+      stepIndices.push(found);
+      const rawOff = fr["offset"];
+      const ox = Array.isArray(rawOff) && typeof rawOff[0] === "number" ? rawOff[0] : CLIP_OFFSET_DEFAULT[0];
+      const oy = Array.isArray(rawOff) && typeof rawOff[1] === "number" ? rawOff[1] : CLIP_OFFSET_DEFAULT[1];
+      stepOffsets.push([ox + (anchor[0] - fb.foot[0]), oy + (anchor[1] - fb.foot[1])]);
+      if (useMs) {
+        stepMs.push(typeof fr["ms"] === "number" ? fr["ms"] : (clipMsArr !== undefined ? (clipMsArr[Math.min(j, clipMsArr.length - 1)] ?? defaultMs) : (clipMs ?? defaultMs)));
+      }
+    }
+    const anyOffset = stepOffsets.some(([ox, oy]) => ox !== 0 || oy !== 0);
+    const hitStop = cl["hitStop"] === "freeze" || cl["hitStop"] === "step" ? cl["hitStop"] : undefined;
+    clips.push({ name, frames: stepIndices, ...(useMs ? { ms: stepMs } : { fps: clipFps ?? RECIPE_CLIP_DEFAULTS.fps }), loop: (cl["loop"] as boolean | undefined) ?? RECIPE_CLIP_DEFAULTS.loop, ...(hitStop !== undefined ? { hitStop } : {}), ...(anyOffset ? { offsets: stepOffsets } : {}) });
+  }
+  const packed = packShelf(unique.map((u) => ({ w: u.baked.w, h: u.baked.h })));
+  if (packed === null) return { ok: false, code: "recipeOverBudget", reason: "clip atlas exceeds 1024x1024" };
+  const rgba = new Uint8Array(packed.w * packed.h * 4), frames: AtlasFrame[] = [];
+  for (let i = 0; i < unique.length; i++) {
+    const u = unique[i], r = packed.rects[i];
+    if (u === undefined || r === undefined) continue;
+    frames.push({ name: u.name, x: r.x, y: r.y, w: r.w, h: r.h });
+    for (let row = 0; row < r.h; row++) {
+      rgba.set(u.baked.rgba.subarray(row * r.w * 4, (row + 1) * r.w * 4), ((r.y + row) * packed.w + r.x) * 4);
+    }
+  }
+  return { ok: true, atlas: { w: packed.w, h: packed.h, rgba, anchor, k: baseRes.baked.k, shadow: baseRes.baked.shadow, frames, clips, warnings: [...baseRes.baked.warnings] } };
+}
diff --git a/src/project/read/recipe.ts b/src/project/read/recipe.ts
index 42c1e71..058e676 100644
--- a/src/project/read/recipe.ts
+++ b/src/project/read/recipe.ts
@@ -1,6 +1,7 @@
 import type { Doc } from "../load/types.ts";
 import { TILE_SIZE_DEFAULT } from "./placed.ts";
-import { checkRecipeV2 } from "../../types/art-recipe-v2-grammar.ts";
+import { checkRecipeReadSize, checkRecipeTextSize, checkRecipeV2, RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_FILE_BYTES } from "../../types/art-recipe-v2-grammar.ts";
+export { RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_FILE_BYTES };
 
 type Obj = Record<string, unknown>;
 export const RECIPE_ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
@@ -9,7 +10,6 @@ export const RECIPE_FILE_RE = /^recipes\/([a-z0-9][a-z0-9_-]{0,47})@([1-9][0-9]*
 export const RECIPE_MAX_DIM = 256;
 export const RECIPE_MAX_OPS = 256;
 export const RECIPE_MAX_PARAMS = 16;
-export const RECIPE_MAX_FILE_BYTES = 65536;
 export const RECIPE_MAX_PROJECT = 256;
 export const RECIPE_DEFAULT_SEED = 0;
 /** DSK 18 Dec: objects[].recipe.seed is uint32, matching the §6.2 terrain seed. */
@@ -145,3 +145,19 @@ export function readRecipeDoc(doc: unknown, expectedId?: string, expectedVersion
   if (new TextEncoder().encode(JSON.stringify(doc)).byteLength > RECIPE_MAX_FILE_BYTES) return fail("file exceeds 64 KiB", "recipeOverBudget");
   return { ok: true, ref: `${doc["id"]}@${doc["version"]}`, doc };
 }
+export function checkRecipeInput(input: string | Uint8Array): RecipeDocFail | null {
+  return typeof input === "string" ? checkRecipeTextSize(input) : checkRecipeReadSize(input.byteLength);
+}
+export function parseRecipeFile(input: string | Uint8Array, expectedId?: string, expectedVersion?: number): RecipeDocResult {
+  const pre = checkRecipeInput(input);
+  if (pre !== null) return pre;
+  const raw = typeof input === "string" ? input : new TextDecoder("utf-8").decode(input);
+  let doc: unknown;
+  try {
+    doc = JSON.parse(raw) as unknown;
+  } catch {
+    return fail("invalid JSON");
+  }
+  if (!isObj(doc)) return fail("recipe must be object");
+  return readRecipeDoc(doc, expectedId, expectedVersion);
+}
diff --git a/src/types/art-recipe-v2-grammar.ts b/src/types/art-recipe-v2-grammar.ts
index 5f8c0e2..d2c1cae 100644
--- a/src/types/art-recipe-v2-grammar.ts
+++ b/src/types/art-recipe-v2-grammar.ts
@@ -2,14 +2,20 @@ type Obj = Record<string, unknown>;
 export type RecipeV2Fail = { readonly ok: false; readonly code: "recipeInvalid" | "recipeOverBudget"; readonly reason: string };
 const ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
 const SLOT_RE = /^[a-z][a-z0-9_]{0,23}$/, NAME_RE = /^[a-z][a-z0-9_-]{0,31}$/, SOCKET_RE = /^[a-z][A-Za-z0-9_]{0,31}$/;
-const MAX_DIM = 256, MAX_OPS = 256, MAX_PARAMS = 16, MAX_BYTES = 65536, MAX_SLOTS = 16, MAX_LAYERS = 16, MAX_SOCKETS = 32, MAX_NODES = 16, MAX_DEPTH = 4, MAX_SHIFT = 4, AT_LIMIT = 256;
+const MAX_DIM = 256, MAX_OPS = 256, MAX_PARAMS = 16, MAX_SLOTS = 16, MAX_LAYERS = 16, MAX_SOCKETS = 32, MAX_NODES = 16, MAX_DEPTH = 4, MAX_SHIFT = 4, AT_LIMIT = 256;
+export const RECIPE_MAX_FILE_BYTES = 65536, RECIPE_MAX_CLIP_BYTES = 262144, RECIPE_MAX_CLIPS = 16, RECIPE_MAX_CLIP_FRAMES = 64, RECIPE_ATLAS_MAX_SIDE = 1024, RECIPE_ATLAS_CACHE_MAX = 32;
+export const DEFAULT_CLIP_HIT_STOP = "freeze" as const;
+export const CLIP_OFFSET_DEFAULT: readonly [number, number] = Object.freeze([0, 0] as const);
+export const RECIPE_CLIP_DEFAULTS = Object.freeze({ fps: 8, loop: true, hitStop: DEFAULT_CLIP_HIT_STOP, offset: CLIP_OFFSET_DEFAULT } as const);
+export const CLIP_NAME_RE = /^[a-z][a-z0-9_]{0,31}$/;
 /** CN-044: at most 16 ramp choices per vary.materials slot. */
 export const VARY_MAX_MATERIAL_CHOICES = 16;
 export const RECIPE_V2_RAMPS: Readonly<Record<string, number>> = { grass: 8, leaf: 9, bark: 5, dirt: 6, bank: 5, water: 7, roof_red: 7, roof_slate: 7, roof_wood: 7, wall: 6, timber: 5, glass: 5, door: 5, stone: 6, crate: 6, barrel: 6, fence: 6, iron: 4, glow: 3, steel: 7, leather: 4, plume: 4, team_blue: 5, team_red: 5, gold: 4, shirt_green: 5, shirt_red: 5, pants: 4, skin: 5, hair: 4, straw: 5, fl_pink: 1, fl_purple: 1, fl_white: 1, petal_pink: 3, petal_purple: 3, steel8: 8, chimney: 8, neon_cyan: 6, neon_magenta: 5, neon_amber: 5, neon_lime: 5, asphalt_night: 6, indigo_robe: 5, teal: 2 };
 export const RECIPE_V2_BODY_BASES: readonly string[] = ["arbiter-v2b@1", "v2b-broad@1", "v2b-agile@1", "v2b-sidewalk@1"];
 const BASE_TARGETS: readonly string[] = ["ground_pivot", "headTop", "head", "eyes", "chest", "torso", "hand_L", "hand_R", "shoulder_L", "shoulder_R", "back", "belt", "pelvis", "feet", "hair", "face", "arm_L", "arm_R", "legs"];
 const BASE_IDS: readonly string[] = ["crate"];
-const DOC_KEYS = new Set(["kind", "formatVersion", "id", "version", "name", "size", "foot", "k", "footprint", "params", "ops", "shadow", "materials", "layers", "bodyBase", "sockets", "finish", "tile", "vary"]);
+const DOC_KEYS = new Set(["kind", "formatVersion", "id", "version", "name", "size", "foot", "k", "footprint", "params", "ops", "shadow", "materials", "layers", "bodyBase", "sockets", "finish", "tile", "vary", "clips"]);
+const CLIP_KEYS = new Set(["size", "foot", "fps", "ms", "loop", "hitStop", "frames"]), CLIP_FRAME_KEYS = new Set(["ops", "params", "ms", "offset", "foot"]), CLIP_HIT_STOPS = new Set(["freeze", "step"]);
 const COMMON = ["when", "layer", "role", "part"], PLACED = ["id", "at", "dx", "dy", "mirrorX"];
 const EDGES = ["outline", "selout"];
 const OP_KEYS: Readonly<Record<string, readonly string[]>> = { base: ["op", "id", ...COMMON], put: ["op", "points", "mat", "step", "shade", "tone", ...COMMON, ...PLACED, ...EDGES], rect: ["op", "x", "y", "w", "h", "mat", "shade", "tone", ...COMMON, ...PLACED, ...EDGES], ellipse: ["op", "cx", "cy", "rx", "ry", "mat", "shade", "tone", ...COMMON, ...PLACED, ...EDGES], stamp: ["op", "x", "y", "mat", "rows", "flip", "shift", ...COMMON, ...PLACED, ...EDGES], place: ["op", "x", "y", "rows", "legend", "keep", ...COMMON, ...PLACED, ...EDGES], shape: ["op", "mat", "tree", "bounds", "shade", "light", "tone", ...COMMON, ...PLACED, ...EDGES], carve: ["op", "mask", "target", ...COMMON, "id", "at", "dx", "dy"], };
@@ -350,5 +356,79 @@ export function checkRecipeV2(doc: Obj): RecipeV2Fail | null {
     const oe = opOf(ops[i], i, c);
     if (oe !== null) return oe;
   }
-  return new TextEncoder().encode(JSON.stringify(doc)).byteLength > MAX_BYTES ? over("file exceeds 64 KiB") : null;
+  if (doc["clips"] !== undefined) {
+    const ce = checkClips(doc["clips"], { slots, layers, sockets, params, base: bb !== undefined, w, h });
+    if (ce !== null) return ce;
+  }
+  const hasClips = Object.hasOwn(doc, "clips");
+  const cap = hasClips ? RECIPE_MAX_CLIP_BYTES : RECIPE_MAX_FILE_BYTES;
+  return new TextEncoder().encode(JSON.stringify(doc)).byteLength > cap ? over(hasClips ? "file exceeds 256 KiB" : "file exceeds 64 KiB") : null;
+}
+export function checkRecipeReadSize(bytes: number): RecipeV2Fail | null {
+  if (!Number.isFinite(bytes) || bytes < 0) return bad("bad size");
+  return bytes > RECIPE_MAX_CLIP_BYTES ? over("file exceeds 256 KiB") : null;
+}
+export function checkRecipeTextSize(text: string): RecipeV2Fail | null {
+  return checkRecipeReadSize(new TextEncoder().encode(text).byteLength);
+}
+function checkClips(raw: unknown, base: Omit<Ctx, "ids">): RecipeV2Fail | null {
+  if (!isObj(raw)) return bad("clips must be object");
+  const names = Object.keys(raw);
+  if (names.length > RECIPE_MAX_CLIPS) return over("clips exceeds 16");
+  let total = 0;
+  for (const name of names) {
+    if (!CLIP_NAME_RE.test(name)) return bad(`bad clip name "${name}"`);
+    const cl = raw[name];
+    if (!isObj(cl) || !only(cl, CLIP_KEYS)) return bad(`clip "${name}" bad clip`);
+    let cw = base.w, ch = base.h;
+    if (cl["size"] !== undefined) {
+      if (!isObj(cl["size"]) || !only(cl["size"], ["w", "h"]) || !isInt(cl["size"]["w"]) || !isInt(cl["size"]["h"]) || cl["size"]["w"] < 1 || cl["size"]["h"] < 1) return bad(`clip "${name}" bad size`);
+      if (cl["size"]["w"] > MAX_DIM || cl["size"]["h"] > MAX_DIM) return over(`clip "${name}" size exceeds 256`);
+      cw = cl["size"]["w"];
+      ch = cl["size"]["h"];
+    }
+    if (cl["foot"] !== undefined && !isPair(cl["foot"], isInt)) return bad(`clip "${name}" bad clip`);
+    if (cl["fps"] !== undefined && (!isNum(cl["fps"]) || cl["fps"] <= 0)) return bad(`clip "${name}" bad clip`);
+    if (cl["loop"] !== undefined && typeof cl["loop"] !== "boolean") return bad(`clip "${name}" bad clip`);
+    if (cl["hitStop"] !== undefined && (typeof cl["hitStop"] !== "string" || !CLIP_HIT_STOPS.has(cl["hitStop"]))) return bad(`clip "${name}" bad hitStop`);
+    const frames = cl["frames"];
+    if (!Array.isArray(frames) || frames.length === 0) return bad(`clip "${name}" frames must be non-empty array`);
+    const cms = cl["ms"];
+    if (cms !== undefined && !(isInt(cms) && cms >= 1) && !(Array.isArray(cms) && cms.length > 0 && cms.every((v) => isInt(v) && v >= 1))) return bad(`clip "${name}" bad clip`);
+    total += frames.length;
+    if (total > RECIPE_MAX_CLIP_FRAMES) return over("clip frames exceeds 64");
+    for (let j = 0; j < frames.length; j++) {
+      const fr = frames[j];
+      if (!isObj(fr) || !only(fr, CLIP_FRAME_KEYS)) return bad(`clip "${name}" frame[${j}] bad frame`);
+      if (fr["foot"] !== undefined && !isPair(fr["foot"], isInt)) return bad(`clip "${name}" frame[${j}] bad frame`);
+      if (fr["ms"] !== undefined && (!isInt(fr["ms"]) || fr["ms"] < 1)) return bad(`clip "${name}" frame[${j}] bad ms`);
+      if (fr["offset"] !== undefined && !isPair(fr["offset"], isInt)) return bad(`clip "${name}" frame[${j}] bad offset`);
+      if (fr["params"] !== undefined) {
+        if (!isObj(fr["params"])) return bad(`clip "${name}" frame[${j}] bad frame`);
+        for (const [pk, pv] of Object.entries(fr["params"])) {
+          if (!base.params.has(pk) || (typeof pv !== "string" && typeof pv !== "boolean" && !isNum(pv))) return bad(`clip "${name}" frame[${j}] bad frame`);
+        }
+      }
+      if (fr["ops"] !== undefined) {
+        const fOps = fr["ops"];
+        if (!Array.isArray(fOps) || fOps.length === 0) return bad(`clip "${name}" frame[${j}] bad frame`);
+        if (fOps.length > MAX_OPS) return over(`clip "${name}" frame[${j}] too many ops`);
+        const fIds = new Map<string, number>();
+        for (let k = 0; k < fOps.length; k++) {
+          const fo: unknown = fOps[k];
+          if (isObj(fo) && fo["op"] !== "base" && fo["id"] !== undefined) {
+            if (typeof fo["id"] !== "string" || !NAME_RE.test(fo["id"])) return bad(`clip "${name}" frame[${j}] op[${k}] bad id`);
+            if (fIds.has(fo["id"])) return bad(`clip "${name}" frame[${j}] duplicate op id "${fo["id"]}"`);
+            fIds.set(fo["id"], k);
+          }
+        }
+        const fc: Ctx = { ...base, ids: fIds, w: cw, h: ch };
+        for (let k = 0; k < fOps.length; k++) {
+          const oe = opOf(fOps[k], k, fc);
+          if (oe !== null) return oe;
+        }
+      }
+    }
+  }
+  return null;
 }
diff --git a/tests/FLOOR b/tests/FLOOR
index c5a86fa..f625eb6 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1839
+1843
diff --git a/tests/art/w-1a-recipe-clips.test.ts b/tests/art/w-1a-recipe-clips.test.ts
new file mode 100644
index 0000000..d658ff7
--- /dev/null
+++ b/tests/art/w-1a-recipe-clips.test.ts
@@ -0,0 +1,173 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { bakeRecipe, bakeRecipeClips, lintRecipe, packShelf, rollVariants } from "../../src/art/index.ts";
+import { checkRecipeInput, parseRecipeFile, readRecipeDoc, RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_FILE_BYTES } from "../../src/project/read/recipe.ts";
+
+const ROOT = fileURLToPath(new URL("../..", import.meta.url));
+const ZERO = 0, TILE = 32;
+const CLIPS_SHA = "aa2b4d2a6ed61a132bbc41ee453957f5266dd786541b2eab25caa598a42cb13d";
+const NOCLIPS_SHA = "8e6228eaf7b270643a56922f8be2f611f9386fc1fe4a781a36170d6817bf54cf";
+const text = (p: string): string => readFileSync(join(ROOT, p), "utf8");
+const sha = (b: string | Uint8Array): string => createHash("sha256").update(b).digest("hex");
+type Doc = Record<string, unknown>;
+const clipsDoc = (): Doc => JSON.parse(text("tests/fixtures/w-1a/synthetic-clips.json")) as Doc;
+const noClipsDoc = (): Doc => JSON.parse(text("tests/fixtures/w-1a/synthetic-noclips.json")) as Doc;
+const cropRgba = (rgba: Uint8Array, atlasW: number, x: number, y: number, w: number, h: number): Uint8Array => {
+  const out = new Uint8Array(w * h * 4);
+  for (let row = 0; row < h; row++) {
+    out.set(rgba.subarray(((y + row) * atlasW + x) * 4, ((y + row) * atlasW + x + w) * 4), row * w * 4);
+  }
+  return out;
+};
+
+test("W-1a synthetic two-clip fixture bakes one atlas with pixel-exact frames and W1-R2a offsets", () => {
+  assert.equal(sha(text("tests/fixtures/w-1a/synthetic-clips.json")), CLIPS_SHA);
+  assert.equal(sha(text("tests/fixtures/w-1a/synthetic-noclips.json")), NOCLIPS_SHA);
+  const doc = clipsDoc(), a = bakeRecipeClips(doc, undefined, ZERO, TILE), b = bakeRecipeClips(doc, undefined, ZERO, TILE);
+  assert.equal(a.ok && b.ok, true);
+  if (!a.ok || !b.ok) {
+    throw new Error("atlas bake failed");
+  }
+  assert.equal(Buffer.compare(a.atlas.rgba, b.atlas.rgba), 0);
+  assert.deepEqual(a.atlas.frames.map((f) => [f.w, f.h]), [[24, 28], [36, 28], [36, 28]]);
+  assert.deepEqual([a.atlas.w, a.atlas.h], [96, 28]);
+  assert.deepEqual(a.atlas.clips[0], { name: "idle", frames: [0], fps: 4, loop: true });
+  assert.deepEqual(a.atlas.clips[1], { name: "walk_down", frames: [1, 2], ms: [150, 150], loop: true, offsets: [[-6, 0], [-5, -1]] });
+  const noLoop = clipsDoc(), nl = Object.values(noLoop["clips"] as Record<string, Doc>);
+  nl.forEach((clip) => delete clip["loop"]);
+  const lr = bakeRecipeClips(noLoop, undefined, ZERO, TILE);
+  nl.forEach((clip) => Object.assign(clip, { loop: false }));
+  const stopped = bakeRecipeClips(noLoop, undefined, ZERO, TILE);
+  assert.deepEqual([lr, stopped].map((r) => r.ok ? r.atlas.clips.map((c) => c.loop) : []), [[true, true], [false, false]]);
+  const root: Doc = { ...doc }, walkFrames = ((doc["clips"] as Doc)["walk_down"] as Doc)["frames"] as Doc[];
+  delete root["clips"];
+  const seps = [
+    bakeRecipe(root, undefined, ZERO, TILE),
+    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: walkFrames[0]?.["ops"] }, undefined, ZERO, TILE),
+    bakeRecipe({ ...root, size: { w: 36, h: 28 }, foot: [18, 26], ops: walkFrames[1]?.["ops"] }, undefined, ZERO, TILE),
+  ];
+  for (const [i, fr] of a.atlas.frames.entries()) {
+    const sep = seps[i];
+    if (sep === undefined || !sep.ok) {
+      throw new Error("separate bake failed");
+    }
+    assert.equal(Buffer.compare(cropRgba(a.atlas.rgba, a.atlas.w, fr.x, fr.y, fr.w, fr.h), sep.baked.rgba), 0);
+  }
+});
+
+test("W-1a accepts CN-043 clip foot, ms array, absent frame ops, and frame params, and deduplicates frames", () => {
+  const doc = clipsDoc(), clips = doc["clips"] as Doc, idle = clips["idle"] as Doc, wd = clips["walk_down"] as Doc;
+  doc["params"] = { tint: { type: "ramp", default: "gold" } };
+  idle["foot"] = [10, 20];
+  idle["frames"] = [{ params: {} }, { params: { tint: "steel" } }];
+  wd["ms"] = [120, 180];
+  assert.equal(readRecipeDoc(doc).ok, true);
+  const res = bakeRecipeClips(doc, undefined, ZERO, TILE);
+  assert.equal(res.ok, true);
+  if (!res.ok) {
+    throw new Error("cn043 forms bake failed");
+  }
+  assert.deepEqual(res.atlas.clips[0]?.offsets, [[2, 6], [2, 6]]);
+  assert.deepEqual(res.atlas.clips[1]?.ms, [120, 180]);
+  for (const arr of [[150], [150, 150, 150]]) {
+    const m = clipsDoc(), mw = (m["clips"] as Doc)["walk_down"] as Doc;
+    mw["ms"] = arr;
+    assert.equal(readRecipeDoc(m).ok, true);
+    const mr = bakeRecipeClips(m, undefined, ZERO, TILE);
+    assert.deepEqual(mr.ok ? mr.atlas.clips[1]?.ms : [], [150, 150]);
+  }
+  const empty = clipsDoc();
+  ((empty["clips"] as Doc)["walk_down"] as Doc)["ms"] = [];
+  assert.deepEqual(readRecipeDoc(empty), { ok: false, code: "recipeInvalid", reason: 'clip "walk_down" bad clip' });
+  const kept = clipsDoc(), kw = (kept["clips"] as Doc)["walk_down"] as Doc;
+  for (const f of kw["frames"] as Doc[]) {
+    delete f["foot"];
+    delete f["offset"];
+  }
+  const kr = bakeRecipeClips(kept, undefined, ZERO, TILE);
+  assert.deepEqual(kr.ok ? kr.atlas.clips[1] : {}, { name: "walk_down", frames: [1, 2], ms: [150, 150], loop: true });
+  const dedup = clipsDoc(), dwd = (dedup["clips"] as Doc)["walk_down"] as Doc, wf = dwd["frames"] as Doc[];
+  dwd["frames"] = [wf[0], wf[1], wf[0]];
+  const dr = bakeRecipeClips(dedup, undefined, ZERO, TILE);
+  assert.equal(dr.ok && dr.atlas.frames.length === 3, true);
+  assert.deepEqual(dr.ok ? dr.atlas.clips[1]?.frames : [], [1, 2, 1]);
+  const packed = packShelf([{ w: 20, h: 10 }, { w: 20, h: 30 }, { w: 20, h: 30 }]);
+  assert.deepEqual(packed?.rects[1], { x: 0, y: 0, w: 20, h: 30 });
+  assert.deepEqual(packed?.rects[2], { x: 20, y: 0, w: 20, h: 30 });
+  assert.equal(packShelf(Array.from({ length: 20 }, () => ({ w: 256, h: 256 }))), null);
+});
+
+test("W-1a enforces MOTION_CAP 64, 16-clip cap, W1-R1 256 KiB pre-parse cap, and compact 64 KiB cap", () => {
+  const over256 = "{" + " ".repeat(RECIPE_MAX_CLIP_BYTES + 8), pre = checkRecipeInput(over256);
+  assert.deepEqual(pre, { ok: false, code: "recipeOverBudget", reason: "file exceeds 256 KiB" });
+  assert.deepEqual(parseRecipeFile(over256), pre);
+  assert.equal(parseRecipeFile(JSON.stringify(noClipsDoc()) + " ".repeat(70000)).ok, true);
+  const pts = Array.from({ length: 10500 }, (_v, i) => [i % 24, Math.floor(i / 24) % 28]);
+  const bigNoClips = { ...noClipsDoc(), ops: [{ op: "put", points: pts, mat: "$body", tone: "mid" }] };
+  assert.equal(Buffer.byteLength(JSON.stringify(bigNoClips)) > RECIPE_MAX_FILE_BYTES, true);
+  assert.deepEqual(parseRecipeFile(JSON.stringify(bigNoClips)), { ok: false, code: "recipeOverBudget", reason: "file exceeds 64 KiB" });
+  const doc = clipsDoc(), wd = (doc["clips"] as Doc)["walk_down"] as Doc, f0 = (wd["frames"] as Doc[])[0];
+  wd["frames"] = Array.from({ length: 64 }, () => f0);
+  assert.deepEqual(bakeRecipeClips(doc, undefined, ZERO, TILE), { ok: false, code: "recipeOverBudget", reason: "clip frames exceeds 64" });
+  const many: Doc = {};
+  for (let i = 0; i < 17; i++) {
+    many[`c_${i}`] = { frames: [{}] };
+  }
+  assert.deepEqual(readRecipeDoc({ ...doc, clips: many }), { ok: false, code: "recipeOverBudget", reason: "clips exceeds 16" });
+});
+
+test("W-1a Law 10 preserves old pretty-printed & clips recipes plus invalid/unknown values, and keeps 31 recipes byte-identical", () => {
+  const dir = mkdtempSync(join(tmpdir(), "w1a-law10-"));
+  try {
+    const oldRaw = text("data/recipes/moss-crate@1.json"), oldPath = join(dir, "moss-crate@1.json");
+    writeFileSync(oldPath, oldRaw, "utf8");
+    const oldRead = readFileSync(oldPath, "utf8"), oldParsed = parseRecipeFile(oldRead, "moss-crate", 1);
+    assert.equal(oldParsed.ok, true);
+    if (!oldParsed.ok) {
+      throw new Error("old parse failed");
+    }
+    const oldBefore = JSON.stringify(oldParsed.doc);
+    assert.equal(bakeRecipe(oldParsed.doc, undefined, ZERO, TILE).ok, true);
+    assert.equal(JSON.stringify(oldParsed.doc), oldBefore);
+    writeFileSync(oldPath, oldRead, "utf8");
+    assert.equal(readFileSync(oldPath, "utf8"), oldRaw);
+    const clipRaw = text("tests/fixtures/w-1a/synthetic-clips.json"), clipPath = join(dir, "synth-walker@1.json");
+    writeFileSync(clipPath, clipRaw, "utf8");
+    const clipRead = readFileSync(clipPath, "utf8"), clipParsed = parseRecipeFile(clipRead, "synth-walker", 1);
+    assert.equal(clipParsed.ok, true);
+    if (!clipParsed.ok) {
+      throw new Error("clip parse failed");
+    }
+    const clipBefore = JSON.stringify(clipParsed.doc);
+    assert.equal(bakeRecipeClips(clipParsed.doc, undefined, ZERO, TILE).ok, true);
+    assert.equal(JSON.stringify(clipParsed.doc), clipBefore);
+    writeFileSync(clipPath, clipRead, "utf8");
+    assert.equal(readFileSync(clipPath, "utf8"), clipRaw);
+    const badObj = { ...clipsDoc(), clips: { idle: { hitStop: "bogus", extra: 1, frames: [{}] } } }, badRaw = JSON.stringify(badObj, null, 2) + "\n", badPath = join(dir, "bad@1.json");
+    writeFileSync(badPath, badRaw, "utf8");
+    const badRead = readFileSync(badPath, "utf8");
+    assert.equal(parseRecipeFile(badRead).ok, false);
+    assert.equal(readRecipeDoc(badObj).ok, false);
+    assert.equal(JSON.stringify(badObj, null, 2) + "\n", badRaw);
+    writeFileSync(badPath, badRead, "utf8");
+    assert.equal(readFileSync(badPath, "utf8"), badRaw);
+  } finally {
+    rmSync(dir, { recursive: true, force: true });
+  }
+  assert.equal(bakeRecipeClips(noClipsDoc(), undefined, ZERO, TILE).ok, false);
+  const lines = text("tests/fixtures/p-2/existing-recipes.sha256").trim().split("\n");
+  assert.equal(lines.length, 62);
+  for (const line of lines) {
+    const [file, tileText, bake, lint, roll] = line.split(" ");
+    const tile = Number(tileText), doc = JSON.parse(text(file as string)) as unknown;
+    const b = bakeRecipe(doc, undefined, ZERO, tile), l = lintRecipe(doc), r = rollVariants(doc, undefined, ZERO, tile);
+    assert.equal(b.ok ? sha(b.baked.rgba) : "fail", bake, file);
+    assert.equal(sha(JSON.stringify(l, (_k, v) => v instanceof Uint8Array ? Array.from(v) : v)), lint, file);
+    assert.equal(r.ok ? sha(r.variants.map((v) => sha(v.rgba) + ":" + v.seed + ":" + JSON.stringify(v.params)).join("|")) : "fail", roll, file);
+  }
+});
diff --git a/tests/fixtures/recipe-parity/cases.json b/tests/fixtures/recipe-parity/cases.json
index 4c85d14..a682b30 100644
--- a/tests/fixtures/recipe-parity/cases.json
+++ b/tests/fixtures/recipe-parity/cases.json
@@ -88,5 +88,11 @@
 ,{"name":"v2 vary material bad ramp","doc":{"kind":"art-recipe","formatVersion":2,"id":"hooded-mage","version":1,"name":"Hooded Mage Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","shadow":"auto","materials":{"robe":"team_blue","dark":"iron","gold":"gold","skin":"skin","staff":"crate","orb":"glow"},"vary":{"materials":{"robe":["nope"]}},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"finish":{"selout":false,"outline":"tinted"},"ops":[{"op":"stamp","id":"mage_robe_head","layer":"body","role":"head","mat":"$robe","x":0,"y":0,"rows":["........................","...........33...........",".........333333.........",".......3333333333.......",".....33333333333333.....","....33............33....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_skin_body","layer":"body","role":"body","mat":"$skin","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","......333......333......","........................","........................","........................","........................","........................",".....3..................",".....33..........33.....","......3..........33.....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_robe_cloak","layer":"body","role":"cloak","mat":"$robe","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".......22......22.......","......222222222222......","......22.222222.22......",".......2.222222.2.......",".........22..22.........","........................","........22222222........",".......2222.22222.......",".......2222.22222.......","......22222.222222......","......11111.222222......","......11111.222222......","......11111.222211......","......11111.222211......","........................","......111111111111......","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_face","layer":"body","role":"face","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................",".........000000.........","........00000000........","........00000000........","........00000000........","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_legs","layer":"body","role":"legs","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................",".......00......00.......",".......00......00.......","........................"]},{"op":"stamp","id":"mage_gold_trim","layer":"detail","role":"trim","mat":"$gold","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".........222222.........","........................","........................","........................","...........22...........","........22222222........","........................","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","......222222222222......","........................","........................","........................","........................"]},{"op":"shape","id":"mage_staff","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[2,13],"b":[4,-7],"r":1.0},"mat":"$staff","tone":"light","light":"none"},{"op":"put","id":"mage_eyes","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$orb","tone":"rim"},{"op":"ellipse","id":"staff_orb","layer":"detail","role":"held","at":{"of":"mage_staff","anchor":"topCenter","dy":-1},"rx":2,"ry":2,"mat":"$orb","tone":"rim","shade":{"kind":"flat"}}]},"ok":false,"code":"recipeInvalid","reason":"bad vary material \"robe\""}
 ,{"name":"v2 vary material 17 choices","doc":{"kind":"art-recipe","formatVersion":2,"id":"hooded-mage","version":1,"name":"Hooded Mage Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","shadow":"auto","materials":{"robe":"team_blue","dark":"iron","gold":"gold","skin":"skin","staff":"crate","orb":"glow"},"vary":{"materials":{"robe":["gold","gold","gold","gold","gold","gold","gold","gold","gold","gold","gold","gold","gold","gold","gold","gold","gold"]}},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"finish":{"selout":false,"outline":"tinted"},"ops":[{"op":"stamp","id":"mage_robe_head","layer":"body","role":"head","mat":"$robe","x":0,"y":0,"rows":["........................","...........33...........",".........333333.........",".......3333333333.......",".....33333333333333.....","....33............33....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_skin_body","layer":"body","role":"body","mat":"$skin","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","......333......333......","........................","........................","........................","........................","........................",".....3..................",".....33..........33.....","......3..........33.....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_robe_cloak","layer":"body","role":"cloak","mat":"$robe","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".......22......22.......","......222222222222......","......22.222222.22......",".......2.222222.2.......",".........22..22.........","........................","........22222222........",".......2222.22222.......",".......2222.22222.......","......22222.222222......","......11111.222222......","......11111.222222......","......11111.222211......","......11111.222211......","........................","......111111111111......","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_face","layer":"body","role":"face","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................",".........000000.........","........00000000........","........00000000........","........00000000........","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_legs","layer":"body","role":"legs","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................",".......00......00.......",".......00......00.......","........................"]},{"op":"stamp","id":"mage_gold_trim","layer":"detail","role":"trim","mat":"$gold","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".........222222.........","........................","........................","........................","...........22...........","........22222222........","........................","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","......222222222222......","........................","........................","........................","........................"]},{"op":"shape","id":"mage_staff","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[2,13],"b":[4,-7],"r":1.0},"mat":"$staff","tone":"light","light":"none"},{"op":"put","id":"mage_eyes","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$orb","tone":"rim"},{"op":"ellipse","id":"staff_orb","layer":"detail","role":"held","at":{"of":"mage_staff","anchor":"topCenter","dy":-1},"rx":2,"ry":2,"mat":"$orb","tone":"rim","shade":{"kind":"flat"}}]},"ok":false,"code":"recipeOverBudget","reason":"vary material \"robe\" exceeds 16"}
 ,{"name":"v2 vary materials 17 slots","doc":{"kind":"art-recipe","formatVersion":2,"id":"hooded-mage","version":1,"name":"Hooded Mage Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","shadow":"auto","materials":{"robe":"team_blue","dark":"iron","gold":"gold","skin":"skin","staff":"crate","orb":"glow"},"vary":{"materials":{"s0":["gold"],"s1":["gold"],"s2":["gold"],"s3":["gold"],"s4":["gold"],"s5":["gold"],"s6":["gold"],"s7":["gold"],"s8":["gold"],"s9":["gold"],"s10":["gold"],"s11":["gold"],"s12":["gold"],"s13":["gold"],"s14":["gold"],"s15":["gold"],"s16":["gold"]}},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"finish":{"selout":false,"outline":"tinted"},"ops":[{"op":"stamp","id":"mage_robe_head","layer":"body","role":"head","mat":"$robe","x":0,"y":0,"rows":["........................","...........33...........",".........333333.........",".......3333333333.......",".....33333333333333.....","....33............33....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_skin_body","layer":"body","role":"body","mat":"$skin","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","......333......333......","........................","........................","........................","........................","........................",".....3..................",".....33..........33.....","......3..........33.....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_robe_cloak","layer":"body","role":"cloak","mat":"$robe","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".......22......22.......","......222222222222......","......22.222222.22......",".......2.222222.2.......",".........22..22.........","........................","........22222222........",".......2222.22222.......",".......2222.22222.......","......22222.222222......","......11111.222222......","......11111.222222......","......11111.222211......","......11111.222211......","........................","......111111111111......","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_face","layer":"body","role":"face","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................",".........000000.........","........00000000........","........00000000........","........00000000........","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_legs","layer":"body","role":"legs","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................",".......00......00.......",".......00......00.......","........................"]},{"op":"stamp","id":"mage_gold_trim","layer":"detail","role":"trim","mat":"$gold","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".........222222.........","........................","........................","........................","...........22...........","........22222222........","........................","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","......222222222222......","........................","........................","........................","........................"]},{"op":"shape","id":"mage_staff","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[2,13],"b":[4,-7],"r":1.0},"mat":"$staff","tone":"light","light":"none"},{"op":"put","id":"mage_eyes","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$orb","tone":"rim"},{"op":"ellipse","id":"staff_orb","layer":"detail","role":"held","at":{"of":"mage_staff","anchor":"topCenter","dy":-1},"rx":2,"ry":2,"mat":"$orb","tone":"rim","shade":{"kind":"flat"}}]},"ok":false,"code":"recipeOverBudget","reason":"vary materials exceeds 16"}
-,{"name":"v1 vary materials unknown key","doc":{"kind":"art-recipe","formatVersion":1,"id":"hooded-mage","version":1,"name":"Hooded Mage Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","shadow":"auto","materials":{"robe":"team_blue","dark":"iron","gold":"gold","skin":"skin","staff":"crate","orb":"glow"},"vary":{"materials":{"robe":["team_blue","petal_purple","team_red"],"orb":["glow","water","petal_pink"]}},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"finish":{"selout":false,"outline":"tinted"},"ops":[{"op":"stamp","id":"mage_robe_head","layer":"body","role":"head","mat":"$robe","x":0,"y":0,"rows":["........................","...........33...........",".........333333.........",".......3333333333.......",".....33333333333333.....","....33............33....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_skin_body","layer":"body","role":"body","mat":"$skin","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","......333......333......","........................","........................","........................","........................","........................",".....3..................",".....33..........33.....","......3..........33.....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_robe_cloak","layer":"body","role":"cloak","mat":"$robe","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".......22......22.......","......222222222222......","......22.222222.22......",".......2.222222.2.......",".........22..22.........","........................","........22222222........",".......2222.22222.......",".......2222.22222.......","......22222.222222......","......11111.222222......","......11111.222222......","......11111.222211......","......11111.222211......","........................","......111111111111......","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_face","layer":"body","role":"face","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................",".........000000.........","........00000000........","........00000000........","........00000000........","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_legs","layer":"body","role":"legs","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................",".......00......00.......",".......00......00.......","........................"]},{"op":"stamp","id":"mage_gold_trim","layer":"detail","role":"trim","mat":"$gold","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".........222222.........","........................","........................","........................","...........22...........","........22222222........","........................","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","......222222222222......","........................","........................","........................","........................"]},{"op":"shape","id":"mage_staff","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[2,13],"b":[4,-7],"r":1.0},"mat":"$staff","tone":"light","light":"none"},{"op":"put","id":"mage_eyes","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$orb","tone":"rim"},{"op":"ellipse","id":"staff_orb","layer":"detail","role":"held","at":{"of":"mage_staff","anchor":"topCenter","dy":-1},"rx":2,"ry":2,"mat":"$orb","tone":"rim","shade":{"kind":"flat"}}]},"ok":false,"code":"recipeInvalid","reason":"unknown key"}
+,{"name":"v1 vary materials unknown key","doc":{"kind":"art-recipe","formatVersion":1,"id":"hooded-mage","version":1,"name":"Hooded Mage Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","shadow":"auto","materials":{"robe":"team_blue","dark":"iron","gold":"gold","skin":"skin","staff":"crate","orb":"glow"},"vary":{"materials":{"robe":["team_blue","petal_purple","team_red"],"orb":["glow","water","petal_pink"]}},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"finish":{"selout":false,"outline":"tinted"},"ops":[{"op":"stamp","id":"mage_robe_head","layer":"body","role":"head","mat":"$robe","x":0,"y":0,"rows":["........................","...........33...........",".........333333.........",".......3333333333.......",".....33333333333333.....","....33............33....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_skin_body","layer":"body","role":"body","mat":"$skin","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","......333......333......","........................","........................","........................","........................","........................",".....3..................",".....33..........33.....","......3..........33.....","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_robe_cloak","layer":"body","role":"cloak","mat":"$robe","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".......22......22.......","......222222222222......","......22.222222.22......",".......2.222222.2.......",".........22..22.........","........................","........22222222........",".......2222.22222.......",".......2222.22222.......","......22222.222222......","......11111.222222......","......11111.222222......","......11111.222211......","......11111.222211......","........................","......111111111111......","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_face","layer":"body","role":"face","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................",".........000000.........","........00000000........","........00000000........","........00000000........","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................"]},{"op":"stamp","id":"mage_dark_legs","layer":"body","role":"legs","mat":"$dark","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................","........................",".......00......00.......",".......00......00.......","........................"]},{"op":"stamp","id":"mage_gold_trim","layer":"detail","role":"trim","mat":"$gold","x":0,"y":0,"rows":["........................","........................","........................","........................","........................","........................","........................","........................","........................",".........222222.........","........................","........................","........................","...........22...........","........22222222........","........................","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","...........2............","......222222222222......","........................","........................","........................","........................"]},{"op":"shape","id":"mage_staff","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[2,13],"b":[4,-7],"r":1.0},"mat":"$staff","tone":"light","light":"none"},{"op":"put","id":"mage_eyes","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"$orb","tone":"rim"},{"op":"ellipse","id":"staff_orb","layer":"detail","role":"held","at":{"of":"mage_staff","anchor":"topCenter","dy":-1},"rx":2,"ry":2,"mat":"$orb","tone":"rim","shade":{"kind":"flat"}}]},"ok":false,"code":"recipeInvalid","reason":"unknown key"},
+{"name":"v2 cn043 valid clips","doc":{"kind":"art-recipe","formatVersion":2,"id":"mini-clip","version":1,"name":"Mini Clip","size":{"w":16,"h":16},"materials":{"m":"steel"},"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}],"clips":{"idle":{"fps":4,"loop":true,"frames":[{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]}]}}},"ok":true},
+{"name":"v2 cn043 frames over 64","doc":{"kind":"art-recipe","formatVersion":2,"id":"mini-clip","version":1,"name":"Mini Clip","size":{"w":16,"h":16},"materials":{"m":"steel"},"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}],"clips":{"idle":{"frames":[{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]},{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]}]}}},"ok":false,"code":"recipeOverBudget","reason":"clip frames exceeds 64"},
+{"name":"v2 cn043 bad hitStop","doc":{"kind":"art-recipe","formatVersion":2,"id":"mini-clip","version":1,"name":"Mini Clip","size":{"w":16,"h":16},"materials":{"m":"steel"},"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}],"clips":{"idle":{"hitStop":"pause","frames":[{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]}]}}},"ok":false,"code":"recipeInvalid","reason":"clip \"idle\" bad hitStop"},
+{"name":"v2 cn043 bad offset","doc":{"kind":"art-recipe","formatVersion":2,"id":"mini-clip","version":1,"name":"Mini Clip","size":{"w":16,"h":16},"materials":{"m":"steel"},"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}],"clips":{"idle":{"frames":[{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}],"offset":[1.5,0]}]}}},"ok":false,"code":"recipeInvalid","reason":"clip \"idle\" frame[0] bad offset"},
+{"name":"v2 cn043 bad clip name","doc":{"kind":"art-recipe","formatVersion":2,"id":"mini-clip","version":1,"name":"Mini Clip","size":{"w":16,"h":16},"materials":{"m":"steel"},"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}],"clips":{"BadName":{"frames":[{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]}]}}},"ok":false,"code":"recipeInvalid","reason":"bad clip name \"BadName\""},
+{"name":"v1 cn043 clips rejected","doc":{"kind":"art-recipe","formatVersion":1,"id":"v1-clip","version":1,"name":"V1 Clip","size":{"w":16,"h":16},"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"steel","shade":{"kind":"flat","step":2}}],"clips":{"idle":{"frames":[{"ops":[{"op":"rect","x":1,"y":1,"w":4,"h":4,"mat":"$m","tone":"mid","shade":{"kind":"flat"}}]}]}}},"ok":false,"code":"recipeInvalid","reason":"unknown key"}
 ]
diff --git a/tests/fixtures/w-1a/synthetic-clips.json b/tests/fixtures/w-1a/synthetic-clips.json
new file mode 100644
index 0000000..3b37bd0
--- /dev/null
+++ b/tests/fixtures/w-1a/synthetic-clips.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"synth-walker","version":1,"name":"Synthetic Walker","size":{"w":24,"h":28},"foot":[12,26],"materials":{"body":"team_blue","trim":"gold","accent":"steel"},"layers":[{"id":"body"},{"id":"detail"}],"finish":{"outline":"tinted"},"shadow":"auto","ops":[{"op":"rect","id":"legs","layer":"body","role":"legs","x":9,"y":18,"w":6,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":7,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":12,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"belt","layer":"detail","role":"trim","x":7,"y":16,"w":10,"h":2,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}],"clips":{"idle":{"fps":4,"loop":true,"frames":[{"ops":[{"op":"rect","id":"legs","layer":"body","role":"legs","x":9,"y":18,"w":6,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":7,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":12,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"belt","layer":"detail","role":"trim","x":7,"y":16,"w":10,"h":2,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}]}]},"walk_down":{"size":{"w":36,"h":28},"ms":150,"loop":true,"frames":[{"foot":[18,26],"ops":[{"op":"rect","id":"leg_l","layer":"body","role":"legs","x":11,"y":18,"w":4,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"leg_r","layer":"body","role":"legs","x":20,"y":19,"w":4,"h":7,"mat":"$accent","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":13,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":18,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"arm_l","layer":"detail","role":"trim","x":8,"y":11,"w":5,"h":3,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}]},{"foot":[18,26],"offset":[1,-1],"ops":[{"op":"rect","id":"leg_l","layer":"body","role":"legs","x":12,"y":19,"w":4,"h":7,"mat":"$accent","tone":"dark","shade":{"kind":"flat"}},{"op":"rect","id":"leg_r","layer":"body","role":"legs","x":21,"y":18,"w":4,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":13,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":18,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"arm_r","layer":"detail","role":"trim","x":23,"y":11,"w":5,"h":3,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}]}]}}}
diff --git a/tests/fixtures/w-1a/synthetic-noclips.json b/tests/fixtures/w-1a/synthetic-noclips.json
new file mode 100644
index 0000000..e1a0bd8
--- /dev/null
+++ b/tests/fixtures/w-1a/synthetic-noclips.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"synth-static","version":1,"name":"Synthetic Static","size":{"w":24,"h":28},"foot":[12,26],"materials":{"body":"team_blue","trim":"gold","accent":"steel"},"layers":[{"id":"body"},{"id":"detail"}],"finish":{"outline":"tinted"},"shadow":"auto","ops":[{"op":"rect","id":"legs","layer":"body","role":"legs","x":9,"y":18,"w":6,"h":8,"mat":"$accent","tone":"shadow","shade":{"kind":"flat"}},{"op":"rect","id":"torso","layer":"body","role":"body","x":7,"y":10,"w":10,"h":9,"mat":"$body","tone":"mid","shade":{"kind":"flat"}},{"op":"ellipse","id":"head","layer":"body","role":"head","cx":12,"cy":6,"rx":4,"ry":4,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"belt","layer":"detail","role":"trim","x":7,"y":16,"w":10,"h":2,"mat":"$trim","tone":"rim","shade":{"kind":"flat"}}]}
```
