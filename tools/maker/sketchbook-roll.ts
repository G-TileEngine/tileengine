import { pickVariant, rollVariants, type RecipeParamValues, type RollResult, type VariantCandidate } from "../../src/art/index.ts";
import { esc } from "./html.ts";
import { drawThumb, type Canvas2DLike, type PickerHost } from "./sketchbook-picker.ts";
export type RollPickOutcome = { readonly tag: "picked"; readonly seed: number; readonly params: RecipeParamValues; readonly slot: number } | { readonly tag: "flagged"; readonly reason: string } | { readonly tag: "none" };
export const SB_ROLL_DEFAULTS = { thumbPx: 44, zero: 0, one: 1, noReason: "flagged by art checks" } as const;
const D = SB_ROLL_DEFAULTS, EMPTY = "";
export const runRoll4 = (doc: unknown, params: RecipeParamValues | undefined, seed: number, tile: number): RollResult => rollVariants(doc, params, seed, tile);
export function pickRollSlot(roll: RollResult | null, slot: number): RollPickOutcome {
  if (roll === null || !roll.ok) return { tag: "none" };
  const cand = roll.variants[slot];
  if (cand === undefined) return { tag: "none" };
  if (!cand.keeper) {
    const detail = cand.reasons.length > D.zero ? cand.reasons.join(", ") : D.noReason;
    return { tag: "flagged", reason: "Variant " + String(slot + D.one) + ": " + detail };
  }
  const picked = pickVariant(roll, slot);
  return picked === null ? { tag: "none" } : { tag: "picked", seed: picked.seed, params: picked.params, slot };
}
const cardHtml = (v: VariantCandidate, picked: number | null): string => {
  const dimAttr = v.keeper ? EMPTY : ' data-dim="1"', badge = v.keeper ? "✓" : "✕", pressed = picked === v.slot ? "true" : "false";
  const label = "Variant " + String(v.slot + D.one) + (v.keeper ? ", keeper" : ", flagged");
  return '<button type="button" class="pick"' + dimAttr + ' data-act="sb:roll:pick:' + String(v.slot) + '" aria-pressed="' + pressed + '" aria-label="' + esc(label) + '"><span class="sb-roll-top"><span>' + String(v.slot + D.one) + '</span><span class="sb-roll-mark" aria-hidden="true">' + badge + '</span></span><canvas data-sb-roll="' + String(v.slot) + '" width="' + String(D.thumbPx) + '" height="' + String(D.thumbPx) + '"></canvas></button>';
};
export function rollStripHtml(roll: RollResult | null, picked: number | null, note: string | null): string {
  if (roll === null) return EMPTY;
  if (!roll.ok) return '<p class="sb-note" role="alert">' + esc(roll.reason) + "</p>";
  const cards = roll.variants.map((v) => cardHtml(v, picked)).join(EMPTY);
  const noteHtml = note === null ? EMPTY : '<p class="sb-roll-note" role="status">' + esc(note) + "</p>";
  return '<section class="sb-roll-wrap" aria-label="Roll 4 Variants"><div class="sb-roll-strip">' + cards + "</div>" + noteHtml + "</section>";
}
const drawTo = (root: PickerHost, sel: string, w: number, h: number, rgba: Uint8Array): void => {
  const el = root.querySelector(sel) as { getContext?: (k: "2d") => Canvas2DLike | null } | null;
  const ctx = el !== null && typeof el.getContext === "function" ? el.getContext("2d") : null;
  if (ctx !== null) {
    drawThumb(ctx, { w, h, rgba, foot: [D.zero, D.zero], k: D.one, shadow: [], warnings: [] }, D.thumbPx);
  }
};
export function mountRoll(root: PickerHost, roll: RollResult | null): void {
  if (roll !== null && roll.ok) {
    for (const v of roll.variants) {
      drawTo(root, 'canvas[data-sb-roll="' + String(v.slot) + '"]', v.w, v.h, v.rgba);
    }
  }
}
