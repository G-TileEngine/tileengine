# step-f3c-b2t: the phone trial page for the sunny look on the GPU (r3; maker overhaul plan F3c, § (i))

Step id: step-f3c-b2t          Revision: r3 (EA kit, 2026-12-10; rebased onto step-f3c-b2 r3, the GPU look. r2 got QA's OK and was served; its tables on the CEO's phones, QA `docs/qa/step-f3c-b2-phone-tables.md` sha256 `7838dd0606cd7760d42edb969b093ad9438f659fbe7cd58a1382bcf924fa72b4`, failed F3c-b2 r2 and showed the r2 panel and dropped figures were not honest (the panel came from the still row, which the look itself slowed))
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main after F3c-b2 r3 merges**, or for the phone run before that merge, F3c-b2 r3's builder head. Its counted files must equal F3c-b2 r3's trial tree **`ef0ff09dca3f03db72773b596d394e4c90991185`** (commit `b0f5b00787669824d297673615ed0acd54918703`). EA stacked this trial on that commit and verified it on main `79e8bcfa` + F3c-b2 r3's patch + this patch. Green on that base: **1353 pass, 0 fail** (`tests/FLOOR` 1353; this step adds no test).
Branch: step/step-f3c-b2t-r3-chatA, from F3c-b2 r3's pushed branch head (`step/step-f3c-b2-r3-chatA`) after QA's OK on it, or from main after F3c-b2 r3 merges. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA), one QA review, a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-b2t-r3-chatA` only.
Hand-back location: handback/step-f3c-b2t/r3/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths).
Order note (for CoS): this page is what the CEO runs on the phones for F3c-b2 r3's merge, so it is built and (with the CEO's typed OK) published from this step's builder head before F3c-b2 merges; its own merge follows F3c-b2's. It replaces r2's files `tools/f3c-b-trial/build.ts` (unchanged) and `tools/f3c-b-trial/trial.ts` (rewritten); r2 was never merged, so on main both files are new.

> **Publishing needs the CEO's typed OK.** CoS publishes `node tools/f3c-b-trial/build.ts <out>` at the gh-pages subpath `f3c-b/`, replacing the r2 page. The phone rows decide F3c-b2 r3's merge.

Depends on (read only): F3c-b2 r3's guide `docs/maker/steps/step-f3c-b2.md` (sha256 `a8f9c64d35277665b91f168b0b5c0c5fde44908509ccaf343c26fb962a85d7d1`): Rulings 3, 6, 7, 11 and 15, § Phone-run checklist and § Open CEO questions. r2 of this guide on main, `docs/maker/steps/step-f3c-b2t.md` (sha256 `c0dda2a5056ee3c20ca24efafaab6e2224fdaa1b1cc12d39f8aa0695b9657a4e`), is replaced. The F3c-T guide (sha256 `8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9`; `tools/f3c-trial/table.ts`, reused unchanged). `tools/play-stage/camera-touch.ts` (`floorS`). BUILD_GUIDE.md (sha256 `d3c38669dbe2a0bb6ddbc6ba001a5bb81b9a1d7c1f095eab37483bc91d62f803`). handoff/HAND-BACK.md (sha256 `e10f93717a45e1aa90e21d41490b7d074e57e54a647e17313b1ca764983a629a`).
Kit: none (no test: `tools/` only, nothing counted against the floor). The hand-back path gate is F3c-b2's `handoff/steps/tests/step-f3c-b2/handback-paths.py`.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal
A page the CEO opens on his phones that times the GPU look in Test exactly as players get it and prints the table that decides F3c-b2 r3's merge: honest frame times and drops, where the look's time goes (upload, GL draw, composite, and the GPU's own time when the phone can say), the one-time GL setup against his 4 ms target, the same frames with the look off as a baseline, and a check that the phone's GPU draws the same colours as the JS reference.

## Rulings
1. **Scope.** Two files, `tools/f3c-b-trial/build.ts` (as r2, byte for byte) and `tools/f3c-b-trial/trial.ts` (r3). Nothing in `src/**` or `tests/**`; `tests/FLOOR` unchanged.
2. **Honest panel and drops (r3 (a)).** The panel is the median rAF gap over `IDLE_MS` (1 s) while Test idles, nothing drawn, before any row; a slow page can no longer widen its own threshold. Dropped = a gap over `DROP.panel` (1.5) × panel; hitch = over `HITCH_X` (2) × panel; `@60Hz` = a gap over `DROP.hz60` (25 ms), **the reference column** on a 120 Hz panel. The header prints the panel and its rate.
3. **The look's cost split (r3 (b)).** The page wraps `WebGL2RenderingContext.prototype.texImage2D` (upload: the art view and the mask), `drawArrays` (the GL draw call, CPU side) and `drawImage` on 2D contexts when the source is a GL canvas (composite: the GL canvas drawn back onto the art view), and sums each per rAF frame. Each row prints the p95 of the total and of each part over its graded frames, with the graded and reused counts. GPU time: with `EXT_disjoint_timer_query_webgl2` each GL draw is wrapped in a `TIME_ELAPSED_EXT` query, read when ready (a disjoint period discards it), and the row prints GPU p95; without it, `n/a`. CPU-side times do not include the GPU's own work, which shows in the frame gaps.
4. **GL setup against the 4 ms target (the CEO's rule).** `getContext("webgl2")` (context) and `compileShader`, `linkProgram`, `getProgramParameter` (compile and link) are timed. Work before the first rAF frame is printed as boot; work inside a frame is printed as the worst frame, with whether the phone compiles in parallel (`KHR_parallel_shader_compile`). `SETUP_MS` names the target (4) and backstop (8); the line is read with F3c-b2's Open CEO question 1, not gated.
5. **Rows and options (r3 (c), kept from r2).** still (forced redraws of a held view), pan (ping-pong across the map), zoom (every level of Test's pinch range, from its ceiling to the floor and back, one each `ZOOM_MS`), floor (a pan at the pinch floor): each at least `FLOOR` (600) drawn frames and its minimum time, gated, `CAP_MS` 30 s cap. `?cap=60` caps the page at 60 Hz; `?cell=48` walks the levels for 48 px cells; `?kx=` sets the backing px per CSS px. r2's slice columns are gone (r3 has no build slices).
6. **The look-off baseline (r3 (d)).** `?look=off` makes `getContext("webgl2")` return null, so Test takes F3c-b2's named fallback and draws the same frames ungraded through the same path. Its rows are the same-device baseline: the look's cost on that phone is the difference between the two tables.
7. **The on-device check.** After the rows, one graded frame's upload (the art view, read once with `getImageData`) and mask are captured, its GL output is read once with `readPixels`, and the JS reference (`sunTables` + `sunApply` from sun.ts, the sky band on as `SUN_SKY`) runs on the same input: the foot prints `GL vs the JS reference on this device (W×H art px): N px off by more than 2, worst M`. These two reads happen once, after the timed rows; `?look=off` prints `n/a`.
8. **Gate (unchanged, the CEO's Ruling 10):** frame p95 ≤ 8.3 ms, dropped ≤ 1%, look ≤ 8 MB (the driver's `sun.bytes`, the row's largest), no context loss, ≥ 600 frames, not capped.
9. **Named values (Law 12).** `GATE`, `SETUP_MS`, `HITCH_X`, `HZ60_MS`, `UNSEEN`, `S_MIN`, `PAN_SPAN`, `VIEW_ART`, `SETTLE`, `ZOOM_TOP`, `ZOOM_MS`, `PAN_MS`, `MB`, `IDLE_MS`, `OFF_BY` (2), `NS`, `CONDS`.
10. **Size.** 225 counted lines (build.ts 31, trial.ts 194); limit 237 (counted + 12; 400 is the hard gate). Over it, stop and report.
    The r2 limit of 152 that QA cited is replaced by 237: r3 measures a GPU look (cost split, GPU timer, GL setup, the on-device GL check), and Rule 8's braces alone add 24 lines.

## Files (every file's blob must equal this table)
| File | Change | Trial lines | Blob (trial) |
|---|---|---|---|
| `tools/f3c-b-trial/build.ts` | new on main (r2 never merged) | +31 −0 | `954e9090a04c96e5656a3bc25d4169238de32140` |
| `tools/f3c-b-trial/trial.ts` | new on main (r2 never merged) | +194 −0 | `c4362550515dafb51b106cef86285f5a41ea3c67` |

## The code (make exactly this)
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
index 0000000..c436255
--- /dev/null
+++ b/tools/f3c-b-trial/trial.ts
@@ -0,0 +1,194 @@
+/** F3c-b2 r3 phone trial: loaded before Test's own page in a dev build of tools/play-stage, so it times the look in Test exactly as players get it (the GPU pass of sun-gl.ts). Four conditions of at least 600 drawn frames each (still: forced redraws of a held view, so the unchanged-frame skip shows; pan: the camera ping-pongs, so every frame is graded; zoom: s walks every level Test's pinch allows, from its ceiling down to the pinch floor and back, one level each ZOOM_MS; floor: a pan held at the pinch floor, Test's largest view), then the table the CEO pastes.
+ * Per row the look's cost is split (CPU side: the art upload, the GL draw, the composite back onto the art view) with GPU time when the device has EXT_disjoint_timer_query_webgl2. ?cap=60 caps the page at 60 Hz; ?cell=48 walks the levels Test allows for 48 px cells; ?kx=3 takes a board with 3 backing px per CSS px; ?look=off denies WebGL2, so Test draws the same frames ungraded (the same-device baseline). After the rows, one graded frame is read back once and checked against the JS reference (sun.ts) on this device's GPU. */
+import { SUN_SKY } from "../../src/runtime/host/raf-driver.ts";
+import { sunApply, sunTables } from "../../src/runtime/render/sun.ts";
+import { floorS } from "../play-stage/camera-touch.ts";
+import { CAP_MS, DROP, FLOOR, dropped, ends, panK, stats } from "../f3c-trial/table.ts";
+/** The CEO's Ruling 10 look gates (F3c-T2/T3): frame p95, dropped share of gaps, look memory; a hitch is a gap over HITCH_X panel intervals; GL setup is judged at SETUP_MS (the CEO's 4 ms target; 8 ms is his backstop). */
+export const GATE = { p95Ms: 8.3, droppedPct: 1, mb: 8 } as const, SETUP_MS = { target: 4, backstop: 8 } as const, HITCH_X = 2, HZ60_MS = 1000 / 60, UNSEEN = 0, S_MIN = 1, PAN_SPAN = 0.5, VIEW_ART = { w: 160, h: 112 }, SETTLE = 5, ZOOM_TOP = 6, ZOOM_MS = 300, PAN_MS = 3000, MB = 2 ** 20, IDLE_MS = 1000, OFF_BY = 2, NS = 1e6;
+export const CONDS = { still: 10_000, pan: 6_000, zoom: 10_000, floor: 6_000 } as const;
+type Cam = { x: number; y: number; s: number; follow: unknown };
+type Host = { __driver?: { touch(): void; readonly stats: { readonly draws: number }; readonly sun: { readonly passes: number; readonly skips: number; readonly bytes: number } }; __cam?: Cam; __hud?: { hideBanner(): void }; __play?: { followId: unknown; readonly cell: { readonly w: number; readonly h: number }; readonly world: { readonly grid: { readonly cols: number } } } };
+type Fn = (this: unknown, ...a: unknown[]) => unknown;
+type Gl2 = WebGL2RenderingContext & { gpu?: { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null };
+const host = window as unknown as Host, q = new URLSearchParams(location.search), CAP = q.get("cap") === "60", CELL = Number(q.get("cell")), KX = Number(q.get("kx")), OFF = q.get("look") === "off";
+const ms: number[] = [], gaps: number[] = [], out: string[] = [], part = { up: [] as number[], draw: [] as number[], comp: [] as number[], look: [] as number[], gpu: [] as number[], setup: [] as number[], ctx: [] as number[] };
+const cur = { up: 0, draw: 0, comp: 0, setup: 0, ctx: 0 }, gls = new WeakSet<object>(), pend: [Gl2, WebGLQuery][] = [], check: { want: boolean; w?: number; h?: number; art?: Uint8ClampedArray; mask?: Uint8Array; out?: Uint8Array } = { want: false };
+let last = 0, ran = 0, size = "", calm = 0, lost = false, mb = 0, gpuOn = false, par = false, boot = 0;
+/** Wraps a prototype method; `around` runs it and may time it. */
+const wrap = (proto: object, name: string, around: (call: () => unknown, self: unknown, a: unknown[]) => unknown): void => {
+  const fn = (proto as Record<string, Fn>)[name];
+  if (fn !== undefined) {
+    (proto as Record<string, Fn>)[name] = function (this: unknown, ...a: unknown[]): unknown { return around(() => fn.apply(this, a), this, a); };
+  }
+};
+const timed = (key: keyof typeof cur, call: () => unknown): unknown => {
+  const t0 = performance.now(), r = call();
+  cur[key] += performance.now() - t0;
+  return r;
+};
+for (const C of [OffscreenCanvas, HTMLCanvasElement]) wrap(C.prototype, "getContext", (call, self, a) => (a[0] !== "webgl2" ? call() : OFF ? null : (gls.add(self as object), timed("ctx", call))));
+const P = WebGL2RenderingContext.prototype;
+for (const name of ["compileShader", "linkProgram", "getProgramParameter"]) wrap(P, name, (call) => timed("setup", call));
+wrap(P, "texImage2D", (call, _, a) => {
+  if (check.want && a.length === 6) {
+    [check.w, check.h, check.art] = [(a[5] as OffscreenCanvas).width, (a[5] as OffscreenCanvas).height, ((a[5] as OffscreenCanvas).getContext("2d") as OffscreenCanvasRenderingContext2D).getImageData(0, 0, (a[5] as OffscreenCanvas).width, (a[5] as OffscreenCanvas).height).data];
+  }
+  if (check.want && a.length === 9) {
+    check.mask = (a[8] as Uint8Array).slice();
+  }
+  return timed("up", call);
+});
+wrap(P, "drawArrays", (call, self) => {
+  const gl = self as Gl2;
+  if (gl.gpu === undefined) {
+    gl.gpu = gl.getExtension("EXT_disjoint_timer_query_webgl2") as NonNullable<Gl2["gpu"]> | null;
+  }
+  const ext = gl.gpu ?? null, qy = ext === null ? null : gl.createQuery();
+  if (ext !== null && qy !== null) {
+    gl.beginQuery(ext.TIME_ELAPSED_EXT, qy);
+  }
+  const r = timed("draw", call);
+  if (ext !== null && qy !== null) {
+    gl.endQuery(ext.TIME_ELAPSED_EXT);
+    pend.push([gl, qy]);
+  }
+  gpuOn ||= ext !== null;
+  par ||= gl.getExtension("KHR_parallel_shader_compile") !== null;
+  /** The one checked frame: read the GL output back once, after its draw. */
+  if (check.want && check.w !== undefined && check.h !== undefined) {
+    check.out = new Uint8Array(check.w * check.h * 4);
+    check.want = false;
+    gl.readPixels(0, 0, check.w, check.h, gl.RGBA, gl.UNSIGNED_BYTE, check.out);
+  }
+  return r;
+});
+for (const P2 of [OffscreenCanvasRenderingContext2D.prototype, CanvasRenderingContext2D.prototype]) wrap(P2, "drawImage", (call, _, a) => (gls.has(a[0] as object) ? timed("comp", call) : call()));
+/** GPU time per GL draw, read once the query is ready (a disjoint period throws it away). */
+const poll = (): void => {
+  for (const [gl, qy] of pend.splice(0)) {
+    if (gl.gpu === null || gl.gpu === undefined || !gl.getQueryParameter(qy, gl.QUERY_RESULT_AVAILABLE)) {
+      pend.push([gl, qy]);
+    }
+    else {
+      if (!(gl.getParameter(gl.gpu.GPU_DISJOINT_EXT) as boolean)) {
+        part.gpu.push((gl.getQueryParameter(qy, gl.QUERY_RESULT) as number) / NS);
+      }
+      gl.deleteQuery(qy);
+    }
+  }
+};
+const raf = window.requestAnimationFrame.bind(window);
+window.requestAnimationFrame = (cb: FrameRequestCallback): number => raf(function tick(t: number): void {
+  if (CAP && t - ran < HZ60_MS - 1) {
+    raf(tick);
+    return;
+  }
+  ran = t;
+  gaps.push(last > 0 ? t - last : 0);
+  last = t;
+  /** GL work before the first frame (the driver makes its context while the page loads) is boot, not a frame. */
+  boot += cur.ctx + cur.setup;
+  Object.assign(cur, { up: 0, draw: 0, comp: 0, setup: 0, ctx: 0 });
+  const s0 = performance.now();
+  cb(t);
+  ms.push(performance.now() - s0);
+  mb = Math.max(mb, (host.__driver?.sun.bytes ?? UNSEEN) / MB);
+  if (cur.up + cur.draw + cur.comp > 0) {
+    part.up.push(cur.up);
+    part.draw.push(cur.draw);
+    part.comp.push(cur.comp);
+    part.look.push(cur.up + cur.draw + cur.comp);
+  }
+  if (cur.setup > 0) {
+    part.setup.push(cur.setup);
+  }
+  if (cur.ctx > 0) {
+    part.ctx.push(cur.ctx);
+  }
+  Object.assign(cur, { up: 0, draw: 0, comp: 0, setup: 0, ctx: 0 });
+  poll();
+});
+const f1 = (v: number): string => v.toFixed(1), p95 = (xs: readonly number[]): string => (xs.length === 0 ? "n/a" : f1(stats(xs).p95));
+/** Test's pinch range (camera-touch.ts zoomAt): the floor for this cell (?cell, else the project's) to ZOOM_TOP per CSS px, at the board's backing px per CSS px (kx, as Test's touch box measures it). */
+const pinch = (cell: { readonly w: number; readonly h: number } | undefined): { lo: number; hi: number; kx: number } => {
+  const board = document.querySelector("canvas"), kx = KX > 0 ? KX : (board?.width ?? S_MIN) / (board?.getBoundingClientRect().width ?? S_MIN), lo = floorS(kx, CELL > 0 ? { w: CELL, h: CELL } : cell);
+  return { lo, hi: Math.max(lo, Math.ceil(ZOOM_TOP * kx)), kx };
+};
+const row = (cond: string, frames: number, capped: boolean, panel: number, skips: number): string => {
+  const f = stats(ms), g = gaps.slice(1), drop = dropped(g, DROP.panel * panel), hitch = dropped(g, HITCH_X * panel), pct = g.length > 0 ? (100 * drop) / g.length : 0;
+  const pass = f.p95 <= GATE.p95Ms && pct <= GATE.droppedPct && mb <= GATE.mb && !lost && frames >= FLOOR && !capped;
+  return `${cond} ${frames} | frame p50 ${f1(f.p50)} p95 ${f1(f.p95)} max ${f1(f.max)} | look p95 ${p95(part.look)} (upload ${p95(part.up)}, draw ${p95(part.draw)}, composite ${p95(part.comp)}; ${part.look.length} graded, ${skips} reused) | GPU p95 ${p95(part.gpu)} | dropped ${drop} (${f1(pct)}%) @60Hz ${dropped(g, DROP.hz60)} | hitches ${hitch} | ${f1(mb)} MB | ${pass ? "PASS" : "FAIL"}${capped ? " CAPPED" : ""}`;
+};
+const run = (cond: keyof typeof CONDS, panel: number): Promise<string> => new Promise((done) => {
+  const d = host.__driver, cam = host.__cam, play = host.__play, { lo, hi } = pinch(play?.cell), start = performance.now(), d0 = d?.stats.draws ?? UNSEEN, k0 = d?.sun.skips ?? UNSEEN;
+  for (const a of [ms, gaps, part.up, part.draw, part.comp, part.look, part.gpu]) a.length = 0;
+  mb = 0;
+  let k = 0, since = start;
+  const step = (): void => {
+    const el = performance.now() - start, frames = (d?.stats.draws ?? UNSEEN) - d0, state = ends(el, frames, CONDS[cond], true, FLOOR, CAP_MS);
+    if (cam !== undefined && play !== undefined && (cond === "pan" || cond === "floor")) {
+      [cam.s, cam.x] = [cond === "floor" ? lo : cam.s, panK(el, PAN_MS) * play.world.grid.cols * play.cell.w * PAN_SPAN];
+    }
+    if (cam !== undefined && cond === "zoom" && performance.now() - since >= ZOOM_MS) {
+      [k, since] = [(k + 1) % Math.max(S_MIN, 2 * (hi - lo)), performance.now()];
+    }
+    if (cam !== undefined && cond === "zoom") {
+      cam.s = hi - Math.min(k, 2 * (hi - lo) - k);
+    }
+    d?.touch();
+    if (state === "run") {
+      raf(step);
+      return;
+    }
+    done(row(cond, frames, state === "capped", panel, (d?.sun.skips ?? UNSEEN) - k0));
+  };
+  raf(step);
+});
+const wait = (msOf: number): Promise<void> => new Promise((ok) => setTimeout(ok, msOf));
+/** One graded frame of this device's GPU against the JS reference: px off by more than OFF_BY in any channel. */
+const verdict = async (cell: { readonly w: number; readonly h: number }): Promise<string> => {
+  check.want = !OFF;
+  host.__driver?.touch();
+  await wait(IDLE_MS);
+  const { w, h, art, mask, out: gl } = check;
+  if (w === undefined || h === undefined || art === undefined || mask === undefined || gl === undefined) return `GL vs the JS reference: n/a (${OFF ? "look off" : "no graded frame"})`;
+  sunApply(art, sunTables(w, h, cell.w, cell.h, SUN_SKY), mask);
+  let off = 0, worst = 0;
+  for (let i = 0; i < w * h; i += 1) {
+    const d = Math.max(...[0, 1, 2].map((c) => Math.abs((art[i * 4 + c] ?? UNSEEN) - (gl[((h - 1 - Math.floor(i / w)) * w + (i % w)) * 4 + c] ?? UNSEEN))));
+    [off, worst] = [off + (d > OFF_BY ? 1 : 0), Math.max(worst, d)];
+  }
+  return `GL vs the JS reference on this device (${w}x${h} art px): ${off} px off by more than ${OFF_BY}, worst ${worst} (U4 asks 0)`;
+};
+const ready = (): void => {
+  const d = host.__driver, cam = host.__cam, play = host.__play, box = document.querySelector("canvas"), now = `${box?.width}x${box?.height}`;
+  /** The board's backing settles after the first resize; start once it held for SETTLE checks. */
+  calm = now === size ? calm + 1 : 0;
+  size = now;
+  if (d === undefined || cam === undefined || play === undefined || d.stats.draws === 0 || calm < SETTLE) {
+    setTimeout(ready, 200);
+    return;
+  }
+  host.__hud?.hideBanner();
+  play.followId = null;
+  /** The kit smoke's zoom: the largest s that still shows VIEW_ART art px. */
+  Object.assign(cam, { x: 0, y: 0, follow: null, s: Math.max(1, Math.floor(Math.min((box?.width ?? UNSEEN) / VIEW_ART.w, (box?.height ?? UNSEEN) / VIEW_ART.h))) });
+  box?.addEventListener("contextlost", () => (lost = true));
+  void (async () => {
+    /** The panel: the median rAF gap while Test idles (nothing drawn), so a slow page cannot widen its own drop threshold. */
+    gaps.length = 0;
+    await wait(IDLE_MS);
+    const panel = stats(gaps.slice(1)).p50, range = pinch(play.cell), setup = part.setup, worst = (xs: readonly number[]): string => (xs.length === 0 ? "none in a frame" : `${f1(Math.max(...xs))} ms`);
+    out.push(`F3c-b2 r3 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · board ${box?.width}x${box?.height} s ${cam.s} · cap ${CAP ? "60" : "off"} · look ${OFF ? "off (WebGL2 denied: the same frames ungraded)" : "on (GPU)"} · gates: frame p95 <= ${GATE.p95Ms} ms, dropped <= ${GATE.droppedPct}%, look <= ${GATE.mb} MB, no context loss, >= ${FLOOR} frames`,
+      `panel ${f1(panel)} ms (${panel > 0 ? Math.round(1000 / panel) : 0} Hz, the median rAF gap while Test idles); dropped = a gap over ${DROP.panel} x panel; hitch = a gap over ${HITCH_X} x panel; @60Hz = a gap over ${DROP.hz60} ms`,
+      `GL setup (the CEO's target ${SETUP_MS.target} ms, backstop ${SETUP_MS.backstop} ms): ${f1(boot)} ms at boot before any frame; in frames: context ${worst(part.ctx)}, compile and link worst ${worst(setup)} over ${setup.length} frames (parallel compile ${par ? "yes" : "no"}); GPU timer ${gpuOn ? "EXT_disjoint_timer_query_webgl2" : "n/a"}`,
+      `zoom walks s ${range.hi} down to ${range.lo} and back (Test's pinch range for ${CELL > 0 ? CELL : play.cell.w} px cells at ${f1(range.kx)} board px per CSS px), one level each ${ZOOM_MS} ms; floor: a pan at s ${range.lo}; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)`);
+    for (const cond of Object.keys(CONDS) as (keyof typeof CONDS)[]) out.push(await run(cond, panel));
+    out.push(await verdict(play.cell), `context lost: ${lost ? "yes" : "no"}`);
+    const pre = Object.assign(document.createElement("pre"), { textContent: out.join("\n") });
+    pre.style.cssText = "position:fixed;left:0;right:0;bottom:0;margin:0;padding:8px;background:#000c;color:#fff;font:11px monospace;white-space:pre-wrap;user-select:text;z-index:9";
+    document.body.append(pre);
+  })();
+};
+ready();
```

## Acceptance
- Both files' blobs equal the Files table; nothing else changed; `tests/FLOOR` 1353.
- `npm ci && npm run green` exits 0 at 1353, 0 failing; check:diff findings 0; Rule 8 scan 0; `eslint --max-warnings 0` clean; `tsc -p tools/tsconfig.json`: no error in `tools/f3c-b-trial`.
- `node tools/f3c-b-trial/build.ts <out>` exits 0 and writes `trial.json` with the commit; the page headless (plain, `?cap=60`, `?cell=48`, `?look=off`, `?cell=48&kx=3`, plain at 360) prints its table, every row with ≥ 600 frames, the GL check 0 px off by more than 2 (n/a with the look off), no page error.

## Must NOT
No edits outside the two files. Nothing in `src/**`, `tests/**`, `tools/f3c-trial/**`, `tools/play-stage/**`, `docs/**`, any kit folder, the root `package.json` or `package-lock.json`. No dependency. Never publish the page (CoS does, after the CEO's typed OK).

## EA trial record
Trial commit `a30eca29c3dc2755a20f49d837298a435e4bd958`, tree `18217b5ff78c6a69193529e4b592b8b361f79053`, stacked on F3c-b2 r3's trial commit `b0f5b00787669824d297673615ed0acd54918703`; the fresh-clone verify applied both patches with `git am` on `79e8bcfa`. Green 1353/1353. Headless desktop Chrome, SwiftShader GL (**proxy only**: a desktop CPU doing the GPU's work):
```text
PROXY ONLY: headless desktop Chrome, SwiftShader GL (software GPU), not a phone. Rows from the EA fresh-clone run of the F3c-b2t r3 trial page; the phone row decides.

=== plain at 390x844 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 4.2 ms at boot before any frame; in frames: context none in a frame, compile and link worst 3.2 ms over 1 frames (parallel compile no); GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.1 p95 4.1 max 39.0 | look p95 3.0 (upload 0.6, draw 0.1, composite 2.5; 407 graded, 193 reused) | GPU p95 n/a | dropped 1 (0.2%) @60Hz 1 | hitches 0 | 0.9 MB | PASS
pan 600 | frame p50 3.1 p95 4.2 max 10.4 | look p95 3.2 (upload 0.5, draw 0.1, composite 2.7; 416 graded, 184 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
zoom 600 | frame p50 1.9 p95 3.6 max 5.6 | look p95 2.4 (upload 0.3, draw 0.1, composite 2.1; 319 graded, 281 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
floor 600 | frame p50 2.3 p95 3.0 max 13.2 | look p95 2.3 (upload 0.4, draw 0.1, composite 2.0; 430 graded, 170 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.4 MB | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0 
=== ?cap=60 at 390x844 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap 60 · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 5.0 ms at boot before any frame; in frames: context none in a frame, compile and link worst 4.6 ms over 1 frames (parallel compile no); GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.1 p95 3.9 max 28.0 | look p95 3.0 (upload 0.5, draw 0.0, composite 2.6; 407 graded, 193 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
pan 600 | frame p50 3.0 p95 3.8 max 16.2 | look p95 2.8 (upload 0.5, draw 0.1, composite 2.5; 424 graded, 176 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
zoom 601 | frame p50 1.6 p95 3.4 max 6.5 | look p95 2.4 (upload 0.3, draw 0.1, composite 2.1; 314 graded, 287 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
floor 600 | frame p50 2.3 p95 3.1 max 6.4 | look p95 2.3 (upload 0.4, draw 0.0, composite 2.0; 431 graded, 169 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.4 MB | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0 
=== ?cell=48 at 390x844 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 3.8 ms at boot before any frame; in frames: context none in a frame, compile and link worst 3.5 ms over 1 frames (parallel compile no); GPU timer n/a
zoom walks s 6 down to 1 and back (Test's pinch range for 48 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 1; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.2 p95 4.0 max 4.8 | look p95 2.9 (upload 0.5, draw 0.1, composite 2.5; 407 graded, 193 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
pan 600 | frame p50 3.1 p95 3.8 max 6.1 | look p95 2.9 (upload 0.5, draw 0.1, composite 2.5; 424 graded, 176 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
zoom 601 | frame p50 1.8 p95 6.3 max 14.9 | look p95 7.6 (upload 1.2, draw 0.1, composite 6.3; 320 graded, 281 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.5 MB | PASS
floor 600 | frame p50 7.9 p95 9.5 max 24.9 | look p95 8.3 (upload 1.5, draw 0.1, composite 6.9; 425 graded, 175 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.5 MB | FAIL
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0 
=== ?look=off at 390x844 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look off (WebGL2 denied: the same frames ungraded) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 0.0 ms at boot before any frame; in frames: context none in a frame, compile and link worst none in a frame over 0 frames (parallel compile no); GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 0.7 p95 1.1 max 1.3 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 193 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
pan 600 | frame p50 0.7 p95 1.0 max 1.8 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 178 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
zoom 601 | frame p50 0.6 p95 1.0 max 1.2 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 285 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.9 MB | PASS
floor 600 | frame p50 0.7 p95 1.0 max 1.8 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 183 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.4 MB | PASS
GL vs the JS reference: n/a (look off)
context lost: no
errors: 0 
=== ?cell=48&kx=3 at 1170x2160 dpr 1
F3c-b2 r3 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 3.5 ms at boot before any frame; in frames: context none in a frame, compile and link worst 3.7 ms over 1 frames (parallel compile no); GPU timer n/a
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 2.7 p95 3.7 max 10.7 | look p95 2.7 (upload 0.5, draw 0.1, composite 2.4; 408 graded, 193 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.6 MB | PASS
pan 600 | frame p50 2.6 p95 3.4 max 6.6 | look p95 2.5 (upload 0.4, draw 0.1, composite 2.2; 420 graded, 180 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.6 MB | PASS
zoom 600 | frame p50 2.0 p95 5.8 max 14.6 | look p95 5.3 (upload 0.6, draw 0.1, composite 4.7; 322 graded, 278 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.5 MB | PASS
floor 600 | frame p50 7.9 p95 9.5 max 19.6 | look p95 8.1 (upload 1.5, draw 0.1, composite 6.8; 424 graded, 176 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 3.5 MB | FAIL
GL vs the JS reference on this device (391x661 art px): 0 px off by more than 2, worst 1 (U4 asks 0)
context lost: no
errors: 0 
=== plain at 360x800 dpr 3
F3c-b2 r3 · X11; Linux x86_64 · dpr 3 · board 360x620 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup (the CEO's target 4 ms, backstop 8 ms): 4.0 ms at boot before any frame; in frames: context none in a frame, compile and link worst 3.8 ms over 1 frames (parallel compile no); GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.0 p95 3.8 max 17.5 | look p95 2.9 (upload 0.5, draw 0.1, composite 2.4; 407 graded, 193 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | PASS
pan 600 | frame p50 3.1 p95 4.0 max 27.6 | look p95 3.0 (upload 0.5, draw 0.1, composite 2.5; 420 graded, 180 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | PASS
zoom 601 | frame p50 1.6 p95 3.6 max 15.9 | look p95 2.5 (upload 0.3, draw 0.1, composite 2.3; 313 graded, 288 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | PASS
floor 600 | frame p50 2.3 p95 3.2 max 14.4 | look p95 2.3 (upload 0.4, draw 0.1, composite 2.0; 429 graded, 171 reused) | GPU p95 n/a | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | PASS
GL vs the JS reference on this device (121x207 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
context lost: no
errors: 0 
rows PASS 22 of 24
GL vs the JS reference lines with 0 px off: 5 of 5 (the look=off set prints n/a)
```
**Publish commit:** EA's local build of this page (`node tools/f3c-b-trial/build.ts <out> a30eca29c3dc2755a20f49d837298a435e4bd958`) wrote `trial.json` with commit `a30eca29c3dc2755a20f49d837298a435e4bd958`; it is held in the share folder's `pages-f3c-b/`, **not published**. CoS publishes from this step's builder head (its `trial.json` names that commit), after the CEO's typed OK.

## Hand-back sections
Green (head sha and tree, the summary only), Size (numstat against the limit), Blobs, the trial build line (`trial.json` with the commit), the headless table (proxy only), Decisions (Law 12), Helpers & self-review. No local paths: `python3 handoff/steps/tests/step-f3c-b2/handback-paths.py handback/step-f3c-b2t` prints `handback paths: 0 hits`.
