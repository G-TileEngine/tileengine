# step-f3c-t: the Sunny-pass phone trial (a trial page and the engine's `multiply` draw op; maker overhaul plan F3c, § (i))

Step id: step-f3c-t          Revision: r2 (EA kit, 2026-12-05; r1 must-fix: place run 5 s)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`9de0b03b765dbf90d80f4f9254237059e85d4370`** (tree `a64feea194d4e2bb5f7eab3c19329fea2379cf71`; project-format r43 and CN-030, docs only on top of `aae61dfd`, the F3b record), plus CoS's docs-and-handoff-only kit push of this guide and the kit folder. `git diff 9de0b03b <kit-push> -- src tests tools data fixtures` is empty. Green on the base is **1304 pass, 0 fail**.
Branch: step/step-f3c-t-r1-chatA, from the kit-push commit. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-t-r1-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-f3c-t/r1/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).
Re-base note (for CoS): if main moves before the go-line with docs-only commits, only the base sha above and the doc hashes in Depends on change; the code, the trial's blobs and every number here stay.
Depends on (cited by sha, read only; builders never edit `docs/**`):
- Project format **r43**, `docs/maker/data/project-format.md` (sha256 `d6e87b4d266a8b5315852d58420677706bc966681893bac85f3d1f3f62d709f7`, 4173 lines): **L12** (the r43 row), **L445** (`shadow`: a list of `["e", cx, cy, rx, ry]` or `["p", [[x, y], …]]` shapes, asset px from the resolved anchor point (the foot), x right, **y down**), **L1753** (`shadowInvalid`, F3c-a's reader row, not this step). Change notice `handoff/change-notices/CN-030-shadow-format.md` (sha256 `3c8f1dcb5f20798bcd3791a3a91e686733e77e0b18d257bf39c91806bbc05eaf`).
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `1824b283d90f96429be94d24683dc3da112ea22ff6bb615ff0502c0280c76e32`): L83 (the F3c row), L88 (order), **§ (i) L195–L227** (method C, the look gates C1–C4, and the F3c-T trial: map, variants, conditions, metrics, thresholds, draw order), § (j) item 4 (the named fixed-transparency ops). The roadmap, `docs/maker/roadmap.md` (sha256 `27dc5742e940600797db80cb32e244bc823fa202e273d0df5b52205bd8fd6ba4`) L122.
- The F3c placement cards, UX + EA, 5 Dec 2026 (sha256 `dcda77ccf2636293df54a9eb4334c919ce92c82474b3b3664963bd220f738f91`): copied word for word under "Placement card", with UX's rulings U1–U5; the EA's lines follow it.
- Rulings relayed by Chief Of Staff, 5 Dec 2026: UX U2–U5 (in the card) and DSK: CN-030's stored sprite `shadow` is F3c-a's scope, so this trial page reads the manifest's shapes directly; **D3** nothing is stored; **D4** every alpha is a code constant in whole 32nds (shadow multiply 8 cast and 12 contact, grade 2, vignette 0–6 in three steps, shafts 2 and 4).
- BUILD_GUIDE.md (sha256 `07e3254e967883823ad517af29438e415668b4c561f5d59a8ec891e39350196f`): Law 12 (no silent defaults) and Rule 8 (one statement per line).
Read first: `src/runtime/render/types.ts` (`DrawOp`, `Overlay`), `src/runtime/canvas/canvas2d.ts` (`paint`), `src/runtime/render/draw-list.ts` (bands: `fxGround` draws before standing things, `wash` after), `src/runtime/host/raf-driver.ts` (`createDriver`, `capFps`), `src/runtime/scene/world-scene.ts`, `src/runtime/render/frames.ts` (`footAt`), `tools/play-stage/art.ts` (`assetOf`), `tools/play-stage/camera-touch.ts` (`floorS`), `tools/play-stage/build.ts` (`toJs`, `release`, `refuse`), `src/editor/stage/retile.ts`, `tools/art-bake/pack-manifest.json` (`k`, `shadow`), then this guide in full.
Kit: `handoff/steps/tests/step-f3c-t/` (4 files plus `SHA256SUMS`, sha256 `b69a33352b00c649c8767b3b5df987c2fdafd3204ba210621e1258fa41a4398c`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/tools/f3c-trial.test.ts` verbatim to the same path in the repo; the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
A phone page that measures what the Sunny pass would cost before any look work is built. It draws a 40 × 40 map of the ART2 pack (100 oaks, 10 houses, 10 walking units, two ponds) through the real engine driver three ways (0: today's renderer; A: the sun layers rebuilt every drawn frame; C: the cached hybrid of plan § (i)), each still, panning and placing, and prints one plain-text table the CEO copies and pastes from the S21 Ultra and the Red Magic 9 Pro. The engine gains one draw op, `multiply`. Nothing else on any screen changes, nothing is stored, and no game rule enters the engine.

## Where step-f3c-t sits
After F3b (the ART2 pack in the demo template, PR #139) and DSK's r43 (docs-only commit 9de0b03b). F3c follows F3b directly (plan L88, roadmap L122); F3c-T is its first deliverable. Method C is still the CEO's open call (plan § (i)): he rules after the phone numbers and the look gates. F3c-a (shadows in Test) and F3c-b (grade, vignette, shafts, sky band in Test) are designed only after that ruling.

## Placement card (plan § (d); UX + EA, 5 Dec 2026, sha256 `dcda77cc…`, word for word)
~~~text
# F3c placement cards (plan § (d)): UX lines 1–3 and 6, Editor & UX Designer, 2026-12-05 13:3x London. Base main f627ac5c. The EA writes lines 4–5.

## F3c-T (phone trial + `multiply` DrawOp)
1. Lives at: no screen (a trial kit and an engine draw op). Only line 4 is filled in.
4. (EA)

## F3c-a (shadows) and F3c-b (grade, vignette, shafts, sky band)
1. Lives at: Test (screen map, plan L18). Tap path from the stage editor: ▶ Test = 1 tap. The tool bar and the maker map don't change, and there's no switch.
2. Changes or replaces: how Test draws the composed map (today it's flat light). It's never a new section on a list page, and no menu row is added.
3. Seen at once: it only shows in Test. F3c-a adds contact and cast shadows from oaks, houses and units, and shadows that overlap merge with no double-dark. F3c-b adds the warm grade over map and units, the vignette, the dithered sun shafts, and the sky band in the top row. The maker map stays flat (so the editing colours and Simple blocks read true).
4. (EA)
5. (EA)
6. Proof: no new mock. The look target is the r6b checkpoint (`b-r6b/`). The handback has the ▶ Test shot of the demo map at 390×844 and 360×800 for each kit, plus one 4× crop: a(shadows: an oak shadow over a house, and a unit next to a static cast shadow, for C3 and C4) and b(the vignette corner and the sky band). The existing tap-path smoke's ▶ Test row re-pins its shot. No new tap row.

## Rulings Q-U1..U5
- U1: yes. F3c-T is line 4 only. F3c-a and F3c-b use the card above.
- U2: Test only. The maker map stays flat, with no View switch and no tap-path row.
- U3: yes, F3c-T builds both and the shots decide (plan § (i) L22 already says this). The spec is 1 tile tall, 8 dithered steps, alpha at most 6/32, and gone by row 2. Decision test for F3c-T: shoot the same frame twice, scrolled or panned by 1 tile, at 1× and 4×. Pick the variant whose band doesn't swim or shimmer against the trees and roofs, and whose dither stays on whole pixels. If both pass, take screen space (cheaper). If both fail, stop and report.
- U4: C1–C4 and the gate line stand unchanged, and r6b stays the graded-village target (within 2 levels, 0 px off by more than 2). Drift is not one of C1–C4. Measuring it from the house belongs to the F3b coherence table; I'll apply it there once the CEO's 5 Dec wording is on record in the repo.
- U5: OK: the ART2 pack repeated, 120 casters, shots at 390 and 360, and one 4× crop. The crop must include at least one oak shadow overlapping a house and one moving unit's contact shadow beside a static cast shadow, so C3 and C4 are measurable in that crop.
~~~

EA lines (the card's line 4 for F3c-T, and lines 4–5 for F3c-a and F3c-b):
~~~text
F3c-T
4. Data path: nothing is written or stored (DSK D3). The trial page reads data/templates/demo.tileproj/project.json and its assets/*.png, and tools/art-bake/pack-manifest.json rows (k, shadow) directly (DSK: the stored sprite shadow is F3c-a's). It draws through src/runtime/host/raf-driver.ts with the new DrawOp "multiply" (src/runtime/render/types.ts L15; canvas2d.ts paint L41–L46). Demo data: the 40 × 40 trial map is built in memory by tools/f3c-trial/world.ts from the demo template's ART2 pack and never saved.

F3c-a and F3c-b (drafts for their guides, after the CEO's method ruling)
4. Data path: F3c-a: the sprite shadow (r43 L445, CN-030) is written into the demo template by tools/project/pack-template.ts and checked by the reader (shadowInvalid, L1753) · read by Test through tools/play-stage/art.ts assetOf into the scene asset · demo data: the demo template's oaks, house and units. F3c-b: nothing stored (D3); grade, vignette, shafts and sky band are engine passes with code-constant alphas (D4) · read by Test only · demo data: the demo map as it is.
5. Usable on landing: units (F3b) show contact shadows at once. Oak and house cast shadows need placed objects in a stage, which F4b adds; F3c-a either adds the minimum piece (a few objects in the demo stage as template data) or waits behind F4b. EA leans to the minimum piece; UX and DSK rule at F3c-a.
~~~

## Rulings
1. **Scope.** New, counted: `tools/f3c-trial/page.ts`, `sun.ts`, `world.ts`, `table.ts`, `build.ts` and the shipped test. Edited: `DrawOp` (`src/runtime/render/types.ts`) and `paint` (`src/runtime/canvas/canvas2d.ts`). Nothing in `src/core/**`, `src/sim/**`, `src/project/**` or `src/editor/**`; nothing in `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**`, `data/**`, `fixtures/**` or `docs/**`. No project-format change, no stored field (D3). Test, the maker and every existing page look and behave exactly as on the base.
2. **The `multiply` op.** `DrawOp` gains `"multiply"`, documented as engine-internal; the stored `Blend` stays `normal | add` (plan § (i) "Rules it touches"). `paint` maps `add` to `lighter` and `multiply` to `multiply`, and resets to `source-over` in its `finally` for both. No other renderer change: overlays carry the op, glow keeps forcing add.
3. **Shadow shapes (r43 L445, CN-030; DSK).** The trial reads each manifest row's `shadow` list and `k` (absent `k` = 1) directly. A shape's numbers are base px × `k` from the foot (`footAt`: tile centre x, tile bottom y, plus the unit's offset), x right, **y down**. A pixel is shaded when its centre is inside a shape (ellipse equation; even-odd polygon). Overlapping shadows keep the larger alpha, so they merge and never stack (card line 3). Alphas (D4): cast 8/32 for oaks and houses, contact 12/32 for units, ink `[30, 20, 36]`.
4. **Variants (plan § (i)).** **0**: the driver and map only. **A**: every drawn frame rebuilds view-sized shade, shaft, screen and sky layers. **C**: shade is cached per 16 × 16-tile chunk (512 px; 3 × 3 chunks on the 40-tile map), built at boot and rebuilt for the one chunk a placement dirties; the shafts are one 128 × 128 period tile built once and drawn tiled over the view (they repeat exactly every 128 px); the screen layer is rebuilt only when the fit changes; the sky layer once. In A and C each unit's contact shadow is a cached stamp drawn per frame at its rounded foot, multiply, in `fxGround`. Full-viewport multiply passes in C: the shade chunks and the screen layer, two at most (plan).
5. **Conditions.** Per variant, in order still, pan, place, then a fresh driver for the next variant: still 10 s with unit 0 moved one row ("after a tap that moves one unit"); pan 6 s from the top-left to the bottom-right of the map; place 5 s (the ten placements, then a hold), ten oaks placed 300 ms apart, one per chunk centre (`PLACE`; the tenth is in chunk 0 again). `?fast=1` runs a tenth of each duration (smokes only).
6. **Draw order (plan § (i) trial variable).** The shade layer draws in `wash`, over the composed map (default); `?order=under` moves it to `fxGround`, between the ground and standing things. Shafts are `add` in `wash`; the screen layer is `multiply` in `wash`; the sky band is `normal` in `wash`.
7. **Screen layer (C1, C2, D4).** Grade 2/32 of `[255, 214, 160]` and vignette rings at 0.75, 0.85 and 0.95 of the half-view radius at 2, 4 and 6 /32 of `[30, 20, 36]` are folded into one opaque multiply layer: each channel is 255 × (1 − (g/32)(1 − ink_g)) × (1 − (v/32)(1 − ink_v)). That is the same result as the two alpha passes, in one pass (QA point 4). It covers units as well as the map.
8. **Shafts.** Diagonal bands on world px: d = (x + y) mod 128; d < 8 is the core at 4/32, d < 16 the edge at 2/32 on a 1 px checker, ink `[255, 240, 192]`.
9. **Sky band (U3).** One tile tall (32 art px), 8 steps (step = floor(8y / 32)), each a 4 × 4 Bayer coverage of 16 − 2·step sixteenths (full at the top, 2/16 at the last step, none below row 1), alpha 6/32, ink `[214, 232, 255]`. Two variants: `?sky=screen` (on the camera, dither phase 0) and `?sky=world` (a strip at world y 0, phase on world px). Both are built; the shots decide (U3 test). EA trial: both pass (no swim, whole-pixel dither), so **screen** (U3: if both pass, take screen space). Repeat the by-eye check on your own shots and report it.
10. **Timing (plan § (i) metrics).** Drawn-frame ms is the time spent in a rAF callback that drew (layer builds included); gaps are every rAF interval; dropped means a gap over 12.5 ms (120 Hz) or over 25 ms (60 Hz), counted from the same run; `?cap=60` runs the driver at its 60 cap. Percentiles take the sorted value at floor(n·q). Memory per variant: `backend.stats.bytes`, the trial layers' bytes, build counters, the JS heap where the browser exposes it (`n/a` otherwise), first-draw ms, the worst chunk rebuild ms (C only) and context loss. The Android graphics memory line says to read it from developer options (a page can't). `?soak=300` makes C's still run 300 s (the 5-minute soak).
11. **Canvas size.** The page sizes the board's backing store to its CSS size × `devicePixelRatio`, rounded, and gives the driver an env with no `ResizeObserver`, so the driver's fit is this fit. The scale is play-stage's `floorS` (a tile at least 44 CSS px; s = 5 at dpr 3).
12. **The phone build.** `node tools/f3c-trial/build.ts <out folder> [commit]` writes one static folder (TS stripped, JSON inlined as `.json.js`, the template's ten PNGs byte for byte, `build.json`), refusing a non-empty folder, a dirty tree, a commit that is not HEAD, and any import of `tools/maker` or `catalogue.json`. CoS publishes it to a gh-pages subpath only with the CEO's OK. The CEO runs it on both phones via CoS (plan § (i)); QA checks the pasted tables against the thresholds. Your desktop numbers go in the hand-back labelled "proxy only".

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
Make exactly the edits below; every counted file's blob must equal the table's (the trial's).
| File | + | − | trial / cap | blob |
|---|---|---|---|---|
| `src/runtime/canvas/canvas2d.ts` | 3 | 3 | 6 / 6 | `5267baf762c3` |
| `src/runtime/render/types.ts` | 2 | 1 | 3 / 3 | `a5cf8125a5e7` |
| `tests/tools/f3c-trial.test.ts` | 81 | 0 | 81 / 83 | `dfe003dd6364` |
| `tools/f3c-trial/build.ts` | 39 | 0 | 39 / 40 | `0fe081f8b9a4` |
| `tools/f3c-trial/page.ts` | 120 | 0 | 120 / 123 | `04ca07528a61` |
| `tools/f3c-trial/sun.ts` | 73 | 0 | 73 / 74 | `749d5db6871e` |
| `tools/f3c-trial/table.ts` | 24 | 0 | 24 / 24 | `273f3ed5ec9d` |
| `tools/f3c-trial/world.ts` | 46 | 0 | 46 / 47 | `e1549d1eb86e` |
| **total** | 388 | 4 | **392 / 400** (F3c-T's limit is the caps' sum, 400; 400 is the hard gate) | |

### The edits (`git diff -U1`, base → trial; the shipped test is in the kit)
```diff
diff --git a/src/runtime/canvas/canvas2d.ts b/src/runtime/canvas/canvas2d.ts
index 8ce3477..5267baf 100644
--- a/src/runtime/canvas/canvas2d.ts
+++ b/src/runtime/canvas/canvas2d.ts
@@ -40,4 +40,4 @@ export function canvas2d(canvas: CanvasLike, opts: Canvas2DOptions): Canvas2D {
   const paint = (img: object, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number, op: DrawOp, flipX: boolean): void => {
-    const add = op === "add";
-    if (add) ctx.globalCompositeOperation = "lighter";
+    const mode = op === "add" ? "lighter" : op === "multiply" ? "multiply" : "";
+    if (mode !== "") ctx.globalCompositeOperation = mode;
     try {
@@ -45,3 +45,3 @@ export function canvas2d(canvas: CanvasLike, opts: Canvas2DOptions): Canvas2D {
       else { ctx.save(); try { ctx.translate(dx + dw, dy); ctx.scale(-1, 1); ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh); } finally { ctx.restore(); } }
-    } finally { if (add) ctx.globalCompositeOperation = "source-over"; }
+    } finally { if (mode !== "") ctx.globalCompositeOperation = "source-over"; }
   };
diff --git a/src/runtime/render/types.ts b/src/runtime/render/types.ts
index 8709df0..a5cf812 100644
--- a/src/runtime/render/types.ts
+++ b/src/runtime/render/types.ts
@@ -13,3 +13,4 @@ export const BANDS = ["base", "fxGround", "wash", "fxAir", "glow", "flash", "ui"
 export type Band = (typeof BANDS)[number];
-export type DrawOp = "normal" | "add";
+/** `multiply` (F3c) darkens what is under it; engine-internal, never stored (the stored `Blend` stays normal | add). */
+export type DrawOp = "normal" | "add" | "multiply";
 export type DrawCmd = { readonly band: Band; readonly sheet: string; readonly sx: number; readonly sy: number; readonly sw: number; readonly sh: number; readonly dx: number; readonly dy: number; readonly dw: number; readonly dh: number; readonly op: DrawOp; readonly flipX: boolean; readonly selfLit?: boolean; readonly rects?: readonly number[]; readonly colour?: string };
diff --git a/tools/f3c-trial/build.ts b/tools/f3c-trial/build.ts
new file mode 100644
index 0000000..0fe081f
--- /dev/null
+++ b/tools/f3c-trial/build.ts
@@ -0,0 +1,39 @@
+import { execFileSync } from "node:child_process";
+import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
+import { dirname, join } from "node:path";
+import { fileURLToPath } from "node:url";
+import { refuse, release, ROOT, sha, toJs } from "../play-stage/build.ts";
+/** The page's only HTML: a full-screen board, the readout, and the Copy button the table turns on. */
+export const HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>F3c-T trial</title><link rel="icon" href="data:,"><style>html,body{margin:0;background:#0d1220}#board{display:block;width:100vw;height:100vh;height:100dvh;image-rendering:pixelated;touch-action:none}#read{position:fixed;top:0;left:0;right:0;margin:0;padding:4px 8px;background:rgba(8,10,16,.78);color:#f4efe2;font:12px/1.3 monospace;white-space:pre-wrap;z-index:5}#copy{position:fixed;bottom:12px;right:12px;min-height:44px;z-index:6}</style></head><body><canvas id="board"></canvas><pre id="read">F3c-T trial: loading</pre><button id="copy" type="button" hidden>Copy table</button><script type="module" src="./tools/f3c-trial/page.js"></script></body></html>\n`;
+/** Static build of the trial page for a phone (a gh-pages subpath, published by CoS only with the CEO's OK): TS stripped, JSON inlined as .json.js, the template's pack PNGs copied byte for byte. */
+export const ENTRY = "tools/f3c-trial/page.ts", ASSETS = "data/templates/demo.tileproj/assets", BAD = /tools\/maker|catalogue\.json/;
+export function build(out: string, commit: string, root: string = ROOT): string {
+  const why = !/^[0-9a-f]{40}$/.test(commit) ? "build: commit must be a full 40-character sha" : existsSync(out) && readdirSync(out).length > 0 ? "build: not empty" : "";
+  if (why !== "") {
+    throw new Error(why);
+  }
+  const bag = new Map<string, string | Buffer>(), seen = new Set<string>();
+  const walk = (rel: string): void => {
+    if (BAD.test(rel)) {
+      throw new Error(`build: ${rel}`);
+    }
+    seen.add(rel);
+    const raw = readFileSync(join(root, rel), "utf8");
+    bag.set(rel.endsWith(".json") ? `${rel}.js` : rel.replace(/\.ts$/, ".js"), rel.endsWith(".json") ? `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}` : toJs(rel, release(raw, rel), (dep) => (seen.has(dep) ? undefined : walk(dep))));
+  };
+  walk(ENTRY);
+  bag.set("index.html", HTML);
+  for (const name of readdirSync(join(root, ASSETS)).filter((n) => n.endsWith(".png"))) bag.set(`${ASSETS}/${name}`, readFileSync(join(root, ASSETS, name)));
+  const files = [...bag].sort(([a], [b]) => (a < b ? -1 : 1)), body = `${JSON.stringify({ commit, node: process.versions.node, entry: "index.html", files: Object.fromEntries(files.map(([k, v]) => [k, sha(v)])) }, null, 2)}\n`;
+  for (const [name, data] of files) {
+    mkdirSync(dirname(join(out, name)), { recursive: true });
+    writeFileSync(join(out, name), data);
+  }
+  writeFileSync(join(out, "build.json"), body);
+  return body;
+}
+if (process.argv[1] === fileURLToPath(import.meta.url)) {
+  const out = process.argv[2], git = (...args: string[]): string => String(execFileSync("git", args, { encoding: "utf8", cwd: ROOT })), why = out === undefined ? "usage: node tools/f3c-trial/build.ts <out folder> [commit, which must be HEAD]" : refuse(git("rev-parse", "HEAD").trim(), process.argv[3], git("status", "--porcelain", "--untracked-files=no"));
+  console.error(why ?? build(out ?? "", process.argv[3] ?? git("rev-parse", "HEAD").trim()));
+  process.exitCode = why === null ? 0 : 1;
+}
diff --git a/tools/f3c-trial/page.ts b/tools/f3c-trial/page.ts
new file mode 100644
index 0000000..04ca075
--- /dev/null
+++ b/tools/f3c-trial/page.ts
@@ -0,0 +1,120 @@
+import project from "../../data/templates/demo.tileproj/project.json" with { type: "json" };
+import manifest from "../art-bake/pack-manifest.json" with { type: "json" };
+import { createClock } from "../../src/core/clock/index.ts";
+import { createDriver, type Driver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
+import { fitView, type Band, type DrawOp, type Fit, type Overlay } from "../../src/runtime/render/index.ts";
+import { createSceneLink, type SceneObject, type SceneUnit } from "../../src/runtime/scene/world-scene.ts";
+import { floorS } from "../play-stage/camera-touch.ts";
+import { screen, shade, SHAFT, shafts, sky, type Rgba } from "./sun.ts";
+import { CONDS, table, VARIANTS, type Mem, type Row } from "./table.ts";
+import { CROP, PLACE, SIZE, TILE, trialWorld, type Size } from "./world.ts";
+/** F3c-T phone trial (plan § (i)): variants 0, A and C, each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each run, smokes only). */
+const q = new URLSearchParams(location.search), SKY = (q.get("sky") ?? q.get("shot")) === "world" ? "world" : "screen", UNDER = q.get("order") === "under", SCALE = q.get("fast") === "1" ? 0.1 : 1;
+const SHOT = q.get("shot"), PAN = Number(q.get("pan") ?? 0) * TILE, SOAK = Number(q.get("soak") ?? 0) * 1000, CHUNK_PX = 16 * TILE, EVERY = 300;
+const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 };
+const board = document.getElementById("board") as HTMLCanvasElement, read = document.getElementById("read") as HTMLElement, copy = document.getElementById("copy") as HTMLButtonElement;
+const pics = new Map<string, ImageBitmap>(), layers = new Map<string, OffscreenCanvas>();
+for (const id of Object.keys(project.project.assets)) pics.set(id, await createImageBitmap(await (await fetch(new URL(`../../data/templates/demo.tileproj/assets/${id}.png`, import.meta.url))).blob()));
+const sizes: Record<string, Size> = Object.fromEntries([...pics].map(([id, b]) => [id, { w: b.width, h: b.height }]));
+const trial = trialWorld(project, manifest, sizes), link = createSceneLink(), clock = createClock();
+const plan = SHOT !== null ? [["C", "still"] as const] : VARIANTS.flatMap((v) => CONDS.map((c) => [v, c] as const));
+const rows: Row[] = [], mems: Mem[] = [], fresh = () => ({ t0: performance.now(), bootAt: performance.now(), firstMs: 0, placed: 0, layerBuilds: 0, prevTs: -1, chunkMs: null as number | null, heap: null as number | null, objects: [...trial.world.objects] as SceneObject[] });
+const ms: number[] = [], gaps: number[] = [];
+let at = 0, done = false, driver: Driver | undefined, run = fresh(), cam = { x: 0, y: 0, s: 1, padX: 0, padY: 0 };
+const put = (id: string, img: Rgba): void => {
+  const old = layers.get(id), c = old !== undefined && old.width === img.w && old.height === img.h ? old : new OffscreenCanvas(img.w, img.h);
+  c.getContext("2d")?.putImageData(new ImageData(img.data, img.w, img.h), 0, 0);
+  layers.set(id, c);
+  run.layerBuilds += 1;
+};
+const lay = (band: Exclude<Band, "base">, id: string, x: number, y: number, op: DrawOp): Overlay => ({ band, sheet: { id, columns: 1, fw: layers.get(id)?.width ?? 1, fh: layers.get(id)?.height ?? 1 }, x, y, op });
+const statics = (): ReturnType<typeof trial.casterOf>[] => run.objects.map(trial.casterOf);
+const chunks = Array.from({ length: Math.ceil(SIZE / 16) ** 2 }, (_, i) => [i % Math.ceil(SIZE / 16), Math.floor(i / Math.ceil(SIZE / 16))] as const);
+/** World-px starts of the shaft tiles that cover [a, a + n): the shaft pattern repeats every SHAFT.period px in x and y, so C draws one cached period tile, not a map-sized layer. */
+const span = (a: number, n: number): number[] => Array.from({ length: Math.floor((a + n) / SHAFT.period) - Math.floor(a / SHAFT.period) + 1 }, (_, i) => (Math.floor(a / SHAFT.period) + i) * SHAFT.period);
+const buildChunk = (cx: number, cy: number): void => {
+  const x0 = cx * CHUNK_PX, y0 = cy * CHUNK_PX, w = Math.min(CHUNK_PX, SIZE * TILE - x0), h = Math.min(CHUNK_PX, SIZE * TILE - y0);
+  put(`c:s:${cx},${cy}`, shade(statics(), x0, y0, w, h));
+};
+/** The host sizes the backing store: CSS size × devicePixelRatio, rounded (the env has no ResizeObserver, so the driver's fit is this fit); the scale is play-stage's floorS (a tile at least 44 CSS px). */
+function fitNow(): Fit {
+  const w = Math.round(board.clientWidth * devicePixelRatio), h = Math.round(board.clientHeight * devicePixelRatio);
+  if (board.width !== w || board.height !== h) {
+    Object.assign(board, { width: w, height: h });
+  }
+  return fitView(w, h, floorS(devicePixelRatio, { w: TILE, h: TILE }), TILE, TILE);
+}
+/** Variant 0 has no layers. A rebuilds the view-sized layers on every drawn frame; C builds the shade chunk layers on map change, the shaft period tile once, and the screen layers on fit change. Unit contact shadows are stamped per frame in A and C. */
+function ours(variant: string, x: number, y: number, fit: Fit, units: readonly SceneUnit[]): Overlay[] {
+  if (variant === "0") return [];
+  const band = UNDER ? "fxGround" : "wash", v = variant === "A" ? "a" : "c", world = SKY === "world", a = variant === "A";
+  for (const [id, img] of a ? ([["a:s", () => shade(statics(), x, y, fit.artW, fit.artH)], ["a:h", () => shafts(x, y, fit.artW, fit.artH)]] as const) : []) put(id, img());
+  for (const id of a || layers.get("c:v")?.width !== fit.artW || layers.get("c:v")?.height !== fit.artH ? [`${v}:v`] : []) put(id, screen(fit.artW, fit.artH));
+  for (const id of a || layers.get("c:k") === undefined ? [`${v}:k`] : []) put(id, sky(world && !a ? SIZE * TILE : fit.artW, TILE, world && a ? x : 0, 0));
+  const base = a ? [lay(band, "a:s", x, y, "multiply"), lay("wash", "a:h", x, y, "add")] : [...chunks.map(([cx, cy]) => lay(band, `c:s:${cx},${cy}`, cx * CHUNK_PX, cy * CHUNK_PX, "multiply")), ...span(x, fit.artW).flatMap((tx) => span(y, fit.artH).map((ty) => lay("wash", "c:h", tx, ty, "add")))];
+  const dots = units.map((u) => lay("fxGround", `dot:${u.sprite}`, Math.round(trial.contactOf(u).x) - TILE / 2, Math.round(trial.contactOf(u).y) - TILE / 4, "multiply"));
+  return [...base, ...dots, lay("wash", `${v}:v`, x, y, "multiply"), lay("wash", `${v}:k`, world && !a ? 0 : x, world ? 0 : y, "normal")];
+}
+const view = (): ReturnType<Parameters<typeof createDriver>[0]["view"]> => {
+  const [variant, cond] = plan[at] ?? ["C", "still"], el = performance.now() - run.t0, fit = fitNow(), maxX = Math.max(0, SIZE * TILE - fit.artW), maxY = Math.max(0, SIZE * TILE - fit.artH);
+  const k = Math.min(1, el / (MS["pan"] ?? 1) / SCALE), still = Math.min(maxX, Math.max(0, CROP.oak[0] * TILE - Math.floor(fit.artW / 2))) + PAN;
+  const x = cond === "pan" ? Math.round(maxX * k) : still, y = cond === "pan" ? Math.round(maxY * k) : 0;
+  for (; cond === "place" && run.placed < PLACE.length && el >= run.placed * EVERY * SCALE; run.placed += 1) {
+    const [c, r] = PLACE[run.placed] ?? [0, 0], start = performance.now();
+    run.objects = [...run.objects, { assetId: trial.ids["oak-400-32"] ?? "", at: { c, r } }];
+    for (const [cx, cy] of variant === "C" ? [[Math.floor(c / 16), Math.floor(r / 16)] as const] : []) buildChunk(cx, cy);
+    run.chunkMs = variant === "C" ? Math.max(run.chunkMs ?? 0, performance.now() - start) : null;
+  }
+  const units = trial.unitsAt(clock.now(), cond === "still"), scene = link.scene({ ...trial.world, objects: run.objects, units }, { tMs: clock.now(), stepMs: clock.stepMs });
+  cam = { x, y, s: fit.s, padX: fit.padX, padY: fit.padY };
+  return { scene: { ...scene, overlays: [...scene.overlays, ...ours(variant, x, y, fit, units)] }, x, y, s: fit.s };
+};
+const load = (id: string): Promise<object> => (pics.get(id) ?? layers.get(id)) === undefined ? Promise.reject(new Error(`f3c-trial: no picture ${id}`)) : Promise.resolve(pics.get(id) ?? layers.get(id) ?? {});
+function boot(): void {
+  driver?.dispose();
+  layers.clear();
+  run = fresh();
+  const variant = plan[at]?.[0] ?? "C";
+  for (const u of variant === "0" ? [] : trial.unitsAt(0, false)) put(`dot:${u.sprite}`, shade([{ ...trial.contactOf(u), x: TILE / 2, y: TILE / 4 }], 0, 0, TILE, TILE / 2));
+  for (const [cx, cy] of variant === "C" ? chunks : []) buildChunk(cx, cy);
+  for (const id of variant === "C" ? ["c:h"] : []) put(id, shafts(0, 0, SHAFT.period, SHAFT.period));
+  driver = createDriver({ env, canvas: board as unknown as HostCanvas, clock, clear: "#0d1220", load, view, ...(q.get("cap") === "60" ? { capFps: 60 } : {}) });
+  driver.start();
+}
+function advance(): void {
+  const [variant, cond] = plan[at] ?? ["C", "still"], dur = variant === "C" && cond === "still" && SOAK > 0 ? SOAK : (MS[cond] ?? 0) * SCALE, used = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory?.usedJSHeapSize;
+  run.heap = typeof used === "number" ? Math.max(run.heap ?? 0, used / 1_048_576) : run.heap;
+  read.textContent = `F3c-T trial: variant ${variant}, ${cond}, ${Math.floor((performance.now() - run.t0) / 1000)} s (${at + 1} of ${plan.length})`;
+  if (SHOT !== null || done || performance.now() - run.t0 < dur || driver === undefined) return;
+  rows.push({ variant, cond, ms: ms.splice(0), gaps: gaps.splice(0) });
+  Object.assign(run, { prevTs: -1, t0: performance.now() });
+  at += 1;
+  if (plan[at]?.[0] === variant) return;
+  mems.push({ variant, mb: driver.backend.stats.bytes / 1_048_576, layerMb: [...layers.values()].reduce((sum, c) => sum + c.width * c.height * 4, 0) / 1_048_576, builds: driver.backend.stats.builds, layerBuilds: run.layerBuilds, heapMb: run.heap, firstMs: run.firstMs, chunkMs: run.chunkMs, lost: driver.backend.stats.lost });
+  if (at < plan.length) return boot();
+  driver.dispose();
+  done = true;
+  read.textContent = table(`F3c-T · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
+  copy.hidden = false;
+}
+/** Drawn-frame ms is the time spent in a rAF callback that drew (view() builds included); gaps are every rAF interval. */
+function tick(cb: (ts: number) => void, ts: number): void {
+  const before = driver?.stats.draws ?? 0, start = performance.now();
+  cb(ts);
+  const drew = (driver?.stats.draws ?? 0) > before, end = performance.now();
+  ms.push(...(drew ? [end - start] : []));
+  gaps.push(...(run.prevTs >= 0 ? [ts - run.prevTs] : []));
+  Object.assign(run, { prevTs: ts, firstMs: drew && run.firstMs === 0 ? end - run.bootAt : run.firstMs });
+  advance();
+}
+const env = { requestAnimationFrame: (cb: (ts: number) => void): number => window.requestAnimationFrame((ts) => tick(cb, ts)), cancelAnimationFrame: (id: number): void => window.cancelAnimationFrame(id), document, OffscreenCanvas, get devicePixelRatio() { return devicePixelRatio; } } as unknown as HostEnv;
+copy.addEventListener("click", () => void navigator.clipboard.writeText(read.textContent));
+/** For the smokes: the camera, the result and a 4× nearest-neighbour crop of the board in device px. */
+const crop4 = (x: number, y: number, w: number, h: number): string => {
+  const out = Object.assign(document.createElement("canvas"), { width: w * 4, height: h * 4 }), g = out.getContext("2d");
+  Object.assign(g ?? {}, { imageSmoothingEnabled: false });
+  g?.drawImage(board, x, y, w, h, 0, 0, w * 4, h * 4);
+  return out.toDataURL("image/png");
+};
+Object.assign(window, { trial: () => ({ cam, done, table: done ? read.textContent : "" }), crop4 });
+boot();
diff --git a/tools/f3c-trial/sun.ts b/tools/f3c-trial/sun.ts
new file mode 100644
index 0000000..749d5db
--- /dev/null
+++ b/tools/f3c-trial/sun.ts
@@ -0,0 +1,73 @@
+/** F3c-T trial layers (plan § (i) C): plain RGBA rasters in art px, alphas in whole 32nds (DSK D4). Trial code; F3c-a and F3c-b move what the CEO keeps into the engine. */
+export type Shape = readonly ["e", number, number, number, number] | readonly ["p", readonly (readonly [number, number])[]];
+/** A foot point in world art px, the manifest row's k (missing = 1) and its shapes: base px from the foot (the resolved anchor), x right, y down, scaled by k (r43, CN-030). */
+export type Caster = { readonly x: number; readonly y: number; readonly k: number; readonly shapes: readonly Shape[]; readonly a32: number };
+export type Rgba = { readonly w: number; readonly h: number; readonly data: Uint8ClampedArray<ArrayBuffer> };
+export const A32 = { cast: 8, contact: 12, grade: 2, vignette: [2, 4, 6], shaft: [2, 4], sky: 6 } as const;
+export const INK = { shade: [30, 20, 36], grade: [255, 214, 160], vignette: [30, 20, 36], shaft: [255, 240, 192], sky: [214, 232, 255] } as const;
+/** Vignette ring edges (radius from the centre, 1 = the view's half size), shaft period and widths in world px, the 4 × 4 Bayer order for the sky dither. */
+export const RINGS = [0.75, 0.85, 0.95] as const, SHAFT = { period: 128, core: 8, edge: 16 } as const;
+const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;
+export const alpha8 = (a32: number): number => Math.min(255, a32 * 8);
+const blank = (w: number, h: number): Rgba => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });
+function inside(s: Shape, lx: number, ly: number): boolean {
+  if (s[0] === "e") return ((lx - s[1]) / s[3]) ** 2 + ((ly - s[2]) / s[4]) ** 2 <= 1;
+  let odd = false;
+  for (let i = 0, j = s[1].length - 1; i < s[1].length; j = i, i += 1) {
+    const [xi, yi] = s[1][i] ?? [0, 0], [xj, yj] = s[1][j] ?? [0, 0];
+    odd = (yi > ly) !== (yj > ly) && lx < ((xj - xi) * (ly - yi)) / (yj - yi) + xi ? !odd : odd;
+  }
+  return odd;
+}
+/** World-px box of a shape: [x0, y0, x1, y1]. */
+function box(c: Caster, s: Shape): readonly [number, number, number, number] {
+  const pts = s[0] === "e" ? [[s[1] - s[3], s[2] - s[4]], [s[1] + s[3], s[2] + s[4]]] : s[1];
+  const xs = pts.map((p) => c.x + (p[0] ?? 0) * c.k), ys = pts.map((p) => c.y + (p[1] ?? 0) * c.k);
+  return [Math.floor(Math.min(...xs)), Math.floor(Math.min(...ys)), Math.ceil(Math.max(...xs)), Math.ceil(Math.max(...ys))];
+}
+/** The multiply layer for the world rect (x0, y0, w, h): every pixel whose centre is inside a shape gets the shade ink at that caster's alpha; overlaps keep the larger alpha, so shadows merge and never stack. */
+export function shade(casters: readonly Caster[], x0: number, y0: number, w: number, h: number): Rgba {
+  const out = blank(w, h);
+  for (const c of casters) {
+    for (const s of c.shapes) {
+      const [bx0, by0, bx1, by1] = box(c, s);
+      const xa = Math.max(bx0, x0), ya = Math.max(by0, y0), bw = Math.max(0, Math.min(bx1, x0 + w) - xa), bh = Math.max(0, Math.min(by1, y0 + h) - ya);
+      for (let n = 0; n < bw * bh; n += 1) {
+        const x = xa + (n % bw), y = ya + Math.floor(n / bw), i = ((y - y0) * w + (x - x0)) * 4;
+        if (!inside(s, (x + 0.5 - c.x) / c.k, (y + 0.5 - c.y) / c.k) || (out.data[i + 3] ?? 0) >= alpha8(c.a32)) continue;
+        out.data.set([...INK.shade, alpha8(c.a32)], i);
+      }
+    }
+  }
+  return out;
+}
+/** The add layer: diagonal sun shafts on world px, a 4/32 core and a 2/32 checker-dithered edge. */
+export function shafts(x0: number, y0: number, w: number, h: number): Rgba {
+  const out = blank(w, h);
+  for (let i = 0; i < w * h; i += 1) {
+    const x = x0 + (i % w), y = y0 + Math.floor(i / w), d = (((x + y) % SHAFT.period) + SHAFT.period) % SHAFT.period;
+    const a = d < SHAFT.core ? A32.shaft[1] : d < SHAFT.edge && ((x ^ y) & 1) === 0 ? A32.shaft[0] : 0;
+    if (a === 0) continue;
+    out.data.set([...INK.shaft, alpha8(a)], i * 4);
+  }
+  return out;
+}
+/** Grade and vignette as one opaque multiply layer: each pixel is the product of the two factors 1 − (k/32)(1 − ink), so one pass does both. */
+export function screen(w: number, h: number): Rgba {
+  const out = blank(w, h);
+  for (let i = 0; i < w * h; i += 1) {
+    const r = Math.hypot(((i % w) + 0.5) / (w / 2) - 1, (Math.floor(i / w) + 0.5) / (h / 2) - 1), v = RINGS.filter((edge) => r > edge).length, a = v === 0 ? 0 : A32.vignette[v - 1] ?? 0;
+    out.data.set([0, 1, 2].map((ch) => Math.round(255 * (1 - (A32.grade / 32) * (1 - (INK.grade[ch] ?? 0) / 255)) * (1 - (a / 32) * (1 - (INK.vignette[ch] ?? 0) / 255)))).concat(255), i * 4);
+  }
+  return out;
+}
+/** The sky band: one tile tall (gone by row 2), 8 steps, each a Bayer coverage of 16 − 2·step sixteenths at alpha 6/32. (ox, oy) is the dither phase: world px for the world-space band, 0 for the screen-space band. */
+export function sky(w: number, tile: number, ox: number, oy: number): Rgba {
+  const out = blank(w, tile);
+  for (let i = 0; i < w * tile; i += 1) {
+    const x = (i % w) + ox, y = Math.floor(i / w), step = Math.floor((y * 8) / tile), t = BAYER[(((y + oy) & 3) * 4) + (x & 3)] ?? 0;
+    if (t >= 16 - 2 * step) continue;
+    out.data.set([...INK.sky, alpha8(A32.sky)], i * 4);
+  }
+  return out;
+}
diff --git a/tools/f3c-trial/table.ts b/tools/f3c-trial/table.ts
new file mode 100644
index 0000000..273f3ed
--- /dev/null
+++ b/tools/f3c-trial/table.ts
@@ -0,0 +1,24 @@
+/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames at 120 Hz and 60 Hz, memory and build counters. Plain text the CEO pastes. */
+export type Stats = { readonly n: number; readonly p50: number; readonly p95: number; readonly p99: number; readonly max: number };
+/** A frame counts as dropped when its gap is over 1.5 panel frames: 12.5 ms at 120 Hz (8.3 ms), 25 ms at 60 Hz. */
+export const DROP = { hz120: 12.5, hz60: 25 } as const;
+export const VARIANTS = ["0", "A", "C"] as const, CONDS = ["still", "pan", "place"] as const;
+export type Row = { readonly variant: string; readonly cond: string; readonly ms: readonly number[]; readonly gaps: readonly number[] };
+export type Mem = { readonly variant: string; readonly mb: number; readonly layerMb: number; readonly builds: number; readonly layerBuilds: number; readonly heapMb: number | null; readonly firstMs: number; readonly chunkMs: number | null; readonly lost: boolean };
+export function stats(ms: readonly number[]): Stats {
+  const s = [...ms].sort((a, b) => a - b), at = (q: number): number => s[Math.min(s.length - 1, Math.floor(s.length * q))] ?? 0;
+  return { n: s.length, p50: at(0.5), p95: at(0.95), p99: at(0.99), max: s[s.length - 1] ?? 0 };
+}
+export const dropped = (gaps: readonly number[], over: number): number => gaps.filter((g) => g > over).length;
+const f1 = (v: number): string => v.toFixed(1);
+export function table(head: string, rows: readonly Row[], mems: readonly Mem[]): string {
+  const lines = [head, "variant cond  frames p50 p95 p99 max | dropped@120Hz dropped@60Hz of gaps"];
+  for (const r of rows) {
+    const s = stats(r.ms);
+    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.hz120)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}`);
+  }
+  lines.push("variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost");
+  for (const m of mems) lines.push(`${m.variant} ${f1(m.mb)} ${f1(m.layerMb)} ${m.builds} ${m.layerBuilds} ${m.heapMb === null ? "n/a" : f1(m.heapMb)} ${f1(m.firstMs)} ${m.chunkMs === null ? "-" : f1(m.chunkMs)} ${m.lost ? "yes" : "no"}`);
+  lines.push("Android graphics memory: read it from the phone's developer options (not visible to a page)");
+  return lines.join("\n");
+}
diff --git a/tools/f3c-trial/world.ts b/tools/f3c-trial/world.ts
new file mode 100644
index 0000000..e1549d1
--- /dev/null
+++ b/tools/f3c-trial/world.ts
@@ -0,0 +1,46 @@
+import { retile } from "../../src/editor/stage/retile.ts";
+import { footAt } from "../../src/runtime/render/frames.ts";
+import type { SceneAsset, SceneObject, SceneUnit, SceneWorld } from "../../src/runtime/scene/world-scene.ts";
+import { assetOf, assetsOf } from "../play-stage/art.ts";
+import { A32, type Caster, type Shape } from "./sun.ts";
+type Obj = Record<string, unknown>;
+export type Size = { readonly w: number; readonly h: number };
+export type Trial = { readonly world: SceneWorld; readonly ids: Readonly<Record<string, string>>; readonly casterOf: (o: SceneObject) => Caster; readonly unitsAt: (tMs: number, nudged: boolean) => SceneUnit[]; readonly contactOf: (u: SceneUnit) => Caster };
+/** The trial map (plan § (i) F3c-T, UX U5): 40 × 40 tiles at 32 px from the demo template's ART2 pack, two 14 × 14 ponds (392 of 1600 cells), 100 oaks, 10 houses and 10 walking units. */
+export const SIZE = 40, TILE = 32, OAKS = 100, PONDS = [[3, 18], [22, 24]] as const, POND = 14;
+export const HOUSES = [[19, 2], [9, 1], [30, 1], [2, 36], [12, 37], [33, 18], [18, 20], [26, 9], [8, 26], [36, 8]] as const;
+/** The C3/C4 crop: an oak one tile right of the house at (19, 2), and unit 0's lane on row 3 beside it. */
+export const CROP = { oak: [20, 2], lane: [18, 3] } as const;
+/** Ten placements, one per chunk centre (chunk 0 twice), for condition (iii). */
+export const PLACE = [[8, 8], [24, 8], [36, 8], [8, 24], [24, 24], [36, 24], [8, 36], [24, 36], [36, 36], [10, 10]] as const;
+const UNIT_NAMES = ["knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"] as const;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+const inPond = (c: number, r: number): boolean => PONDS.some(([pc, pr]) => c >= pc && c < pc + POND && r >= pr && r < pr + POND);
+export function trialWorld(project: unknown, manifest: unknown, sizes: Readonly<Record<string, Size>>): Trial {
+  const metas = assetsOf(project), ids = Object.fromEntries(Object.entries(metas).map(([id, m]) => [isObj(m) ? String(m["name"]) : id, id]));
+  const rows = isObj(manifest) && Array.isArray(manifest["assets"]) ? (manifest["assets"] as Obj[]) : [];
+  const rowOf = (id: string): Obj => rows.find((r) => String(r["file"]).endsWith(`/${String(isObj(metas[id]) ? metas[id]["name"] : "")}.png`)) ?? {};
+  const assets: Record<string, SceneAsset> = Object.fromEntries(Object.entries(metas).map(([id, meta]) => [id, assetOf(meta, id, sizes[id]?.w ?? 0, sizes[id]?.h ?? 0, { w: TILE, h: TILE, from: "settings" })] as const).filter((e): e is readonly [string, SceneAsset] => e[1] !== null));
+  const ground = ids["ground-32"] ?? "", terrain = Array.from({ length: SIZE * SIZE }, (_, i) => (inPond(i % SIZE, Math.floor(i / SIZE)) ? 1 : 0));
+  const map = retile({ cols: SIZE, rows: SIZE, layers: [{ id: "ground", tileset: ground, autotile: 8, tiles: [] }], logic: { terrain, palette: { "0": "floor", "1": "water" } } }, project);
+  const tiles = ((map["layers"] as Obj[])[0]?.["tiles"] ?? []) as (number | null)[];
+  const taken = new Set<string>([...HOUSES, CROP.oak].flatMap(([c, r]) => [-1, 0, 1].map((d) => `${c + d},${r}`)));
+  for (let i = 0; i < 10; i += 1) taken.add(`${CROP.lane[0] + (i % 5)},${CROP.lane[1] + Math.floor(i / 5)}`);
+  const objects: SceneObject[] = [...HOUSES.map(([c, r]) => ({ assetId: ids["house-red-32"] ?? "", at: { c, r } })), { assetId: ids["oak-400-32"] ?? "", at: { c: CROP.oak[0], r: CROP.oak[1] } }];
+  for (let i = 0; objects.length < HOUSES.length + OAKS && i < SIZE * SIZE * 8; i += 1) {
+    const c = (i * 7 + Math.floor(i / SIZE) * 3) % SIZE, r = (i * 13 + 5) % SIZE;
+    if (inPond(c, r) || taken.has(`${c},${r}`) || r < 1) continue;
+    taken.add(`${c},${r}`);
+    objects.push({ assetId: ids[i % 2 === 0 ? "oak-400-32" : "oak-417-32"] ?? "", at: { c, r } });
+  }
+  const castAt = (id: string, foot: { readonly x: number; readonly y: number }, a32: number): Caster => ({ x: foot.x, y: foot.y, k: typeof rowOf(id)["k"] === "number" ? Number(rowOf(id)["k"]) : 1, shapes: (Array.isArray(rowOf(id)["shadow"]) ? rowOf(id)["shadow"] : []) as Shape[], a32 });
+  const casterOf = (o: SceneObject): Caster => castAt(o.assetId, footAt(o.at.c, o.at.r, TILE, TILE), A32.cast);
+  const contactOf = (u: SceneUnit): Caster => castAt(u.sprite, footAt(u.at.c, u.at.r, TILE, TILE, (u.offset?.dx ?? 0) * TILE, (u.offset?.dy ?? 0) * TILE), A32.contact);
+  const lanes = [CROP.lane, [6, 1], [28, 4], [1, 12], [20, 14], [30, 16], [4, 33], [16, 34], [27, 38], [34, 30]] as const;
+  const unitsAt = (tMs: number, nudged: boolean): SceneUnit[] => lanes.map(([c0, r0], i) => {
+    const p = ((tMs / 1000 + i * 0.37) % 8 + 8) % 8, pos = p < 4 ? p : 8 - p, whole = Math.min(3, Math.floor(pos));
+    return { id: `u${i}`, sprite: ids[UNIT_NAMES[i % UNIT_NAMES.length] ?? ""] ?? "", at: { c: c0 + whole, r: r0 + (nudged && i === 0 ? 1 : 0) }, offset: { dx: pos - whole, dy: 0 }, facing: p < 4 ? "E" : "W", alive: true, action: "walk" };
+  });
+  const world: SceneWorld = { cols: SIZE, rows: SIZE, tileW: TILE, tileH: TILE, mapSeed: 1, assets, layers: [{ tileset: ground, aboveUnits: false, visible: true, tiles }], units: [], objects, overlays: [] };
+  return { world, ids, casterOf, unitsAt, contactOf };
+}
```

### The shipped test
`tests/tools/f3c-trial.test.ts` (81 lines, sha256 `7819ca2a8afbc84793a0102451e550b49ff5e25ee862849c3feda4aebfe48137`): copy it verbatim from the kit. Seven tests: the multiply op and its reset; shadow geometry (foot origin, y down, k, polygon) and the max merge; the whole-32nd alphas of shafts, screen and sky, and the sky phase; the trial map's counts; the C3/C4 crop overlap; the table; the phone build and its refusals.

## Smoke lines
All 25 smokes solo, each at 390 and 360, with these ok counts (unchanged from F3b): s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 16; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 8; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6. Plus the kit's smoke: `node handoff/steps/tests/step-f3c-t/smoke.mjs . <port> <shot dir>`: 15 `ok` lines (rows, order, memory, chunk rebuild, context, quiet and shots at 390×844 and 360×800, then the sky pairs) and `SMOKE PASS`, saving `<width>-01-trial-c.png`, `<width>-02-crop-4x.png` (5 × 5 tiles from tile 18,1: the house, the crop oak's shadow over the house's, and unit 0's lane) and the eight `390-sky-{screen,world}-pan{0,1}-{1x,4x}.png`.

## Tests that prove it is done
`tests/tools/f3c-trial.test.ts` (7 tests) plus every existing test; green at **1304 + 7 = 1311**.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-f3c-t/plants-f3c.py` from the repo root on your clean tree: 18 single text edits, each must fail the shipped test; it prints `18/18 caught`. The earlier sets still catch everything: F3b 32, F4a 26, F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13.

## Plant anchors (quoted exactly; ⏎ is a newline)
- `src/runtime/canvas/canvas2d.ts`: M1 ``: op === "multiply" ? "multiply" : "";`` · M2 ``} finally { if (mode !== "") ctx.globalCompositeOperation = "source-over"; }``
- `tools/f3c-trial/sun.ts`: S1 ``|| (out.data[i + 3] ?? 0) >= alpha8(c.a32)) continue;⏎        out.data.set([...INK.shade, alpha8(c.a32)], i);`` · S2 ``(y + 0.5 - c.y) / c.k)`` · S3 `` (x + 0.5 - c.x) / c.k,  `` · S4 ``   return odd;⏎ `` · S5 ``d < SHAFT.core ? A32.shaft[1]`` · S6 ``d < SHAFT.edge && ((x ^ y) & 1) === 0 ?`` · S7 ``RINGS = [0.75, 0.85, 0.95] as const`` · S8 ``Math.round(255 * (1 - (A32.grade / 32) * (1 - (INK.grade[ch] ?? 0) / 255)) *`` · S9 ``const out = blank(w, tile);`` · S10 ``if (t >= 16 - 2 * step) continue;`` · S11 ``const x = (i % w) + ox,``
- `tools/f3c-trial/world.ts`: W1 ``OAKS = 100,`` · W2 ``Number(rowOf(id)["k"]) : 1,``
- `tools/f3c-trial/table.ts`: T1 ``hz60: 25 }``
- `tools/f3c-trial/build.ts`: B1 ``   for (const name of readdirSync(join(root, ASSETS)).filter((n) => n.endsWith(".png"))) bag.set(`${ASSETS}/${name}`, readFileSync(join(root, ASSETS, name)));⏎ `` · B2 ``BAD = /tools\/maker|catalogue\.json/;``

## Decisions note: what to name (Law 12)
The HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged. One line each: value · where (file:line) · source (guide ruling or builder). At least these, all kept from this guide. Also name every `??` default in `page.ts`, `world.ts`, `table.ts` and `sun.ts`, not only the listed ones:
- `A32` cast 8, contact 12, grade 2, vignette [2, 4, 6], shaft [2, 4], sky 6 (D4); `alpha8` = min(255, a32 × 8).
- `INK` shade [30, 20, 36], grade [255, 214, 160], vignette [30, 20, 36], shaft [255, 240, 192], sky [214, 232, 255]; `RINGS` [0.75, 0.85, 0.95]; `SHAFT` period 128, core 8, edge 16; the 4 × 4 `BAYER` order; sky 8 steps of 16 − 2·step.
- Shadow: absent `k` = 1, absent or non-list `shadow` = no shapes, an unknown manifest row = no shadow (`rowOf` `?? {}`), max merge, pixel-centre test.
- Map: `SIZE` 40, `TILE` 32, `OAKS` 100 (the crop oak plus 99, alternating oak-400 and oak-417), `PONDS` at (3, 18) and (22, 24), `POND` 14 (392 water cells, re-tiled by `retile`), `HOUSES` (ten cells, the first at 19, 2), `CROP` oak (20, 2) and lane (18, 3), `PLACE` (ten chunk centres), the ten unit lanes, 4 tiles ping-pong in 8 s, action `walk`, the six unit kinds in turn.
- Run: still 10 s, pan 6 s, place 5 s (the ten placements, then a hold), a placement every 300 ms, `?fast=1` × 0.1; chunk 16 tiles (512 px); `DROP` 12.5 and 25 ms; percentile index floor(n·q); `?sky` default screen, `?order` default over, `?cap` off, `?soak` 0; the board clear `#0d1220`.
- Canvas: backing = round(CSS × dpr); no `ResizeObserver` in the env; `floorS` from play-stage; unit stamps at the rounded foot.
- Build: `BAD` /tools\/maker|catalogue\.json/; the ten PNGs from `data/templates/demo.tileproj/assets`; the `HTML` page string; `build.json` fields commit, node, entry and files.

## Acceptance
- `npm ci && npm run green` exits 0 at **1304 + 7 = 1311** or more, 0 failing; the shipped test is byte-identical to the kit's.
- Every counted file's blob equals the Files table; nothing outside it changed (besides `handback/`).
- `tsc -p tools/tsconfig.json`: only `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053), as on the base; `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean; `check:law` OK.
- `plants-f3c.py`: 18/18; F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12 and F0c 13/13 still caught; tree clean after each.
- All 25 smokes solo at 390 and 360 with the counts above; the kit's `smoke.mjs` `SMOKE PASS` with 15 `ok` lines.
- Rule 8 scan: `python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py <your base>` prints `rule-8 findings: 0`.
- Size: every file at or under its cap; total at or under 400 (400 is the hard gate; over it, stop and report, never wrap, split or join lines to fit).
- Shots: the kit smoke's two shots per width and the eight sky shots under `handback/step-f3c-t/r1/shots/`, and your by-eye sky decision (Ruling 9).
- Proxy table: one full desktop run of the built page pasted in the hand-back, labelled "proxy only".
- Hand-back paths: `python3 handoff/steps/tests/step-f3c-t/handback-paths.py handback/step-f3c-t` prints `handback paths: 0 hits`.
- `src/core/**`, `src/sim/**`, `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `data/**`, `fixtures/**`, `docs/**` and every kit folder unchanged.

## Must NOT
No edits outside the Files list. Nothing in `src/core/**` or `src/sim/**`, and no game rule anywhere in `src/`. Not `tools/maker/**`, `tools/play-stage/**`, `tools/art-bake/**`, `tools/export/**`, `data/**`, `fixtures/**`, `docs/**`, any kit folder, any existing test or smoke, the root `package.json` or `package-lock.json`. No project-format field, notice code or version; nothing stored. No `multiply` in the stored `Blend`. No dependency. No look work in Test (that is F3c-a and F3c-b, after the CEO's ruling). Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- **F3c-a and F3c-b**, designed after the CEO rules on the method from the phone tables (plan § (i)); the EA lines 4–5 above are drafts for them.
- **The stored sprite `shadow`** (r43, CN-030) and the reader's `shadowInvalid` row: F3c-a (the trial reads the manifest).
- **The palette-closure exemption list** (renderer-research L227(c)) gains shadow, grade and vignette as named ops (plan § (j) 4): with F3c-a/b, by EA and QA.
- **The r6b graded-village check (U4, C1–C4 at 1× against the Python checkpoint)**: needs F3c-b's real Test look; the trial's crop is for C3 and C4 only.
- **C2 for units** (a ramp-level pre-grade per weather) is F3c-b's method choice; the trial grades units through the screen layer.
- **Placing oaks and the house in Test** (F4b), and the old "pop" tree (CEO 5 Dec).

## Open points for QA (EA)
None blocking. Points to look at: drops at 120 Hz and 60 Hz come from one run's rAF gaps (`?cap=60` gives a true capped run); the 5-minute soak is `?soak=300`; Android graphics memory is not readable from a page; the screen layer is opaque factors rather than k/32 alpha (Ruling 7); r43's y down replaces ART1b2's old "y up" wording; a placement rebuilds only its chunk, and placements sit at chunk centres; the env drops `ResizeObserver` (Ruling 11); unit stamps sit on whole art px; the trial imports `src/editor/stage/retile.ts` (editor code in a tools page; the build refuses only `tools/maker`); C draws the shafts from one period tile, so C's layer memory is the shade chunks (about 6.3 MiB for the whole 40-tile map) plus small layers, against the plan's 8 MiB extra-memory threshold; at least 600 drawn frames per condition (plan) holds on a 120 Hz phone for still and pan, and all three conditions reach it at 120 Hz; the `?cap=60` run is for the 60 Hz drop count only, where pan and place draw fewer than 600, and QA accepted that drift.

## EA trial record
EA trialled this guide locally with `git am` on `9de0b03b` (not on GitHub): trial commit `4ac729a8afec02e40d28b1f6c1c22bdf08fdb98b`, tree `bd2272abc1c500d163f3bd43b75f32d2f6ff8173`; 392 counted lines of 400 (400 is the hard gate). Green 1311/1311; plants F3c-T 18/18, F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; 25 smokes PASS at 390 and 360 (in the fresh-clone run `s6a-win-rules` timed out once at 360 in its editor row and passed 18/18 on a solo rerun; this step changes no maker code); the kit smoke PASS (15 ok); tsc as Acceptance; Rule 8 scan 0. Headless desktop, PROXY ONLY (software raster, fast run): 0 still p50 0.2 / p95 0.3 ms, A still p50 22.1 / p95 26.2 ms, C still p50 0.3 / p95 0.4 ms (pan: 0.3/0.5, 22.4/32.2, 0.3/0.5; place: 0.2/0.3, 22.5/30.7, 0.3/0.4); C layers 6.8 MiB, A 1.4 MiB, canvas 5.3 MiB each; C worst chunk rebuild 4.6 ms; first draw 0 11.0, A 49.8, C 56.5 ms; no context loss. Headless rAF runs at 60 Hz, so every gap counts as a 120 Hz drop there; drawn-frame ms is CPU time in the callback, so GPU cost shows only in the gaps (a phone question). Sky band (U3): screen and world both stay on whole pixels and neither swims between the 0 and 1-tile pans at 1× and 4×; per U3, screen space.

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines and the exit codes of typecheck, lint, deps, check:state and check:law, plus the message of every failing test if any), Plants (each set's count line), Smoke (the 25 smokes with their ok counts at 390 and 360, and the kit smoke's lines), Shots (under `handback/step-f3c-t/r1/shots/`), Sky decision (Ruling 9, by eye), Proxy table (one full desktop run, "proxy only"), tsc (the three error lines), Rule 8 scan, Size (numstat against the caps), Blobs (each counted file's blob against the Files table), Decisions (Law 12, every default as listed above), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec, via Chief Of Staff):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-f3c-t/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-f3c-t/handback-paths.py handback/step-f3c-t` prints `handback paths: 0 hits`.
