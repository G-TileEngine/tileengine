# Step Checks r2b — Shared Pixel Proof & Check B Parts 6–7 (`--pixels`, `--ui`)

**Step id:** `checks-r2b` (`r1`)
**Branch:** `step/checks-r2b-chatA`
**Hand-back:** `handback/step-checks-r2b/r1/HANDBACK.md`

## Scope

Build the shared play-stage pixel proof (`tools/checks/pixel-proof.ts`, reusable by Check C `pixels` in `r3b`) and wire Check B Part 6 (`--pixels`) and Part 7 (`--ui`) into `tools/checks/kit-presend.ts`, plus unit and acceptance tests (`tests/tools/checks-pixel-proof.test.ts`) and `tests/FLOOR` bump (`1596` -> `1599`).

### 1. `tools/checks/pixel-proof.ts`
- CLI: `node tools/checks/pixel-proof.ts --page <dir-or-url> [--query <q>]... [--shots <dir>] [--config <json>] [--verbose]`
- Reuses `printResult`, `printUsage`, `REASONS_TAIL` from `./report.ts`. Exit codes: `0` PASS, `1` FAIL, `2` usage/input error.
- Pure-Node PNG RGBA/RGB decoder (`decodePng`) using `node:zlib` `inflateSync` (PNG filter types 0–4), handling both live headless Chrome screenshots and saved `--shots <dir>` PNGs with zero new dependencies.
- Six invariants (each emits a named FAIL reason carrying viewport and query; `--verbose` prints measured numbers, default prints PASS/FAIL lines only):
  1. **Units above floor (`units-above-floor`):** expected unit regions (or interior board band) hold accent pixels above threshold while empty floor regions stay within speck allowance.
  2. **Full-bleed framing (`full-bleed`, `edge-cut`):** `leftGutterPx === 0`, `rightGutterPx === 0`, `bottomBgRows === 0` on full-bleed stages, and no idle unit accent pixels cut at screen edges.
  3. **Text and bars (`text-and-bars`):** visible HUD plates, buttons, bars, and badges stay inside viewport bounds and do not overlap pairwise.
  4. **Canvas sizing (`canvas-sizing`):** `#board` backing width and height match CSS size times configured scale (default `1`, matching H1 backing === CSS size; or `"device"` for DPR).
  5. **Motion (`motion`):** before vs during a shake/lunge/recoil beat (default `.ch-skill` -> `.ch-end` on `preset=combat-demo`), board pixels change by at least `minDiffPx` while HUD rects stay put (`<= 0.5 px` delta).
  6. **Earlier presets & map sizes:** defaults to `preset=combat-demo`, `preset=roam-demo`, `preset=combat-demo&frame=vertical`, and default play-stage `""`, plus any `mapSizes` listed in `--config`, across `360×800` DPR 3, `360×800` DPR 1, and `390×844` DPR 3 (headless Chrome with touch).
- Shared Maker UI runner (`runMakerUi`) checks all five Part 7 rules across the three viewports:
  - **(a) Sheets:** no nested `section.sheet.studio`, positioned at `(0,0)` full width, `scrollWidth <= clientWidth`.
  - **(b) Tap targets:** every visible button/chip/wedge `>= 44×44` CSS px, inside viewport, not occluded at edges via `elementFromPoint`.
  - **(c) Dock:** visible dock slots evenly sized within `2 px` and non-overlapping.
  - **(d) Radial wheel:** CDP touch-hold (`~800 ms`) opens wheel, stays open after finger lift (synthesized click does not close it), and closes on a later real tap outside.
  - **(e) Radial actions:** drives wedge action (and optional target) to completion and verifies `doneSelector`.

### 2. `tools/checks/kit-presend.ts`
- Adds `--pixels <json>` (Part 6) and `--ui <json>` (Part 7), tagging every failure `pixels: ...` or `ui: ...`.
- Guards all file reads, JSON parses, missing selectors, and Playwright timeouts cleanly so bad inputs or missing targets emit tagged reasons with exit `1` and never throw uncaught stack traces or drop earlier reasons.

### 3. `tests/tools/checks-pixel-proof.test.ts` & `tests/FLOOR`
- Reuses `encodePng` from `tools/art-bake/png.ts` for deterministic PNG fixtures.
- Covers all six Part 6 planted faults by name, `--shots` positive/negative CLI & API checks, malformed JSON handling, and all four Part 7 planted Maker UI faults in headless Chrome when `PLAYWRIGHT_CORE` is exported (passes `npm run green` cleanly with or without `PLAYWRIGHT_CORE`).
- Updates `tests/FLOOR` from `1596` to `1599`.

## Rework v2 (QA must-fixes M1–M2)

- **M1:** a `--pixels` config that names neither `page` nor `shots` (for example `{}`) now fails with `pixels: config names no page and no shots` and exit `1`. A `queries` value that is not an array fails with `pixels: queries is not an array`.
- **M2:** the default dock selector is `.dock, .dock6, .toolbar.dock6, [data-dock]`, so the Maker bottom dock `<nav class="toolbar dock6">` is checked without a `dockSelector` override.
- Tests for both are folded into the existing three tests, so `FLOOR` stays `1599`. Counted size stays `398` (`+393 -5`).

## Decisions

- **PNG decoder:** pure-Node `decodePng` using `node:zlib` `inflateSync` (supporting 8-bit RGB/RGBA and PNG filters 0–4) so both live screenshots and saved `--shots` PNG files decode identically in Node with zero extra dependencies.
- **Named defaults (`DEF` in `tools/checks/pixel-proof.ts`, Law 12):** `bgR=16`, `bgG=20`, `bgB=32`, `bgTol=10`, `botRatio=0.98`, `satMin=45`, `valMin=110`, `minAccent=200`, `minUnitAccent=120`, `maxFloorSpecks=24`, `maxEdgeAccent=4`, `minDiffPx=50`, `diffTol=24`, `hudTol=0.5`, `boxTol=1`, `tapMin=44`, `dockTol=2`, `holdMs=800`, `waitMs=420`, `beatMs=180`, `clickWaitMs=160`, `scale=1`, `outPt={x:4,y:4}`, `queries=["preset=combat-demo","preset=roam-demo","preset=combat-demo&frame=vertical",""]`, `viewports=[360x800@3, 360x800@1, 390x844@3]`.
- **DOM typing inside `page.evaluate`:** local minimal `DomRect`/`DomEl`/`DomWin` interfaces avoid `/// <reference lib="dom" />` so root `tsconfig.json` (non-DOM) stays clean alongside `tools/tsconfig.json`.
- **Empty pixels config (M1):** `runPixelProof` returns `config names no page and no shots` when both `page` and `shots` are absent, and `queries is not an array` when `queries` is present but not an array. `kit-presend` prefixes both with `pixels:`.
- **Default dock selector (M2):** `DEF.dockSel` is `.dock, .dock6, .toolbar.dock6, [data-dock]`.
- **Legacy `#banner` exclusion:** `DEF.hudSel` uses `button:not(#banner)` so the default play-stage's transient turn-start banner does not false-positive against `#recentre`.

## Out of scope / do not touch

- Defer Check C (`tools/checks/qa-verify.ts`, `r3` and `r3b`).
- Zero edits to `src/`, `tools/play-stage/`, `tools/maker/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/`, `package.json`, or the 6 permanent pins.

## Files

| Path | Action | Lines | Blob SHA |
| --- | --- | ---: | --- |
| `tests/FLOOR` | update | 1 | `bf907913c676376a128ebd476555acbc5eef7fd7` |
| `tests/tools/checks-pixel-proof.test.ts` | add | 68 | `b3d4476f1b67820ee34cfaecb128c442004c9cd4` |
| `tools/checks/kit-presend.ts` | update | 283 | `47cefc9408a41bb23d9adafd2e61cb4fdba3858a` |
| `tools/checks/pixel-proof.ts` | add | 307 | `877ae80f72f696a89a21dfac3bc0c15fe5d3ce98` |

**Done means:**
- `bash scripts/step-size.sh 516a1269040c2c9c748a80cc513ab92f889e4a22` <= `400` (`398` changed lines, `+393 -5`).
- `npx tsc -p tools/tsconfig.json --noEmit` exits 0 with no output.
- `TMPDIR=/tmp npm run green` exits 0 (`1599 pass / 0 fail`, `FLOOR 1599`, `check:diff findings: 0`, `eslint 0`, `depcruise 0`).
- `node --test tests/tools/checks-box-paths.test.ts tests/tools/checks-kit-presend.test.ts tests/tools/checks-pixel-proof.test.ts` passes `17/17`.
- `b2s` smoke on a non-zero port: `37 ok`, `SMOKE PASS`.
- Live `node tools/checks/pixel-proof.ts --page <built play-stage>` prints `pixel-proof PASS`, and live `kit-presend.ts --pixels ... --ui ...` passes on clean fixtures and fails by name with exit `1` on bad/planted fixtures.

## Base

- Build on main `516a1269040c2c9c748a80cc513ab92f889e4a22` (`FLOOR 1596`). If main has moved only by docs commits, or by the docs-only push of this kit, build on that commit. Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-checks-r2b.md`. Never build on a later main that has other work.
- Branch `step/checks-r2b-chatA`. Never push to main.

## Reference diff (EA trial tree `3e55d9fd` on `516a1269`; full diff)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 00e37d6..bf90791 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1596
+1599
diff --git a/tests/tools/checks-pixel-proof.test.ts b/tests/tools/checks-pixel-proof.test.ts
new file mode 100644
index 0000000..b3d4476
--- /dev/null
+++ b/tests/tools/checks-pixel-proof.test.ts
@@ -0,0 +1,68 @@
+import assert from "node:assert/strict";
+import { spawnSync } from "node:child_process";
+import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { encodePng } from "../../tools/art-bake/png.ts";
+import { analyzeImage, checkCanvasSizing, checkLayout, checkMotion, decodePng, runMakerUi, runPixelProof, type RgbaImage } from "../../tools/checks/pixel-proof.ts";
+const ROOT = fileURLToPath(new URL("../..", import.meta.url));
+const makePng = (w: number, h: number, fill: (x: number, y: number) => [number, number, number, number]): Buffer => encodePng(w, h, Uint8Array.from({ length: w * h * 4 }, (_, i) => fill(Math.floor(i / 4) % w, Math.floor(i / (4 * w)))[i % 4] as number));
+const makeImg = (w: number, h: number, fill: (x: number, y: number) => [number, number, number, number]): RgbaImage => decodePng(makePng(w, h, fill)) as RgbaImage;
+function withTemp(fn: (dir: string) => void | Promise<void>): Promise<void> {
+  const dir = mkdtempSync(join(assert.ok(process.env.TMPDIR) === undefined ? String(process.env.TMPDIR) : "", "checks-pp-"));
+  return Promise.resolve(fn(dir)).finally(() => rmSync(dir, { recursive: true, force: true }));
+}
+test("PNG decoder & Part 6 planted faults fail by name", () => {
+  const clean = makeImg(80, 80, (x, y) => x >= 30 && x < 50 && y >= 30 && y < 50 ? [40, 220, 255, 255] : [60, 70, 80, 255]);
+  assert.deepEqual(analyzeImage(clean).reasons, []);
+  const underFloor = makeImg(80, 80, () => [60, 70, 80, 255]);
+  assert.ok(analyzeImage(underFloor).reasons.some((r) => r.includes("units-above-floor")));
+  const sideGutter = makeImg(80, 80, (x, y) => x < 10 ? [16, 20, 32, 255] : x >= 30 && x < 50 && y >= 30 && y < 50 ? [40, 220, 255, 255] : [60, 70, 80, 255]);
+  assert.ok(analyzeImage(sideGutter).reasons.some((r) => r.includes("side gutter")));
+  const edgeCut = makeImg(80, 80, (x, y) => x < 2 && y >= 30 && y < 50 ? [255, 60, 60, 255] : x >= 30 && x < 50 && y >= 30 && y < 50 ? [40, 220, 255, 255] : [60, 70, 80, 255]);
+  assert.ok(analyzeImage(edgeCut).reasons.some((r) => r.includes("edge-cut")));
+  assert.ok(checkLayout([{ id: "dmg", x: 10, y: 10, width: 60, height: 24 }, { id: "hp", x: 40, y: 15, width: 60, height: 20 }], { width: 360, height: 800 }).some((r) => r.includes("overlap")));
+  assert.match(String(checkCanvasSizing(180, 400, 360, 800)), /canvas-sizing/);
+  assert.equal(checkCanvasSizing(360, 800, 360, 800), null);
+  const hud = [{ id: "bar", x: 10, y: 10, width: 100, height: 44 }];
+  assert.ok(checkMotion(clean, clean, hud, hud).some((r) => r.includes("board changed 0 px")));
+  assert.deepEqual(checkMotion(clean, underFloor, hud, hud), []);
+});
+test("bad inputs and --shots folder emit tagged reasons without crashing", async () => {
+  await withTemp(async (dir) => {
+    writeFileSync(join(dir, "good.png"), makePng(80, 80, (x, y) => x >= 30 && x < 50 && y >= 30 && y < 50 ? [40, 220, 255, 255] : [60, 70, 80, 255]));
+    assert.deepEqual(await runPixelProof({ shots: dir }), []);
+    assert.ok((await runPixelProof({ shots: join(dir, "missing") })).some((r) => r.includes("cannot read folder")));
+    writeFileSync(join(dir, "bad.json"), "{nope");
+    assert.ok((await runMakerUi(join(dir, "bad.json"))).some((r) => r.includes("malformed JSON")));
+    assert.ok((await runPixelProof({})).includes("config names no page and no shots"));
+    assert.ok((await runPixelProof({ page: dir, queries: "preset=combat-demo" as unknown as string[] })).includes("queries is not an array"));
+    const cli = spawnSync("node", ["tools/checks/pixel-proof.ts", "--shots", dir], { cwd: ROOT, encoding: "utf8" });
+    assert.equal(cli.status, 0);
+    assert.match(cli.stdout, /^pixel-proof PASS/);
+  });
+});
+test("Part 7 planted Maker UI faults fail by name in Chrome", async () => {
+  if (!process.env.PLAYWRIGHT_CORE) return;
+  await withTemp(async (dir) => {
+    const vp = [{ width: 360, height: 800, dpr: 1 }];
+    const cases: [string, string, string, boolean][] = [
+      ["nested", "<section class='sheet studio'><section class='sheet studio'></section></section>", "nested section.sheet.studio", false],
+      ["chip40", "<button class='chip' style='width:40px;height:40px'>X</button>", "tap-target", false],
+      ["wheelclick", "<div id='t' style='width:80px;height:80px;margin:80px'></div><div id='w' style='display:none;position:fixed;left:100px;top:100px;width:90px;height:90px'></div><script>let tm;t.ontouchstart=()=>{tm=setTimeout(()=>{w.style.display='block'},200)};t.ontouchend=()=>{clearTimeout(tm);w.style.display='none'};</script>", "wheel closed after finger lift", true],
+      ["unfinished", "<div id='t' style='width:80px;height:80px;margin:80px'></div><div id='w' style='display:none;position:fixed;left:100px;top:100px;width:90px;height:90px'><button id='a' style='width:48px;height:48px'>M</button></div><script>let tm;t.ontouchstart=()=>{tm=setTimeout(()=>{w.style.display='block'},200)};t.ontouchend=()=>{clearTimeout(tm)};document.addEventListener('touchstart',(e)=>{if(!t.contains(e.target)&&!w.contains(e.target))w.style.display='none'});</script>", "radial-action: did not finish", true],
+    ];
+    for (const [name, html, expectErr, hasRad] of cases) {
+      const p = join(dir, `${name}.html`);
+      writeFileSync(p, `<!doctype html><style>body{margin:0}.sheet.studio{position:fixed;left:0;top:0;width:100vw;height:100vh}</style><body>${html}</body>`);
+      const cp = join(dir, `${name}.json`);
+      writeFileSync(cp, JSON.stringify({ page: p, viewports: vp, ...(hasRad ? { radial: { holdSelector: "#t", holdMs: 300, wheelSelector: "#w", actionSelector: "#a", doneSelector: "#done" } } : {}) }));
+      const errs = await runMakerUi(cp);
+      assert.ok(errs.some((e) => e.includes(expectErr)), `${name}: ${errs.join("; ")}`);
+    }
+    writeFileSync(join(dir, "dock6.html"), "<!doctype html><style>body{margin:0}nav.toolbar.dock6{display:flex;position:fixed;left:0;right:0;bottom:0}nav.toolbar.dock6 button{height:48px}</style><body><nav class='toolbar dock6'><button style='width:48px'>Paint</button><button style='width:90px;margin-left:-20px'>Erase</button></nav></body>");
+    writeFileSync(join(dir, "dock6.json"), JSON.stringify({ page: join(dir, "dock6.html"), viewports: vp }));
+    assert.ok((await runMakerUi(join(dir, "dock6.json"))).some((e) => e.includes("dock: uneven slot widths")), "dock6 default selector");
+  });
+});
diff --git a/tools/checks/kit-presend.ts b/tools/checks/kit-presend.ts
index 28aea23..47cefc9 100644
--- a/tools/checks/kit-presend.ts
+++ b/tools/checks/kit-presend.ts
@@ -8,13 +8,14 @@ import { basename, dirname, extname, join, normalize, relative, resolve, sep } f
 import { fileURLToPath } from "node:url";
 import { hunks, law12, rule8, rule8Hunk } from "../../scripts/check-diff.ts";
 import { collectHits } from "./box-paths.ts";
+import { type PixelConfig, readJsonObj, runMakerUi, runPixelProof } from "./pixel-proof.ts";
 import { EXIT_PASS, printResult, printUsage, REASONS_TAIL } from "./report.ts";
 export const CHECK = "kit-presend";
-const USAGE = "--kit <dir> --paste <file> --guide <file> [--cap 400] [--file-mode 444] [--dir-mode 755] [--credit <csv>] [--smoke <script>] [--pages <json>] [--regressions <json>] [--out <dir>]";
-const FLAGS = new Set(["--kit", "--paste", "--guide", "--cap", "--file-mode", "--dir-mode", "--credit", "--smoke", "--pages", "--regressions", "--out"]);
+const USAGE = "--kit <dir> --paste <file> --guide <file> [--cap 400] [--file-mode 444] [--dir-mode 755] [--credit <csv>] [--smoke <script>] [--pages <json>] [--regressions <json>] [--pixels <json>] [--ui <json>] [--out <dir>]";
+const FLAGS = new Set(["--kit", "--paste", "--guide", "--cap", "--file-mode", "--dir-mode", "--credit", "--smoke", "--pages", "--regressions", "--pixels", "--ui", "--out"]);
 const DEF = { cap: 400, fileMode: 0o444, dirMode: 0o755, mask: 0o777, tol: 2, waitMs: 350, zero: 0, empty: "", root: "/", sel: "#board", pw: "playwright-core", mime: "application/octet-stream", vp: { width: 360, height: 800 }, credits: ["via CoS", "via Chief Of Staff", "via Chief of Staff"], noMatch: [] as readonly string[], noHits: [] as readonly { path: string; line: number; text: string }[] } as const;
 const MIME: Record<string, string> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".wasm": "application/wasm" };
-export type ParsedArgs = { kit: string; paste: string; guide: string; cap: number; fileMode: number; dirMode: number; credits: string[]; smoke: string | undefined; pages: string | undefined; regressions: string | undefined; out: string | undefined };
+export type ParsedArgs = { kit: string; paste: string; guide: string; cap: number; fileMode: number; dirMode: number; credits: string[]; smoke: string | undefined; pages: string | undefined; regressions: string | undefined; pixels: string | undefined; ui: string | undefined; out: string | undefined };
 type Locked = { rel: string; full: string; sha: string; lines: number };
 type PwPage = { on: (e: string, cb: (a: unknown) => void) => void; goto: (u: string, o: Record<string, unknown>) => Promise<void>; waitForTimeout: (ms: number) => Promise<void>; locator: (s: string) => { count: () => Promise<number>; first: () => { boundingBox: (o?: { timeout: number }) => Promise<{ x: number; y: number; width: number; height: number } | null> } }; screenshot: (o: Record<string, unknown>) => Promise<Buffer>; evaluate: <T>(fn: (arg: { b64: string; tol: number }) => Promise<T>, arg: { b64: string; tol: number }) => Promise<T> };
 const sha256 = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
@@ -50,7 +51,7 @@ export function parseArgs(argv: readonly string[]): ParsedArgs | null {
   const dirMode = opts.has("--dir-mode") ? Number.parseInt(opts.get("--dir-mode") ?? DEF.empty, 8) : DEF.dirMode;
   const credits = opts.has("--credit") ? (opts.get("--credit") ?? DEF.empty).split(",").map((s) => s.trim()).filter(Boolean) : [...DEF.credits];
   if (!kit || !paste || !guide || !Number.isFinite(cap) || cap <= 0 || Number.isNaN(fileMode) || Number.isNaN(dirMode)) return null;
-  return { kit, paste, guide, cap, fileMode, dirMode, credits, smoke: opts.get("--smoke"), pages: opts.get("--pages"), regressions: opts.get("--regressions"), out: opts.get("--out") };
+  return { kit, paste, guide, cap, fileMode, dirMode, credits, smoke: opts.get("--smoke"), pages: opts.get("--pages"), regressions: opts.get("--regressions"), pixels: opts.get("--pixels"), ui: opts.get("--ui"), out: opts.get("--out") };
 }
 function walkModes(dir: string, fileMode: number, dirMode: number, reasons: string[]): void {
   const gotDir = lstatSync(dir).mode & DEF.mask;
@@ -249,6 +250,14 @@ async function checkRegressions(filePath: string, reasons: string[]): Promise<vo
     add(reasons, !res.missing && item.check === "no-console-errors" && res.errors.length > 0, `regressions: ${String(item.name)}: ${res.errors[0] ?? DEF.empty}`);
   }
 }
+async function checkPixels(configPath: string, reasons: string[]): Promise<void> {
+  const loaded = readJsonObj(configPath);
+  if (!loaded.ok) {
+    reasons.push(`pixels: ${loaded.err}`);
+    return;
+  }
+  for (const r of await runPixelProof(loaded.value as PixelConfig)) reasons.push(`pixels: ${r}`);
+}
 export async function runCheck(argv: readonly string[]): Promise<number> {
   const args = parseArgs(argv);
   const [guideBuf, pasteBuf] = args !== null ? [readSafe(args.guide), readSafe(args.paste)] : [null, null];
@@ -259,6 +268,10 @@ export async function runCheck(argv: readonly string[]): Promise<number> {
   await (args.smoke !== undefined ? checkSmoke(args.smoke, reasons) : Promise.resolve());
   await (args.pages !== undefined ? checkPages(args.pages, reasons) : Promise.resolve());
   await (args.regressions !== undefined ? checkRegressions(args.regressions, reasons) : Promise.resolve());
+  await (args.pixels !== undefined ? checkPixels(args.pixels, reasons) : Promise.resolve());
+  if (args.ui !== undefined) {
+    for (const r of await runMakerUi(args.ui)) reasons.push(`ui: ${r}`);
+  }
   const code = printResult(CHECK, reasons, REASONS_TAIL);
   if (code === EXIT_PASS) {
     for (const line of [...[...locked.values()].map((e) => `${e.sha}  ${relative(process.cwd(), e.full)}`), `${sha256(guideBuf)}  ${args.guide}`, `${sha256(pasteBuf)}  ${args.paste}`]) console.log(line);
diff --git a/tools/checks/pixel-proof.ts b/tools/checks/pixel-proof.ts
new file mode 100644
index 0000000..877ae80
--- /dev/null
+++ b/tools/checks/pixel-proof.ts
@@ -0,0 +1,307 @@
+import { lstatSync, readdirSync, readFileSync } from "node:fs";
+import { createServer } from "node:http";
+import { createRequire } from "node:module";
+import { basename, dirname, extname, join, normalize, resolve, sep } from "node:path";
+import { fileURLToPath } from "node:url";
+import { inflateSync } from "node:zlib";
+import { printResult, printUsage, REASONS_TAIL } from "./report.ts";
+export const CHECK = "pixel-proof";
+const USAGE = "--page <dir-or-url> [--query <q>]... [--shots <dir>] [--config <json>] [--verbose]";
+const DEF = {
+  zero: 0, one: 1, two: 2, empty: "", root: "/", pw: "playwright-core", mime: "application/octet-stream",
+  bgR: 16, bgG: 20, bgB: 32, bgTol: 10, botRatio: 0.98, satMin: 45, valMin: 110, minAccent: 200, minUnitAccent: 120,
+  maxFloorSpecks: 24, maxEdgeAccent: 4, minDiffPx: 50, diffTol: 24, hudTol: 0.5, boxTol: 1, tapMin: 44, dockTol: 2,
+  holdMs: 800, waitMs: 420, beatMs: 180, clickWaitMs: 160, scale: 1, outPt: { x: 4, y: 4 },
+  dockSel: ".dock, .dock6, .toolbar.dock6, [data-dock]", tapSel: "button, [role='button'], .chip, .wedge",
+  hudSel: "button:not(#banner), .ch-plate, .ch-orb, .ch-badge, .hud-plate, [data-hud], .hp-bar, .dmg-pop",
+  noStr: [] as readonly string[], noReg: [] as readonly Region[], combatClicks: [".ch-skill", ".ch-end"] as readonly string[],
+  queries: ["preset=combat-demo", "preset=roam-demo", "preset=combat-demo&frame=vertical", ""] as readonly string[],
+  viewports: [{ width: 360, height: 800, dpr: 3 }, { width: 360, height: 800, dpr: 1 }, { width: 390, height: 844, dpr: 3 }] as readonly Viewport[],
+} as const;
+const MIME: Record<string, string> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".wasm": "application/wasm" };
+export type Viewport = { readonly width: number; readonly height: number; readonly dpr: number };
+export type RgbaImage = { readonly w: number; readonly h: number; readonly data: Uint8Array };
+export type Box = { readonly id: string; readonly x: number; readonly y: number; readonly width: number; readonly height: number };
+export type Region = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
+export type AnalyzeOpts = { fullBleed?: boolean | undefined; minAccent?: number | undefined; minUnitAccent?: number | undefined; maxFloorSpecks?: number | undefined; maxEdgeAccent?: number | undefined; unitRegions?: readonly Region[] | undefined; floorRegions?: readonly Region[] | undefined };
+export type PixelConfig = { page?: string | undefined; shots?: string | undefined; queries?: readonly string[] | undefined; mapSizes?: readonly string[] | undefined; viewports?: readonly Viewport[] | undefined; fullBleed?: boolean | undefined; dprScale?: number | "device" | undefined; minAccent?: number | undefined; minDiffPx?: number | undefined; motionClicks?: readonly string[] | undefined; verbose?: boolean | undefined };
+export type UiConfig = { page: string; query?: string | undefined; viewports?: readonly Viewport[] | undefined; dockSelector?: string | undefined; radial?: { holdSelector: string; holdMs?: number | undefined; wheelSelector: string; outsidePoint?: { x: number; y: number } | undefined; actionSelector?: string | undefined; targetSelector?: string | undefined; doneSelector?: string | undefined } | undefined };
+type PwCdp = { send: (m: string, p?: Record<string, unknown>) => Promise<unknown> };
+type PwPage = { goto: (u: string, o: Record<string, unknown>) => Promise<void>; waitForTimeout: (ms: number) => Promise<void>; locator: (s: string) => { count: () => Promise<number>; first: () => { boundingBox: (o?: { timeout: number }) => Promise<{ x: number; y: number; width: number; height: number } | null>; click: (o?: { timeout: number }) => Promise<void> } }; screenshot: (o: Record<string, unknown>) => Promise<Buffer>; evaluate: <T, A>(fn: (a: A) => T, a: A) => Promise<T> };
+type PwCtx = { newPage: () => Promise<PwPage>; newCDPSession: (p: PwPage) => Promise<PwCdp>; close: () => Promise<void> };
+type DomRect = { left: number; top: number; right: number; bottom: number; width: number; height: number };
+type DomEl = { id: string; className: string; tagName: string; textContent: string | null; scrollWidth: number; clientWidth: number; width?: number; height?: number; children: ArrayLike<DomEl>; contains: (o: DomEl | null) => boolean; getBoundingClientRect: () => DomRect };
+type DomWin = { document: { querySelector: (s: string) => DomEl | null; querySelectorAll: (s: string) => ArrayLike<DomEl>; elementFromPoint: (x: number, y: number) => DomEl | null }; getComputedStyle: (e: DomEl) => { display: string; visibility: string; opacity: string } };
+const pushIf = (out: string[], cond: boolean, msg: string): void => void (cond ? out.push(msg) : undefined);
+const readSafe = (p: string): Buffer | null => {
+  try {
+    return readFileSync(p);
+  } catch {
+    return null;
+  }
+};
+export function readJsonObj(path: string): { ok: true; value: Record<string, unknown> } | { ok: false; err: string } {
+  const buf = readSafe(path);
+  if (buf === null) return { ok: false, err: `cannot read ${path}` };
+  try {
+    const p: unknown = JSON.parse(buf.toString("utf8"));
+    return typeof p === "object" && p !== null && !Array.isArray(p) ? { ok: true, value: p as Record<string, unknown> } : { ok: false, err: `${path} is not a JSON object` };
+  } catch {
+    return { ok: false, err: `malformed JSON in ${path}` };
+  }
+}
+const bgAt = (img: RgbaImage, x: number, y: number): boolean => Math.abs(Number(img.data[(y * img.w + x) * 4]) - DEF.bgR) <= DEF.bgTol && Math.abs(Number(img.data[(y * img.w + x) * 4 + 1]) - DEF.bgG) <= DEF.bgTol && Math.abs(Number(img.data[(y * img.w + x) * 4 + 2]) - DEF.bgB) <= DEF.bgTol;
+const isAccent = (r: number, g: number, b: number): boolean => Math.max(r, g, b) >= DEF.valMin && Math.max(r, g, b) - Math.min(r, g, b) >= DEF.satMin;
+const paeth = (a: number, b: number, c: number): number => Math.abs(b - c) <= Math.abs(a - c) && Math.abs(b - c) <= Math.abs(a + b - c - c) ? a : Math.abs(a - c) <= Math.abs(a + b - c - c) ? b : c;
+export function decodePng(buf: Buffer): RgbaImage | null {
+  try {
+    if (buf.length < 33 || buf.readUInt32BE(0) !== 0x89504e47) return null;
+    let [w, h, ct, off] = [0, 0, 0, 8];
+    const chunks: Buffer[] = [];
+    for (let done = false; !done && off + 8 <= buf.length; ) {
+      const [len, type, data] = [buf.readUInt32BE(off), buf.toString("ascii", off + 4, off + 8), buf.subarray(off + 8, off + 8 + buf.readUInt32BE(off))];
+      off += 12 + len;
+      [w, h, ct] = type === "IHDR" ? [data.readUInt32BE(0), data.readUInt32BE(4), Number(data[9])] : [w, h, ct];
+      chunks.push(...(type === "IDAT" ? [data] : []));
+      done = type === "IEND";
+    }
+    const [bpp, raw] = [ct === 6 ? 4 : ct === 2 ? 3 : 0, w > 0 && h > 0 && (ct === 6 || ct === 2) && chunks.length > 0 ? inflateSync(Buffer.concat(chunks)) : null];
+    const stride = w * bpp;
+    if (raw === null || raw.length < h * (stride + 1)) return null;
+    const [out, prev, cur] = [new Uint8Array(w * h * 4), new Uint8Array(stride), new Uint8Array(stride)];
+    for (let y = 0; y < h; y++) {
+      const [base, f] = [y * (stride + 1), Number(raw[y * (stride + 1)])];
+      for (let i = 0; i < stride; i++) cur[i] = (Number(raw[base + 1 + i]) + (f === 1 ? (i >= bpp ? Number(cur[i - bpp]) : 0) : f === 2 ? Number(prev[i]) : f === 3 ? ((i >= bpp ? Number(cur[i - bpp]) : 0) + Number(prev[i])) >> 1 : f === 4 ? paeth(i >= bpp ? Number(cur[i - bpp]) : 0, Number(prev[i]), i >= bpp ? Number(prev[i - bpp]) : 0) : 0)) & 255;
+      prev.set(cur);
+      for (let x = 0; x < w; x++) out.set([Number(cur[x * bpp]), Number(cur[x * bpp + 1]), Number(cur[x * bpp + 2]), bpp === 4 ? Number(cur[x * bpp + 3]) : 255], (y * w + x) * 4);
+    }
+    return { w, h, data: out };
+  } catch {
+    return null;
+  }
+}
+function countAccentIn(img: RgbaImage, r: Region): number {
+  const norm = r.x <= 1 && r.w <= 1 && r.y <= 1 && r.h <= 1;
+  const [x0, y0, x1, y1] = [Math.max(0, Math.floor(norm ? r.x * img.w : r.x)), Math.max(0, Math.floor(norm ? r.y * img.h : r.y)), Math.min(img.w, Math.ceil(norm ? (r.x + r.w) * img.w : r.x + r.w)), Math.min(img.h, Math.ceil(norm ? (r.y + r.h) * img.h : r.y + r.h))];
+  let n = 0;
+  for (let p = y0 * img.w; p < y1 * img.w; p++) n += (p % img.w) >= x0 && (p % img.w) < x1 && isAccent(Number(img.data[p * 4]), Number(img.data[p * 4 + 1]), Number(img.data[p * 4 + 2])) ? 1 : 0;
+  return n;
+}
+export function analyzeImage(img: RgbaImage, opts: AnalyzeOpts = {}): { leftGutterPx: number; rightGutterPx: number; bottomBgRows: number; accentPx: number; edgeCutPx: number; reasons: string[] } {
+  const [reasons, y0, y1] = [[] as string[], Math.floor(img.h * 0.3), Math.floor(img.h * 0.7)];
+  let [leftGutterPx, rightGutterPx, bottomBgRows] = [img.w, img.w, 0];
+  for (let y = y0; y < y1; y++) {
+    let [lx, rx] = [0, 0];
+    while (lx < img.w && bgAt(img, lx, y)) lx += 1;
+    while (rx < img.w && bgAt(img, img.w - 1 - rx, y)) rx += 1;
+    [leftGutterPx, rightGutterPx] = [Math.min(leftGutterPx, lx), Math.min(rightGutterPx, rx)];
+  }
+  for (let y = img.h - 1, hit = true; hit && y >= 0; y--) {
+    let bg = 0;
+    for (let x = 0; x < img.w; x++) bg += bgAt(img, x, y) ? 1 : 0;
+    hit = bg / Math.max(DEF.one, img.w) >= DEF.botRatio;
+    bottomBgRows += hit ? 1 : 0;
+  }
+  const [bandH, minAcc, minUnit, maxFloor, maxEdge] = [Math.max(DEF.one, y1 - y0), opts.minAccent ?? DEF.minAccent, opts.minUnitAccent ?? DEF.minUnitAccent, opts.maxFloorSpecks ?? DEF.maxFloorSpecks, opts.maxEdgeAccent ?? DEF.maxEdgeAccent];
+  const [accentPx, edgeCutPx] = [countAccentIn(img, { x: 0, y: y0, w: img.w, h: bandH }), countAccentIn(img, { x: 0, y: y0, w: DEF.two, h: bandH }) + countAccentIn(img, { x: Math.max(DEF.zero, img.w - DEF.two), y: y0, w: DEF.two, h: bandH })];
+  for (const [idx, reg] of (opts.unitRegions ?? DEF.noReg).entries()) pushIf(reasons, countAccentIn(img, reg) < minUnit, `units-above-floor: unit[${String(idx)}] below ${String(minUnit)} accent px`);
+  pushIf(reasons, (opts.unitRegions ?? DEF.noReg).length === 0 && accentPx < minAcc, `units-above-floor: accentPx ${String(accentPx)} < ${String(minAcc)}`);
+  for (const [idx, reg] of (opts.floorRegions ?? DEF.noReg).entries()) pushIf(reasons, countAccentIn(img, reg) > maxFloor, `units-above-floor: empty floor[${String(idx)}] has ${String(countAccentIn(img, reg))} accent px`);
+  pushIf(reasons, opts.fullBleed !== false && (leftGutterPx > DEF.zero || rightGutterPx > DEF.zero), `full-bleed: side gutter L=${String(leftGutterPx)} R=${String(rightGutterPx)}`);
+  pushIf(reasons, opts.fullBleed !== false && bottomBgRows > DEF.zero, `full-bleed: bottomBgRows=${String(bottomBgRows)}`);
+  pushIf(reasons, edgeCutPx > maxEdge, `edge-cut: ${String(edgeCutPx)} accent px at screen edge`);
+  return { leftGutterPx, rightGutterPx, bottomBgRows, accentPx, edgeCutPx, reasons };
+}
+export function checkLayout(boxes: readonly Box[], vp: { readonly width: number; readonly height: number }): string[] {
+  const reasons: string[] = [];
+  for (const b of boxes) pushIf(reasons, b.x < -DEF.boxTol || b.y < -DEF.boxTol || b.x + b.width > vp.width + DEF.boxTol || b.y + b.height > vp.height + DEF.boxTol, `text-and-bars: ${b.id} outside viewport`);
+  boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => pushIf(reasons, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > DEF.boxTol && Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > DEF.boxTol, `text-and-bars: overlap ${a.id} and ${b.id}`)));
+  return reasons;
+}
+export const checkCanvasSizing = (bw: number, bh: number, cssW: number, cssH: number, scale: number = DEF.scale): string | null => Math.abs(bw - Math.round(cssW * scale)) <= DEF.boxTol && Math.abs(bh - Math.round(cssH * scale)) <= DEF.boxTol ? null : `canvas-sizing: backing ${String(bw)}x${String(bh)} != expected ${String(Math.round(cssW * scale))}x${String(Math.round(cssH * scale))}`;
+export function checkMotion(before: RgbaImage, after: RgbaImage, hudA: readonly Box[], hudB: readonly Box[], minDiff: number = DEF.minDiffPx): string[] {
+  const reasons: string[] = [];
+  let diff = 0;
+  for (let i = 0; i < Math.min(before.data.length, after.data.length); i += 4) diff += Math.abs(Number(before.data[i]) - Number(after.data[i])) + Math.abs(Number(before.data[i + 1]) - Number(after.data[i + 1])) + Math.abs(Number(before.data[i + 2]) - Number(after.data[i + 2])) > DEF.diffTol ? 1 : 0;
+  pushIf(reasons, diff < minDiff, `motion: board changed ${String(diff)} px < ${String(minDiff)}`);
+  hudA.slice(0, hudB.length).forEach((a, i) => pushIf(reasons, Math.max(Math.abs(a.x - (hudB[i] as Box).x), Math.abs(a.y - (hudB[i] as Box).y), Math.abs(a.width - (hudB[i] as Box).width), Math.abs(a.height - (hudB[i] as Box).height)) > DEF.hudTol, `motion: hud ${a.id} shifted`));
+  return reasons;
+}
+async function withViewports(pageTarget: string, viewports: readonly Viewport[], reasons: string[], run: (baseUrl: string, vp: Viewport, ctx: PwCtx, page: PwPage) => Promise<void>): Promise<void> {
+  let [baseUrl, closeSrv] = [pageTarget, async (): Promise<void> => Promise.resolve()];
+  if (!/^https?:\/\//.test(pageTarget)) {
+    let st: { isDirectory: () => boolean };
+    try {
+      st = lstatSync(pageTarget);
+    } catch {
+      return void reasons.push(`page: missing ${pageTarget}`);
+    }
+    const [root, entry] = [resolve(st.isDirectory() ? pageTarget : dirname(pageTarget)), st.isDirectory() ? "index.html" : basename(pageTarget)];
+    const srv = createServer((req, res) => {
+      const full = resolve(root, normalize(decodeURIComponent((req.url ?? DEF.root).split("?")[0] ?? DEF.root)).replace(/^\/+/, DEF.empty) || entry);
+      const body = full === root || full.startsWith(root + sep) ? readSafe(full) : null;
+      res.writeHead(body === null ? 404 : 200, { "content-type": MIME[extname(full)] ?? DEF.mime });
+      res.end(body ?? DEF.empty);
+    });
+    await new Promise<void>((res) => srv.listen(DEF.zero, "127.0.0.1", () => res()));
+    [baseUrl, closeSrv] = [`http://127.0.0.1:${String((srv.address() as { port: number }).port)}/${entry}`, () => new Promise<void>((res) => srv.close(() => res()))];
+  }
+  let browser: { newContext: (o: Record<string, unknown>) => Promise<PwCtx>; close: () => Promise<void> } | undefined;
+  try {
+    const [pw, chrome] = [process.env.PLAYWRIGHT_CORE ?? DEF.pw, process.env.CHROME ?? process.env.CHROME_PATH];
+    const base = pw.endsWith("/") ? pw : `${pw}/`;
+    browser = await (createRequire(base)(`${base}index.js`) as { chromium: { launch: (o: Record<string, unknown>) => Promise<{ newContext: (o: Record<string, unknown>) => Promise<PwCtx>; close: () => Promise<void> }> } }).chromium.launch(chrome !== undefined ? { headless: true, executablePath: chrome } : { headless: true });
+    for (const vp of viewports) {
+      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.dpr, hasTouch: true });
+      await run(baseUrl, vp, ctx, await ctx.newPage());
+      await ctx.close();
+    }
+  } catch (err) {
+    reasons.push(`browser: ${err instanceof Error ? err.message : String(err)}`);
+  } finally {
+    await browser?.close();
+    await closeSrv();
+  }
+}
+const readHudBoxes = (page: PwPage): Promise<Box[]> => page.evaluate((sel) => ((w) => Array.from(w.document.querySelectorAll(sel)).filter((el) => w.getComputedStyle(el).display !== "none" && w.getComputedStyle(el).visibility !== "hidden" && w.getComputedStyle(el).opacity !== "0" && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0).filter((el, _i, arr) => !arr.some((o) => o !== el && el.contains(o))).map((el, i) => ({ id: `${(el.id || el.className || el.tagName).toString().slice(0, 24)}#${String(i)}`, x: el.getBoundingClientRect().left, y: el.getBoundingClientRect().top, width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height })))(globalThis as unknown as DomWin), DEF.hudSel);
+async function touchHold(cdp: PwCdp, page: PwPage, x: number, y: number, ms: number, midCheck?: () => Promise<boolean>): Promise<boolean> {
+  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y, id: DEF.one }] });
+  await (ms > 0 ? page.waitForTimeout(ms) : Promise.resolve());
+  const mid = midCheck !== undefined ? await midCheck() : true;
+  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
+  return mid;
+}
+export async function runPixelProof(cfg: PixelConfig): Promise<string[]> {
+  const reasons: string[] = [];
+  if (cfg.shots !== undefined) {
+    let files: string[];
+    try {
+      files = readdirSync(cfg.shots).filter((f) => f.toLowerCase().endsWith(".png")).sort();
+    } catch {
+      return [`shots: cannot read folder ${cfg.shots}`];
+    }
+    pushIf(reasons, files.length === 0, `shots: no PNG files in ${cfg.shots}`);
+    for (const f of files) {
+      const img = decodePng(readSafe(join(cfg.shots, f)) ?? Buffer.alloc(DEF.zero));
+      const res = img === null ? null : analyzeImage(img, { fullBleed: cfg.fullBleed, minAccent: cfg.minAccent });
+      pushIf(reasons, res === null, `shots/${f}: invalid PNG`);
+      reasons.push(...(res === null ? [] : res.reasons.map((r) => `shots/${f}: ${r}`)));
+      void (cfg.verbose && res !== null && img !== null ? console.log(`[shots/${f}] ${String(img.w)}x${String(img.h)} L=${String(res.leftGutterPx)} R=${String(res.rightGutterPx)} bot=${String(res.bottomBgRows)} acc=${String(res.accentPx)}`) : undefined);
+    }
+  }
+  if (cfg.page === undefined) return cfg.shots === undefined ? ["config names no page and no shots"] : reasons;
+  if (cfg.queries !== undefined && !Array.isArray(cfg.queries)) return [...reasons, "queries is not an array"];
+  const [queries, vps] = [[...(cfg.queries !== undefined && cfg.queries.length > 0 ? cfg.queries : DEF.queries), ...(cfg.mapSizes ?? DEF.noStr)], cfg.viewports !== undefined && cfg.viewports.length > 0 ? cfg.viewports : DEF.viewports];
+  await withViewports(cfg.page, vps, reasons, async (baseUrl, vp, _ctx, page) => {
+    for (const q of queries) {
+      const tag = `${String(vp.width)}x${String(vp.height)}@${String(vp.dpr)} [${q || "default"}]`;
+      await page.goto(q ? `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}${q.replace(/^\?/, DEF.empty)}` : baseUrl, { waitUntil: "load" });
+      await page.waitForTimeout(DEF.waitMs);
+      const box = (await page.locator("#board").count()) === 0 ? null : await page.locator("#board").first().boundingBox({ timeout: DEF.waitMs }).catch(() => null);
+      if (box === null || box.width <= 0 || box.height <= 0) {
+        reasons.push(`${tag}: #board missing or hidden`);
+        continue;
+      }
+      const [dims, hudA, pngA] = [await page.evaluate((z) => ({ bw: (globalThis as unknown as DomWin).document.querySelector("#board")?.width ?? z, bh: (globalThis as unknown as DomWin).document.querySelector("#board")?.height ?? z }), DEF.zero), await readHudBoxes(page), decodePng(await page.screenshot({ clip: box }))];
+      const sizeErr = checkCanvasSizing(dims.bw, dims.bh, box.width, box.height, cfg.dprScale === "device" ? vp.dpr : cfg.dprScale ?? DEF.scale);
+      pushIf(reasons, sizeErr !== null, `${tag}: ${sizeErr ?? DEF.empty}`);
+      reasons.push(...checkLayout(hudA, vp).map((r) => `${tag}: ${r}`));
+      const res = pngA === null ? null : analyzeImage(pngA, { fullBleed: cfg.fullBleed ?? (box.height >= vp.height - 10), minAccent: cfg.minAccent });
+      pushIf(reasons, res === null, `${tag}: screenshot decode failed`);
+      reasons.push(...(res === null ? [] : res.reasons.map((r) => `${tag}: ${r}`)));
+      void (cfg.verbose && res !== null ? console.log(`[${tag}] board=${String(dims.bw)}x${String(dims.bh)} L=${String(res.leftGutterPx)} R=${String(res.rightGutterPx)} bot=${String(res.bottomBgRows)} acc=${String(res.accentPx)}`) : undefined);
+      const clicks = cfg.motionClicks ?? (q.includes("combat-demo") ? DEF.combatClicks : DEF.noStr);
+      if (clicks.length === 0 || pngA === null) continue;
+      let okClick = true;
+      for (const sel of clicks) {
+        okClick = okClick && (await page.locator(sel).count()) > 0 && (await page.locator(sel).first().click({ timeout: DEF.waitMs }).then(() => true, () => false));
+        await page.waitForTimeout(DEF.beatMs);
+      }
+      const pngB = okClick ? decodePng(await page.screenshot({ clip: box })) : null;
+      pushIf(reasons, !okClick || pngB === null, `${tag}: motion trigger failed`);
+      reasons.push(...(pngB !== null ? checkMotion(pngA, pngB, hudA, await readHudBoxes(page), cfg.minDiffPx).map((r) => `${tag}: ${r}`) : []));
+    }
+  });
+  return reasons;
+}
+export async function runMakerUi(configPath: string): Promise<string[]> {
+  const loaded = readJsonObj(configPath);
+  if (!loaded.ok) return [loaded.err];
+  const cfg = loaded.value as unknown as UiConfig;
+  if (typeof cfg.page !== "string") return [`invalid UI config ${configPath}`];
+  const [reasons, vps] = [[] as string[], cfg.viewports !== undefined && cfg.viewports.length > 0 ? cfg.viewports : DEF.viewports];
+  await withViewports(cfg.page, vps, reasons, async (baseUrl, vp, ctx, page) => {
+    const [tag, q] = [`${String(vp.width)}x${String(vp.height)}@${String(vp.dpr)}`, cfg.query ?? DEF.empty];
+    await page.goto(q ? `${baseUrl}?${q.replace(/^\?/, DEF.empty)}` : baseUrl, { waitUntil: "load" });
+    await page.waitForTimeout(DEF.waitMs);
+    const domErrs = await page.evaluate((a) => {
+      const [w, errs] = [globalThis as unknown as DomWin, [] as string[]];
+      const vis = (el: DomEl): DomRect | null => w.getComputedStyle(el).display !== "none" && w.getComputedStyle(el).visibility !== "hidden" && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0 ? el.getBoundingClientRect() : null;
+      const add = (c: boolean, m: string): void => void (c ? errs.push(m) : undefined);
+      add(w.document.querySelectorAll("section.sheet.studio section.sheet.studio").length > 0, "sheets: nested section.sheet.studio");
+      for (const sh of Array.from(w.document.querySelectorAll("section.sheet.studio"))) {
+        const r = vis(sh);
+        if (r === null) continue;
+        add(Math.abs(r.left) > 1 || Math.abs(r.top) > 1 || Math.abs(r.width - a.w) > 2 || sh.scrollWidth > sh.clientWidth + 1, "sheets: bad bounds or horizontal overflow");
+      }
+      for (const el of Array.from(w.document.querySelectorAll(a.tapSel))) {
+        const r = vis(el);
+        if (r === null) continue;
+        const label = (el.id || el.textContent || el.tagName).trim().slice(0, 20);
+        add(r.width < a.tapMin - 0.5 || r.height < a.tapMin - 0.5, `tap-target: ${label} is ${r.width.toFixed(0)}x${r.height.toFixed(0)} < ${String(a.tapMin)}`);
+        add(r.left < -1 || r.top < -1 || r.right > a.w + 1 || r.bottom > a.h + 1, `tap-target: ${label} outside viewport`);
+        for (const [px, py] of [[r.left + 4, r.top + 4], [r.right - 4, r.bottom - 4]] as [number, number][]) add(w.document.elementFromPoint(px, py) !== null && w.document.elementFromPoint(px, py) !== el && !el.contains(w.document.elementFromPoint(px, py)) && !(w.document.elementFromPoint(px, py) as DomEl).contains(el), `tap-target: ${label} occluded at edge`);
+      }
+      const dock = w.document.querySelector(a.dockSel);
+      const kids = dock === null ? [] : Array.from(dock.children).map((c) => c.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0);
+      for (let i = 1; i < kids.length; i++) {
+        add(Math.abs((kids[i - 1] as DomRect).width - (kids[i] as DomRect).width) > a.dockTol, "dock: uneven slot widths");
+        add((kids[i - 1] as DomRect).right > (kids[i] as DomRect).left + 1 && Math.min((kids[i - 1] as DomRect).bottom, (kids[i] as DomRect).bottom) > Math.max((kids[i - 1] as DomRect).top, (kids[i] as DomRect).top) + 1, "dock: overlapping slots");
+      }
+      return errs;
+    }, { w: vp.width, h: vp.height, tapMin: DEF.tapMin, dockTol: DEF.dockTol, tapSel: DEF.tapSel, dockSel: cfg.dockSelector ?? DEF.dockSel });
+    reasons.push(...domErrs.map((e) => `${tag}: ${e}`));
+    if (cfg.radial === undefined) return;
+    const [rad, cdp] = [cfg.radial, await ctx.newCDPSession(page)];
+    const holdBox = await page.locator(rad.holdSelector).first().boundingBox({ timeout: DEF.waitMs }).catch(() => null);
+    const wheelUp = async (): Promise<boolean> => (await page.locator(rad.wheelSelector).first().boundingBox({ timeout: DEF.beatMs }).catch(() => null)) !== null;
+    if (holdBox === null) return void reasons.push(`${tag}: radial: missing hold target ${rad.holdSelector}`);
+    const [hx, hy, ms, out] = [holdBox.x + holdBox.width / DEF.two, holdBox.y + holdBox.height / DEF.two, rad.holdMs ?? DEF.holdMs, rad.outsidePoint ?? DEF.outPt];
+    const openHold = await touchHold(cdp, page, hx, hy, ms, wheelUp);
+    await page.waitForTimeout(DEF.clickWaitMs);
+    const staysOpen = await wheelUp();
+    pushIf(reasons, !openHold, `${tag}: radial: wheel did not open on touch-hold`);
+    pushIf(reasons, openHold && !staysOpen, `${tag}: radial: wheel closed after finger lift`);
+    await touchHold(cdp, page, out.x, out.y, DEF.zero);
+    await page.waitForTimeout(DEF.clickWaitMs);
+    pushIf(reasons, staysOpen && (await wheelUp()), `${tag}: radial: outside tap did not close wheel`);
+    if (rad.actionSelector === undefined) return;
+    await touchHold(cdp, page, hx, hy, ms);
+    await page.waitForTimeout(DEF.clickWaitMs);
+    await page.locator(rad.actionSelector).first().click({ timeout: DEF.waitMs }).catch(() => undefined);
+    await (rad.targetSelector !== undefined ? page.locator(rad.targetSelector).first().click({ timeout: DEF.waitMs }).catch(() => undefined) : Promise.resolve());
+    await page.waitForTimeout(DEF.clickWaitMs);
+    pushIf(reasons, rad.doneSelector !== undefined && (await page.locator(rad.doneSelector).count()) === 0, `${tag}: radial-action: did not finish (${rad.doneSelector ?? DEF.empty})`);
+  });
+  return reasons;
+}
+export function parseArgs(argv: readonly string[]): PixelConfig | null {
+  const [queries, kv] = [[] as string[], new Map<string, string>()];
+  let verbose = false;
+  for (let i = 0; i < argv.length; i++) {
+    const [f, v] = [argv[i], argv[i + 1]];
+    if (f === "--verbose") {
+      verbose = true;
+      continue;
+    }
+    if (f === undefined || v === undefined || v.startsWith("--") || !["--page", "--shots", "--config", "--query"].includes(f)) return null;
+    void (f === "--query" ? queries.push(v) : kv.set(f, v));
+    i += 1;
+  }
+  const loaded = kv.has("--config") ? readJsonObj(kv.get("--config") ?? DEF.empty) : { ok: true as const, value: {} as Record<string, unknown> };
+  if (!loaded.ok) return null;
+  const merged: PixelConfig = { ...(loaded.value as PixelConfig), ...(kv.has("--page") ? { page: kv.get("--page") } : {}), ...(kv.has("--shots") ? { shots: kv.get("--shots") } : {}), ...(queries.length > 0 ? { queries } : {}), ...(verbose ? { verbose } : {}) };
+  return merged.page === undefined && merged.shots === undefined ? null : merged;
+}
+export const runCheck = async (argv: readonly string[]): Promise<number> => parseArgs(argv) === null ? printUsage(CHECK, USAGE) : printResult(CHECK, await runPixelProof(parseArgs(argv) as PixelConfig), REASONS_TAIL);
+void (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1] ? runCheck(process.argv.slice(2)).then((code) => (process.exitCode = code)) : undefined);
```
