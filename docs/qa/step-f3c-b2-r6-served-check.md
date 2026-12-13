# QA served check: f3c-b from c3bebecf (F3c-b2t r6)

QA & Build Guard, 2026-12-13 (London). Same method as the r5 served check (`step-f3c-b2t-r5-served-check.md`, sha256 `0e1ea29c…`). Nothing on gh-pages was touched; nothing was committed, pushed or merged. CoS's checks are not counted: every result below is QA's own.

Verdict: **PASS**. The live page at https://g-tileengine.github.io/tileengine/f3c-b/ is the reviewed build of `c3bebecf` (PR #157, F3c-b2t r6, stacked on #156 and #155). No finding. This says nothing about phone performance: **the phone rows decide** whether F3c-b2 r6, F3c-b2s and F3c-b2t r6 merge.

## Approval
- **CEO's typed OK:** at 10:08 London on 2026-12-13 the CEO typed "OK publish c3bebecf to gh-pages f3c-b" in QA's chat. It names the commit and the target, so it is the OK for this publish.
- The gh-pages commit message records "(CEO OK OK publish c3bebecf to gh-pages f3c-b)", consistent with that.

## The gh-pages commit
- gh-pages `e8973b7dab3b5fbf92eb7b73d0c2101c2e251978`, parent `504d8f67c422ddd1880ceeb57abd1538372e403c` (the r5 publish), committed 2026-12-13 10:10:07 UTC (10:10:07 London, UTC+0). Both match CoS. Message: "f3c-b: publish build from c3bebecf10782247f75c90cff499d10aeb1af59a (pushed tip of step/step-f3c-b2t-r6-chatA) …".
- **Only `f3c-b/` changed** against the parent: 0 paths outside it.
- **Exactly 7 files changed**, all modified, none added or removed: `f3c-b/build.json`, `f3c-b/trial.json`, `f3c-b/src/runtime/canvas/sun-gl.js`, `f3c-b/src/runtime/host/raf-driver.js`, `f3c-b/src/runtime/render/sun.js`, `f3c-b/tools/f3c-b-trial/trial.js`, `f3c-b/tools/play-stage/page.js`. These are the two stamps, the three `src` files that #155 and #156 changed (r5 was already served, so F3c-b2s's changes arrive in this publish), `trial.js`, and `page.js` (the `__load` line).
- **145 files** in `f3c-b/` at `e8973b7d`, the same set as r5 at `504d8f67` (the r5 and r6 file lists are identical), and the same set as QA's own build.

## QA's own build against the served tree
- QA built `node tools/f3c-b-trial/build.ts <out> c3bebecf…` in a fresh worktree of `c3bebecf` (exit 0).
- **QA's build = the gh-pages tree = the manifest:** `diff -rq` between QA's build and `f3c-b/` extracted from `e8973b7d` is empty. The sorted sha256 lists of all three equal each other, line for line (`diff` empty), and equal the manifest CoS named (the r6 publish list in the share folder) (sha256 `a858a9bc…a6b90`, 145 lines; QA checked the manifest's hash).
- Against the r5 served tree, exactly the same 7 files differ, and no other file.

## Live files over HTTPS
- All 145 files fetched with curl from https://g-tileengine.github.io/tileengine/f3c-b/ (each with a cache-buster): **145 of 145 returned HTTP 200 and match QA's build by sha256**; 0 differ, 0 missing.
- Served `build.json` and `trial.json` name `c3bebecf10782247f75c90cff499d10aeb1af59a`.
- Hashes, all as CoS reported: `trial.js` `55fb72ff…35d9`, `table.js` `67ffb3fa…9b85`, `index.html` `378fcce7…cb35`, `build.json` `7af479ca…7cb8`, `trial.json` `4795470a…5641`.
- The served `trial.js` prints the header `F3c-b2 r6`, and `index.html` loads `tools/f3c-b-trial/trial.js` before the page.
- **Live URLs the CEO will use:** `…/f3c-b/`, `…/f3c-b/?cap=60`, `…/f3c-b/?cell=48`, `…/f3c-b/?look=off` and `…/f3c-b/?cell=48&kx=3` all return **200**; `…/f3c-b` (no trailing slash) returns 301 to `…/f3c-b/`. The response headers give `cache-control: max-age=600`, so a phone that opened the page in the last ten minutes may still hold the r5 page: **reload the page once (or use a private tab) before the first set**, and check that the first line of the table starts `F3c-b2 r6`.

## Box paths
- A search of all 145 live files for the box, temp and home path roots and `file://` finds hits only in `fixtures/demo.tileproj/catalogue/slice.json.js` (author-note strings, data only), sha256 `240a56c2…`, byte-identical to r5's copy. **No new box path is served.**

## Headless rows on the served bytes (SwiftShader proxy, not a phone)
QA served the files downloaded from the live site locally and ran the seven sets of the guide's acceptance (b2t guide L391), plus the plain set and `?look=off` against the live URL itself.
| Set | Seat (first drawn) | Context frame | Worst other setup | First graded | Rows PASS | Zoom steps / other graded p95 | GPU allocs | GL vs JS | Open 2 |
|---|---|---|---|---|---|---|---|---|---|
| plain 390 × 844 dpr 3 | s 7 PASS | 9.1 | 4.5 PASS | 7.5 PASS | 4 / 4 | 3.2 / 2.9 | 0 | 0 px | PASS, 0 setup |
| `?cap=60` | s 7 PASS | 4.1 | 2.8 PASS | 6.4 PASS | 4 / 4 | 2.7 / 2.7 | 0 | 0 px | PASS |
| `?cell=48` | s 7 PASS | 4.6 | 3.2 PASS | 4.7 PASS | 4 / 4 | 7.5 / 5.4 | 2 (zoom row) | 0 px | PASS |
| `?look=off` | s 7 PASS | n/a | n/a | n/a | 4 / 4 | 0.8 / n/a | 0 | n/a | PASS |
| `?cell=48&kx=3` 1170 × 2160 dpr 1 | s 7 PASS | 5.9 | 5.4 PASS | **8.2 FAIL** | 4 / 4 | 6.1 / 5.0 | 0 | 0 px (worst 1) | PASS |
| plain 360 × 780 | s 6 PASS | 4.0 | 2.3 PASS | 5.4 PASS | 4 / 4 | 2.9 / 2.6 | 0 | 0 px | PASS |
| plain 372 × 681 | s 6 PASS | 4.5 | 2.3 PASS | 5.2 PASS | 4 / 4 | 2.3 / 2.3 | 0 | 0 px (worst 1) | PASS |
| live URL, plain 390 | s 7 PASS | 5.4 | 3.2 PASS | 6.4 PASS | 4 / 4 | 3.2 / 2.8 | 0 | 0 px | PASS |
| live URL, `?look=off` 390 | s 7 PASS | n/a | n/a | n/a | 4 / 4 | 0.7 / n/a | 0 | n/a | PASS |
- **The hard L391 conditions are met on all 7 guide sets:** every row has ≥ 600 frames, the GL check is 0 px off by more than 2 on all six look-on sets (n/a with the look off), Test open 2 PASS 7 of 7 with 0 GL setup calls, the first-frame line PASS 7 of 7, **0 page errors, 0 failed or 4xx responses**, no context loss. **Row gate 28 of 28 PASS** this time; the only FAIL label is the first graded frame on `?cell=48&kx=3` (8.2 ms, the software composite). Row results vary 24 to 28 of 28 by machine load, as the #157 review said.
- The header's "GPU allocs in frames that drew anew" is 0 on every set. The `?cell=48` zoom row shows 2 GPU allocations, allowed past the pinch floor (at most 2, none in a drawn frame).
- One headless reading, not a gate here: on `?cell=48`, scale steps p95 7.5 ms is 2.1 ms above other graded frames (5.4). The zoom-step gate ("within 1 ms of its other graded frames") is read on the plain and `?cap=60` sets, where it holds (3.2 / 2.9 and 2.7 / 2.7); `?cell=48` is recorded and read on the phones.

## main and the PRs
- `main` is `5bb01864` ("docs(qa): F3c-b2t r6 handback review (PR #157 PASS)", 09:43 London). Between `1cdc3226` and `5bb01864` only three files changed, all QA docs: `docs/qa/step-f3c-b2-r6-handback-review.md`, `docs/qa/step-f3c-b2s-r6-handback-review.md`, `docs/qa/step-f3c-b2t-r6-handback-review.md`. No code, kit or guide changed on main.
- **No PR is merged:** #155, #156 and #157 are open; #153 and #154 are closed. The three r6 branch heads are `9d88aa4e`, `31378007` and `c3bebecf`, none an ancestor of main.

## The CEO's phone rows on the live r6 page
**Before you start:** open https://g-tileengine.github.io/tileengine/f3c-b/ and reload once; the first line of the table must start `F3c-b2 r6` (if it says r5, the phone still has the old page cached). Hold the phone **in portrait the whole time, and do not rotate it, use split screen or open the keyboard during a set**: a window resize after the first frame puts Test back at the page's fitted zoom, and the table does not notice (the #157 review's N5).

Run each URL on the **Red Magic 9 Pro** and on the **S21 Ultra**, in the phone's normal browser, waiting until the table has printed completely:
1. https://g-tileengine.github.io/tileengine/f3c-b/
2. https://g-tileengine.github.io/tileengine/f3c-b/?cap=60
3. https://g-tileengine.github.io/tileengine/f3c-b/?cell=48
4. https://g-tileengine.github.io/tileengine/f3c-b/?look=off
5. https://g-tileengine.github.io/tileengine/f3c-b/?cell=48&kx=3

Do each URL **twice** on each phone, as in the r5 runs. "Plain at 360" and "plain at 372 × 681" are the same plain URL on the two phones' own screens, so the five URLs cover the seven sets of the guide.
**Screen recording, S21 Ultra:** record `?cell=48` from the tap on the link until the first row is printed, as in r5. It is the check for V2 (a start blip at another zoom) and for any graded → plain → graded change during the zoom walk past the floor.
**What to screenshot:** for each run, the whole table, in as many screenshots as it needs, so that all of these are readable: the first line (`F3c-b2 r6 · … · board … s … · cap … · look …`), the `GL setup, …` line with the context, `worst other setup frame …` and `first graded frame …`, the `first drawn frame at s …, the trial's seat s …` line with `GPU allocs in frames that drew anew so far …`, the four rows (still, pan, zoom, floor) with the zoom row's `scale steps p95 … other graded frames p95 … reused frames p95 …` and `GPU allocs`, the `GL vs the JS reference on this device …` line, the `Test open 2 …` line and `context lost: …`. Also send the recording.

**What QA reads on each table (the r6 gate, unchanged from r5 apart from the "other graded" wording):**
1. The `context` stage is reported, not gated. Every other setup frame ≤ 8 ms.
2. First graded frame ≤ 8 ms.
3. Test open 2: `GL setup calls 0 (none)`, at the seat s printed on the line.
4. The first-frame line PASS, and no frame at another zoom in the S21 `?cell=48` recording (no V1, no V2).
5. Zoom row, plain and `?cap=60` only: `scale steps p95` ≤ 8.3 ms and within 1 ms of `other graded frames p95`; GPU allocs 0 there. With `?cell=48` (and `?kx`), the zoom row may show at most 2 GPU allocations, and the header's `GPU allocs in frames that drew anew so far` stays 0.
6. Every row PASS: frame p95 ≤ 8.3 ms, dropped ≤ 1%, look ≤ 8 MB, no context loss, ≥ 600 frames; the foot line `GL vs the JS reference on this device …: 0 px off by more than 2` on each phone. Only the 48 px floor pan is covered by the CEO's "fix later" if it alone fails.
7. The `?look=off` tables side by side with plain on the same phone (blit p95 and cpu probe p50), for the Red Magic look-off question.
8. The context stage was accepted by CoS's choice A, not a CEO ruling: if a phone shows it well over 8 ms, that number goes to the CEO with the tables.

## After the phone rows
Merges in order #155, #156, #157, only if the phone rows pass; #153 and #154 are already closed.
