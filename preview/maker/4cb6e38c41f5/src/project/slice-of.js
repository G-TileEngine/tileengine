const DROP = new Set(["sources", "variants", "used_by", "conflicts", "needs_reverify", "default_source", "item_cites", "item_sources"]);

function copy(v         )          {
  if (Array.isArray(v)) return v.map(copy);
  if (typeof v !== "object" || v === null) return v;
  const out                          = {};
  for (const key of Object.keys(v)) { if (!DROP.has(key)) out[key] = copy((v                           )[key]); }
  return out;
}

                                                                                                                                                                                 

/** Pure slice object: catalogue order, ids only, dropped info keys removed. */
export function sliceDoc(catalogue              , ids                   )                          {
  const want = new Set(ids);
  const behaviours = catalogue.behaviours.filter((b) => want.has(String(b["id"]))).map(copy);
  const doc                          = { kind: "catalogue-slice", formatVersion: 1, schema_version: catalogue.schema_version, catalogue_rev: catalogue.catalogue_rev, gates: catalogue.gates, behaviours };
  return doc;
}

/** `JSON.stringify(sliceDoc(...), null, 2) + "\\n"`. */
export function sliceOf(catalogue              , ids                   )         {
  return `${JSON.stringify(sliceDoc(catalogue, ids), null, 2)}\n`;
}
