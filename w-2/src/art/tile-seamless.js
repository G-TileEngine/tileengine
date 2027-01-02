import { at, band, hash2 } from "./blocks.js";
import { PALETTE, ramp } from "./palette.js";
import { bakeRecipe,                                         } from "./recipe-bake.js";
import { RECIPE_DEFAULT_OCTAVES, RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM,                 } from "./recipe-validate.js";
import { deriveVaryShift, NO_SHIFT,                } from "./recipe-vary.js";
export const TILE_VARIANTS = 4, TILE_NOISE_SCALE = 6, TILE_TORUS_RADIUS = 1, TILE_HASH_SPAN = 4294967296, TILE_VARIANT_DEFAULT = 1, TILE_NOT_DECLARED = false, LINT_SEAM_DELTA_MAX = 0;
export const TILE_SEAMLESS_DEFAULTS = { seed: RECIPE_DEFAULT_SEED, variant: 0, scale: TILE_NOISE_SCALE, octaves: RECIPE_DEFAULT_OCTAVES, kind: "fbm", mat: "grass", cell: 0 }         ;
const D = TILE_SEAMLESS_DEFAULTS, ZERO = 0, ONE = 1, MIN_DIM = 1, STRIDE = 4, OPAQUE = 255, TAU = Math.PI * 2, OCTAVES_MAX = 8, HALF = 0.5;
const HASH_X = 374761393, HASH_Y = 668265263, HASH_Z = 1442695041, HASH_W = 2246822519, HASH_S = 3266489917, HASH_MIX = 1274126177;
                                                                                                                         
                                                                                                                                                                                                       
                                                                                                                                                                        
                                                                                                                           
                                                                  
                                                                                                                                                                                                                  
                                                                                                                                          
const fade = (t        )         => t * t * (3 - 2 * t);
const mix = (a        , b        , t        )         => a + (b - a) * t;
const wrapCoord = (v        , n        )         => ((v % n) + n) % n;
const dimsOk = (w        , h        )          => Number.isInteger(w) && Number.isInteger(h) && w >= MIN_DIM && h >= MIN_DIM && w <= RECIPE_MAX_DIM && h <= RECIPE_MAX_DIM;
function hash4(i        , j        , k        , l        , s        )         {
  const h = (Math.imul(i, HASH_X) + Math.imul(j, HASH_Y) + Math.imul(k, HASH_Z) + Math.imul(l, HASH_W) + Math.imul(s, HASH_S)) >>> ZERO;
  const m = Math.imul(h ^ (h >>> 13), HASH_MIX) >>> ZERO;
  return ((m ^ (m >>> 16)) >>> ZERO) / TILE_HASH_SPAN;
}
function vnoise4(x        , y        , z        , w        , s        )         {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), l = Math.floor(w);
  const fx = fade(x - i), fy = fade(y - j), fz = fade(z - k), fw = fade(w - l);
  let acc = ZERO;
  for (let dl = ZERO; dl <= ONE; dl++) {
    let az = ZERO;
    for (let dk = ZERO; dk <= ONE; dk++) {
      let ay = ZERO;
      for (let dj = ZERO; dj <= ONE; dj++) {
        ay = mix(ay, mix(hash4(i, j + dj, k + dk, l + dl, s), hash4(i + ONE, j + dj, k + dk, l + dl, s), fx), dj === ZERO ? ONE : fy);
      }
      az = mix(az, ay, dk === ZERO ? ONE : fz);
    }
    acc = mix(acc, az, dl === ZERO ? ONE : fw);
  }
  return acc;
}
function torusOpts(o                               )                                                                              {
  const kind = o?.kind ?? D.kind, scale = o?.scale ?? D.scale, octaves = o?.octaves ?? D.octaves;
  if ((kind !== "vnoise" && kind !== "fbm") || !Number.isFinite(scale) || scale <= ZERO || !Number.isInteger(octaves) || octaves < ONE || octaves > OCTAVES_MAX) {
    throw new RangeError("torus noise options invalid");
  }
  return { kind, scale, octaves };
}
export function torusNoise(x        , y        , w        , h        , seed        , options                    )         {
  if (!dimsOk(w, h)) {
    throw new RangeError("torus noise size must be integers 1..256");
  }
  const o = torusOpts(options), ax = (TAU * wrapCoord(x, w)) / w, ay = (TAU * wrapCoord(y, h)) / h;
  const u = Math.cos(ax) * TILE_TORUS_RADIUS, v = Math.sin(ax) * TILE_TORUS_RADIUS, s = Math.cos(ay) * TILE_TORUS_RADIUS, t = Math.sin(ay) * TILE_TORUS_RADIUS;
  const base = TILE_TORUS_RADIUS / o.scale;
  if (o.kind === "vnoise") {
    return vnoise4(u * w * base, v * w * base, s * h * base, t * h * base, seed);
  }
  let sum = ZERO, amp = ONE, tot = ZERO;
  for (let oct = ZERO; oct < o.octaves; oct++) {
    const f = base * 2 ** oct;
    sum += amp * vnoise4(u * w * f, v * w * f, s * h * f, t * h * f, seed + oct * 31);
    tot += amp;
    amp *= HALF;
  }
  return sum / tot;
}
/** Per-cell micro-variant: hash2(c, r, seed) recovered as its uint32, modulo the variant count (EA 5.4 writes "& 3", which is modulo 4). */
export function tileVariant(c        , r        , seed        , variants         )         {
  const count = variants ?? TILE_VARIANTS;
  if (!Number.isInteger(c) || !Number.isInteger(r) || !Number.isInteger(count) || count < ONE || count > TILE_VARIANTS) {
    throw new RangeError("tile variant needs integer cell and 1..4 variants");
  }
  const bits = Math.round(hash2(c, r, seed) * TILE_HASH_SPAN) >>> ZERO;
  return bits % count;
}
function checkTile(o                     )       {
  if (!dimsOk(o.w, o.h)) {
    throw new RangeError("seamless tile size must be integers 1..256");
  }
  const variant = o.variant ?? D.variant, seed = o.seed ?? D.seed;
  if (!Number.isInteger(variant) || variant < ZERO || variant >= TILE_VARIANTS || !Number.isInteger(seed)) {
    throw new RangeError("seamless tile variant must be 0..3 and seed an integer");
  }
  if (!Object.hasOwn(PALETTE.ramps, o.mat ?? D.mat)) {
    throw new RangeError("seamless tile material must be a palette ramp");
  }
}
export function bakeSeamlessTile(options                     )               {
  checkTile(options);
  torusOpts(options);
  const w = options.w, h = options.h, variant = options.variant ?? D.variant, seed = (options.seed ?? D.seed) + variant;
  const colours = ramp(options.mat ?? D.mat), own = { ...options };
  const sh = options.shift ?? NO_SHIFT;
  const sample = (x        , y        )                    => {
    const c = at(colours, band(torusNoise(x + sh.dx, y + sh.dy, w, h, seed, own), colours.length));
    return [c[ZERO], c[ONE], c[2], OPAQUE];
  };
  const rgba = new Uint8Array(w * h * STRIDE);
  for (let y = ZERO; y < h; y++) {
    for (let x = ZERO; x < w; x++) {
      rgba.set(sample(x, y), (y * w + x) * STRIDE);
    }
  }
  return { w, h, rgba, variant, seed, sample };
}
const tileFlags = (doc         )                                                            => {
  const t = typeof doc === "object" && doc !== null ? (doc                           )["tile"] : undefined;
  if (typeof t !== "object" || t === null) {
    return { seamless: false, variants: TILE_VARIANT_DEFAULT };
  }
  const rec = t                           ;
  return { seamless: rec["seamless"] === true, variants: typeof rec["variants"] === "number" ? rec["variants"] : TILE_VARIANT_DEFAULT };
};
function firstMat(recipe         )         {
  const ops = (recipe                           )["ops"];
  for (const op of Array.isArray(ops) ? ops : []) {
    const m = typeof op === "object" && op !== null ? (op                           )["mat"] : undefined;
    if (typeof m === "string" && Object.hasOwn(PALETTE.ramps, m)) {
      return m;
    }
  }
  const slots = (recipe                           )["materials"];
  if (typeof slots === "object" && slots !== null) {
    for (const v of Object.values(slots)) {
      if (typeof v === "string" && Object.hasOwn(PALETTE.ramps, v)) {
        return v;
      }
    }
  }
  return D.mat;
}
/** Recipe entry. Reads the filed v2 tile flags. Not seamless: the plain bakeRecipe result, byte-identical. Seamless: a torus tile of the recipe size, variant picked for the map cell. */
export function bakeRecipeSeamlessTile(doc         , params                               , seed                    , tile        , cell           )                     {
  const baked = bakeRecipe(doc, params, seed, tile);
  if (!baked.ok) {
    return baked;
  }
  const flags = tileFlags(doc), base = seed ?? RECIPE_DEFAULT_SEED;
  if (!flags.seamless) {
    return { ok: true, seamless: false, variant: ZERO, tile: null, baked };
  }
  const c = cell?.c ?? D.cell, r = cell?.r ?? D.cell, variant = tileVariant(c, r, base, flags.variants);
  const made = bakeSeamlessTile({ w: baked.baked.w, h: baked.baked.h, seed: base, variant, mat: firstMat(doc), shift: deriveVaryShift(doc, base) });
  return { ok: true, seamless: true, variant, tile: made, baked };
}
/** EA ruling A2-1g-R1: compare the stored column 0 and row 0 with samples one step past each edge, column w and row h, on the same source. Alpha is included. */
export function tileSeam(pixels                , seamless          )                 {
  const { w, h, rgba, sample } = pixels;
  if (!dimsOk(w, h) || rgba.length !== w * h * STRIDE) {
    throw new RangeError("tileSeam needs integers 1..256 and rgba length w * h * 4");
  }
  let delta = ZERO;
  const cmp = (x        , y        , next                   )       => {
    for (let k = ZERO; k < STRIDE; k++) {
      delta = Math.max(delta, Math.abs((rgba[(y * w + x) * STRIDE + k] ?? ZERO) - (next[k] ?? ZERO)));
    }
  };
  for (let y = ZERO; y < h; y++) {
    cmp(ZERO, y, sample(w, y));
  }
  for (let x = ZERO; x < w; x++) {
    cmp(x, ZERO, sample(x, h));
  }
  const level = (seamless ?? TILE_NOT_DECLARED) && delta > LINT_SEAM_DELTA_MAX ? "fail" : "pass";
  return { id: "tileSeam", delta, limit: LINT_SEAM_DELTA_MAX, level };
}
