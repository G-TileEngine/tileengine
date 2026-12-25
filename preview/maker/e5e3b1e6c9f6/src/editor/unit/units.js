                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const clone =    (v   )    => structuredClone(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
const nameOf = (doc     )         => (typeof doc["name"] === "string" ? doc["name"] : "Stage");
export function newUnit(skel     , id        , name        )      { const doc = clone(skel); doc["id"] = id; doc["name"] = name; return doc; }
export function renameUnit(unit     , name        )      { const doc = clone(unit); doc["name"] = name; return doc; }
export function unitNameError(raw        )                { const name = raw.trim(), n = [...name].length; return n === 0 ? "Give your unit a name" : n > 40 ? "Use 40 characters or fewer" : null; }
function stageHit(doc     , unitId        )          {
  const gear = isObj(doc["loadout"]) ? doc["loadout"] : null, pool = isObj(doc["enemyPool"]) ? doc["enemyPool"] : null;
  return list(gear?.["required"]).includes(unitId) || list(gear?.["roster"]).includes(unitId) || list(doc["neutrals"]).some((n) => isObj(n) && n["unitId"] === unitId) || list(pool?.["entries"]).some((e) => isObj(e) && e["unitId"] === unitId);
}
export function usedBy(files                     , unitId        )                    {
  const root = isObj(files["project.json"]) ? files["project.json"] : {}, proj = isObj(root["project"]) ? root["project"] : {}, byId = new Map             (), out           = [];
  for (const [path, doc] of Object.entries(files)) if (path.startsWith("stages/") && isObj(doc) && typeof doc["id"] === "string") byId.set(doc["id"], doc);
  for (const id of list(proj["stages"])) { if (typeof id !== "string") continue; const doc = byId.get(id); if (doc !== undefined && stageHit(doc, unitId)) out.push(`Used by ${nameOf(doc)}. Remove it there first.`); }
  const gear = isObj(proj["loadout"]) ? proj["loadout"] : null;
  if ([...list(gear?.["required"]), ...list(gear?.["roster"])].includes(unitId)) out.push("Used in your team list. Remove it there first.");
  return out;
}
export function deleteUnit(files                     , unitId        )                                                                                                                           {
  const reasons = usedBy(files, unitId); return reasons.length > 0 ? { ok: false, reasons } : { ok: true, files };
}
export function setStat(unit     , key        , value        )      {
  const doc = clone(unit), stats = { ...(isObj(doc["stats"]) ? doc["stats"] : {}) }; stats[key] = { value, rev: 1 }; doc["stats"] = stats; return doc;
}
export function resetStat(unit     , key        )      {
  const doc = clone(unit); if (!isObj(doc["stats"])) return doc; const stats      = {};
  for (const [k, v] of Object.entries(doc["stats"])) if (k !== key) stats[k] = v; doc["stats"] = stats; return doc;
}
export function applyRole(unit     , overrides                                  , perUnitKeys                     )      {
  let doc = unit; for (const [key, value] of Object.entries(overrides)) if (perUnitKeys.has(key)) doc = setStat(doc, key, value); return doc;
}
export function shown(files                     , hidden                   )                                                            {
  const rows = Object.entries(files).flatMap(([path, doc]) => (!path.startsWith("units/") || !path.endsWith(".json") || !isObj(doc) || typeof doc["id"] !== "string" || hidden.includes(doc["id"]) ? [] : [{ id: doc["id"], name: typeof doc["name"] === "string" ? doc["name"] : "Unit" }]));
  return rows.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
