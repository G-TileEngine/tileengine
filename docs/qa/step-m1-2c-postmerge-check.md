# QA post-merge check: Part 1, Step M1-2c r1 (PR #192)

Verdict: **PASS**

Independent check of origin/main after the merge of PR #192 (Step M1-2c r1: night light pools and lite-tier fallback). Fresh anonymous clone of the public repo, checked out at origin/main.

## 1. Merge commit

| Check | Result |
|---|---|
| origin/main | 1dc7518e220c87e32866c751fb1bfdf708cb50d9 (matches expected) |
| Tree | 7a597a1aeb684e10acb7b1fc373294921c406fc5 (matches expected) |
| Parents | 3adce3247f27b0b054b5288129158dbca009f0ad and 34193638feee78bad47c98cc970a9e13a690cb47 (match) |
| Message | Merge PR #192: Step M1-2c r1: night light pools and lite-tier fallback |
| Author / committer | G-TileEngine <G-TileEngine@users.noreply.github.com> / same (noreply) |
| git diff 34193638..1dc7518e | empty (0 bytes): main is identical to the QA-reviewed branch tip |
| Branch tip | step/m1-2c-r1-chatA still 34193638 |
| git diff 3adce324..1dc7518e --stat | 11 files, +280 -19: 8 Files-table files (src/runtime/render/fx-light.ts, fx-live.ts, index.ts, light.ts; tests/FLOOR; tests/runtime/render/night-pools.test.ts; tools/play-stage/looks.ts, page.ts) + 3 handback files (handback/step-m1-2c/r1/HANDBACK.md, changed-files.txt, stat.txt) |
| gh-pages | 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b (untouched) |
| Working tree after all gates | clean |

Blob ids of the 8 code files match the kit and the reviewed branch: fx-light d3ca770c, fx-live d66abf87, index 4a2703dc, light 299af212, FLOOR aa006a02, night-pools.test.ts 9c7fb1f8, looks 76923ab6, page 1b91808a.

## 2. Gates on origin/main 1dc7518e

| Gate | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | exit 0; 1519 tests, 1519 pass, 0 fail; check:floor OK (pass 1519, floor 1519); check:diff findings 0 (HEAD is main itself, only uncommitted lines checked, as expected) |
| root tsc / tools tsc | exit 0 / exit 0 |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (202 modules, 572 dependencies) |
| check:state / check:law | OK / OK |
| npm test, empty TMPDIR | exit 0, 1519 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo; 0 leftovers in the empty TMPDIR |
| checks-box-paths | 7/7 |
| night-pools.test.ts | 5/5 |
| b2s smoke, Google Chrome 157.0.8103.78, ports 18923 / 18933 / 18943 | each exit 0, 37 ok, 0 FAIL, SMOKE PASS; GL = JS worst 1 (or 0); HUD 0 of 631800 px differ at 390 and 0 of 583200 at 360 |

## 3. Pins and do-not-touch trees

All unchanged: tools/art-bake/body.ts blob 4977e22c; src/types/core-types.ts sha256 897d51db; handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4 (every entry OK); .dependency-cruiser.cjs blob 6fa4688e; package.json sha256 577a9e44; scripts/check-law.sh sha256 2f133fa9; gh-pages 081c9b94. None of these is in the merge diff.

Do-not-touch trees unchanged: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 4. Live headless Chrome touch spot-check (dev-built Maker from 1dc7518e and from base 3adce324)

Touch, dpr 3, 390x844 and 360x800. Flow: New project, Continue, Create; side rail, Lighting lens, stage Night; Test; zoom out to the pinch floor s 5; touch-drag the board up and left so the Demo house is on screen; __driver.lite("on"), screenshot, __driver.lite("off"), screenshot; Back to maker, stage Day, Test, same zoom and pan.

| View | 390x844 | 360x800 |
|---|---|---|
| Night main vs base, px off > 2 | 848925, worst 88 | 635625, worst 73 |
| Night lite main vs base | 848250, worst 88 | 628875, worst 74 |
| Night vs Night lite, main | 133425, worst 85 | 93600, worst 32 |
| Night vs Night after lite off, main | 14850 (animation band, see note) | 11925 (same band) |
| Night vs Night after lite off, base | 225 | 225 |
| Day main vs base | 0 | 675 first run, 0 on re-run |
| Maker before Test, main vs base | 0 | 0 |

- Visual: on main at Night the house roof shows the warm amber pool, fading over its top corner; base shows the flat unlit roof. Lite keeps a warm but coarser pool on main. After lite off the warm pool is back.
- lite reads false at Night, true after "on", false after "off", on both builds.
- Day and Maker are identical to base, so the pools do not leak into Day.
- Overflow 0 / 0 in every view (Maker, Night, Night lite, Night back, Day) on both builds and both sizes.
- Console errors and page errors: 0 on all four runs.

Note: the Night vs Night-back difference on main sits in a horizontal band at the bottom of the board (rows about 1164 to 1440 device px). A re-run of the same 360 Day view on the same build differs from its first run by about 12000 px in that same band, so the band is board animation between captures, not a lite state left on. Base shows the same band on re-runs.

## 5. Notes (not blocking)

1. At dpr 3 the pinch floor is s 5, and at the top-left of the map the Demo house is below the fold, so a pan is needed to see the pool. Same as noted in the branch review.

## Repro

1. Clone the repo anonymously, check out origin/main 1dc7518e. Check tree, parents, author and committer, git diff 34193638 HEAD, git diff --stat 3adce324 HEAD, and gh-pages.
2. npm ci; npm run green; npx tsc --noEmit; npx tsc -p tools/tsconfig.json --noEmit; npx eslint --max-warnings 0 .; npx depcruise src --config .dependency-cruiser.cjs; sh scripts/check-state.sh; sh scripts/check-law.sh; node --test tests/tools/checks-box-paths.test.ts; node --test tests/runtime/render/night-pools.test.ts; npm test with an empty TMPDIR and count leftovers.
3. PLAYWRIGHT_CORE=<playwright-core> CHROME=<google-chrome> node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port> on three non-zero ports.
4. Check the pins and trees in section 3.
5. Build the dev Maker from 1dc7518e and from 3adce324, serve both, and run the section 4 flow in headless Chrome with touch at 390x844 and 360x800, dpr 3; diff screenshots against base.
