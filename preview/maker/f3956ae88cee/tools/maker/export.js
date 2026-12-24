import { prefix } from "../../src/editor/project/home.js";
import { emptyBoard, playLine, poolLines, stageNames, testGate } from "../../src/editor/project/test-gate.js";
import { readProject } from "../../src/project/load/index.js";
import { recipeArtRows } from "../../src/editor/stage/recipe-art.js";
import { gameZip } from "../export/game.js";
import { openProject } from "../play-stage/project.js";
import { assetRows } from "./asset-check.js";
import { parseProject } from "./project-files.js";
import { readTree,                 } from "./store.js";
const isObj = (v         )                               => typeof v === "object" && v !== null && !Array.isArray(v);
export function isTree(doc         )                                                                                                              {
  if (!isObj(doc) || typeof doc["commit"] !== "string" || typeof doc["node"] !== "string" || !isObj(doc["files"])) return false;
  return Object.values(doc["files"]).every((item) => typeof item === "string");
}
export function playBase(url        )         {
  const at = url.indexOf("/maker/");
  if (at < 0) throw new Error("Can't build: /maker/");
  const rest = url.slice(at + "/maker/".length);
  const slash = rest.indexOf("/");
  if (slash < 0) throw new Error("Can't build: /maker/");
  return `${url.slice(0, at)}/play-stage/${rest.slice(0, slash)}/`;
}
/** Build game reads the release play tree (play-game/<stamp>/), which ships no recipe interpreter. */
export function gameBase(url        )         {
  return playBase(url).replace("/play-stage/", "/play-game/");
}
export async function buildGame(store            , id        , get                                   )                                                                                                                         {
  const text = await readTree(store, prefix(id));
  const parsed = parseProject(text);
  if (!parsed.ok) return { ok: false, lines: [parsed.message] };
  const load = readProject(parsed.files);
  const rows = await assetRows(store, prefix(id), parsed.files);
  const gate = testGate([...load.report, ...rows, ...recipeArtRows(parsed.files)], load.readOnly, stageNames(load), poolLines(load));
  if (!gate.allowed) return { ok: false, lines: gate.lines };
  const opened = openProject(parsed.files);
  if (opened.docs === null) return { ok: false, lines: [playLine(opened.error)] };
  if (emptyBoard(opened.docs)) return { ok: false, lines: ["Place a unit on this stage to test it."] };
  const assets                             = {};
  for (const name of await store.list(`${prefix(id)}assets/`)) {
    if (name === ".deleted") continue;
    const blob = await store.readBlob(`${prefix(id)}assets/${name}`);
    if (blob === null) throw new Error(`Can't build: assets/${name}`);
    assets[name] = new Uint8Array(await blob.arrayBuffer());
  }
  const raw = await get("build.json");
  const tree = parseProject({ "build.json": raw });
  if (!tree.ok || !isTree(tree.files["build.json"])) throw new Error("Can't build: build.json");
  const doc = tree.files["build.json"];
  const play                         = { "build.json": raw };
  for (const name of Object.keys(doc.files)) play[name] = await get(name);
  return { ok: true, bytes: await gameZip(play, text, assets) };
}
