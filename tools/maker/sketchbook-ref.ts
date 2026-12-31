import { downscaleRef, extractRefPalette, REF_PALETTE_DEFAULTS, type Downscaled, type PaletteExtract, type RefPixels } from "../../src/art/index.ts";
import { esc } from "./html.ts";
import { drawThumb, type Canvas2DLike, type PickerHost } from "./sketchbook-picker.ts";
export type SketchRef = { readonly name: string; readonly w: number; readonly h: number; readonly thumb: Downscaled; readonly ramps: number; readonly extract: PaletteExtract };
export type RefDecodeTarget = { readonly w: number; readonly h: number; readonly resized: boolean };
export type RefWorkerOutcome = { readonly tag: "ok"; readonly ref: SketchRef } | { readonly tag: "err" } | { readonly tag: "cancelled" };
export type BmpLike = { readonly width: number; readonly height: number; close(): void };
export type RawCanvasLike = { width: number; height: number; getContext(k: "2d"): { drawImage(src: unknown, x: number, y: number): void; getImageData(x: number, y: number, w: number, h: number): { readonly data: Uint8ClampedArray } } | null };
export type ResizeOpts = { readonly resizeWidth: number; readonly resizeHeight: number; readonly resizeQuality: "high" };
export type WorkerRes = { readonly ok: true; readonly token: number; readonly ref: SketchRef } | { readonly ok: false; readonly token: number };
export type WorkerLike = { onmessage: ((ev: { readonly data: WorkerRes }) => void) | null; onerror: (() => void) | null; onmessageerror?: (() => void) | null; postMessage(msg: { readonly token: number; readonly name: string; readonly file: Blob }): void; terminate(): void };
export const SB_REF_DECODE_MAX_SIDE = REF_PALETTE_DEFAULTS.sourceMaxSide;
export const SB_REF_DEFAULTS = { thumbPx: 44, zero: 0, one: 1, maxRefName: 36, emptyName: "Reference", noRefTitle: "No reference", busyText: "Reading…", emptyRamps: "No colour ramps found in that picture.", badFile: "Couldn't read that reference picture.", fallbackNote: "Background decode unavailable; reading on main thread.", workerFile: "./sketchbook-ref-worker.js" } as const;
const D = SB_REF_DEFAULTS, EMPTY = "";
type Host = { readonly Worker?: new (url: URL, opts: { readonly type: "module" }) => WorkerLike; readonly OffscreenCanvas?: unknown; readonly createImageBitmap?: (b: Blob, opts?: ResizeOpts) => Promise<BmpLike>; readonly document?: { createElement(tag: "canvas"): RawCanvasLike }; readonly Image?: new () => { src: string; naturalWidth: number; naturalHeight: number; decode(): Promise<void> }; readonly URL?: { createObjectURL(b: Blob): string; revokeObjectURL(u: string): void } };
let refWorker: WorkerLike | null = null, refBusyWorker = false, finishPending: ((out: RefWorkerOutcome) => void) | null = null;
export const hasRefWorker = (): boolean => {
  const g = globalThis as unknown as Host;
  return typeof g.Worker === "function" && typeof g.OffscreenCanvas === "function";
};
export function cancelRefDecode(): void {
  const done = finishPending;
  refWorker?.terminate();
  refWorker = null;
  refBusyWorker = false;
  done?.({ tag: "cancelled" });
}
export function decodeRefInWorker(name: string, file: Blob, token: number): Promise<RefWorkerOutcome> {
  const g = globalThis as unknown as Host;
  if (typeof g.Worker !== "function" || typeof g.OffscreenCanvas !== "function") return Promise.resolve({ tag: "err" });
  if (refBusyWorker || refWorker === null) {
    cancelRefDecode();
    refWorker = new g.Worker(new URL(D.workerFile, import.meta.url), { type: "module" });
  }
  const worker = refWorker;
  refBusyWorker = true;
  return new Promise<RefWorkerOutcome>((resolve) => {
    const settle = (out: RefWorkerOutcome): void => {
      if (finishPending !== settle) return;
      finishPending = null;
      refBusyWorker = false;
      resolve(out);
    };
    finishPending = settle;
    worker.onmessage = (ev) => {
      if (ev.data.token !== token) return;
      settle(ev.data.ok ? { tag: "ok", ref: ev.data.ref } : { tag: "err" });
    };
    worker.onerror = worker.onmessageerror = () => void (cancelRefDecode(), settle({ tag: "err" }));
    worker.postMessage({ token, name, file });
  });
}
export function refDecodeTarget(w: number, h: number): RefDecodeTarget {
  const long = Math.max(w, h);
  if (long <= SB_REF_DECODE_MAX_SIDE) return { w, h, resized: false };
  const scale = SB_REF_DECODE_MAX_SIDE / long;
  return { w: Math.max(D.one, Math.round(w * scale)), h: Math.max(D.one, Math.round(h * scale)), resized: true };
}
export function readBitmapPixels(bmp: BmpLike, cv: RawCanvasLike): RefPixels {
  try {
    if (bmp.width > SB_REF_DECODE_MAX_SIDE || bmp.height > SB_REF_DECODE_MAX_SIDE || bmp.width < D.one || bmp.height < D.one) {
      throw new Error("bounded decode unavailable");
    }
    cv.width = bmp.width;
    cv.height = bmp.height;
    const ctx = cv.getContext("2d");
    if (ctx === null) {
      throw new Error("2d context unavailable");
    }
    ctx.drawImage(bmp, D.zero, D.zero);
    const img = ctx.getImageData(D.zero, D.zero, bmp.width, bmp.height);
    return { w: bmp.width, h: bmp.height, rgba: new Uint8Array(img.data.buffer, img.data.byteOffset, img.data.byteLength) };
  } finally {
    cv.width = D.zero;
    cv.height = D.zero;
    bmp.close();
  }
}
const shortName = (raw: string): string => {
  const clean = raw.trim();
  if (clean.length === D.zero) return D.emptyName;
  return clean.length > D.maxRefName ? clean.slice(D.zero, D.maxRefName - D.one) + "…" : clean;
};
export function decodeRefPixels(name: string, px: RefPixels): SketchRef {
  const thumb = downscaleRef(px), extract = extractRefPalette(px);
  return { name: shortName(name), w: px.w, h: px.h, thumb, ramps: extract.ramps.length, extract };
}
export async function decodeImageFile(file: Blob): Promise<RefPixels> {
  const g = globalThis as unknown as Host;
  if (typeof g.createImageBitmap !== "function" || g.document === undefined || g.Image === undefined || g.URL === undefined) {
    throw new Error("image decode unavailable");
  }
  const url = g.URL.createObjectURL(file);
  let natW: number = D.zero, natH: number = D.zero;
  try {
    const img = new g.Image();
    img.src = url;
    await img.decode();
    natW = img.naturalWidth;
    natH = img.naturalHeight;
  } finally {
    g.URL.revokeObjectURL(url);
  }
  if (natW < D.one || natH < D.one) {
    throw new Error("reference size unreadable");
  }
  const target = refDecodeTarget(natW, natH);
  const bmp = target.resized ? await g.createImageBitmap(file, { resizeWidth: target.w, resizeHeight: target.h, resizeQuality: "high" }) : await g.createImageBitmap(file);
  return readBitmapPixels(bmp, g.document.createElement("canvas"));
}
const rampLabel = (n: number): string => String(n) + (n === D.one ? " ramp · in Palette" : " ramps · in Palette");
export function refRowHtml(ref: SketchRef | null, busy: boolean, pulseChange = false): string {
  const thumb = ref === null ? '<span class="sb-ref-thumb is-empty" aria-hidden="true">IMG</span>' : '<span class="sb-ref-thumb"><canvas data-sb-ref-cv="1" width="' + String(D.thumbPx) + '" height="' + String(D.thumbPx) + '"></canvas></span>';
  const title = ref === null ? D.noRefTitle : ref.name, sub = busy ? D.busyText : ref === null ? EMPTY : rampLabel(ref.ramps);
  const busyRow = busy ? ' aria-busy="true" data-busy="1"' : EMPTY, busyBtn = (busy ? ' data-busy="1"' : EMPTY) + (pulseChange ? ' data-pulse="1"' : EMPTY), disAttr = busy ? " disabled" : EMPTY;
  return '<section class="sb-ref-row" aria-label="Reference picture"' + busyRow + ">" + thumb + '<div class="sb-ref-copy"><span class="sb-ref-name">' + esc(title) + '</span><span class="sb-ref-sub">' + esc(sub) + '</span></div><label class="btn ghost sb-ref-btn"' + busyBtn + '>Change<input type="file" data-sb-ref="1" accept="image/png,image/jpeg,image/webp" aria-label="Change"' + disAttr + "></label></section>";
}
export function mountRef(root: PickerHost, ref: SketchRef | null): void {
  if (ref === null) return;
  const el = root.querySelector('canvas[data-sb-ref-cv="1"]') as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
  const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
  if (ctx === null) return;
  drawThumb(ctx, { w: ref.thumb.w, h: ref.thumb.h, rgba: ref.thumb.rgba, foot: [D.zero, D.zero], k: D.one, shadow: [], warnings: [] }, D.thumbPx);
}
