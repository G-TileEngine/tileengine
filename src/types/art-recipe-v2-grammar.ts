type Obj = Record<string, unknown>;
export type RecipeV2Fail = { readonly ok: false; readonly code: "recipeInvalid" | "recipeOverBudget"; readonly reason: string };
const ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
const SLOT_RE = /^[a-z][a-z0-9_]{0,23}$/, NAME_RE = /^[a-z][a-z0-9_-]{0,31}$/, SOCKET_RE = /^[a-z][A-Za-z0-9_]{0,31}$/;
const MAX_DIM = 256, MAX_OPS = 256, MAX_PARAMS = 16, MAX_SLOTS = 16, MAX_LAYERS = 16, MAX_SOCKETS = 32, MAX_NODES = 16, MAX_DEPTH = 4, MAX_SHIFT = 4, AT_LIMIT = 256;
export const RECIPE_MAX_FILE_BYTES = 65536, RECIPE_MAX_CLIP_BYTES = 262144, RECIPE_MAX_CLIPS = 16, RECIPE_MAX_CLIP_FRAMES = 64, RECIPE_ATLAS_MAX_SIDE = 1024, RECIPE_ATLAS_CACHE_MAX = 32;
export const DEFAULT_CLIP_HIT_STOP = "freeze" as const;
export const CLIP_OFFSET_DEFAULT: readonly [number, number] = Object.freeze([0, 0] as const);
export const RECIPE_CLIP_DEFAULTS = Object.freeze({ fps: 8, loop: true, hitStop: DEFAULT_CLIP_HIT_STOP, offset: CLIP_OFFSET_DEFAULT } as const);
export const CLIP_NAME_RE = /^[a-z][a-z0-9_]{0,31}$/;
/** CN-044: at most 16 ramp choices per vary.materials slot. */
export const VARY_MAX_MATERIAL_CHOICES = 16;
export const RECIPE_V2_RAMPS: Readonly<Record<string, number>> = { grass: 8, leaf: 9, bark: 5, dirt: 6, bank: 5, water: 7, roof_red: 7, roof_slate: 7, roof_wood: 7, wall: 6, timber: 5, glass: 5, door: 5, stone: 6, crate: 6, barrel: 6, fence: 6, iron: 4, glow: 3, steel: 7, leather: 4, plume: 4, team_blue: 5, team_red: 5, gold: 4, shirt_green: 5, shirt_red: 5, pants: 4, skin: 5, hair: 4, straw: 5, fl_pink: 1, fl_purple: 1, fl_white: 1, petal_pink: 3, petal_purple: 3, steel8: 8, chimney: 8, neon_cyan: 6, neon_magenta: 5, neon_amber: 5, neon_lime: 5, asphalt_night: 6, indigo_robe: 5, teal: 2 };
export const RECIPE_V2_BODY_BASES: readonly string[] = ["arbiter-v2b@1", "v2b-broad@1", "v2b-agile@1", "v2b-sidewalk@1"];
const BASE_TARGETS: readonly string[] = ["ground_pivot", "headTop", "head", "eyes", "chest", "torso", "hand_L", "hand_R", "shoulder_L", "shoulder_R", "back", "belt", "pelvis", "feet", "hair", "face", "arm_L", "arm_R", "legs"];
const BASE_IDS: readonly string[] = ["crate"];
const DOC_KEYS = new Set(["kind", "formatVersion", "id", "version", "name", "size", "foot", "k", "footprint", "params", "ops", "shadow", "materials", "layers", "bodyBase", "sockets", "finish", "tile", "vary", "clips"]);
const CLIP_KEYS = new Set(["size", "foot", "fps", "ms", "loop", "hitStop", "frames"]), CLIP_FRAME_KEYS = new Set(["ops", "params", "ms", "offset", "foot"]), CLIP_HIT_STOPS = new Set(["freeze", "step"]);
const COMMON = ["when", "layer", "role", "part"], PLACED = ["id", "at", "dx", "dy", "mirrorX"];
const EDGES = ["outline", "selout"];
const OP_KEYS: Readonly<Record<string, readonly string[]>> = { base: ["op", "id", ...COMMON], put: ["op", "points", "mat", "step", "shade", "tone", ...COMMON, ...PLACED, ...EDGES], rect: ["op", "x", "y", "w", "h", "mat", "shade", "tone", ...COMMON, ...PLACED, ...EDGES], ellipse: ["op", "cx", "cy", "rx", "ry", "mat", "shade", "tone", ...COMMON, ...PLACED, ...EDGES], stamp: ["op", "x", "y", "mat", "rows", "flip", "shift", ...COMMON, ...PLACED, ...EDGES], place: ["op", "x", "y", "rows", "legend", "keep", ...COMMON, ...PLACED, ...EDGES], shape: ["op", "mat", "tree", "bounds", "shade", "light", "tone", ...COMMON, ...PLACED, ...EDGES], carve: ["op", "mask", "target", ...COMMON, "id", "at", "dx", "dy"], };
const TONES = new Set(["dark", "shadow", "mid", "light", "rim"]);
const ROLES = new Set(["face", "head", "eyes", "weapon", "held", "cloak", "body", "hair", "legs", "roof", "wall", "trim"]);
const ANCHORS = new Set(["topLeft", "topCenter", "topRight", "centerLeft", "center", "centerRight", "bottomLeft", "bottomCenter", "bottomRight", "foot"]);
const TEXTURES = new Set(["shingle", "brick", "bark", "leafCluster"]);
const NODE_KEYS: Readonly<Record<string, readonly string[]>> = { circle: ["kind", "c", "r"], box: ["kind", "c", "half"], roundBox: ["kind", "c", "half", "r"], capsule: ["kind", "a", "b", "r", "rb"], poly: ["kind", "points"], triangle: ["kind", "a", "b", "c"], arc: ["kind", "c", "r", "thickness", "a0", "a1"], roofGable: ["kind", "x", "y", "w", "h", "overhang", "peak"], union: ["kind", "items"], intersect: ["kind", "items"], subtract: ["kind", "a", "b"], smin: ["kind", "items", "k"], };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isPair = (v: unknown, fn: (n: unknown) => boolean): boolean => Array.isArray(v) && v.length === 2 && fn(v[0]) && fn(v[1]);
const only = (o: Obj, allowed: readonly string[] | ReadonlySet<string>): boolean => {
  const set = allowed instanceof Set ? allowed : new Set(allowed);
  return Object.keys(o).every((k) => set.has(k));
};
const bad = (reason: string): RecipeV2Fail => ({ ok: false, code: "recipeInvalid", reason });
const over = (reason: string): RecipeV2Fail => ({ ok: false, code: "recipeOverBudget", reason });
const rampLen = (m: unknown): number => (typeof m === "string" && Object.hasOwn(RECIPE_V2_RAMPS, m) ? (RECIPE_V2_RAMPS[m] as number) : -1);
const goodStep = (len: number, s: unknown): boolean => isInt(s) && s >= 0 && s < len;
const pos = (v: unknown): boolean => isNum(v) && v > 0;
type Ctx = { slots: ReadonlySet<string>; layers: ReadonlySet<string>; sockets: ReadonlySet<string>; ids: ReadonlyMap<string, number>; params: ReadonlyMap<string, Obj>; base: boolean; w: number; h: number };
function matOf(m: unknown, c: Ctx, i: number): { len: number } | RecipeV2Fail {
  if (typeof m !== "string" || m.length === 0) return bad(`op[${i}] bad material`);
  if (m.startsWith("$")) return c.slots.has(m.slice(1)) ? { len: 9 } : bad(`unknown material "${m}"`);
  const len = rampLen(m);
  return len < 0 ? bad(`unknown ramp "${m}"`) : { len };
}
function shadeOf(s: unknown, len: number, i: number): RecipeV2Fail | null {
  if (!isObj(s) || typeof s["kind"] !== "string") return bad("shade must be object");
  const kind = s["kind"];
  const keys: Record<string, string[]> = { flat: ["kind", "step", "shade", "noise"], sphere: ["kind", "cx", "cy", "r", "noise"], lightShift: ["kind", "base", "delta", "noise"] };
  const own = Object.hasOwn(keys, kind) ? keys[kind] : undefined;
  if (own === undefined || !only(s, [...own, "texture", "dither"])) return bad("bad shade");
  if (s["texture"] !== undefined && (typeof s["texture"] !== "string" || !TEXTURES.has(s["texture"]))) return bad(`op[${i}] bad texture`);
  if (s["dither"] !== undefined && s["dither"] !== "bayer4") return bad(`op[${i}] bad dither`);
  const n = s["noise"];
  if (s["texture"] !== undefined && n !== undefined) return bad("texture conflicts with noise");
  if (n !== undefined && (!isObj(n) || !only(n, ["kind", "scale", "amp", "octaves", "salt"]) || (n["kind"] !== "vnoise" && n["kind"] !== "fbm") || !isNum(n["scale"]) || n["scale"] <= 0 || !isNum(n["amp"]) || (n["octaves"] !== undefined && (!isInt(n["octaves"]) || n["octaves"] < 1 || n["octaves"] > 8)) || (n["salt"] !== undefined && !isInt(n["salt"])))) return bad("bad noise");
  if (kind === "flat") {
    const hs = s["step"] !== undefined, hv = s["shade"] !== undefined;
    if (hs === hv) return bad("flat needs step or shade");
    if (hs && !goodStep(len, s["step"])) return bad("flat step out of range");
    return !hs && !(isNum(s["shade"]) && s["shade"] >= 0 && s["shade"] <= 1) ? bad("flat shade out of range") : null;
  }
  if (kind === "sphere") return (s["cx"] === undefined || isNum(s["cx"])) && (s["cy"] === undefined || isNum(s["cy"])) && (s["r"] === undefined || pos(s["r"])) ? null : bad("bad sphere shade");
  return isInt(s["base"]) && isInt(s["delta"]) ? null : bad("bad shade");
}
function treeOf(t: unknown, i: number, level = 1): [number, number] | RecipeV2Fail {
  if (level > MAX_DEPTH) return over("sdf depth exceeded 4");
  if (!isObj(t) || typeof t["kind"] !== "string") return bad(`op[${i}] bad sdf node`);
  const k = t["kind"];
  const keys = Object.hasOwn(NODE_KEYS, k) ? NODE_KEYS[k] : undefined;
  if (keys === undefined) return bad(`op[${i}] unknown sdf kind "${k}"`);
  if (!only(t, keys)) return bad(`op[${i}] unknown key`);
  const pt = (v: unknown): boolean => isPair(v, isNum);
  let kids: unknown[] = [];
  if (k === "circle" && !(pt(t["c"]) && pos(t["r"]))) return bad(`op[${i}] bad circle`);
  if (k === "box" && !(pt(t["c"]) && isPair(t["half"], pos))) return bad(`op[${i}] bad box`);
  if (k === "roundBox" && !(pt(t["c"]) && isPair(t["half"], pos) && isNum(t["r"]) && t["r"] >= 0)) return bad(`op[${i}] bad roundBox`);
  if (k === "capsule" && !(pt(t["a"]) && pt(t["b"]) && pos(t["r"]) && (t["rb"] === undefined || pos(t["rb"])))) return bad(`op[${i}] bad capsule`);
  if (k === "poly" && !(Array.isArray(t["points"]) && t["points"].length >= 3 && t["points"].length <= 32 && t["points"].every(pt))) return bad(`op[${i}] bad poly`);
  if (k === "triangle" && !(pt(t["a"]) && pt(t["b"]) && pt(t["c"]))) return bad(`op[${i}] bad triangle`);
  if (k === "arc" && !(pt(t["c"]) && pos(t["r"]) && pos(t["thickness"]) && isNum(t["a0"]) && isNum(t["a1"]))) return bad(`op[${i}] bad arc`);
  if (k === "roofGable" && !(isNum(t["x"]) && isNum(t["y"]) && pos(t["w"]) && pos(t["h"]) && (t["overhang"] === undefined || (isNum(t["overhang"]) && t["overhang"] >= 0)) && (t["peak"] === undefined || (isNum(t["peak"]) && t["peak"] >= 0 && t["peak"] <= 1)))) return bad(`op[${i}] bad roofGable`);
  if (k === "union" || k === "intersect" || k === "smin") {
    if (!Array.isArray(t["items"]) || t["items"].length < 2 || t["items"].length > 8) return bad(`op[${i}] bad ${k} items`);
    if (k === "smin" && !pos(t["k"])) return bad(`op[${i}] bad smin k`);
    kids = t["items"];
  }
  if (k === "subtract") {
    kids = [t["a"], t["b"]];
  }
  let nodes = 1, depth = 1;
  for (const kid of kids) {
    const r = treeOf(kid, i, level + 1);
    if (!Array.isArray(r)) return r;
    nodes += r[0];
    depth = Math.max(depth, r[1] + 1);
  }
  return [nodes, depth];
}
function treeCheck(t: unknown, i: number): RecipeV2Fail | null {
  const r = treeOf(t, i);
  if (!Array.isArray(r)) return r;
  if (r[0] > MAX_NODES) return over("sdf nodes exceeded 16");
  return r[1] > MAX_DEPTH ? over("sdf depth exceeded 4") : null;
}
function targetOf(name: unknown, i: number, c: Ctx): RecipeV2Fail | null {
  if (typeof name !== "string") return bad(`op[${i}] bad at`);
  const at = c.ids.get(name);
  if (at !== undefined && at >= i) return bad("anchorForwardRef");
  if (name === "canvas" || at !== undefined || c.sockets.has(name) || (c.base && BASE_TARGETS.includes(name))) return null;
  return bad(`unknown anchor target "${name}"`);
}
const offset = (v: unknown): boolean => v === undefined || (isInt(v) && v >= -AT_LIMIT && v <= AT_LIMIT);
function atOf(o: Obj, i: number, c: Ctx): RecipeV2Fail | null {
  const a = o["at"];
  if (a === undefined) return o["dx"] !== undefined || o["dy"] !== undefined ? bad("dx/dy must be inside at") : null;
  if (typeof a === "string") return !offset(o["dx"]) || !offset(o["dy"]) ? bad(`op[${i}] bad at`) : targetOf(a, i, c);
  if (o["dx"] !== undefined || o["dy"] !== undefined) return bad("dx/dy must be inside at");
  if (!isObj(a) || !only(a, ["of", "anchor", "dx", "dy"]) || !offset(a["dx"]) || !offset(a["dy"])) return bad(`op[${i}] bad at`);
  if (a["anchor"] !== undefined && (typeof a["anchor"] !== "string" || !ANCHORS.has(a["anchor"]))) return bad(`op[${i}] unknown anchor "${String(a["anchor"])}"`);
  return targetOf(a["of"], i, c);
}
function mirrorOf(o: Obj, i: number, c: Ctx): RecipeV2Fail | null {
  const m = o["mirrorX"];
  if (m === undefined || m === false) return null;
  if (o["flip"] === true) return bad("mirrorX conflicts with flip");
  if (typeof m === "boolean") return null;
  if (!isObj(m) || !only(m, ["axis"]) || typeof m["axis"] !== "string") return bad(`op[${i}] bad mirrorX`);
  const axis = m["axis"];
  if (axis === "foot" || axis === "canvas") return null;
  const at = c.ids.get(axis);
  if (at === undefined) return bad(`unknown anchor target "${axis}"`);
  return at >= i ? bad("anchorForwardRef") : null;
}
function opOf(raw: unknown, i: number, c: Ctx): RecipeV2Fail | null {
  if (!isObj(raw) || typeof raw["op"] !== "string") return bad(`op[${i}] invalid`);
  const op = raw["op"], keys = Object.hasOwn(OP_KEYS, op) ? OP_KEYS[op] : undefined;
  if (op === "part") return bad(`op[${i}] part is not an op`);
  if (keys === undefined) return bad(`op[${i}] unknown op "${op}"`);
  if (!only(raw, keys)) return bad(`op[${i}] unknown key`);
  for (const key of EDGES) {
    if (raw[key] !== undefined && typeof raw[key] !== "boolean") return bad(`op[${i}] bad ${key}`);
  }
  const w = raw["when"];
  if (w !== undefined && (!isObj(w) || !only(w, ["param", "gte", "lte", "eq"]) || typeof w["param"] !== "string" || !c.params.has(w["param"]) || (w["gte"] !== undefined && !isNum(w["gte"])) || (w["lte"] !== undefined && !isNum(w["lte"])) || (w["eq"] !== undefined && typeof w["eq"] !== "string" && typeof w["eq"] !== "number" && typeof w["eq"] !== "boolean"))) return bad(`op[${i}] bad when`);
  if (raw["layer"] !== undefined && (typeof raw["layer"] !== "string" || !c.layers.has(raw["layer"]))) return bad(`op[${i}] unknown layer "${String(raw["layer"])}"`);
  if (raw["role"] !== undefined && (typeof raw["role"] !== "string" || !ROLES.has(raw["role"]))) return bad(`op[${i}] unknown role "${String(raw["role"])}"`);
  if (raw["part"] !== undefined && (typeof raw["part"] !== "string" || !NAME_RE.test(raw["part"]))) return bad(`op[${i}] bad part`);
  if (raw["tone"] !== undefined && (typeof raw["tone"] !== "string" || !TONES.has(raw["tone"]))) return bad(`op[${i}] unknown tone "${String(raw["tone"])}"`);
  if (op === "base") {
    if (i !== 0) return bad("base only allowed at ops[0]");
    return typeof raw["id"] === "string" && BASE_IDS.includes(raw["id"]) ? null : bad(`unknown base "${String(raw["id"])}"`);
  }
  const anchored = raw["at"] !== undefined;
  const e1 = atOf(raw, i, c) ?? mirrorOf(raw, i, c);
  if (e1 !== null) return e1;
  const tone = raw["tone"] !== undefined;
  if (op === "carve") {
    const m = raw["mask"];
    if (!isObj(m)) return bad(`op[${i}] bad carve mask`);
    if (m["kind"] === "rect" && (!only(m, ["kind", "x", "y", "w", "h"]) || !isInt(m["x"]) || !isInt(m["y"]) || !isInt(m["w"]) || !isInt(m["h"]) || m["w"] < 1 || m["h"] < 1)) return bad(`op[${i}] bad carve mask`);
    if (m["kind"] === "ellipse" && (!only(m, ["kind", "cx", "cy", "rx", "ry"]) || !isNum(m["cx"]) || !isNum(m["cy"]) || !pos(m["rx"]) || !pos(m["ry"]))) return bad(`op[${i}] bad carve mask`);
    if (m["kind"] === "shape") {
      if (!only(m, ["kind", "tree"])) return bad(`op[${i}] bad carve mask`);
      const te = treeCheck(m["tree"], i);
      if (te !== null) return te;
    }
    if (m["kind"] !== "rect" && m["kind"] !== "ellipse" && m["kind"] !== "shape") return bad(`op[${i}] bad carve mask`);
    return raw["target"] !== undefined && (typeof raw["target"] !== "string" || !c.layers.has(raw["target"])) ? bad(`op[${i}] unknown layer "${String(raw["target"])}"`) : null;
  }
  const placedInt = (v: unknown): boolean => (anchored ? v === undefined || isInt(v) : isInt(v));
  if (op === "place") {
    if (!placedInt(raw["x"]) || !placedInt(raw["y"]) || !Array.isArray(raw["rows"]) || raw["rows"].length === 0 || !raw["rows"].every((r) => typeof r === "string") || !isObj(raw["legend"])) return bad(`op[${i}] bad place`);
    if (raw["keep"] !== undefined) {
      if (!Array.isArray(raw["keep"])) return bad(`op[${i}] bad place keep`);
      for (const m of raw["keep"]) {
        const km = matOf(m, c, i);
        if ("ok" in km) return km;
      }
    }
    for (const [k, v] of Object.entries(raw["legend"])) {
      if (k.length !== 1 || Object.hasOwn(Object.prototype, k) || !isObj(v) || !only(v, ["mat", "step"])) return bad(`op[${i}] bad legend "${k}"`);
      const lm = matOf(v["mat"], c, i);
      if ("ok" in lm) return lm;
      if (!goodStep(lm.len, v["step"])) return bad(`op[${i}] bad legend "${k}"`);
    }
    for (const r of raw["rows"] as string[]) {
      for (const ch of r) {
        if (ch !== "." && ch !== " " && !Object.hasOwn(raw["legend"], ch)) return bad(`op[${i}] unknown legend "${ch}"`);
      }
    }
    return null;
  }
  const mo = matOf(raw["mat"], c, i);
  if ("ok" in mo) return mo;
  const len = mo.len;
  if (op === "put") {
    if (!Array.isArray(raw["points"]) || !raw["points"].every((p) => isPair(p, isInt))) return bad(`op[${i}] bad put`);
    if ((raw["step"] !== undefined && !goodStep(len, raw["step"])) || (raw["shade"] !== undefined && (!isNum(raw["shade"]) || raw["shade"] < 0 || raw["shade"] > 1))) return bad(`op[${i}] bad put value`);
    return (tone ? 1 : 0) + (raw["step"] !== undefined ? 1 : 0) + (raw["shade"] !== undefined ? 1 : 0) > 1 ? bad("tone conflicts with step/shade") : null;
  }
  if (op === "rect" || op === "ellipse") {
    const placed = anchored ? (v: unknown): boolean => v === undefined || isInt(v) : isInt;
    const shaped = op === "rect" ? placed(raw["x"]) && placed(raw["y"]) && isInt(raw["w"]) && isInt(raw["h"]) && raw["w"] >= 1 && raw["h"] >= 1 : (anchored ? (v: unknown): boolean => v === undefined || isNum(v) : isNum)(raw["cx"]) && (anchored ? (v: unknown): boolean => v === undefined || isNum(v) : isNum)(raw["cy"]) && pos(raw["rx"]) && pos(raw["ry"]);
    if (!shaped) return bad(`op[${i}] bad ${op}`);
    if (tone) {
      const s = raw["shade"];
      return isObj(s) && s["kind"] === "flat" && s["step"] === undefined && s["shade"] === undefined && only(s, ["kind", "noise", "texture", "dither"]) ? shadeNoiseOnly(s, i) : bad("tone conflicts with step/shade");
    }
    return shadeOf(raw["shade"], len, i);
  }
  if (op === "shape") {
    const te = treeCheck(raw["tree"], i);
    if (te !== null) return te;
    const b = raw["bounds"];
    if (b !== undefined && (!Array.isArray(b) || b.length !== 4 || !isInt(b[0]) || !isInt(b[1]) || !isInt(b[2]) || !isInt(b[3]) || b[2] < 1 || b[3] < 1)) return bad(`op[${i}] bad bounds`);
    const light = raw["light"];
    if (light !== undefined && light !== "none" && light !== "topLeft") return bad(`op[${i}] bad light`);
    if ((tone || raw["shade"] !== undefined) && light !== "none") return bad("light conflicts with shade/tone");
    return raw["shade"] !== undefined ? shadeOf(raw["shade"], len, i) : null;
  }
  if (!placedInt(raw["x"]) || !placedInt(raw["y"]) || !Array.isArray(raw["rows"]) || raw["rows"].length === 0 || !raw["rows"].every((r) => typeof r === "string") || (raw["flip"] !== undefined && typeof raw["flip"] !== "boolean") || (raw["shift"] !== undefined && !isInt(raw["shift"]))) return bad(`op[${i}] bad stamp`);
  for (const r of raw["rows"] as string[]) {
    for (const ch of r) {
      if (ch !== "." && ch !== " " && (ch < "0" || ch > "8" || !goodStep(len, Number(ch)))) return bad(`op[${i}] bad stamp pixel`);
    }
  }
  return null;
}
function shadeNoiseOnly(s: Obj, i: number): RecipeV2Fail | null {
  return shadeOf({ ...s, shade: 0.5 }, 9, i);
}
function paramsOf(raw: unknown, params: Map<string, Obj>): RecipeV2Fail | null {
  if (raw === undefined) return null;
  if (!isObj(raw)) return bad("params must be object");
  const keys = Object.keys(raw);
  if (keys.length > MAX_PARAMS) return over("too many params");
  for (const k of keys) {
    const p = raw[k];
    if (!isObj(p)) return bad(`param "${k}" must be object`);
    if (p["type"] === "ramp" && (!only(p, ["type", "default"]) || rampLen(p["default"]) < 0)) return bad(`param "${k}" bad ramp`);
    if (p["type"] === "bool" && (!only(p, ["type", "default"]) || typeof p["default"] !== "boolean")) return bad(`param "${k}" bad bool`);
    if (p["type"] === "int") {
      if (!only(p, ["type", "default", "min", "max"]) || !isInt(p["default"]) || (p["min"] !== undefined && !isInt(p["min"])) || (p["max"] !== undefined && !isInt(p["max"]))) return bad(`param "${k}" bad int`);
      if ((isInt(p["min"]) && isInt(p["max"]) && p["min"] > p["max"]) || (isInt(p["min"]) && p["default"] < p["min"]) || (isInt(p["max"]) && p["default"] > p["max"])) return bad(`param "${k}" int range`);
    }
    if (p["type"] !== "ramp" && p["type"] !== "int" && p["type"] !== "bool") return bad(`param "${k}" unknown type`);
    params.set(k, p);
  }
  return null;
}
function shadowOk(s: unknown): boolean {
  return Array.isArray(s) && s.every((e) => Array.isArray(e) && ((e[0] === "e" && e.length === 5 && e.slice(1).every(isNum) && (e[3] as number) > 0 && (e[4] as number) > 0) || (e[0] === "p" && e.length === 2 && Array.isArray(e[1]) && e[1].length >= 3 && e[1].every((pt) => isPair(pt, isNum)))));
}
export function checkRecipeV2(doc: Obj): RecipeV2Fail | null {
  if (!only(doc, DOC_KEYS)) return bad("unknown key");
  if (typeof doc["id"] !== "string" || !ID_RE.test(doc["id"]) || !isInt(doc["version"]) || doc["version"] < 1 || typeof doc["name"] !== "string" || doc["name"].length < 1 || doc["name"].length > 40) return bad("invalid header");
  const size = doc["size"];
  if (!isObj(size) || !only(size, ["w", "h"]) || !isInt(size["w"]) || !isInt(size["h"]) || size["w"] < 1 || size["h"] < 1) return bad("invalid size");
  if (size["w"] > MAX_DIM || size["h"] > MAX_DIM) return over("size exceeds 256");
  const w = size["w"], h = size["h"];
  if ((doc["foot"] !== undefined && !isPair(doc["foot"], isInt)) || (doc["k"] !== undefined && (!isNum(doc["k"]) || doc["k"] <= 0)) || (doc["footprint"] !== undefined && !isPair(doc["footprint"], (n) => isInt(n) && n >= 1))) return bad("invalid metrics");
  if (doc["shadow"] !== undefined && doc["shadow"] !== "auto" && !shadowOk(doc["shadow"])) return bad("invalid shadow");
  const params = new Map<string, Obj>();
  const pe = paramsOf(doc["params"], params);
  if (pe !== null) return pe;
  const slots = new Set<string>();
  if (doc["materials"] !== undefined) {
    const m = doc["materials"];
    if (!isObj(m)) return bad("materials must be object");
    if (Object.keys(m).length > MAX_SLOTS) return over("materials exceeds 16");
    for (const [k, v] of Object.entries(m)) {
      if (!SLOT_RE.test(k)) return bad(`bad material slot "${k}"`);
      if (rampLen(v) < 0) return bad(`unknown ramp "${String(v)}"`);
      slots.add(k);
    }
  }
  const layers = new Set<string>();
  if (doc["layers"] !== undefined) {
    const ls = doc["layers"];
    if (!Array.isArray(ls)) return bad("layers must be array");
    if (ls.length > MAX_LAYERS) return over("layers exceeds 16");
    for (const l of ls) {
      if (!isObj(l) || !only(l, ["id", "name", "visible", "locked"]) || typeof l["id"] !== "string" || !NAME_RE.test(l["id"]) || (l["name"] !== undefined && (typeof l["name"] !== "string" || l["name"].length < 1 || l["name"].length > 40)) || (l["visible"] !== undefined && typeof l["visible"] !== "boolean") || (l["locked"] !== undefined && typeof l["locked"] !== "boolean")) return bad("bad layer");
      if (layers.has(l["id"])) return bad(`duplicate layer id "${l["id"]}"`);
      layers.add(l["id"]);
    }
  }
  const bb = doc["bodyBase"];
  if (bb !== undefined && (typeof bb !== "string" || !RECIPE_V2_BODY_BASES.includes(bb))) return bad(`unknown bodyBase "${String(bb)}"`);
  const sockets = new Set<string>();
  if (doc["sockets"] !== undefined) {
    const so = doc["sockets"];
    if (!isObj(so)) return bad("sockets must be object");
    if (Object.keys(so).length > MAX_SOCKETS) return over("sockets exceeds 32");
    for (const [k, v] of Object.entries(so)) {
      if (!SOCKET_RE.test(k) || !isPair(v, isInt) || !Array.isArray(v)) return bad(`bad socket "${k}"`);
      const x = v[0] as number, y = v[1] as number;
      if (x < 0 || y < 0 || x > w - 1 || y > h - 1) return bad(`bad socket "${k}"`);
      sockets.add(k);
    }
  }
  const fe = doc["finish"];
  if (fe !== undefined) {
    if (!isObj(fe) || !only(fe, ["selout", "ao", "dither", "outline", "holes"])) return bad("bad finish");
    const ao = fe["ao"];
    if ((fe["selout"] !== undefined && typeof fe["selout"] !== "boolean") || (ao !== undefined && (!isObj(ao) || !only(ao, ["radius"]) || (ao["radius"] !== undefined && ao["radius"] !== 1 && ao["radius"] !== 2))) || (fe["dither"] !== undefined && fe["dither"] !== "none" && fe["dither"] !== "bayer4") || (fe["outline"] !== undefined && fe["outline"] !== "tinted" && fe["outline"] !== "ink" && fe["outline"] !== "none")) return bad("bad finish");
    if (fe["holes"] !== undefined && fe["holes"] !== "fill" && fe["holes"] !== "open") return bad("bad finish holes");
  }
  const ti = doc["tile"];
  if (ti !== undefined && (!isObj(ti) || !only(ti, ["seamless", "variants"]) || (ti["seamless"] !== undefined && typeof ti["seamless"] !== "boolean") || (ti["variants"] !== undefined && (!isInt(ti["variants"]) || ti["variants"] < 1 || ti["variants"] > 4)))) return bad("bad tile");
  const va = doc["vary"];
  if (va !== undefined) {
    if (!isObj(va) || !only(va, ["params", "shift", "materials"]) || (va["shift"] !== undefined && (!isInt(va["shift"]) || va["shift"] < 0 || va["shift"] > MAX_SHIFT))) return bad("bad vary");
    if (va["materials"] !== undefined) {
      const vm = va["materials"];
      if (!isObj(vm)) return bad("bad vary");
      const keys = Object.keys(vm);
      if (keys.length > MAX_SLOTS) return over("vary materials exceeds 16");
      for (const sk of keys) {
        const choices = vm[sk];
        if (!slots.has(sk) || !Array.isArray(choices) || choices.length === 0) return bad(`bad vary material "${sk}"`);
        if (choices.length > VARY_MAX_MATERIAL_CHOICES) return over(`vary material "${sk}" exceeds 16`);
        for (const c of choices) {
          if (typeof c !== "string" || !Object.hasOwn(RECIPE_V2_RAMPS, c)) return bad(`bad vary material "${sk}"`);
        }
      }
    }
    if (va["params"] !== undefined) {
      const vp = va["params"];
      if (!isObj(vp)) return bad("bad vary");
      if (Object.keys(vp).length > MAX_PARAMS) return over("vary params exceeds 16");
      for (const [k, r] of Object.entries(vp)) {
        const p = params.get(k);
        if (p === undefined || p["type"] !== "int" || !isPair(r, isInt) || !Array.isArray(r)) return bad(`bad vary param "${k}"`);
        const lo = r[0] as number, hi = r[1] as number;
        if (lo > hi || (isInt(p["min"]) && lo < p["min"]) || (isInt(p["max"]) && hi > p["max"])) return bad(`bad vary param "${k}"`);
      }
    }
  }
  const ops = doc["ops"];
  if (!Array.isArray(ops) || ops.length === 0) return bad("ops must be non-empty array");
  if (ops.length > MAX_OPS) return over("too many ops");
  const ids = new Map<string, number>();
  for (let i = 0; i < ops.length; i++) {
    const o: unknown = ops[i];
    if (isObj(o) && o["op"] !== "base" && o["id"] !== undefined) {
      if (typeof o["id"] !== "string" || !NAME_RE.test(o["id"])) return bad(`op[${i}] bad id`);
      if (ids.has(o["id"])) return bad(`duplicate op id "${o["id"]}"`);
      ids.set(o["id"], i);
    }
  }
  const c: Ctx = { slots, layers, sockets, ids, params, base: bb !== undefined, w, h };
  for (let i = 0; i < ops.length; i++) {
    const oe = opOf(ops[i], i, c);
    if (oe !== null) return oe;
  }
  if (doc["clips"] !== undefined) {
    const ce = checkClips(doc["clips"], { slots, layers, sockets, params, base: bb !== undefined, w, h });
    if (ce !== null) return ce;
  }
  const hasClips = Object.hasOwn(doc, "clips");
  const cap = hasClips ? RECIPE_MAX_CLIP_BYTES : RECIPE_MAX_FILE_BYTES;
  return new TextEncoder().encode(JSON.stringify(doc)).byteLength > cap ? over(hasClips ? "file exceeds 256 KiB" : "file exceeds 64 KiB") : null;
}
export function checkRecipeReadSize(bytes: number): RecipeV2Fail | null {
  if (!Number.isFinite(bytes) || bytes < 0) return bad("bad size");
  return bytes > RECIPE_MAX_CLIP_BYTES ? over("file exceeds 256 KiB") : null;
}
export function checkRecipeTextSize(text: string): RecipeV2Fail | null {
  return checkRecipeReadSize(new TextEncoder().encode(text).byteLength);
}
function checkClips(raw: unknown, base: Omit<Ctx, "ids">): RecipeV2Fail | null {
  if (!isObj(raw)) return bad("clips must be object");
  const names = Object.keys(raw);
  if (names.length > RECIPE_MAX_CLIPS) return over("clips exceeds 16");
  let total = 0;
  for (const name of names) {
    if (!CLIP_NAME_RE.test(name)) return bad(`bad clip name "${name}"`);
    const cl = raw[name];
    if (!isObj(cl) || !only(cl, CLIP_KEYS)) return bad(`clip "${name}" bad clip`);
    let cw = base.w, ch = base.h;
    if (cl["size"] !== undefined) {
      if (!isObj(cl["size"]) || !only(cl["size"], ["w", "h"]) || !isInt(cl["size"]["w"]) || !isInt(cl["size"]["h"]) || cl["size"]["w"] < 1 || cl["size"]["h"] < 1) return bad(`clip "${name}" bad size`);
      if (cl["size"]["w"] > MAX_DIM || cl["size"]["h"] > MAX_DIM) return over(`clip "${name}" size exceeds 256`);
      cw = cl["size"]["w"];
      ch = cl["size"]["h"];
    }
    if (cl["foot"] !== undefined && !isPair(cl["foot"], isInt)) return bad(`clip "${name}" bad clip`);
    if (cl["fps"] !== undefined && (!isNum(cl["fps"]) || cl["fps"] <= 0)) return bad(`clip "${name}" bad clip`);
    if (cl["loop"] !== undefined && typeof cl["loop"] !== "boolean") return bad(`clip "${name}" bad clip`);
    if (cl["hitStop"] !== undefined && (typeof cl["hitStop"] !== "string" || !CLIP_HIT_STOPS.has(cl["hitStop"]))) return bad(`clip "${name}" bad hitStop`);
    const frames = cl["frames"];
    if (!Array.isArray(frames) || frames.length === 0) return bad(`clip "${name}" frames must be non-empty array`);
    const cms = cl["ms"];
    if (cms !== undefined && !(isInt(cms) && cms >= 1) && !(Array.isArray(cms) && cms.length > 0 && cms.every((v) => isInt(v) && v >= 1))) return bad(`clip "${name}" bad clip`);
    total += frames.length;
    if (total > RECIPE_MAX_CLIP_FRAMES) return over("clip frames exceeds 64");
    for (let j = 0; j < frames.length; j++) {
      const fr = frames[j];
      if (!isObj(fr) || !only(fr, CLIP_FRAME_KEYS)) return bad(`clip "${name}" frame[${j}] bad frame`);
      if (fr["foot"] !== undefined && !isPair(fr["foot"], isInt)) return bad(`clip "${name}" frame[${j}] bad frame`);
      if (fr["ms"] !== undefined && (!isInt(fr["ms"]) || fr["ms"] < 1)) return bad(`clip "${name}" frame[${j}] bad ms`);
      if (fr["offset"] !== undefined && !isPair(fr["offset"], isInt)) return bad(`clip "${name}" frame[${j}] bad offset`);
      if (fr["params"] !== undefined) {
        if (!isObj(fr["params"])) return bad(`clip "${name}" frame[${j}] bad frame`);
        for (const [pk, pv] of Object.entries(fr["params"])) {
          if (!base.params.has(pk) || (typeof pv !== "string" && typeof pv !== "boolean" && !isNum(pv))) return bad(`clip "${name}" frame[${j}] bad frame`);
        }
      }
      if (fr["ops"] !== undefined) {
        const fOps = fr["ops"];
        if (!Array.isArray(fOps) || fOps.length === 0) return bad(`clip "${name}" frame[${j}] bad frame`);
        if (fOps.length > MAX_OPS) return over(`clip "${name}" frame[${j}] too many ops`);
        const fIds = new Map<string, number>();
        for (let k = 0; k < fOps.length; k++) {
          const fo: unknown = fOps[k];
          if (isObj(fo) && fo["op"] !== "base" && fo["id"] !== undefined) {
            if (typeof fo["id"] !== "string" || !NAME_RE.test(fo["id"])) return bad(`clip "${name}" frame[${j}] op[${k}] bad id`);
            if (fIds.has(fo["id"])) return bad(`clip "${name}" frame[${j}] duplicate op id "${fo["id"]}"`);
            fIds.set(fo["id"], k);
          }
        }
        const fc: Ctx = { ...base, ids: fIds, w: cw, h: ch };
        for (let k = 0; k < fOps.length; k++) {
          const oe = opOf(fOps[k], k, fc);
          if (oe !== null) return oe;
        }
      }
    }
  }
  return null;
}
