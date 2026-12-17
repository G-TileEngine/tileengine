/** Default footprints [w, h] in tiles for the built-in pack's object art, by asset id: the art-bake manifest's `footprint` column (DSK N1; CN-031 §4), never a project field. A test keeps this equal to the manifest. Art not listed (user art) uses ART_FOOTPRINT. */
export const PACK_FOOTPRINT: Readonly<Record<string, readonly [number, number]>> = { asset_07aac8f778572536: [1, 1], asset_4e35d3f410735c07: [2, 1], asset_fdf4ea322976111f: [1, 1] };
/** Law 12: user-imported art stands on one tile (CN-031 §4). */
export const ART_FOOTPRINT = { w: 1, h: 1 } as const;
export const footprintFor = (id: string): { readonly w: number; readonly h: number } => {
  const hit = Object.hasOwn(PACK_FOOTPRINT, id) ? PACK_FOOTPRINT[id] : undefined;
  return hit === undefined ? ART_FOOTPRINT : { w: hit[0], h: hit[1] };
};
