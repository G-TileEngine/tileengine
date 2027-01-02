# Step W-2t (r1) — Companion Phone Trial Page for W-2

- **Phase / Tier:** Phase 1c.4, Tier 1 (companion trial step for W-2 per `docs/maker/steps/step-w-2.md` §3a, proposed W2-R7)
- **Kind:** Non-UI tools + tests only (phone trial page for W-2; zero `src/**` changes, zero Maker editor UI changes)
- **Docs base:** `origin/main` `c71c037de4880acc1cf8f04b098a5b63c2152162` (parent `4d841e1f`; includes `docs/maker/steps/step-w-2.md` and W-2 wording update)
- **Code base (stacked on W-2):** `origin/main` `c71c037d` + W-2 reference diff -> W-2 base tree `8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653` (note: on `4d841e1f` before `c71c037d`, W-2's trial tree was `2a397c5c1fd35d97d3e1a63b9076efc6ca550876`). **Builder base rule:** Fetch and verify W-2, then branch from the W-2 tip, which includes W-2's handback/step-w-2/r1/, by running this single command; stop if it fails: `bash -c 'git fetch origin +refs/heads/step/w-2-r1-chatA:refs/remotes/origin/step/w-2-r1-chatA && P="$(git rev-parse "origin/step/w-2-r1-chatA~1^{tree}")" && echo "parent tree: $P" && [ "$P" = 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653 ] && git diff --quiet --no-renames 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653 origin/step/w-2-r1-chatA -- . ":(exclude)handback/step-w-2/r1/" && echo "W-2 base OK: tip differs from 8ab3c18b only under handback/step-w-2/r1/" && git switch -c step/w-2t-r1-chatA refs/remotes/origin/step/w-2-r1-chatA'`. Do not compare the W-2 tip's whole tree to 8ab3c18b. W-2t's diff and handback/step-w-2t/r1/changed-files.txt list only W-2t's six files relative to the W-2 tip, excluding handback/step-w-2/; leave W-2's hand-back untouched.
- **Branch:** `step/w-2t-r1-chatA` (push only to this branch; never to `main`)
- **Hand-back:** `handback/step-w-2t/r1/HANDBACK.md`, `handback/step-w-2t/r1/changed-files.txt`, `handback/step-w-2t/r1/stat.txt`
- **Reference trial tree:** `270e7f096398f3ebbbc4684a1d6d0c40be838eaa` (W-2t applied to W-2 base tree 8ab3c18b; when applying W-2t to the W-2 tip, all files outside handback/step-w-2/r1/ must match this tree; on 2462340f plus W-2t the full tree is `e01a26acf3a80bda454f0617297bd34009437135`)
- **Size:** 6 files changed, `+346 -1` = **347 counted lines** under QA G7 (within target `<= 350` and hard cap `400`; no split required)
- **New `tests/FLOOR`:** `1855` (+3 tests in `tests/tools/w-2-trial.test.ts` on top of W-2's `1852`)

---

## 1. Goal & Scope

Build the standalone phone trial page `tools/w-2-trial/` required by `docs/maker/steps/step-w-2.md` §3a so the CEO can run the LOCKED gated portrait phone rows for W-2 before W-2 merges.

### Proposed Rulings (W2T-R1 through W2T-R4)
- **W2T-R1 (Single driver & Law 19 isolation):** `tools/w-2-trial/trial.ts` loads before `tools/play-stage/page.js`, holds `#board` aside until `load` so `page.js` never starts a second driver, and runs the one shared `createDriver` loop from `src/runtime/host/raf-driver.ts` with zero per-sprite timers.
- **W2T-R2 (Fixture packaging by reference, PPL-R14):** `tools/w-2-trial/build.ts` reads `tests/fixtures/w-2/walk-map.json` and `tests/fixtures/w-1a/synthetic-clips.json` from the repo at build time and writes them into `out/project/files.js`, recording their SHA-256 digests in `trial.json`. No fixture data is copied into git.
- **W2T-R3 (Full-bleed portrait floor & 4-direction loop):** A repeating 32×32 slate floor backdrop (`repeat: "both"`) fills 100% of every portrait viewport (`390×844` DPR 3, `360×800` DPR 3, `360×800` DPR 1) with zero side gutters and zero dark bottom rows. Character pixels vary with walk phase; between the kit PNGs and the served shots, only full-bleed/floor checks are compared. Pixel checks run full-bleed (never `"fullBleed": false`). Units walk a continuous 4-direction loop (`E -> S -> W -> N`) on the one shared clock.
- **W2T-R4 (F3c-b2t readout reuse):** `tools/w-2-trial/model.ts` reuses `tools/f3c-b-trial/gate.ts` (`DROP_PCT`, `dropOk`, `dropText`) and `tools/f3c-trial/table.ts` (`DROP`, `FLOOR`, `CAP_MS`, `dropped`, `ends`, `stats`) and prints frames, p95, dropped (count and %), probe p50, setup frames excluding context init and the first graded frame, and browser label (`Chrome` or `Android WebView`).

---

## 2. Spec Trace (`step-w-2.md` §3a Items 1–9 -> Code -> Test)

| §3a Item | Code Location | Test / Check |
|---|---|---|
| 1. `tools/w-2-trial/build.ts` modelled on `tools/f3c-b-trial/build.ts`, dev build, trial script before page, references `walk-map.json` + `synthetic-clips.json`, writes `trial.json` | `tools/w-2-trial/build.ts` | `tests/tools/w-2-trial.test.ts` Test 1 |
| 2. Bakes synthetic clip recipe into packed atlas via W-1's `createRecipeAtlasCache`, draws through W-2's packed-frame path (`assetOf`) | `tools/w-2-trial/trial.ts` | `tools/w-2-trial/served.ts` (`packedFrames >= 3`, 36×28 walk rect, draws >= 2) |
| 3. Units walk in all four directions in a loop on the one shared clock; zero per-sprite timers (Law 19) | `tools/w-2-trial/model.ts` (`walkUnitsAt`), `tools/w-2-trial/trial.ts` | `tests/tools/w-2-trial.test.ts` Test 2 |
| 4. Timing table reuses F3c-b2t readout (frames, p95, dropped count/%, probe p50, setup frames excluding context init and the first graded frame, browser label) | `tools/w-2-trial/model.ts` (`formatReadout`, `browserLabel`), `tools/w-2-trial/trial.ts` | `tests/tools/w-2-trial.test.ts` Test 3 + `served.ts` |
| 5. Served check confirms walking units draw from packed frames before publishing | `tools/w-2-trial/served.ts` | Run on built folder at 390×844 DPR 3, 360×800 DPR 3, 360×800 DPR 1 |
| 6. Zero `src/**` changes (tools and tests only) | 0 files under `src/**` | `git diff --name-only -- src` empty |
| 7. Publishing: CoS builds from W-2t builder head and publishes at gh-pages `w-2/` only after CEO's typed OK | Publishing rule (§3 below) | CoS publish gate |
| 8. Size <= 350 target, 400 hard cap | 347 counted lines (+346 -1) | `bash scripts/step-size.sh` |
| 9. Full-bleed pixel checks (NO `"fullBleed": false` anywhere) | `tools/w-2-trial/served.ts`, `tools/w-2-trial/trial.ts` | `kit-presend --pixels` full-bleed PASS |

---

## 3. Publishing & CEO Phone-Run Checklist (§3b Match)

- **Publishing:** Chief Of Staff builds the page from W-2t's builder head (`node tools/w-2-trial/build.ts <out> <head>`), runs the served check (`node tools/w-2-trial/served.ts <out>`), and publishes it to gh-pages `w-2/` (`https://g-tileengine.github.io/tileengine/w-2/`) **only after the CEO's typed OK**. Nobody publishes without that OK.
- **CEO phone-run checklist (portrait only, matching the real page):**
  1. Hold the phone **portrait**.
  2. Open `https://g-tileengine.github.io/tileengine/w-2/` on **Samsung Galaxy S21 Ultra — Chrome** (**GATED**).
  3. Watch the two characters walk around the tiled floor in all four directions. Do not tap or rotate while the timed row runs (~11 seconds, >= 600 frames).
  4. When the dark readout box appears at the bottom, copy and paste the 4 lines (`W-2t · Chrome ...`, `gates: ...`, `setup frames: ...`, `walk 600 | ...`) into chat.
  5. Repeat on **Red Magic 9 Pro — Game Space stock Browser** (**GATED**; confirm the first line says `Android WebView`).
  6. Optional: repeat on **Red Magic 9 Pro — Chrome** (report-only).
  7. Pass bars (both gated rows, max 1 rerun per device): `p95 ≤ 8.3 ms`, `dropped ≤ 1%`, `probe p50 ≤ 2.0 ms`, setup frames excluding context init and the first graded frame `≤ 8.0 ms`.
  8. W-2's merge waits on both gated rows passing.

---

## 4. Permanent Pins (Must Stay Untouched)

All 7 permanent pins remain untouched (`git diff` empty on each):
1. `tools/art-bake/body.ts`
2. `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`
3. `src/types/core-types.ts`
4. `.dependency-cruiser.cjs`
5. `package.json`
6. `package-lock.json`
7. `scripts/check-law.sh`

---

## 5. Done Means & Gates

- `./node_modules/.bin/tsc --noEmit` exit 0
- `./node_modules/.bin/tsc -p tools/tsconfig.json --noEmit` exit 0
- `./node_modules/.bin/depcruise --config .dependency-cruiser.cjs src tools` exit 0 (0 violations)
- `./node_modules/.bin/eslint --max-warnings 0 .` exit 0
- `node scripts/check-diff.ts` exit 0 (0 findings, Rule 8 & Law 12 clean)
- `bash scripts/check-law.sh` and `bash scripts/check-state.sh` exit 0
- `bash scripts/step-size.sh` `<= 400` (reference is 347 counted lines, `<= 350` target)
- `npm run green` exit 0 with `tests/FLOOR = 1855`
- `b2s` smoke: 37 ok, check 11 at 0 resizes
- `f4b1` smoke: 14 ok
- A2-1k parity: demo-map bakes and existing recipe bakes/lint/Roll 4 byte-identical against base
- Served check (`node tools/w-2-trial/served.ts <built-dir>`) exit 0 at `390×844 DPR 3`, `360×800 DPR 3`, `360×800 DPR 1`, full-bleed (no `fullBleed: false`), readout verified
- `git diff --name-only -- src` empty (zero `src/**` changes)

### Out of Scope
- Zero changes to `src/**` or `tools/play-stage/**`
- Zero Maker editor UI changes
- No publishing to `gh-pages` by the builder (CoS publishes only after CEO's typed OK)

---

## 6. Files Table (W-2 Base `8ab3c18b` -> Trial `270e7f09`)

| File | Base Blob SHA | Trial Blob SHA |
|---|---|---|
| `tests/FLOOR` | `881d98605260cb4f56d790d9febddd7f2a09057a` | `7dbf0f4f643e253b20152948f6328f8c91a66e1c` |
| `tests/tools/w-2-trial.test.ts` | `(new)` | `6aa8694addb0d243197a456c2a311dfa16dc137a` |
| `tools/w-2-trial/build.ts` | `(new)` | `e4e5bcb8f6867a32937d185c44ad06cc6ffd4384` |
| `tools/w-2-trial/model.ts` | `(new)` | `04efebeda3476d0c59c835a04a910d4087f65b73` |
| `tools/w-2-trial/served.ts` | `(new)` | `376612e24245cce1e8016f0e02b8e80ee50a79aa` |
| `tools/w-2-trial/trial.ts` | `(new)` | `25a73e4a9ba7d960e7f8dbfecb6464dedf013d30` |

---

## 7. Reference Diff (Byte-Identical to `w-2t-reference.diff`)

```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 881d986..7dbf0f4 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1852
+1855
diff --git a/tests/tools/w-2-trial.test.ts b/tests/tools/w-2-trial.test.ts
new file mode 100644
index 0000000..6aa8694
--- /dev/null
+++ b/tests/tools/w-2-trial.test.ts
@@ -0,0 +1,35 @@
+import assert from "node:assert/strict";
+import { mkdtempSync, readFileSync, rmSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { test } from "node:test";
+import { build, SYNTHETIC_CLIPS, WALK_MAP } from "../../tools/w-2-trial/build.ts";
+import { browserLabel, formatReadout, walkUnitsAt } from "../../tools/w-2-trial/model.ts";
+
+const ZERO = 0;
+
+test("W-2t build packages walk-map and synthetic-clips by reference, loads trial before page, and writes trial.json", () => {
+  const out = mkdtempSync(join(tmpdir(), "w2t-build-"));
+  try {
+    const body = build(out, "0".repeat(40)), meta = JSON.parse(body) as { fixtures: { walkMap: string; syntheticClips: string }; files: Record<string, string> };
+    const html = readFileSync(join(out, "index.html"), "utf8"), files = readFileSync(join(out, "project/files.js"), "utf8");
+    assert.deepEqual([meta.fixtures.walkMap, meta.fixtures.syntheticClips], [WALK_MAP, SYNTHETIC_CLIPS]);
+    assert.equal(html.includes('data-game="project/files.js"') && html.indexOf("tools/w-2-trial/trial.js") < html.indexOf("tools/play-stage/page.js"), true);
+    assert.equal(files.includes("walk-map.json") && files.includes("synthetic-clips.json") && typeof meta.files["tools/w-2-trial/trial.js"] === "string", true);
+  } finally {
+    rmSync(out, { recursive: true, force: true });
+  }
+});
+
+test("W-2t walking loop covers all four directions on the one shared clock with no timers", () => {
+  const specs = [{ id: "walker", at: { c: 2, r: 2 } }, { id: "striker", at: { c: 4, r: 2 } }] as const;
+  assert.deepEqual([ZERO, 480, 960, 1440].map((t) => walkUnitsAt(specs, 6, 4, t)[ZERO]?.facing), ["E", "S", "W", "N"]);
+  const mid = walkUnitsAt(specs, 6, 4, 240);
+  assert.equal(mid[ZERO]?.action === "move" && (mid[ZERO]?.offset?.dx ?? ZERO) > ZERO && mid[ZERO]?.facing !== mid[1]?.facing, true);
+});
+
+test("W-2t readout formats frames, p95, dropped count/pct, probe p50, setup frames, and browser label", () => {
+  assert.deepEqual([browserLabel("Mozilla/5.0 (Linux; Android 14; NX769J; wv) AppleWebKit/537.36"), browserLabel("Mozilla/5.0 (Linux; Android 14; SM-G998B) Chrome/131.0")], ["Android WebView", "Chrome"]);
+  const text = formatReadout({ browser: "Android WebView", ua: "Mozilla/5.0 (Linux; Android 14; NX769J; wv)", dpr: 3, boardW: 1080, boardH: 2400, s: 6, panelMs: 16.7, frames: 600, ms: Array.from({ length: 600 }, () => 3.2), gaps: Array.from({ length: 600 }, () => 16.7), probeMs: [1.1, 1.2, 1.3], setupWorstMs: 4.5, ctxMs: 18.0, firstGradedMs: 6.2, capped: false, packedFrames: 3 });
+  assert.equal(text.includes("Android WebView") && text.includes("walk 600") && text.includes("p95 3.2") && text.includes("probe p50 1.2") && text.includes("dropped 0/600 0.0%") && text.includes("worst other setup frame 4.5 ms PASS") && text.includes("PASS"), true);
+});
diff --git a/tools/w-2-trial/build.ts b/tools/w-2-trial/build.ts
new file mode 100644
index 0000000..e4e5bcb
--- /dev/null
+++ b/tools/w-2-trial/build.ts
@@ -0,0 +1,53 @@
+import { execFileSync } from "node:child_process";
+import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
+import { dirname, join } from "node:path";
+import { fileURLToPath } from "node:url";
+import { build as play, refuse, ROOT, sha, toJs } from "../play-stage/build.ts";
+import { filesModule, markPage } from "../export/game.ts";
+import { FILES } from "../play-stage/game.ts";
+
+/** W-2t phone trial build (gh-pages subpath w-2/, published by CoS only with the CEO's typed OK): dev build of tools/play-stage, trial.js loaded before page.js, referencing tests/fixtures/w-2/walk-map.json and tests/fixtures/w-1a/synthetic-clips.json (PPL-R14). */
+export const WALK_MAP = "tests/fixtures/w-2/walk-map.json", SYNTHETIC_CLIPS = "tests/fixtures/w-1a/synthetic-clips.json";
+export const TRIAL = ["tools/w-2-trial/trial.ts", "tools/w-2-trial/model.ts", "tools/f3c-b-trial/gate.ts", "tools/f3c-trial/table.ts"] as const;
+export const TAG = '<script type="module" src="./tools/w-2-trial/trial.js"></script>';
+
+function compile(out: string, root: string, sums: Record<string, string>): void {
+  const queue: string[] = [...TRIAL], seen = new Set<string>();
+  while (queue.length > 0) {
+    const rel = queue.shift();
+    if (rel === undefined || seen.has(rel)) continue;
+    seen.add(rel);
+    const name = rel.endsWith(".json") ? `${rel}.js` : rel.replace(/\.ts$/, ".js"), dest = join(out, name);
+    if (!TRIAL.includes(rel as (typeof TRIAL)[number]) && existsSync(dest)) continue;
+    const raw = readFileSync(join(root, rel), "utf8");
+    const js = rel.endsWith(".json") ? `export default ${raw.trim()};\n` : toJs(rel, raw, (dep) => queue.push(dep));
+    mkdirSync(dirname(dest), { recursive: true });
+    writeFileSync(dest, js);
+    sums[name] = sha(js);
+  }
+}
+
+export function build(out: string, commit: string, root: string = ROOT): string {
+  play(out, commit, root, true);
+  const sums: Record<string, string> = {}, walkRaw = readFileSync(join(root, WALK_MAP), "utf8"), clipsRaw = readFileSync(join(root, SYNTHETIC_CLIPS), "utf8");
+  compile(out, root, sums);
+  const files = filesModule({ "walk-map.json": walkRaw, "synthetic-clips.json": clipsRaw });
+  mkdirSync(dirname(join(out, FILES)), { recursive: true });
+  writeFileSync(join(out, FILES), files);
+  sums[FILES] = sha(files);
+  const html = markPage(readFileSync(join(out, "index.html"), "utf8")).replace('<script type="module"', `${TAG}\n<script type="module"`);
+  writeFileSync(join(out, "index.html"), html);
+  const body = `${JSON.stringify({ commit, page: "tools/play-stage (dev build)", fixtures: { walkMap: WALK_MAP, walkMapSha: sha(walkRaw), syntheticClips: SYNTHETIC_CLIPS, syntheticClipsSha: sha(clipsRaw) }, files: { ...sums, "index.html": sha(html) } }, null, 2)}\n`;
+  writeFileSync(join(out, "trial.json"), body);
+  return body;
+}
+
+if (process.argv[1] === fileURLToPath(import.meta.url)) {
+  const out = process.argv[2], asked = process.argv[3], git = (...args: string[]): string => String(execFileSync("git", args, { encoding: "utf8", cwd: ROOT })), head = git("rev-parse", "HEAD").trim();
+  const why = out === undefined ? "usage: node tools/w-2-trial/build.ts <out folder> [commit, which must be HEAD]" : refuse(head, asked, git("status", "--porcelain", "--untracked-files=no"));
+  if (why !== null || out === undefined) {
+    console.error(why);
+    process.exit(1);
+  }
+  console.log(build(out, asked ?? head));
+}
diff --git a/tools/w-2-trial/model.ts b/tools/w-2-trial/model.ts
new file mode 100644
index 0000000..04efebe
--- /dev/null
+++ b/tools/w-2-trial/model.ts
@@ -0,0 +1,47 @@
+import type { SceneUnit } from "../../src/runtime/scene/world-scene.ts";
+import { DROP_PCT, dropOk, dropText } from "../f3c-b-trial/gate.ts";
+import { DROP, dropped, stats } from "../f3c-trial/table.ts";
+
+/** W-2t pure model: 4-direction walking loop on the one shared clock (Law 19), browser label, and F3c-b2t timing readout formatter. */
+export const GATE = { p95Ms: 8.3, droppedPct: DROP_PCT, probeP50Ms: 2.0, setupMs: 8.0 } as const;
+export const ASSET_ID = "synth_walker", LEG_MS = 480;
+const ZERO = 0, ONE = 1, TWO = 2, EMPTY = "", DEF_DIR = "E" as const, ZERO_PAIR: readonly [number, number] = [0, 0];
+const DIRS: readonly ("E" | "S" | "W" | "N")[] = ["E", "S", "W", "N"];
+const DELTA: readonly (readonly [number, number])[] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
+const CORNERS: readonly (readonly [number, number])[] = [[0, 0], [1, 0], [1, 1], [0, 1]];
+
+export type Doc = Record<string, unknown>;
+export type WalkUnitSpec = { readonly id: string; readonly at: { readonly c: number; readonly r: number } };
+export type WalkMapDoc = { readonly cols: number; readonly rows: number; readonly tile: { readonly w: number; readonly h: number }; readonly units: readonly WalkUnitSpec[] };
+export type ReadoutInput = { readonly browser: string; readonly ua: string; readonly dpr: number; readonly boardW: number; readonly boardH: number; readonly s: number; readonly panelMs: number; readonly frames: number; readonly ms: readonly number[]; readonly gaps: readonly number[]; readonly probeMs: readonly number[]; readonly setupWorstMs: number; readonly ctxMs: number; readonly firstGradedMs: number; readonly capped: boolean; readonly packedFrames: number };
+
+export const browserLabel = (ua: string): "Android WebView" | "Chrome" => (/;\s*wv\)/.test(ua) ? "Android WebView" : "Chrome");
+
+export function buildClipDoc(base: Doc): Doc {
+  const clips = base["clips"] as Record<string, Doc>, wd = clips["walk_down"] as Doc;
+  return { ...base, clips: { ...clips, walk_right: structuredClone(wd), walk_left: structuredClone(wd), walk_up: structuredClone(wd) } };
+}
+
+export function walkUnitsAt(specs: readonly WalkUnitSpec[], cols: number, rows: number, tMs: number): SceneUnit[] {
+  const maxC = Math.max(ONE, cols - TWO), maxR = Math.max(ONE, rows - TWO);
+  return specs.map((u, idx) => {
+    const phase = (Math.max(ZERO, tMs) + idx * LEG_MS) % (LEG_MS * DIRS.length), leg = Math.floor(phase / LEG_MS) % DIRS.length, frac = (phase % LEG_MS) / LEG_MS;
+    const c0 = Math.max(ONE, Math.min(maxC - ONE, u.at.c - ONE)), r0 = Math.max(ONE, Math.min(maxR - ONE, u.at.r - ONE));
+    const [cx, cy] = CORNERS[leg] ?? ZERO_PAIR, [dx, dy] = DELTA[leg] ?? ZERO_PAIR, facing = DIRS[leg] ?? DEF_DIR;
+    return { id: u.id, sprite: ASSET_ID, at: { c: c0 + cx, r: r0 + cy }, offset: { dx: dx * frac, dy: dy * frac }, facing, alive: true, action: "move" };
+  });
+}
+
+const f1 = (v: number): string => v.toFixed(1);
+
+export function formatReadout(d: ReadoutInput): string {
+  const f = stats(d.ms), g = d.gaps.slice(ONE), drop = dropped(g, DROP.panel * d.panelMs), probeP50 = d.probeMs.length === ZERO ? null : stats(d.probeMs).p50;
+  const setupOk = d.setupWorstMs <= GATE.setupMs, pass = f.p95 <= GATE.p95Ms && dropOk(drop, d.frames) && (probeP50 === null || probeP50 <= GATE.probeP50Ms) && setupOk && !d.capped && d.frames > ZERO;
+  const hz = d.panelMs > ZERO ? Math.round(1000 / d.panelMs) : ZERO;
+  return [
+    `W-2t · ${d.browser} · ${d.ua.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${d.dpr} · board ${d.boardW}x${d.boardH} s ${d.s} · packed frames ${d.packedFrames}`,
+    `gates: frame p95 <= ${GATE.p95Ms} ms, dropped <= ${GATE.droppedPct}%, probe p50 <= ${GATE.probeP50Ms} ms, setup (excl. context & first graded) <= ${GATE.setupMs} ms · panel ${f1(d.panelMs)} ms (${hz} Hz)`,
+    `setup frames: context ${f1(d.ctxMs)} ms (excluded), first graded ${f1(d.firstGradedMs)} ms (excluded), worst other setup frame ${f1(d.setupWorstMs)} ms ${setupOk ? "PASS" : "FAIL"}`,
+    `walk ${d.frames} | frame p50 ${f1(f.p50)} p95 ${f1(f.p95)} max ${f1(f.max)} | probe p50 ${probeP50 === null ? "n/a" : f1(probeP50)} ms | dropped ${dropText(drop, d.frames)} | ${pass ? "PASS" : "FAIL"}${d.capped ? " CAPPED" : EMPTY}`,
+  ].join("\n");
+}
diff --git a/tools/w-2-trial/served.ts b/tools/w-2-trial/served.ts
new file mode 100644
index 0000000..376612e
--- /dev/null
+++ b/tools/w-2-trial/served.ts
@@ -0,0 +1,81 @@
+import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
+import { createServer } from "node:http";
+import { createRequire } from "node:module";
+import { extname, join, normalize, resolve, sep } from "node:path";
+import { fileURLToPath } from "node:url";
+import { analyzeImage, decodePng } from "../checks/pixel-proof.ts";
+
+/** W-2t served check: confirms walking units draw from packed frames at 390x844 DPR 3, 360x800 DPR 3, and 360x800 DPR 1, passes full-bleed pixel-proof (never fullBleed: false), and checks the timing readout. */
+const MIME: Readonly<Record<string, string>> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".png": "image/png" };
+const VIEWPORTS = [{ name: "390x844-dpr3", width: 390, height: 844, dpr: 3 }, { name: "360x800-dpr3", width: 360, height: 800, dpr: 3 }, { name: "360x800-dpr1", width: 360, height: 800, dpr: 1 }] as const;
+const EMPTY = "", ZERO = 0, SLASH = "/", OCTET = "application/octet-stream", DEF_PW = "playwright-core";
+type TrialWin = { __w2trial?: { packedFrames: number; draws: () => number; frames: readonly { w: number; h: number }[]; table: () => string } };
+const note = (list: string[], bad: boolean, msg: string): void => void (bad ? list.push(msg) : undefined);
+
+export async function runServed(dir: string, shotOut?: string): Promise<{ ok: boolean; reasons: string[]; table: string }> {
+  const root = resolve(dir), reasons: string[] = [];
+  if (!existsSync(join(root, "trial.json")) || !existsSync(join(root, "index.html"))) return { ok: false, reasons: ["missing trial.json or index.html"], table: EMPTY };
+  const server = createServer((req, res) => {
+    const clean = (req.url ?? SLASH).split("?")[ZERO] ?? SLASH, rel = normalize(clean === SLASH ? "/index.html" : clean).replace(/^\/+/, EMPTY), full = resolve(root, rel);
+    if ((!full.startsWith(`${root}${sep}`) && full !== root) || !existsSync(full)) {
+      res.writeHead(404).end();
+      return;
+    }
+    res.writeHead(200, { "content-type": MIME[extname(full)] ?? OCTET }).end(readFileSync(full));
+  });
+  await new Promise<void>((ok) => server.listen(ZERO, "127.0.0.1", () => ok()));
+  const addr = server.address(), port = typeof addr === "object" && addr !== null ? addr.port : ZERO;
+  const { chromium } = createRequire(import.meta.url)(process.env["PLAYWRIGHT_CORE"] ?? DEF_PW) as { chromium: { launch: (o: Record<string, unknown>) => Promise<{ newContext: (o: Record<string, unknown>) => Promise<{ newPage: () => Promise<{ on: (e: string, cb: (x: unknown) => void) => void; goto: (u: string, o: Record<string, unknown>) => Promise<void>; waitForTimeout: (ms: number) => Promise<void>; evaluate: <T>(fn: () => T) => Promise<T>; screenshot: (o: Record<string, unknown>) => Promise<Buffer> }>; close: () => Promise<void> }>; close: () => Promise<void> }> } };
+  const browser = await chromium.launch({ executablePath: process.env["CHROME"] || undefined, headless: true, args: ["--no-sandbox"] });
+  let table = EMPTY;
+  try {
+    for (const vp of VIEWPORTS) {
+      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.dpr }), page = await ctx.newPage(), errs: string[] = [];
+      page.on("pageerror", (e) => errs.push(String(e)));
+      await page.goto(`http://127.0.0.1:${String(port)}/?hold=1`, { waitUntil: "load" });
+      await page.waitForTimeout(450);
+      const info = await page.evaluate(() => {
+        const w = (globalThis as unknown as TrialWin).__w2trial;
+        return { packed: w === undefined ? 0 : w.packedFrames, draws: w === undefined ? 0 : w.draws(), has36: (w === undefined ? [] : w.frames).some((f) => f.w === 36 && f.h === 28) };
+      });
+      note(reasons, errs.length > ZERO, `${vp.name}: pageerror ${errs.join("; ")}`);
+      note(reasons, info.packed < 3 || !info.has36 || info.draws < 2, `${vp.name}: packed check failed (${JSON.stringify(info)})`);
+      const png = await page.screenshot({ fullPage: false });
+      if (shotOut !== undefined) {
+        mkdirSync(shotOut, { recursive: true });
+        writeFileSync(join(shotOut, `w2t-${vp.name}.png`), png);
+      }
+      const img = decodePng(png), check = img === null ? null : analyzeImage(img, { fullBleed: true });
+      note(reasons, check === null, `${vp.name}: png decode failed`);
+      reasons.push(...(check === null ? [] : check.reasons.map((r) => `${vp.name}: ${r}`)));
+      await ctx.close();
+    }
+    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 }), page = await ctx.newPage();
+    await page.goto(`http://127.0.0.1:${String(port)}/?frames=20&minms=150`, { waitUntil: "load" });
+    for (let i = ZERO; i < 40 && table.length === ZERO; i += 1) {
+      await page.waitForTimeout(150);
+      table = await page.evaluate(() => {
+        const w = (globalThis as unknown as TrialWin).__w2trial;
+        return w === undefined ? "" : w.table();
+      });
+    }
+    note(reasons, !table.includes("frame p50") || !table.includes("probe p50") || !table.includes("dropped") || !table.includes("setup frames"), `readout missing fields: ${table}`);
+    await ctx.close();
+  } finally {
+    await browser.close();
+    server.close();
+  }
+  return { ok: reasons.length === ZERO, reasons, table };
+}
+
+if (process.argv[1] === fileURLToPath(import.meta.url)) {
+  const dir = process.argv[2], shots = process.argv[3];
+  if (dir === undefined) {
+    console.error("usage: node tools/w-2-trial/served.ts <built-dir> [shots-out-dir]");
+    process.exit(1);
+  }
+  void runServed(dir, shots).then((res) => {
+    console.log(JSON.stringify(res, null, 2));
+    process.exitCode = res.ok ? ZERO : 1;
+  });
+}
diff --git a/tools/w-2-trial/trial.ts b/tools/w-2-trial/trial.ts
new file mode 100644
index 0000000..25a73e4
--- /dev/null
+++ b/tools/w-2-trial/trial.ts
@@ -0,0 +1,129 @@
+import { createRecipeAtlasCache, type BakedAtlas } from "../../src/art/index.ts";
+import { createClock } from "../../src/core/clock/index.ts";
+import { SUN_STAGES } from "../../src/runtime/canvas/sun-gl.ts";
+import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
+import { fitView, type Pixels } from "../../src/runtime/render/index.ts";
+import { createSceneLink, type SceneWorld } from "../../src/runtime/scene/world-scene.ts";
+import { assetOf } from "../play-stage/art.ts";
+import { CAP_MS, FLOOR, ends, stats } from "../f3c-trial/table.ts";
+import { ASSET_ID, browserLabel, buildClipDoc, formatReadout, walkUnitsAt, type Doc, type WalkMapDoc } from "./model.ts";
+
+/** W-2t browser trial driver: bakes synthetic clips via W-1's atlas cache, drives walking units on the one shared clock (Law 19), draws via W-2's packed-frame path, and prints the F3c-b2t timing readout. */
+const ZERO = 0, ONE = 1, TWO = 2, STEP_MS = 16, IDLE_MS = 800, MIN_ROW_MS = 10_000, PROBE_N = 200_000, PROBE_EVERY_MS = 1000;
+const CLEAR = "#243044", BACK_ID = "w2:floor", EMPTY = "", DEF_SPEC = "project/files.js";
+
+function must<T>(v: T | null | undefined, msg: string): T {
+  if (v === null || v === undefined) {
+    throw new Error(msg);
+  }
+  return v;
+}
+
+function makeFloorTile(w: number, h: number): Pixels {
+  const data = new Uint8ClampedArray(w * h * 4);
+  for (let y = ZERO; y < h; y += ONE) {
+    for (let x = ZERO; x < w; x += ONE) {
+      const i = (y * w + x) * 4, edge = x === ZERO || y === ZERO, ck = ((x >> 4) + (y >> 4)) % TWO === ZERO;
+      data.set([edge ? 48 : ck ? 38 : 42, edge ? 62 : ck ? 50 : 55, edge ? 86 : ck ? 70 : 76, 255], i);
+    }
+  }
+  return { w, h, data };
+}
+
+function toOffscreen(px: Pixels): OffscreenCanvas {
+  const c = new OffscreenCanvas(px.w, px.h), g = must(c.getContext("2d"), "w2-trial: 2d context");
+  g.putImageData(new ImageData(new Uint8ClampedArray(px.data), px.w, px.h), ZERO, ZERO);
+  return c;
+}
+
+const boot = document.querySelector<HTMLCanvasElement>("#board"), spec = boot?.getAttribute("data-game") ?? DEF_SPEC;
+if (boot !== null) {
+  boot.id = "w2-board";
+}
+const q = new URLSearchParams(location.search), hold = q.get("hold") === "1", targetFrames = Number(q.get("frames")) > ZERO ? Number(q.get("frames")) : FLOOR, minMs = Number(q.get("minms")) > ZERO ? Number(q.get("minms")) : MIN_ROW_MS;
+const sink = new Float64Array(ONE);
+const runProbe = (out: number[]): void => {
+  const t0 = performance.now();
+  for (let i = ZERO; i < PROBE_N; i += ONE) sink[ZERO] = (sink[ZERO] ?? ZERO) + Math.sqrt(i);
+  out.push(performance.now() - t0);
+};
+void (async () => {
+  await new Promise<void>((ok) => (document.readyState === "complete" ? ok() : window.addEventListener("load", () => ok(), { once: true })));
+  const mod = await import(new URL(spec, document.baseURI).href) as { default: Record<string, unknown> };
+  const board = must(boot ?? document.querySelector<HTMLCanvasElement>("#w2-board"), "w2-trial: #board missing");
+  board.id = "board";
+  board.style.cssText = "position:relative;display:block;width:100%;height:100%;touch-action:none;image-rendering:pixelated";
+  const clip = Object.assign(document.createElement("div"), { id: "board-clip" }), pane = Object.assign(document.createElement("canvas"), { id: "board-look" });
+  Object.assign(clip.style, { display: "block", position: "fixed", left: "0", top: "0", width: "100%", height: "100%", overflow: "hidden", pointerEvents: "none", background: CLEAR });
+  Object.assign(pane.style, { position: "absolute", left: "0", top: "0", maxWidth: "none", transformOrigin: "0 0", imageRendering: "pixelated" });
+  clip.append(pane);
+  board.before(clip);
+  const mapDoc = mod.default["walk-map.json"] as WalkMapDoc, clipDoc = buildClipDoc(mod.default["synthetic-clips.json"] as Doc);
+  const baked = createRecipeAtlasCache().getOrBake(`${ASSET_ID}@1`, clipDoc, undefined, ZERO, mapDoc.tile.w);
+  const atlas: BakedAtlas = must(baked.ok ? baked.atlas : null, "w2-trial: atlas bake failed");
+  const asset = must(assetOf({ kind: "sprite", layout: "packed", anchor: { x: atlas.anchor[ZERO], y: atlas.anchor[ONE], units: "px" }, frames: atlas.frames, clips: atlas.clips }, ASSET_ID, atlas.w, atlas.h, { w: mapDoc.tile.w, h: mapDoc.tile.h, from: "map" }), "w2-trial: packed assetOf null");
+  const atlasPx: Pixels = { w: atlas.w, h: atlas.h, data: new Uint8ClampedArray(atlas.rgba) }, floorPx = makeFloorTile(mapDoc.tile.w, mapDoc.tile.h);
+  const sheets = new Map<string, OffscreenCanvas>([[ASSET_ID, toOffscreen(atlasPx)], [BACK_ID, toOffscreen(floorPx)]]), alphas = new Map<string, Pixels>([[ASSET_ID, atlasPx]]);
+  const backdrop = [{ sheet: { id: BACK_ID, columns: ONE, fw: mapDoc.tile.w, fh: mapDoc.tile.h }, depth: ONE, repeat: "both" as const }], link = createSceneLink(), clock = createClock({ stepMs: STEP_MS });
+  const ms: number[] = [], gaps: number[] = [], idleGaps: number[] = [], probeMs: number[] = [];
+  let phase: "idle" | "run" | "done" = hold ? "done" : "idle", lastRaf = ZERO, runStart = ZERO, lastProbe = ZERO, setupWorstMs = ZERO, ctxMs = ZERO, firstGradedMs = ZERO, seenGraded = false, tableText = EMPTY;
+  const rawRaf = window.requestAnimationFrame.bind(window);
+  const env = {
+    requestAnimationFrame: (cb: (ts: number) => void) => rawRaf((ts: number) => {
+      const gap = lastRaf > ZERO ? ts - lastRaf : ZERO;
+      lastRaf = ts;
+      const t0 = performance.now(), d0 = driver.stats.draws, p0 = driver.sun.passes;
+      cb(ts);
+      const took = performance.now() - t0, drew = driver.stats.draws > d0, gradedNow = driver.sun.passes > p0;
+      if (!seenGraded && gradedNow) {
+        [firstGradedMs, seenGraded] = [took, true];
+      } else if (!seenGraded && drew) {
+        [ctxMs, setupWorstMs] = ctxMs === ZERO ? [took, setupWorstMs] : [ctxMs, Math.max(setupWorstMs, took)];
+      }
+      if (phase === "idle") {
+        void (gap > ZERO ? idleGaps.push(gap) : ZERO);
+        runStart = runStart === ZERO ? ts : runStart;
+        if (ts - runStart >= IDLE_MS) {
+          [phase, runStart, lastProbe] = ["run", ts, ts];
+        }
+      } else if (phase === "run") {
+        void (drew ? ms.push(took) : ZERO);
+        void (gap > ZERO ? gaps.push(gap) : ZERO);
+        if (ts - lastProbe >= PROBE_EVERY_MS) {
+          runProbe(probeMs);
+          lastProbe = ts;
+        }
+        const st = ends(ts - runStart, ms.length, minMs, true, targetFrames, CAP_MS);
+        if (st !== "run") {
+          phase = "done";
+          const dpr = devicePixelRatio || ONE, s = Math.max(TWO, Math.floor((board.width > ZERO ? board.width : board.clientWidth) / (mapDoc.cols * mapDoc.tile.w))), panelMs = idleGaps.length > ZERO ? stats(idleGaps).p50 : STEP_MS;
+          tableText = formatReadout({ browser: browserLabel(navigator.userAgent), ua: navigator.userAgent, dpr, boardW: board.width, boardH: board.height, s, panelMs, frames: ms.length, ms, gaps, probeMs, setupWorstMs, ctxMs, firstGradedMs, capped: st === "capped", packedFrames: atlas.frames.length });
+          const pre = Object.assign(document.createElement("pre"), { id: "w2-table", textContent: tableText });
+          pre.style.cssText = "position:fixed;left:0;right:0;bottom:0;margin:0;padding:8px;background:#000c;color:#fff;font:11px monospace;white-space:pre-wrap;user-select:text;z-index:9";
+          document.body.append(pre);
+        }
+      }
+    }),
+    cancelAnimationFrame: (id: number) => window.cancelAnimationFrame(id),
+    document, OffscreenCanvas, ResizeObserver,
+    warn: (m: string) => console.warn(m),
+    devicePixelRatio,
+  } as HostEnv;
+  const driver = createDriver({
+    env, canvas: board as HostCanvas, clock, clear: CLEAR,
+    load: (id: string) => (sheets.has(id) ? Promise.resolve(sheets.get(id) as OffscreenCanvas) : Promise.reject(new Error(id))),
+    pixels: (id: string) => (id === ASSET_ID ? atlasPx : id === BACK_ID ? floorPx : undefined),
+    alpha: (id: string) => alphas.get(id),
+    sun: true, sunPane: pane, lighting: "day",
+    view: () => {
+      const dpr = devicePixelRatio || ONE, s = Math.max(TWO, Math.floor((board.width > ZERO ? board.width : board.clientWidth) / (mapDoc.cols * mapDoc.tile.w))), devW = board.width > ZERO ? board.width : Math.round(board.clientWidth * dpr), devH = board.height > ZERO ? board.height : Math.round(board.clientHeight * dpr);
+      const fit = fitView(devW, devH, s, mapDoc.tile.w, mapDoc.tile.h), now = clock.now(), units = walkUnitsAt(mapDoc.units, mapDoc.cols, mapDoc.rows, now);
+      const world: SceneWorld = { cols: mapDoc.cols, rows: mapDoc.rows, tileW: mapDoc.tile.w, tileH: mapDoc.tile.h, mapSeed: ZERO, assets: { [ASSET_ID]: asset }, layers: [], objects: [], overlays: [], units };
+      const base = link.scene(world, { tMs: now, stepMs: clock.stepMs, lite: driver.stats.lite, reduce: false });
+      driver.touch();
+      return { scene: { ...base, backdrop }, x: Math.floor((mapDoc.cols * mapDoc.tile.w - fit.artW) / TWO), y: Math.floor((mapDoc.rows * mapDoc.tile.h - fit.artH) / TWO), s };
+    },
+  });
+  Object.assign(window, { __w2trial: { packedFrames: atlas.frames.length, frames: atlas.frames, stages: SUN_STAGES, draws: () => driver.stats.draws, done: () => phase === "done", table: () => tableText } });
+  driver.start();
+})();
```
