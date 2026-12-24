                                            

                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
/** r47 (CN-033): the four stored lighting values. */
export const LIGHTING_VALUES = ["day", "morning", "evening", "night"]         ;
                                                            
/** Law 12: absent lighting at every level reads as "day", today's sunny look. */
export const LIGHTING_FALLBACK               = "day";
const isLighting = (v         )                    => typeof v === "string" && (LIGHTING_VALUES                     ).includes(v);
/** One level of the chain: the value if valid, null if absent or invalid. null, an unknown string or a wrong type warns lightingInvalid, and the stored value is never rewritten (Law 10). */
function level(doc     , path        , rows             )                      {
  if (!Object.hasOwn(doc, "lighting")) return null;
  const v = doc["lighting"];
  if (isLighting(v)) return v;
  rows.push({ code: "lightingInvalid", severity: "warning", path, detail: String(v) });
  return null;
}
/** A stage stored away from its id path is reported under stages/<id>.json. */
const stagePath = (id        )         => `stages/${id}.json`;
const settingsOf = (manifest         )      => {
  const root = isObj(manifest) ? manifest : {}, project = isObj(root["project"]) ? root["project"] : {};
  return isObj(project["settings"]) ? project["settings"] : {};
};
/** r47 warnings: project.settings.lighting and each stage's lighting, when present and not one of day, morning, evening, night. */
export function lightingRows(manifest     , stages                               , stageAt                                  )              {
  const rows              = [];
  level(settingsOf(manifest), "project.json#/project/settings/lighting", rows);
  for (const [id, stage] of Object.entries(stages)) level(stage, `${stageAt[id] ?? stagePath(id)}#/lighting`, rows);
  return rows;
}
/** The lighting a stage plays with: stage.lighting (if set and valid), else project.settings.lighting (if set and valid), else "day". Reads only; never writes. */
export function lightingOf(manifest         , stage         )               {
  const none              = [], own = isObj(stage) ? level(stage, "", none) : null;
  return own ?? level(settingsOf(manifest), "", none) ?? LIGHTING_FALLBACK;
}
