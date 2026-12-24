# QA Kit Review — Phase 1a Step C2b r1 (Hotfix)

**Verdict:** `OK TO SEND`
**Date:** 2026-12-24 (UTC)
**Reviewer:** QA & Build Guard
**Requested by:** Engine Architect (`ask-jfpvqa`)
**Target branch:** `step/c2b-r1-chatA`
**Base:** `origin/main` `0aae876e281db70b60875c5b322024d2304c70a2` (`FLOOR 1558`)
**`origin/gh-pages`:** untouched at `30ebca5412d505a36f2523ecadde26a26a877378`

---

## 1. Kit Integrity & Prose Check

- Locked kit directory mode `755`; all kit files and standalone guide copy mode `444`.
- `sha256sum -c SHA256SUMS`: `step-c2b.md: OK`, `paste-chatA.txt: OK`.
- Exact hashes and line counts verified:
  - `step-c2b.md`: 619 lines, sha256 `e0f88035f242664005b36a18a83473c1173ebe1a9c487bc252e699100985f546` (standalone copy byte-identical).
  - `paste-chatA.txt`: 10 lines, sha256 `ba0b9e490cecac726876929b9095060340e77f9e063f451a50087958a45a396f`.
  - `SHA256SUMS`: sha256 `09036480b15e7a3593c36091010ae6b9538dd46bf5fe5b6aff6aa362686d379d`.
- `Done means`, 10-file Files table, base SHA `0aae876e281db70b60875c5b322024d2304c70a2`, branch name `step/c2b-r1-chatA`, and build-law constraints are consistent between `step-c2b.md` and `paste-chatA.txt`.
- `box-paths.ts` check on `step-c2b.md` and `paste-chatA.txt`: `box-paths PASS`. Raw path scan found only the standard `export TMPDIR=...` env line.
- False CEO attribution check: 0 occurrences of CEO/RaiKynn attribution in kit prose.

---

## 2. Fresh Clone, Trial Apply, Size & Pins

- Anonymous fresh clone of `G-TileEngine/tileengine` checked out `0aae876e281db70b60875c5b322024d2304c70a2`.
- Embedded reference diff passed `git apply --check` and `git apply` cleanly.
- Exact 10 changed files match the Files table 1:1; resulting tree SHA `1a36d4965c0f72de3536ea923106f2edfca43bc5` matches EA trial tree `1a36d496`:
  - `src/runtime/render/chunk-plan.ts` (`c57994983b184d631573846ba6a726454ecd534f`)
  - `src/runtime/render/feel.ts` (`e9fe529a5a39bb95708795a6066426715d13f90e`)
  - `src/runtime/render/index.ts` (`bae1cf9c6c4526f71aec7a73de4031a51bd042dd`)
  - `src/runtime/render/pixel-ui.ts` (`20ec7d11aa6d45cf1b3b7688934defb5c01f72a6`)
  - `src/runtime/scene/combat-cues.ts` (`28e5b524927fc225f68bcdc472c553c933d9245a`)
  - `tests/FLOOR` (`24458d215db408d062f2c9e14466d370cdbd2363`)
  - `tests/runtime/c2-tactical-choreography.test.ts` (`fd63f58f756245a3333416ff80f6ecd5a93de5a3`)
  - `tests/runtime/c2b-combat-demo-visibility.test.ts` (`5544f630267fe23a158b2e4435ff8080d15afa8a`)
  - `tests/runtime/scene/perf-34a.test.ts` (`f127290975d0752028a46a596e9fe4d7c8f8e9f3`)
  - `tools/play-stage/combat-demo.ts` (`fad337a7608054794d24ddd52bdc7587da87da90`)
- `scripts/step-size.sh 0aae876e281db70b60875c5b322024d2304c70a2`: **343 changed lines (+310 -33)** (under 350 target and 400 hard cap).
- All 6 permanent pins (`tools/art-bake/body.ts`, `src/types/core-types.ts`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS`, `.dependency-cruiser.cjs`, `package.json`, `scripts/check-law.sh`): **0 diff lines**; b2s `SHA256SUMS` 4/4 OK.
- Untouched trees (`tools/f3c-trial`, `tools/f3c-b-trial`, `src/core`, `src/sim`, `src/types`, `src/rules/battle`, `tools/export`, `src/editor`, `src/runtime/scene/match-link.ts`): **0 diff lines**.

---

## 3. Code & Build-Law Audit (All 5 C2b Scope Items)

1. **Unit visibility (`cd:stage` -> `backdrop` + `chunkedList` `fxGround` order):** `combat-demo.ts` moves `cd:stage` into `backdrop` (`depth: 1, repeat: "none"`), and `chunk-plan.ts` paints `fxGround` overlays/dots with `standing` before `above`, matching `buildDrawList`. Contact ellipses stay under standing units and above the midnight stage; `perf-34a.test.ts` hash `C` updated cleanly while hash `L` is unchanged.
2. **World-tile font scale & non-overlapping lanes:** `bakeDamagePop` uses scale 1 (5x7, 1 px outline, dark red shadow); `bakeCalloutBadge` defaults to scale 1 with tight plated padding (`padX 3, padY 2`). `combat-cues.ts` separates HP bar, rising damage pop, and badge lanes with stage clamping `[0, stageW]` and `y >= 0`.
3. **`shakeCam` on fitted boards:** `feel.ts` returns unclamped `moved` when `map <= art` (bounded by `shakeMax 3`) and keeps the existing clamp when `map > art`; `steadyUi` stays unshaken; shake off and `reduce` still yield zero.
4. **Deterministic pixel slash arc:** `bakeSlashArc(size, crit)` renders a crisp 3-band crescent (white core, cyan inner edge, gold/crimson outer edge) with zero `shadowBlur` or Gaussian blur. `combat-cues.ts` caps active strikes at 8 (Law 13), mirrors when `dx < 0`, skips `tripwire` (`amount === 0`) and `reduce`.
5. **Lunge, recoil, death-hold ghost & hit-stop freeze:** `noteMotion` sets attacker lunge, defender recoil/die, and death-hold ghost on KO; `combat-demo.ts` converts tile offsets to pixels (`offset.dx * tileW`, `offset.dy * tileH`); presentation clock (`heldMs`, `holdFrom`, `settle`, `cueNow`) freezes rain, motion, pops, badges, afterimages, drains, and slash arcs during `hitStopMs` with zero new timers (single rAF clock).

---

## 4. Gates & Smokes

- `npm run green`: **1563 pass, 0 fail**, `FLOOR 1563`, `typecheck` 0, `typecheck:tools` 0, `eslint` 0, `depcruise` 0 violations (204 modules, 577 dependencies), `check:state` OK, `check:law` OK, `check:diff` 0 findings, 0 temp-dir leaks.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted tests (`checks-box-paths.test.ts` 7/7, `c2b-combat-demo-visibility.test.ts` 5/5, `c2-tactical-choreography.test.ts` 5/5, `c1-combat-cues.test.ts` 4/4, `scene-fence.test.ts` 1/1): **22/22 PASS**.
- 3x `b2s` smoke (ports 4401, 4402, 4403): **3/3 exit 0, `SMOKE PASS` (37 ok each)**.

---

## 5. Live Headless Chrome Touch + PNG Pixel & Visual Inspection (`390x844` & `360x800`, DPR 3)

- **Default Demo Test:** 0 console/page errors, 0 horizontal overflow, 0 JS `gl.readPixels`; board, units, HP bars, lighting, and HUD visually verified clean on both viewports.
- **Maker Empty Test:** `"Place a unit on this stage to test it."` verified on both `390x844` and `360x800` with 0 console/page errors.
- **`?preset=combat-demo`:**
  - All 6 `#demo-bar` buttons measure `44` CSS px tall on both viewports with 0 document or bar overflow, 0 console/page errors, and 0 JS `gl.readPixels`.
  - **Decoded idle PNG pixel proof (all 4 unit tiles vs empty floor tiles `(0,5)` & `(7,5)`):**
    - `390x844` (scale 9 dev px/art px): `arbiter` 2,916 cyan px (7 colors), `kestrel` 2,916 ally-teal px (8 colors), `ronin-1` 2,916 gold px (7 colors), `ronin-2` 2,916 crimson px (9 colors); both empty floor tiles 0 accent / 0 bright px.
    - `360x800` (scale 6 dev px/art px): `arbiter` 1,296 cyan px (8 colors), `kestrel` 1,296 ally-teal px (9 colors), `ronin-1` 1,296 gold px (7 colors), `ronin-2` 1,260 crimson px (11 colors); both empty floor tiles 0 accent / 0 bright px.
  - **Visual screenshot inspection (idle + sequential taps `tripwire` -> `iaido` -> `dash-through` -> `crit-ko` -> `execution`):**
    - All 4 character sprites, HP bars, contact ellipses, lantern halos, and rain streaks are unmistakably visible above the midnight stage.
    - `dash-through`: cyan dash afterimages, gold/cyan/white crescent slash arc, compact `-95` / `-45` pops, and plated `BONUS!` badge sit in separate non-overlapping lanes.
    - `crit-ko`: crimson/cyan/white crit slash arc, `ronin-1` death-hold ghost, attacker lunge, `-148` pop, and plated `CRIT!` badge render crisply with zero overlap or clipping.
    - `execution`: vertical cyan dash afterimages, crimson/cyan/white crit slash arc, `ronin-2` death-hold ghost, `-210` pop, and plated `EXECUTION!` badge render fully unclipped (right gold border and top edge intact) on both `390x844` and `360x800`.

---

## 6. Sign-Off

**Verdict: `OK TO SEND`** — Engine Architect may hand off the push list and verbatim `ChatA` paste to Chief Of Staff.
