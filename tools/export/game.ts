import { FILES } from "../play-stage/game.ts";
import { zipStore } from "./zip.ts";
export const KEEP_OUT = ["notes/", "sprite-recipes/", "recipes/"];
export const shipped = (path: string): boolean => path.endsWith(".json") && !path.split("/").includes(".deleted") && !KEEP_OUT.some((pre) => path.startsWith(pre));
export const filesModule = (text: Readonly<Record<string, string>>): string => `export default {\n${Object.entries(text).filter(([path]) => shipped(path)).sort(([a], [b]) => (a < b ? -1 : 1)).map(([path, body]) => `${JSON.stringify(path)}: ${body}`).join(",\n")}\n};\n`;
export function markPage(html: string): string {
  if (!html.includes(`<canvas id="board">`)) throw new Error("Can't build: index.html");
  return html.replace(`<canvas id="board">`, `<canvas id="board" data-game="${FILES}">`);
}
const sha256 = async (data: Uint8Array): Promise<string> => [...new Uint8Array(await crypto.subtle.digest("SHA-256", data.slice()))].map((b) => b.toString(16).padStart(2, "0")).join("");
function hasRecipeObject(text: Readonly<Record<string, string>>): boolean {
  for (const [path, body] of Object.entries(text)) {
    if (!shipped(path) || !path.startsWith("maps/")) continue;
    let parsed: unknown;
    try { parsed = JSON.parse(body); } catch { continue; }
    if (typeof parsed !== "object" || parsed === null || !Array.isArray((parsed as Record<string, unknown>)["objects"])) continue;
    const objs = (parsed as Record<string, unknown>)["objects"] as unknown[];
    if (objs.some((o) => typeof o === "object" && o !== null && Object.hasOwn(o, "recipe") && (o as Record<string, unknown>)["recipe"] !== undefined)) return true;
  }
  return false;
}
export async function gameZip(play: Readonly<Record<string, string>>, text: Readonly<Record<string, string>>, assets: Readonly<Record<string, Uint8Array>>): Promise<Uint8Array> {
  if (hasRecipeObject(text)) {
    throw new Error("Can't build: recipeExportDeferred");
  }
  const raw = play["build.json"];
  if (raw === undefined) throw new Error("Can't build: build.json");
  const commit = /\n {2}"commit": "([0-9a-f]{40})",\n/.exec(raw)?.[1];
  const node = /\n {2}"node": "([^"\\]*)",\n/.exec(raw)?.[1];
  if (commit === undefined || node === undefined) throw new Error("Can't build: build.json");
  const enc = new TextEncoder();
  const files = new Map<string, Uint8Array>();
  for (const [name, body] of Object.entries(play)) if (name !== "build.json") files.set(name, enc.encode(name === "index.html" ? markPage(body) : body));
  files.set(FILES, enc.encode(filesModule(text)));
  for (const [name, bytes] of Object.entries(assets)) if (!name.split("/").includes(".deleted")) files.set(`project/assets/${name}`, bytes);
  const sorted = [...files.entries()].sort(([a], [b]) => (a < b ? -1 : 1));
  const sums: Record<string, string> = {};
  for (const [name, data] of sorted) sums[name] = await sha256(data);
  const build = `${JSON.stringify({ commit, node, entry: "index.html", files: sums }, null, 2)}\n`;
  const entries = sorted.map(([name, data]) => ({ name, data }));
  entries.push({ name: "build.json", data: enc.encode(build) });
  return zipStore(entries);
}
