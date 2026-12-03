# QA review: ART2b3 wolf r1 (PR #132)

QA & Build Guard, 2026-12-03 London. Verdict: **OK TO MERGE** onto main `092115ca` with `--expect-tree 54ceb69fa7f76c5f6c9d68ab805d85b8f7b66526`. No must-fixes. Postmerge floor 1264.

## What was checked

- PR #132. OPEN, MERGEABLE, not draft. Tip `88b3e3fabbbc33491dd8ae031167b5f8b222a6cd`, tree `54ceb69f`. Its parent is the code head `368b5ffc646ab55b323cf774c5ae81cf28f6e9cf`, tree `e818f9c5`. Base `092115ca` is origin/main. Main has not moved.
- `092115ca` is `88c1270` (guide, kit, my kit review `a1213951`) plus the L190 B5 quote edit. `git diff` of tools, tests, src, package.json and package-lock against `051459a2` is empty. The kit review on main is still sha256 `a1213951…cb79`. Guide on main is sha256 `cb16001c…f5ac`, 254 lines, matching the handback.
- `git merge-tree --write-tree` of `092115ca` and the tip gives `54ceb69f`, equal to the tip tree.
- Tip vs code head is only `handback/step-art2b3-wolf/r1/` (6 files). Diff against `092115ca` is the guide's 9 Files-list paths plus that handback. Nothing in `src/` changes. No `src/` line names the bake.
- Counted lines: 200 of 400 (`+179 −21`). PNG uncounted. `pack-manifest.json` generated, uncounted.

  | File | Counted / cap |
  |---|---|
  | `body.ts` | 27 / 30 |
  | `recipes/folk.ts` | 12 / 12 |
  | `quad.ts` | 34 / 45 |
  | `recipes/wolf.ts` | 8 / 14 |
  | `pack.ts` | 3 / 4 |
  | `art2b2-folk.test.ts` | 4 / 4 |
  | `art2b3-wolf.test.ts` | 112 / 112 |

- Scope matches the Files list. `folk.ts` is the `BIPED` import and `rig: BIPED` on the 5 units, nothing else. `pack.ts` is the `WOLF` import (order differs from the trial) and `.concat(unitOf(WOLF))`. `body.ts` is Rulings 2 and 6: `Rig`, required `Unit.rig` (no default, no `??`), exported `bone`, `BIPED = { joints, base: mannequin }`, `parts()` takes the joints, row-naming `jointAt`. ART2b2 test diff is exactly the 2 ruled lines. Kit SHA256SUMS 7/7. Shipped tests verbatim `7754d5e1` and `8f10d21e`. Test does not read `ref/`.
- Lockfile sha256 `d7f64a09…` matches. Green in a worktree of the tip: 1264 pass, 0 fail (floor 1264). Tools tsc: only the 3 base errors (`page.ts` L101 TS18047, `home.ts` L192 TS7053 ×2). `??` in `tools/art-bake`: 8, the allowed lines. `or()` still only for Shape fields `gap`, `oz`, `t0`, `t1`, `dz`, `rz`. `quad.ts` `tube` defaults `t0` and `t1` as `folk.ts` does. No new catch, clock, rAF, `window.__`, colour literal or `palette.json` in `wolf.ts`. Rule 8: new control flow is one statement per line; the `for` is braced; the nine side joints are one `Object.assign`.
- Throws: `art-bake: garment "<name>" has no joint "<joint>"` and `art-bake: unit "<name>" has no joint "head"`. Ramp throw unchanged. Equiv vs base: 5/5 missing-joint throws now name the garment.
- Plant B5 and B6: guide L190 parsed as CommonMark equals the plant strings. Each of the six `body.ts` anchors appears exactly once in the code.
- Pack: `node tools/art-bake/pack.ts` prints 10 lines; wolf RGBA `a36b5b5d…`; status clean except the local `node_modules` symlink. `pack.ts` sha256 `d7d05382…` matches manifest `script.sha256`. First 9 manifest assets equal the base, byte for byte. Wolf row: `recipe: "body"`, `from: "new (UX)"`, `noMirror` false, clips idle-down/up/right frames 0/1/2 at 150 ms, shadow `["e", 0, -0.3, 7, 2.4]`. `from` and `shadow` stay on the manifest row.
- A3a PASS. The 9 earlier pack PNG blobs equal the base. File shas of all 10 PNGs match the guide A3a table (`wolf-32.png` `d31101b5…`, 617 bytes). Manifest file sha differs from the trial's only because `script.sha256` is this `pack.ts`. Bake at 32 and 48 prints 26 lines; hash still `7ae71cfa`.
- Ref: `ref-art2b3.py` reproduces `ref-art2b3.json` and both expected PNGs by file bytes. Pack wolf pixels equal the ref wolf PNG (file encoding differs, as at kit review). Silhouettes RGBA `22a49dce…`. Ref: 8 colours, front 238 px, side 364 px.
- Equiv, on a clean tree (strip `rig` on both sides where a unit is JSON-compared):

  | Compare | Cases | Diffs |
  |---|---|---|
  | Base vs tip, humanoids + pack rows 0–8 | 305 | 0 |
  | Trial tree `04205132` vs tip, same | 305 | 0 |
  | Trial vs tip, Wolf / QUAD / pack wolf | 13 | 0 |

- Plants, all at their expected counts, tree clean afterwards. ART2a unmodified stops at A10 with exit 1, as ruled, and writes nothing.

  | Plant script | Caught |
  |---|---|
  | ART2b3 | 35/35 |
  | ART2b2 | 70/70 |
  | ART2b1 | 38/38 |
  | ART2a, guide one-liner | 34/34 |
  | ART2a unmodified | stops at A10 |
  | ART1e | 40/40 |
  | ART1d3 | 32/32 |
  | ART1d2 | 30/30 |
  | ART1d1 | 31/31 |
  | ART1c2 | 24/24 |
  | ART1c1 | 34/34 |
  | ART1b1 | 38/38 |
  | ART1b2 | 18/18 |
  | F2b | 25/25 |

- Handback has Green, Plants, Port check (10 pack lines and bake), Smoke "Not run", Rule 8, `??`, Size, shipped test shas, Helpers, Decisions. Smoke not run is correct: no UI or export file changed.

## Drift from the EA trial (tree `04205132`): accepted after a behaviour check

Byte-identical to the trial: `folk.ts`, both shipped tests, and all 10 pack PNGs. `pack-manifest.json` differs only in `script.sha256`. Same class as ART2a / ART2b1 / ART2b2.

**Flag 1 (tools drift): accepted.** `body.ts`: `Rig`/`Unit` declaration order and `parts()` parameter order (local function, only call updated). `quad.ts`: 34 vs 37 (two comments dropped, two `Object.assign` lines joined, `tube` takes default `t1 = 1` instead of hardcoding `t1: 1`; no caller passes `t1`). `wolf.ts`: 8 vs 10 (comment and blank dropped). `pack.ts`: import order only. Behaviour-equal as in the table above. QA accepted the drift.

**Flag 2 (joined `Object.assign` in `quad.ts`): accepted.** One statement, the same shape as the biped's seven-joint `Object.assign`. Under the 45 cap, so it was not joined to fit. Insertion order matches the trial's two assigns.

**Flag 3 (counted 200 vs trial 205): accepted.** Under 400. Every per-file cap holds. Neither `quad.ts` nor `wolf.ts` was padded.

An equiv that strips `rig` from one side only reports false FOLK diffs. Stripping both sides, or comparing views and sheets, is 0 diffs.

## Notes (not blocking)

1. One helper's must-fix was to brace the kit test's `if (edge) assert.ok` at L56. Correctly not applied. The file is the kit, sha256 `7754d5e1`.
2. Guide OQ 1–3 stay open. Keep-shared shadow is UX's 06:16 fallback, not a close of OQ1. Floating side paws and look/size stay for the idle eye pass. Walks stay ART2b4.
3. Carried: ART1a P11 and F1 plant script fail on the base. Back/side pair-check and no-copied-rows wait. Kit expected wolf PNG file bytes ≠ committed pack PNG (pixels equal).
4. The handback Helpers section lists scratch `/tmp` plant and bake logs. Not repo paths; noted only.

## After merge

`qa-postmerge.sh <merge> 88b3e3fabbbc33491dd8ae031167b5f8b222a6cd --qa-tree 54ceb69fa7f76c5f6c9d68ab805d85b8f7b66526 --floor 1264`
