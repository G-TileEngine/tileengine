import { ART_HEALTH_DEFAULTS,                                           } from "./art-health.js";
import { PALETTE, outlineRgb, rgb,          } from "./palette.js";
import { NO_OP, opAt,                    } from "./recipe-inspect.js";
                                                                                                                                                        
                                                                                                                      
                                                                                                                                                                                                                                                                                                                   
                                                                                                                                                                                                                                                                                   
                                                                        
export const READABILITY_DEFAULTS = {
  eyeMinPx: 2, eyeLumaGap: 0.25, faceMinPx: 12, faceFloorPx: 8, faceScaleMin: 0.75, faceScaleMax: 2.5, baseW: 24, baseH: 28,
  headBox: [3, 1, 18, 8], headTopFrac: 0.35, eyeBarMinWidth: 4, weaponLumaGap: 0.18, weaponSepShare: 0.6, weaponMinPx: 4,
  weaponBreaksMax: 1, speckleMax: 1, torsoInsetFrac: 0.25, maxReportPixels: 256, lumaScale: 255,
}         ;
const NO_HEXES                    = [], NO_ROLE = "";
const D = READABILITY_DEFAULTS, ZERO = 0, ONE = 1, STRIDE = 4, ALPHA = 3;
const N4                                         = [[0, -1], [-1, 0], [1, 0], [0, 1]];
const N8                                         = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
const FACE_ROLES                    = ["face", "head", "eyes"], WEAPON_ROLES                    = ["weapon", "held"];
const WEAPON_ROLE = "weapon";
const UNDECLARED_ROLES                    = ["", "none"];
                                                              
                                                                                                                                           
                                                                                 
const byteAt = (b            , i        )         => b[i] ?? ZERO;
const inside = (px                 , x        , y        )          => x >= ZERO && y >= ZERO && x < px.w && y < px.h;
const opaqueAt = (px                 , x        , y        )          => inside(px, x, y) && byteAt(px.rgba, (y * px.w + x) * STRIDE + ALPHA) > ZERO;
const chan = (px                 , x        , y        , c        )         => byteAt(px.rgba, (y * px.w + x) * STRIDE + c);
const lumaAt = (px                 , x        , y        )         => (ART_HEALTH_DEFAULTS.lumaR * chan(px, x, y, ZERO) + ART_HEALTH_DEFAULTS.lumaG * chan(px, x, y, ONE) + ART_HEALTH_DEFAULTS.lumaB * chan(px, x, y, 2)) / D.lumaScale;
const colourAt = (px                 , x        , y        )         => `${chan(px, x, y, ZERO)},${chan(px, x, y, ONE)},${chan(px, x, y, 2)}`;
const keyOf = (c     )         => `${c[ZERO]},${c[ONE]},${c[2]}`;
const rampKeys = (names                   )                      => new Set(names.flatMap((n) => (PALETTE.ramps[n] ?? NO_HEXES).map((h) => keyOf(rgb(h)))));
const FACE_KEYS = rampKeys(["skin"]), WEAPON_KEYS = rampKeys(["iron", "steel", "leather"]);
const OUTLINE_KEYS                      = new Set([...Object.keys(PALETTE.ramps).map((n) => keyOf(outlineRgb(n))), keyOf(rgb(PALETTE.outline.colour))]);
const inBox = (b     , x        , y        )          => x >= b.x0 && x <= b.x1 && y >= b.y0 && y <= b.y1;
const count = (m            )         => m.reduce((s, v) => s + v, ZERO);
const listOf = (px                 , m            )                   => [...m.keys()].filter((i) => m[i] === ONE).map((i) => ({ x: i % px.w, y: Math.floor(i / px.w) }));
function maskBox(px                 , m            )             {
  let box             = null;
  for (const p of listOf(px, m)) {
    box = box === null ? { x0: p.x, y0: p.y, x1: p.x, y1: p.y } : { x0: Math.min(box.x0, p.x), y0: Math.min(box.y0, p.y), x1: Math.max(box.x1, p.x), y1: Math.max(box.y1, p.y) };
  }
  return box;
}
function outlineAt(px                 , attr                           , x        , y        )          {
  if (!opaqueAt(px, x, y)) return false;
  if (attr !== undefined && x < attr.w && y < attr.h) return attr.opIndex[y * attr.w + x] === NO_OP;
  return OUTLINE_KEYS.has(colourAt(px, x, y));
}
function roleAt(attr                           , roles                               , x        , y        )         {
  const owner = attr === undefined || roles === undefined ? null : opAt(attr, x, y);
  return owner === null || roles === undefined ? "" : roles[owner.index] ?? NO_ROLE;
}
function components(px                 , mask            )                     {
  const seen = new Uint8Array(mask.length), out                     = [];
  for (let s = ZERO; s < mask.length; s++) {
    if (mask[s] !== ONE || seen[s] === ONE) continue;
    const group                   = [], stack = [s];
    seen[s] = ONE;
    while (stack.length > ZERO) {
      const i = stack.pop() ?? ZERO, x = i % px.w, y = Math.floor(i / px.w);
      group.push({ x, y });
      for (const [dx, dy] of N4) {
        const nx = x + dx, ny = y + dy, j = ny * px.w + nx;
        if (!inside(px, nx, ny) || mask[j] !== ONE || seen[j] === ONE) continue;
        seen[j] = ONE;
        stack.push(j);
      }
    }
    out.push(group);
  }
  return out;
}
const largest = (groups                             )         => groups.reduce((best, g) => Math.max(best, g.length), ZERO);
function flag(out      , hit         , reason            , marks                           )       {
  if (!hit) return;
  out.reasons.push(reason);
  out.marks.push(...marks);
}
function findRegions(px                 , attr                           , roles                               )          {
  const n = px.w * px.h, r          = { face: new Uint8Array(n), eyes: new Uint8Array(n), weapon: new Uint8Array(n), faceByRole: false, weaponByRole: false, eyesByRole: false };
  r.faceByRole = roles !== undefined && roles.some((v) => FACE_ROLES.includes(v));
  r.weaponByRole = roles !== undefined && roles.some((v) => WEAPON_ROLES.includes(v));
  const unarmed = roles !== undefined && !roles.includes(WEAPON_ROLE) && roles.some((v) => !UNDECLARED_ROLES.includes(v));
  r.eyesByRole = roles !== undefined && roles.includes("eyes");
  const sil = maskBox(px, Uint8Array.from({ length: n }, (_, i) => (opaqueAt(px, i % px.w, Math.floor(i / px.w)) ? ONE : ZERO)));
  if (sil === null) return r;
  const [hx, hy, hw, hh] = D.headBox, sx = px.w / D.baseW, sy = px.h / D.baseH;
  const boxes                 = [
    { x0: Math.floor(hx * sx), y0: Math.floor(hy * sy), x1: Math.ceil((hx + hw) * sx) - ONE, y1: Math.ceil((hy + hh) * sy) - ONE },
    { x0: sil.x0, y0: sil.y0, x1: sil.x1, y1: sil.y0 + Math.ceil((sil.y1 - sil.y0 + ONE) * D.headTopFrac) - ONE },
  ];
  const inset = Math.floor((sil.x1 - sil.x0 + ONE) * D.torsoInsetFrac);
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      if (!opaqueAt(px, x, y) || outlineAt(px, attr, x, y)) continue;
      const i = y * px.w + x, role = roleAt(attr, roles, x, y), colour = colourAt(px, x, y);
      const inHead = boxes.some((b) => inBox(b, x, y)), side = x < sil.x0 + inset || x > sil.x1 - inset;
      r.face[i] = (r.faceByRole ? FACE_ROLES.includes(role) : inHead && FACE_KEYS.has(colour)) ? ONE : ZERO;
      r.eyes[i] = r.eyesByRole && role === "eyes" ? ONE : ZERO;
      r.weapon[i] = (r.weaponByRole ? WEAPON_ROLES.includes(role) : !unarmed && !inHead && side && WEAPON_KEYS.has(colour)) ? ONE : ZERO;
    }
  }
  const hit = r.faceByRole ? undefined : boxes.find((b) => listOf(px, r.face).some((p) => inBox(b, p.x, p.y)));
  for (const p of hit === undefined ? [] : listOf(px, r.face)) {
    if (hit !== undefined && !inBox(hit, p.x, p.y)) {
      r.face[p.y * px.w + p.x] = ZERO;
    }
  }
  return r;
}
function checkFace(px                 , attr                           , r         , m                                                                                                  )       {
  const out       = { reasons: [], marks: [], checked: count(r.face) + count(r.eyes) > ZERO };
  if (!out.checked) return out;
  const ratio = (px.w * px.h) / (D.baseW * D.baseH);
  m.minPixels = Math.max(D.faceFloorPx, Math.round(D.faceMinPx * Math.min(D.faceScaleMax, Math.max(D.faceScaleMin, ratio))));
  const area = maskBox(px, r.face);
  if (!r.eyesByRole && area !== null) {
    for (let y = area.y0; y <= area.y1; y++) {
      for (let x = area.x0; x <= area.x1; x++) {
        const i = y * px.w + x;
        if (!opaqueAt(px, x, y) || outlineAt(px, attr, x, y) || r.face[i] === ONE || r.weapon[i] === ONE) continue;
        if (N4.some(([dx, dy]) => inside(px, x + dx, y + dy) && r.face[(y + dy) * px.w + x + dx] === ONE)) {
          r.eyes[i] = ONE;
        }
      }
    }
  }
  m.facePixels = largest(components(px, r.face));
  m.eyePixels = count(r.eyes);
  const groups = components(px, r.eyes), eyeBox = maskBox(px, r.eyes);
  m.clusters = groups.length;
  flag(out, m.facePixels + m.eyePixels < m.minPixels, "faceTooSmall", listOf(px, r.face));
  flag(out, groups.length === ONE && m.eyePixels >= D.eyeMinPx + ONE && eyeBox !== null && eyeBox.x1 - eyeBox.x0 + ONE >= D.eyeBarMinWidth, "eyesMerged", listOf(px, r.eyes));
  flag(out, groups.length === ZERO || groups.some((g) => g.length < D.eyeMinPx), "eyeTooSmall", groups.filter((g) => g.length < D.eyeMinPx).flat());
  let sum = ZERO, pairs = ZERO, faceSum = ZERO, facePairs = ZERO;
  for (const e of listOf(px, r.eyes)) {
    for (const [dx, dy] of N4) {
      const nx = e.x + dx, ny = e.y + dy;
      if (!inside(px, nx, ny) || r.face[ny * px.w + nx] !== ONE) continue;
      const diff = Math.abs(lumaAt(px, e.x, e.y) - lumaAt(px, nx, ny));
      sum += diff;
      pairs += ONE;
      if (r.eyes[ny * px.w + nx] !== ONE) {
        faceSum += diff;
        facePairs += ONE;
      }
    }
  }
  m.contrast = facePairs > ZERO ? faceSum / facePairs : pairs === ZERO ? ZERO : sum / pairs;
  flag(out, m.eyePixels > ZERO && m.contrast < D.eyeLumaGap, "eyeContrast", listOf(px, r.eyes));
  return out;
}
function axisGaps(px                 , mask            , box     )         {
  const horizontal = box.x1 - box.x0 >= box.y1 - box.y0;
  let gaps = ZERO, inGap = false;
  for (let a = horizontal ? box.x0 : box.y0; a <= (horizontal ? box.x1 : box.y1); a++) {
    let hit = false;
    for (let b = horizontal ? box.y0 : box.x0; b <= (horizontal ? box.y1 : box.x1); b++) {
      hit = hit || mask[(horizontal ? b : a) * px.w + (horizontal ? a : b)] === ONE;
    }
    gaps += !hit && !inGap ? ONE : ZERO;
    inGap = !hit;
  }
  return gaps;
}
function checkWeapon(px                 , attr                           , r         , m                                                            )       {
  const out       = { reasons: [], marks: [], checked: count(r.weapon) > ZERO };
  m.weaponPixels = count(r.weapon);
  if (!out.checked) return out;
  const main = components(px, r.weapon).reduce((best, g) => (g.length > best.length ? g : best), []                    );
  flag(out, main.length < D.weaponMinPx, "weaponTooSmall", main);
  const box = maskBox(px, r.weapon);
  m.gaps = box === null ? ZERO : axisGaps(px, r.weapon, box);
  flag(out, m.gaps > D.weaponBreaksMax, "weaponBroken", listOf(px, r.weapon));
  let border = ZERO, separated = ZERO;
  const weak                   = [];
  for (const p of listOf(px, r.weapon)) {
    for (const [dx, dy] of N4) {
      const nx = p.x + dx, ny = p.y + dy;
      if (!opaqueAt(px, nx, ny) || r.weapon[ny * px.w + nx] === ONE) continue;
      border += ONE;
      const apart = outlineAt(px, attr, nx, ny) || Math.abs(lumaAt(px, p.x, p.y) - lumaAt(px, nx, ny)) >= D.weaponLumaGap;
      separated += apart ? ONE : ZERO;
      if (!apart) {
        weak.push(p);
      }
    }
  }
  m.separation = border === ZERO ? ONE : separated / border;
  flag(out, border > ZERO && m.separation < D.weaponSepShare, "weaponMerged", weak);
  return out;
}
function speckles(px                 , attr                           , r         , faceChecked         )                   {
  const area = maskBox(px, r.face), spots                   = [];
  for (let y = ZERO; y < px.h; y++) {
    for (let x = ZERO; x < px.w; x++) {
      const i = y * px.w + x, inFace = faceChecked && area !== null && inBox(area, x, y), c = colourAt(px, x, y);
      if (!opaqueAt(px, x, y) || outlineAt(px, attr, x, y) || (!inFace && r.weapon[i] !== ONE)) continue;
      if (N8.every(([dx, dy]) => !opaqueAt(px, x + dx, y + dy) || colourAt(px, x + dx, y + dy) !== c)) {
        spots.push({ x, y });
      }
    }
  }
  return spots;
}
export function gateReadability1x(pixels                 , attribution                , opts                     )                    {
  const roles = opts?.roles, r = findRegions(pixels, attribution, roles);
  const m = { facePixels: ZERO, eyePixels: ZERO, clusters: ZERO, contrast: ZERO, minPixels: ZERO, weaponPixels: ZERO, separation: ONE, gaps: ZERO };
  const face = checkFace(pixels, attribution, r, m), weapon = checkWeapon(pixels, attribution, r, m);
  const spots = speckles(pixels, attribution, r, face.checked);
  const reasons               = [...face.reasons, ...weapon.reasons], marks                   = [...face.marks, ...weapon.marks];
  flag({ reasons, marks, checked: true }, spots.length > D.speckleMax, "speckle", spots);
  const fallback = (face.checked && !r.faceByRole) || (weapon.checked && !r.weaponByRole);
  const part = (p      )           => ({ checked: p.checked, pass: p.reasons.length === ZERO, reasons: p.reasons });
  const metrics                     = { facePixels: m.facePixels, eyePixels: m.eyePixels, eyeClusters: m.clusters, eyeContrast: m.contrast, faceMinPixels: m.minPixels, weaponPixels: m.weaponPixels, weaponSeparation: m.separation, weaponGaps: m.gaps, speckles: spots.length };
  return { pass: reasons.length === ZERO, reasons, notes: fallback ? ["roleMissing"] : [], marks: marks.slice(ZERO, D.maxReportPixels), face: part(face), weapon: part(weapon), metrics };
}
