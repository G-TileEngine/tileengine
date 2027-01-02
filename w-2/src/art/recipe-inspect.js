import { at } from "./blocks.js";
import { bakeRecipe,                                                                                 } from "./recipe-bake.js";
import { validateArtRecipe,                                   } from "./recipe-validate.js";
/** Sentinel op-ID for transparent, never painted, or outline pixels (added by colourise, never an authored op). */
export const NO_OP = -1;
export const OP_ROLE_NONE = "none";
const ALPHA_OFFSET = 3, RGBA_STRIDE = 4, ALPHA_CLEAR = 0, ZERO_PIXELS = 0;
                                                                                                                    
/** One recipe op: index is its position in ops (also its op-ID); paintedPixels counts in-canvas writes when it ran; visiblePixels and bbox describe the pixels it still owns in the final opIndex. */
                                                                                                                                                                                                                                                                    
/** opIndex: Int16Array(w * h), value = index of the op that last painted the pixel, NO_OP = transparent / never painted / outline. */
                                                                                                                                      
                                                                                                                                 
                                                                                                          
const NO_MAT                = null;
const cell = (buf                         , i        )         => {
  const v = buf[i];
  return v === undefined ? NO_OP : v;
};
function createSink(ops                        )                                                                              {
  let w = 0, h = 0, cur = NO_OP, opIndex = new Int16Array(0);
  const tally          = ops.map(() => ({ painted: ZERO_PIXELS, visible: ZERO_PIXELS, minX: 0, minY: 0, maxX: 0, maxY: 0 }));
  const sink                  = {
    start(sw, sh)       {
      w = sw;
      h = sh;
      opIndex = new Int16Array(w * h).fill(NO_OP);
    },
    beginOp(index)       {
      cur = index;
    },
    wrote(i)       {
      if (i < 0 || i >= opIndex.length || cur === NO_OP) return;
      opIndex[i] = cur;
      at(tally, cur).painted += 1;
    },
    cleared(i)       {
      if (i < 0 || i >= opIndex.length) return;
      opIndex[i] = NO_OP;
    },
  };
  const finish = (rgba            )                => {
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
    const table = ops.map((op, index)         => {
      const t = at(tally, index), bbox = t.visible === ZERO_PIXELS ? null : { minX: t.minX, minY: t.minY, maxX: t.maxX, maxY: t.maxY };
      return { id: index, index, op: op.op, mat: "mat" in op ? op.mat : NO_MAT, role: OP_ROLE_NONE, paintedPixels: t.painted, visiblePixels: t.visible, bbox };
    });
    return { w, h, opIndex, ops: table };
  };
  return { sink, finish };
}
/** Inspect-only bake: the same pixels as bakeRecipe plus the per-pixel op-ID attribution and op table. Never cached, never stored. */
export function bakeRecipeInspect(doc         , params                               , seed                    , tile        )                {
  const checked = validateArtRecipe(doc);
  if (!checked.ok) return checked;
  const tracker = createSink(checked.recipe.ops), result             = bakeRecipe(doc, params, seed, tile, tracker.sink);
  if (!result.ok) return result;
  return { ok: true, baked: result.baked, attribution: tracker.finish(result.baked.rgba) };
}
/** The op that owns pixel (x, y), or null for out-of-bounds, transparent, never painted, or outline pixels. */
export function opAt(attr               , x        , y        )                {
  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= attr.w || y >= attr.h) return null;
  const owner = cell(attr.opIndex, y * attr.w + x);
  return owner === NO_OP ? null : at(attr.ops, owner);
}
export const opSummary = (attr               )                    => attr.ops;
/** Ops that painted at least one pixel but own none in the final map (fully covered by later ops). */
export const occludedOps = (attr               )                    => attr.ops.filter((o) => o.paintedPixels > ZERO_PIXELS && o.visiblePixels === ZERO_PIXELS);
