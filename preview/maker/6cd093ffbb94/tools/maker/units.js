import { abilityAct, abilityIsOpen, abilityMarkAdded, abilityOpen, abilitySheet, abilityShut, abilityView,                  } from "./ability-panel.js";
import { icon, thumb } from "./icons.js";
import { canRedo, recordEdit, redoEdit, undoEdit,           } from "./commands.js";
import { studioShell } from "./studio.js";
import { addClick, addOpen, addSheet, addShut } from "./add-ability.js";
import { planSave } from "../../src/editor/project/save.js";
import { prefix, ulid } from "../../src/editor/project/home.js";
import { applyRole, deleteUnit, newUnit, renameUnit, resetStat, setStat, shown, unitNameError } from "../../src/editor/unit/units.js";
import { onTeam, setTeam } from "../../src/editor/unit/team.js";
import { cachedProject, parseProject } from "./project-files.js";
import { artPicture, chipPicture } from "./map-pictures.js";
import { commitWrites, readTree,                 } from "./store.js";
import { seg,               } from "./widgets.js";
import { esc } from "./html.js";
                                   
                                                
                                                                            
                                                    
                                                                                                                                                                                                                              
                                                                                                                   
                                                                                                                                                                                                                       
                                                                                                                                 
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
const DEFAULT_TAB          = "abilities";
const RESET_GLYPH = "↺";
const blank = (project        )       => ({ project, mode: null, tab: DEFAULT_TAB, unit: "", name: "", hint: "", lines: [], hidden: [], stack: [], redo: [] });
let sess       = blank(""), skel             = null;
export function rememberUnit(doc         )       { if (!isObj(doc)) throw new Error("Can't open: templates"); skel = doc; }
export function bindUnits(id        )       { if (sess.project !== id) sess = blank(id); }
export function unitLine(value        )       { sess.name = value; }
export function unitEditing()          { return sess.mode === "edit" || sess.mode === "rename" || sess.mode === "role"; }
export function unitTab()          {
  return sess.tab;
}
export function unitCanRedo()          {
  return canRedo(sess);
}
export function openUnit(id        )       {
  abilityShut();
  abilityMarkAdded("");
  addShut();
  sess.unit = id;
  sess.mode = "edit";
  sess.tab = DEFAULT_TAB;
  sess.hint = "";
}
function bagOf(files         )                             {
  const got = parseProject(files); if (!got.ok) return null; const bag                      = {};
  for (const [path, doc] of Object.entries(got.files)) if (isObj(doc)) bag[path] = doc; return bag;
}
function texts(stored         , before                     , after                     , slice = "")          {
  const next                         = { ...stored }; for (const [path, doc] of Object.entries(after)) if (before[path] !== doc) next[path] = JSON.stringify(doc);
  if (slice !== "") next["catalogue/slice.json"] = slice; return next;
}
async function commit(io        , stored         , rev        , next         )                                                                                                                                   {
  const plan = planSave(stored, next, rev, io.now); if (!plan.ok) return { ok: false, message: plan.message };
  const wrote = await commitWrites(io.store, prefix(io.id), plan.writes); if (!wrote.ok) return { ok: false, message: wrote.message };
  return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev };
}
function roster(bag                     )                                                                                                      {
  const slice = bag["catalogue/slice.json"], behaviours = isObj(slice) ? list(slice["behaviours"]) : [], beh = behaviours.find((b) => isObj(b) && b["id"] === "unit-roster");
  const knobs = isObj(beh) ? list(beh["knobs"]).filter(isObj) : [], presets = isObj(beh) ? list(beh["presets"]) : [];
  const army = Object.values(bag).find((doc) => doc["behaviourId"] === "unit-roster");
  return { knobs, presets, army: isObj(army) ? army : null };
}
function armyNum(army            , knob     )                {
  const key = typeof knob["id"] === "string" ? knob["id"] : "", answers = army !== null && isObj(army["answers"]) ? army["answers"] : null, row = answers === null ? undefined : answers[key];
  if (isObj(row) && row["source"] !== "default" && typeof row["value"] === "number") return row["value"];
  return typeof knob["default"] === "number" ? knob["default"] : null;
}
function perKeys(knobs                )              { return new Set(knobs.filter((k) => k["per_unit"] === true && typeof k["id"] === "string").map((k) => String(k["id"]))); }
function rolesOf(knobs                , presets                    )                                                                                                {
  const per = perKeys(knobs), out                                                                     = [];
  for (const item of presets) {
    if (!isObj(item) || typeof item["id"] !== "string" || typeof item["label"] !== "string" || !isObj(item["overrides"])) continue;
    const over = item["overrides"], keys = Object.keys(over); if (keys.length === 0 || keys.some((key) => !per.has(key) || typeof over[key] !== "number")) continue;
    const overrides                         = {}; for (const key of keys) { const n = over[key]; if (typeof n === "number") overrides[key] = n; }
    out.push({ id: item["id"], label: item["label"], overrides });
  }
  return out;
}
function specOf(knob     )                  {
  if (typeof knob["id"] !== "string" || typeof knob["label"] !== "string" || typeof knob["type"] !== "string") return null;
  return { id: knob["id"], label: knob["label"], type: knob["type"], ...(typeof knob["min"] === "number" ? { min: knob["min"] } : {}), ...(typeof knob["max"] === "number" ? { max: knob["max"] } : {}), ...(typeof knob["step"] === "number" ? { step: knob["step"] } : {}) };
}
function ownNum(unit     , key        )                { const stats = isObj(unit["stats"]) ? unit["stats"] : null, bag = stats === null ? undefined : stats[key]; return isObj(bag) && typeof bag["value"] === "number" ? bag["value"] : null; }
const kept = (host      )          => ({ files: host.files, rev: host.rev, banner: null, dirty: host.dirty });
async function save(io        , host      , before                     , after                     , toast        , slice = "", label = "Edit unit")                   {
  const prevStack = [...sess.stack];
  const prevRedo = [...sess.redo];
  recordEdit(sess, { files: host.files, hidden: [...sess.hidden] }               , label);
  const wrote = await commit(io, host.files, host.rev, texts(host.files, before, after, slice));
  if (!wrote.ok) {
    sess.stack = prevStack;
    sess.redo = prevRedo;
    return { files: host.files, rev: host.rev, banner: wrote.message, dirty: true };
  }
  return { files: wrote.files, rev: wrote.rev, banner: null, dirty: false, toast };
}
function unitDoc(bag                     , id        )                                                      {
  const path = `units/${id}.json`, doc = bag[path]; return isObj(doc) ? { path, doc } : null;
}
function statBlock(unit     , knob     , army            , readOnly         )         {
  const spec = specOf(knob);
  if (spec === null || spec.type !== "slider") {
    return "";
  }
  const own = ownNum(unit, spec.id);
  const armyValue = armyNum(army, knob);
  const shownValue = own ?? armyValue;
  if (shownValue === null) {
    return "";
  }
  const id = esc(spec.id);
  const label = esc(spec.label);
  const min = typeof spec.min === "number" ? String(spec.min) : "";
  const max = typeof spec.max === "number" ? String(spec.max) : "";
  const step = typeof spec.step === "number" ? String(spec.step) : "1";
  const val = esc(String(shownValue));
  const reset = own === null || readOnly
    ? `<span class="sub stat-def" data-stat-def="${id}">Default</span>`
    : `<button type="button" class="btn ghost icon stat-reset" data-act="u:reset:${id}" aria-label="Reset ${label}">${RESET_GLYPH}</button>`;
  const range = `<input id="k-${id}" class="knob" type="range" min="${esc(min)}" max="${esc(max)}" step="${esc(step)}" value="${val}" data-knob="${id}" aria-label="${label}"${readOnly ? " disabled" : ""}>`;
  return `<div class="stat-row" data-stat-row="${id}"><div class="stat-head"><label class="stat-label" for="k-${id}">${label}</label><span class="stat-meta"><span class="stat-val" data-val="${id}">${val}</span>${reset}</span></div>${range}</div>`;
}

const NO_SPRITE = "";
const FLOOR_TYPE = "floor";
function firstMap(files                         )             {
  for (const [path, doc] of Object.entries(files)) {
    if (path.startsWith("maps/") && path.endsWith(".json") && isObj(doc)) {
      return doc;
    }
  }
  return null;
}
function linkedSprite(unit     )         {
  return typeof unit["sprite"] === "string" && unit["sprite"] !== "" ? unit["sprite"] : NO_SPRITE;
}
function stageArt(files         , unit     )                                                                                                                        {
  const id = linkedSprite(unit);
  const parsed = cachedProject(files);
  if (!parsed.ok) {
    return { pic: "", floor: "", id, label: id, frame: "" };
  }
  const map = firstMap(parsed.files);
  if (map === null) {
    return { pic: "", floor: "", id, label: id, frame: "" };
  }
  const floor = chipPicture(parsed.files, map, FLOOR_TYPE);
  if (id === NO_SPRITE) {
    return { pic: "", floor, id, label: "", frame: "" };
  }
  const pic = artPicture(parsed.files, map, id);
  const root = parsed.files["project.json"];
  const project = isObj(root) && isObj(root["project"]) ? root["project"] : null;
  const assets = project !== null && isObj(project["assets"]) ? project["assets"] : null;
  const meta = assets !== null && isObj(assets[id]) ? assets[id] : null;
  const label = meta !== null && typeof meta["name"] === "string" && meta["name"] !== "" ? meta["name"] : id;
  const frameBox = meta !== null && isObj(meta["frame"]) ? meta["frame"] : null;
  const grid = meta !== null && isObj(meta["grid"]) ? meta["grid"] : null;
  const fw = frameBox !== null && typeof frameBox["w"] === "number" ? frameBox["w"] : null;
  const fh = frameBox !== null && typeof frameBox["h"] === "number" ? frameBox["h"] : null;
  const cols = grid !== null && typeof grid["columns"] === "number" ? grid["columns"] : null;
  const rows = grid !== null && typeof grid["rows"] === "number" ? grid["rows"] : null;
  const size = fw !== null && fh !== null ? `${String(fw)}×${String(fh)} px` : "";
  const sheet = cols !== null && rows !== null ? `${String(cols)}×${String(rows)} frames` : "";
  const frame = [size, sheet].filter((part) => part !== "").join(" · ");
  return { pic, floor, id, label, frame };
}
function swatch(art                                                  , big         )         {
  const figure = art.pic === "" ? `<span class="unit-token">${thumb("units")}</span>` : `<span class="stage-sprite">${art.pic}</span>`;
  const floor = art.floor === "" ? "" : `<span class="stage-floor">${art.floor}</span>`;
  return `<span class="stage-swatch${big ? " big" : ""}" aria-hidden="true">${floor}${figure}</span>`;
}
function previewCard(files         , unit     , name        , teamOn         )         {
  const art = stageArt(files, unit);
  const role = teamOn ? "On your team" : "Stage NPC";
  const summary = teamOn ? "Starts on your team's start tiles." : "Not on your team, so it starts as a stage NPC.";
  return `<section class="stage-preview" data-stage-preview><p class="stage-preview-kicker">Preview on stage</p><div class="stage-preview-card">${swatch(art, false)}<div class="stage-preview-copy"><strong>${esc(name)}</strong><span class="stage-role">${esc(role)}</span><p class="sub">${esc(summary)}</p></div></div></section>`;
}
function artPanel(files         , unit     )         {
  const art = stageArt(files, unit);
  if (art.id === NO_SPRITE) {
    return `<section class="art-card" data-art-tab><div class="art-stage">${swatch(art, true)}</div><p class="art-fallback">No custom sprite linked — using default token</p></section>`;
  }
  const frame = art.frame === "" ? "" : `<p class="art-meta">${esc(art.frame)}</p>`;
  return `<section class="art-card" data-art-tab><div class="art-stage">${swatch(art, true)}</div><p class="art-meta">Sprite: ${esc(art.label)}</p><p class="art-meta">Linked asset: ${esc(art.id)}</p>${frame}</section>`;
}
export function unitTail(files         , readOnly         )         {
  const bag = bagOf(files); if (bag === null) return "";
  const cards = shown(bag, sess.hidden).map((row) => `<div data-act="u:open:${esc(row.id)}" class="card">${thumb("units")}<button type="button" class="grow card-hit" data-act="u:open:${esc(row.id)}"><span class="name">${esc(row.name)}</span></button>${readOnly ? "" : `<button type="button" class="btn icon" data-act="u:menu:${esc(row.id)}" aria-label="Menu ${esc(row.name)}">${icon("more")}</button>`}</div>`).join("");
  const add = readOnly ? "" : `<button type="button" class="btn ghost stage-row" data-act="u:add">${icon("plus")}Add unit</button>`;
  return `<h2>Units</h2>${cards}${add}`;
}
export function unitCount(files         )         {
  const bag = bagOf(files);
  if (bag === null) {
    return 0;
  }
  return shown(bag, sess.hidden).length;
}
function sheet()         {
  const close = `<button type="button" class="btn ghost" data-act="u:close">Close</button>`;
  if (sess.mode === "note") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Can't delete</h2>${sess.lines.map((line) => `<p>${esc(line)}</p>`).join("")}${close}</div></div>`;
  if (sess.mode === "add" || sess.mode === "rename") return `<div class="scrim"><div class="sheet" role="dialog"><h2>${sess.mode === "add" ? "Unit name" : "Rename"}</h2><input class="name-field" data-unit value="${esc(sess.name)}" aria-label="Unit name"><p class="hint">${esc(sess.hint || "1-40 characters")}</p><button type="button" class="btn primary" data-act="${sess.mode === "add" ? "u:create" : "u:save-name"}">${sess.mode === "add" ? "Add" : `${icon("save")}Save`}</button>${close}</div></div>`;
  if (sess.mode === "menu") {
    return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(sess.name || "Unit")}</h2><button type="button" class="btn ghost" data-act="u:open:${esc(sess.unit)}">${icon("edit")}Edit</button><button type="button" class="btn danger" data-act="u:delete">Delete</button>${close}</div></div>`;
  }
  return "";
}
export function unitSheet()         { return sess.mode === "add" || sess.mode === "menu" || sess.mode === "note" ? sheet() : ""; }
export function unitPage(files         , readOnly         , banner               )         {
  const bag = bagOf(files);
  const hit = bag === null ? null : unitDoc(bag, sess.unit);
  if (bag === null || hit === null) {
    return "";
  }
  if (addOpen()) {
    return addSheet(bag, hit.doc, readOnly);
  }
  if (abilityIsOpen(bag, hit.doc)) {
    return abilitySheet(bag, hit.doc, readOnly);
  }
  const { knobs, presets, army } = roster(bag);
  const roles = rolesOf(knobs, presets);
  const name = typeof hit.doc["name"] === "string" ? hit.doc["name"] : "Unit";
  const stats = knobs.filter((knob) => knob["per_unit"] === true && knob["type"] === "slider").map((knob) => statBlock(hit.doc, knob, army, readOnly)).join("");
  const team = readOnly ? "" : `${seg("On your team", onTeam(bag, sess.unit), "t:team")}<p class="sub">Starts on your team's start tiles, in this order.</p>`;
  const abilities = abilityView(bag, hit.doc, readOnly);
  const roleBtn = readOnly || roles.length === 0 ? "" : `<button type="button" class="btn ghost" data-act="u:role">Start from a role</button>`;
  const roleSheet = sess.mode !== "role" ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>Start from a role</h2>${roles.map((role) => `<button type="button" class="btn ghost" data-act="u:apply:${esc(role.id)}">${esc(role.label)}</button>`).join("")}<button type="button" class="btn ghost" data-act="u:close">Close</button></div></div>`;
  const note = banner === null ? "" : `<p class="banner bad" role="alert">${esc(banner)}</p>`;
  const rename = readOnly ? "" : `<button type="button" class="btn ghost unit-name-btn" data-act="u:rename">${icon("edit")}${esc(name)}</button>`;
  const head = rename === "" && roleBtn === "" ? "" : `<div class="unit-head">${rename}${roleBtn}</div>`;
  const tabs = `<div class="unit-tabs" role="tablist" aria-label="Unit sections"><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "abilities" ? "true" : "false"}" data-act="u:tab:abilities">Abilities</button><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "stats" ? "true" : "false"}" data-act="u:tab:stats">Stats</button><button type="button" class="unit-tab" role="tab" aria-selected="${sess.tab === "art" ? "true" : "false"}" data-act="u:tab:art">Art</button></div>`;
  const panel = sess.tab === "abilities" ? abilities : sess.tab === "stats" ? `${stats}${team}` : artPanel(files, hit.doc);
  const preview = previewCard(files, hit.doc, name, onTeam(bag, sess.unit));
  return studioShell("unit", "u:back", name, `<div class="body" data-unit="${esc(sess.unit)}" data-tab="${sess.tab}">${note}${head}${preview}${tabs}${panel}</div>`) + (sess.mode === "rename" ? sheet() : "") + roleSheet;
}
async function applySnap(io        , host      , snap      , prevStack           , prevRedo        , toast               )                   {
  const next                         = { ...host.files };
  for (const [path, text] of Object.entries(snap.files)) {
    next[path] = text;
  }
  const wrote = await commit(io, host.files, host.rev, next);
  if (!wrote.ok) {
    sess.stack = prevStack;
    sess.redo = prevRedo;
    return { files: host.files, rev: host.rev, banner: wrote.message, dirty: true };
  }
  sess.hidden = [...snap.hidden];
  for (const path of Object.keys(host.files)) {
    if (snap.files[path] === undefined && path.startsWith("units/") && path.endsWith(".json")) {
      sess.hidden.push(path.slice("units/".length, -".json".length));
    }
  }
  const stay = sess.mode === "edit" && snap.files[`units/${sess.unit}.json`] !== undefined && !sess.hidden.includes(sess.unit);
  sess.mode = stay ? "edit" : null;
  sess.lines = [];
  return { files: wrote.files, rev: wrote.rev, banner: null, dirty: false, toast };
}
async function undo(io        , host      )                   {
  const prevStack = [...sess.stack];
  const prevRedo = [...sess.redo];
  const snap = undoEdit(sess, { files: host.files, hidden: [...sess.hidden] }               )               ;
  if (snap === null) {
    return { ...kept(host), toast: null };
  }
  return applySnap(io, host, snap, prevStack, prevRedo, null);
}
async function redo(io        , host      )                   {
  const prevStack = [...sess.stack];
  const prevRedo = [...sess.redo];
  const snap = redoEdit(sess)               ;
  if (snap === null) {
    return kept(host);
  }
  return applySnap(io, host, snap, prevStack, prevRedo, "Changed · Undo");
}
function clamp(knob     , value        )         {
  const min = typeof knob["min"] === "number" ? knob["min"] : value, max = typeof knob["max"] === "number" ? knob["max"] : value, step = typeof knob["step"] === "number" && knob["step"] > 0 ? knob["step"] : 1;
  const snapped = Math.round((value - min) / step) * step + min; return Math.min(max, Math.max(min, snapped));
}
export async function unitClick(act        , host      , io        )                   {
  if (act === "u:close") { sess.mode = sess.mode === "rename" || sess.mode === "role" ? "edit" : null; sess.hint = ""; sess.lines = []; return kept(host); }
  if (act === "u:back") {
    sess.mode = null;
    sess.hint = "";
    abilityShut();
    addShut();
    return kept(host);
  }
  if (act === "u:tab:abilities" || act === "u:tab:stats" || act === "u:tab:art") {
    abilityMarkAdded("");
    sess.tab = act === "u:tab:stats" ? "stats" : act === "u:tab:art" ? "art" : "abilities";
    return kept(host);
  }
  if (act === "u:undo") {
    abilityMarkAdded("");
    return undo(io, host);
  }
  if (act === "u:redo") {
    abilityMarkAdded("");
    return redo(io, host);
  }
  if (host.readOnly) return { ...kept(host), banner: "Made with a newer TileEngine. Open only." };
  if (act.startsWith("a:") || act.startsWith("k:") || act.startsWith("g:")) {
    const live = bagOf(host.files); if (live === null) return { ...kept(host), banner: "Can't open this project" };
    abilityMarkAdded("");
    if (act.startsWith("g:")) {
      const id = act.startsWith("g:add:") ? `setup_${ulid(Date.parse(io.now), io.bytes())}` : "";
      const hit = addClick(act, live, sess.unit, id);
      if ("bag" in hit) {
        if (hit.added !== undefined) {
          abilityShut();
          abilityMarkAdded(hit.added);
        }
        return save(io, host, live, hit.bag, hit.toast, hit.slice);
      }
      if ("opened" in hit) {
        abilityOpen(hit.opened);
      }
      return kept(host);
    }
    const hit = abilityAct(act, live, sess.unit);
    if ("play" in hit) return { ...kept(host), play: hit.play };
    if ("bag" in hit) return save(io, host, live, hit.bag, hit.toast);
    return kept(host);
  }
  if (act === "u:add") { sess.mode = "add"; sess.name = "New unit"; sess.hint = ""; return kept(host); }
  if (act === "u:role") { sess.mode = "role"; return kept(host); }
  if (act === "u:rename") { const bag = bagOf(host.files), hit = bag === null ? null : unitDoc(bag, sess.unit); sess.name = hit !== null && typeof hit.doc["name"] === "string" ? hit.doc["name"] : ""; sess.hint = ""; sess.mode = "rename"; return kept(host); }
  if (act.startsWith("u:open:")) {
    openUnit(act.slice(7));
    return kept(host);
  }
  if (act.startsWith("u:menu:")) { const bag = bagOf(host.files), id = act.slice(7), hit = bag === null ? null : unitDoc(bag, id); sess.unit = id; sess.name = hit !== null && typeof hit.doc["name"] === "string" ? hit.doc["name"] : "Unit"; sess.mode = "menu"; return kept(host); }
  const bag = bagOf(host.files); if (bag === null) return { ...kept(host), banner: "Can't open this project" };
  if (act === "u:create" || act === "u:save-name") {
    const err = unitNameError(sess.name); if (err !== null) { sess.hint = err; return kept(host); }
    const name = sess.name.trim();
    if (act === "u:create") {
      if (skel === null) return { ...kept(host), banner: "Can't open: templates" };
      const id = `unit_${ulid(Date.parse(io.now), io.bytes())}`, doc = newUnit(skel, id, name);
      const hit = await save(io, host, bag, { ...bag, [`units/${id}.json`]: doc }, "Changed · Undo"); if (hit.banner !== null) return hit;
      sess.mode = "edit"; sess.unit = id; sess.hint = ""; return hit;
    }
    const cur = unitDoc(bag, sess.unit); if (cur === null) return { ...kept(host), banner: "Can't open this" };
    const hit = await save(io, host, bag, { ...bag, [cur.path]: renameUnit(cur.doc, name) }, "Changed · Undo"); if (hit.banner === null) { sess.mode = "edit"; sess.hint = ""; }
    return hit;
  }
  if (act === "u:delete") {
    const got = deleteUnit(bag, sess.unit); if (!got.ok) { sess.mode = "note"; sess.lines = [...got.reasons]; return kept(host); }
    recordEdit(sess, { files: host.files, hidden: [...sess.hidden] }               , "Delete unit");
    sess.hidden = [...sess.hidden, sess.unit];
    sess.mode = null;
    sess.lines = [];
    return { ...kept(host), toast: "Deleted · Undo" };
  }
  const cur = unitDoc(bag, sess.unit); if (cur === null) return { ...kept(host), banner: "Can't open this" };
  const { knobs, presets } = roster(bag);
  if (act.startsWith("u:apply:")) {
    const role = rolesOf(knobs, presets).find((item) => item.id === act.slice(8)); if (role === undefined) return kept(host);
    const hit = await save(io, host, bag, { ...bag, [cur.path]: applyRole(cur.doc, role.overrides, perKeys(knobs)) }, "Changed · Undo"); if (hit.banner === null) sess.mode = "edit"; return hit;
  }
  if (act.startsWith("u:reset:")) {
    const hit = await save(io, host, bag, { ...bag, [cur.path]: resetStat(cur.doc, act.slice(8)) }, "Changed · Undo"); return hit;
  }
  if (act === "t:team") return save(io, host, bag, setTeam(bag, sess.unit, !onTeam(bag, sess.unit)), "Changed · Undo");
  if (act.startsWith("u:stat:")) {
    const parts = act.split(":"), key = parts[2] ?? "", value = Number(parts.slice(3).join(":")), knob = knobs.find((item) => item["id"] === key);
    if (knob === undefined || !Number.isFinite(value) || knob["per_unit"] !== true) return kept(host);
    const next = clamp(knob, value); if (ownNum(cur.doc, key) === next) return { ...kept(host), shown: String(next) };
    const hit = await save(io, host, bag, { ...bag, [cur.path]: setStat(cur.doc, key, next) }, "Changed · Undo");
    return hit.banner === null ? { ...hit, shown: String(next) } : hit;
  }
  return kept(host);
}
