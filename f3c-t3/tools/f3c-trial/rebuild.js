/** F3c-T3 rebuild path (plan § (i) C, CEO "faster redraw" 9 Dec 2026): the placement redraw writes into one reused scratch image and runs a tighter shade loop that is bit-identical to `shade()` in sun.ts. Trial code. */
                                                                          
import { alpha8, boxOf, INK,                                    } from "./sun.js";
/** The warm-up rect side in world px: one tiny redraw per caster kind before the first measured or real rebuild, so the shade path is compiled hot (Ruling 1). */
export const WARM_PX = 8;
/** An empty pixel's alpha, and the index guard for a polygon point. */
const CLEAR = 0;
const NO_POINT = [0, 0]         ;
/** The scratch image the page reuses for every redraw: one per link, at most one chunk square (Ruling 2, the Law 13 bound). */
                                                                                                          
/** The first object of each asset id, in order: the caster kinds the warm-up redraws once. */
export const kindsOf = (objects                        )                => objects.filter((o, i) => objects.findIndex((p) => p.assetId === o.assetId) === i);
/** One WARM_PX square per caster, centred on its padded box and clipped to the map (mapPx square). */
export function warmRects(casters                   , mapPx        )         {
  return casters.map((c) => {
    const [x0, y0, x1, y1] = boxOf(c);
    const x = Math.max(0, Math.min(mapPx - WARM_PX, Math.floor((x0 + x1 - WARM_PX) / 2)));
    const y = Math.max(0, Math.min(mapPx - WARM_PX, Math.floor((y0 + y1 - WARM_PX) / 2)));
    return [x, y, x + WARM_PX, y + WARM_PX]         ;
  });
}
/** A shape's world-px box, the same numbers as sun.ts's box() (floor of the least, ceil of the greatest c + p × k) without box()'s mapped point list and spreads, so the per-rebuild sweep over every caster stays light (an ellipse builds only its two corners). */
function pixelBox(c        , s       )       {
  const pts = s[0] === "e" ? 2 : s[1].length;
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (let i = 0; i < pts; i += 1) {
    const p = s[0] === "e" ? [s[1] + (i === 0 ? -s[3] : s[3]), s[2] + (i === 0 ? -s[4] : s[4])] : s[1][i] ?? NO_POINT;
    const x = c.x + (p[0] ?? CLEAR) * c.k;
    const y = c.y + (p[1] ?? CLEAR) * c.k;
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  return [Math.floor(x0), Math.floor(y0), Math.ceil(x1), Math.ceil(y1)];
}
/** shade() into `into` (row pitch `pitch` px) for the world rect (x0, y0, w, h): the same pixels, byte for byte. Each shape's pixel box is computed once and a shape whose box misses the rect is skipped; a polygon's edge crossings are found once per row. */
export function shadeInto(casters                   , x0        , y0        , w        , h        , into                   , pitch        )       {
  for (let y = 0; y < h; y += 1) {
    into.fill(CLEAR, y * pitch * 4, (y * pitch + w) * 4);
  }
  for (const c of casters) {
    const a = alpha8(c.a32);
    for (const s of c.shapes) {
      const [bx0, by0, bx1, by1] = pixelBox(c, s);
      const xa = Math.max(bx0, x0);
      const ya = Math.max(by0, y0);
      const xb = Math.min(bx1, x0 + w);
      const yb = Math.min(by1, y0 + h);
      if (xb <= xa || yb <= ya) continue;
      const cross = new Float64Array(s[0] === "p" ? s[1].length : 0);
      for (let y = ya; y < yb; y += 1) {
        const ly = (y + 0.5 - c.y) / c.k;
        const ey = s[0] === "e" ? ((ly - s[2]) / s[4]) ** 2 : 0;
        let n = 0;
        for (let e = 0; s[0] === "p" && e < s[1].length; e += 1) {
          const [xi, yi] = s[1][e] ?? NO_POINT;
          const [xj, yj] = s[1][e === 0 ? s[1].length - 1 : e - 1] ?? NO_POINT;
          if ((yi > ly) === (yj > ly)) continue;
          cross[n] = ((xj - xi) * (ly - yi)) / (yj - yi) + xi;
          n += 1;
        }
        const row = (y - y0) * pitch - x0;
        for (let x = xa; x < xb; x += 1) {
          const lx = (x + 0.5 - c.x) / c.k;
          let odd = false;
          for (let m = 0; m < n; m += 1) odd = lx < (cross[m] ?? CLEAR) ? !odd : odd;
          const hit = s[0] === "e" ? ((lx - s[1]) / s[3]) ** 2 + ey <= 1 : odd;
          const i = (row + x) * 4;
          if (!hit || (into[i + 3] ?? CLEAR) >= a) continue;
          into[i] = INK.shade[0];
          into[i + 1] = INK.shade[1];
          into[i + 2] = INK.shade[2];
          into[i + 3] = a;
        }
      }
    }
  }
}
/** Redraw the world rect r of one chunk through the scratch plate: shadeInto at the plate's pitch, then `put` hands the plate's top-left (w × h) to the chunk canvas. A rect larger than the plate is refused, never drawn. */
export function redraw                 (casters                   , r      , plate   , put                                        )       {
  const w = r[2] - r[0];
  const h = r[3] - r[1];
  if (w > plate.width || h > plate.height) {
    throw new Error(`f3c-trial: a ${w} x ${h} redraw is over the ${plate.width} x ${plate.height} scratch`);
  }
  shadeInto(casters, r[0], r[1], w, h, plate.data, plate.width);
  put(plate, w, h);
}
