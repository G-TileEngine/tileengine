# Step Checks r3: Check C core (qa-verify: publish, pr, phone)

- **Step id:** `step-checks-r3` (Checks part `r3`, ChatA only)
- **Branch:** `step/checks-r3-chatA`
- **Hand-back:** `handback/step-checks-r3/r1/HANDBACK.md`
- **Base:** `origin/main` `2373f3401d46f4f9d10e1a1885bc062bb8ea054c` (`FLOOR 1599`)

## Goal

Add Check C core (`tools/checks/qa-verify.ts`), a hand-run read-only QA verifier reusing `tools/checks/box-paths.ts` and `tools/checks/report.ts` without modifying them, plus unit and acceptance tests (`tests/tools/checks-qa-verify.test.ts`) and `tests/FLOOR` bumped to `1601`.

### Subcommands
1. **`publish --commit <sha> --folder <folder> --count <files> --served <url-or-folder> [--pages-ref origin/gh-pages]`**
   - Supports both a local served folder and an HTTP/HTTPS URL (`fetch` with cache-bust query param).
   - Lists files under `--folder` at `--pages-ref`, checks count against `--count`, compares every served file by SHA-256 against `git show <pages-ref>:<path>` (flagging missing or extra local files), verifies the `--pages-ref` commit touched only paths under `--folder`, and checks `build.json` / `trial.json` (when present) name `--commit` and their merged `files` SHA-256 map matches served files (`trial.json` overrides `build.json` for injected `index.html`).
2. **`pr --branch <branch> --base <sha> --guide <guide> [--floor <n>] [--out <doc>] [--skip-green]`**
   - Checks linear history (0 merges), noreply commit author emails, changed files strictly inside the guide's `Files` table plus `handback/<step>/r<N>/`, exact `Files`-table blob SHAs, `HANDBACK.md` claimed head/tree, Check A (`collectHits`) over handback files and branch diff, and clean-worktree `npm ci && npm run green` at or above `FLOOR` (unless `--skip-green` is passed).
   - Writes the markdown gate table and `PASS`/`FAIL` verdict only to `--out <doc>` when provided.
3. **`phone --in <pasted text file> --expect <sets file>`**
   - Parses pasted phone-run table blocks and checks setup mistakes before any gate verdict: `?hold=1` table load, missing phone/device name, wrong browser label for expected set, stuck panel refresh rate (`panel Hz` outside expected Hz), and `?cap=60` URL vs header `cap 60`/`cap off` disagreement.
   - Evaluates frame `p95` (unless `reportOnlyP95: true`) and `dropped` whole-count percentage against set thresholds.

### Error Handling & Exit Codes
- Exit `0` (`qa-verify PASS`), exit `1` (`qa-verify FAIL (<n> reasons)` with tagged `publish:` / `pr:` / `phone:` lines), exit `2` on bad/missing flags or unknown subcommand (`printUsage`).
- Zero uncaught exceptions on missing files, malformed JSON, empty `{}` expect config, or unresolvable git refs. Temp folders live under `TMPDIR` and are removed in `finally`.

## Out of scope / do not touch

- Defer Check C `pixels` mode (`qa-verify.ts pixels`) cleanly to `r3b`.
- Zero edits to `src/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `package.json`, or the 6 permanent pins.

## Decisions (Law 12 named defaults)

All defaults live in `CFG` in `tools/checks/qa-verify.ts`:
- `pagesRef = "origin/gh-pages"`: default published pages ref for `publish`.
- `maxP95 = 8.3`, `maxDropPct = 1`: default phone row gates matching `tools/f3c-b-trial/trial.ts`.
- `hzTol = 3`: panel refresh-rate measurement tolerance in Hz.
- `minSha = 7`: minimum hex prefix length for commit/blob SHA matching.
- `maxBuf = 64 * 1024 * 1024`: bounded child-process stdout buffer (Law 13).
- `tmp = "/tmp"`, `noreply = "noreply"`, `floorPath = "tests/FLOOR"`, `blockPrefix = "block-"`, `empty = ""`, `zero = 0`.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tests/FLOOR` | update | 1 | `f70509d547b9a0303026c640bd344df0ee400c65` |
| `tests/tools/checks-qa-verify.test.ts` | add | 102 | `38618055e8043e45f7436f6ab6fbe81d77783ba0` |
| `tools/checks/qa-verify.ts` | add | 290 | `cc3f2bec9ac0d72276a141048720dc5b9443e3da` |

**Done means:**
- `bash scripts/step-size.sh 2373f3401d46f4f9d10e1a1885bc062bb8ea054c` <= `400` (`394` changed lines, `+393 -1`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0 with no output.
- `TMPDIR=/tmp npm run green` exits 0 (`1601 pass / 0 fail`, `FLOOR 1601`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`).
- `node --test tests/tools/checks-box-paths.test.ts tests/tools/checks-kit-presend.test.ts tests/tools/checks-pixel-proof.test.ts tests/tools/checks-qa-verify.test.ts` passes `19/19`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live `qa-verify publish` on `6330eb6b:f3c-b/` (`--count 146`, `--commit e4f92472`) and `qa-verify pr` on `origin/step/step-f3c-b2t-r7-chatA` (`--base 5ce08b15`, `--guide docs/maker/steps/step-f3c-b2t.md`) both print `qa-verify PASS`.

## Base

- Build on main `2373f3401d46f4f9d10e1a1885bc062bb8ea054c` (`FLOOR 1599`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-checks-r3.md`. Never build on a later main that has other work.
- Branch `step/checks-r3-chatA`. Never push to main.

## Reference diff (EA trial tree `415ad289` on `2373f340`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index bf90791..f70509d 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1599
+1601
diff --git a/tests/tools/checks-qa-verify.test.ts b/tests/tools/checks-qa-verify.test.ts
new file mode 100644
index 0000000..3861805
--- /dev/null
+++ b/tests/tools/checks-qa-verify.test.ts
@@ -0,0 +1,102 @@
+import assert from "node:assert/strict";
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import { join } from "node:path";
+import test from "node:test";
+
+const [CLI, TMP, ZERO, w] = ["tools/checks/qa-verify.ts", "/tmp", 0, writeFileSync] as const;
+const runCli = (args: readonly string[]): { status: number | null; out: string } => {
+  const r = spawnSync(process.execPath, [CLI, ...args], { encoding: "utf8" });
+  return { status: r.status, out: `${r.stdout}${r.stderr}` };
+};
+const git = (cwd: string, args: readonly string[]): string => {
+  const r = spawnSync("git", [...args], { cwd, encoding: "utf8" });
+  assert.equal(r.status, ZERO, r.stderr);
+  return r.stdout.trim();
+};
+const withTmp = (prefix: string, fn: (tmp: string) => void): void => {
+  const tmp = mkdtempSync(join(process.env["TMPDIR"] ?? TMP, prefix));
+  try { fn(tmp); } finally { rmSync(tmp, { recursive: true, force: true }); }
+};
+const mkRepo = (dir: string): void => {
+  mkdirSync(dir, { recursive: true });
+  for (const a of [["init", "-q"], ["config", "user.name", "B"], ["config", "user.email", "b@users.noreply.github.com"]]) git(dir, a);
+};
+const commit = (dir: string, msg: string): string => {
+  git(dir, ["add", "."]);
+  git(dir, ["commit", "-q", "-m", msg]);
+  return git(dir, ["rev-parse", "HEAD"]);
+};
+const guideRow = (p: string, b: string): string => `## Files\n| Path | Blob |\n| --- | --- |\n| \`${p}\` | \`${b}\` |\n`;
+
+test("qa-verify publish & pr: positive and negative cases", () => withTmp("qa-c-", (tmp) => {
+  const [repo, served, prRepo] = [join(tmp, "repo"), join(tmp, "served"), join(tmp, "pr")];
+  mkRepo(repo);
+  for (const d of [join(repo, "f3c-b"), served]) mkdirSync(d, { recursive: true });
+  w(join(repo, "a.txt"), "v1\n");
+  commit(repo, "base");
+  const [html, sha] = ["<h1>ok</h1>\n", "e4f924726556db16452a039208dcd1b684123a6b"];
+  const hSha = createHash("sha256").update(html).digest("hex");
+  for (const d of [join(repo, "f3c-b"), served]) {
+    w(join(d, "index.html"), html);
+    w(join(d, "build.json"), JSON.stringify({ commit: sha, files: { "index.html": "0000000" } }));
+    w(join(d, "trial.json"), JSON.stringify({ commit: sha, files: { "index.html": hSha } }));
+  }
+  commit(repo, "pub");
+  const pub = ["publish", "--commit", "e4f92472", "--folder", "f3c-b", "--served", served, "--pages-ref", "HEAD", "--cwd", repo];
+  assert.equal(runCli([...pub, "--count", "3"]).status, ZERO);
+  assert.match(runCli([...pub, "--count", "4"]).out, /file count 3 != expected 4/);
+  w(join(served, "index.html"), "<h1>bad</h1>\n");
+  assert.match(runCli([...pub, "--count", "3"]).out, /sha256 mismatch for index\.html/);
+  w(join(served, "index.html"), html);
+  w(join(repo, "a.txt"), "v2\n");
+  commit(repo, "code");
+  assert.match(runCli([...pub, "--count", "3"]).out, /commit touched outside f3c-b\/: a\.txt/);
+  mkRepo(prRepo);
+  w(join(prRepo, "a.txt"), "v1\n");
+  const prBase = commit(prRepo, "base");
+  w(join(prRepo, "a.txt"), "v2\n");
+  const prHead = commit(prRepo, "code");
+  const [prTree, blob, guide, outDoc] = [git(prRepo, ["rev-parse", "HEAD^{tree}"]), git(prRepo, ["rev-parse", "HEAD:a.txt"]), join(tmp, "g.md"), join(tmp, "out.md")];
+  mkdirSync(join(prRepo, "handback/step-demo/r1"), { recursive: true });
+  w(join(prRepo, "handback/step-demo/r1/HANDBACK.md"), `Head commit: ${prHead}\nTree: ${prTree}\n`);
+  commit(prRepo, "hb");
+  w(guide, guideRow("a.txt", blob));
+  assert.equal(runCli(["pr", "--branch", "HEAD", "--base", prBase, "--guide", guide, "--out", outDoc, "--skip-green", "--cwd", prRepo]).status, ZERO);
+  assert.match(readFileSync(outDoc, "utf8"), /Verdict: PASS/);
+  w(guide, guideRow("a.txt", "deadbeef1234"));
+  assert.match(runCli(["pr", "--branch", "HEAD", "--base", prBase, "--guide", guide, "--skip-green", "--cwd", prRepo]).out, /blob mismatch for a\.txt/);
+  w(guide, guideRow("a.txt", blob));
+  w(join(prRepo, "extra.txt"), "x\n");
+  w(join(prRepo, "handback/step-demo/r1/HANDBACK.md"), `Head commit: ${prHead}\nPath: ${["", "workspace", "leak"].join("/")}\n`);
+  commit(prRepo, "bad");
+  const bad = runCli(["pr", "--branch", "HEAD", "--base", prBase, "--guide", guide, "--skip-green", "--cwd", prRepo]);
+  assert.match(bad.out, /changed file outside Files table: extra\.txt/);
+  assert.match(bad.out, /pr: box-paths:/);
+}));
+
+test("qa-verify phone & bad inputs: setup mistakes, gate fail, usage, zero stack traces", () => withTmp("qa-p-", (tmp) => {
+  const [exp, inp, badJson, emptyJson] = [join(tmp, "e.json"), join(tmp, "i.txt"), join(tmp, "b.json"), join(tmp, "z.json")];
+  w(exp, JSON.stringify({ sets: [{ name: "gs-120", browser: "Android WebView", expectedHz: 120, maxP95: 8.3, maxDropPct: 1 }] }));
+  const mk = (phone: string, url: string, br: string, hz: number, p95: number): string => `Set: gs-120\n${phone}URL: ${url}\nF3c-b2 r7 · Android 14 · ${br} · cap off\npanel 8.3 ms (${hz} Hz, idle)\nstill 600 | frame p50 2.0 p95 ${p95} max 4.0 | dropped 0/600 0.0% | PASS\n`;
+  w(inp, mk("Phone: Red Magic 9 Pro\n", "/f3c-b/", "Android WebView (wv)", 120, 2.2));
+  assert.equal(runCli(["phone", "--in", inp, "--expect", exp]).status, ZERO);
+  w(inp, mk("Phone: Red Magic 9 Pro\n", "/f3c-b/", "Chrome", 120, 2.2));
+  assert.match(runCli(["phone", "--in", inp, "--expect", exp]).out, /phone: setup: gs-120: browser/);
+  w(inp, mk("Phone: Red Magic 9 Pro\n", "/f3c-b/", "Android WebView (wv)", 60, 2.2));
+  assert.match(runCli(["phone", "--in", inp, "--expect", exp]).out, /panel 60 Hz != expected 120 Hz/);
+  w(inp, mk("", "/f3c-b/?cap=60&hold=1", "Android WebView (wv)", 120, 2.2));
+  const multi = runCli(["phone", "--in", inp, "--expect", exp]);
+  for (const re of [/table from \?hold=1/, /missing phone\/device name/, /URL has \?cap=60/]) assert.match(multi.out, re);
+  w(inp, mk("Phone: Red Magic 9 Pro\n", "/f3c-b/", "Android WebView (wv)", 120, 9.4));
+  assert.match(runCli(["phone", "--in", inp, "--expect", exp]).out, /phone: gate: gs-120 still: frame p95 9\.4 > 8\.3/);
+  assert.equal(runCli(["unknown"]).status, 2);
+  w(badJson, "{nope");
+  w(emptyJson, "{}");
+  for (const args of [["phone", "--in", join(tmp, "x.txt"), "--expect", emptyJson], ["phone", "--in", inp, "--expect", badJson], ["phone", "--in", inp, "--expect", emptyJson], ["publish", "--commit", "e4f92472", "--folder", "f3c-b", "--count", "1", "--served", join(tmp, "x"), "--pages-ref", "no-ref"], ["pr", "--branch", "no-ref", "--base", "HEAD", "--guide", join(tmp, "x.md"), "--skip-green"]]) {
+    const r = runCli(args);
+    assert.equal(r.status, 1, r.out);
+    assert.doesNotMatch(r.out, /at \w+ \(/);
+  }
+}));
diff --git a/tools/checks/qa-verify.ts b/tools/checks/qa-verify.ts
new file mode 100644
index 0000000..cc3f2be
--- /dev/null
+++ b/tools/checks/qa-verify.ts
@@ -0,0 +1,290 @@
+/** Check C: hand-run QA verifier for publish, PR hand-back and phone trial tables (pixels mode deferred to r3b). */
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import { lstatSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import { join, relative } from "node:path";
+import { fileURLToPath } from "node:url";
+import { collectHits } from "./box-paths.ts";
+import { EXIT_FAIL, EXIT_PASS, EXIT_USAGE, printResult, printUsage, REASONS_TAIL } from "./report.ts";
+
+export const CHECK = "qa-verify";
+export const USAGE = "<publish|pr|phone> [flags]";
+const CFG = { pagesRef: "origin/gh-pages", maxP95: 8.3, maxDropPct: 1, hzTol: 3, minSha: 7, maxBuf: 64 * 1024 * 1024, tmp: "/tmp", noreply: "noreply", floorPath: "tests/FLOOR", blockPrefix: "block-", empty: "", zero: 0 } as const;
+const MANIFESTS = ["build.json", "trial.json"] as const;
+const EMPTY_HITS: readonly { path: string; line: number; text: string }[] = [];
+const BOOL_FLAGS = new Set(["skip-green"]);
+const HTTP_RE = /^https?:\/\//i;
+const HANDBACK_RE = /^handback\/[^/]+\/r\d+\//;
+type GitOut = { ok: boolean; out: string; buf: Buffer };
+type ExpectSet = { name: string; browser?: string; expectedHz?: number; maxP95?: number; maxDropPct?: number; reportOnlyP95?: boolean };
+const sha256 = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
+const shaMatch = (a: string, e: string): boolean => e.trim().length >= CFG.minSha && a.trim().toLowerCase().startsWith(e.trim().toLowerCase());
+const need = (ok: boolean, msg: string, out: string[]): number => (ok ? out.length : out.push(msg));
+const tryRead = (p: string): string | null => {
+  try { return readFileSync(p, "utf8"); } catch { return null; }
+};
+const tryJson = (s: string): Record<string, unknown> | null => {
+  try {
+    const v = JSON.parse(s) as unknown;
+    return v !== null && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
+  } catch { return null; }
+};
+const isDir = (p: string): boolean => {
+  try { return lstatSync(p).isDirectory(); } catch { return false; }
+};
+const gitRun = (args: readonly string[], cwd: string): GitOut => {
+  const r = spawnSync("git", [...args], { cwd, maxBuffer: CFG.maxBuf });
+  const buf = r.stdout instanceof Buffer ? r.stdout : Buffer.alloc(CFG.zero);
+  return { ok: r.status === CFG.zero, out: buf.toString("utf8").trim(), buf };
+};
+const gitLines = (args: readonly string[], cwd: string): string[] => gitRun(args, cwd).out.split("\n").filter(Boolean);
+export function parseFlags(argv: readonly string[]): Map<string, string> | null {
+  const flags = new Map<string, string>();
+  for (let i = CFG.zero; i < argv.length; i += 1) {
+    const tok = argv[i];
+    if (tok === undefined || !tok.startsWith("--")) return null;
+    const key = tok.slice(2);
+    if (BOOL_FLAGS.has(key)) {
+      flags.set(key, "1");
+      continue;
+    }
+    const val = argv[i + 1];
+    if (val === undefined || val.startsWith("--")) return null;
+    flags.set(key, val);
+    i += 1;
+  }
+  return flags;
+}
+function checkManifests(hashes: ReadonlyMap<string, string>, rawMap: ReadonlyMap<string, Buffer>, commit: string, reasons: string[]): void {
+  const merged = new Map<string, string>();
+  for (const name of MANIFESTS) {
+    const raw = rawMap.get(name);
+    if (raw === undefined) continue;
+    const parsed = tryJson(raw.toString("utf8"));
+    if (parsed === null) {
+      reasons.push(`publish: invalid JSON in ${name}`);
+      continue;
+    }
+    const seen = typeof parsed["commit"] === "string" ? parsed["commit"] : CFG.empty;
+    need(shaMatch(seen, commit), `publish: ${name} commit ${seen || "missing"} != ${commit}`, reasons);
+    const files = parsed["files"];
+    if (files === null || typeof files !== "object" || Array.isArray(files)) continue;
+    for (const [k, v] of Object.entries(files as Record<string, unknown>)) {
+      if (typeof v !== "string") continue;
+      merged.set(k, v);
+    }
+  }
+  for (const [k, v] of merged) need(hashes.get(k) === v.toLowerCase(), `publish: manifest sha256 mismatch for ${k}`, reasons);
+}
+async function loadServed(isHttp: boolean, served: string, rel: string, reasons: string[]): Promise<Buffer | null> {
+  try {
+    if (!isHttp) return readFileSync(join(served, rel));
+    const res = await fetch(`${served.replace(/\/+$/, CFG.empty)}/${rel}?cb=${String(Date.now())}`);
+    if (res.ok) return Buffer.from(await res.arrayBuffer());
+    reasons.push(`publish: HTTP ${res.status} for ${rel}`);
+  } catch {
+    reasons.push(`publish: ${isHttp ? "fetch failed" : "served file missing"}: ${rel}`);
+  }
+  return null;
+}
+export async function runPublish(flags: ReadonlyMap<string, string>): Promise<number> {
+  const [commit, rawFolder, served] = [flags.get("commit"), flags.get("folder"), flags.get("served")];
+  const expectedCount = flags.get("count") !== undefined ? Number(flags.get("count")) : Number.NaN;
+  if (!commit || !rawFolder || !served || !Number.isInteger(expectedCount) || expectedCount < CFG.zero) return printUsage(CHECK, USAGE);
+  const [folder, pagesRef, cwd] = [rawFolder.replace(/^\/+|\/+$/g, CFG.empty), flags.get("pages-ref") ?? CFG.pagesRef, flags.get("cwd") ?? process.cwd()];
+  const listed = gitRun(["ls-tree", "-r", "--name-only", pagesRef, "--", folder], cwd);
+  if (!listed.ok) return printResult(CHECK, [`publish: cannot list ${folder} at ${pagesRef}`], REASONS_TAIL);
+  const prefix = `${folder}/`;
+  const relPaths = listed.out.split("\n").filter((p) => p.startsWith(prefix)).map((p) => p.slice(prefix.length));
+  const reasons: string[] = [];
+  need(relPaths.length === expectedCount, `publish: file count ${relPaths.length} != expected ${expectedCount}`, reasons);
+  const diffRes = gitRun(["diff", "--name-only", `${pagesRef}^`, pagesRef], cwd);
+  const touched = (diffRes.ok ? diffRes.out : gitRun(["diff-tree", "--no-commit-id", "--name-only", "-r", pagesRef], cwd).out).split("\n").filter(Boolean);
+  for (const p of touched) need(p.startsWith(prefix), `publish: commit touched outside ${prefix}: ${p}`, reasons);
+  const isHttp = HTTP_RE.test(served);
+  if (!isHttp) {
+    if (!isDir(served)) return printResult(CHECK, [`publish: served folder not found: ${served}`], REASONS_TAIL);
+    const relSet = new Set(relPaths);
+    for (const ent of readdirSync(served, { recursive: true, withFileTypes: true })) {
+      if (!ent.isFile()) continue;
+      const lf = relative(served, join(ent.parentPath, ent.name)).replace(/\\/g, "/");
+      need(relSet.has(lf), `publish: extra served file not in ${pagesRef}: ${lf}`, reasons);
+    }
+  }
+  const [hashes, rawMap] = [new Map<string, string>(), new Map<string, Buffer>()];
+  for (const rel of relPaths) {
+    const gitBlob = gitRun(["show", `${pagesRef}:${prefix}${rel}`], cwd);
+    const buf = await loadServed(isHttp, served, rel, reasons);
+    if (buf === null) continue;
+    const sHash = sha256(buf);
+    hashes.set(rel, sHash);
+    if (rel === MANIFESTS[0] || rel === MANIFESTS[1]) {
+      rawMap.set(rel, buf);
+    }
+    need(gitBlob.ok && sHash === sha256(gitBlob.buf), `publish: sha256 mismatch for ${rel}`, reasons);
+  }
+  checkManifests(hashes, rawMap, commit, reasons);
+  return printResult(CHECK, reasons, REASONS_TAIL);
+}
+function parseGuideFiles(text: string): Map<string, string> {
+  const map = new Map<string, string>();
+  let inFiles = false;
+  for (const line of text.split(/\r?\n/)) {
+    if (/^##\s+Files\b/i.test(line)) {
+      inFiles = true;
+      continue;
+    }
+    if (inFiles && /^##\s+/.test(line)) return map;
+    if (!inFiles) continue;
+    const m = /^\|\s*`([^`]+)`\s*\|(?:.*\|)?\s*`([0-9a-f]{7,40})`\s*\|/i.exec(line);
+    if (m?.[1] === undefined || m[2] === undefined) continue;
+    map.set(m[1], m[2].toLowerCase());
+  }
+  return map;
+}
+function runGreenWorktree(tmpDir: string, headSha: string, floor: number, cwd: string, reasons: string[]): void {
+  const wtDir = join(tmpDir, "wt");
+  if (!gitRun(["worktree", "add", "--detach", wtDir, headSha], cwd).ok) {
+    reasons.push("pr: git worktree add failed");
+    return;
+  }
+  try {
+    if (spawnSync("npm", ["ci", "--silent"], { cwd: wtDir, maxBuffer: CFG.maxBuf }).status !== CFG.zero) {
+      reasons.push("pr: npm ci failed");
+      return;
+    }
+    const gr = spawnSync("npm", ["run", "green"], { cwd: wtDir, encoding: "utf8", maxBuffer: CFG.maxBuf });
+    const passed = Number(/pass\s+(\d+)/i.exec(gr.stdout)?.[1] ?? CFG.zero);
+    need(gr.status === CFG.zero && passed >= floor, `pr: npm run green failed (status ${String(gr.status)}, pass ${passed} < floor ${floor})`, reasons);
+  } finally {
+    gitRun(["worktree", "remove", "--force", wtDir], cwd);
+  }
+}
+export function runPr(flags: ReadonlyMap<string, string>): number {
+  const [branch, base, guide, outDoc] = [flags.get("branch"), flags.get("base"), flags.get("guide"), flags.get("out")];
+  const floorArg = flags.get("floor") !== undefined ? Number(flags.get("floor")) : null;
+  if (!branch || !base || !guide || (floorArg !== null && (!Number.isInteger(floorArg) || floorArg < CFG.zero))) return printUsage(CHECK, USAGE);
+  const cwd = flags.get("cwd") ?? process.cwd();
+  const guideText = tryRead(guide);
+  if (guideText === null) return printResult(CHECK, [`pr: guide not found: ${guide}`], REASONS_TAIL);
+  const [baseRev, headRev] = [gitRun(["rev-parse", "--verify", `${base}^{commit}`], cwd), gitRun(["rev-parse", "--verify", `${branch}^{commit}`], cwd)];
+  if (!baseRev.ok || !headRev.ok) return printResult(CHECK, [`pr: cannot resolve refs ${base}..${branch}`], REASONS_TAIL);
+  const [reasons, gates]: [string[], { name: string; ok: boolean }[]] = [[], []];
+  const mark = (name: string, before: number): number => gates.push({ name, ok: reasons.length === before });
+  const filesTable = parseGuideFiles(guideText);
+  need(filesTable.size > CFG.zero, `pr: no Files table found in ${guide}`, reasons);
+  const range = `${baseRev.out}..${headRev.out}`;
+  let b = reasons.length;
+  const merges = gitRun(["rev-list", "--merges", range], cwd);
+  need(merges.ok && merges.out.length === CFG.zero, "pr: non-linear history (merge commits present)", reasons);
+  mark("linear-history", b);
+  b = reasons.length;
+  for (const e of gitLines(["log", "--format=%ae", range], cwd)) need(e.toLowerCase().includes(CFG.noreply), `pr: non-noreply author: ${e}`, reasons);
+  mark("noreply-authors", b);
+  const changed = gitLines(["diff", "--name-only", range], cwd);
+  const hbFiles = changed.filter((p) => HANDBACK_RE.test(p));
+  b = reasons.length;
+  for (const p of changed) need(HANDBACK_RE.test(p) || filesTable.has(p), `pr: changed file outside Files table: ${p}`, reasons);
+  mark("changed-files", b);
+  b = reasons.length;
+  for (const [p, expected] of filesTable) need(shaMatch(gitRun(["rev-parse", `${headRev.out}:${p}`], cwd).out, expected), `pr: blob mismatch for ${p}`, reasons);
+  mark("files-blobs", b);
+  b = reasons.length;
+  const hbPath = hbFiles.find((p) => p.endsWith("/HANDBACK.md"));
+  if (hbPath === undefined) {
+    reasons.push("pr: missing handback/<step>/r<N>/HANDBACK.md");
+  } else {
+    const hbText = gitRun(["show", `${headRev.out}:${hbPath}`], cwd).out;
+    const [cHead, cTree] = [/(?:Head commit|Tip|Code head):?\s*`?([0-9a-f]{7,40})`?/i.exec(hbText)?.[1], /Tree:?\s*`?([0-9a-f]{7,40})`?/i.exec(hbText)?.[1]];
+    const [parent, tipTree] = [gitRun(["rev-parse", "--verify", `${headRev.out}^^{commit}`], cwd), gitRun(["rev-parse", `${headRev.out}^{tree}`], cwd).out];
+    const pTree = parent.ok ? gitRun(["rev-parse", `${parent.out}^{tree}`], cwd).out : CFG.empty;
+    need(!cHead || shaMatch(headRev.out, cHead) || (parent.ok && shaMatch(parent.out, cHead)), `pr: HANDBACK claimed head ${cHead ?? CFG.empty} mismatches branch`, reasons);
+    need(!cTree || shaMatch(tipTree, cTree) || (pTree.length > CFG.zero && shaMatch(pTree, cTree)), `pr: HANDBACK claimed tree ${cTree ?? CFG.empty} mismatches branch`, reasons);
+  }
+  mark("handback", b);
+  const tmpDir = mkdtempSync(join(process.env["TMPDIR"] ?? CFG.tmp, "qa-verify-pr-"));
+  try {
+    b = reasons.length;
+    for (const hf of hbFiles) writeFileSync(join(tmpDir, hf.replace(/\//g, "_")), gitRun(["show", `${headRev.out}:${hf}`], cwd).buf);
+    writeFileSync(join(tmpDir, "branch.diff.txt"), gitRun(["diff", range], cwd).buf);
+    const hits = collectHits([tmpDir]);
+    need(hits !== null, "pr: box-paths check failed", reasons);
+    for (const h of hits ?? EMPTY_HITS) reasons.push(`pr: box-paths: ${h.path}:${h.line}: ${h.text}`);
+    mark("box-paths", b);
+    if (!flags.has("skip-green")) {
+      b = reasons.length;
+      const floorRes = gitRun(["show", `${headRev.out}:${CFG.floorPath}`], cwd);
+      runGreenWorktree(tmpDir, headRev.out, floorArg ?? (floorRes.ok ? Number(floorRes.out.trim()) : CFG.zero), cwd, reasons);
+      mark("green", b);
+    }
+  } finally {
+    rmSync(tmpDir, { recursive: true, force: true });
+  }
+  if (outDoc !== undefined) {
+    const tail = reasons.length > CFG.zero ? [CFG.empty, "## Reasons", ...reasons.map((r) => `- ${r}`)] : [];
+    const lines = [`# QA PR check: ${branch}`, CFG.empty, `**Verdict: ${reasons.length === CFG.zero ? "PASS" : "FAIL"}**`, CFG.empty, "| Gate | Result |", "| --- | --- |", ...gates.map((g) => `| ${g.name} | ${g.ok ? "PASS" : "FAIL"} |`), ...tail];
+    writeFileSync(outDoc, `${lines.join("\n")}\n`, "utf8");
+  }
+  return printResult(CHECK, reasons, REASONS_TAIL);
+}
+export function runPhone(flags: ReadonlyMap<string, string>): number {
+  const [inPath, expectPath] = [flags.get("in"), flags.get("expect")];
+  if (!inPath || !expectPath) return printUsage(CHECK, USAGE);
+  const [inText, expectRaw] = [tryRead(inPath), tryRead(expectPath)];
+  if (inText === null) return printResult(CHECK, [`phone: input file not found: ${inPath}`], REASONS_TAIL);
+  if (expectRaw === null) return printResult(CHECK, [`phone: expect file not found: ${expectPath}`], REASONS_TAIL);
+  const parsed = tryJson(expectRaw);
+  if (parsed === null) return printResult(CHECK, [`phone: invalid JSON in ${expectPath}`], REASONS_TAIL);
+  if (!Array.isArray(parsed["sets"]) || parsed["sets"].length === CFG.zero) return printResult(CHECK, ["phone: expect config has no sets"], REASONS_TAIL);
+  const sets = parsed["sets"] as ExpectSet[];
+  const blocks = inText.split(/^---+$/m).map((b) => b.trim()).filter(Boolean);
+  if (blocks.length === CFG.zero) return printResult(CHECK, ["phone: no table blocks found in input"], REASONS_TAIL);
+  const reasons: string[] = [];
+  for (let i = CFG.zero; i < blocks.length; i += 1) {
+    const blk = blocks[i] ?? CFG.empty;
+    const setName = /^Set:\s*(.+)$/im.exec(blk)?.[1]?.trim();
+    const exp = setName !== undefined ? sets.find((s) => s.name.toLowerCase() === setName.toLowerCase()) : sets[i] ?? sets[CFG.zero];
+    const fallbackLabel = `${CFG.blockPrefix}${String(i + 1)}`;
+    const label = setName ?? exp?.name ?? fallbackLabel;
+    if (exp === undefined) {
+      reasons.push(`phone: setup: unknown set "${label}"`);
+      continue;
+    }
+    const setupStart = reasons.length;
+    const [urlLine, device, header, hzRaw] = [/^URL:\s*(.+)$/im.exec(blk)?.[1]?.trim() ?? CFG.empty, (/^(?:Phone|Device):\s*(.*)$/im.exec(blk)?.[1] ?? CFG.empty).trim(), /^F3c-b2\b.*$/im.exec(blk)?.[0] ?? CFG.empty, /panel\s+[\d.]+\s*ms\s*\((\d+)\s*Hz/i.exec(blk)?.[1]];
+    const [panelHz, browser, capHeader] = [hzRaw !== undefined ? Number(hzRaw) : null, /Android WebView/i.test(header) ? "Android WebView" : /\bChrome\b/i.test(header) ? "Chrome" : CFG.empty, (/\bcap\s+(60|off)\b/i.exec(header)?.[1] ?? CFG.empty).toLowerCase()];
+    need(!/[?&]hold=1\b/i.test(urlLine) && !/[?&]hold=1\b/i.test(header), `phone: setup: ${label}: table from ?hold=1 load must be discarded`, reasons);
+    need(device.length > CFG.zero, `phone: setup: ${label}: missing phone/device name`, reasons);
+    need(exp.browser === undefined || browser.toLowerCase().includes(exp.browser.toLowerCase()), `phone: setup: ${label}: browser "${browser || "missing"}" != expected "${exp.browser ?? CFG.empty}"`, reasons);
+    need(exp.expectedHz === undefined || (panelHz !== null && Math.abs(panelHz - exp.expectedHz) <= CFG.hzTol), `phone: setup: ${label}: panel ${panelHz === null ? "missing" : String(panelHz)} Hz != expected ${String(exp.expectedHz)} Hz`, reasons);
+    const urlCap60 = /[?&]cap=60\b/i.test(urlLine);
+    need(!urlCap60 || capHeader === "60", `phone: setup: ${label}: URL has ?cap=60 but header says cap ${capHeader || "missing"}`, reasons);
+    need(urlCap60 || capHeader !== "60", `phone: setup: ${label}: header says cap 60 without ?cap=60 in URL`, reasons);
+    if (reasons.length > setupStart) continue;
+    const [maxP95, maxDropPct] = [exp.maxP95 ?? CFG.maxP95, exp.maxDropPct ?? CFG.maxDropPct];
+    let rowCount = CFG.zero;
+    for (const line of blk.split(/\r?\n/)) {
+      const m = /^(still|pan|zoom|floor)\s+(\d+)\s*\|.*?\bp95\s+([\d.]+).*?\bdropped\s+(\d+)\/(\d+)/i.exec(line.trim());
+      if (m?.[1] === undefined || m[3] === undefined || m[4] === undefined || m[5] === undefined) continue;
+      rowCount += 1;
+      const [cond, p95, dropped, frames] = [m[1].toLowerCase(), Number(m[3]), Number(m[4]), Number(m[5])];
+      need(exp.reportOnlyP95 === true || p95 <= maxP95, `phone: gate: ${label} ${cond}: frame p95 ${p95} > ${maxP95}`, reasons);
+      need(frames === CFG.zero || dropped * 100 <= maxDropPct * frames, `phone: gate: ${label} ${cond}: dropped ${dropped}/${frames} > ${maxDropPct}%`, reasons);
+    }
+    need(rowCount > CFG.zero, `phone: ${label}: no performance rows found`, reasons);
+  }
+  return printResult(CHECK, reasons, REASONS_TAIL);
+}
+export async function runCheck(argv: readonly string[]): Promise<number> {
+  const [sub, ...rest] = argv;
+  const flags = parseFlags(rest);
+  if (flags === null) return printUsage(CHECK, USAGE);
+  if (sub === "publish") return runPublish(flags);
+  if (sub === "pr") return runPr(flags);
+  if (sub === "phone") return runPhone(flags);
+  return printUsage(CHECK, USAGE);
+}
+if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
+  runCheck(process.argv.slice(2)).then((c) => (process.exitCode = c), () => (process.exitCode = EXIT_FAIL));
+}
+export { EXIT_FAIL, EXIT_PASS, EXIT_USAGE };
```
