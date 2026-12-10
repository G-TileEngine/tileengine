# step-f3c-t3: faster redraw for method C (warm-up, one bounded scratch, a tighter shade loop; maker overhaul plan F3c, § (i))

The rebuild record for the F3c-T3 step (`step-f3c-t3`). This is plan row F3c, the third Sunny-pass phone trial, written to get C's placement redraw under the Red Magic's 4 ms gate without changing a single pixel. F3c-T2's phone tables had left the Red Magic at 14.1, 11.5 and 6.1 ms (`docs/qa/step-f3c-t2-phone-tables.md`). Three changes, all in the trial page's redraw path: a warm-up redraw per caster kind when C's link is made, one reused scratch image (at most one 512 px chunk, 1 MiB) instead of a fresh raster and `ImageData` per placement, and a tighter shade loop (`shadeInto`) that skips casters whose pixel box misses the rect. The table now prints a cold and a warm line beside the worst rebuild. Only `tools/f3c-trial/rebuild.ts` (new), `page.ts`, `table.ts` and `world.ts`, the new `tests/tools/f3c-t3.test.ts` and `tests/FLOOR` change. `tools/f3c-trial/sun.ts` and `build.ts` are unchanged (`shade()` stays the T2 reference). No `src/` change, no maker change, nothing stored, no game rule. Nothing in `tools/art-bake/**` is touched (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). Counted **211** lines of 219 (+191 −20; the trial was 211; 400 is the hard gate). This step is **not F3c-a**, **not F3c-b**, **not F4b** and **not time-slicing**.

**Outcome.** Phone tables FAILED the guide's original 4 ms gate on 2 of 10 runs (Red Magic plain run 2, 5.2 ms cold; S21 `?cap=60` run 1, 6.1 ms warm; the other eight runs were at or under 2.8 ms; every other gate passed). The CEO then **accepted F3c-T3 under a new wording of Ruling 10** (see "Ruling 10, as amended" below) and released F3c-a (PR #143). The step is closed as accepted.

Guide: `docs/maker/steps/step-f3c-t3.md` r1 (EA kit, 2026-12-09; sha256 `330ca5fa8f5b1f42172de4a68cdc1d75d739185933a0c8c0d7962b5add7543f0`, 325 lines, blob `a941c51443d43d81b3239712efa92d83cd270957`), on the kit-push `b5f6a6c5` and unchanged on the branch, at the merge and on main. It is byte-identical to the locked r1 kit's guide. The guide is not edited by this record (see Ruling 10, as amended).

Kit: `handoff/steps/tests/step-f3c-t3/` (4 files plus `SHA256SUMS`; `SHA256SUMS` sha256 `35cb3022363578fc364697e0e13418e0e862e27791acba002faaa5c8b7ff83a2`, 4 lines, blob `d9f84f6a3b83d7dcb85b9fa73307327da45e80e7`, 4/4: `handback-paths.py`, `plants-f3c-t3.py`, `smoke.mjs`, and the shipped test). The kit directory on the merge is byte-identical to the locked kit, and was not edited. `plants-f3c-t3.py` sha256 `4608a849620087414bfba3b38f4db99b16beff4fb27f30d1d983b30e5340ccb7`, 43 lines, blob `64bc3c9fc5be70255fb2ababdd02b869a60b1a14`, 21 plants. The shipped test `tests/tools/f3c-t3.test.ts` is byte-identical to the kit's (sha256 `6192c5b605aca5e9da0c3d984ada160a0a58db4dc150e01268a16730badd5891`, 3 tests). The F3c-T2 kit smoke is **superseded** by this kit's smoke (`handoff/steps/tests/step-f3c-t3/smoke.mjs`, 20 ok lines): the head line now says F3c-T3. Kit folders are not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Kit-push | `b5f6a6c5d57d474b72058dda99d4dc83df5f841d` (9 Dec 20:31:16, tree `b3f3a7f08d81d0cf58808e80cfb4569e5c98102c`), `docs(handoff): step F3c-T3 faster chunk rebuild kit r1 + QA kit review`: the r1 guide, the kit folder and QA's kit review. Product on `tools/f3c-trial`, `src` and `tools/art-bake/body.ts` is code-equal to `7ea0992c5aa2eecec811868e54a4257fe7eb67ca` (9 Dec 17:49:03, tree `462785b05aed0510c636128dbb9eee9b1dff71f6`), the trial base |
| Branch base | The go-line named `b5f6a6c5`. The builder branched from `b86e699ab9822ad783128b197ea2ccc4a5535f81` (9 Dec 22:29:04, tree `0d2b138091ca56fbc2c28329c1ddd2387372d399`, main after the G2 record and QA's G2 postmerge), which has `b5f6a6c5` as an ancestor and is code-equal on `tools/f3c-trial` and `src`. Chief Of Staff's read-only verify and QA both accepted this as drift, no edit required: the only things between the two are the G2 merge and docs, and the G2 merge is what makes the floor 1332 |
| Trial | EA trialled the step on `7ea0992c` with `git am`, not on GitHub. Trial tree `bc0955d5` (QA's kit review applied the same patch and got it). Counted 211 (+191 −20) of 219, six counted paths. On the branch, every counted blob except `tests/FLOOR` equals the Files table and the trial tree |
| Kit review | `docs/qa/step-f3c-t3-kit-review.md` (sha256 `0dd731c0aae0ee8451ee3cbf020d061ef84048d4d06d64340b72c65d5d74c65d`, 25 lines, blob `50ac91a4450022532cba86cb5d6e899e0f032ea7`): **OK TO SEND**. It is on the kit-push `b5f6a6c5` |
| Branch r1 | `step/step-f3c-t3-r1-chatA` from `b86e699a`. Code head `2c9559c3494fcb21a8e5cc27b0c894ceb4f577ce` (9 Dec 23:46:56, tree `97c4710d3e8a52e5276ea916333dd18bc6bb2110`, subject `feat(maker): step F3c-T3 faster redraw`), tip `7ea7b97118b60316d2c44d128e6a4a71c539e6d3` (9 Dec 23:55:46, tree `ecfb4f5e5e9536268cfa10be2e33a2b98669066f`, subject `docs(handback): step F3c-T3 r1`, hand-back only: `HANDBACK.md` sha256 `7f26e23992846fa03771245bb22a4a975394b4c3577e9f0ac895544a45ed2ee6`, 197 lines, blob `7538c256c0eb2169b84b3b97f109a618e6cc8571`, plus `changed-files.txt`, `stat.txt` and 12 shots). Two commits only, G-TileEngine noreply on both. One builder round, no rework (0 of 1 used) |
| QA hand-back review | `docs/qa/step-f3c-t3-handback-r1-review.md` (sha256 `6364dde7b09d97a2652c4c4855734fc64e1f5d99e8ef4d46a18699b37e627318`, 29 lines, blob `7a0622bdbcd337adb167d62a63e3c852e23c5dbd`), pushed as `78c13d3527717f0f56e54408dab5f45b6297deb4` (10 Dec 02:06:36, tree `0dba426eb804693e592fbf3ac4659fc572b0f3b5`, parent `b86e699a`). Verdict **OK TO PUBLISH**; merge waited for the four phone tables. QA's runs on the tip: merge-tree onto `b86e699a` gives `ecfb4f5e` (equal to the tip tree); `npm run green` 1332 pass / 0 fail, check:floor OK, check:diff 0; step-size 211 (+191 −20) of 219; plants-f3c-t3 21/21; kit smoke SMOKE PASS at 390 and 360; 25/25 smokes; handback-paths 0 hits. Not rerun: the art plant sets from ART2b4 onward (no `tools/art-bake/` or `src/` change; QA stopped ART2b4 for time) |
| Publish | gh-pages `f3c-t3/` published from `a3dc95e9` on the CEO's typed OK in QA's chat, "OK publish a3dc95e9 to gh-pages f3c-t3", 10 Dec 02:40:44 London. gh-pages commit `31ffbdf68fd6a7b8fa61450f69192280e2060558` (10 Dec 02:42:58, tree `d2fa8f2292c111e27e5563581e5019a37d411019`, parent `695a40a74bfd7e8326b2c422497cfe2c74c5eb81`, noreply author and committer): 150 files, all under `f3c-t3/`; `f3c-t2/` tree `83a07782` unchanged. The staging list sha256 is `40e04669800384fe225becb7d45c3f981d44abf16bffd53cd5e14e12a13e2be1` (150 files, 150/150 checked twice); the served `build.json` names `a3dc95e9`. QA's served-build check **PASS**: `docs/qa/step-f3c-t3-served-check.md` (sha256 `668a6ec5755b6141d2951a628899895b3b465f463a94d1205f520f8d3ddc6afc`, 18 lines), pushed as `28ef24da76fa4e6b9a6609aff0475298465424ae` (10 Dec 02:47:04). All 150 served files byte-equal the gh-pages blobs (one transient CDN mismatch on `fx.js` re-fetched clean three times); the served page loads at 390×844 with no errors |
| Merge first parent | `78c13d3527717f0f56e54408dab5f45b6297deb4` (QA's review doc on `b86e699a`). Product is identical on `b86e699a` and `78c13d35` |
| Merge | PR #145 (https://github.com/G-TileEngine/tileengine/pull/145, title `Step F3c-T3 faster redraw (r1, chatA)`), merge commit `a3dc95e99daafda25071936f8293d27b5343be12`, 10 Dec 02:13:34. Tree `91eb6f0ca3d9029d2dfeb985364f2e4c07a81744` (the tree QA expected). First parent `78c13d35`, second parent `7ea7b971` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Against the tip the only difference is the one docs path from main (QA's review doc); the src, tests and tools diff from the merge-base equals the diff from parent 1 to the merge. Green at the merge: 1332 pass / 0 fail, check:floor OK, smoke 0 failed, pins 5/5 unchanged |
| Post-merge docs | `69ed41393bd2c7dfa90d2f460e4452b1b9487a6c` (10 Dec 02:22:41, tree `45b3b353e527265e4af3e6c7c9f8bef9ec68a1c4`, parent `a3dc95e9`): QA's postmerge doc `docs/qa/step-f3c-t3-postmerge.md` (sha256 `e2fed3b68c15acecffc7d3c1c5a90ea32513e9a687e9e2c6ffd7e2274ffc8a24`, 11 lines), verdict **PASS** on `a3dc95e9`. verify-push `--floor 1332` PASS |
| Phone tables | QA's read, `docs/qa/step-f3c-t3-phone-tables.md` (sha256 `1a37cf5c45e72d85821f864277fea3d57de3d453c5bfbd380e017ecc28ccedee`, 67 lines, with QA's acceptance addendum), pushed as `d6bdfa13` (the tables, FAIL under the original wording) and `09ef679a` (the addendum version), both verify-push PASS at `--floor 1332` |
| Tests | 1326 + 3 (G2) + 3 (this step's `tests/tools/f3c-t3.test.ts`) = **1332 pass / 0 fail**. `tests/FLOOR` is **1332** (Ruling 9: G2 merged first, F3c-a had not, so 1329 + 3). PR #143 (F3c-a, +7) re-sums to **1339** (1332 + 7) when it goes in; the earlier note in README row 63 and the G2 record that said 1336 is superseded, because T3's +3 landed first |

## (b) Files

Counted: `git add -N . && git diff --numstat b86e699a -- . ':!handback/**' ':!package-lock.json'` from the code head (or the merge, whose product tree equals the code head). Caps are from the guide's Files table. Every file is at its trial count and at or under its cap.

| File | A/M | + / − | trial / cap | Landed |
|---|---|---|---|---|
| `tests/FLOOR` | M | 1 / 1 | 2 / 2 | yes. **2**, on cap (1329 → 1332 by Ruling 9; the one blob that differs from the Files table) |
| `tests/tools/f3c-t3.test.ts` | A | 57 / 0 | 57 / 57 | yes. **57**, on cap (verbatim from the kit) |
| `tools/f3c-trial/page.ts` | M | 28 / 17 | 45 / 47 | yes. **45**, under cap (one scratch per link, warm-up call, cold and warm tracking) |
| `tools/f3c-trial/rebuild.ts` | A | 92 / 0 | 92 / 94 | yes. **92**, under cap (`WARM_PX`, `kindsOf`, `warmRects`, `shadeInto`, `pixelBox`) |
| `tools/f3c-trial/table.ts` | M | 4 / 1 | 5 / 7 | yes. **5**, under cap (the `C rebuild: cold … warm …` line and the F3c-T3 head) |
| `tools/f3c-trial/world.ts` | M | 9 / 1 | 10 / 12 | yes. **10**, under cap (`casterOf` reads each asset's `k` and shapes once, in `kinds`) |
| **Total counted** | 6 paths (plus the hand-back files, not counted) | 191 / 20 | 211 / 219 | **211** |

Counted **211 of 219**. The hand-back's own stat is 191 insertions and 20 deletions, which is the counted 211. The tip adds paths under `handback/step-f3c-t3/r1/`; they are excluded from the 211.

## (c) Key code and git commands

`tools/f3c-trial/rebuild.ts` holds `WARM_PX` 8 (one 8 × 8 world-px rect per caster kind), `kindsOf` (the first object of each asset id; the demo has three: house-red, oak-400, oak-417), `warmRects` (that square centred on the caster's padded box, clipped to the map), `pixelBox` (the same floor and ceil numbers as `sun.ts` `box()`, without its mapped point list) and `shadeInto(casters, x0, y0, w, h, into, pitch)`, which gives exactly the bytes `shade()` gives, written at row pitch `pitch`: per shape it skips a pixel box that misses the rect; for a polygon it works out the edge crossings once per row (the same half-open rule as `inside()`); for an ellipse it works the y term out once per row; it keeps `shade()`'s per-pixel float expressions and max-alpha merge with integer typed-array writes. `page.ts` makes one `scratch = new ImageData(CHUNK_PX, CHUNK_PX)` (1 MiB) per link, writes each redraw into it at its own pitch and puts its top-left `w × h` with `putImageData`; `redraw` refuses a rect over it. C's `boot()` runs `warm()` once per caster kind after the nine chunks are built; the warm-up redraws pixels the chunks already hold and does not count in `layerBuilds` (C's stays 32). `chunkRebuildMs` stays the worst whole placement update of all ten (the gate figure); `coldMs` is the first placement's update and `warmMs` the worst of placements 2–10, and `table.ts` prints `C rebuild: cold <ms> ms (first placement), worst warm <ms> ms (the rest); chunkRebuildMs is the worst of all (F3c-T3)`. Law 13: the scratch is one buffer per link and its size is fixed by the chunk size, not by the map, the objects or the placements. Law 12: `WARM_PX`, `NO_MS`, `NO_POINT` and `CLEAR` are named in the HANDBACK Decisions.

From a worktree at the merge:

```
git diff --stat 78c13d3527717f0f56e54408dab5f45b6297deb4 a3dc95e99daafda25071936f8293d27b5343be12 -- . ':!handback/**'
# 6 files changed, 191 insertions(+), 20 deletions(-)
git add -N . && git diff --numstat b86e699ab9822ad783128b197ea2ccc4a5535f81 -- . ':!handback/**' ':!package-lock.json'
# 191 + 20 = 211 counted
```

The files in the appendix below are each changed code file in full at the merge (the shipped test and the four tools files; `tests/FLOOR` is the one line `1332`).

## (d) What went wrong, in order, and the fix

1. The go-line named `b5f6a6c5` as the base; the builder branched from `b86e699a` (main after G2). The two are code-equal on `tools/f3c-trial` and `src`, and the floor 1332 depends on G2 being in the base, so no rework. QA accepted the drift.
2. The first `f3c-t3/` publish dry-run was run from the code head `2c9559c3`, which is not on main, and the publish script refused ("source … is not on main"). The staging was rebuilt from the merge `a3dc95e9`, the same path as T2, and the dry-run then passed. Nothing was pushed by the failed dry-run.
3. QA's ART2b4 plant set ran about 40 minutes with no result and was stopped. The step does not touch `tools/art-bake/**`; the builder reported all of those sets caught.
4. The phone tables failed the original Ruling 10 on 2 of 10 runs, one cold and one warm, on different phones, each with a clean repeat (see below). EA and Chief Of Staff recommended acceptance under clearer wording, and the CEO accepted.

## (e) Do it right first time

- When a step's `tests/FLOOR` depends on which other steps have merged, state the re-sum in the paste (Ruling 9) and check it against the actual base. T3's was 1329 + 3 = 1332 because G2 was in the base and F3c-a was not.
- Build the phone page from the merge commit, never the code head, when the publish script is to be used: it requires the source commit on main and named in `build.json`.
- Quote one run per row in the phone tables and keep the cold and warm lines next to the worst rebuild; they are what shows whether a slow run was the first placement or a later one.
- Phone gates for a one-off over-limit run should be written so the repeat run counts (see Ruling 10, as amended), before the phones run, not after.

## Ruling 10, as amended (CEO, 10 Dec 2026)

The original Ruling 10 lives in the F3c-T2 guide (`docs/maker/steps/step-f3c-t2.md`, Ruling 10: "worst chunk rebuild ≤ 4 ms on both phones") and is restated in the F3c-T3 guide as Ruling 8 ("worst chunk rebuild (`chunkRebuildMs`, cold included) ≤ 4 ms on both phones"). The locked guides are left as they are (their sha256 values are quoted in the records and kit sums). **From this record on, the F3c phone rebuild gate reads:**

> Worst chunk rebuild ≤ 4 ms on each phone, judged over repeated runs. A single over-limit run passes only if that phone's repeat run is clean. No rebuild may ever exceed 8 ms (half a frame).

The CEO typed this in QA's chat on 10 Dec 2026 at 03:30 London (03:30:21): "Accept T3 under the new Ruling 10 wording and merge F3c-a". (QA's phone-tables addendum on main, `09ef679a`, records the same acceptance in its own words and dates it 03:23 London; the time above is the one verified in QA's transcript.) EA and Chief Of Staff had recommended accepting T3 and proposed the wording. The other limits are unchanged: C p95 ≤ 8.3 ms, dropped ≤ 1%, layerMB ≤ 8 MiB, no context loss, every row at least 600 frames with no cap flag.

QA's read of the ten runs under that wording is **PASS**:

| Phone | Over-limit run | Repeat runs | Verdict |
|---|---|---|---|
| Red Magic | plain run 2, 5.2 ms (cold, first placement) | plain 3 (1.2), plain 4 (1.2), capped 1 (2.8), capped 2 (2.6): all clean | pass |
| S21 Ultra | `?cap=60` run 1, 6.1 ms (warm placement) | `?cap=60` run 2 (0.8), plain 1 (1.1), plain 2 (1.1): all clean | pass |

No rebuild on either phone exceeded 8 ms (the worst was 6.1 ms). The other eight runs were at or under 2.8 ms. Against T2 (Red Magic 14.1, 11.5 and 6.1 ms) the worst rebuild fell roughly three to twelve times. Every other gate passed on all ten runs: C p95 at most 6.3 ms, dropped at most 2 of 599, layerMB 6.7 to 6.8, no context loss, at least 600 frames in every row. F3c-a (PR #143) is released from hold; it still needs `tests/FLOOR` re-summed to 1339, a green rerun and a fresh QA OK TO MERGE.

## QA non-blockers carried forward

1. **F4b: a split timer and a hitch counter.** QA's phone-tables read could not tell a hitch in the rebuild path apart from a pause outside it (GC or the scheduler): the two slow runs were one-offs on different phones at different points (one cold, one warm). F4b, when it puts placement into Test, adds a split timer (rebuild time apart from the rest of the frame) and a hitch counter (so an over-limit rebuild is recorded and shown, not just the worst). Their exact form is for the F4b guide.
2. **The box-path citations in `fixtures/demo.tileproj/catalogue/slice.json`.** Nine citation strings name paths that start at the box's workspace root (lines 457, 1362, 1958, 2519, 2526, 2640, 2652, 2664 and 2676 of that file). The published `f3c-t2/` and `f3c-t3/` pages carry a byte-identical copy of the file (sha256 `240a56c2…`), and so does main; publishing `f3c-t3/` added no new exposure, and the file holds no tokens. Cleaning them is a catalogue data change for the librarian's route (a revision bump), not part of this step; until then, do not copy those lines into docs.
3. Time-slicing a rebuild over frames stays out: it would only be proposed if a phone fails the amended gate in a later step.
4. The eight older plant sets that stop on an anchor that no longer appears once (ART1a, ART1c2, ART2 cleric neck, ART2 pack, ART2b2 folk, ART2b1 terrains, F1 look kit, ART2 robe family) stay known-stale and go to a later plant refresh. QA did not rerun the older art sets this round.
5. Earlier carries still open: Law 12 `crop4` naming miss (`page.ts` `g ?? {}`); the stored sprite `shadow` and `shadowInvalid` (F3c-a); the palette-closure exemption, the r6b graded-village check and C2 for units; placing oaks and the house in Test, and the old "pop" tree (F4b); Law 12 size-meta / `moreRow` `String()` fallbacks (F4b); D2 runtime `tileFor`; `s6c` should restore the checkpoint fixture after it runs; the `s8c-baseline-walk` flake; UX's Ruling 10 toast double-Undo (later polish; unrelated to the phone gate); later art (the old pre-ART2 tree as its own named object, a shared style module, the parked cel-shaded stone/tree style, the human-model week after RE); Rule 8 hits in p19 for whichever step next edits it.
6. HANDBACK nits, accepted as drift by QA (no edit required): L12 describes the tip as "this hand-back commit" instead of giving its sha; the base is `b86e699a` instead of the go-line's `b5f6a6c5`; the kit review's notes (EA's cover note says "integer typed-array math" where the guide keeps `shade()`'s float expressions with integer writes; the warm-up runs at C's `boot()`, not "when the link is created"; `shadeInto` allocates one small `Float64Array` per polygon shape per redraw, transient and not a cache; the scratch `ImageData` is allocated for every variant, 1 MiB, not counted in layerMB). The shipped comments say Ruling 1, 2 and 3 for the warm-up, scratch and kinds map where the guide's numbers are 2, 3 and 4; the blobs match, so they were not edited.
7. Attribution: Chief Of Staff's read-only verify (on the code head), the merge, the staging and the publish are Chief Of Staff's; the EA's trial and kit smoke stay the EA's; QA's kit review, hand-back review, postmerge PASS, served-build check and phone-tables read are QA's runs; the phone runs are the CEO's.

## (f) Rebuild check

From a worktree at `a3dc95e9` (or at any later main whose `src/`, `tests/` and `tools/` match it):

```
npm ci && npm run green
# 1332 pass / 0 fail
# check:floor OK (pass 1332, floor 1332)
# check:diff findings: 0
npx tsc -p tools/tsconfig.json --noEmit
# only the 3 base errors: effect-designer/page.ts L101; maker/home.ts L194 x2
python3 handoff/steps/tests/step-f3c-t3/plants-f3c-t3.py
# 21/21 caught, and every earlier set as the guide lists
python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py b86e699ab9822ad783128b197ea2ccc4a5535f81
# rule-8 findings: 0
python3 handoff/steps/tests/step-f3c-t3/handback-paths.py handback/step-f3c-t3
# handback paths: 0 hits
node handoff/steps/tests/step-f3c-t3/smoke.mjs . <port> <shot dir>
# 20 ok lines, SMOKE PASS
# 25 smokes solo at 390 and 360 with the guide's ok counts
git add -N . && git diff --numstat b86e699ab9822ad783128b197ea2ccc4a5535f81 -- . ':!handback/**' ':!package-lock.json'
# 191 + 20 = 211 counted
```

The phone page (not part of green) is rebuilt with `node tools/f3c-trial/build.ts <empty-or-new out folder>` on a clean worktree whose HEAD is `a3dc95e9`. `build.json` must name that commit. The published `f3c-t3/` is that build.

## Blob check

Each file must have exactly this git blob id at `a3dc95e9`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tests/FLOOR` | `85ce1508b00ada074b377cbf3091dac05a2bfc7e` | 1 (1332) |
| `tests/tools/f3c-t3.test.ts` | `c6812a45c9ce228c88d7a7d3a0aa0b2bd704282f` | 57 (sha256 `6192c5b6…`, verbatim from the kit) |
| `tools/f3c-trial/page.ts` | `0db7f5d15e21ce3bc12f19b1210e62717ecf2035` | 143 |
| `tools/f3c-trial/rebuild.ts` | `865e0b8da7bf392040afb2cf32d32d8aaf489eec` | 92 |
| `tools/f3c-trial/table.ts` | `5a6a3c22e091d66beee658aa17899953ef805b68` | 39 |
| `tools/f3c-trial/world.ts` | `6f635937a02f3d1fec2b477d825b2cefb3aee299` | 54 |
| `tools/f3c-trial/sun.ts` | `048a4eaea1cf5c3f370fdeb7a7a2c27d8bb217f4` | 92 (unchanged) |
| `tools/f3c-trial/build.ts` | `0fe081f8b9a499118fa0ef42f4784ec7c30b1982` | 39 (unchanged) |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |

## Appendix: full code as merged (step F3c-T3, PR #145)

### `tests/tools/f3c-t3.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { kindsOf, redraw, shadeInto, WARM_PX, warmRects, type Plate } from "../../tools/f3c-trial/rebuild.ts";
import { A32, boxOf, dirtyRects, meets, shade, type Caster, type Rect } from "../../tools/f3c-trial/sun.ts";
import { table, type Mem } from "../../tools/f3c-trial/table.ts";
import { footAt } from "../../src/runtime/render/frames.ts";
import { PLACE, SIZE, TILE, trialWorld } from "../../tools/f3c-trial/world.ts";
const ROOT = join(import.meta.dirname, "../.."), read = (p: string): unknown => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const PROJECT = read("data/templates/demo.tileproj/project.json") as { project: { assets: Record<string, unknown> } }, MANIFEST = read("tools/art-bake/pack-manifest.json");
const png = (b: Buffer): { w: number; h: number } => ({ w: b.readUInt32BE(16), h: b.readUInt32BE(20) });
const SIZES = Object.fromEntries(Object.keys(PROJECT.project.assets).map((id) => [id, png(readFileSync(join(ROOT, `data/templates/demo.tileproj/assets/${id}.png`)))]));
const t = trialWorld(PROJECT, MANIFEST, SIZES), MAP = SIZE * TILE, CH = 16 * TILE, JUNK = 0xab;
const plate = (): Plate => ({ width: CH, height: CH, data: new Uint8ClampedArray(CH * CH * 4).fill(JUNK) });
/** The rect (x0, y0, w, h) through shadeInto at the scratch pitch, against T2's shade() of the same rect: true when every byte of the rect matches. */
function same(casters: readonly Caster[], x0: number, y0: number, w: number, h: number, into: Plate): boolean {
  const ref = shade(casters, x0, y0, w, h);
  shadeInto(casters, x0, y0, w, h, into.data, into.width);
  return Array.from({ length: h }, (_, y) => Buffer.from(into.data.subarray(y * into.width * 4, (y * into.width + w) * 4)).equals(Buffer.from(ref.data.subarray(y * w * 4, (y + 1) * w * 4)))).every(Boolean);
}
test("the tighter shade loop is bit-identical to T2's shade() on the trial frames: all nine chunks, the ten placements' dirty rects in order, the units' contact dots and both shape kinds, through one reused scratch (F3c-T3 Ruling 3)", () => {
  const into = plate(), objects = [...t.world.objects], checks: boolean[] = [];
  for (let i = 0; i < 9; i += 1) checks.push(same(objects.map(t.casterOf), (i % 3) * CH, Math.floor(i / 3) * CH, Math.min(CH, MAP - (i % 3) * CH), Math.min(CH, MAP - Math.floor(i / 3) * CH), into));
  for (const [c, r] of PLACE) {
    const obj = { assetId: t.ids["oak-400-32"] ?? "", at: { c, r } };
    objects.push(obj);
    for (const [cx, cy, dx, dy, dw, dh] of dirtyRects(boxOf(t.casterOf(obj)), MAP, CH)) checks.push(same(objects.map(t.casterOf), cx * CH + dx, cy * CH + dy, dw, dh, into));
  }
  for (const u of t.unitsAt(1234, true)) checks.push(same([t.contactOf(u)], Math.round(t.contactOf(u).x) - TILE, Math.round(t.contactOf(u).y) - TILE, 2 * TILE, 2 * TILE, into));
  const mixed: Caster[] = [{ x: 44, y: 33, k: 1, a32: A32.contact, shapes: [["p", [[-6, -6], [6, -6], [6, 6]]]] }, { x: 40.5, y: 30.25, k: 1.5, a32: A32.cast, shapes: [["e", 0, -0.3, 7, 2.4], ["p", [[0, 0], [9, -3], [12, 5], [2, 7]]]] }];
  checks.push(same(mixed, 20, 15, 48, 36, into), same(mixed, 20, 15, 48, 36, { width: 48, height: 36, data: new Uint8ClampedArray(48 * 36 * 4) }), same(mixed, 200, 200, 8, 8, into));
  /** Pixel centres exactly on an ellipse edge and polygon corners exactly on a row centre: the boundary rules must match shade() too. */
  const edge: Caster[] = [{ x: 0, y: 0, k: 1, a32: A32.cast, shapes: [["e", 2.5, 2.5, 2, 2], ["p", [[6, 0.5], [10, 0.5], [10, 4.5], [6, 4.5]]]] }];
  checks.push(same(edge, 0, 0, 12, 6, into));
  assert.deepEqual([checks.length, checks.every(Boolean)], [9 + PLACE.length + 10 + 4, true]);
});
test("one scratch per link: redraw reuses the same plate and hands its top-left w × h to the chunk; a rect over the plate is refused; the warm-up redraws one WARM_PX square per caster kind inside the map (F3c-T3 Rulings 1 and 2)", () => {
  const into = plate(), puts: [Plate, number, number][] = [], casters = t.world.objects.map(t.casterOf), r: Rect = [700, 40, 760, 90];
  redraw(casters.filter((c) => meets(c, r)), r, into, (img, w, h) => puts.push([img, w, h]));
  redraw(casters, [0, 0, CH, CH], into, (img, w, h) => puts.push([img, w, h]));
  assert.deepEqual([puts.length, puts[0]?.[0] === into && puts[1]?.[0] === into, puts.map((p) => [p[1], p[2]]), into.data.length], [2, true, [[60, 50], [CH, CH]], 512 * 512 * 4]);
  assert.throws(() => redraw(casters, [0, 0, CH + 1, 8], into, () => undefined), /513 x 8 redraw is over the 512 x 512 scratch/);
  const rows = (MANIFEST as { assets: { file: string; k?: number; shadow?: unknown }[] }).assets, foot = footAt(5, 7, TILE, TILE);
  for (const name of ["house-red-32", "oak-400-32", "oak-417-32"]) {
    const row = rows.find((a) => a.file.endsWith(`/${name}.png`)), c = t.casterOf({ assetId: t.ids[name] ?? "", at: { c: 5, r: 7 } });
    assert.deepEqual([c.x, c.y, c.k, c.shapes, c.a32], [foot.x, foot.y, row?.k ?? 1, row?.shadow, A32.cast], name);
  }
  const kinds = kindsOf(t.world.objects), rects = warmRects(kinds.map(t.casterOf), MAP);
  assert.deepEqual([WARM_PX, kinds.map((o) => o.assetId).sort(), rects.length], [8, [t.ids["house-red-32"], t.ids["oak-400-32"], t.ids["oak-417-32"]].sort(), 3]);
  assert.ok(rects.every((q, i) => q[2] - q[0] === WARM_PX && q[3] - q[1] === WARM_PX && q[0] >= 0 && q[3] <= MAP && meets(t.casterOf(kinds[i] ?? { assetId: "", at: { c: 0, r: 0 } }), q)));
});
test("the table reports C's cold (first) rebuild apart from its worst warm rebuild and keeps the chunkRebuildMs column as the worst of all (F3c-T3 Ruling 4)", () => {
  const rows = [{ variant: "0", cond: "still", ms: [1], gaps: [16, 16], capped: false }], base: Mem = { variant: "0", mb: 1, layerMb: 0, builds: 2, layerBuilds: 0, heapMb: null, firstMs: 5, chunkMs: null, lost: false };
  const text = table("F3c-T3 · test", rows, [base, { ...base, variant: "C", layerMb: 6.8, chunkMs: 3.2, coldMs: 3.2, warmMs: 0.4 }]).split("\n");
  assert.deepEqual(text.slice(5, 8), ["0 1.0 0.0 2 0 n/a 5.0 - no", "C 1.0 6.8 2 0 n/a 5.0 3.2 no", "C rebuild: cold 3.2 ms (first placement), worst warm 0.4 ms (the rest); chunkRebuildMs is the worst of all (F3c-T3)"]);
});
```

### `tools/f3c-trial/page.ts` (edited)

```ts
import project from "../../data/templates/demo.tileproj/project.json" with { type: "json" };
import manifest from "../art-bake/pack-manifest.json" with { type: "json" };
import { createClock } from "../../src/core/clock/index.ts";
import { createDriver, type Driver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
import { fitView, type Band, type DrawOp, type Fit, type Overlay } from "../../src/runtime/render/index.ts";
import { createSceneLink, type SceneObject, type SceneUnit } from "../../src/runtime/scene/world-scene.ts";
import { floorS } from "../play-stage/camera-touch.ts";
import { kindsOf, redraw, warmRects } from "./rebuild.ts";
import { boxOf, dirtyRects, screen, shade, SHAFT, shafts, sky, type Rect, type Rgba } from "./sun.ts";
import { CAP_MS, CONDS, ends, FLOOR, panK, table, variantsOf, type Mem, type Row } from "./table.ts";
import { CROP, PLACE, SIZE, TILE, trialWorld, type Size } from "./world.ts";
/** F3c-T3 phone trial (plan § (i), T2 plus the faster redraw): variants 0 and C (?variants=0AC adds A), each through still, pan and place, then the table. ?sky=world|screen, ?order=over|under, ?cap=60, ?soak=<s> (C's still run), ?shot=screen|world|crop&pan=0|1 (one frozen C view for the shots), ?fast=1 (a tenth of each time and no frame floor, smokes only). */
const q = new URLSearchParams(location.search), SKY = (q.get("sky") ?? q.get("shot")) === "world" ? "world" : "screen", UNDER = q.get("order") === "under", SCALE = q.get("fast") === "1" ? 0.1 : 1;
const SHOT = q.get("shot"), PAN = Number(q.get("pan") ?? 0) * TILE, SOAK = Number(q.get("soak") ?? 0) * 1000, CHUNK_PX = 16 * TILE, EVERY = 300;
const MS: Readonly<Record<string, number>> = { still: 10_000, pan: 6_000, place: 5_000 }, MIN_FRAMES = SCALE === 1 ? FLOOR : 0, NO_MS = 0;
const board = document.getElementById("board") as HTMLCanvasElement, read = document.getElementById("read") as HTMLElement, copy = document.getElementById("copy") as HTMLButtonElement;
const pics = new Map<string, ImageBitmap>(), layers = new Map<string, OffscreenCanvas>();
for (const id of Object.keys(project.project.assets)) pics.set(id, await createImageBitmap(await (await fetch(new URL(`../../data/templates/demo.tileproj/assets/${id}.png`, import.meta.url))).blob()));
const sizes: Record<string, Size> = Object.fromEntries([...pics].map(([id, b]) => [id, { w: b.width, h: b.height }]));
const trial = trialWorld(project, manifest, sizes), link = createSceneLink(), clock = createClock();
const plan = SHOT !== null ? [["C", "still"] as const] : variantsOf(q.get("variants")).flatMap((v) => CONDS.map((c) => [v, c] as const));
const rows: Row[] = [], mems: Mem[] = [], fresh = () => ({ t0: performance.now(), bootAt: performance.now(), firstMs: 0, placed: 0, layerBuilds: 0, prevTs: -1, chunkMs: null as number | null, coldMs: null as number | null, warmMs: null as number | null, heap: null as number | null, objects: [...trial.world.objects] as SceneObject[] });
const ms: number[] = [], gaps: number[] = [];
let at = 0, done = false, driver: Driver | undefined, run = fresh(), cam = { x: 0, y: 0, s: 1, padX: 0, padY: 0 };
const put = (id: string, img: Rgba): void => {
  const old = layers.get(id), c = old !== undefined && old.width === img.w && old.height === img.h ? old : new OffscreenCanvas(img.w, img.h);
  c.getContext("2d")?.putImageData(new ImageData(img.data, img.w, img.h), 0, 0);
  layers.set(id, c);
  run.layerBuilds += 1;
};
const lay = (band: Exclude<Band, "base">, id: string, x: number, y: number, op: DrawOp): Overlay => ({ band, sheet: { id, columns: 1, fw: layers.get(id)?.width ?? 1, fh: layers.get(id)?.height ?? 1 }, x, y, op });
const statics = (): ReturnType<typeof trial.casterOf>[] => run.objects.map(trial.casterOf);
const chunks = Array.from({ length: Math.ceil(SIZE / 16) ** 2 }, (_, i) => [i % Math.ceil(SIZE / 16), Math.floor(i / Math.ceil(SIZE / 16))] as const);
/** World-px starts of the shaft tiles that cover [a, a + n): the shaft pattern repeats every SHAFT.period px in x and y, so C draws one cached period tile, not a map-sized layer. */
const span = (a: number, n: number): number[] => Array.from({ length: Math.floor((a + n) / SHAFT.period) - Math.floor(a / SHAFT.period) + 1 }, (_, i) => (Math.floor(a / SHAFT.period) + i) * SHAFT.period);
const buildChunk = (cx: number, cy: number): void => {
  const x0 = cx * CHUNK_PX, y0 = cy * CHUNK_PX, w = Math.min(CHUNK_PX, SIZE * TILE - x0), h = Math.min(CHUNK_PX, SIZE * TILE - y0);
  put(`c:s:${cx},${cy}`, shade(statics(), x0, y0, w, h));
};
/** The one scratch image of this page's link (Ruling 2, Law 13): one chunk square, 512 × 512 × 4 bytes = 1 MiB, reused by every redraw; never one per chunk. */
const scratch = new ImageData(CHUNK_PX, CHUNK_PX);
/** C's redraw of world rect r: every chunk it touches gets a fresh shade of just that part through the scratch, put at (dx, dy) on the existing chunk canvas. Placements count as layer builds; the warm-up does not. */
const redo = (r: Rect, counted: boolean): void => {
  const casters = statics();
  for (const [cx, cy, dx, dy, dw, dh] of dirtyRects(r, SIZE * TILE, CHUNK_PX)) {
    const ctx = layers.get(`c:s:${cx},${cy}`)?.getContext("2d");
    if (ctx === null || ctx === undefined) continue;
    redraw(casters, [cx * CHUNK_PX + dx, cy * CHUNK_PX + dy, cx * CHUNK_PX + dx + dw, cy * CHUNK_PX + dy + dh], scratch, (img, w, h) => ctx.putImageData(img, dx, dy, 0, 0, w, h));
    run.layerBuilds += counted ? 1 : 0;
  }
};
const touch = (obj: SceneObject): void => redo(boxOf(trial.casterOf(obj)), true);
/** The warm-up (Ruling 1): one WARM_PX redraw per caster kind, after the chunks are built and before the first measured placement. It redraws pixels the chunks already hold, so the picture does not change. */
const warm = (): void => {
  for (const r of warmRects(kindsOf(run.objects).map(trial.casterOf), SIZE * TILE)) redo(r, false);
};
/** The host sizes the backing store: CSS size × devicePixelRatio, rounded (the env has no ResizeObserver, so the driver's fit is this fit); the scale is play-stage's floorS (a tile at least 44 CSS px). */
function fitNow(): Fit {
  const w = Math.round(board.clientWidth * devicePixelRatio), h = Math.round(board.clientHeight * devicePixelRatio);
  if (board.width !== w || board.height !== h) {
    Object.assign(board, { width: w, height: h });
  }
  return fitView(w, h, floorS(devicePixelRatio, { w: TILE, h: TILE }), TILE, TILE);
}
/** Variant 0 has no layers. A rebuilds the view-sized layers on every drawn frame; C builds the shade chunk layers on map change, the shaft period tile once, and the screen layers on fit change. Unit contact shadows are stamped per frame in A and C. */
function ours(variant: string, x: number, y: number, fit: Fit, units: readonly SceneUnit[]): Overlay[] {
  if (variant === "0") return [];
  const band = UNDER ? "fxGround" : "wash", v = variant === "A" ? "a" : "c", world = SKY === "world", a = variant === "A";
  for (const [id, img] of a ? ([["a:s", () => shade(statics(), x, y, fit.artW, fit.artH)], ["a:h", () => shafts(x, y, fit.artW, fit.artH)]] as const) : []) put(id, img());
  for (const id of a || layers.get("c:v")?.width !== fit.artW || layers.get("c:v")?.height !== fit.artH ? [`${v}:v`] : []) put(id, screen(fit.artW, fit.artH));
  for (const id of a || layers.get("c:k") === undefined ? [`${v}:k`] : []) put(id, sky(world && !a ? SIZE * TILE : fit.artW, TILE, world && a ? x : 0, 0));
  const base = a ? [lay(band, "a:s", x, y, "multiply"), lay("wash", "a:h", x, y, "add")] : [...chunks.map(([cx, cy]) => lay(band, `c:s:${cx},${cy}`, cx * CHUNK_PX, cy * CHUNK_PX, "multiply")), ...span(x, fit.artW).flatMap((tx) => span(y, fit.artH).map((ty) => lay("wash", "c:h", tx, ty, "add")))];
  const dots = units.map((u) => lay("fxGround", `dot:${u.sprite}`, Math.round(trial.contactOf(u).x) - TILE / 2, Math.round(trial.contactOf(u).y) - TILE / 4, "multiply"));
  return [...base, ...dots, lay("wash", `${v}:v`, x, y, "multiply"), lay("wash", `${v}:k`, world && !a ? 0 : x, world ? 0 : y, "normal")];
}
const view = (): ReturnType<Parameters<typeof createDriver>[0]["view"]> => {
  const [variant, cond] = plan[at] ?? ["C", "still"], el = performance.now() - run.t0, fit = fitNow(), maxX = Math.max(0, SIZE * TILE - fit.artW), maxY = Math.max(0, SIZE * TILE - fit.artH);
  const k = panK(el, (MS["pan"] ?? 1) * SCALE), still = Math.min(maxX, Math.max(0, CROP.oak[0] * TILE - Math.floor(fit.artW / 2))) + PAN;
  const x = cond === "pan" ? Math.round(maxX * k) : still, y = cond === "pan" ? Math.round(maxY * k) : 0;
  for (; cond === "place" && run.placed < PLACE.length && el >= run.placed * EVERY * SCALE; run.placed += 1) {
    const [c, r] = PLACE[run.placed] ?? [0, 0], start = performance.now(), obj = { assetId: trial.ids["oak-400-32"] ?? "", at: { c, r } };
    run.objects = [...run.objects, obj];
    for (const placed of variant === "C" ? [obj] : []) touch(placed);
    const took = performance.now() - start;
    run.chunkMs = variant === "C" ? Math.max(run.chunkMs ?? NO_MS, took) : null;
    run.coldMs = variant === "C" && run.placed === 0 ? took : run.coldMs;
    run.warmMs = variant === "C" && run.placed > 0 ? Math.max(run.warmMs ?? NO_MS, took) : run.warmMs;
  }
  const units = trial.unitsAt(clock.now(), cond === "still"), scene = link.scene({ ...trial.world, objects: run.objects, units }, { tMs: clock.now(), stepMs: clock.stepMs });
  cam = { x, y, s: fit.s, padX: fit.padX, padY: fit.padY };
  return { scene: { ...scene, overlays: [...scene.overlays, ...ours(variant, x, y, fit, units)] }, x, y, s: fit.s };
};
const load = (id: string): Promise<object> => (pics.get(id) ?? layers.get(id)) === undefined ? Promise.reject(new Error(`f3c-trial: no picture ${id}`)) : Promise.resolve(pics.get(id) ?? layers.get(id) ?? {});
function boot(): void {
  driver?.dispose();
  layers.clear();
  run = fresh();
  const variant = plan[at]?.[0] ?? "C";
  for (const u of variant === "0" ? [] : trial.unitsAt(0, false)) put(`dot:${u.sprite}`, shade([{ ...trial.contactOf(u), x: TILE / 2, y: TILE / 4 }], 0, 0, TILE, TILE / 2));
  for (const [cx, cy] of variant === "C" ? chunks : []) buildChunk(cx, cy);
  for (const go of variant === "C" ? [warm] : []) go();
  for (const id of variant === "C" ? ["c:h"] : []) put(id, shafts(0, 0, SHAFT.period, SHAFT.period));
  driver = createDriver({ env, canvas: board as unknown as HostCanvas, clock, clear: "#0d1220", load, view, ...(q.get("cap") === "60" ? { capFps: 60 } : {}) });
  driver.start();
}
function advance(): void {
  const [variant, cond] = plan[at] ?? ["C", "still"], soak = variant === "C" && cond === "still" && SOAK > 0, el = performance.now() - run.t0, used = (performance as unknown as { memory?: { usedJSHeapSize?: number } }).memory?.usedJSHeapSize;
  run.heap = typeof used === "number" ? used / 1_048_576 : run.heap;
  read.textContent = `F3c-T3 trial: variant ${variant}, ${cond}, ${Math.floor(el / 1000)} s, ${ms.length} frames (${at + 1} of ${plan.length})`;
  const state = soak ? (el >= SOAK ? "done" : "run") : ends(el, ms.length, (MS[cond] ?? 0) * SCALE, cond !== "place" || run.placed >= PLACE.length, MIN_FRAMES, CAP_MS * SCALE);
  if (SHOT !== null || done || state === "run" || driver === undefined) return;
  rows.push({ variant, cond, ms: ms.splice(0), gaps: gaps.splice(0), capped: state === "capped" });
  Object.assign(run, { prevTs: -1, t0: performance.now() });
  at += 1;
  if (plan[at]?.[0] === variant) return;
  mems.push({ variant, mb: driver.backend.stats.bytes / 1_048_576, layerMb: [...layers.values()].reduce((sum, c) => sum + c.width * c.height * 4, 0) / 1_048_576, builds: driver.backend.stats.builds, layerBuilds: run.layerBuilds, heapMb: run.heap, firstMs: run.firstMs, chunkMs: run.chunkMs, coldMs: run.coldMs, warmMs: run.warmMs, lost: driver.backend.stats.lost });
  if (at < plan.length) return boot();
  driver.dispose();
  done = true;
  read.textContent = table(`F3c-T3 · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, "$1")} · dpr ${devicePixelRatio} · ${board.width}x${board.height} · s ${cam.s} · cap ${q.get("cap") === "60" ? "60" : "off"} · sky ${SKY} · order ${UNDER ? "under" : "over"}${SOAK > 0 ? ` · soak ${SOAK / 1000} s` : ""}`, rows, mems);
  copy.hidden = false;
}
/** Drawn-frame ms is the time spent in a rAF callback that drew (view() builds included); gaps are every rAF interval. */
function tick(cb: (ts: number) => void, ts: number): void {
  const before = driver?.stats.draws ?? 0, start = performance.now();
  cb(ts);
  const drew = (driver?.stats.draws ?? 0) > before, end = performance.now();
  ms.push(...(drew ? [end - start] : []));
  gaps.push(...(run.prevTs >= 0 ? [ts - run.prevTs] : []));
  Object.assign(run, { prevTs: ts, firstMs: drew && run.firstMs === 0 ? end - run.bootAt : run.firstMs });
  advance();
}
const env = { requestAnimationFrame: (cb: (ts: number) => void): number => window.requestAnimationFrame((ts) => tick(cb, ts)), cancelAnimationFrame: (id: number): void => window.cancelAnimationFrame(id), document, OffscreenCanvas, get devicePixelRatio() { return devicePixelRatio; } } as unknown as HostEnv;
copy.addEventListener("click", () => void navigator.clipboard.writeText(read.textContent));
/** For the smokes: the camera, the result and a 4× nearest-neighbour crop of the board in device px. */
const crop4 = (x: number, y: number, w: number, h: number): string => {
  const out = Object.assign(document.createElement("canvas"), { width: w * 4, height: h * 4 }), g = out.getContext("2d");
  Object.assign(g ?? {}, { imageSmoothingEnabled: false });
  g?.drawImage(board, x, y, w, h, 0, 0, w * 4, h * 4);
  return out.toDataURL("image/png");
};
Object.assign(window, { trial: () => ({ cam, done, table: done ? read.textContent : "" }), crop4 });
boot();
```

### `tools/f3c-trial/rebuild.ts` (new)

```ts
/** F3c-T3 rebuild path (plan § (i) C, CEO "faster redraw" 9 Dec 2026): the placement redraw writes into one reused scratch image and runs a tighter shade loop that is bit-identical to `shade()` in sun.ts. Trial code. */
import type { SceneObject } from "../../src/runtime/scene/world-scene.ts";
import { alpha8, boxOf, INK, type Caster, type Rect, type Shape } from "./sun.ts";
/** The warm-up rect side in world px: one tiny redraw per caster kind before the first measured or real rebuild, so the shade path is compiled hot (Ruling 1). */
export const WARM_PX = 8;
/** An empty pixel's alpha, and the index guard for a polygon point. */
const CLEAR = 0;
const NO_POINT = [0, 0] as const;
/** The scratch image the page reuses for every redraw: one per link, at most one chunk square (Ruling 2, the Law 13 bound). */
export type Plate = { readonly width: number; readonly height: number; readonly data: Uint8ClampedArray };
/** The first object of each asset id, in order: the caster kinds the warm-up redraws once. */
export const kindsOf = (objects: readonly SceneObject[]): SceneObject[] => objects.filter((o, i) => objects.findIndex((p) => p.assetId === o.assetId) === i);
/** One WARM_PX square per caster, centred on its padded box and clipped to the map (mapPx square). */
export function warmRects(casters: readonly Caster[], mapPx: number): Rect[] {
  return casters.map((c) => {
    const [x0, y0, x1, y1] = boxOf(c);
    const x = Math.max(0, Math.min(mapPx - WARM_PX, Math.floor((x0 + x1 - WARM_PX) / 2)));
    const y = Math.max(0, Math.min(mapPx - WARM_PX, Math.floor((y0 + y1 - WARM_PX) / 2)));
    return [x, y, x + WARM_PX, y + WARM_PX] as const;
  });
}
/** A shape's world-px box, the same numbers as sun.ts's box() (floor of the least, ceil of the greatest c + p × k) without box()'s mapped point list and spreads, so the per-rebuild sweep over every caster stays light (an ellipse builds only its two corners). */
function pixelBox(c: Caster, s: Shape): Rect {
  const pts = s[0] === "e" ? 2 : s[1].length;
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (let i = 0; i < pts; i += 1) {
    const p = s[0] === "e" ? [s[1] + (i === 0 ? -s[3] : s[3]), s[2] + (i === 0 ? -s[4] : s[4])] : s[1][i] ?? NO_POINT;
    const x = c.x + (p[0] ?? CLEAR) * c.k;
    const y = c.y + (p[1] ?? CLEAR) * c.k;
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  return [Math.floor(x0), Math.floor(y0), Math.ceil(x1), Math.ceil(y1)];
}
/** shade() into `into` (row pitch `pitch` px) for the world rect (x0, y0, w, h): the same pixels, byte for byte. Each shape's pixel box is computed once and a shape whose box misses the rect is skipped; a polygon's edge crossings are found once per row. */
export function shadeInto(casters: readonly Caster[], x0: number, y0: number, w: number, h: number, into: Uint8ClampedArray, pitch: number): void {
  for (let y = 0; y < h; y += 1) {
    into.fill(CLEAR, y * pitch * 4, (y * pitch + w) * 4);
  }
  for (const c of casters) {
    const a = alpha8(c.a32);
    for (const s of c.shapes) {
      const [bx0, by0, bx1, by1] = pixelBox(c, s);
      const xa = Math.max(bx0, x0);
      const ya = Math.max(by0, y0);
      const xb = Math.min(bx1, x0 + w);
      const yb = Math.min(by1, y0 + h);
      if (xb <= xa || yb <= ya) continue;
      const cross = new Float64Array(s[0] === "p" ? s[1].length : 0);
      for (let y = ya; y < yb; y += 1) {
        const ly = (y + 0.5 - c.y) / c.k;
        const ey = s[0] === "e" ? ((ly - s[2]) / s[4]) ** 2 : 0;
        let n = 0;
        for (let e = 0; s[0] === "p" && e < s[1].length; e += 1) {
          const [xi, yi] = s[1][e] ?? NO_POINT;
          const [xj, yj] = s[1][e === 0 ? s[1].length - 1 : e - 1] ?? NO_POINT;
          if ((yi > ly) === (yj > ly)) continue;
          cross[n] = ((xj - xi) * (ly - yi)) / (yj - yi) + xi;
          n += 1;
        }
        const row = (y - y0) * pitch - x0;
        for (let x = xa; x < xb; x += 1) {
          const lx = (x + 0.5 - c.x) / c.k;
          let odd = false;
          for (let m = 0; m < n; m += 1) odd = lx < (cross[m] ?? CLEAR) ? !odd : odd;
          const hit = s[0] === "e" ? ((lx - s[1]) / s[3]) ** 2 + ey <= 1 : odd;
          const i = (row + x) * 4;
          if (!hit || (into[i + 3] ?? CLEAR) >= a) continue;
          into[i] = INK.shade[0];
          into[i + 1] = INK.shade[1];
          into[i + 2] = INK.shade[2];
          into[i + 3] = a;
        }
      }
    }
  }
}
/** Redraw the world rect r of one chunk through the scratch plate: shadeInto at the plate's pitch, then `put` hands the plate's top-left (w × h) to the chunk canvas. A rect larger than the plate is refused, never drawn. */
export function redraw<P extends Plate>(casters: readonly Caster[], r: Rect, plate: P, put: (img: P, w: number, h: number) => void): void {
  const w = r[2] - r[0];
  const h = r[3] - r[1];
  if (w > plate.width || h > plate.height) {
    throw new Error(`f3c-trial: a ${w} x ${h} redraw is over the ${plate.width} x ${plate.height} scratch`);
  }
  shadeInto(casters, r[0], r[1], w, h, plate.data, plate.width);
  put(plate, w, h);
}
```

### `tools/f3c-trial/table.ts` (edited)

```ts
/** F3c-T result table (plan § (i) metrics): drawn-frame ms percentiles, dropped frames against the measured panel interval and at 60 Hz, memory and build counters. Plain text the CEO pastes. */
export type Stats = { readonly n: number; readonly p50: number; readonly p95: number; readonly p99: number; readonly max: number };
/** A frame counts as dropped when its gap is over 1.5 measured panel intervals (`panel`), and dropped@60Hz is a gap over 25 ms, for ?cap=60 runs. */
export const DROP = { panel: 1.5, hz60: 25 } as const;
export const VARIANTS = ["0", "A", "C"] as const, CONDS = ["still", "pan", "place"] as const;
/** The variants to run: 0 and C unless ?variants= names others (any of 0, A, C; run in that order). */
export const variantsOf = (param: string | null): string[] => VARIANTS.filter((v) => (param ?? "0C").includes(v));
/** A condition runs until it has FLOOR drawn frames and its minimum time (and, for place, all ten placements), or until CAP_MS. */
export const FLOOR = 600, CAP_MS = 30_000;
export function ends(elMs: number, frames: number, minMs: number, ready: boolean, floor: number, capMs: number): "run" | "done" | "capped" {
  if (elMs >= capMs) return "capped";
  return elMs >= minMs && frames >= floor && ready ? "done" : "run";
}
/** Pan position 0..1 at elMs: a ping-pong across the map, one way every panMs, so the camera keeps moving for the whole condition. */
export const panK = (elMs: number, panMs: number): number => ((elMs / panMs) % 2 <= 1 ? (elMs / panMs) % 2 : 2 - ((elMs / panMs) % 2));
/** The measured panel interval: the median rAF gap of the 0 still row (the first row when 0 was not run). */
export const panelMs = (rows: readonly Row[]): number => stats((rows.find((r) => r.variant === "0" && r.cond === "still") ?? rows[0])?.gaps ?? []).p50;
export type Row = { readonly variant: string; readonly cond: string; readonly ms: readonly number[]; readonly gaps: readonly number[]; readonly capped: boolean };
export type Mem = { readonly variant: string; readonly mb: number; readonly layerMb: number; readonly builds: number; readonly layerBuilds: number; readonly heapMb: number | null; readonly firstMs: number; readonly chunkMs: number | null; readonly coldMs?: number | null; readonly warmMs?: number | null; readonly lost: boolean };
export function stats(ms: readonly number[]): Stats {
  const s = [...ms].sort((a, b) => a - b), at = (q: number): number => s[Math.min(s.length - 1, Math.floor(s.length * q))] ?? 0;
  return { n: s.length, p50: at(0.5), p95: at(0.95), p99: at(0.99), max: s[s.length - 1] ?? 0 };
}
export const dropped = (gaps: readonly number[], over: number): number => gaps.filter((g) => g > over).length;
const f1 = (v: number): string => v.toFixed(1);
export function table(head: string, rows: readonly Row[], mems: readonly Mem[]): string {
  const panel = panelMs(rows), lines = [head, `panel ${f1(panel)} ms (${panel > 0 ? Math.round(1000 / panel) : 0} Hz), the median rAF gap of 0 still; dropped = a gap over ${DROP.panel} x panel`, "variant cond  frames p50 p95 p99 max | dropped@panel dropped@60Hz of gaps flag"];
  for (const r of rows) {
    const s = stats(r.ms);
    lines.push(`${r.variant} ${r.cond} ${s.n} ${f1(s.p50)} ${f1(s.p95)} ${f1(s.p99)} ${f1(s.max)} | ${dropped(r.gaps, DROP.panel * panel)} ${dropped(r.gaps, DROP.hz60)} of ${r.gaps.length}${r.capped && s.n < FLOOR ? " CAPPED-30s-UNDER-600" : ""}`);
  }
  lines.push("variant canvasMB layerMB builds layerBuilds heapMB firstDrawMs chunkRebuildMs contextLost");
  for (const m of mems) lines.push(`${m.variant} ${f1(m.mb)} ${f1(m.layerMb)} ${m.builds} ${m.layerBuilds} ${m.heapMb === null ? "n/a" : f1(m.heapMb)} ${f1(m.firstMs)} ${m.chunkMs === null ? "-" : f1(m.chunkMs)} ${m.lost ? "yes" : "no"}`);
  for (const m of mems.filter((v): v is Mem & { readonly coldMs: number; readonly warmMs: number } => typeof v.coldMs === "number" && typeof v.warmMs === "number")) {
    lines.push(`${m.variant} rebuild: cold ${f1(m.coldMs)} ms (first placement), worst warm ${f1(m.warmMs)} ms (the rest); chunkRebuildMs is the worst of all (F3c-T3)`);
  }
  lines.push("Android graphics memory: read it from the phone's developer options (not visible to a page)");
  return lines.join("\n");
}
```

### `tools/f3c-trial/world.ts` (edited)

```ts
import { retile } from "../../src/editor/stage/retile.ts";
import { footAt } from "../../src/runtime/render/frames.ts";
import type { SceneAsset, SceneObject, SceneUnit, SceneWorld } from "../../src/runtime/scene/world-scene.ts";
import { assetOf, assetsOf } from "../play-stage/art.ts";
import { A32, type Caster, type Shape } from "./sun.ts";
type Obj = Record<string, unknown>;
export type Size = { readonly w: number; readonly h: number };
export type Trial = { readonly world: SceneWorld; readonly ids: Readonly<Record<string, string>>; readonly casterOf: (o: SceneObject) => Caster; readonly unitsAt: (tMs: number, nudged: boolean) => SceneUnit[]; readonly contactOf: (u: SceneUnit) => Caster };
/** The trial map (plan § (i) F3c-T, UX U5): 40 × 40 tiles at 32 px from the demo template's ART2 pack, two 14 × 14 ponds (392 of 1600 cells), 100 oaks, 10 houses and 10 walking units. */
export const SIZE = 40, TILE = 32, OAKS = 100, PONDS = [[3, 18], [22, 24]] as const, POND = 14;
export const HOUSES = [[19, 2], [9, 1], [30, 1], [2, 36], [12, 37], [33, 18], [18, 20], [26, 9], [8, 26], [36, 8]] as const;
/** The C3/C4 crop: an oak one tile right of the house at (19, 2), and unit 0's lane on row 3 beside it. */
export const CROP = { oak: [20, 2], lane: [18, 3] } as const;
/** Ten placements, one per chunk centre (chunk 0 twice), for condition (iii). */
export const PLACE = [[8, 8], [24, 8], [36, 8], [8, 24], [24, 24], [36, 24], [8, 36], [24, 36], [36, 36], [10, 10]] as const;
/** The foot a kind is read at before each object moves it to its own foot. */
const ORIGIN = { x: 0, y: 0 } as const;
const UNIT_NAMES = ["knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"] as const;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const inPond = (c: number, r: number): boolean => PONDS.some(([pc, pr]) => c >= pc && c < pc + POND && r >= pr && r < pr + POND);
export function trialWorld(project: unknown, manifest: unknown, sizes: Readonly<Record<string, Size>>): Trial {
  const metas = assetsOf(project), ids = Object.fromEntries(Object.entries(metas).map(([id, m]) => [isObj(m) ? String(m["name"]) : id, id]));
  const rows = isObj(manifest) && Array.isArray(manifest["assets"]) ? (manifest["assets"] as Obj[]) : [];
  const rowOf = (id: string): Obj => rows.find((r) => String(r["file"]).endsWith(`/${String(isObj(metas[id]) ? metas[id]["name"] : "")}.png`)) ?? {};
  const assets: Record<string, SceneAsset> = Object.fromEntries(Object.entries(metas).map(([id, meta]) => [id, assetOf(meta, id, sizes[id]?.w ?? 0, sizes[id]?.h ?? 0, { w: TILE, h: TILE, from: "settings" })] as const).filter((e): e is readonly [string, SceneAsset] => e[1] !== null));
  const ground = ids["ground-32"] ?? "", terrain = Array.from({ length: SIZE * SIZE }, (_, i) => (inPond(i % SIZE, Math.floor(i / SIZE)) ? 1 : 0));
  const map = retile({ cols: SIZE, rows: SIZE, layers: [{ id: "ground", tileset: ground, autotile: 8, tiles: [] }], logic: { terrain, palette: { "0": "floor", "1": "water" } } }, project);
  const tiles = ((map["layers"] as Obj[])[0]?.["tiles"] ?? []) as (number | null)[];
  const taken = new Set<string>([...HOUSES, CROP.oak].flatMap(([c, r]) => [-1, 0, 1].map((d) => `${c + d},${r}`)));
  for (let i = 0; i < 10; i += 1) taken.add(`${CROP.lane[0] + (i % 5)},${CROP.lane[1] + Math.floor(i / 5)}`);
  const objects: SceneObject[] = [...HOUSES.map(([c, r]) => ({ assetId: ids["house-red-32"] ?? "", at: { c, r } })), { assetId: ids["oak-400-32"] ?? "", at: { c: CROP.oak[0], r: CROP.oak[1] } }];
  for (let i = 0; objects.length < HOUSES.length + OAKS && i < SIZE * SIZE * 8; i += 1) {
    const c = (i * 7 + Math.floor(i / SIZE) * 3) % SIZE, r = (i * 13 + 5) % SIZE;
    if (inPond(c, r) || taken.has(`${c},${r}`) || r < 1) continue;
    taken.add(`${c},${r}`);
    objects.push({ assetId: ids[i % 2 === 0 ? "oak-400-32" : "oak-417-32"] ?? "", at: { c, r } });
  }
  const castAt = (id: string, foot: { readonly x: number; readonly y: number }, a32: number): Caster => ({ x: foot.x, y: foot.y, k: typeof rowOf(id)["k"] === "number" ? Number(rowOf(id)["k"]) : 1, shapes: (Array.isArray(rowOf(id)["shadow"]) ? rowOf(id)["shadow"] : []) as Shape[], a32 });
  /** Each asset's k and shapes, read from the manifest once (one entry per asset id, so bounded by the project), so a rebuild's sweep over every object does no manifest lookups (F3c-T3 Ruling 3). */
  const kinds = new Map(Object.keys(metas).map((id) => [id, castAt(id, ORIGIN, A32.cast)] as const));
  const casterOf = (o: SceneObject): Caster => {
    const foot = footAt(o.at.c, o.at.r, TILE, TILE);
    const kind = kinds.get(o.assetId);
    return kind === undefined ? castAt(o.assetId, foot, A32.cast) : { ...kind, x: foot.x, y: foot.y };
  };
  const contactOf = (u: SceneUnit): Caster => castAt(u.sprite, footAt(u.at.c, u.at.r, TILE, TILE, (u.offset?.dx ?? 0) * TILE, (u.offset?.dy ?? 0) * TILE), A32.contact);
  const lanes = [CROP.lane, [6, 1], [28, 4], [1, 12], [20, 14], [30, 16], [4, 33], [16, 34], [27, 38], [34, 30]] as const;
  const unitsAt = (tMs: number, nudged: boolean): SceneUnit[] => lanes.map(([c0, r0], i) => {
    const p = ((tMs / 1000 + i * 0.37) % 8 + 8) % 8, pos = p < 4 ? p : 8 - p, whole = Math.min(3, Math.floor(pos));
    return { id: `u${i}`, sprite: ids[UNIT_NAMES[i % UNIT_NAMES.length] ?? ""] ?? "", at: { c: c0 + whole, r: r0 + (nudged && i === 0 ? 1 : 0) }, offset: { dx: pos - whole, dy: 0 }, facing: p < 4 ? "E" : "W", alive: true, action: "walk" };
  });
  const world: SceneWorld = { cols: SIZE, rows: SIZE, tileW: TILE, tileH: TILE, mapSeed: 1, assets, layers: [{ tileset: ground, aboveUnits: false, visible: true, tiles }], units: [], objects, overlays: [] };
  return { world, ids, casterOf, unitsAt, contactOf };
}
```

### `tests/FLOOR` (edited)

```
1332
```
