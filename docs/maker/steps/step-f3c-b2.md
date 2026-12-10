# step-f3c-b2: the sunny look in Test and exported games (driver wiring, the HUD drawn ungraded, packed look tables within a byte budget, builds sliced over frames, the unchanged-frame skip; maker overhaul plan F3c, § (i))

Step id: step-f3c-b2          Revision: r2 (EA kit, 2026-12-10; r1 came back NOT OK TO SEND on two must-fixes, memory at every zoom Test allows and fit builds against Ruling 10, both landed here; the phone trial page moved to its own small kit, step-f3c-b2t, to keep this step under 400 lines)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main after F3c-b1 merges.** Its tree must equal F3c-b1's trial tree **`cec4bb94155edd4daa9d987ec3b7d2d0a7ea4ae3`** for the counted files (`src`, `tests`, `tools`, `data`, `fixtures`, `scripts`, `package.json`; F3c-b1's trial commit `1d8a2f4ff972ffc5118304248e170ac8e31fb6db` is `96810856` plus F3c-b1's code). Today main is `9f9e70b44e43c713f886d2311dc2240bf4d56db7` (`96810856` plus CoS's docs-only F3c-b1 kit push; F3c-b1's code is not merged yet), so the EA trial was stacked on F3c-b1's trial commit and verified on `9f9e70b4` + F3c-b1's patch + this patch. Green on that base is **1346 pass, 0 fail** (`tests/FLOOR` 1346).
Branch: step/step-f3c-b2-r2-chatA, from CoS's kit-push commit on main after F3c-b1's merge. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f3c-b2-r2-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-f3c-b2/r2/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).
Re-base note (for CoS): send the go-line only once F3c-b1 is merged. If main then holds exactly F3c-b1's counted files (`git diff <F3c-b1 merge> -- src tests tools data fixtures scripts package.json` names nothing beyond F3c-b1's Files table, and the blobs equal its table), only the base sha and the doc hashes change. If F3c-b1 merged with any different counted blob, or G2 landed first, stop: EA re-cuts (G2 alone only re-sums the floor, Ruling 15).

> **F3c-b2 merges only after the phone tables pass and the CEO answers one question.** This step turns the look on in Test and in exported games (both run `tools/play-stage/page.ts`). QA's OK on the code is not enough: the merge waits on the CEO's phone rows from the trial page (step-f3c-b2t; § Phone-run checklist): Red Magic and S21, plain, `?cap=60` and `?cell=48`, every Ruling 10 gate, at least 600 frames per row; **and** on his answer to § Open CEO question (does Ruling 10's 8 ms ceiling cover the one-time table build?). Publishing the trial page needs the CEO's typed OK.

Depends on (cited by sha, read only; builders never edit `docs/**`):
- **F3c-b1's guide**, `docs/maker/steps/step-f3c-b1.md` (sha256 `69b93f18be6fe63cecfb61483d125c8bc0278e16c3d63fbab8bfc230d8d07135`), its Rulings 1–12 (the chain, rounding, anchors, mask, tables, gate) and its § F3c-b2 scope, which this guide fills. QA's F3c-b1 review `docs/qa/step-f3c-b1-kit-review.md` (sha256 `dcfa14e82266976e785bcf2fb1cef24b3de487e9236c187d15128d0b2de04944`, OK TO SEND) and QA's F3c-b kit r1 review `docs/qa/step-f3c-b-kit-r1-review.md` (sha256 `9a2f8f1869d5b02a48001f059ad9c1d554fe3147d2a949218e3c515394767e69`): its must-fixes 1–4 and item (a) land here (§ Decisions note, the QA table). **QA's F3c-b2 kit r1 review** `docs/qa/step-f3c-b2-kit-r1-review.md` (sha256 `72fce0603f175948869616cc54f0f2075f2987f1bbaea70aab373495efd06ffc`, NOT OK TO SEND): its must-fixes 1 (memory at every zoom) and 2 (fit builds against Ruling 10) and its notes land here (the r2 QA table).
- The CEO's PORT ruling (10 Dec 2026, via Chief Of Staff), as in F3c-b1.
- UX's ruling `F3C-B-RULING-Q2.md` (sha256 `d43cb773c72be4131e4d284f11f99021b8aa5f1aecbec5b228fd69361d128094`) and UX's addendum `F3C-B-RULING-Q2-ADDENDUM-r1.md` (sha256 `ca5806f2b13adc682fd5290f55b84ccc2a9b6c7be9a8767e3ced84a3f97bb4c3`), both 10 Dec 2026, held in the kit share folder, not pushed. Addendum point 2 (the HUD kept out of the look) is Ruling 4 here; point 1 (the vignette accepted off-centre) is F3c-b1's.
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `981b6874e809277842ad3e6d5502edf99bd1740dd3e4a3ad57976ff13f238b18`): § (i), the look gates. The F3c-T guide (sha256 `8325a612732c626911b2565ef8f0d0b28c18584767fd9905928e066c5f3b3ef9`; the trial table `tools/f3c-trial/table.ts`, reused unchanged), the F3c-T3 guide (sha256 `330ca5fa8f5b1f42172de4a68cdc1d75d739185933a0c8c0d7962b5add7543f0`; the amended Ruling 10 gates) and the F3c-a guide (sha256 `ba412c9143dc738dc41266ba1009a1b583049085b074a53e1a98f00276095080`; its kit smoke, superseded here, Ruling 14).
- BUILD_GUIDE.md (sha256 `d3c38669dbe2a0bb6ddbc6ba001a5bb81b9a1d7c1f095eab37483bc91d62f803`): Law 12 (no silent defaults), Law 13 (every cache has a stated bound), Rule 8 (one statement per line), the one-clock rule. handoff/HAND-BACK.md (sha256 `e10f93717a45e1aa90e21d41490b7d074e57e54a647e17313b1ca764983a629a`).
Read first: `src/runtime/host/raf-driver.ts` (`createDriver`, the frame path, `evict`, `dispose`), `src/runtime/render/sun.ts` (F3c-b1), `src/runtime/render/draw-list.ts` (`buildDrawList`, `DrawList.stand`), `tools/play-stage/page.ts`, `tools/play-stage/camera-touch.ts` (`floorS`, `zoomAt`: Test's pinch range), the shipped test, then this guide in full.
Kit: `handoff/steps/tests/step-f3c-b2/` (4 files plus `SHA256SUMS`, sha256 `cd9089959221fc67a4d84f93e24b5503464b018492a3f3c0ff5111cc27810ea1`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/runtime/render/sun-driver.test.ts` (new) verbatim to the same path in the repo; the kit folder is not counted and is not edited. The kit push also replaces `handoff/steps/tests/s8c-baseline-walk/smoke.mjs` (Ruling 13); it is not your edit.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Show the sunny look in Test and in exported games, exactly as F3c-b1 defined it, with the HUD left ungraded, the per-fit tables packed and kept within one byte budget (`LOOK_BYTES_MAX`, 8 MiB) at every zoom Test allows, table builds spread over frames so no frame does more than `FIT_BUILD_SLICE_MS` of build work, and unchanged frames reusing their graded image. The engine keeps no game clock for this: the host may hand it a work timer that only stops a build slice; it counts builds, slices, skips and bytes, and the trial page (step-f3c-b2t) does the frame timing. Nothing stored, no setting, no game rule.

## Rulings
1. **Scope.** F3c-b2 adds the `sun` option to `createDriver` (`SUN_DEFAULT` false) and turns it on in `tools/play-stage/page.ts` (Test and exported games). Every other caller (the maker map, previews, the tap-path pages) keeps `SUN_DEFAULT` off and draws as on the base. It adds the packed tables (`SunPack`, `sunPackStart`, `sunPackRows`, `sunApplyPacked` in sun.ts), the `LOOK_BYTES_MAX` budget, sliced builds (`FIT_BUILD_SLICE_MS`, the optional `HostEnv.now` that page.ts passes), the unchanged-frame skip, the HUD split and the mask's reused standing Set. `sunTables` keeps its signature and output; its per-px loop moves into `sunRows` (fields and flags) and `chainOf` (m and o), which the packed path shares, so both give the same bytes. F3c-b1's chain, rounding, anchors, mask rules, `SunTables` shape and gate are unchanged (the U4 gate still prints `U4 gate: 0 px off by more than 2`; F3c-b1's 35 plants are caught on this tree). The phone trial page `tools/f3c-b-trial/` is step-f3c-b2t, stacked on this step.
2. **Keyed only to runtime view state (DSK 1 and 2).** As F3c-b1: the inputs are the art view's size, the scene's tile size and this frame's draw list. The cache key and the skip signature are runtime values, never stored. No project, map, stage or profile field; no seed, anchor, setting or switch. If a build finds it needs a stored input, stop and report.
3. **The path (one art-res pass per graded frame).** With `sun` on, the driver keeps one art canvas of (`artW` + 1) × (`artH` + 1) px (one px past each edge for the sub-art-px pan), whose 2D context is asked for with `SUN_READ` (`{ willReadFrequently: true }`, so reads stay CPU-side). Per drawn frame: build the draw list at one art px per px, draw the world cmds, read the art view (`getImageData`), fill the mask (`sunTop`), apply the chain from the packed tables (`sunApplyPacked`, Ruling 5), write it back (`putImageData`), draw the HUD cmds (Ruling 4), then one scaled `drawImage` to the board. The mask's alpha lookup uses the host's `pixels`, else one read of the loaded sheet, kept for at most `imagesMax` ids and cleared with the image cache and on `dispose` (Law 13).
4. **The HUD is outside the look (UX addendum r1, point 2).** The grade, wash, glow, vignette, shafts and sky band apply to the world only. The draw list is split by band: cmds in `HUD_BAND` (`"ui"`, the band the engine keeps for in-game HUD) leave the world list; the world list is drawn, masked and graded; after the write-back the HUD cmds are drawn onto the art view through `hudPen` (a pen that draws without clearing), then the view goes to the board once. Self-lit world effects (glow and flash bands) are world and stay graded. Test's own HUD (top bar, unit plate, buttons) is page markup over the board and never enters the frame. **Proof:** test 3 (a canvas `ui` band is byte-identical with the look on and off; the same sprite in a world band is graded); the kit smoke's check 4, UX's on/off shot (`<width>-test-look-on.png` and `-look-off.png`; outside the board 0 px differ at 390 and 360, on the board most px differ); plants U1 (HUD graded) and U2 (HUD not drawn) are caught.
5. **`LOOK_BYTES_MAX` = 8 MiB: packed tables in one byte budget (QA r1 must-fix 1; Law 12 and 13).** Test's pinch reaches `floorS` = ceil(44 · kx / cell) (`tools/play-stage/camera-touch.ts`; kx is board px per CSS px): with a 48 px cell on a 1170 × 1992 board that is `s` 3 and a 391 × 665 px art view, where r1's float tables (33 B per art px) alone were 8.58 MB. **(a) Packed tables, same pixels.** Each art px's three rounded fields (glow, vignette, wash: integers of 1/`QUANT`, `FIELD` = 2^17 values each) and its two flags are packed into two 32-bit words, `SUN_PACK_B` = 8 B per art px; `sunApplyPacked` unpacks them and recomputes m and o with `chainOf`, the same expression `sunTables` uses, so the graded bytes are identical (test 8 compares both paths byte for byte on the largest view; the U4 gate passes). One fit at the 48 px floor is 2,080,120 B of tables plus 2,340,135 B of view buffers (art canvas 4 B, read-back 4 B, mask 1 B per art px: `VIEW_B` 9) = 4,420,255 B, about 4.2 MiB. **(b) One budget.** The driver keeps fits in a `Map` keyed by `${w}x${h}@${tileW}x${tileH}`, least recently used first. After every table use it evicts the least recently used fits, never the current one, until the tables kept plus the current view's buffers (and, while a build runs, its tables) fit `LOOK_BYTES_MAX` = 8 × 2^20 = 8,388,608 B. **Bound, in bytes:** the tables kept + a build in progress + the current view's buffers ≤ 8,388,608 B at every zoom Test allows on phone boards; at the 48 px floor that leaves room for the current fit and about 3.9 MB of other fits. `driver.sun.bytes` reports the count (a number, not a clock). The bound cannot hold when one fit alone is larger (desktop windows at kx 1, § Open points 1): then only the current fit is kept. **Proof:** test 6 walks every zoom Test allows (ceil(6 · kx) down to the floor and back) for 16 and 48 px cells on 390 × 664 and 360 × 800 CSS boards at dpr 3: `bytes` ≤ 8,388,608 after every level, the current fit kept, the floor's view and tables held; test 5 (s 1's build evicts the least recently used fit, not the newest; the exact byte count); test 4 (small fits are all kept and a return never rebuilds); test 8 (packed = float, byte for byte); plants C1 (budget ignored), C2 (newest evicted first), C3 (9 MiB), C4 (view buffers not counted), P1–P3 (packing), D1, D2.
6. **Table builds are sliced; Ruling 10's 8 ms ceiling is an open CEO question (QA r1 must-fix 2).** The CEO's words are "No rebuild may ever exceed 8 ms". r1's wording that set the build apart from Ruling 10 is withdrawn: the build is held to the ceiling by slicing, and whether the ceiling covers it at all is the CEO's call. The tables are built **on boot, on a resize or rotate, and on the first visit to a zoom level whose fit was evicted** (never on a held, panned or played view, never for a placement: test 2), and the build is now spread over frames: each drawn frame builds rows until `FIT_BUILD_SLICE_MS` = 4 ms of the host's work timer has passed (checked after each row, so a slice is at most 4 ms plus one row), and the build continues next frame. Meanwhile the last graded picture stays on the board (a zoom: the old zoom shows until the new fit is ready); at boot or on a new board size there is no graded picture of that size, so the frame is drawn ungraded until the build finishes. A pending build is redrawn every frame (due at once) and counts as one build only when complete. `driver.sun.slices` and `driver.sun.sliceMs` (the last slice's ms) feed the trial page's worst-slice column. Without a host timer (tests, other hosts) a build completes in one frame. **Proof:** test 7 (with a 1 ms-per-row fake timer the 97 × 65 fit takes more than ten frames, no slice over `FIT_BUILD_SLICE_MS` + one row, the boot frames match the look off, the result matches a whole build byte for byte, and on a zoom the graded frame holds with no read); plants S1–S5; the kit smoke's check 6 (no slice over 8 ms at 390 and 360) and its FIT BUILD SLICES lines. **Merge gate:** § Open CEO question.
7. **The unchanged-frame skip (QA must-fix 3).** A drawn frame whose signature equals the last graded frame's reuses the graded image already on the art canvas: no read, no mask, no grade, no write, only the scaled draw. The signature is the fit key, the art-px pan, the loaded image count, the lights and the draw list's cmds (`JSON.stringify`), plus the identity of the scene's `ground` and `above` layers; it is never used while the art backend is still loading (`art.busy()`). `stats.rev` is **not** in it: `touch()` and every scene object bump it each frame, so it would defeat the skip. Test draws nothing while the view holds; the skip serves forced redraws (`touch`, loading, lite-mode changes). `driver.sun.skips` counts skips. **Proof:** test 5 (five forced redraws of the same frame read nothing, the image is the graded one, a changed draw list is read again); plants K1 (skip off) and K2 (skip ignores the draw list); the kit smoke's check 1 (at least 3 of 5 forced redraws reuse the image).
8. **The no-reuse note (QA must-fix 3).** The 2D canvas API has no way to read pixels into an existing buffer: `getImageData` always returns a new `ImageData` (about 0.26 MB per graded frame at the 196 × 333 art view; the garbage collector reclaims it). The unchanged-frame skip is the 2D mitigation; a GPU path is out of scope. The mask buffer is reused (one view-sized byte array, reallocated only when the view size changes).
9. **The mask reuses one bounded Set (QA's F3c-b1 note: `sunTop` allocated a `Set` per call).** `sunTop` takes the standing set as an optional last argument; the driver passes one `Set` it keeps for its life (`standing`), and `sunTop` clears and refills it from `DrawList.stand` each frame, so it never holds more than one frame's standing cmds (Law 13) and nothing is allocated per frame. Callers that pass none (F3c-b1's tests) get a fresh set, as before. The mask's rule (`on = stand.has(i)`) is F3c-b1's, unchanged, so F3c-b1's plant anchors all still hold. **Proof:** test 6 (a set holding last frame's marks is refilled with exactly this list's, the mask is right, and a list with no standing cmds empties it); plant M1 (the set not cleared). F3c-b1's mask tests, its 35 plants and the U4 gate pass unchanged.
10. **One clock: the engine reads no clock of its own.** Game time stays on the `Clock`. The only timer is `HostEnv.now`, a work timer the host may pass (page.ts passes the browser's); the driver reads it only to end a build slice and to report `sliceMs`, never for game time, animation or frame pacing. The split timer and the hitch counter are on the trial page (step-f3c-b2t). Fences: no `performance`, `Date` or `Math.random` in sun.ts or raf-driver.ts; `check:law` one-clock passes.
11. **The phone trial page is step-f3c-b2t.** It moved to its own small kit (stacked on this step) so this step stays under the 400-line cap; its guide has the page's rulings. r2's changes there: the zoom row walks every level Test's pinch allows (from ceil(6 · kx) down to the floor and back, one level each 300 ms), `?cell=48` walks the levels for 48 px cells (the largest view), the MB column is the driver's own `sun.bytes` (the row's largest) and a worst-slice column replaces the fit-build frame time.
12. **Performance (proxy only; the phone decides).** Headless desktop (390 × 844, dpr 3; Test's board backing settles at 390 × 664 there, kx 1), from the step-f3c-b2t trial page: all 12 rows PASS (still, pan and zoom; plain, `?cap=60`, `?cell=48`, and `?cell=48&kx=3` on a 1170 × 1980 backing, the phone's pinch range `s` 18 down to 3); frame p95 2.4–5.5 ms; look p95 3.6–5.1 ms in still and pan at the smoke's play zoom; worst build slice 4.5 ms in any row; `?cell=48&kx=3` zoom row: 19 builds over 67 slices (the levels evicted on the way down rebuilt on the way back), look memory at most 7.9 MiB; **at the 48 px floor (`?cell=48`, `s` 1 at kx 1, 391 × 665 art px) the look pass alone was 9.8 ms p95 in the zoom row** (graded frames at the largest view; the row passes on frame p95 4.9 ms because most of its frames are smaller or reused; § Open points 5). The packed path recomputes m and o per px: in a node probe at 391 × 665 the apply took about 17–19 ms against 14–15 ms for the float tables (about 20% more), while the tables shrink from 33 B to 8 B per art px. On phones the read-back is the suspect if the look is slow (SwiftShader: `getImageData` about 9.5 ms per frame against 0.4 ms in software), so the phone rows are what count.
13. **One existing smoke is replaced by the kit (CoS pushes it; QA item (a)).** `handoff/steps/tests/s8c-baseline-walk/smoke.mjs` finds the hero by raw colour; the grade lifts the hero's pixels, so on Test (`sun` on) its check 4 "skirmish" fails with the hero on screen. The kit ships a replacement at the same path (sha256 `68712fa809ce68b24fdc3ab3a21ed512724575713c34ba5c1631a5c5de96cfdf`, git blob `dfc54ec7843e750c8b8bcdb0a2a2002db591dc0b`, base blob `b2091254939f0d0132cd2626e48fa3107ee241f8`; three lines change, the rest is byte-identical): (i) the colour test (`b > r + 25`, `b > g + 10`, `g > r + 10`, `b > 90`, `r < 130`); (ii) the two hero reads (check 1 "shop hero" and the skirmish foe) use the value `waitForFunction` returned instead of reading the board a second time. (ii) is the root fix of the known "shop hero finds no hero" flake: the finder also requires a square bounding box, and a second read one frame later could miss it (the graded colours sit near the thresholds, so the look made this more frequent). It is not a builder edit and not counted; run the 25 smokes with it. The hero is a world unit, so it is graded with the HUD excluded too. **Solo rates (EA, alternating base and trial, both with the replacement):** s8c trial: 10 of 10 solo runs pass; s8c base: 10 of 10 solo runs pass.
14. **F3c-a's kit smoke is superseded.** It counts `multiply` draws on the main board; with `sun` on they draw on the art canvas. The kit smoke's check 2 replaces it (multiply draws on the art view). The F3c-a kit folder is not edited; its result on the trial is recorded only.
15. **The floor and G2.** `tests/FLOOR` = your base's pass count + 10 (on this base 1346 + 10 = **1356**: `sun-driver.test.ts` 10). If G2 (3 tests) is on your base, use its pass count + 10; if F3c-b2 merges first, G2's floor becomes 1356 + 3. `check:floor` and `check:diff` must exit 0 (findings 0).
16. **Smokes.** All 25 smokes (s8c with the Ruling 13 replacement) and the kit smoke must pass at 390 and 360. If a smoke fails, rerun it solo the same number of times on your tree and on the base, and record both rates. Known base flakes: s8c check 1 "shop hero", s6b-levels checks 6–7 timeouts.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
| File | Change | Trial lines (+/−) | Cap | Blob after (trial) | Blob before (base) |
|---|---|---|---|---|---|
| `src/runtime/host/raf-driver.ts` | edit | +113 −6 | 125 | `3950318fbcfb1a167506b8c7726f46cb08feab73` | `eeeab580d213ec957d2a9623c715360845e928a5` |
| `src/runtime/render/index.ts` | edit | +1 −1 | 4 | `cfeb3397ed4fca345890c957acc9b7615692f9fd` | `4e9c23d748b608491dbc562de81ad9060b0f31ed` |
| `src/runtime/render/sun.ts` | edit | +66 −18 | 90 | `6c7584a8b7c705a58142a3e7797b1e0392a3ba11` | `e54ef842fd80ee98e5cea82b68adce0b39cab568` |
| `tests/FLOOR` | edit | +1 −1 | 4 | `ca6c07701dd95869d2f4fa3252a202729347b461` | `cd692fa07fb1d34658cf6e1abe405aae1501b3ab` |
| `tests/runtime/render/sun-driver.test.ts` | new | +188 −0 | 194 | `432bda86c348321809a6a8417278b710c68197f3` | new |
| `tools/play-stage/page.ts` | edit | +2 −2 | 6 | `ec71ba265ed0afb2a7bbaa9a428ee3b820563304` | `1846ee6fd46a93d2c7fa90f72ec7003264219904` |

Limit: **400** counted lines (399 in the trial; 400 is the hard gate). Over a cap or the limit, stop and report; don't wrap, split or join lines to fit.

### The edits (`git diff -U1`, base → trial; the shipped test is in the kit)
```diff
diff --git a/src/runtime/host/raf-driver.ts b/src/runtime/host/raf-driver.ts
index eeeab58..3950318 100644
--- a/src/runtime/host/raf-driver.ts
+++ b/src/runtime/host/raf-driver.ts
@@ -1,4 +1,4 @@
 import { type Clock } from "../../core/clock/index.ts";
-import { canvas2d, type Canvas2D, type CanvasLike } from "../canvas/canvas2d.ts";
-import { backingSize, chunkedList, fitView, needsDraw, present, shakeCam, snapCamera, steadyUi, type FrameStamp, type LightPlan, type Pixels, type RenderScene } from "../render/index.ts";
+import { canvas2d, type Canvas2D, type Canvas2DOptions, type CanvasLike } from "../canvas/canvas2d.ts";
+import { backingSize, buildDrawList, chunkedList, fitView, needsDraw, present, shakeCam, snapCamera, steadyUi, sunApplyPacked, sunPackRows, sunPackStart, sunTop, SUN_PACK_B, type Cam, type Fit, type FrameStamp, type LightPlan, type Pixels, type RenderScene, type Renderer, type DrawList, type SunPack } from "../render/index.ts";
 
@@ -14,2 +14,4 @@ export type HostEnv = {
   readonly ResizeObserver?: new (cb: (entries: readonly Resized[]) => void) => { observe(target: object, opts?: { box: string }): void; disconnect(): void };
+  /** F3c-b2: a ms work timer that only meters sliced look builds, never game time (the page passes the browser's); without one a build finishes in its first frame. */
+  readonly now?: () => number;
 };
@@ -24,4 +26,18 @@ export type DriverOptions = {
   readonly imagesMax?: number; // a6 (s34): loaded or asked ids kept (default 256); never drops one drawn this frame or named by the scene
+  /** F3c-b: compose at one art px per pixel, apply the sunny look (sun.ts), then scale up (default SUN_DEFAULT). */
+  readonly sun?: boolean;
 };
-export type Driver = { start(): void; touch(): void; catchUp(ms: number): void; dispose(): void; lite(mode: "auto" | "on" | "off"): void; readonly backend: Canvas2D; readonly stats: { frames: number; draws: number; rev: number; failed: number; errors: number; lite: boolean } };
+export type Driver = { start(): void; touch(): void; catchUp(ms: number): void; dispose(): void; lite(mode: "auto" | "on" | "off"): void; readonly backend: Canvas2D; readonly stats: { frames: number; draws: number; rev: number; failed: number; errors: number; lite: boolean }; readonly sun: { builds: number; skips: number; slices: number; sliceMs: number; bytes: number } };
+export const SUN_DEFAULT = false;
+/** The art view is read back every drawn frame, so its context asks for CPU-side pixels. */
+export const SUN_READ = { willReadFrequently: true } as const;
+/** UX addendum (2): the band the look never touches (the in-game HUD). */
+export const HUD_BAND = "ui";
+/** F3c-b2 QA must-fix 1 (Law 12): bytes for the kept look tables (one per fit: view size and tile size), a build in progress and the art view's buffers together; least recently used fits leave first, the current fit never. */
+export const LOOK_BYTES_MAX = 8 * 2 ** 20;
+/** Art view bytes per px: the art canvas, its read-back and the "on top" mask. */
+export const VIEW_B = 9;
+/** F3c-b2 QA must-fix 2 (Law 12): look-table build work per frame; a new fit's tables build over frames while the last graded frame (at boot or on a new board size, an ungraded one) shows. */
+export const FIT_BUILD_SLICE_MS = 4;
+const AGAIN = Number.NEGATIVE_INFINITY;
 const LITE = { frames: 60, onMs: 25, offMs: 18, holdMs: 10_000, holdMaxMs: 300_000, gapMs: 1000 } as const;
@@ -41,3 +57,3 @@ export function createDriver(o: DriverOptions): Driver {
   };
-  const backend = canvas2d(o.canvas, {
+  const opts: Canvas2DOptions = {
     images(id) {
@@ -51,3 +67,83 @@ export function createDriver(o: DriverOptions): Driver {
     ...(o.pixels === undefined ? {} : { pixels: o.pixels }),
-  });
+  };
+  const backend = canvas2d(o.canvas, opts), sun = o.sun ?? SUN_DEFAULT, artC = sun ? opts.makeCanvas(1, 1) : null, artG = artC?.getContext("2d", SUN_READ) ?? null, art = artC === null ? null : canvas2d(artC, opts), main = o.canvas.getContext("2d");
+  const alphas = new Map<string, Pixels>(), sunStats = { builds: 0, skips: 0, slices: 0, sliceMs: 0, bytes: 0 }, drawn = art ?? backend;
+  /** UX addendum (2): the HUD band is drawn onto the art view after the look, ungraded; this pen draws without clearing the frame. */
+  const hudPen: Renderer = { beginFrame: () => undefined, endFrame: () => undefined, drawImage: (...a) => art?.drawImage(...a), fillRect: (...a) => art?.fillRect(...a) };
+  const fits = new Map<string, SunPack>(), os = new Float64Array(3), now = o.env.now ?? (() => 0);
+  /** Least recently used fits out (never `keep`) until the tables plus `extra` (view buffers, a build in progress) fit LOOK_BYTES_MAX. */
+  const fitTo = (keep: string, extra: number): void => {
+    const total = (): number => [...fits.values()].reduce((n, t) => n + t.w * t.h * SUN_PACK_B, extra), old = [...fits.keys()].filter((k) => k !== keep);
+    while (total() > LOOK_BYTES_MAX && old.length > 0) fits.delete(old.shift() ?? keep);
+    sunStats.bytes = total();
+  };
+  let pending: { readonly key: string; readonly pack: SunPack } | null = null, shown = "";
+  /** The mask's standing set, reused every frame (cleared and refilled by sunTop; at most one frame's standing cmds). */
+  const standing = new Set<number>();
+  let top = new Uint8Array(0), graded = "", gradedOf: RenderScene | null = null;
+  /** Alpha for the "on top" mask: the host's pixels, else one read of the loaded sheet, kept for at most imagesMax ids. */
+  const alphaOf = (id: string): Pixels | undefined => {
+    const px = o.pixels?.(id), img = images.get(id) as { readonly width?: number; readonly height?: number } | undefined, hit = alphas.get(id);
+    if (px !== undefined || hit !== undefined || img?.width === undefined || img.height === undefined || art === null) return px ?? hit;
+    if (alphas.size >= max) {
+      alphas.clear();
+    }
+    const got = art.frame(id, 0, img.width, img.height);
+    if (got !== undefined) {
+      alphas.set(id, got);
+    }
+    return got;
+  };
+  /** F3c-b: the frame at 1x on the art canvas (one px past each edge for the sub-art-px pan), the look in place, then one scaled draw. Tables rebuild only when the view size or tile size changes. */
+  const drawSun = (scene: RenderScene, fit: Fit, cam: Cam, base: Cam, view: View): number => {
+    const w = fit.artW + 1, h = fit.artH + 1, fit1: Fit = { ...fit, s: 1, devW: w, devH: h, padX: 0, padY: 0 }, key = `${w}x${h}@${scene.tileW}x${scene.tileH}`;
+    const cam1: Cam = { ...cam, devX: Math.floor(cam.devX / fit.s), devY: Math.floor(cam.devY / fit.s) }, raw = buildDrawList(scene, fit1, cam1, o.clock.now(), o.clock.stepMs), list = steadyUi(raw, cam1.devX - Math.floor(base.devX / fit.s), cam1.devY - Math.floor(base.devY / fit.s));
+    if (art === null || artC === null || artG === null || main === null) return list.dueMs;
+    let tables = fits.get(key);
+    if (tables === undefined) {
+      const build = pending?.key === key ? pending : { key, pack: sunPackStart(w, h, scene.tileW, scene.tileH, true) }, t0 = now();
+      pending = build;
+      fitTo(key, w * h * (VIEW_B + SUN_PACK_B));
+      tables = sunPackRows(build.pack, () => now() - t0 >= FIT_BUILD_SLICE_MS) ? build.pack : undefined;
+      sunStats.slices += 1;
+      sunStats.sliceMs = now() - t0;
+      sunStats.builds += tables === undefined ? 0 : 1;
+    }
+    if (tables !== undefined) {
+      pending = null;
+      fits.delete(key);
+      fits.set(key, tables);
+      fitTo(key, w * h * VIEW_B);
+    } else if (shown === `${fit.devW}x${fit.devH}`) {
+      return AGAIN;
+    }
+    top = top.length === w * h ? top : new Uint8Array(w * h);
+    /** QA must-fix 3: a drawn frame whose draw list, fit, pan, lights, tile layers and loaded art equal the last graded frame's reuses that graded image (no read, no grade). */
+    const sig = `${key}|${cam1.devX},${cam1.devY}|${images.size}|${JSON.stringify(view.lights ?? null)}|${JSON.stringify(list.cmds)}`;
+    const world: DrawList = { ...list, cmds: list.cmds.filter((cmd) => cmd.band !== HUD_BAND) }, hud: DrawList = { cmds: list.cmds.filter((cmd) => cmd.band === HUD_BAND), dueMs: list.dueMs };
+    const same = tables !== undefined && sig === graded && scene.ground === gradedOf?.ground && scene.above === gradedOf.above && !art.busy();
+    sunStats.skips += same ? 1 : 0;
+    if (!same) {
+      art.world(scene, stats.rev);
+      present(art, fit1, world, clear, view.lights === undefined ? undefined : () => {
+        if (view.lights !== undefined) {
+          art.lights(view.lights, fit1, cam1);
+        }
+      });
+      const img = tables === undefined ? undefined : artG.getImageData?.(0, 0, w, h);
+      if (img !== undefined && tables !== undefined) {
+        sunTop(raw.stand === undefined ? world : { ...world, stand: raw.stand }, w, h, alphaOf, top, [-cam1.devX, -cam1.devY, scene.cols * scene.tileW - cam1.devX, scene.rows * scene.tileH - cam1.devY], standing);
+        sunApplyPacked(img.data, tables, top, os);
+        artG.putImageData?.(img, 0, 0);
+      }
+      present(hudPen, fit1, hud, clear);
+      graded = tables === undefined ? "" : sig;
+      gradedOf = scene;
+    }
+    backend.beginFrame(fit, clear);
+    main.drawImage(artC, 0, 0, w, h, fit.padX - (cam.devX - cam1.devX * fit.s), fit.padY - (cam.devY - cam1.devY * fit.s), w * fit.s, h * fit.s);
+    backend.endFrame();
+    shown = tables === undefined ? "" : `${fit.devW}x${fit.devH}`;
+    return tables === undefined ? AGAIN : list.dueMs;
+  };
   const onVis = (): void => {
@@ -83,3 +179,11 @@ export function createDriver(o: DriverOptions): Driver {
     const stamp: FrameStamp = { rev: stats.rev, tMs: o.clock.now(), s: fit.s, devW: fit.devW, devH: fit.devH, camDevX: cam.devX, camDevY: cam.devY };
-    if (!needsDraw(prev, due, stamp) && !(backend.busy() && (!backend.stats.missing || backend.stats.capped))) return;
+    if (!needsDraw(prev, due, stamp) && !(drawn.busy() && (!drawn.stats.missing || drawn.stats.capped))) return;
+    if (art !== null) {
+      prev = stamp;
+      due = drawSun(current, fit, cam, base, view);
+      stats.draws += 1;
+      lastDraw = ts;
+      evict();
+      return;
+    }
     backend.world(current, stats.rev);
@@ -92,2 +196,3 @@ export function createDriver(o: DriverOptions): Driver {
     stats, backend,
+    sun: sunStats,
     start() { if (disposed) return; live = true; if (handle === 0) handle = o.env.requestAnimationFrame(frame); },
@@ -100,2 +205,4 @@ export function createDriver(o: DriverOptions): Driver {
       o.env.document.removeEventListener("visibilitychange", onVis); ro?.disconnect(); backend.dispose(); images.clear(); asked.clear(); recent.clear(); flight.clear();
+      art?.dispose();
+      alphas.clear();
     },
diff --git a/src/runtime/render/index.ts b/src/runtime/render/index.ts
index 4e9c23d..cfeb339 100644
--- a/src/runtime/render/index.ts
+++ b/src/runtime/render/index.ts
@@ -21,2 +21,2 @@ export { LOOK, lookBox, lookId, lookPixels, lookSize, recolour, rgbOf, turnTag }
 export { clipIndex, createFxLive, type FxLive, type LiveEvent, type LiveFx, type LiveGrid, type LiveOut, type LiveUnit } from "./fx-live.ts";
-export { BAYER, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH, rint, sunApply, sunTables, sunTop, type SunTables } from "./sun.ts";
+export { BAYER, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH, rint, sunApply, sunApplyPacked, sunPackRows, sunPackStart, sunTables, sunTop, SUN_PACK_B, type SunPack, type SunTables } from "./sun.ts";
diff --git a/src/runtime/render/sun.ts b/src/runtime/render/sun.ts
index e54ef84..6c7584a 100644
--- a/src/runtime/render/sun.ts
+++ b/src/runtime/render/sun.ts
@@ -35,6 +35,7 @@ export const SKY_BIT = 2;
 
-export function sunTables(w: number, h: number, tileW: number, tileH: number, sky: boolean): SunTables {
-  const m = new Float64Array(w * h), o = new Float64Array(w * h * 3), flags = new Uint8Array(w * h), vw = w / tileW, vh = h / tileH;
+/** Rows j0 to j1 of the look's rounded fields (glow, vignette, wash) and flags, each px handed to `put` with its index. */
+function sunRows(w: number, h: number, tileW: number, tileH: number, sky: boolean, j0: number, j1: number, put: (at: number, sun: number, vig: number, wash: number, f: number) => void): void {
+  const vw = w / tileW, vh = h / tileH;
   const [da, db] = SHAFT.dir;
-  for (let j = 0; j < h; j += 1) {
+  for (let j = j0; j < j1; j += 1) {
     for (let i = 0; i < w; i += 1) {
@@ -47,9 +48,19 @@ export function sunTables(w: number, h: number, tileW: number, tileH: number, sk
       const shaft = y >= SHAFT.top ? Math.ceil(lit * Math.exp(-t / SHAFT.fade) * QUANT) / QUANT : 0, cell = BAYER[(j % 4) * 4 + (i % 4)] ?? NONE;
-      const kv = 1 - VIGNETTE.dim * vig, kw = 1 + WASH.gain * wash;
-      m[at] = (1 + GLOW.gain * sun) * kv * kw;
-      for (let k = 0; k < 3; k += 1) o[at * 3 + k] = ((GLOW.ink[k] ?? NONE) * GLOW.inkScale * sun * kv + (VIGNETTE.ink[k] ?? NONE) * vig) * kw + (WASH.ink[k] ?? NONE) * wash;
       const band = sky && j < tileH && cell < BAYER_N - SKY.keep * Math.floor((SKY.steps * j) / tileH) ? SKY_BIT : 0;
-      flags[at] = (cell / BAYER_N < shaft ? SHAFT_BIT : 0) | band;
+      put(at, sun, vig, wash, (cell / BAYER_N < shaft ? SHAFT_BIT : 0) | band);
     }
   }
+}
+/** One px's scale m (returned) and offsets o (written at o[k0..k0 + 2]) from its fields, in r6b's order. */
+const chainOf = (sun: number, vig: number, wash: number, o: Float64Array, k0: number): number => {
+  const kv = 1 - VIGNETTE.dim * vig, kw = 1 + WASH.gain * wash;
+  for (let k = 0; k < 3; k += 1) o[k0 + k] = ((GLOW.ink[k] ?? NONE) * GLOW.inkScale * sun * kv + (VIGNETTE.ink[k] ?? NONE) * vig) * kw + (WASH.ink[k] ?? NONE) * wash;
+  return (1 + GLOW.gain * sun) * kv * kw;
+};
+export function sunTables(w: number, h: number, tileW: number, tileH: number, sky: boolean): SunTables {
+  const m = new Float64Array(w * h), o = new Float64Array(w * h * 3), flags = new Uint8Array(w * h);
+  sunRows(w, h, tileW, tileH, sky, 0, h, (at, sun, vig, wash, f) => {
+    m[at] = chainOf(sun, vig, wash, o, at * 3);
+    flags[at] = f;
+  });
   return { w, h, m, o, flags };
@@ -57,4 +68,29 @@ export function sunTables(w: number, h: number, tileW: number, tileH: number, sk
 
+/** F3c-b2 (QA must-fix 1): the same tables packed, SUN_PACK_B bytes per art px. Each px is two 32-bit words holding its three rounded fields as integers of 1/QUANT (FIELD values each, glow and the low LOW of the vignette in the first) and its flags; m and o are recomputed from them by chainOf, so the bytes equal sunTables'. `row` is how far a sliced build has got. */
+export type SunPack = { readonly w: number; readonly h: number; readonly tileW: number; readonly tileH: number; readonly sky: boolean; readonly v: Uint32Array; row: number };
+export const SUN_PACK_B = 8;
+/** 2^17 values per field (0 to QUANT inclusive); three fields and two flag bits use 53 of the 64 bits. */
+export const FIELD = 2 ** 17;
+const BITS = Math.log2(FIELD), LOW_BITS = BITS - 2, UP = BITS - LOW_BITS, LOW = 2 ** LOW_BITS, HIGH = 2 ** UP;
+export const sunPackStart = (w: number, h: number, tileW: number, tileH: number, sky: boolean): SunPack => ({ w, h, tileW, tileH, sky, v: new Uint32Array(w * h * 2), row: 0 });
+/** Builds the next rows, checking `spent()` after each; true once every row is built. */
+export function sunPackRows(p: SunPack, spent: () => boolean): boolean {
+  while (p.row < p.h) {
+    sunRows(p.w, p.h, p.tileW, p.tileH, p.sky, p.row, p.row + 1, (at, sun, vig, wash, f) => {
+      p.v[at * 2] = sun * QUANT + ((vig * QUANT) % LOW) * FIELD;
+      p.v[at * 2 + 1] = Math.floor((vig * QUANT) / LOW) + (wash * QUANT + f * FIELD) * HIGH;
+    });
+    p.row += 1;
+    if (spent()) {
+      break;
+    }
+  }
+  return p.row === p.h;
+}
+
+/** A list with no standing cmds (`DrawList.stand` is added only when non-empty). */
+const NO_STAND: readonly number[] = [];
+
 /** The "on top" mask, from this frame's draw list (UX Q2b): a pixel is 1 where a standing object or unit (`stand`) is the last base draw, 0 under ground and above-unit tiles (trees). Off the map (outside `map`, view px x0, y0, x1, y1) is 1: no shafts on the letterbox. */
-export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string) => Pixels | undefined, out: Uint8Array, map: readonly [number, number, number, number]): void {
+export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string) => Pixels | undefined, out: Uint8Array, map: readonly [number, number, number, number], stand: Set<number> = new Set()): void {
   const [mx0, my0, mx1, my1] = map;
@@ -63,3 +99,7 @@ export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string)
   }
-  const stand = new Set(list.stand);
+  /** QA (F3c-b1 note): the caller passes one Set it reuses every frame (the driver does), refilled here; it never holds more than this list's standing cmds. */
+  stand.clear();
+  for (const at of list.stand ?? NO_STAND) {
+    stand.add(at);
+  }
   for (let i = list.stand?.[0] ?? list.cmds.length; i < list.cmds.length; i += 1) {
@@ -79,12 +119,20 @@ export function sunTop(list: DrawList, w: number, h: number, alpha: (id: string)
 
-/** Applies the chain in place to one composed RGBA view: shafts only where `top` is 0, then the sky band, then rounding step 2. */
+/** One px of the chain: shafts only where `top` is 0, then the sky band, then rounding step 2. */
+const apply1 = (rgba: Uint8ClampedArray, at: number, m0: number, os: Float64Array, k0: number, f: number, top: Uint8Array): void => {
+  const shaft = (f & SHAFT_BIT) !== 0 && top[at] === 0, sky = (f & SKY_BIT) !== 0, keep = 1 - SKY.alpha;
+  const m = m0 * (shaft ? SHAFT.gain : SAME) * (sky ? keep : SAME);
+  for (let k = 0; k < 3; k += 1) {
+    const o0 = os[k0 + k] ?? NONE, o1 = shaft ? o0 * SHAFT.gain + (SHAFT.ink[k] ?? NONE) : o0, o = sky ? o1 * keep + (SKY.ink[k] ?? NONE) * SKY.alpha : o1;
+    rgba[at * 4 + k] = Math.min(255, Math.max(0, rint((rgba[at * 4 + k] ?? NONE) * m + o)));
+  }
+};
+/** Applies the chain in place to one composed RGBA view. */
 export function sunApply(rgba: Uint8ClampedArray, t: SunTables, top: Uint8Array): void {
-  const keep = 1 - SKY.alpha;
-  for (let at = 0; at < t.w * t.h; at += 1) {
-    const f = t.flags[at] ?? NONE, shaft = (f & SHAFT_BIT) !== 0 && top[at] === 0, sky = (f & SKY_BIT) !== 0;
-    const m = (t.m[at] ?? SAME) * (shaft ? SHAFT.gain : SAME) * (sky ? keep : SAME);
-    for (let k = 0; k < 3; k += 1) {
-      const o0 = t.o[at * 3 + k] ?? NONE, o1 = shaft ? o0 * SHAFT.gain + (SHAFT.ink[k] ?? NONE) : o0, o = sky ? o1 * keep + (SKY.ink[k] ?? NONE) * SKY.alpha : o1;
-      rgba[at * 4 + k] = Math.min(255, Math.max(0, rint((rgba[at * 4 + k] ?? NONE) * m + o)));
-    }
+  for (let at = 0; at < t.w * t.h; at += 1) apply1(rgba, at, t.m[at] ?? SAME, t.o, at * 3, t.flags[at] ?? NONE, top);
+}
+/** The same from a pack: each px's fields are unpacked and m and o recomputed (os is one px's three offsets, reused). */
+export function sunApplyPacked(rgba: Uint8ClampedArray, p: SunPack, top: Uint8Array, os: Float64Array): void {
+  for (let at = 0; at < p.w * p.h; at += 1) {
+    const a = p.v[at * 2] ?? NONE, b = p.v[at * 2 + 1] ?? NONE, sun = a & (FIELD - 1), vig = (a >>> BITS) | ((b & (HIGH - 1)) << LOW_BITS), wash = (b >>> UP) & (FIELD - 1);
+    apply1(rgba, at, chainOf(sun / QUANT, vig / QUANT, wash / QUANT, os, 0), os, 0, b >>> (BITS + UP), top);
   }
diff --git a/tests/FLOOR b/tests/FLOOR
index cd692fa..ca6c077 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1346
+1356
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 1846ee6..ec71ba2 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -35,3 +35,3 @@ const band = (): { s: number; padX: number; padY: number; devW: number; devH: nu
 const seat = (): void => { const box = band(); if (canvas.clientWidth > 0) { seatCam(cam, box.s, dpr(), match.cell); seated = true; } };
-const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
+const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, now: () => performance.now(), get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
 const load = (id: string): Promise<OffscreenCanvas> => {
@@ -52,3 +52,3 @@ const hud = createHud({
 const driver = createDriver({
-  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: "#0d1220", load, pixels,
+  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: "#0d1220", load, pixels, sun: true,
   view: () => {
```

### The shipped test
`tests/runtime/render/sun-driver.test.ts` (new, 188 lines, sha256 `a4629d750cc5b7e7a168e0d4979a44041d84213d001c1f444d2faec2eb943138`): ten tests. (1) `SUN_DEFAULT` false, `SUN_READ`, `LOOK_BYTES_MAX` 8 MiB, `VIEW_B` 9, `SUN_PACK_B` 8, `FIT_BUILD_SLICE_MS` 4 are named (Law 12). (2) The tables rebuild only on a view or tile size change, never for a placement (Ruling 6). (3) The HUD band byte-identical with the look on and off, the world under it graded (Ruling 4). (4) Small fits all kept under the budget, a return never rebuilds (Ruling 5). (5) Over the budget the least recently used fit leaves first, exact bytes (Ruling 5). (6) Every zoom Test allows, 16 and 48 px cells, two phone boards: within `LOOK_BYTES_MAX` (Ruling 5). (7) Sliced builds, the boot frame ungraded, the zoom frame held (Ruling 6). (8) Packed tables, whole or row by row, grade byte for byte as `sunTables` (Ruling 5). (9) The unchanged-frame skip (Ruling 7). (10) The mask's reused standing Set (Ruling 9).

## Smoke lines
All 25 smokes solo, each at 390 and 360, s8c with the Ruling 13 replacement: s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 16; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 8; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6. Plus the kit smoke `node handoff/steps/tests/step-f3c-b2/smoke.mjs . <port> [shot dir]` (Test from a fresh maker demo project at 390 × 844 and 360 × 800, dpr 3): 12 ok, `SMOKE PASS`. Its checks: (1) look on, no rebuild while the view holds, forced redraws reuse the graded image; (2) F3c-a's shadows still draw (on the art view); (3) a unit walking through the first shaft band causes no rebuild; (4) the HUD is byte-identical with the look on and off; (5) quiet (no page error, no outside request); (6) no build slice over Ruling 10's 8 ms (headless proxy). It prints a PROXY line (look memory from `driver.sun.bytes`) and a FIT BUILD SLICES line. It saves the Test shot, 4× crops of the sky band and glow corner, the vignette corner and the walking unit, and the look on/off shots; the hand-back links them.

## Tests that prove it is done
`tests/runtime/render/sun-driver.test.ts` (10 tests) plus every existing test (F3c-b1's `sun.test.ts` and `sun-gate.test.ts` unchanged); green at **1346 + 10 = 1356**.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-f3c-b2/plants-f3c-b2.py` from the repo root on your clean tree: 20 single text edits, each must fail `sun-driver.test.ts`, `sun.test.ts` or `sun-gate.test.ts`; it prints `20/20 caught`:
- D1 tables are never kept, so they rebuild every drawn frame
- D2 tables ignore a tile size change
- D3 the sun default is on
- U1 the HUD is graded (HUD_BAND names no band, so the ui band stays in the world list)
- U2 the HUD is not drawn after the look
- C1 the budget is ignored (nothing is ever evicted)
- C2 the most recently used fit leaves first
- C3 LOOK_BYTES_MAX 8 MiB -> 9 MiB
- C4 the art view's buffers are not counted
- P1 the packed vignette's low bits are shifted wrong
- P2 the packed flags are read one bit off
- P3 SUN_PACK_B 8 -> 33 (the r1 tables' bytes)
- S1 builds are not sliced (a whole build in one frame)
- S2 a build counts before it is complete
- S3 on a zoom nothing holds (the frame draws ungraded while the new fit builds)
- S4 a build in progress restarts every frame
- S5 FIT_BUILD_SLICE_MS 4 -> 8
- K1 the skip is off (every drawn frame is read and graded)
- K2 the skip ignores a changed draw list
- M1 the reused standing Set is not cleared, so the last frame's marks stay

The earlier sets still catch everything (rerun on this tree unless marked cited): F3c-b1 35/35, F3c-a 38/38, F3c-T3 21/21, F3c-T2 18/18, F3c-T 18/18, F3b 32/32, G1 38/38, F4a 26/26, ART2b4 30/30 (r1, cited), ART2b3 35/35 (r1, cited), ART2 terrain-look 27/27 (r1, cited), ART1e 40/40 (r1, cited), F3a 24/24, F2b 25/25, ART1d3 32/32 (r1, cited), ART1d2 30/30 (r1, cited), ART1d1 31/31 (r1, cited), ART1c1 34/34 (r1, cited), ART1b2 18/18 (r1, cited), ART1b1 38/38 (r1, cited), F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13. The eight stale sets fail the same way on the base and the trial (a carry for F4b):
```text
plants-art1a base: 10 caught, missed [] then AssertionError: ('P11 the outline mix rounds instead of truncating', 0), exit 1 · trial: 10 caught, missed [] then AssertionError: ('P11 the outline mix rounds instead of truncating', 0), exit 1 (cited from r1)
plants-art1c2 base: 3 caught, missed [] then AssertionError: ('T4 the 48 px leaf spacing changed', 0), exit 1 · trial: 3 caught, missed [] then AssertionError: ('T4 the 48 px leaf spacing changed', 0), exit 1 (cited from r1)
plants-art2-cleric-neck base: 5 caught, missed [] then AssertionError: ("M1 the manifest's cleric pixels", 0), exit 1 · trial: 5 caught, missed [] then AssertionError: ("M1 the manifest's cleric pixels", 0), exit 1 (cited from r1)
plants-art2 base: 9 caught, missed [] then AssertionError: ('A10 the slate house', 0), exit 1 · trial: 9 caught, missed [] then AssertionError: ('A10 the slate house', 0), exit 1 (cited from r1)
plants-art2b2 base: 42 caught, missed [C14 ] then AssertionError: ('F10 no shadow under the collar', 0), exit 1 · trial: 42 caught, missed [C14 ] then AssertionError: ('F10 no shadow under the collar', 0), exit 1 (cited from r1)
plants-art2b1 base: 10 caught, missed [] then AssertionError: ('B11 the rock shadow cast north-west', 0), exit 1 · trial: 10 caught, missed [] then AssertionError: ('B11 the rock shadow cast north-west', 0), exit 1 (cited from r1)
plants-f1 base: 0 caught, missed [] then AssertionError: ('P1 a second primary on the stage top bar', 0), exit 1 · trial: 0 caught, missed [] then AssertionError: ('P1 a second primary on the stage top bar', 0), exit 1
plants-art2-robe-family base: 32 caught, missed [] then AssertionError: ("M1 the manifest's knight pixels", 0), exit 1 · trial: 32 caught, missed [] then AssertionError: ("M1 the manifest's knight pixels", 0), exit 1 (cited from r1)
```

## Plant anchors (quoted exactly; ⏎ is a newline)
- `src/runtime/host/raf-driver.ts`: D1 ``      fits.set(key, tables);⏎`` · D2 ``key = `${w}x${h}@${scene.tileW}x${scene.tileH}`;`` · D3 ``export const SUN_DEFAULT = false;`` · U1 ``export const HUD_BAND = "ui";`` · U2 ``      present(hudPen, fit1, hud, clear);⏎`` · C1 ``while (total() > LOOK_BYTES_MAX && old.length > 0)`` · C2 ``fits.delete(old.shift() ?? keep)`` · C3 ``export const LOOK_BYTES_MAX = 8 * 2 ** 20;`` · C4 ``fitTo(key, w * h * VIEW_B);`` · S1 ``() => now() - t0 >= FIT_BUILD_SLICE_MS`` · S2 ``sunStats.builds += tables === undefined ? 0 : 1;`` · S3 ``    } else if (shown === `${fit.devW}x${fit.devH}`) {`` · S4 ``pending?.key === key ? pending :`` · S5 ``export const FIT_BUILD_SLICE_MS = 4;`` · K1 ``const same = tables !== undefined && sig === graded`` · K2 ``|${JSON.stringify(list.cmds)}`;``
- `src/runtime/render/sun.ts`: P1 ``((vig * QUANT) % LOW) * FIELD`` · P2 ``b >>> (BITS + UP), top);`` · P3 ``export const SUN_PACK_B = 8;`` · M1 ``  stand.clear();⏎``

## Decisions note: what to name (Law 12)
The HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged. One line each: value · where (file:line) · source (guide ruling or builder). At least:
- `SUN_DEFAULT` false; `SUN_READ` `{ willReadFrequently: true }`; `HUD_BAND` `"ui"`; the fit key `${w}x${h}@${tileW}x${tileH}`; the art view one px larger each way; `sun: true` and `now` (the browser's ms timer) in `tools/play-stage/page.ts`.
- The budget (Ruling 5): `LOOK_BYTES_MAX` 8 × 2^20 B; `VIEW_B` 9 (art canvas 4, read-back 4, mask 1 per art px); `SUN_PACK_B` 8; `FIELD` 2^17 and the word layout (glow and the vignette's low 15 bits in word 0; the vignette's top 2 bits, wash and the two flags in word 1); least recently used out, never the current fit; a build in progress counted.
- Slicing (Ruling 6): `FIT_BUILD_SLICE_MS` 4, checked after each row; `AGAIN` (−Infinity: a frame with a build pending is due again at once); the held frame (same board size) or the ungraded frame (boot or a new board size); with no `HostEnv.now`, a timer that never ends a slice, so the build completes in one frame (named, not silent: tests and other hosts).
- The skip signature's parts (Ruling 7) and why `stats.rev` is left out; no skip while `art.busy()`.
- The mask's reused standing Set (Ruling 9): the driver's `standing` (one per driver), cleared and refilled by `sunTop`; `NO_STAND` (an empty list, for a list with no standing cmds); the `new Set()` fallback when a caller passes none. EA first trialled a cursor over `stand` (no set at all); it moved F3c-b1's plant M4 anchor and would skip a standing cmd that is not a plain base draw, so the kit takes QA's reused Set instead.
- Anything else you keep or touch.

**QA's F3c-b2 kit r1 must-fixes and notes: where each landed in r2 (EA, for QA).**
| QA item | Here | Proof |
|---|---|---|
| Must-fix 1, memory at every zoom Test allows | (a) `LOOK_BYTES_MAX` byte budget, least recently used out, never the current fit; (b) packed tables, 8 B per art px, same pixels (one fit at the 48 px floor: 4,420,255 B with its view, under 8,388,608 B); (c) Ruling 5's bound in bytes; (d) the trial page's `?cell=48` and its zoom walk over the whole pinch range (step-f3c-b2t) | tests 4–6 and 8; plants C1–C4, P1–P3, D1, D2; the U4 gate; the trial rows' MB column |
| Must-fix 2, fit builds against Ruling 10 | The "outside Ruling 10" wording is withdrawn; builds sliced by `FIT_BUILD_SLICE_MS` 4, the old picture held (ungraded at boot); the CEO question (§ Open CEO question) | test 7; plants S1–S5; kit smoke check 6 and its FIT BUILD SLICES lines; the trial rows' worst-slice column |
| Note: the skip signature's `JSON.stringify` per frame | Kept; its cost is inside the frame time the trial rows gate (frame p95), so the phone rows show it | § Open points 2 |
| Note: QA reruns the 25 smokes with s8c v2 | The scripted run here uses the shipped v2 | `smokes.txt`, `s8c-rate.txt` |

**QA's F3c-b kit r1 must-fixes and item (a): where each landed (r1, for the record).**
| QA item | Here | Proof |
|---|---|---|
| Must-fix 1, phone cost unproven | The trial page (step-f3c-b2t, Ruling 11) and the phone checklist; the merge waits on the tables | step-f3c-b2t; § Phone-run checklist; headless rows in § EA trial record |
| Must-fix 2, a zoom rebuilds the tables | r1's `FIT_TABLES_MAX` cache is replaced in r2 by the `LOOK_BYTES_MAX` budget (Ruling 5); Ruling 14 restated (Ruling 6) | tests 4 and 5; plants C1–C4, D1, D2 |
| Must-fix 3, read-back per frame | The split timer and hitch counter on the trial page (step-f3c-b2t); the unchanged-frame skip (Ruling 7); the no-reuse note (Ruling 8); the reused standing Set (Ruling 9) | tests 9 and 10; plants K1, K2, M1; kit smoke check 1 |
| Must-fix 4, the HUD | The HUD drawn after the chain, ungraded (Ruling 4) | test 3; kit smoke check 4 (UX's on/off shot); plants U1, U2 |
| (a) the s8c smoke in the kit push | Ruling 13 | the replacement at its path in the kit push; the solo rates |
| Driver plants carried from F3c-b r2 | D1–D3, U1, U2 | all caught |

## Phone-run checklist (the CEO's run; CoS records it; **F3c-b2's merge waits on these tables**)
Publishing: CoS publishes the trial page (step-f3c-b2t: `node tools/f3c-b-trial/build.ts <out>` on that step's builder head) at the gh-pages subpath `f3c-b/` **only after the CEO's typed OK**. Then on each phone open `…/f3c-b/`, `…/f3c-b/?cap=60` and `…/f3c-b/?cell=48`, wait for the table (about 30 s), and send a screenshot of it.
1. **The table, six runs:** Red Magic and S21, each plain, `?cap=60` and `?cell=48` (the zoom row then walks down to the 48 px pinch floor, Test's largest view). Each run prints the rows still, pan and zoom, each with at least 600 frames. Columns the CEO reads: look p95 (and graded/reused), frame p95, dropped, hitches, fit builds with their slices and the worst slice (ms), MB (the driver's count, the row's largest), PASS/FAIL.
2. **Pass:** every row PASS on both phones, plain and capped: frame p95 ≤ 8.3 ms, dropped ≤ 1%, look ≤ 8 MB, no context loss, ≥ 600 frames, not capped. The worst slice is recorded against 8 ms and read with the CEO question (Ruling 6).
3. **Look:** Test opens graded on its first frame (glow top-left, vignette on the view, shafts on grass and trees, none on houses or units, sky band in the top row), portrait and landscape; a unit walking through a shaft takes no stripes.
4. **HUD:** the top bar, unit plate and buttons look exactly as before, with no warm tint and no corner darkening (Ruling 4).
5. **Rotate once and back, pinch in and out:** after a rotate the picture shows without the look for a moment while the tables build; on a pinch the old zoom holds for a moment (Ruling 6). Note whether either is visible or bothersome.
If any row fails, F3c-b2 does not merge; EA reads the split (look p95 against frame p95) and cuts the follow-up.

## Acceptance
- Every counted file's blob equals the Files table; 399 counted lines or fewer; nothing else changed.
- `npm ci && npm run green` exits 0 at 1356 or more, 0 failing; `check:floor` and `check:diff` exit 0 (findings 0).
- F3c-b1's gate test still prints `sky band off for gate run` and `U4 gate: 0 px off by more than 2`.
- `tsc -p tools/tsconfig.json`: only tools/effect-designer/page.ts(101,28) TS18047; tools/maker/home.ts(194,221) TS7053; tools/maker/home.ts(194,266) TS7053; root tsc 0 errors; `eslint --max-warnings 0` clean; Rule 8 scan 0.
- `plants-f3c-b2.py` 20/20; F3c-b1's 35/35 and every earlier set as listed.
- The 25 smokes and the kit smoke pass at 390 and 360 (Ruling 16); F3c-a's kit smoke recorded only (Ruling 14).
- Nothing in `src/core/**` or `src/sim/**`; no game rule; no clock in `src/**` for this step; `tools/art-bake/body.ts` blob `4977e22c…`.

## Must NOT
No edits outside the Files list. Nothing in `src/core/**`, `src/sim/**`, `src/project/**`, `src/rules/**`, `tools/maker/**`, `tools/art-bake/**`, `tools/export/**`, `tools/f3c-trial/**`, `tools/f3c-b-trial/**` (step-f3c-b2t), `data/**`, `fixtures/**`, `docs/**`, any kit folder, any existing test or smoke, the root `package.json` or `package-lock.json`. No game rule (no HP, mana or cost). No stored field, seed, anchor, per-asset value, data id, setting, switch or slider; no clock, timer or randomness in `src/**`. No cast shadows, no placed objects, no per-chunk layer (F4b). No version bump, migration or dependency. No bare literal default (`?? 0`, `?? ""`, `|| 1`). Never publish the trial page yourself. Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- **F4b**: placed props skipped by shafts (the mask follows what is drawn); oak and house cast shadows and the per-chunk cast layer; keying shadow stamps by list identity; the F3c-a guide's F4b list. The eight stale plant sets: refresh them at F4b.
- **If the CEO rules the 8 ms ceiling does not cover the one-time build:** slicing can stay (it is harmless) or be removed in a later tidy step; nothing else changes.
- **If the phone rows fail on the look pass:** EA cuts the follow-up from the split (a smaller art view, a cheaper read path, or 1-D factor tables instead of the per-px recompute).
- **FX budget and `stand` (EA note):** `buildDrawList`'s FX budget trims cmds from the end of the list; if a later change ever trimmed cmds before the standing ones, `stand`'s indices would shift. That is F3c-b1's list contract, unchanged here; whoever changes the FX trim keeps `stand` in step.

## Open CEO question (CoS raises it with the phone tables; **the merge waits on his answer**)
Exact wording for the CEO:

> Ruling 10 says "No rebuild may ever exceed 8 ms." When Test first shows the sunny look, and again after a rotate or a pinch to a new zoom, the engine has to prepare the look's tables once for that view size. Done in one go, that takes about 75–90 ms for the biggest phone view on the desktop test machine (r1's first frame: 67–81 ms), so that one frame would stall. r2 spreads the work instead: each frame does about 4 ms of it (worst measured in any run: 6.7 ms, under the 8 ms line), and meanwhile the previous picture stays up. After a rotate there is no previous picture of the new size, so the picture shows without the look until the tables are ready: about a third of a second on the desktop, and a phone may take a few times longer. **Question: does the 8 ms rule cover this one-time preparation?** If yes, the spread-out build stays as it is. If no, it can stay anyway or be simplified later. Either way, please say whether the brief unlit picture after a rotate, or the old zoom holding for a moment after a pinch, bothers you on the phones.

Until he answers, F3c-b2 does not merge (QA's r1 review, must-fix 2).

## Open points for QA (EA)
None blocking the build. (1) **Desktop windows:** the budget is proved for Test's phone boards. On a large desktop window at kx 1 one fit alone can exceed it (a 1920 × 1080 view at `s` 1 is 1921 × 1081 art px, about 35 MB with its view buffers); then only the current fit is kept and `sun.bytes` reports the excess. The 8 MB gate is a phone gate; a desktop cap (a smaller art view at kx 1) would be a later step if wanted. (2) **QA note 1, `JSON.stringify` in the skip signature:** kept; it runs once per drawn frame and its cost is inside the frame time the trial rows gate, so the phone rows show it; if it ever matters, a draw-list revision counter would replace it. (3) **Held frame during a pinch (UX):** while a new zoom's tables build, the old zoom holds for a few frames (headless, the largest view's build took about 20 slices, about a third of a second at 60 Hz; worst slice in any run 6.7 ms); phone checklist item 5 asks the CEO. (4) The packed apply costs about 20% more than r1's float tables per graded frame (Ruling 12); the phone rows decide. (5) **The largest view's look pass is over the frame gate even headless:** at the 48 px pinch floor (391 × 665 art px) the look pass alone was about 10 ms p95 on the desktop proxy (Ruling 12), so a pan at that zoom cannot meet frame p95 ≤ 8.3 ms there, and phones will be slower. The trial rows still PASS because the zoom row spends most frames at smaller views. The phone `?cell=48` rows will show it; if they fail, the follow-up is a CEO/EA call (a lower art resolution or a cheaper read path at the floor, or a higher zoom floor for the look), not a change to this step's memory design.

## EA trial record
EA trialled this guide locally (not on GitHub): trial commit `c0495d289a931a2e2533098a9387887ecb2db60b`, tree `e982c6c7a1fb463889fe61115e36759e3deba5a0` (step-f3c-b2t's trial page is stacked on it: `becc14bcdf47e9580476691f5cb5ab5b09e9752e`), stacked on F3c-b1's trial commit `1d8a2f4ff972ffc5118304248e170ac8e31fb6db` (tree `cec4bb94155edd4daa9d987ec3b7d2d0a7ea4ae3`), patch applied with `git am` on `9f9e70b4` + F3c-b1's patch in the fresh-clone verify. 399 counted lines of 400 (400 is the hard gate), 188 of them the shipped test. Green 1356/1356; the gate: `U4 gate: 0 px off by more than 2, worst 2`; plants F3c-b2 20/20 and F3c-b1 35/35, F3c-a 38/38, F3c-T3 21/21, F3c-T2 18/18, F3c-T 18/18, F3b 32/32, G1 38/38, F4a 26/26, ART2b4 30/30 (r1, cited), ART2b3 35/35 (r1, cited), ART2 terrain-look 27/27 (r1, cited), ART1e 40/40 (r1, cited), F3a 24/24, F2b 25/25, ART1d3 32/32 (r1, cited), ART1d2 30/30 (r1, cited), ART1d1 31/31 (r1, cited), ART1c1 34/34 (r1, cited), ART1b2 18/18 (r1, cited), ART1b1 38/38 (r1, cited), F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; the 25 smokes: all 25 pass at 390 and 360 in the sequential run; the base (main + F3c-b1, s8c replaced): 24 of 25 give the same counts; s6c-checkpoint: trial ok=18 fail=0, base ok=16 fail=2; base failures in the sequential run: s6c-checkpoint.
s8c-baseline-walk solo, the Ruling 13 replacement on both trees, alternating: s8c trial: 10 of 10 solo runs pass; s8c base: 10 of 10 solo runs pass.
The kit smoke on the trial:
```text
ok   1 look on, no rebuild while the view holds @390: look tables built 2 (one per fit: boot, resize, the smoke's zoom to s 2; 2 before a 1 s hold), art view written 26 times in 32 drawn frames, held frames reusing the graded image (QA must-fix 3) 0 -> 0 over the hold (nothing drawn), then 5 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 390x664
ok   2 F3c-a shadows still draw @390: 150 multiply draws on the art view
ok   3 placement causes no rebuild @390: placement: unit walked 0,8 -> 0,7 over 31 drawn frames, through the first shaft band (view tiles 1-5 x 0-4; crop taken mid-walk), look tables built 2 -> 2
ok   4 HUD ungraded @390: HUD and page outside the board: 0 of 631800 px differ with the look on vs off; on the board 2330640 px differ (the look was on), shot 1170x2532
PROXY @390 (headless desktop, proxy only, panning): 246 frames in 4 s, frame (rAF callback) p95 5.10 ms, look pass (read + mask + chain + write) p95 3.80 ms over 238 passes, gap p95 16.80 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 196x333, look memory 1.11 MiB at most (the driver's count: packed tables 8 B per art px for each kept fit, plus art canvas 4 B + read-back 4 B + mask 1 B per art px of the view)
FIT BUILD SLICES @390 (headless desktop, proxy only): 2 look-table builds over 8 slices of at most FIT_BUILD_SLICE_MS (4 ms) plus one row, worst slice 4.1 ms, each [4.0, 4.0, 0.5, 4.0, 4.0, 4.1, 4.0, 2.6] ms
ok   6 no build slice over Ruling 10's 8 ms @390: worst of 8 slices 4.1 ms
ok   5 quiet @390: ok
ok   1 look on, no rebuild while the view holds @360: look tables built 2 (one per fit: boot, resize, the smoke's zoom to s 2; 2 before a 1 s hold), art view written 28 times in 34 drawn frames, held frames reusing the graded image (QA must-fix 3) 0 -> 0 over the hold (nothing drawn), then 4 after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board 360x620
ok   2 F3c-a shadows still draw @360: 162 multiply draws on the art view
ok   3 placement causes no rebuild @360: placement: unit walked 0,8 -> 0,7 over 31 drawn frames, through the first shaft band (view tiles 1-5 x 0-4; crop taken mid-walk), look tables built 2 -> 2
ok   4 HUD ungraded @360: HUD and page outside the board: 0 of 583200 px differ with the look on vs off; on the board 2008800 px differ (the look was on), shot 1080x2400
PROXY @360 (headless desktop, proxy only, panning): 246 frames in 4 s, frame (rAF callback) p95 5.60 ms, look pass (read + mask + chain + write) p95 4.00 ms over 240 passes, gap p95 16.70 ms, dropped (gap > 25 ms) 0 = 0.00%, art view 181x311, look memory 0.98 MiB at most (the driver's count: packed tables 8 B per art px for each kept fit, plus art canvas 4 B + read-back 4 B + mask 1 B per art px of the view)
FIT BUILD SLICES @360 (headless desktop, proxy only): 2 look-table builds over 8 slices of at most FIT_BUILD_SLICE_MS (4 ms) plus one row, worst slice 4.0 ms, each [4.0, 4.0, 1.4, 4.0, 4.0, 4.0, 4.0, 1.1] ms
ok   6 no build slice over Ruling 10's 8 ms @360: worst of 8 slices 4.0 ms
ok   5 quiet @360: ok
SMOKE PASS
exit 0
```
F3c-a's kit smoke on the trial (superseded, Ruling 14; recorded only):
```text
FAIL 1 stamps drawn @390: 0 multiply draws, all small stamps, cam s 2
FAIL 2 one per pack unit @390: 6 pack units, 0 distinct stamp places
FAIL 3 stamped pixels darkened by the shade ink @390: 0 stamps checked, 0 art pixels, wrong 0
ok   4 nothing else changed @390: bleed 0
ok   5 quiet @390: ok
FAIL 1 stamps drawn @360: 0 multiply draws, all small stamps, cam s 2
FAIL 2 one per pack unit @360: 6 pack units, 0 distinct stamp places
FAIL 3 stamped pixels darkened by the shade ink @360: 0 stamps checked, 0 art pixels, wrong 0
ok   4 nothing else changed @360: bleed 0
ok   5 quiet @360: ok
SMOKE FAIL
exit 1
```
The trial page (step-f3c-b2t), headless desktop (proxy only; 390 × 844, dpr 3), plain, `?cap=60` and `?cell=48`:
```text
=== plain at 390x844 dpr 3
F3c-b2 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms once built; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 601 | frame p50 3.7 p95 5.5 max 11.5 | look p95 5.1 (404 graded, 190 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 8 slices, worst slice 4.0 ms | 1.1 MB | PASS
pan 600 | frame p50 3.6 p95 5.2 max 32.5 | look p95 4.5 (419 graded, 181 reused) | dropped 1 (0.2%) @60Hz 1 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.1 MB | PASS
zoom 601 | frame p50 1.3 p95 2.4 max 6.0 | look p95 2.0 (384 graded, 215 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 4 in 6 slices, worst slice 4.0 ms | 1.2 MB | PASS
context lost: no
=== ?cap=60 at 390x844 dpr 3
F3c-b2 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap 60 · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 6 down to 3 and back (Test's pinch range for 16 px cells at 1.0 board px per CSS px), one level each 300 ms once built; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 601 | frame p50 3.8 p95 5.2 max 6.6 | look p95 4.6 (405 graded, 191 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 6 slices, worst slice 4.1 ms | 1.1 MB | PASS
pan 600 | frame p50 3.5 p95 4.9 max 6.0 | look p95 4.3 (425 graded, 175 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.1 MB | PASS
zoom 601 | frame p50 1.2 p95 2.5 max 4.3 | look p95 2.1 (316 graded, 282 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 4 in 7 slices, worst slice 4.0 ms | 1.2 MB | PASS
context lost: no
=== ?cell=48 at 390x844 dpr 3
F3c-b2 · X11; Linux x86_64 · dpr 3 · board 390x664 s 2 · cap off · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 6 down to 1 and back (Test's pinch range for 48 px cells at 1.0 board px per CSS px), one level each 300 ms once built; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 601 | frame p50 3.7 p95 5.1 max 8.8 | look p95 4.6 (405 graded, 191 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 1 in 6 slices, worst slice 4.0 ms | 1.1 MB | PASS
pan 600 | frame p50 3.6 p95 4.6 max 6.6 | look p95 4.0 (428 graded, 172 reused) | dropped 1 (0.2%) @60Hz 1 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 1.1 MB | PASS
zoom 601 | frame p50 1.5 p95 4.9 max 19.7 | look p95 9.8 (362 graded, 214 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 5 in 30 slices, worst slice 4.5 ms | 5.2 MB | PASS
context lost: no
=== ?cell=48&kx=3 at 1170x2160 dpr 1
F3c-b2 · X11; Linux x86_64 · dpr 1 · board 1170x1980 s 7 · cap off · gates: frame p95 <= 8.3 ms, dropped <= 1%, look <= 8 MB, no context loss, >= 600 frames
zoom walks s 18 down to 3 and back (Test's pinch range for 48 px cells at 3.0 board px per CSS px), one level each 300 ms once built; look MB is the driver's count, the row's largest
panel 16.7 ms (the median gap of still); dropped = a gap over 1.5 x panel; hitch = a gap over 2 x panel
still 600 | frame p50 3.1 p95 4.4 max 9.0 | look p95 3.6 (407 graded, 190 reused) | dropped 1 (0.2%) @60Hz 1 | hitches 0 | fit builds 1 in 4 slices, worst slice 4.0 ms | 0.9 MB | PASS
pan 600 | frame p50 3.0 p95 4.2 max 7.0 | look p95 3.6 (430 graded, 170 reused) | dropped 0 (0.0%) @60Hz 0 | hitches 0 | fit builds 0 in 0 slices, worst slice 0.0 ms | 0.9 MB | PASS
zoom 600 | frame p50 1.3 p95 4.9 max 35.4 | look p95 5.6 (292 graded, 260 reused) | dropped 2 (0.3%) @60Hz 2 | hitches 2 | fit builds 19 in 67 slices, worst slice 4.3 ms | 7.9 MB | PASS
context lost: no
PROXY-DONE
```

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines and the exit codes of typecheck, lint, deps, check:floor, check:diff, check:state and check:law, plus the message of every failing test if any), Gate (the two U4 log lines), Plants (each set's count line), Smoke (the 25 smokes with their ok counts at 390 and 360, any solo reruns with both rates, the kit smoke's lines including PROXY and FIT BUILD SLICES, F3c-a's kit smoke recorded), Shots (the kit smoke's shots and crops, including the HUD on/off pair), tsc (the error lines), Rule 8 scan, Size (numstat against the caps), Blobs (each counted file's blob against the Files table), Decisions (Law 12, every default as listed above), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec, via Chief Of Staff):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-f3c-b2/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-f3c-b2/handback-paths.py handback/step-f3c-b2` prints `handback paths: 0 hits`.
