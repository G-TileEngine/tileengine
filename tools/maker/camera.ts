/** M1-1b shell camera: pure pan/zoom state { x, y, s } for the mounted stage grid. Cell size is the maker's 48 px cell. */
export type Cam = { x: number; y: number; s: number };
export type View = { readonly w: number; readonly h: number; readonly cols: number; readonly rows: number };
export const CELL = 48, MIN_CELL = 44, TAP_PX = 12, ACROSS = 14, S_MIN = 0.25, S_MAX = 2;
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
/** Default framing: fits and centres narrow maps, and keeps wide-map cells at least MIN_CELL (44 px) so every tile stays tappable on phones. */
export function defaultCamera(v: View): Cam {
  const fitW = v.w / (Math.max(1, v.cols) * CELL), wide = Math.max(MIN_CELL / CELL, v.w / (ACROSS * CELL));
  const s = clamp(v.cols * CELL <= v.w ? Math.min(1, fitW) : wide, S_MIN, S_MAX);
  return clampCamera({ x: 0, y: 0, s }, v);
}
/** Keeps the map in view: an axis smaller than the view is centred, a larger one cannot be dragged past its edges. */
export function clampCamera(cam: Cam, v: View): Cam {
  const s = clamp(cam.s, S_MIN, S_MAX), mw = v.cols * CELL * s, mh = v.rows * CELL * s;
  const x = mw <= v.w ? (v.w - mw) / 2 : clamp(cam.x, v.w - mw, 0);
  const y = mh <= v.h ? (v.h - mh) / 2 : clamp(cam.y, v.h - mh, 0);
  return { x, y, s };
}
export const panBy = (cam: Cam, dx: number, dy: number, v: View): Cam => clampCamera({ x: cam.x + dx, y: cam.y + dy, s: cam.s }, v);
/** Zooms by factor, keeping the map point under (px, py) (view px) fixed. */
export function zoomAt(cam: Cam, factor: number, px: number, py: number, v: View): Cam {
  const s = clamp(cam.s * factor, S_MIN, S_MAX), k = s / cam.s;
  return clampCamera({ x: px - (px - cam.x) * k, y: py - (py - cam.y) * k, s }, v);
}
export const recentreCamera = (v: View): Cam => defaultCamera(v);
/** True once a one-finger drag moved past the tap threshold; such a drag pans and never clicks a cell. */
export const isDrag = (dx: number, dy: number): boolean => Math.hypot(dx, dy) >= TAP_PX;
export const cameraCss = (cam: Cam): string => "translate3d(" + cam.x + "px, " + cam.y + "px, 0) scale(" + cam.s + ")";
let cam: Cam | null = null, owner = "";
/** The live camera for this stage, project and map size; a new stage, project or map size (cols x rows) starts at the default framing. */
export function cameraFor(key: string, v: View): Cam {
  const full = key + "/" + String(v.cols) + "x" + String(v.rows);
  if (cam === null || owner !== full) {
    owner = full;
    cam = defaultCamera(v);
  }
  return cam;
}
export function setCamera(next: Cam): void {
  cam = next;
}
export function dropCamera(): void {
  cam = null;
}
export const heldCamera = (): Cam | null => cam;
