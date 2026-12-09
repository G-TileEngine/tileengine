import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const SCRIPT = join(process.cwd(), "scripts/step-size.sh");
const git = (cwd: string, ...args: string[]): string => spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", ...args], { cwd, encoding: "utf8" }).stdout.trim();
const lines = (n: number, tag: string): string => Array.from({ length: n }, (_, i) => `${tag} ${i}\n`).join("");
const size = (cwd: string, base?: string): { status: number | null; out: string } => {
  const r = spawnSync("sh", base === undefined ? [SCRIPT] : [SCRIPT, base], { cwd, encoding: "utf8" });
  return { status: r.status, out: (r.stdout + r.stderr).trim() };
};

test("step size: numstat against the base, PNGs (tracked or new), handback/ and the lockfile count 0, untracked files count, and the 150/400/500 verdicts", () => {
  const repo = mkdtempSync(join(tmpdir(), "size-"));
  try {
    git(repo, "init", "-q", "-b", "trunk");
    writeFileSync(join(repo, "a.txt"), lines(10, "old"));
    writeFileSync(join(repo, "q.png"), Buffer.from([137, 80, 78, 71, 0, 1]));
    git(repo, "add", ".");
    git(repo, "commit", "-q", "-m", "base");
    const base = git(repo, "rev-parse", "HEAD");
    writeFileSync(join(repo, "a.txt"), lines(5, "old") + lines(100, "new"));
    mkdirSync(join(repo, "handback"));
    writeFileSync(join(repo, "handback/h.md"), lines(900, "h"));
    writeFileSync(join(repo, "package-lock.json"), lines(900, "k"));
    writeFileSync(join(repo, "p.png"), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13]));
    writeFileSync(join(repo, "q.png"), Buffer.from([137, 80, 78, 71, 0, 2, 0, 3]));
    assert.deepEqual(size(repo, base), { status: 0, out: `step-size: 105 changed lines (+100 -5) against ${base.slice(0, 8)}: under 150: below the normal band` });
    writeFileSync(join(repo, "b.txt"), lines(100, "b"));
    assert.match(size(repo, base).out, /: 205 changed lines \(\+200 -5\) .*: 150-400: normal$/);
    writeFileSync(join(repo, "b.txt"), lines(300, "b"));
    assert.match(size(repo, base).out, /: 405 changed lines .*: 400-500: needs a written reason in Decisions$/);
    writeFileSync(join(repo, "b.txt"), lines(396, "b"));
    assert.deepEqual(size(repo, base).status, 1);
    assert.match(size(repo, base).out, /: 501 changed lines .*: over 500: rejected \(split the step\)$/);
    assert.deepEqual(size(repo), { status: 2, out: "step-size: no origin/main or main to measure from; give a base" });
  } finally {
    rmSync(repo, { recursive: true, force: true });
  }
});
