# Step A2-1m2 — Doc-level `finish.holes` `"fill"` / `"open"`

- **Step:** Phase 1c.4, Step A2-1m2 (r1, ChatA only) — Non-UI. Second half of plan row 13 (A2-1m), split accepted by CoS. A2-1m1 (per-op outline/sel-out opt-outs and recipe-level `finish.outline` `"none"`) merged as PR #253 (`443b7dfc`).
- **Branch:** `step/a2-1m2-r1-chatA` (never push to `main`).
- **Base:** `origin/main` `f010b96c5214789eda0e2f6ac4142667914d4982` (or the docs-only commit that added `docs/maker/steps/step-a2-1m2.md`; find it with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1m2.md`). At kit time that lookup is empty because the guide is not on main yet. `tests/FLOOR` is 1821. This v2 kit replaces the first A2-1m2 kit, which was built on `6ea6d1460887bfe0ebd4096323d4c682c21e96df`.
- **Expected trial tree:** `4c03a84c833e8277629955edd0ab7493f80d7b96` on `f010b96c` (`tests/FLOOR` `1821` -> `1828`).
- **Environment:** `export TMPDIR=/tmp`
- **Step size:** 223 changed lines (+215 −8), within the <= 350 target and <= 400 hard cap.
- **Hand-back:** `handback/step-a2-1m2/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.

## Specification

`docs/maker/phase-1c4-slice-plan.md` line 41, row 13 (A2-1m), quoted word for word:

> | 13 | A2-1m | Non-UI. Thin strokes via the existing `capsule` (no new tree kind, no `stroke` role), per-op outline/sel-out opt-outs, and `finish.holes`, per CN-039 (`handoff/change-notices/CN-039-art-recipe-edges-holes.md`, project-format r49). Flat `outline?` and `selout?` booleans, default `true`, on `put`, `rect`, `ellipse`, `stamp`, `place` and `shape`; not allowed on `carve` or `base`. `outline: false` stops the op's pixels seeding the outer outline through a separate mask, not the sprite `nolin` flag. `selout: false` exempts the op's pixels from sel-out and AO darkening. Doc-level `finish.holes` `"fill"` or `"open"`, default `"fill"`; `"open"` leaves enclosed holes transparent. Optional, additive, no `formatVersion` bump (stays 2). Both readers use the CN-039 §3 validator messages: `op[i] bad outline`, `op[i] bad selout`, `op[i] unknown key`, `bad finish holes`, `bad finish`; add those cases to `tests/fixtures/recipe-parity/cases.json`. No lint check changes. Fixture: `pelican-bike@1` (UX's 36×32 v2, `share/pelican-bike-test/`) before/after, plus DSK's keyed variant `pelican-bike-cn039@1`: `holes: "open"` clears 70 outline px and the wheels become rings; adding `outline: false` on the frame (`frame_r`, `frame_b`, `frame_g`), handlebars, crank and leg brings it to 94 px, with no authored pixel changed. With the new keys absent, keep byte-identical: the v1 `moss-crate` bake `5c8bbaec…`, CRATE_32 `99ef690d…`, CRATE_48 `97047142…`, A2-1c lifted v2 == v1, `stone-lantern@1` (including no `nolin` rim change), and all 24 BG-1a fixture bakes; hooded-mage and skeleton stay unchanged. QA visual check of the pelican before/after. Phone rows, because it edits `src/art`. Size about 280–360 lines; if over 350, split into A2-1m1 (outline/selout opt-outs) and A2-1m2 (holes). PPL-R13: by default, if DSK files outline `"none"` as recipe-level in its CN-039 addendum, A2-1m also implements it before the character ports; if DSK files it otherwise, the slice DSK names implements it. If DSK files the CN-039 addendum as recipe-level, A2-1m's size estimate gains about 40–80 counted lines for outline `"none"`, its reader validation and its tests, giving about 320–440 lines in all; the existing split rule still applies, and if the total is over 350, A2-1m1 (outline/selout opt-outs) also covers recipe-level outline `"none"` and its tests, and A2-1m2 covers holes. Lands before the Phase 1c.5 art. | SB-1c merged; CN-039 and project-format r49 landed on main (a CoS push) |

This kit is the A2-1m2 half, holes, under the accepted split. A2-1m1 already implemented the per-op `outline?`/`selout?` opt-outs and recipe-level `finish.outline` `"none"`.

Specs, all on main at the base:

- `docs/maker/phase-1c4-slice-plan.md` row 13 (A2-1m), including PPL-R13.
- `handoff/change-notices/CN-039-art-recipe-edges-holes.md` (project-format r49), sections 2, 3, 4.4, 5 and 6.
- `handoff/change-notices/CN-039a-art-recipe-outline-none.md` (project-format r51), section 4.1 (`finish.holes` with `"none"`).
- `docs/qa/step-cn-039a-review.md`.
- `docs/qa/step-a2-1m1-kit-review.md` section 5 and `docs/qa/step-a2-1m1-v2-kit-review.md` section 6 (the carried holes tests).
- `docs/maker/data/project-format.md` r52, §6.10.1.
- `docs/maker/phase-1c4-checklist.md` lines 20–21, 108–110 and 123.

Fixture sources (not in the builder diff): UX `pelican-bike@1` (sha256 `f6f1d97e1aba8d40337e9926995c39b94283316e31e01bb4ff53ece6de8198c2`) and DSK `pelican-bike-cn039@1` (sha256 `86e3f8f261c534a205b929d40f0f86fd469a589c2ce1f6cc327243e1549efcd8`). The test fixture `tests/fixtures/a2-1m1/pelican-bike.json` is UX's `pelican-bike@1` written compactly (sha256 `dccce56d9cf06fa281784dea38c03fc3b0110483258f32485d6b8a178621cf4e`). DSK's variant is that same document plus `outline: false` on `frame_r`, `frame_b`, `frame_g`, `handlebars`, `crank` and `pelican_leg`, plus `finish.holes: "open"`. The tests build both variants from the fixture.

## Goal

- Doc-level `finish.holes` is `"fill"` or `"open"`. The named default is `"fill"`, added as `FINISH_DEFAULTS.holes` in `src/art/recipe-finish.ts` (Law 12). Explicit `"fill"` equals absent.
- `"open"` leaves enclosed holes transparent: the outline ring is not drawn inside them. An enclosed hole is a non-authored pixel that a 4-connected flood from the canvas border, through non-authored pixels, does not reach. Connectivity does not wrap. Authored pixels are never changed.
- A pixel whose owner has `outline: false` is still authored, so it still bounds a hole. `outline: false` and `holes: "open"` are independent.
- Both readers (`readRecipeDoc` and `validateArtRecipe`) share `checkRecipeV2`, so both accept `"fill"` and `"open"`. `finish.holes` present and not `"fill"` or `"open"` gives `bad finish holes`. `finish` not an object, or any other unknown `finish` key, stays `bad finish`. If another `finish` field is also bad, the existing `bad finish` is reported first.
- With `finish.outline` `"none"`, the ring is skipped entirely, so holes absent, `"fill"` and `"open"` all give the same open result (CN-039a §4.1). `finish.holes` is still validated.
- `finish.holes` alone is valid; `finish` present means the v2 finish runs, as for any `finish`.
- Optional and additive. No `formatVersion` bump (stays 2). No lint check changes (EA ruling A2M-R1).
- A2-1m1 pinned `finish.holes` as `bad finish` until this kit. Flip that pin: the parity case `v2 cn039 holes not yet accepted` becomes `v2 cn039 holes open valid`, and the A2-1m1 validation test expects `holes: "open"` to be accepted.

## Done means

1. **Binding QA test:** a pixel test that holes `"fill"` and `"open"` give identical pixels wherever no enclosed holes exist, run on at least one recipe with no enclosed holes. The trial runs it on `moss-crate` lifted to v2 and on `stone-lantern@1`, and both pairs are identical.
2. On `pelican-bike-cn039@1`, holes `"open"` alone clears **70** outline pixels and the wheels become rings. The trial measures 70 cleared, 0 added, 0 authored pixels changed.
3. Holes `"open"` plus the A2-1m1 `outline: false` set (`frame_r`, `frame_b`, `frame_g`, `handlebars`, `crank`, `pelican_leg`) clears **94** outline pixels, with no authored pixel changed. The trial measures 94 cleared, 0 added, 0 authored pixels changed.
4. With `finish.outline` `"none"`, both holes values give identical pixels. The trial also checks holes absent against both.
5. With holes absent, everything is byte-identical: the v1 `moss-crate` bake `5c8bbaec…`, CRATE_32 `99ef690d…`, CRATE_48 `97047142…`, A2-1c lifted v2 == v1, `stone-lantern@1` (including no `nolin` rim change), and all 24 BG-1a fixture bakes. Hooded-mage and skeleton stay unchanged. Explicit `"fill"` equals absent.
6. Both readers agree on the holes parity cases, and neither reader rewrites the stored document (Law 10). A bad holes value gives `bad finish holes`; a bad finish stays `bad finish`.
7. All gates pass: `npm run green` (`FLOOR 1828`), `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0, b2s 37 ok, f4b1 14 ok, and the A2-1k gate. The 7 permanent pins stay unchanged. Phone rows only if the A2-1k gate fails.
8. The pelican before/after PNGs are in the kit for QA's visual check: before, holes `"open"`, and holes `"open"` plus the opt-outs, at 1× and 8×, plus a compare strip.

## Out of scope

- Per-op `outline?`/`selout?` and `finish.outline` `"none"`: already merged in A2-1m1.
- Any lint, 1× readability or Art Health rule change.
- Docs, data recipes, goldens, play-stage frame or render modules, and the 7 permanent pins.
- The seamless tile image, which has no outline ring, so `finish.holes` does not affect it.

## Files

| File | Action | Base blob SHA (`f010b96c`) | Trial blob SHA |
| --- | --- | --- | --- |
| `src/art/recipe-finish.ts` | edit (+38 −2) | `3fcff0cd6b3630aaf27c6437098e42fceaa800b5` | `f6136e4f77b8ccccda2005fd0ac1374a27fa18c0` |
| `src/types/art-recipe-v2-grammar.ts` | edit (+2 −1) | `cf6739432c368d51965c3c3486148860afef8e3d` | `954929a56d508c361d04b07809f5609fc033ce8f` |
| `tests/FLOOR` | edit (`1821` -> `1828`) | `e2241f09f57159f14fbce70aea841c01d59c3caf` | `a4a445d2a558c6292152a195d2ada75809fa1cff` |
| `tests/art/a2-1m1-edges.test.ts` | edit (+2 −2), holes pin flipped to accepted | `d23f2cf702897c0671e7cb3193fb0ef41abf2f52` | `e4b82773215447b527173f68a4d8a635a4bf357a` |
| `tests/art/a2-1m2-holes.test.ts` | new (+164 −0), 7 tests | — | `972d15f41a5e4c942a78c60f609dfb09482cc03d` |
| `tests/fixtures/recipe-parity/cases.json` | edit (+8 −2), holes pin flipped, 6 new cases | `2811534edbe566e9bbe6cae45672b48d0ccc46f7` | `82c1bdcd140ff615f32131e5715427745010e85d` |

## Architectural & style rules

- Rule 8: one statement per line. No `kind ===` (P2). `exactOptionalPropertyTypes` is on: the enclosed-hole mask is omitted, never set to `undefined`.
- Named defaults (Law 12). Stored data is never rewritten (Law 10). Bounded memory (Law 13): one flood fill over the grid, bounded by the canvas limits.
- Keep `src/art` mode-blind. Nothing game-specific in `src/core` or `src/sim`.
- No trailing blank line at EOF.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

## Trial gate results

Run sequentially under the test lock on the trial at `6ea6d146`, with `TMPDIR=/tmp`. These gate results carry over to `f010b96c` and were not rerun: `git diff --stat 6ea6d146..f010b96c` shows only two documentation files changed (`docs/maker/phase-1c4-checklist.md` and `docs/qa/step-a2-1m1-r1-post-merge.md`, 120 insertions), no product file changed, and the reference diff on `f010b96c` is byte-identical to the first A2-1m2 kit.

- `npm run green`: exit 0; 1828 pass / 0 fail; `FLOOR 1828`; type checks, lint, dependency, state and law checks pass; check:diff findings 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0; 433 modules, 1457 dependencies, 0 violations.
- b2s: exit 0; 37 ok, SMOKE PASS; check 11 at 0 resizes at 390 and 360.
- f4b1: exit 0; 14 ok, SMOKE PASS.
- A2-1k gate: pass. Demo-map bakes from `objectsWithRecipes` on `data/templates/demo.tileproj` are byte-identical before and after. b2s check 11 stays at 0 resizes. No play-stage frame or render module changes. No phone rows are required.
- 7/7 permanent pins unchanged.
- Golden dump of moss-crate v1, lifted v2, `data/recipes/`, all 24 BG-1a fixtures, the pelican, and explicit `"tinted"`/`"ink"` bakes: 100 lines, byte-identical between base and trial.

## Reference pixel measurements (trial build)

| Bake | Outline px cleared | Added | Authored px changed | Opaque px | Lint |
| --- | --- | --- | --- | --- | --- |
| pelican before (`pelican-bike@1`) | — | — | — | 539 | 100 |
| holes `"fill"` | 0 | 0 | 0 | 539 | 100 |
| holes `"open"` | 70 | 0 | 0 | 469 | 100 |
| holes `"open"` plus `outline: false` on the six thin parts | 94 | 0 | 0 | 445 | 100 |

The holes-open bake equals DSK's `pelican-holes-open-1x.png` pixel for pixel, the combined bake equals DSK's `pelican-after-cn039-1x.png`, and the before bake equals `pelican-before-1x.png`. Both measured counts match the plan and CN-039 §6.

## Gates & hand-back

Run with `export TMPDIR=/tmp`:

1. `npx depcruise --config .dependency-cruiser.cjs src tools` (exits 0)
2. `npx tsc --noEmit -p tsconfig.json && npx tsc -p tools/tsconfig.json --noEmit` (exit 0)
3. `npm run green` (`1828 pass / 0 fail`, `FLOOR 1828`, `check:diff 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`)
4. `node --test tests/art/a2-1m2-holes.test.ts tests/art/a2-1m1-edges.test.ts tests/recipe-parity.test.ts tests/art/a2-1c-finish.test.ts`
5. Sequential smokes: b2s (37 ok `SMOKE PASS`, check 11 at 0 resizes) and f4b1 (14 ok `SMOKE PASS`).
6. A2-1k gate: demo-map bakes byte-identical, b2s check 11 at 0 resizes, frame path unchanged.
7. `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1m2.md)"` (<= 400 cap, target <= 350).
8. Commit `handback/step-a2-1m2/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt` on `step/a2-1m2-r1-chatA`.

## Reference diff

```diff
diff --git a/src/art/recipe-finish.ts b/src/art/recipe-finish.ts
index 3fcff0c..f6136e4 100644
--- a/src/art/recipe-finish.ts
+++ b/src/art/recipe-finish.ts
@@ -7,7 +7,7 @@ import { NO_SHIFT, wrapCoord, type VaryShift } from "./recipe-vary.ts";
 /** v2 finish wiring (A2-1c): per-op shade.texture / shade.dither after the ops, then the CN-037 section 6 finish order sel-out, AO, dither, outer outline. v2 documents only; v1 bakes never call this module. */
 export type Obj = Record<string, unknown>;
 /** Named defaults (Law 12). The ink outline colour is PALETTE.outline.colour (#2a1630), the DSK v2 data contract ink colour. */
-export const FINISH_DEFAULTS = { selout: false, dither: "none", outline: "tinted", autoStep: -1, noBias: 0, clear: 0 } as const;
+export const FINISH_DEFAULTS = { selout: false, dither: "none", outline: "tinted", holes: "fill", autoStep: -1, noBias: 0, clear: 0 } as const;
 /** Named defaults (Law 12) for the CN-039 per-op edge flags: absent means the op seeds the outer outline and receives sel-out and AO darkening. */
 export const OP_EDGE_DEFAULTS = { outline: true, selout: true } as const;
 const NO_OP = -1, F = FINISH_DEFAULTS, STRIDE = 4, ALPHA = 3, RED = 0, GREEN = 1, BLUE = 2, ZERO = 0, ONE = 1;
@@ -74,6 +74,41 @@ export function opEdgeMask(ops: readonly unknown[], owner: Int16Array, key: "out
   }
   return Array.from(owner, (o) => o !== NO_OP && off[o] === true);
 }
+/** Enclosed holes (CN-039 section 4.4): non-authored pixels that a 4-connected flood from the canvas border, through non-authored pixels, does not reach. Connectivity does not wrap. */
+export function enclosedHoles(mat: readonly (string | null)[], w: number, h: number): boolean[] {
+  const outside = mat.map(() => false), stack: number[] = [];
+  const visit = (i: number): void => {
+    if (at(mat, i) !== null || outside[i] === true) {
+      return;
+    }
+    outside[i] = true;
+    stack.push(i);
+  };
+  for (let x = ZERO; x < w; x++) {
+    visit(x);
+    visit((h - ONE) * w + x);
+  }
+  for (let y = ZERO; y < h; y++) {
+    visit(y * w);
+    visit(y * w + w - ONE);
+  }
+  while (stack.length > ZERO) {
+    const i = stack.pop() ?? ZERO, x = i % w, y = Math.floor(i / w);
+    if (x > ZERO) {
+      visit(i - ONE);
+    }
+    if (x < w - ONE) {
+      visit(i + ONE);
+    }
+    if (y > ZERO) {
+      visit(i - w);
+    }
+    if (y < h - ONE) {
+      visit(i + w);
+    }
+  }
+  return mat.map((m, i) => m === null && outside[i] !== true);
+}
 /** Runs the v2 finish for one baked sprite and returns the final RGBA. Order: per-op shade modes, colourise, sel-out, AO, finish dither, outer outline (tinted or ink). Inputs are never mutated. */
 export function finishV2(sprite: Sprite, doc: Obj, ops: readonly unknown[], owner: Int16Array, seed: number, shift: VaryShift = NO_SHIFT, seamless = false): Uint8Array {
   const { w, h, mat, nolin } = sprite, step = [...sprite.step], fin = finishOf(doc);
@@ -98,9 +133,10 @@ export function finishV2(sprite: Sprite, doc: Obj, ops: readonly unknown[], owne
   if (outline === "none") {
     return out;
   }
+  const holes = fin?.["holes"] ?? F.holes, opened = holes === "open" ? enclosedHoles(mat, w, h) : undefined;
   const ink = outline === "ink" ? rgb(PALETTE.outline.colour) : null;
   for (let i = ZERO; i < edge.length; i++) {
-    if (at(mat, i) !== null || at(edge, i) === null) {
+    if (at(mat, i) !== null || at(edge, i) === null || (opened !== undefined && opened[i] === true)) {
       continue;
     }
     out.set(full.subarray(i * STRIDE, i * STRIDE + STRIDE), i * STRIDE);
diff --git a/src/types/art-recipe-v2-grammar.ts b/src/types/art-recipe-v2-grammar.ts
index cf67394..954929a 100644
--- a/src/types/art-recipe-v2-grammar.ts
+++ b/src/types/art-recipe-v2-grammar.ts
@@ -295,9 +295,10 @@ export function checkRecipeV2(doc: Obj): RecipeV2Fail | null {
   }
   const fe = doc["finish"];
   if (fe !== undefined) {
-    if (!isObj(fe) || !only(fe, ["selout", "ao", "dither", "outline"])) return bad("bad finish");
+    if (!isObj(fe) || !only(fe, ["selout", "ao", "dither", "outline", "holes"])) return bad("bad finish");
     const ao = fe["ao"];
     if ((fe["selout"] !== undefined && typeof fe["selout"] !== "boolean") || (ao !== undefined && (!isObj(ao) || !only(ao, ["radius"]) || (ao["radius"] !== undefined && ao["radius"] !== 1 && ao["radius"] !== 2))) || (fe["dither"] !== undefined && fe["dither"] !== "none" && fe["dither"] !== "bayer4") || (fe["outline"] !== undefined && fe["outline"] !== "tinted" && fe["outline"] !== "ink" && fe["outline"] !== "none")) return bad("bad finish");
+    if (fe["holes"] !== undefined && fe["holes"] !== "fill" && fe["holes"] !== "open") return bad("bad finish holes");
   }
   const ti = doc["tile"];
   if (ti !== undefined && (!isObj(ti) || !only(ti, ["seamless", "variants"]) || (ti["seamless"] !== undefined && typeof ti["seamless"] !== "boolean") || (ti["variants"] !== undefined && (!isInt(ti["variants"]) || ti["variants"] < 1 || ti["variants"] > 4)))) return bad("bad tile");
diff --git a/tests/FLOOR b/tests/FLOOR
index e2241f0..a4a445d 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1821
+1828
diff --git a/tests/art/a2-1m1-edges.test.ts b/tests/art/a2-1m1-edges.test.ts
index d23f2cf..e4b8277 100644
--- a/tests/art/a2-1m1-edges.test.ts
+++ b/tests/art/a2-1m1-edges.test.ts
@@ -149,7 +149,7 @@ test("A2-1m1 goldens: new keys absent, or outline tinted or ink, keep every gold
   assert.equal(checked >= 25, true);
 });
 
-test("A2-1m1 validation: both readers agree, Law 10 keeps stored values, and holes stays bad finish until A2-1m2", () => {
+test("A2-1m1 validation: both readers agree, Law 10 keeps stored values, and holes open is accepted since A2-1m2", () => {
   const base = v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 } }]);
   const rows: readonly [string, Doc, string | null][] = [
     ["outline no", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, outline: "no" }]), "op[0] bad outline"],
@@ -157,7 +157,7 @@ test("A2-1m1 validation: both readers agree, Law 10 keeps stored values, and hol
     ["edges", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, edges: { outline: false } }]), "op[0] unknown key"],
     ["none", { ...base, finish: { outline: "none" } }, null],
     ["None", { ...base, finish: { outline: "None" } }, "bad finish"],
-    ["holes", { ...base, finish: { holes: "open" } }, "bad finish"],
+    ["holes", { ...base, finish: { holes: "open" } }, null],
     ["none bad per-op", v2([{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 }, outline: null }], { finish: { outline: "none" } }), "op[0] bad outline"],
   ];
   for (const [name, doc, reason] of rows) {
diff --git a/tests/art/a2-1m2-holes.test.ts b/tests/art/a2-1m2-holes.test.ts
new file mode 100644
index 0000000..972d15f
--- /dev/null
+++ b/tests/art/a2-1m2-holes.test.ts
@@ -0,0 +1,164 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync, readdirSync } from "node:fs";
+import { test } from "node:test";
+import { bakeBase, bakeRecipe, bakeRecipeInspect, colourise, lintRecipe } from "../../src/art/index.ts";
+import { FINISH_DEFAULTS } from "../../src/art/recipe-finish.ts";
+import { validateArtRecipe } from "../../src/art/recipe-validate.ts";
+import { readRecipeDoc } from "../../src/project/read/recipe.ts";
+type Doc = Record<string, unknown>;
+type Op = Record<string, unknown>;
+const root = new URL("../../", import.meta.url);
+const read = (p: string): Doc => JSON.parse(readFileSync(new URL(p, root), "utf8")) as Doc;
+const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
+const SEED = 0, TILE = 32, TILE_48 = 48, STRIDE = 4, ALPHA = 3, NO_OP = -1, CLEAR = 0;
+const MOSS_SHA = "5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6";
+const CRATE_32_SHA = "99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88";
+const CRATE_48_SHA = "97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984";
+const THIN = ["frame_r", "frame_b", "frame_g", "handlebars", "crank", "pelican_leg"];
+const PELICAN_HOLES_CLEARED = 70, PELICAN_HOLES_OPT_OUT_CLEARED = 94, PELICAN_AUTHORED = 334, LINT_CLEAN = 100;
+const NO_FINISH: Doc = {};
+const sha = (b: Uint8Array): string => createHash("sha256").update(b).digest("hex");
+const opsOf = (d: Doc): Op[] => d["ops"] as Op[];
+const finishOf = (d: Doc): Doc => (d["finish"] as Doc | undefined) ?? NO_FINISH;
+const rgbaOf = (doc: unknown, tile = TILE): Uint8Array => {
+  const b = bakeRecipe(doc, undefined, SEED, tile);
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
+const variant = (holes: string | undefined, thin: boolean, outline?: string): Doc => {
+  const d = pelican();
+  for (const op of opsOf(d)) {
+    if (thin && THIN.includes(String(op["id"]))) {
+      op["outline"] = false;
+    }
+  }
+  const finish = { ...finishOf(d) };
+  if (holes !== undefined) {
+    finish["holes"] = holes;
+  }
+  if (outline !== undefined) {
+    finish["outline"] = outline;
+  }
+  d["finish"] = finish;
+  return d;
+};
+const withHoles = (d: Doc, holes: string): Doc => ({ ...clone(d), formatVersion: 2, finish: { ...finishOf(d), holes } });
+const lintScore = (d: unknown): unknown => {
+  const l = lintRecipe(d);
+  return "score" in l ? l.score : l;
+};
+
+test("A2-1m2 defaults: finish.holes defaults to fill (Law 12)", () => {
+  assert.equal(FINISH_DEFAULTS.holes, "fill");
+});
+
+test("A2-1m2 binding: holes fill and open give identical pixels wherever no enclosed holes exist", () => {
+  const moss = read("data/recipes/moss-crate@1.json"), lantern = read("data/recipes/stone-lantern@1.json");
+  for (const [name, d] of [["moss-crate lifted", moss], ["stone-lantern@1", lantern]] as const) {
+    assert.equal(same(rgbaOf(withHoles(d, "fill")), rgbaOf(withHoles(d, "open"))), true, name);
+    assert.equal(same(rgbaOf(withHoles(d, "open")), rgbaOf({ ...clone(d), formatVersion: 2 })), true, name);
+  }
+});
+
+test("A2-1m2 pelican: holes open clears 70 outline px, the wheels become rings, and no authored pixel changes", () => {
+  const before = pelican(), open = variant("open", false);
+  assert.equal([...ownersOf(before)].filter((o) => o !== NO_OP).length, PELICAN_AUTHORED);
+  assert.deepEqual(diff(before, open), { cleared: PELICAN_HOLES_CLEARED, added: 0, authoredChanged: 0 });
+  assert.equal(same(rgbaOf(variant("fill", false)), rgbaOf(before)), true);
+  assert.equal(lintScore(open), LINT_CLEAN);
+});
+
+test("A2-1m2 pelican: holes open plus outline false on the thin parts clears 94 outline px and changes no authored pixel", () => {
+  const before = pelican(), both = variant("open", true);
+  assert.deepEqual(diff(before, both), { cleared: PELICAN_HOLES_OPT_OUT_CLEARED, added: 0, authoredChanged: 0 });
+  assert.equal(lintScore(both), LINT_CLEAN);
+});
+
+test("A2-1m2 none: with finish.outline none, holes absent, fill and open give identical pixels", () => {
+  const none = rgbaOf(variant(undefined, false, "none"));
+  for (const holes of ["fill", "open"]) {
+    assert.equal(same(rgbaOf(variant(holes, false, "none")), none), true, holes);
+    assert.equal(same(rgbaOf(variant(holes, true, "none")), rgbaOf(variant(undefined, true, "none"))), true, holes);
+  }
+});
+
+test("A2-1m2 goldens: holes absent, or fill, keeps every golden byte-identical", () => {
+  const moss = read("data/recipes/moss-crate@1.json");
+  assert.equal(sha(rgbaOf(moss)), MOSS_SHA);
+  assert.equal(sha(colourise(bakeBase("crate", TILE).sprite)), CRATE_32_SHA);
+  assert.equal(sha(colourise(bakeBase("crate", TILE_48).sprite)), CRATE_48_SHA);
+  const lifted = { ...moss, formatVersion: 2 };
+  assert.equal(same(rgbaOf(lifted), rgbaOf(moss)), true);
+  assert.equal(same(rgbaOf(withHoles(moss, "fill")), rgbaOf(moss)), true);
+  const dirs = ["data/recipes/", "tests/fixtures/bg-1a/hardened/", "tests/fixtures/bg-1a/naive/"];
+  let checked = 0, bg = 0;
+  for (const dir of dirs) {
+    for (const f of readdirSync(new URL(dir, root)).filter((n) => n.endsWith(".json")).sort()) {
+      const d = read(dir + f);
+      if (d["formatVersion"] !== 2) {
+        continue;
+      }
+      assert.equal(same(rgbaOf(withHoles(d, "fill")), rgbaOf(d)), true, dir + f);
+      checked++;
+      if (dir.includes("bg-1a")) {
+        bg++;
+      }
+    }
+  }
+  assert.equal(bg, 24);
+  assert.equal(checked >= 25, true);
+});
+
+test("A2-1m2 validation: both readers accept fill and open, report bad finish holes, and keep bad finish", () => {
+  const base = { kind: "art-recipe", formatVersion: 2, id: "holes-test", version: 1, name: "Holes Test", size: { w: 16, h: 16 }, ops: [{ op: "rect", x: 2, y: 2, w: 4, h: 4, mat: "crate", shade: { kind: "flat", step: 3 } }] };
+  const rows: readonly [string, Doc, string | null][] = [
+    ["fill", { ...base, finish: { holes: "fill" } }, null],
+    ["open", { ...base, finish: { holes: "open" } }, null],
+    ["open none", { ...base, finish: { holes: "open", outline: "none" } }, null],
+    ["Open", { ...base, finish: { holes: "Open" } }, "bad finish holes"],
+    ["closed", { ...base, finish: { holes: "closed" } }, "bad finish holes"],
+    ["true", { ...base, finish: { holes: true } }, "bad finish holes"],
+    ["null", { ...base, finish: { holes: null } }, "bad finish holes"],
+    ["hole", { ...base, finish: { hole: "open" } }, "bad finish"],
+    ["bad outline and holes", { ...base, finish: { outline: "None", holes: "Open" } }, "bad finish"],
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
diff --git a/tests/fixtures/recipe-parity/cases.json b/tests/fixtures/recipe-parity/cases.json
index 2811534..82c1bdc 100644
--- a/tests/fixtures/recipe-parity/cases.json
+++ b/tests/fixtures/recipe-parity/cases.json
@@ -72,6 +72,12 @@
 {"name":"v2 cn039a outline none valid","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"none"},"shadow":"auto"},"ok":true},
 {"name":"v2 cn039a outline None","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"None"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"bad finish"},
 {"name":"v2 cn039a none with bad per-op outline","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none","outline":null},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"none"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"op[0] bad outline"},
-{"name":"v2 cn039 holes not yet accepted","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"holes":"open"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"bad finish"},
-{"name":"v2 cn039 outline on carve","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"carve","mask":{"kind":"rect","x":1,"y":1,"w":2,"h":2},"outline":false}],"finish":{"outline":"tinted"},"shadow":"auto"},"ok":false,"code":"recipeInvalid"}
+{"name":"v2 cn039 holes open valid","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"holes":"open"},"shadow":"auto"},"ok":true},
+{"name":"v2 cn039 outline on carve","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}},{"op":"carve","mask":{"kind":"rect","x":1,"y":1,"w":2,"h":2},"outline":false}],"finish":{"outline":"tinted"},"shadow":"auto"},"ok":false,"code":"recipeInvalid"},
+{"name":"v2 cn039 holes fill valid","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"holes":"fill"},"shadow":"auto"},"ok":true},
+{"name":"v2 cn039 bad holes Open","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"holes":"Open"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"bad finish holes"},
+{"name":"v2 cn039 bad holes closed","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"holes":"closed"},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"bad finish holes"},
+{"name":"v2 cn039 bad holes true","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"holes":true},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"bad finish holes"},
+{"name":"v2 cn039 bad holes null","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"holes":null},"shadow":"auto"},"ok":false,"code":"recipeInvalid","reason":"bad finish holes"},
+{"name":"v2 cn039a none with holes open valid","doc":{"kind":"art-recipe","formatVersion":2,"id":"knight-v2","version":1,"name":"Knight Starter","size":{"w":24,"h":28},"foot":[12,26],"bodyBase":"arbiter-v2b@1","materials":{"armor":"steel","cape":"team_blue","blade":"steel8","trim":"gold","skin":"skin","plume":"plume"},"layers":[{"id":"body"},{"id":"gear"},{"id":"detail"}],"ops":[{"op":"shape","id":"cape","layer":"body","role":"cloak","tree":{"kind":"poly","points":[[8,9],[16,9],[18,23],[6,23]]},"mat":"$cape","tone":"dark","light":"none"},{"op":"shape","id":"leg_l","layer":"body","role":"legs","tree":{"kind":"capsule","a":[10,17],"b":[10,25],"r":1.6},"mat":"$armor","tone":"shadow","light":"none","mirrorX":true},{"op":"shape","id":"torso","layer":"body","role":"body","tree":{"kind":"roundBox","c":[12,13],"half":[4,4],"r":1},"mat":"$armor","tone":"shadow","light":"none"},{"op":"ellipse","id":"head","layer":"body","role":"face","at":{"of":"face","anchor":"center","dy":-1},"rx":4,"ry":3.5,"mat":"$skin","tone":"light","shade":{"kind":"flat"}},{"op":"rect","id":"helm","layer":"gear","role":"head","at":{"of":"head","anchor":"topCenter","dy":-1},"x":-4,"y":0,"w":9,"h":3,"mat":"$armor","tone":"mid","shade":{"kind":"flat"}},{"op":"rect","id":"plume","layer":"detail","role":"trim","at":{"of":"helm","anchor":"topCenter","dy":-1},"x":-1,"y":0,"w":3,"h":2,"mat":"$plume","tone":"rim","shade":{"kind":"flat"}},{"op":"put","layer":"detail","role":"eyes","at":"eyes","points":[[-3,0],[-2,0],[1,0],[2,0]],"mat":"iron","tone":"dark"},{"op":"shape","id":"shield","layer":"gear","role":"held","at":"hand_L","tree":{"kind":"roundBox","c":[0,1],"half":[2,3],"r":0.8},"mat":"$trim","tone":"rim","light":"none"},{"op":"shape","id":"sword","layer":"gear","role":"weapon","at":"hand_R","tree":{"kind":"capsule","a":[0,1],"b":[3,-8],"r":1},"mat":"$blade","tone":"rim","light":"none"},{"op":"rect","layer":"gear","role":"trim","at":{"of":"sword","anchor":"bottomCenter"},"x":-2,"y":-1,"w":4,"h":1,"mat":"$trim","tone":"light","shade":{"kind":"flat"}}],"finish":{"outline":"none","holes":"open"},"shadow":"auto"},"ok":true}
 ]
```
