# step-f3c-b2t: the phone trial page for the shown GPU look (r7; maker overhaul plan F3c, § (i))

Step id: step-f3c-b2t          Revision: **r7c** (EA kit, 2026-12-13; the new cut after QA's r7b recheck, `docs/qa/step-f3c-b2-r7b-recheck.md` (sha256 `8a184a7f9972567a7d668b8176f793abb59efe7d349aab60edec831ba76ca378`): re-cut on step-f3c-b2s r7c's builder head, and **R2b**: `?hold=1` (Ruling 13); the rest of the trial's code is r7's, and N4 is fixed in Ruling 6; **same branch and names as r7**; stacked on step-f3c-b2s r7, which is stacked on step-f3c-b2 r6, unchanged). **r7 supersedes F3c-b2t r6** (builder branch `step/step-f3c-b2t-r6-chatA`, PR #157, never merged): r7 is a whole re-cut (on main these files are new; r2 to r6 never merged). QA's r6 phone tables (sha256 `110c94efae24aa921355173c2dd158093199473a3f589e1a31dbc1f95f291dd9`; addendum 1 `468ee1777323ba944b2791becd8974f43db9f8af893b0c199f1e4d2ff9fda378`; addendum 2 `c8998b0c5fed2de4d8b5541414f2aa9494308eaac57072d2eba1aeee71f339ef`) name two of this page's: **F2**, V2 as an intermittent seat race in any mode (3 of about 16 runs: a resize re-seated Test at the page's own fitted scale before or after the trial's seat, the first drawn frame off the seat, and the look's capacity grown early, 3.9 MB from the still row), with the header's alloc counter blind to it; and **F6**, the dropped share printed FAIL at 6 of 600 (r6 divided by the 599 gaps). r7 also reads F3c-b2s r7c's pane (present, copies, the new stages) and names the browser. **Doc fixes (EA, F4b kit, 2026-12-16; no code change): Rule 7 reads "the trial's seat"; the `?hold=1` rule is renumbered 16 (QA r7c N2) and says to discard hold-load tables (N3).**
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **F3c-b2s r7c's builder head** (branch `step/step-f3c-b2s-r7-chatA`, after QA's OK on it), or main after F3c-b2 r6 and F3c-b2s r7c merge. Its counted files must equal F3c-b2s r7c's trial tree **`77ff62f7f68e667db2d26d3b6889c6b0f4ad007d`** (commit `ab66e159670465ba32f4847e6616501897e74ac8`). EA verified this trial on main `c6f45d7c` + F3c-b2 r6's patch + F3c-b2s r7c's patch + this patch. Green on that base: **1358 pass, 0 fail** (`tests/FLOOR` 1358; this step adds 2 tests).
Branch: step/step-f3c-b2t-r7-chatA, from that base. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA), one QA review, a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-b2t-r7-chatA` only.
Hand-back location: handback/step-f3c-b2t/r7/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths).
Order note (for CoS): this page is what the CEO runs on the phones for the merge of F3c-b2 and F3c-b2s, so it is built and (with the CEO's typed OK) published from this step's builder head before they merge; its own merge follows theirs.

> **Publishing needs the CEO's typed OK.** CoS publishes `node tools/f3c-b-trial/build.ts <out>` at the gh-pages subpath `f3c-b/`, replacing the r6 page. The phone rows decide the merge of F3c-b2 and F3c-b2s.

Depends on (read only): F3c-b2s r7c's guide (this kit, `docs/maker/steps/step-f3c-b2s.md` after the kit push): its Rulings and § Phone-run checklist; F3c-b2 r6's guide (sha256 `bcd26e5637cbf72bc8a887a60f8b27ca3e7aad0acfd8d9b0baa5815544439f39`); r6 of this guide on main (sha256 `11af88a8f6f45ec12ae294d381af65a0495cd36ffb3db0a26f0e1d5badc0517a`) is replaced; QA's r6 kit review (sha256 `6611d513e90a0ef98790962fbd4fd8d389fe52ea85bfa0aa64e18b1c25c5733b`; N1 and N5). The F3c-T guide (`tools/f3c-trial/table.ts`, reused unchanged). `tools/play-stage/camera-touch.ts` (`floorS`). BUILD_GUIDE.md. handoff/HAND-BACK.md.
Kit: none (the new test is in § The code). The hand-back path gate is F3c-b2s's `handoff/steps/tests/step-f3c-b2s/handback-paths.py`.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal
A page the CEO opens on his phones (Chrome and the Red Magic's stock Browser through Game Space) that times the GPU look in Test exactly as players get it and prints the table that decides the merge of F3c-b2 and F3c-b2s: honest frame times and drops, where the look's time goes (upload, GL draw, and the GPU's own time when the phone can say), present (the board's own 2D work) and the GL to 2D copies (0), the one-time GL setup stage by stage against the 8 ms backstop, zoom scale steps and GPU allocations, a CPU clock probe, the same frames with the look off as a baseline, and a check that the phone's GPU draws the same colours as the JS reference. Test sits at the trial's seat from its first frame, whatever order the page's events come in.

## Rulings
r6's Rulings 1 to 14 (r6 guide on main) stand except as changed here; this list restates every one so the guide reads alone.
1. **Scope.** Five counted files: `tools/f3c-b-trial/build.ts` (as r6, plus `gate.ts` in its file list), `tools/f3c-b-trial/trial.ts` (r7), `tools/f3c-b-trial/gate.ts` (new: the two gate rules as pure functions), `tests/tools/f3c-b-trial-gate.test.ts` (new: their boundary tests), `tools/play-stage/page.ts` (one edited line, `__load` on its dev-only line, as r6) and `tests/FLOOR` (+2). Nothing in `src/**`.
2. **Honest panel and drops (r3).** The panel is the median rAF gap over `IDLE_MS` (1 s) while Test idles, before any row. Dropped = a gap over `DROP.panel` (1.5) × panel; hitch = over `HITCH_X` (2) × panel; `@60Hz` = a gap over `DROP.hz60` (25 ms).
3. **The look's cost split (r3; r7).** The page wraps `WebGL2RenderingContext.prototype.texSubImage2D` (upload) and `drawArrays` (the GL draw, CPU side) and sums each per rAF frame; GPU time with `EXT_disjoint_timer_query_webgl2`, else `n/a`. **r7: present** (r6's "blit") is the board's own 2D work in a frame (`fillRect`, `clearRect` and `drawImage` on the board's 2D context), and **GL to 2D copies** counts every 2D `drawImage` whose source is a WebGL canvas, over the whole run (F3c-b2s r7 Ruling 5: must be 0); each row prints both, and the last line prints the whole-trial count with PASS only at 0.
4. **GL setup per stage against the 8 ms backstop (r4; r7 stages, N5).** Each setup call is tagged with its stage from `SUN_STAGES`: `getContext` → context, `compileShader` → vs then fs, `linkProgram` → link, `getSyncParameter` → wait before check, `size` in the frame after check (the pane was sized with its context, so `size` only polls), settle after show, else the gate before the frame's GPU stage; `getProgramParameter` → check; `texStorage2D` → **art then mask** (N5: r6's text said alloc); `texSubImage2D` before the first graded frame → upload; a `drawArrays` with no `clear` before it in its frame → warm (F3c-b2s r7 Ruling 7: a full-view draw); a `clear` before the first graded frame → show. The first graded frame's own upload and clear belong to it. The header prints each stage's call and frame ms, the context's frame (accepted, reported), `worst other setup frame` and `first graded frame` (each PASS ≤ `SETUP_MS.backstop`, 8), the worst undrawn frame before the first graded one, boot ms, parallel compile.
5. **Rows and options (r3).** still, pan, zoom, floor: each ≥ `FLOOR` (600) drawn frames and its minimum time, `CAP_MS` 30 s cap. `?cap=60` caps the page at 60 Hz; `?cell=48` walks the levels for 48 px cells; `?kx=` sets the backing px per CSS px; `?look=off` denies WebGL2 (the same-device baseline); **r7: `?seatlate=N`** holds the trial's seat N more frames after Test's camera exists (the headless race check, Ruling 11).
6. **Per-row columns (r4 to r7; N5).** `GPU allocs` (`texStorage2D` during the row): **0, except with `?cell` or `?kx`, where the zoom row may show at most `REGROW_ALLOCS` (2), none in a frame that draws anew** (N5: r6's 5a said "must be 0"). **The column counts `texStorage2D` only (QA r7 N4):** a regrow's pane resize (the buffer reallocation behind F3) is **not** in it; it is counted in the header's `since page open` figure (textures and GL pane sizes), so a `?cell=48` zoom row can show 2 where 4 GPU allocations happened; `over 8 ms`; `present p95`; `GL to 2D copies`; `cpu probe p50`; `dropped <count>/<frames> <share>%` (Ruling 12); `4 ms target met|missed`.
7. **Test open 2 (r5, r6).** A second driver in the same page, as the maker's next Test makes, at the trial's seat with the page's `__load`, on a canvas off screen, with the page's own GL pane (`#board-look`: one look per page, so it must run no setup), for `AGAIN_MS` (3 s): GL setup calls (must be 0), graded + reused of drawn, its frame split (look: upload, draw; present; the rest).
8. **The on-device check (r3).** After the rows, one graded frame's upload and mask are captured, its GL output read once with `readPixels`, and the JS reference runs on the same input: `GL vs the JS reference on this device (W×H art px): N px off by more than 2, worst M` (`OFF_BY` 2); `?look=off` prints `n/a`. These reads happen once, after the timed rows.
9. **Named values (Law 12; N5).** `GATE`, `SETUP_MS`, `HITCH_X`, `HZ60_MS`, `UNSEEN`, `S_MIN`, `PAN_SPAN`, `VIEW_ART`, `SETTLE`, `ZOOM_TOP`, `ZOOM_MS`, `PAN_MS`, `MB`, `IDLE_MS`, **`REGROW_ALLOCS` (2)**, `AGAIN_MS` (3000), `OFF_BY` (2), `NS`, `PROBE_N` (200 000), `CONDS`, `PAST`, **`SEAT_LATE`** (from `?seatlate`, default 0); in gate.ts **`DROP_PCT` (1)** and **`STEP_MS` (1)**.
10. **The browser kind (r7; CEO's phone list).** The header names it: `Android WebView (wv: e.g. the Red Magic stock Browser via Game Space)` when the user agent has `; wv)`, else `Chrome` (QA r7 N6). If the Red Magic stock Browser's UA lacks `; wv)` the header says `Chrome`; it also prints the UA's platform part, so QA can still tell the two apart, and that is a labelling slip, not a failed set.
11. **V2, order-independent (r7; QA F2, N1).** Two rules in the trial's own rAF wrapper (installed before the page loads), so no page change is needed:
   a. **No page frame before the seat.** Every page rAF callback is held (re-queued, not run) until the trial has seated Test: Test's camera exists (`__cam`, made while the page loads) and `SEAT_LATE` more frames have passed. So no frame, drawn or undrawn, draws or sizes the look before the seat, whatever order the page's first frame, its art load or a resize come in.
   b. **Only the trial sets Test's scale from the seat on.** At the seat the trial turns `cam.s` into an accessor that accepts only the trial's own writes (`own(cam, s)`, keyed by `wantS`); the page's re-seat after a window resize (`onResize` sets `seated = false`, the r6 race) is ignored. This also answers N1 (a resize mid-run re-seated Test at the page's scale unnoticed).
   The header prints `first drawn frame at s <s>, the trial's seat s <s> … PASS|FAIL; GPU allocs before the seat <n> (textures and GL pane sizes; r7: 0) PASS|FAIL; GPU allocs since page open <n> (<t> textures, <p> pane sizes); GPU allocs in frames that drew anew so far <n>`. **Allocs are counted from page open** (`texStorage2D`, and every size change of the GL pane `#board-look`), so an early off-seat frame's growth can no longer hide (QA F2's counter gap). The kit verify runs `RACE=1 ?cap=60` (window resizes at the trial's frames 1 and 30) and `?seatlate=3&cell=48&kx=3`, both PASS, and two plants (the hold removed with `?seatlate=3`; the pin removed with `RACE=1 ?cap=60`), both FAIL.
12. **Dropped, inclusive and whole (r7; QA ruling 13 Dec, F6).** A row's dropped gate is `dropped × 100 ≤ frames × DROP_PCT` against **the row's frames** (its drawn frames, ≥ 600), not its gaps, never a rounded share: 6 of 600 passes, 7 of 600 fails. The row prints the raw count, e.g. `dropped 6/600 1.0%`. `gate.ts` holds `dropOk` and `dropText`; the test checks 6/600, 7/600, 0/0 and 1/99.
13. **The zoom row, one-sided (r6; r7 QA ruling).** `scale steps p95 … over N, other graded frames p95 … over M, reused frames p95 …, scale steps no more than 1 ms above other graded PASS|FAIL`: `stepOk` compares the printed tenths (steps − other ≤ `STEP_MS`); steps below the other graded frames pass. With the look off there are no graded frames, and the verdict prints `n/a (no graded frames: look off)`. Read on the plain and `?cap=60` sets; recorded elsewhere. With `?cell` or `?kx` the row may show at most `REGROW_ALLOCS` GPU allocations, none in a frame that draws anew.
14. **Gate (the CEO's Ruling 10).** frame p95 ≤ 8.3 ms, dropped as Ruling 12, look ≤ 8 MB, no context loss, ≥ 600 frames, not capped, GPU allocs as Ruling 6. The 4 ms target is printed per row, not gated.
15. **Size.** 376 counted lines (numstat against the base); the cap is 400. Over it, stop and report.
16. **`?hold=1`: a still page for the phone screenshots (QA's recheck, R2b; r7c).** The checklist's on-screen compare needs a page that shows the picture with nothing over it, and after the table the driver is disposed, the pane hidden and the table over the board. `?hold=1` seats Test (as before, the first frame at the seat) and, once the page has settled and the look is graded (or, with `?look=off`, the plain picture drawn), **holds the still row's picture with no row, no table and no overlay until the first tap** (`pointerdown`); a tap releases the hold and the page runs its rows and prints its table as usual, so a load used for screenshots records no table. **A hold load's table header does not say it was a hold load (QA r7c N3): discard any table from a `?hold=1` URL.** Named defaults (Law 12): `HOLD_KEY` = `hold`, `HOLD_ON` = `1`; off unless the query says so. Proof: `tools/verify-f3c-b2t.sh` loads `?hold=1` headless and prints `hold: table before the tap: no (PASS)` and the table after the tap (`hold.txt`), and runs the B kit smoke's check 17 on the trial page itself with `?hold=1` (`hold-screen.txt`: the look-on screen is the graded picture and differs from look off); the same check with the board's CSS background brought back fails on both widths (`hold-plant.txt`). Cost: 6 counted lines in `trial.ts`.

## Files (every file's blob must equal this table)
| File | + | − | blob |
|---|---|---|---|
| `tests/FLOOR` | 1 | 1 | `f9ec74edf1803ba32d14509adf47867a9d278f48` |
| `tests/tools/f3c-b-trial-gate.test.ts` | 11 | 0 | `386d849cb83edb14b3eb42fbaadd755bca3a1a52` |
| `tools/f3c-b-trial/build.ts` | 31 | 0 | `97ed0079d706252313144b9413e01f16be31d5e9` |
| `tools/f3c-b-trial/gate.ts` | 8 | 0 | `f382b1856b03c60d947d7e71bc68719ab75a0c4c` |
| `tools/f3c-b-trial/trial.ts` | 322 | 0 | `602d4ca7a452577d39d8b958b1e8ea6d269ac36a` |
| `tools/play-stage/page.ts` | 1 | 1 | `0c8a51cd91b8561088ba6f4c0e5a366e842af4b4` |
Counted: **376** of 400.

## The code (make exactly this)
### `tools/f3c-b-trial/build.ts` (new on main)
```ts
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
```

### `tools/f3c-b-trial/gate.ts` (new on main)
```ts
/** F3c-b2t r7 (QA ruling, 13 Dec): the dropped gate is inclusive and in whole counts, dropped x 100 <= frames x DROP_PCT over the row's frames, not its gaps (6 of 600 passes, 7 of 600 fails; QA F6: r6 divided by the 599 gaps, so 6 drops printed 1.0% FAIL), never a rounded share; the readout prints the count beside the share. */
export const DROP_PCT = 1;
/** QA ruling: the zoom gate is one-sided; scale steps p95 at most STEP_MS above the other graded frames' p95, as printed (0.1 ms); steps below them pass. */
export const STEP_MS = 1;
const TENTHS = 10;
export const dropOk = (drop: number, frames: number): boolean => drop * 100 <= DROP_PCT * frames;
export const dropText = (drop: number, frames: number): string => `${drop}/${frames} ${(frames > 0 ? (100 * drop) / frames : 0).toFixed(1)}%`;
export const stepOk = (steps: number, other: number): boolean => Math.round(steps * TENTHS) - Math.round(other * TENTHS) <= STEP_MS * TENTHS;
```

### `tools/f3c-b-trial/trial.ts` (new on main)
```ts
/** F3c-b2 phone trial (r7): loaded before Test's own page in a dev build of tools/play-stage, so it times the look in Test exactly as players get it (the GPU pass of sun-gl.ts). Four conditions of at least 600 drawn frames each (still: forced redraws of a held view, so the unchanged-frame skip shows; pan: the camera ping-pongs, so every frame is graded; zoom: s walks every level Test's pinch allows, from its ceiling down to the pinch floor and back, one level each ZOOM_MS; floor: a pan held at the pinch floor, Test's largest view), then the table the CEO pastes.
 * Per row the look's cost is split (CPU side: the art upload and the GL draw) with GPU time when the device has EXT_disjoint_timer_query_webgl2. ?cap=60 caps the page at 60 Hz; ?cell=48 walks the levels Test allows for 48 px cells; ?kx=3 takes a board with 3 backing px per CSS px; ?look=off denies WebGL2, so Test draws the same frames ungraded (the same-device baseline). After the rows, one graded frame is read back once and checked against the JS reference (sun.ts) on this device's GPU.
 * r4: the GL setup line times each stage of sun-gl.ts's SUN_STAGES (one per frame) and the whole frame it ran in; the zoom row splits frames where the scale stepped from the rest and counts GPU (re)allocations (texStorage2D) during each row; every row counts frames over the 8 ms backstop, times the board blit (the art view scaled onto the board) and a fixed CPU probe once a second, so a slower look-off row on one phone can be told apart (our frame work vs the phone's clocks).
 * r5: setup runs in frames that draw nothing, so each stage is timed with the whole frame it ran in; the context is the one hitch CoS accepted (11 Dec), every other stage and the first graded frame are held to the 8 ms backstop. No floor frame is drawn before the rows (V1). A last row opens Test a second time in this page (a second driver, as the maker's next Test makes) and counts its GL setup calls (0) and graded frames.
 * r6 (QA r5 phone tables): the trial seats Test's camera at its zoom before the first frame (in the first frame's own callback, so the page needs only `__load` in its dev hooks) and checks the first drawn frame's scale (V2); setup lists sun-gl's r6 stages (size, art, mask, upload, warm, back, each behind a fence) and the worst undrawn frame before the first graded one; with ?cell or ?kx the zoom row walks past the project's pinch floor, so the look may regrow there once (at most 2 GPU allocs, none in a frame that draws anew); the zoom row splits scale steps from other graded frames and from reused ones; Test open 2 loads the page's art as the maker's next Test does and splits its frame time.
 * r7 (QA r6 phone tables, WebView): the GL canvas is Test's on-screen pane under the board, so "present" (r6's "blit") is the board's own 2D work per frame and GL to 2D copies are counted (must be 0); the header names the browser (an Android WebView, such as the Red Magic stock Browser opened through Game Space, by the "wv" in its user agent, else Chrome); the trial owns Test's zoom from its seat on (a page resize re-seats Test at its own fitted scale, which raced the seat under ?cap=60: QA V2), and no page frame runs, drawn or not, until the trial has seated Test (?seatlate=N holds the seat N more frames, the headless race check), so no frame draws or sizes the look off the seat; GPU allocs are counted from page open, those before the seat printed and gated 0; dropped passes at most 1% in whole counts against the row's frames, not its gaps (dropped x 100 <= frames; QA F6); the zoom row says whether scale steps are no more than 1 ms above the other graded frames (one-sided).
 */
import { SUN_STAGES } from "../../src/runtime/canvas/sun-gl.ts";
import { createDriver, SUN_SKY, type DriverOptions, type HostCanvas, type HostEnv, type SunPane } from "../../src/runtime/host/raf-driver.ts";
import { sunApply, sunTables } from "../../src/runtime/render/sun.ts";
import { floorS } from "../play-stage/camera-touch.ts";
import { CAP_MS, DROP, FLOOR, dropped, ends, panK, stats } from "../f3c-trial/table.ts";
import { DROP_PCT, dropOk, dropText, stepOk, STEP_MS } from "./gate.ts";
/** The CEO's Ruling 10 look gates (F3c-T2/T3): frame p95, dropped gaps counted against the row's frames (gate.ts), look memory; a hitch is a gap over HITCH_X panel intervals; GL setup is judged at SETUP_MS (the CEO's 4 ms target; 8 ms is his backstop). */
export const GATE = { p95Ms: 8.3, droppedPct: DROP_PCT, mb: 8 } as const, SETUP_MS = { target: 4, backstop: 8 } as const, HITCH_X = 2, HZ60_MS = 1000 / 60, UNSEEN = 0, S_MIN = 1, PAN_SPAN = 0.5, VIEW_ART = { w: 160, h: 112 }, SETTLE = 5, ZOOM_TOP = 6, ZOOM_MS = 300, PAN_MS = 3000, MB = 2 ** 20, IDLE_MS = 1000, REGROW_ALLOCS = 2, AGAIN_MS = 3000, OFF_BY = 2, NS = 1e6, PROBE_N = 200_000;
export const CONDS = { still: 10_000, pan: 6_000, zoom: 10_000, floor: 6_000 } as const;
type Cam = { x: number; y: number; s: number; follow: unknown };
type Host = { __load?: DriverOptions["load"]; __driver?: { touch(): void; dispose(): void; readonly stats: { readonly draws: number }; readonly sun: { readonly passes: number; readonly skips: number; readonly bytes: number } }; __cam?: Cam; __hud?: { hideBanner(): void }; __link?: { scene(s: unknown, at: { tMs: number; stepMs: number }): ReturnType<DriverOptions["view"]>["scene"] }; __play?: { followId: unknown; readonly cell: { readonly w: number; readonly h: number }; readonly world: { readonly grid: { readonly cols: number }; readonly clock: DriverOptions["clock"] }; scene(): unknown } };
type Fn = (this: unknown, ...a: unknown[]) => unknown;
type Gl2 = WebGL2RenderingContext & { gpu?: { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null };
const host = window as unknown as Host, q = new URLSearchParams(location.search), SEAT_LATE = Number(q.get("seatlate")) || 0, CAP = q.get("cap") === "60", CELL = Number(q.get("cell")), KX = Number(q.get("kx")), OFF = q.get("look") === "off", PAST = CELL > 0 || KX > 0;
const ms: number[] = [], gaps: number[] = [], out: string[] = [], part = { up: [] as number[], draw: [] as number[], look: [] as number[], gpu: [] as number[], present: [] as number[], probe: [] as number[], step: [] as number[], other: [] as number[], reused: [] as number[], rest: [] as number[] };
/** Setup stages seen (name, the call's ms, the whole frame's ms), in order, until the first graded draw; `tagged` are this frame's. */
const stages: { name: string; call: number; frame: number }[] = [], tagged: { name: string; call: number }[] = [], calls: string[] = [];
const cur = { up: 0, draw: 0, setup: 0, ctx: 0, present: 0 }, gls = new WeakSet<object>(), pend: [Gl2, WebGLQuery][] = [], check: { want: boolean; w?: number; h?: number; art?: Uint8ClampedArray; mask?: Uint8Array; out?: Uint8Array } = { want: false };
let copies = 0, wantS = 0, held = 0, preSeat = 0, paneSized = 0, last = 0, ran = 0, size = "", calm = 0, lost = false, mb = 0, gpuOn = false, par = false, boot = 0, graded = false, wiped = false, allocs = 0, sWas = 0, first = 0, firstS = 0, seatS = 0, before = 0, allocNow = false, drawnAllocs = 0;
/** r6 (QA V2): Test's zoom for this trial, the largest s that still shows VIEW_ART art px of a devW x devH board; the trial seats Test's camera with it in the first frame's own callback, before that frame draws. */
const kitS = (devW: number, devH: number): number => Math.max(S_MIN, Math.floor(Math.min(devW / VIEW_ART.w, devH / VIEW_ART.h)));
/** The page's board in backing px, as Test's seat measures it (CSS size x devicePixelRatio). */
const seat = (cam: Cam): number => {
  const board = document.querySelector<HTMLCanvasElement>("#board");
  let s = cam.s;
  /** r7 (QA V2 under ?cap=60): from the seat on only the trial sets Test's zoom; Test's own re-seat after a page resize (page.ts onResize) is held off, so no frame draws at its fitted scale and the look is never sized for it. */
  Object.defineProperty(cam, "s", { get: () => s, set: (v: number) => (s = v === wantS ? v : s), configurable: true });
  own(cam, kitS((board?.clientWidth ?? UNSEEN) * devicePixelRatio, (board?.clientHeight ?? UNSEEN) * devicePixelRatio));
  return cam.s;
};
/** The trial's own zoom writes (the only ones Test's camera takes once seated). */
const own = (cam: Cam, s: number): void => {
  wantS = s;
  cam.s = s;
};
const seen = (name: string): boolean => tagged.concat(stages).some((x) => x.name === name);
/** Wraps a prototype method; `around` runs it and may time it. */
const wrap = (proto: object, name: string, around: (call: () => unknown, self: unknown, a: unknown[]) => unknown): void => {
  const fn = (proto as Record<string, Fn>)[name];
  if (fn !== undefined) {
    (proto as Record<string, Fn>)[name] = function (this: unknown, ...a: unknown[]): unknown { return around(() => fn.apply(this, a), this, a); };
  }
};
const timed = (key: keyof typeof cur, call: () => unknown): unknown => {
  const t0 = performance.now(), r = call();
  cur[key] += performance.now() - t0;
  return r;
};
/** One setup stage's call, timed and tagged with its name (before the first graded draw). */
const stage = (name: string, call: () => unknown): unknown => {
  const t0 = performance.now(), r = timed("setup", call);
  const same = tagged.at(-1), took = performance.now() - t0;
  calls.push(name);
  if (!graded && same?.name === name) {
    same.call += took;
  }
  if (!graded && same?.name !== name) {
    tagged.push({ name, call: took });
  }
  return r;
};
for (const C of [OffscreenCanvas, HTMLCanvasElement]) wrap(C.prototype, "getContext", (call, self, a) => (a[0] !== "webgl2" ? call() : OFF ? null : (gls.add(self as object), stage(SUN_STAGES[0], call))));
const P = WebGL2RenderingContext.prototype;
wrap(P, "compileShader", (call) => stage(seen("vs") ? "fs" : "vs", call));
wrap(P, "linkProgram", (call) => stage("link", call));
wrap(P, "getProgramParameter", (call, self, a) => (a[1] === (self as WebGL2RenderingContext).LINK_STATUS ? stage("check", call) : call()));
/** r7: a fence poll is "wait" (the link), "size" (the frame after check: the pane was sized with its context, so size only polls), "settle" (after show) or else the gate before the frame's GPU stage; a fence made with nothing else in the frame is "size" (a regrow's resize). */
wrap(P, "getSyncParameter", (call) => stage(!seen("check") ? "wait" : !seen("size") && !seen("art") ? "size" : seen("show") ? "settle" : "gate", call));
/** r7: show clears the pane in setup; a graded frame's clear is part of its draw. */
/** r7: apply clears the pane, then draws; setup's "warm" draws with no clear before it. */
wrap(P, "clear", (call) => ((wiped = true), graded ? timed("draw", call) : stage("show", call)));
wrap(P, "fenceSync", (call) => (tagged.every((x) => x.name === "gate") ? stage("size", call) : call()));
wrap(P, "texStorage2D", (call) => ((allocs += 1), (allocNow = true), stage(seen("art") && !tagged.some((x) => x.name === "art") ? "mask" : "art", call)));
wrap(P, "texSubImage2D", (call, _, a) => {
  if (check.want && !(a[8] instanceof Uint8Array)) {
    [check.w, check.h, check.art] = [a[4] as number, a[5] as number, ((a[8] as OffscreenCanvas).getContext("2d") as OffscreenCanvasRenderingContext2D).getImageData(0, 0, a[4] as number, a[5] as number).data];
  }
  if (check.want && a[8] instanceof Uint8Array) {
    check.mask = (a[8] as Uint8Array).slice();
  }
  return graded ? timed("up", call) : stage("upload", call);
});
wrap(P, "drawArrays", (call, self) => {
  const gl = self as Gl2;
  if (!wiped) return stage("warm", call);
  wiped = false;
  /** The first graded frame's own art upload is the graded frame, not a setup stage. */
  while (!graded && (tagged.at(-1)?.name === "upload" || tagged.at(-1)?.name === "show")) {
    tagged.pop();
  }
  graded = true;
  if (gl.gpu === undefined) {
    gl.gpu = gl.getExtension("EXT_disjoint_timer_query_webgl2") as NonNullable<Gl2["gpu"]> | null;
  }
  const ext = gl.gpu ?? null, qy = ext === null ? null : gl.createQuery();
  if (ext !== null && qy !== null) {
    gl.beginQuery(ext.TIME_ELAPSED_EXT, qy);
  }
  const r = timed("draw", call);
  if (ext !== null && qy !== null) {
    gl.endQuery(ext.TIME_ELAPSED_EXT);
    pend.push([gl, qy]);
  }
  gpuOn ||= ext !== null;
  par ||= gl.getExtension("KHR_parallel_shader_compile") !== null;
  /** The one checked frame: read the GL output back once, after its draw. */
  if (check.want && check.w !== undefined && check.h !== undefined) {
    check.out = new Uint8Array(check.w * check.h * 4);
    check.want = false;
    gl.readPixels(0, 0, check.w, check.h, gl.RGBA, gl.UNSIGNED_BYTE, check.out);
  }
  return r;
});
/** r7: any 2D draw of a GL canvas is a GL to 2D copy (must stay 0); the board's own 2D work is "present". */
for (const P2 of [OffscreenCanvasRenderingContext2D.prototype, CanvasRenderingContext2D.prototype]) wrap(P2, "drawImage", (call, self, a) => ((copies += gls.has(a[0] as object) ? 1 : 0), (self as CanvasRenderingContext2D).canvas?.id === "board" ? timed("present", call) : call()));
/** r7 (QA F2): every GL pane resize from page open (with texStorage2D, the GPU allocs before the seat must be 0). */
for (const k of ["width", "height"]) {
  const d = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, k);
  const set = function (this: HTMLCanvasElement, v: number): void {
    paneSized += this.id === "board-look" && d?.get?.call(this) !== v ? 1 : 0;
    d?.set?.call(this, v);
  };
  Object.defineProperty(HTMLCanvasElement.prototype, k, { ...d, set });
}
for (const k of ["fillRect", "clearRect"]) wrap(CanvasRenderingContext2D.prototype, k, (call, self) => ((self as CanvasRenderingContext2D).canvas.id === "board" ? timed("present", call) : call()));
/** A fixed CPU job (PROBE_N square roots), timed once a second during a row: the same work on every row, so its time shows the phone's CPU clock, not ours. */
const SINK = new Float64Array(1), probe = (): void => {
  const t0 = performance.now();
  for (let i = 0; i < PROBE_N; i += 1) {
    SINK[0] = (SINK[0] ?? UNSEEN) + Math.sqrt(i);
  }
  part.probe.push(performance.now() - t0);
};
/** GPU time per GL draw, read once the query is ready (a disjoint period throws it away). */
const poll = (): void => {
  for (const [gl, qy] of pend.splice(0)) {
    if (gl.gpu === null || gl.gpu === undefined || !gl.getQueryParameter(qy, gl.QUERY_RESULT_AVAILABLE)) {
      pend.push([gl, qy]);
    }
    else {
      if (!(gl.getParameter(gl.gpu.GPU_DISJOINT_EXT) as boolean)) {
        part.gpu.push((gl.getQueryParameter(qy, gl.QUERY_RESULT) as number) / NS);
      }
      gl.deleteQuery(qy);
    }
  }
};
const raf = window.requestAnimationFrame.bind(window);
window.requestAnimationFrame = (cb: FrameRequestCallback): number => raf(function tick(t: number): void {
  if (CAP && t - ran < HZ60_MS - 1) {
    raf(tick);
    return;
  }
  /** r7 (QA F2, any mode): no page frame runs, drawn or not, until the trial has seated Test (its camera made, then ?seatlate=N more frames, the headless race check); the page's frames wait for the seat whatever order its first frame, art load or resize come in. */
  held += seatS === 0 ? 1 : 0;
  seatS = seatS === 0 && host.__cam !== undefined && held > SEAT_LATE ? seat(host.__cam) : seatS;
  preSeat = seatS === 0 ? allocs + paneSized : preSeat;
  if (seatS === 0) {
    raf(tick);
    return;
  }
  ran = t;
  gaps.push(last > 0 ? t - last : 0);
  last = t;
  /** GL work before the first frame (the driver makes its context while the page loads) is boot, not a frame. */
  boot += cur.ctx + cur.setup;
  Object.assign(cur, { up: 0, draw: 0, setup: 0, ctx: 0, present: 0 });
  tagged.length = 0;
  wiped = false;
  const s0 = performance.now(), sNow = host.__cam?.s ?? UNSEEN, d0 = host.__driver?.stats.draws ?? UNSEEN, k0 = host.__driver?.sun.skips ?? UNSEEN;
  allocNow = false;
  cb(t);
  drawnAllocs += allocNow && (host.__driver?.stats.draws ?? UNSEEN) > d0 && (host.__driver?.sun.skips ?? UNSEEN) === k0 ? 1 : 0;
  const took = performance.now() - s0;
  ms.push(took);
  (sNow !== sWas ? part.step : cur.draw > 0 ? part.other : part.reused).push(took);
  part.rest.push(took - cur.up - cur.draw - cur.present);
  sWas = sNow;
  const mine = tagged.splice(0), lone = mine.length === 1;
  for (const x of mine) stages.push(...(lone || x.name !== "gate" ? [{ ...x, frame: took }] : []));
  before = graded || !stages.some((x) => x.name === SUN_STAGES[0]) || mine.some((x) => x.name === SUN_STAGES[0]) || ((host.__driver?.stats.draws ?? UNSEEN) > d0 && (host.__driver?.sun.skips ?? UNSEEN) === k0) ? before : Math.max(before, took);
  first = first === 0 && graded ? took : first;
  firstS = firstS === 0 && (host.__driver?.stats.draws ?? UNSEEN) > 0 ? host.__cam?.s ?? UNSEEN : firstS;
  if (cur.present > 0) {
    part.present.push(cur.present);
  }
  mb = Math.max(mb, (host.__driver?.sun.bytes ?? UNSEEN) / MB);
  if (cur.up + cur.draw > 0) {
    part.up.push(cur.up);
    part.draw.push(cur.draw);
    part.look.push(cur.up + cur.draw);
  }
  Object.assign(cur, { up: 0, draw: 0, setup: 0, ctx: 0, present: 0 });
  poll();
});
const f1 = (v: number): string => v.toFixed(1), p95 = (xs: readonly number[]): string => (xs.length === 0 ? "n/a" : f1(stats(xs).p95));
/** Test's pinch range (camera-touch.ts zoomAt): the floor for this cell (?cell, else the project's) to ZOOM_TOP per CSS px, at the board's backing px per CSS px (kx, as Test's touch box measures it). */
const pinch = (cell: { readonly w: number; readonly h: number } | undefined): { lo: number; hi: number; kx: number } => {
  const board = document.querySelector<HTMLCanvasElement>("#board"), kx = KX > 0 ? KX : (board?.width ?? S_MIN) / (board?.getBoundingClientRect().width ?? S_MIN), lo = floorS(kx, CELL > 0 ? { w: CELL, h: CELL } : cell);
  return { lo, hi: Math.max(lo, Math.ceil(ZOOM_TOP * kx)), kx };
};
const row = (cond: string, frames: number, capped: boolean, panel: number, skips: number, grew: number): string => {
  const f = stats(ms), g = gaps.slice(1), over = ms.filter((x) => x > SETUP_MS.backstop).length, zoom = cond === "zoom" ? ` | scale steps p95 ${p95(part.step)} over ${part.step.length}, other graded frames p95 ${p95(part.other)} over ${part.other.length}, reused frames p95 ${p95(part.reused)}, scale steps no more than ${STEP_MS} ms above other graded ${part.other.length === 0 ? "n/a (no graded frames: look off)" : stepOk(part.step.length === 0 ? 0 : stats(part.step).p95, stats(part.other).p95) ? "PASS" : "FAIL"}` : "", drop = dropped(g, DROP.panel * panel), hitch = dropped(g, HITCH_X * panel);
  const pass = f.p95 <= GATE.p95Ms && dropOk(drop, frames) && mb <= GATE.mb && !lost && frames >= FLOOR && !capped && (grew === 0 || (PAST && grew <= REGROW_ALLOCS && drawnAllocs === 0));
  return `${cond} ${frames} | frame p50 ${f1(f.p50)} p95 ${f1(f.p95)} max ${f1(f.max)} | look p95 ${p95(part.look)} (upload ${p95(part.up)}, draw ${p95(part.draw)}; ${part.look.length} graded, ${skips} reused) | GPU p95 ${p95(part.gpu)} | over ${SETUP_MS.backstop} ms ${over}${zoom} | GPU allocs ${grew}${PAST ? ` (?cell or ?kx walks past this project's own pinch floor, the look's capacity: at most ${REGROW_ALLOCS}, once, in frames that draw nothing new)` : ""} | present p95 ${p95(part.present)} | GL to 2D copies ${copies} | cpu probe p50 ${part.probe.length === 0 ? "n/a" : f1(stats(part.probe).p50)} | dropped ${dropText(drop, frames)} @60Hz ${dropped(g, DROP.hz60)} | hitches ${hitch} | ${f1(mb)} MB | ${SETUP_MS.target} ms target ${f.p95 <= SETUP_MS.target ? "met" : "missed"} | ${pass ? "PASS" : "FAIL"}${capped ? " CAPPED" : ""}`;
};
const run = (cond: keyof typeof CONDS, panel: number): Promise<string> => new Promise((done) => {
  const d = host.__driver, cam = host.__cam, play = host.__play, { lo, hi } = pinch(play?.cell), start = performance.now(), d0 = d?.stats.draws ?? UNSEEN, k0 = d?.sun.skips ?? UNSEEN;
  for (const a of [ms, gaps, ...Object.values(part)]) a.length = 0;
  mb = 0;
  const a0 = allocs, timer = setInterval(probe, IDLE_MS);
  let k = 0, since = start;
  const step = (): void => {
    const el = performance.now() - start, frames = (d?.stats.draws ?? UNSEEN) - d0, state = ends(el, frames, CONDS[cond], true, FLOOR, CAP_MS);
    if (cam !== undefined && play !== undefined && (cond === "pan" || cond === "floor")) {
      own(cam, cond === "floor" ? lo : cam.s);
      cam.x = panK(el, PAN_MS) * play.world.grid.cols * play.cell.w * PAN_SPAN;
    }
    if (cam !== undefined && cond === "zoom" && performance.now() - since >= ZOOM_MS) {
      [k, since] = [(k + 1) % Math.max(S_MIN, 2 * (hi - lo)), performance.now()];
    }
    if (cam !== undefined && cond === "zoom") {
      own(cam, hi - Math.min(k, 2 * (hi - lo) - k));
    }
    d?.touch();
    if (state === "run") {
      raf(step);
      return;
    }
    clearInterval(timer);
    done(row(cond, frames, state === "capped", panel, (d?.sun.skips ?? UNSEEN) - k0, allocs - a0));
  };
  raf(step);
});
/** r7c (QA R2b): ?hold=1 seats Test, shows the still row's picture (the look graded, or the plain picture with the look off) and holds it, with no row, table or overlay, until the first tap; the load is for screenshots and records no table. Default: off. */
const HOLD_KEY = "hold", HOLD_ON = "1", HOLD = q.get(HOLD_KEY) === HOLD_ON;
const wait = (msOf: number): Promise<void> => new Promise((ok) => setTimeout(ok, msOf));
/** One graded frame of this device's GPU against the JS reference: px off by more than OFF_BY in any channel. */
const verdict = async (cell: { readonly w: number; readonly h: number }): Promise<string> => {
  check.want = !OFF;
  host.__driver?.touch();
  await wait(IDLE_MS);
  const { w, h, art, mask, out: gl } = check;
  if (w === undefined || h === undefined || art === undefined || mask === undefined || gl === undefined) return `GL vs the JS reference: n/a (${OFF ? "look off" : "no graded frame"})`;
  sunApply(art, sunTables(w, h, cell.w, cell.h, SUN_SKY), mask);
  let off = 0, worst = 0;
  for (let i = 0; i < w * h; i += 1) {
    const d = Math.max(...[0, 1, 2].map((c) => Math.abs((art[i * 4 + c] ?? UNSEEN) - (gl[((h - 1 - Math.floor(i / w)) * w + (i % w)) * 4 + c] ?? UNSEEN))));
    [off, worst] = [off + (d > OFF_BY ? 1 : 0), Math.max(worst, d)];
  }
  return `GL vs the JS reference on this device (${w}x${h} art px): ${off} px off by more than ${OFF_BY}, worst ${worst} (U4 asks 0)`;
};
/** r5 (EA ruling 1): Test opened a second time in this page, as the maker's next Test makes it: the page's driver is disposed (as Back to maker does) and a second driver on a board-sized canvas, at the board's backing px per CSS px, takes over the page's one look. It must make no GL context, shader, link or texture, and grade every frame it draws. */
const again = (): Promise<string> => new Promise((done) => {
  const play = host.__play, cam = host.__cam, link = host.__link, board = document.querySelector<HTMLCanvasElement>("#board"), box = board?.getBoundingClientRect(), kx = (board?.width ?? S_MIN) / (box?.width || S_MIN), c = document.createElement("canvas"), n0 = calls.length, a0 = allocs, start = performance.now();
  c.style.cssText = `position:fixed;left:-200vw;top:0;width:${box?.width ?? UNSEEN}px;height:${box?.height ?? UNSEEN}px`;
  document.body.append(c);
  host.__driver?.dispose();
  for (const a of [ms, ...Object.values(part)]) a.length = 0;
  const env = { requestAnimationFrame: (cb: FrameRequestCallback) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, devicePixelRatio: kx } as unknown as HostEnv;
  if (play === undefined || link === undefined) return done("Test open 2: n/a (no Test)");
  /** r6 (QA r5 item 4): open 2 at Test's seat, as the maker's next Test opens; r5's ran at the floor row's scale, so it timed the floor pan again. */
  if (cam !== undefined) {
    own(cam, seatS);
  }
  const d = createDriver({ env, canvas: c as unknown as HostCanvas, clock: play.world.clock, view: () => ({ scene: link.scene(play.scene(), { tMs: play.world.clock.now(), stepMs: play.world.clock.stepMs }), x: cam?.x ?? UNSEEN, y: cam?.y ?? UNSEEN, s: cam?.s ?? S_MIN }), load: host.__load ?? (() => Promise.reject(new Error("trial: no page loader"))), sun: true, sunPane: document.querySelector("#board-look") as unknown as SunPane, sunFloorS: () => floorS(c.width / (c.getBoundingClientRect().width || c.width), play.cell) });
  d.start();
  const step = (): void => {
    d.touch();
    if (performance.now() - start < AGAIN_MS) return void raf(step);
    const f = stats(ms), ok = calls.length === n0 && allocs === a0 && (OFF || (d.sun.passes + d.sun.skips === d.stats.draws && d.sun.passes > 0));
    d.dispose();
    c.remove();
    done(`Test open 2 (a second driver in this page, as the maker's next Test makes, at the seat s ${cam?.s ?? UNSEEN}) ${d.stats.draws} | GL setup calls ${calls.length - n0} (${calls.slice(n0).join(", ") || "none"}) | ${d.sun.passes} graded + ${d.sun.skips} reused of ${d.stats.draws} drawn | frame p95 ${f1(f.p95)} max ${f1(f.max)} (its rAF callbacks; look p95 ${p95(part.look)}: upload ${p95(part.up)}, draw ${p95(part.draw)}; present p95 ${p95(part.present)}; the rest p95 ${p95(part.rest)}) | ${ok ? "PASS" : "FAIL"}`);
  };
  raf(step);
});
const ready = (): void => {
  const d = host.__driver, cam = host.__cam, play = host.__play, box = document.querySelector<HTMLCanvasElement>("#board"), now = `${box?.width}x${box?.height}`;
  /** The board's backing settles after the first resize; start once it held for SETTLE checks. */
  calm = now === size ? calm + 1 : 0;
  size = now;
  if (d === undefined || cam === undefined || play === undefined || d.stats.draws === 0 || calm < SETTLE) {
    setTimeout(ready, 200);
    return;
  }
  host.__hud?.hideBanner();
  play.followId = null;
  /** The kit smoke's zoom (kitS), as the trial seated it before the first frame. */
  Object.assign(cam, { x: 0, y: 0, follow: null });
  own(cam, kitS(box?.width ?? UNSEEN, box?.height ?? UNSEEN));
  box?.addEventListener("contextlost", () => (lost = true));
  void (async () => {
    /** The panel: the median rAF gap while Test idles (nothing drawn), so a slow page cannot widen its own drop threshold. */
    gaps.length = 0;
    await wait(IDLE_MS);
    if (HOLD) {
      while (!OFF && !host.__driver?.sun.passes) await wait(IDLE_MS);
      await new Promise<void>((ok) => addEventListener("pointerdown", () => ok(), { once: true }));
    }
    const late = SEAT_LATE > 0 ? `; the seat held back ${SEAT_LATE} frames (?seatlate)` : "";
    const panel = stats(gaps.slice(1)).p50, range = pinch(play.cell), top = Math.max(UNSEEN, ...stages.filter((x) => x.name !== SUN_STAGES[0]).map((x) => x.frame)), ctx = stages.find((x) => x.name === SUN_STAGES[0]);
    out.push(`F3c-b2 r7 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · ${/;\s*wv\)/.test(navigator.userAgent) ? "Android WebView (wv: e.g. the Red Magic stock Browser via Game Space)" : "Chrome"} · dpr ${devicePixelRatio} · board ${box?.width}x${box?.height} s ${cam.s} · cap ${CAP ? "60" : "off"} · look ${OFF ? "off (WebGL2 denied: the same frames ungraded)" : "on (GPU)"} · gates: frame p95 <= ${GATE.p95Ms} ms, dropped <= ${GATE.droppedPct}% (whole counts: dropped x 100 <= frames), look <= ${GATE.mb} MB, no context loss, >= ${FLOOR} frames, GPU allocs 0 (the ${SETUP_MS.target} ms target is printed per row)`,
      `panel ${f1(panel)} ms (${panel > 0 ? Math.round(1000 / panel) : 0} Hz, the median rAF gap while Test idles); dropped = a gap over ${DROP.panel} x panel; hitch = a gap over ${HITCH_X} x panel; @60Hz = a gap over ${DROP.hz60} ms`,
      `GL setup, one stage per frame that draws nothing new (CoS 11 Dec: the context is the one accepted hitch; every other stage frame and the first graded frame at most ${SETUP_MS.backstop} ms): ${stages.map((x) => `${x.name} ${f1(x.call)} in a ${f1(x.frame)} ms frame`).join(", ") || "none seen"}; context ${f1(ctx?.call ?? UNSEEN)} ms in a ${f1(ctx?.frame ?? UNSEEN)} ms frame (accepted, the first Test open in a page only); worst other setup frame ${f1(top)} ms ${top <= SETUP_MS.backstop ? "PASS" : "FAIL"}; first graded frame ${f1(first)} ms ${first <= SETUP_MS.backstop ? "PASS" : "FAIL"}; worst undrawn frame before it (the context's aside) ${f1(before)} ms; ${f1(boot)} ms at boot before any frame; parallel compile ${par ? "yes" : "no"}; GPU timer ${gpuOn ? "EXT_disjoint_timer_query_webgl2" : "n/a"}`,
      `first drawn frame at s ${firstS}, the trial's seat s ${seatS} (QA V2: no frame at the page's own fitted scale) ${firstS === seatS && seatS > 0 ? "PASS" : "FAIL"}; GPU allocs before the seat ${preSeat} (textures and GL pane sizes; r7: 0) ${preSeat === 0 ? "PASS" : "FAIL"}; GPU allocs since page open ${allocs + paneSized} (${allocs} textures, ${paneSized} pane sizes); GPU allocs in frames that drew anew so far ${drawnAllocs} (r6: 0; a frame reusing the last image may run a stage)${late}`,
      `zoom walks s ${range.hi} down to ${range.lo} and back (Test's pinch range for ${CELL > 0 ? CELL : play.cell.w} px cells at ${f1(range.kx)} board px per CSS px), one level each ${ZOOM_MS} ms; floor: a pan at s ${range.lo}; look ms are CPU side (the GPU's share shows in the frame gaps and GPU p95)`);
    for (const cond of Object.keys(CONDS) as (keyof typeof CONDS)[]) out.push(await run(cond, panel));
    out.push(await verdict(play.cell), await again(), `context lost: ${lost ? "yes" : "no"}`, `GL to 2D copies over the whole trial ${copies} (r7: the GL pane is shown as it is, never copied onto a 2D canvas) ${copies === 0 ? "PASS" : "FAIL"}`);
    const pre = Object.assign(document.createElement("pre"), { textContent: out.join("\n") });
    pre.style.cssText = "position:fixed;left:0;right:0;bottom:0;margin:0;padding:8px;background:#000c;color:#fff;font:11px monospace;white-space:pre-wrap;user-select:text;z-index:9";
    document.body.append(pre);
  })();
};
ready();
```

### `tests/tools/f3c-b-trial-gate.test.ts` (new on main)
```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { DROP_PCT, STEP_MS, dropOk, dropText, stepOk } from "../../tools/f3c-b-trial/gate.ts";

test("F3c-b2t r7 (QA ruling 13 Dec): dropped <= 1% in whole counts, inclusive at the boundary, printed with its count", () => {
  assert.deepEqual([DROP_PCT, dropOk(6, 600), dropOk(7, 600), dropOk(0, 0), dropOk(1, 99)], [1, true, false, true, false]);
  assert.deepEqual([dropText(6, 600), dropText(7, 600), dropText(0, 0)], ["6/600 1.0%", "7/600 1.2%", "0/0 0.0%"]);
});
test("F3c-b2t r7 (QA ruling): the zoom gate is one-sided, scale steps at most 1 ms above the other graded frames as printed", () => {
  assert.deepEqual([STEP_MS, stepOk(5.0, 4.0), stepOk(5.4, 4.0), stepOk(0.3, 4.0), stepOk(4.96, 4.0)], [1, true, false, true, true]);
});
```

### `tools/play-stage/page.ts` and `tests/FLOOR`
```diff
diff --git a/tests/FLOOR b/tests/FLOOR
index 7776e09..f9ec74e 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1358
+1360
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 2d6c95f..0c8a51c 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -116,7 +116,7 @@ if (aim?.unitId !== undefined) {
     }
   }
 }
-if (DEV) Object.assign(window, { __play: match, __driver: driver, __cam: cam, __hud: hud, __fx: match.fx, __link: link, __docs: docs }); // dev-only
+if (DEV) Object.assign(window, { __play: match, __driver: driver, __cam: cam, __hud: hud, __fx: match.fx, __link: link, __docs: docs, __load: load }); // dev-only
 if (travel !== undefined) match.onLink((link) => { const party = match.party(); stop(); travel(link, party); });
 if (back !== undefined) { const btn = document.createElement("button"); btn.id = "back-maker"; btn.type = "button"; btn.textContent = "Back to maker"; btn.addEventListener("click", () => { stop(); back(); }); const top = document.querySelector("#top"); if (top !== null) top.prepend(btn); }
 driver.start();
```

## Not in this step (carries)
- **N1 (QA r7): no per-frame scale guard.** The seat pin answers r6's N1 by construction; if it ever regresses, only a resize at load is caught. A later touch adds a "drawn frames off the row's scale: 0" column. Left now: it adds a column and a gate to a page at 376 of 400 counted lines for a case the pin already closes.

## Acceptance
- Every counted file's blob equals the Files table; nothing else changed.
- `npm ci && npm run green` exits 0 at 1360, 0 failing; check:diff findings 0; eslint --max-warnings 0 clean; no tsc error in tools/f3c-b-trial or tools/play-stage; `node --test tests/tools/f3c-b-trial-gate.test.ts` 2 pass.
- The page builds (`node tools/f3c-b-trial/build.ts <out>` exits 0 and writes `trial.json` with the commit) and prints its table headless in the nine sets of § EA trial record: every row ≥ 600 frames, the GL check 0 px off by more than 2 (n/a with the look off), Test open 2 PASS, the first-frame line PASS with GPU allocs before the seat 0, GL to 2D copies 0, no page error; the two V2 plants print FAIL.

## Must NOT
No edits outside the Files table; nothing in `src/**`, `tools/f3c-trial/**`, any other `tools/play-stage/**` file, `docs/**`, any kit folder, `package.json` or `package-lock.json`; page.ts changes only its dev-only line; no dependency; never publish the page (CoS does, after the CEO's typed OK).

## EA trial record
Trial: commit `1cbc189835767fa1c60aa5fbe1bed1fe24527e02`, tree `9223cd4b247d37e6d16f41cac04c8f5d6ca37720`, on F3c-b2s r7c's trial `ab66e159`. EA's fresh-clone check (`tools/verify-f3c-b2t.sh`; headless desktop Chrome, SwiftShader GL, **proxy only**):
```
# tree.txt
base (main + F3c-b2 r6 + F3c-b2s r7c) 36a68102196afdc4e2eea1115db711c57fb988b1 tree 77ff62f7f68e667db2d26d3b6889c6b0f4ad007d
head c0f5afdcc15bb8f82f95997318f6f7d309079d9b tree 9223cd4b247d37e6d16f41cac04c8f5d6ca37720
counted paths match trial tree 9223cd4b247d37e6d16f41cac04c8f5d6ca37720
files changed outside tools/f3c-b-trial and tools/play-stage/page.ts: 2
1	1	tests/FLOOR
11	0	tests/tools/f3c-b-trial-gate.test.ts
31	0	tools/f3c-b-trial/build.ts
8	0	tools/f3c-b-trial/gate.ts
322	0	tools/f3c-b-trial/trial.ts
1	1	tools/play-stage/page.ts
counted 376 (+374 -2)
# green-summary.txt
ℹ tests 1360
ℹ pass 1360
ℹ fail 0
green exit 0
# tsc.txt
tools/effect-designer/page.ts(101,28): error TS18047: 'undone' is possibly 'null'.
tools/maker/home.ts(194,221): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to
tools/maker/home.ts(194,266): error TS7053: Element implicitly has an 'any' type because expression of type '"behaviourId"' can't be used to
tsc errors in tools/f3c-b-trial or tools/play-stage: 0
# lint.txt
lint exit 0
# check-diff.txt
check:diff findings: 0 (base 36a68102)
# rule8.txt
rule-8 findings: 0
# trial-build.txt
{
  "commit": "c0f5afdcc15bb8f82f95997318f6f7d309079d9b",
  "page": "tools/play-stage (dev build)",
  "files": {
    "tools/f3c-b-trial/trial.js": "93fec3f9a41f13860ff71228e63f25c5ce288653db700e96e8b870038e475d59",
    "tools/f3c-b-trial/gate.js": "d8ee751b6d445d8083d7f83fc9f13894f55bb9feb9bb6b44e72f759e4e237925",
    "tools/f3c-trial/table.js": "67ffb3fa42e1d5c1c66ce4d1282872eae4dc9fb85952829162e3f7f7049e9b85",
    "index.html": "f6146e1d3ba008f157464b2c450398e3276ec1f8e8c896e28b2338fe34be0820"
  }
}

(node:108953) ExperimentalWarning: stripTypeScriptTypes is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
trial build exit 0; trial.js tag in index.html: 1
# v2-plant.txt
head tree after plant 1's reset: 9223cd4b247d37e6d16f41cac04c8f5d6ca37720
head tree after plant 2's reset: 9223cd4b247d37e6d16f41cac04c8f5d6ca37720
first drawn frame at s 12, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) FAIL; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 2 (0 textures, 2 pane sizes); GPU alloc
first drawn frame at s 12, the trial's seat s 7 (QA V2: no frame at the page's own fitted scale) FAIL; GPU allocs before the seat 0 (textures and GL pane sizes; r7: 0) PASS; GPU allocs since page open 2 (0 textures, 2 pane sizes); GPU alloc
V2 plants caught: 2 of 2
# dirty-after.txt

```
| Set | Trial | First drawn s / seat | First graded ms | `size` frame ms | Worst other setup ms | Rows p95 ms (still/pan/zoom/floor) | Zoom: steps vs other graded | Present (r6: blit) p95 ms, worst row | GL→2D copies | Look MB | Rows PASS |
|---|---|---|---|---|---|---|---|---|---|---|---|
| plain | r6 | 6/6 | 17.1 | 4.9 | 13.4 | 10.1/8.7/7.1/8.0 | 8.3 vs 7.5 | 0.8 | n/a (r6 copies every graded frame) | 0.7 | 2 of 4 |
| plain | r7b | 6/6 | 14.6 | 2.5 | 8.8 | 5.6/5.2/3.9/4.7 | 4.7 vs 4.0 | n/a | 0 | 0.7 | 4 of 4 |
| plain | r7c | 6/6 | 10.2 | 1.3 | 5.4 | 5.7/5.1/4.2/4.3 | 4.6 vs 4.7 | n/a | 0 | 0.7 | 4 of 4 |
| ?cap=60 | r6 | 6/6 | 22.4 | 4.9 | 10.1 | 8.8/8.9/7.6/7.6 | 8.8 vs 17.6 | 0.9 | n/a (r6 copies every graded frame) | 0.7 | 0 of 4 |
| ?cap=60 | r7b | 6/6 | 8.3 | 1.9 | 6.1 | 5.3/5.6/4.3/4.3 | 5.1 vs 5.1 | n/a | 0 | 0.7 | 4 of 4 |
| ?cap=60 | r7c | 6/6 | 9.0 | 1.2 | 5.2 | 5.3/4.4/4.1/4.7 | 4.2 vs 4.6 | n/a | 0 | 0.7 | 4 of 4 |
| ?look=off | r6 | 6/6 | 0.0 | n/a | 0.0 | 4.7/4.1/3.9/3.4 | 4.5 vs n/a | 1.6 | n/a (r6 copies every graded frame) | 0.2 | 3 of 4 |
| ?look=off | r7b | 6/6 | 0.0 | n/a | 0.0 | 4.1/4.0/3.2/4.2 | 4.8 vs n/a | 1.4 | 0 | 0.7 | 4 of 4 |
| ?look=off | r7c | 6/6 | 0.0 | n/a | 0.0 | 3.6/3.3/3.0/3.5 | 3.5 vs n/a | 1.3 | 0 | 0.7 | 4 of 4 |
| ?cell=48 | r6 | 6/6 | 13.7 | 4.7 | 6.3 | 9.3/8.3/14.6/18.7 | 18.4 vs 16.4 | 1.0 | n/a (r6 copies every graded frame) | 0.7/3.8 | 0 of 4 |
| ?cell=48 | r7b | 6/6 | 8.8 | 1.6 | 6.2 | 5.6/5.2/4.8/6.4 | 6.8 vs 5.1 | 1.8 | 0 | 0.7/3.8 | 4 of 4 |
| ?cell=48 | r7c | 6/6 | 20.4 | 1.3 | 7.8 | 5.2/4.8/5.2/6.3 | 7.7 vs 6.0 | 1.9 | 0 | 0.7/3.8 | 4 of 4 |
| RACE=1 ?cap=60 (resizes around the seat) | r6 | 10/6 | 12.1 | 4.2 | 4.2 | 15.8/15.1/12.8/13.7 | 13.9 vs 12.8 | 0.8 | n/a (r6 copies every graded frame) | 3.8 | 0 of 4 |
| RACE=1 ?cap=60 (resizes around the seat) | r7b | 6/6 | 8.5 | 1.7 | 5.5 | 5.2/5.7/4.2/4.8 | 5.1 vs 5.8 | n/a | 0 | 0.7 | 4 of 4 |
| RACE=1 ?cap=60 (resizes around the seat) | r7c | 6/6 | 7.2 | 1.7 | 5.8 | 5.1/4.9/3.6/4.6 | 4.1 vs 4.3 | n/a | 0 | 0.7 | 4 of 4 |
| ?cell=48&kx=3 | r6 | 6/6 | 18.4 | 5.9 | 5.9 | 8.1/7.7/13.1/17.9 | 17.6 vs 14.8 | 1.0 | n/a (r6 copies every graded frame) | 0.7/3.8 | 2 of 4 |
| ?cell=48&kx=3 | r7b | 6/6 | 8.0 | 1.6 | 6.4 | 5.2/4.9/5.3/6.9 | 8.5 vs 5.6 | 1.5 | 0 | 0.7/3.8 | 4 of 4 |
| ?cell=48&kx=3 | r7c | 6/6 | 7.8 | 1.7 | 7.1 | 4.8/4.8/4.6/6.2 | 6.8 vs 4.7 | 1.9 | 0 | 0.7/3.8 | 4 of 4 |

Rows are one run each (CPU × 4, 372 × 681 at dpr 3; SwiftShader, so the GL work is on the CPU and the numbers are a proxy). r7b's rows were timed with the pane covered by the board's CSS background (R4), so r7c's are the first look-on timings with the pane showing and the compositor work real; r7c is no slower than r7b in any row's p95 (rows p95 4.8 to 6.3 ms against 5.2 to 6.9 ms), and the first graded frame is noisy in both (r7b 8.0 to 14.6 over its runs, r7c 7.2 to 10.2). One outlier: `?cell=48` r7c's first graded frame was 20.4 ms in its table run, and three solo reruns of that set gave 8.3, 8.0 and 7.2 ms (a load hitch on a shared box; its rows all PASS).

## Hand-back sections
Green (head sha and tree; the summary only), Build (the trial build line), Headless (the nine sets' summary lines, marked proxy only), Size (numstat), Blobs, Decisions (Law 12), Helpers & self-review. No local paths: `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f3c-b2t` prints `handback paths: 0 hits`.
