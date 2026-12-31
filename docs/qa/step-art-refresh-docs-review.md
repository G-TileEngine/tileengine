# Art Refresh Docs Review — Phase 1c.4 v6 docs amendment

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-31 (Europe/London)
- **Docs:** art-refresh-docs-v1/, compared with the v5 amendment a2-1m-docs-v1/ that QA passed earlier
- **Base:** cda897a083d768be206dfd959625ea4faae3da26
- **Method:** fresh anonymous clone, docs-only review, recomputed diff. Lint and Roll 4 were called directly on the existing fixtures; no build was run.

## Verdict

- **Docs: NEEDS REWORK**

Four must-fixes, listed below.

## Must-fixes

### M1. ART-R6 drops phone rows for a change in src/art

- **Repro:** Read plan lines 34 and 68, and checklist lines 13, 48 and 50. All say A2-1n needs no phone rows. Plan line 34 edits `src/art/recipe-lint.ts` lines 254–256 and `src/art/debug-panels.ts` lines 164–170. Plan line 33 (SB-1r) requires phone rows if a slice edits `src/art`, and checklist line 41 requires them for A2-1m because it edits `src/art`. Both files are reachable from play-stage: `tools/play-stage/page.ts` → `board.ts` → `placed-source.ts` → `recipe-objects.ts` → `src/art/index.ts` → `recipe-lint.ts` / `debug-panels.ts`.
- **Fix:** Rewrite ART-R6 and every A2-1n entry in both docs to require either phone rows for A2-1n, or a gate proving that the play-stage build output (`node tools/play-stage/build.ts`) is byte-identical to its base, as in the A2-1k practice. The existing headless Roll 4 timing check can stay as an additional check.

### M2. AR-1c changes the demo map without phone rows or a visual check

- **Repro:** Read plan line 41 and checklist lines 20 and 53. AR-1c replaces `moss-crate@1` on the demo map with `moss-crate@2`, which changes demo-map pixels. None of these lines requires phone rows or a visual check. The general visual gate on checklist line 54 applies only to UI slices, and AR-1c is marked Non-UI.
- **Fix:** Add to plan line 41 and checklist lines 20 and 53: phone rows, and a QA visual check of the demo map before and after the swap.

### M3. AR-1a and AR-1b ship new art without a visual check

- **Repro:** Read plan lines 35–36 and checklist lines 14–15 and 51–52. The only quality gates for Pagoda and Kasuga are lint 100 and Roll 4 4/4 keepers. There is no visual check for either, and checklist line 54 covers only UI slices.
- **Fix:** Add a QA visual check of the base bake and its four Roll 4 variants at 1× and 4× to the plan and checklist entries for AR-1a and AR-1b.

### M4. SB-1b is merged but not ticked

- **Repro:** Checklist line 11 is still `- [ ] **SB-1b**`. On cda897a0, `50d320f4522e1f74e73945f49b7b2c3a33940519` is "Merge PR #243: Phase 1c.4 SB-1b r2: Roll 4 Variants strip" and is an ancestor of main. `tests/FLOOR` at that merge and at cda897a0 is 1769.
- **Fix:** Tick checklist line 11 and record "merged PR #243 `50d320f4`, `FLOOR` 1769".

## 1. Integrity and base

| Check | Result |
| --- | --- |
| Folder art-refresh-docs-v1/ | folder 755, all files 444 |
| phase-1c4-slice-plan.md | 83 lines, sha256 da16cff855b068c18a2c37fc689b6afef04e8f171fa02fdf05fd6ab3139bcd1d — matches claim |
| phase-1c4-checklist.md | 55 lines, sha256 743418fdfff78e8d861e69e0ac2092849f54f4d85c98977b39bf18209a0f12d3 — matches claim |
| SHA256SUMS | sha256 f482397a6cf49bd719182d0812444188cd6cab67b5497fbee5a61a49f1c6f7a0 — matches claim; both files OK |
| origin/main | cda897a083d768be206dfd959625ea4faae3da26, confirmed with ls-remote — matches base |
| Box paths in the two docs | node tools/checks/box-paths.ts: PASS; raw search: 0 hits |

**Landed since 0182e5f7048857911dc25feb81d9658717b916a3:** two commits, both docs only.

| Commit | Time (Europe/London) | Change |
| --- | --- | --- |
| 0518b1905fb279ab67fcde307d69200d8c6cd715 (parent 0182e5f7) | 2026-12-30 23:56 | `docs(qa): SB-1b r2 post-merge PASS`: adds docs/qa/step-sb-1b-r2-post-merge.md, 139 lines |
| cda897a083d768be206dfd959625ea4faae3da26 (parent 0518b190) | 2026-12-31 00:25 | `docs(art): recipe authoring guide r2 (Roll 4 gate, when, mirror, selout)`: docs/maker/art/recipe-authoring-guide.md, +23 −13 |

Both docs on main were last changed at f6c96fa7e0d5c0d7a9c1345f27c6a3f38f7267fa. They are byte-identical to the previously passed a2-1m-docs-v1/: plan sha256 85316182c502dac70c79c179b54b8d7ecc47309c8aeb9c0165986f4516ccb708, checklist sha256 c91d6c232c322fe5a2ca56fc9aa0db720156d2e66dd6c6e2d70cac8201e63312. Main holds the previously passed v5 docs, nothing newer.

**Recomputed diff against cda897a0:** plan +23 −12, checklist +18 −3, total +41 −15. EA's art-refresh-docs-v1.diff (sha256 89e1763f9ac932169e7f08f1abc3c1a1c972d4b565b4a826c8c9a1cdb3189985) has exactly the same added and removed lines per file; only the diff wrapper and ordering differ. No whitespace errors.

## 2. Docs amendment (art-refresh-docs-v1/)

**Order and numbering.**

| v5 | v6 | Slice | Depends on |
| --- | --- | --- | --- |
| 1–6 | 1–6 | A4-1, SB-1a, SB-1a2, A2-1k, SB-1b, SB-1r | unchanged |
| — | 7 | A2-1n | SB-1r merged (order only) |
| — | 8 | AR-1a | A2-1n merged |
| — | 9 | AR-1b | AR-1a |
| 7 | 10 | SB-1b1 | SB-1b |
| 8 | 11 | SB-1b2 | SB-1b1, SB-1r |
| 9 | 12 | SB-1c | SB-1b2, shipped `lintRecipe` & macros |
| 10 | 13 | A2-1m | SB-1c merged; CN-039 and project-format r49 landed on main |
| — | 14 | AR-1c | A2-1m merged; UX's redo delivered |
| 11 | 15 | A4-2 | A4-1 |
| 12 | 16 | A5-1 | A4-2, SB-1c |
| 13 | 17 | A5-2 | A5-1 |
| 14 | 18 | A5-3 | A5-2 |

The plan (lines 28–45) and checklist (lines 7–24) list the same 18 slices in the same order, and the checklist states the same dependencies for the four new slices. Both are labelled v6, 18 slices (plan lines 3, 7 and 9; checklist lines 3 and 5). Existing slices changed only their row numbers. Cross-references use slice ids. No stale count or row reference remains. Every new dependency points to an earlier slice.

**Checkpoints** (plan lines 76–83) are unchanged and remain in chronological order. They do not contradict the new rows; there is simply no new checkpoint for them (note 1). The A2-1k checkpoint refers to "shipped v2 starter recipe" without naming `stone-lantern@1`.

### Rulings and sources

All six rulings are labelled as EA rulings in both docs: plan lines 63–68 and checklist lines 43–48. Their text is identical between the two docs. None is attributed to the CEO.

| Ruling | Source | Result |
| --- | --- | --- |
| ART-R1: section 7 is a code bug, as DSK ruled | DSK's message to Chief Of Staff on 2026-12-31: "The §7 gap is a code bug, so please slot it." DSK's guide r2, docs/maker/art/recipe-authoring-guide.md lines 153 and 157. UX's lantern-crate-roll4-v2/note.md. | Faithful. CoS asked EA (ask nhzlsf) to slot it with the art refresh. Spec: docs/maker/ai-blindfold-gauntlet-lint-macros.md line 87 and docs/maker/ai-blindfold-gauntlet-bg1a-amendment-v2.md line 64. |
| ART-R2: retire `stone-lantern@1` from starters, keep the fixture | CoS ask ddfhpt left open whether `stone-lantern@1` is retired or kept as a test fixture. | EA's decision on that open question. Cited lines match cda897a0: m1-1e-starter.test.ts line 37, f3b-pack.test.ts line 48 (count 20), a2-1k-roll4-vary.test.ts lines 136–137. |
| ART-R3: `moss-crate@1` stays the v1 golden; `@2` takes the demo placement | Same CoS ask, which left open how to handle `moss-crate@1` and its goldens. | EA's decision. The cited placement tests reference `moss-crate-1` or `moss-crate@1`. Note that `moss-crate-1` is the map object id (see note 3). |
| ART-R4: `fillRatio` stays warn-only | CoS ask bo3bgb asked EA to rule whether `fillRatio` should exempt tile-filling props or "should stay a warn-only rule that authors can accept." | Faithful to the request EA was given. `src/art/recipe-lint.ts` line 350 makes `fillRatio` a warn. naive/stone-bridge.json uses the `wall` role and currently has a `fillRatio` warning. |
| ART-R5: one data slice per starter, two one-op-per-line copies | CoS ddfhpt: slot the art refresh into the plan. A2-1k precedent 4ed219e shipped two copies. | EA's sizing decision. The one-op-per-line copies in ea102-lantern-refresh/ are 140 lines (Pagoda) and 136 lines (Kasuga), and parse to the same JSON as the UX sources. Two copies of each lantern alone are 280 and 272 lines. |
| ART-R6: no phone rows | EA's own ruling, which says QA may challenge it. | Wrong waiver; see M1. |

### ART-R4

ART-R4 is **EA's decision, not the CEO's**. Chief Of Staff asked Engine Architect to make this ruling. The CEO only remarked on the crate's appearance: "The crate itself seems to have downgraded through". He did not discuss `fillRatio`, scores or shipping with warnings.

The docs label ART-R4 correctly as an EA ruling. **Flag:** it is written as a general art-quality policy for any "tile-filling prop", and the checklist already ticks it as settled. Allowing lower-scoring art to ship affects the look of the game, which the CEO art-directs. Recommend either limiting ART-R4 to `moss-crate@2` until the CEO confirms the general rule, or asking the CEO to confirm it. This is a flag, not a separate must-fix, because the attribution itself is accurate.

The score 76 is the current score of `moss-crate@1`, which has two warnings, `fillRatio` and `footGap`. UX's redo in moss-crate-v2b/ fixes `footGap` and scores 88 with only the `fillRatio` warning. Its four variants are keepers. It is therefore true that the `fillRatio` warning does not affect keepers, but a crate accepted only for `fillRatio` should score 88 (note 2).

### ART-R6

At cda897a0:

- Lint's role rule is in `src/art/recipe-lint.ts` lines 254–256. For v2 it collects each op's role and calls `gateReadability1x(px, attr, { roles })` only when some role is in `READ_ROLES`; v1 also runs the gate.
- The Roll 4 gate is `rollVariants` in `src/art/debug-panels.ts` lines 159–172. Line 168 calls `gateReadability1x(seen.baked, seen.attribution)` without roles, and line 170 sets `keeper: health.ok && read.pass`.
- The shared helper must therefore edit `src/art`, and cannot live in `tools/`: `.dependency-cruiser.cjs` line 21 forbids imports from `src` to `tools`. It does not stay in tools/ only.
- Both files are in the static play-stage import graph through `src/art/index.ts`. The previous A2-1k build review (docs/qa/step-a2-1k-r1-build-review.md line 91) recorded that the play-stage build actually emitted a changed `src/art/debug-panels.js`.

It is true that the UI calls `rollVariants` on the Roll 4 button press (tools/maker/sketchbook-roll.ts). That does not make the change exempt. ART-R6 contradicts the standing rule. See M1.

### CEO statements

The CEO prompted the art rework through feedback and chose to keep both lanterns. I found no CEO message that explicitly approves the whole art-refresh plan, A2-1n, or ART-R1–R6. His messages to Chief Of Staff (Europe/London):

- 2026-12-30 20:30, agreeing to the comparison of Stone Lantern and Moss Crate after SB-1b: "Okay lets do that."
- 2026-12-31 00:10, sending two reference images: "The stone lantern is very difficult to tell what it is from a design choice wise(sent two image reference). Your also right about the roof." and "The quality of the crate is still good, its just as you said; there is little to no varity. The moss remains in one small exact same area."
- 2026-12-31 00:22, to the question card "Which lantern should become the starter?": answered **"Keep both as separate props"**.
- Shortly after: "The lanterns are now 10x better. So now i am curious how we got what we originally did?"
- 2026-12-31 00:26: "The crate itself seems to have downgraded through".

Plan line 18, "The CEO chose to keep two new stone lanterns as separate starter props.", is supported by the card answer. Plan line 41, "the 21 px inset version the CEO rejected", is a reasonable reading of his downgrade comment, although he did not use the word "reject". Plan line 17 retains the earlier A2-1m attribution, which the previous review verified.

### Goldens and fixtures

- **Lantern:** AR-1a removes `stone-lantern@1` from the starters (demo copy and `tools/project/pack-template.ts`) and keeps `data/recipes/stone-lantern@1.json`, pinning its bytes. Correct. `stone-lantern@1` is on no demo map.
- **Crate:** AR-1c and ART-R3 keep `data/recipes/moss-crate@1.json` as the v1 golden fixture (`5c8bbaec…`). CRATE_32/48 and the A2-1c lift stay unchanged. Correct.
- **Demo map:** `tools/project/pack-template.ts` lines 85–89 place and pack `moss-crate@1`, and the demo map also stores `moss-crate-1` → `moss-crate@1`. AR-1c takes over that placement. Missing gates: M2.
- **A2-1n keeper flips:** I ran the current Roll 4 at seed 0 and tile 32, then applied lint's role rule to the same bakes. All listed changes reproduce:
  - hardened treasure-chest: lint 100; all four fail `weaponMerged` now and pass with lint's rule.
  - fail → pass: hardened knight, hardened dual-blade-rogue, naive dual-blade-rogue, naive tavern.
  - pass → fail: naive boss-monster, naive skeleton, naive slime; each fails lint `readability1x`.
  - naive knight stays a failure; its reasons change to `eyesMerged`, `weaponMerged`.
  - `stone-lantern@1`, `moss-crate@1`, Pagoda, Kasuga, and both crate v2 versions keep their keeper results.
- **Wording:** A2-1n separates the two. Plan line 34 lists the keeper flips and then says "All bake goldens byte-identical." EA's shorter summary, "All goldens stay byte-identical.", is narrower in the actual docs. Checklist line 49 lists keeper flips and line 50 lists bake goldens. This is acceptable.
- The golden lists for the new slices name the same existing goldens as A2-1m: v1 `moss-crate`, CRATE_32, CRATE_48, A2-1c lifted v2 == v1, `stone-lantern@1`, and all 24 BG-1a fixture bakes.

### Earlier notes and other changes

- **Fixed:** the old "no `CN-039`" wording. Plan line 56 now says "Colour rolls needed no change notice, and there is no `vary.materials`", and checklist line 36 says "colour rolls needed no change notice, and there is no `vary.materials`".
- **Fixed:** plan line 9 now says "This plan uses eighteen, each with target ≤350, hard cap 400:".
- **Other slices:** existing slice rows, visual checks and phone rows are unchanged, including A2-1m's visual check and phone rows. Checklist line 54 (every UI slice) and line 55 (schema, pins, dead buttons) are unchanged. No silent changes besides the unupdated SB-1b tick.
- **Ticks:** A4-1 PR #239 `edd7d762`, SB-1a PR #240 `23c4da5a`, SB-1a2 PR #241 `0375478d` and A2-1k PR #242 `e0a15bae` are correctly ticked and are on main. SB-1b is missing its tick (M4). The remaining unticked slices are not merged.

## Notes (non-blocking)

1. No checkpoint mentions A2-1n or the three art slices. The A2-1m checkpoint still says "ready for the Phase 1c.5 art", and AR-1c now comes after it. Optional: add checkpoints after AR-1b and AR-1c.
2. ART-R4 gives score 76 for a tile-filling prop. That is `moss-crate@1` with two warnings; UX's redo scores 88 with only `fillRatio`. Optionally write "for example 88 with one warning" or leave the number out.
3. AR-1c's updates concern placement tests. `moss-crate-1` in m1-1f-resize.test.ts line 77 and re1f-export-recipes.test.ts lines 49 and 67 is the map object id, so updating those tests to `@2` should mean checking the recipe reference, not necessarily renaming the object. The AR-1c kit should also include `tools/project/pack-template.ts` lines 85–89 and the demo map entry, which hardcode `moss-crate@1`.
4. AR-1c says the kit pins the redo's sha when UX delivers it. UX has since delivered moss-crate-v2b/, which can be named. A2-1n lists `moss-crate@2` as unchanged without saying which version; both versions currently give the same keeper result.
5. A2-1n says to compute roles once from the doc's ops and "skips the gate or passes `{ roles }`". This matches lint. Line 170, `keeper: health.ok && read.pass`, stays correct only if a skipped gate still yields a passing `read`; the kit should define that value.
6. Both status lines retain base 1b798218 and `tests/FLOOR` 1765. Current main is cda897a0 with FLOOR 1769. Refresh them together with M4.

## Summary

- **Docs: NEEDS REWORK.** The 18-slice order, dependencies, sources, attribution and golden wording are consistent. Before sending: restore phone rows or a byte-identical play-stage build gate for A2-1n, add phone rows and a visual check to AR-1c, add visual checks to AR-1a and AR-1b, and tick SB-1b PR #243.
