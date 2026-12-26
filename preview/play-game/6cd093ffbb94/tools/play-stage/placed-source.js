import { objectsOf } from "./objects.js";
                                                                 
                                                                
                                                                                      

                                                                                                                                                                                

/** Release seam for exported games: every used recipe is already a frozen PNG assetId (RE1f), so only assetId rows are drawn and no recipe interpreter ships. */
export function objectsWithRecipes(manifest         , map         , tile                      )                  {
  return { objects: objectsOf(map, tile, manifest), assets: {}, pixels: new Map                () };
}
