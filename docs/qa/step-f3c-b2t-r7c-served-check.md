# QA served check: F3c-b2t r7c trial page on gh-pages `f3c-b/`

QA & Build Guard, 2026-12-14 (London). The CEO's publish OK, typed by him: "OK publish e4f92472 to gh-pages f3c-b." QA pushed nothing.

**Verdict: PASS.** The live page is the reviewed b2t r7c build of `e4f92472` (PR #159 tip). No finding. This says nothing about phone performance: the phone rows decide the merge.

## 1. gh-pages commit
- gh-pages is `6330eb6b7887cfd09ac49f5f40e0938722e471c6`, parent `e8973b7d` (the r6 publish from `c3bebecf`). The commit message names `e4f92472` and the CEO's OK. Committed 01:43 London.
- Diff against the parent: 9 files, all under `f3c-b/`, 0 outside it. Modified: `build.json`, `index.html`, `canvas2d.js`, `sun-gl.js`, `raf-driver.js`, `trial.js`, `page.js`, `trial.json`. Added: `tools/f3c-b-trial/gate.js`. 146 files under `f3c-b/`.

## 2. Tree against QA's local build
- QA's local build from `e4f92472` (the #159 review) and the gh-pages `f3c-b/` tree: **146 of 146 files identical by sha256**, including `build.json` `53fbd7a6` and `trial.json` `f41d0496`, because the local build was made from the same commit. `trial.js` `93fec3f9`, `gate.js` `d8ee751b`, `table.js` `67ffb3fa`, `index.html` `f6146e1d`.
- CoS's manifest (`f518887b`) equals gh-pages, 146 of 146.
- `build.json` and `trial.json` on gh-pages both name `e4f924726556db16452a039208dcd1b684123a6b`.

## 3. Live site
- All 146 files fetched over HTTP from https://g-tileengine.github.io/tileengine/f3c-b/ with a cache-buster: 146 of 146 returned 200 and match gh-pages by sha256. Pages had already updated (last-modified 01:44 London).
- The served `build.json` and `trial.json` both name `e4f92472`.
- The seven phone URLs (five sets plus the two `?hold=1` URLs) return 200.

## 4. Headless against the live URL (Chrome, SwiftShader; proxy only)
| Live set | First drawn / seat | GL check | Test open 2 | GL to 2D copies | Page errors | Rows |
|---|---|---|---|---|---|---|
| plain 390 × 844 dpr 3 | s 7 / s 7 PASS | 0 px | PASS | 0 | 0 | 4/4 PASS |
| `?cap=60` | s 7 / s 7 PASS | 0 px | PASS | 0 | 0 | 4/4 PASS |
| `?cell=48` | s 7 / s 7 PASS | 0 px | PASS | 0 | 0 | 4/4 PASS |
| `?look=off` | s 7 / s 7 PASS | n/a | PASS | 0 | 0 | 4/4 PASS |
| `?cell=48&kx=3` (1170 wide) | s 7 / s 7 PASS | 0 px | PASS | 0 | 0 | 4/4 PASS |
| `RACE=1 ?cap=60` | s 7 / s 7 PASS | 0 px | PASS | 0 | 0 | 4/4 PASS |

- GPU allocs before the seat 0 on every set; no HTTP error responses; context lost: no.
- **Look-on shows the picture (R4 stays fixed).** The live `#board` has no CSS background (`rgba(0, 0, 0, 0)`). During `?hold=1` the pane is visible and the board shows the graded map (about 1920 colours), with the same landmarks as `?hold=1&look=off` (about 30 colours, the plain map). After the table the pane is hidden, as designed.
- **`?hold=1`:** at +1.5 s and 8 s later, no table and no overlay, seat s 7; one touch tap released it and the table printed (5 PASS lines, 0 errors). Same for `?hold=1&look=off`.
- **Pages R4 broke, built from `e4f92472`** (the standalone play page and the maker are not on gh-pages, so QA built them locally from that commit):
  - B kit smoke (main's r7c copy): 37 ok, SMOKE PASS; check 17 on the standalone play page 0 off at dpr 3 and 2.8125; check 16 (Back to maker) ok.
  - Check 17 on the served `f3c-b/` files with `?hold=1`: 0 off of 2 328 300 and 2 043 360 hole px, SMOKE PASS.
  - Export smoke s11a: SMOKE PASS. QA's export probe: the exported `index.html` has no board background, and the exported board shows the graded look (5712 colours; 1 colour with the old background injected). 0 page errors.

## 5. Carry
- `fixtures/demo.tileproj/catalogue/slice.json.js`: blob `6e15f8f9` on both `6330eb6b` and `e8973b7d` (the r6 publish), sha256 `240a56c2`. It is unchanged and still holds the provenance strings (author notes, data only). It is the only served file with path-like strings; no new box path is served.

## Phone rows for the CEO (portrait only)
Before starting: open https://g-tileengine.github.io/tileengine/f3c-b/ and reload once; the table's first line starts `F3c-b2 r7`. Hold the phone in portrait for the whole set.
Sets: **Red Magic 9 Pro, Chrome, 120 Hz (clean rerun)**, header must say `Chrome`; **Red Magic 9 Pro, stock Browser via Game Space (WebView)**, header should say `Android WebView`; **S21 Ultra, Chrome**.
Five URLs per set; wait for the whole table, then screenshot it:
1. https://g-tileengine.github.io/tileengine/f3c-b/
2. https://g-tileengine.github.io/tileengine/f3c-b/?cap=60
3. https://g-tileengine.github.io/tileengine/f3c-b/?cell=48
4. https://g-tileengine.github.io/tileengine/f3c-b/?cell=48&kx=3
5. https://g-tileengine.github.io/tileengine/f3c-b/?look=off

Two screenshot URLs per set, each on its own load; take the full-screen screenshot while the picture holds, without tapping (a tap starts the rows), and do not send that load's table:
6. https://g-tileengine.github.io/tileengine/f3c-b/?hold=1
7. https://g-tileengine.github.io/tileengine/f3c-b/?hold=1&look=off

Gates and bounds are checklist items 1 to 10 of the F3c-b2s guide on main.
