import { objectsOf } from "./objects.ts";
import type { TileSize } from "../../src/project/read/placed.ts";
import type { Pixels } from "../../src/runtime/render/bakes.ts";
import type { SceneAsset, SceneObject } from "../../src/runtime/scene/world-scene.ts";

export type BakedMapObjects = { readonly objects: readonly SceneObject[]; readonly assets: Readonly<Record<string, SceneAsset>>; readonly pixels: ReadonlyMap<string, Pixels> };

/** Release seam for exported games: every used recipe is already a frozen PNG assetId (RE1f), so only assetId rows are drawn and no recipe interpreter ships. */
export function objectsWithRecipes(manifest: unknown, map: unknown, tile: TileSize | undefined): BakedMapObjects {
  return { objects: objectsOf(map, tile, manifest), assets: {}, pixels: new Map<string, Pixels>() };
}
