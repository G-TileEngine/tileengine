import { at, band, clamp, evalShade, roundEven,                } from "./blocks.js";
import { die, outlineRgb, PALETTE, ramp, stepOf,          } from "./palette.js";
                           
                                                                                                                        
                                                                                                                                                                                                                                                          
                                                                                                                             
                                                                                                       
                                                                                                                                                                                                                                          
                                                                                                    
                                                                         
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]]         ;
const NO_BIAS = 0;
const arr =    (n        , v   )      => Array.from({ length: n }, () => v);
export function newGrid(w        , h        , mat               )       {
  return { w, h, mat: arr(w * h, mat), step: arr(w * h, 0) };
}
export function put(grid      , x        , y        , mat               , step        )       {
  if (x < 0 || y < 0 || x >= grid.w || y >= grid.h) return;
  const i = y * grid.w + x;
  grid.mat[i] = mat;
  grid.step[i] = step;
}
export function gridSprite(grid      )         {
  const w = grid.w + 2, h = grid.h + 2, n = w * h;
  const mat = arr               (n, null), step = arr(n, 0), sh = arr(n, 0), nolin = arr(n, false);
  for (let y = 0; y < grid.h; y++) {
    for (let x = 0; x < grid.w; x++) {
      const m = at(grid.mat, y * grid.w + x);
      if (m === null) continue;
      const i = (y + 1) * w + x + 1;
      mat[i] = m;
      step[i] = clamp(at(grid.step, y * grid.w + x), 0, ramp(m).length - 1);
    }
  }
  return { w, h, foot: [Math.floor(w / 2 + 0.5), h - 1], mat, step, sh, nolin };
}
/** `noSeed` (CN-039 per-op `outline: false`): a separate per-pixel mask, never the sprite `nolin` flag, so an exempt pixel keeps its own rim. */
export function outlineOf(s        , noSeed                     )                    {
  const out = arr               (s.mat.length, null);
  for (let y = 0; y < s.h; y++) {
    for (let x = 0; x < s.w; x++) {
      const i = y * s.w + x;
      if (at(s.mat, i) !== null) continue;
      for (const [dx, dy] of DIRS) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= s.w || ny >= s.h) continue;
        const ni = ny * s.w + nx, nb = at(s.mat, ni);
        if (nb === null || at(s.nolin, ni) || (noSeed !== undefined && noSeed[ni] === true)) continue;
        out[i] = nb;
        break;
      }
    }
  }
  return out;
}
function pixelRgb(s        , i        , m               , name        )      {
  if (m === null) return outlineRgb(name);
  const step = at(s.step, i);
  if (step >= 0) return stepOf(m, step);
  const rim = !at(s.nolin, i) && (!(i >= s.w && at(s.mat, i - s.w) !== null) || !(i % s.w > 0 && at(s.mat, i - 1) !== null));
  const t = Math.fround(at(s.sh, i) + Math.fround(PALETTE.bias[m] ?? NO_BIAS)) + (rim ? PALETTE.rim : 0);
  return stepOf(m, band(t, ramp(m).length));
}
export function colourise(s        , noSeed                     )             {
  const rgba = new Uint8Array(s.w * s.h * 4), edge = outlineOf(s, noSeed);
  for (let i = 0; i < s.mat.length; i++) {
    const m = at(s.mat, i), name = m === null ? at(edge, i) : m;
    if (name === null) continue;
    const c = pixelRgb(s, i, m, name);
    rgba.set([c[0], c[1], c[2], 255], i * 4);
  }
  return rgba;
}
export function newCanvas(w        , h        , ax        , ay        , k        )         {
  const cw = roundEven(w * k), ch = roundEven(h * k), n = cw * ch;
  return { w: cw, h: ch, k, ax, ay, mat: arr               (n, null), step: arr(n, -1), sh: arr(n, 0), nolin: arr(n, false) };
}
function fill(c        , i        , mat        , f       , nol         , x        , y        , nx        , ny        )       {
  const raw = typeof f === "function" ? f(x, y, nx, ny) : typeof f === "number" ? f : evalShade(f, x, y, nx, ny);
  c.mat[i] = mat;
  c.step[i] = -1;
  c.sh[i] = clamp(Math.fround(raw), 0, 1);
  c.nolin[i] = nol;
}
export function ellipse(c        , cx        , cy        , rx        , ry        , mat        , f       , nol = false)       {
  for (let i = 0; i < c.mat.length; i++) {
    const x = (i % c.w + 0.5) / c.k, y = (Math.floor(i / c.w) + 0.5) / c.k, nx = (x - cx) / rx, ny = (y - cy) / ry;
    if (nx * nx + ny * ny > 1) continue;
    fill(c, i, mat, f, nol, x, y, nx, ny);
  }
}
export function rect(c        , x0        , y0        , x1        , y1        , mat        , f       , nol = false)       {
  for (let i = 0; i < c.mat.length; i++) {
    const x = (i % c.w + 0.5) / c.k, y = (Math.floor(i / c.w) + 0.5) / c.k;
    if (x < x0 || x >= x1 || y < y0 || y >= y1) continue;
    fill(c, i, mat, f, nol, x, y, (x - x0) / Math.max(x1 - x0, 1e-6), (y - y0) / Math.max(y1 - y0, 1e-6));
  }
}
export function canvasSprite(c        )         {
  return { w: c.w, h: c.h, foot: [Math.floor(c.ax * c.k + 0.5), Math.floor(c.ay * c.k + 0.5)], mat: c.mat, step: c.step, sh: c.sh, nolin: c.nolin };
}
export function place(c        , x0        , y0        , grid                   , mat               , legend               , flip = false, shift = 0, keep                = null)       {
  for (let j = 0; j < grid.length; j++) {
    const row = flip ? [...at(grid, j)].reverse() : [...at(grid, j)], y = y0 + j;
    if (y < 0 || y >= c.h) continue;
    for (let i = 0; i < row.length; i++) {
      const ch = at(row, i), x = x0 + i;
      if (ch === "." || x < 0 || x >= c.w) continue;
      const digit = ch >= "0" && ch <= "9", hit = digit ? null : legend === null ? undefined : legend[ch];
      if ((digit && mat === null) || (!digit && hit === undefined)) return die(`art: bad stamp pixel "${ch}"`);
      const name = digit ? (mat          ) : (hit                             )[0], top = ramp(name).length - 1;
      const st = clamp((digit ? Number(ch) : (hit                             )[1]) + shift, 0, top), p = y * c.w + x;
      if (keep !== null && at(c.mat, p) !== keep) continue;
      c.mat[p] = name;
      c.sh[p] = Math.fround(st / Math.max(top, 1));
      c.step[p] = st;
      c.nolin[p] = false;
    }
  }
}
export function stamp(c        , x0        , y0        , grid                   , mat        , flip = false, shift = 0)       {
  place(c, x0, y0, grid, mat, null, flip, shift, null);
}
export function stampAt(c        , bx        , by        , grid                   , mat        , flip = false, shift = 0)       {
  stamp(c, roundEven(bx * c.k - at(grid, 0).length / 2), roundEven(by * c.k - grid.length / 2), grid, mat, flip, shift);
}
