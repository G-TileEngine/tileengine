# Step A2-1m1 — Per-op outline/sel-out opt-outs and recipe-level `finish.outline` `"none"`

- **Step:** Phase 1c.4, Step A2-1m1 (r1, ChatA only) — Non-UI. First half of plan row 13 (A2-1m), split accepted by CoS. A2-1m2 (`finish.holes`) is a later kit. v2 kit, rebased onto `23be4f41` after P-1 merged; replaces the first A2-1m1 kit.
- **Branch:** `step/a2-1m1-r1-chatA` (never push to `main`).
- **Base:** `origin/main` `23be4f411907ea96e2aa8eafacb79727934382a2` (or the docs-only commit that added `docs/maker/steps/step-a2-1m1.md`; find it with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1m1.md`). At kit time that lookup is empty because the guide is not on main yet. P-1 merged via PR #252 (`328cc69`), `tests/FLOOR` 1813. The kit was first built on `8d89ed077072625b9465a6b1d01bf1a68590c337`, then rebased onto `b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f`, and is now on `23be4f41`.
- **Expected trial tree:** `297edd015348e197cc976b497866d531bb85464c` on `23be4f41` (`tests/FLOOR` `1813` -> `1821`).
- **Environment:** `export TMPDIR=/tmp`
- **Step size:** 240 changed lines (+223 −17), within the <= 350 target and <= 400 hard cap.
- **Hand-back:** `handback/step-a2-1m1/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt` (the task text names `handoff/step-a2-1m1/r1/`; the repository convention used by every merged step, including SB-1c, is `handback/`, and `scripts/step-size.sh` excludes `handback/`).

## Specification

`docs/maker/phase-1c4-slice-plan.md` line 41, row 13 (A2-1m), split so this kit covers the per-op opt-outs and recipe-level outline `"none"`, and A2-1m2 covers `finish.holes`.

Specs, all on main at the base:

- `docs/maker/phase-1c4-slice-plan.md` row 13 (A2-1m), including PPL-R13.
- `handoff/change-notices/CN-039-art-recipe-edges-holes.md` (project-format r49), sections 2, 3, 4.1, 4.2 and 4.3.
- `handoff/change-notices/CN-039a-art-recipe-outline-none.md` (project-format r51), sections 2, 3, 4 and 5.
- `docs/qa/step-cn-039a-review.md`.
- `docs/maker/data/project-format.md` r51, §6.10.1.
- `docs/maker/phase-1c4-checklist.md` lines 20 and 105–109.

Fixture sources (not in the builder diff): UX `pelican-bike@1` (sha256 `f6f1d97e1aba8d40337e9926995c39b94283316e31e01bb4ff53ece6de8198c2`) and DSK `pelican-bike-cn039@1` (sha256 `86e3f8f261c534a205b929d40f0f86fd469a589c2ce1f6cc327243e1549efcd8`). The test fixture `tests/fixtures/a2-1m1/pelican-bike.json` is UX's `pelican-bike@1` written compactly (sha256 `dccce56d9cf06fa281784dea38c03fc3b0110483258f32485d6b8a178621cf4e`). DSK's variant is that same document plus `outline: false` on `frame_r`, `frame_b`, `frame_g`, `handlebars`, `crank` and `pelican_leg`, plus `finish.holes: "open"`. The test builds the opt-out-only variant from the fixture.

## Goal

- Flat per-op `outline?` and `selout?` booleans, default `true`, on `put`, `rect`, `ellipse`, `stamp`, `place` and `shape`. Not allowed on `carve` or `base`.
- `outline: false`: pixels whose final owner is that op do not seed the outer outline ring. This uses a separate per-pixel seed mask passed to `outlineOf`, never the sprite `nolin` flag, so the pixel keeps its own top/left rim.
- `selout: false`: pixels whose final owner is that op are not darkened by `finish.selout` or by contact AO, including AO at distance 2. They still count as neighbours and still cause darkening on adjacent back-part pixels.
- `finish.outline: "none"`: the engine draws no generated outline ring for the whole sprite, outside and inside enclosed holes. Authored pixels, including their rim, are unchanged. `"none"` overrides per-op `outline` whether it is `true`, `false` or absent. Per-op values are still validated and stored as written.
- The default of `finish.outline` stays the existing `FINISH_DEFAULTS.outline = "tinted"` in `src/art/recipe-finish.ts`. No second default constant.
- Both readers (`readRecipeDoc` and `validateArtRecipe`) share `checkRecipeV2`, so both report: `op[i] bad outline`, `op[i] bad selout`, `op[i] unknown key` (on `carve`, on `base`, or for a nested `edges`), and `bad finish` for any `finish.outline` other than `"tinted"`, `"ink"` or `"none"`. Order per op stays: op kind, unknown keys, then the new type checks, then the existing checks.
- Optional and additive. No `formatVersion` bump (stays 2). No lint or Art Health check changes. Thin strokes keep using the existing `capsule`: no new tree kind and no `stroke` role.
- v1 recipes are unchanged: `outline` or `selout` on a v1 op stays `op[i] unknown key`, and `finish` on a v1 document stays `unknown key`.

## Rulings

- **EA ruling A2M-R1:** no relaxed lint, 1× gate or Art Health checks for `"none"`. Before P-1, the pelican with `"none"` scored lint 75, with `readability1x` failing on `speckle`. Since P-1 merged, the pelican is unarmed and scores lint 100 with or without the outline. A test-only copy that marks `body_w` as `weapon` scores 100 with the outline and 75 with `"none"` (`readability1x` fails on `weaponMerged`); that 75 is a true report.
- **Split:** `finish.holes` is not part of this kit. `finish.holes` stays an unknown `finish` key, so both readers still reject it with `bad finish`. A2-1m2 adds `"fill"`/`"open"` and the message `bad finish holes`.
- **Named defaults (Law 12):** `OP_EDGE_DEFAULTS = { outline: true, selout: true }` in `src/art/recipe-finish.ts`. `finish.outline` keeps `FINISH_DEFAULTS.outline`.
- **Opt-out-only pelican count:** CN-039 §6 measured `outline: false` on the thin parts alone at **46** outline pixels cleared, and 94 only with `holes: "open"` as well. The trial bake measures **46** cleared, **0** added, **0** authored pixels changed. Opaque pixels go from 539 to 493. The trial opt-out bake equals DSK's `pelican-outline-false-thin-1x.png` pixel for pixel, and the before bake equals `pelican-before-1x.png`.
- **Explicit `"tinted"` and `"ink"`:** each is byte-identical to the same document with that value already stored, and explicit `"tinted"` is byte-identical to absent. Explicit `"ink"` is not the same picture as absent `"tinted"`, because ink and tinted rings use different colours; "byte-identical to absent" for `"ink"` means unchanged against the base engine, which the golden comparison confirms.

## Done means

1. A v2 painting op may carry `outline` and `selout` booleans. `true` equals absent. A non-boolean gives `op[i] bad outline` or `op[i] bad selout`. On `carve` or `base`, or as a nested `edges`, the reason is `op[i] unknown key`.
2. `finish.outline: "none"` is accepted on v2. Any other value, including `"None"`, stays `bad finish`. `finish.holes` stays `bad finish` until A2-1m2.
3. Both readers agree on every new parity case in `tests/fixtures/recipe-parity/cases.json`, and neither reader rewrites the stored document (Law 10).
4. `outline: false` removes only generated outline pixels seeded solely by that op. A non-authored pixel that also touches a seeding neighbour still becomes outline. `mirrorX` copies carry the source op's flags because they keep the source owner. A later op that repaints a pixel becomes its owner.
5. `selout: false` stops sel-out and AO darkening on that op's pixels only.
6. Pelican opt-out only: `outline: false` on the six thin parts clears **46** outline pixels, adds none, and changes **0** authored pixels. Lint stays 100.
7. Pelican `"none"`: **205** outline pixels removed, **0** authored pixels changed, lint 100 on this base after P-1; the same recipe with `body_w` marked `weapon` lints 75 (A2M-R1). With `"none"`, per-op `outline` `true`, `false` or absent on the thin parts all give the same pixels.
8. With the new keys absent, byte-identical: the v1 `moss-crate` bake `5c8bbaec…`, CRATE_32 `99ef690d…`, CRATE_48 `97047142…`, A2-1c lifted v2 == v1, `stone-lantern@1` (including no `nolin` rim change), and all 24 BG-1a fixture bakes. Hooded-mage and skeleton stay unchanged. Explicit `"tinted"` or the already stored outline value keeps those bakes byte-identical.
9. All gates pass: `npm run green` (`FLOOR 1821`), `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0, b2s 37 ok, f4b1 14 ok, and the A2-1k gate.

## Out of scope

- `finish.holes` (`"fill"` / `"open"`) and the message `bad finish holes`: A2-1m2.
- Any lint, 1× readability or Art Health rule change, including any relaxation for `"none"`.
- A new SDF tree kind or a `stroke` role.
- Docs, data recipes, goldens, play-stage frame or render modules, and the 7 permanent pins.
- P-1 (`src/art/readability.ts`), already merged in PR #252; this kit does not edit it.

## Files

| File | Action | Base blob SHA (`23be4f41`) | Trial blob SHA |
| --- | --- | --- | --- |
| `src/art/recipe-bake.ts` | edit (+2 −2) | `bd89e80893ef3853ee6596ab7f5158b435a98454` | `4bbb9c958cdc28e879bbb19dfad0391e7ee743d9` |
| `src/art/recipe-finish.ts` | edit (+19 −3) | `7a7ea4d339b02f131ef24d981255c6b4bf1d7306` | `3fcff0cd6b3630aaf27c6437098e42fceaa800b5` |
| `src/art/sel-out.ts` | edit (+5 −4) | `d9bccb9c8af4ec411ebba7da657d2cb4168cc429` | `b777a75cf434b32321582e93d6518b4918e1e5c5` |
| `src/art/sprite.ts` | edit (+5 −4) | `dfd5c5d413d9debdadd04c558e15f76febb616f5` | `82ceacae7a78377c81e02f6ebfec52a13e02df71` |
| `src/types/art-recipe-v2-grammar.ts` | edit (+6 −2) | `a51a3ed3a022997b886d4545bab159cbb51cbacd` | `cf6739432c368d51965c3c3486148860afef8e3d` |
| `tests/FLOOR` | edit (`1813` -> `1821`) | `b4a9699cfcab1ee4145ff528b45b79a9cb626b76` | `e2241f09f57159f14fbce70aea841c01d59c3caf` |
| `tests/art/a2-1m1-edges.test.ts` | new (+173 −0), 8 tests | — | `d23f2cf702897c0671e7cb3193fb0ef41abf2f52` |
| `tests/fixtures/a2-1m1/pelican-bike.json` | new (+1 −0), compact UX pelican | — | `fb5716bf3771ab7ad9dd4977ac2b872d5b11269e` |
| `tests/fixtures/recipe-parity/cases.json` | edit (+11 −1), 10 new cases | `65eb2077799dde398f25bec8629200f1bbefcfc7` | `2811534edbe566e9bbe6cae45672b48d0ccc46f7` |

## Rebase onto merged P-1

- A2-1m1 touches these `src/art` files: `src/art/recipe-bake.ts`, `src/art/recipe-finish.ts`, `src/art/sel-out.ts` and `src/art/sprite.ts`. It also touches `src/types/art-recipe-v2-grammar.ts`.
- P-1 touched `src/art/readability.ts` (`3e352fd2` -> `1998b36b`), `tests/FLOOR`, `tests/art/p-1-unarmed-readability.test.ts`, `tests/fixtures/p-1/body-base-b1@1.json` and its handback. The other files changed between `b5ea5de2` and `23be4f41` are documentation (project-format r52, CN-041 to CN-044, QA reviews).
- Rebase check on `23be4f41`: the only shared file is `tests/FLOOR`. P-1 left it at `1813`; this kit adds 8 tests and sets it to `1821`. There is no conflict with `readability.ts` or any other P-1 file, and every product-code hunk is identical to the first A2-1m1 kit.
- Keep P-1's `readability.ts` unchanged. `npm run green` runs `tests/art/p-1-unarmed-readability.test.ts` and `tests/art/a2-1n-roll4-gate.test.ts`, because readability reads outline attribution. The A2-1m1 lint assertion was updated for P-1's intentional change to unarmed readability; this kit changes no lint check.

## Architectural & style rules

- Rule 8: one statement per line. No `kind ===` (P2). `exactOptionalPropertyTypes` is on: optional masks are omitted, never set to `undefined`.
- Named defaults (Law 12). Stored data is never rewritten (Law 10). Bounded memory (Law 13): the masks are one boolean per pixel, allocated only when an op opts out.
- Keep `src/art` mode-blind. Nothing game-specific in `src/core` or `src/sim`.
- No trailing blank line at EOF.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Trial gate results

Run sequentially under the test lock on the rebased trial at `23be4f41`, with `TMPDIR=/tmp`.

- `npm run green`: exit 0; 1821 pass / 0 fail; `FLOOR 1821`; type checks, lint, dependency, state and law checks pass; check:diff findings 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0; 433 modules, 1457 dependencies, 0 violations.
- b2s: exit 0; 37 ok, SMOKE PASS; check 11 at 0 resizes at 390 and 360.
- f4b1: exit 0; 14 ok, SMOKE PASS.
- A2-1k gate: pass. Demo-map bakes from `objectsWithRecipes` on `data/templates/demo.tileproj` are byte-identical before and after. b2s check 11 stays at 0 resizes. No play-stage frame or render module changes. No phone rows are required.
- 7/7 permanent pins unchanged.
- Golden dump of moss-crate v1, lifted v2, `data/recipes/`, all 24 BG-1a fixtures, and explicit `"tinted"`/`"ink"` bakes: 100 lines, byte-identical between base and trial.

## Reference pixel measurements (trial build)

| Bake | Outline px cleared | Added | Authored px changed | Opaque px | Lint |
| --- | --- | --- | --- | --- | --- |
| pelican before (`pelican-bike@1`) | — | — | — | 539 | 100 |
| opt-out only, `outline: false` on the six thin parts | 46 | 0 | 0 | 493 | 100 |
| `finish.outline: "none"` | 205 | 0 | 0 | 334 | 75 |
| `"none"` plus per-op `outline` true or false | same as `"none"` | 0 | 0 | 334 | 75 |

DSK's 94 px figure is holes `"open"` plus the opt-outs, so it belongs to A2-1m2. The opt-out-only figure is 46, matching CN-039 §6.

## Gates & hand-back

Run with `export TMPDIR=/tmp`:

1. `npx depcruise --config .dependency-cruiser.cjs src tools` (exits 0)
2. `npx tsc --noEmit -p tsconfig.json && npx tsc -p tools/tsconfig.json --noEmit` (exit 0)
3. `npm run green` (`1821 pass / 0 fail`, `FLOOR 1821`, `check:diff 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`)
4. `node --test tests/art/a2-1m1-edges.test.ts tests/recipe-parity.test.ts tests/art/a2-1c-finish.test.ts tests/art/a1-1h-sel-out.test.ts`
5. Sequential smokes: b2s (37 ok `SMOKE PASS`, check 11 at 0 resizes) and f4b1 (14 ok `SMOKE PASS`).
6. A2-1k gate: demo-map bakes byte-identical, b2s check 11 at 0 resizes, frame path unchanged.
7. `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1m1.md)"` (<= 400 cap, target <= 350).
8. Commit `handback/step-a2-1m1/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt` on `step/a2-1m1-r1-chatA`.

## Reference diff

```diff
diff --git a/src/art/recipe-bake.ts b/src/art/recipe-bake.ts
index bd89e80..4bbb9c9 100644
--- a/src/art/recipe-bake.ts
+++ b/src/art/recipe-bake.ts
@@ -4,7 +4,7 @@ import { PALETTE, ramp } from "./palette.ts";
 import { colourise, type Shadow, type Sprite, type Tile } from "./sprite.ts";
 import { applyV2Op, mirrorOverEvals, mirrorShade, resolveV2Mats, v2ShadowAuto, type V2State } from "./recipe-v2-ops.ts";
 import { autoShadow, mirrorAxis, mirrorOwned, placeAt, registerAnchors, resolveAt, shadowPivot, writtenBox, type AnchorBook } from "./sockets.ts";
-import { finishV2, v2FinishWanted } from "./recipe-finish.ts";
+import { finishV2, opEdgeMask, v2FinishWanted } from "./recipe-finish.ts";
 import { deriveVaryShift, NO_SHIFT, wrapCoord, type VaryShift } from "./recipe-vary.ts";
 import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_WRITES, validateArtRecipe, type ArtRecipe, type ArtRecipeOp, type ArtRecipeParam, type ArtRecipeShade, type ArtRecipeWhen, type RecipeFail } from "./recipe-validate.ts";
 export type RecipeParamValues = Readonly<Record<string, string | number | boolean>>;
@@ -222,7 +222,7 @@ export function bakeRecipe(doc: unknown, params: RecipeParamValues | undefined,
       book.boxes.set(src["id"], skipped ? null : writtenBox(owner, before, oi, w, src["op"] === "carve"));
     }
   }
-  const sprite: Sprite = { w, h, foot, mat, step, sh, nolin }, rgba = v2 && v2FinishWanted(v2doc, recipe.ops) ? finishV2(sprite, v2doc, recipe.ops, owner, seed, shift, seamless) : colourise(sprite);
+  const sprite: Sprite = { w, h, foot, mat, step, sh, nolin }, rgba = v2 && v2FinishWanted(v2doc, recipe.ops) ? finishV2(sprite, v2doc, recipe.ops, owner, seed, shift, seamless) : colourise(sprite, v2 ? opEdgeMask(recipe.ops, owner, "outline") : undefined);
   if (v2 && v2ShadowAuto(recipe.shadow) && book !== null) {
     shadow = autoShadow(mat, w, shadowPivot(book, foot));
   }
diff --git a/src/art/recipe-finish.ts b/src/art/recipe-finish.ts
index 7a7ea4d..3fcff0c 100644
--- a/src/art/recipe-finish.ts
+++ b/src/art/recipe-finish.ts
@@ -8,6 +8,8 @@ import { NO_SHIFT, wrapCoord, type VaryShift } from "./recipe-vary.ts";
 export type Obj = Record<string, unknown>;
 /** Named defaults (Law 12). The ink outline colour is PALETTE.outline.colour (#2a1630), the DSK v2 data contract ink colour. */
 export const FINISH_DEFAULTS = { selout: false, dither: "none", outline: "tinted", autoStep: -1, noBias: 0, clear: 0 } as const;
+/** Named defaults (Law 12) for the CN-039 per-op edge flags: absent means the op seeds the outer outline and receives sel-out and AO darkening. */
+export const OP_EDGE_DEFAULTS = { outline: true, selout: true } as const;
 const NO_OP = -1, F = FINISH_DEFAULTS, STRIDE = 4, ALPHA = 3, RED = 0, GREEN = 1, BLUE = 2, ZERO = 0, ONE = 1;
 const TEXTURES: ReadonlySet<string> = new Set(["shingle", "brick", "bark", "leafCluster"]);
 const NO_RGB: Rgb = [ZERO, ZERO, ZERO];
@@ -64,11 +66,19 @@ function finishDither(w: number, h: number, rgba: Uint8Array, mat: readonly (str
     put(rgba, i, colours[next] ?? NO_RGB);
   }
 }
+/** Per-pixel mask of authored pixels whose final owner op sets `key` to false (CN-039). Undefined when no op opts out, so the default path is unchanged. */
+export function opEdgeMask(ops: readonly unknown[], owner: Int16Array, key: "outline" | "selout"): boolean[] | undefined {
+  const off = ops.map((op) => isObj(op) && op[key] === false && OP_EDGE_DEFAULTS[key]);
+  if (!off.includes(true)) {
+    return undefined;
+  }
+  return Array.from(owner, (o) => o !== NO_OP && off[o] === true);
+}
 /** Runs the v2 finish for one baked sprite and returns the final RGBA. Order: per-op shade modes, colourise, sel-out, AO, finish dither, outer outline (tinted or ink). Inputs are never mutated. */
 export function finishV2(sprite: Sprite, doc: Obj, ops: readonly unknown[], owner: Int16Array, seed: number, shift: VaryShift = NO_SHIFT, seamless = false): Uint8Array {
   const { w, h, mat, nolin } = sprite, step = [...sprite.step], fin = finishOf(doc);
   opShadeModes(sprite, step, owner, ops, seed, shift, seamless);
-  const shadedSprite: Sprite = { ...sprite, step }, full = colourise(shadedSprite), edge = outlineOf(shadedSprite), rgba = full.slice();
+  const shadedSprite: Sprite = { ...sprite, step }, noSeed = opEdgeMask(ops, owner, "outline"), full = colourise(shadedSprite, noSeed), edge = outlineOf(shadedSprite, noSeed), rgba = full.slice();
   for (let i = ZERO; i < edge.length; i++) {
     if (at(mat, i) === null) {
       rgba.fill(F.clear, i * STRIDE, i * STRIDE + STRIDE);
@@ -76,13 +86,19 @@ export function finishV2(sprite: Sprite, doc: Obj, ops: readonly unknown[], owne
   }
   const sel = fin?.["selout"] === true, ao = fin !== null && isObj(fin["ao"]) ? fin["ao"] : undefined;
   const roles = ops.map((op) => (isObj(op) && typeof op["role"] === "string" ? op["role"] : undefined));
-  const finishOpts: FinishOptions = ao === undefined ? { selout: sel } : { selout: sel, ao: typeof ao["radius"] === "number" ? { radius: ao["radius"] } : {} };
+  const exempt = opEdgeMask(ops, owner, "selout");
+  const baseOpts: FinishOptions = ao === undefined ? { selout: sel } : { selout: sel, ao: typeof ao["radius"] === "number" ? { radius: ao["radius"] } : {} };
+  const finishOpts: FinishOptions = exempt === undefined ? baseOpts : { ...baseOpts, exempt };
   const so = sel || ao !== undefined ? applyFinishSelOutAo({ w, h, rgba, mat, step, opIndex: owner }, finishOpts, roles) : null;
   const out = so === null ? rgba : so.rgba, outStep = so === null ? step : so.step;
   if (fin?.["dither"] === "bayer4") {
     finishDither(w, h, out, mat, outStep, sprite.sh, nolin, owner, shift, seamless);
   }
-  const ink = (fin?.["outline"] ?? F.outline) === "ink" ? rgb(PALETTE.outline.colour) : null;
+  const outline = fin?.["outline"] ?? F.outline;
+  if (outline === "none") {
+    return out;
+  }
+  const ink = outline === "ink" ? rgb(PALETTE.outline.colour) : null;
   for (let i = ZERO; i < edge.length; i++) {
     if (at(mat, i) !== null || at(edge, i) === null) {
       continue;
diff --git a/src/art/sel-out.ts b/src/art/sel-out.ts
index d9bccb9..b777a75 100644
--- a/src/art/sel-out.ts
+++ b/src/art/sel-out.ts
@@ -5,12 +5,12 @@ import { RECIPE_MAX_DIM } from "./recipe-validate.ts";
 const NO_OP = -1;
 
 /** Internal selective outlining (sel-out) and contact AO creases (A1-1h, EA architecture section 4.4). Pure pre-outline passes on the material grid, the pre-outline RGBA and the op-ID attribution. Recipe wiring waits for the v2 finish block (A2-1c). */
-export type SelOutGrid = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly opIndex: ArrayLike<number> };
+export type SelOutGrid = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly mat: readonly (string | null)[]; readonly step: readonly number[]; readonly opIndex: ArrayLike<number>; readonly exempt?: readonly boolean[] };
 /** Optional per-op part roles, indexed by op index (OpMeta.role). Absent or missing entries read as "none". */
 export type SelOutRoles = readonly (string | undefined)[];
 export type SelOutOptions = { readonly steps?: number; readonly roles?: SelOutRoles };
 export type AoOptions = { readonly radius?: number; readonly steps?: number; readonly roles?: SelOutRoles };
-export type FinishOptions = { readonly selout?: boolean; readonly ao?: boolean | { readonly radius?: number } };
+export type FinishOptions = { readonly selout?: boolean; readonly ao?: boolean | { readonly radius?: number }; readonly exempt?: readonly boolean[] };
 export type SelOutResult = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly step: number[]; readonly seloutPixels: number; readonly aoPixels: number };
 /** Named defaults (Law 12), the EA section 4.4 values. AO fade: a back-part pixel at 4-connected distance d from the front part drops max(1, aoSteps - (d - 1)) steps, so radius 2 with 1 step darkens both rings by 1, and 2 steps darkens ring 1 by 2 and ring 2 by 1. */
 export const SEL_OUT_DEFAULTS = {
@@ -93,7 +93,7 @@ function run(g: SelOutGrid, mode: number, selSteps: number, aoSteps: number, rad
   const dist = (mode & AO) !== NONE && radius > ZERO ? creaseDistance(g, roles, radius) : new Uint8Array(n);
   let seloutPixels = NONE, aoPixels = NONE;
   for (let p = ZERO; p < n; p++) {
-    if (!authored(g, p)) {
+    if (!authored(g, p) || g.exempt?.[p] === true) {
       continue;
     }
     let sel = false;
@@ -134,5 +134,6 @@ export function applyContactAo(g: SelOutGrid, opts?: AoOptions): SelOutResult {
 export function applyFinishSelOutAo(g: SelOutGrid, finish: FinishOptions | undefined, roles?: SelOutRoles): SelOutResult {
   const sel = finish?.selout ?? OFF, ao = finish?.ao ?? NO_AO, mode = (sel ? SEL : NONE) | (ao !== NO_AO ? AO : NONE);
   const radius = typeof ao === "object" ? ao.radius : undefined;
-  return run(g, mode, D.seloutSteps, D.aoSteps, clamp(whole(radius, D.aoRadius), D.aoMinRadius, D.aoMaxRadius), roles);
+  const grid: SelOutGrid = finish?.exempt === undefined ? g : { ...g, exempt: finish.exempt };
+  return run(grid, mode, D.seloutSteps, D.aoSteps, clamp(whole(radius, D.aoRadius), D.aoMinRadius, D.aoMaxRadius), roles);
 }
diff --git a/src/art/sprite.ts b/src/art/sprite.ts
index dfd5c5d..82ceaca 100644
--- a/src/art/sprite.ts
+++ b/src/art/sprite.ts
@@ -34,7 +34,8 @@ export function gridSprite(grid: Grid): Sprite {
   }
   return { w, h, foot: [Math.floor(w / 2 + 0.5), h - 1], mat, step, sh, nolin };
 }
-export function outlineOf(s: Sprite): (string | null)[] {
+/** `noSeed` (CN-039 per-op `outline: false`): a separate per-pixel mask, never the sprite `nolin` flag, so an exempt pixel keeps its own rim. */
+export function outlineOf(s: Sprite, noSeed?: readonly boolean[]): (string | null)[] {
   const out = arr<string | null>(s.mat.length, null);
   for (let y = 0; y < s.h; y++) {
     for (let x = 0; x < s.w; x++) {
@@ -44,7 +45,7 @@ export function outlineOf(s: Sprite): (string | null)[] {
         const nx = x + dx, ny = y + dy;
         if (nx < 0 || ny < 0 || nx >= s.w || ny >= s.h) continue;
         const ni = ny * s.w + nx, nb = at(s.mat, ni);
-        if (nb === null || at(s.nolin, ni)) continue;
+        if (nb === null || at(s.nolin, ni) || (noSeed !== undefined && noSeed[ni] === true)) continue;
         out[i] = nb;
         break;
       }
@@ -60,8 +61,8 @@ function pixelRgb(s: Sprite, i: number, m: string | null, name: string): Rgb {
   const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? NO_BIAS)) + (rim ? PALETTE.rim : 0);
   return stepOf(m, band(t, ramp(m).length));
 }
-export function colourise(s: Sprite): Uint8Array {
-  const rgba = new Uint8Array(s.w * s.h * 4), edge = outlineOf(s);
+export function colourise(s: Sprite, noSeed?: readonly boolean[]): Uint8Array {
+  const rgba = new Uint8Array(s.w * s.h * 4), edge = outlineOf(s, noSeed);
   for (let i = 0; i < s.mat.length; i++) {
     const m = at(s.mat, i), name = m === null ? at(edge, i) : m;
     if (name === null) continue;
diff --git a/src/types/art-recipe-v2-grammar.ts b/src/types/art-recipe-v2-grammar.ts
index a51a3ed..cf67394 100644
--- a/src/types/art-recipe-v2-grammar.ts
+++ b/src/types/art-recipe-v2-grammar.ts
@@ -9,7 +9,8 @@ const BASE_TARGETS: readonly string[] = ["ground_pivot", "headTop", "head", "eye
 const BASE_IDS: readonly string[] = ["crate"];
 const DOC_KEYS = new Set(["kind", "formatVersion", "id", "version", "name", "size", "foot", "k", "footprint", "params", "ops", "shadow", "materials", "layers", "bodyBase", "sockets", "finish", "tile", "vary"]);
 const COMMON = ["when", "layer", "role", "part"], PLACED = ["id", "at", "dx", "dy", "mirrorX"];
-const OP_KEYS: Readonly<Record<string, readonly string[]>> = { base: ["op", "id", ...COMMON], put: ["op", "points", "mat", "step", "shade", "tone", ...COMMON, ...PLACED], rect: ["op", "x", "y", "w", "h", "mat", "shade", "tone", ...COMMON, ...PLACED], ellipse: ["op", "cx", "cy", "rx", "ry", "mat", "shade", "tone", ...COMMON, ...PLACED], stamp: ["op", "x", "y", "mat", "rows", "flip", "shift", ...COMMON, ...PLACED], place: ["op", "x", "y", "rows", "legend", "keep", ...COMMON, ...PLACED], shape: ["op", "mat", "tree", "bounds", "shade", "light", "tone", ...COMMON, ...PLACED], carve: ["op", "mask", "target", ...COMMON, "id", "at", "dx", "dy"], };
+const EDGES = ["outline", "selout"];
+const OP_KEYS: Readonly<Record<string, readonly string[]>> = { base: ["op", "id", ...COMMON], put: ["op", "points", "mat", "step", "shade", "tone", ...COMMON, ...PLACED, ...EDGES], rect: ["op", "x", "y", "w", "h", "mat", "shade", "tone", ...COMMON, ...PLACED, ...EDGES], ellipse: ["op", "cx", "cy", "rx", "ry", "mat", "shade", "tone", ...COMMON, ...PLACED, ...EDGES], stamp: ["op", "x", "y", "mat", "rows", "flip", "shift", ...COMMON, ...PLACED, ...EDGES], place: ["op", "x", "y", "rows", "legend", "keep", ...COMMON, ...PLACED, ...EDGES], shape: ["op", "mat", "tree", "bounds", "shade", "light", "tone", ...COMMON, ...PLACED, ...EDGES], carve: ["op", "mask", "target", ...COMMON, "id", "at", "dx", "dy"], };
 const TONES = new Set(["dark", "shadow", "mid", "light", "rim"]);
 const ROLES = new Set(["face", "head", "eyes", "weapon", "held", "cloak", "body", "hair", "legs", "roof", "wall", "trim"]);
 const ANCHORS = new Set(["topLeft", "topCenter", "topRight", "centerLeft", "center", "centerRight", "bottomLeft", "bottomCenter", "bottomRight", "foot"]);
@@ -130,6 +131,9 @@ function opOf(raw: unknown, i: number, c: Ctx): RecipeV2Fail | null {
   if (op === "part") return bad(`op[${i}] part is not an op`);
   if (keys === undefined) return bad(`op[${i}] unknown op "${op}"`);
   if (!only(raw, keys)) return bad(`op[${i}] unknown key`);
+  for (const key of EDGES) {
+    if (raw[key] !== undefined && typeof raw[key] !== "boolean") return bad(`op[${i}] bad ${key}`);
+  }
   const w = raw["when"];
   if (w !== undefined && (!isObj(w) || !only(w, ["param", "gte", "lte", "eq"]) || typeof w["param"] !== "string" || !c.params.has(w["param"]) || (w["gte"] !== undefined && !isNum(w["gte"])) || (w["lte"] !== undefined && !isNum(w["lte"])) || (w["eq"] !== undefined && typeof w["eq"] !== "string" && typeof w["eq"] !== "number" && typeof w["eq"] !== "boolean"))) return bad(`op[${i}] bad when`);
   if (raw["layer"] !== undefined && (typeof raw["layer"] !== "string" || !c.layers.has(raw["layer"]))) return bad(`op[${i}] unknown layer "${String(raw["layer"])}"`);
@@ -293,7 +297,7 @@ export function checkRecipeV2(doc: Obj): RecipeV2Fail | null {
   if (fe !== undefined) {
     if (!isObj(fe) || !only(fe, ["selout", "ao", "dither", "outline"])) return bad("bad finish");
     const ao = fe["ao"];
-    if ((fe["selout"] !== undefined && typeof fe["selout"] !== "boolean") || (ao !== undefined && (!isObj(ao) || !only(ao, ["radius"]) || (ao["radius"] !== undefined && ao["radius"] !== 1 && ao["radius"] !== 2))) || (fe["dither"] !== undefined && fe["dither"] !== "none" && fe["dither"] !== "bayer4") || (fe["outline"] !== undefined && fe["outline"] !== "tinted" && fe["outline"] !== "ink")) return bad("bad finish");
+    if ((fe["selout"] !== undefined && typeof fe["selout"] !== "boolean") || (ao !== undefined && (!isObj(ao) || !only(ao, ["radius"]) || (ao["radius"] !== undefined && ao["radius"] !== 1 && ao["radius"] !== 2))) || (fe["dither"] !== undefined && fe["dither"] !== "none" && fe["dither"] !== "bayer4") || (fe["outline"] !== undefined && fe["outline"] !== "tinted" && fe["outline"] !== "ink" && fe["outline"] !== "none")) return bad("bad finish");
   }
   const ti = doc["tile"];
   if (ti !== undefined && (!isObj(ti) || !only(ti, ["seamless", "variants"]) || (ti["seamless"] !== undefined && typeof ti["seamless"] !== "boolean") || (ti["variants"] !== undefined && (!isInt(ti["variants"]) || ti["variants"] < 1 || ti["variants"] > 4)))) return bad("bad tile");
diff --git a/tests/FLOOR b/tests/FLOOR
index b4a9699..e2241f0 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1813
+1821
diff --git a/tests/art/a2-1m1-edges.test.ts b/tests/art/a2-1m1-edges.test.ts
new file mode 100644
index 0000000..d23f2cf
--- /dev/null
+++ b/tests/art/a2-1m1-edges.test.ts
@@ -0,0 +1,173 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync, readdirSync } from "node:fs";
+import { test } from "node:test";
+import { bakeRecipe, bakeRecipeInspect, lintRecipe } from "../../src/art/index.ts";
+import { FINISH_DEFAULTS, OP_EDGE_DEFAULTS } from "../../src/art/recipe-finish.ts";
+import { validateArtRecipe } from "../../src/art/recipe-validate.ts";
+import { readRecipeDoc } from "../../src/project/read/recipe.ts";
+type Doc = Record<string, unknown>;
+type Op = Record<string, unknown>;
+const root = new URL("../../", import.meta.url);
+const read = (p: string): Doc => JSON.parse(readFileSync(new URL(p, root), "utf8")) as Doc;
+const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
+const SEED = 0, TILE = 32, STRIDE = 4, ALPHA = 3, NO_OP = -1, CLEAR = 0;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const THIN = ["frame_r", "frame_b", "frame_g", "handlebars", "crank", "pelican_leg"];
+const PELICAN_OPT_OUT_CLEARED = 46, PELICAN_NONE_CLEARED = 205, PELICAN_AUTHORED = 334;
+const NO_FINISH: Doc = {};
+const LINT_CLEAN = 100, LINT_READABILITY_FAIL = 75;
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+const opsOf = (d: Doc): Op[] => d["ops"] as Op[];
+const rgbaOf = (doc: unknown): Uint8Array => {
+  const b = bakeRecipe(doc, undefined, SEED, TILE);
+  assert.equal(b.ok, true, JSON.stringify(b));
+  return b.ok ? b.baked.rgba : new Uint8Array(0);
+};
+const ownersOf = (doc: unknown): Int16Array => {
+  const b = bakeRecipeInspect(doc, undefined, SEED, TILE);
+  assert.equal(b.ok, true, JSON.stringify(b));
+  return b.ok ? b.attribution.opIndex : new Int16Array(0);
+};
+const same = (a: Uint8Array, b: Uint8Array): boolean => Buffer.from(a).equals(Buffer.from(b));
+const opaqueAt = (rgba: Uint8Array, i: number): boolean => (rgba[i * STRIDE + ALPHA] ?? CLEAR) > CLEAR;
+/** Counts pixels that lost opacity, gained opacity, and authored pixels whose RGBA changed, judged by the before bake's attribution. */
+function diff(before: unknown, after: unknown): { cleared: number; added: number; authoredChanged: number } {
+  const a = rgbaOf(before), b = rgbaOf(after), own = ownersOf(before);
+  let cleared = 0, added = 0, authoredChanged = 0;
+  for (let i = 0; i < own.length; i++) {
+    const pa = a.subarray(i * STRIDE, i * STRIDE + STRIDE), pb = b.subarray(i * STRIDE, i * STRIDE + STRIDE);
+    if (Buffer.from(pa).equals(Buffer.from(pb))) {
+      continue;
+    }
+    if ((own[i] ?? NO_OP) !== NO_OP) {
+      authoredChanged++;
+    }
+    if (opaqueAt(a, i) && !opaqueAt(b, i)) {
+      cleared++;
+    } else if (!opaqueAt(a, i) && opaqueAt(b, i)) {
+      added++;
+    }
+  }
+  return { cleared, added, authoredChanged };
+}
+const pelican = (): Doc => read("tests/fixtures/a2-1m1/pelican-bike.json");
+const withThin = (value: boolean | undefined, outline?: string): Doc => {
+  const d = pelican();
+  for (const op of opsOf(d)) {
+    if (THIN.includes(String(op["id"])) && value !== undefined) {
+      op["outline"] = value;
+    }
+  }
+  if (outline !== undefined) {
+    (d["finish"] as Doc)["outline"] = outline;
+  }
+  return d;
+};
+const v2 = (ops: readonly unknown[], extra: Doc = {}): Doc => ({ kind: "art-recipe", formatVersion: 2, id: "edges-test", version: 1, name: "Edges Test", size: { w: 16, h: 16 }, ops, ...extra });
+const colourAt = (rgba: Uint8Array, x: number, y: number): string => [...rgba.subarray((y * 16 + x) * STRIDE, (y * 16 + x) * STRIDE + STRIDE)].join(",");
+
+test("A2-1m1 defaults: per-op outline and selout default to true (Law 12)", () => {
+  assert.deepEqual(OP_EDGE_DEFAULTS, { outline: true, selout: true });
+});
+
+test("A2-1m1 pelican: outline false on the thin parts clears 46 outline px and changes no authored pixel", () => {
+  const before = pelican(), after = withThin(false);
+  assert.equal([...ownersOf(before)].filter((o) => o !== NO_OP).length, PELICAN_AUTHORED);
+  assert.deepEqual(diff(before, after), { cleared: PELICAN_OPT_OUT_CLEARED, added: 0, authoredChanged: 0 });
+  const lint = lintRecipe(after);
+  assert.equal(lint.ok ? lint.score : -1, 100);
+  assert.equal(same(rgbaOf(withThin(true)), rgbaOf(before)), true);
+});
+
+test("A2-1m1 none: finish.outline none removes the 205 px ring, keeps authored pixels, and keeps lint checks (EA ruling A2M-R1)", () => {
+  const before = pelican(), none = withThin(undefined, "none");
+  assert.deepEqual(diff(before, none), { cleared: PELICAN_NONE_CLEARED, added: 0, authoredChanged: 0 });
+  const lint = lintRecipe(none);
+  assert.equal("score" in lint && lint.ok && lint.score, LINT_CLEAN);
+  const armed = [clone(before), clone(none)];
+  for (const d of armed) {
+    for (const op of opsOf(d)) {
+      if (op["id"] === "body_w") {
+        op["role"] = "weapon";
+      }
+    }
+  }
+  const armedBefore = lintRecipe(armed[0]), armedNone = lintRecipe(armed[1]);
+  assert.equal("score" in armedBefore && armedBefore.ok && armedBefore.score, LINT_CLEAN);
+  assert.equal("score" in armedNone && !armedNone.ok && armedNone.score, LINT_READABILITY_FAIL);
+});
+
+test("A2-1m1 none overrides per-op outline: true, false and absent per-op outline give the same none pixels", () => {
+  const none = rgbaOf(withThin(undefined, "none"));
+  for (const v of [true, false]) {
+    assert.equal(same(rgbaOf(withThin(v, "none")), none), true, String(v));
+  }
+});
+
+test("A2-1m1 colourise path: a v2 doc with no finish honours per-op outline false", () => {
+  const bar = { op: "rect", x: 4, y: 4, w: 8, h: 1, mat: "steel", shade: { kind: "flat", step: 3 } };
+  const plain = rgbaOf(v2([bar])), off = rgbaOf(v2([{ ...bar, outline: false }]));
+  assert.equal(diff(v2([bar]), v2([{ ...bar, outline: false }])).authoredChanged, 0);
+  assert.equal(same(plain, off), false);
+});
+
+test("A2-1m1 selout false: the exempt back part keeps its colour under sel-out and AO, and still darkens nothing extra", () => {
+  const back = { op: "rect", x: 2, y: 2, w: 10, h: 10, mat: "crate", shade: { kind: "flat", step: 3 } };
+  const front = { op: "rect", x: 7, y: 5, w: 6, h: 5, mat: "steel", shade: { kind: "flat", step: 4 } };
+  const fin = { finish: { selout: true, ao: { radius: 1 } } };
+  const plain = rgbaOf(v2([back, front])), dark = rgbaOf(v2([back, front], fin)), exempt = rgbaOf(v2([{ ...back, selout: false }, front], fin));
+  assert.notEqual(colourAt(dark, 6, 6), colourAt(plain, 6, 6));
+  assert.equal(colourAt(exempt, 6, 6), colourAt(plain, 6, 6));
+  assert.equal(same(rgbaOf(v2([back, { ...front, selout: false }], fin)), dark), true);
+  assert.equal(same(rgbaOf(v2([{ ...back, selout: false }, front])), plain), true);
+});
+
+test("A2-1m1 goldens: new keys absent, or outline tinted or ink, keep every golden byte-identical", () => {
+  const moss = read("data/recipes/moss-crate@1.json");
+  assert.equal(sha(rgbaOf(moss)), MOSS_SHA);
+  const lifted = { ...moss, formatVersion: 2 };
+  for (const extra of [{}, { finish: { outline: "tinted" } }]) {
+    assert.equal(same(rgbaOf({ ...lifted, ...extra }), rgbaOf(moss)), true, JSON.stringify(extra));
+  }
+  const dirs = ["data/recipes/", "tests/fixtures/bg-1a/hardened/", "tests/fixtures/bg-1a/naive/"];
+  let checked = 0;
+  for (const dir of dirs) {
+    for (const f of readdirSync(new URL(dir, root)).filter((n) => n.endsWith(".json")).sort()) {
+      const d = read(dir + f);
+      if (d["formatVersion"] !== 2) {
+        continue;
+      }
+      const base = rgbaOf(d);
+      const stored = (d["finish"] as Doc | undefined)?.["outline"] ?? FINISH_DEFAULTS.outline;
+      const c = clone(d);
+      c["finish"] = { ...((c["finish"] as Doc | undefined) ?? NO_FINISH), outline: stored };
+      assert.equal(same(rgbaOf(c), base), true, dir + f + " " + String(stored));
+      checked++;
+    }
+  }
+  assert.equal(checked >= 25, true);
+});
+
+test("A2-1m1 validation: both readers agree, Law 10 keeps stored values, and holes stays bad finish until A2-1m2", () => {
+  const base = v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 } }]);
+  const rows: readonly [string, Doc, string | null][] = [
+    ["outline no", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, outline: "no" }]), "op[0] bad outline"],
+    ["selout 1", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, selout: 1 }]), "op[0] bad selout"],
+    ["edges", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, edges: { outline: false } }]), "op[0] unknown key"],
+    ["none", { ...base, finish: { outline: "none" } }, null],
+    ["None", { ...base, finish: { outline: "None" } }, "bad finish"],
+    ["holes", { ...base, finish: { holes: "open" } }, "bad finish"],
+    ["none bad per-op", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, outline: null }], { finish: { outline: "none" } }), "op[0] bad outline"],
+  ];
+  for (const [name, doc, reason] of rows) {
+    const before = JSON.stringify(doc), p = readRecipeDoc(doc), a = validateArtRecipe(doc);
+    assert.equal(p.ok, reason === null, name);
+    assert.equal(a.ok, reason === null, name);
+    if (reason !== null) {
+      assert.equal(!p.ok && p.reason, reason, name);
+      assert.equal(!a.ok && a.reason, reason, name);
+    }
+    assert.equal(JSON.stringify(doc), before, name);
+  }
+});
diff --git a/tests/fixtures/a2-1m1/pelican-bike.json b/tests/fixtures/a2-1m1/pelican-bike.json
new file mode 100644
index 0000000..fb5716b
--- /dev/null
+++ b/tests/fixtures/a2-1m1/pelican-bike.json
@@ -0,0 +1 @@
+{"kind":"art-recipe","formatVersion":2,"id":"pelican-bike","version":1,"name":"Pelican on Bike","size":{"w":36,"h":32},"foot":[18,27],"materials":{"plumage_w":"steel8","plumage_c":"wall","beak":"gold","pouch":"roof_red","eye":"iron","tire":"iron","chrome":"steel8","bike_red":"team_red","bike_blue":"team_blue","bike_green":"shirt_green"},"layers":[{"id":"wheels","name":"Wheels"},{"id":"frame","name":"Bike Frame"},{"id":"pelican","name":"Pelican"},{"id":"details","name":"Details"}],"params":{"beak":{"type":"int","default":1,"min":0,"max":2},"wheels":{"type":"int","default":1,"min":0,"max":2},"bike":{"type":"int","default":0,"min":0,"max":2},"plumage":{"type":"int","default":0,"min":0,"max":1}},"vary":{"params":{"beak":[0,2],"wheels":[0,2],"bike":[0,2],"plumage":[0,1]},"shift":1},"finish":{"selout":true,"ao":{"radius":1},"dither":"none","outline":"ink"},"shadow":"auto","ops":[{"op":"shape","id":"tire_s","layer":"wheels","role":"trim","mat":"$tire","light":"none","shade":{"kind":"flat","step":1},"mirrorX":{"axis":"canvas"},"when":{"param":"wheels","eq":0},"tree":{"kind":"subtract","a":{"kind":"circle","c":[8.5,23.8],"r":4.5},"b":{"kind":"circle","c":[8.5,23.8],"r":2.8}}},{"op":"shape","id":"tire_m","layer":"wheels","role":"trim","mat":"$tire","light":"none","shade":{"kind":"flat","step":1},"mirrorX":{"axis":"canvas"},"when":{"param":"wheels","eq":1},"tree":{"kind":"subtract","a":{"kind":"circle","c":[8.5,23.3],"r":5},"b":{"kind":"circle","c":[8.5,23.3],"r":3.3}}},{"op":"shape","id":"tire_l","layer":"wheels","role":"trim","mat":"$tire","light":"none","shade":{"kind":"flat","step":1},"mirrorX":{"axis":"canvas"},"when":{"param":"wheels","eq":2},"tree":{"kind":"subtract","a":{"kind":"circle","c":[8.5,22.8],"r":5.5},"b":{"kind":"circle","c":[8.5,22.8],"r":3.7}}},{"op":"shape","id":"hub","layer":"wheels","role":"trim","mat":"$chrome","light":"none","shade":{"kind":"flat","step":5},"mirrorX":{"axis":"canvas"},"tree":{"kind":"circle","c":[8.5,23.3],"r":1.3}},{"op":"shape","id":"frame_r","layer":"frame","role":"trim","mat":"$bike_red","light":"none","shade":{"kind":"flat","step":3},"when":{"param":"bike","eq":0},"tree":{"kind":"union","items":[{"kind":"capsule","a":[8.5,23.3],"b":[17.5,23.8],"r":0.85},{"kind":"capsule","a":[8.5,23.3],"b":[14.5,17.5],"r":0.8},{"kind":"capsule","a":[17.5,23.8],"b":[14.2,16],"r":0.85},{"kind":"capsule","a":[14.5,17.5],"b":[23.2,16.5],"r":0.85},{"kind":"capsule","a":[17.5,23.8],"b":[23.2,17],"r":0.85},{"kind":"capsule","a":[23.2,16.5],"b":[26.5,23.3],"r":0.85}]}},{"op":"shape","id":"frame_b","layer":"frame","role":"trim","mat":"$bike_blue","light":"none","shade":{"kind":"flat","step":3},"when":{"param":"bike","eq":1},"tree":{"kind":"union","items":[{"kind":"capsule","a":[8.5,23.3],"b":[17.5,23.8],"r":0.85},{"kind":"capsule","a":[8.5,23.3],"b":[14.5,17.5],"r":0.8},{"kind":"capsule","a":[17.5,23.8],"b":[14.2,16],"r":0.85},{"kind":"capsule","a":[14.5,17.5],"b":[23.2,16.5],"r":0.85},{"kind":"capsule","a":[17.5,23.8],"b":[23.2,17],"r":0.85},{"kind":"capsule","a":[23.2,16.5],"b":[26.5,23.3],"r":0.85}]}},{"op":"shape","id":"frame_g","layer":"frame","role":"trim","mat":"$bike_green","light":"none","shade":{"kind":"flat","step":3},"when":{"param":"bike","eq":2},"tree":{"kind":"union","items":[{"kind":"capsule","a":[8.5,23.3],"b":[17.5,23.8],"r":0.85},{"kind":"capsule","a":[8.5,23.3],"b":[14.5,17.5],"r":0.8},{"kind":"capsule","a":[17.5,23.8],"b":[14.2,16],"r":0.85},{"kind":"capsule","a":[14.5,17.5],"b":[23.2,16.5],"r":0.85},{"kind":"capsule","a":[17.5,23.8],"b":[23.2,17],"r":0.85},{"kind":"capsule","a":[23.2,16.5],"b":[26.5,23.3],"r":0.85}]}},{"op":"shape","id":"handlebars","layer":"frame","role":"trim","mat":"$chrome","light":"none","shade":{"kind":"flat","step":6},"tree":{"kind":"union","items":[{"kind":"capsule","a":[23.2,16.5],"b":[22.6,13],"r":0.75},{"kind":"capsule","a":[22.6,13],"b":[20.5,13.2],"r":0.75}]}},{"op":"shape","id":"saddle","layer":"frame","role":"trim","mat":"$tire","light":"none","shade":{"kind":"flat","step":2},"tree":{"kind":"capsule","a":[12,15.8],"b":[15.6,15.8],"r":1}},{"op":"shape","id":"crank","layer":"frame","role":"trim","mat":"$chrome","light":"none","shade":{"kind":"flat","step":5},"tree":{"kind":"union","items":[{"kind":"circle","c":[17.5,23.8],"r":1.4},{"kind":"capsule","a":[17.5,23.8],"b":[19.2,25.2],"r":0.65}]}},{"op":"shape","id":"pelican_leg","layer":"pelican","role":"legs","mat":"$beak","light":"none","shade":{"kind":"flat","step":2},"tree":{"kind":"union","items":[{"kind":"capsule","a":[14.5,16.2],"b":[16.5,20.5],"r":1},{"kind":"capsule","a":[16.5,20.5],"b":[18.8,25],"r":0.9},{"kind":"capsule","a":[18.2,25.2],"b":[21,25.4],"r":0.85}]}},{"op":"shape","id":"body_w","layer":"pelican","role":"body","mat":"$plumage_w","light":"none","shade":{"kind":"lightShift","base":6,"delta":1,"dither":"bayer4"},"when":{"param":"plumage","eq":0},"tree":{"kind":"smin","k":1.4,"items":[{"kind":"circle","c":[11.5,12.6],"r":3.7},{"kind":"circle","c":[16,12],"r":3.4},{"kind":"triangle","a":[5.5,11.2],"b":[9.8,10.2],"c":[9.5,14.4]},{"kind":"capsule","a":[17,10.5],"b":[18.8,6.8],"r":1.7,"rb":1.5}]}},{"op":"shape","id":"body_c","layer":"pelican","role":"body","mat":"$plumage_c","light":"none","shade":{"kind":"lightShift","base":4,"delta":1,"dither":"bayer4"},"when":{"param":"plumage","eq":1},"tree":{"kind":"smin","k":1.4,"items":[{"kind":"circle","c":[11.5,12.6],"r":3.7},{"kind":"circle","c":[16,12],"r":3.4},{"kind":"triangle","a":[5.5,11.2],"b":[9.8,10.2],"c":[9.5,14.4]},{"kind":"capsule","a":[17,10.5],"b":[18.8,6.8],"r":1.7,"rb":1.5}]}},{"op":"shape","id":"wing_w","layer":"pelican","role":"body","mat":"$plumage_w","light":"none","shade":{"kind":"flat","step":5},"when":{"param":"plumage","eq":0},"tree":{"kind":"smin","k":1,"items":[{"kind":"capsule","a":[9.8,12.5],"b":[16.2,13],"r":1.9,"rb":1.3},{"kind":"capsule","a":[16.2,13],"b":[20.6,13.2],"r":1,"rb":0.75}]}},{"op":"shape","id":"wing_c","layer":"pelican","role":"body","mat":"$plumage_c","light":"none","shade":{"kind":"flat","step":3},"when":{"param":"plumage","eq":1},"tree":{"kind":"smin","k":1,"items":[{"kind":"capsule","a":[9.8,12.5],"b":[16.2,13],"r":1.9,"rb":1.3},{"kind":"capsule","a":[16.2,13],"b":[20.6,13.2],"r":1,"rb":0.75}]}},{"op":"shape","id":"head_w","layer":"pelican","role":"head","mat":"$plumage_w","light":"none","shade":{"kind":"flat","step":7},"when":{"param":"plumage","eq":0},"tree":{"kind":"smin","k":1,"items":[{"kind":"circle","c":[20,5.8],"r":3},{"kind":"triangle","a":[16,4.4],"b":[18.8,3.8],"c":[18.2,6.4]}]}},{"op":"shape","id":"head_c","layer":"pelican","role":"head","mat":"$plumage_c","light":"none","shade":{"kind":"flat","step":5},"when":{"param":"plumage","eq":1},"tree":{"kind":"smin","k":1,"items":[{"kind":"circle","c":[20,5.8],"r":3},{"kind":"triangle","a":[16,4.4],"b":[18.8,3.8],"c":[18.2,6.4]}]}},{"op":"shape","id":"pouch_s","layer":"details","role":"trim","mat":"$pouch","light":"none","shade":{"kind":"flat","step":5},"when":{"param":"beak","eq":0},"tree":{"kind":"smin","k":1,"items":[{"kind":"circle","c":[24.6,8.6],"r":2.1},{"kind":"capsule","a":[22,7.5],"b":[28,7.7],"r":1.2,"rb":0.8}]}},{"op":"shape","id":"pouch_m","layer":"details","role":"trim","mat":"$pouch","light":"none","shade":{"kind":"flat","step":5},"when":{"param":"beak","eq":1},"tree":{"kind":"smin","k":1.2,"items":[{"kind":"circle","c":[25.6,9],"r":2.5},{"kind":"capsule","a":[22,7.5],"b":[30,7.9],"r":1.3,"rb":0.9}]}},{"op":"shape","id":"pouch_l","layer":"details","role":"trim","mat":"$pouch","light":"none","shade":{"kind":"flat","step":5},"when":{"param":"beak","eq":2},"tree":{"kind":"smin","k":1.4,"items":[{"kind":"circle","c":[26.8,9.5],"r":2.9},{"kind":"capsule","a":[22,7.5],"b":[32,8.1],"r":1.4,"rb":0.9}]}},{"op":"shape","id":"bill_s","layer":"details","role":"trim","mat":"$beak","light":"none","shade":{"kind":"flat","step":3},"when":{"param":"beak","eq":0},"tree":{"kind":"capsule","a":[22,6],"b":[29,6.8],"r":1.1,"rb":0.65}},{"op":"shape","id":"bill_m","layer":"details","role":"trim","mat":"$beak","light":"none","shade":{"kind":"flat","step":3},"when":{"param":"beak","eq":1},"tree":{"kind":"capsule","a":[22,6],"b":[31.2,6.9],"r":1.15,"rb":0.65}},{"op":"shape","id":"bill_l","layer":"details","role":"trim","mat":"$beak","light":"none","shade":{"kind":"flat","step":3},"when":{"param":"beak","eq":2},"tree":{"kind":"capsule","a":[22,6],"b":[33.2,7],"r":1.2,"rb":0.65}},{"op":"put","id":"eye","layer":"details","role":"eyes","mat":"$eye","step":0,"points":[[20,5],[20,6]]}]}
diff --git a/tests/fixtures/recipe-parity/cases.json b/tests/fixtures/recipe-parity/cases.json
index 65eb207..2811534 100644
--- a/tests/fixtures/recipe-parity/cases.json
+++ b/tests/fixtures/recipe-parity/cases.json
@@ -63,5 +63,15 @@
 {"name":"v2 vary shift 5","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto","vary":{"shift":5}},"ok":false,"code":"recipeInvalid"},
 {"name":"v2 put step with shade","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","step":1,"shade":0.5},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"tone conflicts with step/shade"},
 {"name":"v2 moss-crate place valid","doc":{"kind":"art-recipe","formatVersion":2,"id":"moss-crate","version":1,"name":"Moss Crate","size":{"w":19,"h":27},"params":{"moss":{"type":"int","default":2,"min":0,"max":3},"lush":{"type":"bool","default":true},"trim":{"type":"ramp","default":"leaf"}},"ops":[{"op":"base","id":"crate"},{"op":"place","x":2,"y":1,"rows":["565..","454..","23..."],"legend":{"2":{"mat":"leaf","step":2},"3":{"mat":"leaf","step":3},"4":{"mat":"leaf","step":4},"5":{"mat":"leaf","step":5},"6":{"mat":"leaf","step":6}},"keep":["crate"],"when":{"param":"moss","gte":1}},{"op":"put","points":[[3,2],[5,1]],"mat":"leaf","step":7,"when":{"param":"lush","eq":true}},{"op":"put","points":[[2,12],[3,12],[15,23]],"mat":"leaf","step":2,"when":{"param":"moss","lte":3}}]},"ok":true},
-{"name":"v2 socket param name is not a socket","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"ghost","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto","params":{"socket:ghost":{"type":"bool","default":true}}},"ok":false,"code":"recipeInvalid","reason":"unknown anchor target \"ghost\""}
+{"name":"v2 socket param name is not a socket","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"ghost","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"selout":true,"ao":{"radius":1},"outline":"tinted"},"shadow":"auto","params":{"socket:ghost":{"type":"bool","default":true}}},"ok":false,"code":"recipeInvalid","reason":"unknown anchor target \"ghost\""},
+{"name":"v2 cn039 outline false valid","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none","outline":false,"selout":false},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"tinted"},"shadow":"auto"},"ok":true},
+{"name":"v2 cn039 outline true valid","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none","outline":true,"selout":true},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"tinted"},"shadow":"auto"},"ok":true},
+{"name":"v2 cn039 bad outline","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none","outline":"no"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"tinted"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"op[0] bad outline"},
+{"name":"v2 cn039 bad selout","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none","selout":1},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"tinted"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"op[2] bad selout"},
+{"name":"v2 cn039 nested edges","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none","edges":{"outline":false}},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"tinted"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"op[0] unknown key"},
+{"name":"v2 cn039a outline none valid","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"none"},"shadow":"auto"},"ok":true},
+{"name":"v2 cn039a outline None","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"None"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"bad finish"},
+{"name":"v2 cn039a none with bad per-op outline","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none","outline":null},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"none"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"op[0] bad outline"},
+{"name":"v2 cn039 holes not yet accepted","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"holes":"open"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"bad finish"},
+{"name":"v2 cn039 outline on carve","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"carve","mask":{"kind":"rect","x":1,"y":1,"w":2,"h":2},"outline":false}],"finish":{"outline":"tinted"},"shadow":"auto"},"ok":false,"code":"recipeInvalid"}
 ]
```
