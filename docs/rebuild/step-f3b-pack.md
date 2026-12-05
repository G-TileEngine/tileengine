# step-f3b-pack: the ART2 pack in the demo template, a brush that keeps terrain edges right, and Simple blocks (maker overhaul plan F3, second part)

The rebuild record for the F3b pack step (`step-f3b-pack`). This is plan row F3, second part: the ART2 pack lands in the demo template, the paint brush keeps terrain edges right (blob47 re-tile), and View gains Simple blocks. The demo's `settings.tileSize` is 32, so the maker map and Test draw the pack at 32 px; a project without the setting keeps 16 (F3a; r42 `tileSizeDefault`). The ten pack PNGs in the template are byte-identical to `tools/art-bake/pack/*.png`. The generator is `tools/project/pack-template.ts` (counted, its own cap). The 18 generated files under `data/templates/demo.tileproj/` are excluded from the line count by exact path and are pinned by sha256. This step is **not F3c**, **not F4b**, **not F5** and **not F6**. F3c still follows F3b directly. F4b (footprints, the nudge, and `objects[]` placement from Objects) comes after this pack. The human body style is **not locked**, and nothing in `tools/art-bake/**` is touched (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). Counted **386** lines (the trial was 386; F3b's limit is the caps' sum, 398; 400 is the hard gate).

This step adds two product files, `src/editor/stage/retile.ts` (39 lines) and `tools/project/pack-template.ts` (89 lines, the generator), one shipped test `tests/tools/f3b-pack.test.ts` (98 lines, 6 tests, verbatim from the kit), and changes `src/project/load/read-project.ts` (the D1 `tileSizeDefault` info row), the maker (`app.css`, `asset-check.ts`, `home.ts`, `map-pictures.ts`, `rooms.ts`, `stage.ts`, `tool-bar.ts`), the listed existing tests, and four smokes (`s3`, `s6b`, `s9`, `s9b`) in the guide's Files table, plus the 18 generated template files. `writeMap` is not re-wrapped: every writer already re-tiles. Simple blocks is session-only and Off on landing. The cleric is in the template and in the coherence composite, but is not placed on the demo stage (F4b scope). `tools/art-bake/**` (`body.ts` blob `4977e22c…`), `tools/play-stage/**`, `tools/export/**`, `fixtures/**`, `data/templates/empty.tileproj/**`, `docs/**` on the branch, the kit folder, and the root `package.json` / `package-lock.json` are unchanged. No objects placement, no new art or palette, no project-format change beyond r42's `tileSizeDefault`.

Guide: `docs/maker/steps/step-f3b-pack.md` r2 (the locked kit; the file still says r1 in its heading; sha256 `e20582f656514cc687209b2e1f44106d6a7ca48e208bdffd4ff4aa4177e3cc96`, 862 lines, blob `5aeede210c8e3fb159d4548c7206183f03f162c8`), on the kit-push `a6889195` and unchanged on the branch, at the merge and on main `f627ac5c`. It is byte-identical to the locked r2 kit's guide. Kit r1 had five guide-only wording fixes from QA (and EA's own L26 lineage fix), then r2 was locked and given OK TO SEND; the trial code, generator, tests and kit scripts did not change.

Kit: `handoff/steps/tests/step-f3b-pack/` (5 files plus `SHA256SUMS`; `SHA256SUMS` sha256 `351a5483b17f4d156407f4a8a37f4f6721fdc43608dcbe86f0b971fd6cc3941e`, 5 lines, blob `04cfd721f462bd05ba3f8932a49e43d23e022a93`, 5/5; the shipped test, `plants-f3b.py`, `tap-path.mjs`, `handback-paths.py` and `coherence.py`). The kit directory on the merge is byte-identical to the locked kit, and was not edited. `plants-f3b.py` sha256 `aafb4d38be2c3362e7361e2855c0cf040b65c92bfa4632f1d22f4cc51d12869d`, 70 lines, blob `d3b8f91af2cc371d0490059922616d8c5af287e5`, 32 plants.

The CEO's typed "Okay" (4 Dec, via Chief Of Staff) still applies: a builder hand-back saves only the test summary (the pass/fail count lines plus any failure messages), not the full test-output log. The locked r2 guide writes this as "**CEO rule (typed OK, 4 Dec, via Chief Of Staff):**" at L861 (QA's r1 kit review required the "via Chief Of Staff" words; they landed in kit r2 and were not a builder edit).

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `a6889195bc0a1b9451757a9430fdc1bac1419277` (5 Dec 12:17:44, tree `c90ff6dd16ecd3d1e3888b421be71a4c6bf9188d`), the kit-push `F3b pack kit r2: guide, test kit, art-style L16, QA r1 review and r2 recheck (docs/handoff only)`: the r2 guide, the kit, the art-style L16 patch (UX U8, not a builder edit, not counted; after sha256 `d9003c448a93db2a54002d47836d3b6334c51bf1d9dee0a1edb85b1d0f4ea2fd`, 78 lines, blob `e95d2134f3c3d2be77831375501df7cbfd507b49`) and QA's kit r1 review and r2 recheck, docs and handoff only (10 paths, +1378 −1), on `34e39997d1bbda67564b33600c9c0620f39e8c18` (5 Dec 09:59:04, tree `117172b4256282363819aa13d3ec43a9fcdbb596`; `project-format r42 (DSK): tileSizeDefault row, blob47 bit order, uploaded tilesets, pack import (QA OK TO PUSH)`; project-format sha256 `0bb0a01a697f7f88f8ca8f1ce8d589ae756398431b427e51b6ce5af5ee7b520f`). That r42 commit sits on `e565c2cbae8d46a82cb38ee42dc5b57216900088` (06:15:10, the F4a tools rebuild record and README row 58). Product (`src/`, `tests/`, `tools/`, `package.json`, `package-lock.json`) is identical on `34e39997` and `a6889195`; the kit-push is code-equal to `34e39997`. The r2 guide names `34e39997` as its trial base and says to branch from the kit-push, which is code-equal to it |
| Trial | EA trialled the step on `34e39997`. Trial commit `882288a541349ca9b37f9e5fee826ba484aa4bd9` (never pushed; it does not resolve on origin), tree `6506bd2aa4e7a57a3e92310c20def8559e2b8522`, recoverable by `git am` of `f3b-pack-trial.patch` (sha256 `22ec2ed12c212c9a5c1c4d37eb4a267609ab573366c874469c6f53371f8da7c6`) on `34e39997`. That `git am` gives tree `6506bd2a`, not necessarily commit `882288a5`, because the committer date differs; the tree is what matches (the guide, QA's kit review and Chief Of Staff's verify agree). The numstat file `numstat-f3b-pack.tsv` has sha256 `c2b2dbbbeb1b062b9aefb4cc3e9988ee45c84a2d107cd237d2865379d9df9f2c`. Counted 386 (+325 −61) of 398, green 1304, plants F3b 32/32 and every earlier live set required by the guide (F4a 26, F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13), 25/25 smokes, both tap-paths SMOKE PASS, Rule 8 0 findings, generator 18 shas match the guide (the EA's and QA's kit-review runs; QA's full fresh run on `34e39997` + kit + trial replaced the EA's partial re-verify). Product at `a6889195` equals `34e39997` in `src/`, `tests/` and `tools/`, so the trial files apply on ChatA's base unchanged |
| Paste | The EA paste for the lock (sha256 `282bba74f0b17a75202eaad77c35ed7121acf335bdc338d61a1861ab9b77e611`, 13 lines, citing guide `e20582f6…`; its first line is the token placeholder only; not pushed). It names `34e39997` as "main at" and says to branch from the kit-push commit, which is code-equal to `34e39997` |
| Guide | `docs/maker/steps/step-f3b-pack.md` r2 (heading still says r1), sha256 `e20582f656514cc687209b2e1f44106d6a7ca48e208bdffd4ff4aa4177e3cc96`, 862 lines, blob `5aeede210c8e3fb159d4548c7206183f03f162c8`, byte-identical to the locked r2 kit's guide. Unchanged from the kit-push to the merge and on main `f627ac5c`. Kit r1 to r2 was guide text only (QA's five edits plus EA's L26 lineage fix); trial code, tests, generator and kit scripts were unchanged |
| Kit | `handoff/steps/tests/step-f3b-pack/`, 5 files plus `SHA256SUMS`, `SHA256SUMS` sha256 `351a5483b17f4d156407f4a8a37f4f6721fdc43608dcbe86f0b971fd6cc3941e`, 5/5, on the kit-push (byte-identical to the lock; not re-pushed; unchanged at the merge). `plants-f3b.py` sha256 `aafb4d38be2c3362e7361e2855c0cf040b65c92bfa4632f1d22f4cc51d12869d`, 70 lines, blob `d3b8f91af2cc371d0490059922616d8c5af287e5`, 32 plants |
| Kit reviews | QA's kit r1 review `docs/qa/step-f3b-pack-kit-r1-review.md` (sha256 `914e7ffaceaf93af9794eca6dd269591e5d5dca0f85207c7fbe72e3bde4b0ccd`, 50 lines, blob `6ad9a068e52c687316eedd325d6d00f4d6c199c6`): **FIXES, guide text only**, five required edits, no code re-verify after those edits. QA's kit r2 recheck `docs/qa/step-f3b-pack-kit-r2-recheck.md` (sha256 `7f857fe003d61a8e4688cca8a3a978bcdcda242023e86e18d71ee9528ac494c0`, 10 lines, blob `dcba08cf3a44726385ffae11552ce6ede9ef5a57`): **OK TO SEND**. Both are on the kit-push, in PR #139 and on main `f627ac5c`, unchanged. Notes, not blocking (see QA non-blockers) |
| Branch r1 | `step/step-f3b-pack-r1-chatA` from `a6889195`. Code head `0917c440de0564f2f0cfd36942798612873b18e6` (5 Dec 12:34:31, tree `b0d26748929651f1d5207cea37ca78dd2c9ea369`, subject `feat(maker): step F3b pack`), tip `9c379508933f42cba4c76fe58881e319827775d4` (12:43:53, tree `805f59f72bb532c470988e352755bdc316d88dfe`, subject `docs(handback): step F3b pack r1`, hand-back only: `HANDBACK.md` sha256 `bf38bed71f1e107385b5d0cca1898eb3fff467adb7842b702ff936cea400c588`, 252 lines, blob `5bb47c1aea49e37cf9ee467a493b4aea4facead5`, plus `changed-files.txt`, `stat.txt`, `coherence-crop-4x.png`, `coherence-map-390.png`, and 15 PNGs under `shots/`, as the guide's Hand-back section requires). Two commits only, G-TileEngine noreply on both. Counted **386** lines (trial 386, limit 398; 400 is the hard gate). Built in a new ChatA (the previous builder chat had problems; the branch keeps the `-chatA` suffix). The branch has two commits on the kit-push, a fast-forward of that base, and no force-push signs. Chief Of Staff's read-only verify found it the only `*f3b-pack*` branch on origin, and no PR existed for it before Chief Of Staff opened PR **#139**. **No drift from the trial:** all 55 Files-list and generated-file blobs are byte-identical to the trial tree `6506bd2a`. The only tree difference between the code head and a trial-patched `34e39997` is the 10 docs/handoff kit-push paths that `a6889195` added on top of `34e39997`, so the code is code-equal to the trial |
| QA r1 review | `docs/qa/step-f3b-pack-r1-review.md` (sha256 `ee402a54af6d0ebc8497fb4fada5c729316b9b617475a68de9e3c26d80016548`, 18 lines, blob `e91d28c8dd1891467c187fa2527dd1854911def7`). Verdict **OK TO MERGE**, no must-fixes, no rework round, onto `a6889195` with expected merge tree `805f59f7`. Postmerge floor **1304**. Read from the file: PR #139, branch tip `9c379508` (tree `805f59f7`), code head `0917c440` (tree `b0d26748`); the tip adds only `handback/step-f3b-pack/r1/`; the code equals the tree QA verified in the kit review; `handback-paths.py` prints 0 hits; Green 1304/0; Size 386 of 398 plus the separate generated-files stat; Decisions names every Law 12 default, including the r2 fallbacks. Notes, none blocking (see QA non-blockers). QA's postmerge on merge `54d461ce` passed. The review names the expected merge tree `805f59f7` while main stays `a6889195`, floor 1304, no pin |
| Merge first parent | `a6889195bc0a1b9451757a9430fdc1bac1419277` (5 Dec 12:17:44, tree `c90ff6dd16ecd3d1e3888b421be71a4c6bf9188d`). This is ChatA's base; main had not moved |
| Merge | PR #139 (opened by Chief Of Staff 5 Dec 13:07:31 from the branch, title `Step F3b pack (r1, chatA)`; marked merged by GitHub at 13:12:42), merge commit `54d461cebbad412962bf21b806ad5bce7ec2ef3f`, 5 Dec 13:10:31. Tree `805f59f72bb532c470988e352755bdc316d88dfe` (the tree QA expected; equal to the tip tree). First parent `a6889195`, second parent `9c379508933f42cba4c76fe58881e319827775d4` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #139: Step F3b pack (r1, chatA)`. Merge vs tip: empty diff. Against the first parent: 75 files changed, 3029 insertions and 129 deletions (the 37 Files-list paths at 325 / 61, the 18 generated files, and the hand-back text and shots). Chief Of Staff reported `verify-merge.sh`: RESULT PASS, 1304 pass / 0 fail |
| Post-merge docs | `f627ac5ca2b8fb924fa58245912d6653872469ec` (5 Dec 13:15:41, tree `c2a72fb827c63d5ab4325a9ba11ff1ab68cbea2e`, parent `54d461ce`): `QA review: step F3b pack r1 (PR #139 merged as 54d461ce)`, adding only `docs/qa/step-f3b-pack-r1-review.md` (sha256 `ee402a54…`, 18 lines, unedited). Product is unchanged. Chief Of Staff reported `verify-push.sh`: RESULT PASS, 1304 pass / 0 fail. This record and README row 59 come next, docs only |
| Tests | 1298 + N=6 (the shipped test `tests/tools/f3b-pack.test.ts`, 6 tests, sha256 `033f9447bf6816a534386a4ae02f7c02b009bc304915cde17c13347d08ea1e3a`, 98 lines, verbatim from the kit) = **1304 pass / 0 fail** (`npm run green` exit 0: the builder's hand-back, Chief Of Staff's read-only verify on the code head, QA's kit-r1 and r2 runs on the trial tree, and `verify-merge.sh` on the merge; each reports the same count). The floor after this merge is **1304**. Existing tests in the Files list were edited only as the guide's quoted diffs; no test was retired |

## (b) Files

From `git diff --name-status a6889195..54d461ce` on the Files-list paths, the 18 generated files, and the hand-back files. Line counts are `git diff --numstat` against first parent `a6889195`, excluding the 18 generated files by exact path, the hand-back PNGs (count 0) and the 3 hand-back text files (docs only, not counted). Caps are the guide's Files table. The trial was 386; the landed tree is 386. The limit is 398 (400 is the hard gate). `tools/art-bake/**` (`body.ts` blob `4977e22c…`), `tools/export/**`, `tools/play-stage/**`, `fixtures/**`, `data/templates/empty.tileproj/**`, `docs/**` (other than the kit-push docs, which were already on the first parent), the kit folder, the root `package.json` and `package-lock.json` are unchanged. Only the listed smoke lines and the listed existing-test lines changed.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `handoff/steps/tests/s3-test/touch-smoke.mjs` | M | 2 / 0 | 2 (exact) | yes. **2**, on cap (the smoke strips the pack back to the pre-pack demo at 16 px, so it still tests what it was written for) |
| `handoff/steps/tests/s6b-levels/smoke.mjs` | M | 2 / 1 | 3 (exact) | yes. **3**, on cap (same strip to the pre-pack demo) |
| `handoff/steps/tests/s9-art-backgrounds/smoke.mjs` | M | 2 / 0 | 2 (exact) | yes. **2**, on cap (runs on the stripped demo; pack ground is opaque, so a background is hidden on a pack map) |
| `handoff/steps/tests/s9b-art-upload/smoke.mjs` | M | 2 / 0 | 2 (exact) | yes. **2**, on cap (same as `s9`) |
| `src/editor/stage/retile.ts` | A | 39 / 0 | 41 | yes. **39**, under cap (the guide's Interfaces fence; blob47 re-tile) |
| `src/project/load/read-project.ts` | M | 1 / 0 | 1 (exact) | yes. **1**, on cap (D1: `tileSizeDefault` info, detail `{"used":16}`, when `settings.tileSize` is absent) |
| `tests/editor/add-ability.test.ts` | M | 3 / 3 | 6 (exact) | yes. **6**, on cap (the guide's quoted diffs) |
| `tests/editor/art-backgrounds.test.ts` | M | 5 / 5 | 10 (exact) | yes. **10**, on cap |
| `tests/editor/art-upload.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/editor/checkpoint.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/editor/levels.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/editor/project-home.test.ts` | M | 4 / 4 | 8 (exact) | yes. **8**, on cap |
| `tests/editor/rules.test.ts` | M | 2 / 2 | 4 (exact) | yes. **4**, on cap |
| `tests/editor/stage-editor.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/editor/stage-place.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/editor/stage-rooms.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/editor/units.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/project/load/map-entry-dropped.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/project/load/picker-options.test.ts` | M | 3 / 3 | 6 (exact) | yes. **6**, on cap |
| `tests/project/load/placement-dropped.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/project/read-project.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/tools/autosave-links.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/tools/baseline-page.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/tools/f2a1-carries.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/tools/f3a-pictures.test.ts` | M | 3 / 3 | 6 (exact) | yes. **6**, on cap |
| `tests/tools/f3b-pack.test.ts` | A | 98 / 0 | 99 | yes. **98**, under cap (sha256 `033f9447bf6816a534386a4ae02f7c02b009bc304915cde17c13347d08ea1e3a`, verbatim from the kit; 6 tests) |
| `tests/tools/f4a-tools.test.ts` | M | 2 / 2 | 4 (exact) | yes. **4**, on cap |
| `tests/tools/link-markers.test.ts` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap |
| `tests/tools/play-stage-source.test.ts` | M | 10 / 2 | 12 (exact) | yes. **12**, on cap |
| `tools/maker/app.css` | M | 2 / 0 | 3 | yes. **2**, under cap (`.cell.pic-on` and pixelated `i.sw` swatches) |
| `tools/maker/asset-check.ts` | M | 5 / 1 | 7 | yes. **6**, under cap (H4 used ids from tileset and sprite) |
| `tools/maker/home.ts` | M | 6 / 6 | 12 (exact) | yes. **12**, on cap (Ruling 9: `shown` starts as `Promise.resolve()`; the TS7053 pair stays at L194) |
| `tools/maker/map-pictures.ts` | M | 9 / 0 | 10 | yes. **9**, under cap (chip swatch 28 px, mask 255, `tileFor`, `?? ""`) |
| `tools/maker/rooms.ts` | M | 2 / 1 | 3 (exact) | yes. **3**, on cap (resize writes a re-tiled map) |
| `tools/maker/stage.ts` | M | 16 / 10 | 29 | yes. **26**, under cap (Simple blocks, re-tile at the paint-draft sites, View meta) |
| `tools/maker/tool-bar.ts` | M | 4 / 4 | 8 (exact) | yes. **8**, on cap (Simple blocks labels and the More meta line) |
| `tools/project/pack-template.ts` | A | 89 / 0 | 92 | yes. **89**, under cap (the generator; the guide's Interfaces fence) |
| **Total counted** | 37 Files-list paths (plus the 18 generated files, not counted, and the hand-back files) | 325 / 61 | 398 (the caps' sum; 386 is the trial and the landed total; 400 is the hard gate) | **386** |

The hand-back's own stat is 325 insertions and 61 deletions, which is the counted 386. The 18 generated files (`git diff --stat a6889195 -- data/templates/demo.tileproj`) are 18 files, 2360 insertions and 68 deletions (the ten PNGs binary). They are excluded from the 386 and pinned by the generator shas in the Blob check.

## (c) Key code and git commands

Product at `54d461ce` versus first parent `a6889195` (ChatA's base):

```
git diff --stat a6889195 54d461ce -- . ':!handback/**' ':!docs/**'
git add -N . && git diff --numstat a6889195 -- . ':!handback/**' ':!package-lock.json' \
  ':!data/templates/demo.tileproj/assets/asset_07aac8f778572536.png' ':!data/templates/demo.tileproj/assets/asset_176b2fee9de99983.png' \
  ':!data/templates/demo.tileproj/assets/asset_1acb525986a436a3.png' ':!data/templates/demo.tileproj/assets/asset_341db3a88e232227.png' \
  ':!data/templates/demo.tileproj/assets/asset_455dbbb90711c7fe.png' ':!data/templates/demo.tileproj/assets/asset_4e35d3f410735c07.png' \
  ':!data/templates/demo.tileproj/assets/asset_71a22df8baed503f.png' ':!data/templates/demo.tileproj/assets/asset_943a88e4667c9547.png' \
  ':!data/templates/demo.tileproj/assets/asset_a5c0832297ce0b31.png' ':!data/templates/demo.tileproj/assets/asset_fdf4ea322976111f.png' \
  ':!data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json' ':!data/templates/demo.tileproj/project.json' \
  ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json' ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json' \
  ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json' ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json' \
  ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json' ':!data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json'
git diff a6889195 54d461ce -- src/editor/stage/retile.ts tools/project/pack-template.ts tests/tools/f3b-pack.test.ts
git diff a6889195 54d461ce -- src/project/load/read-project.ts tools/maker/app.css tools/maker/asset-check.ts tools/maker/home.ts tools/maker/map-pictures.ts tools/maker/rooms.ts tools/maker/stage.ts tools/maker/tool-bar.ts
git diff a6889195 54d461ce -- handoff/steps/tests/s3-test/touch-smoke.mjs handoff/steps/tests/s6b-levels/smoke.mjs handoff/steps/tests/s9-art-backgrounds/smoke.mjs handoff/steps/tests/s9b-art-upload/smoke.mjs
git diff 6506bd2aa4e7a57a3e92310c20def8559e2b8522 b0d26748929651f1d5207cea37ca78dd2c9ea369 -- src tests tools data/templates/demo.tileproj handoff/steps/tests/s3-test handoff/steps/tests/s6b-levels handoff/steps/tests/s9-art-backgrounds handoff/steps/tests/s9b-art-upload
# trial tree vs code head: the 10 kit-push docs/handoff paths sit only on the code head's ancestry, not in these trees; the 55 Files-list and generated-file blobs are equal
node tools/project/pack-template.ts
# 18 sha  path lines, exit 0, tree clean; output matches the guide's Generated files table
```

The key code (the exact diffs and the full files are in the Appendix, except the generated `project.json` and the pack PNGs, which are pinned by sha256 and blob):

- **The generator.** `tools/project/pack-template.ts` is copied exactly and run from the repo root. It writes the ten pack PNGs into `data/templates/demo.tileproj/assets/` (byte-identical to `tools/art-bake/pack/`, ids `asset_` plus the first 16 hex of the PNG sha256), sets `settings.tileSize: 32`, paints grass / pond / rock with `autotile: 8` on the ground layer, and points the six unit files at the pack sprites (the Crate, unit …006, gets no sprite). It refuses a non-edge terrain whose cell count is a multiple of 47 (D2; a test covers it). Never hand-edit the 18 generated files; a second run must print the same 18 shas and leave the tree clean.
- **Re-tile.** `src/editor/stage/retile.ts` is the guide's Interfaces file. An off-map neighbour counts as the same terrain; variant 0 uses the first cell unless the count is 47·v (blob47 ascending); `cells[at] ?? null` when the type has no cell; a map with no fitting `autotile: 8` layer is returned as is. On a reader-validated map, `cols` / `rows` still fall back to 0, and `logic` / `palette` / `terrain` / `layers` / `project` / `assets` fall back to `{}` or `[]`. `writeMap` is not wrapped (Ruling 4, accepted drift from the card): tiles are written already re-tiled at the two paint-draft sites in `stage.ts`, Start new, and the rooms resize.
- **Simple blocks and chips.** Simple blocks is Off on landing (`simple: false` in `blank`), session-only. View lists it; the More meta is "Grid lines on/off · Simple blocks on/off". A picture cell gets `pic-on` only when it has no link glyph. Paint chips use a 28 px pixelated swatch (mask 255, frame 0); a missing tileset id is `?? ""` and keeps the tone swatch. The maker cell stays 48 CSS px (the 32 px pack at 1.5×; U9 FINDING).
- **Pictures load, then paint.** `shown` starts as `Promise.resolve()` (`home.ts` L36). `landOn` stays synchronous and stores `mapPictures` in `shown`; `openId` paints with `await shown.then(paint)`. The TS7053 pair stays at L194.
- **D1 and used ids.** When `settings.tileSize` is absent, the reader reports info `tileSizeDefault` with detail `{"used":16}` (`read-project.ts`). `asset-check.ts` counts used tileset and sprite ids from layers and units (H4).
- **The shipped test.** Six tests, verbatim from the kit: the template equals the generator's output plus the fixture, byte for byte, none missing or extra; the refusals (including D2); re-tile values; the D1 row; H4 used ids; the maker map (pictures, Simple blocks, View meta, chip swatches, a paint stroke and a resize).
- **The smokes.** Only the four listed files change, and only the lines in the guide's diff: `s3` and `s6b` strip the pack so they still run at 16 px on a pre-pack demo; `s9` and `s9b` run on the stripped demo (a background is hidden under the pack's opaque ground). Re-pinning `s3` and `s6b` on the pack at 32 px is a later carry.

`src/` changes only the two Files-list paths (new `retile.ts`, one line in `read-project.ts`); the `src/` tree is `ef92635e8d19f2f71eaaf181db19b62063473135` at the code head, the tip, the merge and main `f627ac5c`. All 55 Files-list and generated files at the code head, the tip and the merge are byte-identical to the trial tree `6506bd2a`. `tools/art-bake/**` and `tools/play-stage/**` are untouched (`body.ts` blob `4977e22c`).

## (d) What went wrong, in order, and the fix

All of these happened before or around the build; none was a builder rework.

1. **One builder round, no code drift.** The 55 Files-list and generated-file blobs at the code head are byte-identical to the trial tree `6506bd2a`. QA found no must-fixes on the r2 kit or on the build. The landed tree is 386 counted lines, the trial's count, under the 398 limit, with every file at its trial count and at or under its cap.
2. **The trial commit does not resolve.** The EA's trial commit `882288a5…` was local only. `git am` of `f3b-pack-trial.patch` (sha256 `22ec2ed1…`) on `34e39997` gives the same tree `6506bd2a`; the commit sha differs when the committer date differs. The tree is what to compare (the guide, the kit review and Chief Of Staff's verify agree). The trial commit is not on GitHub and is not to be pushed.
3. **Kit r1 needed five guide-only edits before OK TO SEND.** QA's kit r1 review accepted the code, tests, generator and scripts as handed, and required five guide wording fixes: the L5 (and EA also fixed L26) lineage, so it is `34e39997` itself that adds r42 and its parent `e565c2cb` is the F4a record; the Goal, so five kinds are drawn on the maker map and in Test (two wolves) and the cleric is in the template and the coherence composite only; Decisions, so the retile `cols` / `rows` 0 and `[]` / `{}` fallbacks and the generator's `project` / `settings` `{}` fallbacks are named; Hand-back Size, a separate stat of the 18 generated files; and L861, "via Chief Of Staff". Kit r2 locked those edits, trial code unchanged. QA's r2 recheck was guide-diff only, then **OK TO SEND**. Not a builder rework.
4. **s8c failed once under CPU load in the EA's first kit verify, then passed.** QA's full fresh run, Chief Of Staff's handback verify and `verify-merge.sh` all saw s8c ok=8 on the first run. Not a product defect and not a rework.
5. **The kit verify's coherence script was missing a `mkdir`.** The EA fixed the script and re-ran that script alone (exit 0) without a full re-verify. QA's full fresh run replaced that partial re-verify (coherence 15 rows, exit 0). The fix is not in the product tree.
6. **Accepted kit drifts, not must-fixes.** `writeMap` is not re-tiled inside itself, because every writer already re-tiles (same outcome as the card, accepted). `home.ts` awaits the picture load via `shown`; `landOn` stays sync, so the P21 plant and L194 are untouched (accepted). The new art-style L16 keeps four old sentences where the card said three; the text is the card's, word for word (accepted, no edit). The U6 box path is elided in the guide copy (accepted). The cleric is in the template but not placed (accepted as F4b scope). The generator lives in `tools/project/` because of the maker P2 fence (accepted). Law 12 Decisions in the r2 guide and in the landed HANDBACK name the `??` defaults, including the r2 fallbacks.
7. **The builder's local smoke run restored a fixture.** After `s6c` left the checkpoint fixture rewritten, the builder restored it from the commit and reran `s6d`, `s8c` and `s9c`; those three then passed. Nothing of that is in the diff. QA accepted it as not blocking, and named it a smoke-runner carry for a later kit: `s6c` should put the file back.
8. **Art drift is a finding, not a fail.** The house is the reference look (CEO, 5 Dec 10:02, via Chief Of Staff). The 15-row coherence table, with a distance-from-house column, puts the oaks, rock and bloom near the house; the knight, archer and flat tiles mid; and the cleric (outline 0.20, lit from below), villager, merchant and wolf far. The house reads small next to the people. Drift never fails the step. F3b ships the pack as it is.
9. **`coherence-map-390.png` is committed twice.** Once under `handback/step-f3b-pack/r1/` and once under `r1/shots/`, with identical bytes. QA noted it, not blocking, no edit required.
10. **F1's plants are not run; the carries stay open.** F1's kit plants are stale on the base and were not run; the folder stays as history. F3c, F4b, F5, F6, the old pre-ART2 tree as its own object, a shared style module with the house as reference, the parked cel-shaded stone/tree style, and the human-model week after RE are not in this step (guide, "Not in this step", and the CEO's later notes).

## (e) Do it right first time

- `retile.ts` and `pack-template.ts` are exactly the guide's Interfaces files. Copy the shipped test verbatim from the kit. Run the generator from the repo root and check its 18 printed shas against the guide table; never hand-edit a generated file. Change existing tests and smokes only on the lines in the guide's diffs.
- The demo template's `settings.tileSize` is 32, so the demo map and Test draw the pack at 32 px; projects without the setting keep 16. The ten pack PNGs must be byte-identical to `tools/art-bake/pack/`. No objects placement, no new art or palette, no project-format change beyond r42's `tileSizeDefault`.
- `writeMap` stays unwrapped; paint, Start new and resize already pass re-tiled maps. `home.ts` only wires `shown` as in Ruling 9 (the TS7053 pair stays at L194). `tsc -p tools/tsconfig.json` shows exactly page.ts L101 (TS18047) and home.ts L194 twice (TS7053). Root tsc: none.
- All new code is Rule 8: one statement per line, braced bodies on their own lines, no chained control headers. Law 12: name every kept default in the Decisions note, including the ones copied from the guide, the retile `cols` / `rows` 0 and `[]` / `{}` fallbacks, and the generator's `project` / `settings` `{}` fallbacks. The open F4a Law 12 carry on the size meta and `moreRow` `mapRef` is still open for F4b (at this merge the two sites are `stage.ts` L115 and L208; they were L114 and L206 at the F4a merge). Do not edit `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`) or `tools/play-stage/**`.
- Run the plant sweep the guide names: `plants-f3b.py` 32/32, `plants-f4a.py` 26/26, `plants-f3a.py` 24/24, `plants-f2b.py` 25/25, `plants-f2a2b.py` 27/27, `plants-f2a2a.py` 16/16, `plants-f2a1.py` 12/12, `plants-f0c.py` 13/13. Do not run F1's stale set. After each plant, check the tree is restored.
- The hand-back's Green section is the test summary only (CEO typed "Okay", 4 Dec, via Chief Of Staff): the pass/fail count lines plus any failure messages, not a full test-output log, and no test-output log file on the branch. Put no box, temp or absolute local path in the hand-back (`handback-paths.py` must print 0 hits). Coherence is the two PNGs and the 15-row table with the distance-from-house column; the house is the reference; drift is a finding, never a fail.
- Cite outside documents by sha256 only in any file that is pushed; never by a path on the team's machine. Cite the CEO's typed "Okay" (4 Dec) as "via Chief Of Staff". The locked r2 guide already has those words at L861.
- Not F3c, not F4b, not F5, not F6. F3c still follows F3b directly. F4b comes after this pack. The human body style is not locked.

## QA non-blockers carried forward

From QA's kit r1 review (`docs/qa/step-f3b-pack-kit-r1-review.md`, sha256 `914e7ffa…`), r2 recheck (`docs/qa/step-f3b-pack-kit-r2-recheck.md`, sha256 `7f857fe0…`) and r1 review (`docs/qa/step-f3b-pack-r1-review.md`, sha256 `ee402a54…`), notes, not must-fixes:

1. Law 12 size-meta / `moreRow` `String()` fallbacks, open from F4a, still go to F4b. At the F4a merge they were `stage.ts` L114 (size meta `` `${String(got.map["cols"])}×${String(got.map["rows"])}` ``) and L206 (`moreRow` `mapRef`). At this merge the same two sites are L115 and L208. QA's r1 review names the size-meta item as about L122, plus `moreRow`. The F3b diffs did not close the carry.
2. D2: the generator refuses a non-edge terrain with 47·v cells, and a test covers it. The runtime `tileFor` carry stays open until a step lets users assign logic to uploaded cells.
3. Art drift finding: the cleric, villager, merchant and wolf read far from the house. F3b ships the pack as it is. Later art carries, not this step: the old pre-ART2 tree comes back as its own named object; a shared style module with the house as the reference look; the parked cel-shaded stone/tree style; the human-model week after step RE.
4. `coherence-map-390.png` is committed twice, under `r1/` and `r1/shots/`, with identical bytes. Not blocking, no edit required.
5. `s6c`'s smoke rewrites `handback/step-06c-checkpoint/r1/checkpoint.tileproj` and does not put it back, so `s6d`, `s8c` and `s9c` had to be rerun after a restore. Nothing of that is in the F3b diff. Smoke-runner carry for a later kit: `s6c` should put the file back.
6. UX's Ruling 10 toast double-Undo, accepted for F4a, is still later polish (strings drop " · Undo"; top toast below the header when a tool sheet is open; F4a guide L217 and style-spec L52 to change). Not touched here.
7. The accepted kit drifts in item 6 of (d) (`writeMap`, `shown`, L16 sentence count, elided U6 path, cleric not placed, `tools/project/`) stay accepted.
8. Attribution: Chief Of Staff's verify (read-only, on the code head), green at the code head, plants, coherence, both tap-paths and smokes stay Chief Of Staff's; the EA's trial green, plants, tap-paths, smokes and generator stay the EA's; QA's kit-r1 full fresh run on the trial tree, which QA did not rerun on the tip because the code is byte-equal to the trial, is QA's run. Chief Of Staff's `verify-merge.sh` PASS at 1304/0 on merge `54d461ce` is Chief Of Staff's run. QA's postmerge PASS on that merge is QA's run.

Earlier carries named in `docs/rebuild/step-f4a-tools.md` and `docs/rebuild/step-f3a-pictures.md` remain open, except that F3b itself is now closed.

## (f) Rebuild check

From a worktree at `54d461ce` (or at `f627ac5c`, whose `tests/`, `tools/`, `src/`, `data/templates/demo.tileproj/` and `handoff/steps/tests/s*` trees match the merge):

```
npm ci && npm run green          # 1304 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L194 x2
npx tsc --noEmit -p tsconfig.json    # no errors
npx eslint --max-warnings 0 .        # exit 0
node tools/project/pack-template.ts  # 18 sha lines match the guide; exit 0; tree clean
python3 handoff/steps/tests/step-f3b-pack/plants-f3b.py               # 32/32
python3 handoff/steps/tests/step-f4a-tools/plants-f4a.py              # 26/26
python3 handoff/steps/tests/step-f3a-pictures/plants-f3a.py           # 24/24
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
python3 handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py    # 27/27
python3 handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py       # 16/16
python3 handoff/steps/tests/step-f2a1-carries/plants-f2a1.py          # 12/12
python3 handoff/steps/tests/step-f0c-carries/plants-f0c.py            # 13/13
# 175/175 in all, 0 missed, 0 error; tree clean after each. F1's set is stale on the base and is not run
python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py a6889195bc0a1b9451757a9430fdc1bac1419277
# rule-8 findings: 0
python3 handoff/steps/tests/step-f3b-pack/handback-paths.py handback/step-f3b-pack
# handback paths: 0 hits
(cd handoff/steps/tests/step-f3b-pack && sha256sum -c SHA256SUMS)   # 5/5
git add -N . && git diff --numstat a6889195 -- . ':!handback/**' ':!package-lock.json' \
  $(git diff --name-only a6889195 -- data/templates/demo.tileproj | sed "s/.*/':!&'/")
# 325 + 61 = 386 counted
git diff --stat a6889195 -- data/templates/demo.tileproj
# 18 files, 2360 insertions, 68 deletions
```

This kit's `tap-path.mjs` is 12 ok lines (6 rows at 390×844 and at 360×800) and `SMOKE PASS`, exit 0. F4a's `tap-path.mjs` is 22 ok lines and `SMOKE PASS`, exit 0. All 25 smokes pass solo at 390 and 360 with the guide's ok counts (s0 14, s10b 8, s10c 8, s10d 8, s11a 6, s11a2 6, s11b 6, s11c1 6, s3 18, s4a 16, s4b 16, s4c 18, s5a 16, s5b 16, s5c 16, s6a 18, s6b 16, s6c 18, s6d 14, s7 20, s8 16, s8c 8, s9 12, s9b 14, s9c 6). `coherence.py` prints the 15-row table with the distance-from-house column and exits 0.

The green, tsc, Rule 8, plants, generator, coherence, both tap-paths and smokes counts above are Chief Of Staff's verify on the code head and QA's kit-r1 full run on the trial tree (the 55 Files-list and generated-file blobs are equal on the trial, the code head, the tip and the merge). `verify-merge.sh` on the merge is 1304/0. This record did not re-run those commands on the merge.

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match sha256 `033f9447bf6816a534386a4ae02f7c02b009bc304915cde17c13347d08ea1e3a`. The 18 generated files must also match their sha256s; `node tools/project/pack-template.ts` must reprint them and leave the tree clean.

**Closed here:** the ART2 pack in the demo template, the re-tile brush, and Simple blocks, under plan row F3, second part (F3b): `retile.ts` and `pack-template.ts` new, the shipped test, the ruled edits in the maker, the reader, the listed tests and the four smokes, and the 18 generated template files; `settings.tileSize: 32` in the demo; pack PNGs byte-identical to `tools/art-bake/pack/`. `tools/art-bake/**` (`body.ts` blob `4977e22c…`), `tools/play-stage/**`, `tools/export/**`, `fixtures/**` and the empty template are unchanged.

**Next:** not F3c, not F4b, not F5 and not F6 in this step. F3c still follows F3b directly. F4b (footprints, the nudge, and `objects[]` placement from Objects) comes after this pack, and takes the open Law 12 size-meta / `moreRow` carry (`stage.ts` L115 and L208 at this merge). The human body style is not locked. Product at `54d461ce`; current main `f627ac5c` is that merge plus the r1 QA review doc. Until this record lands, the base for any later kit is the merge `54d461ce` / main `f627ac5c`.


## Blob check
Each file must have exactly this git blob id at `54d461ce` (and at `f627ac5c`). On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.
| File | git blob id | lines |
|---|---|---|
| `handoff/steps/tests/s3-test/touch-smoke.mjs` | `3ef82209ac77331f16dfa94ac7216b52d0e729be` | 131 |
| `handoff/steps/tests/s6b-levels/smoke.mjs` | `5613f77db3f1b26fafc7213ff5f4be3a5a5974c4` | 94 |
| `handoff/steps/tests/s9-art-backgrounds/smoke.mjs` | `817f08120ea529564f9dcd6a47326836e4573402` | 49 |
| `handoff/steps/tests/s9b-art-upload/smoke.mjs` | `059660f5e8c248f5e136ffc3c3a74a43d712c536` | 69 |
| `src/editor/stage/retile.ts` | `b8fb23e5ef8952aa56fadfcd8223e29b72614def` | 39 |
| `src/project/load/read-project.ts` | `44988d8663f03525004ca136ab4fb35b2ce2f902` | 129 |
| `tests/editor/add-ability.test.ts` | `24e0d6ea9039e9a3e3c095d5bb6bcf4773e6b8cd` | 120 |
| `tests/editor/art-backgrounds.test.ts` | `5352c53e0d0f8b9be1ecb05f5b6d108676405704` | 109 |
| `tests/editor/art-upload.test.ts` | `8f36f4f35ec8e4a473dc395f854ba15193f68c19` | 98 |
| `tests/editor/checkpoint.test.ts` | `e7e8750962b4ff55d5846f68006346f1de6a0aed` | 119 |
| `tests/editor/levels.test.ts` | `b275303def57733de1d59530382ec1dab31787e2` | 68 |
| `tests/editor/project-home.test.ts` | `90965d88dcc8dec9c3673195d4a7c7d23aee0521` | 46 |
| `tests/editor/rules.test.ts` | `fc47f7bc50c6a164a452d2968038a6fe04e58ad6` | 102 |
| `tests/editor/stage-editor.test.ts` | `2193ffdf01ceafadcc408cd332d2cf0ead19226a` | 58 |
| `tests/editor/stage-place.test.ts` | `51872f8d9ad5b815c7317d52208fb10603f7fb43` | 73 |
| `tests/editor/stage-rooms.test.ts` | `389524edb7a34c0e0694b95cf008a84c1902dff9` | 88 |
| `tests/editor/units.test.ts` | `4cc5d661659f581b0a60740ec5e750841d9d7478` | 56 |
| `tests/project/load/map-entry-dropped.test.ts` | `3eceab56b425477391fa75cc9a5c1876a13a1705` | 23 |
| `tests/project/load/picker-options.test.ts` | `913388f1439efa6c8983b44539a01664eb74f58a` | 15 |
| `tests/project/load/placement-dropped.test.ts` | `74a3e8f1fc01c569b61e3b5c777241de2274fe75` | 28 |
| `tests/project/read-project.test.ts` | `bbefa490f9d55bfae90cb01cdc4d6c5be6d2c9e3` | 83 |
| `tests/tools/autosave-links.test.ts` | `6455cb3986911437fd97691ad28d09f38e2c1812` | 127 |
| `tests/tools/baseline-page.test.ts` | `914b3190b7d460d7afeb52759e84968a1da5734f` | 38 |
| `tests/tools/f2a1-carries.test.ts` | `cb8819abd3aac06f54ca706537b9d570374d7f2e` | 88 |
| `tests/tools/f3a-pictures.test.ts` | `079b1eb95def73c760846938681ef461bb96ad13` | 93 |
| `tests/tools/f3b-pack.test.ts` | `20b37eca8392283d74c280fa9b2cc2ed09ad6265` | 98 (sha256 `033f9447…`, verbatim from the kit) |
| `tests/tools/f4a-tools.test.ts` | `406b2908e00d8d73367648562cbdd221ce9e06dd` | 146 |
| `tests/tools/link-markers.test.ts` | `fcb70c4afeab1076f7c15b22bf0f9da1cf5b348f` | 26 |
| `tests/tools/play-stage-source.test.ts` | `735693385a675edaed94d01cfa85d1dfe59648e9` | 101 |
| `tools/maker/app.css` | `bd4bd7ffac3dd2e4dbe2b78edc31431e0c311fa6` | 104 |
| `tools/maker/asset-check.ts` | `4f98ec5805324fa0a2a2c64d37e597edeb2e7135` | 29 |
| `tools/maker/home.ts` | `cec6ac661d2e0a72e16c45b1192c63f399add648` | 380 |
| `tools/maker/map-pictures.ts` | `6cf4470e64de0be7c0555fba8515241951d86111` | 53 |
| `tools/maker/rooms.ts` | `9a08830b732d2716a49fbfe97fc8e18845aea98f` | 140 |
| `tools/maker/stage.ts` | `3ea9b5866b9605e29754a7aa1515eb5bc3f76985` | 348 |
| `tools/maker/tool-bar.ts` | `a26d354cf70828d96ce92b3860a194e349e5e3d0` | 61 |
| `tools/project/pack-template.ts` | `4be9946445b05ef817a4081fb14d0bf08034d021` | 89 |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |

Generated files (excluded from the 386; pinned here). Rebuild with `node tools/project/pack-template.ts` and compare sha256 or `git hash-object`.

| File | git blob id | sha256 | bytes |
|---|---|---|---|
| `data/templates/demo.tileproj/assets/asset_07aac8f778572536.png` | `016a622d2a5c269f6d02ffa2478ef65dc6c91807` | `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140` | 585 |
| `data/templates/demo.tileproj/assets/asset_176b2fee9de99983.png` | `20e780eb6f5cf73adabb5af3d10fa2b5fb4d26e5` | `176b2fee9de999832732bc4c26a7156cee266d87359981a259aacf3a4e71cbf4` | 2456 |
| `data/templates/demo.tileproj/assets/asset_1acb525986a436a3.png` | `d35a255a56a7c08f172752da73fecb4f1ecd28b9` | `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94` | 66398 |
| `data/templates/demo.tileproj/assets/asset_341db3a88e232227.png` | `43953ae6f704a250b7e351bf455bf48b30633ef6` | `341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1` | 2115 |
| `data/templates/demo.tileproj/assets/asset_455dbbb90711c7fe.png` | `07ae8421bdc9facf3b7dbb5beedf954ea881c57a` | `455dbbb90711c7fe86a709338caccc3cf37f436c00a35a8faf9ce6b00dff8ff2` | 2224 |
| `data/templates/demo.tileproj/assets/asset_4e35d3f410735c07.png` | `ed9543ab1bd16ecd6898357bc4f3eb7346858622` | `4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c` | 1173 |
| `data/templates/demo.tileproj/assets/asset_71a22df8baed503f.png` | `27eafe0de9721b2af72789486da2e9e9bde58944` | `71a22df8baed503f528c5c12810807774ca39c986f400adda9ce025608c9e80b` | 2401 |
| `data/templates/demo.tileproj/assets/asset_943a88e4667c9547.png` | `1f6b7cb1e667c88e4ad3992e92cc1a8b9ed5b5c2` | `943a88e4667c9547de34ab877197d565ee0bb407a972ee3dd86e6ccc85abf7af` | 2267 |
| `data/templates/demo.tileproj/assets/asset_a5c0832297ce0b31.png` | `f0830ce505bf5f54cca15f7c374182ae09a76b58` | `a5c0832297ce0b31f50f0daf1de2febd5246ead0c3ba4ebca1940d23c7b7894a` | 2396 |
| `data/templates/demo.tileproj/assets/asset_fdf4ea322976111f.png` | `3348e7c6f25219dfc652a9cd622e9dcbcc8cfcb6` | `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d` | 512 |
| `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` | `4058f7b9835e6dc719ed866632d28c324fc879dc` | `f60f6dbaeb9b36c0da08d1fc38bf765f995c592de3024c58ab960946972ac7b8` | 1708 (144 lines) |
| `data/templates/demo.tileproj/project.json` | `fc02411464451ed132ffa55ffd0e7c2ecf9721af` | `7aa03299b4ac46b63a721795776426e9404eeb8a3f9336dd0e71e527772b7c19` | 46134 (2345 lines) |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json` | `52f45e643fe19cf26aff9b947ecb9a26fb19a998` | `0d8ae588d333cc64a16eb55afc860c4131a253b55573cb4d9105f2b5700e462f` | 335 (17 lines) |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json` | `d540395dfc5ff6e49cce5ec26cf25114369b4ab8` | `e2d1e32e97b7885bd5e7551a491c2860b234a4c32eb7a1c8ca70ba5e93853e37` | 534 (29 lines) |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json` | `b88e4af84dfba6914be9a02e69e0ca22bbfe27d4` | `fc215c61aa28d45ef8e75b59811c3a328b9bdf693ef90158fef327b72b3c0546` | 394 (22 lines) |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json` | `d47009f6d54527a27ec8daca0633a0b024f6ae86` | `1b6708ba224fbdc17e78f447595defb39a1c3e66b7adb7687e47e770d8c87a40` | 392 (22 lines) |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json` | `7305774ef4cb59f4324afc928d1ffdda3d8bd293` | `6310946bba8c45e47bb271acc6dfd7fd88e9b66b04af500837256365240540c2` | 454 (26 lines) |
| `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json` | `43a75e51aa8f450eb731bdd3d5fc010b1830661b` | `ef24a7d430fae7ead24494d2caeb68967ef169bf516d96bf6ab9a9a9c9df7458` | 454 (26 lines) |

Note: sha256 `033f9447…` is `tests/tools/f3b-pack.test.ts`'s file sha256; its git blob id is `20b37eca8392283d74c280fa9b2cc2ed09ad6265`. sha256 `2b799e17…` is `pack-template.ts`'s file sha256; its git blob id is `4be9946445b05ef817a4081fb14d0bf08034d021`. sha256 `8cd6788b…` is `retile.ts`'s file sha256; its git blob id is `b8fb23e5ef8952aa56fadfcd8223e29b72614def`.

## Appendix: full code as merged (step F3b pack, PR #139)

### `src/editor/stage/retile.ts` (new)

The whole file at `54d461ce` (39 lines, git blob `b8fb23e5ef8952aa56fadfcd8223e29b72614def`, sha256 `8cd6788b4ca63137405567ba8f7e68f74b7e00a2c61c25c2a88b6ef340244937`):

```ts
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const AROUND: readonly (readonly [number, number, number])[] = [[0, -1, 1], [1, -1, 2], [1, 0, 4], [1, 1, 8], [0, 1, 16], [-1, 1, 32], [-1, 0, 64], [-1, -1, 128]];
const corner = (m: number, bit: number, a: number, b: number): number => ((m & a) !== 0 && (m & b) !== 0 ? m : m & ~bit);
export const blob = (mask: number): number => corner(corner(corner(corner(mask, 2, 1, 4), 8, 4, 16), 32, 16, 64), 128, 64, 1);
export const MASKS: readonly number[] = Array.from({ length: 256 }, (_, m) => m).filter((m) => blob(m) === m);
/** Frame-0 cells whose `tileProps[i].logic` is the type, ascending (r42 D2). */
export function cellsOf(meta: unknown, type: string): number[] {
  const props = isObj(meta) && isObj(meta["tileProps"]) ? meta["tileProps"] : {};
  return Object.keys(props).filter((k) => /^\d+$/.test(k) && isObj(props[k]) && props[k]["logic"] === type).map(Number).sort((a, b) => a - b);
}
/** The tile for a type and a raw neighbour mask: 47·v cells are blob47 (variant 0, ascending mask order); any other count has no edges (variant 0). Null: the type has no cell. */
export function tileFor(meta: unknown, type: string, mask: number): number | null {
  const cells = cellsOf(meta, type);
  const at = cells.length > 0 && cells.length % 47 === 0 ? MASKS.indexOf(blob(mask)) : 0;
  return cells[at] ?? null;
}
/** Re-tile every `autotile: 8` layer whose `tileset` names a tileset asset, from `logic.terrain` (DSK A2: written at paint time, never derived at draw time). An off-map neighbour counts as the same type. Other layers are untouched. */
export function retile(map: Obj, manifest: unknown): Obj {
  const project = isObj(manifest) && isObj(manifest["project"]) ? manifest["project"] : {}, assets = isObj(project["assets"]) ? project["assets"] : {};
  const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
  const logic = isObj(map["logic"]) ? map["logic"] : {}, terrain = list(logic["terrain"]), palette = isObj(logic["palette"]) ? logic["palette"] : {};
  const typeAt = (c: number, r: number): string | null => {
    const v = terrain[r * cols + c], id = typeof v === "number" ? palette[String(v)] : undefined;
    return typeof id === "string" ? id : null;
  };
  const maskAt = (c: number, r: number, type: string): number => AROUND.reduce((m, [dc, dr, bit]) => {
    const x = c + dc, y = r + dr, out = x < 0 || y < 0 || x >= cols || y >= rows;
    return out || typeAt(x, y) === type ? m | bit : m;
  }, 0);
  const tiles = (meta: unknown): (number | null)[] => Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols), type = typeAt(c, r);
    return type === null ? null : tileFor(meta, type, maskAt(c, r, type));
  });
  const fit = (layer: unknown): boolean => isObj(layer) && layer["autotile"] === 8 && typeof layer["tileset"] === "string" && Object.hasOwn(assets, layer["tileset"]) && isObj(assets[layer["tileset"]]) && (assets[layer["tileset"]] as Obj)["kind"] === "tileset";
  if (!list(map["layers"]).some(fit)) return map;
  return { ...map, layers: list(map["layers"]).map((layer) => (fit(layer) && isObj(layer) ? { ...layer, tiles: tiles(assets[String(layer["tileset"])]) } : layer)) };
}
```

### `tests/tools/f3b-pack.test.ts` (new)

The whole file at `54d461ce` (98 lines, git blob `20b37eca8392283d74c280fa9b2cc2ed09ad6265`, sha256 `033f9447bf6816a534386a4ae02f7c02b009bc304915cde17c13347d08ea1e3a`):

```ts
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { blob, MASKS, retile, tileFor } from "../../src/editor/stage/retile.ts";
import { readProject } from "../../src/project/load/index.ts";
import { assetRows } from "../../tools/maker/asset-check.ts";
import { loadPictures } from "../../tools/maker/map-pictures.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindRooms, roomClick } from "../../tools/maker/rooms.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { filesIn, OUT, packTemplate, ROOT, SRC } from "../../tools/project/pack-template.ts";
type Obj = Record<string, unknown>;
const MAP = "maps/map_01JDAM00000000000000000001.json";
const STAGE = "stage_01JDAS00000000000000000001";
const GROUND = "asset_1acb525986a436a3";
const MANIFEST = "tools/art-bake/pack-manifest.json";
const D1 = { code: "tileSizeDefault", severity: "info", path: "project.json#/project/settings/tileSize", detail: '{"used":16}' };
const texts = (dir: string): Record<string, string> => Object.fromEntries(filesIn(dir).filter((p) => p.endsWith(".json")).map((p) => [p.slice(dir.length + 1), readFileSync(join(ROOT, p), "utf8")]));
const docs = (dir: string): Obj => Object.fromEntries(Object.entries(texts(dir)).map(([p, t]) => [p, JSON.parse(t) as unknown]));
const meta = (): unknown => ((docs(OUT)["project.json"] as Obj)["project"] as { assets: Obj }).assets[GROUND];
async function opened(id: string): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const files = texts(OUT), io = { store: memoryStore(), id, now: "2026-12-05T00:00:00.000Z" };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  for (const path of filesIn(`${OUT}/assets`)) await io.store.writeBytes(`${prefix(id)}${path.slice(OUT.length + 1)}`, readFileSync(join(ROOT, path)));
  const parsed = parseProject(files);
  assert.equal(parsed.ok, true);
  bindStage(STAGE, id);
  return { host: { files, rev: parsed.ok ? storedRev(parsed.files) : 0, readOnly: false, banner: null, dirty: false }, io };
}
function refuses(edit: (rows: Obj[]) => void, why: RegExp): void {
  const root = mkdtempSync(join(tmpdir(), "f3b-")), manifest = JSON.parse(readFileSync(join(ROOT, MANIFEST), "utf8")) as { assets: Obj[] };
  cpSync(join(ROOT, "tools/art-bake/pack"), join(root, "tools/art-bake/pack"), { recursive: true });
  cpSync(join(ROOT, SRC), join(root, SRC), { recursive: true });
  edit(manifest.assets);
  writeFileSync(join(root, MANIFEST), JSON.stringify(manifest));
  assert.throws(() => packTemplate(root), why);
  rmSync(root, { recursive: true });
}
const ground = (rows: Obj[]): Obj[] => (rows.find((row) => row["file"] === "pack/ground-32.png")?.["terrains"] ?? []) as Obj[];
test("F3b template: every generated file is byte-equal to the generator's output, every other file is the fixture's, none missing and none extra (QA Q-QA1 #3)", () => {
  const made = packTemplate(), want = new Set([...made.keys(), ...filesIn(SRC).map((p) => `${OUT}${p.slice(SRC.length)}`)]);
  assert.deepEqual(filesIn(OUT), [...want].sort());
  for (const rel of filesIn(OUT)) assert.ok(readFileSync(join(ROOT, rel)).equals(made.get(rel) ?? readFileSync(join(ROOT, `${SRC}${rel.slice(OUT.length)}`))), rel);
  assert.equal(made.size, 18);
});
test("F3b generator refuses: an unknown or missing manifest row, a PNG sha256 mismatch, and a non-edge terrain with 47·v cells (QA D2 carry)", () => {
  refuses((rows) => rows.push({ ...rows[0], file: "pack/extra-32.png" }), /unknown manifest row pack\/extra-32\.png/);
  refuses((rows) => rows.splice(rows.findIndex((row) => row["file"] === "pack/wolf-32.png"), 1), /manifest has no wolf-32/);
  refuses((rows) => Object.assign(rows[1] ?? {}, { pngSha256: "0".repeat(64) }), /sha256 is not the manifest's/);
  refuses((rows) => Object.assign(ground(rows).find((t) => t["name"] === "bloom") ?? {}, { variants: Array.from({ length: 47 }, (_, i) => i) }), /bloom: a non-edge terrain with 47·v cells would read as blob47/);
});
test("F3b re-tile: 47 blob masks, a corner needs both edges, an off-map neighbour is the same terrain, path/stone/bloom carry no logic, other layers untouched", () => {
  assert.deepEqual([MASKS.length, MASKS.slice(0, 6), blob(2), blob(255), blob(241)], [47, [0, 1, 4, 5, 7, 16], 0, 255, 241]);
  assert.deepEqual([tileFor(meta(), "water", 255), tileFor(meta(), "floor", 7), tileFor(meta(), "wall-block", 0), tileFor(meta(), "wall-block", 255), tileFor(meta(), "lava", 0)], [417, 0, 472, 518, null]);
  const map = { cols: 3, rows: 1, logic: { terrain: [1, 1, 0], palette: { "0": "floor", "1": "water" } }, layers: [{ id: "ground", tileset: GROUND, autotile: 8, tiles: [null, null, null] }, { id: "top", tiles: [1, 1, 1] }] };
  assert.deepEqual((retile(map, docs(OUT)["project.json"])["layers"] as Obj[]).map((layer) => layer["tiles"]), [[417, 385, 0], [1, 1, 1]]);
  assert.equal(retile(map, docs(SRC)["project.json"]), map);
  assert.deepEqual([...new Set(Object.values((meta() as { tileProps: Obj }).tileProps).map((p) => (p as Obj)["logic"]))], ["floor", "water", "wall-block"]);
});
test("F3b D1 (r42): tileSizeDefault is one info row when settings.tileSize is absent (fixture, Empty), none when stored (demo template 32)", () => {
  assert.deepEqual([readProject(docs(SRC) as never).report.filter((r) => r.code === "tileSizeDefault"), readProject(docs("data/templates/empty.tileproj") as never).report, readProject(docs(OUT) as never).report], [[D1], [D1], []]);
});
test("F3b H4: the ground tileset and a unit's sprite are used ids, so a missing PNG is hard at Test; an unused oak is a warning", async () => {
  const { io } = await opened("f3bh4"), files = docs(OUT);
  assert.deepEqual(await assetRows(io.store, prefix("f3bh4"), files), []);
  for (const id of [GROUND, "asset_341db3a88e232227", "asset_07aac8f778572536"]) await io.store.remove(`${prefix("f3bh4")}assets/${id}.png`);
  assert.deepEqual((await assetRows(io.store, prefix("f3bh4"), files)).map((r) => [r.detail, r.severity]), [["asset_07aac8f778572536", "warning"], [GROUND, "hard"], ["asset_341db3a88e232227", "hard"]]);
});
test("F3b maker map (UX U2–U5): picture cells drop words and fill, Simple blocks (Off, session-only) brings today's cells back, View reads both, chips show the full tile at 28 px, a paint stroke and a resize re-tile", async () => {
  const { host, io } = await opened("f3bmap");
  assert.equal(await loadPictures(io.store, prefix(io.id), host.files, (b) => `blob:${b.size}`), 10);
  let out: StageOut = { ...host, leave: false, test: false };
  let html = stageScreen(STAGE, out);
  assert.deepEqual([html.match(/class="cell t-floor pic-on"/g)?.length, html.match(/class="cell t-water pic-on"/g)?.length, html.includes('class="cell t-floor"')], [47, 4, false]);
  out = await stageClick("s:view", STAGE, out, io);
  assert.match(stageScreen(STAGE, out), /aria-pressed="true" aria-label="Simple blocks: Off">/);
  out = await stageClick("s:simple", STAGE, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes("pic-on"), html.includes('class="pic"'), html.match(/class="cell t-floor"/g)?.length], [false, false, 47]);
  out = await stageClick("s:tool:more", STAGE, out, io);
  assert.match(stageScreen(STAGE, out), /<span class="meta">Grid lines on · Simple blocks on<\/span>/);
  out = await stageClick("s:tool:paint", STAGE, await stageClick("s:simple", STAGE, out, io), io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([...html.matchAll(/data-act="s:paint:([\w-]+)"[^>]*><i class="sw" style="width:28px;height:28px;background:url\(blob:\d+\) (-\d+px -\d+px) \/ 448px 924px no-repeat"><\/i>/g)].map((m) => [m[1], m[2]]), [["floor", "-0px -0px"], ["water", "-28px -728px"], ["wall-block", "-168px -896px"]]);
  out = await stageClick("s:cell:5,8", STAGE, await stageClick("s:paint:water", STAGE, out, io), io);
  assert.match(stageScreen(STAGE, out), /data-act="s:cell:5,8" data-tile="water"[^>]*><i class="pic" style="width:48px;height:48px;background:url\(blob:\d+\) -48px -384px /);
  out = await stageClick("s:tool:paint", STAGE, out, io);
  assert.equal((JSON.parse(out.files[MAP] ?? "{}") as { layers: { tiles: number[] }[] }).layers[0]?.tiles[53], tileFor(meta(), "water", 28));
  bindRooms(io.id);
  for (const act of ["r:menu:map:map_01JDAM00000000000000000001", "r:resize", "r:step:c:1", "r:apply"]) out = { ...out, ...(await roomClick(act, out, { ...io, bytes: () => new Uint8Array(16), empty: {} })), stageId: STAGE };
  const sized = JSON.parse(out.files[MAP] ?? "{}") as { cols: number; layers: { tiles: (number | null)[] }[] };
  assert.deepEqual([sized.cols, sized.layers[0]?.tiles.length, sized.layers[0]?.tiles.includes(null)], [7, 63, false]);
  assert.match(readFileSync(join(ROOT, "tools/maker/app.css"), "utf8"), /\.cell\.pic-on \{ background: none; \} \.cell\.pic-on > span:not\(\[class\]\) \{ display: none; \}\ni\.sw \{ image-rendering: pixelated; \}/);
});
```

### `tools/project/pack-template.ts` (new)

The whole file at `54d461ce` (89 lines, git blob `4be9946445b05ef817a4081fb14d0bf08034d021`, sha256 `2b799e1705c1676b5eaa232a5589f4c8504ce1048cf1176a02683803c10082c6`):

```ts
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { retile } from "../../src/editor/stage/retile.ts";
type Obj = Record<string, unknown>;
/** The F3b demo template: the fixture demo plus the ART2 pack (DSK A1–A3; project-format r42 D2, D3). Writes only the files listed by `packTemplate`. */
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
export const SRC = "fixtures/demo.tileproj";
export const OUT = "data/templates/demo.tileproj";
const PACK = "tools/art-bake";
const MAP = "maps/map_01JDAM00000000000000000001.json";
const CREDIT = { author: "RaiKynn", license: "LicenseRef-TileEngine-Own", source: "own, procedural", aiGenerated: false };
const KNOWN: readonly string[] = ["ground-32", "oak-400-32", "oak-417-32", "house-red-32", "knight-32", "archer-32", "cleric-32", "villager-32", "merchant-32", "wolf-32"];
const PAINT: Readonly<Record<string, string>> = { grass: "floor", pond: "water", rock: "wall-block" };
const UNITS: Readonly<Record<string, string>> = { "units/unit_01JDAN00000000000000000001.json": "knight-32", "units/unit_01JDAN00000000000000000002.json": "archer-32", "units/unit_01JDAN00000000000000000003.json": "cleric-32", "units/unit_01JDAN00000000000000000004.json": "wolf-32", "units/unit_01JDAN00000000000000000005.json": "villager-32", "units/unit_01JDAN00000000000000000007.json": "merchant-32" };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const sha = (b: Buffer): string => createHash("sha256").update(b).digest("hex");
const text = (doc: unknown): Buffer => Buffer.from(`${JSON.stringify(doc, null, 2)}\n`);
function need(ok: unknown, why: string): asserts ok {
  if (!ok) {
    throw new Error(`pack-template: ${why}`);
  }
}
const read = (root: string, rel: string): Obj => {
  const doc: unknown = JSON.parse(readFileSync(join(root, rel), "utf8"));
  need(isObj(doc), `${rel} is not an object`);
  return doc;
};
const stem = (file: string): string => file.replace(/^pack\//, "").replace(/\.png$/, "");
/** Tileset tileProps (r42 D2): frame-0 cells of paintable terrains carry `logic`; animated ones also `anim` (the manifest clip that starts there). A non-edge terrain with 47·v cells is refused (QA D2 carry). */
function props(row: Obj): Obj {
  const out: Obj = {}, clips = Array.isArray(row["clips"]) ? row["clips"] : [];
  for (const t of Array.isArray(row["terrains"]) ? row["terrains"] : []) {
    need(isObj(t) && typeof t["name"] === "string" && Array.isArray(t["variants"]) && Array.isArray(t["masks"]) && typeof t["offset"] === "number" && typeof t["frames"] === "number", "bad terrain row");
    const type = PAINT[t["name"]], cells = t["variants"].length * t["masks"].length;
    need(t["masks"].length !== 1 || cells % 47 !== 0, `${t["name"]}: a non-edge terrain with 47·v cells would read as blob47`);
    need(t["masks"].length === 1 || t["masks"].length === 47, `${t["name"]}: masks must be 1 or 47`);
    need(type === undefined || t["logic"] === type, `${t["name"]}: logic ${String(t["logic"])} is not ${String(type)}`);
    for (let k = 0; type !== undefined && k < cells; k += 1) out[String(t["offset"] + k * t["frames"])] = anim(clips, t["offset"] + k * t["frames"], t["frames"], type);
  }
  for (const type of Object.values(PAINT)) need(Object.values(out).some((p) => isObj(p) && p["logic"] === type), `no cells for ${type}`);
  return Object.fromEntries(Object.entries(out).sort((a, b) => Number(a[0]) - Number(b[0])));
}
function anim(clips: readonly unknown[], at: number, frames: number, logic: string): Obj {
  if (frames === 1) return { logic };
  const clip = clips.find((c) => isObj(c) && Array.isArray(c["frames"]) && c["frames"][0] === at && c["frames"].length === frames);
  need(isObj(clip) && typeof clip["name"] === "string", `no ${frames}-frame clip starts at ${at}`);
  return { logic, anim: clip["name"] };
}
function asset(root: string, row: unknown): readonly [string, Obj, Buffer] {
  need(isObj(row) && typeof row["file"] === "string" && KNOWN.includes(stem(row["file"])), `unknown manifest row ${String(isObj(row) ? row["file"] : row)}`);
  const name = stem(row["file"]), png = readFileSync(join(root, PACK, row["file"]));
  need(sha(png) === row["pngSha256"], `${name}.png sha256 is not the manifest's`);
  const head = { name, kind: row["kind"], ext: "png", origin: { kind: "upload", fileName: `${name}.png` }, credit: CREDIT };
  need(row["kind"] === "tileset" || row["kind"] === "sprite", `${name}: kind ${String(row["kind"])}`);
  const tiles = (): Obj => ({ tile: row["tile"], grid: row["grid"], tileProps: props(row), clips: row["clips"] });
  const frame = isObj(row["tile"]) ? row["tile"] : { w: row["w"], h: row["h"] };
  const sprite = { frame, ...(row["grid"] === undefined ? {} : { grid: row["grid"] }), anchor: row["anchor"], ...(row["clips"] === undefined ? {} : { clips: row["clips"] }), ...(row["noMirror"] === undefined ? {} : { noMirror: row["noMirror"] }) };
  return [`asset_${sha(png).slice(0, 16)}`, { ...head, ...(row["kind"] === "tileset" ? tiles() : sprite) }, png];
}
export function packTemplate(root: string = ROOT): Map<string, Buffer> {
  const manifest = read(root, `${PACK}/pack-manifest.json`), rows = Array.isArray(manifest["assets"]) ? manifest["assets"] : [];
  const made = rows.map((row) => asset(root, row));
  for (const name of KNOWN) need(made.some(([, meta]) => meta["name"] === name), `manifest has no ${name}`);
  const ids = new Map(made.map(([id, meta]) => [String(meta["name"]), id]));
  const out = new Map<string, Buffer>(made.map(([id, , png]) => [`${OUT}/assets/${id}.png`, png]));
  const project = read(root, `${SRC}/project.json`), body = isObj(project["project"]) ? project["project"] : {};
  const settings = { ...(isObj(body["settings"]) ? body["settings"] : {}), tileSize: 32 };
  const assets = Object.fromEntries(made.map(([id, meta]) => [id, meta] as const).sort((a, b) => (a[0] < b[0] ? -1 : 1)));
  const manifestOut = { ...project, project: { ...body, settings, assets } };
  out.set(`${OUT}/project.json`, text(manifestOut));
  const map = read(root, `${SRC}/${MAP}`), layers = Array.isArray(map["layers"]) ? map["layers"] : [];
  need(isObj(layers[0]) && layers[0]["id"] === "ground", "the demo map has no ground layer");
  const ground = { ...layers[0], tileset: ids.get("ground-32"), autotile: 8 };
  out.set(`${OUT}/${MAP}`, text(retile({ ...map, layers: [ground, ...layers.slice(1)] }, manifestOut)));
  for (const [rel, name] of Object.entries(UNITS)) out.set(`${OUT}/${rel}`, text({ ...read(root, `${SRC}/${rel}`), sprite: ids.get(name) }));
  return new Map([...out].sort((a, b) => (a[0] < b[0] ? -1 : 1)));
}
export function filesIn(dir: string, root: string = ROOT): string[] {
  return readdirSync(join(root, dir)).flatMap((name) => (statSync(join(root, dir, name)).isDirectory() ? filesIn(`${dir}/${name}`, root) : [`${dir}/${name}`])).sort();
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [rel, bytes] of packTemplate()) {
    mkdirSync(dirname(join(ROOT, rel)), { recursive: true });
    writeFileSync(join(ROOT, rel), bytes);
    console.log(`${sha(bytes)}  ${rel}`);
  }
}
```

### `src/project/load/read-project.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/src/project/load/read-project.ts b/src/project/load/read-project.ts
index dd7683b..44988d8 100644
--- a/src/project/load/read-project.ts
+++ b/src/project/load/read-project.ts
@@ -55,6 +55,7 @@ function knobAt(slice: Obj, behaviourId: unknown, key: string): Obj | null {
 function warns(slice: Obj, project: Obj, maps: Readonly<Record<string, Doc>>, setups: Readonly<Record<string, Doc>>, effects: Readonly<Record<string, Doc>>, rows: ReportRow[]): void {
   const projectRev = project["catalogueRev"], settings = isObj(project["settings"]) ? project["settings"] : {}, advanced = settings["advancedRender"] === true, camera = isObj(settings["camera"]) ? settings["camera"] : {};
   if (!advanced && camera["pixelPerfect"] === false) rows.push(row("advancedRenderInactive", "info", "project.json#/project/settings/camera/pixelPerfect", "pixelPerfect"));
+  rows.push(...(Object.hasOwn(settings, "tileSize") ? [] : [row("tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}')]));
   const known = new Set(list(slice["behaviours"]).filter(isObj).map((b) => b["id"]));
   const builtins = new Set<string>(); for (const b of list(slice["behaviours"])) if (isObj(b) && b["id"] === "effect") for (const preset of list(b["presets"])) if (isObj(preset) && typeof preset["id"] === "string") builtins.add(preset["id"]);
   const tiles = new Set<string>();
```

The whole file at `54d461ce` (129 lines, git blob `44988d8663f03525004ca136ab4fb35b2ce2f902`, sha256 `a87d25bdcee2d6a90a8e5752bba98282643344110c9132eac587e657b9efd361`):

```ts
import { readManifest, readMap, readSetup, readStage, readUnit, type ReadResult } from "../read/index.ts";
import { mapEntryDrops, placementDrops } from "./drops.ts";
import { budgetRows } from "./budgets.ts";
import { migrateProject, versionRows } from "./migrate.ts";
import { knownKind, type Doc, type ProjectFiles, type ProjectLoad, type ProjectStore, type ReportRow, type Severity } from "./types.ts";

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
export const LIMITS = { picks: 8, waveUnits: 16 } as const;
/** Play places fixed enemy lists only. */
export const PLAY_LIMITS = { picks: 0, waveUnits: 0 } as const;
const row = (code: string, severity: Severity, path: string, detail?: string): ReportRow => (detail === undefined ? { code, severity, path } : { code, severity, path, detail });
const sort = (rows: readonly ReportRow[]): ReportRow[] => [...rows].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : a.code < b.code ? -1 : a.code > b.code ? 1 : 0));
const idOf = (doc: Obj): string | null => (typeof doc["id"] === "string" ? doc["id"] : null);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);

function note(res: ReadResult<unknown>, path: string, rows: ReportRow[]): void {
  if (res.ok) return;
  const stats = !res.needsMigration && res.error === "bad field stats";
  rows.push(row("invalidValue", "hard", stats ? `${path}#/stats` : path, res.needsMigration ? "needsMigration" : res.error));
}
function has(bag: Readonly<Record<string, unknown>>, id: unknown, path: string, rows: ReportRow[]): void {
  if (typeof id === "string" && !Object.hasOwn(bag, id)) rows.push(row("brokenRef", "hard", path, id));
}
function rule(effects: Readonly<Record<string, unknown>>, bag: Readonly<Record<string, unknown>>, id: unknown, path: string, rows: ReportRow[]): void {
  if (typeof id === "string" && Object.hasOwn(effects, id)) rows.push(row("effectNotRule", "warning", path, id)); else has(bag, id, path, rows);
}

function refs(manifest: Obj, at: Readonly<Record<string, string>>, maps: Readonly<Record<string, Doc>>, stages: Readonly<Record<string, Doc>>, units: Readonly<Record<string, Doc>>, setups: Readonly<Record<string, Doc>>, effects: Readonly<Record<string, Doc>>, rows: ReportRow[]): void {
  const project = isObj(manifest["project"]) ? manifest["project"] : {};
  const gear = isObj(project["loadout"]) ? project["loadout"] : {};
  list(project["stages"]).forEach((id, i) => has(stages, id, `project.json#/project/stages/${i}`, rows));
  list(project["rules"]).forEach((id, i) => rule(effects, setups, id, `project.json#/project/rules/${i}`, rows));
  if (isObj(project["session"])) has(stages, project["session"]["start"], "project.json#/project/session/start", rows);
  list(gear["roster"]).forEach((id, i) => has(units, id, `project.json#/project/loadout/roster/${i}`, rows));
  list(gear["required"]).forEach((id, i) => has(units, id, `project.json#/project/loadout/required/${i}`, rows));
  for (const [id, stage] of Object.entries(stages)) {
    const path = at[id] ?? `stages/${id}.json`;
    const pool = isObj(stage["enemyPool"]) ? stage["enemyPool"] : {};
    has(maps, stage["mapRef"], `${path}#/mapRef`, rows);
    list(stage["rules"]).forEach((sid, i) => rule(effects, setups, sid, `${path}#/rules/${i}`, rows));
    list(stage["neutrals"]).forEach((n, i) => { if (!isObj(n)) return; has(units, n["unitId"], `${path}#/neutrals/${i}/unitId`, rows); list(n["setupIds"]).forEach((sid, j) => rule(effects, setups, sid, `${path}#/neutrals/${i}/setupIds/${j}`, rows)); });
    list(pool["entries"]).forEach((e, i) => { if (isObj(e)) has(units, e["unitId"], `${path}#/enemyPool/entries/${i}/unitId`, rows); });
    list(stage["links"]).forEach((l, i) => { if (!isObj(l)) return; const where = `${path}#/links/${i}/to`; if (l["to"] === id) rows.push(row("brokenRef", "hard", where, id)); else has(stages, l["to"], where, rows); });
  }
  for (const [id, unit] of Object.entries(units)) list(unit["setupIds"]).forEach((sid, i) => rule(effects, setups, sid, `units/${id}.json#/setupIds/${i}`, rows));
  const assets = isObj(project["assets"]) ? project["assets"] : {}; for (const [id, map] of Object.entries(maps)) list(isObj(map["background"]) ? map["background"]["layers"] : undefined).forEach((layer, i) => { if (isObj(layer)) has(assets, layer["assetId"], `maps/${id}.json#/background/layers/${i}/assetId`, rows); });
}

function knobAt(slice: Obj, behaviourId: unknown, key: string): Obj | null {
  if (typeof behaviourId !== "string") return null;
  for (const b of list(slice["behaviours"])) if (isObj(b) && b["id"] === behaviourId) for (const knob of list(b["knobs"])) if (isObj(knob) && knob["id"] === key) return knob;
  return null;
}
function warns(slice: Obj, project: Obj, maps: Readonly<Record<string, Doc>>, setups: Readonly<Record<string, Doc>>, effects: Readonly<Record<string, Doc>>, rows: ReportRow[]): void {
  const projectRev = project["catalogueRev"], settings = isObj(project["settings"]) ? project["settings"] : {}, advanced = settings["advancedRender"] === true, camera = isObj(settings["camera"]) ? settings["camera"] : {};
  if (!advanced && camera["pixelPerfect"] === false) rows.push(row("advancedRenderInactive", "info", "project.json#/project/settings/camera/pixelPerfect", "pixelPerfect"));
  rows.push(...(Object.hasOwn(settings, "tileSize") ? [] : [row("tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}')]));
  const known = new Set(list(slice["behaviours"]).filter(isObj).map((b) => b["id"]));
  const builtins = new Set<string>(); for (const b of list(slice["behaviours"])) if (isObj(b) && b["id"] === "effect") for (const preset of list(b["presets"])) if (isObj(preset) && typeof preset["id"] === "string") builtins.add(preset["id"]);
  const tiles = new Set<string>();
  for (const b of list(slice["behaviours"])) if (isObj(b) && b["id"] === "terrain") for (const knob of list(b["knobs"])) if (isObj(knob) && knob["id"] === "tile_types") for (const item of list(knob["default"])) if (isObj(item) && typeof item["id"] === "string") tiles.add(item["id"]);
  if (slice["catalogue_rev"] !== undefined && slice["catalogue_rev"] !== projectRev) rows.push(row("catalogueRevMismatch", "warning", "catalogue/slice.json#/catalogue_rev"));
  for (const [id, setup] of Object.entries(setups)) {
    const path = `setups/${id}.json`, answers = isObj(setup["answers"]) ? setup["answers"] : {};
    if (isObj(setup["catalogue"]) && setup["catalogue"]["rev"] !== projectRev) rows.push(row("catalogueRevMismatch", "warning", `${path}#/catalogue/rev`));
    if (known.size > 0 && typeof setup["behaviourId"] === "string" && !known.has(setup["behaviourId"])) rows.push(row("unknownRef", "warning", `${path}#/behaviourId`, setup["behaviourId"]));
    const ns = isObj(answers["custom_ns"]) ? answers["custom_ns"]["value"] : undefined, ew = isObj(answers["custom_ew"]) ? answers["custom_ew"]["value"] : undefined, mode = isObj(answers["reach_mode"]) ? answers["reach_mode"]["value"] : undefined;
    if (setup["behaviourId"] === "basic-attack" && mode === "custom-cross" && typeof ns === "number" && typeof ew === "number" && ns !== ew) rows.push(row("layerNotApplied", "warning", `${path}#/answers/custom_ns`, "min(ns,ew)"));
    if (setup["behaviourId"] === "basic-attack" && isObj(answers["damage"]) && answers["damage"]["source"] !== "default" && answers["damage"]["source"] !== undefined) rows.push(row("layerNotApplied", "warning", `${path}#/answers/damage`, "unit_atk"));
    const fx = isObj(answers["effect"]) ? answers["effect"]["value"] : undefined; if (typeof fx === "string" && fx !== "none" && !Object.hasOwn(effects, fx)) { const bare = fx.startsWith("builtin:effect/") ? fx.slice("builtin:effect/".length) : fx; if (!builtins.has(bare)) rows.push(row("unknownRef", "warning", `${path}#/answers/effect/value`, fx)); }
    for (const key of Object.keys(answers)) {
      const ans = answers[key]; if (!isObj(ans) || !Object.hasOwn(ans, "value")) continue;
      const knob = knobAt(slice, setup["behaviourId"], key); if (knob === null) continue;
      const value = ans["value"], type = knob["type"], where = `${path}#/answers/${key}/value`;
      const bad = type === "slider" ? typeof value !== "number" || !Number.isFinite(value) : type === "toggle" ? typeof value !== "boolean" : type === "text" || type === "ref" ? typeof value !== "string" : type === "picker" ? typeof value !== "string" || (Array.isArray(knob["options"]) && !knob["options"].some((opt) => (isObj(opt) && Object.hasOwn(opt, "value") ? opt["value"] : opt) === value)) : type === "list" ? !Array.isArray(value) || value.some((item) => !isObj(item) || typeof item["id"] !== "string" || typeof item["label"] !== "string") : false;
      if (bad) rows.push(row("invalidValue", "hard", where));
      if (type === "text" && typeof value === "string" && typeof knob["max_len"] === "number" && [...value].length > knob["max_len"]) rows.push(row("outOfRange", "warning", where));
      if (type === "slider" && typeof value === "number" && ((typeof knob["min"] === "number" && value < knob["min"]) || (typeof knob["max"] === "number" && value > knob["max"]))) rows.push(row("outOfRange", "warning", where));
    }
  }
  for (const [id, map] of Object.entries(maps)) {
    const palette = isObj(map["logic"]) && isObj(map["logic"]["palette"]) ? map["logic"]["palette"] : {};
    for (const key of Object.keys(palette)) { const name = palette[key]; if (tiles.size > 0 && typeof name === "string" && !tiles.has(name)) rows.push(row("unknownRef", "warning", `maps/${id}.json#/logic/palette/${key}`, name)); }
    const layers = list(isObj(map["background"]) ? map["background"]["layers"] : undefined); if (layers.length > 3) rows.push(row("overCap", "warning", `maps/${id}.json#/background/layers`, String(layers.length)));
    layers.forEach((layer, i) => { if (!isObj(layer)) return; const depth = layer["depth"]; if (typeof depth === "number" && (depth < 0 || depth > 1)) rows.push(row("outOfRange", "warning", `maps/${id}.json#/background/layers/${i}/depth`)); if (!advanced && (layer["fit"] === "cover" || layer["fit"] === "stretch")) rows.push(row("advancedRenderInactive", "info", `maps/${id}.json#/background/layers/${i}/fit`, "fit")); });
  }
}

/** Pure project read. Never throws, never writes, never mutates `files`. */
export function readProject(files: ProjectFiles): ProjectLoad {
  if (!isObj(files) || !isObj(files["project.json"])) return { ok: false, readOnly: true, project: null, report: [row("notAProject", "hard", "project.json", "missing project.json")] };
  const gate = versionRows(files);
  if (gate.length > 0) return { ok: false, readOnly: true, project: null, report: sort(gate) };
  let migrated: { files: ProjectFiles; report: readonly ReportRow[] };
  try { migrated = migrateProject(files); } catch { return { ok: false, readOnly: true, project: null, report: [row("invalidValue", "hard", "project.json", "unreadable")] }; }
  const docs = migrated.files, rows: ReportRow[] = [...migrated.report];
  const maps: Record<string, Doc> = {}, stages: Record<string, Doc> = {}, units: Record<string, Doc> = {}, setups: Record<string, Doc> = {}, effects: Record<string, Doc> = {}, unknownFiles: Record<string, unknown> = {}, stageAt: Record<string, string> = {}, mapAt: Record<string, string> = {};
  let slice: Doc = {}, manifest: Doc = {};
  for (const path of Object.keys(docs)) {
    const doc = docs[path], slot = knownKind(path);
    if (slot === null) { if (path.startsWith("effects/.deleted/")) continue; unknownFiles[path] = doc; rows.push(row("unknownFile", "warning", path)); continue; }
    if (!isObj(doc)) { rows.push(row("invalidValue", "hard", path, "not an object")); continue; }
    const id = idOf(doc);
    if (slot === "tile-project") { manifest = doc; if ("index" in doc) rows.push(row("indexIgnored", "info", `${path}#/index`)); note(readManifest(doc), path, rows); }
    else if (slot === "catalogue-slice") slice = doc;
    else if (slot === "map") {
      if (id !== null) { maps[id] = doc; mapAt[id] = path; }
      const n = typeof doc["cols"] === "number" && typeof doc["rows"] === "number" ? doc["cols"] * doc["rows"] : -1;
      const terrain = isObj(doc["logic"]) && Array.isArray(doc["logic"]["terrain"]) ? doc["logic"]["terrain"] : null;
      const badLen = terrain !== null && terrain.length !== n;
      if (badLen && terrain !== null) rows.push(row("terrainLength", "hard", `${path}#/logic/terrain`, `found ${terrain.length}`));
      if (list(doc["layers"]).some((layer) => isObj(layer) && Array.isArray(layer["tiles"]) && layer["tiles"].length !== n)) rows.push(row("terrainLength", "hard", `${path}#/layers`));
      if (!badLen) note(readMap(doc), path, rows);
    } else if (slot === "stage") { if (id !== null) { stages[id] = doc; stageAt[id] = path; } note(readStage(doc, LIMITS), path, rows); }
    else if (slot === "unit") { if (id !== null) units[id] = doc; note(readUnit(doc), path, rows); }
    else { if (path.startsWith("effects/")) { if (doc["behaviourId"] !== "effect") { unknownFiles[path] = doc; rows.push(row("unknownFile", "warning", path, "behaviourId")); continue; } if (/^setup_[0-9A-HJKMNP-TV-Z]{26}$/.test(id ?? "")) rows.push(row("legacyEffectId", "info", path)); else if (!/^effect_[0-9A-HJKMNP-TV-Z]{26}$/.test(id ?? "")) rows.push(row("badEffectId", "warning", path)); if (id !== null) effects[id] = doc; note(readSetup(doc), path, rows); } else { if (id !== null) setups[id] = doc; note(readSetup(doc), path, rows); } }
  }
  if (!Object.hasOwn(docs, "catalogue/slice.json")) rows.push(row("invalidValue", "hard", "catalogue/slice.json", "missing"));
  const manifestDoc = docs["project.json"];
  const project = isObj(manifestDoc) && isObj(manifestDoc["project"]) ? manifestDoc["project"] : {};
  refs(isObj(manifestDoc) ? manifestDoc : {}, stageAt, maps, stages, units, setups, effects, rows);
  warns(slice, project, maps, setups, effects, rows);
  rows.push(...placementDrops(stages, stageAt, maps, slice), ...mapEntryDrops(maps, mapAt));
  const hard = rows.some((r) => r.severity === "hard");
  const store: ProjectStore = { manifest, slice, maps, stages, units, setups, effects, unknownFiles };
  rows.push(...budgetRows(store)); // budgetOver blocks only through testGate, never ok (E9)
  return { ok: !hard, readOnly: false, project: store, report: sort(rows) };
}
```

### `tests/editor/add-ability.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/add-ability.test.ts b/tests/editor/add-ability.test.ts
index 9efcdf7..24e0d6e 100644
--- a/tests/editor/add-ability.test.ts
+++ b/tests/editor/add-ability.test.ts
@@ -36,7 +36,7 @@ test("rev case same: add re-cuts the slice", () => {
   const keys = (Array.isArray(want) ? want : []).flatMap((knob) => isObj(knob) && typeof knob["id"] === "string" && Object.hasOwn(knob, "default") && !(typeof knob["no_default_reason"] === "string" && knob["no_default_reason"] !== "") ? [knob["id"]] : []);
   assert.deepEqual(Object.keys(setup["answers"]).sort(), [...keys].sort());
   for (const key of keys) assert.deepEqual(setup["answers"][key], { source: "default" });
-  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual([...load.report], []); assert.equal(load.project !== null, true); if (load.project === null) return;
+  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]); assert.equal(load.project !== null, true); if (load.project === null) return;
   assert.equal(playDocsOf(load.project).rules.abilities?.[KNIGHT]?.[0]?.reach, 3);
 });
 test("rev case older: offer first, no rev-B entry", () => {
@@ -50,7 +50,7 @@ test("rev case older: offer first, no rev-B entry", () => {
   const project = wrote.bag["project.json"]; assert.ok(isObj(project) && isObj(project["project"])); if (!isObj(project) || !isObj(project["project"])) return;
   assert.equal(project["project"]["catalogueRev"], B);
   for (const [path, doc] of Object.entries(wrote.bag)) if (path.startsWith("setups/") && isObj(doc) && isObj(doc["catalogue"])) assert.equal(doc["catalogue"]["rev"], B);
-  const load = readProject(wrote.bag); assert.deepEqual([...load.report], []);
+  const load = readProject(wrote.bag); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
 });
 test("rev case newer: add is off", () => {
   assert.equal(revCase(B + 1, B), "newer");
@@ -75,7 +75,7 @@ test("missing goal goes to Other", () => {
   const cards: AddEntry[] = [{ id: "basic-attack", name: "Basic", summary: "hit", goal: "attack" }, { id: "bare", name: "Bare", summary: "none", goal: "" }, { id: "flyer", name: "Flyer", summary: "air", goal: "flying" }];
   const bins = byGoal(cards); assert.equal(bins.at(-1)?.title, "Other abilities"); assert.equal(bins[0]?.title, "Attack");
   assert.deepEqual(bins.at(-1)?.cards.map((card) => card.id), ["bare", "flyer"]); assert.equal(bins.length, 2);
-  const load = readProject(demo()); assert.deepEqual([...load.report], []);
+  const load = readProject(demo()); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
 });
 test("only wired primaries are offered", () => {
   const bag = demo(), unit = bag[`units/${KNIGHT}.json`]; assert.ok(isObj(unit)); if (!isObj(unit)) return;
```

The whole file at `54d461ce` (120 lines, git blob `24e0d6ea9039e9a3e3c095d5bb6bcf4773e6b8cd`, sha256 `2db7de8a898dfe6081357184ff1e52eac36be98c9e2d6f9a0a9d9c53200ee5ea`):

```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { addAbility, addCase, addable, byGoal, canUpdate, updateProject, type AddEntry } from "../../src/editor/unit/add.ts";
import { detach } from "../../src/editor/unit/panel.ts";
import { readProject } from "../../src/project/load/index.ts";
import { inOrthogonalReach } from "../../src/rules/battle/range.ts";
import { WIRED } from "../../src/rules/behaviours/wired.ts";
import { BUNDLED, revCase } from "../../tools/maker/catalogue.ts";
import { addChrome } from "../../tools/maker/add-ability.ts";
import { abilityAct } from "../../tools/maker/ability-panel.ts";
import { diagramCells, diagramHtml, diagramOf } from "../../tools/maker/unit-diagram.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { openProject, playDocsOf } from "../../tools/play-stage/project.ts";
import { sliceOf } from "../../tools/project/slice-of.ts";
const root = fileURLToPath(new URL("../..", import.meta.url)), KNIGHT = "unit_01JDAN00000000000000000001", ARCHER = "unit_01JDAN00000000000000000002", LINE = "setup_01JDAT00000000000000000005", SID = "setup_01JDADD0000000000000000001";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const walk = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, go = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) go(path, next); else out[next] = readFileSync(path, "utf8"); } }; go(join(root, rel), ""); return out; };
const demo = (): Obj => { const parsed = parseProject(walk("fixtures/demo.tileproj")); assert.equal(parsed.ok, true); if (!parsed.ok) return {}; const bag: Obj = {}; for (const [path, doc] of Object.entries(parsed.files)) if (isObj(doc)) bag[path] = doc; return bag; };
const skel = (): Obj => { const doc = JSON.parse(readFileSync(join(root, "data/templates/setup.ability.json"), "utf8")) as unknown; assert.ok(isObj(doc)); return doc; };
const idsOf = (slice: Obj): string[] => (Array.isArray(slice["behaviours"]) ? slice["behaviours"] : []).flatMap((row) => isObj(row) && typeof row["id"] === "string" ? [row["id"]] : []);
const B = BUNDLED.catalogue_rev;
test("rev case same: add re-cuts the slice", () => {
  assert.equal(revCase(B, B), "same");
  const bag = demo(), slice = bag["catalogue/slice.json"], unit = bag[`units/${KNIGHT}.json`]; assert.ok(isObj(slice) && isObj(unit) && Array.isArray(slice["behaviours"])); if (!isObj(slice) || !isObj(unit) || !Array.isArray(slice["behaviours"])) return;
  slice["behaviours"] = slice["behaviours"].filter((row) => !(isObj(row) && row["id"] === "line-shot"));
  const used = idsOf(slice); assert.equal(used.includes("line-shot"), false);
  const got = addAbility(bag, skel(), KNIGHT, SID, "line-shot", BUNDLED); assert.equal(got.mode, "added"); if (got.mode !== "added") return;
  assert.equal(got.slice, sliceOf(BUNDLED, [...used, "line-shot"])); assert.match(got.slice, /"id": "line-shot"/);
  const again = addAbility(got.bag, skel(), KNIGHT, `${SID}x`, "line-shot", BUNDLED); assert.equal(again.mode, "missing");
  const setup = got.bag[`setups/${SID}.json`]; assert.ok(isObj(setup) && isObj(setup["answers"])); if (!isObj(setup) || !isObj(setup["answers"])) return;
  const want = BUNDLED.behaviours.find((row) => row["id"] === "line-shot")?.["knobs"];
  const keys = (Array.isArray(want) ? want : []).flatMap((knob) => isObj(knob) && typeof knob["id"] === "string" && Object.hasOwn(knob, "default") && !(typeof knob["no_default_reason"] === "string" && knob["no_default_reason"] !== "") ? [knob["id"]] : []);
  assert.deepEqual(Object.keys(setup["answers"]).sort(), [...keys].sort());
  for (const key of keys) assert.deepEqual(setup["answers"][key], { source: "default" });
  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]); assert.equal(load.project !== null, true); if (load.project === null) return;
  assert.equal(playDocsOf(load.project).rules.abilities?.[KNIGHT]?.[0]?.reach, 3);
});
test("rev case older: offer first, no rev-B entry", () => {
  assert.equal(revCase(B - 1, B), "older");
  const bag = demo(), rootDoc = bag["project.json"]; assert.ok(isObj(rootDoc) && isObj(rootDoc["project"])); if (!isObj(rootDoc) || !isObj(rootDoc["project"])) return;
  rootDoc["project"] = { ...rootDoc["project"], catalogueRev: B - 1 };
  const before = JSON.stringify(bag["catalogue/slice.json"]), gate = addCase(bag, BUNDLED);
  assert.equal(gate.mode, "older"); if (gate.mode !== "older") return; assert.equal(gate.text, "New abilities are available. Update this project to use them?"); assert.equal(gate.update, true);
  const refused = addAbility(bag, skel(), KNIGHT, SID, "line-shot", BUNDLED); assert.equal(refused.mode, "older"); assert.equal(JSON.stringify(bag["catalogue/slice.json"]), before);
  const wrote = updateProject(bag, BUNDLED); assert.ok(wrote !== null); if (wrote === null) return;
  const project = wrote.bag["project.json"]; assert.ok(isObj(project) && isObj(project["project"])); if (!isObj(project) || !isObj(project["project"])) return;
  assert.equal(project["project"]["catalogueRev"], B);
  for (const [path, doc] of Object.entries(wrote.bag)) if (path.startsWith("setups/") && isObj(doc) && isObj(doc["catalogue"])) assert.equal(doc["catalogue"]["rev"], B);
  const load = readProject(wrote.bag); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
});
test("rev case newer: add is off", () => {
  assert.equal(revCase(B + 1, B), "newer");
  const bag = demo(), rootDoc = bag["project.json"], unit = bag[`units/${KNIGHT}.json`]; assert.ok(isObj(rootDoc) && isObj(rootDoc["project"]) && isObj(unit)); if (!isObj(rootDoc) || !isObj(rootDoc["project"]) || !isObj(unit)) return;
  rootDoc["project"] = { ...rootDoc["project"], catalogueRev: B + 1 };
  const gate = addCase(bag, BUNDLED); assert.equal(gate.mode, "newer"); if (gate.mode !== "newer") return;
  assert.equal(gate.text, "This project was made with a newer TileEngine. Update the app to add abilities.");
  const html = addChrome(bag, unit, false); assert.equal(html.includes('data-act="g:open"'), false); assert.equal(html.includes(gate.text), true); assert.equal(html.includes("g:add:"), false);
  const opened = openProject(bag); assert.equal(opened.docs !== null, true);
});
test("remove doesn't prune", () => {
  const bag = demo(), slice = bag["catalogue/slice.json"], unit = bag[`units/${ARCHER}.json`]; assert.ok(isObj(slice) && isObj(unit)); if (!isObj(slice) || !isObj(unit)) return;
  const before = JSON.stringify(slice), dropped = detach(unit, LINE), files: Record<string, Obj> = {};
  for (const [path, doc] of Object.entries(bag)) if (isObj(doc)) files[path] = doc;
  const hit = abilityAct(`a:drop:${LINE}`, files, ARCHER);
  assert.equal(Array.isArray(dropped["setupIds"]) && dropped["setupIds"].includes(LINE), false);
  assert.equal(JSON.stringify(slice), before); assert.match(before, /line-shot/);
  assert.equal("bag" in hit, true); if (!("bag" in hit)) return;
  assert.equal(JSON.stringify(hit.bag["catalogue/slice.json"]), before); assert.equal(hit.bag[`setups/${LINE}.json`], files[`setups/${LINE}.json`]);
});
test("missing goal goes to Other", () => {
  const cards: AddEntry[] = [{ id: "basic-attack", name: "Basic", summary: "hit", goal: "attack" }, { id: "bare", name: "Bare", summary: "none", goal: "" }, { id: "flyer", name: "Flyer", summary: "air", goal: "flying" }];
  const bins = byGoal(cards); assert.equal(bins.at(-1)?.title, "Other abilities"); assert.equal(bins[0]?.title, "Attack");
  assert.deepEqual(bins.at(-1)?.cards.map((card) => card.id), ["bare", "flyer"]); assert.equal(bins.length, 2);
  const load = readProject(demo()); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
});
test("only wired primaries are offered", () => {
  const bag = demo(), unit = bag[`units/${KNIGHT}.json`]; assert.ok(isObj(unit)); if (!isObj(unit)) return;
  const cards = addable(BUNDLED, WIRED, unit, bag); assert.deepEqual(cards.map((card) => card.id).sort(), ["basic-attack", "line-shot"]);
  assert.equal(cards.every((card) => WIRED[card.id] !== undefined), true);
});
test("diagram comes from the engine", () => {
  const bag = demo(), on = (reach: number): string[] => { const cells: string[] = []; for (let r = 0; r < 7; r += 1) for (let c = 0; c < 7; c += 1) if (inOrthogonalReach({ c: 3, r: 3 }, { c, r }, reach)) cells.push(`${c},${r}`); return cells; };
  const mark = (answers: Obj | null): string[] => diagramCells(bag, KNIGHT, "line-shot", answers).filter((cell) => cell.on).map((cell) => `${cell.c},${cell.r}`);
  assert.deepEqual(mark(null), on(3)); assert.deepEqual(mark({ range: { source: "user", value: 2, rev: 1 } }), on(2)); assert.notDeepEqual(mark(null), mark({ range: { source: "user", value: 2, rev: 1 } }));
  const bare = demo(), live = bare["catalogue/slice.json"]; if (!isObj(live) || !Array.isArray(live["behaviours"])) return;
  live["behaviours"] = live["behaviours"].filter((row) => !(isObj(row) && row["id"] === "line-shot"));
  const held = bare[`setups/${LINE}.json`]; if (isObj(held)) held["answers"] = { range: { source: "default" }, damage: { source: "default" } };
  assert.deepEqual(diagramCells(bare, KNIGHT, "line-shot", null).filter((cell) => cell.on).map((cell) => `${cell.c},${cell.r}`), on(3));
});
test("the Empty template gives that visible reason line", () => {
  const parsed = parseProject(walk("data/templates/empty.tileproj")); assert.equal(parsed.ok, true); if (!parsed.ok) return;
  const files = Object.fromEntries(Object.entries(parsed.files).filter(([path]) => !path.startsWith("setups/")));
  const rootDoc = files["project.json"]; if (isObj(rootDoc) && isObj(rootDoc["project"])) rootDoc["project"] = { ...rootDoc["project"], rules: [] };
  const html = diagramHtml(diagramOf(files, "unit_missing", "line-shot", null));
  assert.equal(html.includes("This project has no unit roster yet, so it can&#39;t be played"), true); assert.equal(html.includes("play: army"), false);
  assert.equal(html.includes("reach-grid"), false); assert.equal(html.includes("data-diagram=\"off\""), true);
  assert.throws(() => diagramCells(files, "unit_missing", "line-shot", null), (e: unknown) => e instanceof Error && e.message === "play: army");
});
test("canUpdate refuses drifted knobs", () => {
  const bag = demo(), slice = bag["catalogue/slice.json"]; assert.ok(isObj(slice)); if (!isObj(slice)) return;
  const next = structuredClone(slice), row = (Array.isArray(next["behaviours"]) ? next["behaviours"] : []).find((item) => isObj(item) && item["id"] === "line-shot");
  const knob = isObj(row) && Array.isArray(row["knobs"]) ? row["knobs"].find((item) => isObj(item) && item["id"] === "range") : undefined;
  assert.ok(isObj(knob) && typeof knob["max"] === "number"); if (!isObj(knob) || typeof knob["max"] !== "number") return; knob["max"] += 1;
  assert.equal(canUpdate(next, BUNDLED), false);
  const rootDoc = bag["project.json"]; assert.ok(isObj(rootDoc) && isObj(rootDoc["project"])); if (!isObj(rootDoc) || !isObj(rootDoc["project"])) return;
  rootDoc["project"] = { ...rootDoc["project"], catalogueRev: B - 1 }; bag["catalogue/slice.json"] = next;
  const gate = addCase(bag, BUNDLED); assert.equal(gate.mode, "older"); if (gate.mode !== "older") return;
  assert.equal(gate.update, false); assert.equal(gate.text, "This project needs a bigger update than the maker can do yet."); assert.equal(updateProject(bag, BUNDLED), null);
});
test("addable keeps goal-less primaries", () => {
  const bundled = structuredClone(BUNDLED);
  for (const row of bundled.behaviours) { if (row["id"] === "line-shot") delete row["goal"]; if (row["id"] === "basic-attack") row["goal"] = "flying"; }
  const cards = addable(bundled, WIRED, { setupIds: [] }, {});
  assert.deepEqual(cards.map((card) => card.id).sort(), ["basic-attack", "line-shot"]);
  const last = byGoal(cards).at(-1); assert.equal(last?.title, "Other abilities"); assert.deepEqual(last?.cards.map((card) => card.id).sort(), ["basic-attack", "line-shot"]);
});
```

### `tests/editor/art-backgrounds.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/art-backgrounds.test.ts b/tests/editor/art-backgrounds.test.ts
index 7875565..5352c53 100644
--- a/tests/editor/art-backgrounds.test.ts
+++ b/tests/editor/art-backgrounds.test.ts
@@ -43,11 +43,11 @@ async function saved(id: string, file: string | null, assets: Record<string, unk
   return store;
 }
 test("background refs: a missing asset is brokenRef, out-of-range depth and over 3 layers warn", () => {
-  const good = readProject(parse(withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none" }]))); assert.equal(good.ok, true); assert.deepEqual([...good.report], []);
-  const bad = readProject(parse(withArt(PNG, [{ assetId: "asset_unknownunknown1", depth: 1, repeat: "none" }]))); assert.equal(bad.ok, false); assert.equal(bad.report.length, 1);
+  const good = readProject(parse(withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none" }]))); assert.equal(good.ok, true); assert.deepEqual(good.report.map((r) => r.code), ["tileSizeDefault"]);
+  const bad = readProject(parse(withArt(PNG, [{ assetId: "asset_unknownunknown1", depth: 1, repeat: "none" }]))); assert.equal(bad.ok, false); assert.equal(bad.report.length, 2);
   assert.deepEqual(bad.report[0], { code: "brokenRef", severity: "hard", path: `${MAP}#/background/layers/0/assetId`, detail: "asset_unknownunknown1" });
   const four = readProject(parse(withArt(PNG, [{ assetId: PNG, depth: 1.5, repeat: "none" }, { assetId: PNG, depth: -0.25, repeat: "none" }, { assetId: PNG, depth: 1, repeat: "none" }, { assetId: PNG, depth: 1, repeat: "none" }])));
-  assert.equal(four.ok, true); assert.deepEqual(four.report.map((r) => [r.code, r.path, r.detail]), [["overCap", `${MAP}#/background/layers`, "4"], ["outOfRange", `${MAP}#/background/layers/0/depth`, undefined], ["outOfRange", `${MAP}#/background/layers/1/depth`, undefined]]);
+  assert.equal(four.ok, true); assert.deepEqual(four.report.map((r) => [r.code, r.path, r.detail]), [["overCap", `${MAP}#/background/layers`, "4"], ["outOfRange", `${MAP}#/background/layers/0/depth`, undefined], ["outOfRange", `${MAP}#/background/layers/1/depth`, undefined], ["tileSizeDefault", "project.json#/project/settings/tileSize", '{"used":16}']]);
 });
 test("backdropOf keeps file order, clamps depth, defaults repeat, and skips a layer with no asset", () => {
   const jpg = "asset_jpg00000000000", layers = backdropOf({ assets: { [PNG]: meta("png"), [jpg]: meta("jpg") } }, { background: { layers: [{ assetId: PNG, depth: 2, repeat: "x" }, { assetId: "asset_missing000000", depth: 1, repeat: "none" }, { assetId: jpg, fit: "stretch" }] } });
@@ -103,7 +103,7 @@ test("asset files (D29): a missing or changed file is H4 when a selected stage u
 test("advancedRenderInactive (D29): one info row per stored field while advanced render is off, and nothing is rewritten", () => {
   const offText = withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none", fit: "cover" }], {}, { advancedRender: false, camera: { pixelPerfect: false } }), offCopy = { ...offText }, offFiles = parse(offText), offClone = structuredClone(offFiles), off = readProject(offFiles);
   assert.equal(off.ok, true); assert.deepEqual(offFiles, offClone); assert.deepEqual(offText, offCopy);
-  assert.deepEqual(off.report.map((r) => [r.code, r.severity, r.path, r.detail]), [["advancedRenderInactive", "info", `${MAP}#/background/layers/0/fit`, "fit"], ["advancedRenderInactive", "info", "project.json#/project/settings/camera/pixelPerfect", "pixelPerfect"]]);
+  assert.deepEqual(off.report.map((r) => [r.code, r.severity, r.path, r.detail]), [["advancedRenderInactive", "info", `${MAP}#/background/layers/0/fit`, "fit"], ["advancedRenderInactive", "info", "project.json#/project/settings/camera/pixelPerfect", "pixelPerfect"], ["tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}']]);
   const onText = withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none", fit: "cover" }], {}, { advancedRender: true, camera: { pixelPerfect: false } }), onFiles = parse(onText), onClone = structuredClone(onFiles), on = readProject(onFiles);
-  assert.equal(on.ok, true); assert.deepEqual([...on.report], []); assert.deepEqual(onFiles, onClone); assert.equal(onText["project.json"], JSON.stringify(JSON.parse(onText["project.json"] ?? "{}")));
+  assert.equal(on.ok, true); assert.deepEqual(on.report.map((r) => r.code), ["tileSizeDefault"]); assert.deepEqual(onFiles, onClone); assert.equal(onText["project.json"], JSON.stringify(JSON.parse(onText["project.json"] ?? "{}")));
 });
```

The whole file at `54d461ce` (109 lines, git blob `5352c53e0d0f8b9be1ecb05f5b6d108676405704`, sha256 `01079ad067c0253a29fd4a2ddfa38907d3d27301f1f014563ec080184d39c23d`):

```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix } from "../../src/editor/project/home.ts";
import { readProject } from "../../src/project/load/index.ts";
import { buildDrawList, chunkedList, fitView, snapCamera, type RenderScene } from "../../src/runtime/render/index.ts";
import type { SaveHeader, SessionParty } from "../../src/types/core-types.ts";
import { assetRows } from "../../tools/maker/asset-check.ts";
import { slotOf, writeAutosave } from "../../tools/maker/session.ts";
import { memoryStore, movePrefix, readTree } from "../../tools/maker/store.ts";
import { openSaved } from "../../tools/maker/test-launch.ts";
import { backdropOf } from "../../tools/play-stage/backdrop.ts";
import { dress } from "../../tools/play-stage/looks.ts";
import { playDocsOf } from "../../tools/play-stage/project.ts";
const root = join(dirname(fileURLToPath(import.meta.url)), "../../fixtures/demo.tileproj");
const MAP = "maps/map_01JDAM00000000000000000001.json", PID = "project_01JDAP00000000000000000001", PNG = "asset_00112233445566aa";
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
function textOf(dir: string, base = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const ent of readdirSync(dir, { withFileTypes: true })) { const rel = base === "" ? ent.name : `${base}/${ent.name}`; if (ent.isDirectory()) Object.assign(out, textOf(join(dir, ent.name), rel)); else out[rel] = readFileSync(join(dir, ent.name), "utf8"); }
  return out;
}
const parse = (text: Record<string, string>): Record<string, unknown> => { const out: Record<string, unknown> = {}; for (const [k, v] of Object.entries(text)) out[k] = JSON.parse(v) as unknown; return out; };
const meta = (ext: string) => ({ name: "pic", ext, origin: { kind: "upload", fileName: `pic.${ext}` }, kind: "background" });
async function idOf(bytes: string): Promise<string> { const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(bytes)); return `asset_${[...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 16)}`; }
function withArt(id: string, layers: unknown[], assets: Record<string, unknown> = {}, settings?: Record<string, unknown>): Record<string, string> {
  const files = textOf(root), project = JSON.parse(files["project.json"] ?? "{}") as Record<string, unknown>, body = isObj(project["project"]) ? { ...project["project"] } : {};
  body["assets"] = { ...(isObj(body["assets"]) ? body["assets"] : {}), [id]: meta("png"), ...assets }; if (settings !== undefined) body["settings"] = { ...(isObj(body["settings"]) ? body["settings"] : {}), ...settings }; project["project"] = body; files["project.json"] = JSON.stringify(project);
  const map = JSON.parse(files[MAP] ?? "{}") as Record<string, unknown>; map["background"] = { layers }; files[MAP] = JSON.stringify(map); return files;
}
const fit = fitView(160, 96, 1, 16, 16), cam = snapCamera(40, 20, 1), ground = { sheet: { id: "ground", columns: 1, fw: 16, fh: 16 }, tiles: Array.from({ length: 20 * 12 }, () => 1) };
const scene = (backdrop: NonNullable<RenderScene["backdrop"]>): RenderScene => ({ cols: 20, rows: 12, tileW: 16, tileH: 16, mapSeed: 1, ground: [ground], above: [], standing: [], overlays: [], backdrop });
const draw = (backdrop: NonNullable<RenderScene["backdrop"]>) => buildDrawList(scene(backdrop), fit, cam, 0, 16).cmds;
const sky = (depth: number, repeat: "none" | "x" | "y" | "both", fw: number) => ({ sheet: { id: "art", columns: 1, fw, fh: fw }, depth, repeat });
const party: SessionParty = { side: "player", members: [{ unitId: "unit_01JDAN00000000000000000001", hp: 2 }], bar: null };
const header: SaveHeader = { projectHash: "rev:12", engineVersion: "0.0.0", projectId: PID, savedAt: "2026-11-24T00:00:00.000Z" };
async function saved(id: string, file: string | null, assets: Record<string, unknown> = {}, layers?: unknown[]): Promise<ReturnType<typeof memoryStore>> {
  const text = withArt(id, layers ?? [{ assetId: id, depth: 1, repeat: "none" }], assets), store = memoryStore();
  for (const [path, body] of Object.entries(text)) await store.write(`${prefix(PID)}${path}`, body);
  if (file !== null) await store.write(`${prefix(PID)}assets/${id}.png`, file);
  return store;
}
test("background refs: a missing asset is brokenRef, out-of-range depth and over 3 layers warn", () => {
  const good = readProject(parse(withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none" }]))); assert.equal(good.ok, true); assert.deepEqual(good.report.map((r) => r.code), ["tileSizeDefault"]);
  const bad = readProject(parse(withArt(PNG, [{ assetId: "asset_unknownunknown1", depth: 1, repeat: "none" }]))); assert.equal(bad.ok, false); assert.equal(bad.report.length, 2);
  assert.deepEqual(bad.report[0], { code: "brokenRef", severity: "hard", path: `${MAP}#/background/layers/0/assetId`, detail: "asset_unknownunknown1" });
  const four = readProject(parse(withArt(PNG, [{ assetId: PNG, depth: 1.5, repeat: "none" }, { assetId: PNG, depth: -0.25, repeat: "none" }, { assetId: PNG, depth: 1, repeat: "none" }, { assetId: PNG, depth: 1, repeat: "none" }])));
  assert.equal(four.ok, true); assert.deepEqual(four.report.map((r) => [r.code, r.path, r.detail]), [["overCap", `${MAP}#/background/layers`, "4"], ["outOfRange", `${MAP}#/background/layers/0/depth`, undefined], ["outOfRange", `${MAP}#/background/layers/1/depth`, undefined], ["tileSizeDefault", "project.json#/project/settings/tileSize", '{"used":16}']]);
});
test("backdropOf keeps file order, clamps depth, defaults repeat, and skips a layer with no asset", () => {
  const jpg = "asset_jpg00000000000", layers = backdropOf({ assets: { [PNG]: meta("png"), [jpg]: meta("jpg") } }, { background: { layers: [{ assetId: PNG, depth: 2, repeat: "x" }, { assetId: "asset_missing000000", depth: 1, repeat: "none" }, { assetId: jpg, fit: "stretch" }] } });
  assert.deepEqual(layers.map((row) => [row.depth, row.repeat, row.file]), [[1, "x", `assets/${PNG}.png`], [1, "none", `assets/${jpg}.jpg`]]);
  const plain = readProject(parse(textOf(root))); assert.equal(plain.project !== null && playDocsOf(plain.project).backdrop, undefined);
  const art = readProject(parse(withArt(PNG, [{ assetId: PNG, depth: 0.2, repeat: "y" }]))); assert.equal(art.project !== null && playDocsOf(art.project).backdrop?.[0]?.file, `assets/${PNG}.png`);
  const grid = { cols: 2, rows: 2, tileTypeAt(at: { c: number; r: number }) { return { id: ["floor", "water", "wall-block", "floor"][at.r * 2 + at.c] ?? "floor" }; } };
  assert.deepEqual(dress(grid).layers[0]?.tiles, [0, 1, 2, 0]); assert.deepEqual(dress(grid, undefined, true).layers[0]?.tiles, [null, 1, 2, null]);
});
test("draw list: the backdrop draws first, at whole art px, by depth", () => {
  const at = (depth: number, repeat: "none" | "x" | "y" | "both" = "none", fw = 64) => draw([sky(depth, repeat, fw)]).filter((c) => c.sheet === "art");
  const first = draw([sky(1, "none", 64)]); assert.equal(first[0]?.sheet, "art"); assert.ok(first.some((c) => c.sheet === "ground")); assert.equal(first.findIndex((c) => c.sheet === "art") < first.findIndex((c) => c.sheet === "ground"), true);
  assert.deepEqual(at(1).map((c) => [c.dx, c.dy, c.dw, c.dh]), [[-40, -20, 64, 64]]); assert.deepEqual(at(0).map((c) => [c.dx, c.dy]), [[0, 0]]); assert.deepEqual(at(0.5).map((c) => [c.dx, c.dy]), [[-20, -10]]);
  assert.deepEqual(at(1, "none", 16), []); assert.deepEqual(at(1, "x").map((c) => c.dx), [-40, 24, 88, 152]); assert.equal(at(1, "both").length, 8);
  assert.equal(draw([{ sheet: { id: "art", columns: 1, fw: 0, fh: 0 }, depth: 1, repeat: "both" }]).some((c) => c.sheet === "art"), false);
  assert.ok(at(0.37, "both").every((c) => Number.isInteger(c.dx) && Number.isInteger(c.dy)));
});
test("chunked list draws the backdrop once, before the ground chunks", () => {
  const cmds = chunkedList(scene([{ sheet: { id: "sky", columns: 1, fw: 64, fh: 64 }, depth: 1, repeat: "none" }]), fit, cam, 0, 16).cmds;
  assert.equal(cmds.filter((c) => c.sheet === "sky").length, 1); assert.equal(cmds[0]?.sheet, "sky"); assert.equal(cmds[1]?.sheet.startsWith("chunk:"), true);
  assert.equal(chunkedList(scene([]), fit, cam, 0, 16).cmds.some((c) => c.sheet === "sky"), false);
});
test("store: readTree skips assets, readBlob reads bytes, trash moves assets", async () => {
  const store = memoryStore(), live = prefix(PID), trash = prefix(PID, true);
  await store.write(`${live}project.json`, "{}"); await store.write(`${live}assets/${PNG}.png`, "BYTES");
  const tree = await readTree(store, live); assert.equal(Object.keys(tree).some((key) => key.startsWith("assets/")), false);
  const blob = await store.readBlob(`${live}assets/${PNG}.png`); assert.equal(blob === null ? null : await blob.text(), "BYTES"); assert.equal(await store.readBlob(`${live}assets/missing.png`), null);
  await movePrefix(store, live, trash); const moved = await store.readBlob(`${trash}assets/${PNG}.png`);
  assert.equal(moved === null ? null : await moved.text(), "BYTES"); assert.equal([...store.files.keys()].some((key) => key.startsWith(live)), false);
});
test("test launch hands the stage its background and an art reader", async () => {
  const bytes = "PNGBYTES", id = await idOf(bytes), store = await saved(id, bytes); let file = "", body: Promise<string | null> = Promise.resolve(null);
  const got = await openSaved({ store, id: PID, from: "project", start(next) { file = next.backdrop?.[0]?.file ?? ""; const art = next.art; if (art !== undefined) body = art(`assets/${id}.png`).then((blob) => (blob === null ? null : blob.text())); } });
  assert.equal(got.ok, true); assert.equal(file, `assets/${id}.png`); assert.equal(await body, bytes);
});
test("autosave: two links in a row write in order, and each write reads the slot once", async () => {
  const store = memoryStore(); let reads = 0; const read = store.read.bind(store); store.read = async (path) => { reads += 1; return read(path); };
  const [a, b] = await Promise.all([writeAutosave(store, header, "stage_A", "stage_B", party), writeAutosave(store, header, "stage_B", "stage_C", party)]);
  assert.equal(a.ok && b.ok, true); assert.equal(JSON.parse(store.files.get(slotOf(PID)) ?? "{}").to, "stage_C"); assert.equal(reads, 2); assert.equal([...store.files.keys()].some((key) => key.endsWith(".tmp")), false);
});
test("asset files (D29): a missing or changed file is H4 when a selected stage uses it, a warning when unused, and Test is refused naming the file", async () => {
  const id = await idOf("PNGBYTES"), spare = "asset_spare0000000000", missing = await openSaved({ store: await saved(id, null), id: PID, from: "project", start() { /* refused */ } });
  assert.equal(missing.ok, false); if (!missing.ok) assert.deepEqual([...missing.lines], [`A picture this project uses is missing: assets/${id}.png`]);
  const changed = await openSaved({ store: await saved(id, "OTHER"), id: PID, from: "project", start() { /* refused */ } });
  assert.equal(changed.ok, false); if (!changed.ok) assert.deepEqual([...changed.lines], [`A picture this project uses doesn't match its file: assets/${id}.png`]);
  const text = withArt(id, [{ assetId: id, depth: 1, repeat: "none" }], { [spare]: meta("png") }), store = memoryStore();
  for (const [path, body] of Object.entries(text)) await store.write(`${prefix(PID)}${path}`, body); await store.write(`${prefix(PID)}assets/${id}.png`, "PNGBYTES");
  const rows = await assetRows(store, prefix(PID), parse(text)); assert.deepEqual(rows, [{ code: "assetFileMissing", severity: "warning", path: `assets/${spare}.png`, detail: spare }]);
  const v4 = parse(text); const oldMap = v4[MAP]; if (isObj(oldMap)) { oldMap["formatVersion"] = 4; oldMap["background"] = { mode: "image", assetId: spare }; }
  const aged = await assetRows(store, prefix(PID), v4); assert.deepEqual(aged.filter((r) => r.detail === spare), [{ code: "assetFileMissing", severity: "hard", path: `assets/${spare}.png`, detail: spare }]);
  const opened = await openSaved({ store, id: PID, from: "project", start() { /* opens */ } }); assert.equal(opened.ok, true); assert.equal(store.files.get(`${prefix(PID)}project.json`)?.includes(spare), true);
});
test("advancedRenderInactive (D29): one info row per stored field while advanced render is off, and nothing is rewritten", () => {
  const offText = withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none", fit: "cover" }], {}, { advancedRender: false, camera: { pixelPerfect: false } }), offCopy = { ...offText }, offFiles = parse(offText), offClone = structuredClone(offFiles), off = readProject(offFiles);
  assert.equal(off.ok, true); assert.deepEqual(offFiles, offClone); assert.deepEqual(offText, offCopy);
  assert.deepEqual(off.report.map((r) => [r.code, r.severity, r.path, r.detail]), [["advancedRenderInactive", "info", `${MAP}#/background/layers/0/fit`, "fit"], ["advancedRenderInactive", "info", "project.json#/project/settings/camera/pixelPerfect", "pixelPerfect"], ["tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}']]);
  const onText = withArt(PNG, [{ assetId: PNG, depth: 1, repeat: "none", fit: "cover" }], {}, { advancedRender: true, camera: { pixelPerfect: false } }), onFiles = parse(onText), onClone = structuredClone(onFiles), on = readProject(onFiles);
  assert.equal(on.ok, true); assert.deepEqual(on.report.map((r) => r.code), ["tileSizeDefault"]); assert.deepEqual(onFiles, onClone); assert.equal(onText["project.json"], JSON.stringify(JSON.parse(onText["project.json"] ?? "{}")));
});
```

### `tests/editor/art-upload.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/art-upload.test.ts b/tests/editor/art-upload.test.ts
index 2eace59..8f36f4f 100644
--- a/tests/editor/art-upload.test.ts
+++ b/tests/editor/art-upload.test.ts
@@ -92,7 +92,7 @@ test("play stage layer loader: missing, too big and undecodable files are each n
   assert.deepEqual([opened, closed], [2, 2]);
 });
 test("scene identity: the scene keeps one assets object between frames, and a new one only after bare() changes the looks", () => {
-  const opened = openCheckpoint(); assert.equal(opened.error, ""); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
+  const opened = openCheckpoint(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
   const match = createMatch(opened.docs), first = match.scene(), second = match.scene();
   assert.equal(first.assets, second.assets); match.bare(); const third = match.scene(); assert.notEqual(third.assets, first.assets); assert.equal(third.assets, match.scene().assets);
 });
```

The whole file at `54d461ce` (98 lines, git blob `8f36f4f35ec8e4a473dc395f854ba15193f68c19`, sha256 `bea5a68e14c883bc2290ec5d4f254731c09c175ba8d8ce3b3aa94895b3b7c0ff`):

```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix } from "../../src/editor/project/home.ts";
import { readProject } from "../../src/project/load/index.ts";
import { openCheckpoint } from "../../tools/baseline/checkpoint.ts";
import { addPicture, artLines, artSheet, dropLayer, setArtLines, showArt } from "../../tools/maker/art.ts";
import { assetRows } from "../../tools/maker/asset-check.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { loadLayer, type Bitmap } from "../../tools/play-stage/backdrop.ts";
import { createMatch } from "../../tools/play-stage/match.ts";
import { readPicture } from "../../tools/play-stage/picture.ts";
const root = join(dirname(fileURLToPath(import.meta.url)), "../../fixtures/demo.tileproj");
const MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stage_01JDAS00000000000000000001", PID = "project_01JDAP00000000000000000001", NOW = "2026-11-25T00:00:00.000Z";
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
function textOf(dir: string, base = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const ent of readdirSync(dir, { withFileTypes: true })) { const rel = base === "" ? ent.name : `${base}/${ent.name}`; if (ent.isDirectory()) Object.assign(out, textOf(join(dir, ent.name), rel)); else out[rel] = readFileSync(join(dir, ent.name), "utf8"); }
  return out;
}
const be = (n: number): number[] => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const png = (w: number, h: number): Uint8Array => new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, ...be(w), ...be(h)]);
const jpg = (w: number, h: number): Uint8Array => new Uint8Array([255, 216, 255, 192, 0, 7, 8, (h >> 8) & 255, h & 255, (w >> 8) & 255, w & 255]);
const webp = (kind: string, payload: number[]): Uint8Array => { const b = new Uint8Array(30); b.set([82, 73, 70, 70, 22, 0, 0, 0, 87, 69, 66, 80]); b.set([...kind].map((c) => c.charCodeAt(0)), 12); payload.forEach((n, i) => { b[20 + i] = n; }); return b; };
const ftyp = (brand: string): Uint8Array => { const b = new Uint8Array(12); b.set([0, 0, 0, 24]); b.set([102, 116, 121, 112], 4); b.set([...brand].map((c) => c.charCodeAt(0)), 8); return b; };
const sniff = (bytes: Uint8Array): string => { const got = readPicture(bytes); return got.ok ? `${got.ext} ${got.w}x${got.h}` : got.sniffed; };
const parse = (text: Record<string, string>): Record<string, unknown> => { const out: Record<string, unknown> = {}; for (const [k, v] of Object.entries(text)) out[k] = JSON.parse(v) as unknown; return out; };
async function loaded(): Promise<{ files: Record<string, string>; store: ReturnType<typeof memoryStore>; rev: number }> {
  const files = textOf(root), store = memoryStore(), body = JSON.parse(files["project.json"] ?? "{}") as { project?: { rev?: number } };
  for (const [path, text] of Object.entries(files)) await store.write(`${prefix(PID)}${path}`, text);
  return { files, store, rev: body.project?.rev ?? 0 };
}
const shot = (store: ReturnType<typeof memoryStore>): string => JSON.stringify([...store.files.entries()].sort(([a], [b]) => (a < b ? -1 : 1)));
test("upload type (D29 3): png, jpg and webp are typed from the bytes with their size, an animated png or webp keeps its type, and anything else is named", () => {
  const still = png(96, 144), anim = new Uint8Array(still.length + 4); anim.set(still); anim.set([97, 99, 84, 76], still.length);
  assert.equal(sniff(still), "png 96x144"); assert.equal(sniff(anim), "png 96x144"); assert.equal(sniff(jpg(640, 480)), "jpg 640x480");
  assert.equal(sniff(webp("VP8X", [2, 0, 0, 0, 99, 0, 0, 49, 0, 0])), "webp 100x50"); assert.equal(sniff(webp("VP8L", [47, 15, 192, 3, 0])), "webp 16x16"); assert.equal(sniff(webp("VP8 ", [0, 0, 0, 0, 0, 0, 20, 0, 10, 0])), "webp 20x10");
  assert.deepEqual([sniff(new TextEncoder().encode("GIF89a")), sniff(new TextEncoder().encode("BM")), sniff(new TextEncoder().encode("<svg xmlns='x'/>")), sniff(ftyp("heic")), sniff(ftyp("avif")), sniff(new TextEncoder().encode("hello")), sniff(still.subarray(0, 8)), sniff(new Uint8Array([255, 216, 255, 224, 0, 2]))], ["gif", "bmp", "svg", "heic", "avif", "unknown", "damaged png", "damaged jpg"]);
});
test("upload (D29 3): the file and its index entry go in one commit, a .jpeg name is stored as jpg, the map gets a layer, and the project still loads clean", async () => {
  const { files, store, rev } = await loaded(), bytes = jpg(640, 480), got = await addPicture(store, PID, files, rev, STAGE, NOW, "pic.jpeg", bytes);
  assert.equal(got.ok, true); if (!got.ok) return; assert.equal(got.rev, rev + 1);
  const project = JSON.parse(got.files["project.json"] ?? "{}") as { project: { assets: Record<string, unknown> } }, id = Object.keys(project.project.assets)[0] ?? "";
  assert.deepEqual(project.project.assets[id], { name: "pic", ext: "jpg", origin: { kind: "upload", fileName: "pic.jpeg" }, kind: "background" });
  const blob = await store.readBlob(`${prefix(PID)}assets/${id}.jpg`); assert.equal(blob !== null && Buffer.from(await blob.arrayBuffer()).equals(Buffer.from(bytes)), true);
  assert.deepEqual(await store.list(`${prefix(PID)}assets/`), [`${id}.jpg`]);
  const map = JSON.parse(got.files[MAP] ?? "{}") as { background: { layers: unknown[] } }; assert.deepEqual(map.background.layers, [{ assetId: id, depth: 1, repeat: "none" }]);
  const docs = parse(got.files), load = readProject(docs); assert.equal(load.report.some((row) => row.severity === "hard"), false); assert.deepEqual(await assetRows(store, prefix(PID), docs), []);
  const kept = store.files.get(`${prefix(PID)}project.json`); store.failOn(`${prefix(PID)}project.json.tmp`);
  const again = await addPicture(store, PID, got.files, got.rev, STAGE, NOW, "more.jpeg", jpg(8, 8));
  assert.equal(again.ok, false); if (again.ok) return; assert.equal(again.line.startsWith("Couldn't save "), true);
  assert.deepEqual(await store.list(`${prefix(PID)}assets/`), [`${id}.jpg`]); assert.equal(store.files.get(`${prefix(PID)}project.json`), kept); assert.equal([...store.files.keys(), ...(await store.list(prefix(PID)))].some((key) => key.endsWith(".tmp")), false);
});
test("upload refusals write nothing: other types are uploadTypeUnsupported {fileName, sniffed}, and a picture over 4096 px a side is refused before any decode (Law 13)", async () => {
  const { files, store, rev } = await loaded(), before = shot(store), gif = await addPicture(store, PID, files, rev, STAGE, NOW, "cat.png", new TextEncoder().encode("GIF89a"));
  assert.equal(gif.ok, false); if (gif.ok) return;
  assert.equal(gif.line, "Can't use cat.png: it's a gif file. Use a PNG, JPG or WebP picture.");
  assert.deepEqual(gif.row, { code: "uploadTypeUnsupported", severity: "hard", path: "cat.png", detail: "gif" });
  const wide = await addPicture(store, PID, files, rev, STAGE, NOW, "wide.png", png(5000, 10));
  assert.equal(wide.ok, false); if (wide.ok) return; assert.equal(wide.line, "wide.png is too big: 5000 × 10 px. A picture can be at most 4096 px a side. Nothing was saved."); assert.deepEqual(wide.row, { code: "uploadTooLarge", severity: "hard", path: "wide.png", detail: JSON.stringify({ w: 5000, h: 10, max: 4096 }) });
  assert.equal(shot(store), before); assert.deepEqual(await store.list(`${prefix(PID)}assets/`), []); assert.equal(files["project.json"], textOf(root)["project.json"]);
});
test("background sheet: lines show this map's D29 asset rows (hard when a played stage uses it), and Remove takes the layer off but keeps the asset", async () => {
  const { files, store, rev } = await loaded(), id = "asset_00112233445566aa", project = JSON.parse(files["project.json"] ?? "{}") as Record<string, unknown>, map = JSON.parse(files[MAP] ?? "{}") as Record<string, unknown>;
  if (!isObj(project["project"])) return; const body = project["project"]; body["assets"] = { [id]: { name: "pic", ext: "png", origin: { kind: "upload", fileName: "pic.png" }, kind: "background" } }; map["background"] = { layers: [{ assetId: id, depth: 1, repeat: "none" }] };
  const next = { ...files, "project.json": JSON.stringify(project), [MAP]: JSON.stringify(map) }; for (const [path, text] of Object.entries(next)) await store.write(`${prefix(PID)}${path}`, text);
  const hard = `A picture this project uses is missing: assets/${id}.png. Test is blocked until it's fixed.`;
  assert.deepEqual(await artLines(store, PID, next, STAGE), [hard]); showArt(); setArtLines([hard]); const html = artSheet(next, STAGE, false);
  assert.equal(html.includes("Layer 1 · pic") && html.includes("Test is blocked") && html.includes("b:del:0"), true); assert.equal(artSheet(next, STAGE, true).includes("Add picture") || artSheet(next, STAGE, true).includes("Remove"), false);
  body["render"] = { ...(isObj(body["render"]) ? body["render"] : {}), excludedStages: [STAGE] }; const warned = { ...next, "project.json": JSON.stringify(project) };
  assert.deepEqual(await artLines(store, PID, warned, STAGE), [`A picture this project uses is missing: assets/${id}.png.`]);
  map["background"] = { layers: [0, 1, 2, 3].map(() => ({ assetId: id, depth: 1.5, repeat: "none", fit: "cover" })) };
  const busy = await artLines(store, PID, { ...warned, [MAP]: JSON.stringify(map) }, STAGE);
  assert.equal(busy.includes("4 layers: more than 3. All of them still draw.") && busy.includes("A scroll speed is outside 0–1. It's drawn as the nearest end.") && busy.includes("Cover and Stretch need Advanced render. It's drawn as is."), true);
  await store.writeBytes(`${prefix(PID)}assets/${id}.png`, png(8, 8)); const dropped = await dropLayer(store, PID, next, rev, STAGE, 0, NOW);
  assert.equal(dropped.ok, true); if (!dropped.ok) return; const after = JSON.parse(dropped.files[MAP] ?? "{}") as { background: { layers: unknown[] } }, kept = JSON.parse(dropped.files["project.json"] ?? "{}") as { project: { assets: Record<string, { ext: string }> } };
  assert.deepEqual(after.background.layers, []); assert.equal(kept.project.assets[id]?.ext, "png"); assert.notEqual(await store.readBlob(`${prefix(PID)}assets/${id}.png`), null); assert.equal(dropped.rev, rev + 1);
});
test("play stage layer loader: missing, too big and undecodable files are each named and drawn as nothing, and a drawn layer's bitmap is closed", async () => {
  let opened = 0, closed = 0; const open = async (): Promise<Bitmap> => { opened += 1; return { width: 4, height: 6, close() { closed += 1; } }; };
  const layer = { assetId: "asset_00112233445566aa", file: "assets/asset_00112233445566aa.png", depth: 1, repeat: "none" } as const, file = layer.file;
  assert.equal((await loadLayer(layer, undefined, open, () => undefined)).miss, `Background picture missing: ${file}`);
  assert.equal((await loadLayer(layer, async () => null, open, () => undefined)).miss, `Background picture missing: ${file}`);
  assert.equal((await loadLayer(layer, async () => new Blob([png(4097, 8)]), open, () => undefined)).miss, `Background picture ${file} is too big to open (4097 × 8 px)`);
  assert.equal((await loadLayer(layer, async () => new Blob(["nope"]), open, () => undefined)).miss, `Background picture ${file} couldn't be opened`);
  assert.equal((await loadLayer(layer, async () => { throw new Error("read"); }, open, () => undefined)).miss, `Background picture ${file} couldn't be opened`); assert.equal(opened, 0);
  const good = await loadLayer(layer, async () => new Blob([png(8, 8)]), open, () => undefined);
  assert.deepEqual(good.row, { sheet: { id: layer.assetId, columns: 1, fw: 4, fh: 6 }, depth: 1, repeat: "none" });
  assert.equal((await loadLayer(layer, async () => new Blob([png(8, 8)]), open, () => { throw new Error("keep"); })).miss, `Background picture ${file} couldn't be opened`);
  assert.deepEqual([opened, closed], [2, 2]);
});
test("scene identity: the scene keeps one assets object between frames, and a new one only after bare() changes the looks", () => {
  const opened = openCheckpoint(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
  const match = createMatch(opened.docs), first = match.scene(), second = match.scene();
  assert.equal(first.assets, second.assets); match.bare(); const third = match.scene(); assert.notEqual(third.assets, first.assets); assert.equal(third.assets, match.scene().assets);
});
```

### `tests/editor/checkpoint.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/checkpoint.test.ts b/tests/editor/checkpoint.test.ts
index d06f7b3..e7e8750 100644
--- a/tests/editor/checkpoint.test.ts
+++ b/tests/editor/checkpoint.test.ts
@@ -112,7 +112,7 @@ test("checkpoint win comes from the rule", () => {
 });
 test("checkpoint project loads clean", () => {
   const { next, bag } = built(), parsed = parseProject(next); if (!parsed.ok) throw new Error(parsed.path + " " + parsed.message);
-  const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual([...load.report], []);
+  const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
   const slice = bag["catalogue/slice.json"], ids = isObj(slice) && Array.isArray(slice["behaviours"]) ? slice["behaviours"].flatMap((row) => isObj(row) && typeof row["id"] === "string" ? [row["id"]] : []) : [];
   assert.equal(next["catalogue/slice.json"], sliceOf(BUNDLED, ids)); assert.equal(d16(bag), true);
   assert.deepEqual([...ids].sort(), ["line-shot", "terrain", "unit-roster", "win-condition", "xp-levels"].sort());
```

The whole file at `54d461ce` (119 lines, git blob `e7e8750962b4ff55d5846f68006346f1de6a0aed`, sha256 `3dff67217ebbefe4ba7d786eb37aea035a42aa8c75484524a0b5583e2eb30b33`):

```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, stampNew } from "../../src/editor/project/home.ts";
import { planSave, asWrites } from "../../src/editor/project/save.ts";
import { setThreshold, turnOn } from "../../src/editor/rules/levels.ts";
import { setStageRule } from "../../src/editor/rules/rules.ts";
import { paintCells } from "../../src/editor/stage/paint.ts";
import { addEnemy, addSpawn } from "../../src/editor/stage/place.ts";
import { resizeMap } from "../../src/editor/stage/resize.ts";
import { addAbility } from "../../src/editor/unit/add.ts";
import { setTeam } from "../../src/editor/unit/team.ts";
import { newUnit, setStat } from "../../src/editor/unit/units.ts";
import { readProject } from "../../src/project/load/index.ts";
import { sliceOf } from "../../src/project/slice-of.ts";
import { inOrthogonalReach } from "../../src/rules/battle/range.ts";
import { BUNDLED } from "../../tools/maker/catalogue.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { commitWrites, memoryStore } from "../../tools/maker/store.ts";
import { launchTest } from "../../tools/maker/test-launch.ts";
import { createMatch } from "../../tools/play-stage/match.ts";
import { playDocsOf } from "../../tools/play-stage/project.ts";
const root = fileURLToPath(new URL("../..", import.meta.url)), NOW = "2026-11-22T00:00:00.000Z", PID = "project_01JSKIRM0000000000000000001";
const STAGE = "stage_01JDEM00000000000000000003", MAP = "maps/map_01JDEM00000000000000000002.json", STG = "stages/stage_01JDEM00000000000000000003.json";
const HERO = "unit_01JHERO0000000000000000001", RAIDER = "unit_01JRAID0000000000000000001";
type Obj = Record<string, unknown>;
type Match = ReturnType<typeof createMatch>;
type Sq = { readonly c: number; readonly r: number };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const walk = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, go = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) go(path, next); else out[next] = readFileSync(path, "utf8"); } }; go(join(root, rel), ""); return out; };
const json = (rel: string): Obj => { const doc = JSON.parse(readFileSync(join(root, rel), "utf8")) as unknown; if (!isObj(doc)) throw new Error(rel); return doc; };
const bagOf = (text: Record<string, string>): Record<string, Obj> => { const parsed = parseProject(text); if (!parsed.ok) throw new Error(parsed.message); const bag: Record<string, Obj> = {}; for (const [path, doc] of Object.entries(parsed.files)) if (isObj(doc)) bag[path] = doc; return bag; };
const wrote = <T extends { readonly mode: string; readonly bag?: Record<string, Obj> }>(got: T): Record<string, Obj> => { if (got.mode !== "wrote" || got.bag === undefined) throw new Error(got.mode); return got.bag; };
function built(): { readonly stamped: Record<string, string>; readonly next: Record<string, string>; readonly bag: Record<string, Obj> } {
  const stamped = stampNew(walk("data/templates/empty.tileproj"), "Skirmish", PID, NOW), bag0 = bagOf(stamped), stage0 = bag0[STG], map0 = bag0[MAP];
  if (!isObj(stage0) || !isObj(map0)) throw new Error("blank");
  const sized = resizeMap(MAP, map0, [{ path: STG, doc: stage0 }], 6, 6);
  let bag: Record<string, Obj> = { ...bag0, [MAP]: paintCells(sized.map, [0, 1, 2, 4, 5].map((c) => ({ c, r: 2 })), "wall-block") };
  for (const row of sized.stages) bag = { ...bag, [row.path]: row.doc };
  const unit = json("data/templates/unit.json"), ability = json("data/templates/setup.ability.json"), rule = json("data/templates/setup.rule.json");
  bag = { ...bag, [`units/${HERO}.json`]: setStat(setStat(newUnit(unit, HERO, "Hero"), "unit_hp", 20), "unit_atk", 5) };
  bag = setTeam(bag, HERO, true);
  const added = addAbility(bag, ability, HERO, "setup_01JLINE000000000000000001A", "line-shot", BUNDLED); if (added.mode !== "added") throw new Error(added.mode);
  bag = { ...added.bag, [`units/${RAIDER}.json`]: setStat(newUnit(unit, RAIDER, "Raider"), "unit_hp", 2) };
  const stage = bag[STG]; if (!isObj(stage)) throw new Error("stage");
  const foe = addEnemy(addSpawn(stage, { c: 0, r: 0 }), RAIDER, { c: 5, r: 5 }); if (foe === null) throw new Error("enemy");
  bag = { ...bag, [STG]: foe };
  const ruled = wrote(setStageRule(bag, rule, STAGE, "setup_01JWIN0000000000000000001A", "win-condition", "wipe_wins", true, BUNDLED));
  const turned = turnOn(ruled, rule, "setup_01JXP10000000000000000001A", BUNDLED); if (turned.mode !== "wrote" || turned.slice === "") throw new Error(turned.mode);
  const curved = wrote(setThreshold(turned.bag, 0, 1));
  const next: Record<string, string> = {}; for (const [path, doc] of Object.entries(curved)) next[path] = path === "catalogue/slice.json" ? turned.slice : JSON.stringify(doc);
  return { stamped, next, bag: curved };
}
const tick = (m: Match): void => { m.world.clock.advance(m.world.clock.stepMs); m.sync(); };
const key = (at: Sq): string => `${at.c},${at.r}`;
function stepOf(m: Match, from: Sq, foe: Sq): Sq {
  const prev = new Map<string, string>([[key(from), ""]]), q: Sq[] = [from];
  const open = (at: Sq): boolean => at.c >= 0 && at.r >= 0 && at.c < m.world.grid.cols && at.r < m.world.grid.rows && m.world.grid.isOpen(at) && m.world.units.occupantAt(at) === undefined;
  while (q.length > 0) {
    const at = q.shift(); if (at === undefined) break;
    if (inOrthogonalReach(at, foe, 3)) { let cur = key(at); while (prev.get(cur) !== key(from) && prev.get(cur) !== "") cur = prev.get(cur) ?? ""; const [c, r] = cur.split(","); return { c: Number(c), r: Number(r) }; }
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) { const n = { c: at.c + dc, r: at.r + dr }; if (prev.has(key(n)) || !open(n)) continue; prev.set(key(n), key(at)); q.push(n); }
  }
  throw new Error("path");
}
function fight(m: Match, off: boolean): void {
  let leveled = false;
  const mine = (): string => { const id = m.world.units.all().find((u) => u.alive && u.side === m.sides.me)?.id; if (id === undefined) throw new Error("hero"); return id; };
  const foeAt = (): Sq | null => { const u = m.world.units.all().find((u) => u.alive && u.side !== m.sides.me && u.side !== "neutral"); return u === undefined ? null : { c: u.at.c, r: u.at.r }; };
  if (foeAt() === null) throw new Error("foe");
  const shoot = (id: string, at: Sq): void => { if (m.world.phases.battle === "idle") m.intend({ type: "SelectUnit", unitId: id }); const no = m.choose("spell"); if (no !== null) throw new Error(no); m.intend({ type: "TargetCell", at }); m.intend({ type: "TargetCell", at }); };
  for (let n = 0; n < 30 && m.outcome === null && foeAt() !== null; n += 1) {
    const id = mine(), foe = foeAt(); if (foe === null) break;
    const me = m.world.units.get(id); if (me === undefined) throw new Error("hero");
    if (inOrthogonalReach(me.at, foe, 3)) { shoot(id, foe); break; }
    const at = stepOf(m, me.at, foe); m.intend({ type: "SelectUnit", unitId: id }); m.intend({ type: "TargetCell", at }); m.intend({ type: "TargetCell", at }); tick(m);
    if ((m.view().xp?.level ?? 0) >= 1) leveled = true;
    const moved = m.world.units.get(id), left = foeAt(); if (moved !== undefined && left !== null && inOrthogonalReach(moved.at, left, 3)) { shoot(id, left); break; }
    m.endTurn(); for (let i = 0; i < 12; i += 1) tick(m);
  }
  if (off) { assert.equal(foeAt(), null); assert.equal(m.outcome, null); m.endTurn(); assert.equal(m.outcome, null); return; }
  assert.equal(foeAt(), null); assert.equal(m.outcome, "win"); assert.equal(leveled, true); assert.ok(m.view().turns <= 30);
}
const d16 = (bag: Record<string, Obj>): boolean => {
  const slice = bag["catalogue/slice.json"], rows = isObj(slice) && Array.isArray(slice["behaviours"]) ? slice["behaviours"] : [];
  let seen = 0;
  for (const [path, doc] of Object.entries(bag)) {
    if (!path.startsWith("setups/")) continue;
    if (!isObj(doc) || !isObj(doc["answers"]) || typeof doc["behaviourId"] !== "string") return false;
    const hit = rows.find((row) => isObj(row) && row["id"] === doc["behaviourId"]); if (!isObj(hit) || !Array.isArray(hit["knobs"])) return false;
    const knobs = hit["knobs"].flatMap((knob) => isObj(knob) && typeof knob["id"] === "string" && Object.hasOwn(knob, "default") && !(typeof knob["no_default_reason"] === "string" && knob["no_default_reason"] !== "") ? [knob["id"]] : []);
    const answers = doc["answers"]; if (knobs.length === 0 || Object.keys(answers).length !== knobs.length || knobs.some((id) => !Object.hasOwn(answers, id))) return false;
    for (const id of knobs) { const row = answers[id]; if (!(isObj(row) && (JSON.stringify(row) === "{\"source\":\"default\"}" || (row["source"] === "user" && row["rev"] === 1 && Object.hasOwn(row, "value") && Object.keys(row).length === 3)))) return false; }
    seen += 1;
  }
  return seen >= 4;
};
test("tactics checkpoint: Empty to a win", async () => {
  const { stamped, next } = built(), plan = planSave(stamped, next, 1, NOW); if (!plan.ok) throw new Error(plan.error + " " + plan.message + " " + plan.path);
  const store = memoryStore(); assert.equal((await commitWrites(store, prefix(PID), asWrites(stamped))).ok, true);
  let docs: Parameters<typeof createMatch>[0];
  const got = await launchTest({ store, id: PID, stored: stamped, next, rev: 1, from: "project", now: NOW, start(ready) { docs = ready; } });
  assert.equal(got.ok, true); if (docs === undefined) throw new Error("start");
  fight(createMatch(docs, 0), false);
});
test("checkpoint win comes from the rule", () => {
  const { bag } = built(), off = wrote(setStageRule(bag, json("data/templates/setup.rule.json"), STAGE, "setup_01JWIN0000000000000000001A", "win-condition", "wipe_wins", false, BUNDLED));
  const load = readProject(off); if (!load.ok || load.project === null) throw new Error("load");
  fight(createMatch(playDocsOf(load.project), 0), true);
});
test("checkpoint project loads clean", () => {
  const { next, bag } = built(), parsed = parseProject(next); if (!parsed.ok) throw new Error(parsed.path + " " + parsed.message);
  const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
  const slice = bag["catalogue/slice.json"], ids = isObj(slice) && Array.isArray(slice["behaviours"]) ? slice["behaviours"].flatMap((row) => isObj(row) && typeof row["id"] === "string" ? [row["id"]] : []) : [];
  assert.equal(next["catalogue/slice.json"], sliceOf(BUNDLED, ids)); assert.equal(d16(bag), true);
  assert.deepEqual([...ids].sort(), ["line-shot", "terrain", "unit-roster", "win-condition", "xp-levels"].sort());
});
```

### `tests/editor/levels.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/levels.test.ts b/tests/editor/levels.test.ts
index f3b827e..b275303 100644
--- a/tests/editor/levels.test.ts
+++ b/tests/editor/levels.test.ts
@@ -30,7 +30,7 @@ test("turn on levels re-cuts the slice", () => {
   const answers = setup(got.bag), cut = got.bag["catalogue/slice.json"], rows = isObj(cut) && Array.isArray(cut["behaviours"]) ? cut["behaviours"] : [], hit = rows.find((item) => isObj(item) && item["id"] === "xp-levels");
   const knobs = isObj(hit) && Array.isArray(hit["knobs"]) ? hit["knobs"].flatMap((knob) => isObj(knob) && typeof knob["id"] === "string" && Object.hasOwn(knob, "default") ? [knob["id"]] : []) : [];
   assert.ok(knobs.length >= 3 && knobs.every((id) => JSON.stringify(answers[id]) === "{\"source\":\"default\"}") && Object.keys(answers).length === knobs.length);
-  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual([...load.report], []);
+  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
   assert.equal(curveOf(got.bag)?.n, 9); assert.equal(curveOf(got.bag)?.total, 112);
 });
 test("threshold edit stores the whole list", () => {
```

The whole file at `54d461ce` (68 lines, git blob `b275303def57733de1d59530382ec1dab31787e2`, sha256 `bade9b0ac478c4796545a51e8269e72c6455c12e5b4f45e0005a5f6f99fd3945`):

```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { curveOf, levelsOf, setLevels, setThreshold, turnOff, turnOn } from "../../src/editor/rules/levels.ts";
import { readProject } from "../../src/project/load/index.ts";
import { sliceOf } from "../../src/project/slice-of.ts";
import { WIRED } from "../../src/rules/behaviours/wired.ts";
import { BUNDLED } from "../../tools/maker/catalogue.ts";
import { levelsAct, levelsSheet } from "../../tools/maker/levels.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { playDocsOf } from "../../tools/play-stage/project.ts";
const root = fileURLToPath(new URL("../..", import.meta.url)), ID = "setup_01JXP00000000000000000001A";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const walk = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, go = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) go(path, next); else out[next] = readFileSync(path, "utf8"); } }; go(join(root, rel), ""); return out; };
const bagOf = (rel: string): Record<string, Obj> => { const parsed = parseProject(walk(rel)); if (!parsed.ok) throw new Error(parsed.message); const bag: Record<string, Obj> = {}; for (const [path, doc] of Object.entries(parsed.files)) if (isObj(doc)) bag[path] = doc; return bag; };
const skel = (): Obj => { const doc = JSON.parse(readFileSync(join(root, "data/templates/setup.rule.json"), "utf8")) as unknown; if (!isObj(doc)) throw new Error("skel"); return doc; };
const on = (files: Record<string, Obj>) => { const got = turnOn(files, skel(), ID, BUNDLED); if (got.mode !== "wrote") throw new Error(got.mode); return got; };
const played = (files: Record<string, Obj>) => { const load = readProject(files); if (!load.ok || load.project === null) throw new Error(load.report.map((row) => row.detail ?? row.code).join(" ")); return playDocsOf(load.project); };
const setup = (files: Record<string, Obj>): Obj => { const doc = files[`setups/${ID}.json`]; if (!isObj(doc) || !isObj(doc["answers"])) throw new Error("setup"); return doc["answers"]; };
const rules = (files: Record<string, Obj>): readonly unknown[] => { const rootDoc = files["project.json"]; if (!isObj(rootDoc) || !isObj(rootDoc["project"]) || !Array.isArray(rootDoc["project"]["rules"])) throw new Error("rules"); return rootDoc["project"]["rules"]; };
test("turn on levels re-cuts the slice", () => {
  const demo = bagOf("fixtures/demo.tileproj"), slice = demo["catalogue/slice.json"]; assert.equal(levelsOf(demo), null); assert.ok(isObj(slice));
  const used = (Array.isArray(slice["behaviours"]) ? slice["behaviours"] : []).flatMap((row) => isObj(row) && typeof row["id"] === "string" ? [row["id"]] : []);
  const got = on(demo); assert.equal(got.slice, sliceOf(BUNDLED, [...used, "xp-levels"])); assert.deepEqual(got.bag["catalogue/slice.json"], JSON.parse(got.slice));
  assert.equal(rules(got.bag).includes(ID), true);
  const answers = setup(got.bag), cut = got.bag["catalogue/slice.json"], rows = isObj(cut) && Array.isArray(cut["behaviours"]) ? cut["behaviours"] : [], hit = rows.find((item) => isObj(item) && item["id"] === "xp-levels");
  const knobs = isObj(hit) && Array.isArray(hit["knobs"]) ? hit["knobs"].flatMap((knob) => isObj(knob) && typeof knob["id"] === "string" && Object.hasOwn(knob, "default") ? [knob["id"]] : []) : [];
  assert.ok(knobs.length >= 3 && knobs.every((id) => JSON.stringify(answers[id]) === "{\"source\":\"default\"}") && Object.keys(answers).length === knobs.length);
  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
  assert.equal(curveOf(got.bag)?.n, 9); assert.equal(curveOf(got.bag)?.total, 112);
});
test("threshold edit stores the whole list", () => {
  const got = on(bagOf("fixtures/demo.tileproj")), changed = setThreshold(got.bag, 0, 2); assert.equal(changed.mode, "wrote"); if (changed.mode !== "wrote") return;
  assert.deepEqual(setup(changed.bag)["thresholds"], { source: "user", value: [2, 11, 13, 11, 13, 14, 11, 11, 11], rev: 1 });
  const back = setThreshold(changed.bag, 0, 17); assert.equal(back.mode, "wrote"); if (back.mode !== "wrote") return;
  assert.deepEqual(setup(back.bag)["thresholds"], { source: "default" });
});
test("list length follows levels", () => {
  const got = on(bagOf("fixtures/demo.tileproj")), three = setLevels(got.bag, 3); assert.equal(three.mode, "wrote"); if (three.mode !== "wrote") return;
  assert.deepEqual(setup(three.bag)["thresholds"], { source: "user", value: [17, 11, 13], rev: 1 }); assert.deepEqual(setup(three.bag)["levels"], { source: "user", value: 3, rev: 1 });
  const five = setLevels(three.bag, 5); assert.equal(five.mode, "wrote"); if (five.mode !== "wrote") return;
  assert.deepEqual(setup(five.bag)["thresholds"], { source: "user", value: [17, 11, 13, 11, 13], rev: 1 }); assert.deepEqual(setup(five.bag)["levels"], { source: "user", value: 5, rev: 1 });
  const low = setThreshold(five.bag, 0, 0); assert.equal(low.mode, "wrote"); if (low.mode !== "wrote") return;
  const high = setThreshold(low.bag, 1, 100); assert.equal(high.mode, "wrote"); if (high.mode !== "wrote") return;
  const value = setup(high.bag)["thresholds"]; assert.ok(isObj(value) && Array.isArray(value["value"])); if (!isObj(value) || !Array.isArray(value["value"])) return;
  assert.deepEqual([value["value"][0], value["value"][1]], [1, 99]);
});
test("turn off detaches and keeps the file", () => {
  const got = on(bagOf("fixtures/demo.tileproj")), off = turnOff(got.bag); assert.equal(off.mode, "wrote"); if (off.mode !== "wrote") return;
  assert.equal(rules(off.bag).includes(ID), false); assert.ok(isObj(off.bag[`setups/${ID}.json`])); assert.equal(levelsOf(off.bag), null);
  const again = turnOn(off.bag, skel(), "setup_01JXP00000000000000000002A", BUNDLED); assert.equal(again.mode, "wrote"); if (again.mode !== "wrote") return;
  assert.equal(rules(again.bag).includes(ID), true); assert.equal(again.bag["setups/setup_01JXP00000000000000000002A.json"], undefined);
});
test("wired level knobs change the adapter", async () => {
  assert.deepEqual(WIRED["xp-levels"], ["levels", "thresholds", "xp_move"]);
  const got = on(bagOf("fixtures/demo.tileproj")), changed = setThreshold(got.bag, 0, 2); assert.equal(changed.mode, "wrote"); if (changed.mode !== "wrote") return;
  assert.deepEqual(played(changed.bag).levels?.rules.thresholds, [2, 11, 13, 11, 13, 14, 11, 11, 11]);
  const doc = changed.bag[`setups/${ID}.json`]; if (!isObj(doc) || !isObj(doc["answers"])) return;
  doc["answers"] = { ...doc["answers"], xp_basic: { source: "user", value: 5, rev: 1 } };
  assert.deepEqual(played(changed.bag).levels?.rules.xp, { move: 1 });
  const text: Record<string, string> = {}; for (const [path, file] of Object.entries(changed.bag)) text[path] = JSON.stringify(file);
  await levelsAct("l:open", { files: text, rev: 0, readOnly: false, dirty: false }, { store: memoryStore(), id: "p", now: "2026-11-21T00:00:00.000Z", bytes: () => new Uint8Array(16) });
  const html = levelsSheet(text, false); assert.equal(html.includes("xp_basic") || html.includes("XP per basic") || html.includes("Where the XP bar"), false); assert.equal(html.includes("Number of levels"), true);
});
```

### `tests/editor/project-home.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/project-home.test.ts b/tests/editor/project-home.test.ts
index c0e70a4..90965d8 100644
--- a/tests/editor/project-home.test.ts
+++ b/tests/editor/project-home.test.ts
@@ -18,12 +18,12 @@ test("names, ids, templates, save, rename, duplicate, trash, stale, corrupt, gre
   assert.deepEqual([checkName("  "), checkName("  My game  "), checkName("x".repeat(41)), copyName("X", []), copyName("X", ["X copy"])], ["Give your game a name", null, "Use 40 characters or fewer", "X copy", "X copy 2"]);
   const idA = projectId(1_700_000_000_000, new Uint8Array(16).fill(1)), idB = projectId(1_700_000_000_000, new Uint8Array(16).fill(2));
   assert.match(idA, /^project_[0-9A-HJKMNP-TV-Z]{26}$/); assert.notEqual(idA, idB); assert.equal(asWrites(stampNew(walk(join(root, "data/templates/empty.tileproj")), "My game", idA, NOW)).at(-1)?.path, "project.json");
-  const demo = walk(join(root, "data/templates/demo.tileproj")), empty = walk(join(root, "data/templates/empty.tileproj"));
-  assert.deepEqual(demo, walk(join(root, "fixtures/demo.tileproj")));
-  for (const bag of [demo, empty, stampNew(demo, "Demo", idA, NOW), stampNew(empty, "Blank", idB, NOW)]) { assert.ok(Object.keys(bag).every((p) => DOC.test(p))); const parsed = parseProject(bag); assert.equal(parsed.ok, true); if (!parsed.ok) return; const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual([...load.report], []); }
+  const demo = Object.fromEntries(Object.entries(walk(join(root, "data/templates/demo.tileproj"))).filter(([p]) => !p.startsWith("assets/"))), empty = walk(join(root, "data/templates/empty.tileproj"));
+  assert.deepEqual(Object.keys(demo).sort(), Object.keys(walk(join(root, "fixtures/demo.tileproj"))).sort());
+  for (const bag of [demo, empty, stampNew(demo, "Demo", idA, NOW), stampNew(empty, "Blank", idB, NOW)]) { assert.ok(Object.keys(bag).every((p) => DOC.test(p))); const parsed = parseProject(bag); assert.equal(parsed.ok, true); if (!parsed.ok) return; const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual(load.report.filter((r) => r.code !== "tileSizeDefault"), []); }
   const made = stampNew(empty, "My game", idA, NOW), mem = memoryStore(); assert.equal((await commitWrites(mem, prefix(idA), asWrites(made))).ok, true);
   const back = parseProject(await readTree(mem, prefix(idA))), again = parseProject(made); assert.equal(back.ok && again.ok, true); if (!back.ok || !again.ok) return;
-  const loaded = readProject(back.files), direct = readProject(again.files); assert.equal(loaded.ok && direct.ok, true); assert.deepEqual(loaded.project, direct.project); assert.deepEqual([...loaded.report], []);
+  const loaded = readProject(back.files), direct = readProject(again.files); assert.equal(loaded.ok && direct.ok, true); assert.deepEqual(loaded.project, direct.project); assert.deepEqual(loaded.report.map((r) => r.code), ["tileSizeDefault"]);
   const named = renameTo(made, "Renamed"), plan = planSave(made, named, 1, NOW); assert.equal(plan.ok, true); if (!plan.ok) return;
   assert.deepEqual(plan.writes.map((w) => w.path), ["project.json"]); assert.equal(revOf(plan.writes[0]?.text ?? ""), 2);
   const before = new Map(mem.files); await commitWrites(mem, prefix(idA), plan.writes); for (const [path, text] of before) if (!path.endsWith("/project.json")) assert.equal(mem.files.get(path), text);
```

The whole file at `54d461ce` (46 lines, git blob `90965d88dcc8dec9c3673195d4a7c7d23aee0521`, sha256 `10536dd9b4d69d505aeed37977cd2bb62649fb4ac724259146ca86958bd9087d`):

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { checkName, copyName, duplicate, prefix, projectId, renameTo, restorePlan, rowBlocked, rowFrom, stampNew, type DocText } from "../../src/editor/project/home.ts";
import { asWrites, planSave } from "../../src/editor/project/save.ts";
import { readProject } from "../../src/project/load/index.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { gameMenu } from "../../tools/maker/game-menu.ts";
import { commitWrites, memoryStore, movePrefix, readTree } from "../../tools/maker/store.ts";
const root = fileURLToPath(new URL("../..", import.meta.url)), NOW = "2026-11-19T00:00:00.000Z";
const DOC = /^(?:project\.json|catalogue\/slice\.json|(?:maps\/map|stages\/stage|units\/unit|setups\/setup)_[0-9A-HJKMNP-TV-Z]{26}\.json)$/;
const walk = (dir: string, rel = ""): DocText => { const out: Record<string, string> = {}; for (const name of readdirSync(dir)) { const path = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(path).isDirectory()) Object.assign(out, walk(path, next)); else out[next] = readFileSync(path, "utf8"); } return out; };
const revOf = (text: string): number => { const doc = JSON.parse(text) as { rev?: number; project?: { rev?: number } }; return doc.project?.rev ?? doc.rev ?? -1; };
const proj = (files: DocText): { id: string; name: string; copiedFrom: { projectId: string; rev: number; at: string } | null } => (JSON.parse(files["project.json"] ?? "{}") as { project: { id: string; name: string; copiedFrom: { projectId: string; rev: number; at: string } | null } }).project;
test("names, ids, templates, save, rename, duplicate, trash, stale, corrupt, greyed Test", async () => {
  assert.deepEqual([checkName("  "), checkName("  My game  "), checkName("x".repeat(41)), copyName("X", []), copyName("X", ["X copy"])], ["Give your game a name", null, "Use 40 characters or fewer", "X copy", "X copy 2"]);
  const idA = projectId(1_700_000_000_000, new Uint8Array(16).fill(1)), idB = projectId(1_700_000_000_000, new Uint8Array(16).fill(2));
  assert.match(idA, /^project_[0-9A-HJKMNP-TV-Z]{26}$/); assert.notEqual(idA, idB); assert.equal(asWrites(stampNew(walk(join(root, "data/templates/empty.tileproj")), "My game", idA, NOW)).at(-1)?.path, "project.json");
  const demo = Object.fromEntries(Object.entries(walk(join(root, "data/templates/demo.tileproj"))).filter(([p]) => !p.startsWith("assets/"))), empty = walk(join(root, "data/templates/empty.tileproj"));
  assert.deepEqual(Object.keys(demo).sort(), Object.keys(walk(join(root, "fixtures/demo.tileproj"))).sort());
  for (const bag of [demo, empty, stampNew(demo, "Demo", idA, NOW), stampNew(empty, "Blank", idB, NOW)]) { assert.ok(Object.keys(bag).every((p) => DOC.test(p))); const parsed = parseProject(bag); assert.equal(parsed.ok, true); if (!parsed.ok) return; const load = readProject(parsed.files); assert.equal(load.ok, true); assert.deepEqual(load.report.filter((r) => r.code !== "tileSizeDefault"), []); }
  const made = stampNew(empty, "My game", idA, NOW), mem = memoryStore(); assert.equal((await commitWrites(mem, prefix(idA), asWrites(made))).ok, true);
  const back = parseProject(await readTree(mem, prefix(idA))), again = parseProject(made); assert.equal(back.ok && again.ok, true); if (!back.ok || !again.ok) return;
  const loaded = readProject(back.files), direct = readProject(again.files); assert.equal(loaded.ok && direct.ok, true); assert.deepEqual(loaded.project, direct.project); assert.deepEqual(loaded.report.map((r) => r.code), ["tileSizeDefault"]);
  const named = renameTo(made, "Renamed"), plan = planSave(made, named, 1, NOW); assert.equal(plan.ok, true); if (!plan.ok) return;
  assert.deepEqual(plan.writes.map((w) => w.path), ["project.json"]); assert.equal(revOf(plan.writes[0]?.text ?? ""), 2);
  const before = new Map(mem.files); await commitWrites(mem, prefix(idA), plan.writes); for (const [path, text] of before) if (!path.endsWith("/project.json")) assert.equal(mem.files.get(path), text);
  const mapPath = Object.keys(made).find((p) => p.startsWith("maps/")) ?? "", map = JSON.parse(made[mapPath] ?? "{}") as { rev: number };
  const both = planSave(made, { ...made, [mapPath]: JSON.stringify({ ...map, name: "Changed" }) }, 1, NOW); assert.equal(both.ok, true); if (!both.ok) return;
  assert.equal(both.writes.at(-1)?.path, "project.json"); assert.equal(revOf(both.writes.find((w) => w.path === mapPath)?.text ?? ""), map.rev + 1); assert.equal(revOf(both.writes.at(-1)?.text ?? ""), 2); assert.equal(both.writes.some((w) => w.path.startsWith("stages/")), false);
  const notes = { ...made, "notes/notes.json": "{\"note\":true}\n" }, copy = duplicate(notes, idB, NOW, ["My game"]);
  assert.equal(copy["notes/notes.json"], notes["notes/notes.json"]); assert.equal(copy[mapPath], made[mapPath]); assert.equal(proj(copy).id, idB); assert.equal(proj(copy).name, "My game copy"); assert.deepEqual(proj(copy).copiedFrom, { projectId: idA, rev: 1, at: NOW });
  assert.equal(proj(duplicate(notes, projectId(2, new Uint8Array(16).fill(3)), NOW, ["My game", "My game copy"])).name, "My game copy 2");
  const stale = planSave(made, named, 9, NOW); assert.equal(stale.ok, false); if (stale.ok) return; assert.equal(stale.error, "staleRev"); const snap = new Map(mem.files); assert.equal((await commitWrites(mem, prefix(idA), [])).ok, true); assert.deepEqual([...mem.files], [...snap]);
  mem.failOn(`${prefix(idA)}project.json.tmp`); const broken = await commitWrites(mem, prefix(idA), both.writes); assert.equal(broken.ok, false); if (broken.ok) return; assert.match(broken.message, /^Couldn't save /); assert.equal(broken.rows[0]?.code, "writeFailed");
  for (const [path, text] of snap) if (!path.endsWith(".tmp")) assert.equal(mem.files.get(path), text);
  const v7doc = JSON.parse(made["project.json"] ?? "{}") as { formatVersion: number }; v7doc.formatVersion = 7; const v7 = { ...made, "project.json": JSON.stringify(v7doc) }, parsedV7 = parseProject(v7); assert.equal(parsedV7.ok, true); if (!parsedV7.ok) return;
  const row = rowFrom(idA, parsedV7.files); assert.equal(row.readOnly, true); assert.equal(row.badge, "Newer version"); const refused = planSave(v7, v7, 1, NOW); assert.equal(refused.ok, false); if (refused.ok) return; assert.equal(refused.error, "readOnly"); assert.match(refused.message, /Open only/);
  const bad = parseProject({ ...made, [mapPath]: "{" }); assert.equal(bad.ok, false); if (bad.ok) return; assert.match(bad.message, new RegExp(`^Can't open: ${mapPath}`)); assert.match(rowBlocked(idA, bad.message).error ?? "", /^Can't open:/);
  const trash = memoryStore(); for (const w of asWrites(made)) await trash.write(`${prefix(idA)}${w.path}`, w.text); const kept = await readTree(trash, prefix(idA));
  await movePrefix(trash, prefix(idA), prefix(idA, true)); await movePrefix(trash, prefix(idA, true), prefix(idA)); assert.deepEqual(await readTree(trash, prefix(idA)), kept);
  await movePrefix(trash, prefix(idA), prefix(idA, true)); for (const w of asWrites(made)) await trash.write(`${prefix(idA)}${w.path}`, w.text); const restored = restorePlan(idA, true, kept, idB, NOW, ["My game"]); assert.notEqual(restored.id, idA); assert.equal(proj(restored.files).copiedFrom?.projectId, idA); assert.deepEqual(restorePlan(idA, false, kept, idB, NOW, []).files, kept);
  const html = gameMenu({ name: "My game", stages: 1, units: 0, effects: 0, budgets: "", build: "", dirty: true, readOnly: false, resume: false }); assert.match(html, /<button type="button" class="list-row" data-act="save"><svg class="ico"[^>]*>.*?<\/svg><span class="grow">Save<\/span><span class="meta">Unsaved<\/span>/); assert.equal(html.includes("btn primary"), false); assert.equal(html.includes("--soon"), false); assert.equal(/onclick|addEventListener/.test(html), false);
});
```

### `tests/editor/rules.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/rules.test.ts b/tests/editor/rules.test.ts
index f91fac8..fc47f7b 100644
--- a/tests/editor/rules.test.ts
+++ b/tests/editor/rules.test.ts
@@ -56,7 +56,7 @@ test("first rule edit re-cuts the slice", () => {
   assert.ok(isObj(setup) && isObj(setup["answers"])); if (!isObj(setup) || !isObj(setup["answers"])) return;
   assert.deepEqual(setup["answers"]["wipe_wins"], { source: "user", value: false, rev: 1 });
   for (const [key, row] of Object.entries(setup["answers"])) if (key !== "wipe_wins") assert.deepEqual(row, { source: "default" });
-  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual([...load.report], []);
+  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
 });
 test("win rule reaches Test", () => {
   const demo = bagOf("fixtures/demo.tileproj"), got = setStageRule(demo, skel(), STAGE, "setup_01RULE0000000000000000001A", "win-condition", "wipe_wins", false, BUNDLED);
@@ -83,7 +83,7 @@ test("wired win knob changes the adapter", () => {
   assert.equal(played(got.bag).docs.win?.wipe, false); assert.equal(played(got.bag).docs.win?.mutual, "last-actor-loses"); assert.equal(rulesHtml(got.bag, STAGE, false).includes("k:toggle:wipe_wins"), true); assert.equal(rulesHtml(got.bag, STAGE, false).includes("mutual_wipe"), false);
   const back = resetStageRule(got.bag, STAGE, "win-condition", "wipe_wins"); assert.equal(back.mode, "wrote"); if (back.mode !== "wrote") return; assert.equal(played(back.bag).docs.win?.wipe, true);
 });
-test("empty template plays", () => { const opened = openProject(bagOf("data/templates/empty.tileproj")); assert.notEqual(opened.docs, null); assert.equal(opened.error, ""); });
+test("empty template plays", () => { const opened = openProject(bagOf("data/templates/empty.tileproj")); assert.notEqual(opened.docs, null); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); });
 test("empty board asks for a unit", async () => {
   const id = "project_01JDEM00000000000000000001", store = memoryStore(), stored = walk("data/templates/empty.tileproj");
   for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
```

The whole file at `54d461ce` (102 lines, git blob `fc47f7bc50c6a164a452d2968038a6fe04e58ad6`, sha256 `5ea8344c34b3f127d2106c1d99275ab6d5f9558d866dff41b8c8f007574ad870`):

```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { resetStageRule, setStageRule, sourceOf } from "../../src/editor/rules/rules.ts";
import { readProject } from "../../src/project/load/index.ts";
import { sliceOf } from "../../src/project/slice-of.ts";
import { WIRED } from "../../src/rules/behaviours/wired.ts";
import { BUNDLED } from "../../tools/maker/catalogue.ts";
import { rulesHtml } from "../../tools/maker/rules-panel.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { launchTest } from "../../tools/maker/test-launch.ts";
import { diagramCells, diagramHtml, diagramOf } from "../../tools/maker/unit-diagram.ts";
import { createMatch } from "../../tools/play-stage/match.ts";
import { openProject, playDocsOf } from "../../tools/play-stage/project.ts";
const root = fileURLToPath(new URL("../..", import.meta.url)), STAGE = "stage_01JDAS00000000000000000001", NOW = "2026-11-21T00:00:00.000Z";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const walk = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, go = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) go(path, next); else out[next] = readFileSync(path, "utf8"); } }; go(join(root, rel), ""); return out; };
const bagOf = (rel: string): Record<string, Obj> => { const parsed = parseProject(walk(rel)); if (!parsed.ok) throw new Error(parsed.message); const bag: Record<string, Obj> = {}; for (const [path, doc] of Object.entries(parsed.files)) if (isObj(doc)) bag[path] = doc; return bag; };
const skel = (): Obj => { const doc = JSON.parse(readFileSync(join(root, "data/templates/setup.rule.json"), "utf8")) as unknown; if (!isObj(doc)) throw new Error("skel"); return doc; };
const played = (files: Record<string, Obj>) => { const load = readProject(files); if (!load.ok || load.project === null) throw new Error(load.report.map((row) => row.code).join(" ")); return { load, docs: playDocsOf(load.project) }; };
const land = (m: ReturnType<typeof createMatch>): void => { m.endTurn(); for (let i = 0; i < 40 && m.walk !== null; i += 1) { m.world.clock.advance(40); m.sync(); } };
function fell(m: ReturnType<typeof createMatch>): void {
  const me = m.world.units.all().find((u) => u.alive && u.side === m.sides.order[0]), rules = m.world.rules; if (me === undefined || rules == null) throw new Error("me");
  for (const foe of m.world.units.all().filter((u) => u.alive && u.side !== me.side && u.side !== "neutral")) {
    if (![{ c: me.at.c, r: me.at.r - 1 }, { c: me.at.c + 1, r: me.at.r }, { c: me.at.c - 1, r: me.at.r }, { c: me.at.c, r: me.at.r + 1 }].some((at) => m.world.units.moveTo(foe.id, at, "move").ok)) throw new Error("beside");
    for (let n = 0; n < 40 && (rules.state().units.find((u) => u.id === foe.id)?.hp ?? 0) > 0; n += 1) { const note = rules.act({ id: `h${n}`, kind: "ability", actor: me.id, target: { pipe: "unit", unitId: foe.id }, durationMs: null, turns: null, effects: [] }); if (note !== null) throw new Error(note.message); }
    if ((rules.state().units.find((u) => u.id === foe.id)?.hp ?? 1) !== 0) throw new Error("hp");
  }
}
test("stage rule overrides project rule", () => {
  const demo = bagOf("fixtures/demo.tileproj");
  assert.equal(sourceOf(demo, STAGE, "win-condition").source, "default"); assert.equal(played(demo).docs.win, undefined);
  const off = setStageRule(demo, skel(), STAGE, "setup_01RULE0000000000000000001A", "win-condition", "wipe_wins", false, BUNDLED);
  assert.equal(off.mode, "wrote"); if (off.mode !== "wrote") return;
  const stagePath = Object.keys(off.bag).find((path) => path.startsWith("stages/") && off.bag[path]?.["id"] === STAGE) ?? "", stage = off.bag[stagePath];
  assert.ok(isObj(stage) && Array.isArray(stage["rules"])); if (!isObj(stage) || !Array.isArray(stage["rules"])) return;
  const id = stage["rules"].at(-1), root = off.bag["project.json"]; assert.equal(typeof id, "string"); if (!isObj(root) || !isObj(root["project"]) || typeof id !== "string") return;
  const projectBag = { ...off.bag, [stagePath]: { ...stage, rules: stage["rules"].filter((item) => item !== id) }, "project.json": { ...root, project: { ...root["project"], rules: [...(Array.isArray(root["project"]["rules"]) ? root["project"]["rules"] : []), id] } } };
  assert.equal(sourceOf(projectBag, STAGE, "win-condition").source, "project"); assert.equal(played(projectBag).docs.win?.wipe, false);
  assert.equal(sourceOf(off.bag, STAGE, "win-condition").source, "stage"); assert.equal(played(off.bag).docs.win?.wipe, false);
  const on = setStageRule(projectBag, skel(), STAGE, "setup_01RULE0000000000000000001B", "win-condition", "wipe_wins", true, BUNDLED);
  assert.equal(on.mode, "wrote"); if (on.mode !== "wrote") return; assert.equal(sourceOf(on.bag, STAGE, "win-condition").source, "stage"); assert.equal(played(on.bag).docs.win?.wipe, true);
});
test("first rule edit re-cuts the slice", () => {
  const demo = bagOf("fixtures/demo.tileproj"), slice = demo["catalogue/slice.json"]; assert.ok(isObj(slice)); if (!isObj(slice)) return;
  const used = (Array.isArray(slice["behaviours"]) ? slice["behaviours"] : []).flatMap((row) => isObj(row) && typeof row["id"] === "string" ? [row["id"]] : []);
  const got = setStageRule(demo, skel(), STAGE, "setup_01RULE0000000000000000001A", "win-condition", "wipe_wins", false, BUNDLED);
  assert.equal(got.mode, "wrote"); if (got.mode !== "wrote") return; assert.equal(got.slice, sliceOf(BUNDLED, [...used, "win-condition"])); assert.deepEqual(got.bag["catalogue/slice.json"], JSON.parse(got.slice));
  const setup = got.bag["setups/setup_01RULE0000000000000000001A.json"], stage = got.bag[Object.keys(got.bag).find((path) => path.startsWith("stages/") && got.bag[path]?.["id"] === STAGE) ?? ""];
  assert.equal(isObj(stage) && Array.isArray(stage["rules"]) && stage["rules"].at(-1), "setup_01RULE0000000000000000001A");
  assert.ok(isObj(setup) && isObj(setup["answers"])); if (!isObj(setup) || !isObj(setup["answers"])) return;
  assert.deepEqual(setup["answers"]["wipe_wins"], { source: "user", value: false, rev: 1 });
  for (const [key, row] of Object.entries(setup["answers"])) if (key !== "wipe_wins") assert.deepEqual(row, { source: "default" });
  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual(load.report.map((r) => r.code), ["tileSizeDefault"]);
});
test("win rule reaches Test", () => {
  const demo = bagOf("fixtures/demo.tileproj"), got = setStageRule(demo, skel(), STAGE, "setup_01RULE0000000000000000001A", "win-condition", "wipe_wins", false, BUNDLED);
  assert.equal(got.mode, "wrote"); if (got.mode !== "wrote") return; const off = played(got.bag); assert.equal(off.docs.win?.wipe, false);
  const quiet = createMatch(off.docs, 20); fell(quiet); land(quiet); assert.equal(quiet.outcome, null);
  const live = createMatch(played(demo).docs, 20); fell(live); land(live); assert.equal(live.outcome, "win");
});
test("win rule needs P = B", () => {
  const older = bagOf("fixtures/demo.tileproj"), root = older["project.json"]; assert.ok(isObj(root) && isObj(root["project"])); if (!isObj(root) || !isObj(root["project"])) return;
  root["project"] = { ...root["project"], catalogueRev: BUNDLED.catalogue_rev - 1 };
  const offer = rulesHtml(older, STAGE, false); assert.equal(offer.includes("New abilities are available. Update this project to use them?"), true); assert.equal(offer.includes("k:toggle"), false); assert.equal(offer.includes("r:update"), true);
  const before = JSON.stringify(older); assert.equal(setStageRule(older, skel(), STAGE, "setup_01RULE0000000000000000001A", "win-condition", "wipe_wins", false, BUNDLED).mode, "older"); assert.equal(JSON.stringify(older), before);
  const newer = bagOf("fixtures/demo.tileproj"), next = newer["project.json"]; if (!isObj(next) || !isObj(next["project"])) return;
  next["project"] = { ...next["project"], catalogueRev: BUNDLED.catalogue_rev + 1 };
  const note = rulesHtml(newer, STAGE, false); assert.equal(note.includes("This project was made with a newer TileEngine. Update the app to add abilities."), true); assert.equal(note.includes("k:toggle") || note.includes("r:reset"), false);
  assert.equal(setStageRule(newer, skel(), STAGE, "setup_01RULE0000000000000000001A", "win-condition", "wipe_wins", false, BUNDLED).mode, "newer");
});
test("wired win knob changes the adapter", () => {
  assert.deepEqual(WIRED["win-condition"], ["wipe_wins"]);
  const demo = bagOf("fixtures/demo.tileproj"), got = setStageRule(demo, skel(), STAGE, "setup_01RULE0000000000000000001A", "win-condition", "wipe_wins", false, BUNDLED);
  assert.equal(got.mode, "wrote"); if (got.mode !== "wrote") return;
  const setup = got.bag["setups/setup_01RULE0000000000000000001A.json"]; assert.ok(isObj(setup) && isObj(setup["answers"])); if (!isObj(setup) || !isObj(setup["answers"])) return;
  setup["answers"] = { ...setup["answers"], mutual_wipe: { source: "user", value: "last-actor-loses", rev: 1 } };
  assert.equal(played(got.bag).docs.win?.wipe, false); assert.equal(played(got.bag).docs.win?.mutual, "last-actor-loses"); assert.equal(rulesHtml(got.bag, STAGE, false).includes("k:toggle:wipe_wins"), true); assert.equal(rulesHtml(got.bag, STAGE, false).includes("mutual_wipe"), false);
  const back = resetStageRule(got.bag, STAGE, "win-condition", "wipe_wins"); assert.equal(back.mode, "wrote"); if (back.mode !== "wrote") return; assert.equal(played(back.bag).docs.win?.wipe, true);
});
test("empty template plays", () => { const opened = openProject(bagOf("data/templates/empty.tileproj")); assert.notEqual(opened.docs, null); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); });
test("empty board asks for a unit", async () => {
  const id = "project_01JDEM00000000000000000001", store = memoryStore(), stored = walk("data/templates/empty.tileproj");
  for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
  let started = false; const got = await launchTest({ store, id, stored, next: stored, rev: storedRev(bagOf("data/templates/empty.tileproj")), from: "project", now: NOW, start() { started = true; } });
  assert.equal(started, false); assert.equal(got.ok, false); if (got.ok) return; assert.equal(got.lines[0], "Place a unit on this stage to test it.");
});
test("old empty project gets the plain sentence", () => {
  const parsed = parseProject(walk("data/templates/empty.tileproj")); assert.equal(parsed.ok, true); if (!parsed.ok) return;
  const files = Object.fromEntries(Object.entries(parsed.files).filter(([path]) => !path.startsWith("setups/")));
  const rootDoc = files["project.json"]; if (!isObj(rootDoc) || !isObj(rootDoc["project"])) throw new Error("project");
  rootDoc["project"] = { ...rootDoc["project"], catalogueRev: 1, rules: [] };
  files["catalogue/slice.json"] = { kind: "catalogue-slice", formatVersion: 1, schema_version: 1, catalogue_rev: 1, gates: {}, behaviours: [] };
  const html = diagramHtml(diagramOf(files, "unit_missing", "line-shot", null));
  assert.equal(html.includes("This project has no unit roster yet, so it can&#39;t be played"), true); assert.equal(html.includes("play: army"), false);
  assert.throws(() => diagramCells(files, "unit_missing", "line-shot", null), (err: unknown) => err instanceof Error && err.message === "play: army");
});
```

### `tests/editor/stage-editor.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/stage-editor.test.ts b/tests/editor/stage-editor.test.ts
index 9c56fd5..2193ffd 100644
--- a/tests/editor/stage-editor.test.ts
+++ b/tests/editor/stage-editor.test.ts
@@ -39,7 +39,7 @@ test("stage editor paints, clears, lists rows, undoes and keeps a failed save",
   for (const [path, body] of Object.entries(text)) await store.write(`${prefix(id)}${path}`, body);
   assert.equal((await commitWrites(store, prefix(id), plan.writes)).ok, true);
   const back = parseProject(await readTree(store, prefix(id))); assert.equal(back.ok, true); if (!back.ok) return;
-  const load = readProject(back.files); assert.equal(load.ok && load.report.length === 0 && load.project !== null, true); if (load.project === null) return;
+  const load = readProject(back.files); assert.equal(load.ok && load.report.every((r) => r.code === "tileSizeDefault") && load.project !== null, true); if (load.project === null) return;
   const played = playDocsOf(load.project), playedMap = played.map as Obj; assert.deepEqual(logic(playedMap)["terrain"], logic(painted)["terrain"]);
   const slice = parsed.files["catalogue/slice.json"] as Obj, rows = sheetRows(slice, false);
   assert.deepEqual(rows.map((row) => row.label), ["Floor", "Water", "Wall block"]); assert.deepEqual(rows.map((row) => row.id), ["floor", "water", "wall-block"]);
```

The whole file at `54d461ce` (58 lines, git blob `2193ffdf01ceafadcc408cd332d2cf0ead19226a`, sha256 `d878c74ff32601732ab4150e37f74142255b91a04c3264856b265ededc4da524`):

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { planSave } from "../../src/editor/project/save.ts";
import { clearGround, paintCells } from "../../src/editor/stage/paint.ts";
import { sheetRows } from "../../src/editor/stage/sheet.ts";
import { canUndo, pop, push } from "../../src/editor/stage/undo.ts";
import { readProject } from "../../src/project/load/index.ts";
import { memoryStore, commitWrites, readTree } from "../../tools/maker/store.ts";
import { bindStage, stageClick, stageScreen, type Host } from "../../tools/maker/stage.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { playDocsOf } from "../../tools/play-stage/project.ts";
const root = fileURLToPath(new URL("../..", import.meta.url)), MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stage_01JDAS00000000000000000001";
const NOW = "2026-11-19T00:00:00.000Z";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const logic = (map: Obj): Obj => (isObj(map["logic"]) ? map["logic"] : {});
const readDir = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, walk = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) walk(path, next); else out[next] = readFileSync(path, "utf8"); } }; walk(join(root, rel), ""); return out; };
test("stage editor paints, clears, lists rows, undoes and keeps a failed save", async () => {
  const text = readDir("fixtures/demo.tileproj"), parsed = parseProject(text); assert.equal(parsed.ok, true); if (!parsed.ok) return;
  const map = structuredClone(parsed.files[MAP]) as Obj; map["history"] = { cap: 200, baseSeq: 0, ops: [{ seq: 1 }] };
  const before = structuredClone(map), water = paintCells(map, [{ c: 0, r: 0 }, { c: 4, r: 1 }], "water");
  assert.deepEqual(map, before); assert.equal(logic(water)["terrain"] instanceof Array && (logic(water)["terrain"] as number[])[0], 1);
  assert.equal((logic(water)["terrain"] as number[])[1 * 6 + 4], 1); assert.deepEqual(logic(water)["palette"], logic(before)["palette"]);
  const rest = (doc: Obj): Obj => { const copy = structuredClone(doc) as Obj, box = logic(copy); delete box["terrain"]; return copy; };
  assert.deepEqual(rest(water), rest(before));
  const added = paintCells(before, [{ c: 0, r: 0 }], "path"); assert.equal((logic(added)["palette"] as Obj)["3"], "path"); assert.equal((logic(added)["terrain"] as number[])[0], 3);
  const hole = structuredClone(before) as Obj; delete (logic(hole)["palette"] as Obj)["1"];
  const reused = paintCells(hole, [{ c: 0, r: 0 }], "water"); assert.equal((logic(reused)["palette"] as Obj)["1"], "water"); assert.equal((logic(reused)["palette"] as Obj)["0"], "floor");
  const bare = structuredClone(before) as Obj; logic(bare)["palette"] = { "2": "wall-block" }; logic(bare)["terrain"] = Array(54).fill(2);
  const cleared = clearGround(bare); assert.equal((logic(cleared)["palette"] as Obj)["0"], "floor"); assert.equal((logic(cleared)["palette"] as Obj)["2"], "wall-block");
  assert.equal((logic(cleared)["terrain"] as number[]).every((n) => n === 0), true);
  const painted = paintCells(structuredClone(parsed.files[MAP]) as Obj, [{ c: 0, r: 0 }], "water");
  const next = { ...text, [MAP]: JSON.stringify(painted) }, plan = planSave(text, next, storedRev(parsed.files), NOW); assert.equal(plan.ok, true); if (!plan.ok) return;
  const id = "project_01JDAP00000000000000000001", store = memoryStore();
  for (const [path, body] of Object.entries(text)) await store.write(`${prefix(id)}${path}`, body);
  assert.equal((await commitWrites(store, prefix(id), plan.writes)).ok, true);
  const back = parseProject(await readTree(store, prefix(id))); assert.equal(back.ok, true); if (!back.ok) return;
  const load = readProject(back.files); assert.equal(load.ok && load.report.every((r) => r.code === "tileSizeDefault") && load.project !== null, true); if (load.project === null) return;
  const played = playDocsOf(load.project), playedMap = played.map as Obj; assert.deepEqual(logic(playedMap)["terrain"], logic(painted)["terrain"]);
  const slice = parsed.files["catalogue/slice.json"] as Obj, rows = sheetRows(slice, false);
  assert.deepEqual(rows.map((row) => row.label), ["Floor", "Water", "Wall block"]); assert.deepEqual(rows.map((row) => row.id), ["floor", "water", "wall-block"]);
  assert.equal(rows.some((row) => row.id === "path" || row.id === "dirt" || row.id === "lava" || row.label === "Lava"), false);
  assert.deepEqual(sheetRows(slice, true).map((row) => row.id), ["floor"]);
  const slim = { behaviours: [{ id: "terrain", knobs: [{ id: "tile_types", default: [{ id: "floor", label: "Floor", open: true }, { id: "water", label: "Water", open: false }] }] }] };
  assert.deepEqual(sheetRows(slim, false).map((row) => row.id), ["floor", "water"]);
  const stack = push(push([], "older"), "newer"); const first = pop(stack); assert.equal(first?.snap, "newer"); assert.equal(pop(first?.rest ?? [])?.snap, "older"); assert.equal(canUndo([]), false); assert.equal(pop([]), null);
  bindStage(STAGE, id); const io = { store: memoryStore(), id, now: NOW }; for (const [path, body] of Object.entries(text)) await io.store.write(`${prefix(id)}${path}`, body);
  const host: Host = { files: text, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false };
  const open = await stageClick("s:cell:0,0", STAGE, host, io), pick = await stageClick("s:type:water", STAGE, open, io);
  io.store.failOn(`${prefix(id)}${MAP}.tmp`); const failed = await stageClick("s:done", STAGE, pick, io);
  assert.equal(failed.dirty, true); assert.match(failed.banner ?? "", /Couldn't save/); assert.equal(io.store.files.get(`${prefix(id)}${MAP}`), text[MAP]); assert.equal(io.store.files.get(`${prefix(id)}project.json`), text["project.json"]);
  const html = stageScreen(STAGE, failed); assert.match(html, /data-error="writeFailed"/); assert.match(html, /data-tile="water"/); assert.match(html, /class="dot"/); assert.match(html, />Undo</);
  bindStage(STAGE, "other"); assert.doesNotMatch(stageScreen(STAGE, host), /undo-chip/);
});
```

### `tests/editor/stage-place.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/stage-place.test.ts b/tests/editor/stage-place.test.ts
index e78ccce..51872f8 100644
--- a/tests/editor/stage-place.test.ts
+++ b/tests/editor/stage-place.test.ts
@@ -64,7 +64,7 @@ test("place rows, moves, talk and start new", async () => {
   const talking = await stageClick("s:talk-open", STAGE, ask, io); assert.equal([...stageLine(`${"x".repeat(limit)}yy`, limit)].length, limit); stageLine("Smoke hello", limit);
   const saved = await stageClick("s:talk-save", STAGE, talking, io); assert.equal(saved.banner, null);
   const back = parseProject(saved.files); assert.equal(back.ok, true); if (!back.ok) return;
-  const load = readProject(back.files); assert.equal(load.ok && load.report.length === 0 && load.project !== null, true); if (load.project === null) return;
+  const load = readProject(back.files); assert.equal(load.ok && load.report.every((r) => r.code === "tileSizeDefault") && load.project !== null, true); if (load.project === null) return;
   assert.equal(playDocsOf(load.project).talk[`talk-${CLERIC}`], "Smoke hello");
   const setupId = `setup_${ulid(Date.parse(NOW), new Uint8Array(16).fill(1))}`, setup = back.files[`setups/${setupId}.json`]; assert.ok(isObj(setup)); if (!isObj(setup)) return; assert.equal(readSetup(setup).ok, true);
   const cleared = await stageClick("s:stand", STAGE, await stageClick("s:ask", STAGE, await stageClick("s:cell:2,8", STAGE, saved, io), io), io);
```

The whole file at `54d461ce` (73 lines, git blob `51872f8d9ad5b815c7317d52208fb10603f7fb43`, sha256 `dd98aad85225663de54f5750bc47984a9c4bc3c558166898448c0738cf3cbb3e`):

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev, ulid } from "../../src/editor/project/home.ts";
import { startNew } from "../../src/editor/stage/paint.ts";
import { addEnemy, addNeutral, addSpawn, attachTalk, hasEnemies, hasPlayer, infoText, moveEntry, placeRows, refuse, removeEntry, standHere } from "../../src/editor/stage/place.ts";
import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
import { readProject } from "../../src/project/load/index.ts";
import { readSetup } from "../../src/project/read/setups.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, rememberTalk, stageClick, stageLine, stageScreen, type Host } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { playDocsOf } from "../../tools/play-stage/project.ts";
const root = fileURLToPath(new URL("../..", import.meta.url)), STAGE = "stage_01JDAS00000000000000000001", MAP = "stages/stage_01JDAS00000000000000000001.json", NOW = "2026-11-19T00:00:00.000Z", CLERIC = "unit_01JDAN00000000000000000003";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): Obj[] => (Array.isArray(v) ? v.filter(isObj) : []);
const readDir = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, walk = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) walk(path, next); else out[next] = readFileSync(path, "utf8"); } }; walk(join(root, rel), ""); return out; };
const rest = (doc: Obj, key: string): Obj => Object.fromEntries(Object.entries(doc).filter(([k]) => k !== key));
const skeleton = (): Obj => { const parsed = parseProject({ "setups/setup.talk.json": readFileSync(join(root, "data/templates/setup.talk.json"), "utf8") }); if (!parsed.ok) throw new Error(parsed.message); const doc = parsed.files["setups/setup.talk.json"]; if (!isObj(doc)) throw new Error("skeleton"); return doc; };
test("talk skeleton loads", () => { assert.equal(readSetup(skeleton()).ok, true); });
test("talk limit: slice matches format", () => {
  const said = readFileSync(join(root, "docs/maker/data/project-format.md"), "utf8").match(/`line` \(text, max (\d+) code points\)/);
  const slice = JSON.parse(readFileSync(join(root, "fixtures/demo.tileproj/catalogue/slice.json"), "utf8")) as Obj;
  let max: number | null = null;
  for (const b of list(slice["behaviours"])) if (b["id"] === "talk") for (const knob of list(b["knobs"])) if (knob["id"] === "line" && typeof knob["max_len"] === "number") max = knob["max_len"];
  assert.equal(max, said === null ? null : Number(said[1])); assert.equal(talkLimit(slice), max);
});
test("place rows, moves, talk and start new", async () => {
  const stage: Obj = { history: { cap: 1, ops: [] }, name: "A", playerSpawns: [], neutrals: [], enemyPool: { mode: "fixed", entries: [] } };
  const spawned = addSpawn(stage, { c: 1, r: 2 }); assert.deepEqual(spawned["playerSpawns"], [{ c: 1, r: 2 }]); assert.deepEqual(rest(spawned, "playerSpawns"), rest(stage, "playerSpawns"));
  const npc = addNeutral(stage, "unit_a", { c: 2, r: 2 }); assert.deepEqual(npc["neutrals"], [{ unitId: "unit_a", at: { c: 2, r: 2 } }]); assert.deepEqual(rest(npc, "neutrals"), rest(stage, "neutrals"));
  const foe = addEnemy(stage, "unit_b", { c: 3, r: 2 }); assert.ok(foe !== null); if (foe === null) return;
  assert.deepEqual((foe["enemyPool"] as Obj)["entries"], [{ unitId: "unit_b", at: { c: 3, r: 2 } }]); assert.deepEqual(rest(foe, "enemyPool"), rest(stage, "enemyPool"));
  assert.equal(addEnemy({ enemyPool: { mode: "wave", entries: [] } }, "unit_b", { c: 0, r: 0 }), null);
  assert.deepEqual(placeRows(stage).map((row) => row.label), ["Your team start", "NPC", "Enemy"]); assert.equal(placeRows({ enemyPool: { mode: "wave" } }).some((row) => row.id === "enemy"), false);
  assert.equal(refuse("closed", "Water"), "Water blocks units"); assert.equal(refuse("occupied", "Floor"), "A unit stands here"); assert.equal(refuse(null, "Floor"), null);
  const moved = moveEntry(npc, { list: "npc", index: 0 }, { c: 4, r: 1 }); assert.deepEqual(list(moved["neutrals"])[0]?.["at"], { c: 4, r: 1 }); assert.deepEqual(rest(moved, "neutrals"), rest(npc, "neutrals"));
  const dropped = removeEntry(npc, { list: "npc", index: 0 }); assert.deepEqual(dropped["neutrals"], []); assert.deepEqual(rest(dropped, "neutrals"), rest(npc, "neutrals"));
  const fresh = startNew({ cols: 1, logic: { terrain: [1], palette: {} } }, foe); assert.deepEqual(fresh.stage["playerSpawns"], stage["playerSpawns"]); assert.deepEqual(fresh.stage["neutrals"], []); assert.deepEqual((fresh.stage["enemyPool"] as Obj)["entries"], []); assert.equal(hasEnemies(fresh.stage), false);
  const linked = attachTalk(npc, 0, "setup_x"), stood = standHere(linked, 0); assert.deepEqual(list(linked["neutrals"])[0]?.["setupIds"], ["setup_x"]); assert.equal(Object.hasOwn(list(stood["neutrals"])[0] ?? {}, "setupIds"), false);
  assert.equal(hasPlayer({ playerSpawns: [], neutrals: [] }, 0), false);
  assert.deepEqual(infoText({ playerSpawns: [], neutrals: [], enemyPool: { mode: "fixed", entries: [] } }, 0), ["No enemies: free roam.", "No player side: Test never reaches an outcome."]);
  const knobs = talkKnobs({ behaviours: [{ id: "talk", knobs: [{ id: "line", default: "Hi" }, { id: "effect", default: "none" }, { id: "skip", no_default_reason: "later" }] }] });
  assert.deepEqual([...knobs], [{ id: "line", use: "user" }, { id: "effect", use: "default" }]);
  const made = fillTalk(skeleton(), "setup_01JDAT00000000000000000099", "Cleric", 29, "Hello", knobs), answers = made["answers"];
  assert.ok(isObj(answers)); if (!isObj(answers)) return; assert.deepEqual(answers["line"], { source: "user", value: "Hello" }); assert.deepEqual(answers["effect"], { source: "default" }); assert.equal(Object.hasOwn(answers, "value") || Object.hasOwn(answers, "skip"), false);
  const docRe = /\bformatVersion\b|["']?\bkind["']?\s*:/;
  const srcFiles = ["src/editor/stage/talk.ts", "src/editor/stage/place.ts", "src/editor/stage/paint.ts", "tools/maker/stage.ts", "tools/maker/stage-sheets.ts"];
  const hits = srcFiles.flatMap((rel) => readFileSync(join(root, rel), "utf8").split("\n").flatMap((line, i) => (docRe.test(line) ? [`${rel}:${i + 1}: ${line.trim()}`] : [])));
  assert.deepEqual(hits, []);
  const text = readDir("fixtures/demo.tileproj"), parsed = parseProject(text); assert.equal(parsed.ok, true); if (!parsed.ok) return;
  const bare = structuredClone(parsed.files[MAP]) as Obj; bare["playerSpawns"] = []; bare["neutrals"] = []; bare["enemyPool"] = { mode: "fixed", entries: [] };
  bindStage(STAGE, "none"); const quiet = stageScreen(STAGE, { files: { ...text, [MAP]: JSON.stringify(bare) }, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false });
  assert.match(quiet, /No player side: Test never reaches an outcome\./); assert.match(quiet, /No enemies: free roam\./);
  rememberTalk(skeleton()); const id = "project_01JDAP00000000000000000001", io = { store: memoryStore(), id, now: NOW, bytes: () => new Uint8Array(16).fill(1) };
  for (const [path, body] of Object.entries(text)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id); const host: Host = { files: text, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false };
  const open = await stageClick("s:cell:2,8", STAGE, host, io); assert.match(stageScreen(STAGE, open), /Your team start/); assert.match(stageScreen(STAGE, open), />Floor</);
  const ask = await stageClick("s:unit:" + CLERIC, STAGE, await stageClick("s:place:npc", STAGE, open, io), io); assert.match(stageScreen(STAGE, ask), /Just stand here/); assert.equal(stageScreen(STAGE, ask).includes("Hostile"), false);
  const limit = talkLimit(parsed.files["catalogue/slice.json"] as Obj); assert.ok(limit !== null); if (limit === null) return;
  const talking = await stageClick("s:talk-open", STAGE, ask, io); assert.equal([...stageLine(`${"x".repeat(limit)}yy`, limit)].length, limit); stageLine("Smoke hello", limit);
  const saved = await stageClick("s:talk-save", STAGE, talking, io); assert.equal(saved.banner, null);
  const back = parseProject(saved.files); assert.equal(back.ok, true); if (!back.ok) return;
  const load = readProject(back.files); assert.equal(load.ok && load.report.every((r) => r.code === "tileSizeDefault") && load.project !== null, true); if (load.project === null) return;
  assert.equal(playDocsOf(load.project).talk[`talk-${CLERIC}`], "Smoke hello");
  const setupId = `setup_${ulid(Date.parse(NOW), new Uint8Array(16).fill(1))}`, setup = back.files[`setups/${setupId}.json`]; assert.ok(isObj(setup)); if (!isObj(setup)) return; assert.equal(readSetup(setup).ok, true);
  const cleared = await stageClick("s:stand", STAGE, await stageClick("s:ask", STAGE, await stageClick("s:cell:2,8", STAGE, saved, io), io), io);
  const after = parseProject(cleared.files); assert.equal(after.ok, true); if (!after.ok) return; assert.ok(after.files[`setups/${setupId}.json`] !== undefined);
  const stageDoc = after.files[MAP]; assert.ok(isObj(stageDoc)); if (!isObj(stageDoc)) return; assert.equal(list(stageDoc["neutrals"]).some((entry) => entry["unitId"] === CLERIC && Object.hasOwn(entry, "setupIds")), false);
});
```

### `tests/editor/stage-rooms.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/stage-rooms.test.ts b/tests/editor/stage-rooms.test.ts
index 359dffc..389524e 100644
--- a/tests/editor/stage-rooms.test.ts
+++ b/tests/editor/stage-rooms.test.ts
@@ -24,7 +24,7 @@ test("stages and maps", () => {
   const empty = bagOf("data/templates/empty.tileproj"), skelS = docsIn(empty, "stages")[0], skelM = docsIn(empty, "maps")[0];
   if (skelS === undefined || skelM === undefined) throw new Error("skeleton");
   const added = addStage(empty, skelS.doc, skelM.doc, "stage_NEW", "map_NEW", "Stage 2", "Stage 2 map"), made = readProject(added);
-  assert.equal(made.ok && made.report.length === 0, true);
+  assert.equal(made.ok && made.report.every((r) => r.code === "tileSizeDefault"), true);
   assert.deepEqual(proj(added)["stages"], ["stage_01JDEM00000000000000000003", "stage_NEW"]);
   const born = added["stages/stage_NEW.json"], bornMap = added["maps/map_NEW.json"];
   assert.ok(isObj(born) && isObj(bornMap)); if (!isObj(born) || !isObj(bornMap)) return;
```

The whole file at `54d461ce` (88 lines, git blob `389524edb7a34c0e0694b95cf008a84c1902dff9`, sha256 `9d5ac67976793659800ffd339469349cae1489ef89dfd9010c7dac7e548c344a`):

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { addStage, deleteMap, deleteStage, docsIn, refsTo, renameDoc } from "../../src/editor/stage/rooms.ts";
import { resizeMap, type Drop } from "../../src/editor/stage/resize.ts";
import { readProject } from "../../src/project/load/index.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { say } from "../../tools/maker/rooms.ts";
import { playDocsOf } from "../../tools/play-stage/project.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): Obj[] => (Array.isArray(v) ? v.filter(isObj) : []);
const readDir = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, walk = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) walk(path, next); else out[next] = readFileSync(path, "utf8"); } }; walk(join(root, rel), ""); return out; };
const bagOf = (rel: string): Record<string, Obj> => { const parsed = parseProject(readDir(rel)); if (!parsed.ok) throw new Error(parsed.message); const bag: Record<string, Obj> = {}; for (const [path, doc] of Object.entries(parsed.files)) if (isObj(doc)) bag[path] = doc; return bag; };
const rest = (doc: Obj, key: string): Obj => Object.fromEntries(Object.entries(doc).filter(([k]) => k !== key));
const proj = (files: Record<string, Obj>): Obj => { const rootDoc = files["project.json"]; if (!isObj(rootDoc) || !isObj(rootDoc["project"])) throw new Error("project"); return rootDoc["project"]; };
test("stages and maps", () => {
  const docRe = /\bformatVersion\b|["']?\bkind["']?\s*:/;
  const hits = ["src/editor/stage/rooms.ts", "src/editor/stage/resize.ts", "tools/maker/rooms.ts"].flatMap((rel) => readFileSync(join(root, rel), "utf8").split("\n").flatMap((line, i) => (docRe.test(line) ? [`${rel}:${i + 1}`] : [])));
  assert.deepEqual(hits, []);
  const empty = bagOf("data/templates/empty.tileproj"), skelS = docsIn(empty, "stages")[0], skelM = docsIn(empty, "maps")[0];
  if (skelS === undefined || skelM === undefined) throw new Error("skeleton");
  const added = addStage(empty, skelS.doc, skelM.doc, "stage_NEW", "map_NEW", "Stage 2", "Stage 2 map"), made = readProject(added);
  assert.equal(made.ok && made.report.every((r) => r.code === "tileSizeDefault"), true);
  assert.deepEqual(proj(added)["stages"], ["stage_01JDEM00000000000000000003", "stage_NEW"]);
  const born = added["stages/stage_NEW.json"], bornMap = added["maps/map_NEW.json"];
  assert.ok(isObj(born) && isObj(bornMap)); if (!isObj(born) || !isObj(bornMap)) return;
  assert.equal(born["id"] === "stage_NEW" && born["name"] === "Stage 2" && born["mapRef"] === "map_NEW" && bornMap["id"] === "map_NEW" && bornMap["name"] === "Stage 2 map", true);
  const shared = addStage(empty, skelS.doc, null, "stage_OLD", String(skelM.doc["id"]), "Stage 2", "Stage 2 map"), sharedStage = shared["stages/stage_OLD.json"];
  assert.equal(shared["maps/map_NEW.json"], undefined); assert.ok(isObj(sharedStage) && sharedStage["mapRef"] === skelM.doc["id"]);
  const before = structuredClone(empty[skelS.path]); assert.ok(isObj(before)); if (!isObj(before)) return;
  const renamed = renameDoc(empty, skelS.path, "Upstairs")[skelS.path]; assert.ok(isObj(renamed)); if (!isObj(renamed)) return;
  assert.equal(renamed["name"], "Upstairs"); assert.deepEqual(rest(renamed, "name"), rest(before, "name")); assert.equal(renamed["id"], before["id"]); assert.equal(Object.keys(renamed).join(), Object.keys(before).join());
  const demo = bagOf("fixtures/demo.tileproj"), stage = docsIn(demo, "stages")[0], mapHit = docsIn(demo, "maps")[0];
  if (stage === undefined || mapHit === undefined || !isObj(mapHit.doc["logic"])) throw new Error("demo");
  const mapId = String(mapHit.doc["id"]); assert.deepEqual([...refsTo(demo, mapId)], ["Demo stage"]);
  const refusedMap = deleteMap(demo, mapId); assert.equal(refusedMap.ok, false); if (refusedMap.ok) return; assert.deepEqual([...refusedMap.usedBy], ["Demo stage"]);
  const refused = deleteStage(demo, String(stage.doc["id"])); assert.deepEqual(refused, { ok: false, reason: "A game needs at least one stage" });
  const seeded = addStage(demo, skelS.doc, skelM.doc, "stage_NEW", "map_NEW", "Stage 2", "Stage 2 map");
  assert.equal(isObj(seeded["stages/stage_NEW.json"]) && seeded["stages/stage_NEW.json"]["seed"], 24301);
  const rootDoc = structuredClone(seeded["project.json"]); assert.ok(isObj(rootDoc) && isObj(rootDoc["project"])); if (!isObj(rootDoc) || !isObj(rootDoc["project"])) return;
  rootDoc["project"]["render"] = { ...(isObj(rootDoc["project"]["render"]) ? rootDoc["project"]["render"] : {}), excludedStages: ["stage_NEW", "keep"] };
  const gone = deleteStage({ ...seeded, "project.json": rootDoc }, "stage_NEW"); assert.equal(gone.ok, true); if (!gone.ok) return;
  assert.ok(gone.files["stages/stage_NEW.json"] !== undefined); const left = proj(gone.files), render = left["render"];
  assert.equal(Array.isArray(left["stages"]) && left["stages"].includes("stage_NEW"), false);
  assert.ok(isObj(render) && Array.isArray(render["excludedStages"])); if (!isObj(render) || !Array.isArray(render["excludedStages"])) return;
  assert.deepEqual(render["excludedStages"], ["keep"]);
  const map = structuredClone(mapHit.doc), logic = map["logic"]; assert.ok(isObj(logic) && Array.isArray(logic["terrain"]) && Array.isArray(logic["edges"])); if (!isObj(logic) || !Array.isArray(logic["terrain"])) return;
  const oldN = logic["terrain"].length; logic["lanes"] = Array.from({ length: oldN }, (_, i) => (i === 0 ? 7 : 0)); logic["edges"] = [{ c: 0, r: 0, side: "e" }, { c: 5, r: 0, side: "n" }];
  const copy = structuredClone(stage.doc); copy["id"] = "stage_COPY"; copy["name"] = "Copy"; copy["playerSpawns"] = [{ c: 5, r: 0 }]; copy["neutrals"] = []; copy["enemyPool"] = { mode: "fixed", entries: [] };
  const listed = structuredClone(demo["project.json"]); assert.ok(isObj(listed) && isObj(listed["project"])); if (!isObj(listed) || !isObj(listed["project"])) return;
  listed["project"]["stages"] = [...(Array.isArray(listed["project"]["stages"]) ? listed["project"]["stages"] : []), "stage_COPY"];
  const files = { ...demo, "project.json": listed, [mapHit.path]: map, "stages/stage_COPY.json": copy }, snap = structuredClone(map);
  const sized = resizeMap(mapHit.path, map, docsIn(files, "stages"), 4, 10);
  assert.deepEqual(map, snap); assert.deepEqual([...refsTo(files, mapId)], ["Demo stage", "Copy"]);
  const terrain = (sized.map["logic"] as Obj)["terrain"], lanes = (sized.map["logic"] as Obj)["lanes"], tiles = ((sized.map["layers"] as Obj[])[0] ?? {})["tiles"];
  assert.equal(sized.map["cols"] === 4 && sized.map["rows"] === 10 && Array.isArray(terrain) && terrain.length === 40 && terrain[0] === logic["terrain"][0] && terrain[36] === 0, true);
  assert.equal(Array.isArray(lanes) && lanes.length === 40 && lanes[0] === 7 && lanes[36] === 0, true);
  assert.equal(Array.isArray(tiles) && tiles.length === 40 && tiles[0] === (list(mapHit.doc["layers"])[0]?.["tiles"] as unknown[] | undefined)?.[0] && tiles[36] === null, true);
  assert.equal(sized.rows.some((row) => JSON.stringify(row).includes("lanes")), false);
  const place = sized.rows.filter((row): row is Extract<Drop, { code: "placementDropped" }> => row.code === "placementDropped");
  assert.deepEqual(place.map((row) => [row.list, row.index, row.reason, row.sq, row.unitId ?? null, row.path.endsWith(`#/${row.list === "enemyPool" ? "enemyPool/entries" : row.list}/${row.index}`)]), [
    ["neutrals", 1, "outsideMap", { c: 4, r: 4 }, "unit_01JDAN00000000000000000007", true],
    ["neutrals", 2, "outsideMap", { c: 5, r: 4 }, "unit_01JDAN00000000000000000005", true],
    ["playerSpawns", 0, "outsideMap", { c: 5, r: 0 }, null, true],
  ]);
  assert.deepEqual(sized.rows.filter((row) => row.code === "mapEntryDropped"), [{ code: "mapEntryDropped", mapId, field: "edges", index: 1, reason: "outsideMap", path: `${mapHit.path}#/logic/edges/1` }]);
  const next: Record<string, Obj> = { ...files, [mapHit.path]: sized.map }; for (const item of sized.stages) next[item.path] = item.doc;
  const loaded = readProject(next); assert.equal(loaded.ok && loaded.project !== null && loaded.report.every((row) => row.severity !== "hard"), true); if (loaded.project === null) return;
  const played = playDocsOf(loaded.project).map as Obj; assert.equal(played["cols"] === 4 && played["rows"] === 10, true);
  const bare = { id: "m", cols: 1, rows: 1, logic: { terrain: [0], palette: { "0": "water" }, edges: [] }, layers: [{ tiles: ["keep"] }] };
  const grown = resizeMap("maps/m.json", bare, [], 2, 1), grownLogic = grown.map["logic"] as Obj;
  assert.deepEqual(grownLogic["terrain"], [0, 1]); assert.equal((grownLogic["palette"] as Obj)["0"], "water"); assert.equal((grownLogic["palette"] as Obj)["1"], "floor");
  assert.deepEqual(((grown.map["layers"] as Obj[])[0] ?? {})["tiles"], ["keep", null]); assert.deepEqual(bare.logic.terrain, [0]); assert.equal(grown.rows.length, 0);
});
test("resize rows use plain words", () => {
  const edge: Drop = { code: "mapEntryDropped", mapId: "m", field: "edges", index: 1, reason: "outsideMap", path: "p" };
  const place = (list: "playerSpawns" | "neutrals" | "enemyPool", sq: { c: number; r: number } | null): Drop => ({ code: "placementDropped", stageId: "s", list, index: 0, reason: "outsideMap", path: "p", sq });
  const rows = [edge, place("playerSpawns", { c: 0, r: 8 }), place("neutrals", { c: 3, r: 4 }), place("enemyPool", null)];
  const text = rows.flatMap((row) => [say(row, true), say(row, false)]).join("\n");
  for (const bad of ["placementDropped", "mapEntryDropped", "playerSpawns", "neutrals", "enemyPool", "outsideMap"]) assert.equal(text.includes(bad), false, bad);
  assert.equal(say(edge, true), "A wall edge outside the new size will be removed"); assert.equal(say(edge, false), "A wall edge was outside the map and was removed");
  assert.equal(say(place("playerSpawns", { c: 0, r: 8 }), true), "Your team start at 0,8 will be removed"); assert.equal(say(place("playerSpawns", { c: 0, r: 8 }), false), "Your team start at 0,8 was outside the map and was removed");
  assert.equal(say(place("neutrals", { c: 3, r: 4 }), false), "NPC at 3,4 was outside the map and was removed"); assert.equal(say(place("enemyPool", null), true), "Enemy will be removed");
});
```

### `tests/editor/units.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/editor/units.test.ts b/tests/editor/units.test.ts
index 61ae795..4cc5d66 100644
--- a/tests/editor/units.test.ts
+++ b/tests/editor/units.test.ts
@@ -24,7 +24,7 @@ test("units", () => {
   assert.match(id, /^unit_[0-9A-HJKMNP-TV-Z]{26}$/); assert.notEqual(id, other); assert.equal(unitNameError("  "), "Give your unit a name"); assert.equal(unitNameError("Scout"), null);
   const skel = JSON.parse(text("data/templates/unit.json")) as Record<string, unknown>, made = newUnit(skel, id, "Scout");
   assert.equal(made["id"], id); assert.equal(made["name"], "Scout"); const demo = bag("fixtures/demo.tileproj"), files = { ...demo, [`units/${id}.json`]: made };
-  const loaded = readProject(files); assert.equal(loaded.ok && loaded.report.length === 0 && loaded.project !== null, true);
+  const loaded = readProject(files); assert.equal(loaded.ok && loaded.report.every((r) => r.code === "tileSizeDefault") && loaded.project !== null, true);
   const renamed = renameUnit(made, "Guide"); assert.equal(renamed["id"], id); assert.deepEqual(rest(renamed), rest(made)); assert.equal(`units/${String(renamed["id"])}.json`, `units/${id}.json`);
   const role = applyRole(made, { unit_hp: 6, unit_atk: 2, board_cols: 8 }, new Set(["unit_hp", "unit_atk"])); const stats = role["stats"] as Record<string, { value?: number }>;
   assert.equal(stats["unit_hp"]?.value, 6); assert.equal(stats["unit_atk"]?.value, 2); assert.equal(stats["board_cols"], undefined);
```

The whole file at `54d461ce` (56 lines, git blob `4cc5d661659f581b0a60740ec5e750841d9d7478`, sha256 `10f9ff0a6460d6061154582574604245e268ef9759bdadec2578734191a208c4`):

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ulid } from "../../src/editor/project/home.ts";
import { pop, push } from "../../src/editor/stage/undo.ts";
import { applyRole, deleteUnit, newUnit, renameUnit, resetStat, setStat, shown, unitNameError, usedBy } from "../../src/editor/unit/units.ts";
import { setTeam } from "../../src/editor/unit/team.ts";
import { readProject } from "../../src/project/load/index.ts";
import { readUnit } from "../../src/project/read/unit.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { playDocsOf } from "../../tools/play-stage/project.ts";
const root = fileURLToPath(new URL("../..", import.meta.url));
const text = (rel: string): string => readFileSync(join(root, rel), "utf8");
const walk = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, go = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) go(path, next); else out[next] = readFileSync(path, "utf8"); } }; go(join(root, rel), ""); return out; };
const bag = (rel: string): Record<string, Record<string, unknown>> => { const parsed = parseProject(walk(rel)); if (!parsed.ok) throw new Error(parsed.message); const out: Record<string, Record<string, unknown>> = {}; for (const [path, doc] of Object.entries(parsed.files)) if (typeof doc === "object" && doc !== null && !Array.isArray(doc)) out[path] = doc as Record<string, unknown>; return out; };
const rest = (doc: Record<string, unknown>): Record<string, unknown> => Object.fromEntries(Object.entries(doc).filter(([k]) => k !== "name"));
test("unit skeleton loads", () => { const got = readUnit(JSON.parse(text("data/templates/unit.json")) as unknown); assert.equal(got.ok, true); if (!got.ok) return; assert.equal(got.doc.setupIds?.length, 0); assert.deepEqual(got.doc.stats, {}); });
test("empty template stage has a seed", () => { const doc = JSON.parse(text("data/templates/empty.tileproj/stages/stage_01JDEM00000000000000000003.json")) as { seed?: unknown }; assert.equal(doc.seed, 24301); });
test("units", () => {
  const src = text("src/editor/unit/units.ts"); assert.equal(/\bformatVersion\b|["']?\bkind["']?\s*:/.test(src), false);
  const bytes = new Uint8Array(16); bytes[0] = 1; const id = `unit_${ulid(1_700_000_000_000, bytes)}`, other = `unit_${ulid(1_700_000_000_001, bytes)}`;
  assert.match(id, /^unit_[0-9A-HJKMNP-TV-Z]{26}$/); assert.notEqual(id, other); assert.equal(unitNameError("  "), "Give your unit a name"); assert.equal(unitNameError("Scout"), null);
  const skel = JSON.parse(text("data/templates/unit.json")) as Record<string, unknown>, made = newUnit(skel, id, "Scout");
  assert.equal(made["id"], id); assert.equal(made["name"], "Scout"); const demo = bag("fixtures/demo.tileproj"), files = { ...demo, [`units/${id}.json`]: made };
  const loaded = readProject(files); assert.equal(loaded.ok && loaded.report.every((r) => r.code === "tileSizeDefault") && loaded.project !== null, true);
  const renamed = renameUnit(made, "Guide"); assert.equal(renamed["id"], id); assert.deepEqual(rest(renamed), rest(made)); assert.equal(`units/${String(renamed["id"])}.json`, `units/${id}.json`);
  const role = applyRole(made, { unit_hp: 6, unit_atk: 2, board_cols: 8 }, new Set(["unit_hp", "unit_atk"])); const stats = role["stats"] as Record<string, { value?: number }>;
  assert.equal(stats["unit_hp"]?.value, 6); assert.equal(stats["unit_atk"]?.value, 2); assert.equal(stats["board_cols"], undefined);
  const knight = "unit_01JDAN00000000000000000001", wolf = "unit_01JDAN00000000000000000004", knightPath = `units/${knight}.json`;
  const base = demo[knightPath]; if (base === undefined || loaded.project === null) throw new Error("demo");
  const raised = setStat(base, "unit_hp", 12), played = playDocsOf({ ...loaded.project, units: { ...loaded.project.units, [knight]: raised } });
  assert.equal(played.rules.stats[knight]?.hp, 12); const back = resetStat(raised, "unit_hp"), inherited = playDocsOf({ ...loaded.project, units: { ...loaded.project.units, [knight]: back } });
  assert.equal((back["stats"] as Record<string, unknown>)["unit_hp"], undefined); assert.equal(inherited.rules.stats[knight]?.hp, 9);
  const stage = structuredClone(demo["stages/stage_01JDAS00000000000000000001.json"]); if (stage === undefined) throw new Error("stage");
  const neutrals = Array.isArray(stage["neutrals"]) ? stage["neutrals"] : []; stage["neutrals"] = [...neutrals, { unitId: knight, at: { c: 0, r: 0 } }];
  const both = deleteUnit({ ...demo, "stages/stage_01JDAS00000000000000000001.json": stage }, knight);
  assert.equal(both.ok, false); if (both.ok) return; assert.deepEqual([...both.reasons], ["Used by Demo stage. Remove it there first.", "Used in your team list. Remove it there first."]);
  const wolfOnly = deleteUnit(demo, wolf); assert.equal(wolfOnly.ok, false); if (wolfOnly.ok) return; assert.deepEqual([...wolfOnly.reasons], ["Used by Demo stage. Remove it there first."]);
  const gone = deleteUnit(files, id); assert.equal(gone.ok, true); if (!gone.ok) return; assert.equal(gone.files[`units/${id}.json`], made);
  const before: readonly string[] = [], stack = push([before], before), hidden = [id];
  assert.equal(shown(files, hidden).some((row) => row.id === id), false); const undone = pop(stack); assert.equal(shown(files, undone?.snap ?? hidden).some((row) => row.id === id), true);
});
test("on your team writes the loadout", () => {
  const empty = bag("data/templates/empty.tileproj"), skel = JSON.parse(text("data/templates/unit.json")) as Record<string, unknown>, id = "unit_01TEAM0000000000000000001A";
  const files: Record<string, Record<string, unknown>> = { ...empty, [`units/${id}.json`]: newUnit(skel, id, "Scout") };
  const gear = (doc: Record<string, Record<string, unknown>>): { roster: string[]; size: number; required: unknown[] } => (doc["project.json"]?.["project"] as { loadout: { roster: string[]; size: number; required: unknown[] } }).loadout;
  const stages = JSON.stringify(Object.entries(files).filter(([path]) => path.startsWith("stages/")));
  assert.equal(gear(files).roster.length, 0);
  const on = setTeam(files, id, true), once = gear(on);
  assert.equal(once.roster.at(-1), id); assert.equal(once.roster.length, 1); assert.equal(once.size, 1); assert.deepEqual(once.required, gear(files).required);
  assert.equal(gear(setTeam(on, id, true)).roster.length, 1); assert.equal(JSON.stringify(Object.entries(on).filter(([path]) => path.startsWith("stages/"))), stages);
  const off = setTeam(on, id, false); assert.deepEqual(gear(off).roster, []); assert.equal(gear(off).size, 1); assert.equal(deleteUnit(off, id).ok, true); assert.equal(deleteUnit(on, id).ok, false);
  assert.deepEqual([...usedBy(on, id)], ["Used in your team list. Remove it there first."]);
});
```

### `tests/project/load/map-entry-dropped.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/project/load/map-entry-dropped.test.ts b/tests/project/load/map-entry-dropped.test.ts
index b92fbb9..3eceab5 100644
--- a/tests/project/load/map-entry-dropped.test.ts
+++ b/tests/project/load/map-entry-dropped.test.ts
@@ -14,7 +14,7 @@ test("mapEntryDropped: warns, skips in memory, writes nothing back", () => {
   map["logic"]["edges"] = [{ c: 0, r: 0, side: "e" }, { c: 99, r: 1, side: "n" }];
   const before = structuredClone(files), got = readProject(files);
   assert.equal(got.ok, true); assert.equal(got.report.some((row) => row.severity === "hard"), false);
-  assert.deepEqual(got.report.map((row) => [row.code, row.severity, row.path, row.detail]), [["mapEntryDropped", "warning", `${MAP}#/logic/edges/1`, "outsideMap"]]);
+  assert.deepEqual(got.report.map((row) => [row.code, row.severity, row.path, row.detail]), [["mapEntryDropped", "warning", `${MAP}#/logic/edges/1`, "outsideMap"], ["tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}']]);
   const opened = openProject(files); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
   const world = createWorld(docsToInput(opened.docs).input);
   assert.equal(world.notices.some((note) => note.code === "edgeOffMap" && note.at?.c === 99 && note.at.r === 1), true);
```

The whole file at `54d461ce` (23 lines, git blob `3eceab56b425477391fa75cc9a5c1876a13a1705`, sha256 `3796a9175b91273f6274ae44a08a008113be2f0825b94d67aab63f4379799b84`):

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { readProject } from "../../../src/project/load/index.ts";
import { createWorld } from "../../../src/sim/world.ts";
import { docsToInput } from "../../../tools/play-stage/load.ts";
import { openProject } from "../../../tools/play-stage/project.ts";
import { loadFixture } from "../../tools/demo-fixture.ts";
const MAP = "maps/map_01JDAM00000000000000000001.json";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
test("mapEntryDropped: warns, skips in memory, writes nothing back", () => {
  const files = loadFixture(), map = files[MAP];
  if (!isObj(map) || !isObj(map["logic"]) || !Array.isArray(map["logic"]["edges"])) throw new Error("demo map");
  map["logic"]["edges"] = [{ c: 0, r: 0, side: "e" }, { c: 99, r: 1, side: "n" }];
  const before = structuredClone(files), got = readProject(files);
  assert.equal(got.ok, true); assert.equal(got.report.some((row) => row.severity === "hard"), false);
  assert.deepEqual(got.report.map((row) => [row.code, row.severity, row.path, row.detail]), [["mapEntryDropped", "warning", `${MAP}#/logic/edges/1`, "outsideMap"], ["tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}']]);
  const opened = openProject(files); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
  const world = createWorld(docsToInput(opened.docs).input);
  assert.equal(world.notices.some((note) => note.code === "edgeOffMap" && note.at?.c === 99 && note.at.r === 1), true);
  assert.equal(world.grid.hasWall({ c: 0, r: 0 }, "e"), true);
  assert.deepEqual(files, before); assert.equal(Array.isArray(map["logic"]["edges"]) && map["logic"]["edges"].length, 2);
});
```

### `tests/project/load/picker-options.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/project/load/picker-options.test.ts b/tests/project/load/picker-options.test.ts
index ec59996..913388f 100644
--- a/tests/project/load/picker-options.test.ts
+++ b/tests/project/load/picker-options.test.ts
@@ -6,10 +6,10 @@ import { readProject } from "../../../src/project/load/index.ts";
 const root = "fixtures/demo.tileproj", where = "setups/setup_01JDAT00000000000000000002.json#/answers/shortcut/value";
 const bag = (): Record<string, unknown> => { const out: Record<string, unknown> = {}, walk = (dir: string, base = ""): void => { for (const name of readdirSync(dir)) { const path = join(dir, name), rel = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) walk(path, rel); else out[rel] = JSON.parse(readFileSync(path, "utf8")) as unknown; } }; walk(root); return out; };
 test("picker options as {value, label}: a listed value passes; an unlisted or non-string value is invalidValue", () => {
-  assert.deepEqual([...readProject(bag()).report], []);
+  assert.deepEqual(readProject(bag()).report.map((r) => r.code), ["tileSizeDefault"]);
   for (const value of ["not-an-option", 3, true, { value: "all-menu" }]) {
     const files = bag(), setup = files["setups/setup_01JDAT00000000000000000002.json"] as { answers: { shortcut: { value: unknown } } };
-    setup.answers.shortcut.value = value; const got = readProject(files), row = got.report[0];
-    assert.equal(got.report.length, 1); assert.equal(row?.code, "invalidValue"); assert.equal(row?.severity, "hard"); assert.equal(row?.path, where);
+    setup.answers.shortcut.value = value; const got = readProject(files), row = got.report[1];
+    assert.equal(got.report.length, 2); assert.equal(row?.code, "invalidValue"); assert.equal(row?.severity, "hard"); assert.equal(row?.path, where);
   }
 });
```

The whole file at `54d461ce` (15 lines, git blob `913388f1439efa6c8983b44539a01664eb74f58a`, sha256 `06e9e7dff80096efc343288c70f0781dac4f48b3901128a73139173f9ef6b8cd`):

```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { readProject } from "../../../src/project/load/index.ts";
const root = "fixtures/demo.tileproj", where = "setups/setup_01JDAT00000000000000000002.json#/answers/shortcut/value";
const bag = (): Record<string, unknown> => { const out: Record<string, unknown> = {}, walk = (dir: string, base = ""): void => { for (const name of readdirSync(dir)) { const path = join(dir, name), rel = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) walk(path, rel); else out[rel] = JSON.parse(readFileSync(path, "utf8")) as unknown; } }; walk(root); return out; };
test("picker options as {value, label}: a listed value passes; an unlisted or non-string value is invalidValue", () => {
  assert.deepEqual(readProject(bag()).report.map((r) => r.code), ["tileSizeDefault"]);
  for (const value of ["not-an-option", 3, true, { value: "all-menu" }]) {
    const files = bag(), setup = files["setups/setup_01JDAT00000000000000000002.json"] as { answers: { shortcut: { value: unknown } } };
    setup.answers.shortcut.value = value; const got = readProject(files), row = got.report[1];
    assert.equal(got.report.length, 2); assert.equal(row?.code, "invalidValue"); assert.equal(row?.severity, "hard"); assert.equal(row?.path, where);
  }
});
```

### `tests/project/load/placement-dropped.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/project/load/placement-dropped.test.ts b/tests/project/load/placement-dropped.test.ts
index fa92065..74a3e8f 100644
--- a/tests/project/load/placement-dropped.test.ts
+++ b/tests/project/load/placement-dropped.test.ts
@@ -16,7 +16,7 @@ test("placementDropped: warns, skips in memory, writes nothing back", () => {
   const before = structuredClone(files), got = readProject(files);
   assert.equal(got.ok, true); assert.equal(got.report.some((row) => row.severity === "hard"), false);
   assert.deepEqual(got.report.map((row) => [row.code, row.severity, row.path, row.detail]), [
-    ["placementDropped", "warning", `${STAGE}#/enemyPool/entries/0`, "closedCell"],
+    ["tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}'], ["placementDropped", "warning", `${STAGE}#/enemyPool/entries/0`, "closedCell"],
     ["placementDropped", "warning", `${STAGE}#/playerSpawns/1`, "outsideMap"],
   ]);
   const opened = openProject(files); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
```

The whole file at `54d461ce` (28 lines, git blob `74a3e8f1fc01c569b61e3b5c777241de2274fe75`, sha256 `c031f9ebdf98d5db151ee0694725652c6f5251cc1347c007645383c8acca2151`):

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { readProject } from "../../../src/project/load/index.ts";
import { createWorld } from "../../../src/sim/world.ts";
import { docsToInput } from "../../../tools/play-stage/load.ts";
import { openProject } from "../../../tools/play-stage/project.ts";
import { loadFixture } from "../../tools/demo-fixture.ts";
const MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stages/stage_01JDAS00000000000000000001.json";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
test("placementDropped: warns, skips in memory, writes nothing back", () => {
  const files = loadFixture(), map = files[MAP], stage = files[STAGE];
  if (!isObj(map) || !isObj(map["logic"]) || !Array.isArray(map["logic"]["terrain"]) || !isObj(stage) || !Array.isArray(stage["playerSpawns"]) || !isObj(stage["enemyPool"]) || !Array.isArray(stage["enemyPool"]["entries"])) throw new Error("demo shape");
  const terrain = [...map["logic"]["terrain"]]; terrain[2] = 1; map["logic"]["terrain"] = terrain;
  const spawn = stage["playerSpawns"][1]; if (!isObj(spawn)) throw new Error("spawn"); spawn["c"] = 99;
  const before = structuredClone(files), got = readProject(files);
  assert.equal(got.ok, true); assert.equal(got.report.some((row) => row.severity === "hard"), false);
  assert.deepEqual(got.report.map((row) => [row.code, row.severity, row.path, row.detail]), [
    ["tileSizeDefault", "info", "project.json#/project/settings/tileSize", '{"used":16}'], ["placementDropped", "warning", `${STAGE}#/enemyPool/entries/0`, "closedCell"],
    ["placementDropped", "warning", `${STAGE}#/playerSpawns/1`, "outsideMap"],
  ]);
  const opened = openProject(files); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
  const world = createWorld(docsToInput(opened.docs).input), at = world.units.all().map((unit) => `${unit.at.c},${unit.at.r}`).sort();
  assert.deepEqual(at, ["0,8", "3,0", "3,4", "4,4", "5,4"]);
  assert.equal(world.notices.some((note) => note.code === "placeClosed"), true); assert.equal(world.notices.some((note) => note.code === "spawnOffMap"), true);
  assert.deepEqual(files, before); assert.equal(spawn["c"], 99);
  const entry = stage["enemyPool"]["entries"][0]; assert.equal(isObj(entry) && isObj(entry["at"]) && entry["at"]["c"], 2);
});
```

### `tests/project/read-project.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/project/read-project.test.ts b/tests/project/read-project.test.ts
index d8bebdd..bbefa49 100644
--- a/tests/project/read-project.test.ts
+++ b/tests/project/read-project.test.ts
@@ -31,7 +31,7 @@ test("fixture clean, and slice-of is byte-equal to catalogue/slice.json", () =>
   const drop = { sources: ["x"], variants: [], used_by: [], conflicts: [], needs_reverify: true };
   const behaviours = [...raw.behaviours.map((b) => ({ ...b, ...drop, knobs: Array.isArray(b["knobs"]) ? (b["knobs"] as Record<string, unknown>[]).map((knob) => ({ ...knob, default_source: "y", item_cites: [], item_sources: [] })) : [] })), { id: "effect", ...drop, knobs: [] }];
   const cat: CatalogueDoc = { schema_version: raw.schema_version, catalogue_rev: raw.catalogue_rev, gates: raw.gates, behaviours };
-  assert.equal(got.ok, true); assert.equal(got.readOnly, false); assert.deepEqual([...got.report], []);
+  assert.equal(got.ok, true); assert.equal(got.readOnly, false); assert.deepEqual(got.report.map((r) => r.code), ["tileSizeDefault"]);
   assert.equal(sliceOf(cat, IDS), text);
   assert.deepEqual(raw.behaviours.map((b) => b["id"]), IDS);
   assert.equal(Object.keys(files).every((path) => path.endsWith(".json")), true);
```

The whole file at `54d461ce` (83 lines, git blob `bbefa490f9d55bfae90cb01cdc4d6c5be6d2c9e3`, sha256 `8132b96f90481eb26575d21ddeb6be9770bf0728c66f6414d3f884b46b8cc579`):

```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { readProject, type ProjectLoad } from "../../src/project/load/index.ts";
import { sliceOf, type CatalogueDoc } from "../../tools/project/slice-of.ts";
const root = join(dirname(fileURLToPath(import.meta.url)), "../../fixtures/demo.tileproj");
const MAP = "maps/map_01JDAM00000000000000000001.json", STAGE = "stages/stage_01JDAS00000000000000000001.json";
const ARCHER = "units/unit_01JDAN00000000000000000002.json", KNIGHT = "units/unit_01JDAN00000000000000000001.json";
const IDS = ["ability-presentation", "basic-attack", "line-shot", "barrier-line", "adjacency-synergy", "unit-roster", "talk", "terrain"];
function walk(dir: string, base = ""): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const rel = base === "" ? ent.name : `${base}/${ent.name}`;
    if (ent.isDirectory()) Object.assign(out, walk(join(dir, ent.name), rel));
    else out[rel] = JSON.parse(readFileSync(join(dir, ent.name), "utf8")) as unknown;
  }
  return out;
}
const bag = (): Record<string, unknown> => walk(root);
const obj = (v: unknown): Record<string, unknown> => (typeof v === "object" && v !== null && !Array.isArray(v) ? v as Record<string, unknown> : {});
function kept(files: Record<string, unknown>): ProjectLoad {
  const before = structuredClone(files), got = readProject(files);
  assert.deepEqual(files, before);
  return got;
}
test("fixture clean, and slice-of is byte-equal to catalogue/slice.json", () => {
  const files = bag(), got = kept(files), text = readFileSync(join(root, "catalogue/slice.json"), "utf8");
  const raw = JSON.parse(text) as { schema_version: number; catalogue_rev: number; gates: unknown; behaviours: Record<string, unknown>[] };
  const drop = { sources: ["x"], variants: [], used_by: [], conflicts: [], needs_reverify: true };
  const behaviours = [...raw.behaviours.map((b) => ({ ...b, ...drop, knobs: Array.isArray(b["knobs"]) ? (b["knobs"] as Record<string, unknown>[]).map((knob) => ({ ...knob, default_source: "y", item_cites: [], item_sources: [] })) : [] })), { id: "effect", ...drop, knobs: [] }];
  const cat: CatalogueDoc = { schema_version: raw.schema_version, catalogue_rev: raw.catalogue_rev, gates: raw.gates, behaviours };
  assert.equal(got.ok, true); assert.equal(got.readOnly, false); assert.deepEqual(got.report.map((r) => r.code), ["tileSizeDefault"]);
  assert.equal(sliceOf(cat, IDS), text);
  assert.deepEqual(raw.behaviours.map((b) => b["id"]), IDS);
  assert.equal(Object.keys(files).every((path) => path.endsWith(".json")), true);
});
test("(b) v4 tile-project and map upgrade to the v6/v5 store", () => {
  const clean = readProject(bag()), files = bag(), project = obj(files["project.json"]), render = obj(obj(project["project"])["render"]);
  project["formatVersion"] = 4; delete render["proceduralShip"]; delete render["credits"];
  const map = obj(files[MAP]); map["formatVersion"] = 4; map["background"] = { mode: "none" };
  const got = kept(files);
  assert.equal(got.ok, true); assert.equal(project["formatVersion"], 4); assert.deepEqual(got.project, clean.project);
  assert.deepEqual(got.report.filter((r) => r.code === "migrated").map((r) => r.detail), ["map 4→5", "tile-project 4→5", "tile-project 5→6"]);
});
test("(c) v7 is refused read-only and does not throw", () => {
  const files = bag(); obj(files["project.json"])["formatVersion"] = 7;
  assert.doesNotThrow(() => readProject(files));
  const got = kept(files);
  assert.equal(got.ok, false); assert.equal(got.readOnly, true); assert.equal(got.project, null);
  assert.equal(got.report[0]?.code, "formatNewer"); assert.equal(got.report[0]?.path.startsWith("project.json"), true);
});
test("(d) H3 missing mapRef is a hard brokenRef and the project stays", () => {
  const files = bag(); obj(files[STAGE])["mapRef"] = "map_missing";
  const got = kept(files), row = got.report.find((r) => r.code === "brokenRef");
  assert.equal(got.ok, false); assert.equal(got.readOnly, false); assert.notEqual(got.project, null);
  assert.equal(row?.severity, "hard"); assert.equal(row?.path, `${STAGE}#/mapRef`);
  assert.equal(got.project?.maps["map_01JDAM00000000000000000001"] !== undefined && got.project?.stages["stage_01JDAS00000000000000000001"] !== undefined, true);
});
test("(e) H5 terrain of length 53 is a hard terrainLength", () => {
  const files = bag(), logic = obj(obj(files[MAP])["logic"]);
  logic["terrain"] = (logic["terrain"] as unknown[]).slice(0, 53);
  const got = kept(files), row = got.report.find((r) => r.code === "terrainLength");
  assert.equal(got.ok, false); assert.equal(row?.severity, "hard"); assert.equal(row?.path, `${MAP}#/logic/terrain`);
  assert.equal(String(row?.detail).includes("53"), true);
});
test("(f) H2 archer stats.unit_hp.value string is a hard invalidValue", () => {
  const files = bag(), stats = obj(obj(files[ARCHER])["stats"]);
  obj(stats["unit_hp"])["value"] = "6";
  const got = kept(files), row = got.report.find((r) => r.code === "invalidValue" && r.path === `${ARCHER}#/stats`);
  assert.equal(got.ok, false); assert.equal(got.readOnly, false); assert.equal(row?.severity, "hard");
  assert.equal(got.project?.units["unit_01JDAN00000000000000000002"] !== undefined, true);
});
test("(g) unknown keys and an extra file are kept", () => {
  const files = bag();
  obj(files["project.json"])["futureKey"] = 1; obj(files[KNIGHT])["futureKey"] = { keep: true }; files["notes/x.json"] = { note: true };
  const got = kept(files);
  assert.equal(got.ok, true); assert.equal(obj(got.project?.manifest)["futureKey"], 1);
  assert.deepEqual(obj(got.project?.units["unit_01JDAN00000000000000000001"])["futureKey"], { keep: true });
  assert.deepEqual(got.project?.unknownFiles["notes/x.json"], { note: true });
  assert.equal(got.report.some((r) => r.code === "unknownFile" && r.severity === "warning" && r.path === "notes/x.json"), true);
});
```

### `tests/tools/autosave-links.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/tools/autosave-links.test.ts b/tests/tools/autosave-links.test.ts
index 58e095b..6455cb3 100644
--- a/tests/tools/autosave-links.test.ts
+++ b/tests/tools/autosave-links.test.ts
@@ -107,7 +107,7 @@ const nook = (open: readonly number[]): ProjectFiles => {
   return { ...files, [mapPath]: { ...map, logic: { ...logic, terrain: cells.map((_, i) => open.includes(i) ? 0 : 1) } }, [stagePath]: { ...stage, enemyPool: { mode: "fixed", entries: [{ unitId: R, at: { c: 1, r: 4 } }] } } };
 };
 test("step 8 baseline ?scene=shop: two floors joined by stairs, and the readout adds stage changes and the worst post-swap frame", () => {
-  const opened = openShop(); assert.equal(opened.error, ""); if (opened.docs === null) throw new Error(opened.error); assert.equal(createMatch(opened.docs, 0).sides.contest, false);
+  const opened = openShop(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); if (opened.docs === null) throw new Error(opened.error); assert.equal(createMatch(opened.docs, 0).sides.contest, false);
   const down = shopFiles()[`stages/${S1}.json`], up = shopFiles()[`stages/${S2}.json`]; if (!isObj(down) || !isObj(up) || !Array.isArray(down["links"]) || !Array.isArray(up["links"])) throw new Error("stairs");
   const a = down["links"][0], b = up["links"][0]; assert.equal(isObj(a) && a["to"], S2); assert.equal(isObj(b) && b["to"], S1);
   const gaps = [16, 16, 40, 61, 16, 16, 30], row = readout({ gaps, elapsedMs: 1000, canvasMb: 1, heapMb: null, dpr: 1, swaps: [2, 5], scene: "shop" });
```

The whole file at `54d461ce` (127 lines, git blob `6455cb3986911437fd97691ad28d09f38e2c1812`, sha256 `c14b7b149aea9efe1045852fa90b669e278f3c8d6523c121916475bdfc916067`):

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { createRng } from "../../src/core/rng/index.ts";
import { setAutosave } from "../../src/editor/stage/links.ts";
import { deleteStage, setStart } from "../../src/editor/stage/rooms.ts";
import { readProject, type ProjectFiles } from "../../src/project/load/index.ts";
import { readManifest, readStage } from "../../src/project/read/index.ts";
import { readSession, sessionSave, settleSession } from "../../src/project/read/session.ts";
import { createLevels } from "../../src/rules/levels/index.ts";
import { arrival, autosaves } from "../../src/rules/session/links.ts";
import { partyOf } from "../../src/rules/session/party.ts";
import { SAVE_MIGRATIONS, type SaveChains } from "../../src/sim/migrations/save/index.ts";
import type { SaveHeader, SessionParty } from "../../src/types/core-types.ts";
import { openShop, shopFiles } from "../../tools/baseline/checkpoint.ts";
import { readout } from "../../tools/baseline/readout.ts";
import { readAutosave, slotOf, writeAutosave } from "../../tools/maker/session.ts";
import { memoryStore, type MakerStore } from "../../tools/maker/store.ts";
import { createMatch } from "../../tools/play-stage/match.ts";
import { arriveIn, openProject } from "../../tools/play-stage/project.ts";
const S1 = "stage_01JDES00000000000000000001", S2 = "stage_01JDES00000000000000000002", H = "unit_01M81X2BX5ANZS5PWVAFHNCASA", R = "unit_01M81X2PKRZ2NQKAHDV247ZRX3", ID = "project_01M81X22DNRFYKC2MHE6JECEM3";
type Obj = Record<string, unknown>; type Match = ReturnType<typeof createMatch>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v), bad = (e: unknown, message: string): boolean => e instanceof Error && e.message === message;
const bag = (files: ProjectFiles): Record<string, Obj> => { const out: Record<string, Obj> = {}; for (const [k, v] of Object.entries(files)) if (isObj(v)) out[k] = v; return out; };
const party = (hp: number, members: SessionParty["members"] = [{ unitId: H, hp }]): SessionParty => ({ side: "player", members, bar: null });
const header: SaveHeader = { projectHash: "rev:12", engineVersion: "0.0.0", projectId: ID, savedAt: "2026-11-24T00:00:00.000Z" }, want = { projectId: ID, projectHash: "rev:12", engineVersion: "0.0.0" };
const hpOf = (m: Match): number | undefined => { const u = m.world.units.all().find((x) => x.unitId === H); return m.world.rules?.state().units.find((x) => x.id === u?.id)?.hp; };
const atOf = (m: Match, unitId: string, side: string): { c: number; r: number }[] => m.world.units.all().filter((u) => u.alive && u.unitId === unitId && u.side === side).map((u) => ({ c: u.at.c, r: u.at.r }));
const open = (files: ProjectFiles, from: string | null, to: string, body: SessionParty) => { const got = arriveIn(files, from, to, body); if (got.docs === null) throw new Error(got.error); return got.docs; };
const RULES = { bar: "side" as const, thresholds: [10], offerLevels: [1], offerSize: 1, xp: { move: 1 } }, free4 = (sq: { c: number; r: number }): boolean => sq.c >= 0 && sq.r >= 0 && sq.c < 4 && sq.r < 4 && !(sq.c === 2 && sq.r === 1);
const doc = (over: Obj = {}): Obj => ({ kind: "session-save", formatVersion: 1, header, from: S1, to: S2, party: party(2), ...over });
const boom = (m: Match, at: { c: number; r: number }): void => { const id = m.world.units.all().find((u) => u.alive && u.side === m.sides.me)?.id; if (id === undefined) throw new Error("hero"); if (m.world.phases.battle === "idle") m.feed({ type: "SelectUnit", unitId: id }); m.feed({ type: "TargetCell", at }); for (let i = 0; i < 40 && m.walk !== null; i += 1) { m.world.clock.advance(50); m.sync(); } };
test("step 8 party: hp and the side bar cross a link, capped at max; dead members and second copies stay behind; a kept offer is open again", () => {
  assert.equal(hpOf(createMatch(open(shopFiles(), S1, S2, party(2)), 200)), 2); assert.equal(hpOf(createMatch(open(shopFiles(), S1, S2, party(70)), 200)), 20);
  const docs = open(shopFiles(), S1, S2, party(20)); assert.throws(() => createMatch({ ...docs, rules: { ...docs.rules, carry: { side: "player", hp: { [H]: 0 } } } }, 200), (e: unknown) => bad(e, "createBattle: bad setup"));
  const got = partyOf([{ unitId: "a", side: "player", alive: true }, { unitId: "a", side: "player", alive: true }, { unitId: "b", side: "player", alive: false }], { a: 3, b: 1 }, "player", [{ id: "player", xp: 1, level: 2, banked: 4, offer: ["z"], abilities: ["q"] }]);
  assert.deepEqual(got.members, [{ unitId: "a", hp: 3 }]); assert.deepEqual(got.bar, { xp: 1, level: 2, banked: 4, offer: ["z"], abilities: ["q"] });
  const levels = createLevels({ rules: RULES, pools: { player: ["y"] }, start: [{ id: "player", xp: 1, level: 0, banked: 2, offer: ["y"], abilities: [] }] }, createRng(1), () => undefined);
  assert.deepEqual(levels.offer("player"), ["y"]); assert.equal(levels.state().bars[0]?.banked, 2);
  assert.throws(() => createLevels({ rules: RULES, pools: {}, start: [{ id: "player", xp: -1, level: 0, banked: 0, offer: null, abilities: [] }] }, createRng(1), () => undefined), (e: unknown) => bad(e, "createLevels: bad start"));
  assert.throws(() => createLevels({ rules: RULES, pools: {}, start: [{ id: "player", xp: 0, level: 0, banked: 0, offer: [1 as never], abilities: [] }] }, createRng(1), () => undefined), (e: unknown) => bad(e, "createLevels: bad start"));
  assert.throws(() => partyOf([{ unitId: "a", side: "player", alive: true }], {}, "player", null), (e: unknown) => bad(e, "partyOf: no hp"));
});
test("step 8 occupied arrival: taken or closed cells are skipped and the party fills the nearest free cells, N E S W", () => {
  assert.deepEqual(arrival([], "x", [{ c: 2, r: 2 }], 3, free4), [{ c: 2, r: 2 }, { c: 3, r: 2 }, { c: 2, r: 3 }]); assert.deepEqual(arrival([{ type: "stairs", at: { c: 2, r: 1 }, to: "x" }], "x", [{ c: 2, r: 2 }], 1, free4), [{ c: 2, r: 2 }]);
  const files = shopFiles(), path = `stages/${S2}.json`, stage = files[path]; if (!isObj(stage)) throw new Error("s2");
  const m = createMatch(open({ ...files, [path]: { ...stage, enemyPool: { mode: "fixed", entries: [{ unitId: R, at: { c: 1, r: 4 } }] } } }, S1, S2, party(20, [{ unitId: H, hp: 20 }, { unitId: R, hp: 2 }])), 200);
  assert.deepEqual(atOf(m, H, m.sides.me), [{ c: 0, r: 4 }]); assert.deepEqual(atOf(m, R, m.sides.me), [{ c: 1, r: 3 }]); assert.deepEqual(atOf(m, R, "rival"), [{ c: 1, r: 4 }]);
});
test("step 8 autosave: only an autosave link outside a battle saves; the session save round-trips; nothing is written over a refused or unreadable file, or for a party the reader refuses", async () => {
  const on = { type: "stairs" as const, at: { c: 1, r: 4 }, to: S2, autosave: true as const }; assert.equal(autosaves(on, false), true); assert.equal(autosaves(on, true), false); assert.equal(autosaves({ type: "stairs", at: { c: 1, r: 4 }, to: S2 }, false), false);
  const walked = (enemy: boolean): boolean => { const files = shopFiles(), path = `stages/${S1}.json`, stage = files[path]; if (!isObj(stage)) throw new Error("s1"); const links = [{ type: "stairs", at: { c: 1, r: 4 }, to: S2, autosave: true }], pool = enemy ? { mode: "fixed", entries: [{ unitId: R, at: { c: 3, r: 4 } }] } : stage["enemyPool"]; const m = createMatch(open({ ...files, [path]: { ...stage, links, enemyPool: pool } }, null, S1, party(20)), 200), got: { autosave: boolean }[] = []; m.onLink((ev) => got.push(ev)); boom(m, { c: 1, r: 4 }); const hit = got[0]; if (hit === undefined) throw new Error("link"); return hit.autosave; };
  assert.equal(walked(false), true); assert.equal(walked(true), false);
  const store = memoryStore(), body = party(2), wrote = await writeAutosave(store, header, S1, S2, body), back = await readAutosave(store, want);
  assert.equal(wrote.ok, true); assert.equal(back?.ok, true); if (back !== null && back.ok) assert.equal(back.save.to, S2); assert.equal([...store.files.keys()].some((k) => k.startsWith("tileengine/projects/")), false);
  const slot = slotOf(ID), keep = async (text: string): Promise<void> => { store.files.set(slot, text); const res = await writeAutosave(store, header, S1, S2, body); assert.equal(res.ok, false); assert.equal(store.files.get(slot), text); };
  await keep(JSON.stringify({ kind: "session-save", formatVersion: 2 })); await keep("{");
  store.files.set(slot, JSON.stringify(sessionSave({ ...header, projectHash: "rev:1" }, S1, S2, body))); assert.equal((await writeAutosave(store, header, S1, S2, body)).ok, true); assert.equal(store.files.get(slot)?.includes('"projectHash":"rev:12"'), true);
  const held = "{\"v\":2}", disk: MakerStore = { ...store, read: (path) => path === slot ? Promise.reject(new Error("disk")) : store.read(path) }; store.files.set(slot, held);
  await assert.rejects(() => writeAutosave(disk, header, S1, S2, body), (e: unknown) => bad(e, "disk")); assert.equal(store.files.get(slot), held);
  const fresh = memoryStore(); assert.equal((await writeAutosave(fresh, header, S1, S2, party(1, []))).ok, false); assert.equal(fresh.files.size, 0); assert.equal((await writeAutosave(fresh, header, S1, S2, body)).ok, true);
  const full = memoryStore(); full.failOn(`tileengine/saves/${ID}/autosave.json.tmp`); assert.equal((await writeAutosave(full, header, S1, S2, body)).ok, false);
});
test("step 8 session start: read and checked, a new game starts there, and the start stage can't be deleted", () => {
  const files = bag(shopFiles()), started = setStart(files, S2), man = readManifest(started["project.json"]); assert.equal(man.ok && man.doc.project.session?.start, S2);
  const opened = openProject(started); if (opened.docs === null) throw new Error(opened.error); const stage = opened.docs.stage; assert.equal(isObj(stage) && stage["id"], S2);
  const refused = deleteStage(started, S2); assert.equal(refused.ok, false); if (!refused.ok) assert.equal(refused.reason, "The game starts here. Pick another start first."); assert.equal(setStart(started, "no-such-stage"), started);
  const first = setStart(files, S1), again = readManifest(first["project.json"]); assert.equal(again.ok && again.doc.project.session?.start, S1);
  const root = structuredClone(files["project.json"]); if (!isObj(root) || !isObj(root["project"])) throw new Error("root");
  const gone = { ...files, "project.json": { ...root, project: { ...root["project"], session: { start: "missing-stage" } } } }, dangling = readProject(gone).report.find((row) => row.path === "project.json#/project/session/start");
  assert.equal(dangling?.code, "brokenRef"); assert.equal(dangling?.severity, "hard"); assert.equal(readManifest({ ...root, project: { ...root["project"], session: { start: 3 } } }).ok, false);
});
test("step 8 link sheet: autosave on writes true, off drops the key, and readStage keeps it", () => {
  const stage = bag(shopFiles())[`stages/${S1}.json`]; if (stage === undefined) throw new Error("s1");
  const on = setAutosave(stage, 1, 4, true), link = Array.isArray(on["links"]) ? on["links"][0] : undefined; assert.equal(isObj(link) && link["autosave"], true);
  const off = setAutosave(on, 1, 4, false), dropped = Array.isArray(off["links"]) ? off["links"][0] : undefined; assert.equal(isObj(dropped) && Object.hasOwn(dropped, "autosave"), false);
  const kept = readStage(on, { picks: 0, waveUnits: 0 }); assert.equal(kept.ok && kept.doc.links?.[0]?.autosave, true);
  assert.equal(readStage({ ...stage, links: [{ type: "stairs", at: { c: 1, r: 4 }, to: S2, autosave: "yes" }] }, { picks: 0, waveUnits: 0 }).ok, false);
});
test("step 8 link event: a stage with no string id throws instead of sending an empty from", () => {
  const opened = openProject(shopFiles()); if (opened.docs === null) throw new Error(opened.error);
  const m = createMatch(opened.docs, 200); m.onLink(() => undefined); if (isObj(opened.docs.stage)) opened.docs.stage["id"] = 7;
  assert.throws(() => boom(m, { c: 1, r: 4 }), (e: unknown) => bad(e, "play: stage id")); assert.throws(() => arriveIn(shopFiles(), "", S2, party(20)), (e: unknown) => bad(e, "play: stage id"));
});
test("step 8 link rebuild with the party carry and the autosave write fits the step 7 budget", async () => {
  const files = shopFiles(), store = memoryStore(), times: number[] = [], body = party(20);
  for (let i = 0; i < 25; i += 1) { const t0 = performance.now(); createMatch(open(files, S1, S2, body), 200).scene(); await writeAutosave(store, header, S1, S2, body); times.push(performance.now() - t0); }
  const sample = times.slice(5).sort((a, b) => a - b), mid = sample.length / 2, median = ((sample[mid - 1] ?? 0) + (sample[mid] ?? 0)) / 2; console.log(`step 8 rebuild median ${median.toFixed(2)} ms`); assert.ok(median < 4, String(median));
});
test("step 8 session save (D28): v1 only, migrated first by migrateSave, mismatches are notices, bad parties refused, dangling refs dropped", async () => {
  const older = readSession({ ...doc(), formatVersion: 0 }, want), newer = readSession({ ...doc(), formatVersion: 2 }, want);
  assert.equal(!older.ok && older.code, "saveFormatOlder"); assert.equal(!newer.ok && newer.code, "saveFormatNewer");
  const wrong = readSession(doc({ header: { ...header, projectId: "other" } }), want); assert.equal(!wrong.ok && wrong.code === "invalidValue" && wrong.detail, "projectId");
  const mis = readSession(doc({ header: { ...header, projectHash: "rev:1", engineVersion: "9" } }), want); assert.equal(mis.ok, true); if (mis.ok) assert.deepEqual(mis.notes.map((n) => n.code), ["saveProjectMismatch", "saveEngineMismatch"]);
  for (const members of [[], [{ unitId: H, hp: 2 }, { unitId: H, hp: 2 }], [{ unitId: H, hp: 0 }], [{ unitId: H, hp: 1.5 }]]) assert.equal(readSession(doc({ party: { side: "player", members, bar: null } }), want).ok, false);
  const store = memoryStore(), slot = slotOf(ID), v0 = { kind: "session-save", formatVersion: 0, header, from: S1, to: S2, party: { side: "player", members: [H], hp: { [H]: 2 } } };
  store.files.set(slot, JSON.stringify(v0)); const bare = await readAutosave(store, want); assert.equal(bare !== null && !bare.ok && bare.code, "saveFormatOlder");
  const lift = (row: Readonly<Record<string, unknown>>): Readonly<Record<string, unknown>> => { const p = row["party"]; if (!isObj(p) || !Array.isArray(p["members"]) || !isObj(p["hp"]) || typeof p["side"] !== "string") throw new Error("party"); const hp = p["hp"]; return { ...row, formatVersion: 1, party: { side: p["side"], bar: null, members: p["members"].flatMap((id) => typeof id === "string" && typeof hp[id] === "number" ? [{ unitId: id, hp: hp[id] }] : []) } }; };
  const chains: SaveChains = { ...SAVE_MIGRATIONS, "session-save": { 0: lift } }, moved = await readAutosave(store, want, chains); assert.equal(moved?.ok, true); if (moved !== null && moved.ok) assert.equal(moved.save.party.members[0]?.hp, 2);
  const thrown: SaveChains = { ...SAVE_MIGRATIONS, "session-save": { 0: () => { throw new Error("nope"); } } }, failed = await readAutosave(store, want, thrown); assert.equal(failed !== null && !failed.ok && failed.code, "saveMigrationFailed");
  const settled = settleSession(sessionSave(header, "gone-from", "gone-to", party(2, [{ unitId: H, hp: 2 }, { unitId: "missing", hp: 3 }])), [S1, S2], [H, R], S2);
  assert.equal(settled.to, S2); assert.equal(settled.from, null); assert.deepEqual(settled.party.members, [{ unitId: H, hp: 2 }]); assert.equal(settled.notes.length === 3 && settled.notes.every((n) => n.code === "saveRefDropped"), true);
  assert.deepEqual(atOf(createMatch(open(shopFiles(), settled.from, settled.to, settled.party), 200), H, "player"), [{ c: 0, r: 4 }]);
});
const nook = (open: readonly number[]): ProjectFiles => {
  const files = shopFiles(), mapPath = "maps/map_01JDEM00000000000000000002.json", map = files[mapPath], stagePath = `stages/${S2}.json`, stage = files[stagePath], logic = isObj(map) ? map["logic"] : undefined, cells = isObj(logic) && Array.isArray(logic["terrain"]) ? logic["terrain"] : null;
  if (cells === null || !isObj(map) || !isObj(logic) || !isObj(stage)) throw new Error("nook");
  return { ...files, [mapPath]: { ...map, logic: { ...logic, terrain: cells.map((_, i) => open.includes(i) ? 0 : 1) } }, [stagePath]: { ...stage, enemyPool: { mode: "fixed", entries: [{ unitId: R, at: { c: 1, r: 4 } }] } } };
};
test("step 8 baseline ?scene=shop: two floors joined by stairs, and the readout adds stage changes and the worst post-swap frame", () => {
  const opened = openShop(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); if (opened.docs === null) throw new Error(opened.error); assert.equal(createMatch(opened.docs, 0).sides.contest, false);
  const down = shopFiles()[`stages/${S1}.json`], up = shopFiles()[`stages/${S2}.json`]; if (!isObj(down) || !isObj(up) || !Array.isArray(down["links"]) || !Array.isArray(up["links"])) throw new Error("stairs");
  const a = down["links"][0], b = up["links"][0]; assert.equal(isObj(a) && a["to"], S2); assert.equal(isObj(b) && b["to"], S1);
  const gaps = [16, 16, 40, 61, 16, 16, 30], row = readout({ gaps, elapsedMs: 1000, canvasMb: 1, heapMb: null, dpr: 1, swaps: [2, 5], scene: "shop" });
  assert.equal(row.endsWith("stage changes 2\nworst ms in 3 frames after a swap 61.0"), true); assert.equal(row.includes("over 50 ms 1 of 7"), true); assert.equal(row.startsWith("baseline · Shop stairs (?scene=shop)\n"), true);
  const plain = readout({ gaps, elapsedMs: 1000, canvasMb: 1, heapMb: null, dpr: 1 }); assert.equal(plain.includes("stage changes"), false); assert.equal(plain.includes("after a swap"), false); assert.equal(plain.startsWith("baseline · Skirmish (checkpoint.tileproj)\n"), true);
});
test("step 8b spill: 2 chosen and 1 free spawn, so the second member spills to the nearest free walkable cell (BFS from the arrival cell) and survives an autosave round-trip", async () => {
  const carried = party(20, [{ unitId: H, hp: 20 }, { unitId: R, hp: 2 }]), docs = open(nook([24, 25, 29]), S1, S2, carried), m = createMatch(docs, 200);
  assert.deepEqual(atOf(m, H, m.sides.me), [{ c: 0, r: 4 }]); assert.deepEqual(atOf(m, R, m.sides.me), [{ c: 5, r: 4 }]); assert.deepEqual(m.party().members, carried.members); assert.equal(m.view().note, null);
  const store = memoryStore(), wrote = await writeAutosave(store, header, S1, S2, m.party()), back = await readAutosave(store, want); assert.equal(wrote.ok, true); assert.equal(back?.ok, true); if (back !== null && back.ok) assert.deepEqual(back.save.party.members, carried.members);
});
test("step 8b no room: with no free walkable cell on the stage, the member stays off the board but in the party, with the notPlaced notice and one notice row", async () => {
  const carried = party(20, [{ unitId: H, hp: 20 }, { unitId: R, hp: 2 }]), docs = open(nook([24, 25]), S1, S2, carried), m = createMatch(docs, 200);
  assert.deepEqual(atOf(m, R, m.sides.me), []); assert.deepEqual(docs.bench, [{ unitId: R, hp: 2 }]); assert.deepEqual(m.party().members, carried.members);
  assert.equal(m.world.notices.some((n) => n.code === "notPlaced"), true); assert.equal(m.view().note?.startsWith("Not placed: 1 of your team had no free cell"), true);
  const store = memoryStore(); assert.equal((await writeAutosave(store, header, S1, S2, m.party())).ok, true); const kept = await readAutosave(store, want); assert.equal(kept?.ok, true); if (kept !== null && kept.ok) assert.deepEqual(kept.save.party.members, carried.members);
});
```

### `tests/tools/baseline-page.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/tools/baseline-page.test.ts b/tests/tools/baseline-page.test.ts
index 63db06f..914b319 100644
--- a/tests/tools/baseline-page.test.ts
+++ b/tests/tools/baseline-page.test.ts
@@ -13,7 +13,7 @@ const disk = (at: string, base: string): string[] => { const out: string[] = [];
 const tree = (at: string, base: string): string[] => { const out: string[] = []; for (const name of readdirSync(at)) { const path = join(at, name), rel = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) out.push(...tree(path, rel)); else out.push(rel); } return out; };
 test("baseline page opens the checkpoint project", () => {
   assert.deepEqual(Object.keys(checkpointFiles()).sort(), disk(DIR, "").sort());
-  const opened = openCheckpoint(); assert.equal(opened.error, ""); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
+  const opened = openCheckpoint(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
   const match = createMatch(opened.docs, 0); assert.equal(match.world.grid.cols, 6); assert.equal(match.world.grid.rows, 6); assert.equal(match.sides.contest, true); assert.equal(match.view().outcome, null);
   const page = readFileSync("tools/baseline/page.ts", "utf8"); assert.match(page, /from "\.\.\/play-stage\/page\.ts"/); assert.match(page, /startMatch\(opened\.docs\)/); assert.match(page, /baseline: the checkpoint did not open/); assert.match(page, /prev = -1/); assert.equal((page.match(/requestAnimationFrame/g) ?? []).length, 2);
   const hits = disk("tools/baseline", "tools/baseline").filter((rel) => BAD.test(readFileSync(rel, "utf8"))); assert.deepEqual(hits, []);
```

The whole file at `54d461ce` (38 lines, git blob `914b3190b7d460d7afeb52759e84968a1da5734f`, sha256 `396d7494aa14d5aa5126662bb4a231d0b9ea29b9e58d3ab263167d0e69fa8dba`):

```ts
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { build } from "../../tools/baseline/build.ts";
import { checkpointFiles, openCheckpoint } from "../../tools/baseline/checkpoint.ts";
import { canvasMbOf, framesOf, heapPeakOf, readout } from "../../tools/baseline/readout.ts";
import { createMatch } from "../../tools/play-stage/match.ts";
const DIR = "handback/step-06c-checkpoint/r1/checkpoint.tileproj", GAPS = [16, 17, 16, 18, 16, 30, 16, 17, 55, 16, 16, 17, 16, 16, 16, 17, 16, 16, 16, 20];
const BAD = /JSON\.parse|formatVersion|kind === |tools\/maker|src\/editor|\bfetch\b/;
const disk = (at: string, base: string): string[] => { const out: string[] = []; for (const name of readdirSync(at)) { const path = join(at, name), rel = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) out.push(...disk(path, rel)); else out.push(rel); } return out; };
const tree = (at: string, base: string): string[] => { const out: string[] = []; for (const name of readdirSync(at)) { const path = join(at, name), rel = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) out.push(...tree(path, rel)); else out.push(rel); } return out; };
test("baseline page opens the checkpoint project", () => {
  assert.deepEqual(Object.keys(checkpointFiles()).sort(), disk(DIR, "").sort());
  const opened = openCheckpoint(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
  const match = createMatch(opened.docs, 0); assert.equal(match.world.grid.cols, 6); assert.equal(match.world.grid.rows, 6); assert.equal(match.sides.contest, true); assert.equal(match.view().outcome, null);
  const page = readFileSync("tools/baseline/page.ts", "utf8"); assert.match(page, /from "\.\.\/play-stage\/page\.ts"/); assert.match(page, /startMatch\(opened\.docs\)/); assert.match(page, /baseline: the checkpoint did not open/); assert.match(page, /prev = -1/); assert.equal((page.match(/requestAnimationFrame/g) ?? []).length, 2);
  const hits = disk("tools/baseline", "tools/baseline").filter((rel) => BAD.test(readFileSync(rel, "utf8"))); assert.deepEqual(hits, []);
});
test("baseline readout maths on a fixed frame list", () => {
  assert.deepEqual(framesOf(GAPS), { p50: 16, p95: 55, max: 55, dropped: 2, over50: 1, n: 20 }); assert.deepEqual(framesOf([]), { p50: 0, p95: 0, max: 0, dropped: 0, over50: 0, n: 0 });
  assert.equal(framesOf([25]).dropped, 0); assert.equal(framesOf([50]).over50, 0); assert.equal(framesOf([50]).dropped, 1); assert.equal(framesOf([25.1]).dropped, 1); assert.equal(framesOf([50.1]).over50, 1);
  const bytes = 1170 * 1536 * 4 + 512 * 512 * 4; assert.equal(canvasMbOf([{ width: 1170, height: 1536 }, { width: 512, height: 512 }]), bytes / 1_048_576);
  assert.equal(heapPeakOf(null, undefined), null); assert.equal(heapPeakOf(null, 8 * 1_048_576), 8); assert.equal(heapPeakOf(12, 8 * 1_048_576), 12);
  const early = readout({ gaps: GAPS, elapsedMs: 1000, canvasMb: 1, heapMb: null, dpr: 2 }); assert.equal(early.startsWith("DONE"), false);
  assert.equal(early, "baseline · Skirmish (checkpoint.tileproj)\nframe ms p50 16.0 p95 55.0 max 55.0\ndropped (>25 ms) 2 over 50 ms 1 of 20\ncanvas MB 1.0 · dpr 2.0\nheap MB peak n/a\nGC: n/a (browsers don't expose it)");
  const done = readout({ gaps: GAPS, elapsedMs: 60_000, canvasMb: 1, heapMb: 9.25, dpr: 2 }); assert.equal(done.startsWith("DONE\n"), true); assert.equal(done.includes("heap MB peak 9.3"), true);
});
test("baseline build ships the checkpoint and no maker or editor code", () => {
  const out = mkdtempSync(join(tmpdir(), "s6d-build-")); try {
    build(out, "0".repeat(40)); const html = readFileSync(join(out, "index.html"), "utf8"); assert.equal(html.includes('src="./tools/baseline/page.js"'), true);
    const shipped = tree(out, "").filter((rel) => rel.includes("checkpoint.tileproj/")); const want = disk(DIR, "").map((rel) => `${DIR}/${rel}.js`).sort();
    assert.deepEqual(shipped.sort(), want); assert.deepEqual(tree(out, "").filter((rel) => /editor|tools\/maker|catalogue\.json/.test(rel)), []);
    const page = readFileSync(join(out, "tools/play-stage/page.js"), "utf8"); assert.equal(page.includes("__play"), false); assert.equal(page.includes("dev-only"), false);
    assert.throws(() => build(out, "0".repeat(40)), /not empty/);
  } finally { rmSync(out, { recursive: true, force: true }); }
});
```

### `tests/tools/f2a1-carries.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/tools/f2a1-carries.test.ts b/tests/tools/f2a1-carries.test.ts
index 67b8a8a..cb8819a 100644
--- a/tests/tools/f2a1-carries.test.ts
+++ b/tests/tools/f2a1-carries.test.ts
@@ -50,7 +50,7 @@ test('F2a1 toggles: the On option\'s aria-label is "{label}: On", matching Off\'
   assert.deepEqual(labels(seg("On your team", true, "t:team")), [["false", "On your team: Off"], ["true", "On your team: On"]]);
   const { host, io } = await demo("f2a1seg");
   const view = stageScreen(STAGE, await stageClick("s:view", STAGE, host, io));
-  assert.deepEqual(labels(view).map(([, name]) => name), ["Grid lines: Off", "Grid lines: On"]);
+  assert.deepEqual(labels(view).map(([, name]) => name), ["Grid lines: Off", "Grid lines: On", "Simple blocks: Off", "Simple blocks: On"]);
   const smokes = ["s6a-win-rules", "s6c-checkpoint"].map((name) => readFileSync(join(root, "handoff/steps/tests", name, "smoke.mjs"), "utf8"));
   assert.deepEqual(smokes.map((text) => text.split('[aria-label="On your team: On"]').length - 1), [3, 4]);
   assert.equal(smokes.some((text) => text.includes('[aria-label="On your team"]')), false);
```

The whole file at `54d461ce` (88 lines, git blob `cb8819abd3aac06f54ca706537b9d570374d7f2e`, sha256 `00dd70815b103da45cf7eba8cb6d4e98859fc808d80288f2dce742f144d943ed`):

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { budgetsRow, budgetsTap } from "../../tools/maker/budgets.ts";
import { ICON_NAMES, icon, thumb } from "../../tools/maker/icons.ts";
import { levelsSection } from "../../tools/maker/levels.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { bindStage, stageClick, stageScreen, type Host } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { bindUnits, openUnit, unitPage } from "../../tools/maker/units.ts";
import { knobWidget, seg } from "../../tools/maker/widgets.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001";
const ARCHER = "unit_01JDAN00000000000000000002";
const NOW = "2026-11-27T00:00:00.000Z";
const BUDGETS = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>';
const css = readFileSync(join(root, "tools/maker/app.css"), "utf8");
const readDir = (rel: string): Record<string, string> => {
  const out: Record<string, string> = {};
  const walk = (at: string, base: string): void => {
    for (const name of readdirSync(at)) {
      const path = join(at, name);
      const next = base === "" ? name : `${base}/${name}`;
      if (statSync(path).isDirectory()) walk(path, next);
      else out[next] = readFileSync(path, "utf8");
    }
  };
  walk(join(root, rel), "");
  return out;
};
const DEMO = readDir("fixtures/demo.tileproj");
const labels = (html: string): string[][] => [...html.matchAll(/class="seg-opt" aria-pressed="(true|false)" aria-label="([^"]*)"/g)].map((hit) => [hit[1] ?? "", hit[2] ?? ""]);
async function demo(id: string): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(DEMO);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) throw new Error("demo");
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(DEMO)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  return { host: { files: DEMO, rev: storedRev(parsed.files), readOnly: false, banner: null, dirty: false }, io };
}

test('F2a1 toggles: the On option\'s aria-label is "{label}: On", matching Off\'s "{label}: Off" (UX 16:45), on every framed-pill toggle, and the 7 smoke lines read the new label', async () => {
  assert.deepEqual(labels(knobWidget({ id: "wipe", label: "Wipe wins", type: "toggle" }, false)), [["true", "Wipe wins: Off"], ["false", "Wipe wins: On"]]);
  assert.deepEqual(labels(knobWidget({ id: "wipe", label: "Wipe wins", type: "toggle" }, true)), [["false", "Wipe wins: Off"], ["true", "Wipe wins: On"]]);
  assert.deepEqual(labels(seg("On your team", true, "t:team")), [["false", "On your team: Off"], ["true", "On your team: On"]]);
  const { host, io } = await demo("f2a1seg");
  const view = stageScreen(STAGE, await stageClick("s:view", STAGE, host, io));
  assert.deepEqual(labels(view).map(([, name]) => name), ["Grid lines: Off", "Grid lines: On", "Simple blocks: Off", "Simple blocks: On"]);
  const smokes = ["s6a-win-rules", "s6c-checkpoint"].map((name) => readFileSync(join(root, "handoff/steps/tests", name, "smoke.mjs"), "utf8"));
  assert.deepEqual(smokes.map((text) => text.split('[aria-label="On your team: On"]').length - 1), [3, 4]);
  assert.equal(smokes.some((text) => text.includes('[aria-label="On your team"]')), false);
});

test("F2a1 dead CSS: app.css has no .card.new (no markup uses it since F1); the picked .choice rule stays as it was", () => {
  assert.equal(css.includes(".card.new"), false);
  const picked = css.split("\n").filter((line) => line.startsWith('.choice[aria-pressed="true"] {'));
  assert.deepEqual(picked, ['.choice[aria-pressed="true"] { background: var(--accent-soft); border: 2px solid var(--accent); }']);
});

test("F2a1 Budgets icon: UX's budgets line icon (shot f02) leads the Budgets row's button; the button's words, its act and the four aria-hidden meters are unchanged", () => {
  assert.equal(icon("budgets"), BUDGETS);
  assert.ok(ICON_NAMES.includes("budgets"));
  const shut = budgetsRow(DEMO);
  assert.ok(shut.includes(`<button type="button" class="btn ghost stage-row" data-act="budgets" aria-expanded="false">${BUDGETS}Budgets: all good</button>`));
  budgetsTap(() => undefined);
  const open = budgetsRow(DEMO);
  budgetsTap(() => undefined);
  assert.equal((open.match(/<meter [^>]*aria-hidden="true"><\/meter>/g) ?? []).length, 4);
  assert.equal(open.split('aria-hidden="true"').length - 1, 5);
  assert.ok(open.includes(`aria-expanded="true">${BUDGETS}Budgets: all good</button>`));
});

test("F2a1 placements (F1 carry F-b): the stage error state's Back has the back icon, the unit page's rename button has the edit icon, and the read-only levels card has the levels thumb", async () => {
  const { host } = await demo("f2a1fb");
  const broken = stageScreen("stage_01JDAS0000000000000000NONE", host);
  assert.ok(broken.startsWith(`<header class="topbar"><button type="button" class="btn ghost" data-act="s:back">${icon("back")}Back</button><h1>Stage</h1></header>`));
  bindUnits("f2a1fb");
  openUnit(ARCHER);
  assert.match(unitPage(DEMO, false, null), new RegExp(`data-act="u:rename">${icon("edit").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^<]+</button>`));
  assert.equal(unitPage(DEMO, true, null).includes('data-act="u:rename"'), false);
  assert.ok(levelsSection(DEMO, true).includes(`<div class="card">${thumb("levels")}<p>Made with a newer TileEngine. Open only.</p></div>`));
  assert.ok(levelsSection(DEMO, false).includes(`<div class="card">${thumb("levels")}`));
});
```

### `tests/tools/f3a-pictures.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/tools/f3a-pictures.test.ts b/tests/tools/f3a-pictures.test.ts
index 5046ecc..079b1eb 100644
--- a/tests/tools/f3a-pictures.test.ts
+++ b/tests/tools/f3a-pictures.test.ts
@@ -36,8 +36,8 @@ test("tile size: map.tile, then settings.tileSize, then DSK A3's 16 (the demo ha
   assert.deepEqual(cellOf(settings(48), { tile: { w: 32, h: 24 } }), { w: 32, h: 24, from: "map" });
   assert.deepEqual(cellOf(settings(48), { tile: null }), { w: 48, h: 48, from: "settings" });
   assert.deepEqual(cellOf(settings(0), { tile: { w: 32 } }), { w: 16, h: 16, from: "fallback" });
-  for (const dir of ["fixtures", "data/templates"]) assert.deepEqual(cellOf(read(dir, "project.json"), read(dir, MAP)), { w: 16, h: 16, from: "fallback" }, dir);
-  assert.deepEqual(readdirSync(join(ROOT, "data/templates/demo.tileproj")).includes("assets"), false);
+  assert.deepEqual(cellOf(read("fixtures", "project.json"), read("fixtures", MAP)), { w: 16, h: 16, from: "fallback" });
+  assert.deepEqual(cellOf(read("data/templates", "project.json"), read("data/templates", MAP)), { w: 32, h: 32, from: "settings" });
 });
 test("no pictures: the demo's Test is today's (16 px cells, today's placeholder pixels and layers, nothing to load)", () => {
   const docs = demoDocs(), play = createPlay(docs), scene = play.scene();
@@ -79,7 +79,7 @@ test("maker map: cells draw tile and sprite pictures scaled to the 48 px cell, t
 test("templates are binary-safe: the build copies a picture byte for byte, and a new project writes it as bytes before project.json", async () => {
   const src = mkdtempSync(join(tmpdir(), "f3a-src-")), out = mkdtempSync(join(tmpdir(), "f3a-out-"));
   for (const dir of ["src", "tools", "data", "fixtures", "behaviour-library"]) cpSync(join(ROOT, dir), join(src, dir), { recursive: true });
-  mkdirSync(join(src, "data/templates/demo.tileproj/assets"));
+  mkdirSync(join(src, "data/templates/demo.tileproj/assets"), { recursive: true });
   cpSync(join(ROOT, "fixtures/pictures/tiles-32.png"), join(src, `data/templates/demo.tileproj/assets/${T}.png`));
   build(out, "a".repeat(40), src);
   const stamp = readdirSync(join(out, "maker")).find((n) => n !== "index.html") ?? "", key = `templates/demo.tileproj/assets/${T}.png`;
```

The whole file at `54d461ce` (93 lines, git blob `079b1eb95def73c760846938681ef461bb96ad13`, sha256 `6c734f45b229ea567ff64bcafd8ed79fa01b3f5a604d962ad02637240357e0ed`):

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
  assert.deepEqual(cellOf(read("fixtures", "project.json"), read("fixtures", MAP)), { w: 16, h: 16, from: "fallback" });
  assert.deepEqual(cellOf(read("data/templates", "project.json"), read("data/templates", MAP)), { w: 32, h: 32, from: "settings" });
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
  mkdirSync(join(src, "data/templates/demo.tileproj/assets"), { recursive: true });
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

### `tests/tools/f4a-tools.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/tools/f4a-tools.test.ts b/tests/tools/f4a-tools.test.ts
index f983152..406b290 100644
--- a/tests/tools/f4a-tools.test.ts
+++ b/tests/tools/f4a-tools.test.ts
@@ -110,7 +110,7 @@ test("F4a Objects: Stairs, Door, Gate with no swatch, disabled with one line whe
 test("F4a More: Background art, View (Grid lines on/off), Start new in danger, Resize (cols×rows), Rename; read-only keeps the first two; each row closes More and hands on to today's sheet", async () => {
   const { host, io } = await open("f4amore", DEMO);
   let out = await step("s:tool:more", host, io);
-  assert.deepEqual(rows(stageScreen(STAGE, out)), [["art", "Background art", "", ""], ["view", "View", "Grid lines on", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
+  assert.deepEqual(rows(stageScreen(STAGE, out)), [["art", "Background art", "", ""], ["view", "View", "Grid lines on · Simple blocks off", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
   const map = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}").mapRef;
   const then: (readonly string[] | undefined)[] = [];
   for (const name of ["art", "view", "fresh", "resize", "rename"]) then.push((await step(`s:more:${name}`, out, io)).then);
@@ -118,7 +118,7 @@ test("F4a More: Background art, View (Grid lines on/off), Start new in danger, R
   assert.equal(stageScreen(STAGE, out).includes('class="tool-sheet"'), false);
   out = await step("s:grid", out, io);
   out = await step("s:tool:more", out, io);
-  assert.equal(rows(stageScreen(STAGE, out))[1]?.[2], "Grid lines off");
+  assert.equal(rows(stageScreen(STAGE, out))[1]?.[2], "Grid lines off · Simple blocks off");
   const ro = await open("f4aro", DEMO, true);
   out = await step("s:tool:more", ro.host, ro.io);
   assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["art", "view"]);
```

The whole file at `54d461ce` (146 lines, git blob `406b2908e00d8d73367648562cbdd221ce9e06dd`, sha256 `d41d9fddd5e16fb7ba003dd99f32dc29220f9d2b0c2021b9d7c2f38081d7acf7`):

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { rulesAct, rulesShut } from "../../tools/maker/rules-panel.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { toolBar } from "../../tools/maker/tool-bar.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001";
const OTHER = "stage_01JDAS00000000000000000077";
const MAP = "maps/map_01JDAM00000000000000000001.json";
const NOW = "2026-12-05T00:00:00.000Z";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name);
  const next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const DEMO: Record<string, string> = readDir(join(root, "fixtures/demo.tileproj"));
function twoStages(): Record<string, string> {
  const project = JSON.parse(DEMO["project.json"] ?? "{}");
  project.project.stages.push(OTHER);
  const stage = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}");
  return { ...DEMO, "project.json": JSON.stringify(project), [`stages/${OTHER}.json`]: JSON.stringify({ ...stage, id: OTHER, name: "Cellar" }) };
}
async function open(id: string, files: Record<string, string>, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  rulesShut();
  return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
}
const tools = (html: string): string[][] => [...html.matchAll(/class="tool" data-act="s:tool:(\w+)" aria-pressed="(\w+)"( disabled)?/g)].map((m) => [m[1] ?? "", m[2] ?? "", m[3] === undefined ? "" : "off"]);
const picks = (html: string): string[][] => [...html.matchAll(/class="pick" data-act="s:(?:paint|aim):([\w-]+)" aria-pressed="(\w+)"( disabled)?>(?:<span class="sw t-(\w+)"><\/span>)?([^<]+)/g)].map((m) => [m[5] ?? "", m[2] ?? "", m[4] ?? "", m[3] === undefined ? "" : "off"]);
const rows = (html: string): string[][] => [...html.matchAll(/class="list-row( danger)?" data-act="s:more:(\w+)">.*?<span class="grow">([^<]+)<\/span>(?:<span class="meta">([^<]+)<\/span>)?/g)].map((m) => [m[2] ?? "", m[3] ?? "", m[4] ?? "", m[1] === undefined ? "" : "danger"]);
const cellOf = (html: string, tile: string): string => html.match(new RegExp(`data-act="s:cell:(\\d+,\\d+)" data-tile="${tile}"`))?.[1] ?? "none";
const unitCell = (html: string): string => html.match(/data-act="s:cell:(\d+,\d+)"[^>]*aria-label="[^"]*, NPC"/)?.[1] ?? "none";
const step = async (act: string, host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => stageClick(act, STAGE, host, io);

test("F4a bar: the top bar is ☰, the stage switcher and ▶ Test only; four equal tools Paint, Objects, Rules, More sit at the bottom, none open; read-only disables Paint and Objects; Rules is marked while its sheet is up", async () => {
  const { host, io } = await open("f4abar", DEMO);
  const html = stageScreen(STAGE, host);
  const top = html.slice(0, html.indexOf("</header>"));
  assert.deepEqual([...top.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["m:menu", "m:switch", "s:test"]);
  assert.deepEqual(tools(html), [["paint", "false", ""], ["objects", "false", ""], ["rules", "false", ""], ["more", "false", ""]]);
  assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Objects", "Rules", "More"]);
  assert.deepEqual(tools(toolBar(null, true)).map((t) => t[2]), ["off", "off", "", ""]);
  const rules = await step("s:tool:rules", host, io);
  assert.deepEqual(rules.then, ["r:open"]);
  await rulesAct("r:open", STAGE, host, { ...io, bytes: () => new Uint8Array(16) });
  assert.deepEqual(tools(stageScreen(STAGE, host)).map((t) => t[1]), ["false", "false", "true", "false"]);
  rulesShut();
});

test("F4a Paint: chips from the terrain list with the cell's t-tone swatch; nothing picked → a tile tap does nothing; a pick then taps paint, the last line reads Painting X · Tap more tiles, no dock chip and no Undo chip while open; tapping Paint again commits like Done", async () => {
  const { host, io } = await open("f4apaint", DEMO);
  let out: StageOut = await step("s:tool:paint", host, io);
  let html = stageScreen(STAGE, out);
  assert.deepEqual(picks(html), [["Floor", "false", "floor", ""], ["Water", "false", "water", ""], ["Wall block", "false", "wall", ""]]);
  assert.match(html, /<h2>Paint<\/h2>.*<p class="sub">Pick a ground, then tap tiles\.<\/p>/);
  const floor = cellOf(html, "floor");
  out = await step(`s:cell:${floor}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes("Add here"), html.includes('class="cell t-floor on"'), out.dirty], [false, false, false]);
  out = await step("s:paint:water", out, io);
  out = await step(`s:cell:${floor}`, out, io);
  html = stageScreen(STAGE, out);
  assert.equal(cellOf(html, "water"), floor);
  assert.deepEqual(picks(html).map((p) => p[1]), ["false", "true", "false"]);
  assert.match(html, /<p class="sub" role="status">Painting Water · Tap more tiles<\/p><\/div><nav/);
  assert.deepEqual([html.includes('class="dock"'), html.includes("undo-chip"), html.includes("Add here"), out.dirty], [false, false, false, true]);
  out = await step("s:tool:paint", out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes('class="tool-sheet"'), html.includes("undo-chip"), out.dirty, out.rev > host.rev], [false, true, false, true]);
  assert.match(out.files[MAP] ?? "", /water/);
  out = await step("s:undo", out, io);
  assert.equal(cellOf(stageScreen(STAGE, out), "floor"), floor);
});

test("F4a Objects: Stairs, Door, Gate with no swatch, disabled with one line when there's no other stage; a picked type on a tile that can't take a link notes Can't link here; on a free tile Goes-to opens with no Add-here, and after saving Objects stays open with the pick cleared", async () => {
  const one = await open("f4aone", DEMO);
  let html = stageScreen(STAGE, await step("s:tool:objects", one.host, one.io));
  assert.deepEqual(picks(html), [["Stairs", "false", "", "off"], ["Door", "false", "", "off"], ["Gate", "false", "", "off"]]);
  assert.match(html, /<p class="sub">Add a second stage to link to\.<\/p>/);
  const { host, io } = await open("f4aobj", twoStages());
  let out = await step("s:tool:objects", host, io);
  out = await step("s:aim:door", out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual(picks(html).map((p) => `${p[1]}${p[3]}`), ["false", "true", "false"]);
  out = await step(`s:cell:${unitCell(html)}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes('<p class="sub">Can&#39;t link here</p>'), html.includes("goes to")], [true, false]);
  out = await step(`s:cell:${cellOf(html, "floor")}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes("<h2>Door goes to</h2>"), html.includes("Add here"), picks(html).map((p) => p[1]).includes("true")], [true, false, false]);
  out = await step(`s:to:${OTHER}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes('data-sheet="objects"'), html.includes("goes to"), picks(html).map((p) => p[1]).includes("true")], [true, false, false]);
  assert.match(out.files[`stages/${STAGE}.json`] ?? "", /"type":"door"/);
});

test("F4a More: Background art, View (Grid lines on/off), Start new in danger, Resize (cols×rows), Rename; read-only keeps the first two; each row closes More and hands on to today's sheet", async () => {
  const { host, io } = await open("f4amore", DEMO);
  let out = await step("s:tool:more", host, io);
  assert.deepEqual(rows(stageScreen(STAGE, out)), [["art", "Background art", "", ""], ["view", "View", "Grid lines on · Simple blocks off", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
  const map = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}").mapRef;
  const then: (readonly string[] | undefined)[] = [];
  for (const name of ["art", "view", "fresh", "resize", "rename"]) then.push((await step(`s:more:${name}`, out, io)).then);
  assert.deepEqual(then, [["b:open"], ["s:view"], ["s:fresh"], [`r:menu:map:${map}`, "r:resize"], [`r:menu:stage:${STAGE}`, "r:rename"]]);
  assert.equal(stageScreen(STAGE, out).includes('class="tool-sheet"'), false);
  out = await step("s:grid", out, io);
  out = await step("s:tool:more", out, io);
  assert.equal(rows(stageScreen(STAGE, out))[1]?.[2], "Grid lines off · Simple blocks off");
  const ro = await open("f4aro", DEMO, true);
  out = await step("s:tool:more", ro.host, ro.io);
  assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["art", "view"]);
});

test("F4a switching: a tool switch or Rules commits open painting like Done; a tool never opens Add-here on top of itself; with no tool, a tile tap opens today's Add-here sheet", async () => {
  const { host, io } = await open("f4aswitch", DEMO);
  let out = await step("s:tool:paint", host, io);
  out = await step("s:paint:water", out, io);
  const floor = cellOf(stageScreen(STAGE, out), "floor");
  out = await step(`s:cell:${floor}`, out, io);
  out = await step("s:tool:more", out, io);
  assert.deepEqual([out.dirty, out.rev > host.rev, stageScreen(STAGE, out).includes('data-sheet="more"')], [false, true, true]);
  out = await step("s:tool:paint", out, io);
  out = await step("s:paint:floor", out, io);
  out = await step(`s:cell:${floor}`, out, io);
  const rules = await step("s:tool:rules", out, io);
  assert.deepEqual([rules.then, rules.dirty, stageScreen(STAGE, rules).includes('class="tool-sheet"')], [["r:open"], false, false]);
  out = await step("s:tool:more", rules, io);
  out = await step(`s:cell:${floor}`, out, io);
  assert.equal(stageScreen(STAGE, out).includes("Add here"), false);
  out = await step("s:tool:more", out, io);
  out = await step(`s:cell:${floor}`, out, io);
  assert.equal(stageScreen(STAGE, out).includes("<h2>Add here</h2>"), true);
});
```

### `tests/tools/link-markers.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/tools/link-markers.test.ts b/tests/tools/link-markers.test.ts
index 0dba863..fcb70c4 100644
--- a/tests/tools/link-markers.test.ts
+++ b/tests/tools/link-markers.test.ts
@@ -9,7 +9,7 @@ import { sourceOf } from "../../tools/play-stage/looks.ts";
 import { createMatch } from "../../tools/play-stage/match.ts";
 const opaque = (id: string): number => { const px = pixelsOf(id); if (px === undefined) return -1; let n = 0; for (let i = 3; i < px.data.length; i += 4) if ((px.data[i] ?? 0) > 0) n += 1; return n; };
 test("step 9c link markers: the shop's stairs at c1,r4 draw a marker above the floor and below the units, and it stays on while a unit is selected", () => {
-  const opened = openShop(); assert.equal(opened.error, ""); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
+  const opened = openShop(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
   const m = createMatch(opened.docs), fit = fitView(390 * 3, 600 * 3, m.world.grid.cols, TILE, TILE), cam = snapCamera(0, 0, fit.s);
   const link = createSceneLink(sourceOf((id) => m.pixels(id))), at = toDevice(TILE, 4 * TILE, cam, fit);
   const draw = (): ReturnType<typeof chunkedList>["cmds"] => chunkedList(link.scene(m.scene(), { tMs: 0, stepMs: 10 }), fit, cam, 0, 10).cmds;
```

The whole file at `54d461ce` (26 lines, git blob `fcb70c4afeab1076f7c15b22bf0f9da1cf5b348f`, sha256 `a453efe68e2756c85e8a9a3f9aaa2c512b76a353379824b02ca67ca6b398035d`):

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { toDevice } from "../../src/runtime/render/camera.ts";
import { chunkedList, fitView, snapCamera } from "../../src/runtime/render/index.ts";
import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
import { openShop } from "../../tools/baseline/checkpoint.ts";
import { pixelsOf, TILE } from "../../tools/play-stage/board.ts";
import { sourceOf } from "../../tools/play-stage/looks.ts";
import { createMatch } from "../../tools/play-stage/match.ts";
const opaque = (id: string): number => { const px = pixelsOf(id); if (px === undefined) return -1; let n = 0; for (let i = 3; i < px.data.length; i += 4) if ((px.data[i] ?? 0) > 0) n += 1; return n; };
test("step 9c link markers: the shop's stairs at c1,r4 draw a marker above the floor and below the units, and it stays on while a unit is selected", () => {
  const opened = openShop(); assert.equal(opened.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}'); assert.notEqual(opened.docs, null); if (opened.docs === null) return;
  const m = createMatch(opened.docs), fit = fitView(390 * 3, 600 * 3, m.world.grid.cols, TILE, TILE), cam = snapCamera(0, 0, fit.s);
  const link = createSceneLink(sourceOf((id) => m.pixels(id))), at = toDevice(TILE, 4 * TILE, cam, fit);
  const draw = (): ReturnType<typeof chunkedList>["cmds"] => chunkedList(link.scene(m.scene(), { tMs: 0, stepMs: 10 }), fit, cam, 0, 10).cmds;
  const marker = (cmds: ReturnType<typeof draw>): typeof cmds => cmds.filter((c) => c.sheet === "play:link-stairs" && c.band === "fxGround" && c.dx === at.x && c.dy === at.y);
  const idle = m.scene(); assert.equal(idle.overlays, m.scene().overlays); assert.equal(marker(draw()).length, 1);
  const hero = m.world.units.all().find((u) => u.alive && u.at.c === 0 && u.at.r === 4); assert.notEqual(hero, undefined); if (hero === undefined) return;
  m.intend({ type: "SelectUnit", unitId: hero.id }); assert.ok(m.reach.length > 0);
  const over = m.scene().overlays, last = over[over.length - 1];
  assert.equal(last?.sheet.id, "play:link-stairs"); assert.equal(last?.band, "fxGround"); assert.equal(last?.x, TILE); assert.equal(last?.y, 4 * TILE);
  assert.equal(marker(draw()).length, 1);
  const stairs = opaque("play:link-stairs"); assert.ok(stairs > 20 && stairs < 256);
  assert.ok(opaque("play:link-door") > 0 && opaque("play:link-gate") > 0 && opaque("play:link-link") > 0);
  assert.equal(pixelsOf("play:link-nope"), undefined);
});
```

### `tests/tools/play-stage-source.test.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tests/tools/play-stage-source.test.ts b/tests/tools/play-stage-source.test.ts
index f3f66ec..7356933 100644
--- a/tests/tools/play-stage-source.test.ts
+++ b/tests/tools/play-stage-source.test.ts
@@ -23,7 +23,12 @@ const sha = (v: unknown): string => createHash("sha256").update(JSON.stringify(v
 const slug = (text: string): string => text.replaceAll("unit_01JDAN00000000000000000001", "knight").replaceAll("unit_01JDAN00000000000000000002", "archer").replaceAll("unit_01JDAN00000000000000000003", "cleric").replaceAll("unit_01JDAN00000000000000000004", "wolf").replaceAll("unit_01JDAN00000000000000000005", "villager").replaceAll("unit_01JDAN00000000000000000006", "crate").replaceAll("unit_01JDAN00000000000000000007", "merchant");
 function readDir(rel: string): Record<string, string> {
   const out: Record<string, string> = {}, walk = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) walk(path, next); else out[next] = readFileSync(path, "utf8"); } };
-  walk(join(root, rel), ""); return out;
+  walk(join(root, rel), "");
+  return Object.fromEntries(Object.entries(out).filter(([path]) => path.endsWith(".json")));
+}
+async function pictures(store: ReturnType<typeof memoryStore>, id: string): Promise<void> {
+  const dir = join(root, "data/templates/demo.tileproj/assets");
+  for (const name of readdirSync(dir)) await store.writeBytes(`${prefix(id)}assets/${name}`, readFileSync(join(dir, name)));
 }
 function readJson(rel: string): Record<string, unknown> {
   return Object.fromEntries(Object.entries(readDir(rel)).map(([path, text]) => [path, JSON.parse(text) as unknown]));
@@ -32,7 +37,7 @@ test("openProject on a saved demo has no demo dressing and the empty template pl
   const saved = openProject(readJson("data/templates/demo.tileproj"));
   assert.equal(saved.docs?.looks.canopy.length, 0); assert.equal(saved.docs?.looks.braziers.length, 0);
   const empty = openProject(readJson("data/templates/empty.tileproj"));
-  assert.equal(empty.docs === null, false); assert.equal(empty.error, "");
+  assert.equal(empty.docs === null, false); assert.equal(empty.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}');
   const demo = openBundled();
   assert.deepEqual(demo.docs?.looks.canopy, DEMO_LOOKS.canopy); assert.deepEqual(demo.docs?.looks.braziers, DEMO_LOOKS.braziers);
   const staged = openProject(loadFixture(), "stage_01JDAS00000000000000000001");
@@ -49,6 +54,7 @@ test("test-launch: Empty stays in the maker", async () => {
 test("test-launch: start throws, maker stays", async () => {
   const id = "project_01JDAP00000000000000000001", store = memoryStore(), stored = readDir("data/templates/demo.tileproj");
   for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
+  await pictures(store, id);
   const pushed: string[] = [], loc = globalThis as { history?: { pushState(state: null, title: string, url: string): void } }, prev = loc.history;
   loc.history = { pushState(_state, _title, url) { pushed.push(url); } };
   try {
@@ -60,6 +66,7 @@ test("test-launch: start throws, maker stays", async () => {
 test("test-launch: save fails, no launch", async () => {
   const id = "project_01JDAP00000000000000000001", store = memoryStore(), stored = readDir("data/templates/demo.tileproj");
   for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
+  await pictures(store, id);
   const next = { ...stored, "project.json": stored["project.json"]?.replace("\"name\": \"Demo\"", "\"name\": \"Demo 2\"") ?? "" };
   store.failOn(`${prefix(id)}project.json.tmp`);
   let started = false;
@@ -79,6 +86,7 @@ test("an unreadable project shows the error and does not launch the demo", async
 test("Test on the demo template matches the parity golden and leaves the folder byte-identical", async () => {
   const id = "project_01JDAP00000000000000000001", store = memoryStore(), stored = readDir("data/templates/demo.tileproj");
   for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
+  await pictures(store, id);
   const before = [...store.files.entries()].sort(([a], [b]) => (a < b ? -1 : 1));
   const got = await launchTest({ store, id, stored, next: stored, rev: 1, from: "project", now: NOW, start(docs) {
     const input = docsToInput(docs).input, win = installOne(WIN_CONDITION, {}).out, budget = installOne(ACTION_BUDGET, {}).out;
```

The whole file at `54d461ce` (101 lines, git blob `735693385a675edaed94d01cfa85d1dfe59648e9`, sha256 `2a11d8c5910bbc1d15b6ce70aa7f2711d1094622c44ad952e08561ffef91a105`):

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { WIN_CONDITION, wipeRule } from "../../src/rules/battle/index.ts";
import { installOne } from "../../src/rules/behaviours/index.ts";
import { ACTION_BUDGET } from "../../src/rules/turns/action-budget.ts";
import { botAbilityPriority } from "../../src/rules/turns/bot-ability-priority.ts";
import { createWorld, runMatch, snapshot } from "../../src/sim/index.ts";
import { stageScreen } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { launchTest, openSaved } from "../../tools/maker/test-launch.ts";
import { docsToInput } from "../../tools/play-stage/load.ts";
import { DEMO_LOOKS } from "../../tools/play-stage/looks.ts";
import { openBundled, openProject } from "../../tools/play-stage/project.ts";
import { loadFixture } from "./demo-fixture.ts";
const NOW = "2026-11-19T00:00:00.000Z";
const root = fileURLToPath(new URL("../..", import.meta.url));
const sha = (v: unknown): string => createHash("sha256").update(JSON.stringify(v)).digest("hex");
const slug = (text: string): string => text.replaceAll("unit_01JDAN00000000000000000001", "knight").replaceAll("unit_01JDAN00000000000000000002", "archer").replaceAll("unit_01JDAN00000000000000000003", "cleric").replaceAll("unit_01JDAN00000000000000000004", "wolf").replaceAll("unit_01JDAN00000000000000000005", "villager").replaceAll("unit_01JDAN00000000000000000006", "crate").replaceAll("unit_01JDAN00000000000000000007", "merchant");
function readDir(rel: string): Record<string, string> {
  const out: Record<string, string> = {}, walk = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) walk(path, next); else out[next] = readFileSync(path, "utf8"); } };
  walk(join(root, rel), "");
  return Object.fromEntries(Object.entries(out).filter(([path]) => path.endsWith(".json")));
}
async function pictures(store: ReturnType<typeof memoryStore>, id: string): Promise<void> {
  const dir = join(root, "data/templates/demo.tileproj/assets");
  for (const name of readdirSync(dir)) await store.writeBytes(`${prefix(id)}assets/${name}`, readFileSync(join(dir, name)));
}
function readJson(rel: string): Record<string, unknown> {
  return Object.fromEntries(Object.entries(readDir(rel)).map(([path, text]) => [path, JSON.parse(text) as unknown]));
}
test("openProject on a saved demo has no demo dressing and the empty template plays", () => {
  const saved = openProject(readJson("data/templates/demo.tileproj"));
  assert.equal(saved.docs?.looks.canopy.length, 0); assert.equal(saved.docs?.looks.braziers.length, 0);
  const empty = openProject(readJson("data/templates/empty.tileproj"));
  assert.equal(empty.docs === null, false); assert.equal(empty.error, 'tileSizeDefault project.json#/project/settings/tileSize {"used":16}');
  const demo = openBundled();
  assert.deepEqual(demo.docs?.looks.canopy, DEMO_LOOKS.canopy); assert.deepEqual(demo.docs?.looks.braziers, DEMO_LOOKS.braziers);
  const staged = openProject(loadFixture(), "stage_01JDAS00000000000000000001");
  const stage = staged.docs?.stage; assert.equal(typeof stage === "object" && stage !== null && "id" in stage && stage.id, "stage_01JDAS00000000000000000001");
});
test("test-launch: Empty stays in the maker", async () => {
  const id = "project_01JDEM00000000000000000001", store = memoryStore(), stored = readDir("data/templates/empty.tileproj");
  for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
  let started = false;
  const got = await launchTest({ store, id, stored, next: stored, rev: storedRev(readJson("data/templates/empty.tileproj")), from: "project", now: NOW, start() { started = true; } });
  assert.equal(started, false); assert.equal(got.ok, false); if (got.ok) return;
  assert.equal(got.lines[0], "Place a unit on this stage to test it.");
});
test("test-launch: start throws, maker stays", async () => {
  const id = "project_01JDAP00000000000000000001", store = memoryStore(), stored = readDir("data/templates/demo.tileproj");
  for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
  await pictures(store, id);
  const pushed: string[] = [], loc = globalThis as { history?: { pushState(state: null, title: string, url: string): void } }, prev = loc.history;
  loc.history = { pushState(_state, _title, url) { pushed.push(url); } };
  try {
    const got = await launchTest({ store, id, stored, next: stored, rev: storedRev(readJson("data/templates/demo.tileproj")), from: "project", now: NOW, start() { throw new Error("play: seed"); } });
    assert.equal(got.ok, false); if (got.ok) return;
    assert.equal(got.lines[0], "Stage 1 has no seed yet, so it can't be played"); assert.deepEqual(pushed, []);
  } finally { if (prev === undefined) delete loc.history; else loc.history = prev; }
});
test("test-launch: save fails, no launch", async () => {
  const id = "project_01JDAP00000000000000000001", store = memoryStore(), stored = readDir("data/templates/demo.tileproj");
  for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
  await pictures(store, id);
  const next = { ...stored, "project.json": stored["project.json"]?.replace("\"name\": \"Demo\"", "\"name\": \"Demo 2\"") ?? "" };
  store.failOn(`${prefix(id)}project.json.tmp`);
  let started = false;
  const got = await launchTest({ store, id, stored, next, rev: storedRev(readJson("data/templates/demo.tileproj")), from: "project", now: NOW, start() { started = true; } });
  assert.equal(started, false); assert.equal(got.ok, false); if (got.ok) return;
  assert.match(got.lines[0] ?? "", /Couldn't save/); assert.equal(store.files.get(`${prefix(id)}project.json`), stored["project.json"]);
  const html = stageScreen("stage_01JDAS00000000000000000001", { files: stored, rev: storedRev(readJson("data/templates/demo.tileproj")), readOnly: false, banner: got.lines[0] ?? null, dirty: true });
  assert.match(html, /Couldn(?:'|&#39;)t save/); assert.match(html, /data-act="s:test"/); assert.equal(html.includes("openBundled"), false);
});
test("an unreadable project shows the error and does not launch the demo", async () => {
  const store = memoryStore(); await store.write(`${prefix("bad")}project.json`, "{");
  let started = false;
  const got = await openSaved({ store, id: "bad", from: "project", start() { started = true; } });
  assert.equal(started, false); assert.equal(got.ok, false); if (got.ok) return;
  assert.match(got.lines[0] ?? "", /Can't open/); assert.equal(got.lines.join(" ").includes("knight"), false);
});
test("Test on the demo template matches the parity golden and leaves the folder byte-identical", async () => {
  const id = "project_01JDAP00000000000000000001", store = memoryStore(), stored = readDir("data/templates/demo.tileproj");
  for (const [path, text] of Object.entries(stored)) await store.write(`${prefix(id)}${path}`, text);
  await pictures(store, id);
  const before = [...store.files.entries()].sort(([a], [b]) => (a < b ? -1 : 1));
  const got = await launchTest({ store, id, stored, next: stored, rev: 1, from: "project", now: NOW, start(docs) {
    const input = docsToInput(docs).input, win = installOne(WIN_CONDITION, {}).out, budget = installOne(ACTION_BUDGET, {}).out;
    if (win === null || budget === null) throw new Error("parity: rules");
    const world = createWorld(input);
    const result = runMatch(world, { sides: ["player", "wolves"], ai: botAbilityPriority({ actionsPerTurn: budget.actionsPerTurn, setup: docs.rules }), victory: wipeRule(win, ["player", "wolves"]), fuse: "off", maxRounds: 80, maxSimMs: 100000 });
    const hash = { outcome: result.outcome, snapshot: sha(JSON.parse(slug(JSON.stringify(snapshot(world))))), log: sha(slug(world.log.toJSON())), bus: sha(JSON.parse(slug(JSON.stringify(world.bus.history())))) };
    assert.deepEqual(hash, JSON.parse(readFileSync(new URL("./golden/demo-parity.json", import.meta.url), "utf8")) as unknown);
  } });
  assert.equal(got.ok, true);
  assert.deepEqual([...store.files.entries()].sort(([a], [b]) => (a < b ? -1 : 1)), before);
});
```

### `tools/maker/app.css` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 591960b..bd4bd7f 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -100,3 +100,5 @@ button.card.ability-add { flex-direction: column; align-items: flex-start; }
 .list-row.danger, .list-row.danger > .ico { color: var(--danger); }
 .app:has(.toolbar) .toast:not(.above) { bottom: calc(84px + env(safe-area-inset-bottom)); }
 .app:has(.tool-sheet) .toast:not(.above) { top: 16px; bottom: auto; }
+.cell.pic-on { background: none; } .cell.pic-on > span:not([class]) { display: none; }
+i.sw { image-rendering: pixelated; }
```

The whole file at `54d461ce` (104 lines, git blob `bd4bd7ffac3dd2e4dbe2b78edc31431e0c311fa6`, sha256 `e6221794c60d2672d863e22a5c9a305442b4948c11f63ea838574cd394c0a368`):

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
.toolbar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); background: var(--surface); border-top: 1px solid var(--line); }
.tool { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 56px; border-radius: 14px; border: 2px solid transparent; background: transparent; color: var(--muted); font-size: 0.75rem; font-weight: 700; }
.tool[aria-pressed="true"] { color: var(--accent); background: var(--accent-soft); border-color: var(--accent); }
.tool:disabled, .pick:disabled { opacity: 0.45; }
.tool-sheet { flex: none; max-height: 46vh; overflow: auto; display: flex; flex-direction: column; gap: 10px; padding: 16px; background: var(--surface); border-radius: 16px 16px 0 0; box-shadow: var(--sheet-shadow); }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.list-row.danger, .list-row.danger > .ico { color: var(--danger); }
.app:has(.toolbar) .toast:not(.above) { bottom: calc(84px + env(safe-area-inset-bottom)); }
.app:has(.tool-sheet) .toast:not(.above) { top: 16px; bottom: auto; }
.cell.pic-on { background: none; } .cell.pic-on > span:not([class]) { display: none; }
i.sw { image-rendering: pixelated; }
```

### `tools/maker/asset-check.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tools/maker/asset-check.ts b/tools/maker/asset-check.ts
index 5ec210f..4f98ec5 100644
--- a/tools/maker/asset-check.ts
+++ b/tools/maker/asset-check.ts
@@ -8,9 +8,13 @@ function usedIds(project: Record<string, unknown>, files: Readonly<Record<string
   const stages = new Set((Array.isArray(project["stages"]) ? project["stages"] : []).filter((id): id is string => typeof id === "string" && !excluded.has(id))), maps = new Set<string>(), used = new Set<string>();
   for (const doc of Object.values(files)) if (isObj(doc) && typeof doc["id"] === "string" && stages.has(doc["id"]) && typeof doc["mapRef"] === "string") maps.add(doc["mapRef"]);
   for (const doc of Object.values(files)) if (isObj(doc) && typeof doc["id"] === "string" && maps.has(doc["id"])) { const layers = isObj(doc["background"]) && Array.isArray(doc["background"]["layers"]) ? doc["background"]["layers"] : []; for (const layer of layers) if (isObj(layer) && typeof layer["assetId"] === "string") used.add(layer["assetId"]); }
+  const layers = Object.values(files).filter((doc): doc is Record<string, unknown> => isObj(doc) && typeof doc["id"] === "string" && maps.has(doc["id"])).flatMap((doc) => (Array.isArray(doc["layers"]) ? doc["layers"] : []));
+  for (const layer of layers) used.add(isObj(layer) && typeof layer["tileset"] === "string" ? layer["tileset"] : "");
+  for (const doc of Object.values(files)) used.add(isObj(doc) && typeof doc["sprite"] === "string" ? doc["sprite"] : "");
+  used.delete("");
   return used;
 }
-/** H4 at Test only. Hard when a selected stage's map names the asset, else a warning. The index entry is kept. */
+/** H4 at Test only. Hard when a selected stage's map names the asset (a background or a layer tileset) or a unit names it as its sprite, else a warning. The index entry is kept. */
 export async function assetRows(store: MakerStore, folder: string, files: Readonly<Record<string, unknown>>): Promise<ReportRow[]> {
   let docs: Readonly<Record<string, unknown>>; try { docs = migrateProject(files).files; } catch { return [{ code: "invalidValue", severity: "hard", path: "project.json", detail: "unreadable" }]; }
   const root = docs["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {}, assets = isObj(project["assets"]) ? project["assets"] : {}, used = usedIds(project, docs), pre = folder.endsWith("/") ? folder : `${folder}/`, rows: ReportRow[] = [];
```

The whole file at `54d461ce` (29 lines, git blob `4f98ec5805324fa0a2a2c64d37e597edeb2e7135`, sha256 `e799b35c59fa39087be66ecee469229e2a8b9b46cf0acf275e983cb839c5d62d`):

```ts
import { migrateProject } from "../../src/project/load/migrate.ts";
import type { ReportRow } from "../../src/project/load/types.ts";
import type { MakerStore } from "./store.ts";
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const hex = (buf: ArrayBuffer): string => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
function usedIds(project: Record<string, unknown>, files: Readonly<Record<string, unknown>>): Set<string> {
  const render = isObj(project["render"]) ? project["render"] : {}, excluded = new Set(Array.isArray(render["excludedStages"]) ? render["excludedStages"].filter((id): id is string => typeof id === "string") : []);
  const stages = new Set((Array.isArray(project["stages"]) ? project["stages"] : []).filter((id): id is string => typeof id === "string" && !excluded.has(id))), maps = new Set<string>(), used = new Set<string>();
  for (const doc of Object.values(files)) if (isObj(doc) && typeof doc["id"] === "string" && stages.has(doc["id"]) && typeof doc["mapRef"] === "string") maps.add(doc["mapRef"]);
  for (const doc of Object.values(files)) if (isObj(doc) && typeof doc["id"] === "string" && maps.has(doc["id"])) { const layers = isObj(doc["background"]) && Array.isArray(doc["background"]["layers"]) ? doc["background"]["layers"] : []; for (const layer of layers) if (isObj(layer) && typeof layer["assetId"] === "string") used.add(layer["assetId"]); }
  const layers = Object.values(files).filter((doc): doc is Record<string, unknown> => isObj(doc) && typeof doc["id"] === "string" && maps.has(doc["id"])).flatMap((doc) => (Array.isArray(doc["layers"]) ? doc["layers"] : []));
  for (const layer of layers) used.add(isObj(layer) && typeof layer["tileset"] === "string" ? layer["tileset"] : "");
  for (const doc of Object.values(files)) used.add(isObj(doc) && typeof doc["sprite"] === "string" ? doc["sprite"] : "");
  used.delete("");
  return used;
}
/** H4 at Test only. Hard when a selected stage's map names the asset (a background or a layer tileset) or a unit names it as its sprite, else a warning. The index entry is kept. */
export async function assetRows(store: MakerStore, folder: string, files: Readonly<Record<string, unknown>>): Promise<ReportRow[]> {
  let docs: Readonly<Record<string, unknown>>; try { docs = migrateProject(files).files; } catch { return [{ code: "invalidValue", severity: "hard", path: "project.json", detail: "unreadable" }]; }
  const root = docs["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {}, assets = isObj(project["assets"]) ? project["assets"] : {}, used = usedIds(project, docs), pre = folder.endsWith("/") ? folder : `${folder}/`, rows: ReportRow[] = [];
  for (const [id, meta] of Object.entries(assets)) {
    if (!isObj(meta) || typeof meta["ext"] !== "string") continue;
    const path = `assets/${id}.${meta["ext"]}`, blob = await store.readBlob(`${pre}${path}`), severity: ReportRow["severity"] = used.has(id) ? "hard" : "warning";
    if (blob === null) { rows.push({ code: "assetFileMissing", severity, path, detail: id }); continue; }
    const digest = await crypto.subtle.digest("SHA-256", await blob.arrayBuffer());
    if (`asset_${hex(digest).slice(0, 16)}` !== id) rows.push({ code: "assetHashMismatch", severity, path, detail: id });
  }
  return rows;
}
```

### `tools/maker/home.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index abe4e5c..cec6ac6 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -33,7 +33,7 @@ const state: State = { screen: "load", rows: [], trash: [], banner: null, toast:
 let kept = new Map<string, string>();
 let hero: Hero | null = null;
 const lastOf = (id: string): string => `tileengine/last/${id}.txt`;
-let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle";
+let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle", shown: Promise<void> = Promise.resolve();
 const app = (): HTMLElement => { const node = document.querySelector("#app"); if (!(node instanceof HTMLElement)) throw new Error("maker: #app"); return node; };
 const nowIso = (): string => new Date().toISOString(), bytes = (): Uint8Array => crypto.getRandomValues(new Uint8Array(16)), say = (m: string): void => { state.banner = m; paint(); };
 const fail = (e: unknown): void => say(e instanceof Error ? e.message : "Couldn't save project.json. Your phone may be full. Your last save is safe.");
@@ -85,7 +85,7 @@ function landOn(id: string, files: DocText, stage: string | null): boolean {
   }
   state.stageId = first;
   bindStage(first, id);
-  mapPictures(id, files);
+  shown = mapPictures(id, files);
   menuSet("none");
   state.screen = "stage";
   return true;
@@ -152,7 +152,7 @@ function keepStage(stage: string): void {
   kept.set(state.current, stage);
   gate = gate.then(() => live.write(path, stage)).catch(fail);
 }
-async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); paint(); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
+async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); await shown.then(paint); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
 async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), withPictures(pics[state.tpl], asWrites(stampNew(templates[state.tpl], state.name, id, nowIso())))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
 async function rename(): Promise<void> { if (store === null || state.menu === null) return; const err = checkName(state.name); if (err !== null) { say(err); return; } const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } if (rowFrom(state.menu, parsed.files).readOnly) { say("Made with a newer TileEngine. Open only."); return; } const plan = planSave(text, renameTo(text, state.name), storedRev(parsed.files), nowIso()); if (!plan.ok) { say(plan.message); return; } const got = await commitWrites(store, prefix(state.menu), plan.writes); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
 async function copy(): Promise<void> { if (store === null || state.menu === null) return; const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const id = projectId(Date.now(), bytes()), from = prefix(state.menu), bins: { path: string; bytes: Uint8Array }[] = []; for (const name of await store.list(`${from}assets/`)) { const blob = await store.readBlob(`${from}assets/${name}`); if (blob !== null) bins.push({ path: `assets/${name}`, bytes: new Uint8Array(await blob.arrayBuffer()) }); } const got = await commitWrites(store, prefix(id), [...bins, ...asWrites(duplicate(text, id, nowIso(), state.rows.map((row) => row.name)))]); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
@@ -349,9 +349,9 @@ function closeBuild(): void {
   paint();
 }
 const pics: Record<"demo" | "empty", Record<string, Uint8Array>> = { demo: {}, empty: {} };
-function mapPictures(id: string, files: DocText): void {
-  if (store === null) return;
-  void loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
+function mapPictures(id: string, files: DocText): Promise<void> {
+  if (store === null) return Promise.resolve();
+  return loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
 }
 /** A template picture, fetched as bytes (never as text). */
 const bytesOf = async (path: string): Promise<Uint8Array> => {
```

The whole file at `54d461ce` (380 lines, git blob `cec6ac661d2e0a72e16c45b1192c63f399add648`, sha256 `8dbc26f492124dcabd2dae0fe474466c802361a8984d8feadb755f5101b21f06`):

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
let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle", shown: Promise<void> = Promise.resolve();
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
  shown = mapPictures(id, files);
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
async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); await shown.then(paint); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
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
    if (out.then !== undefined) {
      for (const next of out.then) await run(next);
      return;
    }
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
function mapPictures(id: string, files: DocText): Promise<void> {
  if (store === null) return Promise.resolve();
  return loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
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

### `tools/maker/map-pictures.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tools/maker/map-pictures.ts b/tools/maker/map-pictures.ts
index 0c04d49..6cf4470 100644
--- a/tools/maker/map-pictures.ts
+++ b/tools/maker/map-pictures.ts
@@ -1,6 +1,7 @@
 import type { DocText } from "../../src/editor/project/home.ts";
 import type { ProjectFiles } from "../../src/project/load/types.ts";
 import type { Sheet } from "../../src/runtime/render/types.ts";
+import { tileFor } from "../../src/editor/stage/retile.ts";
 import { pickClip } from "../../src/runtime/scene/world-scene.ts";
 import { assetOf, assetsOf, cellOf, layersOf } from "../play-stage/art.ts";
 import { readPicture } from "../play-stage/picture.ts";
@@ -10,6 +11,8 @@ type Obj = Record<string, unknown>;
 type Pic = { readonly url: string; readonly w: number; readonly h: number };
 /** app.css `.cell` is 48 CSS px; a cell's pictures scale to it. */
 const CELL_CSS = 48;
+/** app.css `.sw` is 28 CSS px (style-spec L72). */
+const SWATCH = 28;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 let pics: Readonly<Record<string, Pic>> = {};
 /** Every tileset/sprite picture the project lists, read from the store. Returns how many loaded (0: nothing to redraw). */
@@ -42,3 +45,9 @@ export function cellPictures(files: ProjectFiles, map: Obj, c: number, r: number
   const pic = Object.hasOwn(pics, sprite) ? pics[sprite] : undefined, asset = pic === undefined ? null : assetOf(Object.hasOwn(bag, sprite) ? bag[sprite] : undefined, sprite, pic.w, pic.h, cell), pick = asset === null ? null : pickClip(asset, "idle", "S");
   return `${tiles(false)}${pick === null ? "" : draw(sprite, pick.clip?.frames[0] ?? pick.frame, "tall")}${tiles(true)}`;
 }
+/** A Paint chip's swatch in a tileset game (UX U4): the type's full tile (mask 255, frame 0) at 28 px. "" when the ground layer has no loaded tileset or no cell for the type: the chip keeps its tone fill. */
+export function chipPicture(files: ProjectFiles, map: Obj, type: string): string {
+  const id = layersOf(map).find((layer) => layer.tileset !== null)?.tileset ?? "", bag = assetsOf(files["project.json"]), meta = Object.hasOwn(bag, id) ? bag[id] : undefined;
+  const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(meta, id, pic.w, pic.h, cellOf(files["project.json"], map)), n = tileFor(meta, type, 255);
+  return asset === null || pic === undefined || n === null ? "" : frame(pic, asset.sheet, n, SWATCH / asset.sheet.fw, SWATCH / asset.sheet.fh, "sw");
+}
```

The whole file at `54d461ce` (53 lines, git blob `6cf4470e64de0be7c0555fba8515241951d86111`, sha256 `f6e888ed4e3425ea0b63306cafca209020f977736a323a7d26c05605b6548d5b`):

```ts
import type { DocText } from "../../src/editor/project/home.ts";
import type { ProjectFiles } from "../../src/project/load/types.ts";
import type { Sheet } from "../../src/runtime/render/types.ts";
import { tileFor } from "../../src/editor/stage/retile.ts";
import { pickClip } from "../../src/runtime/scene/world-scene.ts";
import { assetOf, assetsOf, cellOf, layersOf } from "../play-stage/art.ts";
import { readPicture } from "../play-stage/picture.ts";
import { parseProject } from "./project-files.ts";
import type { MakerStore } from "./store.ts";
type Obj = Record<string, unknown>;
type Pic = { readonly url: string; readonly w: number; readonly h: number };
/** app.css `.cell` is 48 CSS px; a cell's pictures scale to it. */
const CELL_CSS = 48;
/** app.css `.sw` is 28 CSS px (style-spec L72). */
const SWATCH = 28;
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
/** A Paint chip's swatch in a tileset game (UX U4): the type's full tile (mask 255, frame 0) at 28 px. "" when the ground layer has no loaded tileset or no cell for the type: the chip keeps its tone fill. */
export function chipPicture(files: ProjectFiles, map: Obj, type: string): string {
  const id = layersOf(map).find((layer) => layer.tileset !== null)?.tileset ?? "", bag = assetsOf(files["project.json"]), meta = Object.hasOwn(bag, id) ? bag[id] : undefined;
  const pic = Object.hasOwn(pics, id) ? pics[id] : undefined, asset = pic === undefined ? null : assetOf(meta, id, pic.w, pic.h, cellOf(files["project.json"], map)), n = tileFor(meta, type, 255);
  return asset === null || pic === undefined || n === null ? "" : frame(pic, asset.sheet, n, SWATCH / asset.sheet.fw, SWATCH / asset.sheet.fh, "sw");
}
```

### `tools/maker/rooms.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tools/maker/rooms.ts b/tools/maker/rooms.ts
index 40fd1ba..9a08830 100644
--- a/tools/maker/rooms.ts
+++ b/tools/maker/rooms.ts
@@ -2,6 +2,7 @@ import { checkName, prefix, ulid, type DocText } from "../../src/editor/project/
 import { planSave } from "../../src/editor/project/save.ts";
 import { addStage, deleteMap, deleteStage, docsIn, refsTo, renameDoc, setStart } from "../../src/editor/stage/rooms.ts";
 import { resizeMap, type Drop } from "../../src/editor/stage/resize.ts";
+import { retile } from "../../src/editor/stage/retile.ts";
 import { parseProject } from "./project-files.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon, thumb } from "./icons.ts";
@@ -132,7 +133,7 @@ export async function roomClick(act: string, host: Host, io: RoomIo): Promise<Ro
     const mapPath = pathOf(bag, "maps", sess.target), map = mapPath === null ? null : bag[mapPath]; if (mapPath === null || !isObj(map)) return kept(host, "Can't open this map");
     const sized = resizeMap(mapPath, map, docsIn(bag, "stages"), sess.cols, sess.rows);
     if (act === "r:apply" && sized.rows.length > 0) { sess.mode = "ask"; sess.lines = sized.rows.map((row) => say(row, true)); return kept(host, null); }
-    const after: Record<string, Obj> = { ...bag, [mapPath]: sized.map }; for (const stage of sized.stages) if (bag[stage.path] !== stage.doc) after[stage.path] = stage.doc;
+    const after: Record<string, Obj> = { ...bag, [mapPath]: retile(sized.map, bag["project.json"]) }; for (const stage of sized.stages) if (bag[stage.path] !== stage.doc) after[stage.path] = stage.doc;
     const hit = await save(io, host, bag, after, "Changed · Undo"); if (hit.banner === null) sess.lines = sized.rows.map((row) => say(row, false)); return hit;
   }
   return kept(host, null);
```

The whole file at `54d461ce` (140 lines, git blob `9a08830b732d2716a49fbfe97fc8e18845aea98f`, sha256 `72d30f1e400d6b8d96c5fc511946de2c0c32a49c462470873d6f1723b4e8b500`):

```ts
import { checkName, prefix, ulid, type DocText } from "../../src/editor/project/home.ts";
import { planSave } from "../../src/editor/project/save.ts";
import { addStage, deleteMap, deleteStage, docsIn, refsTo, renameDoc, setStart } from "../../src/editor/stage/rooms.ts";
import { resizeMap, type Drop } from "../../src/editor/stage/resize.ts";
import { retile } from "../../src/editor/stage/retile.ts";
import { parseProject } from "./project-files.ts";
import { commitWrites, readTree, type MakerStore } from "./store.ts";
import { icon, thumb } from "./icons.ts";
type Obj = Record<string, unknown>;
type Snap = { readonly files: DocText; readonly hidden: readonly string[] };
type Sess = { project: string; mode: "add" | "menu" | "rename" | "resize" | "ask" | "note" | null; which: "stage" | "map"; target: string; cols: number; rows: number; name: string; lines: string[]; hidden: string[]; stack: Snap[] };
export type RoomHit = { readonly files: DocText; readonly rev: number; readonly banner: string | null; readonly dirty: boolean; readonly stageId: string | null; readonly toast?: string | null };
export type RoomIo = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes: () => Uint8Array; readonly empty: DocText };
type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly dirty: boolean };
const amp = String.fromCharCode(38);
const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const blank = (project: string): Sess => ({ project, mode: null, which: "stage", target: "", cols: 1, rows: 1, name: "", lines: [], hidden: [], stack: [] });
let sess: Sess = blank("");
export function bindRooms(id: string): void { if (sess.project !== id) sess = blank(id); }
export function roomLine(value: string): void { sess.name = value; }
function bagOf(files: DocText): Record<string, Obj> | null {
  const got = parseProject(files); if (!got.ok) return null; const bag: Record<string, Obj> = {};
  for (const [path, doc] of Object.entries(got.files)) if (isObj(doc)) bag[path] = doc; return bag;
}
function skels(empty: DocText): { readonly stage: Obj; readonly map: Obj } | null {
  const bag = bagOf(empty); if (bag === null) return null; const stage = docsIn(bag, "stages")[0]?.doc, map = docsIn(bag, "maps")[0]?.doc;
  return stage !== undefined && map !== undefined ? { stage, map } : null;
}
function pathOf(files: Record<string, Obj>, folder: "stages" | "maps", id: string): string | null {
  return docsIn(files, folder).find(({ doc }) => doc["id"] === id)?.path ?? null;
}
function texts(stored: DocText, before: Record<string, Obj>, after: Record<string, Obj>): DocText {
  const next: Record<string, string> = { ...stored }; for (const [path, doc] of Object.entries(after)) if (before[path] !== doc) next[path] = JSON.stringify(doc); return next;
}
async function commit(io: RoomIo, stored: DocText, rev: number, next: DocText): Promise<{ readonly ok: true; readonly files: DocText; readonly rev: number } | { readonly ok: false; readonly message: string }> {
  const plan = planSave(stored, next, rev, io.now); if (!plan.ok) return { ok: false, message: plan.message };
  const wrote = await commitWrites(io.store, prefix(io.id), plan.writes); if (!wrote.ok) return { ok: false, message: wrote.message };
  return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev };
}
const kept = (host: Host, banner: string | null): RoomHit => ({ files: host.files, rev: host.rev, banner, dirty: host.dirty, stageId: null });
const who = (list: string): string => (list === "playerSpawns" ? "Your team start" : list === "neutrals" ? "NPC" : "Enemy");
export function say(row: Drop, ask: boolean): string {
  if (row.code === "mapEntryDropped") return ask ? "A wall edge outside the new size will be removed" : "A wall edge was outside the map and was removed";
  const at = row.sq === null ? "" : ` at ${row.sq.c},${row.sq.r}`;
  return ask ? `${who(row.list)}${at} will be removed` : `${who(row.list)}${at} was outside the map and was removed`;
}
async function save(io: RoomIo, host: Host, before: Record<string, Obj>, after: Record<string, Obj>, toast: string): Promise<RoomHit> {
  const prev = sess.stack; sess.stack = [{ files: host.files, hidden: [...sess.hidden] }];
  const wrote = await commit(io, host.files, host.rev, texts(host.files, before, after));
  if (!wrote.ok) { sess.stack = prev; return { files: host.files, rev: host.rev, banner: wrote.message, dirty: true, stageId: null }; }
  sess.mode = null; return { files: wrote.files, rev: wrote.rev, banner: null, dirty: false, stageId: null, toast };
}
export function roomTail(files: DocText, readOnly: boolean): string {
  const bag = bagOf(files); if (bag === null) return "";
  const maps = docsIn(bag, "maps").filter(({ doc }) => !sess.hidden.includes(String(doc["id"]))).map(({ doc }) => {
    const id = String(doc["id"]), name = typeof doc["name"] === "string" ? doc["name"] : "Map", used = refsTo(bag, id).length;
    const menu = readOnly ? "" : `<button type="button" class="btn icon" data-act="r:menu:map:${esc(id)}" aria-label="Menu ${esc(name)}">${icon("more")}</button>`;
    return `<div class="card">${thumb("grid")}<div class="grow"><span class="name">${esc(name)}</span><span class="sub">${esc(String(doc["cols"]))} × ${esc(String(doc["rows"]))} · Used by ${used} ${used === 1 ? "stage" : "stages"}</span></div>${menu}</div>`;
  }).join("");
  const add = readOnly ? "" : `<button type="button" class="btn ghost stage-row" data-act="r:add">${icon("plus")}Add stage</button>`;
  const lines = sess.mode === null ? sess.lines.map((line) => `<p class="sub">${esc(line)}</p>`).join("") : "";
  return `${add}<h2>Maps</h2>${maps}${lines}`;
}
export function roomSheet(files: DocText): string {
  if (sess.mode === null) return "";
  const close = `<button type="button" class="btn ghost" data-act="r:close">Close</button>`;
  const bag = bagOf(files);
  if (sess.mode === "note") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Can't delete</h2><p>${esc(sess.lines[0] ?? "")}</p>${close}</div></div>`;
  if (sess.mode === "add") {
    const maps = bag === null ? [] : docsIn(bag, "maps").filter(({ doc }) => !sess.hidden.includes(String(doc["id"])));
    const uses = maps.map(({ doc }) => `<button type="button" class="btn ghost" data-act="r:use:${esc(String(doc["id"]))}">Use map: ${esc(typeof doc["name"] === "string" ? doc["name"] : "Map")}</button>`).join("");
    return `<div class="scrim"><div class="sheet" role="dialog"><h2>Add stage</h2><button type="button" class="btn ghost" data-act="r:new">New map</button>${uses}${close}</div></div>`;
  }
  if (sess.mode === "menu") return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(sess.name || "Edit")}</h2><button type="button" class="btn ghost" data-act="r:rename">${icon("edit")}Rename</button>${sess.which === "stage" ? `<button type="button" class="btn ghost" data-act="r:start">Game starts here</button>` : `<button type="button" class="btn ghost" data-act="r:resize">${icon("resize")}Resize</button>`}<button type="button" class="btn danger" data-act="r:delete">Delete</button>${close}</div></div>`;
  if (sess.mode === "rename") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Rename</h2><input class="name-field" data-room value="${esc(sess.name)}" aria-label="Name"><button type="button" class="btn primary" data-act="r:save-name">${icon("save")}Save</button>${close}</div></div>`;
  if (sess.mode === "ask") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Resize</h2>${sess.lines.map((line) => `<p>${esc(line)}</p>`).join("")}<button type="button" class="btn danger" data-act="r:anyway">Resize anyway</button><button type="button" class="btn ghost" data-act="r:close">Cancel</button></div></div>`;
  const big = sess.cols > 256 || sess.rows > 256 ? `<p>Big maps may stutter on phones</p>` : "";
  return `<div class="scrim"><div class="sheet" role="dialog"><h2>Resize</h2><p>Columns ${sess.cols}</p><button type="button" class="btn ghost" data-act="r:step:c:-1" aria-label="Fewer columns">−</button><button type="button" class="btn ghost" data-act="r:step:c:1" aria-label="More columns">+</button><p>Rows ${sess.rows}</p><button type="button" class="btn ghost" data-act="r:step:r:-1" aria-label="Fewer rows">−</button><button type="button" class="btn ghost" data-act="r:step:r:1" aria-label="More rows">+</button>${big}<button type="button" class="btn primary" data-act="r:apply">Apply</button>${close}</div></div>`;
}
function titleOf(files: DocText): string {
  const bag = bagOf(files), path = bag === null ? null : pathOf(bag, sess.which === "map" ? "maps" : "stages", sess.target), doc = path === null || bag === null ? null : bag[path];
  return isObj(doc) && typeof doc["name"] === "string" ? doc["name"] : "Edit";
}
async function undo(io: RoomIo, host: Host): Promise<RoomHit> {
  const snap = sess.stack.pop(); if (snap === undefined) return { ...kept(host, null), toast: null };
  const next: Record<string, string> = { ...host.files }; for (const [path, text] of Object.entries(snap.files)) next[path] = text;
  const wrote = await commit(io, host.files, host.rev, next);
  if (!wrote.ok) { sess.stack = [snap]; return { files: host.files, rev: host.rev, banner: wrote.message, dirty: true, stageId: null }; }
  sess.hidden = [...snap.hidden]; for (const path of Object.keys(host.files)) if (snap.files[path] === undefined && path.startsWith("maps/") && path.endsWith(".json")) sess.hidden.push(path.slice("maps/".length, -".json".length));
  sess.lines = []; sess.mode = null;
  return { files: await readTree(io.store, prefix(io.id)), rev: wrote.rev, banner: null, dirty: false, stageId: null, toast: null };
}
export async function roomClick(act: string, host: Host, io: RoomIo): Promise<RoomHit> {
  if (act === "r:close") { sess.mode = null; sess.lines = []; return kept(host, null); }
  if (act === "r:undo") return undo(io, host);
  if (host.readOnly) return kept(host, "Made with a newer TileEngine. Open only.");
  if (act === "r:add") { sess.mode = "add"; sess.lines = []; return kept(host, null); }
  if (act.startsWith("r:menu:")) {
    const body = act.slice(7), which = body.startsWith("map:") ? "map" : "stage";
    sess.which = which; sess.target = body.slice(which.length + 1); sess.name = titleOf(host.files); sess.mode = "menu"; sess.lines = []; return kept(host, null);
  }
  if (act === "r:rename") { sess.name = titleOf(host.files); sess.mode = "rename"; return kept(host, null); }
  if (act === "r:resize") {
    const bag = bagOf(host.files), path = bag === null ? null : pathOf(bag, "maps", sess.target), doc = path === null || bag === null ? null : bag[path];
    sess.cols = isObj(doc) && typeof doc["cols"] === "number" ? doc["cols"] : 1; sess.rows = isObj(doc) && typeof doc["rows"] === "number" ? doc["rows"] : 1; sess.mode = "resize"; return kept(host, null);
  }
  if (act.startsWith("r:step:")) { const parts = act.split(":"), delta = Number(parts[3]); if (parts[2] === "c") sess.cols = Math.max(1, sess.cols + delta); else sess.rows = Math.max(1, sess.rows + delta); return kept(host, null); }
  const bag = bagOf(host.files); if (bag === null) return kept(host, "Can't open this project");
  if (act === "r:start" && sess.which === "stage") { const after = setStart(bag, sess.target); return after === bag ? kept(host, null) : save(io, host, bag, after, "Changed · Undo"); }
  if (act === "r:new" || act.startsWith("r:use:")) {
    const sk = skels(io.empty); if (sk === null) return kept(host, "Can't open: templates");
    const stageId = `stage_${ulid(Date.parse(io.now), io.bytes())}`, existing = act.startsWith("r:use:") ? act.slice(6) : null, mapId = existing ?? `map_${ulid(Date.parse(io.now), io.bytes())}`;
    const n = list(isObj(bag["project.json"]) && isObj(bag["project.json"]["project"]) ? bag["project.json"]["project"]["stages"] : []).length + 1;
    const after = addStage(bag, sk.stage, existing === null ? sk.map : null, stageId, mapId, `Stage ${n}`, `Stage ${n} map`);
    const hit = await save(io, host, bag, after, "Changed · Undo"); return hit.banner === null ? { ...hit, stageId } : hit;
  }
  if (act === "r:save-name") {
    const name = sess.name.trim(), err = checkName(name); if (err !== null) return kept(host, err);
    const path = pathOf(bag, sess.which === "map" ? "maps" : "stages", sess.target); if (path === null) return kept(host, "Can't open this");
    return save(io, host, bag, renameDoc(bag, path, name), "Changed · Undo");
  }
  if (act === "r:delete" && sess.which === "map") {
    const got = deleteMap(bag, sess.target); if (!got.ok) { sess.mode = "note"; sess.lines = [`Used by: ${got.usedBy.join(", ")}`]; return kept(host, null); }
    sess.stack = [{ files: host.files, hidden: [...sess.hidden] }]; sess.hidden = [...sess.hidden, sess.target]; sess.mode = null; sess.lines = []; return { ...kept(host, null), toast: "Deleted · Undo" };
  }
  if (act === "r:delete") {
    const got = deleteStage(bag, sess.target); if (!got.ok) { sess.mode = "note"; sess.lines = [got.reason]; return kept(host, null); }
    return save(io, host, bag, got.files, "Deleted · Undo");
  }
  if (act === "r:apply" || act === "r:anyway") {
    const mapPath = pathOf(bag, "maps", sess.target), map = mapPath === null ? null : bag[mapPath]; if (mapPath === null || !isObj(map)) return kept(host, "Can't open this map");
    const sized = resizeMap(mapPath, map, docsIn(bag, "stages"), sess.cols, sess.rows);
    if (act === "r:apply" && sized.rows.length > 0) { sess.mode = "ask"; sess.lines = sized.rows.map((row) => say(row, true)); return kept(host, null); }
    const after: Record<string, Obj> = { ...bag, [mapPath]: retile(sized.map, bag["project.json"]) }; for (const stage of sized.stages) if (bag[stage.path] !== stage.doc) after[stage.path] = stage.doc;
    const hit = await save(io, host, bag, after, "Changed · Undo"); if (hit.banner === null) sess.lines = sized.rows.map((row) => say(row, false)); return hit;
  }
  return kept(host, null);
}
```

### `tools/maker/stage.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index fca6397..3ea9b58 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -2,6 +2,7 @@ import { badge, stageFor } from "../../src/editor/unit/panel.ts";
 import { prefix, ulid, type DocText } from "../../src/editor/project/home.ts";
 import { planSave } from "../../src/editor/project/save.ts";
 import { paintCells, startNew } from "../../src/editor/stage/paint.ts";
+import { retile } from "../../src/editor/stage/retile.ts";
 import { addEnemy, addNeutral, addSpawn, attachTalk, infoText, moveEntry, placeRows, refuse, removeEntry, standHere, type PlaceList } from "../../src/editor/stage/place.ts";
 import { addLink, linkOn, removeLink, setAutosave } from "../../src/editor/stage/links.ts";
 import { closedType, sheetRows, typeLabel, type SheetRow } from "../../src/editor/stage/sheet.ts";
@@ -13,7 +14,7 @@ import { rulesOpen, rulesSheet } from "./rules-panel.ts";
 import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon } from "./icons.ts";
-import { cellPictures } from "./map-pictures.ts";
+import { cellPictures, chipPicture } from "./map-pictures.ts";
 import { seg } from "./widgets.ts";
 import { aimOf, moreSheet, objectsSheet, paintSheet, toolBar, toolOf, type LinkKind, type Tool } from "./tool-bar.ts";
 type Obj = Record<string, unknown>;
@@ -28,8 +29,8 @@ const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null };
-const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null });
+type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null };
+const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
 export function bindStage(id: string, project: string): void { if (sess.id !== id || sess.project !== project) sess = blank(id, project); }
 export const dropUndo = (): void => { sess.stack = []; };
@@ -106,12 +107,12 @@ function linkable(got: Got, placed: readonly Mark[], cell: Cell): boolean {
 }
 function toolHtml(got: Got, host: Host, others: boolean): string {
   if (sess.tool === "paint") {
-    const chips = sheetRows(got.slice, false).map((row) => ({ id: row.id, label: row.label, tone: tone(row.id) }));
+    const chips = sheetRows(got.slice, false).map((row) => ({ id: row.id, label: row.label, tone: tone(row.id), pic: chipPicture(got.parsed, got.map, row.id) }));
     return paintSheet(chips, sess.painting, sess.label);
   }
   if (sess.tool === "objects") return objectsSheet(sess.aim, others);
   if (sess.tool !== "more") return "";
-  return moreSheet({ gridOn: sess.gridOn, size: `${String(got.map["cols"])}×${String(got.map["rows"])}`, readOnly: host.readOnly });
+  return moreSheet({ gridOn: sess.gridOn, simple: sess.simple, size: `${String(got.map["cols"])}×${String(got.map["rows"])}`, readOnly: host.readOnly });
 }
 function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
 function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles): string {
@@ -122,7 +123,8 @@ function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], se
     const hit = list(stage["links"]).find((link) => isObj(link) && isObj(link["at"]) && link["at"]["c"] === c && link["at"]["r"] === r), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
     const who = mark === null ? "" : `<span class="who">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
     const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
-    html += `<button type="button" class="cell t-${tone(id)}${on}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${cellPictures(files, map, c, r, mark === null ? null : mark.id)}<span>${esc(text)}</span>${who}${star}</button>`;
+    const pics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id), bare = pics !== "" && glyph === "" ? " pic-on" : "";
+    html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${pics}<span>${esc(text)}</span>${who}${star}</button>`;
   }
   return `${html}</div>`;
 }
@@ -174,7 +176,7 @@ export function stageScreen(stageId: string, host: Host): string {
   const title = linkType !== null ? `${esc(LINK_LABEL[linkType])} to ${esc(typeof linked?.["to"] === "string" ? names.find((row) => row.id === linked["to"])?.name ?? "Stage" : "")}` : mark === null ? "Add here" : `${esc(mark.name)} · ${esc(teamOf(mark.pill))}`;
   const where = mark === null && cell !== null ? `<p class="sub">Tile ${cell.c},${cell.r}</p>` : "";
   const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
-  const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
+  const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}${seg("Simple blocks", sess.simple, "s:simple")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
   const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
   const noted = sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
   const painting = sess.painting === null ? "" : `<div class="chip" role="status"><span>Painting ${esc(sess.label)} · Tap more tiles</span><button type="button" class="btn ghost" data-act="s:done">Done</button></div>`;
@@ -227,6 +229,10 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
   if (act === "s:close") { sess.sheet = null; sess.view = false; sess.confirm = false; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null; return kept(host); }
   if (act === "s:view") { sess.view = true; sess.sheet = null; sess.confirm = false; return kept(host); }
   if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
+  if (act === "s:simple") {
+    sess.simple = !sess.simple;
+    return kept(host);
+  }
   if (act.startsWith("s:tool:")) return pickTool(toolOf(act.slice(7)), stageId, host, io);
   if (act.startsWith("s:more:")) return moreRow(act.slice(7), stageId, host);
   if (host.readOnly) return kept(host);
@@ -254,7 +260,7 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     const fresh = startNew(map, got.stage);
     sess.stack = push(sess.stack, { map: structuredClone(map), stage: structuredClone(got.stage) });
     sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.draft = null; sess.pick = null; sess.ask = null; sess.talking = false;
-    return saveDocs(io, host, { [sess.path]: fresh.map, [sess.stagePath]: fresh.stage });
+    return saveDocs(io, host, { [sess.path]: retile(fresh.map, got.parsed["project.json"]), [sess.stagePath]: fresh.stage });
   }
   if (act === "s:done") {
     const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
@@ -279,7 +285,7 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
       if (sess.draft === null) {
         sess.stack = push(sess.stack, structuredClone(map) as Obj);
       }
-      sess.draft = paintCells(map, [cell], sess.painting); sess.note = null; sess.sel = cell; sess.sheet = null;
+      sess.draft = retile(paintCells(map, [cell], sess.painting), got.parsed["project.json"]); sess.note = null; sess.sel = cell; sess.sheet = null;
       return { ...host, dirty: true, leave: false, test: false };
     }
     if (sess.tool !== null) return aimTool(got, placed, cell, host);
@@ -303,7 +309,7 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
     if (row === undefined || sess.sheet === null) return kept(host);
     const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
     if (sess.painting === null) sess.stack = push(sess.stack, structuredClone(map) as Obj);
-    sess.painting = row.id; sess.label = row.label; sess.draft = paintCells(map, [sess.sheet], row.id); sess.note = null; sess.sel = sess.sheet; sess.sheet = null;
+    sess.painting = row.id; sess.label = row.label; sess.draft = retile(paintCells(map, [sess.sheet], row.id), got.parsed["project.json"]); sess.note = null; sess.sel = sess.sheet; sess.sheet = null;
     return { ...host, dirty: true, leave: false, test: false };
   }
   const here = (): Mark | null => sess.sheet === null ? null : placed.find((item) => sess.sheet !== null && same(item, sess.sheet)) ?? null;
```

The whole file at `54d461ce` (348 lines, git blob `3ea9b5866b9605e29754a7aa1515eb5bc3f76985`, sha256 `9d6143c17c4dd4991c0f9d6b4d3d67c16ace509276b1be0b70d5dffe3e1fe0d7`):

```ts
import { badge, stageFor } from "../../src/editor/unit/panel.ts";
import { prefix, ulid, type DocText } from "../../src/editor/project/home.ts";
import { planSave } from "../../src/editor/project/save.ts";
import { paintCells, startNew } from "../../src/editor/stage/paint.ts";
import { retile } from "../../src/editor/stage/retile.ts";
import { addEnemy, addNeutral, addSpawn, attachTalk, infoText, moveEntry, placeRows, refuse, removeEntry, standHere, type PlaceList } from "../../src/editor/stage/place.ts";
import { addLink, linkOn, removeLink, setAutosave } from "../../src/editor/stage/links.ts";
import { closedType, sheetRows, typeLabel, type SheetRow } from "../../src/editor/stage/sheet.ts";
import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
import { canUndo, pop, push } from "../../src/editor/stage/undo.ts";
import type { ProjectFiles } from "../../src/project/load/types.ts";
import { parseProject } from "./project-files.ts";
import { rulesOpen, rulesSheet } from "./rules-panel.ts";
import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
import { commitWrites, readTree, type MakerStore } from "./store.ts";
import { icon } from "./icons.ts";
import { cellPictures, chipPicture } from "./map-pictures.ts";
import { seg } from "./widgets.ts";
import { aimOf, moreSheet, objectsSheet, paintSheet, toolBar, toolOf, type LinkKind, type Tool } from "./tool-bar.ts";
type Obj = Record<string, unknown>;
type Cell = { readonly c: number; readonly r: number };
type Mark = { readonly c: number; readonly r: number; readonly letter: string; readonly pill: string; readonly name: string; readonly list: PlaceList; readonly index: number; readonly id: string; readonly n: number };
type Spot = { list: PlaceList; index: number; name: string };
export type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly banner: string | null; readonly dirty: boolean };
export type StageOut = Host & { readonly leave: boolean; readonly test: boolean; readonly then?: readonly string[]; readonly unitId?: string; readonly stageId?: string };
export type Io = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes?: () => Uint8Array };
export type Saved = { readonly ok: true; readonly files: DocText; readonly rev: number; readonly dirty: boolean } | { readonly ok: false; readonly error: "writeFailed" | "staleRev" | "readOnly"; readonly message: string; readonly files: DocText; readonly rev: number; readonly dirty: true };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const amp = String.fromCharCode(38);
const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; simple: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null };
const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, simple: false, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null });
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
type Got = Exclude<ReturnType<typeof bundle>, { readonly error: string }>;
function linkable(got: Got, placed: readonly Mark[], cell: Cell): boolean {
  const link = linkOn(got.stage, cell.c, cell.r);
  const typed = link !== null && (link["type"] === "stairs" || link["type"] === "door" || link["type"] === "gate");
  return !typed && !placed.some((item) => same(item, cell)) && !closedType(got.slice, tileId(got.map, cell.c, cell.r));
}
function toolHtml(got: Got, host: Host, others: boolean): string {
  if (sess.tool === "paint") {
    const chips = sheetRows(got.slice, false).map((row) => ({ id: row.id, label: row.label, tone: tone(row.id), pic: chipPicture(got.parsed, got.map, row.id) }));
    return paintSheet(chips, sess.painting, sess.label);
  }
  if (sess.tool === "objects") return objectsSheet(sess.aim, others);
  if (sess.tool !== "more") return "";
  return moreSheet({ gridOn: sess.gridOn, simple: sess.simple, size: `${String(got.map["cols"])}×${String(got.map["rows"])}`, readOnly: host.readOnly });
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
    const pics = sess.simple ? "" : cellPictures(files, map, c, r, mark === null ? null : mark.id), bare = pics !== "" && glyph === "" ? " pic-on" : "";
    html += `<button type="button" class="cell t-${tone(id)}${on}${bare}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${pics}<span>${esc(text)}</span>${who}${star}</button>`;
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
  const bar = `<header class="topbar wrap"><button type="button" class="btn icon bare" data-act="m:menu" aria-label="Game menu">${icon("menu")}</button><h1><button type="button" class="switch" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button></h1><button type="button" class="btn primary" data-act="s:test">${icon("play")}Test</button></header>`;
  const cell = sess.sheet, mark = cell === null ? null : placed.find((item) => same(item, cell)) ?? null;
  const names = stageRows(host.files), linked = mark === null && cell !== null ? linkOn(got.stage, cell.c, cell.r) : null, linkType = linked !== null && (linked["type"] === "stairs" || linked["type"] === "door" || linked["type"] === "gate") ? linked["type"] : null;
  const rows = sheetRows(got.slice, mark !== null);
  const group = (title: SheetRow["group"]): string => { const mine = rows.filter((row) => row.group === title); return mine.length === 0 || cell === null ? "" : `<p class="sub">${title}</p>${mine.map((row) => `<button type="button" class="pick" data-act="s:type:${esc(row.id)}" aria-pressed="${tileId(got.map, cell.c, cell.r) === row.id ? "true" : "false"}">${esc(row.label)}</button>`).join("")}`; };
  const stood = linkType !== null ? `${seg("Autosave here", linked?.["autosave"] === true, "s:autosave")}<button type="button" class="btn danger" data-act="s:unlink">Remove link</button>` : mark === null ? "" : `${unitButtons(mark.pill === "NPC", mark.id !== "" && stageFor(got.parsed, mark.id) !== null)}`;
  const place = cell !== null && linkable(got, placed, cell) ? placeButtons(placeRows(got.stage)) : "";
  const linkBtns = place !== "" && names.some((row) => row.id !== stageId) ? `<p class="sub">Link</p>${(["stairs", "door", "gate"] as const).map((type) => `<button type="button" class="btn ghost" data-act="s:link:${type}">${LINK_LABEL[type]}</button>`).join("")}` : "";
  const title = linkType !== null ? `${esc(LINK_LABEL[linkType])} to ${esc(typeof linked?.["to"] === "string" ? names.find((row) => row.id === linked["to"])?.name ?? "Stage" : "")}` : mark === null ? "Add here" : `${esc(mark.name)} · ${esc(teamOf(mark.pill))}`;
  const where = mark === null && cell !== null ? `<p class="sub">Tile ${cell.c},${cell.r}</p>` : "";
  const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
  const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}${seg("Simple blocks", sess.simple, "s:simple")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
  const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
  const noted = sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
  const painting = sess.painting === null ? "" : `<div class="chip" role="status"><span>Painting ${esc(sess.label)} · Tap more tiles</span><button type="button" class="btn ghost" data-act="s:done">Done</button></div>`;
  const chip = `${sess.tool === "paint" ? "" : painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${noted}`;
  const dock = chip === "" ? "" : `<div class="dock">${chip}</div>`;
  const info = infoText(got.stage, chosen(got.parsed, got.stage).length).map((line) => `<p class="sub">${esc(line)}</p>`).join("");
  const who = sess.ask === null ? "" : askName(got.parsed, got.stage, sess.ask);
  const ask = sess.ask === null ? "" : sess.talking ? talkSheet(who, talkLimit(got.slice), sess.line) : askSheet(who);
  const pick = sess.pick === null ? "" : unitPicker(unitChoices(got.parsed));
  const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
  const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
  const undo = host.readOnly || over !== "" || sess.tool !== null || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed)}</div>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
}
function kept(host: Host): StageOut { return { ...host, leave: false, test: false }; }
async function pickTool(next: Tool | null, stageId: string, host: Host, io: Io): Promise<StageOut> {
  if (next === null) return kept(host);
  if (host.readOnly && (next === "paint" || next === "objects")) return kept(host);
  sess.tool = next === sess.tool || next === "rules" ? null : next;
  sess.aim = null;
  sess.sheet = null;
  sess.note = null;
  const out = sess.painting === null ? kept(host) : await stageClick("s:done", stageId, host, io);
  return next === "rules" ? { ...out, then: ["r:open"] } : out;
}
function moreRow(name: string, stageId: string, host: Host): StageOut {
  sess.tool = null;
  const got = bundle(host.files, stageId);
  const mapId = "error" in got ? "" : String(got.stage["mapRef"]);
  const rows: Record<string, readonly string[]> = { art: ["b:open"], view: ["s:view"], fresh: ["s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
  const then = rows[name];
  return then === undefined ? kept(host) : { ...kept(host), then };
}
function aimTool(got: Got, placed: readonly Mark[], cell: Cell, host: Host): StageOut {
  if (sess.tool !== "objects" || sess.aim === null) return kept(host);
  sess.sel = cell;
  if (!linkable(got, placed, cell)) {
    sess.note = "Can't link here";
    return kept(host);
  }
  sess.note = null;
  sess.sheet = cell;
  sess.link = sess.aim;
  sess.aim = null;
  return kept(host);
}
export async function stageClick(act: string, stageId: string, host: Host, io: Io): Promise<StageOut> {
  if (act === "s:back") { if (host.readOnly || sess.draft === null) return { ...host, leave: true, test: false }; const saved = await writeMap(io, host.files, host.rev, sess.draft); return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: host.readOnly ? host.banner : null, leave: true, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false }; }
  if (act === "s:test") return { ...host, leave: false, test: true };
  if (act === "s:close") { sess.sheet = null; sess.view = false; sess.confirm = false; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null; return kept(host); }
  if (act === "s:view") { sess.view = true; sess.sheet = null; sess.confirm = false; return kept(host); }
  if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
  if (act === "s:simple") {
    sess.simple = !sess.simple;
    return kept(host);
  }
  if (act.startsWith("s:tool:")) return pickTool(toolOf(act.slice(7)), stageId, host, io);
  if (act.startsWith("s:more:")) return moreRow(act.slice(7), stageId, host);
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
    return saveDocs(io, host, { [sess.path]: retile(fresh.map, got.parsed["project.json"]), [sess.stagePath]: fresh.stage });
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
      if (sess.draft === null) {
        sess.stack = push(sess.stack, structuredClone(map) as Obj);
      }
      sess.draft = retile(paintCells(map, [cell], sess.painting), got.parsed["project.json"]); sess.note = null; sess.sel = cell; sess.sheet = null;
      return { ...host, dirty: true, leave: false, test: false };
    }
    if (sess.tool !== null) return aimTool(got, placed, cell, host);
    sess.sheet = cell; sess.sel = cell; sess.view = false; sess.confirm = false; return kept(host);
  }
  if (act.startsWith("s:paint:") && sess.tool === "paint") {
    const row = sheetRows(got.slice, false).find((item) => item.id === act.slice(8));
    if (row === undefined) return kept(host);
    sess.painting = row.id;
    sess.label = row.label;
    sess.note = null;
    return kept(host);
  }
  if (act.startsWith("s:aim:") && sess.tool === "objects" && stageRows(host.files).some((row) => row.id !== stageId)) {
    sess.aim = aimOf(act.slice(6));
    sess.note = null;
    return kept(host);
  }
  if (act.startsWith("s:type:")) {
    const id = act.slice(7), rows = sheetRows(got.slice, sess.sheet !== null && placed.some((item) => sess.sheet !== null && same(item, sess.sheet))), row = rows.find((item) => item.id === id);
    if (row === undefined || sess.sheet === null) return kept(host);
    const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    if (sess.painting === null) sess.stack = push(sess.stack, structuredClone(map) as Obj);
    sess.painting = row.id; sess.label = row.label; sess.draft = retile(paintCells(map, [sess.sheet], row.id), got.parsed["project.json"]); sess.note = null; sess.sel = sess.sheet; sess.sheet = null;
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

### `tools/maker/tool-bar.ts` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/tools/maker/tool-bar.ts b/tools/maker/tool-bar.ts
index e7a7463..a26d354 100644
--- a/tools/maker/tool-bar.ts
+++ b/tools/maker/tool-bar.ts
@@ -8,8 +8,8 @@ const esc = (t: string): string => [...t].map((ch) => {
 }).join("");
 export type Tool = "paint" | "objects" | "rules" | "more";
 export type LinkKind = keyof typeof LINK_LABEL;
-export type Chip = { readonly id: string; readonly label: string; readonly tone: string };
-export type MoreHost = { readonly gridOn: boolean; readonly size: string; readonly readOnly: boolean };
+export type Chip = { readonly id: string; readonly label: string; readonly tone: string; readonly pic: string };
+export type MoreHost = { readonly gridOn: boolean; readonly simple: boolean; readonly size: string; readonly readOnly: boolean };
 const TOOLS: readonly { readonly id: Tool; readonly glyph: IconName; readonly name: string }[] = [
   { id: "paint", glyph: "paint", name: "Paint" },
   { id: "objects", glyph: "objects", name: "Objects" },
@@ -38,7 +38,7 @@ function toolSheet(tool: Tool, title: string, inner: string): string {
   return `<div class="tool-sheet" role="dialog" data-sheet="${tool}"><div class="sheet-head"><h2>${title}</h2>${close}</div>${inner}</div>`;
 }
 export function paintSheet(chips: readonly Chip[], picked: string | null, label: string): string {
-  const items = chips.map((chip) => `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}><span class="sw t-${chip.tone}"></span>${esc(chip.label)}</button>`);
+  const items = chips.map((chip) => `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic === "" ? `<span class="sw t-${chip.tone}"></span>` : chip.pic}${esc(chip.label)}</button>`);
   const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`;
   return toolSheet("paint", "Paint", `<p class="sub">Pick a ground, then tap tiles.</p><div class="chips">${items.join("")}</div>${line}`);
 }
@@ -53,7 +53,7 @@ function row(act: string, glyph: IconName, name: string, meta: string, danger: b
   return `<button type="button" class="list-row${danger ? " danger" : ""}" data-act="s:more:${act}">${icon(glyph)}<span class="grow">${name}</span>${tail}${icon("chevron")}</button>`;
 }
 export function moreSheet(host: MoreHost): string {
-  const rows = [row("art", "image", "Background art", "", false), row("view", "grid", "View", host.gridOn ? "Grid lines on" : "Grid lines off", false)];
+  const rows = [row("art", "image", "Background art", "", false), row("view", "grid", "View", `${host.gridOn ? "Grid lines on" : "Grid lines off"} · ${host.simple ? "Simple blocks on" : "Simple blocks off"}`, false)];
   if (!host.readOnly) {
     rows.push(row("fresh", "plus", "Start new", "", true), row("resize", "resize", "Resize", host.size, false), row("rename", "edit", "Rename", "", false));
   }
```

The whole file at `54d461ce` (61 lines, git blob `a26d354cf70828d96ce92b3860a194e349e5e3d0`, sha256 `97452a1b4ad3f26544b23e1593221ee3916647bdb8db5103f54ea307130de637`):

```ts
import { icon, type IconName } from "./icons.ts";
import { LINK_LABEL } from "./stage-sheets.ts";
const amp = String.fromCharCode(38);
const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
const esc = (t: string): string => [...t].map((ch) => {
  const hit = ENT[ch];
  return hit === undefined ? ch : hit;
}).join("");
export type Tool = "paint" | "objects" | "rules" | "more";
export type LinkKind = keyof typeof LINK_LABEL;
export type Chip = { readonly id: string; readonly label: string; readonly tone: string; readonly pic: string };
export type MoreHost = { readonly gridOn: boolean; readonly simple: boolean; readonly size: string; readonly readOnly: boolean };
const TOOLS: readonly { readonly id: Tool; readonly glyph: IconName; readonly name: string }[] = [
  { id: "paint", glyph: "paint", name: "Paint" },
  { id: "objects", glyph: "objects", name: "Objects" },
  { id: "rules", glyph: "rules", name: "Rules" },
  { id: "more", glyph: "more", name: "More" },
];
const KINDS: readonly LinkKind[] = ["stairs", "door", "gate"];
const pressed = (on: boolean): string => `aria-pressed="${on ? "true" : "false"}"`;
export function toolOf(text: string): Tool | null {
  const hit = TOOLS.find((item) => item.id === text);
  return hit === undefined ? null : hit.id;
}
export function aimOf(text: string): LinkKind | null {
  const hit = KINDS.find((item) => item === text);
  return hit === undefined ? null : hit;
}
export function toolBar(open: Tool | null, readOnly: boolean): string {
  const items = TOOLS.map((item) => {
    const off = readOnly && (item.id === "paint" || item.id === "objects") ? " disabled" : "";
    return `<button type="button" class="tool" data-act="s:tool:${item.id}" ${pressed(item.id === open)}${off}>${icon(item.glyph)}<span>${item.name}</span></button>`;
  });
  return `<nav class="toolbar" aria-label="Tools">${items.join("")}</nav>`;
}
function toolSheet(tool: Tool, title: string, inner: string): string {
  const close = `<button type="button" class="btn icon" data-act="s:tool:${tool}" aria-label="Close">${icon("close")}</button>`;
  return `<div class="tool-sheet" role="dialog" data-sheet="${tool}"><div class="sheet-head"><h2>${title}</h2>${close}</div>${inner}</div>`;
}
export function paintSheet(chips: readonly Chip[], picked: string | null, label: string): string {
  const items = chips.map((chip) => `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}>${chip.pic === "" ? `<span class="sw t-${chip.tone}"></span>` : chip.pic}${esc(chip.label)}</button>`);
  const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`;
  return toolSheet("paint", "Paint", `<p class="sub">Pick a ground, then tap tiles.</p><div class="chips">${items.join("")}</div>${line}`);
}
export function objectsSheet(aim: LinkKind | null, others: boolean): string {
  const off = others ? "" : " disabled";
  const items = KINDS.map((id) => `<button type="button" class="pick" data-act="s:aim:${id}" ${pressed(id === aim)}${off}>${LINK_LABEL[id]}</button>`);
  const line = others ? "Pick one, then tap a tile." : "Add a second stage to link to.";
  return toolSheet("objects", "Objects", `<p class="sub">${line}</p><div class="chips">${items.join("")}</div>`);
}
function row(act: string, glyph: IconName, name: string, meta: string, danger: boolean): string {
  const tail = meta === "" ? "" : `<span class="meta">${esc(meta)}</span>`;
  return `<button type="button" class="list-row${danger ? " danger" : ""}" data-act="s:more:${act}">${icon(glyph)}<span class="grow">${name}</span>${tail}${icon("chevron")}</button>`;
}
export function moreSheet(host: MoreHost): string {
  const rows = [row("art", "image", "Background art", "", false), row("view", "grid", "View", `${host.gridOn ? "Grid lines on" : "Grid lines off"} · ${host.simple ? "Simple blocks on" : "Simple blocks off"}`, false)];
  if (!host.readOnly) {
    rows.push(row("fresh", "plus", "Start new", "", true), row("resize", "resize", "Resize", host.size, false), row("rename", "edit", "Rename", "", false));
  }
  return toolSheet("more", "More", rows.join(""));
}
```

### `data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json b/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
index e6f3383..4058f7b 100644
--- a/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
+++ b/data/templates/demo.tileproj/maps/map_01JDAM00000000000000000001.json
@@ -13,65 +13,66 @@
   "layers": [
     {
       "id": "ground",
-      "tileset": null,
+      "tileset": "asset_1acb525986a436a3",
       "aboveUnits": false,
       "visible": true,
       "tiles": [
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null,
-        null
-      ]
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        472,
+        0,
+        0,
+        0,
+        0,
+        257,
+        0,
+        0,
+        0,
+        0,
+        0,
+        393,
+        153,
+        0,
+        0,
+        0,
+        0,
+        321,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        474,
+        487,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0,
+        0
+      ],
+      "autotile": 8
     }
   ],
   "logic": {
```

The whole file at `54d461ce` (144 lines, git blob `4058f7b9835e6dc719ed866632d28c324fc879dc`, sha256 `f60f6dbaeb9b36c0da08d1fc38bf765f995c592de3024c58ab960946972ac7b8`):

```json
{
  "kind": "map",
  "formatVersion": 5,
  "id": "map_01JDAM00000000000000000001",
  "rev": 1,
  "name": "Demo 6x9",
  "cols": 6,
  "rows": 9,
  "tile": null,
  "background": {
    "layers": []
  },
  "layers": [
    {
      "id": "ground",
      "tileset": "asset_1acb525986a436a3",
      "aboveUnits": false,
      "visible": true,
      "tiles": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        472,
        0,
        0,
        0,
        0,
        257,
        0,
        0,
        0,
        0,
        0,
        393,
        153,
        0,
        0,
        0,
        0,
        321,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        474,
        487,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "autotile": 8
    }
  ],
  "logic": {
    "terrain": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "palette": {
      "0": "floor",
      "1": "water",
      "2": "wall-block"
    },
    "edges": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
```

### `data/templates/demo.tileproj/project.json` (generated, edited)

This file is the generator's output at `54d461ce` (2345 lines, 46134 bytes, git blob `fc02411464451ed132ffa55ffd0e7c2ecf9721af`, sha256 `7aa03299b4ac46b63a721795776426e9404eeb8a3f9336dd0e71e527772b7c19`). The exact diff from `a6889195` is 2320 lines (+2297 −6), almost all the new asset catalogue. This record does not repeat that diff or the whole file. On a rebuild, run `node tools/project/pack-template.ts` and check `git hash-object data/templates/demo.tileproj/project.json` equals `fc02411464451ed132ffa55ffd0e7c2ecf9721af` (or the sha256 above). Do not hand-edit it.

### `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json
index 548e82e..52f45e6 100644
--- a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json
+++ b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000001.json
@@ -4,7 +4,7 @@
   "id": "unit_01JDAN00000000000000000001",
   "rev": 1,
   "name": "Knight",
-  "sprite": null,
+  "sprite": "asset_341db3a88e232227",
   "setupIds": [],
   "stats": {},
   "history": {
```

The whole file at `54d461ce` (17 lines, git blob `52f45e643fe19cf26aff9b947ecb9a26fb19a998`, sha256 `0d8ae588d333cc64a16eb55afc860c4131a253b55573cb4d9105f2b5700e462f`):

```json
{
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000001",
  "rev": 1,
  "name": "Knight",
  "sprite": "asset_341db3a88e232227",
  "setupIds": [],
  "stats": {},
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
```

### `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json
index 2edfc3f..d540395 100644
--- a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json
+++ b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000002.json
@@ -4,7 +4,7 @@
   "id": "unit_01JDAN00000000000000000002",
   "rev": 1,
   "name": "Archer",
-  "sprite": null,
+  "sprite": "asset_176b2fee9de99983",
   "setupIds": [
     "setup_01JDAT00000000000000000004",
     "setup_01JDAT00000000000000000005"
```

The whole file at `54d461ce` (29 lines, git blob `d540395dfc5ff6e49cce5ec26cf25114369b4ab8`, sha256 `e2d1e32e97b7885bd5e7551a491c2860b234a4c32eb7a1c8ca70ba5e93853e37`):

```json
{
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000002",
  "rev": 1,
  "name": "Archer",
  "sprite": "asset_176b2fee9de99983",
  "setupIds": [
    "setup_01JDAT00000000000000000004",
    "setup_01JDAT00000000000000000005"
  ],
  "stats": {
    "unit_hp": {
      "value": 6,
      "rev": 1
    },
    "unit_atk": {
      "value": 2,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
```

### `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json
index 955bb38..b88e4af 100644
--- a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json
+++ b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000003.json
@@ -4,7 +4,7 @@
   "id": "unit_01JDAN00000000000000000003",
   "rev": 1,
   "name": "Cleric",
-  "sprite": null,
+  "sprite": "asset_943a88e4667c9547",
   "setupIds": [],
   "stats": {
     "unit_hp": {
```

The whole file at `54d461ce` (22 lines, git blob `b88e4af84dfba6914be9a02e69e0ca22bbfe27d4`, sha256 `fc215c61aa28d45ef8e75b59811c3a328b9bdf693ef90158fef327b72b3c0546`):

```json
{
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000003",
  "rev": 1,
  "name": "Cleric",
  "sprite": "asset_943a88e4667c9547",
  "setupIds": [],
  "stats": {
    "unit_hp": {
      "value": 7,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
```

### `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json
index 1f88395..d47009f 100644
--- a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json
+++ b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000004.json
@@ -4,7 +4,7 @@
   "id": "unit_01JDAN00000000000000000004",
   "rev": 1,
   "name": "Wolf",
-  "sprite": null,
+  "sprite": "asset_71a22df8baed503f",
   "setupIds": [],
   "stats": {
     "unit_hp": {
```

The whole file at `54d461ce` (22 lines, git blob `d47009f6d54527a27ec8daca0633a0b024f6ae86`, sha256 `1b6708ba224fbdc17e78f447595defb39a1c3e66b7adb7687e47e770d8c87a40`):

```json
{
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000004",
  "rev": 1,
  "name": "Wolf",
  "sprite": "asset_71a22df8baed503f",
  "setupIds": [],
  "stats": {
    "unit_hp": {
      "value": 4,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
```

### `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json
index 2f9ce57..7305774 100644
--- a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json
+++ b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000005.json
@@ -4,7 +4,7 @@
   "id": "unit_01JDAN00000000000000000005",
   "rev": 1,
   "name": "Villager",
-  "sprite": null,
+  "sprite": "asset_455dbbb90711c7fe",
   "setupIds": [],
   "stats": {
     "unit_hp": {
```

The whole file at `54d461ce` (26 lines, git blob `7305774ef4cb59f4324afc928d1ffdda3d8bd293`, sha256 `6310946bba8c45e47bb271acc6dfd7fd88e9b66b04af500837256365240540c2`):

```json
{
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000005",
  "rev": 1,
  "name": "Villager",
  "sprite": "asset_455dbbb90711c7fe",
  "setupIds": [],
  "stats": {
    "unit_hp": {
      "value": 4,
      "rev": 1
    },
    "unit_atk": {
      "value": 0,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
```

### `data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json
index ae125eb..43a75e5 100644
--- a/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json
+++ b/data/templates/demo.tileproj/units/unit_01JDAN00000000000000000007.json
@@ -4,7 +4,7 @@
   "id": "unit_01JDAN00000000000000000007",
   "rev": 1,
   "name": "Merchant",
-  "sprite": null,
+  "sprite": "asset_a5c0832297ce0b31",
   "setupIds": [],
   "stats": {
     "unit_hp": {
```

The whole file at `54d461ce` (26 lines, git blob `43a75e51aa8f450eb731bdd3d5fc010b1830661b`, sha256 `ef24a7d430fae7ead24494d2caeb68967ef169bf516d96bf6ab9a9a9c9df7458`):

```json
{
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000007",
  "rev": 1,
  "name": "Merchant",
  "sprite": "asset_a5c0832297ce0b31",
  "setupIds": [],
  "stats": {
    "unit_hp": {
      "value": 5,
      "rev": 1
    },
    "unit_atk": {
      "value": 0,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
```

### `handoff/steps/tests/s3-test/touch-smoke.mjs` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/handoff/steps/tests/s3-test/touch-smoke.mjs b/handoff/steps/tests/s3-test/touch-smoke.mjs
index 89ae5e2..3ef8220 100644
--- a/handoff/steps/tests/s3-test/touch-smoke.mjs
+++ b/handoff/steps/tests/s3-test/touch-smoke.mjs
@@ -19,6 +19,7 @@ const tileOf = (cam, ox, oy) => { const f = fitView(cam.w, cam.h, cam.s, 16, 16)
 const tapCell = async (page, c, r) => { const g = await shot(page), at = screenOf(g, c, r); await page.evaluate(() => { window.__up = null; }); await page.touchscreen.tap(at.x, at.y); await page.waitForTimeout(60); const up = await page.evaluate(() => window.__up), tile = up === null ? null : tileOf(up.cam, up.x, up.y); if (up === null || up.trust !== true || tile === null || tile.c !== c || tile.r !== r) throw new Error(`tap ${c},${r} -> ${JSON.stringify({ at, up, tile })}`); };
 const until = async (page, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await page.evaluate(() => window.__wait())) return; await page.waitForTimeout(40); } throw new Error("timeout"); };
 const fingers = async (page, pts) => { const cdp = await page.context().newCDPSession(page); const send = (type, at) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: at.map((p, i) => ({ x: p[0], y: p[1], id: i + 1 })) }); await send("touchStart", pts); for (let i = 1; i <= 6; i += 1) await send("touchMove", pts.map((p) => [p[0] + p[2] * i, p[1] + p[3] * i])); await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await cdp.detach(); };
+const PLAIN = async () => { const root = await navigator.storage.getDirectory(), projects = await (await root.getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), text = async (d, n) => (await (await d.getFileHandle(n)).getFile()).text(), put = async (d, n, s) => { const w = await (await d.getFileHandle(n)).createWritable(); await w.write(s); await w.close(); }; let last = ""; for (const id of await Array.fromAsync(projects.keys())) { if (!id.startsWith("project_")) continue; last = id; const dir = await projects.getDirectoryHandle(id), project = JSON.parse(await text(dir, "project.json")); project.project.assets = {}; delete project.project.settings.tileSize; await put(dir, "project.json", JSON.stringify(project)); for (const sub of ["maps", "units"]) { const d = await dir.getDirectoryHandle(sub); for (const name of await Array.fromAsync(d.keys())) { const doc = JSON.parse(await text(d, name)); delete doc.sprite; for (const layer of doc.layers ?? []) layer.tileset = null; await put(d, name, JSON.stringify(doc)); } } const assets = await dir.getDirectoryHandle("assets"); for (const name of await Array.fromAsync(assets.keys())) await assets.removeEntry(name); } return last; }; // F3b: back to the pre-pack demo (no pictures, 16 px), so this smoke keeps testing what it was written for
 const press = async (page, name) => { const btn = page.getByRole("button", { name }); await btn.first().waitFor({ timeout: 15000 }); await btn.first().scrollIntoViewIfNeeded(); const box = await btn.first().boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); await page.waitForTimeout(80); };
 try {
   const run = async (width) => {
@@ -28,6 +29,7 @@ try {
     page.on("request", (r) => { const u = r.url(); if (!(u.startsWith(origin) || u.startsWith("data:") || u.startsWith("blob:"))) ext.push(u); });
     await page.goto(`${origin}/maker/`, { waitUntil: "load" });
     await press(page, "New project"); await press(page, "Continue"); await press(page, "Create");
+    await page.waitForSelector(".toolbar"); const plain = await page.evaluate(PLAIN); await page.goto(`${origin}/maker/`, { waitUntil: "load" }); await page.locator(`[data-act="open:${plain}"]`).last().click(); await page.waitForSelector(".toolbar");
     const testAt = await page.locator('[data-act="s:test"]').boundingBox(); if (testAt === null) throw new Error("no test");
     await press(page, "Test");
     await page.waitForFunction(() => location.search.includes("project=") && window.__play !== undefined && window.__hud !== undefined && window.__driver.stats.draws > 0, null, { timeout: 15000 });
```

The remainder of the file is unchanged from `a6889195`. At `54d461ce` it is 131 lines, git blob `3ef82209ac77331f16dfa94ac7216b52d0e729be`, sha256 `7ca7f51a469784fb3cb298055d6f777c3bc49e9df2fa748bd7d728e23b027ebd`. This record does not repeat the unchanged body: it holds a pre-existing Playwright helper default that this step did not touch.

### `handoff/steps/tests/s6b-levels/smoke.mjs` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/handoff/steps/tests/s6b-levels/smoke.mjs b/handoff/steps/tests/s6b-levels/smoke.mjs
index 6ac00fe..5613f77 100644
--- a/handoff/steps/tests/s6b-levels/smoke.mjs
+++ b/handoff/steps/tests/s6b-levels/smoke.mjs
@@ -13,6 +13,7 @@ await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
 const shots = join(tmpdir(), "s6b-shots"); mkdirSync(shots, { recursive: true });
 let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
 const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
+const PLAIN = async () => { const root = await navigator.storage.getDirectory(), projects = await (await root.getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), text = async (d, n) => (await (await d.getFileHandle(n)).getFile()).text(), put = async (d, n, s) => { const w = await (await d.getFileHandle(n)).createWritable(); await w.write(s); await w.close(); }; let last = ""; for (const id of await Array.fromAsync(projects.keys())) { if (!id.startsWith("project_")) continue; last = id; const dir = await projects.getDirectoryHandle(id), project = JSON.parse(await text(dir, "project.json")); project.project.assets = {}; delete project.project.settings.tileSize; await put(dir, "project.json", JSON.stringify(project)); for (const sub of ["maps", "units"]) { const d = await dir.getDirectoryHandle(sub); for (const name of await Array.fromAsync(d.keys())) { const doc = JSON.parse(await text(d, name)); delete doc.sprite; for (const layer of doc.layers ?? []) layer.tileset = null; await put(d, name, JSON.stringify(doc)); } } const assets = await dir.getDirectoryHandle("assets"); for (const name of await Array.fromAsync(assets.keys())) await assets.removeEntry(name); } return last; }; // F3b: back to the pre-pack demo (no pictures, 16 px), so this smoke keeps testing what it was written for
 const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).last(); await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) throw new Error(`no ${act}`); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
 const press = async (page, name, exact = false) => { const btn = page.getByRole("button", { name, exact }).first(); await btn.waitFor({ timeout: 15000 }); await btn.scrollIntoViewIfNeeded(); const box = await btn.boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); };
 const waitText = (page, s) => page.waitForFunction((s) => document.body.innerText.includes(s), s, { timeout: 15000 });
@@ -30,7 +31,7 @@ try {
     const big = async () => page.evaluate(() => [...document.querySelectorAll("button, input")].filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && (b.width < 48 || b.height < 48); }).map((el) => `${el.getAttribute("data-act") ?? el.getAttribute("aria-label") ?? el.tagName} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`));
     const step = async (name, fn) => { try { await fn(); check(`${name} @${width}`, errs.length === 0, errs.length === 0 ? "ok" : errs.join(" | ")); } catch (e) { check(`${name} @${width}`, false, String(e && e.message ? e.message : e).replace(/\s+/g, " ").slice(0, 400)); } };
     await page.goto(`${origin}/maker/`, { waitUntil: "load" });
-    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); await tap(page, "m:menu"); await tap(page, "m:levels");
+    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); await page.waitForSelector(".toolbar"); const plain = await page.evaluate(PLAIN); await page.goto(`${origin}/maker/`, { waitUntil: "load" }); await page.locator(`[data-act="open:${plain}"]`).last().click(); await page.waitForSelector(".toolbar"); await tap(page, "m:menu"); await tap(page, "m:levels");
     await step("1 levels off then on", async () => {
       await page.locator('[data-act="l:on"]').scrollIntoViewIfNeeded(); await waitText(page, "Levels: Off"); await shot("01-levels-off");
       await tap(page, "l:on"); await waitText(page, "Levels: 9 · 112 XP to the top"); await quiet(page); await page.locator('[data-act="l:open"]').scrollIntoViewIfNeeded(); await shot("02-levels-on");
```

The remainder of the file is unchanged from `a6889195`. At `54d461ce` it is 94 lines, git blob `5613f77db3f1b26fafc7213ff5f4be3a5a5974c4`, sha256 `3f7a6fd2ee024cc3808ae02bbdad63656960fa50bba2f8db41b6cad935dbbb76`. This record does not repeat the unchanged body: it holds a pre-existing Playwright helper default that this step did not touch.

### `handoff/steps/tests/s9-art-backgrounds/smoke.mjs` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/handoff/steps/tests/s9-art-backgrounds/smoke.mjs b/handoff/steps/tests/s9-art-backgrounds/smoke.mjs
index 66763b6..817f081 100644
--- a/handoff/steps/tests/s9-art-backgrounds/smoke.mjs
+++ b/handoff/steps/tests/s9-art-backgrounds/smoke.mjs
@@ -13,6 +13,7 @@ const out = join(root, `handback/step-09-art-backgrounds/${REV}`); mkdirSync(out
 const STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000000000000001.json";
 let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
 const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
+const PLAIN = async () => { const root = await navigator.storage.getDirectory(), projects = await (await root.getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), text = async (d, n) => (await (await d.getFileHandle(n)).getFile()).text(), put = async (d, n, s) => { const w = await (await d.getFileHandle(n)).createWritable(); await w.write(s); await w.close(); }; let last = ""; for (const id of await Array.fromAsync(projects.keys())) { if (!id.startsWith("project_")) continue; last = id; const dir = await projects.getDirectoryHandle(id), project = JSON.parse(await text(dir, "project.json")); project.project.assets = {}; delete project.project.settings.tileSize; await put(dir, "project.json", JSON.stringify(project)); for (const sub of ["maps", "units"]) { const d = await dir.getDirectoryHandle(sub); for (const name of await Array.fromAsync(d.keys())) { const doc = JSON.parse(await text(d, name)); delete doc.sprite; for (const layer of doc.layers ?? []) layer.tileset = null; await put(d, name, JSON.stringify(doc)); } } const assets = await dir.getDirectoryHandle("assets"); for (const name of await Array.fromAsync(assets.keys())) await assets.removeEntry(name); } return last; }; // F3b: back to the pre-pack demo (no pictures, 16 px), so this smoke keeps testing what it was written for
 const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).last(); await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) throw new Error(`no ${act}`); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
 const sheet = (page, title) => page.waitForFunction((t) => [...document.querySelectorAll(".sheet h2")].some((h) => h.textContent === t), title, { timeout: 15000 });
 const open = (page, id) => page.goto(`${origin}/maker/?project=${encodeURIComponent(id)}&stage=${encodeURIComponent(STAGE)}&from=project`, { waitUntil: "load" });
@@ -27,6 +28,7 @@ try {
     let id = "";
     await page.goto(`${origin}/maker/`, { waitUntil: "load" });
     await step("1 new", async () => { await tap(page, "new"); await sheet(page, "Pick a start"); await tap(page, "toname"); await sheet(page, "Name it"); await tap(page, "create"); await page.waitForFunction(() => document.body.innerText.includes("Demo stage"), null, { timeout: 15000 }); id = await idOf(); if (id === "") throw new Error("id"); });
+    await page.waitForSelector(".toolbar"); const plain = await page.evaluate(PLAIN); await page.goto(`${origin}/maker/`, { waitUntil: "load" }); await page.locator(`[data-act="open:${plain}"]`).last().click(); await page.waitForSelector(".toolbar");
     await step("2 no background", async () => { await tap(page, "s:test"); await page.waitForFunction(() => window.__play !== undefined && document.querySelector("#board") instanceof HTMLCanvasElement && document.querySelector("#board").width > 0, null, { timeout: 15000 }); const px = await pixels(); if (px === null || px.mag !== 0 || px.cyan !== 0) throw new Error(JSON.stringify(px)); await shot("01-plain"); });
     await step("3 painted", async () => {
       const art = await page.evaluate(async ({ id, map }) => { const c = new OffscreenCanvas(96, 144), g = c.getContext("2d"); if (g === null) throw new Error("2d"); g.fillStyle = "#ff00ff"; g.fillRect(0, 0, 48, 144); g.fillStyle = "#00ffff"; g.fillRect(48, 0, 48, 144); const bytes = new Uint8Array(await (await c.convertToBlob({ type: "image/png" })).arrayBuffer()); const hex = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 16); const asset = `asset_${hex}`; const root = await navigator.storage.getDirectory(); const put = async (path, data) => { const parts = path.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, { create: true }); const w = await (await dir.getFileHandle(leaf, { create: true })).createWritable(); await w.write(data); await w.close(); }; const read = async (path) => { const parts = path.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part); return await (await (await dir.getFileHandle(leaf)).getFile()).text(); }; const pre = `tileengine/projects/${id}/`; const project = JSON.parse(await read(`${pre}project.json`)), doc = JSON.parse(await read(`${pre}${map}`)); project.project.assets[asset] = { name: "Split", ext: "png", origin: { kind: "upload", fileName: "split.png" }, kind: "background" }; doc.background = { layers: [{ assetId: asset, depth: 1, repeat: "none" }] }; await put(`${pre}project.json`, JSON.stringify(project)); await put(`${pre}${map}`, JSON.stringify(doc)); await put(`${pre}assets/${asset}.png`, bytes); return asset; }, { id, map: MAP });
```

The remainder of the file is unchanged from `a6889195`. At `54d461ce` it is 49 lines, git blob `817f08120ea529564f9dcd6a47326836e4573402`, sha256 `53b2fe0d848f212c9f14ee2a115b01781421ecbfaeac376456c1ea2dca9bae26`. This record does not repeat the unchanged body: it holds a pre-existing Playwright helper default that this step did not touch.

### `handoff/steps/tests/s9b-art-upload/smoke.mjs` (edited)

The exact diff from `a6889195`:

```diff
diff --git a/handoff/steps/tests/s9b-art-upload/smoke.mjs b/handoff/steps/tests/s9b-art-upload/smoke.mjs
index d9c2d6c..059660f 100644
--- a/handoff/steps/tests/s9b-art-upload/smoke.mjs
+++ b/handoff/steps/tests/s9b-art-upload/smoke.mjs
@@ -14,6 +14,7 @@ const STAGE = "stage_01JDAS00000000000000000001", MAP = "maps/map_01JDAM00000000
 const WIDE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0x13, 0x88, 0, 0, 0, 10]);
 let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
 const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
+const PLAIN = async () => { const root = await navigator.storage.getDirectory(), projects = await (await root.getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), text = async (d, n) => (await (await d.getFileHandle(n)).getFile()).text(), put = async (d, n, s) => { const w = await (await d.getFileHandle(n)).createWritable(); await w.write(s); await w.close(); }; let last = ""; for (const id of await Array.fromAsync(projects.keys())) { if (!id.startsWith("project_")) continue; last = id; const dir = await projects.getDirectoryHandle(id), project = JSON.parse(await text(dir, "project.json")); project.project.assets = {}; delete project.project.settings.tileSize; await put(dir, "project.json", JSON.stringify(project)); for (const sub of ["maps", "units"]) { const d = await dir.getDirectoryHandle(sub); for (const name of await Array.fromAsync(d.keys())) { const doc = JSON.parse(await text(d, name)); delete doc.sprite; for (const layer of doc.layers ?? []) layer.tileset = null; await put(d, name, JSON.stringify(doc)); } } const assets = await dir.getDirectoryHandle("assets"); for (const name of await Array.fromAsync(assets.keys())) await assets.removeEntry(name); } return last; }; // F3b: back to the pre-pack demo (no pictures, 16 px), so this smoke keeps testing what it was written for
 const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).last(); let last = "no"; for (let i = 0; i < 4; i += 1) { try { await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) { last = "no box"; continue; } await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); return; } catch (e) { last = String(e && e.message ? e.message : e); } } throw new Error(`tap ${act}: ${last}`); };
 const tapSel = async (page, sel) => { const node = page.locator(sel).last(); await node.waitFor({ timeout: 15000 }); const box = await node.boundingBox(); if (box === null) throw new Error(sel); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
 const waitText = (page, s) => page.waitForFunction((s) => document.body.innerText.includes(s), s, { timeout: 15000 });
@@ -28,6 +29,7 @@ try {
     let id = "";
     await page.goto(`${origin}/maker/`, { waitUntil: "load" });
     await step("1 new", async () => { await tap(page, "new"); await waitText(page, "Pick a start"); await tap(page, "toname"); await waitText(page, "Name it"); await tap(page, "create"); await waitText(page, "Demo stage"); id = await page.evaluate(async () => { const projects = await (await (await navigator.storage.getDirectory()).getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), ids = []; for await (const name of projects.keys()) if (name.startsWith("project_")) ids.push(name); if (ids.length !== 1) throw new Error(ids.join(",")); return ids[0]; }); });
+    await page.waitForSelector(".toolbar"); const plain = await page.evaluate(PLAIN); await page.goto(`${origin}/maker/`, { waitUntil: "load" }); await page.locator(`[data-act="open:${plain}"]`).last().click(); await page.waitForSelector(".toolbar");
     await step("2 upload", async () => {
       await tap(page, "s:cell:0,0"); await tap(page, "s:type:water"); await tap(page, "s:done"); await undo(true); await tap(page, "s:tool:more").then(() => tap(page, "s:more:art")); await waitText(page, "No background yet.");
       const buf = await page.evaluate(async () => { const c = new OffscreenCanvas(96, 144), g = c.getContext("2d"); if (g === null) throw new Error("2d"); g.fillStyle = "#ff00ff"; g.fillRect(0, 0, 48, 144); g.fillStyle = "#00ffff"; g.fillRect(48, 0, 48, 144); return [...new Uint8Array(await (await c.convertToBlob({ type: "image/png" })).arrayBuffer())]; });
```

The remainder of the file is unchanged from `a6889195`. At `54d461ce` it is 69 lines, git blob `059660f5e8c248f5e136ffc3c3a74a43d712c536`, sha256 `26c3fc638c956492a7a472082ae0f0d2b2bf2ac8058495408bf600209575eb95`. This record does not repeat the unchanged body: it holds a pre-existing Playwright helper default that this step did not touch.

### Pack PNGs (generated, binary)

The ten new files under `data/templates/demo.tileproj/assets/` are byte-identical to `tools/art-bake/pack/*.png` (same git blob). They are binary; this record does not embed them. On a rebuild, run the generator and compare each sha256 (or `git hash-object`) to the Blob check table.

| File | git blob id | sha256 | bytes |
|---|---|---|---|
| `data/templates/demo.tileproj/assets/asset_07aac8f778572536.png` | `016a622d2a5c269f6d02ffa2478ef65dc6c91807` | `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140` | 585 |
| `data/templates/demo.tileproj/assets/asset_176b2fee9de99983.png` | `20e780eb6f5cf73adabb5af3d10fa2b5fb4d26e5` | `176b2fee9de999832732bc4c26a7156cee266d87359981a259aacf3a4e71cbf4` | 2456 |
| `data/templates/demo.tileproj/assets/asset_1acb525986a436a3.png` | `d35a255a56a7c08f172752da73fecb4f1ecd28b9` | `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94` | 66398 |
| `data/templates/demo.tileproj/assets/asset_341db3a88e232227.png` | `43953ae6f704a250b7e351bf455bf48b30633ef6` | `341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1` | 2115 |
| `data/templates/demo.tileproj/assets/asset_455dbbb90711c7fe.png` | `07ae8421bdc9facf3b7dbb5beedf954ea881c57a` | `455dbbb90711c7fe86a709338caccc3cf37f436c00a35a8faf9ce6b00dff8ff2` | 2224 |
| `data/templates/demo.tileproj/assets/asset_4e35d3f410735c07.png` | `ed9543ab1bd16ecd6898357bc4f3eb7346858622` | `4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c` | 1173 |
| `data/templates/demo.tileproj/assets/asset_71a22df8baed503f.png` | `27eafe0de9721b2af72789486da2e9e9bde58944` | `71a22df8baed503f528c5c12810807774ca39c986f400adda9ce025608c9e80b` | 2401 |
| `data/templates/demo.tileproj/assets/asset_943a88e4667c9547.png` | `1f6b7cb1e667c88e4ad3992e92cc1a8b9ed5b5c2` | `943a88e4667c9547de34ab877197d565ee0bb407a972ee3dd86e6ccc85abf7af` | 2267 |
| `data/templates/demo.tileproj/assets/asset_a5c0832297ce0b31.png` | `f0830ce505bf5f54cca15f7c374182ae09a76b58` | `a5c0832297ce0b31f50f0daf1de2febd5246ead0c3ba4ebca1940d23c7b7894a` | 2396 |
| `data/templates/demo.tileproj/assets/asset_fdf4ea322976111f.png` | `3348e7c6f25219dfc652a9cd622e9dcbcc8cfcb6` | `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d` | 512 |
