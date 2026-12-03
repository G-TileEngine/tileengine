# QA review: ART2b2 folk r1 (PR #131)

QA & Build Guard, 2026-12-03 London. Verdict: **OK TO MERGE** onto main `488b3547` with `--expect-tree d3f31ff38b593681a2c92079348a8de2b5ccabf4`. No must-fixes. Postmerge floor 1256.

## What was checked

- PR #131. Tip `6e211dd6b2cdce48efbc2f5dbd2a38770c977912`, tree `d3f31ff3`. Its parent is the code head `fb364f9f9b048ea246c56243fb6cc538657f4d02`, tree `7ccb5d36`. The branch base is `488b3547`, the ART2b2 kit r2 push (guide `d4eb267e`, kit SHA256SUMS `3f88e4b5`, my kit review `10aea255`). Main has not moved.
- `git merge-tree --write-tree` of main and the tip gives `d3f31ff38b593681a2c92079348a8de2b5ccabf4`, clean, equal to the tip tree.
- The diff against `488b3547` touches only the guide's 12 Files-list paths and `handback/step-art2b2-folk/r2/` (6 files). Nothing in `src/` changes. No `src/` line names the bake.
- Counted lines: 396 of 400 (`+393 −3`). PNGs and `pack-manifest.json` are not counted.

  | File | Counted / cap |
  |---|---|
  | `body.ts` | 198 / 198 |
  | `recipes/folk.ts` | 59 / 63 |
  | `pack.ts` | 20 / 20 |
  | `ground.ts` | 3 / 3 |
  | `art2-pack.test.ts` | 4 / 4 |
  | `art2b2-folk.test.ts` | 112 / 112 |

- Run in a fresh worktree after a real `npm ci`:
  - green: 1256 pass, 0 fail, which is the floor.
  - tools tsc: only the 3 base errors (`page.ts` L101 TS18047, `home.ts` L192 TS7053 ×2).
  - `??` in `tools/art-bake`: 8, the allowed lines. `or()` in `body.ts` is used only for `gap`, `oz`, `t0`, `t1`, `dz` and `rz` (Ruling 13).
  - Kit SHA256SUMS: 11 of 11. Both shipped tests are verbatim (`0f77539c`, `f483ce82`).
  - No new catch, clock or rAF. No colour literal and no `palette.json` in `folk.ts`. Token scan clean. No box paths in the code or test diff. The handback's only box paths are `/tmp/...` notes, the same class as ART2a.
- Pack and bake:
  - `node tools/art-bake/pack.ts` prints the 9 Port-check lines, including knight `93eb7bb2…`, archer `503db999…`, cleric `3dafab77…`, villager `ea81bc24…` and merchant `a92331b7…`. The first 4 lines are unchanged from base. Git status stays clean. `pack.ts` sha256 `3fc54d0d…` matches `script.sha256` in the manifest.
  - `bake.ts` at 32 and 48 prints 26 lines. Manifest hash is unchanged at `7ae71cfa`.
- Ref: `ref-art2b2.py` reproduces `ref-art2b2.json`. All 5 unit ref PNGs equal the regenerated pixels and the committed pack PNGs. Silhouettes ref equals expected.
- Pixel smoke on the 5 committed unit sheets: 10–16 colours per cell, alpha only 0 or 255, 3 distinct views each. Every pair of fronts differs by at least 70 px (archer vs villager is exactly 70). Knight front is 666 opaque px.
- Manifest unit rows: clips `idle-down`, `idle-up`, `idle-right` at frames 0, 1, 2 and 150 ms. `from` strings match Ruling 8 / the guide. `noMirror` is true for Knight, Archer and Cleric and false for Villager and Merchant. `from` and `shadow` stay on the pack-manifest row; `src/` is untouched.
- A3a: PASS. The 4 existing pack PNG blobs equal base. The bake hash is unchanged. The Port check lists all 9 pack lines, including the 5 new RGBA shas.
- Plants, all at their expected counts, tree clean afterwards. All 70 ART2b2 anchors are present exactly once before the run.

  | Plant script | Caught |
  |---|---|
  | ART2b2 | 70/70 |
  | ART2b1 | 38/38 |
  | ART2a, guide one-liner | 34/34 |
  | ART2a unmodified | stops at A10, as ruled |
  | ART1e | 40/40 |
  | ART1d3 | 32/32 |
  | ART1d2 | 30/30 |
  | ART1d1 | 31/31 |
  | ART1c2 | 24/24 |
  | ART1c1 | 34/34 |
  | ART1b1 | 38/38 |
  | ART1b2 | 18/18 |
  | F2b | 25/25 |

## Drift from the EA trial (`d59d3b72`, tree `c55a42f2`): accepted after a behaviour check

The guide says the bodies are yours inside the caps, as long as the pins and plants hold. These match the trial byte for byte: `ground.ts`, both shipped tests, and all 5 new pack PNGs. `pack-manifest.json` differs in one leaf only, `script.sha256`, which is the sha of `pack.ts`.

QA compared trial `body.ts` + `folk.ts` with the tip in **79003 nodes, 0 diffs**: the 5 `unitSheet` RGBA shas, `unitView` mat/step/nolin/foot for every unit × view, `joints` at 7 widths, `mannequin` for all 5 units, and 55 ramp probes (including `steel:abc`, `steel:99`, `steel:1`, `nope:5` and bare names). Missing-joint throws are `art-bake: no joint "<name>"`. `buildPack()` rows and image RGBA are equal to the trial (9 rows). Kit equiv of `ground.ts` / `pack.ts` against base: carry 18/18, 3377 cases, 0 diffs, 5 units appended after the 4 base rows.

**Flag 1 (tools drift in `body.ts`, `folk.ts`, `pack.ts`): accepted.** Same class as ART2a and ART2b1. The extra helpers (`jointAt`, `capsule`, `slabHit`, `ellHit`, `rampOf`, `push`, `skinTube`, `sx`, `lerp`) are plain functions with no new pipe or clock. `Object.assign` of the seven joint fields is one statement and keeps insertion order; joints compare equal. `folk.ts` data values are unchanged (59 of 63; rows sits one per line; not padded). `pack.ts` keeps the same `UnitRow` fields, clips and `noMirror`.

**Flag 2 (`Shape` union on one line): accepted.** The guide quotes it as 5 lines, and `body.ts` sits on its 198 cap. It is one type alias. The four members, their fields and their order match the quoted Interfaces. `Garment` and `Unit` are already one line in that quote. This is not a precedent for joining statements to fit a cap. Restoring the 5-line form on a later touch of `body.ts` is optional.

**Flag 3 (counted 396 vs the trial's 400): accepted.** Under the 400 limit. Every per-file cap holds. `folk.ts` was not padded.

## Notes (not blocking)

1. The tip's slab slit also requires `s.notch !== 0`. The trial used only `s.notch !== undefined`. No shipped row has `notch` 0, and the 5 unit sheets are pixel-equal to the trial. C19 still anchors.
2. The handback's Helpers section lists scratch `/tmp` plant and bake logs. Not repo paths; noted only.
3. Carried from the kit review, not from this step: on the base, ART1a's plant P11 and F1's plant script already fail the same way. Whether the Knight tabard notch reads as two flaps at 1× is still a look question for UX and the CEO's eye pass.
4. The kit-review wording note ("dropped two comments" should be three) is fixed in the pushed guide.

## After merge

`qa-postmerge.sh <merge> 6e211dd6b2cdce48efbc2f5dbd2a38770c977912 --qa-tree d3f31ff38b593681a2c92079348a8de2b5ccabf4 --floor 1256`
