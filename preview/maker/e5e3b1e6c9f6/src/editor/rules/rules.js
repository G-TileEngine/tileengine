import { sliceDoc, sliceOf,                   } from "../../project/slice-of.js";
import { ruleOf,                            } from "../../project/rule-of.js";
import { addCase, catalogueRev } from "../unit/add.js";
import { resetAnswer, setAnswer } from "../unit/panel.js";
                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
const behaviours = (doc     )        => list(doc["behaviours"]).filter(isObj);
export function ruleBag(files     )          {
  const stages                      = {}, setups                      = {};
  for (const [path, doc] of Object.entries(files)) {
    if (!isObj(doc) || typeof doc["id"] !== "string") continue;
    if (path.startsWith("stages/")) stages[doc["id"]] = doc; else if (path.startsWith("setups/")) setups[doc["id"]] = doc;
  }
  return { manifest: files["project.json"], stages, setups };
}
export const ruleLine = (source                   )         => source === "stage" ? "This stage's rule" : source === "project" ? "Same as project" : "Default rule";
const copyBag = (files     )                      => { const bag                      = {}; for (const [path, doc] of Object.entries(files)) if (isObj(doc)) bag[path] = doc; return bag; };
const usedIds = (slice     )           => behaviours(slice).flatMap((row) => typeof row["id"] === "string" ? [row["id"]] : []);
function answersOf(row     )      {
  const answers      = {}; for (const knob of list(row["knobs"]).filter(isObj)) { if (typeof knob["id"] !== "string" || !Object.hasOwn(knob, "default") || (typeof knob["no_default_reason"] === "string" && knob["no_default_reason"] !== "")) continue; answers[knob["id"]] = { source: "default" }; } return answers;
}
function stageAt(files     , stageId        )                                                      { for (const [path, doc] of Object.entries(files)) if (path.startsWith("stages/") && isObj(doc) && doc["id"] === stageId) return { path, doc }; return null; }
function held(files     , stage     , behaviourId        )                                                      { for (const id of list(stage["rules"])) if (typeof id === "string") { const doc = files[`setups/${id}.json`]; if (isObj(doc) && doc["behaviourId"] === behaviourId) return { path: `setups/${id}.json`, doc }; } return null; }
                                                                                                                                                                 
export function setStageRule(files     , skel     , stageId        , setupId        , behaviourId        , knob        , value         , bundled              )            {
  const gate = addCase(files, bundled); if (gate.mode !== "same") return { mode: gate.mode === "newer" ? "newer" : "older" };
  const stage = stageAt(files, stageId), slice = files["catalogue/slice.json"]; if (stage === null || !isObj(slice)) return { mode: "missing" };
  const row = behaviours(bundled).find((item) => item["id"] === behaviourId); if (row === undefined) return { mode: "missing" };
  const spec = list(row["knobs"]).filter(isObj).find((item) => item["id"] === knob), def = spec?.["default"];
  const have = held(files, stage.doc, behaviourId);
  if (have !== null) {
    const answers = isObj(have.doc["answers"]) ? have.doc["answers"] : {}, bag = copyBag(files);
    bag[have.path] = { ...have.doc, answers: setAnswer(answers, knob, value, def) };
    return { mode: "wrote", bag, slice: "" };
  }
  const next = structuredClone(skel), catalogue = isObj(next["catalogue"]) ? { ...next["catalogue"] } : {};
  next["id"] = setupId; next["name"] = "Rule"; next["behaviourId"] = behaviourId; catalogue["rev"] = catalogueRev(bundled); next["catalogue"] = catalogue;
  next["answers"] = setAnswer(answersOf(row), knob, value, def);
  const ids = [...list(stage.doc["rules"]).filter((id)               => typeof id === "string"), setupId], used = usedIds(slice);
  if (!used.includes(behaviourId)) used.push(behaviourId);
  const sliced = sliceDoc(bundled, used); if (!isObj(sliced)) return { mode: "missing" };
  const bag = copyBag(files);
  bag[stage.path] = { ...stage.doc, rules: ids }; bag[`setups/${setupId}.json`] = next; bag["catalogue/slice.json"] = sliced;
  return { mode: "wrote", bag, slice: sliceOf(bundled, used) };
}
export function resetStageRule(files     , stageId        , behaviourId        , knob        )            {
  const stage = stageAt(files, stageId); if (stage === null) return { mode: "missing" };
  const have = held(files, stage.doc, behaviourId); if (have === null) return { mode: "wrote", bag: files                       , slice: "" };
  const answers = isObj(have.doc["answers"]) ? have.doc["answers"] : {}, bag = copyBag(files);
  bag[have.path] = { ...have.doc, answers: resetAnswer(answers, knob) };
  return { mode: "wrote", bag, slice: "" };
}
export const sourceOf = (files     , stageId        , behaviourId        )          => ruleOf(ruleBag(files), stageId, behaviourId);
