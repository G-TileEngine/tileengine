                                         

                                                             
export const STYLE_BIBLE = {
  contact: [6, 8, 14, 165]        , outline: [10, 11, 20, 255]        , dmgShadow: [120, 30, 20, 255]        ,
  dmgImpact: [255, 255, 255, 255]        , dmgRise: [255, 214, 90, 255]        , badgePlate: [10, 22, 34, 225]        ,
  badgeGold: [248, 204, 72, 255]        , badgeCyan: [72, 244, 255, 200]        , badgeFill: [255, 236, 110, 255]        ,
  badgeOutline: [20, 50, 70, 255]        , barPlate: [12, 15, 24, 225]        , eliteBorder: [214, 170, 70, 255]        ,
  eliteFill: [232, 56, 66, 255]        , eliteHi: [255, 130, 136, 255]        , chipTail: [255, 240, 200, 255]        ,
  allyBorder: [48, 120, 140, 255]        , allyFill: [56, 214, 222, 255]        , allyHi: [170, 252, 255, 255]        , notch: [12, 15, 24, 170]        ,
  inkFlash: [12, 10, 36, 225]        , stageBg: [16, 20, 32, 255]        , stageWall: [22, 26, 40, 255]        , tileA: [24, 30, 46, 255]        ,
  tileB: [28, 35, 52, 255]        , tileHi: [38, 48, 70, 255]        , rain: [150, 195, 235, 65]        , haloOuter: [232, 72, 58, 38]        ,
  haloInner: [255, 190, 96, 42]        , haloCyan: [72, 244, 255, 34]        , accentCyan: [72, 244, 255, 255]        , accentGold: [248, 204, 72, 255]        ,
  accentCrimson: [232, 56, 66, 255]        , unitInk: [14, 16, 24, 255]        ,
}         ;
const NO_ROW = 0, SPACE = " ", BLANK_GLYPH                    = [0, 0, 0, 0, 0, 0, 0];
export const GLYPHS_5X7                                              = {
  "0": [14, 17, 19, 21, 25, 17, 14], "1": [4, 12, 4, 4, 4, 4, 14], "2": [14, 17, 1, 2, 4, 8, 31], "3": [30, 1, 1, 14, 1, 1, 30], "4": [2, 6, 10, 18, 31, 2, 2],
  "5": [31, 16, 30, 1, 1, 17, 14], "6": [6, 8, 16, 30, 17, 17, 14], "7": [31, 1, 2, 4, 8, 8, 8], "8": [14, 17, 17, 14, 17, 17, 14], "9": [14, 17, 17, 15, 1, 1, 14],
  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30], E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16], G: [14, 17, 16, 19, 17, 17, 14], H: [17, 17, 17, 31, 17, 17, 17], I: [31, 4, 4, 4, 4, 4, 31], J: [7, 2, 2, 2, 18, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31], M: [17, 27, 21, 21, 17, 17, 17], N: [17, 25, 25, 21, 19, 19, 17], O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16], Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 27, 17], X: [17, 17, 10, 4, 10, 17, 17], Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31], "!": [4, 4, 4, 4, 4, 0, 4], "-": [0, 0, 0, 31, 0, 0, 0], "+": [0, 4, 4, 31, 4, 4, 0], ".": [0, 0, 0, 0, 0, 0, 4],
  ",": [0, 0, 0, 0, 0, 4, 8], ":": [0, 4, 0, 0, 0, 4, 0], "?": [14, 17, 2, 4, 4, 0, 4], " ": BLANK_GLYPH,
};
const blank = (w        , h        )         => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });
function putRect(px        , x0        , y0        , w        , h        , rgba      )       {
  const x1 = Math.min(px.w, x0 + w), y1 = Math.min(px.h, y0 + h);
  for (let y = Math.max(0, y0); y < y1; y += 1) {
    for (let x = Math.max(0, x0); x < x1; x += 1) px.data.set(rgba, (y * px.w + x) * 4);
  }
}
export const measurePxText = (text        , scale        )                                             => {
  const s = Math.max(1, Math.round(scale));
  return text.length === 0 ? { w: 0, h: 0 } : { w: (text.length * 6 - 1) * s, h: 7 * s };
};
export function drawPxText(px        , text        , ox        , oy        , scale        , fill      , outline       = STYLE_BIBLE.outline, shadow       )       {
  const s = Math.max(1, Math.round(scale)), up = text.toUpperCase();
  const plot = (dx        , dy        , sz        , rgba      )       => {
    for (let i = 0; i < up.length; i += 1) {
      const ch = up[i] ?? SPACE, rows = Object.hasOwn(GLYPHS_5X7, ch) ? GLYPHS_5X7[ch] ?? BLANK_GLYPH : BLANK_GLYPH;
      for (let r = 0; r < 7; r += 1) {
        const bits = rows[r] ?? NO_ROW;
        for (let c = 0; c < 5; c += 1) {
          if ((bits & (1 << (4 - c))) === 0) continue;
          putRect(px, ox + (i * 6 + c) * s + dx, oy + r * s + dy, sz, sz, rgba);
        }
      }
    }
  };
  for (const [dx, dy, sz, col] of [...(shadow === undefined ? [] : [[0, 0, s * 3, shadow]         ]), [-s, -s, s * 3, outline]         , [0, 0, s, fill]         ]) plot(dx, dy, sz, col);
}
export function bakeDamagePop(text        , impact         )         {
  const s = 1, sz = measurePxText(text, s), px = blank(sz.w + s * 3, sz.h + s * 3);
  drawPxText(px, text, s, s, s, impact ? STYLE_BIBLE.dmgImpact : STYLE_BIBLE.dmgRise, STYLE_BIBLE.outline, STYLE_BIBLE.dmgShadow);
  return px;
}
export function bakeCalloutBadge(text        , plated         , scale = 1)         {
  const s = Math.max(1, Math.round(scale)), sz = measurePxText(text, s), padX = plated ? 3 : s * 2, padY = plated ? 2 : s * 2, w = sz.w + padX * 2, h = sz.h + padY * 2, px = blank(w, h);
  if (plated) {
    putRect(px, 0, 0, w, h, STYLE_BIBLE.badgeGold);
    putRect(px, 2, 2, w - 4, h - 4, STYLE_BIBLE.badgePlate);
    for (const [rx, ry, rw, rh] of [[3, 3, w - 6, 1], [3, h - 4, w - 6, 1], [3, 3, 1, h - 6], [w - 4, 3, 1, h - 6]]         ) putRect(px, rx, ry, rw, rh, STYLE_BIBLE.badgeCyan);
  }
  drawPxText(px, text, padX, padY, s, STYLE_BIBLE.badgeFill, STYLE_BIBLE.badgeOutline);
  return px;
}
export function bakeHpBar(hp        , maxHp        , tailHp        , kind                  , w = kind === "elite" ? 20 : 16, h = 4)         {
  const px = blank(w, h), inner = Math.max(1, w - 2), cap = Math.max(1, maxHp), fillW = Math.max(0, Math.min(inner, Math.round((hp / cap) * inner))), tailW = Math.max(fillW, Math.min(inner, Math.round((tailHp / cap) * inner)));
  putRect(px, 0, 0, w, h, kind === "elite" ? STYLE_BIBLE.eliteBorder : STYLE_BIBLE.allyBorder);
  putRect(px, 1, 1, w - 2, h - 2, STYLE_BIBLE.barPlate);
  putRect(px, 1 + fillW, 1, Math.max(0, tailW - fillW), h - 2, STYLE_BIBLE.chipTail);
  putRect(px, 1, 1, fillW, h - 2, kind === "elite" ? STYLE_BIBLE.eliteFill : STYLE_BIBLE.allyFill);
  putRect(px, 1, 1, fillW, 1, kind === "elite" ? STYLE_BIBLE.eliteHi : STYLE_BIBLE.allyHi);
  if (kind === "elite" && inner >= 8) {
    for (let q = 1; q <= 3; q += 1) putRect(px, 1 + Math.round((inner * q) / 4), 1, 1, h - 2, STYLE_BIBLE.notch);
  }
  return px;
}
export function bakeContactEllipse(w        , h        )         {
  const px = blank(w, h), rx = w / 2, ry = h / 2;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const dx = (x + 0.5 - rx) / rx, dy = (y + 0.5 - ry) / ry;
      if (dx * dx + dy * dy > 1) continue;
      px.data.set(STYLE_BIBLE.contact, (y * w + x) * 4);
    }
  }
  return px;
}

function blendPx(px        , x        , y        , rgba      )       {
  if (x < 0 || y < 0 || x >= px.w || y >= px.h || rgba[3] <= 0) return;
  const i = (y * px.w + x) * 4, a = rgba[3] / 255, inv = 1 - a, curA = (px.data[i + 3] ?? NO_ROW) / 255, outA = a + curA * inv;
  if (outA <= 0) return;
  for (let c = 0; c < 3; c += 1) px.data[i + c] = Math.round(((rgba[c] ?? NO_ROW) * a + (px.data[i + c] ?? NO_ROW) * curA * inv) / outA);
  px.data[i + 3] = Math.round(outA * 255);
}
function putHalo(px        , cx        , cy        , rx        , ry        , rgba      )       {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y += 1) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x += 1) {
      if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 > 1) continue;
      blendPx(px, x, y, rgba);
    }
  }
}
export function bakeInkFlash(w        , h        )         {
  const px = blank(w, h);
  putRect(px, 0, 0, w, h, STYLE_BIBLE.inkFlash);
  return px;
}
export function bakeAfterimage(w        , h        , step        )         {
  const px = blank(w, h), alpha = Math.max(48, 168 - step * 34);
  putRect(px, Math.max(1, Math.floor(w * 0.25)), Math.max(1, Math.floor(h * 0.12)), Math.max(4, Math.floor(w * 0.5)), Math.max(6, Math.floor(h * 0.72)), [STYLE_BIBLE.unitInk[0], STYLE_BIBLE.unitInk[1], STYLE_BIBLE.unitInk[2], Math.min(220, alpha + 40)]);
  putRect(px, Math.max(2, Math.floor(w * 0.31)), Math.max(2, Math.floor(h * 0.18)), Math.max(3, Math.floor(w * 0.38)), Math.max(4, Math.floor(h * 0.6)), [STYLE_BIBLE.accentCyan[0], STYLE_BIBLE.accentCyan[1], STYLE_BIBLE.accentCyan[2], alpha]);
  return px;
}
export function bakeRainFrame(w        , h        , frame        )         {
  const px = blank(w, h);
  for (let k = 0; k < 20; k += 1) {
    const x0 = (k * 29 + frame * 6) % Math.max(1, w), y0 = (k * 19 + frame * 13) % Math.max(1, h);
    for (let s = 0; s < 5; s += 1) blendPx(px, x0 - (s >= 3 ? 1 : 0), y0 + s, STYLE_BIBLE.rain);
  }
  return px;
}
export function bakeMidnightStage(cols        , rows        , tileW        , tileH        )         {
  const w = cols * tileW, h = rows * tileH, px = blank(w, h);
  putRect(px, 0, 0, w, h, STYLE_BIBLE.stageBg);
  putRect(px, 0, 0, w, tileH, STYLE_BIBLE.stageWall);
  putRect(px, Math.floor(w * 0.36), 2, Math.floor(w * 0.28), tileH - 3, STYLE_BIBLE.accentCrimson);
  putRect(px, Math.floor(w * 0.36), 2, Math.floor(w * 0.28), 2, STYLE_BIBLE.accentGold);
  putRect(px, Math.floor(w * 0.45), 6, Math.floor(w * 0.1), 4, STYLE_BIBLE.accentCyan);
  for (let r = 1; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      putRect(px, c * tileW + 1, r * tileH + 1, tileW - 2, tileH - 2, (r + c) % 2 === 0 ? STYLE_BIBLE.tileA : STYLE_BIBLE.tileB);
      putRect(px, c * tileW + 1, r * tileH + 1, tileW - 2, 1, STYLE_BIBLE.tileHi);
    }
  }
  for (const [cx, cy, rx, ry, col] of [[Math.floor(w * 0.2), tileH, 14, 10, STYLE_BIBLE.haloOuter], [Math.floor(w * 0.2), tileH, 7, 5, STYLE_BIBLE.haloInner], [Math.floor(w * 0.8), tileH, 14, 10, STYLE_BIBLE.haloOuter], [Math.floor(w * 0.8), tileH, 7, 5, STYLE_BIBLE.haloInner], [Math.floor(w * 0.5), tileH + 2, 18, 12, STYLE_BIBLE.haloCyan]]         ) putHalo(px, cx, cy, rx, ry, col);
  return px;
}
const putPx = (px        , x        , y        , rgba      )       => {
  if (x >= 0 && y >= 0 && x < px.w && y < px.h) {
    px.data.set(rgba, (y * px.w + x) * 4);
  }
};
/** C2b: deterministic 3-band crescent slash smear (white core, cyan inner edge, accent outer edge), opening toward +x; no blur. */
export function bakeSlashArc(size        , crit         )         {
  const accent = crit ? STYLE_BIBLE.accentCrimson : STYLE_BIBLE.accentGold;
  const px = blank(size, size), cx = size * 0.3, cy = (size - 1) / 2, outer = size * 0.62, inner = size * 0.4;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const dx = x - cx, dy = y - cy, d = Math.sqrt(dx * dx + dy * dy);
      if (dx < 0 || d > outer || d < inner) continue;
      putPx(px, x, y, d >= outer - 1.25 ? accent : d <= inner + 1.25 ? STYLE_BIBLE.accentCyan : STYLE_BIBLE.dmgImpact);
    }
  }
  return px;
}
                                                       
function putTorii(px        , tx        , tw        , top        , foot        )       {
  const mid = tx + Math.floor(tw / 2);
  putRect(px, tx - 4, top, tw + 8, 5, STYLE_BIBLE.accentCrimson);
  putRect(px, tx - 4, top, tw + 8, 2, STYLE_BIBLE.accentGold);
  putRect(px, tx + 2, top + 10, tw - 4, 4, STYLE_BIBLE.accentCrimson);
  putRect(px, tx + 6, top + 5, 6, Math.max(0, foot - top - 5), STYLE_BIBLE.accentCrimson);
  putRect(px, tx + tw - 12, top + 5, 6, Math.max(0, foot - top - 5), STYLE_BIBLE.accentCrimson);
  putRect(px, mid - 5, top + 16, 10, 12, STYLE_BIBLE.accentCyan);
  putHalo(px, mid, top + 22, 18, 14, STYLE_BIBLE.haloCyan);
}
function putLantern(px        , lx        , ly        , lh        )       {
  putRect(px, lx - 4, ly, 8, lh, STYLE_BIBLE.accentCrimson);
  putRect(px, lx - 2, ly + 2, 4, Math.max(2, lh - 4), STYLE_BIBLE.accentGold);
  putHalo(px, lx, ly + Math.floor(lh / 2), 16, 12, STYLE_BIBLE.haloOuter);
  putHalo(px, lx, ly + Math.floor(lh / 2), 8, 6, STYLE_BIBLE.haloInner);
}
/** H1: cached upper temple eaves + lanterns + crimson torii layer (Style B corridor or vertical fallback). */
export function bakeTempleEaves(w        , h        , orientation                  )         {
  const px = blank(Math.max(1, w), Math.max(1, h));
  putRect(px, 0, 0, px.w, px.h, STYLE_BIBLE.stageBg);
  if (orientation === "vertical") {
    const mx = Math.floor(px.w * 0.78), my = Math.floor(px.h * 0.24), ty = Math.max(8, px.h - 16), tw = Math.max(44, Math.floor(px.w * 0.42));
    putHalo(px, mx, my, 16, 16, STYLE_BIBLE.tileHi);
    putHalo(px, mx, my, 8, 8, STYLE_BIBLE.rain);
    putRect(px, 0, ty, px.w, px.h - ty, STYLE_BIBLE.stageWall);
    putRect(px, 0, ty, px.w, 2, STYLE_BIBLE.tileHi);
    putTorii(px, Math.floor((px.w - tw) / 2), tw, Math.max(6, ty - Math.min(54, Math.floor(px.h * 0.62))), ty);
    for (const f of [0.18, 0.82]) putLantern(px, Math.floor(px.w * f), Math.max(4, ty - 18), 10);
    return px;
  }
  const ridgeH = Math.min(Math.floor(px.h * 0.34), 34), curbH = Math.min(6, px.h), wallH = Math.max(0, px.h - ridgeH - curbH);
  putRect(px, 0, 0, px.w, px.h - curbH, STYLE_BIBLE.stageWall);
  for (let x = 0; x < px.w; x += 8) {
    putRect(px, x, 2, 2, Math.max(0, ridgeH - 4), STYLE_BIBLE.outline);
    putRect(px, x + 2, 2, 1, Math.max(0, ridgeH - 4), STYLE_BIBLE.tileHi);
  }
  for (let x = 8; x < Math.floor(px.w * 0.66); x += 28) {
    putRect(px, x, ridgeH + 6, 18, Math.max(0, wallH - 12), STYLE_BIBLE.tileA);
    putRect(px, x + 8, ridgeH + 6, 2, Math.max(0, wallH - 12), STYLE_BIBLE.outline);
  }
  for (const f of [0.14, 0.36, 0.56]) putLantern(px, Math.floor(px.w * f), ridgeH + 6, 12);
  putTorii(px, Math.floor(px.w * 0.66), Math.max(46, Math.floor(px.w * 0.24)), Math.max(4, ridgeH - 8), Math.max(20, px.h - curbH));
  putRect(px, 0, px.h - curbH, px.w, curbH, STYLE_BIBLE.tileB);
  putRect(px, 0, px.h - curbH, px.w, 1, STYLE_BIBLE.tileHi);
  return px;
}
/** H1: cached stone balustrade + dark wet roof-tile foreground layer (zero dead bottom void). */
export function bakeRoofForeground(w        , h        , orientation                  )         {
  const px = blank(Math.max(1, w), Math.max(1, h)), railH = Math.min(14, px.h), step = orientation === "vertical" ? 42 : 36;
  putRect(px, 0, 0, px.w, px.h, STYLE_BIBLE.stageBg);
  putRect(px, 0, 0, px.w, railH, STYLE_BIBLE.stageWall);
  putRect(px, 0, 0, px.w, 2, STYLE_BIBLE.tileHi);
  putRect(px, 0, Math.max(0, railH - 2), px.w, 2, STYLE_BIBLE.outline);
  for (let x = 6; x < px.w; x += step) {
    putRect(px, x, 0, 6, railH, STYLE_BIBLE.tileB);
    putRect(px, x, 0, 6, 2, STYLE_BIBLE.tileHi);
    putRect(px, x + 6, 0, 1, railH, STYLE_BIBLE.outline);
  }
  for (let row = 0, y = railH; y < px.h; row += 1, y += 10) {
    const off = (row % 2) * 8;
    for (let x = -off; x < px.w; x += 16) {
      putRect(px, x + 1, y + 1, 14, 8, (row + Math.floor((x + off) / 16)) % 2 === 0 ? STYLE_BIBLE.tileA : STYLE_BIBLE.stageWall);
      putRect(px, x + 1, y + 1, 14, 1, STYLE_BIBLE.tileHi);
      putRect(px, x, y, 16, 1, STYLE_BIBLE.outline);
    }
  }
  return px;
}
