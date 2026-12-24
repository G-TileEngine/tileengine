import { sliceDoc, sliceOf,                   } from "../../project/slice-of.js";
import { addCase, catalogueRev } from "../unit/add.js";
import { setAnswer } from "../unit/panel.js";
                                   
                               
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
const behaviours = (doc     )        => list(doc["behaviours"]).filter(isObj);
const ints = (v         )           => (Array.isArray(v) ? v.filter((n)              => typeof n === "number" && Number.isInteger(n)) : []);
const copyBag = (files     )      => { const bag      = {}; for (const [path, doc] of Object.entries(files)) if (isObj(doc)) bag[path] = doc; return bag; };
                                                                                                                                                  
const held = (files     )                                                       => { const root = files["project.json"]; return isObj(root) && isObj(root["project"]) ? { root, project: root["project"] } : null; };
const spec = (files     , id        )             => { const slice = files["catalogue/slice.json"]; if (!isObj(slice)) return null; const row = behaviours(slice).find((item) => item["id"] === "xp-levels"); return row === undefined ? null : list(row["knobs"]).filter(isObj).find((item) => item["id"] === id) ?? null; };
const boxOf = (knob     )                                                        => { const min = knob["min"], max = knob["max"]; return typeof min === "number" && typeof max === "number" && Number.isInteger(min) && Number.isInteger(max) && min <= max ? { min, max } : null; };
const clamp = (n        , min        , max        )         => n < min ? min : n > max ? max : n;
const answersOf = (setup     )      => (isObj(setup["answers"]) ? setup["answers"] : { source: "unset" });
const readNum = (answers     , knob     )                => { const id = knob["id"]; if (typeof id !== "string") return null; const row = answers[id], raw = isObj(row) && row["source"] !== "default" && typeof row["value"] === "number" ? row["value"] : knob["default"]; return typeof raw === "number" && Number.isInteger(raw) ? raw : null; };
const readList = (answers     , knob     )                  => { const row = answers["thresholds"], def = ints(knob["default"]); if (def.length === 0) return null; if (!(isObj(row) && row["source"] !== "default")) return def; if (!Array.isArray(row["value"])) return null; const got = ints(row["value"]); return got.length === row["value"].length ? got : null; };
export function levelsOf(files     )             { const root = held(files); if (root === null) return null; for (const id of list(root.project["rules"])) { if (typeof id !== "string") continue; const doc = files[`setups/${id}.json`]; if (isObj(doc) && doc["behaviourId"] === "xp-levels") return doc; } return null; }
const kept = (files     )             => { for (const [path, doc] of Object.entries(files)) if (path.startsWith("setups/") && isObj(doc) && doc["behaviourId"] === "xp-levels") return doc; return null; };
                                                                                                                                                                                                                                                                                                                                                 
export function curveOf(files     )               {
  const setup = levelsOf(files); if (setup === null) return null;
  const levels = spec(files, "levels"), thresholds = spec(files, "thresholds"), xp = spec(files, "xp_move"); if (levels === null || thresholds === null || xp === null) return null;
  const lb = boxOf(levels), rb = boxOf(thresholds), mb = boxOf(xp); if (lb === null || rb === null || mb === null) return null;
  const n0 = readNum(answersOf(setup), levels), full = readList(answersOf(setup), thresholds), move = readNum(answersOf(setup), xp); if (n0 === null || full === null || move === null) return null;
  const defaults = ints(thresholds["default"]), n = clamp(n0, lb.min, lb.max), rows           = [];
  for (let i = 0; i < n; i += 1) { const raw = full[i] ?? defaults[i]; if (typeof raw !== "number") return null; rows.push(clamp(raw, rb.min, rb.max)); }
  if (typeof levels["label"] !== "string" || typeof xp["label"] !== "string") return null;
  return { n, total: rows.reduce((sum, v) => sum + v, 0), move: clamp(move, mb.min, mb.max), rows, levelMin: lb.min, levelMax: lb.max, rowMin: rb.min, rowMax: rb.max, moveMin: mb.min, moveMax: mb.max, levelLabel: levels["label"], moveLabel: xp["label"] };
}
const blank = (row     )      => { const answers      = {}; for (const knob of list(row["knobs"]).filter(isObj)) { if (typeof knob["id"] !== "string" || !Object.hasOwn(knob, "default")) continue; const reason = knob["no_default_reason"]; if (typeof reason === "string" && reason !== "") continue; answers[knob["id"]] = { source: "default" }; } return answers; };
const write = (files     , answers     )             => { const setup = levelsOf(files); if (setup === null || typeof setup["id"] !== "string") return { mode: "missing" }; const bag = copyBag(files); bag[`setups/${setup["id"]}.json`] = { ...setup, answers }; return { mode: "wrote", bag, slice: "" }; };
const putList = (answers     , knob     , rows                   )      => { const def = ints(knob["default"]), same = rows.length === def.length && rows.every((n, i) => n === def[i]); return { ...answers, thresholds: same ? { source: "default" } : { source: "user", value: [...rows], rev: 1 } }; };
export function turnOn(files     , skel     , setupId        , bundled              )             {
  const gate = addCase(files, bundled); if (gate.mode !== "same") return { mode: gate.mode === "newer" ? "newer" : "older" };
  const root = held(files), slice = files["catalogue/slice.json"]; if (root === null || !isObj(slice)) return { mode: "missing" };
  if (levelsOf(files) !== null) return { mode: "wrote", bag: files, slice: "" };
  const have = kept(files), id = have !== null && typeof have["id"] === "string" ? have["id"] : setupId, bag = copyBag(files);
  const ids = [...list(root.project["rules"]).filter((item)                 => typeof item === "string")]; if (!ids.includes(id)) ids.push(id);
  bag["project.json"] = { ...root.root, project: { ...root.project, rules: ids } }; if (have !== null) return { mode: "wrote", bag, slice: "" };
  const row = behaviours(bundled).find((item) => item["id"] === "xp-levels"), cat0 = skel["catalogue"]; if (row === undefined || !isObj(cat0)) return { mode: "missing" };
  const next = structuredClone(skel), catalogue = { ...cat0 };
  next["id"] = setupId; next["name"] = "Rule"; next["behaviourId"] = "xp-levels"; catalogue["rev"] = catalogueRev(bundled); next["catalogue"] = catalogue; next["answers"] = blank(row);
  const used = behaviours(slice).flatMap((item) => typeof item["id"] === "string" ? [item["id"]] : []); if (!used.includes("xp-levels")) used.push("xp-levels");
  const sliced = sliceDoc(bundled, used); if (!isObj(sliced)) return { mode: "missing" };
  bag[`setups/${setupId}.json`] = next; bag["catalogue/slice.json"] = sliced; return { mode: "wrote", bag, slice: sliceOf(bundled, used) };
}
export function turnOff(files     )             { const root = held(files), setup = levelsOf(files); if (root === null || setup === null || typeof setup["id"] !== "string") return { mode: "missing" }; const bag = copyBag(files); bag["project.json"] = { ...root.root, project: { ...root.project, rules: list(root.project["rules"]).filter((item) => item !== setup["id"]) } }; return { mode: "wrote", bag, slice: "" }; }
export function setLevels(files     , n        )             {
  const view = curveOf(files), setup = levelsOf(files), knob = spec(files, "levels"), listKnob = spec(files, "thresholds"); if (view === null || setup === null || knob === null || listKnob === null || !Number.isFinite(n)) return { mode: "missing" };
  const count = clamp(Math.round(n), view.levelMin, view.levelMax), full = readList(answersOf(setup), listKnob), defaults = ints(listKnob["default"]); if (full === null) return { mode: "missing" };
  const rows           = []; for (let i = 0; i < count; i += 1) { const raw = full[i] ?? defaults[i]; if (typeof raw !== "number") return { mode: "missing" }; rows.push(clamp(raw, view.rowMin, view.rowMax)); }
  return write(files, putList(setAnswer(answersOf(setup), "levels", count, knob["default"]), listKnob, rows));
}
export function setThreshold(files     , i        , v        )             {
  const view = curveOf(files), setup = levelsOf(files), listKnob = spec(files, "thresholds"); if (view === null || setup === null || listKnob === null || !Number.isInteger(i) || i < 0 || i >= view.rows.length || !Number.isFinite(v)) return { mode: "missing" };
  return write(files, putList(answersOf(setup), listKnob, view.rows.map((n, at) => at === i ? clamp(Math.round(v), view.rowMin, view.rowMax) : n)));
}
export function resetCurve(files     )             { const setup = levelsOf(files); return setup === null ? { mode: "missing" } : write(files, { ...answersOf(setup), thresholds: { source: "default" } }); }
export function setXpMove(files     , v        )             { const view = curveOf(files), setup = levelsOf(files), knob = spec(files, "xp_move"); if (view === null || setup === null || knob === null || !Number.isFinite(v)) return { mode: "missing" }; return write(files, setAnswer(answersOf(setup), "xp_move", clamp(Math.round(v), view.moveMin, view.moveMax), knob["default"])); }
