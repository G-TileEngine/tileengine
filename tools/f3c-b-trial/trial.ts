/** F3c-b2 phone trial (QA must-fix 1): loaded before Test's own page in a dev build of tools/play-stage, so it times the look in Test exactly as players get it. Four conditions of at least 600 drawn frames each (still: forced redraws of a held view, so the unchanged-frame skip shows; pan: the camera ping-pongs, so every frame is graded; zoom: s walks every level Test's pinch allows, from its ceiling down to the pinch floor and back, one level each ZOOM_MS once the level's tables are built (a pinch that stops), so the largest view, the sliced builds and the LOOK_BYTES_MAX evictions show; floor: a pan held at the pinch floor, Test's largest view, every frame graded, so the farthest zoom-out's cost shows), then the table the CEO pastes. ?cap=60 caps the page at 60 Hz; ?cell=48 walks the levels Test allows for 48 px cells (the art view sizes and the look's cost depend on the view, not the cell); ?kx=3 takes the pinch range of a board with 3 backing px per CSS px (a phone's), for a desktop proxy on a phone-sized backing. */
import { floorS } from "../play-stage/camera-touch.ts";
import { CAP_MS, DROP, FLOOR, dropped, ends, panK, stats } from "../f3c-trial/table.ts";
/** The CEO's Ruling 10 look gates (F3c-T2/T3): frame p95, dropped share of gaps, look memory; a hitch is a gap over HITCH_X panel intervals. */
export const GATE = { p95Ms: 8.3, droppedPct: 1, mb: 8 } as const, HITCH_X = 2, HZ60_MS = 1000 / 60, UNSEEN = 0, S_MIN = 1, PAN_SPAN = 0.5, VIEW_ART = { w: 160, h: 112 }, SETTLE = 5, ZOOM_TOP = 6, ZOOM_MS = 300, PAN_MS = 3000, MB = 2 ** 20;
export const CONDS = { still: 10_000, pan: 6_000, zoom: 10_000, floor: 6_000 } as const;
type Cam = { x: number; y: number; s: number; follow: unknown };
type Host = { __driver?: { touch(): void; readonly stats: { readonly draws: number }; readonly sun: { readonly builds: number; readonly skips: number; readonly slices: number; readonly sliceMs: number; readonly bytes: number } }; __cam?: Cam; __hud?: { hideBanner(): void }; __play?: { followId: unknown; readonly cell: { readonly w: number; readonly h: number }; readonly world: { readonly grid: { readonly cols: number } } } };
const host = window as unknown as Host, q = new URLSearchParams(location.search), CAP = q.get("cap") === "60", CELL = Number(q.get("cell")), KX = Number(q.get("kx"));
const look: number[] = [], ms: number[] = [], gaps: number[] = [], slices: number[] = [], out: string[] = [];
let t0 = 0, last = 0, ran = 0, size = "", calm = 0, lost = false, mb = 0;
const O = OffscreenCanvasRenderingContext2D.prototype, get = O.getImageData, put = O.putImageData as (this: OffscreenCanvasRenderingContext2D, img: ImageData, x: number, y: number) => void, raf = window.requestAnimationFrame.bind(window);
/** The split timer: the look pass (from the art view's read, through the mask's sprite reads and the grade, to the write) against the frame's wall time. The look's canvas is the one written back LOOK_PUTS times or more (sprite sheets are written once when they load). */
const LOOK_PUTS = 3, puts = new WeakMap<object, number>(), looks = (c: object): boolean => (puts.get(c) ?? UNSEEN) >= LOOK_PUTS;
O.getImageData = function (this: OffscreenCanvasRenderingContext2D, x: number, y: number, w: number, h: number): ImageData {
  t0 = t0 > 0 || !looks(this.canvas) ? t0 : performance.now();
  return get.call(this, x, y, w, h);
};
O.putImageData = function (this: OffscreenCanvasRenderingContext2D, img: ImageData, x: number, y: number): void {
  put.call(this, img, x, y);
  puts.set(this.canvas, (puts.get(this.canvas) ?? UNSEEN) + 1);
  if (!looks(this.canvas) || t0 === 0) return;
  look.push(performance.now() - t0);
  t0 = 0;
};
window.requestAnimationFrame = (cb: FrameRequestCallback): number => raf(function tick(t: number): void {
  if (CAP && t - ran < HZ60_MS - 1) {
    raf(tick);
    return;
  }
  ran = t;
  gaps.push(last > 0 ? t - last : 0);
  last = t;
  const sun = host.__driver?.sun, n0 = sun?.slices ?? UNSEEN, s0 = performance.now();
  cb(t);
  ms.push(performance.now() - s0);
  mb = Math.max(mb, (sun?.bytes ?? UNSEEN) / MB);
  if ((sun?.slices ?? UNSEEN) > n0) {
    slices.push(sun?.sliceMs ?? UNSEEN);
  }
});
const f1 = (v: number): string => v.toFixed(1);
/** Test's pinch range (camera-touch.ts zoomAt): the floor for this cell (?cell, else the project's) to ZOOM_TOP per CSS px, at the board's backing px per CSS px (kx, as Test's touch box measures it). */
const pinch = (cell: { readonly w: number; readonly h: number } | undefined): { lo: number; hi: number; kx: number } => {
  const board = document.querySelector("canvas"), kx = KX > 0 ? KX : (board?.width ?? S_MIN) / (board?.getBoundingClientRect().width ?? S_MIN), lo = floorS(kx, CELL > 0 ? { w: CELL, h: CELL } : cell);
  return { lo, hi: Math.max(lo, Math.ceil(ZOOM_TOP * kx)), kx };
};
const row = (cond: string, frames: number, capped: boolean, panel: number, skips: number, builds: number): string => {
  const f = stats(ms), l = stats(look), g = gaps.slice(1), p = panel > 0 ? panel : stats(g).p50, drop = dropped(g, DROP.panel * p), hitch = dropped(g, HITCH_X * p), pct = g.length > 0 ? (100 * drop) / g.length : 0;
  const pass = f.p95 <= GATE.p95Ms && pct <= GATE.droppedPct && mb <= GATE.mb && !lost && frames >= FLOOR && !capped;
  return `${cond} ${frames} | frame p50 ${f1(f.p50)} p95 ${f1(f.p95)} max ${f1(f.max)} | look p95 ${f1(l.p95)} (${l.n} graded, ${skips} reused) | dropped ${drop} (${f1(pct)}%) @60Hz ${dropped(g, DROP.hz60)} | hitches ${hitch} | fit builds ${builds} in ${slices.length} slices, worst slice ${f1(Math.max(UNSEEN, ...slices))} ms | ${f1(mb)} MB | ${pass ? "PASS" : "FAIL"}${capped ? " CAPPED" : ""}`;
};
const run = (cond: keyof typeof CONDS, panel: number): Promise<string> => new Promise((done) => {
  const d = host.__driver, cam = host.__cam, play = host.__play, { lo, hi } = pinch(play?.cell);
  for (const a of [look, ms, gaps, slices]) a.length = 0;
  const start = performance.now(), d0 = d?.stats.draws ?? UNSEEN, k0 = d?.sun.skips ?? UNSEEN, b0 = d?.sun.builds ?? UNSEEN;
  mb = 0;
  let k = 0, since = start, seen = d?.sun.slices ?? UNSEEN;
  /** Look memory: the driver's own count (tables kept, a build in progress, the art view's buffers), the row's largest. */
  const step = (): void => {
    const el = performance.now() - start, frames = (d?.stats.draws ?? UNSEEN) - d0, state = ends(el, frames, CONDS[cond], true, FLOOR, CAP_MS);
    if (cam !== undefined && play !== undefined && (cond === "pan" || cond === "floor")) {
      cam.s = cond === "floor" ? lo : cam.s;
      cam.x = panK(el, PAN_MS) * play.world.grid.cols * play.cell.w * PAN_SPAN;
    }
    if (cam !== undefined && cond === "zoom") {
      const slicing = (d?.sun.slices ?? UNSEEN) !== seen;
      seen = d?.sun.slices ?? UNSEEN;
      if (performance.now() - since >= ZOOM_MS && !slicing) {
        k = (k + 1) % Math.max(S_MIN, 2 * (hi - lo));
        since = performance.now();
      }
      cam.s = hi - Math.min(k, 2 * (hi - lo) - k);
    }
    d?.touch();
    if (state === "run") {
      raf(step);
      return;
    }
    done(row(cond, frames, state === "capped", panel, (d?.sun.skips ?? UNSEEN) - k0, (d?.sun.builds ?? UNSEEN) - b0));
  };
  raf(step);
});
const ready = (): void => {
  const d = host.__driver, cam = host.__cam, play = host.__play;
  const box = document.querySelector("canvas"), now = `${box?.width}x${box?.height}`;
  /** The board's backing settles after the first resize; start once it held for SETTLE checks. */
  calm = now === size ? calm + 1 : 0;
  size = now;
  if (d === undefined || cam === undefined || play === undefined || d.stats.draws === 0 || calm < SETTLE) {
    setTimeout(ready, 200);
    return;
  }
  host.__hud?.hideBanner();
  play.followId = null;
  /** The kit smoke's zoom: the largest s that still shows VIEW_ART art px, so the art view (and the look's cost) is as large as Test gets at play zoom. */
  const board = document.querySelector("canvas");
  Object.assign(cam, { x: 0, y: 0, follow: null, s: Math.max(1, Math.floor(Math.min((board?.width ?? UNSEEN) / VIEW_ART.w, (board?.height ?? UNSEEN) / VIEW_ART.h))) });
  board?.addEventListener("contextlost", () => (lost = true));
  void (async () => {
    out.push(`F3c-b2 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · board ${board?.width}x${board?.height} s ${cam.s} · cap ${CAP ? "60" : "off"} · gates: frame p95 <= ${GATE.p95Ms} ms, dropped <= ${GATE.droppedPct}%, look <= ${GATE.mb} MB, no context loss, >= ${FLOOR} frames`);
    const still = await run("still", 0), panel = stats(gaps.slice(1)).p50;
    const range = pinch(play.cell);
    out.push(`zoom walks s ${range.hi} down to ${range.lo} and back (Test's pinch range for ${CELL > 0 ? CELL : play.cell.w} px cells at ${f1(range.kx)} board px per CSS px), one level each ${ZOOM_MS} ms once built, then floor: a pan at s ${range.lo}; look MB is the driver's count, the row's largest`, `panel ${f1(panel)} ms (the median gap of still); dropped = a gap over ${DROP.panel} x panel; hitch = a gap over ${HITCH_X} x panel`, still, await run("pan", panel), await run("zoom", panel), await run("floor", panel), `context lost: ${lost ? "yes" : "no"}`);
    const pre = Object.assign(document.createElement("pre"), { textContent: out.join("\n") });
    pre.style.cssText = "position:fixed;left:0;right:0;bottom:0;margin:0;padding:8px;background:#000c;color:#fff;font:11px monospace;white-space:pre-wrap;user-select:text;z-index:9";
    document.body.append(pre);
  })();
};
ready();
