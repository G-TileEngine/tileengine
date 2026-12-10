# step-f3c-b1: the sunny look core (pure grade functions in `src/runtime/render/sun.ts`, the draw list's standing marks, the U4 gate; maker overhaul plan F3c, § (i))

The rebuild record for the F3c-b1 step (`step-f3c-b1`). This is plan row F3c-b, first half: the sunny look as **pure engine functions, merged dark**. A new `src/runtime/render/sun.ts` ports the r6b checkpoint's grade chain (sun glow, golden wash, vignette, dithered sun shafts with an "on top" mask taken from the draw list) plus the U3 sky band, and the U4 gate test measures it against the checkpoint's reference. Nothing calls the look: no driver option, no page switch, no stored field, no setting, no editor UI. Edits are ruled and small: `draw-list.ts` (the optional `stand` list of cmds that draw a standing object or unit), `types.ts` (the `stand` field on `DrawList`), `index.ts` (re-exports) and `canvas2d.ts` (the `getContext` options type only), plus the two shipped tests and `tests/FLOOR`. Nothing in `src/core` or `src/sim`, no game rule, no maker change (`tools/art-bake/**` untouched, `body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). Counted **242** (+238 −4) of 400. The next steps are F3c-b2 (the look in Test and exported games) and F3c-b2t (the phone trial page); **F3c-b1 has no phone page**, because it merges dark.

**Outcome.** Merged as PR #146 on 10 Dec 2026 at 17:33 London, after QA's review **OK TO MERGE, no must-fix**. Green on the merge: 1346 pass / 0 fail, `tests/FLOOR` **1346** (main's 1339 + 7). QA postmerge **PASS**.

Guide: `docs/maker/steps/step-f3c-b1.md` (EA kit r1, 2026-12-10), on the kit-push `9f9e70b4` and unchanged on the branch, at the merge and on main.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Kit-push and branch base | `9f9e70b44e43c713f886d2311dc2240bf4d56db7` (10 Dec 10:47:49, tree `17a8d2eb02038409ffc61e7c6a6f120f7e30012d`), `docs(handoff): step F3c-b1 sunny look core kit r1 + QA kit reviews`: the guide, the kit folder `handoff/steps/tests/step-f3c-b1/` (the verbatim `sun.test.ts` and `sun-gate.test.ts`, the plants, the smoke and `SHA256SUMS`), 44 docs and handoff files. It sat on `96810856` (the F3c-a postmerge docs, 10 Dec 04:32:17). Pushed by Chief Of Staff from a hashed push list; `verify-push` PASS at floor 1339 |
| Trial | EA trialled the step locally (not on GitHub). Trial commit `1d8a2f4f`, tree `cec4bb94155edd4daa9d987ec3b7d2d0a7ea4ae3`; 242 counted lines. The real code tree `b5d2a067` equals the trial on every counted path (`src`, `tests`, `tools`, `data`, `fixtures`, `scripts`, `package.json`); the kit docs differ, which is why the whole tree differs |
| Branch r1 | `step/step-f3c-b1-r1-chatA` from `9f9e70b4`, three commits, linear, fast-forward only, no force-push. Code head `6ed22399574c5eb48311a3bee50a42cffee9ea18` (10 Dec 16:27:27, tree `b5d2a06764eb4ddc6d5b81f3c7acb95ea1521166`, `feat(render): F3c-b1 sunny look core (sun.ts grade chain, stand marks, U4 gate)`); a thin hand-back `7d96146` (16:28:54); tip `851648792e7cf3483f7bf13836a75cb76aef106e` (16:36:38, tree `2f225074f506973d97c8e1b44d8e8f8df3326462`, `docs(handback): step-f3c-b1 r1 plant counts, smoke rows and Law 12 lines`; `HANDBACK.md` sha256 `a72e2995b14d7a8758bfa401c1f054933fa8f015bddc0a7e275cd68d3dd7f023`, 208 lines, plus `changed-files.txt` and `stat.txt`). The code head and the thin hand-back are authored `Grok Build <builder@tileengine.local>`; the tip is the noreply identity. Built in ChatA, one builder round, no rework |
| Chief Of Staff verify (read-only) | PASS before the PR: 8 Files-list paths only, all 8 blobs equal the guide's Files table; both shipped tests byte-identical to the kit; green on the code head and on the tip 1346 / 0; check:floor OK (1346/1346), check:diff 0; gate `U4 gate: 0 px off by more than 2, worst 2`; plants f3c-b1 35/35; 25 smokes at 390 and 360 all SMOKE PASS; F3c-a kit smoke SMOKE PASS; handback-paths 0 hits; `tools/art-bake` unchanged (`walk.ts` `1f4d06ee`, `body.ts` `4977e22c`) |
| QA review | `docs/qa/step-f3c-b1-r1-review.md` (sha256 `470869237dadc63dc8fa1b6a0afc4757f4f80b7e71c8da5c8ee0dba1c2ba7b6e`, 36 lines), pushed as `0e3957643b89954533b28fd36a16d6d60cec3d6f` (10 Dec 17:36:52, tree `98a178af220a006dea82214bae3cc5b6bfc4e102`, parent = the merge). Verdict **OK TO MERGE PR #146, no must-fix**; review note 1 asked whether a squash would settle the builder-identity drift |
| PR | #146 (https://github.com/G-TileEngine/tileengine/pull/146, title `Step F3c-b1 sunny look core (r1, chatA)`), created 10 Dec 17:17:16 London after GitHub's pull-request create call failed repeatedly between 17:09 and 17:12 (GraphQL "Something went wrong" and REST 500 with an empty body); no branch or content problem |
| Merge | merge commit `b1af29178a39d21823a989380b0047cd752e8e91`, 10 Dec 17:31:04 (PR merged 17:33:37). Tree `2f225074f506973d97c8e1b44d8e8f8df3326462` (the tree QA expected; equal to the tip tree). First parent `9f9e70b4`, second parent `85164879` (two parents: `--no-ff`; `merge-pr.sh` makes merge commits, not squashes, as for every earlier step). `verify-merge` **PASS**: on main, 2 parents, noreply, tree equals QA's merge-tree, the PR's src/tests/tools diff equals first parent to merge, 5/5 pins, green 1346 / 0, smoke 0 failed |
| Post-merge docs | `35337adf5c15dd03037979229f5e57bf8206b25a` (10 Dec 17:41:03) pushed the F3c-b2 and F3c-b2t kits (guides, the b2 kit folder, the s8c smoke replacement, QA kit reviews) on top of the QA review; the product is unchanged by it. QA postmerge **PASS** on `b1af2917`, `docs/qa/step-f3c-b1-postmerge.md` (sha256 `0b4f59d942b994ed7e90220d183d147571b996f724003cfe0f359ca909a39363`), pushed with this record and README row 66 |
| Tests | Main before the merge: 1339 (`9f9e70b4`). F3c-b1 adds 7 (`sun.test.ts` and `sun-gate.test.ts`, verbatim from the kit): 1339 + 7 = **1346 pass / 0 fail**. `tests/FLOOR` is **1346** |

## (b) Files

Counted: `git add -N . && git diff --numstat 9f9e70b4 -- . ':!handback/**' ':!package-lock.json'`.

| File | A/M | + / − | Landed (blob) |
|---|---|---|---|
| `src/runtime/canvas/canvas2d.ts` | M | +1 −1 | `cc2fc484d32103c11f14082210b8bfc980ba0726` |
| `src/runtime/render/draw-list.ts` | M | +6 −1 | `10b97900e9afc816c7b44bb3980772cb22e5bfec` |
| `src/runtime/render/index.ts` | M | +1 −0 | `4e9c23d748b608491dbc562de81ad9060b0f31ed` |
| `src/runtime/render/sun.ts` | A | +91 −0 | `e54ef842fd80ee98e5cea82b68adce0b39cab568` |
| `src/runtime/render/types.ts` | M | +2 −1 | `2e1c04bfc643cbb0f511675177cc6e4f9e634ba4` |
| `tests/FLOOR` | M | +1 −1 | `cd692fa07fb1d34658cf6e1abe405aae1501b3ab` (1346) |
| `tests/runtime/render/sun-gate.test.ts` | A | +82 −0 | `2b58738595bf671751e4fa7241d7d75284ae4ef8` |
| `tests/runtime/render/sun.test.ts` | A | +54 −0 | `39500c4499417933a37a6153c0dc0ca12afbcc1f` |

Total +238 −4 = **242** counted of 400. ("238" is the insertion count alone.)

## (c) Key code and git commands

- **The grade chain (`sun.ts`).** Constants `GLOW`, `VIGNETTE`, `WASH`, `SHAFT`, `SKY`, `BAYER`, `QUANT` (2^16) and `rint` (the output rounds half to even, then clamps to 0-255). `sunTables(w, h, tileW, tileH, sky)` builds, once per size, a multiplier field `m`, an additive field `o` and a flags byte per art pixel (`SHAFT_BIT` 1 = may take a shaft, `SKY_BIT` 2 = in the sky band); each field is rounded to 1/`QUANT` first, so the later maths is plain IEEE and gives the same bytes on every device. `sunTop(list, w, h, alpha, out, map)` is the "on top" mask from the frame's draw list: a pixel is 1 where a standing object or unit is the last base draw (and off the map), 0 under ground and above-unit tiles such as trees, so shafts land on grass and trees but not on houses or units. `sunApply(rgba, t, top)` grades one composed RGBA view in place: shafts only where the mask is 0, then the sky band, then the rounding.
- **Standing marks.** `draw-list.ts` records, in an optional `stand` list, the index of each cmd that draws a standing `object` or `unit`; the list is engine-internal and never stored. A draw list with no standing thing has no `stand` key.
- **The U4 gate (`sun-gate.test.ts`).** Runs the chain against the r6b reference and prints `sky band off for gate run` and `U4 gate: 0 px off by more than 2, worst 2`. The sky band is off for the gate run because the reference has none.
- **Merged dark.** Nothing imports `sun.ts` except `index.ts` and the two tests; the driver does not call it until F3c-b2.
- **Law 12.** Every default is a named constant; no bare literal `??` default.

From a worktree at the merge:

```
git diff --stat 9f9e70b44e43c713f886d2311dc2240bf4d56db7 b1af29178a39d21823a989380b0047cd752e8e91 -- . ':!handback/**'
git add -N . && git diff --numstat 9f9e70b44e43c713f886d2311dc2240bf4d56db7 -- . ':!handback/**' ':!package-lock.json'
```

## (d) What went wrong, in order, and the fix

1. **GitHub refused to create the PR.** `gh pr create` failed twice with a GraphQL error and the REST call returned HTTP 500 (then a misleading 422 `"base" wasn't supplied`), while the branch, the compare (ahead 3, behind 0) and GitHub's status page were all fine. No content cause was found; the PR (#146) was created later the same afternoon. Nothing was pushed or changed to work around it.
2. **A second builder's report of a separate push.** A message said a second build had pushed once to the same branch with "238 counted lines". Checked on the remote: the branch tip was still `85164879`, no other `step/*f3c-b1*` branch existed, and no GrokHeavy push was on GitHub. 238 is the insertion count; counted is +238 −4 = 242, which is the guide's trial figure. Three local EA trial commits had the same code tree as the builder's code head. Grok Build's tip was the build.
3. **Builder identity drift.** The code commit and the thin hand-back were authored `Grok Build <builder@tileengine.local>`, not the noreply identity (G2, F3c-T3 and F3c-a were noreply). QA noted that a squash would settle it. `merge-pr.sh` makes a merge commit, so the two commits stay on the second parent; QA accepted the drift, no edit required.
4. **Stale G2 wording left in the locked kit.** The F3c-b1 guide and PUSH-LIST say the floor is re-summed by "whichever merges second" with G2. G2 had already merged (PR #144, inside the 1339); 1339 + 7 = 1346 is correct. The locked kit files were not edited.

## (e) Do it right first time

- Count a step's size as insertions plus deletions (numstat), and say so; a figure that is only the insertions looks like a different build.
- When the PR-create call fails with no cause, check the branch, the compare and the status page once, then retry; do not change the branch or the PR body to chase an error.
- `merge-pr.sh` makes a merge commit. A note that expects a squash to settle commit authors will be wrong; say in the note whether the drift is accepted.
- A builder should set the noreply identity before the first commit, not only on the last.

## QA non-blockers carried forward

- Builder identity on `6ed22399` and `7d96146` (accepted drift, above).
- The stale "whichever merges second" floor wording in the F3c-b1 kit; the F3c-b2 kit's guide and PUSH-LIST carry the same G2 wording and their base paragraph still names `9f9e70b4` as main.
- F4b: placed props skipped by shafts (the mask follows what is drawn); oak and house cast shadows; the eight stale plant sets.

## (f) Rebuild check

From a worktree at `b1af2917`:

```
npm ci && npm run green
# 1346 pass / 0 fail
# check:floor OK (pass 1346, floor 1346)
# check:diff findings: 0
# U4 gate: 0 px off by more than 2, worst 2
python3 handoff/steps/tests/step-f3c-b1/plants-f3c-b1.py
# 35/35 caught
# 25 smokes at 390 and 360: SMOKE PASS
# F3c-a kit smoke: SMOKE PASS
git diff --numstat 9f9e70b44e43c713f886d2311dc2240bf4d56db7 -- . ':!handback/**' ':!package-lock.json'
# 238 + 4 = 242 counted
```

## Blob check

Each file must have exactly this git blob id at `b1af2917`.

| File | git blob id | lines |
|---|---|---|
| `src/runtime/canvas/canvas2d.ts` | `cc2fc484d32103c11f14082210b8bfc980ba0726` | 151 |
| `src/runtime/render/draw-list.ts` | `10b97900e9afc816c7b44bb3980772cb22e5bfec` | 92 |
| `src/runtime/render/index.ts` | `4e9c23d748b608491dbc562de81ad9060b0f31ed` | 22 |
| `src/runtime/render/sun.ts` | `e54ef842fd80ee98e5cea82b68adce0b39cab568` | 91 |
| `src/runtime/render/types.ts` | `2e1c04bfc643cbb0f511675177cc6e4f9e634ba4` | 40 |
| `tests/FLOOR` | `cd692fa07fb1d34658cf6e1abe405aae1501b3ab` | 1 |
| `tests/runtime/render/sun-gate.test.ts` | `2b58738595bf671751e4fa7241d7d75284ae4ef8` | 82 |
| `tests/runtime/render/sun.test.ts` | `39500c4499417933a37a6153c0dc0ca12afbcc1f` | 54 |

## Appendix: the exact diff of the counted paths (branch base `9f9e70b4` → merge `b1af2917`)

New files appear in full as added lines.

```diff
diff --git a/src/runtime/canvas/canvas2d.ts b/src/runtime/canvas/canvas2d.ts
index 5267baf..cc2fc48 100644
--- a/src/runtime/canvas/canvas2d.ts
+++ b/src/runtime/canvas/canvas2d.ts
@@ -6,7 +6,7 @@ export type Ctx2D = {
   fillRect(x: number, y: number, w: number, h: number): void; translate(x: number, y: number): void; scale(x: number, y: number): void; fill?(): void;
   drawImage(img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): void; createImageData?(w: number, h: number): { data: Uint8ClampedArray }; putImageData?(data: { data: Uint8ClampedArray }, x: number, y: number): void; getImageData?(x: number, y: number, w: number, h: number): { data: Uint8ClampedArray };
 };
-export type CanvasLike = { width: number; height: number; getContext(id: "2d"): Ctx2D | null; addEventListener?(type: string, fn: () => void): void; removeEventListener?(type: string, fn: () => void): void };
+export type CanvasLike = { width: number; height: number; getContext(id: "2d", opts?: { readonly willReadFrequently?: boolean }): Ctx2D | null; addEventListener?(type: string, fn: () => void): void; removeEventListener?(type: string, fn: () => void): void };
 export type Canvas2DOptions = { readonly images: (id: string) => object | undefined; readonly makeCanvas: (w: number, h: number) => CanvasLike; readonly buildsPerFrame?: number; readonly budgetBytes?: number; readonly pixels?: (id: string) => Pixels | undefined };
 export type Canvas2D = Renderer & { world(scene: RenderScene, rev: number): void; lights(plan: LightPlan, fit: Fit, cam: Cam): void; frame(id: string, frame: number, fw: number, fh: number): Pixels | undefined; busy(): boolean; dispose(): void; readonly stats: { builds: number; bytes: number; lost: boolean; missing: boolean; capped: boolean; lightBuilds: number } };
 type Entry = { id: string; canvas: CanvasLike; sig: string; img: object | undefined; frame: number; bytes: number; stale: boolean };
diff --git a/src/runtime/render/draw-list.ts b/src/runtime/render/draw-list.ts
index b2934b4..10b9790 100644
--- a/src/runtime/render/draw-list.ts
+++ b/src/runtime/render/draw-list.ts
@@ -66,11 +66,16 @@ export function buildDrawList(scene: RenderScene, fit: Fit, cam: Cam, tMs: numbe
   specks("fxGround", false);
   const order = scene.standing.map((st, i) => ({ st, i, foot: footAt(st.c, st.r, scene.tileW, scene.tileH, st.dx ?? 0, st.dy ?? 0) })).sort((a, b) => a.foot.y - b.foot.y || a.st.c - b.st.c || rank(a.st) - rank(b.st) || (a.st.z ?? 0) - (b.st.z ?? 0) || a.i - b.i);
   const from = cmds.length;
+  const stand: number[] = [];
   for (const { st, foot } of order) {
     const mot = st.motion, sq = st.squash === true && st.sheet.fh > 2, sheet = sq ? { ...st.sheet, id: `${st.sheet.id}~sq${st.frame ?? 0}~${st.sheet.fw}x${st.sheet.fh}`, fw: st.sheet.fw + 2, fh: st.sheet.fh - 2, columns: 1 } : mot === undefined ? st.sheet : { ...st.sheet, id: `${st.sheet.id}~m0~${mot.key}`, columns: mot.n };
     const mark = anchorPx(sheet);
     const off = instanceOffset(st.clip, stepMs, scene.mapSeed, st.key === undefined ? st.sheet.id : `${st.sheet.id}#${st.key}`, st.key === undefined ? st.c : 0, st.key === undefined ? st.r : 0) - (st.lagMs ?? 0);
+    const at = cmds.length;
     push("base", sheet, () => (mot !== undefined ? motionAt(mot.parts, tMs, st.c * scene.tileW + (st.dx ?? 0), hash32(scene.mapSeed, st.sheet.id, st.c, st.r)) : st.clip ? frameAt(st.clip, tMs, stepMs, off) : { frame: st.frame ?? 0, nextMs: Infinity }), foot.x - mark.x + (st.ox ?? 0), foot.y - mark.y + (st.oy ?? 0), st.op ?? "normal", st.flipX === true, st.kind === "fxFront" && st.faceSwap !== true && st.sceneLit !== true, mot !== undefined ? undefined : st.look, st.scale);
+    if (cmds.length > at && (st.kind === "object" || st.kind === "unit")) {
+      stand.push(at);
+    }
   }
   for (let i = from; i < cmds.length; i += 1) {
     const a = cmds[i]; if (a?.selfLit !== true) continue;
@@ -83,5 +88,5 @@ export function buildDrawList(scene: RenderScene, fit: Fit, cam: Cam, tMs: numbe
   for (const band of ["wash", "fxAir", "glow", "flash", "ui"] as const) { paint(scene.overlays.filter((o) => o.band === band)); if (band !== "ui") specks(band, true); }
   let draws = 0; for (const c of cmds) draws += c.rects === undefined ? 1 : c.rects.length / 4;
   for (let i = cmds.length - 1; i >= 0 && draws > FX_BUDGET.frame; i -= 1) { const c = cmds[i]; if (c?.rects === undefined) continue; const n = c.rects.length / 4, drop = Math.min(n, draws - FX_BUDGET.frame); draws -= drop; if (drop === n) cmds.splice(i, 1); else cmds[i] = { ...c, rects: c.rects.slice(0, (n - drop) * 4) }; }
-  return { cmds, dueMs };
+  return stand.length > 0 ? { cmds, dueMs, stand } : { cmds, dueMs };
 }
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 92a98fd..4e9c23d 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -19,3 +19,4 @@ export { FX_LIGHT, HIT_WHITE, brightPixels, cuesSuppressed, hitWhiteArg, hitWhit
 export { FX_BUDGET, FX_GROUND_ORDER, PARTICLES, capCounts, particleAt, particleRead, type Dot, type ParticleRead } from "./fx-particles.ts";
 export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag } from "./fx-look.ts";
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
@@ -26,7 +26,8 @@ export type SceneDot = { readonly band: Exclude<Band, "base" | "ui">; readonly x
 /** A map background picture. `depth` 1 scrolls with the map; 0 stays on screen. Drawn at native size, never scaled. */
 export type Backdrop = { readonly sheet: Sheet; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" };
 export type RenderScene = { readonly cols: number; readonly rows: number; readonly tileW: number; readonly tileH: number; readonly mapSeed: number; readonly ground: readonly TileLayer[]; readonly above: readonly TileLayer[]; readonly standing: readonly Standing[]; readonly overlays: readonly Overlay[]; readonly dots?: readonly SceneDot[]; readonly dueMs?: number; readonly backdrop?: readonly Backdrop[] };
-export type DrawList = { readonly cmds: readonly DrawCmd[]; readonly dueMs: number };
+/** `stand` (F3c-b) lists the cmds that draw a standing object or unit, for the sun shafts' "on top" mask; engine-internal, never stored. */
+export type DrawList = { readonly cmds: readonly DrawCmd[]; readonly dueMs: number; readonly stand?: readonly number[] };
 /** The draw adapter (ARCH §12.4). Canvas2D (step 28) and WebGL2 (later) implement it; the test backend lives in tests/. */
 export interface Renderer {
   beginFrame(fit: Fit, clear: string): void;
diff --git a/tests/FLOOR b/tests/FLOOR
index 97dc468..cd692fa 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1339
+1346
diff --git a/tests/runtime/render/sun-gate.test.ts b/tests/runtime/render/sun-gate.test.ts
new file mode 100644
index 0000000..2b58738
--- /dev/null
+++ b/tests/runtime/render/sun-gate.test.ts
@@ -0,0 +1,82 @@
+import assert from "node:assert/strict";
+import { createHash } from "node:crypto";
+import { readFileSync } from "node:fs";
+import { test } from "node:test";
+import { inflateSync } from "node:zlib";
+import { buildDrawList, sunApply, sunTables, sunTop, type DrawCmd, type Pixels, type RenderScene, type Standing } from "../../../src/runtime/render/index.ts";
+
+/** U4 look gate (F3c-b): r6b before its grade, through the engine's chain and draw-list mask, against the r6b checkpoint at 1x. The refs are the kit's copies of the art1a styles-code r6b files (sums in the kit). */
+const REF = "handoff/steps/tests/step-f3c-b1/ref/";
+const TILE = 48;
+/** Pinned sha256 of the chain's RGBA output on the gate view: any change to a constant, a rounding step or the mask moves it. */
+const DIGEST = "44b4478165bb59d6a388ba997e89f7ecf7044f96d63333e3d7e3d95352bff235";
+type Sprite = { readonly name: string; readonly kind: string; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly placed: readonly [number, number]; readonly prop: boolean };
+
+function png(path: string): Pixels {
+  const buf = readFileSync(path), idat: Buffer[] = [];
+  let w = 0, h = 0, n = 0;
+  for (let p = 8; p < buf.length; p += buf.readUInt32BE(p) + 12) {
+    const type = buf.toString("latin1", p + 4, p + 8), body = buf.subarray(p + 8, p + 8 + buf.readUInt32BE(p));
+    if (type === "IHDR") {
+      w = body.readUInt32BE(0);
+      h = body.readUInt32BE(4);
+      n = body[9] === 6 ? 4 : 3;
+    }
+    if (type === "IDAT") {
+      idat.push(body);
+    }
+  }
+  const raw = inflateSync(Buffer.concat(idat)), row = w * n, px = new Uint8Array(row * h), data = new Uint8ClampedArray(w * h * 4);
+  for (let y = 0; y < h; y += 1) {
+    const f = raw[y * (row + 1)];
+    for (let x = 0; x < row; x += 1) {
+      const a = x >= n ? (px[y * row + x - n] ?? 0) : 0, b = y > 0 ? (px[(y - 1) * row + x] ?? 0) : 0, c = x >= n && y > 0 ? (px[(y - 1) * row + x - n] ?? 0) : 0, v = raw[y * (row + 1) + 1 + x] ?? 0;
+      const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c), paeth = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
+      px[y * row + x] = (v + ([0, a, b, (a + b) >> 1, paeth][f ?? 0] ?? 0)) & 255;
+    }
+  }
+  for (let i = 0; i < w * h; i += 1) data.set(n === 4 ? px.subarray(i * 4, i * 4 + 4) : [...px.subarray(i * 3, i * 3 + 3), 255], i * 4);
+  return { w, h, data };
+}
+
+function gateView(dropMask = false): { readonly out: Uint8ClampedArray; readonly stand: number } {
+  const sprites = (JSON.parse(readFileSync(`${REF}b-r6b-sprites/manifest.json`, "utf8")) as { sprites: Sprite[] }).sprites, pics = new Map<string, Pixels>();
+  for (const s of sprites) pics.set(s.name, png(`${REF}b-r6b-sprites/${s.file}`));
+  const base = png(`${REF}b-r6b-sprites/ref-r6b-48px-nograde.png`), w = base.w, h = base.h;
+  const standing: Standing[] = sprites.filter((s) => s.kind !== "tree").map((s) => ({ kind: s.prop ? "object" : "unit", sheet: { id: s.name, columns: 1, fw: s.w, fh: s.h, anchor: { x: s.foot[0], y: s.foot[1], units: "px" } }, c: 0, r: 0, dx: s.placed[0] - TILE / 2, dy: s.placed[1] - TILE }));
+  const scene: RenderScene = { cols: w / TILE, rows: h / TILE, tileW: TILE, tileH: TILE, mapSeed: 0, ground: [], above: [], standing, overlays: [] };
+  const fit = { s: 1, devW: w, devH: h, artW: w, artH: h, padX: 0, padY: 0, tilesW: w / TILE, tilesH: h / TILE };
+  /** Trees enter as the engine draws them: above-unit tile draws after every standing thing (the order r6b's own mask gives, 0 px apart). */
+  const trees: DrawCmd[] = sprites.filter((s) => s.kind === "tree").map((s) => ({ band: "base", sheet: s.name, sx: 0, sy: 0, sw: s.w, sh: s.h, dx: s.placed[0] - s.foot[0], dy: s.placed[1] - s.foot[1], dw: s.w, dh: s.h, op: "normal", flipX: false }));
+  const list = buildDrawList(scene, fit, { x: 0, y: 0, devX: 0, devY: 0 }, 0, 100), top = new Uint8Array(w * h), cmds = [...list.cmds, ...trees];
+  console.log("sky band off for gate run");
+  if (!dropMask) {
+    sunTop({ ...list, cmds }, w, h, (id) => pics.get(id), top, [0, 0, w, h]);
+  }
+  const out = new Uint8ClampedArray(base.data);
+  sunApply(out, sunTables(w, h, TILE, TILE, false), top);
+  return { out, stand: list.stand?.length ?? NaN };
+}
+
+test("U4: r6b through the chain is within 2 levels of the r6b checkpoint, 0 px off by more than 2 at 1x (sky band off for the gate run)", () => {
+  const want = png(`${REF}b-r6b/b-r6b-48px-1x.png`), { out, stand } = gateView();
+  let off = 0, worst = 0;
+  for (let i = 0; i < want.w * want.h; i += 1) {
+    let d = 0;
+    for (let k = 0; k < 3; k += 1) d = Math.max(d, Math.abs((out[i * 4 + k] ?? 0) - (want.data[i * 4 + k] ?? 0)));
+    off += d > 2 ? 1 : 0;
+    worst = Math.max(worst, d);
+  }
+  assert.equal(stand, 18, "every house, prop and unit is a standing draw");
+  console.log(`U4 gate: ${off} px off by more than 2, worst ${worst}`);
+  assert.equal(off, 0);
+  assert.ok(worst <= 2, `worst ${worst}`);
+  assert.equal(createHash("sha256").update(out).digest("hex"), DIGEST);
+});
+
+test("U4: without the on-top mask, shafts land on a house and the gate fails", () => {
+  const want = png(`${REF}b-r6b/b-r6b-48px-1x.png`), { out } = gateView(true);
+  let off = 0;
+  for (let i = 0; i < want.data.length; i += 1) off += i % 4 !== 3 && Math.abs((out[i] ?? 0) - (want.data[i] ?? 0)) > 2 ? 1 : 0;
+  assert.ok(off > 1000, `${off} channel values off`);
+});
diff --git a/tests/runtime/render/sun.test.ts b/tests/runtime/render/sun.test.ts
new file mode 100644
index 0000000..39500c4
--- /dev/null
+++ b/tests/runtime/render/sun.test.ts
@@ -0,0 +1,54 @@
+import assert from "node:assert/strict";
+import { test } from "node:test";
+import { BAYER, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type DrawCmd, type SunTables } from "../../../src/runtime/render/index.ts";
+
+test("F3c-b: every constant of the r6b chain is named, with its r6b value (Law 12)", () => {
+  assert.deepEqual(GLOW, { radius: 3.2, gain: 0.18, ink: [60, 36, -10], inkScale: 0.8 });
+  assert.deepEqual(VIGNETTE, { cx: 6.5 / 12, cy: 5.4 / 11, rx: 6.5 / 12, ry: 6 / 11, from: 0.55, to: 1.15, dim: 0.2, ink: [6, -3, 12] });
+  assert.deepEqual(WASH, { corner: 0.9, sx: 0.8, sy: 1.05, radius: 3.6, band: 0.5, bandAt: 0.6, bandWidth: 1.5, fade: 6.5, gain: 0.06, ink: [14, 8, -6] });
+  assert.deepEqual(SHAFT, { dir: [0.8, 0.6], bands: [[0.7, 0.32, 0.5], [2.6, 0.42, 0.42], [4.3, 0.26, 0.3]], fade: 4.2, top: 0.64, gain: 1.05, ink: [30, 22, 4] });
+  assert.deepEqual([SKY, BAYER, QUANT], [{ steps: 8, keep: 2, alpha: 6 / 32, ink: [214, 232, 255] }, [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], 65536]);
+});
+
+test("F3c-b: the output rounds half to even, then clamps", () => {
+  assert.deepEqual([0.5, 1.5, 2.5, 3.5, 4.5, 2.4999].map(rint), [0, 2, 2, 4, 4, 2]);
+  const t: SunTables = { w: 4, h: 1, m: Float64Array.from([1, 1, 2, 1]), o: Float64Array.from([0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0, 0, 0, -9, -9, -9]), flags: new Uint8Array(4) };
+  const px = Uint8ClampedArray.from([2, 3, 4, 9, 2, 3, 4, 9, 200, 1, 0, 9, 3, 4, 5, 9]);
+  sunApply(px, t, new Uint8Array(4));
+  assert.deepEqual([...px], [2, 4, 4, 9, 2, 4, 4, 9, 255, 2, 0, 9, 0, 0, 0, 9]);
+});
+
+test("F3c-b: glow and wash sit at the view's top-left and the vignette scales with the view, whatever its size", () => {
+  const wide = sunTables(384, 160, 32, 32, false), tall = sunTables(160, 384, 32, 32, false);
+  assert.equal(wide.m[0], tall.m[0]);
+  assert.deepEqual([...wide.o.subarray(0, 3)], [...tall.o.subarray(0, 3)]);
+  const mid = (t: SunTables): number => t.m[Math.round(VIGNETTE.cy * t.h) * t.w + Math.round(VIGNETTE.cx * t.w)] ?? 0;
+  const far = (t: SunTables): number => t.m[t.w * t.h - 1] ?? 0;
+  assert.ok(far(wide) < mid(wide) && far(tall) < mid(tall), "the far corner is dimmed by the vignette");
+});
+
+test("F3c-b: the sky band is one tile tall, 8 steps of 16 - 2k Bayer sixteenths at 6/32, and off for the gate run", () => {
+  const on = sunTables(64, 64, 32, 32, true), off = sunTables(64, 64, 32, 32, false), rows: number[] = [];
+  for (let j = 0; j < 64; j += 4) rows.push(on.flags.subarray(j * 64, (j + 4) * 64).reduce((n, f) => n + (f >> 1), 0));
+  assert.deepEqual(rows, [256, 224, 192, 160, 128, 96, 64, 32, 0, 0, 0, 0, 0, 0, 0, 0]);
+  assert.equal(off.flags.reduce((n, f) => n + (f >> 1), 0), 0);
+  const t: SunTables = { w: 1, h: 1, m: Float64Array.from([1]), o: new Float64Array(3), flags: Uint8Array.from([2]) }, px = Uint8ClampedArray.from([0, 0, 0, 255]);
+  sunApply(px, t, new Uint8Array(1));
+  assert.deepEqual([...px], [40, 44, 48, 255]);
+});
+
+test("F3c-b: the on-top mask comes from this frame's draw list, so a walking unit never takes a shaft stripe", () => {
+  const w = 96, h = 64, t = sunTables(w, h, 32, 32, false), alpha = { w: 8, h: 8, data: new Uint8ClampedArray(256).fill(255) };
+  const draw = (dx: number): DrawCmd => ({ band: "base", sheet: "u", sx: 0, sy: 0, sw: 8, sh: 8, dx, dy: 40, dw: 8, dh: 8, op: "normal", flipX: false });
+  for (const dx of [10, 13, 17, 20]) {
+    const top = new Uint8Array(w * h), lit = new Uint8ClampedArray(w * h * 4).fill(100), bare = new Uint8ClampedArray(lit), none = { ...t, flags: t.flags.map((f) => f & 2) };
+    sunTop({ cmds: [draw(0), draw(dx), draw(20)], dueMs: Infinity, stand: [1] }, w, h, () => alpha, top, [0, 0, 90, h]);
+    sunApply(lit, t, top);
+    sunApply(bare, none, top);
+    for (let y = 40; y < 48; y += 1) {
+      for (let x = dx; x < Math.min(dx + 8, 20); x += 1) assert.equal(lit[(y * w + x) * 4], bare[(y * w + x) * 4] ?? -1, `unit px ${x},${y} at ${dx} took a shaft`);
+    }
+    assert.equal(top.reduce((n, v) => n + v, 0), 64 - Math.max(0, dx + 8 - 20) * 8 + 6 * h, "a tree drawn after the unit clears its pixels; the 6 columns off the map count as on top");
+  }
+  assert.ok(t.flags.some((f) => (f & 1) === 1), "the view has shaft cells to dodge");
+});
```
