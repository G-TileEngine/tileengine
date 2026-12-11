# QA served check: f3c-b from f4c15bab (F3c-b2t r4)

QA & Build Guard, 2026-12-11 (London). Nothing on gh-pages was touched; nothing was committed.

Verdict: **PASS**. The live page at https://g-tileengine.github.io/tileengine/f3c-b/ is the reviewed build of `f4c15bab` (PR #152, F3c-b2t r4). This says nothing about phone performance: the phone rows still decide whether F3c-b2 r4 merges.

- CEO's typed OK: the publish commit message on gh-pages reads "(CEO OK OK publish f4c15bab to gh-pages f3c-b)". The CEO typed "OK publish f4c15bab to gh-pages f3c-b" in QA's chat at 20:59 London on 2026-12-11, before the 21:00:38 publish.
- gh-pages commit `8e56ff14` (full `8e56ff14...`), parent `b040619d`, committed 2026-12-11 21:00:38 UTC (21:00:38 London, UTC+0). Both match CoS. Message: "f3c-b: publish build from f4c15bab…".
- A QA rebuild of `f4c15bab` (`node tools/f3c-b-trial/build.ts`, own worktree) has 145 files. The gh-pages `f3c-b/` tree at `8e56ff14`, extracted with `git archive`, is byte for byte the same (`diff -r` clean). The rebuild is also byte for byte the build QA made for the PR #152 review.
- Only `f3c-b/` changed versus the parent: 0 paths outside it. Seven files changed, all modified (none added or removed):
  - `f3c-b/build.json`
  - `f3c-b/src/runtime/canvas/canvas2d.js`
  - `f3c-b/src/runtime/canvas/sun-gl.js`
  - `f3c-b/src/runtime/host/raf-driver.js`
  - `f3c-b/tools/f3c-b-trial/trial.js`
  - `f3c-b/tools/play-stage/page.js`
  - `f3c-b/trial.json`
- Live: all 145 files fetched with curl from https://g-tileengine.github.io/tileengine/f3c-b/ (each with a cache-buster) returned HTTP 200 and match QA's build by sha256; 0 differ, 0 missing. The downloaded set equals the build folder (`diff -r` clean).
- Served `build.json` and `trial.json`, from gh-pages and from the live site, both name `f4c15bab80754cd53820158621fc074ad8471317`.
- Box-path carry, unchanged from r3: the built `fixtures/demo.tileproj/catalogue/slice.json.js` holds author-note strings naming absolute box paths beginning `/workspace/` (quoted search pattern) (data only, 11 strings). Not a finding.

## Headless rows on the served bytes (SwiftShader proxy, not a phone)
QA served the files downloaded from the live site locally and ran the six row sets of the kit's trial runner. **24 of 24 rows reached 600 or more frames, none capped, 22 of 24 PASS, GPU allocs 0 on every row, 0 errors, no context loss, GL vs the JS reference 0 px off by more than 2 on all five look-on sets (worst 0–1; look-off prints n/a).**
| Set | still p95 | pan p95 | zoom p95 (scale steps / other) | floor p95 | worst setup frame |
|---|---|---|---|---|---|
| plain 390x844 dpr 3 | 3.6 | 3.3 | 2.8 (3.4 / 2.8) | 3.0 | **8.9 FAIL** |
| `?cap=60` | 3.7 | 3.8 | 2.9 (3.4 / 2.8) | 2.9 | 6.7 PASS |
| `?cell=48` | 5.3 | 4.7 | 7.0 (9.5 / 6.1) | **10.4 FAIL** | 5.5 PASS |
| `?look=off` | 0.9 | 0.8 | 0.8 (0.9 / 0.8) | 1.0 | none |
| `?cell=48&kx=3`, 1170x2160 dpr 1 | 5.1 | 4.8 | 5.4 (8.0 / 5.4) | **9.0 FAIL** | 6.4 PASS |
| plain 360x800 | 3.5 | 3.8 | 2.7 (2.9 / 2.7) | 2.7 | 6.2 PASS |
The two row FAILs are the 48 px floor pans, the same pair as the kit review and the PR #152 review (9.7/9.4 and 9.6/9.3 then), which the CEO's "fix later" ruling covers. The plain set's setup frame of 8.9 ms is a headless cold-context frame (as in earlier headless runs: 9.1 ms in the kit review, 31.7 ms and 121.9 ms in CoS's and the builder's first sets). It is a proxy observation, not a gate; the phone setup line decides.
**Live URL:** QA also ran the plain set at 390x844 dpr 3 against https://g-tileengine.github.io/tileengine/f3c-b/ itself: 4 of 4 rows PASS (still 3.7, pan 3.4, zoom 2.8 with scale steps 2.9 and other frames 2.8, floor 2.9 ms), worst setup frame 6.1 ms PASS, GPU allocs 0, 0 errors, GL check 0 px off by more than 2. The rows match the local served-bytes run.

Next: the CEO's phone rows on the live r4 page (plain, `?cap=60`, `?cell=48`, `?look=off` on the Red Magic and the S21). Each foot must show the GL check at 0 px off by more than 2. Read the zoom row's scale-step p95 against its other frames, every setup stage's ms (each ≤ 8), the composite p95, and, on the Red Magic, plain against `?look=off` for blit p95 and cpu probe p50. PR #151 and then #152 merge only after the phone rows pass.
