import { STYLE_BIBLE, bakeMidnightStage, type Overlay, type Pixels, type RenderScene, type Rgba, type ShakeDir, type ShakeSetting, type Standing } from "../../src/runtime/render/index.ts";
import { createCombatCues, type CueUnitInfo } from "../../src/runtime/scene/combat-cues.ts";
import type { SceneUnit } from "../../src/runtime/scene/world-scene.ts";
import { STAGE_FRAME, createFrameCache, type StageFrame } from "./stage-frame.ts";
import { wireBeamTiles, type GridPos, type WireOrient } from "./combat-queue.ts";
import { roamWalkPose, type RoamWalk } from "./roam-afterglow.ts";
import { areaPassages, openFlash, type AreaId, type Interactable } from "./roam-interact.ts";
export type DemoMoveId = "tripwire" | "iaido" | "dash-through" | "crit-ko" | "execution";
export type DemoUnitSpec = { readonly id: string; readonly name: string; readonly side: "me" | "foe"; readonly control: "player" | "ai"; readonly role: "mc" | "ally" | "elite"; readonly at: { readonly c: number; readonly r: number }; readonly facing: SceneUnit["facing"]; readonly val: number; readonly maxVal: number };
export type DemoMoveSpec = { readonly id: DemoMoveId; readonly label: string; readonly actor: string; readonly target: string; readonly amount: number; readonly badge?: string; readonly plated?: boolean; readonly hitStopMs: number; readonly crit: boolean; readonly shake: number; readonly shakeDir: ShakeDir; readonly inkFlash: boolean; readonly dashTo?: { readonly c: number; readonly r: number }; readonly setsTrap?: boolean; readonly clearsTrap?: boolean };
export const COMBAT_DEMO_STAGE = { id: "cd:stage", cols: 8, rows: 6, tileW: 32, tileH: 32, clear: "#101420" } as const;
export const COMBAT_DEMO_UNITS: readonly DemoUnitSpec[] = [
  { id: "arbiter", name: "Arbiter V2-B", side: "me", control: "player", role: "mc", at: { c: 1, r: 3 }, facing: "E", val: 120, maxVal: 120 },
  { id: "kestrel", name: "Ghost Kestrel", side: "me", control: "player", role: "ally", at: { c: 2, r: 4 }, facing: "E", val: 90, maxVal: 90 },
  { id: "ronin-1", name: "Ronin Vanguard", side: "foe", control: "ai", role: "elite", at: { c: 4, r: 3 }, facing: "W", val: 240, maxVal: 240 },
  { id: "ronin-2", name: "Ronin Blade", side: "foe", control: "ai", role: "elite", at: { c: 5, r: 2 }, facing: "W", val: 210, maxVal: 210 },
];
export const COMBAT_DEMO_MOVES: readonly DemoMoveSpec[] = [
  { id: "tripwire", label: "Kestrel Tripwire", actor: "kestrel", target: "ronin-1", amount: 0, badge: "STUNNED!", plated: true, hitStopMs: 64, crit: false, shake: 1, shakeDir: "hit", inkFlash: false, setsTrap: true },
  { id: "iaido", label: "Arbiter Iaido", actor: "arbiter", target: "ronin-1", amount: 45, hitStopMs: 96, crit: false, shake: 2, shakeDir: "hit", inkFlash: false },
  { id: "dash-through", label: "Dash-Through", actor: "arbiter", target: "ronin-1", amount: 95, badge: "BONUS!", plated: true, hitStopMs: 128, crit: false, shake: 2, shakeDir: "hit", inkFlash: false, dashTo: { c: 5, r: 3 }, clearsTrap: true },
  { id: "crit-ko", label: "Crit / KO", actor: "arbiter", target: "ronin-1", amount: 148, badge: "CRIT!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true },
  { id: "execution", label: "CEO Execution", actor: "arbiter", target: "ronin-2", amount: 210, badge: "EXECUTION!", plated: true, hitStopMs: 320, crit: true, shake: 3, shakeDir: "diag", inkFlash: true, dashTo: { c: 4, r: 2 } },
];
const NO_MS = 0, TILE_PX = COMBAT_DEMO_STAGE.tileW, IDLE_X = (Math.min(...COMBAT_DEMO_UNITS.map((u) => u.at.c)) + Math.max(...COMBAT_DEMO_UNITS.map((u) => u.at.c)) + 1) * TILE_PX * STAGE_FRAME.half;
function fillRect(px: Pixels, x0: number, y0: number, w: number, h: number, rgba: Rgba): void {
  for (let y = Math.max(0, y0); y < Math.min(px.h, y0 + h); y += 1) {
    for (let x = Math.max(0, x0); x < Math.min(px.w, x0 + w); x += 1) px.data.set(rgba, (y * px.w + x) * 4);
  }
}
function bakeBox(rects: readonly (readonly [number, number, number, number, Rgba])[]): Pixels {
  const px: Pixels = { w: TILE_PX, h: TILE_PX, data: new Uint8ClampedArray(TILE_PX * TILE_PX * 4) };
  for (const [x, y, w, h, c] of rects) fillRect(px, x, y, w, h, c);
  return px;
}
const arbiterPic = (): Pixels => bakeBox([
  [4, 5, 24, 4, STYLE_BIBLE.unitInk], [5, 6, 22, 2, STYLE_BIBLE.tileHi], [8, 3, 16, 3, STYLE_BIBLE.unitInk],
  [7, 9, 18, 20, STYLE_BIBLE.unitInk], [9, 10, 14, 17, [30, 38, 56, 255]], [10, 10, 12, 3, STYLE_BIBLE.accentCyan],
  [10, 14, 12, 4, STYLE_BIBLE.accentCrimson], [22, 13, 4, 12, STYLE_BIBLE.accentCyan],
]);
const kestrelPic = (): Pixels => bakeBox([
  [9, 5, 14, 16, STYLE_BIBLE.unitInk], [5, 10, 22, 6, STYLE_BIBLE.unitInk], [10, 6, 12, 14, [24, 52, 66, 255]],
  [6, 11, 20, 4, STYLE_BIBLE.allyFill], [12, 10, 8, 6, STYLE_BIBLE.accentCyan], [14, 22, 4, 3, STYLE_BIBLE.accentCrimson],
]);
const roninPic = (body: Rgba, accent: Rgba): Pixels => bakeBox([
  [6, 4, 20, 5, STYLE_BIBLE.unitInk], [8, 5, 16, 3, accent], [7, 9, 18, 20, STYLE_BIBLE.unitInk],
  [9, 10, 14, 17, body], [10, 11, 12, 3, accent], [22, 12, 4, 13, accent],
]);
function bakeWireBeam(orient: WireOrient): Pixels {
  const px: Pixels = { w: TILE_PX, h: TILE_PX, data: new Uint8ClampedArray(TILE_PX * TILE_PX * 4) }, glow: Rgba = [72, 244, 255, 220], core: Rgba = [238, 244, 255, 255];
  if (orient === "h") {
    fillRect(px, 0, 14, 32, 4, glow);
    fillRect(px, 0, 15, 32, 2, core);
  } else if (orient === "v") {
    fillRect(px, 14, 0, 4, 32, glow);
    fillRect(px, 15, 0, 2, 32, core);
  } else {
    for (let i = 0; i < 32; i += 1) {
      const y = orient === "d2" ? i : 31 - i;
      fillRect(px, i - 1, y - 1, 3, 3, glow);
      fillRect(px, i, y, 1, 1, core);
    }
  }
  fillRect(px, 13, 13, 6, 6, STYLE_BIBLE.accentGold);
  fillRect(px, 14, 14, 4, 4, core);
  return px;
}
const BLANK_GLYPH = "000000000000000";
const GLYPHS: Readonly<Record<string, string>> = { "[": "110100100100110", "]": "011001001001011", "!": "010010010000010", "<": "001010100010001", ">": "100010001010100", A: "010101111101101", C: "011100100100011", E: "111100110100111", L: "100100100100111", O: "111101101101111", R: "110101110101101", T: "111010010010010", " ": "000000000000000" };
function bakeText(text: string, scale: number, colour: Rgba, plate: Rgba | null): Pixels {
  const w = text.length * 4 * scale + 2 * scale, h = 5 * scale + 2 * scale, px: Pixels = { w, h, data: new Uint8ClampedArray(w * h * 4) };
  if (plate !== null) {
    fillRect(px, 0, 0, w, h, plate);
    fillRect(px, 0, 0, w, 1, STYLE_BIBLE.accentCyan);
    fillRect(px, 0, h - 1, w, 1, STYLE_BIBLE.accentCyan);
  }
  for (const [i, ch] of [...text].entries()) {
    const bits = GLYPHS[ch] ?? BLANK_GLYPH;
    for (let k = 0; k < 15; k += 1) {
      if (bits?.[k] === "1") {
        fillRect(px, scale + i * 4 * scale + (k % 3) * scale, scale + Math.floor(k / 3) * scale, scale, scale, colour);
      }
    }
  }
  return px;
}
function bakeCrate(open: boolean): Pixels {
  const gold = STYLE_BIBLE.accentGold, cyan = STYLE_BIBLE.accentCyan, body: Rgba = [18, 20, 30, 255], lid: Rgba = open ? [26, 30, 44, 255] : [34, 38, 54, 255];
  return bakeBox([
    [4, open ? 3 : 7, 24, 6, STYLE_BIBLE.unitInk], [5, open ? 4 : 8, 22, 4, lid], [6, open ? 5 : 9, 20, 1, gold],
    [4, 13, 24, 15, STYLE_BIBLE.unitInk], [5, 14, 22, 13, body], [5, 14, 22, 1, gold], [5, 26, 22, 1, gold], [5, 14, 1, 13, gold], [26, 14, 1, 13, gold],
    [14, open ? 9 : 12, 4, 4, cyan], [15, open ? 10 : 13, 2, 2, [238, 244, 255, 255]], [8, 19, 16, 2, open ? [30, 60, 72, 255] : cyan],
  ]);
}
function bakeGlow(dim: boolean): Pixels {
  const px: Pixels = { w: TILE_PX, h: TILE_PX, data: new Uint8ClampedArray(TILE_PX * TILE_PX * 4) };
  for (let y = 0; y < TILE_PX; y += 1) {
    for (let x = 0; x < TILE_PX; x += 1) {
      const d = ((x - 15.5) / 15) ** 2 + ((y - 17) / 11) ** 2;
      if (d < 1) {
        fillRect(px, x, y, 1, 1, [72, 244, 255, Math.round((1 - d) * (dim ? 70 : 150))]);
      }
    }
  }
  return px;
}
function bakeAlcove(): Pixels {
  const { cols, rows } = COMBAT_DEMO_STAGE, px = bakeMidnightStage(cols, rows, TILE_PX, TILE_PX), wet: Rgba = [120, 170, 220, 90], red: Rgba = [196, 40, 48, 255];
  for (let r = 1; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      fillRect(px, c * TILE_PX + 1, r * TILE_PX + 1, TILE_PX - 2, TILE_PX - 2, (r + c) % 2 === 0 ? [18, 24, 40, 255] : [22, 29, 48, 255]);
      fillRect(px, c * TILE_PX + 4 + ((r * 7 + c * 3) % 12), r * TILE_PX + 20, 9, 1, wet);
      fillRect(px, c * TILE_PX + 18 - ((r * 5 + c) % 9), r * TILE_PX + 9, 6, 1, wet);
    }
  }
  fillRect(px, 0, 0, cols * TILE_PX, TILE_PX, [14, 16, 28, 255]);
  for (const x of [176, 232]) fillRect(px, x, 4, 6, 28, red);
  fillRect(px, 168, 2, 78, 4, red);
  fillRect(px, 172, 10, 70, 3, red);
  fillRect(px, 168, 2, 78, 1, STYLE_BIBLE.accentGold);
  fillRect(px, 200, 16, 14, 12, [10, 30, 40, 255]);
  fillRect(px, 204, 19, 6, 6, STYLE_BIBLE.accentCyan);
  return px;
}
type LiveUnit = { id: string; name: string; side: "me" | "foe"; control: "player" | "ai"; role: "mc" | "ally" | "elite"; at: { c: number; r: number }; facing: SceneUnit["facing"]; val: number; maxVal: number; alive: boolean };
export function createCombatDemo(reduce = false, shakeMode: ShakeSetting = "full") {
  const cues = createCombatCues(), frameCache = createFrameCache(), pics = new Map<string, Pixels>([
    [COMBAT_DEMO_STAGE.id, bakeMidnightStage(COMBAT_DEMO_STAGE.cols, COMBAT_DEMO_STAGE.rows, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH)],
    ["cd:arbiter", arbiterPic()], ["cd:kestrel", kestrelPic()],
    ["cd:ronin-1", roninPic([58, 28, 36, 255], STYLE_BIBLE.accentGold)], ["cd:ronin-2", roninPic([52, 24, 42, 255], STYLE_BIBLE.accentCrimson)],
    ["cd:tripwire", bakeBox([[2, 24, 28, 3, STYLE_BIBLE.accentGold], [4, 25, 24, 1, STYLE_BIBLE.accentCyan], [2, 20, 4, 8, STYLE_BIBLE.accentCrimson], [26, 20, 4, 8, STYLE_BIBLE.accentCrimson]])],
    ["cd:path-step", bakeBox([[12, 12, 8, 8, STYLE_BIBLE.accentCyan], [14, 14, 4, 4, [238, 244, 255, 255]]])],
    ["cd:target-box", bakeBox([[2, 2, 8, 2, STYLE_BIBLE.accentCyan], [2, 2, 2, 8, STYLE_BIBLE.accentCyan], [22, 2, 8, 2, STYLE_BIBLE.accentCyan], [28, 2, 2, 8, STYLE_BIBLE.accentCyan], [2, 28, 8, 2, STYLE_BIBLE.accentCyan], [2, 22, 2, 8, STYLE_BIBLE.accentCyan], [22, 28, 8, 2, STYLE_BIBLE.accentCyan], [28, 22, 2, 8, STYLE_BIBLE.accentCyan]])],
    ["cd:wire-legal", bakeBox([[1, 1, 30, 30, [40, 180, 210, 42]], [1, 1, 30, 1, [72, 244, 255, 165]], [1, 30, 30, 1, [72, 244, 255, 165]], [1, 1, 1, 30, [72, 244, 255, 165]], [30, 1, 1, 30, [72, 244, 255, 165]]])],
    ["cd:wire-sel", bakeBox([[0, 0, 32, 2, STYLE_BIBLE.accentGold], [0, 30, 32, 2, STYLE_BIBLE.accentGold], [0, 0, 2, 32, STYLE_BIBLE.accentGold], [30, 0, 2, 32, STYLE_BIBLE.accentGold]])],
    ["cd:wire-h", bakeWireBeam("h")], ["cd:wire-v", bakeWireBeam("v")], ["cd:wire-d1", bakeWireBeam("d1")], ["cd:wire-d2", bakeWireBeam("d2")],
    ["cd:alcove", bakeAlcove()], ["cd:crate", bakeCrate(false)], ["cd:crate-open", bakeCrate(true)], ["cd:glow", bakeGlow(false)], ["cd:glow-dim", bakeGlow(true)],
    ["cd:pass->>", bakeText(">>", 3, STYLE_BIBLE.accentCyan, null)], ["cd:pass-<<", bakeText("<<", 3, STYLE_BIBLE.accentCyan, null)], ["cd:tag-crate", bakeText("[!] LOOT CRATE", 2, STYLE_BIBLE.accentCyan, [8, 22, 32, 210])],
  ]);
  let units: LiveUnit[] = [], trapAt: { c: number; r: number } | null = null, trapOrient: WireOrient = "h", seq = 0, lastMove: DemoMoveId | null = null, focus = IDLE_X;
  let preview: { readonly path: readonly GridPos[]; readonly targetIds: readonly string[]; readonly wire?: { readonly legal: readonly GridPos[]; readonly tile: GridPos | null; readonly orient: WireOrient } | undefined } | null = null;
  const reset = (): void => {
    units = COMBAT_DEMO_UNITS.map((u) => ({ ...u, at: { ...u.at }, alive: true }));
    trapAt = null;
    trapOrient = "h";
    preview = null;
    lastMove = null;
    focus = IDLE_X;
  };
  reset();
  const stepRoam = (dc: number, dr: number): boolean => {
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
  const trigger = (moveId: DemoMoveId, nowMs: number, immediate = true, targetIdOverride?: string, walkTo?: { readonly c: number; readonly r: number }): boolean => {
    const move = COMBAT_DEMO_MOVES.find((m) => m.id === moveId);
    if (move === undefined) return false;
    const actor = units.find((u) => u.id === move.actor);
    const target = units.find((u) => u.id === (targetIdOverride ?? move.target));
    if (actor === undefined || target === undefined || !target.alive) return false;
    seq += 1;
    lastMove = move.id;
    const dest = walkTo ?? move.dashTo;
    if (dest !== undefined && (dest.c !== actor.at.c || dest.r !== actor.at.r)) {
      cues.spawnAfterimages(actor.id, { ...actor.at }, dest, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, nowMs, reduce);
      actor.at = { ...dest };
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
  let walk: RoamWalk | null = null, walkTarget: GridPos | null = null;
  let roamArt: { readonly area: AreaId; readonly items: readonly Interactable[] } | null = null;
  const setRoamArt = (next: { readonly area: AreaId; readonly items: readonly Interactable[] } | null): void => {
    roamArt = next;
  };
  const placeRoamActor = (at: GridPos): void => {
    const lead = units.find((u) => u.id === "arbiter" && u.alive);
    if (lead === undefined) return;
    lead.at = { ...at };
    walk = null;
    walkTarget = null;
    focus = (lead.at.c + STAGE_FRAME.half) * TILE_PX;
  };
  const scene = (nowMs: number, frame?: StageFrame): { readonly scene: RenderScene; readonly shake: { readonly x: number; readonly y: number }; readonly rainPaused: boolean; readonly trapActive: boolean } => {
    cues.tick(nowMs, reduce, shakeMode);
    const { cols, rows, tileW, tileH } = COMBAT_DEMO_STAGE;
    const pose = walk === null ? null : roamWalkPose(walk, nowMs);
    if (walk !== null && pose !== null && pose.done) {
      walk = null;
      walkTarget = null;
    }
    const away = roamArt !== null && roamArt.area === "alcove";
    const sceneUnits: SceneUnit[] = units.filter((u) => u.alive && (!away || u.id === "arbiter")).map((u) => ({ id: u.id, sprite: "cd:" + u.id, at: u.at, offset: null, facing: u.facing, alive: u.alive, action: "idle" }));
    const infoMap = new Map<string, CueUnitInfo>(units.map((u) => [u.id, { id: u.id, side: u.side, val: u.val, maxVal: u.maxVal, at: u.at, sprite: "cd:" + u.id, facing: u.facing, alive: u.alive }]));
    const cuUnits = cues.applyUnits(sceneUnits, nowMs, tileW, tileH, reduce);
    const glide = pose !== null && !pose.done ? pose : null;
    const standing: Standing[] = cuUnits.map((u): Standing => {
      const g = glide !== null && u.id === "arbiter" ? glide : null, c = g === null ? u.at.c : g.from.c, r = g === null ? u.at.r : g.from.r;
      const ox = (u.offset === null ? 0 : u.offset.dx) + (g === null ? 0 : (g.to.c - g.from.c) * g.frac), oy = (u.offset === null ? 0 : u.offset.dy) + (g === null ? 0 : (g.to.r - g.from.r) * g.frac);
      return { kind: "unit", sheet: { id: u.sprite, columns: 1, fw: tileW, fh: tileH }, c, r, flipX: u.facing === "W", ...(ox === 0 && oy === 0 ? {} : { ox: ox * tileW, oy: oy * tileH }) };
    });
    const stageId = away ? "cd:alcove" : COMBAT_DEMO_STAGE.id, stagePx = pics.get(stageId);
    const frameLayers: Overlay[] = [];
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
    const pv = preview, wv = pv?.wire, wirePreview: Overlay[] = wv === undefined ? [] : [
      ...wv.legal.map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:wire-legal", columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH })),
      ...(wv.tile === null ? [] : [
        { band: "fxGround" as const, sheet: { id: "cd:wire-sel", columns: 1, fw: tileW, fh: tileH }, x: wv.tile.c * tileW, y: wv.tile.r * tileH },
        ...wireBeamTiles(wv.tile, wv.orient, cols, rows).map((p): Overlay => ({ band: "fxAir", sheet: { id: "cd:wire-" + wv.orient, columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH })),
      ]),
    ];
    const previewLayers: Overlay[] = pv === null ? [] : [
      ...pv.path.map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:path-step", columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH })),
      ...units.filter((u) => u.alive && pv.targetIds.includes(u.id)).map((u): Overlay => ({ band: "fxAir", sheet: { id: "cd:target-box", columns: 1, fw: tileW, fh: tileH }, x: u.at.c * tileW, y: u.at.r * tileH })),
    ];
    const roamLayers: Overlay[] = walkTarget === null ? [] : [...(walk === null ? [] : walk.path.slice(1).map((q): Overlay => ({ band: "fxGround", sheet: { id: "cd:path-step", columns: 1, fw: tileW, fh: tileH }, x: q.c * tileW, y: q.r * tileH }))), { band: "fxAir", sheet: { id: "cd:target-box", columns: 1, fw: tileW, fh: tileH }, x: walkTarget.c * tileW, y: walkTarget.r * tileH }];
    const trapLayers: Overlay[] = trapAt === null || away ? [] : wireBeamTiles(trapAt, trapOrient, cols, rows).map((p): Overlay => ({ band: "fxGround", sheet: { id: "cd:wire-" + trapOrient, columns: 1, fw: tileW, fh: tileH }, x: p.c * tileW, y: p.r * tileH }));
    const art = roamArt, tile = (id: string, x: number, y: number, band: Overlay["band"] = "fxGround"): Overlay => {
      const px = pics.get(id);
      return { band, sheet: { id, columns: 1, fw: px?.w ?? tileW, fh: px?.h ?? tileH }, x, y };
    };
    const areaLayers: Overlay[] = art === null ? [] : [
      ...areaPassages(art.area).map((ps) => tile("cd:pass-" + ps.glyph, ps.at.c * tileW + 7, ps.at.r * tileH + 8, "fxAir")),
      ...art.items.filter((it) => it.area === art.area).flatMap((it): Overlay[] => {
        const flash = openFlash(it, nowMs, reduce), gx = it.at.c * tileW, gy = it.at.r * tileH;
        return [
          tile(it.consumed ? "cd:glow-dim" : "cd:glow", gx, gy),
          { ...tile(it.consumed ? "cd:crate-open" : "cd:crate", gx, gy), band: "fxAir" },
          ...(it.consumed ? [] : [tile("cd:tag-crate", gx + tileW / 2 - (pics.get("cd:tag-crate")?.w ?? tileW) / 2, gy - 26, "fxAir")]),
          ...(flash > 0 ? [tile("cd:glow", gx, gy, "fxAir")] : []),
        ];
      }),
    ];
    const overlays: Overlay[] = [...frameLayers, ...areaLayers, ...wirePreview, ...previewLayers, ...trapLayers, ...roamLayers, ...cues.overlays(cuUnits, infoMap, "me", tileW, tileH, nowMs, { cols, rows, rain: true })];
    const backdrop = stagePx === undefined ? [] : [{ sheet: { id: stageId, columns: 1, fw: stagePx.w, fh: stagePx.h }, depth: 1, repeat: "none" as const }];
    return { scene: { cols, rows, tileW, tileH, mapSeed: 1, ground: [], above: [], standing, overlays, backdrop }, shake: cues.shake(nowMs, reduce, shakeMode), rainPaused: cues.inkFlashActive(nowMs), trapActive: trapAt !== null };
  };
  const placeWire = (tile: GridPos, orient: WireOrient, nowMs: number): boolean => {
    seq += 1;
    trapAt = { ...tile };
    trapOrient = orient;
    lastMove = "tripwire";
    const actionId = "demo:wire:" + seq;
    cues.armImpact({ actionId, atMs: nowMs, impactMs: NO_MS, targetId: "wire", at: { ...tile }, valBefore: 1, valAfter: 1, maxVal: 1, amount: 0, badge: "WIRE SET!", plated: true, hitStopMs: 64, crit: false, shake: 1, shakeDir: "hit", dx: 1, dy: 1, inkFlash: false, chain: "post-impact", onImpact: () => undefined });
    cues.flushImpact(actionId, nowMs, reduce, shakeMode);
    return true;
  };
  const moveUnit = (unitId: string, to: GridPos, nowMs: number): boolean => {
    const u = units.find((it) => it.id === unitId && it.alive);
    if (u === undefined) return false;
    if (to.c !== u.at.c || to.r !== u.at.r) {
      cues.spawnAfterimages(u.id, { ...u.at }, to, COMBAT_DEMO_STAGE.tileW, COMBAT_DEMO_STAGE.tileH, nowMs, reduce);
      u.facing = to.c < u.at.c ? "W" : to.c > u.at.c ? "E" : u.facing;
      u.at = { ...to };
    }
    const live = units.filter((it) => it.alive);
    focus = (Math.min(...live.map((it) => it.at.c)) + Math.max(...live.map((it) => it.at.c)) + 1) * TILE_PX * STAGE_FRAME.half;
    return true;
  };
  const startRoamWalk = (path: readonly GridPos[], nowMs: number, stepMs: number): void => {
    const lead = units.find((u) => u.id === "arbiter" && u.alive), end = path[path.length - 1];
    if (lead === undefined || end === undefined || path.length < 2) return;
    walk = { path: path.map((q) => ({ ...q })), startMs: nowMs, stepMs: reduce ? 1 : stepMs };
    walkTarget = { ...end };
    lead.facing = end.c < lead.at.c ? "W" : end.c > lead.at.c ? "E" : lead.facing;
    lead.at = { ...end };
    focus = (lead.at.c + STAGE_FRAME.half) * COMBAT_DEMO_STAGE.tileW;
  };
  const roamWalking = (nowMs: number): boolean => walk !== null && !roamWalkPose(walk, nowMs).done;
  const setPreview = (next: { readonly path: readonly GridPos[]; readonly targetIds: readonly string[]; readonly wire?: { readonly legal: readonly GridPos[]; readonly tile: GridPos | null; readonly orient: WireOrient } | undefined } | null): void => {
    preview = next;
  };
  return { trigger, placeWire, moveUnit, stepRoam, startRoamWalk, roamWalking, setRoamArt, placeRoamActor, reset, setPreview, scene, cues, focusX: (): number => focus, cacheSize: (): number => frameCache.size(), pixels: (id: string): Pixels | undefined => cues.pixels(id) ?? frameCache.get(id) ?? pics.get(id), get units(): readonly LiveUnit[] { return units; }, get trapActive(): boolean { return trapAt !== null; }, get lastMove(): DemoMoveId | null { return lastMove; } };
}
