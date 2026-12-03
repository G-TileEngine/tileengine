# step-art2-terrain-look: the rock as one flat outcrop, the bloom bed as the lawn plus petals and the oak as one crown (UX look r3 §§ 3–5; ART2 gate look rework, not ART2b4)

The rebuild record for the ART2 terrain-look step (`step-art2-terrain-look`). This is the ART2 gate look rework for UX's look response r3 (14:07 London, sha256 `4f7484f8223f1434cf9766a444d39098b1ca017bb39cf305b8a1a679ebe0a426`), §§ 3–5 only: § 3 "Rock", § 4 "Flower bed (bloom)" and § 5 "Tree, and its likeness to the bush". Its Order item 2 ("Rock, bloom and tree, as terrain look fixes") is this step. It is **not ART2b4** and **not a plan row**: the maker overhaul plan was not updated. Human body style is not locked by this step. Counted **296** lines (the trial was 296; the limit is 400; `pack-manifest.json` is generated and is not counted; the 3 pack PNGs count 0).

This step changes `rockCell` and `bloomCell` in `tools/art-bake/ground.ts`, adds the three bloom helpers `bud`, `flower` and `free` between them, and redraws the crown in `tools/art-bake/recipes/oak.ts`. The rock (blob47 cells 472–518 of the ground sheet) is now one flat stone fill (step 3) with a 1 px dark contact (step 0), a few irregular cracks (step 1) and a few irregular facet patches (step 4); the south face, the cast shadow on the grass and the per-pixel emboss are gone. The bloom bed (cell 519) is the lawn's own `grassCell` everywhere except added 1–2 px `petal_pink` marks, placed irregularly, not on a grid. The two pack oaks (`oak(32, 400)` and `oak(32, 417, 0.92)`) have one connected `area()` crown with a lobed edge, a notch where the trunk comes out, a flat 0.6 leaf fill and drawn marks (0.36, 0.47, 0.75); no stamp and no `sphere`; the trunk rises from 14 to 22 base px into the crown; canvas, foot and shadow are the base's. `pack.ts` reprints 3 pack PNGs (`ground-32.png`, cells 472–519 only; `oak-400-32.png`; `oak-417-32.png`) and those 3 assets' `rgbaSha256`, `pngSha256` and `bytes` in the regenerated `pack-manifest.json` (18 changed lines). Four existing tests change by ruling (pins only, plus one retired ART2b1 test) and a new shipped test pins the look. The bake moves on the oak only: `[32, 48]` manifest hash `7ae71cfa…` → `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01`; default `[32]` (all-tiles) manifest hash `686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6` → `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161`. Bake-side only: nothing in `src/**`. Kept, as Ruling 1 rules: the Wolf, the house, the pond, the grass and the path; cobble has no change. `body.ts`, BIPED `w`, the tube radii, knight5/skeleton5, `pack.ts`, the bake CLI, RECIPES, `stamps.ts` and `recipes/rock.ts` are unchanged.

Guide: `docs/maker/steps/step-art2-terrain-look.md` r1 (r1c lock; sha256 `c6da83b369760b2a7e22cc10f5d58a839d764cb41c76958744fa1add380bfa55`, 385 lines, blob `16ec38c89661002b45143d7e2800729fd669ab05`), on the kit-push `5471fe26` and unchanged on the branch, at the merge and on main `59e155af`.

Kit: `handoff/steps/tests/step-art2-terrain-look/` (14 files; 13 content files plus `SHA256SUMS` sha256 `c108a832cc8294bd96b503c57e41db6bceea847faef7f67253e755d2ce2dacaf`, 13 lines, blob `dc0dd9f8a4e1ca1332c9a1182ee4d59415a28508`; the five shipped tests, `plants-art2-terrain-look.py`, and `ref/` with its expected output). The kit was on the kit-push, byte-identical to the r1c lock, and was not edited.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `5471fe26ebedd9aaed2a051bbe826b10a602fd71` (3 Dec 18:25:31, tree `5fe127f2bc1ab79cbf9d40f19e2910dda11d66a8`), the kit-push `docs: ART2 terrain-look kit r1 (guide, kit) (QA OK TO SEND)`: the r1 guide (r1c lock) and the 14-file kit, docs and handoff only (15 files, +1155), on `9b40846954f8aa4a1fa13d24e869b66fcc025dfb` (16:14:14, tree `0584538b8eb5a99a6db1171a7b96ee9eb9813cbe`; the Cleric-neck merge `8f810445` plus its docs-only QA r1 review, rebuild record, README row 53 and QA record review). QA's kit review is not on the kit-push (see Kit reviews). Product (`src/`, `tests/`, `tools/`) is identical on `8f810445`, `9b408469` and `5471fe26`; `src/` is tree `d916a1d6` (equal to `c0081995`'s) on all of them. ChatA branched from `5471fe26` (the merge base of the first parent and the tip) |
| Trial | EA trialled the step on `9b408469`. Trial commit `afee614bd66d77341ef9c003815517f8a792da2f` (never pushed; not on GitHub), tree `7d001a0aa72bca61212dae11ccac94d5885397de`, recoverable by `git am --committer-date-is-author-date` of `art2-terrain-look-trial.patch` (sha256 `c27fea76d332295de5cde9a2d3b9ce83ad99f0072133842e4ccbb0d9ebf339ce`) on `9b408469`, which gives that commit and tree. Counted 296 (+206 −90) of 400, green 1271, plants 27/27, base-against-trial equivalence 668 cases, 0 diffs (the EA's runs). Product at `5471fe26` equals `9b408469`, so the trial files apply on ChatA's base unchanged |
| Paste | The EA paste for the r1c lock (sha256 `3e895b6ec871a6e71f89447a55913a8a33b5a28b91af636b69d67f4d92097e0a`, 11 lines, citing guide `c6da83b3…` on L4; not pushed). It differs from the r1b lock's paste (`e16d8cb9…`) only in the guide sha on L4. ChatA branched from the kit-push `5471fe26` |
| Guide | `docs/maker/steps/step-art2-terrain-look.md` r1, sha256 `c6da83b3…`, 385 lines, blob `16ec38c89661002b45143d7e2800729fd669ab05`. It is the r1c lock: against the r1b lock (sha256 `5caa52eb…`, 385 lines, never pushed) it differs on L20, L27 and L52 (Ruling 5) only, see (d). The r1 lock (sha256 `bb725a73…`, 386 lines) was never pushed either. Unchanged from the kit-push to the merge and on main `59e155af` |
| Kit | `handoff/steps/tests/step-art2-terrain-look/`, 14 files, `SHA256SUMS` sha256 `c108a832…`, 13/13, on the kit-push (byte-identical to the r1c lock; not re-pushed; unchanged at the merge). `plants-art2-terrain-look.py` sha256 `a57656a8d91a00deee12a31232baf440bb6433e644356cb7c6045434f4127dbe`, 57 lines, blob `fad70aa5de240c9acf40725bcd2d637b7840b4f9`, 27 plants (R1–R8, L1–L8, O1–O7, M1, M2, Q1, Q2) |
| Kit reviews | QA's kit review `docs/qa/step-art2-terrain-look-kit-r1-review.md` (sha256 `778a36b6afac6d34caddc908944f3d0ce8d6a44c09c526309b54099807714bd5`, 45 lines), **OK TO SEND** for the r1c lock; no must-fixes. It agrees with the four EA notes (below) and carries 6 notes, see QA non-blockers. It is **not in this repo**: it is not on the kit-push, not in PR #134 and not on main `59e155af` (QA's r1 review says it is still local and unedited). It is cited here by sha256 only |
| Branch r1 | `step/step-art2-terrain-look-r1-chatA` from `5471fe26`. Code head `053ff7f000dccb8a841fb384bb68f59bd32d0d02` (3 Dec 18:51:09, tree `cb81eeb79845c73cc91998673742282b387cf35e`, subject `feat(art-bake): step ART2 terrain look`), tip `6f500b8f8924eb5adfa79813a1abbd2d3beffb75` (18:52:38, tree `30b3e8399a5c640ba4e87e8e175626661eac143a`, hand-back only: 6 files under `handback/step-art2-terrain-look/r1/`). Two commits only, G-TileEngine noreply on both. Counted **296** lines (trial 296, limit 400). One builder round, no rework. PR **#134**. **No drift from the trial:** `git diff` of the trial tree `7d001a0a` against the code head on `src/`, `tests/` and `tools/` is empty, so `ground.ts`, `oak.ts`, the five shipped tests, `pack-manifest.json` and all 10 pack PNGs are byte-identical to the trial. The code head differs from the trial tree only by the kit-push's 15 docs and handoff files (the trial was cut before the kit-push) |
| QA r1 review | `docs/qa/step-art2-terrain-look-r1-review.md` (sha256 `c9f11af61926b67810b3bcf5afb67c6c43b90255a62fc10ab38f86f6149505e5`, 62 lines, blob `24d9a625c26531c75cab216fe64c734a9f40f6b9`). Verdict **OK TO MERGE** onto `5471fe26` with `--expect-tree 30b3e8399a5c640ba4e87e8e175626661eac143a`. No must-fixes. Postmerge floor 1271. Product at the code head and the tip byte-identical to the trial `afee614b` / tree `7d001a0a` except the 15 kit-push paths; shipped tests verbatim; `ground.ts` only `rockCell`, `bloomCell` and `bud`, `flower`, `free`, equal to the Interfaces quote; `oak.ts` equal to the Interfaces quote; counted 296 with each file on its cap; pins 5/5; green 1271/0; A3a PASS with both bake hashes; plants 27/27 and every earlier set as ruled. One flag, not a REJECT: the hand-back's Helpers section lists one helper reviewer whose reply stopped at an acknowledgement with no verdict file (the section is present, so not the empty-helpers case; same class as P1-8 and Cleric-neck r1). Non-blocking notes are in QA non-blockers. The ruling and counts are summarised from that review |
| Merge first parent | `5471fe26ebedd9aaed2a051bbe826b10a602fd71` (3 Dec 18:25:31, tree `5fe127f2bc1ab79cbf9d40f19e2910dda11d66a8`). This is ChatA's base; main had not moved |
| Merge | PR #134, merge commit `01e7c9a222cc285cedbb0e451eefa835de0ad0b3`, 3 Dec 19:23:16. Tree `30b3e8399a5c640ba4e87e8e175626661eac143a` (the tree QA expected; equal to the tip tree and to `git merge-tree --write-tree 5471fe26 6f500b8f`). First parent `5471fe26`, second parent `6f500b8f` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #134: Step ART2 terrain-look r1: rock as one flat outcrop, bloom bed as the lawn plus petals, oak as one crown`. Merge vs tip: empty diff. Chief Of Staff reported `merge-pr.sh --expect-tree 30b3e839` (npm test on the merge 1271 pass / 0 fail) and `verify-merge.sh` at floor 1271: RESULT PASS merge 01e7c9a2 (pins 5/5, smoke 0 failed). Those are Chief Of Staff's runs; the EA's own checks on the merge are in Tests |
| Postmerge | QA ran `qa-postmerge.sh 01e7c9a222cc285cedbb0e451eefa835de0ad0b3 6f500b8f8924eb5adfa79813a1abbd2d3beffb75 --qa-tree 30b3e8399a5c640ba4e87e8e175626661eac143a --floor 1271`: **PASS**. The tree matches, pins are 5/5, green is 1271/0 and smoke is 0 failed. One warning: main moved by `59e155af` (the docs-only QA r1 review, sha256 still `c9f11af6…`). `docs/qa/step-art2-terrain-look-record-review.md`. |
| Post-merge docs | `59e155af7a18c8f91715136bfd0bb98ad597556d` (3 Dec 19:24:53, tree `ac1861b252ac840539cf7983496dfce8b7868605`, parent `01e7c9a2`): `docs: ART2 terrain-look r1 QA review (QA OK TO MERGE)`, adding only `docs/qa/step-art2-terrain-look-r1-review.md` (sha256 `c9f11af6…`, 62 lines, unedited). Chief Of Staff reported `verify-push.sh`: RESULT PASS push 59e155af (green 1271/0, pins 5/5, smoke 0 failed). This record and README row 54 come next, docs only |
| Tests | 1268 + N=4 (the shipped test `tests/tools/art2-terrain-look.test.ts`, 4 tests, sha256 `ec0d849ee25d3f4b8909f45cbd607097b59c424908d6e01cd0f99b4faa95fd12`, 148 lines, verbatim from the kit) − 1 (ART2b1's retired "rock reads as height…" test, Ruling 2 and 9) = **1271 pass / 0 fail** (the EA's `npm run green` on the merge, exit 0). The floor after this merge is **1271**. `tests/tools/art2b1-terrains.test.ts` (sha256 `2a4492353bf3a1daac765d146eaf7af88a0d54cbd14f9ab295ff96466fff945c`, 92 lines), `tests/tools/art1c2-oak-fence.test.ts` (sha256 `8a3a4b779662f0df0af6609dd4a247a1b34bc6f9b466cdbf2166d395c8877c63`, 44 lines), `tests/tools/art2-pack.test.ts` (sha256 `059e0ec5ba1a90cb88c4e4c8dd3cc0af413f2efd0bf0b958148ca961fb2c4dcf`, 128 lines) and `tests/tools/art1b2-barrel-shadows.test.ts` (sha256 `ec77d853ac910779384cdf0a6bd409cda7866dbade120d1d8ccbb8fc3f1f0137`, 48 lines) change on exactly the guide's ruled lines and are verbatim from the kit. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053), exit 2. Lint 0, check:law OK. `grep -rnI '??' tools/art-bake` is the same 8 lines as the base. Pins 5/5 unchanged (`package.json` `1e5dd82c`, `package-lock.json` `d7f64a09`, `.dependency-cruiser.cjs` `45a3dbaa`, `scripts/check-law.sh` `4d7bbf48`, `src/types/core-types.ts` `897d51db`). `src/` names no bake file. `plants-art2-terrain-look.py`: 27/27. `plants-art2-cleric-neck.py`: 8/8. `plants-art2b3.py`: 35/35. `plants-art2b2.py` with F10 filtered out: 69/69. `plants-art2b1.py` with B11–B14 and B16–B22 filtered out (Ruling 10): 27/27. `plants-art2.py` with A10 and A25 filtered out: 34/34. `plants-art1e.py`: 40/40. `plants-art1d3.py`: 32/32. `plants-art1d2.py`: 30/30. `plants-art1d1.py`: 31/31. `plants-art1c2.py` with T4–T8 and T20–T22 filtered out (Ruling 10): 16/16. `plants-art1c1.py`: 34/34. `plants-art1b1.py`: 38/38. `plants-art1b2.py`: 18/18. `plants-f2b.py`: 25/25. Every plant anchor of every ART script occurs once in its file except the 25 retired by ruling (ART1a P11, P12, P23; ART2a A10, A25; ART2b2 F10; and here ART2b1 B11–B14, B16–B22 and ART1c2 T4–T8, T20–T22): bad 25, unexpected 0. `node tools/art-bake/pack.ts` prints the guide's 10 Example lines and reproduces the committed PNGs and `pack-manifest.json` byte-equal. Bake at 32 and 48 prints twenty-six lines, manifest hash `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01` (base `7ae71cfa…`); the default `[32]` bake's manifest hash is `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` (base `686955bc…`). The kit's `ref/ref-art2-terrain-look.py` reproduces its expected JSON; its expected PNG pixels equal the merged pack's ground and oaks and the merged bake's oak-32 and oak-48. Base `5471fe26` against the merge, call for call (`gen/equiv-art2-terrain-look.ts`, the EA's run): 668 cases, 0 diffs. A3a: PASS (see (b)). Builder smoke was not run (no UI or export file changed) |

EA rulings carried with the kit (not reopened; QA's r1 review found the merge matches them). The guide's R1–R9; R7–R9 tighten R2–R4 and are written into them:

1. **R1, scope.** UX look r3 §§ 3–5 only. Keep the Wolf, house, pond, grass and path; cobble: no change and no question. Do not change BIPED `w`, the tube radii, knight5/skeleton5, `body.ts`, `folk.ts`, `recipes/wolf.ts`, `house.ts`, `bush.ts`, `stamps.ts` (BUSH, `LEAF`, `TUFT`), `stamps-flower.ts`, `grassCell`, the flowers variant, path or pond. Nothing in `src/**`; no new ramp, colour literal, generator, DSK format rev or manifest field. Not ART2b4, not a plan row.
2. **R2 + R7, the rock is `rockCell` and is not paving.** The south face, the grass contact shadow and the per-pixel lighting are deleted; blob47, `wall-block`, the 47 edges, the offsets and `PAINT_SOURCE.rock = stone` are kept. One flat fill, a 1 px dark contact, a few irregular cracks and at most a couple of irregular facet regions; no seams, slab grid or paving. ART2b1's "rock reads as height…" test is retired. ART2b1's open question 2 stays open.
3. **R3 + R8, the bloom does not rewrite the lawn.** Every pixel that is not a new flower equals `grassCell`, the lawn's own specks included; added marks are 1–2 px `petal_pink`, irregular, no lattice, denser than the lawn's specks; no `fl_*` of the bed's own. The 32 px repeat of one variant is inherent and stays. ART2b1's open question 1 stays open.
4. **R4 + R9, the oak is one crown.** `recipes/oak.ts` only; one connected `area()` crown with a lobed, notched outline; no per-mass `sphere()`, no `LEAF`/`TUFT` stamp, not darker than the bush, no colour literal; the trunk comes up into and out of the crown. `SCALE`, `k`, the seeds, `sc`, w/h/anchor/shadow kept. No third oak; the puff oaks are not kept.
5. **R5, A3a.** `pack.ts` unchanged (`script.sha256` `d7d05382…`); `ground-32.png` cells 472–519 only; the two oak PNGs rewritten; the other 7 PNGs byte-identical; the manifest changes only those 3 assets' 3 fields. Bake `[32, 48]` 26 lines, hash `57bb178c…` (base `7ae71cfa…`); default `[32]` `686955bc…` → `5a80b053…` (only the oak-32 row's sha256); bake oak sprites oak-32 `f8149e3d…`, oak-48 `2f5d799f…`.
6. **R6, open questions.** The Cleric-neck guide's open question 1, ART2b3's open questions 1–3 and ART2b1's open questions 1–5 stay open and are not reopened here. This step has no open questions of its own.

EA notes judged at the kit review (QA agreed with each; not must-fixes): (1) `ground.ts` adds the required helpers `bud`, `flower` and `free` between `rockCell` and `bloomCell` (Interfaces, Files, the placement card and the paste require them); the Do-not-touch "every helper" means the existing helpers; (2) the ART2b1 bloom check change is Ruling 9; (3) the review sheets are not in the push; (4) the paste's Port check naming only the 26-line `[32, 48]` hash is optional, because Ruling 5 and the copied ART1b2 pin cover default `[32]`.

Also carried (Ruling 10): ART2b1's plants B11–B14, B16 and B17 (the rock's cast shadow, face, streaks, emboss and lip) and B18–B22 (the bloom's grid, bed leaves and 2 × 2 blossoms), and ART1c2's T4–T8 (the puff crown's leaf spacing, order, flip and rim tufts) and T20–T22 (its `??` reads) are retired, because the code they plant into no longer exists. No kit file was edited.

## (b) Files

From `git diff --name-status 5471fe26..01e7c9a2` on the Files-list paths (plus the 6 `handback/**` files). Line counts are `git diff --numstat` against first parent `5471fe26`, excluding `pack-manifest.json` (generated, not counted) and the 3 pack PNGs (count 0). Caps are the guide's Size table. The trial was 296; the landed tree is 296. The limit is 400. `src/` is unchanged. `pack.ts`, `body.ts`, `quad.ts`, `bake.ts`, `blocks.ts`, `sprite.ts`, `stamps.ts`, `stamps-flower.ts`, `palette.json`, `recipes/bush.ts`, `recipes/rock.ts`, `recipes/house.ts`, `recipes/folk.ts`, `recipes/wolf.ts`, `tools/art-bake/package.json` and the seven other pack PNGs are unchanged.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `tools/art-bake/ground.ts` | M | 25 / 23 | 48 (exact) | yes. **48**, on cap (byte-identical to the trial; `rockCell`, `bloomCell` and the three new helpers between them only; the block equals the guide's Interfaces quote and every other line equals the base) |
| `tools/art-bake/recipes/oak.ts` | M | 19 / 39 | 58 (exact) | yes. **58**, on cap (byte-identical to the trial; the whole file equals the guide's Interfaces quote) |
| `tests/tools/art2b1-terrains.test.ts` | M | 5 / 19 | 24 (exact) | yes. **24**, on cap (sha256 `2a449235…`, verbatim from the kit; the ruled pins, the bloom check, the retired test and its unused import) |
| `tests/tools/art1c2-oak-fence.test.ts` | M | 4 / 4 | 8 (exact) | yes. **8**, on cap (sha256 `8a3a4b77…`, verbatim from the kit; the two oak `PINS` and the two pack-oak lines) |
| `tests/tools/art2-pack.test.ts` | M | 3 / 3 | 6 (exact) | yes. **6**, on cap (sha256 `059e0ec5…`, verbatim from the kit; `PIN.sheet` and the two oak `OBJECTS` lines) |
| `tests/tools/art1b2-barrel-shadows.test.ts` | M | 2 / 2 | 4 (exact) | yes. **4**, on cap (sha256 `ec77d853…`, verbatim from the kit; the two bake-hash lines) |
| `tests/tools/art2-terrain-look.test.ts` | A | 148 / 0 | 148 (exact) | yes. **148**, on cap (sha256 `ec0d849e…`, verbatim from the kit) |
| `tools/art-bake/pack/ground-32.png`, `tools/art-bake/pack/oak-400-32.png`, `tools/art-bake/pack/oak-417-32.png` | M | 0 | 0 | yes. binary, count 0 (byte-identical to the trial) |
| `tools/art-bake/pack-manifest.json` | M | generated (+9 / −9) | not counted | yes. 2476 lines; generated, not counted (the 3 assets' `rgbaSha256`, `pngSha256` and `bytes` only; byte-identical to the trial) |
| **Total counted** | 7 counted files (plus the 3 PNGs and the manifest) | 206 / 90 | 296 (the caps' sum; limit 400) | **296** |

A3a (committed PNGs and manifest lines), measured at the merge against `5471fe26`:

| File | sha256 (file) | RGBA sha256 | Change |
|---|---|---|---|
| `tools/art-bake/pack/ground-32.png` | `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94` | `47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162` | **rewritten**, 66398 bytes, 512 × 1056; 48 of 528 cells differ, all in 472–519; cells 0–471 byte-identical (base file `ce567257…`, 68498 bytes, RGBA `3636f31b…`) |
| `tools/art-bake/pack/oak-400-32.png` | `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140` | `7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4` | **rewritten**, 585 bytes, 50 × 69 (base file `232b222a…`, 861 bytes, RGBA `43850bb1…`) |
| `tools/art-bake/pack/oak-417-32.png` | `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d` | `48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be` | **rewritten**, 512 bytes, 46 × 64 (base file `864da076…`, 782 bytes, RGBA `55cce134…`) |
| the other 7 pack PNGs (`house-red-32`, `knight-32`, `archer-32`, `cleric-32`, `villager-32`, `merchant-32`, `wolf-32`) | git blobs equal `5471fe26` | unchanged | byte-identical |
| `tools/art-bake/pack-manifest.json` | blob `c271b811d0c84cf3a4b9b672ab8dfaba5d0533e7` | | the 3 assets' `rgbaSha256`, `pngSha256` and `bytes` only (18 changed lines); `script.sha256` unchanged (`d7d05382…`, the sha256 of the unedited `pack.ts`) |

Bake, measured at the merge against `5471fe26` (`node tools/art-bake/bake.ts <dir>` with and without `32 48`):

| Bake | Base manifest hash | Merge manifest hash | Rows that move |
|---|---|---|---|
| `[32, 48]` (26 rows) | `7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0` | `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01` | oak-32 `845fe974…` → `f8149e3dd900773c7d1380e59e61d4f184ff9576f6c6db0218883434ba76e367`, oak-48 `700e66b0…` → `2f5d799fd2053d5ccd7f342390f78dff6e6cc7d5c864a317333696ce2845666c` (their `sha256` only; w, h, foot, k and shadow unchanged) |
| default `[32]` (13 rows, all tiles) | `686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6` | `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` | oak-32 only (its `sha256`, as above) |

## (c) Key code and git commands

Product at `01e7c9a2` versus first parent `5471fe26` (ChatA's base):

```
git diff --stat 5471fe26 01e7c9a2 -- . ':!handback/**' ':!docs/**'
git diff --numstat 5471fe26 01e7c9a2 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'
git diff 5471fe26 01e7c9a2 -- tools/art-bake/ground.ts tools/art-bake/recipes/oak.ts
git diff 5471fe26 01e7c9a2 -- tools/art-bake/pack-manifest.json
git diff 7d001a0a 053ff7f0 -- src tests tools      # empty: no drift from the trial
```

The key code (the exact diffs and the full files are in the Appendix):

- **`rockCell`.** Outside the jittered blob edge (ART2b1's `holes` plus the same tile-periodic `pfbm(…, 8, 62, 2)` jitter) the pixel is `grassCell`, so there is no cast shadow. A stone pixel with a 4-neighbour outside (`out(±1, 0)`, `out(0, ±1)`, the same edge test one pixel away) is stone step 0, the 1 px dark contact. The old tile-periodic crack `|pv(X, Y, 4, 64) − 0.5| < 0.03`, kept where `pv(X, Y, 8, 67) > 0.45`, is step 1. `pfbm(X, Y, 8, 66, 2) > 0.72` is step 4, the facet patches. Everything else is step 3, one flat fill. Steps 2 and 5 are not used. The old `face`/`fL` south face, the SE shadow and the `n0` emboss are deleted.
- **`bud`, `flower`, `free` and `bloomCell`.** `bud(c, x, y, r)` is true when the hash `h(c, x, y, 71)` is the strict maximum in its (2r+1)² wrapped neighbourhood. `flower` is a bud of radius 1 whose hash beats a threshold that falls with the tile-periodic `pfbm(x/k, y/k, 16, 70, 2)` (irregular, clustered density). `free` says no other flower sits beside a candidate second pixel. `bloomCell` returns `grassCell` unchanged for every non-grass pixel and every pixel that is not a mark; a flower pixel is `petal_pink` step 1 or 2; a radius-2 bud may add one right or one down neighbour as a second `petal_pink` pixel, so every mark is 1 or 2 px.
- **`oak`.** The trunk `rect` now runs up to `oy − 22·sc` (was 14). The crown is one `area(c, crown, "leaf", …)` over the base's ellipse (`rx` 16, `ry` 17.5, centre `oy − (10.5·sc + ry)`) with its edge lobed by `1 + 0.08 cos(5a + seed) + 0.05 cos(9a + 2·seed) + 0.05 cos(3a + tilt)`, `tilt` from the oak's first `rs.random()`, and a notch where the trunk leaves it (`|x − ox| < tw + 0.6` and `ny > 0.72`). Shade: 0.36 on the noise contour `|vnoise − 0.5| < 0.035` (the leaf-mass lines), 0.47 on the underside band, 0.75 on light patches in the upper crown, else 0.6. `MASSES`, the per-mass `sphere`, the pockets and the stamped leaves are gone. The canvas, the root flares and the shadow are unchanged.

`src/` is unchanged and equals `c0081995`'s. `ground.ts`, `oak.ts`, the five shipped tests, `pack-manifest.json` and all 10 pack PNGs at the code head, the tip and the merge are byte-identical to the trial tree `7d001a0a`. No drift to rule on. The equivalence of the base `5471fe26` bake against the merge (668 cases: grass, flowers, path, pond, bank and stone at 32 and 48, every other recipe at 32 and 48, the oaks' size, foot, k and shadow, the pack's rows and the 7 other images, ground cells 0–471) gives 0 diffs, and the `[32, 48]` bake hash rebuilt from the base's sprites with only the merge's oak pixels is `57bb178c…`.

## (d) What went wrong, in order, and the fix

1. **The r1 kit lock drew the rock as paving, the bloom as a lattice and the oak as lit masses.** The first lock of the r1 kit (guide sha256 `bb725a73…`, 386 lines; its trial `8812969d…`, tree `97fd5a16…`, counted 262, 19 plants, bake hash `4d5159b3…`) drew the rock as flat grey slabs with seams, cracks and a facet line under each slab's top seam; the bloom as one mark in most 4 base px cells; and the oak crown as six leaf masses (`MASSES`), each lit by its own `sphere`, with dark pockets, darker than the bush. It carried three open questions for UX on exactly those points. Before any push, the EA re-cut the kit as **r1b**: rulings R7 (the rock is not paving), R8 (the bloom does not rewrite the lawn; no lattice) and R9 (the oak is one crown) were written into R2–R4, the trial was redone (`afee614b`, tree `7d001a0a`, counted 296, 27 plants, bake hash `57bb178c…`), the kit was rebuilt (`SHA256SUMS` `c108a832…`) and the guide has no open questions of its own. The r1 lock was never in git.
2. **The r1b lock's A3a did not name the default `[32]` bake hash.** Ruling 5 in r1b (guide sha256 `5caa52eb…`) named only the `[32, 48]` hash; the default `[32]` (all-tiles) hash move `686955bc…` → `5a80b053…` appeared only in the ART1b2 test diff. Chief Of Staff held r1b for QA on that one A3a must-fix (every other claim reproduced). The EA re-locked as **r1c** (still r1 in content; sha256 `c6da83b3…`, 385 lines): Ruling 5 (L52) names both default `[32]` hashes and the bake oak sprites `f8149e3d…` / `2f5d799f…`, and L20 and L27 no longer understate the bake move. The trial patch, the trial tree and the 14 kit files did not change; the paste changed only in the guide sha on L4. QA's kit review reviewed the r1c lock and confirms the three-line difference. The kit-push `5471fe26` carries only r1c; the r1 and r1b locks were never in git. Reconstructed from the box r1, r1b and r1c lock folders (not in the repo) and the guide blob at `5471fe26`.
3. **No builder rework.** One builder round; QA found no must-fixes; the code head equals the trial.

## (e) Do it right first time

- The rock is `rockCell` only: grass outside the jittered edge (no shadow), step 0 on the 4-neighbour outside test, step 1 on the old crack, step 4 on `pfbm(…, 66, 2) > 0.72`, step 3 elsewhere. No south face, emboss, gradient, seam grid or 16 px slabs. Do not touch `recipes/rock.ts`, `stoneCell`, `holes`, `BLOB47` or `PAINT_SOURCE`.
- The bloom is the lawn plus marks: start from `grassCell` and only ever add `petal_pink`; every mark is 1 or 2 px; no per-cell placement, even jittered; keep the lawn's own specks. Add exactly the three helpers `bud`, `flower` and `free` between `rockCell` and `bloomCell`; leave every existing helper alone.
- The oak is one `area()` crown with a lobed edge and drawn marks; no `sphere`, no `MASSES`, no `LEAF`/`TUFT` stamp, no colour literal, no third oak. Keep `SCALE`, `k`, the seeds, `sc`, the canvas, foot and shadow, so the pack rows' w, h, anchor and shadow do not move.
- Copy the five shipped tests verbatim from the kit and do not restyle them; change no other test.
- Run `node tools/art-bake/pack.ts` once; only `ground-32.png` (cells 472–519), the two oak PNGs and those 3 assets' 3 manifest fields may move (A3a). In any A3a, name **every** bake hash the step moves: the `[32, 48]` hash and the default `[32]` hash (see (d) 2).
- Run the plant sweep with the guide's filters (ART2b1 B11–B14, B16–B22; ART1c2 T4–T8, T20–T22; ART2b2 F10; ART2a A10, A25); the unmodified scripts stop at those anchors by design.
- Cite outside documents by sha256 only in any file that is pushed; never by a path on the team's machine.
- Look notes, not a pass: the five review sheets (the 390 px map at 1x and 3x, the terrains at 4x, the oaks at 1x and 4x) are previews for UX and the CEO's eye, not in the repo, and **not a pass**. Regenerated from the merge, they equal the kit's sheets byte for byte.
- No open questions in this step. The Cleric-neck guide's open question 1, ART2b3's open questions 1–3 and ART2b1's open questions 1–5 stay open. ART1a's P11 and F1's plant script still fail on the base, as before.

## QA non-blockers carried forward

From QA's kit review (`docs/qa/step-art2-terrain-look-kit-r1-review.md`, sha256 `778a36b6…`, not in this repo) and r1 review (`docs/qa/step-art2-terrain-look-r1-review.md`), notes, not must-fixes:

1. Look vs UX look r3 §§ 3–5, from the sheets and QA's measurements on the trial and the merge tree; **not a pass and not holding the step**. Rock (§ 3): flat grey, 1 px dark contact, irregular cracks and facet patches; no south face, cast shadow, gradient or emboss; not r1's 16 px paving; at 1x it reads paler and smoother than cobble; at 4x the facet patches can repeat per tile (the noise is tile-periodic; the shipped test allows at most 4 large facet regions on rock 255). Bloom (§ 4): non-flower pixels equal the lawn; marks are irregular 1–2 px `petal_pink`, no lattice, lawn specks kept; one 3 px pink join is a lawn speck touching an added mark; the bed still reads as a square of denser pink because one 32 px tile repeats (Ruling 8 keeps that repeat). Oak (§ 5): one connected lobed crown with drawn leaf-mass marks, not the bush and not r1's sphere-lit masses; the weakest of the three; oak-400 is boxier at 4x (square-ish shoulders, flatter top); the trunk below the crown is visible, the trunk inside the crown is weak at 1x and 4x. House, cobble, path, pond, grass, the units and the Wolf do not move (cells 0–471 and the other 7 pack PNGs are byte-identical). These are notes for UX later, not new work for this step.
2. The kit's box-only files (PUSH-LIST header, `VERIFY.md`, the verify script, `gen/` and the trial commit subject) still name r1b or r1c and the lock folder; none of them is pushed. The guide and the handoff kit have no box path.
3. The kit's `ref/expected` PNG file bytes differ from the committed pack PNGs and the bake PNGs (encoding); the pixels are equal, which the guide requires.
4. Ruling 11 still mentions one-line loops in `oak.ts` that the new file does not have. Rule 8 holds. No edit required.
5. The hand-back's Helpers section lists one helper whose reply returned no verdict (flag, not REJECT, same class as P1-8 and Cleric-neck r1) and names scratch log paths on the builder's machine; handback text only, not on the 11 Files-list paths, not a repo path. Noted only.
6. Attribution: the guide's equivalence 668/0 and the trial runs are the EA's; Chief Of Staff's verify, green at the code head, `merge-pr.sh` and `verify-merge.sh` are Chief Of Staff's. QA did not rerun the equivalence. The 668/0 on the merge in this record is the EA's run.
7. Open questions: none in this step. The Cleric-neck guide's open question 1, ART2b3's open questions 1–3 and ART2b1's open questions 1–5 stay open. Next is the robe-family stills, then the CEO's eye. Not ART2b4; no plan row; human body style is not locked.

The four ART1c2 carries and the five ART1c1 carries remain open, as do ART2b1's `stoneCell`/`rockCell` bake cost, DSK's three F3b points, `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI group. See `docs/qa/step-art1c2-review.md`, `docs/qa/step-art1c1-review.md` and `docs/rebuild/step-art1c2.md`.

## (f) Rebuild check

From a worktree at `01e7c9a2` (or at `59e155af`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1271 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 x2
python3 handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py   # 27/27
python3 handoff/steps/tests/step-art2-cleric-neck/plants-art2-cleric-neck.py   # 8/8
python3 handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py         # 35/35
python3 -c "p='handoff/steps/tests/step-art2b2-folk/plants-art2b2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"F10 ')); exec(compile(s, p, 'exec'))"
# 69/69
python3 -c "p='handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py'; s=open(p).read(); R=('B11','B12','B13','B14','B16','B17','B18','B19','B20','B21','B22'); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"
# 27/27
python3 -c "p='handoff/steps/tests/step-art2-pack/plants-art2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"A10 ') and not l.startswith(' (\"A25 ')); exec(compile(s, p, 'exec'))"
# 34/34
python3 handoff/steps/tests/step-art1e-ground/plants-art1e.py         # 40/40
python3 handoff/steps/tests/step-art1d3-units/plants-art1d3.py        # 32/32
python3 handoff/steps/tests/step-art1d2-house-top/plants-art1d2.py    # 30/30
python3 handoff/steps/tests/step-art1d1-house-body/plants-art1d1.py   # 31/31
python3 -c "p='handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py'; s=open(p).read(); R=('T4','T5','T6','T7','T8','T20','T21','T22'); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"
# 16/16
python3 handoff/steps/tests/step-art1c1-stamps-bush/plants-art1c1.py  # 34/34
python3 handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py   # 38/38
python3 handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py # 18/18
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
(cd handoff/steps/tests/step-art2-terrain-look && sha256sum -c SHA256SUMS)   # 13/13
git diff --numstat 5471fe26 01e7c9a2 -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'
# 206 + 90 = 296 counted (ground.ts 48, oak.ts 58, art2b1 24, art1c2 8, art2-pack 6, art1b2 4, art2-terrain-look 148); the PNGs count 0; the manifest is excluded
node tools/art-bake/pack.ts
# ten lines (ground, oak-400, oak-417, house-red, knight, archer, cleric, villager, merchant, wolf); git status clean; committed PNGs and pack-manifest.json reproduced
node tools/art-bake/bake.ts "$(mktemp -d)" 32 48
# twenty-six lines (crate ... farmer); manifest hash 57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01 (base 7ae71cfa...)
node tools/art-bake/bake.ts "$(mktemp -d)"
# the default [32] bake (all tiles); manifest hash 5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161 (base 686955bc...)
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped tests must also match their sha256s `ec0d849ee25d3f4b8909f45cbd607097b59c424908d6e01cd0f99b4faa95fd12`, `2a4492353bf3a1daac765d146eaf7af88a0d54cbd14f9ab295ff96466fff945c`, `8a3a4b779662f0df0af6609dd4a247a1b34bc6f9b466cdbf2166d395c8877c63`, `059e0ec5ba1a90cb88c4e4c8dd3cc0af413f2efd0bf0b958148ca961fb2c4dcf` and `ec77d853ac910779384cdf0a6bd409cda7866dbade120d1d8ccbb8fc3f1f0137`.

**Closed here:** the terrain look under UX look r3 §§ 3–5: the rock as one flat outcrop (`rockCell`), the bloom bed as the lawn plus `petal_pink` marks (`bloomCell` with `bud`, `flower` and `free`), and the oak as one crown (`recipes/oak.ts`); three pack PNGs and those 3 assets' manifest fields regenerated; both bake hashes moved on the oak only (`[32, 48]` `57bb178c…`, default `[32]` `5a80b053…`); the ruled pin edits in four tests, ART2b1's rock-height test retired, the new shipped test, and ART2b1's B11–B14, B16–B22 and ART1c2's T4–T8, T20–T22 plants retired. `body.ts`, `pack.ts`, the bake CLI, RECIPES, `stamps.ts`, `recipes/rock.ts`, the house, cobble, path, pond, grass, the units and the Wolf are unchanged.

**Next:** still the robe-family stills (the other robed units' magic tells and the Cleric's orb; UX look § 2), then the CEO's eye on the result via Chief Of Staff. This step is not a look pass (the look vs UX r3 is not holding it; the sheets are not a pass) and does not settle body style. ART2b4 (walks) is not started. Product at `01e7c9a2`; current main `59e155af` is that merge plus the r1 QA review doc. Until this record lands, the base for any later kit is the merge `01e7c9a2` / main `59e155af`.

## Blob check

Each file must have exactly this git blob id at `01e7c9a2`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/art-bake/ground.ts` | `2d369274e23f79782b35f1aae676d51f593c3cc4` | 262 |
| `tools/art-bake/recipes/oak.ts` | `ff2c53f1be62068836e99467adc992eca2d50b47` | 40 |
| `tests/tools/art2-terrain-look.test.ts` | `6b9c9d244808e2fccdbb9ad4a8b5673404efeb88` | 148 |
| `tests/tools/art2b1-terrains.test.ts` | `a43555dc61d0d4bf791c397cbff498d650c6ed33` | 92 |
| `tests/tools/art1c2-oak-fence.test.ts` | `6ff507533e4d0f20b2d0ba19a24c9f7c1a29ccad` | 44 |
| `tests/tools/art2-pack.test.ts` | `812061247903d8db0032ed8e976e4cbc5cf04f4a` | 128 |
| `tests/tools/art1b2-barrel-shadows.test.ts` | `133fa7566e41b2fc4c7d025fe7efc14e81da3fae` | 48 |
| `tools/art-bake/pack-manifest.json` | `c271b811d0c84cf3a4b9b672ab8dfaba5d0533e7` | 2476 |
| `tools/art-bake/package.json` | `610c4b65dd687adf170eb56d9da561a1332f3737` | 7 (unchanged) |
| `tools/art-bake/pack/ground-32.png` | `d35a255a56a7c08f172752da73fecb4f1ecd28b9` | binary |
| `tools/art-bake/pack/oak-400-32.png` | `016a622d2a5c269f6d02ffa2478ef65dc6c91807` | binary |
| `tools/art-bake/pack/oak-417-32.png` | `3348e7c6f25219dfc652a9cd622e9dcbcc8cfcb6` | binary |

## Appendix: full code as merged (step ART2 terrain-look, PR #134)

### `tools/art-bake/ground.ts` (edited)

The exact diff from `5471fe26`:

```diff
diff --git a/tools/art-bake/ground.ts b/tools/art-bake/ground.ts
index f7cb29a..2d36927 100644
--- a/tools/art-bake/ground.ts
+++ b/tools/art-bake/ground.ts
@@ -177,33 +177,35 @@ function stoneCell(c: Ctx, x: number, y: number, u: number, v: number, mask: num
 function rockCell(c: Ctx, x: number, y: number, u: number, v: number, mask: number): readonly [string, number] {
   const X = x / c.k;
   const Y = y / c.k;
-  const g = grassCell(c, x, y);
-  const n0 = pfbm(X, Y, 8, 61, 3);
   const jit = (pfbm(X, Y, 8, 62, 2) - 0.5) * 0.12;
   const rd = -holes(mask, u, v) + jit;
-  if (rd >= 0) {
-    if (-holes(mask, u - 0.08, v - 0.1) < 0 && g[0] === "grass") return [g[0], Math.max(g[1] - 2, 0)];
-    return g;
-  }
-  const face = -holes(mask, u, v + 0.16) + jit >= 0;
-  const fL = 0.3 + 0.1 * (h(c, x, Math.floor(Y / 3), 65) - 0.5) - 0.1 * (h(c, x, 0, 66) > 0.6 ? 1 : 0) + 0.12 * (n0 - 0.5);
-  const crack = Math.abs(pv(X, Y, 4, 64) - 0.5) < 0.03;
-  const tL = 0.56 + 0.3 * (n0 - 0.5) + 3 * (n0 - pfbm(X + 1, Y + 1, 8, 61, 3)) + 0.08 * (h(c, x, y, 63) - 0.5) - (crack ? 0.28 : 0) - (rd > -0.06 ? 0.2 : 0);
-  if (face) return ["stone", band(fL, 6)];
-  return ["stone", band(tL, 6)];
+  if (rd >= 0) return grassCell(c, x, y);
+  const out = (dx: number, dy: number): boolean => -holes(mask, u + dx / c.T, v + dy / c.T) + (pfbm(X + dx / c.k, Y + dy / c.k, 8, 62, 2) - 0.5) * 0.12 >= 0;
+  if (out(1, 0) || out(-1, 0) || out(0, 1) || out(0, -1)) return ["stone", 0];
+  const crack = Math.abs(pv(X, Y, 4, 64) - 0.5) < 0.03 && pv(X, Y, 8, 67) > 0.45;
+  if (crack) return ["stone", 1];
+  if (pfbm(X, Y, 8, 66, 2) > 0.72) return ["stone", 4];
+  return ["stone", 3];
 }
+const bud = (c: Ctx, x: number, y: number, r: number): boolean => {
+  const v = h(c, x, y, 71);
+  let top = true;
+  for (let j = -r; j <= r; j++) {
+    for (let i = -r; i <= r; i++) top = top && (i === 0 && j === 0 ? true : h(c, wrap(c, x + i), wrap(c, y + j), 71) < v);
+  }
+  return top;
+};
+const flower = (c: Ctx, x: number, y: number): boolean => h(c, x, y, 71) > 1.3 - 1.4 * pfbm(x / c.k, y / c.k, 16, 70, 2) && bud(c, x, y, 1);
+const free = (c: Ctx, x: number, y: number, dx: number, dy: number): boolean => !flower(c, wrap(c, x + dx), wrap(c, y + dy)) && !flower(c, wrap(c, x + dy), wrap(c, y + dx)) && !flower(c, wrap(c, x - dy), wrap(c, y - dx));
 function bloomCell(c: Ctx, x: number, y: number): readonly [string, number] {
-  const X = x / c.k;
-  const Y = y / c.k;
-  const bi = mod(Math.floor(X / 4), 8);
-  const bj = mod(Math.floor(Y / 4), 8);
-  const dx = Math.floor(X) - Math.floor(X / 4) * 4 - 1 - Math.floor(h(c, bi, bj, 72) * 2);
-  const dy = Math.floor(Y) - Math.floor(Y / 4) * 4 - 1 - Math.floor(h(c, bi, bj, 73) * 2);
-  const on = h(c, bi, bj, 71) > 0.1 + 0.7 * pfbm(bi * 4 + 2, bj * 4 + 2, 16, 74, 2) - 0.25 && dx >= 0 && dx <= 1;
-  const petal = on && dy >= 0 && dy <= 1;
-  const leaf = 0.36 + 0.2 * (pfbm(X, Y, 16, 3, 3) - 0.5) + 0.14 * (h(c, x, y, 5) - 0.5) - (on && dy === 2 ? 0.12 : 0);
-  if (petal) return ["petal_pink", 2 - dx - dy];
-  return ["grass", band(leaf, 8)];
+  const g = grassCell(c, x, y);
+  if (g[0] !== "grass") return g;
+  if (flower(c, x, y)) return ["petal_pink", h(c, x, y, 75) > 0.75 ? 2 : 1];
+  const l = wrap(c, x - 1);
+  const u = wrap(c, y - 1);
+  if (flower(c, l, y) && bud(c, l, y, 2) && h(c, l, y, 74) > 0.6 && free(c, x, y, 1, 0)) return ["petal_pink", 1];
+  if (flower(c, x, u) && bud(c, x, u, 2) && h(c, x, u, 74) < 0.3 && free(c, x, y, 0, 1)) return ["petal_pink", 1];
+  return g;
 }
 export const blobMask = (mask: number): number => {
   let m = mask;
```

In full at `01e7c9a2`:

```ts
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
  const jit = (pfbm(X, Y, 8, 62, 2) - 0.5) * 0.12;
  const rd = -holes(mask, u, v) + jit;
  if (rd >= 0) return grassCell(c, x, y);
  const out = (dx: number, dy: number): boolean => -holes(mask, u + dx / c.T, v + dy / c.T) + (pfbm(X + dx / c.k, Y + dy / c.k, 8, 62, 2) - 0.5) * 0.12 >= 0;
  if (out(1, 0) || out(-1, 0) || out(0, 1) || out(0, -1)) return ["stone", 0];
  const crack = Math.abs(pv(X, Y, 4, 64) - 0.5) < 0.03 && pv(X, Y, 8, 67) > 0.45;
  if (crack) return ["stone", 1];
  if (pfbm(X, Y, 8, 66, 2) > 0.72) return ["stone", 4];
  return ["stone", 3];
}
const bud = (c: Ctx, x: number, y: number, r: number): boolean => {
  const v = h(c, x, y, 71);
  let top = true;
  for (let j = -r; j <= r; j++) {
    for (let i = -r; i <= r; i++) top = top && (i === 0 && j === 0 ? true : h(c, wrap(c, x + i), wrap(c, y + j), 71) < v);
  }
  return top;
};
const flower = (c: Ctx, x: number, y: number): boolean => h(c, x, y, 71) > 1.3 - 1.4 * pfbm(x / c.k, y / c.k, 16, 70, 2) && bud(c, x, y, 1);
const free = (c: Ctx, x: number, y: number, dx: number, dy: number): boolean => !flower(c, wrap(c, x + dx), wrap(c, y + dy)) && !flower(c, wrap(c, x + dy), wrap(c, y + dx)) && !flower(c, wrap(c, x - dy), wrap(c, y - dx));
function bloomCell(c: Ctx, x: number, y: number): readonly [string, number] {
  const g = grassCell(c, x, y);
  if (g[0] !== "grass") return g;
  if (flower(c, x, y)) return ["petal_pink", h(c, x, y, 75) > 0.75 ? 2 : 1];
  const l = wrap(c, x - 1);
  const u = wrap(c, y - 1);
  if (flower(c, l, y) && bud(c, l, y, 2) && h(c, l, y, 74) > 0.6 && free(c, x, y, 1, 0)) return ["petal_pink", 1];
  if (flower(c, x, u) && bud(c, x, u, 2) && h(c, x, u, 74) < 0.3 && free(c, x, y, 0, 1)) return ["petal_pink", 1];
  return g;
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

### `tools/art-bake/recipes/oak.ts` (edited)

The exact diff from `5471fe26`:

```diff
diff --git a/tools/art-bake/recipes/oak.ts b/tools/art-bake/recipes/oak.ts
index f6a7c11..ff2c53f 100644
--- a/tools/art-bake/recipes/oak.ts
+++ b/tools/art-bake/recipes/oak.ts
@@ -1,7 +1,6 @@
-import { arange, at, clamp, lightShift, linspace, roundEven, sphere, sstep, vnoise } from "../blocks.ts";
+import { roundEven, vnoise } from "../blocks.ts";
 import { defaultRng } from "../rng.ts";
-import { LEAF, TUFT } from "../stamps.ts";
-import { area, canvasSprite, newCanvas, rect, stamp, stampAt, type Made, type Tile } from "../sprite.ts";
+import { area, canvasSprite, newCanvas, rect, type Made, type Tile } from "../sprite.ts";
 const SCALE = 1.08;
 export function oak(tile: Tile, seed = 1, sc = 1.0): Made {
   const k = (tile / 32) * SCALE;
@@ -12,7 +11,7 @@ export function oak(tile: Tile, seed = 1, sc = 1.0): Made {
   const c = newCanvas(bw, bh, ox, oy, k);
   const rs = defaultRng(seed);
   const tw = 2.7 * sc;
-  rect(c, ox - tw, oy - 14 * sc, ox + tw, oy + 0.5, "bark", (x, y, nx) => 0.8 - nx * 0.6 + 0.1 * (vnoise(x * 3, y * 0.6, 1, seed) - 0.5));
+  rect(c, ox - tw, oy - 22 * sc, ox + tw, oy + 0.5, "bark", (x, y, nx) => 0.8 - nx * 0.6 + 0.1 * (vnoise(x * 3, y * 0.6, 1, seed) - 0.5));
   for (const sd of [-1, 1]) {
     rect(c, ox + sd * tw - (sd < 0 ? 1.8 : 0) * sc, oy - 2.4 * sc, ox + sd * tw + (sd > 0 ? 1.8 : 0) * sc, oy + 0.5, "bark", sd > 0 ? 0.38 : 0.62);
   }
@@ -20,41 +19,22 @@ export function oak(tile: Tile, seed = 1, sc = 1.0): Made {
   const ry = 17.5 * sc;
   const cx = ox;
   const cy = oy - (10.5 * sc + ry);
-  area(c, (x, y) => {
-    const ang = Math.atan2(y - cy, x - cx);
-    const gx = (x - cx) / rx;
-    const gy = (y - cy) / ry;
-    const lob = 1 + 0.07 * Math.cos(ang * 5 + seed) + 0.03 * Math.cos(ang * 9 + seed * 2);
-    return gx * gx + gy * gy <= lob * lob;
-  }, "leaf", (x, y) => {
-    const gx = (x - cx) / rx;
-    const gy = (y - cy) / ry;
-    return 0.04 + 0.3 * sphere(clamp(gx, -1, 1), clamp(gy, -1, 1) * 0.9) - 0.12 * sstep(0.2, 1.0, gy);
+  const tilt = rs.random() * 2 * Math.PI;
+  const crown = (x: number, y: number): boolean => {
+    const nx = (x - cx) / rx;
+    const ny = (y - cy) / ry;
+    const ang = Math.atan2(ny, nx);
+    const lob = 1 + 0.08 * Math.cos(ang * 5 + seed) + 0.05 * Math.cos(ang * 9 + seed * 2) + 0.05 * Math.cos(ang * 3 + tilt);
+    if (Math.abs(x - ox) < tw + 0.6 && ny > 0.72) return false;
+    return Math.sqrt(nx * nx + ny * ny) <= lob;
+  };
+  area(c, crown, "leaf", (x, y) => {
+    const ny = (y - cy) / ry;
+    const n = vnoise(x, y, 5 * sc, seed + 7);
+    if (Math.abs(n - 0.5) < 0.035) return 0.36;
+    if (ny > 0.42 + 0.25 * (vnoise(x, y, 4 * sc, seed + 9) - 0.5)) return 0.47;
+    if (n > 0.66 && ny < 0.3) return 0.75;
+    return 0.6;
   });
-  const gap = (tile === 32 ? 6.2 : 5.6) * sc;
-  const ys = arange(-ry * 0.86, ry * 0.92, gap * 0.8);
-  const pts: [number, number][] = [];
-  for (let j = 0; j < ys.length; j++) {
-    const yy = at(ys, j);
-    const off = (j % 2) * gap * 0.5;
-    for (const xx of arange(-rx - off, rx + 0.01, gap)) {
-      const x = xx + (rs.random() - 0.5) * 1.4;
-      const y = yy + (rs.random() - 0.5) * 1.2;
-      if ((x / (rx * 0.86)) ** 2 + (y / (ry * 0.88)) ** 2 > 1.0) continue;
-      pts.push([x, y]);
-    }
-  }
-  pts.sort((a, b) => a[1] - b[1]);
-  const leaf = LEAF[tile];
-  for (const [x, y] of pts) {
-    stampAt(c, cx + x, cy + y, at(leaf, rs.integers(leaf.length)), "leaf", rs.random() < 0.5, lightShift(x, y, rx, ry));
-  }
-  const tufts = TUFT[tile];
-  for (const th of linspace(Math.PI * 1.06, Math.PI * 1.94, 9)) {
-    const yy = ry * Math.sin(th);
-    const xx = rx * Math.cos(th);
-    const t = at(tufts, rs.integers(tufts.length));
-    stamp(c, roundEven((cx + xx) * k - at(t, 0).length / 2), roundEven((cy + yy) * k) - t.length + 1, t, "leaf", rs.random() < 0.5, lightShift(xx, yy, rx, ry));
-  }
   return { sprite: canvasSprite(c), k, shadow: [["e", 11 * sc, -3.5 * sc, 16.5 * sc, 8 * sc]] };
 }
```

In full at `01e7c9a2`:

```ts
import { roundEven, vnoise } from "../blocks.ts";
import { defaultRng } from "../rng.ts";
import { area, canvasSprite, newCanvas, rect, type Made, type Tile } from "../sprite.ts";
const SCALE = 1.08;
export function oak(tile: Tile, seed = 1, sc = 1.0): Made {
  const k = (tile / 32) * SCALE;
  const bw = 40 * sc + 6;
  const bh = 58 * sc + 6;
  const ox = roundEven(bw * k) / k / 2;
  const oy = roundEven(bh * k) / k - 3;
  const c = newCanvas(bw, bh, ox, oy, k);
  const rs = defaultRng(seed);
  const tw = 2.7 * sc;
  rect(c, ox - tw, oy - 22 * sc, ox + tw, oy + 0.5, "bark", (x, y, nx) => 0.8 - nx * 0.6 + 0.1 * (vnoise(x * 3, y * 0.6, 1, seed) - 0.5));
  for (const sd of [-1, 1]) {
    rect(c, ox + sd * tw - (sd < 0 ? 1.8 : 0) * sc, oy - 2.4 * sc, ox + sd * tw + (sd > 0 ? 1.8 : 0) * sc, oy + 0.5, "bark", sd > 0 ? 0.38 : 0.62);
  }
  const rx = 16.0 * sc;
  const ry = 17.5 * sc;
  const cx = ox;
  const cy = oy - (10.5 * sc + ry);
  const tilt = rs.random() * 2 * Math.PI;
  const crown = (x: number, y: number): boolean => {
    const nx = (x - cx) / rx;
    const ny = (y - cy) / ry;
    const ang = Math.atan2(ny, nx);
    const lob = 1 + 0.08 * Math.cos(ang * 5 + seed) + 0.05 * Math.cos(ang * 9 + seed * 2) + 0.05 * Math.cos(ang * 3 + tilt);
    if (Math.abs(x - ox) < tw + 0.6 && ny > 0.72) return false;
    return Math.sqrt(nx * nx + ny * ny) <= lob;
  };
  area(c, crown, "leaf", (x, y) => {
    const ny = (y - cy) / ry;
    const n = vnoise(x, y, 5 * sc, seed + 7);
    if (Math.abs(n - 0.5) < 0.035) return 0.36;
    if (ny > 0.42 + 0.25 * (vnoise(x, y, 4 * sc, seed + 9) - 0.5)) return 0.47;
    if (n > 0.66 && ny < 0.3) return 0.75;
    return 0.6;
  });
  return { sprite: canvasSprite(c), k, shadow: [["e", 11 * sc, -3.5 * sc, 16.5 * sc, 8 * sc]] };
}
```

### `tests/tools/art2-terrain-look.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { at } from "../../tools/art-bake/blocks.ts";
import { BLOB47, edgeTile, plainTile, type TileArt } from "../../tools/art-bake/ground.ts";
import { buildPack, groundSheet, type SpriteRow } from "../../tools/art-bake/pack.ts";
import { bush } from "../../tools/art-bake/recipes/bush.ts";
import { oak } from "../../tools/art-bake/recipes/oak.ts";
import { colourise, outlineOf, type Sprite } from "../../tools/art-bake/sprite.ts";

// UX look r3 sections 3-5 (rock, bloom, tree) as ruled (R7-R9). Pixel pins live in the ART2b1, ART1c2, ART1b2 and ART2a tests.
const CELLS_0_471 = "4692e4e3662163c2a6634b6672cd9fc187b3d52a56afc5fa89fd7f597c70fc23";
const OAKS = [[32, 400, 1, 50, 69, 25, 66], [32, 417, 0.92, 46, 64, 23, 61], [48, 400, 1, 75, 104, 38, 99], [48, 417, 0.92, 69, 96, 35, 91]] as const;
const TILES = [32, 48] as const;
const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
const regions = (w: number, h: number, on: (i: number) => boolean): number[][] => {
  const seen = Array.from({ length: w * h }, () => false);
  const out: number[][] = [];
  for (let s = 0; s < w * h; s++) {
    if (seen[s] === true || !on(s)) continue;
    const todo = [s];
    const got: number[] = [];
    seen[s] = true;
    while (todo.length > 0) {
      const i = todo.pop() as number;
      got.push(i);
      for (const [dx, dy] of N4) {
        const x = (i % w) + dx;
        const y = Math.floor(i / w) + dy;
        if (x < 0 || y < 0 || x >= w || y >= h || seen[y * w + x] === true || !on(y * w + x)) continue;
        seen[y * w + x] = true;
        todo.push(y * w + x);
      }
    }
    out.push(got);
  }
  return out;
};
const outside = (a: TileArt, i: number): boolean => N4.some(([dx, dy]) => {
  const x = (i % a.size) + dx;
  const y = Math.floor(i / a.size) + dy;
  return x >= 0 && y >= 0 && x < a.size && y < a.size && at(a.mat, y * a.size + x) !== "stone";
});
const luma = (s: Sprite): number => {
  const px = colourise(s);
  const edge = outlineOf(s);
  const lit = Array.from({ length: s.w * s.h }, (_v, i) => i).filter((i) => at(s.mat, i) === "leaf" && at(edge, i) === null);
  return lit.reduce((t, i) => t + 0.299 * Number(px[i * 4]) + 0.587 * Number(px[i * 4 + 1]) + 0.114 * Number(px[i * 4 + 2]), 0) / lit.length;
};

test("the rock is one flat outcrop, not paving: grass outside equals the lawn, a 1 px dark contact, a flat fill with few irregular cracks and facets, no seam grid", () => {
  for (const T of TILES) {
    const lawn = plainTile("grass", T);
    const count = [0, 0, 0, 0, 0, 0];
    for (const mask of BLOB47) {
      const a = edgeTile("rock", mask, T);
      for (let i = 0; i < T * T; i++) {
        if (at(a.mat, i) !== "stone") {
          assert.deepEqual([at(a.mat, i), at(a.step, i)], [at(lawn.mat, i), at(lawn.step, i)], `grass ${T} mask ${mask} px ${i}`);
          continue;
        }
        assert.equal(at(a.step, i) === 0, outside(a, i), `contact ${T} mask ${mask} px ${i}`);
        count[at(a.step, i)] = at(count, at(a.step, i)) + 1;
      }
    }
    const stone = count.reduce((p, q) => p + q, 0);
    assert.deepEqual([count[2], count[5]], [0, 0], `rock ${T} uses stone steps 0, 1, 3 and 4 only`);
    assert.ok(at(count, 3) > 0.6 * (at(count, 1) + at(count, 3) + at(count, 4)), `rock ${T}: the flat fill is most of the rock`);
    assert.ok(at(count, 1) < 0.08 * stone, `rock ${T}: ${at(count, 1)} crack px, a few marks, not a seam grid`);
    assert.ok(at(count, 4) < 0.3 * stone, `rock ${T}: facets are marks, not the fill`);
    const top = edgeTile("rock", 255, T);
    for (let n = 0; n < T; n++) {
      const row = Array.from({ length: T }, (_v, q) => at(top.step, n * T + q)).filter((s) => s === 1).length;
      const col = Array.from({ length: T }, (_v, q) => at(top.step, q * T + n)).filter((s) => s === 1).length;
      assert.ok(row <= 0.35 * T && col <= 0.35 * T, `rock ${T}: no seam along row or column ${n}`);
    }
    assert.ok(regions(T, T, (i) => at(top.step, i) === 4).filter((r) => r.length >= (20 * T * T) / 1024).length <= 4, `rock ${T}: a few facet regions, not a tiling`);
    const lone = edgeTile("rock", 0, T);
    const mean = (y0: number): number => {
      const steps = lone.step.filter((s, i) => at(lone.mat, i) === "stone" && s > 0 && Math.floor(i / T) >= y0 && Math.floor(i / T) < y0 + T / 2);
      return steps.reduce((p, q) => p + q, 0) / steps.length;
    };
    assert.ok(Math.abs(mean(0) - mean(T / 2)) < 0.4, `rock ${T}: no darker south face`);
  }
});

test("the bloom bed is the lawn plus petal_pink marks: every other pixel equals the lawn, 1-2 px marks, irregular (no cell lattice), denser than the lawn's specks", () => {
  for (const T of TILES) {
    for (const seed of [0, 1, 2, 3]) {
      const bed = plainTile("bloom", T, 0, seed);
      const lawn = plainTile("grass", T, 0, seed);
      const name = `bloom ${T} seed ${seed}`;
      const added = (i: number): boolean => at(bed.mat, i) !== at(lawn.mat, i) || at(bed.step, i) !== at(lawn.step, i);
      for (let i = 0; i < T * T; i++) assert.ok(!added(i) || (at(bed.mat, i) === "petal_pink" && at(lawn.mat, i) === "grass"), `${name} px ${i}: only petal_pink marks added on grass`);
      const marks = regions(T, T, added);
      const px = marks.reduce((t, m) => t + m.length, 0);
      assert.ok(px >= (T * T) / 12, `${name}: ${px} petal px`);
      assert.ok(marks.every((m) => m.length <= 2), `${name}: marks of 1-2 px, no 2 x 2 block`);
      const S = (4 * T) / 32;
      const cells = new Map<number, number>();
      for (const m of marks) {
        const key = Math.floor((Math.min(...m) % T) / S) * T + Math.floor(Math.floor(Math.min(...m) / T) / S);
        cells.set(key, (cells.get(key) ?? 0) + 1);
      }
      assert.ok([...cells.values()].filter((n) => n >= 2).length >= 16, `${name}: not one mark per 4 px cell`);
      for (let p = 3; p <= 8; p++) assert.ok(new Set(marks.map((m) => ((Math.min(...m) % T) % p) * p + (Math.floor(Math.min(...m) / T) % p))).size >= (p * p) / 2, `${name}: marks not on a ${p} px grid`);
    }
  }
});

test("the oak has one crown, not a pile of puffs: one area shape with an irregular edge, a flat leaf fill with a few drawn marks, no stamps, not darker than the bush, the trunk coming out of it", () => {
  for (const [T, seed, sc, w, h, fx, fy] of OAKS) {
    const s: Sprite = oak(T, seed, sc).sprite;
    const name = `oak ${T} seed ${seed}`;
    assert.deepEqual([s.w, s.h, s.foot], [w, h, [fx, fy]], `${name} keeps its canvas and foot`);
    const leaf = (i: number): boolean => at(s.mat, i) === "leaf";
    assert.equal(regions(w, h, leaf).length, 1, `${name}: one crown`);
    assert.ok(s.step.every((v, i) => !leaf(i) || v === -1), `${name}: no leaf, tuft or bush stamp`);
    const shades = new Map<number, number>();
    s.sh.forEach((v, i) => (leaf(i) ? shades.set(v, (shades.get(v) ?? 0) + 1) : 0));
    const fill = Math.max(...shades.values());
    assert.ok(shades.size <= 5, `${name}: ${shades.size} leaf shades, marks not per-mass lighting`);
    assert.ok(fill >= 0.4 * s.mat.filter((m) => m === "leaf").length, `${name}: a flat leaf fill`);
    const fv = [...shades].find(([, n]) => n === fill)?.[0] ?? 0;
    const lit = regions(w, h, (i) => leaf(i) && at(s.sh, i) > fv).filter((r) => r.length >= (6 * T * T) / 1024).length;
    assert.ok(lit >= 2 && lit <= 8, `${name}: ${lit} light leaf-mass marks`);
    assert.ok(luma(s) >= luma(bush(T).sprite) - 15, `${name}: not darker than the bush`);
    const top = Array.from({ length: w }, (_v, x) => s.mat.findIndex((m, i) => m === "leaf" && i % w === x));
    const bumps = top.filter((t, x) => t >= 0 && x > 0 && x < w - 1 && t < at(top, x - 1) && t <= at(top, x + 1)).length;
    assert.ok(bumps >= 2, `${name}: ${bumps} bumps on the crown's edge`);
    const inner = s.mat.filter((m, i) => m === "bark" && s.mat.slice(i - (i % w), i).includes("leaf") && s.mat.slice(i + 1, i - (i % w) + w).includes("leaf")).length;
    assert.ok(inner >= 4, `${name}: ${inner} trunk px inside the crown`);
  }
});

test("the pack: ground cells 0-471 keep their pixels and the oaks keep their size, anchor and shadow", () => {
  const { image } = groundSheet();
  const h = createHash("sha256");
  for (let n = 0; n < 472; n++) {
    for (let y = 0; y < 32; y++) h.update(image.rgba.subarray(((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32) * 4, ((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32 + 32) * 4));
  }
  assert.equal(h.digest("hex"), CELLS_0_471);
  const rows = buildPack().rows.filter((r): r is SpriteRow => r.kind === "sprite" && (r.name === "oak-400" || r.name === "oak-417"));
  assert.deepEqual(rows.map((r) => JSON.stringify([r.name, [r.w, r.h], r.anchor, r.shadow])), [
    JSON.stringify(["oak-400", [50, 69], { x: 25, y: 66, units: "px" }, [["e", 11, -3.5, 16.5, 8]]]),
    JSON.stringify(["oak-417", [46, 64], { x: 23, y: 61, units: "px" }, [["e", 10.120000000000001, -3.22, 15.180000000000001, 7.36]]]),
  ]);
});
```

### `tests/tools/art2b1-terrains.test.ts` (edited)

The exact diff from `5471fe26`:

```diff
diff --git a/tests/tools/art2b1-terrains.test.ts b/tests/tools/art2b1-terrains.test.ts
index 361364a..a43555d 100644
--- a/tests/tools/art2b1-terrains.test.ts
+++ b/tests/tools/art2b1-terrains.test.ts
@@ -4,14 +4,13 @@ import { mkdtempSync, readFileSync, rmSync } from "node:fs";
 import { tmpdir } from "node:os";
 import { join } from "node:path";
 import { test } from "node:test";
-import { at } from "../../tools/art-bake/blocks.ts";
 import { BLOB47, edgeTile, plainTile, tileRgba, type TileArt } from "../../tools/art-bake/ground.ts";
 import { buildPack, groundSheet, writePack } from "../../tools/art-bake/pack.ts";
 
 // From the kit's ref/ref-art2b1.py: stone, rock and bloom from the paint ramps with ART1e's noise and edges, RGBA sha256.
 const PINS = {
-  32: { stone47: "6fa4228820590154b27a4ac29ef187b50dc0b8f13149379fb6d4f7b44281d3be", rock47: "5e9bc3be319fd7d8391a3eaa8907d784c9b6a59462f91acf93daab42fcac1bf0", bloom: "ffbd491a4362efa98a70b7b81d55b8b9db1db17722e131ec9931d8beb05f41f1", rock0: "5b27de41eeabb771dee475a59e2e8f20c3430bfc80030a81082c90c4c00fe3ef", bloomSeed1: "8267f636d71d81995af4a3952356bb75b1721270bf2b5e89acf894db3b6ee51c", stoneSeed1: "ef8d75225e12a45d9f8b86102ee6b7b30645aa22955dd9b1c3cc49e405b7347d" },
-  48: { stone47: "3c4d8c9e1cbd2a1ca66043fc8facfd56b7c68b7d0b2bdf4a8be16e6e99c98eee", rock47: "d6b007c03697d11ee8ec436a12e4c4555a5f3703de4229ea6033afd6d9393073", bloom: "9d826a46c733c918593049d52fd703eabaca874b88dadfbe38219767fd6a8efa", rock0: "064231353f1019ecbe713d0167831aa8c998a6e839d7cc5bd9d94fe1fff66c0d", bloomSeed1: "b1ff7ddc5cb98793eaf7292d23c89df2821894bad37c8d0877f8f10f8fd5f1cd", stoneSeed1: "b6d16f5b1357ac2b784d39895d31bff8b959bd91c9113eb22f8c28aa55ca7c47" },
+  32: { stone47: "6fa4228820590154b27a4ac29ef187b50dc0b8f13149379fb6d4f7b44281d3be", rock47: "b00270cd1edf10e3be58522c01d38e336be76c27de35205edae2117b0b1ab39b", bloom: "e68487a5ed736ce14f70cd323e3b9ce275a19af51dfeb1f9ad44b55b2c9e8458", rock0: "41204a1bed569aa7aace69adcdb56e7b8f23e05fa035ffa5d1dcd3b9fefc629d", bloomSeed1: "7c273e99916a3f88c2741c23acb209187272079378d17f6d47c75a069dc7928c", stoneSeed1: "ef8d75225e12a45d9f8b86102ee6b7b30645aa22955dd9b1c3cc49e405b7347d" },
+  48: { stone47: "3c4d8c9e1cbd2a1ca66043fc8facfd56b7c68b7d0b2bdf4a8be16e6e99c98eee", rock47: "2946f2a3e87273e95f7a9356a604bb78c1eee8510683ee0f0bd008a54d76cbdc", bloom: "015c729c90e83beaa51d17741889cd781640e268b9c83aac1e576425a68bdf14", rock0: "8198ac8d0030954c808104b6b1b76804fc0d4ae37973964a3fd4855a1d9111fb", bloomSeed1: "5ab1efff2ddc2b592d39ef8fe82fed4b40f6f4b1b599d65124fdba7ee2b67ec4", stoneSeed1: "b6d16f5b1357ac2b784d39895d31bff8b959bd91c9113eb22f8c28aa55ca7c47" },
 } as const;
 const ART2A_ROWS = "e7408d70e555220d5403b1c659f21db192cdd379f8c17a8ab71799a7c9cc64e2";
 const TILES = [32, 48] as const;
@@ -44,25 +43,12 @@ test("only paint ramps: stone and rock draw stone on grass, bloom draws petal_pi
     }
     assert.ok(edgeTile("stone", 255, tile).mat.every((m) => m === "stone"));
     assert.ok(edgeTile("rock", 255, tile).mat.every((m) => m === "stone"));
-    assert.deepEqual(mats([plainTile("bloom", tile), plainTile("bloom", tile, 0, 1)]), ["grass", "petal_pink"]);
+    const bed = mats([0, 1, 2, 3].map((seed) => plainTile("bloom", tile, 0, seed)));
+    assert.deepEqual(bed.filter((m) => m !== "petal_pink" && !lawn.includes(m)), [], "bloom adds petal_pink only, no fl_* of its own");
+    assert.ok(bed.includes("petal_pink") && bed.includes("grass"), "bloom");
   }
 });
 
-test("rock reads as height: a darker south face under the top, and a cast shadow on the grass to the south-east", () => {
-  const top = edgeTile("rock", 255, 32);
-  const lone = edgeTile("rock", 0, 32);
-  const mean = (art: TileArt, rows: readonly number[]): number => {
-    const steps = rows.flatMap((y) => Array.from({ length: 12 }, (_v, i) => at(art.step, y * 32 + 10 + i)));
-    return steps.reduce((a, b) => a + b, 0) / steps.length;
-  };
-  assert.ok(mean(lone, [24, 25]) < mean(top, [24, 25]) - 0.8, "south face darker than the top");
-  assert.ok(lone.mat.slice(0, 32).every((m) => m !== "stone"), "row 0 of a lone rock is grass");
-  const grass = plainTile("grass", 32);
-  const shaded = Array.from({ length: 1024 }, (_v, i) => i).filter((i) => at(lone.mat, i) === "grass" && at(lone.step, i) < at(grass.step, i));
-  assert.ok(shaded.length > 40, `${shaded.length} shaded grass px`);
-  assert.deepEqual(shaded.filter((i) => i % 32 < 16 && Math.floor(i / 32) < 16), [], "no shadow to the north-west");
-});
-
 test("the pack sheet appends stone, rock and bloom after ART2a's 425 cells: offsets, logic and the brush's frame-0 index", () => {
   const { image, row } = groundSheet();
   assert.deepEqual(row.terrains.map((t) => [t.name, t.logic, t.offset, t.variants.length, t.masks.length, t.frames]), [["grass", "floor", 0, 2, 1, 1], ["path", "path", 2, 1, 47, 1], ["pond", "water", 49, 1, 47, 8], ["stone", "floor", 425, 1, 47, 1], ["rock", "wall-block", 472, 1, 47, 1], ["bloom", "floor", 519, 1, 1, 1]]);
```

In full at `01e7c9a2`:

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { BLOB47, edgeTile, plainTile, tileRgba, type TileArt } from "../../tools/art-bake/ground.ts";
import { buildPack, groundSheet, writePack } from "../../tools/art-bake/pack.ts";

// From the kit's ref/ref-art2b1.py: stone, rock and bloom from the paint ramps with ART1e's noise and edges, RGBA sha256.
const PINS = {
  32: { stone47: "6fa4228820590154b27a4ac29ef187b50dc0b8f13149379fb6d4f7b44281d3be", rock47: "b00270cd1edf10e3be58522c01d38e336be76c27de35205edae2117b0b1ab39b", bloom: "e68487a5ed736ce14f70cd323e3b9ce275a19af51dfeb1f9ad44b55b2c9e8458", rock0: "41204a1bed569aa7aace69adcdb56e7b8f23e05fa035ffa5d1dcd3b9fefc629d", bloomSeed1: "7c273e99916a3f88c2741c23acb209187272079378d17f6d47c75a069dc7928c", stoneSeed1: "ef8d75225e12a45d9f8b86102ee6b7b30645aa22955dd9b1c3cc49e405b7347d" },
  48: { stone47: "3c4d8c9e1cbd2a1ca66043fc8facfd56b7c68b7d0b2bdf4a8be16e6e99c98eee", rock47: "2946f2a3e87273e95f7a9356a604bb78c1eee8510683ee0f0bd008a54d76cbdc", bloom: "015c729c90e83beaa51d17741889cd781640e268b9c83aac1e576425a68bdf14", rock0: "8198ac8d0030954c808104b6b1b76804fc0d4ae37973964a3fd4855a1d9111fb", bloomSeed1: "5ab1efff2ddc2b592d39ef8fe82fed4b40f6f4b1b599d65124fdba7ee2b67ec4", stoneSeed1: "b6d16f5b1357ac2b784d39895d31bff8b959bd91c9113eb22f8c28aa55ca7c47" },
} as const;
const ART2A_ROWS = "e7408d70e555220d5403b1c659f21db192cdd379f8c17a8ab71799a7c9cc64e2";
const TILES = [32, 48] as const;
const sha = (arts: readonly TileArt[]): string => {
  const h = createHash("sha256");
  for (const art of arts) h.update(tileRgba(art));
  return h.digest("hex");
};
const mats = (arts: readonly TileArt[]): string[] => [...new Set(arts.flatMap((a) => a.mat))].sort();

test("stone and rock (47 masks each) and the bloom bed match the ref at 32 and 48 px, and a seed changes them", () => {
  for (const tile of TILES) {
    const pin = PINS[tile];
    assert.equal(sha(BLOB47.map((mask) => edgeTile("stone", mask, tile))), pin.stone47, `stone ${tile}`);
    assert.equal(sha(BLOB47.map((mask) => edgeTile("rock", mask, tile))), pin.rock47, `rock ${tile}`);
    assert.equal(sha([plainTile("bloom", tile)]), pin.bloom, `bloom ${tile}`);
    assert.equal(sha([edgeTile("rock", 0, tile)]), pin.rock0, `rock mask 0 ${tile}`);
    assert.equal(sha([plainTile("bloom", tile, 0, 1)]), pin.bloomSeed1, `bloom seed 1 ${tile}`);
    assert.equal(sha([edgeTile("stone", 255, tile, 0, 1)]), pin.stoneSeed1, `stone seed 1 ${tile}`);
  }
});

test("only paint ramps: stone and rock draw stone on grass, bloom draws petal_pink on grass, no fl_* ramp", () => {
  for (const tile of TILES) {
    const lawn = mats(Array.from({ length: 8 }, (_v, seed) => plainTile("grass", tile, 0, seed)));
    for (const kind of ["stone", "rock"] as const) {
      const used = mats(BLOB47.map((mask) => edgeTile(kind, mask, tile)));
      assert.deepEqual(used.filter((m) => m !== "stone" && !lawn.includes(m)), [], kind);
      assert.ok(used.includes("stone") && used.includes("grass"), kind);
    }
    assert.ok(edgeTile("stone", 255, tile).mat.every((m) => m === "stone"));
    assert.ok(edgeTile("rock", 255, tile).mat.every((m) => m === "stone"));
    const bed = mats([0, 1, 2, 3].map((seed) => plainTile("bloom", tile, 0, seed)));
    assert.deepEqual(bed.filter((m) => m !== "petal_pink" && !lawn.includes(m)), [], "bloom adds petal_pink only, no fl_* of its own");
    assert.ok(bed.includes("petal_pink") && bed.includes("grass"), "bloom");
  }
});

test("the pack sheet appends stone, rock and bloom after ART2a's 425 cells: offsets, logic and the brush's frame-0 index", () => {
  const { image, row } = groundSheet();
  assert.deepEqual(row.terrains.map((t) => [t.name, t.logic, t.offset, t.variants.length, t.masks.length, t.frames]), [["grass", "floor", 0, 2, 1, 1], ["path", "path", 2, 1, 47, 1], ["pond", "water", 49, 1, 47, 8], ["stone", "floor", 425, 1, 47, 1], ["rock", "wall-block", 472, 1, 47, 1], ["bloom", "floor", 519, 1, 1, 1]]);
  assert.equal(createHash("sha256").update(image.rgba.subarray(0, 26 * 32 * 512 * 4)).digest("hex"), ART2A_ROWS, "ART2a's cells 0-415 keep their pixels");
  const brush: number[] = [];
  for (const t of row.terrains) {
    for (let v = 0; v < t.variants.length; v++) {
      for (let m = 0; m < t.masks.length; m++) brush.push(t.offset + (v * t.masks.length + m) * t.frames);
    }
  }
  assert.deepEqual(Object.keys(row.tileProps).map(Number), brush);
  assert.deepEqual([row.tileProps["425"], row.tileProps["472"], row.tileProps["519"]], [{ logic: "floor" }, { logic: "wall-block" }, { logic: "floor" }]);
  assert.equal(row.clips.length, 47);
  const cell = (n: number): string => {
    const h = createHash("sha256");
    for (let y = 0; y < 32; y++) h.update(image.rgba.subarray(((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32) * 4, ((Math.floor(n / 16) * 32 + y) * 512 + (n % 16) * 32 + 32) * 4));
    return h.digest("hex");
  };
  assert.equal(cell(425 + 46), sha([edgeTile("stone", 255, 32)]));
  assert.equal(cell(472), sha([edgeTile("rock", 0, 32)]));
  assert.equal(cell(519), sha([plainTile("bloom", 32)]));
});

test("ART2a carries: writePack prints nothing, the ground file follows PACK_TILE, and the frame throw names the range", () => {
  const dir = mkdtempSync(join(tmpdir(), "art2b1-"));
  const log = console.log;
  const lines: unknown[] = [];
  console.log = (...args: unknown[]) => lines.push(args);
  try {
    const pack = buildPack();
    const text = writePack(dir, pack);
    assert.equal(text, readFileSync(join(dir, "pack-manifest.json"), "utf8"));
  } finally {
    console.log = log;
    rmSync(dir, { recursive: true });
  }
  assert.deepEqual(lines, []);
  assert.equal(groundSheet().row.file, "pack/ground-32.png");
  assert.throws(() => edgeTile("pond", 255, 32, 8, 0, 8), /^Error: art-bake: water frame 8 of 8 \(need 2-8 frames, frame 0 to frames - 1\)$/);
  assert.throws(() => edgeTile("rock", 3, 32), /^Error: art-bake: edge mask 3 is not a BLOB47 mask$/);
});
```

### `tests/tools/art1c2-oak-fence.test.ts` (edited)

The exact diff from `5471fe26`:

```diff
diff --git a/tests/tools/art1c2-oak-fence.test.ts b/tests/tools/art1c2-oak-fence.test.ts
index c278ef9..6ff5075 100644
--- a/tests/tools/art1c2-oak-fence.test.ts
+++ b/tests/tools/art1c2-oak-fence.test.ts
@@ -9,8 +9,8 @@ import { BUSH, LEAF, TUFT } from "../../tools/art-bake/stamps.ts";
 
 // From the kit's ref/ref-art1c2.py: the frozen B r6b Python (b-r5/style_b5.py tree5, recipes.py fence).
 const PINS = [
-  { name: "oak", tile: 32, w: 50, h: 69, foot: [25, 66], sha: "845fe97419b3899b80084d9ea3f80117136e50d15776b88694de16404b931aa8" },
-  { name: "oak", tile: 48, w: 75, h: 104, foot: [38, 99], sha: "700e66b05e200463df41038f2961404f8e139fe0cf85cb17fd94b198921cea88" },
+  { name: "oak", tile: 32, w: 50, h: 69, foot: [25, 66], sha: "f8149e3dd900773c7d1380e59e61d4f184ff9576f6c6db0218883434ba76e367" },
+  { name: "oak", tile: 48, w: 75, h: 104, foot: [38, 99], sha: "2f5d799fd2053d5ccd7f342390f78dff6e6cc7d5c864a317333696ce2845666c" },
   { name: "fence", tile: 32, w: 128, h: 18, foot: [2, 15], sha: "7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41" },
   { name: "fence", tile: 48, w: 192, h: 27, foot: [3, 23], sha: "91f33f3cbcd02db76ecb7576dc5293210b577429e5d4703e57a609150ddd9fcb" },
 ] as const;
@@ -23,8 +23,8 @@ test("ART1c2 port check: the oak and fence bake pixel for pixel the same as the
     assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
     assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
   }
-  assert.deepEqual([sha(oak(32, 400)), sha(oak(32, 417, 0.92))], ["43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0", "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93"]);
-  assert.deepEqual([sha(oak(48, 400)), sha(oak(48, 417, 0.92))], ["183b178452bc5cc556271fc38dc9c6ad2ecf9b1a40676b5b5d3346e4603142c1", "0540ce4a2cc5d892b78aee2fd01cb731839314021f159fc4bca2ba006f31dbee"]);
+  assert.deepEqual([sha(oak(32, 400)), sha(oak(32, 417, 0.92))], ["7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4", "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be"]);
+  assert.deepEqual([sha(oak(48, 400)), sha(oak(48, 417, 0.92))], ["923ebb86b1c6c8fd64b4442089e61de35d4bf1c52da874a2191dc3afc9f94345", "710084a4c4bdac2c5f670ccd8db18965d1ef01f91865a500fc624c8919356371"]);
 });
 
 test("ART1c2 stamps and crown: all the B r3 leaf, tuft and bush grids byte for byte, numpy's linspace, and the area fill by base-px centre", () => {
```

In full at `01e7c9a2`:

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { linspace } from "../../tools/art-bake/blocks.ts";
import { oak } from "../../tools/art-bake/recipes/oak.ts";
import { area, colourise, newCanvas, type Made } from "../../tools/art-bake/sprite.ts";
import { BUSH, LEAF, TUFT } from "../../tools/art-bake/stamps.ts";

// From the kit's ref/ref-art1c2.py: the frozen B r6b Python (b-r5/style_b5.py tree5, recipes.py fence).
const PINS = [
  { name: "oak", tile: 32, w: 50, h: 69, foot: [25, 66], sha: "f8149e3dd900773c7d1380e59e61d4f184ff9576f6c6db0218883434ba76e367" },
  { name: "oak", tile: 48, w: 75, h: 104, foot: [38, 99], sha: "2f5d799fd2053d5ccd7f342390f78dff6e6cc7d5c864a317333696ce2845666c" },
  { name: "fence", tile: 32, w: 128, h: 18, foot: [2, 15], sha: "7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41" },
  { name: "fence", tile: 48, w: 192, h: 27, foot: [3, 23], sha: "91f33f3cbcd02db76ecb7576dc5293210b577429e5d4703e57a609150ddd9fcb" },
] as const;
const sha = (made: Made): string => createHash("sha256").update(colourise(made.sprite)).digest("hex");

test("ART1c2 port check: the oak and fence bake pixel for pixel the same as the B r6b Python at 32 and 48 px, around the bush in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
  for (const pin of PINS) {
    const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
  }
  assert.deepEqual([sha(oak(32, 400)), sha(oak(32, 417, 0.92))], ["7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4", "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be"]);
  assert.deepEqual([sha(oak(48, 400)), sha(oak(48, 417, 0.92))], ["923ebb86b1c6c8fd64b4442089e61de35d4bf1c52da874a2191dc3afc9f94345", "710084a4c4bdac2c5f670ccd8db18965d1ef01f91865a500fc624c8919356371"]);
});

test("ART1c2 stamps and crown: all the B r3 leaf, tuft and bush grids byte for byte, numpy's linspace, and the area fill by base-px centre", () => {
  const grids = { LEAF: { 32: LEAF[32], 48: LEAF[48] }, TUFT: { 32: TUFT[32], 48: TUFT[48] }, BUSH: { 32: BUSH[32], 48: BUSH[48] } };
  assert.equal(createHash("sha256").update(JSON.stringify(grids)).digest("hex"), "9489190d0e8319053ea1e2c44e67cda1edb543e0e9246ed1ee62933b9244ead5");
  assert.deepEqual([LEAF[32].length, LEAF[48].length, TUFT[32].length, TUFT[48].length], [4, 4, 3, 3]);
  assert.deepEqual(linspace(-1.3, 2.9, 7), [-1.3, -0.6, 0.10000000000000009, 0.8, 1.5000000000000002, 2.2, 2.9]);
  const c = newCanvas(4, 2, 0, 0, 2);
  area(c, (x, y) => x < 1 && y < 0.5, "leaf", (x) => x);
  assert.deepEqual([c.w, c.h, c.mat.filter((m) => m !== null).length, c.mat.slice(0, 3), c.mat[8]], [8, 4, 2, ["leaf", "leaf", null], null]);
});

test("ART1c2 contact shadows and scale: the oak's and fence's shapes in base px from the foot (x right, y down) and their k, as the Python returns them", () => {
  assert.deepEqual(["oak", "fence"].map((name) => [bakeOne(name, 32).k, bakeOne(name, 48).k]), [[1.08, 1.62], [1, 1.5]]);
  assert.deepEqual([bakeOne("oak", 48).shadow, oak(32, 417, 0.92).shadow], [[["e", 11, -3.5, 16.5, 8]], [["e", 10.120000000000001, -3.22, 15.180000000000001, 7.36]]]);
  assert.deepEqual(bakeOne("fence", 48).shadow, [["p", [[0, 0], [124, 0], [128, 3], [4, 3]]]]);
});
```

### `tests/tools/art2-pack.test.ts` (edited)

The exact diff from `5471fe26`:

```diff
diff --git a/tests/tools/art2-pack.test.ts b/tests/tools/art2-pack.test.ts
index 8d42078..8120612 100644
--- a/tests/tools/art2-pack.test.ts
+++ b/tests/tools/art2-pack.test.ts
@@ -10,14 +10,14 @@ import { PALETTE } from "../../tools/art-bake/palette.ts";
 
 // From the kit's ref/ref-art2.py (the ART1e ground terms, water frame j of n at phase 2j/n pi, sparkle seed 36 + j); the sheet from ART2b1's ref-art2b1.py.
 const PIN = {
-  sheet: "3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89",
+  sheet: "47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162",
   frames: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "70963ed7b7392c17cb113141eaa7b9d302d55cde07251e8c19ccc49ada95dcae", "a9a57c679d45e465acb8cf53011e3b7345c404e145e19b6bdbc0a75fe5370645", "61f72d9f81b414ec965ec03fd35433bae7ad4f5c66fc24e7977125625e1c8b91", "ed1ea939657806bf5c5e4f9a3c6ecc91afbaf337080c06704b7daf0b1c45b6c3", "5f76e175c6202febbb4dd8bc569097b1fd8b62faaf6b39216bb5c18ad1e5aa15", "7fca6f75eb362ba0f6dbb6017758a9490614894b5ea12e976b272a99c4321d91", "4ebaeb9f4145a0cc636115165859578d4324c8bfe4c27d28b562d73018c35e55"],
   art1e: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "b9568d60e43112dc4c4e610a6bbd1587437df88702a4faf0e3c043e5b05ca36f"],
 };
 // From ART1c2's and ART1d2's refs: the two village oaks and the red house at 32 px.
 const OBJECTS = [
-  { file: "pack/oak-400-32.png", name: "oak-400", recipe: "oak", w: 50, h: 69, sha: "43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0" },
-  { file: "pack/oak-417-32.png", name: "oak-417", recipe: "oak", w: 46, h: 64, sha: "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93" },
+  { file: "pack/oak-400-32.png", name: "oak-400", recipe: "oak", w: 50, h: 69, sha: "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4" },
+  { file: "pack/oak-417-32.png", name: "oak-417", recipe: "oak", w: 46, h: 64, sha: "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be" },
   { file: "pack/house-red-32.png", name: "house-red", recipe: "house-red", w: 80, h: 66, sha: "08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270" },
 ] as const;
 const DIR = new URL("../../tools/art-bake/", import.meta.url);
```

In full at `01e7c9a2`:

```ts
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
  sheet: "47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162",
  frames: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "70963ed7b7392c17cb113141eaa7b9d302d55cde07251e8c19ccc49ada95dcae", "a9a57c679d45e465acb8cf53011e3b7345c404e145e19b6bdbc0a75fe5370645", "61f72d9f81b414ec965ec03fd35433bae7ad4f5c66fc24e7977125625e1c8b91", "ed1ea939657806bf5c5e4f9a3c6ecc91afbaf337080c06704b7daf0b1c45b6c3", "5f76e175c6202febbb4dd8bc569097b1fd8b62faaf6b39216bb5c18ad1e5aa15", "7fca6f75eb362ba0f6dbb6017758a9490614894b5ea12e976b272a99c4321d91", "4ebaeb9f4145a0cc636115165859578d4324c8bfe4c27d28b562d73018c35e55"],
  art1e: ["2ea80bc7c5a7b5e340c0572f869d2dbf917bf3f06127159e85489fd412d2d2bd", "b9568d60e43112dc4c4e610a6bbd1587437df88702a4faf0e3c043e5b05ca36f"],
};
// From ART1c2's and ART1d2's refs: the two village oaks and the red house at 32 px.
const OBJECTS = [
  { file: "pack/oak-400-32.png", name: "oak-400", recipe: "oak", w: 50, h: 69, sha: "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4" },
  { file: "pack/oak-417-32.png", name: "oak-417", recipe: "oak", w: 46, h: 64, sha: "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be" },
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

### `tests/tools/art1b2-barrel-shadows.test.ts` (edited)

The exact diff from `5471fe26`:

```diff
diff --git a/tests/tools/art1b2-barrel-shadows.test.ts b/tests/tools/art1b2-barrel-shadows.test.ts
index db53a51..133fa75 100644
--- a/tests/tools/art1b2-barrel-shadows.test.ts
+++ b/tests/tools/art1b2-barrel-shadows.test.ts
@@ -39,9 +39,9 @@ test("ART1b2 manifest: rows carry k and shadow, and the hash pins every sprite's
     assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
     assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48", "knight-32", "knight-48", "boy-32", "boy-48", "farmer-32", "farmer-48"]);
     assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
-    assert.equal(man.hash, "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0");
+    assert.equal(man.hash, "57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01");
     bakeAll(dir);
-    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6");
+    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161");
   } finally {
     rmSync(dir, { recursive: true, force: true });
   }
```

In full at `01e7c9a2`:

```ts
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { bakeAll, bakeOne, RECIPES } from "../../tools/art-bake/bake.ts";
import { rock } from "../../tools/art-bake/recipes/rock.ts";

// From the kit's ref/ref-art1b2.py: the frozen B r6b Python (b-r6/style_b6.py barrel6, crate6; recipes.py rock and lantern).
const PINS = [
  { name: "barrel", tile: 32, w: 17, h: 22, foot: [9, 21], sha: "3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2" },
  { name: "barrel", tile: 48, w: 23, h: 31, foot: [12, 30], sha: "9be6b10957cab1559e9c920ec7726fe90e41272bfef56c370dbdc6cde1dcf60c" },
] as const;

test("ART1b2 port check: the r6 barrel bakes pixel for pixel the same as the B r6b Python at 32 and 48 px, after the crate in RECIPES", () => {
  assert.deepEqual(Object.keys(RECIPES), ["crate", "barrel", "rock", "lantern", "oak", "bush", "fence", "house-red", "house-slate", "house-wood", "knight", "boy", "farmer"]);
  for (const pin of PINS) {
    const { sprite, sha256 } = bakeOne(pin.name, pin.tile);
    assert.equal(sha256, pin.sha, `${pin.name} at ${pin.tile}`);
    assert.deepEqual([sprite.w, sprite.h, sprite.foot], [pin.w, pin.h, pin.foot], `${pin.name} at ${pin.tile} size and foot`);
  }
});

test("ART1b2 contact shadows: each recipe's shapes in base px from the foot, scaled by k at placement, as the Python returns them", () => {
  assert.deepEqual(["crate", "barrel", "rock", "lantern"].map((name) => [bakeOne(name, 32).k, bakeOne(name, 48).k]), [[1.3, 1.9500000000000002], [1.3, 1.9500000000000002], [1.3, 1.9500000000000002], [1.25, 1.875]]);
  assert.deepEqual(bakeOne("crate", 32).shadow, [["e", 1.6, -0.3, 8.138461538461538, 2.4], ["p", [[6.138461538461538, 0.4], [9.138461538461538, -0.2], [9.138461538461538, -5], [6.138461538461538, -6.4]]]]);
  assert.deepEqual(bakeOne("crate", 48).shadow, [["e", 1.6, -0.3, 8.01025641025641, 2.4], ["p", [[6.010256410256409, 0.4], [9.01025641025641, -0.2], [9.01025641025641, -5], [6.010256410256409, -6.4]]]]);
  assert.deepEqual(bakeOne("barrel", 32).shadow, [["e", 1.4, -0.5, 6.969230769230769, 2.2], ["p", [[4.969230769230769, 0.2], [7.769230769230769, -0.6], [7.36923076923077, -5], [4.569230769230769, -6]]]]);
  assert.deepEqual(bakeOne("barrel", 48).shadow, [["e", 1.4, -0.5, 6.584615384615384, 2.2], ["p", [[4.584615384615384, 0.2], [7.384615384615384, -0.6], [6.984615384615385, -5], [4.184615384615384, -6]]]]);
  assert.deepEqual([bakeOne("rock", 48).shadow, rock(32, 3, true).shadow], [[["e", 3, -0.8, 7, 2.6]], [["e", 4.050000000000001, -0.8, 9.450000000000001, 3.5100000000000002]]]);
  assert.deepEqual(bakeOne("lantern", 32).shadow, [["e", 3, -0.5, 4, 1.5]]);
});

test("ART1b2 manifest: rows carry k and shadow, and the hash pins every sprite's RGBA bytes in RECIPES order then tile order", () => {
  const dir = mkdtempSync(join(tmpdir(), "art1b2-"));
  try {
    const rows = bakeAll(dir, [32, 48]);
    const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string; sprites: unknown[] };
    assert.deepEqual(man.sprites, JSON.parse(JSON.stringify(rows)));
    assert.deepEqual(rows.map((r) => `${r.name}-${r.tile}`), ["crate-32", "crate-48", "barrel-32", "barrel-48", "rock-32", "rock-48", "lantern-32", "lantern-48", "oak-32", "oak-48", "bush-32", "bush-48", "fence-32", "fence-48", "house-red-32", "house-red-48", "house-slate-32", "house-slate-48", "house-wood-32", "house-wood-48", "knight-32", "knight-48", "boy-32", "boy-48", "farmer-32", "farmer-48"]);
    assert.deepEqual(Object.keys(rows[0] ?? {}), ["name", "tile", "file", "w", "h", "foot", "k", "shadow", "sha256"]);
    assert.equal(man.hash, "57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01");
    bakeAll(dir);
    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
```

### `tools/art-bake/pack-manifest.json` (edited, generated)

2476 lines, git blob `c271b811d0c84cf3a4b9b672ab8dfaba5d0533e7` at `01e7c9a2`; regenerate with `node tools/art-bake/pack.ts`. The exact diff from `5471fe26` (only the 3 assets' `rgbaSha256`, `pngSha256` and `bytes`):

```diff
diff --git a/tools/art-bake/pack-manifest.json b/tools/art-bake/pack-manifest.json
index a581173..c271b81 100644
--- a/tools/art-bake/pack-manifest.json
+++ b/tools/art-bake/pack-manifest.json
@@ -12,7 +12,7 @@
    "kind": "tileset",
    "w": 512,
    "h": 1056,
-   "rgbaSha256": "3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89",
+   "rgbaSha256": "47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162",
    "tile": {
     "w": 32,
     "h": 32
@@ -1985,8 +1985,8 @@
      ]
     }
    ],
-   "pngSha256": "ce5672570095de2200552576acb8a8816f14f7c3984bd4ad043f92d21da947ba",
-   "bytes": 68498
+   "pngSha256": "1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94",
+   "bytes": 66398
   },
   {
    "file": "pack/oak-400-32.png",
@@ -1995,7 +1995,7 @@
    "recipe": "oak",
    "w": 50,
    "h": 69,
-   "rgbaSha256": "43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0",
+   "rgbaSha256": "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4",
    "anchor": {
     "x": 25,
     "y": 66,
@@ -2011,8 +2011,8 @@
      8
     ]
    ],
-   "pngSha256": "232b222a3db18fc4e36860a93e21aa9b69d28bc30d40237035473f293eafbc19",
-   "bytes": 861
+   "pngSha256": "07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140",
+   "bytes": 585
   },
   {
    "file": "pack/oak-417-32.png",
@@ -2021,7 +2021,7 @@
    "recipe": "oak",
    "w": 46,
    "h": 64,
-   "rgbaSha256": "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93",
+   "rgbaSha256": "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be",
    "anchor": {
     "x": 23,
     "y": 61,
@@ -2037,8 +2037,8 @@
      7.36
     ]
    ],
-   "pngSha256": "864da076217222007d4634fd6b319c8acb31df309cd1e0d230be3238c40bfb11",
-   "bytes": 782
+   "pngSha256": "fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d",
+   "bytes": 512
   },
   {
    "file": "pack/house-red-32.png",
```

The `pack/ground-32.png` asset as merged: its head (L10–L15) and its tail (L1988–L1990); the cell rows between (L16–L1987) are unchanged:

```
  {
   "file": "pack/ground-32.png",
   "kind": "tileset",
   "w": 512,
   "h": 1056,
   "rgbaSha256": "47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162",
```

```
   "pngSha256": "1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94",
   "bytes": 66398
  },
```

The `pack/oak-400-32.png` asset lines as merged (L1991–L2016):

```
  {
   "file": "pack/oak-400-32.png",
   "kind": "sprite",
   "name": "oak-400",
   "recipe": "oak",
   "w": 50,
   "h": 69,
   "rgbaSha256": "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4",
   "anchor": {
    "x": 25,
    "y": 66,
    "units": "px"
   },
   "k": 1.08,
   "shadow": [
    [
     "e",
     11,
     -3.5,
     16.5,
     8
    ]
   ],
   "pngSha256": "07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140",
   "bytes": 585
  },
```

The `pack/oak-417-32.png` asset lines as merged (L2017–L2042):

```
  {
   "file": "pack/oak-417-32.png",
   "kind": "sprite",
   "name": "oak-417",
   "recipe": "oak",
   "w": 46,
   "h": 64,
   "rgbaSha256": "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be",
   "anchor": {
    "x": 23,
    "y": 61,
    "units": "px"
   },
   "k": 1.08,
   "shadow": [
    [
     "e",
     10.120000000000001,
     -3.22,
     15.180000000000001,
     7.36
    ]
   ],
   "pngSha256": "fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d",
   "bytes": 512
  },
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

- `tools/art-bake/pack/ground-32.png` (rewritten, binary): git blob `d35a255a56a7c08f172752da73fecb4f1ecd28b9`, sha256 `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94`, 66398 bytes; RGBA sha `47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162`; 512 × 1056 (528 cells of 32 × 32; cells 472–518 the rock's 47 masks, 519 the bloom; cells 0–471 unchanged). Base blob `84d2e6275ceabe85e1bd51e723b959032b0f3231`, sha256 `ce567257…`, 68498 bytes, RGBA `3636f31b…`.
- `tools/art-bake/pack/oak-400-32.png` (rewritten, binary): git blob `016a622d2a5c269f6d02ffa2478ef65dc6c91807`, sha256 `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140`, 585 bytes; RGBA sha `7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4`; 50 × 69. Base blob `b68132be341945088e8be8d38b16fb477954bbb1`, sha256 `232b222a…`, 861 bytes, RGBA `43850bb1…`.
- `tools/art-bake/pack/oak-417-32.png` (rewritten, binary): git blob `3348e7c6f25219dfc652a9cd622e9dcbcc8cfcb6`, sha256 `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d`, 512 bytes; RGBA sha `48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be`; 46 × 64. Base blob `133c7783ab12b61169851d5389bfda2c3b0c3f0f`, sha256 `864da076…`, 782 bytes, RGBA `55cce134…`.
- The seven other pack PNGs (`house-red-32`, `knight-32`, `archer-32`, `cleric-32`, `villager-32`, `merchant-32`, `wolf-32`) are unchanged; their git blobs are in the ART2b2, ART2b3 and Cleric-neck records.
