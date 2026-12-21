/** A placed object's nudge (project-format r44, CN-031): integer art px added to its drawn foot, x right and y down. Visual only. */
export type Nudge = { readonly x: number; readonly y: number };
export type NudgeRead = { readonly nudge: Nudge | null; readonly bad: boolean };
export type TileSize = { readonly w: number; readonly h: number };
/** Law 12: r42 `tileSizeDefault` when neither `map.tile` nor `settings.tileSize` is set. */
export const TILE_SIZE_DEFAULT = 16;
const NONE: NudgeRead = { nudge: null, bad: false };
const BAD: NudgeRead = { nudge: null, bad: true };
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const side = (v: unknown): number | null => (typeof v === "number" && Number.isInteger(v) && v >= 1 ? v : null);
/** The tile size a map's nudges are bounded by: `map.tile {w, h}`, else `settings.tileSize` square, else TILE_SIZE_DEFAULT. */
export function nudgeTile(map: unknown, settings: unknown): TileSize {
  const tile = isObj(map) && isObj(map["tile"]) ? map["tile"] : {}, w = side(tile["w"]), h = side(tile["h"]);
  if (w !== null && h !== null) {
    return { w, h };
  }
  const size = isObj(settings) ? side(settings["tileSize"]) : null;
  return size === null ? { w: TILE_SIZE_DEFAULT, h: TILE_SIZE_DEFAULT } : { w: size, h: size };
}
/** One `objects[]` row's stored nudge on a tile-sized map. Absent is no nudge and not bad. Anything that isn't an object with integer x and y, each within half a tile either way (inclusive), is `nudgeInvalid`: drawn with no nudge, and the stored value is never rewritten. */
export function readNudge(raw: unknown, tile: TileSize): NudgeRead {
  if (raw === undefined) {
    return NONE;
  }
  const x = isObj(raw) ? raw["x"] : undefined, y = isObj(raw) ? raw["y"] : undefined;
  if (typeof x !== "number" || typeof y !== "number" || !Number.isInteger(x) || !Number.isInteger(y)) {
    return BAD;
  }
  return Math.abs(x) <= tile.w / 2 && Math.abs(y) <= tile.h / 2 ? { nudge: { x, y }, bad: false } : BAD;
}
const whole = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
/** A placed row's cells and blocking, as the shared stand rule reads them. */
export type Seat = { readonly at: { readonly c: number; readonly r: number }; readonly footprint?: { readonly w: number; readonly h: number }; readonly blocks: boolean };
/** Law 12: a row with no integer `at` stands nowhere, so the stand rule reads it as off the map. */
export const NOWHERE = { c: -1, r: -1 } as const;
/** One raw `objects[]` row as a seat: integer `at` (else NOWHERE), a footprint of integers >= 1 (else absent, 1 x 1), and `blocks === true`. */
export function seatOf(item: unknown): Seat {
  const row = isObj(item) ? item : {}, at = isObj(row["at"]) && whole(row["at"]["c"]) && whole(row["at"]["r"]) ? { c: row["at"]["c"], r: row["at"]["r"] } : NOWHERE, fp = row["footprint"];
  return { at, ...(isObj(fp) && whole(fp["w"]) && whole(fp["h"]) && fp["w"] >= 1 && fp["h"] >= 1 ? { footprint: { w: fp["w"], h: fp["h"] } } : {}), blocks: row["blocks"] === true };
}
/** M1-1g placed-object facing (project-format r47, CN-034): "N" | "E" | "S" | "W", render only. */
const SOUTH: ObjFacing = "S";
export type ObjFacing = "N" | "E" | "S" | "W";
/** One objects[] row's stored facing: absent is omitted; any other value (null included) is bad and drawn as omitted, and the stored value is never rewritten. */
export function readObjectFacing(v: unknown): { readonly facing?: ObjFacing; readonly bad: boolean } {
  return v === undefined ? { bad: false } : v === "N" || v === "E" || v === "S" || v === "W" ? { facing: v, bad: false } : { bad: true };
}
const FACE_CLIP = { N: "up", E: "right", S: "down", W: "left" } as const;
const clipFrame = (clips: unknown, name: string): number | null => {
  for (const c of Array.isArray(clips) ? clips : []) {
    const f: unknown = isObj(c) && c["name"] === name && Array.isArray(c["frames"]) ? c["frames"][0] : undefined;
    if (whole(f) && f >= 0) return f;
  }
  return null;
};
const faceOf = (clips: unknown, dir: string): number | null => clipFrame(clips, dir) ?? clipFrame(clips, "idle-" + dir);
/** An object asset is directional when its clips[] names a facing clip (bare down/left/right/up or idle-<facing>). */
export const objectDirectional = (clips: unknown): boolean => ["down", "left", "right", "up"].some((dir) => faceOf(clips, dir) !== null);
/** The frame a placed object draws: exact facing clip, then down, then the default frame (null = frame 0, as drawn today). Omitted, null or bad facing on a directional asset draws down. Never mirrored. */
export function objectFrame(clips: unknown, facing: unknown): number | null {
  if (!objectDirectional(clips)) return null;
  const got = readObjectFacing(facing).facing ?? SOUTH, dir = FACE_CLIP[got];
  return faceOf(clips, dir) ?? (dir === "down" ? null : faceOf(clips, "down"));
}
/** True when the asset drew this facing's own clip (exact match), so the Maker offers that facing. */
export function objectDrawnFacing(clips: unknown, facing: ObjFacing): boolean {
  return faceOf(clips, FACE_CLIP[facing]) !== null;
}
