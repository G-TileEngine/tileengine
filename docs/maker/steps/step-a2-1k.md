# Step A2-1k r1: Roll 4 `vary.params` & `vary.shift` + v2 starter recipe

- **Step id:** `step-a2-1k` (Phase 1c.4 slice `A2-1k`, non-UI `src/art/`, ChatA only)
- **Branch:** `step/a2-1k-r1-chatA`
- **Hand-back:** `handback/step-a2-1k/r1/HANDBACK.md`
- **Base:** `origin/main` `d0985ba18bb8650222df93c5afe87471f20341aa` (`FLOOR 1758`), or the docs-only commit that added `docs/maker/steps/step-a2-1k.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1k.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Implement `vary.params` and `vary.shift` in `rollVariants` and bake-side `vary.shift` derivation for `art-recipe` v2 documents per `CN-038` §6 and DSK's locked Roll 4 rulings, plus ship one unplaced v2 starter recipe (`stone-lantern@1`) with `vary` and `when`-gated proportion and colour params so Roll 4 visibly changes proportions and colours. Existing v1 recipes (including `moss-crate@1`) and v2 recipes with `shift` absent or `0` stay byte-identical.

Specs, all on main:

- `docs/maker/phase-1c4-slice-plan.md` (row 4 `A2-1k`).
- `handoff/change-notices/CN-038-art-wave12-aux-formats.md` (§6, line 67).
- `docs/maker/roll4-vary-rulings.md` (DSK locked Roll 4 rulings, full text below).
- `docs/maker/data/project-format.md` (line 1436).
- `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` (lines 233 and 236).

Bump `tests/FLOOR` from `1758` to `1765` (7 new tests).

Scope:
- `src/art/recipe-vary.ts` (new: pure zero-import helper with `VARY_DEFAULTS`, `NO_SHIFT`, `mulberry32`, `varyDraw`, `wrapCoord`, `rollVaryParams`, `deriveVaryShift`)
- `src/art/debug-panels.ts` (import and re-export `mulberry32` from `./recipe-vary.ts`; call `rollVaryParams` in `rollVariants` and pass per-slot `params` to `bakeRecipeInspect`)
- `src/art/recipe-bake.ts` (derive `shift` and `seamless` once for v2; offset only `vnoise`/`fbm` sample origin in `shadeCell` when `shift` is non-zero, leaving `sphere` geometry untouched; pass `shift` and `seamless` to `finishV2`)
- `src/art/recipe-finish.ts` (offset `bayerStep` and `textureOffset` sample origin by `(dx, dy)` when `shift` is non-zero, wrapped mod `(w, h)` on `tile.seamless`)
- `src/art/tile-seamless.ts` (add optional `shift` to `SeamlessTileOptions`; add `(dx, dy)` before torus wrap in `bakeSeamlessTile`; derive `shift` in `bakeRecipeSeamlessTile`)
- `src/art/index.ts` (re-export `recipe-vary.ts` symbols)
- `data/recipes/stone-lantern@1.json` (new v2 starter recipe)
- `data/templates/demo.tileproj/recipes/stone-lantern@1.json` (byte-identical copy, unplaced on any map)
- `tools/project/pack-template.ts` (copy `data/recipes/stone-lantern@1.json` into `data/templates/demo.tileproj/recipes/`, unplaced on map)
- `tests/tools/f3b-pack.test.ts` (update `made.size` from `19` to `20`)
- `tests/tools/m1-1e-starter.test.ts` (expect both `moss-crate@1` and `stone-lantern@1` in `starterRecipes`)
- `tests/art/a2-1k-roll4-vary.test.ts` (new, 7 tests)
- `tests/FLOOR` (`1758` → `1765`)

## Verbatim spec quotes

### CN-038 §6 (`handoff/change-notices/CN-038-art-wave12-aux-formats.md`, line 67)

> - `vary.params` keys must be declared `int` params; `[min, max]` integers within the param's own range; `shift` `0..4`, absent `0`. Per slot, keys in sorted order draw `min + floor(u / 2^32 × (max − min + 1))`; then if `shift > 0`, `dx` then `dy` in `[−shift, shift]`. `VARIANTS_COUNT = 4`.

### Project format (`docs/maker/data/project-format.md`, line 1436)

> | `vary?` | `{params?: Record<name, [min, max]>, shift?: int}` | Roll-4 nudges (§6.11); `shift` `0..4`, absent `0`; ≤ 16 params. |

### Architecture (`docs/maker/art-recipe-v2-bake-sketchbook-arch.md`, lines 233 and 236)

> **Roll 4 Variants:** `rollVariants(doc, params, seed, tile)` derives each slot's seed deterministically via SHA-256 of `(recipeCanonicalHash, baseSeed, slot)` fed into Mulberry32 (using a tiny pure-TS synchronous SHA-256 helper inside `src/art/` so `src/art/` stays zero-I/O and identical in Node and browsers, verified against DSK's Mulberry32 test vectors), plus bounded parameter nudges declared by the recipe (v2 `vary` block, §6; for v1 only the slot seed changes). Rules:

> - The saved recipe is **not mutated** until the creator picks one; picking returns the chosen `{ seed, params }` to the caller, which decides whether to save (saving is the Maker's data job).

### DSK Roll 4 rulings (`docs/maker/roll4-vary-rulings.md`, full text)

# Roll 4 `vary` rulings for A2-1k

Owner: Data & Save Format Keeper. Status: LOCKED. For: Engine Architect, slice A2-1k.
Checked against `origin/main` `8b544a88`. Neither `vary.params` nor `vary.shift` is applied by the shipped bake yet, and the only shipped recipe, `moss-crate@1`, is v1. These rulings change no stored data and need no migration or version bump.

This file clarifies CN-038 §6. It supersedes the `vary` wording in `art-recipe-v2-data-contract.md` §3.3 that says to "offset the recipe's non-anchored ops by `(dx, dy)`".

## 1. What `vary.shift` moves

`dx` and `dy` move only the pattern sample origin. They never move op geometry.

- When `vary.shift > 0`, the bake reads shading patterns at `(x + dx, y + dy)` instead of `(x, y)`. This covers `vnoise` and `fbm` noise, `shade.texture` (`shingle`, `brick`, `bark`, `leafCluster`) and `shade.dither` / `finish.dither` (`bayer4`).
- Op positions, the silhouette, `foot`, sockets, anchors, the outline, sel-out, AO and the contact shadow all stay where they are. Palette lock holds because only the choice between existing ramp steps changes.
- On `tile.seamless` recipes the offset is added before the existing wrap, so the tile stays seamless.
- Moving whole ops was rejected because it shifts the foot and breaks `footGap` and attachments. Moving only non-anchored ops was rejected because it pulls those ops away from the anchored ones.
- `stamp.shift` (a ramp-step offset) is a different key and is unaffected.

### Reproducible after a pick

Picking a variant saves only `{ seed, params }`, so `dx` and `dy` must come from data that is saved. The offset is therefore a pure function of the placement `seed` and the recipe's `vary` block, and every bake computes it, not just the Roll 4 preview:

1. Start Mulberry32 at `seed`.
2. Draw once for each `vary.params` key in sorted order. Discard these values, because the saved `params` are used.
3. Draw `dx`, then `dy`, each in `[-shift, shift]`, using the CN-038 formula.

With `seed = variantSeed[s]`, this is exactly the CN-038 §6 slot stream, so a preview and its saved pick bake the same pixels. The `seed` is already in the cache key, so the key does not change. With `shift` absent or `0`, nothing is drawn and the offset is `(0, 0)`. A recipe that sets `shift > 0` gets the offset at every seed, including `0`; the creator sees it in normal preview.

## 2. Colour nudge

Keep Phase 1c.4 on the `when`-gated route. No `vary.materials` and no CN-039 now.

- Declare an `int` param such as `tint` `0..2`, author `when`-gated alternate ops that use different `$slots` or ramps, and list `tint` in `vary.params`. This needs no format change.
- `vary.materials` would put a colour choice on the recipe. `seed` and `params` are per placement, but a ramp pick would have to rewrite the recipe's `materials`, which changes every placement of that recipe. That mixes two levels of data.
- It would also add a key to `formatVersion: 2` after the v2 readers have shipped, so older v2 readers would reject such files as `unknown key`.
- If a one-tap colour roll on any recipe is wanted later, it should be designed per placement and filed then as its own CN. CN-039 stays the next free number.

## Rulings (A2-1k-R1 through A2-1k-R5)

- **A2-1k-R1 (`rollVariants`):** For each slot `s ∈ {0, 1, 2, 3}`, `variantSeed` is the existing slot seed. Start Mulberry32 at `variantSeed` and draw one value per `vary.params` key in sorted key order using the CN-038 formula `min + floor(u / 2^32 × (max − min + 1))`. The slot's `params` are the caller's `params` with those keys overridden (fresh object; caller `params` and `doc` are never mutated). Each variant returns `{ seed: variantSeed, params }`. `pickVariant` keeps returning `{ seed, params }`. Recipes without `vary` (all v1 recipes) keep today's output byte-identical.
- **A2-1k-R2 (bake-side `vary.shift`):** Every bake of a v2 recipe whose `vary.shift > 0` derives `(dx, dy)` from the bake `seed`. Start Mulberry32 at `seed`, discard one draw per sorted `vary.params` key, then draw `dx` and `dy` in `[-shift, shift]` using the CN-038 formula. When `shift` is absent or `0`, return `NO_SHIFT` (`(0, 0)`) and take the unshifted code path so zero pixels change. Name every default in `VARY_DEFAULTS` (Law 12).
- **A2-1k-R3 (pattern sample origin only):** `(dx, dy)` offsets only the pattern sample origin: `vnoise`/`fbm` in `shadeCell`, `shade.texture` (`shingle`, `brick`, `bark`, `leafCluster`), and `shade.dither` / `finish.dither` (`bayer4`). On `tile.seamless` recipes, add `(dx, dy)` before the wrap (mod `(w, h)` in `shadeCell` and `recipe-finish`, and before the 4D torus wrap in `tile-seamless`). Op geometry, `sphere` centre/radius, `foot`, sockets, anchors, outline, shadow, sel-out, and AO stay put. The cache key does not change.
- **A2-1k-R4 (validator already complete):** `checkRecipeV2` in `src/types/art-recipe-v2-grammar.ts` lines 300–314 (called by both `validateArtRecipe` and `readRecipeDoc`) already validates all CN-038 `vary` rules (only `params`/`shift` keys, `shift` int `0..4`, `vary.params` ≤ 16 else `recipeOverBudget`, keys are declared `int` params, `[min, max]` integer pair inside the param's range with `lo <= hi`, else `recipeInvalid`). Do not add any format field and do not modify `art-recipe-v2-grammar.ts` or `recipe-validate.ts`. Verbatim lines 300–314:

```ts
  const va = doc["vary"];
  if (va !== undefined) {
    if (!isObj(va) || !only(va, ["params", "shift"]) || (va["shift"] !== undefined && (!isInt(va["shift"]) || va["shift"] < 0 || va["shift"] > MAX_SHIFT))) return bad("bad vary");
    if (va["params"] !== undefined) {
      const vp = va["params"];
      if (!isObj(vp)) return bad("bad vary");
      if (Object.keys(vp).length > MAX_PARAMS) return over("vary params exceeds 16");
      for (const [k, r] of Object.entries(vp)) {
        const p = params.get(k);
        if (p === undefined || p["type"] !== "int" || !isPair(r, isInt) || !Array.isArray(r)) return bad(`bad vary param "${k}"`);
        const lo = r[0] as number, hi = r[1] as number;
        if (lo > hi || (isInt(p["min"]) && lo < p["min"]) || (isInt(p["max"]) && hi > p["max"])) return bad(`bad vary param "${k}"`);
      }
    }
  }
```

- **A2-1k-R5 (v2 starter recipe):** Add `stone-lantern@1` ("Stone Lantern") in `data/recipes/stone-lantern@1.json` and `data/templates/demo.tileproj/recipes/stone-lantern@1.json`, wired through `tools/project/pack-template.ts` so `f3b-pack.test.ts` stays exact. It is unplaced on any map so stage, play, b2s, and f4b1 goldens stay unchanged. It declares three `int` params (`height` 0..2 proportion gate, `tint` 0..2 `when`-gated `$warm`/`$cool`/`$rose` colour param, `moss` 0..2 detail gate), `vary.shift: 2`, `vnoise`, `shade.texture` (`brick`, `shingle`), and `finish.dither: "bayer4"`. It passes `validateArtRecipe`, `readRecipeDoc`, `lintRecipe` (0 fails), and `paletteLockPixels` (0 off-palette pixels), and its 4 Roll 4 variants differ in pixels, proportions, and colours.

## Implementation notes

- Put `mulberry32`, `varyDraw`, `wrapCoord`, `rollVaryParams`, `deriveVaryShift`, `VARY_DEFAULTS`, and `NO_SHIFT` in a new zero-import leaf module `src/art/recipe-vary.ts` so `debug-panels.ts`, `recipe-bake.ts`, `recipe-finish.ts`, and `tile-seamless.ts` all import downward with zero circular dependencies (`depcruise src tools` exits 0). Re-export `mulberry32` from `src/art/debug-panels.ts` so existing callers stay unchanged.
- In `recipe-bake.ts`, bind `const shadeAt = shift.dx !== 0 || shift.dy !== 0 ? (...) => shadeCell(..., shift, seamless, w, h) : shadeCell;` so `recipe-v2-ops.ts` needs no signature change and `shift === 0` takes the exact pre-slice `shadeCell` path.
- Keep `src/art/` pure (no DOM, I/O, or timers; imports only `src/art/` and `src/types/`).
- Follow Rule 8 (one statement per line; no braceless `if` except `return`/`continue`), Law 12 (named defaults including in tests), and no trailing blank line at EOF.

## Decisions

- **Size:** 346 changed lines (`+311 -35`) against `d0985ba1`, within the ≤350 target and 400 hard cap. No split needed.
- **No format/CN change:** `vary` is already in `art-recipe` v2 and `checkRecipeV2`; colour nudges use `when`-gated params per DSK ruling §2.

## Files

| File | Delta | Blob SHA (trial) |
| --- | --- | --- |
| `data/recipes/stone-lantern@1.json` (new) | +28 −0 | `5a53685e86d9f90544096d83faac2f718d1420b1` |
| `data/templates/demo.tileproj/recipes/stone-lantern@1.json` (new) | +28 −0 | `5a53685e86d9f90544096d83faac2f718d1420b1` |
| `src/art/debug-panels.ts` | +5 −12 | `26e3c61dcdbf7e76ef8f7f0a150458223ea695ba` |
| `src/art/index.ts` | +1 −0 | `0dc3b8806929283f49393bf05d8da2d8ae4a76e2` |
| `src/art/recipe-bake.ts` | +11 −7 | `bd89e80893ef3853ee6596ab7f5158b435a98454` |
| `src/art/recipe-finish.ts` | +14 −10 | `7a7ea4d339b02f131ef24d981255c6b4bf1d7306` |
| `src/art/recipe-vary.ts` (new) | +61 −0 | `efd7d90a1973a8870af7a7b99e4626fc099af0f4` |
| `src/art/tile-seamless.ts` | +5 −3 | `dfa904be26b925fb3bd3c4dbba40565593ba8bd4` |
| `tests/FLOOR` | +1 −1 | `fdd3a56258401def803da0365a19e61b17f1704a` |
| `tests/art/a2-1k-roll4-vary.test.ts` (new) | +151 −0 | `dbbc7e11c725c062448ce4d09b333e3f01697043` |
| `tests/tools/f3b-pack.test.ts` | +1 −1 | `443e4077da22de16a913b266f53e96931e29a633` |
| `tests/tools/m1-1e-starter.test.ts` | +1 −1 | `9fb3be57df62cae4f9969d0db5f3658c016cabc6` |
| `tools/project/pack-template.ts` | +4 −0 | `fa26419b51792e53194854359a936d492697973a` |

## Out of scope / do not touch

- No Maker UI changes (`tools/maker/` untouched).
- No `vary.materials`, no new format fields, zero schema bumps, no CN.
- Do not place `stone-lantern@1` on any map.
- Do not modify `src/types/art-recipe-v2-grammar.ts`, `src/art/recipe-validate.ts`, `src/art/recipe-cache.ts`, `scripts/`, `package.json`, or `package-lock.json`.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1k.md)"` <= 350 target, hard cap 400 (EA trial: 346 changed lines, `+311 -35`).
- `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0 (no dependency violations, including no circular imports).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1765 pass / 0 fail`, `FLOOR 1765`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1k-roll4-vary.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a2-1c-finish.test.ts tests/art/a2-1g-seamless-tiles.test.ts tests/tools/f3b-pack.test.ts tests/tools/m1-1e-starter.test.ts` passes (`34 pass / 0 fail`).
- Existing v1 recipe goldens and `moss-crate@1` bake output are byte-identical.
- `bakeRecipeInspect` RGBA stays byte-identical to `bakeRecipe`.
- `src/art/` stays pure (no DOM, I/O, or timers; imports only `src/art/` and `src/types/`).
- b2s smoke: `37 ok`, `SMOKE PASS`. f4b1 smoke: `SMOKE PASS`.
- 7/7 permanent pins unchanged.
- Branch `step/a2-1k-r1-chatA`. Never push to main.

## Reference diff (EA trial tree (git write-tree) `ddf55fc18b77fd8ac14bb8a21a4f250687ba3916`, on base `d0985ba1`)

```diff
diff --git a/data/recipes/stone-lantern@1.json b/data/recipes/stone-lantern@1.json
new file mode 100644
index 0000000..5a53685
--- /dev/null
+++ b/data/recipes/stone-lantern@1.json
@@ -0,0 +1,28 @@
+{
+  "kind": "art-recipe",
+  "formatVersion": 2,
+  "id": "stone-lantern",
+  "version": 1,
+  "name": "Stone Lantern",
+  "size": { "w": 20, "h": 28 },
+  "foot": [10, 26],
+  "materials": { "stone": "stone", "cap": "roof_slate", "warm": "glow", "cool": "team_blue", "rose": "petal_pink", "moss": "leaf" },
+  "params": { "height": { "type": "int", "default": 1, "min": 0, "max": 2 }, "tint": { "type": "int", "default": 0, "min": 0, "max": 2 }, "moss": { "type": "int", "default": 1, "min": 0, "max": 2 } },
+  "vary": { "params": { "height": [0, 2], "tint": [0, 2], "moss": [0, 2] }, "shift": 2 },
+  "finish": { "selout": true, "dither": "bayer4", "outline": "tinted" },
+  "shadow": "auto",
+  "ops": [
+    { "op": "shape", "id": "base", "role": "body", "mat": "$stone", "light": "none", "shade": { "kind": "flat", "step": 2, "texture": "brick" }, "tree": { "kind": "roundBox", "c": [10, 23], "half": [5.5, 2.5], "r": 1 } },
+    { "op": "rect", "id": "post_s", "role": "body", "mat": "$stone", "x": 7, "y": 15, "w": 6, "h": 7, "shade": { "kind": "flat", "step": 3, "noise": { "kind": "vnoise", "scale": 3, "amp": 0.16 } }, "when": { "param": "height", "eq": 0 } },
+    { "op": "rect", "id": "post_m", "role": "body", "mat": "$stone", "x": 7, "y": 13, "w": 6, "h": 9, "shade": { "kind": "flat", "step": 3, "noise": { "kind": "vnoise", "scale": 3, "amp": 0.16 } }, "when": { "param": "height", "eq": 1 } },
+    { "op": "rect", "id": "post_t", "role": "body", "mat": "$stone", "x": 7, "y": 11, "w": 6, "h": 11, "shade": { "kind": "flat", "step": 3, "noise": { "kind": "vnoise", "scale": 3, "amp": 0.16 } }, "when": { "param": "height", "eq": 2 } },
+    { "op": "rect", "id": "lamp_w0", "role": "trim", "mat": "$warm", "x": 7, "y": 10, "w": 6, "h": 5, "shade": { "kind": "sphere" }, "when": { "param": "tint", "eq": 0 } },
+    { "op": "rect", "id": "lamp_c0", "role": "trim", "mat": "$cool", "x": 7, "y": 10, "w": 6, "h": 5, "shade": { "kind": "sphere" }, "when": { "param": "tint", "eq": 1 } },
+    { "op": "rect", "id": "lamp_r0", "role": "trim", "mat": "$rose", "x": 7, "y": 10, "w": 6, "h": 5, "shade": { "kind": "sphere" }, "when": { "param": "tint", "eq": 2 } },
+    { "op": "shape", "id": "cap_s", "role": "roof", "mat": "$cap", "light": "none", "shade": { "kind": "flat", "step": 3, "texture": "shingle" }, "tree": { "kind": "roofGable", "x": 4, "y": 5, "w": 12, "h": 6, "overhang": 1, "peak": 0 }, "when": { "param": "height", "eq": 0 } },
+    { "op": "shape", "id": "cap_m", "role": "roof", "mat": "$cap", "light": "none", "shade": { "kind": "flat", "step": 3, "texture": "shingle" }, "tree": { "kind": "roofGable", "x": 3, "y": 4, "w": 14, "h": 6, "overhang": 1, "peak": 0 }, "when": { "param": "height", "eq": 1 } },
+    { "op": "shape", "id": "cap_t", "role": "roof", "mat": "$cap", "light": "none", "shade": { "kind": "flat", "step": 3, "texture": "shingle" }, "tree": { "kind": "roofGable", "x": 3, "y": 3, "w": 14, "h": 7, "overhang": 1, "peak": 0 }, "when": { "param": "height", "eq": 2 } },
+    { "op": "put", "id": "moss_a", "role": "trim", "mat": "$moss", "step": 4, "points": [[5, 22], [6, 22], [6, 23], [13, 23], [14, 23]], "when": { "param": "moss", "gte": 1 } },
+    { "op": "put", "id": "moss_b", "role": "trim", "mat": "$moss", "step": 6, "points": [[5, 21], [14, 22], [8, 17], [11, 18]], "when": { "param": "moss", "gte": 2 } }
+  ]
+}
diff --git a/data/templates/demo.tileproj/recipes/stone-lantern@1.json b/data/templates/demo.tileproj/recipes/stone-lantern@1.json
new file mode 100644
index 0000000..5a53685
--- /dev/null
+++ b/data/templates/demo.tileproj/recipes/stone-lantern@1.json
@@ -0,0 +1,28 @@
+{
+  "kind": "art-recipe",
+  "formatVersion": 2,
+  "id": "stone-lantern",
+  "version": 1,
+  "name": "Stone Lantern",
+  "size": { "w": 20, "h": 28 },
+  "foot": [10, 26],
+  "materials": { "stone": "stone", "cap": "roof_slate", "warm": "glow", "cool": "team_blue", "rose": "petal_pink", "moss": "leaf" },
+  "params": { "height": { "type": "int", "default": 1, "min": 0, "max": 2 }, "tint": { "type": "int", "default": 0, "min": 0, "max": 2 }, "moss": { "type": "int", "default": 1, "min": 0, "max": 2 } },
+  "vary": { "params": { "height": [0, 2], "tint": [0, 2], "moss": [0, 2] }, "shift": 2 },
+  "finish": { "selout": true, "dither": "bayer4", "outline": "tinted" },
+  "shadow": "auto",
+  "ops": [
+    { "op": "shape", "id": "base", "role": "body", "mat": "$stone", "light": "none", "shade": { "kind": "flat", "step": 2, "texture": "brick" }, "tree": { "kind": "roundBox", "c": [10, 23], "half": [5.5, 2.5], "r": 1 } },
+    { "op": "rect", "id": "post_s", "role": "body", "mat": "$stone", "x": 7, "y": 15, "w": 6, "h": 7, "shade": { "kind": "flat", "step": 3, "noise": { "kind": "vnoise", "scale": 3, "amp": 0.16 } }, "when": { "param": "height", "eq": 0 } },
+    { "op": "rect", "id": "post_m", "role": "body", "mat": "$stone", "x": 7, "y": 13, "w": 6, "h": 9, "shade": { "kind": "flat", "step": 3, "noise": { "kind": "vnoise", "scale": 3, "amp": 0.16 } }, "when": { "param": "height", "eq": 1 } },
+    { "op": "rect", "id": "post_t", "role": "body", "mat": "$stone", "x": 7, "y": 11, "w": 6, "h": 11, "shade": { "kind": "flat", "step": 3, "noise": { "kind": "vnoise", "scale": 3, "amp": 0.16 } }, "when": { "param": "height", "eq": 2 } },
+    { "op": "rect", "id": "lamp_w0", "role": "trim", "mat": "$warm", "x": 7, "y": 10, "w": 6, "h": 5, "shade": { "kind": "sphere" }, "when": { "param": "tint", "eq": 0 } },
+    { "op": "rect", "id": "lamp_c0", "role": "trim", "mat": "$cool", "x": 7, "y": 10, "w": 6, "h": 5, "shade": { "kind": "sphere" }, "when": { "param": "tint", "eq": 1 } },
+    { "op": "rect", "id": "lamp_r0", "role": "trim", "mat": "$rose", "x": 7, "y": 10, "w": 6, "h": 5, "shade": { "kind": "sphere" }, "when": { "param": "tint", "eq": 2 } },
+    { "op": "shape", "id": "cap_s", "role": "roof", "mat": "$cap", "light": "none", "shade": { "kind": "flat", "step": 3, "texture": "shingle" }, "tree": { "kind": "roofGable", "x": 4, "y": 5, "w": 12, "h": 6, "overhang": 1, "peak": 0 }, "when": { "param": "height", "eq": 0 } },
+    { "op": "shape", "id": "cap_m", "role": "roof", "mat": "$cap", "light": "none", "shade": { "kind": "flat", "step": 3, "texture": "shingle" }, "tree": { "kind": "roofGable", "x": 3, "y": 4, "w": 14, "h": 6, "overhang": 1, "peak": 0 }, "when": { "param": "height", "eq": 1 } },
+    { "op": "shape", "id": "cap_t", "role": "roof", "mat": "$cap", "light": "none", "shade": { "kind": "flat", "step": 3, "texture": "shingle" }, "tree": { "kind": "roofGable", "x": 3, "y": 3, "w": 14, "h": 7, "overhang": 1, "peak": 0 }, "when": { "param": "height", "eq": 2 } },
+    { "op": "put", "id": "moss_a", "role": "trim", "mat": "$moss", "step": 4, "points": [[5, 22], [6, 22], [6, 23], [13, 23], [14, 23]], "when": { "param": "moss", "gte": 1 } },
+    { "op": "put", "id": "moss_b", "role": "trim", "mat": "$moss", "step": 6, "points": [[5, 21], [14, 22], [8, 17], [11, 18]], "when": { "param": "moss", "gte": 2 } }
+  ]
+}
diff --git a/src/art/debug-panels.ts b/src/art/debug-panels.ts
index 63c0b90..26e3c61 100644
--- a/src/art/debug-panels.ts
+++ b/src/art/debug-panels.ts
@@ -5,6 +5,8 @@ import { gateReadability1x } from "./readability.ts";
 import { bakeRecipeInspect, NO_OP } from "./recipe-inspect.ts";
 import { RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, validateArtRecipe, type RecipeFail } from "./recipe-validate.ts";
 import { type RecipeParamValues } from "./recipe-bake.ts";
+import { mulberry32, rollVaryParams } from "./recipe-vary.ts";
+export { mulberry32 };
 import { sha256Hex } from "./ref-palette.ts";
 export type PanelPixels = { readonly w: number; readonly h: number; readonly rgba: Uint8Array };
 export type PanelId = "silhouette" | "valueCheck" | "stageZoom" | "onionFoot" | "opId" | "lintOverlay";
@@ -150,16 +152,6 @@ export function canonicalJson(v: unknown): string {
   return text === undefined ? NULL_TEXT : text;
 }
 export const recipeCanonicalHash = (doc: unknown): string => sha256Hex(new TextEncoder().encode(canonicalJson(doc)));
-export function mulberry32(seed: number): () => number {
-  let a = seed >>> ZERO;
-  return () => {
-    a = (a + 0x6d2b79f5) >>> ZERO;
-    let t = a;
-    t = Math.imul(t ^ (t >>> 15), t | ONE);
-    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
-    return (t ^ (t >>> 14)) >>> ZERO;
-  };
-}
 export function variantSeed(canonicalHash: string, baseSeed: number, slot: number): number {
   const hex = sha256Hex(new TextEncoder().encode(canonicalHash + ":" + String(baseSeed) + ":" + String(slot)));
   return Number.parseInt(hex.slice(ZERO, D.hashWordHex), SHIFT);
@@ -170,11 +162,12 @@ export function rollVariants(doc: unknown, params: RecipeParamValues | undefined
   const baseSeed = seed === undefined ? RECIPE_DEFAULT_SEED : seed >>> ZERO, canonicalHash = recipeCanonicalHash(doc), given = params ?? NO_PARAMS;
   const variants: VariantCandidate[] = [];
   for (let slot = ZERO; slot < D.variantsCount; slot++) {
-    const vs = variantSeed(canonicalHash, baseSeed, slot), seen = bakeRecipeInspect(checked.recipe, params, vs, tile);
+    const vs = variantSeed(canonicalHash, baseSeed, slot), slotParams = rollVaryParams(checked.recipe, given, vs);
+    const seen = bakeRecipeInspect(checked.recipe, slotParams, vs, tile);
     if (!seen.ok) return seen;
     const health = lintArtHealth(seen.baked, seen.attribution), read = gateReadability1x(seen.baked, seen.attribution);
     const reasons = [...health.findings.filter((f) => f.severity !== "info").map((f) => f.code), ...read.reasons];
-    variants.push({ slot, seed: vs, params: { ...given }, rgba: seen.baked.rgba, w: seen.baked.w, h: seen.baked.h, keeper: health.ok && read.pass, reasons });
+    variants.push({ slot, seed: vs, params: slotParams, rgba: seen.baked.rgba, w: seen.baked.w, h: seen.baked.h, keeper: health.ok && read.pass, reasons });
   }
   return { ok: true, canonicalHash, variants };
 }
diff --git a/src/art/index.ts b/src/art/index.ts
index b8adae6..0dc3b88 100644
--- a/src/art/index.ts
+++ b/src/art/index.ts
@@ -23,3 +23,4 @@ export { LINT_SEAM_DELTA_MAX, TILE_SEAMLESS_DEFAULTS, TILE_VARIANTS, bakeRecipeS
 export { AUTOTILE_DITHER_WIDTH, AUTOTILE_REF_TILE, AUTOTILE_SKIRT_PX, BLOB47_MASKS, autotileBorderSeam, autotileTile, bakeAutotile, bakeAutotileDoc, canonicalBlobMask, type AutotileAtlas } from "./autotile.ts";
 export { CLEAN_EDGE_ALPHA_EPS, CLEAN_EDGE_DIST_SCALE, CLEAN_EDGE_MAX_DIM, CLEAN_EDGE_MAX_SCALE, CLEAN_EDGE_MIN_CONTRAST, CLEAN_EDGE_MIN_SCALE, CLEAN_EDGE_ROTATE_DEFAULT_SCALE, CLEAN_EDGE_ROTATE_KEEP_MAX_SIDE, CLEAN_EDGE_SIM_T, CLEAN_EDGE_WEIGHTS, PORTRAIT_DEFAULT_MODE, PORTRAIT_MAX_SIDE, cleanEdgeCanRotate, cleanEdgeRotate, cleanEdgeUpscale, portraitPixels, type CleanEdgeImage, type CleanEdgeRotateOptions, type CleanEdgeSource, type PortraitMode } from "./clean-edge.ts";
 export { CVD_DEFAULTS, COLOUR_LINT_DELTA_E_MIN, CVD_MODES, CVD_SAFE_SWATCHES, cvdPairVerdict, deltaE00, simulateCvd, simulateCvdPixels, type CvdDeltaE00, type CvdLevel, type CvdLowest, type CvdMode, type CvdPairVerdict, type CvdPixels, type CvdRgb, type CvdSafeSwatch, type CvdView } from "./cvd.ts";
+export { NO_SHIFT, VARY_DEFAULTS, deriveVaryShift, rollVaryParams, varyDraw, wrapCoord, type VaryShift } from "./recipe-vary.ts";
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index e7f2bf9..bd89e80 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -5,6 +5,7 @@ import { colourise, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 import { applyV2Op, mirrorOverEvals, mirrorShade, resolveV2Mats, v2ShadowAuto, type V2State } from "./recipe-v2-ops.ts";
 import { autoShadow, mirrorAxis, mirrorOwned, placeAt, registerAnchors, resolveAt, shadowPivot, writtenBox, type AnchorBook } from "./sockets.ts";
 import { finishV2, v2FinishWanted } from "./recipe-finish.ts";
+import { deriveVaryShift, NO_SHIFT, wrapCoord, type VaryShift } from "./recipe-vary.ts";
 import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
 export type RecipeParamValues = Readonly<Record<string, string | number | boolean>>;
 export type RecipeWarning = { readonly code: "recipeParamInvalid"; readonly param: string; readonly reason: string };
@@ -39,8 +40,9 @@ export function resolveParams(recipe: ArtRecipe, raw?: RecipeParamValues): { rea
 }
 export const canonicalParams = (recipe: ArtRecipe, raw?: RecipeParamValues): string => JSON.stringify(resolveParams(recipe, raw).resolved);
 const whenPasses = (w: ArtRecipeWhen | undefined, r: Readonly<Record<string, string | number | boolean>>): boolean => w === undefined || ((w.eq === undefined || r[w.param] === w.eq) && (w.gte === undefined || (typeof r[w.param] === "number" && (r[w.param] as number) >= w.gte)) && (w.lte === undefined || (typeof r[w.param] === "number" && (r[w.param] as number) <= w.lte)));
-function shadeCell(sh: ArtRecipeShade, mat: string, x: number, y: number, nx: number, ny: number, seed: number): readonly [number, number] {
-  const n = sh.noise === undefined ? 0 : ((sh.noise.kind === "vnoise" ? vnoise(x, y, sh.noise.scale, seed + (sh.noise.salt === undefined ? RECIPE_DEFAULT_SALT : sh.noise.salt)) : fbm(x, y, sh.noise.scale, seed + (sh.noise.salt === undefined ? RECIPE_DEFAULT_SALT : sh.noise.salt), sh.noise.octaves === undefined ? RECIPE_DEFAULT_OCTAVES : sh.noise.octaves)) - 0.5) * 2 * sh.noise.amp;
+function shadeCell(sh: ArtRecipeShade, mat: string, x: number, y: number, nx: number, ny: number, seed: number, shift: VaryShift = NO_SHIFT, seamless = false, w = 0, h = 0): readonly [number, number] {
+  const sx = shift.dx === 0 ? x : seamless ? wrapCoord(x + shift.dx, w) : x + shift.dx, sy = shift.dy === 0 ? y : seamless ? wrapCoord(y + shift.dy, h) : y + shift.dy;
+  const n = sh.noise === undefined ? 0 : ((sh.noise.kind === "vnoise" ? vnoise(sx, sy, sh.noise.scale, seed + (sh.noise.salt === undefined ? RECIPE_DEFAULT_SALT : sh.noise.salt)) : fbm(sx, sy, sh.noise.scale, seed + (sh.noise.salt === undefined ? RECIPE_DEFAULT_SALT : sh.noise.salt), sh.noise.octaves === undefined ? RECIPE_DEFAULT_OCTAVES : sh.noise.octaves)) - 0.5) * 2 * sh.noise.amp;
   const top = ramp(mat).length - 1;
   if (sh.kind === "flat") return "step" in sh ? (n === 0 ? [clamp(sh.step, 0, top), 0] : [-1, clamp(sh.step / Math.max(top, 1) + n, 0, 1)]) : [-1, clamp(sh.shade + n, 0, 1)];
   if (sh.kind === "sphere") {
@@ -83,6 +85,8 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     }
     return true;
   };
+  const shift = v2 ? deriveVaryShift(v2doc, seed) : NO_SHIFT, seamless = v2 && typeof v2doc["tile"] === "object" && v2doc["tile"] !== null && (v2doc["tile"] as Record<string, unknown>)["seamless"] === true;
+  const shadeAt = shift.dx !== 0 || shift.dy !== 0 ? (s: ArtRecipeShade, m: string, x: number, y: number, nx: number, ny: number, sd: number): readonly [number, number] => shadeCell(s, m, x, y, nx, ny, sd, shift, seamless, w, h) : shadeCell;
   const book: AnchorBook | null = v2 ? registerAnchors(v2doc, w, h, foot) : null;
   const applyOp = (rawOp: ArtRecipeOp): boolean | RecipeFail => {
     let op = rawOp;
@@ -97,7 +101,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
       }
       v2s.writes = writes;
       curLayer = typeof src["layer"] === "string" ? src["layer"] : null;
-      const r = applyV2Op(placed, v2doc, { w, h, mat, step, sh, nolin, sink, ownLayer, layer: curLayer, owner, op: curOp }, v2s, resolved, shadeCell, seed);
+      const r = applyV2Op(placed, v2doc, { w, h, mat, step, sh, nolin, sink, ownLayer, layer: curLayer, owner, op: curOp }, v2s, resolved, shadeAt, seed);
       if (r === "skip") return true;
       if (r !== "v1") {
         writes = v2s.writes;
@@ -134,7 +138,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
       const ry0 = Math.max(op.y, 0), ry1 = Math.min(op.y + op.h, h), rx0 = Math.max(op.x, 0), rx1 = Math.min(op.x + op.w, w);
       for (let y = ry0; y < ry1; y++) {
         for (let x = rx0; x < rx1; x++) {
-          const [st, sv] = shadeCell(op.shade, op.mat, x + 0.5, y + 0.5, ((x - op.x + 0.5) / op.w) * 2 - 1, ((y - op.y + 0.5) / op.h) * 2 - 1, seed);
+          const [st, sv] = shadeAt(op.shade, op.mat, x + 0.5, y + 0.5, ((x - op.x + 0.5) / op.w) * 2 - 1, ((y - op.y + 0.5) / op.h) * 2 - 1, seed);
           if (!putPx(x, y, op.mat, st, sv)) return false;
         }
       }
@@ -146,7 +150,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
         for (let x = ex0; x <= ex1; x++) {
           const nx = (x + 0.5 - op.cx) / op.rx, ny = (y + 0.5 - op.cy) / op.ry;
           if (nx * nx + ny * ny > 1) continue;
-          const [st, sv] = shadeCell(op.shade, op.mat, x + 0.5, y + 0.5, nx, ny, seed);
+          const [st, sv] = shadeAt(op.shade, op.mat, x + 0.5, y + 0.5, nx, ny, seed);
           if (!putPx(x, y, op.mat, st, sv)) return false;
         }
       }
@@ -190,7 +194,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
     const budget = { writes };
     let over = false;
     const relight = (sx: number, sy: number, dx: number, dy: number): readonly [number, number] | null => {
-      const lit = mirrorShade(placed as Record<string, unknown>, v2doc, v2s, shadeCell, seed, sx, sy, dx, dy);
+      const lit = mirrorShade(placed as Record<string, unknown>, v2doc, v2s, shadeAt, seed, sx, sy, dx, dy);
       over = over || mirrorOverEvals(lit);
       return lit;
     };
@@ -218,7 +222,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
       book.boxes.set(src["id"], skipped ? null : writtenBox(owner, before, oi, w, src["op"] === "carve"));
     }
   }
-  const sprite: Sprite = { w, h, foot, mat, step, sh, nolin }, rgba = v2 && v2FinishWanted(v2doc, recipe.ops) ? finishV2(sprite, v2doc, recipe.ops, owner, seed) : colourise(sprite);
+  const sprite: Sprite = { w, h, foot, mat, step, sh, nolin }, rgba = v2 && v2FinishWanted(v2doc, recipe.ops) ? finishV2(sprite, v2doc, recipe.ops, owner, seed, shift, seamless) : colourise(sprite);
   if (v2 && v2ShadowAuto(recipe.shadow) && book !== null) {
     shadow = autoShadow(mat, w, shadowPivot(book, foot));
   }
diff --git a/src/art/recipe-finish.ts b/src/art/recipe-finish.ts
index 52e1060..7a7ea4d 100644
--- a/src/art/recipe-finish.ts
+++ b/src/art/recipe-finish.ts
@@ -3,6 +3,7 @@ import { PALETTE, ramp, rgb, type Rgb } from "./palette.ts";
 import { applyFinishSelOutAo, type FinishOptions } from "./sel-out.ts";
 import { bayerStep, textureOffset, type TextureKind } from "./shade-modes.ts";
 import { colourise, outlineOf, type Sprite } from "./sprite.ts";
+import { NO_SHIFT, wrapCoord, type VaryShift } from "./recipe-vary.ts";
 /** v2 finish wiring (A2-1c): per-op shade.texture / shade.dither after the ops, then the CN-037 section 6 finish order sel-out, AO, dither, outer outline. v2 documents only; v1 bakes never call this module. */
 export type Obj = Record<string, unknown>;
 /** Named defaults (Law 12). The ink outline colour is PALETTE.outline.colour (#2a1630), the DSK v2 data contract ink colour. */
@@ -36,34 +37,37 @@ const put = (rgba: Uint8Array, i: number, c: Rgb): void => {
   rgba.set([c[RED], c[GREEN], c[BLUE]], i * STRIDE);
 };
 /** Per-op shade modes on the pixels each op still owns: dither picks the step from the continuous shade with Bayer 4x4, then texture adds its -1/0/+1 offset. The result is a locked step. */
-function opShadeModes(s: Sprite, step: number[], owner: Int16Array, ops: readonly unknown[], seed: number): void {
+function opShadeModes(s: Sprite, step: number[], owner: Int16Array, ops: readonly unknown[], seed: number, shift: VaryShift, seamless: boolean): void {
+  const hasShift = shift.dx !== ZERO || shift.dy !== ZERO;
   for (let i = ZERO; i < owner.length; i++) {
     const o = owner[i] ?? NO_OP, m = at(s.mat, i), sh = o === NO_OP || m === null ? null : shadeOf(ops[o]);
     if (sh === null || m === null || !shaded(ops[o])) {
       continue;
     }
-    const x = i % s.w, y = Math.floor(i / s.w), n = ramp(m).length, [cont, shown] = shadeAt(s, i, m);
-    const dithered = sh["dither"] === "bayer4" ? bayerStep(cont, x, y, n) : shown, tex = sh["texture"];
-    const off = typeof tex === "string" && TEXTURES.has(tex) ? textureOffset(tex as TextureKind, x, y, { seed, opIndex: o }) : ZERO;
+    const x = i % s.w, y = Math.floor(i / s.w), sx = hasShift ? (seamless ? wrapCoord(x + shift.dx, s.w) : x + shift.dx) : x, sy = hasShift ? (seamless ? wrapCoord(y + shift.dy, s.h) : y + shift.dy) : y;
+    const n = ramp(m).length, [cont, shown] = shadeAt(s, i, m), dithered = sh["dither"] === "bayer4" ? bayerStep(cont, sx, sy, n) : shown, tex = sh["texture"];
+    const texOpts = hasShift && seamless ? { seed, opIndex: o, wrap: { w: s.w, h: s.h } } : { seed, opIndex: o };
+    const off = typeof tex === "string" && TEXTURES.has(tex) ? textureOffset(tex as TextureKind, sx, sy, texOpts) : ZERO;
     step[i] = clamp(dithered + off, ZERO, n - ONE);
   }
 }
 /** Whole-sprite finish dither on the pre-outline RGBA: each authored pixel takes bayerStep of its continuous ramp position (a locked or sel-out/AO step is its own position, so it stays). */
-function finishDither(w: number, h: number, rgba: Uint8Array, mat: readonly (string | null)[], step: readonly number[], sh: readonly number[], nolin: readonly boolean[], owner: Int16Array): void {
-  const s: Sprite = { w, h, foot: [ZERO, ZERO], mat, step, sh, nolin };
+function finishDither(w: number, h: number, rgba: Uint8Array, mat: readonly (string | null)[], step: readonly number[], sh: readonly number[], nolin: readonly boolean[], owner: Int16Array, shift: VaryShift, seamless: boolean): void {
+  const s: Sprite = { w, h, foot: [ZERO, ZERO], mat, step, sh, nolin }, hasShift = shift.dx !== ZERO || shift.dy !== ZERO;
   for (let i = ZERO; i < owner.length; i++) {
     const m = at(mat, i);
     if (m === null || (owner[i] ?? NO_OP) === NO_OP || (rgba[i * STRIDE + ALPHA] ?? F.clear) === F.clear) {
       continue;
     }
-    const colours = ramp(m), [cont] = shadeAt(s, i, m), next = bayerStep(cont, i % w, Math.floor(i / w), colours.length);
+    const x = i % w, y = Math.floor(i / w), sx = hasShift ? (seamless ? wrapCoord(x + shift.dx, w) : x + shift.dx) : x, sy = hasShift ? (seamless ? wrapCoord(y + shift.dy, h) : y + shift.dy) : y;
+    const colours = ramp(m), [cont] = shadeAt(s, i, m), next = bayerStep(cont, sx, sy, colours.length);
     put(rgba, i, colours[next] ?? NO_RGB);
   }
 }
 /** Runs the v2 finish for one baked sprite and returns the final RGBA. Order: per-op shade modes, colourise, sel-out, AO, finish dither, outer outline (tinted or ink). Inputs are never mutated. */
-export function finishV2(sprite: Sprite, doc: Obj, ops: readonly unknown[], owner: Int16Array, seed: number): Uint8Array {
+export function finishV2(sprite: Sprite, doc: Obj, ops: readonly unknown[], owner: Int16Array, seed: number, shift: VaryShift = NO_SHIFT, seamless = false): Uint8Array {
   const { w, h, mat, nolin } = sprite, step = [...sprite.step], fin = finishOf(doc);
-  opShadeModes(sprite, step, owner, ops, seed);
+  opShadeModes(sprite, step, owner, ops, seed, shift, seamless);
   const shadedSprite: Sprite = { ...sprite, step }, full = colourise(shadedSprite), edge = outlineOf(shadedSprite), rgba = full.slice();
   for (let i = ZERO; i < edge.length; i++) {
     if (at(mat, i) === null) {
@@ -76,7 +80,7 @@ export function finishV2(sprite: Sprite, doc: Obj, ops: readonly unknown[], owne
   const so = sel || ao !== undefined ? applyFinishSelOutAo({ w, h, rgba, mat, step, opIndex: owner }, finishOpts, roles) : null;
   const out = so === null ? rgba : so.rgba, outStep = so === null ? step : so.step;
   if (fin?.["dither"] === "bayer4") {
-    finishDither(w, h, out, mat, outStep, sprite.sh, nolin, owner);
+    finishDither(w, h, out, mat, outStep, sprite.sh, nolin, owner, shift, seamless);
   }
   const ink = (fin?.["outline"] ?? F.outline) === "ink" ? rgb(PALETTE.outline.colour) : null;
   for (let i = ZERO; i < edge.length; i++) {
diff --git a/src/art/recipe-vary.ts b/src/art/recipe-vary.ts
new file mode 100644
index 0000000..efd7d90
--- /dev/null
+++ b/src/art/recipe-vary.ts
@@ -0,0 +1,61 @@
+/** Roll 4 vary helpers (A2-1k, CN-038 section 6, DSK roll4-vary-rulings.md): Mulberry32 PRNG, bounded vary.params rolls, and deterministic bake-side vary.shift derivation. Zero imports, zero I/O. */
+export type VaryShift = { readonly dx: number; readonly dy: number };
+export const VARY_DEFAULTS = {
+  zero: 0, one: 1, v2: 2, shiftDefault: 0, twoPow32: 4294967296,
+  mulStep: 0x6d2b79f5, mulBit15: 15, mulBit7: 7, mulBit14: 14, mulOr: 61,
+} as const;
+export const NO_SHIFT: VaryShift = { dx: VARY_DEFAULTS.zero, dy: VARY_DEFAULTS.zero };
+const D = VARY_DEFAULTS;
+const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
+export function mulberry32(seed: number): () => number {
+  let a = seed >>> D.zero;
+  return () => {
+    a = (a + D.mulStep) >>> D.zero;
+    let t = a;
+    t = Math.imul(t ^ (t >>> D.mulBit15), t | D.one);
+    t ^= t + Math.imul(t ^ (t >>> D.mulBit7), t | D.mulOr);
+    return (t ^ (t >>> D.mulBit14)) >>> D.zero;
+  };
+}
+/** CN-038 section 6 integer draw in [min, max] from a uint32 Mulberry32 output u. */
+export const varyDraw = (u: number, min: number, max: number): number => min + Math.floor((u / D.twoPow32) * (max - min + D.one));
+/** Positive modulo wrap for seamless pattern coordinates. */
+export const wrapCoord = (v: number, span: number): number => ((v % span) + span) % span;
+function varyBlock(doc: unknown): Record<string, unknown> | null {
+  if (!isObj(doc) || doc["formatVersion"] !== D.v2 || !isObj(doc["vary"])) return null;
+  return doc["vary"];
+}
+function sortedVaryParams(va: Record<string, unknown>): readonly (readonly [string, number, number])[] {
+  const vp = va["params"];
+  if (!isObj(vp)) return [];
+  const out: (readonly [string, number, number])[] = [];
+  for (const k of Object.keys(vp).sort()) {
+    const pair = vp[k];
+    if (Array.isArray(pair) && typeof pair[D.zero] === "number" && typeof pair[D.one] === "number") {
+      out.push([k, pair[D.zero], pair[D.one]]);
+    }
+  }
+  return out;
+}
+/** Roll 4 per-slot params: starts Mulberry32 at slotSeed and overrides each vary.params key in sorted order. Returns a fresh copy; never mutates base. */
+export function rollVaryParams(doc: unknown, base: Readonly<Record<string, string | number | boolean>>, slotSeed: number): Record<string, string | number | boolean> {
+  const out: Record<string, string | number | boolean> = { ...base }, va = varyBlock(doc);
+  if (va === null) return out;
+  const entries = sortedVaryParams(va);
+  if (entries.length === D.zero) return out;
+  const next = mulberry32(slotSeed);
+  for (const [k, min, max] of entries) {
+    out[k] = varyDraw(next(), min, max);
+  }
+  return out;
+}
+/** Bake-side vary.shift derivation (DSK roll4-vary-rulings.md section 1): starts Mulberry32 at seed, discards one draw per sorted vary.params key, then draws dx and dy in [-shift, shift]. Absent or 0 shift returns NO_SHIFT. */
+export function deriveVaryShift(doc: unknown, seed: number): VaryShift {
+  const va = varyBlock(doc);
+  if (va === null) return NO_SHIFT;
+  const raw = va["shift"], shift = typeof raw === "number" && Number.isInteger(raw) && raw > D.shiftDefault ? raw : D.shiftDefault;
+  if (shift === D.shiftDefault) return NO_SHIFT;
+  const next = mulberry32(seed), skip = sortedVaryParams(va).length;
+  for (let i = D.zero; i < skip; i++) next();
+  return { dx: varyDraw(next(), -shift, shift), dy: varyDraw(next(), -shift, shift) };
+}
diff --git a/src/art/tile-seamless.ts b/src/art/tile-seamless.ts
index f81682e..dfa904b 100644
--- a/src/art/tile-seamless.ts
+++ b/src/art/tile-seamless.ts
@@ -2,12 +2,13 @@ import { at, band, hash2 } from "./blocks.ts";
 import { PALETTE, ramp } from "./palette.ts";
 import { bakeRecipe, type BakeResult, type RecipeParamValues } from "./recipe-bake.ts";
 import { RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, type RecipeFail } from "./recipe-validate.ts";
+import { deriveVaryShift, NO_SHIFT, type VaryShift } from "./recipe-vary.ts";
 export const TILE_VARIANTS = 4, TILE_NOISE_SCALE = 6, TILE_TORUS_RADIUS = 1, TILE_HASH_SPAN = 4294967296, TILE_VARIANT_DEFAULT = 1, TILE_NOT_DECLARED = false, LINT_SEAM_DELTA_MAX = 0;
 export const TILE_SEAMLESS_DEFAULTS = { seed: RECIPE_DEFAULT_SEED, variant: 0, scale: TILE_NOISE_SCALE, octaves: RECIPE_DEFAULT_OCTAVES, kind: "fbm", mat: "grass", cell: 0 } as const;
 const D = TILE_SEAMLESS_DEFAULTS, ZERO = 0, ONE = 1, MIN_DIM = 1, STRIDE = 4, OPAQUE = 255, TAU = Math.PI * 2, OCTAVES_MAX = 8, HALF = 0.5;
 const HASH_X = 374761393, HASH_Y = 668265263, HASH_Z = 1442695041, HASH_W = 2246822519, HASH_S = 3266489917, HASH_MIX = 1274126177;
 export type TorusNoiseOptions = { readonly kind?: "vnoise" | "fbm"; readonly scale?: number; readonly octaves?: number };
-export type SeamlessTileOptions = TorusNoiseOptions & { readonly w: number; readonly h: number; readonly seed?: number; readonly variant?: number; readonly mat?: string };
+export type SeamlessTileOptions = TorusNoiseOptions & { readonly w: number; readonly h: number; readonly seed?: number; readonly variant?: number; readonly mat?: string; readonly shift?: VaryShift };
 export type TileSeamSource = { readonly w: number; readonly h: number; readonly rgba: ArrayLike<number>; readonly sample: (x: number, y: number) => ArrayLike<number> };
 export type SeamlessTile = TileSeamSource & { readonly rgba: Uint8Array; readonly variant: number; readonly seed: number };
 export type TileCell = { readonly c: number; readonly r: number };
@@ -91,8 +92,9 @@ export function bakeSeamlessTile(options: SeamlessTileOptions): SeamlessTile {
   torusOpts(options);
   const w = options.w, h = options.h, variant = options.variant ?? D.variant, seed = (options.seed ?? D.seed) + variant;
   const colours = ramp(options.mat ?? D.mat), own = { ...options };
+  const sh = options.shift ?? NO_SHIFT;
   const sample = (x: number, y: number): readonly number[] => {
-    const c = at(colours, band(torusNoise(x, y, w, h, seed, own), colours.length));
+    const c = at(colours, band(torusNoise(x + sh.dx, y + sh.dy, w, h, seed, own), colours.length));
     return [c[ZERO], c[ONE], c[2], OPAQUE];
   };
   const rgba = new Uint8Array(w * h * STRIDE);
@@ -140,7 +142,7 @@ export function bakeRecipeSeamlessTile(doc: unknown, params: RecipeParamValues |
     return { ok: true, seamless: false, variant: ZERO, tile: null, baked };
   }
   const c = cell?.c ?? D.cell, r = cell?.r ?? D.cell, variant = tileVariant(c, r, base, flags.variants);
-  const made = bakeSeamlessTile({ w: baked.baked.w, h: baked.baked.h, seed: base, variant, mat: firstMat(doc) });
+  const made = bakeSeamlessTile({ w: baked.baked.w, h: baked.baked.h, seed: base, variant, mat: firstMat(doc), shift: deriveVaryShift(doc, base) });
   return { ok: true, seamless: true, variant, tile: made, baked };
 }
 /** EA ruling A2-1g-R1: compare the stored column 0 and row 0 with samples one step past each edge, column w and row h, on the same source. Alpha is included. */
diff --git a/tests/FLOOR b/tests/FLOOR
index 11ad811..fdd3a56 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1758
+1765
diff --git a/tests/art/a2-1k-roll4-vary.test.ts b/tests/art/a2-1k-roll4-vary.test.ts
new file mode 100644
index 0000000..dbbc7e1
--- /dev/null
+++ b/tests/art/a2-1k-roll4-vary.test.ts
@@ -0,0 +1,151 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import {
+  DEBUG_PANEL_DEFAULTS, NO_SHIFT, bakeRecipe, bakeRecipeInspect, bakeRecipeSeamlessTile,
+  deriveVaryShift, lintRecipe, mulberry32, paletteLockPixels, pickVariant,
+  recipeCanonicalHash, rollVariants, tileSeam, validateArtRecipe, variantSeed,
+} from "../../src/art/index.ts";
+import { readRecipeDoc } from "../../src/project/read/recipe.ts";
+
+const ROOT = fileURLToPath(new URL("../..", import.meta.url));
+const NO_VEC: readonly [number, readonly [number, number, number]] = [0, [0, 0, 0]];
+const TILE = 32, ZERO = 0, STRIDE = 4, ALPHA = 3, SEED_PROBE = 7, SEAMLESS_SEED = 5;
+const MOSS = JSON.parse(readFileSync(join(ROOT, "data/recipes/moss-crate@1.json"), "utf8")) as Record<string, unknown>;
+const LANTERN = JSON.parse(readFileSync(join(ROOT, "data/recipes/stone-lantern@1.json"), "utf8")) as Record<string, unknown>;
+const DEMO_LANTERN = readFileSync(join(ROOT, "data/templates/demo.tileproj/recipes/stone-lantern@1.json"), "utf8");
+const CN038_VECTORS: readonly (readonly [number, readonly [number, number, number]])[] = [
+  [579304887, [2229262207, 2041592542, 3898099608]], [2103023141, [1581644207, 1688439312, 456122127]],
+  [4000331814, [4056875948, 1937851906, 699854619]], [154446453, [3961266686, 1536702202, 3759094224]],
+];
+const alphaMask = (rgba: Uint8Array): number[] => {
+  const out: number[] = [];
+  for (let i = ALPHA; i < rgba.length; i += STRIDE) out.push((rgba[i] ?? ZERO) > ZERO ? 1 : ZERO);
+  return out;
+};
+const v2ShiftDoc = (shift: number | undefined, seamless = false): Record<string, unknown> => ({
+  kind: "art-recipe", formatVersion: 2, id: "shift-probe", version: 1, name: "Shift Probe", size: { w: 16, h: 16 }, foot: [8, 15],
+  materials: { stone: "stone", roof: "roof_slate" },
+  params: { a: { type: "int", default: 1, min: 0, max: 3 }, b: { type: "int", default: 0, min: 0, max: 2 } },
+  ...(shift === undefined ? {} : { vary: { params: { b: [0, 2], a: [0, 3] }, shift } }),
+  ...(seamless ? { tile: { seamless: true, variants: 1 } } : {}),
+  finish: { dither: "bayer4", outline: "tinted" },
+  ops: [
+    { op: "rect", id: "body", mat: "$stone", x: 2, y: 2, w: 12, h: 12, shade: { kind: "flat", step: 3, noise: { kind: "vnoise", scale: 2, amp: 0.25 } } },
+    { op: "rect", id: "top", mat: "$roof", x: 4, y: 4, w: 8, h: 8, shade: { kind: "flat", step: 3, texture: "shingle" } },
+  ],
+});
+
+test("A2-1k CN-038 Mulberry32 vector for moss-crate@1 slots 0..3 and v1 byte-identity", () => {
+  const hash = recipeCanonicalHash(MOSS), roll = rollVariants(MOSS, undefined, ZERO, TILE);
+  assert.equal(roll.ok, true);
+  if (!roll.ok) return;
+  for (let s = ZERO; s < DEBUG_PANEL_DEFAULTS.variantsCount; s++) {
+    const [wantSeed, wantDraws] = CN038_VECTORS[s] ?? NO_VEC;
+    const gotSeed = variantSeed(hash, ZERO, s), next = mulberry32(gotSeed);
+    assert.equal(gotSeed, wantSeed);
+    assert.deepEqual([next(), next(), next()], wantDraws);
+    assert.equal(roll.variants[s]?.seed, wantSeed);
+    assert.deepEqual(roll.variants[s]?.params, {});
+  }
+  const b1 = bakeRecipe(MOSS, undefined, ZERO, TILE), b2 = bakeRecipeInspect(MOSS, undefined, ZERO, TILE);
+  assert.equal(b1.ok && b2.ok, true);
+  if (!b1.ok || !b2.ok) return;
+  assert.deepEqual(b1.baked.rgba, b2.baked.rgba);
+});
+
+test("A2-1k preview variant and re-bake from saved {seed, params} produce byte-identical RGBA", () => {
+  const snap = JSON.stringify(LANTERN), caller = { height: 0 }, roll = rollVariants(LANTERN, caller, ZERO, TILE);
+  assert.equal(roll.ok, true);
+  if (!roll.ok) return;
+  assert.equal(roll.variants.length, DEBUG_PANEL_DEFAULTS.variantsCount);
+  for (const item of roll.variants) {
+    const pick = pickVariant(roll, item.slot);
+    assert.notEqual(pick, null);
+    if (pick === null) continue;
+    const rebake = bakeRecipe(LANTERN, pick.params, pick.seed, TILE), inspect = bakeRecipeInspect(LANTERN, pick.params, pick.seed, TILE);
+    assert.equal(rebake.ok && inspect.ok, true);
+    if (!rebake.ok || !inspect.ok) continue;
+    assert.deepEqual(rebake.baked.rgba, item.rgba);
+    assert.deepEqual(inspect.baked.rgba, item.rgba);
+    assert.equal(item.rgba.byteLength, item.w * item.h * STRIDE);
+  }
+  assert.equal(JSON.stringify(LANTERN), snap);
+  assert.deepEqual(caller, { height: 0 });
+});
+
+test("A2-1k shift 0 and shift absent are byte-identical to pre-slice v2 bake", () => {
+  const plain = v2ShiftDoc(undefined), zero = v2ShiftDoc(ZERO);
+  assert.deepEqual([deriveVaryShift(plain, SEED_PROBE), deriveVaryShift(zero, SEED_PROBE)], [NO_SHIFT, NO_SHIFT]);
+  const a = bakeRecipe(plain, undefined, SEED_PROBE, TILE), b = bakeRecipe(zero, undefined, SEED_PROBE, TILE);
+  assert.equal(a.ok && b.ok, true);
+  if (!a.ok || !b.ok) return;
+  assert.deepEqual(a.baked.rgba, b.baked.rgba);
+});
+
+test("A2-1k shift > 0 moves only pattern origins while silhouette, foot, and shadow stay put", () => {
+  const off = v2ShiftDoc(ZERO), on = v2ShiftDoc(2);
+  let foundSeed = -1;
+  for (let sd = ZERO; sd < 32; sd++) {
+    const sh = deriveVaryShift(on, sd);
+    if (sh.dx !== ZERO || sh.dy !== ZERO) {
+      foundSeed = sd;
+      break;
+    }
+  }
+  assert.notEqual(foundSeed, -1);
+  const a = bakeRecipe(off, undefined, foundSeed, TILE), b = bakeRecipe(on, undefined, foundSeed, TILE);
+  assert.equal(a.ok && b.ok, true);
+  if (!a.ok || !b.ok) return;
+  assert.deepEqual(alphaMask(a.baked.rgba), alphaMask(b.baked.rgba));
+  assert.deepEqual([a.baked.foot, a.baked.shadow], [b.baked.foot, b.baked.shadow]);
+  assert.notDeepEqual(a.baked.rgba, b.baked.rgba);
+});
+
+test("A2-1k seamless tile adds vary.shift before wrap and keeps tileSeam delta 0", () => {
+  const got = bakeRecipeSeamlessTile(v2ShiftDoc(2, true), undefined, SEAMLESS_SEED, TILE, { c: 1, r: 2 });
+  assert.equal(got.ok, true);
+  if (!got.ok || got.tile === null) return;
+  const seam = tileSeam(got.tile, true);
+  assert.deepEqual([seam.delta, seam.level], [ZERO, "pass"]);
+});
+
+test("A2-1k validator enforces CN-038 vary rules (recipeInvalid and recipeOverBudget)", () => {
+  const bads = [
+    { ...v2ShiftDoc(1), vary: { params: { nope: [0, 1] }, shift: 1 } },
+    { ...v2ShiftDoc(1), vary: { params: { a: [0, 9] }, shift: 1 } },
+    { ...v2ShiftDoc(1), vary: { params: { a: [2, 1] }, shift: 1 } },
+    { ...v2ShiftDoc(1), vary: { shift: 5 } },
+    { ...v2ShiftDoc(1), vary: { shift: 1, extra: true } },
+  ];
+  for (const d of bads) {
+    const r = validateArtRecipe(d);
+    assert.equal(r.ok ? "ok" : r.code, "recipeInvalid");
+  }
+  const manyP: Record<string, unknown> = {}, manyV: Record<string, unknown> = {};
+  for (let i = ZERO; i < 17; i++) {
+    manyP["p" + String(i)] = { type: "int", default: ZERO, min: ZERO, max: 2 };
+    manyV["p" + String(i)] = [ZERO, 2];
+  }
+  const over = validateArtRecipe({ ...v2ShiftDoc(1), params: manyP, vary: { params: manyV, shift: 1 } });
+  assert.equal(over.ok ? "ok" : over.code, "recipeOverBudget");
+});
+
+test("A2-1k shipped v2 starter stone-lantern@1 passes validate, lint, palette lock, and Roll 4 diversity", () => {
+  assert.equal(readFileSync(join(ROOT, "data/recipes/stone-lantern@1.json"), "utf8"), DEMO_LANTERN);
+  assert.equal(validateArtRecipe(LANTERN).ok && readRecipeDoc(LANTERN, "stone-lantern", 1).ok, true);
+  const seen = bakeRecipeInspect(LANTERN, undefined, ZERO, TILE);
+  assert.equal(seen.ok, true);
+  if (!seen.ok) return;
+  assert.deepEqual(paletteLockPixels(seen.baked, seen.attribution), []);
+  const lint = lintRecipe(LANTERN, { seed: ZERO, tile: TILE });
+  assert.equal(lint.ok, true);
+  assert.deepEqual(lint.ok ? lint.checks.filter((c) => c.level === "fail") : null, []);
+  const roll = rollVariants(LANTERN, undefined, ZERO, TILE);
+  assert.equal(roll.ok, true);
+  if (!roll.ok) return;
+  assert.equal(new Set(roll.variants.map((v) => Buffer.from(v.rgba).toString("hex"))).size, DEBUG_PANEL_DEFAULTS.variantsCount);
+  assert.equal(new Set(roll.variants.map((v) => v.params["height"])).size >= 2 && new Set(roll.variants.map((v) => v.params["tint"])).size >= 2, true);
+});
diff --git a/tests/tools/f3b-pack.test.ts b/tests/tools/f3b-pack.test.ts
index 1c284e9..443e407 100644
--- a/tests/tools/f3b-pack.test.ts
+++ b/tests/tools/f3b-pack.test.ts
@@ -45,7 +45,7 @@ test("F3b template: every generated file is byte-equal to the generator's output
   const made = packTemplate(), want = new Set([...made.keys(), ...filesIn(SRC).map((p) => `${OUT}${p.slice(SRC.length)}`)]);
   assert.deepEqual(filesIn(OUT), [...want].sort());
   for (const rel of filesIn(OUT)) assert.ok(readFileSync(join(ROOT, rel)).equals(made.get(rel) ?? readFileSync(join(ROOT, `${SRC}${rel.slice(OUT.length)}`))), rel);
-  assert.equal(made.size, 19);
+  assert.equal(made.size, 20);
 });
 test("F3b generator refuses: an unknown or missing manifest row, a PNG sha256 mismatch, and a non-edge terrain with 47·v cells (QA D2 carry)", () => {
   refuses((rows) => rows.push({ ...rows[0], file: "pack/extra-32.png" }), /unknown manifest row pack\/extra-32\.png/);
diff --git a/tests/tools/m1-1e-starter.test.ts b/tests/tools/m1-1e-starter.test.ts
index c42ecff..9fb3be5 100644
--- a/tests/tools/m1-1e-starter.test.ts
+++ b/tests/tools/m1-1e-starter.test.ts
@@ -34,7 +34,7 @@ test("M1-1e starter pack: Empty is detected, Demo is not; starter baked objects
   const objs = starterObjects(empty.text).map((o) => o.id).sort();
   assert.deepEqual(objs, ["asset_07aac8f778572536", "asset_4e35d3f410735c07", "asset_fdf4ea322976111f"]);
   assert.deepEqual(starterObjects(demo.text), []);
-  assert.deepEqual(Object.keys(starterRecipes(empty.text)), ["recipes/moss-crate@1.json"]);
+  assert.deepEqual(Object.keys(starterRecipes(empty.text)).sort(), ["recipes/moss-crate@1.json", "recipes/stone-lantern@1.json"]);
   assert.deepEqual(Object.keys(starterFiles(demo.text)).sort(), Object.keys(demo.text).sort());
   assert.equal(starterRecipeDoc(demo.text, "recipes/none@1.json"), undefined);
 });
diff --git a/tools/project/pack-template.ts b/tools/project/pack-template.ts
index 98050b6..fa26419 100644
--- a/tools/project/pack-template.ts
+++ b/tools/project/pack-template.ts
@@ -88,6 +88,10 @@ export function packTemplate(root: string = ROOT): Map<string, Buffer> {
   if (hasRec) {
     out.set(`${OUT}/recipes/moss-crate@1.json`, readFileSync(recSrc));
   }
+  const v2Src = join(root, "data/recipes/stone-lantern@1.json");
+  if (existsSync(v2Src)) {
+    out.set(`${OUT}/recipes/stone-lantern@1.json`, readFileSync(v2Src));
+  }
   out.set(`${OUT}/${MAP}`, text(retile({ ...map, layers: [ground, ...layers.slice(1)], objects: nextObjs }, manifestOut)));
   for (const [rel, name] of Object.entries(UNITS)) out.set(`${OUT}/${rel}`, text({ ...read(root, `${SRC}/${rel}`), sprite: ids.get(name) }));
   return new Map([...out].sort((a, b) => (a[0] < b[0] ? -1 : 1)));
```
