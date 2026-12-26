import {              } from "./combat-hud-model.js";
import { findAutoWalkPath, QUEUE_DEFAULTS,              } from "./combat-queue.js";
import { DPAD_DIRS } from "./stage-frame.js";

                                                          
export const ROAM_DEFAULTS = { areaClearMs: 800, roamStepMs: 150, finalWave: 2, dpadArmPx: 46, dpadGapPx: 4, dpadInsetPx: 12, sheetW: 300, sheetPadPx: 12, rowH: 48, rowGapPx: 8, titleH: 32, zero: 0, origin: { c: 0, r: 1 }, noStatus: "", one: 1 }         ;
export const FULLSCREEN_UNAVAILABLE = "Fullscreen unavailable in this browser";
export const QTE_SLOT_TEXT = "QTE Choice Bar \u2014 Coming in Q4";
export function advancePhase(phase            , wave        , foesAlive        , nowMs        , clearAtMs        )                                                             {
  if (phase === "combat" && wave >= ROAM_DEFAULTS.finalWave && foesAlive === ROAM_DEFAULTS.zero) return { phase: "area-clear", clearAtMs: nowMs };
  if (phase === "area-clear" && nowMs - clearAtMs >= ROAM_DEFAULTS.areaClearMs) return { phase: "roam", clearAtMs };
  return { phase, clearAtMs };
}
export function roamHudView(hp        , maxHp        , ult        )                                                                                                                                                                                                                     {
  return { waveLabel: "ROAM", resources: [{ id: "hp", label: "HP", shape: "bar", tone: "ruby", value: hp, max: maxHp }, { id: "ult", label: "ULT", shape: "bar", tone: "ult", value: ult, max: 100 }] };
}
const same = (a         , b         )          => a.c === b.c && a.r === b.r;
export function roamStep(at         , dc        , dr        , cols        , rows        , blocked                    )                 {
  const to = { c: at.c + dc, r: at.r + dr };
  if (to.c < ROAM_DEFAULTS.zero || to.c >= cols || to.r < QUEUE_DEFAULTS.minRow || to.r >= rows) return null;
  return blocked.some((b) => same(b, to)) ? null : to;
}
export function roamTapPath(from         , hit         , cols        , rows        , blocked                    )                            {
  if (same(from, hit) || hit.r < QUEUE_DEFAULTS.minRow || blocked.some((b) => same(b, hit))) return null;
  const path = findAutoWalkPath(from, hit, cols, rows, blocked, [], QUEUE_DEFAULTS.zero);
  const end = path.tiles[path.tiles.length - ROAM_DEFAULTS.one];
  return path.reachable && path.tiles.length > ROAM_DEFAULTS.one && end !== undefined && same(end, hit) ? path.tiles : null;
}
                                                                                                                
export function roamWalkPose(walk          , nowMs        )                                                                                                  {
  const steps = Math.max(ROAM_DEFAULTS.one, walk.path.length - ROAM_DEFAULTS.one), t = Math.max(ROAM_DEFAULTS.zero, (nowMs - walk.startMs) / Math.max(ROAM_DEFAULTS.one, walk.stepMs));
  const i = Math.min(steps - ROAM_DEFAULTS.one, Math.floor(t)), from = walk.path[i] ?? ROAM_DEFAULTS.origin, to = walk.path[i + ROAM_DEFAULTS.one] ?? from;
  const done = t >= steps;
  return { from: done ? to : from, to, frac: done ? ROAM_DEFAULTS.zero : t - i, done };
}
                                                                                                                                       
export const PAUSE_CLOSED             = { open: false, autoFs: false, armed: false, status: null };
                                                                                                
export function pauseReduce(s            , ev            )             {
  if (ev === "open") return { ...s, open: true };
  if (ev === "close") return { ...s, open: false };
  if (ev === "toggle-auto") return { ...s, autoFs: !s.autoFs, armed: !s.autoFs };
  if (ev === "auto-used") return { ...s, armed: false };
  if (ev === "fs-failed") return { ...s, status: FULLSCREEN_UNAVAILABLE };
  return { ...s, status: null };
}
                                                                                                                                                                                                                                                                
export async function requestStageFullscreen(doc               , enter         )                         {
  try {
    if (doc.fullscreenEnabled !== true) return FULLSCREEN_UNAVAILABLE;
    if (enter) {
      const req = doc.documentElement.requestFullscreen;
      if (typeof req !== "function") return FULLSCREEN_UNAVAILABLE;
      await req.call(doc.documentElement);
      return null;
    }
    if (doc.fullscreenElement === null || doc.fullscreenElement === undefined) return null;
    const exit = doc.exitFullscreen;
    if (typeof exit !== "function") return FULLSCREEN_UNAVAILABLE;
    await exit.call(doc);
    return null;
  } catch {
    return FULLSCREEN_UNAVAILABLE;
  }
}
                                                                                          
export function planRoamDpadLayout(viewW        , viewH        )                 {
  const arm = ROAM_DEFAULTS.dpadArmPx, gap = ROAM_DEFAULTS.dpadGapPx, side = arm * 3 + gap * 2, x0 = ROAM_DEFAULTS.dpadInsetPx, y0 = viewH - ROAM_DEFAULTS.dpadInsetPx - side;
  const arms = DPAD_DIRS.map((d)          => ({ id: "dpad-" + d.dir, x: x0 + (d.col - ROAM_DEFAULTS.one) * (arm + gap), y: y0 + (d.row - ROAM_DEFAULTS.one) * (arm + gap), w: arm, h: arm }));
  return { pad: { id: "roam-dpad", x: x0, y: y0, w: Math.min(side, viewW), h: side }, arms };
}
                                                                                                                                                                                                                     
export function planPauseSheetLayout(viewW        , viewH        )                   {
  const d = ROAM_DEFAULTS, w = Math.min(d.sheetW, viewW - d.sheetPadPx * 2), inner = w - d.sheetPadPx * 2, rowsH = d.titleH + d.rowH * 4 + d.rowGapPx * 4 + d.sheetPadPx * 2;
  const x = Math.floor((viewW - w) / 2), y = Math.floor((viewH - rowsH) / 2), rx = x + d.sheetPadPx, step = d.rowH + d.rowGapPx, top = y + d.sheetPadPx + d.titleH + d.rowGapPx;
  const fullscreenBtn          = { id: "pause-fullscreen", x: rx, y: top, w: inner, h: d.rowH }, autoBtn          = { id: "pause-auto-fullscreen", x: rx, y: top + step, w: inner, h: d.rowH };
  const qteSlot          = { id: "pause-qte-slot", x: rx, y: top + step * 2, w: inner, h: d.rowH }, resumeBtn          = { id: "pause-resume", x: rx, y: top + step * 3, w: inner, h: d.rowH };
  return { sheet: { id: "pause-sheet", x, y, w, h: rowsH }, fullscreenBtn, autoBtn, qteSlot, resumeBtn, buttons: [fullscreenBtn, autoBtn, resumeBtn] };
}
