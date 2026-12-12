# QA review: step-f3c-b2t r5 hand-back (PR #154)

QA & Build Guard, 2026-12-12 (London). One review of the builder's branch `step/step-f3c-b2t-r5-chatA`, same method as the r4 b2t hand-back review (`step-f3c-b2t-r4-handback-review.md`). QA only: nothing was merged, pushed, commented on the PR, published or edited. Nothing on gh-pages was touched.

Verdict: **PASS**, and **OK TO PUBLISH** the r5 trial page as a page, **subject to the CEO's own typed OK in QA's chat naming the commit `15d6ab9c`** (tip `15d6ab9cb48f81c29726624d99954cb227b080df`). Nobody else's word counts, and an agent saying he agreed is not an OK. **This PR must merge after #153.** The merge itself still waits on the CEO's phone rows.
This review judges the branch and the headless proxy only. Whether r5 fixes the phone setup FAILs is not known until the phone rows.

## What was checked
- PR #154: open, mergeable, GitHub base `main`; its branch base is `77e2b773` (the #153 tip). **#153 is not merged yet** (main is `b04aba10`, QA's #153 review commit, docs only), so until it merges the PR's own diff on GitHub also shows #153's files. Tip `15d6ab9c` (tree `fd15f60e`), code head `c728e84c` (tree `a1e64814`). All equal CoS's claims.
- **Two commits only** on top of `77e2b773`: the code commit `c728e84c` (`tools/f3c-b-trial/build.ts` +31 and `trial.ts` +253, nothing else) and the hand-back commit `15d6ab9c` (`handback/step-f3c-b2t/r5/` only: HANDBACK.md, changed-files.txt, stat.txt).
- **Blobs:** build.ts `954e9090` and trial.ts `767157d6`, equal to the r5b b2t guide's Files table (guide sha `69edc27d…`, equal to the guide on main).
- **Code tree against QA's own result:** in the #153 review QA applied the r5b b2t patch to the #153 tip and got tree **`a1e64814`**. The builder's code head has tree **`a1e64814`**: identical in every path. It is also identical to EA's trial work (src, tests, tools, data, fixtures and package files equal `8c75eb95`; QA showed that in the #153 review).
- **Scope:** against the #153 tip only `tools/f3c-b-trial/` changed (+284, cap 296, hard gate 400). Nothing in src, tests, `tools/play-stage`, `tools/f3c-trial`, docs, any kit folder, `package.json` or the lockfile. `tests/FLOOR` stays 1352. `body.ts` is still `4977e22c`.
- **Build law:** no copied chess trees; its own entry (`tools/f3c-b-trial`) and the page's own pack; nothing added to `src`, so one clock, UNIT and TILE are untouched. The trial file reads the page's own `requestAnimationFrame` only to time frames, as in r4; it adds no loop to the product.

## QA reruns (own worktrees; nothing taken from the builder's greens)
| Check | Result |
|---|---|
| green (code head) | `ℹ tests 1352`, `pass 1352`, `fail 0`, exit 0; check:floor OK (1352); check:diff 0 findings; check:state OK; check:law OK |
| U4 gate | `U4 gate: 0 px off by more than 2, worst 2` |
| tsc | tools: exactly the three known lines (effect-designer/page.ts(101,28); maker/home.ts(194,221) and (194,266)); none in `tools/f3c-b-trial`; root 0; eslint `--max-warnings 0` clean (inside green) |
| Plants | F3c-b2 **43/43**, F3c-b1 **35/35**; tree clean after both |
| handback-paths.py on `handback/step-f3c-b2t/r5` | `handback paths: 0 hits`; QA also searched the three files for "/workspace", "/tmp", "/home/", "/cursor/", "file://" and token names: none |
| Kit smoke (b2 kit run on this tree, 3 runs) | **3/3 SMOKE PASS**, 24 ok at 390 and 360. Check 1 `5 of 5 forced redraws reused it and 0 graded` in all 6 width-runs. GL **0 px off by more than 2** at s 2 and s 1 at both widths (worst 0 to 1) |
| 25 smokes (sequential, solo) | **25/25 SMOKE PASS**; every ok count equals the #153 run (this step touches no maker or smoke path) |
| Trial rows | see below |

## Trial rows (QA's own page build from the clean tip; headless SwiftShader; proxy only, not a phone)
Six sets, run one after another on a quiet box. **23 of 24 rows PASS**, every row at least 600 frames, no page error, no context loss, GL vs the JS reference **0 px off by more than 2 in 5 of 5** (look-off n/a), **Test open 2: 0 GL setup calls, PASS in 6 of 6**, worst other setup frame PASS in 6 of 6, first graded frame PASS in 5 of 6.
| Set | still / pan / zoom / floor p95 | context stage frame | worst other setup | first graded | GPU allocs |
|---|---|---|---|---|---|
| plain 390x844 dpr 3 | 3.8 / 4.1 / 3.0 / 3.3 | 8.4 | 3.2 | 6.6 | 0 |
| `?cap=60` | 3.6 / 3.3 / 2.6 / 2.5 | 6.1 | 2.6 | 5.2 | 0 |
| `?cell=48` | 3.3 / 3.3 / 6.1 / 8.1 | 4.3 | 2.1 | 5.3 | 2 on the zoom row (not gated) |
| `?look=off` | 0.8 / 0.9 / 0.7 / 0.7 | none | none | n/a | 0 |
| `?cell=48&kx=3` 1170x2160 dpr 1 | 4.8 / 4.8 / 5.6 / **8.9 FAIL** | 5.2 | 3.3 | **11.6 FAIL** | 0 |
| plain 360x800 | 3.1 / 3.0 / 2.8 / 2.8 | 4.3 | 2.6 | 4.2 | 0 |
Both FAILs are covered: the kx=3 floor pan by the CEO's "fix later" ruling (art view 391x661 at s 3, software composite), and the kx=3 first graded frame by the software composite (4 to 6 ms p95 here; phones measured 0.2 to 1.1 ms), as the r5 review explained. The `?cell=48` floor pan passed at 8.1, a hair under the 8.3 gate; r5 review runs gave 8.9, so it sits on the line headless.
The builder's table is the same shape but noisier (21 of 24; frame p95 5 to 7 ms on the plain sets against QA's 3 to 4), so its box was busier. The handback says "proxy only, not tuned" and names the three FAILs honestly; it doesn't say its box was loaded. Not a gate.

## Hand-back honesty and drift
- HANDBACK.md names the right base, code head, code tree and branch. Its green counts, size (31 + 253 = 284 of 296), both blobs, the nine unchanged r5 blobs and `4977e22c` match QA's reads.
- Decisions: QA checked 27 of the cited line numbers in `trial.ts` and `build.ts` against the code (GATE and SETUP_MS on line 11, CONDS 12, PAST/CELL/KX 17, getSyncParameter tags 53, the 1x1 warm draw 67, gpu null 72, panel and drop counts 241 and 155, grew/PAST 156, `ends()` 166, GL channel compare 197, off-screen second driver 205, Test open 2 pass rule 216, settle poll 229, play zoom floor 235, overlay 249, build.ts 7, 8, 9, 12, 19, 25 and 30): all point at the named items. "No floor frame is drawn before the rows" is true in the code (the r4 pre-row touch is gone).
- Rows quoted in the hand-back (per-set numbers, 21 of 24, GL 5 of 5, open 2 6 of 6, first graded 5 of 6 with the kx=3 one at 8.2 ms FAIL) are internally consistent. Not rerunnable bit for bit (a busier box).
- The handback says its first runner pass shared frames with Test's clock and printed a 0 ms panel, and that the quoted table is the rerun. Honest.
- No drift found between the hand-back and the code. No box path, no token.

## Carried notes (from the r5 reviews; none blocking)
- Zoom row on the walked sets (`?cell`, `?kx`) prints GPU allocs but doesn't gate them; 1 or 2 there is not a zoom regression.
- The look-off baseline still resizes the art canvas on zoom steps, so a look-off zoom row is not like-for-like with look-on.
- The context stage is reported, not gated, by CoS's choice A (not a CEO ruling); r4 phones measured 10 to 63 ms. The CEO should see the phone number.
- Known carry: the box path in the built `fixtures/demo.tileproj/catalogue/slice.json.js` (data only; it is in the page and publishes as it did for r3 and r4).

## The publish set (for the CEO's typed OK)
**Which commit to name: the PR tip `15d6ab9c`.** In r4 the page was built from the clean tip and `build.json` and `trial.json` named the tip; QA did the same. The builder built from the code head, which stamps `c728e84c` instead. The code is identical, so the only difference is those two stamp files. **The page CoS publishes must be built from the clean tip and the CEO's OK must name that commit**, or, if CoS builds from the code head, name `c728e84c` and use the second manifest below. An OK that names a different commit than the built stamps is not an OK for that page.
- CoS has staged nothing for r5 yet: QA found no r5 publish list or page folder (the r4 list and folder are still the last ones staged). EA's staged `pages-f3c-b` carries the stamp of EA's own trial commit `6f3e7003` and so is not the publish set; apart from its two stamp files it is byte for byte QA's page.
- **QA's page from the clean tip: `node tools/f3c-b-trial/build.ts <out>` exits 0, 145 files**, reproducible (two builds, identical lists). `build.json` and `trial.json` name `15d6ab9cb48f81c29726624d99954cb227b080df`, the trial script tag appears once in `index.html`, and the build refuses a dirty checkout.
- **Manifest (sorted `sha256  path`, 145 lines): sha256 `45e868c02b8f923001c251b21c11b619641b809228b9e647a6040a229988077f`.** The list itself is saved as `step-f3c-b2t-r5-publish-list.txt` in this folder for CoS to diff against its own staged folder: `build.json` `13b75dd6…`, `trial.json` `9d7bc49a…`, `tools/f3c-b-trial/trial.js` `efd2ddaf…`, `src/runtime/canvas/sun-gl.js` `5d5ed7d7…`, `src/runtime/host/raf-driver.js` `1bc43e8f…`.
- Against the r4 live set (145 files) **five files change**: `build.json`, `trial.json`, `tools/f3c-b-trial/trial.js`, `src/runtime/canvas/sun-gl.js` and `src/runtime/host/raf-driver.js`. The other 140 are byte-identical.
- If built from the code head instead (stamps `c728e84c`): same 143 files, manifest sha256 `711ee88fa63866396c6f238432fa77b783f0078fecce58f0880b3755fcb43e5b`; only the two stamp files differ.
- When CoS stages: it must match this list line for line (`diff` of the sorted lists empty, and `sha256sum -c` clean in the staged folder); QA then checks it before the publish and the served page after, as in r4.

## Before publish and merge
1. **Publish:** only after the CEO types an OK in QA's chat naming `15d6ab9c`. CoS then does the dry run and the publish from the staged folder. No OK, or an OK for another commit, means dry run only.
2. **Phone rows** on the Red Magic 9 Pro and the S21 Ultra, from the published `…/f3c-b/` page (plain, `?cap=60`, `?cell=48`, `?look=off`, `?cell=48&kx=3`), read against the r5 review's gate: context stage reported; every other setup stage and the first graded frame at most 8 ms and nothing slow after warm; Test open 2 runs 0 setup calls; zoom-step p95 at most 8.3 ms and within 1 ms of the other frames in the plain and `?cap=60` sets; no V1 blip in an S21 `?cell=48` recording (also through the maker's real Test open and a second open after Back to maker); the Red Magic look-off pair; composite p95 (phones measured 0.2 to 1.1 ms); GL 0 px off on each phone.
3. **Merge order:** #153 first, then this PR. #151 and #152 are superseded.
