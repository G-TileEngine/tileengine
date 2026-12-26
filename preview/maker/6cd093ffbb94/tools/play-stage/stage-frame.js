import { bakeRoofForeground, bakeTempleEaves,                                    } from "../../src/runtime/render/index.js";
export const STAGE_FRAME = { minArtW: 176, verticalRatio: 2.35, minCorridorTilesW: 5, eavesShare: 0.48, shakeBleed: 4, cacheMax: 4, zero: 0, one: 1, half: 0.5 }         ;
                                                        
                                                                                                                                                                                                                                                               
/** H1: Style B full-screen integer NN stage framing with corridor bleed and vertical fallback. */
export function planStageFrame(devW        , devH        , cols        , rows        , tileW        , tileH        , focusX         , prefer                  = "auto")             {
  const safeW = Math.max(STAGE_FRAME.one, Math.floor(devW)), safeH = Math.max(STAGE_FRAME.one, Math.floor(devH)), mapW = cols * tileW, mapH = rows * tileH;
  const s = Math.max(STAGE_FRAME.one, Math.min(Math.floor(safeW / STAGE_FRAME.minArtW), Math.floor(safeH / Math.max(STAGE_FRAME.one, mapH))));
  const artW = Math.floor(safeW / s), artH = Math.floor(safeH / s);
  const orientation                   = prefer === "vertical" ? "vertical" : prefer === "corridor" ? "corridor" : safeH / safeW >= STAGE_FRAME.verticalRatio || artW < STAGE_FRAME.minCorridorTilesW * tileW ? "vertical" : "corridor";
  const extraH = Math.max(STAGE_FRAME.zero, artH - mapH), eavesH = Math.floor(extraH * STAGE_FRAME.eavesShare), roofH = extraH - eavesH;
  const bleedX = mapW > artW, maxCamX = Math.max(STAGE_FRAME.zero, mapW - artW), targetX = focusX ?? mapW * STAGE_FRAME.half;
  const camX = bleedX ? Math.max(STAGE_FRAME.zero, Math.min(maxCamX, Math.round(targetX - artW * STAGE_FRAME.half))) : Math.floor((mapW - artW) * STAGE_FRAME.half);
  return { s, artW, artH, eavesH, roofH, camX, camY: -eavesH, orientation, bleedX };
}
/** H1: bounded cache (Law 13) for static temple eaves and roof foreground bakes. */
export function createFrameCache() {
  const cache = new Map                ();
  const remember = (id        , bake              )                                               => {
    const hit = cache.get(id);
    if (hit !== undefined) return { id, px: hit };
    if (cache.size >= STAGE_FRAME.cacheMax) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) {
        cache.delete(oldest);
      }
    }
    const px = bake();
    cache.set(id, px);
    return { id, px };
  };
  return {
    eaves: (w        , h        , orientation                  ) => remember(`cd:eaves:${orientation}:${w}x${h}`, () => bakeTempleEaves(w, h, orientation)),
    roof: (w        , h        , orientation                  ) => remember(`cd:roof:${orientation}:${w}x${h}`, () => bakeRoofForeground(w, h, orientation)),
    get: (id        )                     => cache.get(id),
    size: ()         => cache.size,
  };
}
                                            
export const DPAD_DIRS                                                                                                                                                                             = [
  { dir: "N", dc: 0, dr: -1, label: "Move up", glyph: "▲", col: 2, row: 1 },
  { dir: "W", dc: -1, dr: 0, label: "Move left", glyph: "◀", col: 1, row: 2 },
  { dir: "E", dc: 1, dr: 0, label: "Move right", glyph: "▶", col: 3, row: 2 },
  { dir: "S", dc: 0, dr: 1, label: "Move down", glyph: "▼", col: 2, row: 3 },
];
export function clientToStageTile(clientX        , clientY        , rect                                                                                                  , devW        , devH        , frame            , cols        , rows        , tileW        , tileH        )                                                    {
  const safeW = Math.max(STAGE_FRAME.one, rect.width), safeH = Math.max(STAGE_FRAME.one, rect.height);
  const devX = (clientX - rect.left) * (devW / safeW), devY = (clientY - rect.top) * (devH / safeH);
  const padX = Math.floor((devW - frame.artW * frame.s) * STAGE_FRAME.half), padY = Math.floor((devH - frame.artH * frame.s) * STAGE_FRAME.half);
  const c = Math.floor(((devX - padX) / frame.s + frame.camX) / tileW), r = Math.floor(((devY - padY) / frame.s + frame.camY) / tileH);
  return c >= STAGE_FRAME.zero && c < cols && r >= STAGE_FRAME.zero && r < rows ? { c, r } : null;
}
