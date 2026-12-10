/** F3c-T trial layers (plan § (i) C): plain RGBA rasters in art px, alphas in whole 32nds (DSK D4). Trial code; F3c-a and F3c-b move what the CEO keeps into the engine. */
                                                                                                                            
/** A foot point in world art px, the manifest row's k (missing = 1) and its shapes: base px from the foot (the resolved anchor), x right, y down, scaled by k (r43, CN-030). */
                                                                                                                                             
                                                                                                             
export const A32 = { cast: 8, contact: 12, grade: 2, vignette: [2, 4, 6], shaft: [2, 4], sky: 6 }         ;
export const INK = { shade: [30, 20, 36], grade: [255, 214, 160], vignette: [30, 20, 36], shaft: [255, 240, 192], sky: [214, 232, 255] }         ;
/** Vignette ring edges (radius from the centre, 1 = the view's half size), shaft period and widths in world px, the 4 × 4 Bayer order for the sky dither. */
export const RINGS = [0.75, 0.85, 0.95]         , SHAFT = { period: 128, core: 8, edge: 16 }         ;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]         ;
export const alpha8 = (a32        )         => Math.min(255, a32 * 8);
const blank = (w        , h        )       => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });
function inside(s       , lx        , ly        )          {
  if (s[0] === "e") return ((lx - s[1]) / s[3]) ** 2 + ((ly - s[2]) / s[4]) ** 2 <= 1;
  let odd = false;
  for (let i = 0, j = s[1].length - 1; i < s[1].length; j = i, i += 1) {
    const [xi, yi] = s[1][i] ?? [0, 0], [xj, yj] = s[1][j] ?? [0, 0];
    odd = (yi > ly) !== (yj > ly) && lx < ((xj - xi) * (ly - yi)) / (yj - yi) + xi ? !odd : odd;
  }
  return odd;
}
/** World-px box of a shape: [x0, y0, x1, y1]. */
function box(c        , s       )                                            {
  const pts = s[0] === "e" ? [[s[1] - s[3], s[2] - s[4]], [s[1] + s[3], s[2] + s[4]]] : s[1];
  const xs = pts.map((p) => c.x + (p[0] ?? 0) * c.k), ys = pts.map((p) => c.y + (p[1] ?? 0) * c.k);
  return [Math.floor(Math.min(...xs)), Math.floor(Math.min(...ys)), Math.ceil(Math.max(...xs)), Math.ceil(Math.max(...ys))];
}
/** The multiply layer for the world rect (x0, y0, w, h): every pixel whose centre is inside a shape gets the shade ink at that caster's alpha; overlaps keep the larger alpha, so shadows merge and never stack. */
export function shade(casters                   , x0        , y0        , w        , h        )       {
  const out = blank(w, h);
  for (const c of casters) {
    for (const s of c.shapes) {
      const [bx0, by0, bx1, by1] = box(c, s);
      const xa = Math.max(bx0, x0), ya = Math.max(by0, y0), bw = Math.max(0, Math.min(bx1, x0 + w) - xa), bh = Math.max(0, Math.min(by1, y0 + h) - ya);
      for (let n = 0; n < bw * bh; n += 1) {
        const x = xa + (n % bw), y = ya + Math.floor(n / bw), i = ((y - y0) * w + (x - x0)) * 4;
        if (!inside(s, (x + 0.5 - c.x) / c.k, (y + 0.5 - c.y) / c.k) || (out.data[i + 3] ?? 0) >= alpha8(c.a32)) continue;
        out.data.set([...INK.shade, alpha8(c.a32)], i);
      }
    }
  }
  return out;
}
/** A world-px rect [x0, y0, x1, y1), end exclusive (F3c-T2 dirty rects). */
                                                             
/** A caster's world-px box: the union of its shapes' boxes, padded 1 px. No shapes gives an empty rect. */
export function boxOf(c        )       {
  const bs = c.shapes.map((s) => box(c, s));
  if (bs.length === 0) return [0, 0, 0, 0];
  return [Math.min(...bs.map((b) => b[0])) - 1, Math.min(...bs.map((b) => b[1])) - 1, Math.max(...bs.map((b) => b[2])) + 1, Math.max(...bs.map((b) => b[3])) + 1];
}
/** The chunks a rect touches on a square map of mapPx world px cut into chunkPx chunks: [cx, cy, dx, dy, dw, dh], the rect clipped to each chunk in chunk px. */
export function dirtyRects(r      , mapPx        , chunkPx        )                                                                {
  const n = Math.ceil(mapPx / chunkPx), all = Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)]         );
  return all.map(([cx, cy]) => {
    const x0 = cx * chunkPx, y0 = cy * chunkPx, dx = Math.max(r[0], x0) - x0, dy = Math.max(r[1], y0) - y0;
    return [cx, cy, dx, dy, Math.min(r[2], x0 + chunkPx, mapPx) - x0 - dx, Math.min(r[3], y0 + chunkPx, mapPx) - y0 - dy]         ;
  }).filter((d) => d[4] > 0 && d[5] > 0);
}
/** True when any of the caster's shape boxes meets rect r (world px, end exclusive). */
const overlap = (a      , b      )          => a[2] > b[0] && a[0] < b[2] && a[3] > b[1] && a[1] < b[3];
export const meets = (c        , r      )          => c.shapes.some((s) => overlap(box(c, s), r));
/** The add layer: diagonal sun shafts on world px, a 4/32 core and a 2/32 checker-dithered edge. */
export function shafts(x0        , y0        , w        , h        )       {
  const out = blank(w, h);
  for (let i = 0; i < w * h; i += 1) {
    const x = x0 + (i % w), y = y0 + Math.floor(i / w), d = (((x + y) % SHAFT.period) + SHAFT.period) % SHAFT.period;
    const a = d < SHAFT.core ? A32.shaft[1] : d < SHAFT.edge && ((x ^ y) & 1) === 0 ? A32.shaft[0] : 0;
    if (a === 0) continue;
    out.data.set([...INK.shaft, alpha8(a)], i * 4);
  }
  return out;
}
/** Grade and vignette as one opaque multiply layer: each pixel is the product of the two factors 1 − (k/32)(1 − ink), so one pass does both. */
export function screen(w        , h        )       {
  const out = blank(w, h);
  for (let i = 0; i < w * h; i += 1) {
    const r = Math.hypot(((i % w) + 0.5) / (w / 2) - 1, (Math.floor(i / w) + 0.5) / (h / 2) - 1), v = RINGS.filter((edge) => r > edge).length, a = v === 0 ? 0 : A32.vignette[v - 1] ?? 0;
    out.data.set([0, 1, 2].map((ch) => Math.round(255 * (1 - (A32.grade / 32) * (1 - (INK.grade[ch] ?? 0) / 255)) * (1 - (a / 32) * (1 - (INK.vignette[ch] ?? 0) / 255)))).concat(255), i * 4);
  }
  return out;
}
/** The sky band: one tile tall (gone by row 2), 8 steps, each a Bayer coverage of 16 − 2·step sixteenths at alpha 6/32. (ox, oy) is the dither phase: world px for the world-space band, 0 for the screen-space band. */
export function sky(w        , tile        , ox        , oy        )       {
  const out = blank(w, tile);
  for (let i = 0; i < w * tile; i += 1) {
    const x = (i % w) + ox, y = Math.floor(i / w), step = Math.floor((y * 8) / tile), t = BAYER[(((y + oy) & 3) * 4) + (x & 3)] ?? 0;
    if (t >= 16 - 2 * step) continue;
    out.data.set([...INK.sky, alpha8(A32.sky)], i * 4);
  }
  return out;
}
