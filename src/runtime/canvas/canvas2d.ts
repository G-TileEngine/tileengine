import { CHUNK, LOOK, STEPS, isStatic, type Cam, type DrawOp, type Fit, type LightPlan, type Pixels, type RenderScene, type Renderer, type Sheet, type TileLayer } from "../render/index.ts";
/** F3c-b2 r3: the look's GPU pass is part of this backend (the host imports the backend through this file only, step 29). */
export { SUN_FS, SUN_GL, SUN_GL_FALLBACK, SUN_STAGES, SUN_VS, sunGl, type Gl, type GlCanvas, type SunGl } from "./sun-gl.ts";

export type Ctx2D = {
  imageSmoothingEnabled: boolean; globalCompositeOperation: string; fillStyle: unknown;
  clearRect?: (x: number, y: number, w: number, h: number) => void;
  save(): void; restore(): void; beginPath(): void; rect(x: number, y: number, w: number, h: number): void; clip(): void;
  fillRect(x: number, y: number, w: number, h: number): void; translate(x: number, y: number): void; scale(x: number, y: number): void; fill?(): void;
  drawImage(img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): void; createImageData?(w: number, h: number): { data: Uint8ClampedArray }; putImageData?(data: { data: Uint8ClampedArray }, x: number, y: number): void; getImageData?(x: number, y: number, w: number, h: number): { data: Uint8ClampedArray };
};
export type CanvasLike = { width: number; height: number; getContext(id: "2d", opts?: { readonly willReadFrequently?: boolean }): Ctx2D | null; addEventListener?(type: string, fn: () => void): void; removeEventListener?(type: string, fn: () => void): void };
export type Canvas2DOptions = { readonly images: (id: string) => object | undefined; readonly makeCanvas: (w: number, h: number) => CanvasLike; readonly buildsPerFrame?: number; readonly budgetBytes?: number; readonly pixels?: (id: string) => Pixels | undefined };
export type Canvas2D = Renderer & { world(scene: RenderScene, rev: number): void; lights(plan: LightPlan, fit: Fit, cam: Cam): void; frame(id: string, frame: number, fw: number, fh: number): Pixels | undefined; busy(): boolean; dispose(): void; readonly stats: { builds: number; bytes: number; lost: boolean; missing: boolean; capped: boolean; lightBuilds: number } };
type Entry = { id: string; canvas: CanvasLike; sig: string; img: object | undefined; frame: number; bytes: number; stale: boolean };
type Box = { layer: TileLayer; c0: number; r0: number; cw: number; ch: number };

export function canvas2d(canvas: CanvasLike, opts: Canvas2DOptions): Canvas2D {
  const ctx = canvas.getContext("2d");
  if (ctx === null) throw new Error("canvas2d: no 2d context");
  const budget = opts.budgetBytes ?? 32 * 2 ** 20, limit = opts.buildsPerFrame ?? 2, stats = { builds: 0, bytes: 0, lost: false, missing: false, capped: false, lightBuilds: 0 }, lru: Entry[] = [], gen = new Map<string, Entry>();
  let scene: RenderScene | null = null, rev = Number.NaN, frame = 0, built = 0, open = false, lost = false, missing = false, capped = false, hold = false;
  let lightsKey: LightPlan | null = null, lightMiss: LightPlan | null = null, darkC: CanvasLike | null = null, glowC: CanvasLike | null = null, lightBytes = 0, genBytes = 0;
  const tileAt = (layer: TileLayer, c: number, r: number): number | null | undefined => layer.tiles[r * (scene?.cols ?? 0) + c];
  const sigOf = (layer: TileLayer, c0: number, r0: number, cw: number, ch: number): string => {
    let sig = `${layer.sheet.id}/${layer.sheet.columns}`;
    for (let r = r0; r < r0 + ch; r += 1) for (let c = c0; c < c0 + cw; c += 1) { const tile = tileAt(layer, c, r); sig += isStatic(layer, tile) ? `:${tile}` : ":."; }
    return sig;
  };
  const boxOf = (id: string): Box | null => {
    const hit = /^chunk:([ag])(\d+):(\d+),(\d+)$/.exec(id);
    const layer = hit === null || scene === null ? undefined : (hit[1] === "a" ? scene.above : scene.ground)[Number(hit[2] ?? 0)];
    if (hit === null || scene === null || layer === undefined) return null;
    const c0 = Number(hit[3]) * CHUNK, r0 = Number(hit[4]) * CHUNK;
    return c0 >= scene.cols || r0 >= scene.rows ? null : { layer, c0, r0, cw: Math.min(CHUNK, scene.cols - c0), ch: Math.min(CHUNK, scene.rows - r0) };
  };
  const drop = (entry: Entry): void => { const at = lru.indexOf(entry); if (at >= 0) lru.splice(at, 1); stats.bytes -= entry.bytes; entry.canvas.width = 0; entry.canvas.height = 0; };
  const touch = (entry: Entry): void => { const at = lru.indexOf(entry); if (at >= 0) lru.splice(at, 1); lru.push(entry); entry.frame = frame; };
  const tileBlit = (onto: Ctx2D, img: object, sheet: Sheet, tile: number, dx: number, dy: number, dw: number, dh: number): void => {
    const cols = Math.max(1, sheet.columns);
    onto.drawImage(img, (tile % cols) * sheet.fw, Math.floor(tile / cols) * sheet.fh, sheet.fw, sheet.fh, dx, dy, dw, dh);
  };
  const paint = (img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number, op: DrawOp, flipX: boolean): void => {
    const mode = op === "add" ? "lighter" : op === "multiply" ? "multiply" : "";
    if (mode !== "") ctx.globalCompositeOperation = mode;
    try {
      if (!flipX) ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
      else { ctx.save(); try { ctx.translate(dx + dw, dy); ctx.scale(-1, 1); ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh); } finally { ctx.restore(); } }
    } finally { if (mode !== "") ctx.globalCompositeOperation = "source-over"; }
  };
  const eachStatic = (box: Box, draw: (tile: number, c: number, r: number) => void): void => {
    for (let r = box.r0; r < box.r0 + box.ch; r += 1) for (let c = box.c0; c < box.c0 + box.cw; c += 1) { const tile = tileAt(box.layer, c, r); if (isStatic(box.layer, tile)) draw(tile, c, r); }
  };
  const bake = (id: string, box: Box): Entry | null => {
    const img = opts.images(box.layer.sheet.id), map = scene;
    if (img === undefined || map === null) { missing = true; return null; }
    const w = box.cw * map.tileW, h = box.ch * map.tileH, made = opts.makeCanvas(w, h), bctx = made.getContext("2d");
    if (bctx === null) { missing = true; return null; }
    bctx.imageSmoothingEnabled = false;
    eachStatic(box, (tile, c, r) => tileBlit(bctx, img, box.layer.sheet, tile, (c - box.c0) * map.tileW, (r - box.r0) * map.tileH, box.layer.sheet.fw, box.layer.sheet.fh));
    const entry: Entry = { id, canvas: made, sig: sigOf(box.layer, box.c0, box.r0, box.cw, box.ch), img, frame, bytes: w * h * 4, stale: false };
    stats.builds += 1; stats.bytes += entry.bytes; built += 1; lru.push(entry);
    return entry;
  };
  const freeLights = (): void => { stats.bytes -= lightBytes; lightBytes = 0; lightsKey = null; if (darkC !== null) { darkC.width = 0; darkC.height = 0; } if (glowC !== null) { glowC.width = 0; glowC.height = 0; } darkC = null; glowC = null; };
  const dropGen = (entry: Entry): void => { gen.delete(entry.id); stats.bytes -= entry.bytes; genBytes -= entry.bytes; entry.canvas.width = 0; entry.canvas.height = 0; };
  const onLost = (): void => { lost = true; stats.lost = true; }, onRestored = (): void => { lost = false; stats.lost = false; hold = true; stats.missing = false; lightMiss = null; freeLights(); for (const entry of [...lru]) drop(entry); for (const entry of [...gen.values()]) dropGen(entry); };
  canvas.addEventListener?.("contextlost", onLost); canvas.addEventListener?.("contextrestored", onRestored);
  return {
    stats,
    world(next, nextRev) {
      scene = next;
      if (nextRev === rev) return;
      rev = nextRev;
      for (const entry of [...lru]) {
        const box = boxOf(entry.id);
        if (box === null) { drop(entry); continue; }
        if (entry.sig !== sigOf(box.layer, box.c0, box.r0, box.cw, box.ch) || opts.images(box.layer.sheet.id) !== entry.img) entry.stale = true;
      }
    },
    busy: () => !lost && (hold || missing || capped),
    dispose() { canvas.removeEventListener?.("contextlost", onLost); canvas.removeEventListener?.("contextrestored", onRestored); for (const entry of [...lru]) drop(entry); for (const entry of [...gen.values()]) dropGen(entry); freeLights(); lightMiss = null; scene = null; },
    lights(plan, fit, cam) {
      if (!open || lost) return;
      if (lightMiss === plan) return;
      if (lightsKey !== plan) {
        const same = darkC !== null && glowC !== null && darkC.width === plan.w && darkC.height === plan.h;
        if (!same) freeLights();
        const dark = same && darkC !== null ? darkC : opts.makeCanvas(plan.w, plan.h), glow = same && glowC !== null ? glowC : opts.makeCanvas(plan.w, plan.h);
        if (same) { dark.width = plan.w; glow.width = plan.w; }
        const dctx = dark.getContext("2d"), gctx = glow.getContext("2d");
        if (dctx === null || gctx === null) { dark.width = 0; dark.height = 0; glow.width = 0; glow.height = 0; freeLights(); lightMiss = plan; missing = true; return; }
        const put = (onto: Ctx2D, colour: (i: number) => string): void => { onto.imageSmoothingEnabled = false; for (let y = 0; y < plan.h; y += 1) { let from = -1, ink = ""; for (let x = 0; x <= plan.w; x += 1) { const c = x < plan.w ? colour(y * plan.w + x) : ""; if (c === ink) continue; if (from >= 0) { onto.fillStyle = ink; onto.fillRect(from, y, x - from, 1); } from = c === "" ? -1 : x; ink = c; } } };
        put(dctx, (i) => { const k = plan.dark[i] ?? 0; return k === 0 ? "" : `rgba(3,8,26,${k / STEPS})`; });
        put(gctx, (i) => { const lv = plan.level[i] ?? 0; if (lv < 4) return ""; const idx = plan.tint?.[i] ?? 0; const ink = idx > 0 ? plan.colours?.[idx - 1] ?? "255,176,72" : "255,176,72"; return `rgba(${ink},${((lv - 3) * 2) / STEPS})`; });
        if (!same) { lightBytes = plan.w * plan.h * 8; stats.bytes += lightBytes; darkC = dark; glowC = glow; }
        lightsKey = plan; stats.lightBuilds += 1;
      }
      if (darkC === null || glowC === null) return;
      const dx = fit.padX - cam.devX, dy = fit.padY - cam.devY, dw = plan.w * plan.res * fit.s, dh = plan.h * plan.res * fit.s;
      ctx.imageSmoothingEnabled = false; ctx.drawImage(darkC, 0, 0, plan.w, plan.h, dx, dy, dw, dh);
      ctx.globalCompositeOperation = "lighter"; ctx.drawImage(glowC, 0, 0, plan.w, plan.h, dx, dy, dw, dh); ctx.globalCompositeOperation = "source-over";
    },
    beginFrame(fit: Fit, clear: string) {
      frame += 1; built = 0; missing = false; capped = false;
      if (open) { ctx.restore(); open = false; }
      if (lost) return;
      if (canvas.width !== fit.devW) canvas.width = fit.devW;
      if (canvas.height !== fit.devH) canvas.height = fit.devH;
      ctx.imageSmoothingEnabled = false; ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = clear; ctx.fillRect(0, 0, fit.devW, fit.devH);
      ctx.save(); open = true; ctx.beginPath(); ctx.rect(fit.padX, fit.padY, fit.artW * fit.s, fit.artH * fit.s); ctx.clip();
    },
    frame(id, index, fw, fh) {
      const img = opts.images(id); if (img === undefined) return undefined;
      const cols = Math.max(1, Math.floor(((img as { width?: number }).width ?? fw) / fw) || 1), bctx = opts.makeCanvas(fw, fh).getContext("2d");
      if (bctx?.getImageData === undefined) return undefined;
      bctx.drawImage(img, (index % cols) * fw, Math.floor(index / cols) * fh, fw, fh, 0, 0, fw, fh); return { w: fw, h: fh, data: bctx.getImageData(0, 0, fw, fh).data };
    },
    drawImage(id, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX) {
      if (lost) return;
      if (!id.startsWith("chunk:")) {
        const hit = gen.get(id);
        if (hit !== undefined) { gen.delete(id); hit.frame = frame; gen.set(id, hit); paint(hit.canvas, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX); return; }
        const px = opts.pixels?.(id);
        if (px !== undefined) {
          const made = opts.makeCanvas(px.w, px.h), bctx = made.getContext("2d");
          if (bctx?.createImageData === undefined || bctx.putImageData === undefined) { missing = true; return; }
          const image = bctx.createImageData(px.w, px.h); image.data.set(px.data); bctx.putImageData(image, 0, 0);
          gen.set(id, { id, canvas: made, sig: "", img: undefined, frame, bytes: px.w * px.h * 4, stale: false }); stats.bytes += px.w * px.h * 4; genBytes += px.w * px.h * 4; paint(made, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX); return;
        }
        const img = opts.images(id);
        if (img === undefined) missing = true; else paint(img, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX);
        return;
      }
      const box = boxOf(id), map = scene;
      if (box === null || map === null) { missing = true; return; }
      const hit = lru.find((entry) => entry.id === id);
      if (hit !== undefined && !hit.stale) { touch(hit); paint(hit.canvas, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX); return; }
      if (built < limit) { if (hit !== undefined) drop(hit); const made = bake(id, box); if (made !== null) paint(made.canvas, sx, sy, sw, sh, dx, dy, dw, dh, op, flipX); return; }
      const img = opts.images(box.layer.sheet.id), scaleX = dw / (box.cw * map.tileW || 1), scaleY = dh / (box.ch * map.tileH || 1);
      if (img === undefined) { missing = true; return; }
      capped = true;
      eachStatic(box, (tile, c, r) => tileBlit(ctx, img, box.layer.sheet, tile, dx + (c - box.c0) * map.tileW * scaleX, dy + (r - box.r0) * map.tileH * scaleY, box.layer.sheet.fw * scaleX, box.layer.sheet.fh * scaleY));
    },
    fillRect(x, y, w, h, colour) { if (lost) return; ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); },
    fillRects(rects, colour) { if (lost) return; ctx.beginPath(); ctx.fillStyle = colour; for (let i = 0; i < rects.length; i += 4) ctx.rect(rects[i] ?? 0, rects[i + 1] ?? 0, rects[i + 2] ?? 0, rects[i + 3] ?? 0); ctx.fill?.(); },
    endFrame() {
      if (open) { ctx.restore(); open = false; }
      if (!lost) { while (genBytes + lightBytes > LOOK.cacheBytes) { const oldest = gen.values().next().value; if (oldest === undefined || oldest.frame === frame) break; dropGen(oldest); } while (stats.bytes > budget) { const oldest = lru[0]; if (oldest === undefined || oldest.frame === frame) break; drop(oldest); } for (const entry of [...gen.values()]) if (frame - entry.frame >= 120) dropGen(entry); }
      stats.missing = missing; stats.capped = capped;
      if (!lost && !missing && !capped) hold = false;
    },
  };
}
