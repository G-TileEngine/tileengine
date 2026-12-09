# step-f3c-t3: the Sunny-pass trial, round 3 (faster redraw: warm-up, one bounded scratch, a tighter shade loop; maker overhaul plan F3c, § (i))

Step id: step-f3c-t3          Revision: r1 (EA kit, 2026-12-09)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`7ea0992c5aa2eecec811868e54a4257fe7eb67ca`** (tree `462785b05aed0510c636128dbb9eee9b1dff71f6`; it holds the merged F3c-T2 trial `tools/f3c-trial/`, G1's `check:floor` and `check:diff`, and QA's F3c-T2 phone-tables read), plus CoS's docs-and-handoff-only kit push of this guide and the kit folder. `git diff 7ea0992c <kit-push> -- src tests tools scripts data fixtures` is empty. Green on the base is **1326 pass, 0 fail**, and `tests/FLOOR` is 1326.
Branch: step/step-f3c-t3-r1-chatA, from the kit-push commit. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-t3-r1-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-f3c-t3/r1/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).
Re-base note (for CoS): if main moves before the go-line, see Ruling 9 (the floor re-sum). With docs-only commits, only the base sha above and the doc hashes in Depends on change; the code, the trial's blobs (except `tests/FLOOR` under Ruling 9) and every number here stay.
Depends on (cited by sha, read only; builders never edit `docs/**`):
- QA's F3c-T2 phone-tables read, `docs/qa/step-f3c-t2-phone-tables.md` (sha256 `792d4a9a51588722caf3ef67275ab6bd07416300f7f284e38fea1a36bd89bf47`): **L5 and L9** (worst chunk rebuild ≤ 4 ms: Red Magic 14.1, then 11.5, then 6.1 ms, FAIL; S21 2.8 and 3.0 ms, PASS), **L18** (Red Magic C place p99 9.0, max 15.8), **L24** (the Red Magic figure falls on each run, the sign of a cold first rebuild), L10–L14 (every other gate passed: C p95 ≤ 5.7 ms, dropped ≤ 2 of 599, layerMB 6.7 and 6.9, no context loss, every row 600 frames or more), L30 (the CEO's choice: change the gate or a faster rebuild).
- The F3c-T2 record, `docs/rebuild/step-f3c-t2.md` (sha256 `f0d4e0682c6f5b0bea8cf5ab7d08a30f68626e929c581e0273e86cbcb1c1ca7b`), and the F3c-T2 guide, `docs/maker/steps/step-f3c-t2.md` (sha256 `db605bc5bcb844afe332bdbfd7ea4c5dc86b929ecc6b45340e8b57f7617ca391`): its Rulings and Decisions still hold except where this guide changes them.
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `981b6874e809277842ad3e6d5502edf99bd1740dd3e4a3ad57976ff13f238b18`): § (i) (method C, the trial, its metrics and thresholds).
- CEO ruling in QA's chat, 9 Dec 2026 17:52 London: "Okay faster redraw". The 4 ms gate stays on both phones.
- BUILD_GUIDE.md (sha256 `96efb77bbb4d62468f44ba0ef3aa41c215b4919926e620432b101169afa2f3f4`): Law 12 (no silent defaults), Law 13 (bounded memory), Rule 8 (one statement per line), § 6 (`tests/FLOOR`).
Read first: `tools/f3c-trial/sun.ts` (`shade`, `box`, `inside`, `boxOf`, `dirtyRects`, `meets`, `alpha8`, `INK`), `tools/f3c-trial/page.ts` (`buildChunk`, `touch`, `view`, `boot`), `tools/f3c-trial/world.ts` (`casterOf`), `tools/f3c-trial/table.ts`, `tests/tools/f3c-t2.test.ts`, the phone-tables read, then this guide in full.
Kit: `handoff/steps/tests/step-f3c-t3/` (4 files plus `SHA256SUMS`, sha256 `35cb3022363578fc364697e0e13418e0e862e27791acba002faaa5c8b7ff83a2`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/tools/f3c-t3.test.ts` (new) verbatim to the same path in the repo; the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Make C's placement redraw fast enough for the Red Magic's 4 ms gate without changing a single pixel. Three changes, all in the trial page's redraw path: (1) a warm-up redraw per caster kind when C's layers are made, so the first real placement does not pay to compile the shade path; (2) one reused scratch image, at most one 512 px chunk, instead of a fresh raster and `ImageData` per placement; (3) a tighter shade loop that skips casters whose pixel box misses the rect and works each row's edge crossings out once, with output byte-identical to T2's `shade()`. The table adds one line that splits C's first (cold) rebuild from the worst of the rest (warm). Only `tools/f3c-trial/` and its tests change, plus `tests/FLOOR`. No `src/` change, no maker change, nothing stored, no game rule, no time-slicing.

## Rulings
1. **Scope.** Counted: the new `tools/f3c-trial/rebuild.ts`, `page.ts`, `table.ts`, `world.ts`, the new `tests/tools/f3c-t3.test.ts` and `tests/FLOOR`. `tools/f3c-trial/sun.ts` and `build.ts` are **unchanged**: `shade()` stays the T2 reference (the boot build of C's nine chunks, A's per-frame layer and the unit stamps still call it, and the test compares against it). Nothing in `src/**` (nothing game-specific in `src/core` or `src/sim`; the trial imports engine code, never the other way), `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `tools/export/**`, `data/**`, `fixtures/**` or `docs/**`.
2. **Warm-up at link creation.** In the trial, C's link is made at C's `boot()`: after the nine chunks are built and before the first measured placement, `warm()` runs the real redraw path (`redo` → `redraw` → `shadeInto` → `putImageData`) once per caster kind (`kindsOf`: the first object of each asset id; the demo has three, house-red, oak-400 and oak-417) on a `WARM_PX` 8 × 8 rect centred on that caster's padded box (`warmRects`, clipped to the map). It redraws pixels the chunks already hold, so the picture does not change; it does not count in `layerBuilds` (C's layerBuilds stays 32 on the default run, as in T2).
3. **One bounded scratch per link (Law 13).** `page.ts` makes one `scratch = new ImageData(CHUNK_PX, CHUNK_PX)` (512 × 512 × 4 bytes = **1 MiB**) and every redraw writes into it at its own pitch, then puts its top-left `w × h` with `putImageData(scratch, dx, dy, 0, 0, w, h)`. A dirty rect is always clipped to one chunk (`dirtyRects`), so no redraw can be larger; `redraw` refuses a rect over the plate with `f3c-trial: a <w> x <h> redraw is over the 512 x 512 scratch` rather than draw it. **Why this is bounded and T2 r1's `bufs` was not:** `bufs` held one full-chunk buffer per chunk (nine, about 9.1 MiB, growing with the map); the scratch is one buffer per link, its size fixed by the chunk size, not by the map, the object count or the number of placements, and it holds no state between redraws (every redraw clears its own rows first). C's memory is then layerMB 6.8 + 1.0 scratch = 7.8 MiB, inside the plan's 8 MiB.
4. **The tighter shade loop.** `shadeInto(casters, x0, y0, w, h, into, pitch)` gives exactly the bytes `shade(casters, x0, y0, w, h)` gives, written at row pitch `pitch`. It (a) computes each shape's pixel box once (`pixelBox`: the same floor and ceil numbers as `sun.ts` `box()`, without its mapped point list) and skips a shape whose box misses the rect; (b) for a polygon, works out the edge crossings once per row (the same half-open `(yi > ly) !== (yj > ly)` rule and the same crossing x as `inside()`), then counts crossings left of each pixel centre; (c) for an ellipse, works the y term out once per row; (d) keeps the per-pixel float expressions of `shade()` (pixel centres at +0.5, divided by `k`) and its max-alpha merge, with integer typed-array writes. `world.ts` `casterOf` reads each asset's `k` and shapes from the manifest once (`kinds`, one entry per asset id) instead of on every call. The shipped test proves byte identity on the trial frames: all nine chunks, the ten placements' dirty rects in order, the ten units' contact dots, a mixed set (contact alpha first, then a cast ellipse and polygon at k 1.5), pixel centres exactly on an ellipse edge and polygon corners on a row centre, a pitch-equal plate and a far rect.
5. **Cold and warm in the table (Ruling 4 of the brief).** The memory rows keep every column, and `chunkRebuildMs` stays the worst whole placement update of all ten (the gate figure). After the memory rows the table prints one line per variant that placed: `C rebuild: cold <ms> ms (first placement), worst warm <ms> ms (the rest); chunkRebuildMs is the worst of all (F3c-T3)`. `coldMs` is the first placement's update; `warmMs` is the worst of placements 2–10. The header and readout say `F3c-T3`.
6. **No time-slicing.** A rebuild is never split across frames. If a phone still misses 4 ms after this step, EA proposes time-slicing to the CEO as a separate step.
7. **Variants and conditions.** Unchanged from F3c-T2: the default plan is 0 then C; `?variants=` names any of 0, A and C; 600-frame conditions with the 30 s cap; dropped frames against the measured panel interval.
8. **The phone run (for CoS and the CEO, not a builder gate).** The same build (`node tools/f3c-trial/build.ts`), published to a new gh-pages subpath **`f3c-t3/`** beside `f3c-t/` and `f3c-t2/`, after QA's OK and the CEO's OK. Four runs: Red Magic 9 Pro and S21 Ultra, each plain and once with `?cap=60`. Phone gates (QA reads them against the pasted tables): **worst chunk rebuild (`chunkRebuildMs`, cold included) ≤ 4 ms on both phones**, and C no worse than F3c-T2's limits: p95 ≤ 8.3 ms, dropped ≤ 1%, layerMB ≤ 8 MiB, no context loss; every row at 600 frames or more with no cap flag. The cold/warm line is read alongside, not a separate gate.
9. **Floor and the re-sum rule.** `tests/FLOOR` is a counted one-line edit: **the `ℹ pass` count of your base plus 3** (this kit's 3 new tests). On `7ea0992c` that is 1326 + 3 = **1329**. If other steps merge to main before your go-line, re-sum from your base: G2 (docs) adds 3 and F3c-a (PR #143) adds 7, so the floor is 1329 + 3 = 1332 with G2 merged, 1333 + 3 = 1336 with F3c-a merged, and 1336 + 3 = 1339 with both. Then `tests/FLOOR` is the only counted blob that may differ from the Files table, and `check:floor` must print `check:floor OK (pass N, floor N)` with N the re-summed value. Neither G2 nor F3c-a touches `tools/f3c-trial/`, so the rest of the diff applies unchanged.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
Make exactly the edits below; every counted file's blob must equal the table's (the trial's; `tests/FLOOR` per Ruling 9).
| File | + | − | trial / cap | blob |
|---|---|---|---|---|
| `tests/FLOOR` | 1 | 1 | 2 / 2 | `7ae5be655b03` |
| `tests/tools/f3c-t3.test.ts` | 57 | 0 | 57 / 57 | `c6812a45c9ce` |
| `tools/f3c-trial/page.ts` | 28 | 17 | 45 / 47 | `0db7f5d15e21` |
| `tools/f3c-trial/rebuild.ts` | 92 | 0 | 92 / 94 | `865e0b8da7bf` |
| `tools/f3c-trial/table.ts` | 4 | 1 | 5 / 7 | `5a6a3c22e091` |
| `tools/f3c-trial/world.ts` | 9 | 1 | 10 / 12 | `6f635937a02f` |
| **total** | 191 | 20 | **211 / 219** (F3c-T3's limit is the caps' sum, 219; 400 is the hard gate) | |

### The edits (`git diff -U1`, base → trial; the shipped test is in the kit)
```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 2d14433..7ae5be6 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1326
+1329
diff --git a/tools/f3c-trial/page.ts b/tools/f3c-trial/page.ts
index 1818f76..0db7f5d 100644
--- a/tools/f3c-trial/page.ts
+++ b/tools/f3c-trial/page.ts
@@ -7,9 +7,10 @@ import { createSceneLink, type SceneObject, type SceneUnit } from "../../src/run
 import { floorS } from "../play-stage/camera-touch.ts";
-import { boxOf, dirtyRects, meets, screen, shade, SHAFT, shafts, sky, type Rgba } from "./sun.ts";
+import { kindsOf, redraw, warmRects } from "./rebuild.ts";
+import { boxOf, dirtyRects, screen, shade, SHAFT, shafts, sky, type Rect, type Rgba } from "./sun.ts";
 import { CAP_MS, CONDS, ends, FLOOR, panK, table, variantsOf, type Mem, type Row } from "./table.ts";
 import { CROP, PLACE, SIZE, TILE, trialWorld, type Size } from "./world.ts";
-/** F3c-T2 phone trial (plan § (i)): variants 0 and C (?variants=0AC adds A), each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each time and no frame floor, smokes only). */
+/** F3c-T3 phone trial (plan § (i), T2 plus the faster redraw): variants 0 and C (?variants=0AC adds A), each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each time and no frame floor, smokes only). */
 const q = new URLSearchParams(location.search), SKY = (q.get("sky") ?? q.get("shot")) === "world" ? "world" : "screen", UNDER = q.get("order") === "under", SCALE = q.get("fast") === "1" ? 0.1 : 1;
 const SHOT = q.get("shot"), PAN = Number(q.get("pan") ?? 0) * TILE, SOAK = Number(q.get("soak") ?? 0) * 1000, CHUNK_PX = 16 * TILE, EVERY = 300;
-const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 }, MIN_FRAMES = SCALE === 1 ? FLOOR : 0;
+const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 }, MIN_FRAMES = SCALE === 1 ? FLOOR : 0, NO_MS = 0;
 const board = document.getElementById("board") as HTMLCanvasElement, read = document.getElementById("read") as HTMLElement, copy = document.getElementById("copy") as HTMLButtonElement;
@@ -20,3 +21,3 @@ const trial = trialWorld(project, manifest, sizes), link = createSceneLink(), cl
 const plan = SHOT !== null ? [["C", "still"] as const] : variantsOf(q.get("variants")).flatMap((v) => CONDS.map((c) => [v, c] as const));
-const rows: Row[] = [], mems: Mem[] = [], fresh = () => ({ t0: performance.now(), bootAt: performance.now(), firstMs: 0, placed: 0, layerBuilds: 0, prevTs: -1, chunkMs: null as number | null, heap: null as number | null, objects: [...trial.world.objects] as SceneObject[] });
+const rows: Row[] = [], mems: Mem[] = [], fresh = () => ({ t0: performance.now(), bootAt: performance.now(), firstMs: 0, placed: 0, layerBuilds: 0, prevTs: -1, chunkMs: null as number | null, coldMs: null as number | null, warmMs: null as number | null, heap: null as number | null, objects: [...trial.world.objects] as SceneObject[] });
 const ms: number[] = [], gaps: number[] = [];
@@ -38,13 +39,19 @@ const buildChunk = (cx: number, cy: number): void => {
 };
-/** C's placement update: every chunk the new caster's padded shadow box touches gets a fresh shade() of just that rect (casters that meet it), put at (dx, dy) on the existing chunk canvas. No heap cache. */
-const touch = (obj: SceneObject): void => {
-  for (const [cx, cy, dx, dy, dw, dh] of dirtyRects(boxOf(trial.casterOf(obj)), SIZE * TILE, CHUNK_PX)) {
-    const r = [cx * CHUNK_PX + dx, cy * CHUNK_PX + dy, cx * CHUNK_PX + dx + dw, cy * CHUNK_PX + dy + dh] as const, ctx = layers.get(`c:s:${cx},${cy}`)?.getContext("2d");
-    for (const dest of ctx === null || ctx === undefined ? [] : [ctx]) {
-      const img = shade(statics().filter((c) => meets(c, r)), r[0], r[1], dw, dh);
-      dest.putImageData(new ImageData(img.data, dw, dh), dx, dy);
-      run.layerBuilds += 1;
-    }
+/** The one scratch image of this page's link (Ruling 2, Law 13): one chunk square, 512 × 512 × 4 bytes = 1 MiB, reused by every redraw; never one per chunk. */
+const scratch = new ImageData(CHUNK_PX, CHUNK_PX);
+/** C's redraw of world rect r: every chunk it touches gets a fresh shade of just that part through the scratch, put at (dx, dy) on the existing chunk canvas. Placements count as layer builds; the warm-up does not. */
+const redo = (r: Rect, counted: boolean): void => {
+  const casters = statics();
+  for (const [cx, cy, dx, dy, dw, dh] of dirtyRects(r, SIZE * TILE, CHUNK_PX)) {
+    const ctx = layers.get(`c:s:${cx},${cy}`)?.getContext("2d");
+    if (ctx === null || ctx === undefined) continue;
+    redraw(casters, [cx * CHUNK_PX + dx, cy * CHUNK_PX + dy, cx * CHUNK_PX + dx + dw, cy * CHUNK_PX + dy + dh], scratch, (img, w, h) => ctx.putImageData(img, dx, dy, 0, 0, w, h));
+    run.layerBuilds += counted ? 1 : 0;
   }
 };
+const touch = (obj: SceneObject): void => redo(boxOf(trial.casterOf(obj)), true);
+/** The warm-up (Ruling 1): one WARM_PX redraw per caster kind, after the chunks are built and before the first measured placement. It redraws pixels the chunks already hold, so the picture does not change. */
+const warm = (): void => {
+  for (const r of warmRects(kindsOf(run.objects).map(trial.casterOf), SIZE * TILE)) redo(r, false);
+};
 /** The host sizes the backing store: CSS size × devicePixelRatio, rounded (the env has no ResizeObserver, so the driver's fit is this fit); the scale is play-stage's floorS (a tile at least 44 CSS px). */
@@ -76,3 +83,6 @@ const view = (): ReturnType<Parameters<typeof createDriver>[0]["view"]> => {
     for (const placed of variant === "C" ? [obj] : []) touch(placed);
-    run.chunkMs = variant === "C" ? Math.max(run.chunkMs ?? 0, performance.now() - start) : null;
+    const took = performance.now() - start;
+    run.chunkMs = variant === "C" ? Math.max(run.chunkMs ?? NO_MS, took) : null;
+    run.coldMs = variant === "C" && run.placed === 0 ? took : run.coldMs;
+    run.warmMs = variant === "C" && run.placed > 0 ? Math.max(run.warmMs ?? NO_MS, took) : run.warmMs;
   }
@@ -90,2 +100,3 @@ function boot(): void {
   for (const [cx, cy] of variant === "C" ? chunks : []) buildChunk(cx, cy);
+  for (const go of variant === "C" ? [warm] : []) go();
   for (const id of variant === "C" ? ["c:h"] : []) put(id, shafts(0, 0, SHAFT.period, SHAFT.period));
@@ -97,3 +108,3 @@ function advance(): void {
   run.heap = typeof used === "number" ? used / 1_048_576 : run.heap;
-  read.textContent = `F3c-T2 trial: variant ${variant}, ${cond}, ${Math.floor(el / 1000)} s, ${ms.length} frames (${at + 1} of ${plan.length})`;
+  read.textContent = `F3c-T3 trial: variant ${variant}, ${cond}, ${Math.floor(el / 1000)} s, ${ms.length} frames (${at + 1} of ${plan.length})`;
   const state = soak ? (el >= SOAK ? "done" : "run") : ends(el, ms.length, (MS[cond] ?? 0) * SCALE, cond !== "place" || run.placed >= PLACE.length, MIN_FRAMES, CAP_MS * SCALE);
@@ -104,3 +115,3 @@ function advance(): void {
   if (plan[at]?.[0] === variant) return;
-  mems.push({ variant, mb: driver.backend.stats.bytes / 1_048_576, layerMb: [...layers.values()].reduce((sum, c) => sum + c.width * c.height * 4, 0) / 1_048_576, builds: driver.backend.stats.builds, layerBuilds: run.layerBuilds, heapMb: run.heap, firstMs: run.firstMs, chunkMs: run.chunkMs, lost: driver.backend.stats.lost });
+  mems.push({ variant, mb: driver.backend.stats.bytes / 1_048_576, layerMb: [...layers.values()].reduce((sum, c) => sum + c.width * c.height * 4, 0) / 1_048_576, builds: driver.backend.stats.builds, layerBuilds: run.layerBuilds, heapMb: run.heap, firstMs: run.firstMs, chunkMs: run.chunkMs, coldMs: run.coldMs, warmMs: run.warmMs, lost: driver.backend.stats.lost });
   if (at < plan.length) return boot();
@@ -108,3 +119,3 @@ function advance(): void {
   done = true;
-  read.textContent = table(`F3c-T2 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
+  read.textContent = table(`F3c-T3 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
   copy.hidden = false;
diff --git a/tools/f3c-trial/rebuild.ts b/tools/f3c-trial/rebuild.ts
new file mode 100644
index 0000000..865e0b8
--- /dev/null
+++ b/tools/f3c-trial/rebuild.ts
@@ -0,0 +1,92 @@
+/** F3c-T3 rebuild path (plan § (i) C, CEO "faster redraw" 9 Dec 2026): the placement redraw writes into one reused scratch image and runs a tighter shade loop that is bit-identical to `shade()` in sun.ts. Trial code. */
+import type { SceneObject } from "../../src/runtime/scene/world-scene.ts";
+import { alpha8, boxOf, INK, type Caster, type Rect, type Shape } from "./sun.ts";
+/** The warm-up rect side in world px: one tiny redraw per caster kind before the first measured or real rebuild, so the shade path is compiled hot (Ruling 1). */
+export const WARM_PX = 8;
+/** An empty pixel's alpha, and the index guard for a polygon point. */
+const CLEAR = 0;
+const NO_POINT = [0, 0] as const;
+/** The scratch image the page reuses for every redraw: one per link, at most one chunk square (Ruling 2, the Law 13 bound). */
+export type Plate = { readonly width: number; readonly height: number; readonly data: Uint8ClampedArray };
+/** The first object of each asset id, in order: the caster kinds the warm-up redraws once. */
+export const kindsOf = (objects: readonly SceneObject[]): SceneObject[] => objects.filter((o, i) => objects.findIndex((p) => p.assetId === o.assetId) === i);
+/** One WARM_PX square per caster, centred on its padded box and clipped to the map (mapPx square). */
+export function warmRects(casters: readonly Caster[], mapPx: number): Rect[] {
+  return casters.map((c) => {
+    const [x0, y0, x1, y1] = boxOf(c);
+    const x = Math.max(0, Math.min(mapPx - WARM_PX, Math.floor((x0 + x1 - WARM_PX) / 2)));
+    const y = Math.max(0, Math.min(mapPx - WARM_PX, Math.floor((y0 + y1 - WARM_PX) / 2)));
+    return [x, y, x + WARM_PX, y + WARM_PX] as const;
+  });
+}
+/** A shape's world-px box, the same numbers as sun.ts's box() (floor of the least, ceil of the greatest c + p × k) without box()'s mapped point list and spreads, so the per-rebuild sweep over every caster stays light (an ellipse builds only its two corners). */
+function pixelBox(c: Caster, s: Shape): Rect {
+  const pts = s[0] === "e" ? 2 : s[1].length;
+  let x0 = Infinity;
+  let y0 = Infinity;
+  let x1 = -Infinity;
+  let y1 = -Infinity;
+  for (let i = 0; i < pts; i += 1) {
+    const p = s[0] === "e" ? [s[1] + (i === 0 ? -s[3] : s[3]), s[2] + (i === 0 ? -s[4] : s[4])] : s[1][i] ?? NO_POINT;
+    const x = c.x + (p[0] ?? CLEAR) * c.k;
+    const y = c.y + (p[1] ?? CLEAR) * c.k;
+    x0 = Math.min(x0, x);
+    y0 = Math.min(y0, y);
+    x1 = Math.max(x1, x);
+    y1 = Math.max(y1, y);
+  }
+  return [Math.floor(x0), Math.floor(y0), Math.ceil(x1), Math.ceil(y1)];
+}
+/** shade() into `into` (row pitch `pitch` px) for the world rect (x0, y0, w, h): the same pixels, byte for byte. Each shape's pixel box is computed once and a shape whose box misses the rect is skipped; a polygon's edge crossings are found once per row. */
+export function shadeInto(casters: readonly Caster[], x0: number, y0: number, w: number, h: number, into: Uint8ClampedArray, pitch: number): void {
+  for (let y = 0; y < h; y += 1) {
+    into.fill(CLEAR, y * pitch * 4, (y * pitch + w) * 4);
+  }
+  for (const c of casters) {
+    const a = alpha8(c.a32);
+    for (const s of c.shapes) {
+      const [bx0, by0, bx1, by1] = pixelBox(c, s);
+      const xa = Math.max(bx0, x0);
+      const ya = Math.max(by0, y0);
+      const xb = Math.min(bx1, x0 + w);
+      const yb = Math.min(by1, y0 + h);
+      if (xb <= xa || yb <= ya) continue;
+      const cross = new Float64Array(s[0] === "p" ? s[1].length : 0);
+      for (let y = ya; y < yb; y += 1) {
+        const ly = (y + 0.5 - c.y) / c.k;
+        const ey = s[0] === "e" ? ((ly - s[2]) / s[4]) ** 2 : 0;
+        let n = 0;
+        for (let e = 0; s[0] === "p" && e < s[1].length; e += 1) {
+          const [xi, yi] = s[1][e] ?? NO_POINT;
+          const [xj, yj] = s[1][e === 0 ? s[1].length - 1 : e - 1] ?? NO_POINT;
+          if ((yi > ly) === (yj > ly)) continue;
+          cross[n] = ((xj - xi) * (ly - yi)) / (yj - yi) + xi;
+          n += 1;
+        }
+        const row = (y - y0) * pitch - x0;
+        for (let x = xa; x < xb; x += 1) {
+          const lx = (x + 0.5 - c.x) / c.k;
+          let odd = false;
+          for (let m = 0; m < n; m += 1) odd = lx < (cross[m] ?? CLEAR) ? !odd : odd;
+          const hit = s[0] === "e" ? ((lx - s[1]) / s[3]) ** 2 + ey <= 1 : odd;
+          const i = (row + x) * 4;
+          if (!hit || (into[i + 3] ?? CLEAR) >= a) continue;
+          into[i] = INK.shade[0];
+          into[i + 1] = INK.shade[1];
+          into[i + 2] = INK.shade[2];
+          into[i + 3] = a;
+        }
+      }
+    }
+  }
+}
+/** Redraw the world rect r of one chunk through the scratch plate: shadeInto at the plate's pitch, then `put` hands the plate's top-left (w × h) to the chunk canvas. A rect larger than the plate is refused, never drawn. */
+export function redraw<P extends Plate>(casters: readonly Caster[], r: Rect, plate: P, put: (img: P, w: number, h: number) => void): void {
+  const w = r[2] - r[0];
+  const h = r[3] - r[1];
+  if (w > plate.width || h > plate.height) {
+    throw new Error(`f3c-trial: a ${w} x ${h} redraw is over the ${plate.width} x ${plate.height} scratch`);
+  }
+  shadeInto(casters, r[0], r[1], w, h, plate.data, plate.width);
+  put(plate, w, h);
+}
diff --git a/tools/f3c-trial/table.ts b/tools/f3c-trial/table.ts
index 039ca90..5a6a3c2 100644
--- a/tools/f3c-trial/table.ts
+++ b/tools/f3c-trial/table.ts
@@ -18,3 +18,3 @@ export const panelMs = (rows: readonly Row[]): number => stats((rows.find((r) =>
 export type Row = { readonly variant: string; readonly cond: string; readonly ms: readonly number[]; readonly gaps: readonly number[]; readonly capped: boolean };
-export type Mem = { readonly variant: string; readonly mb: number; readonly layerMb: number; readonly builds: number; readonly layerBuilds: number; readonly heapMb: number | null; readonly firstMs: number; readonly chunkMs: number | null; readonly lost: boolean };
+export type Mem = { readonly variant: string; readonly mb: number; readonly layerMb: number; readonly builds: number; readonly layerBuilds: number; readonly heapMb: number | null; readonly firstMs: number; readonly chunkMs: number | null; readonly coldMs?: number | null; readonly warmMs?: number | null; readonly lost: boolean };
 export function stats(ms: readonly number[]): Stats {
@@ -33,2 +33,5 @@ export function table(head: string, rows: readonly Row[], mems: readonly Mem[]):
   for (const m of mems) lines.push(`${m.variant} ${f1(m.mb)} ${f1(m.layerMb)} ${m.builds} ${m.layerBuilds} ${m.heapMb === null ? "n/a" : f1(m.heapMb)} ${f1(m.firstMs)} ${m.chunkMs === null ? "-" : f1(m.chunkMs)} ${m.lost ? "yes" : "no"}`);
+  for (const m of mems.filter((v): v is Mem & { readonly coldMs: number; readonly warmMs: number } => typeof v.coldMs === "number" && typeof v.warmMs === "number")) {
+    lines.push(`${m.variant} rebuild: cold ${f1(m.coldMs)} ms (first placement), worst warm ${f1(m.warmMs)} ms (the rest); chunkRebuildMs is the worst of all (F3c-T3)`);
+  }
   lines.push("Android graphics memory: read it from the phone's developer options (not visible to a page)");
diff --git a/tools/f3c-trial/world.ts b/tools/f3c-trial/world.ts
index e1549d1..6f63593 100644
--- a/tools/f3c-trial/world.ts
+++ b/tools/f3c-trial/world.ts
@@ -15,2 +15,4 @@ export const CROP = { oak: [20, 2], lane: [18, 3] } as const;
 export const PLACE = [[8, 8], [24, 8], [36, 8], [8, 24], [24, 24], [36, 24], [8, 36], [24, 36], [36, 36], [10, 10]] as const;
+/** The foot a kind is read at before each object moves it to its own foot. */
+const ORIGIN = { x: 0, y: 0 } as const;
 const UNIT_NAMES = ["knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"] as const;
@@ -36,3 +38,9 @@ export function trialWorld(project: unknown, manifest: unknown, sizes: Readonly<
   const castAt = (id: string, foot: { readonly x: number; readonly y: number }, a32: number): Caster => ({ x: foot.x, y: foot.y, k: typeof rowOf(id)["k"] === "number" ? Number(rowOf(id)["k"]) : 1, shapes: (Array.isArray(rowOf(id)["shadow"]) ? rowOf(id)["shadow"] : []) as Shape[], a32 });
-  const casterOf = (o: SceneObject): Caster => castAt(o.assetId, footAt(o.at.c, o.at.r, TILE, TILE), A32.cast);
+  /** Each asset's k and shapes, read from the manifest once (one entry per asset id, so bounded by the project), so a rebuild's sweep over every object does no manifest lookups (F3c-T3 Ruling 3). */
+  const kinds = new Map(Object.keys(metas).map((id) => [id, castAt(id, ORIGIN, A32.cast)] as const));
+  const casterOf = (o: SceneObject): Caster => {
+    const foot = footAt(o.at.c, o.at.r, TILE, TILE);
+    const kind = kinds.get(o.assetId);
+    return kind === undefined ? castAt(o.assetId, foot, A32.cast) : { ...kind, x: foot.x, y: foot.y };
+  };
   const contactOf = (u: SceneUnit): Caster => castAt(u.sprite, footAt(u.at.c, u.at.r, TILE, TILE, (u.offset?.dx ?? 0) * TILE, (u.offset?.dy ?? 0) * TILE), A32.contact);
```

### The shipped test
`tests/tools/f3c-t3.test.ts` (new, 57 lines, sha256 `6192c5b605aca5e9da0c3d984ada160a0a58db4dc150e01268a16730badd5891`): three tests. (1) `shadeInto` through one reused 512 × 512 plate prefilled with junk equals `shade()` byte for byte on the trial frames listed in Ruling 4 (33 rects). (2) One scratch per link: `redraw` hands the same plate and its top-left `w × h` to `put`, refuses a 513-wide rect with the message, and `casterOf` returns each kind's manifest `k` and shapes at its own foot; `kindsOf` gives the three kinds and `warmRects` one `WARM_PX` square per kind, inside the map, that meets its caster. (3) The table prints C's cold/warm line after the memory rows and keeps the `chunkRebuildMs` column. `tests/tools/f3c-t2.test.ts` and `tests/tools/f3c-trial.test.ts` are unchanged and still pass.

## Smoke lines
All 25 smokes solo, each at 390 and 360, with these ok counts (unchanged): s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 16; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 8; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6. Plus the kit's smoke: `node handoff/steps/tests/step-f3c-t3/smoke.mjs . <port> <shot dir>`: 20 `ok` lines (rows 0 and C, order, memory, chunk rebuild, cold and warm, context with the `F3c-T3 ·` head, panel line, quiet and shots at 390×844 and 360×800; then one `?variants=A&fast=1` run at 390 and the sky pairs) and `SMOKE PASS`, saving `<width>-01-trial-c.png`, `<width>-02-crop-4x.png` and the eight `390-sky-{screen,world}-pan{0,1}-{1x,4x}.png`. Check 5 requires the cold/warm line and that `chunkRebuildMs` equals the larger of cold and warm. The F3c-T2 kit smoke (`handoff/steps/tests/step-f3c-t2/smoke.mjs`) is superseded: it expects the `F3c-T2 ·` head and no longer passes; do not run or edit it.

## Tests that prove it is done
`tests/tools/f3c-t3.test.ts` (3 tests) plus every existing test; green at **1326 + 3 = 1329** (Ruling 9 if your base moved).

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-f3c-t3/plants-f3c-t3.py` from the repo root on your clean tree: 21 single text edits in `rebuild.ts`, `table.ts` and `world.ts`, each must fail the shipped tests (or the F3c-T2 and F3c-T tests); it prints `21/21 caught`. Every earlier set on main still catches everything: F3c-T2 18/18, F3c-T 18/18, F3b 32/32, G1 38/38, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13, ART2b4 walks 30/30, ART2b3 35/35, ART2 terrain look 27/27, ART1e 40/40, ART1d3 32/32, ART1d2 30/30, ART1d1 31/31, ART1c1 34/34, ART1b2 18/18, ART1b1 38/38. **Known stale on the base (not caused by this step):** ART1a (`plants-art1a.py`: 10 caught, then stops at the anchor `P11 the outline mix rounds instead of truncating`); ART1c2 (`plants-art1c2.py`: 3 caught, then stops at the anchor `T4 the 48 px leaf spacing changed`); ART2 cleric neck (`plants-art2-cleric-neck.py`: 5 caught, then stops at the anchor `M1 the manifest's cleric pixels`); ART2 pack (`plants-art2.py`: 9 caught, then stops at the anchor `A10 the slate house`); ART2b2 folk (`plants-art2b2.py`: 42 caught, C14 missed, then stops at the anchor `F10 no shadow under the collar`); ART2b1 terrains (`plants-art2b1.py`: 10 caught, then stops at the anchor `B11 the rock shadow cast north-west`); F1 look kit (`plants-f1.py`: 0 caught, then stops at the anchor `P1 a second primary on the stage top bar`); ART2 robe family (`plants-art2-robe-family.py`: 32 caught, then stops at the anchor `M1 the manifest's knight pixels`): each stops with an AssertionError on an anchor that no longer appears once in its file, on `7ea0992c` itself exactly as on the trial. QA's F3c-a hand-back review named the first four; EA's census on the base found four more the same way: ART2b2 folk, ART2b1 terrains, F1 look kit and ART2 robe family (anchors gone, and one ART2b2 plant missed, on the base too). They are not run as gates; QA's call whether a later docs push refreshes them. `step-f3c-a` and `step-g2-docs` are kits for code not yet on main and are not run.

## Plant anchors (quoted exactly; ⏎ is a newline)
- `tools/f3c-trial/rebuild.ts`: B1 ``** 2 + ey <= 1 : odd;`` · B2 ``if ((yi > ly) === (yj > ly)) continue;`` · B3 ``odd = lx < (cross[m] ?? CLEAR) ? !odd : odd;`` · B4 ``if (!hit || (into[i + 3] ?? CLEAR) >= a) continue;`` · B5 ``     into.fill(CLEAR, y * pitch * 4, (y * pitch + w) * 4);⏎ `` · B6 ``const row = (y - y0) * pitch - x0;`` · B7 ``Math.ceil(x1), Math.ceil(y1)];`` · B8 ``into[i + 2] = INK.shade[2];`` · B9 ``const ly = (y + 0.5 - c.y) / c.k;`` · B10 ``const lx = (x + 0.5 - c.x) / c.k;`` · B11 ``s[1][e === 0 ? s[1].length - 1 : e - 1]`` · B12 ``if (w > plate.width || h > plate.height) {`` · B13 ``put(plate, w, h);`` · B14 ``WARM_PX = 8;`` · B15 ``objects.findIndex((p) => p.assetId === o.assetId) === i)`` · B16 ``Math.floor((x0 + x1 - WARM_PX) / 2)`` · B17 ``s[1] + (i === 0 ? -s[3] : s[3])``
- `tools/f3c-trial/table.ts`: T1 ``typeof v.coldMs === "number" && typeof v.warmMs === "number"`` · T2 ``cold ${f1(m.coldMs)} ms``
- `tools/f3c-trial/world.ts`: W1 ``{ ...kind, x: foot.x, y: foot.y }`` · W2 ``[id, castAt(id, ORIGIN, A32.cast)]``

## Decisions note: what to name (Law 12)
The HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged. One line each: value · where (file:line) · source (guide ruling or builder). The F3c-T2 guide's Decisions lines still hold; name them again only where this step touches them. At least these, all kept from this guide, and every `??` this step adds:
- Warm-up: `WARM_PX` 8 (one 8 × 8 world-px rect per caster kind, centred on its padded box, clipped to the map); kinds are the first object of each asset id; run after the nine chunks are built and before the first placement; not counted in `layerBuilds`.
- Scratch (the Law 13 bound): one `ImageData(CHUNK_PX, CHUNK_PX)` per link, 512 × 512 × 4 = 1 MiB, reused by every redraw and the warm-up; a redraw over the plate throws, never draws; why it is bounded (Ruling 3).
- `kinds` in `world.ts`: one caster template per asset id, read once at `trialWorld`; bounded by the project's asset count, not by objects or placements; it is not a pixel cache. An asset id not in it falls back to the T2 read (`castAt`).
- `CLEAR` 0 (an empty pixel's alpha, and the guard for `cross[m] ?? CLEAR`, `into[i + 3] ?? CLEAR`, `p[0] ?? CLEAR`, `p[1] ?? CLEAR` in `rebuild.ts`); `NO_POINT` `[0, 0]` (the guard for `s[1][i] ?? NO_POINT`, `s[1][e] ?? NO_POINT` and the previous-point read); `NO_MS` 0 (`run.chunkMs ?? NO_MS` and `run.warmMs ?? NO_MS` in `page.ts`); `ORIGIN` `{ x: 0, y: 0 }` (the foot a kind is read at, in `world.ts`).
- Cold and warm: `coldMs` the first placement's whole update; `warmMs` the worst of the other nine; `chunkRebuildMs` unchanged (the worst of all ten); the line prints only when both are numbers.

## Acceptance
- `npm ci && npm run green` exits 0 at **1329** or more (Ruling 9), 0 failing, with `check:floor OK (pass 1329, floor 1329)` and `check:diff findings: 0`; the shipped test is byte-identical to the kit's.
- Every counted file's blob equals the Files table (`tests/FLOOR` per Ruling 9); nothing outside it changed (besides `handback/`); `tools/f3c-trial/sun.ts` and `build.ts` unchanged.
- `tsc -p tools/tsconfig.json`: only `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053), as on the base; `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean; `check:law` OK.
- `plants-f3c-t3.py`: 21/21; every earlier set listed above still caught; tree clean after each.
- All 25 smokes solo at 390 and 360 with the counts above; the kit's `smoke.mjs` `SMOKE PASS` with 20 `ok` lines.
- Rule 8 scan: `python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py <your base>` prints `rule-8 findings: 0`.
- Size: every file at or under its cap; total at or under 219 (400 is the hard gate; over it, stop and report, never wrap, split or join lines to fit).
- Shots: the kit smoke's two shots per width and the eight sky shots under `handback/step-f3c-t3/r1/shots/`.
- Proxy table: one full default desktop run of the built page pasted in the hand-back, labelled "proxy only", with the cold/warm line.
- Hand-back paths: `python3 handoff/steps/tests/step-f3c-t3/handback-paths.py handback/step-f3c-t3` prints `handback paths: 0 hits`.
- `src/**`, `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `tools/export/**`, `data/**`, `fixtures/**`, `docs/**` and every kit folder unchanged.

## Must NOT
No edits outside the Files list. Nothing in `src/**`, and no game rule anywhere. Not `tools/f3c-trial/sun.ts` or `build.ts`, `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**`, `tools/export/**`, `data/**`, `fixtures/**`, `docs/**`, any kit folder, any other existing test or smoke, the root `package.json` or `package-lock.json`. No time-slicing of a rebuild. No per-chunk or per-placement pixel buffer, no new canvas, no second scratch. Nothing stored; no format change; no dependency. Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- **Time-slicing** a rebuild over frames: only if a phone still misses the 4 ms gate after this step, as its own step with the CEO's OK.
- **F3c-a's merge** stays held by the phone gate until QA reads the F3c-t3 tables.
- **Folding the trial's shade path into the engine** (`stampOf`, the cast raster): a later cleanup, not this step.

## Open points for QA (EA)
None blocking. Points to look at: the scratch adds 1 MiB to C's heap (Ruling 3; heapMB is the end-of-variant reading, as in T2). The warm-up redraws three 8 × 8 rects the chunks already hold, so it costs well under a millisecond and does not change the picture. The headless proxy is a software raster on a desktop; the cold rebuild's share of the Red Magic figure is only measurable on the phone, which is why the line splits it out. Placements still sit at chunk centres (`PLACE`), so most touch one chunk.

## EA trial record
EA trialled this guide locally with `git am` on `7ea0992c` (not on GitHub): trial commit `3af8c4abe54d35b16e3b9a838912f8fd5d0b1513`, tree `bc0955d56e96b51c5291a64334df86e020aa968b`; 211 counted lines of 219 (400 is the hard gate). Green 1329/1329 with `check:floor` and `check:diff` OK; plants F3c-T3 21/21 and every earlier set as above; 25 smokes PASS at 390 and 360 (EA's fresh-clone run had one `s6b-levels` timeout flake at 390, checks 6 and 7, that passed 16/16 solo on a rerun; this step changes no maker code); the kit smoke PASS (20 ok); tsc as Acceptance; Rule 8 scan 0. Headless desktop, PROXY ONLY (software raster, full default run at 390 × 844, dpr 3): Headless desktop, PROXY ONLY (software raster, default 0 then C at 390 × 844, dpr 3, four T3 runs against three runs of the base `7ea0992c` page on the same box): C worst chunk rebuild (`chunkRebuildMs`) **0.6 / 0.7 / 0.5 / 0.5 ms** after T3 against **1.9 / 1.1 / 1.3 ms** on the base (T2's recorded proxy: 1.1 ms); T3's cold (first placement) 0.5–0.7 ms and worst warm 0.3–0.5 ms, so the cold rebuild is the worst one in all four runs, which is what the phone's cold-start figure will show. Panel 16.7 ms (60 Hz); every row 600–602 frames, no cap flag; C p95 0.4–0.6 ms (still), 0.5–0.6 (pan), 0.5–0.5 (place), max 29.4–48.1 (still, first frame), 1.8–5.3 (pan), 0.8–1.3 (place); dropped@panel 13–46 / 25–57 / 22–54 of 599 (C still / pan / place; headless software raster, noisy and the same order as the base's 15–21 / 34–89 / 49–59); C layerMB **6.8**, layerBuilds 32, C heapMB 5.7–8.8 against variant 0's 6.7–7.2 (end-of-variant sample; the base ran 5.0–6.7 against 5.6–5.8; the scratch is 1 MiB), no context loss. The kit smoke's `?fast=1` run: C 3.7 / 4.3 ms at 390 / 360 on a loaded box (cold 3.7 and 3.4, warm 0.7 and 4.3; the fast run has a tenth of the frames and no warm browser). The gate (clearly under about 1 ms headless) is met on the full default run; the phones decide the 4 ms gate.

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines, the `check:floor` and `check:diff` lines and the exit codes of typecheck, lint, deps, check:state and check:law, plus the message of every failing test if any), Floor (your base's pass count and the value in `tests/FLOOR`, per Ruling 9), Plants (each set's count line, and the eight known-stale sets named as stale), Smoke (the 25 smokes with their ok counts at 390 and 360, and the kit smoke's lines), Shots (under `handback/step-f3c-t3/r1/shots/`), Proxy table (one full default desktop run, "proxy only", with the cold/warm line and C heapMB against variant 0 heapMB plus C layerMB), tsc (the three error lines), Rule 8 scan, Size (numstat against the caps), Blobs (each counted file's blob against the Files table), Decisions (Law 12, every default as listed above), Smoke note: the F3c-T2 kit smoke is superseded by this kit's smoke, because the head line now says F3c-T3 (kit folders are not edited), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec, via Chief Of Staff):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-f3c-t3/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-f3c-t3/handback-paths.py handback/step-f3c-t3` prints `handback paths: 0 hits`.
