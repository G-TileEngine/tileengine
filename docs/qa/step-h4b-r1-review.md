# Step H4b r1 Branch Review: `>>` / `<<` Area Transition, Generic Interactable Contract, Loot Crate and Contextual INTERACT Pad

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/h4b-r1-chatA`
- **Tip:** `51406cec47d249e0db1c890633239d56e390620d` (tree `7b754e7e1f6747ee4cb5c9057b1eebd01f9afef1`)
- **Code head:** `4f6de90295b57daece7d41246aab094ac4492f65` (tree `444ca488ad5fb2a0af1b129e60d363b275b46a4c`)
- **Base:** `origin/main` `3ff41b0a8c058e6acbee31e307f447b0513c80a9` (the H4b r1 kit commit; merge-base is the same commit; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- The branch holds two commits on the base: code head `4f6de902` (parent `3ff41b0a`) and handback tip `51406cec` (parent `4f6de902`). A fresh fetch left `origin/main`, `origin/step/h4b-r1-chatA` and `origin/gh-pages` at those same tips.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with `0` conflicts. The merge tree is `7b754e7e1f6747ee4cb5c9057b1eebd01f9afef1`, equal to the tip tree.
- **Files table, 6/6 blobs match the locked kit review byte-for-byte:**
  - `tests/FLOOR`: `8ba317efe6514989ffa10aed441e6c2f0b684879` (base `5882485b11949f20cd1c239d14ef72512657eeb6`)
  - `tests/runtime/h4b-interact-alcove.test.ts`: `b3769ca9bbb12174021d708bf99dd74e7f3aec98`
  - `tools/play-stage/combat-demo.ts`: `1aa0d6b8e87b6670c6335e9fc517db4c08b15506` (base `ef1480ffc60465ca475be2140572a08bfe33276e`)
  - `tools/play-stage/page.ts`: `5a5f2f6a2d3818d1950cdb11de11714a5f08b8c1` (base `d2466ac820a9371634eb312f3320f98d85822de5`)
  - `tools/play-stage/roam-interact.ts`: `59fe54997c0c34684c0419e3e8e6afeb30468379`
  - `tools/play-stage/roam-ui.ts`: `a211f7ac279c5868a61a51e48478ca0deb0b8e8a` (base `f96c1828aef090d6bf9c0b861600c0cb44588247`)
- The code head changes exactly these 6 files against the base (`6 files changed, 259 insertions(+), 14 deletions(-)`). The tip adds only the 3 handback files under `handback/step-h4b/r1/`.
- The guide `docs/maker/steps/step-h4b.md` is sha256 `b3f4860c62dacea314fba2848d5e97292db98575050703a2cbb0a7f6095c34c3`, `498` lines, and is the same blob on `origin/main` and on the tip.
- **Step size:** `step-size: 273 changed lines (+259 -14) against 3ff41b0a: 150-400: normal`. Under the guide's `320` target and the `400` cap.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`, `docs/`, `handoff/`.
- **Build law on added lines:** no `setTimeout`, `setInterval`, `requestAnimationFrame`, `shadowBlur`, `kind ===` or `readPixels`. The crate-open flash and the toast lifetime read `clock.now()` / `openedAtMs` inside the existing driver tick, so there is still one clock. `roam-interact.ts` is a data-driven `Interactable` contract (`id`, `role`, `area`, `at`, `tag`, `actionLabel`, `reward`, `solid`, `consumed`). The toast uses `CRATE` only when `role === "crate"`, otherwise the tag. No scope creep beyond the Files table.
- The locked kit review `step-h4b-r1-kit-review.md` is untouched: mode `444`, sha256 `04555f448e5c2521f2a005f241f6274eaa4e96a30795a2ab03817c01f927088d`, `93` lines.

## 2. Handback Audit (`handback/step-h4b/r1/`)

- The set is exactly `HANDBACK.md`, `changed-files.txt`, `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-h4b/r1`: `box-paths PASS`. Raw grep: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-h4b`: `handback paths: 0 hits`.
- **Claims checked against the branch, all correct:**
  - Base `3ff41b0a` (parent `8da8a448`), code head `4f6de902`, code tree `444ca488`, branch `step/h4b-r1-chatA`.
  - The explanation that the code tree differs from the EA trial tree `5648af1e` because the branch was cut from the kit commit. The 6 blobs match the trial blobs.
  - Guide sha `b3f4860c...`, `498` lines.
  - Shipped test sha256 `6b5c1e5c6e4382e9347f741e015275a9fe9426d7329208f47410ae97a9aaacdd`, blob `b3769ca9`, `4` tests, FLOOR `1585` to `1589`.
  - `changed-files.txt` equals `git diff --name-status` and `stat.txt` equals `git diff --stat` from the base to the code head.
  - Step size `273 (+259 -14)`; green `1589/0`, `FLOOR 1589`; tools tsc `0`; depcruise `204` modules, `577` deps; pins; gh-pages `07eff41d`.
  - Code line refs: `PASSAGES` `roam-interact.ts:9`, `findAdjacentInteractable` `:14`, `triggerInteractable` `:17`, `solidInteractableTiles` `:28`, `setRoamArt` `combat-demo.ts:207`, `placeRoamActor` `:210`, `syncInteract` `page.ts:250`, `onInteract` `page.ts:432`, pause hide of `#roam-interact` `roam-ui.ts:56`, roam-demo H1 return `page.ts:237`, `saveStage` `tools/maker/home.ts:301`, `patchStage` `:94`, Play label `tools/maker/chrome.ts:44`. All point at the named code.
  - Law 12: the added `??` right-hand sides are named defaults, `null`, or a local.
- False CEO attributions: `0`. The only CEO mention says publishing needs the CEO's typed OK, which is the standing rule.

## 3. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1589` tests, `1589` pass, `0` fail, `check:floor OK (pass 1589, floor 1589)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- Targeted tests (`H1`, `H2`, `H3`, `H3b`, `H4a`, `H4b`, `c2`, `c2b`, `checks-box-paths`, `scene/perf-34a`): `48` pass, `0` fail.
- `3×` b2s smoke, sequential, on free ports `6031`, `6032`, `6033`: each exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS`.

## 4. Live Headless Chrome (touch on, unmodified play-stage build of tip `51406cec`)

Viewports `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3.

### Combat to Free Roam

- Combat idle: `INTERACT` and the D-pad are hidden. `7` visible buttons, minimum `44×44`, `0` overlap, `0` overflow.
- Wave 1 and wave 2 cleared by real taps, then Free Roam: `ROAM | ||`, `HP` + `ULT`, D-pad arms `46×46`, `INTERACT` `176×64` dimmed and disabled. `6` visible buttons, minimum `44×44`, `0` overlap, `0` overflow.

### Passage, crate and `INTERACT`

- D-pad route onto `>>` loads the rain-slicked shrine alcove on all three viewports: `<<` on the left, closed crate, `[!] LOOT CRATE` tag. On entry the crate sits at the right edge until the actor walks east.
- Tap-to-move onto the visible `>>` chevron loads the same alcove on all three viewports (`<<`, closed crate, tag, dimmed `INTERACT`). The full-flow script did not deliver that tap because its tile locator failed before the tap; a separate chevron tap did, with `0` errors, `0` unhandled rejections and `0` instrumented `readPixels`.
- Solid crate: D-pad `E` into the crate leaves the actor adjacent and `INTERACT` still lit, on all three viewports.
- Adjacency, D-pad only, all three viewports: out of range dimmed/disabled; diagonal dimmed/disabled; 1-tile orthogonal (above the crate, and beside it) lights `INTERACT · OPEN CRATE` and enables the pad. Stepping south from the tile above the crate keeps the pad lit.
- `||` in the alcove opens the Pause sheet: `3` buttons at `272×48`, `INTERACT` and D-pad hidden, canvas frames unchanged while paused (`0/7` diffs). `Escape` closes it and restores the HUD, D-pad and the lit `INTERACT`.
- Tap `INTERACT · OPEN CRATE`: toast `+1 AURA CELL · CRATE OPENED`, crate lid open, tag cleared, pad returns to dimmed disabled `INTERACT`. A forced re-tap does not reopen it. D-pad `E` into the open crate stays blocked.
- `<<` returns to the cleared Combat room (`>>` visible). `>>` again returns to the alcove with the crate still open, no `[!] LOOT CRATE` tag, and `INTERACT` still dimmed/disabled even when adjacent.

### Regressions and other modes

- `1: IAIDO [A]` then `WIRE` opens the tile layer (`15` buttons, minimum `44×44`). `SET WIRE > QUEUE` gives `1: IAIDO [A] > 2: WIRE [TILE]`, Aura `40`, delta `-20`. `READY` executes both; Aura ends at `40`.
- **HUD delta**, stable DOM path, elements present across `19` sampled frames: `maxDelta 0.000 px` on `360×800` DPR 3 (`864` comparisons), `360×800` DPR 1 (`870`) and `390×844` DPR 3 (`864`).
- Direct tile tap queues `1: MOVE [4,2]` and `READY` clears the queue on all three viewports. On `360×800` DPR 1 the full-flow locator missed the actor; a retry tap at the same CSS point `243.83, 357.83` queued `1: MOVE [4,2]` and `READY` cleared it, with `0` errors.
- `?readonly=1`: Combat buttons present, `INTERACT` and D-pad hidden, `0` errors.
- `?preset=roam-demo`: H1 D-pad `44×44`, no `#combat-hud`, no `INTERACT`.
- `?frame=vertical`: Combat HUD present, `INTERACT` and D-pad hidden, minimum `44×44`.
- Default play-stage and Maker: `#combat-hud`, `#roam-dpad` and `INTERACT` absent.
- Button sizes in Combat, Free Roam, alcove out of range, alcove adjacent and the alcove Pause sheet: every visible button `>= 44.0×44.0` CSS px, `INTERACT` `176×64`, Pause buttons `272×48`, `0` pairwise overlap, `0` viewport overflow.
- **PNG pixels:** `bottomBgRows = 0`, `leftGutterPx = 0`, `rightGutterPx = 0` on all `78` captured `s-*` and `tm4-*` shots.
- **Errors:** `0` console or page errors on combat-demo, roam, alcove, readonly, roam-demo, vertical and Maker. `0` unhandled rejections and `0` instrumented `readPixels` calls. The default play-stage page logs Chrome GL driver performance warnings (`GPU stall due to ReadPixels`); those are driver messages, not page errors, and the instrumented `readPixels` count stayed `0`.

### Visual inspection

Inspected: Free Roam, tap-to-move arrival in the alcove beside `<<` (DPR 3, DPR 1 and `390`), D-pad alcove entry, adjacent crate with lit `INTERACT · OPEN CRATE`, open crate with `+1 AURA CELL · CRATE OPENED`, alcove Pause sheet, return room with `>>`, and the round-trip alcove with the open crate and no tag. All render as specified.

## 5. Non-blocking Notes

- On alcove entry the closed crate and part of `[!] LOOT CRATE` can sit on the right edge until the actor walks east. The crate is fully visible from the adjacent tile.
- `?preset=roam-demo` keeps the H1 D-pad and does not show `INTERACT`, as the guide requires.
- Two harness locator misses (passage tap inside the full-flow script, and the DPR 1 combat tile tap) were rechecked with a direct tap and passed. They are not product failures.

## 6. Sign-off

**`OK TO OPEN PR & MERGE`** for tip `51406cec47d249e0db1c890633239d56e390620d`. The merge needs the CEO's typed `OK to merge 51406cec`.
