                                   
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v         )                     => (Array.isArray(v) ? v : []);
function rootOf(files                     )                                                                           {
  const root = files["project.json"]; if (!isObj(root) || !isObj(root["project"])) return null;
  const project = root["project"];
  return { root, project, gear: isObj(project["loadout"]) ? project["loadout"] : { roster: [], size: 1 } };
}
export function onTeam(files                     , unitId        )          {
  const got = rootOf(files); return got !== null && list(got.gear["roster"]).includes(unitId);
}
export function setTeam(files                     , unitId        , on         )                      {
  const got = rootOf(files); if (got === null) return files;
  const roster = list(got.gear["roster"]).filter((id)               => typeof id === "string" && id !== unitId);
  if (on) roster.push(unitId);
  const loadout = { ...got.gear, roster, size: Math.max(1, roster.length) };
  return { ...files, "project.json": { ...got.root, project: { ...got.project, loadout } } };
}
