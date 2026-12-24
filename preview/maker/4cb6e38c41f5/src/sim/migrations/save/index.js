                                                                                                     
                                                              
                                                                                        
export const SAVE_FORMAT = 1;
export const SAVE_MIGRATIONS             = Object.freeze({ save: Object.freeze({}), "match-save": Object.freeze({}), "session-save": Object.freeze({}) });
export function migrateSave(kind          , doc                                   , from        , to = SAVE_FORMAT, chains             = SAVE_MIGRATIONS)                                           {
  let cur = doc; const steps = chains[kind];
  for (let v = from; v < to; v += 1) {
    const step = steps[v]; if (step === undefined) return null;
    const next          = step(cur);
    if (typeof next !== "object" || next === null) throw new TypeError("migrateSave: a step must return an object");
    cur = next                                     ;
  }
  return cur;
}
