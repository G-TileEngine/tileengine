import { die } from "./palette.js";
export const clamp = (v        , lo        , hi        )         => Math.min(Math.max(v, lo), hi);
export function roundEven(v        )         {
  const f = Math.floor(v), frac = v - f;
  if (frac < 0.5) return f;
  if (frac > 0.5) return f + 1;
  return f % 2 === 0 ? f : f + 1;
}
export function at   (list              , i        )    {
  const v = list[i];
  return v === undefined ? die(`art: index ${i} outside list of ${list.length}`) : v;
}
export function hash2(i        , j        , s        )         {
  const h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041)) >>> 0;
  const m = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((m ^ (m >>> 16)) >>> 0) / 4294967296;
}
export function vnoise(x        , y        , sc        , s        )         {
  const u = x / sc, v = y / sc, i = Math.floor(u), j = Math.floor(v), fx = u - i, fy = v - j;
  const a = hash2(i, j, s), b = hash2(i + 1, j, s), c = hash2(i, j + 1, s), d = hash2(i + 1, j + 1, s);
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}
export function fbm(x        , y        , sc        , s        , oct = 4)         {
  let t = 0, amp = 1, tot = 0;
  for (let o = 0; o < oct; o++) {
    t += amp * vnoise(x, y, sc / 2 ** o, s + o * 31);
    tot += amp;
    amp *= 0.5;
  }
  return t / tot;
}
const NORM = Math.sqrt(0.55 * 0.55 + 0.62 * 0.62 + 0.56 * 0.56);
export const LIGHT = [-0.55 / NORM, -0.62 / NORM, 0.56 / NORM]         ;
export function sphere(nx        , ny        )         {
  const z = Math.sqrt(clamp(1 - nx * nx - ny * ny, 0, 1));
  return 0.5 + 0.5 * (nx * LIGHT[0] + ny * LIGHT[1] + z * LIGHT[2]);
}
export const band = (t        , n        )         => roundEven(clamp(t, 0, 1) * (n - 1));
export const sstep = (a        , b        , x        )         => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export function lightShift(px        , py        , rx        , ry        )         {
  const nx = clamp(px / rx, -1, 1), ny = clamp(py / ry, -1, 1);
  const g = sphere(nx, ny * 0.9) - 0.12 * sstep(0.1, 0.9, px / rx);
  return clamp(roundEven(-0.3 + g * 4.4 - 1.6 * sstep(0.15, 1.0, py / ry)), 0, 4);
}
                                                                                                                         
                       
                                                                                    
                                                                                        
                                                                                                                          
function jitterOf(j                         , x        , y        )         {
  if (j === undefined) return 0;
  const n = j.oct === undefined ? vnoise(x, y, j.scale, j.seed) : fbm(x, y, j.scale, j.seed, j.oct);
  return (n - 0.5) * 2 * j.amp;
}
export function evalShade(spec           , x        , y        , nx        , ny        )         {
  if (spec.kind === "flat") return spec.value + jitterOf(spec.jitter, x, y);
  if (spec.kind === "sphere") return sphere(nx, ny * (spec.scaleY === undefined ? 1 : spec.scaleY)) + jitterOf(spec.jitter, x, y);
  return lightShift(x - (spec.cx === undefined ? 0 : spec.cx), y - (spec.cy === undefined ? 0 : spec.cy), spec.rx, spec.ry) / 4;
}
