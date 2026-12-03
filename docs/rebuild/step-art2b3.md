# step-art2b3: a rig hook in the body recipe, a quadruped rig, and the Wolf's idle (front, back, side) appended to the pack

The rebuild record for ART2b3 (step-art2b3-wolf). This is the maker overhaul plan's ART2, part b3 (`docs/maker/ux/maker-overhaul-plan.md` as of `d1c275c7`: the ART2 row at L80, the order at L88, the committed PNGs at L157, § (g) at L159 and L162, and the generated manifest at L176, as the r1 guide cites them). Counted **200** lines (the trial was 205; the limit is 400; `pack-manifest.json` is generated and is not counted; the pack PNG counts 0).

This step gives the body + garment recipe a **rig** named by the unit (`tools/art-bake/body.ts`: `Rig`, a required `Unit.rig`, an exported `bone`, `BIPED = { joints, base: mannequin }`, `parts()` taking the joints, and joint throws that name the row). The 5 humanoids keep skeleton5's mannequin (`tools/art-bake/recipes/folk.ts` gains `rig: BIPED` and its import, nothing else). A new quadruped rig (`tools/art-bake/quad.ts`: joints from fixed bone lengths, a bare fur body, the head drawn as a back part and a front-only face) carries the Wolf (`tools/art-bake/recipes/wolf.ts`: stone fur, a cream `wall` ruff, a bushy tail with a cream tip, a dark nose, ART2b2's eye marks; mirrorable). `pack.ts` appends the Wolf's idle sheet after the Merchant with ART2b2's unit row (1-frame clips `idle-down`, `idle-up` and `idle-right` at 150 ms) and writes one new pack PNG plus a regenerated `pack-manifest.json`. The shipped test also pins a 6-unit 32 px black-fill silhouette sheet (rebuilt in memory, not committed) and ART2b2's review carry (a slab `notch` of 0 is no notch). Bake-side only: nothing in `src/**`. No bake CLI, RECIPES, app, maker, play, format, data or `map.tile` change. The bake manifest hash stays `7ae71cfa…`. The idle gate (the CEO's eye pass on the 6 idles and the silhouette sheet) comes after this step, and the walks are ART2b4.

Guide: `docs/maker/steps/step-art2b3-wolf.md` r1 (sha256 `cb16001c91c707e4e29d0984bd4528f0c7af0d695427f05d06fe85537b17f5ac`, 254 lines, blob `2847f8a9b4c6f840b325400313d3fbb0dbbed775`), on ChatA's base `092115ca` and unchanged on the branch.

Kit: `handoff/steps/tests/step-art2b3-wolf/` (8 files; 7 content files plus `SHA256SUMS` sha256 `2077a16f4edb3ab758879a7a46f53785242b24ef8318dd2e6d8752e8729bcd7e`, 7 lines, blob `ff0a1e6ed7cded975a92640cc5a4f8f0d0a760ef`; the two shipped tests, `plants-art2b3.py`, and `ref/` with its expected output). The kit was already on main, byte-identical, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `092115cac4003a546f1e1b59b5bbe8818b1dc0e2` (3 Dec 06:39:15, tree `813b27d88aa17ffac0881dc8e0071831edab1ad6e`). ChatA's branch base: the ART2b3 kit-push `88c12709d9bfa3b95211c4fb7499b4aa2b709a1b` (06:35:07, tree `bf80c5a13d2931a4ead5e22bd59a2e9521bfe17d`; the guide, the 8-file kit and QA's kit review, docs and handoff only) plus one docs-only guide edit (the L190 quote, see (d)). The kit-push sat on `051459a2af6162bd580bbed9331f0a773bed8b49` (ART2b2's merge `3a136964` plus its docs-only record, README row 51, QA r1 review and QA record review). Product (`tests/`, `tools/`, `src/`) is identical on `3a136964`, `051459a2`, `88c12709` and `092115ca` |
| Trial | EA trialled the step on `051459a2`. Trial commit `44f43bf5d85b93ad3067c518485c707b928b5c6b` (the commit is not in this clone; the trial tree `0420513263989392dcf9138a984ee6a6a3f95482` is in the clone, or can be recovered by `git am` of `art2b3-trial.patch`, sha256 `afba4c87c5f921f23b64a95945ce8db8a7050e919d8c1744d0bf9665e6116a02`, on `051459a2`). Counted 205 of 400 (the manifest excluded), green 1264, plants 35/35. Product at `092115ca` equals `051459a2`, so the trial files apply on ChatA's base unchanged |
| Paste | The go-line named base `051459a2` and was sent with a CoS note to branch from `092115ca`: the EA paste (sha256 `a0452d53a752c56051ddd6303934ccd8376b1831ad3d5d0ac7b52b8b8802395a`, 11 lines, citing guide `cb16001c`) plus the note, as the sent copy (sha256 `40b6bfb138c9465293dfde72579ca95e338c5150bd7ea81ae99f6c85db6767fd`, 12 lines). ChatA branched from `092115ca` |
| Guide | `docs/maker/steps/step-art2b3-wolf.md` r1, sha256 `cb16001c…`, 254 lines, on ChatA's base. The guide at the kit-push `88c12709` was a different sha (`b56bcb25…`); `092115ca` replaced it, see (d) |
| Kit | `handoff/steps/tests/step-art2b3-wolf/`, 8 files, `SHA256SUMS` sha256 `2077a16f…`, already on the kit-push (byte-identical; not re-pushed). `plants-art2b3.py` sha256 `c7b1efc7076a93209685894389850568a98b82a55cce3094496e0d9eb0b1ea50`, 64 lines, blob `08ad2677e1326860e86726a7e384844a0364df2b`, 35 plants |
| Kit reviews | `docs/qa/step-art2b3-kit-r1-review.md`, sha256 `a12139515ecd59f60a5b838a7e55f84451577bf197bc4739de5d51531486cb79`, 24 lines, blob `3fc67424b10a02e021e6c33fe9f2343462df64d0`, OK TO SEND for the r1 guide (sha `71160927…`, the guide before the L190 fix); no must-fixes. Its Note 1 compared the L190 source to B5 and B6 and was not a must-fix. The kit-push then over-stripped the B5 wrapper spaces; `092115ca` restored them. See (d). It is on main and was not edited |
| Branch r1 | `step/step-art2b3-wolf-r1-chatA` from `092115ca`. Code head `368b5ffc646ab55b323cf774c5ae81cf28f6e9cf` (3 Dec 11:39:31, tree `e818f9c54e869c04538dfd267a93383730b36c49`), tip `88b3e3fabbbc33491dd8ae031167b5f8b222a6cd` (11:41:49, tree `54ceb69fa7f76c5f6c9d68ab805d85b8f7b66526`, hand-back only: 6 files under `handback/step-art2b3-wolf/r1/`). Two commits only, G-TileEngine noreply on both. Counted **200** lines (trial 205, limit 400, under). One builder round, no rework. PR **#132**. `recipes/folk.ts`, both shipped tests and all 10 pack PNGs are byte-identical to the trial tree `04205132`. `body.ts`, `quad.ts`, `recipes/wolf.ts`, `pack.ts` and `pack-manifest.json` are not. QA's drift ruling is in the QA r1 review row below. |
| QA r1 review | `docs/qa/step-art2b3-r1-review.md` (sha256 `5c52aa64da180485c34d04b4e3207208b5d4767ca8b7340f3fbd1527ea77e103`, 80 lines, blob `1aae9a06d39bb34239f77247055a87d030b0264e`). Verdict **OK TO MERGE** onto `092115ca` with `--expect-tree 54ceb69fa7f76c5f6c9d68ab805d85b8f7b66526`. No must-fixes. QA accepted the drift after a behaviour check. Byte-identical to the trial: `recipes/folk.ts`, both shipped tests, all 10 pack PNGs; `pack-manifest.json` differs in one leaf only, `script.sha256` (`d7d05382…`, the sha of `pack.ts`, versus the trial's `1ba32dc5…`). In `body.ts` (201 lines, same as the trial) `Rig` and `Unit` are declared in the other order and `parts()` takes `(g, view, j)` where the trial took `(j, g, view)`. In `quad.ts` (34 lines against the trial's 37) two comments are dropped, the trial's two `Object.assign` lines are one, and `tube` takes a default `t1 = 1` where the trial fixed `t1: 1` (no caller passes `t1`). In `recipes/wolf.ts` (8 lines against the trial's 10) a comment and a blank line are dropped. In `pack.ts` (143 lines, same as the trial) only the import order differs. QA compared base against tip on the humanoids and pack rows 0–8 in **305 cases, 0 diffs**; the trial tree against the tip on the same in **305 cases, 0 diffs**; and the Wolf, QUAD and pack Wolf row in **13 cases, 0 diffs**. CoS compared the trial against the tip in **64 cases, 0 diffs** (biped and quad joints at 7 widths, each of the 6 units' sheet RGBA, base rows and three views, the missing-joint, no-head and four bad-ramp throws, and `buildPack()` rows and image RGBA), and the EA's equivalence of the base against the tip in 300 cases, 0 diffs. Tip bake prints 26 lines with the unchanged hash `7ae71cfa`. The three accepted points, summarised from that review: tools drift in `body.ts`, `quad.ts`, `recipes/wolf.ts` and `pack.ts` (same class as ART2a, ART2b1 and ART2b2); the nine side joints of `quad.ts` as one `Object.assign` where the trial had two (one statement, the same shape as the biped's seven-joint write, under the 45 cap so not joined to fit one); counted 200 versus trial 205, under the limit, with `quad.ts` and `recipes/wolf.ts` not padded. Non-blocking notes from the same review are in (e). Pushed as `b1ae2d898c33a8d514dabd7bbfdbf7ce8e2a1bfc` (12:15:13, tree `6c88a93c6842f7d9e8bb6398b622b6a3a09e9879`, parent `c0081995`). The ruling, the equivalence counts and the notes are summarised from `docs/qa/step-art2b3-r1-review.md`. |
| Merge first parent | `092115cac4003a546f1e1b59b5bbe8818b1dc0e2` (3 Dec 06:39:15, tree `813b27d88aa17ffac0881dc8e0071831edab1ad6e`). This is ChatA's base; main had not moved |
| Merge | PR #132, merge commit `c008199510063c9d86112f4c1f86cd7733b9ff60`, 3 Dec 12:13:50. Tree `54ceb69fa7f76c5f6c9d68ab805d85b8f7b66526` (the tree CoS and QA expected; `git merge-tree` of `092115ca` and the tip, equal to the tip tree). First parent `092115ca`, second parent `88b3e3fa`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #132: Step ART2b3 r1: Wolf idle (quadruped rig)`. `merge-pr.sh --expect-tree 54ceb69f`: npm test on the merge **1264 pass / 0 fail**. `verify-merge.sh` at floor 1264: **RESULT PASS merge c0081995** (pins 5/5 unchanged, smoke 0 failed) |
| Postmerge | QA ran `qa-postmerge.sh c0081995… 88b3e3fa… --qa-tree 54ceb69f… --floor 1264`: **PASS**. The tree matches, pins are 5/5, green is 1264/0 and smoke is 0 failed. One warning: main moved by `b1ae2d89` (the docs-only QA r1 review, sha256 still `5c52aa64…`). `docs/qa/step-art2b3-record-review.md`. |
| Tests | 1256 + N=8 (the shipped test `tests/tools/art2b3-wolf.test.ts`, 8 tests, sha256 `7754d5e1e0a7685ba65e4baea0b276b61291f5c26da03911d49e1eebc9dbd433`, 112 lines, verbatim from the kit) = **1264 pass / 0 fail**. The floor after this merge is **1264**. `tests/tools/art2b2-folk.test.ts` stays 7 tests and changes on exactly the guide's 2 ruled lines (`all.slice(4, 9)` and `images.length` 10; sha256 `8f10d21e7d3892dc0040288979ca0f143b5b99ab04fc46b0d2fdad9076b1d2df`, 112 lines, verbatim from the kit). `tests/tools/art2-pack.test.ts` is unchanged. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053). `plants-art2b3.py`: 35/35. `plants-art2b2.py`: 70/70. `plants-art2b1.py`: 38/38. `plants-art2.py` unmodified stops at A10 by design (as ruled in ART2b1); with the guide's one-liner (A10 and A25 filtered out): 34/34. `plants-art1e.py`: 40/40. `plants-art1d3.py`: 32/32. `plants-art1d2.py`: 30/30. `plants-art1d1.py`: 31/31. `plants-art1c2.py`: 24/24. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. The guide's L190 to L193 plant-anchor quotes, read as CommonMark code spans, equal the plant strings, and each appears exactly once in its file. `node tools/art-bake/pack.ts` prints ten lines (the nine ART2a, ART2b1 and ART2b2 lines unchanged, then `pack/wolf-32.png 108x48 a36b5b5d…`) and leaves git status clean; the committed PNGs and `pack-manifest.json` are reproduced byte-equal. Bake at 32 and 48 prints twenty-six lines (crate … farmer). Manifest hash `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0` (unchanged). RECIPES and the bake CLI did not change. A3a: PASS (the nine earlier pack PNG blobs equal `3a136964`'s and the base's; the bake hash is unchanged; the first nine manifest assets are byte-equal; `wolf-32.png` file sha256 `d31101b5…` and RGBA `a36b5b5d…` match the guide's table; the Port check lists all 10 pack lines). Builder smoke was not run (no UI or export file changed) |

## (b) Files

From `git diff --name-status 092115ca..c0081995` on the Files-list paths (plus the 6 `handback/**` files). Line counts are `git diff --numstat` against first parent `092115ca`, excluding `pack-manifest.json` (generated, not counted) and the pack PNG (count 0). Caps are the guide's Size table. The trial was 205; the landed tree is 200. The limit is 400. `src/` is unchanged. `ground.ts`, `tools/art-bake/package.json` and the nine earlier pack PNGs are unchanged.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `tools/art-bake/body.ts` | M | 15 / 12 | 30 | yes. **27**, under cap |
| `tools/art-bake/recipes/folk.ts` | M | 6 / 6 | 12 (exact) | yes. **12**, on cap (byte-identical to the trial) |
| `tools/art-bake/quad.ts` | A | 34 / 0 | 45 | yes. **34**, under cap (the trial was 37) |
| `tools/art-bake/recipes/wolf.ts` | A | 8 / 0 | 14 | yes. **8**, under cap (the trial was 10) |
| `tools/art-bake/pack.ts` | M | 2 / 1 | 4 | yes. **3**, under cap |
| `tests/tools/art2b2-folk.test.ts` | M | 2 / 2 | 4 (exact) | yes. **4**, on cap (sha256 `8f10d21e…`, verbatim from the kit; the guide's 2 ruled lines only) |
| `tests/tools/art2b3-wolf.test.ts` | A | 112 / 0 | 112 (exact) | yes. **112**, on cap (sha256 `7754d5e1…`, verbatim from the kit) |
| `tools/art-bake/pack/wolf-32.png` | A | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack-manifest.json` | M | generated (+65 / −1) | not counted | yes. 2476 lines; generated, not counted (differs from the trial in `script.sha256` only) |
| **Total counted** | 7 counted files (plus the PNG and the manifest) | 179 / 21 | 221 (the caps' sum; limit 400) | **200** |

## (c) Key code and git commands

Product at `c0081995` versus first parent `092115ca` (ChatA's base):

```
git diff --stat 092115ca c0081995 -- . ':!handback/**' ':!docs/**'
git diff --numstat 092115ca c0081995 -- . ':!handback/**' ':!docs/**' ':!tools/art-bake/pack-manifest.json'
git diff 092115ca c0081995 -- <path>
```

`src/` is unchanged. `recipes/folk.ts`, both shipped tests and the new pack PNG at the code head, the tip and the merge are byte-identical to the trial tree `04205132`. The nine earlier pack PNGs equal the base. `body.ts`, `quad.ts`, `recipes/wolf.ts`, `pack.ts` and `pack-manifest.json` are not byte-identical to the trial. QA's attribution, summarised from `docs/qa/step-art2b3-r1-review.md`, is the drift ruling in (a): accepted after a behaviour check of both trees (305, 305 and 13 cases, 0 diffs); the pack PNGs byte-equal to the trial; tip bake prints 26 lines with the unchanged hash `7ae71cfa`; the manifest differs only in `script.sha256`.

- `tools/art-bake/body.ts` (edited, 201 lines, **27 / 30**; the same line count as the trial). Adds `export type Rig = { joints: (w) => Record<string, V3>; base: (u: Unit) => Garment[] }` and a required `Unit.rig`. `bone` is exported. `jointAt(j, name, row)` takes the row it reads for: a garment's missing joint throws `art-bake: garment "<name>" has no joint "<joint>"`, and a rig with no `head` throws `art-bake: unit "<name>" has no joint "head"` at the eye marks (ART2b2's text was `art-bake: no joint "<joint>"`; no earlier test or plant read it). `parts(g, view, j)` takes the joints that `unitView` read once through `u.rig.joints(u.w)`; the bare body is `u.rig.base(u)`. `BIPED: Rig = { joints, base: mannequin }`. `SK`, `SCALE`, `CELL`, `VIEWS` and the mannequin are unchanged, and the ART2b2 ramp throw stands. The humanoid sheets did not move.
- `tools/art-bake/quad.ts` (new, 34 lines, **34 / 45**; the trial was 37). `QK` (FORE_UP 6, FORE_LOW 5.6, HIND_UP 5.6, HIND_MID 4.6, HIND_LOW 3.6, FORE_W 3, HIND_W 3.4), `quadJoints(w)` (chest, head, snout, tail0, tail1, then per side the fore and hind legs and the ear, with every leg bone keeping its `QK` length through `bone()`), `quadBody(u)` (a bare fur body on the unit's `skin`; the head drawn twice, its back `nape` and `ears` under the trunk and a front-only `skull` and `muzzle`) and `QUAD: Rig = { joints: quadJoints, base: quadBody }`. Versus the trial: two comments dropped; the two `Object.assign` lines for the side joints are one; `tube` takes `t1 = 1`.
- `tools/art-bake/recipes/wolf.ts` (new, 8 lines, **8 / 14**; the trial was 10). `WOLF = { name: "wolf", from: "new (UX)", w: 1, skin: "stone:4", visor: false, noMirror: false, rig: QUAD, rows }` with four rows: `tail` (tube, `stone:4`, back), `tailtip` (ell, `wall:4`, back), `ruff` (ell at the chest, `wall:4`, outer, cast) and `nose` (ell at the snout, `stone:2`, held, front only). No colour literal and no `palette.json` in its text. `noMirror` is false because nothing on the Wolf is one-sided. Versus the trial: the comment and the blank line are dropped.
- `tools/art-bake/recipes/folk.ts` (edited, 59 lines, **12 / 12**, on cap; byte-identical to the trial). Imports `BIPED` and gives each of the five units `rig: BIPED` after `noMirror`. Nothing else changes.
- `tools/art-bake/pack.ts` (edited, 143 lines, **3 / 4**; the same line count as the trial). Imports `WOLF` and appends `.concat(unitOf(WOLF))` to the `FOLK.map(...)` list in the existing braced `for`. Versus the trial only the import order differs. The Wolf's unit row is ART2b2's: `pack/wolf-32.png` 108 × 48, `kind: "sprite"`, `recipe: "body"`, `from: "new (UX)"`, tile 36 × 48, grid 3 × 1, anchor (18, 46) px, clips `idle-down`, `idle-up`, `idle-right` at frames 0, 1, 2 and 150 ms, `noMirror: false`, and the shared shadow `[["e", 0, -0.3, 7, 2.4]]`. `from` and `shadow` stay on the manifest row.
- `tests/tools/art2b2-folk.test.ts` (edited, 112 lines, **4 / 4**, on cap): kit file, verbatim, sha256 `8f10d21e…`. The guide's 2 ruled lines only: `all.slice(4, 9)` for the five humanoid rows, and `images.length` 10 in the final pin.
- `tests/tools/art2b3-wolf.test.ts` (new, 112 lines, **112 / 112**, on cap): kit file, verbatim, sha256 `7754d5e1…`. Eight tests: the Wolf's idle sheet against the ref; the quadruped rig (bone lengths, paws on the ground, the sides mirror in x, the far legs 1 back or forward); palette rules (at most 16 colours, all from `stone` and `wall`, alpha 0 or 255, every edge pixel a ramp's darkest step); UX's look pins (a ruff wider than the head, a bushy tail behind the hind legs, mirrorable fronts, a side longer than tall); the 6 silhouettes read apart (black-fill sheet RGBA `22a49dce1251ad6111f2199474cbcc18b450bcd2825a7be96c5824ce1ccbabc5`; the Wolf differs from each humanoid by at least 200 px in every view); the pack appends the Wolf with the same unit row; bad Wolf data throws and names the row; and a slab `notch` of 0 is no notch (the ART2b2 review carry). The test does not read `ref/`.
- `tools/art-bake/pack/wolf-32.png` (new, binary, count 0, 617 bytes; same bytes as the trial). Written by `pack.ts` via `png.ts`. File sha256 `d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f`, RGBA sha `a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946`. The nine earlier pack PNGs are unchanged.
- `tools/art-bake/pack-manifest.json` (edited, 2476 lines, generated, not counted). Differs from the trial in `script.sha256` only (`d7d05382…` vs `1ba32dc5…`), which is the hash of `pack.ts`. Ten assets: the first nine are byte-equal to the base's, and the Wolf's asset is appended.
- `tools/art-bake/package.json` is unchanged (7 lines, blob `610c4b65…`).

Hand-back at the merge: `handback/step-art2b3-wolf/r1/HANDBACK.md` (152 lines, sha256 `d4da7d6c681889d144dddbe420c5001119d602600b24bbb0c565bb7586df16da`, blob `4124c507f305e9cef7c185ab25574f7b47db04b1`). It has Changed files, Green, Plants, Port check, Smoke, Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions, and Next step.

## (d) What went wrong, in order, and the fix

1. **Kit-push `88c12709` over-stripped the L190 B5 wrapper spaces.** QA's kit-review Note 1 (not a must-fix) compared the L190 source on guide `71160927…` to plants B5 and B6, and asked for the quotes to be fixed before the push. Parsed as CommonMark code spans, both quotes on that guide already equal the plant strings. B5 needs one wrapper space on each side, which CommonMark strips, because the plant ends in a backtick. B6 on that guide has two leading spaces and one trailing; CommonMark strips one from each end, leaving the plant. The kit-push `88c12709` (guide `b56bcb25…`) removed those spaces from both quotes. That was right for B6 (` && s.notch !== 0 &&`). It was wrong for B5: without the wrapper spaces the double-backtick span does not close, and the parsed text is not the plant. **Fix:** `092115cac4003a546f1e1b59b5bbe8818b1dc0e2` restored only the B5 wrapping spaces (one file, `docs: ART2b3 kit r1 guide L190 B5 quote (CommonMark), QA Note 1`), before ChatA started. The guide is then sha256 `cb16001c…` (blob `2847f8a9`, 254 lines) and differs from `b56bcb25` only by those B5 spaces. On that guide and the merge, L190 to L193 parsed as CommonMark equal the plant strings, and each appears exactly once in its file. The QA kit review still cites `71160927…` and was not edited.
2. **r1 tools drift, accepted.** ChatA did not land the trial text byte for byte in `tools/art-bake/body.ts`, `tools/art-bake/quad.ts`, `tools/art-bake/recipes/wolf.ts` or `tools/art-bake/pack.ts`, as listed in (c). `recipes/folk.ts`, both shipped tests and the new pack PNG match the trial. `pack-manifest.json` follows `pack.ts`'s sha. The landed count is 200 rather than the trial's 205, under the 400 limit. Each file is within its cap. QA's attribution, summarised from `docs/qa/step-art2b3-r1-review.md`, is the drift ruling in (a): 305, 305 and 13 cases with 0 diffs; the pack PNG byte-equal; tip bake prints 26 lines with the unchanged hash `7ae71cfa`. No product change was required. One builder round, no rework.
3. **Counted 200 versus trial 205, accepted.** The shortfall is in `quad.ts` (34 versus cap 45; the trial was 37) and `recipes/wolf.ts` (8 versus cap 14; the trial was 10). Neither was padded. It is under the limit.

## (e) Do it right first time

- A tools-tree mismatch versus the trial is not an automatic reject: QA judges each difference on behaviour, inside the caps, with pins and plants holding. For this step QA wrote the drift ruling summarised in (a), in `docs/qa/step-art2b3-r1-review.md`, including the equivalence checks (0 diffs); tip bake prints 26 lines with the unchanged hash `7ae71cfa`.
- Quote a plant anchor in the guide by parsing the guide's code spans, not by reading the source. A double-backtick span that must contain a backtick at its edge keeps one wrapping space on each side. A check that strips that space is wrong; one that parses the span as CommonMark is right. Compare each rendered span with the plant's string and count it once in the trial's file.
- The nine side joints in `quad.ts` are one `Object.assign` (the same shape as the biped's seven-joint write), where the trial had two. QA accepted it as one statement, under the 45 cap, not joined to fit one.
- A one-sided equivalence script reports false diffs: the EA's equivalence of the trial against the tip removes `rig` from one side only, and the trial's units already carry it. Strip `rig` on both sides, or compare views and sheets.
- The handback's Helpers section lists scratch plant and bake logs under `/tmp`. Those are not repo paths; noted only. One helper's suggestion to brace the kit test's `if (edge) assert.ok` at L56 was correctly not applied: that file is the kit (sha256 `7754d5e1…`).
- Carried from the base, not from this step: ART1a's plant P11 and F1's plant script already fail the same way. The back/side pair-check plant and the no-copied-rows plant wait, as the guide rules. The kit's expected `wolf-32.png` is not byte-identical to the committed pack PNG (the PNG encoding differs; the pixels are equal, which is what the guide requires).
- Held for the CEO's eye pass at the idle gate after ART2b3: the Wolf's size and colours (the front and back cells are about 12 × 26 px of the 36 × 48 cell; the side is 31 × 26), the floating side paws, and look in general; and the earlier ART2b2 and ART2b1 notes (the Knight's tabard at 1×; bloom beds end in hard rectangles; the stone curb and the rock's cast shadow are faint at 1×).
- Pixel notes that are not a look pass: 8 colours; alpha only 0 or 255; 3 distinct views; the Wolf differs from each humanoid by at least 350 px in every view (the shipped pin is 200).
- Open questions 1 to 3 in the guide stay open: (1) UX: keep the humanoids' shared shadow `["e", 0, -0.3, 7, 2.4]` for the Wolf (QA notes it is UX's fallback, not a close); (2) UX and the CEO: the Wolf's size and colours at the eye pass; (3) DSK: the Wolf's row says `recipe: "body"` like the humanoids, with the rig bake-side only, and a rig or species field would be a format revision via a CN request.
- The earlier ART1c2 carries and the ART1c1 carries remain open, as does the `linspace(a, b, 1)`, trailing-space and maker UI group the guide lists.

## QA non-blockers carried forward

QA's ART2b3 review (`docs/qa/step-art2b3-r1-review.md`) carries these notes, not must-fixes:

1. A helper's must-fix to brace the kit test's `if (edge) assert.ok` at L56 was correctly not applied (the file is the kit, sha256 `7754d5e1…`).
2. Guide open questions 1 to 3 stay open. The shared shadow is UX's fallback, not a close of question 1. The floating side paws and the look and size stay for the idle eye pass. Walks stay ART2b4.
3. Carried: ART1a's plant P11 and F1's plant script fail on the base. The back/side pair-check and no-copied-rows plants wait. The kit's expected Wolf PNG file bytes differ from the committed pack PNG; the pixels are equal.
4. The handback's Helpers section lists scratch `/tmp` plant and bake logs. Not repo paths; noted only.

The ART2b2 review carry (the slab `notch !== 0`) was pinned in this step and is closed here. The four ART1c2 carries and the five ART1c1 carries remain open, still present at this merge. Nits, not blocking; fix on the next touch of those files. See `docs/qa/step-art1c2-review.md` and `docs/qa/step-art1c1-review.md`, and `docs/rebuild/step-art1c2.md`.

## (f) Rebuild check

From a worktree at `c0081995` (or at `b1ae2d89`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1264 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 x2
python3 handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py         # 35/35
python3 handoff/steps/tests/step-art2b2-folk/plants-art2b2.py         # 70/70
python3 handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py     # 38/38
python3 handoff/steps/tests/step-art2-pack/plants-art2.py             # stops at A10 by design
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
cd handoff/steps/tests/step-art2b3-wolf && sha256sum -c SHA256SUMS    # 7/7
git diff --numstat 092115ca c0081995 -- . ':!handback/**' ':!docs/**' ':!tools/art-bake/pack-manifest.json'
# 179 + 21 = 200 counted (body.ts 27, folk.ts 12, quad.ts 34, wolf.ts 8, pack.ts 3, art2b2-folk.test.ts 4, art2b3-wolf.test.ts 112); the PNG counts 0; the manifest is excluded
node tools/art-bake/pack.ts
# ten lines (ground, oak-400, oak-417, house-red, knight, archer, cleric, villager, merchant, wolf); git status clean; committed PNGs and pack-manifest.json reproduced
node tools/art-bake/bake.ts /tmp/b 32 48
# twenty-six lines (crate ... farmer); manifest hash 7ae71cfa... (unchanged)
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped tests must also match their sha256s `7754d5e1e0a7685ba65e4baea0b276b61291f5c26da03911d49e1eebc9dbd433` and `8f10d21e7d3892dc0040288979ca0f143b5b99ab04fc46b0d2fdad9076b1d2df`.

**Closed here:** a rig hook in the body + garment recipe (`Rig`, a required `Unit.rig`, `BIPED`, row-naming joint throws), a quadruped rig, and the Wolf's idle (front, back, side) in the pack with 1-frame clips `idle-down`, `idle-up` and `idle-right` at 150 ms, one new pack PNG, a regenerated `pack-manifest.json`, the ART2b2 test's 2 ruled lines, the new shipped test, and the ART2b2 slab-notch carry. The bake CLI, RECIPES and the bake manifest hash are unchanged. The earlier art-step carries stay open.

**To the idle gate and ART2b4:** the CEO's eye pass on the 6 idles and the 6-unit silhouette sheet via CoS (the look notes in (e) and the three open questions go with that pass), then ART2b4 (the walks and left cells). Product at `c0081995`; current main `b1ae2d89` is that merge plus the r1 QA review doc. F3 still copies the pack into the demo project and fixtures; the editor brush that writes masks stays in F3b.

## Blob check

Each file must have exactly this git blob id at `c0081995`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 |
| `tools/art-bake/quad.ts` | `edb651e3321f2b969f99c9e684d08560392f0175` | 34 |
| `tools/art-bake/recipes/wolf.ts` | `629406dfecc935064a1c0d1125e7b9fcfb56aff7` | 8 |
| `tools/art-bake/recipes/folk.ts` | `cf3a298eaa24a66a0099bcffc08a45cfca8bf8f4` | 59 |
| `tools/art-bake/pack.ts` | `b1ed2ea8bca13be146e45e471f0df25e3a43216f` | 143 |
| `tests/tools/art2b2-folk.test.ts` | `5fed9a91bcca59b7794189459dc2edb27a384fd1` | 112 |
| `tests/tools/art2b3-wolf.test.ts` | `f75fdd904ea2233ae72fd47a4135222b6dec88be` | 112 |
| `tools/art-bake/pack-manifest.json` | `953c9a4680c230c2c35d9cd8f7bcda5be3f62a8a` | 2476 |
| `tools/art-bake/package.json` | `610c4b65dd687adf170eb56d9da561a1332f3737` | 7 (unchanged) |
| `tools/art-bake/pack/wolf-32.png` | `9abcaf13448c050d39090719494b7417981bcfc1` | binary |

## Appendix: full code as merged (step ART2b3, PR #132)

### `tools/art-bake/body.ts` (edited)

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
export type Rig = { readonly joints: (w: number) => Readonly<Record<string, V3>>; readonly base: (u: Unit) => Garment[] };
export type Unit = { readonly name: string; readonly from: string; readonly w: number; readonly skin: string; readonly visor: boolean; readonly noMirror: boolean; readonly rig: Rig; readonly rows: readonly Garment[] };
export const SK = { THIGH: 6.9, SHIN: 6.9, UPPER: 6.8, FORE: 6.6, HIP_W: 4.4, SH_W: 10.2, ANKLE_Y: 3.2 } as const;
export const SCALE = 0.8;
export const CELL = { w: 36, h: 48, foot: [18, 46] } as const;
export const VIEWS: readonly View[] = ["front", "back", "side"];
const ORDER = { back: 0, body: 1, under: 2, outer: 3, hat: 4, held: 5 } as const;
type Part = { readonly group: string; readonly mat: string; readonly hi: number; readonly key: number; readonly cast: boolean; readonly hit: (x: number, y: number) => boolean };
const or = (v: number | undefined, d: number): number => (v === undefined ? d : v);
export const bone = (a: V3, dx: number, dz: number, len: number): V3 => [at(a, 0) + dx, at(a, 1) - Math.sqrt(len * len - dx * dx - dz * dz), at(a, 2) + dz];
function jointAt(j: Readonly<Record<string, V3>>, name: string, row: string): V3 {
  const v = j[name];
  if (v === undefined) {
    throw new Error(`art-bake: ${row} has no joint "${name}"`);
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
function parts(g: Garment, view: View, j: Readonly<Record<string, V3>>): Part[] {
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
  const row = `garment "${g.name}"`;
  for (const side of sides) {
    const key = base + (view === "side" && side === "L" ? -10 : 0) + (anchor.startsWith("sh") || anchor.startsWith("elbow") || anchor.startsWith("hand") ? 2.5 : 0);
    if (s.k === "tube") {
      const a = lerp(jointAt(j, s.a.replace("*", side), row), jointAt(j, s.b.replace("*", side), row), or(s.t0, 0));
      const b = lerp(jointAt(j, s.a.replace("*", side), row), jointAt(j, s.b.replace("*", side), row), or(s.t1, 1));
      push(out, g, side, key, mat, hi, (x, y) => capsule(sx(a, view), at(a, 1), sx(b, view), at(b, 1), s.ra, s.rb, x, y));
      continue;
    }
    const c = jointAt(j, s.at.replace("*", side), row);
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
export const BIPED: Rig = { joints, base: mannequin };
export function unitView(u: Unit, view: View): Sprite {
  const j = u.rig.joints(u.w);
  const rows = [...u.rig.base(u), ...u.rows].filter((g) => g.face !== "front" || view !== "back");
  const listed = rows.flatMap((g) => parts(g, view, j));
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
    const hd = jointAt(j, "head", `unit "${u.name}"`);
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

### `tools/art-bake/quad.ts` (new)

```
import { bone, type Garment, type Layer, type Rig, type Unit, type V3 } from "./body.ts";
export const QK = { FORE_UP: 6, FORE_LOW: 5.6, HIND_UP: 5.6, HIND_MID: 4.6, HIND_LOW: 3.6, FORE_W: 3, HIND_W: 3.4 } as const;
export function quadJoints(w: number): Readonly<Record<string, V3>> {
  const j: Record<string, V3> = { chest: [0, 14.2, 5], head: [0, 24, 10.6], snout: [0, 18.8, 16.2], tail0: [0, 15.6, -10.6], tail1: [0, 7.6, -15.8] };
  for (const side of ["L", "R"] as const) {
    const d = side === "L" ? -1 : 1;
    const fhip: V3 = [d * QK.FORE_W * w, 13, 7 - d];
    const fknee = bone(fhip, 0, -0.4, QK.FORE_UP);
    const hhip: V3 = [d * QK.HIND_W * w, 14, -7.5 + d];
    const hknee = bone(hhip, 0, 1.8, QK.HIND_UP);
    const hhock = bone(hknee, 0, -2.8, QK.HIND_MID);
    Object.assign(j, { [`fhip${side}`]: fhip, [`fknee${side}`]: fknee, [`fpaw${side}`]: bone(fknee, 0, 0.5, QK.FORE_LOW), [`hhip${side}`]: hhip, [`hknee${side}`]: hknee, [`hhock${side}`]: hhock, [`hpaw${side}`]: bone(hhock, 0, 0.6, QK.HIND_LOW), [`ear${side}`]: [d * 2.4, 25.8, 9.6], [`eartip${side}`]: [d * 3.2, 29.4, 9.2] });
  }
  return j;
}
const tube = (name: string, layer: Layer, ramp: string, a: string, b: string, ra: number, rb: number, t0 = 0, t1 = 1): Garment => ({ name, layer, ramp, shape: { k: "tube", a, b, ra, rb, t0, t1 } });
export function quadBody(u: Unit): Garment[] {
  const f = u.skin;
  const w = u.w;
  return [
    tube("haunch", "body", f, "hhip*", "hknee*", 2.6 * w, 1.8),
    tube("hshin", "body", f, "hknee*", "hhock*", 1.5, 1.2),
    tube("hfoot", "body", f, "hhock*", "hpaw*", 1.2, 1.3),
    tube("fleg", "body", f, "fhip*", "fknee*", 2 * w, 1.4),
    tube("fshin", "body", f, "fknee*", "fpaw*", 1.4, 1.3),
    { name: "trunk", layer: "body", ramp: f, shape: { k: "line", a: [0, 14.6, 5], b: [0, 14.4, -6.6], r: 4.4 * w } },
    { name: "neck", layer: "body", ramp: f, shape: { k: "line", a: [0, 16, 6.4], b: [0, 21, 9.6], r: 2.8 * w } },
    { name: "nape", layer: "back", ramp: f, shape: { k: "ell", at: "head", dx: 0, dy: -2.2, rx: 4.6, ry: 4, rz: 4 } },
    tube("ears", "back", f, "ear*", "eartip*", 1.5, 0.3),
    { name: "skull", layer: "hat", ramp: f, face: "front", shape: { k: "ell", at: "head", dx: 0, dy: -2.2, rx: 4.6, ry: 4, rz: 4 } },
    { ...tube("muzzle", "outer", f, "head", "snout", 1.8, 1.2, 0.45), face: "front" },
  ];
}
export const QUAD: Rig = { joints: quadJoints, base: quadBody };
```

### `tools/art-bake/recipes/wolf.ts` (new)

```
import { type Unit } from "../body.ts";
import { QUAD } from "../quad.ts";
export const WOLF: Unit = { name: "wolf", from: "new (UX)", w: 1, skin: "stone:4", visor: false, noMirror: false, rig: QUAD, rows: [
  { name: "tail", layer: "back", ramp: "stone:4", face: "back", shape: { k: "tube", a: "tail0", b: "tail1", ra: 1.6, rb: 2.8 } },
  { name: "tailtip", layer: "back", ramp: "wall:4", face: "back", shape: { k: "ell", at: "tail1", dx: 0, dy: -0.6, rx: 2.6, ry: 2.4 } },
  { name: "ruff", layer: "outer", ramp: "wall:4", cast: true, shape: { k: "ell", at: "chest", dx: 0, dy: 3, rx: 6.6, ry: 6.2, rz: 3.8, dz: 2.4 } },
  { name: "nose", layer: "held", ramp: "stone:2", face: "front", shape: { k: "ell", at: "snout", dx: 0, dy: -0.4, rx: 1, ry: 0.9, dz: 0.6 } },
]};
```

### `tools/art-bake/recipes/folk.ts` (edited)

```
import { BIPED, SK, type Garment, type Layer, type Unit } from "../body.ts";

const tube = (name: string, layer: Layer, ramp: string, a: string, b: string, ra: number, rb: number, t0 = 0, t1 = 1): Garment => ({ name, layer, ramp, shape: { k: "tube", a, b, ra, rb, t0, t1 } });
const legs = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("thighs", layer, ramp, "hip*", "knee*", 3.2 + pad, 2.6 + pad), tube("shins", layer, ramp, "knee*", "ankle*", 2.6 + pad, 2 + pad, 0, t1)];
const sleeves = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("uppers", layer, ramp, "sh*", "elbow*", 2.4 + pad, 2.1 + pad), tube("fores", layer, ramp, "elbow*", "hand*", 2.1 + pad, 1.8 + pad, 0, t1)];
const boots = (ramp: string): Garment => tube("boots", "under", ramp, "ankle*", "toe*", 2, 1.8);
const shirt = (name: string, ramp: string, layer: Layer, w: number, hem: number, wide: number): Garment => ({ name, layer, ramp, shape: { k: "slab", lv: [[35.8, SK.SH_W * w - 3.8, 3.6], [33.6, SK.SH_W * w - 1.2, 4.6], [26, 6.4 * w, 4.8], [hem, wide, 4.8]] } });
const hair = (ramp: string): Garment[] => [
  { name: "hair", layer: "hat", ramp, cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 5.6, ry: 3.6, rz: 5.4, dz: -0.8 } },
  { name: "hairback", layer: "hat", ramp, face: "back", shape: { k: "ell", at: "head", dx: 0, dy: 0.2, rx: 5.6, ry: 5.6, rz: 4.4, dz: -1.6 } },
];
export const KNIGHT: Unit = { name: "knight", from: "knight5 (ART1d3)", w: 1, skin: "skin:4", visor: true, noMirror: true, rig: BIPED, rows: [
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
export const ARCHER: Unit = { name: "archer", from: "new (UX)", w: 0.9, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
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
export const CLERIC: Unit = { name: "cleric", from: "new (UX)", w: 0.88, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  boots("leather:3"),
  { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[35.8, 5.8, 3.8], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
  tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),
  { name: "collar", layer: "outer", ramp: "wall:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: -8.4, rx: 4.6, ry: 2.2, rz: 4 } },
  ...hair("hair:3"),
]};
export const VILLAGER: Unit = { name: "villager", from: "boy (ART1d3)", w: 0.82, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
  ...legs("pants:3", "under", -0.2, 0.55),
  tube("cuffs", "under", "pants:3", "knee*", "ankle*", 2.6, 2.5, 0.45, 0.58),
  boots("hair:3"),
  shirt("shirt", "shirt_green:4", "under", 0.82, 15, 6.2),
  tube("sleeves", "under", "shirt_green:4", "sh*", "elbow*", 2.5, 2.2, 0, 0.55),
  ...hair("hair:3"),
]};
export const MERCHANT: Unit = { name: "merchant", from: "farmer (ART1d3)", w: 0.95, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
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
import { WOLF } from "./recipes/wolf.ts";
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
  for (const unit of FOLK.map((one) => unitOf(one)).concat(unitOf(WOLF))) {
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

### `tests/tools/art2b2-folk.test.ts` (edited)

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
  const units = all.slice(4, 9) as UnitRow[];
  assert.deepEqual(units.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256, r.noMirror, r.from]), FOLK.map((u) => [`pack/${u.name}-32.png`, u.name, "body", 108, 48, PINS[u.name], u.noMirror, u.from]));
  for (const r of units) {
    assert.deepEqual([r.kind, r.tile, r.grid, r.anchor, r.shadow], ["sprite", { w: 36, h: 48 }, { columns: 3, rows: 1 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
    assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }]);
  }
  assert.deepEqual([images.length, FOLK.map((u) => u.from)], [10, ["knight5 (ART1d3)", "new (UX)", "new (UX)", "boy (ART1d3)", "farmer (ART1d3)"]]);
});

test("non-pond edge tiles have one frame (ART2b1 kit review carry)", () => {
  for (const kind of ["path", "stone", "rock"] as const) assert.throws(() => edgeTile(kind, 255, 32, 1), new RegExp(`^Error: art-bake: ${kind} edges have one frame, not frame 1$`));
  assert.doesNotThrow(() => edgeTile("pond", 255, 32, 1));
});
```

### `tests/tools/art2b3-wolf.test.ts` (new)

```
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, unitSheet, unitView, VIEWS, type Unit, type V3 } from "../../tools/art-bake/body.ts";
import { buildPack, type UnitRow } from "../../tools/art-bake/pack.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { QK, quadJoints } from "../../tools/art-bake/quad.ts";
import { FOLK, MERCHANT } from "../../tools/art-bake/recipes/folk.ts";
import { WOLF } from "../../tools/art-bake/recipes/wolf.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art2b3.py: the Wolf's idle sheet (front, back, side cells) and the 6 sheets as one black-fill silhouette sheet.
const PIN = "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946";
const SILHOUETTES6 = "22a49dce1251ad6111f2199474cbcc18b450bcd2825a7be96c5824ce1ccbabc5";
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const mask = (u: Unit, view: (typeof VIEWS)[number]): boolean[] => Array.from(colourise(unitView(u, view)).filter((_v, i) => i % 4 === 3), (a) => a > 0);
const count = (m: readonly boolean[], x0: number, x1: number, y0: number, y1: number): number => m.filter((b, i) => b && i % CELL.w >= x0 && i % CELL.w < x1 && Math.floor(i / CELL.w) >= y0 && Math.floor(i / CELL.w) < y1).length;
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const ramp = (name: string): Set<string> => new Set(Object.entries(PALETTE.ramps).filter(([n]) => n === name).flatMap(([, r]) => r.map((h) => h.toLowerCase())));

test("the Wolf's idle sheet matches the ref: front, back and side cells of 36 x 48 with the foot at (18, 46), on its own quadruped rig", () => {
  const sheet = unitSheet(WOLF);
  assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PIN]);
  assert.deepEqual([WOLF.name, WOLF.from, WOLF.w, WOLF.skin, WOLF.visor, WOLF.noMirror], ["wolf", "new (UX)", 1, "stone:4", false, false]);
  assert.equal(FOLK.some((u) => u.rig === WOLF.rig), false, "the humanoids keep the biped rig");
});

test("the quadruped rig: every leg bone keeps its length, the paws stand on the ground, the sides mirror in x, the far legs stand 1 back or forward", () => {
  const len = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (const w of [1, 0.9]) {
    const j = quadJoints(w);
    const p = (n: string): V3 => j[n] as V3;
    for (const s of ["L", "R"]) {
      const got = [len(p(`fhip${s}`), p(`fknee${s}`)), len(p(`fknee${s}`), p(`fpaw${s}`)), len(p(`hhip${s}`), p(`hknee${s}`)), len(p(`hknee${s}`), p(`hhock${s}`)), len(p(`hhock${s}`), p(`hpaw${s}`))];
      assert.deepEqual(got.map((v) => Math.round(v * 1e9) / 1e9), [QK.FORE_UP, QK.FORE_LOW, QK.HIND_UP, QK.HIND_MID, QK.HIND_LOW], `${w} ${s}`);
      assert.ok([p(`fpaw${s}`)[1], p(`hpaw${s}`)[1]].every((y) => y > 1.2 && y < 1.6), `${w} ${s} paws`);
      assert.deepEqual([Math.abs(p(`fhip${s}`)[0]), Math.abs(p(`hhip${s}`)[0])], [QK.FORE_W * w, QK.HIND_W * w]);
    }
    assert.deepEqual([p("fhipL")[2] - p("fhipR")[2], p("hhipL")[2] - p("hhipR")[2], p("fhipL")[1], p("hhipL")[1]], [2, -2, p("fhipR")[1], p("hhipR")[1]]);
  }
});

test("palette rules for the Wolf: at most 16 colours, all from stone and wall, alpha only 0 or 255, every edge pixel a ramp's darkest step", () => {
  const sheet = unitSheet(WOLF);
  const used = new Set<string>();
  const allowed = new Set([...ramp("stone"), ...ramp("wall")]);
  const darkest = new Set([ramp("stone"), ramp("wall")].map((r) => [...r][0]));
  for (let i = 0; i < sheet.w * sheet.h; i++) {
    const a = sheet.rgba[i * 4 + 3];
    assert.ok(a === 0 || a === 255, `alpha ${i}`);
    if (a === 0) continue;
    used.add(hex(sheet.rgba, i));
    const x = i % sheet.w;
    const edge = [i - 1, i + 1, i - sheet.w, i + sheet.w].some((n) => n < 0 || n >= sheet.w * sheet.h || sheet.rgba[n * 4 + 3] === 0 || Math.abs((n % sheet.w) - x) > 1 || (x % CELL.w === 0 && n === i - 1) || (x % CELL.w === CELL.w - 1 && n === i + 1));
    if (edge) assert.ok(darkest.has(hex(sheet.rgba, i)), `edge px ${i}`);
  }
  assert.ok(used.size <= 16 && [...used].every((h) => allowed.has(h)), `${used.size} colours`);
});

test("UX's Wolf reads in its cells: a ruff wider than the head, a bushy tail behind the hind legs, mirrorable fronts, a side longer than tall", () => {
  const [front, back, side] = [mask(WOLF, "front"), mask(WOLF, "back"), mask(WOLF, "side")];
  const widest = (m: readonly boolean[], y0: number, y1: number): number => Math.max(...Array.from({ length: y1 - y0 }, (_v, k) => count(m, 0, CELL.w, y0 + k, y0 + k + 1)));
  assert.ok(widest(front, 31, 37) >= widest(front, 24, 28) + 4, "the ruff is wider than the head");
  const sheet = unitSheet(WOLF).rgba;
  const cream = Array.from({ length: CELL.h }, (_v, y) => Array.from({ length: CELL.w }, (_w, x) => ramp("wall").has(hex(sheet, y * 108 + x)))).flat();
  assert.ok(cream.filter((b, i) => b && Math.floor(i / CELL.w) >= 29 && Math.floor(i / CELL.w) < 38).length >= 40, "a cream ruff under the head");
  assert.ok(count(side, 0, 9, 34, 43) >= 40 && count(side, 0, 9, 39, 43) > count(side, 0, 9, 34, 38), "a bushy tail, widest at its tip");
  for (const m of [front, back]) assert.ok(m.every((b, i) => b === m[Math.floor(i / CELL.w) * CELL.w + CELL.w - 1 - (i % CELL.w)]), "symmetric");
  const cols = Array.from({ length: CELL.w }, (_v, x) => count(side, x, x + 1, 0, CELL.h)).filter((n) => n > 0).length;
  const rowsUsed = Array.from({ length: CELL.h }, (_v, y) => count(side, 0, CELL.w, y, y + 1)).filter((n) => n > 0).length;
  assert.ok(cols >= rowsUsed + 4, `side ${cols} x ${rowsUsed}`);
});

test("the 6 silhouettes read apart: the black-fill sheet matches the ref and the Wolf differs from each humanoid by at least 200 px in every view", () => {
  const units = [...FOLK, WOLF];
  const black = new Uint8Array(108 * 48 * 4 * 6);
  units.forEach((u, n) => unitSheet(u).rgba.forEach((value, i) => {
    black[n * 108 * 48 * 4 + i] = i % 4 === 3 && value > 0 ? 255 : 0;
  }));
  assert.equal(sha(black), SILHOUETTES6);
  for (const v of VIEWS) {
    const w = mask(WOLF, v);
    for (const u of FOLK) assert.ok(mask(u, v).filter((b, i) => b !== w[i]).length >= 200, `${u.name} ${v}`);
  }
});

test("the pack appends the Wolf after the 5 humanoids with the same unit row: one file, 3 cells, the foot anchor, the format facings, mirrorable", () => {
  const { images, rows } = buildPack();
  assert.deepEqual([images.length, rows.slice(4, 9).map((r) => r.file)], [10, FOLK.map((u) => `pack/${u.name}-32.png`)]);
  const r = at(rows, 9) as UnitRow;
  assert.deepEqual(Object.keys(r), ["file", "kind", "recipe", "name", "from", "w", "h", "rgbaSha256", "tile", "grid", "anchor", "clips", "noMirror", "shadow"]);
  assert.deepEqual([r.file, r.kind, r.recipe, r.name, r.from, r.w, r.h, r.rgbaSha256, r.noMirror], ["pack/wolf-32.png", "sprite", "body", "wolf", "new (UX)", 108, 48, PIN, false]);
  assert.deepEqual([r.tile, r.grid, r.anchor, r.shadow], [{ w: 36, h: 48 }, { columns: 3, rows: 1 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
  assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }]);
});

test("bad Wolf data throws and names the row: an unknown joint, a rig with no head, a bad ramp", () => {
  const row = { name: "x", layer: "outer", ramp: "stone:4", shape: { k: "ell", at: "nope", dx: 0, dy: 0, rx: 1, ry: 1 } } as const;
  assert.throws(() => unitView({ ...WOLF, rows: [row] }, "side"), /^Error: art-bake: garment "x" has no joint "nope"$/);
  assert.throws(() => unitView({ ...WOLF, rows: [{ ...row, shape: { k: "tube", a: "tail0", b: "tail9", ra: 1, rb: 1 } }] }, "front"), /^Error: art-bake: garment "x" has no joint "tail9"$/);
  const noHead = (w: number): Readonly<Record<string, V3>> => Object.fromEntries(Object.entries(quadJoints(w)).filter(([k]) => k !== "head"));
  assert.throws(() => unitView({ ...WOLF, rig: { ...WOLF.rig, joints: noHead }, rows: [] }, "back"), /^Error: art-bake: garment "nape" has no joint "head"$/);
  assert.throws(() => unitView({ ...WOLF, rig: { joints: noHead, base: () => [] }, rows: [] }, "front"), /^Error: art-bake: unit "wolf" has no joint "head"$/);
  assert.throws(() => unitView({ ...WOLF, skin: "stone:9" }, "front"), /^Error: art-bake: garment "haunch" has ramp "stone:9"$/);
});

test("a slab notch of 0 is no notch, even on a slab with a front gap (QA ART2b2 carry)", () => {
  const coat = (notch: number): Unit => ({ ...MERCHANT, rows: MERCHANT.rows.map((g) => (g.name === "coat" && g.shape.k === "slab" ? { ...g, shape: { ...g.shape, notch } } : g)) });
  assert.deepEqual(unitView(coat(0), "front").step, unitView(MERCHANT, "front").step);
  assert.notDeepEqual(unitView(coat(1), "front").step, unitView(MERCHANT, "front").step);
});
```

### `tools/art-bake/pack-manifest.json` (edited, generated)

2476 lines, git blob `953c9a4680c230c2c35d9cd8f7bcda5be3f62a8a` at `c0081995`; regenerate with `node tools/art-bake/pack.ts`.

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

### Pack PNG

- `tools/art-bake/pack/wolf-32.png` (new, binary): git blob `9abcaf13448c050d39090719494b7417981bcfc1`, sha256 `d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f`; RGBA sha `a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946`.
- The nine earlier pack PNGs (`ground-32`, `oak-400-32`, `oak-417-32`, `house-red-32`, `knight-32`, `archer-32`, `cleric-32`, `villager-32`, `merchant-32`) are unchanged; their git blobs are in the ART2b2 record.
