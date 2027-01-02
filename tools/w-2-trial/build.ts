import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build as play, refuse, ROOT, sha, toJs } from "../play-stage/build.ts";
import { filesModule, markPage } from "../export/game.ts";
import { FILES } from "../play-stage/game.ts";

/** W-2t phone trial build (gh-pages subpath w-2/, published by CoS only with the CEO's typed OK): dev build of tools/play-stage, trial.js loaded before page.js, referencing tests/fixtures/w-2/walk-map.json and tests/fixtures/w-1a/synthetic-clips.json (PPL-R14). */
export const WALK_MAP = "tests/fixtures/w-2/walk-map.json", SYNTHETIC_CLIPS = "tests/fixtures/w-1a/synthetic-clips.json";
export const TRIAL = ["tools/w-2-trial/trial.ts", "tools/w-2-trial/model.ts", "tools/f3c-b-trial/gate.ts", "tools/f3c-trial/table.ts"] as const;
export const TAG = '<script type="module" src="./tools/w-2-trial/trial.js"></script>';

function compile(out: string, root: string, sums: Record<string, string>): void {
  const queue: string[] = [...TRIAL], seen = new Set<string>();
  while (queue.length > 0) {
    const rel = queue.shift();
    if (rel === undefined || seen.has(rel)) continue;
    seen.add(rel);
    const name = rel.endsWith(".json") ? `${rel}.js` : rel.replace(/\.ts$/, ".js"), dest = join(out, name);
    if (!TRIAL.includes(rel as (typeof TRIAL)[number]) && existsSync(dest)) continue;
    const raw = readFileSync(join(root, rel), "utf8");
    const js = rel.endsWith(".json") ? `export default ${raw.trim()};\n` : toJs(rel, raw, (dep) => queue.push(dep));
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, js);
    sums[name] = sha(js);
  }
}

export function build(out: string, commit: string, root: string = ROOT): string {
  play(out, commit, root, true);
  const sums: Record<string, string> = {}, walkRaw = readFileSync(join(root, WALK_MAP), "utf8"), clipsRaw = readFileSync(join(root, SYNTHETIC_CLIPS), "utf8");
  compile(out, root, sums);
  const files = filesModule({ "walk-map.json": walkRaw, "synthetic-clips.json": clipsRaw });
  mkdirSync(dirname(join(out, FILES)), { recursive: true });
  writeFileSync(join(out, FILES), files);
  sums[FILES] = sha(files);
  const html = markPage(readFileSync(join(out, "index.html"), "utf8")).replace('<script type="module"', `${TAG}\n<script type="module"`);
  writeFileSync(join(out, "index.html"), html);
  const body = `${JSON.stringify({ commit, page: "tools/play-stage (dev build)", fixtures: { walkMap: WALK_MAP, walkMapSha: sha(walkRaw), syntheticClips: SYNTHETIC_CLIPS, syntheticClipsSha: sha(clipsRaw) }, files: { ...sums, "index.html": sha(html) } }, null, 2)}\n`;
  writeFileSync(join(out, "trial.json"), body);
  return body;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2], asked = process.argv[3], git = (...args: string[]): string => String(execFileSync("git", args, { encoding: "utf8", cwd: ROOT })), head = git("rev-parse", "HEAD").trim();
  const why = out === undefined ? "usage: node tools/w-2-trial/build.ts <out folder> [commit, which must be HEAD]" : refuse(head, asked, git("status", "--porcelain", "--untracked-files=no"));
  if (why !== null || out === undefined) {
    console.error(why);
    process.exit(1);
  }
  console.log(build(out, asked ?? head));
}
