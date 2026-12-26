/** M1-1e: the built-in starter pack (the demo template's art) offered to Empty projects, copied into the project only on first use. */
                                                                
                                             
import { recipePathOf } from "../../src/project/read/recipe.js";
import { parseProject } from "./project-files.js";
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
/** The Empty template's stage id; stampNew keeps stage ids, so every Empty project (and its copies) has this stage. */
const EMPTY_STAGE = "stages/stage_01JDEM00000000000000000003.json";
const PROJECT = "project.json", NO_URL = "", NO_TEXT = "";
let docs          = {}, pics                                       = {}, urls                         = {};
function parse(text                    )             {
  if (text === undefined) {
    return null;
  }
  const got = parseProject({ "doc.json": text }), v = got.ok ? got.files["doc.json"] : null;
  return isObj(v) ? v : null;
}
function assetsIn(root            )      {
  const p = root !== null && isObj(root["project"]) ? root["project"] : {};
  return isObj(p["assets"]) ? p["assets"] : {};
}
/** Called once when the maker loads its templates: the demo template's text files and picture bytes. */
export function setStarter(demo         , pictures                                      )       {
  docs = demo;
  pics = pictures;
}
export const starterEmpty = (files                                   )          => Object.hasOwn(files, EMPTY_STAGE);
const starterAssets = ()      => assetsIn(parse(docs[PROJECT]));
/** Starter asset meta by id (tileset and sprites), for drawing art the project has not copied yet. */
export function starterMeta(id        )          {
  const bag = starterAssets();
  return Object.hasOwn(bag, id) ? bag[id] : undefined;
}
/** A blob URL for a starter picture, made once. */
export function starterUrl(id        )                                                              {
  const meta = starterMeta(id), ext = isObj(meta) && typeof meta["ext"] === "string" ? meta["ext"] : "png", bytes = pics["assets/" + id + "." + ext];
  if (bytes === undefined) {
    return null;
  }
  if (!Object.hasOwn(urls, id)) {
    urls = { ...urls, [id]: URL.createObjectURL(new Blob([new Uint8Array(bytes)])) };
  }
  return { url: urls[id] ?? NO_URL, bytes };
}
export const starterIds = ()           => Object.keys(starterAssets()).filter((id) => starterUrl(id) !== null);
/** Starter recipe docs (path -> text) the project does not have. */
export function starterRecipes(files                                   )          {
  const out                         = {};
  for (const [path, text] of Object.entries(docs)) {
    if (path.startsWith("recipes/") && !Object.hasOwn(files, path)) {
      out[path] = text;
    }
  }
  return out;
}
/** A recipe doc for drawing: the project's own, else the starter pack's. */
export function starterRecipeDoc(files                                   , path        )          {
  if (Object.hasOwn(files, path)) return files[path];
  return starterEmpty(files) ? parse(docs[path]) : undefined;
}
/** Starter baked objects for the Objects picker: sprite art with no clips, not already in the project. */
export function starterObjects(files                                   )                                                    {
  if (!starterEmpty(files)) return [];
  const own = assetsIn(isObj(files[PROJECT]) ? files[PROJECT] : null);
  return Object.entries(starterAssets()).flatMap(([id, meta]) => (isObj(meta) && ["sprite"].includes(String(meta["kind"])) && meta["clips"] === undefined && !Object.hasOwn(own, id) ? [{ id, label: typeof meta["name"] === "string" ? meta["name"] : id }] : []));
}
const withAssets = (files         , ids                   )          => {
  const root = parse(files[PROJECT]);
  if (root === null || !isObj(root["project"]) || ids.length === 0) return files;
  const have = assetsIn(root), add                          = {};
  for (const id of ids) {
    if (!Object.hasOwn(have, id) && starterMeta(id) !== undefined) {
      add[id] = structuredClone(starterMeta(id));
    }
  }
  if (Object.keys(add).length === 0) return files;
  root["project"]["assets"] = { ...have, ...add };
  return { ...files, [PROJECT]: JSON.stringify(root) };
};
/** M1-1e: picture bytes of starter assets that the files list in project.assets but the store does not have yet. */
export async function starterBytes(store            , folder        , files         )                                                                   {
  if (!starterEmpty(files)) return [];
  const out                                        = [];
  for (const id of Object.keys(assetsIn(parse(files[PROJECT])))) {
    const got = starterUrl(id), meta = starterMeta(id);
    if (got === null || !isObj(meta)) continue;
    const ext = typeof meta["ext"] === "string" ? meta["ext"] : "png", path = "assets/" + id + "." + ext;
    if ((await store.readBlob(folder + path)) === null) {
      out.push({ path, bytes: got.bytes });
    }
  }
  return out;
}
/** Starter ground tileset id for Empty projects before the first paint stroke (read-only preview). */
export function starterGroundId(files                                   )         {
  if (!starterEmpty(files)) return NO_TEXT;
  const demoMap = Object.keys(docs).filter((p) => p.startsWith("maps/")).map((p) => parse(docs[p])).find((m) => m !== null);
  const ground = demoMap === undefined || demoMap === null || !Array.isArray(demoMap["layers"]) ? null : demoMap["layers"].find((l) => isObj(l) && typeof l["tileset"] === "string");
  return isObj(ground) && typeof ground["tileset"] === "string" ? ground["tileset"] : NO_TEXT;
}
/** First paint in an Empty project with no ground tileset: copy the starter tileset meta and give the map its ground layer. */
export function starterGround(files         , map     )                                                 {
  const demoMap = Object.keys(docs).filter((p) => p.startsWith("maps/")).map((p) => parse(docs[p])).find((m) => m !== null);
  const ground = demoMap === undefined || demoMap === null || !Array.isArray(demoMap["layers"]) ? null : demoMap["layers"].find((l) => isObj(l) && typeof l["tileset"] === "string");
  const layers = Array.isArray(map["layers"]) ? map["layers"] : [];
  if (!starterEmpty(files) || !isObj(ground) || layers.some((l) => isObj(l) && typeof l["tileset"] === "string")) return { files, map };
  const n = (typeof map["cols"] === "number" ? map["cols"] : 0) * (typeof map["rows"] === "number" ? map["rows"] : 0);
  const layer = { ...structuredClone(ground), tiles: Array.from({ length: n }, () => null) };
  const bare = layers.length === 1 && isObj(layers[0]);
  return { files: withAssets(files, [String(ground["tileset"])]), map: { ...map, layers: bare ? [layer] : [...layers, layer] } };
}
/** Placing a starter object or recipe in an Empty project: copy its asset meta or recipe doc into the in-memory files. */
export function starterPlace(files         , art        , recipeRef               )          {
  if (!starterEmpty(files)) return files;
  if (recipeRef === null) return withAssets(files, [art]);
  const path = recipePathOf(recipeRef);
  if (path === null || Object.hasOwn(files, path) || docs[path] === undefined) return files;
  return { ...files, [path]: docs[path] ?? NO_TEXT };
}
/** The files plus the starter recipe docs an Empty project has not copied yet (parsed), for listing and footprints. */
export function starterFiles   (files                             )                              {
  const out                              = { ...files };
  if (!starterEmpty(files           )) return out;
  for (const [path, doc] of Object.entries(starterRecipes(files))) out[path] = parse(doc);
  return out;
}
/** Starter meta for an asset an Empty project has not copied; undefined for other projects, so their drawing is unchanged. */
export const starterMetaIn = (files                                   , id        )          => (starterEmpty(files) ? starterMeta(id) : undefined);
/** True for a blob URL made for a starter picture, which stays alive across picture reloads. */
export const starterKept = (url        )          => Object.values(urls).includes(url);
