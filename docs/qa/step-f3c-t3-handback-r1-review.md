# QA review: step F3c-T3 faster redraw, hand-back r1 (PR #145)

Verdict: OK TO PUBLISH (f3c-t3/ on gh-pages), once the CEO types his OK naming the commit in the QA chat. Merge waits for the four phone tables. Rework rounds used: 0 of 1.

## What was checked
- Branch `step/step-f3c-t3-r1-chatA`. Tip 7ea7b97118b60316d2c44d128e6a4a71c539e6d3. Code head 2c9559c3494fcb21a8e5cc27b0c894ceb4f577ce (`HEAD^` of the tip). Base main b86e699ab9822ad783128b197ea2ccc4a5535f81.
- Merge result on main b86e699a: `git merge-tree --write-tree` gives ecfb4f5e5e9536268cfa10be2e33a2b98669066f, equal to the tip tree.
- Kit equality: the kit trial patch applied with `git am` on the go-line base b5f6a6c5 and compared with the code head. src/, tools/ and tests/tools/f3c-t3.test.ts are identical. The only differences are tests/FLOOR and the two G2 tests that came in with the base.
- Floor (Ruling 9): G2 merged and F3c-a did not, so 1329 + 3 = 1332. Blob 85ce1508 holds `1332`. Correct.
- Six changed paths, matching the Files list. Nothing changed under src/ or tools/art-bake/.

## QA reruns, on the tip
- `npm run green`: exit 0. Tests 1332, pass 1332, fail 0. check:floor OK (pass 1332, floor 1332). check:diff findings 0 (base b86e699a).
- step-size against b86e699a: 211 changed lines (+191 -20), within the 219 limit.
- plants-f3c-t3: 21/21 caught.
- Kit smoke (`step-f3c-t3/smoke.mjs`): SMOKE PASS at 390 and 360, plus the A rows and the sky pairs.
- The 25 smokes: all 25 pass.
- handback-paths on handback/step-f3c-t3: 0 hits.
- Build law: the only rAF goes through the page's one clock env, as in T2. The step adds no new timer. The scratch is one 512 × 512 ImageData per link, 1 MiB, with its stated bound (Law 13). `??` defaults are named (NO_MS, NO_POINT, CLEAR). No copied chess trees, and no scope creep beyond the kit.

## Not rerun
- I didn't rerun the art plant sets from ART2b4 onward. The step changes no file under tools/art-bake/ or src/. I stopped ART2b4 for time partway through, so it gave no result. The builder reports all of those sets caught.

## Drift
- HANDBACK.md L12 describes the tip as "this hand-back commit" rather than giving its sha. This is the same nit as earlier steps. QA accepted the drift. Not blocking, no edit required.
- Base b86e699a instead of the go-line's b5f6a6c5. It is code-equal, with only the G2 merge and docs between them. QA accepted the drift. Not blocking, no edit required.

## What the phones decide
The proxy numbers don't count for this gate: C chunkRebuildMs 1.0 ms on CoS's run, and 0.4 ms on QA's smoke at 360. The gate is Ruling 10. Worst chunkRebuildMs must be ≤ 4 ms on both phones, cold included. C p95 ≤ 8.3 ms, dropped ≤ 1%, layerMB ≤ 8 MiB, no context loss, and every row at least 600 frames with no cap flag. Each phone runs plain and with `?cap=60`. Read the cold and warm line next to the worst rebuild.
