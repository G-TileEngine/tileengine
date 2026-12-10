import project from "../../data/templates/demo.tileproj/project.json" with { type: "json" };
import manifest from "../art-bake/pack-manifest.json" with { type: "json" };
import { createClock } from "../../src/core/clock/index.ts";
import { createDriver, type Driver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
import { fitView, type Band, type DrawOp, type Fit, type Overlay } from "../../src/runtime/render/index.ts";
import { createSceneLink, type SceneObject, type SceneUnit } from "../../src/runtime/scene/world-scene.ts";
import { floorS } from "../play-stage/camera-touch.ts";
import { kindsOf, redraw, warmRects } from "./rebuild.ts";
import { boxOf, dirtyRects, screen, shade, SHAFT, shafts, sky, type Rect, type Rgba } from "./sun.ts";
import { CAP_MS, CONDS, ends, FLOOR, panK, table, variantsOf, type Mem, type Row } from "./table.ts";
import { CROP, PLACE, SIZE, TILE, trialWorld, type Size } from "./world.ts";
/** F3c-T3 phone trial (plan § (i), T2 plus the faster redraw): variants 0 and C (?variants=0AC adds A), each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each time and no frame floor, smokes only). */
const q = new URLSearchParams(location.search), SKY = (q.get("sky") ?? q.get("shot")) === "world" ? "world" : "screen", UNDER = q.get("order") === "under", SCALE = q.get("fast") === "1" ? 0.1 : 1;
const SHOT = q.get("shot"), PAN = Number(q.get("pan") ?? 0) * TILE, SOAK = Number(q.get("soak") ?? 0) * 1000, CHUNK_PX = 16 * TILE, EVERY = 300;
const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 }, MIN_FRAMES = SCALE === 1 ? FLOOR : 0, NO_MS = 0;
const board = document.getElementById("board") as HTMLCanvasElement, read = document.getElementById("read") as HTMLElement, copy = document.getElementById("copy") as HTMLButtonElement;
const pics = new Map<string, ImageBitmap>(), layers = new Map<string, OffscreenCanvas>();
for (const id of Object.keys(project.project.assets)) pics.set(id, await createImageBitmap(await (await fetch(new URL(`../../data/templates/demo.tileproj/assets/${id}.png`, import.meta.url))).blob()));
const sizes: Record<string, Size> = Object.fromEntries([...pics].map(([id, b]) => [id, { w: b.width, h: b.height }]));
const trial = trialWorld(project, manifest, sizes), link = createSceneLink(), clock = createClock();
const plan = SHOT !== null ? [["C", "still"] as const] : variantsOf(q.get("variants")).flatMap((v) => CONDS.map((c) => [v, c] as const));
const rows: Row[] = [], mems: Mem[] = [], fresh = () => ({ t0: performance.now(), bootAt: performance.now(), firstMs: 0, placed: 0, layerBuilds: 0, prevTs: -1, chunkMs: null as number | null, coldMs: null as number | null, warmMs: null as number | null, heap: null as number | null, objects: [...trial.world.objects] as SceneObject[] });
const ms: number[] = [], gaps: number[] = [];
let at = 0, done = false, driver: Driver | undefined, run = fresh(), cam = { x: 0, y: 0, s: 1, padX: 0, padY: 0 };
const put = (id: string, img: Rgba): void => {
  const old = layers.get(id), c = old !== undefined && old.width === img.w && old.height === img.h ? old : new OffscreenCanvas(img.w, img.h);
  c.getContext("2d")?.putImageData(new ImageData(img.data, img.w, img.h), 0, 0);
  layers.set(id, c);
  run.layerBuilds += 1;
};
const lay = (band: Exclude<Band, "base">, id: string, x: number, y: number, op: DrawOp): Overlay => ({ band, sheet: { id, columns: 1, fw: layers.get(id)?.width ?? 1, fh: layers.get(id)?.height ?? 1 }, x, y, op });
const statics = (): ReturnType<typeof trial.casterOf>[] => run.objects.map(trial.casterOf);
const chunks = Array.from({ length: Math.ceil(SIZE / 16) ** 2 }, (_, i) => [i % Math.ceil(SIZE / 16), Math.floor(i / Math.ceil(SIZE / 16))] as const);
/** World-px starts of the shaft tiles that cover [a, a + n): the shaft pattern repeats every SHAFT.period px in x and y, so C draws one cached period tile, not a map-sized layer. */
const span = (a: number, n: number): number[] => Array.from({ length: Math.floor((a + n) / SHAFT.period) - Math.floor(a / SHAFT.period) + 1 }, (_, i) => (Math.floor(a / SHAFT.period) + i) * SHAFT.period);
const buildChunk = (cx: number, cy: number): void => {
  const x0 = cx * CHUNK_PX, y0 = cy * CHUNK_PX, w = Math.min(CHUNK_PX, SIZE * TILE - x0), h = Math.min(CHUNK_PX, SIZE * TILE - y0);
  put(`c:s:${cx},${cy}`, shade(statics(), x0, y0, w, h));
};
/** The one scratch image of this page's link (Ruling 2, Law 13): one chunk square, 512 × 512 × 4 bytes = 1 MiB, reused by every redraw; never one per chunk. */
const scratch = new ImageData(CHUNK_PX, CHUNK_PX);
/** C's redraw of world rect r: every chunk it touches gets a fresh shade of just that part through the scratch, put at (dx, dy) on the existing chunk canvas. Placements count as layer builds; the warm-up does not. */
const redo = (r: Rect, counted: boolean): void => {
  const casters = statics();
  for (const [cx, cy, dx, dy, dw, dh] of dirtyRects(r, SIZE * TILE, CHUNK_PX)) {
    const ctx = layers.get(`c:s:${cx},${cy}`)?.getContext("2d");
    if (ctx === null || ctx === undefined) continue;
    redraw(casters, [cx * CHUNK_PX + dx, cy * CHUNK_PX + dy, cx * CHUNK_PX + dx + dw, cy * CHUNK_PX + dy + dh], scratch, (img, w, h) => ctx.putImageData(img, dx, dy, 0, 0, w, h));
    run.layerBuilds += counted ? 1 : 0;
  }
};
const touch = (obj: SceneObject): void => redo(boxOf(trial.casterOf(obj)), true);
/** The warm-up (Ruling 1): one WARM_PX redraw per caster kind, after the chunks are built and before the first measured placement. It redraws pixels the chunks already hold, so the picture does not change. */
const warm = (): void => {
  for (const r of warmRects(kindsOf(run.objects).map(trial.casterOf), SIZE * TILE)) redo(r, false);
};
/** The host sizes the backing store: CSS size × devicePixelRatio, rounded (the env has no ResizeObserver, so the driver's fit is this fit); the scale is play-stage's floorS (a tile at least 44 CSS px). */
function fitNow(): Fit {
  const w = Math.round(board.clientWidth * devicePixelRatio), h = Math.round(board.clientHeight * devicePixelRatio);
  if (board.width !== w || board.height !== h) {
    Object.assign(board, { width: w, height: h });
  }
  return fitView(w, h, floorS(devicePixelRatio, { w: TILE, h: TILE }), TILE, TILE);
}
/** Variant 0 has no layers. A rebuilds the view-sized layers on every drawn frame; C builds the shade chunk layers on map change, the shaft period tile once, and the screen layers on fit change. Unit contact shadows are stamped per frame in A and C. */
function ours(variant: string, x: number, y: number, fit: Fit, units: readonly SceneUnit[]): Overlay[] {
  if (variant === "0") return [];
  const band = UNDER ? "fxGround" : "wash", v = variant === "A" ? "a" : "c", world = SKY === "world", a = variant === "A";
  for (const [id, img] of a ? ([["a:s", () => shade(statics(), x, y, fit.artW, fit.artH)], ["a:h", () => shafts(x, y, fit.artW, fit.artH)]] as const) : []) put(id, img());
  for (const id of a || layers.get("c:v")?.width !== fit.artW || layers.get("c:v")?.height !== fit.artH ? [`${v}:v`] : []) put(id, screen(fit.artW, fit.artH));
  for (const id of a || layers.get("c:k") === undefined ? [`${v}:k`] : []) put(id, sky(world && !a ? SIZE * TILE : fit.artW, TILE, world && a ? x : 0, 0));
  const base = a ? [lay(band, "a:s", x, y, "multiply"), lay("wash", "a:h", x, y, "add")] : [...chunks.map(([cx, cy]) => lay(band, `c:s:${cx},${cy}`, cx * CHUNK_PX, cy * CHUNK_PX, "multiply")), ...span(x, fit.artW).flatMap((tx) => span(y, fit.artH).map((ty) => lay("wash", "c:h", tx, ty, "add")))];
  const dots = units.map((u) => lay("fxGround", `dot:${u.sprite}`, Math.round(trial.contactOf(u).x) - TILE / 2, Math.round(trial.contactOf(u).y) - TILE / 4, "multiply"));
  return [...base, ...dots, lay("wash", `${v}:v`, x, y, "multiply"), lay("wash", `${v}:k`, world && !a ? 0 : x, world ? 0 : y, "normal")];
}
const view = (): ReturnType<Parameters<typeof createDriver>[0]["view"]> => {
  const [variant, cond] = plan[at] ?? ["C", "still"], el = performance.now() - run.t0, fit = fitNow(), maxX = Math.max(0, SIZE * TILE - fit.artW), maxY = Math.max(0, SIZE * TILE - fit.artH);
  const k = panK(el, (MS["pan"] ?? 1) * SCALE), still = Math.min(maxX, Math.max(0, CROP.oak[0] * TILE - Math.floor(fit.artW / 2))) + PAN;
  const x = cond === "pan" ? Math.round(maxX * k) : still, y = cond === "pan" ? Math.round(maxY * k) : 0;
  for (; cond === "place" && run.placed < PLACE.length && el >= run.placed * EVERY * SCALE; run.placed += 1) {
    const [c, r] = PLACE[run.placed] ?? [0, 0], start = performance.now(), obj = { assetId: trial.ids["oak-400-32"] ?? "", at: { c, r } };
    run.objects = [...run.objects, obj];
    for (const placed of variant === "C" ? [obj] : []) touch(placed);
    const took = performance.now() - start;
    run.chunkMs = variant === "C" ? Math.max(run.chunkMs ?? NO_MS, took) : null;
    run.coldMs = variant === "C" && run.placed === 0 ? took : run.coldMs;
    run.warmMs = variant === "C" && run.placed > 0 ? Math.max(run.warmMs ?? NO_MS, took) : run.warmMs;
  }
  const units = trial.unitsAt(clock.now(), cond === "still"), scene = link.scene({ ...trial.world, objects: run.objects, units }, { tMs: clock.now(), stepMs: clock.stepMs });
  cam = { x, y, s: fit.s, padX: fit.padX, padY: fit.padY };
  return { scene: { ...scene, overlays: [...scene.overlays, ...ours(variant, x, y, fit, units)] }, x, y, s: fit.s };
};
const load = (id: string): Promise<object> => (pics.get(id) ?? layers.get(id)) === undefined ? Promise.reject(new Error(`f3c-trial: no picture ${id}`)) : Promise.resolve(pics.get(id) ?? layers.get(id) ?? {});
function boot(): void {
  driver?.dispose();
  layers.clear();
  run = fresh();
  const variant = plan[at]?.[0] ?? "C";
  for (const u of variant === "0" ? [] : trial.unitsAt(0, false)) put(`dot:${u.sprite}`, shade([{ ...trial.contactOf(u), x: TILE / 2, y: TILE / 4 }], 0, 0, TILE, TILE / 2));
  for (const [cx, cy] of variant === "C" ? chunks : []) buildChunk(cx, cy);
  for (const go of variant === "C" ? [warm] : []) go();
  for (const id of variant === "C" ? ["c:h"] : []) put(id, shafts(0, 0, SHAFT.period, SHAFT.period));
  driver = createDriver({ env, canvas: board as unknown as HostCanvas, clock, clear: "#0d1220", load, view, ...(q.get("cap") === "60" ? { capFps: 60 } : {}) });
  driver.start();
}
function advance(): void {
  const [variant, cond] = plan[at] ?? ["C", "still"], soak = variant === "C" && cond === "still" && SOAK > 0, el = performance.now() - run.t0, used = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory?.usedJSHeapSize;
  run.heap = typeof used === "number" ? used / 1_048_576 : run.heap;
  read.textContent = `F3c-T3 trial: variant ${variant}, ${cond}, ${Math.floor(el / 1000)} s, ${ms.length} frames (${at + 1} of ${plan.length})`;
  const state = soak ? (el >= SOAK ? "done" : "run") : ends(el, ms.length, (MS[cond] ?? 0) * SCALE, cond !== "place" || run.placed >= PLACE.length, MIN_FRAMES, CAP_MS * SCALE);
  if (SHOT !== null || done || state === "run" || driver === undefined) return;
  rows.push({ variant, cond, ms: ms.splice(0), gaps: gaps.splice(0), capped: state === "capped" });
  Object.assign(run, { prevTs: -1, t0: performance.now() });
  at += 1;
  if (plan[at]?.[0] === variant) return;
  mems.push({ variant, mb: driver.backend.stats.bytes / 1_048_576, layerMb: [...layers.values()].reduce((sum, c) => sum + c.width * c.height * 4, 0) / 1_048_576, builds: driver.backend.stats.builds, layerBuilds: run.layerBuilds, heapMb: run.heap, firstMs: run.firstMs, chunkMs: run.chunkMs, coldMs: run.coldMs, warmMs: run.warmMs, lost: driver.backend.stats.lost });
  if (at < plan.length) return boot();
  driver.dispose();
  done = true;
  read.textContent = table(`F3c-T3 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
  copy.hidden = false;
}
/** Drawn-frame ms is the time spent in a rAF callback that drew (view() builds included); gaps are every rAF interval. */
function tick(cb: (ts: number) => void, ts: number): void {
  const before = driver?.stats.draws ?? 0, start = performance.now();
  cb(ts);
  const drew = (driver?.stats.draws ?? 0) > before, end = performance.now();
  ms.push(...(drew ? [end - start] : []));
  gaps.push(...(run.prevTs >= 0 ? [ts - run.prevTs] : []));
  Object.assign(run, { prevTs: ts, firstMs: drew && run.firstMs === 0 ? end - run.bootAt : run.firstMs });
  advance();
}
const env = { requestAnimationFrame: (cb: (ts: number) => void): number => window.requestAnimationFrame((ts) => tick(cb, ts)), cancelAnimationFrame: (id: number): void => window.cancelAnimationFrame(id), document, OffscreenCanvas, get devicePixelRatio() { return devicePixelRatio; } } as unknown as HostEnv;
copy.addEventListener("click", () => void navigator.clipboard.writeText(read.textContent));
/** For the smokes: the camera, the result and a 4× nearest-neighbour crop of the board in device px. */
const crop4 = (x: number, y: number, w: number, h: number): string => {
  const out = Object.assign(document.createElement("canvas"), { width: w * 4, height: h * 4 }), g = out.getContext("2d");
  Object.assign(g ?? {}, { imageSmoothingEnabled: false });
  g?.drawImage(board, x, y, w, h, 0, 0, w * 4, h * 4);
  return out.toDataURL("image/png");
};
Object.assign(window, { trial: () => ({ cam, done, table: done ? read.textContent : "" }), crop4 });
boot();
