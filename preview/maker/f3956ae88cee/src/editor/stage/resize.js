                                   
                                                     
                                                                                                                                                                                                                                                                                                        
                                                                                                                                                                                                    
                                        
const NONE = 0;
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
const clone =    (v   )    => structuredClone(v);
const inside = (c        , r        , cols        , rows        )          => Number.isInteger(c) && Number.isInteger(r) && c >= 0 && r >= 0 && c < cols && r < rows;
function atOf(entry     , direct         )            {
  const box = direct ? entry : entry["at"];
  return isObj(box) && typeof box["c"] === "number" && typeof box["r"] === "number" ? { c: box["c"], r: box["r"] } : null;
}
function floorKey(palette     )         {
  let best                = null; const used = new Set        ();
  for (const [k, v] of Object.entries(palette)) { const n = Number(k); if (!Number.isInteger(n) || n < 0 || String(n) !== k) continue; used.add(n); if (v === "floor" && (best === null || n < best)) best = n; }
  if (best !== null) return best;
  let n = 0; while (used.has(n)) n += 1; palette[String(n)] = "floor"; return n;
}
function crop   (src              , oldC        , oldR        , nextC        , nextR        , fill   )      {
  const out      = [];
  for (let r = 0; r < nextR; r += 1) for (let c = 0; c < nextC; c += 1) { const value = c < oldC && r < oldR ? src[r * oldC + c] : undefined; out.push(value === undefined ? fill : value); }
  return out;
}
function trim(entries                    , direct         , cols        , rows        , path        , listName                   , stageId        )                                                                                       {
  const kept            = [], drops              = []; let changed = false;
  entries.forEach((entry, i) => {
    if (!isObj(entry)) { kept.push(entry); return; }
    const at = atOf(entry, direct);
    if (at !== null && inside(at.c, at.r, cols, rows)) { kept.push(entry); return; }
    changed = true; const unitId = typeof entry["unitId"] === "string" ? entry["unitId"] : undefined;
    drops.push({ code: "placementDropped", stageId, list: listName, index: i, reason: "outsideMap", path: `${path}#/${listName === "enemyPool" ? "enemyPool/entries" : listName}/${i}`, sq: at, ...(unitId === undefined ? {} : { unitId }) });
  });
  return { kept, drops, changed };
}
export function resizeMap(mapPath        , map     , stages                                                         , cols        , rows        )                                                                                                                                  {
  const oldC = typeof map["cols"] === "number" ? map["cols"] : 0, oldR = typeof map["rows"] === "number" ? map["rows"] : 0, mapId = typeof map["id"] === "string" ? map["id"] : "", drops         = [];
  const nextStages = stages.map(({ path, doc }) => {
    if (doc["mapRef"] !== mapId) return { path, doc };
    const stageId = typeof doc["id"] === "string" ? doc["id"] : ""; let next             = null;
    const put = (key        , value         )       => { next ??= clone(doc); next[key] = value; };
    const cut = (key        , direct         , pool         )       => {
      const bag = pool && isObj(doc["enemyPool"]) ? doc["enemyPool"] : null;
      const entries = pool ? (bag !== null && bag["mode"] === "fixed" ? list(bag["entries"]) : []) : list(doc[key]);
      if (pool && (bag === null || bag["mode"] !== "fixed")) return;
      const got = trim(entries, direct, cols, rows, path, pool ? "enemyPool" : key === "neutrals" ? "neutrals" : key === "links" ? "links" : "playerSpawns", stageId);
      drops.push(...got.drops); if (!got.changed) return;
      if (pool && bag !== null) put("enemyPool", { ...bag, entries: got.kept }); else put(key, got.kept);
    };
    cut("playerSpawns", true, false); cut("neutrals", false, false); cut("enemyPool", false, true); cut("links", false, false); return { path, doc: next ?? doc };
  });
  const logic = isObj(map["logic"]) ? map["logic"] : {}, palette = isObj(logic["palette"]) ? { ...logic["palette"] } : {}, edges = list(logic["edges"]), keptEdges            = [];
  edges.forEach((edge, i) => {
    if (isObj(edge) && typeof edge["c"] === "number" && typeof edge["r"] === "number" && inside(edge["c"], edge["r"], cols, rows)) keptEdges.push(edge);
    else drops.push({ code: "mapEntryDropped", mapId, field: "edges", index: i, reason: "outsideMap", path: `${mapPath}#/logic/edges/${i}` });
  });
  const floor = floorKey(palette);
  const nextLogic      = { ...logic, terrain: crop(list(logic["terrain"]), oldC, oldR, cols, rows, floor), palette, edges: keptEdges };
  if (Array.isArray(logic["lanes"])) nextLogic["lanes"] = crop(logic["lanes"], oldC, oldR, cols, rows, 0);
  const next = clone(map); next["cols"] = cols; next["rows"] = rows; next["logic"] = nextLogic;
  if (Array.isArray(map["layers"])) {
    next["layers"] = list(map["layers"]).map((layer) => sizedLayer(layer, oldC, oldR, cols, rows));
  }
  const keptObjects = trimObjects(map, cols, rows, mapPath, mapId, drops);
  if (keptObjects !== null) {
    next["objects"] = keptObjects;
  }
  if (!dimsOk(next)) {
    drops.push({ code: "mapEntryDropped", mapId, field: "dims", index: 0, reason: "outsideMap", path: `${mapPath}#/logic/terrain` });
  }
  return { map: next, stages: nextStages, rows: drops };
}
/** M1-1f I-DIM: logic.terrain, optional logic.lanes and every layers[].tiles have exactly cols * rows entries. */
export function dimsOk(map     )          {
  const cols = typeof map["cols"] === "number" ? map["cols"] : -1, rows = typeof map["rows"] === "number" ? map["rows"] : -1, n = cols * rows;
  const logic = isObj(map["logic"]) ? map["logic"] : {};
  if (!Array.isArray(logic["terrain"]) || logic["terrain"].length !== n) {
    return false;
  }
  if (logic["lanes"] !== undefined && (!Array.isArray(logic["lanes"]) || logic["lanes"].length !== n)) {
    return false;
  }
  return list(map["layers"]).every((layer) => isObj(layer) && Array.isArray(layer["tiles"]) && layer["tiles"].length === n);
}
/** A plain picture layer (a tileset, not autotile 8) fills new cells with its most common tile, so grown cells draw art instead of a blank Floor box. */
function plainFill(layer     )                {
  if (typeof layer["tileset"] !== "string" || layer["autotile"] === 8) {
    return null;
  }
  const counts = new Map                ();
  for (const t of list(layer["tiles"])) {
    if (typeof t === "number") {
      counts.set(t, (counts.get(t) ?? NONE) + 1);
    }
  }
  let best                = null, bestN = 0;
  for (const [t, k] of [...counts].sort((a, b) => a[0] - b[0])) {
    if (k > bestN) {
      best = t;
      bestN = k;
    }
  }
  return best;
}
/** One layer resized to cols x rows; a missing tiles array becomes a full array. */
function sizedLayer(layer         , oldC        , oldR        , cols        , rows        )          {
  if (!isObj(layer)) {
    return layer;
  }
  const fill = plainFill(layer), src = Array.isArray(layer["tiles"]) ? layer["tiles"] : [];
  return { ...layer, tiles: crop(src, oldC, oldR, cols, rows, fill) };
}
/** M1-1f: objects whose footprint (bottom-left cell at, w right, h up) leaves the new map are removed and reported. */
function trimObjects(map     , cols        , rows        , mapPath        , mapId        , drops        )                   {
  if (!Array.isArray(map["objects"])) {
    return null;
  }
  const kept            = [];
  let changed = false;
  map["objects"].forEach((obj, i) => {
    const at = isObj(obj) ? atOf(obj, false) : null;
    if (!isObj(obj) || at === null) {
      kept.push(obj);
      return;
    }
    const fp = isObj(obj["footprint"]) ? obj["footprint"] : {};
    const w = typeof fp["w"] === "number" ? fp["w"] : 1, h = typeof fp["h"] === "number" ? fp["h"] : 1;
    if (inside(at.c, at.r, cols, rows) && at.c + w <= cols && at.r - h + 1 >= 0) {
      kept.push(obj);
      return;
    }
    changed = true;
    drops.push({ code: "placementDropped", stageId: mapId, list: "objects", index: i, reason: "outsideMap", path: `${mapPath}#/objects/${i}`, sq: at });
  });
  return changed ? kept : null;
}
