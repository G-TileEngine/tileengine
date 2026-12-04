# step-art2-robe-family: the five humanoids in UX's robe family on the current mannequin, with the neck rule on all five and one tell each (UX look r4 § 2; stills only; ART2 gate look rework, not ART2b4)

The rebuild record for the ART2 robe-family stills step (`step-art2-robe-family`). This is the ART2 gate look rework for UX's look response r4 (21:23–21:30 London on 3 Dec, sha256 `ee72f80b09ee883e4b51234b40dff8eb1e77cbe8225a23b5bff6406b5dedfa71`), § 2 "Everybody wears robes" only, with its Order item 3 ("Robe-family stills of the other four humanoids, then the CEO's eye") and its ruling **B** on the Cleric's orb. It is **not ART2b4**, **not F5** and **not a plan row**: the maker overhaul plan was not updated, and no walk was started. The human body style is **not locked** by this step: the stills hang on the current mannequin, and `body.ts` is unchanged. Counted **329** lines (the trial was 329; the limit is 400; `pack-manifest.json` is generated and is not counted; the 5 unit PNGs count 0).

This step rewrites `tools/art-bake/recipes/folk.ts` (63 lines) so the five humanoids wear one covering garment each to the ankles with covering sleeves, every head sits on its garment under the Cleric-neck rule, and each unit carries at most one static tell. The Knight, Archer, Villager and Merchant share one garment shape, `robe()`, built on the shared `NECK = [40, 2.6, 3.8]` level; the Cleric's robe, sleeves and hair rows are byte-identical to the base (the Cleric-neck fix) and gain only the orb row. Tells: the Knight none (the armor is the tell), the Archer the hood and hood tip, the Villager a pointed magic hat (`brim` and `hat`), the Merchant one open tome of nine 1-px `line` rows from the new `tome()` helper beside the right shoulder, the Cleric one small floating `glow:2` orb beside the right shoulder (UX look r4 ruling **B**: a solid lit circle on every facing, not the wall-core ruling A). The base's `legs()`, `sleeves()` and `shirt()` helpers and the Merchant's split coat (`gap: 2.6`) are deleted. `pack.ts` reprints 5 pack PNGs (`knight-32.png`, `archer-32.png`, `cleric-32.png`, `villager-32.png`, `merchant-32.png`) and those 5 assets' `rgbaSha256`, `pngSha256` and `bytes` in the regenerated `pack-manifest.json` (30 changed lines). The Wolf, the house, the ground and both oaks are byte-identical. **The bake does not move:** the default `[32]` bake (13 lines) is manifest hash `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` and `[32, 48]` (26 lines) is `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01`, both equal to the parent's; the units are pack, not bake, and both hashes are named here because every A3a must name both. Four existing tests change by ruling (pins, the Cleric-only 18-colour exception, the symmetry assert, the Cleric-neck test reading the Cleric without its orb, and ART2b3's notch carry test given its own `gap`) and one new shipped test pins the look. Bake-side only: nothing in `src/**`. `body.ts`, BIPED `w`, the tube radii, `SK`, `pack.ts`, the bake CLI, `ground.ts`, `oak.ts`, `wolf.ts`, RECIPES and `palette.json` are unchanged.

Guide: `docs/maker/steps/step-art2-robe-family.md` r1 (sha256 `a08ea539b004fa03b8a1594171062161fa68a14ea1fc64fff40c6fbad2c407a1`, 372 lines, blob `265af0d21d0b8e291b708c9cc4344ff852d17174`), on the kit-push `6421b00c` and unchanged on the branch, at the merge and on main `04c6e3f4`. It is byte-identical to the locked kit's guide.

Kit: `handoff/steps/tests/step-art2-robe-family/` (15 files: 14 content files plus `SHA256SUMS`; `SHA256SUMS` sha256 `21b98ccb484cad73c223bb69415d6eb860a18c7e8a40a6ab36cce83832d65cc7`, 14 lines, blob `2b9b2de5ae9f5cc84e615ef44d8a98a84ee741aa`; the four shipped tests, `plants-art2-robe-family.py`, and `ref/` with its expected output). The kit directory on the merge is byte-identical (`diff -r` empty) to the locked kit, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `6421b00c372cc05ae56644cf895727823c418cee` (3 Dec 23:44:58, tree `38c78ff490ec134d456db0f63eeabc51b5ab5120`), the kit-push `docs: ART2 robe-family stills step kit r1 (QA OK TO SEND)`: the r1 guide and the kit, docs and handoff only (16 paths, +1139), on `d4b4206f121439ec5eb8d4dbf0f98a98e9071ccf` (3 Dec 20:03:05, tree `9d54beefa59816edcdfcb3b437804d0a5e06c185`; the terrain-look merge `01e7c9a2` plus its docs-only QA r1 review, rebuild record, README row 54 and QA record review). QA's kit review is not on the kit-push (see Kit reviews). Product (`src/`, `tests/`, `tools/`, `package.json`, `package-lock.json`) is identical on `d4b4206f` and `6421b00c`; `src/` is tree `d916a1d6` (equal on `d4b4206f`, `6421b00c`, the code head, the tip, the merge and main `04c6e3f4`) |
| Trial | EA trialled the step on `d4b4206f`. Trial commit `f556c024313ad89b93a42acd16badbc7adf4f0e0` (never pushed; not on GitHub), tree `4b6b9546274ecf02aba2df79dd82264415cd612c`, recoverable by `git am --committer-date-is-author-date` of `art2-robe-family-trial.patch` (sha256 `8e4e2f1cdcd4b7a96da84560ca0fb48197cfcc1aca9ad7351be7b509a647ed29`) on `d4b4206f`, which gives that commit and tree (EA re-ran this for this record). Counted 329 (+293 −36) of 400, green 1280, plants 35/35, base-against-trial equivalence 58 cases, 0 diffs (the EA's runs). Product at `6421b00c` equals `d4b4206f`, so the trial files apply on ChatA's base unchanged |
| Paste | The EA paste for the lock (sha256 `3adab739459915d1b2e0338ff66dbcde04f2278cca2dfe18bc78bb3ccf6221f2`, 11 lines, citing guide `a08ea539…`; not pushed) |
| Guide | `docs/maker/steps/step-art2-robe-family.md` r1, sha256 `a08ea539b004fa03b8a1594171062161fa68a14ea1fc64fff40c6fbad2c407a1`, 372 lines, blob `265af0d21d0b8e291b708c9cc4344ff852d17174`, byte-identical to the locked kit's guide. Unchanged from the kit-push to the merge and on main `04c6e3f4` |
| Kit | `handoff/steps/tests/step-art2-robe-family/`, 15 files, `SHA256SUMS` sha256 `21b98ccb484cad73c223bb69415d6eb860a18c7e8a40a6ab36cce83832d65cc7`, 14/14, on the kit-push (byte-identical to the lock; not re-pushed; unchanged at the merge). `plants-art2-robe-family.py` sha256 `219e0e3127efddb61667e14de8a0e1a1885d902130b199d11445e4fbb38b4222`, 65 lines, blob `e0a1a3988f8257b203c932d1465c3a7c47d1487f`, 35 plants |
| Kit reviews | QA's kit review `docs/qa/step-art2-robe-family-kit-r1-review.md` (sha256 `6f2b689f22e67057672615d27f4f1c386dfd9b1f248e133c0f9b8dedee5875a3`, 53 lines), **OK TO SEND**, no must-fixes. It is **not in this repo**: it is not on the kit-push, not in PR #135 and not on main `04c6e3f4` (`git log --all` over that path finds no commit; QA's r1 review says it is still local and unedited). It is cited here by sha256 only |
| Branch r1 | `step/step-art2-robe-family-r1-chatA` from `6421b00c`. Code head `9951a0abfe768f05f4b0000590efa2308ae68c88` (4 Dec 00:56:04, tree `004b6b4459c01ba7c092bfc867d292469012f066`, subject `feat(art-bake): step ART2 robe family`), tip `4ba4deb6f2adf155653b41057e3680959a9a0453` (00:58:51, tree `24fb35627cd88ff5851ecf065a41f21bbfb71add`, subject `docs(handback): step ART2 robe family r1`, hand-back only: 6 files under `handback/step-art2-robe-family/r1/`). Two commits only, G-TileEngine noreply on both. Counted **329** lines (trial 329, limit 400). One builder round, no rework. PR **#135**. **No drift from the trial:** `git diff` of the trial tree `4b6b9546` against the code head on `src/`, `tests/`, `tools/`, `package.json` and `package-lock.json` is empty (all paths: only the 16 kit-push paths differ), and the merge's product equals the trial's |
| QA r1 review | `docs/qa/step-art2-robe-family-r1-review.md` (sha256 `0ca00df9d8c4b5129f67c6693d3b53f57e94b6ca028fedc3d855f4b4e0720c10`, 67 lines, blob `92ddb646d5de32f7fb9cf8694577682b1441eba4`). Verdict **OK TO MERGE** onto `6421b00c` with `--expect-tree 24fb35627cd88ff5851ecf065a41f21bbfb71add`. No must-fixes. Postmerge floor **1280**. Read from the file: product at the code head and the tip is byte-identical to the trial `f556c024` / tree `4b6b9546`; the four shipped tests verbatim to the kit (`art2-robe-family.test.ts` `e49eccae…`, 251 lines, 9 `test(`; `art2-cleric-neck.test.ts` `64dc96af…`; `art2b2-folk.test.ts` `9520544b…`; `art2b3-wolf.test.ts` `0798a651…`); the existing tests' `+`/`-` lines vs the guide are 31/31 as a multiset; `folk.ts` (63 lines, sha256 `9fca12c7…`, blob `43a75a39…`) equals the guide Interfaces quote byte for byte once the path comment is removed; the Cleric orb is ruling B only; counted 329 (+293 −36) with every cap exact; pins 5/5; green on a worktree of the tip 1280 pass / 0 fail, typecheck 0, lint 0, deps OK, check:state OK, check:law OK; tools tsc only the 3 base errors; `??` the base's 8; pack exit 0 printing the 10 Example lines; both bakes byte-identical to the base and both hashes as above; A3a PASS; 35 plant anchors (33 in `folk.ts`, 2 in the manifest) each once; every plant set caught (35, 6, 27, 35, 65, 27, 34, 40, 32, 30, 31, 16, 34, 38, 18, 25); C14 applied alone on `body.ts` still fails `art2b3-wolf`; the hand-back has every section and its Helpers & self-review is present (**not REJECT**). Five notes, none blocking (see QA non-blockers). The review's Postmerge instruction is `qa-postmerge.sh <merge> 4ba4deb6f2adf155653b41057e3680959a9a0453 --qa-tree 24fb35627cd88ff5851ecf065a41f21bbfb71add --floor 1280` |
| Merge first parent | `6421b00c372cc05ae56644cf895727823c418cee` (3 Dec 23:44:58, tree `38c78ff490ec134d456db0f63eeabc51b5ab5120`). This is ChatA's base; main had not moved |
| Merge | PR #135, merge commit `85c6d2905b75985c22b0125c51d4051e0a2147b0`, 4 Dec 02:35:51. Tree `24fb35627cd88ff5851ecf065a41f21bbfb71add` (the tree QA expected; equal to the tip tree and to `git merge-tree --write-tree 6421b00c 4ba4deb6`). First parent `6421b00c`, second parent `4ba4deb6` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #135: step ART2 robe-family stills r1 (ChatA)`. Merge vs tip: empty diff. Chief Of Staff reported `merge-pr.sh` (npm test on the merge 1280 pass / 0 fail) and `verify-merge.sh 85c6d290 4ba4deb6 --qa-tree 24fb3562 --floor 1280`: RESULT PASS (pins 5/5, green exit 0 at 1280/0, smoke 0 failed; Chief Of Staff's runs, not the EA's) |
| Postmerge | QA ran `qa-postmerge.sh 85c6d2905b75985c22b0125c51d4051e0a2147b0 4ba4deb6f2adf155653b41057e3680959a9a0453 --qa-tree 24fb35627cd88ff5851ecf065a41f21bbfb71add --floor 1280`: **PASS**. The tree matches, pins are 5/5, green is 1280/0 and smoke is 0 failed. One warning: main moved by `04c6e3f4` (the docs-only QA r1 review, sha256 still `0ca00df9…`). |
| Post-merge docs | `04c6e3f42cc287b6cb2779b2047a71aade7ca43f` (4 Dec 02:42:29, tree `4b9a87df1808ce3a83d3dd663d687ec8ffdc538a`, parent `85c6d290`): `docs: ART2 robe-family stills r1 QA review (QA OK TO MERGE)`, adding only `docs/qa/step-art2-robe-family-r1-review.md` (sha256 `0ca00df9…`, 67 lines, unedited). Chief Of Staff reported `verify-push.sh`: RESULT PASS push 04c6e3f4 (green 1280/0, pins 5/5, smoke 0 failed; Chief Of Staff's run). This record and README row 55 come next, docs only |
| Tests | 1271 + N=9 (the shipped test `tests/tools/art2-robe-family.test.ts`, 9 tests, sha256 `e49eccae574d3040feeeee6324b53d10bb2a0b92df5941efd42839cd9d2fdc0f`, 251 lines, verbatim from the kit) = **1280 pass / 0 fail** (the EA's `npm run green` on the merge, exit 0, this record; the builder, Chief Of Staff and QA each report the same count). The floor after this merge is **1280**. The three edited tests are verbatim from the kit: `tests/tools/art2b2-folk.test.ts` (sha256 `9520544ba0c846b3a540663485e9550735c48ac8bfd12ff6d9f1c4f9e018da87`, 112 lines), `tests/tools/art2b3-wolf.test.ts` (sha256 `0798a65190617a45fc52c09c2e386a1698a386dbe716783c2629576904608e86`, 113 lines) and `tests/tools/art2-cleric-neck.test.ts` (sha256 `64dc96af7d62fb0af650d2b66f96d92cf04cfd15d884bbfaf62295c37de3ac6a`, 89 lines). No test was retired |

EA rulings carried with the kit (not reopened; QA's r1 review found the merge matches them). The guide's Rulings 1–13:

1. **Ruling 1, scope.** UX look r4 § 2 and Order 3 only; the stills, not ART2b4, not F5, not a plan row. Kept as they are: the Wolf, house, pond, grass, path, cobble, the oaks, `pack.ts`, `bake.ts`, `stamps.ts`, `palette.json` and `src/**`. Not here: the walks, the 1-frame cloth lag, held items, any bob of the book or orb. Sheets of these stills are previews for the CEO's eye, not a pass. The CEO's later note (~21:23 London, via Chief Of Staff) that floating books and orbs may later be where abilities come from does not change this step: at most one tell per unit, static.
2. **Ruling 2, the current mannequin.** `body.ts` stays blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`. Each unit's `w`, `from`, `skin`, `visor`, `noMirror` and `rig` are the base's (Knight `w` 1, Archer 0.9, Cleric 0.88, Villager 0.82, Merchant 0.95). Everything is recipe rows on existing Shape kinds (`slab`, `tube`, `ell`, `line`) and existing ramps.
3. **Ruling 3, one covering garment each.** On every view at 1x the mannequin's thighs and shins are hidden, the last garment row of the hem is y44–45, below it only the boots show; the arm tubes are hidden under covering sleeves (`tube` `sh*`→`hand*`, `t1` 0.82, so the hands show). No trousers, shirt, jerkin, plate legs, bracers or gorget.
4. **Ruling 4, UX's neck rule on all five, the line rule unchanged.** The four shared garments start at `NECK = [40, 2.6, 3.8]`, then `[37, slope, 4.4]`, then the shoulders `[33.6, SK.SH_W·w − 1.4, 4.6]`, `[24, SK.SH_W·w − 1.4, 5.4]` and the hem. The Cleric's robe is not restyled. **The Cleric-neck open question 1 stays open.**
5. **Ruling 5, one tell each, not stacked.** Knight none; Archer `hood` + `hoodtip`; Villager `brim` + `hat`; Merchant the book (`pages`, `spine`, `cover`); Cleric `orb`. No held item; layer `held` is not used.
6. **Ruling 6, the Villager's hat.** `brim` (an `ell` at the head) and `hat` (a `slab` point `[[56, 0.4, 0.4], [49.4, 4.8, 4.6]]`, `oz` 0.2), both `petal_purple:2`, layer hat; a point at least 3 rows over the skull, a brim wider than the skull, one blob with the head.
7. **Ruling 7, the Cleric's orb: UX look r4 ruling B, and the one 18-colour exception.** The orb is exactly `{ name: "orb", layer: "hat", ramp: "glow:2", shape: { k: "ell", at: "shR", dx: 4.15, dy: 7.625, rx: 1.8, ry: 1.8, rz: 1.8, dz: -10.225 } }`: not held, no `cast`, not `sh*`, no `face`, no `hole`, no second row. Ruling A (a `wall` core with a `glow` rim and `face: "front"`) is not shipped. A lone `glow` circle bakes `glow` steps 0, 1 and 2 on top of the Cleric's 15 base colours: **18**. No other unit gets the extra; it is not a new pack-wide cap. Colours per unit: knight 9, archer 13, cleric 18, villager 15, merchant 15.
8. **Ruling 8, the Merchant's book.** An open tome of nine 1-px `line` rows from `tome()`, in the Merchant's own ramps (`straw` pages, `pants` cover and spine), so the Merchant stays at 15 colours; layer hat, no `cast`, not held, static; one connected blob 1–2 px off the body beside the right shoulder.
9. **Ruling 9, A3a.** Five committed PNGs move; the Wolf, house, ground and both oaks are byte-identical; the manifest changes on exactly the five unit assets' `rgbaSha256`, `pngSha256` and `bytes` (30 diff lines); `script.sha256` unchanged and equal to `pack.ts`'s sha256; both bake hashes named and unchanged.
10. **Ruling 10, live tests changed by ruling.** The tests change on exactly the guide's lines and nothing else (see (c)); ART2b3's notch-0 carry test gives its own coat copy `gap: 2.6` in the test, not a dummy row in `folk.ts`.
11. **Ruling 11, plants retired by deleted rows.** ART2b2's F14, F19, F20 and C14 (from ART2b2's own sweep only) and the Cleric-neck's M1 and M2 are retired, on top of the earlier retirements (ART1a P11, P12, P23, ART2a A10 A25, ART2b2 F10, ART2b1 B11–B14 B16–B22, ART1c2 T4–T8 T20–T22).
12. **Ruling 12, Law 12 and `or()`.** `grep -rnI '??' tools/art-bake` shows exactly the base's 8 lines; `folk.ts` has no `or()`.
13. **Ruling 13, open questions stay open.** This step adds none. The Cleric-neck's open question 1, ART2b3's 1–3 and ART2b1's 1–5 stay open.

## (b) Files

From `git diff --name-status 6421b00c..85c6d290` on the Files-list paths (plus the 6 `handback/**` files). Line counts are `git diff --numstat` against first parent `6421b00c`, excluding `pack-manifest.json` (generated, not counted) and the 5 pack PNGs (count 0). Caps are the guide's Size table. The trial was 329; the landed tree is 329. The limit is 400. `src/` is unchanged. `pack.ts`, `body.ts`, `quad.ts`, `bake.ts`, `blocks.ts`, `sprite.ts`, `stamps.ts`, `stamps-flower.ts`, `palette.json`, `ground.ts`, `recipes/bush.ts`, `recipes/rock.ts`, `recipes/house.ts`, `recipes/wolf.ts`, `recipes/oak.ts`, `tools/art-bake/package.json` and the five other pack PNGs are unchanged.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `tools/art-bake/recipes/folk.ts` | M | 26 / 21 | 47 (exact) | yes. **47**, on cap (byte-identical to the trial; the whole file equals the guide's Interfaces quote once its path comment line is removed) |
| `tests/tools/art2b2-folk.test.ts` | M | 8 / 8 | 16 (exact) | yes. **16**, on cap (sha256 `9520544b…`, verbatim from the kit; the five `PINS`, `SILHOUETTES`, the Cleric-only 18-colour palette assert and the symmetry assert) |
| `tests/tools/art2b3-wolf.test.ts` | M | 5 / 4 | 9 (exact) | yes. **9**, on cap (sha256 `0798a651…`, verbatim from the kit; `SILHOUETTES6` and the notch-0 carry test) |
| `tests/tools/art2-cleric-neck.test.ts` | M | 3 / 3 | 6 (exact) | yes. **6**, on cap (sha256 `64dc96af…`, verbatim from the kit; `PIN`, the cell helper reading the Cleric without its orb, and the row-list assert) |
| `tests/tools/art2-robe-family.test.ts` | A | 251 / 0 | 251 (exact) | yes. **251**, on cap (sha256 `e49eccae…`, verbatim from the kit; 9 tests; it does not read `ref/` at test time) |
| `tools/art-bake/pack/knight-32.png`, `archer-32.png`, `cleric-32.png`, `villager-32.png`, `merchant-32.png` | M | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack-manifest.json` | M | generated (+15 / −15) | not counted | yes. 2476 lines; generated, not counted (the 5 unit assets' `rgbaSha256`, `pngSha256` and `bytes` only; byte-identical to the trial) |
| **Total counted** | 5 counted files (plus the 5 PNGs and the manifest) | 293 / 36 | 329 (the caps' sum; limit 400) | **329** |

The hand-back's own stat is 11 files, 308 insertions and 51 deletions, which is the counted 329 plus the manifest's 30 lines.

The 6 hand-back files at the tip (the only difference between the code head and the tip; docs only, no code, not counted): `handback/step-art2-robe-family/r1/HANDBACK.md` (175 lines, blob `abefc4f4669ab4ed6214559b2326616e3f39b2de`; the Green, Plants, Port check, Smoke "not run", Rule 8, `??`, Size, shipped test shas, Helpers & self-review and Decisions sections), `changed-files.txt` (11 lines, blob `0e5e2f1c…`; the 11 changed paths), `checks-output.txt` (20 lines, blob `d01d0659…`; the raw check lines), `stat.txt` (12 lines, blob `2f674639…`; `git diff --stat`: 11 files, 308 / 51), `test-output.txt` (7740 lines, blob `ff72f089…`; the raw `npm test` output, 1280 pass) and `typecheck-output.txt` (4 lines, blob `d9b07b1b…`; the tools tsc's 3 base errors). They add 7962 lines to the merge and are the hand-back the guide requires; they are the "6 handback files" that make the merged product differ from the code head. The only box path in the added lines is scratch-log text in the hand-back's Helpers section, which is allowed hand-back text.

A3a (committed PNGs and manifest lines), measured at the merge against `6421b00c`:

| File | sha256 (file) | RGBA sha256 | Change |
|---|---|---|---|
| `tools/art-bake/pack/knight-32.png` | `8a309894b7a871406aa06b06ef129898a37826ea29c1beaf0a914068bb5fc846` | `98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b` | **rewritten**, 686 bytes, 108 × 48 (base file `1bf1c2e496c69de7a7de39da031b8201dd13cded20b45a6db522a16cad21eb21`, 792 bytes, RGBA `93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff`) |
| `tools/art-bake/pack/archer-32.png` | `30db0265d075bb8db0cf898362a401ee789e28ae61c900c18efa0c027f190dd8` | `1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f` | **rewritten**, 780 bytes, 108 × 48 (base file `d4fdf294e7d92830b3617a4d1bd9f01fd46fb5bac9743adb026d8f362af44356`, 943 bytes, RGBA `503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7`) |
| `tools/art-bake/pack/cleric-32.png` | `f9b4b92ab17466f94b193fc7fabf2ff036f3188988d6c308731b7c7df243b350` | `197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def` | **rewritten**, 759 bytes, 108 × 48 (base file `3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5`, 704 bytes, RGBA `e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0`) |
| `tools/art-bake/pack/villager-32.png` | `384ee587936640db76db532ef9d6ab94b0e088694c41e0941880c7d89dfd9639` | `7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc` | **rewritten**, 717 bytes, 108 × 48 (base file `8653b9b592ed9202ce64124264257c4da9aedf34f6ca63e83adc3f500c4ebc9b`, 769 bytes, RGBA `ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f`) |
| `tools/art-bake/pack/merchant-32.png` | `8998d46f1142f7b8baeb9c1a984107fe2e307d76e3bab63e1cfe523204061a4f` | `292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b` | **rewritten**, 806 bytes, 108 × 48 (base file `f312807f0567d90ba9098280b80e2eece35a84e12f9f86ca47714fd6e43fd6e1`, 830 bytes, RGBA `a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5`) |
| `tools/art-bake/pack/wolf-32.png` | `d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f` | `a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946` | unchanged: git blob `9abcaf13448c050d39090719494b7417981bcfc1` equals `6421b00c` (byte-identical) |
| `tools/art-bake/pack/house-red-32.png` | `4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c` | `08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270` | unchanged: git blob `ed9543ab1bd16ecd6898357bc4f3eb7346858622` equals `6421b00c` (byte-identical) |
| `tools/art-bake/pack/ground-32.png` | `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94` | `47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162` | unchanged: git blob `d35a255a56a7c08f172752da73fecb4f1ecd28b9` equals `6421b00c` (byte-identical) |
| `tools/art-bake/pack/oak-400-32.png` | `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140` | `7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4` | unchanged: git blob `016a622d2a5c269f6d02ffa2478ef65dc6c91807` equals `6421b00c` (byte-identical) |
| `tools/art-bake/pack/oak-417-32.png` | `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d` | `48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be` | unchanged: git blob `3348e7c6f25219dfc652a9cd622e9dcbcc8cfcb6` equals `6421b00c` (byte-identical) |
| `tools/art-bake/pack-manifest.json` | blob `8347d3e9dcaf5834defd39adae76471218cda4df` (base `c271b811d0c84cf3a4b9b672ab8dfaba5d0533e7`) | | the 5 unit assets' `rgbaSha256`, `pngSha256` and `bytes` only (30 changed lines, 5 × 3 old/new); `script.sha256` unchanged (`d7d05382f49772eaa92d7c3847c328141f6312ba0f205bb6c7e06d41925c3f1e`, the sha256 of the unedited `pack.ts`; `pack.ts` git blob `b1ed2ea8bca13be146e45e471f0df25e3a43216f`) |

The five unit PNGs' pixels equal the kit's `ref/expected` unit PNGs (file encoding differs; the guide requires the pixels). They equal the trial tree's PNGs byte for byte.

Bake, measured at the merge against `6421b00c` (`node tools/art-bake/bake.ts <dir>` with and without `32 48`; stdout and `manifest.json` byte-identical to the base's, no PNG differs):

| Bake | Base manifest hash | Merge manifest hash | Rows that move |
|---|---|---|---|
| `[32, 48]` (26 rows) | `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01` | `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01` | none |
| default `[32]` (13 rows, all tiles) | `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` | `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` | none |

The units are pack, not bake: the five humanoids are not rows of the bake CLI, so neither bake hash moves, and the A3a still names both.

## (c) Key code and git commands

Product at `85c6d290` versus first parent `6421b00c` (ChatA's base):

```
git diff --stat 6421b00c 85c6d290 -- . ':!handback/**' ':!docs/**'
git diff --numstat 6421b00c 85c6d290 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'
git diff 6421b00c 85c6d290 -- tools/art-bake/recipes/folk.ts
git diff 6421b00c 85c6d290 -- tests/tools/art2b2-folk.test.ts tests/tools/art2b3-wolf.test.ts tests/tools/art2-cleric-neck.test.ts
git diff 6421b00c 85c6d290 -- tools/art-bake/pack-manifest.json
git diff f556c024 9951a0ab -- src tests tools      # trial tree vs code head: empty (no drift)
```

The key code (the exact diffs and the full files are in the Appendix):

- **`NECK` and `robe()`.** `NECK` is the level `[40, 2.6, 3.8]`: world y 40 is the head's bottom, so the garment's first row is directly under the chin row. `robe(name, ramp, w, slope, hem, wide, deep)` is one `outer` slab `[NECK, [37, slope, 4.4], [33.6, SK.SH_W·w − 1.4, 4.6], [24, SK.SH_W·w − 1.4, 5.4], [hem, wide, deep]]`. The Knight's surcoat (`steel:5`, slope 7.2, hem 11, deep 7), the Archer's cloak (`leather:3`, 6.2, 12.5, 8) and the Villager's tunic (`shirt_green:4`, 6.2, 8.6, 6) are `robe()` calls with hem y 1.6. The Merchant's coat is the same `NECK` slab written out (`[NECK, [37, 6.7, 4.4], [33.6, 8.6, 4.8], [27, 7, 5], [1.6, 9.4, 6.4]]`): closed, no `gap`.
- **Sleeves.** Each unit's `sleeves` row is one `outer` `tube` from `sh*` to `hand*` with `t1` 0.82, so the arm tubes are covered and the hands show. The Cleric's sleeves row is the base's. The Knight's gauntlets, belt, tabard (kept), pauldrons and helm, the Archer's belt (wider, `pants:3`), quiver (back only), hood with its hole and hood tip, and the Merchant's apron (now layer `outer`, over the coat), brim and crown are the base's rows or the ruled edits.
- **Tells.** The Villager's `brim` and `hat` rows (Ruling 6); the Archer's `hood` (with its hole) and `hoodtip` are the base's rows, untouched; the Cleric's `orb` row is ruling B exactly (`glow:2`, 21 px with its outline, gap 1 px on all three views); the Merchant's `tome()` helper maps pixel columns and rows of the front cell to a 1-px `line` in body space (`(a − 17.5)/SCALE`, `(45.5 − row)/SCALE`, `z = (a − 42.5)/SCALE`), and nine calls draw two page tops with a notch at row 10, pages over rows 11–13 with a darker `straw:3` text line at row 12, a dark `pants:3` spine down column 30 and the cover under and beside the pages.
- **Deleted.** `legs()`, `sleeves()` and `shirt()`, the Knight's plate legs, breastplate and gorget, the Archer's jerkin, trousers and bracers, the Villager's shirt and trouser cuffs, and the Merchant's split coat (`gap: 2.6`), trousers and shirt-sleeves.
- **Tests by ruling.** ART2b2's `PINS` (five new RGBA pins), `SILHOUETTES` (`508a558f…`), the palette assert `used.size <= (u === CLERIC ? 18 : 16)` and the symmetry assert `u === KNIGHT || u === VILLAGER` (the Archer's quiver, the Cleric's orb and the Merchant's book are one-sided). ART2b3's `SILHOUETTES6` (`35332cb8…`) and the notch-0 carry test: with the Merchant's coat now closed, the test's coat copy gets `gap: 2.6` itself (in the test, not a dummy row in `folk.ts`), compares the notch against that gapped copy, and checks the gap stays front-only on the back and side. The Cleric-neck test's `PIN` (`197f5b07…`), its cell helper reading the Cleric without its orb, and its row-list assert naming `orb glow:2`.

`src/` is unchanged and equals `d916a1d6` on every commit above. `folk.ts`, the four tests, `pack-manifest.json` and the five unit PNGs at the code head, the tip and the merge are byte-identical to the trial tree `4b6b9546`. No drift to rule on. The equivalence of the base `6421b00c` bake, pack and body against the merge (58 cases: the Wolf, the house, the ground, both oaks, the joints and the mannequin, call for call; the script's label says "trial" but this record's run compared the merge) gives 0 diffs.

## (d) What went wrong, in order, and the fix

All of these happened before any push of the kit; none was in git, and none was a builder rework.

1. **The first trial was lost with its scratch folder.** The EA's first trial (commit `5d41c57b…` on `d4b4206f`, tree `fe7d0403…`, counted 309) was kept only in a scratch folder on the box that vanished. The EA reconstructed it from its own recorded commands and replayed the same edits; the rebuilt staged tree equalled the lost trial's tree exactly (`fe7d0403…`). From then on the EA kept every kit file in a durable folder as well as the scratch one.
2. **UX look r4 ruled the orb B.** The trial's orb row had been drawn in `wall:5` (a cream circle; ruling A's wall core would read as a paler cream circle on the back, not matching across facings). An interim review also required that the Merchant's book read as a book, not a floating rectangle; the EA's answer, accepted, is the nine-row open tome (Ruling 8). UX look r4 ruled **B, not A**: a solid lit `glow` circle on every facing. The EA changed only the orb row's ramp to `glow:2` (the trial `956d2a54…`, tree `0eb05a6c…`, counted 322). A lone `glow` circle bakes `glow` steps 0, 1 and 2 on top of the Cleric's 15 base colours, so the Cleric is **18** colours and no other unit changes (knight 9, archer 13, villager 15, merchant 15). Changing the painter to force 16 would be a `body.ts` change, which Ruling 2 forbids, so the exception is named in the guide (Ruling 7), in the shipped test (the Cleric at most 18 with every extra colour a `glow` step, every other unit at most 16) and in ART2b2's live palette assert.
3. **The sweeps found two plants the new rows hid.** ART2b3's B6 (a notch of 0 is no notch) and ART2b2's C14 (`body.ts`: the slab gap in every view) were MISSED: ART2b3's notch carry test relied on the Merchant's front `gap`, and the closed robe-coat has none. Fix: the notch test now gives its own coat copy `gap: 2.6` in the test and checks the gap is front-only on the back and side (ART2b3's B6 is caught again, and the C14 edit still fails `art2b3-wolf`); ART2b2's own sweep can no longer see C14, so C14 is retired from ART2b2's sweep only (Ruling 11), and the verify cross-checks it ("CAUGHT C14 by art2b3-wolf"). The trial was re-amended: commit `f556c024313ad89b93a42acd16badbc7adf4f0e0`, tree `4b6b9546274ecf02aba2df79dd82264415cd612c`, counted **329** (the art2b3 test 2 → 9). The tools tsc TS2345 in the earlier test draft (`at(g.ramp.split(":"), 0)`) was fixed in the same rounds.
4. **QA's kit review: OK TO SEND, no must-fixes.** It reviewed the lock `a08ea539…`. Its notes 2–7 stayed notes (see QA non-blockers).
5. **No builder rework.** One builder round; QA found no must-fixes; the code head equals the trial.

## (e) Do it right first time

- `folk.ts` is exactly the guide's Interfaces file: one `robe()` over `NECK` for the Knight, Archer, Villager and Merchant (the Merchant's coat is the same slab written out, closed, no `gap`), the Cleric's base rows untouched plus the orb, `tome()` for the book, and no `legs()`, `sleeves()`, `shirt()`, `or()`, `??`, colour literal, `Math.random`, `Date` or `performance`. Do not edit `body.ts` (blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`): the line rule, BIPED `w`, the tube radii and `SK` stay.
- One tell per unit, static, not held: Knight none; Archer hood and tip; Villager `brim` and `hat`; Merchant the nine `tome()` rows; Cleric the one `orb` row, ruling B (`glow:2`, no `face`, no `hole`, no `cast`, do not nudge `dx`/`dy`/`dz`).
- Copy the four shipped tests verbatim from the kit and do not restyle them; change no other test. ART2b3's notch-0 carry test must give its own coat copy `gap: 2.6` in the test; do not keep a dummy `gap` row in `folk.ts`.
- Run `node tools/art-bake/pack.ts` once; only the five unit PNGs and those 5 assets' 3 manifest fields may move (A3a). In any A3a, name **every** bake hash the step does or does not move: here `[32]` `5a80b053…` and `[32, 48]` `57bb178c…`, both unchanged.
- Run the plant sweep with the guide's filters (ART2b2 F10, F14, F19, F20 and C14; the Cleric-neck M1 and M2; ART2b1 B11–B14, B16–B22; ART1c2 T4–T8, T20–T22; ART2a A10, A25); the unmodified scripts stop at those anchors by design. C14 is cross-checked by applying it alone to `body.ts` and running `art2b3-wolf`.
- Cite outside documents by sha256 only in any file that is pushed; never by a path on the team's machine.
- Look notes, not a pass: the seven review sheets (the idle sheets, the lineup, the before/after and the orb at 8x) are previews for the CEO's eye, not in the repo, and **not a pass**. Regenerated from the merge, they equal the kit's 7 sheets byte for byte. The human body style is not locked.
- No open questions in this step. The Cleric-neck guide's open question 1, ART2b3's open questions 1–3 and ART2b1's open questions 1–5 stay open.

## QA non-blockers carried forward

From QA's kit review (`docs/qa/step-art2-robe-family-kit-r1-review.md`, sha256 `6f2b689f…`, not in this repo) and r1 review (`docs/qa/step-art2-robe-family-r1-review.md`), notes, not must-fixes:

1. Look vs UX look r4 § 2 stands as at the kit review; product equals the trial, so those measurements still apply. The sheets remain previews, not a pass, and are not in the PR. Next after these stills is the CEO's eye via Chief Of Staff; QA did not hear the CEO. Orb B is UX r4 from an EA trial, not a CEO typed pick of the orb shape.
2. Kit-review notes 2–7 (Ruling 3's Merchant `robe()` vs the custom coat, K1 layer `"back"`, the hands showing now, PUSH-LIST / VERIFY / Acceptance naming `[32, 48]` only, the CEO 13:23 line without its via, the `ref/expected` file encoding) were not edited for. They remain notes. The new test's L12 still mentions the kit's `ref/` path in a comment only; it does not read `ref/` at test time (EA's check: 0 reads).
3. The hand-back's Helpers section names the builder's own scratch log paths. Hand-back text only, not on the 11 Files-list paths.
4. Attribution: Chief Of Staff's verify (read-only, on the code head), green at the code head, plant lanes and equivalence 58/0 stay Chief Of Staff's; QA did not rerun the equivalence or Chief Of Staff's verify, and QA's green, tsc, `??`, pack, both bakes, A3a, pins, plants, C14 and anchor counts are QA's runs on tree `24fb3562`. The equivalence 58/0 on the merge in this record is the EA's run, as are the green and plants on the merge listed in (f).
5. Open questions: none in this step. The Cleric-neck open question 1, ART2b3's open questions 1–3 and ART2b1's open questions 1–5 stay open. Not ART2b4. Not F5. No walks. No plan row. Human body style is not locked.

The four ART1c2 carries and the five ART1c1 carries remain open, as do ART2b1's `stoneCell`/`rockCell` bake cost, DSK's three F3b points, `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI group. See `docs/qa/step-art1c2-review.md`, `docs/qa/step-art1c1-review.md` and `docs/rebuild/step-art1c2.md`.

## (f) Rebuild check

From a worktree at `85c6d290` (or at `04c6e3f4`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1280 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 x2
python3 handoff/steps/tests/step-art2-robe-family/plants-art2-robe-family.py   # 35/35
python3 -c "p='handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py'; R='M1 M2'.split(); s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"
# 6/6
python3 handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py   # 27/27
python3 handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py         # 35/35
python3 -c "p='handoff/steps/tests/step-art2b2-folk/plants-art2b2.py'; R='F10 F14 F19 F20 C14'.split(); s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"
# 65/65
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
# C14 cross-check: in tools/art-bake/body.ts replace `const gap = view === "front" ? or(s.gap, 0) : 0;` by `const gap = or(s.gap, 0);`; `node --test tests/tools/art2b3-wolf.test.ts` must fail ("the gap is front-only: back"); restore body.ts (blob 4977e22c)
(cd handoff/steps/tests/step-art2-robe-family && sha256sum -c SHA256SUMS)   # 14/14
git diff --numstat 6421b00c 85c6d290 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'
# 293 + 36 = 329 counted (folk.ts 47, art2-robe-family test 251, art2b2 16, art2b3 9, cleric-neck 6); the PNGs count 0; the manifest is excluded
node tools/art-bake/pack.ts
# ten lines (ground, oak-400, oak-417, house-red, knight, archer, cleric, villager, merchant, wolf); git status clean; committed PNGs and pack-manifest.json reproduced
node tools/art-bake/bake.ts "$(mktemp -d)" 32 48
# twenty-six lines (crate ... farmer); manifest hash 57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01 (equal to the base)
node tools/art-bake/bake.ts "$(mktemp -d)"
# the default [32] bake (all tiles), thirteen lines; manifest hash 5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161 (equal to the base)
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped tests must also match their sha256s `e49eccae574d3040feeeee6324b53d10bb2a0b92df5941efd42839cd9d2fdc0f`, `9520544ba0c846b3a540663485e9550735c48ac8bfd12ff6d9f1c4f9e018da87`, `0798a65190617a45fc52c09c2e386a1698a386dbe716783c2629576904608e86` and `64dc96af7d62fb0af650d2b66f96d92cf04cfd15d884bbfaf62295c37de3ac6a`.

**Closed here:** the robe-family stills under UX look r4 § 2: the five humanoids in one covering garment each with covering sleeves under the Cleric-neck rule (`robe()` over `NECK`), one static tell each (Archer hood, Villager pointed hat, Merchant open tome, Cleric `glow:2` orb by ruling B, Knight none); five unit PNGs and those 5 assets' manifest fields regenerated; both bake hashes unchanged (`[32, 48]` `57bb178c…`, default `[32]` `5a80b053…`); the ruled edits in three tests, the new shipped test, and ART2b2's F14, F19, F20, C14 and the Cleric-neck's M1, M2 plants retired. `body.ts`, `pack.ts`, the bake CLI, RECIPES, `ground.ts`, `oak.ts`, `wolf.ts`, the house, the terrains, the Wolf and `src/` are unchanged.

**Next:** the CEO's eye on the result via Chief Of Staff. This step is not a look pass (the sheets are previews, not a pass) and does not settle body style. ART2b4 (walks) is not started, F5 is not started, and no plan row was added. Product at `85c6d290`; current main `04c6e3f4` is that merge plus the r1 QA review doc. Until this record lands, the base for any later kit is the merge `85c6d290` / main `04c6e3f4`.

## Blob check

Each file must have exactly this git blob id at `85c6d290`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/recipes/folk.ts` | `43a75a39a47b94a077e270e52a7286d65d12e975` | 63 |
| `tests/tools/art2-robe-family.test.ts` | `68f0ec24adeed8cf254c7fecaef8b15a9ccf8870` | 251 |
| `tests/tools/art2b2-folk.test.ts` | `575be71c1a35957c15c366e1bd3f54f609b5d748` | 112 |
| `tests/tools/art2b3-wolf.test.ts` | `9501e77755cb1ae02a531c46908c87ed370fd9cf` | 113 |
| `tests/tools/art2-cleric-neck.test.ts` | `3299c3f1bf2132c1cbee5f6331a35b4a9a2f894c` | 89 |
| `tools/art-bake/pack-manifest.json` | `8347d3e9dcaf5834defd39adae76471218cda4df` | 2476 |
| `tools/art-bake/package.json` | `610c4b65dd687adf170eb56d9da561a1332f3737` | 7 (unchanged) |
| `tools/art-bake/pack.ts` | `b1ed2ea8bca13be146e45e471f0df25e3a43216f` | 143 (unchanged) |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |
| `tools/art-bake/pack/knight-32.png` | `41c3408053b3ef6e712003638b03ef2da686b275` | binary |
| `tools/art-bake/pack/archer-32.png` | `4f7629ea1c780ed0fb702d70e327352cbfd4695c` | binary |
| `tools/art-bake/pack/cleric-32.png` | `65220588f6e936117bf9f3190113b147df3e335b` | binary |
| `tools/art-bake/pack/villager-32.png` | `aa4c15ef625599feba053dcfc5da8aee3f7f76d0` | binary |
| `tools/art-bake/pack/merchant-32.png` | `2e0a40c8824fc776b707f8dd6ad85f9a77e1bd7f` | binary |

Note: sha256 `9fca12c7…` is `folk.ts`'s file sha256; its git blob id is `43a75a39a47b94a077e270e52a7286d65d12e975`. `pack.ts`'s git blob id is `b1ed2ea8bca13be146e45e471f0df25e3a43216f`; `d7d05382…` is its file sha256 and the manifest's `script.sha256`.

## Appendix: full code as merged (step ART2 robe-family, PR #135)

### `tools/art-bake/recipes/folk.ts` (edited)

The exact diff from `6421b00c`:

```diff
diff --git a/tools/art-bake/recipes/folk.ts b/tools/art-bake/recipes/folk.ts
index 414c754..43a75a3 100644
--- a/tools/art-bake/recipes/folk.ts
+++ b/tools/art-bake/recipes/folk.ts
@@ -1,21 +1,19 @@
-import { BIPED, SK, type Garment, type Layer, type Unit } from "../body.ts";
+import { BIPED, SCALE, SK, type Garment, type Layer, type Level, type Unit } from "../body.ts";
 
 const tube = (name: string, layer: Layer, ramp: string, a: string, b: string, ra: number, rb: number, t0 = 0, t1 = 1): Garment => ({ name, layer, ramp, shape: { k: "tube", a, b, ra, rb, t0, t1 } });
-const legs = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("thighs", layer, ramp, "hip*", "knee*", 3.2 + pad, 2.6 + pad), tube("shins", layer, ramp, "knee*", "ankle*", 2.6 + pad, 2 + pad, 0, t1)];
-const sleeves = (ramp: string, layer: Layer, pad: number, t1 = 1): Garment[] => [tube("uppers", layer, ramp, "sh*", "elbow*", 2.4 + pad, 2.1 + pad), tube("fores", layer, ramp, "elbow*", "hand*", 2.1 + pad, 1.8 + pad, 0, t1)];
 const boots = (ramp: string): Garment => tube("boots", "under", ramp, "ankle*", "toe*", 2, 1.8);
-const shirt = (name: string, ramp: string, layer: Layer, w: number, hem: number, wide: number): Garment => ({ name, layer, ramp, shape: { k: "slab", lv: [[35.8, SK.SH_W * w - 3.8, 3.6], [33.6, SK.SH_W * w - 1.2, 4.6], [26, 6.4 * w, 4.8], [hem, wide, 4.8]] } });
 const hair = (ramp: string): Garment[] => [
   { name: "hair", layer: "hat", ramp, cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 5.6, ry: 3.6, rz: 5.4, dz: -0.8 } },
   { name: "hairback", layer: "hat", ramp, face: "back", shape: { k: "ell", at: "head", dx: 0, dy: 0.2, rx: 5.6, ry: 5.6, rz: 4.4, dz: -1.6 } },
 ];
+const NECK: Level = [40, 2.6, 3.8];
+const robe = (name: string, ramp: string, w: number, slope: number, hem: number, wide: number, deep: number): Garment => ({ name, layer: "outer", ramp, shape: { k: "slab", lv: [NECK, [37, slope, 4.4], [33.6, SK.SH_W * w - 1.4, 4.6], [24, SK.SH_W * w - 1.4, 5.4], [hem, wide, deep]] } });
+const tome = (name: string, ramp: string, row: number, a: number, b: number, c = row): Garment => ({ name, layer: "hat", ramp, shape: { k: "line", a: [(a - 17.5) / SCALE, (45.5 - row) / SCALE, (a - 42.5) / SCALE], b: [(b - 17.5) / SCALE, (45.5 - c) / SCALE, (b - 42.5) / SCALE], r: 0.7 } });
 export const KNIGHT: Unit = { name: "knight", from: "knight5 (ART1d3)", w: 1, skin: "skin:4", visor: true, noMirror: true, rig: BIPED, rows: [
-  ...legs("steel:5", "under", 0),
   boots("steel:5"),
-  ...sleeves("steel:5", "under", 0),
-  shirt("breastplate", "steel:5", "outer", 1, 15, 6),
+  robe("surcoat", "steel:5", 1, 7.2, 1.6, 11, 7),
+  tube("sleeves", "outer", "steel:5", "sh*", "hand*", 2.6, 3.2, 0, 0.82),
   { name: "gauntlets", layer: "outer", ramp: "steel:5", shape: { k: "ell", at: "hand*", dx: 0, dy: -0.8, rx: 2.1, ry: 2.3 } },
-  { name: "gorget", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: -8, rx: 4.4, ry: 2.6, rz: 4 } },
   { name: "belt", layer: "outer", ramp: "gold:3", shape: { k: "slab", lv: [[23.4, 6.1, 4.6], [21.8, 6.2, 4.6]] } },
   { name: "tabard", layer: "outer", ramp: "team_blue:4", shape: { k: "slab", lv: [[21.8, 6.2, 1.2], [11.8, 6.8, 1.2]], oz: 4.8, notch: 2.1 } },
   { name: "pauldrons", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "sh*", dx: 0.4, dy: 1, rx: 4.2, ry: 3.2, rz: 3.6 } },
@@ -23,12 +21,10 @@ export const KNIGHT: Unit = { name: "knight", from: "knight5 (ART1d3)", w: 1, sk
 ]};
 export const ARCHER: Unit = { name: "archer", from: "new (UX)", w: 0.9, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
   { name: "quiver", layer: "back", ramp: "leather:3", face: "back", shape: { k: "line", a: [6, 39, -5], b: [-3, 22, -5], r: 2.2 } },
-  ...legs("pants:3", "under", 0),
   boots("leather:3"),
-  ...sleeves("shirt_green:4", "under", 0),
-  shirt("jerkin", "leather:3", "outer", 0.9, 14.5, 6.6),
-  { name: "belt", layer: "outer", ramp: "pants:3", shape: { k: "slab", lv: [[23.2, 5.8, 4.8], [21.8, 5.9, 4.8]] } },
-  tube("bracers", "outer", "leather:3", "elbow*", "hand*", 2.3, 2.1, 0.35, 0.85),
+  robe("cloak", "leather:3", 0.9, 6.2, 1.6, 12.5, 8),
+  tube("sleeves", "outer", "leather:3", "sh*", "hand*", 2.6, 3.4, 0, 0.82),
+  { name: "belt", layer: "outer", ramp: "pants:3", shape: { k: "slab", lv: [[23.2, 7.9, 5.6], [21.8, 8.1, 5.7]] } },
   { name: "hood", layer: "hat", ramp: "shirt_green:4", cast: true, hole: [-1.4, 3.8, 3.6, 2.6], shape: { k: "ell", at: "head", dx: 0, dy: 0.8, rx: 6.4, ry: 6.6, rz: 6.2 } },
   { name: "hoodtip", layer: "hat", ramp: "shirt_green:4", shape: { k: "line", a: [0, 50.5, -1], b: [0, 53.8, -4.2], r: 1.2 } },
 ]};
@@ -37,21 +33,30 @@ export const CLERIC: Unit = { name: "cleric", from: "new (UX)", w: 0.88, skin: "
   { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[40, 2.6, 3.6], [37, 6, 4.4], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
   tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),
   ...hair("hair:3"),
+  { name: "orb", layer: "hat", ramp: "glow:2", shape: { k: "ell", at: "shR", dx: 4.15, dy: 7.625, rx: 1.8, ry: 1.8, rz: 1.8, dz: -10.225 } },
 ]};
 export const VILLAGER: Unit = { name: "villager", from: "boy (ART1d3)", w: 0.82, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
-  ...legs("pants:3", "under", -0.2, 0.55),
-  tube("cuffs", "under", "pants:3", "knee*", "ankle*", 2.6, 2.5, 0.45, 0.58),
   boots("hair:3"),
-  shirt("shirt", "shirt_green:4", "under", 0.82, 15, 6.2),
-  tube("sleeves", "under", "shirt_green:4", "sh*", "elbow*", 2.5, 2.2, 0, 0.55),
+  robe("tunic", "shirt_green:4", 0.82, 6.2, 1.6, 8.6, 6),
+  tube("sleeves", "outer", "shirt_green:4", "sh*", "hand*", 2.4, 3.2, 0, 0.82),
   ...hair("hair:3"),
+  { name: "brim", layer: "hat", ramp: "petal_purple:2", shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 7.6, ry: 1.3, rz: 7.2 } },
+  { name: "hat", layer: "hat", ramp: "petal_purple:2", shape: { k: "slab", lv: [[56, 0.4, 0.4], [49.4, 4.8, 4.6]], oz: 0.2 } },
 ]};
 export const MERCHANT: Unit = { name: "merchant", from: "farmer (ART1d3)", w: 0.95, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
-  ...legs("pants:3", "under", 0),
   boots("pants:3"),
-  { name: "apron", layer: "under", ramp: "straw:4", face: "front", shape: { k: "slab", lv: [[27, 3.4, 0.8], [10.4, 3.8, 0.8]], oz: 4.6 } },
-  { name: "coat", layer: "outer", ramp: "shirt_red:4", shape: { k: "slab", lv: [[35.8, 5.9, 3.8], [33.6, 8.6, 4.8], [26, 6.6, 5], [9.4, 8.2, 5.6]], gap: 2.6 } },
-  ...sleeves("shirt_red:4", "outer", 0.2),
+  { name: "coat", layer: "outer", ramp: "shirt_red:4", shape: { k: "slab", lv: [NECK, [37, 6.7, 4.4], [33.6, 8.6, 4.8], [27, 7, 5], [1.6, 9.4, 6.4]] } },
+  { name: "apron", layer: "outer", ramp: "straw:4", face: "front", shape: { k: "slab", lv: [[27, 3.4, 0.8], [10.4, 3.8, 0.8]], oz: 4.6 } },
+  tube("sleeves", "outer", "shirt_red:4", "sh*", "hand*", 2.6, 2.6, 0, 0.82),
+  tome("pages", "straw:4", 10, 28, 29),
+  tome("pages", "straw:4", 10, 31, 32),
+  tome("pages", "straw:4", 11, 28, 32),
+  tome("pages", "straw:3", 12, 28, 32),
+  tome("pages", "straw:4", 13, 28, 32),
+  tome("spine", "pants:3", 11, 30, 30, 13),
+  tome("cover", "pants:3", 14, 27, 33),
+  tome("cover", "pants:3", 12, 27, 27, 13),
+  tome("cover", "pants:3", 12, 33, 33, 13),
   { name: "brim", layer: "hat", ramp: "straw:4", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.4, rx: 14, ry: 1.6, rz: 13 } },
   { name: "crown", layer: "hat", ramp: "straw:4", shape: { k: "ell", at: "head", dx: 0, dy: 5.6, rx: 5, ry: 3.4, rz: 5 } },
 ]};
```

The whole file at `85c6d290` (63 lines, git blob `43a75a39a47b94a077e270e52a7286d65d12e975`):

```ts
import { BIPED, SCALE, SK, type Garment, type Layer, type Level, type Unit } from "../body.ts";

const tube = (name: string, layer: Layer, ramp: string, a: string, b: string, ra: number, rb: number, t0 = 0, t1 = 1): Garment => ({ name, layer, ramp, shape: { k: "tube", a, b, ra, rb, t0, t1 } });
const boots = (ramp: string): Garment => tube("boots", "under", ramp, "ankle*", "toe*", 2, 1.8);
const hair = (ramp: string): Garment[] => [
  { name: "hair", layer: "hat", ramp, cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 5.6, ry: 3.6, rz: 5.4, dz: -0.8 } },
  { name: "hairback", layer: "hat", ramp, face: "back", shape: { k: "ell", at: "head", dx: 0, dy: 0.2, rx: 5.6, ry: 5.6, rz: 4.4, dz: -1.6 } },
];
const NECK: Level = [40, 2.6, 3.8];
const robe = (name: string, ramp: string, w: number, slope: number, hem: number, wide: number, deep: number): Garment => ({ name, layer: "outer", ramp, shape: { k: "slab", lv: [NECK, [37, slope, 4.4], [33.6, SK.SH_W * w - 1.4, 4.6], [24, SK.SH_W * w - 1.4, 5.4], [hem, wide, deep]] } });
const tome = (name: string, ramp: string, row: number, a: number, b: number, c = row): Garment => ({ name, layer: "hat", ramp, shape: { k: "line", a: [(a - 17.5) / SCALE, (45.5 - row) / SCALE, (a - 42.5) / SCALE], b: [(b - 17.5) / SCALE, (45.5 - c) / SCALE, (b - 42.5) / SCALE], r: 0.7 } });
export const KNIGHT: Unit = { name: "knight", from: "knight5 (ART1d3)", w: 1, skin: "skin:4", visor: true, noMirror: true, rig: BIPED, rows: [
  boots("steel:5"),
  robe("surcoat", "steel:5", 1, 7.2, 1.6, 11, 7),
  tube("sleeves", "outer", "steel:5", "sh*", "hand*", 2.6, 3.2, 0, 0.82),
  { name: "gauntlets", layer: "outer", ramp: "steel:5", shape: { k: "ell", at: "hand*", dx: 0, dy: -0.8, rx: 2.1, ry: 2.3 } },
  { name: "belt", layer: "outer", ramp: "gold:3", shape: { k: "slab", lv: [[23.4, 6.1, 4.6], [21.8, 6.2, 4.6]] } },
  { name: "tabard", layer: "outer", ramp: "team_blue:4", shape: { k: "slab", lv: [[21.8, 6.2, 1.2], [11.8, 6.8, 1.2]], oz: 4.8, notch: 2.1 } },
  { name: "pauldrons", layer: "outer", ramp: "steel:5", cast: true, shape: { k: "ell", at: "sh*", dx: 0.4, dy: 1, rx: 4.2, ry: 3.2, rz: 3.6 } },
  { name: "helm", layer: "hat", ramp: "steel:5", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 0.4, rx: 5.8, ry: 6.2, rz: 5.8 } },
]};
export const ARCHER: Unit = { name: "archer", from: "new (UX)", w: 0.9, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  { name: "quiver", layer: "back", ramp: "leather:3", face: "back", shape: { k: "line", a: [6, 39, -5], b: [-3, 22, -5], r: 2.2 } },
  boots("leather:3"),
  robe("cloak", "leather:3", 0.9, 6.2, 1.6, 12.5, 8),
  tube("sleeves", "outer", "leather:3", "sh*", "hand*", 2.6, 3.4, 0, 0.82),
  { name: "belt", layer: "outer", ramp: "pants:3", shape: { k: "slab", lv: [[23.2, 7.9, 5.6], [21.8, 8.1, 5.7]] } },
  { name: "hood", layer: "hat", ramp: "shirt_green:4", cast: true, hole: [-1.4, 3.8, 3.6, 2.6], shape: { k: "ell", at: "head", dx: 0, dy: 0.8, rx: 6.4, ry: 6.6, rz: 6.2 } },
  { name: "hoodtip", layer: "hat", ramp: "shirt_green:4", shape: { k: "line", a: [0, 50.5, -1], b: [0, 53.8, -4.2], r: 1.2 } },
]};
export const CLERIC: Unit = { name: "cleric", from: "new (UX)", w: 0.88, skin: "skin:4", visor: false, noMirror: true, rig: BIPED, rows: [
  boots("leather:3"),
  { name: "robe", layer: "outer", ramp: "wall:5", shape: { k: "slab", lv: [[40, 2.6, 3.6], [37, 6, 4.4], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]] } },
  tube("sleeves", "outer", "wall:5", "sh*", "hand*", 2.6, 3.8, 0, 0.82),
  ...hair("hair:3"),
  { name: "orb", layer: "hat", ramp: "glow:2", shape: { k: "ell", at: "shR", dx: 4.15, dy: 7.625, rx: 1.8, ry: 1.8, rz: 1.8, dz: -10.225 } },
]};
export const VILLAGER: Unit = { name: "villager", from: "boy (ART1d3)", w: 0.82, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
  boots("hair:3"),
  robe("tunic", "shirt_green:4", 0.82, 6.2, 1.6, 8.6, 6),
  tube("sleeves", "outer", "shirt_green:4", "sh*", "hand*", 2.4, 3.2, 0, 0.82),
  ...hair("hair:3"),
  { name: "brim", layer: "hat", ramp: "petal_purple:2", shape: { k: "ell", at: "head", dx: 0, dy: 3.2, rx: 7.6, ry: 1.3, rz: 7.2 } },
  { name: "hat", layer: "hat", ramp: "petal_purple:2", shape: { k: "slab", lv: [[56, 0.4, 0.4], [49.4, 4.8, 4.6]], oz: 0.2 } },
]};
export const MERCHANT: Unit = { name: "merchant", from: "farmer (ART1d3)", w: 0.95, skin: "skin:4", visor: false, noMirror: false, rig: BIPED, rows: [
  boots("pants:3"),
  { name: "coat", layer: "outer", ramp: "shirt_red:4", shape: { k: "slab", lv: [NECK, [37, 6.7, 4.4], [33.6, 8.6, 4.8], [27, 7, 5], [1.6, 9.4, 6.4]] } },
  { name: "apron", layer: "outer", ramp: "straw:4", face: "front", shape: { k: "slab", lv: [[27, 3.4, 0.8], [10.4, 3.8, 0.8]], oz: 4.6 } },
  tube("sleeves", "outer", "shirt_red:4", "sh*", "hand*", 2.6, 2.6, 0, 0.82),
  tome("pages", "straw:4", 10, 28, 29),
  tome("pages", "straw:4", 10, 31, 32),
  tome("pages", "straw:4", 11, 28, 32),
  tome("pages", "straw:3", 12, 28, 32),
  tome("pages", "straw:4", 13, 28, 32),
  tome("spine", "pants:3", 11, 30, 30, 13),
  tome("cover", "pants:3", 14, 27, 33),
  tome("cover", "pants:3", 12, 27, 27, 13),
  tome("cover", "pants:3", 12, 33, 33, 13),
  { name: "brim", layer: "hat", ramp: "straw:4", cast: true, shape: { k: "ell", at: "head", dx: 0, dy: 3.4, rx: 14, ry: 1.6, rz: 13 } },
  { name: "crown", layer: "hat", ramp: "straw:4", shape: { k: "ell", at: "head", dx: 0, dy: 5.6, rx: 5, ry: 3.4, rz: 5 } },
]};
export const FOLK: readonly Unit[] = [KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT];
```


### `tests/tools/art2-robe-family.test.ts` (new)

The whole file at `85c6d290` (251 lines, git blob `68f0ec24adeed8cf254c7fecaef8b15a9ccf8870`, sha256 `e49eccae574d3040feeeee6324b53d10bb2a0b92df5941efd42839cd9d2fdc0f`):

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
  "wolf-32.png": "d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f",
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

test("the Wolf, the house, the ground and the two oaks keep the base's pack PNGs byte for byte", () => {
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

### `tests/tools/art2b2-folk.test.ts` (edited)

The exact diff from `6421b00c`:

```diff
diff --git a/tests/tools/art2b2-folk.test.ts b/tests/tools/art2b2-folk.test.ts
index 2361331..575be71 100644
--- a/tests/tools/art2b2-folk.test.ts
+++ b/tests/tools/art2b2-folk.test.ts
@@ -11,13 +11,13 @@ import { colourise } from "../../tools/art-bake/sprite.ts";
 
 // From the kit's ref/ref-art2b2.py: each unit's idle sheet (front, back, side cells), RGBA sha256, and the 5 sheets as one black-fill silhouette sheet.
 const PINS: Readonly<Record<string, string>> = {
-  knight: "93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff",
-  archer: "503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7",
-  cleric: "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0",
-  villager: "ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f",
-  merchant: "a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5",
+  knight: "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b",
+  archer: "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f",
+  cleric: "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def",
+  villager: "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc",
+  merchant: "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b",
 };
-const SILHOUETTES = "e837fcc0db6f00a68addc9c6b816f0ef03f925c33139c734a869f9640d5d9b4c";
+const SILHOUETTES = "508a558f047424556cf20bbfd4a30539d536fdd183030fd90f59378c7b9393a3";
 const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
 const mask = (u: Unit, view: (typeof VIEWS)[number]): boolean[] => Array.from(colourise(unitView(u, view)).filter((_v, i) => i % 4 === 3), (a) => a > 0);
 const rows = (m: readonly boolean[]): number[] => Array.from({ length: CELL.h }, (_v, y) => m.slice(y * CELL.w, (y + 1) * CELL.w).filter(Boolean).length);
@@ -52,7 +52,7 @@ test("palette rules: at most 16 colours per unit, all from palette.json's ramps,
   for (const u of FOLK) {
     const sheet = unitSheet(u);
     const used = hexes(sheet.rgba);
-    assert.ok(used.size <= 16 && [...used].every((h) => all.has(h)), `${u.name}: ${used.size} colours`);
+    assert.ok(used.size <= (u === CLERIC ? 18 : 16) && [...used].every((h) => all.has(h)), `${u.name}: ${used.size} colours (the Cleric 18 for its glow orb only, UX look r4 §2)`);
     for (let i = 0; i < sheet.w * sheet.h; i++) {
       const x = i % sheet.w;
       const edge = [i - 1, i + 1, i - sheet.w, i + sheet.w].some((n) => n < 0 || n >= sheet.w * sheet.h || sheet.rgba[n * 4 + 3] === 0 || (n % sheet.w) - x > 1 || x - (n % sheet.w) > 1);
@@ -78,7 +78,7 @@ test("UX's unit rulings read in the fronts: pauldrons wider than the head, a poi
   for (const u of FOLK) {
     const f = mask(u, "front");
     const mirrored = f.every((b, i) => b === f[Math.floor(i / CELL.w) * CELL.w + CELL.w - 1 - (i % CELL.w)]);
-    assert.equal(mirrored, u !== ARCHER, `${u.name} symmetric`);
+    assert.equal(mirrored, u === KNIGHT || u === VILLAGER, `${u.name} symmetric`);
   }
   assert.deepEqual(FOLK.map((u) => u.noMirror), [true, true, true, false, false]);
 });
```

The whole file at `85c6d290` (112 lines, git blob `575be71c1a35957c15c366e1bd3f54f609b5d748`, sha256 `9520544ba0c846b3a540663485e9550735c48ac8bfd12ff6d9f1c4f9e018da87`):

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

### `tests/tools/art2b3-wolf.test.ts` (edited)

The exact diff from `6421b00c`:

```diff
diff --git a/tests/tools/art2b3-wolf.test.ts b/tests/tools/art2b3-wolf.test.ts
index 5467b0f..9501e77 100644
--- a/tests/tools/art2b3-wolf.test.ts
+++ b/tests/tools/art2b3-wolf.test.ts
@@ -12,7 +12,7 @@ import { colourise } from "../../tools/art-bake/sprite.ts";
 
 // From the kit's ref/ref-art2b3.py: the Wolf's idle sheet (front, back, side cells) and the 6 sheets as one black-fill silhouette sheet.
 const PIN = "a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946";
-const SILHOUETTES6 = "452761ca5d09922779c959c7e67652b2ada987f8b249356c2e05e17b042ee8b5";
+const SILHOUETTES6 = "35332cb833781991a8573bb2c2ae38110ad1c26245e72b08b6124647b78d3a6b";
 const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
 const mask = (u: Unit, view: (typeof VIEWS)[number]): boolean[] => Array.from(colourise(unitView(u, view)).filter((_v, i) => i % 4 === 3), (a) => a > 0);
 const count = (m: readonly boolean[], x0: number, x1: number, y0: number, y1: number): number => m.filter((b, i) => b && i % CELL.w >= x0 && i % CELL.w < x1 && Math.floor(i / CELL.w) >= y0 && Math.floor(i / CELL.w) < y1).length;
@@ -106,7 +106,8 @@ test("bad Wolf data throws and names the row: an unknown joint, a rig with no he
 });
 
 test("a slab notch of 0 is no notch, even on a slab with a front gap (QA ART2b2 carry)", () => {
-  const coat = (notch: number): Unit => ({ ...MERCHANT, rows: MERCHANT.rows.map((g) => (g.name === "coat" && g.shape.k === "slab" ? { ...g, shape: { ...g.shape, notch } } : g)) });
-  assert.deepEqual(unitView(coat(0), "front").step, unitView(MERCHANT, "front").step);
-  assert.notDeepEqual(unitView(coat(1), "front").step, unitView(MERCHANT, "front").step);
+  const coat = (notch: { notch?: number }): Unit => ({ ...MERCHANT, rows: MERCHANT.rows.map((g) => (g.name === "coat" && g.shape.k === "slab" ? { ...g, shape: { ...g.shape, gap: 2.6, ...notch } } : g)) });
+  assert.deepEqual(unitView(coat({ notch: 0 }), "front").step, unitView(coat({}), "front").step);
+  assert.notDeepEqual(unitView(coat({ notch: 1 }), "front").step, unitView(coat({}), "front").step);
+  for (const view of ["back", "side"] as const) assert.deepEqual(unitView(coat({}), view).step, unitView(MERCHANT, view).step, `the gap is front-only: ${view}`);
 });
```

The whole file at `85c6d290` (113 lines, git blob `9501e77755cb1ae02a531c46908c87ed370fd9cf`, sha256 `0798a65190617a45fc52c09c2e386a1698a386dbe716783c2629576904608e86`):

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
  const coat = (notch: { notch?: number }): Unit => ({ ...MERCHANT, rows: MERCHANT.rows.map((g) => (g.name === "coat" && g.shape.k === "slab" ? { ...g, shape: { ...g.shape, gap: 2.6, ...notch } } : g)) });
  assert.deepEqual(unitView(coat({ notch: 0 }), "front").step, unitView(coat({}), "front").step);
  assert.notDeepEqual(unitView(coat({ notch: 1 }), "front").step, unitView(coat({}), "front").step);
  for (const view of ["back", "side"] as const) assert.deepEqual(unitView(coat({}), view).step, unitView(MERCHANT, view).step, `the gap is front-only: ${view}`);
});
```

### `tests/tools/art2-cleric-neck.test.ts` (edited)

The exact diff from `6421b00c`:

```diff
diff --git a/tests/tools/art2-cleric-neck.test.ts b/tests/tools/art2-cleric-neck.test.ts
index 3b365a2..3299c3f 100644
--- a/tests/tools/art2-cleric-neck.test.ts
+++ b/tests/tools/art2-cleric-neck.test.ts
@@ -8,7 +8,7 @@ import { CLERIC, FOLK } from "../../tools/art-bake/recipes/folk.ts";
 import { colourise } from "../../tools/art-bake/sprite.ts";
 
 // From the kit's ref/ref-art2-cleric-neck.py: the Cleric's idle sheet (front, back, side cells) under UX's neck rule (CEO idle eye pass, 3 Dec 13:15 London).
-const PIN = "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0";
+const PIN = "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def";
 const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
 const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
 const steps = (name: string): string[] => Object.entries(PALETTE.ramps).filter(([n]) => n === name).flatMap(([, r]) => r.map((h) => h.toLowerCase()));
@@ -16,7 +16,7 @@ const KINDS = ["skin", "wall", "hair"] as const;
 
 // Each pixel of a 1x cell as "<ramp>" or "<ramp>0" (that ramp's darkest step: a line or outline), "" when empty, "other" for any other ramp.
 function cell(view: View): string[] {
-  const rgba = colourise(unitView(CLERIC, view));
+  const rgba = colourise(unitView({ ...CLERIC, rows: CLERIC.rows.filter((g) => g.name !== "orb") }, view));
   return Array.from({ length: CELL.w * CELL.h }, (_v, i) => {
     if (rgba.subarray(i * 4 + 3, i * 4 + 4).every((a) => a === 0)) return "";
     const h = hex(rgba, i);
@@ -41,7 +41,7 @@ function neck(view: View): { readonly k: (x: number, y: number) => string; reado
 test("the Cleric's idle sheet matches the ref under the neck rule: front, back and side cells of 36 x 48, and the other four humanoids keep their rows", () => {
   const sheet = unitSheet(CLERIC);
   assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PIN]);
-  assert.deepEqual(CLERIC.rows.map((g) => g.name), ["boots", "robe", "sleeves", "hair", "hairback"], "no collar row");
+  assert.deepEqual(CLERIC.rows.map((g) => (g.name === "orb" ? `orb ${g.ramp}` : g.name)), ["boots", "robe", "sleeves", "hair", "hairback", "orb glow:2"], "no collar row");
   assert.deepEqual(FOLK.map((u) => u.name), ["knight", "archer", "cleric", "villager", "merchant"]);
 });
 
```

The whole file at `85c6d290` (89 lines, git blob `3299c3f1bf2132c1cbee5f6331a35b4a9a2f894c`, sha256 `64dc96af7d62fb0af650d2b66f96d92cf04cfd15d884bbfaf62295c37de3ac6a`):

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { CELL, unitSheet, unitView, VIEWS, type View } from "../../tools/art-bake/body.ts";
import { PALETTE } from "../../tools/art-bake/palette.ts";
import { CLERIC, FOLK } from "../../tools/art-bake/recipes/folk.ts";
import { colourise } from "../../tools/art-bake/sprite.ts";

// From the kit's ref/ref-art2-cleric-neck.py: the Cleric's idle sheet (front, back, side cells) under UX's neck rule (CEO idle eye pass, 3 Dec 13:15 London).
const PIN = "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def";
const sha = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");
const hex = (rgba: Uint8Array, i: number): string => `#${Array.from(rgba.subarray(i * 4, i * 4 + 3), (c) => c.toString(16).padStart(2, "0")).join("")}`;
const steps = (name: string): string[] => Object.entries(PALETTE.ramps).filter(([n]) => n === name).flatMap(([, r]) => r.map((h) => h.toLowerCase()));
const KINDS = ["skin", "wall", "hair"] as const;

// Each pixel of a 1x cell as "<ramp>" or "<ramp>0" (that ramp's darkest step: a line or outline), "" when empty, "other" for any other ramp.
function cell(view: View): string[] {
  const rgba = colourise(unitView({ ...CLERIC, rows: CLERIC.rows.filter((g) => g.name !== "orb") }, view));
  return Array.from({ length: CELL.w * CELL.h }, (_v, i) => {
    if (rgba.subarray(i * 4 + 3, i * 4 + 4).every((a) => a === 0)) return "";
    const h = hex(rgba, i);
    const kind = KINDS.find((k) => steps(k).includes(h));
    if (kind === undefined) return "other";
    return steps(kind).indexOf(h) === 0 ? `${kind}0` : kind;
  });
}

// The neck as UX's rule reads it: the chin row is the row above the robe's top at the cell's middle columns (17, 18); the jaw is that row's head pixels.
function neck(view: View): { readonly k: (x: number, y: number) => string; readonly chin: number; readonly jaw: readonly number[]; readonly width: (y: number) => number } {
  const px = cell(view);
  const k = (x: number, y: number): string => (x < 0 || y < 0 || x >= CELL.w || y >= CELL.h ? "" : at(px, y * CELL.w + x));
  const top = Array.from({ length: CELL.h }, (_v, y) => y).find((y) => y > 8 && (k(17, y).startsWith("wall") || k(18, y).startsWith("wall")));
  assert.ok(top !== undefined, `${view}: the robe reaches the middle columns`);
  const chin = top - 1;
  const jaw = Array.from({ length: CELL.w }, (_v, x) => x).filter((x) => k(x, chin).startsWith(view === "back" ? "hair" : "skin") || k(x, chin).startsWith("skin"));
  const width = (y: number): number => Array.from({ length: CELL.w }, (_v, x) => x).filter((x) => k(x, y) !== "").length;
  return { k, chin, jaw, width };
}

test("the Cleric's idle sheet matches the ref under the neck rule: front, back and side cells of 36 x 48, and the other four humanoids keep their rows", () => {
  const sheet = unitSheet(CLERIC);
  assert.deepEqual([sheet.w, sheet.h, sha(sheet.rgba)], [108, 48, PIN]);
  assert.deepEqual(CLERIC.rows.map((g) => (g.name === "orb" ? `orb ${g.ramp}` : g.name)), ["boots", "robe", "sleeves", "hair", "hairback", "orb glow:2"], "no collar row");
  assert.deepEqual(FOLK.map((u) => u.name), ["knight", "archer", "cleric", "villager", "merchant"]);
});

test("UX's neck rule, front, back and side at 1x: the robe's neckline touches the chin outline, no dark 2 px block and no gap pixel under the chin", () => {
  for (const view of VIEWS) {
    const { k, chin, jaw } = neck(view);
    assert.deepEqual([chin, jaw.length >= 4], [13, true], `${view}: the chin row and the jaw`);
    const lo = Math.min(...jaw);
    const hi = Math.max(...jaw);
    for (let x = lo; x <= hi; x++) assert.ok(k(x, chin + 1).startsWith("wall"), `${view}: the robe touches the chin at x ${x} (no skin, no gap pixel)`);
    for (let x = lo - 2; x <= hi + 1; x++) {
      const block = k(x, chin + 1) === "wall0" && k(x + 1, chin + 1) === "wall0" && k(x - 1, chin + 1).startsWith("skin") && k(x + 2, chin + 1).startsWith("skin");
      assert.equal(block, false, `${view}: a dark 2 px block under the chin at x ${x}`);
    }
  }
});

test("UX's neck rule, front, back and side at 1x: at most 1 px of neck skin in the opening, and no yoke (no second outline inside the robe under the head)", () => {
  for (const view of VIEWS) {
    const { k, chin, jaw } = neck(view);
    const lo = Math.min(...jaw);
    const hi = Math.max(...jaw);
    let skin = 0;
    for (let y = chin + 1; y <= chin + 4; y++) {
      for (let x = lo - 2; x <= hi + 2; x++) skin += k(x, y).startsWith("skin") ? 1 : 0;
    }
    assert.ok(skin <= 1, `${view}: ${skin} px of neck skin under the chin`);
    for (let y = chin + 1; y <= chin + 4; y++) {
      for (let x = lo - 2; x <= hi + 2; x++) {
        const inner = k(x, y) === "wall0" && k(x - 1, y).startsWith("wall") && k(x + 1, y).startsWith("wall") && k(x, y - 1) === "wall";
        assert.equal(inner, false, `${view}: a second outline inside the robe at (${x}, ${y})`);
      }
    }
  }
});

test("UX's neck rule, front and back at 1x: the robe's opening is no wider than the jaw and its shoulders slope up beside the jaw (no flat shelf)", () => {
  for (const view of ["front", "back"] as const) {
    const { chin, jaw, width } = neck(view);
    assert.ok(width(chin + 1) <= jaw.length + 2, `${view}: the neckline row is ${width(chin + 1)} px for a ${jaw.length} px jaw`);
    for (let y = chin + 2; y <= chin + 3; y++) assert.ok(width(y) > width(y - 1), `${view}: row ${y} wider than row ${y - 1}`);
  }
  const { jaw } = neck("front");
  assert.deepEqual(jaw, [15, 16, 17, 18, 19, 20], "the front jaw with its outline");
});
```

### `tools/art-bake/pack-manifest.json` (edited, generated)

2476 lines, git blob `8347d3e9dcaf5834defd39adae76471218cda4df` at `85c6d290`; regenerate with `node tools/art-bake/pack.ts`. The exact diff from `6421b00c` (only the 5 unit assets' `rgbaSha256`, `pngSha256` and `bytes`):

```diff
diff --git a/tools/art-bake/pack-manifest.json b/tools/art-bake/pack-manifest.json
index c271b81..8347d3e 100644
--- a/tools/art-bake/pack-manifest.json
+++ b/tools/art-bake/pack-manifest.json
@@ -2096,7 +2096,7 @@
    "from": "knight5 (ART1d3)",
    "w": 108,
    "h": 48,
-   "rgbaSha256": "93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff",
+   "rgbaSha256": "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b",
    "tile": {
     "w": 36,
     "h": 48
@@ -2149,8 +2149,8 @@
      2.4
     ]
    ],
-   "pngSha256": "1bf1c2e496c69de7a7de39da031b8201dd13cded20b45a6db522a16cad21eb21",
-   "bytes": 792
+   "pngSha256": "8a309894b7a871406aa06b06ef129898a37826ea29c1beaf0a914068bb5fc846",
+   "bytes": 686
   },
   {
    "file": "pack/archer-32.png",
@@ -2160,7 +2160,7 @@
    "from": "new (UX)",
    "w": 108,
    "h": 48,
-   "rgbaSha256": "503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7",
+   "rgbaSha256": "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f",
    "tile": {
     "w": 36,
     "h": 48
@@ -2213,8 +2213,8 @@
      2.4
     ]
    ],
-   "pngSha256": "d4fdf294e7d92830b3617a4d1bd9f01fd46fb5bac9743adb026d8f362af44356",
-   "bytes": 943
+   "pngSha256": "30db0265d075bb8db0cf898362a401ee789e28ae61c900c18efa0c027f190dd8",
+   "bytes": 780
   },
   {
    "file": "pack/cleric-32.png",
@@ -2224,7 +2224,7 @@
    "from": "new (UX)",
    "w": 108,
    "h": 48,
-   "rgbaSha256": "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0",
+   "rgbaSha256": "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def",
    "tile": {
     "w": 36,
     "h": 48
@@ -2277,8 +2277,8 @@
      2.4
     ]
    ],
-   "pngSha256": "3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5",
-   "bytes": 704
+   "pngSha256": "f9b4b92ab17466f94b193fc7fabf2ff036f3188988d6c308731b7c7df243b350",
+   "bytes": 759
   },
   {
    "file": "pack/villager-32.png",
@@ -2288,7 +2288,7 @@
    "from": "boy (ART1d3)",
    "w": 108,
    "h": 48,
-   "rgbaSha256": "ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f",
+   "rgbaSha256": "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc",
    "tile": {
     "w": 36,
     "h": 48
@@ -2341,8 +2341,8 @@
      2.4
     ]
    ],
-   "pngSha256": "8653b9b592ed9202ce64124264257c4da9aedf34f6ca63e83adc3f500c4ebc9b",
-   "bytes": 769
+   "pngSha256": "384ee587936640db76db532ef9d6ab94b0e088694c41e0941880c7d89dfd9639",
+   "bytes": 717
   },
   {
    "file": "pack/merchant-32.png",
@@ -2352,7 +2352,7 @@
    "from": "farmer (ART1d3)",
    "w": 108,
    "h": 48,
-   "rgbaSha256": "a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5",
+   "rgbaSha256": "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b",
    "tile": {
     "w": 36,
     "h": 48
@@ -2405,8 +2405,8 @@
      2.4
     ]
    ],
-   "pngSha256": "f312807f0567d90ba9098280b80e2eece35a84e12f9f86ca47714fd6e43fd6e1",
-   "bytes": 830
+   "pngSha256": "8998d46f1142f7b8baeb9c1a984107fe2e307d76e3bab63e1cfe523204061a4f",
+   "bytes": 806
   },
   {
    "file": "pack/wolf-32.png",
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

`tools/art-bake/pack.ts` is unchanged (sha256 `d7d05382f49772eaa92d7c3847c328141f6312ba0f205bb6c7e06d41925c3f1e`, equal to the manifest's `script.sha256`).

### Pack PNGs

- `tools/art-bake/pack/knight-32.png` (rewritten, binary): git blob `41c3408053b3ef6e712003638b03ef2da686b275`, sha256 `8a309894b7a871406aa06b06ef129898a37826ea29c1beaf0a914068bb5fc846`, 686 bytes; RGBA sha `98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b`; 108 × 48 (three 36 × 48 cells: front, back, side). Base blob `bd4b74980eb3417667b194d62f58f233be7a0700`, sha256 `1bf1c2e4…`, 792 bytes, RGBA `93eb7bb2…`.
- `tools/art-bake/pack/archer-32.png` (rewritten, binary): git blob `4f7629ea1c780ed0fb702d70e327352cbfd4695c`, sha256 `30db0265d075bb8db0cf898362a401ee789e28ae61c900c18efa0c027f190dd8`, 780 bytes; RGBA sha `1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f`; 108 × 48 (three 36 × 48 cells: front, back, side). Base blob `8319984bfff21aa9a2d83329dc9fc95cc672e72a`, sha256 `d4fdf294…`, 943 bytes, RGBA `503db999…`.
- `tools/art-bake/pack/cleric-32.png` (rewritten, binary): git blob `65220588f6e936117bf9f3190113b147df3e335b`, sha256 `f9b4b92ab17466f94b193fc7fabf2ff036f3188988d6c308731b7c7df243b350`, 759 bytes; RGBA sha `197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def`; 108 × 48 (three 36 × 48 cells: front, back, side). Base blob `e006307c68cc96bd9f2ad9fcb0961a7ae373dca4`, sha256 `3cd679e2…`, 704 bytes, RGBA `e25a47b8…`.
- `tools/art-bake/pack/villager-32.png` (rewritten, binary): git blob `aa4c15ef625599feba053dcfc5da8aee3f7f76d0`, sha256 `384ee587936640db76db532ef9d6ab94b0e088694c41e0941880c7d89dfd9639`, 717 bytes; RGBA sha `7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc`; 108 × 48 (three 36 × 48 cells: front, back, side). Base blob `0af4aac99da243a35ea35068134395fba30a43f5`, sha256 `8653b9b5…`, 769 bytes, RGBA `ea81bc24…`.
- `tools/art-bake/pack/merchant-32.png` (rewritten, binary): git blob `2e0a40c8824fc776b707f8dd6ad85f9a77e1bd7f`, sha256 `8998d46f1142f7b8baeb9c1a984107fe2e307d76e3bab63e1cfe523204061a4f`, 806 bytes; RGBA sha `292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b`; 108 × 48 (three 36 × 48 cells: front, back, side). Base blob `e3ea8c9d7af06ea0ada12d8a7164dfbc7cefcd3c`, sha256 `f312807f…`, 830 bytes, RGBA `a92331b7…`.
- The five other pack PNGs (`ground-32`, `oak-400-32`, `oak-417-32`, `house-red-32`, `wolf-32`) are unchanged; their git blobs are in the ART2b3, terrain-look and earlier records.
