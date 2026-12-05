# step-f3a-pictures: picture plumbing with no visible change: the map and Test read tileset and sprite pictures, the tile size comes from `map.tile` (else `settings.tileSize`, else today's 16), templates load binary-safe, and tall pictures overlap the row above (plan L81, F3a; not F3b, not a plan row)

The rebuild record for the F3a pictures step (`step-f3a-pictures`). This is plan row F3a (L81: picture plumbing with **no visible change**). Test and the maker map read tileset and sprite pictures from a project's assets; the cell comes from `map.tile`, else `settings.tileSize`, else today's 16 (DSK 2026-11-27 A3; the demo template and the demo fixture have neither field, so they stay at 16); the maker build and the maker's template load are binary-safe, so a template may carry PNGs (none does yet); and a picture taller than its cell stands on its row and overlaps the row above, in Test (the engine's existing bottom anchor) and on the maker map (an absolutely placed child pinned to the cell bottom, `pointer-events: none`). It is proved with two fixture pictures only (`fixtures/pictures/tiles-32.png` and `unit-32x48.png`); the templates and the demo fixture project gain nothing. This step is **not F3b**, **not F3c**, **not F4**, **not F5** and **not casting**; F3b still waits on the CEO's ART2 look pass; and it is **not a plan row**: the maker overhaul plan was not updated. The human body style is **not locked**, and nothing in `tools/art-bake/**` is touched (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). Nothing in `src/**`. Counted **391** lines (the trial was 391; the limit is 400; the two fixture PNGs count 0). The plan's estimate was 320–370; the trial is 391 because Rule 8 spreads the new code over more lines; 400 is the hard gate (guide L72; QA accepted the drift).

This step adds two files, `tools/play-stage/art.ts` (58 lines) and `tools/maker/map-pictures.ts` (44 lines), one shipped test `tests/tools/f3a-pictures.test.ts` (93 lines, 6 tests, verbatim from the kit) and the two fixture PNGs, and changes the maker (`app.css`, `build.ts`, `home.ts`, `stage.ts`, `store.ts`) and play-stage (`backdrop.ts`, `board.ts`, `build.ts`, `camera-touch.ts`, `fx.ts`, `load.ts`, `looks.ts`, `page.ts`, `project.ts`, `touch.ts`) files in the guide's Files table. `art.ts` holds `cellOf` (the cell order) and `assetOf` / `picturesFor` (the listed tileset and sprite pictures). Test (`board.ts`) gains `cell` and `pictures(rows)` so a loaded tileset replaces the synthetic ground and a loaded unit sprite replaces the team-coloured placeholder; the maker map (`map-pictures.ts`, `stage.ts`, `app.css`) draws the same pictures scaled to the 48 CSS px cell, with a tall frame standing on its row. `build.ts` and `home.ts` make template load and create binary-safe. No existing test is edited. No visible change: the demo template's map and Test at 390×844 @3x are pixel-equal to the base. Plumbing only: nothing in `src/**`, `data/**`, `fixtures/demo.tileproj/**`, `tools/art-bake/**`, `tools/export/**`, or the root `package.json` / `package-lock.json`. No template picture, `settings.tileSize`, `map.tile` or registry line is written.

Guide: `docs/maker/steps/step-f3a-pictures.md` r1 (sha256 `aa4f0be5fe340c8f31f1aa98d4a11a4da8dc53499332e437c5abb5a7d0162018`, 661 lines, blob `0c5732e4d7dbc02d54f40b036449e8f693da7b10`), on the kit-push `ca00501e` and unchanged on the branch, at the merge and on main `d12ee41f`. It is byte-identical to the locked kit's guide.

Kit: `handoff/steps/tests/step-f3a-pictures/` (8 files: 7 content files plus `SHA256SUMS`; `SHA256SUMS` sha256 `70920a8e32ddc449dc988738101758d942c498c9881d9b370f3b8b85ce40109d`, 7 lines, blob `352ad7d1cd11c1d2aafc97a01d37d3629c718e53`, 7/7; the shipped test, both fixture PNGs, `plants-f3a.py`, `shots-f3a.mjs`, `fixture-pngs.py` and `rule8-scan.py`). The kit directory on the merge is byte-identical to the locked kit, and was not edited. `plants-f3a.py` sha256 `312b7ca26e97c59ef057c19bf4372c41ac71d407d65b155865f9d09ca2425efd`, 44 lines, blob `cf56f53099ad9edbcd242ed249406b2b1fbb0491`, 24 plants.

This is the first step under the CEO's typed "Okay" (4 Dec, via Chief Of Staff) that, from this kit on, a builder hand-back saves only the test summary (the pass/fail count lines plus any failure messages), not the full test-output log. Hand-backs already on main stay as they are.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `ca00501ec9d377590fb7658483efe5496d2b3ba8` (5 Dec 01:16:04, tree `6b38111c43f415c8476ec23f0b69981826b7508a`), the kit-push `F3a pictures kit r1: guide, test kit and QA kit review (docs/handoff only)`: the r1 guide, the kit and QA's kit review, docs and handoff only (10 paths, +968), on `8baf22402b0c29c12b4090cbbd94b613f1755900` (4 Dec 23:59:34, tree `c85f66f68eed120946af1206ba0e3c80f3938aea`; the ART2b4 walks merge `fbd5f21e` plus its docs-only QA r1 review `479d344c`, rebuild record and README row 56). QA's kit review is on the kit-push (see Kit reviews). Product (`src/`, `tests/`, `tools/`, `package.json`, `package-lock.json`) is identical on `8baf2240` and `ca00501e`; `src/` is tree `d916a1d61834b154e16ea9f7a0d161702be33462` (equal on `8baf2240`, `ca00501e`, the code head, the tip, the merge and main `d12ee41f`). The guide names `8baf2240` as its base and says to branch from the kit-push, which is code-equal to it |
| Trial | EA trialled the step on `8baf2240`. Trial commit `9b618502caab0735eacfccd921f01dd35201c0fa` (never pushed; it does not resolve on origin), tree `c59b7bc3229e40c519b4301875b1bcd2ec2cdd81`, recoverable by `git am` of `f3a-pictures-trial.patch` (sha256 `1d9137abf45a02e1888fe048fe11299263135caac59daf5c972a4677ece18356`) on `8baf2240`. That `git am` gives tree `c59b7bc3`, not necessarily commit `9b618502`, because the committer date differs; the tree is what matches (the guide, QA's kit review and Chief Of Staff's verify agree). The numstat file `numstat-f3a-pictures.tsv` has sha256 `c035abfbde51724384076bab2fe507281d9b73ece773233ef7ca685c37db2a93`. Counted 391 (+320 −71) of 400, green 1293, plants F3a 24/24 and every earlier live set required by the guide (F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13), shots pixel-equal, 25/25 smokes, Rule 8 0 findings (the EA's and QA's kit-review runs). Product at `ca00501e` equals `8baf2240`, so the trial files apply on ChatA's base unchanged |
| Paste | The EA paste for the lock (sha256 `d316acd21d66a626d4870df79cf270fb496bce5568b1eca61cb752d02ccb5dbe`, 11 lines, citing guide `aa4f0be5…`; its first line is the token placeholder only; not pushed) |
| Guide | `docs/maker/steps/step-f3a-pictures.md` r1, sha256 `aa4f0be5fe340c8f31f1aa98d4a11a4da8dc53499332e437c5abb5a7d0162018`, 661 lines, blob `0c5732e4d7dbc02d54f40b036449e8f693da7b10`, byte-identical to the locked kit's guide. Unchanged from the kit-push to the merge and on main `d12ee41f` |
| Kit | `handoff/steps/tests/step-f3a-pictures/`, 8 files, `SHA256SUMS` sha256 `70920a8e32ddc449dc988738101758d942c498c9881d9b370f3b8b85ce40109d`, 7/7, on the kit-push (byte-identical to the lock; not re-pushed; unchanged at the merge). `plants-f3a.py` sha256 `312b7ca26e97c59ef057c19bf4372c41ac71d407d65b155865f9d09ca2425efd`, 44 lines, blob `cf56f53099ad9edbcd242ed249406b2b1fbb0491`, 24 plants |
| Kit reviews | QA's kit review `docs/qa/step-f3a-pictures-kit-r1-review.md` (sha256 `5909fded133d315a51da3b2966ec4a0312bba3859fa2644c04306ebbe0fdfe3e`, 30 lines, blob `4d5abb1f51d19ba1a5c2279bebdb6d8bd6ad41fc`), **OK TO SEND**, no must-fixes. It is on the kit-push, in PR #137 and on main `d12ee41f`, unchanged. Two notes, not blocking (see QA non-blockers) |
| Branch r1 | `step/step-f3a-pictures-r1-chatA` from `ca00501e`. Code head `347fa67dc938bd6c85e8e39886e83b138fcb9d3e` (5 Dec 01:45:45, tree `eb2d8f97c540e277e838d57befa7ea0416cf0430`, subject `feat(tools): step F3a pictures`), tip `da3bf7858f443b710a49bc55a3192e1f5c9c88f9` (01:45:58, tree `883c80f1116863a25bf9095232b2b7f54b0c3bf3`, subject `docs(handback): step F3a pictures r1`, hand-back only: 3 files under `handback/step-f3a-pictures/r1/`). Two commits only, G-TileEngine noreply on both. Counted **391** lines (trial 391, limit 400). Built in a new ChatA (the fifth chat from the ART2b4 step). The branch has two commits on the kit-push, a fast-forward of that base, and no force-push signs. Chief Of Staff's read-only verify found it the only `*f3a*` branch on origin, and no PR existed for it before Chief Of Staff opened PR **#137**. **No drift from the trial:** all 20 Files-list blobs are byte-identical to the trial tree `c59b7bc3`. The only tree difference between the code head and a trial-patched `8baf2240` is the 10 docs/handoff kit-push paths that `ca00501e` added on top of `8baf2240`, so the code is code-equal to the trial. Everything under `src/`, and every Files-list path under `tests/` and `tools/`, plus the two fixture PNGs, matches the trial |
| QA r1 review | `docs/qa/step-f3a-pictures-r1-review.md` (sha256 `0f3dd1d4cc476716b2ee3e4ab202b1b33b4a9e411325704cfa9c00f88c13c5d7`, 21 lines, blob `c87901c043414fdebfdabfd606178c0809d4eedf`). Verdict **OK TO MERGE**, no must-fixes, no rework round, onto `ca00501e` with expected merge tree `883c80f1116863a25bf9095232b2b7f54b0c3bf3` (fast-forward). Postmerge floor **1293**. Read from the file: PR #137, branch tip `da3bf785` (tree `883c80f1`), code head `347fa67d` (tree `eb2d8f97`); two commits; the last commit adds only `HANDBACK.md`, `changed-files.txt` and `stat.txt`; the code tree `eb2d8f97` equals the kit trial tree `c59b7bc3` plus the ten paths of the kit-push `ca00501e`, and nothing else, so every one of the 20 Files-list blobs is the trial blob QA already ran at kit r1; QA's own green on the tip 1293/1293, 0 fail, exit 0 (floor 1293); tools tsc exactly page.ts(101,28) TS18047 and home.ts(194,221) and (194,266) TS7053, root tsc 0; plants, shots and smokes stand from QA's kit-r1 run on identical code (F3a 24/24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13, tree clean after each; shots pixel-equal with the fallback-24 plant DIFFERENT; 25/25 smokes at 390 and 360); the HANDBACK counts match; Green has summary lines only (CEO "Okay" to the summary-only handback, 4 Dec, via Chief Of Staff); law: no new rAF or timer, the memo is a WeakMap, the catch names the picture; scope clean (no src, data, art-bake, export, demo fixture, docs or package changes). Two notes, none blocking (see QA non-blockers). The review's Postmerge instruction is: postmerge check against tree `883c80f1`, floor 1293 |
| Merge first parent | `ca00501ec9d377590fb7658483efe5496d2b3ba8` (5 Dec 01:16:04, tree `6b38111c43f415c8476ec23f0b69981826b7508a`). This is ChatA's base; main had not moved |
| Merge | PR #137 (opened by Chief Of Staff 5 Dec 02:50:40 from the branch; marked merged by GitHub at 02:57:40), merge commit `605fc5de175ef1d908fa0d69c0fca94247ce736b`, 5 Dec 02:55:29. Tree `883c80f1116863a25bf9095232b2b7f54b0c3bf3` (the tree QA expected; equal to the tip tree). First parent `ca00501e`, second parent `da3bf7858f443b710a49bc55a3192e1f5c9c88f9` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #137: Step F3a pictures r1 (ChatA)`. Merge vs tip: empty diff. Chief Of Staff reported `merge-pr.sh` with `--expect-tree` (npm test on the merge 1293 pass / 0 fail) and `verify-merge.sh`: RESULT PASS (merge is the main tip, second parent is the picked tip, noreply author and committer, 23 files changed with 512 insertions and 71 deletions against the first parent, the src/tests/tools diff equal for the merge-base and the first parent, pins 5/5, green exit 0 at 1293/0, smoke 0 failed; Chief Of Staff's runs, not the EA's) |
| Postmerge | QA's own run of `qa-postmerge.sh` on merge `605fc5de175ef1d908fa0d69c0fca94247ce736b` with `--qa-tree 883c80f1116863a25bf9095232b2b7f54b0c3bf3 --floor 1293`, as QA reported it: **PASS**. Merge `605fc5de`, tree `883c80f1` equals the QA merge-tree, parent2 is tip `da3bf785`, pins 5/5, green 1293 pass / 0 fail at floor 1293, smoke 0 failed. The only warning is main moving by one commit, Chief Of Staff's docs-only `d12ee41f` (only QA's review, sha256 `0f3dd1d4…`, blob `c87901c0`, product unchanged) |
| Post-merge docs | `d12ee41f0436c98f4267cfff9a2fe2d65b51de4a` (5 Dec 03:00:30, tree `72b6a604c934cadfbfc978a1b32a6c057c4f1e65`, parent `605fc5de`): `QA: step F3a pictures r1 merge review`, adding only `docs/qa/step-f3a-pictures-r1-review.md` (sha256 `0f3dd1d4…`, 21 lines, unedited). Chief Of Staff reported `verify-push.sh`: RESULT PASS push d12ee41f (green 1293/0 at floor 1293; Chief Of Staff's run). This record and README row 57 come next, docs only |
| Tests | 1287 + N=6 (the shipped test `tests/tools/f3a-pictures.test.ts`, 6 tests, sha256 `4c23d14d798e69fdd32c621a24b1453b7dcd984b32587b6ed7142e23d09c07cb`, 93 lines, verbatim from the kit) = **1293 pass / 0 fail** (`npm run green` exit 0 on the merge: Chief Of Staff's `merge-pr.sh` and `verify-merge.sh`, and QA's green on the tip and QA's postmerge; the builder, Chief Of Staff and QA each report the same count). The floor after this merge is **1293**. No existing test was edited or retired |

## (b) Files

From `git diff --name-status ca00501e..605fc5de` on the Files-list paths (plus the 3 `handback/**` files). Line counts are `git diff --numstat` against first parent `ca00501e`, excluding the 2 fixture PNGs (count 0). Caps are the guide's Files table. The trial was 391; the landed tree is 391. The limit is 400. `src/` is unchanged. `tools/art-bake/**` (`body.ts` blob `4977e22c…`), `tools/export/**`, `data/**`, `fixtures/demo.tileproj/**`, `docs/**` (other than the kit-push docs, which were already on the first parent), the root `package.json` and `package-lock.json` are unchanged. No existing test is edited.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `fixtures/pictures/tiles-32.png` | A | 0 | 0 | yes. binary, count 0 (sha256 `ded6e9bb2d31f62726273a5c9e9da294aa8d360535aeb75cfea36d955e75aaac`, 174 bytes, git blob `07702ca998f5b4a4c4a1e76304a644f868c320e9`; verbatim from the kit; `fixture-pngs.py` regenerates it byte for byte, asset id `asset_ded6e9bb2d31f627`) |
| `fixtures/pictures/unit-32x48.png` | A | 0 | 0 | yes. binary, count 0 (sha256 `269ca579dd2c1e9b0bc30a4e13f28124feb0d7baa07ab164d58144fbe8da0b38`, 156 bytes, git blob `b0f4b40ea7d20e4c14f2f0c83533e25df56b8b80`; verbatim from the kit; `fixture-pngs.py` regenerates it byte for byte, asset id `asset_269ca579dd2c1e9b`) |
| `tests/tools/f3a-pictures.test.ts` | A | 93 / 0 | 94 | yes. **93**, under cap (sha256 `4c23d14d798e69fdd32c621a24b1453b7dcd984b32587b6ed7142e23d09c07cb`, verbatim from the kit; 6 tests) |
| `tools/maker/app.css` | M | 1 / 0 | 1 (exact) | yes. **1**, on cap |
| `tools/maker/build.ts` | M | 5 / 4 | 9 (exact) | yes. **9**, on cap |
| `tools/maker/home.ts` | M | 17 / 3 | 22 | yes. **20**, under cap (the `map-pictures.ts` import and `landOn`'s `mapPictures` call, two new lines above the base's L192, move the TS7053 pair to L194; Ruling 10) |
| `tools/maker/map-pictures.ts` | A | 44 / 0 | 45 | yes. **44**, under cap (byte-identical to the trial; the whole file equals the guide's Interfaces fence; sha256 `401995da6de9265ce829aa6b7e308a93693539f4d4cc66c7e7f1eddcee429c13`) |
| `tools/maker/stage.ts` | M | 4 / 3 | 7 (exact) | yes. **7**, on cap |
| `tools/maker/store.ts` | M | 4 / 0 | 4 (exact) | yes. **4**, on cap |
| `tools/play-stage/art.ts` | A | 58 / 0 | 59 | yes. **58**, under cap (byte-identical to the trial; the whole file equals the guide's Interfaces fence; sha256 `4cba8c39913224a048783f576e3f28aa418ec7f5ede95a5a8177b67935619e54`) |
| `tools/play-stage/backdrop.ts` | M | 8 / 8 | 16 (exact) | yes. **16**, on cap |
| `tools/play-stage/board.ts` | M | 30 / 17 | 49 | yes. **47**, under cap |
| `tools/play-stage/build.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tools/play-stage/camera-touch.ts` | M | 12 / 10 | 22 (exact) | yes. **22**, on cap |
| `tools/play-stage/fx.ts` | M | 2 / 2 | 4 (exact) | yes. **4**, on cap |
| `tools/play-stage/load.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tools/play-stage/looks.ts` | M | 8 / 6 | 14 (exact) | yes. **14**, on cap |
| `tools/play-stage/page.ts` | M | 25 / 9 | 36 | yes. **34**, under cap |
| `tools/play-stage/project.ts` | M | 2 / 2 | 4 (exact) | yes. **4**, on cap |
| `tools/play-stage/touch.ts` | M | 5 / 5 | 10 (exact) | yes. **10**, on cap |
| **Total counted** | 20 Files-list paths (plus the 3 hand-back files) | 320 / 71 | 400 (the caps' sum; 391 is the trial and the landed total) | **391** |

The hand-back's own stat is 20 files, 320 insertions and 71 deletions, which is the counted 391 (the 2 PNGs are binary and count 0).

The 3 hand-back files at the tip (the only difference between the code head and the tip; docs only, no code, not counted): `handback/step-f3a-pictures/r1/HANDBACK.md` (151 lines, blob `ae38d6bb11f5a1d760b2a90b4944fdbec96b0a12`, sha256 `54e3bb4bdc9a567471ccfa38d046a985fce228474fa36c34e7be2b77288cfefe`; the Changed files, Green, Plants, Smoke, Look, tsc, Rule 8 scan, Size, Helpers & self-review, Decisions & deviations and Next step sections), `changed-files.txt` (20 lines, blob `a935e508a890a08b48fd67adfdd2bb7db1ae21ef`; the 20 Files-list paths) and `stat.txt` (21 lines, blob `c255df38ef7ad3b7536da0c900803d9a4945f30c`; `git diff --stat`: 20 files, 320 / 71). They add 192 lines to the merge and are the hand-back the guide requires; they are the "3 handback files" that make the merged product differ from the code head. Green holds the test summary only (the pass/fail count lines), not a full test-output log: this is the first step under the CEO's typed "Okay" (4 Dec, via Chief Of Staff). The hand-back's Helpers section names a one-off command file by a temp-folder box path; that is hand-back text, not on the Files-list paths, and is not repeated here (see QA non-blockers).

## (c) Key code and git commands

Product at `605fc5de` versus first parent `ca00501e` (ChatA's base):

```
git diff --stat ca00501e 605fc5de -- . ':!handback/**' ':!docs/**'
git diff --numstat ca00501e 605fc5de -- . ':!handback/**' ':!package-lock.json'
git diff ca00501e 605fc5de -- tools/play-stage/art.ts tools/maker/map-pictures.ts
git diff ca00501e 605fc5de -- tools/maker/app.css tools/maker/build.ts tools/maker/home.ts tools/maker/stage.ts tools/maker/store.ts
git diff ca00501e 605fc5de -- tools/play-stage/backdrop.ts tools/play-stage/board.ts tools/play-stage/build.ts tools/play-stage/camera-touch.ts tools/play-stage/fx.ts tools/play-stage/load.ts tools/play-stage/looks.ts tools/play-stage/page.ts tools/play-stage/project.ts tools/play-stage/touch.ts
git diff c59b7bc3229e40c519b4301875b1bcd2ec2cdd81 eb2d8f97c540e277e838d57befa7ea0416cf0430 -- src tests tools fixtures   # trial tree vs code head: the 10 kit-push docs/handoff paths sit only on the code head's ancestry, not in these trees; the 20 Files-list blobs are equal
```

The key code (the exact diffs and the full files are in the Appendix):

- **The cell.** `cellOf(manifest, map)` in `art.ts` returns `map.tile` when both `w` and `h` are integers 1–4096 (`from: "map"`; non-square allowed), else `settings.tileSize` as a square when it is an integer 1–4096 (`from: "settings"`), else 16, today's `TILE` (`from: "fallback"`, DSK A3). The demo stays at 16. Every 16 that Test used for the cell now reads the cell: the scene's `tileW`/`tileH`, overlays, fx, lights, `fit`, the camera and touch. Gestures read `cell.w` (one square `cellPx`).
- **What is read.** `picturesFor(manifest, map, sprites)` lists each picture once, sorted by asset id: the `tileset` of every map layer whose `tileset` is a string and whose `tiles` cover the grid, and the `sprite` each unit file names, when the asset's `kind` is `tileset` or `sprite` and its `ext` is 1–8 lowercase letters or digits. The file is `assets/<id>.<ext>`. `assetOf(meta, id, w, h, cell)` turns a w × h picture and its meta into a scene asset: a tileset tile defaults to the cell width with `h = w`; a sprite frame defaults to the whole picture; `columns` is `grid.columns`, else `floor(w / fw)`; frame height falls back to the frame width or the picture height; clips keep `<action>-<facing>` names; `tileProps` keeps `anim` only. It returns **null** (undrawable) for a non-object meta, a non-zero `grid.margin` or `grid.spacing`, `layout: "packed"`, or a frame larger than the picture.
- **Test draws them.** `createPlay` gains `cell` and `pictures(rows)`. `page.ts` loads the listed pictures through the backdrop's `loadLayer`, then calls `match.pictures(rows)`; ids whose meta can't be drawn become a line in Test's existing misses note ("Picture <id> can't be drawn: check its tile, frame and grid"). Loaded tileset pictures replace the synthetic ground (layer 0); canopy and objects stay. A unit whose sprite picture loaded draws it instead of its team-coloured placeholder, with no tint. The layers array is built once per base layers array (a `WeakMap`). Today's 16 px placeholder pixels are scaled nearest-neighbour to the cell (identity at 16). Tall frames need no engine change: the engine already anchors standing things at the foot.
- **The maker map.** `loadPictures` reads every listed `tileset`/`sprite` asset from the store and keeps an object URL per readable picture. `home.ts` calls it from `landOn`. `cellPictures` returns `""` while nothing is loaded (today's cell, byte for byte), else the cell's ground-layer tiles (`<i class="pic">`), the unit's idle-down frame (`<i class="tall">`), then the above-unit layers, each scaled to the 48 CSS px cell. One CSS line pins both to the cell bottom (`bottom: -1px`, `left: -1px`), with `pointer-events: none` and pixelated scaling. A lower row's tall frame paints over the row above because the grid is in row order.
- **Binary-safe templates.** `build.ts` copies every template file as bytes. In `boot`, the text loop skips picture paths and a new line fetches them as bytes into `pics.demo` / `pics.empty`. `create()` writes them through `withPictures` first, sorted by path, as byte writes, so `project.json` stays the last write. Today no template has an `assets/` folder, so nothing changes.
- **The shipped test.** Six tests, verbatim from the kit: the cell order and the demo's 16 fallback; no pictures, the demo's Test is today's; the fixture pictures at 32 px, including a tall sprite standing on its row; an undrawable meta is named; the maker cell's markup at 48 px; templates are binary-safe.

`src/` is unchanged and equals `d916a1d6` on every commit above. All 20 Files-list files at the code head, the tip and the merge are byte-identical to the trial tree `c59b7bc3`. `tools/art-bake/**` is untouched (the base's 8 `??` lines stay; `body.ts` blob `4977e22c`).

## (d) What went wrong, in order, and the fix

All of these happened before or around the build; none was a builder rework.

1. **One builder round, no code drift.** The 20 Files-list blobs at the code head are byte-identical to the trial tree `c59b7bc3`. QA found no must-fixes on the kit or on the build. The landed tree is 391 counted lines, the trial's count, under the 400 limit, with every file at its trial count and at or under its cap.
2. **The trial commit does not resolve.** The EA's trial commit `9b618502…` was local only. `git am` of `f3a-pictures-trial.patch` (sha256 `1d9137ab…`) on `8baf2240` gives the same tree `c59b7bc3`; the commit sha differs when the committer date differs. The tree is what to compare (the guide, the kit review and Chief Of Staff's verify agree). The trial commit is not on GitHub and is not to be pushed.
3. **Summary-only hand-backs, from this kit on.** The CEO typed "Okay" (4 Dec, via Chief Of Staff) to keeping only the test summary in the hand-back, not the full test log. This is the first step under that rule. The tip adds only `HANDBACK.md`, `changed-files.txt` and `stat.txt`; Green quotes the count lines (1293 pass, 0 fail) and does not commit a test-output log. QA's kit review had asked Chief Of Staff to confirm the source of the rule before the go-line; Chief Of Staff confirmed it was the CEO's typed "Okay". Hand-backs already on main stay as they are.
4. **Law 12: `assetOf`'s frame-box defaults are not named in the HANDBACK Decisions note.** Frame width falls back to the cell for a tileset or the whole picture for a sprite, frame height to the frame width or the picture height, and columns to `floor(w / fw)`. The code matches the guide source, so the values were chosen by the guide, not the builder. QA accepted the drift at the kit review and again at the hand-back; the next kit's Decisions note should list them. Not a must-fix and not a rework.
5. **The hand-back's Helpers section names a one-off file by a temp-folder box path.** `HANDBACK.md` L137 points at a one-off smoke runner that is not in the repo (a doc pointer, not code). QA accepted it as not blocking; future hand-backs should name such files without a box path. The path is not repeated here.
6. **QA's kit review is on the kit-push.** Unlike some earlier kits, `docs/qa/step-f3a-pictures-kit-r1-review.md` landed with the guide and the kit (`ca00501e`, 10 paths). Verdict **OK TO SEND**, no must-fixes. Its notes stayed notes (see QA non-blockers).
7. **The plan's 320–370 estimate and the trial's 391.** Guide L72 records that Rule 8 spreads the new code over more lines; 400 is the hard gate. QA accepted the drift. A later rebuild must expect 391, not 320–370.
8. **Open questions stay open; F1's plants are not run.** This step adds none and closes none: the guide's open questions 1–5 stay open (the Law 12 report for the 16 fallback; `art-style.md` L16 vs EA-8 / DSK A3 on 32 px; EA-7.5's fallback look, superseded by "no visible change"; the H4 asset check still covering only background files; no maker UI to add a tileset or sprite). F1's kit plants are stale on the base and were not run; the folder stays as history.

## (e) Do it right first time

- `art.ts` and `map-pictures.ts` are exactly the guide's Interfaces files (58 and 44 lines) and the other Files-list edits are exactly the guide's quoted diffs. Copy the shipped test and both fixture PNGs verbatim from the kit; `fixture-pngs.py` must reproduce both PNGs byte for byte. Change no other test.
- The cell is `map.tile`, else `settings.tileSize`, else 16 (DSK A3). Nothing in this step writes `map.tile`, `settings.tileSize`, a template picture or a registry line. The demo stays at 16. Integers outside 1–4096 fall through.
- No visible change: `shots-f3a.mjs` of the demo template's map and Test at 390×844 @3x must be pixel-equal to the base. A planted fallback of 24 must make Test DIFFERENT and exit 1.
- All new code is Rule 8: one statement per line, braced bodies on their own lines, no chained control headers. Law 12: name every chosen value in the Decisions note, including `assetOf`'s frame-box defaults (the guide source chooses them; the next kit should list them). Do not edit `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; the base's 8 `??` lines stay).
- `tsc -p tools/tsconfig.json` shows exactly page.ts L101 (TS18047) and home.ts L194 twice (TS7053, the base's L192, moved by this step's two new lines; Ruling 10). Root tsc: none.
- Run the plant sweep the guide names: `plants-f3a.py` 24/24, `plants-f2b.py` 25/25, `plants-f2a2b.py` 27/27, `plants-f2a2a.py` 16/16, `plants-f2a1.py` 12/12, `plants-f0c.py` 13/13. Do not run F1's stale set. After each plant, check the tree is restored.
- The hand-back's Green section is the test summary only (CEO typed "Okay", 4 Dec, via Chief Of Staff, from this kit on): the pass/fail count lines plus any failure messages, not a full test-output log, and no test-output log file on the branch. Do not put a box path in the hand-back.
- Cite outside documents by sha256 only in any file that is pushed; never by a path on the team's machine.
- No open questions closed in this step. The guide's 1–5 stay open. Not F3b, not F3c, not F4, not F5, not casting; F3b still waits on the CEO's ART2 look pass. The human body style is not locked.

## QA non-blockers carried forward

From QA's kit review (`docs/qa/step-f3a-pictures-kit-r1-review.md`, sha256 `5909fded…`) and r1 review (`docs/qa/step-f3a-pictures-r1-review.md`), notes, not must-fixes:

1. Law 12: `assetOf`'s frame-box defaults (frame width falls back to the cell for a tileset or the whole picture for a sprite, frame height to the frame width or the picture height, columns to `floor(w / fw)`) are not listed in the guide's Decisions note and are not named in the HANDBACK Decisions note. The code matches the guide source, so the values were chosen by the guide, not the builder. QA accepted the drift; the next kit's Decisions note should list them.
2. The "CEO rule (typed OK, 4 Dec)" for summary-only hand-backs (paste L7, guide L661) is cited via Chief Of Staff. QA had not seen the CEO's typed words in its own chat; Chief Of Staff confirmed the source (the CEO's typed "Okay" on 4 Dec) before the go-line. The landed hand-back follows the rule.
3. The hand-back's Helpers section names a one-off command file by a temp-folder box path (`HANDBACK.md` L137). It is a pointer to a file that is not in the repo, not code. Future hand-backs should name such files without a box path. The path is not repeated here.
4. QA accepted the drift from the plan's 320–370 estimate to the trial's 391 (guide L72; 400 is the hard gate).
5. Attribution: Chief Of Staff's verify (read-only, on the code head), green at the code head, plants, shots and smokes stay Chief Of Staff's; the EA's trial green, plants, shots and smokes stay the EA's; QA's green and tsc on the tip, and the kit-r1 plants, shots and smokes QA did not rerun on the tip because the code is byte-equal to the trial, are QA's runs. QA's own `qa-postmerge.sh` PASS on merge `605fc5de` is QA's run, as QA reported it (see Postmerge in (a)).
6. Open questions: none closed in this step. The guide's 1–5 stay open. F3b still waits on the CEO's ART2 look pass. The human body style is not locked.

Earlier carries named in `docs/rebuild/step-art2b4-walks.md` remain open.

## (f) Rebuild check

From a worktree at `605fc5de` (or at `d12ee41f`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1293 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L194 x2
npx tsc --noEmit -p tsconfig.json    # no errors
npx eslint --max-warnings 0 .        # exit 0
python3 handoff/steps/tests/step-f3a-pictures/plants-f3a.py           # 24/24
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
python3 handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py    # 27/27
python3 handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py       # 16/16
python3 handoff/steps/tests/step-f2a1-carries/plants-f2a1.py          # 12/12
python3 handoff/steps/tests/step-f0c-carries/plants-f0c.py            # 13/13
# 117/117 in all, 0 missed, 0 error; tree clean after each. F1's set is stale on the base and is not run
python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py ca00501ec9d377590fb7658483efe5496d2b3ba8
# rule-8 findings: 0
(cd handoff/steps/tests/step-f3a-pictures && sha256sum -c SHA256SUMS)   # 7/7
git diff --numstat ca00501e 605fc5de -- . ':!handback/**' ':!package-lock.json'
# 320 + 71 = 391 counted (art.ts 58, map-pictures.ts 44, f3a-pictures test 93, home.ts 20, board.ts 47, page.ts 34, and the other Files-list counts as in (b)); the PNGs count 0
grep -rnI '??' tools/art-bake
# the base's 8 lines, none added by this step
```

`shots-f3a.mjs` needs a worktree of the first parent and a worktree of the merge (or the tip): map same, test same (0 of 2962440 px differ each at 390×844 @3x), shots pixel-equal, exit 0. With the fallback planted to 24, test DIFFERENT and exit 1. All 25 smokes pass solo at 390 and 360 with the guide's ok counts (s0 14, s10b 8, s10c 8, s10d 8, s11a 6, s11a2 6, s11b 6, s11c1 6, s3 18, s4a 16, s4b 16, s4c 18, s5a 16, s5b 16, s5c 16, s6a 18, s6b 16, s6c 18, s6d 14, s7 20, s8 16, s8c 8, s9 12, s9b 14, s9c 6).

The green, tsc, Rule 8, plants, shots and smokes counts above are Chief Of Staff's and QA's runs on the code head, the tip or the trial tree (the 20 Files-list blobs are equal on all three, and the merge's product tree equals the tip's). QA's postmerge green is 1293/0 at floor 1293, smoke 0 failed. This record did not re-run those commands on the merge.

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match sha256 `4c23d14d798e69fdd32c621a24b1453b7dcd984b32587b6ed7142e23d09c07cb`, and the two fixture PNGs sha256 `ded6e9bb2d31f62726273a5c9e9da294aa8d360535aeb75cfea36d955e75aaac` and `269ca579dd2c1e9b0bc30a4e13f28124feb0d7baa07ab164d58144fbe8da0b38`.

**Closed here:** picture plumbing under plan row F3a, with no visible change: Test and the maker map read tileset and sprite pictures from a project's assets; the cell is `map.tile`, else `settings.tileSize`, else 16 (the demo stays at 16); the maker build and template load are binary-safe; a tall picture stands on its row and overlaps the row above; `art.ts` and `map-pictures.ts` new, the two fixture PNGs and the shipped test, and the ruled edits in the Files-list maker and play-stage files; the demo map and Test at 390×844 pixel-equal to the base; no existing test changed. `src/`, `tools/art-bake/**` (`body.ts` blob `4977e22c…`), `tools/export/**`, `data/**` and the demo fixture are unchanged.

**Next:** not F3b, not F3c, not F4, not F5 and not casting; F3b still waits on the CEO's ART2 look pass. The guide's open questions 1–5 stay open. The human body style is not locked. Product at `605fc5de`; current main `d12ee41f` is that merge plus the r1 QA review doc. Until this record lands, the base for any later kit is the merge `605fc5de` / main `d12ee41f`.

## Blob check

Each file must have exactly this git blob id at `605fc5de` (and at `d12ee41f`). On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/play-stage/art.ts` | `d97b05e6654cc8e08f2b5462554ecd1d7b5c4f26` | 58 |
| `tools/maker/map-pictures.ts` | `0c04d49034183f84cc6ca5c0a135ae2f63c026c1` | 44 |
| `tests/tools/f3a-pictures.test.ts` | `5046ecc5ce60a484ed1d78b20031097873c7aca8` | 93 |
| `tools/maker/app.css` | `b365618aee8a8b114df14460a4f6f3c5115bd7fd` | 93 |
| `tools/maker/build.ts` | `a27b15082a527fa05f63ae099dd97d0e6eadecd4` | 37 |
| `tools/maker/home.ts` | `23b697c0ddd30c1bfe65362a464c641156e20c56` | 376 |
| `tools/maker/stage.ts` | `dce4d282de33cfac1caaaa6aada398476deb6f21` | 277 |
| `tools/maker/store.ts` | `ff4638b627b9611677980fde5911029c49356d58` | 39 |
| `tools/play-stage/backdrop.ts` | `2834707136e2ab08c88d3b0a7180319739c48489` | 31 |
| `tools/play-stage/board.ts` | `bff735cc85b0e22652d9b62b5fbc5e7d41547298` | 173 |
| `tools/play-stage/build.ts` | `767668f4a31d7b107f9bab33613f6af19b7a2d20` | 50 |
| `tools/play-stage/camera-touch.ts` | `21651a7c465eebe09d3c67dd1bf0a36779d0c96a` | 26 |
| `tools/play-stage/fx.ts` | `b1b3f6dec1f495e32f1a1be415094bdf7073eca5` | 59 |
| `tools/play-stage/load.ts` | `a2c3722a35b507cc350dea8c272bc1555165d2a2` | 29 |
| `tools/play-stage/looks.ts` | `fb59b26ed39f3ea0227e6ceb1dcb2ceb602c460a` | 64 |
| `tools/play-stage/page.ts` | `1846ee6fd46a93d2c7fa90f72ec7003264219904` | 135 |
| `tools/play-stage/project.ts` | `9bd5c5cd57662036e6f73f9c0b0fbfa584cc0928` | 123 |
| `tools/play-stage/touch.ts` | `dc0ea23519876bc330e00ea29154f3ba374aa450` | 63 |
| `fixtures/pictures/tiles-32.png` | `07702ca998f5b4a4c4a1e76304a644f868c320e9` | binary |
| `fixtures/pictures/unit-32x48.png` | `b0f4b40ea7d20e4c14f2f0c83533e25df56b8b80` | binary |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |

Note: sha256 `4cba8c39…` is `art.ts`'s file sha256; its git blob id is `d97b05e6654cc8e08f2b5462554ecd1d7b5c4f26`. sha256 `401995da…` is `map-pictures.ts`'s file sha256; its git blob id is `0c04d49034183f84cc6ca5c0a135ae2f63c026c1`. The shipped test's file sha256 is `4c23d14d…`; its git blob id is `5046ecc5ce60a484ed1d78b20031097873c7aca8`.

## Appendix: full code as merged (step F3a pictures, PR #137)

### `tools/play-stage/art.ts` (new)

The whole file at `605fc5de` (58 lines, git blob `d97b05e6654cc8e08f2b5462554ecd1d7b5c4f26`, sha256 `4cba8c39913224a048783f576e3f28aa418ec7f5ede95a5a8177b67935619e54`):

```ts
import type { Pixels } from "../../src/runtime/render/bakes.ts";
import type { Anchor, Clip } from "../../src/runtime/render/types.ts";
import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
import { TILE } from "./load.ts";
type Obj = Record<string, unknown>;
export type Cell = { readonly w: number; readonly h: number; readonly from: "map" | "settings" | "fallback" };
export type Picture = { readonly assetId: string; readonly file: string; readonly tiles: boolean };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v), list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const side = (v: unknown): number | undefined => (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 4096 ? v : undefined);
const index = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0;
export const assetsOf = (manifest: unknown): Obj => (isObj(manifest) && isObj(manifest["project"]) && isObj(manifest["project"]["assets"]) ? manifest["project"]["assets"] : {});
/** `map.tile`, else `settings.tileSize` (square), else TILE: DSK 2026-11-27 A3, no settings.tileSize (legacy and the pre-F3b demo) keeps today's 16. */
export function cellOf(manifest: unknown, map: unknown): Cell {
  const tile = isObj(map) && isObj(map["tile"]) ? map["tile"] : {}, w = side(tile["w"]), h = side(tile["h"]);
  if (w !== undefined && h !== undefined) return { w, h, from: "map" };
  const root = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, size = isObj(root["settings"]) ? side(root["settings"]["tileSize"]) : undefined;
  return size === undefined ? { w: TILE, h: TILE, from: "fallback" } : { w: size, h: size, from: "settings" };
}
/** Map layers whose tileset is a picture; tiles must cover the grid. */
export function layersOf(map: unknown): SceneLayer[] {
  const doc = isObj(map) ? map : {}, n = (side(doc["cols"]) ?? 0) * (side(doc["rows"]) ?? 0);
  return list(doc["layers"]).flatMap((l) => isObj(l) && typeof l["tileset"] === "string" && Array.isArray(l["tiles"]) && l["tiles"].length === n && l["tiles"].every((t) => t === null || index(t)) ? [{ tileset: l["tileset"], aboveUnits: l["aboveUnits"] === true, visible: l["visible"] !== false, tiles: l["tiles"] as (number | null)[] }] : []);
}
/** Tileset pictures the map's layers name and sprite pictures the units name, each once, sorted. */
export function picturesFor(manifest: unknown, map: unknown, sprites: Readonly<Record<string, string>>): Picture[] {
  const bag = assetsOf(manifest), ids = new Set([...layersOf(map).map((l) => l.tileset ?? ""), ...Object.values(sprites)]);
  return [...ids].sort().map((id) => [id, Object.hasOwn(bag, id) ? bag[id] : undefined] as const).flatMap(([id, meta]) => (isObj(meta) && (meta["kind"] === "tileset" || meta["kind"] === "sprite") && typeof meta["ext"] === "string" && /^[a-z0-9]{1,8}$/.test(meta["ext"]) ? [{ assetId: id, file: `assets/${id}.${meta["ext"]}`, tiles: meta["kind"] === "tileset" }] : []));
}
function clipsOf(meta: Obj, frames: number): Clip[] {
  return list(meta["clips"]).flatMap((c) => {
    if (!isObj(c) || typeof c["name"] !== "string" || !Array.isArray(c["frames"]) || c["frames"].length === 0 || !c["frames"].every((f) => index(f) && f < frames)) return [];
    const fps = c["fps"], ms = c["ms"], loop = c["loop"];
    return [{ name: c["name"], frames: c["frames"] as number[], ...(typeof fps === "number" && fps > 0 ? { fps } : {}), ...(Array.isArray(ms) && ms.length > 0 && ms.every(index) ? { ms: ms as number[] } : {}), ...(typeof loop === "boolean" ? { loop } : {}) }];
  });
}
/** §6.2 meta → a scene asset for a w × h picture (null if the meta is not an object). A tileset tile defaults to the cell width (h = w); a sprite frame to the whole picture. Null: margin, spacing, a packed layout or a frame bigger than the picture. */
export function assetOf(meta: unknown, id: string, w: number, h: number, cell: Cell): SceneAsset | null {
  if (!isObj(meta)) return null;
  const tiled = meta["kind"] === "tileset", box = isObj(meta[tiled ? "tile" : "frame"]) ? (meta[tiled ? "tile" : "frame"] as Obj) : {}, grid = isObj(meta["grid"]) ? meta["grid"] : {};
  const fw = side(box["w"]) ?? (tiled ? cell.w : w), fh = side(box["h"]) ?? (tiled ? fw : h), columns = side(grid["columns"]) ?? Math.floor(w / fw), rows = Math.floor(h / fh);
  if ((grid["margin"] ?? 0) !== 0 || (grid["spacing"] ?? 0) !== 0 || meta["layout"] === "packed" || fw > w || fh > h || columns * fw > w) return null;
  const clips = clipsOf(meta, columns * rows), props = Object.fromEntries(Object.entries(tiled && isObj(meta["tileProps"]) ? meta["tileProps"] : {}).flatMap(([k, p]) => (/^\d+$/.test(k) && isObj(p) && typeof p["anim"] === "string" ? [[k, { anim: p["anim"] }]] : []))), anchor = isObj(meta["anchor"]) ? meta["anchor"] : {}, units = anchor["units"];
  const at: { readonly anchor: Anchor } | Record<string, never> = !tiled && typeof anchor["x"] === "number" && typeof anchor["y"] === "number" && (units === "px" || units === "norm") ? { anchor: { x: anchor["x"], y: anchor["y"], units } } : {};
  return { sheet: { id, columns, fw, fh, ...at }, ...(clips.length > 0 ? { clips } : {}), ...(Object.keys(props).length > 0 ? { tileProps: props } : {}) };
}
/** Today's TILE-px placeholder art, nearest-neighbour to the cell (frame by frame, as frames are TILE wide). Same pixels at TILE. */
export function sized(get: (id: string) => Pixels | undefined, cell: Cell): (id: string) => Pixels | undefined {
  if (cell.w === TILE && cell.h === TILE) return get;
  const done = new Map<string, Pixels>();
  return (id) => {
    const hit = done.get(id), px = hit ?? get(id);
    if (hit !== undefined || px === undefined) return px;
    const w = (px.w / TILE) * cell.w, h = (px.h / TILE) * cell.h, data = new Uint8ClampedArray(w * h * 4), at = (i: number): number => (Math.floor((Math.floor(i / w) * TILE) / cell.h) * px.w + Math.floor(((i % w) * TILE) / cell.w)) * 4;
    for (let i = 0; i < w * h; i += 1) data.set(px.data.subarray(at(i), at(i) + 4), i * 4);
    done.set(id, { w, h, data });
    return done.get(id);
  };
}
```

### `tools/maker/map-pictures.ts` (new)

The whole file at `605fc5de` (44 lines, git blob `0c04d49034183f84cc6ca5c0a135ae2f63c026c1`, sha256 `401995da6de9265ce829aa6b7e308a93693539f4d4cc66c7e7f1eddcee429c13`):

```ts
import type { DocText } from "../../src/editor/project/home.ts";
import type { ProjectFiles } from "../../src/project/load/types.ts";
import type { Sheet } from "../../src/runtime/render/types.ts";
import { pickClip } from "../../src/runtime/scene/world-scene.ts";
import { assetOf, assetsOf, cellOf, layersOf } from "../play-stage/art.ts";
import { readPicture } from "../play-stage/picture.ts";
import { parseProject } from "./project-files.ts";
import type { MakerStore } from "./store.ts";
type Obj = Record<string, unknown>;
type Pic = { readonly url: string; readonly w: number; readonly h: number };
/** app.css `.cell` is 48 CSS px; a cell's pictures scale to it. */
const CELL_CSS = 48;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
let pics: Readonly<Record<string, Pic>> = {};
/** Every tileset/sprite picture the project lists, read from the store. Returns how many loaded (0: nothing to redraw). */
export async function loadPictures(store: MakerStore, folder: string, files: DocText, url: (blob: Blob) => string = (blob) => URL.createObjectURL(blob)): Promise<number> {
  const parsed = parseProject(files), out: Record<string, Pic> = {};
  for (const [id, meta] of Object.entries(parsed.ok ? assetsOf(parsed.files["project.json"]) : {})) {
    if (!isObj(meta) || (meta["kind"] !== "tileset" && meta["kind"] !== "sprite") || typeof meta["ext"] !== "string") continue;
    const blob = await store.readBlob(`${folder}assets/${id}.${meta["ext"]}`), pic = blob === null ? null : readPicture(new Uint8Array(await blob.arrayBuffer()));
    if (blob === null || pic === null || !pic.ok) continue;
    out[id] = { url: url(blob), w: pic.w, h: pic.h };
  }
  for (const old of Object.values(pics).filter((p) => p.url.startsWith("blob:"))) URL.revokeObjectURL(old.url);
  pics = out;
  return Object.keys(out).length;
}
const frame = (pic: Pic, sheet: Sheet, n: number, kx: number, ky: number, cls: string): string => {
  const sx = (n % sheet.columns) * sheet.fw, sy = Math.floor(n / sheet.columns) * sheet.fh;
  return `<i class="${cls}" style="width:${sheet.fw * kx}px;height:${sheet.fh * ky}px;background:url(${pic.url}) -${sx * kx}px -${sy * ky}px / ${pic.w * kx}px ${pic.h * ky}px no-repeat"></i>`;
};
/** One cell's pictures: ground layers' tiles (bottom-left, r27), the unit's idle-down frame (bottom-centre), then above-unit layers. "" with no picture: today's cell. */
export function cellPictures(files: ProjectFiles, map: Obj, c: number, r: number, unitId: string | null): string {
  if (Object.keys(pics).length === 0) return "";
  const manifest = files["project.json"], cell = cellOf(manifest, map), kx = CELL_CSS / cell.w, ky = CELL_CSS / cell.h, bag = assetsOf(manifest), cols = typeof map["cols"] === "number" ? map["cols"] : 0;
  const draw = (id: string, n: number | null | undefined, cls: string): string => {
    const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, id) ? bag[id] : undefined, id, pic.w, pic.h, cell);
    return pic === undefined || asset === null || typeof n !== "number" ? "" : frame(pic, asset.sheet, n, kx, ky, cls);
  };
  const tiles = (above: boolean): string => layersOf(map).map((l) => (l.visible && l.aboveUnits === above ? draw(l.tileset ?? "", l.tiles[r * cols + c], "pic") : "")).join("");
  const unit = unitId === null ? undefined : Object.values(files).find((d) => isObj(d) && d["id"] === unitId && typeof d["sprite"] === "string"), sprite = isObj(unit) && typeof unit["sprite"] === "string" ? unit["sprite"] : "";
  const pic = Object.hasOwn(pics, sprite) ? pics[sprite] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, sprite) ? bag[sprite] : undefined, sprite, pic.w, pic.h, cell), pick = asset === null ? null : pickClip(asset, "idle", "S");
  return `${tiles(false)}${pick === null ? "" : draw(sprite, pick.clip?.frames[0] ?? pick.frame, "tall")}${tiles(true)}`;
}
```

### `tests/tools/f3a-pictures.test.ts` (new)

The whole file at `605fc5de` (93 lines, git blob `5046ecc5ce60a484ed1d78b20031097873c7aca8`, sha256 `4c23d14d798e69fdd32c621a24b1453b7dcd984b32587b6ed7142e23d09c07cb`):

```ts
import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { asWrites } from "../../src/editor/project/save.ts";
import { buildDrawList, fitView } from "../../src/runtime/render/index.ts";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { build } from "../../tools/maker/build.ts";
import { cellPictures, loadPictures } from "../../tools/maker/map-pictures.ts";
import { commitWrites, memoryStore, templatePicture, withPictures } from "../../tools/maker/store.ts";
import { assetOf, cellOf, picturesFor } from "../../tools/play-stage/art.ts";
import { createPlay, fit as fitBoard, pixelsOf } from "../../tools/play-stage/board.ts";
import { floorS } from "../../tools/play-stage/camera-touch.ts";
import { ROOT } from "../../tools/play-stage/build.ts";
import { sourceOf } from "../../tools/play-stage/looks.ts";
import { readPicture } from "../../tools/play-stage/picture.ts";
import { bundledFiles, openProject } from "../../tools/play-stage/project.ts";
import { demoDocs, U } from "./demo-fixture.ts";
type Obj = Record<string, unknown>;
const pic = (name: string): Uint8Array => new Uint8Array(readFileSync(new URL(`../../fixtures/pictures/${name}`, import.meta.url)));
const TILES = pic("tiles-32.png"), BODY = pic("unit-32x48.png"), T = "asset_ded6e9bb2d31f627", B = "asset_269ca579dd2c1e9b", MAP = "maps/map_01JDAM00000000000000000001.json";
const credit = { author: "RaiKynn", license: "LicenseRef-TileEngine-Own", source: "own, procedural", aiGenerated: false };
/** The demo fixture with the two fixture pictures: a 32 px tileset on the ground layer, the Knight's 32 × 48 sprite, and map.tile 32. Fixture-only. */
function pictured(tile: unknown = { w: 32, h: 32 }): Record<string, unknown> {
  const files = structuredClone(bundledFiles()) as Record<string, Obj>, root = files["project.json"] as Obj, project = root["project"] as Obj, map = files[MAP] as Obj, n = (map["cols"] as number) * (map["rows"] as number);
  project["assets"] = { [T]: { kind: "tileset", name: "tiles", ext: "png", origin: { kind: "upload", fileName: "tiles-32.png" }, credit, tile: { w: 32, h: 32 }, grid: { columns: 2, rows: 1 }, tileProps: { "1": { anim: "water" } }, clips: [{ name: "water", frames: [1, 0], ms: [300, 300] }] }, [B]: { kind: "sprite", name: "knight", ext: "png", origin: { kind: "upload", fileName: "unit-32x48.png" }, credit, frame: { w: 32, h: 48 }, clips: [{ name: "idle-down", frames: [1, 0], fps: 4 }] } };
  Object.assign(map, { tile, layers: [{ id: "ground", tileset: T, aboveUnits: false, visible: true, tiles: Array.from({ length: n }, (_, i) => (i === 7 ? 1 : 0)) }] });
  (files[`units/${U.knight}.json`] as Obj)["sprite"] = B;
  return files;
}
const read = (dir: string, file: string): unknown => JSON.parse(readFileSync(join(ROOT, dir, "demo.tileproj", file), "utf8"));
const sizes = [{ assetId: B, w: 64, h: 48 }, { assetId: T, w: 64, h: 32 }];
test("tile size: map.tile, then settings.tileSize, then DSK A3's 16 (the demo has neither)", () => {
  const settings = (n: unknown): Obj => ({ project: { settings: { tileSize: n } } });
  assert.deepEqual(cellOf(settings(48), { tile: { w: 32, h: 24 } }), { w: 32, h: 24, from: "map" });
  assert.deepEqual(cellOf(settings(48), { tile: null }), { w: 48, h: 48, from: "settings" });
  assert.deepEqual(cellOf(settings(0), { tile: { w: 32 } }), { w: 16, h: 16, from: "fallback" });
  for (const dir of ["fixtures", "data/templates"]) assert.deepEqual(cellOf(read(dir, "project.json"), read(dir, MAP)), { w: 16, h: 16, from: "fallback" }, dir);
  assert.deepEqual(readdirSync(join(ROOT, "data/templates/demo.tileproj")).includes("assets"), false);
});
test("no pictures: the demo's Test is today's (16 px cells, today's placeholder pixels and layers, nothing to load)", () => {
  const docs = demoDocs(), play = createPlay(docs), scene = play.scene();
  assert.deepEqual([picturesFor(docs.manifest, docs.map, docs.sprites ?? {}).length, scene.tileW, scene.tileH, play.cell.from, scene.layers[0]?.tileset, play.pictures([])], [0, 16, 16, "fallback", "play:ground", []]);
  assert.ok(play.pixels === pixelsOf && play.scene().layers === scene.layers, "today's placeholder pixels, and one layers array (the scene cache holds)");
});
test("fixture pictures: Test reads the tileset and the Knight's tall sprite at 32 px from map.tile, and the sprite overlaps the row above", () => {
  const opened = openProject(pictured()), docs = opened.docs ?? assert.fail(opened.error ?? "no docs"), play = createPlay(docs);
  assert.deepEqual(picturesFor(docs.manifest, docs.map, docs.sprites ?? {}), [{ assetId: B, file: `assets/${B}.png`, tiles: false }, { assetId: T, file: `assets/${T}.png`, tiles: true }]);
  for (const [bytes, w, h] of [[TILES, 64, 32], [BODY, 64, 48]] as const) assert.deepEqual(readPicture(bytes), { ok: true, ext: "png", w, h });
  assert.deepEqual(play.pictures(sizes), []);
  const scene = play.scene(), knight = scene.units.find((u) => u.id.startsWith(U.knight));
  assert.deepEqual([scene.tileW, scene.tileH, scene.layers[0]?.tileset, scene.layers[0]?.tiles[7], scene.layers[1]?.tileset, play.scene().layers === scene.layers], [32, 32, T, 1, "play:canopy", true]);
  assert.deepEqual([scene.assets[T]?.sheet, scene.assets[T]?.tileProps, knight?.sprite, scene.assets[B]?.sheet, scene.assets[B]?.clips?.[0]?.name], [{ id: T, columns: 2, fw: 32, fh: 32 }, { "1": { anim: "water" } }, B, { id: B, columns: 2, fw: 32, fh: 48 }, "idle-down"]);
  for (const id of ["play:reach-player", "play:fx", "play:link-stairs"]) assert.deepEqual([play.pixels(id)?.w, play.pixels(id)?.h], [(pixelsOf(id)?.w ?? 0) * 2, 32], id);
  play.focus(knight?.id ?? "");
  const reach = play.scene().overlays[0];
  assert.deepEqual([reach?.sheet.fw, reach?.sheet.fh, (reach?.x ?? 1) % 32, (reach?.y ?? 1) % 32, scene.assets["play:fx"]?.sheet.fw, play.looks.light.tileW], [32, 32, 0, 0, 32, 32]);
  assert.deepEqual([fitBoard(1170, 1956, 6, 9, 3, play.cell).s, fitBoard(1170, 1956, 6, 9, 3).s, floorS(3, play.cell), floorS(3)], [6, 12, 5, 9]);
  const link = createSceneLink(sourceOf(() => undefined)), fit = fitView(192, 288, 1, 32, 32), cmds = buildDrawList(link.scene(scene, { tMs: 0, stepMs: 16 }), fit, { x: 0, y: 0, devX: 0, devY: 0 }, 0, 16).cmds, at = knight?.at ?? { c: -1, r: -1 };
  const body = cmds.find((c) => c.sheet === B), tile = cmds.find((c) => c.sheet === T);
  assert.deepEqual([body?.dh, (body?.dy ?? 0) + (body?.dh ?? 0), tile?.dw, tile?.dh, (body?.dy ?? 0) < at.r * 32], [48, (at.r + 1) * 32, 32, 32, true], "the 48 px sprite stands on its row and reaches into the row above");
});
test("a picture whose meta can't be drawn is named, and the placeholder stays", () => {
  const opened = openProject(pictured()), play = createPlay(opened.docs ?? assert.fail(opened.error ?? "no docs"));
  assert.deepEqual([play.pictures([{ assetId: T, w: 16, h: 16 }, { assetId: B, w: 64, h: 48 }]), play.scene().layers[0]?.tileset], [[T], "play:ground"]);
  assert.deepEqual([assetOf({ kind: "tileset", tile: { w: 32 }, grid: { margin: 1 } }, T, 64, 32, cellOf({}, {})), assetOf({ kind: "tileset" }, T, 64, 32, cellOf({}, { tile: { w: 32, h: 32 } }))?.sheet], [null, { id: T, columns: 2, fw: 32, fh: 32 }]);
});
test("maker map: cells draw tile and sprite pictures scaled to the 48 px cell, the tall sprite pinned to the cell bottom; no picture → today's cell", async () => {
  const store = memoryStore(), files = Object.fromEntries(Object.entries(pictured()).map(([k, v]) => [k, JSON.stringify(v)])), parsed = pictured() as never, map = pictured()[MAP] as Obj;
  assert.deepEqual([await loadPictures(store, "p/", files, (b) => `blob:none-${b.size}`), cellPictures(parsed, map, 0, 8, U.knight)], [0, ""]);
  await Promise.all([store.writeBytes(`p/assets/${T}.png`, TILES), store.writeBytes(`p/assets/${B}.png`, BODY)]);
  assert.equal(await loadPictures(store, "p/", files, (b) => `blob:pic-${b.size}`), 2);
  const html = cellPictures(parsed, map, 1, 1, U.knight);
  assert.match(html, new RegExp(`^<i class="pic" style="width:48px;height:48px;background:url\\(blob:pic-${TILES.length}\\) -48px -0px / 96px 48px no-repeat"></i><i class="tall" style="width:48px;height:72px;background:url\\(blob:pic-${BODY.length}\\) -48px -0px / 96px 72px no-repeat"></i>$`));
  assert.equal(cellPictures(parsed, map, 0, 0, null).includes("tall"), false);
  assert.match(readFileSync(join(ROOT, "tools/maker/app.css"), "utf8"), /\.cell \.pic, \.cell \.tall \{ position: absolute; bottom: -1px; pointer-events: none;/);
});
test("templates are binary-safe: the build copies a picture byte for byte, and a new project writes it as bytes before project.json", async () => {
  const src = mkdtempSync(join(tmpdir(), "f3a-src-")), out = mkdtempSync(join(tmpdir(), "f3a-out-"));
  for (const dir of ["src", "tools", "data", "fixtures", "behaviour-library"]) cpSync(join(ROOT, dir), join(src, dir), { recursive: true });
  mkdirSync(join(src, "data/templates/demo.tileproj/assets"));
  cpSync(join(ROOT, "fixtures/pictures/tiles-32.png"), join(src, `data/templates/demo.tileproj/assets/${T}.png`));
  build(out, "a".repeat(40), src);
  const stamp = readdirSync(join(out, "maker")).find((n) => n !== "index.html") ?? "", key = `templates/demo.tileproj/assets/${T}.png`;
  assert.deepEqual([new Uint8Array(readFileSync(join(out, "maker", stamp, key))), (JSON.parse(readFileSync(join(out, "maker", stamp, "templates/files.json"), "utf8")) as { files: string[] }).files.includes(key)], [TILES, true]);
  assert.deepEqual([templatePicture(key), templatePicture("templates/demo.tileproj/project.json"), templatePicture("templates/unit.json")], [true, false, false]);
  const store = memoryStore(), writes = withPictures({ [`assets/${T}.png`]: TILES }, asWrites({ "project.json": "{}", [MAP]: "{}" }));
  assert.deepEqual([writes.map((w) => w.path), await commitWrites(store, "n/", writes)], [[`assets/${T}.png`, MAP, "project.json"], { ok: true }]);
  assert.deepEqual(new Uint8Array(await (await store.readBlob(`n/assets/${T}.png`))?.arrayBuffer() ?? new ArrayBuffer(0)), TILES);
  for (const re of [/for \(const path of body\.files\.filter\(\(f\) => typeof f !== "string" \|\| !templatePicture\(f\)\)\) \{/, /templatePicture\(f\)\)\) pics\[[^\]]+\]\[[^\]]+\] = await bytesOf\(path\);/, /return new Uint8Array\(await got\.arrayBuffer\(\)\);/]) assert.match(readFileSync(join(ROOT, "tools/maker/home.ts"), "utf8"), re);
  for (const dir of [src, out]) rmSync(dir, { recursive: true });
});
```

### `tools/maker/app.css` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 8c90198..b365618 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -43,6 +43,7 @@ input.name-field { width: 100%; box-sizing: border-box; min-height: 48px; border
 .cell { position: relative; box-sizing: border-box; width: 48px; height: 48px; min-width: 48px; min-height: 48px; padding: 2px; border: 1px solid var(--line); color: var(--ink); font-size: 11px; font-weight: 700; line-height: 1.1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
 .grid.off .cell { border-color: transparent; } .cell.on { outline: 3px solid var(--accent); outline-offset: -3px; } .t-floor { background: var(--surface); } .t-water { background: var(--accent-soft); } .t-wall { background: var(--line); } .t-other { background: var(--surface-2); }
 .cell .who, .cell .pill { font-size: 10px; font-weight: 800; } .pill { border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--ink); padding: 1px 3px; }
+.cell .pic, .cell .tall { position: absolute; bottom: -1px; pointer-events: none; image-rendering: pixelated; } .cell .pic { left: -1px; } .cell .tall { left: 50%; transform: translateX(-50%); } .cell .pic ~ span:not(.star), .cell .tall ~ span:not(.star) { position: relative; }
 .cell .star { position: absolute; top: 0; left: 1px; font-size: 10px; font-weight: 800; line-height: 1.2; color: var(--ink); background: var(--surface); }
 .ability { max-width: 100%; }
 .ability summary { min-height: 48px; max-width: 100%; display: block; }
```

The whole file at `605fc5de` (93 lines, git blob `b365618aee8a8b114df14460a4f6f3c5115bd7fd`, sha256 `c529e90af546c15a3dae444207957e94f40bc10f2a32dbeb59e1b61d2bf395f3`):

```css
.app { height: 100dvh; min-height: 100dvh; background: var(--bg); color: var(--ink); display: flex; flex-direction: column; }
.app[hidden] { display: none; }
.topbar { min-height: var(--header-h); display: flex; align-items: center; gap: 8px; padding: 10px 16px 8px; background: var(--surface); border-bottom: 1px solid var(--line); }
.topbar h1 { flex: 1; margin: 0; font-size: 1.05rem; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.body { flex: 1; min-height: 0; overflow: auto; padding: 16px 16px calc(20px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; gap: 12px; }
.card, .choice { display: flex; align-items: center; gap: 10px; min-height: 72px; padding: 12px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); box-shadow: var(--shadow); text-align: left; color: var(--ink); }
.card-hit { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 4px; flex: 1; min-height: 48px; background: transparent; color: var(--ink); border: 0; box-shadow: none; padding: 0; text-align: left; }
.choice[aria-pressed="true"] { background: var(--accent-soft); border: 2px solid var(--accent); }
.card .grow, .choice { flex: 1; }
.card .grow { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
.name { font-weight: 700; font-size: 16px; }
.sub, .hint { margin: 0; color: var(--muted); font-size: 0.82rem; line-height: 1.4; }
.btn { min-height: 48px; min-width: 48px; border-radius: 14px; border: 2px solid transparent; padding: 0 14px; font-weight: 700; background: var(--accent); color: var(--accent-ink); }
.btn.ghost { background: var(--surface); border-color: var(--line); color: var(--ink); }
.btn.soon, .btn:disabled { background: var(--soon); color: var(--soon-ink); border-color: transparent; }
.btn.danger { background: var(--danger-soft); color: var(--danger); border-color: var(--danger-line); }
.btn.icon { width: 48px; padding: 0; background: var(--surface); border-color: var(--line); color: var(--ink); }
.badge { display: inline-flex; padding: 3px 9px; border-radius: 999px; border: 1.5px solid var(--warn-line); background: var(--warn-soft); color: var(--warn); font-size: 0.78rem; font-weight: 800; }
.banner { margin: 0; padding: 12px; border-radius: var(--radius); background: var(--warn-soft); border: 1px solid var(--warn-line); color: var(--warn); font-weight: 700; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.banner.bad { background: var(--danger-soft); border-color: var(--danger-line); color: var(--danger); }
.toast { position: fixed; left: 16px; right: 16px; bottom: calc(16px + env(safe-area-inset-bottom)); display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border-radius: 14px; background: var(--ink); color: var(--bg); font-weight: 650; }
.toast .btn { background: transparent; color: var(--bg); border-color: transparent; }
.scrim { position: fixed; inset: 0; z-index: 5; background: var(--scrim); display: flex; align-items: flex-end; justify-content: center; }
.sheet { width: min(390px, 100%); max-height: 85vh; overflow: auto; background: var(--surface); color: var(--ink); border-radius: 16px 16px 12px 12px; box-shadow: var(--sheet-shadow); padding: 16px; display: flex; flex-direction: column; gap: 10px; }
.sheet h2, .project h2 { margin: 0; font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.25; }
input.name-field { width: 100%; box-sizing: border-box; min-height: 48px; border: 2px solid var(--line); border-radius: 12px; padding: 0 12px; background: var(--surface); color: var(--ink); }
.test-wrap { margin-top: auto; padding-top: 24px; }
.test-wrap .btn { width: 100%; min-height: 56px; }
.dot { display: inline-block; width: 8px; height: 8px; margin-left: 6px; border-radius: 999px; background: var(--accent); }
.project .sheet { position: static; width: auto; max-height: none; box-shadow: none; padding: 0; border-radius: 0; background: transparent; }
.project .sheet p { margin: 0; }
.project .sheet { flex-shrink: 0; }
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
@media (min-width: 421px) {
  body { min-height: 100dvh; display: grid; place-items: center; }
  .app { width: 390px; height: 844px; min-height: 0; border-radius: 28px; overflow: hidden; box-shadow: var(--frame-shadow); }
  .toast { position: absolute; }
}
@media (max-width: 420px) {
  .app { border-radius: 0; height: 100dvh; }
}
.topbar.wrap { flex-wrap: wrap; } .topbar.wrap h1 { flex: 1 1 auto; min-width: 8.5rem; max-width: 100%; } .stage-row { width: 100%; min-height: 48px; flex: none; } .grid { display: grid; width: max-content; }
.cell { position: relative; box-sizing: border-box; width: 48px; height: 48px; min-width: 48px; min-height: 48px; padding: 2px; border: 1px solid var(--line); color: var(--ink); font-size: 11px; font-weight: 700; line-height: 1.1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
.grid.off .cell { border-color: transparent; } .cell.on { outline: 3px solid var(--accent); outline-offset: -3px; } .t-floor { background: var(--surface); } .t-water { background: var(--accent-soft); } .t-wall { background: var(--line); } .t-other { background: var(--surface-2); }
.cell .who, .cell .pill { font-size: 10px; font-weight: 800; } .pill { border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--ink); padding: 1px 3px; }
.cell .pic, .cell .tall { position: absolute; bottom: -1px; pointer-events: none; image-rendering: pixelated; } .cell .pic { left: -1px; } .cell .tall { left: 50%; transform: translateX(-50%); } .cell .pic ~ span:not(.star), .cell .tall ~ span:not(.star) { position: relative; }
.cell .star { position: absolute; top: 0; left: 1px; font-size: 10px; font-weight: 800; line-height: 1.2; color: var(--ink); background: var(--surface); }
.ability { max-width: 100%; }
.ability summary { min-height: 48px; max-width: 100%; display: block; }
details.ability:not([open]) > :not(summary) { display: none; }
.toast.above { top: 16px; bottom: auto; z-index: 6; }
.dock { display: flex; flex-direction: column; gap: 8px; padding: 8px 16px calc(8px + env(safe-area-inset-bottom)); background: var(--surface); border-top: 1px solid var(--line); }
.chip { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; padding: 6px 10px; border-radius: 999px; background: var(--accent-soft); color: var(--ink); font-size: 0.78rem; font-weight: 600; }
input.knob { box-sizing: border-box; display: block; width: 100%; height: 48px; min-height: 48px; min-width: 48px; accent-color: var(--accent); }
.reach-grid { display: grid; grid-template-columns: repeat(7, 36px); grid-template-rows: repeat(7, 16px); gap: 2px; width: 264px; height: 124px; flex: none; align-self: flex-start; }
.reach-grid span { width: 36px; height: 16px; min-height: 16px; overflow: hidden; border-radius: 3px; background: var(--surface-2); color: var(--ink); font-size: 8px; line-height: 16px; text-align: center; }
.reach-grid span.on { background: var(--accent-soft); color: var(--ink); }
button.card.ability-add { flex-direction: column; align-items: flex-start; }
.spin { width: 18px; height: 18px; margin-right: 8px; border: 2px solid var(--line); border-top-color: var(--ink); border-radius: 999px; display: inline-block; vertical-align: middle; animation: spin 0.8s linear infinite; } @keyframes spin { to { transform: rotate(360deg); } }
.pick { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 14px; border-radius: 999px; border: 2px solid var(--line); background: var(--surface); color: var(--ink); font-weight: 700; font-size: 0.9rem; }
.pick[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 2px var(--surface), 0 0 0 4px var(--accent); }
.pick:has(.sw) { padding: 0 14px 0 8px; }
.sw { width: 28px; height: 28px; border-radius: 8px; border: 1px solid var(--line); flex: none; }
.ico { width: 24px; height: 24px; flex: none; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vertical-align: middle; }
.btn > .ico { margin: -2px 6px 0 -2px; }
.btn.icon > .ico { margin: 0; }
.thumb { box-sizing: border-box; width: 48px; height: 48px; border-radius: 8px; flex: none; display: grid; place-items: center; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); }
.float { position: relative; height: 0; }
.undo-chip { position: absolute; z-index: 4; left: 12px; bottom: calc(8px + env(safe-area-inset-bottom)); min-height: 48px; padding: 4px; border: 0; background: transparent; }
.undo-chip > span { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 14px; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); box-shadow: var(--shadow); font-weight: 700; color: var(--ink); }
.seg-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; }
.seg { display: inline-flex; align-items: center; flex: none; height: 40px; box-sizing: border-box; border: 1px solid var(--seg-line); border-radius: 12px; background: var(--surface); }
.seg-opt { min-height: 48px; margin: -5px 0; padding: 0; border: 0; background: transparent; color: var(--ink); font-weight: 700; }
.seg-opt > span { display: inline-flex; align-items: center; height: 30px; margin: 0 4px; padding: 0 12px; border-radius: 8px; }
.seg-opt[aria-pressed="true"] > span { background: var(--accent); color: var(--accent-ink); }
.eyebrow { margin: 4px 0 0; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
.grabber { flex: none; width: 40px; height: 4px; border-radius: 999px; background: var(--line); align-self: center; }
.sheet-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.sheet-head.bare { justify-content: flex-end; }
.list-row { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 0 4px; border: 0; border-bottom: 1px solid var(--line); border-radius: 0; background: transparent; color: var(--ink); font-weight: 700; text-align: left; }
.list-row > .ico, .list-row > .slot, .card > .ico { width: 24px; color: var(--muted); }
.list-row .grow { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.list-row .meta { color: var(--muted); font-size: 0.82rem; font-weight: 600; }
.pair { display: flex; align-items: center; gap: 8px; }
[data-sheet="game-menu"] .stage-row { display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 0 4px; border: 0; border-bottom: 1px solid var(--line); border-radius: 0; background: transparent; color: var(--ink); text-align: left; }
[data-sheet="game-menu"] .stage-row > .ico { margin: 0; color: var(--muted); }
.topbar .btn.icon.bare { border-color: transparent; }
.topbar h1 .switch { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; min-height: 48px; padding: 0; border: 0; background: transparent; color: var(--ink); font: inherit; }
.switch > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hero { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px; border-radius: var(--radius); background: var(--hero); color: var(--hero-ink); box-shadow: var(--shadow); }
.hero h2 { max-width: 100%; margin: 0; font-size: 1.35rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hero .eyebrow, .hero-line { margin: 0; color: var(--hero-ink); }
.hero .btn { background: var(--surface); color: var(--ink); }
```

### `tools/maker/build.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/maker/build.ts b/tools/maker/build.ts
index f57cc55..a27b150 100644
--- a/tools/maker/build.ts
+++ b/tools/maker/build.ts
@@ -4,10 +4,11 @@ import { dirname, join } from "node:path";
 import { fileURLToPath } from "node:url";
 import { ROOT, build as playBuild, refuse, release, sha, toJs } from "../play-stage/build.ts";
 const ENTRY = "tools/maker/home.ts";
-const collect = (root: string, dev: boolean): Map<string, string> => {
-  const bag = new Map<string, string>(), seen = new Set<string>(), temps: string[] = [];
+/** Templates are copied as bytes (pictures stay binary-safe); everything else is text. */
+const collect = (root: string, dev: boolean): Map<string, string | Buffer> => {
+  const bag = new Map<string, string | Buffer>(), seen = new Set<string>(), temps: string[] = [];
   const walk = (rel: string): void => { if (seen.has(rel)) return; seen.add(rel); const raw = readFileSync(join(root, rel === "tools/maker/catalogue.json" ? "behaviour-library/behaviours.json" : rel), "utf8"); if (rel.endsWith(".json")) bag.set(`${rel}.js`, `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}`); else bag.set(rel.replace(/\.ts$/, ".js"), toJs(rel, dev ? raw : release(raw, rel), walk)); };
-  const walkDir = (dir: string, rel: string): void => { for (const name of readdirSync(dir).sort()) { const path = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(path).isDirectory()) walkDir(path, next); else { const key = `templates/${next}`; bag.set(key, readFileSync(path, "utf8")); temps.push(key); } } };
+  const walkDir = (dir: string, rel: string): void => { for (const name of readdirSync(dir).sort()) { const path = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(path).isDirectory()) walkDir(path, next); else { const key = `templates/${next}`; bag.set(key, readFileSync(path)); temps.push(key); } } };
   walk(ENTRY); bag.set("tokens.css", readFileSync(join(root, "tools/maker/tokens.css"), "utf8")); bag.set("app.css", readFileSync(join(root, "tools/maker/app.css"), "utf8")); walkDir(join(root, "data/templates"), ""); bag.set("templates/files.json", `${JSON.stringify({ files: temps }, null, 2)}\n`); return bag;
 };
 /** `<out>/maker/index.html` is the only unstamped file. The stamp is 12 hex chars of the sorted path+sha list. */
@@ -15,7 +16,7 @@ export function build(out: string, commit: string, root: string = ROOT, dev = fa
   if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error("build: commit must be a full 40-character sha");
   const bag = collect(root, dev), names = [...bag.keys()].sort(), stamp = sha(names.map((name) => `${name} ${sha(bag.get(name) ?? "")}`).join("\n")).slice(0, 12);
   const maker = join(out, "maker"), dir = join(maker, stamp);
-  if (existsSync(dir) && names.some((name) => !existsSync(join(dir, name)) || readFileSync(join(dir, name), "utf8") !== (bag.get(name) ?? ""))) throw new Error(`build: maker/${stamp} already exists with different files`);
+  if (existsSync(dir) && names.some((name) => !existsSync(join(dir, name)) || !readFileSync(join(dir, name)).equals(Buffer.from(bag.get(name) ?? "")))) throw new Error(`build: maker/${stamp} already exists with different files`);
   mkdirSync(dir, { recursive: true });
   for (const name of names) { const dest = join(dir, name); mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, bag.get(name) ?? ""); }
   const html = readFileSync(join(root, "tools/maker/index.html"), "utf8").replaceAll("__STAMP__", stamp);
```

The whole file at `605fc5de` (37 lines, git blob `a27b15082a527fa05f63ae099dd97d0e6eadecd4`, sha256 `33fcd5151c6ec122d34f5efd9ed038a51dcfc97f59ca1ae76578d1470ff59cfe`):

```ts
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT, build as playBuild, refuse, release, sha, toJs } from "../play-stage/build.ts";
const ENTRY = "tools/maker/home.ts";
/** Templates are copied as bytes (pictures stay binary-safe); everything else is text. */
const collect = (root: string, dev: boolean): Map<string, string | Buffer> => {
  const bag = new Map<string, string | Buffer>(), seen = new Set<string>(), temps: string[] = [];
  const walk = (rel: string): void => { if (seen.has(rel)) return; seen.add(rel); const raw = readFileSync(join(root, rel === "tools/maker/catalogue.json" ? "behaviour-library/behaviours.json" : rel), "utf8"); if (rel.endsWith(".json")) bag.set(`${rel}.js`, `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}`); else bag.set(rel.replace(/\.ts$/, ".js"), toJs(rel, dev ? raw : release(raw, rel), walk)); };
  const walkDir = (dir: string, rel: string): void => { for (const name of readdirSync(dir).sort()) { const path = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(path).isDirectory()) walkDir(path, next); else { const key = `templates/${next}`; bag.set(key, readFileSync(path)); temps.push(key); } } };
  walk(ENTRY); bag.set("tokens.css", readFileSync(join(root, "tools/maker/tokens.css"), "utf8")); bag.set("app.css", readFileSync(join(root, "tools/maker/app.css"), "utf8")); walkDir(join(root, "data/templates"), ""); bag.set("templates/files.json", `${JSON.stringify({ files: temps }, null, 2)}\n`); return bag;
};
/** `<out>/maker/index.html` is the only unstamped file. The stamp is 12 hex chars of the sorted path+sha list. */
export function build(out: string, commit: string, root: string = ROOT, dev = false): string {
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error("build: commit must be a full 40-character sha");
  const bag = collect(root, dev), names = [...bag.keys()].sort(), stamp = sha(names.map((name) => `${name} ${sha(bag.get(name) ?? "")}`).join("\n")).slice(0, 12);
  const maker = join(out, "maker"), dir = join(maker, stamp);
  if (existsSync(dir) && names.some((name) => !existsSync(join(dir, name)) || !readFileSync(join(dir, name)).equals(Buffer.from(bag.get(name) ?? "")))) throw new Error(`build: maker/${stamp} already exists with different files`);
  mkdirSync(dir, { recursive: true });
  for (const name of names) { const dest = join(dir, name); mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, bag.get(name) ?? ""); }
  const html = readFileSync(join(root, "tools/maker/index.html"), "utf8").replaceAll("__STAMP__", stamp);
  writeFileSync(join(maker, "index.html"), html);
  for (const name of readdirSync(maker)) if (name !== stamp && name !== "index.html") rmSync(join(maker, name), { recursive: true });
  const playRoot = join(out, "play-stage"); playBuild(join(playRoot, stamp), commit, root, dev);
  for (const name of readdirSync(playRoot)) if (name !== stamp) rmSync(join(playRoot, name), { recursive: true });
  const files: Record<string, string> = { "maker/index.html": sha(html) }; for (const name of names) files[`maker/${stamp}/${name}`] = sha(bag.get(name) ?? "");
  const body = `${JSON.stringify({ commit, node: process.versions.node, entry: "index.html", files }, null, 2)}\n`;
  writeFileSync(join(out, "build.json"), body); return body;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2], asked = process.argv[3];
  if (out === undefined) { console.error("usage: node tools/maker/build.ts <out folder> [commit, which must be HEAD]"); process.exit(1); }
  const head = String(execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8", cwd: ROOT })).trim(), dirty = String(execFileSync("git", ["status", "--porcelain", "--untracked-files=no"], { encoding: "utf8", cwd: ROOT })), why = refuse(head, asked, dirty);
  if (why !== null) { console.error(why); process.exit(1); }
  build(out, asked ?? head);
}
```

### `tools/maker/home.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 380cca3..23b697c 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -16,7 +16,8 @@ import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
 import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
 import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen } from "./stage.ts";
-import { commitWrites, makerStore, movePrefix, readTree, type MakerStore } from "./store.ts";
+import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
+import { loadPictures } from "./map-pictures.ts";
 import { backScreen, launchTest, openSaved, type AimAt, type Next, type PlayReady } from "./test-launch.ts";
 import { startMatch } from "../play-stage/page.ts";
 import { ENGINE_VERSION } from "../../src/index.ts";
@@ -84,6 +85,7 @@ function landOn(id: string, files: DocText, stage: string | null): boolean {
   }
   state.stageId = first;
   bindStage(first, id);
+  mapPictures(id, files);
   menuSet("none");
   state.screen = "stage";
   return true;
@@ -151,7 +153,7 @@ function keepStage(stage: string): void {
   gate = gate.then(() => live.write(path, stage)).catch(fail);
 }
 async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); paint(); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
-async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), asWrites(stampNew(templates[state.tpl], state.name, id, nowIso()))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
+async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), withPictures(pics[state.tpl], asWrites(stampNew(templates[state.tpl], state.name, id, nowIso())))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
 async function rename(): Promise<void> { if (store === null || state.menu === null) return; const err = checkName(state.name); if (err !== null) { say(err); return; } const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } if (rowFrom(state.menu, parsed.files).readOnly) { say("Made with a newer TileEngine. Open only."); return; } const plan = planSave(text, renameTo(text, state.name), storedRev(parsed.files), nowIso()); if (!plan.ok) { say(plan.message); return; } const got = await commitWrites(store, prefix(state.menu), plan.writes); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
 async function copy(): Promise<void> { if (store === null || state.menu === null) return; const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const id = projectId(Date.now(), bytes()), from = prefix(state.menu), bins: { path: string; bytes: Uint8Array }[] = []; for (const name of await store.list(`${from}assets/`)) { const blob = await store.readBlob(`${from}assets/${name}`); if (blob !== null) bins.push({ path: `assets/${name}`, bytes: new Uint8Array(await blob.arrayBuffer()) }); } const got = await commitWrites(store, prefix(id), [...bins, ...asWrites(duplicate(text, id, nowIso(), state.rows.map((row) => row.name)))]); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
 async function remove(): Promise<void> { if (store === null || state.menu === null) return; const id = state.menu; await movePrefix(store, prefix(id), prefix(id, true)); toastId = id; state.toast = "Deleted · Undo"; state.screen = "home"; window.clearTimeout(timer); timer = window.setTimeout(() => { state.toast = null; paint(); }, 6000); await refresh(); paint(); }
@@ -342,12 +344,24 @@ function closeBuild(): void {
   forgetBuild();
   paint();
 }
+const pics: Record<"demo" | "empty", Record<string, Uint8Array>> = { demo: {}, empty: {} };
+function mapPictures(id: string, files: DocText): void {
+  if (store === null) return;
+  void loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
+}
+/** A template picture, fetched as bytes (never as text). */
+const bytesOf = async (path: string): Promise<Uint8Array> => {
+  const got = await fetch(new URL(`../../${path}`, import.meta.url));
+  if (!got.ok) return Promise.reject(new Error(`Can't open: ${path}`));
+  return new Uint8Array(await got.arrayBuffer());
+};
 async function boot(): Promise<void> {
   paint();
   try { if (navigator.storage?.getDirectory === undefined) throw new Error(OPFS); store = makerStore(await navigator.storage.getDirectory()); } catch { state.screen = "fatal"; state.banner = OPFS; paint(); return; }
   try {
     const listed = await fetch(new URL("../../templates/files.json", import.meta.url)); if (!listed.ok) throw new Error("Can't open: templates/files.json"); const body = await listed.json() as { files?: unknown }; if (!Array.isArray(body.files)) throw new Error("Can't open: templates/files.json");
-    const demo: Record<string, string> = {}, empty: Record<string, string> = {}; for (const path of body.files) { if (typeof path !== "string") throw new Error("Can't open: templates/files.json"); const got = await fetch(new URL(`../../${path}`, import.meta.url)); if (!got.ok) throw new Error(`Can't open: ${path}`); const text = await got.text(); if (path.endsWith("/setup.ability.json")) { const parsed = parseProject({ "setups/setup.ability.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberAbility(parsed.files["setups/setup.ability.json"]); continue; } if (path.endsWith("/setup.talk.json")) { const parsed = parseProject({ "setups/setup.talk.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberTalk(parsed.files["setups/setup.talk.json"]); continue; } if (path.endsWith("/setup.rule.json")) { const parsed = parseProject({ "setups/setup.rule.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberRule(parsed.files["setups/setup.rule.json"]); rememberLevels(parsed.files["setups/setup.rule.json"]); continue; } if (path.endsWith("/unit.json") && !path.includes(".tileproj/")) { const parsed = parseProject({ "units/unit.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberUnit(parsed.files["units/unit.json"]); continue; } (path.includes("/demo.tileproj/") ? demo : empty)[path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = text; }
+    const demo: Record<string, string> = {}, empty: Record<string, string> = {}; for (const path of body.files.filter((f) => typeof f !== "string" || !templatePicture(f))) { if (typeof path !== "string") throw new Error("Can't open: templates/files.json"); const got = await fetch(new URL(`../../${path}`, import.meta.url)); if (!got.ok) throw new Error(`Can't open: ${path}`); const text = await got.text(); if (path.endsWith("/setup.ability.json")) { const parsed = parseProject({ "setups/setup.ability.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberAbility(parsed.files["setups/setup.ability.json"]); continue; } if (path.endsWith("/setup.talk.json")) { const parsed = parseProject({ "setups/setup.talk.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberTalk(parsed.files["setups/setup.talk.json"]); continue; } if (path.endsWith("/setup.rule.json")) { const parsed = parseProject({ "setups/setup.rule.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberRule(parsed.files["setups/setup.rule.json"]); rememberLevels(parsed.files["setups/setup.rule.json"]); continue; } if (path.endsWith("/unit.json") && !path.includes(".tileproj/")) { const parsed = parseProject({ "units/unit.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberUnit(parsed.files["units/unit.json"]); continue; } (path.includes("/demo.tileproj/") ? demo : empty)[path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = text; }
+    for (const path of body.files.filter((f): f is string => typeof f === "string" && templatePicture(f))) pics[path.includes("/demo.tileproj/") ? "demo" : "empty"][path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = await bytesOf(path);
     templates = { demo, empty }; await refresh(); state.screen = "home"; paint(); await fromUrl();
   } catch (e) { state.screen = "home"; say(e instanceof Error ? e.message : "Can't open: templates"); }
 }
```

The whole file at `605fc5de` (376 lines, git blob `23b697c0ddd30c1bfe65362a464c641156e20c56`, sha256 `3bd58a19be566d289100c80fbc8c22ef19aa4136123b34f7d79017e2805a3f45`):

```ts
import { aimKind } from "../../src/editor/unit/panel.ts";
import { checkName, duplicate, LIVE, prefix, projectId, renameTo, restorePlan, rowBlocked, rowFrom, sortRows, stampNew, storedRev, subline, TRASH, type DocText, type Row } from "../../src/editor/project/home.ts";
import { asWrites, planSave } from "../../src/editor/project/save.ts";
import { parseProject } from "./project-files.ts";
import { gameMenu, menuSet, menuView, sectionSheet, stageSwitcher } from "./game-menu.ts";
import { heroCard, heroOf, type Hero } from "./hero.ts";
import { buildButton, buildSheet, type BuildSheet, type BuildView } from "./build-sheet.ts";
import { icon, thumb } from "./icons.ts";
import { budgetsRow, budgetsTap } from "./budgets.ts";
import { buildGame, playBase } from "./export.ts";
import { bindRooms, roomClick, roomLine, roomSheet, roomTail } from "./rooms.ts";
import { bindUnits, openUnit, rememberUnit, unitClick, unitCount, unitEditing, unitLine, unitPage, unitSheet, unitTail } from "./units.ts";
import { addFind, rememberAbility } from "./add-ability.ts";
import { DEV } from "./dev.ts"; // dev-only
import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen } from "./stage.ts";
import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
import { loadPictures } from "./map-pictures.ts";
import { backScreen, launchTest, openSaved, type AimAt, type Next, type PlayReady } from "./test-launch.ts";
import { startMatch } from "../play-stage/page.ts";
import { ENGINE_VERSION } from "../../src/index.ts";
import { addPicture, artLines, artSheet, dropLayer, hideArt, setArtLines, setArtNote, showArt, uploadBytes } from "./art.ts";
import type { SessionParty, SessionSave } from "../../src/types/core-types.ts";
import type { LinkEvent } from "../../src/rules/session/links.ts";
import { keptLine, readAutosave, writeAutosave } from "./session.ts";
const OPFS = "This browser can't save projects here. Open the app from its web address.";
const amp = String.fromCharCode(38);
const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "stage" | "trash" | "fatal" | "missing"; rows: readonly Row[]; trash: readonly Row[]; banner: string | null; toast: string | null; undo: "room" | "unit" | "rule" | "level" | "effect" | null; tpl: "demo" | "empty"; name: string; menu: string | null; current: string | null; stageId: string | null; files: DocText; rev: number; dirty: boolean; readOnly: boolean; problems: readonly string[] };
const state: State = { screen: "load", rows: [], trash: [], banner: null, toast: null, undo: null, tpl: "demo", name: "My game", menu: null, current: null, stageId: null, files: {}, rev: 0, dirty: false, readOnly: false, problems: [] };
let kept = new Map<string, string>();
let hero: Hero | null = null;
const lastOf = (id: string): string => `tileengine/last/${id}.txt`;
let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle";
const app = (): HTMLElement => { const node = document.querySelector("#app"); if (!(node instanceof HTMLElement)) throw new Error("maker: #app"); return node; };
const nowIso = (): string => new Date().toISOString(), bytes = (): Uint8Array => crypto.getRandomValues(new Uint8Array(16)), say = (m: string): void => { state.banner = m; paint(); };
const fail = (e: unknown): void => say(e instanceof Error ? e.message : "Couldn't save project.json. Your phone may be full. Your last save is safe.");
const go = (act: string): void => { gate = gate.then(() => run(act)).catch(fail); };
const rowHtml = (row: Row): string => { const open = row.error === null, tag = open ? "button" : "div"; return `<article class="card">${thumb("stages")}<${tag} class="grow card-hit"${open ? ` type="button" data-act="open:${row.id}"` : ""}><span class="name">${esc(row.name)}</span><span class="sub">${esc(row.error ?? subline(row, Date.now()))}</span>${row.badge === null ? "" : `<span class="badge">${esc(row.badge)}</span>`}</${tag}><button type="button" class="btn icon" data-act="menu:${row.id}" aria-label="Project menu">${icon("more")}</button>${icon("chevron")}</article>`; };
function sheet(): string {
  if (state.screen === "pick") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Pick a start</h2><button type="button" class="choice" data-act="tpl:demo" aria-pressed="${state.tpl === "demo" ? "true" : "false"}">Demo</button><button type="button" class="choice" data-act="tpl:empty" aria-pressed="${state.tpl === "empty" ? "true" : "false"}">Empty</button><button type="button" class="btn primary" data-act="toname">Continue</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
  if (state.screen === "menu") { const row = state.rows.find((item) => item.id === state.menu), ok = row?.error === null; return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(row?.name ?? "Project")}</h2>${ok ? `<button type="button" class="btn ghost" data-act="askrename">Rename</button><button type="button" class="btn ghost" data-act="duplicate">Duplicate</button>` : ""}<button type="button" class="btn danger" data-act="delete">Delete</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`; }
  if (state.screen !== "name" && state.screen !== "rename") return "";
  return `<div class="scrim"><div class="sheet" role="dialog"><h2>${state.screen === "rename" ? "Rename" : "Name it"}</h2><input class="name-field" data-name value="${esc(state.name)}" aria-label="Game name"><p class="hint">${esc(state.banner ?? "1-40 characters")}</p><button type="button" class="btn primary" data-act="${state.screen === "rename" ? "dore" : "create"}">${state.screen === "rename" ? `${icon("save")}Save name` : "Create"}</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
}
function paint(): void {
  const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
  if (state.screen === "fatal") { root.innerHTML = `<div class="body"><p class="banner bad" role="alert">${esc(OPFS)}</p></div>`; return; }
  if (state.screen === "missing") { root.innerHTML = `<header class="topbar"><h1>Can't open</h1></header><div class="body"><p class="banner bad" role="alert">${esc(state.banner ?? "Can't open this project")}</p><button type="button" class="btn primary" data-act="back">Back to maker</button></div>`; return; }
  if (state.screen === "load") { root.innerHTML = `<header class="topbar"><h1>My games</h1></header><div class="body">${banner}<p>Loading your games…</p></div>`; return; }
  if (state.screen === "stage" && state.current !== null && state.stageId !== null) {
    const edit = unitEditing() ? `<div class="scrim"><div class="sheet">${unitPage(state.files, state.readOnly, state.banner)}</div></div>` : "";
    const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + buildSheet(built);
    const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
    root.innerHTML = stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast;
    return;
  }
  const list = (state.screen === "trash" ? state.trash : state.rows).map((row) => state.screen === "trash" ? `<article class="card"><div class="grow"><div class="name">${esc(row.name)}</div><p class="sub">${esc(row.error ?? "In trash")}</p></div><button type="button" class="btn ghost" data-act="restore:${row.id}">Restore</button></article>` : rowHtml(row)).join("");
  const empty = state.screen === "home" && state.rows.length === 0 ? `<p class="hint">Your games live on this device.</p>` : "", link = state.screen === "home" && state.trash.length > 0 ? `<button type="button" class="btn ghost" data-act="trash">Trash</button>` : "";
  const bar = state.screen === "trash" ? `<header class="topbar"><button type="button" class="btn ghost" data-act="back">${icon("back")}Back</button><h1>Trash</h1></header>` : `<header class="topbar"><h1>My games</h1></header>`;
  const top = state.screen === "trash" || state.rows.length === 0 ? "" : `${heroCard(hero)}<p class="eyebrow">All games</p>`;
  root.innerHTML = `${bar}<div class="body">${banner}${top}${empty}${list}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${link}</div>${sheet()}${toast}`;
}
function menuSheet(stageId: string): string {
  const shown = menuView();
  if (shown === "menu") {
    const row = state.rows.find((item) => item.id === state.current);
    return gameMenu({ name: row?.name ?? "Game", stages: stageRows(state.files).length, units: unitCount(state.files), effects: effectCount(state.files), budgets: budgetsRow(state.files), build: buildButton(building), dirty: state.dirty, readOnly: state.readOnly, resume: resume !== null });
  }
  if (shown === "switch") return stageSwitcher(stageRows(state.files), stageId, state.readOnly, roomTail(state.files, state.readOnly));
  if (shown === "units") return sectionSheet(shown, unitTail(state.files, state.readOnly));
  if (shown === "effects") return sectionSheet(shown, effectsSection(state.files, state.readOnly));
  if (shown === "levels") return sectionSheet(shown, levelsSection(state.files, state.readOnly));
  return "";
}
function landOn(id: string, files: DocText, stage: string | null): boolean {
  const first = stage ?? stageRows(files).find((row) => row.id === kept.get(id))?.id ?? stageRows(files)[0]?.id ?? null;
  if (first === null) {
    state.screen = "missing";
    state.banner = "This game has no stages, so it can't open.";
    paint();
    return false;
  }
  state.stageId = first;
  bindStage(first, id);
  mapPictures(id, files);
  menuSet("none");
  state.screen = "stage";
  return true;
}
async function leaveGame(): Promise<void> {
  rulesShut();
  hideArt();
  menuSet("none");
  forgetBuild();
  state.screen = "home";
  state.banner = null;
  state.problems = [];
  history.pushState(null, "", location.pathname);
  await refresh();
  paint();
}
async function menuAct(which: string): Promise<void> {
  if (which === "close") {
    menuSet("none");
    paint();
    return;
  }
  if (which !== "units" && which !== "effects" && which !== "levels" && !await saveStage()) {
    paint();
    return;
  }
  if (which === "games") return leaveGame();
  menuSet(which);
  paint();
}
async function saveNow(): Promise<void> {
  await saveStage();
  paint();
}
async function refresh(): Promise<void> {
  const live = store;
  if (live === null) return;
  const load = async (dir: string): Promise<readonly Row[]> => {
    const rows: Row[] = [];
    for (const id of (await live.list(dir)).filter((name) => name !== ".deleted")) {
      const text = await readTree(live, `${dir}${id}/`);
      if (Object.keys(text).length === 0) continue;
      const parsed = parseProject(text);
      rows.push(parsed.ok ? rowFrom(id, parsed.files) : rowBlocked(id, parsed.message));
    }
    return sortRows(rows);
  };
  state.rows = await load(LIVE);
  state.trash = await load(TRASH);
  kept = new Map<string, string>();
  for (const row of state.rows) {
    const stage = await live.read(lastOf(row.id));
    if (stage !== null) {
      kept.set(row.id, stage);
    }
  }
  const top = state.rows.find((row) => row.error === null);
  hero = top === undefined ? null : heroOf(top, stageRows(await readTree(live, prefix(top.id))), kept.get(top.id), Date.now());
}
function keepStage(stage: string): void {
  const live = store;
  if (live === null || state.current === null) return;
  const path = lastOf(state.current);
  kept.set(state.current, stage);
  gate = gate.then(() => live.write(path, stage)).catch(fail);
}
async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); paint(); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), withPictures(pics[state.tpl], asWrites(stampNew(templates[state.tpl], state.name, id, nowIso())))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
async function rename(): Promise<void> { if (store === null || state.menu === null) return; const err = checkName(state.name); if (err !== null) { say(err); return; } const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } if (rowFrom(state.menu, parsed.files).readOnly) { say("Made with a newer TileEngine. Open only."); return; } const plan = planSave(text, renameTo(text, state.name), storedRev(parsed.files), nowIso()); if (!plan.ok) { say(plan.message); return; } const got = await commitWrites(store, prefix(state.menu), plan.writes); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
async function copy(): Promise<void> { if (store === null || state.menu === null) return; const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const id = projectId(Date.now(), bytes()), from = prefix(state.menu), bins: { path: string; bytes: Uint8Array }[] = []; for (const name of await store.list(`${from}assets/`)) { const blob = await store.readBlob(`${from}assets/${name}`); if (blob !== null) bins.push({ path: `assets/${name}`, bytes: new Uint8Array(await blob.arrayBuffer()) }); } const got = await commitWrites(store, prefix(id), [...bins, ...asWrites(duplicate(text, id, nowIso(), state.rows.map((row) => row.name)))]); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
async function remove(): Promise<void> { if (store === null || state.menu === null) return; const id = state.menu; await movePrefix(store, prefix(id), prefix(id, true)); toastId = id; state.toast = "Deleted · Undo"; state.screen = "home"; window.clearTimeout(timer); timer = window.setTimeout(() => { state.toast = null; paint(); }, 6000); await refresh(); paint(); }
async function restore(id: string): Promise<void> { if (store === null || id === "") return; const taken = (await store.list(LIVE)).includes(id), text = await readTree(store, prefix(id, true)), plan = restorePlan(id, taken, text, projectId(Date.now(), bytes()), nowIso(), state.rows.map((row) => row.name)); if (taken) { const got = await commitWrites(store, prefix(plan.id), asWrites(plan.files)); if (!got.ok) { say(got.message); return; } for (const rel of Object.keys(text)) await store.remove(`${prefix(id, true)}${rel}`); } else await movePrefix(store, prefix(id, true), prefix(id)); window.clearTimeout(timer); state.toast = null; state.screen = "home"; state.banner = null; await refresh(); paint(); }
function saveTrip(link: LinkEvent, party: SessionParty): void { if (store === null || state.current === null) return; const header = { projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION, projectId: state.current, savedAt: nowIso() }; writeAutosave(store, header, link.from, link.to, party).then((res) => { if (!res.ok) { state.banner = res.message; paint(); return; } resume = res.save; }).catch((e: unknown) => { state.banner = `Autosave skipped (${e instanceof Error ? e.message : "error"}). The saved game is kept.`; paint(); }); }
function enterPlay(docs: PlayReady, scroll: number, aim?: AimAt, next?: Next): void {
  const root = app(), canvas = document.createElement("canvas"); canvas.id = "board"; document.body.append(canvas);
  const out = (): void => { canvas.remove(); document.querySelector("#hud")?.remove(); root.hidden = false; state.screen = backScreen(new URLSearchParams(location.search).get("from")); state.problems = []; history.pushState(null, "", location.pathname); paint(); const body = document.querySelector(".body"); if (body instanceof HTMLElement) body.scrollTop = scroll; };
  const travel = next === undefined ? undefined : (link: LinkEvent, party: SessionParty): void => { const got = next(docs, link, party); if (got.docs === null) { out(); state.banner = got.error; paint(); return; } if (link.autosave) saveTrip(link, party); canvas.remove(); document.querySelector("#hud")?.remove(); enterPlay(got.docs, scroll, undefined, next); };
  try { startMatch(docs, out, aim, travel); root.hidden = true; } catch (e) { canvas.remove(); throw e; }
}
async function saveStage(): Promise<boolean> {
  if (store === null || state.current === null) return false;
  const out = await stageCommit({ store, id: state.current, now: nowIso() }, state.files, state.rev);
  state.files = out.files; state.rev = out.rev; state.dirty = out.dirty; if (!out.ok) state.banner = out.message; else if (!state.readOnly) state.banner = null; return out.ok;
}
async function beginTest(aim?: AimAt & { readonly stageId?: string }, held?: SessionSave): Promise<void> {
  if (store === null || state.current === null) return;
  if (menuView() === "menu") {
    menuSet("none");
  }
  const stageId = aim?.stageId ?? (state.screen === "stage" ? state.stageId : null);
  if (stageId !== null && state.screen === "stage" && !await saveStage()) { paint(); return; }
  const body = document.querySelector(".body"), scroll = body instanceof HTMLElement ? body.scrollTop : 0;
  const launched = aim?.unitId === undefined ? undefined : { ...(aim.abilityId === undefined ? { unitId: aim.unitId } : { unitId: aim.unitId, abilityId: aim.abilityId }), ...(aim.aim === undefined ? {} : { aim: aim.aim }) };
  const got = await launchTest({ store, id: state.current, stored: state.files, next: state.files, rev: state.rev, from: stageId !== null && state.screen === "stage" ? "stage" : "project", ...(stageId !== null ? { stageId } : {}), ...(launched === undefined ? {} : { aim: launched }), ...(held === undefined ? {} : { resume: held }), now: nowIso(), start: (docs, at, next) => enterPlay(docs, scroll, at, next) });
  state.files = got.files; state.rev = got.rev;
  if (!got.ok) { const line = got.lines[0] ?? ""; const save = line.startsWith("Couldn't save") || line.startsWith("This project changed") || line.startsWith("Can't open"); const onStage = state.screen === "stage"; state.banner = onStage ? (got.lines.join(" ") || null) : save ? line : null; state.problems = onStage || save ? [] : got.lines; paint(); return; }
  if (held !== undefined) {
    const fresh = store === null || state.current === null ? null : await readAutosave(store, { projectId: state.current, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }), resumeNotes = fresh !== null && fresh.ok ? fresh.notes : [];
    const parts: string[] = []; if (resumeNotes.some((n) => n.code === "saveProjectMismatch") || (got.notes ?? []).some((n) => n.code === "saveProjectMismatch")) parts.push("the project changed"); if (resumeNotes.some((n) => n.code === "saveEngineMismatch") || (got.notes ?? []).some((n) => n.code === "saveEngineMismatch")) parts.push("TileEngine changed"); for (const n of [...resumeNotes, ...(got.notes ?? [])]) if (n.code === "saveRefDropped") parts.push(n.message === held.to ? `dropped the stage it was going to ${n.message}` : n.message === held.from ? `dropped the stage it came from ${n.message}` : `dropped unitId ${n.message}`); if (parts.length > 0) state.banner = `Continued. Since the save: ${parts.join("; ")}`; paint();
  }
  state.dirty = false; state.problems = [];
}
function aimAt(text: DocText, unit: string, ability: string | null): AimAt {
  if (ability === null) return { unitId: unit };
  const parsed = parseProject(text); let behaviour = "";
  if (parsed.ok) for (const [path, doc] of Object.entries(parsed.files)) if (path.startsWith("setups/") && typeof doc === "object" && doc !== null && !Array.isArray(doc) && "id" in doc && doc["id"] === ability && typeof doc["behaviourId"] === "string") behaviour = doc["behaviourId"];
  const aim = aimKind(behaviour);
  return { unitId: unit, abilityId: ability, ...(aim === undefined ? {} : { aim }) };
}
async function fromUrl(): Promise<void> {
  const params = new URLSearchParams(location.search), id = params.get("project");
  if (id === null || store === null) return;
  const stage = params.get("stage"), from = params.get("from") ?? "project", unit = params.get("unit"), ability = params.get("ability");
  const text = await readTree(store, prefix(id)), aim = unit === null ? undefined : aimAt(text, unit, ability);
  const got = await openSaved({ store, id, from, ...(stage === null ? {} : { stageId: stage }), ...(aim === undefined ? {} : { aim }), start: (docs, at, next) => enterPlay(docs, 0, at, next) });
  if (!got.ok) { state.screen = "missing"; state.banner = got.lines[0] ?? "Can't open this project"; state.problems = got.lines; paint(); return; }
  if (!landOn(id, got.files, stage)) return;
  state.current = id; state.files = got.files; state.rev = got.rev; state.readOnly = false; state.dirty = false; state.problems = []; bindRooms(id); bindUnits(id);
}
async function run(act: string): Promise<void> {
  if (state.stageId !== null && store !== null && state.current !== null && ((state.screen === "stage" && ((act.startsWith("r:") && (act === "r:open" || rulesOpen())) || (rulesOpen() && !unitEditing() && act.startsWith("k:")))) || (act === "undo" && state.undo === "rule"))) {
    const hit = await rulesAct(act === "undo" ? "r:undo" : act, state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "rule"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    paint(); return;
  }
  const unitUndo = act === "undo" && state.undo === "unit";
  if (((act.startsWith("l:") && state.screen === "stage") || (act === "undo" && state.undo === "level")) && store !== null && state.current !== null) {
    const hit = await levelsAct(act === "undo" ? "l:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "level"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    paint(); return;
  }
  if ((((act.startsWith("e:") || (fxOpen() && act.startsWith("k:"))) && state.screen === "stage") || (act === "undo" && state.undo === "effect")) && store !== null && state.current !== null) {
    const hit = await effectsAct(act === "undo" ? "e:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "effect"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    paint(); return;
  }
  if ((act.startsWith("g:") || act.startsWith("u:") || act.startsWith("a:") || act.startsWith("k:") || act.startsWith("t:") || unitUndo) && state.screen === "stage" && store !== null && state.current !== null && templates !== null) {
    const hadBanner = state.banner !== null;
    const hit = await unitClick(unitUndo ? "u:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if ("toast" in hit) { window.clearTimeout(timer); state.toast = hit.toast ?? null; state.undo = state.toast === null ? null : "unit"; if (state.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    if (hit.play !== undefined) return beginTest({ unitId: hit.play.unitId, stageId: hit.play.stageId, ...(hit.play.abilityId === undefined ? {} : { abilityId: hit.play.abilityId }), ...(hit.play.aim === undefined ? {} : { aim: hit.play.aim }) });
    if (act.startsWith("u:stat:") && hit.banner === null && !hadBanner && typeof hit.shown === "string") {
      const key = act.split(":")[2] ?? "", span = /^[A-Za-z0-9_-]+$/.test(key) ? document.querySelector(`[data-val="${key}"]`) : null;
      if (span !== null) span.textContent = hit.shown;
      const sib = span?.nextElementSibling;
      if (sib instanceof HTMLElement && sib.tagName === "P" && sib.textContent === "Same as army") { const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn ghost"; btn.setAttribute("data-act", `u:reset:${key}`); btn.textContent = "Reset"; sib.replaceWith(btn); }
      return;
    }
    paint(); return;
  }
  if ((act.startsWith("r:") || (act === "undo" && state.undo === "room")) && state.screen === "stage" && store !== null && state.current !== null && templates !== null) {
    const hit = await roomClick(act === "undo" ? "r:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes, empty: templates.empty });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if ("toast" in hit) { window.clearTimeout(timer); state.toast = hit.toast ?? null; state.undo = state.toast === null ? null : "room"; if (state.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    const gone = !stageRows(state.files).some((row) => row.id === state.stageId);
    const next = hit.stageId ?? (gone ? stageRows(state.files)[0]?.id ?? null : null);
    if (next !== null) {
      state.stageId = next;
      bindStage(next, state.current);
      keepStage(next);
      history.pushState(null, "", `?project=${encodeURIComponent(state.current)}&stage=${encodeURIComponent(next)}&from=stage`);
    }
    if (hit.stageId !== null) {
      menuSet("none");
    }
    paint();
    return;
  }
  if (act.startsWith("m:") && state.screen === "stage") return menuAct(act.slice(2));
  if (act.startsWith("stage:") && state.screen === "stage" && !await saveStage()) {
    paint();
    return;
  }
  if (act.startsWith("stage:")) {
    menuSet("none");
    rulesShut();
    state.stageId = act.slice(6);
    bindStage(state.stageId, state.current ?? "");
    keepStage(state.stageId);
    state.screen = "stage";
    if (!state.readOnly) {
      state.banner = null;
    }
    if (state.current !== null) {
      history.pushState(null, "", `?project=${encodeURIComponent(state.current)}&stage=${encodeURIComponent(state.stageId)}&from=stage`);
    }
    paint();
    return;
  }
  if ((act === "b:open" || act === "b:close" || act.startsWith("b:del:")) && state.screen === "stage" && state.stageId !== null && store !== null && state.current !== null) {
    if (act === "b:close") hideArt(); else if (act === "b:open") { showArt(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); } else if (!state.readOnly) { if (!await saveStage()) setArtNote(state.banner ?? "Couldn't save."); else { const got = await dropLayer(store, state.current, state.files, state.rev, state.stageId, Number(act.slice(6)), nowIso()); if (!got.ok) setArtNote(got.line); else { state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); } } }
    paint(); return;
  }
  if (act.startsWith("s:") && state.screen === "stage" && state.stageId !== null && store !== null && state.current !== null) {
    const out = await stageClick(act, state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = out.files; state.rev = out.rev; state.banner = out.banner; state.dirty = out.dirty;
    if (out.unitId !== undefined && !out.test) { openUnit(out.unitId); paint(); return; }
    if (out.test) return beginTest(out.unitId === undefined ? undefined : { unitId: out.unitId, ...(out.stageId === undefined ? {} : { stageId: out.stageId }) });
    if (out.leave) return leaveGame();
    paint();
    return;
  }
  if (act === "dismiss") { state.banner = null; paint(); return; } if (act === "new") { state.screen = "pick"; state.tpl = "demo"; state.banner = null; paint(); return; } if (act.startsWith("tpl:")) { state.tpl = act.endsWith("empty") ? "empty" : "demo"; paint(); return; }
  if (act === "toname") { state.screen = "name"; state.name = "My game"; state.banner = null; paint(); return; } if (act === "create") return create(); if (act === "back") { state.screen = "home"; state.banner = null; state.problems = []; await refresh(); paint(); return; } if (act === "trash") { state.screen = "trash"; paint(); return; }
  if (act === "budgets") return budgetsTap(paint);
  if (act.startsWith("open:")) forgetBuild();
  if (act === "build:share") return shareBuild();
  if (act === "build:done") return closeBuild();
  if (act.startsWith("open:")) return openId(act.slice(5)); if (act.startsWith("menu:")) { state.menu = act.slice(5); state.screen = "menu"; paint(); return; } if (act === "askrename") { state.name = state.rows.find((item) => item.id === state.menu)?.name ?? ""; state.screen = "rename"; state.banner = null; paint(); return; }
  if (act === "dore") return rename(); if (act === "duplicate") return copy(); if (act === "delete") return remove(); if (act.startsWith("restore:")) return restore(act.slice(8)); if (act === "undo") return restore(toastId); if (act === "save") return saveNow(); if (act === "test") return beginTest(); if (act === "build") return buildNow(); if (act === "continue" && resume !== null) return beginTest(undefined, resume); if (act === "fix") { state.problems = []; paint(); }
}
let built: BuildSheet = null;
let builtFile: File | null = null;
function download(file: File): void {
  const url = URL.createObjectURL(file), a = document.createElement("a");
  a.href = url; a.download = file.name; a.click(); URL.revokeObjectURL(url);
}
async function buildNow(): Promise<void> {
  if (store === null || state.current === null) return;
  if (!await saveStage()) {
    paint();
    return;
  }
  const id = state.current;
  built = null;
  building = "busy"; state.problems = []; paint();
  try {
    const got = await buildGame(store, id, async (path) => { const res = await fetch(new URL(path, playBase(import.meta.url))); if (!res.ok) throw new Error(`Can't build: ${path}`); return res.text(); });
    if (!got.ok) { state.banner = got.lines.join(" "); building = "idle"; paint(); return; }
    builtFile = new File([got.bytes as BlobPart], `${id}-game.zip`, { type: "application/zip" });
    download(builtFile);
    built = { mode: "ready", file: builtFile.name, share: navigator.canShare?.({ files: [builtFile] }) === true };
  } catch (e) { built = { mode: "error", reason: e instanceof Error ? e.message : "Can't build" }; }
  building = "idle"; paint();
}
async function shareBuild(): Promise<void> {
  if (builtFile === null || built === null || built.mode !== "ready") return;
  try {
    if (navigator.share === undefined) throw new Error("Couldn't share your game.");
    await navigator.share({ files: [builtFile], title: builtFile.name });
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError") return;
    built = { mode: "error", reason: e instanceof Error && e.message !== "" ? e.message : "Couldn't share your game." };
    paint();
  }
}
function forgetBuild(): void {
  built = null;
  builtFile = null;
}
function closeBuild(): void {
  forgetBuild();
  paint();
}
const pics: Record<"demo" | "empty", Record<string, Uint8Array>> = { demo: {}, empty: {} };
function mapPictures(id: string, files: DocText): void {
  if (store === null) return;
  void loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
}
/** A template picture, fetched as bytes (never as text). */
const bytesOf = async (path: string): Promise<Uint8Array> => {
  const got = await fetch(new URL(`../../${path}`, import.meta.url));
  if (!got.ok) return Promise.reject(new Error(`Can't open: ${path}`));
  return new Uint8Array(await got.arrayBuffer());
};
async function boot(): Promise<void> {
  paint();
  try { if (navigator.storage?.getDirectory === undefined) throw new Error(OPFS); store = makerStore(await navigator.storage.getDirectory()); } catch { state.screen = "fatal"; state.banner = OPFS; paint(); return; }
  try {
    const listed = await fetch(new URL("../../templates/files.json", import.meta.url)); if (!listed.ok) throw new Error("Can't open: templates/files.json"); const body = await listed.json() as { files?: unknown }; if (!Array.isArray(body.files)) throw new Error("Can't open: templates/files.json");
    const demo: Record<string, string> = {}, empty: Record<string, string> = {}; for (const path of body.files.filter((f) => typeof f !== "string" || !templatePicture(f))) { if (typeof path !== "string") throw new Error("Can't open: templates/files.json"); const got = await fetch(new URL(`../../${path}`, import.meta.url)); if (!got.ok) throw new Error(`Can't open: ${path}`); const text = await got.text(); if (path.endsWith("/setup.ability.json")) { const parsed = parseProject({ "setups/setup.ability.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberAbility(parsed.files["setups/setup.ability.json"]); continue; } if (path.endsWith("/setup.talk.json")) { const parsed = parseProject({ "setups/setup.talk.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberTalk(parsed.files["setups/setup.talk.json"]); continue; } if (path.endsWith("/setup.rule.json")) { const parsed = parseProject({ "setups/setup.rule.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberRule(parsed.files["setups/setup.rule.json"]); rememberLevels(parsed.files["setups/setup.rule.json"]); continue; } if (path.endsWith("/unit.json") && !path.includes(".tileproj/")) { const parsed = parseProject({ "units/unit.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberUnit(parsed.files["units/unit.json"]); continue; } (path.includes("/demo.tileproj/") ? demo : empty)[path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = text; }
    for (const path of body.files.filter((f): f is string => typeof f === "string" && templatePicture(f))) pics[path.includes("/demo.tileproj/") ? "demo" : "empty"][path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = await bytesOf(path);
    templates = { demo, empty }; await refresh(); state.screen = "home"; paint(); await fromUrl();
  } catch (e) { state.screen = "home"; say(e instanceof Error ? e.message : "Can't open: templates"); }
}
document.addEventListener("click", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; if (node !== null) go(node.getAttribute("data-act") ?? ""); });
let held: { act: string; t: number } | null = null;
document.addEventListener("pointerdown", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") ?? ""; held = act.startsWith("s:cell:") ? { act, t: ev.timeStamp } : null; });
document.addEventListener("pointerup", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") ?? ""; if (held !== null && held.act === act && ev.timeStamp - held.t >= 500) go(act); held = null; });
document.addEventListener("input", (ev) => { const node = ev.target; if (!(node instanceof HTMLInputElement)) return; if (node.hasAttribute("data-lvl")) { go(`l:set:${node.getAttribute("data-lvl") ?? ""}:${node.value}`); return; } if (node.hasAttribute("data-find")) { addFind(node.value); const q = node.value.toLowerCase(); for (const el of document.querySelectorAll("[data-add]")) if (el instanceof HTMLElement) el.hidden = q !== "" && !(el.getAttribute("data-add") ?? "").toLowerCase().includes(q); return; } if (node.hasAttribute("data-name")) state.name = node.value; if (node.hasAttribute("data-room")) roomLine(node.value); if (node.hasAttribute("data-unit")) unitLine(node.value); if (node.hasAttribute("data-knob")) { const key = node.getAttribute("data-knob") ?? ""; go(fxOpen() ? `e:set:${key}:${node.value}` : key === "unit_hp" || key === "unit_atk" ? `u:stat:${key}:${node.value}` : `a:set:${key}:${node.value}`); } if (node.hasAttribute("data-talk")) { const max = Number(node.getAttribute("data-max")), next = stageLine(node.value, max); if (node.value !== next) node.value = next; } });
document.addEventListener("change", (ev) => { const node = ev.target; if (node instanceof HTMLInputElement && node.hasAttribute("data-fxname")) { go(`e:name:${node.value}`); return; } if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-art")) return; const file = node.files?.[0]; node.value = ""; if (file === undefined) return; gate = gate.then(async () => { if (store === null || state.current === null || state.stageId === null || state.screen !== "stage" || state.readOnly) return; if (!await saveStage()) { setArtNote(state.banner ?? "Couldn't save."); paint(); return; } let raw: Uint8Array; try { raw = await uploadBytes(file); } catch (e) { setArtNote(`Couldn't add ${file.name}: ${e instanceof Error ? e.message : "read failed"}`); paint(); return; } const got = await addPicture(store, state.current, state.files, state.rev, state.stageId, nowIso(), file.name, raw); if (!got.ok) { setArtNote(got.line); paint(); return; } state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); paint(); }).catch(fail); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "hidden") return; if (state.screen === "stage") void saveStage().then(() => { if (state.screen === "stage") paint(); }); });
if (DEV) Object.assign(window, { __read: () => ({ ...state.files }), __write: (path: string, text: string) => { state.files = { ...state.files, [path]: text }; paint(); } }); // dev-only
void boot();
```

### `tools/maker/stage.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index a68ef43..dce4d28 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -13,6 +13,7 @@ import { rulesSheet } from "./rules-panel.ts";
 import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon } from "./icons.ts";
+import { cellPictures } from "./map-pictures.ts";
 import { seg } from "./widgets.ts";
 type Obj = Record<string, unknown>;
 type Cell = { readonly c: number; readonly r: number };
@@ -97,7 +98,7 @@ function bundle(files: DocText, stageId: string): { readonly parsed: ProjectFile
   sess.path = map.path; sess.stagePath = stage.path; return { parsed: parsed.files, stage: stage.doc, map: sess.draft ?? (structuredClone(map.doc) as Obj), slice };
 }
 function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
-function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null): string {
+function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles): string {
   const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
   let html = `<div class="grid${sess.gridOn ? "" : " off"}" style="grid-template-columns:repeat(${cols},48px)">`;
   for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
@@ -105,7 +106,7 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
     const hit = list(stage["links"]).find((link) => isObj(link) && isObj(link["at"]) && link["at"]["c"] === c && link["at"]["r"] === r), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
     const who = mark === null ? "" : `<span class="who">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
     const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
-    html += `<button type="button" class="cell t-${tone(id)}${on}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}"><span>${esc(text)}</span>${who}${star}</button>`;
+    html += `<button type="button" class="cell t-${tone(id)}${on}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${cellPictures(files, map, c, r, mark === null ? null : mark.id)}<span>${esc(text)}</span>${who}${star}</button>`;
   }
   return `${html}</div>`;
 }
@@ -171,7 +172,7 @@ export function stageScreen(stageId: string, host: Host): string {
   const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
   const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
   const undo = host.readOnly || over !== "" || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel)}</div>${undo}${dock}${over}`;
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed)}</div>${undo}${dock}${over}`;
 }
 function kept(host: Host): StageOut { return { ...host, leave: false, test: false }; }
 export async function stageClick(act: string, stageId: string, host: Host, io: Io): Promise<StageOut> {
```

The whole file at `605fc5de` (277 lines, git blob `dce4d282de33cfac1caaaa6aada398476deb6f21`, sha256 `49757c8094458ef50ff3900814fc026be5bb4330782b360c72fc5fc58b73af6e`):

```ts
import { badge, stageFor } from "../../src/editor/unit/panel.ts";
import { prefix, ulid, type DocText } from "../../src/editor/project/home.ts";
import { planSave } from "../../src/editor/project/save.ts";
import { paintCells, startNew } from "../../src/editor/stage/paint.ts";
import { addEnemy, addNeutral, addSpawn, attachTalk, infoText, moveEntry, placeRows, refuse, removeEntry, standHere, type PlaceList } from "../../src/editor/stage/place.ts";
import { addLink, linkOn, removeLink, setAutosave } from "../../src/editor/stage/links.ts";
import { closedType, sheetRows, typeLabel, type SheetRow } from "../../src/editor/stage/sheet.ts";
import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
import { canUndo, pop, push } from "../../src/editor/stage/undo.ts";
import type { ProjectFiles } from "../../src/project/load/types.ts";
import { parseProject } from "./project-files.ts";
import { rulesSheet } from "./rules-panel.ts";
import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
import { commitWrites, readTree, type MakerStore } from "./store.ts";
import { icon } from "./icons.ts";
import { cellPictures } from "./map-pictures.ts";
import { seg } from "./widgets.ts";
type Obj = Record<string, unknown>;
type Cell = { readonly c: number; readonly r: number };
type Mark = { readonly c: number; readonly r: number; readonly letter: string; readonly pill: string; readonly name: string; readonly list: PlaceList; readonly index: number; readonly id: string; readonly n: number };
type Spot = { list: PlaceList; index: number; name: string };
export type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly banner: string | null; readonly dirty: boolean };
export type StageOut = Host & { readonly leave: boolean; readonly test: boolean; readonly unitId?: string; readonly stageId?: string };
export type Io = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes?: () => Uint8Array };
export type Saved = { readonly ok: true; readonly files: DocText; readonly rev: number; readonly dirty: boolean } | { readonly ok: false; readonly error: "writeFailed" | "staleRev" | "readOnly"; readonly message: string; readonly files: DocText; readonly rev: number; readonly dirty: true };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const amp = String.fromCharCode(38);
const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; link: "stairs" | "door" | "gate" | null };
const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null });
let sess: Sess = blank("", ""), skeleton: Obj | null = null;
export function bindStage(id: string, project: string): void { if (sess.id !== id || sess.project !== project) sess = blank(id, project); }
export const dropUndo = (): void => { sess.stack = []; };
export function rememberTalk(doc: unknown): void { if (isObj(doc)) skeleton = doc; }
export function stageLine(value: string, max: number): string { const next = Number.isInteger(max) && max >= 0 ? [...value].slice(0, max).join("") : value; sess.line = next; return next; }
function same(a: Cell, b: Cell): boolean { return a.c === b.c && a.r === b.r; }
function docAt(files: ProjectFiles, folder: string, id: string): { readonly path: string; readonly doc: Obj } | null {
  for (const [path, doc] of Object.entries(files)) if (path.startsWith(`${folder}/`) && isObj(doc) && doc["id"] === id) return { path, doc };
  return null;
}
function chosen(files: ProjectFiles, stage: Obj): readonly string[] {
  const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {}, gear = isObj(stage["loadout"]) ? stage["loadout"] : isObj(project["loadout"]) ? project["loadout"] : {};
  const ids = [...list(gear["required"]), ...list(gear["roster"])].filter((id): id is string => typeof id === "string"), out: string[] = [];
  for (const id of ids) if (!out.includes(id)) out.push(id);
  const cap = Math.min(typeof gear["size"] === "number" ? gear["size"] : out.length, list(stage["playerSpawns"]).length);
  return out.slice(0, cap);
}
function marks(files: ProjectFiles, stage: Obj): readonly Mark[] {
  const names = new Map<string, string>(), counts = new Map<string, number>();
  for (const [path, doc] of Object.entries(files)) if (path.startsWith("units/") && isObj(doc) && typeof doc["id"] === "string") { names.set(doc["id"], typeof doc["name"] === "string" ? doc["name"] : "Unit"); counts.set(doc["id"], badge(doc)); }
  const face = (id: string | undefined): { letter: string; name: string; id: string; n: number } => { const name = id === undefined ? "Unit" : names.get(id) ?? "Unit"; return { letter: name.slice(0, 1), name, id: id ?? "", n: id === undefined ? 0 : counts.get(id) ?? 0 }; };
  const out: Mark[] = [], team = chosen(files, stage);
  list(stage["playerSpawns"]).forEach((entry, i) => { if (!isObj(entry) || typeof entry["c"] !== "number" || typeof entry["r"] !== "number") return; const who = face(team[i]); out.push({ c: entry["c"], r: entry["r"], letter: who.letter, pill: "You", name: who.name, list: "spawn", index: i, id: who.id, n: who.n }); });
  const pill = (entry: Obj, foe: boolean): string => { if (foe) return "Enemy"; const side = entry["side"]; return side === "player" ? "You" : typeof side === "string" && side !== "" && side !== "neutral" ? "Enemy" : "NPC"; };
  const put = (entry: unknown, foe: boolean, listName: PlaceList, index: number): void => { if (!isObj(entry) || !isObj(entry["at"]) || typeof entry["at"]["c"] !== "number" || typeof entry["at"]["r"] !== "number") return; const who = face(typeof entry["unitId"] === "string" ? entry["unitId"] : undefined); out.push({ c: entry["at"]["c"], r: entry["at"]["r"], letter: who.letter, pill: pill(entry, foe), name: who.name, list: listName, index, id: who.id, n: who.n }); };
  list(stage["neutrals"]).forEach((entry, i) => put(entry, false, "npc", i));
  const pool = stage["enemyPool"]; if (isObj(pool) && pool["mode"] === "fixed") list(pool["entries"]).forEach((entry, i) => put(entry, true, "enemy", i));
  return out;
}
function tileId(map: Obj, c: number, r: number): string {
  const cols = typeof map["cols"] === "number" ? map["cols"] : 0, logic = isObj(map["logic"]) ? map["logic"] : {}, terrain = Array.isArray(logic["terrain"]) ? logic["terrain"] : [], palette = isObj(logic["palette"]) ? logic["palette"] : {}, value = terrain[r * cols + c], id = typeof value === "number" ? palette[String(value)] : undefined;
  return typeof id === "string" ? id : "floor";
}
function live(files: DocText): Obj | null {
  if (sess.draft !== null) return sess.draft; if (sess.path === null) return null; const parsed = parseProject(files); if (!parsed.ok) return null; const doc = parsed.files[sess.path]; return isObj(doc) ? structuredClone(doc) as Obj : null;
}
async function writeMap(io: Io, files: DocText, rev: number, map: Obj): Promise<Saved> {
  if (sess.path === null) return { ok: false, error: "writeFailed", message: "Can't open this stage", files, rev, dirty: true };
  const next = { ...files, [sess.path]: JSON.stringify(map) }, plan = planSave(files, next, rev, io.now);
  if (!plan.ok) return { ok: false, error: plan.error, message: plan.message, files, rev, dirty: true };
  const wrote = await commitWrites(io.store, prefix(io.id), plan.writes);
  if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
  const same = sess.draft === map; if (same) { sess.draft = null; sess.painting = null; sess.label = ""; sess.note = null; }
  return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev, dirty: !same };
}
async function writeParts(io: Io, files: DocText, rev: number, parts: Readonly<Record<string, Obj>>): Promise<Saved> {
  const next = { ...files }; for (const [path, doc] of Object.entries(parts)) next[path] = JSON.stringify(doc);
  const plan = planSave(files, next, rev, io.now);
  if (!plan.ok) return { ok: false, error: plan.error, message: plan.message, files, rev, dirty: true };
  const wrote = await commitWrites(io.store, prefix(io.id), plan.writes);
  if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
  return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev, dirty: false };
}
async function saveDocs(io: Io, host: Host, parts: Readonly<Record<string, Obj>>): Promise<StageOut> {
  const saved = await writeParts(io, host.files, host.rev, parts);
  return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: false, banner: null, leave: false, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false };
}
export async function stageCommit(io: Io, files: DocText, rev: number): Promise<Saved> {
  return sess.draft === null ? { ok: true, files, rev, dirty: false } : writeMap(io, files, rev, sess.draft);
}
function bundle(files: DocText, stageId: string): { readonly parsed: ProjectFiles; readonly stage: Obj; readonly map: Obj; readonly slice: Obj } | { readonly error: string } {
  const parsed = parseProject(files); if (!parsed.ok) return { error: parsed.message };
  const stage = docAt(parsed.files, "stages", stageId); if (stage === null) return { error: "Can't open this stage" };
  const ref = stage.doc["mapRef"]; if (typeof ref !== "string") return { error: "Can't open this stage" };
  const map = docAt(parsed.files, "maps", ref); if (map === null) return { error: "Can't open this map" };
  const slice = parsed.files["catalogue/slice.json"]; if (!isObj(slice)) return { error: "Can't open: catalogue/slice.json" };
  sess.path = map.path; sess.stagePath = stage.path; return { parsed: parsed.files, stage: stage.doc, map: sess.draft ?? (structuredClone(map.doc) as Obj), slice };
}
function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles): string {
  const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
  let html = `<div class="grid${sess.gridOn ? "" : " off"}" style="grid-template-columns:repeat(${cols},48px)">`;
  for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
    const id = tileId(map, c, r), label = typeLabel(slice, id), mark = placed.find((item) => item.c === c && item.r === r) ?? null;
    const hit = list(stage["links"]).find((link) => isObj(link) && isObj(link["at"]) && link["at"]["c"] === c && link["at"]["r"] === r), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
    const who = mark === null ? "" : `<span class="who">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
    const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
    html += `<button type="button" class="cell t-${tone(id)}${on}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${cellPictures(files, map, c, r, mark === null ? null : mark.id)}<span>${esc(text)}</span>${who}${star}</button>`;
  }
  return `${html}</div>`;
}
export function stageRows(files: DocText): { readonly id: string; readonly name: string }[] {
  const parsed = parseProject(files); if (!parsed.ok) return [];
  const root = parsed.files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
  return list(project["stages"]).flatMap((id) => { if (typeof id !== "string") return []; const stage = docAt(parsed.files, "stages", id); return stage === null ? [] : [{ id, name: typeof stage.doc["name"] === "string" ? stage.doc["name"] : id }]; });
}
function unitChoices(files: ProjectFiles): { readonly id: string; readonly name: string }[] {
  const out: { id: string; name: string }[] = [];
  for (const [path, doc] of Object.entries(files)) if (path.startsWith("units/") && isObj(doc) && typeof doc["id"] === "string") out.push({ id: doc["id"], name: typeof doc["name"] === "string" ? doc["name"] : "Unit" });
  return out;
}
function lineOf(files: ProjectFiles, stage: Obj, index: number): string {
  const entry = list(stage["neutrals"])[index]; if (!isObj(entry)) return "";
  for (const id of list(entry["setupIds"])) if (typeof id === "string") for (const [path, doc] of Object.entries(files)) {
    if (!path.startsWith("setups/") || !isObj(doc) || doc["id"] !== id || !isObj(doc["answers"])) continue;
    const line = doc["answers"]["line"]; if (isObj(line) && typeof line["value"] === "string") return line["value"];
  }
  return "";
}
function askName(files: ProjectFiles, stage: Obj, index: number): string {
  const entry = list(stage["neutrals"])[index], id = isObj(entry) && typeof entry["unitId"] === "string" ? entry["unitId"] : "";
  return unitChoices(files).find((unit) => unit.id === id)?.name ?? "Unit";
}
const teamOf = (pill: string): string => pill === "You" ? "Your team" : pill === "Enemy" ? "Enemy" : "NPC";
async function commitStage(io: Io, host: Host, stage: Obj, prior: Obj, extra: Readonly<Record<string, Obj>> = {}): Promise<StageOut> {
  if (sess.stagePath === null) return { ...host, banner: "Can't open this stage", leave: false, test: false };
  const prev = sess.stack; sess.stack = push(prev, { stage: structuredClone(prior) });
  const out = await saveDocs(io, host, { [sess.stagePath]: stage, ...extra }); if (out.banner !== null) sess.stack = prev; return out;
}
export function stageScreen(stageId: string, host: Host): string {
  const got = bundle(host.files, stageId);
  if ("error" in got) return `<header class="topbar"><button type="button" class="btn ghost" data-act="s:back">${icon("back")}Back</button><h1>Stage</h1></header><div class="body"><p class="banner bad" role="alert">${esc(got.error)}</p></div>`;
  const name = typeof got.stage["name"] === "string" ? got.stage["name"] : "Stage", placed = marks(got.parsed, got.stage);
  let users = 0; for (const [path, doc] of Object.entries(got.parsed)) if (path.startsWith("stages/") && isObj(doc) && doc["mapRef"] === got.stage["mapRef"]) users += 1;
  const note = users > 1 ? `<p class="sub">This map is used by ${users} stages. Painting changes all of them.</p>` : "";
  const code = host.banner !== null && host.banner.startsWith("Couldn't save") ? "writeFailed" : host.banner !== null && host.banner.startsWith("This project changed") ? "staleRev" : "";
  const banner = host.banner === null ? "" : `<p class="banner bad" role="alert"${code === "" ? "" : ` data-error="${code}"`}>${esc(host.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`;
  const dot = host.dirty || sess.draft !== null ? `<span class="dot" aria-label="Unsaved"></span>` : "";
  const start = host.readOnly ? "" : `<button type="button" class="btn danger" data-act="s:fresh">Start new</button>`;
  const bar = `<header class="topbar wrap"><button type="button" class="btn icon bare" data-act="m:menu" aria-label="Game menu">${icon("menu")}</button><h1><button type="button" class="switch" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button></h1><button type="button" class="btn ghost" data-act="s:view">${icon("grid")}View</button><button type="button" class="btn ghost" data-act="b:open">${icon("image")}Background</button><button type="button" class="btn ghost" data-act="r:open">${icon("rules")}Rules</button>${start}<button type="button" class="btn primary" data-act="s:test">${icon("play")}Test</button></header>`;
  const cell = sess.sheet, mark = cell === null ? null : placed.find((item) => same(item, cell)) ?? null;
  const names = stageRows(host.files), linked = mark === null && cell !== null ? linkOn(got.stage, cell.c, cell.r) : null, linkType = linked !== null && (linked["type"] === "stairs" || linked["type"] === "door" || linked["type"] === "gate") ? linked["type"] : null;
  const rows = sheetRows(got.slice, mark !== null);
  const group = (title: SheetRow["group"]): string => { const mine = rows.filter((row) => row.group === title); return mine.length === 0 || cell === null ? "" : `<p class="sub">${title}</p>${mine.map((row) => `<button type="button" class="pick" data-act="s:type:${esc(row.id)}" aria-pressed="${tileId(got.map, cell.c, cell.r) === row.id ? "true" : "false"}">${esc(row.label)}</button>`).join("")}`; };
  const stood = linkType !== null ? `${seg("Autosave here", linked?.["autosave"] === true, "s:autosave")}<button type="button" class="btn danger" data-act="s:unlink">Remove link</button>` : mark === null ? "" : `${unitButtons(mark.pill === "NPC", mark.id !== "" && stageFor(got.parsed, mark.id) !== null)}`;
  const place = linkType === null && mark === null && cell !== null && !closedType(got.slice, tileId(got.map, cell.c, cell.r)) ? placeButtons(placeRows(got.stage)) : "";
  const linkBtns = place !== "" && names.some((row) => row.id !== stageId) ? `<p class="sub">Link</p>${(["stairs", "door", "gate"] as const).map((type) => `<button type="button" class="btn ghost" data-act="s:link:${type}">${LINK_LABEL[type]}</button>`).join("")}` : "";
  const title = linkType !== null ? `${esc(LINK_LABEL[linkType])} to ${esc(typeof linked?.["to"] === "string" ? names.find((row) => row.id === linked["to"])?.name ?? "Stage" : "")}` : mark === null ? "Add here" : `${esc(mark.name)} · ${esc(teamOf(mark.pill))}`;
  const where = mark === null && cell !== null ? `<p class="sub">Tile ${cell.c},${cell.r}</p>` : "";
  const sheet = host.readOnly || cell === null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
  const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
  const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
  const noted = sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
  const painting = sess.painting === null ? "" : `<div class="chip" role="status"><span>Painting ${esc(sess.label)} · Tap more tiles</span><button type="button" class="btn ghost" data-act="s:done">Done</button></div>`;
  const chip = `${painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${noted}`;
  const dock = chip === "" ? "" : `<div class="dock">${chip}</div>`;
  const info = infoText(got.stage, chosen(got.parsed, got.stage).length).map((line) => `<p class="sub">${esc(line)}</p>`).join("");
  const who = sess.ask === null ? "" : askName(got.parsed, got.stage, sess.ask);
  const ask = sess.ask === null ? "" : sess.talking ? talkSheet(who, talkLimit(got.slice), sess.line) : askSheet(who);
  const pick = sess.pick === null ? "" : unitPicker(unitChoices(got.parsed));
  const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
  const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
  const undo = host.readOnly || over !== "" || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed)}</div>${undo}${dock}${over}`;
}
function kept(host: Host): StageOut { return { ...host, leave: false, test: false }; }
export async function stageClick(act: string, stageId: string, host: Host, io: Io): Promise<StageOut> {
  if (act === "s:back") { if (host.readOnly || sess.draft === null) return { ...host, leave: true, test: false }; const saved = await writeMap(io, host.files, host.rev, sess.draft); return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: host.readOnly ? host.banner : null, leave: true, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false }; }
  if (act === "s:test") return { ...host, leave: false, test: true };
  if (act === "s:close") { sess.sheet = null; sess.view = false; sess.confirm = false; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null; return kept(host); }
  if (act === "s:view") { sess.view = true; sess.sheet = null; sess.confirm = false; return kept(host); }
  if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
  if (host.readOnly) return kept(host);
  const got = bundle(host.files, stageId); if ("error" in got) return { ...host, banner: got.error, leave: false, test: false };
  const placed = marks(got.parsed, got.stage);
  if (act === "s:fresh") { sess.confirm = true; sess.sheet = null; sess.view = false; return kept(host); }
  if (act === "s:undo") {
    const item = pop(sess.stack); if (item === null) return kept(host);
    sess.stack = item.rest; sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null;
    const snap = item.snap;
    if (isObj(snap) && typeof snap["cols"] === "number") {
      sess.draft = snap; const saved = await writeMap(io, host.files, host.rev, snap);
      if (!saved.ok) return { ...host, dirty: true, banner: saved.message, leave: false, test: false };
      return { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: null, leave: false, test: false };
    }
    if (!isObj(snap)) return kept(host);
    const map = isObj(snap["map"]) ? snap["map"] : null, stage = isObj(snap["stage"]) ? snap["stage"] : null, parts: Record<string, Obj> = {};
    if (map !== null && sess.path !== null) parts[sess.path] = map;
    if (stage !== null && sess.stagePath !== null) parts[sess.stagePath] = stage;
    if (Object.keys(parts).length === 0) return kept(host);
    sess.draft = null; return saveDocs(io, host, parts);
  }
  if (act === "s:fresh-go") {
    const map = live(host.files); if (map === null || sess.path === null || sess.stagePath === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    const fresh = startNew(map, got.stage);
    sess.stack = push(sess.stack, { map: structuredClone(map), stage: structuredClone(got.stage) });
    sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.draft = null; sess.pick = null; sess.ask = null; sess.talking = false;
    return saveDocs(io, host, { [sess.path]: fresh.map, [sess.stagePath]: fresh.stage });
  }
  if (act === "s:done") {
    const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.draft = map;
    const saved = await writeMap(io, host.files, host.rev, map);
    return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: null, leave: false, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false };
  }
  if (act.startsWith("s:cell:")) {
    const [cs, rs] = act.slice(7).split(","), c = Number(cs), r = Number(rs);
    if (!Number.isInteger(c) || !Number.isInteger(r)) return kept(host);
    const cell = { c, r };
    if (sess.moving !== null) {
      const id = tileId(got.map, c, r), why = refuse(placed.some((item) => same(item, cell)) ? "occupied" : closedType(got.slice, id) ? "closed" : null, typeLabel(got.slice, id));
      if (why !== null) { sess.note = why; sess.sel = cell; return { ...kept(host), dirty: true }; }
      const next = moveEntry(got.stage, sess.moving, cell); sess.moving = null; sess.note = null; sess.sheet = null;
      return commitStage(io, host, next, got.stage);
    }
    if (sess.painting !== null) {
      const busy = placed.some((item) => same(item, cell));
      if (busy && closedType(got.slice, sess.painting)) { sess.note = "A unit stands here"; sess.sel = cell; return { ...kept(host), dirty: true }; }
      const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
      sess.draft = paintCells(map, [cell], sess.painting); sess.note = null; sess.sel = cell; sess.sheet = null;
      return { ...host, dirty: true, leave: false, test: false };
    }
    sess.sheet = cell; sess.sel = cell; sess.view = false; sess.confirm = false; return kept(host);
  }
  if (act.startsWith("s:type:")) {
    const id = act.slice(7), rows = sheetRows(got.slice, sess.sheet !== null && placed.some((item) => sess.sheet !== null && same(item, sess.sheet))), row = rows.find((item) => item.id === id);
    if (row === undefined || sess.sheet === null) return kept(host);
    const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    if (sess.painting === null) sess.stack = push(sess.stack, structuredClone(map) as Obj);
    sess.painting = row.id; sess.label = row.label; sess.draft = paintCells(map, [sess.sheet], row.id); sess.note = null; sess.sel = sess.sheet; sess.sheet = null;
    return { ...host, dirty: true, leave: false, test: false };
  }
  const here = (): Mark | null => sess.sheet === null ? null : placed.find((item) => sess.sheet !== null && same(item, sess.sheet)) ?? null;
  if (act === "s:place:spawn" && sess.sheet !== null) { const at = sess.sheet; sess.sheet = null; return commitStage(io, host, addSpawn(got.stage, at), got.stage); }
  if (act.startsWith("s:link:") && sess.sheet !== null) { const type = act.slice(7); if (type !== "stairs" && type !== "door" && type !== "gate") return kept(host); sess.link = type; return kept(host); }
  if (act.startsWith("s:to:") && sess.link !== null && sess.sheet !== null) { const id = act.slice(5); if (!stageRows(host.files).some((row) => row.id === id)) return kept(host); const next = addLink(got.stage, sess.link, sess.sheet.c, sess.sheet.r, id); if (next === null) return kept(host); sess.link = null; sess.sheet = null; return commitStage(io, host, next, got.stage); }
  if (act === "s:unlink" && sess.sheet !== null) { const at = sess.sheet; sess.link = null; sess.sheet = null; return commitStage(io, host, removeLink(got.stage, at.c, at.r), got.stage); }
  if (act === "s:autosave" && sess.sheet !== null) { const at = sess.sheet, on = linkOn(got.stage, at.c, at.r)?.["autosave"] === true; return commitStage(io, host, setAutosave(got.stage, at.c, at.r, !on), got.stage); }
  if (act === "s:place:npc" || act === "s:place:enemy") { if (sess.sheet === null) return kept(host); sess.pick = act.endsWith("enemy") ? "enemy" : "npc"; return kept(host); }
  if (act.startsWith("s:unit:") && sess.pick !== null && sess.sheet !== null) {
    const id = act.slice(7), at = sess.sheet;
    if (sess.pick === "enemy") { const next = addEnemy(got.stage, id, at); if (next === null) return kept(host); sess.pick = null; sess.sheet = null; return commitStage(io, host, next, got.stage); }
    const index = list(got.stage["neutrals"]).length; sess.pick = null; sess.sheet = null; sess.ask = index; sess.talking = false; sess.line = "";
    return commitStage(io, host, addNeutral(got.stage, id, at), got.stage);
  }
  if (act === "s:stand" && sess.ask !== null) { const index = sess.ask; sess.ask = null; sess.talking = false; return commitStage(io, host, standHere(got.stage, index), got.stage); }
  if (act === "s:talk-open" && sess.ask !== null) { sess.talking = true; sess.line = lineOf(got.parsed, got.stage, sess.ask); return kept(host); }
  if (act === "s:talk-save" && sess.ask !== null) {
    if (skeleton === null || io.bytes === undefined) return { ...host, banner: "Can't open: setup.talk.json", leave: false, test: false };
    const rev = got.slice["catalogue_rev"]; if (typeof rev !== "number") return { ...host, banner: "Can't open: catalogue/slice.json", leave: false, test: false };
    const index = sess.ask, id = `setup_${ulid(Date.parse(io.now), io.bytes())}`, name = askName(got.parsed, got.stage, index), line = sess.line;
    sess.ask = null; sess.talking = false; sess.line = "";
    return commitStage(io, host, attachTalk(got.stage, index, id), got.stage, { [`setups/${id}.json`]: fillTalk(skeleton, id, name, rev, line, talkKnobs(got.slice)) });
  }
  if (act === "s:ask") { const mark = here(); if (mark === null || mark.list !== "npc") return kept(host); sess.ask = mark.index; sess.sheet = null; sess.talking = false; sess.line = lineOf(got.parsed, got.stage, mark.index); return kept(host); }
  if (act === "s:edit" || act === "s:try") {
    const mark = here(); if (mark === null || mark.id === "") return kept(host);
    if (act === "s:edit") { sess.sheet = null; return { ...kept(host), unitId: mark.id }; }
    const found = stageFor(got.parsed, mark.id); if (found === null) return kept(host);
    sess.sheet = null; return { ...host, leave: false, test: true, unitId: mark.id, stageId: found };
  }
  if (act === "s:move") { const mark = here(); if (mark === null) return kept(host); sess.moving = { list: mark.list, index: mark.index, name: mark.name }; sess.sheet = null; sess.note = null; return kept(host); }
  if (act === "s:move-cancel") { sess.moving = null; sess.note = null; return kept(host); }
  if (act === "s:delete") { const mark = here(); if (mark === null) return kept(host); sess.sheet = null; return commitStage(io, host, removeEntry(got.stage, mark), got.stage); }
  return kept(host);
}
```

### `tools/maker/store.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/maker/store.ts b/tools/maker/store.ts
index 5be1b37..ff4638b 100644
--- a/tools/maker/store.ts
+++ b/tools/maker/store.ts
@@ -2,6 +2,10 @@ import { opfsStore, type Dir } from "../effect-designer/store.ts";
 export type MakerStore = { read(path: string): Promise<string | null>; readBlob(path: string): Promise<Blob | null>; write(path: string, text: string): Promise<void>; writeBytes(path: string, bytes: Uint8Array): Promise<void>; remove(path: string): Promise<void>; list(dir: string): Promise<string[]>; rename(from: string, to: string): Promise<void> };
 export type WriteResult = { readonly ok: true } | { readonly ok: false; readonly error: "writeFailed"; readonly path: string; readonly message: string; readonly rows: readonly { readonly code: "writeFailed"; readonly severity: "hard"; readonly path: string; readonly detail: string }[] };
 export type Write = { readonly path: string; readonly text: string } | { readonly path: string; readonly bytes: Uint8Array };
+/** A template file under `<name>.tileproj/assets/` is a picture: fetched and written as bytes, never as text. */
+export const templatePicture = (path: string): boolean => /\.tileproj\/assets\/[^/]+$/.test(path);
+/** Template pictures first (sorted), so project.json stays the last write. */
+export const withPictures = (pics: Readonly<Record<string, Uint8Array>>, writes: readonly Write[]): Write[] => [...Object.entries(pics).sort(([a], [b]) => (a < b ? -1 : 1)).map(([path, bytes]) => ({ path, bytes })), ...writes];
 type Handle = { move?: (dir: Dir, name: string) => Promise<void> };
 const failed = (path: string): WriteResult => { const message = `Couldn't save ${path}. Your phone may be full. Your last save is safe.`; return { ok: false, error: "writeFailed", path, message, rows: [{ code: "writeFailed", severity: "hard", path, detail: message }] }; };
 export function memoryStore(): MakerStore & { readonly files: Map<string, string>; failOn(path: string): void } {
```

The whole file at `605fc5de` (39 lines, git blob `ff4638b627b9611677980fde5911029c49356d58`, sha256 `befb37a7dc3a3e6767917c0a81d4c1aa2cad44737cf1a8a650fdb7adb85b0783`):

```ts
import { opfsStore, type Dir } from "../effect-designer/store.ts";
export type MakerStore = { read(path: string): Promise<string | null>; readBlob(path: string): Promise<Blob | null>; write(path: string, text: string): Promise<void>; writeBytes(path: string, bytes: Uint8Array): Promise<void>; remove(path: string): Promise<void>; list(dir: string): Promise<string[]>; rename(from: string, to: string): Promise<void> };
export type WriteResult = { readonly ok: true } | { readonly ok: false; readonly error: "writeFailed"; readonly path: string; readonly message: string; readonly rows: readonly { readonly code: "writeFailed"; readonly severity: "hard"; readonly path: string; readonly detail: string }[] };
export type Write = { readonly path: string; readonly text: string } | { readonly path: string; readonly bytes: Uint8Array };
/** A template file under `<name>.tileproj/assets/` is a picture: fetched and written as bytes, never as text. */
export const templatePicture = (path: string): boolean => /\.tileproj\/assets\/[^/]+$/.test(path);
/** Template pictures first (sorted), so project.json stays the last write. */
export const withPictures = (pics: Readonly<Record<string, Uint8Array>>, writes: readonly Write[]): Write[] => [...Object.entries(pics).sort(([a], [b]) => (a < b ? -1 : 1)).map(([path, bytes]) => ({ path, bytes })), ...writes];
type Handle = { move?: (dir: Dir, name: string) => Promise<void> };
const failed = (path: string): WriteResult => { const message = `Couldn't save ${path}. Your phone may be full. Your last save is safe.`; return { ok: false, error: "writeFailed", path, message, rows: [{ code: "writeFailed", severity: "hard", path, detail: message }] }; };
export function memoryStore(): MakerStore & { readonly files: Map<string, string>; failOn(path: string): void } {
  const files = new Map<string, string>(), bins = new Map<string, Uint8Array>(); let fail = "";
  return { files, failOn(path) { fail = path; }, async read(path) { return files.has(path) ? files.get(path) ?? "" : null; }, async readBlob(path) { const bin = bins.get(path); if (bin !== undefined) return new Blob([new Uint8Array(bin)]); const text = files.get(path); return text === undefined ? null : new Blob([text]); }, async write(path, text) { if (fail !== "" && path === fail) throw new Error("full"); bins.delete(path); files.set(path, text); }, async writeBytes(path, bytes) { if (fail !== "" && path === fail) throw new Error("full"); files.delete(path); bins.set(path, bytes); }, async remove(path) { files.delete(path); bins.delete(path); }, async rename(from, to) { if (fail !== "" && to === fail) throw new Error("full"); if (bins.has(from)) { const bin = bins.get(from); if (bin === undefined) throw new Error(`missing ${from}`); files.delete(to); bins.set(to, bin); bins.delete(from); return; } const text = files.get(from); if (text === undefined) throw new Error(`missing ${from}`); bins.delete(to); files.set(to, text); files.delete(from); }, async list(dir) { const pre = dir.endsWith("/") ? dir : `${dir}/`, names = new Set<string>(); for (const key of [...files.keys(), ...bins.keys()]) if (key.startsWith(pre)) { const rest = key.slice(pre.length), cut = rest.indexOf("/"); if (rest !== "") names.add(cut === -1 ? rest : rest.slice(0, cut)); } return [...names].sort(); } };
}
export function makerStore(root: Dir): MakerStore {
  const base = opfsStore(root);
  return { read: (path) => base.read(path), async readBlob(path) { try { const parts = path.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, {}); const got = await (await dir.getFileHandle(leaf)).getFile(); return got instanceof Blob ? got : null; } catch (e) { if (e instanceof Error && (e.name === "NotFoundError" || e.name === "TypeMismatchError")) return null; throw e; } }, write: (path, text) => base.write(path, text), async writeBytes(path, bytes) { const parts = path.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, { create: true }); const w = await (await dir.getFileHandle(leaf, { create: true })).createWritable(); try { await (w.write as unknown as (data: Uint8Array) => Promise<void>)(bytes); await w.close(); } catch (e) { await w.abort?.(); throw e; } }, remove: (path) => base.remove(path), list: (dir) => base.list(dir), async rename(from, to) { const parts = from.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, {}); const handle = await dir.getFileHandle(leaf) as Handle, destParts = to.split("/"), destLeaf = destParts.pop() ?? ""; let dest = root; for (const part of destParts) dest = await dest.getDirectoryHandle(part, { create: true }); if (handle.move !== undefined) { await handle.move(dest, destLeaf); return; } const file = await (await dir.getFileHandle(leaf)).getFile() as unknown as Blob; if (!(file instanceof Blob)) throw new Error(`missing ${from}`); const w = await (await dest.getFileHandle(destLeaf, { create: true })).createWritable(); await (w.write as unknown as (data: Uint8Array) => Promise<void>)(new Uint8Array(await file.arrayBuffer())); await w.close(); await base.remove(from); } };
}
export async function readTree(store: MakerStore, folder: string): Promise<Record<string, string>> {
  const out: Record<string, string> = {}, pre = folder.endsWith("/") ? folder : `${folder}/`;
  const walk = async (dir: string, rel: string): Promise<void> => { for (const name of await store.list(dir)) { if (rel === "" && name === "assets") continue; const child = `${dir}${name}`, next = rel === "" ? name : `${rel}/${name}`; let text: string | null = null, dirChild = false; try { text = await store.read(child); } catch (e) { if (e instanceof Error && e.name === "TypeMismatchError") dirChild = true; else throw e; } if (dirChild || (text === null && (await store.list(`${child}/`)).length > 0)) await walk(`${child}/`, next); else if (text !== null) out[next] = text; else throw new Error(`missing ${child}`); } };
  await walk(pre, ""); return out;
}
export async function commitWrites(store: MakerStore, folder: string, writes: readonly Write[]): Promise<WriteResult> {
  if (writes.length === 0) return { ok: true };
  const pre = folder.endsWith("/") ? folder : `${folder}/`, tmps: string[] = [];
  for (const write of writes) { const tmp = `${pre}${write.path}.tmp`; try { if ("bytes" in write) await store.writeBytes(tmp, write.bytes); else await store.write(tmp, write.text); tmps.push(tmp); } catch (e) { const pending: string[] = []; for (const tmpPath of tmps) { try { await store.remove(tmpPath); } catch (c) { pending.push(`${tmpPath}: ${c instanceof Error ? c.message : "remove failed"}`); } } if (pending.length > 0) throw new Error(`${e instanceof Error ? e.message : "write failed"}; cleanup ${pending.join("; ")}`); return failed(write.path); } }
  for (const write of writes) { try { await store.rename(`${pre}${write.path}.tmp`, `${pre}${write.path}`); } catch { return failed(write.path); } }
  return { ok: true };
}
export async function movePrefix(store: MakerStore, from: string, to: string): Promise<void> {
  const src = from.endsWith("/") ? from : `${from}/`, dest = to.endsWith("/") ? to : `${to}/`;
  for (const name of await store.list(`${src}assets/`)) await store.rename(`${src}assets/${name}`, `${dest}assets/${name}`);
  const files = await readTree(store, from), wrote: string[] = [];
  for (const [rel, text] of Object.entries(files)) { try { await store.write(`${dest}${rel}`, text); wrote.push(rel); } catch (e) { for (const relDone of wrote) await store.remove(`${dest}${relDone}`); throw e; } }
  for (const rel of Object.keys(files)) await store.remove(`${src}${rel}`);
  const drop = async (dir: string): Promise<void> => { const pre = dir.endsWith("/") ? dir : `${dir}/`; for (const name of await store.list(pre)) await drop(`${pre}${name}`); await store.remove(pre.slice(0, -1)); };
  await drop(src);
}
```

### `tools/play-stage/backdrop.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/backdrop.ts b/tools/play-stage/backdrop.ts
index b1012e3..2834707 100644
--- a/tools/play-stage/backdrop.ts
+++ b/tools/play-stage/backdrop.ts
@@ -15,17 +15,17 @@ export function backdropOf(project: unknown, map: unknown): BackLayer[] {
 }
 export type Bitmap = { readonly width: number; readonly height: number; close(): void };
 export type Loaded = { readonly miss: string | null; readonly row: { readonly sheet: { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number }; readonly depth: number; readonly repeat: BackLayer["repeat"] } | null };
-const missed = (file: string): Loaded => ({ miss: `Background picture missing: ${file}`, row: null });
-const bad = (file: string): Loaded => ({ miss: `Background picture ${file} couldn't be opened`, row: null });
-export async function loadLayer(layer: BackLayer, art: ((file: string) => Promise<Blob | null>) | undefined, open: (blob: Blob) => Promise<Bitmap>, keep: (bmp: Bitmap) => void): Promise<Loaded> {
+const missed = (file: string, what: string): Loaded => ({ miss: `${what} missing: ${file}`, row: null });
+const bad = (file: string, what: string): Loaded => ({ miss: `${what} ${file} couldn't be opened`, row: null });
+export async function loadLayer(layer: BackLayer, art: ((file: string) => Promise<Blob | null>) | undefined, open: (blob: Blob) => Promise<Bitmap>, keep: (bmp: Bitmap) => void, what = "Background picture"): Promise<Loaded> {
   const file = layer.file;
-  if (art === undefined) return missed(file);
+  if (art === undefined) return missed(file, what);
   let bmp: Bitmap | null = null;
   try {
-    const blob = await art(file); if (blob === null) return missed(file);
-    const pic = readPicture(new Uint8Array(await blob.arrayBuffer())); if (!pic.ok) return bad(file);
-    if (!fits(pic.w, pic.h)) return { miss: `Background picture ${file} is too big to open (${pic.w} × ${pic.h} px)`, row: null };
+    const blob = await art(file); if (blob === null) return missed(file, what);
+    const pic = readPicture(new Uint8Array(await blob.arrayBuffer())); if (!pic.ok) return bad(file, what);
+    if (!fits(pic.w, pic.h)) return { miss: `${what} ${file} is too big to open (${pic.w} × ${pic.h} px)`, row: null };
     bmp = await open(blob); const fw = bmp.width, fh = bmp.height; keep(bmp);
     return { miss: null, row: { sheet: { id: layer.assetId, columns: 1, fw, fh }, depth: layer.depth, repeat: layer.repeat } };
-  } catch { return bad(file); } finally { bmp?.close(); }
+  } catch { return bad(file, what); } finally { bmp?.close(); }
 }
```

The whole file at `605fc5de` (31 lines, git blob `2834707136e2ab08c88d3b0a7180319739c48489`, sha256 `c441a4843e174f09f080ee9d4f5099e268525e2e42e1bde4ce2c7479587f3077`):

```ts
import { fits, readPicture } from "./picture.ts";
export type BackLayer = { readonly assetId: string; readonly file: string; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" };
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
/** Look data only. `fit` is ignored (cover/stretch read as none). No ext skips the layer. Depth clamps to 0..1; absent or not finite is 1. */
export function backdropOf(project: unknown, map: unknown): BackLayer[] {
  const root = isObj(project) ? project : {}, inner = isObj(root["project"]) ? root["project"] : root, assets = isObj(inner["assets"]) ? inner["assets"] : isObj(root["assets"]) ? root["assets"] : {};
  const bg = isObj(map) && isObj(map["background"]) ? map["background"] : {}, layers = Array.isArray(bg["layers"]) ? bg["layers"] : [], out: BackLayer[] = [];
  for (const layer of layers) {
    if (!isObj(layer) || typeof layer["assetId"] !== "string") continue;
    const meta = assets[layer["assetId"]]; if (!isObj(meta) || typeof meta["ext"] !== "string") continue;
    const raw = layer["depth"], depth = typeof raw === "number" && Number.isFinite(raw) ? Math.min(1, Math.max(0, raw)) : 1, rep = layer["repeat"];
    out.push({ assetId: layer["assetId"], file: `assets/${layer["assetId"]}.${meta["ext"]}`, depth, repeat: rep === "x" || rep === "y" || rep === "both" || rep === "none" ? rep : "none" });
  }
  return out;
}
export type Bitmap = { readonly width: number; readonly height: number; close(): void };
export type Loaded = { readonly miss: string | null; readonly row: { readonly sheet: { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number }; readonly depth: number; readonly repeat: BackLayer["repeat"] } | null };
const missed = (file: string, what: string): Loaded => ({ miss: `${what} missing: ${file}`, row: null });
const bad = (file: string, what: string): Loaded => ({ miss: `${what} ${file} couldn't be opened`, row: null });
export async function loadLayer(layer: BackLayer, art: ((file: string) => Promise<Blob | null>) | undefined, open: (blob: Blob) => Promise<Bitmap>, keep: (bmp: Bitmap) => void, what = "Background picture"): Promise<Loaded> {
  const file = layer.file;
  if (art === undefined) return missed(file, what);
  let bmp: Bitmap | null = null;
  try {
    const blob = await art(file); if (blob === null) return missed(file, what);
    const pic = readPicture(new Uint8Array(await blob.arrayBuffer())); if (!pic.ok) return bad(file, what);
    if (!fits(pic.w, pic.h)) return { miss: `${what} ${file} is too big to open (${pic.w} × ${pic.h} px)`, row: null };
    bmp = await open(blob); const fw = bmp.width, fh = bmp.height; keep(bmp);
    return { miss: null, row: { sheet: { id: layer.assetId, columns: 1, fw, fh }, depth: layer.depth, repeat: layer.repeat } };
  } catch { return bad(file, what); } finally { bmp?.close(); }
}
```

### `tools/play-stage/board.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/board.ts b/tools/play-stage/board.ts
index f9283a3..bff735c 100644
--- a/tools/play-stage/board.ts
+++ b/tools/play-stage/board.ts
@@ -7,7 +7,7 @@ import { createGestureMapper } from "../../src/runtime/input/gestures.ts";
 import type { PointerSample } from "../../src/runtime/input/types.ts";
 import type { Pixels } from "../../src/runtime/render/bakes.ts";
 import type { Sheet } from "../../src/runtime/render/types.ts";
-import type { SceneAsset } from "../../src/runtime/scene/world-scene.ts";
+import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
 import { createPlayer } from "../../src/sim/player.ts";
 import type { DoorIntent } from "../../src/sim/types.ts";
 import { createWorld } from "../../src/sim/world.ts";
@@ -17,6 +17,7 @@ import { RECIPES, TEAM, TILE, docsToInput, recipeIn, recipeOf, type PlayDocs } f
 import { bundledDocs } from "./project.ts";
 import { createPlayFx, fxPx } from "./fx.ts";
 import { dress, dressPx, unitAsset } from "./looks.ts";
+import { assetOf, assetsOf, cellOf, layersOf, sized } from "./art.ts";
 import { paintOf, sidesOf } from "./sides.ts";
 
 export { recipeOf, TILE };
@@ -25,8 +26,8 @@ const FONT: Readonly<Record<string, readonly number[]>> = {
   M: [17, 27, 21, 21, 17, 17, 17], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 27, 17], "?": [14, 17, 2, 4, 4, 0, 4],
 };
 const cache = new Map<string, Pixels>();
-const sheet = (id: string): Sheet => ({ id, columns: 1, fw: TILE, fh: TILE });
-const REACH = sheet("play:reach-player"), PATH = sheet("play:path-player"), AIM_A = sheet("play:aim-attack"), AIM_S = sheet("play:aim-spell");
+type Size = { readonly w: number; readonly h: number };
+const sheet = (id: string, cell: Size): Sheet => ({ id, columns: 1, fw: cell.w, fh: cell.h });
 function bake(id: string, rgb: number, letter: string): Pixels {
   const hit = cache.get(id); if (hit !== undefined) return hit;
   const data = new Uint8ClampedArray(TILE * TILE * 4), r = (rgb >>> 16) & 255, g = (rgb >>> 8) & 255, b = rgb & 255;
@@ -66,8 +67,8 @@ export function pixelsOf(id: string): Pixels | undefined {
 export const MIN_CELL_CSS = 44;
 export const HUD_TOP = 48, ROW_FOOT = 88, PLATE_H = 44, HUD_FOOT = ROW_FOOT + PLATE_H;
 export const boardBox = (viewH: number): { top: number; height: number } => ({ top: HUD_TOP, height: Math.max(0, viewH - HUD_TOP - HUD_FOOT) });
-export function fit(devW: number, devH: number, cols: number, rows: number, dpr: number): { s: number; padX: number; padY: number } {
-  const mw = cols * TILE, mh = rows * TILE, fitted = Math.floor(Math.min(devW / mw, devH / mh)), minS = Math.ceil((MIN_CELL_CSS * dpr) / TILE);
+export function fit(devW: number, devH: number, cols: number, rows: number, dpr: number, cell: Size = { w: TILE, h: TILE }): { s: number; padX: number; padY: number } {
+  const mw = cols * cell.w, mh = rows * cell.h, fitted = Math.floor(Math.min(devW / mw, devH / mh)), minS = Math.ceil((MIN_CELL_CSS * dpr) / Math.min(cell.w, cell.h));
   const s = Math.max(Number.isFinite(minS) && minS >= 1 ? minS : 1, Number.isFinite(fitted) && fitted >= 1 ? fitted : 1);
   return { s, padX: Math.floor((devW - Math.floor(devW / s) * s) / 2), padY: Math.floor((devH - Math.floor(devH / s) * s) / 2) };
 }
@@ -91,11 +92,14 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
   const budget = spent.out;
   const player = createPlayer(world, { side: sides.me, moveMs, nextId: () => `p${n += 1}`, step, spellOf: (id) => { const u = world.units.get(id); return u === undefined ? undefined : spellRef(body.rules, u.unitId); } });
   const bot = botAbilityPriority({ setup: body.rules, stepReach: step.reach, actionsPerTurn: budget.actionsPerTurn });
-  const gestures = createGestureMapper({ cellPx: TILE, tapMaxPx: 12, holdMs: 500 }, { cols: world.grid.cols, rows: world.grid.rows, unitAt: (at) => world.units.occupantAt(at) });
-  const fx = createPlayFx(body.effects, (caster, ref) => { const id = world.units.get(caster)?.unitId; return id === undefined || body.fxOf === undefined ? undefined : body.fxOf[`${id}|${ref}`]; }, body.fxBuiltins), paint = new Map<string, { readonly sprite: string; readonly asset: SceneAsset }>(), seen = new Map<string, string>();
-  let looks = dress(world.grid, body.looks), artBox: Record<string, SceneAsset> | null = null, artKey = "";
-  const marks = (body.links ?? []).map((link) => ({ band: "fxGround" as const, sheet: { id: `play:link-${Object.hasOwn(SHAPE, link.type) ? link.type : "link"}`, columns: 1, fw: 16, fh: 16 }, x: link.at.c * TILE, y: link.at.r * TILE }));
-  for (const u of world.units.all()) { const recipeId = recipeIn(body.recipes, u.unitId).id, tone = paintOf(u.side, sides.me), prior = seen.get(recipeId); if (prior === undefined) seen.set(recipeId, tone); paint.set(u.id, { sprite: prior === undefined || prior === tone ? recipeId : `${recipeId}@${tone}`, asset: unitAsset(`${recipeId}@${tone}`) }); }
+  const cell = cellOf(body.manifest, body.map), REACH = sheet("play:reach-player", cell), PATH = sheet("play:path-player", cell), AIM_A = sheet("play:aim-attack", cell), AIM_S = sheet("play:aim-spell", cell);
+  const gestures = createGestureMapper({ cellPx: cell.w, tapMaxPx: 12, holdMs: 500 }, { cols: world.grid.cols, rows: world.grid.rows, unitAt: (at) => world.units.occupantAt(at) });
+  const fx = createPlayFx(body.effects, (caster, ref) => { const id = world.units.get(caster)?.unitId; return id === undefined || body.fxOf === undefined ? undefined : body.fxOf[`${id}|${ref}`]; }, body.fxBuiltins, cell), paint = new Map<string, { readonly sprite: string; readonly asset: SceneAsset }>(), seen = new Map<string, string>();
+  let looks = dress(world.grid, body.looks, false, cell), artBox: Record<string, SceneAsset> | null = null, artKey = "", shots: Readonly<Record<string, SceneAsset>> = {}, drawn: SceneLayer[] = [], memo = new WeakMap<readonly SceneLayer[], readonly SceneLayer[]>();
+  /** With map picture layers loaded, they replace the synthetic ground (layer 0); one array per base, so the scene cache holds. */
+  const layered = (base: readonly SceneLayer[]): readonly SceneLayer[] => (drawn.length === 0 ? base : (memo.get(base) ?? memo.set(base, [...drawn, ...base.slice(1)]).get(base) ?? base));
+  const marks = (body.links ?? []).map((link) => ({ band: "fxGround" as const, sheet: sheet(`play:link-${Object.hasOwn(SHAPE, link.type) ? link.type : "link"}`, cell), x: link.at.c * cell.w, y: link.at.r * cell.h }));
+  for (const u of world.units.all()) { const recipeId = recipeIn(body.recipes, u.unitId).id, tone = paintOf(u.side, sides.me), prior = seen.get(recipeId); if (prior === undefined) seen.set(recipeId, tone); paint.set(u.id, { sprite: prior === undefined || prior === tone ? recipeId : `${recipeId}@${tone}`, asset: unitAsset(`${recipeId}@${tone}`, cell) }); }
   let selected: string | null = null, pending: Sq | null = null, reach: Sq[] = [], preview: Sq[] = [], walk: Walk | null = null, aims: Sq[] = [], aimKind: "basic" | "spell" = "basic", followId: string | null = null, onLand: (() => void) | null = null;
   let route: (intent: DoorIntent) => unknown = (intent) => intend(intent);
   const mark = (): void => { reach = selected === null ? [] : reachCells(world.grid, world.units, selected, step.reach); };
@@ -136,8 +140,17 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
     return stepped;
   };
   return {
-    world, step, intend, sync, bot, pixels: pixelsOf, autoWait, go, fx, looks, sides,
-    bare(): void { looks = dress(world.grid, body.looks, true); artBox = null; },
+    world, step, intend, sync, bot, pixels: sized(pixelsOf, cell), autoWait, go, fx, looks, sides, cell,
+    bare(): void { looks = dress(world.grid, body.looks, true, cell); artBox = null; },
+    /** Loaded tileset/sprite pictures (asset id, picture size). Returns the ids whose meta can't be drawn. */
+    pictures(rows: readonly { readonly assetId: string; readonly w: number; readonly h: number }[]): string[] {
+      const bag = assetsOf(body.manifest), got = rows.map((row) => [row.assetId, assetOf(Object.hasOwn(bag, row.assetId) ? bag[row.assetId] : undefined, row.assetId, row.w, row.h, cell)] as const);
+      shots = Object.fromEntries(got.flatMap(([id, asset]) => (asset === null ? [] : [[id, asset]])));
+      drawn = layersOf(body.map).filter((l) => Object.hasOwn(shots, l.tileset ?? ""));
+      memo = new WeakMap();
+      artBox = null;
+      return got.flatMap(([id, asset]) => (asset === null ? [id] : []));
+    },
     focus(id: string | null): void { selected = id; pending = null; preview = []; mark(); },
     arm(next: Walk): void { walk = next; sync(); },
     landed(fn: (() => void) | null): void { onLand = fn; },
@@ -149,12 +162,12 @@ export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
     pointer(sample: PointerSample): void { for (const intent of gestures(sample)) route(intent); },
     scene() {
       sync();
-      const aimSheet = aimKind === "spell" ? AIM_S : AIM_A, aimOver = world.phases.battle === "targeting" ? aims.map((c) => ({ band: "fxGround" as const, sheet: aimSheet, x: c.c * TILE, y: c.r * TILE })) : [];
-      const overlays = selected === null && world.phases.battle !== "targeting" ? marks : [...(selected === null ? [] : reach.map((c) => ({ band: "fxGround" as const, sheet: REACH, x: c.c * TILE, y: c.r * TILE }))), ...(selected === null ? [] : preview.map((c) => ({ band: "fxGround" as const, sheet: PATH, x: c.c * TILE, y: c.r * TILE }))), ...aimOver, ...marks];
-      const key = world.units.all().map((u) => paint.get(u.id)?.sprite ?? "").join("\0"); if (artBox === null || artKey !== key) { artKey = key; artBox = { ...looks.assets, "play:fx": { sheet: { id: "play:fx", columns: 4, fw: TILE, fh: TILE } } }; }
+      const aimSheet = aimKind === "spell" ? AIM_S : AIM_A, aimOver = world.phases.battle === "targeting" ? aims.map((c) => ({ band: "fxGround" as const, sheet: aimSheet, x: c.c * cell.w, y: c.r * cell.h })) : [];
+      const overlays = selected === null && world.phases.battle !== "targeting" ? marks : [...(selected === null ? [] : reach.map((c) => ({ band: "fxGround" as const, sheet: REACH, x: c.c * cell.w, y: c.r * cell.h }))), ...(selected === null ? [] : preview.map((c) => ({ band: "fxGround" as const, sheet: PATH, x: c.c * cell.w, y: c.r * cell.h }))), ...aimOver, ...marks];
+      const key = world.units.all().map((u) => paint.get(u.id)?.sprite ?? "").join("\0"); if (artBox === null || artKey !== key) { artKey = key; artBox = { ...looks.assets, ...shots, "play:fx": { sheet: { id: "play:fx", columns: 4, fw: cell.w, fh: cell.h } } }; }
       const assets = artBox;
-      const units = world.units.all().map((u) => { const row = paint.get(u.id); if (row === undefined) throw new Error("play: paint"); assets[row.sprite] = row.asset; return { id: u.id, sprite: row.sprite, at: { c: u.at.c, r: u.at.r }, offset: u.offset, facing: u.facing, alive: u.alive }; });
-      return { cols: world.grid.cols, rows: world.grid.rows, tileW: TILE, tileH: TILE, mapSeed: world.seed, assets, layers: looks.layers, units, objects: looks.objects, overlays, effects: fx.ingest(world.log, world.clock.stepMs, world.clock.now()), style: looks.style, waterTiles: looks.waterTiles, seeThroughCanopy: true as const };
+      const units = world.units.all().map((u) => { const row = paint.get(u.id), pic = body.sprites?.[u.unitId]; if (row === undefined) throw new Error("play: paint"); assets[row.sprite] = row.asset; return { id: u.id, sprite: pic !== undefined && Object.hasOwn(shots, pic) ? pic : row.sprite, at: { c: u.at.c, r: u.at.r }, offset: u.offset, facing: u.facing, alive: u.alive }; });
+      return { cols: world.grid.cols, rows: world.grid.rows, tileW: cell.w, tileH: cell.h, mapSeed: world.seed, assets, layers: layered(looks.layers), units, objects: looks.objects, overlays, effects: fx.ingest(world.log, world.clock.stepMs, world.clock.now()), style: looks.style, waterTiles: looks.waterTiles, seeThroughCanopy: true as const };
     },
   };
 }
```

The whole file at `605fc5de` (173 lines, git blob `bff735cc85b0e22652d9b62b5fbc5e7d41547298`, sha256 `652a1f5295e3bd8db86563a9a6f714b1c0e797fc1e07c0cae503029f4b125826`):

```ts
import { installOne } from "../../src/rules/behaviours/registry.ts";
import { reachCells, walkTo } from "../../src/rules/move/path.ts";
import { STEP_PATTERN } from "../../src/rules/move/step-pattern.ts";
import { ACTION_BUDGET } from "../../src/rules/turns/action-budget.ts";
import { botAbilityPriority } from "../../src/rules/turns/bot-ability-priority.ts";
import { createGestureMapper } from "../../src/runtime/input/gestures.ts";
import type { PointerSample } from "../../src/runtime/input/types.ts";
import type { Pixels } from "../../src/runtime/render/bakes.ts";
import type { Sheet } from "../../src/runtime/render/types.ts";
import type { SceneAsset, SceneLayer } from "../../src/runtime/scene/world-scene.ts";
import { createPlayer } from "../../src/sim/player.ts";
import type { DoorIntent } from "../../src/sim/types.ts";
import { createWorld } from "../../src/sim/world.ts";
import { xGo, type Event } from "../../src/state/index.ts";
import type { Sq } from "../../src/types/core-types.ts";
import { RECIPES, TEAM, TILE, docsToInput, recipeIn, recipeOf, type PlayDocs } from "./load.ts";
import { bundledDocs } from "./project.ts";
import { createPlayFx, fxPx } from "./fx.ts";
import { dress, dressPx, unitAsset } from "./looks.ts";
import { assetOf, assetsOf, cellOf, layersOf, sized } from "./art.ts";
import { paintOf, sidesOf } from "./sides.ts";

export { recipeOf, TILE };
const FONT: Readonly<Record<string, readonly number[]>> = {
  A: [14, 17, 17, 31, 17, 17, 17], C: [14, 17, 16, 16, 16, 17, 14], K: [17, 18, 20, 24, 20, 18, 17],
  M: [17, 27, 21, 21, 17, 17, 17], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 27, 17], "?": [14, 17, 2, 4, 4, 0, 4],
};
const cache = new Map<string, Pixels>();
type Size = { readonly w: number; readonly h: number };
const sheet = (id: string, cell: Size): Sheet => ({ id, columns: 1, fw: cell.w, fh: cell.h });
function bake(id: string, rgb: number, letter: string): Pixels {
  const hit = cache.get(id); if (hit !== undefined) return hit;
  const data = new Uint8ClampedArray(TILE * TILE * 4), r = (rgb >>> 16) & 255, g = (rgb >>> 8) & 255, b = rgb & 255;
  for (let i = 0; i < data.length; i += 4) { data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255; }
  const rows = letter === "" ? undefined : FONT[letter] ?? FONT["?"];
  if (rows !== undefined) for (let y = 0; y < rows.length; y += 1) { const bits = rows[y] ?? 0; for (let x = 0; x < 5; x += 1) if ((bits & (1 << (4 - x))) !== 0) { const o = ((y + 4) * TILE + (x + 5)) * 4; data[o] = 248; data[o + 1] = 244; data[o + 2] = 230; data[o + 3] = 255; } }
  const px = { w: TILE, h: TILE, data }; cache.set(id, px); return px;
}
const SHAPE: Readonly<Record<string, readonly number[]>> = {
  stairs: [0, 0, 0, 15360, 15360, 15360, 0, 16320, 16320, 16320, 0, 16380, 16380, 16380, 0, 0],
  door: [0, 0, 4080, 4080, 3120, 3120, 3120, 3120, 4080, 4080, 4080, 4080, 4080, 4080, 0, 0],
  gate: [0, 0, 0, 8184, 4680, 4680, 4680, 4680, 4680, 4680, 4680, 4680, 8184, 0, 0, 0],
  link: [0, 0, 0, 128, 448, 992, 2032, 4088, 2032, 992, 448, 128, 0, 0, 0, 0],
};
function linkPx(kind: string): Pixels | undefined {
  const rows = Object.hasOwn(SHAPE, kind) ? SHAPE[kind] : undefined; if (rows === undefined) return undefined;
  const id = `play:link-${kind}`, hit = cache.get(id); if (hit !== undefined) return hit;
  const data = new Uint8ClampedArray(16 * 16 * 4), bit = (x: number, y: number): boolean => x >= 0 && y >= 0 && x < 16 && y < 16 && ((rows[y] ?? 0) & (1 << x)) !== 0;
  for (let y = 0; y < 16; y += 1) for (let x = 0; x < 16; x += 1) {
    const lit = bit(x, y); let edge = false; if (!lit) for (let dy = -1; dy <= 1 && !edge; dy += 1) for (let dx = -1; dx <= 1; dx += 1) if ((dx !== 0 || dy !== 0) && bit(x + dx, y + dy)) edge = true;
    if (!lit && !edge) continue; const o = (y * 16 + x) * 4; data[o] = lit ? 248 : 16; data[o + 1] = lit ? 244 : 20; data[o + 2] = lit ? 230 : 28; data[o + 3] = 255;
  }
  const px = { w: 16, h: 16, data }; cache.set(id, px); return px;
}
export function pixelsOf(id: string): Pixels | undefined {
  if (id.startsWith("play:link-")) return linkPx(id.slice(10));
  const dressed = dressPx(id); if (dressed !== undefined) return dressed;
  const sparked = fxPx(id); if (sparked !== undefined) return sparked;
  if (id === "play:floor") return bake(id, 0x243044, "");
  if (id === "play:reach-player") return bake(id, 0x3b82f6, "");
  if (id === "play:path-player") return bake(id, 0xf0c14a, "");
  if (id === "play:aim-attack") return bake(id, 0xe04848, "");
  if (id === "play:aim-spell") return bake(id, 0xf08a30, "");
  for (const recipe of Object.values(RECIPES)) if (recipe.id === id) return bake(id, TEAM.neutral, recipe.name.slice(0, 1));
  return id.startsWith("starter:unknown-") ? bake(id, TEAM.neutral, "?") : undefined;
}
export const MIN_CELL_CSS = 44;
export const HUD_TOP = 48, ROW_FOOT = 88, PLATE_H = 44, HUD_FOOT = ROW_FOOT + PLATE_H;
export const boardBox = (viewH: number): { top: number; height: number } => ({ top: HUD_TOP, height: Math.max(0, viewH - HUD_TOP - HUD_FOOT) });
export function fit(devW: number, devH: number, cols: number, rows: number, dpr: number, cell: Size = { w: TILE, h: TILE }): { s: number; padX: number; padY: number } {
  const mw = cols * cell.w, mh = rows * cell.h, fitted = Math.floor(Math.min(devW / mw, devH / mh)), minS = Math.ceil((MIN_CELL_CSS * dpr) / Math.min(cell.w, cell.h));
  const s = Math.max(Number.isFinite(minS) && minS >= 1 ? minS : 1, Number.isFinite(fitted) && fitted >= 1 ? fitted : 1);
  return { s, padX: Math.floor((devW - Math.floor(devW / s) * s) / 2), padY: Math.floor((devH - Math.floor(devH / s) * s) / 2) };
}
/** Own ability rows only. A prototype key such as `constructor` is not a spell. */
export function spellRef(setup: { readonly abilities?: Readonly<Record<string, readonly { readonly effectRef: string }[]>> }, id: string): string | undefined {
  const bag = setup.abilities; if (bag === undefined || !Object.hasOwn(bag, id)) return undefined; return bag[id]?.[0]?.effectRef;
}
type Walk = { path: readonly Sq[]; from: Sq; t0: number; dur: number };
export function createPlay(docs?: PlayDocs, moveMs = 200, autoWait = true) {
  const body = docs ?? bundledDocs(), talk = body.talk ?? {}, chosen = body.chosen ?? [], tiles = body.tiles ?? [];
  const world = createWorld(docsToInput({ ...body, talk, chosen, tiles }).input);
  const sides = sidesOf(body.stage, world.units.all());
  const go = (e: Event): void => { const from = world.phases.battle; if (from === undefined) throw new Error("play: phase"); world.phases = { ...world.phases, battle: xGo(from, e) }; };
  go({ type: "BATTLE_READY" }); go({ type: "DEPLOY_DONE" }); go({ type: "ROUND_BEGIN" }); go({ type: "SIDE_BEGIN" });
  const installed = installOne(STEP_PATTERN, {});
  if (installed.out === null) throw new Error("play: step-pattern");
  const step = installed.out;
  let n = 0;
  const spent = installOne(ACTION_BUDGET, {});
  if (spent.out === null) throw new Error("play: action-budget");
  const budget = spent.out;
  const player = createPlayer(world, { side: sides.me, moveMs, nextId: () => `p${n += 1}`, step, spellOf: (id) => { const u = world.units.get(id); return u === undefined ? undefined : spellRef(body.rules, u.unitId); } });
  const bot = botAbilityPriority({ setup: body.rules, stepReach: step.reach, actionsPerTurn: budget.actionsPerTurn });
  const cell = cellOf(body.manifest, body.map), REACH = sheet("play:reach-player", cell), PATH = sheet("play:path-player", cell), AIM_A = sheet("play:aim-attack", cell), AIM_S = sheet("play:aim-spell", cell);
  const gestures = createGestureMapper({ cellPx: cell.w, tapMaxPx: 12, holdMs: 500 }, { cols: world.grid.cols, rows: world.grid.rows, unitAt: (at) => world.units.occupantAt(at) });
  const fx = createPlayFx(body.effects, (caster, ref) => { const id = world.units.get(caster)?.unitId; return id === undefined || body.fxOf === undefined ? undefined : body.fxOf[`${id}|${ref}`]; }, body.fxBuiltins, cell), paint = new Map<string, { readonly sprite: string; readonly asset: SceneAsset }>(), seen = new Map<string, string>();
  let looks = dress(world.grid, body.looks, false, cell), artBox: Record<string, SceneAsset> | null = null, artKey = "", shots: Readonly<Record<string, SceneAsset>> = {}, drawn: SceneLayer[] = [], memo = new WeakMap<readonly SceneLayer[], readonly SceneLayer[]>();
  /** With map picture layers loaded, they replace the synthetic ground (layer 0); one array per base, so the scene cache holds. */
  const layered = (base: readonly SceneLayer[]): readonly SceneLayer[] => (drawn.length === 0 ? base : (memo.get(base) ?? memo.set(base, [...drawn, ...base.slice(1)]).get(base) ?? base));
  const marks = (body.links ?? []).map((link) => ({ band: "fxGround" as const, sheet: sheet(`play:link-${Object.hasOwn(SHAPE, link.type) ? link.type : "link"}`, cell), x: link.at.c * cell.w, y: link.at.r * cell.h }));
  for (const u of world.units.all()) { const recipeId = recipeIn(body.recipes, u.unitId).id, tone = paintOf(u.side, sides.me), prior = seen.get(recipeId); if (prior === undefined) seen.set(recipeId, tone); paint.set(u.id, { sprite: prior === undefined || prior === tone ? recipeId : `${recipeId}@${tone}`, asset: unitAsset(`${recipeId}@${tone}`, cell) }); }
  let selected: string | null = null, pending: Sq | null = null, reach: Sq[] = [], preview: Sq[] = [], walk: Walk | null = null, aims: Sq[] = [], aimKind: "basic" | "spell" = "basic", followId: string | null = null, onLand: (() => void) | null = null;
  let route: (intent: DoorIntent) => unknown = (intent) => intend(intent);
  const mark = (): void => { reach = selected === null ? [] : reachCells(world.grid, world.units, selected, step.reach); };
  const sync = (): void => {
    if (walk === null || selected === null) return;
    const t = walk.dur <= 0 ? 1 : (world.clock.now() - walk.t0) / walk.dur;
    if (t >= 1) {
      world.units.setOffset(selected, null);
      const from = world.phases.battle;
      if (from === "moving") { let phase = xGo(from, { type: "MOVE_DONE" }); if (autoWait) { phase = xGo(phase, { type: "WAIT" }); phase = xGo(phase, { type: "UNIT_DONE", next: "idle" }); } world.phases = { ...world.phases, battle: phase }; }
      walk = null; pending = null; preview = []; mark(); onLand?.(); return;
    }
    const steps = walk.path.length, f = t * steps, i = Math.min(steps - 1, Math.floor(f)), a = i === 0 ? walk.from : walk.path[i - 1], b = walk.path[i];
    if (a === undefined || b === undefined) return;
    world.units.setOffset(selected, { dx: (b.c - a.c) * (f - i), dy: (b.r - a.r) * (f - i) });
  };
  const intend = (intent: DoorIntent) => {
    if (intent.type === "SelectUnit") {
      const stepped = player.feed(intent);
      pending = null; preview = [];
      selected = stepped.reject === null ? intent.unitId : selected;
      if (stepped.reject !== null) selected = null;
      mark(); return stepped;
    }
    if (intent.type === "Cancel") { pending = null; preview = []; return player.feed(intent); }
    if (intent.type !== "TargetCell") return player.feed(intent);
    const at = intent.at, same = pending !== null && pending.c === at.c && pending.r === at.r, targeting = world.phases.battle === "targeting";
    const on = (targeting ? aims : reach).some((c) => c.c === at.c && c.r === at.r);
    if (!same && !on) { pending = null; preview = []; return { reject: "notReachable" as const, preview: [] as readonly Sq[] }; }
    if (!same) { pending = { c: at.c, r: at.r }; preview = targeting ? [pending] : (selected === null ? [] : walkTo(world.grid, world.units, selected, step.reach, at) ?? []); return { preview }; }
    const stepped = player.feed(intent);
    pending = null; preview = [];
    if (stepped.action?.kind === "move" && stepped.path !== undefined && selected !== null) {
      const u = world.units.get(selected);
      walk = { path: stepped.path, from: { c: u?.at.c ?? at.c, r: u?.at.r ?? at.r }, t0: world.clock.now(), dur: stepped.action.durationMs ?? 0 };
      followId = selected; sync();
    }
    return stepped;
  };
  return {
    world, step, intend, sync, bot, pixels: sized(pixelsOf, cell), autoWait, go, fx, looks, sides, cell,
    bare(): void { looks = dress(world.grid, body.looks, true, cell); artBox = null; },
    /** Loaded tileset/sprite pictures (asset id, picture size). Returns the ids whose meta can't be drawn. */
    pictures(rows: readonly { readonly assetId: string; readonly w: number; readonly h: number }[]): string[] {
      const bag = assetsOf(body.manifest), got = rows.map((row) => [row.assetId, assetOf(Object.hasOwn(bag, row.assetId) ? bag[row.assetId] : undefined, row.assetId, row.w, row.h, cell)] as const);
      shots = Object.fromEntries(got.flatMap(([id, asset]) => (asset === null ? [] : [[id, asset]])));
      drawn = layersOf(body.map).filter((l) => Object.hasOwn(shots, l.tileset ?? ""));
      memo = new WeakMap();
      artBox = null;
      return got.flatMap(([id, asset]) => (asset === null ? [id] : []));
    },
    focus(id: string | null): void { selected = id; pending = null; preview = []; mark(); },
    arm(next: Walk): void { walk = next; sync(); },
    landed(fn: (() => void) | null): void { onLand = fn; },
    get aims() { return aims; }, set aims(v: readonly Sq[]) { aims = v.map((c) => ({ c: c.c, r: c.r })); },
    get aimKind() { return aimKind; }, set aimKind(v: "basic" | "spell") { aimKind = v; },
    get followId() { return followId; }, set followId(v: string | null) { followId = v; },
    get selected() { return selected; }, get reach() { return reach; }, get pending() { return pending; }, get walk() { return walk; },
    get feed() { return route; }, set feed(fn: (intent: DoorIntent) => unknown) { route = fn; },
    pointer(sample: PointerSample): void { for (const intent of gestures(sample)) route(intent); },
    scene() {
      sync();
      const aimSheet = aimKind === "spell" ? AIM_S : AIM_A, aimOver = world.phases.battle === "targeting" ? aims.map((c) => ({ band: "fxGround" as const, sheet: aimSheet, x: c.c * cell.w, y: c.r * cell.h })) : [];
      const overlays = selected === null && world.phases.battle !== "targeting" ? marks : [...(selected === null ? [] : reach.map((c) => ({ band: "fxGround" as const, sheet: REACH, x: c.c * cell.w, y: c.r * cell.h }))), ...(selected === null ? [] : preview.map((c) => ({ band: "fxGround" as const, sheet: PATH, x: c.c * cell.w, y: c.r * cell.h }))), ...aimOver, ...marks];
      const key = world.units.all().map((u) => paint.get(u.id)?.sprite ?? "").join("\0"); if (artBox === null || artKey !== key) { artKey = key; artBox = { ...looks.assets, ...shots, "play:fx": { sheet: { id: "play:fx", columns: 4, fw: cell.w, fh: cell.h } } }; }
      const assets = artBox;
      const units = world.units.all().map((u) => { const row = paint.get(u.id), pic = body.sprites?.[u.unitId]; if (row === undefined) throw new Error("play: paint"); assets[row.sprite] = row.asset; return { id: u.id, sprite: pic !== undefined && Object.hasOwn(shots, pic) ? pic : row.sprite, at: { c: u.at.c, r: u.at.r }, offset: u.offset, facing: u.facing, alive: u.alive }; });
      return { cols: world.grid.cols, rows: world.grid.rows, tileW: cell.w, tileH: cell.h, mapSeed: world.seed, assets, layers: layered(looks.layers), units, objects: looks.objects, overlays, effects: fx.ingest(world.log, world.clock.stepMs, world.clock.now()), style: looks.style, waterTiles: looks.waterTiles, seeThroughCanopy: true as const };
    },
  };
}
```

### `tools/play-stage/build.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/build.ts b/tools/play-stage/build.ts
index 83f477f..767668f 100644
--- a/tools/play-stage/build.ts
+++ b/tools/play-stage/build.ts
@@ -8,7 +8,7 @@ import { fileURLToPath } from "node:url";
 export const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
 export const ENTRY = "tools/play-stage/page.ts", PAGE = "tools/play-stage/index.html", SCRIPT = ['src="./page.ts"', 'src="./tools/play-stage/page.js"'] as const;
 export const toHtml = (html: string): string => html.replace(SCRIPT[0], SCRIPT[1]).replace("</title>", '</title><link rel="icon" href="data:,">');
-export const sha = (text: string): string => createHash("sha256").update(text).digest("hex");
+export const sha = (text: string | Uint8Array): string => createHash("sha256").update(text).digest("hex");
 export const strip = (src: string): string => stripTypeScriptTypes(src, { mode: "strip" });
 export const ours = (text: string): boolean => { const keys = [...text.matchAll(/\n {2}"([^"\\]+)":/g)].map((m) => m[1] ?? ""); return keys.join() === "commit,node,entry,files" && /\n {2}"commit": "[0-9a-f]{40}",\n/.test(text) && /\n {2}"node": "[^"\\]*",\n/.test(text) && /\n {2}"entry": "index.html",\n/.test(text) && /\n {2}"files": \{/.test(text); };
 export const onlyBuild = (out: string, text: string): boolean => { const files = new Set([...text.matchAll(/\n {4}"([^"\\]+)":/g)].map((m) => m[1] ?? "")); return readdirSync(out, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).every((e) => { const name = relative(out, join(e.parentPath, e.name)).replaceAll("\\", "/"); return name === "build.json" || files.has(name); }); };
```

The whole file at `605fc5de` (50 lines, git blob `767668f4a31d7b107f9bab33613f6af19b7a2d20`, sha256 `f3659dd8488fd6e1bb2f3c4ea727fdba9005985410f449aa3fdea64228e90c74`):

```ts
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
export const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
export const ENTRY = "tools/play-stage/page.ts", PAGE = "tools/play-stage/index.html", SCRIPT = ['src="./page.ts"', 'src="./tools/play-stage/page.js"'] as const;
export const toHtml = (html: string): string => html.replace(SCRIPT[0], SCRIPT[1]).replace("</title>", '</title><link rel="icon" href="data:,">');
export const sha = (text: string | Uint8Array): string => createHash("sha256").update(text).digest("hex");
export const strip = (src: string): string => stripTypeScriptTypes(src, { mode: "strip" });
export const ours = (text: string): boolean => { const keys = [...text.matchAll(/\n {2}"([^"\\]+)":/g)].map((m) => m[1] ?? ""); return keys.join() === "commit,node,entry,files" && /\n {2}"commit": "[0-9a-f]{40}",\n/.test(text) && /\n {2}"node": "[^"\\]*",\n/.test(text) && /\n {2}"entry": "index.html",\n/.test(text) && /\n {2}"files": \{/.test(text); };
export const onlyBuild = (out: string, text: string): boolean => { const files = new Set([...text.matchAll(/\n {4}"([^"\\]+)":/g)].map((m) => m[1] ?? "")); return readdirSync(out, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).every((e) => { const name = relative(out, join(e.parentPath, e.name)).replaceAll("\\", "/"); return name === "build.json" || files.has(name); }); };
const RENAME = /(from\s+|import\s+)"(\.[^"]*)"/g;
export function toJs(rel: string, src: string, dep: (rel: string) => void): string {
  const out = strip(src).replace(RENAME, (all, pre: string, spec: string) => { const json = spec.endsWith(".json"), next = json ? `${spec}.js` : spec.replace(/\.ts$/, ".js"), base = posix.normalize(posix.join(posix.dirname(rel), spec)), file = json ? base : base.replace(/\.js$/, ".ts"); dep(json || file.endsWith(".ts") ? file : `${file}.ts`); return `${pre}"${next}"`; }).replace(/\s+with\s*\{\s*type:\s*"json"\s*\}/g, "");
  const bad = /(?:from\s+|import\s+)"([^."][^"]*)"/.exec(out); if (bad !== null) throw new Error(`build: non-relative import ${bad[1] ?? ""} in ${rel}`); return out;
}
export const refuse = (head: string, asked: string | undefined, dirty: string): string | null => dirty !== "" ? "build: the checkout has uncommitted changes; build.json must name a real commit" : asked !== undefined && asked !== head ? `build: ${asked} is not the checked-out commit ${head}; check it out first` : null;
export const DEV_ONLY = "// dev-only";
export function release(src: string, rel = ""): string {
  return src.split("\n").filter((line) => {
    const cut = line.trimEnd(), code = cut.endsWith(DEV_ONLY) ? cut.slice(0, -DEV_ONLY.length).trimEnd() : null;
    if (code !== null) { if (code !== 'import { DEV } from "./dev.ts";' && !/^if \(DEV\)/.test(code)) throw new Error(`release: ${rel} dev-only line must be an if (DEV) statement`); return false; }
    if (/(^|[^A-Za-z0-9_])DEV([^A-Za-z0-9_]|$)/.test(line)) throw new Error(`release: ${rel} DEV is used outside a dev-only line`);
    return true;
  }).join("\n");
}
export function build(out: string, commit: string, root: string = ROOT, dev = false): string {
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error("build: commit must be a full 40-character sha");
  const bj = join(out, "build.json"), prior = existsSync(out) && readdirSync(out).length > 0, text = prior && existsSync(bj) ? readFileSync(bj, "utf8") : "";
  if (prior && (text === "" || !ours(text) || !onlyBuild(out, text))) throw new Error(text === "" ? `build: ${out} is not empty; give an empty folder` : `build: ${out}/build.json is not one this builder wrote (commit, node, entry, files) or the folder holds other files; give an empty folder`);
  const bag = new Map<string, string>(), seen = new Set<string>();
  const walk = (rel: string): void => { if (seen.has(rel)) return; seen.add(rel); if (rel.includes("editor")) throw new Error(`build: ${rel}`); const raw = readFileSync(join(root, rel), "utf8"); if (rel.endsWith(".json")) bag.set(`${rel}.js`, `export default ${raw.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}`); else bag.set(rel.replace(/\.ts$/, ".js"), toJs(rel, dev ? raw : release(raw, rel), walk)); };
  walk(ENTRY); bag.set("index.html", toHtml(readFileSync(join(root, PAGE), "utf8")));
  const files = Object.fromEntries([...bag].sort(([a], [b]) => (a < b ? -1 : 1))), sums = Object.fromEntries(Object.keys(files).map((k) => [k, sha(files[k] ?? "")]));
  const body = `${JSON.stringify({ commit, node: process.versions.node, entry: "index.html", files: sums }, null, 2)}\n`;
  if (existsSync(out)) rmSync(out, { recursive: true });
  mkdirSync(out, { recursive: true });
  for (const [name, src] of Object.entries(files)) { const dest = join(out, name); mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, src); }
  writeFileSync(bj, body); return body;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2], asked = process.argv[3];
  if (out === undefined) { console.error("usage: node tools/play-stage/build.ts <out folder> [commit, which must be HEAD]"); process.exit(1); }
  const head = String(execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8", cwd: ROOT })).trim(), dirty = String(execFileSync("git", ["status", "--porcelain", "--untracked-files=no"], { encoding: "utf8", cwd: ROOT })), why = refuse(head, asked, dirty);
  if (why !== null) { console.error(why); process.exit(1); }
  build(out, asked ?? head);
}
```

### `tools/play-stage/camera-touch.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/camera-touch.ts b/tools/play-stage/camera-touch.ts
index 3a30cb7..21651a7 100644
--- a/tools/play-stage/camera-touch.ts
+++ b/tools/play-stage/camera-touch.ts
@@ -2,23 +2,25 @@ import { clampCamera, easeCamera, fitView, snapScale, type Fit } from "../../src
 import { MIN_CELL_CSS, TILE } from "./board.ts";
 
 export type PlayCam = { x: number; y: number; s: number; follow: string | null };
+type Size = { readonly w: number; readonly h: number };
+const BASE: Size = { w: TILE, h: TILE };
 const dprOf = (dpr: number): number => (Number.isFinite(dpr) && dpr > 0 ? dpr : 1);
 /** Smallest integer scale whose cell is at least MIN_CELL_CSS at this device pixel ratio. */
-export const floorS = (dpr: number): number => Math.max(1, Math.ceil((MIN_CELL_CSS * dprOf(dpr)) / TILE));
+export const floorS = (dpr: number, cell: Size = BASE): number => Math.max(1, Math.ceil((MIN_CELL_CSS * dprOf(dpr)) / Math.min(cell.w, cell.h)));
 export const createCam = (s: number): PlayCam => ({ x: 0, y: 0, s, follow: null });
 export const pan = (cam: PlayCam, dx: number, dy: number): void => { cam.follow = null; cam.x += dx; cam.y += dy; };
 export const follow = (cam: PlayCam, id: string): void => { cam.follow = id; };
-export const seatCam = (cam: PlayCam, boxS: number, dpr: number): void => { cam.s = Math.max(boxS, floorS(dpr)); };
-export function zoomAt(cam: PlayCam, z: number, devW: number, devH: number, mapW: number, mapH: number, px: number, py: number, dpr = 1): void {
-  const lo = floorS(dpr), hi = Math.max(lo, Math.ceil(6 * dprOf(dpr))), next = snapScale(z, { sMin: lo, sMax: hi }), prev = cam.s > 0 ? cam.s : 1;
+export const seatCam = (cam: PlayCam, boxS: number, dpr: number, cell: Size = BASE): void => { cam.s = Math.max(boxS, floorS(dpr, cell)); };
+export function zoomAt(cam: PlayCam, z: number, devW: number, devH: number, mapW: number, mapH: number, px: number, py: number, dpr = 1, cell: Size = BASE): void {
+  const lo = floorS(dpr, cell), hi = Math.max(lo, Math.ceil(6 * dprOf(dpr))), next = snapScale(z, { sMin: lo, sMax: hi }), prev = cam.s > 0 ? cam.s : 1;
   cam.x += px / prev; cam.y += py / prev; cam.s = next; cam.x -= px / next; cam.y -= py / next;
-  const fit = fitView(devW, devH, next, TILE, TILE), held = clampCamera(cam.x, cam.y, fit, mapW, mapH); cam.x = held.x; cam.y = held.y;
+  const fit = fitView(devW, devH, next, cell.w, cell.h), held = clampCamera(cam.x, cam.y, fit, mapW, mapH); cam.x = held.x; cam.y = held.y;
 }
-export const centreOn = (cam: PlayCam, at: { readonly c: number; readonly r: number }, fit: Fit, ox: number, tile: number, oy: number): void => { cam.x = ox + (at.c + 0.5) * tile - fit.artW / 2; cam.y = oy + (at.r + 0.5) * tile - fit.artH / 2; };
-export const clamp = (cam: PlayCam, fit: Fit, cols: number, rows: number): void => { const held = clampCamera(cam.x, cam.y, fit, cols * TILE, rows * TILE); cam.x = held.x; cam.y = held.y; };
+export const centreOn = (cam: PlayCam, at: { readonly c: number; readonly r: number }, fit: Fit, ox: number, tile: number, oy: number, tileH = tile): void => { cam.x = ox + (at.c + 0.5) * tile - fit.artW / 2; cam.y = oy + (at.r + 0.5) * tileH - fit.artH / 2; };
+export const clamp = (cam: PlayCam, fit: Fit, cols: number, rows: number, cell: Size = BASE): void => { const held = clampCamera(cam.x, cam.y, fit, cols * cell.w, rows * cell.h); cam.x = held.x; cam.y = held.y; };
 /** Ease toward the followed cell. 180 ms is the banner-scale hold, not a hidden engine rule. */
-export const tickCam = (cam: PlayCam, dt: number, at: { readonly c: number; readonly r: number }, fit: Fit): void => {
+export const tickCam = (cam: PlayCam, dt: number, at: { readonly c: number; readonly r: number }, fit: Fit, cell: Size = BASE): void => {
   if (cam.follow === null) return;
-  cam.x = easeCamera(cam.x, (at.c + 0.5) * TILE - fit.artW / 2, dt, 180);
-  cam.y = easeCamera(cam.y, (at.r + 0.5) * TILE - fit.artH / 2, dt, 180);
+  cam.x = easeCamera(cam.x, (at.c + 0.5) * cell.w - fit.artW / 2, dt, 180);
+  cam.y = easeCamera(cam.y, (at.r + 0.5) * cell.h - fit.artH / 2, dt, 180);
 };
```

The whole file at `605fc5de` (26 lines, git blob `21651a7c465eebe09d3c67dd1bf0a36779d0c96a`, sha256 `3c793e15f7c9074fea798c222ddb51a079dd0511c5d81e05a61a4b5ce22d8796`):

```ts
import { clampCamera, easeCamera, fitView, snapScale, type Fit } from "../../src/runtime/render/index.ts";
import { MIN_CELL_CSS, TILE } from "./board.ts";

export type PlayCam = { x: number; y: number; s: number; follow: string | null };
type Size = { readonly w: number; readonly h: number };
const BASE: Size = { w: TILE, h: TILE };
const dprOf = (dpr: number): number => (Number.isFinite(dpr) && dpr > 0 ? dpr : 1);
/** Smallest integer scale whose cell is at least MIN_CELL_CSS at this device pixel ratio. */
export const floorS = (dpr: number, cell: Size = BASE): number => Math.max(1, Math.ceil((MIN_CELL_CSS * dprOf(dpr)) / Math.min(cell.w, cell.h)));
export const createCam = (s: number): PlayCam => ({ x: 0, y: 0, s, follow: null });
export const pan = (cam: PlayCam, dx: number, dy: number): void => { cam.follow = null; cam.x += dx; cam.y += dy; };
export const follow = (cam: PlayCam, id: string): void => { cam.follow = id; };
export const seatCam = (cam: PlayCam, boxS: number, dpr: number, cell: Size = BASE): void => { cam.s = Math.max(boxS, floorS(dpr, cell)); };
export function zoomAt(cam: PlayCam, z: number, devW: number, devH: number, mapW: number, mapH: number, px: number, py: number, dpr = 1, cell: Size = BASE): void {
  const lo = floorS(dpr, cell), hi = Math.max(lo, Math.ceil(6 * dprOf(dpr))), next = snapScale(z, { sMin: lo, sMax: hi }), prev = cam.s > 0 ? cam.s : 1;
  cam.x += px / prev; cam.y += py / prev; cam.s = next; cam.x -= px / next; cam.y -= py / next;
  const fit = fitView(devW, devH, next, cell.w, cell.h), held = clampCamera(cam.x, cam.y, fit, mapW, mapH); cam.x = held.x; cam.y = held.y;
}
export const centreOn = (cam: PlayCam, at: { readonly c: number; readonly r: number }, fit: Fit, ox: number, tile: number, oy: number, tileH = tile): void => { cam.x = ox + (at.c + 0.5) * tile - fit.artW / 2; cam.y = oy + (at.r + 0.5) * tileH - fit.artH / 2; };
export const clamp = (cam: PlayCam, fit: Fit, cols: number, rows: number, cell: Size = BASE): void => { const held = clampCamera(cam.x, cam.y, fit, cols * cell.w, rows * cell.h); cam.x = held.x; cam.y = held.y; };
/** Ease toward the followed cell. 180 ms is the banner-scale hold, not a hidden engine rule. */
export const tickCam = (cam: PlayCam, dt: number, at: { readonly c: number; readonly r: number }, fit: Fit, cell: Size = BASE): void => {
  if (cam.follow === null) return;
  cam.x = easeCamera(cam.x, (at.c + 0.5) * cell.w - fit.artW / 2, dt, 180);
  cam.y = easeCamera(cam.y, (at.r + 0.5) * cell.h - fit.artH / 2, dt, 180);
};
```

### `tools/play-stage/fx.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/fx.ts b/tools/play-stage/fx.ts
index 01842e7..b1b3f6d 100644
--- a/tools/play-stage/fx.ts
+++ b/tools/play-stage/fx.ts
@@ -36,12 +36,12 @@ const houseCue = (entry: { seq: number; tick: number; action: Action }, stepMs:
   return { id: `cast:${entry.seq}`, atMs: entry.tick * stepMs, caster: action.actor, ref: HOUSE_ATTACK, ...(target === undefined ? {} : { target }) };
 };
 
-export function createPlayFx(docs?: readonly unknown[], pick?: (caster: string, ref: string) => string | undefined, builtins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>) {
+export function createPlayFx(docs?: readonly unknown[], pick?: (caster: string, ref: string) => string | undefined, builtins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>, cell: { readonly w: number; readonly h: number } = { w: TILE, h: TILE }) {
   const table = new Map(stock);
   for (const doc of docs ?? []) { const read = readEffect(doc); if (read.ok) table.set(read.doc.id, { rev: read.doc.rev, values: read.doc.values }); }
   if (builtins !== undefined)
     for (const [id, values] of Object.entries(builtins)) table.set(id, { rev: 1, values });
-  const engine = createCastFx({ sheetOf: () => FX_SHEET, clipOf: () => FX_CLIP, values: (ref) => table.get(ref) ?? null });
+  const sheet = { ...FX_SHEET, fw: cell.w, fh: cell.h }, engine = createCastFx({ sheetOf: () => sheet, clipOf: () => FX_CLIP, values: (ref) => table.get(ref) ?? null });
   return {
     engine,
     values: (ref: string) => table.get(ref) ?? null,
```

The whole file at `605fc5de` (59 lines, git blob `b1b3f6dec1f495e32f1a1be415094bdf7073eca5`, sha256 `f2e945f99ce574846c0e3e6823ff256f8f263299f0a11f1022e674557099fdca`):

```ts
import type { Action } from "../../src/core/log/types.ts";
import { readEffect } from "../../src/project/read/index.ts";
import type { FxDocValues } from "../../src/runtime/render/fx-doc.ts";
import type { Pixels } from "../../src/runtime/render/bakes.ts";
import { createCastFx, cueFromEntry, type CastCue, type EffectValues } from "../../src/runtime/scene/cast-fx.ts";
import { TILE } from "./load.ts";

export const HOUSE_ATTACK = "house:basic-attack";
export const HOUSE_DOC: FxDocValues = { hit_stop_ms: 80, shake: 2, squash: true, hit_white_ms: 90, steps: [{ kind: "stamp", seconds: 0.25 }] };
export const LINE_SHOT_DOC: FxDocValues = { connect_step: "fly", shake: 1, hit_white_ms: 60, tint_ramp: "fire", steps: [{ id: "fly", kind: "swerve", seconds: 0.2, bend: 1, outline: "on", light: "steady", light_radius: 2 }, { kind: "stamp", start_mode: "at-hit", seconds: 0.15, blend: "add", light: "pop", light_radius: 3 }, { kind: "particles", start_mode: "with-last", seconds: 0.3, particle_count: 12, particle_life_ms: 300 }] };
export const FX_CLIP = { name: "spark", frames: [0, 1, 2, 3], ms: [60, 60, 60, 60] };
const FX_SHEET = { id: "play:fx", columns: 4, fw: TILE, fh: TILE };
/** Exactly one effect ref. Empty or several effects stay undefined; the host supplies the house default. */
export const refOf = (action: Action): string | undefined => (action.effects.length === 1 ? action.effects[0] : undefined);
const stock = new Map<string, EffectValues>([[HOUSE_ATTACK, { rev: 1, values: HOUSE_DOC }], ["line-shot", { rev: 1, values: LINE_SHOT_DOC }]]);

export function fxPx(id: string): Pixels | undefined {
  if (id !== FX_SHEET.id) return undefined;
  const data = new Uint8ClampedArray(TILE * 4 * TILE * 4);
  for (let f = 0; f < 4; f += 1) {
    const rad = 3 + f;
    for (let y = 0; y < TILE; y += 1) for (let x = 0; x < TILE; x += 1) {
      const dx = x - TILE / 2, dy = y - TILE / 2;
      if (dx * dx + dy * dy > rad * rad) continue;
      const o = (y * TILE * 4 + f * TILE + x) * 4;
      data[o] = 246; data[o + 1] = 192; data[o + 2] = 74; data[o + 3] = 255;
    }
  }
  return { w: TILE * 4, h: TILE, data };
}

const houseCue = (entry: { seq: number; tick: number; action: Action }, stepMs: number): CastCue | null => {
  const action = entry.action;
  if (action.kind !== "ability" || action.effects.length !== 0) return null;
  const aim = action.target, target = aim !== null && aim.pipe === "unit" ? aim.unitId : undefined;
  return { id: `cast:${entry.seq}`, atMs: entry.tick * stepMs, caster: action.actor, ref: HOUSE_ATTACK, ...(target === undefined ? {} : { target }) };
};

export function createPlayFx(docs?: readonly unknown[], pick?: (caster: string, ref: string) => string | undefined, builtins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>, cell: { readonly w: number; readonly h: number } = { w: TILE, h: TILE }) {
  const table = new Map(stock);
  for (const doc of docs ?? []) { const read = readEffect(doc); if (read.ok) table.set(read.doc.id, { rev: read.doc.rev, values: read.doc.values }); }
  if (builtins !== undefined)
    for (const [id, values] of Object.entries(builtins)) table.set(id, { rev: 1, values });
  const sheet = { ...FX_SHEET, fw: cell.w, fh: cell.h }, engine = createCastFx({ sheetOf: () => sheet, clipOf: () => FX_CLIP, values: (ref) => table.get(ref) ?? null });
  return {
    engine,
    values: (ref: string) => table.get(ref) ?? null,
    ingest(log: { entries(): readonly { seq: number; tick: number; action: Action }[] }, stepMs: number, now: number) {
      for (const entry of log.entries()) {
        const cue = cueFromEntry(entry, stepMs, refOf) ?? houseCue(entry, stepMs);
        if (cue === null) continue;
        const next = pick?.(cue.caster, cue.ref);
        const ref = next !== undefined && table.has(next) ? next : cue.ref;
        engine.cast(pick === undefined ? cue : { ...cue, ref });
      }
      return engine.effects(now);
    },
  };
}
```

### `tools/play-stage/load.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/load.ts b/tools/play-stage/load.ts
index 6e5e105..a2c3722 100644
--- a/tools/play-stage/load.ts
+++ b/tools/play-stage/load.ts
@@ -21,7 +21,7 @@ export const RECIPES: Readonly<Record<string, Recipe>> = Object.freeze({
 export const recipeIn = (map: Readonly<Record<string, Recipe>>, id: string): Recipe => (Object.hasOwn(map, id) ? map[id] ?? fallback(id) : fallback(id));
 export const recipeOf = (id: string): Recipe => (Object.hasOwn(RECIPES, id) ? RECIPES[id] ?? fallback(id) : fallback(id));
 export type Looks = { readonly canopy: readonly (readonly [number, number])[]; readonly braziers: readonly (readonly [number, number])[] };
-export type PlayDocs = { readonly manifest: unknown; readonly map: unknown; readonly stage: unknown; readonly links?: readonly CoreLink[]; readonly rules: BattleSetup; readonly hostSeed?: number; readonly talk?: Readonly<Record<string, string>>; readonly effects?: readonly unknown[]; readonly fxOf?: Readonly<Record<string, string>>; readonly fxBuiltins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>; readonly looks?: Looks; readonly chosen?: readonly string[]; readonly bench?: readonly { readonly unitId: string; readonly hp: number }[]; readonly tiles?: readonly CoreTileType[]; readonly names?: Readonly<Record<string, string>>; readonly recipes: Readonly<Record<string, Recipe>>; readonly win?: WinRule; readonly levels?: LevelSetup; readonly backdrop?: readonly { readonly assetId: string; readonly file: string; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" }[]; readonly art?: (file: string) => Promise<Blob | null> };
+export type PlayDocs = { readonly manifest: unknown; readonly map: unknown; readonly stage: unknown; readonly links?: readonly CoreLink[]; readonly rules: BattleSetup; readonly hostSeed?: number; readonly talk?: Readonly<Record<string, string>>; readonly effects?: readonly unknown[]; readonly fxOf?: Readonly<Record<string, string>>; readonly fxBuiltins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>; readonly looks?: Looks; readonly chosen?: readonly string[]; readonly bench?: readonly { readonly unitId: string; readonly hp: number }[]; readonly tiles?: readonly CoreTileType[]; readonly names?: Readonly<Record<string, string>>; readonly recipes: Readonly<Record<string, Recipe>>; readonly sprites?: Readonly<Record<string, string>>; readonly win?: WinRule; readonly levels?: LevelSetup; readonly backdrop?: readonly { readonly assetId: string; readonly file: string; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" }[]; readonly art?: (file: string) => Promise<Blob | null> };
 export function docsToInput(docs: PlayDocs & { readonly talk: Readonly<Record<string, string>>; readonly chosen: readonly string[]; readonly tiles: readonly CoreTileType[] }): { input: SimInput; talk: Readonly<Record<string, string>> } {
   const stage = docs.stage, fromStage = typeof stage === "object" && stage !== null && "seed" in stage && typeof stage.seed === "number" ? stage.seed : undefined, hostSeed = docs.hostSeed ?? fromStage;
   if (hostSeed === undefined) throw new Error("play: seed");
```

The whole file at `605fc5de` (29 lines, git blob `a2c3722a35b507cc350dea8c272bc1555165d2a2`, sha256 `851cd4e56a754f847009bae93251213756e3cdd004aaf3e296e700ed42e4b2f3`):

```ts
import type { BattleSetup } from "../../src/rules/battle/battle.ts";
import type { WinRule } from "../../src/rules/battle/win.ts";
import type { LevelSetup } from "../../src/rules/levels/index.ts";
import type { SimInput } from "../../src/sim/types.ts";
import type { CoreLink, CoreTileType } from "../../src/types/core-types.ts";
import { PLAY_LIMITS } from "../../src/project/load/index.ts";

export const TILE = 16;
export const TEAM = { player: 0x2f6fad, enemy: 0xb23b32, neutral: 0xc6a15a } as const;
export type Recipe = { readonly id: string; readonly name: string };
const fallback = (id: string): Recipe => ({ id: `starter:unknown-${id}`, name: "Unknown" });
export const RECIPES: Readonly<Record<string, Recipe>> = Object.freeze({
  knight: { id: "starter:hero-sword", name: "Knight" },
  archer: { id: "starter:hero-staff", name: "Archer" },
  cleric: { id: "starter:hero-cleric", name: "Cleric" },
  crate: { id: "starter:prop-crate", name: "Crate" },
  merchant: { id: "starter:npc-merchant", name: "Merchant" },
  villager: { id: "starter:npc-villager", name: "Villager" },
  wolf: { id: "starter:enemy-wolf", name: "Wolf" },
});
export const recipeIn = (map: Readonly<Record<string, Recipe>>, id: string): Recipe => (Object.hasOwn(map, id) ? map[id] ?? fallback(id) : fallback(id));
export const recipeOf = (id: string): Recipe => (Object.hasOwn(RECIPES, id) ? RECIPES[id] ?? fallback(id) : fallback(id));
export type Looks = { readonly canopy: readonly (readonly [number, number])[]; readonly braziers: readonly (readonly [number, number])[] };
export type PlayDocs = { readonly manifest: unknown; readonly map: unknown; readonly stage: unknown; readonly links?: readonly CoreLink[]; readonly rules: BattleSetup; readonly hostSeed?: number; readonly talk?: Readonly<Record<string, string>>; readonly effects?: readonly unknown[]; readonly fxOf?: Readonly<Record<string, string>>; readonly fxBuiltins?: Readonly<Record<string, Readonly<Record<string, unknown>>>>; readonly looks?: Looks; readonly chosen?: readonly string[]; readonly bench?: readonly { readonly unitId: string; readonly hp: number }[]; readonly tiles?: readonly CoreTileType[]; readonly names?: Readonly<Record<string, string>>; readonly recipes: Readonly<Record<string, Recipe>>; readonly sprites?: Readonly<Record<string, string>>; readonly win?: WinRule; readonly levels?: LevelSetup; readonly backdrop?: readonly { readonly assetId: string; readonly file: string; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" }[]; readonly art?: (file: string) => Promise<Blob | null> };
export function docsToInput(docs: PlayDocs & { readonly talk: Readonly<Record<string, string>>; readonly chosen: readonly string[]; readonly tiles: readonly CoreTileType[] }): { input: SimInput; talk: Readonly<Record<string, string>> } {
  const stage = docs.stage, fromStage = typeof stage === "object" && stage !== null && "seed" in stage && typeof stage.seed === "number" ? stage.seed : undefined, hostSeed = docs.hostSeed ?? fromStage;
  if (hostSeed === undefined) throw new Error("play: seed");
  return { input: { manifest: docs.manifest, map: docs.map, stage: docs.stage, rules: docs.rules, tiles: docs.tiles, chosen: docs.chosen, stageLimits: PLAY_LIMITS, hostSeed, engineVersion: "0.0.0", projectHash: "demo", ...(docs.levels === undefined ? {} : { levels: docs.levels }) }, talk: docs.talk };
}
```

### `tools/play-stage/looks.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/looks.ts b/tools/play-stage/looks.ts
index 148132b..fb59b26 100644
--- a/tools/play-stage/looks.ts
+++ b/tools/play-stage/looks.ts
@@ -25,7 +25,9 @@ export function frameOf(px: Pixels, f: number, fw: number, fh: number): Pixels {
 export const sourceOf = (own: (id: string) => Pixels | undefined): FrameSource => (id, f, fw, fh) => { const px = own(id); return px === undefined ? undefined : frameOf(px, f, fw, fh); };
 export const picturesOf = (own: (id: string) => Pixels | undefined, link: { pixels(id: string): Pixels | undefined }): ((id: string) => Pixels | undefined) => (id) => own(id) ?? link.pixels(id);
 export const litPlan = (lighting: { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit): LightPlan }, looks: { readonly light: LightWorld; readonly lights: readonly Light[] }, lit: FxLit): LightPlan => lighting.plan(looks.light, looks.lights, WASH, 0, LIGHT_RES, lit);
-export const unitAsset = (id: string): SceneAsset => ({ sheet: { id: animId(id), columns: 2, fw: TILE, fh: TILE }, clips: [{ name: "idle", frames: [0, 1] }] });
+type Size = { readonly w: number; readonly h: number };
+const BASE: Size = { w: TILE, h: TILE };
+export const unitAsset = (id: string, cell: Size = BASE): SceneAsset => ({ sheet: { id: animId(id), columns: 2, fw: cell.w, fh: cell.h }, clips: [{ name: "idle", frames: [0, 1] }] });
 const animPx = (rgb: number): Pixels => {
   const one = strip([rgb]), data = new Uint8ClampedArray(TILE * 2 * TILE * 4);
   for (let y = 0; y < TILE; y += 1) { data.set(one.data.subarray(y * TILE * 4, (y + 1) * TILE * 4), (y * TILE * 2) * 4); if (y > 0) data.set(one.data.subarray((y - 1) * TILE * 4, y * TILE * 4), (y * TILE * 2 + TILE) * 4); }
@@ -42,13 +44,13 @@ export function dressPx(id: string): Pixels | undefined {
 }
 type Grid = { readonly cols: number; readonly rows: number; tileTypeAt(at: { readonly c: number; readonly r: number }): { readonly id: string } };
 const cycle = (name: string, n: number) => ({ cycle: { ramp: { name, steps: Array.from({ length: n }, (_, i) => i) } } });
-export function dress(grid: Grid, looks?: Looks, bare = false) {
+export function dress(grid: Grid, looks?: Looks, bare = false, cell: Size = BASE) {
   const n = grid.cols * grid.rows, tiles: (number | null)[] = [], blocks = new Uint8Array(n);
   for (let i = 0; i < n; i += 1) { const id = grid.tileTypeAt({ c: i % grid.cols, r: (i / grid.cols) | 0 }).id, tile = id === "water" ? 1 : id === "wall-block" ? 2 : bare ? null : 0; tiles.push(tile); if (tile === 2) blocks[i] = 1; }
   const canopy = looks === undefined ? undefined : Array.from({ length: n }, () => null as number | null);
   if (looks !== undefined && canopy !== undefined) for (const [c, r] of looks.canopy) canopy[r * grid.cols + c] = 0;
-  const assets: Record<string, SceneAsset> = { "play:ground": { sheet: { id: "play:ground", columns: 3, fw: TILE, fh: TILE }, styled: true, tileProps: { "1": { motion: cycle("water", 3) } } } };
-  if (canopy !== undefined) { assets["play:canopy"] = { sheet: { id: "play:canopy", columns: 1, fw: TILE, fh: TILE }, motion: { sway: { trunkFrom: 8 } } }; assets["play:brazier"] = { sheet: { id: "play:brazier", columns: 1, fw: TILE, fh: TILE }, styled: true, motion: cycle("fire", 3) }; }
+  const assets: Record<string, SceneAsset> = { "play:ground": { sheet: { id: "play:ground", columns: 3, fw: cell.w, fh: cell.h }, styled: true, tileProps: { "1": { motion: cycle("water", 3) } } } };
+  if (canopy !== undefined) { assets["play:canopy"] = { sheet: { id: "play:canopy", columns: 1, fw: cell.w, fh: cell.h }, motion: { sway: { trunkFrom: 8 } } }; assets["play:brazier"] = { sheet: { id: "play:brazier", columns: 1, fw: cell.w, fh: cell.h }, styled: true, motion: cycle("fire", 3) }; }
   const braziers = looks?.braziers ?? [];
   return {
     assets,
@@ -56,7 +58,7 @@ export function dress(grid: Grid, looks?: Looks, bare = false) {
     objects: braziers.map(([c, r]) => ({ assetId: "play:brazier", at: { c, r } })),
     style: { ramps: { water: [...WATER_RAMP], fire: [...FLAME_RAMP] } },
     waterTiles: { "play:ground": [1] as const },
-    light: { cols: grid.cols, rows: grid.rows, tileW: TILE, tileH: TILE, blocks },
-    lights: braziers.map(([c, r]) => ({ x: (c + 0.5) * TILE, y: (r + 0.5) * TILE, radius: 3 * TILE, colour: FLAME_RAMP[2] })),
+    light: { cols: grid.cols, rows: grid.rows, tileW: cell.w, tileH: cell.h, blocks },
+    lights: braziers.map(([c, r]) => ({ x: (c + 0.5) * cell.w, y: (r + 0.5) * cell.h, radius: 3 * cell.w, colour: FLAME_RAMP[2] })),
   };
 }
```

The whole file at `605fc5de` (64 lines, git blob `fb59b26ed39f3ea0227e6ceb1dcb2ceb602c460a`, sha256 `57dc8495691e5ec83aa490c345a18fe5736f5eb798d517a202dfa9664d47197f`):

```ts
import type { Pixels } from "../../src/runtime/render/bakes.ts";
import type { FxLit, Light, LightPlan, LightWorld } from "../../src/runtime/render/light.ts";
import type { FrameSource } from "../../src/runtime/render/world-motion.ts";
import type { SceneAsset } from "../../src/runtime/scene/world-scene.ts";
import { RECIPES, TEAM, TILE, type Looks } from "./load.ts";

export const DEMO_LOOKS: Looks = { canopy: [[4, 1], [5, 1], [5, 2]], braziers: [[1, 2], [5, 6]] };

export const WATER_RAMP = ["#1b3a5c", "#2a5d8a", "#4f8fc0", "#cfe8f5"] as const;
export const FLAME_RAMP = ["#b8401c", "#e8762a", "#f6c04a"] as const;
export const WASH = 0.5, LIGHT_RES = 4;
export const animId = (id: string): string => `play:anim:${id}`;
const hex = (s: string): number => Number.parseInt(s.slice(1), 16);
const put = (data: Uint8ClampedArray, o: number, n: number): void => { data[o] = (n >>> 16) & 255; data[o + 1] = (n >>> 8) & 255; data[o + 2] = n & 255; data[o + 3] = 255; };
const strip = (frames: readonly number[]): Pixels => {
  const data = new Uint8ClampedArray(TILE * frames.length * TILE * 4);
  for (let f = 0; f < frames.length; f += 1) for (let y = 0; y < TILE; y += 1) for (let x = 0; x < TILE; x += 1) put(data, (y * TILE * frames.length + f * TILE + x) * 4, frames[f] ?? 0);
  return { w: TILE * frames.length, h: TILE, data };
};
export function frameOf(px: Pixels, f: number, fw: number, fh: number): Pixels {
  const data = new Uint8ClampedArray(fw * fh * 4);
  for (let y = 0; y < fh; y += 1) data.set(px.data.subarray((y * px.w + f * fw) * 4, (y * px.w + (f + 1) * fw) * 4), y * fw * 4);
  return { w: fw, h: fh, data };
}
export const sourceOf = (own: (id: string) => Pixels | undefined): FrameSource => (id, f, fw, fh) => { const px = own(id); return px === undefined ? undefined : frameOf(px, f, fw, fh); };
export const picturesOf = (own: (id: string) => Pixels | undefined, link: { pixels(id: string): Pixels | undefined }): ((id: string) => Pixels | undefined) => (id) => own(id) ?? link.pixels(id);
export const litPlan = (lighting: { plan(world: LightWorld, lights: readonly Light[], wash: number, dim: number, res: number, fx?: FxLit): LightPlan }, looks: { readonly light: LightWorld; readonly lights: readonly Light[] }, lit: FxLit): LightPlan => lighting.plan(looks.light, looks.lights, WASH, 0, LIGHT_RES, lit);
type Size = { readonly w: number; readonly h: number };
const BASE: Size = { w: TILE, h: TILE };
export const unitAsset = (id: string, cell: Size = BASE): SceneAsset => ({ sheet: { id: animId(id), columns: 2, fw: cell.w, fh: cell.h }, clips: [{ name: "idle", frames: [0, 1] }] });
const animPx = (rgb: number): Pixels => {
  const one = strip([rgb]), data = new Uint8ClampedArray(TILE * 2 * TILE * 4);
  for (let y = 0; y < TILE; y += 1) { data.set(one.data.subarray(y * TILE * 4, (y + 1) * TILE * 4), (y * TILE * 2) * 4); if (y > 0) data.set(one.data.subarray((y - 1) * TILE * 4, y * TILE * 4), (y * TILE * 2 + TILE) * 4); }
  return { w: TILE * 2, h: TILE, data };
};
export function dressPx(id: string): Pixels | undefined {
  if (id === "play:ground") return strip([0x243044, hex(WATER_RAMP[0]), 0x6b6256]);
  if (id === "play:canopy") return strip([0x1e6b3a]);
  if (id === "play:brazier") return strip([hex(FLAME_RAMP[0])]);
  if (!id.startsWith("play:anim:")) return undefined;
  const body = id.slice("play:anim:".length), cut = body.lastIndexOf("@"), recipeId = cut < 0 ? body : body.slice(0, cut), paint = cut < 0 ? "neutral" : body.slice(cut + 1);
  if (!(Object.values(RECIPES).some((row) => row.id === recipeId) || recipeId.startsWith("starter:unknown-")) || !Object.hasOwn(TEAM, paint)) return undefined;
  return animPx(paint === "player" ? TEAM.player : paint === "enemy" ? TEAM.enemy : TEAM.neutral);
}
type Grid = { readonly cols: number; readonly rows: number; tileTypeAt(at: { readonly c: number; readonly r: number }): { readonly id: string } };
const cycle = (name: string, n: number) => ({ cycle: { ramp: { name, steps: Array.from({ length: n }, (_, i) => i) } } });
export function dress(grid: Grid, looks?: Looks, bare = false, cell: Size = BASE) {
  const n = grid.cols * grid.rows, tiles: (number | null)[] = [], blocks = new Uint8Array(n);
  for (let i = 0; i < n; i += 1) { const id = grid.tileTypeAt({ c: i % grid.cols, r: (i / grid.cols) | 0 }).id, tile = id === "water" ? 1 : id === "wall-block" ? 2 : bare ? null : 0; tiles.push(tile); if (tile === 2) blocks[i] = 1; }
  const canopy = looks === undefined ? undefined : Array.from({ length: n }, () => null as number | null);
  if (looks !== undefined && canopy !== undefined) for (const [c, r] of looks.canopy) canopy[r * grid.cols + c] = 0;
  const assets: Record<string, SceneAsset> = { "play:ground": { sheet: { id: "play:ground", columns: 3, fw: cell.w, fh: cell.h }, styled: true, tileProps: { "1": { motion: cycle("water", 3) } } } };
  if (canopy !== undefined) { assets["play:canopy"] = { sheet: { id: "play:canopy", columns: 1, fw: cell.w, fh: cell.h }, motion: { sway: { trunkFrom: 8 } } }; assets["play:brazier"] = { sheet: { id: "play:brazier", columns: 1, fw: cell.w, fh: cell.h }, styled: true, motion: cycle("fire", 3) }; }
  const braziers = looks?.braziers ?? [];
  return {
    assets,
    layers: [{ tileset: "play:ground", aboveUnits: false, visible: true, tiles }, ...(canopy === undefined ? [] : [{ tileset: "play:canopy", aboveUnits: true, visible: true, tiles: canopy }])],
    objects: braziers.map(([c, r]) => ({ assetId: "play:brazier", at: { c, r } })),
    style: { ramps: { water: [...WATER_RAMP], fire: [...FLAME_RAMP] } },
    waterTiles: { "play:ground": [1] as const },
    light: { cols: grid.cols, rows: grid.rows, tileW: cell.w, tileH: cell.h, blocks },
    lights: braziers.map(([c, r]) => ({ x: (c + 0.5) * cell.w, y: (r + 0.5) * cell.h, radius: 3 * cell.w, colour: FLAME_RAMP[2] })),
  };
}
```

### `tools/play-stage/page.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/page.ts b/tools/play-stage/page.ts
index 2d22929..1846ee6 100644
--- a/tools/play-stage/page.ts
+++ b/tools/play-stage/page.ts
@@ -4,8 +4,9 @@ import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
 import { inOrthogonalReach } from "../../src/rules/battle/range.ts";
 import type { LinkEvent } from "../../src/rules/session/links.ts";
 import type { SessionParty } from "../../src/types/core-types.ts";
-import { loadLayer } from "./backdrop.ts";
-import { boardBox, fit, TILE } from "./board.ts";
+import { loadLayer, type Bitmap } from "./backdrop.ts";
+import { boardBox, fit } from "./board.ts";
+import { picturesFor } from "./art.ts";
 import { centreOn, clamp, createCam, seatCam, tickCam, type PlayCam } from "./camera-touch.ts";
 import { createHud, XP_H } from "./hud.ts";
 import { litPlan, picturesOf, sourceOf } from "./looks.ts";
@@ -29,9 +30,9 @@ let seated = false;
 const dpr = (): number => devicePixelRatio || 1;
 const band = (): { s: number; padX: number; padY: number; devW: number; devH: number } => {
   const ratio = dpr(), devW = canvas.clientWidth * ratio, devH = canvas.clientHeight * ratio;
-  return { ...fit(devW, devH, match.world.grid.cols, match.world.grid.rows, ratio), devW, devH };
+  return { ...fit(devW, devH, match.world.grid.cols, match.world.grid.rows, ratio, match.cell), devW, devH };
 };
-const seat = (): void => { const box = band(); if (canvas.clientWidth > 0) { seatCam(cam, box.s, dpr()); seated = true; } };
+const seat = (): void => { const box = band(); if (canvas.clientWidth > 0) { seatCam(cam, box.s, dpr(), match.cell); seated = true; } };
 const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
 const load = (id: string): Promise<OffscreenCanvas> => {
   const ready = sheets.get(id); if (ready !== undefined) return Promise.resolve(ready);
@@ -46,20 +47,35 @@ const load = (id: string): Promise<OffscreenCanvas> => {
 const end = { go(): void { location.reload(); } };
 const hud = createHud({
   choose: (kind) => match.choose(kind), wait: () => match.wait(), endTurn: () => match.endTurn(), menu: () => undefined,
-  restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, TILE, TILE); centreOn(cam, at, f, 0, TILE, 0); clamp(cam, f, match.world.grid.cols, match.world.grid.rows); },
+  restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h); clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell); },
 });
 const driver = createDriver({
   env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: "#0d1220", load, pixels,
   view: () => {
     if (!seated) seat();
-    const box = band(), shown = fitView(box.devW, box.devH, cam.s, TILE, TILE);
-    if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown); }
+    const box = band(), shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
+    if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown, match.cell); }
     const seen = match.view(), note = misses.length === 0 ? seen.note : seen.note === null ? misses.join("\n") : `${seen.note}\n${misses.join("\n")}`; hud.render({ ...seen, note });
     const base = link.scene(match.scene(), { tMs: match.world.clock.now(), stepMs: match.world.clock.stepMs }), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
     return { scene, lights: litPlan(lighting, match.looks, link.lit), shake: link.shake, x: cam.x, y: cam.y, s: cam.s };
   },
 });
-void Promise.all((docs.backdrop ?? []).map((layer) => loadLayer(layer, docs.art, (blob) => createImageBitmap(blob), (bmp) => { const canvas = new OffscreenCanvas(bmp.width, bmp.height), g = canvas.getContext("2d"); if (g === null) throw new Error(layer.file); g.imageSmoothingEnabled = false; g.drawImage(bmp, 0, 0); sheets.set(layer.assetId, canvas); }))).then((rows) => { for (const row of rows) if (row.miss !== null) { misses.push(row.miss); driver.stats.failed += 1; } const list = rows.flatMap((row) => row.row === null ? [] : [row.row]); painted = list; held = null; if (list.length > 0) match.bare(); });
+const keep = (id: string, file: string) => (bmp: Bitmap): void => {
+  const canvas = new OffscreenCanvas(bmp.width, bmp.height), g = canvas.getContext("2d");
+  if (g === null) {
+    throw new Error(file);
+  }
+  g.imageSmoothingEnabled = false;
+  g.drawImage(bmp, 0, 0);
+  sheets.set(id, canvas);
+};
+const pics = picturesFor(docs.manifest, docs.map, docs.sprites ?? {});
+void Promise.all(pics.map((pic) => loadLayer({ assetId: pic.assetId, file: pic.file, depth: 1, repeat: "none" }, docs.art, (blob) => createImageBitmap(blob), keep(pic.assetId, pic.file), pic.tiles ? "Tile picture" : "Unit picture"))).then((rows) => {
+  const shown = rows.flatMap((row, i) => (row.row === null ? [] : [{ assetId: pics[i]?.assetId ?? "", w: row.row.sheet.fw, h: row.row.sheet.fh }])), lines = [...rows.flatMap((row) => (row.miss === null ? [] : [row.miss])), ...match.pictures(shown).map((id) => `Picture ${id} can't be drawn: check its tile, frame and grid`)];
+  misses.push(...lines);
+  driver.stats.failed += lines.length;
+});
+void Promise.all((docs.backdrop ?? []).map((layer) => loadLayer(layer, docs.art, (blob) => createImageBitmap(blob), keep(layer.assetId, layer.file)))).then((rows) => { for (const row of rows) if (row.miss !== null) { misses.push(row.miss); driver.stats.failed += 1; } const list = rows.flatMap((row) => row.row === null ? [] : [row.row]); painted = list; held = null; if (list.length > 0) match.bare(); });
 const touch = createTouch({ match, cam, box: () => { const ratio = dpr(), rect = canvas.getBoundingClientRect(), raw = canvas.width === 300 && canvas.height === 150, devW = !raw && canvas.width > 0 ? canvas.width : canvas.clientWidth * ratio, devH = !raw && canvas.height > 0 ? canvas.height : canvas.clientHeight * ratio; return { devW, devH, kx: rect.width > 0 && !raw && canvas.width > 0 ? canvas.width / rect.width : ratio, ky: rect.height > 0 && !raw && canvas.height > 0 ? canvas.height / rect.height : ratio, cols: match.world.grid.cols, rows: match.world.grid.rows }; } });
 for (const k of ["pointerdown", "pointermove", "pointerup", "pointercancel", "lostpointercapture"] as const) canvas.addEventListener(k, (e) => { const p = { id: e.pointerId, offsetX: e.offsetX, offsetY: e.offsetY, clientX: e.clientX, clientY: e.clientY, timeStamp: e.timeStamp, pointerType: e.pointerType }; if (k === "pointerdown") { canvas.setPointerCapture(e.pointerId); touch.down(p); } else if (k === "pointermove") touch.move(p); else if (k === "pointerup") touch.up(p); else touch.cancel(p); });
 const place = (): void => { const box = boardBox(innerHeight - (match.view().xp === null ? 0 : XP_H)); Object.assign(canvas.style, { position: "fixed", left: "0", right: "0", width: "100%", top: `${box.top}px`, height: `${box.height}px`, touchAction: "none" }); };
@@ -72,7 +88,7 @@ if (aim?.unitId !== undefined) {
   const mine = match.world.units.all().find((u) => u.alive && u.unitId === aim.unitId && u.side === match.sides.me);
   if (mine === undefined) {
     const body = match.world.units.all().find((u) => u.alive && u.unitId === aim.unitId);
-    if (body !== undefined) { const b = band(), shown = fitView(b.devW, b.devH, cam.s, TILE, TILE); centreOn(cam, body.at, shown, 0, TILE, 0); clamp(cam, shown, match.world.grid.cols, match.world.grid.rows); }
+    if (body !== undefined) { const b = band(), shown = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, body.at, shown, 0, match.cell.w, 0, match.cell.h); clamp(cam, shown, match.world.grid.cols, match.world.grid.rows, match.cell); }
   } else {
     match.feed({ type: "SelectUnit", unitId: mine.id });
     if (aim.aim === "basic" || aim.aim === "spell") {
```

The whole file at `605fc5de` (135 lines, git blob `1846ee6fd46a93d2c7fa90f72ec7003264219904`, sha256 `014cc4e44c53d11ce34611023b6a3578de7cf0cb4bbeeb993f0e9621f24b7ce1`):

```ts
import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
import { createLighting, fitView } from "../../src/runtime/render/index.ts";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { inOrthogonalReach } from "../../src/rules/battle/range.ts";
import type { LinkEvent } from "../../src/rules/session/links.ts";
import type { SessionParty } from "../../src/types/core-types.ts";
import { loadLayer, type Bitmap } from "./backdrop.ts";
import { boardBox, fit } from "./board.ts";
import { picturesFor } from "./art.ts";
import { centreOn, clamp, createCam, seatCam, tickCam, type PlayCam } from "./camera-touch.ts";
import { createHud, XP_H } from "./hud.ts";
import { litPlan, picturesOf, sourceOf } from "./looks.ts";
import { createMatch, DEFAULT_SPELL_REACH } from "./match.ts";
import { arriveIn, openBundled, openProject } from "./project.ts";
import { PROJECT } from "./game.ts";
import { createTouch } from "./touch.ts";
import { DEV } from "./dev.ts"; // dev-only

export type StartAim = { readonly unitId?: string; readonly abilityId?: string; readonly aim?: "basic" | "spell" };
export function startMatch(docs: NonNullable<ReturnType<typeof openBundled>["docs"]>, back?: () => void, aim?: StartAim, travel?: (link: LinkEvent, party: SessionParty) => void): void {
const canvas = document.querySelector("#board");
if (!(canvas instanceof HTMLCanvasElement)) throw new Error("play: #board");
const match = createMatch(docs);
const link = createSceneLink(sourceOf((id) => match.pixels(id))), lighting = createLighting(), pixels = picturesOf((id) => match.pixels(id), link);
const sheets = new Map<string, OffscreenCanvas>(), misses: string[] = [];
type BackSheet = { readonly sheet: { readonly id: string; readonly columns: number; readonly fw: number; readonly fh: number }; readonly depth: number; readonly repeat: "none" | "x" | "y" | "both" };
let painted: BackSheet[] | null = null, held: { src: object; list: BackSheet[] | null; scene: ReturnType<typeof link.scene> } | null = null;
const cam: PlayCam = createCam(1);
let seated = false;
const dpr = (): number => devicePixelRatio || 1;
const band = (): { s: number; padX: number; padY: number; devW: number; devH: number } => {
  const ratio = dpr(), devW = canvas.clientWidth * ratio, devH = canvas.clientHeight * ratio;
  return { ...fit(devW, devH, match.world.grid.cols, match.world.grid.rows, ratio, match.cell), devW, devH };
};
const seat = (): void => { const box = band(); if (canvas.clientWidth > 0) { seatCam(cam, box.s, dpr(), match.cell); seated = true; } };
const env = { requestAnimationFrame: (cb: (ts: number) => void) => requestAnimationFrame(cb), cancelAnimationFrame: (id: number) => cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, get devicePixelRatio() { return devicePixelRatio; } } as HostEnv;
const load = (id: string): Promise<OffscreenCanvas> => {
  const ready = sheets.get(id); if (ready !== undefined) return Promise.resolve(ready);
  const px = pixels(id);
  if (px === undefined) return Promise.reject(new Error(id));
  const baked = new OffscreenCanvas(px.w, px.h), g = baked.getContext("2d");
  if (g === null) return Promise.reject(new Error(id));
  const image = new ImageData(new Uint8ClampedArray(px.data), px.w, px.h);
  g.putImageData(image, 0, 0);
  return Promise.resolve(baked);
};
const end = { go(): void { location.reload(); } };
const hud = createHud({
  choose: (kind) => match.choose(kind), wait: () => match.wait(), endTurn: () => match.endTurn(), menu: () => undefined,
  restart: () => { if (back !== undefined) end.go(); else location.reload(); }, closeTalk: () => match.closeTalk(), recentre: () => { const at = match.recentreTarget(); if (at === null) return; const b = band(), f = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, at, f, 0, match.cell.w, 0, match.cell.h); clamp(cam, f, match.world.grid.cols, match.world.grid.rows, match.cell); },
});
const driver = createDriver({
  env, canvas: canvas as HostCanvas, clock: match.world.clock, clear: "#0d1220", load, pixels,
  view: () => {
    if (!seated) seat();
    const box = band(), shown = fitView(box.devW, box.devH, cam.s, match.cell.w, match.cell.h);
    if (match.followId !== null) { const u = match.world.units.get(match.followId); if (u !== undefined) tickCam(cam, 16, u.at, shown, match.cell); }
    const seen = match.view(), note = misses.length === 0 ? seen.note : seen.note === null ? misses.join("\n") : `${seen.note}\n${misses.join("\n")}`; hud.render({ ...seen, note });
    const base = link.scene(match.scene(), { tMs: match.world.clock.now(), stepMs: match.world.clock.stepMs }), scene = painted === null || painted.length === 0 ? base : held !== null && held.src === base && held.list === painted ? held.scene : (held = { src: base, list: painted, scene: { ...base, backdrop: painted } }).scene;
    return { scene, lights: litPlan(lighting, match.looks, link.lit), shake: link.shake, x: cam.x, y: cam.y, s: cam.s };
  },
});
const keep = (id: string, file: string) => (bmp: Bitmap): void => {
  const canvas = new OffscreenCanvas(bmp.width, bmp.height), g = canvas.getContext("2d");
  if (g === null) {
    throw new Error(file);
  }
  g.imageSmoothingEnabled = false;
  g.drawImage(bmp, 0, 0);
  sheets.set(id, canvas);
};
const pics = picturesFor(docs.manifest, docs.map, docs.sprites ?? {});
void Promise.all(pics.map((pic) => loadLayer({ assetId: pic.assetId, file: pic.file, depth: 1, repeat: "none" }, docs.art, (blob) => createImageBitmap(blob), keep(pic.assetId, pic.file), pic.tiles ? "Tile picture" : "Unit picture"))).then((rows) => {
  const shown = rows.flatMap((row, i) => (row.row === null ? [] : [{ assetId: pics[i]?.assetId ?? "", w: row.row.sheet.fw, h: row.row.sheet.fh }])), lines = [...rows.flatMap((row) => (row.miss === null ? [] : [row.miss])), ...match.pictures(shown).map((id) => `Picture ${id} can't be drawn: check its tile, frame and grid`)];
  misses.push(...lines);
  driver.stats.failed += lines.length;
});
void Promise.all((docs.backdrop ?? []).map((layer) => loadLayer(layer, docs.art, (blob) => createImageBitmap(blob), keep(layer.assetId, layer.file)))).then((rows) => { for (const row of rows) if (row.miss !== null) { misses.push(row.miss); driver.stats.failed += 1; } const list = rows.flatMap((row) => row.row === null ? [] : [row.row]); painted = list; held = null; if (list.length > 0) match.bare(); });
const touch = createTouch({ match, cam, box: () => { const ratio = dpr(), rect = canvas.getBoundingClientRect(), raw = canvas.width === 300 && canvas.height === 150, devW = !raw && canvas.width > 0 ? canvas.width : canvas.clientWidth * ratio, devH = !raw && canvas.height > 0 ? canvas.height : canvas.clientHeight * ratio; return { devW, devH, kx: rect.width > 0 && !raw && canvas.width > 0 ? canvas.width / rect.width : ratio, ky: rect.height > 0 && !raw && canvas.height > 0 ? canvas.height / rect.height : ratio, cols: match.world.grid.cols, rows: match.world.grid.rows }; } });
for (const k of ["pointerdown", "pointermove", "pointerup", "pointercancel", "lostpointercapture"] as const) canvas.addEventListener(k, (e) => { const p = { id: e.pointerId, offsetX: e.offsetX, offsetY: e.offsetY, clientX: e.clientX, clientY: e.clientY, timeStamp: e.timeStamp, pointerType: e.pointerType }; if (k === "pointerdown") { canvas.setPointerCapture(e.pointerId); touch.down(p); } else if (k === "pointermove") touch.move(p); else if (k === "pointerup") touch.up(p); else touch.cancel(p); });
const place = (): void => { const box = boardBox(innerHeight - (match.view().xp === null ? 0 : XP_H)); Object.assign(canvas.style, { position: "fixed", left: "0", right: "0", width: "100%", top: `${box.top}px`, height: `${box.height}px`, touchAction: "none" }); };
const onResize = (): void => { place(); seated = false; };
place(); addEventListener("resize", onResize);
const stop = (): void => { driver.dispose(); removeEventListener("resize", onResize); };
end.go = (): void => { stop(); if (back !== undefined) back(); };
seat();
if (aim?.unitId !== undefined) {
  const mine = match.world.units.all().find((u) => u.alive && u.unitId === aim.unitId && u.side === match.sides.me);
  if (mine === undefined) {
    const body = match.world.units.all().find((u) => u.alive && u.unitId === aim.unitId);
    if (body !== undefined) { const b = band(), shown = fitView(b.devW, b.devH, cam.s, match.cell.w, match.cell.h); centreOn(cam, body.at, shown, 0, match.cell.w, 0, match.cell.h); clamp(cam, shown, match.world.grid.cols, match.world.grid.rows, match.cell); }
  } else {
    match.feed({ type: "SelectUnit", unitId: mine.id });
    if (aim.aim === "basic" || aim.aim === "spell") {
      const kind = aim.aim;
      if (match.choose(kind) !== null) match.intend({ type: "ChooseAction", actionId: kind, unitId: mine.id });
      const table = kind === "spell" ? docs.rules.abilities?.[mine.unitId]?.[0]?.reach : docs.rules.reach?.[mine.unitId];
      const reach = typeof table === "number" && Number.isInteger(table) && table >= 1 ? table : kind === "spell" ? DEFAULT_SPELL_REACH : match.step.reach;
      const cells: { c: number; r: number }[] = [];
      for (let r = 0; r < match.world.grid.rows; r += 1) for (let c = 0; c < match.world.grid.cols; c += 1) if (inOrthogonalReach(mine.at, { c, r }, reach)) cells.push({ c, r });
      match.aims = cells; match.aimKind = kind;
    }
  }
}
if (DEV) Object.assign(window, { __play: match, __driver: driver, __cam: cam, __hud: hud, __fx: match.fx, __link: link, __docs: docs }); // dev-only
if (travel !== undefined) match.onLink((link) => { const party = match.party(); stop(); travel(link, party); });
if (back !== undefined) { const btn = document.createElement("button"); btn.id = "back-maker"; btn.type = "button"; btn.textContent = "Back to maker"; btn.addEventListener("click", () => { stop(); back(); }); const top = document.querySelector("#top"); if (top !== null) top.prepend(btn); }
driver.start();
}
const bootCanvas = document.querySelector("#board");
if (bootCanvas instanceof HTMLCanvasElement) {
  const spec = bootCanvas.getAttribute("data-game");
  if (spec === null) { const opened = openBundled(); if (opened.docs === null) document.body.textContent = opened.error; else startMatch(opened.docs); }
  else void runGame(spec);
}
async function runGame(spec: string): Promise<void> {
  try {
    const mod = await import(new URL(spec, document.baseURI).href) as { default: Parameters<typeof openProject>[0] };
    const files = mod.default;
    const opened = openProject(files);
    if (opened.docs === null) { document.body.textContent = opened.error; return; }
    const art = (file: string): Promise<Blob | null> => fetch(new URL(`${PROJECT}${file}`, document.baseURI)).then((res) => res.ok ? res.blob() : null);
    const travel = (link: LinkEvent, party: SessionParty): void => {
      const got = arriveIn(files, link.from, link.to, party);
      if (got.docs === null) { document.body.textContent = got.error; return; }
      document.querySelector("#hud")?.remove();
      document.querySelector("#board")?.remove();
      const canvas = document.createElement("canvas");
      canvas.id = "board";
      document.body.append(canvas);
      startMatch({ ...got.docs, art }, undefined, undefined, travel);
    };
    startMatch({ ...opened.docs, art }, undefined, undefined, travel);
  } catch (e) { document.body.textContent = e instanceof Error ? e.message : "Can't open this project"; }
}
```

### `tools/play-stage/project.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/project.ts b/tools/play-stage/project.ts
index 1a830b4..9bd5c5c 100644
--- a/tools/play-stage/project.ts
+++ b/tools/play-stage/project.ts
@@ -69,7 +69,7 @@ export function playDocsOf(store: ProjectStore, stageId?: string): PlayOut {
   const hp0 = must(num(knob(army, cat, "unit-roster", "unit_hp")), "play: army"), atk0 = must(num(knob(army, cat, "unit-roster", "unit_atk")), "play: army");
   const stepped = installOne(STEP_PATTERN, {}).out; if (stepped === null) throw new Error("play: step");
   const stats: Record<string, { hp: number; atk: number }> = {}, reach: Record<string, number> = {}, abilities: Record<string, { reach: number; damage: number; effectRef: string }[]> = {}, names: Record<string, string> = {}, fxOf: Record<string, string> = {};
-  const builtins: Record<string, Obj> = {};
+  const builtins: Record<string, Obj> = {}, sprites: Record<string, string> = Object.fromEntries(Object.entries(store.units).flatMap(([id, unit]) => (typeof unit["sprite"] === "string" ? [[id, unit["sprite"]]] : [])));
   for (const [id, unit] of Object.entries(store.units)) {
     const st = isObj(unit["stats"]) ? unit["stats"] : {}, hpBag = st["unit_hp"], atkBag = st["unit_atk"], row = { hp: num(isObj(hpBag) ? hpBag["value"] : undefined) ?? hp0, atk: num(isObj(atkBag) ? atkBag["value"] : undefined) ?? atk0 };
     stats[id] = row; if (typeof unit["name"] === "string") names[id] = unit["name"];
@@ -90,7 +90,7 @@ export function playDocsOf(store: ProjectStore, stageId?: string): PlayOut {
   const tiles = installOne(TERRAIN, {}).out?.tiles; if (tiles === undefined) throw new Error("play: terrain");
   const recipes: Record<string, Recipe> = { ...RECIPES }; for (const [id, name] of Object.entries(names)) { const hit = Object.values(RECIPES).find((r) => r.name === name); if (hit !== undefined) recipes[id] = hit; }
   const host = typeof stage["seed"] === "number" ? stage["seed"] : undefined, cap = Math.min(typeof gear["size"] === "number" ? gear["size"] : chosen.length, Array.isArray(stage["playerSpawns"]) ? stage["playerSpawns"].length : chosen.length), win = winOf(store, stage), levels = levelsOf(store, stage), backdrop = backdropOf(root, map);
-  return { manifest: store.manifest, map, stage, links: core.doc.links ?? [], rules: { base: { hp: hp0, atk: atk0 }, stats, hitClass: "basic", ...(Object.keys(reach).length > 0 ? { reach } : {}), ...(Object.keys(abilities).length > 0 ? { abilities } : {}) }, ...(host === undefined ? {} : { hostSeed: host }), talk, chosen: chosen.slice(0, cap), tiles, names, recipes, ...(win === undefined ? {} : { win }), ...(levels === undefined ? {} : { levels }), ...(backdrop.length === 0 ? {} : { backdrop }), effects: Object.values(store.effects), ...(Object.keys(fxOf).length > 0 ? { fxOf } : {}), ...(Object.keys(builtins).length > 0 ? { fxBuiltins: builtins } : {}) };
+  return { manifest: store.manifest, map, stage, links: core.doc.links ?? [], rules: { base: { hp: hp0, atk: atk0 }, stats, hitClass: "basic", ...(Object.keys(reach).length > 0 ? { reach } : {}), ...(Object.keys(abilities).length > 0 ? { abilities } : {}) }, ...(host === undefined ? {} : { hostSeed: host }), talk, chosen: chosen.slice(0, cap), tiles, names, recipes, ...(Object.keys(sprites).length === 0 ? {} : { sprites }), ...(win === undefined ? {} : { win }), ...(levels === undefined ? {} : { levels }), ...(backdrop.length === 0 ? {} : { backdrop }), effects: Object.values(store.effects), ...(Object.keys(fxOf).length > 0 ? { fxOf } : {}), ...(Object.keys(builtins).length > 0 ? { fxBuiltins: builtins } : {}) };
 }
 export function openProject(files: ProjectFiles, stageId?: string): { docs: (PlayOut & { readonly looks: Looks }) | null; error: string } {
   try {
```

The whole file at `605fc5de` (123 lines, git blob `9bd5c5cd57662036e6f73f9c0b0fbfa584cc0928`, sha256 `6c3ee11060b73120205990736486c0d19db7b362910063ea54c81df3b2bb7754`):

```ts
import { builtinFx } from "../../src/project/builtin-fx.ts";
import { PLAY_LIMITS, readProject, type ProjectFiles, type ProjectStore } from "../../src/project/load/index.ts";
import { readMap, readStage } from "../../src/project/read/index.ts";
import { createGrid } from "../../src/core/grid/index.ts";
import { arrival } from "../../src/rules/session/links.ts";
import { carryInto } from "../../src/rules/session/party.ts";
import type { SessionParty } from "../../src/types/core-types.ts";
import { ruleOf } from "../../src/project/rule-of.ts";
import { WIN_CONDITION } from "../../src/rules/battle/win.ts";
import { XP_LEVELS } from "../../src/rules/behaviours/xp-levels.ts";
import { installOne } from "../../src/rules/behaviours/registry.ts";
import { TERRAIN } from "../../src/rules/behaviours/terrain.ts";
import { STEP_PATTERN } from "../../src/rules/move/step-pattern.ts";
import type { CoreTileType } from "../../src/types/core-types.ts";
import { docsToInput, RECIPES, type Looks, type PlayDocs, type Recipe } from "./load.ts";
import { HOUSE_ATTACK } from "./fx.ts";
import { backdropOf } from "./backdrop.ts";
import { DEMO_LOOKS } from "./looks.ts";
import project from "../../fixtures/demo.tileproj/project.json" with { type: "json" }; import slice from "../../fixtures/demo.tileproj/catalogue/slice.json" with { type: "json" }; import mapFile from "../../fixtures/demo.tileproj/maps/map_01JDAM00000000000000000001.json" with { type: "json" }; import stageFile from "../../fixtures/demo.tileproj/stages/stage_01JDAS00000000000000000001.json" with { type: "json" };
import u1 from "../../fixtures/demo.tileproj/units/unit_01JDAN00000000000000000001.json" with { type: "json" }; import u2 from "../../fixtures/demo.tileproj/units/unit_01JDAN00000000000000000002.json" with { type: "json" }; import u3 from "../../fixtures/demo.tileproj/units/unit_01JDAN00000000000000000003.json" with { type: "json" }; import u4 from "../../fixtures/demo.tileproj/units/unit_01JDAN00000000000000000004.json" with { type: "json" };
import u5 from "../../fixtures/demo.tileproj/units/unit_01JDAN00000000000000000005.json" with { type: "json" }; import u6 from "../../fixtures/demo.tileproj/units/unit_01JDAN00000000000000000006.json" with { type: "json" }; import u7 from "../../fixtures/demo.tileproj/units/unit_01JDAN00000000000000000007.json" with { type: "json" };
import s1 from "../../fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000001.json" with { type: "json" }; import s2 from "../../fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000002.json" with { type: "json" }; import s3 from "../../fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000003.json" with { type: "json" }; import s4 from "../../fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000004.json" with { type: "json" }; import s5 from "../../fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000005.json" with { type: "json" };
type Obj = Record<string, unknown>;
export type PlayOut = PlayDocs & { readonly chosen: readonly string[]; readonly tiles: readonly CoreTileType[]; readonly names: Readonly<Record<string, string>>; readonly talk: Readonly<Record<string, string>> };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v), num = (v: unknown): number | undefined => (typeof v === "number" && Number.isFinite(v) ? v : undefined), strs = (v: unknown): readonly string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
const must = (v: number | undefined, why: string): number => { if (v === undefined) throw new Error(why); return v; };
function knob(setup: Obj, cat: Obj, behaviour: string, key: string): unknown {
  const answers = setup["answers"], row = isObj(answers) ? answers[key] : undefined;
  if (isObj(row) && row["source"] !== "default" && Object.hasOwn(row, "value")) return row["value"];
  const list = cat["behaviours"]; if (!Array.isArray(list)) return undefined;
  for (const b of list) if (isObj(b) && b["id"] === behaviour && Array.isArray(b["knobs"])) for (const k of b["knobs"]) if (isObj(k) && k["id"] === key) return k["default"];
  return undefined;
}
export const bundledFiles = (): ProjectFiles => ({
  "project.json": project, "catalogue/slice.json": slice, "maps/map_01JDAM00000000000000000001.json": mapFile, "stages/stage_01JDAS00000000000000000001.json": stageFile,
  "units/unit_01JDAN00000000000000000001.json": u1, "units/unit_01JDAN00000000000000000002.json": u2, "units/unit_01JDAN00000000000000000003.json": u3, "units/unit_01JDAN00000000000000000004.json": u4, "units/unit_01JDAN00000000000000000005.json": u5, "units/unit_01JDAN00000000000000000006.json": u6, "units/unit_01JDAN00000000000000000007.json": u7,
  "setups/setup_01JDAT00000000000000000001.json": s1, "setups/setup_01JDAT00000000000000000002.json": s2, "setups/setup_01JDAT00000000000000000003.json": s3, "setups/setup_01JDAT00000000000000000004.json": s4, "setups/setup_01JDAT00000000000000000005.json": s5,
});
function winOf(store: ProjectStore, stage: Obj): PlayOut["win"] {
  const id = typeof stage["id"] === "string" ? stage["id"] : "", hit = ruleOf({ manifest: store.manifest, stages: store.stages, setups: store.setups }, id, "win-condition"), setup = hit.setupId === "" ? undefined : store.setups[hit.setupId];
  if (hit.source !== "default" && !isObj(setup)) throw new Error("play: win-condition");
  if (hit.source === "default" && !(Array.isArray(store.slice["behaviours"]) && store.slice["behaviours"].some((row) => isObj(row) && row["id"] === "win-condition"))) return undefined;
  return WIN_CONDITION.install({ get: (key) => knob(isObj(setup) ? setup : {}, store.slice, "win-condition", key), unsupported(key, why) { throw new Error(why === undefined ? `play: win-condition ${key}` : `play: win-condition ${key} ${why}`); } });
}
function levelsOf(store: ProjectStore, stage: Obj): PlayOut["levels"] {
  const id = typeof stage["id"] === "string" ? stage["id"] : "", hit = ruleOf({ manifest: store.manifest, stages: store.stages, setups: store.setups }, id, "xp-levels"), setup = hit.setupId === "" ? undefined : store.setups[hit.setupId];
  if (hit.source === "default") return undefined;
  if (!isObj(setup)) throw new Error("play: xp-levels");
  const rules = XP_LEVELS.install({ get: (key) => knob(setup, store.slice, "xp-levels", key), unsupported(key, why) { throw new Error(why === undefined ? `play: xp-levels ${key}` : `play: xp-levels ${key} ${why}`); } });
  if (rules === null) throw new Error("play: xp-levels");
  return { rules, pools: {} };
}
function pickFx(store: ProjectStore, id: string, setup: Obj, fxOf: Record<string, string>, builtins: Record<string, Obj>): void {
  const behaviour = setup["behaviourId"] === "basic-attack" ? "basic-attack" : setup["behaviourId"] === "line-shot" ? "line-shot" : "";
  const v = behaviour === "" ? undefined : knob(setup, store.slice, behaviour, "effect");
  const key = `${id}|${behaviour === "basic-attack" ? HOUSE_ATTACK : "line-shot"}`;
  if (typeof v === "string" && Object.hasOwn(store.effects, v)) fxOf[key] = v;
  const hit = typeof v === "string" && !Object.hasOwn(store.effects, v) ? builtinFx(store.slice, v) : undefined;
  if (hit !== undefined) fxOf[key] = hit.id;
  if (hit !== undefined) builtins[hit.id] = hit.values;
}
/** Adapter only. Document JSON is already read by readProject. */
export function playDocsOf(store: ProjectStore, stageId?: string): PlayOut {
  const cat = store.slice, root = isObj(store.manifest["project"]) ? store.manifest["project"] : {}, sess = isObj(root["session"]) ? root["session"] : null, start = sess !== null && typeof sess["start"] === "string" ? sess["start"] : undefined;
  const stage = store.stages[stageId ?? start ?? strs(root["stages"])[0] ?? ""] ?? Object.values(store.stages)[0]; if (stage === undefined) throw new Error("play: stage");
  const core = readStage(stage, PLAY_LIMITS); if (!core.ok) throw new Error("play: stage");
  const map = store.maps[typeof stage["mapRef"] === "string" ? stage["mapRef"] : ""]; if (map === undefined) throw new Error("play: map");
  const army = Object.values(store.setups).find((s) => s["behaviourId"] === "unit-roster"); if (army === undefined) throw new Error("play: army");
  const hp0 = must(num(knob(army, cat, "unit-roster", "unit_hp")), "play: army"), atk0 = must(num(knob(army, cat, "unit-roster", "unit_atk")), "play: army");
  const stepped = installOne(STEP_PATTERN, {}).out; if (stepped === null) throw new Error("play: step");
  const stats: Record<string, { hp: number; atk: number }> = {}, reach: Record<string, number> = {}, abilities: Record<string, { reach: number; damage: number; effectRef: string }[]> = {}, names: Record<string, string> = {}, fxOf: Record<string, string> = {};
  const builtins: Record<string, Obj> = {}, sprites: Record<string, string> = Object.fromEntries(Object.entries(store.units).flatMap(([id, unit]) => (typeof unit["sprite"] === "string" ? [[id, unit["sprite"]]] : [])));
  for (const [id, unit] of Object.entries(store.units)) {
    const st = isObj(unit["stats"]) ? unit["stats"] : {}, hpBag = st["unit_hp"], atkBag = st["unit_atk"], row = { hp: num(isObj(hpBag) ? hpBag["value"] : undefined) ?? hp0, atk: num(isObj(atkBag) ? atkBag["value"] : undefined) ?? atk0 };
    stats[id] = row; if (typeof unit["name"] === "string") names[id] = unit["name"];
    for (const sid of strs(unit["setupIds"])) {
      const setup = store.setups[sid]; if (setup === undefined) continue;
      if (setup["behaviourId"] === "basic-attack") { const mode = knob(setup, cat, "basic-attack", "reach_mode"), ns = num(knob(setup, cat, "basic-attack", "custom_ns")), ew = num(knob(setup, cat, "basic-attack", "custom_ew")), got = mode === "orth-only-1" ? 1 : mode === "custom-cross" ? Math.min(must(ns, "play: reach"), must(ew, "play: reach")) : mode === "same-as-step" ? stepped.reach : undefined; if (got !== undefined) reach[id] = got; }
      if (setup["behaviourId"] === "line-shot") abilities[id] = [...(abilities[id] ?? []), { reach: must(num(knob(setup, cat, "line-shot", "range")), "play: line-shot"), damage: must(num(knob(setup, cat, "line-shot", "damage")), "play: line-shot"), effectRef: "line-shot" }];
      pickFx(store, id, setup, fxOf, builtins);
    }
  }
  const gear = isObj(stage["loadout"]) ? stage["loadout"] : isObj(root["loadout"]) ? root["loadout"] : {}, chosen: string[] = [];
  for (const id of [...strs(gear["required"]), ...strs(gear["roster"])]) if (!chosen.includes(id)) chosen.push(id);
  const talk: Record<string, string> = {};
  for (const n of Array.isArray(stage["neutrals"]) ? stage["neutrals"] : []) if (isObj(n) && typeof n["unitId"] === "string") for (const sid of strs(n["setupIds"])) {
    const setup = store.setups[sid], key = `talk-${n["unitId"]}`; if (setup === undefined || setup["behaviourId"] !== "talk" || Object.hasOwn(talk, key)) continue;
    const line = knob(setup, cat, "talk", "line"); talk[key] = typeof line === "string" ? line : "";
  }
  const tiles = installOne(TERRAIN, {}).out?.tiles; if (tiles === undefined) throw new Error("play: terrain");
  const recipes: Record<string, Recipe> = { ...RECIPES }; for (const [id, name] of Object.entries(names)) { const hit = Object.values(RECIPES).find((r) => r.name === name); if (hit !== undefined) recipes[id] = hit; }
  const host = typeof stage["seed"] === "number" ? stage["seed"] : undefined, cap = Math.min(typeof gear["size"] === "number" ? gear["size"] : chosen.length, Array.isArray(stage["playerSpawns"]) ? stage["playerSpawns"].length : chosen.length), win = winOf(store, stage), levels = levelsOf(store, stage), backdrop = backdropOf(root, map);
  return { manifest: store.manifest, map, stage, links: core.doc.links ?? [], rules: { base: { hp: hp0, atk: atk0 }, stats, hitClass: "basic", ...(Object.keys(reach).length > 0 ? { reach } : {}), ...(Object.keys(abilities).length > 0 ? { abilities } : {}) }, ...(host === undefined ? {} : { hostSeed: host }), talk, chosen: chosen.slice(0, cap), tiles, names, recipes, ...(Object.keys(sprites).length === 0 ? {} : { sprites }), ...(win === undefined ? {} : { win }), ...(levels === undefined ? {} : { levels }), ...(backdrop.length === 0 ? {} : { backdrop }), effects: Object.values(store.effects), ...(Object.keys(fxOf).length > 0 ? { fxOf } : {}), ...(Object.keys(builtins).length > 0 ? { fxBuiltins: builtins } : {}) };
}
export function openProject(files: ProjectFiles, stageId?: string): { docs: (PlayOut & { readonly looks: Looks }) | null; error: string } {
  try {
    const load = readProject(files), error = load.report.map((r) => [r.code, r.path, r.detail].filter((part) => part !== undefined).join(" ")).join("\n");
    if (!load.ok || load.readOnly || load.project === null) return { docs: null, error };
    const looks: Looks = { canopy: [], braziers: [] }, docs = { ...playDocsOf(load.project, stageId), looks };
    docsToInput(docs);
    return { docs, error };
  } catch (e) { if (!(e instanceof Error)) throw e; return { docs: null, error: e.message }; }
}
export function openBundled(): ReturnType<typeof openProject> {
  const got = openProject(bundledFiles());
  if (got.docs === null) return got;
  return { docs: { ...got.docs, looks: DEMO_LOOKS }, error: got.error };
}
export const bundledDocs = (): NonNullable<ReturnType<typeof openBundled>["docs"]> => { const got = openBundled(); if (got.docs === null) throw new Error(got.error === "" ? "play: project" : got.error); return got.docs; };
export function arriveIn(files: ProjectFiles, fromId: string | null, toId: string, party: SessionParty): ReturnType<typeof openProject> {
  if (fromId === "") throw new Error("play: stage id");
  let path = ""; for (const [key, doc] of Object.entries(files)) if (key.startsWith("stages/") && isObj(doc) && doc["id"] === toId) path = key;
  const stage = path === "" ? undefined : files[path], read = stage === undefined ? null : readStage(stage, PLAY_LIMITS);
  if (read === null || !read.ok) return openProject(files, toId);
  let mapDoc: unknown; for (const [key, doc] of Object.entries(files)) if (key.startsWith("maps/") && isObj(doc) && doc["id"] === read.doc.mapRef) mapDoc = doc;
  const map = mapDoc === undefined ? null : readMap(mapDoc), tiles = installOne(TERRAIN, {}).out?.tiles, grid = map !== null && map.ok && tiles !== undefined ? createGrid(map.doc, tiles) : null;
  if (grid === null) return openProject(files, toId);
  const taken = new Set<string>(); for (const n of read.doc.neutrals) taken.add(`${n.at.c},${n.at.r}`); const pool = read.doc.enemyPool; if (pool.mode === "fixed") for (const e of pool.entries) taken.add(`${e.at.c},${e.at.r}`); else for (const s of pool.spawns) taken.add(`${s.c},${s.r}`);
  const free = (sq: { c: number; r: number }): boolean => !taken.has(`${sq.c},${sq.r}`) && grid.isOpen(sq), inside = (sq: { c: number; r: number }): boolean => grid.inBounds(sq), spots = read.doc.playerSpawns, next = arrival(read.doc.links ?? [], fromId ?? "\u0000", spots, party.members.length, free, inside);
  const playerSpawns = next.map((sq) => { const hit = spots.find((s) => s.c === sq.c && s.r === sq.r); return hit !== undefined && hit.facing !== undefined ? { c: sq.c, r: sq.r, facing: hit.facing } : { c: sq.c, r: sq.r }; });
  const opened = openProject({ ...files, [path]: { ...(isObj(stage) ? stage : {}), playerSpawns } }, toId); if (opened.docs === null) return opened;
  const side = read.doc.sides?.loadout ?? party.side, carried = carryInto(party, side), rules = { ...opened.docs.rules, carry: carried.carry }, levels = opened.docs.levels === undefined || carried.start === undefined ? opened.docs.levels : { ...opened.docs.levels, start: carried.start }, bench = party.members.slice(next.length); return { docs: { ...opened.docs, chosen: party.members.map((m) => m.unitId), rules, ...(levels === undefined ? {} : { levels }), ...(bench.length === 0 ? {} : { bench }) }, error: opened.error };
}
```

### `tools/play-stage/touch.ts` (edited)

The exact diff from `ca00501e`:

```diff
diff --git a/tools/play-stage/touch.ts b/tools/play-stage/touch.ts
index 27e0703..dc0ea23 100644
--- a/tools/play-stage/touch.ts
+++ b/tools/play-stage/touch.ts
@@ -9,14 +9,14 @@ type Pt = { x: number; y: number; ox: number; oy: number };
 type Pinch = { dist: number; x: number; y: number; s: number };
 
 /** Pointer gestures for the play page. No DOM globals: the page owns capture. */
-export function createTouch(o: { match: { pointer(s: PointerSample): void }; cam: PlayCam; box: () => TouchBox }): {
+export function createTouch(o: { match: { pointer(s: PointerSample): void; readonly cell?: { readonly w: number; readonly h: number } }; cam: PlayCam; box: () => TouchBox }): {
   down(e: TouchEv): void; move(e: TouchEv): void; up(e: TouchEv): void; cancel(e: TouchEv): void; hit(offsetX: number, offsetY: number): { x: number; y: number };
 } {
-  const pts = new Map<number, Pt>();
+  const pts = new Map<number, Pt>(), cell = o.match.cell ?? { w: TILE, h: TILE };
   let drag = false, pinch = false, armed: number | null = null, base: Pinch | null = null, ax = 0, ay = 0, clock = 0;
   const ptr = (t: string): PointerSample["pointer"] => (t === "pen" || t === "touch" ? t : "mouse");
   const hit = (ox: number, oy: number): { x: number; y: number } => {
-    const b = o.box(), f = fitView(b.devW, b.devH, o.cam.s, TILE, TILE);
+    const b = o.box(), f = fitView(b.devW, b.devH, o.cam.s, cell.w, cell.h);
     return { x: (ox * b.kx - f.padX) / f.s + o.cam.x, y: (oy * b.ky - f.padY) / f.s + o.cam.y };
   };
   const send = (kind: PointerSample["kind"], e: TouchEv, id = e.id): void => {
@@ -44,12 +44,12 @@ export function createTouch(o: { match: { pointer(s: PointerSample): void }; cam
         const pr = pair(); if (pr === null) return;
         const now = Math.hypot(pr[0].x - pr[1].x, pr[0].y - pr[1].y) || 1, b = o.box();
         o.cam.x = base.x; o.cam.y = base.y; o.cam.s = base.s;
-        zoomAt(o.cam, base.s * (now / base.dist), b.devW, b.devH, b.cols * TILE, b.rows * TILE, ((pr[0].ox + pr[1].ox) / 2) * b.kx, ((pr[0].oy + pr[1].oy) / 2) * b.ky, b.kx);
+        zoomAt(o.cam, base.s * (now / base.dist), b.devW, b.devH, b.cols * cell.w, b.rows * cell.h, ((pr[0].ox + pr[1].ox) / 2) * b.kx, ((pr[0].oy + pr[1].oy) / 2) * b.ky, b.kx, cell);
         return;
       }
       const b = o.box();
       if (!drag && Math.hypot(e.clientX - ax, e.clientY - ay) >= 10) { drag = true; if (armed !== null) send("cancel", e, armed); armed = null; }
-      if (drag && prev !== undefined) { const s = o.cam.s || 1; pan(o.cam, -((e.clientX - prev.x) * b.kx) / s, -((e.clientY - prev.y) * b.ky) / s); clamp(o.cam, fitView(b.devW, b.devH, o.cam.s, TILE, TILE), b.cols, b.rows); }
+      if (drag && prev !== undefined) { const s = o.cam.s || 1; pan(o.cam, -((e.clientX - prev.x) * b.kx) / s, -((e.clientY - prev.y) * b.ky) / s); clamp(o.cam, fitView(b.devW, b.devH, o.cam.s, cell.w, cell.h), b.cols, b.rows, cell); }
       else if (!drag) send("move", e);
     },
     up(e) {
```

The whole file at `605fc5de` (63 lines, git blob `dc0ea23519876bc330e00ea29154f3ba374aa450`, sha256 `488298307c44d0c87f5f4799843a3ab3b4fa83fbebd30b038dc18947b5a00f27`):

```ts
import type { PointerSample } from "../../src/runtime/input/types.ts";
import { fitView } from "../../src/runtime/render/index.ts";
import { TILE } from "./board.ts";
import { clamp, pan, zoomAt, type PlayCam } from "./camera-touch.ts";

export type TouchEv = { readonly id: number; readonly offsetX: number; readonly offsetY: number; readonly clientX: number; readonly clientY: number; readonly timeStamp: number; readonly pointerType: string };
export type TouchBox = { readonly devW: number; readonly devH: number; readonly kx: number; readonly ky: number; readonly cols: number; readonly rows: number };
type Pt = { x: number; y: number; ox: number; oy: number };
type Pinch = { dist: number; x: number; y: number; s: number };

/** Pointer gestures for the play page. No DOM globals: the page owns capture. */
export function createTouch(o: { match: { pointer(s: PointerSample): void; readonly cell?: { readonly w: number; readonly h: number } }; cam: PlayCam; box: () => TouchBox }): {
  down(e: TouchEv): void; move(e: TouchEv): void; up(e: TouchEv): void; cancel(e: TouchEv): void; hit(offsetX: number, offsetY: number): { x: number; y: number };
} {
  const pts = new Map<number, Pt>(), cell = o.match.cell ?? { w: TILE, h: TILE };
  let drag = false, pinch = false, armed: number | null = null, base: Pinch | null = null, ax = 0, ay = 0, clock = 0;
  const ptr = (t: string): PointerSample["pointer"] => (t === "pen" || t === "touch" ? t : "mouse");
  const hit = (ox: number, oy: number): { x: number; y: number } => {
    const b = o.box(), f = fitView(b.devW, b.devH, o.cam.s, cell.w, cell.h);
    return { x: (ox * b.kx - f.padX) / f.s + o.cam.x, y: (oy * b.ky - f.padY) / f.s + o.cam.y };
  };
  const send = (kind: PointerSample["kind"], e: TouchEv, id = e.id): void => {
    const h = hit(e.offsetX, e.offsetY), ms = Math.max(clock, Math.max(0, Math.round(e.timeStamp))); clock = ms;
    o.match.pointer({ kind, id, pointer: ptr(e.pointerType), x: h.x, y: h.y, ms });
  };
  const put = (e: TouchEv): void => { pts.set(e.id, { x: e.clientX, y: e.clientY, ox: e.offsetX, oy: e.offsetY }); };
  const pair = (): [Pt, Pt] | null => { const v = [...pts.values()], a = v[0], b = v[1]; return a !== undefined && b !== undefined ? [a, b] : null; };
  const reset = (e: TouchEv): void => { if (armed !== null) send("cancel", e, armed); pts.clear(); drag = false; pinch = false; armed = null; base = null; };
  return {
    hit,
    down(e) {
      put(e);
      if (pts.size === 1) { drag = false; pinch = false; base = null; armed = e.id; ax = e.clientX; ay = e.clientY; send("down", e); return; }
      if (armed !== null) send("cancel", e, armed);
      const pr = pair();
      pinch = true; drag = false; armed = null;
      base = { dist: pr === null ? 1 : Math.hypot(pr[0].x - pr[1].x, pr[0].y - pr[1].y) || 1, x: o.cam.x, y: o.cam.y, s: o.cam.s };
    },
    move(e) {
      if (pts.get(e.id) === undefined) return;
      const prev = pts.get(e.id);
      put(e);
      if (pinch && base !== null) {
        const pr = pair(); if (pr === null) return;
        const now = Math.hypot(pr[0].x - pr[1].x, pr[0].y - pr[1].y) || 1, b = o.box();
        o.cam.x = base.x; o.cam.y = base.y; o.cam.s = base.s;
        zoomAt(o.cam, base.s * (now / base.dist), b.devW, b.devH, b.cols * cell.w, b.rows * cell.h, ((pr[0].ox + pr[1].ox) / 2) * b.kx, ((pr[0].oy + pr[1].oy) / 2) * b.ky, b.kx, cell);
        return;
      }
      const b = o.box();
      if (!drag && Math.hypot(e.clientX - ax, e.clientY - ay) >= 10) { drag = true; if (armed !== null) send("cancel", e, armed); armed = null; }
      if (drag && prev !== undefined) { const s = o.cam.s || 1; pan(o.cam, -((e.clientX - prev.x) * b.kx) / s, -((e.clientY - prev.y) * b.ky) / s); clamp(o.cam, fitView(b.devW, b.devH, o.cam.s, cell.w, cell.h), b.cols, b.rows, cell); }
      else if (!drag) send("move", e);
    },
    up(e) {
      const wasP = pinch, wasD = drag; pts.delete(e.id);
      if (pts.size > 0) return;
      if (!wasP && !wasD && armed === e.id) send("up", e);
      pinch = false; drag = false; armed = null; base = null;
    },
    cancel(e) { if (pts.has(e.id)) reset(e); },
  };
}
```

### Fixture PNGs

- `fixtures/pictures/tiles-32.png` (new, binary): git blob `07702ca998f5b4a4c4a1e76304a644f868c320e9`, sha256 `ded6e9bb2d31f62726273a5c9e9da294aa8d360535aeb75cfea36d955e75aaac`, 174 bytes; 64×32: tile 0 a green checker, tile 1 water stripes; asset id `asset_ded6e9bb2d31f627`; verbatim from the kit, and `fixture-pngs.py` regenerates it byte for byte.

- `fixtures/pictures/unit-32x48.png` (new, binary): git blob `b0f4b40ea7d20e4c14f2f0c83533e25df56b8b80`, sha256 `269ca579dd2c1e9b0bc30a4e13f28124feb0d7baa07ab164d58144fbe8da0b38`, 156 bytes; 64×48: two 32×48 frames of a red figure; asset id `asset_269ca579dd2c1e9b`; verbatim from the kit, and `fixture-pngs.py` regenerates it byte for byte.

`tools/art-bake/body.ts` and the rest of `tools/art-bake/**` are unchanged (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6` in the Blob check). `src/`, `data/**`, `fixtures/demo.tileproj/**`, `tools/export/**`, `package.json` and `package-lock.json` are unchanged.
