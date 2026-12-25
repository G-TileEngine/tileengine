# Step Checks r2 — Check B Core (`tools/checks/kit-presend.ts`, Parts 1–5)

**Done means:** `node tools/checks/kit-presend.ts --kit <dir> --paste <file> --guide <file> [--cap 400] [--file-mode 444] [--dir-mode 755] [--credit <csv>] [--smoke <script>] [--pages <json>] [--regressions <json>] [--out <dir>]` runs Check B's five core parts in order, collecting every reason: (1) **`lock`** checks `SHA256SUMS` inside `--kit`, file modes (default `444`) and folder modes (default `755`), every 64-hex and 40-hex sha quoted in `--paste` (resolving against locked files, guide, paste, or `git cat-file -e`), line counts quoted in `--paste`, and embedded diff / quoted `step-size` against `--cap` (default `400`); (2) **`lint`** runs Check A's `collectHits` on `--guide` and `--paste`, flags CEO-decision lines missing their `via` credit (parameterized via `--credit`, default `via CoS`, `via Chief Of Staff`, `via Chief of Staff`), flags stale locked-file sha256s and `L<n>`/`:<n>` line cites past EOF, and runs `rule8`/`rule8Hunk` + `law12` from `scripts/check-diff.ts` plus Law 13 unbounded-timer/loop checks on embedded `diff`/`ts` blocks in `--guide`; (3) **`smoke`** runs `--smoke <script>` twice sequentially on two distinct non-zero ports and fails on `SMOKE FAIL`, non-zero exit, or a flake between runs; (4) **`pages`** rejects a maker-only `--pages <json>` config and serves each play page locally in headless Chrome (`PLAYWRIGHT_CORE` + `CHROME`/`CHROME_PATH`) to verify `#board` is non-empty (not a single flat colour, catching R4); (5) **`regressions`** runs each entry of `--regressions <json>` (`non-empty-board`, `selector-visible`, `no-console-errors`) and reports any failing entry by `name`. A missing `#board`, a missing `selector-visible` target, a missing page file, malformed JSON, or JSON that is not an array is a tagged `pages:` or `regressions:` FAIL (exit `1`), never an uncaught exception, and reasons already collected (including `lock:`) stay in the output. An unknown regression `check` fails as `regressions: <name>: unknown check <check>`. Exit codes are `0` PASS, `1` FAIL, `2` usage/input error; inputs are read-only, no network is used, and on `PASS` the tool prints `kit-presend PASS` followed by `SHA256SUMS`-formatted lines for the locked kit files, guide and paste. Check A (`tools/checks/box-paths.ts`), `tools/checks/report.ts` and `scripts/check-diff.ts` are reused as-is without edits, and `tests/tools/checks-kit-presend.test.ts` (7 tests, `FLOOR 1596`) covers all `r2` acceptance cases.

Trial size: `400` counted lines (`+399 -1`), at the `400` hard cap (the `350` target is missed because the v2 fixes for absent selectors, bad JSON and unknown regression checks, plus their test, do not fit under `350` without joining lines).

## What this step adds

1. **Check B core CLI (`tools/checks/kit-presend.ts`, 270 lines).**
   - Reuses `collectHits` from `./box-paths.ts`, `EXIT_PASS`/`printResult`/`printUsage`/`REASONS_TAIL` from `./report.ts`, and `hunks`/`law12`/`rule8`/`rule8Hunk` from `../../scripts/check-diff.ts`.
   - Named defaults in `DEF` (Law 12): `cap: 400`, `fileMode: 0o444`, `dirMode: 0o755`, `mask: 0o777`, `tol: 2`, `waitMs: 350`, `vp: { width: 360, height: 800 }`, `sel: "#board"`, `credits: ["via CoS", "via Chief Of Staff", "via Chief of Staff"]`.
   - Exports `CHECK`, `ParsedArgs`, `parseArgs`, `runCheck`.
   - Read-only on inputs; temp folders (in tests) only under `TMPDIR`; local `127.0.0.1` HTTP server and Playwright browser always closed in `finally` (Law 13).
   - v2: a missing page path is a tagged missing-page reason; `#board` / selector lookup uses `count()` and a short `boundingBox` timeout, and probe errors are caught, so an absent element fails quickly instead of a 30 s `TimeoutError`. Pages and regressions JSON must be an array; parse errors and non-arrays are tagged FAIL reasons. Unknown regression `check` values fail by entry name.
2. **Acceptance & unit tests (`tests/tools/checks-kit-presend.test.ts`, 128 lines, 7 tests) + `tests/FLOOR` (`1589` → `1596`).**
   - `F3c-b2s r7c kit on main passes lock and lint` (`handoff/steps/tests/step-f3c-b2s/`, guide `docs/maker/steps/step-f3c-b2s.md`, `--file-mode 644`).
   - `lock` fails on changed sum, `644` file mode when `444` expected, unresolved paste sha256, wrong quoted line count, and `step-size` over cap.
   - `lint` fails on box path, CEO-decision line missing `via` credit, stale `:99` line cite, Rule 8 slip, Law 12 bare literal, and Law 13 `setInterval`.
   - `smoke` passes on identical passing runs and fails on a flaky script across two sequential non-zero ports.
   - `pages` and `regressions` reject maker-only config, pass on multi-colour `#board`, fail on flat single-colour `#board` (R4), and report failing regression entries by `name` (live Chrome runs when `PLAYWRIGHT_CORE` is set).
   - Usage error exits `2` and checked files remain byte- and mode-identical.
   - v2: absent `#board` and absent `selector-visible` target fail with tagged reasons and keep an earlier `lock:` mode reason; missing page path, malformed JSON and non-array JSON fail with tagged reasons and no stack trace; unknown regression `check` `hidden-sprites` fails by entry name.

## Scope and layer rules

- Hand-run check tool only (`tools/checks/kit-presend.ts`, `tests/tools/checks-kit-presend.test.ts`, `tests/FLOOR`).
- Zero edits to `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/check-diff.ts`, `src/`, `tools/play-stage/`, `tools/maker/`, `package.json`, or any permanent pin.
- Rule 8 (one statement per line, including tests), Law 12 (all defaults named, zero bare literals right of `??`), Law 13 (no unbounded caches or leaked servers/browsers), `exactOptionalPropertyTypes: true`.

## Out of scope / do not touch

- Deferred cleanly to `r2b`: `tools/checks/pixel-proof.ts`, Check B part 6 (`--pixels` play-stage pixels) and part 7 (`--ui` rendered Maker UI).
- Deferred cleanly to `r3` / `r3b`: Check C (`publish`, `pr`, `phone`, `pixels`).
- Permanent pins: `tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`.
- Also untouched: `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/`, this guide, and `gh-pages`.

## Files

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `8ba317e` | `00e37d6` |
| `tests/tools/checks-kit-presend.test.ts` | A | — | `dbf4a8a` |
| `tools/checks/kit-presend.ts` | A | — | `28aea23` |

A builder may write equivalent code, but the behaviour, the file list and the gates are the step. Every changed path must be in this table.

## Gates

- Environment: `export TMPDIR=/tmp` (and `CHROME` + `PLAYWRIGHT_CORE` for live `--pages`/`--regressions` and `b2s` smoke).
- `npm run green`: exit 0, `1596` pass, `0` fail, `FLOOR 1596`, `typecheck`, `typecheck:tools`, `eslint`, `depcruise` 0, `check:state`, `check:law`, `check:diff` 0.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `bash scripts/step-size.sh <base>`: at most `350` counted lines as the target, `400` hard cap.
- `node --test tests/tools/checks-box-paths.test.ts tests/tools/checks-kit-presend.test.ts`: `14/14`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live `kit-presend.ts` run on `handoff/steps/tests/step-f3c-b2s` (`--file-mode 644`) + built `tools/play-stage` (`?preset=combat-demo`): `kit-presend PASS`.

## Base

- Build on main `61c1e8228aaeb3b7b0544762c8b164083ed0a55e` (`FLOOR 1589`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-checks-r2.md`. Never build on a later main that has other work.
- Branch `step/checks-r2-chatA`. Never push to main.

## Reference diff (EA trial tree `4e12340c` on `61c1e822`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 8ba317e..00e37d6 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1589
+1596
diff --git a/tests/tools/checks-kit-presend.test.ts b/tests/tools/checks-kit-presend.test.ts
new file mode 100644
index 0000000..dbf4a8a
--- /dev/null
+++ b/tests/tools/checks-kit-presend.test.ts
@@ -0,0 +1,128 @@
+import assert from "node:assert/strict";
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import { chmodSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+const ROOT = fileURLToPath(new URL("../..", import.meta.url));
+const BOX_HIT = String.fromCharCode(47) + "work" + "space";
+const sha = (s: string | Buffer): string => createHash("sha256").update(s).digest("hex");
+const linesOf = (s: string): number => s.length === 0 ? 0 : s.split("\n").length - (s.endsWith("\n") ? 1 : 0);
+function withTemp(fn: (dir: string) => void): void {
+  const dir = mkdtempSync(join(assert.ok(process.env.TMPDIR) === undefined ? String(process.env.TMPDIR) : "", "checks-kp-"));
+  try {
+    fn(dir);
+  } finally {
+    rmSync(dir, { recursive: true, force: true });
+  }
+}
+function run(args: readonly string[]): { code: number; out: string; err: string } {
+  const r = spawnSync(process.execPath, ["tools/checks/kit-presend.ts", ...args], { cwd: ROOT, encoding: "utf8" });
+  assert.notEqual(r.status, null, r.stderr);
+  return { code: Number(r.status), out: r.stdout, err: r.stderr };
+}
+function makeKit(dir: string, guideBody: string, pasteExtra = "", mode = 0o444): { kit: string; guide: string; paste: string } {
+  const kit = join(dir, "kit");
+  mkdirSync(kit, { mode: 0o755 });
+  const [itemPath, guide, paste, sumsPath] = ["item.txt", "guide.md", "paste.txt", "SHA256SUMS"].map((n) => join(kit, n)) as [string, string, string, string];
+  const pasteBody = `Guide: guide.md (${String(linesOf(guideBody))} lines, sha256 ${sha(guideBody)})\n${pasteExtra}`;
+  const entries: readonly [string, string][] = [[itemPath, "line1\nline2\n"], [guide, guideBody], [paste, pasteBody], [sumsPath, `${sha("line1\nline2\n")}  item.txt\n${sha(guideBody)}  guide.md\n${sha(pasteBody)}  paste.txt\n`]];
+  for (const [p, body] of entries) writeFileSync(p, body);
+  for (const [p] of entries) chmodSync(p, mode);
+  chmodSync(kit, 0o755);
+  return { kit, guide, paste };
+}
+test("F3c-b2s r7c kit on main passes lock and lint", () => {
+  withTemp((dir) => {
+    const guide = "docs/maker/steps/step-f3c-b2s.md";
+    const text = readFileSync(join(ROOT, guide), "utf8");
+    const paste = join(dir, "paste.txt");
+    writeFileSync(paste, `Guide: ${guide} (${String(linesOf(text))} lines, sha256 ${sha(text)})\nBase: 61c1e8228aaeb3b7b0544762c8b164083ed0a55e\n`);
+    const got = run(["--kit", "handoff/steps/tests/step-f3c-b2s", "--guide", guide, "--paste", paste, "--file-mode", "644"]);
+    assert.equal(got.code, 0, got.out);
+    assert.ok(got.out.startsWith("kit-presend PASS\n") && got.out.includes(sha(text)));
+  });
+});
+test("lock fails on changed sum, 644 mode, wrong paste sha, wrong line count, and cap", () => {
+  withTemp((dir) => {
+    const k = makeKit(dir, "# Guide\nstep-size: 420\n", `bad ${"a".repeat(64)}\nGuide: guide.md (99 lines)\n`, 0o644);
+    writeFileSync(join(k.kit, "item.txt"), "tampered\n");
+    const got = run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste]);
+    assert.equal(got.code, 1);
+    for (const re of [/lock: sha256 mismatch item\.txt/, /lock: file mode .* is 644 want 444/, /lock: paste sha256 unresolved/, /lock: paste line count guide\.md quoted 99/, /lock: quoted step-size 420 exceeds cap 400/]) assert.match(got.out, re);
+  });
+});
+test("lint fails on box path, CEO line missing via, stale L cite, Rule 8, Law 12, Law 13", () => {
+  withTemp((dir) => {
+    const guide = "Path " + BOX_HIT + "/x\nCEO decision: raise cap\nSee item.txt:99\n```ts\nconst a = 1; const b = 2;\nconst c = (undefined as number | undefined) ?? 5;\nsetInterval(() => {}, 10);\n```\n";
+    const k = makeKit(dir, guide);
+    const got = run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste]);
+    assert.equal(got.code, 1);
+    for (const re of [/lint: box-path/, /lint: missing credit/, /lint: stale line cite item\.txt:99/, /lint: rule8/, /lint: law12/, /lint: law13/]) assert.match(got.out, re);
+  });
+});
+test("smoke passes on stable script and fails on flake", () => {
+  withTemp((dir) => {
+    const k = makeKit(dir, "# Clean\n");
+    const [okScript, flag, flake] = [join(dir, "ok.mjs"), join(dir, "seen"), join(dir, "flake.mjs")];
+    writeFileSync(okScript, "console.log(\"SMOKE PASS\");\n");
+    assert.equal(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--smoke", okScript]).code, 0);
+    writeFileSync(flake, `import { existsSync, writeFileSync } from "node:fs";\nif (existsSync(${JSON.stringify(flag)})) process.exit(1);\nwriteFileSync(${JSON.stringify(flag)}, "1");\n`);
+    const bad = run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--smoke", flake]);
+    assert.equal(bad.code, 1);
+    assert.match(bad.out, /smoke: flake/);
+  });
+});
+test("pages and regressions catch flat R4 board, maker-only config, and report by name", () => {
+  withTemp((dir) => {
+    const k = makeKit(dir, "# Clean\n");
+    const [good, flat, cfgOk, cfgBad, cfgMaker, regFile] = ["good.html", "flat.html", "ok.json", "bad.json", "mk.json", "reg.json"].map((n) => join(dir, n)) as [string, string, string, string, string, string];
+    const files: readonly [string, string][] = [[good, `<canvas id="board" width="40" height="40"></canvas><script>const g=board.getContext("2d");g.fillStyle="#111";g.fillRect(0,0,40,40);g.fillStyle="#0ff";g.fillRect(5,5,20,20);</script>`], [flat, `<canvas id="board" width="40" height="40" style="background:#222"></canvas>`], [cfgOk, JSON.stringify([{ name: "standalone", path: good }])], [cfgBad, JSON.stringify([{ name: "standalone", path: flat }])], [cfgMaker, JSON.stringify([{ name: "maker", kind: "maker", path: good }])], [regFile, JSON.stringify([{ name: "r4-blank-board", page: flat, check: "non-empty-board" }])]];
+    for (const [p, b] of files) writeFileSync(p, b);
+    assert.match(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--pages", cfgMaker]).out, /maker Test alone does not count/);
+    if (!process.env.PLAYWRIGHT_CORE) return;
+    assert.equal(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--pages", cfgOk]).code, 0);
+    assert.match(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--pages", cfgBad]).out, /pages: standalone: #board is empty or flat/);
+    assert.match(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, "--regressions", regFile]).out, /regressions: r4-blank-board/);
+  });
+});
+test("usage error exits 2 and checked files remain read-only", () => {
+  assert.equal(run([]).code, 2);
+  assert.equal(run(["--nope", "1"]).code, 2);
+  withTemp((dir) => {
+    const k = makeKit(dir, "# Clean\n");
+    const [before, mode] = [readFileSync(k.guide), lstatSync(k.guide).mode];
+    assert.equal(run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste]).code, 0);
+    assert.deepEqual(readFileSync(k.guide), before);
+    assert.equal(lstatSync(k.guide).mode, mode);
+  });
+});
+test("bad page inputs fail with tagged reasons and keep earlier lock reasons", () => {
+  withTemp((dir) => {
+    const k = makeKit(dir, "# Clean\n");
+    chmodSync(join(k.kit, "item.txt"), 0o644);
+    const noboard = join(dir, "noboard.html");
+    const good = join(dir, "good.html");
+    writeFileSync(noboard, "<p>no board here</p>");
+    writeFileSync(good, "<canvas id=\"board\" width=\"40\" height=\"40\"></canvas>");
+    const cases: readonly [string, string, readonly RegExp[], boolean][] = [
+      ["--pages", JSON.stringify([{ name: "standalone", path: join(dir, "no-such.html") }]), [/pages: standalone: missing page/], false],
+      ["--pages", "{not json", [/pages: .* is not a JSON array/], false],
+      ["--regressions", JSON.stringify({ name: "standalone" }), [/regressions: .* is not a JSON array/], false],
+      ["--regressions", JSON.stringify([{ name: "unknown-check-entry", page: good, check: "hidden-sprites" }]), [/regressions: unknown-check-entry: unknown check hidden-sprites/], false],
+      ["--pages", JSON.stringify([{ name: "standalone", path: noboard }]), [/pages: standalone: #board is empty or flat colour/], true],
+      ["--regressions", JSON.stringify([{ name: "absent-selector", page: good, check: "selector-visible", selector: "#nope" }]), [/regressions: absent-selector: selector #nope not visible/], true],
+    ];
+    for (const [flag, body, res, chrome] of cases) {
+      if (chrome && !process.env.PLAYWRIGHT_CORE) continue;
+      const file = join(dir, "case.json");
+      writeFileSync(file, body);
+      const got = run(["--kit", k.kit, "--guide", k.guide, "--paste", k.paste, flag, file]);
+      assert.equal(got.code, 1, got.out + got.err);
+      assert.match(got.out, /lock: file mode .* is 644 want 444/);
+      for (const re of res) assert.match(got.out, re);
+      assert.equal(/Timeout|ENOENT|SyntaxError|TypeError/.test(got.err), false, got.err);
+    }
+  });
+});
diff --git a/tools/checks/kit-presend.ts b/tools/checks/kit-presend.ts
new file mode 100644
index 0000000..28aea23
--- /dev/null
+++ b/tools/checks/kit-presend.ts
@@ -0,0 +1,270 @@
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import { lstatSync, readdirSync, readFileSync } from "node:fs";
+import { createServer } from "node:http";
+import { createRequire } from "node:module";
+import { createServer as createNetServer } from "node:net";
+import { basename, dirname, extname, join, normalize, relative, resolve, sep } from "node:path";
+import { fileURLToPath } from "node:url";
+import { hunks, law12, rule8, rule8Hunk } from "../../scripts/check-diff.ts";
+import { collectHits } from "./box-paths.ts";
+import { EXIT_PASS, printResult, printUsage, REASONS_TAIL } from "./report.ts";
+export const CHECK = "kit-presend";
+const USAGE = "--kit <dir> --paste <file> --guide <file> [--cap 400] [--file-mode 444] [--dir-mode 755] [--credit <csv>] [--smoke <script>] [--pages <json>] [--regressions <json>] [--out <dir>]";
+const FLAGS = new Set(["--kit", "--paste", "--guide", "--cap", "--file-mode", "--dir-mode", "--credit", "--smoke", "--pages", "--regressions", "--out"]);
+const DEF = { cap: 400, fileMode: 0o444, dirMode: 0o755, mask: 0o777, tol: 2, waitMs: 350, zero: 0, empty: "", root: "/", sel: "#board", pw: "playwright-core", mime: "application/octet-stream", vp: { width: 360, height: 800 }, credits: ["via CoS", "via Chief Of Staff", "via Chief of Staff"], noMatch: [] as readonly string[], noHits: [] as readonly { path: string; line: number; text: string }[] } as const;
+const MIME: Record<string, string> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".wasm": "application/wasm" };
+export type ParsedArgs = { kit: string; paste: string; guide: string; cap: number; fileMode: number; dirMode: number; credits: string[]; smoke: string | undefined; pages: string | undefined; regressions: string | undefined; out: string | undefined };
+type Locked = { rel: string; full: string; sha: string; lines: number };
+type PwPage = { on: (e: string, cb: (a: unknown) => void) => void; goto: (u: string, o: Record<string, unknown>) => Promise<void>; waitForTimeout: (ms: number) => Promise<void>; locator: (s: string) => { count: () => Promise<number>; first: () => { boundingBox: (o?: { timeout: number }) => Promise<{ x: number; y: number; width: number; height: number } | null> } }; screenshot: (o: Record<string, unknown>) => Promise<Buffer>; evaluate: <T>(fn: (arg: { b64: string; tol: number }) => Promise<T>, arg: { b64: string; tol: number }) => Promise<T> };
+const sha256 = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
+const countLines = (s: string): number => s.length === 0 ? 0 : s.split("\n").length - (s.endsWith("\n") ? 1 : 0);
+const add = (out: string[], ok: boolean, msg: string): void => {
+  if (!ok) return;
+  out.push(msg);
+};
+const isDirSafe = (p: string): boolean => {
+  try {
+    return lstatSync(p).isDirectory();
+  } catch {
+    return false;
+  }
+};
+function readSafe(p: string): Buffer | null {
+  try {
+    return readFileSync(p);
+  } catch {
+    return null;
+  }
+}
+export function parseArgs(argv: readonly string[]): ParsedArgs | null {
+  const opts = new Map<string, string>();
+  for (let i = 0; i < argv.length; i += 2) {
+    const [flag, val] = [argv[i], argv[i + 1]];
+    if (flag === undefined || val === undefined || !FLAGS.has(flag) || val.startsWith("--")) return null;
+    opts.set(flag, val);
+  }
+  const [kit, paste, guide] = [opts.get("--kit"), opts.get("--paste"), opts.get("--guide")];
+  const cap = opts.has("--cap") ? Number.parseInt(opts.get("--cap") ?? DEF.empty, 10) : DEF.cap;
+  const fileMode = opts.has("--file-mode") ? Number.parseInt(opts.get("--file-mode") ?? DEF.empty, 8) : DEF.fileMode;
+  const dirMode = opts.has("--dir-mode") ? Number.parseInt(opts.get("--dir-mode") ?? DEF.empty, 8) : DEF.dirMode;
+  const credits = opts.has("--credit") ? (opts.get("--credit") ?? DEF.empty).split(",").map((s) => s.trim()).filter(Boolean) : [...DEF.credits];
+  if (!kit || !paste || !guide || !Number.isFinite(cap) || cap <= 0 || Number.isNaN(fileMode) || Number.isNaN(dirMode)) return null;
+  return { kit, paste, guide, cap, fileMode, dirMode, credits, smoke: opts.get("--smoke"), pages: opts.get("--pages"), regressions: opts.get("--regressions"), out: opts.get("--out") };
+}
+function walkModes(dir: string, fileMode: number, dirMode: number, reasons: string[]): void {
+  const gotDir = lstatSync(dir).mode & DEF.mask;
+  add(reasons, gotDir !== dirMode, `lock: dir mode ${dir} is ${gotDir.toString(8)} want ${dirMode.toString(8)}`);
+  for (const ent of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
+    const full = join(dir, ent.name);
+    if (ent.isDirectory()) {
+      walkModes(full, fileMode, dirMode, reasons);
+      continue;
+    }
+    if (!ent.isFile()) continue;
+    add(reasons, (lstatSync(full).mode & DEF.mask) !== fileMode, `lock: file mode ${full} is ${(lstatSync(full).mode & DEF.mask).toString(8)} want ${fileMode.toString(8)}`);
+  }
+}
+function checkLock(args: ParsedArgs, guideBuf: Buffer, pasteBuf: Buffer, reasons: string[]): Map<string, Locked> {
+  const locked = new Map<string, Locked>();
+  const sumsBuf = readSafe(join(args.kit, "SHA256SUMS"));
+  const valid = new Set<string>([sha256(guideBuf), sha256(pasteBuf)]);
+  add(reasons, sumsBuf === null, `lock: missing ${join(args.kit, "SHA256SUMS")}`);
+  if (sumsBuf !== null) {
+    valid.add(sha256(sumsBuf));
+    for (const raw of sumsBuf.toString("utf8").split("\n").filter((l) => l.trim().length > 0)) {
+      const m = /^([0-9a-f]{64})  (.+)$/.exec(raw);
+      const buf = m?.[2] !== undefined ? readSafe(join(args.kit, m[2])) : null;
+      add(reasons, m === null, `lock: bad SHA256SUMS line: ${raw}`);
+      add(reasons, m !== null && buf === null, `lock: missing file ${m?.[2] ?? DEF.empty}`);
+      if (m?.[1] === undefined || m[2] === undefined || buf === null) continue;
+      const got = sha256(buf);
+      add(reasons, got !== m[1], `lock: sha256 mismatch ${m[2]}`);
+      valid.add(got);
+      locked.set(m[2], { rel: m[2], full: join(args.kit, m[2]), sha: got, lines: countLines(buf.toString("utf8")) });
+    }
+  }
+  walkModes(args.kit, args.fileMode, args.dirMode, reasons);
+  const [pasteText, guideText] = [pasteBuf.toString("utf8"), guideBuf.toString("utf8")];
+  for (const s of new Set(pasteText.match(/\b[0-9a-f]{64}\b/g) ?? DEF.noMatch)) add(reasons, !valid.has(s), `lock: paste sha256 unresolved ${s}`);
+  for (const s of new Set(pasteText.match(/\b[0-9a-f]{40}\b/g) ?? DEF.noMatch)) add(reasons, spawnSync("git", ["cat-file", "-e", s], { stdio: "ignore" }).status !== 0, `lock: paste sha unresolved ${s}`);
+  const bySha = new Map<string, number>([[sha256(guideBuf), countLines(guideText)], [sha256(pasteBuf), countLines(pasteText)], ...[...locked.values()].map((e): [string, number] => [e.sha, e.lines])]);
+  for (const m of pasteText.matchAll(/(\d+)\s+lines,\s*sha256\s+([0-9a-f]{64})/g)) add(reasons, bySha.has(m[2] ?? DEF.empty) && Number.parseInt(m[1] ?? DEF.empty, 10) !== bySha.get(m[2] ?? DEF.empty), `lock: paste line count quoted ${m[1] ?? DEF.empty} actual ${String(bySha.get(m[2] ?? DEF.empty))}`);
+  for (const m of pasteText.matchAll(/([\w./-]+\.(?:md|txt|ts|mjs|py|json|sh))\b[^\n]{0,60}?\((\d+)\s+lines\b/g)) {
+    const actual = (m[1] ?? DEF.empty).endsWith(basename(args.guide)) ? countLines(guideText) : (locked.get(m[1] ?? DEF.empty) ?? [...locked.values()].find((e) => basename(e.rel) === basename(m[1] ?? DEF.empty)))?.lines;
+    add(reasons, actual !== undefined && Number.parseInt(m[2] ?? DEF.empty, 10) !== actual, `lock: paste line count ${m[1] ?? DEF.empty} quoted ${m[2] ?? DEF.empty} actual ${String(actual)}`);
+  }
+  for (const m of guideText.matchAll(/```diff\n([\s\S]*?)```/g)) {
+    let [diffLines, skip] = [0, false];
+    for (const line of (m[1] ?? DEF.empty).split("\n")) {
+      skip = line.startsWith("+++ b/") ? line.startsWith("+++ b/handback/") || line === "+++ b/package-lock.json" : skip;
+      diffLines += !skip && (line.startsWith("+") || line.startsWith("-")) && !line.startsWith("+++") && !line.startsWith("---") ? 1 : 0;
+    }
+    add(reasons, diffLines > args.cap, `lock: guide diff ${String(diffLines)} lines exceeds cap ${String(args.cap)}`);
+  }
+  for (const m of `${guideText.replace(/```[\s\S]*?```/g, DEF.empty)}\n${pasteText}`.matchAll(/step-size:\s*(\d+)\b/g)) add(reasons, Number.parseInt(m[1] ?? DEF.empty, 10) > args.cap, `lock: quoted step-size ${m[1] ?? DEF.empty} exceeds cap ${String(args.cap)}`);
+  return locked;
+}
+function checkLint(args: ParsedArgs, guideText: string, pasteText: string, locked: Map<string, Locked>, reasons: string[]): void {
+  const hits = collectHits([args.guide, args.paste]);
+  add(reasons, hits === null, "lint: could not read guide or paste for box-paths");
+  for (const h of hits ?? DEF.noHits) reasons.push(`lint: box-path ${h.path}:${String(h.line)}: ${h.text}`);
+  const ceoRe = /\bCEO(?:'s)?\s+(?:[\w-]+\s+)?(?:decision|ruling|approved|direction)\b/i;
+  const credits = args.credits.map((c) => c.toLowerCase());
+  const lockedList = [...locked.values()];
+  for (const [label, text] of [[args.guide, guideText], [args.paste, pasteText]] as const) {
+    for (const [i, line] of text.split("\n").entries()) {
+      add(reasons, ceoRe.test(line) && !/\(CEO\s+ruling\s+\d/i.test(line) && !credits.some((c) => line.toLowerCase().includes(c)), `lint: missing credit ${label}:${String(i + 1)}`);
+      for (const e of lockedList) {
+        const name = basename(e.rel);
+        if (!line.includes(name)) continue;
+        const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+        for (const sm of line.matchAll(new RegExp(`${esc}[^\\n]{0,40}sha256\\s+\x60?([0-9a-f]{64})`, "g"))) add(reasons, sm[1] !== e.sha, `lint: stale sha256 ${name} at ${label}:${String(i + 1)}`);
+        for (const lm of line.matchAll(new RegExp(`${esc}(?:\\s+L|:)(\\d+)\\b`, "g"))) add(reasons, Number.parseInt(lm[1] ?? DEF.empty, 10) < 1 || Number.parseInt(lm[1] ?? DEF.empty, 10) > e.lines, `lint: stale line cite ${name}:${lm[1] ?? DEF.empty} (max ${String(e.lines)}) at ${label}:${String(i + 1)}`);
+      }
+    }
+  }
+  const law13Re = /\b(?:setInterval\s*\(|while\s*\(\s*true\s*\))/;
+  for (const fm of guideText.matchAll(/```(diff|ts|typescript)\n([\s\S]*?)```/g)) {
+    const body = fm[2] ?? DEF.empty;
+    if (fm[1] === "diff") {
+      for (const h of hunks(body).filter((x) => x.file.endsWith(".ts"))) {
+        for (const r of rule8Hunk(h.minus, h.plus)) reasons.push(`lint: rule8 ${h.file}: ${r}`);
+        for (const n of law12(h.plus.join("\n"))) reasons.push(`lint: law12 ${h.file}:+${String(n)}`);
+        add(reasons, h.plus.some((l) => law13Re.test(l)), `lint: law13 unbounded loop/timer in ${h.file}`);
+      }
+      continue;
+    }
+    for (const [i, line] of body.split("\n").entries()) add(reasons, rule8(line).length > 0, `lint: rule8 ${args.guide} block:${String(i + 1)}: ${rule8(line).join(", ")}`);
+    for (const n of law12(body)) reasons.push(`lint: law12 ${args.guide} block:${String(n)}`);
+    add(reasons, law13Re.test(body), `lint: law13 unbounded loop/timer in ${args.guide}`);
+  }
+}
+const freePort = (): Promise<number> => new Promise((res, rej) => {
+  const srv = createNetServer().once("error", rej).listen(DEF.zero, "127.0.0.1", () => {
+    const port = (srv.address() as { port: number }).port;
+    srv.close(() => res(port));
+  });
+});
+async function checkSmoke(script: string, reasons: string[]): Promise<void> {
+  const [p1, p2raw] = [await freePort(), await freePort()];
+  const p2 = p2raw === p1 ? p1 + 1 : p2raw;
+  const bin = script.endsWith(".sh") ? "sh" : process.execPath;
+  const [r1, r2] = [p1, p2].map((p) => spawnSync(bin, [script, process.cwd(), String(p)], { encoding: "utf8" })) as [ReturnType<typeof spawnSync>, ReturnType<typeof spawnSync>];
+  const [ok1, ok2] = [r1, r2].map((r) => r.status === 0 && !String(r.stdout).includes("SMOKE FAIL") && !String(r.stderr).includes("SMOKE FAIL"));
+  add(reasons, ok1 !== ok2, `smoke: flake between run 1 (port ${String(p1)}) and run 2 (port ${String(p2)})`);
+  add(reasons, ok1 === ok2 && !ok1, `smoke: failed both runs (exit ${String(r1.status)})`);
+}
+async function measureBoard(pagePath: string, query: string | undefined, selector: string): Promise<{ nonEmpty: boolean; visible: boolean; errors: string[]; missing: boolean }> {
+  const st = isDirSafe(pagePath) || readSafe(pagePath) !== null ? lstatSync(pagePath) : null;
+  if (st === null) return { nonEmpty: false, visible: false, errors: [], missing: true };
+  const abs = resolve(st.isDirectory() ? pagePath : dirname(pagePath));
+  const srv = createServer((req, res) => {
+    const raw = (req.url ?? DEF.root).split("?")[0] ?? DEF.root;
+    const full = resolve(abs, normalize(raw === DEF.root ? "index.html" : raw.slice(1)));
+    const buf = full.startsWith(abs + sep) || full === abs ? readSafe(full) : null;
+    res.writeHead(buf === null ? 404 : 200, { "content-type": MIME[extname(full)] ?? DEF.mime }).end(buf ?? DEF.empty);
+  });
+  await new Promise<void>((res) => srv.listen(DEF.zero, "127.0.0.1", () => res()));
+  const port = (srv.address() as { port: number }).port;
+  const pw = process.env.PLAYWRIGHT_CORE ?? DEF.pw;
+  const { chromium } = createRequire(pw.endsWith("/") ? pw : `${pw}/`)(pw.endsWith("/") ? `${pw}index.js` : `${pw}/index.js`) as { chromium: { launch: (o: Record<string, unknown>) => Promise<{ newContext: (o: Record<string, unknown>) => Promise<{ newPage: () => Promise<PwPage>; close: () => Promise<void> }>; close: () => Promise<void> }> } };
+  const chrome = process.env.CHROME ?? process.env.CHROME_PATH;
+  const errors: string[] = [];
+  let browser: { close: () => Promise<void> } | undefined;
+  try {
+    const launched = await chromium.launch(chrome ? { headless: true, executablePath: chrome } : { headless: true });
+    browser = launched;
+    const ctx = await launched.newContext({ viewport: DEF.vp, hasTouch: true, deviceScaleFactor: 1 });
+    const page = await ctx.newPage();
+    page.on("pageerror", (e) => errors.push(String(e)));
+    page.on("console", (m) => add(errors, (m as { type: () => string }).type() === "error", (m as { text: () => string }).text()));
+    await page.goto(`http://127.0.0.1:${String(port)}/${st.isDirectory() ? "index.html" : basename(pagePath)}${query ? `?${query.replace(/^\?/, DEF.empty)}` : DEF.empty}`, { waitUntil: "load" });
+    await page.waitForTimeout(DEF.waitMs);
+    const loc = page.locator(selector);
+    const box = (await loc.count()) === 0 ? null : await loc.first().boundingBox({ timeout: DEF.waitMs });
+    const visible = box !== null && box.width > 0 && box.height > 0;
+    const png = visible && box !== null ? await page.screenshot({ clip: box }) : null;
+    const nonEmpty = png === null ? false : await page.evaluate(async ({ b64, tol }) => {
+      const img = Object.assign(new Image(), { src: `data:image/png;base64,${b64}` });
+      await img.decode();
+      const g = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height }).getContext("2d");
+      if (g === null) return false;
+      g.drawImage(img, 0, 0);
+      const d = g.getImageData(0, 0, img.width, img.height).data;
+      for (let i = 4; i < d.length; i += 4) {
+        if (Math.abs(Number(d[i]) - Number(d[0])) > tol || Math.abs(Number(d[i + 1]) - Number(d[1])) > tol || Math.abs(Number(d[i + 2]) - Number(d[2])) > tol) return true;
+      }
+      return false;
+    }, { b64: png.toString("base64"), tol: DEF.tol });
+    return { nonEmpty, visible, errors, missing: false };
+  } catch {
+    return { nonEmpty: false, visible: false, errors, missing: false };
+  } finally {
+    await browser?.close();
+    await new Promise<void>((res) => srv.close(() => res()));
+  }
+}
+function loadJsonArray(path: string, tag: string, reasons: string[]): unknown[] | null {
+  const buf = readSafe(path);
+  if (buf === null) {
+    reasons.push(`${tag}: cannot read ${path}`);
+    return null;
+  }
+  try {
+    const parsed: unknown = JSON.parse(buf.toString("utf8"));
+    if (Array.isArray(parsed)) return parsed;
+  } catch {
+    reasons.push(`${tag}: ${path} is not a JSON array`);
+    return null;
+  }
+  reasons.push(`${tag}: ${path} is not a JSON array`);
+  return null;
+}
+async function checkPages(configPath: string, reasons: string[]): Promise<void> {
+  const list = loadJsonArray(configPath, "pages", reasons);
+  if (list === null) return;
+  const specs = list as { name: string; path: string; query?: string; kind?: string }[];
+  const ok = specs.length > 0 && specs.some((p) => p.kind !== "maker" && !/\bmaker\b/i.test(String(p.name)));
+  add(reasons, !ok, "pages: maker Test alone does not count; include standalone/trial/exported play pages");
+  if (!ok) return;
+  for (const item of specs) {
+    const res = await measureBoard(String(item.path), item.query, DEF.sel);
+    add(reasons, res.missing, `pages: ${String(item.name)}: missing page ${String(item.path)}`);
+    add(reasons, !res.missing && !res.nonEmpty, `pages: ${String(item.name)}: #board is empty or flat colour`);
+  }
+}
+async function checkRegressions(filePath: string, reasons: string[]): Promise<void> {
+  const list = loadJsonArray(filePath, "regressions", reasons);
+  if (list === null) return;
+  for (const item of list as { name: string; page: string; query?: string; check: string; selector?: string }[]) {
+    const known = item.check === "non-empty-board" || item.check === "selector-visible" || item.check === "no-console-errors";
+    add(reasons, !known, `regressions: ${String(item.name)}: unknown check ${String(item.check)}`);
+    if (!known) continue;
+    const sel = item.selector ?? DEF.sel;
+    const res = await measureBoard(String(item.page), item.query, sel);
+    add(reasons, res.missing, `regressions: ${String(item.name)}: missing page ${String(item.page)}`);
+    add(reasons, !res.missing && item.check === "non-empty-board" && !res.nonEmpty, `regressions: ${String(item.name)}: #board is empty or flat`);
+    add(reasons, !res.missing && item.check === "selector-visible" && !res.visible, `regressions: ${String(item.name)}: selector ${sel} not visible`);
+    add(reasons, !res.missing && item.check === "no-console-errors" && res.errors.length > 0, `regressions: ${String(item.name)}: ${res.errors[0] ?? DEF.empty}`);
+  }
+}
+export async function runCheck(argv: readonly string[]): Promise<number> {
+  const args = parseArgs(argv);
+  const [guideBuf, pasteBuf] = args !== null ? [readSafe(args.guide), readSafe(args.paste)] : [null, null];
+  if (args === null || guideBuf === null || pasteBuf === null || readSafe(join(args.kit, "SHA256SUMS")) === null && !isDirSafe(args.kit)) return printUsage(CHECK, USAGE);
+  const reasons: string[] = [];
+  const locked = checkLock(args, guideBuf, pasteBuf, reasons);
+  checkLint(args, guideBuf.toString("utf8"), pasteBuf.toString("utf8"), locked, reasons);
+  await (args.smoke !== undefined ? checkSmoke(args.smoke, reasons) : Promise.resolve());
+  await (args.pages !== undefined ? checkPages(args.pages, reasons) : Promise.resolve());
+  await (args.regressions !== undefined ? checkRegressions(args.regressions, reasons) : Promise.resolve());
+  const code = printResult(CHECK, reasons, REASONS_TAIL);
+  if (code === EXIT_PASS) {
+    for (const line of [...[...locked.values()].map((e) => `${e.sha}  ${relative(process.cwd(), e.full)}`), `${sha256(guideBuf)}  ${args.guide}`, `${sha256(pasteBuf)}  ${args.paste}`]) console.log(line);
+  }
+  return code;
+}
+if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
+  void runCheck(process.argv.slice(2)).then((code) => (process.exitCode = code));
+}
```
