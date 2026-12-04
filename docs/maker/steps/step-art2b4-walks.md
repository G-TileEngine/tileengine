# step-art2b4-walks: the six units' walks, 4 directions × 4 frames × 150 ms, on the current mannequin and the robe-family stills as they are: legs only under the still robe, the Wolf's trot, and an authored left (plan L80 and L159, ART2b4; bake-side only; not casting, not F3a)

Step id: step-art2b4-walks          Revision: r1 (EA kit, 2026-12-04)
Repo: https://github.com/G-TileEngine/tileengine (you push only your own step branch; see Delivery)
Base commit: main at **`ca3dc8d7fd8eaa71a2500773d36f04f931affc1f`** (tree `ee4fe8083b5db2a57aa697bf7287a4f787dc4dbd`). This is the robe-family merge `85c6d2905b75985c22b0125c51d4051e0a2147b0` (PR #135, tree `24fb35627cd88ff5851ecf065a41f21bbfb71add`) plus the docs-only robe-family QA r1 review, rebuild record and README row 55; `git diff 85c6d290 ca3dc8d7fd8eaa71a2500773d36f04f931affc1f -- src tests tools` is empty. Once Chief Of Staff has pushed this guide and the kit folder to main (docs and handoff only), branch from that kit-push commit; it is code-equal to `ca3dc8d7`.
Branch: step/step-art2b4-walks-r1-chatA, from the kit-push base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes (CEO 2026-11-17 ~01:33 London, via Chief Of Staff). Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through a one-shot credential helper (CN-028 § Token; keep the single quotes): `git -c credential.helper= -c credential.helper='!f() { echo username=GTileEngineHelpers; echo "password=${GH_BUILDER_TOKEN}"; }; f' push https://github.com/G-TileEngine/tileengine.git HEAD:refs/heads/step/step-art2b4-walks-r1-chatA`. Push that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions. The hand-back message quotes the branch, the full tip sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-art2b4-walks/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `a9267d26504e8ded740c1b3b51b038a68024cb23956886cbd29df5e9a1c7d206`; read only, cited by sha): row L80's ART2b4 ("walks (4 directions × 4 frames × 150 ms; may split by unit)") and L159's "ART2b4 the walks". Nothing else in the plan; this step adds and edits **no plan row**.
- The CEO's 05:11 London note (4 Dec, via Chief Of Staff), cleaned: the human models have a long way to go but are enough to test orb and tome casting and the walk animation; proceed; after step RE, a week of fine-tuning the human models. That note is **not** a human body-style lock and **not** an ART2 look pass, and orb or tome casting is **not** this step. F3b still waits.
- The robe-family guide (`docs/maker/steps/step-art2-robe-family.md`, sha256 `a08ea539b004fa03b8a1594171062161fa68a14ea1fc64fff40c6fbad2c407a1`), the Cleric-neck guide, the terrain-look guide, ART2b3's, ART2b2's, ART2b1's, ART2a's and every ART1 guide. All their rulings stand except where a ruling below replaces one by name: ART2b2's unit-row ruling (Ruling 8: one PNG per unit, its grid and its clips) is widened by Ruling 6; the robe-family's A3a (Ruling 9) by Ruling 8; its retired plants (Ruling 11) by Ruling 10.
- The palette, `tools/art-bake/palette.json`: existing ramps only. No new ramp, no colour literal.
- Format: read only. Nothing in `src/**`; nothing game-specific outside `tools/art-bake/`. The clip names follow project-format §6.3 (`<action>-<facing>`, facings `down`, `left`, `right`, `up`).
- This step's kit: `handoff/steps/tests/step-art2b4-walks/` (13 files plus `SHA256SUMS`, sha256 `8b6ec3446bfc411a54e98bbc91e106e1a895dfa6c1d9eaa216e33b05f6ef4477`).
Read first: `tools/art-bake/body.ts` (read only: `bone`, `joints`, `unitView`'s draw order, the side view's `L` key and its eye and visor marks), `tools/art-bake/pack.ts` (`unitOf`), `tools/art-bake/quad.ts` (`QK`, `quadJoints`), then this guide's Interfaces (the whole of `walk.ts`), the kit's `ref/ref-art2b4-walks.py` (it runs the robe-family's, ART2b2's and ART2b3's ref painters unchanged and only poses joints) and the four test files.

Kit: r1, 2026-12-04. Trial commit `73716476b40734a3ab472b15fe7ddfcb9f3919ca` on `ca3dc8d7` (tree `ec884016c58dc80d0778aab2a7e99b411df2347f`). The trial commit is local only (made with `git am` on a fresh clone); it is not on GitHub. It was checked on a fresh GitHub clone at `ca3dc8d7`, where the trial patch applies with `git am` and gives that tree.
- Green: **1287 pass, 0 fail** (base 1280; +7 new), lint 0, check:law OK. `tsc -p tools/tsconfig.json` shows only the 3 base errors: `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L192 twice (TS7053). Root `tsc --noEmit -p tsconfig.json`: 0 errors.
- Plants: **30/30** caught. Every earlier set is still caught: ART2 robe-family's 33/33 (without M1, M2), ART2 Cleric-neck's 6/6 (without M1, M2), terrain-look's 27/27, ART2b3's 35/35, ART2b2's 64/64 (without F10, F14, F19, F20, C14, P3), ART2b1's 27/27 (without B11–B14, B16–B22), ART2a's 34/34 (without A10, A25), ART1e's 40/40, ART1d3's 32/32, ART1d2's 30/30, ART1d1's 31/31, ART1c2's 16/16 (without T4–T8, T20–T22), ART1c1's 34/34, ART1b1's 38/38, ART1b2's 18/18, F2b's 25/25. ART2b2's retired C14, applied alone, still fails `art2b3-wolf.test.ts` (CAUGHT).
- Six committed PNGs move (the six units); the house, the ground and both oaks are byte-identical; each unit's idle cells 0–2 are pixel-identical to its base PNG (the Wolf's too). The bake is unchanged (`[32]` 13 lines, manifest hash `5a80b053…`; `[32, 48]` 26 lines, `57bb178c…`).
- `body.ts`, `recipes/folk.ts`, `recipes/wolf.ts` and `quad.ts` are blob-identical to the base (`4977e22c…`, `43a75a39…`, `629406df…`, `edb651e3…`). The rest joints, the mannequin, each unit's fields and rows, the unitView cells and `unitSheet` of all six, the Wolf's rig, the bake, and every pack row and image but the six units' are call-for-call equal to the base's (`gen/equiv-art2b4-walks.ts`, 81 cases, 0 diffs).
- Counted: **282** lines (limit 400), all six units in one step (no split). `pack-manifest.json` is generated and isn't counted.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
After this step each of the six units (Knight, Archer, Cleric, Villager, Merchant, Wolf) has a walk in four facings: `walk-down`, `walk-up`, `walk-right` and `walk-left`, 4 frames each at 150 ms, plus an `idle-left`. Each unit's pack PNG becomes 4 columns × 5 rows of 36 × 48 cells (144 × 240): row 0 is the idle (front, back, side, and the rest pose seen from the left), rows 1–4 are the walk frames. The walks hang on the **current mannequin and the robe-family stills as they are**: the humanoids move their legs only, under the still robe, so at 1x only the feet step below the hem; the Wolf trots on its own rig. The left is **authored** (the posed joints turned about y and drawn as a side view, lit on its own), not an engine flip of the right cell. `body.ts`, `folk.ts`, `wolf.ts` and `quad.ts` are not edited: a new `tools/art-bake/walk.ts` wraps each unit's `rig.joints`, and `pack.ts` composes the sheet. These are **walks only**: no casting, no held items, no cloth lag, no arm swing.

## Where step-art2b4-walks sits (placement card)
1. No screen: a bake module and its output. Lives at: nothing in the app · tap path: none.
2. Changes or replaces:
   - new `tools/art-bake/walk.ts` (the leg poses, the Wolf's trot, the authored left, the sheet);
   - `tools/art-bake/pack.ts`: `unitOf` composes the 4 × 5 sheet and writes the new clips, plus `WALK_MS`;
   - 6 committed PNGs (`pack/{knight,archer,cleric,villager,merchant,wolf}-32.png`) and the manifest, both written by `pack.ts`;
   - ART2b2's, ART2b3's and the robe-family's tests (by ruling) and one new test.
3. Seen at once: nothing.
4. Data path:
   - writes `tools/art-bake/pack/*-32.png` (the six units) and `tools/art-bake/pack-manifest.json` (committed);
   - read by Test/play: nothing yet (F3b still waits);
   - demo data: unchanged;
   - pictures: the six walk sheets (144 × 240 each).
5. Usable on landing: no screen.
6. Proof: the shipped test's joint and pixel checks at 1x (legs only, ground, strides, no leg showing from the hem, the authored left, the pack rows) and its pins against `ref/ref-art2b4-walks.py`; ART2a's master-copy test on the 10 PNGs.

## Rulings
1. **Scope (plan L80, L159: ART2b4).** The walks: 4 directions × 4 frames × 150 ms, for all six units at once (the plan's "may split by unit" is not needed: the trial is 282 counted lines). The CEO's 05:11 note is the go to test the walk animation; it is **not** a human body-style lock, **not** an ART2 look pass, and it does not start casting. Not here: orb or tome casting, walks-as-casting, the CEO's 21:23 note on books and orbs as ability sources (not folded in), held items, the 1-frame cloth lag, arm swing, any bob of the head, book or orb, another human-model look kit, F3a, F3b, F5, and **no plan row**. Sheets of the walks are previews, not a pass.
2. **Zero edits to the rigs and recipes.** `tools/art-bake/body.ts` stays blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `recipes/folk.ts` `43a75a39a47b94a077e270e52a7286d65d12e975`, `recipes/wolf.ts` `629406dfecc935064a1c0d1125e7b9fcfb56aff7` and `quad.ts` `edb651e3321f2b969f99c9e684d08560392f0175`. So `BIPED`, each unit's `w` (and `joints(w)`'s `HIP_W`/`SH_W` scaling), the tube radii (the mannequin's 2.9w/2.3, 2.3/1.7, 1.7/1.5; folk's boots 2/1.8; the quad's), the knight5/skeleton5 `from` strings, `SK`, `SCALE`, `CELL`, `VIEWS`, `mannequin()`, `QK` and the rest output of `joints()` and `quadJoints()` are the base's. A pose is a new joint map: `walk.ts` wraps the unit's `rig.joints` (`pose`) and draws with the exported `unitView` and `colourise`; it uses `body.ts`'s exported `bone` and `SK`. `unitSheet(u)` stays 108 × 48 and pixel-identical for all six; it is no longer what `pack.ts` writes, but every test that pins it still does.
3. **Humanoids: legs only, under the still robe.** A frame changes only `hipL/R`, `kneeL/R`, `ankleL/R` and `toeL/R`; `head`, `shL/R`, `elbowL/R` and `handL/R` are the rest's, so no arm, sleeve, orb, book, hat or hood moves (the test checks every walk cell above row 41 against its idle cell, pixel for pixel). For each side (`d` −1 for L, +1 for R):
   - the hip drops `DROP` 0.6 (hidden under the robe and the torso). The IK needs it: from the rest hip (y 16.5) a planted ankle 4.4 ahead is out of reach (√(13.3² + 4.4²) ≈ 14.01 > 2·√(6.9² − 0.01) ≈ 13.80); with the drop every frame is in reach. It never shows as a bob: rows 0–40 of every walk cell equal the idle's (the test checks it);
   - two-bone IK on `SK.THIGH` and `SK.SHIN` (each with the rest's 0.1 x step per bone, so its y-z length is √(6.9² − 0.01)) puts the ankle at `(z, SK.ANKLE_Y + lift)`, the knee bending forward (+z);
   - the knee and ankle are `bone(hip, d·0.1, …, SK.THIGH)` and `bone(knee, d·0.1, z − knee.z, SK.SHIN)`, so every bone keeps its length; the toe is `bone(ankle, 0, 2.6, √(2² + 2.6²))`: 2 below and 2.6 ahead of the ankle, as at rest;
   - forward in character space is **+z**. Frames (R z, R lift, L z, L lift): f0 (`STRIDE`, 0, −`STRIDE`, `HEEL`) right contact, the right foot ahead and planted, the trailing left heel starting its lift; f1 (`PASS`, 0, −`PASS`, `LIFT`) the right still forward and planted, the left still back and lifted; f2 (−`STRIDE`, `HEEL`, `STRIDE`, 0) left contact; f3 (−`PASS`, `LIFT`, `PASS`, 0) the left still forward and planted, the right still back and lifted. `STRIDE` 4.4, `PASS` 2.2, `LIFT` 1.8, `HEEL` 1.1. A planted foot has its ankle at y 3.2 (`SK.ANKLE_Y`) and its toe at y 1.2: it stays on the ground; a lifted foot keeps the rest foot shape (toe 2 below and 2.6 ahead of the ankle). No foot is parked at z 0.
   - **The far leg is set back.** The left leg's z is `FAR` 1.0 further back in every frame (`at(s, 2) - FAR`). The two boots are one colour and the side view draws `L` behind `R`, so without it the side's f0 and f2 (and f1 and f3) are pixel-identical; z never shows in the front and back views. This is a 1-unit gait asymmetry, not a look change.
   - **No frozen frame.** In every facing of every unit (the Wolf too) each walk cell differs from that facing's idle cell and the four walk frames differ from each other (the test checks it). `HEEL` is what makes the front and back contact frames differ from the stand: the lift shows there only as y. It is tuned to the Villager, whose front boot shows a distinct partial-lift row only for `HEEL` from about 1.09 to 1.13 (at 1.05 the Villager's contact frames equal the stand; at 1.15 they equal the passing frames).
   - **No leg pokes out of the hem.** With these numbers no thigh or shin pixel shows in any cell of any humanoid (the test redraws the mannequin's thigh and shin rows in a marker ramp and finds none). If a thigh or shin showed, the fix would be a smaller stride, never a change to the robe, the mannequin or the radii.
   - What shows at 1x (only the boots change, rows 41–46): down and up, f0 the trailing left boot rises a row under the hem, f1 it is lifted out of sight, f2 and f3 the same for the right; right and left, f0 the right toe ahead past the hem and the raised left heel peeking behind the robe's back edge (rows 41–43 on the Knight, Villager and Merchant), f1 the right boot planted half a stride ahead and the left lifted under the robe, f2 the left toe ahead and the right heel raised behind, f3 the left boot planted ahead and the right lifted. The pin is rows 0–40 (not 0–42) because on the side and left contact f0 of the Knight, Villager and Merchant the raised trailing boot (`HEEL` plus `FAR`) shows at the hem in rows 41–43: a boot, not a thigh or shin (the poke check is 0). A lower `HEEL` that kept those cells clean down to row 43 would freeze the Villager's front contact frames, so `HEEL` stays 1.1. The pin never goes above row 41.
4. **The Wolf trots on the same wrapper.** `frameOf` picks the quad cycle when `u.rig === QUAD`. Each leg's segments turn about x by the swing (`chain`, through `bone` with the `QK` lengths, so no bone changes length); a lifted leg's lower segments turn a further `FLEX` back. The front-left goes with the hind-right (pair A), the front-right with the hind-left (pair B). Frames (A swing, A flex, B swing, B flex): f0 (`SWING`, 0, −`SWING`, 0), f1 (0, 0, 0, `FLEX`), f2 (−`SWING`, 0, `SWING`, 0), f3 (0, `FLEX`, 0, 0); `SWING` 0.2 rad, `FLEX` 0.8 rad. The trunk, neck, head, ears, tail, ruff and nose do not move. The lowest opaque row stays 46 in every cell.
5. **Facings and the authored left.** `walk-down` is the front view, `walk-up` the back, `walk-right` the side. `walk-left` (and `idle-left`, cell 3) is `leftView`: the posed joints turned about y, (x, y, z) → (−x, y, −z), every row turned the same way (a `line`'s ends; a `slab`'s `oz`, an `ell`'s `dx` and `dz`, and a hole's side offset negated), drawn as `unitView(…, "side")`. Two consequences of `body.ts` as it is, handled in `walk.ts`:
   - `unitView` always puts the side view's eye or visor marks toward +z, which on the turned unit is the back of the head. `leftView` takes those pixels' unmarked step from the same view drawn with `visor` flipped (its marks sit on other rows) and marks, instead, the mirror columns (35 − x) of the right view's marks.
   - `unitView` layers the side view by name (the `L` limbs behind). The turn keeps the names, so the left draws the same `R` limbs on top as the right does: the left is the right's mirror in shape, not a 180° turn of the limb order. Under the robes this never shows; on the Wolf the near and far legs are mirrored.
   The left's opaque mask is exactly the right's mirrored, in every unit and frame; its light is its own (screen-space, from the upper left), so it is not a pixel flip of the right cell (the test checks both). No unit's `noMirror` changes. These left cells carry out ART2b2's ruling that left cells come with ART2b4; they **do not answer** whether the Cleric should be `noMirror`. Because the left is a rotation (a 180° turn about y keeps handedness), each prop stays on its side of the body: the Cleric's orb (anchored at `shR`, +x, behind) stays on the character's right shoulder in `idle-left` and `walk-left`, the Merchant's book (the `tome` rows at +x) likewise on the right, the Archer's quiver on the back only, and the hats and hood do not move (rows 0–40 of every walk cell equal the idle's).
6. **The unit row (widens ART2b2 Ruling 8).** Each unit's PNG is 4 columns × 5 rows of `CELL` (36 × 48), the foot still at (18, 46): cells 0, 1, 2 are the base's idle front, back and side, **byte-identical** to `unitSheet`'s; cell 3 is the rest pose seen from the left; cells 4–7, 8–11, 12–15 and 16–19 are walk frames 0–3 for down, up, right and left. The row's `grid` is `{ columns: 4, rows: 5 }`; its clips, in order: `idle-down` [0], `idle-up` [1], `idle-right` [2] (their indices unchanged), `idle-left` [3], each at `IDLE_MS` 150, then `walk-down` [4, 5, 6, 7], `walk-up` [8–11], `walk-right` [12–15], `walk-left` [16–19], each frame at the new `WALK_MS` 150 (next to `IDLE_MS`, which stays). The file, anchor, shadow, recipe, `from` and `noMirror` are the base's; the row's fields keep their order.
7. **Files.** One new file, `tools/art-bake/walk.ts` (Interfaces, verbatim), and `pack.ts`'s `unitOf` and imports and `WALK_MS` (the Interfaces diff, verbatim). The same `unitOf` serves FOLK and the Wolf, so all six units get their walks in this step; the counted size is 282, under 400, so the plan's split by unit is not used (the Wolf would have been the seam).
8. **A3a (widens the robe-family's Ruling 9).** `node tools/art-bake/pack.ts` rewrites the six unit PNGs (each now 144 × 240) and the manifest; the house, the ground and both oak PNGs are byte-identical to the base; each unit's idle cells 0–2 are pixel-identical to its base PNG. The manifest's `script.sha256` becomes the new `pack.ts`'s file sha256. The manifest is generated and not counted; PNGs count 0. The bake is unchanged and both hashes are named: `node tools/art-bake/bake.ts <dir>` (`[32]`) prints 13 lines, manifest hash `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161`; `node tools/art-bake/bake.ts <dir> 32 48` (`[32, 48]`) prints 26 lines, `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01`, on the base and the trial. The units are pack, not bake.
9. **Live tests changed by ruling.** The unit rows moved, so the earlier tests change on exactly the lines in "Existing tests changed by ruling" and nothing else: `tests/tools/art2b2-folk.test.ts` and `tests/tools/art2b3-wolf.test.ts` where they pin the pack row's w, h, RGBA hash, grid and clips (the hash now `sha(walkSheet(u).rgba)`, with its import, and each test's title to match), and `tests/tools/art2-robe-family.test.ts`'s kept-PNG list (the Wolf's PNG moves now; its idle cells are checked by the new test) and that test's title. Their `unitSheet()` pins (`PINS`, `PIN`, the silhouettes) are unchanged and still pass. `tests/tools/art2-cleric-neck.test.ts` is unchanged.
10. **Plants retired by moved hashes and lines (widens the robe-family's Ruling 11).** In the same class as ART1a's P11, P12, P23, ART2a's A10, A25, ART2b2's F10, F14, F19, F20, ART2b1's B11–B14, B16–B22, ART1c2's T4–T8, T20–T22 and the Cleric-neck's M1, M2 (the plant scripts are kit files and are not edited; the sweeps run without them): the **robe-family's M1 and M2** (the manifest's Knight and Merchant `rgbaSha256` of the 108 × 48 idle sheets; those rows now hash the 144 × 240 walk sheets), and **ART2b2's P3** (``grid: { columns: VIEWS.length, rows: 1 }`` in `pack.ts`; that line is now the 4 × 5 grid, planted by this step's W3). ART2b2's **C14** stays retired from ART2b2's own sweep only, as before, and applied alone must still fail `art2b3-wolf.test.ts` (its in-test `gap: 2.6` carry stays). Every other earlier plant stays live and caught. **This step's own W13** (``export const LIFT = 1.8;`` → ``export const LIFT = 6;``, "a lift that shows the knee") is retired before hand-off and is not in `plants-art2b4-walks.py`: the robes hide the knee at any lift, so with `LIFT` 6 there is still no thigh or shin pixel and the same first-diff rows as at 1.8, and the plant cannot fire. The ids W1–W12 and W14–W28 keep their numbers; `LIFT` is not raised to make a knee show.
11. **Law 12, `or()`, Rule 8 and determinism.** `grep -rnI '??' tools/art-bake` shows exactly the base's 8 lines (none in `walk.ts`). ART2b2 Ruling 13 stands (`or()` only for the type-optional Shape fields `gap`, `oz`, `t0`, `t1`, `dz`, `rz`; `walk.ts` uses none: it checks `undefined` and spreads). Rule 8 as in the robe-family guide (ART1a Ruling 11). No `Math.random`, `Date`, `performance` or `getRandomValues`; the sheet is a pure function of the units (the test draws it twice). The numbers in `walk.ts` are this guide's (they are the ref's).
12. **Open questions stay open.** This step adds none and closes none: the Cleric-neck's 1, ART2b3's 1–3, ART2b1's 1–5 and the Cleric's `noMirror` question (ART2b2's open questions; EA keeps it open here) stay open. The human body style is not locked.

## Must NOT
- No edit to `body.ts`, `recipes/folk.ts`, `recipes/wolf.ts`, `quad.ts` or any other file outside Files. No hook in `body.ts`; if a walk or the left cannot be drawn through `walk.ts`'s wrapper, stop and report.
- No change to `BIPED`, any unit's `w`, `from`, `skin`, `visor`, `noMirror`, `rig` or `rows`, the tube radii, `SK`, `SCALE`, `CELL`, `VIEWS`, `mannequin()`, `QK` or the rest joints.
- No frozen or repeated walk frame: no foot parked at z 0 under the robe, no walk cell equal to its idle.
- No move of `head`, `sh*`, `elbow*` or `hand*`; no arm swing, cloth lag, held item, orb, book, hat or head bob; no casting; no robe or hem change to hide a poke (shorten the stride instead).
- No engine flip for the left: no `noMirror` change and no mirrored copy of the right cell.
- No new `??` in `tools/art-bake`; no `or()` outside the six Shape fields; no `Math.random`, `Date`, `performance` or `getRandomValues`.
- Nothing in `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, data/, fixtures/, `docs/maker/**` (the plan included), the root package.json or package-lock.json, any smoke, any kit folder, painter-proto or ui-shell. No format rev, no per-facing field, no map.tile or tile-size change, no dependency, no committed PNG outside `tools/art-bake/pack/`.
- No line wrapping, splitting or joining to fit a cap; no dummy rows or helpers.

## Files
| File | Change |
|---|---|
| `tools/art-bake/walk.ts` | new: exactly the file in Interfaces |
| `tools/art-bake/pack.ts` | exactly the diff in Interfaces |
| `tests/tools/art2b4-walks.test.ts` | new, the shipped test verbatim |
| `tests/tools/art2b2-folk.test.ts` | exactly the lines in Existing tests changed by ruling |
| `tests/tools/art2b3-wolf.test.ts` | exactly the lines in Existing tests changed by ruling |
| `tests/tools/art2-robe-family.test.ts` | exactly the lines in Existing tests changed by ruling |
| `tools/art-bake/pack/{knight,archer,cleric,villager,merchant,wolf}-32.png` | rewritten by `pack.ts` (binary, count 0) |
| `tools/art-bake/pack-manifest.json` | rewritten by `pack.ts` (**generated, not counted**) |

## Size
Counted = `git diff --numstat <base> -- . ':!handback/**' ':!package-lock.json' ':!tools/art-bake/pack-manifest.json'`, added + deleted.

| File | Trial counted | Cap |
|---|---|---|
| `tools/art-bake/walk.ts` | 103 | 103 (exact) |
| `tools/art-bake/pack.ts` | 12 | 12 (exact) |
| `tests/tools/art2b4-walks.test.ts` | 146 | 146 (exact) |
| `tests/tools/art2b2-folk.test.ts` | 9 | 9 (exact) |
| `tests/tools/art2b3-wolf.test.ts` | 9 | 9 (exact) |
| `tests/tools/art2-robe-family.test.ts` | 3 | 3 (exact) |
| 6 PNGs | 0 | 0 |
| **Total** | **282** | **282** (the caps' sum; limit 400) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap.

## Interfaces to match (quoted exactly)
`tools/art-bake/walk.ts` (new, 103 lines):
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
`tools/art-bake/pack.ts` (these lines only; the rest of the file is the base's):
```diff
-import { CELL, unitSheet, VIEWS } from "./body.ts";
+import { CELL } from "./body.ts";
+import { FACINGS, FRAMES, walkSheet } from "./walk.ts";
+export const WALK_MS = 150;
-  const sheet = unitSheet(u);
+  const sheet = walkSheet(u);
-  const clips = (["down", "up", "right"] as const).map((facing, i) => ({ name: `idle-${facing}`, frames: [i], ms: [IDLE_MS] }));
+  const idle = FACINGS.map((facing, i) => ({ name: `idle-${facing}`, frames: [i], ms: [IDLE_MS] }));
+  const walk = FACINGS.map((facing, i) => ({ name: `walk-${facing}`, frames: Array.from({ length: FRAMES }, (_v, f) => FACINGS.length * (i + 1) + f), ms: Array.from({ length: FRAMES }, () => WALK_MS) }));
+  const clips = [...idle, ...walk];
-    file, kind: "sprite", recipe: "body", name: u.name, from: u.from, w: sheet.w, h: sheet.h, rgbaSha256: sha(sheet.rgba), tile: { w: CELL.w, h: CELL.h }, grid: { columns: VIEWS.length, rows: 1 },
+    file, kind: "sprite", recipe: "body", name: u.name, from: u.from, w: sheet.w, h: sheet.h, rgbaSha256: sha(sheet.rgba), tile: { w: CELL.w, h: CELL.h }, grid: { columns: FACINGS.length, rows: FRAMES + 1 },
```

## Smoke lines
None for the builder: no maker, play-stage or export file changes. HANDBACK § Smoke says "Not run: no UI or export file changed".

## Existing tests changed by ruling (and only these)
`tests/tools/art2b2-folk.test.ts` (Ruling 9) changes on these lines; the result has sha256 `ffd412ac3f8e5c98c4f5e005a455f2bcf7d09bccca88afefe7ffc1f87cef0f90` and is in the kit as `tests/tools/art2b2-folk.test.ts`; copy it verbatim:
```diff
+import { walkSheet } from "../../tools/art-bake/walk.ts";
-test("the pack appends the 5 idle sheets after the house: one file each, 3 cells, the foot anchor, 1-frame idle clips per view, noMirror", () => {
+test("the pack appends the 5 walk sheets after the house: one file each, 4 x 5 cells, the foot anchor, idle and walk clips per facing, noMirror", () => {
-  assert.deepEqual(units.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256, r.noMirror, r.from]), FOLK.map((u) => [`pack/${u.name}-32.png`, u.name, "body", 108, 48, PINS[u.name], u.noMirror, u.from]));
+  assert.deepEqual(units.map((r) => [r.file, r.name, r.recipe, r.w, r.h, r.rgbaSha256, r.noMirror, r.from]), FOLK.map((u) => [`pack/${u.name}-32.png`, u.name, "body", 144, 240, sha(walkSheet(u).rgba), u.noMirror, u.from]));
-    assert.deepEqual([r.kind, r.tile, r.grid, r.anchor, r.shadow], ["sprite", { w: 36, h: 48 }, { columns: 3, rows: 1 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
-    assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }]);
+    assert.deepEqual([r.kind, r.tile, r.grid, r.anchor, r.shadow], ["sprite", { w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
+    assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }, { name: "idle-left", frames: [3], ms: [150] }, { name: "walk-down", frames: [4, 5, 6, 7], ms: [150, 150, 150, 150] }, { name: "walk-up", frames: [8, 9, 10, 11], ms: [150, 150, 150, 150] }, { name: "walk-right", frames: [12, 13, 14, 15], ms: [150, 150, 150, 150] }, { name: "walk-left", frames: [16, 17, 18, 19], ms: [150, 150, 150, 150] }]);
```
`tests/tools/art2b3-wolf.test.ts` (Ruling 9) changes on these lines; the result has sha256 `1745292d74b80e2db8dd97473a7e0a68b0890889ad3f2137def531a893d0a8b0` and is in the kit as `tests/tools/art2b3-wolf.test.ts`; copy it verbatim:
```diff
+import { walkSheet } from "../../tools/art-bake/walk.ts";
-test("the pack appends the Wolf after the 5 humanoids with the same unit row: one file, 3 cells, the foot anchor, the format facings, mirrorable", () => {
+test("the pack appends the Wolf after the 5 humanoids with the same unit row: one file, 4 x 5 cells, the foot anchor, the format facings, mirrorable", () => {
-  assert.deepEqual([r.file, r.kind, r.recipe, r.name, r.from, r.w, r.h, r.rgbaSha256, r.noMirror], ["pack/wolf-32.png", "sprite", "body", "wolf", "new (UX)", 108, 48, PIN, false]);
-  assert.deepEqual([r.tile, r.grid, r.anchor, r.shadow], [{ w: 36, h: 48 }, { columns: 3, rows: 1 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
-  assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }]);
+  assert.deepEqual([r.file, r.kind, r.recipe, r.name, r.from, r.w, r.h, r.rgbaSha256, r.noMirror], ["pack/wolf-32.png", "sprite", "body", "wolf", "new (UX)", 144, 240, sha(walkSheet(WOLF).rgba), false]);
+  assert.deepEqual([r.tile, r.grid, r.anchor, r.shadow], [{ w: 36, h: 48 }, { columns: 4, rows: 5 }, { x: 18, y: 46, units: "px" }, [["e", 0, -0.3, 7, 2.4]]]);
+  assert.deepEqual(r.clips, [{ name: "idle-down", frames: [0], ms: [150] }, { name: "idle-up", frames: [1], ms: [150] }, { name: "idle-right", frames: [2], ms: [150] }, { name: "idle-left", frames: [3], ms: [150] }, { name: "walk-down", frames: [4, 5, 6, 7], ms: [150, 150, 150, 150] }, { name: "walk-up", frames: [8, 9, 10, 11], ms: [150, 150, 150, 150] }, { name: "walk-right", frames: [12, 13, 14, 15], ms: [150, 150, 150, 150] }, { name: "walk-left", frames: [16, 17, 18, 19], ms: [150, 150, 150, 150] }]);
```
`tests/tools/art2-robe-family.test.ts` (Ruling 9) changes on these lines; the result has sha256 `ea9236eeaade73d7759ed0c6c3d70bce3702521c82c9fb41fdd51b89bf083d5e` and is in the kit as `tests/tools/art2-robe-family.test.ts`; copy it verbatim:
```diff
-  "wolf-32.png": "d31101b595bb65841f258e620b416d138a5743d46c75db125c33d859262cf33f",
-test("the Wolf, the house, the ground and the two oaks keep the base's pack PNGs byte for byte", () => {
+test("the house, the ground and the two oaks keep the base's pack PNGs byte for byte", () => {
```

## Tests that prove it is done
Copy `handoff/steps/tests/step-art2b4-walks/tests/tools/art2b4-walks.test.ts` to `tests/tools/art2b4-walks.test.ts` **verbatim** (sha256 `a0aaa998d3528a320861db456aba1d1efba93493543589b75438922c3a693f1e`, 146 lines). It reads the 1x cells from `walkSheet(u)`, `unitSheet(u)` and `view(…)`, measures at 1x, and does not read `ref/` at test time. 7 tests:
- "each unit's walk sheet matches the ref: 4 columns x 5 rows of 36 x 48, its idle cells 0-2 the unchanged unitSheet"
- "a humanoid frame moves the legs only: bone lengths kept, the standing foot on the ground (ankle y 3.2, toe y 1.2), the trailing heel and the swing foot lifted, forward +z, alternating"
- "the Wolf trots: the front-left with the hind-right, every QK bone length kept, the body, head and tail still"
- "under the still robe: above row 41 each humanoid walk cell is its idle cell (no arm, orb, book or hat moves), no thigh or shin shows, and every unit's 4 walk frames per facing differ from each other and from the stand"
- "the left is authored, not flipped: cell 3 and walk-left are the side cells' mirror in shape with their own light, and the turn undoes itself"
- "the pack: each unit row is a 4 x 5 sheet, idle clips per facing (idle-left on cell 3), 4-frame walk clips at WALK_MS, noMirror unchanged"
- "bad walk data throws and names the joint: a humanoid without a hip, a Wolf without a paw"

Sheet pins (RGBA sha256 of each 144 × 240 walk sheet, from the ref): knight `43bf11f2c4f65437a293b7d532af858527cfedbf0747fed17d59012f608edf7b`, archer `34244e88ac5be26bc3eb3d2c34e1caba91e26b4bd8681d1109bd04b7370b2938`, cleric `b34c85d00123ac470505373e2434caf8ca9d420cc6833f3691e65bb643bea8a2`, villager `0809471278e7cd47029991ba0a48466196bd2d7f241723124207e83a751a84a2`, merchant `dece1e145597ce3d48184749d38f8a5d8ae08f64d6bae7c0448ade39b9efb399`, wolf `b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396`. Each test also pins the unit's idle sheet to the base's `unitSheet` pin. On the base the new test file fails (there is no `walk.ts`). Floor: **1280 + 7 = 1287**.

## How a planted bug is caught (for QA)
`handoff/steps/tests/step-art2b4-walks/plants-art2b4-walks.py` (sha256 `08fe9da0b4b39bc923f1220c7a1f857f45b151e109e198d12aa90efd396ae934`, 60 lines), run from the repo root on a clean step-art2b4-walks tree: **30/30 caught**.
- W1–W4 break the pack row (walk clips at 100 ms, one cell late, the sheet a row short, no `idle-left`); W5–W7 break the sheet (3 frames, left and right swapped, the idle row mid-stride); W8 swings an arm and W9 bobs the head (Ruling 3); W10–W12 and W14 break the legs (the standing foot sunk, the knee bent backward, a shin a bone too long, no stride); W13 is retired (below); W15–W20 break the authored left (drawn unturned, the eyes on the back of the head, ellipse depth, line rows, slab offsets or the hood's face hole not turned); W21–W24 break the Wolf (a pace instead of a trot, paws that never lift, stretched legs, the humanoid cycle); W25 writes a 108-wide row; W26–W28 bring back a frozen or repeated frame (the trailing heel flat at contact, the far leg not set back, the swing foot parked at z 0). Each is caught by the shipped tests with ART2a's master-copy test skipped (`--test-skip-pattern "master copy"`), so not only by the pack.
- M1 and M2 hit the manifest's Wolf pixel hash and the Knight's file bytes, caught by ART2a's master-copy test.
- Q1 is a law-12 `??` plant, caught by ART1c1's `??` fence test.

TESTS are `art2b4-walks`, `art2b2-folk`, `art2b3-wolf`, `art2-robe-family`, `art2-cleric-neck` and `art2-pack`. The script asserts that no anchor is a substring of another.

Every earlier set has to catch all its live plants. Run each retired-filtered set like this (the ids are Ruling 10's and the earlier kits'):
`python3 -c "p='handoff/steps/tests/step-art2b2-folk/plants-art2b2.py'; R=('F10','F14','F19','F20','C14','P3'); s=open(p).read(); s='\n'.join(l for l in s.split('\n') if not any(l.startswith(' (\"' + r + ' ') for r in R)); exec(compile(s, p, 'exec'))"`
and the same with `step-art2-robe-family/plants-art2-robe-family.py` and `R=('M1','M2')`, `step-art2-cleric-neck/plants-art2-cleric-neck.py` and `R=('M1','M2')`, `step-art2-pack/plants-art2.py` and `R=('A10','A25')`, `step-art2b1-terrains/plants-art2b1.py` and `R=('B11','B12','B13','B14','B16','B17','B18','B19','B20','B21','B22')`, `step-art1c2-oak-fence/plants-art1c2.py` and `R=('T4','T5','T6','T7','T8','T20','T21','T22')`. The rest run as they are. Then apply ART2b2's C14 alone (``const gap = view === "front" ? or(s.gap, 0) : 0;`` → ``const gap = or(s.gap, 0);`` in `body.ts`), run `node --test tests/tools/art2b3-wolf.test.ts`, see it fail, and restore `body.ts`.

## Plant anchors (quoted exactly; each appears exactly once in its file, and none is a substring of another; ⏎ is a newline)
- `tools/art-bake/walk.ts`: ``export const FRAMES = 4;`` · ``["down", "up", "right", "left"];`` · ``...FACINGS.map((facing) => view(u, facing))`` · ``return { ...j, ...leg(j, "R"`` · ``...leg(j, "L", at(s, 2) - FAR, at(s, 3)) };`` · ``SK.ANKLE_Y + lift - at(hip, 1)`` · ``(a * dz - h * dy) / reach`` · ``z - at(knee, 2), SK.SHIN)`` · ``export const STRIDE = 4.4;`` · ``const a = unitView(t, "side");`` · ``at(right, mirror(i)) && at(a.mat, i) !== null ? 0 :`` · ``dx: -s.dx, ...(s.dz === undefined ? {} : { dz: -s.dz })`` · ``return { ...s, a: turn(s.a), b: turn(s.b) };`` · ``{ ...s, oz: -s.oz }`` · ``-at(g.hole, 3)]`` · ``...hind("R", at(p, 0), at(p, 1))`` · ``export const FLEX = 0.8;`` · ``* Math.sin(th), len);`` · ``(u.rig === QUAD ? quadFrame : bipedFrame)`` · ``export const HEEL = 1.1;`` · ``export const FAR = 1.0;`` · ``[PASS, 0, -PASS, LIFT], [-STRIDE, HEEL, STRIDE, 0], [-PASS, LIFT, PASS, 0]]`` · ``const v = j[name];``
- `tools/art-bake/pack.ts`: ``export const WALK_MS = 150;`` · ``FACINGS.length * (i + 1) + f)`` · ``rows: FRAMES + 1 }`` · ``const idle = FACINGS.map(`` · ``const sheet = walkSheet(u);``
- `tools/art-bake/pack-manifest.json`: ``"rgbaSha256": "b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396"`` · ``"pngSha256": "341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1"``
- Every earlier set's live anchors stay verbatim (ART2b2's P1, P2, P4–P9 and Q3 in `pack.ts` among them, and its C14 in `body.ts`).

## Example
`node tools/art-bake/pack.ts` prints:
```
pack/ground-32.png 512x1056 47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162
pack/oak-400-32.png 50x69 7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4
pack/oak-417-32.png 46x64 48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be
pack/house-red-32.png 80x66 08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270
pack/knight-32.png 144x240 43bf11f2c4f65437a293b7d532af858527cfedbf0747fed17d59012f608edf7b
pack/archer-32.png 144x240 34244e88ac5be26bc3eb3d2c34e1caba91e26b4bd8681d1109bd04b7370b2938
pack/cleric-32.png 144x240 b34c85d00123ac470505373e2434caf8ca9d420cc6833f3691e65bb643bea8a2
pack/villager-32.png 144x240 0809471278e7cd47029991ba0a48466196bd2d7f241723124207e83a751a84a2
pack/merchant-32.png 144x240 dece1e145597ce3d48184749d38f8a5d8ae08f64d6bae7c0448ade39b9efb399
pack/wolf-32.png 144x240 b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396
```
It leaves `git status` clean on a committed tree. Only the six units' lines differ from the base's. The kit's `ref/expected/<unit>-32.png` pixels equal the committed `tools/art-bake/pack/<unit>-32.png`'s.

## Decisions note: what to name
- New names: `walk.ts`'s exports (`FACINGS`, `FRAMES`, `STRIDE`, `LIFT`, `DROP`, `PASS`, `HEEL`, `FAR`, `SWING`, `FLEX`, `bipedFrame`, `quadFrame`, `frameOf`, `turned`, `leftView`, `view`, `walkSheet`, the types `Facing` and `Joints`) and `pack.ts`'s `WALK_MS`. The numbers are this guide's.

## What QA checks
- The Files list and nothing else (`git diff --name-only <base>`, plus `handback/**`). `pack-manifest.json` is excluded from the count.
- `body.ts`, `recipes/folk.ts`, `recipes/wolf.ts` and `quad.ts` are blob-identical to the base; so are `sprite.ts`, `bake.ts`, `stamps*.ts`, `ground.ts`, `palette.json` and `src/**`.
- `node tools/art-bake/pack.ts` rewrites the 10 PNGs and the manifest byte for byte (`git status` stays clean); the house, ground and oak PNGs are byte-identical to the base; each unit's idle cells 0–2 are pixel-identical to its base PNG; `script.sha256` is the new `pack.ts`'s sha256 (A3a, Ruling 8).
- `walk.ts` is exactly the Interfaces file and `pack.ts` exactly the Interfaces diff; the rest joints, `mannequin`, `unitSheet` of all six, `QK` and `quadJoints` equal the base's.
- No thigh or shin shows from any hem; above row 41 every humanoid walk cell equals its idle cell; every walk cell differs from its facing's idle and the four frames of a facing are distinct (all six units); each unit's walk sheet is at most 16 colours (the Cleric 18).
- The left cells are the right's mirror in shape and not a pixel flip; no `noMirror` changed.
- The earlier test diffs are exactly the lines above; the Cleric-neck's, ART2a's, ART2b1's, ART1e's and the terrain-look's tests are unchanged and passing.
- That nothing reads `ref/` at test time.

## Do not touch
- `tools/art-bake/body.ts` (including `BIPED`, `mannequin`, `joints`, `bone`, `unitView`, `unitSheet`, the tube radii, `SK`, `SCALE`, `CELL`, `VIEWS`, the types and the line rule), `recipes/folk.ts`, `recipes/wolf.ts`, `quad.ts`, `bake.ts`, `blocks.ts`, `ground.ts`, `palette.ts`, `palette.json`, `png.ts`, `rng.ts`, `sprite.ts`, `stamps*.ts`, every other file under `recipes/`, `tools/art-bake/package.json` and `.gitignore`. In `pack.ts`: everything but the Interfaces diff.
- Every earlier test except the lines above. `src/**`, tools/maker, tools/play-stage, tools/export, tools/apk, tools/pixel-suite, the root package.json or package-lock.json, docs/maker/** (the plan included), data/, fixtures/, any smoke, any kit folder, painter-proto and ui-shell.
- No dependency. No file under `handoff/`. No committed PNG outside `tools/art-bake/pack/`. No Math.random, Date, performance or getRandomValues in tools/art-bake.

## Acceptance
- [ ] `npm ci && npm run green` exits 0 with at least **1287** tests passing.
- [ ] `npx tsc --noEmit -p tools/tsconfig.json` shows only the 3 base errors; `npx tsc --noEmit -p tsconfig.json` shows none.
- [ ] The four test files are byte-identical to their listed sha256, and every plant script above catches every live plant (the retired ones as ruled); ART2b2's C14 alone fails `art2b3-wolf.test.ts`.
- [ ] `node tools/art-bake/pack.ts` prints the 10 lines in Example and leaves the tree clean. `node tools/art-bake/bake.ts "$(mktemp -d)" 32 48` prints the base's 26 lines and hash `57bb178c…`, and `[32]` the base's 13 lines and `5a80b053…`. `cd handoff/steps/tests/step-art2b4-walks/ && sha256sum -c SHA256SUMS` passes.
- [ ] `git diff --name-only <base>` lists only the files in Files (plus `handback/**`).
- [ ] Each file is within its cap, and the total is at most **400** counted lines, `pack-manifest.json` excluded (trial 282).
- [ ] `grep -rnI '??' tools/art-bake` shows only the 8 allowed lines (law 12).
- [ ] Rule 8 as in ART1b1.
- [ ] Hand-back complete per handoff/HAND-BACK.md, with § Green, § Plants (every script; the retired ones as ruled), § Port check (the 10 pack lines, the 4 other PNGs byte-identical, the idle cells 0–2 unchanged, and the bake lines and both hashes, unchanged), § Smoke ("Not run"), § Rule 8 scan, § `??` scan, § Size and § Helpers & self-review.

## Not in this step (carries)
- **Next is not F3a, not F5 and not casting.** F3b still waits. Orb or tome casting, held items, the cloth lag and any book or orb bob are later steps, not started here.
- **The human body style is not locked**; the CEO's 05:11 note's week of fine-tuning the human models comes after step RE, not here.
- **The sheets are previews, not a pass**: no CEO eye pass is asked for in this step.
- **Abilities from books and orbs** (CEO ~21:23 London, via CoS; for the effect designer later): not planned here, no plan row.
- Open questions that stay open: the Cleric-neck's 1, ART2b3's 1–3, ART2b1's 1–5 and the Cleric's `noMirror` question. ART2b1 r1 L64; ART1a's P11 and F1's plant script fail on the base, as before. DSK's three F3b points (plan L161). `linspace(a, b, 1)`, the four smokes' trailing spaces and the maker UI carries: still open.

## Out of scope
- Any screen, project, format, play or maker change. A new body or mannequin, a change to `w` or the tube radii, casting, held items, cloth lag, arm swing, any second tell, any glow system, team-colour swaps and any art without a ruled recipe.

## Open questions
None in this step. (The Cleric-neck's 1, ART2b3's 1–3, ART2b1's 1–5 and the Cleric's `noMirror` question stay open; see Not in this step.)
