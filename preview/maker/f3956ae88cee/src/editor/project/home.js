import { readProject,                   } from "../../project/load/index.js";
                                                       
                                                                                                                                                                                                                                         
const B32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const isObj = (v         )                               => typeof v === "object" && v !== null && !Array.isArray(v);
export const LIVE = "tileengine/projects/", TRASH = "tileengine/projects/.deleted/";
export const prefix = (id        , trash = false)         => `${trash ? TRASH : LIVE}${id}/`;
export function ulid(now        , bytes            )         {
  if (bytes.length !== 16) throw new Error("ulid: need 16 bytes");
  const t = Math.floor(now); let n = Number.isFinite(t) && t > 0 ? t : 0;
  const time = Array.from({ length: 10 }, () => { const c = B32[n % 32] ?? "0"; n = Math.floor(n / 32); return c; }).reverse().join("");
  return time + [...bytes].map((b) => B32[b % 32] ?? "0").join("");
}
export const projectId = (now        , bytes            )         => `project_${ulid(now, bytes)}`;
export function checkName(raw        )                { const name = raw.trim(), n = [...name].length; return n === 0 ? "Give your game a name" : n > 40 ? "Use 40 characters or fewer" : null; }
export function copyName(name        , taken                   )         { const base = `${name} copy`; if (!taken.includes(base)) return base; let i = 2; while (taken.includes(`${base} ${i}`)) i += 1; return `${base} ${i}`; }
function manifest(files         )                          { const raw = files["project.json"]; if (raw === undefined) throw new Error("missing project.json"); const doc = JSON.parse(raw)           ; if (!isObj(doc) || !isObj(doc["project"])) throw new Error("missing project.json"); return doc; }
export function stampNew(files         , name        , id        , now        )          { const err = checkName(name); if (err !== null) throw new Error(err); const doc = manifest(files), project = doc["project"]                           ; project["id"] = id; project["name"] = name.trim(); project["rev"] = 1; project["createdAt"] = now; project["updatedAt"] = now; project["copiedFrom"] = null; return { ...files, "project.json": JSON.stringify(doc) }; }
export function renameTo(files         , name        )          { const err = checkName(name); if (err !== null) throw new Error(err); const doc = manifest(files); (doc["project"]                           )["name"] = name.trim(); return { ...files, "project.json": JSON.stringify(doc) }; }
export function duplicate(files         , newId        , now        , taken                   )          {
  const doc = manifest(files), project = doc["project"]                           ;
  const prevName = typeof project["name"] === "string" ? project["name"] : "Project", prevId = typeof project["id"] === "string" ? project["id"] : "", prevRev = typeof project["rev"] === "number" ? project["rev"] : 0;
  project["id"] = newId; project["name"] = copyName(prevName, taken); project["copiedFrom"] = { projectId: prevId, rev: prevRev, at: now }; project["updatedAt"] = now;
  return { ...files, "project.json": JSON.stringify(doc) };
}
export function rowBlocked(id        , message        )      { const error = message.startsWith("Can't open:") ? message : `Can't open: ${message}`; return { id, name: "Project", updatedAt: "", stages: 0, readOnly: false, fixing: 0, error, badge: null }; }
export function rowFrom(id        , files              )      {
  if (!isObj(files["project.json"])) return rowBlocked(id, "Can't open: project.json missing");
  const load = readProject(files), root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : null, hard = load.report.filter((item) => item.severity === "hard").length;
  return { id, name: project !== null && typeof project["name"] === "string" ? project["name"] : "Project", updatedAt: project !== null && typeof project["updatedAt"] === "string" ? project["updatedAt"] : "", stages: project !== null && Array.isArray(project["stages"]) ? project["stages"].length : 0, readOnly: load.readOnly, fixing: load.readOnly ? 0 : hard, error: null, badge: load.readOnly ? "Newer version" : hard > 0 ? `Needs fixing (${hard})` : null };
}
export function sortRows(rows                )                 { return [...rows].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0)); }
export function agoOf(updatedAt        , nowMs        )         {
  const then = Date.parse(updatedAt), sec = Number.isFinite(then) ? Math.max(0, Math.floor((nowMs - then) / 1000)) : -1;
  return sec < 0 ? "unknown" : sec < 60 ? "just now" : sec < 3600 ? `${Math.floor(sec / 60)} min ago` : sec < 86400 ? `${Math.floor(sec / 3600)} h ago` : `${Math.floor(sec / 86400)} d ago`;
}
export function subline(row     , nowMs        )         {
  if (row.error !== null) return row.error;
  return `Edited ${agoOf(row.updatedAt, nowMs)} · ${row.stages} ${row.stages === 1 ? "stage" : "stages"}`;
}
export function restorePlan(id        , idTaken         , files         , newId        , now        , taken                   )                                                   { return idTaken ? { id: newId, files: duplicate(files, newId, now, taken) } : { id, files }; }
export function storedRev(files              )         { const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : null; return project !== null && typeof project["rev"] === "number" ? project["rev"] : 0; }
