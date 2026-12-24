import { standAll } from "../../src/core/grid/index.js";
import { objectFrame, readNudge, seatOf,               } from "../../src/project/read/placed.js";
                                                                          
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const whole = (v         )              => typeof v === "number" && Number.isInteger(v);
/** A map's placed objects (`objects[]`, read from the raw map doc, which keeps `assetId`) as scene objects, in list order. The grid's own stand rule (`standAll`) skips the same rows the grid skips: off the map, a footprint off the map, or a blocking footprint over an earlier blocking one (QA N4). Rows with no asset are skipped after that, so they still hold their cells. With a tile size, a valid nudge rides along; a bad one is dropped (`nudgeInvalid` is the reader's). Default footprint 1 x 1. */
/** M1-1g: with the project manifest, a placed object on a directional asset carries the frame its facing picks. */
export function objectsOf(map         , tile           , manifest          )                {
  const doc = isObj(map) ? map : {}, list            = Array.isArray(doc["objects"]) ? doc["objects"] : [], cols = whole(doc["cols"]) ? doc["cols"] : 0, rows = whole(doc["rows"]) ? doc["rows"] : 0;
  const seats = list.map(seatOf), out                = [];
  standAll(seats, cols, rows).forEach((stand, i) => {
    const item = list[i], seat = seats[i];
    if (stand.code !== null || !isObj(item) || seat === undefined || typeof item["assetId"] !== "string") {
      return;
    }
    const nudge = tile === undefined ? null : readNudge(item["nudge"], tile).nudge, frame = objectFrame(clipsIn(manifest, item["assetId"]), item["facing"]);
    out.push({ assetId: item["assetId"], at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }), ...(frame === null ? {} : { frame }) });
  });
  return out;
}
const clipsIn = (manifest         , id         )          => {
  const proj = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, bag = isObj(proj["assets"]) ? proj["assets"] : {}, meta = typeof id === "string" && Object.hasOwn(bag, id) ? bag[id] : undefined;
  return isObj(meta) ? meta["clips"] : undefined;
};
/** The asset ids the map's objects name, each once. */
export const objectAssets = (map         )           => [...new Set(objectsOf(map).map((o) => o.assetId))].sort();
