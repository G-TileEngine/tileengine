# QA branch review: Step M1-2c r1 (Part 1, Item 2, slice c: night light pools, FX_LIGHT caps and lite-tier fallback), branch step/m1-2c-r1-chatA

QA & Build Guard, 22 Dec 2026, London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run. Nothing pushed, merged or published.

## Verdict: OK TO OPEN PR & MERGE

The branch is two noreply commits on origin/main 3adce324. The 8 code files are byte-identical to the kit blobs QA verified (kit review 870f1637). Every gate reproduces, and live Chrome shows the warm night pool around the Demo house on the branch and not on base, at 390x844 and 360x800, dpr 3, at the pinch floor s 5 after panning to the house. Day and the Maker are pixel-identical to base. No must-fix.

## 1. Git, diff, files, handback

- origin/main 3adce3247f27b0b054b5288129158dbca009f0ad (docs-only kit commit on 3ab39659: guide plus QA kit review). Guide docs/maker/steps/step-m1-2c.md sha256 21a4a5ce697ff0434efee9735eb6b07300804ca0a68535255cc40c0d5e9875d6; kit review docs/qa/step-m1-2c-r1-kit-review.md sha256 870f163792371b1dde2d1ae9040a79f97394c0d27ffa4caaa2594ba2aaab683c. gh-pages 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b.
- Tip 34193638feee78bad47c98cc970a9e13a690cb47, tree 7a597a1aeb684e10acb7b1fc373294921c406fc5, "docs(handback): step M1-2c r1". Parent code head fe93e6c1dbad78e375a80315eade58ec9bf1db51, tree 59fb448e3b847186976974ac3027ea6039efb7c5, "feat(render): step M1-2c r1 night light pools", parent 3adce324. Merge base is 3adce324. Author and committer of both commits: G-TileEngine noreply.
- Code head changes exactly the 8 Files-table files. The handback commit adds exactly handback/step-m1-2c/r1/HANDBACK.md, changed-files.txt and stat.txt. 11 files in all.
- Blob parity with the kit Files table: all 8 byte-identical, no drift. fx-light.ts d3ca770c, fx-live.ts d66abf87, index.ts 4a2703dc, light.ts 299af212, tests/FLOOR aa006a02, night-pools.test.ts 9c7fb1f8, looks.ts 76923ab6, page.ts 1b91808a. Same at code head and tip.
- scripts/step-size.sh 3adce324: 213 changed lines (+194 -19), normal, under the 400 cap.
- Handback: HANDBACK.md blob e59742b3 (69 lines, sha256 0a6f672e), changed-files.txt blob aaa1b3a7 (8 lines, sha256 9bbd50a9), stat.txt blob b231dbe1 (9 lines, sha256 c96de5d5). changed-files.txt and stat.txt match git. The quoted head, tree, base, counts (1519/0, FLOOR 1519), step size, tools tsc 0, smoke lines and pins match what QA measured. The test sha256 1fac1a6a is correct. Every cited line number points at the named symbol. The handback says plainly that its smoke ran on Playwright's Chromium headless shell because google-chrome was not on its PATH, and that npm ci was not re-run there; QA re-ran both independently. node tools/checks/box-paths.ts: PASS; raw grep: 0 hits; handback-paths.py: 0 hits.
- Build law: no new clock, timer or rAF in the diff; UNIT and TILE pipes untouched; no chess trees; no scope creep (8 files); no schema or version change; no Maker change. Law 10 untouched, Law 12 kept (named FX_LIGHT_LITE, NIGHT_POOL, NO_POOLS), Law 13 kept (pools once per match, merged array memoised in a WeakMap).

## 2. Gates on tip 34193638

| Gate | Result |
|---|---|
| npm ci | OK |
| npm run green | 1519 tests, 1519 pass, 0 fail; check:floor OK (pass 1519, floor 1519); check:diff findings 0 (base 3adce324) |
| root tsc / tools tsc | exit 0 / exit 0 |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (202 modules, 572 dependencies) |
| check:state / check:law | OK / OK |
| npm test, empty TMPDIR | exit 0, 1519 pass, 0 fail, 0 leftovers |
| checks-box-paths | 7/7 |
| night-pools.test.ts | 5/5 |
| b2s smoke, Chrome 157.0.8103.78, ports 18723 / 18733 / 18743 | each 37 ok, 0 FAIL, SMOKE PASS; GL = JS worst 1; HUD 0 of 631800 px differ at 390 and 0 of 583200 at 360 |

Pins unchanged: body.ts blob 4977e22c; core-types.ts sha256 897d51db; b2s SHA256SUMS cb9e37b4 (all entries OK); .dependency-cruiser.cjs blob 6fa4688e; package.json sha256 577a9e44; check-law.sh sha256 2f133fa9; gh-pages 081c9b94. Do-not-touch trees unchanged: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 3. Live Chrome (dev-built Maker from tip 34193638 and from base 3adce324, touch, dpr 3)

Flow: New project, Continue, Create; side rail, Lighting lens, stage Night; Test; zoom out to s 5; pan to the house with touch drags; __driver.lite("on") then "off"; Back to maker, stage Day, Test, same zoom and pan.

| View | Night branch vs base | House-roof corner mean RGB base / branch | Night vs lite, branch | Night vs lite, base | Day branch vs base |
|---|---|---|---|---|---|
| 390x844 dpr 3, s 5, panned to house | 567450 px off > 2, worst 68 | 61.8/35.7/43.1 vs 101.1/56.2/50.0 | 87975 px off > 2 | (night vs back differs only in the animated water band, same on base) | 0 px |
| 360x800 dpr 3, s 5, panned to house | 635625 px off > 2, worst 73 | 70.8/34.4/44.0 vs 119.7/57.7/52.6 | 93375 px off > 2 | same as branch for night vs back | 0 px (after a re-run; one earlier run differed on 675 px in a 45x45 water patch) |

- The screenshots show the warm pool over the house roof and the ground beside it on the branch; base shows the plain night grade there. In lite the pool stays, with visibly coarser light blocks.
- lite("on") returns true and lite("off") returns false. After "off", Night differs from the first Night shot only in the animated water band, the same as base.
- Whole-map view (camera forced to s 1, below the pinch floor): Night branch vs base 118089 px (390) and 118179 px (360) off > 2, worst 145, pool box mean RGB 56.8/60.4/46.4 vs 80.0/76.8/51.9 at 390. Day 0 px at both sizes.
- Default view at the top-left of the map: Night branch vs base 0 px, because the house is below the fold. This matches the kit review.
- Maker before Test: 0 px difference at both sizes. Overflow 0 / 0. No console errors or page errors.

## 4. Notes (not blocking)

1. At dpr 3 the pinch floor is s 5, not s 1. Setting the camera to s 5 at the top-left of the Demo still leaves the house off screen; a pan to the house is needed. The earlier kit review described s 5 as showing the whole map, which this run does not reproduce.
2. Carried from the kit review: Done means lists "buildings" among warm-source words, but the regex omits it and adds barn, inn, tavern, shop and storefront. createLighting now caps combined world + FX lights at 4 (2 lite) for every caller and regime, as the caps line asks.

## Repro

1. Clone, fetch step/m1-2c-r1-chatA, check out 34193638. Check parents, trees, authors, git diff --name-status 3adce324 HEAD, and the 8 blob ids against the kit Files table.
2. npm ci; npm run green; npx tsc -p tools/tsconfig.json --noEmit; bash scripts/step-size.sh 3adce324; node --test tests/tools/checks-box-paths.test.ts; node --test tests/runtime/render/night-pools.test.ts; npm test with an empty TMPDIR.
3. PLAYWRIGHT_CORE=<playwright-core> CHROME=<chrome> node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port> on three non-zero ports.
4. Build the dev Maker from the tip and from 3adce324 and serve both. In headless Chrome with touch at 390x844 and 360x800 dpr 3: New project, Continue, Create; rail, Lighting lens, stage Night, Test; set the camera to s 5; drag the board up and left so the house is on screen; screenshot; lite on and off with screenshots; Back to maker, stage Day, Test, same zoom and pan; diff against base.
