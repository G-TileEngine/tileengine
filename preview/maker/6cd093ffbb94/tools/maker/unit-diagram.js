import { readProject,                   } from "../../src/project/load/index.js";
import { playLine } from "../../src/editor/project/test-gate.js";
import { inOrthogonalReach } from "../../src/rules/battle/range.js";
import { sliceDoc } from "../project/slice-of.js";
import { playDocsOf } from "../play-stage/project.js";
import { BUNDLED } from "./catalogue.js";
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
                                                                                         
const grid = (reach               )                       => Array.from({ length: 49 }, (_, i) => { const c = i % 7, r = Math.floor(i / 7); return { c, r, on: reach !== null && inOrthogonalReach({ c: 3, r: 3 }, { c, r }, reach) }; });
function shell(files              )             { for (const [path, doc] of Object.entries(files)) if (path.startsWith("setups/") && isObj(doc)) return structuredClone(doc); return null; }
                                                                                             
function played(files              )         {
  const load = readProject(files);
  if (!load.ok || load.project === null) { const text = load.report.map((row) => [row.code, row.path, row.detail].filter((part) => part !== undefined).join(" ")).join("\n"); if (text === "") throw new Error("play: project"); return { reason: text }; }
  try { return { docs: playDocsOf(load.project) }; } catch (e) { if (!(e instanceof Error) || e.message === "") throw e; return { reason: e.message }; }
}
function withSlice(bag                         , behaviourId        )       {
  const slice = bag["catalogue/slice.json"]; if (!isObj(slice) || list(slice["behaviours"]).some((row) => isObj(row) && row["id"] === behaviourId)) return;
  const ids = list(slice["behaviours"]).flatMap((row) => isObj(row) && typeof row["id"] === "string" ? [row["id"]] : []);
  const cut = sliceDoc(BUNDLED, [...ids, behaviourId]); if (isObj(cut)) bag["catalogue/slice.json"] = cut;
}
function withCandidate(files              , unitId        , behaviourId        , answers            , on         )               {
  const bag                          = structuredClone(files), path = `units/${unitId}.json`, unit = bag[path]; if (!isObj(unit)) return bag;
  const drop = new Set        (); for (const sid of list(unit["setupIds"])) { const setup = typeof sid === "string" ? bag[`setups/${sid}.json`] : undefined; if (typeof sid === "string" && isObj(setup) && setup["behaviourId"] === behaviourId) drop.add(sid); }
  const ids = list(unit["setupIds"]).filter((id) => typeof id === "string" && !drop.has(id)); if (!on) { bag[path] = { ...unit, setupIds: ids }; withSlice(bag, behaviourId); return bag; }
  const base = shell(files); if (base === null) return bag;
  const id = "setup_diagram", catalogue = isObj(base["catalogue"]) ? { ...base["catalogue"] } : {}, empty      = {};
  catalogue["rev"] = 0; base["id"] = id; base["behaviourId"] = behaviourId; base["answers"] = answers === null ? empty : answers; base["catalogue"] = catalogue;
  bag[`setups/${id}.json`] = base; bag[path] = { ...unit, setupIds: [...ids, id] }; withSlice(bag, behaviourId); return bag;
}
                                                                                                 
export function diagramOf(files              , unitId        , behaviourId        , answers            )              {
  const before = played(withCandidate(files, unitId, behaviourId, null, false)), after = played(withCandidate(files, unitId, behaviourId, answers, true));
  if ("reason" in before) return before; if ("reason" in after) return after;
  const a0 = before.docs.rules.abilities?.[unitId]?.length ?? 0, a1 = after.docs.rules.abilities?.[unitId]?.length ?? 0, grew = a1 > a0 ? after.docs.rules.abilities?.[unitId]?.[a1 - 1]?.reach : undefined;
  const r0 = before.docs.rules.reach?.[unitId], r1 = after.docs.rules.reach?.[unitId], reach = typeof grew === "number" ? grew : r1 !== r0 && typeof r1 === "number" ? r1 : null;
  return { cells: grid(reach) };
}
export function diagramCells(files              , unitId        , behaviourId        , answers            )                       { const view = diagramOf(files, unitId, behaviourId, answers); if ("reason" in view) throw new Error(view.reason); return view.cells; }
const amp = String.fromCharCode(38), esc = (t        )         => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
/** F5 compact card (style-spec §7): the 5 x 5 centre of the 7 x 7 reach grid, the unit's own cell marked. */
export const MINI = { from: 1, to: 5, centre: 3 }         ;
export function miniHtml(view             )         { return "reason" in view ? diagramHtml(view) : `<div class="reach-grid mini" role="img" aria-label="Reach">${view.cells.filter((cell) => cell.c >= MINI.from && cell.c <= MINI.to && cell.r >= MINI.from && cell.r <= MINI.to).map((cell) => `<span class="${cell.c === MINI.centre && cell.r === MINI.centre ? "me" : cell.on ? "on" : "off"}"></span>`).join("")}</div>`; }
export function diagramHtml(view             )         {
  if ("reason" in view) {
    return `<p class="sub" data-diagram="off">${esc(playLine(view.reason))}</p>`;
  }
  const cells = view.cells.map((cell) => {
    const me = cell.c === MINI.centre && cell.r === MINI.centre;
    const cls = me ? "me" : cell.on ? "on" : "off";
    const attr = me ? ' data-caster="true"' : "";
    const label = me ? "You" : cell.on ? "reach" : "";
    return `<span class="${cls}"${attr}>${label}</span>`;
  }).join("");
  return `<div class="reach-grid" role="img" aria-label="Reach">${cells}</div>`;
}
