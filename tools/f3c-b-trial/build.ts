import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build as play, refuse, ROOT, sha, toJs } from "../play-stage/build.ts";
import { filesModule, markPage } from "../export/game.ts";
import { FILES, PROJECT } from "../play-stage/game.ts";
/** F3c-b2 phone trial build (gh-pages subpath f3c-b/, published by CoS only with the CEO's typed OK; the merge waits on its tables): Test's page as a dev build (the driver and camera reachable), plus trial.js and the F3c-T table it reads, loaded before the page. trial.json names their sums beside play's build.json. */
/** F4b1 r2 (QA served check, 16 Dec): the page opens the demo project Test opens, with its pictures, through the exported game's route (data-game, project/files.js, project/assets/). The bundled fixture has no assets, so its objects and their shadows are not drawn. */
export const DEMO = "data/templates/demo.tileproj";
function demo(out: string, root: string, sums: Record<string, string>): void {
  const dir = join(root, DEMO), pics = join(out, PROJECT, "assets");
  const files = filesModule(Object.fromEntries(readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".json")).map((rel) => [rel.replaceAll("\\", "/"), readFileSync(join(dir, rel), "utf8")])));
  mkdirSync(pics, { recursive: true });
  writeFileSync(join(out, FILES), files);
  sums[FILES] = sha(files);
  for (const name of readdirSync(join(dir, "assets")).sort()) {
    copyFileSync(join(dir, "assets", name), join(pics, name));
    sums[`${PROJECT}assets/${name}`] = sha(readFileSync(join(pics, name)));
  }
}
export const TRIAL = ["tools/f3c-b-trial/trial.ts", "tools/f3c-b-trial/gate.ts", "tools/f3c-trial/table.ts"] as const, TAG = '<script type="module" src="./tools/f3c-b-trial/trial.js"></script>';
export function build(out: string, commit: string, root: string = ROOT): string {
  play(out, commit, root, true);
  const sums: Record<string, string> = {};
  for (const rel of TRIAL) {
    const js = toJs(rel, readFileSync(join(root, rel), "utf8"), () => undefined), name = rel.replace(/\.ts$/, ".js");
    mkdirSync(dirname(join(out, name)), { recursive: true });
    writeFileSync(join(out, name), js);
    sums[name] = sha(js);
  }
  demo(out, root, sums);
  const html = markPage(readFileSync(join(out, "index.html"), "utf8")).replace('<script type="module"', `${TAG}\n<script type="module"`);
  writeFileSync(join(out, "index.html"), html);
  const body = `${JSON.stringify({ commit, page: "tools/play-stage (dev build)", project: DEMO, files: { ...sums, "index.html": sha(html) } }, null, 2)}\n`;
  writeFileSync(join(out, "trial.json"), body);
  return body;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2], asked = process.argv[3], git = (...args: string[]): string => String(execFileSync("git", args, { encoding: "utf8", cwd: ROOT })), head = git("rev-parse", "HEAD").trim();
  const why = out === undefined ? "usage: node tools/f3c-b-trial/build.ts <out folder> [commit, which must be HEAD]" : refuse(head, asked, git("status", "--porcelain", "--untracked-files=no"));
  if (why !== null || out === undefined) {
    console.error(why);
    process.exit(1);
  }
  console.log(build(out, asked ?? head));
}
