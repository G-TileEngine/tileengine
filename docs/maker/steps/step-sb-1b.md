# Step SB-1b r2: Bake Sketchbook Roll 4 Variants strip

- **Step id:** `step-sb-1b` (Phase 1c.4 slice `SB-1b`, Maker UI, ChatA only)
- **Branch:** `step/sb-1b-r2-chatA`
- **Hand-back:** `handback/step-sb-1b/r2/HANDBACK.md`
- **Base:** `origin/main` `1b798218acfa7abae6532481d38c87c2a3636a3e` (`FLOOR 1765`), or the docs-only commit that added `docs/maker/steps/step-sb-1b.md` (resolve with `git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1b.md`)
- **Environment:** `export TMPDIR=/tmp`

## Goal

Add the Roll 4 Variants strip (`rollVariants` and `pickVariant`) to the Bake Sketchbook Sketch tab, and upgrade the bottom thumb bar to `Bake` and `Roll 4 Variants`. Per EA ruling `SB-1b-R1`, the Debug tab and first tab bar (`Sketch · Debug`) split into `SB-1b1`. Per EA ruling `SB-1b-R6`, the Reference row and local file decode split into `SB-1r`, which lands before `SB-1b2`. This step draws no reference row and does no image decode. With one tab built, no tab bar is drawn (UX v2 §2). Picking a keeper updates only the session seed and params and writes nothing to the project. Zero edits to `src/`.

Specs, all on main:

- `docs/maker/bake-sketchbook-1c4-ux-v2.md` (§2 lines 48–60, §4 lines 156–157 and 159).
- `docs/maker/phase-1c4-slice-plan.md` (slice `SB-1b`, Roll 4 only; `SB-1r` holds the reference row).
- `docs/maker/roll4-vary-rulings.md` (DSK locked Roll 4 rulings).
- `docs/maker/master-plan-2026-12-23.md` (lines 58–60 no dead buttons).
- `docs/maker/art-recipe-v2-bake-sketchbook-arch.md` (§4.6–4.7).

Bump `tests/FLOOR` from `1765` to `1769` (4 new tests).

Scope:
- `tools/maker/sketchbook-roll.ts` (new: Roll 4 strip HTML and `pickRollSlot` reusing `rollVariants` + `pickVariant`, canvas mounting reusing `drawThumb`)
- `tools/maker/sketchbook.ts` (session `roll`, `pickedSlot`, `rollNote` state; `sb:roll`, `sb:roll:pick:0..3`; clear Roll 4 on recipe switch; render Roll 4 strip and 2-button thumb bar `Bake` + `Roll 4 Variants`)
- `tools/maker/app.css` (Roll 4 4-card grid, dimmed non-keeper style, 2-button thumb bar using `var(--*)` tokens only)
- `tests/tools/sb-1b-roll-ref.test.ts` (new, 4 tests using `stone-lantern@1`)
- `tests/FLOOR` (`1765` → `1769`)

Do not add a reference row, a file input, or any image decode. Those belong to `SB-1r`.

## Verbatim UX v2 quotes (`docs/maker/bake-sketchbook-1c4-ux-v2.md`)

### Roll 4 Variants strip & Thumb bar (§4 lines 156–157, 159)

> | Roll 4 Variants strip | SB-1b | Four candidates from `rollVariants`. Each card ≥ 44 px, numbered 1–4, ✓ keeper or ✕ dimmed with its reason on tap. Failing candidates are dimmed, never hidden. Tap a keeper to preview it; the saved recipe is not changed by previewing (arch §4.7). |

> | Thumb bar | SB-1a / SB-1b | **`Bake`** lives only here. It bakes the current recipe with the current seed and params. SB-1a: full-width `Bake`. From SB-1b: `Bake` and `Roll 4 Variants`. From A5-1, Bake gains the quiet colour badge. |

> Mockup note: Roll 4 slots 1–3 are real `rollVariants` output for the hardened pine (all keepers). Slot 4 shows the naive pine fixture, dimmed, to show how a non-keeper looks. On recipes with no noise or `vary` block the four rolls can look identical, because for those recipes only the slot seed changes.

## Rulings

- **SB-1b-R1 (slice split):** Combined Roll 4 + Reference row + Debug 4-panel tab + `Sketch · Debug` tab bar measured ~430 counted lines (over the 350 target and 400 cap). Split into `SB-1b` and `SB-1b1` (Debug tab with the 4 creator panels + `Sketch · Debug` tab bar).
- **SB-1b-R2 (dimmed non-keeper tap):** Failing Roll 4 candidates stay visible and dimmed (`data-dim="1"`, `✕` mark). Tapping a dimmed candidate leaves the session `seed` and `params` unchanged and shows its reasons in `.sb-roll-note` (`Variant N: <reasons>`). Tapping a keeper calls `pickVariant`, updates session `seed` and `params`, re-bakes immediately, and clears `.sb-roll-note`.
- **SB-1b-R4 (F1 & P2 compliance):** Roll 4 candidate buttons carry literal `class="pick"` (with `data-dim="1"` for dimmed state) so `f1-look-kit.test.ts` passes without exceptions. `Roll 4 Variants` carries `btn ghost` plus `.sb-roll-btn`. `RollPickOutcome` discriminates on `tag` (never `kind ===`) for P2 compliance.
- **SB-1b-R6 (split the reference row out):** The combined Roll 4 + reference kit measured 400 counted lines, exactly the hard cap, against the ≤350 target. Its reference decode took 7–8 s for 4000×3000 to 12000×9000 pictures on desktop headless Chrome, which would freeze a phone's main thread with no busy state. Split the Reference row and local file decode into `SB-1r`, before `SB-1b2`. `SB-1b` r2 keeps only the Roll 4 Variants strip and the `Bake` + `Roll 4 Variants` thumb bar, with no tab bar.
- **SB-1b-R7 (focus trap deferred):** Keeping Tab inside the Sketchbook dialog is pre-existing from SB-1a and SB-1a2. Deferred to SB-1b1.
- **SB-1b-R9 (keeper with a reason):** On `stone-lantern@1`, slot 4 (slot index 3) is `keeper: true` with `reasons: ["paletteCount"]`. Shipped `rollVariants` sets `keeper: health.ok && read.pass`, and `lintArtHealth.ok` is false only for errors. `paletteCount` is a warning (`src/art/art-health-2.ts`), and reasons include non-info findings. A keeper may carry a warning reason. This slice's ✓ on that keeper matches shipped behaviour; no rendering fix.

## Headless Chrome bounds (EA trial on `1b798218`, `stone-lantern@1` with Roll 4 strip open)

No reference row is drawn. Tile and thumb-bar boxes match the earlier Roll 4 layout.

| Viewport | Console errors | Tab bar | Page scroll | Reference row | Roll 4 tiles (4×) | `Bake` / `Roll 4 Variants` | Max right / bottom |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `390×844 DPR 3` | 0 | none | false | none | `87×80` each (`y: 684..764`) | `179×52` / `179×52` (`y: 782..834`) | `378 ≤ 390` / `834 ≤ 844` |
| `360×800 DPR 3` | 0 | none | false | none | `79.5×80` each (`y: 640..720`) | `164×52` / `164×52` (`y: 738..790`) | `348 ≤ 360` / `790 ≤ 800` |
| `360×800 DPR 1` | 0 | none | false | none | `79.5×80` each (`y: 640..720`) | `164×52` / `164×52` (`y: 738..790`) | `348 ≤ 360` / `790 ≤ 800` |

## Decisions

- **Size:** 188 changed lines (`+178 -10`) against `1b798218`. Within the ≤350 target.
- **Reuse:** `tools/maker/sketchbook-roll.ts` imports `rollVariants` and `pickVariant` only through `src/art/index.ts`, and reuses `drawThumb` from `tools/maker/sketchbook-picker.ts` with zero circular imports (`depcruise src tools` exits 0).
- **No format/CN change:** Session-only; writes nothing to the project.

## Files

| File | Delta | Blob SHA (trial) |
| --- | --- | --- |
| `tests/FLOOR` | +1 −1 | `ff5a5069a753e1f0f6cbf0cd01c5f3fc74029be5` |
| `tests/tools/sb-1b-roll-ref.test.ts` (new) | +99 −0 | `ef885ad1354231be84a2c70286ca83776da0a6b3` |
| `tools/maker/app.css` | +13 −3 | `a43b31cb78397a11beb11ae5fc19d5d9625f11b0` |
| `tools/maker/sketchbook-roll.ts` (new) | +44 −0 | `f430ccc2d78bcbdc7dbdd80831be4d7e4291d846` |
| `tools/maker/sketchbook.ts` | +21 −6 | `99a806d539db559b0e35a0ed9719eb93d73aa405` |

## Out of scope / do not touch

- No Reference row and no local file decode (`SB-1r`).
- No Debug tab and no tab bar (`SB-1b1` adds both per `SB-1b-R1`).
- No Palette tab, guide toggle, ramp highlight, Op-ID, Marks, Normals, Art Health, Macros, or Colour tab.
- Do not edit `src/`, `scripts/`, `package.json`, or `package-lock.json`.
- Do not write the project, map objects, or device storage from the Sketchbook.
- Zero edits to the 7 permanent pins: `tools/art-bake/body.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `src/types/core-types.ts`, `.dependency-cruiser.cjs`, `package.json`, `package-lock.json`, `scripts/check-law.sh`.

**Done means:**

- `bash scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-sb-1b.md)"` <= 350 target, hard cap 400 (EA trial: 188 changed lines, `+178 -10`).
- `npx depcruise --config .dependency-cruiser.cjs src tools` exits 0 (no dependency violations, including no circular imports).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0.
- `TMPDIR=/tmp npm run green` exits 0 (`1769 pass / 0 fail`, `FLOOR 1769`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`, `check:state OK`, `check:law OK`).
- `node --test tests/tools/sb-1a-sketchbook.test.ts tests/tools/sb-1a2-picker.test.ts tests/tools/sb-1b-roll-ref.test.ts tests/tools/f1-look-kit.test.ts tests/tools/f4a-tools.test.ts tests/editor/maker-law.test.ts` passes (`34 pass / 0 fail`).
- `stone-lantern@1` Roll 4 produces 4 pixel-distinct variants and pick → re-bake gives byte-identical RGBA.
- Headless Chrome at `390×844 DPR 3`, `360×800 DPR 3`, and `360×800 DPR 1` on Sketch with Roll 4 open: 0 console errors, no tab bar, no reference row, no page scroll, every control (Roll 4 tiles, `Bake`, `Roll 4 Variants`) ≥ `44×44` and inside `innerWidth` and `innerHeight`. The 360 tiles are `79.5×80`.
- b2s smoke: `37 ok`, `SMOKE PASS`. f4b1 smoke: `14 ok`, `SMOKE PASS`.
- 7/7 permanent pins unchanged.
- Branch `step/sb-1b-r2-chatA`. Never push to main.

## Reference diff (EA trial tree (git write-tree) `05e48669a68aaf053c857e014d405b236b1b3b83`, on base `1b798218`)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index fdd3a56..ff5a506 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1765
+1769
diff --git a/tests/tools/sb-1b-roll-ref.test.ts b/tests/tools/sb-1b-roll-ref.test.ts
new file mode 100644
index 0000000..ef885ad
--- /dev/null
+++ b/tests/tools/sb-1b-roll-ref.test.ts
@@ -0,0 +1,99 @@
+import assert from "node:assert/strict";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import test from "node:test";
+import { bakeRecipe, RECIPE_DEFAULT_SEED, type RollResult } from "../../src/art/index.ts";
+import { mountSketchCanvas, openSketchbook, sketchAct, sketchReset, sketchSheet, sketchState, type Canvas2DLike } from "../../tools/maker/sketchbook.ts";
+import { pickRollSlot, rollStripHtml, SB_ROLL_DEFAULTS } from "../../tools/maker/sketchbook-roll.ts";
+const ZERO = 0, EMPTY_OBJ = "{}", STRIDE = 4, DEMO = join(process.cwd(), "data/templates/demo.tileproj");
+const D_ST = "stage_01JDAS00000000000000000001", D_MP = "maps/map_01JDAM00000000000000000001.json";
+const readText = (rel: string): string => readFileSync(join(DEMO, rel), "utf8");
+const demoFiles = (): Record<string, string> => ({
+  "project.json": readText("project.json"),
+  ["stages/" + D_ST + ".json"]: readText("stages/" + D_ST + ".json"),
+  [D_MP]: readText(D_MP),
+  "recipes/moss-crate@1.json": readText("recipes/moss-crate@1.json"),
+  "recipes/stone-lantern@1.json": readText("recipes/stone-lantern@1.json"),
+});
+const fakeCtx = (): { ctx: Canvas2DLike; painted: () => number } => {
+  let count = ZERO;
+  return { ctx: { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * STRIDE) }), putImageData: () => void (count += 1) }, painted: () => count };
+};
+test("SB-1b: Sketch tab renders Bake + Roll 4 Variants thumb bar, and no tab bar or reference row", () => {
+  sketchReset();
+  openSketchbook(demoFiles(), D_ST, null);
+  const html = sketchSheet();
+  assert.doesNotMatch(html, /role="tablist"/);
+  assert.doesNotMatch(html, /sb-ref-row|data-sb-ref/);
+  assert.match(html, /data-act="sb:bake">Bake<\/button>/);
+  assert.match(html, /data-act="sb:roll">Roll 4 Variants<\/button>/);
+  assert.doesNotMatch(html, /class="sb-roll-strip"/);
+  sketchReset();
+});
+test("SB-1b: Roll 4 on stone-lantern@1 produces 4 distinct pixel variants and pick -> re-bake is byte-identical", () => {
+  sketchReset();
+  const files = demoFiles(), snap = JSON.stringify(files);
+  const lanternDoc = JSON.parse(files["recipes/stone-lantern@1.json"] ?? EMPTY_OBJ) as unknown;
+  openSketchbook(files, D_ST, null);
+  sketchAct("sb:pick:ref:stone-lantern@1");
+  sketchAct("sb:roll");
+  const html = sketchSheet();
+  assert.match(html, /class="sb-roll-strip"/);
+  for (let s = ZERO; s < 4; s++) {
+    assert.match(html, new RegExp('data-act="sb:roll:pick:' + String(s) + '"'));
+  }
+  const roll = sketchState().roll;
+  assert.equal(roll !== null && roll.ok, true);
+  if (roll === null || !roll.ok) return;
+  assert.equal(new Set(roll.variants.map((v) => Buffer.from(v.rgba).toString("hex"))).size, 4);
+  for (const v of roll.variants) {
+    if (!v.keeper) continue;
+    sketchAct("sb:roll:pick:" + String(v.slot));
+    const st = sketchState();
+    assert.equal(st.seed, v.seed);
+    assert.deepEqual(st.params, v.params);
+    const rebake = bakeRecipe(lanternDoc, st.params, st.seed, st.tile);
+    assert.equal(rebake.ok, true);
+    if (!rebake.ok) continue;
+    assert.deepEqual(rebake.baked.rgba, v.rgba);
+  }
+  const canvases = new Map<string, ReturnType<typeof fakeCtx>>();
+  mountSketchCanvas({
+    querySelector: (sel: string) => {
+      const f = fakeCtx();
+      canvases.set(sel, f);
+      return { getContext: () => f.ctx };
+    },
+  });
+  assert.equal(canvases.get('canvas[data-sb-roll="0"]')?.painted(), 1);
+  assert.equal(canvases.get('canvas[data-sb-roll="3"]')?.painted(), 1);
+  assert.equal(SB_ROLL_DEFAULTS.thumbPx, 44);
+  assert.equal(JSON.stringify(files), snap);
+  sketchReset();
+});
+test("SB-1b: dimmed non-keeper stays visible and shows its reason on tap without changing seed", () => {
+  const dimRoll: RollResult = {
+    ok: true, canonicalHash: "abc",
+    variants: [{ slot: ZERO, seed: 99, params: {}, rgba: new Uint8Array(16), w: 2, h: 2, keeper: false, reasons: ["silhouetteEmpty", "lowContrast"] }],
+  };
+  const out = pickRollSlot(dimRoll, ZERO);
+  assert.equal(out.tag, "flagged");
+  if (out.tag === "flagged") {
+    assert.match(out.reason, /Variant 1: silhouetteEmpty, lowContrast/);
+  }
+  const html = rollStripHtml(dimRoll, null, out.tag === "flagged" ? out.reason : null);
+  assert.match(html, /class="pick" data-dim="1"/);
+  assert.match(html, /✕/);
+  assert.match(html, /class="sb-roll-note"/);
+});
+test("SB-1b: switching recipes clears Roll 4 strip and restores origin/default seed", () => {
+  sketchReset();
+  openSketchbook(demoFiles(), D_ST, null);
+  sketchAct("sb:pick:ref:stone-lantern@1");
+  sketchAct("sb:roll");
+  assert.notEqual(sketchState().roll, null);
+  sketchAct("sb:pick:ref:moss-crate@1");
+  assert.equal(sketchState().roll, null);
+  assert.equal(sketchState().seed, RECIPE_DEFAULT_SEED);
+  sketchReset();
+});
diff --git a/tools/maker/app.css b/tools/maker/app.css
index f9d851d..a43b31c 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -316,14 +316,15 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .sb-name { font-weight: 700; font-size: 0.98rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
 .sb-ver { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); font-size: 0.76rem; font-weight: 700; }
 .sb-meta { margin-left: auto; flex: none; color: var(--muted); font-size: 0.8rem; font-weight: 600; white-space: nowrap; }
-.sb-stage { flex: 1; min-height: 160px; display: grid; place-items: center; overflow: auto; border-radius: 12px; border: 1px solid var(--line); background-color: var(--bg); background-image: linear-gradient(45deg, var(--surface-2) 25%, transparent 25%), linear-gradient(-45deg, var(--surface-2) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--surface-2) 75%), linear-gradient(-45deg, transparent 75%, var(--surface-2) 75%); background-size: 16px 16px; background-position: 0 0, 0 8px, 8px -8px, -8px 0; }
+.sb-stage { flex: 1; min-height: 112px; display: grid; place-items: center; overflow: auto; border-radius: 12px; border: 1px solid var(--line); background-color: var(--bg); background-image: linear-gradient(45deg, var(--surface-2) 25%, transparent 25%), linear-gradient(-45deg, var(--surface-2) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--surface-2) 75%), linear-gradient(-45deg, transparent 75%, var(--surface-2) 75%); background-size: 16px 16px; background-position: 0 0, 0 8px, 8px -8px, -8px 0; }
 .sb-canvas { image-rendering: pixelated; image-rendering: crisp-edges; display: block; }
 .sb-ctrls { display: flex; align-items: center; gap: 8px; flex: none; }
 .sb-seg { display: flex; flex: 1 1 auto; gap: 6px; }
 .sb-ctrls .pick { min-height: 44px; min-width: 44px; padding: 0 10px; flex: 1 1 0; font-size: 0.86rem; font-weight: 700; }
 .sb-note { margin: 0; padding: 8px 12px; border-radius: 10px; background: var(--warn-soft); border: 1px solid var(--warn-line); color: var(--ink); font-size: 0.82rem; flex: none; }
-.sb-bar { flex: none; padding: 10px 0 calc(10px + env(safe-area-inset-bottom)); }
-.sb-main { width: 100%; min-height: 52px; font-size: 0.98rem; font-weight: 700; border-radius: 14px; }
+.sb-bar { flex: none; display: flex; gap: 8px; padding: 8px 0 calc(10px + env(safe-area-inset-bottom)); }
+.sb-main, .sb-roll-btn { flex: 1 1 0; min-height: 52px; font-size: 0.94rem; font-weight: 700; border-radius: 14px; }
+.sb-roll-btn { border: 2px solid var(--toy-line); background: linear-gradient(180deg, var(--toy-more-a), var(--toy-more-b)); color: var(--toy-more-ink); box-shadow: inset 0 0 0 2px var(--toy-rim), 0 3px 0 var(--toy-lip); }
 .sb-empty-area { flex: 1; display: grid; place-items: center; }
 .sb-empty { max-width: 320px; text-align: center; display: flex; flex-direction: column; gap: 8px; padding: 18px; }
 .sb-empty h2 { margin: 0; font-size: 1.05rem; }
@@ -355,3 +356,12 @@ button:active:not(:disabled):not(.cell) { filter: brightness(0.94); }
 .sb-tag { font-size: 0.76rem; font-weight: 700; color: var(--toy-indigo-ink); }
 .sb-row-end { flex: none; display: inline-flex; align-items: center; gap: 6px; }
 .sb-latest { padding: 2px 7px; border-radius: 999px; background: var(--ok-soft); border: 1px solid var(--ok); color: var(--ok); font-size: 0.72rem; font-weight: 700; }
+/* SB-1b: Roll 4 Variants strip on Sketch tab. */
+.sb-roll-wrap { flex: none; display: flex; flex-direction: column; gap: 6px; }
+.sb-roll-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
+.sb-roll-strip .pick { min-width: 44px; min-height: 76px; padding: 6px 4px; border-radius: 12px; border: 2px solid var(--line); background: var(--surface); color: var(--ink); display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer; box-sizing: border-box; }
+.sb-roll-strip .pick[aria-pressed="true"] { background: var(--toy-on); border-color: var(--toy-gold); outline: 2px solid var(--toy-gold); }
+.sb-roll-strip .pick[data-dim="1"] { opacity: 0.55; border-style: dashed; }
+.sb-roll-top { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 0 4px; font-size: 0.74rem; font-weight: 700; box-sizing: border-box; }
+.sb-roll-strip .pick canvas { width: 44px; height: 44px; image-rendering: pixelated; image-rendering: crisp-edges; display: block; border-radius: 6px; background: var(--bg); }
+.sb-roll-note { margin: 0; padding: 6px 10px; border-radius: 10px; background: var(--warn-soft); border: 1px solid var(--warn-line); color: var(--ink); font-size: 0.78rem; }
diff --git a/tools/maker/sketchbook-roll.ts b/tools/maker/sketchbook-roll.ts
new file mode 100644
index 0000000..f430ccc
--- /dev/null
+++ b/tools/maker/sketchbook-roll.ts
@@ -0,0 +1,44 @@
+import { pickVariant, rollVariants, type RecipeParamValues, type RollResult, type VariantCandidate } from "../../src/art/index.ts";
+import { esc } from "./html.ts";
+import { drawThumb, type Canvas2DLike, type PickerHost } from "./sketchbook-picker.ts";
+export type RollPickOutcome = { readonly tag: "picked"; readonly seed: number; readonly params: RecipeParamValues; readonly slot: number } | { readonly tag: "flagged"; readonly reason: string } | { readonly tag: "none" };
+export const SB_ROLL_DEFAULTS = { thumbPx: 44, zero: 0, one: 1, noReason: "flagged by art checks" } as const;
+const D = SB_ROLL_DEFAULTS, EMPTY = "";
+export const runRoll4 = (doc: unknown, params: RecipeParamValues | undefined, seed: number, tile: number): RollResult => rollVariants(doc, params, seed, tile);
+export function pickRollSlot(roll: RollResult | null, slot: number): RollPickOutcome {
+  if (roll === null || !roll.ok) return { tag: "none" };
+  const cand = roll.variants[slot];
+  if (cand === undefined) return { tag: "none" };
+  if (!cand.keeper) {
+    const detail = cand.reasons.length > D.zero ? cand.reasons.join(", ") : D.noReason;
+    return { tag: "flagged", reason: "Variant " + String(slot + D.one) + ": " + detail };
+  }
+  const picked = pickVariant(roll, slot);
+  return picked === null ? { tag: "none" } : { tag: "picked", seed: picked.seed, params: picked.params, slot };
+}
+const cardHtml = (v: VariantCandidate, picked: number | null): string => {
+  const dimAttr = v.keeper ? EMPTY : ' data-dim="1"', badge = v.keeper ? "✓" : "✕", pressed = picked === v.slot ? "true" : "false";
+  const label = "Variant " + String(v.slot + D.one) + (v.keeper ? ", keeper" : ", flagged");
+  return '<button type="button" class="pick"' + dimAttr + ' data-act="sb:roll:pick:' + String(v.slot) + '" aria-pressed="' + pressed + '" aria-label="' + esc(label) + '"><span class="sb-roll-top"><span>' + String(v.slot + D.one) + '</span><span class="sb-roll-mark" aria-hidden="true">' + badge + '</span></span><canvas data-sb-roll="' + String(v.slot) + '" width="' + String(D.thumbPx) + '" height="' + String(D.thumbPx) + '"></canvas></button>';
+};
+export function rollStripHtml(roll: RollResult | null, picked: number | null, note: string | null): string {
+  if (roll === null) return EMPTY;
+  if (!roll.ok) return '<p class="sb-note" role="alert">' + esc(roll.reason) + "</p>";
+  const cards = roll.variants.map((v) => cardHtml(v, picked)).join(EMPTY);
+  const noteHtml = note === null ? EMPTY : '<p class="sb-roll-note" role="status">' + esc(note) + "</p>";
+  return '<section class="sb-roll-wrap" aria-label="Roll 4 Variants"><div class="sb-roll-strip">' + cards + "</div>" + noteHtml + "</section>";
+}
+const drawTo = (root: PickerHost, sel: string, w: number, h: number, rgba: Uint8Array): void => {
+  const el = root.querySelector(sel) as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
+  const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
+  if (ctx !== null) {
+    drawThumb(ctx, { w, h, rgba, foot: [D.zero, D.zero], k: D.one, shadow: [], warnings: [] }, D.thumbPx);
+  }
+};
+export function mountRoll(root: PickerHost, roll: RollResult | null): void {
+  if (roll !== null && roll.ok) {
+    for (const v of roll.variants) {
+      drawTo(root, 'canvas[data-sb-roll="' + String(v.slot) + '"]', v.w, v.h, v.rgba);
+    }
+  }
+}
diff --git a/tools/maker/sketchbook.ts b/tools/maker/sketchbook.ts
index 21bdbf9..99a806d 100644
--- a/tools/maker/sketchbook.ts
+++ b/tools/maker/sketchbook.ts
@@ -1,4 +1,4 @@
-import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues } from "../../src/art/index.ts";
+import { bakeRecipe, RECIPE_DEFAULT_SEED, type BakedRecipe, type BakeResult, type RecipeParamValues, type RollResult } from "../../src/art/index.ts";
 import type { DocText } from "../../src/editor/project/home.ts";
 import { readRecipeDoc, RECIPE_FILE_RE, resolveRecipeTile } from "../../src/project/read/index.ts";
 import { parseProject } from "./project-files.ts";
@@ -6,6 +6,7 @@ import { esc } from "./html.ts";
 import { starterEmpty, starterRecipes } from "./starter.ts";
 import { studioShell } from "./studio.ts";
 import { clearThumbCache, disconnectThumbObserver, mountPickerSheet, paramsForRef, pickerSheetHtml, recipeButtonHtml, type Canvas2DLike, type PickerHost, type SketchOrigin, type SketchRecipeItem } from "./sketchbook-picker.ts";
+import { mountRoll, pickRollSlot, rollStripHtml, runRoll4 } from "./sketchbook-roll.ts";
 export type SketchZoom = 1 | 2 | 4;
 export type SketchEmptyKind = "invalid" | "starters" | "default";
 export type { Canvas2DLike, SketchRecipeItem };
@@ -17,10 +18,10 @@ const EMPTY_TITLE = "No recipes in this game yet", DEFAULT_EMPTY: SketchEmptyKin
 const EMPTY_COPY: Readonly<Record<SketchEmptyKind, string>> = { invalid: "This project's art recipes can't be shown. Open a project with working recipes to see its art here.", starters: "This project doesn't have any art recipes. Go back to the stage and place a starter recipe from Objects to see it here.", default: "This project doesn't have any art recipes. Open a project that includes recipes to see its art here." };
 const OFFLINE_CHIP = '<span class="sb-chip" role="status"><span class="sb-dot" aria-hidden="true"></span>Offline</span>';
 type Obj = Readonly<Record<string, unknown>>;
-type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null };
+type SketchState = { open: boolean; empty: SketchEmptyKind | null; items: readonly SketchRecipeItem[]; origin: SketchOrigin | null; pickerOpen: boolean; returnFocus: boolean; item: SketchRecipeItem | null; seed: number; params: RecipeParamValues | undefined; tile: number; zoom: SketchZoom; grid: boolean; foot: boolean; toast: string | null; baked: BakeResult | null; roll: RollResult | null; pickedSlot: number | null; rollNote: string | null };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
-const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null });
+const blankState = (): SketchState => ({ open: false, empty: null, items: [], origin: null, pickerOpen: false, returnFocus: false, item: null, seed: RECIPE_DEFAULT_SEED, params: undefined, tile: DEFAULT_TILE, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast: null, baked: null, roll: null, pickedSlot: null, rollNote: null });
 let state: SketchState = blankState();
 /** List every valid art recipe in the open project's own recipes/ folder in UX v2 §3.5 order. */
 export function listProjectRecipes(files: Obj): SketchRecipeItem[] {
@@ -96,7 +97,7 @@ export function openSketchbook(files: DocText, stageId: string, sel: unknown): {
   const { seed, params } = paramsForRef(chosen.ref, origin);
   const toast = placed !== null && exact === undefined ? "This object's recipe can't be shown. Showing " + chosen.name + "." : null;
   const baked = bakeRecipe(chosen.doc, params, seed, tile);
-  state = { open: true, empty: null, items, origin, pickerOpen: false, returnFocus: false, item: chosen, seed, params, tile, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast, baked };
+  state = { open: true, empty: null, items, origin, pickerOpen: false, returnFocus: false, item: chosen, seed, params, tile, zoom: SB_DEFAULT_ZOOM, grid: false, foot: false, toast, baked, roll: null, pickedSlot: null, rollNote: null };
   return { toast };
 }
 export function sketchAct(act: string): { readonly closed: boolean } {
@@ -112,7 +113,7 @@ export function sketchAct(act: string): { readonly closed: boolean } {
     const ref = act.slice(12), next = ref === state.item.ref ? null : state.items.find((it) => it.ref === ref);
     if (next === undefined) return { closed: false };
     const { seed, params } = next === null ? state : paramsForRef(next.ref, state.origin);
-    state = next === null ? { ...state, pickerOpen: false, returnFocus: true } : { ...state, item: next, seed, params, toast: null, pickerOpen: false, returnFocus: true, baked: bakeRecipe(next.doc, params, seed, state.tile) };
+    state = next === null ? { ...state, pickerOpen: false, returnFocus: true } : { ...state, item: next, seed, params, toast: null, pickerOpen: false, returnFocus: true, roll: null, pickedSlot: null, rollNote: null, baked: bakeRecipe(next.doc, params, seed, state.tile) };
     return { closed: false };
   }
   if (act === "sb:zoom:1" || act === "sb:zoom:2" || act === "sb:zoom:4") {
@@ -131,6 +132,19 @@ export function sketchAct(act: string): { readonly closed: boolean } {
     state = { ...state, toast: null, baked: bakeRecipe(state.item.doc, state.params, state.seed, state.tile) };
     return { closed: false };
   }
+  if (act === "sb:roll" && state.item !== null) {
+    state = { ...state, toast: null, roll: runRoll4(state.item.doc, state.params, state.seed, state.tile), pickedSlot: null, rollNote: null };
+    return { closed: false };
+  }
+  if (act.startsWith("sb:roll:pick:") && state.item !== null) {
+    const out = pickRollSlot(state.roll, Number(act.slice(13)));
+    if (out.tag === "picked") {
+      state = { ...state, seed: out.seed, params: out.params, pickedSlot: out.slot, rollNote: null, toast: null, baked: bakeRecipe(state.item.doc, out.params, out.seed, state.tile) };
+    } else if (out.tag === "flagged") {
+      state = { ...state, rollNote: out.reason };
+    }
+    return { closed: false };
+  }
   return { closed: false };
 }
 /** Pure nearest-neighbour canvas renderer + Grid (1 px cell at 2x/4x, 8 px at 1x) + Foot overlay. */
@@ -184,6 +198,7 @@ export function mountSketchCanvas(root: CanvasHost): void {
     const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
     if (ctx !== null) drawSketchPreview(ctx, state.baked.baked, state.zoom, state.grid, state.foot);
   }
+  mountRoll(root, state.roll);
   if (state.pickerOpen) {
     mountPickerSheet(root, state.items, state.origin, state.tile);
     return;
@@ -209,7 +224,7 @@ export function sketchSheet(): string {
     : '<p class="banner bad" role="alert">' + esc(baked === null ? "Could not bake this recipe." : baked.reason) + "</p>";
   const zooms = SB_ZOOM_LEVELS.map((z) => '<button type="button" class="pick" data-act="sb:zoom:' + String(z) + '" aria-pressed="' + (z === state.zoom ? "true" : "false") + '">' + String(z) + "×</button>").join("");
   const toastHtml = state.toast === null ? "" : '<p class="sb-note" role="status">' + esc(state.toast) + "</p>";
-  const body = '<div class="sb-wrap"><section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button></div></div>';
+  const body = '<div class="sb-wrap"><section class="sb-card"><div class="sb-head">' + recipeButtonHtml(state.item, state.pickerOpen) + '<span class="sb-meta">' + esc(size) + '</span></div><div class="sb-stage">' + stageHtml + '</div><div class="sb-ctrls"><div class="sb-seg" role="group" aria-label="Zoom">' + zooms + '</div><button type="button" class="pick" data-act="sb:grid" aria-pressed="' + (state.grid ? "true" : "false") + '">Grid</button><button type="button" class="pick" data-act="sb:foot" aria-pressed="' + (state.foot ? "true" : "false") + '">Foot</button></div></section>' + rollStripHtml(state.roll, state.pickedSlot, state.rollNote) + toastHtml + '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:bake">Bake</button><button type="button" class="btn ghost sb-roll-btn" data-act="sb:roll">Roll 4 Variants</button></div></div>';
   const pickerHtml = state.pickerOpen ? pickerSheetHtml(state.items, state.item.ref, state.origin === null ? null : state.origin.ref) : "";
   return '<div class="scrim studio-scrim">' + studioShell("sketchbook", "sb:close", "Bake Sketchbook", body, "←", OFFLINE_CHIP) + pickerHtml + "</div>";
 }

```
