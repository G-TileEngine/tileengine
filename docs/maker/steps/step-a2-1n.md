# Step A2-1n r1: Roll 4 readability-gate parity with lint

- **Step id:** `step-a2-1n` (Phase 1c.4 slice `A2-1n`, Non-UI, ChatA only)
- **Branch:** `step/a2-1n-r1-chatA`
- **Hand-back:** `handback/step-a2-1n/r1/HANDBACK.md` (plus `changed-files.txt` and `stat.txt`)
- **Base:** `origin/main` `3ae8c68a3b9703f0e60dc90e2ea4e9881927419d` (`FLOOR 1775`), or the docs-only commit that added `docs/maker/steps/step-a2-1n.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1n.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Make Roll 4 (`rollVariants`) gate 1x readability exactly as `lintRecipe` does. Today `rollVariants` calls `gateReadability1x` on every candidate without op roles and never skips, so v2 props and buildings are judged by the colour fallback (for example `hardened/treasure-chest`, lint 100, has all 4 candidates rejected as `weaponMerged`). Export lint's role rule as one shared helper and use it in both places. The fix changes only Roll 4 keeper flags and reasons, never bake bytes.

Plan row 7 (`docs/maker/phase-1c4-slice-plan.md`), word for word:

> | 7 | A2-1n | Non-UI. Roll 4 readability-gate parity with lint, per EA rulings ART-R1 and ART-R6, `docs/maker/ai-blindfold-gauntlet-lint-macros.md` line 87 and `docs/maker/ai-blindfold-gauntlet-bg1a-amendment-v2.md` line 64. Export lint's role rule (`src/art/recipe-lint.ts` lines 254–256 at `cda897a0`) as one shared helper; do not copy it. `rollVariants` (`src/art/debug-panels.ts` lines 164–170) computes roles once from the doc's ops and skips the gate or passes `{ roles }`, exactly as `lintRecipe` does; line 170 stays. Repro test: `tests/fixtures/bg-1a/hardened/treasure-chest.json` (lint 100) has all 4 candidates keepers after the fix; before the fix they fail `weaponMerged`. Pin the measured keeper flips in `tests/fixtures/bg-1a/`: hardened knight and hardened dual-blade-rogue ✕→✓; naive dual-blade-rogue and naive tavern ✕→✓; naive boss-monster, naive skeleton and naive slime ✓→✕, matching their lint `readability1x` fail; naive knight's reasons become `eyesMerged`, `weaponMerged`. Unchanged: `stone-lantern@1`, `moss-crate@1`, `stone-lantern@2`, `stone-lantern-kasuga@1` and `moss-crate@2`. All bake goldens byte-identical. The authoring guide's Roll 4 workaround paragraph (`docs/maker/art/recipe-authoring-guide.md` section 7, lines 153 and 157 at `cda897a0`) is replaced with DSK-supplied text in the same push. A2-1n edits `src/art` (`recipe-lint.ts`, `debug-panels.ts`), so it uses the A2-1k gate instead of phone rows. The kit must show the drawn play-stage pixels don't change: the demo-map bakes are byte-identical, b2s smoke gives 37 ok with check 11 at 0 resizes, and the frame path is unchanged (no edits to the play-stage frame/render modules). The fix changes only Roll 4 keeper flags, never bake bytes. If any of those proofs fail, phone rows become required. A headless Roll 4 timing check stays within the existing budget (ART-R6). Size about 40–80 lines. | SB-1r merged (order only) |

Specs, all on main:

- `docs/maker/phase-1c4-slice-plan.md` (row 7 `A2-1n`; rulings 9 ART-R1 and 14 ART-R6).
- `docs/maker/phase-1c4-checklist.md` (A2-1n gates).
- `docs/maker/ai-blindfold-gauntlet-lint-macros.md` line 87 (`readability1x` applies to recipes with `face`/`eyes` or `weapon`/`held` roles, or v1 fallback).
- `docs/maker/ai-blindfold-gauntlet-bg1a-amendment-v2.md` line 64 (v2 runs `readability1x` only when an op has role `face`, `eyes`, `weapon` or `held`).

Guide text (not in the builder diff): DSK guide r3.2: `share/recipe-authoring-guide-r3.2/recipe-authoring-guide.md` (269 lines, sha256 `d9fdbd893919ec39242be5efc2154b708103ba0b7fcf0129222f408e09a2a56e`; SHA256SUMS `efdd3f958c0b73199ea59bba1f6ec272c8be8785bb318faca6b4cfc9151726c2`), target `docs/maker/art/recipe-authoring-guide.md`, replacing r3.1 on main; CoS pushes it with the merge, not in the builder diff.

Bump `tests/FLOOR` from `1775` to `1781` (6 new tests).

## Where the role rule lives on `3ae8c68a`

- `src/art/recipe-lint.ts` lines 254–256 (unchanged position since `cda897a0`): `recipeVersion`, `roles`, and the skip-or-run call to `gateReadability1x(px, attr, { roles })`. `READ_ROLES` is line 43.
- `src/art/debug-panels.ts` `rollVariants` lines 159–173; the gate call is line 168 (`gateReadability1x(seen.baked, seen.attribution)`, no roles); the candidate push is line 170.

## Rulings

- **ART-R1:** the guide's section 7 issue is a code bug. Roll 4 must gate readability exactly as lint does.
- **ART-R6:** A2-1n edits `src/art`, so it uses the A2-1k gate instead of phone rows: demo-map bakes byte-identical, b2s 37 ok with check 11 at 0 resizes, frame path unchanged. If any proof fails, phone rows become required.
- **A2-1n-R1 (EA ruling):** the "unchanged" pin covers only the recipes on main, `stone-lantern@1` and `moss-crate@1`. The checks for `stone-lantern@2`, `stone-lantern-kasuga@1` and `moss-crate@2` are deferred to AR-1a, AR-1b and AR-1c.
- **A2-1n-R2 (EA ruling):** the guide text is a DSK docs file that CoS pushes with the merge. It is not in the builder diff. Do not edit `docs/maker/art/recipe-authoring-guide.md`.
- **Shared helper, lint unchanged:** `recipeReadGate(doc)` in `src/art/recipe-lint.ts` holds the moved rule and returns `{ roles, run }`. `lintRecipe` calls it instead of its inline rule; its report stays byte-identical (pinned by the existing lint tests and the 24-fixture lint report hash pin).
- **Roll 4:** `rollVariants` computes `recipeReadGate(doc)` once before the slot loop. Each candidate runs `gateReadability1x(seen.baked, seen.attribution, { roles: gate.roles })` when `gate.run`, else uses the named `GATE_SKIPPED` (`pass: true`, no reasons). The candidate push line stays as it is.

## Measured keeper changes (EA trial on `3ae8c68a`, `rollVariants(doc, undefined, undefined, 32)`)

K = keeper, x = not keeper; reasons in brackets. Every row is the same for all 4 candidates.

| Fixture | Lint score | Lint `readability1x` | Before | After |
| --- | ---: | --- | --- | --- |
| `hardened/treasure-chest` | 100 | pass | x[`weaponMerged`] | K[] |
| `hardened/knight` | 100 | pass | x[`paletteCount`,`eyeTooSmall`] | K[`paletteCount`] |
| `hardened/dual-blade-rogue` | 100 | pass | x[`paletteCount`,`eyeTooSmall`] | K[`paletteCount`] |
| `naive/dual-blade-rogue` | 88 | pass | x[`eyeTooSmall`] | K[] |
| `naive/tavern` | 52 | pass | x[`lumaContrast`,`weaponMerged`] | K[`lumaContrast`] |
| `naive/boss-monster` | 39 | fail `eyeTooSmall`, `speckle` | K[] | x[`eyeTooSmall`,`speckle`] |
| `naive/skeleton` | 51 | fail `eyesMerged` | K[] | x[`eyesMerged`] |
| `naive/slime` | 39 | fail `faceTooSmall`, `eyeTooSmall`, `eyeContrast`, `speckle` | K[`lumaContrast`] | x[`lumaContrast`,`faceTooSmall`,`eyeTooSmall`,`eyeContrast`,`speckle`] |
| `naive/knight` | 63 | fail `eyesMerged`, `weaponMerged` | x[`faceTooSmall`,`weaponMerged`] | x[`eyesMerged`,`weaponMerged`] |
| `stone-lantern@1` | 100 | pass | K[] K[] K[] K[`paletteCount`] | unchanged |
| `moss-crate@1` (v1) | 76 | pass | K[] | unchanged |

The other 15 BG-1a fixtures keep the same keeper flags and reasons. `paletteCount`, `lumaContrast`, `outlineTint`, `orphanNoise` and `occludedOp` in reasons are Art Health warnings; they are listed but do not make `health.ok` false. All lint reports, all bake bytes and all Roll 4 candidate pixels are identical before and after.

## Skip parity and DSK guide r3.2 check

The new skip-parity test covers all 24 BG-1a fixtures plus `moss-crate@1` and `stone-lantern@1`. For each doc it takes lint's run/skip decision from the spec rule written in the test, checks `recipeReadGate(doc).run` equals it, checks lint's `readability1x` reasons equal the role-aware gate reasons when it runs and are empty when it skips, and checks each of the 4 Roll 4 candidates carries exactly the Art Health reasons plus the role-aware gate reasons when lint runs, or only the Art Health reasons when lint skips.

DSK guide r3.2 against the trial tree:

- Line 78: "`lintRecipe`, Roll 4 and the finish passes read them". Matches: Roll 4 now reads roles through `recipeReadGate`.
- Line 154: "`lintRecipe` and Roll 4 apply the same rule. On v2 it runs only if some op has role `face`, `eyes`, `weapon` or `held`." Matches.
- Line 156: weapon fallback "Once the gate runs". Matches: the fallback is inside `gateReadability1x`, which both now call with the same roles.
- Line 158: "`rollVariants` passes the op roles to `gateReadability1x` and skips the gate exactly when `lintRecipe` does". Matches. "If either the gate or Art Health fails, the candidate gets `keeper: false` and is dimmed". Matches: `keeper: health.ok && read.pass`, and the strip marks a non-keeper with `data-dim="1"` (pinned by test).

No mismatch found.

## Timing (ART-R6)

No numeric Roll 4 budget exists in the repo, so the check is after <= before x 1.1. Headless Node, 24 BG-1a fixtures, one `rollVariants` each, median of 20 rounds after 5 warm-up rounds, 3 runs:

| Run | Before (ms) | After (ms) | Ratio |
| --- | ---: | ---: | ---: |
| 1 | 157.77 | 162.58 | 1.030 |
| 2 | 175.56 | 166.34 | 0.947 |
| 3 | 158.54 | 155.38 | 0.980 |

Within budget.

## A2-1k gate proofs (EA trial)

- Demo-map bakes: `objectsWithRecipes` on `data/templates/demo.tileproj` gives 4 objects and 1 recipe asset `recipe:["moss-crate@1",null,null,32]` 19x27 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, identical before and after.
- Bake goldens and fixtures: no file under `tests/tools/golden`, `tests/fixtures` or `data` changes; the 26 recipes' bakes at tiles 32 and 48, seeds 0, 1, 7 are identical.
- b2s smoke: 37 ok, `SMOKE PASS`, check 11 at 0 resizes (390 and 360). f4b1 smoke: 14 ok, `SMOKE PASS`.
- Frame path: the diff touches only `src/art/debug-panels.ts`, `src/art/recipe-lint.ts`, `tests/FLOOR` and the new test. No play-stage frame or render module changes.

## Decisions

- **Size:** 140 changed lines (`+134 -6`) against `3ae8c68a`. Above the plan's "about 40–80" because the per-fixture, per-candidate pins, the lint hash pin and the skip-parity test add 119 test lines; the source change is 19 lines. Within the 350 target and 400 cap.
- **Skipped gate value:** `GATE_SKIPPED` lets the candidate push line stay unchanged, as the plan row asks.
- **Helper not re-exported** from `src/art/index.ts`; the test imports it from `src/art/recipe-lint.ts`.

## Files

| File | Delta | Blob SHA (trial) |
| --- | --- | --- |
| `src/art/debug-panels.ts` | +4 −2 | `d280bad40939a42f96c5fe301e287b1997e75815` |
| `src/art/recipe-lint.ts` | +10 −3 | `c68303b445edf2dd59b4c803cd4d2e6b5df5ce66` |
| `tests/FLOOR` | +1 −1 | `68194d9781a41bea2f1ca6a4c979af56da947975` |
| `tests/art/a2-1n-roll4-gate.test.ts` (new) | +119 −0 | `3b9668c0c066754a81c6c380bedadbd94ff35351` |

## Out of scope / do not touch

- `stone-lantern@2`, `stone-lantern-kasuga@1` and `moss-crate@2` keeper checks (A2-1n-R1): deferred to AR-1a, AR-1b and AR-1c. Their 4/4-keeper gate already runs through the fixed Roll 4.
- `docs/maker/art/recipe-authoring-guide.md` (A2-1n-R2): DSK guide r3.2 is pushed by CoS with the merge.
- Do not change `gateReadability1x`, Art Health, bake code, goldens or fixtures.
- Do not edit `tools/`, `src/runtime/`, play-stage frame or render modules, or `scripts/`.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe`, `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`, `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`, `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`, `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`, `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`.

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-a2-1n.md)"` <= 400 hard cap (target <= 350; EA trial: 140 changed lines, `+134 -6`).
- `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0 (430 modules, 0 violations).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1781 pass / 0 fail`, `FLOOR 1781`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/art/a2-1n-roll4-gate.test.ts tests/art/bg-1a-recipe-lint.test.ts tests/art/bg-1b-recipe-lint.test.ts tests/art/a1-1g-panels-variants.test.ts tests/art/a2-1k-roll4-vary.test.ts` passes (`28 pass / 0 fail`).
- `hardened/treasure-chest` has all 4 candidates as keepers; the keeper table above holds per fixture and per candidate; `stone-lantern@1` and `moss-crate@1` keepers unchanged; lint reports of all 24 BG-1a fixtures unchanged.
- Skip parity holds on all 26 docs.
- A2-1k gate: demo-map bakes byte-identical, all bake goldens byte-identical, b2s smoke `37 ok` `SMOKE PASS` with check 11 at 0 resizes, f4b1 smoke `14 ok` `SMOKE PASS`, no play-stage frame or render module edited. If any of these fails, phone rows become required.
- Headless Roll 4 timing on the 24 fixtures: after <= before x 1.1.
- 7/7 permanent pins unchanged.
- Branch `step/a2-1n-r1-chatA`. Never push to main.

## Reference diff (EA trial tree (git write-tree) `0171c5a2e7e579b25cadcaf38b627a30cb72b392`, on base `3ae8c68a`)

```diff
diff --git a/src/art/debug-panels.ts b/src/art/debug-panels.ts
index 26e3c61..d280bad 100644
--- a/src/art/debug-panels.ts
+++ b/src/art/debug-panels.ts
@@ -1,6 +1,7 @@
 import { lintArtHealth } from "./art-health-2.ts";
 import { ART_HEALTH_DEFAULTS } from "./art-health.ts";
 import { PALETTE, rgb, type Rgb } from "./palette.ts";
+import { recipeReadGate } from "./recipe-lint.ts";
 import { gateReadability1x } from "./readability.ts";
 import { bakeRecipeInspect, NO_OP } from "./recipe-inspect.ts";
 import { RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, validateArtRecipe, type RecipeFail } from "./recipe-validate.ts";
@@ -156,16 +157,17 @@ export function variantSeed(canonicalHash: string, baseSeed: number, slot: numbe
   const hex = sha256Hex(new TextEncoder().encode(canonicalHash + ":" + String(baseSeed) + ":" + String(slot)));
   return Number.parseInt(hex.slice(ZERO, D.hashWordHex), SHIFT);
 }
+const NO_GATE_REASONS: readonly string[] = [], GATE_SKIPPED = { pass: true, reasons: NO_GATE_REASONS } as const;
 export function rollVariants(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): RollResult {
   const checked = validateArtRecipe(doc);
   if (!checked.ok) return checked;
   const baseSeed = seed === undefined ? RECIPE_DEFAULT_SEED : seed >>> ZERO, canonicalHash = recipeCanonicalHash(doc), given = params ?? NO_PARAMS;
-  const variants: VariantCandidate[] = [];
+  const gate = recipeReadGate(doc), variants: VariantCandidate[] = [];
   for (let slot = ZERO; slot < D.variantsCount; slot++) {
     const vs = variantSeed(canonicalHash, baseSeed, slot), slotParams = rollVaryParams(checked.recipe, given, vs);
     const seen = bakeRecipeInspect(checked.recipe, slotParams, vs, tile);
     if (!seen.ok) return seen;
-    const health = lintArtHealth(seen.baked, seen.attribution), read = gateReadability1x(seen.baked, seen.attribution);
+    const health = lintArtHealth(seen.baked, seen.attribution), read = gate.run ? gateReadability1x(seen.baked, seen.attribution, { roles: gate.roles }) : GATE_SKIPPED;
     const reasons = [...health.findings.filter((f) => f.severity !== "info").map((f) => f.code), ...read.reasons];
     variants.push({ slot, seed: vs, params: slotParams, rgba: seen.baked.rgba, w: seen.baked.w, h: seen.baked.h, keeper: health.ok && read.pass, reasons });
   }
diff --git a/src/art/recipe-lint.ts b/src/art/recipe-lint.ts
index da04e3b..c68303b 100644
--- a/src/art/recipe-lint.ts
+++ b/src/art/recipe-lint.ts
@@ -192,6 +192,14 @@ export function paletteLockPixels(px: ArtHealthPixels, attr: OpAttribution): num
   }
   return out;
 }
+export type RecipeReadGate = { readonly roles: readonly string[]; readonly run: boolean };
+/** Lint's 1x readability role rule, shared with Roll 4: v1 always runs; v2 runs only when an op has role face, eyes, weapon or held. */
+export function recipeReadGate(doc: unknown): RecipeReadGate {
+  const raw: Obj = isObj(doc) ? doc : {}, ops = Array.isArray(raw["ops"]) ? raw["ops"] : [];
+  const recipeVersion = raw["formatVersion"] === 2 ? 2 : 1;
+  const roles = recipeVersion === 2 ? ops.map((op) => isObj(op) && typeof op["role"] === "string" ? op["role"] : "none") : ops.map(() => "none");
+  return { roles, run: recipeVersion !== 2 || roles.some((role) => READ_ROLES.includes(role)) };
+}
 export function lintRecipe(doc: unknown, options: RecipeLintOptions = {}): RecipeLintResult {
   if (options.kind !== undefined && !KINDS.includes(options.kind)) {
     throw new RangeError("lintRecipe kind must be character, creature, prop, building or vfx");
@@ -251,9 +259,8 @@ export function lintRecipe(doc: unknown, options: RecipeLintOptions = {}): Recip
   const ops = Array.isArray(raw["ops"]) ? raw["ops"] : [];
   const mirrorApplies = MIRROR_KINDS.includes(kind);
   const mirrored = !mirrorApplies ? [] : ops.flatMap((op, i) => isObj(op) && op["mirrorX"] !== undefined && op["mirrorX"] !== false && (op["role"] === "weapon" || op["role"] === "held") ? [i] : []);
-  const recipeVersion = raw["formatVersion"] === 2 ? 2 : 1;
-  const roles = recipeVersion === 2 ? ops.map((op) => isObj(op) && typeof op["role"] === "string" ? op["role"] : "none") : ops.map(() => "none");
-  const read = recipeVersion !== 2 || roles.some((role) => READ_ROLES.includes(role)) ? gateReadability1x(px, attr, { roles }) : null;
+  const gate = recipeReadGate(doc);
+  const read = gate.run ? gateReadability1x(px, attr, { roles: gate.roles }) : null;
   const reasons = read === null ? [] : [...read.reasons];
   const missingBounds = w * h < D.sdfBoundsArea ? [] : ops.flatMap((op, i) => isObj(op) && op["op"] === "shape" && op["bounds"] === undefined ? [i] : []);
   const doubles = outlineDoublePixels(px, attr);
diff --git a/tests/FLOOR b/tests/FLOOR
index 23f6521..68194d9 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1775
+1781
diff --git a/tests/art/a2-1n-roll4-gate.test.ts b/tests/art/a2-1n-roll4-gate.test.ts
new file mode 100644
index 0000000..3b9668c
--- /dev/null
+++ b/tests/art/a2-1n-roll4-gate.test.ts
@@ -0,0 +1,119 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { bakeRecipeInspect, gateReadability1x, lintArtHealth, lintRecipe, recipeCanonicalHash, rollVariants, rollVaryParams, variantSeed } from "../../src/art/index.ts";
+import { recipeReadGate } from "../../src/art/recipe-lint.ts";
+import { rollStripHtml } from "../../tools/maker/sketchbook-roll.ts";
+type Cand = readonly [boolean, readonly string[]];
+type Pin = readonly [string, number, readonly string[], string, readonly Cand[]];
+const TILE = 32, BASE_SEED = 0, SLOTS = 4, READ_ROLES: readonly string[] = ["face", "eyes", "weapon", "held"];
+const K = true, X = false, NONE: readonly string[] = [];
+const PINS: readonly Pin[] = [
+  ["naive/boss-monster.json", 39, ["eyeTooSmall", "speckle"], "efc064e015f884bc", [[X, ["eyeTooSmall", "speckle"]], [X, ["eyeTooSmall", "speckle"]], [X, ["eyeTooSmall", "speckle"]], [X, ["eyeTooSmall", "speckle"]]]],
+  ["naive/dual-blade-rogue.json", 88, NONE, "e1dee58766c5b635", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+  ["naive/fire-spell.json", 76, NONE, "d4ff04418aff30f1", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+  ["naive/hit-spark.json", 52, NONE, "806d57949d4ebafb", [[K, ["outlineTint"]], [K, ["outlineTint"]], [K, ["outlineTint"]], [K, ["outlineTint"]]]],
+  ["naive/hooded-mage.json", 63, ["eyeTooSmall", "eyeContrast", "speckle"], "ab65e2ea293e52a5", [[X, ["eyeTooSmall", "eyeContrast", "speckle"]], [X, ["eyeTooSmall", "eyeContrast", "speckle"]], [X, ["eyeTooSmall", "eyeContrast", "speckle"]], [X, ["eyeTooSmall", "eyeContrast", "speckle"]]]],
+  ["naive/knight.json", 63, ["eyesMerged", "weaponMerged"], "3424eb970faf6c14", [[X, ["eyesMerged", "weaponMerged"]], [X, ["eyesMerged", "weaponMerged"]], [X, ["eyesMerged", "weaponMerged"]], [X, ["eyesMerged", "weaponMerged"]]]],
+  ["naive/pine-tree.json", 64, NONE, "93ee67c6df1fac68", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+  ["naive/skeleton.json", 51, ["eyesMerged"], "68962d183885ed20", [[X, ["eyesMerged"]], [X, ["eyesMerged"]], [X, ["eyesMerged"]], [X, ["eyesMerged"]]]],
+  ["naive/slime.json", 39, ["faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"], "e000d9ccf1856652", [[X, ["lumaContrast", "faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"]], [X, ["lumaContrast", "faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"]], [X, ["lumaContrast", "faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"]], [X, ["lumaContrast", "faceTooSmall", "eyeTooSmall", "eyeContrast", "speckle"]]]],
+  ["naive/stone-bridge.json", 64, NONE, "844b6a52c18f461a", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+  ["naive/tavern.json", 52, NONE, "d0f3bcda9ec0579c", [[K, ["lumaContrast"]], [K, ["lumaContrast"]], [K, ["lumaContrast"]], [K, ["lumaContrast"]]]],
+  ["naive/treasure-chest.json", 52, NONE, "a9e07af4b7cf139e", [[K, ["occludedOp"]], [K, ["occludedOp"]], [K, ["occludedOp"]], [K, ["occludedOp"]]]],
+  ["hardened/boss-monster.json", 100, NONE, "3072dd536922471d", [[K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]]]],
+  ["hardened/dual-blade-rogue.json", 100, NONE, "b4104363d7994326", [[K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]]]],
+  ["hardened/fire-spell.json", 88, NONE, "6708dc2352ed5fec", [[K, ["orphanNoise"]], [K, ["orphanNoise"]], [K, ["orphanNoise"]], [K, ["orphanNoise"]]]],
+  ["hardened/hit-spark.json", 76, NONE, "2fe7843c910f579a", [[K, ["orphanNoise"]], [K, ["orphanNoise"]], [K, ["orphanNoise"]], [K, ["orphanNoise"]]]],
+  ["hardened/hooded-mage.json", 100, NONE, "e16b6c2f79bf2d89", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+  ["hardened/knight.json", 100, NONE, "c1e7fa7ab12ae74e", [[K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]]]],
+  ["hardened/pine-tree.json", 100, NONE, "41d21f8acc846ff8", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+  ["hardened/skeleton.json", 100, NONE, "245bb62bfed51f06", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+  ["hardened/slime.json", 100, NONE, "80cdd35b4cb202dd", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+  ["hardened/stone-bridge.json", 100, NONE, "050e2edc109bc204", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+  ["hardened/tavern.json", 100, NONE, "18a5ec964a7d0705", [[K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]], [K, ["paletteCount"]]]],
+  ["hardened/treasure-chest.json", 100, NONE, "49720820da198636", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+];
+const STARTERS: readonly (readonly [string, readonly Cand[]])[] = [
+  ["data/recipes/stone-lantern@1.json", [[K, NONE], [K, NONE], [K, NONE], [K, ["paletteCount"]]]],
+  ["data/recipes/moss-crate@1.json", [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]],
+];
+const load = (rel: string): unknown => JSON.parse(readFileSync(new URL("../../" + rel, import.meta.url), "utf8"));
+const fixture = (rel: string): unknown => load("tests/fixtures/bg-1a/" + rel);
+const sha16 = (text: string): string => createHash("sha256").update(text).digest("hex").slice(BASE_SEED, 16);
+function reportOf(doc: unknown): { score: number; checks: { id: string; reasons?: readonly string[] }[] } {
+  const rep = lintRecipe(doc) as { score?: number; checks?: { id: string; reasons?: readonly string[] }[] };
+  assert.equal(typeof rep.score, "number");
+  return rep as { score: number; checks: { id: string; reasons?: readonly string[] }[] };
+}
+function candsOf(doc: unknown): Cand[] {
+  const roll = rollVariants(doc, undefined, undefined, TILE);
+  assert.equal(roll.ok, true);
+  return roll.ok ? roll.variants.map((v): Cand => [v.keeper, v.reasons]) : [];
+}
+test("A2-1n repro: hardened treasure-chest (lint 100) keeps all 4 Roll 4 candidates", () => {
+  const doc = fixture("hardened/treasure-chest.json");
+  assert.equal(reportOf(doc).score, 100);
+  assert.deepEqual(candsOf(doc), [[K, NONE], [K, NONE], [K, NONE], [K, NONE]]);
+});
+test("A2-1n pins Roll 4 keeper flags and reasons per fixture and per candidate on the 24 BG-1a fixtures", () => {
+  assert.equal(PINS.length, 24);
+  for (const [rel, , , , cands] of PINS) {
+    assert.deepEqual(candsOf(fixture(rel)), cands, rel);
+  }
+});
+test("A2-1n leaves Roll 4 keepers of stone-lantern@1 and moss-crate@1 unchanged", () => {
+  for (const [rel, cands] of STARTERS) {
+    assert.deepEqual(candsOf(load(rel)), cands, rel);
+  }
+});
+test("A2-1n lint score parity: all 24 BG-1a lint reports match the pre-fix score, readability reasons and report hash", () => {
+  for (const [rel, score, reasons, hash] of PINS) {
+    const rep = reportOf(fixture(rel)), check = rep.checks.find((c) => c.id === "readability1x");
+    assert.equal(rep.score, score, rel);
+    assert.deepEqual(check?.reasons ?? NONE, reasons, rel);
+    assert.equal(sha16(JSON.stringify(rep)), hash, rel);
+  }
+});
+const roleOf = (op: unknown): string => typeof op === "object" && op !== null && typeof (op as { role?: unknown }).role === "string" ? String((op as { role?: unknown }).role) : "none";
+function specRuns(doc: unknown): boolean {
+  const d = doc as { formatVersion?: unknown; ops?: unknown };
+  const ops = Array.isArray(d.ops) ? d.ops : [];
+  return d.formatVersion !== 2 || ops.some((op) => READ_ROLES.includes(roleOf(op)));
+}
+test("A2-1n skip parity: Roll 4 runs the 1x gate exactly when lint runs it, on 24 BG-1a fixtures plus moss-crate@1 and stone-lantern@1", () => {
+  const docs = [...PINS.map(([rel]) => "tests/fixtures/bg-1a/" + rel), ...STARTERS.map(([rel]) => rel)];
+  assert.equal(docs.length, 26);
+  for (const rel of docs) {
+    const doc = load(rel), gate = recipeReadGate(doc), lintRuns = specRuns(doc);
+    assert.equal(gate.run, lintRuns, rel);
+    const lintSeen = bakeRecipeInspect(doc, undefined, undefined, TILE);
+    assert.equal(lintSeen.ok, true, rel);
+    if (!lintSeen.ok) continue;
+    const lintGate = gateReadability1x(lintSeen.baked, lintSeen.attribution, { roles: gate.roles });
+    const lintReasons = reportOf(doc).checks.find((c) => c.id === "readability1x")?.reasons ?? NONE;
+    assert.deepEqual(lintReasons, lintRuns ? lintGate.reasons : NONE, rel + " lint");
+    const roll = rollVariants(doc, undefined, undefined, TILE), hash = recipeCanonicalHash(doc);
+    assert.equal(roll.ok, true, rel);
+    if (!roll.ok) continue;
+    for (let slot = BASE_SEED; slot < SLOTS; slot++) {
+      const vs = variantSeed(hash, BASE_SEED, slot), seen = bakeRecipeInspect(doc, rollVaryParams(doc, {}, vs), vs, TILE);
+      assert.equal(seen.ok, true, rel);
+      if (!seen.ok) continue;
+      const health = lintArtHealth(seen.baked, seen.attribution), read = gateReadability1x(seen.baked, seen.attribution, { roles: gate.roles });
+      const healthReasons = health.findings.filter((f) => f.severity !== "info").map((f) => f.code);
+      const cand = roll.variants[slot] as { keeper: boolean; reasons: readonly string[] } | undefined;
+      assert.deepEqual(cand?.reasons, lintRuns ? [...healthReasons, ...read.reasons] : healthReasons, rel + " slot " + String(slot));
+      assert.equal(cand?.keeper, health.ok && (!lintRuns || read.pass), rel + " slot " + String(slot));
+    }
+  }
+});
+test("A2-1n a gate or Art Health failure still dims the Roll 4 candidate", () => {
+  const roll = rollVariants(fixture("naive/knight.json"), undefined, undefined, TILE);
+  assert.equal(roll.ok, true);
+  if (!roll.ok) return;
+  assert.equal(roll.variants.every((v) => !v.keeper), true);
+  const html = rollStripHtml(roll, null, null);
+  assert.equal(html.split('data-dim="1"').length - 1, SLOTS);
+});
```
