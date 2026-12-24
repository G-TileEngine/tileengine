                                                                
                                                                    
                                                               
import { tileFor } from "../../src/editor/stage/retile.js";
import { objectFrame } from "../../src/project/read/placed.js";
import { pickClip } from "../../src/runtime/scene/world-scene.js";
import { assetOf, assetsOf, cellOf, layersOf } from "../play-stage/art.js";
import { readPicture } from "../play-stage/picture.js";
import { parseProject } from "./project-files.js";
                                             
import { starterGroundId, starterIds, starterEmpty, starterKept, starterMetaIn, starterUrl } from "./starter.js";
                                   
/** No ground tileset on the map: chips keep their tone fill. */
const NO_TILESET = "";
                                                                            
/** app.css `.cell` is 48 CSS px; a cell's pictures scale to it. */
const CELL_CSS = 48;
/** app.css `.sw` is 28 CSS px (style-spec L72). */
const SWATCH = 28;
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
let pics                                = {};
/** Every tileset/sprite picture the project lists, read from the store. Returns how many loaded (0: nothing to redraw). */
export async function loadPictures(store            , folder        , files         , url                         = (blob) => URL.createObjectURL(blob))                  {
  const parsed = parseProject(files), out                      = {};
  for (const [id, meta] of Object.entries(parsed.ok ? assetsOf(parsed.files["project.json"]) : {})) {
    if (!isObj(meta) || (meta["kind"] !== "tileset" && meta["kind"] !== "sprite") || typeof meta["ext"] !== "string") continue;
    const blob = await store.readBlob(`${folder}assets/${id}.${meta["ext"]}`), pic = blob === null ? null : readPicture(new Uint8Array(await blob.arrayBuffer()));
    if (blob === null || pic === null || !pic.ok) continue;
    out[id] = { url: url(blob), w: pic.w, h: pic.h };
  }
  for (const id of starterEmpty(files) ? starterIds() : []) {
    const got = Object.hasOwn(out, id) ? null : starterUrl(id), pic = got === null ? null : readPicture(got.bytes);
    if (got !== null && pic !== null && pic.ok) {
      out[id] = { url: got.url, w: pic.w, h: pic.h };
    }
  }
  for (const old of Object.values(pics).filter((p) => p.url.startsWith("blob:") && !starterKept(p.url))) URL.revokeObjectURL(old.url);
  pics = out;
  return Object.keys(out).length;
}
const frame = (pic     , sheet       , n        , kx        , ky        , cls        )         => {
  const sx = (n % sheet.columns) * sheet.fw, sy = Math.floor(n / sheet.columns) * sheet.fh;
  return `<i class="${cls}" style="width:${sheet.fw * kx}px;height:${sheet.fh * ky}px;background:url(${pic.url}) -${sx * kx}px -${sy * ky}px / ${pic.w * kx}px ${pic.h * ky}px no-repeat"></i>`;
};
/** One cell's pictures: ground layers' tiles (bottom-left, r27), the unit's idle-down frame (bottom-centre), then above-unit layers. "" with no picture: today's cell. */
export function cellPictures(files              , map     , c        , r        , unitId               )         {
  if (Object.keys(pics).length === 0) return "";
  const manifest = files["project.json"], cell = cellOf(manifest, map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, bag = assetsOf(manifest), cols = typeof map["cols"] === "number" ? map["cols"] : 0;
  const draw = (id        , n                           , cls        )         => {
    const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : starterMetaIn(files, id), id, pic.w, pic.h, cell);
    return pic === undefined || asset === null || typeof n !== "number" ? "" : frame(pic, asset.sheet, n, kx, ky, cls);
  };
  const tiles = (above         )         => layersOf(map).map((l) => (l.visible && l.aboveUnits === above ? draw(l.tileset ?? "", l.tiles[r * cols + c], "pic") : "")).join("");
  const unit = unitId === null ? undefined : Object.values(files).find((d) => isObj(d) && d["id"] === unitId && typeof d["sprite"] === "string"), sprite = isObj(unit) && typeof unit["sprite"] === "string" ? unit["sprite"] : "";
  const pic = Object.hasOwn(pics, sprite) ? pics[sprite] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, sprite) ? bag[sprite] : starterMetaIn(files, sprite), sprite, pic.w, pic.h, cell), pick = asset === null ? null : pickClip(asset, "idle", "S");
  return `${tiles(false)}${pick === null ? "" : draw(sprite, pick.clip?.frames[0] ?? pick.frame, "tall")}${tiles(true)}`;
}
/** A Paint chip's swatch in a tileset game (UX U4): the type's full tile (mask 255, frame 0) at 28 px. "" when the ground layer has no loaded tileset or no cell for the type: the chip keeps its tone fill. */
export function chipPicture(files              , map     , type        )         {
  const raw = layersOf(map).find((layer) => layer.tileset !== null)?.tileset, id = raw ?? (starterGroundId(files) || NO_TILESET), bag = assetsOf(files["project.json"]), meta = Object.hasOwn(bag, id) ? bag[id] : starterMetaIn(files, id);
  const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(meta, id, pic.w, pic.h, cellOf(files["project.json"], map)), n = tileFor(meta, type, 255);
  return asset === null || pic === undefined || n === null ? "" : frame(pic, asset.sheet, n, SWATCH / asset.sheet.fw, SWATCH / asset.sheet.fh, "sw");
}
/** An object art chip's swatch: the sprite's frame 0 fitted into 28 px. "" while its picture isn't loaded. */
export function artPicture(files              , map     , id        )         {
  const bag = assetsOf(files["project.json"]), pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : starterMetaIn(files, id), id, pic.w, pic.h, cellOf(files["project.json"], map));
  const k = asset === null ? 0 : SWATCH / Math.max(asset.sheet.fw, asset.sheet.fh);
  return asset === null || pic === undefined ? "" : frame(pic, asset.sheet, 0, k, k, "sw");
}
const FIRST_FRAME = 0;
/** A placed object's picture in its `at` cell (F4b2): frame 0, foot at the bottom-centre of the footprint's bottom row, moved by its nudge (art px, y down). */
export function objectPicture(files              , map     , id        , wide        , nudge                                            , facing          )         {
  const cell = cellOf(files["project.json"], map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, bag = assetsOf(files["project.json"]), pic = Object.hasOwn(pics, id) ? pics[id] : undefined;
  const asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : starterMetaIn(files, id), id, pic.w, pic.h, cell);
  const art = asset === null || pic === undefined ? "" : frame(pic, asset.sheet, objectFrame(asset.clips, facing) ?? FIRST_FRAME, kx, ky, "tall obj");
  return art.replace(' style="', ` style="margin-left:${((wide - 1) * CELL_CSS) / 2 + nudge.x * kx}px;margin-bottom:${-nudge.y * ky}px;`);
}
