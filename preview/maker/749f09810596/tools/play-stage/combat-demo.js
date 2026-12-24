import { STYLE_BIBLE, bakeMidnightStage,                                                                                                         } from "../../src/runtime/render/index.js";
import { createCombatCues,                  } from "../../src/runtime/scene/combat-cues.js";
                                                                        
                                                                                         
                                                                                                                                                                                                                                                                                                                                
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
export const COMBAT_DEMO_STAGE = { id: "cd:stage", cols: 8, rows: 6, tileW: 16, tileH: 16, clear: "#101420" }         ;
export const COMBAT_DEMO_UNITS                          = [
  { id: "arbiter", name: "Arbiter V2-B", side: "me", control: "player", role: "mc", at: { c: 1, r: 3 }, facing: "E", val: 120, maxVal: 120 },
  { id: "kestrel", name: "Ghost Kestrel", side: "me", control: "player", role: "ally", at: { c: 2, r: 4 }, facing: "E", val: 90, maxVal: 90 },
  { id: "ronin-1", name: "Ronin Vanguard", side: "foe", control: "ai", role: "elite", at: { c: 4, r: 3 }, facing: "W", val: 240, maxVal: 240 },
  { id: "ronin-2", name: "Ronin Blade", side: "foe", control: "ai", role: "elite", at: { c: 6, r: 2 }, facing: "W", val: 210, maxVal: 210 },
];
export const COMBAT_DEMO_MOVES                          = [
  { id: "tripwire", label: "Kestrel Tripwire", actor: "kestrel", target: "ronin-1", amount: 0, badge: "STUNNED!", plated: true, hitStopMs: 64, crit: false, shake: 1, shakeDir: "hit", inkFlash: false, setsTrap: true },
  { id: "iaido", label: "Arbiter Iaido", actor: "arbiter", target: "ronin-1", amount: 45, hitStopMs: 96, crit: false, shake: 2, shakeDir: "hit", inkFlash: false },
  { id: "dash-through", label: "Dash-Through", actor: "arbiter", target: "ronin-1", amount: 95, badge: "BONUS!", plated: true, hitStopMs: 128, crit: false, shake: 2, shakeDir: "hit", inkFlash: false, dashTo: { c: 5, r: 3 }, clearsTrap: true },
  { id: "crit-ko", label: "Crit / KO", actor: "arbiter", target: "ronin-1", amount: 148, badge: "CRIT!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true },
  { id: "execution", label: "CEO Execution", actor: "arbiter", target: "ronin-2", amount: 210, badge: "EXECUTION!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true, dashTo: { c: 5, r: 2 } },
];
const NO_MS = 0;
function fillRect(px        , x0        , y0        , w        , h        , rgba      )       {
  for (let y = Math.max(0, y0); y < Math.min(px.h, y0 + h); y += 1) {
    for (let x = Math.max(0, x0); x < Math.min(px.w, x0 + w); x += 1) px.data.set(rgba, (y * px.w + x) * 4);
  }
}
function bakeBox(rects                                                              )         {
  const px         = { w: 16, h: 16, data: new Uint8ClampedArray(16 * 16 * 4) };
  for (const [x, y, w, h, c] of rects) fillRect(px, x, y, w, h, c);
  return px;
}
const unitPic = (body      , accent      )         => bakeBox([[3, 2, 10, 13, STYLE_BIBLE.unitInk], [4, 3, 8, 11, body], [5, 4, 6, 3, accent], [11, 5, 3, 6, accent]]);
                                                                                                                                                                                                                                  
export function createCombatDemo(reduce = false, shakeMode               = "full") {
  const cues = createCombatCues(), pics = new Map                ([
    [COMBAT_DEMO_STAGE.id, bakeMidnightStage(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH)],
    ["cd:arbiter", unitPic([30, 38, 56, 255], STYLE_BIBLE.accentCyan)], ["cd:kestrel", unitPic([24, 52, 66, 255], STYLE_BIBLE.allyFill)],
    ["cd:ronin-1", unitPic([58, 28, 36, 255], STYLE_BIBLE.accentGold)], ["cd:ronin-2", unitPic([52, 24, 42, 255], STYLE_BIBLE.accentCrimson)],
    ["cd:tripwire", bakeBox([[1, 12, 14, 2, STYLE_BIBLE.accentGold], [2, 13, 12, 1, STYLE_BIBLE.accentCyan], [1, 10, 2, 4, STYLE_BIBLE.accentCrimson], [13, 10, 2, 4, STYLE_BIBLE.accentCrimson]])],
  ]);
  let units             = [], trapAt                                  = null, seq = 0, lastMove                    = null;
  const reset = ()       => {
    units = COMBAT_DEMO_UNITS.map((u) => ({ ...u, at: { ...u.at }, alive: true }));
    trapAt = null;
    lastMove = null;
  };
  reset();
  const trigger = (moveId            , nowMs        , immediate = true)          => {
    const move = COMBAT_DEMO_MOVES.find((m) => m.id === moveId);
    if (move === undefined) return false;
    const actor = units.find((u) => u.id === move.actor), target = units.find((u) => u.id === move.target);
    if (actor === undefined || target === undefined || !target.alive) return false;
    seq += 1;
    lastMove = move.id;
    if (move.dashTo !== undefined) {
      cues.spawnAfterimages(actor.id, { ...actor.at }, move.dashTo, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, nowMs, reduce);
      actor.at = { ...move.dashTo };
    }
    actor.facing = target.at.c < actor.at.c ? "W" : "E";
    if (move.setsTrap === true) {
      trapAt = { ...target.at };
    }
    const before = target.val, after = Math.max(0, before - move.amount), actionId = "demo:" + move.id + ":" + seq;
    cues.armImpact({
      actionId, atMs: nowMs, impactMs: NO_MS, targetId: target.id, at: { ...target.at }, valBefore: before, valAfter: after, maxVal: target.maxVal, amount: move.amount,
      ...(move.badge === undefined ? {} : { badge: move.badge, plated: move.plated === true }),
      hitStopMs: move.hitStopMs, crit: move.crit, shake: move.shake, shakeDir: move.shakeDir, dx: target.at.c >= actor.at.c ? 1 : -1, dy: 1, inkFlash: move.inkFlash, chain: "post-impact",
      onImpact: () => {
        target.val = after;
        if (after === 0) {
          target.alive = false;
        }
        if (move.clearsTrap === true) {
          trapAt = null;
        }
      },
    });
    if (immediate) {
      cues.flushImpact(actionId, nowMs, reduce, shakeMode);
    }
    const dx = Math.sign(target.at.c - actor.at.c) || (actor.facing === "W" ? -1 : 1), dy = Math.sign(target.at.r - actor.at.r);
    cues.noteMotion(actor.id, { id: target.id, side: target.side, val: target.val, maxVal: target.maxVal, at: { ...target.at }, sprite: "cd:" + target.id, facing: target.facing, alive: target.alive }, dx, dy, nowMs);
    return true;
  };
  const scene = (nowMs        )                                                                                                                                                          => {
    cues.tick(nowMs, reduce, shakeMode);
    const { cols, rows, tileW, tileH } = COMBAT_DEMO_STAGE;
    const sceneUnits              = units.filter((u) => u.alive).map((u) => ({ id: u.id, sprite: "cd:" + u.id, at: u.at, offset: null, facing: u.facing, alive: u.alive, action: "idle" }));
    const infoMap = new Map                     (units.map((u) => [u.id, { id: u.id, side: u.side, val: u.val, maxVal: u.maxVal, at: u.at, sprite: "cd:" + u.id, facing: u.facing, alive: u.alive }]));
    const cuUnits = cues.applyUnits(sceneUnits, nowMs, tileW, tileH, reduce);
    const standing             = cuUnits.map((u) => ({ kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c: u.at.c, r: u.at.r, flipX: u.facing === "W", ...(u.offset === null ? {} : { ox: u.offset.dx * tileW, oy: u.offset.dy * tileH }) }));
    const stagePx = pics.get(COMBAT_DEMO_STAGE.id);
    const overlays            = [...(trapAt === null ? [] : [{ band: "fxGround"         , sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
    const backdrop = stagePx === undefined ? [] : [{ sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none"          }];
    return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays, backdrop }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
  };
  return { trigger, reset, scene, cues, pixels: (id        )                     => cues.pixels(id) ?? pics.get(id), get units()                      { return units; }, get trapActive()          { return trapAt !== null; }, get lastMove()                    { return lastMove; } };
}
