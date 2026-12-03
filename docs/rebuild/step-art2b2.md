# step-art2b2: a body + garment recipe, and the 5 humanoid idles (front, back, side) appended to the pack

The rebuild record for ART2b2 (step-art2b2-folk). This is the maker overhaul plan's ART2, part b2 (`docs/maker/ux/maker-overhaul-plan.md` as of `d1c275c7`: the ART2 row at L80, the committed PNGs at L157, § (g) at L159 and L162, and the generated manifest at L176, as the r2 guide on the kit-push base `488b3547` cites them). Counted **396** lines (the trial was 400; the limit is 400; `pack-manifest.json` is generated and is not counted; the five pack PNGs count 0).

This step adds a body + garment layer recipe to the bake (`tools/art-bake/body.ts`: a skin mannequin on b-r5b skeleton5's bones; garments as data rows on its joints; draw order back cloth, body, under-layer, outer, hair/hat, held item) and the 5 humanoids' idles, front, back and side, as data (`tools/art-bake/recipes/folk.ts`: Knight re-made from knight5, Archer, Cleric, Villager from the boy, Merchant from the farmer). `pack.ts` appends the five idle sheets after the house, with 1-frame clips `idle-down`, `idle-up` and `idle-right` at 150 ms, and writes five new pack PNGs plus a regenerated `pack-manifest.json`. The ART2b1 kit-review carry is applied: `edgeTile` throws when `f ≠ 0` on kinds other than pond. Bake-side only: nothing in `src/**`. No bake CLI, RECIPES, app, maker, play, format, data or `map.tile` change. The bake manifest hash stays `7ae71cfa…`. The Wolf is ART2b3, the walks are ART2b4, and the CEO's eye pass on the 6 idles and the silhouette sheet comes before any walk (Ruling 1).

Guide: `docs/maker/steps/step-art2b2-folk.md` r2 (sha256 `d4eb267e5e22be8f88333c57dc9c315e6fb37e077d570c99d49ead31038cd526`, 303 lines, blob `2347ecabc757a227de279673aa9b8ce5089d066e`), already on the kit-push base and on ChatA's base (they are the same sha).

Kit: `handoff/steps/tests/step-art2b2-folk/` (12 files; 11 content files plus `SHA256SUMS` sha256 `3f88e4b5ef072d1a1d0113b9fdf05234edc77a5ad2adfa0a1858e3954077c502`, 11 lines, blob `5719a38662144252739751c85eae6431e1d52911`; the two shipped tests, `plants-art2b2.py`, and `ref/`). The kit was already on main, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `488b354727f33c77257f7b142885d55a7f1a97f5` (3 Dec 02:52:17, tree `f457e9fc7bc20ab55f5dc5dca548500704545f79`). ChatA's branch base, and the ART2b2 kit-push: the r2 guide, the 12-file kit and QA's r2 kit review, docs and handoff only on `3fa29b50` (the ART2b1 record, README row 50 and QA record review). Product (`tests/`, `tools/`, `src/`) matches `3fa29b50` (the ART2b1 merge `2ae725c9` plus the docs-only ART2b1 QA review, record and record review) |
| Trial | EA trialled the step on `3fa29b50`. The r2 kit was OK TO SEND (QA's r2 review `docs/qa/step-art2b2-kit-r2-review.md`: no must-fixes; r2 is this step's one kit review). Trial commit `d59d3b72` (the commit is not in this clone; the trial tree `c55a42f20dbacce158f8786ec489b19b78b77a40` is in the clone and can be read with `git archive c55a42f2`, or recovered by applying `art2b2-trial.patch` on `3fa29b50`). Counted 400/400 (the manifest excluded), floor 1256, plants 70/70. Product (`tests/`, `tools/`, `src/`) at `488b3547` is identical to `3fa29b50`, so the same product files apply on ChatA's base |
| Paste | Kit paste sha256 `63af033613bd57ca7eb179a7d6d19262e06fae855b818d8c9ad2809c8087fccc`, 11 lines. Base is `3fa29b5063c323a7c61f397b160df50d0ce937e9` (ART2b1's merge `2ae725c9` plus the docs-only ART2b1 QA review, record, README row 50 and QA record review). The send-ready copy (sha256 `48c662edcbcdbea42254408bdfd29011e4e89f586adce417f679706a45b5561a`, 12 lines) is that paste plus a CoS note: main had since moved, docs only, to `488b3547`, and to branch from that sha. ChatA branched from `488b3547`. Product is unchanged on that hop |
| Guide | `docs/maker/steps/step-art2b2-folk.md` r2, sha256 `d4eb267e…`, 303 lines, already on the kit-push and on ChatA's base |
| Kit | `handoff/steps/tests/step-art2b2-folk/`, 12 files, `SHA256SUMS` sha256 `3f88e4b5…`, already on the kit-push (byte-identical; not re-pushed). `plants-art2b2.py` sha256 `cca83c34d44ace9ea78a48037791131b9712165b0b9ec6650a6024c34d2c8c2d`, 99 lines, blob `981ecb7227c0a9d480f2ff8dd1c1d216f89809c6`, 70 plants |
| Kit reviews | `docs/qa/step-art2b2-kit-r2-review.md`, sha256 `10aea255b8b5f7ae892159ae8503d86d5e456653cb43e88835974cb80c334a95`, 50 lines, blob `1e269eb6d97571a921d3d7427a45970fa705215f`, OK TO SEND for the r2 guide on `3fa29b50` (no must-fixes). Already on `488b3547`. (QA titled the later merge review "r1"; the branch and kit are r2. The filenames are kept as QA wrote them.) |
| Branch r2 | `step/step-art2b2-folk-r2-chatA` from `488b3547`. Code head `fb364f9f9b048ea246c56243fb6cc538657f4d02` (3 Dec 04:19:45, tree `7ccb5d36fbfe01fae66d8a4617f238ed94a43a78`), tip `6e211dd6b2cdce48efbc2f5dbd2a38770c977912` (04:22:36, tree `d3f31ff38b593681a2c92079348a8de2b5ccabf4`, hand-back only). Counted **396** lines (trial 400, on the 400 limit, under). One builder round, no rework. PR **#131**. `tools/art-bake/package.json`, both shipped tests and all 5 new pack PNGs are byte-identical to the trial tree `c55a42f2`; the four existing pack PNGs were already on the base and are unchanged. `body.ts`, `recipes/folk.ts`, `pack.ts` and `pack-manifest.json` are not byte-identical to the trial. `ground.ts` is. QA's drift ruling is in the QA r1 review row below. |
| QA r1 review | `docs/qa/step-art2b2-r1-review.md` (QA's filename; the step is r2), sha256 `35b4b2f06b30fa31f8da3f88088a39170782bd4cd82fca1db2392dfd2ecd5175`, 73 lines, blob `425be454e3c013fa203fe83e483a90055f621a72`. Verdict **OK TO MERGE** onto `488b3547` with `--expect-tree d3f31ff38b593681a2c92079348a8de2b5ccabf4`. No must-fixes. QA accepted the drift after a behaviour check. These match the trial byte for byte: `ground.ts`, both shipped tests, and all 5 new pack PNGs. `pack-manifest.json` differs in one leaf only: `script.sha256` is the sha of `pack.ts` (`3fc54d0d…` vs the trial's `74652500…`). In `pack.ts` (still 142 lines), the `body.ts` import moved and dropped `type Unit`; the comment above `unitOf` was dropped; `unitOf` takes `(typeof FOLK)[number]` and binds `sheet` first; the `FOLK.map` callback was renamed. In `recipes/folk.ts` (59 lines against the trial's 63), the header comment is dropped, `Garment["layer"]` becomes an imported `Layer`, and unit rows sit one per line; the data values are unchanged. In `body.ts` (still 198 lines), comments are dropped, the `Shape` union is joined onto one line, `joint` is renamed `jointAt`, the seven joint fields are set with one `Object.assign`, and helpers are extracted (`capsule`, `slabHit`, `ellHit`, `rampOf`, `push`, `skinTube`). Both throw messages and every export signature are kept. QA compared trial `body.ts` + `folk.ts` with the tip in **79003 nodes, 0 diffs** (the 5 `unitSheet` RGBA shas, `unitView` for every unit × view, `joints` at 7 widths, `mannequin` for all 5 units, 55 ramp probes including the four shipped-test cases, missing-joint throws, and `buildPack()` rows and image RGBA). CoS compared the same pair in **197 cases, 0 diffs**. Kit equiv of `ground.ts` / `pack.ts` against the base: carry 18/18, 3377 cases, 0 diffs. Tip bake prints 26 lines with the unchanged hash `7ae71cfa`. The three accepted points, summarised from that review: tools drift in `body.ts`, `folk.ts` and `pack.ts` (same class as ART2a and ART2b1; the guide at L197 says the bodies are yours inside the caps, as long as the pins and plants hold); the `Shape` union on one line versus the guide's 5-line quote (one type alias, not a precedent for joining statements; restoring the 5-line form on a later `body.ts` touch is optional); counted 396 versus trial 400, under the limit, `folk.ts` not padded. Non-blocking notes from the same review are in (e). Pushed as `e3b0b88868c186f4c66fbc1dffd5ba6387b94926`. The ruling, the 79003-node check and the notes are summarised from `docs/qa/step-art2b2-r1-review.md`. |
| Merge first parent | `488b354727f33c77257f7b142885d55a7f1a97f5` (3 Dec 02:52:17, tree `f457e9fc7bc20ab55f5dc5dca548500704545f79`). This is ChatA's base; main had not moved |
| Merge | PR #131, merge commit `3a136964703da9ed964c39a85de018d727345559`, 3 Dec 04:59:13. Tree `d3f31ff38b593681a2c92079348a8de2b5ccabf4` (the tree CoS and QA expected; `git merge-tree` of `488b3547` and the tip, equal to the tip tree). First parent `488b3547`, second parent `6e211dd6`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #131: Step ART2b2 r2: Folk idles (body + garment)`. `merge-pr.sh --expect-tree d3f31ff3`: npm test on the merge **1256 pass / 0 fail**. `verify-merge.sh` at floor 1256: **RESULT PASS merge 3a136964** |
| Postmerge | QA ran `qa-postmerge.sh 3a136964… 6e211dd6… --qa-tree d3f31ff3… --floor 1256`: **PASS**. The tree matches, pins are 5/5, green is 1256/0 and smoke is 0 failed. One warning: main moved by `e3b0b888` (the docs-only QA r1 review). `docs/qa/step-art2b2-record-review.md`. |
| Tests | 1249 + N=7 (the shipped test `tests/tools/art2b2-folk.test.ts`, 7 tests, sha256 `0f77539ccc2b2f1f1c4237147d200984322d5947f9b6a87d689f06d50615ab6f`, 112 lines, verbatim from the kit) = **1256 pass / 0 fail**. The floor after this merge is **1256**. `tests/tools/art2-pack.test.ts` stays 6 tests and changes on exactly the guide's 2 ruled lines (sha256 `f483ce8262dc6c5947fd43cdcf5a1c076a5d771825bbceb0d12ef9dff731c5a0`, 128 lines, verbatim from the kit). `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art2b2.py`: 70/70. `plants-art2b1.py`: 38/38. `plants-art2.py` unmodified stops at A10 by design (as ruled in ART2b1); with the guide's one-liner (A10 and A25 filtered out): 34/34. `plants-art1e.py`: 40/40. `plants-art1d3.py`: 32/32. `plants-art1d2.py`: 30/30. `plants-art1d1.py`: 31/31. `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. `node tools/art-bake/pack.ts` prints nine lines (`pack/ground-32.png 512x1056 3636f31b…`, `pack/oak-400-32.png 50x69 43850bb1…`, `pack/oak-417-32.png 46x64 55cce134…`, `pack/house-red-32.png 80x66 08a7b9f6…`, `pack/knight-32.png 108x48 93eb7bb2…`, `pack/archer-32.png 108x48 503db999…`, `pack/cleric-32.png 108x48 3dafab77…`, `pack/villager-32.png 108x48 ea81bc24…`, `pack/merchant-32.png 108x48 a92331b7…`) and leaves git status clean; the committed PNGs and `pack-manifest.json` are reproduced byte-equal. Bake at 32 and 48 prints twenty-six lines (crate … farmer). Manifest hash `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0` (unchanged). RECIPES and the bake CLI did not change. A3a: PASS (the four existing pack PNG blobs equal the base; the bake hash is unchanged; the Port check lists all 9 pack lines, including the 5 new RGBA shas). Builder smoke was not run (no UI or export file changed) |

## (b) Files

From `git diff --name-status 488b3547..3a136964` on the Files-list paths, which is the same product set as against ChatA's base `488b3547`. Line counts are `git diff --numstat` against first parent `488b3547`, excluding `pack-manifest.json` (generated, not counted) and the five pack PNGs (count 0). Caps are the guide's Size table. The trial was 400; the landed tree is 396. The limit is 400. `src/` is unchanged. `tools/art-bake/package.json` and the oak, house and ground pack PNGs are unchanged.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `tools/art-bake/body.ts` | A | 198 / 0 | 198 (exact) | yes. **198**, on cap (the trial was also 198) |
| `tools/art-bake/recipes/folk.ts` | A | 59 / 0 | 63 (exact) | yes. **59**, under cap (the trial was 63) |
| `tools/art-bake/pack.ts` | M | 19 / 1 | 20 (exact) | yes. **20**, on cap (the trial was also 20, file 142) |
| `tools/art-bake/ground.ts` | M | 3 / 0 | 3 (exact) | yes. **3**, on cap, file **260** (byte-identical to the trial) |
| `tests/tools/art2-pack.test.ts` | M | 2 / 2 | 4 (exact) | yes. **4**, on cap (sha256 `f483ce82…`, verbatim from the kit; the guide's 2 ruled lines only) |
| `tests/tools/art2b2-folk.test.ts` | A | 112 / 0 | 112 (exact) | yes. **112**, on cap (sha256 `0f77539c…`, verbatim from the kit) |
| `tools/art-bake/pack/knight-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack/archer-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack/cleric-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack/villager-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack/merchant-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack-manifest.json` | M | generated | not counted | yes. 2412 lines; generated, not counted (differs from the trial in `script.sha256` only) |
| **Total counted** | 6 counted files (plus 5 PNGs and the manifest) | 396 | 400 | **396** |

## (c) Key code and git commands

Product at `3a136964` versus first parent `488b3547` (ChatA's base):

```
git diff --stat 488b3547 3a136964 -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff --numstat 488b3547 3a136964 -- . ':!handback/**' ':!docs/**' ':!README.md' ':!tools/art-bake/pack-manifest.json'
git diff 488b3547 3a136964 -- <path>
```

`src/` is unchanged. `tools/art-bake/package.json`, both shipped tests, `ground.ts` and all 5 new pack PNGs at the code head, the tip and the merge are byte-identical to the trial tree `c55a42f2`. The four existing pack PNGs equal the base. `body.ts`, `recipes/folk.ts`, `pack.ts` and `pack-manifest.json` are not byte-identical to the trial. QA's attribution, summarised from `docs/qa/step-art2b2-r1-review.md`, is the drift ruling in (a): accepted after a behaviour check of both trees; **79003 nodes, 0 diffs**; the 5 pack PNGs byte-equal to the trial; tip bake prints 26 lines with the unchanged hash `7ae71cfa`; the manifest differs only in `script.sha256`.

- `tools/art-bake/body.ts` (new, 198 lines, **198 / 198**, on cap; the trial was also 198). Exports `View`, `Layer`, `V3`, `Level`, `Shape`, `Garment`, `Unit`, `SK`, `SCALE`, `CELL`, `VIEWS`, `joints`, `mannequin`, `unitView` and `unitSheet`. A missing joint throws `art-bake: no joint "<name>"`. A garment ramp `"name:n"` must exist with `n` an integer in `2..len−1`, or `parts()` throws `art-bake: garment "<name>" has ramp "<ramp>"`. `or()` is used only for the type-optional Shape fields `gap`, `oz`, `t0`, `t1`, `dz` and `rz` (Ruling 13). Versus the trial: comments dropped; the `Shape` union is joined onto one line (the guide quotes it as 5 lines; see (e)); helpers extracted as listed in (a); indexes read through `at()`. Both throw messages and every export signature are kept. QA's 79003-node ruling, summarised from `docs/qa/step-art2b2-r1-review.md`, is in (a).
- `tools/art-bake/recipes/folk.ts` (new, 59 lines, **59 / 63**; the trial was 63, on cap). `KNIGHT`, `ARCHER`, `CLERIC`, `VILLAGER`, `MERCHANT`, and `FOLK` in that order. The `from` strings are `"knight5 (ART1d3)"`, `"new (UX)"`, `"new (UX)"`, `"boy (ART1d3)"`, `"farmer (ART1d3)"`. `noMirror` is true for Knight, Archer and Cleric, and false for Villager and Merchant. Versus the trial: header comment dropped; `Layer` imported; rows sit one per line. The data values are unchanged.
- `tools/art-bake/pack.ts` (edited, 142 lines, **20 / 20**, on cap, file 142; the trial was also 20 counted, 142 lines). Appends the five idle sheets after the house: 108 × 48, 3 cells (front, back, side), foot anchor (18, 46), clips `idle-down`, `idle-up` and `idle-right` at frames 0, 1 and 2 and 150 ms, `from` and `shadow` on the pack row only. Versus the trial, the import and `unitOf` / `FOLK.map` wording differ as listed in (a); the printed lines and `UnitRow` fields are the same.
- `tools/art-bake/ground.ts` (edited, 260 lines, **3 / 3**, on cap; same bytes as the trial). The ART2b1 kit-review carry: after the water-frame range check, `edgeTile` throws `art-bake: ${kind} edges have one frame, not frame ${f}` when `kind !== "pond"` and `f !== 0`.
- `tests/tools/art2-pack.test.ts` (edited, 128 lines, **4 / 4**, on cap): kit file, verbatim, sha256 `f483ce82…`. The guide's 2 ruled lines only: `buildPack().rows.slice(1, 4)` for the three objects, and `parsed.assets.slice(0, 4)` for the first four manifest files. The six tests stay; the new units are proven in the ART2b2 test.
- `tests/tools/art2b2-folk.test.ts` (new, 112 lines, **112 / 112**, on cap): kit file, verbatim, sha256 `0f77539c…`. Seven tests: the 5 humanoids; the mannequin on skeleton5's bones; palette rules (at most 16 colours, all from `palette.json`); UX look pins; the 5 silhouettes read apart (black-fill sheet matches the ref; every pair of fronts differs by at least 70 px); the pack appends the 5 idle sheets after the house; and the ART2b1 kit-review carry (non-pond edge tiles have one frame).
- `tools/art-bake/pack/knight-32.png`, `archer-32.png`, `cleric-32.png`, `villager-32.png`, `merchant-32.png` (new, binary, count 0; same bytes as the trial). Written by `pack.ts` via `png.ts`. RGBA shas `93eb7bb2…`, `503db999…`, `3dafab77…`, `ea81bc24…`, `a92331b7…`. The ground, oak and house pack PNGs are unchanged (RGBA shas `3636f31b…`, `43850bb1…`, `55cce134…`, `08a7b9f6…`).
- `tools/art-bake/pack-manifest.json` (edited, 2412 lines, generated, not counted). Differs from the trial in `script.sha256` only (`3fc54d0d…` vs `74652500…`), which is the hash of `pack.ts`. Nine assets. Unit rows carry the idle clips, `from` and `shadow`, and `noMirror` as above.
- `tools/art-bake/package.json` is unchanged (7 lines, blob `610c4b65…`, same bytes as the trial and as ART2a).

Hand-back at the merge: `handback/step-art2b2-folk/r2/HANDBACK.md` (150 lines, sha256 `1a045e40b696cc255dcc91bc75757dfe1b9312e77ad46197db9101d52d5eec13`, blob `6504d8befb66d0d431e1993ec5b1093b31dc4b4d`). It has Changed files, Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions, and Next step.

## (d) What went wrong, in order, and the fix

1. **r2 tools drift, accepted.** ChatA did not land the trial text byte for byte in `tools/art-bake/body.ts`, `tools/art-bake/recipes/folk.ts` or `tools/art-bake/pack.ts`, as listed in (c). `package.json`, `ground.ts`, both shipped tests and all 5 pack PNGs match the trial. `pack-manifest.json` follows `pack.ts`'s sha. The landed count is 396 rather than the trial's 400, under the 400 limit. Each file is within its cap. QA's attribution, summarised from `docs/qa/step-art2b2-r1-review.md`, is the drift ruling in (a): 79003 nodes with 0 diffs; the pack PNGs byte-equal; tip bake prints 26 lines with the unchanged hash `7ae71cfa`. No product change was required. One builder round, no rework.
2. **Counted 396 versus trial 400, accepted.** The shortfall is in `folk.ts` (59 versus cap 63; the trial was 63). `body.ts` stays 198, on cap. It is under the limit.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding. The guide at L197 says the bodies are yours inside the caps, as long as the pins and plants hold. For this step QA wrote the drift ruling summarised in (a), in `docs/qa/step-art2b2-r1-review.md`, including the 79003-node equivalence check (0 diffs) and byte-equal pack PNGs; tip bake prints 26 lines with the unchanged hash `7ae71cfa`.
- The `Shape` union in `body.ts` is joined onto one line, where the guide quotes it as 5 lines, and the file sits on its 198 cap. QA accepted this as one type alias, not a precedent for joining statements to fit a cap. Restoring the 5-line form on a later touch of `body.ts` is optional.
- The tip's slab slit also requires `s.notch !== 0`. The trial used only `s.notch !== undefined`. No shipped row has `notch` 0, and the 5 unit sheets are pixel-equal to the trial. Plant C19 still anchors (summarised from the same review).
- The handback's Helpers section lists scratch plant and bake logs under `/tmp`. Those are not repo paths; noted only.
- Carried from the kit review, not from this step: on the base, ART1a's plant P11 and F1's plant script already fail the same way.
- Held for the CEO's eye pass at the idle gate after ART2b3: whether the Knight's tabard notch reads as two flaps at 1× (the front notch is only a few pixels; the front silhouette is unchanged at 666 opaque pixels, as in r1); bloom beds end in hard rectangles (1 mask); the stone curb and the rock's cast shadow are faint at 1×.
- Pixel notes that are not a look pass: 10–16 colours per cell, alpha only 0 or 255, 3 distinct views each; every pair of fronts differs by at least 70 px (archer vs villager is exactly 70); `noMirror` is true for Knight, Archer and Cleric.
- The earlier ART1c2 carries and the five ART1c1 carries remain open and should be fixed on the next touch of those files, not left to pile up.

## (f) Rebuild check

From a worktree at `3a136964` (or at `e3b0b888`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1256 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-art2b2-folk/plants-art2b2.py         # 70/70
python3 handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py    # 38/38
python3 handoff/steps/tests/step-art2-pack/plants-art2.py            # stops at A10 by design
python3 -c "p='handoff/steps/tests/step-art2-pack/plants-art2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"A10 ') and not l.startswith(' (\"A25 ')); exec(compile(s, p, 'exec'))"
# 34/34
python3 handoff/steps/tests/step-art1e-ground/plants-art1e.py         # 40/40
python3 handoff/steps/tests/step-art1d3-units/plants-art1d3.py        # 32/32
python3 handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py    # 30/30
python3 handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py   # 31/31
python3 handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py    # 24/24
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py  # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
cd handoff/steps/tests/step-art2b2-folk && sha256sum -c SHA256SUMS
git diff --numstat 488b3547 3a136964 -- . ':!handback/**' ':!docs/**' ':!README.md' ':!tools/art-bake/pack-manifest.json'
# 393 + 3 = 396 counted (body.ts 198, folk.ts 59, pack.ts 20, ground.ts 3, art2-pack.test.ts 4, art2b2-folk.test.ts 112); PNGs count 0; manifest excluded
node tools/art-bake/pack.ts
# nine lines (ground, oak-400, oak-417, house-red, knight, archer, cleric, villager, merchant); git status clean; committed PNGs and pack-manifest.json reproduced
node tools/art-bake/bake.ts /tmp/b 32 48
# twenty-six lines (crate … farmer); manifest hash 7ae71cfa… (unchanged)
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped tests must also match their sha256s `0f77539ccc2b2f1f1c4237147d200984322d5947f9b6a87d689f06d50615ab6f` and `f483ce8262dc6c5947fd43cdcf5a1c076a5d771825bbceb0d12ef9dff731c5a0`.

## QA non-blockers carried forward

QA's ART2b2 review (`docs/qa/step-art2b2-r1-review.md`) carries these notes, not must-fixes:

1. The `Shape` union may be restored to the guide's 5-line form on a later touch of `body.ts`. Optional; not a precedent for joining statements.
2. The slab slit also requires `s.notch !== 0` (the trial tested only `!== undefined`). No shipped notch is 0; C19 still anchors.
3. Carried from the kit review: ART1a's plant P11 and F1's plant script already fail on the base.
4. Held for the CEO's eye pass at the idle gate after ART2b3: the Knight tabard at 1× (front notch only a few pixels; front silhouette unchanged at 666 opaque pixels); bloom beds end in hard rectangles (1 mask); the stone curb and the rock's cast shadow are faint at 1×.

The ART2b1 kit-review carry (`edgeTile` throws when `f ≠ 0` on kinds other than pond) was applied in this step and is closed here.

The four ART1c2 carries and the five ART1c1 carries remain open, still present at this merge. Nits, not blocking; fix on the next touch of those files. See `docs/qa/step-art1c2-review.md` and `docs/qa/step-art1c1-review.md`, and `docs/rebuild/step-art1c2.md`.

**Closed here:** a body + garment layer recipe and the 5 humanoid idles (front, back, side) in the pack, with 1-frame clips `idle-down`, `idle-up` and `idle-right` at 150 ms, five new pack PNGs, a regenerated `pack-manifest.json`, the ART2a test's 2 ruled lines, and the new shipped test. The ART2b1 `edgeTile` f/frames carry is closed. The bake CLI, RECIPES and the bake manifest hash are unchanged. The earlier art-step carries stay open.

**To ART2b3:** a quadruped rig and the Wolf's idle, bake-side only. Then the gate (the 6 idles and the silhouette sheet to the CEO's eye pass via CoS; the look notes in (e) go with that pass), and ART2b4 (walks). Product at `3a136964`; current main `e3b0b888` is that merge plus the r1 QA review doc. F3 still copies the pack into the demo project and fixtures; the editor brush that writes masks stays in F3b.

## Blob check

Each file must have exactly this git blob id at `3a136964`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/body.ts` | `c67a4387f40da109170481e889231611505ca48f` | 198 |
| `tools/art-bake/recipes/folk.ts` | `892175b3e1f49dc5a6d7bf294bf22f8bda546a34` | 59 |
| `tools/art-bake/pack.ts` | `0730b81ab6704cd687cb7f6deb6910c06e0e00f9` | 142 |
| `tools/art-bake/ground.ts` | `f7cb29a06f92440b9e80d858e74f1970307c97d1` | 260 |
| `tools/art-bake/package.json` | `610c4b65dd687adf170eb56d9da561a1332f3737` | 7 (unchanged) |
| `tests/tools/art2-pack.test.ts` | `8d4207807f21b1b9e73a1b7f71359ebd99a36f8a` | 128 |
| `tests/tools/art2b2-folk.test.ts` | `bd0a8eb3d6dfdef3db61f3e6fe432a26c636c310` | 112 |
| `tools/art-bake/pack-manifest.json` | `58f2503fd00f928dd346e3c0ca57b44010e737c6` | 2412 |
| `tools/art-bake/pack/knight-32.png` | `bd4b74980eb3417667b194d62f58f233be7a0700` | binary |
| `tools/art-bake/pack/archer-32.png` | `8319984bfff21aa9a2d83329dc9fc95cc672e72a` | binary |
| `tools/art-bake/pack/cleric-32.png` | `7e7fc3c2825ff5297f7636ab242a7d2c17d06f3c` | binary |
| `tools/art-bake/pack/villager-32.png` | `0af4aac99da243a35ea35068134395fba30a43f5` | binary |
| `tools/art-bake/pack/merchant-32.png` | `e3ea8c9d7af06ea0ada12d8a7164dfbc7cefcd3c` | binary |
| `tools/art-bake/pack/ground-32.png` | `84d2e6275ceabe85e1bd51e723b959032b0f3231` | binary (unchanged) |
| `tools/art-bake/pack/oak-400-32.png` | `b68132be341945088e8be8d38b16fb477954bbb1` | binary (unchanged) |
| `tools/art-bake/pack/oak-417-32.png` | `133c7783ab12b61169851d5389bfda2c3b0c3f0f` | binary (unchanged) |
| `tools/art-bake/pack/house-red-32.png` | `ed9543ab1bd16ecd6898357bc4f3eb7346858622` | binary (unchanged) |

## Appendix: full code as merged (step ART2b2, PR #131)

### `tools/art-bake/body.ts` (new)

```
import { at } from "./blocks.ts";
import { PALETTE } from "./palette.ts";
import { colourise, type Sprite } from "./sprite.ts";
export type View = "front" | "back" | "side";
export type Layer = "back" | "body" | "under" | "outer" | "hat" | "held";
export type V3 = readonly [number, number, number];
export type Level = readonly [number, number, number];
export type Shape = { readonly k: "tube"; readonly a: string; readonly b: string; readonly ra: number; readonly rb: number; readonly t0?: number; readonly t1?: number } | { readonly k: "slab"; readonly lv: readonly Level[]; readonly gap?: number; readonly oz?: number; readonly notch?: number } | { readonly k: "ell"; readonly at: string; readonly dx: number; readonly dy: number; readonly rx: number; readonly ry: number; readonly rz?: number; readonly dz?: number } | { readonly k: "line"; readonly a: V3; readonly b: V3; readonly r: number };
export type Garment = { readonly name: string; readonly layer: Layer; readonly ramp: string; readonly shape: Shape; readonly face?: "front" | "back"; readonly cast?: boolean; readonly hole?: readonly [number, number, number, number] };
export type Unit = { readonly name: string; readonly from: string; readonly w: number; readonly skin: string; readonly visor: boolean; readonly noMirror: boolean; readonly rows: readonly Garment[] };
export const SK = { THIGH: 6.9, SHIN: 6.9, UPPER: 6.8, FORE: 6.6, HIP_W: 4.4, SH_W: 10.2, ANKLE_Y: 3.2 } as const;
export const SCALE = 0.8;
export const CELL = { w: 36, h: 48, foot: [18, 46] } as const;
export const VIEWS: readonly View[] = ["front", "back", "side"];
const ORDER = { back: 0, body: 1, under: 2, outer: 3, hat: 4, held: 5 } as const;
type Part = { readonly group: string; readonly mat: string; readonly hi: number; readonly key: number; readonly cast: boolean; readonly hit: (x: number, y: number) => boolean };
const or = (v: number | undefined, d: number): number => (v === undefined ? d : v);
const bone = (a: V3, dx: number, dz: number, len: number): V3 => [at(a, 0) + dx, at(a, 1) - Math.sqrt(len * len - dx * dx - dz * dz), at(a, 2) + dz];
function jointAt(j: Readonly<Record<string, V3>>, name: string): V3 {
  const v = j[name];
  if (v === undefined) {
    throw new Error(`art-bake: no joint "${name}"`);
  }
  return v;
}
export function joints(w: number): Readonly<Record<string, V3>> {
  const j: Record<string, V3> = { head: [0, 45.6, 0.6] };
  for (const side of ["L", "R"] as const) {
    const d = side === "L" ? -1 : 1;
    const hip: V3 = [d * SK.HIP_W * w, 16.5, 0];
    const knee = bone(hip, d * 0.1, Math.sqrt(SK.THIGH * SK.THIGH - 0.01 - 6.65 * 6.65), SK.THIGH);
    const ankle = bone(knee, d * 0.1, -at(knee, 2), SK.SHIN);
    const sh: V3 = [d * SK.SH_W * w, 33, -0.4];
    const elbow = bone(sh, d * 0.6, 0.1, SK.UPPER);
    Object.assign(j, { [`hip${side}`]: hip, [`knee${side}`]: knee, [`ankle${side}`]: ankle, [`toe${side}`]: [at(ankle, 0), 1.2, 2.6], [`sh${side}`]: sh, [`elbow${side}`]: elbow, [`hand${side}`]: bone(elbow, d * 0.3, 1.1, SK.FORE) });
  }
  return j;
}
const sx = (p: V3, view: View): number => view === "front" ? at(p, 0) : view === "back" ? -at(p, 0) : at(p, 2);
const lerp = (a: V3, b: V3, t: number): V3 => [at(a, 0) + (at(b, 0) - at(a, 0)) * t, at(a, 1) + (at(b, 1) - at(a, 1)) * t, at(a, 2) + (at(b, 2) - at(a, 2)) * t];
function capsule(ax: number, ay: number, bx: number, by: number, ra: number, rb: number, x: number, y: number): boolean {
  const dx = bx - ax;
  const dy = by - ay;
  const ln = Math.max(dx * dx + dy * dy, 1e-9);
  const t = Math.min(Math.max(((x - ax) * dx + (y - ay) * dy) / ln, 0), 1);
  return Math.sqrt((x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2) <= ra + (rb - ra) * t;
}
function slabHit(s: Extract<Shape, { readonly k: "slab" }>, view: View, x: number, y: number): boolean {
  const gap = view === "front" ? or(s.gap, 0) : 0;
  const oz = view === "side" ? or(s.oz, 0) : 0;
  for (let i = 0; i < s.lv.length - 1; i++) {
    const a = at(s.lv, i);
    const b = at(s.lv, i + 1);
    if (y > at(a, 0) || y < at(b, 0)) continue;
    const t = (at(a, 0) - y) / Math.max(at(a, 0) - at(b, 0), 1e-9);
    const half = view === "side" ? a[2] + (at(b, 2) - at(a, 2)) * t : at(a, 1) + (at(b, 1) - at(a, 1)) * t;
    const slit = view === "front" && s.notch !== undefined && s.notch !== 0 && y < b[0] + 1.3 ? s.notch : gap;
    return Math.abs(x - oz) <= half && Math.abs(x) >= slit;
  }
  return false;
}
function ellHit(x: number, y: number, cx: number, cy: number, dy: number, rx: number, ry: number, hole: Garment["hole"], view: View): boolean {
  const nx = (x - cx) / rx;
  const ny = (y - cy - dy) / ry;
  if (nx * nx + ny * ny > 1) return false;
  if (hole === undefined) return true;
  const hx = (x - cx - (view === "side" ? hole[3] : 0)) / at(hole, 1);
  const hy = (y - cy - at(hole, 0)) / at(hole, 2);
  return hx * hx + hy * hy > 1;
}
function rampOf(g: Garment): { readonly mat: string; readonly hi: number } {
  const cut = g.ramp.indexOf(":");
  const mat = cut < 0 ? g.ramp : g.ramp.slice(0, cut);
  const top = cut < 0 ? "" : g.ramp.slice(cut + 1);
  const steps = PALETTE.ramps[mat];
  const parsed = /^\d+$/.test(top) ? Number(top) : -1;
  const hi = steps === undefined || parsed < 2 || parsed > steps.length - 1 ? -1 : parsed;
  if (hi < 0) {
    throw new Error(`art-bake: garment "${g.name}" has ramp "${g.ramp}"`);
  }
  return { mat, hi };
}
function push(out: Part[], g: Garment, side: string, key: number, mat: string, hi: number, hit: Part["hit"]): void {
  out.push({ group: g.name + side, mat, hi, key, cast: g.cast === true, hit });
}
function parts(u: Unit, g: Garment, view: View): Part[] {
  const found = rampOf(g);
  const mat = found.mat;
  const hi = found.hi;
  const backKey = view === "back" ? ORDER[g.layer] + 3.5 : -1;
  const base = g.face === "back" ? backKey : ORDER[g.layer];
  const s = g.shape;
  const out: Part[] = [];
  if (s.k === "slab") {
    push(out, g, "", base, mat, hi, (x, y) => slabHit(s, view, x, y));
    return out;
  }
  if (s.k === "line") {
    push(out, g, "", base, mat, hi, (x, y) => capsule(sx(s.a, view), at(s.a, 1), sx(s.b, view), at(s.b, 1), s.r, s.r, x, y));
    return out;
  }
  const anchor = s.k === "tube" ? s.a : s.at;
  const sides = anchor.endsWith("*") ? ["L", "R"] as const : [""] as const;
  const j = joints(u.w);
  for (const side of sides) {
    const key = base + (view === "side" && side === "L" ? -10 : 0) + (anchor.startsWith("sh") || anchor.startsWith("elbow") || anchor.startsWith("hand") ? 2.5 : 0);
    if (s.k === "tube") {
      const a = lerp(jointAt(j, s.a.replace("*", side)), jointAt(j, s.b.replace("*", side)), or(s.t0, 0));
      const b = lerp(jointAt(j, s.a.replace("*", side)), jointAt(j, s.b.replace("*", side)), or(s.t1, 1));
      push(out, g, side, key, mat, hi, (x, y) => capsule(sx(a, view), at(a, 1), sx(b, view), at(b, 1), s.ra, s.rb, x, y));
      continue;
    }
    const c = jointAt(j, s.at.replace("*", side));
    const cx = sx([at(c, 0) + (side === "L" ? -s.dx : s.dx), at(c, 1), at(c, 2) + or(s.dz, 0)], view);
    const rxx = view === "side" ? or(s.rz, s.rx) : s.rx;
    const hole = view === "back" ? undefined : g.hole;
    push(out, g, side, key, mat, hi, (x, y) => ellHit(x, y, cx, at(c, 1), s.dy, rxx, s.ry, hole, view));
  }
  return out;
}
const skinTube = (name: string, ramp: string, a: string, b: string, ra: number, rb: number): Garment => ({ name, layer: "body", ramp, shape: { k: "tube", a, b, ra, rb } });
export function mannequin(u: Unit): Garment[] {
  const w = u.w;
  const sh = SK.SH_W * w;
  const sk = u.skin;
  const lv: readonly Level[] = [[35.4, sh - 4.2, 3.2], [33.4, sh - 1.6, 4.2], [26, 6 * w, 4.4], [21.5, 5.3 * w, 4], [17.5, 6.3 * w, 4.2], [15, 5 * w, 3.4]];
  return [
    skinTube("thigh", sk, "hip*", "knee*", 2.9 * w, 2.3),
    skinTube("shin", sk, "knee*", "ankle*", 2.3, 1.7),
    skinTube("foot", sk, "ankle*", "toe*", 1.7, 1.5),
    { name: "torso", layer: "body", ramp: sk, shape: { k: "slab", lv } },
    { name: "neck", layer: "body", ramp: sk, shape: { k: "line", a: [0, 33.4, -0.4], b: [0, 39.2, -0.2], r: 2.1 } },
    { name: "head", layer: "body", ramp: sk, shape: { k: "ell", at: "head", dx: 0, dy: 0, rx: 5.2, ry: 5.6, rz: 5 } },
    skinTube("upper", sk, "sh*", "elbow*", 2.1, 1.8),
    skinTube("fore", sk, "elbow*", "hand*", 1.8, 1.5),
    { name: "hand", layer: "body", ramp: sk, shape: { k: "ell", at: "hand*", dx: 0, dy: -1, rx: 1.7, ry: 1.9 } },
  ];
}
export function unitView(u: Unit, view: View): Sprite {
  const rows = [...mannequin(u), ...u.rows].filter((g) => g.face !== "front" || view !== "back");
  const listed = rows.flatMap((g) => parts(u, g, view));
  const ps = listed.map((p, i) => ({ p, i })).sort((a, b) => a.p.key - b.p.key || a.i - b.i).map((e) => e.p);
  const masks = ps.map((p) => Array.from({ length: CELL.h * CELL.w }, (_v, i) => p.hit((i % CELL.w + 0.5 - at(CELL.foot, 0)) / SCALE, (at(CELL.foot, 1) - Math.floor(i / CELL.w) - 0.5) / SCALE)));
  const id = Array.from({ length: CELL.w * CELL.h }, () => -1);
  for (let n = 0; n < ps.length; n++) {
    const mask = at(masks, n);
    for (let i = 0; i < id.length; i++) id[i] = at(mask, i) ? n : at(id, i);
  }
  const idAt = (x: number, y: number): number => x < 0 || y < 0 || x >= CELL.w || y >= CELL.h ? -1 : at(id, y * CELL.w + x);
  const inMask = (n: number, x: number, y: number): boolean => x < 0 || y < 0 || x >= CELL.w || y >= CELL.h ? false : at(at(masks, n), y * CELL.w + x);
  const mat: (string | null)[] = Array.from({ length: id.length }, () => null);
  const step = Array.from({ length: id.length }, () => 0);
  for (let y = 0; y < CELL.h; y++) {
    for (let x = 0; x < CELL.w; x++) {
      const i = y * CELL.w + x;
      const n = at(id, i);
      const near = [idAt(x + 1, y), idAt(x - 1, y), idAt(x, y + 1), idAt(x, y - 1)];
      if (n < 0) {
        const hit = near.find((q) => q >= 0);
        mat[i] = hit === undefined ? null : at(ps, hit).mat;
        continue;
      }
      const p = at(ps, n);
      mat[i] = p.mat;
      const dark = !inMask(n, x + 1, y) || !inMask(n, x + 2, y) || !inMask(n, x, y + 1);
      const light = !inMask(n, x - 1, y) || !inMask(n, x, y - 1);
      const above = idAt(x, y - 1);
      const cast = above > n && at(ps, above).cast;
      const shade = (dark === light ? 1 : light ? 2 : 0) - (cast ? 1 : 0);
      const line = near.some((q) => (q >= 0 && q < n) && at(ps, q).group !== p.group);
      step[i] = line ? 0 : p.hi - 2 + Math.max(shade, 0);
    }
  }
  if (view !== "back") {
    const hd = jointAt(joints(u.w), "head");
    const eyes: readonly (readonly [number, number])[] = [[-2.2, -3], [2.2, -3]];
    const visor: readonly (readonly [number, number])[] = [[-3, -0.8], [-1.8, -0.8], [-0.6, -0.8], [0.6, -0.8], [1.8, -0.8], [3, -0.8], [-0.6, -2], [0.6, -2], [-0.6, -3.2], [0.6, -3.2]];
    const sideMarks = u.visor ? [[2.4, -0.8], [3.6, -0.8], [4.8, -0.8]] as const : [[3.2, -3]] as const;
    const mk = view === "side" ? sideMarks : u.visor ? visor : eyes;
    for (const m of mk) {
      const yy = Math.floor(at(CELL.foot, 1) - (at(hd, 1) + at(m, 1)) * SCALE);
      const xx = Math.floor(at(CELL.foot, 0) + (at(m, 0) + (view === "side" ? at(hd, 2) : 0)) * SCALE);
      if (at(mat, yy * CELL.w + xx) !== null) {
        step[yy * CELL.w + xx] = 0;
      }
    }
  }
  return { w: CELL.w, h: CELL.h, foot: CELL.foot, mat, step, sh: Array.from({ length: mat.length }, () => 0), nolin: Array.from({ length: mat.length }, () => true) };
}
export function unitSheet(u: Unit): { readonly w: number; readonly h: number; readonly rgba: Uint8Array } {
  const w = CELL.w * VIEWS.length;
  const rgba = new Uint8Array(w * CELL.h * 4);
  for (let v = 0; v < VIEWS.length; v++) {
    const cell = colourise(unitView(u, at(VIEWS, v)));
    for (let y = 0; y < CELL.h; y++) rgba.set(cell.subarray(y * CELL.w * 4, (y + 1) * CELL.w * 4), (y * w + v * CELL.w) * 4);
  }
  return { w, h: CELL.h, rgba };
}
```

### `tools/art-bake/recipes/folk.ts` (new)

```
import { SK, type Garment, type Layer, type Unit } from "../body.ts";

const tube = (name: string, layer: Layer, ramp: string, a: string, b: string, ra: number, rb: number, t0 = 0, t1 = 1): Garment => ({ name, layer, ramp, shape: { k: "tube", a, b, ra, rb, t0, t1 } });
const legs = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("thighs", layer, ramp, "hip*", "knee*", 3.2 + pad, 2.6 + pad), tube("shins", layer, ramp, "knee*", "ankle*", 2.6 + pad, 2 + pad, 0, t1)];
const sleeves = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("uppers", layer, ramp, "sh*", "elbow*", 2.4 + pad, 2.1 + pad), tube("fores", layer, ramp, "elbow*", "hand*", 2.1 + pad, 1.8 + pad, 0, t1)];
const boots = (ramp: string): Garment => tube("boots", "under", ramp, "ankle*", "toe*", 2, 1.8);
const shirt = (name: string, ramp: string, layer: Layer, w: number, hem: number, wide: number): Garment => ({ name, layer, ramp, shape: { k: "slab", lv: [[35.8, SK.SH_W * w - 3.8, 3.6], [33.6, SK.SH_W * w - 1.2, 4.6], [26, 6.4 * w, 4.8], [hem, wide, 4.8]] } });
const hair = (ramp: string): Garment[] => [
  { name: "hair", layer: "hat", ramp, cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 5.6, ry: 3.6, rz: 5.4, dz: -0.8 } },
  { name: "hairback", layer: "hat", ramp, face: "back", shape: { k: "ell", at: "head", dx: 0, dy: 0.2, rx: 5.6, ry: 5.6, rz: 4.4, dz: -1.6 } },
];
export const KNIGHT: Unit = { name: "knight", from: "knight5 (ART1d3)", w: 1, skin: "skin:4", visor: true, noMirror: true, rows: [
  ...legs("steel:5", "under", 0),
  boots("steel:5"),
  ...sleeves("steel:5", "under", 0),
  shirt("breastplate", "steel:5", "outer", 1, 15, 6),
  { name: "gauntlets", layer: "outer", ramp: "steel:5", shape: { k: "ell", at: "hand*", dx: 0, dy: -0.8, rx: 2.1, ry: 2.3 } },
  { name: "gorget", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: -8, rx: 4.4, ry: 2.6, rz: 4 } },
  { name: "belt", layer: "outer", ramp: "gold:3", shape: { k: "slab", lv: [[23.4, 6.1, 4.6], [21.8, 6.2, 4.6]] } },
  { name: "tabard", layer: "outer", ramp: "team_blue:4", shape: { k: "slab", lv: [[21.8, 6.2, 1.2], [11.8, 6.8, 1.2]], oz: 4.8, notch: 2.1 } },
  { name: "pauldrons", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "sh*", dx: 0.4, dy: 1, rx: 4.2, ry: 3.2, rz: 3.6 } },
  { name: "helm", layer: "hat", ramp: "steel:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 0.4, rx: 5.8, ry: 6.2, rz: 5.8 } },
]};
export const ARCHER: Unit = { name: "archer", from: "new (UX)", w: 0.9, skin: "skin:4", visor: false, noMirror: true, rows: [
  { name: "quiver", layer: "back", ramp: "leather:3", face: "back", shape: { k: "line", a: [6, 39, -5], b: [-3, 22, -5], r: 2.2 } },
  ...legs("pants:3", "under", 0),
  boots("leather:3"),
  ...sleeves("shirt_green:4", "under", 0),
  shirt("jerkin", "leather:3", "outer", 0.9, 14.5, 6.6),
  { name: "belt", layer: "outer", ramp: "pants:3", shape: { k: "slab", lv: [[23.2, 5.8, 4.8], [21.8, 5.9, 4.8]] } },
  tube("bracers", "outer", "leather:3", "elbow*", "hand*", 2.3, 2.1, 0.35, 0.85),
  { name: "hood", layer: "hat", ramp: "shirt_green:4", cast: true, hole: [-1.4, 3.8, 3.6, 2.6], shape: { k: "ell", at: "head", dx: 0, dy: 0.8, rx: 6.4, ry: 6.6, rz: 6.2 } },
  { name: "hoodtip", layer: "hat", ramp: "shirt_green:4", shape: { k: "line", a: [0, 50.5, -1], b: [0, 53.8, -4.2], r: 1.2 } },
]};
export const CLERIC: Unit = { name: "cleric", from: "new (UX)", w: 0.88, skin: "skin:4", visor: false, noMirror: true, rows: [
  boots("leather:3"),
  { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[35.8, 5.8, 3.8], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
  tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),
  { name: "collar", layer: "outer", ramp: "wall:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: -8.4, rx: 4.6, ry: 2.2, rz: 4 } },
  ...hair("hair:3"),
]};
export const VILLAGER: Unit = { name: "villager", from: "boy (ART1d3)", w: 0.82, skin: "skin:4", visor: false, noMirror: false, rows: [
  ...legs("pants:3", "under", -0.2, 0.55),
  tube("cuffs", "under", "pants:3", "knee*", "ankle*", 2.6, 2.5, 0.45, 0.58),
  boots("hair:3"),
  shirt("shirt", "shirt_green:4", "under", 0.82, 15, 6.2),
  tube("sleeves", "under", "shirt_green:4", "sh*", "elbow*", 2.5, 2.2, 0, 0.55),
  ...hair("hair:3"),
]};
export const MERCHANT: Unit = { name: "merchant", from: "farmer (ART1d3)", w: 0.95, skin: "skin:4", visor: false, noMirror: false, rows: [
  ...legs("pants:3", "under", 0),
  boots("pants:3"),
  { name: "apron", layer: "under", ramp: "straw:4", face: "front", shape: { k: "slab", lv: [[27, 3.4, 0.8], [10.4, 3.8, 0.8]], oz: 4.6 } },
  { name: "coat", layer: "outer", ramp: "shirt_red:4", shape: { k: "slab", lv: [[35.8, 5.9, 3.8], [33.6, 8.6, 4.8], [26, 6.6, 5], [9.4, 8.2, 5.6]], gap: 2.6 } },
  ...sleeves("shirt_red:4", "outer", 0.2),
  { name: "brim", layer: "hat", ramp: "straw:4", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.4, rx: 14, ry: 1.6, rz: 13 } },
  { name: "crown", layer: "hat", ramp: "straw:4", shape: { k: "ell", at: "head", dx: 0, dy: 5.6, rx: 5, ry: 3.4, rz: 5 } },
]};
export const FOLK: readonly Unit[] = [KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT];
```

### `tools/art-bake/pack.ts` (edited)

```
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { bakeOne } from "./bake.ts";
import { at } from "./blocks.ts";
import { CELL, unitSheet, VIEWS } from "./body.ts";
import { BLOB47, edgeTile, plainTile, tileRgba, type TileArt } from "./ground.ts";
import { encodePng } from "./png.ts";
import { FOLK } from "./recipes/folk.ts";
import { oak } from "./recipes/oak.ts";
import { colourise, type Made, type Shadow, type Tile } from "./sprite.ts";
export const PACK_TILE: Tile = 32;
export const COLUMNS = 16;
export const WATER_FRAMES = 8;
export const WATER_MS = 150;
export const IDLE_MS = 150;
export type Terrain = { readonly name: string; readonly logic: string; readonly offset: number; readonly variants: readonly string[]; readonly masks: readonly number[]; readonly frames: number };
export type Clip = { readonly name: string; readonly frames: readonly number[]; readonly ms: readonly number[] };
export type TileProp = { readonly logic: string; readonly anim?: string };
export type PackImage = { readonly file: string; readonly w: number; readonly h: number; readonly rgba: Uint8Array };
export type TilesetRow = { readonly file: string; readonly kind: "tileset"; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly tile: { readonly w: number; readonly h: number }; readonly grid: { readonly columns: number; readonly rows: number }; readonly terrains: readonly Terrain[]; readonly tileProps: Readonly<Record<string, TileProp>>; readonly clips: readonly Clip[] };
export type SpriteRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly k: number; readonly shadow: readonly Shadow[] };
export type UnitRow = { readonly file: string; readonly kind: "sprite"; readonly name: string; readonly recipe: "body"; readonly from: string; readonly w: number; readonly h: number; readonly rgbaSha256: string; readonly tile: { readonly w: number; readonly h: number }; readonly grid: { readonly columns: number; readonly rows: number }; readonly anchor: { readonly x: number; readonly y: number; readonly units: "px" }; readonly clips: readonly Clip[]; readonly noMirror: boolean; readonly shadow: readonly Shadow[] };
export type Row = TilesetRow | SpriteRow | UnitRow;
export type Pack = { readonly images: readonly PackImage[]; readonly rows: readonly Row[] };
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
function paint(t: Terrain, variant: string, mask: number, f: number): TileArt {
  if (t.name === "pond") return edgeTile("pond", mask, PACK_TILE, f, 0, t.frames);
  if (t.name === "path") return edgeTile("path", mask, PACK_TILE);
  if (t.name === "stone" || t.name === "rock") return edgeTile(t.name, mask, PACK_TILE);
  if (t.name === "bloom") return plainTile("bloom", PACK_TILE);
  return plainTile(variant === "flowers" ? "flowers" : "grass", PACK_TILE);
}
function fill(cells: TileArt[], tileProps: Record<string, TileProp>, clips: Clip[], spec: Omit<Terrain, "offset">): Terrain {
  const t: Terrain = { name: spec.name, logic: spec.logic, offset: cells.length, variants: spec.variants, masks: spec.masks, frames: spec.frames };
  for (let v = 0; v < t.variants.length; v++) {
    const variant = at(t.variants, v);
    for (let m = 0; m < t.masks.length; m++) {
      const mask = at(t.masks, m);
      const first = t.offset + (v * t.masks.length + m) * t.frames;
      for (let f = 0; f < t.frames; f++) cells.push(paint(t, variant, mask, f));
      if (t.frames > 1) {
        const name = `${variant}-${mask}`;
        tileProps[String(first)] = { logic: t.logic, anim: name };
        const frames = Array.from({ length: t.frames }, (_v, f) => first + f);
        clips.push({ name, frames, ms: Array.from({ length: t.frames }, () => WATER_MS) });
      }
      if (t.frames === 1) {
        tileProps[String(first)] = { logic: t.logic };
      }
    }
  }
  return t;
}
export function groundSheet(): { readonly image: PackImage; readonly row: TilesetRow } {
  const cells: TileArt[] = [];
  const tileProps: Record<string, TileProp> = {};
  const clips: Clip[] = [];
  const terrains = [
    fill(cells, tileProps, clips, { name: "grass", logic: "floor", variants: ["grass", "flowers"], masks: [255], frames: 1 }),
    fill(cells, tileProps, clips, { name: "path", logic: "path", variants: ["path"], masks: BLOB47, frames: 1 }),
    fill(cells, tileProps, clips, { name: "pond", logic: "water", variants: ["pond"], masks: BLOB47, frames: WATER_FRAMES }),
    fill(cells, tileProps, clips, { name: "stone", logic: "floor", variants: ["stone"], masks: BLOB47, frames: 1 }),
    fill(cells, tileProps, clips, { name: "rock", logic: "wall-block", variants: ["rock"], masks: BLOB47, frames: 1 }),
    fill(cells, tileProps, clips, { name: "bloom", logic: "floor", variants: ["bloom"], masks: [255], frames: 1 }),
  ];
  const w = COLUMNS * PACK_TILE;
  const rows = Math.ceil(cells.length / COLUMNS);
  const rgba = new Uint8Array(w * rows * PACK_TILE * 4);
  for (let n = 0; n < cells.length; n++) {
    const px = tileRgba(at(cells, n));
    const x0 = (n % COLUMNS) * PACK_TILE;
    const y0 = Math.floor(n / COLUMNS) * PACK_TILE;
    for (let y = 0; y < PACK_TILE; y++) rgba.set(px.subarray(y * PACK_TILE * 4, (y + 1) * PACK_TILE * 4), ((y0 + y) * w + x0) * 4);
  }
  const file = `pack/ground-${PACK_TILE}.png`;
  const height = rows * PACK_TILE;
  return {
    image: { file, w, h: height, rgba },
    row: { file, kind: "tileset", w, h: height, rgbaSha256: sha(rgba), tile: { w: PACK_TILE, h: PACK_TILE }, grid: { columns: COLUMNS, rows }, terrains, tileProps, clips },
  };
}
function spriteOf(name: string, recipe: string, made: Made): { readonly image: PackImage; readonly row: SpriteRow } {
  const file = `pack/${name}-${PACK_TILE}.png`;
  const sprite = made.sprite;
  const rgba = colourise(sprite);
  return {
    image: { file, w: sprite.w, h: sprite.h, rgba },
    row: { file, kind: "sprite", name, recipe, w: sprite.w, h: sprite.h, rgbaSha256: sha(rgba), anchor: { x: sprite.foot[0], y: sprite.foot[1], units: "px" }, k: made.k, shadow: made.shadow },
  };
}
function unitOf(u: (typeof FOLK)[number]): { readonly image: PackImage; readonly row: UnitRow } {
  const sheet = unitSheet(u);
  const file = `pack/${u.name}-${PACK_TILE}.png`;
  const clips = (["down", "up", "right"] as const).map((facing, i) => ({ name: `idle-${facing}`, frames: [i], ms: [IDLE_MS] }));
  const row: UnitRow = {
    file, kind: "sprite", recipe: "body", name: u.name, from: u.from, w: sheet.w, h: sheet.h, rgbaSha256: sha(sheet.rgba), tile: { w: CELL.w, h: CELL.h }, grid: { columns: VIEWS.length, rows: 1 },
    anchor: { x: CELL.foot[0], y: CELL.foot[1], units: "px" }, clips, noMirror: u.noMirror, shadow: [["e", 0, -0.3, 7, 2.4]],
  };
  return { image: { file, w: sheet.w, h: sheet.h, rgba: sheet.rgba }, row };
}
export function buildPack(): Pack {
  const ground = groundSheet();
  const images: PackImage[] = [ground.image];
  const rows: Row[] = [ground.row];
  const oak400 = spriteOf("oak-400", "oak", oak(PACK_TILE, 400));
  const oak417 = spriteOf("oak-417", "oak", oak(PACK_TILE, 417, 0.92));
  const red = spriteOf("house-red", "house-red", bakeOne("house-red", PACK_TILE));
  images.push(oak400.image, oak417.image, red.image);
  rows.push(oak400.row, oak417.row, red.row);
  for (const unit of FOLK.map((one) => unitOf(one))) {
    images.push(unit.image);
    rows.push(unit.row);
  }
  return { images, rows };
}
export function packManifest(rows: readonly Row[], pngs: readonly Buffer[]): string {
  const assets = rows.map((row, i) => ({ ...row, pngSha256: sha(at(pngs, i)), bytes: at(pngs, i).length }));
  const sha256 = sha(readFileSync(fileURLToPath(import.meta.url)));
  return `${JSON.stringify({ pack: "B r6b", tile: PACK_TILE, layout: "v1: terrain, variant, mask, frame", script: { file: "tools/art-bake/pack.ts", sha256 }, assets }, null, 1)}\n`;
}
export function writePack(dir: string, pack: Pack = buildPack()): string {
  const { images, rows } = pack;
  const pngs: Buffer[] = [];
  mkdirSync(join(dir, "pack"), { recursive: true });
  for (let i = 0; i < images.length; i++) {
    const image = at(images, i);
    const png = encodePng(image.w, image.h, image.rgba);
    pngs.push(png);
    writeFileSync(join(dir, image.file), png);
  }
  const text = packManifest(rows, pngs);
  writeFileSync(join(dir, "pack-manifest.json"), text);
  return text;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2];
  const pack = buildPack();
  writePack(arg === undefined ? fileURLToPath(new URL(".", import.meta.url)) : arg, pack);
  for (let i = 0; i < pack.images.length; i++) console.log(`${at(pack.images, i).file} ${at(pack.images, i).w}x${at(pack.images, i).h} ${at(pack.rows, i).rgbaSha256}`);
}
```

### `tools/art-bake/ground.ts` (edited)

```
import { at, band, clamp, hash2, sstep } from "./blocks.ts";
import { PALETTE, stepOf } from "./palette.ts";
import type { Tile } from "./sprite.ts";
import { FLOWER, FLOWER_LEG } from "./stamps-flower.ts";
export type Plain = "grass" | "flowers" | "path" | "pond" | "bank" | "bloom";
export type EdgeKind = "path" | "pond" | "stone" | "rock";
export type TileArt = { readonly size: Tile; readonly mat: string[]; readonly step: number[] };
export const BIT = { N: 1, NE: 2, E: 4, SE: 8, S: 16, SW: 32, W: 64, NW: 128 } as const;
export const PAINT_SOURCE = { grass: "grass", dirt: "dirt", stone: "stone", rock: "stone", water: "water", bloom: "petal_pink" } as const;
const M = 0.1875;
const E = 2;
const K = 0.2;
const BW = 0.16;
type Ctx = { readonly T: Tile; readonly seed: number; readonly k: number; readonly n: number };
type Rect = readonly [number, number, number, number];
const STRIPS: readonly (readonly [number, Rect])[] = [
  [BIT.N, [-E, -E, 1 + E, M]],
  [BIT.E, [1 - M, -E, 1 + E, 1 + E]],
  [BIT.S, [-E, 1 - M, 1 + E, 1 + E]],
  [BIT.W, [-E, -E, M, 1 + E]],
];
const CORNERS: readonly (readonly [number, number, number, Rect])[] = [
  [BIT.NE, BIT.N, BIT.E, [1 - M, -E, 1 + E, M]],
  [BIT.SE, BIT.S, BIT.E, [1 - M, 1 - M, 1 + E, 1 + E]],
  [BIT.SW, BIT.S, BIT.W, [-E, 1 - M, M, 1 + E]],
  [BIT.NW, BIT.N, BIT.W, [-E, -E, M, M]],
];
const has = (mask: number, bit: number): boolean => (mask & bit) !== 0;
const mod = (i: number, n: number): number => ((i % n) + n) % n;
const h = (c: Ctx, i: number, j: number, s: number): number => hash2(i, j, s + 101 * c.seed);
const wrap = (c: Ctx, v: number): number => (v + c.T) % c.T;
const tick = (c: Ctx, x: number, y: number): boolean => h(c, x, Math.floor(y / 2), 6) > 0.84;
const peb = (c: Ctx, x: number, y: number): boolean => h(c, Math.floor(x / c.k / 2), Math.floor(y / c.k / 2), 12) > 0.86 && h(c, Math.floor(x / c.k), Math.floor(y / c.k), 13) > 0.35;
function pv(X: number, Y: number, sc: number, s: number): number {
  const n = Math.floor(32 / sc);
  const i = Math.floor(X / sc);
  const j = Math.floor(Y / sc);
  const fx = X / sc - i;
  const fy = Y / sc - j;
  const a = hash2(mod(i, n), mod(j, n), s);
  const b = hash2(mod(i + 1, n), mod(j, n), s);
  const d = hash2(mod(i, n), mod(j + 1, n), s);
  const e = hash2(mod(i + 1, n), mod(j + 1, n), s);
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  return a + (b - a) * sx + (d - a) * sy + (a - b - d + e) * sx * sy;
}
function pfbm(X: number, Y: number, sc: number, s: number, oct: number): number {
  let t = 0;
  let amp = 1;
  let tot = 0;
  for (let o = 0; o < oct; o++) {
    t = t + amp * pv(X, Y, sc / 2 ** o, s + o * 31);
    tot += amp;
    amp *= 0.5;
  }
  return t / tot;
}
function smin(a: number, b: number, k: number): number {
  const t = clamp(0.5 + 0.5 * (b - a) / k, 0, 1);
  return b + (a - b) * t - k * t * (1 - t);
}
function box(u: number, v: number, rect: Rect): number {
  const dx = Math.max(at(rect, 0) - u, u - at(rect, 2));
  const dy = Math.max(at(rect, 1) - v, v - at(rect, 3));
  return Math.sqrt(Math.max(dx, 0) * Math.max(dx, 0) + Math.max(dy, 0) * Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
}
function holes(mask: number, u: number, v: number): number {
  let dist = 9;
  for (let i = 0; i < STRIPS.length; i++) {
    if (!has(mask, at(STRIPS, i)[0])) {
      dist = smin(dist, box(u, v, at(STRIPS, i)[1]), K);
    }
  }
  for (let i = 0; i < CORNERS.length; i++) {
    if (has(mask, at(CORNERS, i)[1]) && has(mask, at(CORNERS, i)[2]) && !has(mask, at(CORNERS, i)[0])) {
      dist = smin(dist, box(u, v, at(CORNERS, i)[3]), K);
    }
  }
  return dist;
}
function speckOf(col: number): readonly [string, number] {
  if (col < 0.4) return ["petal_pink", 1];
  if (col < 0.7) return ["fl_white", 0];
  return ["petal_purple", 1];
}
function grassCell(c: Ctx, x: number, y: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const macro = pfbm(X, Y, 16, 3, 3) - 0.5;
  const L = 0.54 + 0.2 * macro + 0.14 * (h(c, x, y, 5) - 0.5) + 0.12 * (tick(c, x, y) ? 1 : 0) - 0.08 * (tick(c, x, wrap(c, y - 1)) ? 1 : 0) + 0.22 * (h(c, x, y, 8) > 0.985 && h(c, Math.floor(X / 6), Math.floor(Y / 6), 81) > 0.45 ? 1 : 0);
  if (h(c, x, y, 77) > 0.9985 || (h(c, wrap(c, x - 1), y, 77) > 0.9985 && h(c, x, y, 78) > 0.5)) return speckOf(h(c, wrap(c, x - 1), y, 77) > 0.9985 ? h(c, wrap(c, x - 1), y, 78) : h(c, x, y, 78));
  return ["grass", band(L, 8)];
}
function pathL(c: Ctx, x: number, y: number, pd: number): number {
  const pL = 0.62 + 0.14 * (pfbm(x / c.k, y / c.k, 8, 11, 2) - 0.5) + 0.22 * (peb(c, x, y) ? 1 : 0) - 0.18 * (peb(c, x, wrap(c, y - 1)) && !peb(c, x, y) ? 1 : 0);
  return pd > -0.07 ? pL - 0.3 : pL;
}
function pathCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const pd = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 9) - 0.5) * 0.06;
  if (pd < 0) return ["dirt", band(pathL(c, x, y, pd), 6)];
  return grassCell(c, x, y);
}
const spark = (c: Ctx, X: number, Y: number, f: number): boolean => h(c, Math.floor(X / 2), Math.floor(Y), 36 + f) > 0.985;
function waterL(c: Ctx, x: number, y: number, dw: number, lee: boolean, frame: number): number {
  const X = x / c.k;
  const Y = y / c.k;
  const depth = clamp(-dw / 0.4, 0, 1);
  const f = (frame * 2) / c.n;
  const dash = (Math.sin(Y * Math.PI / 4 + 2.2 * Math.sin(X * Math.PI / 16) + 9 * pfbm(X, Y, 16, 33, 2) + f * Math.PI) > 0.94 && h(c, Math.floor(X / 3), Math.floor(Y), 34) > 0.62) || spark(c, X, Y, frame) ? 1 : 0;
  let wL = 0.6 - 0.32 * sstep(0, 1, depth) + 0.05 * (pfbm(X, Y, 16, 31, 2) - 0.5) + 0.1 * (h(c, Math.floor(X), Math.floor(Y), 35) - 0.5);
  wL = wL + 0.3 * dash + (dw > -0.05 ? 0.22 : 0) + 0.12 * sstep(-0.35, -0.05, dw);
  return wL - 0.22 * (lee && dw > -0.3 ? 1 : 0);
}
const bankL = (c: Ctx, x: number, y: number, db: number): number => 0.62 - 0.45 * sstep(0.12, 0, db) + 0.18 * (h(c, Math.floor(x / c.k / 2), Math.floor(y / c.k / 2), 40) - 0.5);
function pondCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number, f: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const d = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 21) - 0.5) * 0.03;
  const lee = -holes(mask, u - 0.14, v - 0.18) + BW > 0;
  if (d < -BW) return ["water", band(waterL(c, x, y, d + BW, lee, f), 7)];
  return d < 0 ? ["bank", band(bankL(c, x, y, d + BW), 5)] : grassCell(c, x, y);
}
function draw(T: Tile, seed: number, pixel: (c: Ctx, x: number, y: number, u: number, v: number) => readonly [string, number], n = 2): TileArt {
  const c: Ctx = { T, seed, k: T / 32, n };
  const mat: string[] = [];
  const step: number[] = [];
  for (let y = 0; y < T; y++) {
    for (let x = 0; x < T; x++) {
      const u = (x + 0.5) / T;
      const v = (y + 0.5) / T;
      const cell = pixel(c, x, y, u, v);
      mat.push(cell[0]);
      step.push(cell[1]);
    }
  }
  return { size: T, mat, step };
}
function flowers(art: TileArt, c: Ctx): void {
  const T = c.T;
  for (const n of [0, 1]) {
    const grid = at(FLOWER[T], Math.floor(h(c, n, 0, 90) * 3));
    const x0 = Math.floor(h(c, n, 1, 90) * (T - at(grid, 0).length + 1));
    const y0 = Math.floor(h(c, n, 2, 90) * (T - grid.length + 1));
    for (let j = 0; j < grid.length; j++) {
      for (let i = 0; i < at(grid, 0).length; i++) {
        const ch = at(at(grid, j).split(""), i);
        if (ch === ".") continue;
        const spec = FLOWER_LEG[ch] as readonly [string, number];
        const p = (y0 + j) * T + x0 + i;
        art.mat[p] = spec[0];
        art.step[p] = spec[1];
      }
    }
  }
}
function stoneCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const row = Math.floor(Y / 8);
  const sx = X + mod(row, 2) * 4;
  const col = Math.floor(sx / 8);
  const ex = Math.abs(sx - col * 8 - 4);
  const ey = Math.abs(Y - row * 8 - 4);
  const sz = 3 + 0.6 * h(c, mod(col, 4), mod(row, 4), 51);
  const mortar = ex > sz || ey > sz || (ex + ey > sz * 1.6);
  const lit = (8 - (sx - col * 8) - (Y - row * 8)) / 8;
  const L = 0.56 + 0.22 * (h(c, mod(col, 4), mod(row, 4), 50) - 0.5) + 0.12 * lit + 0.1 * (pfbm(X, Y, 16, 53, 2) - 0.5) + 0.1 * (h(c, x, y, 52) - 0.5) - (ex + ey > sz * 1.6 - 1.2 && lit < 0 ? 0.16 : 0);
  const cobble: readonly [string, number] = ["stone", mortar ? band(0.2 + 0.16 * (h(c, x, y, 54) - 0.5), 6) : band(L, 6)];
  const sd = -holes(mask, u, v) + (h(c, Math.floor(X), Math.floor(Y), 55) - 0.5) * 0.04;
  if (sd < -0.06) return cobble;
  if (sd < 0) return ["stone", band(0.34 + 0.12 * (h(c, x, y, 56) - 0.5), 6)];
  return grassCell(c, x, y);
}
function rockCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const g = grassCell(c, x, y);
  const n0 = pfbm(X, Y, 8, 61, 3);
  const jit = (pfbm(X, Y, 8, 62, 2) - 0.5) * 0.12;
  const rd = -holes(mask, u, v) + jit;
  if (rd >= 0) {
    if (-holes(mask, u - 0.08, v - 0.1) < 0 && g[0] === "grass") return [g[0], Math.max(g[1] - 2, 0)];
    return g;
  }
  const face = -holes(mask, u, v + 0.16) + jit >= 0;
  const fL = 0.3 + 0.1 * (h(c, x, Math.floor(Y / 3), 65) - 0.5) - 0.1 * (h(c, x, 0, 66) > 0.6 ? 1 : 0) + 0.12 * (n0 - 0.5);
  const crack = Math.abs(pv(X, Y, 4, 64) - 0.5) < 0.03;
  const tL = 0.56 + 0.3 * (n0 - 0.5) + 3 * (n0 - pfbm(X + 1, Y + 1, 8, 61, 3)) + 0.08 * (h(c, x, y, 63) - 0.5) - (crack ? 0.28 : 0) - (rd > -0.06 ? 0.2 : 0);
  if (face) return ["stone", band(fL, 6)];
  return ["stone", band(tL, 6)];
}
function bloomCell(c: Ctx, x: number, y: number): readonly [string, number] {
  const X = x / c.k;
  const Y = y / c.k;
  const bi = mod(Math.floor(X / 4), 8);
  const bj = mod(Math.floor(Y / 4), 8);
  const dx = Math.floor(X) - Math.floor(X / 4) * 4 - 1 - Math.floor(h(c, bi, bj, 72) * 2);
  const dy = Math.floor(Y) - Math.floor(Y / 4) * 4 - 1 - Math.floor(h(c, bi, bj, 73) * 2);
  const on = h(c, bi, bj, 71) > 0.1 + 0.7 * pfbm(bi * 4 + 2, bj * 4 + 2, 16, 74, 2) - 0.25 && dx >= 0 && dx <= 1;
  const petal = on && dy >= 0 && dy <= 1;
  const leaf = 0.36 + 0.2 * (pfbm(X, Y, 16, 3, 3) - 0.5) + 0.14 * (h(c, x, y, 5) - 0.5) - (on && dy === 2 ? 0.12 : 0);
  if (petal) return ["petal_pink", 2 - dx - dy];
  return ["grass", band(leaf, 8)];
}
export const blobMask = (mask: number): number => {
  let m = mask;
  for (let i = 0; i < CORNERS.length; i++) {
    const row = at(CORNERS, i);
    const a = row[1];
    const b = row[2];
    m = has(mask, a) && has(mask, b) ? m : m & ~row[0];
  }
  return m;
};
export const BLOB47: readonly number[] = Array.from({ length: 256 }, (_v, m) => m).filter((m) => blobMask(m) === m);
export function edgeTile(kind: EdgeKind, mask: number, T: Tile, f = 0, seed = 0, frames = 2): TileArt {
  if (blobMask(mask) !== mask) {
    throw new Error(`art-bake: edge mask ${mask} is not a BLOB47 mask`);
  }
  if (!Number.isInteger(frames) || frames < 2 || frames > 8 || !Number.isInteger(f) || f < 0 || f >= frames) {
    throw new Error(`art-bake: water frame ${f} of ${frames} (need 2-8 frames, frame 0 to frames - 1)`);
  }
  if (kind !== "pond" && f !== 0) {
    throw new Error(`art-bake: ${kind} edges have one frame, not frame ${f}`);
  }
  if (kind === "path") return draw(T, seed, (c, x, y, u, v) => pathCell(c, x, y, u, v, mask), frames);
  if (kind === "stone") return draw(T, seed, (c, x, y, u, v) => stoneCell(c, x, y, u, v, mask));
  if (kind === "rock") return draw(T, seed, (c, x, y, u, v) => rockCell(c, x, y, u, v, mask));
  return draw(T, seed, (c, x, y, u, v) => pondCell(c, x, y, u, v, mask, f), frames);
}
export function plainTile(kind: Plain, T: Tile, f = 0, seed = 0): TileArt {
  if (kind === "path") return edgeTile("path", 255, T, 0, seed);
  if (kind === "pond") return edgeTile("pond", 255, T, f, seed);
  if (kind === "bank") return draw(T, seed, (c, x, y) => ["bank", band(bankL(c, x, y, 9), 5)]);
  if (kind === "bloom") return draw(T, seed, (c, x, y) => bloomCell(c, x, y));
  const art = draw(T, seed, (c, x, y) => grassCell(c, x, y));
  if (kind === "flowers") {
    flowers(art, { T, seed, k: T / 32, n: 2 });
  }
  return art;
}
export function tileRgba(art: TileArt): Uint8Array {
  const out = new Uint8Array(art.size * art.size * 4);
  for (let i = 0; i < art.size * art.size; i++) out.set([...stepOf(at(art.mat, i), at(art.step, i)), 255], i * 4);
  return out;
}
export function paintRamps(): Record<keyof typeof PAINT_SOURCE, readonly string[]> {
  const out = {} as Record<keyof typeof PAINT_SOURCE, readonly string[]>;
  for (const key of Object.keys(PAINT_SOURCE) as (keyof typeof PAINT_SOURCE)[]) {
    const hexes = PALETTE.ramps[PAINT_SOURCE[key]];
    if (hexes === undefined || hexes.length < 2 || hexes.length > 8) {
      throw new Error(`art-bake: paint ramp "${key}" (palette ramp "${PAINT_SOURCE[key]}") is not 2-8 steps`);
    }
    out[key] = hexes;
  }
  return out;
}
```

### `tests/tools/art2-pack.test.ts` (edited)

```
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { inflateSync } from "node:zlib";
import { at } from "../../tools/art-bake/blocks.ts";
import { BIT, BLOB47, edgeTile, paintRamps, tileRgba } from "../../tools/art-bake/ground.ts";
import { buildPack, COLUMNS, groundSheet, packManifest, PACK_TILE, WATER_FRAMES, WATER_MS, type SpriteRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";

// From the kit's ref/ref-art2.py (the ART1e ground terms, water frame j of n at phase 2j/n pi, sparkle seed 36 + j); the sheet from ART2b1's ref-art2b1.py.
const PIN = {
  sheet: "3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89",
  frames: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "70963ed7b7392c17cb113141eaa7b9d302d55cde07251e8c19ccc49ada95dcae", "a9a57c679d45e465acb8cf53011e3b7345c404e145e19b6bdbc0a75fe5370645", "61f72d9f81b414ec965ec03fd35433bae7ad4f5c66fc24e7977125625e1c8b91", "ed1ea939657806bf5c5e4f9a3c6ecc91afbaf337080c06704b7daf0b1c45b6c3", "5f76e175c6202febbb4dd8bc569097b1fd8b62faaf6b39216bb5c18ad1e5aa15", "7fca6f75eb362ba0f6dbb6017758a9490614894b5ea12e976b272a99c4321d91", "4ebaeb9f4145a0cc636115165859578d4324c8bfe4c27d28b562d73018c35e55"],
  art1e: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "b9568d60e43112dc4c4e610a6bbd1587437df88702a4faf0e3c043e5b05ca36f"],
};
// From ART1c2's and ART1d2's refs: the two village oaks and the red house at 32 px.
const OBJECTS = [
  { file: "pack/oak-400-32.png", name: "oak-400", recipe: "oak", w: 50, h: 69, sha: "43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0" },
  { file: "pack/oak-417-32.png", name: "oak-417", recipe: "oak", w: 46, h: 64, sha: "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93" },
  { file: "pack/house-red-32.png", name: "house-red", recipe: "house-red", w: 80, h: 66, sha: "08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270" },
] as const;
const DIR = new URL("../../tools/art-bake/", import.meta.url);
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const frameSet = (f: number, n: number): string => {
  const h = createHash("sha256");
  for (const mask of BLOB47) h.update(tileRgba(edgeTile("pond", mask, 32, f, 0, n)));
  return h.digest("hex");
};

function decodePng(png: Buffer): { readonly w: number; readonly h: number; readonly rgba: Uint8Array } {
  const idat: Buffer[] = [];
  let w = 0;
  let h = 0;
  for (let p = 8; p < png.length; p += png.readUInt32BE(p) + 12) {
    const type = png.toString("latin1", p + 4, p + 8);
    const body = png.subarray(p + 8, p + 8 + png.readUInt32BE(p));
    if (type === "IHDR") {
      w = body.readUInt32BE(0);
      h = body.readUInt32BE(4);
    }
    if (type === "IDAT") {
      idat.push(body);
    }
  }
  const raw = inflateSync(Buffer.concat(idat));
  const rgba = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    assert.equal(raw[y * (w * 4 + 1)], 0, "art-bake PNG rows use filter 0");
    rgba.set(raw.subarray(y * (w * 4 + 1) + 1, (y + 1) * (w * 4 + 1)), y * w * 4);
  }
  return { w, h, rgba };
}

test("the ground sheet is grass (2 variants), then path and pond (47 masks), pond with 8 frames, packed 16 across, and matches the ref", () => {
  const { image, row } = groundSheet();
  assert.deepEqual([PACK_TILE, COLUMNS, WATER_FRAMES, WATER_MS], [32, 16, 8, 150]);
  assert.deepEqual([image.w, image.h, row.grid, row.tile], [512, 1056, { columns: 16, rows: 33 }, { w: 32, h: 32 }]);
  assert.equal(row.rgbaSha256, PIN.sheet);
  assert.equal(sha(image.rgba), PIN.sheet);
  assert.deepEqual(row.terrains.slice(0, 3).map((t) => [t.name, t.logic, t.offset, t.variants, t.masks.length, t.frames]), [["grass", "floor", 0, ["grass", "flowers"], 1, 1], ["path", "path", 2, ["path"], 47, 1], ["pond", "water", 49, ["pond"], 47, 8]]);
  assert.deepEqual(at(row.terrains, 1).masks, BLOB47);
  const unused: number[] = [];
  for (let y = 32 * 32; y < 1056; y++) unused.push(...image.rgba.subarray((y * 512 + 8 * 32) * 4, (y + 1) * 512 * 4));
  assert.deepEqual([unused.length, unused.some((v) => v !== 0)], [8 * 32 * 32 * 4, false], "the 8 unused cells are transparent");
});

test("only frame 0 of each cell is paintable: tileProps carry logic, and each pond cell's anim names its 8-frame clip", () => {
  const { row } = groundSheet();
  const keys = Object.keys(row.tileProps).map(Number);
  assert.equal(keys.length, 2 + 47 + 47 + 47 + 47 + 1);
  assert.deepEqual(keys.slice(0, 4), [0, 1, 2, 3]);
  assert.deepEqual(keys.slice(49, 52), [49, 57, 65]);
  assert.deepEqual(row.tileProps["0"], { logic: "floor" });
  assert.deepEqual(row.tileProps["48"], { logic: "path" });
  assert.equal(row.clips.length, 47);
  for (const [i, mask] of BLOB47.entries()) {
    const first = 49 + i * 8;
    const clip = at(row.clips, i);
    assert.deepEqual(row.tileProps[String(first)], { logic: "water", anim: `pond-${mask}` });
    assert.deepEqual(clip, { name: `pond-${mask}`, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((f) => first + f), ms: Array(8).fill(150) });
  }
});

test("the 8 water frames match the ref, frame 0 is ART1e's still, and 2 frames stay ART1e's pair", () => {
  assert.deepEqual(Array.from({ length: 8 }, (_v, f) => frameSet(f, 8)), PIN.frames);
  assert.equal(new Set(PIN.frames).size, 8);
  assert.deepEqual([frameSet(0, 2), frameSet(1, 2)], PIN.art1e);
});

test("the objects are the two village oaks and the red house, pixel for pixel the ART1 bakes, anchored at the foot", () => {
  const rows = buildPack().rows.slice(1, 4) as SpriteRow[];
  assert.deepEqual(rows.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256]), OBJECTS.map((o) => [o.file, o.name, o.recipe, o.w, o.h, o.sha]));
  assert.deepEqual(rows.map((r) => [r.kind, r.anchor, r.k]), [["sprite", { x: 25, y: 66, units: "px" }, 1.08], ["sprite", { x: 23, y: 61, units: "px" }, 1.08], ["sprite", { x: 40, y: 58, units: "px" }, 1]]);
  assert.deepEqual(at(rows, 2).shadow, [["p", [[35, -46], [41, -42], [41, 4], [-26, 4], [-30, 2], [35, 2]]]]);
});

test("the committed PNGs are the master copy: each decodes to the rebuilt pixels, and pack-manifest.json is regenerated byte for byte", () => {
  const { images, rows } = buildPack();
  const pngs = images.map((image) => readFileSync(new URL(image.file, DIR)));
  for (const [i, image] of images.entries()) {
    const png = decodePng(at(pngs, i));
    assert.deepEqual([png.w, png.h], [image.w, image.h], image.file);
    assert.equal(sha(png.rgba), at(rows, i).rgbaSha256, image.file);
  }
  const manifest = readFileSync(new URL("pack-manifest.json", DIR), "utf8");
  assert.equal(manifest, packManifest(rows, pngs));
  const parsed = JSON.parse(manifest) as { script: { sha256: string }; assets: { file: string; pngSha256: string; bytes: number }[] };
  assert.equal(parsed.script.sha256, sha(readFileSync(new URL("pack.ts", DIR))));
  assert.deepEqual(parsed.assets.slice(0, 4).map((a) => a.file), ["pack/ground-32.png", ...OBJECTS.map((o) => o.file)]);
});

test("edge tiles name the bad mask or frame, and the paint ramps name the bad key (ART1e carry)", () => {
  assert.throws(() => edgeTile("path", BIT.NE, 32), /^Error: art-bake: edge mask 2 is not a BLOB47 mask$/);
  assert.throws(() => edgeTile("pond", 255, 32, 8, 0, 8), /water frame 8 of 8/);
  assert.throws(() => edgeTile("pond", 255, 32, 0, 0, 9), /water frame 0 of 9/);
  assert.throws(() => edgeTile("pond", 255, 32, 0, 0, 1), /water frame 0 of 1/);
  assert.throws(() => edgeTile("pond", 255, 32, 0.5, 0, 8), /water frame 0.5 of 8/);
  const ramps = PALETTE.ramps as Record<string, readonly string[]>;
  const dirt = paintRamps().dirt;
  ramps["dirt"] = ["#102030"];
  try {
    assert.throws(() => paintRamps(), /^Error: art-bake: paint ramp "dirt" \(palette ramp "dirt"\) is not 2-8 steps$/);
  } finally {
    ramps["dirt"] = dirt;
  }
  assert.deepEqual(paintRamps().dirt, PALETTE.ramps["dirt"]);
});
```

### `tests/tools/art2b2-folk.test.ts` (new)

```
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, joints, SK, unitSheet, unitView, VIEWS, type Unit, type V3 } from "../../tools/art-bake/body.ts";
import { edgeTile } from "../../tools/art-bake/ground.ts";
import { buildPack, type UnitRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { ARCHER, CLERIC, FOLK, KNIGHT, MERCHANT, VILLAGER } from "../../tools/art-bake/recipes/folk.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art2b2.py: each unit's idle sheet (front, back, side cells), RGBA sha256, and the 5 sheets as one black-fill silhouette sheet.
const PINS: Readonly<Record<string, string>> = {
  knight: "93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff",
  archer: "503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7",
  cleric: "3dafab77e6a4d4af2e9590d65535326c4f079802475b725c65caad52c35d4e89",
  villager: "ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f",
  merchant: "a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5",
};
const SILHOUETTES = "dcb628f708773a57c1b20d9a5d7b082414914182b8f751edddfdd387f56dd1c1";
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const mask = (u: Unit, view: (typeof VIEWS)[number]): boolean[] => Array.from(colourise(unitView(u, view)).filter((_v, i) => i % 4 === 3), (a) => a > 0);
const rows = (m: readonly boolean[]): number[] => Array.from({ length: CELL.h }, (_v, y) => m.slice(y * CELL.w, (y + 1) * CELL.w).filter(Boolean).length);
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const hexes = (rgba: Uint8Array): Set<string> => new Set(Array.from({ length: rgba.length / 4 }, (_v, i) => i).filter((i) => rgba[i * 4 + 3] !== 0).map((i) => hex(rgba, i)));

test("the 5 humanoids' idle sheets match the ref: front, back and side cells of 36 x 48 with the foot at (18, 46)", () => {
  assert.deepEqual(FOLK.map((u) => u.name), ["knight", "archer", "cleric", "villager", "merchant"]);
  assert.deepEqual([CELL.w, CELL.h, CELL.foot, VIEWS], [36, 48, [18, 46], ["front", "back", "side"]]);
  for (const u of FOLK) {
    const sheet = unitSheet(u);
    assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PINS[u.name]], u.name);
  }
});

test("the mannequin stands on skeleton5's bones: every bone keeps its length, hips and shoulders their widths, the ankle 13.3 under the hip", () => {
  const len = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (const w of [1, 0.82]) {
    const j = joints(w);
    for (const s of ["L", "R"]) {
      const p = (n: string): V3 => j[n + s] as V3;
      const got = [len(p("hip"), p("knee")), len(p("knee"), p("ankle")), len(p("sh"), p("elbow")), len(p("elbow"), p("hand"))];
      got.forEach((v, i) => assert.ok(Math.abs(v - at([SK.THIGH, SK.SHIN, SK.UPPER, SK.FORE], i)) < 1e-9, `${w} ${s} bone ${i}`));
      assert.deepEqual([Math.abs(p("hip")[0]), Math.abs(p("sh")[0]), p("hip")[1] - p("ankle")[1]].map((v) => Math.round(v * 1e6) / 1e6), [SK.HIP_W * w, SK.SH_W * w, 13.3].map((v) => Math.round(v * 1e6) / 1e6));
    }
  }
});

test("palette rules: at most 16 colours per unit, all from palette.json's ramps, every edge pixel a ramp's darkest step, and the knight shows no skin", () => {
  const all = new Set(Object.values(PALETTE.ramps).flat().map((h) => h.toLowerCase()));
  const darkest = new Set(Object.values(PALETTE.ramps).map((r) => String(r[0]).toLowerCase()));
  for (const u of FOLK) {
    const sheet = unitSheet(u);
    const used = hexes(sheet.rgba);
    assert.ok(used.size <= 16 && [...used].every((h) => all.has(h)), `${u.name}: ${used.size} colours`);
    for (let i = 0; i < sheet.w * sheet.h; i++) {
      const x = i % sheet.w;
      const edge = [i - 1, i + 1, i - sheet.w, i + sheet.w].some((n) => n < 0 || n >= sheet.w * sheet.h || sheet.rgba[n * 4 + 3] === 0 || (n % sheet.w) - x > 1 || x - (n % sheet.w) > 1);
      if (sheet.rgba[i * 4 + 3] === 0 || !edge) continue;
      assert.ok(darkest.has(hex(sheet.rgba, i)), `${u.name} edge px ${i}`);
    }
  }
  const skin = new Set(Object.entries(PALETTE.ramps).filter(([name]) => name === "skin").flatMap(([, r]) => r.map((h) => h.toLowerCase())));
  assert.deepEqual([...hexes(unitSheet(KNIGHT).rgba)].filter((h) => skin.has(h)), []);
  for (const r of ["steel:abc", "steel:99", "steel:1", "nope:5"]) assert.throws(() => unitView({ ...KNIGHT, rows: [{ name: "x", layer: "body", ramp: r, shape: { k: "line", a: [0, 0, 0], b: [0, 1, 0], r: 1 } }] }, "front"), new RegExp(`^Error: art-bake: garment "x" has ramp "${r}"$`));
});

test("UX's unit rulings read in the fronts: pauldrons wider than the head, a pointed hood, a triangle robe, the slimmest villager, a brim wider than the shoulders, one quiver", () => {
  const [k, a, c, m] = [KNIGHT, ARCHER, CLERIC, MERCHANT].map((u) => rows(mask(u, "front")));
  const max = (r: readonly number[] | undefined, y0: number, y1: number): number => Math.max(...(r === undefined ? [] : r).slice(y0, y1));
  const first = (r: readonly number[] | undefined): number => (r === undefined ? -1 : r.findIndex((n) => n > 0));
  assert.ok(max(k, 15, 22) >= max(k, 0, 12) + 12, "pauldrons");
  assert.ok(first(a) < first(k) && max(a, 0, 2) <= 2, "hood tip");
  assert.ok(max(c, 40, 46) > max(c, 15, 40), "robe widest at the hem");
  assert.ok(max(m, 0, 10) > max(m, 10, 46), "brim wider than the shoulders");
  const px = FOLK.map((u) => mask(u, "front").filter(Boolean).length);
  assert.equal(Math.min(...px), at(px, FOLK.indexOf(VILLAGER)), "the villager is slimmest");
  for (const u of FOLK) {
    const f = mask(u, "front");
    const mirrored = f.every((b, i) => b === f[Math.floor(i / CELL.w) * CELL.w + CELL.w - 1 - (i % CELL.w)]);
    assert.equal(mirrored, u !== ARCHER, `${u.name} symmetric`);
  }
  assert.deepEqual(FOLK.map((u) => u.noMirror), [true, true, true, false, false]);
});

test("the 5 silhouettes read apart: the black-fill sheet matches the ref and every two units differ by at least 70 front pixels", () => {
  const black = new Uint8Array(108 * 48 * 4 * 5);
  FOLK.forEach((u, n) => unitSheet(u).rgba.forEach((value, i) => {
    black[n * 108 * 48 * 4 + i] = i % 4 === 3 && value > 0 ? 255 : 0;
  }));
  assert.equal(sha(black), SILHOUETTES);
  const fronts = FOLK.map((u) => mask(u, "front"));
  for (let p = 0; p < 5; p++) {
    for (let q = p + 1; q < 5; q++) assert.ok(at(fronts, p).filter((b, i) => b !== at(fronts, q)[i]).length >= 70, `${p} ${q}`);
  }
});

test("the pack appends the 5 idle sheets after the house: one file each, 3 cells, the foot anchor, 1-frame idle clips per view, noMirror", () => {
  const { images, rows: all } = buildPack();
  const units = all.slice(4) as UnitRow[];
  assert.deepEqual(units.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256, r.noMirror, r.from]), FOLK.map((u) => [`pack/${u.name}-32.png`, u.name, "body", 108, 48, PINS[u.name], u.noMirror, u.from]));
  for (const r of units) {
    assert.deepEqual([r.kind, r.tile, r.grid, r.anchor, r.shadow], ["sprite", { w: 36, h: 48 }, { columns: 3, rows: 1 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
    assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }]);
  }
  assert.deepEqual([images.length, FOLK.map((u) => u.from)], [9, ["knight5 (ART1d3)", "new (UX)", "new (UX)", "boy (ART1d3)", "farmer (ART1d3)"]]);
});

test("non-pond edge tiles have one frame (ART2b1 kit review carry)", () => {
  for (const kind of ["path", "stone", "rock"] as const) assert.throws(() => edgeTile(kind, 255, 32, 1), new RegExp(`^Error: art-bake: ${kind} edges have one frame, not frame 1$`));
  assert.doesNotThrow(() => edgeTile("pond", 255, 32, 1));
});
```

### `tools/art-bake/pack-manifest.json` (edited, generated)

2412 lines, git blob `58f2503fd00f928dd346e3c0ca57b44010e737c6` at `3a136964`; regenerate with `node tools/art-bake/pack.ts`.

### `tools/art-bake/package.json` (unchanged)

```
{
  "name": "tileengine-art-bake",
  "private": true,
  "description": "Step ART1a: the B r6b art bake, Python recipes ported to TypeScript (outside green; no dependencies): node bake.ts [out-dir] [32|48 ...]",
  "type": "module",
  "scripts": { "bake": "node bake.ts", "pack": "node pack.ts" }
}
```

### Pack PNGs

- `tools/art-bake/pack/knight-32.png` (new, binary): git blob `bd4b74980eb3417667b194d62f58f233be7a0700`, sha256 `1bf1c2e496c69de7a7de39da031b8201dd13cded20b45a6db522a16cad21eb21`; RGBA sha `93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff`.
- `tools/art-bake/pack/archer-32.png` (new, binary): git blob `8319984bfff21aa9a2d83329dc9fc95cc672e72a`, sha256 `d4fdf294e7d92830b3617a4d1bd9f01fd46fb5bac9743adb026d8f362af44356`; RGBA sha `503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7`.
- `tools/art-bake/pack/cleric-32.png` (new, binary): git blob `7e7fc3c2825ff5297f7636ab242a7d2c17d06f3c`, sha256 `b4538797826a9b5e95eeb1ac4960b0a580445d5f522541a043de9a108a5bbe5e`; RGBA sha `3dafab77e6a4d4af2e9590d65535326c4f079802475b725c65caad52c35d4e89`.
- `tools/art-bake/pack/villager-32.png` (new, binary): git blob `0af4aac99da243a35ea35068134395fba30a43f5`, sha256 `8653b9b592ed9202ce64124264257c4da9aedf34f6ca63e83adc3f500c4ebc9b`; RGBA sha `ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f`.
- `tools/art-bake/pack/merchant-32.png` (new, binary): git blob `e3ea8c9d7af06ea0ada12d8a7164dfbc7cefcd3c`, sha256 `f312807f0567d90ba9098280b80e2eece35a84e12f9f86ca47714fd6e43fd6e1`; RGBA sha `a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5`.
- `tools/art-bake/pack/ground-32.png` (unchanged): git blob `84d2e6275ceabe85e1bd51e723b959032b0f3231`.
- `tools/art-bake/pack/oak-400-32.png` (unchanged): git blob `b68132be341945088e8be8d38b16fb477954bbb1`.
- `tools/art-bake/pack/oak-417-32.png` (unchanged): git blob `133c7783ab12b61169851d5389bfda2c3b0c3f0f`.
- `tools/art-bake/pack/house-red-32.png` (unchanged): git blob `ed9543ab1bd16ecd6898357bc4f3eb7346858622`.
