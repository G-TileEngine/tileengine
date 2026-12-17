import { standAll } from "../../src/core/grid/index.ts";
import { readNudge, seatOf, type TileSize } from "../../src/project/read/placed.ts";
import type { SceneObject } from "../../src/runtime/scene/world-scene.ts";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const whole = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
/** A map's placed objects (`objects[]`, read from the raw map doc, which keeps `assetId`) as scene objects, in list order. The grid's own stand rule (`standAll`) skips the same rows the grid skips: off the map, a footprint off the map, or a blocking footprint over an earlier blocking one (QA N4). Rows with no asset are skipped after that, so they still hold their cells. With a tile size, a valid nudge rides along; a bad one is dropped (`nudgeInvalid` is the reader's). Default footprint 1 x 1. */
export function objectsOf(map: unknown, tile?: TileSize): SceneObject[] {
  const doc = isObj(map) ? map : {}, list: unknown[] = Array.isArray(doc["objects"]) ? doc["objects"] : [], cols = whole(doc["cols"]) ? doc["cols"] : 0, rows = whole(doc["rows"]) ? doc["rows"] : 0;
  const seats = list.map(seatOf), out: SceneObject[] = [];
  standAll(seats, cols, rows).forEach((stand, i) => {
    const item = list[i], seat = seats[i];
    if (stand.code !== null || !isObj(item) || seat === undefined || typeof item["assetId"] !== "string") {
      return;
    }
    const nudge = tile === undefined ? null : readNudge(item["nudge"], tile).nudge;
    out.push({ assetId: item["assetId"], at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }) });
  });
  return out;
}
/** The asset ids the map's objects name, each once. */
export const objectAssets = (map: unknown): string[] => [...new Set(objectsOf(map).map((o) => o.assetId))].sort();
