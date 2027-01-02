import { rgbToLab,          } from "./ref-palette.js";
import { RECIPE_MAX_DIM } from "./recipe-validate.js";

/** Offline colour-vision simulation and CIEDE2000 pair verdict (Phase 1c.4 A4-1). Pure maths. Inputs are never mutated and nothing is stored. */
                                                                   
                                         
                                       
                                                       
                                                                                              
                                                                                                                                               
                                                                           
                              
                                 
                             
                         
                           
                             
  
                                                                                                                                     

/** COLOUR_LINT_DELTA_E_MIN: a pair passes only when every view, rounded to 1 decimal, is at least this CIEDE2000 distance. */
export const COLOUR_LINT_DELTA_E_MIN = 20;
export const CVD_DEFAULTS = Object.freeze({ deltaE00Min: COLOUR_LINT_DELTA_E_MIN, shapeCue: false });

const BYTE_MAX = 255, STRIDE = 4, ALPHA = 3, MIN_DIM = 1, ZERO = 0, ONE = 1;
const DEG = 180 / Math.PI, RAD = Math.PI / 180;
const POW25_7 = 6103515625;
const KL = 1, KC = 1, KH = 1;

const decode = (c        )         => (c / BYTE_MAX <= 0.04045 ? c / BYTE_MAX / 12.92 : ((c / BYTE_MAX + 0.055) / 1.055) ** 2.4);
const SRGB_TO_LINEAR = Float64Array.from({ length: BYTE_MAX + ONE }, (_, c) => decode(c));
const encodeByte = (c        )         => {
  const v = Math.min(ONE, Math.max(ZERO, c));
  const s = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  return Math.round(s * BYTE_MAX);
};

/** Viénot, Brettel & Mollon 1999, linear RGB. The RGB-to-LMS matrix is the Hunt-Pointer-Estevez transform carried through CIE XYZ, which is the matrix that paper publishes. */
const LMS_L = [17.8824, 43.5161, 4.11935]         ;
const LMS_M = [3.45565, 27.1554, 3.86714]         ;
const LMS_S = [0.0299566, 0.184309, 1.46709]         ;
const RGB_R = [0.0809444479, -0.130504409, 0.116721066]         ;
const RGB_G = [-0.0102485335, 0.0540193266, -0.113614708]         ;
const RGB_B = [-0.000365296938, -0.00412161469, 0.693511405]         ;

export const CVD_MODES                     = Object.freeze(["protanopia", "deuteranopia", "tritanopia"]         );

function modeOk(mode        )                  {
  return mode === "protanopia" || mode === "deuteranopia" || mode === "tritanopia";
}

function channelOk(c        )          {
  return Number.isInteger(c) && c >= ZERO && c <= BYTE_MAX;
}

function rgbOk(rgb        )          {
  return Array.isArray(rgb) && rgb.length === 3 && channelOk(rgb[0]) && channelOk(rgb[1]) && channelOk(rgb[2]);
}

const dot = (m                                   , r        , g        , b        )         => m[0] * r + m[1] * g + m[2] * b;

function project(l        , m        , s        , mode         )                                    {
  if (mode === "protanopia") {
    return [2.02344 * m - 2.52581 * s, m, s];
  }
  if (mode === "deuteranopia") {
    return [l, 0.494207 * l + 1.24827 * s, s];
  }
  return [l, m, -0.395913 * l + 0.801109 * m];
}

function simulateLinear(r        , g        , b        , mode         )         {
  const lr = SRGB_TO_LINEAR[r] ?? ZERO, lg = SRGB_TO_LINEAR[g] ?? ZERO, lb = SRGB_TO_LINEAR[b] ?? ZERO;
  const lms = project(dot(LMS_L, lr, lg, lb), dot(LMS_M, lr, lg, lb), dot(LMS_S, lr, lg, lb), mode);
  return [encodeByte(dot(RGB_R, lms[0], lms[1], lms[2])), encodeByte(dot(RGB_G, lms[0], lms[1], lms[2])), encodeByte(dot(RGB_B, lms[0], lms[1], lms[2]))];
}

/** Simulate one sRGB colour, channels 0..255, as that dichromat sees it. */
export function simulateCvd(rgb        , mode         )         {
  if (!rgbOk(rgb)) {
    throw new RangeError("simulateCvd: rgb must be three integers 0..255");
  }
  if (!modeOk(mode)) {
    throw new RangeError("simulateCvd: unknown mode");
  }
  return simulateLinear(rgb[0], rgb[1], rgb[2], mode);
}

function hueDeg(ap        , b        )         {
  if (ap === ZERO && b === ZERO) {
    return ZERO;
  }
  const h = Math.atan2(b, ap) * DEG;
  return h < ZERO ? h + 360 : h;
}

/** CIEDE2000 with kL = kC = kH = 1. */
export function deltaE00(lab1     , lab2     )         {
  const l1 = lab1[0], a1 = lab1[1], b1 = lab1[2], l2 = lab2[0], a2 = lab2[1], b2 = lab2[2];
  const c1 = Math.hypot(a1, b1), c2 = Math.hypot(a2, b2), cBar = (c1 + c2) / 2;
  const g = 0.5 * (ONE - Math.sqrt(cBar ** 7 / (cBar ** 7 + POW25_7)));
  const ap1 = (ONE + g) * a1, ap2 = (ONE + g) * a2;
  const cp1 = Math.hypot(ap1, b1), cp2 = Math.hypot(ap2, b2);
  const hp1 = hueDeg(ap1, b1), hp2 = hueDeg(ap2, b2);
  const dL = l2 - l1, dC = cp2 - cp1;
  let dhp = ZERO;
  if (cp1 * cp2 !== ZERO) {
    dhp = hp2 - hp1;
    if (dhp > 180) {
      dhp -= 360;
    } else if (dhp < -180) {
      dhp += 360;
    }
  }
  const dH = 2 * Math.sqrt(cp1 * cp2) * Math.sin((dhp * RAD) / 2);
  const lBar = (l1 + l2) / 2, cpBar = (cp1 + cp2) / 2;
  let hBar = hp1 + hp2;
  if (cp1 * cp2 !== ZERO) {
    if (Math.abs(hp1 - hp2) > 180) {
      hBar += hp1 + hp2 < 360 ? 360 : -360;
    }
    hBar /= 2;
  }
  const t = ONE - 0.17 * Math.cos((hBar - 30) * RAD) + 0.24 * Math.cos(2 * hBar * RAD) + 0.32 * Math.cos((3 * hBar + 6) * RAD) - 0.2 * Math.cos((4 * hBar - 63) * RAD);
  const dTheta = 30 * Math.exp(-(((hBar - 275) / 25) ** 2));
  const rc = 2 * Math.sqrt(cpBar ** 7 / (cpBar ** 7 + POW25_7));
  const sl = ONE + (0.015 * (lBar - 50) ** 2) / Math.sqrt(20 + (lBar - 50) ** 2);
  const sc = ONE + 0.045 * cpBar, sh = ONE + 0.015 * cpBar * t;
  const rt = -Math.sin(2 * dTheta * RAD) * rc;
  const tL = dL / (KL * sl), tC = dC / (KC * sc), tH = dH / (KH * sh);
  return Math.sqrt(tL ** 2 + tC ** 2 + tH ** 2 + rt * tC * tH);
}

function labOf(rgb        )      {
  return rgbToLab(rgb[0], rgb[1], rgb[2]);
}

function pairDelta(a        , b        , mode                    )         {
  if (mode === "normal") {
    return deltaE00(labOf(a), labOf(b));
  }
  return deltaE00(labOf(simulateLinear(a[0], a[1], a[2], mode)), labOf(simulateLinear(b[0], b[1], b[2], mode)));
}

const round1 = (n        )         => Math.round(n * 10) / 10;

/** Four CIEDE2000 distances rounded to 1 decimal, the lowest rounded view, and pass or warn. shapeCue is recorded and does not change level. */
export function cvdPairVerdict(a        , b        , shapeCue          = CVD_DEFAULTS.shapeCue)                 {
  if (!rgbOk(a) || !rgbOk(b)) {
    throw new RangeError("cvdPairVerdict: colours must be three integers 0..255");
  }
  if (typeof shapeCue !== "boolean") {
    throw new RangeError("cvdPairVerdict: shapeCue must be boolean");
  }
  const deltaE00              = {
    normal: round1(pairDelta(a, b, "normal")),
    protanopia: round1(pairDelta(a, b, "protanopia")),
    deuteranopia: round1(pairDelta(a, b, "deuteranopia")),
    tritanopia: round1(pairDelta(a, b, "tritanopia")),
  };
  const views                                          = [["normal", deltaE00.normal], ["protanopia", deltaE00.protanopia], ["deuteranopia", deltaE00.deuteranopia], ["tritanopia", deltaE00.tritanopia]];
  let mode          = "normal", value = deltaE00.normal;
  for (const view of views) {
    if (view[1] < value) {
      value = view[1];
      mode = view[0];
    }
  }
  const level           = value >= COLOUR_LINT_DELTA_E_MIN ? "pass" : "warn";
  return { deltaE00, lowest: { mode, value }, limit: COLOUR_LINT_DELTA_E_MIN, level, shapeCue };
}

function pixelsOk(px           )          {
  return Number.isInteger(px.w) && Number.isInteger(px.h) && px.w >= MIN_DIM && px.h >= MIN_DIM && px.w <= RECIPE_MAX_DIM && px.h <= RECIPE_MAX_DIM && px.rgba.length === px.w * px.h * STRIDE;
}

/** New RGBA buffer seen through one dichromacy. Alpha is copied. The input is not mutated. Size is capped at RECIPE_MAX_DIM. */
export function simulateCvdPixels(px           , mode         )            {
  if (!pixelsOk(px)) {
    throw new RangeError("simulateCvdPixels: bad buffer");
  }
  if (!modeOk(mode)) {
    throw new RangeError("simulateCvdPixels: unknown mode");
  }
  const rgba = new Uint8Array(px.rgba.length);
  for (let i = ZERO; i < px.rgba.length; i += STRIDE) {
    const sim = simulateLinear(px.rgba[i] ?? ZERO, px.rgba[i + 1] ?? ZERO, px.rgba[i + 2] ?? ZERO, mode);
    rgba[i] = sim[0];
    rgba[i + 1] = sim[1];
    rgba[i + 2] = sim[2];
    rgba[i + ALPHA] = px.rgba[i + ALPHA] ?? ZERO;
  }
  return { w: px.w, h: px.h, rgba };
}

const freezeSwatch = (s               )                => Object.freeze(s);

/** Accessibility spec section 2.6 safe pairs, checked in all three simulations. */
export const CVD_SAFE_SWATCHES                           = Object.freeze([
  freezeSwatch({ ally: "#1f6fd6", enemy: "#f09618", allyName: "Cyan-Blue", enemyName: "Amber" }),
  freezeSwatch({ ally: "#6a3fd1", enemy: "#f2c230", allyName: "Violet", enemyName: "Gold" }),
  freezeSwatch({ ally: "#1d2b53", enemy: "#f4efe2", allyName: "Ink Navy", enemyName: "Ivory" }),
]);

