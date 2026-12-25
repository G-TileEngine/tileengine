# Step H4b r1 Kit Review: Area Passage (`>>` / `<<`), Generic `Interactable`, Loot Crate and Contextual `INTERACT` Pad

**Verdict: `OK TO SEND`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/h4b-r1-chatA`
- **Base:** `origin/main` `8da8a448938cc63735500c961a06fcad7c76e5bc` (`FLOOR 1585`; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `step-h4b.md: OK`, `paste-chatA.txt: OK`.
- `step-h4b.md`: `498` lines, sha256 `b3f4860c62dacea314fba2848d5e97292db98575050703a2cbb0a7f6095c34c3`. The top-level copy is byte-identical (`cmp`).
- `paste-chatA.txt`: `10` lines, sha256 `17829c32974b23ea6bf866aaf501977baee90f0279f91cfc2305a19c2ab3274c`.
- `SHA256SUMS`: sha256 `fcf42bf728ecdb470b54862bdd54a0aef4ef44c538ad808ce997e60893a70e50`.
- The paste names branch `step/h4b-r1-chatA`, base `8da8a448938cc63735500c961a06fcad7c76e5bc` (`FLOOR 1585`), guide `498` lines with sha `b3f4860c...`, the same 6 files as the Files table, and the 3-file handback set under `handback/step-h4b/r1/`. Gates in the paste are `1589` pass / `FLOOR 1589`. No stale base, FLOOR or commit references.
- `Done means` matches the delivered behaviour: `>>` at `(7, 3)`, alcove spawn `(1, 3)`, `<<` at `(0, 3)`, return spawn `(6, 3)`, solid crate at `(5, 3)`, 1-tile orthogonal `INTERACT`, single-clock open flash and `1800 ms` toast, consumed state across round-trips.
- Box paths: `node tools/checks/box-paths.ts` on the guide and paste gives `box-paths PASS`. A raw grep finds only the standard builder `TMPDIR` line (guide, paste line 10).
- CEO attributions: the guide and paste contain no mention of the CEO, so no design detail is attributed to the CEO.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff applies cleanly with `git apply` on `8da8a448`.
- **Trial tree:** `5648af1eb597bb2878e56f4162aeccb94ec34067` (exact match).
- **Step size:** `step-size: 273 changed lines (+259 -14)`, within the `350` target and the `400` cap.
- **Changed paths:** exactly the 6 files in the Files table.
- **Files table, 6/6 blobs match (full blobs, for the branch review to compare):**

| File | Action | Base blob | Trial blob |
|---|---|---|---|
| `tests/FLOOR` | M | `5882485b11949f20cd1c239d14ef72512657eeb6` | `8ba317efe6514989ffa10aed441e6c2f0b684879` |
| `tests/runtime/h4b-interact-alcove.test.ts` | A | — | `b3769ca9bbb12174021d708bf99dd74e7f3aec98` |
| `tools/play-stage/combat-demo.ts` | M | `ef1480ffc60465ca475be2140572a08bfe33276e` | `1aa0d6b8e87b6670c6335e9fc517db4c08b15506` |
| `tools/play-stage/page.ts` | M | `d2466ac820a9371634eb312f3320f98d85822de5` | `5a5f2f6a2d3818d1950cdb11de11714a5f08b8c1` |
| `tools/play-stage/roam-interact.ts` | A | — | `59fe54997c0c34684c0419e3e8e6afeb30468379` |
| `tools/play-stage/roam-ui.ts` | M | `f96c1828aef090d6bf9c0b861600c0cb44588247` | `a211f7ac279c5868a61a51e48478ca0deb0b8e8a` |

- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.
- **Build law on added lines:** no `setTimeout`, `setInterval`, `requestAnimationFrame`, `shadowBlur`, `kind ===` or `readPixels`. The crate-open flash and the toast lifetime read `clock.now()` / `openedAtMs` inside the driver tick. `roam-interact.ts` is a data-driven `Interactable` contract (`id`, `role`, `area`, `at`, `tag`, `actionLabel`, `reward`, `solid`, `consumed`); adjacency, solidity and the button view key off those fields. The toast wording uses `CRATE` only when `role === "crate"`, otherwise the tag, so a non-crate role still works. Law 12 named defaults are in `H4B_DEFAULTS`. No scope creep beyond the Files table.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1589` tests, `1589` pass, `0` fail, `check:floor OK (pass 1589, floor 1589)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted tests (`H1`, `H2`, `H3`, `H3b`, `H4a`, `H4b`, `c2`, `c2b`, `checks-box-paths`, `scene/perf-34a`): `48` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6011`, `6012`, `6013`: each `37 ok`, `SMOKE PASS`.

## 4. Live Headless Chrome

Touch on, unmodified page built from the applied tree, viewports `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3.

### Combat to Free Roam

- Combat idle: `INTERACT` and the D-pad are hidden. `7` visible buttons, minimum `44×44`, `0` overlap, `0` overflow.
- Wave 1 and wave 2 cleared by real taps. `AREA CLEAR` lasted about `825 ms` (DPR 3) and `829 ms` (DPR 1), then Free Roam: `ROAM | ||`, `HP` + `ULT`, D-pad arms `46×46`, `INTERACT` `176×64` dimmed and disabled. `6` visible buttons, minimum `44×44`, `0` overlap, `0` overflow, including D-pad versus `INTERACT`.

### Passage, crate and `INTERACT`

- Tap-to-move onto `>>` loads the rain-slicked shrine alcove on all three viewports: `<<` on the left, closed obsidian-gold-cyan crate, cyan floor glow, `[!] LOOT CRATE` tag. On entry the crate sits at the right edge and is partly cropped until the actor walks east; once adjacent it is fully on screen.
- D-pad route `S E E E` onto `>>` also loads the alcove on all three viewports, with the closed crate and tag visible.
- Solid crate: D-pad `E` into the crate leaves the actor adjacent and `INTERACT` still lit. A tap on the crate tile does not step onto it; the actor stays adjacent.
- Adjacency, confirmed with D-pad only on all three viewports: out of range dimmed/disabled; diagonal dimmed/disabled; 1-tile orthogonal (beside and above the crate) lights `INTERACT · OPEN CRATE` and enables the pad. One scripted "above" sample stayed dim because an earlier crate-tile tap had left the actor on a diagonal tile; the D-pad-only route shows the orthogonal tile above the crate does light the pad.
- `||` in the alcove opens the Pause sheet: `3` buttons at `272×48`, `INTERACT` and D-pad hidden, canvas frames unchanged while paused (`0/9` diffs). `Escape` closes it and restores the HUD, D-pad and the lit `INTERACT`. Frames move again after resume (`9/9`).
- Tap `INTERACT · OPEN CRATE`: toast `+1 AURA CELL · CRATE OPENED`, crate lid open, tag cleared, pad returns to dimmed disabled `INTERACT`. A forced re-tap does not reopen it. Toast clears after roughly `1.4–1.5 s` from the later sample, consistent with the `1800 ms` clock lifetime.
- `<<` returns to the cleared Combat room (`>>` visible). `>>` again returns to the alcove with the crate still open, no `[!] LOOT CRATE` tag, and `INTERACT` still dimmed/disabled even when adjacent.

### Regressions and other modes

- `1: IAIDO [A]` then `WIRE` opens the tile layer (`15` buttons, minimum `44×44`). The default wire tile is the gold tile immediately left of the projected actor, `(2, 3)`. `SET WIRE > QUEUE` gives `1: IAIDO [A] > 2: WIRE [TILE]`, Aura `40`, delta `-20`. `READY` executes both; Aura ends at `40`.
- **HUD delta:** the first pass in the full-flow log reported `maxDelta` `195` (`360`) and `219` (`390`) with `126–135` unmatched elements. That matcher keyed elements by class plus text, so `READY`/`CLEAR` swapping to `END` and repeated labels were compared as if they had moved. Re-measured by stable DOM path, comparing only elements present across the `19` sampled frames (`18` rAF steps): `maxDelta 0.000 px` on `360×800` DPR 3 (`864` comparisons), `360×800` DPR 1 (`870`) and `390×844` DPR 3 (`864`). No HUD shake.
- Direct tile tap queues `1: MOVE [4,2]` and `READY` clears the queue on all three viewports.
- `?readonly=1`: Combat buttons disabled, `INTERACT` and D-pad hidden, `0` errors.
- `?preset=roam-demo`: H1 D-pad `44×44`, no `#combat-hud`, no `INTERACT`.
- `?frame=vertical`: Combat HUD present, `INTERACT` and D-pad hidden, minimum `44×44`.
- Default play-stage and Maker: `#combat-hud`, `#roam-dpad` and `INTERACT` absent.
- Button sizes in Combat, Free Roam, alcove out of range, alcove adjacent and the alcove Pause sheet: every visible button `>= 44.0×44.0` CSS px, `INTERACT` `176×64`, Pause buttons `272×48`, `0` pairwise overlap, `0` viewport overflow.
- **PNG pixels:** `bottomBgRows = 0` on all `99` captured shots. On the floor band, stage edges are floor tile colour. Where the camera sits on the map edge, a `2` art px outer tile border in the floor grout colour can touch the edge (about `2` px at DPR 1 and `6` px at DPR 3); that is the tile border, not an empty side gutter. `leftGutterPx = 0`, `rightGutterPx = 0`.
- **Errors:** `0` console or page errors on combat-demo, roam, alcove, readonly, roam-demo, vertical and Maker. `0` unhandled rejections and `0` instrumented `readPixels` calls. The default play-stage page logs Chrome GL driver performance warnings (`GPU stall due to ReadPixels`); those are driver messages, not page errors, and the instrumented `readPixels` count stayed `0`.

### Visual inspection

Inspected: Free Roam with dimmed `INTERACT` (DPR 1 and DPR 3), tap-to-move arrival beside `>>`, alcove entry with `<<` and the closed crate, adjacent crate with lit `INTERACT · OPEN CRATE`, open crate with `+1 AURA CELL · CRATE OPENED`, alcove Pause sheet, return room with `>>`, round-trip alcove with the open crate and no tag, D-pad alcove entry, and the `WIRE` default tile. All render as specified.

## 5. Non-blocking Notes

- On alcove entry the closed crate and part of `[!] LOOT CRATE` can sit on the right edge until the actor walks east. The crate is fully visible from the adjacent tile.
- `?preset=roam-demo` keeps the H1 D-pad and does not show `INTERACT`, as the guide requires.

## 6. Sign-off

**`OK TO SEND`**: every check passes. Engine Architect may hand the push list and verbatim `ChatA` paste to Chief Of Staff.
