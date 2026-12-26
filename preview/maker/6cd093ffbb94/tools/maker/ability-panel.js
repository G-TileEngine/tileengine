import { aimKind, detach, panelOf, resetAnswer, setAnswer, stageFor,                                 } from "../../src/editor/unit/panel.js";
import { effectRows } from "../../src/editor/effect/list.js";
import { builtinRows, isBuiltin, withFx } from "../../src/editor/effect/builtins.js";
import { BUNDLED } from "./catalogue.js";
import { WIRED } from "../../src/rules/behaviours/wired.js";
import { addChrome } from "./add-ability.js";
import { diagramHtml, diagramOf, miniHtml } from "./unit-diagram.js";
import { knobWidget,               } from "./widgets.js";
import { icon } from "./icons.js";
import { previewBox, previewValues } from "./fx-preview.js";
import { studioShell } from "./studio.js";
import { esc } from "./html.js";
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
const MAX_CARD_TAGS = 3;
const REACH_MIN = 1;
const REACH_CROSS_MAX = 3;
const REACH_RANGE_MAX = 4;
const ONE_STEP = 1;
const EMPTY_KEY = "";
const DEFAULT_FX_LABEL = "Default effect";
const DEFAULT_REACH_MODE = "same-as-step";
let openId = "";
let addedId = "";
export function abilityShut()       {
  openId = "";
}
export function abilityOpen(id        )       {
  openId = id;
}
export function abilityMarkAdded(id        )       {
  addedId = id;
}
                                                                                                                                               
                                                                                                                                                   
const specOf = (knob           )           => ({ id: knob.id, label: knob.label, type: knob.type, ...(knob.min === undefined ? {} : { min: knob.min }), ...(knob.max === undefined ? {} : { max: knob.max }), ...(knob.step === undefined ? {} : { step: knob.step }), ...(knob.max_len === undefined ? {} : { max_len: knob.max_len }), ...(knob.options === undefined ? {} : { options: knob.options }), ...(knob.builtin === undefined ? {} : { builtin: knob.builtin }) });
export function panelHtml(model            )         {
  const body = model.sections.map((section) => `<details class="ability"${section.open ? " open" : ""}><summary>${esc(section.question)}</summary>${section.knobs.map((knob) => `${knobWidget(specOf(knob), knob.value)}<button type="button" class="btn ghost" data-act="a:reset:${esc(knob.id)}">Reset to default</button>`).join("")}</details>`).join("");
  return `<div class="ability">${body}</div>`;
}
function rowsOf(bag                     , unit     , slice     , skip        )         {
  let html = "";
  for (const sid of list(unit["setupIds"])) {
    if (typeof sid !== "string" || sid === skip) continue;
    const setup = bag[`setups/${sid}.json`]; if (!isObj(setup) || typeof setup["behaviourId"] !== "string") continue;
    const model = panelOf(slice, WIRED, setup["behaviourId"], isObj(setup["answers"]) ? setup["answers"] : {});
    if (model.role !== "row") continue;
    html += `<p class="row" data-role="row">${esc(model.name)}</p>${panelHtml(model)}`;
  }
  return html;
}
function summaryOf(slice     , behaviourId        )         {
  const found = list(slice["behaviours"]).find((row) => isObj(row) && row["id"] === behaviourId);
  return isObj(found) && typeof found["summary"] === "string" ? found["summary"] : "";
}
const allKnobs = (model            )              => model.sections.flatMap((section) => [...section.knobs]);
                                                                                                                                  
function reachSpec(model            )                   {
  const knobs = allKnobs(model);
  const range = knobs.find((k) => k.id === "range" && k.type === "slider");
  if (range !== undefined) {
    const min = range.min ?? REACH_MIN;
    const max = range.max ?? REACH_RANGE_MAX;
    const active = typeof range.value === "number" ? range.value : null;
    return { mode: "range", min, max, active };
  }
  const modeKnob = knobs.find((k) => k.id === "reach_mode");
  const nsKnob = knobs.find((k) => k.id === "custom_ns");
  const ewKnob = knobs.find((k) => k.id === "custom_ew");
  if (modeKnob === undefined) return null;
  const min = Math.max(nsKnob?.min ?? REACH_MIN, ewKnob?.min ?? REACH_MIN);
  const max = Math.min(nsKnob?.max ?? REACH_CROSS_MAX, ewKnob?.max ?? REACH_CROSS_MAX);
  const active = modeKnob.value === "orth-only-1" ? REACH_MIN : modeKnob.value === "custom-cross" && typeof nsKnob?.value === "number" && typeof ewKnob?.value === "number" ? Math.min(nsKnob.value, ewKnob.value) : null;
  return { mode: "cross", min, max, active };
}
function reachSection(bag                     , unitId        , behaviourId        , answers     , model            , readOnly         )         {
  const spec = reachSpec(model);
  const marks = diagramHtml(diagramOf(bag, unitId, behaviourId, answers));
  let pillsHtml = "";
  if (spec !== null && !readOnly) {
    const nums           = [];
    for (let n = spec.min; n <= spec.max; n += ONE_STEP) nums.push(n);
    const btns = nums.map((n) => `<button type="button" class="pick" data-act="a:reach:${n}" aria-pressed="${spec.active === n ? "true" : "false"}">${n} ${n === ONE_STEP ? "tile" : "tiles"}</button>`).join("");
    pillsHtml = `<div class="reach-pills" role="group" aria-label="Reach">${btns}</div>`;
  }
  const legend = `<div class="reach-legend"><span class="reach-key"><i class="reach-dot me"></i>Caster</span><span class="reach-key"><i class="reach-dot on"></i>In reach</span></div>`;
  return `<section class="reach-card" data-reach-section><p class="row">Reach</p>${pillsHtml}${marks}${legend}</section>`;
}
function fxMeta(bag                     , answer        , behaviourId        , fallback        )         {
  const vals = previewValues(bag, answer, behaviourId);
  const steps = Array.isArray(vals["steps"]) ? vals["steps"].length : 0;
  const ramp = typeof vals["tint_ramp"] === "string" && vals["tint_ramp"] !== "" ? vals["tint_ramp"] : "";
  const parts = [steps > 0 ? `${steps} ${steps === ONE_STEP ? "step" : "steps"}` : "", ramp].filter((p) => p !== "");
  return parts.length === 0 ? fallback : parts.join(" · ");
}
function fxCard(act        , active         , name        , summary        , tag        )         {
  return `<button type="button" class="pick" data-fx-card data-act="${esc(act)}" aria-pressed="${active ? "true" : "false"}"><span class="fx-swatch" aria-hidden="true">${icon("effects")}</span><span class="fx-card-copy"><span class="name">${esc(name)}</span><span class="sub">${esc(summary)}</span></span><span class="fx-card-tag">${esc(tag)}</span></button>`;
}
function fxSection(bag                     , behaviourId        , answers     )                                                    {
  if (aimKind(behaviourId) === undefined) {
    return { hero: `<div class="fx-hero fx-hero-empty" data-fx-hero><p class="hint">No visual effect for this ability.</p></div>`, cards: "" };
  }
  const cur = isObj(answers["effect"]) && answers["effect"]["source"] !== "default" && typeof answers["effect"]["value"] === "string" ? answers["effect"]["value"] : "none";
  const rows = effectRows(bag);
  const built = builtinRows(bag, BUNDLED, behaviourId);
  const curSaved = rows.find((r) => r.id === cur);
  const curBuilt = built.find((r) => isBuiltin(cur, r.id));
  const curName = curSaved?.name ?? curBuilt?.name ?? DEFAULT_FX_LABEL;
  const hero = `<div class="fx-hero" data-fx-hero>${previewBox(previewValues(bag, cur, behaviourId))}<p class="fx-hero-label">${esc(curName)}</p></div>`;
  const baseCard = fxCard("a:fx:none", cur === "none", "None", fxMeta(bag, "none", behaviourId, "Stock cast"), "Default");
  const savedCards = rows.map((row) => fxCard(`a:fx:${row.id}`, cur === row.id, row.name, fxMeta(bag, row.id, behaviourId, "Saved effect"), "Saved")).join("");
  const extra = built.length === 0 ? "" : `<p class="row">Built-in</p><div class="fx-cards">${built.map((row) => fxCard(`a:fx:${row.id}`, isBuiltin(cur, row.id), row.name, fxMeta(bag, row.id, behaviourId, "Built-in effect"), "Built-in")).join("")}</div>`;
  const cards = `<section class="fx-section" data-fx-cards><p class="row">Effect</p><div class="fx-cards">${baseCard}${savedCards}</div>${extra}</section>`;
  return { hero, cards };
}
function openSetup(bag                     , unit     )                                                                                                                                                            {
  const slice = bag["catalogue/slice.json"];
  if (!isObj(slice)) return null;
  const id = typeof unit["id"] === "string" ? unit["id"] : "";
  const ids = list(unit["setupIds"]).filter((item)                 => typeof item === "string");
  if (openId !== "" && !ids.includes(openId)) {
    openId = "";
  }
  const setup = bag[`setups/${openId}.json`];
  if (openId === "" || !isObj(setup) || typeof setup["behaviourId"] !== "string") return null;
  const answers = isObj(setup["answers"]) ? setup["answers"] : {};
  const model = panelOf(slice, WIRED, setup["behaviourId"], answers);
  return { id, slice, setup, behaviourId: setup["behaviourId"], answers, model };
}
export const abilityIsOpen = (bag                     , unit     )          => openSetup(bag, unit) !== null;
function detailBody(bag                     , unit     , readOnly         )                                                                                {
  const hit = openSetup(bag, unit);
  if (hit === null) return null;
  const { id, slice, behaviourId, answers, model } = hit;
  const placed = stageFor(bag, id);
  const summary = summaryOf(slice, behaviourId);
  const fx = fxSection(bag, behaviourId, answers);
  const reach = reachSection(bag, id, behaviourId, answers, model, readOnly);
  const testBtn = placed === null ? "" : `<button type="button" class="btn primary" data-act="a:test:${esc(openId)}">${icon("play")}Test</button>`;
  const intro = summary === "" && testBtn === "" ? "" : `<div class="ability-detail-intro">${summary === "" ? "" : `<p class="sub">${esc(summary)}</p>`}${testBtn}</div>`;
  const html = `${fx.hero}${intro}${reach}${fx.cards}${panelHtml(model)}${rowsOf(bag, unit, slice, openId)}`;
  return { title: model.name, id, html };
}
export function abilitySheet(bag                     , unit     , readOnly         )         {
  const detail = detailBody(bag, unit, readOnly);
  if (detail === null) return "";
  return studioShell("ability-detail", "a:shut", detail.title, `<div class="body ability-detail-body" data-unit="${esc(detail.id)}" data-ability="${esc(openId)}">${detail.html}</div>`, "← Back");
}
export function abilityView(bag                     , unit     , readOnly         )         {
  const detail = detailBody(bag, unit, readOnly);
  if (detail !== null) {
    return `<h2>Abilities</h2><button type="button" class="btn ghost" data-act="a:shut">Back</button><h2>${esc(detail.title)}</h2>${detail.html}`;
  }
  const slice = bag["catalogue/slice.json"]; if (!isObj(slice)) return "";
  const id = typeof unit["id"] === "string" ? unit["id"] : "", placed = stageFor(bag, id), ids = list(unit["setupIds"]).filter((item)                 => typeof item === "string");
  const tagsOf = (model            )           => model.sections.flatMap((sec) => sec.knobs).map((k) => {
    const val = typeof k.value === "boolean" ? (k.value ? "On" : "Off") : String(k.value);
    return val === "" ? "" : `${k.label}: ${val}`;
  }).filter((t) => t !== "").slice(0, MAX_CARD_TAGS);
  const cards = ids.flatMap((sid) => {
    const setup = bag[`setups/${sid}.json`];
    if (!isObj(setup) || typeof setup["behaviourId"] !== "string") return [];
    const answers = isObj(setup["answers"]) ? setup["answers"] : {};
    const model = panelOf(slice, WIRED, setup["behaviourId"], answers);
    if (model.role !== "card") return [];
    const mini = miniHtml(diagramOf(bag, id, setup["behaviourId"], answers));
    const summary = summaryOf(slice, setup["behaviourId"]);
    const summaryHtml = summary === "" ? "" : `<span class="sub">${esc(summary)}</span>`;
    const tags = tagsOf(model);
    const tagsHtml = tags.length === 0 ? "" : `<span class="ability-tags">${tags.map((t) => `<span class="ability-tag">${esc(t)}</span>`).join("")}</span>`;
    const test = placed === null ? "" : `<button type="button" class="btn ghost ability-act" data-act="a:test:${esc(sid)}">${icon("play")}Test</button>`;
    const drop = readOnly ? "" : `<button type="button" class="btn danger ability-act ability-drop" data-act="a:drop:${esc(sid)}" aria-label="Remove ${esc(model.name)}">×</button>`;
    const acts = test === "" && drop === "" ? "" : `<div class="ability-acts">${test}${drop}</div>`;
    const mark = sid === addedId ? ' data-just-added="true"' : "";
    return [`<article class="card ability-card" data-role="card" data-ability-id="${esc(sid)}"${mark}><button type="button" class="grow card-hit ability-hit" data-act="a:open:${esc(sid)}">${mini}<span class="ability-copy"><span class="name">${esc(model.name)}</span>${summaryHtml}${tagsHtml}</span></button>${acts}</article>`];
  }).join("");
  const body = cards === "" ? `<p class="hint ability-empty">No abilities yet. Add one below.</p>` : `<div class="ability-cards">${cards}</div>`;
  const whole = placed === null ? `<p class="hint">Place this unit on a stage to test it.</p>` : `<button type="button" class="btn primary" data-act="a:test">${icon("play")}Test</button>`;
  const addBtn = addChrome(bag, unit, readOnly, false);
  const foot = addBtn === "" ? "" : `<div class="ability-foot">${addBtn}</div>`;
  return `<div class="ability-tab" data-abilities-tab><h2>Abilities</h2>${body}${whole}${foot}</div>`;
}
function clamp(knob           , value        )         {
  const min = knob.min ?? value, max = knob.max ?? value, step = knob.step !== undefined && knob.step > 0 ? knob.step : ONE_STEP;
  return Math.min(max, Math.max(min, Math.round((value - min) / step) * step + min));
}
function writeKnob(bag                     , key        , raw         , reset         )              {
  const setup = bag[`setups/${openId}.json`], slice = bag["catalogue/slice.json"];
  if (!isObj(setup) || !isObj(slice) || typeof setup["behaviourId"] !== "string") return { keep: true };
  const answers = isObj(setup["answers"]) ? setup["answers"] : {};
  const knob = allKnobs(panelOf(slice, WIRED, setup["behaviourId"], answers)).find((item) => item.id === key);
  if (knob === undefined) return { keep: true };
  const value = knob.type === "slider" && typeof raw === "string" ? clamp(knob, Number(raw)) : knob.type === "toggle" ? raw === true : raw;
  if (knob.type === "slider" && typeof value === "number" && !Number.isFinite(value)) return { keep: true };
  const next = reset ? resetAnswer(answers, key) : setAnswer(answers, key, value, knob.def);
  return { bag: { ...bag, [`setups/${openId}.json`]: { ...setup, answers: next } }, toast: "Changed · Undo" };
}
function writeReach(bag                     , raw        )              {
  const num = Number(raw);
  const setup = bag[`setups/${openId}.json`];
  const slice = bag["catalogue/slice.json"];
  if (!Number.isInteger(num) || !isObj(setup) || !isObj(slice) || typeof setup["behaviourId"] !== "string") return { keep: true };
  const answers = isObj(setup["answers"]) ? setup["answers"] : {};
  const model = panelOf(slice, WIRED, setup["behaviourId"], answers);
  const spec = reachSpec(model);
  if (spec === null) return { keep: true };
  if (spec.mode === "range") return writeKnob(bag, "range", String(num), false);
  const clamped = Math.min(spec.max, Math.max(spec.min, num));
  const knobs = allKnobs(model);
  const modeKnob = knobs.find((k) => k.id === "reach_mode");
  const nsKnob = knobs.find((k) => k.id === "custom_ns");
  const ewKnob = knobs.find((k) => k.id === "custom_ew");
  let next = setAnswer(answers, "reach_mode", "custom-cross", modeKnob?.def ?? DEFAULT_REACH_MODE);
  next = setAnswer(next, "custom_ns", clamped, nsKnob?.def ?? REACH_MIN);
  next = setAnswer(next, "custom_ew", clamped, ewKnob?.def ?? REACH_CROSS_MAX);
  return { bag: { ...bag, [`setups/${openId}.json`]: { ...setup, answers: next } }, toast: "Changed · Undo" };
}
export function abilityAct(act        , bag                     , unitId        )              {
  const path = `units/${unitId}.json`, unit = bag[path];
  if (!isObj(unit)) return { keep: true };
  if (act === "a:shut") { openId = ""; return { keep: true }; }
  if (act.startsWith("a:open:")) { openId = act.slice(7); return { keep: true }; }
  if (act.startsWith("a:reach:")) {
    return writeReach(bag, act.slice(8));
  }
  if (act.startsWith("a:fx:")) {
    const value = act.slice(5);
    const setup = bag[`setups/${openId}.json`];
    if (!isObj(setup) || typeof setup["behaviourId"] !== "string") return { keep: true };
    const answers = isObj(setup["answers"]) ? setup["answers"] : {};
    const behaviourId = setup["behaviourId"];
    if (builtinRows(bag, BUNDLED, behaviourId).some((row) => row.id === value)) {
      const next = withFx(bag, BUNDLED);
      if (next === null) return { keep: true };
      return { bag: { ...next, [`setups/${openId}.json`]: { ...setup, answers: setAnswer(answers, "effect", value, "none") } }, toast: "Changed · Undo" };
    }
    if (value !== "none" && !effectRows(bag).some((row) => row.id === value)) return { keep: true };
    return { bag: { ...bag, [`setups/${openId}.json`]: { ...setup, answers: setAnswer(answers, "effect", value, "none") } }, toast: "Changed · Undo" };
  }
  if (act === "a:test" || act.startsWith("a:test:")) {
    const stageId = stageFor(bag, unitId); if (stageId === null) return { keep: true };
    const abilityId = act === "a:test" ? undefined : act.slice(7);
    const setup = abilityId === undefined ? undefined : bag[`setups/${abilityId}.json`];
    const behaviour = isObj(setup) && typeof setup["behaviourId"] === "string" ? setup["behaviourId"] : "";
    const aim = aimKind(behaviour);
    return { play: { unitId, stageId, ...(abilityId === undefined ? {} : { abilityId }), ...(aim === undefined ? {} : { aim }) } };
  }
  if (act.startsWith("a:drop:")) { const id = act.slice(7); if (openId === id) openId = ""; return { bag: { ...bag, [path]: detach(unit, id) }, toast: "Changed · Undo" }; }
  if (act.startsWith("a:reset:")) return writeKnob(bag, act.slice(8), undefined, true);
  const cut = (head        )                   => { const rest = act.slice(head.length), at = rest.indexOf(":"); return [rest.slice(0, at), rest.slice(at + 1)]; };
  if (act.startsWith("a:set:")) { const [key, value] = cut("a:set:"); return writeKnob(bag, key ?? EMPTY_KEY, value, false); }
  if (act.startsWith("k:pick:") || act.startsWith("k:colour:")) { const [key, value] = cut(act.startsWith("k:pick:") ? "k:pick:" : "k:colour:"); return writeKnob(bag, key ?? EMPTY_KEY, value, false); }
  if (act.startsWith("k:toggle:")) { const key = act.slice(9), setup = bag[`setups/${openId}.json`], slice = bag["catalogue/slice.json"]; const answers = isObj(setup) && isObj(setup["answers"]) ? setup["answers"] : {}; const behaviour = isObj(setup) && typeof setup["behaviourId"] === "string" ? setup["behaviourId"] : ""; const knob = isObj(slice) ? allKnobs(panelOf(slice, WIRED, behaviour, answers)).find((item) => item.id === key) : undefined; return writeKnob(bag, key, knob?.value !== true, false); }
  return { keep: true };
}
