import { createRecipeCache,                  } from "../../src/art/index.js";
                                                                      
import { encodePngDataUrl } from "../../src/editor/stage/recipe-art.js";
                                                                    
import { recipePathOf, resolveRecipeTile } from "../../src/project/read/recipe.js";
import { starterRecipeDoc } from "./starter.js";
import { cellOf } from "../play-stage/art.js";

                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const CELL_CSS = 48;
const SWATCH = 28;
const URL_CACHE_MAX = 64;
const cache = createRecipeCache();
const urls = new Map                ();

function urlOf(key        , baked             )         {
  const got = urls.get(key);
  if (got !== undefined) return got;
  const url = encodePngDataUrl(baked.w, baked.h, baked.rgba);
  if (urls.size >= URL_CACHE_MAX) {
    const oldest = urls.keys().next();
    if (!oldest.done) {
      urls.delete(oldest.value);
    }
  }
  urls.set(key, url);
  return url;
}

function bakeFor(files              , map     , rec              )                                                               {
  const path = recipePathOf(rec.ref);
  if (path === null) return null;
  const doc = starterRecipeDoc(files, path);
  if (!isObj(doc)) return null;
  const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
  const tile = resolveRecipeTile(map, project["settings"]);
  const res = cache.getOrBake(rec.ref, doc, rec.params, rec.seed, tile);
  if (!res.ok) return null;
  const key = JSON.stringify([rec.ref, rec.params ?? null, rec.seed ?? null, tile, res.baked.w, res.baked.h]);
  return { baked: res.baked, url: urlOf(key, res.baked) };
}

/** A recipe chip's 28 px swatch in the Objects picker (nearest-neighbour via app.css i.sw). */
export function recipeArtPicture(files              , map     , ref        )         {
  const got = bakeFor(files, map, { ref });
  if (got === null) return "";
  const k = SWATCH / Math.max(got.baked.w, got.baked.h), w = got.baked.w * k, h = got.baked.h * k;
  return '<i class="sw" style="width:' + w + "px;height:" + h + "px;background:url(" + got.url + ") 0 0 / " + w + "px " + h + 'px no-repeat"></i>';
}

/** A placed recipe object's picture in its at cell: foot-aligned, nearest-neighbour via app.css .cell .tall. */
export function recipeObjectPicture(files              , map     , rec              , wide        , nudge                                            )         {
  const got = bakeFor(files, map, rec);
  if (got === null) return "";
  const cell = cellOf(files["project.json"], map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, b = got.baked;
  const ml = ((wide - 1) * CELL_CSS) / 2 + (b.w / 2 - b.foot[0]) * kx + nudge.x * kx;
  const mb = -(b.h - 1 - b.foot[1] + nudge.y) * ky;
  const w = b.w * kx, h = b.h * ky;
  return '<i class="tall obj" style="margin-left:' + ml + "px;margin-bottom:" + mb + "px;width:" + w + "px;height:" + h + "px;background:url(" + got.url + ") 0 0 / " + w + "px " + h + 'px no-repeat"></i>';
}
