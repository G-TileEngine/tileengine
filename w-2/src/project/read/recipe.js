                                            
import { TILE_SIZE_DEFAULT } from "./placed.js";
import { checkRecipeReadSize, checkRecipeTextSize, checkRecipeV2, RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_FILE_BYTES } from "../../types/art-recipe-v2-grammar.js";
export { checkRecipeReadSize, RECIPE_MAX_CLIP_BYTES, RECIPE_MAX_FILE_BYTES };
export const RECIPE_OVER_BUDGET_SENTINEL = "\u0000recipeOverBudget:256KiB";
export const RECIPE_OVER_BUDGET_FAIL                = Object.freeze({ ok: false, code: "recipeOverBudget", reason: "file exceeds 256 KiB" });
export const isRecipePreReadFail = (v         )                     => isObj(v) && v["ok"] === false && v["code"] === "recipeOverBudget" && typeof v["reason"] === "string";

                                   
export const RECIPE_ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
export const RECIPE_REF_RE = /^[a-z0-9][a-z0-9_-]{0,47}@[1-9][0-9]*$/;
export const RECIPE_FILE_RE = /^recipes\/([a-z0-9][a-z0-9_-]{0,47})@([1-9][0-9]*)\.json$/;
export const RECIPE_MAX_DIM = 256;
export const RECIPE_MAX_OPS = 256;
export const RECIPE_MAX_PARAMS = 16;
export const RECIPE_MAX_PROJECT = 256;
export const RECIPE_DEFAULT_SEED = 0;
/** DSK 18 Dec: objects[].recipe.seed is uint32, matching the §6.2 terrain seed. */
export const RECIPE_MIN_SEED = 0;
export const RECIPE_MAX_SEED = 4294967295;
                                                                                                                                                                    
                                                                                                             

const DOC_KEYS = new Set(["kind", "formatVersion", "id", "version", "name", "size", "foot", "k", "footprint", "params", "ops", "shadow"]);
const SIZE_KEYS = new Set(["w", "h"]);
const INT_PARAM_KEYS = new Set(["type", "default", "min", "max"]);
const SIMPLE_PARAM_KEYS = new Set(["type", "default"]);
const WHEN_KEYS = new Set(["param", "gte", "lte", "eq"]);
const NOISE_KEYS = new Set(["kind", "scale", "amp", "octaves", "salt"]);
const LEGEND_KEYS = new Set(["mat", "step"]);
const SHADE_KEYS                                                = {
  flat: new Set(["kind", "step", "shade", "noise"]),
  sphere: new Set(["kind", "cx", "cy", "r", "noise"]),
  lightShift: new Set(["kind", "base", "delta", "noise"]),
};
const OP_KEYS                                                = {
  base: new Set(["op", "id", "when"]),
  put: new Set(["op", "points", "mat", "step", "shade", "when"]),
  rect: new Set(["op", "x", "y", "w", "h", "mat", "shade", "when"]),
  ellipse: new Set(["op", "cx", "cy", "rx", "ry", "mat", "shade", "when"]),
  stamp: new Set(["op", "x", "y", "mat", "rows", "flip", "shift", "when"]),
  place: new Set(["op", "x", "y", "rows", "legend", "keep", "when"]),
};
const isObj = (v         )           => typeof v === "object" && v !== null && !Array.isArray(v);
const isInt = (v         )              => typeof v === "number" && Number.isInteger(v);
const isNum = (v         )              => typeof v === "number" && Number.isFinite(v);
const isPair = (v         , fn                         )          => Array.isArray(v) && v.length === 2 && fn(v[0]) && fn(v[1]);
const onlyKeys = (o     , allowed                     )          => Object.keys(o).every((k) => allowed.has(k));
const fail = (reason        , code                                       = "recipeInvalid", needsMigration          )                => (needsMigration ? { ok: false, code, reason, needsMigration } : { ok: false, code, reason });
const side = (v         )                => (isInt(v) && v >= 1 ? v : null);

/** True when ref contains path separators, parent traversal, or an absolute-path prefix. */
export function isUnsafeRef(ref        )          {
  return ref.includes("/") || ref.includes("\\") || ref.includes("..") || ref.startsWith("~") || /^[A-Za-z]:/.test(ref);
}

/** Strictly resolves a recipe ref "<id>@<version>" to "recipes/<id>@<version>.json", or null if malformed or unsafe. */
export function recipePathOf(ref         )                {
  if (typeof ref !== "string" || isUnsafeRef(ref) || !RECIPE_REF_RE.test(ref)) return null;
  return `recipes/${ref}.json`;
}

/** Bake tile from the project's tile size: map.tile (min(w, h)), else settings.tileSize, else TILE_SIZE_DEFAULT (16, r42 D1), the same chain nudge uses. */
export function resolveRecipeTile(map         , settings         )         {
  const tile = isObj(map) && isObj(map["tile"]) ? map["tile"] : {};
  const w = side(tile["w"]);
  const h = side(tile["h"]);
  if (w !== null && h !== null) return Math.min(w, h);
  const s = isObj(settings) ? side(settings["tileSize"]) : null;
  return s === null ? TILE_SIZE_DEFAULT : s;
}

function checkShade(s         )                {
  if (!isObj(s) || typeof s["kind"] !== "string") return "shade must be object";
  const sk = Object.hasOwn(SHADE_KEYS, s["kind"]) ? SHADE_KEYS[s["kind"]] : undefined;
  if (sk === undefined || !onlyKeys(s, sk)) return "bad shade";
  const n = s["noise"];
  if (n !== undefined && (!isObj(n) || !onlyKeys(n, NOISE_KEYS) || (n["kind"] !== "vnoise" && n["kind"] !== "fbm") || !isNum(n["scale"]) || n["scale"] <= 0 || !isNum(n["amp"]) || (n["octaves"] !== undefined && (!isInt(n["octaves"]) || n["octaves"] < 1 || n["octaves"] > 8)) || (n["salt"] !== undefined && !isInt(n["salt"])))) return "bad noise";
  if (s["kind"] === "flat") {
    const hs = s["step"] !== undefined;
    const hv = s["shade"] !== undefined;
    if (hs === hv) return "flat needs step or shade";
    return hs ? (isInt(s["step"]) && s["step"] >= 0 ? null : "bad flat step") : (isNum(s["shade"]) && s["shade"] >= 0 && s["shade"] <= 1 ? null : "bad flat shade");
  }
  if (s["kind"] === "sphere") return (s["cx"] === undefined || isNum(s["cx"])) && (s["cy"] === undefined || isNum(s["cy"])) && (s["r"] === undefined || (isNum(s["r"]) && s["r"] > 0)) ? null : "bad sphere";
  return s["kind"] === "lightShift" && isInt(s["base"]) && isInt(s["delta"]) ? null : "bad shade";
}

function checkOp(o         , i        , paramKeys                     )                {
  if (!isObj(o) || typeof o["op"] !== "string") return `op[${i}] invalid`;
  const ok = Object.hasOwn(OP_KEYS, o["op"]) ? OP_KEYS[o["op"]] : undefined;
  if (ok === undefined) return `op[${i}] unknown op`;
  if (!onlyKeys(o, ok)) return `op[${i}] unknown key`;
  const w = o["when"];
  if (w !== undefined && (!isObj(w) || !onlyKeys(w, WHEN_KEYS) || typeof w["param"] !== "string" || !paramKeys.has(w["param"]) || (w["gte"] !== undefined && !isNum(w["gte"])) || (w["lte"] !== undefined && !isNum(w["lte"])) || (w["eq"] !== undefined && typeof w["eq"] !== "string" && typeof w["eq"] !== "number" && typeof w["eq"] !== "boolean"))) return `op[${i}] bad when`;
  if (o["op"] === "base") return i !== 0 ? "base only at ops[0]" : typeof o["id"] === "string" && o["id"].length > 0 ? null : "bad base";
  if (o["op"] === "put") return typeof o["mat"] === "string" && o["mat"].length > 0 && Array.isArray(o["points"]) && o["points"].every((pt) => isPair(pt, isInt)) && (o["step"] === undefined || (isInt(o["step"]) && o["step"] >= 0)) && (o["shade"] === undefined || (isNum(o["shade"]) && o["shade"] >= 0 && o["shade"] <= 1)) ? null : `op[${i}] bad put`;
  if (o["op"] === "rect") return typeof o["mat"] === "string" && o["mat"].length > 0 && isInt(o["x"]) && isInt(o["y"]) && isInt(o["w"]) && isInt(o["h"]) && o["w"] >= 1 && o["h"] >= 1 ? checkShade(o["shade"]) : `op[${i}] bad rect`;
  if (o["op"] === "ellipse") return typeof o["mat"] === "string" && o["mat"].length > 0 && isNum(o["cx"]) && isNum(o["cy"]) && isNum(o["rx"]) && isNum(o["ry"]) && o["rx"] > 0 && o["ry"] > 0 ? checkShade(o["shade"]) : `op[${i}] bad ellipse`;
  if (o["op"] === "stamp") return typeof o["mat"] === "string" && o["mat"].length > 0 && isInt(o["x"]) && isInt(o["y"]) && Array.isArray(o["rows"]) && o["rows"].length > 0 && o["rows"].every((r) => typeof r === "string") && (o["flip"] === undefined || typeof o["flip"] === "boolean") && (o["shift"] === undefined || isInt(o["shift"])) ? null : `op[${i}] bad stamp`;
  if (!isInt(o["x"]) || !isInt(o["y"]) || !Array.isArray(o["rows"]) || o["rows"].length === 0 || !o["rows"].every((r) => typeof r === "string") || !isObj(o["legend"])) return `op[${i}] bad place`;
  if (o["keep"] !== undefined && (!Array.isArray(o["keep"]) || !o["keep"].every((m) => typeof m === "string" && m.length > 0))) return `op[${i}] bad keep`;
  for (const [k, v] of Object.entries(o["legend"])) {
    if (k.length !== 1 || Object.hasOwn(Object.prototype, k) || !isObj(v) || !onlyKeys(v, LEGEND_KEYS) || typeof v["mat"] !== "string" || v["mat"].length === 0 || !isInt(v["step"]) || v["step"] < 0) return `op[${i}] bad legend`;
  }
  return null;
}

/** Validates one art-recipe v1 JSON document strictly (unknown keys, undeclared when.param, caps, optional filename match). */
export function readRecipeDoc(doc         , expectedId         , expectedVersion         )                  {
  if (!isObj(doc) || doc["kind"] !== "art-recipe") return fail("kind must be art-recipe");
  if (doc["formatVersion"] === 2) {
    if ((expectedId !== undefined && doc["id"] !== expectedId) || (expectedVersion !== undefined && doc["version"] !== expectedVersion)) return fail("filename mismatch");
    const v2 = checkRecipeV2(doc);
    return v2 === null ? { ok: true, ref: `${String(doc["id"])}@${String(doc["version"])}`, doc } : v2;
  }
  if (!onlyKeys(doc, DOC_KEYS)) return fail("unknown key");
  if (!isInt(doc["formatVersion"])) return fail("formatVersion must be integer");
  if (doc["formatVersion"] !== 1) return fail("formatVersion must be 1", "recipeInvalid", true);
  if (typeof doc["id"] !== "string" || !RECIPE_ID_RE.test(doc["id"]) || !isInt(doc["version"]) || doc["version"] < 1 || typeof doc["name"] !== "string" || doc["name"].length < 1 || doc["name"].length > 40) return fail("invalid header");
  if ((expectedId !== undefined && doc["id"] !== expectedId) || (expectedVersion !== undefined && doc["version"] !== expectedVersion)) return fail("filename mismatch");
  if (!isObj(doc["size"]) || !onlyKeys(doc["size"], SIZE_KEYS) || !isInt(doc["size"]["w"]) || !isInt(doc["size"]["h"]) || doc["size"]["w"] < 1 || doc["size"]["h"] < 1) return fail("invalid size");
  if (doc["size"]["w"] > RECIPE_MAX_DIM || doc["size"]["h"] > RECIPE_MAX_DIM) return fail("size exceeds 256", "recipeOverBudget");
  if ((doc["foot"] !== undefined && !isPair(doc["foot"], isInt)) || (doc["k"] !== undefined && (!isNum(doc["k"]) || doc["k"] <= 0)) || (doc["footprint"] !== undefined && !isPair(doc["footprint"], (n) => isInt(n) && n >= 1))) return fail("invalid metrics");
  if (doc["shadow"] !== undefined && (!Array.isArray(doc["shadow"]) || !doc["shadow"].every((s) => Array.isArray(s) && ((s[0] === "e" && s.length === 5 && s.slice(1).every(isNum) && (s[3]          ) > 0 && (s[4]          ) > 0) || (s[0] === "p" && s.length === 2 && Array.isArray(s[1]) && s[1].length >= 3 && s[1].every((pt) => isPair(pt, isNum))))))) return fail("invalid shadow");
  const paramKeys = new Set        ();
  if (doc["params"] !== undefined) {
    if (!isObj(doc["params"])) return fail("params must be object");
    const keys = Object.keys(doc["params"]);
    if (keys.length > RECIPE_MAX_PARAMS) return fail("too many params", "recipeOverBudget");
    for (const k of keys) {
      const p = doc["params"][k];
      if (!isObj(p)) return fail(`param "${k}" invalid`);
      if (p["type"] === "ramp" && (!onlyKeys(p, SIMPLE_PARAM_KEYS) || typeof p["default"] !== "string" || p["default"].length === 0)) return fail(`param "${k}" bad ramp`);
      else if (p["type"] === "bool" && (!onlyKeys(p, SIMPLE_PARAM_KEYS) || typeof p["default"] !== "boolean")) return fail(`param "${k}" bad bool`);
      else if (p["type"] === "int") {
        if (!onlyKeys(p, INT_PARAM_KEYS) || !isInt(p["default"]) || (p["min"] !== undefined && !isInt(p["min"])) || (p["max"] !== undefined && !isInt(p["max"])) || (isInt(p["min"]) && isInt(p["max"]) && p["min"] > p["max"]) || (isInt(p["min"]) && p["default"] < p["min"]) || (isInt(p["max"]) && p["default"] > p["max"])) return fail(`param "${k}" bad int`);
      } else if (p["type"] !== "ramp" && p["type"] !== "bool") return fail(`param "${k}" unknown type`);
      paramKeys.add(k);
    }
  }
  if (!Array.isArray(doc["ops"]) || doc["ops"].length === 0) return fail("ops must be non-empty");
  if (doc["ops"].length > RECIPE_MAX_OPS) return fail("too many ops", "recipeOverBudget");
  for (let i = 0; i < doc["ops"].length; i++) {
    const oe = checkOp(doc["ops"][i], i, paramKeys);
    if (oe !== null) return fail(oe);
  }
  if (new TextEncoder().encode(JSON.stringify(doc)).byteLength > RECIPE_MAX_FILE_BYTES) return fail("file exceeds 64 KiB", "recipeOverBudget");
  return { ok: true, ref: `${doc["id"]}@${doc["version"]}`, doc };
}
export function checkRecipeInput(input                     )                       {
  return typeof input === "string" ? checkRecipeTextSize(input) : checkRecipeReadSize(input.byteLength);
}
export function parseRecipeFile(input                     , expectedId         , expectedVersion         )                  {
  const pre = checkRecipeInput(input);
  if (pre !== null) return pre;
  const raw = typeof input === "string" ? input : new TextDecoder("utf-8").decode(input);
  let doc         ;
  try {
    doc = JSON.parse(raw)           ;
  } catch {
    return fail("invalid JSON");
  }
  if (!isObj(doc)) return fail("recipe must be object");
  return readRecipeDoc(doc, expectedId, expectedVersion);
}
