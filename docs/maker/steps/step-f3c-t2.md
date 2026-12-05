# step-f3c-t2: the Sunny-pass trial, round 2 (dirty-rect chunk rebuild, frame-count conditions, measured panel Hz; maker overhaul plan F3c, § (i))

Step id: step-f3c-t2          Revision: r2 (EA kit, 2026-12-05; r1 must-fix: drop the per-chunk ImageData heap cache)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`ae4098de9956afc30fad48f2097a19235a8bb1cd`** (tree `6e9c905958bc871dcebb256fedfe2204a32c90e9`; it holds the merged F3c-T trial `tools/f3c-trial/`, the F3c-T record and QA's phone-tables read), plus CoS's docs-and-handoff-only kit push of this guide and the kit folder. `git diff ae4098de <kit-push> -- src tests tools data fixtures` is empty. Green on the base is **1311 pass, 0 fail**.
Branch: step/step-f3c-t2-r1-chatA, from the kit-push commit. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-t2-r1-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-f3c-t2/r1/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).
Re-base note (for CoS): if main moves before the go-line with docs-only commits, only the base sha above and the doc hashes in Depends on change; the code, the trial's blobs and every number here stay.
Depends on (cited by sha, read only; builders never edit `docs/**`):
- QA's F3c-T phone-tables read, `docs/qa/step-f3c-t-phone-tables.md` (sha256 `b67deb1bda6df0e94a52a7cd6b4006425bae0fdddf471e88e477873518f4307f`): **L12** (chunk rebuild ≤ 16 ms failed on every run: Red Magic 19.9 / 53.0 / 26.7, S21 19.6 / 20.1 / 21.6), **L13** (≥ 600 frames not met for pan and place), **L17** (dropped@120Hz unusable; the soaks ran at about 60 fps), L8–L11 (the limits C passed).
- The F3c-T record, `docs/rebuild/step-f3c-t.md` (sha256 `db190f17d352f9f2de720cc788ed19802856a22baa35b6e34c3422fdda0e65a6`), and the F3c-T guide, `docs/maker/steps/step-f3c-t.md` (sha256 `8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9`): Rulings 1–12 and its Decisions still hold except where this guide changes them.
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `1824b283d90f96429be94d24683dc3da112ea22ff6bb615ff0502c0280c76e32`): **§ (i) L195–L227** (method C, the trial, its metrics and thresholds), L121 (the method ruling is the CEO's).
- CEO pick via Chief Of Staff, 5 Dec 2026 20:09 London: "go F3c-T2, then F3c-a/b, then F4b".
- BUILD_GUIDE.md (sha256 `07e3254e967883823ad517af29438e415668b4c561f5d59a8ec891e39350196f`): Law 12 (no silent defaults) and Rule 8 (one statement per line).
Read first: `tools/f3c-trial/page.ts` (`buildChunk`, `view`, `advance`), `tools/f3c-trial/sun.ts` (`shade`, `box`, `inside`, `alpha8`), `tools/f3c-trial/table.ts`, `tests/tools/f3c-trial.test.ts`, the phone-tables read, then this guide in full.
Kit: `handoff/steps/tests/step-f3c-t2/` (5 files plus `SHA256SUMS`, sha256 `dc5a8303936cdae6e90e33b384cc686bd325af832db856b75e3928ab19aa8b86`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/tools/f3c-t2.test.ts` (new) and `tests/tools/f3c-trial.test.ts` (edited) verbatim to the same paths in the repo; the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Fix the three things the F3c-T phone tables showed, so the CEO can rule on method C from a clean second run. (1) A placement in C no longer rebuilds a whole 512 px chunk; it builds a fresh `shade()` of only the new shadow's box in each chunk it touches and puts that onto the existing canvas. (2) Every condition runs to at least 600 drawn frames. (3) Dropped frames are counted against the phone's measured refresh interval, not a fixed 120 Hz. The default run is 0 then C; A stays behind a flag. Only `tools/f3c-trial/` and its tests change. No `src/` change, no maker change, nothing stored, no game rule.

## Rulings
1. **Scope.** Counted: `tools/f3c-trial/sun.ts`, `page.ts`, `table.ts`, the new `tests/tools/f3c-t2.test.ts` and the edited `tests/tools/f3c-trial.test.ts` (its table test follows the new header; nothing else in it changes). Nothing in `src/**`, `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `tools/export/**`, `data/**`, `fixtures/**` or `docs/**`. `world.ts` and `build.ts` are unchanged.
2. **Dirty-rect rebuild (C).** On a placement, the new caster's box is `boxOf`: the union of its shapes' `box()` rects, padded 1 px (no shapes: an empty rect, nothing touched). `dirtyRects` clips that box to every 16 × 16-tile chunk it meets (a shadow can cross a chunk edge; rebuild every touched chunk), clipped to the map. In each touched chunk the page calls `shade(casters that meet the rect, rect)`: a fresh small raster sized to the dirty rect, the same pixel-centre test and max merge as a full rebuild. It then calls `putImageData(img, dx, dy)` on the chunk's existing `OffscreenCanvas` (the rect's offset inside the chunk). There is no per-chunk pixel cache on the JS heap, no new canvas, and no full-chunk `ImageData` per placement. The result is byte-identical to a full `shade()` of that rect; the shipped test proves it for a shadow across a chunk edge and for one over existing shadows of both alphas. No time-slicing. (r1 must-fix: r1 kept each chunk's pixels in `bufs`, about 9.1 MiB extra heap on top of the 6.8 MiB layers, over the plan's 8 MiB limit; those buffers were not needed, because this `shade()` never reads old pixels.)
3. **`shade()` stays.** The boot build (C's nine chunks), A's per-frame layer and the unit stamps still call `shade()` unchanged.
4. **`chunkRebuildMs`** is the worst whole placement update: from just before the object is added to just after the last touched chunk's `putImageData`, all touched chunks included.
5. **Frame-count conditions.** A condition ends when it has at least `FLOOR` 600 drawn frames **and** its minimum time (still 10 s, pan 6 s, place 5 s and all ten placements done), or at the hard cap `CAP_MS` 30 s, whichever comes first (`ends`). A capped row with fewer than 600 frames prints the flag `CAPPED-30s-UNDER-600`; the table also prints each row's frame count (column `frames`, as before).
6. **Pan keeps moving.** `panK` ping-pongs: top-left to bottom-right in 6 s, back in the next 6 s, and so on for the whole condition (EA choice over scaling to the run length, because the run length is not known in advance).
7. **`?soak=300`** is unchanged: C's still run lasts exactly the soak time, with no frame floor and no cap. **`?fast=1`** scales every time by 0.1 (the cap too, 3 s) and **skips** the frame floor (`MIN_FRAMES` 0), for smokes only.
8. **Measured panel interval.** The table's second line prints the panel interval: the median rAF gap (`stats().p50`, index floor(n·0.5)) of the 0 still row (the first row if 0 was not run), its Hz (rounded 1000 / ms) and the rule. `dropped@panel` counts gaps over `DROP.panel` 1.5 × that interval. `dropped@120Hz` and `DROP.hz120` are removed. `dropped@60Hz` (gap over 25 ms) stays, for `?cap=60` runs.
9. **Variants.** The default plan is 0 then C. `?variants=` names any of 0, A and C (run in that order; `?variants=0AC` is the old plan). A's code is unchanged.
10. **The phone run (for CoS and the CEO, not a builder gate).** The same build (`node tools/f3c-trial/build.ts`), published to a new gh-pages subpath `f3c-t2/` beside F3c-T's `f3c-t/`, after QA's OK and the CEO's OK. Four runs: on the Red Magic 9 Pro and the S21 Ultra, each plain and once with `?cap=60`. No re-soak (the F3c-T soaks stand). Phone gates (QA reads them against the pasted tables): **worst chunk rebuild ≤ 4 ms on both phones**, and C no worse than F3c-T: p95 ≤ 8.3 ms, dropped ≤ 1%, layerMB ≤ 8 MiB, no context loss; every row at 600 frames or more with no cap flag.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
Make exactly the edits below; every counted file's blob must equal the table's (the trial's).
| File | + | − | trial / cap | blob |
|---|---|---|---|---|
| `tests/tools/f3c-t2.test.ts` | 51 | 0 | 51 / 51 | `35cf3ce9917e` |
| `tests/tools/f3c-trial.test.ts` | 4 | 4 | 8 / 8 | `b4eace21a2f6` |
| `tools/f3c-trial/page.ts` | 27 | 15 | 42 / 44 | `1818f76681b8` |
| `tools/f3c-trial/sun.ts` | 19 | 0 | 19 / 21 | `048a4eaea1cf` |
| `tools/f3c-trial/table.ts` | 18 | 6 | 24 / 26 | `039ca90e2d2f` |
| **total** | 119 | 25 | **144 / 150** (F3c-T2's limit is the caps' sum, 150; 400 is the hard gate) | |

### The edits (`git diff -U1`, base → trial; the two shipped tests are in the kit)
```diff
diff --git a/tools/f3c-trial/page.ts b/tools/f3c-trial/page.ts
index 04ca075..1818f76 100644
--- a/tools/f3c-trial/page.ts
+++ b/tools/f3c-trial/page.ts
@@ -7,9 +7,9 @@ import { createSceneLink, type SceneObject, type SceneUnit } from "../../src/run
 import { floorS } from "../play-stage/camera-touch.ts";
-import { screen, shade, SHAFT, shafts, sky, type Rgba } from "./sun.ts";
-import { CONDS, table, VARIANTS, type Mem, type Row } from "./table.ts";
+import { boxOf, dirtyRects, meets, screen, shade, SHAFT, shafts, sky, type Rgba } from "./sun.ts";
+import { CAP_MS, CONDS, ends, FLOOR, panK, table, variantsOf, type Mem, type Row } from "./table.ts";
 import { CROP, PLACE, SIZE, TILE, trialWorld, type Size } from "./world.ts";
-/** F3c-T phone trial (plan § (i)): variants 0, A and C, each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each run, smokes only). */
+/** F3c-T2 phone trial (plan § (i)): variants 0 and C (?variants=0AC adds A), each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each time and no frame floor, smokes only). */
 const q = new URLSearchParams(location.search), SKY = (q.get("sky") ?? q.get("shot")) === "world" ? "world" : "screen", UNDER = q.get("order") === "under", SCALE = q.get("fast") === "1" ? 0.1 : 1;
 const SHOT = q.get("shot"), PAN = Number(q.get("pan") ?? 0) * TILE, SOAK = Number(q.get("soak") ?? 0) * 1000, CHUNK_PX = 16 * TILE, EVERY = 300;
-const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 };
+const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 }, MIN_FRAMES = SCALE === 1 ? FLOOR : 0;
 const board = document.getElementById("board") as HTMLCanvasElement, read = document.getElementById("read") as HTMLElement, copy = document.getElementById("copy") as HTMLButtonElement;
@@ -19,3 +19,3 @@ const sizes: Record<string, Size> = Object.fromEntries([...pics].map(([id, b]) =
 const trial = trialWorld(project, manifest, sizes), link = createSceneLink(), clock = createClock();
-const plan = SHOT !== null ? [["C", "still"] as const] : VARIANTS.flatMap((v) => CONDS.map((c) => [v, c] as const));
+const plan = SHOT !== null ? [["C", "still"] as const] : variantsOf(q.get("variants")).flatMap((v) => CONDS.map((c) => [v, c] as const));
 const rows: Row[] = [], mems: Mem[] = [], fresh = () => ({ t0: performance.now(), bootAt: performance.now(), firstMs: 0, placed: 0, layerBuilds: 0, prevTs: -1, chunkMs: null as number | null, heap: null as number | null, objects: [...trial.world.objects] as SceneObject[] });
@@ -38,2 +38,13 @@ const buildChunk = (cx: number, cy: number): void => {
 };
+/** C's placement update: every chunk the new caster's padded shadow box touches gets a fresh shade() of just that rect (casters that meet it), put at (dx, dy) on the existing chunk canvas. No heap cache. */
+const touch = (obj: SceneObject): void => {
+  for (const [cx, cy, dx, dy, dw, dh] of dirtyRects(boxOf(trial.casterOf(obj)), SIZE * TILE, CHUNK_PX)) {
+    const r = [cx * CHUNK_PX + dx, cy * CHUNK_PX + dy, cx * CHUNK_PX + dx + dw, cy * CHUNK_PX + dy + dh] as const, ctx = layers.get(`c:s:${cx},${cy}`)?.getContext("2d");
+    for (const dest of ctx === null || ctx === undefined ? [] : [ctx]) {
+      const img = shade(statics().filter((c) => meets(c, r)), r[0], r[1], dw, dh);
+      dest.putImageData(new ImageData(img.data, dw, dh), dx, dy);
+      run.layerBuilds += 1;
+    }
+  }
+};
 /** The host sizes the backing store: CSS size × devicePixelRatio, rounded (the env has no ResizeObserver, so the driver's fit is this fit); the scale is play-stage's floorS (a tile at least 44 CSS px). */
@@ -59,8 +70,8 @@ const view = (): ReturnType<Parameters<typeof createDriver>[0]["view"]> => {
   const [variant, cond] = plan[at] ?? ["C", "still"], el = performance.now() - run.t0, fit = fitNow(), maxX = Math.max(0, SIZE * TILE - fit.artW), maxY = Math.max(0, SIZE * TILE - fit.artH);
-  const k = Math.min(1, el / (MS["pan"] ?? 1) / SCALE), still = Math.min(maxX, Math.max(0, CROP.oak[0] * TILE - Math.floor(fit.artW / 2))) + PAN;
+  const k = panK(el, (MS["pan"] ?? 1) * SCALE), still = Math.min(maxX, Math.max(0, CROP.oak[0] * TILE - Math.floor(fit.artW / 2))) + PAN;
   const x = cond === "pan" ? Math.round(maxX * k) : still, y = cond === "pan" ? Math.round(maxY * k) : 0;
   for (; cond === "place" && run.placed < PLACE.length && el >= run.placed * EVERY * SCALE; run.placed += 1) {
-    const [c, r] = PLACE[run.placed] ?? [0, 0], start = performance.now();
-    run.objects = [...run.objects, { assetId: trial.ids["oak-400-32"] ?? "", at: { c, r } }];
-    for (const [cx, cy] of variant === "C" ? [[Math.floor(c / 16), Math.floor(r / 16)] as const] : []) buildChunk(cx, cy);
+    const [c, r] = PLACE[run.placed] ?? [0, 0], start = performance.now(), obj = { assetId: trial.ids["oak-400-32"] ?? "", at: { c, r } };
+    run.objects = [...run.objects, obj];
+    for (const placed of variant === "C" ? [obj] : []) touch(placed);
     run.chunkMs = variant === "C" ? Math.max(run.chunkMs ?? 0, performance.now() - start) : null;
@@ -84,7 +95,8 @@ function boot(): void {
 function advance(): void {
-  const [variant, cond] = plan[at] ?? ["C", "still"], dur = variant === "C" && cond === "still" && SOAK > 0 ? SOAK : (MS[cond] ?? 0) * SCALE, used = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory?.usedJSHeapSize;
-  run.heap = typeof used === "number" ? Math.max(run.heap ?? 0, used / 1_048_576) : run.heap;
-  read.textContent = `F3c-T trial: variant ${variant}, ${cond}, ${Math.floor((performance.now() - run.t0) / 1000)} s (${at + 1} of ${plan.length})`;
-  if (SHOT !== null || done || performance.now() - run.t0 < dur || driver === undefined) return;
-  rows.push({ variant, cond, ms: ms.splice(0), gaps: gaps.splice(0) });
+  const [variant, cond] = plan[at] ?? ["C", "still"], soak = variant === "C" && cond === "still" && SOAK > 0, el = performance.now() - run.t0, used = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory?.usedJSHeapSize;
+  run.heap = typeof used === "number" ? used / 1_048_576 : run.heap;
+  read.textContent = `F3c-T2 trial: variant ${variant}, ${cond}, ${Math.floor(el / 1000)} s, ${ms.length} frames (${at + 1} of ${plan.length})`;
+  const state = soak ? (el >= SOAK ? "done" : "run") : ends(el, ms.length, (MS[cond] ?? 0) * SCALE, cond !== "place" || run.placed >= PLACE.length, MIN_FRAMES, CAP_MS * SCALE);
+  if (SHOT !== null || done || state === "run" || driver === undefined) return;
+  rows.push({ variant, cond, ms: ms.splice(0), gaps: gaps.splice(0), capped: state === "capped" });
   Object.assign(run, { prevTs: -1, t0: performance.now() });
@@ -96,3 +108,3 @@ function advance(): void {
   done = true;
-  read.textContent = table(`F3c-T · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
+  read.textContent = table(`F3c-T2 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
   copy.hidden = false;
diff --git a/tools/f3c-trial/sun.ts b/tools/f3c-trial/sun.ts
index 749d5db..048a4ea 100644
--- a/tools/f3c-trial/sun.ts
+++ b/tools/f3c-trial/sun.ts
@@ -43,2 +43,21 @@ export function shade(casters: readonly Caster[], x0: number, y0: number, w: num
 }
+/** A world-px rect [x0, y0, x1, y1), end exclusive (F3c-T2 dirty rects). */
+export type Rect = readonly [number, number, number, number];
+/** A caster's world-px box: the union of its shapes' boxes, padded 1 px. No shapes gives an empty rect. */
+export function boxOf(c: Caster): Rect {
+  const bs = c.shapes.map((s) => box(c, s));
+  if (bs.length === 0) return [0, 0, 0, 0];
+  return [Math.min(...bs.map((b) => b[0])) - 1, Math.min(...bs.map((b) => b[1])) - 1, Math.max(...bs.map((b) => b[2])) + 1, Math.max(...bs.map((b) => b[3])) + 1];
+}
+/** The chunks a rect touches on a square map of mapPx world px cut into chunkPx chunks: [cx, cy, dx, dy, dw, dh], the rect clipped to each chunk in chunk px. */
+export function dirtyRects(r: Rect, mapPx: number, chunkPx: number): (readonly [number, number, number, number, number, number])[] {
+  const n = Math.ceil(mapPx / chunkPx), all = Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)] as const);
+  return all.map(([cx, cy]) => {
+    const x0 = cx * chunkPx, y0 = cy * chunkPx, dx = Math.max(r[0], x0) - x0, dy = Math.max(r[1], y0) - y0;
+    return [cx, cy, dx, dy, Math.min(r[2], x0 + chunkPx, mapPx) - x0 - dx, Math.min(r[3], y0 + chunkPx, mapPx) - y0 - dy] as const;
+  }).filter((d) => d[4] > 0 && d[5] > 0);
+}
+/** True when any of the caster's shape boxes meets rect r (world px, end exclusive). */
+const overlap = (a: Rect, b: Rect): boolean => a[2] > b[0] && a[0] < b[2] && a[3] > b[1] && a[1] < b[3];
+export const meets = (c: Caster, r: Rect): boolean => c.shapes.some((s) => overlap(box(c, s), r));
 /** The add layer: diagonal sun shafts on world px, a 4/32 core and a 2/32 checker-dithered edge. */
diff --git a/tools/f3c-trial/table.ts b/tools/f3c-trial/table.ts
index 273f3ed..039ca90 100644
--- a/tools/f3c-trial/table.ts
+++ b/tools/f3c-trial/table.ts
@@ -1,7 +1,19 @@
-/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames at 120 Hz and 60 Hz, memory and build counters. Plain text the CEO pastes. */
+/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames against the measured panel interval and at 60 Hz, memory and build counters. Plain text the CEO pastes. */
 export type Stats = { readonly n: number; readonly p50: number; readonly p95: number; readonly p99: number; readonly max: number };
-/** A frame counts as dropped when its gap is over 1.5 panel frames: 12.5 ms at 120 Hz (8.3 ms), 25 ms at 60 Hz. */
-export const DROP = { hz120: 12.5, hz60: 25 } as const;
+/** A frame counts as dropped when its gap is over 1.5 measured panel intervals (`panel`), and dropped@60Hz is a gap over 25 ms, for ?cap=60 runs. */
+export const DROP = { panel: 1.5, hz60: 25 } as const;
 export const VARIANTS = ["0", "A", "C"] as const, CONDS = ["still", "pan", "place"] as const;
-export type Row = { readonly variant: string; readonly cond: string; readonly ms: readonly number[]; readonly gaps: readonly number[] };
+/** The variants to run: 0 and C unless ?variants= names others (any of 0, A, C; run in that order). */
+export const variantsOf = (param: string | null): string[] => VARIANTS.filter((v) => (param ?? "0C").includes(v));
+/** A condition runs until it has FLOOR drawn frames and its minimum time (and, for place, all ten placements), or until CAP_MS. */
+export const FLOOR = 600, CAP_MS = 30_000;
+export function ends(elMs: number, frames: number, minMs: number, ready: boolean, floor: number, capMs: number): "run" | "done" | "capped" {
+  if (elMs >= capMs) return "capped";
+  return elMs >= minMs && frames >= floor && ready ? "done" : "run";
+}
+/** Pan position 0..1 at elMs: a ping-pong across the map, one way every panMs, so the camera keeps moving for the whole condition. */
+export const panK = (elMs: number, panMs: number): number => ((elMs / panMs) % 2 <= 1 ? (elMs / panMs) % 2 : 2 - ((elMs / panMs) % 2));
+/** The measured panel interval: the median rAF gap of the 0 still row (the first row when 0 was not run). */
+export const panelMs = (rows: readonly Row[]): number => stats((rows.find((r) => r.variant === "0" && r.cond === "still") ?? rows[0])?.gaps ?? []).p50;
+export type Row = { readonly variant: string; readonly cond: string; readonly ms: readonly number[]; readonly gaps: readonly number[]; readonly capped: boolean };
 export type Mem = { readonly variant: string; readonly mb: number; readonly layerMb: number; readonly builds: number; readonly layerBuilds: number; readonly heapMb: number | null; readonly firstMs: number; readonly chunkMs: number | null; readonly lost: boolean };
@@ -14,6 +26,6 @@ const f1 = (v: number): string => v.toFixed(1);
 export function table(head: string, rows: readonly Row[], mems: readonly Mem[]): string {
-  const lines = [head, "variant cond  frames p50 p95 p99 max | dropped@120Hz dropped@60Hz of gaps"];
+  const panel = panelMs(rows), lines = [head, `panel ${f1(panel)} ms (${panel > 0 ? Math.round(1000 / panel) : 0} Hz), the median rAF gap of 0 still; dropped = a gap over ${DROP.panel} x panel`, "variant cond  frames p50 p95 p99 max | dropped@panel dropped@60Hz of gaps flag"];
   for (const r of rows) {
     const s = stats(r.ms);
-    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.hz120)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}`);
+    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.panel * panel)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}${r.capped && s.n < FLOOR ? " CAPPED-30s-UNDER-600" : ""}`);
   }
```

### The shipped tests
`tests/tools/f3c-t2.test.ts` (new, 51 lines, sha256 `6f5265bfc4fbe7b0ea66efe4e7044395740bd7bc0e34d4cd2345b5cc68f4989b`): three tests: dirty-rect `shade()` of the touched rects equals the same pixels cropped from a full `shade()` of the chunk, byte for byte (a shadow across the chunk 0/1 edge touches two chunks; one over the house and crop-oak shadows with a contact-alpha shadow drawn first touches one); a dirty `shade()` matches the crop of a full `shade()`, `dirtyRects` clips to chunks and the map edge, `boxOf` covers every shape, `meets` is the box test; `ends`, `panK`, `variantsOf`, the panel line, `dropped@panel` and the cap flag. `tests/tools/f3c-trial.test.ts` (edited, 81 lines, sha256 `7923cfb810a6c181209f8cbff42ed3b56a42d1980869f3a1bb0334d618e94c33`): the table test only (the panel line, 17 lines, the `capped` field, 1.5 × panel).

## Smoke lines
All 25 smokes solo, each at 390 and 360, with these ok counts (unchanged): s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 16; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 8; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6. Plus the kit's smoke: `node handoff/steps/tests/step-f3c-t2/smoke.mjs . <port> <shot dir>`: 18 `ok` lines (rows 0 and C, order, memory, chunk rebuild, context, panel line, quiet and shots at 390×844 and 360×800; then one `?variants=A&fast=1` run at 390 and the sky pairs) and `SMOKE PASS`, saving `<width>-01-trial-c.png`, `<width>-02-crop-4x.png` and the eight `390-sky-{screen,world}-pan{0,1}-{1x,4x}.png`. The F3c-T kit smoke (`handoff/steps/tests/step-f3c-t/smoke.mjs`) is superseded: it expects A in the default plan and no longer passes; do not run or edit it.

## Tests that prove it is done
`tests/tools/f3c-t2.test.ts` (3 tests) and the edited `tests/tools/f3c-trial.test.ts` plus every existing test; green at **1311 + 3 = 1314**.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-f3c-t2/plants-f3c-t2.py` from the repo root on your clean tree: 18 single text edits, each must fail the shipped tests; it prints `18/18 caught`. The earlier sets still catch everything: F3c-T 18, F3b 32, F4a 26, F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13.

## Plant anchors (quoted exactly; ⏎ is a newline)
- `tools/f3c-trial/sun.ts`: D1 ``.filter((d) => d[4] > 0 && d[5] > 0);`` · D2 ``Math.min(r[2], x0 + chunkPx, mapPx)`` · D3 ``const bs = c.shapes.map((s) => box(c, s));`` · D4 ``bs.map((b) => b[0])) - 1, Math.min(...bs.map((b) => b[1])) - 1, Math.max(...bs.map((b) => b[2])) + 1, Math.max(...bs.map((b) => b[3])) + 1`` · D5 ``if (bs.length === 0) return [0, 0, 0, 0];`` · D6 ``a[2] > b[0] && a[0] < b[2] &&`` · D7 ``export const meets = (c: Caster, r: Rect): boolean => c.shapes.some((s) => overlap(box(c, s), r));`` · D8 ``a[3] > b[1] && a[1] < b[3]``
- `tools/f3c-trial/table.ts`: E1 ``FLOOR = 600,`` · E2 ``CAP_MS = 30_000;`` · E3 ``if (elMs >= capMs) return "capped";`` · E4 ``frames >= floor && ready ?`` · E5 ``elMs >= minMs && frames >= floor &&`` · E6 ``((elMs / panMs) % 2 <= 1 ? (elMs / panMs) % 2 : 2 - ((elMs / panMs) % 2));`` · E7 ``(param ?? "0C")`` · E8 ``(rows.find((r) => r.variant === "0" && r.cond === "still") ?? rows[0])`` · E9 ``panel: 1.5,`` · E10 ``r.capped && s.n < FLOOR ?``

## Decisions note: what to name (Law 12)
The HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged. One line each: value · where (file:line) · source (guide ruling or builder). The F3c-T guide's Decisions lines still hold except `DROP` 12.5, the default variants and the old pan; name them again only where this step touches them. At least these, all kept from this guide. Also name every `??` default this step adds or touches in `page.ts`, `table.ts` and `sun.ts` (among them `?? rows[0]` and `?.gaps ?? []` in `panelMs`, `param ?? "0C"`, `MS["pan"] ?? 1` and `MS[cond] ?? 0`, `plan[at] ?? ["C", "still"]`, `PLACE[run.placed] ?? [0, 0]`, `trial.ids["oak-400-32"] ?? ""`), not only the listed ones:
- Conditions: `FLOOR` 600, `CAP_MS` 30 000; still 10 s, pan 6 s, place 5 s plus all ten placements; `ends` order (cap first, then time and frames and ready); `?fast=1`: times × 0.1 (cap 3 s), `MIN_FRAMES` 0; `?soak`: soak time only, no floor, no cap.
- Pan: `panK` ping-pong, one way per 6 s (EA choice over scaling to the run length).
- Drops: `DROP.panel` 1.5 × the measured interval; `DROP.hz60` 25 ms; the panel interval is the p50 rAF gap of 0 still, or of the first row when 0 is not run; a 0 ms panel prints 0 Hz.
- Variants: default `"0C"`; `?variants=` any of 0, A, C in that order.
- Heap: `heapMB` is the JS heap at the end of the variant (the last rAF sample), not a running max, so the temporary rasters `shade()` allocates while building chunks are not held against the 8 MiB limit.
- Dirty rects: `boxOf` pad 1 px; no shapes = an empty rect `[0, 0, 0, 0]` (no chunk touched); chunk 16 tiles (512 px), clipped to the map; `meets` is any shape box overlapping the rect; `shade()` of the casters that meet the rect, a fresh raster sized to the rect; `putImageData(img, dx, dy)` on the existing chunk canvas; a missing layer or 2D context skips the put; no per-chunk JS-heap pixel cache; the flag text `CAPPED-30s-UNDER-600`.

## Acceptance
- `npm ci && npm run green` exits 0 at **1311 + 3 = 1314** or more, 0 failing; both shipped tests are byte-identical to the kit's.
- Every counted file's blob equals the Files table; nothing outside it changed (besides `handback/`).
- `tsc -p tools/tsconfig.json`: only `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053), as on the base; `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean; `check:law` OK.
- `plants-f3c-t2.py`: 18/18; F3c-T 18/18, F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12 and F0c 13/13 still caught; tree clean after each.
- All 25 smokes solo at 390 and 360 with the counts above; the kit's `smoke.mjs` `SMOKE PASS` with 18 `ok` lines.
- Rule 8 scan: `python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py <your base>` prints `rule-8 findings: 0`.
- Size: every file at or under its cap; total at or under 150 (400 is the hard gate; over it, stop and report, never wrap, split or join lines to fit).
- Shots: the kit smoke's two shots per width and the eight sky shots under `handback/step-f3c-t2/r1/shots/`.
- Proxy table: one full default desktop run of the built page pasted in the hand-back, labelled "proxy only", with the worst chunk rebuild ms.
- Hand-back paths: `python3 handoff/steps/tests/step-f3c-t2/handback-paths.py handback/step-f3c-t2` prints `handback paths: 0 hits`.
- `src/**`, `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `tools/export/**`, `data/**`, `fixtures/**`, `docs/**` and every kit folder unchanged.

## Must NOT
No edits outside the Files list. Nothing in `src/**`, and no game rule anywhere. Not `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**`, `tools/export/**`, `tools/f3c-trial/world.ts` or `build.ts`, `data/**`, `fixtures/**`, `docs/**`, any kit folder, any other existing test or smoke, the root `package.json` or `package-lock.json`. No time-slicing of the rebuild. No new canvas or full `ImageData` per placement. Nothing stored; no format change; no dependency. No look work in Test (F3c-a and F3c-b, after the CEO's ruling). Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- **F3c-a and F3c-b**, designed after the CEO rules on method C from these tables (plan L121); then **F4b**.
- **Time-slicing** a rebuild over frames: only if a phone still misses the 4 ms gate.
- **The superseded F3c-T kit smoke**: left as is in its kit folder (kit folders are not edited); QA's call whether a later docs push marks it.

## Open points for QA (EA)
None blocking. Points to look at: the r1 per-chunk ImageData heap cache (`bufs`) is gone, so C's heap should sit close to variant 0's; `layerMB` still counts the shade canvases only (about 6.8 MiB). The panel interval comes from the 0 still row of the same run, so on a `?cap=60` run it reads about 16.7 ms and dropped@panel is close to dropped@60Hz. The panel line still says "0 still" when `?variants=` leaves 0 out (it then uses the first row). Placements still sit at chunk centres (`PLACE`), so most touch one chunk; the cross-edge case is proven in the test, not on the phone. The F3c-T kit smoke no longer passes (it expects A in the default plan); it is not one of the 25, and kit folders are not edited. Counted lines came in above the 60–90 the CEO was told: the trial record and the hand-back Size section state the final total and why.

## EA trial record
EA trialled this guide locally with `git am` on `ae4098de` (not on GitHub): trial commit `19fe109d76f99b444f1a00b62006d6114a899fa5`, tree `14f112be18f602af5a81f00c59d880dd3865fa50`; 144 counted lines of 150 (400 is the hard gate). That is over the 60–90 the CEO was told: about half are the new tests (dirty-rect byte equality and the 600-frame/table checks); the rest is the trial-page wiring (dirty rects, conditions, the measured panel, default 0 then C). Green 1314/1314; plants F3c-T2 18/18, F3c-T 18/18, F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; 25 smokes PASS at 390 and 360 (r1's fresh-clone run had one `s8c-baseline-walk` flake at 390 that passed 8/8 on a solo rerun; this r2 run passed first time; this step changes no maker code); the kit smoke PASS (18 ok); tsc as Acceptance; Rule 8 scan 0. Headless desktop, PROXY ONLY (software raster, full default run at 390 × 844, dpr 3): before (base `ae4098de`, the F3c-T page, its default 0/A/C plan): C worst chunk rebuild **6.8 ms**; C heapMB 46.1 (a running max, including variant A's leftovers in the same table's earlier rows). After r1 (dirty rects with a per-chunk ImageData heap cache, peak heap): C worst chunk rebuild 1.7 ms; C heapMB 15.6 against 0's 6.5 (+9.1). After this r2 (no heap cache; `heapMB` is the end-of-variant sample): C worst chunk rebuild **1.1 ms**; panel 16.7 ms (60 Hz, headless rAF); every row 600–601 frames, no cap flag; C p95 0.4–0.5 ms, p99 0.5–0.7, max 27.0 (still, first frame), 1.6 (pan), 1.4 (place); dropped@panel 10 / 26 / 9 of 599 (C still / pan / place; headless software raster); C layerMB **6.8**, C heapMB **6.0** against 0's **5.4** (+0.6), layerBuilds 32, no context loss. The kit smoke's `?fast=1` run: C 1.0 / 0.8 ms at 390 / 360, layerMB 6.8 / 6.7. F3c-T's phones were 19.6–53.0 ms against a 4.6 ms headless figure, so the phone runs decide the ≤ 4 ms gate.

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines and the exit codes of typecheck, lint, deps, check:state and check:law, plus the message of every failing test if any), Plants (each set's count line), Smoke (the 25 smokes with their ok counts at 390 and 360, and the kit smoke's lines), Shots (under `handback/step-f3c-t2/r1/shots/`), Proxy table (one full default desktop run, "proxy only", worst chunk rebuild ms, and C heapMB against variant 0 heapMB plus C layerMB), tsc (the three error lines), Rule 8 scan, Size (numstat against the caps; state the counted total against the 60–90 lines the CEO was told, and if it is over 90 say why in one line), Blobs (each counted file's blob against the Files table), Decisions (Law 12, every default as listed above), Smoke note: the old F3c-T kit smoke is superseded by this kit's smoke, because the default plan no longer includes A (kit folders are not edited), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec, via Chief Of Staff):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-f3c-t2/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-f3c-t2/handback-paths.py handback/step-f3c-t2` prints `handback paths: 0 hits`.
