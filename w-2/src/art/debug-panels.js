import { lintArtHealth } from "./art-health-2.js";
import { ART_HEALTH_DEFAULTS } from "./art-health.js";
import { PALETTE, rgb,          } from "./palette.js";
import { recipeReadGate } from "./recipe-lint.js";
import { gateReadability1x } from "./readability.js";
import { bakeRecipeInspect, NO_OP } from "./recipe-inspect.js";
import { RECIPE_DEFAULT_SEED, RECIPE_MAX_DIM, validateArtRecipe,                 } from "./recipe-validate.js";
import {                        } from "./recipe-bake.js";
import { mulberry32, rollVaryParams } from "./recipe-vary.js";
export { mulberry32 };
import { sha256Hex } from "./ref-palette.js";
                                                                                                
                                                                                                       
                                                                                                                     
                                                                                       
                                                                   
                                                                                               
                                                                                                                                                                                                                                                                                        
                                                                                                                                            
                                                                                                                          
export const DEBUG_PANEL_DEFAULTS = {
  variantsCount: 4, zoom: 4, panelGap: 1, maxSide: RECIPE_MAX_DIM, valueShadowMax: 85, valueMidMax: 170,
  greyShadow: 48, greyMid: 128, greyHighlight: 220, onionMix: 0.5, opSalt: 0x9e3779b1, hashWordHex: 8,
}         ;
const D = DEBUG_PANEL_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3, OPAQUE = 255, SHIFT = 16;
const NO_HEX = "#5e7a26", LIGHT      = rgb("#f2eef0"), BLACK      = rgb("#000000"), STAGE      = rgb(PALETTE.ramps["grass"]?.[4] ?? NO_HEX);
const CROSS      = rgb("#d03a2e"), PREV_TINT      = rgb("#d03a2e"), NEXT_TINT      = rgb("#3a66c8"), MARK      = rgb("#e86a9a");
const NO_PARAMS                    = {}, NULL_TEXT = "null";
const byteAt = (b            , i        )         => b[i] ?? ZERO;
const usable = (px             )          => Number.isInteger(px.w) && Number.isInteger(px.h) && px.w > ZERO && px.h > ZERO && px.w <= D.maxSide && px.h <= D.maxSide && px.rgba.length >= px.w * px.h * STRIDE;
const empty = (id         )             => ({ id, w: ZERO, h: ZERO, rgba: new Uint8Array(ZERO) });
const opaque = (px             , x        , y        )          => byteAt(px.rgba, (y * px.w + x) * STRIDE + ALPHA) > ZERO;
const put = (out            , i        , c     , a        )       => out.set([c[ZERO], c[ONE], c[2], a], i);
function fill(out            , c     , a        )       {
  for (let i = ZERO; i < out.length; i += STRIDE) put(out, i, c, a);
}
const colourAt = (px             , i        )      => [byteAt(px.rgba, i), byteAt(px.rgba, i + ONE), byteAt(px.rgba, i + 2)];
const lumaAt = (px             , i        )         => {
  const c = colourAt(px, i);
  return ART_HEALTH_DEFAULTS.lumaR * c[ZERO] + ART_HEALTH_DEFAULTS.lumaG * c[ONE] + ART_HEALTH_DEFAULTS.lumaB * c[2];
};
export function panelSilhouette(px             )             {
  if (!usable(px)) return empty("silhouette");
  const rgba = new Uint8Array(px.w * px.h * STRIDE);
  fill(rgba, LIGHT, OPAQUE);
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (opaque(px, x, y)) {
        put(rgba, (y * px.w + x) * STRIDE, BLACK, OPAQUE);
      }
    }
  }
  return { id: "silhouette", w: px.w, h: px.h, rgba };
}
export function panelValueCheck(px             )             {
  if (!usable(px)) return empty("valueCheck");
  const rgba = new Uint8Array(px.w * px.h * STRIDE);
  fill(rgba, LIGHT, OPAQUE);
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (!opaque(px, x, y)) continue;
      const l = lumaAt(px, (y * px.w + x) * STRIDE), g = l < D.valueShadowMax ? D.greyShadow : l < D.valueMidMax ? D.greyMid : D.greyHighlight;
      put(rgba, (y * px.w + x) * STRIDE, [g, g, g], OPAQUE);
    }
  }
  return { id: "valueCheck", w: px.w, h: px.h, rgba };
}
function blit(dst            , dw        , px             , ox        , oy        , zoom        )       {
  for (let y = ZERO; y < px.h * zoom; y++) {
    for (let x = ZERO; x < px.w * zoom; x++) {
      const sx = Math.floor(x / zoom), sy = Math.floor(y / zoom);
      if (!opaque(px, sx, sy)) continue;
      put(dst, ((oy + y) * dw + ox + x) * STRIDE, colourAt(px, (sy * px.w + sx) * STRIDE), OPAQUE);
    }
  }
}
export function panelStageZoom(px             )             {
  if (!usable(px)) return empty("stageZoom");
  const w = px.w + D.panelGap + px.w * D.zoom, h = px.h * D.zoom, rgba = new Uint8Array(w * h * STRIDE);
  fill(rgba, STAGE, OPAQUE);
  blit(rgba, w, px, ZERO, ZERO, ONE);
  blit(rgba, w, px, px.w + D.panelGap, ZERO, D.zoom);
  return { id: "stageZoom", w, h, rgba };
}
function ghost(rgba            , px             , frame                         , tint     )       {
  if (frame === undefined || frame.w !== px.w || frame.h !== px.h || !usable(frame)) return;
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (!opaque(frame, x, y) || opaque(px, x, y)) continue;
      const c = colourAt(frame, (y * px.w + x) * STRIDE), mix = (k           )         => Math.round(c[k] * (ONE - D.onionMix) + tint[k] * D.onionMix);
      put(rgba, (y * px.w + x) * STRIDE, [mix(ZERO), mix(ONE), mix(2)], OPAQUE);
    }
  }
}
export function panelOnionFoot(px             , foot                           , frames              )             {
  if (!usable(px)) return empty("onionFoot");
  const rgba = new Uint8Array(px.w * px.h * STRIDE);
  ghost(rgba, px, frames?.prev, PREV_TINT);
  ghost(rgba, px, frames?.next, NEXT_TINT);
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (opaque(px, x, y)) {
        put(rgba, (y * px.w + x) * STRIDE, colourAt(px, (y * px.w + x) * STRIDE), byteAt(px.rgba, (y * px.w + x) * STRIDE + ALPHA));
      }
    }
  }
  const fx = Math.trunc(foot[ZERO]), fy = Math.trunc(foot[ONE]);
  if (fx >= ZERO && fx < px.w) {
    for (let y = ZERO; y < px.h; y++) put(rgba, (y * px.w + fx) * STRIDE, CROSS, OPAQUE);
  }
  if (fy >= ZERO && fy < px.h) {
    for (let x = ZERO; x < px.w; x++) put(rgba, (fy * px.w + x) * STRIDE, CROSS, OPAQUE);
  }
  return { id: "onionFoot", w: px.w, h: px.h, rgba };
}
export function opColour(index        )      {
  let v = Math.imul(index + ONE, D.opSalt) >>> ZERO;
  v ^= v >>> 15;
  const ch = (shift        )         => 48 + ((v >>> shift) & 191);
  return [ch(ZERO), ch(8), ch(SHIFT)];
}
export function panelOpId(attr         )             {
  const ok = Number.isInteger(attr.w) && Number.isInteger(attr.h) && attr.w > ZERO && attr.h > ZERO && attr.w <= D.maxSide && attr.h <= D.maxSide && attr.opIndex.length >= attr.w * attr.h;
  if (!ok) return empty("opId");
  const rgba = new Uint8Array(attr.w * attr.h * STRIDE);
  for (let i = ZERO; i < attr.w * attr.h; i++) {
    const owner = attr.opIndex[i] ?? NO_OP;
    if (owner !== NO_OP) {
      put(rgba, i * STRIDE, opColour(owner), OPAQUE);
    }
  }
  return { id: "opId", w: attr.w, h: attr.h, rgba };
}
export function panelLintOverlay(px             , marks                      )             {
  if (!usable(px)) return empty("lintOverlay");
  const rgba = px.rgba.slice(ZERO, px.w * px.h * STRIDE);
  for (const m of marks) {
    if (!Number.isInteger(m.x) || !Number.isInteger(m.y) || m.x < ZERO || m.y < ZERO || m.x >= px.w || m.y >= px.h) continue;
    put(rgba, (m.y * px.w + m.x) * STRIDE, MARK, OPAQUE);
  }
  return { id: "lintOverlay", w: px.w, h: px.h, rgba };
}
export function debugPanels(px             , foot                           , frames              )                        {
  return [panelSilhouette(px), panelValueCheck(px), panelStageZoom(px), panelOnionFoot(px, foot, frames)];
}
export function canonicalJson(v         )         {
  if (Array.isArray(v)) return "[" + v.map((e         ) => canonicalJson(e)).join(",") + "]";
  if (v !== null && typeof v === "object") {
    const o = v                           ;
    return "{" + Object.keys(o).sort().filter((k) => o[k] !== undefined).map((k) => JSON.stringify(k) + ":" + canonicalJson(o[k])).join(",") + "}";
  }
  const text = JSON.stringify(v);
  return text === undefined ? NULL_TEXT : text;
}
export const recipeCanonicalHash = (doc         )         => sha256Hex(new TextEncoder().encode(canonicalJson(doc)));
export function variantSeed(canonicalHash        , baseSeed        , slot        )         {
  const hex = sha256Hex(new TextEncoder().encode(canonicalHash + ":" + String(baseSeed) + ":" + String(slot)));
  return Number.parseInt(hex.slice(ZERO, D.hashWordHex), SHIFT);
}
const NO_GATE_REASONS                    = [], GATE_SKIPPED = { pass: true, reasons: NO_GATE_REASONS }         ;
export function rollVariants(doc         , params                               , seed                    , tile        )             {
  const checked = validateArtRecipe(doc);
  if (!checked.ok) return checked;
  const baseSeed = seed === undefined ? RECIPE_DEFAULT_SEED : seed >>> ZERO, canonicalHash = recipeCanonicalHash(doc), given = params ?? NO_PARAMS;
  const gate = recipeReadGate(doc), variants                     = [];
  for (let slot = ZERO; slot < D.variantsCount; slot++) {
    const vs = variantSeed(canonicalHash, baseSeed, slot), slotParams = rollVaryParams(checked.recipe, given, vs);
    const seen = bakeRecipeInspect(checked.recipe, slotParams, vs, tile);
    if (!seen.ok) return seen;
    const health = lintArtHealth(seen.baked, seen.attribution), read = gate.run ? gateReadability1x(seen.baked, seen.attribution, { roles: gate.roles }) : GATE_SKIPPED;
    const reasons = [...health.findings.filter((f) => f.severity !== "info").map((f) => f.code), ...read.reasons];
    variants.push({ slot, seed: vs, params: slotParams, rgba: seen.baked.rgba, w: seen.baked.w, h: seen.baked.h, keeper: health.ok && read.pass, reasons });
  }
  return { ok: true, canonicalHash, variants };
}
export function pickVariant(roll            , slot        )                     {
  if (!roll.ok) return null;
  const v = roll.variants[slot];
  return v === undefined ? null : { seed: v.seed, params: { ...v.params } };
}
