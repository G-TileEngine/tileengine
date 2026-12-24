                                   
                                                                                
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
function talkKnob(slice     , id        )             {
  for (const b of list(slice["behaviours"])) if (isObj(b) && b["id"] === "talk") for (const knob of list(b["knobs"])) if (isObj(knob) && knob["id"] === id) return knob;
  return null;
}
export function talkLimit(slice     )                { const knob = talkKnob(slice, "line"); const max = knob?.["max_len"]; return typeof max === "number" && Number.isInteger(max) && max >= 0 ? max : null; }
export function talkKnobs(slice     )                     {
  const out            = [];
  for (const b of list(slice["behaviours"])) if (isObj(b) && b["id"] === "talk") for (const knob of list(b["knobs"])) {
    if (!isObj(knob) || typeof knob["id"] !== "string") continue;
    const reason = Object.hasOwn(knob, "no_default_reason") ? knob["no_default_reason"] : undefined;
    if (typeof reason === "string" && reason !== "") continue;
    if (knob["id"] === "line") { out.push({ id: "line", use: "user" }); continue; }
    if (Object.hasOwn(knob, "default")) out.push({ id: knob["id"], use: "default" });
  }
  return out;
}
export function fillTalk(skeleton     , id        , unitName        , rev        , line        , knobs                    )      {
  const next = structuredClone(skeleton)       , catalogue = isObj(next["catalogue"]) ? { ...next["catalogue"] } : {}, answers      = {};
  next["id"] = id; next["name"] = `${unitName} talk`; catalogue["rev"] = rev; next["catalogue"] = catalogue;
  for (const knob of knobs) answers[knob.id] = knob.use === "user" ? { source: "user", value: line } : { source: "default" };
  next["answers"] = answers; return next;
}
