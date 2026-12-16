import type { SceneObject } from "../../src/runtime/scene/world-scene.ts";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const ONE = 1;
const whole = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
/** A map's placed objects (`objects[]`, read from the raw map doc, which keeps `assetId`) as scene objects. Default footprint 1 x 1. Objects with no asset, off the map, or whose footprint runs off the map are skipped, as the grid skips them (footprintOffMap). F4b2 adds the nudge. */
export function objectsOf(map: unknown): SceneObject[] {
  const doc = isObj(map) ? map : {}, list = Array.isArray(doc["objects"]) ? doc["objects"] : [], cols = whole(doc["cols"]) ? doc["cols"] : 0, rows = whole(doc["rows"]) ? doc["rows"] : 0;
  const out: SceneObject[] = [];
  for (const item of list) {
    if (!isObj(item) || typeof item["assetId"] !== "string" || !isObj(item["at"])) {
      continue;
    }
    const c = item["at"]["c"], r = item["at"]["r"];
    if (!whole(c) || !whole(r) || c < 0 || r < 0 || c >= cols || r >= rows) {
      continue;
    }
    const fp = item["footprint"], footprint = isObj(fp) && whole(fp["w"]) && whole(fp["h"]) && fp["w"] >= 1 && fp["h"] >= 1 ? { w: fp["w"], h: fp["h"] } : undefined;
    if (c + (footprint?.w ?? ONE) > cols || r + ONE < (footprint?.h ?? ONE)) {
      continue;
    }
    out.push({ assetId: item["assetId"], at: { c, r }, ...(footprint === undefined ? {} : { footprint }) });
  }
  return out;
}
/** The asset ids the map's objects name, each once. */
export const objectAssets = (map: unknown): string[] => [...new Set(objectsOf(map).map((o) => o.assetId))].sort();
