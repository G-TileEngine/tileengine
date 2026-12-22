import { icon, type IconName } from "./icons.ts";
import { slotItems, type ShellCtx } from "./registry.ts";
import { studioShell } from "./studio.ts";
import { lightingOf, LIGHTING_VALUES, type LightingName } from "../../src/project/load/index.ts";
type Obj = Record<string, unknown>;
/** M1-1i: the collapsible right-edge side rail ("lenses") drawn from the registry's rail rows, the Lighting lens and Project Settings with the Theme choice. */
export type RailHost = { readonly files: Obj; readonly stage: Obj; readonly readOnly: boolean; readonly painting: boolean; readonly swatches: string };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const amp = String.fromCharCode(38);
const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
const esc = (t: string): string => [...t].map((ch) => {
  const hit = ENT[ch];
  return hit === undefined ? ch : hit;
}).join("");
const NO_CAPS: readonly string[] = [], DAY = "day", LIGHT: Theme = "light", NO_LENS = "Lens", NO_VALUE = "";
const LIT_CAPS: readonly string[] = ["lighting"];
let open = false, lens = "";
export function railShut(): void {
  open = false;
  lens = "";
}
const GLYPH: Readonly<Record<string, IconName>> = { "rail:colours": "paint", "rail:lighting": "levels", "rail:camera": "map", "rail:rules": "rules" };
const pressed = (on: boolean): string => 'aria-pressed="' + (on ? "true" : "false") + '"';
const NAMES: Readonly<Record<string, string>> = { day: "Day", morning: "Morning", evening: "Evening", night: "Night" };
const nameOf = (lit: string): string => {
  const name = NAMES[lit];
  return name === undefined ? lit : name;
};
const pick = (act: string, label: string, on: boolean, off: boolean): string => '<button type="button" class="pick" data-act="' + act + '" ' + pressed(on) + (off ? " disabled" : "") + ">" + label + "</button>";
const stored = (doc: Obj): string | null => (typeof doc["lighting"] === "string" && (LIGHTING_VALUES as readonly string[]).includes(doc["lighting"] as string) ? doc["lighting"] as string : null);
const manifestOf = (files: Obj): Obj => (isObj(files["project.json"]) ? files["project.json"] : {});
function projectLit(files: Obj): string | null {
  const root = manifestOf(files), project = isObj(root["project"]) ? root["project"] : {}, settings = isObj(project["settings"]) ? project["settings"] : {};
  return stored(settings);
}
/** Lighting lens: this stage (Inherit deletes stage.lighting, never null) and the project default. M1-2d adds the Horizon backdrop picker in the slot below. */
function lightingLens(host: RailHost): string {
  const own = stored(host.stage), proj = projectLit(host.files), now = lightingOf(manifestOf(host.files), host.stage);
  const stage = [pick("s:lit:stage:inherit", "Inherit (" + nameOf(proj ?? DAY) + ")", own === null, host.readOnly), ...LIGHTING_VALUES.map((lit) => pick("s:lit:stage:" + lit, nameOf(lit), own === lit, host.readOnly))];
  const project = LIGHTING_VALUES.map((lit) => pick("s:lit:project:" + lit, nameOf(lit), (proj ?? DAY) === lit, host.readOnly));
  return '<p class="sub">This stage · now ' + nameOf(now) + '</p><div class="chips">' + stage.join("") + '</div><p class="sub">Project default</p><div class="chips">' + project.join("") + '</div><div class="rail-slot" data-slot="horizon"></div>';
}
function cameraLens(): string {
  return '<div class="chips">' + pick("s:recentre", "Fit and recentre", false, false) + pick("s:cam:in", "Zoom in", false, false) + pick("s:cam:out", "Zoom out", false, false) + "</div>";
}
function lensBody(host: RailHost): string {
  if (lens === "rail:colours") {
    return '<p class="sub">Ground colours and materials on this stage. Pick one to paint it.</p><div class="chips">' + host.swatches + "</div>";
  }
  if (lens === "rail:lighting") {
    return lightingLens(host);
  }
  return lens === "rail:camera" ? cameraLens() : "";
}
/** The rail: an edge tab on the right, the four lens buttons when open; tucked away while painting. */
export function railHtml(host: RailHost): string {
  if (host.painting) {
    return "";
  }
  const ctx: ShellCtx = { readOnly: host.readOnly, caps: [...LIT_CAPS, ...NO_CAPS], selection: "none" };
  const tab = '<button type="button" class="rail-tab" data-act="s:rail:toggle" aria-label="' + (open ? "Hide side rail" : "Show side rail") + '" ' + pressed(open) + ">" + icon(open ? "chevron" : "back") + "</button>";
  if (!open) {
    return '<div class="rail shut">' + tab + "</div>";
  }
  const items = slotItems("rail", ctx).map((item) => {
    const glyph = GLYPH[item.id], act = item.id === "rail:rules" ? "s:rail:rules" : "s:rail:lens:" + item.id.slice(5);
    return '<button type="button" class="rail-btn" data-act="' + act + '" data-rail="' + item.id + '" aria-label="' + esc(item.label) + '" ' + pressed(lens === item.id) + ">" + (glyph === undefined ? "" : icon(glyph)) + "</button>";
  });
  const body = lensBody(host), panel = body === "" ? "" : '<div class="rail-panel" data-lens="' + lens + '" role="group"><h2>' + esc(slotItems("rail", ctx).find((item) => item.id === lens)?.label ?? NO_LENS) + "</h2>" + body + "</div>";
  return panel + '<div class="rail">' + tab + items.join("") + "</div>";
}
/** Rail actions that only change the rail. Returns true when the action was one of them. */
export function railTap(act: string): boolean {
  if (act === "s:rail:toggle") {
    open = !open;
    lens = "";
    return true;
  }
  if (act.startsWith("s:rail:lens:")) {
    const next = "rail:" + act.slice(12);
    lens = lens === next ? "" : next;
    return true;
  }
  if (act === "s:rail:rules") {
    lens = "";
    return true;
  }
  return false;
}
export type LitPick = { readonly level: "stage" | "project"; readonly value: LightingName | null };
/** s:lit:stage:<inherit|day|morning|evening|night> or s:lit:project:<day|morning|evening|night>; null when the action is not a lighting pick. */
export function litPick(act: string): LitPick | null {
  const hit = /^s:lit:(stage|project):(\w+)$/.exec(act);
  if (hit === null) {
    return null;
  }
  const level = hit[1] === "project" ? "project" : "stage", value = hit[2] ?? NO_VALUE;
  if (level === "stage" && value === "inherit") {
    return { level, value: null };
  }
  const lit = LIGHTING_VALUES.find((item) => item === value);
  return lit === undefined ? null : { level, value: lit };
}
const copy = (v: unknown): Obj => (isObj(v) ? structuredClone(v) as Obj : {});
/** The stage doc with this lighting; null (Inherit) deletes stage.lighting, never writes null (r47, CN-033 §2). */
export function withStageLit(stage: Obj, value: LightingName | null): Obj {
  const next = copy(stage);
  if (value === null) {
    delete next["lighting"];
  } else {
    next["lighting"] = value;
  }
  return next;
}
/** project.json with project.settings.lighting set. */
export function withProjectLit(root: Obj, value: LightingName): Obj {
  const next = copy(root), project = isObj(next["project"]) ? next["project"] : {}, settings = isObj(project["settings"]) ? project["settings"] : {};
  settings["lighting"] = value;
  project["settings"] = settings;
  next["project"] = project;
  return next;
}
export type Theme = "device" | "light" | "dark";
const THEMES: readonly Theme[] = ["device", "light", "dark"];
const THEME_KEY = "tileengine/theme";
type Store = { getItem(key: string): string | null; setItem(key: string, value: string): void };
type Root = { setAttribute(name: string, value: string): void; removeAttribute(name: string): void };
const store = (): Store => (globalThis as unknown as { localStorage: Store }).localStorage;
const docRoot = (): Root => (globalThis as unknown as { document: { documentElement: Root } }).document.documentElement;
export function readTheme(): Theme {
  try {
    const got = store().getItem(THEME_KEY);
    return THEMES.find((item) => item === got) ?? LIGHT;
  } catch {
    return "light";
  }
}
/** Light and Dark set data-theme; Device sets data-theme="device" and data-appearance="system", so tokens.css follows prefers-color-scheme. */
export function applyTheme(theme: Theme): void {
  const root = docRoot();
  root.setAttribute("data-theme", theme);
  if (theme === "device") {
    root.setAttribute("data-appearance", "system");
  } else {
    root.removeAttribute("data-appearance");
  }
}
export function setTheme(theme: string): void {
  const next = THEMES.find((item) => item === theme) ?? LIGHT;
  applyTheme(next);
  try {
    store().setItem(THEME_KEY, next);
  } catch {
    applyTheme(next);
  }
}
/** Project Settings (studioShell): Appearance theme, and the Project / House Settings home (project default lighting; M1-3e adds effectTier here). */
export function settingsPage(files: Obj): string {
  const theme = readTheme(), lit = projectLit(files) ?? DAY;
  const themes = ([["device", "Device"], ["light", "Light"], ["dark", "Dark"]] as const).map(([id, label]) => pick("m:theme:" + id, label, theme === id, false));
  const body = '<div class="body"><p class="sub">Appearance</p><p class="sub">Theme</p><div class="chips">' + themes.join("") + '</div><p class="sub">Project / House Settings</p>' + '<p>Project default lighting: ' + nameOf(lit) + '</p>' + '<p class="sub">Change the project default lighting in the Lighting lens of the side rail.</p><div class="settings-slot" data-slot="effect-tier"></div></div>';
  return '<div class="scrim studio-scrim" data-sheet="settings">' + studioShell("settings", "m:close", "Project Settings", body) + "</div>";
}
