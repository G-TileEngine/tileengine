import { prefix, storedRev,              } from "../../src/editor/project/home.js";
import { planSave } from "../../src/editor/project/save.js";
import { testGate, playLine, emptyBoard, stageNames, poolLines } from "../../src/editor/project/test-gate.js";
import { readProject } from "../../src/project/load/index.js";
import { recipeArtRows } from "../../src/editor/stage/recipe-art.js";
import { startOf } from "../../src/editor/stage/rooms.js";
import { settleSession } from "../../src/project/read/session.js";
                                                       
                                                                               
                                                   
import { openProject, arriveIn,              } from "../play-stage/project.js";
                                                                  
import { parseProject } from "./project-files.js";
import { commitWrites, readTree,                 } from "./store.js";
import { assetRows } from "./asset-check.js";
                                                            
                                                                                                                
                                                                                                                                          
                                                                                                                                                                                                                                         
                                                                 
                                                                                                                                                                                                          
export const backScreen = (from               )                             => from === "home" || from === "trash" ? from : "stage";
const fail = (lines                   , files         , rev        )         => ({ ok: false, lines, files, rev });
const stageOf = (docs           )         => { const stage = docs.stage; return typeof stage === "object" && stage !== null && "id" in stage && typeof stage.id === "string" ? stage.id : ""; };
const showUrl = (id        , stage        , from        , aim        )       => { const loc = globalThis                                                                              ; const unit = aim?.unitId === undefined ? "" : `&unit=${encodeURIComponent(aim.unitId)}`; const ability = aim?.abilityId === undefined ? "" : `&ability=${encodeURIComponent(aim.abilityId)}`; loc.history?.pushState(null, "", `?project=${encodeURIComponent(id)}&stage=${encodeURIComponent(stage)}&from=${encodeURIComponent(from)}${unit}${ability}`); };
function resumed(files                                   , save             )                                                                                                                             {
  const root = files["project.json"], rec = (v         )                                 => (typeof v === "object" && v !== null && !Array.isArray(v) ? v                            : null), project = rec(rec(root)?.["project"]), list = project?.["stages"], stages = Array.isArray(list) ? list.filter((id)               => typeof id === "string") : [], units           = [], bag                                          = {}; for (const [path, doc] of Object.entries(files)) { const row = rec(doc); if (row !== null) { bag[path] = row; if (path.startsWith("units/") && typeof row["id"] === "string") units.push(row["id"]); } } const kept = settleSession(save, stages, units, startOf(bag) ?? stages[0] ?? ""); const got = arriveIn(files, kept.from, kept.to, kept.party); return { docs: got.docs, error: got.error, notes: kept.notes };
}
async function play(input           , text         )                  {
  const parsed = parseProject(text);
  if (!parsed.ok) return fail([parsed.message], text, 0);
  const load = readProject(parsed.files), rows = await assetRows(input.store, prefix(input.id), parsed.files), artRows = recipeArtRows(parsed.files, input.stageId), gate = testGate([...load.report, ...rows, ...artRows], load.readOnly, stageNames(load), poolLines(load)), rev = storedRev(parsed.files);
  if (!gate.allowed) return fail(gate.lines, text, rev);
  const opened = input.resume === undefined ? (input.stageId === undefined ? openProject(parsed.files) : openProject(parsed.files, input.stageId)) : resumed(parsed.files, input.resume);
  if (opened.docs === null) return fail([playLine(opened.error)], text, rev);
  if (emptyBoard(opened.docs)) return fail(["Place a unit on this stage to test it."], text, rev);
  const art = (file        )                       => input.store.readBlob(`${prefix(input.id)}${file}`);
  try { input.start({ ...opened.docs, art }, input.aim, (from, link, party) => { const got = arriveIn(parsed.files, stageOf(from), link.to, party); return got.docs === null ? got : { docs: { ...got.docs, art }, error: got.error }; }); } catch (e) { if (!(e instanceof Error)) throw e; return fail([playLine(e.message)], text, rev); }
  showUrl(input.id, stageOf(opened.docs), input.from, input.aim); const notes = "notes" in opened ? opened.notes : []; return notes.length > 0 ? { ok: true, files: text, rev, notes } : { ok: true, files: text, rev };
}
/** Read a saved folder and start its stage. No demo fallback. */
export async function openSaved(input           )                  {
  const text = await readTree(input.store, prefix(input.id));
  if (Object.keys(text).length === 0) return fail([`Can't open: no project ${input.id}`], text, 0);
  return play(input, text);
}
/** Save first. A failed save does not start a match. */
export async function launchTest(input                                                                                                              )                  {
  const plan = planSave(input.stored, input.next, input.rev, input.now);
  if (!plan.ok) return fail([plan.message], input.stored, input.rev);
  const wrote = await commitWrites(input.store, prefix(input.id), plan.writes);
  if (!wrote.ok) return fail([wrote.message], input.stored, input.rev);
  const text = await readTree(input.store, prefix(input.id));
  return play(input, text);
}
