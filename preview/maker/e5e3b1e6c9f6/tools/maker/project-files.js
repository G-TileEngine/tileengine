                                                                    
                                                                                                                               
const isObj = (v         )                               => typeof v === "object" && v !== null && !Array.isArray(v);
export function parseProject(files                                  )                                                                   {
  const out                          = {};
  for (const [path, text] of Object.entries(files)) {
    if (!path.endsWith(".json")) { out[path] = text; continue; }
    try { const doc = JSON.parse(text)           ; if (!isObj(doc)) return { ok: false, error: "unreadable", path, message: `Can't open: ${path} is not a JSON object` }; out[path] = doc; }
    catch (e) { return { ok: false, error: "unreadable", path, message: `Can't open: ${path} ${e instanceof SyntaxError ? e.message : "invalid JSON"}` }; }
  }
  return { ok: true, files: out };
}

                                              
let heldFiles                                          = null, heldParsed                = null;
/** M1-1a parsed-project cache: a repaint reuses the parse while the files object is the same one. Every write hands the maker a new files object, which re-parses. Callers must not mutate a files object in place. */
export function cachedProject(files                                  )         {
  if (heldParsed !== null && heldFiles === files) {
    return heldParsed;
  }
  heldFiles = files;
  heldParsed = parseProject(files);
  return heldParsed;
}
