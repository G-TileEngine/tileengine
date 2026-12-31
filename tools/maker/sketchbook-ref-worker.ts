import { decodeRefPixels, readBitmapPixels, refDecodeTarget, SB_REF_DEFAULTS, type BmpLike, type RawCanvasLike, type ResizeOpts, type WorkerRes } from "./sketchbook-ref.ts";
type Req = { readonly token: number; readonly name: string; readonly file: Blob };
type WorkerScope = { onmessage: ((ev: { readonly data: Req }) => void) | null; postMessage(msg: WorkerRes, transfer?: readonly ArrayBufferLike[]): void; readonly createImageBitmap?: (b: Blob, opts?: ResizeOpts) => Promise<BmpLike>; readonly OffscreenCanvas?: new (w: number, h: number) => RawCanvasLike };
const scope = globalThis as unknown as WorkerScope;
async function runDecode(file: Blob) {
  if (typeof scope.createImageBitmap !== "function" || scope.OffscreenCanvas === undefined) {
    throw new Error("worker decode unavailable");
  }
  const raw = await scope.createImageBitmap(file);
  const target = refDecodeTarget(raw.width, raw.height);
  let bmp = raw;
  if (target.resized) {
    raw.close();
    bmp = await scope.createImageBitmap(file, { resizeWidth: target.w, resizeHeight: target.h, resizeQuality: "high" });
  }
  return readBitmapPixels(bmp, new scope.OffscreenCanvas(SB_REF_DEFAULTS.one, SB_REF_DEFAULTS.one));
}
scope.onmessage = (ev) => {
  const { token, name, file } = ev.data;
  void runDecode(file).then((px) => {
    const ref = decodeRefPixels(name, px);
    scope.postMessage({ ok: true, token, ref }, [ref.thumb.rgba.buffer]);
  }).catch(() => {
    scope.postMessage({ ok: false, token });
  });
};
