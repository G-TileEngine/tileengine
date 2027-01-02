import { BASES } from "./bases.js";
import { at, clamp, fbm, sphere, vnoise } from "./blocks.js";
import { PALETTE, ramp } from "./palette.js";
import { colourise,                                     } from "./sprite.js";
import { applyV2Op, mirrorOverEvals, mirrorShade, resolveV2Mats, v2ShadowAuto,              } from "./recipe-v2-ops.js";
import { autoShadow, mirrorAxis, mirrorOwned, placeAt, registerAnchors, resolveAt, shadowPivot, writtenBox,                 } from "./sockets.js";
import { finishV2, opEdgeMask, v2FinishWanted } from "./recipe-finish.js";
import { deriveVaryMaterials, deriveVaryShift, NO_SHIFT, NO_VARY_MATERIALS, wrapCoord,                } from "./recipe-vary.js";
import { RECIPE_DEFAULT_K, RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SALT, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, RECIPE_MAX_WRITES, validateArtRecipe,                                                                                                                 } from "./recipe-validate.js";
                                                                                    
                                                                                                                     
                                                                                                                                                                                                                                               
                                                                                         
export const RECIPE_BASE_TILE_32       = 32, RECIPE_BASE_TILE_48       = 48;
/** Optional inspect-only attribution sink (A1-1a): the rasteriser reports the canvas size once, then each op index and every in-canvas pixel write. Absent on the runtime path, so bakeRecipe allocates nothing extra. */
                                                                                                                                                     
const NO_SINK                              = undefined;
const NO_PARAMS                                           = {}, NO_SHADOW                    = [], ZERO_STEP = 0;
function paramOk(s                , v         )          {
  if (s.type === "ramp") return typeof v === "string" && Object.hasOwn(PALETTE.ramps, v);
  if (s.type === "bool") return typeof v === "boolean";
  return typeof v === "number" && Number.isInteger(v) && (s.min === undefined || v >= s.min) && (s.max === undefined || v <= s.max);
}
export function resolveParams(recipe           , raw                    )                                                                                                       {
  const schema = recipe.params === undefined ? NO_PARAMS : recipe.params;
  const resolved = Object.create(null)                                             , warnings                  = [];
  for (const k of raw === undefined ? [] : Object.keys(raw)) {
    if (Object.hasOwn(schema, k)) continue;
    warnings.push({ code: "recipeParamInvalid", param: k, reason: "unknown param" });
  }
  for (const k of Object.keys(schema).sort()) {
    const def = schema[k], got = raw !== undefined && Object.hasOwn(raw, k) ? raw[k] : undefined;
    if (def === undefined) continue;
    if (got !== undefined && !paramOk(def, got)) {
      warnings.push({ code: "recipeParamInvalid", param: k, reason: "param value invalid" });
    }
    resolved[k] = got !== undefined && paramOk(def, got) ? got : def.default;
  }
  return { resolved, warnings };
}
export const canonicalParams = (recipe           , raw                    )         => JSON.stringify(resolveParams(recipe, raw).resolved);
const whenPasses = (w                           , r                                                     )          => w === undefined || ((w.eq === undefined || r[w.param] === w.eq) && (w.gte === undefined || (typeof r[w.param] === "number" && (r[w.param]          ) >= w.gte)) && (w.lte === undefined || (typeof r[w.param] === "number" && (r[w.param]          ) <= w.lte)));
function shadeCell(sh                , mat        , x        , y        , nx        , ny        , seed        , shift            = NO_SHIFT, seamless = false, w = 0, h = 0)                            {
  const sx = shift.dx === 0 ? x : seamless ? wrapCoord(x + shift.dx, w) : x + shift.dx, sy = shift.dy === 0 ? y : seamless ? wrapCoord(y + shift.dy, h) : y + shift.dy;
  const n = sh.noise === undefined ? 0 : ((sh.noise.kind === "vnoise" ? vnoise(sx, sy, sh.noise.scale, seed + (sh.noise.salt === undefined ? RECIPE_DEFAULT_SALT : sh.noise.salt)) : fbm(sx, sy, sh.noise.scale, seed + (sh.noise.salt === undefined ? RECIPE_DEFAULT_SALT : sh.noise.salt), sh.noise.octaves === undefined ? RECIPE_DEFAULT_OCTAVES : sh.noise.octaves)) - 0.5) * 2 * sh.noise.amp;
  const top = ramp(mat).length - 1;
  if (sh.kind === "flat") return "step" in sh ? (n === 0 ? [clamp(sh.step, 0, top), 0] : [-1, clamp(sh.step / Math.max(top, 1) + n, 0, 1)]) : [-1, clamp(sh.shade + n, 0, 1)];
  if (sh.kind === "sphere") {
    const rad = sh.r === undefined ? 1 : sh.r;
    return [-1, clamp(sphere(clamp(sh.cx === undefined ? nx : (x - sh.cx) / rad, -1, 1), clamp(sh.cy === undefined ? ny : (y - sh.cy) / rad, -1, 1)) + n, 0, 1)];
  }
  return [clamp(Math.round(sh.base + (clamp(sphere(clamp(nx, -1, 1), clamp(ny, -1, 1)) + n, 0, 1) - 0.5) * 2 * sh.delta), 0, top), 0];
}
export function bakeRecipe(doc         , params                               , seed                    , tile        , sink                              = NO_SINK)             {
  if (typeof tile !== "number" || !Number.isInteger(tile) || tile < 1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };
  const checked = validateArtRecipe(doc);
  if (!checked.ok) return checked;
  seed = seed === undefined ? RECIPE_DEFAULT_SEED : seed;
  const recipe = checked.recipe, { resolved, warnings } = resolveParams(recipe, params), baseTile       = tile === RECIPE_BASE_TILE_48 ? RECIPE_BASE_TILE_48 : RECIPE_BASE_TILE_32;
  const first = recipe.ops[0], baseMake = first !== undefined && first.op === "base" && whenPasses(first.when, resolved) && Object.hasOwn(BASES, first.id) ? BASES[first.id] : undefined;
  const baseMade = baseMake === undefined ? null : baseMake(baseTile);
  const w = Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.w, baseMade === null ? 0 : baseMade.sprite.w)), h = Math.min(RECIPE_MAX_DIM, Math.max(recipe.size.h, baseMade === null ? 0 : baseMade.sprite.h)), n = w * h;
  const mat                    = Array.from({ length: n }, () => null), step = Array.from({ length: n }, () => -1), sh = Array.from({ length: n }, () => 0), nolin = Array.from({ length: n }, () => false);
  if (sink !== undefined) {
    sink.start(w, h);
  }
  let writes = 0, foot                            = recipe.foot === undefined ? [Math.floor(w / 2), h - 1] : recipe.foot;
  let curLayer                = null, k = recipe.k === undefined ? RECIPE_DEFAULT_K : recipe.k, shadow                    = recipe.shadow === undefined || v2ShadowAuto(recipe.shadow) ? NO_SHADOW : recipe.shadow;
  const v2 = (recipe.formatVersion          ) === 2, owner = new Int16Array(v2 ? n : ZERO_STEP).fill(-1);
  let curOp = ZERO_STEP;
  const ownLayer                    = v2 ? Array.from({ length: n }, () => null) : [], v2docBase = recipe                                      , v2s          = { writes: 0, evals: 0 };
  const authoredMats = typeof v2docBase["materials"] === "object" && v2docBase["materials"] !== null && !Array.isArray(v2docBase["materials"]) ? v2docBase["materials"] : NO_VARY_MATERIALS;
  const derivedMats = v2 ? deriveVaryMaterials(v2docBase, seed) : authoredMats;
  const v2doc = derivedMats !== authoredMats ? { ...v2docBase, materials: derivedMats } : v2docBase;
  const putPx = (x        , y        , m        , st        , s        )          => {
    if (x < 0 || y < 0 || x >= w || y >= h) return true;
    writes += 1;
    if (writes > RECIPE_MAX_WRITES) return false;
    const i = y * w + x;
    mat[i] = m;
    step[i] = st;
    sh[i] = s;
    nolin[i] = false;
    ownLayer[i] = curLayer;
    owner[i] = curOp;
    if (sink !== undefined) {
      sink.wrote(i);
    }
    return true;
  };
  const shift = v2 ? deriveVaryShift(v2doc, seed) : NO_SHIFT, seamless = v2 && typeof v2doc["tile"] === "object" && v2doc["tile"] !== null && (v2doc["tile"]                           )["seamless"] === true;
  const shadeAt = shift.dx !== 0 || shift.dy !== 0 ? (s                , m        , x        , y        , nx        , ny        , sd        )                            => shadeCell(s, m, x, y, nx, ny, sd, shift, seamless, w, h) : shadeCell;
  const book                    = v2 ? registerAnchors(v2doc, w, h, foot) : null;
  const applyOp = (rawOp             )                       => {
    let op = rawOp;
    let placed          = rawOp;
    if (v2) {
      const src = rawOp                                      ;
      const hiddenNow = typeof src["layer"] === "string" && Array.isArray(v2doc["layers"]) && v2doc["layers"].some((l) => typeof l === "object" && l !== null && (l                           )["id"] === src["layer"] && (l                           )["visible"] === false);
      if (src["at"] !== undefined && book !== null && !hiddenNow && whenPasses(rawOp.when, resolved)) {
        const hit = resolveAt(src, curOp, { ...book, foot });
        if (!hit.ok) return hit;
        placed = placeAt(src, hit.p);
      }
      v2s.writes = writes;
      curLayer = typeof src["layer"] === "string" ? src["layer"] : null;
      const r = applyV2Op(placed, v2doc, { w, h, mat, step, sh, nolin, sink, ownLayer, layer: curLayer, owner, op: curOp }, v2s, resolved, shadeAt, seed);
      if (r === "skip") return true;
      if (r !== "v1") {
        writes = v2s.writes;
        if (r !== null) {
          return r;
        }
        const m = mirrorNow(placed);
        writes = v2s.writes;
        return m === null ? true : m;
      }
      op = resolveV2Mats(placed, v2doc)               ;
    }
    if (!whenPasses(op.when, resolved)) return true;
    if (op.op === "base") {
      const make = Object.hasOwn(BASES, op.id) ? BASES[op.id] : undefined;
      if (make === undefined) return false;
      const made = baseMade === null ? make(baseTile) : baseMade, bs = made.sprite;
      foot = recipe.foot === undefined ? bs.foot : foot;
      k = recipe.k === undefined ? made.k : k;
      shadow = recipe.shadow === undefined ? made.shadow : shadow;
      for (let y = 0; y < bs.h; y++) {
        for (let x = 0; x < bs.w; x++) {
          const bi = y * bs.w + x, bm = at(bs.mat, bi);
          if (bm !== null && !putPx(x, y, bm, at(bs.step, bi), at(bs.sh, bi))) return false;
        }
      }
      return true;
    }
    if (op.op === "put") {
      const st = op.step !== undefined ? op.step : op.shade !== undefined ? -1 : ZERO_STEP, sv = op.shade !== undefined ? op.shade : 0;
      return op.points.every(([px, py]) => putPx(px, py, op.mat, st, sv)) ? mirrorNow(placed) : false;
    }
    if (op.op === "rect") {
      const ry0 = Math.max(op.y, 0), ry1 = Math.min(op.y + op.h, h), rx0 = Math.max(op.x, 0), rx1 = Math.min(op.x + op.w, w);
      for (let y = ry0; y < ry1; y++) {
        for (let x = rx0; x < rx1; x++) {
          const [st, sv] = shadeAt(op.shade, op.mat, x + 0.5, y + 0.5, ((x - op.x + 0.5) / op.w) * 2 - 1, ((y - op.y + 0.5) / op.h) * 2 - 1, seed);
          if (!putPx(x, y, op.mat, st, sv)) return false;
        }
      }
      return mirrorNow(placed);
    }
    if (op.op === "ellipse") {
      const ey0 = Math.max(Math.floor(op.cy - op.ry), 0), ey1 = Math.min(Math.ceil(op.cy + op.ry), h - 1), ex0 = Math.max(Math.floor(op.cx - op.rx), 0), ex1 = Math.min(Math.ceil(op.cx + op.rx), w - 1);
      for (let y = ey0; y <= ey1; y++) {
        for (let x = ex0; x <= ex1; x++) {
          const nx = (x + 0.5 - op.cx) / op.rx, ny = (y + 0.5 - op.cy) / op.ry;
          if (nx * nx + ny * ny > 1) continue;
          const [st, sv] = shadeAt(op.shade, op.mat, x + 0.5, y + 0.5, nx, ny, seed);
          if (!putPx(x, y, op.mat, st, sv)) return false;
        }
      }
      return mirrorNow(placed);
    }
    if (op.op === "stamp") {
      const top = ramp(op.mat).length - 1, shift = op.shift === undefined ? 0 : op.shift;
      for (let j = 0; j < op.rows.length; j++) {
        const row = op.flip === true ? [...at(op.rows, j)].reverse() : [...at(op.rows, j)];
        for (let i = 0; i < row.length; i++) {
          const ch = at(row, i);
          if (ch !== "." && ch !== " " && !putPx(op.x + i, op.y + j, op.mat, clamp(Number(ch) + shift, 0, top), 0)) return false;
        }
      }
      return mirrorNow(placed);
    }
    const keepSet = op.keep === undefined ? null : new Set(op.keep);
    for (let j = 0; j < op.rows.length; j++) {
      const row = at(op.rows, j);
      for (let i = 0; i < row.length; i++) {
        const ch = row.charAt(i), px = op.x + i, py = op.y + j;
        if (ch === "." || ch === " " || px < 0 || py < 0 || px >= w || py >= h) continue;
        const cur = at(mat, py * w + px), entry = Object.hasOwn(op.legend, ch) ? op.legend[ch] : undefined;
        if (entry === undefined || (keepSet !== null && (cur === null || !keepSet.has(cur)))) continue;
        if (!putPx(px, py, entry.mat, entry.step, 0)) return false;
      }
    }
    return mirrorNow(placed);
  };
  const mirrorNow = (placed         )                       => {
    if (!v2 || book === null || typeof placed !== "object" || placed === null) {
      return true;
    }
    const axis = mirrorAxis(placed                           , curOp, book, foot);
    if (!axis.ok) {
      return axis;
    }
    if (axis.a === null) {
      return true;
    }
    const budget = { writes };
    let over = false;
    const relight = (sx        , sy        , dx        , dy        )                                   => {
      const lit = mirrorShade(placed                           , v2doc, v2s, shadeAt, seed, sx, sy, dx, dy);
      over = over || mirrorOverEvals(lit);
      return lit;
    };
    const m = mirrorOwned({ w, h, mat, step, sh, nolin, ownLayer, owner, sink }, curOp, axis.a, relight, budget);
    writes = budget.writes;
    v2s.writes = writes;
    if (over) {
      return { ok: false, code: "recipeOverBudget", reason: "sdf evaluations exceeded 2097152" };
    }
    return m === null ? true : m;
  };
  for (let oi = 0; oi < recipe.ops.length; oi++) {
    if (sink !== undefined) {
      sink.beginOp(oi);
    }
    curOp = oi;
    const rawOp = at(recipe.ops, oi);
    const src = rawOp                                      ;
    const before = v2 && src["op"] === "carve" ? owner.slice() : null;
    const done = applyOp(rawOp);
    if (done !== true) return done === false ? { ok: false, code: "recipeOverBudget", reason: "pixel writes exceeded 262144" } : done;
    if (book !== null && typeof src["id"] === "string") {
      const hidden = typeof src["layer"] === "string" && Array.isArray(v2doc["layers"]) && v2doc["layers"].some((l) => typeof l === "object" && l !== null && (l                           )["id"] === src["layer"] && (l                           )["visible"] === false);
      const skipped = hidden || !whenPasses(rawOp.when, resolved);
      book.boxes.set(src["id"], skipped ? null : writtenBox(owner, before, oi, w, src["op"] === "carve"));
    }
  }
  const sprite         = { w, h, foot, mat, step, sh, nolin }, rgba = v2 && v2FinishWanted(v2doc, recipe.ops) ? finishV2(sprite, v2doc, recipe.ops, owner, seed, shift, seamless) : colourise(sprite, v2 ? opEdgeMask(recipe.ops, owner, "outline") : undefined);
  if (v2 && v2ShadowAuto(recipe.shadow) && book !== null) {
    shadow = autoShadow(mat, w, shadowPivot(book, foot));
  }
  return { ok: true, baked: { w, h, rgba, foot, k, shadow, warnings } };
}
