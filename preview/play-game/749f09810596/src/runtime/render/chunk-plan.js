import { toDevice } from "./camera.js";
import { buildDrawList } from "./draw-list.js";
                                                                                                

const NO_DOTS                      = [];
export const CHUNK = 16;
export const chunkId = (above         , layer        , cx        , cy        )         => `chunk:${above ? "a" : "g"}${layer}:${cx},${cy}`;
export const isStatic = (layer           , tile                           )                 => tile !== null && tile !== undefined && layer.anims?.[tile] === undefined && layer.motion?.[tile] === undefined;

export function chunkedList(scene             , fit     , cam     , tMs        , stepMs        )           {
  const cmds            = [];
  let dueMs = Infinity;
  const add = (list          )       => { for (const cmd of list.cmds) cmds.push(cmd); if (list.dueMs < dueMs) dueMs = list.dueMs; };
  const x0 = Math.floor(cam.devX / fit.s), y0 = Math.floor(cam.devY / fit.s), x1 = x0 + fit.artW + 1, y1 = y0 + fit.artH + 1;
  const { backdrop, ...quiet } = scene;
  const one = (layer           , above         )           => buildDrawList({ ...quiet, ground: above ? [] : [layer], above: above ? [layer] : [], standing: [], overlays: [], dots: [] }, fit, cam, tMs, stepMs);
  const paint = (rows                      , above         )       => {
    for (let li = 0; li < rows.length; li += 1) {
      const layer = rows[li];
      if (layer === undefined) continue;
      if (layer.sheet.fw !== scene.tileW || layer.sheet.fh !== scene.tileH) { add(one(layer, above)); continue; }
      const anim = layer.tiles.map((tile) => (isStatic(layer, tile) ? null : tile ?? null));
      for (let cy = 0; cy * CHUNK < scene.rows; cy += 1) for (let cx = 0; cx * CHUNK < scene.cols; cx += 1) {
        const c0 = cx * CHUNK, r0 = cy * CHUNK, cw = Math.min(CHUNK, scene.cols - c0), ch = Math.min(CHUNK, scene.rows - r0);
        const sw = cw * scene.tileW, sh = ch * scene.tileH, ax = c0 * scene.tileW, ay = r0 * scene.tileH;
        if (ax + sw <= x0 || ax >= x1 || ay + sh <= y0 || ay >= y1) continue;
        let keep = false; for (let r = r0; r < r0 + ch && !keep; r += 1) for (let c = c0; c < c0 + cw && !keep; c += 1) keep = isStatic(layer, layer.tiles[r * scene.cols + c]);
        if (!keep) continue;
        const at = toDevice(ax, ay, cam, fit);
        cmds.push({ band: "base", sheet: chunkId(above, li, cx, cy), op: "normal", flipX: false, sx: 0, sy: 0, sw, sh, dx: at.x, dy: at.y, dw: sw * fit.s, dh: sh * fit.s });
      }
      add(one({ ...layer, tiles: anim }, above));
    }
  };
  if (backdrop !== undefined && backdrop.length > 0) add(buildDrawList({ ...scene, ground: [], above: [], standing: [], overlays: [], dots: [] }, fit, cam, tMs, stepMs));
  paint(scene.ground, false);
  const fxGround = scene.overlays.filter((o) => o.band === "fxGround"), later = scene.overlays.filter((o) => o.band !== "fxGround");
  const groundDots = scene.dots?.filter((d) => d.band === "fxGround"), laterDots = scene.dots?.filter((d) => d.band !== "fxGround");
  add(buildDrawList({ ...quiet, ground: [], above: [], overlays: fxGround, dots: groundDots ?? NO_DOTS }, fit, cam, tMs, stepMs));
  paint(scene.above, true);
  add(buildDrawList({ ...quiet, ground: [], above: [], standing: [], overlays: later, dots: laterDots ?? NO_DOTS }, fit, cam, tMs, stepMs));
  return { cmds, dueMs };
}
