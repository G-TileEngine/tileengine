import { createClock } from "../../src/core/clock/index.js";
import { createDriver,                               } from "../../src/runtime/host/raf-driver.js";
                                                                
                                                                      
                                                                            
import { createSceneLink } from "../../src/runtime/scene/world-scene.js";
import { fitZoom, preview, STRIP, VIEW0 } from "../effect-designer/strip.js";
import { RASTERS } from "../pixel-suite/fixture.js";
import { FX_SHEET, fxPx } from "../play-stage/fx.js";
import { frameOf } from "../play-stage/looks.js";
import { PLAY_RAMPS, PREVIEW,           } from "./fx-preview.js";
const sheet = { id: "a", fw: PREVIEW.tile, fh: PREVIEW.tile, columns: 4 }, ground = { id: "g", fw: PREVIEW.tile, fh: PREVIEW.tile, columns: 4 }, board = Array.from({ length: STRIP.cols * STRIP.rows }, () => 1);
const pixelsOf = (r                                                                                        )                     => (r === undefined ? undefined : { w: r.w, h: r.h, data: Uint8ClampedArray.from(Array.from(r.px).flatMap((n) => [(n >>> 16) & 255, (n >>> 8) & 255, n & 255, 255])) });
/** A thin adapter over Effect Designer's strip (tools/effect-designer/page.ts `boot`): the same board, unit sheets and scene link, with Test's own effect sheet (play:fx) and ramps. */
export function browserDriver(canvas            , values             , still         )       {
  const frames              = (id, f, fw, fh) => {
    const px = fxPx(id) ?? pixelsOf(RASTERS[id]);
    return px === undefined ? undefined : frameOf(px, f, fw, fh);
  };
  const link = createSceneLink(frames), clock = createClock(), castAt = clock.now(), made = new Map                           (), p = preview(values, VIEW0, castAt, FX_SHEET);
  const load = (id        )                             => {
    const hit = made.get(id), px = fxPx(id) ?? pixelsOf(RASTERS[id]) ?? link.pixels(id);
    if (hit !== undefined) return Promise.resolve(hit);
    if (px === undefined) return Promise.reject(new Error(id));
    const c = document.createElement("canvas");
    c.width = px.w;
    c.height = px.h;
    const g = c.getContext("2d");
    if (g === null) return Promise.reject(new Error(id));
    g.putImageData(new ImageData(new Uint8ClampedArray(px.data), px.w, px.h), 0, 0);
    made.set(id, c);
    return Promise.resolve(c);
  };
  let shown = 0;
  const env = { requestAnimationFrame: (cb                      )         => still && shown >= 2 ? 0 : window.requestAnimationFrame((ts) => {
    shown += 1;
    cb(ts);
  }), cancelAnimationFrame: (id        )       => window.cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, get devicePixelRatio() { return window.devicePixelRatio; } }           ;
  const sceneAt = (tMs        ) => link.scene({ cols: STRIP.cols, rows: STRIP.rows, tileW: PREVIEW.tile, tileH: PREVIEW.tile, mapSeed: 1, overlays: [], objects: [], assets: { stand: { sheet }, g: { sheet: ground } }, layers: [{ tileset: "g", aboveUnits: false, visible: true, tiles: board }], units: p.units, effects: p.effects, style: { ramps: PLAY_RAMPS } }, { tMs, stepMs: clock.stepMs });
  const frozen = still ? sceneAt(castAt + PREVIEW.stillMs) : null, s = fitZoom(canvas.clientWidth, canvas.clientHeight, window.devicePixelRatio, STRIP.cols * PREVIEW.tile, STRIP.rows * PREVIEW.tile);
  const clear = getComputedStyle(document.documentElement).getPropertyValue(PREVIEW.token).trim();
  return createDriver({ env, canvas, clock, load, ...(clear === "" ? {} : { clear }), view: () => ({ scene: frozen ?? sceneAt(clock.now()), x: 0, y: 0, s }) });
}
