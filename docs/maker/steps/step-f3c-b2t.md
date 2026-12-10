# step-f3c-b2t: the phone trial page for the sunny look in Test (split from step-f3c-b2 r2; maker overhaul plan F3c, § (i))

Step id: step-f3c-b2t          Revision: r2 (EA kit, 2026-12-10; r1 was split out of step-f3c-b2 r2 so that step stays under the 400-line cap; r2 answers QA's one must-fix in `docs/qa/step-f3c-b2-r2-and-b2t-r1-review.md`, sha256 `fb3eede11da08dec6e7c2c4cf2b0234f276efda15b0eb654a0e4528bbe804809`)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main after F3c-b2 merges.** Its counted files (`src`, `tests`, `tools`, `data`, `fixtures`, `scripts`, `package.json`) must equal F3c-b2's r2 trial tree **`e982c6c7a1fb463889fe61115e36759e3deba5a0`** (commit `c0495d289a931a2e2533098a9387887ecb2db60b`). EA stacked this trial on that commit and verified it on main `9f9e70b4` + F3c-b1's patch + F3c-b2's patch + this patch. Green on that base: **1356 pass, 0 fail** (`tests/FLOOR` 1356; this step adds no test).
Branch: step/step-f3c-b2t-r2-chatA, from CoS's kit-push commit on main after F3c-b2's merge. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA), one QA review, a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-b2t-r2-chatA` only.
Hand-back location: handback/step-f3c-b2t/r2/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths).
Order note (for CoS): this page is what the CEO runs on the phones for F3c-b2's merge. It can be built and published (with the CEO's typed OK) from this step's builder branch before or after F3c-b2 merges; its own merge follows F3c-b2's.

> **Publishing needs the CEO's typed OK.** CoS publishes `node tools/f3c-b-trial/build.ts <out>` at the gh-pages subpath `f3c-b/`; the phone rows decide F3c-b2's merge (with F3c-b2's Open CEO question).

Depends on (read only): F3c-b2's guide `docs/maker/steps/step-f3c-b2.md` r2 (sha256 `96c24374cbac59b4a5f5d1b0324a8cd4c6ffa57a5b3c52981440668223162534`): Rulings 5, 6, 11 and 12 (its own numbering; the CEO's Ruling 10 is the 8 ms rule), § Phone-run checklist and § Open CEO question. The F3c-T guide (sha256 `8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9`; `tools/f3c-trial/table.ts`, reused unchanged). `tools/play-stage/camera-touch.ts` (`floorS`, `zoomAt`). BUILD_GUIDE.md (sha256 `d3c38669dbe2a0bb6ddbc6ba001a5bb81b9a1d7c1f095eab37483bc91d62f803`): Law 12, Rule 8, the one-clock rule. handoff/HAND-BACK.md (sha256 `e10f93717a45e1aa90e21d41490b7d074e57e54a647e17313b1ca764983a629a`).
Kit: none (no test: `tools/` only, nothing counted against the floor). The hand-back path gate is F3c-b2's `handoff/steps/tests/step-f3c-b2/handback-paths.py`.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal
A page the CEO opens on his phones that times the sunny look in Test exactly as players get it and prints the table that decides F3c-b2's merge: frame and look times, drops, hitches, table builds with their slices and the worst slice, and the look's memory at every zoom Test's pinch allows.

## Rulings
1. **Scope.** Two new files, `tools/f3c-b-trial/build.ts` and `tools/f3c-b-trial/trial.ts`. Nothing in `src/**` or `tests/**`; `tests/FLOOR` unchanged.
2. **Build.** `node tools/f3c-b-trial/build.ts <out>` builds Test's own page (a dev build of `tools/play-stage`, so the driver and camera are reachable) and loads `trial.js` and F3c-T's `table.js` before it; `trial.json` lists the commit and their sums. It refuses a dirty checkout.
3. **Rows.** The page waits until the board's backing size holds for `SETTLE` (5) checks, sets the smoke's play zoom (the largest `s` that still shows `VIEW_ART` 160 × 112 art px), then runs four rows of at least 600 drawn frames each (F3c-T's `FLOOR`; capped rows fail): **still** (forced redraws of a held view: the unchanged-frame skip shows), **pan** (the camera ping-pongs: every frame is graded) and **zoom**: `s` walks every level Test's pinch allows, from ceil(`ZOOM_TOP` (6) × kx) down to `floorS(kx, cell)` and back, one level each `ZOOM_MS` (300 ms) **once the level's tables are built** (no build slice in the last frame: a pinch that stops), so the largest view, the sliced builds and the `LOOK_BYTES_MAX` evictions show; and **floor** (QA r1's must-fix): a pan held at the pinch floor `floorS(kx, cell)`, Test's largest view (391 × 665 art px at `?cell=48`, `s` 1 at kx 1 or `s` 3 at `?kx=3`), every frame graded, at least 600 frames, gated like the others, so the farthest zoom-out's cost shows on its own and not mixed into the zoom row.
4. **Options.** `?cap=60` caps the page at 60 Hz. `?cell=48` walks the levels Test allows for 48 px cells (Test's largest view; the look's memory and cost follow the view size, not the cell). `?kx=3` takes the pinch range of a board with 3 backing px per CSS px (a phone's), for a desktop proxy on a phone-sized backing; otherwise kx is measured as Test's touch box does (board width over its CSS width).
5. **Columns.** Frames; frame p50 / p95 / max; look p95 with graded and reused counts (the look canvas is the one written back `LOOK_PUTS` (3) times or more); dropped (gaps over 1.5 panel) and @60Hz drops; hitches (gaps over `HITCH_X` (2) panel); fit builds with their slices and the worst slice in ms (`driver.sun.slices`, `driver.sun.sliceMs`); MB (the driver's `sun.bytes`, the row's largest, in MiB); PASS/FAIL against `GATE` (frame p95 ≤ 8.3 ms, dropped ≤ 1%, ≤ 8 MB, no context loss, ≥ 600 frames, not capped).
6. **One clock.** Frame timing lives on this page (`performance.now` in `tools/` is allowed); the engine reads none (F3c-b2's own Ruling 10, "One clock"; not the CEO's Ruling 10, the 8 ms rule).
7. **Open CEO question and the slice note.** The floor row's numbers feed § Open CEO question. A build slice is `FIT_BUILD_SLICE_MS` (4 ms) plus one row, since the timer is checked after each row: EA saw a worst slice of 6.7 ms, and QA saw 7.4 ms at 360 with other jobs running on the same machine. A phone has little room under the CEO's Ruling 10 (8 ms), so the worst-slice column is the number to read; it goes to the CEO with his question.
8. **Publishing** at the gh-pages subpath `f3c-b/` by CoS, only with the CEO's typed OK. Never publish it yourself.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
| File | Change | Trial lines (+/−) | Cap | Blob after (trial) |
|---|---|---|---|---|
| `tools/f3c-b-trial/build.ts` | new | +31 −0 | 37 | `954e9090a04c96e5656a3bc25d4169238de32140` |
| `tools/f3c-b-trial/trial.ts` | new | +110 −0 | 116 | `928ebab070f249db98b3d7c67828ca9822f63e55` |

Limit: **152** counted lines (141 in the trial). Over a cap or the limit, stop and report; don't wrap, split or join lines to fit.

```diff
diff --git a/tools/f3c-b-trial/build.ts b/tools/f3c-b-trial/build.ts
new file mode 100644
index 0000000..954e909
--- /dev/null
+++ b/tools/f3c-b-trial/build.ts
@@ -0,0 +1,31 @@
+import { execFileSync } from "node:child_process";
+import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
+import { dirname, join } from "node:path";
+import { fileURLToPath } from "node:url";
+import { build as play, refuse, ROOT, sha, toJs } from "../play-stage/build.ts";
+/** F3c-b2 phone trial build (gh-pages subpath f3c-b/, published by CoS only with the CEO's typed OK; the merge waits on its tables): Test's page as a dev build (the driver and camera reachable), plus trial.js and the F3c-T table it reads, loaded before the page. trial.json names their sums beside play's build.json. */
+export const TRIAL = ["tools/f3c-b-trial/trial.ts", "tools/f3c-trial/table.ts"] as const, TAG = '<script type="module" src="./tools/f3c-b-trial/trial.js"></script>';
+export function build(out: string, commit: string, root: string = ROOT): string {
+  play(out, commit, root, true);
+  const sums: Record<string, string> = {};
+  for (const rel of TRIAL) {
+    const js = toJs(rel, readFileSync(join(root, rel), "utf8"), () => undefined), name = rel.replace(/\.ts$/, ".js");
+    mkdirSync(dirname(join(out, name)), { recursive: true });
+    writeFileSync(join(out, name), js);
+    sums[name] = sha(js);
+  }
+  const html = readFileSync(join(out, "index.html"), "utf8").replace('<script type="module"', `${TAG}\n<script type="module"`);
+  writeFileSync(join(out, "index.html"), html);
+  const body = `${JSON.stringify({ commit, page: "tools/play-stage (dev build)", files: { ...sums, "index.html": sha(html) } }, null, 2)}\n`;
+  writeFileSync(join(out, "trial.json"), body);
+  return body;
+}
+if (process.argv[1] === fileURLToPath(import.meta.url)) {
+  const out = process.argv[2], asked = process.argv[3], git = (...args: string[]): string => String(execFileSync("git", args, { encoding: "utf8", cwd: ROOT })), head = git("rev-parse", "HEAD").trim();
+  const why = out === undefined ? "usage: node tools/f3c-b-trial/build.ts <out folder> [commit, which must be HEAD]" : refuse(head, asked, git("status", "--porcelain", "--untracked-files=no"));
+  if (why !== null || out === undefined) {
+    console.error(why);
+    process.exit(1);
+  }
+  console.log(build(out, asked ?? head));
+}
diff --git a/tools/f3c-b-trial/trial.ts b/tools/f3c-b-trial/trial.ts
new file mode 100644
index 0000000..928ebab
--- /dev/null
+++ b/tools/f3c-b-trial/trial.ts
@@ -0,0 +1,110 @@
+/** F3c-b2 phone trial (QA must-fix 1): loaded before Test's own page in a dev build of tools/play-stage, so it times the look in Test exactly as players get it. Four conditions of at least 600 drawn frames each (still: forced redraws of a held view, so the unchanged-frame skip shows; pan: the camera ping-pongs, so every frame is graded; zoom: s walks every level Test's pinch allows, from its ceiling down to the pinch floor and back, one level each ZOOM_MS once the level's tables are built (a pinch that stops), so the largest view, the sliced builds and the LOOK_BYTES_MAX evictions show; floor: a pan held at the pinch floor, Test's largest view, every frame graded, so the farthest zoom-out's cost shows), then the table the CEO pastes. ?cap=60 caps the page at 60 Hz; ?cell=48 walks the levels Test allows for 48 px cells (the art view sizes and the look's cost depend on the view, not the cell); ?kx=3 takes the pinch range of a board with 3 backing px per CSS px (a phone's), for a desktop proxy on a phone-sized backing. */
+import { floorS } from "../play-stage/camera-touch.ts";
+import { CAP_MS, DROP, FLOOR, dropped, ends, panK, stats } from "../f3c-trial/table.ts";
+/** The CEO's Ruling 10 look gates (F3c-T2/T3): frame p95, dropped share of gaps, look memory; a hitch is a gap over HITCH_X panel intervals. */
+export const GATE = { p95Ms: 8.3, droppedPct: 1, mb: 8 } as const, HITCH_X = 2, HZ60_MS = 1000 / 60, UNSEEN = 0, S_MIN = 1, PAN_SPAN = 0.5, VIEW_ART = { w: 160, h: 112 }, SETTLE = 5, ZOOM_TOP = 6, ZOOM_MS = 300, PAN_MS = 3000, MB = 2 ** 20;
+export const CONDS = { still: 10_000, pan: 6_000, zoom: 10_000, floor: 6_000 } as const;
+type Cam = { x: number; y: number; s: number; follow: unknown };
+type Host = { __driver?: { touch(): void; readonly stats: { readonly draws: number }; readonly sun: { readonly builds: number; readonly skips: number; readonly slices: number; readonly sliceMs: number; readonly bytes: number } }; __cam?: Cam; __hud?: { hideBanner(): void }; __play?: { followId: unknown; readonly cell: { readonly w: number; readonly h: number }; readonly world: { readonly grid: { readonly cols: number } } } };
+const host = window as unknown as Host, q = new URLSearchParams(location.search), CAP = q.get("cap") === "60", CELL = Number(q.get("cell")), KX = Number(q.get("kx"));
+const look: number[] = [], ms: number[] = [], gaps: number[] = [], slices: number[] = [], out: string[] = [];
+let t0 = 0, last = 0, ran = 0, size = "", calm = 0, lost = false, mb = 0;
+const O = OffscreenCanvasRenderingContext2D.prototype, get = O.getImageData, put = O.putImageData as (this: OffscreenCanvasRenderingContext2D, img: ImageData, x: number, y: number) => void, raf = window.requestAnimationFrame.bind(window);
+/** The split timer: the look pass (from the art view's read, through the mask's sprite reads and the grade, to the write) against the frame's wall time. The look's canvas is the one written back LOOK_PUTS times or more (sprite sheets are written once when they load). */
+const LOOK_PUTS = 3, puts = new WeakMap<object, number>(), looks = (c: object): boolean => (puts.get(c) ?? UNSEEN) >= LOOK_PUTS;
+O.getImageData = function (this: OffscreenCanvasRenderingContext2D, x: number, y: number, w: number, h: number): ImageData {
+  t0 = t0 > 0 || !looks(this.canvas) ? t0 : performance.now();
+  return get.call(this, x, y, w, h);
+};
+O.putImageData = function (this: OffscreenCanvasRenderingContext2D, img: ImageData, x: number, y: number): void {
+  put.call(this, img, x, y);
+  puts.set(this.canvas, (puts.get(this.canvas) ?? UNSEEN) + 1);
+  if (!looks(this.canvas) || t0 === 0) return;
+  look.push(performance.now() - t0);
+  t0 = 0;
+};
+window.requestAnimationFrame = (cb: FrameRequestCallback): number => raf(function tick(t: number): void {
+  if (CAP && t - ran < HZ60_MS - 1) {
+    raf(tick);
+    return;
+  }
+  ran = t;
+  gaps.push(last > 0 ? t - last : 0);
+  last = t;
+  const sun = host.__driver?.sun, n0 = sun?.slices ?? UNSEEN, s0 = performance.now();
+  cb(t);
+  ms.push(performance.now() - s0);
+  mb = Math.max(mb, (sun?.bytes ?? UNSEEN) / MB);
+  if ((sun?.slices ?? UNSEEN) > n0) {
+    slices.push(sun?.sliceMs ?? UNSEEN);
+  }
+});
+const f1 = (v: number): string => v.toFixed(1);
+/** Test's pinch range (camera-touch.ts zoomAt): the floor for this cell (?cell, else the project's) to ZOOM_TOP per CSS px, at the board's backing px per CSS px (kx, as Test's touch box measures it). */
+const pinch = (cell: { readonly w: number; readonly h: number } | undefined): { lo: number; hi: number; kx: number } => {
+  const board = document.querySelector("canvas"), kx = KX > 0 ? KX : (board?.width ?? S_MIN) / (board?.getBoundingClientRect().width ?? S_MIN), lo = floorS(kx, CELL > 0 ? { w: CELL, h: CELL } : cell);
+  return { lo, hi: Math.max(lo, Math.ceil(ZOOM_TOP * kx)), kx };
+};
+const row = (cond: string, frames: number, capped: boolean, panel: number, skips: number, builds: number): string => {
+  const f = stats(ms), l = stats(look), g = gaps.slice(1), p = panel > 0 ? panel : stats(g).p50, drop = dropped(g, DROP.panel * p), hitch = dropped(g, HITCH_X * p), pct = g.length > 0 ? (100 * drop) / g.length : 0;
+  const pass = f.p95 <= GATE.p95Ms && pct <= GATE.droppedPct && mb <= GATE.mb && !lost && frames >= FLOOR && !capped;
+  return `${cond} ${frames} | frame p50 ${f1(f.p50)} p95 ${f1(f.p95)} max ${f1(f.max)} | look p95 ${f1(l.p95)} (${l.n} graded, ${skips} reused) | dropped ${drop} (${f1(pct)}%) @60Hz ${dropped(g, DROP.hz60)} | hitches ${hitch} | fit builds ${builds} in ${slices.length} slices, worst slice ${f1(Math.max(UNSEEN, ...slices))} ms | ${f1(mb)} MB | ${pass ? "PASS" : "FAIL"}${capped ? " CAPPED" : ""}`;
+};
+const run = (cond: keyof typeof CONDS, panel: number): Promise<string> => new Promise((done) => {
+  const d = host.__driver, cam = host.__cam, play = host.__play, { lo, hi } = pinch(play?.cell);
+  for (const a of [look, ms, gaps, slices]) a.length = 0;
+  const start = performance.now(), d0 = d?.stats.draws ?? UNSEEN, k0 = d?.sun.skips ?? UNSEEN, b0 = d?.sun.builds ?? UNSEEN;
+  mb = 0;
+  let k = 0, since = start, seen = d?.sun.slices ?? UNSEEN;
+  /** Look memory: the driver's own count (tables kept, a build in progress, the art view's buffers), the row's largest. */
+  const step = (): void => {
+    const el = performance.now() - start, frames = (d?.stats.draws ?? UNSEEN) - d0, state = ends(el, frames, CONDS[cond], true, FLOOR, CAP_MS);
+    if (cam !== undefined && play !== undefined && (cond === "pan" || cond === "floor")) {
+      cam.s = cond === "floor" ? lo : cam.s;
+      cam.x = panK(el, PAN_MS) * play.world.grid.cols * play.cell.w * PAN_SPAN;
+    }
+    if (cam !== undefined && cond === "zoom") {
+      const slicing = (d?.sun.slices ?? UNSEEN) !== seen;
+      seen = d?.sun.slices ?? UNSEEN;
+      if (performance.now() - since >= ZOOM_MS && !slicing) {
+        k = (k + 1) % Math.max(S_MIN, 2 * (hi - lo));
+        since = performance.now();
+      }
+      cam.s = hi - Math.min(k, 2 * (hi - lo) - k);
+    }
+    d?.touch();
+    if (state === "run") {
+      raf(step);
+      return;
+    }
+    done(row(cond, frames, state === "capped", panel, (d?.sun.skips ?? UNSEEN) - k0, (d?.sun.builds ?? UNSEEN) - b0));
+  };
+  raf(step);
+});
+const ready = (): void => {
+  const d = host.__driver, cam = host.__cam, play = host.__play;
+  const box = document.querySelector("canvas"), now = `${box?.width}x${box?.height}`;
+  /** The board's backing settles after the first resize; start once it held for SETTLE checks. */
+  calm = now === size ? calm + 1 : 0;
+  size = now;
+  if (d === undefined || cam === undefined || play === undefined || d.stats.draws === 0 || calm < SETTLE) {
+    setTimeout(ready, 200);
+    return;
+  }
+  host.__hud?.hideBanner();
+  play.followId = null;
+  /** The kit smoke's zoom: the largest s that still shows VIEW_ART art px, so the art view (and the look's cost) is as large as Test gets at play zoom. */
+  const board = document.querySelector("canvas");
+  Object.assign(cam, { x: 0, y: 0, follow: null, s: Math.max(1, Math.floor(Math.min((board?.width ?? UNSEEN) / VIEW_ART.w, (board?.height ?? UNSEEN) / VIEW_ART.h))) });
+  board?.addEventListener("contextlost", () => (lost = true));
+  void (async () => {
+    out.push(`F3c-b2 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · board ${board?.width}x${board?.height} s ${cam.s} · cap ${CAP ? "60" : "off"} · gates: frame p95 <= ${GATE.p95Ms} ms, dropped <= ${GATE.droppedPct}%, look <= ${GATE.mb} MB, no context loss, >= ${FLOOR} frames`);
+    const still = await run("still", 0), panel = stats(gaps.slice(1)).p50;
+    const range = pinch(play.cell);
+    out.push(`zoom walks s ${range.hi} down to ${range.lo} and back (Test's pinch range for ${CELL > 0 ? CELL : play.cell.w} px cells at ${f1(range.kx)} board px per CSS px), one level each ${ZOOM_MS} ms once built, then floor: a pan at s ${range.lo}; look MB is the driver's count, the row's largest`, `panel ${f1(panel)} ms (the median gap of still); dropped = a gap over ${DROP.panel} x panel; hitch = a gap over ${HITCH_X} x panel`, still, await run("pan", panel), await run("zoom", panel), await run("floor", panel), `context lost: ${lost ? "yes" : "no"}`);
+    const pre = Object.assign(document.createElement("pre"), { textContent: out.join("\n") });
+    pre.style.cssText = "position:fixed;left:0;right:0;bottom:0;margin:0;padding:8px;background:#000c;color:#fff;font:11px monospace;white-space:pre-wrap;user-select:text;z-index:9";
+    document.body.append(pre);
+  })();
+};
+ready();
```

## Open CEO question (CoS raises it with the phone tables; **F3c-b2's merge waits on his answer**; QA's must-fix on F3c-b2t r1)
The page now has a **floor** row: it pans at the farthest zoom-out Test allows with 48 px tiles (the biggest picture the look ever has to colour). F3c-b2's open point 5 said that view costs "about 10 ms for the look pass alone"; that was the zoom row's mixed number. Held and panned at that zoom it is worse. Headless on the desktop test machine (a phone is likely slower; the verify's own run):

| Test | Frame p95 | Look p95 | Dropped | Gate | Result |
|---|---|---|---|---|---|
| `?cell=48` (the zoom-out floor, 391 × 665 art px) | 18.1 ms | 17.0 ms | 0.3% | frame p95 ≤ 8.3 ms, dropped ≤ 1% | FAIL |
| `?cell=48&kx=3` (a phone-sized 1170 px board, floor `s` 3, the same 391 × 665 art px) | 15.6 ms | 15.3 ms | 0.3% | frame p95 ≤ 8.3 ms, dropped ≤ 1% | FAIL |

At the normal play zoom the same pages pass (pan row frame p95 4.4–5.8 ms in all four sets). So the likely picture on the phones is: play at the normal zoom is fine; panning while zoomed all the way out with big tiles is too slow.

Exact wording for the CEO:

> If panning at the farthest zoom-out with big tiles misses the 8.3 ms frame gate on the phones, should F3c-b2 merge now with the fix in a later step, or wait for the fix?
>
> What this means in plain words: the sunny look takes about 15.3 to 17.0 ms of every frame at the farthest zoom-out with big tiles (on the desktop test machine; a phone may be slower), and a smooth frame has about 8 ms. Everything else passes on the desktop test machine: the normal zoom, the memory limit and the table builds. The fix would be a cheaper way to colour the biggest picture (for example colouring it at a lower detail), or a closer farthest zoom-out while the look is on; it is a separate step. "Merge now" turns the look on for everyone in Test and exported games, with a slower pan at that one zoom until the fix; "wait" holds the look back until the fix is done.

Until he answers, and until the phone rows are in, F3c-b2 does not merge. This replaces the two guides' disagreement: F3c-b2's checklist says any failed row stops the merge, and its open point 5 says the fix goes to a later step; his answer decides which one holds, and CoS passes it to QA. The CEO's other question (does the CEO's Ruling 10, the 8 ms rule, cover the one-time table build) stays in F3c-b2's guide.

## Acceptance
- Both blobs equal the Files table; nothing else changed.
- `npm ci && npm run green` exits 0 at 1356, 0 failing (unchanged); `check:diff` findings 0; `eslint --max-warnings 0` clean; `tsc -p tools/tsconfig.json`: no error in `tools/f3c-b-trial` (tsc errors in tools/f3c-b-trial: 0); Rule 8 scan 0.
- `node tools/f3c-b-trial/build.ts <out>` writes `index.html` with the trial tag, `trial.json`, `tools/f3c-b-trial/trial.js` and `tools/f3c-trial/table.js`; opened headless (390 × 844, dpr 3) it prints the four rows (still, pan, zoom, floor) for plain, `?cap=60` and `?cell=48`, and for `?cell=48&kx=3` at 1170 × 2160, dpr 1. The 12 still, pan and zoom rows PASS; the floor rows print their numbers (on EA's desktop the two `?cell=48` sets FAIL it, which is the finding in § Open CEO question; report what your machine prints and never tune the page or its gate to make a row pass).

## Must NOT
No edits outside the two files. Nothing in `src/**`, `tests/**`, `tools/play-stage/**`, `tools/f3c-trial/**`, `data/**`, `fixtures/**`, `docs/**`, any kit folder, `package.json` or `package-lock.json`. No bare literal default (`?? 0`). Never publish the page. Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Decisions note (Law 12)
Name every default you keep: `GATE` (the CEO's Ruling 10: 8.3 ms, 1%, 8 MB), `HITCH_X` 2, `HZ60_MS` 1000/60, `UNSEEN` 0, `S_MIN` 1, `PAN_SPAN` 0.5, `VIEW_ART` 160 × 112, `SETTLE` 5, `ZOOM_TOP` 6 (Test's zoom ceiling per CSS px, as in `zoomAt`), `ZOOM_MS` 300, `PAN_MS` 3000, `MB` 2^20, `CONDS` (still 10 s, pan 6 s, zoom 10 s, floor 6 s, each extended to 600 frames), `LOOK_PUTS` 3, `CELL` and `KX` (0 when absent: the project's cell, the measured kx).

## EA trial record
EA trialled this guide locally (not on GitHub): trial commit `395dd77e3ded09bd090dc4afbe2f2cd0a4b415fd`, tree `a05db9cee9017acdd5a060688195e78b199444d9`, on F3c-b2's r2 trial commit `c0495d289a931a2e2533098a9387887ecb2db60b`. 141 counted lines. Fresh-clone verify (main + F3c-b1 + F3c-b2 + this patch): counted paths match, green 1356/1356, lint, check:diff and Rule 8 clean, trial build exit 0, headless rows (the run inside the verify, with the green and the build on the same machine):
```text
=== plain at 390x844 dpr 3
F3c-b2 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms once built, then floor: a pan at s 3; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 601 | frame p50 4.1 p95 6.1 max 7.9 | look p95 5.2 (405 graded, 190 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 7 slices, worst slice 4.1 ms | 1.1 MB | PASS
pan 600 | frame p50 4.0 p95 5.8 max 10.1 | look p95 4.9 (427 graded, 173 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.1 MB | PASS
zoom 601 | frame p50 1.3 p95 2.6 max 7.6 | look p95 2.0 (315 graded, 282 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 4 in 8 slices, worst slice 4.0 ms | 1.2 MB | PASS
floor 600 | frame p50 2.5 p95 3.6 max 4.6 | look p95 2.7 (428 graded, 172 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.2 MB | PASS
errors: 0 
=== ?cap=60 at 390x844 dpr 3
F3c-b2 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap 60 · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms once built, then floor: a pan at s 3; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 602 | frame p50 4.2 p95 6.2 max 12.4 | look p95 5.3 (406 graded, 190 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 7 slices, worst slice 4.0 ms | 1.1 MB | PASS
pan 600 | frame p50 4.0 p95 5.8 max 6.8 | look p95 5.1 (418 graded, 182 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.1 MB | PASS
zoom 601 | frame p50 1.3 p95 2.5 max 4.7 | look p95 2.0 (316 graded, 281 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 4 in 8 slices, worst slice 4.1 ms | 1.2 MB | PASS
floor 600 | frame p50 2.5 p95 3.6 max 4.2 | look p95 2.7 (422 graded, 178 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.2 MB | PASS
errors: 0 
=== ?cell=48 at 390x844 dpr 3
F3c-b2 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 6 down to 1 and back (Test's pinch range for 48 px cells at 1.0 board px per CSS px), one level each 300 ms once built, then floor: a pan at s 1; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 601 | frame p50 4.1 p95 5.8 max 13.1 | look p95 4.9 (406 graded, 190 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 6 slices, worst slice 4.1 ms | 1.1 MB | PASS
pan 600 | frame p50 3.8 p95 5.3 max 12.0 | look p95 4.6 (417 graded, 183 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.1 MB | PASS
zoom 601 | frame p50 1.4 p95 5.2 max 17.6 | look p95 10.6 (302 graded, 273 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 5 in 31 slices, worst slice 4.1 ms | 5.2 MB | PASS
floor 600 | frame p50 11.4 p95 18.1 max 24.5 | look p95 17.0 (435 graded, 165 reused) | dropped 2 (0.3%) @60Hz 2 | hitches 1 | fit builds 0 in 0 slices, worst slice 0.0 ms | 5.2 MB | FAIL
errors: 0 
=== ?cell=48&kx=3 at 1170x2160 dpr 1
F3c-b2 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms once built, then floor: a pan at s 3; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 601 | frame p50 3.4 p95 4.7 max 9.5 | look p95 3.9 (405 graded, 191 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 6 slices, worst slice 4.2 ms | 0.9 MB | PASS
pan 600 | frame p50 3.1 p95 4.4 max 5.9 | look p95 3.7 (430 graded, 170 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 0.9 MB | PASS
zoom 601 | frame p50 1.5 p95 5.3 max 17.3 | look p95 6.7 (313 graded, 232 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 19 in 75 slices, worst slice 4.3 ms | 7.9 MB | PASS
floor 600 | frame p50 10.7 p95 15.6 max 19.6 | look p95 15.3 (435 graded, 165 reused) | dropped 2 (0.3%) @60Hz 2 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 7.2 MB | FAIL
errors: 0 
rows PASS 14 of 16
floor pan rows PASS 2 FAIL 2 of 4
```

## Hand-back sections
Green (head sha and tree, the count lines and the gate exit codes), tsc (lines in `tools/f3c-b-trial`: none), Rule 8 scan, Size, Blobs, Trial page (its headless tables for the four sets above; not the phone rows, which the CEO sends), Decisions (Law 12), Helpers & self-review (every helper agent, script and one-off command file, one line each). No local paths: `python3 handoff/steps/tests/step-f3c-b2/handback-paths.py handback/step-f3c-b2t` prints `handback paths: 0 hits`.
