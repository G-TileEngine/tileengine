import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const [CLI, TMP, ZERO, w] = ["tools/checks/qa-verify.ts", "/tmp", 0, writeFileSync] as const;
const runCli = (args: readonly string[]): { status: number | null; out: string } => {
  const r = spawnSync(process.execPath, [CLI, ...args], { encoding: "utf8" });
  return { status: r.status, out: `${r.stdout}${r.stderr}` };
};
const git = (cwd: string, args: readonly string[]): string => {
  const r = spawnSync("git", [...args], { cwd, encoding: "utf8" });
  assert.equal(r.status, ZERO, r.stderr);
  return r.stdout.trim();
};
const withTmp = (prefix: string, fn: (tmp: string) => void): void => {
  const tmp = mkdtempSync(join(process.env["TMPDIR"] ?? TMP, prefix));
  try { fn(tmp); } finally { rmSync(tmp, { recursive: true, force: true }); }
};
const mkRepo = (dir: string): void => {
  mkdirSync(dir, { recursive: true });
  for (const a of [["init", "-q"], ["config", "user.name", "B"], ["config", "user.email", "b@users.noreply.github.com"]]) git(dir, a);
};
const commit = (dir: string, msg: string): string => {
  git(dir, ["add", "."]);
  git(dir, ["commit", "-q", "-m", msg]);
  return git(dir, ["rev-parse", "HEAD"]);
};
const guideRow = (p: string, b: string): string => `## Files\n| Path | Blob |\n| --- | --- |\n| \`${p}\` | \`${b}\` |\n`;

test("qa-verify publish & pr: positive and negative cases", () => withTmp("qa-c-", (tmp) => {
  const [repo, served, prRepo] = [join(tmp, "repo"), join(tmp, "served"), join(tmp, "pr")];
  mkRepo(repo);
  for (const d of [join(repo, "f3c-b"), served]) mkdirSync(d, { recursive: true });
  w(join(repo, "a.txt"), "v1\n");
  commit(repo, "base");
  const [html, sha] = ["<h1>ok</h1>\n", "e4f924726556db16452a039208dcd1b684123a6b"];
  const hSha = createHash("sha256").update(html).digest("hex");
  for (const d of [join(repo, "f3c-b"), served]) {
    w(join(d, "index.html"), html);
    w(join(d, "build.json"), JSON.stringify({ commit: sha, files: { "index.html": "0000000" } }));
    w(join(d, "trial.json"), JSON.stringify({ commit: sha, files: { "index.html": hSha } }));
  }
  commit(repo, "pub");
  const pub = ["publish", "--commit", "e4f92472", "--folder", "f3c-b", "--served", served, "--pages-ref", "HEAD", "--cwd", repo];
  assert.equal(runCli([...pub, "--count", "3"]).status, ZERO);
  assert.match(runCli([...pub, "--count", "4"]).out, /file count 3 != expected 4/);
  w(join(served, "index.html"), "<h1>bad</h1>\n");
  assert.match(runCli([...pub, "--count", "3"]).out, /sha256 mismatch for index\.html/);
  w(join(served, "index.html"), html);
  w(join(repo, "a.txt"), "v2\n");
  commit(repo, "code");
  assert.match(runCli([...pub, "--count", "3"]).out, /commit touched outside f3c-b\/: a\.txt/);
  mkRepo(prRepo);
  w(join(prRepo, "a.txt"), "v1\n");
  const prBase = commit(prRepo, "base");
  w(join(prRepo, "a.txt"), "v2\n");
  const prHead = commit(prRepo, "code");
  const [prTree, blob, guide, outDoc] = [git(prRepo, ["rev-parse", "HEAD^{tree}"]), git(prRepo, ["rev-parse", "HEAD:a.txt"]), join(tmp, "g.md"), join(tmp, "out.md")];
  mkdirSync(join(prRepo, "handback/step-demo/r1"), { recursive: true });
  w(join(prRepo, "handback/step-demo/r1/HANDBACK.md"), `Head commit: ${prHead}\nTree: ${prTree}\n`);
  commit(prRepo, "hb");
  w(guide, guideRow("a.txt", blob));
  assert.equal(runCli(["pr", "--branch", "HEAD", "--base", prBase, "--guide", guide, "--out", outDoc, "--skip-green", "--cwd", prRepo]).status, ZERO);
  assert.match(readFileSync(outDoc, "utf8"), /Verdict: PASS/);
  w(guide, guideRow("a.txt", "deadbeef1234"));
  assert.match(runCli(["pr", "--branch", "HEAD", "--base", prBase, "--guide", guide, "--skip-green", "--cwd", prRepo]).out, /blob mismatch for a\.txt/);
  w(guide, guideRow("a.txt", blob));
  w(join(prRepo, "extra.txt"), "x\n");
  w(join(prRepo, "handback/step-demo/r1/HANDBACK.md"), `Head commit: ${prHead}\nPath: ${["", "workspace", "leak"].join("/")}\n`);
  commit(prRepo, "bad");
  const bad = runCli(["pr", "--branch", "HEAD", "--base", prBase, "--guide", guide, "--skip-green", "--cwd", prRepo]);
  assert.match(bad.out, /changed file outside Files table: extra\.txt/);
  assert.match(bad.out, /pr: box-paths:/);
}));

test("qa-verify phone & bad inputs: setup mistakes, gate fail, usage, zero stack traces", () => withTmp("qa-p-", (tmp) => {
  const [exp, inp, badJson, emptyJson] = [join(tmp, "e.json"), join(tmp, "i.txt"), join(tmp, "b.json"), join(tmp, "z.json")];
  w(exp, JSON.stringify({ sets: [{ name: "gs-120", browser: "Android WebView", expectedHz: 120, maxP95: 8.3, maxDropPct: 1 }] }));
  const mk = (phone: string, url: string, br: string, hz: number, p95: number): string => `Set: gs-120\n${phone}URL: ${url}\nF3c-b2 r7 · Android 14 · ${br} · cap off\npanel 8.3 ms (${hz} Hz, idle)\nstill 600 | frame p50 2.0 p95 ${p95} max 4.0 | dropped 0/600 0.0% | PASS\n`;
  w(inp, mk("Phone: Red Magic 9 Pro\n", "/f3c-b/", "Android WebView (wv)", 120, 2.2));
  assert.equal(runCli(["phone", "--in", inp, "--expect", exp]).status, ZERO);
  w(inp, mk("Phone: Red Magic 9 Pro\n", "/f3c-b/", "Chrome", 120, 2.2));
  assert.match(runCli(["phone", "--in", inp, "--expect", exp]).out, /phone: setup: gs-120: browser/);
  w(inp, mk("Phone: Red Magic 9 Pro\n", "/f3c-b/", "Android WebView (wv)", 60, 2.2));
  assert.match(runCli(["phone", "--in", inp, "--expect", exp]).out, /panel 60 Hz != expected 120 Hz/);
  w(inp, mk("", "/f3c-b/?cap=60&hold=1", "Android WebView (wv)", 120, 2.2));
  const multi = runCli(["phone", "--in", inp, "--expect", exp]);
  for (const re of [/table from \?hold=1/, /missing phone\/device name/, /URL has \?cap=60/]) assert.match(multi.out, re);
  w(inp, mk("Phone: Red Magic 9 Pro\n", "/f3c-b/", "Android WebView (wv)", 120, 9.4));
  assert.match(runCli(["phone", "--in", inp, "--expect", exp]).out, /phone: gate: gs-120 still: frame p95 9\.4 > 8\.3/);
  assert.equal(runCli(["unknown"]).status, 2);
  w(badJson, "{nope");
  w(emptyJson, "{}");
  for (const args of [["phone", "--in", join(tmp, "x.txt"), "--expect", emptyJson], ["phone", "--in", inp, "--expect", badJson], ["phone", "--in", inp, "--expect", emptyJson], ["publish", "--commit", "e4f92472", "--folder", "f3c-b", "--count", "1", "--served", join(tmp, "x"), "--pages-ref", "no-ref"], ["pr", "--branch", "no-ref", "--base", "HEAD", "--guide", join(tmp, "x.md"), "--skip-green"]]) {
    const r = runCli(args);
    assert.equal(r.status, 1, r.out);
    assert.doesNotMatch(r.out, /at \w+ \(/);
  }
}));
