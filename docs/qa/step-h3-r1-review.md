# Step H3 r1 Branch Review: Smart Target Picker + Queue -> `READY`

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/h3-r1-chatA`
- **Tip:** `51a95e3ff4a578300d504790d4d8dceecf0accc3`, tree `b2f3f965e0d2cb495861ca47d4823fa248840138` (`docs(handback): step H3 r1`)
- **Code head:** `9b089fefc58f90a03efc36bd4c3b304c99350928`, tree `3f87ffc6cbc98b13c4cca10353ab1a8017cb676a` (`feat(play): step H3 r1 smart target queue`)
- **Base / merge-base:** `origin/main` `628031d01193c997bc19a420861cf281f6fbaf7b` (the H3 r1 v2 kit commit; `origin/main` has not moved since). `origin/gh-pages` is untouched at `07eff41d73a2a161953abb200985a528392bbe6f`.

## 1. Git and Mergeability

- The branch has 2 commits on top of `628031d0`: the code head `9b089fef`, then the handback commit `51a95e3f`, which adds only the 3 handback files.
- The code head changes exactly the 7 Files-table paths. The tip changes those 7 plus the 3 handback files, and no docs.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with 0 conflicts. The merge tree is `b2f3f965e0d2cb495861ca47d4823fa248840138`, the same as the tip tree.
- The kit on `origin/main`, `docs/maker/steps/step-h3.md`, has sha256 `18bfb26cb6557d002d983ac57615e3b1bda2959ea9e418b0be2211d4b7a9d223`, the same as the locked v2 guide.
- **Files table, 7/7 blobs match the locked v2 kit review trial blobs byte-for-byte:**
  - `tests/FLOOR`: `340b3519a5d90e562d088561582bcf18c32734d0`
  - `tests/runtime/h3-smart-target-queue.test.ts`: `9bc38931558a12feadd0691851ab077c2f419abb`
  - `tools/play-stage/combat-demo.ts`: `d7cb2ac1c5acf1ca3d3ee9ee5005fe9b64c26099`
  - `tools/play-stage/combat-hud-model.ts`: `ce87481d8f1b730d03dab746033be387e7de26c6`
  - `tools/play-stage/combat-hud.ts`: `890edcf6e7deef48ccba2b010cef13b8047b83da`
  - `tools/play-stage/combat-queue.ts`: `16cb63436c4749077f2f114b55561c360b9515c5`
  - `tools/play-stage/page.ts`: `e66c1a427364c62f4caf3a77cd26a25cc7d16686`
- **Step size:** `step-size: 350 changed lines (+319 -31) against 628031d0`, at the `350` target and under the `400` cap.
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`, `src/types/core-types.ts` sha256 `897d51db...2f552f`, b2s `SHA256SUMS` sha256 `cb9e37b4...f177f42f` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`. `package-lock.json` is unchanged.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.
- **Build law:** the added lines contain no `setTimeout`, `setInterval`, `requestAnimationFrame`, `shadowBlur`, `kind ===` or `readPixels`. Playback runs on the single clock. `WIRE` stays a 1-tap beat, so the directional layer stays in `H3b`.

## 2. Handback Audit (`handback/step-h3/r1/`)

- The set is exactly 3 files: `HANDBACK.md` (69 lines), `changed-files.txt` (7 lines) and `stat.txt` (8 lines).
- `node tools/checks/box-paths.ts handback/step-h3/r1`: `box-paths PASS`. The raw grep for box paths finds 0 hits. `handback-paths.py handback/step-h3` prints `handback paths: 0 hits`.
- **Claims checked against the branch:**
  - Base `628031d0`, its parent `46576cf5`, code head `9b089fef` and code tree `3f87ffc6`: all match.
  - Guide sha `18bfb26c...`, `599` lines: matches.
  - Shipped sha256 values `2813bc8c...` (test) and `32a0432d...` (`combat-queue.ts`): match.
  - All 7 blobs: match.
  - `changed-files.txt` and `stat.txt`: identical to `git diff` from the base to the code head (`7 files changed, 319 insertions(+), 31 deletions(-)`).
  - Step size `350 (+319 -31)`, green `1576/0`, `FLOOR 1576`, depcruise `204` modules / `577` deps, checks-box-paths `7/7`, the 4 test cases, and the pins: all match my independent runs.
  - Helper line references (`combat-queue.ts:10/14/42/75`, `page.ts:226/233/242/289/330`, `combat-hud-model.ts:45`, `home.ts:54/94/301`, `chrome.ts:44`): all point at the named code.
- The handback explains that its code tree differs from the EA trial tree `f55ddd56` because the branch is cut from the kit commit, which adds the kit docs. That is correct.
- **CEO attributions:** the one mention ("only after the CEO's typed OK") restates the standing publish rule for gh-pages. It is not a false attribution.

## 3. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1576 pass, 0 fail`, `FLOOR 1576`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base 628031d0)`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- Targeted tests (`h3-smart-target-queue`, `h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `35 pass, 0 fail`.
- `3× b2s` smokes, run one after another on ports `5701`, `5702`, `5703`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 4. Live Headless Chrome (touch on, unmodified builds from tip `51a95e3f`)

Every visible `<button>` in `#combat-hud`, including every `.ch-qchip`, was measured with `getBoundingClientRect()`. Results are the same on `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3.

| State | Visible buttons | Smallest side | Chips (each) | Overlap | Overflow | Ribbon scroll |
|---|---|---|---|---|---|---|
| idle | 7 | 44.0 | none | 0 | 0 | none |
| picker open (`IAIDO`) | 10 | 44.0 | none | 0 | 0 | none |
| 1 queued | 9 | 44.0 | `76.0×44.0` | 0 | 0 | no |
| 2 queued (`1: IAIDO [A] > 2: DASH [B]`, `-15`) | 10 | 44.0 | `76.0×44.0` | 0 | 0 | no |
| 3 queued | 11 | 44.0 | `76.0×44.0` | 0 | 0 | no |
| 3 queued + `DASH` picker open | 14 | 44.0 | `76.0×44.0` | 0 | 0 | no |
| 4 queued | 12 | 44.0 | `76.0×44.0` | 0 | 0 | no |

- The chips sit fully inside the `48` px ribbon. The 4 chips run from x `12.0` to x `346.1`, and no chip text is clipped. The overlap check covered buttons against each other, and chips against the portrait, top-right, orb plate and picker tray.
- Tapping chip 3 of 4 removed it. `CLEAR` emptied the queue and restored `END` and aura `60`.
- **`READY` playback:** the steps play in order. Over the 18 rAF frames right after tapping `READY`, the HUD and every visible HUD element moved **`0.000 px`** on all 3 viewports. Aura ends at `45`.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `36` captured shots.
- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`), and the picker does not open.
- **`?preset=roam-demo`:** `#combat-hud` is absent and `#roam-dpad` shows 4 buttons of `44×44`. An East tap moves Arbiter one tile east.
- **`?frame=vertical`:** 2 queued chips are `76.0×44.0`, with 0 small, overlap or overflow.
- **Default play-stage and Maker:** `#combat-hud` is absent.
- **Errors:** `0` console or page errors and `0` `readPixels` calls in every run.
- **Inline visual inspection:** 2-chip queued at `360×800` DPR 3, 4-chip queued at `360×800` DPR 3 and `390×844` DPR 3, 3 chips with the picker open, playback, and roam after East. All 4 units, their HP bars, the orbs, `CLEAR`, `READY` and the skill dock are fully visible and unclipped. The queue chips are legible, and the layout matches the v2 kit trial.

## 5. Non-blocking Notes (carried from the kit reviews)

- `hazards` is always empty on the live page, so `!HAZ` never appears. The guide calls it optional.
- While the picker is open, the preview path goes to the first living foe.
- Both foe cards show the name "Ronin".

## 6. Sign-off

**`OK TO OPEN PR & MERGE`** for tip `51a95e3ff4a578300d504790d4d8dceecf0accc3` (merge tree `b2f3f965e0d2cb495861ca47d4823fa248840138` onto `628031d0`). The merge still needs the CEO's typed OK.
