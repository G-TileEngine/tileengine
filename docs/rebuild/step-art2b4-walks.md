# step-art2b4-walks: the six units' walks, 4 directions × 4 frames × 150 ms, on the current mannequin and the robe-family stills as they are: legs only under the still robe, the Wolf's trot, and an authored left (plan L80 and L159, ART2b4; bake-side only; not casting, not F3a)

The rebuild record for the ART2b4 walks step (`step-art2b4-walks`). This is plan row ART2b4 (L80: "walks (4 directions × 4 frames × 150 ms; may split by unit)"; L159: "ART2b4 the walks") for all six units at once: the Knight, Archer, Cleric, Villager, Merchant and Wolf. The plan's "may split by unit" was not needed (the trial and the landed tree are 282 counted lines). The CEO's 05:11 London note (4 Dec, via Chief Of Staff), cleaned as the guide has it: the human models have a long way to go but are enough to test orb and tome casting and the walk animation; proceed; after step RE, a week of fine-tuning the human models. That note is the go to test the walk animation. It is **not** a look pass, **not** a human body-style lock (the human body style is **not locked**), and it does **not** start orb or tome casting. This step is **not F3a**, **not F5** and **not casting**; F3b still waits; and it is **not a plan row**: the maker overhaul plan was not updated. The CEO's ~21:23 London note (3 Dec, via Chief Of Staff) that floating books and orbs may later be where abilities come from is not folded in. Counted **282** lines (the trial was 282; the limit is 400; `pack-manifest.json` is generated and is not counted; the 6 unit PNGs count 0).

This step adds one file, `tools/art-bake/walk.ts` (103 lines), and changes `tools/art-bake/pack.ts`'s `unitOf` and imports (+8 −4). `walk.ts` wraps each unit's `rig.joints` (`pose`) and draws with the exported `unitView` and `colourise`; it adds no hook to `body.ts`. The humanoids move only `hipL/R`, `kneeL/R`, `ankleL/R` and `toeL/R` (two-bone IK on `SK.THIGH` and `SK.SHIN`, the hip dropping `DROP` 0.6, the far leg set back `FAR` 1.0); `head`, `sh*`, `elbow*` and `hand*` are the rest's, so no arm, sleeve, orb, book, hat or hood moves, and at 1x only the boots step below the still robe (rows 0–40 of every humanoid walk cell equal its idle cell). The Wolf trots on its quad rig (`SWING` 0.2 rad, `FLEX` 0.8 rad; front-left with hind-right, front-right with hind-left; trunk, neck, head, ears, tail, ruff and nose do not move; the lowest opaque row stays 46). The left is **authored**, not an engine flip: `leftView` turns the posed joints about y, `(x, y, z) → (−x, y, −z)`, and draws the side view, lit on its own; the left's opaque mask is exactly the right's mirrored, and no unit's `noMirror` changes. Each unit's PNG becomes 4 columns × 5 rows of 36 × 48 cells (144 × 240): cells 0–2 are the base's idle front, back and side (byte-identical to `unitSheet`'s), cell 3 is the rest pose seen from the left, cells 4–19 are walk frames 0–3 for down, up, right and left. The row's clips are `idle-down` [0], `idle-up` [1], `idle-right` [2], `idle-left` [3], then `walk-down` [4–7], `walk-up` [8–11], `walk-right` [12–15], `walk-left` [16–19], each frame at the new `WALK_MS` 150 next to `IDLE_MS`. `pack.ts` reprints the 6 unit PNGs and those 6 assets' `w`, `h`, `rgbaSha256`, `pngSha256`, `bytes`, `grid` and clips in the regenerated `pack-manifest.json`. The house, the ground and both oaks are byte-identical. **The bake does not move:** the default `[32]` bake (13 lines) is manifest hash `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` and `[32, 48]` (26 lines) is `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01`, both equal to the parent's; the units are pack, not bake, and both hashes are named here because every A3a must name both. Three existing tests change by ruling (the unit rows' w, h, hash, grid and clips, and a title each) and one new shipped test pins the walks. Bake-side only: nothing in `src/**`. `body.ts`, `recipes/folk.ts`, `recipes/wolf.ts`, `quad.ts`, BIPED `w`, the tube radii, `SK`, the knight5/skeleton5 `from` strings, the bake CLI, `ground.ts`, `oak.ts`, RECIPES and `palette.json` are unchanged.

Guide: `docs/maker/steps/step-art2b4-walks.md` r1 (sha256 `4e6537fcff1ee5225ca6cc37d72c5564e77feb2eb28e486c67d800032498e9d5`, 353 lines, blob `1fcde13b74b9463a2ab0fdf4583d2ea8bd26b84c`), on the kit-push `6376f456` and unchanged on the branch, at the merge and on main `479d344c`. It is byte-identical to the locked kit's guide.

Kit: `handoff/steps/tests/step-art2b4-walks/` (14 files: 13 content files plus `SHA256SUMS`; `SHA256SUMS` sha256 `8b6ec3446bfc411a54e98bbc91e106e1a895dfa6c1d9eaa216e33b05f6ef4477`, 13 lines, blob `27ae1a1c80ec0eabc783b69f39f63b7c5a13ca62`; the four shipped tests, `plants-art2b4-walks.py`, and `ref/` with its expected output and the six expected unit PNGs). The kit directory on the merge is byte-identical to the locked kit, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `6376f456bf9fb55a436b6a786fcc61945fce5dcf` (4 Dec 11:40:30, tree `106c018bf10201f729d42e83ded924267e85230e`), the kit-push `docs: ART2b4 walks step kit r1 (QA OK TO SEND)`: the r1 guide and the kit, docs and handoff only (15 paths, +1301), on `ca3dc8d7fd8eaa71a2500773d36f04f931affc1f` (4 Dec 03:47:39, tree `ee4fe8083b5db2a57aa697bf7287a4f787dc4dbd`; the robe-family merge `85c6d290` plus its docs-only QA r1 review `04c6e3f4`, rebuild record and README row 55). QA's kit review is not on the kit-push (see Kit reviews). Product (`src/`, `tests/`, `tools/`, `package.json`, `package-lock.json`) is identical on `ca3dc8d7` and `6376f456`; `src/` is tree `d916a1d61834b154e16ea9f7a0d161702be33462` (equal on `ca3dc8d7`, `6376f456`, the code head, the tip, the merge and main `479d344c`). The guide names `ca3dc8d7` as its base and says to branch from the kit-push, which is code-equal to it |
| Trial | EA trialled the step on `ca3dc8d7`. Trial commit `73716476b40734a3ab472b15fe7ddfcb9f3919ca` (never pushed; it does not resolve on origin), tree `ec884016c58dc80d0778aab2a7e99b411df2347f`, recoverable by `git am --committer-date-is-author-date` of `art2b4-walks-trial.patch` (sha256 `44b5d333b4ba29b470247d7acc44adab54255d55e95b1ee738cc4c45fdb11221`) on `ca3dc8d7`. That `git am` gives tree `ec884016` with commit `bf1643fad1c654bccec09887bbedee954d554738` (parent `ca3dc8d7`), not `73716476`, because the committer date differs; the tree is what matches (Chief Of Staff's and QA's runs agree). The numstat file `numstat-art2b4-walks.tsv` has sha256 `9d3518e33b7560a8b6beaf462e19415ea25a559a4fe17a45d3007e7a260e0cb8`. Counted 282 (+268 −14) of 400, green 1287, plants 30/30 and every earlier live set, base-against-trial equivalence 81 cases, 0 diffs (the EA's runs). Product at `6376f456` equals `ca3dc8d7`, so the trial files apply on ChatA's base unchanged |
| Paste | The EA paste for the lock (sha256 `d241d16457cb45c182af04ad11fc1c8c6068f556c2029b23a4228a985caafc06`, 11 lines, citing guide `4e6537fc…`; its first line is the token placeholder only; not pushed) |
| Guide | `docs/maker/steps/step-art2b4-walks.md` r1, sha256 `4e6537fcff1ee5225ca6cc37d72c5564e77feb2eb28e486c67d800032498e9d5`, 353 lines, blob `1fcde13b74b9463a2ab0fdf4583d2ea8bd26b84c`, byte-identical to the locked kit's guide. Unchanged from the kit-push to the merge and on main `479d344c` |
| Kit | `handoff/steps/tests/step-art2b4-walks/`, 14 files, `SHA256SUMS` sha256 `8b6ec3446bfc411a54e98bbc91e106e1a895dfa6c1d9eaa216e33b05f6ef4477`, 13/13, on the kit-push (byte-identical to the lock; not re-pushed; unchanged at the merge). `plants-art2b4-walks.py` sha256 `08fe9da0b4b39bc923f1220c7a1f857f45b151e109e198d12aa90efd396ae934`, 60 lines, blob `a57107afb9bf6d683d7c13e25e0905f26527c42f`, 30 plants (W13 retired before hand-off; not in the script) |
| Kit reviews | QA's kit review `docs/qa/step-art2b4-walks-kit-r1-review.md` (sha256 `5b786dbfe52d8426676fc2063eaff043a4f7c748c461272568e134073247ef3a`, 50 lines), **OK TO SEND**, no must-fixes. It is **not in this repo**: it is not on the kit-push, not in PR #136 and not on main `479d344c`. It is cited here by sha256 only |
| Branch r1 | `step/step-art2b4-walks-r1-chatA` from `6376f456`. Code head `502c773f8db041b41ebf18622590c04aa712e876` (4 Dec 19:15:41, tree `f3ec645320450809cbd8f2e7c5da9eb2755ca62f`, subject `feat(art-bake): step ART2b4 walks`), tip `a132d7b5d70f196f3028e3019c1fc95fb5b930e8` (20:09:13, tree `8c7ba92549ce7fd8994c9d4d8441427f33fc2062`, subject `docs(handback): step ART2b4 walks r1`, hand-back only: 6 files under `handback/step-art2b4-walks/r1/`). Two commits only, G-TileEngine noreply on both. Counted **282** lines (trial 282, limit 400). Several builder chats ran on this guide. The branch was pushed once, by an earlier chat; the later chats found it already on origin (one reported its own push rejected as a non-fast-forward) and none force-pushed. Every chat that reported quoted the same remote tip, code head and code tree, and the later chat that built it independently reported the same code tree for `walk.ts`, `pack.ts`, the six unit sheets and the ruled tests. Chief Of Staff's read-only verify found it the only `*art2b4*` branch on origin, and no PR existed for it before Chief Of Staff opened PR **#136**. **One drift from the trial, on one line:** `pack.ts` has the `./walk.ts` import right after the `body.ts` import (as the guide's Interfaces diff draws it) where the trial had it after the `sprite.ts` import; the manifest's `script.sha256` follows (see the A3a table and (d) 2). Everything else under `src/`, `tests/` and `tools/` is byte-identical to the trial tree `ec884016` |
| QA r1 review | `docs/qa/step-art2b4-walks-r1-review.md` (sha256 `c5c661294ef102c4046f51a25577f767a13957ab3c046c9a9cbb912bbbd1ed86`, 52 lines, blob `3b75f6b01ce1b845174a54eb117652584c4011d9`). Verdict **OK TO MERGE** onto `6376f456` with `--expect-tree 8c7ba92549ce7fd8994c9d4d8441427f33fc2062`. No must-fixes. Postmerge floor **1287**. Read from the file: PR #136 open, mergeable, not draft, no auto-merge; `git merge-tree --write-tree` of main and the tip gives the tip tree; tip vs code head is only the 6 hand-back files; name-status vs main is those 6 plus the guide's 13 Files-list paths; `walk.ts` (sha256 `ba3db56a…`), the four tests and the six unit PNGs blob-identical to the trial and the only differences the `pack.ts` import line and the manifest `script.sha256`; `pack.ts` vs main is exactly the guide's Interfaces diff (4 removed, 8 added) and lint passes with that order; the four shipped tests verbatim to the kit (`art2b4-walks` `a0aaa998…`, `art2b2-folk` `ffd412ac…`, `art2b3-wolf` `1745292d…`, `art2-robe-family` `ea9236ee…`); counted 282 with every cap exact; pins 5/5; green on a worktree of the tip 1287 pass / 0 fail, typecheck 0, lint 0, deps OK, check:state OK, check:law OK; root tsc 0; tools tsc only the 3 base errors; `??` the base's 8; pack exit 0 printing the 10 lines and leaving git clean; both bakes unchanged with both hashes as above; A3a PASS; plants 520/520 with 0 missed and 0 errors (every set caught: 30, 33, 6, 27, 35, 64, 27, 34, 40, 32, 30, 31, 16, 34, 38, 18, 25); C14 applied alone on `body.ts` still fails `art2b3-wolf`; the hand-back has every section and its Helpers & self-review is present (**not REJECT**). Five notes, none blocking (see QA non-blockers). The review's Postmerge instruction is `qa-postmerge.sh <merge> a132d7b5d70f196f3028e3019c1fc95fb5b930e8 --qa-tree 8c7ba92549ce7fd8994c9d4d8441427f33fc2062 --floor 1287` |
| Merge first parent | `6376f456bf9fb55a436b6a786fcc61945fce5dcf` (4 Dec 11:40:30, tree `106c018bf10201f729d42e83ded924267e85230e`). This is ChatA's base; main had not moved |
| Merge | PR #136 (opened by Chief Of Staff 4 Dec 23:14:02 from the branch; marked merged by GitHub at 23:39:41), merge commit `fbd5f21e3caee808c312b6072cdbc0670bf6a15b`, 4 Dec 23:37:30. Tree `8c7ba92549ce7fd8994c9d4d8441427f33fc2062` (the tree QA expected; equal to the tip tree and to `git merge-tree --write-tree 6376f456 a132d7b5`). First parent `6376f456`, second parent `a132d7b5d70f196f3028e3019c1fc95fb5b930e8` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #136: step ART2b4 walks r1 (ChatA)`. Merge vs tip: empty diff. Chief Of Staff reported `merge-pr.sh` (npm test on the merge 1287 pass / 0 fail) and `verify-merge.sh fbd5f21e a132d7b5`: RESULT PASS (merge is the main tip, second parent is the picked tip, noreply author and committer, 19 files changed with 8743 insertions and 57 deletions against the first parent, the src/tests/tools diff equal for the merge-base and the first parent, pins 5/5, green exit 0 at 1287/0, smoke 0 failed; Chief Of Staff's runs, not the EA's) |
| Postmerge | QA's own run of `qa-postmerge.sh fbd5f21e3caee808c312b6072cdbc0670bf6a15b a132d7b5d70f196f3028e3019c1fc95fb5b930e8 --qa-tree 8c7ba92549ce7fd8994c9d4d8441427f33fc2062 --floor 1287`, as QA reported it: **PASS**. Merge `fbd5f21e`, tree `8c7ba925` equals the QA merge-tree, parent2 is tip `a132d7b5`, noreply, src/tests/tools diff equal, 0 extra files, pins 5/5, green 1287 pass / 0 fail at floor 1287, smoke 0 failed. The only warning is main moving by one commit, Chief Of Staff's docs-only `479d344c` (only QA's review, sha256 `c5c66129…`, blob `3b75f6b0`, product unchanged) |
| Post-merge docs | `479d344c1c74d1c426a0100799b2f110f6194171` (4 Dec 23:42:51, tree `0f636a7a3522f6818c8e42a3c3b38b1ebb438261`, parent `fbd5f21e`): `docs: ART2b4 walks QA r1 review (QA OK TO MERGE)`, adding only `docs/qa/step-art2b4-walks-r1-review.md` (sha256 `c5c66129…`, 52 lines, unedited). Chief Of Staff reported `verify-push.sh`: RESULT PASS push 479d344c (green 1287/0; Chief Of Staff's run). This record and README row 56 come next, docs only |
| Tests | 1280 + N=7 (the shipped test `tests/tools/art2b4-walks.test.ts`, 7 tests, sha256 `a0aaa998d3528a320861db456aba1d1efba93493543589b75438922c3a693f1e`, 146 lines, verbatim from the kit) = **1287 pass / 0 fail** (`npm run green` exit 0 on the merge: Chief Of Staff's `merge-pr.sh` and `verify-merge.sh`, and this record's own run on a worktree of `fbd5f21e`; the builder, Chief Of Staff and QA each report the same count). The floor after this merge is **1287**. The three edited tests are verbatim from the kit: `tests/tools/art2b2-folk.test.ts` (sha256 `ffd412ac3f8e5c98c4f5e005a455f2bcf7d09bccca88afefe7ffc1f87cef0f90`, 113 lines), `tests/tools/art2b3-wolf.test.ts` (sha256 `1745292d74b80e2db8dd97473a7e0a68b0890889ad3f2137def531a893d0a8b0`, 114 lines) and `tests/tools/art2-robe-family.test.ts` (sha256 `ea9236eeaade73d7759ed0c6c3d70bce3702521c82c9fb41fdd51b89bf083d5e`, 250 lines). `tests/tools/art2-cleric-neck.test.ts` is unchanged. No test was retired |

EA rulings carried with the kit (not reopened; QA's r1 review found the merge matches them). The guide's Rulings 1–12:

1. **Ruling 1, scope (plan L80, L159: ART2b4).** The walks: 4 directions × 4 frames × 150 ms, all six units at once. The CEO's 05:11 note is the go to test the walk animation; it is **not** a human body-style lock, **not** an ART2 look pass, and it does not start casting. Not here: orb or tome casting, walks-as-casting, the CEO's 21:23 note on books and orbs as ability sources (not folded in), held items, the 1-frame cloth lag, arm swing, any bob of the head, book or orb, another human-model look kit, F3a, F3b, F5, and **no plan row**. Sheets of the walks are previews, not a pass.
2. **Ruling 2, zero edits to the rigs and recipes.** `body.ts` stays blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `recipes/folk.ts` `43a75a39a47b94a077e270e52a7286d65d12e975`, `recipes/wolf.ts` `629406dfecc935064a1c0d1125e7b9fcfb56aff7` and `quad.ts` `edb651e3321f2b969f99c9e684d08560392f0175`; so `BIPED`, each unit's `w`, the tube radii, the knight5/skeleton5 `from` strings, `SK`, `SCALE`, `CELL`, `VIEWS`, `mannequin()`, `QK` and the rest output of `joints()` and `quadJoints()` are the base's. A pose is a new joint map wrapped by `walk.ts`. `unitSheet(u)` stays 108 × 48 and pixel-identical for all six; it is no longer what `pack.ts` writes, but every test that pins it still does.
3. **Ruling 3, humanoids: legs only, under the still robe.** A frame changes only the hips, knees, ankles and toes; the hip drops `DROP` 0.6 (hidden; the IK needs it); two-bone IK on `SK.THIGH` and `SK.SHIN` with every bone keeping its length; forward is +z; frames (R z, R lift, L z, L lift): f0 (`STRIDE`, 0, −`STRIDE`, `HEEL`), f1 (`PASS`, 0, −`PASS`, `LIFT`), f2 (−`STRIDE`, `HEEL`, `STRIDE`, 0), f3 (−`PASS`, `LIFT`, `PASS`, 0); `STRIDE` 4.4, `PASS` 2.2, `LIFT` 1.8, `HEEL` 1.1. The far leg is set back `FAR` 1.0 so the side view's contact frames differ. No frozen frame (every walk cell differs from its facing's idle and the four frames differ from each other); no thigh or shin pixel shows from any hem; rows 0–40 of every walk cell equal the idle's (the pin never goes above row 41).
4. **Ruling 4, the Wolf trots on the same wrapper.** `frameOf` picks the quad cycle when `u.rig === QUAD`; each leg's segments turn about x by the swing through `bone` with the `QK` lengths, and a lifted leg's lower segments turn a further `FLEX` back. Frames (A swing, A flex, B swing, B flex): f0 (`SWING`, 0, −`SWING`, 0), f1 (0, 0, 0, `FLEX`), f2 (−`SWING`, 0, `SWING`, 0), f3 (0, `FLEX`, 0, 0). The lowest opaque row stays 46 in every cell.
5. **Ruling 5, facings and the authored left.** `walk-down` is the front view, `walk-up` the back, `walk-right` the side; `walk-left` and `idle-left` (cell 3) are `leftView`. `walk.ts` handles two consequences of `body.ts` as it is (the side view's eye and visor marks toward +z, and its layering by name), so the left's opaque mask is exactly the right's mirrored while its light is its own. No `noMirror` changes; these left cells carry out ART2b2's ruling that left cells come with ART2b4 and **do not answer** whether the Cleric should be `noMirror`. The Cleric's orb, the Merchant's book and the Archer's quiver stay on their sides; hats and hood do not move.
6. **Ruling 6, the unit row (widens ART2b2 Ruling 8).** 4 columns × 5 rows of `CELL` (144 × 240), the foot at (18, 46); cells 0–2 are byte-identical to `unitSheet`'s idle cells; the row's `grid` is `{ columns: 4, rows: 5 }` and its eight clips are listed above, `WALK_MS` 150 next to `IDLE_MS`. The file, anchor, shadow, recipe, `from` and `noMirror` are the base's.
7. **Ruling 7, files.** One new file `walk.ts` (Interfaces, verbatim) and `pack.ts`'s `unitOf`, imports and `WALK_MS` (the Interfaces diff, verbatim). The same `unitOf` serves FOLK and the Wolf, so all six units get their walks; counted 282, under 400, so the plan's split by unit is not used (the Wolf would have been the seam).
8. **Ruling 8, A3a (widens the robe-family's Ruling 9).** `node tools/art-bake/pack.ts` rewrites the six unit PNGs and the manifest; the house, the ground and both oak PNGs are byte-identical; each unit's idle cells 0–2 are pixel-identical to its base PNG; the manifest's `script.sha256` becomes the new `pack.ts`'s file sha256 (not a pinned hash); the manifest is generated and not counted; PNGs count 0; both bake hashes named and unchanged.
9. **Ruling 9, live tests changed by ruling.** `tests/tools/art2b2-folk.test.ts` and `tests/tools/art2b3-wolf.test.ts` where they pin the pack row's w, h, RGBA hash, grid and clips (the hash now `sha(walkSheet(u).rgba)`, with its import, and each test's title to match), and `tests/tools/art2-robe-family.test.ts`'s kept-PNG list (the Wolf's PNG moves now; its idle cells are checked by the new test) and that test's title. Their `unitSheet()` pins are unchanged and still pass. `tests/tools/art2-cleric-neck.test.ts` is unchanged.
10. **Ruling 10, plants retired by moved hashes and lines (widens the robe-family's Ruling 11).** The robe-family's M1 and M2 (the manifest's Knight and Merchant `rgbaSha256` of the 108 × 48 idle sheets; those rows now hash the 144 × 240 walk sheets) and ART2b2's P3 (`grid: { columns: VIEWS.length, rows: 1 }` in `pack.ts`; that line is now the 4 × 5 grid, planted by this step's W3). ART2b2's C14 stays retired from ART2b2's own sweep only and applied alone must still fail `art2b3-wolf.test.ts`. This step's own W13 (`LIFT` 1.8 → 6, "a lift that shows the knee") is retired before hand-off and is not in `plants-art2b4-walks.py`: the robes hide the knee at any lift, so the plant cannot fire. Every other earlier plant stays live and caught.
11. **Ruling 11, Law 12, `or()`, Rule 8 and determinism.** `grep -rnI '??' tools/art-bake` shows exactly the base's 8 lines (none in `walk.ts`); `walk.ts` uses no `or()`; no `Math.random`, `Date`, `performance` or `getRandomValues`; the sheet is a pure function of the units.
12. **Ruling 12, open questions stay open.** This step adds none and closes none: the Cleric-neck's 1, ART2b3's 1–3, ART2b1's 1–5 and the Cleric's `noMirror` question stay open. The human body style is not locked.

## (b) Files

From `git diff --name-status 6376f456..fbd5f21e` on the Files-list paths (plus the 6 `handback/**` files). Line counts are `git diff --numstat` against first parent `6376f456`, excluding `pack-manifest.json` (generated, not counted) and the 6 pack PNGs (count 0). Caps are the guide's Size table. The trial was 282; the landed tree is 282. The limit is 400. `src/` is unchanged. `body.ts`, `quad.ts`, `bake.ts`, `blocks.ts`, `sprite.ts`, `stamps.ts`, `stamps-flower.ts`, `palette.json`, `ground.ts`, `recipes/folk.ts`, `recipes/wolf.ts`, `recipes/bush.ts`, `recipes/rock.ts`, `recipes/house.ts`, `recipes/oak.ts`, `tools/art-bake/package.json`, `tests/tools/art2-cleric-neck.test.ts` and the four other pack PNGs are unchanged.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `tools/art-bake/walk.ts` | A | 103 / 0 | 103 (exact) | yes. **103**, on cap (byte-identical to the trial; the whole file equals the guide's Interfaces fence; sha256 `ba3db56a243cc8bc3907f16164e40a1a9704faa3d3ab5040ff71b97edcac05f9`) |
| `tools/art-bake/pack.ts` | M | 8 / 4 | 12 (exact) | yes. **12**, on cap (exactly the guide's Interfaces diff; differs from the trial's `pack.ts` by one import line, see (d) 2; sha256 `d85c4156d01a33800cfc634704e20fe2c5cb7eaa47adc54c9cfb67fde495c6a5`) |
| `tests/tools/art2b4-walks.test.ts` | A | 146 / 0 | 146 (exact) | yes. **146**, on cap (sha256 `a0aaa998…`, verbatim from the kit; 7 tests; it does not read `ref/` at test time) |
| `tests/tools/art2b2-folk.test.ts` | M | 5 / 4 | 9 (exact) | yes. **9**, on cap (sha256 `ffd412ac…`, verbatim from the kit; the `walkSheet` import, the pack-row test's title, its w/h/hash and its grid and clips) |
| `tests/tools/art2b3-wolf.test.ts` | M | 5 / 4 | 9 (exact) | yes. **9**, on cap (sha256 `1745292d…`, verbatim from the kit; the same for the Wolf's row) |
| `tests/tools/art2-robe-family.test.ts` | M | 1 / 2 | 3 (exact) | yes. **3**, on cap (sha256 `ea9236ee…`, verbatim from the kit; the kept-PNG list without the Wolf and that test's title) |
| `tools/art-bake/pack/knight-32.png`, `archer-32.png`, `cleric-32.png`, `villager-32.png`, `merchant-32.png`, `wolf-32.png` | M | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack-manifest.json` | M | generated (+457 / −43) | not counted | yes. 2890 lines; generated, not counted (the 6 unit assets' `w`, `h`, `rgbaSha256`, `pngSha256`, `bytes`, `grid` and clips, and `script.sha256`; differs from the trial's only in `script.sha256`) |
| **Total counted** | 6 counted files (plus the 6 PNGs and the manifest) | 268 / 14 | 282 (the caps' sum; limit 400) | **282** |

The hand-back's own stat is 13 files, 725 insertions and 57 deletions, which is the counted 282 plus the manifest's 500 changed lines (the 6 PNGs are binary).

The 6 hand-back files at the tip (the only difference between the code head and the tip; docs only, no code, not counted): `handback/step-art2b4-walks/r1/HANDBACK.md` (185 lines, blob `184567c0f3e392a97286e0ab3d6584259ee7a75c`; the Changed files, Green, Plants, Port check, Smoke "Not run", Rule 8 scan, `??` scan, Size, Shipped tests, Helpers & self-review, Decisions & deviations and Next step sections), `changed-files.txt` (13 lines, blob `b6c25f4c…`; the 13 changed paths), `checks-output.txt` (20 lines, blob `d01d0659…`; the raw check lines), `stat.txt` (14 lines, blob `d3331c28…`; `git diff --stat`: 13 files, 725 / 57), `test-output.txt` (7782 lines, blob `106b1681…`; the raw `npm test` output, 1287 pass) and `typecheck-output.txt` (4 lines, blob `d9b07b1b…`; the tools tsc's 3 base errors). They add 8018 lines to the merge and are the hand-back the guide requires; they are the "6 handback files" that make the merged product differ from the code head. The hand-back's Helpers and Decisions sections name the builder's own scratch helper and log locations on its machine; that is hand-back text, not on the Files-list paths, and is not repeated here.

A3a (committed PNGs and manifest lines), measured at the merge against `6376f456`:

| File | sha256 (file) | RGBA sha256 | Change |
|---|---|---|---|
| `tools/art-bake/pack/knight-32.png` | `341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1` | `43bf11f2c4f65437a293b7d532af858527cfedbf0747fed17d59012f608edf7b` | **rewritten**, 2115 bytes, 144 × 240 (base file `8a309894b7a871406aa06b06ef129898a37826ea29c1beaf0a914068bb5fc846`, 686 bytes, 108 × 48, RGBA `98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b`) |
| `tools/art-bake/pack/archer-32.png` | `176b2fee9de999832732bc4c26a7156cee266d87359981a259aacf3a4e71cbf4` | `34244e88ac5be26bc3eb3d2c34e1caba91e26b4bd8681d1109bd04b7370b2938` | **rewritten**, 2456 bytes, 144 × 240 (base file `30db0265d075bb8db0cf898362a401ee789e28ae61c900c18efa0c027f190dd8`, 780 bytes, 108 × 48, RGBA `1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f`) |
| `tools/art-bake/pack/cleric-32.png` | `943a88e4667c9547de34ab877197d565ee0bb407a972ee3dd86e6ccc85abf7af` | `b34c85d00123ac470505373e2434caf8ca9d420cc6833f3691e65bb643bea8a2` | **rewritten**, 2267 bytes, 144 × 240 (base file `f9b4b92ab17466f94b193fc7fabf2ff036f3188988d6c308731b7c7df243b350`, 759 bytes, 108 × 48, RGBA `197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def`) |
| `tools/art-bake/pack/villager-32.png` | `455dbbb90711c7fe86a709338caccc3cf37f436c00a35a8faf9ce6b00dff8ff2` | `0809471278e7cd47029991ba0a48466196bd2d7f241723124207e83a751a84a2` | **rewritten**, 2224 bytes, 144 × 240 (base file `384ee587936640db76db532ef9d6ab94b0e088694c41e0941880c7d89dfd9639`, 717 bytes, 108 × 48, RGBA `7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc`) |
| `tools/art-bake/pack/merchant-32.png` | `a5c0832297ce0b31f50f0daf1de2febd5246ead0c3ba4ebca1940d23c7b7894a` | `dece1e145597ce3d48184749d38f8a5d8ae08f64d6bae7c0448ade39b9efb399` | **rewritten**, 2396 bytes, 144 × 240 (base file `8998d46f1142f7b8baeb9c1a984107fe2e307d76e3bab63e1cfe523204061a4f`, 806 bytes, 108 × 48, RGBA `292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b`) |
| `tools/art-bake/pack/wolf-32.png` | `71a22df8baed503f528c5c12810807774ca39c986f400adda9ce025608c9e80b` | `b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396` | **rewritten**, 2401 bytes, 144 × 240 (base file `d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f`, 617 bytes, 108 × 48, RGBA `a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946`) |
| `tools/art-bake/pack/house-red-32.png` | `4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c` | | unchanged: git blob `ed9543ab1bd16ecd6898357bc4f3eb7346858622` equals `6376f456` (byte-identical) |
| `tools/art-bake/pack/ground-32.png` | `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94` | | unchanged: git blob `d35a255a56a7c08f172752da73fecb4f1ecd28b9` equals `6376f456` (byte-identical) |
| `tools/art-bake/pack/oak-400-32.png` | `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140` | | unchanged: git blob `016a622d2a5c269f6d02ffa2478ef65dc6c91807` equals `6376f456` (byte-identical) |
| `tools/art-bake/pack/oak-417-32.png` | `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d` | | unchanged: git blob `3348e7c6f25219dfc652a9cd622e9dcbcc8cfcb6` equals `6376f456` (byte-identical) |
| `tools/art-bake/pack-manifest.json` | blob `1cabf6a94dff1b431d690da5f1d74ec90944c84a` (base `8347d3e9dcaf5834defd39adae76471218cda4df`) | | the 6 unit assets' `w` (108 → 144), `h` (48 → 240), `rgbaSha256`, `pngSha256`, `bytes`, `grid` (`{ columns: 3, rows: 1 }` → `{ columns: 4, rows: 5 }`) and 5 new clips each (`idle-left`, `walk-down`, `walk-up`, `walk-right`, `walk-left`) only (+457 / −43 lines); `script.sha256` `d7d05382f49772eaa92d7c3847c328141f6312ba0f205bb6c7e06d41925c3f1e` → `d85c4156d01a33800cfc634704e20fe2c5cb7eaa47adc54c9cfb67fde495c6a5`, the sha256 of the landed `pack.ts` (git blob `3cb4412f2a2ad9c92344ad62204ea2c48054e1c1`, base blob `b1ed2ea8bca13be146e45e471f0df25e3a43216f`). **`pack.ts` vs the trial:** the trial's `pack.ts` (blob `5a09ac1b…`) has sha256 `9b7760b0d4f35be94a533f47cc30d897eaa627ffa8357e7b8a53f820775610d8`, and the trial's manifest has that as `script.sha256`; the landed file differs only in the position of the one import line `import { FACINGS, FRAMES, walkSheet } from "./walk.ts";` (right after the `body.ts` import, as the guide's Interfaces diff draws it, not after the `sprite.ts` import). The trial and landed manifests are otherwise byte-identical |

The six unit PNGs' pixels equal the kit's `ref/expected` unit PNGs (file encoding differs; the guide requires the pixels). They equal the trial tree's PNGs byte for byte. Each unit's idle cells 0–2 (the top-left 108 × 48) are pixel-identical to its base PNG (all six, the Wolf's too). The house, the ground and both oaks are byte-identical to `6376f456`.

Bake, measured at the merge against `6376f456` (`node tools/art-bake/bake.ts <dir>` with and without `32 48`; stdout and `manifest.json` hash equal to the base's):

| Bake | Base manifest hash | Merge manifest hash | Rows that move |
|---|---|---|---|
| `[32, 48]` (26 rows) | `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01` | `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01` | none |
| default `[32]` (13 rows, all tiles) | `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` | `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` | none |

The units are pack, not bake: the six units are not rows of the bake CLI, so neither bake hash moves, and the A3a still names both.

## (c) Key code and git commands

Product at `fbd5f21e` versus first parent `6376f456` (ChatA's base):

```
git diff --stat 6376f456 fbd5f21e -- . ':!handback/**' ':!docs/**'
git diff --numstat 6376f456 fbd5f21e -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'
git diff 6376f456 fbd5f21e -- tools/art-bake/pack.ts
git diff 6376f456 fbd5f21e -- tests/tools/art2b2-folk.test.ts tests/tools/art2b3-wolf.test.ts tests/tools/art2-robe-family.test.ts
git diff 6376f456 fbd5f21e -- tools/art-bake/pack-manifest.json
git diff ec884016c58dc80d0778aab2a7e99b411df2347f 502c773f8db041b41ebf18622590c04aa712e876 -- src tests tools   # trial tree vs code head: pack.ts and pack-manifest.json only
```

The key code (the exact diffs and the full files are in the Appendix):

- **`walk.ts`'s shape.** It exports `FACINGS` (`down`, `up`, `right`, `left`), `FRAMES` (4) and the numbers `STRIDE` 4.4, `LIFT` 1.8, `DROP` 0.6, `PASS` 2.2, `HEEL` 1.1, `FAR` 1.0, `SWING` 0.2, `FLEX` 0.8, then `bipedFrame`, `quadFrame` and `frameOf` (the pose for a unit and a frame: `frameOf` picks the quad cycle when `u.rig === QUAD`), `turned` and `leftView` (the left), `view` (one cell) and `walkSheet(u)` (the 144 × 240 sheet). A pose is a new joint map over the unit's own `rig.joints`; `walk.ts` draws it with `unitView` and `colourise`, so no row, ramp or colour is new.
- **Humanoid legs.** `bipedFrame` leaves `head`, `sh*`, `elbow*` and `hand*` at the rest's values and rebuilds each leg: the hip drops `DROP`, two-bone IK on `SK.THIGH` and `SK.SHIN` puts the ankle at `(z, SK.ANKLE_Y + lift)` with the knee bending forward, the knee and ankle are `bone(...)` calls so every bone keeps its length, and the toe is `bone(ankle, 0, 2.6, √(2² + 2.6²))`. The left leg's z is `FAR` further back in every frame (so the side view's contact frames differ).
- **The Wolf.** `quadFrame` turns each leg's segments about x through `bone` with the `QK` lengths, the front-left with the hind-right and the front-right with the hind-left; a lifted leg's lower segments turn a further `FLEX`.
- **The authored left.** `turned` maps every joint and every row `(x, y, z) → (−x, y, −z)` (a `line`'s ends; a `slab`'s `oz`, an `ell`'s `dx` and `dz`, and a hole's side offset negated); `leftView` draws it as `unitView(…, "side")`, takes the eye and visor marks from the same view drawn with `visor` flipped and marks the mirror columns (35 − x) of the right view's marks instead. So the left's opaque mask is exactly the right's mirrored, lit on its own.
- **`pack.ts`.** `import { FACINGS, FRAMES, walkSheet } from "./walk.ts";` after the `body.ts` import (and `CELL` alone from `body.ts`, `unitSheet` and `VIEWS` no longer imported), `export const WALK_MS = 150;`, `unitOf` calling `walkSheet(u)`, the `idle` clips (`idle-down`, `idle-up`, `idle-right`, `idle-left`), the `walk` clips (`walk-<facing>`, frames `FACINGS.length * (i + 1) + f`, `WALK_MS` each), `clips = [...idle, ...walk]` and the grid `{ columns: FACINGS.length, rows: FRAMES + 1 }` (4 × 5).
- **Tests by ruling.** ART2b2's pack-row test and ART2b3's Wolf-row test now expect 144 × 240, `sha(walkSheet(u).rgba)`, the 4 × 5 grid and the eight clips (with the `walkSheet` import and a new title each); the robe-family test's kept-PNG list drops the Wolf's pinned hash (its idle cells are checked by the new test) and its title. The new `art2b4-walks.test.ts` (7 tests) pins the walks: the bones keep their lengths and the planted foot stays on the ground, every walk cell differs from its facing's idle and the four frames of a facing differ, no thigh or shin shows from any hem, rows 0–40 of every humanoid walk cell equal its idle, the Wolf's trot, the left's mask equals the right's mirrored and is not a pixel flip, the pack's clips and cells, and the throws.

`src/` is unchanged and equals `d916a1d6` on every commit above. `walk.ts`, the four tests and the six unit PNGs at the code head, the tip and the merge are byte-identical to the trial tree `ec884016`; `pack.ts` and `pack-manifest.json` differ from it as the A3a table says (one import line, and the `script.sha256` that follows). The equivalence of the base `6376f456` bake, pack and body against the branch (81 cases: the rest joints, the mannequin, each unit's fields and rows, the unitView cells and `unitSheet` of all six, the Wolf's rig, the bake, and every pack row and image but the six units', call for call; the script's label says "trial" but Chief Of Staff's run compared the branch worktree) gives 0 diffs. Chief Of Staff's other checks on the code head: the kit's ref painter reproduces its expected output; the six sheets show 4 distinct walk frames per facing with none equal to its idle (the Wolf's differ in rows 0–40, the humanoids' only below row 41); the left's opaque mask equals the right's mirrored; the Wolf's lowest opaque row is 46 in every cell.

## (d) What went wrong, in order, and the fix

All of these happened before or around the build; none was a builder rework.

1. **The numbers came from the trial, not from the first idea.** The guide records what the EA's trial forced, and the shipped rulings carry each fix. A planted foot out of the rest hip's reach needs the hip to drop (`DROP` 0.6, Ruling 3); the two boots are one colour and the side view draws `L` behind `R`, so without `FAR` 1.0 the side's contact frames were pixel-identical; `HEEL` 1.1 is tuned to the Villager, whose front boot shows a distinct partial-lift row only for `HEEL` from about 1.09 to 1.13; the pin is rows 0–40 and not 0–42 because on the side and left contact frames the raised trailing boot shows at the hem in rows 41–43 (a boot, not a thigh or shin). `unitView` puts the side view's eye or visor marks toward +z, which on the turned unit is the back of the head, and layers the side view by name, so `leftView` re-marks the eyes on the mirror columns and keeps the right's limb order (Ruling 5). None of these touched `body.ts`, `folk.ts`, `wolf.ts` or `quad.ts`.
2. **The trial's `pack.ts` has one import line in a different place from the guide's diff.** The guide's Interfaces diff for `pack.ts` puts `import { FACINGS, FRAMES, walkSheet } from "./walk.ts";` right after the `body.ts` import; the EA's trial put it after the `sprite.ts` import. The builder followed the guide, so the landed `pack.ts` has sha256 `d85c4156…` where the trial's has `9b7760b0…`, and the manifest's `script.sha256` follows the file (Ruling 8 asks for the new `pack.ts`'s sha256, not a pinned one). The changed-line set (8 added, 4 removed), the behaviour, the six PNGs, the bake hashes, lint and the counted size are the same. QA's kit review had already noted that the trial's import sits with the other imports ("the changed-line set matches"), and its r1 review accepted the drift: the guide is the spec. A later rebuild must follow the guide's order and expect `d85c4156…`, not `9b7760b0…`.
3. **The trial commit does not resolve.** The EA's trial commit `73716476…` was local only. `git am --committer-date-is-author-date` of the patch gives commit `bf1643fa…` with the same tree `ec884016`; the tree is what to compare (the kit review and Chief Of Staff's runs agree). Neither commit is on GitHub and neither is to be pushed.
4. **W13 was retired before hand-off.** The EA's plant "a lift that shows the knee" (`LIFT` 1.8 → 6) cannot fire: the robes hide the knee at any lift, so there is still no thigh or shin pixel and the same first-diff rows. It is not in `plants-art2b4-walks.py` (30 plants: W1–W12, W14–W28, M1, M2 and Q1; the ids keep their numbers), and `LIFT` is not raised to make a knee show (Ruling 10). Three earlier plants are retired by moved hashes and lines: the robe-family's M1 and M2 and ART2b2's P3.
5. **An interrupted plant sweep left one plant in the tree.** During the builder's plant sweeps a session interrupt left W18's edit in `walk.ts` (`return s` instead of the turned line). The builder restored the file from the guide's fence before the code commit, and the successful sweeps ran on the restored tree. `walk.ts` at the code head is blob `1f4d06ee…`, identical to the trial's and the guide's fence, so nothing carried (QA's note 3).
6. **Several builder chats, one branch.** More than one builder chat worked this guide. The branch `step/step-art2b4-walks-r1-chatA` was pushed once, by an earlier chat. The later chats found it on origin (one had its push rejected as a non-fast-forward; none force-pushed), and each reported the same remote tip `a132d7b5`, code head `502c773f` and code tree `f3ec6453`. Chief Of Staff and QA verified the branch on origin itself, not any chat's local copy.
7. **The base sha in the hand-back is the kit-push.** The guide names `ca3dc8d7` as its base; the branch starts on the kit-push `6376f456`. The hand-back says so, counts its lines against `6376f456`, and states that `git diff` of `src`, `tests`, `tools`, `package.json` and `package-lock.json` between the two is empty (it is). Smoke was not run, and that is correct: no UI or export file changed.
8. **QA's kit review: OK TO SEND, no must-fixes.** It reviewed the lock `4e6537fc…`. Its notes stayed notes (see QA non-blockers). No builder rework: one builder round, QA found no must-fixes on the build, and the code head equals the trial apart from the one import line.

## (e) Do it right first time

- `walk.ts` is exactly the guide's Interfaces file (103 lines) and `pack.ts` exactly the guide's Interfaces diff, in the guide's import order (the walk import right after the `body.ts` import). Do not edit `body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `recipes/folk.ts`, `recipes/wolf.ts` or `quad.ts`: no hook, no `w`, tube radius, `SK`, `from` or `noMirror` change, no robe or hem change to hide a poke (shorten the stride instead).
- Humanoids move only the legs; no arm swing, bob, cloth lag, held item or casting. No walk cell may equal its idle; no foot parked at z 0; the far leg is set back `FAR`. Never raise `LIFT` to make a knee show.
- The left is authored (`leftView`), never an engine flip: no `noMirror` change, no mirrored copy of the right cell, and the Cleric's `noMirror` question stays open.
- Copy the four shipped tests verbatim from the kit and do not restyle them; change no other test. The Cleric-neck test is unchanged.
- Run `node tools/art-bake/pack.ts` once; only the six unit PNGs and the manifest may move (A3a), the manifest's `script.sha256` being the new `pack.ts`'s own sha256. In any A3a, name **every** bake hash the step does or does not move: here `[32]` `5a80b053…` and `[32, 48]` `57bb178c…`, both unchanged.
- Run the plant sweep with the guide's filters (robe-family M1 and M2; ART2b2 F10, F14, F19, F20, C14 and P3; Cleric-neck M1 and M2; ART2b1 B11–B14, B16–B22; ART1c2 T4–T8, T20–T22; ART2a A10, A25); the unmodified scripts stop at those anchors by design. C14 is cross-checked by applying it alone to `body.ts` and running `art2b3-wolf`. After each plant, check the tree is restored.
- Cite outside documents by sha256 only in any file that is pushed; never by a path on the team's machine.
- Look notes, not a pass: the three walk sheets (1x, 4x and the feet at 8x) are previews, not in the repo, and **not a pass**. The human body style is not locked.
- No open questions in this step. The Cleric-neck's 1, ART2b3's 1–3, ART2b1's 1–5 and the Cleric's `noMirror` question stay open. Not F3a, not F5, not casting; F3b still waits.

## QA non-blockers carried forward

From QA's kit review (`docs/qa/step-art2b4-walks-kit-r1-review.md`, sha256 `5b786dbf…`, not in this repo) and r1 review (`docs/qa/step-art2b4-walks-r1-review.md`), notes, not must-fixes:

1. Look vs Ruling 3 stands as at the kit review, from the locked sheets and measurements; not a pass. Humanoid walk cells keep the robe, hat, hood, orb, book and arms still; only the boots change under the hem. The Wolf's trot moves the legs, not the trunk, head or tail. QA did not hear the CEO.
2. The guide's Ruling 1 and Not-in-this-step say "the CEO's 05:11" without "via Chief Of Staff" in those sentences (the head of the guide has the via); the 21:23 note likewise in Ruling 1. Same class as earlier kits; not edited. QA did not hear the CEO.
3. The EA's trial commit `73716476` does not resolve on origin; `git am` of the same patch gives `bf1643fa`, tree `ec884016`. Local only; push neither.
4. The `pack.ts` walk import sits adjacent to the body import (as the guide's Interfaces diff draws it) in the landed build, not with the other imports as in the trial; `WALK_MS` is next to `IDLE_MS`. QA accepted the drift: the guide is the spec, and the manifest `script.sha256` follows the file.
5. The lock folder's own SUMS lists 93 of its 95 files (it omits the two `SHA256SUMS` files themselves). PUSH-LIST's header names the lock folder; `VERIFY.md` and the verify script are not in the push; the paste is not in the table and is not pushed. Same class as earlier kits.
6. The kit's `ref/expected` unit PNG file bytes are not identical to the committed pack PNGs (encoding). Pixels are equal, which the guide requires.
7. Plan L159 still has the six idles and the silhouette sheet going to the CEO's eye before any walk. The guide treats the 05:11 note (via Chief Of Staff) as the go to test the walk, and says it is not a look pass and not a body-style lock. Not a must-fix. No CEO eye pass is asked for in this step.
8. The hand-back's Helpers and Decisions sections name the builder's own scratch helper and wrapper locations and say the plant sweeps used a wrapper that ran test files one at a time; the interrupted sweep that left W18 was restored before the code commit (see (d) 5). Hand-back text only, not on the Files-list paths. QA's own plant runs used the plain `node` on the path.
9. Attribution: Chief Of Staff's verify (read-only, on the code head), green at the code head, plant lanes and equivalence 81/0 stay Chief Of Staff's; the EA's trial green and equivalence stay the EA's; QA's green, tsc, pins, `??`, pack, both bakes (hashes from the written manifest), A3a, plants, C14 and sheet hashes are QA's runs on tree `8c7ba925`. QA's own `qa-postmerge.sh` PASS on merge `fbd5f21e` is QA's run, as QA reported it (see Postmerge in (a)).
10. Open questions: none in this step. Sheets are previews, not a pass. Next is not F3a, not F5 and not casting. The human body style is not locked.

The four ART1c2 carries and the five ART1c1 carries remain open, as do ART2b1's `stoneCell`/`rockCell` bake cost, DSK's three F3b points (plan L161), `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI group. See `docs/qa/step-art1c2-review.md`, `docs/qa/step-art1c1-review.md` and `docs/rebuild/step-art1c2.md`.

## (f) Rebuild check

From a worktree at `fbd5f21e` (or at `479d344c`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1287 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 x2
npx tsc --noEmit -p tsconfig.json    # no errors
npx eslint --max-warnings 0 .        # exit 0
python3 handoff/steps/tests/step-art2b4-walks/plants-art2b4-walks.py   # 30/30
python3 -c "p='handoff/steps/tests/step-art2-robe-family/plants-art2-robe-family.py'; R='M1 M2'.split(); s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"
# 33/33
python3 -c "p='handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py'; R='M1 M2'.split(); s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"
# 6/6
python3 handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py   # 27/27
python3 handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py         # 35/35
python3 -c "p='handoff/steps/tests/step-art2b2-folk/plants-art2b2.py'; R='F10 F14 F19 F20 C14 P3'.split(); s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"
# 64/64
python3 -c "p='handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py'; R=('B11','B12','B13','B14','B16','B17','B18','B19','B20','B21','B22'); s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"
# 27/27
python3 -c "p='handoff/steps/tests/step-art2-pack/plants-art2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"A10 ') and not l.startswith(' (\"A25 ')); exec(compile(s, p, 'exec'))"
# 34/34
python3 handoff/steps/tests/step-art1e-ground/plants-art1e.py         # 40/40
python3 handoff/steps/tests/step-art1d3-units/plants-art1d3.py        # 32/32
python3 handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py    # 30/30
python3 handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py   # 31/31
python3 -c "p='handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py'; R=('T4','T5','T6','T7','T8','T20','T21','T22'); s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"
# 16/16
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py  # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
# 520/520 in all, 0 missed, 0 error
# C14 cross-check: in tools/art-bake/body.ts replace `const gap = view === "front" ? or(s.gap, 0) : 0;` by `const gap = or(s.gap, 0);`; `node --test tests/tools/art2b3-wolf.test.ts` must fail ("the gap is front-only: back"); restore body.ts (blob 4977e22c)
(cd handoff/steps/tests/step-art2b4-walks && sha256sum -c SHA256SUMS)   # 13/13
git diff --numstat 6376f456 fbd5f21e -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'
# 268 + 14 = 282 counted (walk.ts 103, art2b4-walks test 146, pack.ts 12, art2b2 9, art2b3 9, robe-family 3); the PNGs count 0; the manifest is excluded
node tools/art-bake/pack.ts
# ten lines (ground, oak-400, oak-417, house-red, knight, archer, cleric, villager, merchant, wolf; the six units 144x240); git status clean; committed PNGs and pack-manifest.json reproduced
node tools/art-bake/bake.ts "$(mktemp -d)" 32 48
# twenty-six lines (crate ... farmer); manifest hash 57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01 (equal to the base)
node tools/art-bake/bake.ts "$(mktemp -d)"
# the default [32] bake (all tiles), thirteen lines; manifest hash 5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161 (equal to the base)
grep -rnI '??' tools/art-bake
# the base's 8 lines, none in walk.ts
```

This record's own run, on a worktree of `fbd5f21e`: `npm ci` exit 0; `npm run green` exit 0, 1287 pass / 0 fail; tools tsc only the 3 base errors; root tsc 0 errors; lint exit 0; `node tools/art-bake/pack.ts` exit 0 and `git status` clean; `[32]` bake 13 lines, hash `5a80b053…`; `[32, 48]` bake 26 lines, hash `57bb178c…`; kit `sha256sum -c` all OK; `??` the base's 8 lines. The plant counts (520/520) are Chief Of Staff's and QA's runs on the code head and the tip, whose product tree equals the merge's; this record did not re-run them on the merge.

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped tests must also match their sha256s `a0aaa998d3528a320861db456aba1d1efba93493543589b75438922c3a693f1e`, `ffd412ac3f8e5c98c4f5e005a455f2bcf7d09bccca88afefe7ffc1f87cef0f90`, `1745292d74b80e2db8dd97473a7e0a68b0890889ad3f2137def531a893d0a8b0` and `ea9236eeaade73d7759ed0c6c3d70bce3702521c82c9fb41fdd51b89bf083d5e`.

**Closed here:** the walks of the six units under plan row ART2b4: 4 directions × 4 frames × 150 ms (`walk-down`, `walk-up`, `walk-right`, `walk-left`) plus `idle-left`, on the current mannequin and the robe-family stills as they are: the humanoids move only the legs under the still robe, the Wolf trots on its quad rig, and the left is authored, not flipped; `walk.ts` new, `pack.ts`'s `unitOf` composing the 144 × 240 sheet, six unit PNGs and those 6 assets' manifest rows regenerated; the house, ground and oaks byte-identical and both bake hashes unchanged (`[32, 48]` `57bb178c…`, default `[32]` `5a80b053…`); the ruled edits in three tests, the new shipped test, and the robe-family's M1, M2 and ART2b2's P3 plants retired (W13 retired before hand-off). `body.ts`, `recipes/folk.ts`, `recipes/wolf.ts`, `quad.ts`, the bake CLI, RECIPES, `ground.ts`, `oak.ts`, the house, the terrains and `src/` are unchanged.

**Next:** not F3a, not F5 and not casting; F3b still waits. Orb or tome casting, held items, the cloth lag and any book or orb bob are later steps, not started here, and the CEO's ~21:23 London note on abilities from books and orbs is not planned here (no plan row). No CEO eye pass is asked for in this step: the sheets are previews, not a pass, and the human body style is not locked (the CEO's 05:11 note sends the human models to a week of fine-tuning after step RE). Product at `fbd5f21e`; current main `479d344c` is that merge plus the r1 QA review doc. Until this record lands, the base for any later kit is the merge `fbd5f21e` / main `479d344c`.

## Blob check

Each file must have exactly this git blob id at `fbd5f21e` (and at `479d344c`). On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/walk.ts` | `1f4d06ee719ad6acb11e5a99ccabd434cd2e5488` | 103 |
| `tools/art-bake/pack.ts` | `3cb4412f2a2ad9c92344ad62204ea2c48054e1c1` | 147 |
| `tests/tools/art2b4-walks.test.ts` | `ce8cb21f8d141dd424e2393c371cf89ea2c34bf5` | 146 |
| `tests/tools/art2b2-folk.test.ts` | `82c655cd03efeba96d0150515e37b6a84ab324ea` | 113 |
| `tests/tools/art2b3-wolf.test.ts` | `7a4f24cb71e9423ef58b9d69f5b90f2c5c371bc3` | 114 |
| `tests/tools/art2-robe-family.test.ts` | `376fa792d26ddf25fb0be1f8020b432c48b1e2c2` | 250 |
| `tools/art-bake/pack-manifest.json` | `1cabf6a94dff1b431d690da5f1d74ec90944c84a` | 2890 |
| `tools/art-bake/pack/knight-32.png` | `43953ae6f704a250b7e351bf455bf48b30633ef6` | binary |
| `tools/art-bake/pack/archer-32.png` | `20e780eb6f5cf73adabb5af3d10fa2b5fb4d26e5` | binary |
| `tools/art-bake/pack/cleric-32.png` | `1f6b7cb1e667c88e4ad3992e92cc1a8b9ed5b5c2` | binary |
| `tools/art-bake/pack/villager-32.png` | `07ae8421bdc9facf3b7dbb5beedf954ea881c57a` | binary |
| `tools/art-bake/pack/merchant-32.png` | `f0830ce505bf5f54cca15f7c374182ae09a76b58` | binary |
| `tools/art-bake/pack/wolf-32.png` | `27eafe0de9721b2af72789486da2e9e9bde58944` | binary |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |
| `tools/art-bake/recipes/folk.ts` | `43a75a39a47b94a077e270e52a7286d65d12e975` | 63 (unchanged) |
| `tools/art-bake/recipes/wolf.ts` | `629406dfecc935064a1c0d1125e7b9fcfb56aff7` | 8 (unchanged) |
| `tools/art-bake/quad.ts` | `edb651e3321f2b969f99c9e684d08560392f0175` | 34 (unchanged) |
| `tools/art-bake/package.json` | `610c4b65dd687adf170eb56d9da561a1332f3737` | 7 (unchanged) |
| `tests/tools/art2-cleric-neck.test.ts` | `3299c3f1bf2132c1cbee5f6331a35b4a9a2f894c` | 89 (unchanged) |

Note: sha256 `ba3db56a…` is `walk.ts`'s file sha256; its git blob id is `1f4d06ee719ad6acb11e5a99ccabd434cd2e5488`. `pack.ts`'s git blob id is `3cb4412f2a2ad9c92344ad62204ea2c48054e1c1`; `d85c4156…` is its file sha256 and the manifest's `script.sha256` (the trial's was `9b7760b0…`, blob `5a09ac1b…`).

## Appendix: full code as merged (step ART2b4 walks, PR #136)

### `tools/art-bake/walk.ts` (new)

The whole file at `fbd5f21e` (103 lines, git blob `1f4d06ee719ad6acb11e5a99ccabd434cd2e5488`, sha256 `ba3db56a243cc8bc3907f16164e40a1a9704faa3d3ab5040ff71b97edcac05f9`):

```ts
import { at } from "./blocks.ts";
import { bone, CELL, SK, unitView, type Garment, type Shape, type Unit, type V3, type View } from "./body.ts";
import { QK, QUAD } from "./quad.ts";
import { colourise, type Sprite } from "./sprite.ts";
export type Facing = "down" | "up" | "right" | "left";
export type Joints = Readonly<Record<string, V3>>;
export const FACINGS: readonly Facing[] = ["down", "up", "right", "left"];
export const FRAMES = 4;
export const STRIDE = 4.4;
export const LIFT = 1.8;
export const DROP = 0.6;
export const PASS = 2.2;
export const HEEL = 1.1;
export const FAR = 1.0;
export const SWING = 0.2;
export const FLEX = 0.8;
const VIEW: Readonly<Record<Facing, View>> = { down: "front", up: "back", right: "side", left: "side" };
const FOOT = Math.hypot(SK.ANKLE_Y - 1.2, 2.6);
const pose = (u: Unit, f: (j: Joints) => Joints): Unit => ({ ...u, rig: { ...u.rig, joints: (w) => f(u.rig.joints(w)) } });
const get = (j: Joints, name: string): V3 => {
  const v = j[name];
  if (v === undefined) {
    throw new Error(`art-bake: walk has no joint "${name}"`);
  }
  return v;
};
function leg(j: Joints, side: "L" | "R", z: number, lift: number): Record<string, V3> {
  const d = side === "L" ? -1 : 1;
  const top = get(j, `hip${side}`);
  const hip: V3 = [at(top, 0), at(top, 1) - DROP, at(top, 2)];
  const t = Math.sqrt(SK.THIGH * SK.THIGH - 0.01);
  const s = Math.sqrt(SK.SHIN * SK.SHIN - 0.01);
  const dy = SK.ANKLE_Y + lift - at(hip, 1);
  const dz = z - at(hip, 2);
  const reach = Math.hypot(dy, dz);
  const a = (t * t - s * s + reach * reach) / (2 * reach);
  const h = Math.sqrt(t * t - a * a);
  const knee = bone(hip, d * 0.1, (a * dz - h * dy) / reach, SK.THIGH);
  const ankle = bone(knee, d * 0.1, z - at(knee, 2), SK.SHIN);
  return { [`hip${side}`]: hip, [`knee${side}`]: knee, [`ankle${side}`]: ankle, [`toe${side}`]: bone(ankle, 0, 2.6, FOOT) };
}
const STEPS: readonly (readonly [number, number, number, number])[] = [[STRIDE, 0, -STRIDE, HEEL], [PASS, 0, -PASS, LIFT], [-STRIDE, HEEL, STRIDE, 0], [-PASS, LIFT, PASS, 0]];
export const bipedFrame = (j: Joints, f: number): Joints => {
  const s = at(STEPS, f);
  return { ...j, ...leg(j, "R", at(s, 0), at(s, 1)), ...leg(j, "L", at(s, 2) - FAR, at(s, 3)) };
};
const swing = (p: V3, o: V3, q: V3, th: number, len: number): V3 => bone(p, at(q, 0) - at(o, 0), (at(q, 2) - at(o, 2)) * Math.cos(th) - (at(q, 1) - at(o, 1)) * Math.sin(th), len);
function chain(j: Joints, names: readonly string[], lens: readonly number[], th: number, flex: number): Record<string, V3> {
  const out: Record<string, V3> = {};
  let prev = get(j, at(names, 0));
  for (let k = 1; k < names.length; k++) {
    prev = swing(prev, get(j, at(names, k - 1)), get(j, at(names, k)), th + (k > 1 ? flex : 0), at(lens, k - 1));
    out[at(names, k)] = prev;
  }
  return out;
}
const PAIRS: readonly (readonly [number, number, number, number])[] = [[SWING, 0, -SWING, 0], [0, 0, 0, FLEX], [-SWING, 0, SWING, 0], [0, FLEX, 0, 0]];
export const quadFrame = (j: Joints, f: number): Joints => {
  const p = at(PAIRS, f);
  const fore = (side: string, th: number, fl: number): Record<string, V3> => chain(j, [`fhip${side}`, `fknee${side}`, `fpaw${side}`], [QK.FORE_UP, QK.FORE_LOW], th, -fl);
  const hind = (side: string, th: number, fl: number): Record<string, V3> => chain(j, [`hhip${side}`, `hknee${side}`, `hhock${side}`, `hpaw${side}`], [QK.HIND_UP, QK.HIND_MID, QK.HIND_LOW], th, -fl);
  return { ...j, ...fore("L", at(p, 0), at(p, 1)), ...hind("R", at(p, 0), at(p, 1)), ...fore("R", at(p, 2), at(p, 3)), ...hind("L", at(p, 2), at(p, 3)) };
};
export const frameOf = (u: Unit): ((j: Joints, f: number) => Joints) => (u.rig === QUAD ? quadFrame : bipedFrame);
const turn = (p: V3): V3 => [-at(p, 0), at(p, 1), -at(p, 2)];
function turnShape(s: Shape): Shape {
  if (s.k === "line") return { ...s, a: turn(s.a), b: turn(s.b) };
  if (s.k === "slab") return s.oz === undefined ? s : { ...s, oz: -s.oz };
  if (s.k === "ell") return { ...s, dx: -s.dx, ...(s.dz === undefined ? {} : { dz: -s.dz }) };
  return s;
}
const turnRow = (g: Garment): Garment => ({ ...g, shape: turnShape(g.shape), ...(g.hole === undefined ? {} : { hole: [at(g.hole, 0), at(g.hole, 1), at(g.hole, 2), -at(g.hole, 3)] as const }) });
export function turned(u: Unit): Unit {
  const rig = u.rig;
  const joints = (w: number): Joints => Object.fromEntries(Object.entries(rig.joints(w)).map(([k, v]) => [k, turn(v)]));
  return { ...u, rig: { joints, base: (one) => rig.base(one).map(turnRow) }, rows: u.rows.map(turnRow) };
}
const marked = (a: Sprite, b: Sprite): readonly boolean[] => a.step.map((s, i) => s === 0 && at(b.step, i) !== 0);
// unitView puts side-view eye marks toward +z: on the turned unit they land on the back of the head, so unmark them and mark the mirror of the right view's.
export function leftView(u: Unit): Sprite {
  const t = turned(u);
  const a = unitView(t, "side");
  const back = unitView({ ...t, visor: !t.visor }, "side");
  const wrong = marked(a, back);
  const right = marked(unitView(u, "side"), unitView({ ...u, visor: !u.visor }, "side"));
  const mirror = (i: number): number => i - (i % CELL.w) + CELL.w - 1 - (i % CELL.w);
  const step = a.step.map((s, i) => (at(right, mirror(i)) && at(a.mat, i) !== null ? 0 : at(wrong, i) ? at(back.step, i) : s));
  return { ...a, step };
}
export const view = (u: Unit, facing: Facing): Sprite => (facing === "left" ? leftView(u) : unitView(u, VIEW[facing]));
export function walkSheet(u: Unit): { readonly w: number; readonly h: number; readonly rgba: Uint8Array } {
  const w = CELL.w * FACINGS.length;
  const h = CELL.h * (FRAMES + 1);
  const rgba = new Uint8Array(w * h * 4);
  const cells = [...FACINGS.map((facing) => view(u, facing)), ...FACINGS.flatMap((facing) => Array.from({ length: FRAMES }, (_v, f) => view(pose(u, (j) => frameOf(u)(j, f)), facing)))];
  cells.forEach((sprite, n) => {
    const px = colourise(sprite);
    const x0 = (n % FACINGS.length) * CELL.w;
    const y0 = Math.floor(n / FACINGS.length) * CELL.h;
    for (let y = 0; y < CELL.h; y++) rgba.set(px.subarray(y * CELL.w * 4, (y + 1) * CELL.w * 4), ((y0 + y) * w + x0) * 4);
  });
  return { w, h, rgba };
}
```

### `tools/art-bake/pack.ts` (edited)

The exact diff from `6376f456`:

```diff
diff --git a/tools/art-bake/pack.ts b/tools/art-bake/pack.ts
index b1ed2ea..3cb4412 100644
--- a/tools/art-bake/pack.ts
+++ b/tools/art-bake/pack.ts
@@ -4,7 +4,8 @@ import { join } from "node:path";
 import { fileURLToPath } from "node:url";
 import { bakeOne } from "./bake.ts";
 import { at } from "./blocks.ts";
-import { CELL, unitSheet, VIEWS } from "./body.ts";
+import { CELL } from "./body.ts";
+import { FACINGS, FRAMES, walkSheet } from "./walk.ts";
 import { BLOB47, edgeTile, plainTile, tileRgba, type TileArt } from "./ground.ts";
 import { encodePng } from "./png.ts";
 import { FOLK } from "./recipes/folk.ts";
@@ -16,6 +17,7 @@ export const COLUMNS = 16;
 export const WATER_FRAMES = 8;
 export const WATER_MS = 150;
 export const IDLE_MS = 150;
+export const WALK_MS = 150;
 export type Terrain = { readonly name: string; readonly logic: string; readonly offset: number; readonly variants: readonly string[]; readonly masks: readonly number[]; readonly frames: number };
 export type Clip = { readonly name: string; readonly frames: readonly number[]; readonly ms: readonly number[] };
 export type TileProp = { readonly logic: string; readonly anim?: string };
@@ -92,11 +94,13 @@ function spriteOf(name: string, recipe: string, made: Made): { readonly image: P
   };
 }
 function unitOf(u: (typeof FOLK)[number]): { readonly image: PackImage; readonly row: UnitRow } {
-  const sheet = unitSheet(u);
+  const sheet = walkSheet(u);
   const file = `pack/${u.name}-${PACK_TILE}.png`;
-  const clips = (["down", "up", "right"] as const).map((facing, i) => ({ name: `idle-${facing}`, frames: [i], ms: [IDLE_MS] }));
+  const idle = FACINGS.map((facing, i) => ({ name: `idle-${facing}`, frames: [i], ms: [IDLE_MS] }));
+  const walk = FACINGS.map((facing, i) => ({ name: `walk-${facing}`, frames: Array.from({ length: FRAMES }, (_v, f) => FACINGS.length * (i + 1) + f), ms: Array.from({ length: FRAMES }, () => WALK_MS) }));
+  const clips = [...idle, ...walk];
   const row: UnitRow = {
-    file, kind: "sprite", recipe: "body", name: u.name, from: u.from, w: sheet.w, h: sheet.h, rgbaSha256: sha(sheet.rgba), tile: { w: CELL.w, h: CELL.h }, grid: { columns: VIEWS.length, rows: 1 },
+    file, kind: "sprite", recipe: "body", name: u.name, from: u.from, w: sheet.w, h: sheet.h, rgbaSha256: sha(sheet.rgba), tile: { w: CELL.w, h: CELL.h }, grid: { columns: FACINGS.length, rows: FRAMES + 1 },
     anchor: { x: CELL.foot[0], y: CELL.foot[1], units: "px" }, clips, noMirror: u.noMirror, shadow: [["e", 0, -0.3, 7, 2.4]],
   };
   return { image: { file, w: sheet.w, h: sheet.h, rgba: sheet.rgba }, row };
```

The whole file at `fbd5f21e` (147 lines, git blob `3cb4412f2a2ad9c92344ad62204ea2c48054e1c1`, sha256 `d85c4156d01a33800cfc634704e20fe2c5cb7eaa47adc54c9cfb67fde495c6a5`):

```ts
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { bakeOne } from "./bake.ts";
import { at } from "./blocks.ts";
import { CELL } from "./body.ts";
import { FACINGS, FRAMES, walkSheet } from "./walk.ts";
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
export const WALK_MS = 150;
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
  const sheet = walkSheet(u);
  const file = `pack/${u.name}-${PACK_TILE}.png`;
  const idle = FACINGS.map((facing, i) => ({ name: `idle-${facing}`, frames: [i], ms: [IDLE_MS] }));
  const walk = FACINGS.map((facing, i) => ({ name: `walk-${facing}`, frames: Array.from({ length: FRAMES }, (_v, f) => FACINGS.length * (i + 1) + f), ms: Array.from({ length: FRAMES }, () => WALK_MS) }));
  const clips = [...idle, ...walk];
  const row: UnitRow = {
    file, kind: "sprite", recipe: "body", name: u.name, from: u.from, w: sheet.w, h: sheet.h, rgbaSha256: sha(sheet.rgba), tile: { w: CELL.w, h: CELL.h }, grid: { columns: FACINGS.length, rows: FRAMES + 1 },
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

### `tests/tools/art2b4-walks.test.ts` (new)

The whole file at `fbd5f21e` (146 lines, git blob `ce8cb21f8d141dd424e2393c371cf89ea2c34bf5`, sha256 `a0aaa998d3528a320861db456aba1d1efba93493543589b75438922c3a693f1e`):

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, joints, SK, unitSheet, unitView, VIEWS, type Unit, type V3 } from "../../tools/art-bake/body.ts";
import { buildPack, IDLE_MS, WALK_MS, type UnitRow } from "../../tools/art-bake/pack.ts";
import { QK, quadJoints } from "../../tools/art-bake/quad.ts";
import { FOLK } from "../../tools/art-bake/recipes/folk.ts";
import { WOLF } from "../../tools/art-bake/recipes/wolf.ts";
import { FACINGS, FRAMES, frameOf, HEEL, LIFT, turned, view, walkSheet } from "../../tools/art-bake/walk.ts";

// From the kit's ref/ref-art2b4-walks.py: each unit's walk sheet (4 x 5 cells of 36 x 48) and its 3 idle cells (= unitSheet, the base's pins).
const PINS: Readonly<Record<string, readonly [string, string]>> = {
  knight: ["43bf11f2c4f65437a293b7d532af858527cfedbf0747fed17d59012f608edf7b", "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b"],
  archer: ["34244e88ac5be26bc3eb3d2c34e1caba91e26b4bd8681d1109bd04b7370b2938", "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f"],
  cleric: ["b34c85d00123ac470505373e2434caf8ca9d420cc6833f3691e65bb643bea8a2", "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def"],
  villager: ["0809471278e7cd47029991ba0a48466196bd2d7f241723124207e83a751a84a2", "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc"],
  merchant: ["dece1e145597ce3d48184749d38f8a5d8ae08f64d6bae7c0448ade39b9efb399", "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b"],
  wolf: ["b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396", "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946"],
};
const UNITS: readonly Unit[] = [...FOLK, WOLF];
const SHEETS = new Map(UNITS.map((u) => [u.name, walkSheet(u)]));
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const sheetOf = (u: Unit): { readonly w: number; readonly h: number; readonly rgba: Uint8Array } => {
  const s = SHEETS.get(u.name);
  if (s === undefined) {
    throw new Error(u.name);
  }
  return s;
};
const cellOf = (u: Unit, n: number): Uint8Array => {
  const s = sheetOf(u);
  const out = new Uint8Array(CELL.w * CELL.h * 4);
  for (let y = 0; y < CELL.h; y++) out.set(s.rgba.subarray(((Math.floor(n / 4) * CELL.h + y) * s.w + (n % 4) * CELL.w) * 4, ((Math.floor(n / 4) * CELL.h + y) * s.w + (n % 4 + 1) * CELL.w) * 4), y * CELL.w * 4);
  return out;
};
const rows = (c: Uint8Array, y0: number, y1: number): Uint8Array => c.subarray(y0 * CELL.w * 4, y1 * CELL.w * 4);
const alpha = (c: Uint8Array): boolean[] => Array.from({ length: CELL.w * CELL.h }, (_v, i) => Number(c[i * 4 + 3]) > 0);
const flip = (m: readonly boolean[]): boolean[] => m.map((_b, i) => at(m, i - (i % CELL.w) + CELL.w - 1 - (i % CELL.w)));
const len = (a: V3, b: V3): number => Math.hypot(at(a, 0) - at(b, 0), at(a, 1) - at(b, 1), at(a, 2) - at(b, 2));
const pick = (j: Readonly<Record<string, V3>>, k: string): V3 => {
  const v = j[k];
  if (v === undefined) {
    throw new Error(k);
  }
  return v;
};
const near = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;

test("each unit's walk sheet matches the ref: 4 columns x 5 rows of 36 x 48, its idle cells 0-2 the unchanged unitSheet", () => {
  for (const u of UNITS) {
    const s = sheetOf(u);
    const idle = unitSheet(u);
    const pin = PINS[u.name];
    assert.deepEqual([s.w, s.h, sha(s.rgba), idle.w, idle.h, sha(idle.rgba)], [144, 240, pin?.[0], 108, 48, pin?.[1]], u.name);
    for (let y = 0; y < CELL.h; y++) assert.deepEqual(s.rgba.subarray(y * 144 * 4, (y * 144 + 108) * 4), idle.rgba.subarray(y * 108 * 4, (y + 1) * 108 * 4), `${u.name} idle row ${y}`);
    assert.equal(sha(walkSheet(u).rgba), sha(s.rgba), `${u.name} twice`);
    const colours = new Set(Array.from({ length: s.w * s.h }, (_v, i) => i).filter((i) => Number(s.rgba[i * 4 + 3]) > 0).map((i) => Array.from(s.rgba.subarray(i * 4, i * 4 + 3)).join()));
    assert.ok(colours.size <= (u.name === "cleric" ? 18 : 16), `${u.name}: ${colours.size} colours`);
  }
});

test("a humanoid frame moves the legs only: bone lengths kept, the standing foot on the ground (ankle y 3.2, toe y 1.2), the trailing heel and the swing foot lifted, forward +z, alternating", () => {
  for (const u of FOLK) {
    const rest = joints(u.w);
    assert.deepEqual(u.rig.joints(u.w), rest, u.name);
    for (let f = 0; f < FRAMES; f++) {
      const j = frameOf(u)(rest, f);
      assert.deepEqual(Object.keys(j).sort(), Object.keys(rest).sort());
      for (const k of Object.keys(rest).filter((n) => !/^(hip|knee|ankle|toe)[LR]$/.test(n))) assert.deepEqual(j[k], rest[k], `${u.name} ${f} ${k}`);
      for (const s of ["L", "R"]) {
        const ankle = pick(j, `ankle${s}`);
        assert.ok(near(len(pick(j, `hip${s}`), pick(j, `knee${s}`)), SK.THIGH) && near(len(pick(j, `knee${s}`), ankle), SK.SHIN), `${u.name} ${f} ${s}`);
        assert.ok(near(len(ankle, pick(j, `toe${s}`)), len(pick(rest, `ankle${s}`), pick(rest, `toe${s}`))) && near(at(pick(j, `toe${s}`), 0), at(ankle, 0)));
        const lift = at(s === "L" ? [HEEL, LIFT, 0, 0] : [0, 0, HEEL, LIFT], f);
        assert.ok(near(at(ankle, 1), SK.ANKLE_Y + lift) && near(at(pick(j, `toe${s}`), 1), 1.2 + lift), `${u.name} ${f} ${s} ground`);
      }
      const lead = at(pick(j, "ankleR"), 2) - at(pick(j, "ankleL"), 2);
      assert.ok(at([lead > 8, lead > 2 && lead < 8, lead < -6, lead < -2 && lead > -6], f), `${u.name} ${f} stride`);
    }
  }
});

test("the Wolf trots: the front-left with the hind-right, every QK bone length kept, the body, head and tail still", () => {
  const rest = quadJoints(WOLF.w);
  const legs = (s: string): [string, string, number][] => [[`fhip${s}`, `fknee${s}`, QK.FORE_UP], [`fknee${s}`, `fpaw${s}`, QK.FORE_LOW], [`hhip${s}`, `hknee${s}`, QK.HIND_UP], [`hknee${s}`, `hhock${s}`, QK.HIND_MID], [`hhock${s}`, `hpaw${s}`, QK.HIND_LOW]];
  for (let f = 0; f < FRAMES; f++) {
    const j = frameOf(WOLF)(rest, f);
    for (const k of Object.keys(rest).filter((n) => !/^(f|h)(knee|paw|hock)[LR]$/.test(n))) assert.deepEqual(j[k], rest[k], `${f} ${k}`);
    for (const [a, b, l] of [...legs("L"), ...legs("R")]) assert.ok(near(len(pick(j, a), pick(j, b)), l), `${f} ${a}-${b}`);
    const up = (k: string): number => at(pick(j, k), 1) - at(pick(rest, k), 1);
    const ahead = (k: string): number => at(pick(j, k), 2) - at(pick(rest, k), 2);
    const want = [ahead("fpawL") > 1 && ahead("hpawR") > 1 && ahead("fpawR") < -1 && ahead("hpawL") < -1, up("fpawR") > 1 && up("hpawL") > 1 && near(up("fpawL"), 0) && near(up("hpawR"), 0), ahead("fpawR") > 1 && ahead("hpawL") > 1 && ahead("fpawL") < -1 && ahead("hpawR") < -1, up("fpawL") > 1 && up("hpawR") > 1 && near(up("fpawR"), 0) && near(up("hpawL"), 0)];
    assert.ok(at(want, f), `the Wolf frame ${f}`);
  }
});

test("under the still robe: above row 41 each humanoid walk cell is its idle cell (no arm, orb, book or hat moves), no thigh or shin shows, and every unit's 4 walk frames per facing differ from each other and from the stand", () => {
  const marked = (u: Unit): Unit => ({ ...u, rig: { ...u.rig, base: (one) => u.rig.base(one).map((g) => (g.name === "thigh" || g.name === "shin" ? { ...g, ramp: "chimney:3" } : g)) } });
  for (const u of FOLK) {
    for (let r = 1; r <= FRAMES; r++) {
      for (let f = 0; f < FRAMES; f++) {
        const c = cellOf(u, r * 4 + f);
        assert.deepEqual(rows(c, 0, 41), rows(cellOf(u, r - 1), 0, 41), `${u.name} ${at(FACINGS, r - 1)} ${f}`);
        const m = marked(u);
        const posed = { ...m, rig: { ...m.rig, joints: (w: number) => frameOf(u)(m.rig.joints(w), f) } };
        assert.equal(view(posed, at(FACINGS, r - 1)).mat.filter((k) => k === "chimney").length, 0, `${u.name} ${at(FACINGS, r - 1)} ${f}: a leg pokes out`);
      }
    }
  }
  for (const u of UNITS) {
    for (let r = 1; r <= FRAMES; r++) {
      const steps = new Set(Array.from({ length: FRAMES }, (_v, f) => sha(cellOf(u, r * 4 + f))));
      assert.ok(steps.size === FRAMES && !steps.has(sha(cellOf(u, r - 1))), `${u.name} ${at(FACINGS, r - 1)}: a frozen or repeated walk frame`);
    }
  }
});

test("the left is authored, not flipped: cell 3 and walk-left are the side cells' mirror in shape with their own light, and the turn undoes itself", () => {
  for (const u of UNITS) {
    for (const [l, r] of [[3, 2], ...Array.from({ length: FRAMES }, (_v, f) => [16 + f, 12 + f])] as const) {
      assert.deepEqual(alpha(cellOf(u, l)), flip(alpha(cellOf(u, r))), `${u.name} ${l}`);
    }
    const flipped = new Uint8Array(CELL.w * CELL.h * 4);
    const side = cellOf(u, 2);
    for (let i = 0; i < CELL.w * CELL.h; i++) flipped.set(side.subarray((i - (i % CELL.w) + CELL.w - 1 - (i % CELL.w)) * 4, (i - (i % CELL.w) + CELL.w - (i % CELL.w)) * 4), i * 4);
    assert.notDeepEqual(cellOf(u, 3), flipped, `${u.name}: not a pixel flip`);
    for (const v of VIEWS) assert.deepEqual(unitView(turned(turned(u)), v), unitView(u, v), `${u.name} ${v}`);
  }
});

test("the pack: each unit row is a 4 x 5 sheet, idle clips per facing (idle-left on cell 3), 4-frame walk clips at WALK_MS, noMirror unchanged", () => {
  const units = buildPack().rows.slice(4, 10) as UnitRow[];
  assert.deepEqual([IDLE_MS, WALK_MS, FACINGS, FRAMES], [150, 150, ["down", "up", "right", "left"], 4]);
  assert.deepEqual(units.map((r) => [r.name, r.w, r.h, r.rgbaSha256, r.noMirror]), UNITS.map((u) => [u.name, 144, 240, PINS[u.name]?.[0], u.noMirror]));
  for (const r of units) {
    assert.deepEqual([r.tile, r.grid, r.anchor], [{ w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }]);
    assert.deepEqual(r.clips, [...FACINGS.map((f, i) => ({ name: `idle-${f}`, frames: [i], ms: [150] })), ...FACINGS.map((f, i) => ({ name: `walk-${f}`, frames: [0, 1, 2, 3].map((k) => 4 * i + 4 + k), ms: [150, 150, 150, 150] }))]);
  }
});

test("bad walk data throws and names the joint: a humanoid without a hip, a Wolf without a paw", () => {
  const drop = (j: Readonly<Record<string, V3>>, k: string): Readonly<Record<string, V3>> => Object.fromEntries(Object.entries(j).filter(([n]) => n !== k));
  assert.throws(() => frameOf(at(FOLK, 0))(drop(joints(1), "hipR"), 0), /^Error: art-bake: walk has no joint "hipR"$/);
  assert.throws(() => frameOf(WOLF)(drop(quadJoints(1), "hpawL"), 0), /^Error: art-bake: walk has no joint "hpawL"$/);
});
```

### `tests/tools/art2b2-folk.test.ts` (edited)

The exact diff from `6376f456`:

```diff
diff --git a/tests/tools/art2b2-folk.test.ts b/tests/tools/art2b2-folk.test.ts
index 575be71..82c655c 100644
--- a/tests/tools/art2b2-folk.test.ts
+++ b/tests/tools/art2b2-folk.test.ts
@@ -8,6 +8,7 @@ import { buildPack, type UnitRow } from "../../tools/art-bake/pack.ts";
 import { PALETTE } from "../../tools/art-bake/palette.ts";
 import { ARCHER, CLERIC, FOLK, KNIGHT, MERCHANT, VILLAGER } from "../../tools/art-bake/recipes/folk.ts";
 import { colourise } from "../../tools/art-bake/sprite.ts";
+import { walkSheet } from "../../tools/art-bake/walk.ts";
 
 // From the kit's ref/ref-art2b2.py: each unit's idle sheet (front, back, side cells), RGBA sha256, and the 5 sheets as one black-fill silhouette sheet.
 const PINS: Readonly<Record<string, string>> = {
@@ -95,13 +96,13 @@ test("the 5 silhouettes read apart: the black-fill sheet matches the ref and eve
   }
 });
 
-test("the pack appends the 5 idle sheets after the house: one file each, 3 cells, the foot anchor, 1-frame idle clips per view, noMirror", () => {
+test("the pack appends the 5 walk sheets after the house: one file each, 4 x 5 cells, the foot anchor, idle and walk clips per facing, noMirror", () => {
   const { images, rows: all } = buildPack();
   const units = all.slice(4, 9) as UnitRow[];
-  assert.deepEqual(units.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256, r.noMirror, r.from]), FOLK.map((u) => [`pack/${u.name}-32.png`, u.name, "body", 108, 48, PINS[u.name], u.noMirror, u.from]));
+  assert.deepEqual(units.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256, r.noMirror, r.from]), FOLK.map((u) => [`pack/${u.name}-32.png`, u.name, "body", 144, 240, sha(walkSheet(u).rgba), u.noMirror, u.from]));
   for (const r of units) {
-    assert.deepEqual([r.kind, r.tile, r.grid, r.anchor, r.shadow], ["sprite", { w: 36, h: 48 }, { columns: 3, rows: 1 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
-    assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }]);
+    assert.deepEqual([r.kind, r.tile, r.grid, r.anchor, r.shadow], ["sprite", { w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
+    assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }, { name: "idle-left", frames: [3], ms: [150] }, { name: "walk-down", frames: [4, 5, 6, 7], ms: [150, 150, 150, 150] }, { name: "walk-up", frames: [8, 9, 10, 11], ms: [150, 150, 150, 150] }, { name: "walk-right", frames: [12, 13, 14, 15], ms: [150, 150, 150, 150] }, { name: "walk-left", frames: [16, 17, 18, 19], ms: [150, 150, 150, 150] }]);
   }
   assert.deepEqual([images.length, FOLK.map((u) => u.from)], [10, ["knight5 (ART1d3)", "new (UX)", "new (UX)", "boy (ART1d3)", "farmer (ART1d3)"]]);
 });
```

The whole file at `fbd5f21e` (113 lines, git blob `82c655cd03efeba96d0150515e37b6a84ab324ea`, sha256 `ffd412ac3f8e5c98c4f5e005a455f2bcf7d09bccca88afefe7ffc1f87cef0f90`):

```ts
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
import { walkSheet } from "../../tools/art-bake/walk.ts";

// From the kit's ref/ref-art2b2.py: each unit's idle sheet (front, back, side cells), RGBA sha256, and the 5 sheets as one black-fill silhouette sheet.
const PINS: Readonly<Record<string, string>> = {
  knight: "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b",
  archer: "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f",
  cleric: "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def",
  villager: "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc",
  merchant: "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b",
};
const SILHOUETTES = "508a558f047424556cf20bbfd4a30539d536fdd183030fd90f59378c7b9393a3";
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
    assert.ok(used.size <= (u === CLERIC ? 18 : 16) && [...used].every((h) => all.has(h)), `${u.name}: ${used.size} colours (the Cleric 18 for its glow orb only, UX look r4 §2)`);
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
    assert.equal(mirrored, u === KNIGHT || u === VILLAGER, `${u.name} symmetric`);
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

test("the pack appends the 5 walk sheets after the house: one file each, 4 x 5 cells, the foot anchor, idle and walk clips per facing, noMirror", () => {
  const { images, rows: all } = buildPack();
  const units = all.slice(4, 9) as UnitRow[];
  assert.deepEqual(units.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256, r.noMirror, r.from]), FOLK.map((u) => [`pack/${u.name}-32.png`, u.name, "body", 144, 240, sha(walkSheet(u).rgba), u.noMirror, u.from]));
  for (const r of units) {
    assert.deepEqual([r.kind, r.tile, r.grid, r.anchor, r.shadow], ["sprite", { w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
    assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }, { name: "idle-left", frames: [3], ms: [150] }, { name: "walk-down", frames: [4, 5, 6, 7], ms: [150, 150, 150, 150] }, { name: "walk-up", frames: [8, 9, 10, 11], ms: [150, 150, 150, 150] }, { name: "walk-right", frames: [12, 13, 14, 15], ms: [150, 150, 150, 150] }, { name: "walk-left", frames: [16, 17, 18, 19], ms: [150, 150, 150, 150] }]);
  }
  assert.deepEqual([images.length, FOLK.map((u) => u.from)], [10, ["knight5 (ART1d3)", "new (UX)", "new (UX)", "boy (ART1d3)", "farmer (ART1d3)"]]);
});

test("non-pond edge tiles have one frame (ART2b1 kit review carry)", () => {
  for (const kind of ["path", "stone", "rock"] as const) assert.throws(() => edgeTile(kind, 255, 32, 1), new RegExp(`^Error: art-bake: ${kind} edges have one frame, not frame 1$`));
  assert.doesNotThrow(() => edgeTile("pond", 255, 32, 1));
});
```

### `tests/tools/art2b3-wolf.test.ts` (edited)

The exact diff from `6376f456`:

```diff
diff --git a/tests/tools/art2b3-wolf.test.ts b/tests/tools/art2b3-wolf.test.ts
index 9501e77..7a4f24c 100644
--- a/tests/tools/art2b3-wolf.test.ts
+++ b/tests/tools/art2b3-wolf.test.ts
@@ -9,6 +9,7 @@ import { QK, quadJoints } from "../../tools/art-bake/quad.ts";
 import { FOLK, MERCHANT } from "../../tools/art-bake/recipes/folk.ts";
 import { WOLF } from "../../tools/art-bake/recipes/wolf.ts";
 import { colourise } from "../../tools/art-bake/sprite.ts";
+import { walkSheet } from "../../tools/art-bake/walk.ts";
 
 // From the kit's ref/ref-art2b3.py: the Wolf's idle sheet (front, back, side cells) and the 6 sheets as one black-fill silhouette sheet.
 const PIN = "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946";
@@ -85,14 +86,14 @@ test("the 6 silhouettes read apart: the black-fill sheet matches the ref and the
   }
 });
 
-test("the pack appends the Wolf after the 5 humanoids with the same unit row: one file, 3 cells, the foot anchor, the format facings, mirrorable", () => {
+test("the pack appends the Wolf after the 5 humanoids with the same unit row: one file, 4 x 5 cells, the foot anchor, the format facings, mirrorable", () => {
   const { images, rows } = buildPack();
   assert.deepEqual([images.length, rows.slice(4, 9).map((r) => r.file)], [10, FOLK.map((u) => `pack/${u.name}-32.png`)]);
   const r = at(rows, 9) as UnitRow;
   assert.deepEqual(Object.keys(r), ["file", "kind", "recipe", "name", "from", "w", "h", "rgbaSha256", "tile", "grid", "anchor", "clips", "noMirror", "shadow"]);
-  assert.deepEqual([r.file, r.kind, r.recipe, r.name, r.from, r.w, r.h, r.rgbaSha256, r.noMirror], ["pack/wolf-32.png", "sprite", "body", "wolf", "new (UX)", 108, 48, PIN, false]);
-  assert.deepEqual([r.tile, r.grid, r.anchor, r.shadow], [{ w: 36, h: 48 }, { columns: 3, rows: 1 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
-  assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }]);
+  assert.deepEqual([r.file, r.kind, r.recipe, r.name, r.from, r.w, r.h, r.rgbaSha256, r.noMirror], ["pack/wolf-32.png", "sprite", "body", "wolf", "new (UX)", 144, 240, sha(walkSheet(WOLF).rgba), false]);
+  assert.deepEqual([r.tile, r.grid, r.anchor, r.shadow], [{ w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
+  assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }, { name: "idle-left", frames: [3], ms: [150] }, { name: "walk-down", frames: [4, 5, 6, 7], ms: [150, 150, 150, 150] }, { name: "walk-up", frames: [8, 9, 10, 11], ms: [150, 150, 150, 150] }, { name: "walk-right", frames: [12, 13, 14, 15], ms: [150, 150, 150, 150] }, { name: "walk-left", frames: [16, 17, 18, 19], ms: [150, 150, 150, 150] }]);
 });
 
 test("bad Wolf data throws and names the row: an unknown joint, a rig with no head, a bad ramp", () => {
```

The whole file at `fbd5f21e` (114 lines, git blob `7a4f24cb71e9423ef58b9d69f5b90f2c5c371bc3`, sha256 `1745292d74b80e2db8dd97473a7e0a68b0890889ad3f2137def531a893d0a8b0`):

```ts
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
import { walkSheet } from "../../tools/art-bake/walk.ts";

// From the kit's ref/ref-art2b3.py: the Wolf's idle sheet (front, back, side cells) and the 6 sheets as one black-fill silhouette sheet.
const PIN = "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946";
const SILHOUETTES6 = "35332cb833781991a8573bb2c2ae38110ad1c26245e72b08b6124647b78d3a6b";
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

test("the pack appends the Wolf after the 5 humanoids with the same unit row: one file, 4 x 5 cells, the foot anchor, the format facings, mirrorable", () => {
  const { images, rows } = buildPack();
  assert.deepEqual([images.length, rows.slice(4, 9).map((r) => r.file)], [10, FOLK.map((u) => `pack/${u.name}-32.png`)]);
  const r = at(rows, 9) as UnitRow;
  assert.deepEqual(Object.keys(r), ["file", "kind", "recipe", "name", "from", "w", "h", "rgbaSha256", "tile", "grid", "anchor", "clips", "noMirror", "shadow"]);
  assert.deepEqual([r.file, r.kind, r.recipe, r.name, r.from, r.w, r.h, r.rgbaSha256, r.noMirror], ["pack/wolf-32.png", "sprite", "body", "wolf", "new (UX)", 144, 240, sha(walkSheet(WOLF).rgba), false]);
  assert.deepEqual([r.tile, r.grid, r.anchor, r.shadow], [{ w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
  assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }, { name: "idle-left", frames: [3], ms: [150] }, { name: "walk-down", frames: [4, 5, 6, 7], ms: [150, 150, 150, 150] }, { name: "walk-up", frames: [8, 9, 10, 11], ms: [150, 150, 150, 150] }, { name: "walk-right", frames: [12, 13, 14, 15], ms: [150, 150, 150, 150] }, { name: "walk-left", frames: [16, 17, 18, 19], ms: [150, 150, 150, 150] }]);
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
  const coat = (notch: { notch?: number }): Unit => ({ ...MERCHANT, rows: MERCHANT.rows.map((g) => (g.name === "coat" && g.shape.k === "slab" ? { ...g, shape: { ...g.shape, gap: 2.6, ...notch } } : g)) });
  assert.deepEqual(unitView(coat({ notch: 0 }), "front").step, unitView(coat({}), "front").step);
  assert.notDeepEqual(unitView(coat({ notch: 1 }), "front").step, unitView(coat({}), "front").step);
  for (const view of ["back", "side"] as const) assert.deepEqual(unitView(coat({}), view).step, unitView(MERCHANT, view).step, `the gap is front-only: ${view}`);
});
```

### `tests/tools/art2-robe-family.test.ts` (edited)

The exact diff from `6376f456`:

```diff
diff --git a/tests/tools/art2-robe-family.test.ts b/tests/tools/art2-robe-family.test.ts
index 68f0ec2..376fa79 100644
--- a/tests/tools/art2-robe-family.test.ts
+++ b/tests/tools/art2-robe-family.test.ts
@@ -21,7 +21,6 @@ const SILHOUETTES = "508a558f047424556cf20bbfd4a30539d536fdd183030fd90f59378c7b9
 const SILHOUETTES6 = "35332cb833781991a8573bb2c2ae38110ad1c26245e72b08b6124647b78d3a6b";
 // The base's pack PNGs this step leaves alone (sha256 of the file bytes).
 const KEPT: Readonly<Record<string, string>> = {
-  "wolf-32.png": "d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f",
   "house-red-32.png": "4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c",
   "ground-32.png": "1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94",
   "oak-400-32.png": "07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140",
@@ -226,7 +225,7 @@ test("palette: each humanoid at most 16 colours (the Cleric 18, for its glow:2 o
   assert.equal(/#[0-9a-fA-F]{3,8}\b/.test(readFileSync(new URL("../../tools/art-bake/recipes/folk.ts", import.meta.url), "utf8")), false);
 });
 
-test("the Wolf, the house, the ground and the two oaks keep the base's pack PNGs byte for byte", () => {
+test("the house, the ground and the two oaks keep the base's pack PNGs byte for byte", () => {
   for (const [file, want] of Object.entries(KEPT)) assert.equal(sha(readFileSync(new URL(`../../tools/art-bake/pack/${file}`, import.meta.url))), want, file);
 });
 
```

The whole file at `fbd5f21e` (250 lines, git blob `376fa792d26ddf25fb0be1f8020b432c48b1e2c2`, sha256 `ea9236eeaade73d7759ed0c6c3d70bce3702521c82c9fb41fdd51b89bf083d5e`):

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { BIPED, CELL, joints, mannequin, SK, unitSheet, unitView, VIEWS, type Garment, type Unit, type View } from "../../tools/art-bake/body.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { CLERIC, FOLK, MERCHANT, VILLAGER } from "../../tools/art-bake/recipes/folk.ts";
import { WOLF } from "../../tools/art-bake/recipes/wolf.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art2-robe-family.py: each humanoid's idle sheet (front, back, side cells) in the robe family (UX §2, the CEO's 13:23 line).
const PINS: Readonly<Record<string, string>> = {
  knight: "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b",
  archer: "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f",
  cleric: "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def",
  villager: "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc",
  merchant: "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b",
};
const SILHOUETTES = "508a558f047424556cf20bbfd4a30539d536fdd183030fd90f59378c7b9393a3";
const SILHOUETTES6 = "35332cb833781991a8573bb2c2ae38110ad1c26245e72b08b6124647b78d3a6b";
// The base's pack PNGs this step leaves alone (sha256 of the file bytes).
const KEPT: Readonly<Record<string, string>> = {
  "house-red-32.png": "4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c",
  "ground-32.png": "1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94",
  "oak-400-32.png": "07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140",
  "oak-417-32.png": "fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d",
};
// Each humanoid's one tell (UX §2): its rows, none for the Knight.
const TELLS: Readonly<Record<string, readonly string[]>> = { knight: [], archer: ["hood", "hoodtip"], cleric: ["orb"], villager: ["brim", "hat"], merchant: ["pages", "spine", "cover"] };
const FLOATS: Readonly<Record<string, readonly string[]>> = { knight: [], archer: [], cleric: ["orb"], villager: [], merchant: ["pages", "spine", "cover"] };
const COATS = ["surcoat", "cloak", "robe", "tunic", "coat"];
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const steps = (ramp: string): string[] => at(Object.entries(PALETTE.ramps).filter(([n]) => n === ramp.split(":")[0]), 0)[1].map((h) => h.toLowerCase());
const xs = Array.from({ length: CELL.w }, (_v, x) => x);
const ys = Array.from({ length: CELL.h }, (_v, y) => y);
const without = (u: Unit, names: readonly string[], base: readonly string[] = []): Unit => ({ ...u, rows: u.rows.filter((g) => !names.includes(g.name)), rig: { joints, base: (v) => mannequin(v).filter((g) => !base.includes(g.name)) } });
const only = (u: Unit, keep: (g: Garment) => boolean, base: readonly string[]): Unit => ({ ...u, rows: u.rows.filter(keep), rig: { joints, base: (v) => mannequin(v).filter((g) => base.includes(g.name)) } });
const floats = (u: Unit): readonly string[] => at(Object.entries(FLOATS).filter(([n]) => n === u.name), 0)[1];
const coat = (u: Unit): Garment => at(u.rows.filter((g) => COATS.includes(g.name)), 0);

// A 1x cell as hex per pixel ("" when empty).
function cell(u: Unit, view: View): { readonly px: (x: number, y: number) => string; readonly on: (x: number, y: number) => boolean; readonly width: (y: number) => number } {
  const rgba = colourise(unitView(u, view));
  const px = (x: number, y: number): string => (x < 0 || y < 0 || x >= CELL.w || y >= CELL.h || rgba[(y * CELL.w + x) * 4 + 3] === 0 ? "" : hex(rgba, y * CELL.w + x));
  const on = (x: number, y: number): boolean => px(x, y) !== "";
  return { px, on, width: (y) => xs.filter((x) => on(x, y)).length };
}

// The pixels where two renders differ, and whether they form one 8-connected blob.
function diff(a: Unit, b: Unit, view: View): readonly (readonly [number, number])[] {
  const p = cell(a, view);
  const q = cell(b, view);
  return ys.flatMap((y) => xs.filter((x) => p.px(x, y) !== q.px(x, y)).map((x) => [x, y] as const));
}
function blobs(pts: readonly (readonly [number, number])[]): number {
  const left = new Set(pts.map(([x, y]) => `${x},${y}`));
  let n = 0;
  for (const p of pts) {
    if (!left.has(`${p[0]},${p[1]}`)) continue;
    n++;
    const todo = [p];
    left.delete(`${p[0]},${p[1]}`);
    while (todo.length > 0) {
      const [x, y] = at(todo, todo.length - 1);
      todo.pop();
      for (const [dx, dy] of [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]] as const) {
        const k = `${x + dx},${y + dy}`;
        if (!left.has(k)) continue;
        left.delete(k);
        todo.push([x + dx, y + dy]);
      }
    }
  }
  return n;
}

test("the stills hang on the current mannequin: body.ts, skeleton5, each unit's w, source, visor, noMirror and rig unchanged; the robe-family sheets match the ref", () => {
  const body = readFileSync(new URL("../../tools/art-bake/body.ts", import.meta.url));
  assert.equal(createHash("sha1").update(`blob ${body.length}\0`).update(body).digest("hex"), "4977e22cad7ab3a146442c6eca93aadbef3cdef6", "body.ts is the base's blob");
  assert.deepEqual(SK, { THIGH: 6.9, SHIN: 6.9, UPPER: 6.8, FORE: 6.6, HIP_W: 4.4, SH_W: 10.2, ANKLE_Y: 3.2 });
  assert.deepEqual(FOLK.map((u) => [u.name, u.w, u.from, u.skin, u.visor, u.noMirror, u.rig === BIPED]), [
    ["knight", 1, "knight5 (ART1d3)", "skin:4", true, true, true],
    ["archer", 0.9, "new (UX)", "skin:4", false, true, true],
    ["cleric", 0.88, "new (UX)", "skin:4", false, true, true],
    ["villager", 0.82, "boy (ART1d3)", "skin:4", false, false, true],
    ["merchant", 0.95, "farmer (ART1d3)", "skin:4", false, false, true],
  ]);
  for (const u of FOLK) {
    const sheet = unitSheet(u);
    assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PINS[u.name]], u.name);
  }
});

test("UX §2, every view at 1x: one covering garment to the ankles; the mannequin's thighs, shins and arms are hidden under it, and only the feet show below the hem", () => {
  for (const u of FOLK) {
    assert.equal(u.rows.filter((g) => COATS.includes(g.name)).length, 1, `${u.name}: one covering garment`);
    assert.equal(coat(u).layer, "outer", `${u.name}: the garment on the outer layer`);
    assert.ok(u.rows.every((g) => g.layer !== "held"), `${u.name}: nothing held`);
    for (const view of VIEWS) {
      const full = cell(u, view);
      assert.deepEqual(diff(u, without(u, [], ["thigh", "shin"]), view), [], `${u.name} ${view}: no thigh or shin pixel shows`);
      assert.deepEqual(diff(u, without(u, [], ["upper", "fore"]), view), [], `${u.name} ${view}: no arm pixel shows`);
      const bare = cell(without(u, ["boots"], ["foot"]), view);
      const hem = Math.max(...ys.filter((y) => xs.some((x) => bare.on(x, y))));
      assert.ok(hem >= 44 && hem <= 45, `${u.name} ${view}: the hem's last row ${hem}`);
      assert.ok(ys.some((y) => y > hem && xs.some((x) => full.on(x, y))), `${u.name} ${view}: the feet show below the hem`);
    }
  }
});

test("UX's neck rule on every humanoid, front, back and side at 1x: the garment touches the chin, at most 1 px of neck skin, no dark block, no yoke line, and (front, back) an opening no wider than the jaw with shoulders that slope up", () => {
  for (const u of FOLK) {
    const ramp = steps(coat(u).ramp);
    const skin = steps(u.skin);
    for (const view of VIEWS) {
      const bare = without(u, [...floats(u), "quiver", "pauldrons"]);
      const full = cell(bare, view);
      const head = cell(only(u, () => false, ["head"]), view);
      const chin = Math.max(...ys.filter((y) => head.on(17, y) && y < 20)) - 1;
      const jaw = xs.filter((x) => head.on(x, chin));
      assert.equal(chin, 13, `${u.name} ${view}: the chin row`);
      for (const x of jaw) assert.ok(ramp.includes(full.px(x, chin + 1)), `${u.name} ${view}: the garment touches the chin at x ${x}`);
      let neck = 0;
      for (let y = chin + 1; y <= chin + 4; y++) {
        for (let x = 13; x <= 22; x++) neck += skin.includes(full.px(x, y)) ? 1 : 0;
        for (let x = 13; x <= 22; x++) {
          const yoke = full.px(x, y) === at(ramp, 0) && ramp.includes(full.px(x - 1, y)) && ramp.includes(full.px(x + 1, y)) && ramp.slice(1).includes(full.px(x, y - 1));
          assert.equal(yoke, false, `${u.name} ${view}: a second outline inside the garment at (${x}, ${y})`);
        }
      }
      assert.ok(neck <= 1, `${u.name} ${view}: ${neck} px of neck skin under the chin`);
      if (view === "side") continue;
      assert.ok(full.width(chin + 1) <= jaw.length + 2, `${u.name} ${view}: the neckline row is ${full.width(chin + 1)} px for a ${jaw.length} px jaw`);
      for (let y = chin + 2; y <= chin + 3; y++) assert.ok(full.width(y) > full.width(y - 1), `${u.name} ${view}: row ${y} wider than row ${y - 1}`);
    }
  }
});

test("UX §2's tells, one each and not stacked: the Archer's hood, the Villager's pointed hat, the Merchant's book, the Cleric's orb, none for the Knight", () => {
  const names = (u: Unit): string[] => u.rows.map((g) => g.name);
  for (const u of FOLK) {
    const tells = at(Object.entries(TELLS).filter(([n]) => n === u.name), 0)[1];
    assert.ok(tells.every((t) => names(u).includes(t)), `${u.name}: its tell's rows`);
    const others = Object.entries(TELLS).filter(([n]) => n !== u.name).flatMap(([, t]) => t).filter((t) => t !== "brim");
    assert.deepEqual(names(u).filter((n) => others.includes(n)), [], `${u.name}: no other unit's tell`);
  }
  assert.deepEqual(FOLK.map((u) => names(u).filter((n) => ["orb", "pages", "spine", "cover"].includes(n)).length), [0, 0, 1, 0, 9], "one orb (the Cleric), one book (the Merchant)");
});

test("the Villager's magic hat at 1x: a rising point above the skull, wider than the skull at the brim, part of the head's silhouette (not the Archer's hood, not the Merchant's brim)", () => {
  for (const view of VIEWS) {
    const hat = cell(VILLAGER, view);
    const skull = cell(without(VILLAGER, ["brim", "hat"]), view);
    const top = (c: ReturnType<typeof cell>): number => Math.min(...ys.filter((y) => xs.some((x) => c.on(x, y))));
    assert.ok(top(skull) - top(hat) >= 3, `${view}: the hat rises ${top(skull) - top(hat)} rows over the skull`);
    assert.ok(hat.width(top(hat)) <= 3, `${view}: a point, ${hat.width(top(hat))} px at the tip`);
    for (let y = top(hat); y < top(skull); y++) assert.ok(hat.width(y + 1) >= hat.width(y), `${view}: the hat widens down at row ${y + 1}`);
    const brim = Math.max(...ys.filter((y) => y < 12).map((y) => hat.width(y)));
    const head = Math.max(...ys.filter((y) => y < 16).map((y) => skull.width(y)));
    assert.ok(brim > head, `${view}: the brim ${brim} px over a ${head} px skull`);
    assert.ok(brim < Math.max(...ys.filter((y) => y < 12).map((y) => cell(MERCHANT, view).width(y))), `${view}: narrower than the Merchant's brim`);
    assert.equal(blobs(ys.flatMap((y) => xs.filter((x) => hat.on(x, y) && y < 16).map((x) => [x, y] as const))), 1, `${view}: the hat joins the head`);
  }
});

test("the floating book and orb, front, back and side at 1x: one blob each, 1-2 px off the body beside the shoulder, inside the 36 x 48 cell, static rows on existing shapes with no cast and no * joint", () => {
  for (const u of FOLK) {
    const rows = u.rows.filter((g) => floats(u).includes(g.name));
    assert.ok(rows.every((g) => g.layer === "hat" && g.cast !== true && g.face === undefined && g.hole === undefined && (g.shape.k === "line" || (g.shape.k === "ell" && !g.shape.at.endsWith("*")))), `${u.name}: hat-layer rows, no cast, one side`);
    if (rows.length === 0) continue;
    for (const view of VIEWS) {
      const pts = diff(u, without(u, floats(u)), view);
      const body = cell(without(u, floats(u)), view);
      assert.equal(blobs(pts), 1, `${u.name} ${view}: one blob`);
      const bx = pts.map(([x]) => x);
      const by = pts.map(([, y]) => y);
      assert.ok(Math.min(...bx) >= 1 && Math.max(...bx) <= CELL.w - 2 && Math.min(...by) >= 1, `${u.name} ${view}: inside the cell with its outline`);
      assert.ok(Math.min(...by) >= 8 && Math.max(...by) <= 16, `${u.name} ${view}: beside the shoulder, rows ${Math.min(...by)}-${Math.max(...by)}`);
      assert.ok(Math.max(...bx) < 13 || Math.min(...bx) > 22, `${u.name} ${view}: beside the head, not over it`);
      let gap = 99;
      for (const [x, y] of pts) {
        for (const yy of ys) gap = Math.min(gap, ...xs.filter((xx) => body.on(xx, yy)).map((xx) => Math.max(Math.abs(xx - x), Math.abs(yy - y)) - 1));
      }
      assert.ok(gap >= 1 && gap <= 2, `${u.name} ${view}: ${gap} px off the body`);
    }
  }
  for (const view of VIEWS) {
    const book = cell(MERCHANT, view);
    const pts = diff(MERCHANT, without(MERCHANT, floats(MERCHANT)), view);
    const has = (ramp: string, from: number) => (x: number, y: number): boolean => pts.some(([px, py]) => px === x && py === y) && steps(ramp).slice(from).includes(book.px(x, y));
    const page = has("straw:4", 2);
    const cover = has("pants:3", 0);
    const pages = pts.filter(([x, y]) => page(x, y));
    assert.ok(pages.length >= 12 && pts.filter(([x, y]) => cover(x, y)).length >= 12, `${view}: light pages and a dark cover`);
    assert.ok(pts.some(([x, y]) => cover(x, y) && page(x - 1, y) && page(x + 1, y)), `${view}: a dark spine between two pages`);
    assert.ok(pages.every(([x, y]) => ys.some((yy) => yy > y && cover(x, yy))), `${view}: the cover under every page`);
    const top = Math.min(...pages.map(([, y]) => y));
    const tops = pages.filter(([, y]) => y === top).map(([x]) => x);
    assert.ok(Math.max(...tops) - Math.min(...tops) + 1 > tops.length, `${view}: the two pages rise apart at the top (not one rectangle)`);
  }
  for (const view of VIEWS) {
    const orb = cell(CLERIC, view);
    const pts = diff(CLERIC, without(CLERIC, ["orb"]), view);
    assert.ok(pts.length >= 17 && pts.every(([x, y]) => steps("glow").includes(orb.px(x, y))), `${view}: the orb a lit glow circle, not a plus (UX look r4 §2, B)`);
  }
});

test("palette: each humanoid at most 16 colours (the Cleric 18, for its glow:2 orb only), from palette.json's ramps; folk.ts names ramps and holds no colour literal", () => {
  const all = new Set(Object.values(PALETTE.ramps).flatMap((r) => r.map((h) => h.toLowerCase())));
  const colours = (u: Unit): Set<string> => {
    const rgba = unitSheet(u).rgba;
    return new Set(Array.from({ length: rgba.length / 4 }, (_v, i) => i).filter((i) => rgba[i * 4 + 3] !== 0).map((i) => hex(rgba, i)));
  };
  for (const u of FOLK) {
    const used = colours(u);
    // UX look r4 §2: the one exception. A lone glow circle bakes its outline, core shade and empty-neighbour step-0 halo, so the Cleric's orb adds glow steps.
    const rest = u === CLERIC ? colours(without(u, ["orb"])) : used;
    assert.ok(rest.size <= 16 && used.size <= (u === CLERIC ? 18 : 16), `${u.name}: ${used.size} colours`);
    assert.ok([...used].every((h) => rest.has(h) || steps("glow").includes(h)), `${u.name}: only the orb's glow steps over 16`);
    assert.ok([...used].every((h) => all.has(h)), `${u.name}: palette colours`);
    assert.ok(u.rows.every((g) => Object.keys(PALETTE.ramps).includes(at(g.ramp.split(":"), 0))), `${u.name}: existing ramps`);
  }
  assert.equal(/#[0-9a-fA-F]{3,8}\b/.test(readFileSync(new URL("../../tools/art-bake/recipes/folk.ts", import.meta.url), "utf8")), false);
});

test("the house, the ground and the two oaks keep the base's pack PNGs byte for byte", () => {
  for (const [file, want] of Object.entries(KEPT)) assert.equal(sha(readFileSync(new URL(`../../tools/art-bake/pack/${file}`, import.meta.url))), want, file);
});

test("the 5 and the 6 silhouettes match the ref and read apart: every two humanoids differ by at least 70 front pixels, the Wolf by at least 200 in every view", () => {
  const black = (units: readonly Unit[]): string => {
    const out = new Uint8Array(108 * 48 * 4 * units.length);
    units.forEach((u, n) => unitSheet(u).rgba.forEach((value, i) => {
      out[n * 108 * 48 * 4 + i] = i % 4 === 3 && value > 0 ? 255 : 0;
    }));
    return sha(out);
  };
  assert.deepEqual([black(FOLK), black([...FOLK, WOLF])], [SILHOUETTES, SILHOUETTES6]);
  const mask = (u: Unit, view: View): boolean[] => ys.flatMap((y) => xs.map((x) => cell(u, view).on(x, y)));
  for (const view of VIEWS) {
    const m = FOLK.map((u) => mask(u, view));
    const w = mask(WOLF, view);
    for (let p = 0; p < m.length; p++) {
      for (let q = p + 1; q < m.length && view === "front"; q++) assert.ok(at(m, p).filter((b, i) => b !== at(m, q)[i]).length >= 70, `${view} ${p} ${q}`);
      assert.ok(at(m, p).filter((b, i) => b !== w[i]).length >= 200, `${view} ${p} the Wolf`);
    }
  }
});
```

### `tools/art-bake/pack-manifest.json` (edited, generated)

2890 lines, git blob `1cabf6a94dff1b431d690da5f1d74ec90944c84a` at `fbd5f21e`; regenerate with `node tools/art-bake/pack.ts`. The exact diff from `6376f456` (only the 6 unit assets' `w`, `h`, `rgbaSha256`, `pngSha256`, `bytes`, `grid` and clips, and `script.sha256`):

```diff
diff --git a/tools/art-bake/pack-manifest.json b/tools/art-bake/pack-manifest.json
index 8347d3e..1cabf6a 100644
--- a/tools/art-bake/pack-manifest.json
+++ b/tools/art-bake/pack-manifest.json
@@ -4,7 +4,7 @@
  "layout": "v1: terrain, variant, mask, frame",
  "script": {
   "file": "tools/art-bake/pack.ts",
-  "sha256": "d7d05382f49772eaa92d7c3847c328141f6312ba0f205bb6c7e06d41925c3f1e"
+  "sha256": "d85c4156d01a33800cfc634704e20fe2c5cb7eaa47adc54c9cfb67fde495c6a5"
  },
  "assets": [
   {
@@ -2094,16 +2094,16 @@
    "recipe": "body",
    "name": "knight",
    "from": "knight5 (ART1d3)",
-   "w": 108,
-   "h": 48,
-   "rgbaSha256": "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b",
+   "w": 144,
+   "h": 240,
+   "rgbaSha256": "43bf11f2c4f65437a293b7d532af858527cfedbf0747fed17d59012f608edf7b",
    "tile": {
     "w": 36,
     "h": 48
    },
    "grid": {
-    "columns": 3,
-    "rows": 1
+    "columns": 4,
+    "rows": 5
    },
    "anchor": {
     "x": 18,
@@ -2137,6 +2137,75 @@
      "ms": [
       150
      ]
+    },
+    {
+     "name": "idle-left",
+     "frames": [
+      3
+     ],
+     "ms": [
+      150
+     ]
+    },
+    {
+     "name": "walk-down",
+     "frames": [
+      4,
+      5,
+      6,
+      7
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-up",
+     "frames": [
+      8,
+      9,
+      10,
+      11
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-right",
+     "frames": [
+      12,
+      13,
+      14,
+      15
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-left",
+     "frames": [
+      16,
+      17,
+      18,
+      19
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
     }
    ],
    "noMirror": true,
@@ -2149,8 +2218,8 @@
      2.4
     ]
    ],
-   "pngSha256": "8a309894b7a871406aa06b06ef129898a37826ea29c1beaf0a914068bb5fc846",
-   "bytes": 686
+   "pngSha256": "341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1",
+   "bytes": 2115
   },
   {
    "file": "pack/archer-32.png",
@@ -2158,16 +2227,16 @@
    "recipe": "body",
    "name": "archer",
    "from": "new (UX)",
-   "w": 108,
-   "h": 48,
-   "rgbaSha256": "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f",
+   "w": 144,
+   "h": 240,
+   "rgbaSha256": "34244e88ac5be26bc3eb3d2c34e1caba91e26b4bd8681d1109bd04b7370b2938",
    "tile": {
     "w": 36,
     "h": 48
    },
    "grid": {
-    "columns": 3,
-    "rows": 1
+    "columns": 4,
+    "rows": 5
    },
    "anchor": {
     "x": 18,
@@ -2201,6 +2270,75 @@
      "ms": [
       150
      ]
+    },
+    {
+     "name": "idle-left",
+     "frames": [
+      3
+     ],
+     "ms": [
+      150
+     ]
+    },
+    {
+     "name": "walk-down",
+     "frames": [
+      4,
+      5,
+      6,
+      7
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-up",
+     "frames": [
+      8,
+      9,
+      10,
+      11
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-right",
+     "frames": [
+      12,
+      13,
+      14,
+      15
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-left",
+     "frames": [
+      16,
+      17,
+      18,
+      19
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
     }
    ],
    "noMirror": true,
@@ -2213,8 +2351,8 @@
      2.4
     ]
    ],
-   "pngSha256": "30db0265d075bb8db0cf898362a401ee789e28ae61c900c18efa0c027f190dd8",
-   "bytes": 780
+   "pngSha256": "176b2fee9de999832732bc4c26a7156cee266d87359981a259aacf3a4e71cbf4",
+   "bytes": 2456
   },
   {
    "file": "pack/cleric-32.png",
@@ -2222,16 +2360,16 @@
    "recipe": "body",
    "name": "cleric",
    "from": "new (UX)",
-   "w": 108,
-   "h": 48,
-   "rgbaSha256": "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def",
+   "w": 144,
+   "h": 240,
+   "rgbaSha256": "b34c85d00123ac470505373e2434caf8ca9d420cc6833f3691e65bb643bea8a2",
    "tile": {
     "w": 36,
     "h": 48
    },
    "grid": {
-    "columns": 3,
-    "rows": 1
+    "columns": 4,
+    "rows": 5
    },
    "anchor": {
     "x": 18,
@@ -2265,6 +2403,75 @@
      "ms": [
       150
      ]
+    },
+    {
+     "name": "idle-left",
+     "frames": [
+      3
+     ],
+     "ms": [
+      150
+     ]
+    },
+    {
+     "name": "walk-down",
+     "frames": [
+      4,
+      5,
+      6,
+      7
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-up",
+     "frames": [
+      8,
+      9,
+      10,
+      11
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-right",
+     "frames": [
+      12,
+      13,
+      14,
+      15
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-left",
+     "frames": [
+      16,
+      17,
+      18,
+      19
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
     }
    ],
    "noMirror": true,
@@ -2277,8 +2484,8 @@
      2.4
     ]
    ],
-   "pngSha256": "f9b4b92ab17466f94b193fc7fabf2ff036f3188988d6c308731b7c7df243b350",
-   "bytes": 759
+   "pngSha256": "943a88e4667c9547de34ab877197d565ee0bb407a972ee3dd86e6ccc85abf7af",
+   "bytes": 2267
   },
   {
    "file": "pack/villager-32.png",
@@ -2286,16 +2493,16 @@
    "recipe": "body",
    "name": "villager",
    "from": "boy (ART1d3)",
-   "w": 108,
-   "h": 48,
-   "rgbaSha256": "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc",
+   "w": 144,
+   "h": 240,
+   "rgbaSha256": "0809471278e7cd47029991ba0a48466196bd2d7f241723124207e83a751a84a2",
    "tile": {
     "w": 36,
     "h": 48
    },
    "grid": {
-    "columns": 3,
-    "rows": 1
+    "columns": 4,
+    "rows": 5
    },
    "anchor": {
     "x": 18,
@@ -2329,6 +2536,75 @@
      "ms": [
       150
      ]
+    },
+    {
+     "name": "idle-left",
+     "frames": [
+      3
+     ],
+     "ms": [
+      150
+     ]
+    },
+    {
+     "name": "walk-down",
+     "frames": [
+      4,
+      5,
+      6,
+      7
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-up",
+     "frames": [
+      8,
+      9,
+      10,
+      11
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-right",
+     "frames": [
+      12,
+      13,
+      14,
+      15
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-left",
+     "frames": [
+      16,
+      17,
+      18,
+      19
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
     }
    ],
    "noMirror": false,
@@ -2341,8 +2617,8 @@
      2.4
     ]
    ],
-   "pngSha256": "384ee587936640db76db532ef9d6ab94b0e088694c41e0941880c7d89dfd9639",
-   "bytes": 717
+   "pngSha256": "455dbbb90711c7fe86a709338caccc3cf37f436c00a35a8faf9ce6b00dff8ff2",
+   "bytes": 2224
   },
   {
    "file": "pack/merchant-32.png",
@@ -2350,16 +2626,16 @@
    "recipe": "body",
    "name": "merchant",
    "from": "farmer (ART1d3)",
-   "w": 108,
-   "h": 48,
-   "rgbaSha256": "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b",
+   "w": 144,
+   "h": 240,
+   "rgbaSha256": "dece1e145597ce3d48184749d38f8a5d8ae08f64d6bae7c0448ade39b9efb399",
    "tile": {
     "w": 36,
     "h": 48
    },
    "grid": {
-    "columns": 3,
-    "rows": 1
+    "columns": 4,
+    "rows": 5
    },
    "anchor": {
     "x": 18,
@@ -2393,6 +2669,75 @@
      "ms": [
       150
      ]
+    },
+    {
+     "name": "idle-left",
+     "frames": [
+      3
+     ],
+     "ms": [
+      150
+     ]
+    },
+    {
+     "name": "walk-down",
+     "frames": [
+      4,
+      5,
+      6,
+      7
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-up",
+     "frames": [
+      8,
+      9,
+      10,
+      11
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-right",
+     "frames": [
+      12,
+      13,
+      14,
+      15
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-left",
+     "frames": [
+      16,
+      17,
+      18,
+      19
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
     }
    ],
    "noMirror": false,
@@ -2405,8 +2750,8 @@
      2.4
     ]
    ],
-   "pngSha256": "8998d46f1142f7b8baeb9c1a984107fe2e307d76e3bab63e1cfe523204061a4f",
-   "bytes": 806
+   "pngSha256": "a5c0832297ce0b31f50f0daf1de2febd5246ead0c3ba4ebca1940d23c7b7894a",
+   "bytes": 2396
   },
   {
    "file": "pack/wolf-32.png",
@@ -2414,16 +2759,16 @@
    "recipe": "body",
    "name": "wolf",
    "from": "new (UX)",
-   "w": 108,
-   "h": 48,
-   "rgbaSha256": "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946",
+   "w": 144,
+   "h": 240,
+   "rgbaSha256": "b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396",
    "tile": {
     "w": 36,
     "h": 48
    },
    "grid": {
-    "columns": 3,
-    "rows": 1
+    "columns": 4,
+    "rows": 5
    },
    "anchor": {
     "x": 18,
@@ -2457,6 +2802,75 @@
      "ms": [
       150
      ]
+    },
+    {
+     "name": "idle-left",
+     "frames": [
+      3
+     ],
+     "ms": [
+      150
+     ]
+    },
+    {
+     "name": "walk-down",
+     "frames": [
+      4,
+      5,
+      6,
+      7
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-up",
+     "frames": [
+      8,
+      9,
+      10,
+      11
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-right",
+     "frames": [
+      12,
+      13,
+      14,
+      15
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
+    },
+    {
+     "name": "walk-left",
+     "frames": [
+      16,
+      17,
+      18,
+      19
+     ],
+     "ms": [
+      150,
+      150,
+      150,
+      150
+     ]
     }
    ],
    "noMirror": false,
@@ -2469,8 +2883,8 @@
      2.4
     ]
    ],
-   "pngSha256": "d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f",
-   "bytes": 617
+   "pngSha256": "71a22df8baed503f528c5c12810807774ca39c986f400adda9ce025608c9e80b",
+   "bytes": 2401
   }
  ]
 }
```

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

`tools/art-bake/body.ts`, `recipes/folk.ts`, `recipes/wolf.ts` and `quad.ts` are unchanged (blobs in the Blob check). `walk.ts` imports `at` from `blocks.ts`, `bone`, `CELL`, `SK`, `unitView` and the types from `body.ts`, `QK` and `QUAD` from `quad.ts` and `colourise` from `sprite.ts`; none of those files is edited.

### Pack PNGs

- `tools/art-bake/pack/knight-32.png` (rewritten, binary): git blob `43953ae6f704a250b7e351bf455bf48b30633ef6`, sha256 `341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1`, 2115 bytes; RGBA sha `43bf11f2c4f65437a293b7d532af858527cfedbf0747fed17d59012f608edf7b`; 144 × 240 (4 × 5 cells of 36 × 48: row 0 idle front, back, side and left; rows 1–4 the walk frames for down, up, right and left). Base blob `41c3408053b3ef6e712003638b03ef2da686b275`, sha256 `8a309894…`, 686 bytes, RGBA `98873e82…`, 108 × 48.
- `tools/art-bake/pack/archer-32.png` (rewritten, binary): git blob `20e780eb6f5cf73adabb5af3d10fa2b5fb4d26e5`, sha256 `176b2fee9de999832732bc4c26a7156cee266d87359981a259aacf3a4e71cbf4`, 2456 bytes; RGBA sha `34244e88ac5be26bc3eb3d2c34e1caba91e26b4bd8681d1109bd04b7370b2938`; 144 × 240 (4 × 5 cells of 36 × 48: row 0 idle front, back, side and left; rows 1–4 the walk frames for down, up, right and left). Base blob `4f7629ea1c780ed0fb702d70e327352cbfd4695c`, sha256 `30db0265…`, 780 bytes, RGBA `1956defe…`, 108 × 48.
- `tools/art-bake/pack/cleric-32.png` (rewritten, binary): git blob `1f6b7cb1e667c88e4ad3992e92cc1a8b9ed5b5c2`, sha256 `943a88e4667c9547de34ab877197d565ee0bb407a972ee3dd86e6ccc85abf7af`, 2267 bytes; RGBA sha `b34c85d00123ac470505373e2434caf8ca9d420cc6833f3691e65bb643bea8a2`; 144 × 240 (4 × 5 cells of 36 × 48: row 0 idle front, back, side and left; rows 1–4 the walk frames for down, up, right and left). Base blob `65220588f6e936117bf9f3190113b147df3e335b`, sha256 `f9b4b92a…`, 759 bytes, RGBA `197f5b07…`, 108 × 48.
- `tools/art-bake/pack/villager-32.png` (rewritten, binary): git blob `07ae8421bdc9facf3b7dbb5beedf954ea881c57a`, sha256 `455dbbb90711c7fe86a709338caccc3cf37f436c00a35a8faf9ce6b00dff8ff2`, 2224 bytes; RGBA sha `0809471278e7cd47029991ba0a48466196bd2d7f241723124207e83a751a84a2`; 144 × 240 (4 × 5 cells of 36 × 48: row 0 idle front, back, side and left; rows 1–4 the walk frames for down, up, right and left). Base blob `aa4c15ef625599feba053dcfc5da8aee3f7f76d0`, sha256 `384ee587…`, 717 bytes, RGBA `7a78db16…`, 108 × 48.
- `tools/art-bake/pack/merchant-32.png` (rewritten, binary): git blob `f0830ce505bf5f54cca15f7c374182ae09a76b58`, sha256 `a5c0832297ce0b31f50f0daf1de2febd5246ead0c3ba4ebca1940d23c7b7894a`, 2396 bytes; RGBA sha `dece1e145597ce3d48184749d38f8a5d8ae08f64d6bae7c0448ade39b9efb399`; 144 × 240 (4 × 5 cells of 36 × 48: row 0 idle front, back, side and left; rows 1–4 the walk frames for down, up, right and left). Base blob `2e0a40c8824fc776b707f8dd6ad85f9a77e1bd7f`, sha256 `8998d46f…`, 806 bytes, RGBA `292d6188…`, 108 × 48.
- `tools/art-bake/pack/wolf-32.png` (rewritten, binary): git blob `27eafe0de9721b2af72789486da2e9e9bde58944`, sha256 `71a22df8baed503f528c5c12810807774ca39c986f400adda9ce025608c9e80b`, 2401 bytes; RGBA sha `b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396`; 144 × 240 (4 × 5 cells of 36 × 48: row 0 idle front, back, side and left; rows 1–4 the walk frames for down, up, right and left). Base blob `9abcaf13448c050d39090719494b7417981bcfc1`, sha256 `d31101b5…`, 617 bytes, RGBA `a36b5b5d…`, 108 × 48.
- The four other pack PNGs (`ground-32`, `oak-400-32`, `oak-417-32`, `house-red-32`) are unchanged; their git blobs are in the A3a table above and in the ART2b3, terrain-look and earlier records.
