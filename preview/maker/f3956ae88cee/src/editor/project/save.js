import { versionRows } from "../../project/load/migrate.js";
                                                                           
                                                       
                                                                                                                                                                                                                                                                                                   
const MSG = { staleRev: "This project changed somewhere else. Reopen it to see the latest.", readOnly: "Made with a newer TileEngine. Open only." }         ;
const isObj = (v         )                               => typeof v === "object" && v !== null && !Array.isArray(v);
const DOC = /^(?:maps|stages|units|setups)\/[^/]+\.json$/;
const fail = (error                                         , path        , message        )           => ({ ok: false, error, path, message, rows: [{ code: error, severity: "hard", path, detail: message }] });
export function planSave(stored         , next         , expectedRev        , now        )           {
  const parsed                          = {};
  for (const [path, text] of Object.entries(stored)) { if (!path.endsWith(".json")) continue; try { parsed[path] = JSON.parse(text)           ; } catch { return fail("writeFailed", path, `Can't open: ${path} invalid JSON`); } }
  const root = parsed["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : null, rev = project !== null && typeof project["rev"] === "number" ? project["rev"] : null;
  if (rev !== expectedRev) return fail("staleRev", "project.json", MSG.staleRev);
  if (versionRows(parsed                ).some((row) => row.code === "formatNewer")) return fail("readOnly", "project.json", MSG.readOnly);
  const changed = [...new Set([...Object.keys(stored), ...Object.keys(next)])].filter((path) => (stored[path] ?? null) !== (next[path] ?? null));
  if (changed.length === 0) return { ok: true, writes: [] };
  const render = (path        , manifestDoc         )         => {
    const text = (manifestDoc ? next[path] ?? stored[path] : next[path]) ?? "";
    if (path === "catalogue/slice.json" || (!manifestDoc && !DOC.test(path))) return text;
    let doc         ; try { doc = JSON.parse(text)           ; } catch { throw new Error(path); }
    if (!isObj(doc)) throw new Error(path);
    if (manifestDoc && isObj(doc["project"])) { doc["project"]["rev"] = rev + 1; doc["project"]["updatedAt"] = now; } else { if (typeof doc["rev"] === "number") doc["rev"] += 1; doc["updatedAt"] = now; }
    return JSON.stringify(doc);
  };
  try {
    const writes = changed.filter((path) => path !== "project.json" && path !== "catalogue/slice.json").sort().map((path) => ({ path, text: render(path, false) }));
    if (changed.includes("catalogue/slice.json")) writes.push({ path: "catalogue/slice.json", text: render("catalogue/slice.json", false) });
    writes.push({ path: "project.json", text: render("project.json", true) });
    return { ok: true, writes };
  } catch (e) { const path = e instanceof Error ? e.message : "project.json"; return fail("writeFailed", path, `Couldn't save ${path}. Your phone may be full. Your last save is safe.`); }
}
export function asWrites(files         )                                                     {
  const writes = Object.entries(files).filter(([path]) => path !== "project.json").sort(([a], [b]) => (a < b ? -1 : 1)).map(([path, text]) => ({ path, text })), project = files["project.json"];
  if (project !== undefined) writes.push({ path: "project.json", text: project });
  return writes;
}
