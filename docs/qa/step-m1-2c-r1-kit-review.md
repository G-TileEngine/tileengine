# QA kit review: Step M1-2c r1 kit (Part 1, Item 2, slice c: night light pools, FX_LIGHT caps and lite-tier fallback), ChatA step kit

QA & Build Guard, 22 Dec 2026, London (UTC+0). Fresh anonymous clone, scratch space on the same filesystem. No EA verify script was run, and the locked kit was not edited. Nothing pushed, merged or published.

## Verdict: OK TO SEND

The kit, paste, reference diff, tree, all 8 blobs, size and every gate reproduce. In live headless Chrome (touch) the patched Test at Night shows a warm light pool around the Demo house that base 3ab39659 does not have, at 390x844 and 360x800 (dpr 3), once the view is zoomed out to the pinch floor so the house is on screen. Day is pixel-identical to base, so no night pool leaks into Day. Lite on/off switches cleanly and returns to the same picture. No must-fix.

## 1. Kit integrity

| Item | Result |
|---|---|
| Folder mode / file modes | 755 / 444, 444, 444 |
| sha256sum -c SHA256SUMS | both OK |
| step-m1-2c.md | 431 lines, sha256 21a4a5ce697ff0434efee9735eb6b07300804ca0a68535255cc40c0d5e9875d6 |
| paste-chatA.txt | 10 lines, sha256 4fa14db1c194d348be1d4df324f49a24079e936216b729cfaafef0f3904dbef6 |
| SHA256SUMS | sha256 e03a62bfe8a0b40ae37a83b50c78fc3ed44be2cc45bea9e59768027763b5bf9c |
| node tools/checks/box-paths.ts on the kit | box-paths PASS |
| Raw grep for box paths | 2 hits, both standard environment lines: the paste's "export TMPDIR=" line and the guide's Verification line naming the Chrome binary. No real box-path leak. |

## 2. Kit and spec audit

- Done means names FX_LIGHT_LITE { perEffect 1, onScreen 2, res 8 }, NIGHT_POOL { radiusTiles 2.5, colour FX_LIGHT.colour }, capLights (4 normal, 2 lite, FX lights first), the lite caps in fx-live, the optional lite argument and memo key in createLighting().plan, nightPools / isNightLightSource / LIGHT_RES_LITE / litPlan in play-stage looks, pools computed once per match and driver.stats.lite read per frame in page, 5 tests and FLOOR 1514 to 1519. The reference diff implements each of these.
- Scope: 8 files, all in the Files table. No schema or version change, no stored field, no tools/maker change, no M1-2d horizon or M1-2e dev bench work.
- Build law: no new clock, timer or rAF; UNIT and TILE pipes untouched; no chess trees; own entry/pack unchanged; Law 10 untouched (pools are derived, nothing stored is written); Law 12 kept (new defaults are named: NO_POOLS, FX_LIGHT_LITE, NIGHT_POOL); Law 13: pools built once per match, merged arrays memoised in a WeakMap keyed by the two source arrays so plan caching holds, one memo slot in createLighting.

## 3. origin/main and reference diff

- origin/main 3ab396599f7b47369b817067e5da18feba05afa2; gh-pages 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b.
- Reference diff (354 lines) extracted from the guide and applied with git apply --index on a clean 3ab39659: clean apply, tree 47f3a058ef9e60633394be307ffcc55b14f60c4b (matches the claim).
- 8 files, +194 -19. Blobs: fx-light.ts d3ca770c, fx-live.ts d66abf87, index.ts 4a2703dc, light.ts 299af212, tests/FLOOR aa006a02, night-pools.test.ts 9c7fb1f8, looks.ts 76923ab6, page.ts 1b91808a. All match the Files table.
- scripts/step-size.sh 3ab39659: 213 changed lines (+194 -19), normal (under the 400 cap).

## 4. Gates on the trial applied to 3ab39659

| Gate | Result |
|---|---|
| npm ci | OK |
| npm run green | 1519 tests, 1519 pass, 0 fail; check:floor OK (pass 1519, floor 1519); check:diff findings 0 |
| root tsc / tools tsc | exit 0 / exit 0, no output |
| eslint --max-warnings 0 | exit 0 |
| depcruise | 0 violations (202 modules, 572 dependencies) |
| check:state / check:law | OK / OK |
| npm test, empty TMPDIR | exit 0, 1519 pass, 0 fail, 0 leftovers |
| checks-box-paths | 7/7 |
| night-pools.test.ts | 5/5 |
| b2s smoke, Chrome 157.0.8103.78, ports 18523 / 18533 / 18543 | each 37 ok, 0 FAIL, SMOKE PASS; GL = JS worst 1 (0 or 1); HUD 0 of 631800 px differ at 390 and 0 of 583200 at 360 |

Pins unchanged: body.ts blob 4977e22c; core-types.ts sha256 897d51db; b2s SHA256SUMS cb9e37b4 (sha256sum -c OK); .dependency-cruiser.cjs blob 6fa4688e; package.json sha256 577a9e44; check-law.sh sha256 2f133fa9; gh-pages 081c9b94. Do-not-touch trees unchanged: tools/f3c-trial 9ca3f329, tools/f3c-b-trial 2f26cb95, src/core 711040ec, src/sim c1c58bfc, tools/export 16029b94.

## 5. Code audit

- capLights: under the cap returns FX then world (world itself when there are no FX lights); over the cap keeps FX lights first up to the cap and fills the rest from world lights in order. Deterministic.
- createLighting().plan now caps combined world + FX lights to 4 (2 in lite) for every caller, not only at night. That is what Done means asks for ("across combined world + FX lights"). Maker Test projects carry no brazier lights, so Day is unchanged there (confirmed live). The perf budget rig with 16 torches now plans at most 4 lights, which only lowers its cost.
- light.ts memo key includes lite, so a lite toggle re-plans and steady frames stay cached (test 2).
- fx-live: lite uses FX_LIGHT_LITE.perEffect and onScreen in all three places; the old literal 1 is now the named constant.
- nightPools: walks standAll seats, skips non-standing rows, matches asset name, assetId, recipe ref and id. Demo: one pool at (128, 208) px, radius 80, colour #ffb048, i.e. the house at 3,6 with footprint 2x1. The pool centre sits on the blocked cell 4,6, but openCell falls back to a neighbouring open cell, and the plan still lights 824 cells with the real blocks.
- litPlan merges pools only when regime is night; day, morning and evening pass looks.lights unchanged. Lite switches res 4 to 8.
- page.ts reads driver.stats.lite inside the frame callback, after the driver exists, and passes it to link.scene and litPlan. No new loop or allocation per frame beyond the reads.

## 6. Live Chrome (dev-built Maker, patched tree and base 3ab39659, touch)

Flow: New project, Continue, Create; side rail, Lighting lens, stage Night; Test. Then __driver.lite("on"), lite("off"); Back to maker, stage Day, Test.

- Default zoom (s 6, dpr 3) at 390x844: patched Night is pixel-identical to base Night (0 px differ). Cause: at s 6 the view shows only about 65 x 110 art px at the top-left of the 192 x 288 map, and the house (rows 6-7) is below the fold. The glow layer is built with the pool (237 glow cells, max alpha 48), but it is off screen. Not a defect.
- Zoomed out to the pinch floor (s 5 at dpr 3, whole map in view):

| View | Night patch vs base | Pool-box mean RGB base / patch | Night vs lite, patch | Night vs lite, base | Day patch vs base |
|---|---|---|---|---|---|
| 390x844 dpr 3 | 118089 px off > 2, worst 145, bbox (144, 528)-(576, 912) | 56.8/60.4/46.4 vs 80.0/76.8/51.9 | 18576 px off > 2, worst 38 | 1431 px (animated water patch only) | 0 px |
| 360x800 dpr 3 | 118179 px off > 2, worst 145, same bbox | 57.4/61.3/46.5 vs 80.7/77.7/52.1 | 18621 px off > 2, worst 38 | 1431 px (animated water patch only) | 0 px |

- The pool box is clearly warmer on the patch (red +23, green +16, blue +5), and the screenshots show a warm pool over and around the house roof and walls that the base lacks.
- Lite fallback: lite("on") returns true and lite("off") returns false. In lite the pool stays but changes on 18.6k px (coarser light grid, res 8); after lite("off") the Night picture differs from the first Night shot only in the animated water patch (1656 px, bbox (0, 468)-(156, 681)), the same as base. Day with lite on matches base lite at 360 and differs only in that water patch at 390.
- Day: patched Day equals base Day at default zoom and zoomed out (0 px), and the Maker before Test is identical, so no night-pool leak and no Maker change.
- Overflow 0 / 0 in every state. No console errors or page errors; the only console warnings are Chrome's own "GPU stall due to ReadPixels" performance messages, also present on base.
- FX_LIGHT cap: observed through the unit tests (tests 1-3: 4 normal, 2 lite, FX first, perEffect 1 in lite); the Demo has 1 pool and no FX lights on screen at rest, so the cap is not visible live.
- dpr 1 at 390 was started but not completed before wrap-up; dpr 3 is the phone-like case.

## 7. Notes (not blocking)

1. Done means lists "buildings" among the warm-source words, but the reference regex has house, cottage, barn, inn, tavern, shop, storefront, window, brazier, lantern, torch, lamp, campfire, hearth, beacon, candle: no "building", and barn/inn/tavern/shop/storefront are extra. Behaviour is reasonable; EA may align the wording.
2. The kit's live claim does not say the view must be zoomed out; at the default dpr 3 zoom the pool is off screen on the Demo. Future checks should zoom out to the pinch floor.
3. createLighting now caps world lights at 4 in every regime and caller. Intended by the caps line, but worth knowing for later slices that add many world lights.

## Repro

1. Clone the repo, check out 3ab39659, extract the diff block under "Reference diff" from step-m1-2c.md and git apply --index it; git write-tree gives 47f3a058.
2. npm ci; npm run green; npx tsc -p tools/tsconfig.json --noEmit; bash scripts/step-size.sh 3ab39659; node --test tests/tools/checks-box-paths.test.ts; node --test tests/runtime/render/night-pools.test.ts; npm test with an empty TMPDIR.
3. PLAYWRIGHT_CORE=<playwright-core> CHROME=<chrome> node handoff/steps/tests/step-f3c-b2s/smoke.mjs . <port> on three non-zero ports.
4. Build the dev Maker from the patched tree and from base, serve both; in headless Chrome with touch at 390x844 and 360x800 dpr 3: New project, Continue, Create; rail, Lighting lens, stage Night, Test; zoom out to the pinch floor; screenshot; __driver.lite("on") and "off" with screenshots; Back to maker, stage Day, Test, zoom out, screenshot; diff against base.
