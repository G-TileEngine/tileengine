import { createRecipeCache,                        } from "../../src/art/index.js";
import { standAll } from "../../src/core/grid/index.js";
import { objectFrame, readNudge, seatOf,               } from "../../src/project/read/placed.js";
import { resolveRecipeTile } from "../../src/project/read/recipe.js";
                                                                
                                                                                      

                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const whole = (v         )              => typeof v === "number" && Number.isInteger(v);
const recipeCache = createRecipeCache();

                                                                                                                                                                                

/** Map placed objects (both assetId and recipe) in list order under standAll, with baked recipe SceneAssets and Pixels cached once via the shared bounded LRU cache (Law 13). */
export function objectsWithRecipes(manifest         , map         , tile                      , artRecipes                                                              )                  {
  const doc = isObj(map) ? map : {}, list            = Array.isArray(doc["objects"]) ? doc["objects"] : [], cols = whole(doc["cols"]) ? doc["cols"] : 0, rows = whole(doc["rows"]) ? doc["rows"] : 0;
  const proj = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, bakeTile = resolveRecipeTile(map, proj["settings"]);
  const seats = list.map(seatOf), objects                = [], assets                             = {}, pixels = new Map                ();
  standAll(seats, cols, rows).forEach((stand, i) => {
    const item = list[i], seat = seats[i];
    if (stand.code !== null || !isObj(item) || seat === undefined) return;
    const nudge = tile === undefined ? null : readNudge(item["nudge"], tile).nudge;
    if (typeof item["assetId"] === "string") {
      const proj = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, bag = isObj(proj["assets"]) ? proj["assets"] : {}, meta = Object.hasOwn(bag, item["assetId"]) ? bag[item["assetId"]] : undefined, frame = objectFrame(isObj(meta) ? meta["clips"] : undefined, item["facing"]);
      objects.push({ assetId: item["assetId"], at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }), ...(frame === null ? {} : { frame }) });
      return;
    }
    const rec = item["recipe"];
    if (!isObj(rec) || typeof rec["ref"] !== "string" || artRecipes === undefined || !Object.hasOwn(artRecipes, rec["ref"])) return;
    const ref = rec["ref"], rdoc = artRecipes[ref], params = isObj(rec["params"]) ? rec["params"]                      : undefined, seed = whole(rec["seed"]) ? rec["seed"] : undefined;
    const res = recipeCache.getOrBake(ref, rdoc, params, seed, bakeTile);
    if (!res.ok) return;
    const b = res.baked, assetId = `recipe:${JSON.stringify([ref, params ?? null, seed ?? null, bakeTile])}`;
    if (!Object.hasOwn(assets, assetId)) {
      assets[assetId] = { sheet: { id: assetId, columns: 1, fw: b.w, fh: b.h, anchor: { x: b.foot[0], y: b.foot[1], units: "px" } }, ...(b.shadow.length > 0 ? { shadow: b.shadow } : {}) };
      pixels.set(assetId, { w: b.w, h: b.h, data: new Uint8ClampedArray(b.rgba) });
    }
    objects.push({ assetId, at: seat.at, ...(seat.footprint === undefined ? {} : { footprint: seat.footprint }), ...(nudge === null ? {} : { nudge }) });
  });
  return { objects, assets, pixels };
}
