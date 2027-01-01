import { bakeRecipeInspect, bakeRecipeNormalMap, lintRecipe, opAt, panelLintOverlay, panelOpId, RECIPE_MACROS, type BakeResult, type DebugPanel, type MarkPixel, type RecipeLintCheck, type RecipeLintReport, type RecipeParamValues } from "../../src/art/index.ts";
import { esc } from "./html.ts";
import type { SketchRecipeItem } from "./sketchbook-picker.ts";
export type DebugExtraKey = "opId" | "marks" | "normals";
export type DebugHealthView = { readonly healthOpen: boolean; readonly macrosOpen: boolean; readonly markCheck: string | null; readonly opNote: string | null; readonly opExpanded: boolean; readonly copyFallback: string | null; readonly copyLabel: string };
export const SB_HEALTH_DEFAULTS = { healthOpen: true, macrosOpen: false, zero: 0, one: 1, stride: 4, shownMacros: 8, stepBase: 1, tabFocus: '[role="tab"][aria-selected="true"]' } as const;
const D = SB_HEALTH_DEFAULTS;
const NO_ROW = "";
export const SB_DEBUG_EXTRA: readonly { readonly key: DebugExtraKey; readonly label: string }[] = [{ key: "opId", label: "Op-ID" }, { key: "marks", label: "Marks" }, { key: "normals", label: "Normals" }];
const TITLES: Readonly<Record<string, string>> = { edgeClip: "Edge clipped", floatIslands: "Floating parts", fillRatio: "Fill ratio", footGap: "Foot gap", vfxGroundShadow: "Ground shadow on VFX", occludedOps: "Hidden drawing step", mirrorWeaponTrap: "Weapon is mirrored", contrastSpan: "Low contrast", readability1x: "1× readability", outlineDoubles: "Doubled outline", bgContrast: "Background contrast", frameJitter: "Frame jitter", tileSeam: "Tile seam", paletteLock: "Palette lock", sdfBoundsHint: "Missing bounds" };
const MACRO_FOR: Readonly<Record<string, string>> = { footGap: "M1", readability1x: "M2", contrastSpan: "M3", mirrorWeaponTrap: "M4", fillRatio: "M5", outlineDoubles: "M5", vfxGroundShadow: "M8" };
const READ_MACRO: Readonly<Record<string, string>> = { faceTooSmall: "M2", eyesMerged: "M2", eyeTooSmall: "M2", eyeContrast: "M2", weaponMerged: "M3" };
const isObj = (v: unknown): v is Readonly<Record<string, unknown>> => typeof v === "object" && v !== null && !Array.isArray(v);
export function lintReport(item: SketchRecipeItem, params: RecipeParamValues | undefined, seed: number, tile: number): RecipeLintReport | null {
  const report = lintRecipe(item.doc, params === undefined ? { seed, tile } : { params, seed, tile });
  return "checks" in report ? report : null;
}
export function checksJsonText(report: RecipeLintReport): string {
  return JSON.stringify(report, null, D.one + D.one);
}
const shownMacros = (): readonly (typeof RECIPE_MACROS)[number][] => RECIPE_MACROS.filter((m) => !m.aliasOnly).slice(D.zero, D.shownMacros);
export function macrosText(id: string | null): string {
  const list = shownMacros().filter((m) => id === null || m.id === id);
  return list.map((m) => m.id + " · " + m.name + "\n" + m.rule + "\n" + JSON.stringify(m.blocks, null, D.one + D.one)).join("\n\n");
}
export function extraPanel(key: DebugExtraKey, item: SketchRecipeItem, params: RecipeParamValues | undefined, seed: number, tile: number, baked: BakeResult | null, markCheck: string | null): DebugPanel | null {
  if (baked === null || !baked.ok) return null;
  if (key === "normals") {
    const normal = bakeRecipeNormalMap(item.doc, params, seed, tile);
    return normal.ok ? { id: "opId", w: normal.normal.w, h: normal.normal.h, rgba: new Uint8Array(normal.normal.rgba) } : null;
  }
  if (key === "opId") {
    const seen = bakeRecipeInspect(item.doc, params, seed, tile);
    return seen.ok ? panelOpId(seen.attribution) : null;
  }
  const report = lintReport(item, params, seed, tile);
  if (report === null) return null;
  const w = baked.baked.w;
  const marks: MarkPixel[] = [];
  for (const c of report.checks) {
    if (c.level !== "warn" && c.level !== "fail") continue;
    if (markCheck !== null && c.id !== markCheck) continue;
    for (const i of c.pixels) marks.push({ x: i % w, y: Math.floor(i / w) });
  }
  return panelLintOverlay(baked.baked, marks);
}
export function opNoteFor(item: SketchRecipeItem, params: RecipeParamValues | undefined, seed: number, tile: number, x: number, y: number): string {
  const seen = bakeRecipeInspect(item.doc, params, seed, tile);
  if (!seen.ok) return "Could not read this drawing step.";
  const op = opAt(seen.attribution, x, y);
  if (op === null) return "No drawing step here (outline or empty).";
  const ops = isObj(item.doc) && Array.isArray(item.doc["ops"]) ? item.doc["ops"] : [];
  const raw = ops[op.index];
  const name = isObj(raw) && typeof raw["id"] === "string" ? raw["id"] : op.op;
  return "Step " + String(op.index + D.stepBase) + " · " + name;
}
const pill = (cls: string, text: string, label: string): string => '<span class="sb-pill ' + cls + '" aria-label="' + esc(label) + '">' + esc(text) + "</span>";
function macroFor(c: RecipeLintCheck): string | undefined {
  const reason = c.id === "readability1x" ? c.reasons?.find((r) => READ_MACRO[r] !== undefined) : undefined;
  return (reason === undefined ? undefined : READ_MACRO[reason]) ?? MACRO_FOR[c.id];
}
function checkRowHtml(c: RecipeLintCheck, markCheck: string | null, withMacro: boolean): string {
  const macro = macroFor(c);
  const show = withMacro && macro !== undefined ? '<button type="button" class="btn ghost sb-show-macro" data-act="sb:dbg:show:' + macro + '">Show ' + macro + "</button>" : NO_ROW;
  const fix = typeof c.suggestion === "string" && c.suggestion.trim() !== NO_ROW ? '<span class="sb-health-fix">Fix: ' + esc(c.suggestion) + "</span>" : NO_ROW;
  const level = c.level === "fail" ? "Fail" : c.level === "info" ? "Info" : "Warning";
  return '<div class="sb-health-row"><button type="button" class="pick" data-act="sb:dbg:mark:' + c.id + '" aria-pressed="' + (markCheck === c.id ? "true" : "false") + '"><span class="sb-pill ' + (c.level === "fail" ? "bad" : "warn") + '">' + level + '</span><span class="sb-health-title">' + esc(TITLES[c.id] ?? c.id) + '</span><span class="sb-health-msg">' + esc(c.message) + '</span>' + fix + "</button>" + show + "</div>";
}
export function healthHtml(report: RecipeLintReport | null, view: DebugHealthView, withMacros: boolean): string {
  if (report === null) return '<section class="sb-card sb-health-card"><p class="sb-note" role="status">Art Health could not check this recipe.</p></section>';
  const bad = [...report.checks.filter((c) => c.level === "fail"), ...report.checks.filter((c) => c.level === "warn")];
  const passed = report.checks.filter((c) => c.level === "pass").length;
  const read = report.checks.find((c) => c.id === "readability1x");
  const readOk = read === undefined || read.level === "pass";
  const count = bad.length === D.zero ? NO_ROW : pill(bad.some((c) => c.level === "fail") ? "bad" : "warn", String(bad.length), String(bad.length) + (bad.length === D.one ? " warning" : " warnings"));
  const head = '<button type="button" class="btn ghost sb-lock-btn sb-health-btn" data-act="sb:dbg:health" aria-expanded="' + (view.healthOpen ? "true" : "false") + '"><span class="sb-score">' + String(report.score) + '</span><span class="sb-lock-name">Art Health</span>' + count + pill(readOk ? "ok" : "bad", readOk ? "1× OK" : "1× fail", readOk ? "1× readability OK" : "1× readability failed") + "</button>";
  const rows = bad.map((c) => checkRowHtml(c, view.markCheck, withMacros)).join("");
  const body = view.healthOpen ? rows + '<div class="sb-lock-list sb-health-list" data-sb-health-list="1" role="region" aria-label="Passing Art Health checks"><p class="sb-health-pass">✓ ' + String(passed) + ' checks pass</p><p class="sb-health-hint">Tap a check to mark its pixels</p></div>' : NO_ROW;
  return '<section class="sb-card sb-health-card">' + head + body + "</section>";
}
export function macrosHtml(view: DebugHealthView, focusMacro: string | null): string {
  const rows = view.macrosOpen ? '<div class="sb-lock-list sb-macro-list" data-sb-macro-list="1" role="region" aria-label="Macros M1–M8">' + shownMacros().map((m) => '<div class="sb-macro-row' + (focusMacro === m.id ? " is-focus" : NO_ROW) + '" data-sb-macro="' + m.id + '"><span class="sb-macro-id">' + m.id + '</span><span class="sb-macro-text"><span class="sb-macro-name">' + esc(m.name) + '</span><span class="sb-macro-rule">' + esc(m.rule) + '</span></span><button type="button" class="btn ghost sb-macro-copy" data-act="sb:dbg:copyM:' + m.id + '" aria-label="Copy ' + m.id + '">Copy</button></div>').join("") + "</div>" : NO_ROW;
  return '<section class="sb-card sb-lock-card"><button type="button" class="btn ghost sb-lock-btn" data-act="sb:dbg:macros" aria-expanded="' + (view.macrosOpen ? "true" : "false") + '"><span>Macros M1–M8</span><span class="sb-lock-meta">ready-made fixes</span></button>' + rows + "</section>";
}
export function debugCopyCardHtml(view: DebugHealthView): string {
  if (view.copyFallback === null) return NO_ROW;
  return '<section class="sb-card sb-copy-card"><p class="sb-copy-msg">Select and copy the text below.</p><textarea class="sb-copy-box" data-sb-copy-box="1" readonly aria-label="' + esc(view.copyLabel) + '">' + esc(view.copyFallback) + "</textarea></section>";
}
export function debugBarHtml(): string {
  return '<div class="sb-bar"><button type="button" class="btn primary sb-main" data-act="sb:dbg:copyChecks">Copy checks.json</button><button type="button" class="btn ghost sb-main" data-act="sb:dbg:copyMacros">Copy Macros for AI</button></div>';
}
export function paletteLockPillHtml(report: RecipeLintReport | null): string {
  const check = report === null ? undefined : report.checks.find((c) => c.id === "paletteLock");
  if (check !== undefined && check.level === "pass") return '<span class="sb-pill ok" data-sb-pal-lock="1">✓ Palette lock</span>';
  if (check === undefined) return '<span class="sb-pill warn" data-sb-pal-lock="1">Palette lock not checked</span>';
  return '<span class="sb-pill bad" data-sb-pal-lock="1">✗ Palette lock · ' + String(check.value) + "</span>";
}
