                                   
                                                       
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
function keyFor(palette     , typeId        )                                                    {
  let best                = null;
  for (const [k, v] of Object.entries(palette)) {
    const n = Number(k);
    if (v === typeId && Number.isInteger(n) && n >= 0 && String(n) === k && (best === null || n < best)) best = n;
  }
  if (best !== null) return { key: String(best), added: false };
  const used = new Set        ();
  for (const k of Object.keys(palette)) { const n = Number(k); if (Number.isInteger(n) && n >= 0 && String(n) === k) used.add(n); }
  let n = 0; while (used.has(n)) n += 1;
  return { key: String(n), added: true };
}
export function paintCells(map     , cells                 , typeId        )      {
  const next = structuredClone(map)       ;
  const cols = typeof next["cols"] === "number" && Number.isInteger(next["cols"]) ? next["cols"] : 0;
  const logic = isObj(next["logic"]) ? next["logic"] : {};
  const terrain = Array.isArray(logic["terrain"]) ? [...logic["terrain"]] : [];
  const palette      = isObj(logic["palette"]) ? { ...logic["palette"] } : {};
  const got = keyFor(palette, typeId);
  if (got.added) palette[got.key] = typeId;
  const int = Number(got.key);
  for (const cell of cells) { const i = cell.r * cols + cell.c; if (Number.isInteger(i) && i >= 0 && i < terrain.length) terrain[i] = int; }
  next["logic"] = { ...logic, terrain, palette };
  return next;
}
export function clearGround(map     )      {
  const cols = typeof map["cols"] === "number" && Number.isInteger(map["cols"]) && map["cols"] > 0 ? map["cols"] : 1;
  const logic = isObj(map["logic"]) ? map["logic"] : {};
  const terrain = Array.isArray(logic["terrain"]) ? logic["terrain"] : [];
  const cells = terrain.map((_, i) => ({ c: i % cols, r: Math.floor(i / cols) }));
  return paintCells(map, cells, "floor");
}
export function startNew(map     , stage     )                                             {
  const next = structuredClone(stage)       , pool = isObj(next["enemyPool"]) ? { ...next["enemyPool"] } : null;
  next["neutrals"] = [];
  if (pool !== null && pool["mode"] === "fixed") next["enemyPool"] = { ...pool, entries: [] };
  return { map: clearGround(map), stage: next };
}
