import { ART_HEALTH_DEFAULTS, lintArtHealthI, type ArtHealthPixels } from "./art-health.ts";
import { bakeRecipeInspect, occludedOps, NO_OP, type OpAttribution } from "./recipe-inspect.ts";
import { gateReadability1x, type ReadReason } from "./readability.ts";
import { validateArtRecipe, RECIPE_MAX_DIM, type RecipeFail } from "./recipe-validate.ts";
import { PALETTE, outlineRgb, rgb } from "./palette.ts";
import { deltaE76, rgbToLab } from "./ref-palette.ts";
import { bakeRecipeSeamlessTile, tileSeam } from "./tile-seamless.ts";
import type { RecipeParamValues } from "./recipe-bake.ts";
export const RECIPE_LINT_DEFAULTS = {
  edgeClipMax: 0, islandMax: 0, islandVfxMax: 6, fillMin: 0.35, fillVfxMin: 0.25, fillMax: 0.92,
  footGapMax: 0, footGapMin: -1, contrastSpanMin: 0.28, maxMarks: 256, sdfBoundsArea: 2304,
  warnPenalty: 12, failPenalty: 25, scoreMax: 100, tile: 32,
  bgDeltaEMin: 18, bgLumaRatioMin: 1.4, maxBackgrounds: 8, maxFrames: 8, footJitterMax: 0, centroidJitterMax: 1.5,
} as const;
const NO_BACKGROUNDS: readonly string[] = [], NO_FRAMES: readonly RecipeLintFrame[] = [], HINT_MARGIN_PX = 1, HINT_OVERLAP_PX = 1;
export type RecipeLintKind = "character" | "creature" | "prop" | "building" | "vfx";
export type RecipeLintLevel = "pass" | "warn" | "fail" | "info";
export type RecipeLintId = "edgeClip" | "floatIslands" | "fillRatio" | "footGap" | "vfxGroundShadow" | "occludedOps" | "mirrorWeaponTrap" | "contrastSpan" | "readability1x" | "outlineDoubles" | "bgContrast" | "frameJitter" | "tileSeam" | "paletteLock" | "sdfBoundsHint";
export type RecipeLintFixHint =
  | { readonly action: "insetOrExpandCanvas"; readonly opIndex?: number; readonly marginPx: typeof HINT_MARGIN_PX } | { readonly action: "attachToParentAnchor"; readonly opIndex?: number; readonly minOverlapPx: typeof HINT_OVERLAP_PX }
  | { readonly action: "addCarveNegativeSpace" | "thickenCoreMass"; readonly targetFill: readonly [number, number] } | { readonly action: "alignFootBaseline"; readonly currentY1: number; readonly targetFootY: number }
  | { readonly action: "removeShadow"; readonly field: "shadow" } | { readonly action: "reorderOpAfterOccluder"; readonly occludedOps: readonly number[] } | { readonly action: "removeMirrorXOnWeapon"; readonly opIndex?: number }
  | { readonly action: "widenValueSpan"; readonly minDeltaL: typeof D.contrastSpanMin } | { readonly action: "fixReadability1x"; readonly reasons: readonly ReadReason[] } | { readonly action: "smoothCornerOrAddCarve"; readonly opIndex?: number }
  | { readonly action: "enableTintedOutlineOrShiftRim"; readonly minDeltaE: typeof D.bgDeltaEMin } | { readonly action: "lockGroundPivot"; readonly targetFoot: readonly [number, number] }
  | { readonly action: "enableSeamlessWrap"; readonly field: "tile.seamless" } | { readonly action: "snapToNearestRampStop"; readonly opIndex?: number } | { readonly action: "addTightBounds"; readonly opIndex?: number };
export type RecipeLintCheck = { readonly id: RecipeLintId; readonly level: RecipeLintLevel; readonly value: number; readonly limit: number; readonly opIndex?: number; readonly reasons?: readonly ReadReason[]; readonly message: string; readonly suggestion: string; readonly pixels: readonly number[]; readonly fixHint?: RecipeLintFixHint };
export type RecipeLintFrame = { readonly pixels: ArtHealthPixels; readonly foot: readonly [number, number] };
export type RecipeLintOptions = { readonly kind?: RecipeLintKind; readonly backgrounds?: readonly string[]; readonly frames?: readonly RecipeLintFrame[]; readonly taggedMotion?: boolean; readonly tile?: number; readonly params?: RecipeParamValues; readonly seed?: number };
export type RecipeLintReport = {
  readonly kind: "recipe-lint"; readonly formatVersion: 1; readonly ok: boolean; readonly recipeRef: string; readonly score: number;
  readonly metrics: {
    readonly bbox: readonly [number, number, number, number] | null; readonly fillRatio: number; readonly footGapPx: number | null; readonly contrastSpan: number;
    readonly uniqueColors: number; readonly outlineDoubles: number; readonly orphanPixelCount: number; readonly occludedOps: readonly number[];
    readonly faceReadability1x: { readonly checked: boolean; readonly pass: boolean; readonly reasons: readonly ReadReason[] };
    readonly weaponReadability1x: { readonly checked: boolean; readonly pass: boolean; readonly reasons: readonly ReadReason[] };
    readonly interFrameCentroidJitterPx: number | null; readonly interFrameFootJitterPx: number | null;
  };
  readonly checks: readonly RecipeLintCheck[];
};
export type RecipeLintResult = RecipeLintReport | RecipeFail;
const D = RECIPE_LINT_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3;
const N4: readonly (readonly [number, number])[] = [[0, -1], [-1, 0], [1, 0], [0, 1]];
const READ_ROLES: readonly string[] = ["face", "eyes", "weapon", "held"];
const MIRROR_KINDS: readonly RecipeLintKind[] = ["character", "creature"];
const DEFAULT_KIND: RecipeLintKind = "character";
const NO_REASONS: readonly ReadReason[] = [], READ_UNCHECKED = false, READ_PASS = true;
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const byte = (b: Uint8Array, i: number): number => b[i] ?? ZERO;
const owner = (attr: OpAttribution, x: number, y: number): number => attr.opIndex[y * attr.w + x] ?? NO_OP;
const opaque = (px: ArtHealthPixels, x: number, y: number): boolean => x >= ZERO && y >= ZERO && x < px.w && y < px.h && byte(px.rgba, (y * px.w + x) * STRIDE + ALPHA) > ZERO;
const authored = (px: ArtHealthPixels, attr: OpAttribution, x: number, y: number): boolean => opaque(px, x, y) && owner(attr, x, y) >= ZERO;
const generated = (px: ArtHealthPixels, attr: OpAttribution, x: number, y: number): boolean => opaque(px, x, y) && owner(attr, x, y) === NO_OP;
const luma = (px: ArtHealthPixels, i: number): number => (ART_HEALTH_DEFAULTS.lumaR * byte(px.rgba, i * STRIDE) + ART_HEALTH_DEFAULTS.lumaG * byte(px.rgba, i * STRIDE + ONE) + ART_HEALTH_DEFAULTS.lumaB * byte(px.rgba, i * STRIDE + 2)) / 255;
const keyAt = (px: ArtHealthPixels, i: number): string => byte(px.rgba, i * STRIDE) + "," + byte(px.rgba, i * STRIDE + ONE) + "," + byte(px.rgba, i * STRIDE + 2);
function check(id: RecipeLintId, bad: boolean, level: RecipeLintLevel, value: number, limit: number, message: string, suggestion: string, extra: Partial<RecipeLintCheck> = {}): RecipeLintCheck {
  const base: RecipeLintCheck = { id, level: bad ? level : "pass", value, limit, message: bad ? message : "ok", suggestion, pixels: [] };
  if (!bad) return base;
  return { ...base, ...extra };
}
function components(px: ArtHealthPixels, attr: OpAttribution): number[][] {
  const seen = new Uint8Array(px.w * px.h), out: number[][] = [];
  for (let s = ZERO; s < seen.length; s++) {
    if (seen[s] === ONE || !authored(px, attr, s % px.w, Math.floor(s / px.w))) continue;
    const group: number[] = [], stack = [s];
    seen[s] = ONE;
    while (stack.length > ZERO) {
      const i = stack.pop() ?? ZERO, x = i % px.w, y = Math.floor(i / px.w);
      group.push(i);
      for (const [dx, dy] of N4) {
        const nx = x + dx, ny = y + dy, j = ny * px.w + nx;
        if (!authored(px, attr, nx, ny) || seen[j] === ONE) continue;
        seen[j] = ONE;
        stack.push(j);
      }
    }
    out.push(group);
  }
  return out.sort((a, b) => b.length - a.length);
}
function nearestOwnerMap(px: ArtHealthPixels, attr: OpAttribution): Int16Array {
  const n = px.w * px.h, owners = new Int16Array(n), seen = new Uint8Array(n), queue: number[] = [];
  owners.fill(NO_OP);
  for (let i = ZERO; i < n; i++) {
    if (!authored(px, attr, i % px.w, Math.floor(i / px.w))) continue;
    owners[i] = owner(attr, i % px.w, Math.floor(i / px.w));
    seen[i] = ONE;
    queue.push(i);
  }
  for (let head = ZERO; head < queue.length; head++) {
    const i = queue[head] ?? ZERO, x = i % px.w, y = Math.floor(i / px.w);
    for (const [dx, dy] of N4) {
      const nx = x + dx, ny = y + dy;
      if (nx < ZERO || ny < ZERO || nx >= px.w || ny >= px.h) continue;
      const j = ny * px.w + nx;
      if (seen[j] === ONE) continue;
      seen[j] = ONE;
      owners[j] = owners[i] ?? NO_OP;
      queue.push(j);
    }
  }
  return owners;
}

const KINDS: readonly RecipeLintKind[] = ["character", "creature", "prop", "building", "vfx"];
const HEX = /^#[0-9a-f]{6}$/i, WCAG_CUT = 0.04045, WCAG_DIV = 12.92, WCAG_ADD = 0.055, WCAG_SCALE = 1.055, WCAG_POW = 2.4, WCAG_LIFT = 0.05;
function channel(c: number): number {
  const s = c / 255;
  return s <= WCAG_CUT ? s / WCAG_DIV : ((s + WCAG_ADD) / WCAG_SCALE) ** WCAG_POW;
}
const relLuma = (r: number, g: number, b: number): number => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
const lumaRatio = (a: number, b: number): number => (Math.max(a, b) + WCAG_LIFT) / (Math.min(a, b) + WCAG_LIFT);
const median = (values: readonly number[]): number => [...values].sort((a, b) => a - b)[Math.floor((values.length - ONE) / 2)] ?? ZERO;
const keyOf = (c: readonly number[]): string => c[0] + "," + c[1] + "," + c[2];
function rampKeys(outline: boolean): Set<string> {
  const out = new Set<string>();
  for (const stops of Object.values(PALETTE.ramps)) {
    for (const hex of stops) {
      out.add(keyOf(rgb(hex)));
    }
  }
  if (!outline) return out;
  out.add(keyOf(rgb(PALETTE.outline.colour)));
  for (const name of Object.keys(PALETTE.ramps)) out.add(keyOf(outlineRgb(name)));
  return out;
}
function outerEdge(px: ArtHealthPixels): number[] {
  const out: number[] = [];
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (opaque(px, x, y) && N4.some(([dx, dy]) => !opaque(px, x + dx, y + dy))) {
        out.push(y * px.w + x);
      }
    }
  }
  return out;
}
function centroidOf(px: ArtHealthPixels): readonly [number, number] | null {
  let sx = ZERO, sy = ZERO, n = ZERO;
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (!opaque(px, x, y)) continue;
      sx += x;
      sy += y;
      n += ONE;
    }
  }
  return n === ZERO ? null : [sx / n, sy / n];
}
function fixHintFor(c: RecipeLintCheck, foot: readonly [number, number], y1: number, fill: number, hidden: readonly number[], fillMin: number): RecipeLintFixHint {
  const op = c.opIndex === undefined ? {} : { opIndex: c.opIndex };
  if (c.id === "edgeClip") return { action: "insetOrExpandCanvas", marginPx: HINT_MARGIN_PX, ...op };
  if (c.id === "floatIslands") return { action: "attachToParentAnchor", minOverlapPx: HINT_OVERLAP_PX, ...op };
  if (c.id === "fillRatio") return { action: fill > D.fillMax ? "addCarveNegativeSpace" : "thickenCoreMass", targetFill: [fillMin, D.fillMax] };
  if (c.id === "footGap") return { action: "alignFootBaseline", currentY1: y1, targetFootY: foot[1] };
  if (c.id === "vfxGroundShadow") return { action: "removeShadow", field: "shadow" };
  if (c.id === "occludedOps") return { action: "reorderOpAfterOccluder", occludedOps: hidden };
  if (c.id === "mirrorWeaponTrap") return { action: "removeMirrorXOnWeapon", ...op };
  if (c.id === "contrastSpan") return { action: "widenValueSpan", minDeltaL: D.contrastSpanMin };
  if (c.id === "readability1x") return { action: "fixReadability1x", reasons: c.reasons ?? NO_REASONS };
  if (c.id === "outlineDoubles") return { action: "smoothCornerOrAddCarve", ...op };
  if (c.id === "bgContrast") return { action: "enableTintedOutlineOrShiftRim", minDeltaE: D.bgDeltaEMin };
  if (c.id === "frameJitter") return { action: "lockGroundPivot", targetFoot: foot };
  if (c.id === "tileSeam") return { action: "enableSeamlessWrap", field: "tile.seamless" };
  if (c.id === "paletteLock") return { action: "snapToNearestRampStop", ...op };
  return { action: "addTightBounds", ...op };
}
function attributedOp(attr: OpAttribution, i: number, owners: () => Int16Array): number | undefined {
  const own = attr.opIndex[i] ?? NO_OP, pick = own >= ZERO ? own : owners()[i] ?? NO_OP;
  return pick >= ZERO ? pick : undefined;
}
export function outlineDoublePixels(px: ArtHealthPixels, attr: OpAttribution): number[] {
  const out: number[] = [];
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (generated(px, attr, x, y) && !N4.some(([dx, dy]) => authored(px, attr, x + dx, y + dy))) {
        out.push(y * px.w + x);
      }
    }
  }
  return out;
}
export function paletteLockPixels(px: ArtHealthPixels, attr: OpAttribution): number[] {
  const ramps = rampKeys(false), outlines = rampKeys(true), out: number[] = [];
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (!opaque(px, x, y)) continue;
      const i = y * px.w + x, key = keyAt(px, i), own = owner(attr, x, y);
      if (own >= ZERO ? ramps.has(key) : outlines.has(key)) continue;
      out.push(i);
    }
  }
  return out;
}
export type RecipeReadGate = { readonly roles: readonly string[]; readonly run: boolean };
/** Lint's 1x readability role rule, shared with Roll 4: v1 always runs; v2 runs only when an op has role face, eyes, weapon or held. */
export function recipeReadGate(doc: unknown): RecipeReadGate {
  const raw: Obj = isObj(doc) ? doc : {}, ops = Array.isArray(raw["ops"]) ? raw["ops"] : [];
  const recipeVersion = raw["formatVersion"] === 2 ? 2 : 1;
  const roles = recipeVersion === 2 ? ops.map((op) => isObj(op) && typeof op["role"] === "string" ? op["role"] : "none") : ops.map(() => "none");
  return { roles, run: recipeVersion !== 2 || roles.some((role) => READ_ROLES.includes(role)) };
}
export function lintRecipe(doc: unknown, options: RecipeLintOptions = {}): RecipeLintResult {
  if (options.kind !== undefined && !KINDS.includes(options.kind)) {
    throw new RangeError("lintRecipe kind must be character, creature, prop, building or vfx");
  }
  const backgrounds = options.backgrounds ?? NO_BACKGROUNDS;
  if (backgrounds.length > D.maxBackgrounds || backgrounds.some((hex) => typeof hex !== "string" || !HEX.test(hex))) {
    throw new RangeError("lintRecipe backgrounds must be at most " + D.maxBackgrounds + " #rrggbb colours");
  }
  const frames = options.frames ?? NO_FRAMES;
  if (frames.length > D.maxFrames) {
    throw new RangeError("lintRecipe frames must be at most " + D.maxFrames);
  }
  for (const frame of frames) {
    const fp = frame.pixels;
    if (!Number.isInteger(fp.w) || !Number.isInteger(fp.h) || fp.w < ONE || fp.h < ONE || fp.w > RECIPE_MAX_DIM || fp.h > RECIPE_MAX_DIM || fp.rgba.length !== fp.w * fp.h * STRIDE || frame.foot.length !== 2 || !Number.isFinite(frame.foot[0]) || !Number.isFinite(frame.foot[1])) {
      throw new RangeError("lintRecipe frame needs a w by h rgba buffer within 1.." + RECIPE_MAX_DIM + " and a finite foot");
    }
  }
  const checked = validateArtRecipe(doc);
  if (!checked.ok) return checked;
  const seen = bakeRecipeInspect(doc, options.params, options.seed, options.tile ?? D.tile);
  if (!seen.ok) return seen;
  const raw = doc as Obj, px = seen.baked, attr = seen.attribution, w = px.w, h = px.h;
  const kind = options.kind ?? DEFAULT_KIND, vfx = kind === "vfx", foot = seen.baked.foot;
  let x0 = w, y0 = h, x1 = -ONE, y1 = -ONE, count = ZERO, edge = ZERO, minL = ONE, maxL = ZERO, edgeOp: number | undefined;
  const edgePx: number[] = [], colours = new Set<string>();
  for (let y = ZERO; y < h; y++) {
    for (let x = ZERO; x < w; x++) {
      const i = y * w + x;
      if (!opaque(px, x, y)) continue;
      colours.add(keyAt(px, i));
      if (!authored(px, attr, x, y)) continue;
      count += ONE;
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
      const l = luma(px, i);
      minL = Math.min(minL, l);
      maxL = Math.max(maxL, l);
      const bottomExempt = !vfx && foot[1] >= h - ONE && y === h - ONE;
      if (x === ZERO || y === ZERO || x === w - ONE || (y === h - ONE && !bottomExempt)) {
        edge += ONE;
        edgePx.push(i);
        edgeOp = edgeOp ?? owner(attr, x, y);
      }
    }
  }
  const bbox = count === ZERO ? null : [x0, y0, x1, y1] as const;
  const fill = count / (bbox === null ? ONE : (x1 - x0 + ONE) * (y1 - y0 + ONE));
  const footGap = bbox === null ? null : foot[1] - y1;
  const span = count === ZERO ? ZERO : maxL - minL;
  const comps = components(px, attr), islands = Math.max(ZERO, comps.length - ONE), islandLimit = vfx ? D.islandVfxMax : D.islandMax;
  const fillMin = vfx ? D.fillVfxMin : D.fillMin;
  const shadow = raw["shadow"], hasShadow = shadow === "auto" || (Array.isArray(shadow) && shadow.length > ZERO);
  const hidden = occludedOps(attr).filter((op) => String(op.op) !== "carve").map((op) => op.index);
  const ops = Array.isArray(raw["ops"]) ? raw["ops"] : [];
  const mirrorApplies = MIRROR_KINDS.includes(kind);
  const mirrored = !mirrorApplies ? [] : ops.flatMap((op, i) => isObj(op) && op["mirrorX"] !== undefined && op["mirrorX"] !== false && (op["role"] === "weapon" || op["role"] === "held") ? [i] : []);
  const gate = recipeReadGate(doc);
  const read = gate.run ? gateReadability1x(px, attr, { roles: gate.roles }) : null;
  const reasons = read === null ? [] : [...read.reasons];
  const missingBounds = w * h < D.sdfBoundsArea ? [] : ops.flatMap((op, i) => isObj(op) && op["op"] === "shape" && op["bounds"] === undefined ? [i] : []);
  const doubles = outlineDoublePixels(px, attr);
  let near: Int16Array | undefined;
  const owners = (): Int16Array => {
    near ??= nearestOwnerMap(px, attr);
    return near;
  };
  const doubleOwner = doubles.length === ZERO ? NO_OP : owners()[doubles[0] ?? ZERO] ?? NO_OP;
  const island = comps[ONE];
  const islandPixel = island === undefined ? undefined : Math.min(...island);
  const islandOp = islandPixel === undefined ? undefined : owner(attr, islandPixel % w, Math.floor(islandPixel / w));
  let footOp: number | undefined;
  if (bbox !== null) {
    for (let x = ZERO; x < w; x++) {
      if (footOp === undefined && authored(px, attr, x, y1)) {
        footOp = owner(attr, x, y1);
      }
    }
  }
  const readMarks = read === null ? [] : read.marks.map((m) => m.y * w + m.x);
  const readPixel = readMarks[ZERO];
  const readOp = readPixel === undefined ? undefined : owner(attr, readPixel % w, Math.floor(readPixel / w));
  const health = lintArtHealthI(px, attr);

  const rim = backgrounds.length > ZERO ? outerEdge(px) : [];
  let bgValue: number = D.bgDeltaEMin, bgLimit: number = D.bgDeltaEMin, bgBad = false, bgOp: number | undefined;
  if (backgrounds.length > ZERO && rim.length > ZERO) {
    const backs = backgrounds.map((hex) => rgb(hex));
    const des: number[] = [], ratios: number[] = [];
    for (const i of rim) {
      const r = byte(px.rgba, i * STRIDE), g = byte(px.rgba, i * STRIDE + ONE), b = byte(px.rgba, i * STRIDE + 2), lab = rgbToLab(r, g, b), lum = relLuma(r, g, b);
      des.push(Math.min(...backs.map((c) => deltaE76(lab, rgbToLab(c[0], c[1], c[2])))));
      ratios.push(Math.min(...backs.map((c) => lumaRatio(lum, relLuma(c[0], c[1], c[2])))));
    }
    const medE = median(des), medR = median(ratios), ratioOnly = medE >= D.bgDeltaEMin && medR < D.bgLumaRatioMin;
    bgBad = medE < D.bgDeltaEMin || medR < D.bgLumaRatioMin;
    bgValue = Number((ratioOnly ? medR : medE).toFixed(3));
    bgLimit = ratioOnly ? D.bgLumaRatioMin : D.bgDeltaEMin;
    bgOp = attributedOp(attr, rim[ZERO] ?? ZERO, owners);
  }
  let footJitter: number | null = null, centroidJitter: number | null = null, jitterValue: number = D.footJitterMax, jitterLimit: number = D.footJitterMax, jitterBad = false;
  if (frames.length > ONE) {
    let footJump = ZERO, centJump = ZERO;
    for (let i = ONE; i < frames.length; i++) {
      const prev = frames[i - ONE], cur = frames[i];
      if (prev === undefined || cur === undefined) continue;
      footJump = Math.max(footJump, Math.hypot(cur.foot[0] - prev.foot[0], cur.foot[1] - prev.foot[1]));
      const a = centroidOf(prev.pixels), b = centroidOf(cur.pixels);
      if (a !== null && b !== null) {
        centJump = Math.max(centJump, Math.hypot(b[0] - a[0], b[1] - a[1]));
      }
    }
    footJitter = Number(footJump.toFixed(3));
    centroidJitter = Number(centJump.toFixed(3));
    const centroidOnly = footJump <= D.footJitterMax && centJump > D.centroidJitterMax;
    jitterValue = centroidOnly ? centroidJitter : footJitter;
    jitterLimit = centroidOnly ? D.centroidJitterMax : D.footJitterMax;
    jitterBad = options.taggedMotion !== true && (footJump > D.footJitterMax || centJump > D.centroidJitterMax);
  }
  const seamless = isObj(raw["tile"]) && raw["tile"]["seamless"] === true;
  let seamOp: number | undefined;
  let seamValue = ZERO, seamBad = false;
  if (seamless) {
    try {
      const made = bakeRecipeSeamlessTile(doc, options.params, options.seed, options.tile ?? D.tile);
      if (!made.ok || made.tile === null) {
        seamBad = true;
        seamValue = ONE;
      } else {
        const report = tileSeam(made.tile, true);
        seamValue = report.delta;
        seamBad = report.level !== "pass";
      }
    } catch (err) {
      if (!(err instanceof RangeError)) {
        throw err;
      }
      seamBad = true;
      seamValue = ONE;
    }
  }
  if (seamBad) {
    const edge = [...Array(h).keys()].map((y) => y * w).concat([...Array(w).keys()]).find((i) => opaque(px, i % w, Math.floor(i / w)));
    if (edge !== undefined) {
      seamOp = attributedOp(attr, edge, owners);
    }
  }
  const palettePx = paletteLockPixels(px, attr);
  const paletteFirst = palettePx[ZERO], paletteOp = paletteFirst === undefined ? undefined : attributedOp(attr, paletteFirst, owners);
  const checks: RecipeLintCheck[] = [
    check("edgeClip", edge > D.edgeClipMax, "warn", edge, D.edgeClipMax, edge + " opaque px touch outer 1-px border (outline will clip)", "Inset the silhouette by 1 px.", { pixels: edgePx.slice(ZERO, D.maxMarks), ...(edgeOp === undefined ? {} : { opIndex: edgeOp }) }),
    check("floatIslands", islands > islandLimit, "warn", islands, islandLimit, islands + " disconnected island(s) detached from main silhouette", "Attach detached parts.", { pixels: comps.slice(ONE).flat().slice(ZERO, D.maxMarks), ...(islandOp === undefined || islandOp < ZERO ? {} : { opIndex: islandOp }) }),
    check("fillRatio", count > ZERO && (fill < fillMin || fill > D.fillMax), "warn", Number(fill.toFixed(3)), fill < fillMin ? fillMin : D.fillMax, "Silhouette fillRatio outside range", "Carve or thicken the silhouette."),
    check("footGap", !vfx && footGap !== null && (footGap > D.footGapMax || footGap < D.footGapMin), "warn", footGap ?? ZERO, footGap !== null && footGap < D.footGapMin ? D.footGapMin : D.footGapMax, "Sprite bottom misses the foot row", "Align the lowest authored row to foot[1].", footOp === undefined ? {} : { opIndex: footOp }),
    check("vfxGroundShadow", vfx && hasShadow, "warn", vfx && hasShadow ? ONE : ZERO, ZERO, "Emissive/VFX recipe declares a ground shadow", "Set shadow to []."),
    check("occludedOps", hidden.length > ZERO, "warn", hidden.length, ZERO, "Ops wrote pixels but own 0 final pixels", "Reorder the hidden op.", hidden[0] === undefined ? {} : { opIndex: hidden[0] }),
    check("mirrorWeaponTrap", mirrored.length > ZERO, "warn", mirrored.length, ZERO, "mirrorX used on weapon/held op", "Author each hand explicitly.", mirrored[0] === undefined ? {} : { opIndex: mirrored[0] }),
    check("contrastSpan", count > ZERO && span < D.contrastSpanMin, "warn", Number(span.toFixed(3)), D.contrastSpanMin, "Low value span", "Widen the value span."),
    check("readability1x", reasons.length > ZERO, "fail", reasons.length, ZERO, "1x readability gate failed: " + reasons.join(", "), "Fix the 1x face or weapon.", { reasons, pixels: readMarks.slice(ZERO, D.maxMarks), ...(readOp === undefined || readOp < ZERO ? {} : { opIndex: readOp }) }),
    check("outlineDoubles", doubles.length > ZERO, "warn", doubles.length, ZERO, doubles.length + " doubled outline px detected", "Remove the extra outline ring.", { pixels: doubles.slice(ZERO, D.maxMarks), ...(doubleOwner < ZERO ? {} : { opIndex: doubleOwner }) }),
    check("bgContrast", bgBad, "warn", bgValue, bgLimit, "Low contrast against stage background ramps", "Use a tinted outline or shift the rim.", { pixels: rim.slice(ZERO, D.maxMarks), ...(bgOp === undefined ? {} : { opIndex: bgOp }) }),
    check("frameJitter", jitterBad, "warn", jitterValue, jitterLimit, "Frame jitter exceeded (foot > 0 px or centroid > 1.5 px)", "Lock the ground pivot.", {}),
    check("tileSeam", seamBad, "fail", seamValue, ZERO, "Seamless tile edges do not wrap cleanly", "Bake the seamless wrap.", seamOp === undefined ? {} : { opIndex: seamOp }),
    check("paletteLock", palettePx.length > ZERO, "fail", palettePx.length, ZERO, "Pixel colour outside locked palette", "Snap the pixel to the nearest ramp stop.", { pixels: palettePx.slice(ZERO, D.maxMarks), ...(paletteOp === undefined ? {} : { opIndex: paletteOp }) }),
    check("sdfBoundsHint", missingBounds.length > ZERO, "info", missingBounds.length, ZERO, "Large shape op omits bounds", "Add tight bounds.", missingBounds[0] === undefined ? {} : { opIndex: missingBounds[0] }),
  ];
  const hinted = checks.map((c) => c.level === "pass" ? c : { ...c, fixHint: fixHintFor(c, foot, y1, fill, hidden, fillMin) });
  const tripped = checks.filter((c) => c.level === "warn" || c.level === "fail");
  const score = Math.max(ZERO, D.scoreMax - tripped.reduce((sum, c) => sum + (c.level === "fail" ? D.failPenalty : D.warnPenalty), ZERO));
  return {
    kind: "recipe-lint", formatVersion: 1, ok: tripped.length === ZERO, recipeRef: String(raw["id"]) + "@" + String(raw["version"]), score,
    metrics: {
      bbox, fillRatio: Number(fill.toFixed(3)), footGapPx: footGap, contrastSpan: Number(span.toFixed(3)),
      uniqueColors: colours.size, outlineDoubles: doubles.length, orphanPixelCount: health.metrics.orphanPixelCount, occludedOps: hidden,
      faceReadability1x: { checked: read?.face.checked ?? READ_UNCHECKED, pass: read?.face.pass ?? READ_PASS, reasons: read?.face.reasons ?? NO_REASONS },
      weaponReadability1x: { checked: read?.weapon.checked ?? READ_UNCHECKED, pass: read?.weapon.pass ?? READ_PASS, reasons: read?.weapon.reasons ?? NO_REASONS },
      interFrameCentroidJitterPx: centroidJitter, interFrameFootJitterPx: footJitter,
    },
    checks: hinted,
  };
}
