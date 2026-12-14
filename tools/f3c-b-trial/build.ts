import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build as play, refuse, ROOT, sha, toJs } from "../play-stage/build.ts";
/** F3c-b2 phone trial build (gh-pages subpath f3c-b/, published by CoS only with the CEO's typed OK; the merge waits on its tables): Test's page as a dev build (the driver and camera reachable), plus trial.js and the F3c-T table it reads, loaded before the page. trial.json names their sums beside play's build.json. */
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
  const html = readFileSync(join(out, "index.html"), "utf8").replace('<script type="module"', `${TAG}\n<script type="module"`);
  writeFileSync(join(out, "index.html"), html);
  const body = `${JSON.stringify({ commit, page: "tools/play-stage (dev build)", files: { ...sums, "index.html": sha(html) } }, null, 2)}\n`;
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
