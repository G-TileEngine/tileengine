import raw from "./catalogue.json.js";
                                                           
function asCatalogue(value         )               {
  if (typeof value !== "object" || value === null || !("behaviours" in value) || !("catalogue_rev" in value)) throw new Error("maker: catalogue");
  return value                ;
}
export const BUNDLED               = asCatalogue(raw);
export function revCase(p        , b        )                             { return p === b ? "same" : p < b ? "older" : "newer"; }
