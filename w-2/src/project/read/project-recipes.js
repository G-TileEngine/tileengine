                                                                               
import { isRecipePreReadFail, isUnsafeRef, readRecipeDoc, RECIPE_FILE_RE, RECIPE_MAX_PROJECT, RECIPE_MAX_SEED, RECIPE_MIN_SEED, RECIPE_REF_RE, recipePathOf } from "./recipe.js";

                                   
                                                                                                                                                                                    

const OBJ_RECIPE_KEYS = new Set(["ref", "params", "seed"]);
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const isInt = (v         )              => typeof v === "number" && Number.isInteger(v);
const onlyKeys = (o     , allowed                     )          => Object.keys(o).every((k) => allowed.has(k));
const row = (code        , severity          , path        , detail         )            => (detail === undefined ? { code, severity, path } : { code, severity, path, detail });

function selectedMapIds(manifest     , stages                               , maps                               )              {
  const project = isObj(manifest["project"]) ? manifest["project"] : {};
  const render = isObj(project["render"]) ? project["render"] : {};
  const excluded = new Set((Array.isArray(render["excludedStages"]) ? render["excludedStages"] : []).filter((id)               => typeof id === "string"));
  const stageList = (Array.isArray(project["stages"]) ? project["stages"] : []).filter((id)               => typeof id === "string" && !excluded.has(id));
  if (stageList.length === 0) return new Set(Object.keys(maps));
  const used = new Set        ();
  for (const sid of stageList) {
    const st = stages[sid];
    if (isObj(st) && typeof st["mapRef"] === "string") {
      used.add(st["mapRef"]);
    }
  }
  return used;
}

/** Reads recipes/ and validates map objects[] assetId/recipe mutual exclusion, ref trust, seeds, and param warnings. */
export function readProjectRecipes(docs              , manifest     , maps                               , stages                               , mapAt                                  )                     {
  const rows              = [];
  const recipes                      = {};
  const unknownFiles                          = {};
  const activeMaps = selectedMapIds(manifest, stages, maps);
  const usedRefs = new Set        ();
  const seenRefs = new Set        ();
  const pendingFails                                                                     = [];
  for (const [mid, map] of Object.entries(maps)) {
    if (!activeMaps.has(mid)) continue;
    for (const item of Array.isArray(map["objects"]) ? map["objects"] : []) {
      if (isObj(item) && isObj(item["recipe"]) && typeof item["recipe"]["ref"] === "string" && RECIPE_REF_RE.test(item["recipe"]["ref"])) {
        usedRefs.add(item["recipe"]["ref"]);
      }
    }
  }
  let recipeCount = 0;
  for (const path of Object.keys(docs)) {
    if (!path.startsWith("recipes/")) continue;
    const doc = docs[path];
    const m = RECIPE_FILE_RE.exec(path);
    if (m !== null && isRecipePreReadFail(doc)) {
      recipeCount += 1;
      const ref = `${m[1]}@${Number(m[2])}`;
      seenRefs.add(ref);
      pendingFails.push({ ref, path, code: doc.code, reason: doc.reason });
      continue;
    }
    if (m === null || !isObj(doc) || doc["kind"] !== "art-recipe") {
      unknownFiles[path] = doc;
      rows.push(row("unknownFile", "warning", path));
      continue;
    }
    recipeCount += 1;
    const expId = m[1]          ;
    const expVer = Number(m[2]);
    const ref = `${expId}@${expVer}`;
    seenRefs.add(ref);
    const res = readRecipeDoc(doc, expId, expVer);
    if (res.ok) {
      recipes[ref] = res.doc;
    } else {
      pendingFails.push({ ref, path, code: res.code, reason: res.reason });
    }
  }
  if (recipeCount > RECIPE_MAX_PROJECT) {
    rows.push(row("recipeOverBudget", usedRefs.size > 0 ? "hard" : "warning", "recipes/", `${recipeCount} > ${RECIPE_MAX_PROJECT}`));
  }
  for (const pf of pendingFails) {
    rows.push(row(pf.code, usedRefs.has(pf.ref) ? "hard" : "warning", pf.path, pf.reason));
  }
  for (const [mid, map] of Object.entries(maps)) {
    const mp = mapAt[mid] === undefined ? `maps/${mid}.json` : mapAt[mid];
    const objs = Array.isArray(map["objects"]) ? map["objects"] : [];
    for (let i = 0; i < objs.length; i++) {
      const obj = objs[i];
      if (!isObj(obj)) continue;
      const hasAsset = typeof obj["assetId"] === "string" && obj["assetId"].length > 0;
      const badAsset = Object.hasOwn(obj, "assetId") && obj["assetId"] !== undefined && !hasAsset;
      const hasRecipe = Object.hasOwn(obj, "recipe") && obj["recipe"] !== undefined && obj["recipe"] !== null;
      const nullRecipe = Object.hasOwn(obj, "recipe") && obj["recipe"] === null;
      if (badAsset || nullRecipe || hasAsset === hasRecipe) {
        rows.push(row("invalidValue", "hard", `${mp}#/objects/${i}`, nullRecipe ? "bad recipe object" : hasAsset && hasRecipe ? "both assetId and recipe" : "needs assetId or recipe"));
        continue;
      }
      if (!hasRecipe) continue;
      const rec = obj["recipe"];
      const base = `${mp}#/objects/${i}/recipe`;
      if (!isObj(rec) || !onlyKeys(rec, OBJ_RECIPE_KEYS)) {
        rows.push(row("invalidValue", "hard", base, "bad recipe object"));
        continue;
      }
      const seed = rec["seed"];
      if (seed !== undefined && (!isInt(seed) || seed < RECIPE_MIN_SEED || seed > RECIPE_MAX_SEED)) {
        rows.push(row("invalidValue", "hard", `${base}/seed`, "bad seed"));
      }
      const ref = rec["ref"];
      if (typeof ref !== "string") {
        rows.push(row("invalidValue", "hard", `${base}/ref`, "missing ref"));
        continue;
      }
      if (isUnsafeRef(ref)) {
        rows.push(row("recipeInvalid", "hard", `${base}/ref`, ref));
        continue;
      }
      if (recipePathOf(ref) === null) {
        rows.push(row("invalidValue", "hard", `${base}/ref`, ref));
        continue;
      }
      if (!seenRefs.has(ref)) {
        rows.push(row("recipeRefMissing", "hard", `${base}/ref`, JSON.stringify({ ref, objectId: typeof obj["id"] === "string" ? obj["id"] : "", mapId: mid })));
        continue;
      }
      const rdoc = recipes[ref];
      const rawP = rec["params"];
      if (rdoc === undefined || rawP === undefined) continue;
      if (!isObj(rawP)) {
        rows.push(row("recipeParamInvalid", "warning", `${base}/params`, "params must be object"));
        continue;
      }
      const decls = isObj(rdoc["params"]) ? rdoc["params"] : {};
      for (const [k, v] of Object.entries(rawP)) {
        const d = Object.hasOwn(decls, k) ? decls[k] : undefined;
        if (!isObj(d)) {
          rows.push(row("recipeParamInvalid", "warning", `${base}/params/${k}`, "unknown param"));
          continue;
        }
        const bad = d["type"] === "bool" ? typeof v !== "boolean" : d["type"] === "ramp" ? typeof v !== "string" || v.length === 0 : !isInt(v) || (isInt(d["min"]) && v < d["min"]) || (isInt(d["max"]) && v > d["max"]);
        if (bad) {
          rows.push(row("recipeParamInvalid", "warning", `${base}/params/${k}`, "invalid value"));
        }
      }
    }
  }
  return { recipes, unknownFiles, rows };
}

