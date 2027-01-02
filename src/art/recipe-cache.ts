import { RECIPE_ATLAS_CACHE_MAX } from "../types/art-recipe-v2-grammar.ts";
import { bakeRecipe, canonicalParams, type BakedRecipe, type BakeResult, type RecipeParamValues } from "./recipe-bake.ts";
import { bakeRecipeClips, type AtlasBakeResult, type AtlasClip, type BakedAtlas } from "./recipe-clips.ts";
import { RECIPE_DEFAULT_SEED, validateArtRecipe } from "./recipe-validate.ts";
import type { Shadow } from "./sprite.ts";
export { RECIPE_ATLAS_CACHE_MAX };
export const RECIPE_CACHE_MAX_ENTRIES = 64, RECIPE_CACHE_MAX_BYTES = 8 * 1024 * 1024, RECIPE_ATLAS_CACHE_MAX_BYTES = 32 * 1024 * 1024;
export type RecipeCacheStats = { readonly hits: number; readonly misses: number; readonly entries: number; readonly bytes: number };
export type RecipeCache = { getOrBake(ref: string, doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): BakeResult; stats(): RecipeCacheStats; clear(): void };
const cloneShadow = (s: Shadow): Shadow => (s[0] === "e" ? ["e", s[1], s[2], s[3], s[4]] : ["p", s[1].map(([x, y]) => [x, y] as const)]);
const cloneBaked = (b: BakedRecipe): BakedRecipe => ({ w: b.w, h: b.h, rgba: new Uint8Array(b.rgba), foot: [b.foot[0], b.foot[1]], k: b.k, shadow: b.shadow.map(cloneShadow), warnings: b.warnings.map((w) => ({ ...w })) });
export function createRecipeCache(maxEntries = RECIPE_CACHE_MAX_ENTRIES, maxBytes = RECIPE_CACHE_MAX_BYTES): RecipeCache {
  const store = new Map<string, BakedRecipe>();
  let bytes = 0, hits = 0, misses = 0;
  const evictOne = (): void => {
    const oldest = store.keys().next();
    if (oldest.done) return;
    const prev = store.get(oldest.value);
    store.delete(oldest.value);
    bytes -= prev === undefined ? 0 : prev.rgba.byteLength;
  };
  return {
    getOrBake(ref, doc, params, seed, tile): BakeResult {
      if (typeof tile !== "number" || !Number.isInteger(tile) || tile < 1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };
      seed = seed === undefined ? RECIPE_DEFAULT_SEED : seed;
      const checked = validateArtRecipe(doc);
      if (!checked.ok) return checked;
      const key = JSON.stringify([ref, canonicalParams(checked.recipe, params), seed, tile]), got = store.get(key);
      if (got !== undefined) {
        hits += 1;
        store.delete(key);
        store.set(key, got);
        return { ok: true, baked: cloneBaked(got) };
      }
      misses += 1;
      const res = bakeRecipe(checked.recipe, params, seed, tile);
      if (!res.ok) return res;
      const sz = res.baked.rgba.byteLength;
      if (sz <= maxBytes && maxEntries > 0) {
        while (store.size >= maxEntries || bytes + sz > maxBytes) evictOne();
        store.set(key, res.baked);
        bytes += sz;
      }
      return { ok: true, baked: cloneBaked(res.baked) };
    },
    stats: (): RecipeCacheStats => ({ hits, misses, entries: store.size, bytes }),
    clear(): void {
      store.clear();
      bytes = 0;
      hits = 0;
      misses = 0;
    },
  };
}
export type RecipeAtlasCache = { getOrBake(ref: string, doc: unknown, params: RecipeParamValues | undefined, seed: number | undefined, tile: number): AtlasBakeResult; stats(): RecipeCacheStats; clear(): void };
const cloneClip = (c: AtlasClip): AtlasClip => ({ ...c, frames: [...c.frames], ...(c.ms === undefined ? {} : { ms: [...c.ms] }), ...(c.offsets === undefined ? {} : { offsets: c.offsets.map(([x, y]) => [x, y] as const) }) });
const cloneAtlas = (a: BakedAtlas): BakedAtlas => ({ w: a.w, h: a.h, rgba: new Uint8Array(a.rgba), anchor: [a.anchor[0], a.anchor[1]], k: a.k, shadow: a.shadow.map(cloneShadow), frames: a.frames.map((f) => ({ ...f })), clips: a.clips.map(cloneClip), warnings: a.warnings.map((w) => ({ ...w })) });
export function createRecipeAtlasCache(maxEntries = RECIPE_ATLAS_CACHE_MAX, maxBytes = RECIPE_ATLAS_CACHE_MAX_BYTES): RecipeAtlasCache {
  const store = new Map<string, BakedAtlas>();
  let bytes = 0, hits = 0, misses = 0;
  const evictOne = (): void => {
    const oldest = store.keys().next();
    if (oldest.done) return;
    const prev = store.get(oldest.value);
    store.delete(oldest.value);
    bytes -= prev === undefined ? 0 : prev.rgba.byteLength;
  };
  return {
    getOrBake(ref, doc, params, seed, tile): AtlasBakeResult {
      if (typeof tile !== "number" || !Number.isInteger(tile) || tile < 1) return { ok: false, code: "invalidValue", reason: "tile must be a positive integer" };
      seed = seed === undefined ? RECIPE_DEFAULT_SEED : seed;
      const checked = validateArtRecipe(doc);
      if (!checked.ok) return checked;
      const key = JSON.stringify([ref, canonicalParams(checked.recipe, params), seed, tile]), got = store.get(key);
      if (got !== undefined) {
        hits += 1;
        store.delete(key);
        store.set(key, got);
        return { ok: true, atlas: cloneAtlas(got) };
      }
      misses += 1;
      const res = bakeRecipeClips(checked.recipe, params, seed, tile);
      if (!res.ok) return res;
      const sz = res.atlas.rgba.byteLength;
      if (sz <= maxBytes && maxEntries > 0) {
        while (store.size >= maxEntries || bytes + sz > maxBytes) evictOne();
        store.set(key, res.atlas);
        bytes += sz;
      }
      return { ok: true, atlas: cloneAtlas(res.atlas) };
    },
    stats: (): RecipeCacheStats => ({ hits, misses, entries: store.size, bytes }),
    clear(): void {
      store.clear();
      bytes = 0;
      hits = 0;
      misses = 0;
    },
  };
}
