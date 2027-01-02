import { PALETTE, rgb } from "./palette.js";
                                                                                              
                                                    
                                                                                                                                                                                    
                                                                                                                               
                                                                                                                                                                                                                                                                                                                                                        
                                                                                                                            
export const REF_PALETTE_DEFAULTS = {
  maxSide: 128, maxColours: 24, rampsMin: 4, rampsMax: 6, stopsMin: 4, stopsMax: 5, guideW: 24, guideH: 28, guideCover: 0.5, underlayAlpha: 0.35, sourceMaxSide: 4096,
  neutralChroma: 10, fiveStopSpan: 24, coolB: 8, warmB: 8, warmA: 4, minSpread: 18, labXn: 0.95047, labZn: 1.08883, labEps: 0.008856, labKappa: 7.787, labOffset: 16 / 116,
}         ;
const D = REF_PALETTE_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3, BYTE = 255, HEX = 16, BIG = 4294967296;
const FEW = "paletteExtractFewColors", BAD = "paletteExtractInvalidSource";
const NO_SAMPLES                    = [];
const byteAt = (b                          , i        )         => b[i] ?? ZERO;
const clampByte = (v        )         => Math.min(BYTE, Math.max(ZERO, Math.round(v)));
const K = new Uint32Array([0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
const rotr = (x        , n        )         => (x >>> n) | (x << (32 - n));
export function sha256Hex(bytes            )         {
  const len = bytes.length, total = Math.ceil((len + 9) / 64) * 64, buf = new Uint8Array(total), view = new DataView(buf.buffer);
  buf.set(bytes);
  buf[len] = 0x80;
  view.setUint32(total - 4, (len * 8) >>> ZERO, false);
  view.setUint32(total - 8, Math.floor((len * 8) / BIG), false);
  const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]), w = new Uint32Array(64);
  for (let off = ZERO; off < total; off += 64) {
    for (let i = ZERO; i < 16; i++) w[i] = view.getUint32(off + i * STRIDE, false);
    for (let i = 16; i < 64; i++) {
      const x = byteAt(w, i - 15), y = byteAt(w, i - 2);
      w[i] = (byteAt(w, i - 16) + (rotr(x, 7) ^ rotr(x, 18) ^ (x >>> 3)) + byteAt(w, i - 7) + (rotr(y, 17) ^ rotr(y, 19) ^ (y >>> 10))) >>> ZERO;
    }
    let a = byteAt(h, 0), b = byteAt(h, 1), c = byteAt(h, 2), d = byteAt(h, 3), e = byteAt(h, 4), f = byteAt(h, 5), g = byteAt(h, 6), hh = byteAt(h, 7);
    for (let i = ZERO; i < 64; i++) {
      const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + byteAt(K, i) + byteAt(w, i)) >>> ZERO;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> ZERO;
      [hh, g, f, e, d, c, b, a] = [g, f, e, (d + t1) >>> ZERO, c, b, a, (t1 + t2) >>> ZERO];
    }
    const add = [a, b, c, d, e, f, g, hh];
    for (let i = ZERO; i < 8; i++) h[i] = (byteAt(h, i) + (add[i] ?? ZERO)) >>> ZERO;
  }
  return [...h].map((v) => v.toString(HEX).padStart(8, "0")).join("");
}
const lin = (c        )         => (c / BYTE <= 0.04045 ? c / BYTE / 12.92 : ((c / BYTE + 0.055) / 1.055) ** 2.4);
const labF = (t        )         => (t > D.labEps ? Math.cbrt(t) : D.labKappa * t + D.labOffset);
const labInv = (t        )         => (t ** 3 > D.labEps ? t ** 3 : (t - D.labOffset) / D.labKappa);
const gamma = (c        )         => clampByte((c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055) * BYTE);
export function rgbToLab(r        , g        , b        )      {
  const R = lin(r), G = lin(g), B = lin(b), y = labF(0.2126729 * R + 0.7151522 * G + 0.072175 * B);
  return [116 * y - 16, 500 * (labF((0.4124564 * R + 0.3575761 * G + 0.1804375 * B) / D.labXn) - y), 200 * (y - labF((0.0193339 * R + 0.119192 * G + 0.9503041 * B) / D.labZn))];
}
export function labToRgb(lab     )                                    {
  const y = (lab[0] + 16) / 116, X = D.labXn * labInv(lab[1] / 500 + y), Y = labInv(y), Z = D.labZn * labInv(y - lab[2] / 200);
  return [gamma(3.2404542 * X - 1.5371385 * Y - 0.4985314 * Z), gamma(-0.969266 * X + 1.8760108 * Y + 0.041556 * Z), gamma(0.0556434 * X - 0.2040259 * Y + 1.0572252 * Z)];
}
export const deltaE76 = (p     , q     )         => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
const hexOf = (c                   )         => `#${c.map((v) => v.toString(HEX).padStart(2, "0")).join("")}`;
const labOfHex = (h        )      => rgbToLab(...rgb(h));
const usable = (px           )          => Number.isInteger(px.w) && Number.isInteger(px.h) && px.w > ZERO && px.h > ZERO && px.w <= D.sourceMaxSide && px.h <= D.sourceMaxSide && px.rgba.length >= px.w * px.h * STRIDE;
export function downscaleRef(px           )             {
  if (!usable(px)) return { w: ZERO, h: ZERO, rgba: new Uint8Array(ZERO), sampleStep: ONE };
  const step = Math.max(ONE, Math.ceil(Math.max(px.w, px.h) / D.maxSide)), w = Math.ceil(px.w / step), h = Math.ceil(px.h / step), out = new Uint8Array(w * h * STRIDE);
  for (let y = ZERO; y < h; y++) {
    for (let x = ZERO; x < w; x++) {
      let r = ZERO, g = ZERO, b = ZERO, a = ZERO, n = ZERO;
      for (let sy = y * step; sy < Math.min(px.h, (y + ONE) * step); sy++) {
        for (let sx = x * step; sx < Math.min(px.w, (x + ONE) * step); sx++) {
          const i = (sy * px.w + sx) * STRIDE, al = byteAt(px.rgba, i + ALPHA);
          [n, a, r, g, b] = [n + ONE, a + al, r + byteAt(px.rgba, i) * al, g + byteAt(px.rgba, i + ONE) * al, b + byteAt(px.rgba, i + 2) * al];
        }
      }
      if (a > ZERO) {
        out.set([clampByte(r / a), clampByte(g / a), clampByte(b / a), clampByte(a / Math.max(ONE, n))], (y * w + x) * STRIDE);
      }
    }
  }
  return { w, h, rgba: out, sampleStep: step };
}
                                      
function samplesOf(d            )           {
  const map = new Map                ();
  for (let i = ZERO; i < d.w * d.h; i++) {
    const o = i * STRIDE;
    if (byteAt(d.rgba, o + ALPHA) === ZERO) continue;
    const key = (byteAt(d.rgba, o) << 16) | (byteAt(d.rgba, o + ONE) << 8) | byteAt(d.rgba, o + 2);
    map.set(key, (map.get(key) ?? ZERO) + ONE);
  }
  return [...map].map(([key, n]) => ({ lab: rgbToLab(key >> 16, (key >> 8) & BYTE, key & BYTE), n }));
}
const axisRange = (items                   , axis        )         => items.reduce((m, s) => Math.max(m, s.lab[axis] ?? ZERO), -Infinity) - items.reduce((m, s) => Math.min(m, s.lab[axis] ?? ZERO), Infinity);
function cmpLab(p        , q        , axis        )         {
  for (const ch of [axis, ZERO, ONE, 2]) {
    const d = (p.lab[ch] ?? ZERO) - (q.lab[ch] ?? ZERO);
    if (d !== ZERO) return d;
  }
  return ZERO;
}
const widestAxis = (items                   )         => (axisRange(items, ONE) > axisRange(items, ZERO) ? (axisRange(items, 2) > axisRange(items, ONE) ? 2 : ONE) : axisRange(items, 2) > axisRange(items, ZERO) ? 2 : ZERO);
const meanOf = (items                   )         => {
  const n = items.reduce((s, m) => s + m.n, ZERO), den = Math.max(ONE, n), sum = [ZERO, ONE, 2].map((ch) => items.reduce((s, m) => s + (m.lab[ch] ?? ZERO) * m.n, ZERO) / den);
  return { lab: [sum[0] ?? ZERO, sum[1] ?? ZERO, sum[2] ?? ZERO], n };
};
export function medianCutLab(samples                   , maxColours        )           {
  const boxes             = samples.length === ZERO ? [] : [[...samples]];
  while (boxes.length > ZERO && boxes.length < maxColours) {
    let best = -ONE, bestRange = ZERO;
    boxes.forEach((items, i) => {
      const range = items.length < 2 ? ZERO : Math.max(axisRange(items, ZERO), axisRange(items, ONE), axisRange(items, 2));
      if (range > bestRange) {
        bestRange = range;
        best = i;
      }
    });
    if (best < ZERO) {
      break;
    }
    const items = boxes[best] ?? NO_SAMPLES, axis = widestAxis(items), sorted = [...items].sort((p, q) => cmpLab(p, q, axis)), mid = Math.max(ONE, Math.floor(sorted.length / 2));
    boxes.splice(best, ONE, sorted.slice(ZERO, mid), sorted.slice(mid));
  }
  return boxes.map(meanOf);
}
                                
const chroma = (lab     )         => Math.hypot(lab[1], lab[2]);
function hueDist(p     , q     )         {
  const pn = chroma(p) < D.neutralChroma, qn = chroma(q) < D.neutralChroma;
  if (pn || qn) return pn && qn ? ZERO : Math.PI;
  const d = Math.abs(Math.atan2(p[2], p[1]) - Math.atan2(q[2], q[1]));
  return d > Math.PI ? Math.PI * 2 - d : d;
}
const famMean = (f        )      => meanOf(f).lab;
function groupFamilies(colours                   , distinct        )           {
  let families           = colours.map((c) => [c]);
  while (families.length > Math.min(distinct, D.rampsMax) && families.length > ONE) {
    let bi = ZERO, bj = ONE, best = Infinity;
    for (let i = ZERO; i < families.length; i++) {
      for (let j = i + ONE; j < families.length; j++) {
        const d = hueDist(famMean(families[i] ?? NO_SAMPLES), famMean(families[j] ?? NO_SAMPLES));
        if (d < best) {
          best = d;
          bi = i;
          bj = j;
        }
      }
    }
    families[bi] = [...(families[bi] ?? NO_SAMPLES), ...(families[bj] ?? NO_SAMPLES)];
    families = families.filter((_, i) => i !== bj);
  }
  while (families.length < Math.min(distinct, D.rampsMin)) {
    let pick = -ONE, span = ZERO;
    families.forEach((f, i) => {
      const r = f.length > ONE ? axisRange(f, ZERO) : ZERO;
      if (r > span) {
        span = r;
        pick = i;
      }
    });
    if (pick < ZERO) {
      break;
    }
    const sorted = [...(families[pick] ?? NO_SAMPLES)].sort((p, q) => cmpLab(p, q, ZERO)), mid = Math.max(ONE, Math.floor(sorted.length / 2));
    families.splice(pick, ONE, sorted.slice(ZERO, mid), sorted.slice(mid));
  }
  return families;
}
function rampStops(f        )           {
  const mean = famMean(f);
  let lo = f.reduce((m, s) => Math.min(m, s.lab[0]), Infinity), hi = f.reduce((m, s) => Math.max(m, s.lab[0]), -Infinity);
  if (hi - lo < D.minSpread) {
    lo = Math.max(ZERO, mean[0] - D.minSpread / 2);
    hi = Math.min(100, mean[0] + D.minSpread / 2);
  }
  const count = hi - lo >= D.fiveStopSpan ? D.stopsMax : D.stopsMin, stops                               = [];
  for (let i = ZERO; i < count; i++) {
    const t = i / (count - ONE), c = labToRgb([lo + (hi - lo) * t, mean[1] + t * D.warmA, mean[2] - (ONE - t) * D.coolB + t * D.warmB]);
    stops.push({ hex: hexOf(c), L: rgbToLab(c[0], c[1], c[2])[0] });
  }
  return stops.sort((p, q) => p.L - q.L).map((s) => s.hex);
}
function nearestRamp(stops                   )                                   {
  const labs = stops.map(labOfHex);
  let best = "", bestD = Infinity;
  for (const [name, hexes] of Object.entries(PALETTE.ramps)) {
    const pl = hexes.map(labOfHex);
    if (pl.length === ZERO) continue;
    let sum = ZERO;
    for (let i = ZERO; i < labs.length; i++) {
      const a = labs[i], b = pl[labs.length === ONE ? ZERO : Math.round((i * (pl.length - ONE)) / (labs.length - ONE))];
      if (a !== undefined && b !== undefined) {
        sum += deltaE76(a, b);
      }
    }
    const mean = sum / Math.max(ONE, labs.length);
    if (mean < bestD) {
      bestD = mean;
      best = name;
    }
  }
  return { ramp: best, deltaE: bestD === Infinity ? ZERO : bestD };
}
export function guideMask(px           )           {
  const ok = usable(px), rows           = [];
  for (let gy = ZERO; gy < D.guideH; gy++) {
    let row = "";
    for (let gx = ZERO; gx < D.guideW; gx++) {
      if (!ok) {
        row += "0";
        continue;
      }
      const x0 = (gx * px.w) / D.guideW, x1 = ((gx + ONE) * px.w) / D.guideW, y0 = (gy * px.h) / D.guideH, y1 = ((gy + ONE) * px.h) / D.guideH;
      let cover = ZERO, area = ZERO;
      for (let sy = Math.floor(y0); sy < Math.ceil(y1); sy++) {
        for (let sx = Math.floor(x0); sx < Math.ceil(x1); sx++) {
          const part = Math.max(ZERO, Math.min(x1, sx + ONE) - Math.max(x0, sx)) * Math.max(ZERO, Math.min(y1, sy + ONE) - Math.max(y0, sy));
          area += part;
          if (byteAt(px.rgba, (sy * px.w + sx) * STRIDE + ALPHA) > ZERO) {
            cover += part;
          }
        }
      }
      row += area > ZERO && cover / area >= D.guideCover ? "1" : "0";
    }
    rows.push(row);
  }
  return rows;
}
export function extractRefPalette(px           )                 {
  const base = { kind: "palette-extract", formatVersion: 1, method: "median-cut-lab" }         ;
  const underlay              = { w: D.guideW, h: D.guideH, alpha: D.underlayAlpha, mask: guideMask(px) };
  if (!usable(px)) return { ...base, source: { w: ZERO, h: ZERO, hash: sha256Hex(new Uint8Array(ZERO)) }, sampleStep: ONE, ramps: [], underlay, notes: [BAD] };
  const down = downscaleRef(px), samples = samplesOf(down), distinct = samples.length;
  const families = groupFamilies(medianCutLab(samples, D.maxColours), distinct), total = samples.reduce((s, c) => s + c.n, ZERO);
  const built = families.map((f, i) => {
    const stops = rampStops(f);
    return { id: `r${i}`, stops, nearest: nearestRamp(stops), confidence: total === ZERO ? ZERO : meanOf(f).n / total };
  });
  built.sort((p, q) => q.confidence - p.confidence || (p.id < q.id ? -ONE : p.id > q.id ? ONE : ZERO));
  return { ...base, source: { w: px.w, h: px.h, hash: sha256Hex(px.rgba.subarray(ZERO, px.w * px.h * STRIDE)) }, sampleStep: down.sampleStep, ramps: built, underlay, notes: distinct > ZERO && distinct < D.rampsMin ? [FEW] : [] };
}
