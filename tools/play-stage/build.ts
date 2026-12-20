import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import { debugGlobal, DEV_ONLY, releaseHook } from "../export/debug-globals.ts";
export const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
export const ENTRY = "tools/play-stage/page.ts", PAGE = "tools/play-stage/index.html", SCRIPT = ['src="./page.ts"', 'src="./tools/play-stage/page.js"'] as const;
export const toHtml = (html: string): string => html.replace(SCRIPT[0], SCRIPT[1]).replace("</title>", '</title><link rel="icon" href="data:,">');
export const sha = (text: string | Uint8Array): string => createHash("sha256").update(text).digest("hex");
export const strip = (src: string): string => stripTypeScriptTypes(src, { mode: "strip" });
export const ours = (text: string): boolean => { const keys = [...text.matchAll(/\n {2}"([^"\\]+)":/g)].map((m) => m[1] ?? ""); return keys.join() === "commit,node,entry,files" && /\n {2}"commit": "[0-9a-f]{40}",\n/.test(text) && /\n {2}"node": "[^"\\]*",\n/.test(text) && /\n {2}"entry": "index.html",\n/.test(text) && /\n {2}"files": \{/.test(text); };
export const onlyBuild = (out: string, text: string): boolean => { const files = new Set([...text.matchAll(/\n {4}"([^"\\]+)":/g)].map((m) => m[1] ?? "")); return readdirSync(out, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).every((e) => { const name = relative(out, join(e.parentPath, e.name)).replaceAll("\\", "/"); return name === "build.json" || files.has(name); }); };
const RENAME = /(from\s+|import\s+)"(\.[^"]*)"/g;
export function toJs(rel: string, src: string, dep: (rel: string) => void): string {
  const out = strip(src).replace(RENAME, (all, pre: string, spec: string) => { const json = spec.endsWith(".json"), next = json ? `${spec}.js` : spec.replace(/\.ts$/, ".js"), base = posix.normalize(posix.join(posix.dirname(rel), spec)), file = json ? base : base.replace(/\.js$/, ".ts"); dep(json || file.endsWith(".ts") ? file : `${file}.ts`); return `${pre}"${next}"`; }).replace(/\s+with\s*\{\s*type:\s*"json"\s*\}/g, "");
  const bad = /(?:from\s+|import\s+)"([^."][^"]*)"/.exec(out); if (bad !== null) throw new Error(`build: non-relative import ${bad[1] ?? ""} in ${rel}`); return out;
}
export const refuse = (head: string, asked: string | undefined, dirty: string): string | null => dirty !== "" ? "build: the checkout has uncommitted changes; build.json must name a real commit" : asked !== undefined && asked !== head ? `build: ${asked} is not the checked-out commit ${head}; check it out first` : null;
export { DEV_ONLY };
export function release(src: string, rel = ""): string {
  return src.split("\n").filter((line, i) => {
    if (debugGlobal(line) && !releaseHook(rel, line)) {
      throw new Error(`release: ${rel}:${i + 1} untagged debug global (tag the line ${DEV_ONLY} or name that exact line in RELEASE_HOOKS)`);
    }
    const cut = line.trimEnd(), code = cut.endsWith(DEV_ONLY) ? cut.slice(0, -DEV_ONLY.length).trimEnd() : null;
    if (code !== null) { if (code !== 'import { DEV } from "./dev.ts";' && !/^if \(DEV\)/.test(code)) throw new Error(`release: ${rel} dev-only line must be an if (DEV) statement`); return false; }
    if (/(^|[^A-Za-z0-9_])DEV([^A-Za-z0-9_]|$)/.test(line)) throw new Error(`release: ${rel} DEV is used outside a dev-only line`);
    return true;
  }).join("\n");
}
export const FROZEN = ["tools/play-stage/placed-source.ts", "tools/play-stage/placed-frozen.ts"] as const;
/** `game`: the release tree for exported games, where placed-source.ts is read from placed-frozen.ts (no recipe interpreter). */
export function build(out: string, commit: string, root: string = ROOT, dev = false, game = false): string {
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error("build: commit must be a full 40-character sha");
  const bj = join(out, "build.json"), prior = existsSync(out) && readdirSync(out).length > 0, text = prior && existsSync(bj) ? readFileSync(bj, "utf8") : "";
  if (prior && (text === "" || !ours(text) || !onlyBuild(out, text))) throw new Error(text === "" ? `build: ${out} is not empty; give an empty folder` : `build: ${out}/build.json is not one this builder wrote (commit, node, entry, files) or the folder holds other files; give an empty folder`);
  const bag = new Map<string, string>(), seen = new Set<string>();
  const walk = (rel: string): void => { if (seen.has(rel)) return; seen.add(rel); if (rel.includes("editor")) throw new Error(`build: ${rel}`); const raw = readFileSync(join(root, game && rel === FROZEN[0] ? FROZEN[1] : rel), "utf8"); if (rel.endsWith(".json")) bag.set(`${rel}.js`, `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}`); else bag.set(rel.replace(/\.ts$/, ".js"), toJs(rel, dev ? raw : release(raw, rel), walk)); };
  walk(ENTRY); bag.set("index.html", toHtml(readFileSync(join(root, PAGE), "utf8")));
  const files = Object.fromEntries([...bag].sort(([a], [b]) => (a < b ? -1 : 1))), sums = Object.fromEntries(Object.keys(files).map((k) => [k, sha(files[k] ?? "")]));
  const body = `${JSON.stringify({ commit, node: process.versions.node, entry: "index.html", files: sums }, null, 2)}\n`;
  if (existsSync(out)) rmSync(out, { recursive: true });
  mkdirSync(out, { recursive: true });
  for (const [name, src] of Object.entries(files)) { const dest = join(out, name); mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, src); }
  writeFileSync(bj, body); return body;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2], asked = process.argv[3];
  if (out === undefined) { console.error("usage: node tools/play-stage/build.ts <out folder> [commit, which must be HEAD]"); process.exit(1); }
  const head = String(execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8", cwd: ROOT })).trim(), dirty = String(execFileSync("git", ["status", "--porcelain", "--untracked-files=no"], { encoding: "utf8", cwd: ROOT })), why = refuse(head, asked, dirty);
  if (why !== null) { console.error(why); process.exit(1); }
  build(out, asked ?? head);
}
