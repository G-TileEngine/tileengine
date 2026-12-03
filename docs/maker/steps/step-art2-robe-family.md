# step-art2-robe-family: the five humanoids in UX's robe family on the current mannequin, with the neck rule on all five and one tell each (UX look r4 § 2; stills only; ART2 gate look rework, not ART2b4)

Step id: step-art2-robe-family          Revision: r1 (EA kit, 2026-12-03)
Repo: https://github.com/G-TileEngine/tileengine (you push only your own step branch; see Delivery)
Base commit: main at **`d4b4206f121439ec5eb8d4dbf0f98a98e9071ccf`** (tree `9d54beefa59816edcdfcb3b437804d0a5e06c185`). This is the terrain-look merge `01e7c9a222cc285cedbb0e451eefa835de0ad0b3` (PR #134) plus the docs-only terrain-look QA r1 review, rebuild record, README row 54 and QA record review; `src` is tree `d916a1d6`. Once Chief Of Staff has pushed this guide and the kit folder to main (docs and handoff only), branch from that kit-push commit; it is code-equal to `d4b4206f`.
Branch: step/step-art2-robe-family-r1-chatA, from the kit-push base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art2-robe-family-r1-chatA`. Push that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions. The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art2-robe-family/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- UX's look response r4 (21:23–21:30 London; sha256 `ee72f80b09ee883e4b51234b40dff8eb1e77cbe8225a23b5bff6406b5dedfa71`), § 2 "Everybody wears robes" only, with its Order item 3 ("Robe-family stills of the other four humanoids, then the CEO's eye") and its body-style note (the stills use the current mannequin). Its r4 ruling on the Cleric's orb (**B, not A**) is Ruling 7 below. Nothing else from the look is in this step.
- The Cleric-neck guide (`docs/maker/steps/step-art2-cleric-neck.md`), the terrain-look guide, ART2b3's, ART2b2's, ART2b1's, ART2a's and every ART1 guide. All their rulings stand except where a ruling below replaces one by name, in particular ART2b2's Rulings 3–5 (garments, draw order, pixels), 8 (the unit row), 13 (`or()`) and 14 (ramp throws), ART2b3's Rulings 2 (the rig) and 9 (A3a), the Cleric-neck rulings (the neck rule, the line rule unchanged) and ART2a's pack layout and A3a.
- The palette, `tools/art-bake/palette.json`: existing ramps only. No new ramp, no colour literal in `recipes/`.
- Format: read only. Nothing in `src/**`; nothing game-specific outside `tools/art-bake/`.
- This step's kit: `handoff/steps/tests/step-art2-robe-family/` (14 files plus `SHA256SUMS`, sha256 `21b98ccb484cad73c223bb69415d6eb860a18c7e8a40a6ab36cce83832d65cc7`).
Read first: `tools/art-bake/recipes/folk.ts` and `tools/art-bake/body.ts` (`slabHit`, `unitView`'s line rule, `mannequin`; read only). Then the kit's `ref/ref-art2-robe-family.py` (it runs ART2b2's and ART2b3's ref painters unchanged with the new rows) and the four test files.

Kit: r1, 2026-12-03. Trial commit `f556c024313ad89b93a42acd16badbc7adf4f0e0` on `d4b4206f` (tree `4b6b9546274ecf02aba2df79dd82264415cd612c`). It was checked on a fresh GitHub clone at `d4b4206f`, where the trial patch applies with `git am` and gives that tree.
- Green: **1280 pass, 0 fail** (base 1271; +9 new), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Root `tsc --noEmit -p tsconfig.json`: 0 errors.
- Plants: **35/35** caught. Every earlier set is still caught: ART2 Cleric-neck's 6/6 (M1, M2 retired), terrain-look's 27/27, ART2b3's 35/35, ART2b2's 65/65 (F10, F14, F19, F20, C14 retired), ART2b1's 27/27 (B11–B14, B16–B22 retired), ART2a's 34/34 (A10, A25 retired), ART1e's 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 16/16 (T4–T8, T20–T22 retired), ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18, F2b's 25/25.
- Five committed PNGs move (the five humanoids); the Wolf, the house, the ground and both oaks are byte-identical (A3a table, Ruling 9). The bake is unchanged (`[32]` 13 lines, manifest hash `5a80b053…`; `[32, 48]` 26 lines, `57bb178c…`).
- The Wolf, the house, the ground, the oaks, the joints and the mannequin are call-for-call equal to the base's (`gen/equiv-art2-robe-family.ts`, 58 cases, 0 diffs).
- Counted: **329** lines (limit 400). `pack-manifest.json` is generated and isn't counted.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After this step, the five humanoids' idle stills (front, back, side, 36 × 48 at 1x) are UX's robe family on the **current mannequin**: each wears one covering garment to the ankles with covering sleeves (only the feet show below the hem; the arm tubes are hidden, hands may show), every head sits on its garment under UX's neck rule, and each carries at most one magic-fantasy tell as UX assigned: the Knight none (the armor is the tell), the Archer the hood, the Villager a pointed magic hat, the Merchant one floating open book beside the right shoulder, the Cleric one small floating `glow:2` orb beside the right shoulder. `node tools/art-bake/pack.ts` rewrites the five unit PNGs and their manifest rows; nothing else in the pack, the bake, the Wolf or the terrains moves. These are **stills only**: no walks, no cloth lag, no held items.

## Where step-art2-robe-family sits (placement card)
1. No screen: a bake recipe and its output. Lives at: nothing in the app · tap path: none.
2. Changes or replaces:
   - `tools/art-bake/recipes/folk.ts`: the five units' rows and the helpers they use (Interfaces);
   - 5 committed PNGs (`pack/{knight,archer,cleric,villager,merchant}-32.png`) and the manifest, both written by `pack.ts`;
   - ART2b2's, ART2b3's and the Cleric-neck's tests (by ruling) and one new test.
3. Seen at once: nothing.
4. Data path:
   - writes `tools/art-bake/pack/*-32.png` (the five units) and `tools/art-bake/pack-manifest.json` (committed);
   - read by Test/play: nothing yet (F3b);
   - demo data: unchanged;
   - pictures: the five idle sheets (108 × 48 each).
5. Usable on landing: no screen.
6. Proof: the shipped test's pixel checks at 1x (coverage, the neck rule, the tells, the palette) and its pins against `ref/ref-art2-robe-family.py`; ART2a's master-copy test on the 10 PNGs.

## Rulings
1. **Scope (UX look r4 § 2 and Order 3).** The ART2 gate look rework after the CEO's idle eye pass (3 Dec 13:15 London), the robe-family **stills**, **not ART2b4**, **not F5**, and **not a plan row: no plan update**. Kept as they are: the Wolf, the house, pond, grass, path and cobble, the oaks; `pack.ts`, `bake.ts`, `stamps.ts`, `stamps-unit.ts`, `palette.json` and `src/**`. Not here: the walks and the 1-frame cloth lag (ART2b4), held items (shield, bow, staff; they come with the walks), any bob of the book or orb. **Sheets of these stills are previews for the CEO's eye, not a pass.** Next is the CEO's eye via Chief Of Staff, not walks, not ART2b4, not F5. The CEO's later note (~21:23 London, via CoS) that floating books and orbs may later be where abilities come from does **not** change this step: at most one tell per unit, static, as below.
2. **The stills hang on the current mannequin; `body.ts` is unchanged.** The human body style is **not locked** (UX's body-style note): this step neither locks it nor replaces it. `tools/art-bake/body.ts` stays blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`: no change to the Shape kinds, the line rule, `BIPED`, `mannequin`, the joints, the tube radii, `SK`, `SCALE`, `CELL` or `VIEWS`. Each unit's `w`, `from`, `skin`, `visor`, `noMirror` and `rig` are the base's (the Knight `w` 1, the Archer 0.9, the Cleric 0.88, the Villager 0.82, the Merchant 0.95; `noMirror` true for the Knight, Archer and Cleric, false for the Villager and Merchant). Everything is recipe rows on existing Shape kinds (`slab`, `tube`, `ell`, `line`) and existing ramps.
3. **One covering garment each (UX § 2).** Quoted: "It covers the legs. Only the feet show, as on the Cleric." "They are covered by the garment or its sleeves, so the arm-as-box doesn't show." So on every view at 1x the mannequin's thighs and shins are hidden, the last garment row of the hem is y44–45, and below it only the boots show; the arm tubes are hidden under covering sleeves (`tube` `sh*`→`hand*`, `t1` 0.82, so the hands show). The Knight, Archer, Villager and Merchant share one garment shape, `robe()` from the shared `NECK` level (Ruling 4), each with its own slope, hem width and depth; the Cleric keeps its own A-line robe, sleeves and hair **byte-identical to the base** (the Cleric-neck fix). No unit keeps trousers, a shirt, a jerkin, plate legs, bracers or a gorget: the base's `legs()`, `sleeves()` and `shirt()` helpers are unused and deleted.
   - **Knight:** a steel surcoat to the ankles, covering steel sleeves, gauntlets, the gold belt, **the tabard kept**, the pauldrons and the helm with its visor (`visor: true`). No plate legs, no gorget square under the chin, no magic tell: the armor is the tell.
   - **Archer:** a long leather cloak to the ankles, covering leather sleeves, a pants-ramp belt, the hood with its hole and the hood tip, the quiver (back only). No book or orb. The hood is this unit's hat-like shape.
   - **Villager:** a simple green tunic to the ankles, covering green sleeves, the hair, and the pointed magic hat (Ruling 6). No shirt and trousers.
   - **Merchant:** the coat becomes a long red robe-coat to the ankles (from `NECK`, closed: the base's `gap` is gone), the straw apron in front (now layer `outer`, over the coat), covering red sleeves, the wide straw brim and crown (still wider than the shoulders), and the floating book (Ruling 8). No trousers.
   - **Cleric:** the base's boots, A-line robe, sleeves and hair rows unchanged, plus the orb row (Ruling 7).
4. **UX's neck rule on all five, the line rule unchanged.** The Cleric-neck rule is now applied to every humanoid, at 1x on the front, back and side cells: no yoke and no dark square under the chin; the neckline touches the chin outline; the opening is no wider than the jaw with at most 1 px of neck skin; the shoulders slope up beside the jaw with no flat shelf; no second outline between the head and the garment. The four shared garments start at `NECK = [40, 2.6, 3.8]` (world y 40 is the head's bottom, so the garment's first row is directly under the chin row), then `[37, slope, 4.4]`, then the shoulders `[33.6, SK.SH_W·w − 1.4, 4.6]`, `[24, SK.SH_W·w − 1.4, 5.4]` and the hem. The Cleric's robe is not restyled. The shared line rule (`unitView`, ART2b2 Ruling 5) is not changed, so the one line under each chin is the garment's own neckline outline, as in the Cleric-neck kit. **The Cleric-neck open question 1 stays open** (whether that neckline line reads right at the eye). The shipped test reads the neck on the Knight without its pauldrons, the Cleric without its orb and the Merchant without its book (they are not the neck).
5. **One tell each, as UX assigned, not stacked (UX § 2).** Knight: none. Archer: `hood` + `hoodtip`. Villager: `brim` + `hat`. Merchant: the book (`pages`, `spine`, `cover`). Cleric: `orb`. No unit carries another's tell, no unit has two, and no tell is a held item (layer `held` is not used). Each tell is recipe rows (shape, ramp, anchor), never a new generator or glow system.
6. **The Villager's hat (UX § 2).** "Its silhouette is a rising point above the head, wider than the skull at the brim." It must not copy the Archer's hood or the Merchant's brim. Rows: `brim`, an `ell` at the head (`dy` 3.2, 7.6 × 1.3 × 7.2) and `hat`, a `slab` point `[[56, 0.4, 0.4], [49.4, 4.8, 4.6]]`, `oz` 0.2, both `petal_purple:2`, layer hat. At 1x on every view the hat's point rises at least 3 rows over the skull, the brim is wider than the skull, and the hat joins the head in one blob (it is part of the head's silhouette, including the black fill).
7. **The Cleric's orb: UX look r4 ruling B, and the one 18-colour exception.** The orb is exactly `{ name: "orb", layer: "hat", ramp: "glow:2", shape: { k: "ell", at: "shR", dx: 4.15, dy: 7.625, rx: 1.8, ry: 1.8, rz: 1.8, dz: -10.225 } }`: a solid `glow:2` ell, r 1.8, at `shR`, on all three views; not held, no `cast`, not `sh*`, no `face`, no `hole`, no second row, no `orbGlow`. It is a small lit gold circle on every facing (21 px with its outline, 5 × 5 less the corners), not a plus, a sparkle, a diamond or a wall-only blob. Ruling A (a `wall` core with a `glow` rim and `face: "front"`) is **not** shipped: its back would be a paler cream `wall` circle, so the tell would not match across facings. Placement stands: its closest pixel is 1 px (diagonally) off the shoulder, inside UX's 1–2 px rule; do not nudge `dx`/`dy`/`dz`. It stays inside the 36 × 48 cell, static, with no ground shadow.
   - **Why the Cleric may use 18 colours, for this orb only.** The painter gives a row with `rampOf` hi ≥ 2 its outline (step 0, also on every pixel whose neighbour is empty: the step-0 halo), its core shade and its light, so a lone glow circle bakes `glow` steps 0, 1 and 2 on top of the Cleric's 15 base colours: **18**. A smaller glow ell bakes as a plus and still makes 17; no glow circle stays at 16 with the current painter, and changing the painter would be a `body.ts` change (Ruling 2). So the Cleric may use **18** for this one orb; every colour still comes from `palette.json`'s ramps, and without the orb the Cleric is at most 16. **No other unit gets the extra, and it is not a new pack-wide cap**: the shipped test checks every other unit at ≤ 16 and the Cleric at ≤ 18 with every colour over its orb-less set a `glow` step; ART2b2's live palette assert takes the same Cleric-only exception (Ruling 10).
   - Colours per unit (trial): knight 9; archer 13; cleric 18; villager 15; merchant 15.
   - The orb at 1x (digits are `glow` steps; `#` the body, `.` empty), with its gap to the body:
```
front: orb px 21, cols 26-30 rows 11-15, gap 1 px, steps glow[0] glow[2] glow[1]
 9 .........   (cols 24-32)
10 .........   (cols 24-32)
11 ...000...   (cols 24-32)
12 ..02110..   (cols 24-32)
13 ..02000..   (cols 24-32)
14 ..01000..   (cols 24-32)
15 ...000...   (cols 24-32)
16 .........   (cols 24-32)
17 ###......   (cols 24-32)
back: orb px 21, cols 5-9 rows 11-15, gap 1 px, steps glow[0] glow[2] glow[1]
 9 .........   (cols 3-11)
10 .........   (cols 3-11)
11 ...000...   (cols 3-11)
12 ..02110..   (cols 3-11)
13 ..02000..   (cols 3-11)
14 ..01000..   (cols 3-11)
15 ...000...   (cols 3-11)
16 .........   (cols 3-11)
17 ......###   (cols 3-11)
side: orb px 21, cols 7-11 rows 11-15, gap 1 px, steps glow[0] glow[2] glow[1]
 9 ........#   (cols 5-13)
10 ........#   (cols 5-13)
11 ...000..#   (cols 5-13)
12 ..02110..   (cols 5-13)
13 ..02000..   (cols 5-13)
14 ..01000..   (cols 5-13)
15 ...000...   (cols 5-13)
16 ........#   (cols 5-13)
17 ........#   (cols 5-13)
```
8. **The Merchant's book (UX § 2).** "The book is a small closed or open tome, readable as a book at 1x, not a floating rectangle." It is an open tome of nine 1-px `line` rows from the `tome()` helper (pixel rows and columns in the front cell, mirrored on the back; side `z` from the column), in the Merchant's own ramps (`straw` pages, `pants` cover and spine), so the Merchant stays at 15 colours: the two page tops rise apart at row 10 (columns 28–29 and 31–32, a notch between), the pages fill rows 11–13 with a darker `straw:3` text line at row 12, the dark `pants:3` spine runs down column 30 from row 11 to 13, and the cover runs under the pages at row 14 (columns 27–33) and up their outer edges (columns 27 and 33, rows 12–13). Layer hat, no `cast`, no `*` joint, not held, static. On every view it is one connected blob 1–2 px off the body beside the right shoulder (rows 8–16), inside the cell, with light pages over a dark cover and a dark spine between two pages; it is not one rectangle of one ramp.
9. **A3a (committed PNGs and manifest lines).** Five committed PNGs move (the humanoids); the Wolf, house, ground and both oaks are byte-identical to the base. The manifest changes on exactly the five unit assets' `rgbaSha256`, `pngSha256` and `bytes` lines (30 diff lines). `script.sha256` is unchanged (`pack.ts` is not edited) and equals `pack.ts`'s sha256; the `pack` CLI rewrites the manifest byte for byte. PNGs count 0; the manifest isn't counted.

   | File | sha256 (file) | RGBA sha256 | Change |
   |---|---|---|---|
   | `tools/art-bake/pack/ground-32.png` | `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94` | `47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162` | unchanged (byte-identical) |
   | `tools/art-bake/pack/oak-400-32.png` | `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140` | `7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4` | unchanged (byte-identical) |
   | `tools/art-bake/pack/oak-417-32.png` | `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d` | `48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be` | unchanged (byte-identical) |
   | `tools/art-bake/pack/house-red-32.png` | `4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c` | `08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270` | unchanged (byte-identical) |
   | `tools/art-bake/pack/knight-32.png` | `8a309894b7a871406aa06b06ef129898a37826ea29c1beaf0a914068bb5fc846` | `98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b` | **rewritten** (686 bytes; base `1bf1c2e4…`, 792 bytes, RGBA `93eb7bb2…`) |
   | `tools/art-bake/pack/archer-32.png` | `30db0265d075bb8db0cf898362a401ee789e28ae61c900c18efa0c027f190dd8` | `1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f` | **rewritten** (780 bytes; base `d4fdf294…`, 943 bytes, RGBA `503db999…`) |
   | `tools/art-bake/pack/cleric-32.png` | `f9b4b92ab17466f94b193fc7fabf2ff036f3188988d6c308731b7c7df243b350` | `197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def` | **rewritten** (759 bytes; base `3cd679e2…`, 704 bytes, RGBA `e25a47b8…`) |
   | `tools/art-bake/pack/villager-32.png` | `384ee587936640db76db532ef9d6ab94b0e088694c41e0941880c7d89dfd9639` | `7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc` | **rewritten** (717 bytes; base `8653b9b5…`, 769 bytes, RGBA `ea81bc24…`) |
   | `tools/art-bake/pack/merchant-32.png` | `8998d46f1142f7b8baeb9c1a984107fe2e307d76e3bab63e1cfe523204061a4f` | `292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b` | **rewritten** (806 bytes; base `f312807f…`, 830 bytes, RGBA `a92331b7…`) |
   | `tools/art-bake/pack/wolf-32.png` | `d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f` | `a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946` | unchanged (byte-identical) |

   Manifest diff (the five unit assets only):
   ```diff
   -   "rgbaSha256": "93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff",
   +   "rgbaSha256": "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b",
   -   "pngSha256": "1bf1c2e496c69de7a7de39da031b8201dd13cded20b45a6db522a16cad21eb21",
   -   "bytes": 792
   +   "pngSha256": "8a309894b7a871406aa06b06ef129898a37826ea29c1beaf0a914068bb5fc846",
   +   "bytes": 686
   -   "rgbaSha256": "503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7",
   +   "rgbaSha256": "1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f",
   -   "pngSha256": "d4fdf294e7d92830b3617a4d1bd9f01fd46fb5bac9743adb026d8f362af44356",
   -   "bytes": 943
   +   "pngSha256": "30db0265d075bb8db0cf898362a401ee789e28ae61c900c18efa0c027f190dd8",
   +   "bytes": 780
   -   "rgbaSha256": "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0",
   +   "rgbaSha256": "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def",
   -   "pngSha256": "3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5",
   -   "bytes": 704
   +   "pngSha256": "f9b4b92ab17466f94b193fc7fabf2ff036f3188988d6c308731b7c7df243b350",
   +   "bytes": 759
   -   "rgbaSha256": "ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f",
   +   "rgbaSha256": "7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc",
   -   "pngSha256": "8653b9b592ed9202ce64124264257c4da9aedf34f6ca63e83adc3f500c4ebc9b",
   -   "bytes": 769
   +   "pngSha256": "384ee587936640db76db532ef9d6ab94b0e088694c41e0941880c7d89dfd9639",
   +   "bytes": 717
   -   "rgbaSha256": "a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5",
   +   "rgbaSha256": "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b",
   -   "pngSha256": "f312807f0567d90ba9098280b80e2eece35a84e12f9f86ca47714fd6e43fd6e1",
   -   "bytes": 830
   +   "pngSha256": "8998d46f1142f7b8baeb9c1a984107fe2e307d76e3bab63e1cfe523204061a4f",
   +   "bytes": 806
   ```
   The bake is unchanged and both hashes are named: `node tools/art-bake/bake.ts <dir>` (`[32]`) prints 13 lines, manifest hash `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161`, on the base and the trial; `node tools/art-bake/bake.ts <dir> 32 48` (`[32, 48]`) prints 26 lines, `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01`, on both. The units are pack, not bake.
10. **Live tests changed by ruling.** The five sheets moved, so the earlier tests change on exactly the lines in "Existing tests changed by ruling", and nothing else in them: `tests/tools/art2b2-folk.test.ts` on 8 lines (the five `PINS`, `SILHOUETTES`, the symmetry assert now `u === KNIGHT || u === VILLAGER` because the Archer's quiver, the Cleric's orb and the Merchant's book are one-sided, and the palette assert's Cleric-only 18 from Ruling 7), `tests/tools/art2b3-wolf.test.ts` on 1 line (`SILHOUETTES6`) and in its "a slab notch of 0 is no notch, even on a slab with a front gap (QA ART2b2 carry)" test, whose Merchant coat had the only front `gap`: the closed robe-coat has none, so the test now gives its coat copy `gap: 2.6` itself (in the test, not a dummy row in `folk.ts`), compares the notch against that gapped copy, and checks the gap stays front-only on the back and side (so ART2b3's B6 stays caught in ART2b3's sweep, and ART2b2's C14 edit still fails this test) and `tests/tools/art2-cleric-neck.test.ts` on 3 lines (its `PIN`; its neck cells read the Cleric without the orb, which is not the neck; and its row list, now `boots, robe, sleeves, hair, hairback` and `orb` as `glow:2`, still no collar and no `orbGlow`). Every other assert in those files stays. The kit carries all three; copy them verbatim. The historical kits' expected files are records of their steps and are **not** edited.
11. **Plants retired by deleted rows.** These anchors planted on rows or helpers this step deletes or on hashes it moves, so they are retired in the same class as ART1a's P11, P12, P23, ART2a's A10, A25, ART2b2's F10, ART2b1's B11–B14, B16–B22 and ART1c2's T4–T8, T20–T22 (the plant scripts are kit files and are not edited; the sweeps run without them, as "How a planted bug is caught" shows): ART2b2's **F14** (``[9.4, 8.2, 5.6]], gap: 2.6 }``, the Merchant's split coat), **F19** (``3.2 + pad, 2.6 + pad``, the `legs()` helper), **F20** (``SK.SH_W * w - 3.8, 3.6]``, the `shirt()` helper), **C14** from ART2b2's own sweep (``const gap = view === "front" ? or(s.gap, 0) : 0;`` in `body.ts`; the anchor stays, `body.ts` is unchanged, but the Merchant's split coat was the only row with a `gap`, so ART2b2's TESTS can no longer see it; the same edit still fails `art2b3-wolf.test.ts`'s notch carry test, Ruling 10, so `npm run green` still catches it) and the Cleric-neck's **M1** and **M2** (the manifest's old Cleric `rgbaSha256` and `pngSha256`). Do not keep a dummy row, helper or hash to satisfy them. ART2b2's F9 (``[1.6, 14.5, 8.4]``, the Cleric's hem) and Q2 stay verbatim.
12. **Law 12 and `or()`.** `grep -rnI '??' tools/art-bake` shows exactly the base's 8 lines. ART2b2 Ruling 13 stands (`or()` only for the type-optional Shape fields `gap`, `oz`, `t0`, `t1`, `dz`, `rz`). The numbers in folk.ts are this guide's (they are the ref's).
13. **Open questions stay open.** This step adds none. It does not close the Cleric-neck's open question 1, ART2b3's 1–3 or ART2b1's 1–5.

## Files
| File | Change |
|---|---|
| `tools/art-bake/recipes/folk.ts` | Rulings 2–8: exactly the file in Interfaces |
| `tests/tools/art2b2-folk.test.ts` | exactly the 8 lines in Existing tests changed by ruling |
| `tests/tools/art2b3-wolf.test.ts` | exactly the lines in Existing tests changed by ruling |
| `tests/tools/art2-cleric-neck.test.ts` | exactly the 3 lines in Existing tests changed by ruling |
| `tests/tools/art2-robe-family.test.ts` | new, the shipped test verbatim |
| `tools/art-bake/pack/{knight,archer,cleric,villager,merchant}-32.png` | rewritten by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack-manifest.json` | rewritten by `pack.ts` (**generated, not counted**) |

## Size
Counted = `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'`, added + deleted.

| File | Trial counted | Cap |
|---|---|---|
| `tools/art-bake/recipes/folk.ts` | 47 | 47 (exact) |
| `tests/tools/art2b2-folk.test.ts` | 16 | 16 (exact) |
| `tests/tools/art2b3-wolf.test.ts` | 9 | 9 (exact) |
| `tests/tools/art2-cleric-neck.test.ts` | 6 | 6 (exact) |
| `tests/tools/art2-robe-family.test.ts` | 251 | 251 (exact) |
| 5 PNGs | 0 | 0 |
| **Total** | **329** | **329** (the caps' sum; limit 400) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/recipes/folk.ts, the whole file (no export changes; FOLK's order is unchanged)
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
No other export changes anywhere. Write the Plant anchors verbatim.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
`tests/tools/art2b2-folk.test.ts` (Ruling 10) changes on 8 lines; the result has sha256 `9520544ba0c846b3a540663485e9550735c48ac8bfd12ff6d9f1c4f9e018da87` and is in the kit as `tests/tools/art2b2-folk.test.ts`; copy it verbatim:
```diff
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
-const SILHOUETTES = "e837fcc0db6f00a68addc9c6b816f0ef03f925c33139c734a869f9640d5d9b4c";
+const SILHOUETTES = "508a558f047424556cf20bbfd4a30539d536fdd183030fd90f59378c7b9393a3";
-    assert.ok(used.size <= 16 && [...used].every((h) => all.has(h)), `${u.name}: ${used.size} colours`);
+    assert.ok(used.size <= (u === CLERIC ? 18 : 16) && [...used].every((h) => all.has(h)), `${u.name}: ${used.size} colours (the Cleric 18 for its glow orb only, UX look r4 §2)`);
-    assert.equal(mirrored, u !== ARCHER, `${u.name} symmetric`);
+    assert.equal(mirrored, u === KNIGHT || u === VILLAGER, `${u.name} symmetric`);
```
`tests/tools/art2b3-wolf.test.ts` (Ruling 10) changes on these lines (the pin and the notch carry test); the result has sha256 `0798a65190617a45fc52c09c2e386a1698a386dbe716783c2629576904608e86` and is in the kit as `tests/tools/art2b3-wolf.test.ts`; copy it verbatim:
```diff
-const SILHOUETTES6 = "452761ca5d09922779c959c7e67652b2ada987f8b249356c2e05e17b042ee8b5";
+const SILHOUETTES6 = "35332cb833781991a8573bb2c2ae38110ad1c26245e72b08b6124647b78d3a6b";
-  const coat = (notch: number): Unit => ({ ...MERCHANT, rows: MERCHANT.rows.map((g) => (g.name === "coat" && g.shape.k === "slab" ? { ...g, shape: { ...g.shape, notch } } : g)) });
-  assert.deepEqual(unitView(coat(0), "front").step, unitView(MERCHANT, "front").step);
-  assert.notDeepEqual(unitView(coat(1), "front").step, unitView(MERCHANT, "front").step);
+  const coat = (notch: { notch?: number }): Unit => ({ ...MERCHANT, rows: MERCHANT.rows.map((g) => (g.name === "coat" && g.shape.k === "slab" ? { ...g, shape: { ...g.shape, gap: 2.6, ...notch } } : g)) });
+  assert.deepEqual(unitView(coat({ notch: 0 }), "front").step, unitView(coat({}), "front").step);
+  assert.notDeepEqual(unitView(coat({ notch: 1 }), "front").step, unitView(coat({}), "front").step);
+  for (const view of ["back", "side"] as const) assert.deepEqual(unitView(coat({}), view).step, unitView(MERCHANT, view).step, `the gap is front-only: ${view}`);
```
`tests/tools/art2-cleric-neck.test.ts` (Ruling 10) changes on 3 lines; the result has sha256 `64dc96af7d62fb0af650d2b66f96d92cf04cfd15d884bbfaf62295c37de3ac6a` and is in the kit as `tests/tools/art2-cleric-neck.test.ts`; copy it verbatim:
```diff
-const PIN = "e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0";
+const PIN = "197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def";
-  const rgba = colourise(unitView(CLERIC, view));
+  const rgba = colourise(unitView({ ...CLERIC, rows: CLERIC.rows.filter((g) => g.name !== "orb") }, view));
-  assert.deepEqual(CLERIC.rows.map((g) => g.name), ["boots", "robe", "sleeves", "hair", "hairback"], "no collar row");
+  assert.deepEqual(CLERIC.rows.map((g) => (g.name === "orb" ? `orb ${g.ramp}` : g.name)), ["boots", "robe", "sleeves", "hair", "hairback", "orb glow:2"], "no collar row");
```

## Tests that prove it is done
Copy `handoff/steps/tests/step-art2-robe-family/tests/tools/art2-robe-family.test.ts` to `tests/tools/art2-robe-family.test.ts` **verbatim** (sha256 `e49eccae574d3040feeeee6324b53d10bb2a0b92df5941efd42839cd9d2fdc0f`, 251 lines). It reads the 1x cells from `colourise(unitView(u, view))` and `unitSheet(u)`, measures at 1x, and does not read `ref/` at test time. 9 tests:
- "the stills hang on the current mannequin: body.ts, skeleton5, each unit's w, source, visor, noMirror and rig unchanged; the robe-family sheets match the ref"
- "UX §2, every view at 1x: one covering garment to the ankles; the mannequin's thighs, shins and arms are hidden under it, and only the feet show below the hem"
- "UX's neck rule on every humanoid, front, back and side at 1x: the garment touches the chin, at most 1 px of neck skin, no dark block, no yoke line, and (front, back) an opening no wider than the jaw with shoulders that slope up"
- "UX §2's tells, one each and not stacked: the Archer's hood, the Villager's pointed hat, the Merchant's book, the Cleric's orb, none for the Knight"
- "the Villager's magic hat at 1x: a rising point above the skull, wider than the skull at the brim, part of the head's silhouette (not the Archer's hood, not the Merchant's brim)"
- "the floating book and orb, front, back and side at 1x: one blob each, 1-2 px off the body beside the shoulder, inside the 36 x 48 cell, static rows on existing shapes with no cast and no * joint"
- "palette: each humanoid at most 16 colours (the Cleric 18, for its glow:2 orb only), from palette.json's ramps; folk.ts names ramps and holds no colour literal"
- "the Wolf, the house, the ground and the two oaks keep the base's pack PNGs byte for byte"
- "the 5 and the 6 silhouettes match the ref and read apart: every two humanoids differ by at least 70 front pixels, the Wolf by at least 200 in every view"

Sheet pins (RGBA sha256 of each 108 × 48 idle sheet, from the ref): knight `98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b`, archer `1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f`, cleric `197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def`, villager `7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc`, merchant `292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b`. Silhouettes: 5-unit `508a558f047424556cf20bbfd4a30539d536fdd183030fd90f59378c7b9393a3`, 6-unit `35332cb833781991a8573bb2c2ae38110ad1c26245e72b08b6124647b78d3a6b`. On the base the pin, coverage, neck, tell, hat, float and silhouette tests fail; the palette and kept-PNG tests pass there. Floor: **1271 + 9 = 1280**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art2-robe-family/plants-art2-robe-family.py` (sha256 `219e0e3127efddb61667e14de8a0e1a1885d902130b199d11445e4fbb38b4222`, 65 lines), run from the repo root on a clean step-art2-robe-family tree: **35/35 caught**.
- R1–R8 shorten a garment or its sleeves (the legs or arm tubes show); N1–N4 break the neck rule (a row under the chin, a flat wide neckline, no slope, the Merchant's coat low); O1–O7 move the orb onto the shoulder, cast it, put it back in `wall:5`, put it on both shoulders, hold it, spread the glow exception to the Merchant's book, or make it ruling A (front-only with a hole); B1–B7 break the book (down on the shoulder, a brown rectangle, no spine, held, into the body on the side, the pages one block, no cover under it); H1–H4 break the hat (flat, a narrow brim, named as the Archer's hood, floating over the head); A1 puts the apron under the coat; K1 removes the Knight's tabard. Each is caught by the shipped tests with ART2a's master-copy test skipped (`--test-skip-pattern "master copy"`), so not only by the pack.
- M1 and M2 hit the manifest's Knight and Merchant pixel hashes, caught by ART2a's master-copy test.
- Q1 is a law-12 `??` plant, caught by ART1c1's `??` fence test.

TESTS are `art2-robe-family`, `art2-cleric-neck`, `art2b3-wolf`, `art2b2-folk` and `art2-pack`. The script asserts that no anchor is a substring of another.

Every earlier set has to catch all its live plants. Run each retired-filtered set like this (the ids are Ruling 11's and the earlier kits'):
`python3 -c "p='handoff/steps/tests/step-art2b2-folk/plants-art2b2.py'; R=('F10','F14','F19','F20','C14'); s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"`
and the same with `step-art2-cleric-neck/plants-art2-cleric-neck.py` and `R=('M1','M2')`, `step-art2-pack/plants-art2.py` and `R=('A10','A25')`, `step-art2b1-terrains/plants-art2b1.py` and `R=('B11','B12','B13','B14','B16','B17','B18','B19','B20','B21','B22')`, `step-art1c2-oak-fence/plants-art1c2.py` and `R=('T4','T5','T6','T7','T8','T20','T21','T22')`. The rest run as they are.

## Plant anchors (quoted exactly; each appears exactly once in its file, and none is a substring of another)
- `tools/art-bake/recipes/folk.ts`: ``"steel:5", 1, 7.2, 1.6, 11, 7)`` · ``0.9, 6.2, 1.6, 12.5, 8)`` · ``0.82, 6.2, 1.6, 8.6, 6)`` · ``[1.6, 9.4, 6.4]`` · ``"steel:5", "sh*", "hand*", 2.6, 3.2, 0, 0.82)`` · ``"leather:3", "sh*", "hand*", 2.6, 3.4, 0, 0.82)`` · ``tube("sleeves", "outer", "shirt_red:4", "sh*", "hand*", 2.6, 2.6, 0, 0.82),`` · ``"shirt_green:4", "sh*", "hand*", 2.4, 3.2, 0, 0.82)`` · ``const NECK: Level = [40,`` · ``2.6, 3.8];`` · ``[37, slope, 4.4]`` · ``lv: [NECK, [37, 6.7, 4.4]`` · ``dx: 4.15, dy: 7.625`` · ``{ name: "orb", layer: "hat",`` · ``ramp: "glow:2"`` · ``at: "shR"`` · ``"orb", layer: "hat", ramp`` · ``tome("pages", "straw:4", 13, 28, 32),`` · ``"glow:2", shape: { k: "ell"`` · ``(45.5 - row) / SCALE`` · ``({ name, layer: "hat", ramp, shape: { k: "line"`` · ``tome("spine", "pants:3", 11, 30, 30, 13),`` · ``layer: "hat", ramp, shape: { k: "line", a: [(a`` · ``(b - 42.5) / SCALE`` · ``tome("pages", "straw:4", 10, 28, 29),`` · ``tome("cover", "pants:3", 14, 27, 33),`` · ``lv: [[56, 0.4, 0.4],`` · ``rx: 7.6, ry: 1.3, rz: 7.2`` · ``{ name: "hat", layer: "hat", ramp: "petal_purple:2"`` · ``[49.4, 4.8, 4.6]], oz: 0.2`` · ``name: "apron", layer: "outer"`` · ``{ name: "tabard", layer: "outer", ramp: "team_blue:4",`` · ``rz: 1.8, dz: -10.225 }``
- `tools/art-bake/pack-manifest.json`: ``"rgbaSha256": "98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b"`` · ``"rgbaSha256": "292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b"``
- Every earlier set's live anchors stay verbatim (ART2b2's F9 and Q2 among them).

## Example
`node tools/art-bake/pack.ts` prints:
```
pack/ground-32.png 512x1056 47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162
pack/oak-400-32.png 50x69 7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4
pack/oak-417-32.png 46x64 48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
pack/knight-32.png 108x48 98873e823ce0050450cb3673c2516f5c0e7f5d8ae978fd426e753ad39a84db8b
pack/archer-32.png 108x48 1956defe6867d4f0f99a37c03d011c9d79d2a7dd3e89e8ef952f2350d1a8b63f
pack/cleric-32.png 108x48 197f5b077c2594833306a38d610506026ea45fccc422147ef5e4fcd939a22def
pack/villager-32.png 108x48 7a78db16baadb148faa09f07708026c8b4f7927bc27d60a04930a7b1642a9edc
pack/merchant-32.png 108x48 292d61885b0195b834192a81893db31b2110dc58006ea38b525476fb8735564b
pack/wolf-32.png 108x48 a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946
```
It leaves `git status` clean on a committed tree. Only the five humanoids' lines differ from the base's. The kit's `ref/expected/<unit>-32.png` pixels equal the committed `tools/art-bake/pack/<unit>-32.png`'s; `ref/expected/silhouettes-32.png` and `silhouettes6-32.png` are the 5- and 6-unit black-fill sheets.

## Decisions note: what to name
- Nothing new to name. The units' numbers are this guide's.

## What QA checks
- The Files list and nothing else (`git diff --name-only <base>`, plus `handback/**`). `pack-manifest.json` is excluded from the count.
- `node tools/art-bake/pack.ts` rewrites the 10 PNGs and the manifest byte for byte (`git status` stays clean); the Wolf, house, ground and oak PNGs are byte-identical to the base and the manifest diff is the five unit assets' 30 lines (A3a, Ruling 9).
- `body.ts` is blob `4977e22c…` (unchanged), and so are `pack.ts`, `bake.ts`, `stamps.ts`, `stamps-unit.ts`, `palette.json`, `recipes/wolf.ts` and `src/**`.
- Every unit's `w`, `from`, `skin`, `visor`, `noMirror` and `rig` are the base's.
- The Cleric is the only unit over 16 colours (18, its `glow:2` orb), and the orb row is exactly Ruling 7's.
- The earlier test diffs are exactly the lines above; ART2a's, ART2b1's, ART1e's and the terrain-look's tests are unchanged and passing.
- That nothing reads `ref/` at test time.

## Do not touch
- `tools/art-bake/body.ts` (including `BIPED`, `mannequin`, the joints, the tube radii, `SK`, `SCALE`, `CELL`, `VIEWS`, the Shape/Garment/Unit types and the line rule), `pack.ts` (its source; running it is required), `quad.ts`, `recipes/wolf.ts`, `bake.ts`, `blocks.ts`, `ground.ts`, `palette.ts`, `palette.json`, `png.ts`, `rng.ts`, `sprite.ts`, `stamps*.ts`, every other file under `recipes/`, `package.json` and `.gitignore`. In `folk.ts`: the units' fields other than `rows`, and `FOLK`. No DSK format rev; no per-facing field.
- Every earlier test except the lines above. `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, the root package.json or package-lock.json, docs/maker/**, data/, fixtures/, any smoke, any kit folder, painter-proto and ui-shell.
- No dependency. No file under `handoff/`. No committed PNG outside `tools/art-bake/pack/`. No Math.random, Date, performance or getRandomValues in tools/art-bake.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1280** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors; `npx tsc --noEmit -p tsconfig.json` shows none.
- [ ] The four test files are byte-identical to their listed sha256, and every plant script above catches every live plant (the retired ones as ruled).
- [ ] `node tools/art-bake/pack.ts` prints the 10 lines in Example and leaves the tree clean. `node tools/art-bake/bake.ts "$(mktemp -d)" 32 48` prints the base's 26 lines and hash `57bb178c…`. `cd handoff/steps/tests/step-art2-robe-family/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the files in Files (plus `handback/**`).
- [ ] Each file is within its cap, and the total is at most **400** counted lines, `pack-manifest.json` excluded (trial 329).
- [ ] `grep -rnI '??' tools/art-bake` shows only the 8 allowed lines (law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script; the retired ones as ruled), § Port check (the 10 pack lines, the 5 other PNGs byte-identical, and the bake lines and both hashes, unchanged), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- **The CEO's eye** on these stills, via Chief Of Staff: next. Sheets are previews, not a pass.
- **ART2b4** (the walks, left cells, held items, the 1-frame cloth lag, a bob of at most 1 px for the book or orb): not started.
- **Abilities from books and orbs** (CEO ~21:23 London, via CoS; for the effect designer later): not planned here, no staff or cast show, no plan row.
- Open questions that stay open: the Cleric-neck's 1, ART2b3's 1–3, ART2b1's 1–5. ART2b1 r1 L64; ART1a's P11 and F1's plant script fail on the base, as before. DSK's three F3b points (plan L161). `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI carries: still open.

## Out of scope
- Any screen, project, format, play or maker change. A new body or mannequin, a change to `w` or the tube radii, the walks, held items, any second tell, any bloom or glow system, team-colour swaps and any art without a ruled recipe.

## Open questions
None in this step. (The Cleric-neck's 1, ART2b3's 1–3 and ART2b1's 1–5 stay open; see Not in this step.)
