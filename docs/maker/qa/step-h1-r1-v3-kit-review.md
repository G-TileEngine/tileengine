# QA Kit Re-review: Phase 1a-HUD Step H1 r1 v3 (Style B Full-Screen Stage Framing)

**Verdict:** `OK TO SEND`
**Date:** 2026-12-24 (London)
**Reviewer:** QA & Build Guard
**Requested by:** Engine Architect (`ask-rlxzu2`)
**Target branch:** `step/h1-r1-chatA`
**Base:** `origin/main` `db6d264cc0a5f034aaf478ef8a8e294609d875bb` (`FLOOR 1563`)
**`origin/gh-pages`:** `bc290c3696fd398fc2a419eccf85c80a9e70e62c`

---

## Must-fix

None.

## Resolved from v2

- v2 must-fix 1 (live `360×800` dropped to `s 1` and opened plain side gutters): **fixed.** Live `360×800` DPR 3 and DPR 1 now use `s 2`, `artW 180`; `390×844` DPR 3 uses `s 2`, `artW 195`. The floor spans the full viewport width on all three configs, and all 4 idle units are fully on screen.
- v2 note: the framing test now uses the live page sizes `360×800`, `1080×2400`, `390×844`, `1170×2532`.
- Roam East at `360×800`: the corridor now pans (v2: no pan).

---

## 1. Kit Integrity & Prose Check

- `h1/` (v1) untouched: dir `755`, files `444`; `step-h1.md` `ff7a67488feab0b0ad83bada938c1ed7c0f68fc1b15f380dd9401100e44daa93`; `paste-chatA.txt` `1e8aea03…5151`; `SHA256SUMS` `7f197aee…2bda`; `sha256sum -c` OK.
- `h1-v2/` untouched: dir `755`, files `444`; `step-h1.md` `ae0be606f790353b56ecae85e1bb7c2281106ed1c9339404dd15b1dda6bb4fc1`; `paste-chatA.txt` `c28c365d…0d5`; `SHA256SUMS` `4c101112…7281`; `sha256sum -c` OK.
- `h1-v3/`: dir `755`, files `444`; `sha256sum -c SHA256SUMS` OK.
  - `step-h1.md`: 632 lines, sha256 `336b23fc0dd691a60e8a615e45a5341150afbf500f3f983b457a7614c071e6b7`; standalone `step-h1-v3.md` byte-identical.
  - `paste-chatA.txt`: 10 lines, sha256 `c3376bada4ae1bc290f7b7e9599fa182df87b13ec385f53adfc3ca08a8ebd470`. Names the guide as 632 lines with the matching sha, base `db6d264c` (`FLOOR 1563`), branch `step/h1-r1-chatA`, the 10 files, and checks `1568` pass, `FLOOR 1568`.
  - `SHA256SUMS`: sha256 `4ccf423afc095937c2cd80e69ac2f23b274bf76fd3d0cb0aec8dff2104c2dba3`.
- Box paths: `box-paths.ts` PASS on the v3 kit files; raw grep finds only the standard `export TMPDIR` environment line in the paste.
- False CEO attributions: none; only the pre-existing "CEO Execution" move label.
- Scale notes: the v3 note and scale bullet match live behaviour (`s 2` on `360×800` and `390×844`, `artW 180` / `195`; idle tiles at art x `10..42` … `138..170` and `17..49` … `145..177`). The backing store is the CSS size, as the note says.
- `origin/main` has since moved to `f77df160` by one docs-only commit (`docs/maker/master-plan-2026-12-23.md`); the paste already covers a docs-only move.

## 2. Trial Apply, Size, Pins, Law 13

- Fresh anonymous clone, `db6d264c`; embedded diff applied cleanly; the applied diff equals the guide's reference diff.
- Exactly the 10 Files-table files changed (`+317 -30`). Trial tree `4320f83b85a22afe946b47d622787d5b7d2278c5` (matches the guide).
- Trial blobs (all match the Files table):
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
- `scripts/step-size.sh db6d264c`: `347 changed lines (+317 -30)`, normal (under the `350` target, `400` cap). `tests/FLOOR` = `1568`.
- Pins unchanged (6/6): `body.ts` blob `4977e22c`, `core-types.ts` sha256 `897d51db…552f`, b2s `SHA256SUMS` sha256 `cb9e37b4…f42f` (4/4 OK), `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `check-law.sh` `31fad1cf`. Zero diff in `src/core`, `src/sim`, `src/types`, `src/editor`, `src/rules`, `tools/maker`, `tools/export`, `tools/f3c-trial`, `tools/f3c-b-trial`.
- Law 13: frame cache `cacheMax 4`, oldest-first eviction. Bounded.

### v2 → v3 delta

- `stage-frame.ts`: `minArtW` `192` → `176`.
- `combat-demo.ts`: Ronin-2 idle `c6` → `c5`; idle focus = formation centre (world x `112`); after a beat, focus = centre of the living units' columns; Execution `dashTo` `{c: 5, r: 2}` → `{c: 4, r: 2}` (Ronin-2's new cell was `c5`), still beside Ronin-2.
- Test: live sizes, full-width floor and idle-bounds assertions.
- How the 4 units fit in `artW 180`: the idle span is 5 tiles (`160` art px), and focus `112` gives `camX 22` (`artW 180`) / `15` (`artW 195`).
- Choreography: all 5 beats play in order with their cues (see section 4); no unit overlap from the new Ronin-2 cell or the Execution dash.

## 3. Gates & Smokes

- `npm ci` OK.
- `npm run green`: `1568` pass, `0` fail, `0` skipped/cancelled/todo; `check:floor OK` (`FLOOR 1568`); depcruise no violations (204 modules, 577 dependencies); `check:state` OK; `check:law` OK; `check:diff` 0.
- Tools `tsc`: exit 0, no output.
- Targeted: `h1-stage-framing` + `c2-tactical-choreography` + `c2b-combat-demo-visibility` 15/15; `checks-box-paths` 7/7; `perf-34a` 5/5.
- 3× b2s smoke (ports 4901, 4902, 4903): 3/3 exit 0, `SMOKE PASS`, 37 ok each. All three had exited before this review was written.

## 4. Live Headless Chrome (touch): `360×800` DPR 3, `360×800` DPR 1, `390×844` DPR 3

Play-stage and maker built unmodified from the v3 trial and served over local HTTP. No backing-store override: `#board` backing is `360×800` / `390×844`.

| Check | 360×800 DPR 3 | 360×800 DPR 1 | 390×844 DPR 3 |
|---|---|---|---|
| Live scale (combat idle) | `s 2`, `artW 180` | `s 2`, `artW 180` | `s 2`, `artW 195` |
| Combat idle: 4 units unclipped | yes | yes | yes |
| Combat idle: side gutters beside floor | none | none | none |
| Dead bottom void | none (roof reaches last row) | none | none |
| 5 beats in order (tripwire, iaido, dash-through, crit-ko, execution) | cues correct, units on screen | same | same |
| `frame=vertical`: 4 units unclipped, full-width floor | yes | yes | yes |
| Roam idle: 4 units unclipped, no side gutters, D-pad 4 × `44×44` | yes | yes | yes |
| Roam East tap | Arbiter steps right; eaves pan `22` art px | same | Arbiter steps right; eaves pan `15` art px |
| 6 `#demo-bar` buttons 44 CSS px, no `#roam-dpad` in combat | yes | yes | yes |
| Errors / overflow / JS read-backs, all beats | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Default play-stage, Maker Demo Test, Maker Empty Test | 0 errors, 0 overflow, 0 read-backs (4 GL driver performance warnings on default play) | same, 0 warnings | same, 0 warnings |

Beats: Kestrel Tripwire shows `STUNNED!`; Arbiter Iaido `-45`; Dash-Through `BONUS!` `-95` with afterimages; Crit / KO `CRIT!` `-148`; CEO Execution `EXECUTION!` `-210` with slash arc, Arbiter dashing to `c4` beside Ronin-2. Kestrel stays on screen after the fight moves right.

### Decoded PNG pixel proof (idle)

- Unit body boxes, `360×800` DPR 3 (screen `0..1080`): Arbiter x `114..197`, Kestrel `312..383`, Ronin-1 `690..773`, Ronin-2 `882..965`.
- `360×800` DPR 1 (screen `0..360`): Arbiter `38..65`, Kestrel `104..127`, Ronin-1 `230..257`, Ronin-2 `294..321`.
- `390×844` DPR 3 (screen `0..1170`): Arbiter `156..239`, Kestrel `354..425`, Ronin-1 `732..815`, Ronin-2 `924..1007`.
- Same boxes on `frame=vertical` and roam idle. No unit touches a left or right edge in any captured frame.
- Scale: Arbiter body `84` dev px at DPR 3 = `14` art px × `6` (s 2 × DPR 3); `28` px at DPR 1 = `14` × `2`.
- Integer NN: every `6×6` (DPR 3) / `2×2` (DPR 1) block over the canvas area is uniform: `0` non-uniform blocks.
- Side gutters: no run of clear `#101420` at either edge of the floor band on combat idle, vertical floor, or roam idle.

### Notes (not blocking)

- After the first roam East tap, the leftmost `1` art px of the floor is `#101420` (`6` dev px at DPR 3, `2` px at DPR 1) on all three configs. This is the corridor's own outer tile border (`stageBg` = `[16, 20, 32]`), which shows when `camX` reaches `0`; it is part of the floor, not an empty gutter.
- At `390×844`, after Dash-Through, Crit / KO and Execution, the leftmost `2` art px (`12` dev px) are `#101420`. This is the `2` art px grout between columns 0 and 1, which lands on the left edge at that camera position; the same `12` dev px grout repeats across the floor. Not an empty gutter.
- Roam East: tap 1 pans the corridor (`camX 22` → `0` at `artW 180`; `15` → `0` at `artW 195`). Tap 2 steps Arbiter to `c3`, and the camera returns to the idle position because Arbiter's centre (`112`) equals the idle focus. Taps 3 and 4 are blocked by Ronin-1 at `c4`. Expected follow-camera behaviour.
- `frame=vertical`: the upper area is the vertical moonlit sky; clear-colour rows there are the sky backdrop beside the torii, not floor gutters. The floor spans the full width.

### Visual inspection (inline)

- `360×800` DPR 3 combat idle: full-width floor, eaves with lanterns and torii above, roof below to the bottom, 4 units fully visible, crisp pixels.
- `360×800` DPR 3 Dash-Through: afterimages, `BONUS!`, `-95`, Arbiter past Ronin-1; full-width floor.
- `360×800` DPR 3 Execution: `EXECUTION!`, `-210`, slash arc on Ronin-2, Arbiter beside it; Kestrel visible at left.
- `360×800` DPR 3 `frame=vertical`: centred torii and moon, 4 units visible, floor full width.
- `360×800` DPR 3 roam before / East 1 / East 3: D-pad visible; after East 1 the torii and eaves shift and Arbiter moves right; later taps stop at Ronin-1.
- `360×800` DPR 1 combat idle: same picture as DPR 3.
- `390×844` DPR 3 combat idle: full-width floor, 4 units visible.
- Tripwire, Iaido and Crit / KO frames at `360×800` DPR 3 also inspected: cues legible, units on screen.

## Verdict

`OK TO SEND`. The v2 must-fix is resolved on the live page: `s 2` at `360×800`, full-width floor with no side gutters at idle, all 4 idle units unclipped, roam East pans at both widths. Gates, targeted tests, smokes, pins, size and Law 13 all pass.
