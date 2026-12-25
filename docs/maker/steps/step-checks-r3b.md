# Step Checks r3b: Check C pixels (qa-verify pixels) and phone missing expected set

- **Step id:** `step-checks-r3b` (Checks part `r3b`, ChatA only)
- **Branch:** `step/checks-r3b-chatA`
- **Hand-back:** `handback/step-checks-r3b/r1/HANDBACK.md`
- **Base:** `origin/main` `7a4180552c6f621549287da02f3af25bf3b2b822` (`FLOOR 1601`)

## Goal

Add Check C `pixels` to `tools/checks/qa-verify.ts`, reusing `runPixelProof` from `tools/checks/pixel-proof.ts` and `printResult` from `tools/checks/report.ts` without editing either, and fold the r3 note that `phone` must fail when an expected set is missing from the pasted phone output. Add one acceptance test in `tests/tools/checks-qa-verify.test.ts` and bump `tests/FLOOR` to `1602`.

### `pixels`

- CLI: `node tools/checks/qa-verify.ts pixels [--served <url-or-folder>] [--shots <folder>] [--config <file>] [--query <q>]... [--verbose]`.
- `USAGE` becomes `<publish|pr|phone|pixels> [flags]`.
- `pixels` has its own flag parser so repeated `--query` is kept and `--verbose` needs no value. No `--served`, `--shots` or `--config`, an unknown flag, or a value flag with no value prints usage and exits `2`.
- `--config <file>` is read with `readJsonObj` from `pixel-proof.ts`. A missing file, malformed JSON, or non-object JSON is a tagged `pixels: ...` FAIL, exit `1`, with no stack trace.
- `--served` is merged as `page`. `--shots`, repeated `--query`, and `--verbose` override the config the same way `pixel-proof.ts` merges its flags.
- After the merge, if neither `page` nor `shots` is set, fail with `pixels: config names no page and no shots` (exit `1`). A non-array `queries` fails with `pixels: queries is not an array` (exit `1`).
- Every `runPixelProof` reason is printed with a `pixels: ` prefix. PASS prints `qa-verify PASS` (exit `0`). FAIL prints `qa-verify FAIL (<n> reasons)` (exit `1`). A thrown error becomes one `pixels:` reason.
- No PNG decoding or pixel-invariant logic is copied. `tools/checks/pixel-proof.ts` stays untouched.

### `phone` missing expected set

- After the pasted blocks are matched to `--expect` sets, every expected set that no block matched adds `phone: setup: missing expected set <name>` and the command exits `1`.
- A block with a `Set:` line matches that name, case-insensitive. A block with no `Set:` line matches by position, the same rule `phone` already uses.

### Error Handling & Exit Codes

- Exit `0` (`qa-verify PASS`), exit `1` (`qa-verify FAIL (<n> reasons)` with tagged reasons), exit `2` on bad or missing flags (`printUsage`).
- Zero uncaught exceptions on missing files, malformed JSON, empty `{}` config, or a non-array `queries`.

## Out of scope / do not touch

- Zero edits to `src/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `package.json`, or the 6 permanent pins.
- No new dependency. No schema bump.

## Decisions (Law 12 named defaults)

- `pixels` reuses the existing `CFG.zero` in `tools/checks/qa-verify.ts`. No new numeric default is added.
- `--served` maps to the pixel-proof `page` field. A config file keeps the pixel-proof field name `page`.
- Repeated `--query` replaces config `queries` only when at least one `--query` is given.
- `--verbose` sets `verbose: true`. It is not a value flag.
- `phone` records a matched expected set by its lowercased name, including the positional fallback when a block has no `Set:` line.
- The new test builds shot PNGs with `encodePng` from `tools/art-bake/png.ts`, the same helper the pixel-proof tests use. Shot checks do not need `PLAYWRIGHT_CORE`.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tests/FLOOR` | update | 1 | `3c8cfd3f0ea30df38bba8c89397f5c2688a44ed0` |
| `tests/tools/checks-qa-verify.test.ts` | update | 149 | `337aea3f2de4914a93994818aa179c8b1a077bb0` |
| `tools/checks/qa-verify.ts` | update | 348 | `78989983024022c6841b7310d3effdb2808483ab` |

**Done means:**
- `bash scripts/step-size.sh 7a4180552c6f621549287da02f3af25bf3b2b822` <= `400` (`111` changed lines, `+108 -3`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit` exit 0 with no output.
- `TMPDIR=/tmp npm run green` exits 0 (`1602 pass / 0 fail`, `FLOOR 1602`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`), including with `PLAYWRIGHT_CORE` unset.
- `node --test tests/tools/checks-box-paths.test.ts tests/tools/checks-kit-presend.test.ts tests/tools/checks-pixel-proof.test.ts tests/tools/checks-qa-verify.test.ts` passes `20/20`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live `qa-verify pixels --served` on the play-stage built from `7a418055` prints `qa-verify PASS` for the built folder and for a local HTTP URL of that folder. A planted side-gutter PNG through `--shots`, and a flat `#board` page through `--served`, print `qa-verify FAIL` with `pixels:` reasons and exit `1`.
- `qa-verify phone` with two expected sets and one pasted block prints `phone: setup: missing expected set` and exits `1`.

## Base

- Build on main `7a4180552c6f621549287da02f3af25bf3b2b822` (`FLOOR 1601`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-checks-r3b.md`. Never build on a later main that has other work.
- Branch `step/checks-r3b-chatA`. Never push to main.

## Reference diff (EA trial tree `caa3bf45` on `7a418055`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index f70509d..3c8cfd3 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1601
+1602
diff --git a/tests/tools/checks-qa-verify.test.ts b/tests/tools/checks-qa-verify.test.ts
index 3861805..337aea3 100644
--- a/tests/tools/checks-qa-verify.test.ts
+++ b/tests/tools/checks-qa-verify.test.ts
@@ -4,6 +4,7 @@ import { createHash } from "node:crypto";
 import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
 import { join } from "node:path";
 import test from "node:test";
+import { encodePng } from "../../tools/art-bake/png.ts";
 
 const [CLI, TMP, ZERO, w] = ["tools/checks/qa-verify.ts", "/tmp", 0, writeFileSync] as const;
 const runCli = (args: readonly string[]): { status: number | null; out: string } => {
@@ -100,3 +101,49 @@ test("qa-verify phone & bad inputs: setup mistakes, gate fail, usage, zero stack
     assert.doesNotMatch(r.out, /at \w+ \(/);
   }
 }));
+
+const png = (gutter: boolean): Buffer => encodePng(80, 80, Uint8Array.from({ length: 80 * 80 * 4 }, (_, i) => {
+  const [x, y] = [Math.floor(i / 4) % 80, Math.floor(i / (4 * 80))];
+  const px: [number, number, number, number] = gutter && x < 10 ? [16, 20, 32, 255] : x >= 30 && x < 50 && y >= 30 && y < 50 ? [40, 220, 255, 255] : [60, 70, 80, 255];
+  return px[i % 4] as number;
+}));
+
+test("qa-verify pixels & phone missing expected set: shots, config errors, usage", () => withTmp("qa-x-", (tmp) => {
+  const [good, bad, gut, miss] = [join(tmp, "good"), join(tmp, "bad"), join(tmp, "gut"), join(tmp, "missing")];
+  for (const d of [good, bad, gut]) mkdirSync(d);
+  w(join(good, "ok.png"), png(false));
+  w(join(bad, "bad.png"), "not a png\n");
+  w(join(gut, "gutter.png"), png(true));
+  const ok = runCli(["pixels", "--shots", good]);
+  assert.equal(ok.status, ZERO, ok.out);
+  assert.match(ok.out, /^qa-verify PASS/);
+  for (const [args, re] of [ [ ["pixels", "--shots", gut], /pixels: .*side gutter/ ], [ ["pixels", "--shots", bad], /pixels: .*invalid PNG/ ], [ ["pixels", "--shots", miss], /pixels: shots: cannot read folder/ ] ] as const) {
+    const r = runCli(args);
+    assert.equal(r.status, 1, r.out);
+    assert.match(r.out, re);
+    assert.doesNotMatch(r.out, /at \w+ \(/);
+  }
+  const [mal, empty, strq, gone] = [join(tmp, "mal.json"), join(tmp, "empty.json"), join(tmp, "str.json"), join(tmp, "gone.json")];
+  w(mal, "{nope");
+  w(empty, "{}");
+  w(strq, JSON.stringify({ shots: good, queries: "preset=combat-demo" }));
+  for (const [file, re] of [[mal, /pixels: malformed JSON/], [gone, /pixels: cannot read/], [empty, /pixels: config names no page and no shots/], [strq, /pixels: queries is not an array/]] as const) {
+    const r = runCli(["pixels", "--config", file]);
+    assert.equal(r.status, 1, r.out);
+    assert.match(r.out, re);
+    assert.doesNotMatch(r.out, /at \w+ \(/);
+  }
+  assert.equal(runCli(["pixels"]).status, 2);
+  assert.equal(runCli(["pixels", "--verbose"]).status, 2);
+  assert.equal(runCli(["pixels", "--shots", good, "--nope", "x"]).status, 2);
+  const cfgOk = join(tmp, "cfg.json");
+  w(cfgOk, JSON.stringify({ shots: good }));
+  assert.equal(runCli(["pixels", "--config", cfgOk, "--query", "preset=combat-demo", "--query", "preset=roam-demo", "--verbose"]).status, ZERO);
+  const [exp2, one] = [join(tmp, "e2.json"), join(tmp, "one.txt")];
+  w(exp2, JSON.stringify({ sets: [{ name: "gs-120", browser: "Android WebView", expectedHz: 120 }, { name: "chrome-120", browser: "Chrome", expectedHz: 120 }] }));
+  w(one, "Set: gs-120\nPhone: Red Magic 9 Pro\nURL: /f3c-b/\nF3c-b2 r7 · Android 14 · Android WebView (wv) · cap off\npanel 8.3 ms (120 Hz, idle)\nstill 600 | frame p50 2.0 p95 2.2 max 4.0 | dropped 0/600 0.0% | PASS\n");
+  const missSet = runCli(["phone", "--in", one, "--expect", exp2]);
+  assert.equal(missSet.status, 1, missSet.out);
+  assert.match(missSet.out, /phone: setup: missing expected set chrome-120/);
+  assert.doesNotMatch(missSet.out, /at \w+ \(/);
+}));
diff --git a/tools/checks/qa-verify.ts b/tools/checks/qa-verify.ts
index cc3f2be..7898998 100644
--- a/tools/checks/qa-verify.ts
+++ b/tools/checks/qa-verify.ts
@@ -1,18 +1,20 @@
-/** Check C: hand-run QA verifier for publish, PR hand-back and phone trial tables (pixels mode deferred to r3b). */
+/** Check C: hand-run QA verifier for publish, PR hand-back, phone trial tables and play-stage pixels. */
 import { spawnSync } from "node:child_process";
 import { createHash } from "node:crypto";
 import { lstatSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
 import { join, relative } from "node:path";
 import { fileURLToPath } from "node:url";
 import { collectHits } from "./box-paths.ts";
+import { type PixelConfig, readJsonObj, runPixelProof } from "./pixel-proof.ts";
 import { EXIT_FAIL, EXIT_PASS, EXIT_USAGE, printResult, printUsage, REASONS_TAIL } from "./report.ts";
 
 export const CHECK = "qa-verify";
-export const USAGE = "<publish|pr|phone> [flags]";
+export const USAGE = "<publish|pr|phone|pixels> [flags]";
 const CFG = { pagesRef: "origin/gh-pages", maxP95: 8.3, maxDropPct: 1, hzTol: 3, minSha: 7, maxBuf: 64 * 1024 * 1024, tmp: "/tmp", noreply: "noreply", floorPath: "tests/FLOOR", blockPrefix: "block-", empty: "", zero: 0 } as const;
 const MANIFESTS = ["build.json", "trial.json"] as const;
 const EMPTY_HITS: readonly { path: string; line: number; text: string }[] = [];
 const BOOL_FLAGS = new Set(["skip-green"]);
+const PIXEL_FLAGS = new Set(["served", "shots", "config", "query"]);
 const HTTP_RE = /^https?:\/\//i;
 const HANDBACK_RE = /^handback\/[^/]+\/r\d+\//;
 type GitOut = { ok: boolean; out: string; buf: Buffer };
@@ -240,10 +242,14 @@ export function runPhone(flags: ReadonlyMap<string, string>): number {
   const blocks = inText.split(/^---+$/m).map((b) => b.trim()).filter(Boolean);
   if (blocks.length === CFG.zero) return printResult(CHECK, ["phone: no table blocks found in input"], REASONS_TAIL);
   const reasons: string[] = [];
+  const matched = new Set<string>();
   for (let i = CFG.zero; i < blocks.length; i += 1) {
     const blk = blocks[i] ?? CFG.empty;
     const setName = /^Set:\s*(.+)$/im.exec(blk)?.[1]?.trim();
     const exp = setName !== undefined ? sets.find((s) => s.name.toLowerCase() === setName.toLowerCase()) : sets[i] ?? sets[CFG.zero];
+    if (exp !== undefined && typeof exp.name === "string") {
+      matched.add(exp.name.toLowerCase());
+    }
     const fallbackLabel = `${CFG.blockPrefix}${String(i + 1)}`;
     const label = setName ?? exp?.name ?? fallbackLabel;
     if (exp === undefined) {
@@ -273,10 +279,62 @@ export function runPhone(flags: ReadonlyMap<string, string>): number {
     }
     need(rowCount > CFG.zero, `phone: ${label}: no performance rows found`, reasons);
   }
+  for (const s of sets) {
+    if (typeof s.name === "string" && !matched.has(s.name.toLowerCase())) {
+      reasons.push(`phone: setup: missing expected set ${s.name}`);
+    }
+  }
+  return printResult(CHECK, reasons, REASONS_TAIL);
+}
+
+function parsePixelArgs(argv: readonly string[]): { served: string | undefined; shots: string | undefined; config: string | undefined; queries: string[]; verbose: boolean } | null {
+  const out = { served: undefined as string | undefined, shots: undefined as string | undefined, config: undefined as string | undefined, queries: [] as string[], verbose: false };
+  for (let i = CFG.zero; i < argv.length; i += 1) {
+    const tok = argv[i];
+    if (tok === "--verbose") {
+      out.verbose = true;
+      continue;
+    }
+    if (tok === undefined || !tok.startsWith("--")) return null;
+    const key = tok.slice(2);
+    const val = argv[i + 1];
+    if (!PIXEL_FLAGS.has(key) || val === undefined || val.startsWith("--")) return null;
+    if (key === "query") {
+      out.queries.push(val);
+    } else if (key === "served") {
+      out.served = val;
+    } else if (key === "shots") {
+      out.shots = val;
+    } else {
+      out.config = val;
+    }
+    i += 1;
+  }
+  return out.served === undefined && out.shots === undefined && out.config === undefined ? null : out;
+}
+export async function runPixels(argv: readonly string[]): Promise<number> {
+  const parsed = parsePixelArgs(argv);
+  if (parsed === null) return printUsage(CHECK, USAGE);
+  let cfg: PixelConfig = {};
+  if (parsed.config !== undefined) {
+    const loaded = readJsonObj(parsed.config);
+    if (!loaded.ok) return printResult(CHECK, [`pixels: ${loaded.err}`], REASONS_TAIL);
+    cfg = loaded.value as PixelConfig;
+  }
+  const merged: PixelConfig = { ...cfg, ...(parsed.served !== undefined ? { page: parsed.served } : {}), ...(parsed.shots !== undefined ? { shots: parsed.shots } : {}), ...(parsed.queries.length > CFG.zero ? { queries: parsed.queries } : {}), ...(parsed.verbose ? { verbose: true } : {}) };
+  if (merged.page === undefined && merged.shots === undefined) return printResult(CHECK, ["pixels: config names no page and no shots"], REASONS_TAIL);
+  if (merged.queries !== undefined && !Array.isArray(merged.queries)) return printResult(CHECK, ["pixels: queries is not an array"], REASONS_TAIL);
+  const reasons: string[] = [];
+  try {
+    for (const reason of await runPixelProof(merged)) reasons.push(`pixels: ${reason}`);
+  } catch (err) {
+    reasons.push(`pixels: ${err instanceof Error ? err.message : String(err)}`);
+  }
   return printResult(CHECK, reasons, REASONS_TAIL);
 }
 export async function runCheck(argv: readonly string[]): Promise<number> {
   const [sub, ...rest] = argv;
+  if (sub === "pixels") return runPixels(rest);
   const flags = parseFlags(rest);
   if (flags === null) return printUsage(CHECK, USAGE);
   if (sub === "publish") return runPublish(flags);
```
