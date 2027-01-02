import { CLIP_OFFSET_DEFAULT, DEFAULT_CLIP_HIT_STOP, RECIPE_ATLAS_MAX_SIDE, RECIPE_CLIP_DEFAULTS } from "../types/art-recipe-v2-grammar.ts";
import { bakeRecipe, type BakedRecipe, type RecipeParamValues, type RecipeWarning } from "./recipe-bake.ts";
import { validateArtRecipe, type RecipeFail } from "./recipe-validate.ts";
import type { Shadow } from "./sprite.ts";

export { CLIP_OFFSET_DEFAULT, DEFAULT_CLIP_HIT_STOP, RECIPE_ATLAS_MAX_SIDE, RECIPE_CLIP_DEFAULTS };
export type ClipHitStop = "freeze" | "step";
export type AtlasFrame = { readonly name: string; readonly x: number; readonly y: number; readonly w: number; readonly h: number };
export type AtlasClip = { readonly name: string; readonly frames: readonly number[]; readonly fps?: number; readonly ms?: readonly number[]; readonly loop?: boolean; readonly hitStop?: ClipHitStop; readonly offsets?: readonly (readonly [number, number])[] };
export type BakedAtlas = { readonly w: number; readonly h: number; readonly rgba: Uint8Array; readonly anchor: readonly [number, number]; readonly k: number; readonly shadow: readonly Shadow[]; readonly frames: readonly AtlasFrame[]; readonly clips: readonly AtlasClip[]; readonly warnings: readonly RecipeWarning[] };
export type AtlasBakeResult = { readonly ok: true; readonly atlas: BakedAtlas } | RecipeFail | { readonly ok: false; readonly code: "invalidValue"; readonly reason: string };

type Obj = Record<string, unknown>;
type PackedRect = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
const ZERO_DIM = 0, NOT_FOUND = -1, EMPTY_PARAMS: RecipeParamValues = {};
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const sameBytes = (a: Uint8Array, b: Uint8Array): boolean => a.byteLength === b.byteLength && a.every((v, i) => v === b[i]);

export function packShelf(boxes: readonly { readonly w: number; readonly h: number }[]): { readonly w: number; readonly h: number; readonly rects: readonly PackedRect[] } | null {
  const order = boxes.map((_b, i) => i).sort((a, b) => (boxes[b]?.h ?? ZERO_DIM) - (boxes[a]?.h ?? ZERO_DIM) || a - b);
  const rects: PackedRect[] = new Array<PackedRect>(boxes.length);
  let x = 0, y = 0, shelfH = 0, atlasW = 0;
  for (const idx of order) {
    const box = boxes[idx];
    if (box === undefined || box.w > RECIPE_ATLAS_MAX_SIDE || box.h > RECIPE_ATLAS_MAX_SIDE) return null;
    if (x > 0 && x + box.w > RECIPE_ATLAS_MAX_SIDE) {
      y += shelfH;
      x = 0;
      shelfH = 0;
    }
    if (y + box.h > RECIPE_ATLAS_MAX_SIDE) return null;
    rects[idx] = { x, y, w: box.w, h: box.h };
    x += box.w;
    atlasW = Math.max(atlasW, x);
    shelfH = Math.max(shelfH, box.h);
  }
  const atlasH = y + shelfH;
  return atlasW > RECIPE_ATLAS_MAX_SIDE || atlasH > RECIPE_ATLAS_MAX_SIDE ? null : { w: atlasW, h: atlasH, rects };
}

export function bakeRecipeClips(doc: unknown, params?: RecipeParamValues, seed?: number, tile = 32): AtlasBakeResult {
  const checked = validateArtRecipe(doc);
  if (!checked.ok) return checked;
  const raw = checked.recipe as unknown as Obj, clipsRaw = raw["clips"];
  if (!isObj(clipsRaw) || Object.keys(clipsRaw).length === 0) return { ok: false, code: "recipeInvalid", reason: "clips required" };
  const baseRes = bakeRecipe(checked.recipe, params, seed, tile);
  if (!baseRes.ok) return baseRes;
  const anchor = baseRes.baked.foot, rootCopy: Obj = { ...raw };
  delete rootCopy["clips"];
  const unique: { readonly name: string; readonly baked: BakedRecipe }[] = [], buckets = new Map<string, number[]>(), clips: AtlasClip[] = [];
  for (const name of Object.keys(clipsRaw).sort()) {
    const cl = clipsRaw[name] as Obj, rawFrames = cl["frames"] as readonly Obj[];
    const stepIndices: number[] = [], stepOffsets: [number, number][] = [], stepMs: number[] = [];
    const clipFoot = Array.isArray(cl["foot"]) ? cl["foot"] : undefined;
    const clipMs = typeof cl["ms"] === "number" ? cl["ms"] : undefined;
    const clipMsArr = Array.isArray(cl["ms"]) ? (cl["ms"] as readonly number[]) : undefined;
    const clipFps = typeof cl["fps"] === "number" ? cl["fps"] : undefined;
    const useMs = clipMs !== undefined || clipMsArr !== undefined || rawFrames.some((fr) => typeof fr["ms"] === "number");
    const defaultMs = Math.max(1, Math.round(1000 / (clipFps ?? RECIPE_CLIP_DEFAULTS.fps)));
    for (let j = 0; j < rawFrames.length; j++) {
      const fr = rawFrames[j] as Obj, frameDoc: Obj = { ...rootCopy };
      if (fr["ops"] !== undefined) {
        frameDoc["ops"] = fr["ops"];
      }
      if (cl["size"] !== undefined) {
        frameDoc["size"] = cl["size"];
      }
      const useFoot = fr["foot"] ?? clipFoot;
      if (useFoot !== undefined) {
        frameDoc["foot"] = useFoot;
      }
      const fParams: RecipeParamValues | undefined = isObj(fr["params"]) ? { ...(params ?? EMPTY_PARAMS), ...(fr["params"] as RecipeParamValues) } : params;
      const fRes = bakeRecipe(frameDoc, fParams, seed, tile);
      if (!fRes.ok) return fRes;
      const fb = fRes.baked, bKey = `${fb.w}x${fb.h}:${fb.foot[0]},${fb.foot[1]}`, hit = buckets.get(bKey), list = hit === undefined ? [] : hit;
      let found = list.find((idx) => unique[idx] !== undefined && sameBytes(unique[idx].baked.rgba, fb.rgba)) ?? NOT_FOUND;
      if (found < 0) {
        found = unique.length;
        unique.push({ name: `${name}_${j}`, baked: fb });
        list.push(found);
        buckets.set(bKey, list);
      }
      stepIndices.push(found);
      const rawOff = fr["offset"];
      const ox = Array.isArray(rawOff) && typeof rawOff[0] === "number" ? rawOff[0] : CLIP_OFFSET_DEFAULT[0];
      const oy = Array.isArray(rawOff) && typeof rawOff[1] === "number" ? rawOff[1] : CLIP_OFFSET_DEFAULT[1];
      stepOffsets.push([ox + (anchor[0] - fb.foot[0]), oy + (anchor[1] - fb.foot[1])]);
      if (useMs) {
        stepMs.push(typeof fr["ms"] === "number" ? fr["ms"] : (clipMsArr !== undefined ? (clipMsArr[Math.min(j, clipMsArr.length - 1)] ?? defaultMs) : (clipMs ?? defaultMs)));
      }
    }
    const anyOffset = stepOffsets.some(([ox, oy]) => ox !== 0 || oy !== 0);
    const hitStop = cl["hitStop"] === "freeze" || cl["hitStop"] === "step" ? cl["hitStop"] : undefined;
    clips.push({ name, frames: stepIndices, ...(useMs ? { ms: stepMs } : { fps: clipFps ?? RECIPE_CLIP_DEFAULTS.fps }), loop: (cl["loop"] as boolean | undefined) ?? RECIPE_CLIP_DEFAULTS.loop, ...(hitStop !== undefined ? { hitStop } : {}), ...(anyOffset ? { offsets: stepOffsets } : {}) });
  }
  const packed = packShelf(unique.map((u) => ({ w: u.baked.w, h: u.baked.h })));
  if (packed === null) return { ok: false, code: "recipeOverBudget", reason: "clip atlas exceeds 1024x1024" };
  const rgba = new Uint8Array(packed.w * packed.h * 4), frames: AtlasFrame[] = [];
  for (let i = 0; i < unique.length; i++) {
    const u = unique[i], r = packed.rects[i];
    if (u === undefined || r === undefined) continue;
    frames.push({ name: u.name, x: r.x, y: r.y, w: r.w, h: r.h });
    for (let row = 0; row < r.h; row++) {
      rgba.set(u.baked.rgba.subarray(row * r.w * 4, (row + 1) * r.w * 4), ((r.y + row) * packed.w + r.x) * 4);
    }
  }
  return { ok: true, atlas: { w: packed.w, h: packed.h, rgba, anchor, k: baseRes.baked.k, shadow: baseRes.baked.shadow, frames, clips, warnings: [...baseRes.baked.warnings] } };
}
export type ClipLike = { readonly frames: readonly number[]; readonly hitStop?: unknown; readonly offsets?: unknown };
const isOffsetPair = (v: unknown): v is readonly [number, number] => Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && Number.isSafeInteger(v[0]) && typeof v[1] === "number" && Number.isSafeInteger(v[1]);
export function clipHitStop(clip: ClipLike): { readonly hitStop: ClipHitStop; readonly invalid: boolean } {
  if (!Object.hasOwn(clip, "hitStop") || clip.hitStop === undefined) return { hitStop: DEFAULT_CLIP_HIT_STOP, invalid: false };
  if (clip.hitStop === "freeze" || clip.hitStop === "step") return { hitStop: clip.hitStop, invalid: false };
  return { hitStop: DEFAULT_CLIP_HIT_STOP, invalid: true };
}
export function clipOffsets(clip: ClipLike): { readonly offsets: readonly (readonly [number, number])[]; readonly invalid: boolean } {
  const fallback = (): readonly (readonly [number, number])[] => clip.frames.map(() => CLIP_OFFSET_DEFAULT);
  if (!Object.hasOwn(clip, "offsets") || clip.offsets === undefined) return { offsets: fallback(), invalid: false };
  if (!Array.isArray(clip.offsets) || clip.offsets.length !== clip.frames.length || !clip.offsets.every(isOffsetPair)) return { offsets: fallback(), invalid: true };
  return { offsets: clip.offsets.map((pair) => [pair[0], pair[1]] as const), invalid: false };
}
export function clipStepOffset(clip: ClipLike | undefined, step: number, flipX = false): readonly [number, number] {
  if (clip === undefined || step < 0 || step >= clip.frames.length) return CLIP_OFFSET_DEFAULT;
  const pair = clipOffsets(clip).offsets[step] ?? CLIP_OFFSET_DEFAULT;
  return flipX ? [pair[0] === 0 ? 0 : -pair[0], pair[1]] : pair;
}
