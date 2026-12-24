# Step H3b r1 Kit Review: `WIRE` Directional `TILE` & Orientation Layer + Direct Tile-Tap `MOVE`

**Verdict: `NOT OK`** (one must-fix: the default `WIRE` tile after a queued `IAIDO [A]`)

- **Reviewed:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/h3b-r1-chatA`
- **Base:** `origin/main` `06762c29fd345c1ddece4d31fe02bcd61c1e83a7` (`FLOOR 1576`; `origin/gh-pages` untouched at `07eff41d73a2a161953abb200985a528392bbe6f`)

## 1. Locked Kit Integrity

- Kit directory mode `755`, all 3 files mode `444`, `sha256sum -c SHA256SUMS` OK (`step-h3b.md: OK`, `paste-chatA.txt: OK`). The top-level guide copy is byte-identical (`cmp`).
- `step-h3b.md`: `667` lines, sha256 `9e11117f25ef6c5bc0f861877965fca442f0c5bdf23c43f333db62dd9651339a`
- `paste-chatA.txt`: `10` lines, sha256 `4d2c8d8dd1b35ad81f5160b83333ca6599a3130f8db5a3eb8422ab441463e0f6`
- `SHA256SUMS`: `2` lines, sha256 `2c4b86ae34c7433ef3852ecaeda4eacd87d41b0cee29db662190e7e1ccb226bf`
- The paste names branch `step/h3b-r1-chatA`, base `06762c29...` (`FLOOR 1576`), guide sha `9e11117f...` and `667` lines, the same 8 files as the Files table, the 3-file handback set under `handback/step-h3b/r1/`, and the `1581` / `FLOOR 1581` gates. All consistent. No stale base, FLOOR or commit references.
- Box paths: `node tools/checks/box-paths.ts` on the kit directory and the top-level copy gives `box-paths PASS`. A raw grep finds only the standard builder `TMPDIR` line (guide L61, paste L10).
- False CEO attributions: `0`.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`590` lines) passes `git apply --check` and applies cleanly on `06762c29`.
- **Trial tree:** `010aae732e698f85a7bf34563b4fec10a79ac1f3` (exact match).
- **Step size:** `step-size: 349 changed lines (+307 -42)`, within the `350` target and the `400` cap.
- **Files table, 8/8 blobs match (base -> trial):**
  - `tests/FLOOR`: `340b351` -> `6ad20cc130f59996215bed2357cb534ed56700a2`
  - `tests/runtime/h3b-wire-tile-layer.test.ts`: new -> `a4b3c3c21efa5f056123898271652786b1965182`
  - `tools/play-stage/combat-demo.ts`: `d7cb2ac` -> `c52864ee7d37f0518a7252bdb94ab3355574adbe`
  - `tools/play-stage/combat-hud-model.ts`: `ce87481` -> `5714c19ea5ec64526046e899fc8a367e715ed629`
  - `tools/play-stage/combat-hud.ts`: `890edcf` -> `0ca7876d1fe4b6d7618d6ffb3ce4b06c30e0a35e`
  - `tools/play-stage/combat-queue.ts`: `16cb634` -> `1d526ea117418b4bd3e7940bdfb1b428e8a82a43`
  - `tools/play-stage/page.ts`: `e66c1a4` -> `008da38d90cf71d33e606697c7a4b5e3884e277e`
  - `tools/play-stage/stage-frame.ts`: `16dab6f` -> `1105d57ce776624a1a918c64567da3fc1d33c9cf`
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22c...`, `src/types/core-types.ts` sha256 `897d51db...`, b2s `SHA256SUMS` sha256 `cb9e37b4...` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`. `package-lock.json` unchanged.
- **Untouched trees, 0 diff:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`.

## 3. Build Law

- Added lines contain no `setTimeout`, `setInterval`, `requestAnimationFrame`, `shadowBlur`, `kind ===` or `readPixels`. `READY` playback still ticks inside the single driver view with `clock.now()`. Canvas taps are event-driven and start no clock.
- `clientToStageTile` is the inverse of the stage-frame fit (same integer pad and `frame.s`/`camX`/`camY`), so taps use the same stage transform. Live taps landed on the tapped tile on all 3 viewports.
- Queue stays capped at `4`, BFS visited cap `128`. Play/Test-side only. `check:diff findings: 0`. No scope creep.

## 4. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1581 pass, 0 fail`, `FLOOR 1581`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- Targeted tests (`h3b-wire-tile-layer`, `h3-smart-target-queue`, `h2-combat-hud`, `h1-stage-framing`, `c2-tactical-choreography`, `c2b-combat-demo-visibility`, `checks-box-paths`, `scene/perf-34a`): `40 pass, 0 fail`.
- `3× b2s` smokes, run one after another: ports `5901` and `5902` passed (`37 ok`, `SMOKE PASS`). Port `5903` could not start because another process on the box was already listening on `5903` (`EADDRINUSE`), which is not a product failure. The third run on port `5911` passed (`37 ok`, `SMOKE PASS`). `3/3 SMOKE PASS`.

## 5. Live Headless Chrome (touch on, unmodified trial build)

Same results on `360×800` DPR 3, `360×800` DPR 1 and `390×844` DPR 3 unless noted. Every visible `<button>` was measured with `getBoundingClientRect()`.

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

- `WIRE` tray: `< BACK` `64×44`, 4 orientation chips `65×44`, `SET WIRE > QUEUE` `340×44`. Queue chips are `76.0×44.0`, unclipped. The tray (bottom `628`) sits above the ribbon (top `632`) with `0` overlap.
- `WIRE` from idle: opens with Aura `40` and `-20`. Orientation chips `—`, `|`, `/`, `\` each take the active highlight, and the beam preview turns with them. A canvas tap on `(6,4)` moved the gold anchor there. `< BACK` closed the layer and restored Aura `60` with an empty queue.
- `WIRE` above `1: IAIDO [A]`: opens with `15` buttons and shows `-20` while open. A tap on `(3,2)` with `|` moved the anchor. `SET WIRE > QUEUE` gave `1: IAIDO [A] > 2: WIRE [TILE]`. `READY` played `IAIDO` (`-45`) and then `WIRE SET!` with the vertical cyan beam. Aura ended at `40`.
- **HUD during playback:** over the 18 rAF frames of playback, all `47` visible HUD elements moved **`0.000 px`** on all 3 viewports.
- **Direct tile-tap `MOVE`:** tapping empty `(4,2)` queued `1: MOVE [4,2]` at `0` Aura. `READY` walked Arbiter to `(4,2)`. Tapping a foe's tile queued nothing.
- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`). The `WIRE` layer does not open, and a tile tap queues nothing.
- **`?preset=roam-demo`:** `#combat-hud` absent, D-pad 4 buttons `44×44`, East tap moves Arbiter one tile east.
- **`?frame=vertical`:** `WIRE` layer above `1: IAIDO [A]`, `15` buttons, min `44`, `-20`.
- **Default play-stage and Maker:** `#combat-hud` absent.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `77` captured shots.
- **Errors:** `0` console or page errors and `0` `readPixels` calls in every run.
- **Inline visual inspection:** `WIRE` layer from idle, `|` and `/` orientations, canvas tap pick, `WIRE` layer above `1: IAIDO [A]`, 2-, 3- and 4-chip mixed ribbons, `MOVE [4,2]` queued and played, playback frames, readonly, roam before and after East, and vertical. Units, HP bars, legal-tile highlights, gold anchor, cyan beam, tray, chips and skill dock render cleanly and unclipped.

## 6. Must-fix

**M1. The default `WIRE` tile after a queued `IAIDO [A]` is the tile the actor will stand on, so the default `WIRE` is cancelled and refunded.**

- **Repro** (`?preset=combat-demo`, any of the 3 viewports):
  1. Tap `IAIDO`, then target card `A`. The ribbon shows `1: IAIDO [A]`.
  2. Tap `WIRE`. The layer opens above the ribbon. The gold anchor is pre-selected on `(3,3)`, and Aura shows `40` with `-20`.
  3. Tap `SET WIRE > QUEUE` without changing the tile. The ribbon shows `1: IAIDO [A] > 2: WIRE [TILE]`, but the Aura orb goes back to **`60`** and the `-20` pill disappears.
  4. Tap `READY`. `IAIDO` hits `A` for `-45` and Aura drops to `40`. Then `WIRE` is cancelled and refunds `20`: Aura returns to **`60`**, no `WIRE SET!` cue appears and no tripwire is planted.
- **Model check:** after `IAIDO [A]`, the projected actor position is `(3,3)`. `pickDefaultWireTile` from that position returns `(3,3)`. `previewQueue` then marks the `WIRE` step `tile_blocked` (`projectedAura 60`, `auraDelta 0`).
- **Root cause:** `legalWireTiles` excludes the tiles of alive units at their **current** positions. It does not exclude the actor's **projected** position after earlier queued steps. `evalStep` rejects a `WIRE` tile equal to the projected actor position, so the default can land on a tile that the queue itself will make occupied.
- **Why it matters:** "Done means" asks for a sensible default chokepoint between the actor and the nearest alive foe, and the guide's live check opens `WIRE` right after queueing `1: IAIDO [A]`. Accepting the default in that flow loses the `WIRE`. `WIRE` alone from idle (default `(2,3)`) and `MOVE [2,2]` then `WIRE` both work, and so does `IAIDO` then `WIRE` when the player taps another tile such as `(3,2)`.
- **Fix direction (for EA):** choose the default, and list legal tiles, against the projected state (projected actor position and earlier queued moves), so the pre-selected tile is valid for the queued order. Add a test for `IAIDO [A]` then default `WIRE`: the preview stays valid with `auraDelta -20`, and playback executes the `WIRE`. Keep the step within the `400` cap.

## 7. Non-blocking Notes

- Both foe cards show the name "Ronin" (carried from H3).
- The chip text is `9px`, small but legible (carried from H3 v2).

## 8. Sign-off

**`NOT OK`** on M1. Everything else passes: kit integrity, trial tree, blobs, size, pins, gates, smokes, touch sizes and the other live flows. Engine Architect should fix M1 in a v2 kit and send it back for review.
