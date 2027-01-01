import { at, band, clamp } from "./blocks.ts";
import { PALETTE, ramp, rgb, type Rgb } from "./palette.ts";
import { applyFinishSelOutAo, type FinishOptions } from "./sel-out.ts";
import { bayerStep, textureOffset, type TextureKind } from "./shade-modes.ts";
import { colourise, outlineOf, type Sprite } from "./sprite.ts";
import { NO_SHIFT, wrapCoord, type VaryShift } from "./recipe-vary.ts";
/** v2 finish wiring (A2-1c): per-op shade.texture / shade.dither after the ops, then the CN-037 section 6 finish order sel-out, AO, dither, outer outline. v2 documents only; v1 bakes never call this module. */
export type Obj = Record<string, unknown>;
/** Named defaults (Law 12). The ink outline colour is PALETTE.outline.colour (#2a1630), the DSK v2 data contract ink colour. */
export const FINISH_DEFAULTS = { selout: false, dither: "none", outline: "tinted", holes: "fill", autoStep: -1, noBias: 0, clear: 0 } as const;
/** Named defaults (Law 12) for the CN-039 per-op edge flags: absent means the op seeds the outer outline and receives sel-out and AO darkening. */
export const OP_EDGE_DEFAULTS = { outline: true, selout: true } as const;
const NO_OP = -1, F = FINISH_DEFAULTS, STRIDE = 4, ALPHA = 3, RED = 0, GREEN = 1, BLUE = 2, ZERO = 0, ONE = 1;
const TEXTURES: ReadonlySet<string> = new Set(["shingle", "brick", "bark", "leafCluster"]);
const NO_RGB: Rgb = [ZERO, ZERO, ZERO];
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const shadeOf = (op: unknown): Obj | null => (isObj(op) && isObj(op["shade"]) ? op["shade"] : null);
/** True when a v2 op carries a known shade.texture or shade.dither "bayer4". Unknown stored texture values are skipped (Law 10). */
function shaded(op: unknown): boolean {
  const s = shadeOf(op);
  return s !== null && ((typeof s["texture"] === "string" && TEXTURES.has(s["texture"])) || s["dither"] === "bayer4");
}
const finishOf = (doc: Obj): Obj | null => (isObj(doc["finish"]) ? doc["finish"] : null);
/** True when a v2 document asks for any per-op shade mode or any finish pass, so the bake must track opIndex. */
export function v2FinishWanted(doc: Obj, ops: readonly unknown[]): boolean {
  return finishOf(doc) !== null || ops.some(shaded);
}
/** Continuous ramp position (in ramp steps) and shown step of an authored pixel, exactly as colourise computes them: a locked step is its own value, an auto pixel uses sh + bias + the top/left rim. */
function shadeAt(s: Sprite, i: number, m: string): readonly [number, number] {
  const n = ramp(m).length, st = at(s.step, i);
  if (st >= ZERO) {
    return [st, st];
  }
  const rim = !at(s.nolin, i) && (!(i >= s.w && at(s.mat, i - s.w) !== null) || !(i % s.w > ZERO && at(s.mat, i - ONE) !== null));
  const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? F.noBias)) + (rim ? PALETTE.rim : ZERO);
  return [clamp(t, ZERO, ONE) * (n - ONE), band(t, n)];
}
const put = (rgba: Uint8Array, i: number, c: Rgb): void => {
  rgba.set([c[RED], c[GREEN], c[BLUE]], i * STRIDE);
};
/** Per-op shade modes on the pixels each op still owns: dither picks the step from the continuous shade with Bayer 4x4, then texture adds its -1/0/+1 offset. The result is a locked step. */
function opShadeModes(s: Sprite, step: number[], owner: Int16Array, ops: readonly unknown[], seed: number, shift: VaryShift, seamless: boolean): void {
  const hasShift = shift.dx !== ZERO || shift.dy !== ZERO;
  for (let i = ZERO; i < owner.length; i++) {
    const o = owner[i] ?? NO_OP, m = at(s.mat, i), sh = o === NO_OP || m === null ? null : shadeOf(ops[o]);
    if (sh === null || m === null || !shaded(ops[o])) {
      continue;
    }
    const x = i % s.w, y = Math.floor(i / s.w), sx = hasShift ? (seamless ? wrapCoord(x + shift.dx, s.w) : x + shift.dx) : x, sy = hasShift ? (seamless ? wrapCoord(y + shift.dy, s.h) : y + shift.dy) : y;
    const n = ramp(m).length, [cont, shown] = shadeAt(s, i, m), dithered = sh["dither"] === "bayer4" ? bayerStep(cont, sx, sy, n) : shown, tex = sh["texture"];
    const texOpts = hasShift && seamless ? { seed, opIndex: o, wrap: { w: s.w, h: s.h } } : { seed, opIndex: o };
    const off = typeof tex === "string" && TEXTURES.has(tex) ? textureOffset(tex as TextureKind, sx, sy, texOpts) : ZERO;
    step[i] = clamp(dithered + off, ZERO, n - ONE);
  }
}
/** Whole-sprite finish dither on the pre-outline RGBA: each authored pixel takes bayerStep of its continuous ramp position (a locked or sel-out/AO step is its own position, so it stays). */
function finishDither(w: number, h: number, rgba: Uint8Array, mat: readonly (string | null)[], step: readonly number[], sh: readonly number[], nolin: readonly boolean[], owner: Int16Array, shift: VaryShift, seamless: boolean): void {
  const s: Sprite = { w, h, foot: [ZERO, ZERO], mat, step, sh, nolin }, hasShift = shift.dx !== ZERO || shift.dy !== ZERO;
  for (let i = ZERO; i < owner.length; i++) {
    const m = at(mat, i);
    if (m === null || (owner[i] ?? NO_OP) === NO_OP || (rgba[i * STRIDE + ALPHA] ?? F.clear) === F.clear) {
      continue;
    }
    const x = i % w, y = Math.floor(i / w), sx = hasShift ? (seamless ? wrapCoord(x + shift.dx, w) : x + shift.dx) : x, sy = hasShift ? (seamless ? wrapCoord(y + shift.dy, h) : y + shift.dy) : y;
    const colours = ramp(m), [cont] = shadeAt(s, i, m), next = bayerStep(cont, sx, sy, colours.length);
    put(rgba, i, colours[next] ?? NO_RGB);
  }
}
/** Per-pixel mask of authored pixels whose final owner op sets `key` to false (CN-039). Undefined when no op opts out, so the default path is unchanged. */
export function opEdgeMask(ops: readonly unknown[], owner: Int16Array, key: "outline" | "selout"): boolean[] | undefined {
  const off = ops.map((op) => isObj(op) && op[key] === false && OP_EDGE_DEFAULTS[key]);
  if (!off.includes(true)) {
    return undefined;
  }
  return Array.from(owner, (o) => o !== NO_OP && off[o] === true);
}
/** Enclosed holes (CN-039 section 4.4): non-authored pixels that a 4-connected flood from the canvas border, through non-authored pixels, does not reach. Connectivity does not wrap. */
export function enclosedHoles(mat: readonly (string | null)[], w: number, h: number): boolean[] {
  const outside = mat.map(() => false), stack: number[] = [];
  const visit = (i: number): void => {
    if (at(mat, i) !== null || outside[i] === true) {
      return;
    }
    outside[i] = true;
    stack.push(i);
  };
  for (let x = ZERO; x < w; x++) {
    visit(x);
    visit((h - ONE) * w + x);
  }
  for (let y = ZERO; y < h; y++) {
    visit(y * w);
    visit(y * w + w - ONE);
  }
  while (stack.length > ZERO) {
    const i = stack.pop() ?? ZERO, x = i % w, y = Math.floor(i / w);
    if (x > ZERO) {
      visit(i - ONE);
    }
    if (x < w - ONE) {
      visit(i + ONE);
    }
    if (y > ZERO) {
      visit(i - w);
    }
    if (y < h - ONE) {
      visit(i + w);
    }
  }
  return mat.map((m, i) => m === null && outside[i] !== true);
}
/** Runs the v2 finish for one baked sprite and returns the final RGBA. Order: per-op shade modes, colourise, sel-out, AO, finish dither, outer outline (tinted or ink). Inputs are never mutated. */
export function finishV2(sprite: Sprite, doc: Obj, ops: readonly unknown[], owner: Int16Array, seed: number, shift: VaryShift = NO_SHIFT, seamless = false): Uint8Array {
  const { w, h, mat, nolin } = sprite, step = [...sprite.step], fin = finishOf(doc);
  opShadeModes(sprite, step, owner, ops, seed, shift, seamless);
  const shadedSprite: Sprite = { ...sprite, step }, noSeed = opEdgeMask(ops, owner, "outline"), full = colourise(shadedSprite, noSeed), edge = outlineOf(shadedSprite, noSeed), rgba = full.slice();
  for (let i = ZERO; i < edge.length; i++) {
    if (at(mat, i) === null) {
      rgba.fill(F.clear, i * STRIDE, i * STRIDE + STRIDE);
    }
  }
  const sel = fin?.["selout"] === true, ao = fin !== null && isObj(fin["ao"]) ? fin["ao"] : undefined;
  const roles = ops.map((op) => (isObj(op) && typeof op["role"] === "string" ? op["role"] : undefined));
  const exempt = opEdgeMask(ops, owner, "selout");
  const baseOpts: FinishOptions = ao === undefined ? { selout: sel } : { selout: sel, ao: typeof ao["radius"] === "number" ? { radius: ao["radius"] } : {} };
  const finishOpts: FinishOptions = exempt === undefined ? baseOpts : { ...baseOpts, exempt };
  const so = sel || ao !== undefined ? applyFinishSelOutAo({ w, h, rgba, mat, step, opIndex: owner }, finishOpts, roles) : null;
  const out = so === null ? rgba : so.rgba, outStep = so === null ? step : so.step;
  if (fin?.["dither"] === "bayer4") {
    finishDither(w, h, out, mat, outStep, sprite.sh, nolin, owner, shift, seamless);
  }
  const outline = fin?.["outline"] ?? F.outline;
  if (outline === "none") {
    return out;
  }
  const holes = fin?.["holes"] ?? F.holes, opened = holes === "open" ? enclosedHoles(mat, w, h) : undefined;
  const ink = outline === "ink" ? rgb(PALETTE.outline.colour) : null;
  for (let i = ZERO; i < edge.length; i++) {
    if (at(mat, i) !== null || at(edge, i) === null || (opened !== undefined && opened[i] === true)) {
      continue;
    }
    out.set(full.subarray(i * STRIDE, i * STRIDE + STRIDE), i * STRIDE);
    if (ink !== null) {
      put(out, i, ink);
    }
  }
  return out;
}
