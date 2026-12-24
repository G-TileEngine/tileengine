# Step H3b r1 Branch Review: `WIRE` Directional `TILE` & Orientation Layer + Direct Tile-Tap `MOVE`

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/h3b-r1-chatA`
- **Tip:** `c85501f5be281e3dc864073d6aad1b7ef4589bed`, tree `89bf4979cad37314e87f2af86d09116d671cd3fe`
- **Code head:** `65f3cb357a72a8bf35ce19481ebb28c80d959489`, tree `aac993439426d3f7bdb8e4fb51a334884ce44487`
- **Base:** `origin/main` `283995eeba97dfbeb5918b4ab3e6bdde866d1103` (the H3b r1 v2 kit commit; merge-base is the same commit; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) all match the reported values. History: `283995ee` -> `65f3cb35` (code) -> `c85501f5` (handback).
- `git merge-tree --write-tree origin/main HEAD` exits `0` with `0` conflicts and gives merge tree `89bf4979cad37314e87f2af86d09116d671cd3fe`, equal to the tip tree.
- Code head vs base changes exactly the 8 Files-table paths. Tip vs code head adds only the 3 handback files under `handback/step-h3b/r1/`.
- **Files table, 8/8 blobs match the locked v2 kit review byte-for-byte:**
  - `tests/FLOOR`: `6ad20cc130f59996215bed2357cb534ed56700a2`
  - `tests/runtime/h3b-wire-tile-layer.test.ts`: `ffeb37c111ae4e52a4d9e28e38d5fe57eece13a0`
  - `tools/play-stage/combat-demo.ts`: `c52864ee7d37f0518a7252bdb94ab3355574adbe`
  - `tools/play-stage/combat-hud-model.ts`: `5714c19ea5ec64526046e899fc8a367e715ed629`
  - `tools/play-stage/combat-hud.ts`: `0ca7876d1fe4b6d7618d6ffb3ce4b06c30e0a35e`
  - `tools/play-stage/combat-queue.ts`: `1143c7515f01d0436251a281fca4c6f65d3cc1e8`
  - `tools/play-stage/page.ts`: `10ecdcc1088c5920e4bd52cb3e5f1f277a304475`
  - `tools/play-stage/stage-frame.ts`: `1105d57ce776624a1a918c64567da3fc1d33c9cf`
- `docs/maker/steps/step-h3b.md` on `origin/main` is `666` lines, sha256 `5c1c5265035526f5275aa2327b7ed700cc11a7f74f2f04acb1b05d35b55fa9ec`, the locked v2 guide.
- **Step size:** `step-size: 348 changed lines (+306 -42)` against `283995ee`, within the `350` target and the `400` cap.
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22c...`, `src/types/core-types.ts` sha256 `897d51db...`, b2s `SHA256SUMS` sha256 `cb9e37b4...` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`. `package-lock.json` unchanged.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`, `docs/`.
- **Build law:** the added lines contain no `setTimeout`, `setInterval`, `requestAnimationFrame`, `shadowBlur`, `kind ===` or `readPixels`. There is still one clock. Play/Test-side only. No scope creep.
- **Locked kit reviews untouched:** `step-h3b-r1-kit-review.md` mode `444`, sha256 `e6052991509e6bb7d39a30b34fe0ddb7bedae9036b0804caf1139717ccd39fd1`; `step-h3b-r1-v2-kit-review.md` mode `444`, sha256 `92e11b90207f09e075e318fb226788cb689c2b5f9d82c18808b9aee37e5a10be`. The v1 and v2 kit files are unchanged.

## 2. Handback Audit (`handback/step-h3b/r1/`)

- Exact 3-file set: `HANDBACK.md` (`68` lines), `changed-files.txt` (`8` lines), `stat.txt` (`9` lines).
- `node tools/checks/box-paths.ts handback/step-h3b/r1`: `box-paths PASS`. Raw grep: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-h3b`: `handback paths: 0 hits`.
- Claims checked against the branch, all correct: base `283995ee` (parent `06762c29`, docs-only), code head `65f3cb35`, code tree `aac99343`, branch name, guide sha `5c1c5265...` and `666` lines, shipped test sha256 `b5d58d48...` and blob `ffeb37c1...`, the 8 changed files, `stat.txt` equal to `git diff --stat` (`8 files changed, 306 insertions(+), 42 deletions(-)`), `changed-files.txt` equal to the diff file list, step size `348 (+306 -42)`, `1581 pass, 0 fail`, `FLOOR 1581`, Checks r1 `7/7`, tools tsc `0`, b2s `37 ok` `SMOKE PASS`, pins, depcruise `204` modules / `577` deps, gh-pages `07eff41d`.
- Code line refs: `stage-frame.ts:46` (`clientToStageTile`), `combat-queue.ts:18/22/28` (`legalWireTiles`, `pickDefaultWireTile`, `wireBeamTiles`), `page.ts:300` (projected actor tile excluded), `combat-hud-model.ts:57` (`planWireTrayLayout`), `combat-demo.ts:180/190` (`placeWire`, `moveUnit`), `page.ts:372` (canvas tap), `home.ts:54/94/301` and `chrome.ts:44` all point at the named code.
- False CEO attributions: `0`.

## 3. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1581 pass, 0 fail`, `FLOOR 1581`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0` (base `283995ee`).
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- Targeted tests (`h3b-wire-tile-layer`, `h3-smart-target-queue`, `h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `40 pass, 0 fail`.
- `3× b2s` smokes, run one after another on free ports `5951`, `5952`, `5953`: `3/3` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS` each.

## 4. Live Headless Chrome (touch on, unmodified build from tip `c85501f5`)

### 4.1 Exact M1 flow (same on `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3)

1. Tap `IAIDO`, then target `A`: ribbon `1: IAIDO [A]`, Aura `60`.
2. Tap `WIRE`: the layer opens above the ribbon with `15` visible buttons, the gold anchor is on **`(2,3)`**, Aura `40` with `-20`.
3. Tap `(3,3)`: the anchor stays on `(2,3)` (checked visually on all 3 viewports).
4. Tap `SET WIRE > QUEUE` without changing the tile: ribbon `1: IAIDO [A] > 2: WIRE [TILE]`, Aura stays **`40`** with the **`-20`** pill.
5. Tap `READY`: `IAIDO` hits `A` for `-45`, Arbiter lands on `(3,3)`, then `WIRE SET!` shows and the horizontal cyan tripwire is planted on `(2,3)`. Aura ends at **`40`**.

### 4.2 Buttons, flows and modes

| State | Visible buttons | Min button | Small (<44) | Overlap | Overflow | Ribbon scroll |
|---|---|---|---|---|---|---|
| idle | 7 | `44.0×44.0` | 0 | 0 | 0 | none |
| `WIRE` layer from idle | 13 | `44.0×44.0` | 0 | 0 | 0 | none |
| 1 queued (`1: IAIDO [A]`) | 9 | `44.0×44.0` | 0 | 0 | 0 | no |
| `WIRE` layer above `1: IAIDO [A]` | 15 | `44.0×44.0` | 0 | 0 | 0 | no |
| `1: IAIDO [A] > 2: WIRE [TILE]` | 10 | `44.0×44.0` | 0 | 0 | 0 | no |
| 3 chips mixed (`... > 3: MOVE [2,2]`) | 11 | `44.0×44.0` | 0 | 0 | 0 | no |
| 4 chips mixed (`... > 4: MOVE [1,1]`) | 12 | `44.0×44.0` | 0 | 0 | 0 | no |
| `1: MOVE [4,2]` | 9 | `44.0×44.0` | 0 | 0 | 0 | no |

- Queue chips are `76.0×44.0` and unclipped. Ribbon `scrollWidth` equals `clientWidth` (`344` on `360`, `374` on `390`).
- `WIRE` from idle opens with `-20`, and `< BACK` restores Aura `60`.
- **HUD during playback:** over the 18 rAF frames of `READY` playback, all `47` visible HUD elements moved **`0.000 px`** on all 3 viewports. The 4-chip mixed queue also ends at Aura `40`.
- **Direct tile-tap `MOVE`:** tapping `(4,2)` queues `1: MOVE [4,2]` at `0` Aura, and `READY` walks Arbiter there (checked visually). `MOVE [2,2]` then default `WIRE` queues with `-20` and ends at Aura `40`.
- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`). The `WIRE` layer does not open, and a tile tap queues nothing.
- **`?preset=roam-demo`:** `#combat-hud` absent, D-pad 4 buttons `44×44`, East tap moves Arbiter one tile east.
- **`?frame=vertical`:** `WIRE` layer above `1: IAIDO [A]`, `15` buttons, min `44`, `-20`. Confirm keeps Aura `40` with `-20`, and `READY` ends at `40`.
- **Default play-stage and Maker:** `#combat-hud` absent.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `55` captured shots.
- **Errors:** `0` console or page errors and `0` `readPixels` calls in every run.
- **Inline visual inspection:** M1 open, `(3,3)` tap, queued and playback frames on all 3 viewports; 4-chip ribbon; `MOVE [4,2]` played; roam before and after East; readonly; vertical. Units, HP bars, legal-tile highlights, the gold anchor on `(2,3)`, the cyan beam, tray, chips and skill dock render cleanly and unclipped.

## 5. Non-blocking Notes

- `HANDBACK.md` cites `tools/play-stage/page.ts:295` for "WIRE opens the layer". Line `295` is the branch that closes an already open layer; the layer opens at lines `297`-`301`. The behaviour is correct.
- Both foe cards show the name "Ronin", and the chip text is `9px` (carried from H3).

## 6. Sign-off

**`OK TO OPEN PR & MERGE`**: tip `c85501f5` matches the locked v2 kit, and all gates, smokes and live checks pass. Chief Of Staff may ask the CEO for his typed merge OK.
