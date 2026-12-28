import { at } from "./blocks.ts";
import { bakeRecipe, type AttributionSink, type BakedRecipe, type BakeResult, type RecipeParamValues } from "./recipe-bake.ts";
import { validateArtRecipe, type ArtRecipeOp, type RecipeFail } from "./recipe-validate.ts";
/** Sentinel op-ID for transparent, never painted, or outline pixels (added by colourise, never an authored op). */
export const NO_OP = -1;
export const OP_ROLE_NONE = "none";
const ALPHA_OFFSET = 3, RGBA_STRIDE = 4, ALPHA_CLEAR = 0, ZERO_PIXELS = 0;
export type OpBbox = { readonly minX: number; readonly minY: number; readonly maxX: number; readonly maxY: number };
/** One recipe op: index is its position in ops (also its op-ID); paintedPixels counts in-canvas writes when it ran; visiblePixels and bbox describe the pixels it still owns in the final opIndex. */
export type OpMeta = { readonly id: number; readonly index: number; readonly op: ArtRecipeOp["op"]; readonly mat: string | null; readonly role: typeof OP_ROLE_NONE; readonly paintedPixels: number; readonly visiblePixels: number; readonly bbox: OpBbox | null };
/** opIndex: Int16Array(w * h), value = index of the op that last painted the pixel, NO_OP = transparent / never painted / outline. */
export type OpAttribution = { readonly w: number; readonly h: number; readonly opIndex: Int16Array; readonly ops: readonly OpMeta[] };
export type InspectResult = { readonly ok: true; readonly baked: BakedRecipe; readonly attribution: OpAttribution } | RecipeFail;
type Tally = { painted: number; visible: number; minX: number; minY: number; maxX: number; maxY: number };
const NO_MAT: string | null = null;
const cell = (buf: Int16Array | Uint8Array, i: number): number => {
  const v = buf[i];
  return v === undefined ? NO_OP : v;
};
function createSink(ops: readonly ArtRecipeOp[]): { readonly sink: AttributionSink, finish(rgba: Uint8Array): OpAttribution } {
  let w = 0, h = 0, cur = NO_OP, opIndex = new Int16Array(0);
  const tally: Tally[] = ops.map(() => ({ painted: ZERO_PIXELS, visible: ZERO_PIXELS, minX: 0, minY: 0, maxX: 0, maxY: 0 }));
  const sink: AttributionSink = {
    start(sw, sh): void {
      w = sw;
      h = sh;
      opIndex = new Int16Array(w * h).fill(NO_OP);
    },
    beginOp(index): void {
      cur = index;
    },
    wrote(i): void {
      if (i < 0 || i >= opIndex.length || cur === NO_OP) return;
      opIndex[i] = cur;
      at(tally, cur).painted += 1;
    },
    cleared(i): void {
      if (i < 0 || i >= opIndex.length) return;
      opIndex[i] = NO_OP;
    },
  };
  const finish = (rgba: Uint8Array): OpAttribution => {
    for (let i = 0; i < opIndex.length; i++) {
      if (cell(rgba, i * RGBA_STRIDE + ALPHA_OFFSET) === ALPHA_CLEAR) {
        opIndex[i] = NO_OP;
      }
      const owner = cell(opIndex, i);
      if (owner === NO_OP) continue;
      const t = at(tally, owner), x = i % w, y = Math.floor(i / w);
      t.minX = t.visible === ZERO_PIXELS ? x : Math.min(t.minX, x);
      t.maxX = t.visible === ZERO_PIXELS ? x : Math.max(t.maxX, x);
      t.minY = t.visible === ZERO_PIXELS ? y : Math.min(t.minY, y);
      t.maxY = t.visible === ZERO_PIXELS ? y : Math.max(t.maxY, y);
      t.visible += 1;
    }
    const table = ops.map((op, index): OpMeta => {
      const t = at(tally, index), bbox = t.visible === ZERO_PIXELS ? null : { minX: t.minX, minY: t.minY, maxX: t.maxX, maxY: t.maxY };
      return { id: index, index, op: op.op, mat: "mat" in op ? op.mat : NO_MAT, role: OP_ROLE_NONE, paintedPixels: t.painted, visiblePixels: t.visible, bbox };
    });
    return { w, h, opIndex, ops: table };
  };
  return { sink, finish };
}
/** Inspect-only bake: the same pixels as bakeRecipe plus the per-pixel op-ID attribution and op table. Never cached, never stored. */
export function bakeRecipeInspect(doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): InspectResult {
  const checked = validateArtRecipe(doc);
  if (!checked.ok) return checked;
  const tracker = createSink(checked.recipe.ops), result: BakeResult = bakeRecipe(doc, params, seed, tile, tracker.sink);
  if (!result.ok) return result;
  return { ok: true, baked: result.baked, attribution: tracker.finish(result.baked.rgba) };
}
/** The op that owns pixel (x, y), or null for out-of-bounds, transparent, never painted, or outline pixels. */
export function opAt(attr: OpAttribution, x: number, y: number): OpMeta | null {
  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= attr.w || y >= attr.h) return null;
  const owner = cell(attr.opIndex, y * attr.w + x);
  return owner === NO_OP ? null : at(attr.ops, owner);
}
export const opSummary = (attr: OpAttribution): readonly OpMeta[] => attr.ops;
/** Ops that painted at least one pixel but own none in the final map (fully covered by later ops). */
export const occludedOps = (attr: OpAttribution): readonly OpMeta[] => attr.ops.filter((o) => o.paintedPixels > ZERO_PIXELS && o.visiblePixels === ZERO_PIXELS);
