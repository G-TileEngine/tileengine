import { STYLE_BIBLE,                        } from "../../src/runtime/render/index.js";
                                                          
                                                                
                                                                                                                                                                                              
                                                                                                                           
                                                                                                                                                                  
                                                                                                                                                                                              
                                                                                                                                    
                                                                           
                                                                                                       
                                                                                                                                                         
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
                                                                                                                                                                                                                                                                       
                                                                                                                                                                                                                   
                                                                                                                              
                                                                                                                                                                                                           
export const HUD_DEFAULTS = { minCtr: 1, maxCtr: 3, maxCtrCap: 3, ctrTrackPx: 90, ctrGapPx: 2, minHitPx: 44, padPx: 6, gapPx: 4, topRightW: 138, topRightH: 48, portraitH: 76, orbPlateW: 84, orbPlateH: 108, endW: 72, endH: 44, clearW: 56, queueH: 48, chipW: 76, chipStep: 84, ribbonInset: 6, ribbonBorder: 2, pickerHeadH: 44, cardH: 52, backW: 64, skillH: 60, normalScale: 1         , fastScale: 2         , zero: 0, bustSize: 32, miniSize: 16, iconSize: 24, readOnly: false }         ;
const clampInt = (n        , lo        , hi        )         => Math.max(lo, Math.min(hi, Math.floor(n)));
export function resolveCtrTrack(input                                                                 , trackPx         = HUD_DEFAULTS.ctrTrackPx)               {
  const maxCtr = clampInt(input?.maxCtr ?? HUD_DEFAULTS.maxCtr, HUD_DEFAULTS.minCtr, HUD_DEFAULTS.maxCtrCap);
  const ctr = clampInt(input?.ctr ?? maxCtr, HUD_DEFAULTS.zero, maxCtr);
  const gapPx = HUD_DEFAULTS.ctrGapPx;
  const widthPx = Math.max(HUD_DEFAULTS.minCtr, Math.floor((trackPx - gapPx * (maxCtr - 1)) / maxCtr));
  return { ctr, maxCtr, gapPx, segments: Array.from({ length: maxCtr }, (_, index) => ({ index, filled: index < ctr, widthPx })) };
}
export function resolveHudModel(state                )                                                                                                                                                                                                                                                        {
  const orbs = state.resources.filter((r) => r.shape === "orb" && r.max > HUD_DEFAULTS.zero);
  const segments = state.resources.filter((r) => r.shape === "segments" && r.max > HUD_DEFAULTS.zero).map((r) => ({ ...r, track: resolveCtrTrack({ ctr: r.value, maxCtr: r.max }) }));
  const bars = state.resources.filter((r) => r.shape === "bar" && r.max > HUD_DEFAULTS.zero);
  const companion = state.companion !== undefined && state.companion.maxHp > HUD_DEFAULTS.zero ? state.companion : null;
  return { readOnly: state.readOnly ?? HUD_DEFAULTS.readOnly, orbs, segments, bars, companion };
}
export function planCombatHudLayout(viewW        , viewH        , skillIds                    = ["iaido", "dash", "wire", "ult"])                  {
  const p = HUD_DEFAULTS.padPx, g = HUD_DEFAULTS.gapPx, hit = HUD_DEFAULTS.minHitPx;
  const topRight          = { id: "top-right", x: Math.max(p, viewW - p - HUD_DEFAULTS.topRightW), y: p, w: HUD_DEFAULTS.topRightW, h: HUD_DEFAULTS.topRightH };
  const portrait          = { id: "portrait", x: p, y: p, w: Math.max(120, Math.min(208, topRight.x - p - g)), h: HUD_DEFAULTS.portraitH };
  const pauseBtn          = { id: "pause", x: topRight.x + topRight.w - 2 - hit, y: topRight.y + 2, w: hit, h: hit };
  const speedBtn          = { id: "speed", x: pauseBtn.x - 2 - hit, y: topRight.y + 2, w: hit, h: hit };
  const orbPlate          = { id: "orb-plate", x: p, y: viewH - p - HUD_DEFAULTS.orbPlateH, w: HUD_DEFAULTS.orbPlateW, h: HUD_DEFAULTS.orbPlateH };
  const count = Math.max(1, skillIds.length), deckW = Math.max(hit * count, viewW - p - (orbPlate.x + orbPlate.w + p));
  const tileW = Math.max(hit, Math.floor((deckW - g * (count - 1)) / count)), rowX = viewW - p - (tileW * count + g * (count - 1));
  const skillY = viewH - p - HUD_DEFAULTS.skillH;
  const endBtn          = { id: "end", x: viewW - p - HUD_DEFAULTS.endW, y: skillY - p - HUD_DEFAULTS.endH, w: HUD_DEFAULTS.endW, h: HUD_DEFAULTS.endH };
  const skillBtns            = skillIds.map((id, i) => ({ id, x: rowX + i * (tileW + g), y: skillY, w: tileW, h: HUD_DEFAULTS.skillH }));
  return { viewW, viewH, portrait, topRight, orbPlate, buttons: [speedBtn, pauseBtn, endBtn, ...skillBtns] };
}
export function planH3OverlayLayout(base                 , targetIds                   , queueCount        )                  {
  const p = HUD_DEFAULTS.padPx, g = HUD_DEFAULTS.gapPx, endBtn = base.buttons.find((b) => b.id === "end");
  const endY = endBtn !== undefined ? endBtn.y : base.orbPlate.y, endX = endBtn !== undefined ? endBtn.x : base.viewW - p - HUD_DEFAULTS.endW;
  const clearBtn                 = queueCount > HUD_DEFAULTS.zero ? { id: "clear", x: endX - g - HUD_DEFAULTS.clearW, y: endY, w: HUD_DEFAULTS.clearW, h: HUD_DEFAULTS.endH } : null;
  const queueRibbon                 = queueCount > HUD_DEFAULTS.zero ? { id: "queue-ribbon", x: p, y: endY - g - HUD_DEFAULTS.queueH, w: base.viewW - p * 2, h: HUD_DEFAULTS.queueH } : null, queueChips            = queueRibbon === null ? [] : Array.from({ length: Math.min(queueCount, 4) }, (_, i) => ({ id: "queue-chip-" + i, x: queueRibbon.x + HUD_DEFAULTS.ribbonInset + i * HUD_DEFAULTS.chipStep, y: queueRibbon.y + HUD_DEFAULTS.ribbonBorder, w: HUD_DEFAULTS.chipW, h: HUD_DEFAULTS.minHitPx }));
  if (targetIds.length === HUD_DEFAULTS.zero) return { clearBtn, queueRibbon, queueChips, pickerTray: null, pickerBack: null, targetCards: [] };
  const pickerH = HUD_DEFAULTS.pickerHeadH + HUD_DEFAULTS.cardH + g * 3, bottom = (queueRibbon !== null ? queueRibbon.y : Math.min(base.orbPlate.y, endY)) - g, trayY = Math.max(base.portrait.y + base.portrait.h + g, bottom - pickerH), trayW = base.viewW - p * 2;
  const cardW = Math.max(HUD_DEFAULTS.minHitPx, Math.floor((trayW - g * (targetIds.length + 1)) / targetIds.length));
  return { clearBtn, queueRibbon, queueChips, pickerTray: { id: "picker-tray", x: p, y: trayY, w: trayW, h: pickerH }, pickerBack: { id: "picker-back", x: p + trayW - g - HUD_DEFAULTS.backW, y: trayY + g, w: HUD_DEFAULTS.backW, h: HUD_DEFAULTS.pickerHeadH }, targetCards: targetIds.map((id, i) => ({ id: "target-" + id, x: p + g + i * (cardW + g), y: trayY + HUD_DEFAULTS.pickerHeadH + g * 2, w: cardW, h: HUD_DEFAULTS.cardH })) };
}
export function planWireTrayLayout(base                 , queueCount        )                {
  const p = HUD_DEFAULTS.padPx, g = HUD_DEFAULTS.gapPx, hit = HUD_DEFAULTS.minHitPx, endBtn = base.buttons.find((b) => b.id === "end"), endY = endBtn !== undefined ? endBtn.y : base.orbPlate.y;
  const bottom = (queueCount > HUD_DEFAULTS.zero ? endY - g - HUD_DEFAULTS.queueH : Math.min(base.orbPlate.y, endY)) - g, trayH = hit * 2 + g * 3, trayY = Math.max(base.portrait.y + base.portrait.h + g, bottom - trayH), trayW = base.viewW - p * 2;
  const backBtn          = { id: "wire-back", x: p + g, y: trayY + g, w: HUD_DEFAULTS.backW, h: hit }, oStart = backBtn.x + backBtn.w + g, oAvail = trayW - g * 3 - backBtn.w, oW = Math.max(hit, Math.floor((oAvail - g * 3) / 4));
  const orientBtns            = (["h", "v", "d1", "d2"]         ).map((id, i) => ({ id: "wire-orient-" + id, x: oStart + i * (oW + g), y: trayY + g, w: oW, h: hit }));
  const confirmBtn          = { id: "wire-confirm", x: p + g, y: trayY + hit + g * 2, w: trayW - g * 2, h: hit };
  return { tray: { id: "wire-tray", x: p, y: trayY, w: trayW, h: trayH }, backBtn, orientBtns, confirmBtn };
}
                                                              
const WHITE       = [238, 244, 255, 255], CLOAK       = [36, 44, 62, 255], HAT_HI       = [66, 78, 102, 255];
function bakeRects(s        , ops                   )         {
  const px         = { w: s, h: s, data: new Uint8ClampedArray(s * s * 4) };
  for (const [x0, y0, w, h, c] of ops) {
    for (let y = Math.max(0, y0); y < Math.min(s, y0 + h); y += 1) {
      for (let x = Math.max(0, x0); x < Math.min(s, x0 + w); x += 1) px.data.set(c, (y * s + x) * 4);
    }
  }
  return px;
}
const ARBITER_BUST                    = [
  [0, 0, 32, 32, STYLE_BIBLE.stageBg], [12, 4, 8, 3, STYLE_BIBLE.outline], [14, 5, 4, 2, STYLE_BIBLE.accentGold],
  [4, 7, 24, 5, STYLE_BIBLE.outline], [6, 8, 20, 3, HAT_HI], [2, 11, 28, 3, CLOAK], [9, 14, 14, 7, STYLE_BIBLE.outline],
  [10, 15, 5, 4, STYLE_BIBLE.accentCyan], [17, 15, 5, 4, STYLE_BIBLE.accentCyan], [11, 16, 2, 1, WHITE], [18, 16, 2, 1, WHITE],
  [4, 21, 24, 11, STYLE_BIBLE.outline], [6, 22, 20, 10, CLOAK], [11, 21, 10, 9, STYLE_BIBLE.accentCrimson], [13, 22, 6, 5, WHITE], [14, 24, 4, 5, STYLE_BIBLE.accentCrimson],
];
const KESTREL_BUST                    = [
  [0, 0, 32, 32, STYLE_BIBLE.stageBg], [14, 4, 4, 4, WHITE], [4, 14, 4, 4, WHITE], [24, 14, 4, 4, WHITE], [14, 24, 4, 4, STYLE_BIBLE.accentCrimson],
  [8, 8, 16, 16, STYLE_BIBLE.outline], [10, 10, 12, 12, HAT_HI], [12, 12, 8, 8, STYLE_BIBLE.accentCyan], [13, 13, 3, 2, WHITE],
];
const KESTREL_MINI                    = [
  [0, 0, 16, 16, STYLE_BIBLE.stageBg], [4, 4, 8, 8, STYLE_BIBLE.outline], [5, 5, 6, 6, HAT_HI], [6, 6, 4, 4, STYLE_BIBLE.accentCyan],
  [7, 2, 2, 2, WHITE], [2, 7, 2, 2, WHITE], [12, 7, 2, 2, WHITE], [7, 12, 2, 2, STYLE_BIBLE.accentCrimson],
];
const ARBITER_MINI                    = [
  [0, 0, 16, 16, STYLE_BIBLE.stageBg], [2, 3, 12, 3, HAT_HI], [4, 6, 8, 4, STYLE_BIBLE.outline],
  [5, 7, 2, 2, STYLE_BIBLE.accentCyan], [9, 7, 2, 2, STYLE_BIBLE.accentCyan], [3, 10, 10, 6, CLOAK], [6, 10, 4, 5, STYLE_BIBLE.accentCrimson],
];
const SKILL_ICONS                                              = {
  iaido: [[5, 17, 3, 3, WHITE], [8, 14, 3, 3, WHITE], [11, 11, 3, 3, WHITE], [14, 8, 3, 3, WHITE], [17, 5, 3, 3, STYLE_BIBLE.accentCyan], [4, 18, 4, 3, STYLE_BIBLE.accentGold]],
  dash: [[3, 6, 7, 13, STYLE_BIBLE.allyFill], [11, 5, 9, 15, CLOAK], [13, 7, 5, 3, STYLE_BIBLE.accentCyan], [13, 11, 5, 5, STYLE_BIBLE.accentCrimson]],
  wire: [[3, 10, 18, 3, STYLE_BIBLE.accentCyan], [5, 9, 2, 5, WHITE], [17, 9, 2, 5, WHITE]],
  shield: [[6, 4, 12, 14, STYLE_BIBLE.accentCyan], [8, 6, 8, 10, CLOAK], [10, 8, 4, 6, WHITE]],
  blast: [[4, 10, 16, 4, STYLE_BIBLE.accentCyan], [10, 4, 4, 16, STYLE_BIBLE.accentCyan], [8, 8, 8, 8, WHITE]],
  ult: [[10, 5, 4, 14, STYLE_BIBLE.accentCyan], [6, 7, 12, 4, STYLE_BIBLE.accentGold], [9, 5, 6, 6, WHITE]],
};
export const bakeUnitBust = (unitId        )         => bakeRects(HUD_DEFAULTS.bustSize, unitId === "kestrel" ? KESTREL_BUST : ARBITER_BUST);
export const bakePartnerMini = (unitId        )         => bakeRects(HUD_DEFAULTS.miniSize, unitId === "arbiter" ? ARBITER_MINI : KESTREL_MINI);
const FALLBACK_ICON                    = [[10, 5, 4, 14, STYLE_BIBLE.accentCyan], [6, 7, 12, 4, STYLE_BIBLE.accentGold], [9, 5, 6, 6, WHITE]];
export const bakeSkillIcon = (id        )         => bakeRects(HUD_DEFAULTS.iconSize, [[0, 0, 24, 24, STYLE_BIBLE.stageBg], ...(SKILL_ICONS[id] ?? FALLBACK_ICON)]);
