                                                   
                                                                                       
import { isInt, isObj, isStr } from "./guard.js";
export const SESSION_FORMAT                               = 1;
const note = (code        , message        )         => ({ code, message });
const whole = (n         )              => typeof n === "number" && Number.isInteger(n) && n >= 0;
const no = (code                                                                                , needsMigration         , detail         ) => detail === undefined ? { ok: false         , code, needsMigration } : { ok: false         , code, detail, needsMigration };
                                                   
                                                                                                                                
export function sessionVersion(doc         )                { return isObj(doc) && isInt(doc["formatVersion"]) ? doc["formatVersion"] : null; }
export function sessionSave(header            , from        , to        , party              )              { return { kind: "session-save", formatVersion: SESSION_FORMAT, header, from, to, party }; }
function readParty(v         )                                {
  if (!isObj(v) || !isStr(v["side"]) || !Array.isArray(v["members"])) return no("invalidValue", false, "party");
  const seen = new Set        (), members                                   = [];
  for (const m of v["members"]) { const id = isObj(m) ? m["unitId"] : undefined, hp = isObj(m) ? m["hp"] : undefined; if (!isStr(id) || typeof hp !== "number" || !Number.isInteger(hp) || hp < 1 || seen.has(id)) return no("invalidValue", false, "members"); seen.add(id); members.push({ unitId: id, hp }); }
  if (members.length < 1) return no("invalidValue", false, "members");
  const b = v["bar"]; if (b === null) return { side: v["side"], members, bar: null };
  if (!isObj(b) || !whole(b["xp"]) || !whole(b["level"]) || !whole(b["banked"]) || !(b["offer"] === null || (Array.isArray(b["offer"]) && b["offer"].every((a) => typeof a === "string"))) || !Array.isArray(b["abilities"]) || !b["abilities"].every((a) => typeof a === "string")) return no("invalidValue", false, "bar");
  const offer = b["offer"] === null ? null : b["offer"].filter((a)              => typeof a === "string"), abilities = b["abilities"].filter((a)              => typeof a === "string");
  return { side: v["side"], members, bar: { xp: b["xp"], level: b["level"], banked: b["banked"], offer, abilities } };
}
export function readSession(doc         , want                                                                                              )              {
  if (!isObj(doc) || doc["kind"] !== "session-save" || !isInt(doc["formatVersion"])) return no("invalidValue", false);
  if (doc["formatVersion"] > SESSION_FORMAT) return no("saveFormatNewer", false);
  if (doc["formatVersion"] < SESSION_FORMAT) return no("saveFormatOlder", true);
  const header = doc["header"], hash = isObj(header) ? header["projectHash"] : undefined, engine = isObj(header) ? header["engineVersion"] : undefined, projectId = isObj(header) ? header["projectId"] : undefined, savedAt = isObj(header) ? header["savedAt"] : undefined;
  if (!isStr(hash) || !isStr(engine) || !isStr(projectId) || !isStr(savedAt) || !isStr(doc["from"]) || !isStr(doc["to"])) return no("invalidValue", false);
  if (projectId !== want.projectId) return no("invalidValue", false, "projectId");
  const party = readParty(doc["party"]); if ("ok" in party) return party;
  const notes           = []; if (hash !== want.projectHash) notes.push(note("saveProjectMismatch", "saveProjectMismatch")); if (engine !== want.engineVersion) notes.push(note("saveEngineMismatch", "saveEngineMismatch"));
  return { ok: true, save: { kind: "session-save", formatVersion: 1, header: { projectHash: hash, engineVersion: engine, projectId, savedAt }, from: doc["from"], to: doc["to"], party }, notes };
}
export function settleSession(save             , stageIds                   , unitIds                   , start        )                                                                                                                         {
  const notes           = [], stages = new Set(stageIds), units = new Set(unitIds), members = save.party.members.filter((m) => units.has(m.unitId));
  if (!stages.has(save.to)) notes.push(note("saveRefDropped", save.to)); if (!stages.has(save.from)) notes.push(note("saveRefDropped", save.from));
  for (const m of save.party.members) if (!units.has(m.unitId)) notes.push(note("saveRefDropped", m.unitId));
  return { from: stages.has(save.from) ? save.from : null, to: stages.has(save.to) ? save.to : start, party: { side: save.party.side, members, bar: save.party.bar }, notes };
}
