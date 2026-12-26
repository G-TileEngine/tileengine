import { SAVE_MIGRATIONS, migrateSave,                 } from "../../src/sim/migrations/save/index.js";
import { SESSION_FORMAT, readSession, sessionSave, sessionVersion,                  } from "../../src/project/read/session.js";
                                                                                           
import { parseProject } from "./project-files.js";
import { commitWrites,                 } from "./store.js";
const isObj = (v         )                               => typeof v === "object" && v !== null && !Array.isArray(v);
export const slotOf = (id        )         => `tileengine/saves/${id}/autosave.json`;
export const keptLine = (why        )         => `The saved game can't be read (${why}). It is kept.`;
export async function readAutosave(store            , want                                                                                              , chains             = SAVE_MIGRATIONS)                              {
  const text = await store.read(slotOf(want.projectId)); if (text === null) return null;
  const parsed = parseProject({ "autosave.json": text }); if (!parsed.ok) return { ok: false, code: "invalidValue", needsMigration: false };
  const doc = parsed.files["autosave.json"]; const fv = isObj(doc) ? sessionVersion(doc) : null; if (!isObj(doc) || fv === null) return { ok: false, code: "invalidValue", needsMigration: false };
  if (fv < SESSION_FORMAT) { let migrated                                          ; try { migrated = migrateSave("session-save", doc, fv, SESSION_FORMAT, chains); } catch { return { ok: false, code: "saveMigrationFailed", needsMigration: true }; } if (migrated === null) return { ok: false, code: "saveFormatOlder", needsMigration: true }; const read = readSession(migrated, want); return !read.ok && read.detail !== "projectId" ? { ok: false, code: "saveMigrationFailed", needsMigration: true } : read; }
  return readSession(doc, want);
}
let queue                   = Promise.resolve();
const lane =    (job                  )             => { const run = queue.then(job); queue = run.catch(() => undefined); return run; };
async function writeOne(store            , header            , from        , to        , party              )                                                                                                                {
  const save = sessionSave(header, from, to, party), check = readSession(save, { projectId: header.projectId, projectHash: header.projectHash, engineVersion: header.engineVersion });
  if (!check.ok) return { ok: false, message: `Autosave skipped: this game can't be saved (${check.detail === undefined ? check.code : `${check.code} ${check.detail}`}).` };
  const got = await readAutosave(store, { projectId: header.projectId, projectHash: header.projectHash, engineVersion: header.engineVersion }); if (got !== null && !got.ok) return { ok: false, message: `Autosave skipped: ${keptLine(got.code)}` };
  const wrote = await commitWrites(store, `tileengine/saves/${header.projectId}`, [{ path: "autosave.json", text: JSON.stringify(save) }]);
  return wrote.ok ? { ok: true, save } : { ok: false, message: wrote.message };
}
export const writeAutosave                  = (store, header, from, to, party) => lane(() => writeOne(store, header, from, to, party));
