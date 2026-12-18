import { bakeRecipe, canonicalParams, type BakedRecipe, type BakeResult, type RecipeParamValues } from "./recipe-bake.ts";
import { RECIPE_DEFAULT_SEED, RECIPE_DEFAULT_TILE, validateArtRecipe } from "./recipe-validate.ts";
export const RECIPE_CACHE_MAX_ENTRIES = 64, RECIPE_CACHE_MAX_BYTES = 8 * 1024 * 1024;
export type RecipeCacheStats = { readonly hits: number; readonly misses: number; readonly entries: number; readonly bytes: number };
export type RecipeCache = { getOrBake(ref: string, doc: unknown, params?: RecipeParamValues, seed?: number, tile?: number): BakeResult; stats(): RecipeCacheStats; clear(): void };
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
    getOrBake(ref, doc, params, seed = RECIPE_DEFAULT_SEED, tile = RECIPE_DEFAULT_TILE): BakeResult {
      const checked = validateArtRecipe(doc);
      if (!checked.ok) return checked;
      const key = JSON.stringify([ref, canonicalParams(checked.recipe, params), seed, tile]), got = store.get(key);
      if (got !== undefined) {
        hits += 1;
        store.delete(key);
        store.set(key, got);
        return { ok: true, baked: got };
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
      return res;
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
