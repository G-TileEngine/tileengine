# Step M1-1l r1 — Independent QA Branch Review

**Verdict:** `OK TO OPEN PR & MERGE`
**Date:** 2026-12-22 (UTC)
**Branch:** `step/m1-1l-r1-chatA`

## 1. Git, Diff, Files & Handback Audit

- **Base:** `origin/main` `f39b5b4833975f5dc385fea77c14ee42725d2d49` (the M1-1l kit commit; a docs-only child of `b10091b0` adding only `docs/maker/steps/step-m1-1l.md` and `docs/qa/step-m1-1l-r1-kit-review.md`). Guide on main sha256 `9ef0e853a6bd9e40a57b639424c5a39e18800bee1a6b533bba9379b62e694e9e`; kit review on main sha256 `c823cffe21a9f3e843f1acaf7418cb900369e6f92143d9ffe3a78478f16fb89b`. Both match the locked kit.
- **`gh-pages`:** `origin/gh-pages` `081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b`, untouched.
- **Commits:** tip `112898c326862f07dc82a090e37d06875d888179` (tree `0b79b4542fd1c58a44f3e3fd59b9508f43aebfe0`, `docs(handback): step M1-1l r1`) → code head `a6071264400b7d6d0e0a763de153e09dfba5187c` (tree `a4de35de113b03525362b57764cffb0aec9c642d`, `feat(maker): step M1-1l r1 top-row collapse`) → parent `f39b5b48` (= merge-base with `origin/main`). Both commits: author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`.
- **Changed files:** 23 = 20 Files-table files + 3 handback files (`handback/step-m1-1l/r1/HANDBACK.md`, `changed-files.txt`, `stat.txt`). The handback commit touches only those 3 files.
- **Blob match:** **20/20 code blobs byte-identical** to the verified kit Files table (`641d5f5`, `0f94344`, `fca8cf8`, `413a566`, `8af967c`, `9e6d140`, `3d4b0cb`, `e833871`, `eb34c6a`, `556b31b`, `7ceb650`, `f08e52c`, `df3a5d9`, `6746b4c`, `758355e`, `f8733f5`, `94a4aba`, `5936cdb`, `b3827ee`, `3ed631a`). The base-to-code diff content is identical to the kit's embedded reference diff. **No drift.** The code tree differs from the EA trial tree `b3f07503` only because the branch is cut from the kit commit, which adds the two kit docs; the handback states this correctly.
- **Step size:** `scripts/step-size.sh f39b5b48` = **289 changed lines (+208 -81)**, 150-400 normal, under the 400 cap.
- **Handback:**
  - `HANDBACK.md`: 69 lines, sha256 `2c371cc12ed9a266c9132c6ecb41e71c08790c0e2ea464005c1af0761216c265`.
  - `changed-files.txt`: 20 lines, sha256 `f861d3b3daa437d740d465d755c0d694a9620426ff2f2e5aaea3e1e96ae32df8`; matches the real 20-file list.
  - `stat.txt`: 21 lines, sha256 `56d1aa60c53229c7203a53ff0cc587861c0ed06055b50d0601fa3e259f02c0af`; matches `git diff --stat` (20 files, +208 -81).
  - Claims (base, head, tree, 1524/0, floor 1524, tools tsc 0, check:diff 0, step-size 289, b2s 37 ok worst 1, HUD 0 px, pins, new-test sha256 `9de3e7c0…23f8`) are honest and reproduce. Every helper line reference resolves to the named code. The handback says its smoke used headless Chromium because its machine had no google-chrome; QA reran the smoke on Google Chrome 157 with the same result.
  - Box paths: `node tools/checks/box-paths.ts` → `box-paths PASS`; `handback-paths.py` → `handback paths: 0 hits`; raw grep hits are only the repo Maker file ending in `home.ts`, not box paths.
- **Build law:** diff adds no `requestAnimationFrame`, `setInterval`, `setTimeout` or chess code and no colour literals outside tokens; Maker UI and tests only; no `src/` change; all top-row and zoom targets `>= 44px` (live-verified); no scope creep beyond the Files table.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` sha256 `897d51db`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4`, `.dependency-cruiser.cjs` `6fa4688e`, `package.json` sha256 `577a9e44`, `scripts/check-law.sh` sha256 `2f133fa9`, `gh-pages` `081c9b94`.
- **Do-not-touch trees unchanged:** `tools/f3c-trial` `9ca3f329`, `tools/f3c-b-trial` `2f26cb95`, `src/core` `711040ec`, `src/sim` `c1c58bfc`, `tools/export` `16029b94`.

## 2. Independent Gate Rerun on `112898c3`

- `npm ci`: clean.
- `npm run green`: exit 0, **1524 pass, 0 fail**, `check:floor OK (pass 1524, floor 1524)`, root & tools typecheck 0, `eslint --max-warnings 0` clean, depcruise 0 violations (202 modules, 572 dependencies), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base f39b5b48)`.
- Standalone root `tsc --noEmit` exit 0; tools `tsc -p tools/tsconfig.json --noEmit` exit 0.
- `checks-box-paths.test.ts`: **7/7**. `m1-1l-chrome-cleanup.test.ts`: **5/5**.
- Empty-`TMPDIR` `npm test`: **1524 pass, 0 fail**, **0 leftovers**.
- `b2s` smoke on Google Chrome 157, ports `4179`, `4181`, `4183`: **37 ok, 0 FAIL, `SMOKE PASS`** on all 3; GL equals JS reference, worst 1, at 390 and 360; HUD ungraded 0 px differ at 390 and 360.

## 3. Live Headless Chrome Touch Verification (`390x844` & `360x800`, DPR 3)

**32/32 PASS, 0 FAIL, 0 console/page errors**, identical to the kit-review results:
- Retired `header.topbar`, `.undo-chip`, `.redo-chip`, `.recentre-pill` absent; `.stage-pill` and `.pills` do not collide (390: `159 < 186`, with split `138 < 140`; 360: `154 < 156`, with split `108 < 110`); pill targets `44x44`; Play keeps `aria-label="Test"`; 0 overflow.
- Undo visible while Paint is open; `.grid` and untouched cell nodes keep the same element reference across paint, Undo and Redo.
- `Undo | Redo` split capsule halves `44x44`; real touch taps undo (water → floor) and redo (floor → water).
- Injected `.banner` as first child of `.body.stage` starts at `top 62`, below the top row (`bottom 54`).
- Rail shows `lighting`, `rules`, `view` (`View & Art`: Grid lines, Simple blocks, Background art); `colours`/`camera` gone.
- Map Overview `-`/`+` (`69x44` @390, `59x44` @360) change the stage scale `1 -> 1.25 -> 1`; `Stages & maps` removed.
- M1-1k: touch hold opens the 5-wedge radial wheel, which stays open after lift and sits below the top row; outside tap closes it.
- Blank-project repro: Empty project, create unit "Yo", paint, close Paint, place "Yo" as NPC → no banner, "What do they do?" opens, "Just stand here" leaves `.who.token.npc` ("Y") with no banner.

## 4. Result

No must-fixes. **`OK TO OPEN PR & MERGE`** for `step/m1-1l-r1-chatA` at tip `112898c3`. Merge still needs the CEO's typed OK.
