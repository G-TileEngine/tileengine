# step-art2-terrain-look: the rock as one flat outcrop, the bloom bed as the lawn plus petals and the oak as one crown (UX look r3 §§ 3–5; ART2 gate look rework, not ART2b4)

Step id: step-art2-terrain-look          Revision: r1 (EA kit, 2026-12-03)
Repo: https://github.com/G-TileEngine/tileengine (you push only your own step branch; see Delivery)
Base commit: main at **`9b40846954f8aa4a1fa13d24e869b66fcc025dfb`** (tree `0584538b8eb5a99a6db1171a7b96ee9eb9813cbe`). This is the Cleric-neck merge `8f81044549a7b312d85f193a19903bd966cf123d` (PR #133) plus the docs-only Cleric-neck QA r1 review, rebuild record, README row 53 and QA record review. Once Chief Of Staff has pushed this guide and the kit folder to main (docs and handoff only), branch from that kit-push commit; it is code-equal to `9b408469`.
Branch: step/step-art2-terrain-look-r1-chatA, from the kit-push base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art2-terrain-look-r1-chatA`. Push that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions. The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art2-terrain-look/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- UX's look response r3 (14:07 London; sha256 `4f7484f8223f1434cf9766a444d39098b1ca017bb39cf305b8a1a679ebe0a426`), §§ 3–5 only: § 3 "Rock", § 4 "Flower bed (bloom)", § 5 "Tree, and its likeness to the bush". Its Order item 2 ("Rock, bloom and tree, as terrain look fixes. They can run as their own kit so the units aren't blocked") is this step. Nothing else from the look is in it.
- The Cleric-neck guide (`docs/maker/steps/step-art2-cleric-neck.md`), ART2b3's, ART2b2's, ART2b1's (`docs/maker/steps/step-art2b1-terrains.md`), ART2a's and every ART1 guide. All their rulings stand except where a ruling below replaces one by name, in particular ART2b1's blob47 edges and `wall-block` logic, ART2a's pack layout and A3a, and ART1c2's oak canvas and port check.
- The palette, `tools/art-bake/palette.json`: existing ramps only (`grass`, `stone`, `petal_pink`, `leaf`, `bark`). No new ramp, no colour literal.
- Format: read only. Nothing in `src/**`; nothing game-specific outside `tools/art-bake/`.
- This step's kit: `handoff/steps/tests/step-art2-terrain-look/` (13 files plus `SHA256SUMS`, sha256 `c108a832cc8294bd96b503c57e41db6bceea847faef7f67253e755d2ce2dacaf`).
Read first: `tools/art-bake/ground.ts` (`rockCell`, `bloomCell`, `grassCell`, `holes`, `edgeTile`/`plainTile`), `tools/art-bake/recipes/oak.ts` and `tools/art-bake/sprite.ts` (`area`, `rect`; read only). Then the kit's `ref/ref-art2-terrain-look.py` (which runs ART1e's, ART2a's, ART2b1's and ART1c2's ref painters unchanged with the new rock, bloom and oak) and the five test files.

Kit: r1, 2026-12-03. Trial commit `afee614bd66d77341ef9c003815517f8a792da2f` on `9b408469` (tree `7d001a0aa72bca61212dae11ccac94d5885397de`). It was checked on a fresh GitHub clone at `9b408469`, where the trial patch applies with `git am` and gives that tree.
- Green: **1271 pass, 0 fail** (base 1268; +4 new, −1 retired by Ruling 9), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- Plants: **27/27** caught. Every earlier set still runs as designed: the Cleric-neck's 8/8, ART2b3's 35/35, ART2b2's 69/69 (F10 retired before), ART2b1's 27/27 (B11–B14 and B16–B22 retired here, Ruling 10), ART2a's 34/34 (A10, A25 retired before), ART1e's 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 16/16 (T4–T8 and T20–T22 retired here, Ruling 10), ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.
- Three committed PNGs move (`ground-32.png` cells 472–519 only, `oak-400-32.png`, `oak-417-32.png`); the other 7 are byte-identical (A3a table, Ruling 5). The bake moves on the oak only (`[32, 48]`: 26 lines, manifest hash `57bb178c…`, base `7ae71cfa…`; default `[32]`: all-tiles manifest hash `5a80b053…`, base `686955bc…`).
- Everything else is call-for-call equal to the base's (`gen/equiv-art2-terrain-look.ts`, 668 cases, 0 diffs: grass, flowers, path, pond, bank, stone at 32 and 48, every other recipe at 32 and 48, the pack's rows and the 7 other images, ground cells 0–471).
- Counted: **296** lines (limit 400). `pack-manifest.json` is generated and isn't counted.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After this step, in UX's words: the rock is "a 2D drawn shape, a 1 px dark-hue outline, and the 3-step ramp used as crack or facet marks, not per-pixel 3D lighting", with "no smooth gradient across the body of the rock", "as flat as the cobble and the house wall"; the flower bed's flowers "sit on the same grass as the lawn: the same ramp and the same noise", placed "irregular, not a grid, and denser than the lawn's existing 1 px flowers", in `petal_pink`, marks "1–2 px, like the lawn flowers, not 2×2 blocks", so that "at 1x and at 4x, a bloom tile must not read as a square of different grass"; and the oak is "not a bigger bush": "at both 1x and 4x the canopy should read as one oak crown: an irregular edge, a few leaf masses, and the trunk coming out of it. It is not a stack of the same circle." `node tools/art-bake/pack.ts` rewrites `pack/ground-32.png` (the rock's 47 cells and the bloom cell), the two pack oaks and their manifest rows. The bake moves on the oak only (Ruling 5). Nothing else in the pack or the units moves.

## Where step-art2-terrain-look sits (placement card)
1. No screen: two bake functions, one bake recipe and their output. Lives at: nothing in the app · tap path: none.
2. Changes or replaces:
   - `tools/art-bake/ground.ts`: `rockCell` and `bloomCell`, and three bloom helpers (`bud`, `flower`, `free`) between them;
   - `tools/art-bake/recipes/oak.ts`: the crown (and the trunk's top);
   - 3 committed PNGs (`pack/ground-32.png`, `pack/oak-400-32.png`, `pack/oak-417-32.png`) and the manifest, all written by `pack.ts`;
   - ART2b1's, ART1c2's, ART2a's and ART1b2's tests (their rock, bloom, oak, sheet and bake pins only, and ART2b1's rock-height test, by ruling) and one new test.
3. Seen at once: nothing.
4. Data path:
   - writes `tools/art-bake/pack/ground-32.png`, `pack/oak-400-32.png`, `pack/oak-417-32.png` and `tools/art-bake/pack-manifest.json` (committed);
   - read by Test/play: nothing yet (F3b);
   - demo data: unchanged;
   - pictures: the ground sheet (512 × 1056) and the two oaks (50 × 69, 46 × 64).
5. Usable on landing: no screen.
6. Proof: the shipped test's flat-rock, bloom-bed and oak-crown pixel checks and its pack check; the moved pins against `ref/ref-art2-terrain-look.py`; ART2a's master-copy test on the 10 PNGs.

## Rulings
EA rulings R1–R9 (as given; R7–R9 tighten R2–R4 and are written into them), then the rulings that carry them out.

1. **R1, Scope.** UX r3 §§ 3–5 only. Keep the Wolf, house, pond, grass and path. Cobble: no change and no question. Do not change: BIPED `w`, the tube radii, knight5/skeleton5, `body.ts`, `folk.ts`, `recipes/wolf.ts`, `house.ts`, `bush.ts`, `stamps.ts` BUSH, `stamps-flower.ts`, `grassCell`, the flowers variant, path, pond. Nothing in `src/**`. Format is read only. No new ramp or colour literal. No new generator. No DSK format rev and no new manifest field. This is the ART2 gate look rework, **not ART2b4** and **not a plan row: no plan update**; human body style is not locked by this step.
2. **R2, Rock = `rockCell` in `ground.ts`**, not `recipes/rock.ts`. Delete the south face (`face`/`fL`), the SE grass contact shadow, and the per-pixel 3D lighting (the `n0` emboss and the edge darken). Keep blob47, `wall-block`, the 47 edges, the offsets and `PAINT_SOURCE.rock = stone`. Allowed: a 1 px dark contact, and the 3-step ramp as crack/facet marks. The crack may stay. **R7: the rock is not paving.** The silhouette is the blob mask; keep the 1 px dark contact (stone step 0 on the 4-neighbour outside test). Inside: one flat stone fill with a few irregular crack and facet marks. No regular row or column seams, no slab grid, no paving; no south face, no grass shadow, no gradient, no emboss. It reads as one rock or outcrop, not cobble: a few irregular cracks (the old crack is fine) and at most a couple of irregular facet regions, not a tiling. Stone and cobble pins and ground cells 0–471 are unchanged. Retire ART2b1's test "rock reads as height…" and replace it with flat-look assertions. **ART2b1's OQ2 stays open.**
3. **R3, Bloom = `bloomCell`.** Non-flower pixels are exactly `grassCell`. No darker grass and no soil background. Placement is irregular, not a grid, and denser than the lawn specks. Marks are 1–2 px of `petal_pink`, not 2×2. The bed adds no `fl_*`. **R8: the bloom does not rewrite the lawn.** Every pixel that is not a new flower equals `grassCell` exactly, the lawn's own specks included: the bloom tile equals the grass tile everywhere except the added `petal_pink` marks. No cell lattice, even jittered: irregular placement, clustered is fine, denser than the lawn's 1–12 specks. At 1x it reads as a flower bed on the same grass; at 4x it does not read as a dot grid. The 32 px repeat of one variant is inherent and stays. Assert that the grass pixels of `plainTile("bloom", T, 0, seed)` equal `plainTile("grass", T, 0, seed)`. Keep `floor`, offset 519, one mask, one frame. **ART2b1's OQ1 stays open.**
4. **R4, Tree = `recipes/oak.ts` only**, for the two pack oaks `oak(PACK_TILE, 400)` and `oak(PACK_TILE, 417, 0.92)`. Do not reuse the bush puff method. The crown must read as one oak crown with an irregular edge, a few leaf masses and the trunk coming out of it. **R9: the oak is one crown.** One connected `area()` crown with an irregular (lobed, notched) outline; leaf masses only as edge notches or drawn ramp marks, with no per-mass `sphere()` and no `LEAF`/`TUFT` stamp; the crown is not darker than the bush; no colour literal; the trunk comes up into and out of the crown. Keep `SCALE` 1.08, `k`, the seeds and `sc`. Prefer keeping w/h/anchor/shadow (kept: Ruling 8). No third oak, and the old puff oaks are not kept. `LEAF`/`TUFT` in `stamps.ts` are not changed (`stamps.ts` is untouched). Update ART1c2's oak pins only; the fence stays byte-identical. Shipped tests are verbatim from the kit.
5. **R5, A3a.** `pack.ts` is unchanged, so `script.sha256` stays `d7d05382…`. `ground-32.png`: only cells 472–518 (rock) and 519 (bloom) move; cells 0–471 stay byte-identical. `ART2A_ROWS` `e7408d70…` holds, the stone pins are unchanged, and the layout is unchanged. The two oak PNGs are rewritten. The other 7 PNGs stay byte-identical. The manifest changes only those 3 assets' `rgbaSha256`/`pngSha256`/`bytes`. The bake CLI prints 26 lines, manifest hash `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01` (base `7ae71cfa…`; only the oak's rows move). The default `[32]` bake (all-tiles) manifest hash moves `686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6` → `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161` (only the oak-32 row's sha256). The bake oak sprites are oak-32 `f8149e3dd900773c7d1380e59e61d4f184ff9576f6c6db0218883434ba76e367` and oak-48 `2f5d799fd2053d5ccd7f342390f78dff6e6cc7d5c864a317333696ce2845666c`.

   | File | sha256 (file) | RGBA sha256 | Change |
   |---|---|---|---|
   | `tools/art-bake/pack/ground-32.png` | `1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94` | `47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162` | **rewritten**, cells 472–519 only (base file `ce567257…`, 68498 bytes, RGBA `3636f31b…`) |
   | `tools/art-bake/pack/oak-400-32.png` | `07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140` | `7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4` | **rewritten**, the new crown (base file `232b222a…`, 861 bytes, RGBA `43850bb1…`) |
   | `tools/art-bake/pack/oak-417-32.png` | `fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d` | `48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be` | **rewritten**, the new crown (base file `864da076…`, 782 bytes, RGBA `55cce134…`) |
   | `tools/art-bake/pack/house-red-32.png` | `4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c` | `08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270` | unchanged (byte-identical) |
   | `tools/art-bake/pack/knight-32.png` | `1bf1c2e496c69de7a7de39da031b8201dd13cded20b45a6db522a16cad21eb21` | `93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff` | unchanged (byte-identical) |
   | `tools/art-bake/pack/archer-32.png` | `d4fdf294e7d92830b3617a4d1bd9f01fd46fb5bac9743adb026d8f362af44356` | `503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7` | unchanged (byte-identical) |
   | `tools/art-bake/pack/cleric-32.png` | `3cd679e29fc212827b7c3961a54993a97b792cb0674ddb600203e3a3cf3708b5` | `e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0` | unchanged (byte-identical) |
   | `tools/art-bake/pack/villager-32.png` | `8653b9b592ed9202ce64124264257c4da9aedf34f6ca63e83adc3f500c4ebc9b` | `ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f` | unchanged (byte-identical) |
   | `tools/art-bake/pack/merchant-32.png` | `f312807f0567d90ba9098280b80e2eece35a84e12f9f86ca47714fd6e43fd6e1` | `a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5` | unchanged (byte-identical) |
   | `tools/art-bake/pack/wolf-32.png` | `d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f` | `a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946` | unchanged (byte-identical) |

   Manifest diff (the 3 assets' 3 fields only):
   ```diff
   -   "rgbaSha256": "3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89",
   +   "rgbaSha256": "47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162",
   -   "pngSha256": "ce5672570095de2200552576acb8a8816f14f7c3984bd4ad043f92d21da947ba",
   -   "bytes": 68498
   +   "pngSha256": "1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94",
   +   "bytes": 66398
   -   "rgbaSha256": "43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0",
   +   "rgbaSha256": "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4",
   -   "pngSha256": "232b222a3db18fc4e36860a93e21aa9b69d28bc30d40237035473f293eafbc19",
   -   "bytes": 861
   +   "pngSha256": "07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140",
   +   "bytes": 585
   -   "rgbaSha256": "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93",
   +   "rgbaSha256": "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be",
   -   "pngSha256": "864da076217222007d4634fd6b319c8acb31df309cd1e0d230be3238c40bfb11",
   -   "bytes": 782
   +   "pngSha256": "fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d",
   +   "bytes": 512
   ```
6. **R6.** These stay open and are not reopened here: the Cleric-neck guide's open question 1 (the 1 px neckline), ART2b3's open questions 1–3 and ART2b1's open questions 1–5. Next after this kit: the robe-family stills, then the CEO's eye.
7. **The rock (`rockCell`; Interfaces).** Outside the jittered blob edge (ART2b1's `holes` plus the same tile-periodic `pfbm(…, 8, 62, 2)` jitter) the pixel is exactly `grassCell`: no cast shadow, nothing darker on the grass. Inside:
   - a stone pixel with a 4-neighbour outside (the same edge test one pixel away) is stone step **0**: the 1 px dark contact/outline;
   - the old tile-periodic crack (`|pv(X, Y, 4, 64) − 0.5| < 0.03`), kept where `pv(X, Y, 8, 67) > 0.45`, is step **1**: a few short irregular cracks;
   - where the tile-periodic `pfbm(X, Y, 8, 66, 2) > 0.72` the pixel is step **4**: a few irregular facet regions;
   - everything else is step **3**: one flat fill, no gradient, no per-pixel light, no seam.
   Steps 2 and 5 are not used. Measured on all 47 masks at 32: step 0 = 1999 px, 1 = 1312, 3 = 23538, 4 = 9454 (at 48: 2996, 2645, 54248, 21927); in rock 255 no row has more than 25% and no column more than 16% step 1, and its step-4 regions of 20 px or more number 3 at 32 (195, 48 and 25 px); the lone rock's mean step is 3.23 on its north half and 3.05 on its south half (base 2.45 / 1.88).
8. **The oak (`recipes/oak.ts`; Interfaces).** The canvas, `k`, the seeded `defaultRng(seed)`, the trunk width and the root flares, the crown's centre and radii and the shadow are the base's, so w, h, foot and shadow are unchanged (50 × 69 foot 25,66 and 46 × 64 foot 23,61 at 32). The trunk's top rises from 14 to 22 base px above the foot so it runs up into the crown. The crown is one `area` fill of `leaf` over one shape: the base's ellipse with its edge lobed by `1 + 0.08 cos(5a + seed) + 0.05 cos(9a + seed·2) + 0.05 cos(3a + tilt)`, `tilt` from the oak's first `rs.random()` draw, and a notch where the trunk comes out under it. Its shade is flat 0.6 with drawn marks: 0.36 on a thin noise contour (the leaf-mass lines), 0.47 on the underside band, 0.75 on light patches in the upper crown. No stamp (no `LEAF`, `TUFT` or bush pixel), no `sphere`, no hashed fleck. Measured: one 4-connected leaf region in each oak; leaf shades 0.36, 0.47, 0.6 and 0.75 only, 0.6 the most common (44–57% of the leaf); 3–4 light patches of 6 px or more; 0 stamped pixels (base 631–1647); 2–7 top-edge bumps; 18–72 trunk pixels inside the crown; mean lit-leaf luma 93.6–96.1 (the bush 104.5 at 32, 93.2 at 48).
9. **Tests changed by ruling.** Pins only, plus the one retired test:
   - `tests/tools/art2b1-terrains.test.ts`: `PINS` 32 and 48 (the `rock47`, `bloom`, `rock0` and `bloomSeed1` values; the stone values unchanged), the bloom line of "only paint ramps…" (the bed carries the lawn's own specks, so it now checks that the bed adds only `petal_pink` over the lawn's materials, seeds 0–3), the test "rock reads as height: a darker south face under the top, and a cast shadow on the grass to the south-east" deleted (Ruling 2) and its now-unused `import { at }` line removed. ART2b1's other tests stay.
   - `tests/tools/art1c2-oak-fence.test.ts`: the two oak `PINS` lines and the two pack-oak `deepEqual` lines; the fence's pins stay.
   - `tests/tools/art2-pack.test.ts`: `PIN.sheet` (the ground sheet) and the two oak `OBJECTS` lines.
   - `tests/tools/art1b2-barrel-shadows.test.ts`: the two bake-hash lines (the oak is in `RECIPES`).
   The kit carries all four files; copy them verbatim. The historical kits' expected files are records of their steps and are **not** edited.
10. **Earlier plants retired (the F10 way).** These plants planted on code this step deletes, so their anchors are gone; they are retired in the same class as ART1a's P11, P12, P23, ART2a's A10, A25 and ART2b2's F10. No kit file is edited; the anchor check lists them as expected bads (`bad 25`), and the sweeps run without them:
    - ART2b1 B11–B14, B16, B17 (the rock's cast shadow, face, streaks, emboss and lip) and B18–B22 (the bloom's grid, bed leaves and 2×2 blossoms): `python3 -c "p='handoff/steps/tests/step-art2b1-terrains/plants-art2b1.py'; s=open(p).read(); R=('B11','B12','B13','B14','B16','B17','B18','B19','B20','B21','B22'); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"` (27/27).
    - ART1c2 T4–T8 (the puff crown's leaf spacing, order, flip and rim tufts) and T20–T22 (its `??` reads): `python3 -c "p='handoff/steps/tests/step-art1c2-oak-fence/plants-art1c2.py'; s=open(p).read(); R=('T4','T5','T6','T7','T8','T20','T21','T22'); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"` (16/16).
    ART2b1's B10 (the edge jitter) and B15 (the crack width) and ART1c2's T2, T3, T9, T10 and T11 keep their anchors verbatim. This step's plants R1–R8, L1–L8 and O1–O7 replace the retired ones.
11. **Law 12 and Rule 8.** `grep -rnI '??' tools/art-bake` shows the base's 8 lines. Rule 8 as in ART1b1; the one-line loops in `oak.ts` are innermost `for (...) oneStatement;`.

## Files
| File | Change |
|---|---|
| `tools/art-bake/ground.ts` | Ruling 7 and R3/R8: `rockCell` and `bloomCell`, and the three bloom helpers between them (as in Interfaces; nothing else) |
| `tools/art-bake/recipes/oak.ts` | Ruling 8: the crown and the trunk's top (as in Interfaces) |
| `tests/tools/art2b1-terrains.test.ts` | exactly the lines in Existing tests changed by ruling |
| `tests/tools/art1c2-oak-fence.test.ts` | exactly the lines in Existing tests changed by ruling |
| `tests/tools/art2-pack.test.ts` | exactly the lines in Existing tests changed by ruling |
| `tests/tools/art1b2-barrel-shadows.test.ts` | exactly the lines in Existing tests changed by ruling |
| `tests/tools/art2-terrain-look.test.ts` | new, the shipped test verbatim |
| `tools/art-bake/pack/ground-32.png` | rewritten by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack/oak-400-32.png` | rewritten by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack/oak-417-32.png` | rewritten by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack-manifest.json` | rewritten by `pack.ts` (**generated, not counted**) |

## Size
Counted = `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'`, added + deleted.

| File | Trial counted | Cap |
|---|---|---|
| `tools/art-bake/ground.ts` | 48 | 48 (exact) |
| `tools/art-bake/recipes/oak.ts` | 58 | 58 (exact) |
| `tests/tools/art2b1-terrains.test.ts` | 24 | 24 (exact) |
| `tests/tools/art1c2-oak-fence.test.ts` | 8 | 8 (exact) |
| `tests/tools/art2-pack.test.ts` | 6 | 6 (exact) |
| `tests/tools/art1b2-barrel-shadows.test.ts` | 4 | 4 (exact) |
| `tests/tools/art2-terrain-look.test.ts` | 148 | 148 (exact) |
| 3 PNGs | 0 | 0 |
| **Total** | **296** | **296** (the caps' sum; limit 400) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/ground.ts: rockCell, the bloom helpers bud, flower and free, and bloomCell (same signatures; every other function and line unchanged)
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
```
```ts
// tools/art-bake/recipes/oak.ts (the whole file; the export oak(tile, seed = 1, sc = 1.0): Made is unchanged)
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
No other export changes anywhere. Write the Plant anchors verbatim.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
`tests/tools/art2b1-terrains.test.ts` (Ruling 9); the result has sha256 `2a4492353bf3a1daac765d146eaf7af88a0d54cbd14f9ab295ff96466fff945c` and is in the kit; copy it verbatim:
```diff
-import { at } from "../../tools/art-bake/blocks.ts";
-  32: { stone47: "6fa4228820590154b27a4ac29ef187b50dc0b8f13149379fb6d4f7b44281d3be", rock47: "5e9bc3be319fd7d8391a3eaa8907d784c9b6a59462f91acf93daab42fcac1bf0", bloom: "ffbd491a4362efa98a70b7b81d55b8b9db1db17722e131ec9931d8beb05f41f1", rock0: "5b27de41eeabb771dee475a59e2e8f20c3430bfc80030a81082c90c4c00fe3ef", bloomSeed1: "8267f636d71d81995af4a3952356bb75b1721270bf2b5e89acf894db3b6ee51c", stoneSeed1: "ef8d75225e12a45d9f8b86102ee6b7b30645aa22955dd9b1c3cc49e405b7347d" },
-  48: { stone47: "3c4d8c9e1cbd2a1ca66043fc8facfd56b7c68b7d0b2bdf4a8be16e6e99c98eee", rock47: "d6b007c03697d11ee8ec436a12e4c4555a5f3703de4229ea6033afd6d9393073", bloom: "9d826a46c733c918593049d52fd703eabaca874b88dadfbe38219767fd6a8efa", rock0: "064231353f1019ecbe713d0167831aa8c998a6e839d7cc5bd9d94fe1fff66c0d", bloomSeed1: "b1ff7ddc5cb98793eaf7292d23c89df2821894bad37c8d0877f8f10f8fd5f1cd", stoneSeed1: "b6d16f5b1357ac2b784d39895d31bff8b959bd91c9113eb22f8c28aa55ca7c47" },
+  32: { stone47: "6fa4228820590154b27a4ac29ef187b50dc0b8f13149379fb6d4f7b44281d3be", rock47: "b00270cd1edf10e3be58522c01d38e336be76c27de35205edae2117b0b1ab39b", bloom: "e68487a5ed736ce14f70cd323e3b9ce275a19af51dfeb1f9ad44b55b2c9e8458", rock0: "41204a1bed569aa7aace69adcdb56e7b8f23e05fa035ffa5d1dcd3b9fefc629d", bloomSeed1: "7c273e99916a3f88c2741c23acb209187272079378d17f6d47c75a069dc7928c", stoneSeed1: "ef8d75225e12a45d9f8b86102ee6b7b30645aa22955dd9b1c3cc49e405b7347d" },
+  48: { stone47: "3c4d8c9e1cbd2a1ca66043fc8facfd56b7c68b7d0b2bdf4a8be16e6e99c98eee", rock47: "2946f2a3e87273e95f7a9356a604bb78c1eee8510683ee0f0bd008a54d76cbdc", bloom: "015c729c90e83beaa51d17741889cd781640e268b9c83aac1e576425a68bdf14", rock0: "8198ac8d0030954c808104b6b1b76804fc0d4ae37973964a3fd4855a1d9111fb", bloomSeed1: "5ab1efff2ddc2b592d39ef8fe82fed4b40f6f4b1b599d65124fdba7ee2b67ec4", stoneSeed1: "b6d16f5b1357ac2b784d39895d31bff8b959bd91c9113eb22f8c28aa55ca7c47" },
-    assert.deepEqual(mats([plainTile("bloom", tile), plainTile("bloom", tile, 0, 1)]), ["grass", "petal_pink"]);
+    const bed = mats([0, 1, 2, 3].map((seed) => plainTile("bloom", tile, 0, seed)));
+    assert.deepEqual(bed.filter((m) => m !== "petal_pink" && !lawn.includes(m)), [], "bloom adds petal_pink only, no fl_* of its own");
+    assert.ok(bed.includes("petal_pink") && bed.includes("grass"), "bloom");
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
```
`tests/tools/art1c2-oak-fence.test.ts` (Ruling 9); the result has sha256 `8a3a4b779662f0df0af6609dd4a247a1b34bc6f9b466cdbf2166d395c8877c63`; copy it verbatim:
```diff
-  { name: "oak", tile: 32, w: 50, h: 69, foot: [25, 66], sha: "845fe97419b3899b80084d9ea3f80117136e50d15776b88694de16404b931aa8" },
-  { name: "oak", tile: 48, w: 75, h: 104, foot: [38, 99], sha: "700e66b05e200463df41038f2961404f8e139fe0cf85cb17fd94b198921cea88" },
+  { name: "oak", tile: 32, w: 50, h: 69, foot: [25, 66], sha: "f8149e3dd900773c7d1380e59e61d4f184ff9576f6c6db0218883434ba76e367" },
+  { name: "oak", tile: 48, w: 75, h: 104, foot: [38, 99], sha: "2f5d799fd2053d5ccd7f342390f78dff6e6cc7d5c864a317333696ce2845666c" },
-  assert.deepEqual([sha(oak(32, 400)), sha(oak(32, 417, 0.92))], ["43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0", "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93"]);
-  assert.deepEqual([sha(oak(48, 400)), sha(oak(48, 417, 0.92))], ["183b178452bc5cc556271fc38dc9c6ad2ecf9b1a40676b5b5d3346e4603142c1", "0540ce4a2cc5d892b78aee2fd01cb731839314021f159fc4bca2ba006f31dbee"]);
+  assert.deepEqual([sha(oak(32, 400)), sha(oak(32, 417, 0.92))], ["7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4", "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be"]);
+  assert.deepEqual([sha(oak(48, 400)), sha(oak(48, 417, 0.92))], ["923ebb86b1c6c8fd64b4442089e61de35d4bf1c52da874a2191dc3afc9f94345", "710084a4c4bdac2c5f670ccd8db18965d1ef01f91865a500fc624c8919356371"]);
```
`tests/tools/art2-pack.test.ts` (Ruling 9); the result has sha256 `059e0ec5ba1a90cb88c4e4c8dd3cc0af413f2efd0bf0b958148ca961fb2c4dcf`; copy it verbatim:
```diff
-  sheet: "3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89",
+  sheet: "47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162",
-  { file: "pack/oak-400-32.png", name: "oak-400", recipe: "oak", w: 50, h: 69, sha: "43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0" },
-  { file: "pack/oak-417-32.png", name: "oak-417", recipe: "oak", w: 46, h: 64, sha: "55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93" },
+  { file: "pack/oak-400-32.png", name: "oak-400", recipe: "oak", w: 50, h: 69, sha: "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4" },
+  { file: "pack/oak-417-32.png", name: "oak-417", recipe: "oak", w: 46, h: 64, sha: "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be" },
```
`tests/tools/art1b2-barrel-shadows.test.ts` (Ruling 9); the result has sha256 `ec77d853ac910779384cdf0a6bd409cda7866dbade120d1d8ccbb8fc3f1f0137`; copy it verbatim:
```diff
-    assert.equal(man.hash, "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0");
+    assert.equal(man.hash, "57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01");
-    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "686955bc61414189bfd5e6e5fb76ccc3885fdeda408772e4dfa3b6e782eb5fb6");
+    assert.equal((JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { hash: string }).hash, "5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161");
```

## Tests that prove it is done
Copy `handoff/steps/tests/step-art2-terrain-look/tests/tools/art2-terrain-look.test.ts` to `tests/tools/art2-terrain-look.test.ts` **verbatim** (sha256 `ec0d849ee25d3f4b8909f45cbd607097b59c424908d6e01cd0f99b4faa95fd12`, 148 lines). 4 tests:
- "the rock is one flat outcrop, not paving: …" (all 47 masks at 32 and 48: every non-stone pixel equals the lawn's `plainTile("grass")`; a stone pixel is step 0 exactly when it has an in-tile non-stone 4-neighbour; only steps 0, 1, 3 and 4; step 3 is more than 60% of the non-contact pixels; step 1 under 8% and step 4 under 30% of the stone; in rock 255 no row or column more than 35% step 1 (no seam), and at most 4 step-4 regions of 20 base px² or more (no facet tiling); the lone rock's north and south halves differ by less than 0.4 in mean step)
- "the bloom bed is the lawn plus petal_pink marks: …" (seeds 0–3 at 32 and 48: every pixel equals `plainTile("grass")`'s except added `petal_pink` on lawn-grass pixels; at least T²/12 added pixels; every 4-connected mark is 1 or 2 px; at least 16 of the 64 cells of 4 base px hold two or more marks (no one-per-cell lattice); for every period 3–8 px the marks hit at least half the (x mod p, y mod p) residues (no grid))
- "the oak has one crown, not a pile of puffs: …" (both pack oaks at 32 and 48: the base's canvas and foot; one 4-connected leaf region; no stamped leaf pixel; at most 5 leaf shades with the most common at least 40% of the leaf; 2–8 lighter patches of 6 base px² or more; mean lit-leaf luma at least the bush's minus 15; at least 2 bumps on the crown's top edge; at least 4 trunk pixels with leaf on both sides in their row)
- "the pack: ground cells 0-471 keep their pixels and the oaks keep their size, anchor and shadow" (cells 0–471 sha256 `4692e4e3…`; the two oak rows' w, h, anchor and shadow as on the base)
On the base the first three fail (the rock: its cast shadow on the grass; the bloom: its darker bed grass; the oak: its stamped puffs) and the pack test passes. Floor: **1268 + 4 − 1 = 1271**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art2-terrain-look/plants-art2-terrain-look.py` (sha256 `a57656a8d91a00deee12a31232baf440bb6433e644356cb7c6045434f4127dbe`, 57 lines), run from the repo root on a clean step-art2-terrain-look tree: **27/27 caught**.
- R1–R8 put back the rock's cast shadow, a darker south face, smooth form lighting, a 2 px contact, take the dark contact away, bring back 16 px slabs (staggered rows, wobbled seams), draw a straight 8 px seam grid, or tile the facets as a checkerboard. L1–L8 darken the bed's grass, make 2 × 2 blossoms, put one jittered mark in each 4 base px cell, put marks on a plain 4 px grid, thin them out, turn the lawn's specks into petals, add an `fl_white` of the bed's own, or give every flower a twin (3 px marks). O1–O7 stamp the crown's leaves, build it from six sphere-lit masses, light the one crown as a sphere, darken it below the bush, make it a plain round crown, stop the trunk under it, or grow the canvas. Each code plant is run against `tests/tools/art2-terrain-look.test.ts` **alone**, so its look checks catch it, not the pins.
- M1 and M2 put the base's oak-400 pixel hash and the base's ground file hash back in the manifest, caught by ART2a's master-copy test.
- Q1 and Q2 are law-12 `??` plants (the bloom's left neighbour, the oak's crown turn), caught by ART1c1's `??` fence test.
The script asserts that no anchor is a substring of another.

Every earlier set has to catch all its plants: the Cleric-neck's 8/8, ART2b3's 35/35, ART2b2's 69/69 without F10, ART2b1's 27/27 and ART1c2's 16/16 as in Ruling 10, ART2a's 34/34 without A10 and A25 (`python3 -c "p='handoff/steps/tests/step-art2-pack/plants-art2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"A10 ') and not l.startswith(' (\"A25 ')); exec(compile(s, p, 'exec'))"`), ART1e 40/40, ART1d3 32/32, ART1d2 30/30, ART1d1 31/31, ART1c1 34/34, ART1b1 38/38, ART1b2 18/18 and F2b 25/25.

## Plant anchors (quoted exactly; each appears exactly once in its file, and none is a substring of another)
- `tools/art-bake/ground.ts`: `if (rd >= 0) return grassCell(c, x, y);` · `if (crack) return ["stone", 1];` · `return ["stone", 3];` · `if (out(1, 0) || out(-1, 0)` · `|| out(0, -1)) return ["stone", 0];` · `const crack = Math.abs(pv(X, Y, 4, 64) - 0.5) < 0.03` · `&& pv(X, Y, 8, 67) > 0.45;` · `if (pfbm(X, Y, 8, 66, 2) > 0.72)` · `if (g[0] !== "grass") return g;` · `if (flower(c, x, y)) return` · `=> h(c, x, y, 71) >` · `&& bud(c, x, y, 1);` · `1.3 - 1.4 * pfbm(` · `const g = grassCell(c, x, y);` · `h(c, x, u, 74) < 0.3 && free(c, x, y, 0, 1)) return ["petal_pink", 1];` · `if (flower(c, l, y) && bud(c, l, y, 2) && h(c, l, y, 74) > 0.6 && free(c, x, y, 1, 0))` · `const l = wrap(c, x - 1);`
- `tools/art-bake/recipes/oak.ts`: `return { sprite: canvasSprite(c), k,` · `area(c, crown, "leaf", (x, y) => {` · `return 0.6;` · `if (n > 0.66 && ny < 0.3) return 0.75;` · `const lob = 1 + 0.08 * Math.cos(ang * 5 + seed)` · `rect(c, ox - tw, oy - 22 * sc,` · `const bh = 58 * sc + 6;` · `const tilt = rs.random() * 2 * Math.PI;`
- `tools/art-bake/pack-manifest.json`: `"rgbaSha256": "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4"` · `"pngSha256": "1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94"`
- The earlier sets' anchors, other than the retired ones listed in Ruling 10 and before, stay verbatim.

## Example
`node tools/art-bake/pack.ts` prints:
```
pack/ground-32.png 512x1056 47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162
pack/oak-400-32.png 50x69 7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4
pack/oak-417-32.png 46x64 48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
pack/knight-32.png 108x48 93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff
pack/archer-32.png 108x48 503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7
pack/cleric-32.png 108x48 e25a47b895a00d12d62dbe0d8e3ac4374f61400b012931b2733d2bd058298fa0
pack/villager-32.png 108x48 ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f
pack/merchant-32.png 108x48 a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5
pack/wolf-32.png 108x48 a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946
```
It leaves `git status` clean on a committed tree. Only the ground and the two oak lines differ from the base's. `node tools/art-bake/bake.ts "$(mktemp -d)" 32 48` prints twenty-six lines; only `oak-32` and `oak-48` differ from the base's:
```
crate-32.png 19x27 foot 10,26 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88
crate-48.png 27x40 foot 14,39 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984
barrel-32.png 17x22 foot 9,21 3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2
barrel-48.png 23x31 foot 12,30 9be6b10957cab1559e9c920ec7726fe90e41272bfef56c370dbdc6cde1dcf60c
rock-32.png 29x21 foot 13,17 dbeb8b41fae682badc801abcb03f6e7552b2b66aa93926689f7657b2a9feb215
rock-48.png 43x31 foot 20,25 fa49fcaa67eb7fa7319f1fab4c3a9cbbc58f43cf0cdc5c5f69b5ccdd5f21f216
lantern-32.png 12x32 foot 6,30 bb33ae6028e31e9f0b18b4f6713ec8daf3d24881db37f624a61f740ff0ffa5a9
lantern-48.png 19x49 foot 9,45 643c5c02c77909f90338784457d730b462c414946075f8c367e7de10f27ae7f2
oak-32.png 50x69 foot 25,66 f8149e3dd900773c7d1380e59e61d4f184ff9576f6c6db0218883434ba76e367
oak-48.png 75x104 foot 38,99 2f5d799fd2053d5ccd7f342390f78dff6e6cc7d5c864a317333696ce2845666c
bush-32.png 31x24 foot 16,20 3e7892a74b1b4b3b1ecabf416550d130692c45bdd33935eea8464ba1693facfe
bush-48.png 47x36 foot 23,31 71f4b088dfe50fa6d4a6e9d8b485b9e6ae5ea0fc2102a3918665f37ee5250766
fence-32.png 128x18 foot 2,15 7bf1d595026faab61c923d3dce4c9e22e876c2a45de05efc7bc21b1500f94d41
fence-48.png 192x27 foot 3,23 91f33f3cbcd02db76ecb7576dc5293210b577429e5d4703e57a609150ddd9fcb
house-red-32.png 80x66 foot 40,58 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
house-red-48.png 120x99 foot 60,87 9a3a094bcc0f209eadd603f7885e4f04775b99261ccec21265080b69d564d802
house-slate-32.png 80x66 foot 40,58 7c6270606547211c09ebc1e96bb8e175acebcdb327171847f50c871b35a00572
house-slate-48.png 120x99 foot 60,87 345030dee639320581a6ff14e46919b4273565996aeabf3f74912379136b101b
house-wood-32.png 80x66 foot 40,58 9b6f8c9bba930ac44c7dfa536e84406ee2728f50122b7d8fdc01320a162ddd3f
house-wood-48.png 120x99 foot 60,87 030579657d1ec2ebc258c4248751ba56778208878503d56f1f54ac120b9b3dd0
knight-32.png 38x42 foot 19,41 95668bd6c1a8a8669e195825f678d13792be7f761d3b9486e38cfab6517424d2
knight-48.png 54x62 foot 27,61 f16db1267bfadac1a41c7fe2395e5747951776baa519cc86a8660847323db1f9
boy-32.png 32x46 foot 16,42 2eaa26fa4af5a7e97be7b049a924289933d2532f3dd91055c0ae28e4558855fc
boy-48.png 48x70 foot 24,63 99f4608180f0418f9e9b7dc2e0e9622f5e6fd4ded3d915e6d6d712aa3bf72ce4
farmer-32.png 32x46 foot 16,42 195407769ed073c3b10eefd1ad6e93b11ca29e85a9e2ce9bbc05e73c38733cc4
farmer-48.png 48x70 foot 24,63 ae64592df2147cdf179970a9b31b5a29c63974ffce97b5192c7a5b4ac0e05226
```
and its manifest has `"hash": "57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01"`. The kit's `ref/expected/ground-32.png`, `oak-400-32.png` and `oak-417-32.png` pixels equal the committed pack PNGs', and `oak-32.png` and `oak-48.png` equal the bake's.

## Decisions note: what to name
- Nothing new to name. The rock's contact, crack and facet thresholds, the bloom's flower test and the oak's lobes and mark shades are this guide's (they are the ref's).

## What QA checks
- The Files list and nothing else (`git diff --name-only <base>`, plus `handback/**`). `pack-manifest.json` is excluded from the count.
- `node tools/art-bake/pack.ts` rewrites the 10 PNGs and the manifest byte for byte (`git status` stays clean); the 7 other PNGs are byte-identical to the base, ground cells 0–471 are unchanged, and the manifest diff is the 3 assets' 3 fields (A3a, Ruling 5).
- The four existing test diffs are exactly the lines above. ART1e's, ART2b2's, ART2b3's and the Cleric-neck's tests are unchanged and passing.
- `ground.ts`'s diff touches only `rockCell`, `bloomCell` and the three bloom helpers between them. Nothing in `pack.ts`, `body.ts`, `stamps*.ts`, `bush.ts`, `rock.ts` or `src/**` moves; nothing in `src/**` names the bake.
- The shipped test reads the same as Rulings 2–4, 7 and 8 (QA may plant a cast shadow, a seam grid, a 2 × 2 blossom, a one-per-cell lattice, a darker bed or a stamped or sphere-lit crown and see it fail).
- That nothing reads `ref/` at test time.

## Do not touch
- `tools/art-bake/body.ts`, `pack.ts` (its source; running it is required), `quad.ts`, `bake.ts`, `blocks.ts`, `palette.ts`, `palette.json`, `png.ts`, `rng.ts`, `sprite.ts`, `stamps.ts` (including `LEAF`, `TUFT` and `BUSH`), `stamps-flower.ts`, every other `stamps*.ts`, every other file under `recipes/` (`rock.ts`, `bush.ts`, `house.ts`, `folk.ts`, `wolf.ts`, the fence and the rest), `package.json` and `.gitignore`. In `ground.ts`: `grassCell`, `stoneCell`, the path, pond, bank and flowers code, `holes`, `edgeTile`, `plainTile`, `BLOB47`, `PAINT_SOURCE` and every helper. No DSK format rev; no new manifest field.
- Every earlier test except the lines above. `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, the root package.json or package-lock.json, docs/maker/**, data/, fixtures/, any smoke, any kit folder, painter-proto and ui-shell.
- No dependency. No file under `handoff/`. No committed PNG outside `tools/art-bake/pack/`. No Math.random, Date, performance or getRandomValues in tools/art-bake.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1271** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors.
- [ ] The five test files are byte-identical to their listed sha256, and every plant script above catches every plant (ART2a's, ART2b2's, ART2b1's and ART1c2's as ruled).
- [ ] `node tools/art-bake/pack.ts` prints the 10 lines in Example and leaves the tree clean. `node tools/art-bake/bake.ts "$(mktemp -d)" 32 48` prints the 26 lines and hash in Example. `cd handoff/steps/tests/step-art2-terrain-look/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the files in Files (plus `handback/**`).
- [ ] Each file is within its cap, and the total is at most **400** counted lines, `pack-manifest.json` excluded (trial 296).
- [ ] `grep -rnI '??' tools/art-bake` shows only the 8 allowed lines (law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script; ART2a's, ART2b2's, ART2b1's and ART1c2's as ruled), § Port check (the 10 pack lines, the 7 other PNGs byte-identical, and the 26 bake lines and hash), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- **ART2b4** (the walks, left cells, held items): not started.
- **The robe-family stills** (UX look § 2), then the CEO's eye: the next kit after this one. Not ART2b4.
- Human body style is not locked. The Cleric-neck guide's open question 1 (the 1 px neckline), ART2b3's open questions 1–3 and ART2b1's open questions 1–5 stay open (not reopened here). ART2b1 r1 L64 (the stoneCell/rockCell bake cost); ART1a's P11 and F1's plant script fail on the base, as before. DSK's three F3b points (plan L161). `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI carries: still open.

## Out of scope
- Any screen, project, format, play or maker change. Any unit's look, the house, cobble, path, pond, grass and the bush, a third oak, walks, held items and any art without a ruled recipe.

## Open questions
None in this step. The earlier open questions listed in Not in this step stay open.
