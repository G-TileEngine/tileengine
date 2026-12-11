# QA review: step-f3c-b2 r4 hand-back (PR #151)

QA & Build Guard, 2026-12-11 (London). One review of the builder's branch `step/step-f3c-b2-r4-chatA`.

Verdict: **PASS** for the builder branch. CoS may send the F3c-b2t r4 paste (b581cd28). **Merge still waits** on the CEO's phone rows (below). Whether r4 fixes the phone zoom and setup FAILs is not known until those rows; nothing here is a phone number.

## What was checked
- PR #151: base main `ff68774e` (current origin/main), tip `973f4081` (tree `a6011c69`), code head `1efcbc1b` (tree `ae8c11ef`). All equal CoS's claims.
- Two commits only between `ff68774e` and the tip: the code commit (9 paths, +385/−14) and the hand-back commit (`handback/step-f3c-b2/r4/` only: HANDBACK.md, changed-files.txt, stat.txt, 12 shots). Nothing in `handoff/`, `docs/` or any other path; the tip's tree outside `handback/` equals main's, and the code head's equals main's outside the 9 paths.
- `git diff fd9f7b90 ae8c11ef -- src tests tools package.json` is **empty**: the code equals EA's trial tree `fd9f7b90` byte for byte (QA re-derived `fd9f7b90` itself in the r4 kit review).
- Blobs: the 9 counted files equal the guide's Files table (sun-gl.ts `33b69d28`, raf-driver.ts `f9fd1ae7`, canvas2d.ts `75645cfa`, sun.ts `1afc4f69`, render/index.ts `db7f5437`, page.ts `e59bd44e`, FLOOR `cdd1bbd7`, canvas2d.test.ts `98318490`, sun-driver.test.ts `ce63bf37`), and `tools/art-bake/body.ts` is not in the diff. stat: 9 files, +385/−14, 399 counted lines of 400. tests/FLOOR 1346 → 1352.

## Base check (ff68774e against a31d9402)
The kit was built on `a31d9402`; the branch is on `ff68774e`. The only commit between them is CoS's kit push (docs/maker/steps/step-f3c-b2.md and -b2t.md, the F3c-b2 kit folder under `handoff/steps/tests/step-f3c-b2/`, and QA's r4 kit review). `git diff --name-only a31d9402 ff68774e` shows **no path under src, tests, tools, data, fixtures, scripts or package.json**. So EA's trial tree still applies unchanged and nothing needed re-cutting. QA reran green on the tip anyway (below).

## QA reruns (own worktrees of the tip; nothing taken from the builder's or EA's greens)
| Check | Result |
|---|---|
| green (tip `973f4081`) | `ℹ tests 1352`, `pass 1352`, `fail 0`, exit 0 |
| check:floor / diff / state / law | OK (1352/1352) / 0 findings vs `ff68774e` / OK / OK |
| U4 gate | `sky band off for gate run`, `U4 gate: 0 px off by more than 2, worst 2` |
| tsc | tools: exactly the three known lines (effect-designer/page.ts(101,28) TS18047; maker/home.ts(194,221) and (194,266) TS7053); root 0 errors; eslint `--max-warnings 0` clean (inside green) |
| Plants | F3c-b2 **38/38**, F3c-b1 **35/35**; tree clean after both |
| handback-paths.py on `handback/step-f3c-b2/r4` | `handback paths: 0 hits`. QA also grepped HANDBACK.md, changed-files.txt and stat.txt for `/workspace`, `/tmp`, `/home/` and token names: none |
| Kit smoke | `SMOKE PASS`, exit 0, 22 ok. GL vs the JS reference **0 px off by more than 2** at s 2 and s 1 at 390 and 360 (worst 0–1). Check 10: `context f2, vs f3, fs f4, link f5, check f14, alloc f15, warm f16, graded f17` at both widths. Check 11: zoom walk `texStorage2D` 0, GL canvas unchanged (448x704 and 384x640). Check 6: read-back +0. Check 4: HUD 0 px differ outside the board |
| 25 smokes | 25 of 25 `SMOKE PASS`, solo and sequential on the tip, ok counts equal the builder's doubled (s6b-levels 16, s6c-checkpoint 18, s8c 8, and so on). No flake fired this run |
| Trial rows (b2t r4 patch applied on the tip, own build) | see below |

**Reused rather than rerun:** the tip's src, tests and tools equal the tree QA tested in the r4 kit review (`fd9f7b90`, tree-diff empty), and `handoff/steps/tests/s*` smokes are untouched by the kit push. QA's kit-review results on that tree therefore carry: the s6c solo flake judgement (trial 8/8, base 7/8; pooled 15/16 on each), the trial rows, and the code read of the zoom, setup and column fixes (no resize, `texStorage2D` or `texImage2D` outside the grow-only `alloc`; link status queried 9 frames after the link; fallback to the plain picture). QA reran green, plants, the kit smoke and the 25 smokes on the tip itself anyway, because the tip has a different tree (kit and handback files).

## Trial rows on the tip (proxy only: headless SwiftShader, not a phone)
b2t r4's patch applied to the tip (tools/f3c-b-trial only; code tree equals `ecb67232` for src, tests, tools). The built page equals the page QA built in the kit review, file for file. Three row sets:
| Set | still p95 | pan p95 | zoom p95 (steps / other) | floor p95 | worst setup frame | blit p95 / probe p50 |
|---|---|---|---|---|---|---|
| plain 390x844 dpr 3 | 4.1 | 3.8 | 2.9 (3.2 / 2.9) | 3.1 | 7.7 PASS | 0.1–0.2 / 0.6 |
| `?look=off` 1170x2160 dpr 1 | 1.1 | 1.0 | 1.0 (2.5 / 1.0) | 1.0 | none | 0.3–0.4 / 0.5–0.6 |
| `?cell=48&kx=3` 1170x2160 dpr 1 | 5.5 | 5.6 | 6.5 (8.3 / 6.5) | **10.2 FAIL** | 6.4 PASS | 0.2–0.3 / 0.6 |
All match the kit-review numbers within noise (kit review: plain 4.3/4.4/3.1/3.4, 48-px-kx3 floor 9.4 FAIL). GPU allocs 0 on every row, every row at least 600 frames, GL vs reference 0 px off by more than 2 (worst 0–1), 0 page errors. The one FAIL is the 48 px floor pan, which the CEO's "fix later" ruling covers. One new observation: the look-off zoom row at 1170 px shows scale steps 2.5 ms against 1.0 for other frames, so even with no look a step costs about 1.5 ms there (board canvas resize, not the GPU look). Phone-run item, not a finding.

## Hand-back honesty and drift
- HANDBACK.md names the right base, code head, code tree and branch; the quoted numbers match QA's reruns (green 1352/0, gate worst 2, plants 38/38 and 35/35, 25 smokes with the ok counts above, kit smoke 22 ok with the GL checks 0 px off, 399 counted lines, the blob table).
- It states plainly that the kit smoke's proxy lines (frame p95 9.2 to 10.0 ms) were taken while the plant sets were running and are not a gate. QA's own run on a quiet box gave 6.1 and 4.9 ms. Consistent, honest.
- It lists the earlier plant sets with the r1-cited ones marked "(r1, cited)", and says the unlisted stale sets were not rerun. Honest.
- It says all 25 smokes passed first time with no rerun and no base comparison. QA's run agrees.
- Decisions covers every named default and cites line numbers that match the code. No value beyond the guide.
- Drift, not blocking: the builder's Smoke section prints checks 8 and 9 once (at 390) and the paste says "the kit smoke pass at 390 and 360". That is correct reading (below) but is easy to misread as a gap. The smoke's check 1 label still says "VIEW_B 14 B per art px" while code and guide say VIEW_B 5 and CAP_B 9 (a label in a locked kit file; unchanged from the kit review).
- One command line cited in the handback uses `PLAYWRIGHT_CORE` and `CHROME` env names only, no paths. No token anywhere.

## CoS's question: why kit smoke checks 8 and 9 print only at 390
**By design, with a small coverage gap, not a defect.** In `handoff/steps/tests/step-f3c-b2/smoke.mjs` the per-width loop (`for (const [width, height] of [[390, 844], [360, 800]])`) runs checks 1–7, 10 and 11 at both widths, then closes the context and hits `if (width !== 390) continue;` before the two fallback checks. The header comment says "At 390 it also checks the fallback". The kit's VERIFY.md expects exactly this: "22 ok (checks 1–7, 10 and 11 at 390 and 360, check 5 twice per width, checks 8 and 9 at 390)". So 22 is the right count, and `SMOKE PASS` at the end does not skip anything the smoke meant to run. Why it is safe: the no-WebGL2 and lost-context fallbacks are driver and sun-gl.ts logic with no dependence on the board width (the WebGL2 denial and `WEBGL_lose_context` act on the context, not on the layout), and the 360 run still covers the width-dependent parts (GL vs reference at both scales, zoom reallocation, setup stages). The gap: at 360 the fallback is exercised by no browser test. The headless unit test (sun-driver.test.ts tests 2 and 3, plants F1 to F7) covers the same logic with a fake GL at any size. It would not catch a 360-only layout bug in the fallback path, and none is plausible. No action; if EA ever recuts the kit, running 8 and 9 at both widths would cost about 20 s.

## Carried notes (from the r4 kit review; none blocking, none an EA edit)
- **N1 (the phone item that matters):** each zoom step still resizes the 2D art canvas (`canvas2d.beginFrame` assigns `canvas.width` and `canvas.height` when the art view changes size; it did in r3 too). r4 removes the GL reallocation only. If a phone's zoom row still shows `scale steps p95` far above `other frames p95`, read the composite and upload columns and suspect this next, not the GPU buffers.
- **N2:** the `check` stage (`LINK_STATUS`) is where a phone without parallel compile pays the compile if the GPU process is not done after the 8-frame wait. Headless it is 3.4–4.6 ms. A stage over 8 ms on a phone is the guide's one Open CEO question (a, b or c), not a kit failure.
- **N3 (optional hardening):** with `KHR_parallel_shader_compile`, stage `wait` polls with no frame bound, and `ready` returns `AGAIN` meanwhile; a driver that never reports done would redraw every frame on the plain picture. `alloc` on a grow does not delete the old textures (collected by the browser, bounded).
- **N4:** the headless composite is about 2–5 ms (7.0 at the 48 px floor) against 0.2–0.6 ms on the r3 phones. Read the composite column on the phones; if it shows several ms, the carry is drawing GL straight to the board.
- Known carry, unchanged: the box path in the built `fixtures/demo.tileproj/catalogue/slice.json.js` (data only).

## Before merge
1. **Phone rows** on the Red Magic 9 Pro and the S21 Ultra, after CoS publishes the r4 page from the F3c-b2t r4 builder head **with the CEO's typed OK naming the commit**: `…/f3c-b/`, `…/f3c-b/?cap=60`, `…/f3c-b/?cell=48`, `…/f3c-b/?look=off`, wait about 40 s, screenshot each. Read:
   - zoom row: frame p95 ≤ 8.3 ms (r3 was 10.2–13.0), `scale steps p95` against `other frames p95`, `GPU allocs 0`; pinch zoom should feel smooth, not x36 → x72 → x108;
   - GL setup line: every stage's own ms and the worst setup frame ≤ 8 ms (r3: 9.3 and 8.7 ms at boot, 33.9 and 43.8 ms in one compile frame); stages `context` and `check` are the two to watch;
   - Red Magic look-off (Ruling 17): plain and `?look=off` side by side, **blit p95** and **cpu probe p50**; send both tables to EA. A larger blit with the look off points at the board copy from a CPU-only canvas; a larger probe points at the phone clocking down;
   - composite p95 (headless 2–5 ms; r3 phones 0.2–0.6);
   - foot: `GL vs the JS reference on this device …: 0 px off by more than 2` on each phone;
   - every row PASS (the 48 px floor pan alone is covered by the CEO's "fix later"), the 4 ms target read per row.
2. **Open CEO question** (only if a phone's setup line shows a stage over 8 ms) answered, recorded as the CEO's own answer. CoS's earlier choices (one-time setup up to 8 ms, plain picture while setting up) stay recorded as CoS decisions under the CEO's "Whichever option is best", not CEO rulings.
3. **Look eye check** on a real art map (the squares map cannot answer it): carried from earlier steps.
4. Merge order: this PR first, then F3c-b2t r4 (QA reviews its branch after the paste goes out). PRs #149 and #150 are superseded and close unmerged.

If any row fails other than the floor pan, F3c-b2 does not merge; EA reads the split and cuts the follow-up.
