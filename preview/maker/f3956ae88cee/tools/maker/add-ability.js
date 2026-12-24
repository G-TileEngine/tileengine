import { addAbility, addCase, addable, byGoal, heldEntries, updateProject,              } from "../../src/editor/unit/add.js";
import { builtinRows } from "../../src/editor/effect/builtins.js";
import { WIRED } from "../../src/rules/behaviours/wired.js";
import { BUNDLED } from "./catalogue.js";
import { diagramOf, miniHtml } from "./unit-diagram.js";
import { icon } from "./icons.js";
import { esc } from "./html.js";
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
let skel             = null, view                                      = "off", picked = 0, query = "";
export function rememberAbility(doc         )       { if (!isObj(doc)) throw new Error("Can't open: templates"); skel = doc; }
export function addShut()       { view = "off"; query = ""; }
export function addFind(text        )       { query = text; }
                                                                                                                                                                                           
const binsOf = (bag     , unit     ) => byGoal([...addable(BUNDLED, WIRED, unit, bag), ...heldEntries(BUNDLED, WIRED, unit, bag)]);
function answersOf(bag     , sid        )             {
  const setup = bag[`setups/${sid}.json`];
  return isObj(setup) && isObj(setup["answers"]) ? setup["answers"] : null;
}
function offer(gate         )         {
  if (gate.mode !== "older") return "";
  const act = gate.update ? `<button type="button" class="btn primary" data-act="g:update">Update</button><button type="button" class="btn ghost" data-act="g:close">Not now</button>` : `<button type="button" class="btn ghost" data-act="g:close">Close</button>`;
  return `<div class="scrim" data-sheet="offer"><div class="sheet" role="dialog"><h2>Browse by goal</h2><p>${esc(gate.text)}</p>${act}</div></div>`;
}
function goals(bag     , unit     )         {
  const bins = binsOf(bag, unit);
  const cards = bins.map((bin, i) => `<button type="button" class="card" data-act="g:bin:${i}" data-goal="${esc(bin.title)}"><span class="grow"><span class="name">${esc(bin.title)} · ${bin.cards.length}</span></span></button>`).join("");
  return `<div class="scrim" data-sheet="goals"><div class="sheet" role="dialog"><h2>Browse by goal</h2>${cards}<button type="button" class="btn ghost" data-act="g:close">Close</button></div></div>`;
}
function cards(bag     , unit     )         {
  const bin = binsOf(bag, unit)[picked]; if (bin === undefined) return goals(bag, unit);
  const id = typeof unit["id"] === "string" ? unit["id"] : "", q = query.toLowerCase();
  const rows = bin.cards.filter((card) => q === "" || `${card.name} ${card.summary}`.toLowerCase().includes(q)).map((card) => {
    const sid = "setupId" in card && typeof card.setupId === "string" ? card.setupId : null, act = sid === null ? `g:add:${esc(card.id)}" data-add="${esc(`${card.name} ${card.summary}`)}` : `g:have:${esc(sid)}`;
    return `<button type="button" class="card ability-add" data-act="${act}">${miniHtml(diagramOf(bag, id, card.id, sid === null ? null : answersOf(bag, sid)))}<span class="grow"><span class="name">${esc(card.name)}</span><span class="sub">${esc(card.summary)}</span></span>${sid === null ? "" : `<span class="added">Added</span>`}</button>`;
  }).join(""), first = bin.cards[0], looks = first === undefined ? 0 : builtinRows({ "catalogue/slice.json": BUNDLED }, BUNDLED, first.id).length;
  return `<div class="scrim" data-sheet="cards"><div class="sheet" role="dialog"><h2>${esc(bin.title)}</h2><p class="eyebrow">${esc(bin.title)} · ${bin.cards.length}</p>${looks === 0 ? "" : `<p class="hint">Looks: ${looks} built-in effects</p>`}<input class="name-field" data-find value="${esc(query)}" aria-label="Tap a card to add it with defaults"><p class="hint">Tap a card to add it with defaults</p>${rows}<button type="button" class="btn ghost" data-act="g:back">Back</button></div></div>`;
}
export function addChrome(bag     , unit     , readOnly         )         {
  if (readOnly || !isObj(bag["project.json"])) return "";
  const gate = addCase(bag, BUNDLED);
  if (gate.mode === "newer") return `<p class="hint">${esc(gate.text)}</p>`;
  const sheet = view === "offer" ? offer(gate) : view === "goals" ? goals(bag, unit) : view === "cards" ? cards(bag, unit) : "";
  return `<button type="button" class="btn ghost stage-row" data-act="g:open">${icon("plus")}Add ability</button>${sheet}`;
}
export function addClick(act        , bag     , unitId        , setupId        )         {
  const gate = addCase(bag, BUNDLED);
  if (act === "g:close" || act === "g:back" && view === "goals") { addShut(); return { keep: true }; }
  if (act === "g:back") { view = "goals"; return { keep: true }; }
  if (act === "g:open") { view = gate.mode === "older" ? "offer" : "goals"; return { keep: true }; }
  if (act.startsWith("g:have:")) {
    addShut();
    return { opened: act.slice(7) };
  }
  if (act.startsWith("g:bin:")) { picked = Number(act.slice(6)); view = "cards"; return { keep: true }; }
  if (act === "g:update") { const next = updateProject(bag, BUNDLED); if (next === null) return { keep: true }; view = "off"; return { bag: next.bag, slice: next.slice, toast: "Changed · Undo" }; }
  if (act.startsWith("g:add:")) {
    if (skel === null || gate.mode !== "same") return { keep: true };
    const got = addAbility(bag, skel, unitId, setupId, act.slice(6), BUNDLED);
    if (got.mode !== "added") return { keep: true };
    view = "off"; return { bag: got.bag, slice: got.slice, toast: "Changed · Undo", open: setupId };
  }
  return { keep: true };
}
