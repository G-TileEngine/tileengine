import { clampCamera, easeCamera, fitView, snapScale,          } from "../../src/runtime/render/index.js";
import { MIN_CELL_CSS, TILE } from "./board.js";

                                                                                 
                                                       
const BASE       = { w: TILE, h: TILE };
const dprOf = (dpr        )         => (Number.isFinite(dpr) && dpr > 0 ? dpr : 1);
/** Smallest integer scale whose cell is at least MIN_CELL_CSS at this device pixel ratio. */
export const floorS = (dpr        , cell       = BASE)         => Math.max(1, Math.ceil((MIN_CELL_CSS * dprOf(dpr)) / Math.min(cell.w, cell.h)));
/** Actual canvas backing size and pixel ratio (falls back to client * dpr before the first ResizeObserver pass). */
export function backingOf(canvasW        , canvasH        , clientW        , clientH        , dpr        )                                                                           {
  const fallback = dprOf(dpr);
  const raw = canvasW === 300 && canvasH === 150;
  const devW = !raw && canvasW > 0 ? canvasW : clientW * fallback;
  const devH = !raw && canvasH > 0 ? canvasH : clientH * fallback;
  const ratio = clientW > 0 && devW > 0 ? devW / clientW : fallback;
  return { devW, devH, ratio };
}
/** Recentre target: the active player unit when present, else the map centre (Blank projects with 0 player units). */
export const centreTarget = (at                                                   , cols        , rows        )                                             => (at !== null ? at : { c: Math.floor(cols / 2), r: Math.floor(rows / 2) });
export const createCam = (s        )          => ({ x: 0, y: 0, s, follow: null });
export const pan = (cam         , dx        , dy        )       => { cam.follow = null; cam.x += dx; cam.y += dy; };
export const follow = (cam         , id        )       => { cam.follow = id; };
export const seatCam = (cam         , boxS        , dpr        , cell       = BASE)       => { cam.s = Math.max(boxS, floorS(dpr, cell)); };
export function zoomAt(cam         , z        , devW        , devH        , mapW        , mapH        , px        , py        , dpr = 1, cell       = BASE)       {
  const lo = floorS(dpr, cell), hi = Math.max(lo, Math.ceil(6 * dprOf(dpr))), next = snapScale(z, { sMin: lo, sMax: hi }), prev = cam.s > 0 ? cam.s : 1;
  cam.x += px / prev; cam.y += py / prev; cam.s = next; cam.x -= px / next; cam.y -= py / next;
  const fit = fitView(devW, devH, next, cell.w, cell.h), held = clampCamera(cam.x, cam.y, fit, mapW, mapH); cam.x = held.x; cam.y = held.y;
}
export const centreOn = (cam         , at                                            , fit     , ox        , tile        , oy        , tileH = tile)       => { cam.x = ox + (at.c + 0.5) * tile - fit.artW / 2; cam.y = oy + (at.r + 0.5) * tileH - fit.artH / 2; };
export const clamp = (cam         , fit     , cols        , rows        , cell       = BASE)       => { const held = clampCamera(cam.x, cam.y, fit, cols * cell.w, rows * cell.h); cam.x = held.x; cam.y = held.y; };
/** Ease toward the followed cell. 180 ms is the banner-scale hold, not a hidden engine rule. */
export const tickCam = (cam         , dt        , at                                            , fit     , cell       = BASE)       => {
  if (cam.follow === null) return;
  cam.x = easeCamera(cam.x, (at.c + 0.5) * cell.w - fit.artW / 2, dt, 180);
  cam.y = easeCamera(cam.y, (at.r + 0.5) * cell.h - fit.artH / 2, dt, 180);
};
