import { BASES } from "./bases.ts";
import { checkRecipeV2 } from "../types/art-recipe-v2-grammar.ts";
import { PALETTE } from "./palette.ts";
import type { Shadow } from "./sprite.ts";
export type ArtRecipeParam = { readonly type: "ramp" | "int" | "bool"; readonly default: string | number | boolean; readonly min?: number; readonly max?: number };
export type ArtRecipeWhen = { readonly param: string; readonly gte?: number; readonly lte?: number; readonly eq?: string | number | boolean };
export type ArtRecipeNoise = { readonly kind: "vnoise" | "fbm"; readonly scale: number; readonly amp: number; readonly octaves?: number; readonly salt?: number };
export type ArtRecipeShade = ({ readonly kind: "flat"; readonly step: number } | { readonly kind: "flat"; readonly shade: number } | { readonly kind: "sphere"; readonly cx?: number; readonly cy?: number; readonly r?: number } | { readonly kind: "lightShift"; readonly base: number; readonly delta: number }) & { readonly noise?: ArtRecipeNoise };
export type ArtRecipeOp = ({ readonly op: "base"; readonly id: string } | { readonly op: "put"; readonly points: readonly (readonly [number, number])[]; readonly mat: string; readonly step?: number; readonly shade?: number } | { readonly op: "rect"; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly mat: string; readonly shade: ArtRecipeShade } | { readonly op: "ellipse"; readonly cx: number; readonly cy: number; readonly rx: number; readonly ry: number; readonly mat: string; readonly shade: ArtRecipeShade } | { readonly op: "stamp"; readonly x: number; readonly y: number; readonly mat: string; readonly rows: readonly string[]; readonly flip?: boolean; readonly shift?: number } | { readonly op: "place"; readonly x: number; readonly y: number; readonly rows: readonly string[]; readonly legend: Readonly<Record<string, { readonly mat: string; readonly step: number }>>; readonly keep?: readonly string[] }) & { readonly when?: ArtRecipeWhen };
export type ArtRecipe = { readonly kind: "art-recipe"; readonly formatVersion: 1; readonly id: string; readonly version: number; readonly name: string; readonly size: { readonly w: number; readonly h: number }; readonly foot?: readonly [number, number]; readonly k?: number; readonly footprint?: readonly [number, number]; readonly params?: Readonly<Record<string, ArtRecipeParam>>; readonly ops: readonly ArtRecipeOp[]; readonly shadow?: readonly Shadow[] };
export type RecipeFail = { readonly ok: false; readonly code: "recipeInvalid" | "recipeOverBudget" | "invalidValue"; readonly reason: string; readonly needsMigration?: boolean };
export type RecipeCheck = { readonly ok: true; readonly recipe: ArtRecipe } | RecipeFail;
export const RECIPE_MAX_DIM = 256, RECIPE_MAX_OPS = 256, RECIPE_MAX_PARAMS = 16, RECIPE_MAX_WRITES = 262144;
export const RECIPE_DEFAULT_K = 1, RECIPE_DEFAULT_SEED = 0, RECIPE_DEFAULT_OCTAVES = 4, RECIPE_DEFAULT_SALT = 0;
const ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
const DOC_KEYS = new Set(["kind", "formatVersion", "id", "version", "name", "size", "foot", "k", "footprint", "params", "ops", "shadow"]);
const SIZE_KEYS = new Set(["w", "h"]);
const INT_PARAM_KEYS = new Set(["type", "default", "min", "max"]);
const SIMPLE_PARAM_KEYS = new Set(["type", "default"]);
const WHEN_KEYS = new Set(["param", "gte", "lte", "eq"]);
const NOISE_KEYS = new Set(["kind", "scale", "amp", "octaves", "salt"]);
const LEGEND_KEYS = new Set(["mat", "step"]);
const SHADE_KEYS: Readonly<Record<string, ReadonlySet<string>>> = {
  flat: new Set(["kind", "step", "shade", "noise"]),
  sphere: new Set(["kind", "cx", "cy", "r", "noise"]),
  lightShift: new Set(["kind", "base", "delta", "noise"]),
};
const OP_KEYS: Readonly<Record<string, ReadonlySet<string>>> = {
  base: new Set(["op", "id", "when"]),
  put: new Set(["op", "points", "mat", "step", "shade", "when"]),
  rect: new Set(["op", "x", "y", "w", "h", "mat", "shade", "when"]),
  ellipse: new Set(["op", "cx", "cy", "rx", "ry", "mat", "shade", "when"]),
  stamp: new Set(["op", "x", "y", "mat", "rows", "flip", "shift", "when"]),
  place: new Set(["op", "x", "y", "rows", "legend", "keep", "when"]),
};
const onlyKeys = (o: Record<string, unknown>, allowed: ReadonlySet<string>): boolean => Object.keys(o).every((k) => allowed.has(k));
const isRec = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isPair = (v: unknown, fn: (n: unknown) => boolean): boolean => Array.isArray(v) && v.length === 2 && fn(v[0]) && fn(v[1]);
const fail = (reason: string, code: "recipeInvalid" | "recipeOverBudget" = "recipeInvalid"): RecipeFail => ({ ok: false, code, reason });
const rampLen = (m: unknown): number => {
  const r = typeof m === "string" && Object.hasOwn(PALETTE.ramps, m) ? PALETTE.ramps[m] : undefined;
  return r === undefined ? -1 : r.length;
};
const goodStep = (m: string, s: unknown): boolean => isInt(s) && s >= 0 && s < rampLen(m);
function checkShade(s: unknown, mat: string): string | null {
  if (!isRec(s) || typeof s.kind !== "string") return "shade must be object";
  const sk = Object.hasOwn(SHADE_KEYS, s.kind) ? SHADE_KEYS[s.kind] : undefined;
  if (sk === undefined || !onlyKeys(s, sk)) return "bad shade";
  const n = s.noise;
  if (n !== undefined && (!isRec(n) || !onlyKeys(n, NOISE_KEYS) || (n.kind !== "vnoise" && n.kind !== "fbm") || !isNum(n.scale) || n.scale <= 0 || !isNum(n.amp) || (n.octaves !== undefined && (!isInt(n.octaves) || n.octaves < 1 || n.octaves > 8)) || (n.salt !== undefined && !isInt(n.salt)))) return "bad noise";
  if (s.kind === "flat") {
    const hs = s.step !== undefined, hv = s.shade !== undefined;
    if (hs === hv) return "flat needs step or shade";
    return hs ? (goodStep(mat, s.step) ? null : "flat step out of range") : (isNum(s.shade) && s.shade >= 0 && s.shade <= 1 ? null : "flat shade out of range");
  }
  if (s.kind === "sphere") return (s.cx === undefined || isNum(s.cx)) && (s.cy === undefined || isNum(s.cy)) && (s.r === undefined || (isNum(s.r) && s.r > 0)) ? null : "bad sphere shade";
  return s.kind === "lightShift" && isInt(s.base) && isInt(s.delta) ? null : "bad shade";
}
function checkParams(raw: unknown): RecipeFail | null {
  if (raw === undefined) return null;
  if (!isRec(raw)) return fail("params must be object");
  const keys = Object.keys(raw);
  if (keys.length > RECIPE_MAX_PARAMS) return fail("too many params", "recipeOverBudget");
  for (const k of keys) {
    const p = raw[k];
    if (!isRec(p)) return fail(`param "${k}" must be object`);
    if (p.type === "ramp" && (!onlyKeys(p, SIMPLE_PARAM_KEYS) || rampLen(p.default) < 0)) return fail(`param "${k}" bad ramp`);
    if (p.type === "bool" && (!onlyKeys(p, SIMPLE_PARAM_KEYS) || typeof p.default !== "boolean")) return fail(`param "${k}" bad bool`);
    if (p.type === "int") {
      if (!onlyKeys(p, INT_PARAM_KEYS) || !isInt(p.default) || (p.min !== undefined && !isInt(p.min)) || (p.max !== undefined && !isInt(p.max))) return fail(`param "${k}" bad int`);
      if ((p.min !== undefined && p.max !== undefined && p.min > p.max) || (p.min !== undefined && p.default < p.min) || (p.max !== undefined && p.default > p.max)) return fail(`param "${k}" int range`);
    }
    if (p.type !== "ramp" && p.type !== "int" && p.type !== "bool") return fail(`param "${k}" unknown type`);
  }
  return null;
}
function checkOp(o: unknown, i: number, paramKeys: ReadonlySet<string>): string | null {
  if (!isRec(o) || typeof o.op !== "string") return `op[${i}] invalid`;
  const ok = Object.hasOwn(OP_KEYS, o.op) ? OP_KEYS[o.op] : undefined;
  if (ok === undefined) return `op[${i}] unknown op "${o.op}"`;
  if (!onlyKeys(o, ok)) return `op[${i}] unknown key`;
  const w = o.when;
  if (w !== undefined && (!isRec(w) || !onlyKeys(w, WHEN_KEYS) || typeof w.param !== "string" || !paramKeys.has(w.param) || (w.gte !== undefined && !isNum(w.gte)) || (w.lte !== undefined && !isNum(w.lte)) || (w.eq !== undefined && typeof w.eq !== "string" && typeof w.eq !== "number" && typeof w.eq !== "boolean"))) return `op[${i}] bad when`;
  if (o.op === "base") return i !== 0 ? "base only allowed at ops[0]" : typeof o.id === "string" && Object.hasOwn(BASES, o.id) ? null : `unknown base "${String(o.id)}"`;
  if (o.op === "put") {
    if (rampLen(o.mat) < 0 || !Array.isArray(o.points) || !o.points.every((pt) => isPair(pt, isInt))) return `op[${i}] bad put`;
    if ((o.step !== undefined && !goodStep(o.mat as string, o.step)) || (o.shade !== undefined && (!isNum(o.shade) || o.shade < 0 || o.shade > 1))) return `op[${i}] bad put value`;
    return null;
  }
  if (o.op === "rect") return rampLen(o.mat) < 0 || !isInt(o.x) || !isInt(o.y) || !isInt(o.w) || !isInt(o.h) || o.w < 1 || o.h < 1 ? `op[${i}] bad rect` : checkShade(o.shade, o.mat as string);
  if (o.op === "ellipse") return rampLen(o.mat) < 0 || !isNum(o.cx) || !isNum(o.cy) || !isNum(o.rx) || !isNum(o.ry) || o.rx <= 0 || o.ry <= 0 ? `op[${i}] bad ellipse` : checkShade(o.shade, o.mat as string);
  if (o.op === "stamp") {
    if (rampLen(o.mat) < 0 || !isInt(o.x) || !isInt(o.y) || !Array.isArray(o.rows) || o.rows.length === 0 || !o.rows.every((r) => typeof r === "string") || (o.flip !== undefined && typeof o.flip !== "boolean") || (o.shift !== undefined && !isInt(o.shift))) return `op[${i}] bad stamp`;
    for (const r of o.rows as string[]) {
      for (const ch of r) {
        if (ch !== "." && ch !== " " && (ch < "0" || ch > "8" || !goodStep(o.mat as string, Number(ch)))) return `op[${i}] bad stamp pixel`;
      }
    }
    return null;
  }
  if (!isInt(o.x) || !isInt(o.y) || !Array.isArray(o.rows) || o.rows.length === 0 || !o.rows.every((r) => typeof r === "string") || !isRec(o.legend)) return `op[${i}] bad place`;
  if (o.keep !== undefined && (!Array.isArray(o.keep) || !o.keep.every((m) => rampLen(m) >= 0))) return `op[${i}] bad place keep`;
  for (const [k, v] of Object.entries(o.legend)) {
    if (k.length !== 1 || Object.hasOwn(Object.prototype, k) || !isRec(v) || !onlyKeys(v, LEGEND_KEYS) || rampLen(v.mat) < 0 || !goodStep(v.mat as string, v.step)) return `op[${i}] bad legend "${k}"`;
  }
  for (const r of o.rows as string[]) {
    for (const ch of r) {
      if (ch !== "." && ch !== " " && !Object.hasOwn(o.legend, ch)) return `op[${i}] unknown legend "${ch}"`;
    }
  }
  return null;
}
export function validateArtRecipe(doc: unknown): RecipeCheck {
  if (!isRec(doc) || doc.kind !== "art-recipe") return fail("kind must be art-recipe");
  if (doc.formatVersion === 2) {
    const v2 = checkRecipeV2(doc);
    return v2 === null ? { ok: true, recipe: doc as unknown as ArtRecipe } : v2;
  }
  if (!onlyKeys(doc, DOC_KEYS)) return fail("unknown key");
  if (!isInt(doc.formatVersion) || doc.formatVersion !== 1) return isInt(doc.formatVersion) ? { ok: false, code: "recipeInvalid", reason: "formatVersion must be integer 1", needsMigration: true } : fail("formatVersion must be integer 1");
  if (typeof doc.id !== "string" || !ID_RE.test(doc.id) || !isInt(doc.version) || doc.version < 1 || typeof doc.name !== "string" || doc.name.length < 1 || doc.name.length > 40) return fail("invalid header");
  if (!isRec(doc.size) || !onlyKeys(doc.size, SIZE_KEYS) || !isInt(doc.size.w) || !isInt(doc.size.h) || doc.size.w < 1 || doc.size.h < 1) return fail("invalid size");
  if (doc.size.w > RECIPE_MAX_DIM || doc.size.h > RECIPE_MAX_DIM) return fail("size exceeds 256", "recipeOverBudget");
  if ((doc.foot !== undefined && !isPair(doc.foot, isInt)) || (doc.k !== undefined && (!isNum(doc.k) || doc.k <= 0)) || (doc.footprint !== undefined && !isPair(doc.footprint, (n) => isInt(n) && n >= 1))) return fail("invalid metrics");
  const pe = checkParams(doc.params);
  if (pe !== null) return pe;
  if (doc.shadow !== undefined && (!Array.isArray(doc.shadow) || !doc.shadow.every((s) => Array.isArray(s) && ((s[0] === "e" && s.length === 5 && s.slice(1).every(isNum)) || (s[0] === "p" && s.length === 2 && Array.isArray(s[1]) && s[1].length >= 3 && s[1].every((pt) => isPair(pt, isNum))))))) return fail("invalid shadow");
  if (!Array.isArray(doc.ops) || doc.ops.length === 0) return fail("ops must be non-empty array");
  if (doc.ops.length > RECIPE_MAX_OPS) return fail("too many ops", "recipeOverBudget");
  const paramKeys = new Set(isRec(doc.params) ? Object.keys(doc.params) : []);
  for (let i = 0; i < doc.ops.length; i++) {
    const oe = checkOp(doc.ops[i], i, paramKeys);
    if (oe !== null) return fail(oe);
  }
  return { ok: true, recipe: doc as ArtRecipe };
}
