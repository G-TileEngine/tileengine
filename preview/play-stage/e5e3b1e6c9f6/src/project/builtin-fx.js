                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
const PREFIX = "builtin:effect/";
export function fxBehaviour(cat         )                  {
  if (!isObj(cat)) return undefined;
  return list(cat["behaviours"]).find((row)             => isObj(row) && row["id"] === "effect");
}
export function builtinFx(slice         , answer         )                                                            {
  if (typeof answer !== "string") return undefined;
  const id = answer.startsWith(PREFIX) ? answer.slice(PREFIX.length) : answer;
  const row = fxBehaviour(slice);
  if (row === undefined) return undefined;
  const preset = list(row["presets"]).find((item)              => isObj(item) && item["id"] === id);
  if (preset === undefined) return undefined;
  const values      = {};
  for (const knob of list(row["knobs"]))
    if (isObj(knob) && typeof knob["id"] === "string" && Object.hasOwn(knob, "default")) values[knob["id"]] = knob["default"];
  const over = preset["overrides"];
  if (isObj(over))
    for (const key of Object.keys(over)) values[key] = over[key];
  return { id, values };
}
