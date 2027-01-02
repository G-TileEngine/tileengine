import { at, band, LIGHT } from "./blocks.js";
import { ramp } from "./palette.js";
import { countSdfLeaves, sdfBounds, sdfEval, SDF_LIMITS,             } from "./sdf.js";
import { RECIPE_MAX_WRITES,                                      } from "./recipe-validate.js";
/** The optional A1-1a attribution sink (same shape as the recipe-bake AttributionSink), typed here to avoid an import cycle. */
                                                                                                                                            
                                          
/** Grids the v2 rasteriser writes, shared with the v1 bake loop. */
                                                                                                                                                                                                                                                                                                                                       
                                                        
export const V2_DEFAULTS = { tone: "mid", light: "topLeft", gradStep: 0.5, flatShade: 0.5, autoStep: -1 }         ;
const TONE_T                                   = { dark: 0, shadow: 0.25, mid: 0.5, light: 0.75, rim: 1 };
const OVER_WRITES             = { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" };
const OVER_EVALS             = { ok: false, code: "recipeOverBudget", reason: "sdf evaluations exceeded 2097152" };
const ZERO = 0, ONE = 1, TWO = 2, NO_OWNER = -1;
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
/** "$slot" names a v2 material slot; any other name is a ramp. */
export function v2Material(m         , doc     )         {
  const slots = isObj(doc["materials"]) ? doc["materials"] : {}, r = typeof m === "string" && m.startsWith("$") ? slots[m.slice(ONE)] : m;
  return typeof r === "string" ? r : typeof m === "string" ? m : "";
}
const hiddenLayers = (doc     )                      => new Set((Array.isArray(doc["layers"]) ? doc["layers"] : []).filter((l) => isObj(l) && l["visible"] === false).map((l) => String((l       )["id"])));
const whenPasses = (w         , r                                                     )          => {
  if (!isObj(w) || typeof w["param"] !== "string") return true;
  const v = r[w["param"]];
  return (w["eq"] === undefined || v === w["eq"]) && (w["gte"] === undefined || (typeof v === "number" && v >= (w["gte"]          ))) && (w["lte"] === undefined || (typeof v === "number" && v <= (w["lte"]          )));
};
/** Evaluation box: explicit bounds, else the tree box rounded outward. Counted in full, even outside the canvas. */
function evalBox(op     )                                            {
  const b = op["bounds"];
  if (Array.isArray(b)) return [b[ZERO]          , b[ONE]          , b[TWO]          , b[3]          ];
  const t         = sdfBounds(op["tree"]);
  const x0 = Math.floor(t[ZERO]), y0 = Math.floor(t[ONE]);
  return [x0, y0, Math.ceil(t[TWO]) - x0, Math.ceil(t[3]) - y0];
}
function litStep(tree         , px        , py        , n        )         {
  const g = V2_DEFAULTS.gradStep;
  const gx = sdfEval(tree, px + g, py, false) - sdfEval(tree, px - g, py, false), gy = sdfEval(tree, px, py + g, false) - sdfEval(tree, px, py - g, false);
  const nz = Math.sqrt(Math.max(ZERO, ONE - gx * gx - gy * gy)), len = Math.sqrt(gx * gx + gy * gy + nz * nz);
  const t = len > ZERO ? V2_DEFAULTS.flatShade + V2_DEFAULTS.flatShade * (gx * at(LIGHT, ZERO) + gy * at(LIGHT, ONE) + nz * at(LIGHT, TWO)) / len : V2_DEFAULTS.flatShade;
  return band(t, n);
}
function paintOf(op     , mat        , tree         , px        , py        , box                                           , shadeAt         , seed        )                            {
  const n = ramp(mat).length;
  if (typeof op["tone"] === "string") return [band(TONE_T[op["tone"]] ?? V2_DEFAULTS.flatShade, n), ZERO];
  const s = op["shade"];
  if (isObj(s)) {
    const nx = ((px - box[ZERO]) / box[TWO]) * TWO - ONE, ny = ((py - box[ONE]) / box[3]) * TWO - ONE;
    return shadeAt(s                  , mat, px, py, nx, ny, seed);
  }
  if (op["light"] === "none") return [band(TONE_T[V2_DEFAULTS.tone] ?? V2_DEFAULTS.flatShade, n), ZERO];
  return [litStep(tree, px, py, n), ZERO];
}
                                                                                                                                                 
function rasterShape(op     , doc     , tg          , st         , shadeAt         , seed        )                    {
  const [bx, by, bw, bh] = evalBox(op), tree = op["tree"];
  st.evals += countSdfLeaves(tree) * bw * bh;
  if (st.evals > SDF_LIMITS.maxEvals) return OVER_EVALS;
  const mat = v2Material(op["mat"], doc);
  const y0 = Math.max(by, ZERO), y1 = Math.min(by + bh, tg.h), x0 = Math.max(bx, ZERO), x1 = Math.min(bx + bw, tg.w);
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const px = x + SDF_LIMITS.centre, py = y + SDF_LIMITS.centre;
      if (sdfEval(tree, px, py, false) > ZERO) continue;
      st.writes += ONE;
      if (st.writes > RECIPE_MAX_WRITES) return OVER_WRITES;
      const i = y * tg.w + x, [pst, psh] = paintOf(op, mat, tree, px, py, [bx, by, bw, bh], shadeAt, seed);
      tg.mat[i] = mat;
      tg.step[i] = pst;
      tg.sh[i] = psh;
      tg.nolin[i] = false;
      tg.ownLayer[i] = tg.layer;
      tg.owner[i] = tg.op;
      if (tg.sink !== undefined) {
        tg.sink.wrote(i);
      }
    }
  }
  return null;
}
                                                     
/** Carve mask box [x, y, w, h]: rect is its own box, ellipse is its extent rounded outward, shape uses the tree box. Counted in full, even outside the canvas. */
function maskBox(m     )      {
  if (m["kind"] === "rect") return [num(m["x"]), num(m["y"]), num(m["w"]), num(m["h"])];
  if (m["kind"] === "ellipse") {
    const cx = num(m["cx"]), cy = num(m["cy"]), rx = num(m["rx"]), ry = num(m["ry"]), x0 = Math.floor(cx - rx), y0 = Math.floor(cy - ry);
    return [x0, y0, Math.ceil(cx + rx) - x0 + ONE, Math.ceil(cy + ry) - y0 + ONE];
  }
  const t         = sdfBounds(m["tree"]), x0 = Math.floor(t[ZERO]), y0 = Math.floor(t[ONE]);
  return [x0, y0, Math.ceil(t[TWO]) - x0, Math.ceil(t[3]) - y0];
}
const num = (v         )         => v          ;
/** Hard mask test at the pixel centre (px, py): rect covers [x, x + w) x [y, y + h), ellipse the v1 ellipse test, shape distance <= 0. */
function maskHit(m     , px        , py        )          {
  if (m["kind"] === "rect") return px >= num(m["x"]) && px < num(m["x"]) + num(m["w"]) && py >= num(m["y"]) && py < num(m["y"]) + num(m["h"]);
  if (m["kind"] === "ellipse") {
    const nx = (px - num(m["cx"])) / num(m["rx"]), ny = (py - num(m["cy"])) / num(m["ry"]);
    return nx * nx + ny * ny <= ONE;
  }
  return sdfEval(m["tree"], px, py, false) <= ZERO;
}
/** Standalone carve (A2-1b): every painted pixel inside the mask becomes exactly a never-painted pixel (mat null, step -1, sh 0, nolin false) and the sink resets its opIndex to -1. With target, only pixels whose current owner op is on that layer are erased. */
function rasterCarve(op     , tg          , st         )                    {
  const m = op["mask"]       , [bx, by, bw, bh] = maskBox(m), target = typeof op["target"] === "string" ? op["target"] : null;
  st.evals += (m["kind"] === "shape" ? countSdfLeaves(m["tree"]) : ONE) * bw * bh;
  if (st.evals > SDF_LIMITS.maxEvals) return OVER_EVALS;
  const y0 = Math.max(by, ZERO), y1 = Math.min(by + bh, tg.h), x0 = Math.max(bx, ZERO), x1 = Math.min(bx + bw, tg.w);
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = y * tg.w + x;
      if (tg.mat[i] === null || tg.mat[i] === undefined || (target !== null && tg.ownLayer[i] !== target) || !maskHit(m, x + SDF_LIMITS.centre, y + SDF_LIMITS.centre)) continue;
      st.writes += ONE;
      if (st.writes > RECIPE_MAX_WRITES) return OVER_WRITES;
      tg.mat[i] = null;
      tg.step[i] = -ONE;
      tg.sh[i] = ZERO;
      tg.nolin[i] = false;
      tg.ownLayer[i] = null;
      tg.owner[i] = NO_OWNER;
      if (tg.sink !== undefined && tg.sink.cleared !== undefined) {
        tg.sink.cleared(i);
      }
    }
  }
  return null;
}
/** Runs one v2 op. Returns "v1" when the op is a v1 op kind that the v1 loop should rasterise (with its material resolved). */
export function applyV2Op(raw         , doc     , tg          , st         , resolved                                                     , shadeAt         , seed        )                                    {
  if (!isObj(raw)) return "skip";
  if (typeof raw["layer"] === "string" && hiddenLayers(doc).has(raw["layer"])) return "skip";
  if (!whenPasses(raw["when"], resolved)) return "skip";
  if (raw["op"] === "carve") return isObj(raw["mask"]) ? rasterCarve(raw, tg, st) : "skip";
  if (raw["op"] === "shape") return rasterShape(raw, doc, tg, st, shadeAt, seed);
  return "v1";
}
/** Copy of a v1-kind op with "$slot" materials resolved to ramp names. The input op is never changed. */
export function resolveV2Mats(raw         , doc     )          {
  if (!isObj(raw)) return raw;
  const out      = { ...raw };
  if (typeof out["mat"] === "string") {
    out["mat"] = v2Material(out["mat"], doc);
  }
  if (isObj(out["legend"])) {
    const lg      = {};
    for (const [k, v] of Object.entries(out["legend"])) {
      lg[k] = isObj(v) ? { ...v, mat: v2Material(v["mat"], doc) } : v;
    }
    out["legend"] = lg;
  }
  if (Array.isArray(out["keep"])) {
    out["keep"] = out["keep"].map((m) => v2Material(m, doc));
  }
  if (typeof out["tone"] === "string") {
    const ts = band(TONE_T[out["tone"]] ?? V2_DEFAULTS.flatShade, ramp(String(out["mat"])).length);
    if (out["op"] === "put" && out["step"] === undefined && out["shade"] === undefined) {
      out["step"] = ts;
    }
    if (out["op"] === "rect" || out["op"] === "ellipse") {
      out["shade"] = { kind: "flat", step: ts };
    }
  }
  return out;
}
export const v2ShadowAuto = (s         )          => s === "auto";
const GRAD_EVALS = 4;
/** Shade of a mirrored copy at destination (dx, dy), recomputed so the top-left light stays put (DSK 1.7). null = copy the source shade (tone, step, flat, stamp, place, light none). Sphere and lightShift use the source pixel's shape normal with nx flipped; SDF lighting uses the source gradient with gx flipped. Noise is sampled at the destination. */
export function mirrorShade(op     , doc     , st         , shadeAt         , seed        , sx        , sy        , dx        , dy        )                                   {
  const kind = op["op"], s = op["shade"];
  if (kind === "shape") {
    if (typeof op["tone"] === "string" || isObj(s) || op["light"] === "none") {
      if (!isObj(s) || typeof op["tone"] === "string" || s["kind"] === "flat") {
        return null;
      }
    }
    const [bx, by, bw, bh] = evalBox(op), mat = v2Material(op["mat"], doc), px = sx + SDF_LIMITS.centre, py = sy + SDF_LIMITS.centre;
    if (isObj(s)) {
      const nx = ONE - ((px - bx) / bw) * TWO, ny = ((py - by) / bh) * TWO - ONE, lit      = { ...s };
      if (s["kind"] === "sphere" && typeof s["cx"] === "number") {
        lit["cx"] = dx + SDF_LIMITS.centre + (px - s["cx"]);
      }
      return shadeAt(lit                  , mat, dx + SDF_LIMITS.centre, dy + SDF_LIMITS.centre, nx, ny, seed);
    }
    st.evals += GRAD_EVALS * countSdfLeaves(op["tree"]);
    if (st.evals > SDF_LIMITS.maxEvals) {
      return [OVER_EVALS_STEP, ZERO];
    }
    return [litStepMirrored(op["tree"], px, py, ramp(mat).length), ZERO];
  }
  if ((kind !== "rect" && kind !== "ellipse") || typeof op["tone"] === "string" || !isObj(s) || s["kind"] === "flat") {
    return null;
  }
  const px = sx + SDF_LIMITS.centre, py = sy + SDF_LIMITS.centre;
  const nx = kind === "rect" ? ONE - (((sx - num(op["x"])) + SDF_LIMITS.centre) / num(op["w"])) * TWO : -((px - num(op["cx"])) / num(op["rx"]));
  const ny = kind === "rect" ? (((sy - num(op["y"])) + SDF_LIMITS.centre) / num(op["h"])) * TWO - ONE : (py - num(op["cy"])) / num(op["ry"]);
  const lit      = { ...s };
  if (s["kind"] === "sphere" && typeof s["cx"] === "number") {
    lit["cx"] = dx + SDF_LIMITS.centre + (px - s["cx"]);
  }
  return shadeAt(lit                  , v2Material(op["mat"], doc), dx + SDF_LIMITS.centre, dy + SDF_LIMITS.centre, nx, ny, seed);
}
const OVER_EVALS_STEP = -2;
export const mirrorOverEvals = (v                                  )          => v !== null && v[ZERO] === OVER_EVALS_STEP;
function litStepMirrored(tree         , px        , py        , n        )         {
  const g = V2_DEFAULTS.gradStep;
  const gx = sdfEval(tree, px - g, py, false) - sdfEval(tree, px + g, py, false), gy = sdfEval(tree, px, py + g, false) - sdfEval(tree, px, py - g, false);
  const nz = Math.sqrt(Math.max(ZERO, ONE - gx * gx - gy * gy)), len = Math.sqrt(gx * gx + gy * gy + nz * nz);
  const t = len > ZERO ? V2_DEFAULTS.flatShade + V2_DEFAULTS.flatShade * (gx * at(LIGHT, ZERO) + gy * at(LIGHT, ONE) + nz * at(LIGHT, TWO)) / len : V2_DEFAULTS.flatShade;
  return band(t, n);
}
