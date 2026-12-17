# Step F4b1 r3 live served check of gh-pages f4b/ (QA & Build Guard)

QA & Build Guard, 17 Dec 2026, London (UTC+0). Follows `step-f4b1-r3-pr163-review.md`.
Live URL: https://g-tileengine.github.io/tileengine/f4b/
QA fetched gh-pages anonymously, downloaded every live file over HTTPS, and reran every check itself.

## Verdict: PASS

The live f4b/ page is byte-identical to QA's staged r3-out, built from PR #163 tip b8869892. served.mjs and readback.mjs (SLOW=200 and SLOW=0) PASS on it, with 0 read-backs in any frame.

**The phone rows are still owed.** QA F1 (the warm frame over 8 ms on both phones, from the r2 page) closes only when these pass on this live page:
- S21 Chrome: gated, probe p50 <= 2.0 ms.
- Red Magic Game Space stock Browser (WebView): gated, 4 ms target, 8 ms backstop.
- Red Magic Chrome: report-only.
- The setup gate on every phone row: every setup frame other than context, warm included, and the first graded frame, at most 8 ms.
Phones stay portrait. The merge also needs the CEO's own merge OK.

## 1. gh-pages commit

| Check | Result |
|---|---|
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b, as CoS reported |
| Parent | 893d2570c77907a8d2f0819053acd927931c7827 |
| Commit time | 17 Dec 2026 04:20:59 London (UTC+0) |
| Commit message | names the build from b8869892 (pushed tip of step/step-f4b1-r3-chatA) and quotes a CEO OK at 04:16 London |
| Diff vs 893d2570 | exactly 4 paths, all modified and all under f4b/: f4b/build.json, f4b/trial.json, f4b/src/runtime/host/raf-driver.js, f4b/tools/play-stage/page.js (4 files, +19 -11) |
| Other folders | 0 changed paths outside f4b/. f3c-b/ and every other folder are untouched |

## 2. gh-pages f4b/ against the staged r3-out

| Check | Result |
|---|---|
| Files | 159 under f4b/ |
| sha256sum -c r3-SHA256SUMS | 159 OK, 0 not OK (r3-SHA256SUMS sha256 28ff6a22af07ce048815b2406b4f52e4fc07b2130bb0295f91c79c632fe17fa9) |
| diff -r against r3-out | identical |
| build.json / trial.json | commit b8869892e8afe4951772a6493bc15bc1de4cdf4b |

## 3. Live download over HTTPS

| Check | Result |
|---|---|
| Download | all 159 paths in r3-SHA256SUMS fetched from the live URL with a cache-busting query; 159 returned HTTP 200 |
| sha256sum -c r3-SHA256SUMS | 159 OK, 0 not OK |
| diff -r against r3-out | identical |
| build.json / trial.json | commit b8869892e8afe4951772a6493bc15bc1de4cdf4b; project data/templates/demo.tileproj |

## 4. Smokes on the downloaded live page

Run from a clean checkout of b8869892. served.mjs sha256 c8497f2b and readback.mjs sha256 622ba923, kit sums OK. Both smokes serve a folder locally, so they ran on the downloaded live copy, the same way as the earlier live checks.

| Run | Result |
|---|---|
| served.mjs, 3 runs | SERVED SMOKE PASS each, exit 0. 390: 3 of 3 object assets known, 10 cast chunk draws. 360: 3 of 3, 17. Quiet at both widths |
| readback.mjs SLOW=200, 2 runs | READBACK SMOKE PASS, exit 0. 0 in frames, 9 outside frames. warm 2.9 / 2.5 ms, first graded 3.7 / 3.4 ms (headless) |
| readback.mjs SLOW=0, 2 runs | READBACK SMOKE PASS, exit 0. 0 in frames, 9 outside frames. warm 1.0 / 1.2 ms, first graded 1.5 / 2.4 ms (headless) |

For comparison, the live r2 page (893d2570) failed readback both ways, with 8 reads in a frame.

## 5. Full headless trial on the downloaded live page

| Width | Setup | Rows |
|---|---|---|
| 390x844 dpr 3 | context 5.1 ms in a 6.0 ms frame (accepted); warm 2.4 ms; worst other setup frame 2.4 ms PASS; first graded frame 4.5 ms PASS | still, pan, zoom, floor PASS; GL vs JS reference 0 px off by more than 2; Test open 2 PASS; V2 seat PASS; context lost: no; GL to 2D copies 0; errors 0 |
| 360x800 dpr 3 | context 4.5 ms in a 5.3 ms frame (accepted); warm 2.0 ms; worst other setup frame 2.0 ms PASS; first graded frame 2.6 ms PASS | still, pan, zoom, floor PASS; GL vs JS reference 0 px off by more than 2; Test open 2 PASS; V2 seat PASS; context lost: no; GL to 2D copies 0; errors 0 |

These are headless desktop figures, a proxy and not a phone result.

## Notes (not blocking)

- Cast chunk draw counts vary with timing. The gate is more than 0.
- At 390 the still, pan and zoom rows each had one frame over 8 ms (max 9.6, 10.8 and 15.6 ms), with 0 to 0.2% dropped. All rows printed PASS.

## Repro

1. git fetch origin gh-pages; git rev-parse gh-pages; git log -1 gh-pages; git diff --name-status 893d2570 gh-pages.
2. git archive gh-pages f4b, extract, and run sha256sum -c on r3-SHA256SUMS inside f4b; diff -r against r3-out.
3. Download every path in r3-SHA256SUMS from https://g-tileengine.github.io/tileengine/f4b/<path> with a cache-busting query; sha256sum -c; read the commit in build.json.
4. From a checkout of b8869892, with PLAYWRIGHT_CORE and CHROME set: node handoff/steps/tests/step-f4b1-r2/served.mjs . <port> <downloaded folder> <shots>; SLOW=200 and SLOW=0 node handoff/steps/tests/step-f4b0/readback.mjs . <port> <downloaded folder>.
5. Full trial on the downloaded folder at 390x844 and 360x800, dpr 3; read the GL setup line.
