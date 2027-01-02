import { at } from "./blocks.js";
import { PALETTE, ramp } from "./palette.js";
import { bakeRecipe,                        } from "./recipe-bake.js";
import { RECIPE_DEFAULT_SEED,                 } from "./recipe-validate.js";
import { bayer4At } from "./shade-modes.js";
import { LINT_SEAM_DELTA_MAX, torusNoise,                     } from "./tile-seamless.js";
export const AUTOTILE_DITHER_WIDTH = 2, AUTOTILE_TILE_DEFAULT = 32, AUTOTILE_REF_TILE = 32, AUTOTILE_SKIRT_PX = 8, AUTOTILE_NOISE_AMP_PX = 2, AUTOTILE_NOISE_SCALE = 6;
export const AUTOTILE_ATLAS_16_COLS = 4, AUTOTILE_ATLAS_16_ROWS = 4, AUTOTILE_ATLAS_47_COLS = 8, AUTOTILE_ATLAS_47_ROWS = 6;
export const AUTOTILE_DEFAULTS = { seed: RECIPE_DEFAULT_SEED, ditherWidth: AUTOTILE_DITHER_WIDTH, bevel: 0, overhang: 0, tile: AUTOTILE_TILE_DEFAULT }         ;
const D = AUTOTILE_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, HALF = 0.5, BAYER_LEVELS = 16, BAYER_HALF = 0.5, SEED_MAX = 4294967295, FAR = 1e6;
const N = 1, E = 2, S = 4, W = 8, B_NE = 2, B_E = 4, B_SE = 8, B_S = 16, B_SW = 32, B_W = 64, B_NW = 128;
const REF_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*@[1-9][0-9]*$/;
export const BLOB47_MASKS                    = Array.from({ length: 256 }, (_, m) => m).filter((m) => canonicalBlobMask(m) === m);
                                    
                                       
                                                                                                                                                                                                                                                                                                                                                                      
                                                                                                                                                                 
                                                                                                                                                                                                                                                                            
                                                                                               
                                                                                                                                                                                                                                                                                                                                                
const fail = (reason        )             => ({ ok: false, code: "recipeInvalid", reason });
const isObj = (v         )                               => typeof v === "object" && v !== null && !Array.isArray(v);
export function canonicalBlobMask(mask        )         {
  let m = mask;
  if ((mask & (N | B_E)) !== (N | B_E)) {
    m &= ~B_NE;
  }
  if ((mask & (B_S | B_E)) !== (B_S | B_E)) {
    m &= ~B_SE;
  }
  if ((mask & (B_S | B_W)) !== (B_S | B_W)) {
    m &= ~B_SW;
  }
  if ((mask & (N | B_W)) !== (N | B_W)) {
    m &= ~B_NW;
  }
  return m;
}
const scalePx = (v        , tile        )         => (v * tile) / AUTOTILE_REF_TILE;
const lattice = (i        , period        )         => (i === period ? ZERO : i);
function coverage(mask        , x        , y        , sx        , sy        , period        , tile        , masks               , seed        , bevel        )         {
  const skirt = scalePx(AUTOTILE_SKIRT_PX, tile), edge = tile - ONE;
  const n = (torusNoise(sx, sy, period, period, seed, { scale: AUTOTILE_NOISE_SCALE }) - HALF) * 2 * scalePx(AUTOTILE_NOISE_AMP_PX, tile);
  const sBit = masks === 47 ? B_S : S, wBit = masks === 47 ? B_W : W, eBit = masks === 47 ? B_E : E;
  const openN = (mask & N) === ZERO, openE = (mask & eBit) === ZERO, openS = (mask & sBit) === ZERO, openW = (mask & wBit) === ZERO;
  let d = FAR;
  if (openN) {
    d = Math.min(d, y - skirt + n);
  }
  if (openS) {
    d = Math.min(d, edge - y - skirt + n);
  }
  if (openW) {
    d = Math.min(d, x - skirt + n);
  }
  if (openE) {
    d = Math.min(d, edge - x - skirt + n);
  }
  const b = scalePx(bevel, tile), near = skirt + b, far = edge - skirt - b;
  const bevels                                                  = [[openN && openW, near - x, near - y], [openN && openE, x - far, near - y], [openS && openE, x - far, y - far], [openS && openW, near - x, y - far]];
  for (const [on, dx, dy] of bevels) {
    if (b > ZERO && on && dx > ZERO && dy > ZERO) {
      d = Math.min(d, b - Math.hypot(dx, dy) + n);
    }
  }
  const inners                                                  = [[(mask & (N | B_W)) === (N | B_W) && (mask & B_NW) === ZERO, ZERO, ZERO], [(mask & (N | B_E)) === (N | B_E) && (mask & B_NE) === ZERO, edge, ZERO], [(mask & (B_S | B_E)) === (B_S | B_E) && (mask & B_SE) === ZERO, edge, edge], [(mask & (B_S | B_W)) === (B_S | B_W) && (mask & B_SW) === ZERO, ZERO, edge]];
  for (const [on, cx, cy] of inners) {
    if (masks === 47 && on) {
      d = Math.min(d, Math.hypot(x - cx, y - cy) - skirt + n);
    }
  }
  return d;
}
function sampleWrap(src                                            , x        , y        )                    {
  const sx = ((x % src.w) + src.w) % src.w, sy = ((y % src.h) + src.h) % src.h, i = (sy * src.w + sx) * STRIDE;
  return [src.rgba[i] ?? ZERO, src.rgba[i + ONE] ?? ZERO, src.rgba[i + 2] ?? ZERO, src.rgba[i + 3] ?? ZERO];
}
const intIn = (v         , max        )          => Number.isInteger(v) && (v          ) >= ZERO && (v          ) <= max;
function checkedPaint(setting                         , recipes                 )                 {
  const masks = setting["masks"], tile = setting["tile"], ditherWidth = setting["ditherWidth"], bevel = setting["bevel"], overhang = setting["overhang"], seed = setting["seed"], trim = setting["trim"];
  if (masks !== 16 && masks !== 47) {
    return fail("masks must be 16 or 47");
  }
  if (tile !== 16 && tile !== 32) {
    return fail("tile must be 16 or 32");
  }
  for (const [name, value, max] of [["ditherWidth", ditherWidth, 4], ["bevel", bevel, 2], ["overhang", overhang, 4], ["seed", seed, SEED_MAX]]         ) {
    if (!intIn(value, max)) {
      return fail(name === "seed" ? "seed must be uint32" : name + " out of range");
    }
  }
  if (trim !== undefined && (typeof trim !== "string" || !Object.hasOwn(PALETTE.ramps, trim))) {
    return fail("unknown trim ramp");
  }
  return paint({ masks, tile, top: recipes.top, base: recipes.base, seed: seed          , ditherWidth: ditherWidth          , bevel: bevel          , overhang: overhang          , ...(recipes.topParams === undefined ? {} : { topParams: recipes.topParams }), ...(recipes.baseParams === undefined ? {} : { baseParams: recipes.baseParams }), ...(trim === undefined ? {} : { trim }) });
}
function recipeMatches(ref         , recipe         )          {
  if (typeof ref !== "string" || !REF_RE.test(ref) || !isObj(recipe)) {
    return false;
  }
  const cut = ref.lastIndexOf("@");
  return recipe["id"] === ref.slice(ZERO, cut) && recipe["version"] === Number(ref.slice(cut + ONE));
}
function paint(p       )                 {
  const topBake = bakeRecipe(p.top, p.topParams, p.seed, p.tile), baseBake = bakeRecipe(p.base, p.baseParams, p.seed, p.tile);
  if (!topBake.ok) {
    return topBake;
  }
  if (!baseBake.ok) {
    return baseBake;
  }
  const cols = p.masks === 16 ? AUTOTILE_ATLAS_16_COLS : AUTOTILE_ATLAS_47_COLS, rows = p.masks === 16 ? AUTOTILE_ATLAS_16_ROWS : AUTOTILE_ATLAS_47_ROWS;
  const tiles = p.masks === 16 ? Array.from({ length: 16 }, (_, i) => i) : [...BLOB47_MASKS];
  const table = p.masks === 16 ? Array.from({ length: 16 }, (_, i) => i) : Array.from({ length: 256 }, (_, m) => BLOB47_MASKS.indexOf(canonicalBlobMask(m)));
  const w = cols * p.tile, h = rows * p.tile, rgba = new Uint8Array(w * h * STRIDE), period = p.tile - ONE;
  const trimRgb = p.trim === undefined ? null : at(ramp(p.trim), Math.min(2, ramp(p.trim).length - ONE));
  const bandPx = scalePx(p.ditherWidth, p.tile), overPx = scalePx(p.overhang, p.tile);
  for (let slot = ZERO; slot < tiles.length; slot++) {
    const mask = at(tiles, slot), ox = (slot % cols) * p.tile, oy = Math.floor(slot / cols) * p.tile;
    for (let y = ZERO; y < p.tile; y++) {
      for (let x = ZERO; x < p.tile; x++) {
        const sx = lattice(x, period), sy = lattice(y, period);
        const d = coverage(mask, x, y, sx, sy, period, p.tile, p.masks, p.seed, p.bevel);
        let useTop = d >= ZERO;
        if (p.ditherWidth > ZERO && Math.abs(d) < bandPx) {
          const t = (d + bandPx) / (2 * bandPx);
          useTop = t > (bayer4At(sx, sy) + BAYER_HALF) / BAYER_LEVELS;
        }
        let px = useTop ? sampleWrap(topBake.baked, sx, sy) : sampleWrap(baseBake.baked, sx, sy);
        if (trimRgb !== null && overPx > ZERO && d < ZERO && d >= -overPx) {
          px = [trimRgb[ZERO] ?? ZERO, trimRgb[ONE] ?? ZERO, trimRgb[2] ?? ZERO, 255];
        }
        rgba.set(px, ((oy + y) * w + ox + x) * STRIDE);
      }
    }
  }
  return { ok: true, atlas: { masks: p.masks, tile: p.tile, cols, rows, w, h, rgba, table, tiles } };
}
export function bakeAutotile(options                 )                 {
  if (!isObj(options)) {
    return fail("autotile options must be an object");
  }
  return checkedPaint({ masks: options.masks, tile: options.tile ?? D.tile, ditherWidth: options.ditherWidth ?? D.ditherWidth, bevel: options.bevel ?? D.bevel, overhang: options.overhang ?? D.overhang, seed: options.seed ?? D.seed, trim: options.trim }, options);
}
export function bakeAutotileDoc(doc         , recipes                 )                 {
  if (!isObj(doc)) {
    return fail("art-autotile must be an object");
  }
  const keys = ["kind", "formatVersion", "id", "name", "masks", "tile", "atlas", "top", "base", "trim", "bevel", "overhang", "ditherWidth", "seed"];
  if (Object.keys(doc).some((k) => !keys.includes(k))) {
    return fail("unknown key");
  }
  if (doc["kind"] !== "art-autotile" || doc["formatVersion"] !== 1) {
    return fail("kind must be art-autotile formatVersion 1");
  }
  if (typeof doc["id"] !== "string" || doc["id"].length === ZERO || typeof doc["name"] !== "string" || doc["name"].length === ZERO) {
    return fail("id and name must be non-empty strings");
  }
  const atlas = doc["atlas"], cols = doc["masks"] === 16 ? AUTOTILE_ATLAS_16_COLS : AUTOTILE_ATLAS_47_COLS, rows = doc["masks"] === 16 ? AUTOTILE_ATLAS_16_ROWS : AUTOTILE_ATLAS_47_ROWS;
  if (!isObj(atlas) || Object.keys(atlas).some((k) => k !== "cols" && k !== "rows") || atlas["cols"] !== cols || atlas["rows"] !== rows) {
    return fail("atlas layout mismatch");
  }
  if (!isObj(recipes)) {
    return fail("recipes must be an object");
  }
  if (!recipeMatches(doc["top"], recipes.top) || !recipeMatches(doc["base"], recipes.base)) {
    return fail("top or base recipe does not match its ref");
  }
  return checkedPaint({ ...doc, ditherWidth: doc["ditherWidth"] ?? D.ditherWidth }, recipes);
}
export function autotileTile(atlas               , index        )                                             {
  const tile = atlas.tile, ox = (index % atlas.cols) * tile, oy = Math.floor(index / atlas.cols) * tile, rgba = new Uint8Array(tile * tile * STRIDE);
  for (let y = ZERO; y < tile; y++) {
    for (let x = ZERO; x < tile; x++) {
      const si = ((oy + y) * atlas.w + ox + x) * STRIDE;
      rgba.set(atlas.rgba.slice(si, si + STRIDE), (y * tile + x) * STRIDE);
    }
  }
  return { w: tile, h: tile, rgba };
}
const chan = (rgba                   , i        , k        )         => rgba[i * STRIDE + k] ?? ZERO;
/** Literal shared-border tileSeam: max per-channel difference between the touching edge lines of two neighbouring autotiles. */
export function autotileBorderSeam(a                                                   , b                                                   , side           )                 {
  const tile = a.w;
  let delta = ZERO;
  for (let i = ZERO; i < tile; i++) {
    for (let k = ZERO; k < STRIDE; k++) {
      const ai = side === "E" ? i * tile + (tile - ONE) : (tile - ONE) * tile + i;
      const bi = side === "E" ? i * tile : i;
      delta = Math.max(delta, Math.abs(chan(a.rgba, ai, k) - chan(b.rgba, bi, k)));
    }
  }
  return { id: "tileSeam", delta, limit: LINT_SEAM_DELTA_MAX, level: delta > LINT_SEAM_DELTA_MAX ? "fail" : "pass" };
}
