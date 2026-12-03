# step-art2b3-wolf: a quadruped rig in the bake and the Wolf's idle (front, back, side) added to the pack, with a 6-unit 32 px silhouette sheet (maker overhaul plan ART2, part b3)

Step id: step-art2b3-wolf          Revision: r1 (EA kit, 2026-12-03)
Repo: https://github.com/G-TileEngine/tileengine (you push only your own step branch; see Delivery)
Base commit: main at **`051459a2af6162bd580bbed9331f0a773bed8b49`** (tree `2a2837fb5a7cc2dcb3ce1b866ab60344112c4321`). This is ART2b2's merge `3a136964703da9ed964c39a85de018d727345559` (PR #131, tree `d3f31ff3`) plus the docs-only ART2b2 record, README row 51, the QA r1 review and the QA record review.
Branch: step/step-art2b3-wolf-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art2b3-wolf-r1-chatA`. Push that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions. The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art2b3-wolf/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` as of `d1c275c7` (sha256 `a9267d26…c7d206`):
  - **L80**: the ART2 row. ART2b3 is the quadruped rig and the Wolf's idle; art scripts 200–300 per part.
  - **L88**: the order ART2b2 → ART2b3 → idle gate → ART2b4.
  - **L157**: the committed PNGs are the master copy.
  - **L159**: ART2b3 the Wolf's idle (bake-side, as ART2b2).
  - **L162**: the 6 idles and the 32 px silhouette sheet go to the CEO's eye pass before any walk. That gate comes **after** this step, not inside it.
  - **L176**: `pack-manifest.json` is generated and isn't counted.
- ART2b2's guide (`docs/maker/steps/step-art2b2-folk.md`, sha256 `d4eb267e…d526`), ART2b1's, ART2a's and every ART1 guide. All their rulings stand, in particular ART2b2's Rulings 3–5 (garments, draw order, pixels), 8 (the unit row and DSK's OQ4 answer), 13 (`or()`) and 14 (ramp throws).
- UX's ART2b3 ask (via the EA, 2026-12-03): the Wolf has a fur ruff and a bushy tail and must read apart from the 5 humanoids at 32 px in black fill; palette rules as ART2b2 (1 px dark-hue outline, 3-step shading lit top-left, at most 16 colours, existing ramps only, alpha 0 or 255). Idle views front and side at least; the back only if the rig supports it honestly; format facings. The Wolf may mirror.
- DSK's answer to OQ4 (2026-12-03, ART2b2 Ruling 8): `from` and `shadow` stay in `pack-manifest.json` only, never in AssetMeta.
- QA's ART2b2 review (`docs/qa/step-art2b2-r1-review.md`, sha256 `35b4b2f0…5175`) note 2: the slab slit's `s.notch !== 0` is not pinned (Ruling 10).
- The palette, `tools/art-bake/palette.json`: its ramps only (`stone`, `wall`). No new ramp, no colour literal in `recipes/`.
- `docs/maker/data/project-format.md` §6.3 L885–887 (facings) and §7.3 (a missing left mirrors the right unless `noMirror`).
- Format: read only. Nothing in `src/**`; nothing game-specific outside `tools/art-bake/`. painter-proto and ui-shell are read-only references, not edited.
- This step's kit: `handoff/steps/tests/step-art2b3-wolf/` (7 files plus `SHA256SUMS`, sha256 `2077a16f4edb3ab758879a7a46f53785242b24ef8318dd2e6d8752e8729bcd7e`).
Read first: `tools/art-bake/body.ts` and `tools/art-bake/recipes/folk.ts` (ART2b2), then `tools/art-bake/pack.ts`. Then read the kit's `ref/ref-art2b3.py` (which runs ART2b2's `ref-art2b2.py` painter unchanged on the quadruped rig) and the two test files.

Kit: r1, 2026-12-03. Trial commit `44f43bf5d85b93ad3067c518485c707b928b5c6b` on `051459a2` (tree `0420513263989392dcf9138a984ee6a6a3f95482`). It was checked on a fresh GitHub clone at `051459a2`, where the trial patch applies with `git am` and gives that tree.
- Green: **1264 pass, 0 fail** (base 1256), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053).
- Plants: **35/35** caught. Every earlier set is still caught: ART2b2's 70/70, ART2b1's 38/38, ART2a's 34/34 (as ruled in ART2b1), ART1e's 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 24/24, ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18 and F2b's 25/25.
- The bake is unchanged (manifest hash `7ae71cfa…`). The 9 earlier pack PNGs are byte-identical (A3a table, Ruling 9).
- The humanoids are call-for-call equal to the base's (300 cases: joints, mannequin, every view and sheet, builds, ramps, extra shapes, every row dropped, the pack's first 9 rows and images). The only difference is the joint throw's text, which now names the row (Ruling 6).
- Counted: **205** lines (limit 400). `pack-manifest.json` is generated and isn't counted.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After ART2b3, the body + garment recipe in `tools/art-bake/body.ts` runs on a **rig** named by the unit: the 5 humanoids keep skeleton5's mannequin (`BIPED`), and a new quadruped rig (`tools/art-bake/quad.ts`, `QUAD`: joints from fixed bone lengths plus a bare fur body) carries the Wolf (`tools/art-bake/recipes/wolf.ts`): grey `stone` fur, a cream `wall` ruff, a bushy tail with a cream tip, a dark nose, and the ART2b2 eye marks. `node tools/art-bake/pack.ts` appends the Wolf's idle sheet (3 cells: front, back, side) after the Merchant with the same unit row as the humanoids. A 6-unit black-fill silhouette sheet (the ref writes it; the shipped test pins it) shows the Wolf reads apart. The 5 humanoid sheets, the earlier pack PNGs, the bake CLI and `RECIPES` don't change.

## Where step-art2b3-wolf sits (placement card)
1. No screen: a bake script and its output. Lives at: nothing in the app · tap path: none.
2. Changes or replaces:
   - `tools/art-bake/body.ts` (the rig hook and row-naming joint throws);
   - `tools/art-bake/recipes/folk.ts` (each humanoid names `rig: BIPED`);
   - new `tools/art-bake/quad.ts` and `tools/art-bake/recipes/wolf.ts`;
   - `tools/art-bake/pack.ts` (the Wolf appended);
   - 1 new committed PNG and the manifest;
   - ART2b2's test (2 lines, by ruling) and one new test.
3. Seen at once: nothing.
4. Data path:
   - writes `tools/art-bake/pack/wolf-32.png` and `tools/art-bake/pack-manifest.json` (committed);
   - read by Test/play: nothing yet (F3b);
   - demo data: unchanged;
   - pictures: the Wolf's idle sheet (108 × 48).
5. Usable on landing: no screen.
6. Proof: the shipped test's pins against `ref/ref-art2b3.py`; ART2a's master-copy test on the 10 PNGs.

## Rulings
1. **Scope (ART2b's split, ART2b1 Ruling 1; plan L80, L159).** ART2b3 is the quadruped rig and the Wolf's idle (front, back, side) plus the 6-unit silhouette sheet. Bake-side only: `tools/art-bake/` and its tests. Out of scope: walks and left cells (ART2b4), held items, the idle gate (after this step), any change to the 5 humanoids' look.
2. **The rig (`Rig`, `body.ts`).** `Rig = { joints(w), base(u) }`: the unit's joints for its build `w`, and the bare body drawn under its rows. `Unit` gets a required `rig` field (no default, so no `??` equivalent). `BIPED = { joints, base: mannequin }` is ART2b2's skeleton5 mannequin, unchanged. `unitView` reads `u.rig.joints(u.w)` once and passes the joints to `parts()`; the bare body is `u.rig.base(u)`; the eye marks read `head` from the same joints. Everything else in the painter (Rulings 3–5 of ART2b2: shapes, draw order, `face`, shading, line, cast, outline, marks, the ramp throw) is untouched and shared by both rigs. `bone()` is exported for `quad.ts`. Shared `SK`, `SCALE`, `CELL` and `VIEWS` are unchanged.
3. **The quadruped rig (`QUAD`, `quad.ts`).** Model px at 48-px tiles, y up, z the way the unit faces (so the side view faces right, as the humanoids'). Exact numbers are in `ref/ref-art2b3.py` and the Interfaces.
   - `QK`: FORE_UP 6, FORE_LOW 5.6 (upper and lower front leg), HIND_UP 5.6, HIND_MID 4.6, HIND_LOW 3.6 (thigh, shank, hind foot), FORE_W 3, HIND_W 3.4 (half-widths, × `w`).
   - Joints: chest (0, 14.2, 5), head (0, 24, 10.6), snout (0, 18.8, 16.2), tail0 (0, 15.6, −10.6), tail1 (0, 7.6, −15.8); per side (d = −1 for L, +1 for R): `fhip` (d·FORE_W·w, 13, 7 − d), `fknee` = `bone(fhip, 0, −0.4, FORE_UP)`, `fpaw` = `bone(fknee, 0, 0.5, FORE_LOW)`; `hhip` (d·HIND_W·w, 14, −7.5 + d), `hknee` = `bone(hhip, 0, 1.8, HIND_UP)`, `hhock` = `bone(hknee, 0, −2.8, HIND_MID)` (the hock bends back), `hpaw` = `bone(hhock, 0, 0.6, HIND_LOW)`; `ear` (d·2.4, 25.8, 9.6), `eartip` (d·3.2, 29.4, 9.2).
   - Every leg bone keeps its QK length; the paws land at y 1.44 and 1.50 (on the ground row). The far side's front leg stands 1 model px forward and its hind leg 1 back in z (a wider stance), so the side view shows 4 legs; the front and back views use x only, so they stay symmetric.
   - Joint names avoid the `sh`/`elbow`/`hand` prefixes, so no Wolf part takes the arm +2.5 key.
   - The bare body, all on the unit's `skin` ramp (the Wolf's fur): tubes `haunch`, `hshin`, `hfoot`, `fleg`, `fshin` (layer body); `trunk` and `neck` (lines, layer body); `nape` (an ell at the head, layer back) and `ears` (tubes, layer back); `skull` (the same ell, layer hat, `face: "front"`); `muzzle` (a tube head → snout from t0 0.45, layer outer, `face: "front"`).
   - **Why the back view is honest:** the head is drawn twice. Its back (`nape`, `ears`, layer back) sits under the trunk and ruff in every view, so from behind only the ears and the top of the head show over the shoulders. Its face (`skull`, layer hat, front-only) draws over the ruff in the front and side views and is dropped from the back view by ART2b2's `face: "front"` rule. The `muzzle` (outer, front-only) lies inside the skull's front outline, so in the front view the skull hides it (no line tangle on the face) and in the side view it sticks out as the snout. The tail is `face: "back"`: behind everything in the front and side views, on top in the back view. No new draw rule was needed, so `idle-up` (the back cell) is in.
4. **The Wolf (UX ask; `recipes/wolf.ts`).** `{ name: "wolf", from: "new (UX)", w: 1, skin: "stone:4", visor: false, noMirror: false, rig: QUAD }` with 4 rows:
   - `tail`: a tube tail0 → tail1, radius 1.6 → 2.8 (bushy, widest at the tip), `stone:4`, layer back, `face: "back"`;
   - `tailtip`: an ell at tail1 (dy −0.6, 2.6 × 2.4), `wall:4` (cream), layer back, `face: "back"`;
   - `ruff`: an ell at the chest (dy 3, dz 2.4; rx 6.6, ry 6.2, rz 3.8), `wall:4`, layer outer, `cast: true` — wider than the head in the front view, a cream bib in the side view, the mane over the shoulders from behind;
   - `nose`: an ell at the snout (dy −0.4, dz 0.6; 1 × 0.9), `stone:2` (dark), layer held, `face: "front"`.
   - Eyes are ART2b2's marks (±2.2, −3 from the head; side 3.2, −3): head y 24 puts them at y 21, on the skull (row 29), with the nose two rows below (row 31).
   - **`noMirror: false` (chosen):** nothing on the Wolf is one-sided (no strap, no held item; the front and back cells are mirror-symmetric, which the shipped test checks), so project-format §7.3 may mirror `idle-right` for a missing left. ART2b4 can still add left cells.
   - The Wolf's look numbers are on its own rows and in `QK`/`quadJoints`; nothing shared moved.
5. **Palette rules (as ART2b2 Ruling 5).** The Wolf uses 8 colours (limit 16): `stone` steps 2, 3, 4 (fur) and 0 (line, outline, eyes and the 1–2 px nose) and `wall` steps 2, 3, 4 (ruff and tail tip) and 0 (their line and outline). Alpha is only 0 or 255; every edge pixel is a ramp's darkest step (a dark hue, never black); 3 steps lit from the top left. The shipped test checks all four.
6. **Bad data throws and names the row (law 12).** `jointAt` takes the row it reads for: a garment's missing joint throws `art-bake: garment "<name>" has no joint "<joint>"`, and a rig with no `head` throws `art-bake: unit "<name>" has no joint "head"` at the eye marks. (ART2b2's text was `art-bake: no joint "<joint>"`; no earlier test or plant reads it.) ART2b2 Ruling 14's ramp throw is unchanged and covers the Wolf's rows and its `skin` (`stone:9` throws naming `haunch`).
7. **The pack (ART2b2 Ruling 8; DSK OQ4).** `buildPack()` appends the Wolf's row and image after the Merchant (`FOLK.map(...).concat(unitOf(WOLF))`). The row is ART2b2's `UnitRow`, field for field: file `pack/wolf-32.png` (108 × 48), `kind: "sprite"`, `recipe: "body"` (the body + garment recipe; the rig is bake-side and not in the row), `name`, `from: "new (UX)"`, `tile` 36 × 48, `grid` 3 × 1, `anchor` (18, 46) px, clips `idle-down`, `idle-up`, `idle-right` at frames 0, 1, 2 and 150 ms, `noMirror: false`, and the shared unit `shadow` `[["e", 0, -0.3, 7, 2.4]]` (no new number; see Open questions). **`from` and `shadow` stay in `pack-manifest.json` only; F3b must not write them into AssetMeta.** F3b note (ART2b2): `UnitRow` and `SpriteRow` share `kind: "sprite"`; the loader tells them apart by `recipe: "body"` / `clips` vs `k`.
8. **The silhouette sheet (6 units).** The 6 idle sheets stacked in `FOLK` order then the Wolf (108 × 288), every opaque pixel black. The ref writes `silhouettes-32.png`; the shipped test rebuilds it in memory and pins its RGBA sha256. The Wolf's mask differs from each humanoid's by at least 200 px in every view (trial minimum 350). The back/side pair-check plant and the no-copied-rows plant are **not** in this step (they wait, as ruled).
9. **A3a (committed PNGs and manifest lines).** No committed PNG moves; one is added. The manifest keeps its first 9 assets byte for byte; its `script.sha256` line moves (it is the hash of `pack.ts`) and the Wolf's asset is appended. The bake hash stays `7ae71cfa…`.

   | File | sha256 (file) | RGBA sha256 | Change | Pixel diff vs base |
   |---|---|---|---|---|
   | `tools/art-bake/pack/ground-32.png` | `ce5672570095de2200552576acb8a8816f14f7c3984bd4ad043f92d21da947ba` | `3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89` | unchanged | 0 px |
   | `tools/art-bake/pack/oak-400-32.png` | `232b222a3db18fc4e36860a93e21aa9b69d28bc30d40237035473f293eafbc19` | `43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0` | unchanged | 0 px |
   | `tools/art-bake/pack/oak-417-32.png` | `864da076217222007d4634fd6b319c8acb31df309cd1e0d230be3238c40bfb11` | `55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93` | unchanged | 0 px |
   | `tools/art-bake/pack/house-red-32.png` | `4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c` | `08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270` | unchanged | 0 px |
   | `tools/art-bake/pack/knight-32.png` | `1bf1c2e496c69de7a7de39da031b8201dd13cded20b45a6db522a16cad21eb21` | `93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff` | unchanged | 0 px |
   | `tools/art-bake/pack/archer-32.png` | `d4fdf294e7d92830b3617a4d1bd9f01fd46fb5bac9743adb026d8f362af44356` | `503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7` | unchanged | 0 px |
   | `tools/art-bake/pack/cleric-32.png` | `b4538797826a9b5e95eeb1ac4960b0a580445d5f522541a043de9a108a5bbe5e` | `3dafab77e6a4d4af2e9590d65535326c4f079802475b725c65caad52c35d4e89` | unchanged | 0 px |
   | `tools/art-bake/pack/villager-32.png` | `8653b9b592ed9202ce64124264257c4da9aedf34f6ca63e83adc3f500c4ebc9b` | `ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f` | unchanged | 0 px |
   | `tools/art-bake/pack/merchant-32.png` | `f312807f0567d90ba9098280b80e2eece35a84e12f9f86ca47714fd6e43fd6e1` | `a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5` | unchanged | 0 px |
   | `tools/art-bake/pack/wolf-32.png` | `d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f` | `a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946` | **new** (617 bytes) | not in the base |
   | `tools/art-bake/pack-manifest.json` | `45d501e6a8a3b38b1d9b9bc3dbb7d4310be61dd516e18217ec5cb9deec5b0d4a` | — | `script.sha256` → `1ba32dc520d114fe967bf1a5259a38532253b114e2a9829da2607248dcae21fb` (was `3fc54d0d…6ff7`), Wolf asset appended (+64 lines) | — |

   Re-pinned: `tests/tools/art2b3-wolf.test.ts` pins the Wolf (`a36b5b5d…`) and the 6-unit silhouettes; ART2b2's 5 pins are unchanged.
10. **Carries.**
    - **Done here:** QA ART2b2 r1 note 2. `slabHit`'s `s.notch !== 0` is now pinned: the shipped test checks that a `notch` of 0 on a slab with a front `gap` (the Merchant's coat) gives the coat's own pixels, and that `notch: 1` does not. Code unchanged; plant B6 removes `s.notch !== 0`.
    - **Carried on:** ART2b1 r1 L64 (stoneCell/rockCell bake cost, Node only); on the base, ART1a's plant P11 and F1's plant script fail the same way (not from this step).
11. **ART2b2's test changes by ruling.** The pack has 10 images, so `tests/tools/art2b2-folk.test.ts` changes on exactly 2 lines (Existing tests changed by ruling). `tests/tools/art2-pack.test.ts` is unchanged (it already reads only the first 4 rows and assets).
12. **The bake is unchanged.** No change to `bake.ts`, `RECIPES` or their manifest. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the same 26 lines and hash `7ae71cfa…`.
13. **Law 12.** `grep -rnI '??' tools/art-bake` shows the same 8 lines as the base. ART2b2 Ruling 13 stands (`or()` only for the type-optional Shape fields). The `tube` helper in `quad.ts` uses a default parameter for `t0`, as `folk.ts`'s helper does; `rig` is a required field, never defaulted.

## Files
| File | Change |
|---|---|
| `tools/art-bake/body.ts` | Rulings 2, 6: `Rig`, `Unit.rig`, exported `bone`, `BIPED`, `parts()` takes the joints, row-naming `jointAt` |
| `tools/art-bake/recipes/folk.ts` | Ruling 2: `rig: BIPED` on the 5 units and its import (nothing else) |
| `tools/art-bake/quad.ts` | new: Ruling 3 |
| `tools/art-bake/recipes/wolf.ts` | new: Ruling 4 (no colour literal, no `palette.json` in its text) |
| `tools/art-bake/pack.ts` | Ruling 7: the import and the append |
| `tests/tools/art2b2-folk.test.ts` | exactly the 2 lines in Existing tests changed by ruling |
| `tests/tools/art2b3-wolf.test.ts` | new, the shipped test verbatim |
| `tools/art-bake/pack/wolf-32.png` | new, written by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack-manifest.json` | rewritten by `pack.ts` (**generated, not counted**) |

## Size
Counted = `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'`, added + deleted.

| File | Trial counted | Cap |
|---|---|---|
| `tools/art-bake/body.ts` | 27 | 30 |
| `tools/art-bake/recipes/folk.ts` | 12 | 12 (exact) |
| `tools/art-bake/quad.ts` | 37 | 45 |
| `tools/art-bake/recipes/wolf.ts` | 10 | 14 |
| `tools/art-bake/pack.ts` | 3 | 4 |
| `tests/tools/art2b2-folk.test.ts` | 4 | 4 (exact) |
| `tests/tools/art2b3-wolf.test.ts` | 112 | 112 (exact) |
| 1 PNG | 0 | 0 |
| **Total** | **205** | **221** (the caps' sum; limit 400) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap.

## Interfaces to match (quoted exactly)
```ts
// tools/art-bake/body.ts (ART2b2's exports stay as they are, except these)
export type Unit = { readonly name: string; readonly from: string; readonly w: number; readonly skin: string; readonly visor: boolean; readonly noMirror: boolean; readonly rig: Rig; readonly rows: readonly Garment[] };
export type Rig = { readonly joints: (w: number) => Readonly<Record<string, V3>>; readonly base: (u: Unit) => Garment[] };
export const bone: (a: V3, dx: number, dz: number, len: number) => V3;   // [a.x + dx, a.y − √(len² − dx² − dz²), a.z + dz]
export const BIPED: Rig;                                                  // { joints, base: mannequin }
export function unitView(u: Unit, view: View): Sprite;   // joints from u.rig.joints(u.w), body from u.rig.base(u); throws art-bake: garment "<name>" has no joint "<joint>" / unit "<name>" has no joint "head" (Ruling 6)
// tools/art-bake/quad.ts
export const QK = { FORE_UP: 6, FORE_LOW: 5.6, HIND_UP: 5.6, HIND_MID: 4.6, HIND_LOW: 3.6, FORE_W: 3, HIND_W: 3.4 } as const;
export function quadJoints(w: number): Readonly<Record<string, V3>>;   // chest, head, snout, tail0, tail1, fhipL/R, fkneeL/R, fpawL/R, hhipL/R, hkneeL/R, hhockL/R, hpawL/R, earL/R, eartipL/R
export function quadBody(u: Unit): Garment[];
export const QUAD: Rig;                                                 // { joints: quadJoints, base: quadBody }
// tools/art-bake/recipes/wolf.ts
export const WOLF: Unit;
// tools/art-bake/recipes/folk.ts: each of KNIGHT, ARCHER, CLERIC, VILLAGER, MERCHANT gains rig: BIPED; FOLK is unchanged.
// tools/art-bake/pack.ts: no export changes; buildPack() appends the Wolf after FOLK.
```
The bodies are yours inside the caps, as long as the pins and plants hold. Write the Plant anchors verbatim.

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
`tests/tools/art2b2-folk.test.ts` (Ruling 11) changes on 2 lines. The result has sha256 `8f10d21e7d3892dc0040288979ca0f143b5b99ab04fc46b0d2fdad9076b1d2df` and is also in the kit as `tests/tools/art2b2-folk.test.ts`; copy it verbatim:
```diff
-  const units = all.slice(4) as UnitRow[];
+  const units = all.slice(4, 9) as UnitRow[];
-  assert.deepEqual([images.length, FOLK.map((u) => u.from)], [9, ["knight5 (ART1d3)", "new (UX)", "new (UX)", "boy (ART1d3)", "farmer (ART1d3)"]]);
+  assert.deepEqual([images.length, FOLK.map((u) => u.from)], [10, ["knight5 (ART1d3)", "new (UX)", "new (UX)", "boy (ART1d3)", "farmer (ART1d3)"]]);
```

## Tests that prove it is done
Copy `handoff/steps/tests/step-art2b3-wolf/tests/tools/art2b3-wolf.test.ts` to `tests/tools/art2b3-wolf.test.ts` **verbatim** (sha256 `7754d5e1e0a7685ba65e4baea0b276b61291f5c26da03911d49e1eebc9dbd433`, 112 lines). Also copy the kit's `tests/tools/art2b2-folk.test.ts` over ART2b2's. 8 tests:
- "the Wolf's idle sheet matches the ref: front, back and side cells of 36 x 48 with the foot at (18, 46), on its own quadruped rig"
- "the quadruped rig: every leg bone keeps its length, the paws stand on the ground, the sides mirror in x, the far legs stand 1 back or forward"
- "palette rules for the Wolf: at most 16 colours, all from stone and wall, alpha only 0 or 255, every edge pixel a ramp's darkest step"
- "UX's Wolf reads in its cells: a ruff wider than the head, a bushy tail behind the hind legs, mirrorable fronts, a side longer than tall"
- "the 6 silhouettes read apart: the black-fill sheet matches the ref and the Wolf differs from each humanoid by at least 200 px in every view"
- "the pack appends the Wolf after the 5 humanoids with the same unit row: one file, 3 cells, the foot anchor, the format facings, mirrorable"
- "bad Wolf data throws and names the row: an unknown joint, a rig with no head, a bad ramp"
- "a slab notch of 0 is no notch, even on a slab with a front gap (QA ART2b2 carry)"
Floor: **1256 + 8 = 1264**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art2b3-wolf/plants-art2b3.py` (sha256 `c7b1efc7076a93209685894389850568a98b82a55cce3094496e0d9eb0b1ea50`, 64 lines), run from the repo root on a clean ART2b3 tree: **35/35 caught**.
- R1–R15 hit the quadruped rig (bone lengths, widths, the leg stagger, the hock, the head, ears and tail joints, the two-part head's layers and faces, the fur ramp, the trunk, the rig's body).
- W1–W10 hit the Wolf's rows (ruff size and colour and its cast, the bushy tail, its face and tip, `noMirror`, the nose, `from`, the fur ramp).
- B1–B6 hit `body.ts` (the rig's joints and body, the three row names in the throws, and the ART2b2 notch-0 carry).
- K1 drops the Wolf from the pack; M1 hits the manifest.
- Q1–Q2 are law-12 `??` plants, caught by ART1c1's `??` fence test.

Code plants run with ART2a's master-copy test skipped (`--test-skip-pattern "master copy"`), so the shipped tests have to catch each one themselves; TESTS are `art2b3-wolf`, `art2b2-folk` and `art2-pack`. The script asserts that no anchor is a substring of another.

Every earlier set still has to catch all its plants: ART2b2's script 70/70 (its anchors in `body.ts`, `folk.ts` and `pack.ts` are kept verbatim; `rig: BIPED` goes after `noMirror`, and the append keeps ``for (const unit of FOLK.map(``), ART2b1's 38/38, ART2a's 34/34 without its retired A10 and A25 (`python3 -c "p='handoff/steps/tests/step-art2-pack/plants-art2.py'; s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not l.startswith(' (\"A10 ') and not l.startswith(' (\"A25 ')); exec(compile(s, p, 'exec'))"`), ART1e 40/40, ART1d3 32/32, ART1d2 30/30, ART1d1 31/31, ART1c2 24/24, ART1c1 34/34, ART1b1 38/38, ART1b2 18/18 and F2b 25/25.

## Plant anchors (quoted exactly; each appears exactly once in its file, and none is a substring of another)
- `tools/art-bake/body.ts`: ``const j = u.rig.joints(u.w);`` · ``[...u.rig.base(u), ...u.rows]`` · ``${row} has no joint "${name}"`` · ``const row = `garment "${g.name}"`;`` · `` "head", `unit "${u.name}"` `` · `` && s.notch !== 0 &&``
- `tools/art-bake/quad.ts`: ``FORE_UP: 6,`` · ``HIND_W: 3.4 }`` · ``13, 7 - d]`` · ``14, -7.5 + d]`` · ``bone(hknee, 0, -2.8, QK.HIND_MID)`` · ``bone(fknee, 0, 0.5, QK.FORE_LOW)`` · ``head: [0, 24, 10.6]`` · ``[d * 3.2, 29.4, 9.2]`` · ``tail1: [0, 7.6, -15.8]`` · ``name: "skull", layer: "hat", ramp: f, face: "front",`` · ``tube("muzzle", "outer"`` · ``name: "nape", layer: "back"`` · ``const f = u.skin;`` · ``r: 4.4 * w }`` · ``base: quadBody }`` · ``const w = u.w;``
- `tools/art-bake/recipes/wolf.ts`: ``rx: 6.6, ry: 6.2,`` · ``name: "ruff", layer: "outer", ramp: "wall:4"`` · ``cast: true, shape: { k: "ell", at: "chest"`` · ``ra: 1.6, rb: 2.8 }`` · ``name: "tail", layer: "back", ramp: "stone:4", face: "back",`` · ``name: "tailtip", layer: "back", ramp: "wall:4"`` · ``visor: false, noMirror: false, rig: QUAD`` · ``ramp: "stone:2", face: "front",`` · ``from: "new (UX)", w: 1`` · ``skin: "stone:4"`` · ``rx: 2.6, ry: 2.4 }``
- `tools/art-bake/pack.ts`: ``.concat(unitOf(WOLF))``
- `tools/art-bake/pack-manifest.json`: ``"file": "pack/wolf-32.png"``
- ART2b2's 70, ART2b1's 38, ART2a's anchors other than A10 and A25, and ART1e's 40 stay verbatim.

## Example
`node tools/art-bake/pack.ts` prints:
```
pack/ground-32.png 512x1056 3636f31bbf044ff10295cf854818ed988dc498c8d87f82a0d2a5d507f3ba9b89
pack/oak-400-32.png 50x69 43850bb1e76b65b7f2e645f3bb401a310b68e8710151db3fc056a53406fd55b0
pack/oak-417-32.png 46x64 55cce1345673e4da53be1233c2ee59e4abedd2badbdeb7cd30c39a4365cabf93
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
pack/knight-32.png 108x48 93eb7bb28189705e92d6adcba9c4258bfd710e1e26173dee6bee40b18e24b7ff
pack/archer-32.png 108x48 503db9995bb46f1bd6b9a4c09f603877f0adb35475eea3f2d6d9c0af3aa398a7
pack/cleric-32.png 108x48 3dafab77e6a4d4af2e9590d65535326c4f079802475b725c65caad52c35d4e89
pack/villager-32.png 108x48 ea81bc2491739d6f1f26c63eb734a295c03e61e4d4fed56d0c7bba1a0667798f
pack/merchant-32.png 108x48 a92331b74fb3bf7812bf491234df839c8f34fe3c4f4460d569d77d3fbdaa89c5
pack/wolf-32.png 108x48 a36b5b5d6863264d67aef867ca744dd0a7eea91ef456d2aa3be9fabeb1472946
```
It leaves `git status` clean on a committed tree. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the same twenty-six lines as on the base and keeps `"hash": "7ae71cfaa462f454856039d37edcac85fb90685f8bfe8ee464e183d1f424d6e0"`. The kit's `ref/expected/wolf-32.png` pixels equal the committed `tools/art-bake/pack/wolf-32.png`'s, and `ref/expected/silhouettes-32.png` is the 6-unit silhouette sheet.

## Decisions note: what to name
- Any module-private helper you add (inside the caps). The rig's and the Wolf's numbers are this guide's (law 12: they are the ref's).

## What QA checks
- The Files list and nothing else (`git diff --name-only <base>`, plus `handback/**`). `pack-manifest.json` is excluded from the count.
- `node tools/art-bake/pack.ts` rewrites the 10 PNGs and the manifest byte for byte (`git status` stays clean); the 9 earlier PNGs are byte-identical to the base (A3a, Ruling 9).
- The ART2b2 test diff is exactly the 2 lines above. ART2a's, ART2b1's and ART1e's tests are unchanged and passing.
- Nothing in `src/**` names `tools/art-bake`, `body.ts`, `quad.ts`, `folk.ts` or `wolf.ts` (bake-side only).
- Rule 8 and law 12 in every new line, with `at()` for array index reads. `recipes/wolf.ts` has no colour literal and no `palette.json` (ART1a's test). Ruling 6's throws name the row.
- `from` and `shadow` are in the manifest only; `noMirror` is false for the Wolf.
- That nothing reads `ref/` at test time.

## Do not touch
- All earlier ART code except `body.ts` (Rulings 2, 6), `recipes/folk.ts` (the 5 `rig: BIPED` and its import) and `pack.ts` (Ruling 7): `bake.ts`, `blocks.ts`, `ground.ts`, `palette.ts`, `palette.json`, `png.ts`, `rng.ts`, `sprite.ts`, `stamps*.ts`, every other file under `recipes/`, `package.json` and `.gitignore`. Also `SK`, `SCALE`, `CELL`, `VIEWS`, the mannequin and every humanoid row; ART2a's, ART2b1's and ART2b2's rows in `pack.ts`; every earlier test except `art2b2-folk.test.ts`'s 2 lines.
- `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, the root package.json or package-lock.json, docs/maker/**, data/, fixtures/, any smoke, any kit folder, painter-proto and ui-shell.
- No dependency. No file under `handoff/`. No committed PNG outside `tools/art-bake/pack/`. No Math.random, Date, performance or getRandomValues in tools/art-bake.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1264** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors.
- [ ] Both test files are byte-identical to their listed sha256, and every plant script above catches every plant.
- [ ] `node tools/art-bake/pack.ts` prints the 10 lines in Example and leaves the tree clean. `node tools/art-bake/bake.ts /tmp/b 32 48` prints the base's lines and hash. `cd handoff/steps/tests/step-art2b3-wolf/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the files in Files (plus `handback/**`).
- [ ] Each file is within its cap, and the total is at most **400** counted lines, `pack-manifest.json` excluded (trial 205).
- [ ] `grep -rnI '??' tools/art-bake` shows only the 8 allowed lines (law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script; ART2a's as ruled), § Port check (the 10 pack lines, and the bake lines and hash, unchanged), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- **The idle gate** (after this step): the 6 idles and the silhouette sheet to the CEO's eye pass via CoS, before any walk. **ART2b4**: the walks (4 directions × 4 frames × 150 ms), left cells for the `noMirror` units, held items.
- The back/side pair-check plant and the no-copied-rows plant (wait, as ruled).
- QA ART2b1 r1 L64: the stoneCell/rockCell bake cost. ART1a's P11 and F1's plant script fail on the base, as before.
- DSK's three F3b points (plan L161). F3b must not write `from` or `shadow` into AssetMeta.
- `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI carries: **still open**, as in ART2b2.

## Out of scope
- Any screen, project, format, play or maker change. Walks, held items, team-colour swaps, other quadrupeds and any art without a ruled recipe.

## Open questions
1. (UX, at the gate) The Wolf's shadow is the humanoids' `["e", 0, -0.3, 7, 2.4]`. A longer one for a four-legged unit would be a new look number on the Wolf's row (bake-side, manifest only). Keep the shared one?
2. (UX / CEO eye pass) The Wolf's front and back cells are about 12 × 26 px of the 36 × 48 cell (the side is 31 × 26): grey `stone` fur with a cream `wall` ruff and tail tip. Size and colours are for the eye pass; the EA's box sheets are a preview only.
3. (DSK, no change asked) The Wolf's row says `recipe: "body"` like the humanoids, and the rig is bake-side only (not in the manifest). Say if F3b wants a rig or species field later; it would be a format rev via CN request.
