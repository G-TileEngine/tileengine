# Step H3b r1 Post-Merge Check (PR #205)

**Verdict: `PASS`**

- **Checked:** 2026-12-24 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge commit on `origin/main`:** `498246fb3aa493d74bafb52b1aabf89507461ddc` (Merge PR #205: Step H3b r1)
- **Parents:** `283995eeba97dfbeb5918b4ab3e6bdde866d1103` + `c85501f5be281e3dc864073d6aad1b7ef4589bed`
- **Tree:** `89bf4979cad37314e87f2af86d09116d671cd3fe` (matches the reviewed branch tip tree)

## 1. Git State

- `origin/main` HEAD is `498246fb...`, with the two parents above and tree `89bf4979...`.
- `git diff c85501f5... 498246fb...` is empty (`0` lines).
- `origin/gh-pages` is still `07eff41d73a2a161953abb200985a528392bbe6f` (untouched).
- Merge vs `283995ee`: the 8 Files-table paths plus the 3 handback files.
- **Files table, 8/8 blobs match the locked v2 kit review:**
  - `tests/FLOOR`: `6ad20cc130f59996215bed2357cb534ed56700a2`
  - `tests/runtime/h3b-wire-tile-layer.test.ts`: `ffeb37c111ae4e52a4d9e28e38d5fe57eece13a0`
  - `tools/play-stage/combat-demo.ts`: `c52864ee7d37f0518a7252bdb94ab3355574adbe`
  - `tools/play-stage/combat-hud-model.ts`: `5714c19ea5ec64526046e899fc8a367e715ed629`
  - `tools/play-stage/combat-hud.ts`: `0ca7876d1fe4b6d7618d6ffb3ce4b06c30e0a35e`
  - `tools/play-stage/combat-queue.ts`: `1143c7515f01d0436251a281fca4c6f65d3cc1e8`
  - `tools/play-stage/page.ts`: `10ecdcc1088c5920e4bd52cb3e5f1f277a304475`
  - `tools/play-stage/stage-frame.ts`: `1105d57ce776624a1a918c64567da3fc1d33c9cf`
- **Step size:** `step-size: 348 changed lines (+306 -42)` against `283995ee`.
- **Permanent pins, 6/6 unchanged:** `tools/art-bake/body.ts` `4977e22c...`, `src/types/core-types.ts` sha256 `897d51db...`, b2s `SHA256SUMS` sha256 `cb9e37b4...` (`4/4 OK`), `.dependency-cruiser.cjs` `6fa4688e...`, `package.json` `6c78dd73...`, `scripts/check-law.sh` `31fad1cf...`. `package-lock.json` unchanged.
- **Untouched trees, 0 diff vs `283995ee`:** `src/core/`, `src/sim/`, `src/rules/`, `src/types/`, `src/editor/`, `src/art/`, `tools/maker/`, `tools/export/`, `docs/`.
- **Handback:** `handback/step-h3b/r1/` has exactly `HANDBACK.md`, `changed-files.txt`, `stat.txt`. `node tools/checks/box-paths.ts` gives `box-paths PASS`, raw grep `0` hits, `handback-paths.py` gives `handback paths: 0 hits`.
- **Locked QA docs untouched, mode `444`:** `step-h3b-r1-kit-review.md` `e6052991...`, `step-h3b-r1-v2-kit-review.md` `92e11b90...`, `step-h3b-r1-review.md` `7b10380b...`.

## 2. Automated Gates and Smokes

- `npm ci`: exit `0`.
- `npm run green`: exit `0`, `1581 pass, 0 fail`, `FLOOR 1581`, `typecheck` OK, `typecheck:tools` OK, `eslint --max-warnings 0` OK, `depcruise` 0 violations (`204` modules, `577` deps), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit `0`, no output.
- b2s smokes, run one after another:
  - Requested run on `5961`, `5962`, `5963`: `5961` failed with `FAIL 11 a zoom walk reallocates nothing @390 ... 2D canvas resizes 4`, `SMOKE FAIL` (`36 ok`). `5962` and `5963` passed (`37 ok`, `SMOKE PASS`).
  - Four further runs, one after another, on `5964`, `5965`, `5966`, `5967`: `4/4` exit `0`, `37 ok`, `0 FAIL`, `SMOKE PASS`.
  - Reading: check 11 is a maker Test / GL zoom-walk check in the pinned b2s smoke, which never opens `preset=combat-demo`. H3b changes only `tools/play-stage/` combat files, tests and FLOOR. The same check 11 `2D canvas resizes 4` failure was seen and cleared by reruns in the H2 post-merge check. With `6/7` runs clean, this looks like a load-dependent flake, not an H3b regression. Worth watching if it recurs.

## 3. Live Headless Chrome on Merged `main` (touch on, unmodified build)

Same results on `360×800` DPR 3 and `390×844` DPR 3.

- **M1 flow:**
  1. `IAIDO`, then target `A`: ribbon `1: IAIDO [A]`.
  2. `WIRE`: the layer opens with `15` visible buttons, the gold anchor is on `(2,3)`, Aura `40` with `-20`.
  3. Tap `(3,3)`: the anchor stays on `(2,3)` (checked visually).
  4. `SET WIRE > QUEUE`: ribbon `1: IAIDO [A] > 2: WIRE [TILE]`, Aura stays `40` with `-20`.
  5. `READY`: `IAIDO` hits `A` for `-45`, then `WIRE SET!` and the horizontal tripwire on `(2,3)`. Aura ends at `40`.
- **4-chip mixed ribbon** (`1: IAIDO [A] > 2: WIRE [TILE] > 3: MOVE [2,2] > 4: MOVE [1,1]`): `12` visible buttons, chips `76.0×44.0`, smallest button `44.0×44.0`, `0` overlap, `0` overflow, no ribbon scroll (`scrollWidth` = `clientWidth`), chips unclipped. `READY` ends at Aura `40`.
- **HUD during playback:** over the 18 rAF frames of `READY`, all `47` visible HUD elements moved **`0.000 px`**.
- **Direct tile-tap `MOVE`:** tapping `(4,2)` queues `1: MOVE [4,2]` at `0` Aura (`9` buttons, min `44`), and `READY` walks Arbiter there (checked visually).
- **`?readonly=1`:** `END` and the 4 skills are disabled and dimmed (opacity `0.45`). The `WIRE` layer does not open, and a tile tap queues nothing.
- **`?preset=roam-demo`:** `#combat-hud` absent, D-pad 4 buttons `44×44`, East tap moves Arbiter one tile east.
- **PNG pixels:** `leftGutterPx = 0`, `rightGutterPx = 0`, `bottomBgRows = 0` on all `30` captured shots.
- **Errors:** `0` console or page errors and `0` `readPixels` calls in every run.
- **Inline visual inspection:** M1 open, `(3,3)` tap, queued and playback frames on both viewports; 4-chip ribbon; `MOVE` played; readonly; roam before and after East. Units, HP bars, highlights, the gold anchor on `(2,3)`, the cyan tripwire, chips and skill dock render cleanly and unclipped.

## 4. Result

**`PASS`**: merged `main` `498246fb` is identical to the reviewed tip `c85501f5`, and all post-merge checks pass. The single b2s check 11 failure did not reproduce in 6 later runs.
