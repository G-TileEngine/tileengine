# QA served check: F4b1 r1 trial page on gh-pages `f4b/`

QA & Build Guard, 2026-12-16 (London). The CEO's publish OK, typed by him at 17:22 London: "OK publish 36102345 to gh-pages f4b". QA pushed nothing, published nothing and merged nothing.

**Verdict: FAIL.** The published bytes are right: gh-pages `f4b/` is the reviewed F4b1 tip build of `36102345`, and the live site serves exactly those bytes. But the published trial page does **not draw the two oaks or the house, and draws no cast layer**. The page shows the same placeholder picture as the previous `f3c-b/` page (b2t r7c, `e4f92472`), which has no placed objects. The cause is in the page's data, not the publish: the trial build bundles `fixtures/demo.tileproj`, whose `project.json` has `"assets": {}`, so the three object assets are unknown to the scene and the objects and their shadows are skipped. This is a finding against the F4b1 phone page, not against the publish itself. The phone rows cannot judge the oaks, the house or the oak shadow on this page.

## 1. gh-pages commit
- gh-pages is `28cb5a9e43de65fc5812f70db2862d7782dd4e67`, parent `6330eb6b7887cfd09ac49f5f40e0938722e471c6` (the r7c publish). Committed 17:22:47 London.
- Commit message: "f4b: publish build from 361023456c138c306810a47cd025f00e7d5438b9 (pushed tip of step/step-f4b1-r1-chatA) (CEO OK 16 Dec 2026 17:22 London, CEO typed in QA chat: OK publish 36102345 to gh-pages f4b)".
- `36102345` is the pushed tip of `step/step-f4b1-r1-chatA` and of PR #160. Its parent is the code head `16905015`, and the tip adds only the six hand-back files under `handback/step-f4b1/r1/`.
- Diff against the parent: 148 files, all added, all under `f4b/`, 0 outside it. Every other path on gh-pages is unchanged by tree id: `.nojekyll`, `assets`, `baseline-06c`, `baseline-08b`, `css`, `data`, `device-page`, `editor`, `f3c-b`, `f3c-t`, `f3c-t2`, `f3c-t3`, `index.html`, `js`, `mock-art`, `mock-effects`, `mock-effects-v3`, `tools`. `f4b/` did not exist on the parent. 148 files under `f4b/`.

## 2. Tree comparison
- gh-pages `f4b/` against the staged tip build: **148 of 148 files identical** (`diff -r` clean, same file list).
- gh-pages `f4b/` against QA's rebuild from a clean export of `36102345` with `tools/f3c-b-trial/build.ts`: **148 of 148 identical**.
- `sha256sum -c` with the tip list (148 lines, list sha256 `48e90ff8`): OK on gh-pages `f4b/`, on the staged tip build and on QA's rebuild.
- Key files on gh-pages `f4b/`: `build.json` `341cfa91`, `trial.json` `1f7ffdbe`, `index.html` `f6146e1d`, `src/runtime/render/cast.js` `0ea7426f`, `tools/play-stage/objects.js` `06d60e3d`.
- `build.json` and `trial.json` both name `361023456c138c306810a47cd025f00e7d5438b9`.

## 3. Live site
- All 148 files fetched over HTTPS from https://g-tileengine.github.io/tileengine/f4b/ with a cache-buster: **148 of 148 returned 200** and match gh-pages by sha256. The 146 responses the headless browser loaded were also hashed: 146 of 146 match gh-pages. last-modified 17:23:14 London, so Pages had updated.
- The served `build.json` and `trial.json` both name `36102345`.
- The seven phone URLs return 200 and serve `index.html` `f6146e1d`: plain, `?cap=60`, `?cell=48`, `?look=off`, `?cell=48&kx=3`, `?hold=1`, `?hold=1&look=off`.

## 4. Headless against the live URL (Chrome headless, proxy only; not a phone result)
| Live load, `?hold=1` | Build named | Scene objects | Object assets known to the scene | Cast chunk draws | Page errors | HTTP errors |
|---|---|---|---|---|---|---|
| 390 × 844 dpr 3 | `36102345` | 2 braziers + oak (4, 2), oak (5, 5), house (3, 6) 2 × 1 | 0 of 3 | 0 | 0 | 0 |
| 360 × 800 dpr 3 | `36102345` | same | 0 of 3 | 0 | 0 | 0 |
| Staged tip build, served locally, 390 and 360 | `36102345` | same | 0 of 3 | 0 | 0 | 0 |
| Live `f3c-b/` (r7c), 390 and 360 | `e4f92472` | 2 braziers only | n/a | 0 | 0 | 0 |

- The plain loads, `?look=off` and `?hold=1&look=off` on the live page also load with 0 page errors and 0 HTTP errors.
- **The placed objects are not drawn.** Screenshots of `?hold=1` were taken at +2, +4, +6 and +8 s on the live page, the staged tip build and live `f3c-b/`. At +2 s and +4 s the 390 live, staged and `f3c-b/` screenshots are **pixel-identical** (0 px differ). At 360, live and staged are identical at +2, +4 and +8 s, and live equals `f3c-b/` at +8 s. The differences at other times are small animation-phase changes (water and unit colours), not new objects. The live `f4b/` picture is the `f3c-b/` placeholder picture: coloured blocks for the units and props, no oak, no house, no cast shadow.
- **Cause.** The trial build bundles the fixture project `fixtures/demo.tileproj`. Its `project.json` has `"assets": {}`, and the build ships no asset pictures (no `assets/` folder in `f4b/`). The map's three `objects[]` rows are read, so the scene lists the two oaks and the house. But `world-scene` draws a placed object only when its asset is known (`world.assets[o.assetId]`), and builds the cast layer only from objects whose asset has a stored shadow. None of the three is known, so none is drawn and no cast chunk is made. The served `fixtures/demo.tileproj/project.json.js` is the same `"assets": {}` as on `f3c-b/`; F4b1 added the objects to the fixture map but the fixture project has no asset rows or pictures.
- **The maker's Test does draw them.** The F4b1 kit smoke cannot be pointed at a served folder: it builds and serves the maker itself and opens Test from a fresh project, which uses `data/templates/demo.tileproj` with its assets. Run from a clean export of `36102345`, it checks the same commit, not the live URL: 7 ok at 390 and 7 ok at 360, SMOKE PASS, exit 0. Its pictures show the oaks, the house and the cast shadows. So the objects work in the maker's Test and not on the trial page that is published for the phone.
- Headless is a proxy. It cannot show phone timing, but a missing draw like this does not depend on the device.

## 5. Box paths
- Search of the served `f4b/` files for `/workspace`, `/tmp/`, `/home/`, `file://`: only `fixtures/demo.tileproj/catalogue/slice.json.js` matches, sha256 `240a56c2`. It holds 11 `/workspace` provenance strings (7 distinct), the known carry 16. The same file on `f3c-b/` is byte-identical and holds the same 11 strings. No `/tmp/`, `/home/` or `file://` anywhere. No new box path is served.

## 6. Guards
- main is `70d955d834786814cdf6d35c18f0092ad4f275a1`. PR #160 is open, not merged, head `36102345`; the tip is not in main.
- `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` on main: sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, unchanged.

## Phone rows still to come (portrait only)
The F4b phone rows (checklist lines 725–732 of the F4b1 guide: Red Magic Chrome, Red Magic Game Space WebView, S21 Chrome; the five sets plus the two `?hold=1` screenshot loads, portrait only) have not been run. QA does not recommend running them on this page for the F4b1 eye check: the oaks, the house and the cast layer are not drawn on it, so the oak and house rows cannot be judged. The frame-cost rows would also measure a page without the placed objects and cast layer. Fixing the page's demo data (so the trial page carries the object assets and pictures) and republishing would need its own CEO publish OK.
