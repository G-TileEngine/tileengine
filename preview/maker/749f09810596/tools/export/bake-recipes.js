import { createRecipeCache,                        } from "../../src/art/index.js";
import { encodePngBytes } from "../../src/editor/stage/recipe-art.js";
import { recipePathOf, resolveRecipeTile } from "../../src/project/read/recipe.js";

                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const whole = (v         )              => typeof v === "number" && Number.isInteger(v);
const EMPTY_JSON = "{}";
const cache = createRecipeCache();
const sha256 = async (data            )                  => [...new Uint8Array(await crypto.subtle.digest("SHA-256", data.slice()))].map((b) => b.toString(16).padStart(2, "0")).join("");

/** Bake every used objects[].recipe into a frozen PNG asset and rewrite exported maps + project.json so exported games ship pure frozen PNGs (no recipes/). */
export async function bakeRecipesForExport(text                                  , assets                                      , isShipped                           )                                                                                                                      {
  let changed = false;
  const outText                         = { ...text }, outAssets                             = { ...assets };
  const rawProj = text["project.json"];
  const projDoc = rawProj === undefined ? null : (JSON.parse(rawProj)           );
  const projBody = isObj(projDoc) && isObj(projDoc["project"]) ? projDoc["project"] : null;
  const settings = projBody === null ? undefined : projBody["settings"];
  const projAssets      = projBody !== null && isObj(projBody["assets"]) ? { ...projBody["assets"] } : {};
  for (const path of Object.keys(text).sort()) {
    if (!isShipped(path) || !path.startsWith("maps/")) continue;
    const map = JSON.parse(text[path] ?? EMPTY_JSON)           ;
    if (!isObj(map) || !Array.isArray(map["objects"])) continue;
    const tile = resolveRecipeTile(map, settings);
    let mapChanged = false;
    const nextObjs            = [];
    for (const item of map["objects"]) {
      if (!isObj(item) || !Object.hasOwn(item, "recipe") || item["recipe"] === undefined) {
        nextObjs.push(item);
        continue;
      }
      const rec = item["recipe"];
      if (!isObj(rec) || typeof rec["ref"] !== "string") {
        throw new Error("Can't build: recipeInvalid");
      }
      const ref = rec["ref"], rPath = recipePathOf(ref);
      if (rPath === null) {
        throw new Error("Can't build: recipeInvalid");
      }
      const rawRec = text[rPath];
      if (rawRec === undefined) {
        throw new Error("Can't build: recipeRefMissing");
      }
      const rDoc = JSON.parse(rawRec)           ;
      const params = isObj(rec["params"]) ? rec["params"]                      : undefined;
      const seed = whole(rec["seed"]) ? rec["seed"] : undefined;
      const res = cache.getOrBake(ref, rDoc, params, seed, tile);
      if (!res.ok) {
        throw new Error(`Can't build: ${res.code}`);
      }
      const b = res.baked, png = encodePngBytes(b.w, b.h, b.rgba);
      const assetId = `asset_${(await sha256(png)).slice(0, 16)}`;
      outAssets[`${assetId}.png`] = png;
      if (!Object.hasOwn(projAssets, assetId)) {
        const name = isObj(rDoc) && typeof rDoc["name"] === "string" ? rDoc["name"] : ref;
        projAssets[assetId] = { name, kind: "sprite", ext: "png", origin: { kind: "upload", fileName: `${assetId}.png` }, credit: { author: "TileEngine", license: "LicenseRef-TileEngine-Own", source: "baked art-recipe", aiGenerated: false }, frame: { w: b.w, h: b.h }, anchor: { x: b.foot[0], y: b.foot[1], units: "px" }, ...(b.shadow.length > 0 ? { shadow: b.shadow } : {}) };
      }
      const rewritten      = { ...item, assetId };
      delete rewritten["recipe"];
      nextObjs.push(rewritten);
      mapChanged = true;
      changed = true;
    }
    if (mapChanged) {
      outText[path] = JSON.stringify({ ...map, objects: nextObjs });
    }
  }
  if (!changed) return { text, assets };
  if (isObj(projDoc) && projBody !== null) {
    outText["project.json"] = JSON.stringify({ ...projDoc, project: { ...projBody, assets: projAssets } });
  }
  return { text: outText, assets: outAssets };
}
