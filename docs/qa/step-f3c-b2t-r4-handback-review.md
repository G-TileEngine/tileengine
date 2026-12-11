# QA review: step-f3c-b2t r4 hand-back (PR #152)

QA & Build Guard, 2026-12-11 (London). One review of the builder's branch `step/step-f3c-b2t-r4-chatA`, stacked on PR #151.

Verdict: **PASS**, and **OK to publish** as a page, **subject to the CEO's typed OK**. Publishing the r4 trial page at gh-pages `f3c-b/` (replacing r3's) needs the CEO's own typed OK in QA's chat **naming the commit `f4c15bab`** (tip `f4c15bab80754cd53820158621fc074ad8471317`). Nobody else's word counts, and an agent saying he agreed is not an OK. **This PR must merge after #151** (it is stacked on #151's tip `973f4081`; retarget to main only after #151 merges). The phone rows decide whether F3c-b2 r4 merges at all; this page is how he runs them.

## What was checked
- PR #152: base `step/step-f3c-b2-r4-chatA` at `973f4081` (= PR #151's tip), tip `f4c15bab` (tree `58795390`), code head `bf33e01c` (tree `3da8ce41`). All equal CoS's claims. origin/main has since moved one docs commit (`006f6b89`, QA's #151 review); nothing in src, tests or tools.
- Two commits only between `973f4081` and the tip: the code commit (exactly `tools/f3c-b-trial/build.ts` and `trial.ts`, 264 insertions) then the hand-back commit (`handback/step-f3c-b2t/r4/` only: HANDBACK.md, changed-files.txt, stat.txt). No test, no shot, nothing under src, tests, docs or handoff.
- `git diff ecb67232 3da8ce41 -- src tests tools package.json` is **empty**: the code equals EA's trial tree `ecb67232`. (QA derived `ecb67232` itself in the r4 kit review and again on the #151 tip.)
- Blobs: `build.ts` `954e9090` (r2's, byte for byte) and `trial.ts` `e57dc0ac`, both equal to the guide's Files table. 31 + 233 = 264 counted lines, limit 276. `tests/FLOOR` 1352, unchanged. `tools/art-bake/body.ts` `4977e22c`, untouched.

## QA reruns (own worktree of the tip `f4c15bab`)
| Check | Result |
|---|---|
| green | `ℹ tests 1352`, `pass 1352`, `fail 0`, exit 0 |
| check:floor / diff / state / law | OK (1352/1352) / 0 findings (base `ff68774e` as the script defaults it; stacked PR) / OK / OK |
| U4 gate | `sky band off for gate run`, `U4 gate: 0 px off by more than 2, worst 2` |
| tsc | tools: exactly the three known lines (effect-designer/page.ts(101,28); maker/home.ts(194,221) and (194,266)); **none in tools/f3c-b-trial**; root 0 errors |
| eslint | `--max-warnings 0` clean on the whole tree (inside green) and on `tools/f3c-b-trial` alone |
| handback-paths.py on `handback/step-f3c-b2t/r4` | `handback paths: 0 hits`; QA also grepped the three files for `/workspace`, `/tmp`, `/home/` and token names: none |
| Working tree after all runs | clean |
**Reused, not rerun:** plants (38/38 and 35/35), the kit smoke, the 25 smokes and the code read were run on tree `fd9f7b90` (= #151's code) in the #151 review. This PR adds only two files under `tools/f3c-b-trial/`, which no smoke or plant set imports, and the tip's src, tests and the rest of tools are identical to #151's tip. The tip's code tree plus the b2t patch was also the exact tree QA built and rowed in the #151 review (`3da8ce41`).

## Hand-back honesty
- Quoted base, head, tree, blobs, counts and green all match QA's reruns.
- The builder says plainly that its headless tables are PROXY ONLY and not a phone, that its first plain set had a cold GL context (setup `context` 120.1 ms, worst frame 121.9 ms FAIL), that **only 20 of 24 rows reached 600 frames** on its software GL (the four `?cell=48&kx=3` rows printed FAIL CAPPED), and that nothing was tuned. That is more candid than CoS's summary line "24/24 rows at 600+ frames", which is CoS's own rerun, not the builder's. Both are true of their own runs; QA's run below agrees with CoS's: it is machine load, not the page.
- Hand-back wording on rows (`panel median cite trial.ts:216`, `drop-count cite trial.ts:151`) matches the code. The page was not published. No drift found.

## The page build (QA's own, from the tip)
- `node tools/f3c-b-trial/build.ts <out>` exits 0 from the clean tip. **145 files.** `build.json` and `trial.json` name **`f4c15bab80754cd53820158621fc074ad8471317`**. The trial script tag appears once in `index.html`.
- **Reproducible:** a second build into a second folder is byte-identical to the first (`diff -r` empty, including `build.json`).
- **Box-path carry:** still present, unchanged from r3, in exactly one file: `fixtures/demo.tileproj/catalogue/slice.json.js` (11 `/workspace/...` author-note strings in demo catalogue data). Data only, no code and no `/tmp` or `/home` path anywhere. Not a finding; it publishes as it did for r3.
- **Staged publish list:** CoS's staged r4 publish list (145 lines) and staged page folder were checked. QA read both and changed nothing. **They match QA's build exactly:** every one of the 145 sha256 lines equals QA's build file for file (`diff` of the sorted lists empty); the staged folder satisfies `sha256sum -c` against its own list; and `diff -r` of the staged folder against QA's build is empty, `build.json` and `trial.json` included. So CoS may publish from the staged folder, once the CEO has typed the OK naming `f4c15bab`.

## Trial rows on QA's build (headless desktop, SwiftShader GL, proxy only)
All six sets run on QA's own build of the tip. **24 of 24 rows reached 600 frames, none capped, 22 of 24 PASS, GPU allocs 0 on every row, 0 page errors, GL vs the JS reference 0 px off by more than 2 on all five look-on sets (worst 0–1; look-off prints n/a).** Same 22 of 24 as the kit review; the same two rows fail.
| Set | still p95 | pan p95 | zoom p95 (scale steps / other) | floor p95 | worst setup frame | blit / probe |
|---|---|---|---|---|---|---|
| plain 390x844 dpr 3 | 3.8 | 3.8 | 3.1 (3.0 / 3.1) | 3.2 | 7.8 PASS | 0.1–0.2 / 0.5–0.6 |
| `?cap=60` | 4.1 | 3.9 | 3.2 (4.6 / 3.2) | 3.1 | 7.5 PASS | 0.1–0.2 / 0.5–0.6 |
| `?cell=48` | 5.4 | 5.3 | 7.4 (10.4 / 5.9) | **9.6 FAIL** | 6.3 PASS | 0.2 / 0.5 |
| `?look=off` | 0.9 | 1.0 | 0.8 (1.0 / 0.8) | 0.9 | none | 0.2–0.3 / 0.5–0.6 |
| `?cell=48&kx=3`, 1170x2160 dpr 1 | 5.6 | 5.2 | 6.1 (7.2 / 6.0) | **9.3 FAIL** | 6.1 PASS | 0.1–0.3 / 0.5–0.6 |
| plain 360x800 | 3.6 | 3.4 | 2.8 (3.0 / 2.8) | 2.9 | 5.7 PASS | 0.1 / 0.5 |
Against the kit-review numbers: still, pan and zoom p95 agree within about 0.5 ms; the two 48 px floor pans fail again (9.6 and 9.3 ms against 9.7 and 9.4), the pair the CEO's "fix later" ruling covers; setup worst 5.7–7.8 ms (kit review 5.7–9.1; the 9.1 and the builder's 121.9 ms are cold-context first-set frames, a headless artefact). Look memory 0.1–3.9 MB, composite 1.8–7.3 ms (7.3 and 6.7 at the 48 px floors). Nothing here is a phone number.
One headless observation, unchanged from the #151 review: at 48 px cells the zoom row's scale-step frames sit above the other frames (10.4 against 5.9 ms), which is the 2D art canvas resize (note N1) showing up even on SwiftShader. If the phones show the same, N1 is the next fix, not the GL path.

## Before publish and merge
1. **Publish:** only after the CEO types an OK in QA's chat naming `f4c15bab` (CoS then runs `publish-ghpages.sh` with `--ceo-ok`, from the staged folder above, after `--dry-run`). No OK, or an OK for another commit, means dry run only.
2. **Merge order:** F3c-b2 r4 (#151) first; this PR (#152) merges only after it, retargeted to main. Neither merges until the phone rows pass.
3. **Phone rows** (the CEO, Red Magic 9 Pro and S21 Ultra; open `…/f3c-b/`, `…/f3c-b/?cap=60`, `…/f3c-b/?cell=48`, `…/f3c-b/?look=off`, wait about 40 s, screenshot each):
   - **Zoom row:** frame p95 ≤ 8.3 ms (r3 was 10.2–13.0), `scale steps p95` against `other frames p95`, `GPU allocs 0`; pinch zoom should feel smooth.
   - **GL setup line:** every stage's ms and the worst setup frame ≤ 8 ms (r3: 9.3 and 8.7 ms at boot, 33.9 and 43.8 ms compile frames). Watch `context` and `check`. A stage over 8 ms is the guide's one open CEO question.
   - **Red Magic look-off:** plain and `?look=off` tables side by side, **blit p95** and **cpu probe p50**; send both to EA.
   - **Composite p95** (headless 2–7 ms; r3 phones 0.2–0.6 ms).
   - **Foot:** `GL vs the JS reference on this device …: 0 px off by more than 2` on each phone.
   - Every row PASS (the 48 px floor pan alone is covered by "fix later"); the 4 ms target is read per row.
4. **Carried notes** (from the r4 kit review and the #151 review; none blocking): N1 the 2D art canvas still resizes on each zoom step; N2 the `check` stage pays the compile on a phone without parallel compile; N3 the parallel-compile wait has no frame bound and an old texture pair is not deleted on grow; N4 headless composite is higher than r3's phones. Known data carry: the `/workspace` strings in the built `slice.json.js`.
