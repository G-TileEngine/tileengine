import { clamp, hash2 } from "./blocks.js";
                                        

/** Bayer 4x4 ordered dither and micro-texture shade modes (A1-1e, EA architecture section 4.5). Pure functions plus direct buffer passes. Recipe wiring waits for the v2 finish and texture fields (A2-1c). */
                                                                                                
                                                                                                           
                                                                       
                                    
                                                                   
                                                                                                              
                                                                                                          
/** The EA section 4.5 matrix. */
export const BAYER4                                 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
/** Named defaults (Law 12). Row and brick sizes are the EA section 4.5 values. shingleW 6 gives the half-tile stagger of 3. Bark streaks are 2-4 px long inside 6-px cells, end before the cell's last row, and skip a column whose left neighbour is a streak column, so streaks stay 1 px wide and broken. leafShare is the active share of 2x2 leaf cells. maxPixels is the recipe write cap. */
export const SHADE_MODE_DEFAULTS = {
  bayerN: 4, bayerLevels: 16, bayerHalf: 0.5, seed: 0, opIndex: 0, textureOpSalt: 101, noWrap: 0,
  shingleRowH: 3, shingleW: 6, brickRowH: 3, brickW: 5,
  barkCellH: 6, barkMinLen: 2, barkLenSpan: 3, barkColumnShare: 0.45, barkGapShare: 0.25, barkGapSalt: 1, barkLenSalt: 2, barkStartSalt: 3,
  leafCell: 2, leafShare: 0.6, maxPixels: 262144,
}         ;
const D = SHADE_MODE_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3, DOWN = -1, UP = 1;
const NO_ROW                    = [], NO_RGB                    = [];
const mod = (v        , n        )         => ((v % n) + n) % n;
function mixedSeed(o                            )         {
  return (o?.seed ?? D.seed) + (o?.opIndex ?? D.opIndex) * D.textureOpSalt;
}
const wrapAt = (v        , n        )         => (n > ZERO ? mod(v, n) : v);
/** Bayer value 0..15 at (x, y). Negative coordinates wrap like a tiled pattern. */
export function bayer4At(x        , y        )         {
  const row = BAYER4[mod(y, D.bayerN)] ?? NO_ROW;
  return row[mod(x, D.bayerN)] ?? ZERO;
}
/** Threshold (BAYER4 + 0.5) / 16 at (x, y), the EA section 4.5 cut. */
export const bayerThreshold = (x        , y        )         => (bayer4At(x, y) + D.bayerHalf) / D.bayerLevels;
/** Ramp step for continuous shade t (in ramp steps) at (x, y): s + 1 when frac(t) > threshold, clamped to 0..steps-1. */
export function bayerStep(t        , x        , y        , steps        )         {
  if (!Number.isFinite(t) || steps <= ZERO) {
    return ZERO;
  }
  const s = Math.floor(t), up = t - s > bayerThreshold(x, y) ? ONE : ZERO;
  return clamp(s + up, ZERO, steps - ONE);
}
function mortar(x        , y        , rowH        , cellW        )             {
  const row = Math.floor(y / rowH), shift = mod(row, 2) === ONE ? Math.floor(cellW / 2) : ZERO;
  return mod(y, rowH) === rowH - ONE || mod(x + shift, cellW) === ZERO ? DOWN : ZERO;
}
const barkColumn = (x        , seed        )          => hash2(x, ZERO, seed) < D.barkColumnShare;
function barkAt(x        , y        , seed        , wrapW        )             {
  const left = wrapW > ZERO && x === ZERO ? wrapW - ONE : x - ONE;
  if (!barkColumn(x, seed) || barkColumn(left, seed)) {
    return ZERO;
  }
  const cell = Math.floor(y / D.barkCellH), top = cell * D.barkCellH;
  if (hash2(x, cell, seed + D.barkGapSalt) < D.barkGapShare) {
    return ZERO;
  }
  const len = D.barkMinLen + Math.floor(hash2(x, cell, seed + D.barkLenSalt) * D.barkLenSpan);
  const start = top + Math.floor(hash2(x, cell, seed + D.barkStartSalt) * (D.barkCellH - len));
  return y >= start && y < start + len ? DOWN : ZERO;
}
function leafAt(x        , y        , seed        )             {
  if (hash2(Math.floor(x / D.leafCell), Math.floor(y / D.leafCell), seed) >= D.leafShare) {
    return ZERO;
  }
  const lx = mod(x, D.leafCell), ly = mod(y, D.leafCell);
  return lx === ZERO && ly === ZERO ? UP : lx === ONE && ly === ONE ? DOWN : ZERO;
}
/** Step offset in {-1, 0, +1} for one texture at (x, y), seeded by seed + opIndex * textureOpSalt. wrap evaluates on x mod wrap.w and y mod wrap.h. */
export function textureOffset(kind             , x        , y        , opts                 )             {
  const wrap = opts?.wrap, px = wrap === undefined ? x : wrapAt(x, wrap.w), py = wrap === undefined ? y : wrapAt(y, wrap.h), seed = mixedSeed(opts);
  if (kind === "shingle") {
    return mortar(px, py, D.shingleRowH, D.shingleW);
  }
  if (kind === "brick") {
    return mortar(px, py, D.brickRowH, D.brickW);
  }
  return kind === "bark" ? barkAt(px, py, seed, wrap?.w ?? D.noWrap) : leafAt(px, py, seed);
}
const usable = (px             )          => px.w > ZERO && px.h > ZERO && px.w * px.h <= D.maxPixels && px.rgba.length >= px.w * px.h * STRIDE;
                                                                        
function eachRampPixel(px             , ramp                , o                              , visit       )         {
  let changed = ZERO;
  if (!usable(px) || ramp.length === ZERO) {
    return changed;
  }
  const r = o?.rect, mask = o?.mask;
  const x0 = r === undefined ? ZERO : Math.max(ZERO, r.x), y0 = r === undefined ? ZERO : Math.max(ZERO, r.y);
  const x1 = r === undefined ? px.w : Math.min(px.w, r.x + r.w), y1 = r === undefined ? px.h : Math.min(px.h, r.y + r.h);
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const p = y * px.w + x, i = p * STRIDE;
      if ((px.rgba[i + ALPHA] ?? ZERO) === ZERO || (mask !== undefined && (mask[p] ?? ZERO) === ZERO)) {
        continue;
      }
      const step = ramp.findIndex((c) => c[0] === px.rgba[i] && c[1] === px.rgba[i + ONE] && c[2] === px.rgba[i + 2]);
      if (step >= ZERO && visit(x, y, i, step)) {
        changed++;
      }
    }
  }
  return changed;
}
function moveTo(rgba            , i        , ramp                , step        , next        )          {
  const c = ramp[next] ?? NO_RGB;
  if (next === step || c.length < 3) {
    return false;
  }
  rgba[i] = c[0] ?? ZERO;
  rgba[i + ONE] = c[1] ?? ZERO;
  rgba[i + 2] = c[2] ?? ZERO;
  return true;
}
/** Moves opaque pixels on the ramp by the texture's step offset, clamped to the ramp. Pixels off the ramp, clear pixels, and pixels outside rect or mask stay as they are. Returns the changed pixel count. */
export function applyTexture(px             , ramp                , kind             , opts                   )         {
  return eachRampPixel(px, ramp, opts, (x, y, i, step) => moveTo(px.rgba, i, ramp, step, clamp(step + textureOffset(kind, x, y, opts), ZERO, ramp.length - ONE)));
}
/** Bayer 4x4 dither on the ramp from a shade map of continuous ramp steps (one per pixel, row-major). Each opaque ramp pixel takes bayerStep of its shade. A shade map shorter than the canvas changes nothing. Returns the changed pixel count. */
export function applyBayerDither(px             , ramp                , shade                   , opts                   )         {
  if (shade.length < px.w * px.h) {
    return ZERO;
  }
  return eachRampPixel(px, ramp, opts, (x, y, i, step) => moveTo(px.rgba, i, ramp, step, bayerStep(shade[y * px.w + x] ?? step, x, y, ramp.length)));
}
