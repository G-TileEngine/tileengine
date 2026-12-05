import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { refuse, release, ROOT, sha, toJs } from "../play-stage/build.ts";
/** The page's only HTML: a full-screen board, the readout, and the Copy button the table turns on. */
export const HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>F3c-T trial</title><link rel="icon" href="data:,"><style>html,body{margin:0;background:#0d1220}#board{display:block;width:100vw;height:100vh;height:100dvh;image-rendering:pixelated;touch-action:none}#read{position:fixed;top:0;left:0;right:0;margin:0;padding:4px 8px;background:rgba(8,10,16,.78);color:#f4efe2;font:12px/1.3 monospace;white-space:pre-wrap;z-index:5}#copy{position:fixed;bottom:12px;right:12px;min-height:44px;z-index:6}</style></head><body><canvas id="board"></canvas><pre id="read">F3c-T trial: loading</pre><button id="copy" type="button" hidden>Copy table</button><script type="module" src="./tools/f3c-trial/page.js"></script></body></html>\n`;
/** Static build of the trial page for a phone (a gh-pages subpath, published by CoS only with the CEO's OK): TS stripped, JSON inlined as .json.js, the template's pack PNGs copied byte for byte. */
export const ENTRY = "tools/f3c-trial/page.ts", ASSETS = "data/templates/demo.tileproj/assets", BAD = /tools\/maker|catalogue\.json/;
export function build(out: string, commit: string, root: string = ROOT): string {
  const why = !/^[0-9a-f]{40}$/.test(commit) ? "build: commit must be a full 40-character sha" : existsSync(out) && readdirSync(out).length > 0 ? "build: not empty" : "";
  if (why !== "") {
    throw new Error(why);
  }
  const bag = new Map<string, string | Buffer>(), seen = new Set<string>();
  const walk = (rel: string): void => {
    if (BAD.test(rel)) {
      throw new Error(`build: ${rel}`);
    }
    seen.add(rel);
    const raw = readFileSync(join(root, rel), "utf8");
    bag.set(rel.endsWith(".json") ? `${rel}.js` : rel.replace(/\.ts$/, ".js"), rel.endsWith(".json") ? `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}` : toJs(rel, release(raw, rel), (dep) => (seen.has(dep) ? undefined : walk(dep))));
  };
  walk(ENTRY);
  bag.set("index.html", HTML);
  for (const name of readdirSync(join(root, ASSETS)).filter((n) => n.endsWith(".png"))) bag.set(`${ASSETS}/${name}`, readFileSync(join(root, ASSETS, name)));
  const files = [...bag].sort(([a], [b]) => (a < b ? -1 : 1)), body = `${JSON.stringify({ commit, node: process.versions.node, entry: "index.html", files: Object.fromEntries(files.map(([k, v]) => [k, sha(v)])) }, null, 2)}\n`;
  for (const [name, data] of files) {
    mkdirSync(dirname(join(out, name)), { recursive: true });
    writeFileSync(join(out, name), data);
  }
  writeFileSync(join(out, "build.json"), body);
  return body;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2], git = (...args: string[]): string => String(execFileSync("git", args, { encoding: "utf8", cwd: ROOT })), why = out === undefined ? "usage: node tools/f3c-trial/build.ts <out folder> [commit, which must be HEAD]" : refuse(git("rev-parse", "HEAD").trim(), process.argv[3], git("status", "--porcelain", "--untracked-files=no"));
  console.error(why ?? build(out ?? "", process.argv[3] ?? git("rev-parse", "HEAD").trim()));
  process.exitCode = why === null ? 0 : 1;
}
