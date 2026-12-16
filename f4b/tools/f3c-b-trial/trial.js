/** F3c-b2 phone trial (r7): loaded before Test's own page in a dev build of tools/play-stage, so it times the look in Test exactly as players get it (the GPU pass of sun-gl.ts). Four conditions of at least 600 drawn frames each (still: forced redraws of a held view, so the unchanged-frame skip shows; pan: the camera ping-pongs, so every frame is graded; zoom: s walks every level Test's pinch allows, from its ceiling down to the pinch floor and back, one level each ZOOM_MS; floor: a pan held at the pinch floor, Test's largest view), then the table the CEO pastes.
 * Per row the look's cost is split (CPU side: the art upload and the GL draw) with GPU time when the device has EXT_disjoint_timer_query_webgl2. ?cap=60 caps the page at 60 Hz; ?cell=48 walks the levels Test allows for 48 px cells; ?kx=3 takes a board with 3 backing px per CSS px; ?look=off denies WebGL2, so Test draws the same frames ungraded (the same-device baseline). After the rows, one graded frame is read back once and checked against the JS reference (sun.ts) on this device's GPU.
 * r4: the GL setup line times each stage of sun-gl.ts's SUN_STAGES (one per frame) and the whole frame it ran in; the zoom row splits frames where the scale stepped from the rest and counts GPU (re)allocations (texStorage2D) during each row; every row counts frames over the 8 ms backstop, times the board blit (the art view scaled onto the board) and a fixed CPU probe once a second, so a slower look-off row on one phone can be told apart (our frame work vs the phone's clocks).
 * r5: setup runs in frames that draw nothing, so each stage is timed with the whole frame it ran in; the context is the one hitch CoS accepted (11 Dec), every other stage and the first graded frame are held to the 8 ms backstop. No floor frame is drawn before the rows (V1). A last row opens Test a second time in this page (a second driver, as the maker's next Test makes) and counts its GL setup calls (0) and graded frames.
 * r6 (QA r5 phone tables): the trial seats Test's camera at its zoom before the first frame (in the first frame's own callback, so the page needs only `__load` in its dev hooks) and checks the first drawn frame's scale (V2); setup lists sun-gl's r6 stages (size, art, mask, upload, warm, back, each behind a fence) and the worst undrawn frame before the first graded one; with ?cell or ?kx the zoom row walks past the project's pinch floor, so the look may regrow there once (at most 2 GPU allocs, none in a frame that draws anew); the zoom row splits scale steps from other graded frames and from reused ones; Test open 2 loads the page's art as the maker's next Test does and splits its frame time.
 * r7 (QA r6 phone tables, WebView): the GL canvas is Test's on-screen pane under the board, so "present" (r6's "blit") is the board's own 2D work per frame and GL to 2D copies are counted (must be 0); the header names the browser (an Android WebView, such as the Red Magic stock Browser opened through Game Space, by the "wv" in its user agent, else Chrome); the trial owns Test's zoom from its seat on (a page resize re-seats Test at its own fitted scale, which raced the seat under ?cap=60: QA V2), and no page frame runs, drawn or not, until the trial has seated Test (?seatlate=N holds the seat N more frames, the headless race check), so no frame draws or sizes the look off the seat; GPU allocs are counted from page open, those before the seat printed and gated 0; dropped passes at most 1% in whole counts against the row's frames, not its gaps (dropped x 100 <= frames; QA F6); the zoom row says whether scale steps are no more than 1 ms above the other graded frames (one-sided).
 */
import { SUN_STAGES } from "../../src/runtime/canvas/sun-gl.js";
import { createDriver, SUN_SKY,                                                                 } from "../../src/runtime/host/raf-driver.js";
import { sunApply, sunTables } from "../../src/runtime/render/sun.js";
import { floorS } from "../play-stage/camera-touch.js";
import { CAP_MS, DROP, FLOOR, dropped, ends, panK, stats } from "../f3c-trial/table.js";
import { DROP_PCT, dropOk, dropText, stepOk, STEP_MS } from "./gate.js";
/** The CEO's Ruling 10 look gates (F3c-T2/T3): frame p95, dropped gaps counted against the row's frames (gate.ts), look memory; a hitch is a gap over HITCH_X panel intervals; GL setup is judged at SETUP_MS (the CEO's 4 ms target; 8 ms is his backstop). */
export const GATE = { p95Ms: 8.3, droppedPct: DROP_PCT, mb: 8 }         , SETUP_MS = { target: 4, backstop: 8 }         , HITCH_X = 2, HZ60_MS = 1000 / 60, UNSEEN = 0, S_MIN = 1, PAN_SPAN = 0.5, VIEW_ART = { w: 160, h: 112 }, SETTLE = 5, ZOOM_TOP = 6, ZOOM_MS = 300, PAN_MS = 3000, MB = 2 ** 20, IDLE_MS = 1000, REGROW_ALLOCS = 2, AGAIN_MS = 3000, OFF_BY = 2, NS = 1e6, PROBE_N = 200_000;
export const CONDS = { still: 10_000, pan: 6_000, zoom: 10_000, floor: 6_000 }         ;
                                                                
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      
                                                      
                                                                                                            
const host = window                   , q = new URLSearchParams(location.search), SEAT_LATE = Number(q.get("seatlate")) || 0, CAP = q.get("cap") === "60", CELL = Number(q.get("cell")), KX = Number(q.get("kx")), OFF = q.get("look") === "off", PAST = CELL > 0 || KX > 0;
const ms           = [], gaps           = [], out           = [], part = { up: []            , draw: []            , look: []            , gpu: []            , present: []            , probe: []            , step: []            , other: []            , reused: []            , rest: []             };
/** Setup stages seen (name, the call's ms, the whole frame's ms), in order, until the first graded draw; `tagged` are this frame's. */
const stages                                                  = [], tagged                                   = [], calls           = [];
const cur = { up: 0, draw: 0, setup: 0, ctx: 0, present: 0 }, gls = new WeakSet        (), pend                      = [], check                                                                                                          = { want: false };
let copies = 0, wantS = 0, held = 0, preSeat = 0, paneSized = 0, last = 0, ran = 0, size = "", calm = 0, lost = false, mb = 0, gpuOn = false, par = false, boot = 0, graded = false, wiped = false, allocs = 0, sWas = 0, first = 0, firstS = 0, seatS = 0, before = 0, allocNow = false, drawnAllocs = 0;
/** r6 (QA V2): Test's zoom for this trial, the largest s that still shows VIEW_ART art px of a devW x devH board; the trial seats Test's camera with it in the first frame's own callback, before that frame draws. */
const kitS = (devW        , devH        )         => Math.max(S_MIN, Math.floor(Math.min(devW / VIEW_ART.w, devH / VIEW_ART.h)));
/** The page's board in backing px, as Test's seat measures it (CSS size x devicePixelRatio). */
const seat = (cam     )         => {
  const board = document.querySelector                   ("#board");
  let s = cam.s;
  /** r7 (QA V2 under ?cap=60): from the seat on only the trial sets Test's zoom; Test's own re-seat after a page resize (page.ts onResize) is held off, so no frame draws at its fitted scale and the look is never sized for it. */
  Object.defineProperty(cam, "s", { get: () => s, set: (v        ) => (s = v === wantS ? v : s), configurable: true });
  own(cam, kitS((board?.clientWidth ?? UNSEEN) * devicePixelRatio, (board?.clientHeight ?? UNSEEN) * devicePixelRatio));
  return cam.s;
};
/** The trial's own zoom writes (the only ones Test's camera takes once seated). */
const own = (cam     , s        )       => {
  wantS = s;
  cam.s = s;
};
const seen = (name        )          => tagged.concat(stages).some((x) => x.name === name);
/** Wraps a prototype method; `around` runs it and may time it. */
const wrap = (proto        , name        , around                                                               )       => {
  const fn = (proto                      )[name];
  if (fn !== undefined) {
    (proto                      )[name] = function (               ...a           )          { return around(() => fn.apply(this, a), this, a); };
  }
};
const timed = (key                  , call               )          => {
  const t0 = performance.now(), r = call();
  cur[key] += performance.now() - t0;
  return r;
};
/** One setup stage's call, timed and tagged with its name (before the first graded draw). */
const stage = (name        , call               )          => {
  const t0 = performance.now(), r = timed("setup", call);
  const same = tagged.at(-1), took = performance.now() - t0;
  calls.push(name);
  if (!graded && same?.name === name) {
    same.call += took;
  }
  if (!graded && same?.name !== name) {
    tagged.push({ name, call: took });
  }
  return r;
};
for (const C of [OffscreenCanvas, HTMLCanvasElement]) wrap(C.prototype, "getContext", (call, self, a) => (a[0] !== "webgl2" ? call() : OFF ? null : (gls.add(self          ), stage(SUN_STAGES[0], call))));
const P = WebGL2RenderingContext.prototype;
wrap(P, "compileShader", (call) => stage(seen("vs") ? "fs" : "vs", call));
wrap(P, "linkProgram", (call) => stage("link", call));
wrap(P, "getProgramParameter", (call, self, a) => (a[1] === (self                          ).LINK_STATUS ? stage("check", call) : call()));
/** r7: a fence poll is "wait" (the link), "size" (the frame after check: the pane was sized with its context, so size only polls), "settle" (after show) or else the gate before the frame's GPU stage; a fence made with nothing else in the frame is "size" (a regrow's resize). */
wrap(P, "getSyncParameter", (call) => stage(!seen("check") ? "wait" : !seen("size") && !seen("art") ? "size" : seen("show") ? "settle" : "gate", call));
/** r7: show clears the pane in setup; a graded frame's clear is part of its draw. */
/** r7: apply clears the pane, then draws; setup's "warm" draws with no clear before it. */
wrap(P, "clear", (call) => ((wiped = true), graded ? timed("draw", call) : stage("show", call)));
wrap(P, "fenceSync", (call) => (tagged.every((x) => x.name === "gate") ? stage("size", call) : call()));
wrap(P, "texStorage2D", (call) => ((allocs += 1), (allocNow = true), stage(seen("art") && !tagged.some((x) => x.name === "art") ? "mask" : "art", call)));
wrap(P, "texSubImage2D", (call, _, a) => {
  if (check.want && !(a[8] instanceof Uint8Array)) {
    [check.w, check.h, check.art] = [a[4]          , a[5]          , ((a[8]                   ).getContext("2d")                                     ).getImageData(0, 0, a[4]          , a[5]          ).data];
  }
  if (check.want && a[8] instanceof Uint8Array) {
    check.mask = (a[8]              ).slice();
  }
  return graded ? timed("up", call) : stage("upload", call);
});
wrap(P, "drawArrays", (call, self) => {
  const gl = self       ;
  if (!wiped) return stage("warm", call);
  wiped = false;
  /** The first graded frame's own art upload is the graded frame, not a setup stage. */
  while (!graded && (tagged.at(-1)?.name === "upload" || tagged.at(-1)?.name === "show")) {
    tagged.pop();
  }
  graded = true;
  if (gl.gpu === undefined) {
    gl.gpu = gl.getExtension("EXT_disjoint_timer_query_webgl2")                                  ;
  }
  const ext = gl.gpu ?? null, qy = ext === null ? null : gl.createQuery();
  if (ext !== null && qy !== null) {
    gl.beginQuery(ext.TIME_ELAPSED_EXT, qy);
  }
  const r = timed("draw", call);
  if (ext !== null && qy !== null) {
    gl.endQuery(ext.TIME_ELAPSED_EXT);
    pend.push([gl, qy]);
  }
  gpuOn ||= ext !== null;
  par ||= gl.getExtension("KHR_parallel_shader_compile") !== null;
  /** The one checked frame: read the GL output back once, after its draw. */
  if (check.want && check.w !== undefined && check.h !== undefined) {
    check.out = new Uint8Array(check.w * check.h * 4);
    check.want = false;
    gl.readPixels(0, 0, check.w, check.h, gl.RGBA, gl.UNSIGNED_BYTE, check.out);
  }
  return r;
});
/** r7: any 2D draw of a GL canvas is a GL to 2D copy (must stay 0); the board's own 2D work is "present". */
for (const P2 of [OffscreenCanvasRenderingContext2D.prototype, CanvasRenderingContext2D.prototype]) wrap(P2, "drawImage", (call, self, a) => ((copies += gls.has(a[0]          ) ? 1 : 0), (self                            ).canvas?.id === "board" ? timed("present", call) : call()));
/** r7 (QA F2): every GL pane resize from page open (with texStorage2D, the GPU allocs before the seat must be 0). */
for (const k of ["width", "height"]) {
  const d = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, k);
  const set = function (                         v        )       {
    paneSized += this.id === "board-look" && d?.get?.call(this) !== v ? 1 : 0;
    d?.set?.call(this, v);
  };
  Object.defineProperty(HTMLCanvasElement.prototype, k, { ...d, set });
}
for (const k of ["fillRect", "clearRect"]) wrap(CanvasRenderingContext2D.prototype, k, (call, self) => ((self                            ).canvas.id === "board" ? timed("present", call) : call()));
/** A fixed CPU job (PROBE_N square roots), timed once a second during a row: the same work on every row, so its time shows the phone's CPU clock, not ours. */
const SINK = new Float64Array(1), probe = ()       => {
  const t0 = performance.now();
  for (let i = 0; i < PROBE_N; i += 1) {
    SINK[0] = (SINK[0] ?? UNSEEN) + Math.sqrt(i);
  }
  part.probe.push(performance.now() - t0);
};
/** GPU time per GL draw, read once the query is ready (a disjoint period throws it away). */
const poll = ()       => {
  for (const [gl, qy] of pend.splice(0)) {
    if (gl.gpu === null || gl.gpu === undefined || !gl.getQueryParameter(qy, gl.QUERY_RESULT_AVAILABLE)) {
      pend.push([gl, qy]);
    }
    else {
      if (!(gl.getParameter(gl.gpu.GPU_DISJOINT_EXT)           )) {
        part.gpu.push((gl.getQueryParameter(qy, gl.QUERY_RESULT)          ) / NS);
      }
      gl.deleteQuery(qy);
    }
  }
};
const raf = window.requestAnimationFrame.bind(window);
window.requestAnimationFrame = (cb                      )         => raf(function tick(t        )       {
  if (CAP && t - ran < HZ60_MS - 1) {
    raf(tick);
    return;
  }
  /** r7 (QA F2, any mode): no page frame runs, drawn or not, until the trial has seated Test (its camera made, then ?seatlate=N more frames, the headless race check); the page's frames wait for the seat whatever order its first frame, art load or resize come in. */
  held += seatS === 0 ? 1 : 0;
  seatS = seatS === 0 && host.__cam !== undefined && held > SEAT_LATE ? seat(host.__cam) : seatS;
  preSeat = seatS === 0 ? allocs + paneSized : preSeat;
  if (seatS === 0) {
    raf(tick);
    return;
  }
  ran = t;
  gaps.push(last > 0 ? t - last : 0);
  last = t;
  /** GL work before the first frame (the driver makes its context while the page loads) is boot, not a frame. */
  boot += cur.ctx + cur.setup;
  Object.assign(cur, { up: 0, draw: 0, setup: 0, ctx: 0, present: 0 });
  tagged.length = 0;
  wiped = false;
  const s0 = performance.now(), sNow = host.__cam?.s ?? UNSEEN, d0 = host.__driver?.stats.draws ?? UNSEEN, k0 = host.__driver?.sun.skips ?? UNSEEN;
  allocNow = false;
  cb(t);
  drawnAllocs += allocNow && (host.__driver?.stats.draws ?? UNSEEN) > d0 && (host.__driver?.sun.skips ?? UNSEEN) === k0 ? 1 : 0;
  const took = performance.now() - s0;
  ms.push(took);
  (sNow !== sWas ? part.step : cur.draw > 0 ? part.other : part.reused).push(took);
  part.rest.push(took - cur.up - cur.draw - cur.present);
  sWas = sNow;
  const mine = tagged.splice(0), lone = mine.length === 1;
  for (const x of mine) stages.push(...(lone || x.name !== "gate" ? [{ ...x, frame: took }] : []));
  before = graded || !stages.some((x) => x.name === SUN_STAGES[0]) || mine.some((x) => x.name === SUN_STAGES[0]) || ((host.__driver?.stats.draws ?? UNSEEN) > d0 && (host.__driver?.sun.skips ?? UNSEEN) === k0) ? before : Math.max(before, took);
  first = first === 0 && graded ? took : first;
  firstS = firstS === 0 && (host.__driver?.stats.draws ?? UNSEEN) > 0 ? host.__cam?.s ?? UNSEEN : firstS;
  if (cur.present > 0) {
    part.present.push(cur.present);
  }
  mb = Math.max(mb, (host.__driver?.sun.bytes ?? UNSEEN) / MB);
  if (cur.up + cur.draw > 0) {
    part.up.push(cur.up);
    part.draw.push(cur.draw);
    part.look.push(cur.up + cur.draw);
  }
  Object.assign(cur, { up: 0, draw: 0, setup: 0, ctx: 0, present: 0 });
  poll();
});
const f1 = (v        )         => v.toFixed(1), p95 = (xs                   )         => (xs.length === 0 ? "n/a" : f1(stats(xs).p95));
/** Test's pinch range (camera-touch.ts zoomAt): the floor for this cell (?cell, else the project's) to ZOOM_TOP per CSS px, at the board's backing px per CSS px (kx, as Test's touch box measures it). */
const pinch = (cell                                                        )                                         => {
  const board = document.querySelector                   ("#board"), kx = KX > 0 ? KX : (board?.width ?? S_MIN) / (board?.getBoundingClientRect().width ?? S_MIN), lo = floorS(kx, CELL > 0 ? { w: CELL, h: CELL } : cell);
  return { lo, hi: Math.max(lo, Math.ceil(ZOOM_TOP * kx)), kx };
};
const row = (cond        , frames        , capped         , panel        , skips        , grew        )         => {
  const f = stats(ms), g = gaps.slice(1), over = ms.filter((x) => x > SETUP_MS.backstop).length, zoom = cond === "zoom" ? ` | scale steps p95 ${p95(part.step)} over ${part.step.length}, other graded frames p95 ${p95(part.other)} over ${part.other.length}, reused frames p95 ${p95(part.reused)}, scale steps no more than ${STEP_MS} ms above other graded ${part.other.length === 0 ? "n/a (no graded frames: look off)" : stepOk(part.step.length === 0 ? 0 : stats(part.step).p95, stats(part.other).p95) ? "PASS" : "FAIL"}` : "", drop = dropped(g, DROP.panel * panel), hitch = dropped(g, HITCH_X * panel);
  const pass = f.p95 <= GATE.p95Ms && dropOk(drop, frames) && mb <= GATE.mb && !lost && frames >= FLOOR && !capped && (grew === 0 || (PAST && grew <= REGROW_ALLOCS && drawnAllocs === 0));
  return `${cond} ${frames} | frame p50 ${f1(f.p50)} p95 ${f1(f.p95)} max ${f1(f.max)} | look p95 ${p95(part.look)} (upload ${p95(part.up)}, draw ${p95(part.draw)}; ${part.look.length} graded, ${skips} reused) | GPU p95 ${p95(part.gpu)} | over ${SETUP_MS.backstop} ms ${over}${zoom} | GPU allocs ${grew}${PAST ? ` (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most ${REGROW_ALLOCS}, once, in frames that draw nothing new)` : ""} | present p95 ${p95(part.present)} | GL to 2D copies ${copies} | cpu probe p50 ${part.probe.length === 0 ? "n/a" : f1(stats(part.probe).p50)} | dropped ${dropText(drop, frames)} @60Hz ${dropped(g, DROP.hz60)} | hitches ${hitch} | ${f1(mb)} MB | ${SETUP_MS.target} ms target ${f.p95 <= SETUP_MS.target ? "met" : "missed"} | ${pass ? "PASS" : "FAIL"}${capped ? " CAPPED" : ""}`;
};
const run = (cond                    , panel        )                  => new Promise((done) => {
  const d = host.__driver, cam = host.__cam, play = host.__play, { lo, hi } = pinch(play?.cell), start = performance.now(), d0 = d?.stats.draws ?? UNSEEN, k0 = d?.sun.skips ?? UNSEEN;
  for (const a of [ms, gaps, ...Object.values(part)]) a.length = 0;
  mb = 0;
  const a0 = allocs, timer = setInterval(probe, IDLE_MS);
  let k = 0, since = start;
  const step = ()       => {
    const el = performance.now() - start, frames = (d?.stats.draws ?? UNSEEN) - d0, state = ends(el, frames, CONDS[cond], true, FLOOR, CAP_MS);
    if (cam !== undefined && play !== undefined && (cond === "pan" || cond === "floor")) {
      own(cam, cond === "floor" ? lo : cam.s);
      cam.x = panK(el, PAN_MS) * play.world.grid.cols * play.cell.w * PAN_SPAN;
    }
    if (cam !== undefined && cond === "zoom" && performance.now() - since >= ZOOM_MS) {
      [k, since] = [(k + 1) % Math.max(S_MIN, 2 * (hi - lo)), performance.now()];
    }
    if (cam !== undefined && cond === "zoom") {
      own(cam, hi - Math.min(k, 2 * (hi - lo) - k));
    }
    d?.touch();
    if (state === "run") {
      raf(step);
      return;
    }
    clearInterval(timer);
    done(row(cond, frames, state === "capped", panel, (d?.sun.skips ?? UNSEEN) - k0, allocs - a0));
  };
  raf(step);
});
/** r7c (QA R2b): ?hold=1 seats Test, shows the still row's picture (the look graded, or the plain picture with the look off) and holds it, with no row, table or overlay, until the first tap; the load is for screenshots and records no table. Default: off. */
const HOLD_KEY = "hold", HOLD_ON = "1", HOLD = q.get(HOLD_KEY) === HOLD_ON;
const wait = (msOf        )                => new Promise((ok) => setTimeout(ok, msOf));
/** One graded frame of this device's GPU against the JS reference: px off by more than OFF_BY in any channel. */
const verdict = async (cell                                            )                  => {
  check.want = !OFF;
  host.__driver?.touch();
  await wait(IDLE_MS);
  const { w, h, art, mask, out: gl } = check;
  if (w === undefined || h === undefined || art === undefined || mask === undefined || gl === undefined) return `GL vs the JS reference: n/a (${OFF ? "look off" : "no graded frame"})`;
  sunApply(art, sunTables(w, h, cell.w, cell.h, SUN_SKY), mask);
  let off = 0, worst = 0;
  for (let i = 0; i < w * h; i += 1) {
    const d = Math.max(...[0, 1, 2].map((c) => Math.abs((art[i * 4 + c] ?? UNSEEN) - (gl[((h - 1 - Math.floor(i / w)) * w + (i % w)) * 4 + c] ?? UNSEEN))));
    [off, worst] = [off + (d > OFF_BY ? 1 : 0), Math.max(worst, d)];
  }
  return `GL vs the JS reference on this device (${w}x${h} art px): ${off} px off by more than ${OFF_BY}, worst ${worst} (U4 asks 0)`;
};
/** r5 (EA ruling 1): Test opened a second time in this page, as the maker's next Test makes it: the page's driver is disposed (as Back to maker does) and a second driver on a board-sized canvas, at the board's backing px per CSS px, takes over the page's one look. It must make no GL context, shader, link or texture, and grade every frame it draws. */
const again = ()                  => new Promise((done) => {
  const play = host.__play, cam = host.__cam, link = host.__link, board = document.querySelector                   ("#board"), box = board?.getBoundingClientRect(), kx = (board?.width ?? S_MIN) / (box?.width || S_MIN), c = document.createElement("canvas"), n0 = calls.length, a0 = allocs, start = performance.now();
  c.style.cssText = `position:fixed;left:-200vw;top:0;width:${box?.width ?? UNSEEN}px;height:${box?.height ?? UNSEEN}px`;
  document.body.append(c);
  host.__driver?.dispose();
  for (const a of [ms, ...Object.values(part)]) a.length = 0;
  const env = { requestAnimationFrame: (cb                      ) => requestAnimationFrame(cb), cancelAnimationFrame: (id        ) => cancelAnimationFrame(id), document, OffscreenCanvas, devicePixelRatio: kx }                      ;
  if (play === undefined || link === undefined) return done("Test open 2: n/a (no Test)");
  /** r6 (QA r5 item 4): open 2 at Test's seat, as the maker's next Test opens; r5's ran at the floor row's scale, so it timed the floor pan again. */
  if (cam !== undefined) {
    own(cam, seatS);
  }
  const d = createDriver({ env, canvas: c                         , clock: play.world.clock, view: () => ({ scene: link.scene(play.scene(), { tMs: play.world.clock.now(), stepMs: play.world.clock.stepMs }), x: cam?.x ?? UNSEEN, y: cam?.y ?? UNSEEN, s: cam?.s ?? S_MIN }), load: host.__load ?? (() => Promise.reject(new Error("trial: no page loader"))), sun: true, sunPane: document.querySelector("#board-look")                      , sunFloorS: () => floorS(c.width / (c.getBoundingClientRect().width || c.width), play.cell) });
  d.start();
  const step = ()       => {
    d.touch();
    if (performance.now() - start < AGAIN_MS) return void raf(step);
    const f = stats(ms), ok = calls.length === n0 && allocs === a0 && (OFF || (d.sun.passes + d.sun.skips === d.stats.draws && d.sun.passes > 0));
    d.dispose();
    c.remove();
    done(`Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s ${cam?.s ?? UNSEEN}) ${d.stats.draws} | GL setup calls ${calls.length - n0} (${calls.slice(n0).join(", ") || "none"}) | ${d.sun.passes} graded + ${d.sun.skips} reused of ${d.stats.draws} drawn | frame p95 ${f1(f.p95)} max ${f1(f.max)} (its rAF callbacks; look p95 ${p95(part.look)}: upload ${p95(part.up)}, draw ${p95(part.draw)}; present p95 ${p95(part.present)}; the rest p95 ${p95(part.rest)}) | ${ok ? "PASS" : "FAIL"}`);
  };
  raf(step);
});
const ready = ()       => {
  const d = host.__driver, cam = host.__cam, play = host.__play, box = document.querySelector                   ("#board"), now = `${box?.width}x${box?.height}`;
  /** The board's backing settles after the first resize; start once it held for SETTLE checks. */
  calm = now === size ? calm + 1 : 0;
  size = now;
  if (d === undefined || cam === undefined || play === undefined || d.stats.draws === 0 || calm < SETTLE) {
    setTimeout(ready, 200);
    return;
  }
  host.__hud?.hideBanner();
  play.followId = null;
  /** The kit smoke's zoom (kitS), as the trial seated it before the first frame. */
  Object.assign(cam, { x: 0, y: 0, follow: null });
  own(cam, kitS(box?.width ?? UNSEEN, box?.height ?? UNSEEN));
  box?.addEventListener("contextlost", () => (lost = true));
  void (async () => {
    /** The panel: the median rAF gap while Test idles (nothing drawn), so a slow page cannot widen its own drop threshold. */
    gaps.length = 0;
    await wait(IDLE_MS);
    if (HOLD) {
      while (!OFF && !host.__driver?.sun.passes) await wait(IDLE_MS);
      await new Promise      ((ok) => addEventListener("pointerdown", () => ok(), { once: true }));
    }
    const late = SEAT_LATE > 0 ? `; the seat held back ${SEAT_LATE} frames (?seatlate)` : "";
    const panel = stats(gaps.slice(1)).p50, range = pinch(play.cell), top = Math.max(UNSEEN, ...stages.filter((x) => x.name !== SUN_STAGES[0]).map((x) => x.frame)), ctx = stages.find((x) => x.name === SUN_STAGES[0]);
    out.push(`F3c-b2 r7 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · ${/;\s*wv\)/.test(navigator.userAgent) ? "Android WebView (wv: e.g. the Red Magic stock Browser via Game Space)" : "Chrome"} · dpr ${devicePixelRatio} · board ${box?.width}x${box?.height} s ${cam.s} · cap ${CAP ? "60" : "off"} · look ${OFF ? "off (WebGL2 denied: the same frames ungraded)" : "on (GPU)"} · gates: frame p95 <= ${GATE.p95Ms} ms, dropped <= ${GATE.droppedPct}% (whole counts: dropped x 100 <= frames), look <= ${GATE.mb} MB, no context loss, >= ${FLOOR} frames, GPU allocs 0 (the ${SETUP_MS.target} ms target is printed per row)`,
      `panel ${f1(panel)} ms (${panel > 0 ? Math.round(1000 / panel) : 0} Hz, the median rAF gap while Test idles); dropped = a gap over ${DROP.panel} x panel; hitch = a gap over ${HITCH_X} x panel; @60Hz = a gap over ${DROP.hz60} ms`,
      `GL setup, one stage per frame that draws nothing new (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most ${SETUP_MS.backstop} ms): ${stages.map((x) => `${x.name} ${f1(x.call)} in a ${f1(x.frame)} ms frame`).join(", ") || "none seen"}; context ${f1(ctx?.call ?? UNSEEN)} ms in a ${f1(ctx?.frame ?? UNSEEN)} ms frame (accepted, the first Test open in a page only); worst other setup frame ${f1(top)} ms ${top <= SETUP_MS.backstop ? "PASS" : "FAIL"}; first graded frame ${f1(first)} ms ${first <= SETUP_MS.backstop ? "PASS" : "FAIL"}; worst undrawn frame before it (the context's aside) ${f1(before)} ms; ${f1(boot)} ms at boot before any frame; parallel compile ${par ? "yes" : "no"}; GPU timer ${gpuOn ? "EXT_disjoint_timer_query_webgl2" : "n/a"}`,
      `first drawn frame at s ${firstS}, the trial's seat s ${seatS} (QA V2: no frame at the page's own fitted scale) ${firstS === seatS && seatS > 0 ? "PASS" : "FAIL"}; GPU allocs before the seat ${preSeat} (textures and GL pane sizes; r7: 0) ${preSeat === 0 ? "PASS" : "FAIL"}; GPU allocs since page open ${allocs + paneSized} (${allocs} textures, ${paneSized} pane sizes); GPU allocs in frames that drew anew so far ${drawnAllocs} (r6: 0; a frame reusing the last image may run a stage)${late}`,
      `zoom walks s ${range.hi} down to ${range.lo} and back (Test's pinch range for ${CELL > 0 ? CELL : play.cell.w} px cells at ${f1(range.kx)} board px per CSS px), one level each ${ZOOM_MS} ms; floor: a pan at s ${range.lo}; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)`);
    for (const cond of Object.keys(CONDS)                          ) out.push(await run(cond, panel));
    out.push(await verdict(play.cell), await again(), `context lost: ${lost ? "yes" : "no"}`, `GL to 2D copies over the whole trial ${copies} (r7: the GL pane is shown as it is, never copied onto a 2D canvas) ${copies === 0 ? "PASS" : "FAIL"}`);
    const pre = Object.assign(document.createElement("pre"), { textContent: out.join("\n") });
    pre.style.cssText = "position:fixed;left:0;right:0;bottom:0;margin:0;padding:8px;background:#000c;color:#fff;font:11px monospace;white-space:pre-wrap;user-select:text;z-index:9";
    document.body.append(pre);
  })();
};
ready();
