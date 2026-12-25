import { type HudRect } from "./combat-hud-model.ts";
import { type GridPos } from "./combat-queue.ts";

export type AreaId = "combat" | "alcove";
export type Interactable = { readonly id: string; readonly role: string; readonly area: AreaId; readonly at: GridPos; readonly tag: string; readonly actionLabel: string; readonly reward: string; readonly solid: boolean; readonly consumed: boolean; readonly openedAtMs?: number };
export type Passage = { readonly area: AreaId; readonly at: GridPos; readonly glyph: string; readonly to: AreaId; readonly spawn: GridPos };
export const H4B_DEFAULTS = { passageCol: 7, leftCol: 0, row: 3, alcoveSpawnCol: 1, combatSpawnCol: 6, crateCol: 5, openMs: 420, toastMs: 1800, btnH: 64, btnMinH: 56, btnMaxW: 176, insetPx: 12, gapPx: 10, dpadSidePx: 146, toastH: 28, toastTopPx: 132, zero: 0, one: 1 } as const;
export const LOOT_CRATE: Interactable = { id: "alcove-crate", role: "crate", area: "alcove", at: { c: H4B_DEFAULTS.crateCol, r: H4B_DEFAULTS.row }, tag: "[!] LOOT CRATE", actionLabel: "OPEN CRATE", reward: "+1 AURA CELL", solid: true, consumed: false };
export const PASSAGES: readonly Passage[] = [
  { area: "combat", at: { c: H4B_DEFAULTS.passageCol, r: H4B_DEFAULTS.row }, glyph: ">>", to: "alcove", spawn: { c: H4B_DEFAULTS.alcoveSpawnCol, r: H4B_DEFAULTS.row } },
  { area: "alcove", at: { c: H4B_DEFAULTS.leftCol, r: H4B_DEFAULTS.row }, glyph: "<<", to: "combat", spawn: { c: H4B_DEFAULTS.combatSpawnCol, r: H4B_DEFAULTS.row } },
];
const same = (a: GridPos, b: GridPos): boolean => a.c === b.c && a.r === b.r;
export function findAdjacentInteractable(actorAt: GridPos, interactables: readonly Interactable[], area: AreaId): Interactable | null {
  return interactables.find((it) => it.area === area && !it.consumed && Math.abs(it.at.c - actorAt.c) + Math.abs(it.at.r - actorAt.r) === H4B_DEFAULTS.one) ?? null;
}
export function triggerInteractable(interactables: readonly Interactable[], id: string, nowMs: number): { readonly interactables: readonly Interactable[]; readonly toast: string; readonly openedAtMs: number } {
  const hit = interactables.find((it) => it.id === id && !it.consumed);
  if (hit === undefined) return { interactables, toast: "", openedAtMs: nowMs };
  return { interactables: interactables.map((it) => (it.id === id ? { ...it, consumed: true, openedAtMs: nowMs } : it)), toast: openedToast(hit), openedAtMs: nowMs };
}
export function passageAt(area: AreaId, at: GridPos): Passage | null {
  return PASSAGES.find((p) => p.area === area && same(p.at, at)) ?? null;
}
export function areaPassages(area: AreaId): readonly Passage[] {
  return PASSAGES.filter((p) => p.area === area);
}
export function solidInteractableTiles(interactables: readonly Interactable[], area: AreaId): readonly GridPos[] {
  return interactables.filter((it) => it.area === area && it.solid).map((it) => it.at);
}
export function interactButtonView(near: Interactable | null, locked: boolean): { readonly label: string; readonly sub: string; readonly lit: boolean; readonly disabled: boolean } {
  if (near === null || locked) return { label: "INTERACT", sub: "", lit: false, disabled: true };
  return { label: "INTERACT", sub: near.actionLabel, lit: true, disabled: false };
}
const openedToast = (it: Interactable): string => it.reward + " \u00b7 " + (it.role === "crate" ? "CRATE" : it.tag) + " OPENED";
export function openFlash(it: Interactable, nowMs: number, reduce: boolean): number {
  if (it.openedAtMs === undefined || reduce) return H4B_DEFAULTS.zero;
  const t = (nowMs - it.openedAtMs) / H4B_DEFAULTS.openMs;
  return t >= H4B_DEFAULTS.one || t < H4B_DEFAULTS.zero ? H4B_DEFAULTS.zero : H4B_DEFAULTS.one - t;
}
export function toastText(interactables: readonly Interactable[], nowMs: number): string {
  const last = interactables.filter((it) => it.openedAtMs !== undefined && nowMs >= it.openedAtMs && nowMs - it.openedAtMs < H4B_DEFAULTS.toastMs).at(-1);
  return last === undefined ? "" : openedToast(last);
}
export function planInteractLayout(viewW: number, viewH: number): { readonly button: HudRect; readonly toast: HudRect } {
  const d = H4B_DEFAULTS, left = d.insetPx + d.dpadSidePx + d.gapPx, w = Math.max(44, Math.min(d.btnMaxW, viewW - d.insetPx - left));
  return { button: { id: "roam-interact", x: viewW - d.insetPx - w, y: viewH - d.insetPx - d.btnH, w, h: d.btnH }, toast: { id: "roam-toast", x: d.insetPx, y: d.toastTopPx, w: viewW - d.insetPx * 2, h: d.toastH } };
}
