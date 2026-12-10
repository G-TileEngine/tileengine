/** A stored sprite shadow shape (project-format r43, CN-030): asset px from the resolved anchor (the foot), x right, y down. */
                                                                                                                                  
                                                                                            
export const SPRITE_KIND = "sprite";
const NO_SHADOW             = { shapes: [], bad: false };
const ELLIPSE_ARITY = 5;
const POLYGON_ARITY = 2;
const POLYGON_MIN_POINTS = 3;
const finite = (v         )              => typeof v === "number" && Number.isFinite(v);
const point = (p         )          => Array.isArray(p) && p.length === 2 && finite(p[0]) && finite(p[1]);
function valid(entry         )                       {
  if (!Array.isArray(entry)) {
    return false;
  }
  if (entry[0] === "e") {
    return entry.length === ELLIPSE_ARITY && entry.slice(1).every(finite) && (entry[3]          ) > 0 && (entry[4]          ) > 0;
  }
  return entry[0] === "p" && entry.length === POLYGON_ARITY && Array.isArray(entry[1]) && entry[1].length >= POLYGON_MIN_POINTS && entry[1].every(point);
}
/** The drawable shapes of an asset meta's `shadow`. `bad` is the `shadowInvalid` case: a skipped entry, a non-array value, or a non-empty list on a non-sprite. Absent, null and [] are no shadow and not bad. The value is never rewritten. */
export function readShadow(meta         )             {
  const raw = typeof meta === "object" && meta !== null ? (meta                           )["shadow"] : undefined;
  if (raw === undefined || raw === null) {
    return NO_SHADOW;
  }
  if (!Array.isArray(raw)) {
    return { shapes: [], bad: true };
  }
  if ((meta                           )["kind"] !== SPRITE_KIND) {
    return { shapes: [], bad: raw.length > 0 };
  }
  const shapes = raw.filter(valid);
  return { shapes, bad: shapes.length !== raw.length };
}
