# QA served check: f3c-b from 15d6ab9c (F3c-b2t r5)

QA & Build Guard, 2026-12-12 (London). Nothing on gh-pages was touched; nothing was committed.

Verdict: **PASS**. The live page at https://g-tileengine.github.io/tileengine/f3c-b/ is the reviewed build of `15d6ab9c` (PR #154, F3c-b2t r5). This says nothing about phone performance: the phone rows still decide whether F3c-b2 r5 and F3c-b2t r5 merge.

## Approval
- **CEO's typed OK:** at 17:05 London on 2026-12-12 the CEO typed "OK publish 15d6ab9c to gh-pages f3c-b" in QA's chat. It names the commit and the target, so it is the OK for this publish.
- At 17:06 QA confirmed the staged folder: 145 of 145 files, manifest sha256 `45e868c0…`, stamps `15d6ab9c`.
- The gh-pages commit message records "(CEO OK OK publish 15d6ab9c to gh-pages f3c-b)", consistent with that.

## The gh-pages commit
- gh-pages `504d8f67c422ddd1880ceeb57abd1538372e403c`, parent `8e56ff142de4bf24684377e1da89788d6fa47e78`, committed 2026-12-12 17:06:33 UTC (17:06:33 London, UTC+0). Both match CoS. Message: "f3c-b: publish build from 15d6ab9cb48f81c29726624d99954cb227b080df (pushed tip of step/step-f3c-b2t-r5-chatA) …".
- **Only `f3c-b/` changed** versus the parent: 0 paths outside it.
- **Exactly 5 files changed**, all modified, none added or removed: `f3c-b/build.json`, `f3c-b/trial.json`, `f3c-b/tools/f3c-b-trial/trial.js`, `f3c-b/src/runtime/canvas/sun-gl.js`, `f3c-b/src/runtime/host/raf-driver.js`. These are the 5 QA named in the #154 review.
- The `f3c-b/` tree at `504d8f67`, extracted with `git archive`, has 145 files and equals QA's publish list line for line (`diff` empty; list sha256 `45e868c02b8f923001c251b21c11b619641b809228b9e647a6040a229988077f`).

## Live files over HTTPS
- All 145 files fetched with curl from https://g-tileengine.github.io/tileengine/f3c-b/ (each with a cache-buster): **145 of 145 returned HTTP 200 and match the publish list by sha256**; 0 differ, 0 missing. No CDN lag was seen, so no retry was needed. The downloaded set equals the list (`diff` empty).
- Served `build.json` and `trial.json`, from the live site and from the gh-pages tree, both name `15d6ab9cb48f81c29726624d99954cb227b080df`.
- Carried, unchanged: the built `fixtures/demo.tileproj/catalogue/slice.json.js` holds author-note strings with absolute box paths (data only), as in r3 and r4.

## Headless rows on the served bytes (SwiftShader proxy, not a phone)
QA served the files downloaded from the live site locally and ran the six row sets of the kit's trial runner. **24 of 24 rows reached 600 or more frames, 22 of 24 PASS, 0 page errors, no context loss, GL vs the JS reference 0 px off by more than 2 in 5 of 5 look-on sets (worst 0 to 1), Test open 2 made 0 GL setup calls in 6 of 6 (182 graded of 182 drawn; 181 ungraded with the look off), and the worst setup frame outside the context stage was at most 3.0 ms.**
| Set | still / pan / zoom / floor p95 | scale steps p95 / other | context stage frame | worst other setup frame | first graded frame | Open 2 |
|---|---|---|---|---|---|---|
| plain 390x844 dpr 3 | 3.7 / 3.4 / 2.7 / 2.8 | 2.9 / 2.7 | 5.5 | 3.0 | 6.0 | 0 setup, PASS |
| `?cap=60` | 3.4 / 3.3 / 2.9 / 2.9 | 3.2 / 2.9 | 4.0 | 1.7 | 5.0 | 0 setup, PASS |
| `?cell=48` | 3.4 / 3.1 / 5.2 / **8.4 FAIL** | 8.2 / 5.0 | 3.9 | 1.5 | 5.0 | 0 setup, PASS |
| `?look=off` | 0.7 / 0.8 / 0.7 / 0.7 | 0.8 / 0.7 | none | none | n/a | 0 setup, PASS |
| `?cell=48&kx=3`, 1170x2160 dpr 1 | 4.6 / 4.7 / 5.7 / **8.9 FAIL** | 8.6 / 5.6 | 4.7 | 2.4 | **9.3 FAIL** | 0 setup, PASS |
| plain 360x800 | 3.5 / 3.2 / 2.8 / 2.8 | 2.7 / 2.8 | 4.8 | 2.6 | 5.1 | 0 setup, PASS |
Setup stages per set (call ms): context 3.3 to 4.8; vs, fs, link, wait, warm and settle each at most 0.1; check 0.8 to 1.5; alloc 0.0. The two row FAILs are the 48 px floor pans, which the CEO's "fix later" ruling covers; the `?cell=48` floor pan was 8.1 in the #154 review, so it sits on the 8.3 line headless. The kx=3 first graded frame (9.3 ms) is the software composite (4 to 6 ms p95 here; phones measured 0.2 to 1.1 ms). The `?cell=48` zoom row shows GPU allocs 2, which is printed but not gated on the walked sets. These match the #154 review numbers within noise (plain 390: 3.8/4.1/3.0/3.3 then).
**Live URL:** QA also ran the plain set at 390x844 dpr 3 against https://g-tileengine.github.io/tileengine/f3c-b/ itself: 4 of 4 rows PASS (still 3.5, pan 3.4, zoom 2.5, floor 2.9 ms), context stage frame 4.0 ms, worst other setup frame 1.8 ms, first graded frame 4.7 ms, GL 0 px off, Test open 2 at 0 setup calls, 0 page errors.

## Next: the CEO's phone rows on the live r5 page
Run each URL on the Red Magic 9 Pro and on the S21 Ultra, in the phone's normal browser, phone in landscape or portrait as in earlier runs:
- https://g-tileengine.github.io/tileengine/f3c-b/
- https://g-tileengine.github.io/tileengine/f3c-b/?cap=60
- https://g-tileengine.github.io/tileengine/f3c-b/?cell=48
- https://g-tileengine.github.io/tileengine/f3c-b/?look=off
- https://g-tileengine.github.io/tileengine/f3c-b/?cell=48&kx=3 (Red Magic only if it is the large-screen set used before; otherwise optional)
Plus, for the V1 check, the maker's own Test on the same phone: open Test, then go Back to maker and open Test a second time, with the S21 recording at `?cell=48` conditions.

Read on each table:
1. GL setup line: report the `context` stage (not gated). Every other setup stage (vs, fs, link, wait, check, alloc, warm, settle) must be at most 8 ms.
2. First graded frame at most 8 ms.
3. Test open 2: `GL setup calls 0 (none)`, and the drawn frames graded.
4. No V1 blip (the floor-scale frame at Test start) in the S21 `?cell=48` recording, and none through the maker's real Test open and the second open.
5. Zoom row, plain and `?cap=60` sets only: `scale steps p95` at most 8.3 ms and within 1 ms of `other frames p95`; GPU allocs 0 there.
6. Every row's frame p95 at most 8.3 ms, dropped at most 1%, no context loss, at least 600 frames; the foot line `GL vs the JS reference on this device …: 0 px off by more than 2` on each phone. Only the 48 px floor pan is covered by the CEO's "fix later".
7. The context stage was accepted by CoS's choice A, not by a CEO ruling; if a phone shows it well over 8 ms (r4 phones: 10 to 63 ms), that number goes to the CEO with the tables.
