/** Roll 4 vary helpers (A2-1k, CN-038 section 6, DSK roll4-vary-rulings.md): Mulberry32 PRNG, bounded vary.params rolls, and deterministic bake-side vary.shift derivation. Zero imports, zero I/O. */
                                                                     
export const VARY_DEFAULTS = {
  zero: 0, one: 1, v2: 2, shiftDefault: 0, twoPow32: 4294967296,
  mulStep: 0x6d2b79f5, mulBit15: 15, mulBit7: 7, mulBit14: 14, mulOr: 61,
}         ;
export const NO_SHIFT            = { dx: VARY_DEFAULTS.zero, dy: VARY_DEFAULTS.zero };
const D = VARY_DEFAULTS;
const isObj = (v         )                               => typeof v === "object" && v !== null && !Array.isArray(v);
export function mulberry32(seed        )               {
  let a = seed >>> D.zero;
  return () => {
    a = (a + D.mulStep) >>> D.zero;
    let t = a;
    t = Math.imul(t ^ (t >>> D.mulBit15), t | D.one);
    t ^= t + Math.imul(t ^ (t >>> D.mulBit7), t | D.mulOr);
    return (t ^ (t >>> D.mulBit14)) >>> D.zero;
  };
}
/** CN-038 section 6 integer draw in [min, max] from a uint32 Mulberry32 output u. */
export const varyDraw = (u        , min        , max        )         => min + Math.floor((u / D.twoPow32) * (max - min + D.one));
/** Positive modulo wrap for seamless pattern coordinates. */
export const wrapCoord = (v        , span        )         => ((v % span) + span) % span;
function varyBlock(doc         )                                 {
  if (!isObj(doc) || doc["formatVersion"] !== D.v2 || !isObj(doc["vary"])) return null;
  return doc["vary"];
}
function sortedVaryParams(va                         )                                                 {
  const vp = va["params"];
  if (!isObj(vp)) return [];
  const out                                        = [];
  for (const k of Object.keys(vp).sort()) {
    const pair = vp[k];
    if (Array.isArray(pair) && typeof pair[D.zero] === "number" && typeof pair[D.one] === "number") {
      out.push([k, pair[D.zero], pair[D.one]]);
    }
  }
  return out;
}
/** Roll 4 per-slot params: starts Mulberry32 at slotSeed and overrides each vary.params key in sorted order. Returns a fresh copy; never mutates base. */
export function rollVaryParams(doc         , base                                                     , slotSeed        )                                            {
  const out                                            = { ...base }, va = varyBlock(doc);
  if (va === null) return out;
  const entries = sortedVaryParams(va);
  if (entries.length === D.zero) return out;
  const next = mulberry32(slotSeed);
  for (const [k, min, max] of entries) {
    out[k] = varyDraw(next(), min, max);
  }
  return out;
}
/** Bake-side vary.shift derivation (DSK roll4-vary-rulings.md section 1): starts Mulberry32 at seed, discards one draw per sorted vary.params key, then draws dx and dy in [-shift, shift]. Absent or 0 shift returns NO_SHIFT. */
export function deriveVaryShift(doc         , seed        )            {
  const va = varyBlock(doc);
  if (va === null) return NO_SHIFT;
  const raw = va["shift"], shift = typeof raw === "number" && Number.isInteger(raw) && raw > D.shiftDefault ? raw : D.shiftDefault;
  if (shift === D.shiftDefault) return NO_SHIFT;
  const next = mulberry32(seed), skip = sortedVaryParams(va).length;
  for (let i = D.zero; i < skip; i++) next();
  return { dx: varyDraw(next(), -shift, shift), dy: varyDraw(next(), -shift, shift) };
}

/** CN-044: named default when a v2 document has no materials object. */
export const NO_VARY_MATERIALS                                   = {};
function authoredMaterials(doc         )          {
  if (!isObj(doc) || !isObj(doc["materials"])) return NO_VARY_MATERIALS;
  return doc["materials"];
}
/** CN-044 vary.materials. Seed 0, or absent/empty vary.materials, returns doc.materials itself (same reference). Other seeds draw once per slot in sorted order after vary.params and vary.shift, and return a copy. Never mutates doc.materials. */
export function deriveVaryMaterials(doc         , seed        )          {
  const authored = authoredMaterials(doc);
  if (seed === D.zero) return authored;
  const va = varyBlock(doc);
  if (va === null || !isObj(va["materials"])) return authored;
  const vm = va["materials"];
  const keys = Object.keys(vm).sort();
  if (keys.length === D.zero) return authored;
  const next = mulberry32(seed);
  const skip = sortedVaryParams(va).length;
  for (let i = D.zero; i < skip; i++) next();
  const raw = va["shift"];
  if (typeof raw === "number" && Number.isInteger(raw) && raw > D.shiftDefault) {
    next();
    next();
  }
  const out                          = isObj(authored) ? { ...authored } : {};
  for (const sk of keys) {
    const choices = vm[sk];
    if (!Array.isArray(choices) || choices.length === D.zero) continue;
    const idx = varyDraw(next(), D.zero, choices.length - D.one);
    out[sk] = choices[idx];
  }
  return out;
}
