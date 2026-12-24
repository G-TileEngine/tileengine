import { prefix, ulid,              } from "../../src/editor/project/home.js";
import { planSave } from "../../src/editor/project/save.js";
import { ruleLine, resetStageRule, setStageRule, sourceOf } from "../../src/editor/rules/rules.js";
import { addCase, updateProject } from "../../src/editor/unit/add.js";
import { panelOf } from "../../src/editor/unit/panel.js";
import { WIRED } from "../../src/rules/behaviours/wired.js";
import { sliceDoc } from "../project/slice-of.js";
import { BUNDLED } from "./catalogue.js";
import { parseProject } from "./project-files.js";
import { commitWrites, readTree,                 } from "./store.js";
import { knobWidget } from "./widgets.js";
import { esc } from "./html.js";
                                   
                                                                                                                   
                                                                                                 
                                                                                                                                  
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
let open = false, skel             = null, stack            = [];
export function rememberRule(doc         )       { if (!isObj(doc)) throw new Error("Can't open: templates"); skel = doc; }
export function rulesOpen()          { return open; }
export function rulesShut()       { open = false; }
function bagOf(files         )                             {
  const got = parseProject(files); if (!got.ok) return null; const bag                      = {};
  for (const [path, doc] of Object.entries(got.files)) if (isObj(doc)) bag[path] = doc; return bag;
}
function viewSlice(bag                     )      {
  const slice = bag["catalogue/slice.json"], rows = isObj(slice) ? list(slice["behaviours"]) : [];
  if (isObj(slice) && rows.some((row) => isObj(row) && row["id"] === "win-condition")) return slice;
  const cut = sliceDoc(BUNDLED, [...rows.flatMap((row) => isObj(row) && typeof row["id"] === "string" ? [row["id"]] : []), "win-condition"]); return isObj(cut) ? cut : {};
}
function stageDoc(bag                     , stageId        )             { for (const [path, doc] of Object.entries(bag)) if (path.startsWith("stages/") && doc["id"] === stageId) return doc; return null; }
function wipeOn(bag                     , stageId        )          {
  const hit = sourceOf(bag, stageId, "win-condition"), setup = hit.setupId === "" ? undefined : bag[`setups/${hit.setupId}.json`], answers = isObj(setup) && isObj(setup["answers"]) ? setup["answers"] : {};
  return panelOf(viewSlice(bag), WIRED, "win-condition", answers).sections.flatMap((section) => [...section.knobs])[0]?.value === true;
}
export function rulesHtml(bag                     , stageId        , readOnly         )         {
  const stage = stageDoc(bag, stageId); if (stage === null) return "";
  const name = typeof stage["name"] === "string" ? stage["name"] : "Stage", gate = addCase(bag, BUNDLED);
  const close = `<button type="button" class="btn ghost" data-act="r:close">Close</button>`;
  const head = `<div class="scrim" data-sheet="rules"><div class="sheet" role="dialog"><h2>Rules · ${esc(name)}</h2>`;
  if (gate.mode === "newer" || readOnly) return `${head}<p>${esc(gate.mode === "newer" ? gate.text : "Made with a newer TileEngine. Open only.")}</p>${close}</div></div>`;
  if (gate.mode === "older") { const act = gate.update ? `<button type="button" class="btn primary" data-act="r:update">Update</button><button type="button" class="btn ghost" data-act="r:close">Not now</button>` : close; return `${head}<p>${esc(gate.text)}</p>${act}</div></div>`; }
  const hit = sourceOf(bag, stageId, "win-condition"), setup = hit.setupId === "" ? undefined : bag[`setups/${hit.setupId}.json`];
  const answers = isObj(setup) && isObj(setup["answers"]) ? setup["answers"] : {};
  const knob = panelOf(viewSlice(bag), WIRED, "win-condition", answers).sections.flatMap((section) => [...section.knobs])[0];
  const on = knob?.value === true, widget = knob === undefined ? "" : knobWidget({ id: knob.id, label: "Win by defeating every enemy", type: "toggle" }, on);
  const sub = knob === undefined ? "" : `<p class="sub">${esc(knob.label)}</p>`;
  const line = on ? `<p class="sub">You lose when all your units fall.</p>` : `<p>With this off, nobody wins: Test plays until you leave.</p>`;
  return `${head}<h2>How is this stage won?</h2><p class="sub">${esc(ruleLine(hit.source))}</p>${widget}${sub}${line}<button type="button" class="btn ghost" data-act="r:reset">Reset to default</button>${close}</div></div>`;
}
export function rulesSheet(files         , stageId        , readOnly         )         { if (!open) return ""; const bag = bagOf(files); return bag === null ? "" : rulesHtml(bag, stageId, readOnly); }
const kept = (host      )           => ({ ...host, banner: null });
function texts(stored         , before                     , after                     , slice        )          { const next                         = { ...stored }; for (const [path, doc] of Object.entries(after)) if (before[path] !== doc) next[path] = JSON.stringify(doc); if (slice !== "") next["catalogue/slice.json"] = slice; return next; }
async function commit(io         , stored         , rev        , next         )                                                                                                                                   {
  const plan = planSave(stored, next, rev, io.now); if (!plan.ok) return { ok: false, message: plan.message };
  const wrote = await commitWrites(io.store, prefix(io.id), plan.writes); if (!wrote.ok) return { ok: false, message: wrote.message };
  return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev };
}
async function save(io         , host      , before                     , after                     , slice        )                    {
  const prev = stack; stack = [host.files];
  const wrote = await commit(io, host.files, host.rev, texts(host.files, before, after, slice));
  if (!wrote.ok) { stack = prev; return { files: host.files, rev: host.rev, readOnly: host.readOnly, banner: wrote.message, dirty: true }; }
  return { files: wrote.files, rev: wrote.rev, readOnly: host.readOnly, banner: null, dirty: false, toast: "Changed · Undo" };
}
async function undo(io         , host      )                    {
  const snap = stack.pop(); if (snap === undefined) return { ...kept(host), toast: null };
  const wrote = await commit(io, host.files, host.rev, snap);
  if (!wrote.ok) { stack = [snap]; return { files: host.files, rev: host.rev, readOnly: host.readOnly, banner: wrote.message, dirty: true }; }
  return { files: wrote.files, rev: wrote.rev, readOnly: host.readOnly, banner: null, dirty: false, toast: null };
}
export async function rulesAct(act        , stageId        , host      , io         )                    {
  if (act === "r:open") { open = true; return kept(host); }
  if (act === "r:close") { open = false; return kept(host); }
  if (act === "r:undo") return undo(io, host);
  if (host.readOnly) return { ...kept(host), banner: "Made with a newer TileEngine. Open only." };
  const bag = bagOf(host.files); if (bag === null) return { ...kept(host), banner: "Can't open this project" };
  if (act === "r:update") { const wrote = updateProject(bag, BUNDLED); return wrote === null ? kept(host) : save(io, host, bag, wrote.bag, wrote.slice); }
  if (addCase(bag, BUNDLED).mode !== "same") return kept(host);
  if (skel === null) return { ...kept(host), banner: "Can't open: setup.rule.json" };
  if (act !== "k:toggle:wipe_wins" && act !== "r:reset") return kept(host);
  const id = `setup_${ulid(Date.parse(io.now), io.bytes())}`;
  const got = act === "r:reset" ? resetStageRule(bag, stageId, "win-condition", "wipe_wins") : setStageRule(bag, skel, stageId, id, "win-condition", "wipe_wins", !wipeOn(bag, stageId), BUNDLED);
  if (got.mode !== "wrote" || (got.slice === "" && got.bag === bag)) return kept(host);
  return save(io, host, bag, got.bag, got.slice);
}
