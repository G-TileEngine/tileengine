# QA Branch Review: Phase 1a-HUD Step H1 r1 (Style B Full-Screen Stage Framing)

**Verdict:** `OK TO OPEN PR & MERGE`
**Date:** 2026-12-24 (London)
**Reviewer:** QA & Build Guard
**Requested by:** Chief Of Staff (`ask-qlubs3`)
**Branch:** `origin/step/h1-r1-chatA`

---

## Must-fix

None.

## 1. Refs, Ancestry, Merge

- `git ls-remote`: `step/h1-r1-chatA` = `db252602b390662ab4559f094816a9b971ebd798`; `main` = `34d5c949afaa3faa78af288b8859a42b031bbda4`; `gh-pages` = `bc290c3696fd398fc2a419eccf85c80a9e70e62c`. All match the claims; main and gh-pages untouched. Re-checked at the end of the review: unchanged.
- Tip `db252602` tree `09785cb2890980c42499f907f63fbd2265f500d0`, parent `30fc0c5e` ("docs(handback): step H1 r1").
- Code head `30fc0c5e99e156cdebc1e0091f03950c087556eb` tree `21e2d07639596a4d87d2a1d4c7dc0f8190fc192b`, parent `34d5c949` ("feat(play): step H1 r1 stage framing").
- Base `34d5c949` is the H1 v3 kit commit on main (parent `f77df160`). `docs/maker/steps/step-h1.md` there: 632 lines, sha256 `336b23fc…e6b7`, identical to the locked v3 kit; the committed v3 kit review is identical to the shared one (`77bd3198…1e3e`).
- `git merge-tree --write-tree origin/main origin/step/h1-r1-chatA`: exit 0, 0 conflicts, merge tree `09785cb2890980c42499f907f63fbd2265f500d0` (fast-forward; main is the branch base).

## 2. Code Commit `34d5c949..30fc0c5e`

Exactly the 10 Files-table files (`+317 -30`). Blob match against the v3 kit review trial blobs: **10/10 byte-identical**.

| File | Blob | Match |
|---|---|---|
| `src/runtime/render/index.ts` | `6aec50fc8efa3b2488e44230f1e1195f059ac808` | yes |
| `src/runtime/render/pixel-ui.ts` | `600b1ec927af60c94029ecde72d2ec3a3acf3aaf` | yes |
| `tests/FLOOR` | `1c631e1e4ce7e5243d19cb698b655ab771aeeead` | yes |
| `tests/runtime/c2-tactical-choreography.test.ts` | `8f15baaf67f92f3fda60e1e6f102d000c0c885a6` | yes |
| `tests/runtime/c2b-combat-demo-visibility.test.ts` | `ed609196c9c34a7ef177c92424e7f76f4bb9fb85` | yes |
| `tests/runtime/h1-stage-framing.test.ts` (A) | `1b1a061c7304e22177595f7feaeb7c81a9b25fdc` | yes |
| `tools/play-stage/combat-demo.ts` | `0880b12704ddba8f5b2583f3ff3347c5befedad9` | yes |
| `tools/play-stage/dpad.ts` (A) | `690fdd4b9540ba4fcb7bee52d97dc5629e4d05d5` | yes |
| `tools/play-stage/page.ts` | `68ea62857f4150df5780cf5b5857b2a1bdc50b36` | yes |
| `tools/play-stage/stage-frame.ts` (A) | `16dab6f04b73b0a1b66250235255eb1afbd4ccc1` | yes |

## 3. Hand-back Commit `30fc0c5e..db252602`

- Exactly 3 added files: `handback/step-h1/r1/HANDBACK.md` (71 lines), `changed-files.txt` (10), `stat.txt` (11).
- `changed-files.txt` equals `git diff --name-status 34d5c949 30fc0c5e`; `stat.txt` equals `git diff --stat 34d5c949 30fc0c5e`.
- `HANDBACK.md` claims checked against reality, all match:
  - Guide sha `336b23fc…e6b7`, 632 lines.
  - Base `34d5c949` (parent `f77df160`), head `30fc0c5e`, tree `21e2d076…192b`, branch `step/h1-r1-chatA`.
  - Green 1568/1568, 0 fail/cancelled/skipped/todo; `check:floor OK (pass 1568, floor 1568)`; depcruise 204 modules, 577 dependencies, 0 violations; state/law OK; `check:diff` 0; Checks r1 7/7.
  - Step size 347 (+317 -30).
  - Tools tsc exit 0, 0 errors. b2s 37 ok, SMOKE PASS.
  - Pins: `body.ts` `4977e22c…`, b2s sums `cb9e37b4…f42f`, `core-types.ts` `897d51db…552f`, depcruise config `6fa4688e…`; gh-pages `bc290c36…`.
  - Shipped sha256: `h1-stage-framing.test.ts` `0605f7de…41a0`, `dpad.ts` `9e96fd06…2987`, `stage-frame.ts` `95b0518f…d0eb`; new test file has 5 tests; FLOOR 1563 → 1568.
  - Helper line references (`stage-frame.ts:2/6/10/13`, `combat-demo.ts:9/20/87`, `page.ts:155/227/259`, `home.ts:54/94/301`, `chrome.ts:44`) point at the stated code.
- Box paths: `box-paths.ts` PASS; raw grep 0 hits; `handback-paths.py handback/step-h1` → `handback paths: 0 hits`.
- CEO attributions: none false. The only "CEO" mention is the publish rule ("only after the CEO's typed OK"), plus the pre-existing "CEO Execution" label in code.

## 4. Size, Pins, Untouched Trees

- `scripts/step-size.sh 34d5c949 30fc0c5e`: `347 changed lines (+317 -30)`, normal; under the 400 cap.
- Pins 6/6 unchanged: `body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `core-types.ts` sha256 `897d51db…552f`, b2s `SHA256SUMS` sha256 `cb9e37b4…f42f` (4/4 OK), `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `check-law.sh` `31fad1cf`.
- Untouched trees, 0 diff `34d5c949..db252602`: `tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/types`, `src/editor`, `src/rules`, `tools/maker`, `tools/export`. Docs unchanged on the branch.

## 5. Gates & Smokes (tip `db252602`)

- `npm ci` OK.
- `npm run green`: exit 0; 1568 tests, 1568 pass, 0 fail/cancelled/skipped/todo; `check:floor OK (pass 1568, floor 1568)`; depcruise no violations (204 modules, 577 dependencies); `check:state OK`; `check:law OK`; `check:diff findings: 0 (base 34d5c949)`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted: `h1-stage-framing` 5/5; with `c2-tactical-choreography` and `c2b-combat-demo-visibility` 15/15; `checks-box-paths` 7/7; `perf-34a` 5/5.
- 3× b2s smoke (ports 5001, 5002, 5003): 3/3 exit 0, `SMOKE PASS`, 37 ok, 0 FAIL each. All three had exited before this review was written.

## 6. Live Headless Chrome (touch), unmodified builds from tip `db252602`

Play-stage and maker built from `db252602` (both `build.json` name that commit) and served over local HTTP. No backing-store override: `#board` backing `360×800` / `390×844`, equal to CSS size.

| Check | 360×800 DPR 3 | 360×800 DPR 1 | 390×844 DPR 3 |
|---|---|---|---|
| Live scale (combat idle) | `s 2`, `artW 180` | `s 2`, `artW 180` | `s 2`, `artW 195` |
| Combat idle: 4 units unclipped | yes | yes | yes |
| Combat idle: side gutters beside floor | none | none | none |
| Dead bottom void | none | none | none |
| 5 beats in order | cues correct, units on screen | same | same |
| `frame=vertical`: 4 units unclipped, full-width floor | yes | yes | yes |
| Roam idle: 4 units unclipped, no side gutters, D-pad 4 × `44×44` | yes | yes | yes |
| Roam East tap | Arbiter steps; eaves pan 22 art px | same | Arbiter steps; eaves pan 15 art px |
| 6 `#demo-bar` buttons 44 CSS px, no `#roam-dpad` in combat | yes | yes | yes |
| Errors / overflow / JS read-backs, combat + beats, vertical, roam | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Default play-stage | 0 errors, 0 overflow, 0 read-backs (4 GL driver performance warnings) | clean | clean |
| Maker Demo Test | 0 errors, 0 overflow, 0 read-backs (4 GL driver performance warnings) | clean | clean |
| Maker Empty Test | clean ("Place a unit on this stage to test it.") | clean | clean |

Beats: Tripwire `STUNNED!`; Iaido `-45`; Dash-Through `BONUS!` `-95`; Crit / KO `CRIT!` `-148`; Execution `EXECUTION!` `-210` with slash arc.

### Decoded PNG pixel proof (idle)

- `360×800` DPR 3 (screen `0..1080`): Arbiter x `114..197`, Kestrel `312..383`, Ronin-1 `690..773`, Ronin-2 `882..965`.
- `360×800` DPR 1 (screen `0..360`): Arbiter `38..65`, Kestrel `104..127`, Ronin-1 `230..257`, Ronin-2 `294..321`.
- `390×844` DPR 3 (screen `0..1170`): Arbiter `156..239`, Kestrel `354..425`, Ronin-1 `732..815`, Ronin-2 `924..1007`.
- Same boxes on `frame=vertical` and roam idle. No idle unit touches an edge.
- Scale: Arbiter body 84 dev px at DPR 3 = 14 art px × 6 (s 2 × DPR 3); 28 px at DPR 1 = 14 × 2.
- Integer NN: 0 non-uniform blocks in the canvas area (`6×6` at DPR 3, `2×2` at DPR 1), combat idle and vertical.
- Side gutters: no clear `#101420` run at either edge of the floor band on combat idle, vertical, or roam idle, all three configs.
- Last row holds roof colours; no dead bottom void.

### Notes (not blocking, same as the v3 kit review)

- After the first roam East tap, the leftmost 1 art px of the floor is `#101420` (6 dev px at DPR 3, 2 px at DPR 1). This is the corridor's own outer tile border (`stageBg`), shown when `camX` reaches 0.
- At `390×844` after Dash-Through, Crit / KO and Execution, the leftmost 2 art px (12 dev px) are `#101420`: the 2 art px grout between columns 0 and 1 landing on the edge.
- At `360×800` (DPR 3 and DPR 1), after the first roam East tap the camera sits at `camX 0` and Ronin-2 (column 5, world x `160..192`) is partly cut at the right edge. It is fully visible again after the second East tap, when the camera returns to the idle position. At `390×844` Ronin-2 stays fully visible. Roam idle shows all 4 units, as the done-means line requires; noted for later roam polish.
- Roam East tap 2 steps Arbiter and the camera returns to idle framing; taps 3 and 4 are blocked by Ronin-1.

### Visual inspection (inline)

- `360×800` DPR 3 combat idle: full-width floor, lantern eaves and torii above, roof down to the bottom, 4 units fully visible, crisp pixels, 6 buttons.
- `360×800` DPR 3 Execution: `EXECUTION!`, `-210`, slash arc, Arbiter beside Ronin-2, Kestrel visible at left, full-width floor.
- `360×800` DPR 3 `frame=vertical`: moonlit torii courtyard, 4 units visible, floor full width.
- `360×800` DPR 3 roam idle and after East 1: D-pad present; after East 1 the eaves/torii shift and Arbiter moves right; Ronin-2 partly at the right edge (note above).
- `390×844` DPR 3 combat idle and roam East 1: full-width floor, 4 units visible.
- `360×800` DPR 1 combat idle: same picture as DPR 3. Dash-Through and Crit / KO frames at `360×800` DPR 3: cues legible.

## Verdict

`OK TO OPEN PR & MERGE`. Branch identifiers, ancestry and merge are clean; the 10 code blobs are byte-identical to the approved v3 kit trial; the hand-back is accurate; gates, targeted tests, 3/3 smokes, pins and size pass; live framing matches the v3 kit review.
