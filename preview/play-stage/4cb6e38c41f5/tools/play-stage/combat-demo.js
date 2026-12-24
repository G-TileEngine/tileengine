import { STYLE_BIBLE, bakeMidnightStage,                                                                                                         } from "../../src/runtime/render/index.js";
import { createCombatCues,                  } from "../../src/runtime/scene/combat-cues.js";
                                                                        
import { STAGE_FRAME, createFrameCache,                 } from "./stage-frame.js";
                                                                                         
                                                                                                                                                                                                                                                                                                                                
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
export const COMBAT_DEMO_STAGE = { id: "cd:stage", cols: 8, rows: 6, tileW: 32, tileH: 32, clear: "#101420" }         ;
export const COMBAT_DEMO_UNITS                          = [
  { id: "arbiter", name: "Arbiter V2-B", side: "me", control: "player", role: "mc", at: { c: 1, r: 3 }, facing: "E", val: 120, maxVal: 120 },
  { id: "kestrel", name: "Ghost Kestrel", side: "me", control: "player", role: "ally", at: { c: 2, r: 4 }, facing: "E", val: 90, maxVal: 90 },
  { id: "ronin-1", name: "Ronin Vanguard", side: "foe", control: "ai", role: "elite", at: { c: 4, r: 3 }, facing: "W", val: 240, maxVal: 240 },
  { id: "ronin-2", name: "Ronin Blade", side: "foe", control: "ai", role: "elite", at: { c: 5, r: 2 }, facing: "W", val: 210, maxVal: 210 },
];
export const COMBAT_DEMO_MOVES                          = [
  { id: "tripwire", label: "Kestrel Tripwire", actor: "kestrel", target: "ronin-1", amount: 0, badge: "STUNNED!", plated: true, hitStopMs: 64, crit: false, shake: 1, shakeDir: "hit", inkFlash: false, setsTrap: true },
  { id: "iaido", label: "Arbiter Iaido", actor: "arbiter", target: "ronin-1", amount: 45, hitStopMs: 96, crit: false, shake: 2, shakeDir: "hit", inkFlash: false },
  { id: "dash-through", label: "Dash-Through", actor: "arbiter", target: "ronin-1", amount: 95, badge: "BONUS!", plated: true, hitStopMs: 128, crit: false, shake: 2, shakeDir: "hit", inkFlash: false, dashTo: { c: 5, r: 3 }, clearsTrap: true },
  { id: "crit-ko", label: "Crit / KO", actor: "arbiter", target: "ronin-1", amount: 148, badge: "CRIT!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true },
  { id: "execution", label: "CEO Execution", actor: "arbiter", target: "ronin-2", amount: 210, badge: "EXECUTION!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true, dashTo: { c: 4, r: 2 } },
];
const NO_MS = 0, TILE_PX = COMBAT_DEMO_STAGE.tileW, IDLE_X = (Math.min(...COMBAT_DEMO_UNITS.map((u) => u.at.c)) + Math.max(...COMBAT_DEMO_UNITS.map((u) => u.at.c)) + 1) * TILE_PX * STAGE_FRAME.half;
function fillRect(px        , x0        , y0        , w        , h        , rgba      )       {
  for (let y = Math.max(0, y0); y < Math.min(px.h, y0 + h); y += 1) {
    for (let x = Math.max(0, x0); x < Math.min(px.w, x0 + w); x += 1) px.data.set(rgba, (y * px.w + x) * 4);
  }
}
function bakeBox(rects                                                              )         {
  const px         = { w: TILE_PX, h: TILE_PX, data: new Uint8ClampedArray(TILE_PX * TILE_PX * 4) };
  for (const [x, y, w, h, c] of rects) fillRect(px, x, y, w, h, c);
  return px;
}
const arbiterPic = ()         => bakeBox([
  [4, 5, 24, 4, STYLE_BIBLE.unitInk], [5, 6, 22, 2, STYLE_BIBLE.tileHi], [8, 3, 16, 3, STYLE_BIBLE.unitInk],
  [7, 9, 18, 20, STYLE_BIBLE.unitInk], [9, 10, 14, 17, [30, 38, 56, 255]], [10, 10, 12, 3, STYLE_BIBLE.accentCyan],
  [10, 14, 12, 4, STYLE_BIBLE.accentCrimson], [22, 13, 4, 12, STYLE_BIBLE.accentCyan],
]);
const kestrelPic = ()         => bakeBox([
  [9, 5, 14, 16, STYLE_BIBLE.unitInk], [5, 10, 22, 6, STYLE_BIBLE.unitInk], [10, 6, 12, 14, [24, 52, 66, 255]],
  [6, 11, 20, 4, STYLE_BIBLE.allyFill], [12, 10, 8, 6, STYLE_BIBLE.accentCyan], [14, 22, 4, 3, STYLE_BIBLE.accentCrimson],
]);
const roninPic = (body      , accent      )         => bakeBox([
  [6, 4, 20, 5, STYLE_BIBLE.unitInk], [8, 5, 16, 3, accent], [7, 9, 18, 20, STYLE_BIBLE.unitInk],
  [9, 10, 14, 17, body], [10, 11, 12, 3, accent], [22, 12, 4, 13, accent],
]);
                                                                                                                                                                                                                                  
export function createCombatDemo(reduce = false, shakeMode               = "full") {
  const cues = createCombatCues(), frameCache = createFrameCache(), pics = new Map                ([
    [COMBAT_DEMO_STAGE.id, bakeMidnightStage(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH)],
    ["cd:arbiter", arbiterPic()], ["cd:kestrel", kestrelPic()],
    ["cd:ronin-1", roninPic([58, 28, 36, 255], STYLE_BIBLE.accentGold)], ["cd:ronin-2", roninPic([52, 24, 42, 255], STYLE_BIBLE.accentCrimson)],
    ["cd:tripwire", bakeBox([[2, 24, 28, 3, STYLE_BIBLE.accentGold], [4, 25, 24, 1, STYLE_BIBLE.accentCyan], [2, 20, 4, 8, STYLE_BIBLE.accentCrimson], [26, 20, 4, 8, STYLE_BIBLE.accentCrimson]])],
  ]);
  let units             = [], trapAt                                  = null, seq = 0, lastMove                    = null, focus = IDLE_X;
  const reset = ()       => {
    units = COMBAT_DEMO_UNITS.map((u) => ({ ...u, at: { ...u.at }, alive: true }));
    trapAt = null;
    lastMove = null;
    focus = IDLE_X;
  };
  reset();
  const stepRoam = (dc        , dr        )          => {
    const lead = units.find((u) => u.id === "arbiter" && u.alive);
    if (lead === undefined) return false;
    const nc = Math.max(0, Math.min(COMBAT_DEMO_STAGE.cols - 1, lead.at.c + dc)), nr = Math.max(1, Math.min(COMBAT_DEMO_STAGE.rows - 1, lead.at.r + dr));
    if (nc === lead.at.c && nr === lead.at.r) return false;
    if (units.some((u) => u.alive && u.id !== lead.id && u.at.c === nc && u.at.r === nr)) return false;
    lead.at = { c: nc, r: nr };
    if (dc !== 0) {
      lead.facing = dc < 0 ? "W" : "E";
    }
    focus = (lead.at.c + STAGE_FRAME.half) * COMBAT_DEMO_STAGE.tileW;
    return true;
  };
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
    const live = units.filter((u) => u.alive);
    focus = (Math.min(...live.map((u) => u.at.c)) + Math.max(...live.map((u) => u.at.c)) + 1) * TILE_PX * STAGE_FRAME.half;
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
  const scene = (nowMs        , frame             )                                                                                                                                                          => {
    cues.tick(nowMs, reduce, shakeMode);
    const { cols, rows, tileW, tileH } = COMBAT_DEMO_STAGE;
    const sceneUnits              = units.filter((u) => u.alive).map((u) => ({ id: u.id, sprite: "cd:" + u.id, at: u.at, offset: null, facing: u.facing, alive: u.alive, action: "idle" }));
    const infoMap = new Map                     (units.map((u) => [u.id, { id: u.id, side: u.side, val: u.val, maxVal: u.maxVal, at: u.at, sprite: "cd:" + u.id, facing: u.facing, alive: u.alive }]));
    const cuUnits = cues.applyUnits(sceneUnits, nowMs, tileW, tileH, reduce);
    const standing             = cuUnits.map((u) => ({ kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c: u.at.c, r: u.at.r, flipX: u.facing === "W", ...(u.offset === null ? {} : { ox: u.offset.dx * tileW, oy: u.offset.dy * tileH }) }));
    const stagePx = pics.get(COMBAT_DEMO_STAGE.id);
    const frameLayers            = [];
    if (frame !== undefined) {
      const bleed = STAGE_FRAME.shakeBleed, layerW = Math.max(cols * tileW, frame.artW) + bleed * 2, layerX = Math.min(STAGE_FRAME.zero, frame.camX) - bleed;
      if (frame.eavesH > 0) {
        const eaves = frameCache.eaves(layerW, frame.eavesH + tileH + bleed, frame.orientation);
        frameLayers.push({ band: "fxGround", sheet: { id: eaves.id, columns: 1, fw: eaves.px.w, fh: eaves.px.h }, x: layerX, y: -(frame.eavesH + bleed) });
      }
      if (frame.roofH > 0) {
        const roof = frameCache.roof(layerW, frame.roofH + bleed, frame.orientation);
        frameLayers.push({ band: "fxGround", sheet: { id: roof.id, columns: 1, fw: roof.px.w, fh: roof.px.h }, x: layerX, y: rows * tileH });
      }
    }
    const overlays            = [...frameLayers, ...(trapAt === null ? [] : [{ band: "fxGround"         , sheet: { id: "cd:tripwire", columns: 1, fw: tileW, fh: tileH }, x: trapAt.c * tileW, y: trapAt.r * tileH }]), ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
    const backdrop = stagePx === undefined ? [] : [{ sheet: { id: COMBAT_DEMO_STAGE.id, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none"          }];
    return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays, backdrop }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
  };
  return { trigger, stepRoam, reset, scene, cues, focusX: ()         => focus, cacheSize: ()         => frameCache.size(), pixels: (id        )                     => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units()                      { return units; }, get trapActive()          { return trapAt !== null; }, get lastMove()                    { return lastMove; } };
}
