import { copyName } from "../project/home.js";
import { SAVE, blankEffect, trashOf } from "./save.js";
import { WRITER, write,          } from "./writer.js";
import { aimKind, setAnswer } from "../unit/panel.js";
export const FX_KNOBS = ["hit_stop_ms", "hit_white_ms", "hit_white_mode", "shake", "shake_ms", "squash", "tint_ramp", "connect"]         ;
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
                                                                                              
const revOf = (doc     )         => (typeof doc["rev"] === "number" ? doc["rev"] : 0);
const catRev = (bag                     )         => { const project = bag["project.json"]?.["project"]; return isObj(project) && typeof project["catalogueRev"] === "number" ? project["catalogueRev"] : 0; };
const clone = (v         )      => (isObj(v) ? structuredClone(v) : {});
export function effectRows(bag                     )              {
  const rows              = [];
  for (const [path, doc] of Object.entries(bag)) {
    if (!path.startsWith("effects/") || path.slice("effects/".length).includes("/") || doc["behaviourId"] !== "effect" || typeof doc["id"] !== "string") continue;
    const id = doc["id"]; let used = 0;
    for (const [sp, setup] of Object.entries(bag)) { const answers = sp.startsWith("setups/") ? setup["answers"] : undefined; if (isObj(answers) && isObj(answers["effect"]) && answers["effect"]["value"] === id) used += 1; }
    rows.push({ id, name: typeof doc["name"] === "string" ? doc["name"] : id, used });
  }
  return rows.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
                                                                                                                         
/** F5 "Use it on…" and "Used by": every unit ability with an Effect row (the wired attacks), in roster order, and whether it uses effect `id`. */
export function useRows(bag                     , id        )           {
  const rows           = [];
  for (const [path, unit] of Object.entries(bag)) {
    if (!path.startsWith("units/") || path.slice(6).includes("/") || !Array.isArray(unit["setupIds"])) continue;
    for (const sid of unit["setupIds"]) {
      const setup = typeof sid === "string" ? bag[`setups/${sid}.json`] : undefined, answers = setup?.["answers"], behaviour = setup?.["behaviourId"];
      if (typeof sid !== "string" || setup === undefined || typeof behaviour !== "string" || aimKind(behaviour) === undefined) continue;
      rows.push({ setupId: sid, unit: typeof unit["name"] === "string" ? unit["name"] : path, ability: typeof setup["name"] === "string" ? setup["name"] : behaviour, on: isObj(answers) && isObj(answers["effect"]) && answers["effect"]["value"] === id });
    }
  }
  return rows;
}
/** One tap: that ability's Effect answer becomes effect `id` (whatever it was before); Undo puts it back. */
export function useOn(bag                     , setupId        , id        )                      {
  const path = `setups/${setupId}.json`, setup = bag[path];
  if (setup === undefined || pathOf(bag, id) === null) return bag;
  return { ...bag, [path]: { ...setup, answers: setAnswer(isObj(setup["answers"]) ? setup["answers"] : {}, "effect", id, "none") } };
}
const pathOf = (bag                     , id        )                => { for (const [path, doc] of Object.entries(bag)) if (path.startsWith("effects/") && !path.slice("effects/".length).includes("/") && doc["id"] === id) return path; return null; };
export function newEffect(bag                     , id        , at        , mint                            )                      {
  const names = effectRows(bag).map((row) => row.name); let n = 1; while (names.includes(`Effect ${n}`)) n += 1;
  const doc = write(blankEffect(id, `Effect ${n}`, at, catRev(bag)), { steps: [{ id: "s-1", kind: "stamp", seconds: 0.25 }] }, { at, mint });
  return { ...bag, [`effects/${id}.json`]: doc };
}
export function editEffect(bag                     , id        , knob        , value         , at        , mint                            )                      {
  if (!(FX_KNOBS                     ).includes(knob)) return bag;
  const path = pathOf(bag, id); if (path === null) return bag;
  const doc = bag[path] ?? {}, next = write(doc, { [knob]: value }, { at, mint });
  return next === doc ? bag : { ...bag, [path]: next };
}
export function renameEffect(bag                     , id        , raw        , at        )                      {
  const name = raw.trim(), n = [...name].length; if (n < 1 || n > 40) return bag;
  const path = pathOf(bag, id); if (path === null) return bag;
  const doc = bag[path] ?? {}; if (doc["name"] === name) return bag;
  return { ...bag, [path]: { ...doc, name, rev: revOf(doc) + 1, updatedAt: at } };
}
export function duplicateEffect(bag                     , id        , newId        , at        )                             {
  if (!SAVE.id.test(id) || !SAVE.id.test(newId)) return null;
  const path = pathOf(bag, id); if (path === null) return null;
  const doc = bag[path] ?? {}, name = typeof doc["name"] === "string" ? doc["name"] : "Effect";
  const copy      = { ...doc, id: newId, name: copyName(name, effectRows(bag).map((row) => row.name)), rev: 1, createdAt: at, updatedAt: at, copiedFrom: { setupId: id, rev: revOf(doc), at }, answers: clone(doc["answers"]), orphans: clone(doc["orphans"]), history: { cap: WRITER.cap, baseSeq: 0, ops: [{ seq: 1, at, kind: "set", changes: [], note: "duplicate" }] } };
  return { ...bag, [`effects/${newId}.json`]: copy };
}
export function deleteEffect(bag                     , id        , toNone         )                      {
  const path = pathOf(bag, id); if (path === null) return bag;
  const next                      = {}; for (const [key, doc] of Object.entries(bag)) if (key !== path) next[key] = doc;
  next[trashOf(path)] = bag[path] ?? {};
  if (toNone) for (const [sp, setup] of Object.entries(next)) { const answers = sp.startsWith("setups/") ? setup["answers"] : undefined; if (isObj(answers) && isObj(answers["effect"]) && answers["effect"]["value"] === id) next[sp] = { ...setup, answers: { ...answers, effect: { source: "user", value: "none" } } }; }
  return next;
}
