# step-f3c-b2t: the phone trial page for the sunny look on the GPU (r5; maker overhaul plan F3c, § (i))

Step id: step-f3c-b2t          Revision: r5 (EA kit, 2026-12-11; rebased onto step-f3c-b2 r5. r4 got QA's OK (`docs/qa/step-f3c-b2-b2t-r4-kit-review.md`, sha256 `9643c603a51142ccf84bf9db404eba3eb488cbf47379a5053aa9cd1a460e0692`; hand-back review sha256 `b1d8b0afb0cf45087b56689be0cb0ca4e0805787534597fbb16e458444082b49`; served check sha256 `d57fb20f81c4aa3f7ab596889445ddb6e71dfadc7cb6a2746674343668858837`) and was served at gh-pages `f3c-b/` with the CEO's OK; its tables on his phones (QA `docs/qa/step-f3c-b2-r4-phone-tables.md`, sha256 `cbc2e63d0533590d8083311b8e0304e3a67da2ea707250a34790c87c5634b493`) failed F3c-b2 r4 on setup only. r5 reads F3c-b2 r5's fixes: the context reported as the accepted hitch, the worst other setup frame and the first graded frame against 8 ms, the fence waits, and a Test open 2 row; and it drops r4's pre-row floor frame, which was the zoomed-out blip on the S21 recording (F3c-b2 r5 Ruling 20). r4's PR #152 is superseded.)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main after F3c-b2 r5 merges**, or for the phone run before that merge, F3c-b2 r5's builder head. Its counted files must equal F3c-b2 r5's trial tree **`e08d7b21a31e92db6f128f3014dd9f64c42bffed`** (commit `26780a30802255434d30300eefdc531e7e8ccb00`). EA stacked this trial on that commit and verified it on main `80f42cbe` + F3c-b2 r5's patch + this patch. Green on that base: **1352 pass, 0 fail** (`tests/FLOOR` 1352; this step adds no test).
Branch: step/step-f3c-b2t-r5-chatA, from F3c-b2 r5's pushed branch head (`step/step-f3c-b2-r5-chatA`) after QA's OK on it, or from main after F3c-b2 r5 merges. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA), one QA review, a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-b2t-r5-chatA` only.
Hand-back location: handback/step-f3c-b2t/r5/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths).
Order note (for CoS): this page is what the CEO runs on the phones for F3c-b2 r5's merge, so it is built and (with the CEO's typed OK) published from this step's builder head before F3c-b2 merges; its own merge follows F3c-b2's. It replaces r4's files `tools/f3c-b-trial/build.ts` (unchanged) and `tools/f3c-b-trial/trial.ts` (extended); r2 to r4 never merged, so on main both files are new.

> **Publishing needs the CEO's typed OK.** CoS publishes `node tools/f3c-b-trial/build.ts <out>` at the gh-pages subpath `f3c-b/`, replacing the r4 page. The phone rows decide F3c-b2 r5's merge.

Depends on (read only): F3c-b2 r5's guide `docs/maker/steps/step-f3c-b2.md` (sha256 `398caa8a4e857b03ce4390bac96907fb7957732ceb0888645e2b55fe6dbfe453`): Rulings 3, 6, 7, 11 and 15–22 and § Phone-run checklist. r4 of this guide on main, `docs/maker/steps/step-f3c-b2t.md` (sha256 `2fe803a52a753e4e25f158908324c891627d5266b429e2f91fbb1361363ab612`), is replaced. The F3c-T guide (sha256 `8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9`; `tools/f3c-trial/table.ts`, reused unchanged). `tools/play-stage/camera-touch.ts` (`floorS`). BUILD_GUIDE.md (sha256 `d3c38669dbe2a0bb6ddbc6ba001a5bb81b9a1d7c1f095eab37483bc91d62f803`). handoff/HAND-BACK.md (sha256 `e10f93717a45e1aa90e21d41490b7d074e57e54a647e17313b1ca764983a629a`).
Kit: none (no test: `tools/` only, nothing counted against the floor). The hand-back path gate is F3c-b2's `handoff/steps/tests/step-f3c-b2/handback-paths.py`.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal
A page the CEO opens on his phones that times the GPU look in Test exactly as players get it and prints the table that decides F3c-b2 r5's merge: honest frame times and drops, where the look's time goes (upload, GL draw, composite, and the GPU's own time when the phone can say), the one-time GL setup stage by stage against the 8 ms backstop, zoom scale-step frames and GPU allocations, the board copy and a CPU clock probe for the look-off question, the same frames with the look off as a baseline, and a check that the phone's GPU draws the same colours as the JS reference.

## Rulings
1. **Scope.** Two files, `tools/f3c-b-trial/build.ts` (as r2, byte for byte) and `tools/f3c-b-trial/trial.ts` (r5). Nothing in `src/**` or `tests/**`; `tests/FLOOR` unchanged.
2. **Honest panel and drops (r3 (a)).** The panel is the median rAF gap over `IDLE_MS` (1 s) while Test idles, nothing drawn, before any row; a slow page can no longer widen its own threshold. Dropped = a gap over `DROP.panel` (1.5) × panel; hitch = over `HITCH_X` (2) × panel; `@60Hz` = a gap over `DROP.hz60` (25 ms), **the reference column** on a 120 Hz panel. The header prints the panel and its rate.
3. **The look's cost split (r3 (b)).** The page wraps `WebGL2RenderingContext.prototype.texSubImage2D` (upload: the art view and the mask, into the capacity textures), `drawArrays` (the GL draw call, CPU side) and `drawImage` on 2D contexts when the source is a GL canvas (composite: the GL canvas drawn back onto the art view), and sums each per rAF frame. Each row prints the p95 of the total and of each part over its graded frames, with the graded and reused counts. GPU time: with `EXT_disjoint_timer_query_webgl2` each GL draw is wrapped in a `TIME_ELAPSED_EXT` query, read when ready (a disjoint period discards it), and the row prints GPU p95; without it, `n/a`. CPU-side times do not include the GPU's own work, which shows in the frame gaps.
4. **GL setup per stage against the 8 ms backstop (r4; r5 per CoS's course change for the CEO).** The page tags each setup call with its stage from `SUN_STAGES` (`getContext` → context, `compileShader` → vs then fs, `linkProgram` → link, `getSyncParameter` → wait then settle, `getProgramParameter` → check, `texStorage2D` → alloc, a 1 × 1 `drawArrays` → warm; repeated calls of one stage merge) and times the call and the rAF frame it lands in. The header prints `GL setup, one stage per frame …: <stage> <call ms> in a <frame ms> ms frame, …`, then (r5) the context's frame as the accepted one-time hitch (reported, not gated), `worst other setup frame <ms> PASS|FAIL` and `first graded frame <ms> PASS|FAIL` (each PASS ≤ `SETUP_MS.backstop`, 8), boot ms before any frame, and whether the phone compiles in parallel.
5. **Rows and options (kept from r3).** still (forced redraws of a held view), pan (ping-pong across the map), zoom (every level of Test's pinch range, from its ceiling to the floor and back, one each `ZOOM_MS`), floor (a pan at the pinch floor): each at least `FLOOR` (600) drawn frames and its minimum time, gated, `CAP_MS` 30 s cap. `?cap=60` caps the page at 60 Hz; `?cell=48` walks the levels for 48 px cells; `?kx=` sets the backing px per CSS px.
5a. **New per-row columns (r4).** `GPU allocs`: `texStorage2D` calls during the row (must be 0: F3c-b2 r5 Ruling 16); `over 8 ms`: frames over the backstop; on the zoom row, `scale steps p95 … over N, other frames p95 …` (frames whose camera scale changed against the rest: QA's zoom-step check); `blit p95`: the scaled `drawImage` onto the board (a 2D context drawing an OffscreenCanvas); `cpu probe p50`: a fixed `PROBE_N` (200 000) step float loop run every `IDLE_MS` during the row (a phone clocking down shows as a slower probe); `4 ms target met|missed` (the CEO's target on the row's p95). Blit and probe answer F3c-b2 r5 Ruling 17 by comparing `?look=off` with plain on the same phone. `?cell` and `?kx` walk past the project's own pinch floor (the look's capacity hint, F3c-b2 r5 Ruling 16), so their GPU allocs are printed but not gated (r5: r4 showed the walked floor for a second before the rows, which was the S21 recording's zoomed-out blip, so that frame is gone).
5b. **Test open 2 (r5; F3c-b2 r5 Ruling 18).** After the rows, the page makes a second driver on the same page (as the maker's next Test makes after Back to maker), on a canvas off screen, for `AGAIN_MS` (3 s), and prints `Test open 2 (…): GL setup calls N, G graded + R reused of D drawn PASS|FAIL` (PASS: no setup call and every drawn frame graded or reused).
6. **The look-off baseline (r3 (d)).** `?look=off` makes `getContext("webgl2")` return null, so Test takes F3c-b2's named fallback and draws the same frames ungraded through the same path. Its rows are the same-device baseline: the look's cost on that phone is the difference between the two tables.
7. **The on-device check.** After the rows, one graded frame's upload (the art view, read once with `getImageData`) and mask are captured, its GL output is read once with `readPixels`, and the JS reference (`sunTables` + `sunApply` from sun.ts, the sky band on as `SUN_SKY`) runs on the same input: the foot prints `GL vs the JS reference on this device (W×H art px): N px off by more than 2, worst M`. These two reads happen once, after the timed rows; `?look=off` prints `n/a`.
8. **Gate (the CEO's Ruling 10, r3's plus one):** frame p95 ≤ 8.3 ms, dropped ≤ 1%, look ≤ 8 MB (the driver's `sun.bytes`, the row's largest), no context loss, ≥ 600 frames, not capped, and (r4) GPU allocs 0 (r5: except `?cell` and `?kx`). The 4 ms target is printed per row, not gated.
9. **Named values (Law 12).** `GATE`, `SETUP_MS`, `HITCH_X`, `HZ60_MS`, `UNSEEN`, `S_MIN`, `PAN_SPAN`, `VIEW_ART`, `SETTLE`, `ZOOM_TOP`, `ZOOM_MS`, `PAN_MS`, `MB`, `IDLE_MS`, `OFF_BY` (2), `NS`, `PROBE_N` (200 000), `CONDS`, `AGAIN_MS` (3000), `PAST`.
10. **Size.** 284 counted lines (build.ts 31, trial.ts 253); limit 296 (counted + 12; 400 is the hard gate). Over it, stop and report.
    r4's limit is replaced by 296 (counted + 12, the same rule): r5 adds the fence stages, the context and first-graded-frame verdicts and the Test open 2 row, and drops the pre-row floor frame.

## Files (every file's blob must equal this table)
| File | Change | Trial lines | Blob (trial) |
|---|---|---|---|
| `tools/f3c-b-trial/build.ts` | new on main (r2 never merged) | +31 −0 | `954e9090a04c96e5656a3bc25d4169238de32140` |
| `tools/f3c-b-trial/trial.ts` | new on main (r2 never merged) | +253 −0 | `767157d673929550d5bb2260be1de39ba468575a` |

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
index 0000000..767157d
--- /dev/null
+++ b/tools/f3c-b-trial/trial.ts
@@ -0,0 +1,253 @@
+/** F3c-b2 r5 phone trial: loaded before Test's own page in a dev build of tools/play-stage, so it times the look in Test exactly as players get it (the GPU pass of sun-gl.ts). Four conditions of at least 600 drawn frames each (still: forced redraws of a held view, so the unchanged-frame skip shows; pan: the camera ping-pongs, so every frame is graded; zoom: s walks every level Test's pinch allows, from its ceiling down to the pinch floor and back, one level each ZOOM_MS; floor: a pan held at the pinch floor, Test's largest view), then the table the CEO pastes.
+ * Per row the look's cost is split (CPU side: the art upload, the GL draw, the composite back onto the art view) with GPU time when the device has EXT_disjoint_timer_query_webgl2. ?cap=60 caps the page at 60 Hz; ?cell=48 walks the levels Test allows for 48 px cells; ?kx=3 takes a board with 3 backing px per CSS px; ?look=off denies WebGL2, so Test draws the same frames ungraded (the same-device baseline). After the rows, one graded frame is read back once and checked against the JS reference (sun.ts) on this device's GPU.
+ * r4: the GL setup line times each stage of sun-gl.ts's SUN_STAGES (one per frame) and the whole frame it ran in; the zoom row splits frames where the scale stepped from the rest and counts GPU (re)allocations (texStorage2D) during each row; every row counts frames over the 8 ms backstop, times the board blit (the art view scaled onto the board) and a fixed CPU probe once a second, so a slower look-off row on one phone can be told apart (our frame work vs the phone's clocks).
+ * r5: setup runs in frames that draw nothing, so each stage is timed with the whole frame it ran in; the context is the one hitch CoS accepted (11 Dec), every other stage and the first graded frame are held to the 8 ms backstop. No floor frame is drawn before the rows (V1). A last row opens Test a second time in this page (a second driver, as the maker's next Test makes) and counts its GL setup calls (0) and graded frames. */
+import { SUN_STAGES } from "../../src/runtime/canvas/sun-gl.ts";
+import { createDriver, SUN_SKY, type DriverOptions, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
+import { sunApply, sunTables } from "../../src/runtime/render/sun.ts";
+import { floorS } from "../play-stage/camera-touch.ts";
+import { CAP_MS, DROP, FLOOR, dropped, ends, panK, stats } from "../f3c-trial/table.ts";
+/** The CEO's Ruling 10 look gates (F3c-T2/T3): frame p95, dropped share of gaps, look memory; a hitch is a gap over HITCH_X panel intervals; GL setup is judged at SETUP_MS (the CEO's 4 ms target; 8 ms is his backstop). */
+export const GATE = { p95Ms: 8.3, droppedPct: 1, mb: 8 } as const, SETUP_MS = { target: 4, backstop: 8 } as const, HITCH_X = 2, HZ60_MS = 1000 / 60, UNSEEN = 0, S_MIN = 1, PAN_SPAN = 0.5, VIEW_ART = { w: 160, h: 112 }, SETTLE = 5, ZOOM_TOP = 6, ZOOM_MS = 300, PAN_MS = 3000, MB = 2 ** 20, IDLE_MS = 1000, AGAIN_MS = 3000, OFF_BY = 2, NS = 1e6, PROBE_N = 200_000;
+export const CONDS = { still: 10_000, pan: 6_000, zoom: 10_000, floor: 6_000 } as const;
+type Cam = { x: number; y: number; s: number; follow: unknown };
+type Host = { __driver?: { touch(): void; dispose(): void; readonly stats: { readonly draws: number }; readonly sun: { readonly passes: number; readonly skips: number; readonly bytes: number } }; __cam?: Cam; __hud?: { hideBanner(): void }; __link?: { scene(s: unknown, at: { tMs: number; stepMs: number }): ReturnType<DriverOptions["view"]>["scene"] }; __play?: { followId: unknown; readonly cell: { readonly w: number; readonly h: number }; readonly world: { readonly grid: { readonly cols: number }; readonly clock: DriverOptions["clock"] }; scene(): unknown } };
+type Fn = (this: unknown, ...a: unknown[]) => unknown;
+type Gl2 = WebGL2RenderingContext & { gpu?: { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null };
+const host = window as unknown as Host, q = new URLSearchParams(location.search), CAP = q.get("cap") === "60", CELL = Number(q.get("cell")), KX = Number(q.get("kx")), OFF = q.get("look") === "off", PAST = CELL > 0 || KX > 0;
+const ms: number[] = [], gaps: number[] = [], out: string[] = [], part = { up: [] as number[], draw: [] as number[], comp: [] as number[], look: [] as number[], gpu: [] as number[], blit: [] as number[], probe: [] as number[], step: [] as number[], other: [] as number[] };
+/** Setup stages seen (name, the call's ms, the whole frame's ms), in order, until the first graded draw; `tagged` are this frame's. */
+const stages: { name: string; call: number; frame: number }[] = [], tagged: { name: string; call: number }[] = [], calls: string[] = [];
+const cur = { up: 0, draw: 0, comp: 0, setup: 0, ctx: 0, blit: 0 }, gls = new WeakSet<object>(), pend: [Gl2, WebGLQuery][] = [], check: { want: boolean; w?: number; h?: number; art?: Uint8ClampedArray; mask?: Uint8Array; out?: Uint8Array } = { want: false };
+let last = 0, ran = 0, size = "", calm = 0, lost = false, mb = 0, gpuOn = false, par = false, boot = 0, graded = false, vp = 0, allocs = 0, sWas = 0, first = 0;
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
+/** One setup stage's call, timed and tagged with its name (before the first graded draw). */
+const stage = (name: string, call: () => unknown): unknown => {
+  const t0 = performance.now(), r = timed("setup", call);
+  const same = tagged.at(-1), took = performance.now() - t0;
+  calls.push(name);
+  if (!graded && same?.name === name) {
+    same.call += took;
+  }
+  if (!graded && same?.name !== name) {
+    tagged.push({ name, call: took });
+  }
+  return r;
+};
+for (const C of [OffscreenCanvas, HTMLCanvasElement]) wrap(C.prototype, "getContext", (call, self, a) => (a[0] !== "webgl2" ? call() : OFF ? null : (gls.add(self as object), stage(SUN_STAGES[0], call))));
+const P = WebGL2RenderingContext.prototype;
+wrap(P, "compileShader", (call) => stage(tagged.concat(stages).some((x) => x.name === "vs") ? "fs" : "vs", call));
+wrap(P, "linkProgram", (call) => stage("link", call));
+wrap(P, "getProgramParameter", (call, self, a) => (a[1] === (self as WebGL2RenderingContext).LINK_STATUS ? stage("check", call) : call()));
+wrap(P, "getSyncParameter", (call) => stage(tagged.concat(stages).some((x) => x.name === "warm") ? "settle" : "wait", call));
+wrap(P, "texStorage2D", (call) => ((allocs += 1), stage("alloc", call)));
+wrap(P, "viewport", (call, _, a) => ((vp = (a[2] as number) * (a[3] as number)), call()));
+wrap(P, "texSubImage2D", (call, _, a) => {
+  if (check.want && !(a[8] instanceof Uint8Array)) {
+    [check.w, check.h, check.art] = [a[4] as number, a[5] as number, ((a[8] as OffscreenCanvas).getContext("2d") as OffscreenCanvasRenderingContext2D).getImageData(0, 0, a[4] as number, a[5] as number).data];
+  }
+  if (check.want && a[8] instanceof Uint8Array) {
+    check.mask = (a[8] as Uint8Array).slice();
+  }
+  return timed("up", call);
+});
+wrap(P, "drawArrays", (call, self) => {
+  const gl = self as Gl2;
+  if (vp === 1) return stage("warm", call);
+  graded = true;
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
+for (const P2 of [OffscreenCanvasRenderingContext2D.prototype, CanvasRenderingContext2D.prototype]) wrap(P2, "drawImage", (call, _, a) => (gls.has(a[0] as object) ? timed("comp", call) : P2 === CanvasRenderingContext2D.prototype && a[0] instanceof OffscreenCanvas ? timed("blit", call) : call()));
+/** A fixed CPU job (PROBE_N square roots), timed once a second during a row: the same work on every row, so its time shows the phone's CPU clock, not ours. */
+const SINK = new Float64Array(1), probe = (): void => {
+  const t0 = performance.now();
+  for (let i = 0; i < PROBE_N; i += 1) {
+    SINK[0] = (SINK[0] ?? UNSEEN) + Math.sqrt(i);
+  }
+  part.probe.push(performance.now() - t0);
+};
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
+  Object.assign(cur, { up: 0, draw: 0, comp: 0, setup: 0, ctx: 0, blit: 0 });
+  tagged.length = 0;
+  const s0 = performance.now(), sNow = host.__cam?.s ?? UNSEEN;
+  cb(t);
+  const took = performance.now() - s0;
+  ms.push(took);
+  (sNow === sWas ? part.other : part.step).push(took);
+  sWas = sNow;
+  for (const x of tagged.splice(0)) stages.push({ ...x, frame: took });
+  first = first === 0 && graded ? took : first;
+  if (cur.blit > 0) {
+    part.blit.push(cur.blit);
+  }
+  mb = Math.max(mb, (host.__driver?.sun.bytes ?? UNSEEN) / MB);
+  if (cur.up + cur.draw + cur.comp > 0) {
+    part.up.push(cur.up);
+    part.draw.push(cur.draw);
+    part.comp.push(cur.comp);
+    part.look.push(cur.up + cur.draw + cur.comp);
+  }
+  Object.assign(cur, { up: 0, draw: 0, comp: 0, setup: 0, ctx: 0, blit: 0 });
+  poll();
+});
+const f1 = (v: number): string => v.toFixed(1), p95 = (xs: readonly number[]): string => (xs.length === 0 ? "n/a" : f1(stats(xs).p95));
+/** Test's pinch range (camera-touch.ts zoomAt): the floor for this cell (?cell, else the project's) to ZOOM_TOP per CSS px, at the board's backing px per CSS px (kx, as Test's touch box measures it). */
+const pinch = (cell: { readonly w: number; readonly h: number } | undefined): { lo: number; hi: number; kx: number } => {
+  const board = document.querySelector("canvas"), kx = KX > 0 ? KX : (board?.width ?? S_MIN) / (board?.getBoundingClientRect().width ?? S_MIN), lo = floorS(kx, CELL > 0 ? { w: CELL, h: CELL } : cell);
+  return { lo, hi: Math.max(lo, Math.ceil(ZOOM_TOP * kx)), kx };
+};
+const row = (cond: string, frames: number, capped: boolean, panel: number, skips: number, grew: number): string => {
+  const f = stats(ms), g = gaps.slice(1), over = ms.filter((x) => x > SETUP_MS.backstop).length, zoom = cond === "zoom" ? ` | scale steps p95 ${p95(part.step)} over ${part.step.length}, other frames p95 ${p95(part.other)}` : "", drop = dropped(g, DROP.panel * panel), hitch = dropped(g, HITCH_X * panel), pct = g.length > 0 ? (100 * drop) / g.length : 0;
+  const pass = f.p95 <= GATE.p95Ms && pct <= GATE.droppedPct && mb <= GATE.mb && !lost && frames >= FLOOR && !capped && (grew === 0 || PAST);
+  return `${cond} ${frames} | frame p50 ${f1(f.p50)} p95 ${f1(f.p95)} max ${f1(f.max)} | look p95 ${p95(part.look)} (upload ${p95(part.up)}, draw ${p95(part.draw)}, composite ${p95(part.comp)}; ${part.look.length} graded, ${skips} reused) | GPU p95 ${p95(part.gpu)} | over ${SETUP_MS.backstop} ms ${over}${zoom} | GPU allocs ${grew}${PAST ? " (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there)" : ""} | blit p95 ${p95(part.blit)} | cpu probe p50 ${part.probe.length === 0 ? "n/a" : f1(stats(part.probe).p50)} | dropped ${drop} (${f1(pct)}%) @60Hz ${dropped(g, DROP.hz60)} | hitches ${hitch} | ${f1(mb)} MB | ${SETUP_MS.target} ms target ${f.p95 <= SETUP_MS.target ? "met" : "missed"} | ${pass ? "PASS" : "FAIL"}${capped ? " CAPPED" : ""}`;
+};
+const run = (cond: keyof typeof CONDS, panel: number): Promise<string> => new Promise((done) => {
+  const d = host.__driver, cam = host.__cam, play = host.__play, { lo, hi } = pinch(play?.cell), start = performance.now(), d0 = d?.stats.draws ?? UNSEEN, k0 = d?.sun.skips ?? UNSEEN;
+  for (const a of [ms, gaps, part.up, part.draw, part.comp, part.look, part.gpu, part.blit, part.probe, part.step, part.other]) a.length = 0;
+  mb = 0;
+  const a0 = allocs, timer = setInterval(probe, IDLE_MS);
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
+    clearInterval(timer);
+    done(row(cond, frames, state === "capped", panel, (d?.sun.skips ?? UNSEEN) - k0, allocs - a0));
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
+/** r5 (EA ruling 1): Test opened a second time in this page, as the maker's next Test makes it: the page's driver is disposed (as Back to maker does) and a second driver on a board-sized canvas, at the board's backing px per CSS px, takes over the page's one look. It must make no GL context, shader, link or texture, and grade every frame it draws. */
+const again = (): Promise<string> => new Promise((done) => {
+  const play = host.__play, cam = host.__cam, link = host.__link, board = document.querySelector("canvas"), box = board?.getBoundingClientRect(), kx = (board?.width ?? S_MIN) / (box?.width || S_MIN), c = document.createElement("canvas"), n0 = calls.length, a0 = allocs, start = performance.now();
+  c.style.cssText = `position:fixed;left:-200vw;top:0;width:${box?.width ?? UNSEEN}px;height:${box?.height ?? UNSEEN}px`;
+  document.body.append(c);
+  host.__driver?.dispose();
+  ms.length = 0;
+  const env = { requestAnimationFrame: (cb: FrameRequestCallback) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, devicePixelRatio: kx } as unknown as HostEnv;
+  if (play === undefined || link === undefined) return done("Test open 2: n/a (no Test)");
+  const d = createDriver({ env, canvas: c as unknown as HostCanvas, clock: play.world.clock, view: () => ({ scene: link.scene(play.scene(), { tMs: play.world.clock.now(), stepMs: play.world.clock.stepMs }), x: cam?.x ?? UNSEEN, y: cam?.y ?? UNSEEN, s: cam?.s ?? S_MIN }), load: () => Promise.reject(new Error("trial: open 2 loads no art")), sun: true, sunFloorS: () => floorS(c.width / (c.getBoundingClientRect().width || c.width), play.cell) });
+  d.start();
+  const step = (): void => {
+    d.touch();
+    if (performance.now() - start < AGAIN_MS) return void raf(step);
+    const f = stats(ms), ok = calls.length === n0 && allocs === a0 && (OFF || (d.sun.passes + d.sun.skips === d.stats.draws && d.sun.passes > 0));
+    d.dispose();
+    c.remove();
+    done(`Test open 2 (a second driver in this page, as the maker's next Test makes) ${d.stats.draws} | GL setup calls ${calls.length - n0} (${calls.slice(n0).join(", ") || "none"}) | ${d.sun.passes} graded + ${d.sun.skips} reused of ${d.stats.draws} drawn | frame p95 ${f1(f.p95)} max ${f1(f.max)} (its rAF callbacks) | ${ok ? "PASS" : "FAIL"}`);
+  };
+  raf(step);
+});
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
+    const panel = stats(gaps.slice(1)).p50, range = pinch(play.cell), top = Math.max(UNSEEN, ...stages.filter((x) => x.name !== SUN_STAGES[0]).map((x) => x.frame)), ctx = stages.find((x) => x.name === SUN_STAGES[0]);
+    out.push(`F3c-b2 r5 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · board ${box?.width}x${box?.height} s ${cam.s} · cap ${CAP ? "60" : "off"} · look ${OFF ? "off (WebGL2 denied: the same frames ungraded)" : "on (GPU)"} · gates: frame p95 <= ${GATE.p95Ms} ms, dropped <= ${GATE.droppedPct}%, look <= ${GATE.mb} MB, no context loss, >= ${FLOOR} frames, GPU allocs 0 (the ${SETUP_MS.target} ms target is printed per row)`,
+      `panel ${f1(panel)} ms (${panel > 0 ? Math.round(1000 / panel) : 0} Hz, the median rAF gap while Test idles); dropped = a gap over ${DROP.panel} x panel; hitch = a gap over ${HITCH_X} x panel; @60Hz = a gap over ${DROP.hz60} ms`,
+      `GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most ${SETUP_MS.backstop} ms): ${stages.map((x) => `${x.name} ${f1(x.call)} in a ${f1(x.frame)} ms frame`).join(", ") || "none seen"}; context ${f1(ctx?.call ?? UNSEEN)} ms in a ${f1(ctx?.frame ?? UNSEEN)} ms frame (accepted, the first Test open in a page only); worst other setup frame ${f1(top)} ms ${top <= SETUP_MS.backstop ? "PASS" : "FAIL"}; first graded frame ${f1(first)} ms ${first <= SETUP_MS.backstop ? "PASS" : "FAIL"}; ${f1(boot)} ms at boot before any frame; parallel compile ${par ? "yes" : "no"}; GPU timer ${gpuOn ? "EXT_disjoint_timer_query_webgl2" : "n/a"}`,
+      `zoom walks s ${range.hi} down to ${range.lo} and back (Test's pinch range for ${CELL > 0 ? CELL : play.cell.w} px cells at ${f1(range.kx)} board px per CSS px), one level each ${ZOOM_MS} ms; floor: a pan at s ${range.lo}; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)`);
+    for (const cond of Object.keys(CONDS) as (keyof typeof CONDS)[]) out.push(await run(cond, panel));
+    out.push(await verdict(play.cell), await again(), `context lost: ${lost ? "yes" : "no"}`);
+    const pre = Object.assign(document.createElement("pre"), { textContent: out.join("\n") });
+    pre.style.cssText = "position:fixed;left:0;right:0;bottom:0;margin:0;padding:8px;background:#000c;color:#fff;font:11px monospace;white-space:pre-wrap;user-select:text;z-index:9";
+    document.body.append(pre);
+  })();
+};
+ready();
```

## Acceptance
- Both files' blobs equal the Files table; nothing else changed; `tests/FLOOR` 1352.
- `npm ci && npm run green` exits 0 at 1352, 0 failing; check:diff findings 0; Rule 8 scan 0; `eslint --max-warnings 0` clean; `tsc -p tools/tsconfig.json`: no error in `tools/f3c-b-trial`.
- `node tools/f3c-b-trial/build.ts <out>` exits 0 and writes `trial.json` with the commit; the page headless (plain, `?cap=60`, `?cell=48`, `?look=off`, `?cell=48&kx=3`, plain at 360) prints its table, every row with ≥ 600 frames, the GL check 0 px off by more than 2 (n/a with the look off), Test open 2 PASS (n/a with the look off), no page error.

## Must NOT
No edits outside the two files. Nothing in `src/**`, `tests/**`, `tools/f3c-trial/**`, `tools/play-stage/**`, `docs/**`, any kit folder, the root `package.json` or `package-lock.json`. No dependency. Never publish the page (CoS does, after the CEO's typed OK).

## EA trial record
Trial commit `6f3e70030fa81492de493826aaf09b35e584b56f`, tree `8c75eb9500099673c2dcdcd8d722576897c6f127`, stacked on F3c-b2 r5's trial commit `26780a30802255434d30300eefdc531e7e8ccb00`; the fresh-clone verify applied both patches with `git am` on `80f42cbe`. Green 1352/1352. Headless desktop Chrome, SwiftShader GL (**proxy only**: a desktop CPU doing the GPU's work):
```text
PROXY ONLY: headless desktop Chrome, SwiftShader GL (software GPU), not a phone. Rows from the EA fresh-clone run of the F3c-b2t r5 trial page; the phone row decides.

=== plain at 390x844 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 4.7 in a 5.4 ms frame, vs 0.0 in a 0.5 ms frame, fs 0.0 in a 0.5 ms frame, link 0.0 in a 0.5 ms frame, wait 0.1 in a 0.5 ms frame, wait 0.1 in a 0.4 ms frame, check 1.6 in a 2.0 ms frame, alloc 0.0 in a 3.1 ms frame, warm 0.1 in a 0.5 ms frame, settle 0.0 in a 0.4 ms frame, settle 0.0 in a 0.2 ms frame; context 4.7 ms in a 5.4 ms frame (accepted, the first Test open in a page only); worst other setup frame 3.1 ms PASS; first graded frame 6.6 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.0 p95 3.8 max 6.9 | look p95 2.8 (upload 0.5, draw 0.1, composite 2.5; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target met | PASS
pan 600 | frame p50 2.9 p95 3.8 max 6.4 | look p95 2.9 (upload 0.4, draw 0.0, composite 2.5; 428 graded, 172 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target met | PASS
zoom 601 | frame p50 1.9 p95 3.1 max 11.5 | look p95 2.5 (upload 0.3, draw 0.0, composite 2.2; 319 graded, 282 reused) | GPU p95 n/a | over 8 ms 1 | scale steps p95 3.2 over 33, other frames p95 3.0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target met | PASS
floor 600 | frame p50 2.1 p95 2.8 max 3.7 | look p95 2.1 (upload 0.4, draw 0.1, composite 1.8; 430 graded, 170 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 182 | GL setup calls 0 (none) | 182 graded + 0 reused of 182 drawn | frame p95 2.4 max 5.4 (its rAF callbacks) | PASS
context lost: no
errors: 0 
=== ?cap=60 at 390x844 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap 60 · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.5 in a 4.1 ms frame, vs 0.0 in a 0.6 ms frame, fs 0.0 in a 0.5 ms frame, link 0.0 in a 0.4 ms frame, wait 0.1 in a 0.6 ms frame, wait 0.0 in a 0.3 ms frame, check 0.9 in a 1.3 ms frame, alloc 0.0 in a 2.8 ms frame, warm 0.1 in a 0.5 ms frame, settle 0.0 in a 0.4 ms frame; context 3.5 ms in a 4.1 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.8 ms PASS; first graded frame 5.4 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 2.7 p95 3.6 max 4.8 | look p95 2.8 (upload 0.5, draw 0.1, composite 2.4; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target met | PASS
pan 600 | frame p50 2.8 p95 3.7 max 10.9 | look p95 2.8 (upload 0.4, draw 0.1, composite 2.5; 423 graded, 177 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target met | PASS
zoom 601 | frame p50 1.7 p95 2.8 max 4.7 | look p95 2.2 (upload 0.3, draw 0.1, composite 2.0; 323 graded, 278 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 3.3 over 33, other frames p95 2.8 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target met | PASS
floor 600 | frame p50 2.3 p95 3.1 max 4.6 | look p95 2.4 (upload 0.4, draw 0.0, composite 2.1; 430 graded, 170 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.2 MB | 4 ms target met | PASS
GL vs the JS reference on this device (131x222 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 182 | GL setup calls 0 (none) | 182 graded + 0 reused of 182 drawn | frame p95 2.7 max 6.8 (its rAF callbacks) | PASS
context lost: no
errors: 0 
=== ?cell=48 at 390x844 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 3.9 in a 4.8 ms frame, vs 0.0 in a 0.8 ms frame, fs 0.0 in a 0.4 ms frame, link 0.1 in a 0.5 ms frame, wait 0.0 in a 0.5 ms frame, wait 0.0 in a 0.4 ms frame, check 1.4 in a 2.0 ms frame, alloc 0.1 in a 1.8 ms frame, warm 0.2 in a 0.7 ms frame, settle 0.0 in a 0.2 ms frame; context 3.9 ms in a 4.8 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.0 ms PASS; first graded frame 6.3 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 1 and back (Test's pinch range for 48 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 1; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 3.0 p95 4.0 max 12.7 | look p95 3.1 (upload 0.5, draw 0.1, composite 2.7; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 4 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target met | PASS
pan 600 | frame p50 2.9 p95 3.7 max 4.5 | look p95 2.8 (upload 0.4, draw 0.1, composite 2.5; 424 graded, 176 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.1 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 1.3 MB | 4 ms target met | PASS
zoom 601 | frame p50 2.7 p95 7.2 max 21.2 | look p95 6.9 (upload 1.2, draw 0.1, composite 5.8; 317 graded, 284 reused) | GPU p95 n/a | over 8 ms 19 | scale steps p95 8.5 over 33, other frames p95 7.0 | GPU allocs 2 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | PASS
floor 600 | frame p50 6.9 p95 8.9 max 10.2 | look p95 7.6 (upload 1.2, draw 0.1, composite 6.6; 425 graded, 175 reused) | GPU p95 n/a | over 8 ms 122 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | FAIL
GL vs the JS reference on this device (391x665 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 182 | GL setup calls 0 (none) | 182 graded + 0 reused of 182 drawn | frame p95 8.5 max 14.0 (its rAF callbacks) | PASS
context lost: no
errors: 0 
=== ?look=off at 390x844 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · look off (WebGL2 denied: the same frames ungraded) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): none seen; context 0.0 ms in a 0.0 ms frame (accepted, the first Test open in a page only); worst other setup frame 0.0 ms PASS; first graded frame 0.0 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 0.6 p95 0.9 max 1.5 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
pan 600 | frame p50 0.6 p95 0.7 max 1.0 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 188 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
zoom 601 | frame p50 0.5 p95 0.7 max 0.9 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 286 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 0.8 over 33, other frames p95 0.7 | GPU allocs 0 | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.3 MB | 4 ms target met | PASS
floor 600 | frame p50 0.6 p95 0.8 max 2.0 | look p95 n/a (upload n/a, draw n/a, composite n/a; 0 graded, 173 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.3 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.1 MB | 4 ms target met | PASS
GL vs the JS reference: n/a (look off)
Test open 2 (a second driver in this page, as the maker's next Test makes) 181 | GL setup calls 0 (none) | 0 graded + 0 reused of 181 drawn | frame p95 0.3 max 2.5 (its rAF callbacks) | PASS
context lost: no
errors: 0 
=== ?cell=48&kx=3 at 1170x2160 dpr 1
F3c-b2 r5 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 5.7 in a 6.5 ms frame, vs 0.1 in a 0.6 ms frame, fs 0.0 in a 0.4 ms frame, link 0.1 in a 0.7 ms frame, wait 0.0 in a 0.4 ms frame, wait 0.0 in a 0.4 ms frame, check 1.8 in a 2.5 ms frame, alloc 0.0 in a 3.3 ms frame, warm 0.0 in a 0.6 ms frame, settle 0.0 in a 0.4 ms frame; context 5.7 ms in a 6.5 ms frame (accepted, the first Test open in a page only); worst other setup frame 3.3 ms PASS; first graded frame 11.7 ms FAIL; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 600 | frame p50 4.1 p95 5.1 max 12.5 | look p95 4.4 (upload 0.5, draw 0.1, composite 3.9; 407 graded, 193 reused) | GPU p95 n/a | over 8 ms 1 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.0 MB | 4 ms target missed | PASS
pan 600 | frame p50 3.9 p95 5.1 max 6.1 | look p95 4.3 (upload 0.5, draw 0.1, composite 3.9; 428 graded, 172 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.0 MB | 4 ms target missed | PASS
zoom 601 | frame p50 3.2 p95 5.3 max 7.5 | look p95 5.1 (upload 0.5, draw 0.0, composite 4.4; 318 graded, 283 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 5.3 over 33, other frames p95 5.3 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | PASS
floor 600 | frame p50 7.3 p95 8.7 max 18.3 | look p95 7.4 (upload 1.3, draw 0.1, composite 6.2; 422 graded, 178 reused) | GPU p95 n/a | over 8 ms 98 | GPU allocs 0 (not gated: ?cell or ?kx walks past this project's own pinch floor, the look's capacity hint, so it may grow once there) | blit p95 0.2 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 4.2 MB | 4 ms target missed | FAIL
GL vs the JS reference on this device (391x661 art px): 0 px off by more than 2, worst 1 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 181 | GL setup calls 0 (none) | 181 graded + 0 reused of 181 drawn | frame p95 9.1 max 20.8 (its rAF callbacks) | PASS
context lost: no
errors: 0 
=== plain at 360x800 dpr 3
F3c-b2 r5 · X11; Linux x86_64 · dpr 3 · board 360x620 s 2 · cap off · look on (GPU) · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames, GPU allocs 0 (the 4 ms target is printed per row)
panel 16.7 ms (60 Hz, the median rAF gap while Test idles); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel; @60Hz = a gap over 25 ms
GL setup, one stage per frame that draws nothing (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most 8 ms): context 4.2 in a 4.7 ms frame, vs 0.0 in a 0.6 ms frame, fs 0.0 in a 0.5 ms frame, link 0.1 in a 0.5 ms frame, wait 0.1 in a 0.5 ms frame, wait 0.1 in a 0.4 ms frame, check 1.5 in a 2.0 ms frame, alloc 0.0 in a 1.7 ms frame, warm 0.1 in a 0.6 ms frame, settle 0.0 in a 0.3 ms frame; context 4.2 ms in a 4.7 ms frame (accepted, the first Test open in a page only); worst other setup frame 2.0 ms PASS; first graded frame 4.6 ms PASS; 0.0 ms at boot before any frame; parallel compile no; GPU timer n/a
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms; floor: a pan at s 3; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)
still 601 | frame p50 2.3 p95 3.0 max 6.0 | look p95 2.2 (upload 0.3, draw 0.0, composite 2.0; 408 graded, 193 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
pan 600 | frame p50 2.3 p95 3.1 max 7.9 | look p95 2.3 (upload 0.3, draw 0.1, composite 2.1; 416 graded, 184 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.5 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
zoom 600 | frame p50 1.4 p95 2.5 max 5.7 | look p95 2.0 (upload 0.3, draw 0.0, composite 1.8; 319 graded, 281 reused) | GPU p95 n/a | over 8 ms 0 | scale steps p95 2.5 over 33, other frames p95 2.5 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
floor 600 | frame p50 2.0 p95 2.7 max 6.3 | look p95 2.1 (upload 0.3, draw 0.0, composite 1.8; 427 graded, 173 reused) | GPU p95 n/a | over 8 ms 0 | GPU allocs 0 | blit p95 0.1 | cpu probe p50 0.4 | dropped 0 (0.0%) @60Hz 0 | hitches 0 | 0.8 MB | 4 ms target met | PASS
GL vs the JS reference on this device (121x207 art px): 0 px off by more than 2, worst 0 (U4 asks 0)
Test open 2 (a second driver in this page, as the maker's next Test makes) 182 | GL setup calls 0 (none) | 182 graded + 0 reused of 182 drawn | frame p95 2.3 max 6.6 (its rAF callbacks) | PASS
context lost: no
errors: 0 
rows PASS 22 of 24
GL vs the JS reference lines with 0 px off: 5 of 5 (the look=off set prints n/a)
Test open 2 PASS: 6 of 6 (the look=off set has no graded frame to count)
worst other setup frame PASS: 6 of 6; first graded frame PASS: 5 of 6
```
**Publish commit:** EA's local build of this page (`node tools/f3c-b-trial/build.ts <out> 6f3e70030fa81492de493826aaf09b35e584b56f`) wrote `trial.json` with commit `6f3e70030fa81492de493826aaf09b35e584b56f`; it is held in the share folder's `pages-f3c-b/`, **not published**. CoS publishes from this step's builder head (its `trial.json` names that commit), after the CEO's typed OK.

## Hand-back sections
Green (head sha and tree, the summary only), Size (numstat against the limit), Blobs, the trial build line (`trial.json` with the commit), the headless table (proxy only), Decisions (Law 12), Helpers & self-review. No local paths: `python3 handoff/steps/tests/step-f3c-b2/handback-paths.py handback/step-f3c-b2t` prints `handback paths: 0 hits`.
