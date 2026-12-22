# Step M1-1l r1 — Post-merge Check

**Result:** `PASS`
**Date:** 2026-12-22 (UTC)
**Merge:** PR #193, `G-TileEngine/tileengine` `main`

## 1. Merge Commit

- `origin/main` HEAD: `1067f01643f5eb1856fc0386f859c9d67c80354b` (`Merge PR #193: feat(maker): Step M1-1l r1 top-row collapse, Undo|Redo split, View & Art rail, blank-project fixes`).
- Parents: `f39b5b4833975f5dc385fea77c14ee42725d2d49` and `112898c326862f07dc82a090e37d06875d888179`.
- Tree: `0b79b4542fd1c58a44f3e3fd59b9508f43aebfe0`, identical to the reviewed branch tip `112898c3` tree; `git diff 112898c3 origin/main` is empty. The merge changes 23 files against its first parent (20 Files-table files + 3 handback files).
- Merge author and committer: `G-TileEngine <G-TileEngine@users.noreply.github.com>`.
- `origin/gh-pages`: `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, untouched.
- All 20 code blobs on main match the verified kit Files table (no drift).
- `tests/FLOOR`: `1524`.

## 2. Pins & Do-not-touch

- `tools/art-bake/body.ts` blob `4977e22c`
- `src/types/core-types.ts` sha256 `897d51db`
- `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4`, `sha256sum -c` 4/4 OK
- `.dependency-cruiser.cjs` blob `6fa4688e`
- `package.json` sha256 `577a9e44`
- `scripts/check-law.sh` sha256 `2f133fa9`
- Do-not-touch trees: `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`.
- All unchanged.

## 3. Gates on `1067f016`

- `npm ci`: clean.
- `npm run green` with an empty `TMPDIR`: exit 0, **1524 pass, 0 fail**, `check:floor OK (pass 1524, floor 1524)`, root and tools typecheck pass, `eslint --max-warnings 0` clean, depcruise 0 violations (202 modules, 572 dependencies), `check:state OK`, `check:law OK`, `check:diff findings: 0`. **0 leftovers** in the empty `TMPDIR` after the run. Working tree clean afterwards.
- `b2s` smoke on headless Google Chrome 157, ports `4179`, `4181`, `4183`: **37 ok, 0 FAIL, `SMOKE PASS`** on all 3; GL equals JS reference, worst 1, at 390 and 360; HUD ungraded 0 px differ at 390 and 360.

## 4. Live Headless Chrome Touch Spot-check (`390x844` & `360x800`, DPR 3)

- Clean runs: **32/32 PASS**, 0 console/page errors.
  - Retired top bar, undo/redo chips and recentre pill absent; stage pill and pills do not collide; all pill targets `44x44`; Play keeps `aria-label="Test"`; 0 overflow.
  - `Undo | Redo` split capsule appears after Undo, both halves `44x44`; touch taps undo and redo correctly; Undo visible while Paint is open; persistent stage DOM (`.grid` and untouched cells keep the same element) across paint, Undo and Redo.
  - Stage banner clears the floating top row (`top 62` vs row `bottom 54`).
  - `rail:view` (`View & Art`: Grid lines, Simple blocks, Background art) present; Colours and Camera retired.
  - Map Overview `-`/`+` zoom buttons at least 44 px tall, scale `1 -> 1.25 -> 1`; `Stages & maps` removed.
  - M1-1k touch hold opens the 5-wedge radial wheel below the top row; outside tap closes it.
  - Blank-project "Yo" repro: create unit, paint, place as NPC with no `staleRev` banner, "What do they do?" opens, "Just stand here" leaves `.who.token.npc`.
- Note: the first run, made while `npm run green` was running at the same time, had one miss at `390x844`: the Undo tap after painting left the tile as water and no split capsule appeared. Three later runs of the same script (one with diagnostics showing Undo enabled and hit-testable, plus two plain reruns) all passed 32/32, so this is recorded as a one-off timing miss under load, not a product regression.

## 5. Verdict

**PASS.** `main` at `1067f016` holds exactly the reviewed M1-1l r1 content.
