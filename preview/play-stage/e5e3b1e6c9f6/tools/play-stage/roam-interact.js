import {              } from "./combat-hud-model.js";
import {              } from "./combat-queue.js";

                                         
                                                                                                                                                                                                                                                                                       
                                                                                                                                            
export const H4B_DEFAULTS = { passageCol: 7, leftCol: 0, row: 3, alcoveSpawnCol: 1, combatSpawnCol: 6, crateCol: 5, openMs: 420, toastMs: 1800, btnH: 64, btnMinH: 56, btnMaxW: 176, insetPx: 12, gapPx: 10, dpadSidePx: 146, toastH: 28, toastTopPx: 132, zero: 0, one: 1 }         ;
export const LOOT_CRATE               = { id: "alcove-crate", role: "crate", area: "alcove", at: { c: H4B_DEFAULTS.crateCol, r: H4B_DEFAULTS.row }, tag: "[!] LOOT CRATE", actionLabel: "OPEN CRATE", reward: "+1 AURA CELL", solid: true, consumed: false };
export const PASSAGES                     = [
  { area: "combat", at: { c: H4B_DEFAULTS.passageCol, r: H4B_DEFAULTS.row }, glyph: ">>", to: "alcove", spawn: { c: H4B_DEFAULTS.alcoveSpawnCol, r: H4B_DEFAULTS.row } },
  { area: "alcove", at: { c: H4B_DEFAULTS.leftCol, r: H4B_DEFAULTS.row }, glyph: "<<", to: "combat", spawn: { c: H4B_DEFAULTS.combatSpawnCol, r: H4B_DEFAULTS.row } },
];
const same = (a         , b         )          => a.c === b.c && a.r === b.r;
export function findAdjacentInteractable(actorAt         , interactables                         , area        )                      {
  return interactables.find((it) => it.area === area && !it.consumed && Math.abs(it.at.c - actorAt.c) + Math.abs(it.at.r - actorAt.r) === H4B_DEFAULTS.one) ?? null;
}
export function triggerInteractable(interactables                         , id        , nowMs        )                                                                                                           {
  const hit = interactables.find((it) => it.id === id && !it.consumed);
  if (hit === undefined) return { interactables, toast: "", openedAtMs: nowMs };
  return { interactables: interactables.map((it) => (it.id === id ? { ...it, consumed: true, openedAtMs: nowMs } : it)), toast: openedToast(hit), openedAtMs: nowMs };
}
export function passageAt(area        , at         )                 {
  return PASSAGES.find((p) => p.area === area && same(p.at, at)) ?? null;
}
export function areaPassages(area        )                     {
  return PASSAGES.filter((p) => p.area === area);
}
export function solidInteractableTiles(interactables                         , area        )                     {
  return interactables.filter((it) => it.area === area && it.solid).map((it) => it.at);
}
export function interactButtonView(near                     , locked         )                                                                                                      {
  if (near === null || locked) return { label: "INTERACT", sub: "", lit: false, disabled: true };
  return { label: "INTERACT", sub: near.actionLabel, lit: true, disabled: false };
}
const openedToast = (it              )         => it.reward + " \u00b7 " + (it.role === "crate" ? "CRATE" : it.tag) + " OPENED";
export function openFlash(it              , nowMs        , reduce         )         {
  if (it.openedAtMs === undefined || reduce) return H4B_DEFAULTS.zero;
  const t = (nowMs - it.openedAtMs) / H4B_DEFAULTS.openMs;
  return t >= H4B_DEFAULTS.one || t < H4B_DEFAULTS.zero ? H4B_DEFAULTS.zero : H4B_DEFAULTS.one - t;
}
export function toastText(interactables                         , nowMs        )         {
  const last = interactables.filter((it) => it.openedAtMs !== undefined && nowMs >= it.openedAtMs && nowMs - it.openedAtMs < H4B_DEFAULTS.toastMs).at(-1);
  return last === undefined ? "" : openedToast(last);
}
export function planInteractLayout(viewW        , viewH        )                                                        {
  const d = H4B_DEFAULTS, left = d.insetPx + d.dpadSidePx + d.gapPx, w = Math.max(44, Math.min(d.btnMaxW, viewW - d.insetPx - left));
  return { button: { id: "roam-interact", x: viewW - d.insetPx - w, y: viewH - d.insetPx - d.btnH, w, h: d.btnH }, toast: { id: "roam-toast", x: d.insetPx, y: d.toastTopPx, w: viewW - d.insetPx * 2, h: d.toastH } };
}
