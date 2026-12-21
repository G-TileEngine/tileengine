import type { ReportRow } from "./types.ts";

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
/** r47 (CN-033): the four stored lighting values. */
export const LIGHTING_VALUES = ["day", "morning", "evening", "night"] as const;
export type LightingName = (typeof LIGHTING_VALUES)[number];
/** Law 12: absent lighting at every level reads as "day", today's sunny look. */
export const LIGHTING_FALLBACK: LightingName = "day";
const isLighting = (v: unknown): v is LightingName => typeof v === "string" && (LIGHTING_VALUES as readonly string[]).includes(v);
/** One level of the chain: the value if valid, null if absent or invalid. null, an unknown string or a wrong type warns lightingInvalid, and the stored value is never rewritten (Law 10). */
function level(doc: Obj, path: string, rows: ReportRow[]): LightingName | null {
  if (!Object.hasOwn(doc, "lighting")) return null;
  const v = doc["lighting"];
  if (isLighting(v)) return v;
  rows.push({ code: "lightingInvalid", severity: "warning", path, detail: String(v) });
  return null;
}
/** A stage stored away from its id path is reported under stages/<id>.json. */
const stagePath = (id: string): string => `stages/${id}.json`;
const settingsOf = (manifest: unknown): Obj => {
  const root = isObj(manifest) ? manifest : {}, project = isObj(root["project"]) ? root["project"] : {};
  return isObj(project["settings"]) ? project["settings"] : {};
};
/** r47 warnings: project.settings.lighting and each stage's lighting, when present and not one of day, morning, evening, night. */
export function lightingRows(manifest: Obj, stages: Readonly<Record<string, Obj>>, stageAt: Readonly<Record<string, string>>): ReportRow[] {
  const rows: ReportRow[] = [];
  level(settingsOf(manifest), "project.json#/project/settings/lighting", rows);
  for (const [id, stage] of Object.entries(stages)) level(stage, `${stageAt[id] ?? stagePath(id)}#/lighting`, rows);
  return rows;
}
/** The lighting a stage plays with: stage.lighting (if set and valid), else project.settings.lighting (if set and valid), else "day". Reads only; never writes. */
export function lightingOf(manifest: unknown, stage: unknown): LightingName {
  const none: ReportRow[] = [], own = isObj(stage) ? level(stage, "", none) : null;
  return own ?? level(settingsOf(manifest), "", none) ?? LIGHTING_FALLBACK;
}
