# step-f3c-a: shadows (stored sprite shadow, the `shadowInvalid` row, unit contact shadows in Test; maker overhaul plan F3c, § (i))

Step id: step-f3c-a          Revision: r2 (EA kit, 2026-12-09; r1 kept beside it as `step-f3c-a-r1.md`, the changes are in `guide-r1-r2.diff`)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`d71290de66c56fd6a1111bb8a6b520df73f21237`** (tree `2a2cb334ed150843eb7016e2286dbe79a87a26fa`; it holds the merged F3c-T2 trial and its record), plus CoS's docs-and-handoff-only kit push of this guide and the kit folder. `git diff d71290de <kit-push> -- src tests tools data fixtures` is empty. Green on the base is **1314 pass, 0 fail**.
Branch: step/step-f3c-a-r1-chatA, from the kit-push commit. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-a-r1-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-f3c-a/r1/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).
**Merge gate (CEO ruling, via Chief Of Staff, 9 Dec 2026):** this step may be built and QA-reviewed now, but **Chief Of Staff merges F3c-a only after the F3c-T2 phone tables pass the rebuild gate** (worst chunk rebuild ≤ 4 ms on both phones; C p95 ≤ 8.3 ms, dropped ≤ 1%, layerMB ≤ 8 MiB, no context loss; every row 600 frames or more; see the F3c-T2 guide Ruling 10). Nothing in this step depends on those numbers, and it ships no per-chunk cast layer.
Re-base note (for CoS): if main moves before the go-line with docs-only commits, only the base sha above and the doc hashes in Depends on change; the code, the trial's blobs and every number here stay.
Depends on (cited by sha, read only; builders never edit `docs/**`):
- The project format, `docs/maker/data/project-format.md` (sha256 `d6e87b4d266a8b5315852d58420677706bc966681893bac85f3d1f3f62d709f7`) **r43**: § 6.2 `shadow` row (**L445**) and the reader row (**L1753**). CN-030, `handoff/change-notices/CN-030-shadow-format.md` (sha256 `3c8f1dcb5f20798bcd3791a3a91e686733e77e0b18d257bf39c91806bbc05eaf`): the field, the F3b import rule (every number times the row's `k`, unrounded, `k` never stored, a row with no `k` uses 1) and the warning.
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `1824b283d90f96429be94d24683dc3da112ea22ff6bb615ff0502c0280c76e32`): **§ (i) L195–L227** (method C, D4 strengths, the look gates). The F3c-T2 record, `docs/rebuild/step-f3c-t2.md` (sha256 `bfb86d71f51dbd251954b4dffd5b846633753b5e974acb4313812b6182ccd55e`): carry 3 and L94.
- **The method is ruled: C, the cached hybrid** (the CEO's pick on the placement card, 5 Dec 2026 20:09 London; Chief Of Staff holds his typed confirmation). The plan lines that still say "open" (L121, L227) and the T2 record L94 are fixed by the kit's `doc-edits-f3c-a.patch` (sha256 `4f285d602fd821a38269b9df2e59050b583bf433a189896399bbd951f08bf2d9`), which CoS applies in its docs push; you do not edit them.
- UX's cast-shadow ruling, `F3C-A-RULING-r1b.md` (sha256 `733109ae29ef6ab98c4cc057e1f4a32dbdf20a65c4e152e06a295cde23d4c2e2`, 9 Dec 2026), amending the frozen placement card `PLACEMENT-CARD.md` (sha256 `dcda77ccf2636293df54a9eb4334c919ce92c82474b3b3664963bd220f738f91`; not edited): the card lines are carried in § Placement card below. DSK and UX both picked option **(b)**.
- BUILD_GUIDE.md (sha256 `07e3254e967883823ad517af29438e415668b4c561f5d59a8ec891e39350196f`): Law 12 (no silent defaults) and Rule 8 (one statement per line).
Read first: `tools/f3c-trial/sun.ts` (`shade`, `inside`, `box`, `alpha8`, `A32`, `INK`), `tools/project/pack-template.ts`, `tools/play-stage/art.ts` (`assetOf`), `src/runtime/scene/world-scene.ts` (`createSceneLink`, `shown`, `standings`), `src/runtime/render/draw-list.ts` (the `fxGround` paint), `src/runtime/canvas/canvas2d.ts` (`drawImage`, the `pixels` option), `src/project/load/read-project.ts` (`warns`), CN-030, then this guide in full.
Kit: `handoff/steps/tests/step-f3c-a/` (4 files plus `SHA256SUMS`, sha256 `732ad8eaf01a6653c1089bf7a3aad6231edf2b5abf6bfb5ebcc037cdaebefccc`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/tools/f3c-a.test.ts` (new) verbatim to the same path in the repo; the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Put the first real shadows in Test, the cheap and safe part of method C. Each of the six pack units (knight, archer, cleric, villager, merchant, wolf) gets a soft contact shadow under its feet. The shadow comes from the sprite's stored `shadow` (project-format r43), which the demo template now carries, and the reader warns with `shadowInvalid` when a stored value is bad. Oak and house cast shadows, the per-chunk cached cast layer, the grade, the vignette, the shafts and the sky band are **not** in this step.

## Rulings
1. **Scope (option b, UX and DSK).** F3c-a ships exactly three things: (a) the stored sprite `shadow` in the demo template; (b) the `shadowInvalid` reader row; (c) unit contact shadows in Test. **No demo objects are added.** Test reads no project `objects[]` (`tools/play-stage/project.ts`, `braziers: []`), so oak and house cast shadows, and the per-chunk cast layer they need, wait for **F4b**. **Image-asset shadows are not touched:** `obj:` and `bld:` art are image assets, r43 `shadow` is sprite-only, and whether image assets get a shadow is DSK's question at F4b's change notice. `tools/f3c-trial/**` is unchanged (the phone trial page keeps its own copy of the shade code until a later cleanup).
2. **Stored shadow (a).** `tools/project/pack-template.ts` writes each **sprite** row's manifest `shadow` into the asset's meta (after `anchor`), every number times the row's `k` (`cx, cy, rx, ry` and each polygon `x, y`), **unrounded**; `k` is not stored; a row with no `k` (the six unit rows) uses `ROW_K_MISSING` = 1. The tileset row has none. A sprite row whose shadow does not read clean (below) makes the generator throw `<file>: bad shadow` (Law 12: no silent drop). `data/templates/demo.tileproj/project.json` is regenerated with `node tools/project/pack-template.ts`; its blob must equal the Files table's. Nine sprite rows get a list: two oaks (k 1.08, one ellipse), the house (k 1, one six-point polygon) and the six units (k missing, one ellipse `["e", 0, -0.3, 7, 2.4]`). The ten PNGs, every other generated file and the fixture are unchanged. Projects copied from the template before this step have no `shadow` and are not migrated: absent means no shadow.
3. **One reader, in the project layer.** New `src/project/read/shadow.ts` holds `readShadow(meta)` and the stored shape type `ShadowShape`; it imports nothing (the project layer may import only types and `core/notice`). It returns `{ shapes, bad }`: `shapes` are the drawable entries; `bad` is the `shadowInvalid` case. Entry rules (CN-030): `["e", cx, cy, rx, ry]` needs exactly 5 items, four finite numbers, `rx > 0` and `ry > 0`; `["p", [[x, y], …]]` needs exactly 2 items, at least 3 points, each exactly two finite numbers; anything else (unknown tag, wrong arity, non-finite number, non-array entry) is skipped and the rest are kept. Absent, `null` and `[]` are no shadow and **not** bad. A non-array value is bad and gives no shapes. A `shadow` on a non-sprite (`kind` not `"sprite"`: tileset or image) gives no shapes; it is bad when the list is non-empty (EA reading of "set"; an empty list on a tileset is harmless and not reported). The value is never rewritten (Law 10).
4. **The reader row (b).** `readProject` adds one `shadowInvalid` row, severity `warning`, per asset whose `readShadow(meta).bad` is true: path `project.json#/project/assets/<assetId>/shadow`, no detail. It never blocks and never changes `ok`. One loop in `warns` in `src/project/load/read-project.ts`.
5. **Unit contact shadows (c).** New `src/runtime/render/shadow.ts` (exported from `render/index.ts`): the render-side `Shadow` type (identical shape; the layer rules forbid importing the project layer, so the type is declared once on each side), the engine constants `SHADE` and `SHADOW_ID`, `stampOf(shapes)` and `contactOverlay(id, stamp, foot)`.
   - `stampOf` rasterises the union of the shapes into one small RGBA stamp whose top-left is `(ox, oy)` px from the foot: `ox = floor(min x)`, `oy = floor(min y)`, `w = ceil(max x) − ox`, `h = ceil(max y) − oy`, over the shapes' corners (an ellipse's box, a polygon's points). A pixel is set when its **centre** (`ox + i + 0.5`, `oy + j + 0.5`) is inside any shape (ellipse `≤ 1`; polygon even-odd), to the shade ink `[30, 20, 36]` at alpha `min(255, 12 × 8)` = 96 (D4: contact 12/32, whole 32nds). Same test, ink and alpha as `shade()` in the trial: the shipped test proves byte equality against `shade()` for four shape sets. No shapes gives `null`.
   - `createSceneLink` (`world-scene.ts`) adds, for every **shown** unit (alive, or playing `die`; the same set `standings` draws) whose asset carries `shadow`, one overlay from `contactOverlay`: band `fxGround` (under the standing things, over the ground), op `multiply`, sheet id `shadow:<spriteId>#<n>`, at the unit's foot (`footAt` with the unit's offset, as `standings` computes it) **rounded to whole px**, plus the stamp's `(ox, oy)`. Overlays are listed first in the scene's overlay list (before shore foam, the world's own overlays and effect overlays), so selection marks draw over them. A stamp is built once per distinct shape list (`WeakMap` keyed by the list) and served to the renderer by `link.pixels(id)`; the canvas backend turns it into a cached image through its existing `pixels` option, so no host change is needed. The shadow is not mirrored with the sprite (shapes are symmetric by r43's single list per asset).
   - `tools/play-stage/art.ts` `assetOf` puts `readShadow(meta).shapes` on the scene asset as `shadow` when non-empty (sprites only; a tileset gets none).
6. **Layers and rules.** `src/core` and `src/sim` are not touched, and nothing here is a game rule: no HP, mana, cost or turn logic. The engine side is `src/runtime/render` and `src/runtime/scene`; the project side is `src/project`; `tools/**` only glues them (`art.ts`, `pack-template.ts`). `tools/f3c-trial` does not import the new modules and the new modules do not import `tools/**`. The engine draw op `multiply` already exists (F3c-T) and is engine-internal, never stored; the stored `Blend` stays normal | add.
7. **Merge, not stack (D4).** Overlapping shadows keep the larger alpha. Contact stamps of different units are separate overlays: two units never share a cell and a stamp is 14 px wide on a 32 px cell, so stamps meet only in a mid-step crossing and multiply there. The max-merge belongs to the cast layer (F4b); do not add a merge pass here.
8. **Named defaults throughout (Law 12; G1's `check:diff` will fail a bare literal default on a changed line).** Every default or fallback this step adds is a named constant (`SHADE`, `SHADOW_ID`, `AT_REST`, `NO_POINT`, `NO_SHADOW`, `ELLIPSE_ARITY`, `POLYGON_ARITY`, `POLYGON_MIN_POINTS`, `SPRITE_KIND`, `ROW_K_MISSING`). No new `x ?? literal`, `|| literal` or `String()` fallback on a changed line. The `??` forms in the edits take a named constant or are a function-result chain (`link.pixels`).
9. **Nothing else moves.** No new stored field beyond r43's, no version bump, no migration, no dependency, no maker change, no editor UI (the maker only authors data; the engine draws), no new tap row, no switch, no setting. The maker map stays flat (it only shows in Test).
10. **One older plant is retargeted (F3b's G9).** F3b's plant G9 ("the shadow key is stored") added a `shadow` key that the template did not yet carry; it is now stored on purpose, so that edit is a no-op and the set would read 31/32. In `handoff/steps/tests/step-f3b-pack/plants-f3b.py` the one G9 line becomes `("G9 the shadow key is not stored", "tools/project/pack-template.ts", '...(row["shadow"] === undefined ? {} : { shadow: shadowOf(row) }), ', "")` (still one text edit that `tests/tools/f3b-pack.test.ts` must fail on), and that file's line in `handoff/steps/tests/step-f3b-pack/SHA256SUMS` takes the new hash. Those two edits are in the trial and count (+1 −1 each). F3b still prints 32/32.
11. **Merge order with G1 (gates) and G2 (docs) (CEO, 9 Dec).** The G1 and G2 kits are OK TO SEND and may merge before F3c-a; this kit was trialled on `d71290de`, before G1. If `tests/FLOOR` exists on your base (G1 has merged): (a) set `tests/FLOOR` to **the `ℹ pass` count of your base plus 7** (G1 alone: 1326 + 7 = 1333; add any tests G2 or another step put on main); it is one integer and a newline, it only goes up, and that edit (+1 −1) counts on top of the Files table, so the total stays at or under 400; (b) `npm run green` then runs `check:floor` and `check:diff`: both must exit 0, and `npm run check:diff` must print `check:diff findings: 0`; (c) `rg` (ripgrep) must be installed. If `tests/FLOOR` is absent, do not create it. EA ran G1's `scripts/check-diff.ts` (taken from `docs/maker/steps/step-g1-gates.md` r2 on main `90a64514`) over this trial against `d71290de`: `check:diff findings: 0` (Rule 8 on src, tools and tests; Law 12 `??` on src and tools). If F3c-a merges first instead, G1's own rule applies (its FLOOR is main's pass count at its base plus 12, so 1321 + 12 = 1333); say so to CoS at the merge.

## Placement card (F3c-a; UX's lines, carried because `PLACEMENT-CARD.md` is frozen)
The card's F3c-a block with UX's 9 Dec 2026 changes. Lines 1, 2 are the card's, unchanged. Lines 3 and 6 are quoted from UX's ruling. Lines 4 and 5 are the EA's (the card marks them "EA").
1. Lives at: Test (screen map, plan L18). Tap path from the stage editor: ▶ Test = 1 tap. The tool bar and the maker map don't change, and there's no switch.
2. Changes or replaces: how Test draws the composed map (today it's flat light). It's never a new section on a list page, and no menu row is added.
3. "Seen at once: it only shows in Test. F3c-a adds unit contact shadows; oak and house cast shadows wait for F4b, because the demo has no placed objects and Test reads none."
4. (EA) Code home: `src/runtime/render/shadow.ts` and `src/runtime/scene/world-scene.ts` (engine), `src/project/read/shadow.ts` and `src/project/load/read-project.ts` (reader), `tools/project/pack-template.ts` and the regenerated template (data), `tools/play-stage/art.ts` (glue). Nothing in `src/core` or `src/sim`; the draw op is the existing `multiply`.
5. (EA) Scope (UX and DSK, option b): the stored sprite `shadow`, the `shadowInvalid` row and unit contact shadows only; no demo objects; image-asset shadows are DSK's question at F4b's change notice.
6. "Proof: no new mock. The look target is the r6b checkpoint (`b-r6b/`). The handback has the ▶ Test shot of the demo map at 390×844 and 360×800 for each kit, plus one 4× crop: the six units' contact shadows on grass, beside the pond bank and next to rock. C3 and C4 are checked on the F3c-T trial frames until F4b. F4b's Test shot re-checks them. The existing tap-path smoke's ▶ Test row re-pins its shot. No new tap row."
F3c-b is unchanged. **Carry to F4b's card:** line 6 must include the Test 4× crop with an oak shadow over a house and a unit beside a static cast shadow, for C3 and C4.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
Make exactly the edits below; every counted file's blob must equal the table's (the trial's).
| File | + | − | trial / cap | blob |
|---|---|---|---|---|
| `data/templates/demo.tileproj/project.json` | 106 | 3 | 109 / 109 | `b6a28d6c6060` |
| `handoff/steps/tests/step-f3b-pack/SHA256SUMS` | 1 | 1 | 2 / 2 | `e7a6df50349c` |
| `handoff/steps/tests/step-f3b-pack/plants-f3b.py` | 1 | 1 | 2 / 2 | `51680a624b34` |
| `src/project/load/read-project.ts` | 6 | 0 | 6 / 8 | `ef628d7c37d9` |
| `src/project/read/shadow.ts` | 34 | 0 | 34 / 36 | `ebd2d67c3e77` |
| `src/runtime/render/index.ts` | 1 | 0 | 1 / 1 | `92a98fddeb62` |
| `src/runtime/render/shadow.ts` | 50 | 0 | 50 / 52 | `515ce3e89647` |
| `src/runtime/scene/world-scene.ts` | 37 | 4 | 41 / 43 | `a7596af117a1` |
| `tests/tools/f3c-a.test.ts` | 127 | 0 | 127 / 127 | `67e3901adeca` |
| `tools/play-stage/art.ts` | 3 | 1 | 4 / 4 | `f540543c6b80` |
| `tools/project/pack-template.ts` | 10 | 1 | 11 / 13 | `1c4de2b22adf` |
| **total** | 376 | 11 | **387 / 397** (F3c-a's limit is the caps' sum, 397; 400 is the hard gate) | |

### The edits (`git diff -U1`, base → trial, code files; the shipped test is in the kit and the template is regenerated)
```diff
diff --git a/handoff/steps/tests/step-f3b-pack/SHA256SUMS b/handoff/steps/tests/step-f3b-pack/SHA256SUMS
index 04cfd72..e7a6df5 100644
--- a/handoff/steps/tests/step-f3b-pack/SHA256SUMS
+++ b/handoff/steps/tests/step-f3b-pack/SHA256SUMS
@@ -2,3 +2,3 @@ b4bcace623627f86de088f7c2aaa7aebd3ab03abc919f612ef04c04a001d9960  coherence.py
 7d11c6da7d415291e35e68d341afa7a48959d2dfc226bb2b13955139dd96278e  handback-paths.py
-aafb4d38be2c3362e7361e2855c0cf040b65c92bfa4632f1d22f4cc51d12869d  plants-f3b.py
+42aa01fdc7286ef9c4e9c229fb9df5735a6e91c22ab165046a8cbd0af3e42063  plants-f3b.py
 9043ae97078625af645d89191d1303db4eab1fa5b76f6152bd993289bf5b3942  tap-path.mjs
diff --git a/handoff/steps/tests/step-f3b-pack/plants-f3b.py b/handoff/steps/tests/step-f3b-pack/plants-f3b.py
index d3b8f91..51680a6 100644
--- a/handoff/steps/tests/step-f3b-pack/plants-f3b.py
+++ b/handoff/steps/tests/step-f3b-pack/plants-f3b.py
@@ -17,3 +17,3 @@ P = [
  ("G8 the Crate gets a sprite", "tools/project/pack-template.ts", '"units/unit_01JDAN00000000000000000007.json": "merchant-32" };', '"units/unit_01JDAN00000000000000000007.json": "merchant-32", "units/unit_01JDAN00000000000000000006.json": "merchant-32" };'),
- ("G9 the shadow key is stored", "tools/project/pack-template.ts", 'anchor: row["anchor"],', 'anchor: row["anchor"], shadow: row["shadow"],'),
+ ("G9 the shadow key is not stored", "tools/project/pack-template.ts", '...(row["shadow"] === undefined ? {} : { shadow: shadowOf(row) }), ', ""),
  ("D1a tileSizeDefault raised with tileSize stored", "src/project/load/read-project.ts", 'Object.hasOwn(settings, "tileSize") ? [] :', "false ? [] :"),
diff --git a/src/project/load/read-project.ts b/src/project/load/read-project.ts
index 44988d8..ef628d7 100644
--- a/src/project/load/read-project.ts
+++ b/src/project/load/read-project.ts
@@ -1 +1,2 @@
+import { readShadow } from "../read/shadow.ts";
 import { readManifest, readMap, readSetup, readStage, readUnit, type ReadResult } from "../read/index.ts";
@@ -58,2 +59,7 @@ function warns(slice: Obj, project: Obj, maps: Readonly<Record<string, Doc>>, se
   rows.push(...(Object.hasOwn(settings, "tileSize") ? [] : [row("tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}')]));
+  for (const [id, meta] of Object.entries(isObj(project["assets"]) ? project["assets"] : {})) {
+    if (readShadow(meta).bad) {
+      rows.push(row("shadowInvalid", "warning", `project.json#/project/assets/${id}/shadow`));
+    }
+  }
   const known = new Set(list(slice["behaviours"]).filter(isObj).map((b) => b["id"]));
diff --git a/src/project/read/shadow.ts b/src/project/read/shadow.ts
new file mode 100644
index 0000000..ebd2d67
--- /dev/null
+++ b/src/project/read/shadow.ts
@@ -0,0 +1,34 @@
+/** A stored sprite shadow shape (project-format r43, CN-030): asset px from the resolved anchor (the foot), x right, y down. */
+export type ShadowShape = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
+export type ShadowRead = { readonly shapes: readonly ShadowShape[]; readonly bad: boolean };
+export const SPRITE_KIND = "sprite";
+const NO_SHADOW: ShadowRead = { shapes: [], bad: false };
+const ELLIPSE_ARITY = 5;
+const POLYGON_ARITY = 2;
+const POLYGON_MIN_POINTS = 3;
+const finite = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
+const point = (p: unknown): boolean => Array.isArray(p) && p.length === 2 && finite(p[0]) && finite(p[1]);
+function valid(entry: unknown): entry is ShadowShape {
+  if (!Array.isArray(entry)) {
+    return false;
+  }
+  if (entry[0] === "e") {
+    return entry.length === ELLIPSE_ARITY && entry.slice(1).every(finite) && (entry[3] as number) > 0 && (entry[4] as number) > 0;
+  }
+  return entry[0] === "p" && entry.length === POLYGON_ARITY && Array.isArray(entry[1]) && entry[1].length >= POLYGON_MIN_POINTS && entry[1].every(point);
+}
+/** The drawable shapes of an asset meta's `shadow`. `bad` is the `shadowInvalid` case: a skipped entry, a non-array value, or a non-empty list on a non-sprite. Absent, null and [] are no shadow and not bad. The value is never rewritten. */
+export function readShadow(meta: unknown): ShadowRead {
+  const raw = typeof meta === "object" && meta !== null ? (meta as Record<string, unknown>)["shadow"] : undefined;
+  if (raw === undefined || raw === null) {
+    return NO_SHADOW;
+  }
+  if (!Array.isArray(raw)) {
+    return { shapes: [], bad: true };
+  }
+  if ((meta as Record<string, unknown>)["kind"] !== SPRITE_KIND) {
+    return { shapes: [], bad: raw.length > 0 };
+  }
+  const shapes = raw.filter(valid);
+  return { shapes, bad: shapes.length !== raw.length };
+}
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index cd8cf29..92a98fd 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -13,2 +13,3 @@ export { SEE_THROUGH_DEFAULT, createSeeThrough } from "./canopy.ts";
 export { ANIM_HINT, MOTION_CAP, SHORE_MS, bakeMotion, motionAt, motionCell, pickMotion, shoreSettings, type Motion, type MotionBake, type MotionCtx, type MotionPart, type Ramp, type ShoreNotice, type ShorePlan, type ShoreStyle } from "./motion.ts";
+export { SHADE, SHADOW_ID, contactOverlay, stampOf, type Shadow, type Stamp } from "./shadow.ts";
 export { BAKE_BUDGET, PLANS_MAX, createWorldMotion, type FrameSource, type ShoreMap, type WorldMotion, type WorldNote } from "./world-motion.ts";
diff --git a/src/runtime/render/shadow.ts b/src/runtime/render/shadow.ts
new file mode 100644
index 0000000..515ce3e
--- /dev/null
+++ b/src/runtime/render/shadow.ts
@@ -0,0 +1,50 @@
+import type { Pixels } from "./bakes.ts";
+import type { Overlay } from "./types.ts";
+/** A sprite's shadow shape in asset px from the foot (project-format r43). The reader checks it; Render trusts it. */
+export type Shadow = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
+/** A shadow stamp: its pixels and the offset of its top-left from the foot, in whole px. */
+export type Stamp = { readonly pixels: Pixels; readonly ox: number; readonly oy: number };
+/** Strengths are engine constants, whole 32nds (DSK D4): the unit contact multiply is 12/32 in the shade ink. Not stored, not a setting. */
+export const SHADE = { contact32: 12, ink: [30, 20, 36], alphaPer32: 8, alphaMax: 255 } as const;
+export const SHADOW_ID = "shadow:";
+const NO_POINT: readonly [number, number] = [0, 0];
+function inside(s: Shadow, x: number, y: number): boolean {
+  if (s[0] === "e") {
+    return ((x - s[1]) / s[3]) ** 2 + ((y - s[2]) / s[4]) ** 2 <= 1;
+  }
+  let odd = false;
+  for (let i = 0, j = s[1].length - 1; i < s[1].length; j = i, i += 1) {
+    const [xi, yi] = s[1][i] ?? NO_POINT;
+    const [xj, yj] = s[1][j] ?? NO_POINT;
+    odd = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi ? !odd : odd;
+  }
+  return odd;
+}
+const corners = (s: Shadow): readonly (readonly [number, number])[] => (s[0] === "e" ? [[s[1] - s[3], s[2] - s[4]], [s[1] + s[3], s[2] + s[4]]] : s[1]);
+/** The union of the shapes as one multiply stamp: every pixel whose centre is inside a shape gets the shade ink at the contact alpha. No shapes gives null. */
+export function stampOf(shapes: readonly Shadow[]): Stamp | null {
+  const pts = shapes.flatMap(corners);
+  if (pts.length === 0) {
+    return null;
+  }
+  const xs = pts.map((p) => p[0]);
+  const ys = pts.map((p) => p[1]);
+  const ox = Math.floor(Math.min(...xs));
+  const oy = Math.floor(Math.min(...ys));
+  const w = Math.ceil(Math.max(...xs)) - ox;
+  const h = Math.ceil(Math.max(...ys)) - oy;
+  const data = new Uint8ClampedArray(w * h * 4);
+  const alpha = Math.min(SHADE.alphaMax, SHADE.contact32 * SHADE.alphaPer32);
+  for (let i = 0; i < w * h; i += 1) {
+    const x = ox + (i % w) + 0.5;
+    const y = oy + Math.floor(i / w) + 0.5;
+    if (shapes.some((s) => inside(s, x, y))) {
+      data.set([...SHADE.ink, alpha], i * 4);
+    }
+  }
+  return { pixels: { w, h, data }, ox, oy };
+}
+/** The contact overlay for one stamp: multiply, in fxGround (under the standing things), at the foot rounded to whole px. */
+export function contactOverlay(id: string, stamp: Stamp, foot: { readonly x: number; readonly y: number }): Overlay {
+  return { band: "fxGround", sheet: { id, columns: 1, fw: stamp.pixels.w, fh: stamp.pixels.h }, x: Math.round(foot.x) + stamp.ox, y: Math.round(foot.y) + stamp.oy, op: "multiply" };
+}
diff --git a/src/runtime/scene/world-scene.ts b/src/runtime/scene/world-scene.ts
index 4858511..a7596af 100644
--- a/src/runtime/scene/world-scene.ts
+++ b/src/runtime/scene/world-scene.ts
@@ -1,5 +1,5 @@
 import type { Notice } from "../../core/notice.ts";
-import { badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, FEEL, FX_PLAYER, frameAt, frameStart, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
+import { SHADOW_ID, badMs, clipEvents, clipPoints, createFxLive, createSeeThrough, createWorldMotion, FEEL, FX_PLAYER, frameAt, frameStart, hitAt, hitWhiteArg, hitWhiteMs, instanceOffset, lookPixels, contactOverlay, footAt, stampOf, mergeHolds, pickMotion, poseMs, shiver, squashed, startMs, stopMs, type Box, type Clip, type FrameSource, type FxLit, type Hold, type LiveEvent, type LiveFx, type Motion, type Overlay, type Pixels, type Shadow, type Stamp, type RenderScene, type SceneDot, type ShakeSetting, type Sheet, type ShoreStyle, type Standing, type TileLayer, type TileMotion, type WorldMotion } from "../render/index.ts";
 
-export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean };
+export type SceneAsset = { readonly sheet: Sheet; readonly clips?: readonly Clip[]; readonly tileProps?: Readonly<Record<string, { readonly anim?: string; readonly motion?: Motion | null }>>; readonly noMirror?: boolean; readonly box?: Box; readonly motion?: Motion | null; readonly styled?: boolean; readonly shadow?: readonly Shadow[] };
 export type SceneLayer = { readonly tileset: string | null; readonly aboveUnits: boolean; readonly visible: boolean; readonly tiles: readonly (number | null)[] };
@@ -16,2 +16,3 @@ export const NOTICES_MAX = 1024;
 export type SceneLink = { scene(world: SceneWorld, at?: SceneClock): RenderScene; readonly notices: readonly Notice[]; readonly fired: readonly LiveEvent[]; readonly views: Readonly<Record<string, number>>; pixels(id: string): Pixels | undefined; readonly shake: { readonly x: number; readonly y: number }; readonly lit: FxLit; readonly lagged: () => number };
+const AT_REST = { dx: 0, dy: 0 };
 const NO_OBJECTS: readonly SceneObject[] = [], NO_OVERLAYS: readonly Overlay[] = [], NO_LIT: FxLit = { lights: [] }; // one shared empty set, so a clockless frame keeps the plan cache (Ruling 6)
@@ -78,2 +79,33 @@ export function createSceneLink(source?: FrameSource): SceneLink {
   const push = (row: Notice): void => { const k = `${row.code}\0${row.message}`; if (prior.has(k) || notices.length >= NOTICES_MAX) return; notices.push(row); };
+  const stamps = new Map<string, Stamp>();
+  const slots = new Map<string, { readonly id: string; readonly stamp: Stamp; readonly key: string }>();
+  let stampN = 0;
+  /** One contact shadow under each shown unit whose asset stores a sprite `shadow` (F3c-a): a cached stamp, multiplied in fxGround at the rounded foot. */
+  const contacts = (world: SceneWorld): Overlay[] => {
+    const out: Overlay[] = [];
+    for (const u of shown(world)) {
+      const shapes = world.assets[u.sprite]?.shadow;
+      if (shapes === undefined) {
+        continue;
+      }
+      let slot = slots.get(u.sprite);
+      const key = JSON.stringify(shapes);
+      if (slot === undefined || slot.key !== key) {
+        const stamp = stampOf(shapes);
+        if (stamp === null) {
+          continue;
+        }
+        if (slot !== undefined) {
+          stamps.delete(slot.id);
+        }
+        stampN += 1;
+        slot = { id: `${SHADOW_ID}${u.sprite}#${stampN}`, stamp, key };
+        slots.set(u.sprite, slot);
+        stamps.set(slot.id, stamp);
+      }
+      const shift = u.offset ?? AT_REST;
+      out.push(contactOverlay(slot.id, slot.stamp, footAt(u.at.c, u.at.r, world.tileW, world.tileH, shift.dx * world.tileW, shift.dy * world.tileH)));
+    }
+    return out;
+  };
   const live = createFxLive(), see = createSeeThrough(), frames = source ?? ((): undefined => undefined), wm = createWorldMotion(frames), lags = new Map<string, Lag>();
@@ -101,3 +133,3 @@ export function createSceneLink(source?: FrameSource): SceneLink {
   const link: SceneLink = {
-    notices, pixels: (id) => squashed(id, frames) ?? lookPixels(id, (a, f, w, h) => squashed(a, frames) ?? frames(a, f, w, h), rampNow) ?? wm.pixels(id), get fired() { return fired; }, get views() { return views; }, get shake() { return shakeNow; }, get lit() { return litNow; }, lagged: () => lags.size,
+    notices, pixels: (id) => squashed(id, frames) ?? lookPixels(id, (a, f, w, h) => squashed(a, frames) ?? frames(a, f, w, h), rampNow) ?? wm.pixels(id) ?? stamps.get(id)?.pixels, get fired() { return fired; }, get views() { return views; }, get shake() { return shakeNow; }, get lit() { return litNow; }, lagged: () => lags.size,
     scene(world, clock) {
@@ -126,3 +158,4 @@ export function createSceneLink(source?: FrameSource): SceneLink {
       const foam = kept ?? ((): Overlay[] => { const water = tiles !== undefined && ids !== undefined ? new Uint8Array(world.cols * world.rows) : null; if (water !== null && tiles !== undefined && ids !== undefined) { const wet = new Set(ids); for (let i = 0; i < water.length; i += 1) water[i] = wet.has(tiles[i] ?? -1) ? 1 : 0; } const next = world.style === undefined ? [] : wm.shore(water === null ? null : { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, water }, world.style, reduce); shore = { tiles, ids, style: world.style, cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, seed: world.mapSeed, reduce, foam: next }; return next; })();
-      const scene: RenderScene = { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, ground: built.ground, above: built.above, standing: fxStanding.length > 0 ? [...base, ...fxStanding] : base, overlays: foam.length === 0 && fxOverlays.length === 0 ? world.overlays : [...foam, ...world.overlays, ...fxOverlays], ...(fxDots.length > 0 ? { dots: fxDots } : {}), ...(wake !== undefined ? { dueMs: wake } : {}) };
+      const contact = contacts(world);
+      const scene: RenderScene = { cols: world.cols, rows: world.rows, tileW: world.tileW, tileH: world.tileH, mapSeed: world.mapSeed, ground: built.ground, above: built.above, standing: fxStanding.length > 0 ? [...base, ...fxStanding] : base, overlays: foam.length === 0 && fxOverlays.length === 0 && contact.length === 0 ? world.overlays : [...contact, ...foam, ...world.overlays, ...fxOverlays], ...(fxDots.length > 0 ? { dots: fxDots } : {}), ...(wake !== undefined ? { dueMs: wake } : {}) };
       prev = { assets: world.assets, layers: world.layers, objects, overlays, key, scene, reduce, style: world.style, water: world.waterTiles }; take(); return see(scene, world.seeThroughCanopy);
diff --git a/tools/play-stage/art.ts b/tools/play-stage/art.ts
index d97b05e..f540543 100644
--- a/tools/play-stage/art.ts
+++ b/tools/play-stage/art.ts
@@ -3,2 +3,3 @@ import type { Anchor, Clip } from "../../src/runtime/render/types.ts";
 import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
+import { readShadow } from "../../src/project/read/shadow.ts";
 import { TILE } from "./load.ts";
@@ -43,3 +44,4 @@ export function assetOf(meta: unknown, id: string, w: number, h: number, cell: C
   const at: { readonly anchor: Anchor } | Record<string, never> = !tiled && typeof anchor["x"] === "number" && typeof anchor["y"] === "number" && (units === "px" || units === "norm") ? { anchor: { x: anchor["x"], y: anchor["y"], units } } : {};
-  return { sheet: { id, columns, fw, fh, ...at }, ...(clips.length > 0 ? { clips } : {}), ...(Object.keys(props).length > 0 ? { tileProps: props } : {}) };
+  const shadow = readShadow(meta).shapes;
+  return { sheet: { id, columns, fw, fh, ...at }, ...(shadow.length > 0 ? { shadow } : {}), ...(clips.length > 0 ? { clips } : {}), ...(Object.keys(props).length > 0 ? { tileProps: props } : {}) };
 }
diff --git a/tools/project/pack-template.ts b/tools/project/pack-template.ts
index 4be9946..1c4de2b 100644
--- a/tools/project/pack-template.ts
+++ b/tools/project/pack-template.ts
@@ -5,2 +5,3 @@ import { fileURLToPath } from "node:url";
 import { retile } from "../../src/editor/stage/retile.ts";
+import { readShadow } from "../../src/project/read/shadow.ts";
 type Obj = Record<string, unknown>;
@@ -13,2 +14,3 @@ const MAP = "maps/map_01JDAM00000000000000000001.json";
 const CREDIT = { author: "RaiKynn", license: "LicenseRef-TileEngine-Own", source: "own, procedural", aiGenerated: false };
+const ROW_K_MISSING = 1;
 const KNOWN: readonly string[] = ["ground-32", "oak-400-32", "oak-417-32", "house-red-32", "knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"];
@@ -50,2 +52,9 @@ function anim(clips: readonly unknown[], at: number, frames: number, logic: stri
 }
+/** r43 import (CN-030): a sprite row's shadow shapes with every number times the row's k, unrounded. A row with no k (unit rows) uses ROW_K_MISSING. A bad shape is refused. */
+function shadowOf(row: Obj): unknown[] {
+  const read = readShadow({ kind: row["kind"], shadow: row["shadow"] });
+  need(!read.bad, `${String(row["file"])}: bad shadow`);
+  const k = typeof row["k"] === "number" ? row["k"] : ROW_K_MISSING;
+  return read.shapes.map((s) => (s[0] === "e" ? ["e", s[1] * k, s[2] * k, s[3] * k, s[4] * k] : ["p", s[1].map(([x, y]) => [x * k, y * k])]));
+}
 function asset(root: string, row: unknown): readonly [string, Obj, Buffer] {
@@ -58,3 +67,3 @@ function asset(root: string, row: unknown): readonly [string, Obj, Buffer] {
   const frame = isObj(row["tile"]) ? row["tile"] : { w: row["w"], h: row["h"] };
-  const sprite = { frame, ...(row["grid"] === undefined ? {} : { grid: row["grid"] }), anchor: row["anchor"], ...(row["clips"] === undefined ? {} : { clips: row["clips"] }), ...(row["noMirror"] === undefined ? {} : { noMirror: row["noMirror"] }) };
+  const sprite = { frame, ...(row["grid"] === undefined ? {} : { grid: row["grid"] }), anchor: row["anchor"], ...(row["shadow"] === undefined ? {} : { shadow: shadowOf(row) }), ...(row["clips"] === undefined ? {} : { clips: row["clips"] }), ...(row["noMirror"] === undefined ? {} : { noMirror: row["noMirror"] }) };
   return [`asset_${sha(png).slice(0, 16)}`, { ...head, ...(row["kind"] === "tileset" ? tiles() : sprite) }, png];
```

### The generated template
`data/templates/demo.tileproj/project.json`: run `node tools/project/pack-template.ts` and keep only that file's change (the nine sprite metas gain a `shadow` list, +106 −3 lines; every other generated file is byte-identical). `tests/tools/f3b-pack.test.ts` (unchanged) already pins every generated file to the generator's output, so a hand-edited template fails it.

### The shipped test
`tests/tools/f3c-a.test.ts` (new, 127 lines, sha256 `e6dbe6195a8af036ad47daf1e8dbd15a2f47e5eb88a1b1c8dd64208c6da4d828`): seven tests. (1) `readShadow`: valid shapes kept, every bad entry kind skipped, non-array, null, `[]`, tileset and image values, and `readProject` gives `shadowInvalid` once per bad asset (severity, path). (2) The template stores each sprite row's manifest shadow times `k`, and `readShadow` reads each one clean. (3) `stampOf`: the knight's ellipse is a 14 × 6 stamp at (−7, −3), the ink and 12/32 equal the trial's `A32`/`INK`, byte equality with `shade()` for an ellipse, a triangle, the house polygon and a union, `null` for no shapes. (4) The scene: one `fxGround` `multiply` overlay per shown unit at the rounded foot (non-square tiles, a fractional offset), listed before a world overlay, the same stamp id for the same list, `link.pixels` serves it, no overlay for no shadow or `[]`, none for a dead unit, and `buildDrawList` puts the multiply commands before the unit. (5) `assetOf` carries only readable shapes and nothing for a tileset or a bad value. (6) The generator scales a polygon by its row's `k` and refuses a bad shape naming the file. (7) **Cache bound (r2, Law 13, QA r1 M1):** one link, 1000 `scene()` calls each with a fresh `hero` asset whose shadow is `[["e",0,-0.3,7,2.4]]`; every call gives the same overlay id and afterwards exactly one `shadow:hero#n` id is served; a changed shadow then gives a new id, and the old id serves nothing.

## Smoke lines
All 25 smokes solo, each at 390 and 360, with these ok counts (unchanged): s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 16; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 8; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6. Plus the kit's smoke: `node handoff/steps/tests/step-f3c-a/smoke.mjs . <port> <shot dir>`: five `ok` lines at each of 390×844 and 360×800 (stamps drawn; one per pack unit; the stamped pixels darkened by exactly the 12/32 shade-ink factor on the real canvas; nothing else changed; quiet) and `SMOKE PASS`. It makes a fresh demo project, taps Test and wraps `drawImage`, so every `multiply` draw is read before and after. It saves `<width>-test.png` (the ▶ Test shot at the smoke's camera, whose scale is printed as `cam s` on the first `ok` line; the six units visible) under the shot dir.

## Tests that prove it is done
`tests/tools/f3c-a.test.ts` (7 tests) plus every existing test; green at **1314 + 7 = 1321**.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-f3c-a/plants-f3c-a.py` from the repo root on your clean tree: 38 single text edits, each must fail `tests/tools/f3c-a.test.ts` or `tests/tools/f3b-pack.test.ts`; it prints `38/38 caught`. The earlier sets still catch everything: F3c-T2 18, F3c-T 18, F3b 32 (with G9 retargeted, Ruling 10), F4a 26, F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13.

## Plant anchors (quoted exactly; ⏎ is a newline)
- `src/project/read/shadow.ts`: R1 ``entry.length === ELLIPSE_ARITY`` · R2 ``(entry[3] as number) > 0`` · R3 ``(entry[4] as number) > 0`` · R4 ``POLYGON_MIN_POINTS = 3;`` · R5 ``p.length === 2`` · R6 ``Number.isFinite(v)`` · R7 ``bad: shapes.length !== raw.length`` · R8 ``return { shapes: [], bad: true };`` · R9 ``bad: raw.length > 0 }`` · R10 ``meta as Record<string, unknown>)["kind"] !== SPRITE_KIND`` · R11 ``if (raw === undefined || raw === null) {``
- `src/runtime/render/shadow.ts`: S1 ``contact32: 12,`` · S2 ``ink: [30, 20, 36]`` · S3 ``alphaPer32: 8`` · S4 ``const x = ox + (i % w) + 0.5;`` · S5 ``const oy = Math.floor(Math.min(...ys));`` · S6 ``const h = Math.ceil(Math.max(...ys)) - oy;`` · S7 ``+ xi ? !odd : odd;`` · S8 ``band: "fxGround", sheet`` · S9 ``op: "multiply" };`` · S10 ``x: Math.round(foot.x) + stamp.ox``
- `src/runtime/scene/world-scene.ts`: W1 ``const shift = u.offset ?? AT_REST;`` · W2 ``shift.dy * world.tileH`` · W3 ``for (const u of shown(world)) {⏎      const shapes`` · W4 ``let slot = slots.get(u.sprite);`` · W8 ``           stamps.delete(slot.id);⏎ `` · W9 ``const key = JSON.stringify(shapes);`` · W5 ``?? stamps.get(id)?.pixels`` · W6 ``[...contact, ...foam, ...world.overlays, ...fxOverlays]`` · W7 ``&& contact.length === 0 ?``
- `tools/play-stage/art.ts`: A1 ``...(shadow.length > 0 ? { shadow } : {})``
- `src/project/load/read-project.ts`: L1 ``if (readShadow(meta).bad) {`` · L2 ``row("shadowInvalid", "warning"`` · L3 `` assets/${id}/shadow` ``
- `tools/project/pack-template.ts`: T1 ``ROW_K_MISSING = 1;`` · T2 ``["e", s[1] * k, s[2] * k,`` · T4 ``[x * k, y * k]`` · T3 ``need(!read.bad,``

## Decisions note: what to name (Law 12)
The HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged. One line each: value · where (file:line) · source (guide ruling or builder). At least:
- Strengths (D4, whole 32nds): `SHADE.contact32` 12, `SHADE.ink` [30, 20, 36], `SHADE.alphaPer32` 8, `SHADE.alphaMax` 255 (alpha 96); the cast strength 8 is **not** added here.
- `SHADOW_ID` `"shadow:"`; the stamp id suffix `#<n>` (a per-link counter); the stamp slot bound `SLOTS_PER_SPRITE` = 1 per sprite id (Law 13; the slot is keyed by sprite id and holds the content key of its shape list; a new stamp for a sprite deletes that sprite's old id).
- `AT_REST` `{ dx: 0, dy: 0 }` for a unit with no offset; the foot is `Math.round`ed to whole px; the draw band `fxGround`, op `multiply`; overlays first in the list.
- Shown units: alive or playing `die` (the same filter as `standings`).
- Reader: `ELLIPSE_ARITY` 5, `POLYGON_ARITY` 2, `POLYGON_MIN_POINTS` 3, `SPRITE_KIND` `"sprite"`, `NO_SHADOW` (`{ shapes: [], bad: false }`), `NO_POINT` `[0, 0]` (an index guard in `inside`, never reached for a valid polygon); absent, `null` and `[]` are not bad; an empty list on a non-sprite is not bad; the severity `warning`; the path suffix `/shadow`.
- Import: `ROW_K_MISSING` 1; numbers times `k` unrounded; a bad shape throws.
- Pixel test: the pixel centre (+ 0.5), ellipse `≤ 1`, polygon even-odd; an empty shape list gives `null`, no overlay.
- Anything else you keep or touch.

## Acceptance
- `npm ci && npm run green` exits 0 at **1314 + 7 = 1321** or more, 0 failing; with G1 merged on your base, the floor rule in Ruling 11 applies (`tests/FLOOR` = base pass + 7, `check:floor` and `check:diff` exit 0); the shipped test is byte-identical to the kit's; the regenerated template equals the generator's output.
- Every counted file's blob equals the Files table; nothing outside it changed (besides `handback/`).
- `tsc -p tools/tsconfig.json`: only `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053), as on the base; `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean; `check:law` OK; `npm run deps` clean.
- `plants-f3c-a.py`: 38/38; F3c-T2 18/18, F3c-T 18/18, F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12 and F0c 13/13 still caught; tree clean after each.
- All 25 smokes solo at 390 and 360 with the counts above; the kit's `smoke.mjs` `SMOKE PASS` with 10 `ok` lines.
- Rule 8 scan: `python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py <your base>` prints `rule-8 findings: 0`.
- Size: every file at or under its cap; total at or under 397 (400 is the hard gate; over it, stop and report, never wrap, split or join lines to fit).
- Shots: the kit smoke's `<width>-test.png` for 390 and 360 under `handback/step-f3c-a/r1/shots/`, plus one 4× crop of the six units' contact shadows on grass, beside the pond bank and next to rock (crop it from a Test shot; say in one line how).
- Hand-back paths: `python3 handoff/steps/tests/step-f3c-a/handback-paths.py handback/step-f3c-a` prints `handback paths: 0 hits`.
- `src/core/**`, `src/sim/**`, `tools/maker/**`, `tools/f3c-trial/**`, `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `tools/export/**`, `fixtures/**`, `docs/**` and every kit folder unchanged.

## Must NOT
No edits outside the Files list. Nothing in `src/core/**` or `src/sim/**`, and no game rule anywhere. No demo objects, no `objects[]` reader, no oak or house shadow, no cast layer, no chunk raster, no grade, vignette, shaft or sky band (F3c-b). No image-asset (`obj:`, `bld:`) shadow. Not `tools/maker/**`, `tools/f3c-trial/**`, `tools/art-bake/**`, `tools/export/**`, `fixtures/**`, `docs/**`, any kit folder, any other existing test or smoke, the root `package.json` or `package-lock.json`. No stored field beyond r43's, no version bump, no migration, no setting, no dependency. No bare literal default (`?? 0`, `?? ""`, `|| 1`). Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- **F3c-b** (grade, vignette, shafts, sky band): unchanged, not cut here.
- **F4b**: oak and house placement in Test, their cast shadows and the per-chunk cast layer (method C), and the card-line-6 carry above (the Test 4× crop with an oak shadow over a house and a unit beside a static cast shadow, for C3 and C4). Also DSK's question on image-asset shadows (`obj:`, `bld:`), the maker's own use of the stored `shadow`, and a one-source `Shadow` type if the layer rules ever allow it.
- **Trial code**: `tools/f3c-trial/sun.ts` keeps its own `shade()`; folding it into the engine's `stampOf`/cast raster is a later cleanup, not this step.
- **Template migration**: projects made before this step keep no `shadow`; no migration.

## Open points for QA (EA)
None blocking. Points to look at: (0b) **r2 fixes QA r1 M1** (bound on the stamp cache, Open point (10); test 7; plants W8 and W9). Rulings 10 and 11 are accepted by QA and unchanged. (0) **Merge order**: Ruling 11 (G1 and G2 may land first; `tests/FLOOR` and `check:diff`). (1) **Merge gate**: F3c-a may be reviewed now but merges only after the F3c-T2 phone tables pass the rebuild gate (CEO, 9 Dec); the step does not depend on them. (2) **Stale plan heading**: the plan's § (i) heading (L195) still says "open decision"; the kit's doc patch fixes L121, L227 and the T2 record L94 as ruled, but not that heading, which UX may fix at the next plan revision. (3) **Two copies of the shadow shape type** (`ShadowShape` in the project layer, `Shadow` in render) because `src/project` and `src/runtime` may not import each other; the tools glue passes the checked shapes across, and the compiler checks they stay compatible. (4) **`[]` on a tileset** is read as "not set" (not reported); a non-empty list there is reported. (5) **Rounded foot**: the stamp snaps to whole px, so it steps with the unit's whole-pixel position as it walks; a fractional foot would shimmer. (6) A **mid-step crossing** of two units multiplies their stamps once more where they overlap (Ruling 7). (7) The kit smoke wraps `drawImage` to read each `multiply` draw before and after; it proves the real canvas result, not just the scene. (8) **Phone budget** for the contact path: at most the number of shown units, each one cached image drawn per frame; C's cast layer cost is F4b's and is judged by the T2 tables. (9) The template's shadow numbers (for example the oak's `-3.7800000000000002`) are unrounded float products, as CN-030 says; they are bytes in `project.json`, not a bug. (10) **Stamp cache bound (Law 13; QA r1 M1, fixed in r2).** r1 said the link keeps every stamp it builds for the session with no eviction. That was a leak: `tools/play-stage/page.ts` holds one link for the page's life and `board.pictures()` rebuilds the assets through `assetOf` each time, so every reload added a `shadow:<sprite>#<n>` id (QA's repro: 1000 reloads, 1000 served ids). r2 keeps **one stamp slot per sprite id**: the slot remembers the shape list's content (its JSON text); a rebuilt list with the same content reuses the slot and mints no new id; a list with different content makes a new stamp, and the sprite's old id is deleted from the served stamps, so the old id serves nothing. **Bound: `SLOTS_PER_SPRITE` = 1 served stamp per sprite id**, so a link serves at most as many stamp ids as there are sprite ids with a shadow. Test 7 repeats QA's repro (1000 reloads, at most 1 served `shadow:hero#*` id) and checks that a changed shadow replaces the old id.

## EA trial record
EA trialled this guide locally with `git am` on `d71290de` (not on GitHub): trial commit `3610a89f5bff8878eaf07f8540fd86533946917c`, tree `30c47b091445ef7d80f48058fae53b620dfd74c9`; 387 counted lines of 397 (400 is the hard gate), about 127 of them the shipped test and 109 the regenerated template. Green 1321/1321; plants F3c-a 38/38, F3c-T2 18/18, F3c-T 18/18, F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; 25 smokes PASS at 390 and 360; the kit smoke PASS (10 ok); tsc as Acceptance; Rule 8 scan 0; `npm run deps` clean; no bare literal default on a changed line.

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines and the exit codes of typecheck, lint, deps, check:state and check:law, plus the message of every failing test if any), Plants (each set's count line), Smoke (the 25 smokes with their ok counts at 390 and 360, and the kit smoke's lines), Shots (under `handback/step-f3c-a/r1/shots/`), tsc (the three error lines), Rule 8 scan, Size (numstat against the caps), Blobs (each counted file's blob against the Files table), Decisions (Law 12, every default as listed above), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec, via Chief Of Staff):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-f3c-a/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-f3c-a/handback-paths.py handback/step-f3c-a` prints `handback paths: 0 hits`.
