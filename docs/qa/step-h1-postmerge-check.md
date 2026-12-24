# QA Post-Merge Check: Phase 1a-HUD Step H1 r1 (PR #202)

**Verdict:** `PASS`
**Date:** 2026-12-24 (London)
**Reviewer:** QA & Build Guard
**PR:** https://github.com/G-TileEngine/tileengine/pull/202

---

## 1. Refs, Merge Commit, Content

- `git ls-remote`:
  - `main` = `477272e7f934870834a6105e0e8833aa9d13190d` (matches claim)
  - `gh-pages` = `bc290c3696fd398fc2a419eccf85c80a9e70e62c` (untouched)
  - `step/h1-r1-chatA` = `db252602b390662ab4559f094816a9b971ebd798`
  - `refs/pull/202/head` = `db252602b390662ab4559f094816a9b971ebd798`
- Merge commit `477272e7` "Merge PR #202: Step H1 r1: Style B full-screen stage framing":
  - tree `09785cb2890980c42499f907f63fbd2265f500d0` (matches claim, and the reviewed branch tip tree)
  - parents `34d5c949afaa3faa78af288b8859a42b031bbda4` (prior main) and `db252602b390662ab4559f094816a9b971ebd798` (branch tip)
- `git diff db252602..477272e7`: **0 lines**. Main is exactly the reviewed branch tip.
- `34d5c949..477272e7`: 13 files (`+409 -30`): the 10 Files-table code files plus the 3 hand-back files `handback/step-h1/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`. No docs changed.
- Code blobs vs the approved v3 kit trial: **10/10 byte-identical**:
  - `src/runtime/render/index.ts` `6aec50fc8efa3b2488e44230f1e1195f059ac808`
  - `src/runtime/render/pixel-ui.ts` `600b1ec927af60c94029ecde72d2ec3a3acf3aaf`
  - `tests/FLOOR` `1c631e1e4ce7e5243d19cb698b655ab771aeeead`
  - `tests/runtime/c2-tactical-choreography.test.ts` `8f15baaf67f92f3fda60e1e6f102d000c0c885a6`
  - `tests/runtime/c2b-combat-demo-visibility.test.ts` `ed609196c9c34a7ef177c92424e7f76f4bb9fb85`
  - `tests/runtime/h1-stage-framing.test.ts` `1b1a061c7304e22177595f7feaeb7c81a9b25fdc`
  - `tools/play-stage/combat-demo.ts` `0880b12704ddba8f5b2583f3ff3347c5befedad9`
  - `tools/play-stage/dpad.ts` `690fdd4b9540ba4fcb7bee52d97dc5629e4d05d5`
  - `tools/play-stage/page.ts` `68ea62857f4150df5780cf5b5857b2a1bdc50b36`
  - `tools/play-stage/stage-frame.ts` `16dab6f04b73b0a1b66250235255eb1afbd4ccc1`
- `tests/FLOOR` = `1568`.
- `scripts/step-size.sh 34d5c949 477272e7`: `347 changed lines (+317 -30)`, normal.
- Pins 6/6 unchanged: `body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `core-types.ts` sha256 `897d51db…552f`, b2s `SHA256SUMS` sha256 `cb9e37b4…f42f` (4/4 OK), `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `check-law.sh` `31fad1cf`.
- Untouched trees, 0 diff: `tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/types`, `src/editor`, `src/rules`, `tools/maker`, `tools/export`.

## 2. Gates & Smokes (on `477272e7`)

- `npm ci` OK.
- `npm run green`: exit 0; 1568 tests, 1568 pass, 0 fail/cancelled/skipped/todo; `check:floor OK (pass 1568, floor 1568)`; depcruise no violations (204 modules, 577 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted: `h1-stage-framing` 5/5; with `c2-tactical-choreography` and `c2b-combat-demo-visibility` 15/15; `checks-box-paths` 7/7; `perf-34a` 5/5.
- 3× b2s smoke (ports 5101, 5102, 5103): 3/3 exit 0, `SMOKE PASS`, 37 ok, 0 FAIL each. All three had exited before this check was written.

## 3. Live Headless Chrome (touch), unmodified builds from `477272e7`

Play-stage and maker built from `477272e7` (both `build.json` name that commit), served over local HTTP. No backing-store override: `#board` backing `360×800` / `390×844`.

| Check | 360×800 DPR 3 | 360×800 DPR 1 | 390×844 DPR 3 |
|---|---|---|---|
| Live scale (combat idle) | `s 2`, `artW 180` | `s 2`, `artW 180` | `s 2`, `artW 195` |
| Combat idle: 4 units unclipped | yes | yes | yes |
| Combat idle: side gutters beside floor | none | none | none |
| Dead bottom void | none | none | none |
| 5 beats in order | cues correct, units on screen | same | same |
| `frame=vertical`: 4 units unclipped, full-width floor, 0 errors/overflow/read-backs | yes | yes | yes |
| Roam idle: 4 units unclipped, no side gutters, D-pad 4 × `44×44` | yes | yes | yes |
| Roam East tap | Arbiter steps; eaves pan 22 art px | same | Arbiter steps; eaves pan 15 art px |
| 6 `#demo-bar` buttons 44 CSS px, no `#roam-dpad` in combat | yes | yes | yes |
| Errors / overflow / JS read-backs, combat + beats, vertical, roam | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Default play-stage | 0 errors, 0 overflow, 0 read-backs (4 GL driver performance warnings) | clean | clean |
| Maker Demo Test | clean | clean | clean |
| Maker Empty Test | clean ("Place a unit on this stage to test it.") | clean | clean |

### Decoded PNG pixel proof (idle)

- `360×800` DPR 3 (screen `0..1080`): Arbiter x `114..197`, Kestrel `312..383`, Ronin-1 `690..773`, Ronin-2 `882..965`.
- `360×800` DPR 1 (screen `0..360`): Arbiter `38..65`, Kestrel `104..127`, Ronin-1 `230..257`, Ronin-2 `294..321`.
- `390×844` DPR 3 (screen `0..1170`): Arbiter `156..239`, Kestrel `354..425`, Ronin-1 `732..815`, Ronin-2 `924..1007`.
- Same boxes on `frame=vertical` and roam idle. No idle unit touches an edge.
- Scale: Arbiter body 84 dev px at DPR 3 = 14 art px × 6; 28 px at DPR 1 = 14 × 2.
- Integer NN: 0 non-uniform blocks in the canvas area (`6×6` at DPR 3, `2×2` at DPR 1).
- Side gutters: no clear `#101420` run at either edge of the floor band on combat idle, vertical, or roam idle.
- Last row holds roof colours; no dead bottom void.

### Notes (not blocking, unchanged from the branch review)

- After the first roam East tap, the leftmost 1 art px of the floor is `#101420`: the corridor's own outer tile border, shown at `camX 0`.
- At `390×844` after Dash-Through, Crit / KO and Execution, the leftmost 2 art px are `#101420`: the grout between columns 0 and 1 landing on the edge.
- At `360×800`, after the first roam East tap, Ronin-2 is partly cut at the right edge; it is fully visible again after the second East tap. Roam idle shows all 4 units. Noted for later roam polish.

### Visual inspection (inline)

- `360×800` DPR 3 combat idle: full-width floor, lantern eaves and torii above, roof to the bottom, 4 units fully visible, crisp pixels, 6 buttons.
- `360×800` DPR 3 Execution: `EXECUTION!`, `-210`, slash arc, Arbiter beside Ronin-2, Kestrel visible at left, full-width floor.
- `390×844` DPR 3 combat idle: full-width floor, 4 units visible, crisp pixels.

## Verdict

`PASS`. Main `477272e7` is exactly the reviewed branch tip `db252602` (0-line diff), the 10 code blobs match the approved v3 trial, gates, targeted tests and 3/3 smokes pass, and the live framing matches the branch review. gh-pages untouched.
