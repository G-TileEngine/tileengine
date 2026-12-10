# step-f3c-b1: the sunny look core (the r6b grade chain, the on-top mask and the U4 gate; maker overhaul plan F3c, § (i)). Merges dark.

Step id: step-f3c-b1          Revision: r1 (EA kit, 2026-12-10; F3c-b split into F3c-b1 and F3c-b2 by EA, slice design, after QA's F3c-b kit r1 review)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`968108568cb48a67a20995251cfea9047735622d`** (tree `9742111bc7dfa90a395d44ab54e5cb7124907c61`; it holds the merged F3c-a and QA's post-merge docs commit), plus CoS's docs-and-handoff-only kit push of this guide and the kit folder. `git diff 96810856 <kit-push> -- src tests tools data fixtures` is empty. Green on the base is **1339 pass, 0 fail** (`tests/FLOOR` 1339).
Branch: step/step-f3c-b1-r1-chatA, from the kit-push commit. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-b1-r1-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-f3c-b1/r1/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).
Re-base note (for CoS): if main moves before the go-line with docs-only commits, only the base sha above and the doc hashes in Depends on change; the code, the trial's blobs and every number here stay. If G2 lands first, see Ruling 11 (the floor).

> **F3c-b1 merges dark; the look reaches Test and exported games only in F3c-b2, whose merge waits on phone tables.** This step adds the look's engine functions, the draw list's standing marks and the U4 gate. Nothing calls the look: no driver option, no page switch, no caller in `src/runtime/host/**` or `tools/**`. Every screen, Test and exported games included, draws exactly as on the base; the 25 smokes must match the base.

Depends on (cited by sha, read only; builders never edit `docs/**`):
- **The CEO's PORT ruling (10 Dec 2026, via Chief Of Staff):** the look ports the r6b checkpoint's own float grade chain instead of the D4 code-constant alphas, because the D4 sets cannot pass UX's graded-village gate (EA probe: 301,451 of 304,128 px off by more than 2). DSK, QA and UX ruled yes, with the conditions folded into Rulings 2–8 below.
- UX's ruling on Q2a/Q2b, `F3C-B-RULING-Q2.md` (sha256 `d43cb773c72be4131e4d284f11f99021b8aa5f1aecbec5b228fd69361d128094`, 10 Dec 2026; held in the kit share folder, not pushed), **as amended by UX's addendum** `F3C-B-RULING-Q2-ADDENDUM-r1.md` (sha256 `ca5806f2b13adc682fd5290f55b84ccc2a9b6c7be9a8767e3ced84a3f97bb4c3`, 10 Dec 2026; same folder; the Q2 file is unchanged). Q2a now reads: glow and wash are anchored to the view's top-left; the vignette is placed by r6b's fractions of the view and is **accepted off-centre as shipped** (addendum point 1; Ruling 5); the gate runs with the sky band off. Q2b: shafts only on ground and trees, through an "on top" mask from the draw list. Addendum point 2 (the HUD kept out of the look) is F3c-b2's, where the look first draws (§ F3c-b2 scope).
- QA's F3c-b kit r1 review, `docs/qa/step-f3c-b-kit-r1-review.md` (sha256 `9a2f8f18…`, NOT OK TO SEND; on main when QA pushes it): its must-fixes 1–4 and items (a) and (b) are mapped to F3c-b1 or F3c-b2 in § Decisions note.
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `981b6874e809277842ad3e6d5502edf99bd1740dd3e4a3ad57976ff13f238b18`): § (i) (method C, the look gates; L227 "UX's look gates still apply to F3c-b"). The plan's D4 wording for F3c-b is superseded by the PORT ruling (Open point 2).
- `docs/maker/art-style.md` (sha256 `d9003c448a93db2a54002d47836d3b6334c51bf1d9dee0a1edb85b1d0f4ea2fd`): § 4, the passes are not baked into sprites; the graded-village check. The r6b checkpoint images are on main under `handoff/steps/tests/step-art1a-bake-core/ref/styles-code/` (`b-r6b/`, `b-r6b-sprites/`); the kit carries byte-identical copies (Ruling 8).
- The F3c-T guide (sha256 `8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9`; the U3 sky band spec), the F3c-T3 guide (sha256 `330ca5fa8f5b1f42172de4a68cdc1d75d739185933a0c8c0d7962b5add7543f0`; the amended Ruling 10 rebuild gate, F3c-b2's) and the F3c-a guide (sha256 `ba412c9143dc738dc41266ba1009a1b583049085b074a53e1a98f00276095080`; the `multiply` contact shadows, unchanged here).
- BUILD_GUIDE.md (sha256 `d3c38669dbe2a0bb6ddbc6ba001a5bb81b9a1d7c1f095eab37483bc91d62f803`): Law 12 (no silent defaults), Law 13 (every cache has a stated bound) and Rule 8 (one statement per line). handoff/HAND-BACK.md (sha256 `e10f93717a45e1aa90e21d41490b7d074e57e54a647e17313b1ca764983a629a`).
Read first: `src/runtime/render/draw-list.ts` (`buildDrawList`, the standing loop), `src/runtime/render/types.ts` (`DrawList`), `src/runtime/render/index.ts`, `src/runtime/canvas/canvas2d.ts` (`CanvasLike`), the two shipped tests, then this guide in full.
Kit: `handoff/steps/tests/step-f3c-b1/` (40 files plus `SHA256SUMS`, sha256 `b25202145d60b529cb4a0faa025cfe3cb504dc2a74aaf55a89757a46fef08612`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/runtime/render/sun.test.ts` and `tests/runtime/render/sun-gate.test.ts` (both new) verbatim to the same paths in the repo; the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Land the engine half of the sunny look, dark: the r6b checkpoint's warm sun glow from the view's top-left, golden wash, soft vignette, three dithered sun shafts that fall on ground and trees but never on houses, units or props, and the dithered sky band, as pure functions over a pixel buffer keyed only to the view, plus the draw list's standing marks for the shafts' mask and the U4 gate that proves the chain matches r6b. Nothing calls them yet (F3c-b2 does). Nothing stored, no setting, no game rule.

## Rulings
1. **Scope: merges dark (EA split; QA must-fix 1).** F3c-b1 adds `src/runtime/render/sun.ts` (the chain, the tables and the mask: `sunTables`, `sunApply`, `sunTop`, `rint` and the named constants), exports it from `src/runtime/render/index.ts`, adds `DrawList.stand` (types.ts) and fills it in `buildDrawList` (draw-list.ts), and lets `CanvasLike.getContext` take the 2D options bag (`willReadFrequently`, a type-only widening in canvas2d.ts that F3c-b2's art canvas uses). No driver option, no `SUN_DEFAULT`, no page switch: `src/runtime/host/**` and `tools/**` are unchanged, so every screen draws as on the base. The look reaches Test and exported games only in F3c-b2, whose merge waits on the phone tables (§ F3c-b2 scope).
2. **Keyed only to runtime view state (DSK 1 and 2).** The inputs are the art view's size in px, the scene's existing `tileW`/`tileH` and this frame's draw list. No new map, stage, project or profile field, no stored seed or anchor, no per-asset value, no data id, and no maker or player knob. If a build finds it needs any stored input, stop and report (DSK: a change notice comes first).
3. **The chain (r6b, exact).** `x = (i + 0.5) / tileW`, `y = (j + 0.5) / tileH` are view tiles from the view's top-left (r6b's `u` and `v + 1`). Glow `s = exp(−hypot(x, y) / 3.2)`, gain 0.18, ink [60, 36, −10] × 0.8. Vignette `v = smoothstep(0.55, 1.15, hypot((x − cx·W)/(rx·W), (y − cy·H)/(ry·H)))` with W, H the view in tiles and r6b's fractions cx 6.5/12, cy 5.4/11, rx 6.5/12, ry 6/11; dim 0.2, ink [6, −3, 12]. Wash `w = 0.9·exp(−hypot(0.8x, 1.05y)/3.6) + 0.5·exp(−((p − 0.6)/1.5)²)·exp(−t/6.5)`, clamped to 0–1, gain 0.06, ink [14, 8, −6], with `p = 0.8x − 0.6y`, `t = 0.6x + 0.8y`. Per pixel: `out = rgb · m + o`, where `m = (1 + 0.18s)(1 − 0.2v)(1 + 0.06w)` and `o = (glowInk·s·(1 − 0.2v) + vigInk·v)(1 + 0.06w) + washInk·w`, the r6b order. Shafts: three bands (centre, width, strength) (0.7, 0.32, 0.5), (2.6, 0.42, 0.42), (4.3, 0.26, 0.3) across `p`, faded by `exp(−t/4.2)`, only from `y ≥ 0.64`; a pixel is lit when its 4 × 4 Bayer cell / 16 is below the field and the mask says it is not under a standing thing; lit pixels get `rgb · 1.05 + [30, 22, 4]`. Sky band (U3, unchanged from F3c-T): the first tile row, step `k = floor(8j / tileH)`, the Bayer cell must be below `16 − 2k`, mixed toward [214, 232, 255] at 6/32. Every number is a named constant in `GLOW`, `VIGNETTE`, `WASH`, `SHAFT`, `SKY`, `BAYER`, `QUANT` (Law 12).
4. **Rounding (QA 1).** Plain JS doubles with two named steps, so every device gives the same bytes. Step 1 (`QUANT` = 2^16): each field is rounded to 1/QUANT right after its `exp` and `hypot` (glow, vignette and wash to the nearest step; the shaft field **up**, so a Bayer cell lights exactly when the field is above it). Step 2 (`rint`): the output is rounded half to even (numpy `rint`), then clamped to 0–255. Nothing in between is rounded, and nothing is stored.
5. **Anchors (UX Q2a).** Glow, wash and shafts are fixed to the view's top-left, so panning never makes them swim; the vignette is placed by fractions of the view. **Accepted by UX as shipped (addendum r1, point 1):** r6b's vignette centre is (0.542, 0.491) of the view, 4% right of and 1% above the exact middle; the exact middle fails the gate by 83,477 px (plant V1), so the port keeps r6b's fractions. The 390 px Test shot and its 4× vignette-corner crop show the corners darkening at phone width (EA reading of the 390 shot, mean grey level of on-map grass: centre 66, lower left 63, lower right 58; the top-right is lifted by the glow). On any view size the glow stays top-left and the vignette stays on the view (`sun.test.ts` test 3; F3c-b2's Test shots at 390 and 360 show it).
6. **The mask (UX Q2b; Law 13).** `buildDrawList` lists, in `DrawList.stand`, the indices of the cmds that draw a standing object or unit (added only when the list is non-empty, so other callers' lists and the perf-34a cmd hash are unchanged). `sunTop` walks the cmds from the first standing one: a standing cmd sets 1 on its own alpha (the host's pixels, or one read of the loaded sheet, cached), a later base cmd (the above-units tree layer) clears to 0, and everything off the map is 1 (no shafts on the letterbox). Shafts land only where the mask is 0: ground and trees. It is rebuilt each frame from the draw list, never stored, has no id and no setting. Bounds: one view-sized byte array, refilled in place by the caller; the alpha lookup is the caller's (F3c-b2's driver caches at most `imagesMax` sheets, cleared with the image cache).
7. **The tables and their memory (QA 5, the core half).** `sunTables(w, h, tileW, tileH, sky)` builds the per-px tables (`m`, `o`, flags) for one art view size and tile size; it reads no clock and no randomness, and is the same for the same inputs. The only period tile is the 4 × 4 Bayer matrix, a constant. Memory: 33 B per art px for the tables (the code comment's 34 B is a safe upper bound; 2.61 MiB in all at the 196 × 333 art view with F3c-b2's art canvas, read-back and mask). When to build and how many fits to keep is the caller's: F3c-b2's driver, with `FIT_TABLES_MAX` (§ F3c-b2 scope).
8. **The gate (UX U4; QA 2).** `tests/runtime/render/sun-gate.test.ts` is a repo test: r6b's un-graded village (`ref-r6b-48px-nograde.png`) is the whole view at 1×, the sky band is off and the log prints `sky band off for gate run`, the mask comes from a real draw list of r6b's sprites, and the result must be within 2 levels of `b-r6b-48px-1x.png` everywhere: **0 px off by more than 2**. It also pins the output's digest and checks that dropping the mask fails the gate. The refs ride in the kit at `handoff/steps/tests/step-f3c-b1/ref/` (35 files, about 581 KB, under SHA256SUMS, with the two probe scripts that found the chain and the mask); they are byte copies of the art1a `styles-code` files on main. About 75% of pixels are 1–2 levels off r6b (r6b's own light step is not ported); that is inside the gate.
9. **Plants (QA 3 and 4).** One plant per constant group (grade, vignette, wash, sun glow, shaft, sky), the rounding mode both ways, `QUANT`, the mask dropped (shafts land on a house) and the mask's parts. The driver's plants (rebuild key, cache bound and reuse, default off, HUD split, unchanged-frame skip) ship with F3c-b2. See § How a planted bug is caught.
10. **Art drift (reported, never fails).** The F3b coherence measure, before and after the look, for the cleric, villager, merchant and wolf, each at its r6b place: the table is in the EA trial record and the hand-back repeats it. Drift is not one of C1–C4 (UX U4). The drift script needs no driver.
11. **The floor and G2.** `tests/FLOOR` = your base's pass count + 7 (on this base 1339 + 7 = **1346**: `sun.test.ts` 5, `sun-gate.test.ts` 2). G2 adds 3 tests: whichever of F3c-b1 and G2 merges second re-sums (if G2 is on your base, use its pass count + 7; if F3c-b1 merges first, G2's floor becomes 1346 + 3). `check:floor` and `check:diff` must exit 0 (findings 0).
12. **No behaviour change.** Because nothing calls the look, all 25 smokes and F3c-a's kit smoke must give the base's results at 390 and 360. If a smoke fails, rerun it solo the same number of times on your tree and on the base, and record both rates. Two flakes are known on the base: `s8c-baseline-walk` check 1 "shop hero" finds no hero, and `s6b-levels` checks 6–7 time out.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
| File | Change | Trial lines (+/−) | Cap | Blob after (trial) | Blob before (base) |
|---|---|---|---|---|---|
| `src/runtime/canvas/canvas2d.ts` | edit | +1 −1 | 4 | `cc2fc484d32103c11f14082210b8bfc980ba0726` | `5267baf762c3e382b5212df159fd6d679e6db849` |
| `src/runtime/render/draw-list.ts` | edit | +6 −1 | 9 | `10b97900e9afc816c7b44bb3980772cb22e5bfec` | `b2934b4fcf35a8c39e842d24eabb0ca0bb05c36a` |
| `src/runtime/render/index.ts` | edit | +1 −0 | 3 | `4e9c23d748b608491dbc562de81ad9060b0f31ed` | `92a98fddeb62f75a414c2470fba151ca8f19e297` |
| `src/runtime/render/sun.ts` | new | +91 −0 | 97 | `e54ef842fd80ee98e5cea82b68adce0b39cab568` | new |
| `src/runtime/render/types.ts` | edit | +2 −1 | 5 | `2e1c04bfc643cbb0f511675177cc6e4f9e634ba4` | `a5cf8125a5e72121143452bfe7cbc9ff978cfb14` |
| `tests/FLOOR` | edit | +1 −1 | 4 | `cd692fa07fb1d34658cf6e1abe405aae1501b3ab` | `97dc468497a9cff5f21a69fbbe9df21ecc49182d` |
| `tests/runtime/render/sun-gate.test.ts` | new | +82 −0 | 88 | `2b58738595bf671751e4fa7241d7d75284ae4ef8` | new |
| `tests/runtime/render/sun.test.ts` | new | +54 −0 | 60 | `39500c4499417933a37a6153c0dc0ca12afbcc1f` | new |

Limit: **400** counted lines (242 in the trial; 400 is the hard gate). Over a cap or the limit, stop and report; don't wrap, split or join lines to fit.

### The edits (`git diff -U1`, base → trial, code files and the floor; the two shipped tests are in the kit)
```diff
diff --git a/src/runtime/canvas/canvas2d.ts b/src/runtime/canvas/canvas2d.ts
index 5267baf..cc2fc48 100644
--- a/src/runtime/canvas/canvas2d.ts
+++ b/src/runtime/canvas/canvas2d.ts
@@ -8,3 +8,3 @@ export type Ctx2D = {
 };
-export type CanvasLike = { width: number; height: number; getContext(id: "2d"): Ctx2D | null; addEventListener?(type: string, fn: () => void): void; removeEventListener?(type: string, fn: () => void): void };
+export type CanvasLike = { width: number; height: number; getContext(id: "2d", opts?: { readonly willReadFrequently?: boolean }): Ctx2D | null; addEventListener?(type: string, fn: () => void): void; removeEventListener?(type: string, fn: () => void): void };
 export type Canvas2DOptions = { readonly images: (id: string) => object | undefined; readonly makeCanvas: (w: number, h: number) => CanvasLike; readonly buildsPerFrame?: number; readonly budgetBytes?: number; readonly pixels?: (id: string) => Pixels | undefined };
diff --git a/src/runtime/render/draw-list.ts b/src/runtime/render/draw-list.ts
index b2934b4..10b9790 100644
--- a/src/runtime/render/draw-list.ts
+++ b/src/runtime/render/draw-list.ts
@@ -68,2 +68,3 @@ export function buildDrawList(scene: RenderScene, fit: Fit, cam: Cam, tMs: numbe
   const from = cmds.length;
+  const stand: number[] = [];
   for (const { st, foot } of order) {
@@ -72,3 +73,7 @@ export function buildDrawList(scene: RenderScene, fit: Fit, cam: Cam, tMs: numbe
     const off = instanceOffset(st.clip, stepMs, scene.mapSeed, st.key === undefined ? st.sheet.id : `${st.sheet.id}#${st.key}`, st.key === undefined ? st.c : 0, st.key === undefined ? st.r : 0) - (st.lagMs ?? 0);
+    const at = cmds.length;
     push("base", sheet, () => (mot !== undefined ? motionAt(mot.parts, tMs, st.c * scene.tileW + (st.dx ?? 0), hash32(scene.mapSeed, st.sheet.id, st.c, st.r)) : st.clip ? frameAt(st.clip, tMs, stepMs, off) : { frame: st.frame ?? 0, nextMs: Infinity }), foot.x - mark.x + (st.ox ?? 0), foot.y - mark.y + (st.oy ?? 0), st.op ?? "normal", st.flipX === true, st.kind === "fxFront" && st.faceSwap !== true && st.sceneLit !== true, mot !== undefined ? undefined : st.look, st.scale);
+    if (cmds.length > at && (st.kind === "object" || st.kind === "unit")) {
+      stand.push(at);
+    }
   }
@@ -85,3 +90,3 @@ export function buildDrawList(scene: RenderScene, fit: Fit, cam: Cam, tMs: numbe
   for (let i = cmds.length - 1; i >= 0 && draws > FX_BUDGET.frame; i -= 1) { const c = cmds[i]; if (c?.rects === undefined) continue; const n = c.rects.length / 4, drop = Math.min(n, draws - FX_BUDGET.frame); draws -= drop; if (drop === n) cmds.splice(i, 1); else cmds[i] = { ...c, rects: c.rects.slice(0, (n - drop) * 4) }; }
-  return { cmds, dueMs };
+  return stand.length > 0 ? { cmds, dueMs, stand } : { cmds, dueMs };
 }
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 92a98fd..4e9c23d 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -21 +21,2 @@ export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag }
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
+export { BAYER, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type SunTables } from "./sun.ts";
diff --git a/src/runtime/render/sun.ts b/src/runtime/render/sun.ts
new file mode 100644
index 0000000..e54ef84
--- /dev/null
+++ b/src/runtime/render/sun.ts
@@ -0,0 +1,91 @@
+import type { Pixels } from "./bakes.ts";
+import type { DrawList } from "./types.ts";
+
+/** F3c-b sunny look (CEO PORT ruling, 10 Dec): the r6b checkpoint's b2 sun glow and vignette, b3 wash and b4/b5 dithered shafts (style_b6b.py), plus the U3 sky band.
+ * Keyed only to the view: x and y are view tiles from the view's top-left (r6b's u and v + 1); the vignette is placed by fractions of the view. Nothing is stored. */
+export const GLOW = { radius: 3.2, gain: 0.18, ink: [60, 36, -10], inkScale: 0.8 } as const;
+/** r6b's vignette centre (6.5, 5.4) and radii (6.5, 6.0) on its 12 x 11-tile view, as fractions of the view. */
+export const VIGNETTE = { cx: 6.5 / 12, cy: 5.4 / 11, rx: 6.5 / 12, ry: 6 / 11, from: 0.55, to: 1.15, dim: 0.2, ink: [6, -3, 12] } as const;
+export const WASH = { corner: 0.9, sx: 0.8, sy: 1.05, radius: 3.6, band: 0.5, bandAt: 0.6, bandWidth: 1.5, fade: 6.5, gain: 0.06, ink: [14, 8, -6] } as const;
+/** Shaft bands are (centre, width, strength) across the light; `dir` is the light's slant, `top` the first lit row in view tiles. */
+export const SHAFT = { dir: [0.8, 0.6], bands: [[0.7, 0.32, 0.5], [2.6, 0.42, 0.42], [4.3, 0.26, 0.3]], fade: 4.2, top: 0.64, gain: 1.05, ink: [30, 22, 4] } as const;
+/** U3: one tile tall, 8 steps, step k keeps 16 - 2k sixteenths of the 4 x 4 Bayer cells, alpha 6/32. */
+export const SKY = { steps: 8, keep: 2, alpha: 6 / 32, ink: [214, 232, 255] } as const;
+export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;
+export const BAYER_N = 16;
+/** Rounding step 1: each field is rounded to 1/QUANT after exp and hypot (glow, vignette and wash to the nearest step, the shaft field up, so a Bayer cell lights exactly when the field is above it), so later maths is plain IEEE and the same on every device. */
+export const QUANT = 2 ** 16;
+/** Rounding step 2: the output is rounded half to even (numpy rint), then clamped to 0-255. */
+export const rint = (x: number): number => {
+  const r = Math.round(x);
+  return r - x === 0.5 && r % 2 !== 0 ? r - 1 : r;
+};
+/** Fallbacks for typed-array reads: no value adds nothing, no scale keeps the pixel. */
+const NONE = 0, SAME = 1;
+const q = (x: number): number => Math.round(x * QUANT) / QUANT;
+const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
+const smooth = (e0: number, e1: number, x: number): number => {
+  const t = clamp01((x - e0) / (e1 - e0));
+  return t * t * (3 - 2 * t);
+};
+/** Per art pixel: m scales every channel, o adds per channel, flags bit 1 = may take a shaft, bit 2 = sky band. Bound (Law 13): one set per view, 34 B per art px. */
+export type SunTables = { readonly w: number; readonly h: number; readonly m: Float64Array; readonly o: Float64Array; readonly flags: Uint8Array };
+export const SHAFT_BIT = 1;
+export const SKY_BIT = 2;
+
+export function sunTables(w: number, h: number, tileW: number, tileH: number, sky: boolean): SunTables {
+  const m = new Float64Array(w * h), o = new Float64Array(w * h * 3), flags = new Uint8Array(w * h), vw = w / tileW, vh = h / tileH;
+  const [da, db] = SHAFT.dir;
+  for (let j = 0; j < h; j += 1) {
+    for (let i = 0; i < w; i += 1) {
+      const x = (i + 0.5) / tileW, y = (j + 0.5) / tileH, at = j * w + i, p = da * x - db * y, t = db * x + da * y;
+      const sun = q(Math.exp(-Math.hypot(x, y) / GLOW.radius));
+      const vig = q(smooth(VIGNETTE.from, VIGNETTE.to, Math.hypot((x - VIGNETTE.cx * vw) / (VIGNETTE.rx * vw), (y - VIGNETTE.cy * vh) / (VIGNETTE.ry * vh))));
+      const wash = q(clamp01(WASH.corner * Math.exp(-Math.hypot(WASH.sx * x, WASH.sy * y) / WASH.radius) + WASH.band * Math.exp(-(((p - WASH.bandAt) / WASH.bandWidth) ** 2)) * Math.exp(-t / WASH.fade)));
+      let lit = 0;
+      for (const [c, width, a] of SHAFT.bands) lit += a * Math.exp(-(((p - c) / width) ** 2));
+      const shaft = y >= SHAFT.top ? Math.ceil(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT : 0, cell = BAYER[(j % 4) * 4 + (i % 4)] ?? NONE;
+      const kv = 1 - VIGNETTE.dim * vig, kw = 1 + WASH.gain * wash;
+      m[at] = (1 + GLOW.gain * sun) * kv * kw;
+      for (let k = 0; k < 3; k += 1) o[at * 3 + k] = ((GLOW.ink[k] ?? NONE) * GLOW.inkScale * sun * kv + (VIGNETTE.ink[k] ?? NONE) * vig) * kw + (WASH.ink[k] ?? NONE) * wash;
+      const band = sky && j < tileH && cell < BAYER_N - SKY.keep * Math.floor((SKY.steps * j) / tileH) ? SKY_BIT : 0;
+      flags[at] = (cell / BAYER_N < shaft ? SHAFT_BIT : 0) | band;
+    }
+  }
+  return { w, h, m, o, flags };
+}
+
+/** The "on top" mask, from this frame's draw list (UX Q2b): a pixel is 1 where a standing object or unit (`stand`) is the last base draw, 0 under ground and above-unit tiles (trees). Off the map (outside `map`, view px x0, y0, x1, y1) is 1: no shafts on the letterbox. */
+export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string) => Pixels | undefined, out: Uint8Array, map: readonly [number, number, number, number]): void {
+  const [mx0, my0, mx1, my1] = map;
+  for (let y = 0; y < h; y += 1) {
+    for (let x = 0; x < w; x += 1) out[y * w + x] = x < mx0 || y < my0 || x >= mx1 || y >= my1 ? 1 : 0;
+  }
+  const stand = new Set(list.stand);
+  for (let i = list.stand?.[0] ?? list.cmds.length; i < list.cmds.length; i += 1) {
+    const cmd = list.cmds[i];
+    if (cmd === undefined || cmd.band !== "base" || cmd.rects !== undefined) continue;
+    const px = alpha(cmd.sheet), x0 = Math.max(0, Math.ceil(cmd.dx)), x1 = Math.min(w, Math.ceil(cmd.dx + cmd.dw)), y0 = Math.max(0, Math.ceil(cmd.dy)), y1 = Math.min(h, Math.ceil(cmd.dy + cmd.dh)), on = stand.has(i) ? 1 : 0;
+    for (let y = y0; y < y1; y += 1) {
+      for (let x = x0; x < x1; x += 1) {
+        const u = Math.floor(((x - cmd.dx) * cmd.sw) / cmd.dw), sx = cmd.sx + (cmd.flipX ? cmd.sw - 1 - u : u), sy = cmd.sy + Math.floor(((y - cmd.dy) * cmd.sh) / cmd.dh);
+        if (px === undefined || (px.data[(sy * px.w + sx) * 4 + 3] ?? NONE) > 0) {
+          out[y * w + x] = on;
+        }
+      }
+    }
+  }
+}
+
+/** Applies the chain in place to one composed RGBA view: shafts only where `top` is 0, then the sky band, then rounding step 2. */
+export function sunApply(rgba: Uint8ClampedArray, t: SunTables, top: Uint8Array): void {
+  const keep = 1 - SKY.alpha;
+  for (let at = 0; at < t.w * t.h; at += 1) {
+    const f = t.flags[at] ?? NONE, shaft = (f & SHAFT_BIT) !== 0 && top[at] === 0, sky = (f & SKY_BIT) !== 0;
+    const m = (t.m[at] ?? SAME) * (shaft ? SHAFT.gain : SAME) * (sky ? keep : SAME);
+    for (let k = 0; k < 3; k += 1) {
+      const o0 = t.o[at * 3 + k] ?? NONE, o1 = shaft ? o0 * SHAFT.gain + (SHAFT.ink[k] ?? NONE) : o0, o = sky ? o1 * keep + (SKY.ink[k] ?? NONE) * SKY.alpha : o1;
+      rgba[at * 4 + k] = Math.min(255, Math.max(0, rint((rgba[at * 4 + k] ?? NONE) * m + o)));
+    }
+  }
+}
diff --git a/src/runtime/render/types.ts b/src/runtime/render/types.ts
index a5cf812..2e1c04b 100644
--- a/src/runtime/render/types.ts
+++ b/src/runtime/render/types.ts
@@ -28,3 +28,4 @@ export type Backdrop = { readonly sheet: Sheet; readonly depth: number; readonly
 export type RenderScene = { readonly cols: number; readonly rows: number; readonly tileW: number; readonly tileH: number; readonly mapSeed: number; readonly ground: readonly TileLayer[]; readonly above: readonly TileLayer[]; readonly standing: readonly Standing[]; readonly overlays: readonly Overlay[]; readonly dots?: readonly SceneDot[]; readonly dueMs?: number; readonly backdrop?: readonly Backdrop[] };
-export type DrawList = { readonly cmds: readonly DrawCmd[]; readonly dueMs: number };
+/** `stand` (F3c-b) lists the cmds that draw a standing object or unit, for the sun shafts' "on top" mask; engine-internal, never stored. */
+export type DrawList = { readonly cmds: readonly DrawCmd[]; readonly dueMs: number; readonly stand?: readonly number[] };
 /** The draw adapter (ARCH §12.4). Canvas2D (step 28) and WebGL2 (later) implement it; the test backend lives in tests/. */
diff --git a/tests/FLOOR b/tests/FLOOR
index 97dc468..cd692fa 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1339
+1346
```

### The shipped tests
`tests/runtime/render/sun.test.ts` (new, 54 lines, sha256 `a78f0a5e3a0e9603250e776e26c9e8bc650eebf5f21a254f046b38391fa2a94c`): five tests. (1) Every constant is named, with its r6b value (Law 12). (2) `rint` rounds half to even and the output clamps. (3) Glow from the top-left and the vignette scaling with the view. (4) The sky band's rows (16 − 2k cells per step, gone by row 2) and its 6/32 ink mix. (5) The mask from a draw list: a walking unit takes no stripes, a tree drawn later clears, the letterbox columns are masked.
`tests/runtime/render/sun-gate.test.ts` (new, 82 lines, sha256 `3487f22fe5cc85fbb8d42cbb619f860ee0982fcdb063dcb858ae48f41727f574`): two tests. (1) The U4 gate (Ruling 8): prints `sky band off for gate run` and `U4 gate: 0 px off by more than 2, worst 2`, 18 standing cmds, the pinned digest. (2) Without the mask the gate fails.

## Smoke lines
All 25 smokes solo, each at 390 and 360, with the base's results (Ruling 12): s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 14; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 5; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6. F3c-a's kit smoke `node handoff/steps/tests/step-f3c-a/smoke.mjs . <port>` still applies (the shadows still draw on the main board) and must pass. There is no F3c-b1 kit smoke and no shot: nothing on screen changes.

## Tests that prove it is done
`tests/runtime/render/sun.test.ts` (5 tests) and `tests/runtime/render/sun-gate.test.ts` (2 tests) plus every existing test; green at **1339 + 7 = 1346**.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-f3c-b1/plants-f3c-b1.py` from the repo root on your clean tree: 35 single text edits, each must fail `tests/runtime/render/sun.test.ts` or `tests/runtime/render/sun-gate.test.ts`; it prints `35/35 caught`:
- G1 glow radius 3.2 -> 3.3
- G2 glow gain 0.18 -> 0.2
- G3 glow ink red 60 -> 64
- G4 glow ink scale 0.8 -> 0.85
- V1 vignette centre x 6.5/12 -> 6/12 (true centre)
- V2 vignette centre y 5.4/11 -> 5.5/11
- V3 vignette radius x 6.5/12 -> 7/12
- V4 vignette inner edge 0.55 -> 0.6
- V5 vignette dim 0.2 -> 0.22
- V6 vignette ink blue 12 -> 14
- W1 wash corner 0.9 -> 0.95
- W2 wash radius 3.6 -> 3.8
- W3 wash band 0.5 -> 0.55
- W4 wash gain 0.06 -> 0.07
- W5 wash ink red 14 -> 16
- H1 shaft band 1 centre 0.7 -> 0.75
- H2 shaft fade 4.2 -> 4.4
- H3 shaft first row 0.64 -> 0.6
- H4 shaft gain 1.05 -> 1.06
- H5 shaft ink red 30 -> 33
- H6 shaft slant 0.8 -> 0.82
- R1 output rounds half up
- R2 output rounds down
- R3 fields are not rounded to 1/QUANT
- R4 the shaft field rounds to nearest
- R5 QUANT 2^16 -> 2^12
- M1 the mask is dropped (shafts land on a house)
- M2 the draw list marks no standing thing
- M3 a standing draw is masked by its whole rect
- M4 a tree drawn later does not clear the mask
- M5 the off-map edge takes shafts
- S1 sky alpha 6/32 -> 7/32
- S2 sky ink blue 255 -> 250
- S3 sky steps keep 16 - 1k
- S4 the sky band ignores its switch

The earlier sets still catch everything: F3c-a 38/38, F3c-T3 21/21, F3c-T2 18/18, F3c-T 18/18, F3b 32/32, G1 38/38, F4a 26/26, ART2b4 30/30 (r1, cited), ART2b3 35/35 (r1, cited), ART2 terrain-look 27/27 (r1, cited), ART1e 40/40 (r1, cited), F3a 24/24, F2b 25/25, ART1d3 32/32 (r1, cited), ART1d2 30/30 (r1, cited), ART1d1 31/31 (r1, cited), ART1c1 34/34 (r1, cited), ART1b2 18/18 (r1, cited), ART1b1 38/38 (r1, cited), F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13. The eight stale sets (art1a, art1c2, art2-cleric-neck, art2-pack, art2b2-folk, art2b1-terrains, F1 look kit, art2-robe-family) fail the same way on the base and the trial (a carry for F4b, not this step):
```text
plants-art1a base: 10 caught, missed [] then AssertionError: ('P11 the outline mix rounds instead of truncating', 0), exit 1 · trial: 10 caught, missed [] then AssertionError: ('P11 the outline mix rounds instead of truncating', 0), exit 1 (cited from r1)
plants-art1c2 base: 3 caught, missed [] then AssertionError: ('T4 the 48 px leaf spacing changed', 0), exit 1 · trial: 3 caught, missed [] then AssertionError: ('T4 the 48 px leaf spacing changed', 0), exit 1 (cited from r1)
plants-art2-cleric-neck base: 5 caught, missed [] then AssertionError: ("M1 the manifest's cleric pixels", 0), exit 1 · trial: 5 caught, missed [] then AssertionError: ("M1 the manifest's cleric pixels", 0), exit 1 (cited from r1)
plants-art2 base: 9 caught, missed [] then AssertionError: ('A10 the slate house', 0), exit 1 · trial: 9 caught, missed [] then AssertionError: ('A10 the slate house', 0), exit 1 (cited from r1)
plants-art2b2 base: 42 caught, missed [C14 ] then AssertionError: ('F10 no shadow under the collar', 0), exit 1 · trial: 42 caught, missed [C14 ] then AssertionError: ('F10 no shadow under the collar', 0), exit 1 (cited from r1)
plants-art2b1 base: 10 caught, missed [] then AssertionError: ('B11 the rock shadow cast north-west', 0), exit 1 · trial: 10 caught, missed [] then AssertionError: ('B11 the rock shadow cast north-west', 0), exit 1 (cited from r1)
plants-f1 base: 0 caught, missed [] then AssertionError: ('P1 a second primary on the stage top bar', 0), exit 1 · trial: 0 caught, missed [] then AssertionError: ('P1 a second primary on the stage top bar', 0), exit 1
plants-art2-robe-family base: 32 caught, missed [] then AssertionError: ("M1 the manifest's knight pixels", 0), exit 1 · trial: 32 caught, missed [] then AssertionError: ("M1 the manifest's knight pixels", 0), exit 1 (cited from r1)
```

## Plant anchors (quoted exactly; ⏎ is a newline)
- `src/runtime/render/sun.ts`: G1 ``radius: 3.2,`` · G2 ``gain: 0.18,`` · G3 ``ink: [60, 36, -10]`` · G4 ``inkScale: 0.8 }`` · V1 ``cx: 6.5 / 12,`` · V2 ``cy: 5.4 / 11,`` · V3 ``rx: 6.5 / 12,`` · V4 ``from: 0.55,`` · V5 ``dim: 0.2,`` · V6 ``ink: [6, -3, 12]`` · W1 ``corner: 0.9,`` · W2 ``radius: 3.6,`` · W3 ``band: 0.5,`` · W4 ``gain: 0.06,`` · W5 ``ink: [14, 8, -6]`` · H1 ``[[0.7, 0.32, 0.5],`` · H2 ``fade: 4.2,`` · H3 ``top: 0.64,`` · H4 ``gain: 1.05,`` · H5 ``ink: [30, 22, 4]`` · H6 ``dir: [0.8, 0.6]`` · R1 ``return r - x === 0.5 && r % 2 !== 0 ? r - 1 : r;`` · R2 ``  const r = Math.round(x);⏎`` · R3 ``const q = (x: number): number => Math.round(x * QUANT) / QUANT;`` · R4 ``Math.ceil(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT`` · R5 ``export const QUANT = 2 ** 16;`` · M1 ``shaft = (f & SHAFT_BIT) !== 0 && top[at] === 0,`` · M3 ``if (px === undefined || (px.data[(sy * px.w + sx) * 4 + 3] ?? NONE) > 0) {`` · M4 ``on = stand.has(i) ? 1 : 0;`` · M5 ``x < mx0 || y < my0 || x >= mx1 || y >= my1 ? 1 : 0;`` · S1 ``alpha: 6 / 32,`` · S2 ``ink: [214, 232, 255]`` · S3 ``keep: 2,`` · S4 ``const band = sky && j < tileH``
- `src/runtime/render/draw-list.ts`: M2 ``      stand.push(at);⏎``

## Decisions note: what to name (Law 12)
The HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged. One line each: value · where (file:line) · source (guide ruling or builder). At least:
- `GLOW`, `VIGNETTE`, `WASH`, `SHAFT`, `SKY` (every field), `BAYER` and `BAYER_N` 16, `QUANT` 2^16, `rint` half to even, the 0–255 clamp, `SHAFT_BIT` 1, `SKY_BIT` 2.
- `NONE` 0 and `SAME` 1 (typed-array read fallbacks: no value adds nothing, no scale keeps the pixel).
- The off-map mask value 1; `DrawList.stand` added only when non-empty.
- Anything else you keep or touch.

**QA's F3c-b kit r1 review: where each item lands (EA, for QA).**
| QA item | Lands in | How |
|---|---|---|
| Must-fix 1, phone cost unproven | F3c-b1 and F3c-b2 | F3c-b1 merges dark (Ruling 1, the line at the top). F3c-b2's merge waits on the phone tables: Red Magic and S21, plain and `?cap=60`, every Ruling 10 gate, at least 600 frames per row, with a look-pass split column (§ F3c-b2 scope). |
| Must-fix 2, a zoom rebuilds the tables | F3c-b2 | `FIT_TABLES_MAX` = 3, least recently used out (Law 13): going back to a zoom level never rebuilds; Ruling 14 restated with the real triggers; a `fit-change build ms` phone row (worst and count); a plant that breaks the bound or the reuse. F3c-b1's `sunTables` is the pure builder the cache keeps (Ruling 7). |
| Must-fix 3, `getImageData` allocates per frame | F3c-b2 | The split timer and the hitch counter (pulled forward from F4b) on the trial page and in the phone rows; the unchanged-frame skip with a test; the guide's no-reuse note (§ F3c-b2 scope). |
| Must-fix 4, the HUD | F3c-b2 | The HUD is drawn after the chain, ungraded; UX's on/off byte-identical HUD shot; plants U1 and U2. The code is trialled (EA r2 trial, `3a8e94a6`) and carried to F3c-b2. |
| (a) the s8c smoke stays in the kit push | F3c-b2 | Its colour test is needed only once the look draws the hero. F3c-b1 ships no smoke change (Ruling 12). |
| (b) the Q2a wording | F3c-b1 | Depends on and Ruling 5: the vignette is accepted off-centre as shipped (UX addendum point 1). |

## F3c-b2 scope (the next kit; not this step)
F3c-b2 puts the look into Test and exported games. Its kit will hold:
- **Driver wiring with the HUD split:** a `sun` option on `createDriver` (`SUN_DEFAULT` false; `SUN_READ` `{ willReadFrequently: true }`), the one-art-px-per-px art canvas one px larger than the view each way, read-back, mask, chain, write-back and one scaled draw; the `ui` band (`HUD_BAND`) drawn after the chain, ungraded, in Test and export (UX addendum point 2).
- **`FIT_TABLES_MAX` = 3 cache:** per-fit tables kept least recently used out (Law 13), so a return to a zoom level never rebuilds.
- **The unchanged-frame skip:** when a drawn frame's draw list (and fit and lights) equals the last graded frame's, skip the read and the grade and reuse the last graded image.
- **The split timer and the hitch counter:** look-pass time against frame wall time, and frames over 2× budget.
- **The `tools/play-stage/page.ts` switch** (`sun: true`).
- **Tests:** the driver's rebuild bound and the HUD byte-identity (the r2 trial's tests 6 and 7), plus the cache test and the skip test.
- **The phone trial page** at the gh-pages subpath `f3c-b/` (publishing needs the CEO's typed OK): Red Magic and S21 rows, plain and `?cap=60`, every Ruling 10 gate, at least 600 frames per row, with look-pass, fit-change and hitch columns. **F3c-b2's merge waits on these tables.**
- **The kit smoke and the s8c replacement** (the r2 Ruling 15: the grade lifts the hero's colour, so s8c's colour test is replaced in the kit push).
- **Ruling 14, restated with the real triggers:** the tables are built on boot, on a resize or rotate, and on the first visit to each zoom level beyond the cache; each build is a one-off outside per-frame Ruling 10, recorded on the phone as `fit-change build ms` (worst and count).
- **The no-reuse note:** the 2D canvas API has no way to read pixels into an existing buffer (`getImageData` always returns a new one, about 0.26 MB per graded frame at the 196 × 333 art view); the unchanged-frame skip is the 2D mitigation, and a GPU path is out of scope.

## Acceptance
- `npm ci && npm run green` exits 0 at **1346** or more, 0 failing; `tests/FLOOR`, `check:floor` and `check:diff` as Ruling 11; both shipped tests byte-identical to the kit's.
- Every counted file's blob equals the Files table; nothing outside it changed (besides `handback/`).
- `tsc -p tools/tsconfig.json`: only tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) TS7053; tools/maker/home.ts(194,266) TS7053, as on the base; `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean; `check:law` OK; `npm run deps` clean.
- `node --test tests/runtime/render/sun-gate.test.ts` prints `sky band off for gate run` and `U4 gate: 0 px off by more than 2`.
- `plants-f3c-b1.py`: 35/35; every earlier set as § How a planted bug is caught; tree clean after each.
- All 25 smokes solo at 390 and 360 with the base's results; F3c-a's kit smoke `SMOKE PASS` (Ruling 12).
- Rule 8 scan: `python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py <your base>` prints `rule-8 findings: 0`.
- Size: every file at or under its cap; total at or under 400 (400 is the hard gate).
- Drift: `python3 handoff/steps/tests/step-f3c-b1/drift.py` table in the hand-back (reported only).
- Hand-back paths: `python3 handoff/steps/tests/step-f3c-b1/handback-paths.py handback/step-f3c-b1` prints `handback paths: 0 hits`.
- `src/core/**`, `src/sim/**`, `src/project/**`, `src/rules/**`, `src/runtime/host/**`, `tools/**` (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `data/**`, `fixtures/**`, `docs/**` and every kit folder unchanged.

## Must NOT
No edits outside the Files list. Nothing in `src/core/**`, `src/sim/**` or `src/runtime/host/**`, and nothing under `tools/**`: no driver option, no page switch, no caller of the look (F3c-b2). No game rule anywhere (no HP, mana or cost). No stored field, no seed, no anchor, no per-asset value, no data id, no setting, switch or slider. No cast shadows, no placed objects, no per-chunk layer (F4b). Not `src/project/**`, `data/**`, `fixtures/**`, `docs/**`, any kit folder, any existing test or smoke, the root `package.json` or `package-lock.json`. No version bump, no migration, no dependency, no randomness or clock in the chain. No bare literal default (`?? 0`, `?? ""`, `|| 1`). Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- **F3c-b2**: everything in § F3c-b2 scope.
- **F4b**: placed props are skipped by shafts (UX Q2b: the mask follows what is drawn, so placed objects get it for free; F4b's card carries the line). Oak and house cast shadows and the per-chunk cast layer; keying shadow stamps by list identity; every earlier F4b carry (the F3c-a guide's list: the card-line-6 crop with an oak shadow over a house, DSK's image-asset shadow question, the maker's use of the stored `shadow`). The split timer and the hitch counter are no longer F4b carries: they move to F3c-b2.
- **The eight stale plant sets** (art1a, art1c2, art2-cleric-neck, art2-pack, art2b2-folk, art2b1-terrains, F1 look kit, art2-robe-family): they fail identically on the base and the trial; refresh them at F4b.
- **CN-030 rewording** (DSK): CN-030 is reworded in project-format r44 after this kit's lock. Nothing in this step depends on it.
- **The plan's D4 wording** for F3c-b (Open point 2).

## Open points for QA (EA)
None blocking the build. (1) The phone cost, the fit-change builds and the read-back allocation are F3c-b2's, gated there on phone tables (§ Decisions note, the QA table). (2) **Stale plan wording:** the plan still names D4 strengths for F3c-b; the PORT ruling replaces them; UX may fix it at the next plan revision. (3) The Bayer cell-0 speckle in the shafts' faint tail and the screen-fixed shafts are r6b-faithful.

## EA trial record
EA trialled this guide locally with `git am` on `96810856` (not on GitHub): trial commit `1d8a2f4ff972ffc5118304248e170ac8e31fb6db`, tree `cec4bb94155edd4daa9d987ec3b7d2d0a7ea4ae3`; 242 counted lines of 400 (400 is the hard gate), 136 of them the two shipped tests. Green 1346/1346; the gate: `U4 gate: 0 px off by more than 2, worst 2`; plants F3c-b1 35/35 and F3c-a 38/38, F3c-T3 21/21, F3c-T2 18/18, F3c-T 18/18, F3b 32/32, G1 38/38, F4a 26/26, ART2b4 30/30 (r1, cited), ART2b3 35/35 (r1, cited), ART2 terrain-look 27/27 (r1, cited), ART1e 40/40 (r1, cited), F3a 24/24, F2b 25/25, ART1d3 32/32 (r1, cited), ART1d2 30/30 (r1, cited), ART1d1 31/31 (r1, cited), ART1c1 34/34 (r1, cited), ART1b2 18/18 (r1, cited), ART1b1 38/38 (r1, cited), F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; the 25 smokes against the base: 23 of 25 match the base exactly in the sequential run; s6b-levels: trial ok=14 fail=2, base ok=16 fail=0; s8c-baseline-walk: trial ok=5 fail=3, base ok=8 fail=0; each rerun solo on trial and base the same number of times (`smokes-rerun.txt`). **Solo reruns, stated plainly:** s8c-baseline-walk passed 13 of 16 runs on the trial and 15 of 16 on the base; all three trial failures were one streak (runs 4–6, shop hero @390 finds no hero) and none came in the last ten. F3c-b1 adds no caller of the look, so no behaviour can differ; the lower trial rate is not separable from the base's own flake on 16 runs each, but it is recorded, not smoothed over. s6b-levels passed 2 of 2 on both; tsc as Acceptance; Rule 8 scan 0; no bare literal default on a changed line.
Art drift (F3b measure, before / after; reported, never fails):
| piece | dark outline share before / after | light before / after | distance from house before / after |
|---|---|---|---|
| cleric | 0.20 / 0.20 | -34.5 / -34.9 | 5.06 / 5.06 |
| villager | 0.72 / 0.72 | +8.9 / +10.0 | 2.01 / 2.01 |
| merchant | 0.58 / 0.58 | +20.4 / +22.6 | 2.56 / 2.56 |
| wolf | 0.84 / 0.84 | -32.1 / -32.6 | 2.52 / 2.52 |
The palette term (+1 when a piece has no off-palette colour) is held at its stored value: after the grade every pixel is off-palette, so it would say nothing.
house (reference, graded at its own place): dark 0.97 / 0.97, light +3.2 / +4.6

F3c-a's kit smoke on the trial (and on the base):
```text
ok   1 stamps drawn @390: 60 multiply draws, all small stamps, cam s 2
ok   2 one per pack unit @390: 6 pack units, 6 distinct stamp places
ok   3 stamped pixels darkened by the shade ink @390: 60 stamps checked, 3360 art pixels, wrong 0
ok   4 nothing else changed @390: bleed 0
ok   5 quiet @390: ok
ok   1 stamps drawn @360: 60 multiply draws, all small stamps, cam s 2
ok   2 one per pack unit @360: 6 pack units, 6 distinct stamp places
ok   3 stamped pixels darkened by the shade ink @360: 50 stamps checked, 2800 art pixels, wrong 0
ok   4 nothing else changed @360: bleed 0
ok   5 quiet @360: ok
SMOKE PASS
exit 0
```
```text
ok   1 stamps drawn @390: 60 multiply draws, all small stamps, cam s 2
ok   2 one per pack unit @390: 6 pack units, 6 distinct stamp places
ok   3 stamped pixels darkened by the shade ink @390: 60 stamps checked, 3360 art pixels, wrong 0
ok   4 nothing else changed @390: bleed 0
ok   5 quiet @390: ok
ok   1 stamps drawn @360: 60 multiply draws, all small stamps, cam s 2
ok   2 one per pack unit @360: 6 pack units, 6 distinct stamp places
ok   3 stamped pixels darkened by the shade ink @360: 50 stamps checked, 2800 art pixels, wrong 0
ok   4 nothing else changed @360: bleed 0
ok   5 quiet @360: ok
SMOKE PASS
exit 0
```

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines and the exit codes of typecheck, lint, deps, check:floor, check:diff, check:state and check:law, plus the message of every failing test if any), Gate (the two U4 log lines), Plants (each set's count line), Smoke (the 25 smokes with their ok counts at 390 and 360 against the base's, any solo reruns with both rates, and F3c-a's kit smoke), Drift (the table), tsc (the error lines), Rule 8 scan, Size (numstat against the caps), Blobs (each counted file's blob against the Files table), Decisions (Law 12, every default as listed above), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec, via Chief Of Staff):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-f3c-b1/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-f3c-b1/handback-paths.py handback/step-f3c-b1` prints `handback paths: 0 hits`.
