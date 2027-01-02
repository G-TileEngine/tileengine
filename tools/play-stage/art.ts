const NO_TILESET = "";
import { objectAssets } from "./objects.ts";
import type { Pixels } from "../../src/runtime/render/bakes.ts";
import type { Anchor, Clip, PackedFrame } from "../../src/runtime/render/types.ts";
import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
import { readShadow } from "../../src/project/read/shadow.ts";
import { TILE } from "./load.ts";
type Obj = Record<string, unknown>;
export type Cell = { readonly w: number; readonly h: number; readonly from: "map" | "settings" | "fallback" };
export type Picture = { readonly assetId: string; readonly file: string; readonly tiles: boolean };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v), list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const side = (v: unknown): number | undefined => (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 4096 ? v : undefined);
const index = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0;
export const assetsOf = (manifest: unknown): Obj => (isObj(manifest) && isObj(manifest["project"]) && isObj(manifest["project"]["assets"]) ? manifest["project"]["assets"] : {});
/** `map.tile`, else `settings.tileSize` (square), else TILE: DSK 2026-11-27 A3, no settings.tileSize (legacy and the pre-F3b demo) keeps today's 16. */
export function cellOf(manifest: unknown, map: unknown): Cell {
  const tile = isObj(map) && isObj(map["tile"]) ? map["tile"] : {}, w = side(tile["w"]), h = side(tile["h"]);
  if (w !== undefined && h !== undefined) return { w, h, from: "map" };
  const root = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, size = isObj(root["settings"]) ? side(root["settings"]["tileSize"]) : undefined;
  return size === undefined ? { w: TILE, h: TILE, from: "fallback" } : { w: size, h: size, from: "settings" };
}
/** Map layers whose tileset is a picture; tiles must cover the grid. */
export function layersOf(map: unknown): SceneLayer[] {
  const doc = isObj(map) ? map : {}, n = (side(doc["cols"]) ?? ZERO) * (side(doc["rows"]) ?? ZERO);
  return list(doc["layers"]).flatMap((l) => isObj(l) && typeof l["tileset"] === "string" && Array.isArray(l["tiles"]) && l["tiles"].length === n && l["tiles"].every((t) => t === null || index(t)) ? [{ tileset: l["tileset"], aboveUnits: l["aboveUnits"] === true, visible: l["visible"] !== false, tiles: l["tiles"] as (number | null)[] }] : []);
}
/** Tileset pictures the map's layers name and sprite pictures the units name, each once, sorted. */
export function picturesFor(manifest: unknown, map: unknown, sprites: Readonly<Record<string, string>>): Picture[] {
  const bag = assetsOf(manifest), ids = new Set([...layersOf(map).map((l) => l.tileset ?? NO_TILESET), ...Object.values(sprites), ...objectAssets(map)]);
  for (const id of [...ids]) {
    const meta = Object.hasOwn(bag, id) ? bag[id] : undefined, to = isObj(meta) ? meta["nightVariant"] : undefined;
    if (typeof to === "string") {
      ids.add(to);
    }
  }
  return [...ids].sort().map((id) => [id, Object.hasOwn(bag, id) ? bag[id] : undefined] as const).flatMap(([id, meta]) => (isObj(meta) && (meta["kind"] === "tileset" || meta["kind"] === "sprite") && typeof meta["ext"] === "string" && /^[a-z0-9]{1,8}$/.test(meta["ext"]) ? [{ assetId: id, file: `assets/${id}.${meta["ext"]}`, tiles: meta["kind"] === "tileset" }] : []));
}
function clipsOf(meta: Obj, frames: number): Clip[] {
  return list(meta["clips"]).flatMap((c) => {
    if (!isObj(c) || typeof c["name"] !== "string" || !Array.isArray(c["frames"]) || c["frames"].length === 0 || !c["frames"].every((f) => index(f) && f < frames)) return [];
    const fps = c["fps"], ms = c["ms"], loop = c["loop"], points = c["points"], events = c["events"];
    const hasHitStop = Object.hasOwn(c, "hitStop") && c["hitStop"] !== undefined, hasOffsets = Object.hasOwn(c, "offsets") && c["offsets"] !== undefined;
    return [{ name: c["name"], frames: c["frames"] as number[], ...(typeof fps === "number" && fps > 0 ? { fps } : {}), ...(Array.isArray(ms) && ms.length > 0 && ms.every(index) ? { ms: ms as number[] } : {}), ...(typeof loop === "boolean" ? { loop } : {}), ...(points !== undefined ? { points } : {}), ...(events !== undefined ? { events } : {}), ...(hasHitStop ? { hitStop: c["hitStop"] } : {}), ...(hasOffsets ? { offsets: c["offsets"] } : {}) }];
  });
}
/** §6.2 meta → a scene asset for a w × h picture (null if the meta is not an object). A tileset tile defaults to the cell width (h = w); a sprite frame to the whole picture. Null: margin, spacing or a frame bigger than the picture. A packed layout (W-2) reads its `frames[]` rects, and is null for a tileset, no frames, or a frame rect outside the picture. */
const ZERO = 0;
export function assetOf(meta: unknown, id: string, w: number, h: number, cell: Cell): SceneAsset | null {
  if (!isObj(meta)) return null;
  const tiled = meta["kind"] === "tileset", box = isObj(meta[tiled ? "tile" : "frame"]) ? (meta[tiled ? "tile" : "frame"] as Obj) : {}, grid = isObj(meta["grid"]) ? meta["grid"] : {};
  let packedFrames: PackedFrame[] | undefined;
  if (meta["layout"] === "packed") {
    if (tiled || !Array.isArray(meta["frames"]) || meta["frames"].length === 0) return null;
    const parsed: PackedFrame[] = [];
    for (const f of meta["frames"]) {
      if (!isObj(f) || !index(f["x"]) || !index(f["y"])) return null;
      const pw = side(f["w"]), ph = side(f["h"]);
      if (pw === undefined || ph === undefined || f["x"] + pw > w || f["y"] + ph > h) return null;
      parsed.push({ ...(typeof f["name"] === "string" ? { name: f["name"] } : {}), x: f["x"], y: f["y"], w: pw, h: ph });
    }
    packedFrames = parsed;
  }
  const fw = packedFrames !== undefined ? (packedFrames[0]?.w ?? w) : (side(box["w"]) ?? (tiled ? cell.w : w));
  const fh = packedFrames !== undefined ? (packedFrames[0]?.h ?? h) : (side(box["h"]) ?? (tiled ? fw : h));
  const columns = packedFrames !== undefined ? packedFrames.length : (side(grid["columns"]) ?? Math.floor(w / fw)), rows = packedFrames !== undefined ? 1 : Math.floor(h / fh);
  if (packedFrames === undefined && ((grid["margin"] ?? ZERO) !== 0 || (grid["spacing"] ?? ZERO) !== 0 || fw > w || fh > h || columns * fw > w)) return null;
  const clips = clipsOf(meta, packedFrames !== undefined ? packedFrames.length : columns * rows), props = Object.fromEntries(Object.entries(tiled && isObj(meta["tileProps"]) ? meta["tileProps"] : {}).flatMap(([k, p]) => (/^\d+$/.test(k) && isObj(p) && typeof p["anim"] === "string" ? [[k, { anim: p["anim"] }]] : []))), anchor = isObj(meta["anchor"]) ? meta["anchor"] : {}, units = anchor["units"];
  const at: { readonly anchor: Anchor } | Record<string, never> = !tiled && typeof anchor["x"] === "number" && typeof anchor["y"] === "number" && (units === "px" || units === "norm") ? { anchor: { x: anchor["x"], y: anchor["y"], units } } : {};
  const shadow = readShadow(meta).shapes;
  return { sheet: { id, columns, fw, fh, ...at, ...(packedFrames === undefined ? {} : { frames: packedFrames }) }, ...(shadow.length > 0 ? { shadow } : {}), ...(clips.length > 0 ? { clips } : {}), ...(Object.keys(props).length > 0 ? { tileProps: props } : {}) };
}
/** Today's TILE-px placeholder art, nearest-neighbour to the cell (frame by frame, as frames are TILE wide). Same pixels at TILE. */
export function sized(get: (id: string) => Pixels | undefined, cell: Cell): (id: string) => Pixels | undefined {
  if (cell.w === TILE && cell.h === TILE) return get;
  const done = new Map<string, Pixels>();
  return (id) => {
    const hit = done.get(id), px = hit ?? get(id);
    if (hit !== undefined || px === undefined) return px;
    const w = (px.w / TILE) * cell.w, h = (px.h / TILE) * cell.h, data = new Uint8ClampedArray(w * h * 4), at = (i: number): number => (Math.floor((Math.floor(i / w) * TILE) / cell.h) * px.w + Math.floor(((i % w) * TILE) / cell.w)) * 4;
    for (let i = 0; i < w * h; i += 1) data.set(px.data.subarray(at(i), at(i) + 4), i * 4);
    done.set(id, { w, h, data });
    return done.get(id);
  };
}
