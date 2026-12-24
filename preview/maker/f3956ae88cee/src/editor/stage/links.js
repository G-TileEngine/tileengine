                                                          
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
const clone =    (v   )    => structuredClone(v);
const onCell = (link         , c        , r        )          => isObj(link) && isObj(link["at"]) && link["at"]["c"] === c && link["at"]["r"] === r;
export function linkOn(stage     , c        , r        )             { const hit = list(stage["links"]).find((link) => onCell(link, c, r)); return isObj(hit) ? clone(hit) : null; }
export function addLink(stage     , type          , c        , r        , to        )             {
  if (to === stage["id"]) return null; const next = clone(stage); next["links"] = [...list(stage["links"]).filter((link) => !onCell(link, c, r)), { type, at: { c, r }, to }]; return next;
}
export function removeLink(stage     , c        , r        )      { const next = clone(stage); next["links"] = list(stage["links"]).filter((link) => !onCell(link, c, r)); return next; }
export function setAutosave(stage     , c        , r        , on         )      { const next = clone(stage); next["links"] = list(stage["links"]).map((link) => { if (!isObj(link) || !onCell(link, c, r)) return link; const copy      = { ...link }; if (on) copy["autosave"] = true; else delete copy["autosave"]; return copy; }); return next; }
export function linksTo(files                     , id        )                    {
  const root = files["project.json"], proj = isObj(root) && isObj(root["project"]) ? root["project"] : {}, live = list(proj["stages"]);
  return Object.entries(files).flatMap(([path, doc]) => !path.startsWith("stages/") || !isObj(doc) || typeof doc["id"] !== "string" || doc["id"] === id || !live.includes(doc["id"]) ? [] : list(doc["links"]).some((link) => isObj(link) && link["to"] === id) ? [typeof doc["name"] === "string" ? doc["name"] : "Stage"] : []);
}
