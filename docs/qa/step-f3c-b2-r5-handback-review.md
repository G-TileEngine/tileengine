# QA review: step-f3c-b2 r5 hand-back (PR #153)

QA & Build Guard, 2026-12-12 (London). One review of the builder's branch `step/step-f3c-b2-r5-chatA`, same method as the r4 hand-back review (`step-f3c-b2-r4-handback-review.md`). QA only: nothing was merged, pushed, commented on the PR or edited.

Verdict: **PASS** for the builder branch. The tip is a sound Base for the F3c-b2t r5b paste (see the last section). **Merge still waits** on the CEO's phone rows. Whether r5 fixes the phone setup FAILs is not known until those rows; nothing below is a phone result.

## What was checked
- PR #153: state open, mergeable, base `main` = `2378d799` (current origin/main). Tip `77e2b773` (tree `493b0468`), code head `01efeb36` (tree `21d8adfd`). All equal CoS's claims.
- **Two commits only** between `2378d799` and the tip: the code commit (9 paths, +382/−14) and the hand-back commit (`handback/step-f3c-b2/r5/` only: HANDBACK.md, changed-files.txt, stat.txt, 12 shots; nothing else).
- **21d8adfd against EA's trial tree e08d7b21:** exactly 8 files differ, all docs and kit, none in src, tests, tools, data, fixtures, scripts or package files (tree diff over those paths is empty):
  1. `docs/maker/steps/step-f3c-b2.md` (`398caa8a…`)
  2. `docs/maker/steps/step-f3c-b2t.md` (`69edc27d…`)
  3. `docs/qa/step-f3c-b2-b2t-r5-kit-review.md` (`d57a1210…`)
  4. `docs/qa/step-f3c-b2-b2t-r5b-rework-check.md` (`c06bde28…`)
  5. `handoff/steps/tests/step-f3c-b2/SHA256SUMS` (`f9e4e4b0…`)
  6. `handoff/steps/tests/step-f3c-b2/plants-f3c-b2.py` (`990ab292…`)
  7. `handoff/steps/tests/step-f3c-b2/smoke.mjs` (`1905bc3a…`)
  8. `handoff/steps/tests/step-f3c-b2/tests/runtime/render/sun-driver.test.ts` (`3ae91679…`)
  
  Each is byte for byte the r5b share file (guides, kit files) or QA's own two docs. `main` `2378d799` therefore contains the r5b kit push: between `80f42cbe` and `2378d799` only these 8 paths changed (items 1, 2 and 5 to 8 are the r5b kit push; items 3 and 4 are QA's two docs). The builder's tree equals e08d7b21 plus them, as CoS said.
- **Blobs:** all 9 counted files equal the r5b guide's Files table: canvas2d.ts `75645cfa`, sun-gl.ts `e09c0560`, raf-driver.ts `2cc49e63`, render/index.ts `db7f5437`, sun.ts `1afc4f69`, FLOOR `cdd1bbd7`, canvas2d.test.ts `98318490`, sun-driver.test.ts `886fe694`, page.ts `e59bd44e`. Base blobs of the 7 edited files match the table's last column too.
- **Scope and caps:** only the Files list changed. numstat +2, +140, +72/−6, +1/−1, +6/−2, +1/−1, +1/−1, +156, +3/−3 = **396 counted, limit 400**. `tests/FLOOR` 1352 (base 1346 + 6). `tools/art-bake/body.ts` blob `4977e22c` unchanged. Nothing in `src/core`, `src/sim`, `src/project`, `src/rules`, `tools/maker`, `tools/art-bake`, `tools/export`, data, fixtures or docs from the builder.
- **Build law:** the code blobs are the ones QA read line by line in the r5 kit review (one clock: no new `requestAnimationFrame`, timer, `Date` or `performance`; no read-back in `src`; fences polled, never waited on; UNIT and TILE untouched; own entry and pack, no copied chess trees; setup only in no-draw frames; one look per page; zoom resizes nothing). Same blobs, same verdict; QA did not re-read them as new.

## QA reruns (own worktrees of the code head `01efeb36`; nothing taken from the builder's or CoS's greens)
| Check | Result |
|---|---|
| green (code head) | `ℹ tests 1352`, `pass 1352`, `fail 0`, exit 0 |
| check:floor / diff / state / law | OK (1352/1352) / 0 findings vs `2378d799` / OK / OK |
| U4 gate | `sky band off for gate run`, `U4 gate: 0 px off by more than 2, worst 2` |
| green (base `2378d799`) | 1346/1346, exit 0 (so +6 tests, FLOOR right) |
| tsc | tools: exactly the three known lines (effect-designer/page.ts(101,28) TS18047; maker/home.ts(194,221) and (194,266) TS7053); root 0; eslint `--max-warnings 0` clean (inside green) |
| Plants | F3c-b2 **43/43**, F3c-b1 **35/35**; tree clean after both. The older sets the builder lists were not rerun by QA (this step reaches none of their targets) |
| handback-paths.py on the hand-back folder | `handback paths: 0 hits`. QA also searched HANDBACK.md, changed-files.txt and stat.txt for "/workspace", "/tmp", "/home/", "/cursor/", "file://" and token names: none |
| **r5b kit smoke** (6 runs, quiet box) | **6/6 SMOKE PASS**, 24 ok each at 390 and 360. Check 1: `5 of 5 forced redraws reused it and 0 graded`, clock moved 0 ms, in all 12 width-runs. Check 5: GL **0 px off by more than 2** at s 2 and s 1 at both widths (worst 0 to 1). Check 10: worst non-context setup frame 2.3 to 2.8 ms, first graded 4.4 to 6.3 ms. Check 12 (Test open 2): setup 0. Checks 8 and 9 run at 390 only, by design |
| **25 smokes** (sequential, solo) | **25/25 SMOKE PASS**; ok counts are double the builder's @390/@360 counts (s0 14, s6b 16, s6c 18, s8c 8, s9c 6, and so on) |
| s8c and s9c repeats | solo, alternating code head and base, 5 runs each: **20/20 SMOKE PASS**. QA also ran s6c, s8c and s9c three-wide at once, 2 rounds each on code head and base: **12/12 pass**. The builder's flake did not reproduce |
| Trial rows (b2t r5 patch applied on the tip; own build; proxy only) | see below |

## Trial rows on the tip (proxy only: headless SwiftShader, not a phone)
`f3c-b2t-trial.patch` applied on the tip: `tools/f3c-b-trial` only. QA's built page equals EA's staged page in all 143 files except the two commit stamps. Three sets:
| Set | still / pan / zoom / floor p95 | scale steps p95 vs other | context stage frame | worst other setup frame | first graded frame | Open 2 |
|---|---|---|---|---|---|---|
| plain 390x844 dpr 3 | 3.1 / 3.4 / 2.9 / 2.8 | 3.0 / 2.9 | 4.1 | 2.4 | 4.4 | 0 setup |
| plain 360x800 | 3.0 / 3.1 / 2.8 / 2.5 | 2.9 / 2.8 | 4.5 | 1.5 | 4.7 | 0 setup |
| `?cell=48&kx=3`, 1170x2160 dpr 1 | 4.4 / 4.3 / 4.9 / 7.6 | 6.4 / 4.8 | 5.3 | 2.1 | **9.7 (trial: FAIL)** | 0 setup |
All rows PASS and GL vs reference is 0 px off by more than 2 in 3 of 3. The one FAIL is the kx=3 first graded frame, the software-composite artefact the r5 review already explained (phones measured 0.2 to 1.1 ms of composite; the bar stays 8 ms on phones). The 48 px floor pan passed this time on a quiet box (the CEO's "fix later" ruling covers it either way).

## Hand-back honesty and drift
- HANDBACK.md names the right base, code head, code tree and branch. Its numbers match QA's reruns: green 1352/0, gate worst 2, plants 43/43 and 35/35, the 25 smokes' ok counts, kit smoke `SMOKE PASS` with GL 0 px off and check 1 at 5 of 5, tsc the three base errors, 396 counted of 400, nine blobs and body.ts `4977e22c`, shipped test sha `3ae91679…`.
- Decisions lists every named default with line cites; QA checked them against the code: raf-driver.ts lines 33, 35, 37, 39, 40 and 139, sun-gl.ts lines 4, 6, 8, 9 and 22, sun.ts lines 26 and 61, and page.ts lines 36 and 53 all point at the named items.
- **Drift, not blocking (D1):** the Decisions line "one look per host canvas maker (a module WeakMap, dropped with the maker)" is loose. The code keys the `WeakMap` on the realm's `OffscreenCanvas` constructor (else `document`), so it is one look per page, as the guide says.
- **Drift, not blocking (D2):** the kit smoke's PROXY lines in the hand-back (frame p95 13.2 and 13.0 ms, composite 11.2 ms, zoom walk p95 8.5 and 8.0 ms) are about three times QA's quiet-box numbers (frame p95 about 5 ms, composite 2 to 4 ms). r4's hand-back said plainly that its proxy lines were taken while other work ran; this one doesn't say so. They are proxy lines and not a gate; the setup stage lines in the same output (worst non-context 1.5 and 2.4 ms) agree with QA's.
- **Builder's flake story (D3):** the hand-back says s8c and s9c failed once in a 3-wide batch because "the checkpoint smoke rewrote the shared checkpoint fixture while they built". QA could not confirm that mechanism. s8c, s9c and s6c write to separate handback sub-folders. A more likely cause is the batch runner itself: `run-smokes.sh` runs `git clean -qfd handback` after every smoke, which can remove another smoke's output folder if the runs overlap. QA did not hit it in 12 three-wide runs and 20 solo runs, on either tree. The builder's own solo reruns on step and base passed. Nothing in r5's diff touches those smokes or the maker.
- The 25-smoke list in the hand-back covers all 25 (23 first batch plus s8c and s9c after the rerun). Plants list and "r1-cited, not rerun" wording are honest and consistent with r4.
- No token anywhere; command lines use env names only.

## Carried notes (from the r5 kit review; none blocking, none an EA edit)
- **N5:** the two fences per setup are never `deleteSync`'d, and `alloc` makes new textures on grow without deleting the old ones. Both bounded.
- **N6:** the fallback notice is said once per page, not per Test open.
- **N7:** the zoom-resize fix holds only while the look is live; the look-off baseline still resizes the art canvas on zoom steps.
- The `?cell` and `?kx` trial sets print GPU allocs but don't gate them; phone readers must not count 1 or 2 as a zoom regression there.
- Known carry, unchanged: the box path in the built `fixtures/demo.tileproj/catalogue/slice.json.js` (data only). Checks 8 and 9 of the kit smoke run at 390 only, by design.

## Is #153's tip a sound Base for the b2t r5b paste?
**Yes.** The paste says: Base is F3c-b2 r5's pushed builder head (after QA's OK) or main after it merges; its counted files must equal e08d7b21. All 9 counted files equal the trial's blobs. QA applied `f3c-b2t-trial.patch` to the tip: it applies cleanly and touches only `tools/f3c-b-trial/` (+284). The result differs from EA's b2t tree `8c75eb95` only in `docs/`, `handoff/` and `handback/` (23 files); src, tests, tools, data, fixtures and package files are identical. The b2t guide already quotes the pushed b2 guide hash `398caa8a`, which is the one on main. **The b2t paste can go out once CoS has this OK.** It must still be sent as "branch from the tip of step/step-f3c-b2-r5-chatA". Merge order: #153 first, then the b2t r5 PR.

## Before merge
1. **Phone rows** on the Red Magic 9 Pro and the S21 Ultra, from the r5 trial page, published only with the CEO's typed OK in QA's chat naming the commit (CoS or EA saying he agreed is not approval). Read, per the r5 review's gate:
   - GL setup line: context stage reported (r4 phones: 10 to 63 ms), every other setup stage and the first graded frame at most 8 ms, nothing slow after warm; open 2 runs 0 setup calls.
   - zoom row: frame p95 at most 8.3 ms and scale steps p95 within 1 ms of the other frames, in the plain and `?cap=60` sets only; GPU allocs 0 there.
   - No V1 blip (the floor-scale frame at Test start) in an S21 `?cell=48` recording, and recorded through the maker's real Test open and a second open after Back to maker, not only on the trial page.
   - Red Magic look-off: plain and `?look=off` side by side (blit p95 and cpu probe p50).
   - composite p95 (headless 2 to 4 ms in these runs; phones measured 0.2 to 1.1 ms); foot line `GL vs the JS reference on this device …: 0 px off by more than 2` on each phone; every row PASS (the 48 px floor pan alone is covered by the CEO's "fix later").
2. **The context stage** is accepted by CoS's choice A, not by a CEO ruling. If the phones still show 10 to 63 ms there, the CEO should see the number.
3. **Look eye check** on a real art map (carried).
4. Merge order: #153, then the F3c-b2t r5 PR. #151 and #152 are superseded.
