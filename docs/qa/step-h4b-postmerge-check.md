# Step H4b r1 Post-Merge Check (PR #207)

**Verdict: `PASS`**

- **Checked:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge commit on `origin/main`:** `f0f2f681189fcac4f867bfddfd793e8ccf4d729f` (Merge PR #207: Step H4b r1)
- **Parents:** `3ff41b0a8c058e6acbee31e307f447b0513c80a9` + `51406cec47d249e0db1c890633239d56e390620d`
- **Tree:** `7b754e7e1f6747ee4cb5c9057b1eebd01f9afef1` (matches the reviewed branch tip tree)

## 1. Git State

- `origin/main` HEAD is `f0f2f681189fcac4f867bfddfd793e8ccf4d729f`, with the two parents above and tree `7b754e7e1f6747ee4cb5c9057b1eebd01f9afef1`.
- `git diff 51406cec47d249e0db1c890633239d56e390620d f0f2f681189fcac4f867bfddfd793e8ccf4d729f` is empty (`0` lines).
- `origin/gh-pages` is still `07eff41d73a2a161953abb200985a528392bbe6f` (untouched).
- Merge vs `3ff41b0a`: the 6 Files-table paths plus the 3 handback files, and nothing else.
- **Files table, 6/6 blobs match the locked H4b r1 kit review:**
  - `tests/FLOOR`: `8ba317efe6514989ffa10aed441e6c2f0b684879`
  - `tests/runtime/h4b-interact-alcove.test.ts`: `b3769ca9bbb12174021d708bf99dd74e7f3aec98`
  - `tools/play-stage/combat-demo.ts`: `1aa0d6b8e87b6670c6335e9fc517db4c08b15506`
  - `tools/play-stage/page.ts`: `5a5f2f6a2d3818d1950cdb11de11714a5f08b8c1`
  - `tools/play-stage/roam-interact.ts`: `59fe54997c0c34684c0419e3e8e6afeb30468379`
  - `tools/play-stage/roam-ui.ts`: `a211f7ac279c5868a61a51e48478ca0deb0b8e8a`
- **Step size:** the 6 code paths vs `3ff41b0a` are `6 files changed, 259 insertions(+), 14 deletions(-)`, so `step-size: 273 changed lines (+259 -14)`.
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`, b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`, `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`, `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` unchanged (`85b42f99fca12de0729a19b6fb2772db70aff7ee`).
- **Untouched trees, 0 diff vs `3ff41b0a`:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.
- **Handback:** `handback/step-h4b/r1/` has exactly `HANDBACK.md`, `changed-files.txt`, `stat.txt`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, raw grep `0` hits, `handback-paths.py` gives `handback paths: 0 hits`.
- **Locked QA docs untouched, mode `444`:** `step-h4b-r1-kit-review.md` sha256 `04555f448e5c2521f2a005f241f6274eaa4e96a30795a2ab03817c01f927088d`, `step-h4b-r1-review.md` sha256 `6429a64ac56fa99bd2eed594df9c430fef0d79910d85e404c3b4d77216463fa4`.

## 2. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1589 pass, 0 fail`, `FLOOR 1589`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- `3× b2s` smokes, run one after another on free ports `6051`, `6052`, `6053`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 3. Live Headless Chrome on Merged `main` `f0f2f681` (touch on, unmodified play-stage build)

Same results on `360×800` DPR 3 and `390×844` DPR 3.

- **Combat -> Free Roam:** Combat idle hides `INTERACT` and the D-pad (`7` visible buttons, min `44×44`, `0` overlap, `0` overflow). After both waves are cleared by real taps, Free Roam shows `ROAM | ||`, `HP` + `ULT`, D-pad arms `46×46`, and `INTERACT` `176×64` dimmed and disabled. `6` visible buttons, min `44×44`, `0` overlap, `0` overflow.
- **`>>` into the alcove:** a tap on the visible `>>` chevron, and separately D-pad `E` then `E`, both load the alcove: `<<` on the left, solid closed crate, `[!] LOOT CRATE` tag, dimmed `INTERACT`.
- **Adjacency:** out of range, dimmed and disabled. Diagonal, dimmed and disabled. 1-tile orthogonal beside the crate, and above the crate, lights `INTERACT · OPEN CRATE` and enables the pad. D-pad `E` into the closed crate stays blocked and the pad stays lit.
- **Pause in the alcove:** `||` opens `PAUSED` with `3` buttons at `272×48`; `INTERACT` and the D-pad hide. Canvas frames while paused: `0/7` diffs. `Escape` closes the sheet and restores the D-pad and the lit `INTERACT · OPEN CRATE`.
- **Open crate:** tap `INTERACT · OPEN CRATE` shows toast `+1 AURA CELL · CRATE OPENED`, the lid opens, the tag clears, and the pad returns to dimmed disabled `INTERACT`. A forced re-tap does not reopen it.
- **`<<` / `>>` round trip:** from beside the opened crate, D-pad `W` along the crate row steps onto `<<` and returns to the cleared room (`>>` visible). `E` back through `>>` returns to the alcove with the crate still open, no `[!] LOOT CRATE` tag, and `INTERACT` still dimmed and disabled beside the open crate.
- **H3 / H3b / H4a regressions:** `IAIDO`, target `A`, then `WIRE` opens the wire layer above `1: IAIDO [A]` with the gold anchor on the default `(2,3)`. `SET WIRE > QUEUE` gives `1: IAIDO [A] > 2: WIRE [TILE]`. `READY` executes the queue. HUD delta over 19 samples by stable DOM path: `0.000 px` (`46` stable nodes, `828` comparisons). A combat tile tap queues `1: MOVE [4,2]`, and `READY` plays it.
- **`?readonly=1`:** Combat buttons present and dimmed; `INTERACT` and the D-pad hidden; `0` errors.
- **`?preset=roam-demo`:** H1 D-pad, 4 arms `44×44`; no `#combat-hud`; no `INTERACT`.
- **PNG pixels:** `0` left/right gutters and `0` bottom background rows on the captured shots. Edges continue the scene; no letterbox bars.
- **Errors:** `0` console or page errors, `0` unhandled rejections, `0` instrumented `readPixels` calls.
- **Inline visual inspection:** Free Roam, tap arrival in the alcove beside `<<`, D-pad alcove entry, adjacent crate with lit `INTERACT · OPEN CRATE`, diagonal dimmed pad, open crate with `+1 AURA CELL · CRATE OPENED`, alcove Pause sheet, return room with `>>`, round-trip alcove with the open crate and no tag, `WIRE` layer with the gold anchor on `(2,3)`, readonly, and roam-demo, on both viewports. All render cleanly and unclipped.

## 4. Non-blocking Notes

- The first full-flow script walked west on the row above or below `<<`, so that pass never left the alcove. A follow-up walk on the crate row completed the `<<` exit and the `>>` return on both viewports. That was a script path, not a product fault.
- The first D-pad entry attempt pressed `S` before `E`, which left the passage row. `E` then `E` from the Free Roam start enters the alcove.

## 5. Result

**`PASS`**: merged `main` `f0f2f681` is identical to the reviewed tip `51406cec`, and all post-merge checks pass.
