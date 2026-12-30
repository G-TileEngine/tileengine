# Step A2-1m Docs Review — Phase 1c.4 v5 docs amendment

- **Reviewer:** QA & Build Guard
- **Date:** 2026-12-30 (Europe/London)
- **Docs:** a2-1m-docs-v1/, compared with the v4 amendment sb-1b-docs-v2/ that QA passed earlier
- **Source:** DSK's locked CN-039-art-recipe-edges-holes.md in cn-039-outline-holes/
- **Base:** d11e0a5fdbdab4ffbe036e382ff1cb255a49fb18
- **Method:** fresh anonymous clone, docs-only review, recomputed diff. No builds run.

## Verdict

- **Docs: OK TO SEND**

No must-fix.

## 1. Integrity and base

| Check | Result |
| --- | --- |
| Folder a2-1m-docs-v1/ | folder 755, all files 444 |
| phase-1c4-slice-plan.md | 72 lines, sha256 85316182c502dac70c79c179b54b8d7ecc47309c8aeb9c0165986f4516ccb708 — matches claim |
| phase-1c4-checklist.md | 40 lines, sha256 c91d6c232c322fe5a2ca56fc9aa0db720156d2e66dd6c6e2d70cac8201e63312 — matches claim |
| SHA256SUMS | sha256 2a71d5839c9e36f1561d1fc31a432027badb8a601636e32e9cbf48d61a0f5952 — matches claim; both files OK |
| CN-039-art-recipe-edges-holes.md | sha256 d0a7326eef8f920e031334a65ce69258b448de5afe5bde74a6ca66cb8f77ab2b — matches; all files in DSK's locked folder pass its SHA256SUMS |
| origin/main | d11e0a5fdbdab4ffbe036e382ff1cb255a49fb18, confirmed with ls-remote — matches base |
| Box paths in the two docs | node tools/checks/box-paths.ts: PASS; raw search: 0 hits |

**Landed since 1b798218acfa7abae6532481d38c87c2a3636a3e:** one commit, d11e0a5fdbdab4ffbe036e382ff1cb255a49fb18 (parent 1b798218), 2026-12-30 22:03 Europe/London, `docs(maker,qa): add step SB-1b r2 kit, kit reviews and Phase 1c.4 docs updates`. It changed 7 files, +1073 −17:

- docs/maker/phase-1c4-checklist.md
- docs/maker/phase-1c4-slice-plan.md
- docs/maker/steps/step-sb-1b.md
- docs/qa/step-sb-1b-r1-kit-review-v1.md
- docs/qa/step-sb-1b-r1-kit-review-v2.md
- docs/qa/step-sb-1b-r1-kit-review-v3.md
- docs/qa/step-sb-1b-r2-kit-review.md

No code landed. `tests/FLOOR` is still 1765.

Both main docs at d11e0a5f are byte-identical to the previously passed sb-1b-docs-v2/: plan sha256 cfd7c64db7cbd9d1fcd0953dbea38dd5e0abd8d3525afa0fe82a7d10dbd10c35, checklist sha256 efe051b301aa198c510ab773dd65af1f4a2a2f8aa93aa6c41fce9438a55d4d6d.

**Recomputed diff against d11e0a5f:** plan +12 −7, checklist +9 −3. EA's a2-1m-docs-v1.diff (sha256 b168c9fd2cdee83ed1cc943d264fae430d4e35cf6843a18674370c64982246f4) has exactly the same added and removed lines per file; only the file order and git header lines differ. It applies cleanly, with no whitespace errors.

## 2. Docs amendment (a2-1m-docs-v1/)

**Order and numbering.** A2-1m is plan row 10 (line 36), directly after row 9 SB-1c and before row 11 A4-2. Checklist line 16 puts it in the same position.

| Slice | v4 | v5 | Depends on (unchanged) |
| --- | --- | --- | --- |
| A4-2 | 10 | 11 | A4-1 |
| A5-1 | 11 | 12 | A4-2, SB-1c |
| A5-2 | 12 | 13 | A5-1 |
| A5-3 | 13 | 14 | A5-2 |

Those four rows changed only in the Order column. Plan rows 1–9 are unchanged. Both docs say v5, 14 slices (plan lines 3, 7 and 9; checklist lines 3 and 5). Each lists the same 14 slices in the same order. No remaining "thirteen" or "13 slices" count was found in either doc. Both docs refer to slices by id; the checkpoints also use ids and put A2-1m between SB-1c and A5-3 (plan lines 70–72). SB-2a remains row 1 of the separate Phase 1c.5 table. Existing numbered references elsewhere in the repo point to earlier rows whose numbers did not change, or are historical records.

**SB-1r phone rows.** Checklist line 12 now adds "phone rows if it edits `src/art`". This closes note 1 of the previous review and matches plan line 32.

### A2-1m against CN-039

| Plan claim (plan line 36 unless stated) | CN-039 | Result |
| --- | --- | --- |
| Thin strokes via the existing `capsule`; no new tree kind, no `stroke` role. Plan line 57: `capsule` with `r > 0` | line 4: no new SDF kind, no `stroke` role; line 31: no new SDF tree kind, no `stroke` role; lines 61 and 65: thin capsule | consistent; see note 2 |
| Flat `outline?` and `selout?` booleans, default `true`, on `put`, `rect`, `ellipse`, `stamp`, `place` and `shape`; not on `carve` or `base` | lines 21–22, 25, 27–28, 107 | match |
| `outline: false` stops the op's pixels seeding the outer outline through a separate mask, not `nolin` | lines 21, 58, 60 | match |
| `selout: false` exempts the op's pixels from sel-out and AO | lines 22, 70 | match |
| Doc-level `finish.holes` `"fill"` or `"open"`, default `"fill"`; `"open"` leaves enclosed holes transparent | lines 23, 76–82 | match |
| Optional, additive, no `formatVersion` bump (stays 2) | lines 6, 13 | match |
| Validator messages for both readers; cases added to `tests/fixtures/recipe-parity/cases.json` | lines 33–43, 110 | match; the parity file exists on d11e0a5f |
| No lint check changes | lines 86–91 | match |
| Fixture `pelican-bike@1`, UX's 36×32 v2, plus DSK's keyed variant `pelican-bike-cn039@1` | lines 4, 98 | match; the fixture is 36×32, formatVersion 2 |
| `holes: "open"` clears 70 outline px and the wheels become rings | line 96: **70** outline pixels cleared, 0 authored pixels changed; "The wheels become rings." | match |
| Adding `outline: false` on the frame, handlebars, crank and leg brings it to 94 px, with no authored pixel changed | line 97 names `frame_r`, `frame_b`, `frame_g`, `handlebars`, `crank`, `pelican_leg`; line 98: **94** outline pixels cleared, 0 authored pixels changed | match |

DSK's `pelican-bike-cn039@1.json` differs from UX's `pelican-bike@1.json` only by `finish.holes: "open"` and `outline: false` on those six ops. Comparing the supplied 1× PNGs: the before image equals UX's raw bake; the holes-only image clears 70 pixels, `outline: false` alone clears 46 (CN-039 line 97), and both together clear 94. Checklist line 36 repeats the 70 and 94 figures correctly.

**Numbers not stated in CN-039's text.** None of the A2-1m pixel figures differ from CN-039, but these other numbers are absent from it:

- The golden hash prefixes `5c8bbaec…`, `99ef690d…` and `97047142…` match the repository tests below.
- "pelican lint stays 100/100 unchanged" (plan line 71; checklist line 37) comes from the Editor & UX Designer's original test report. CN-039 line 91 says only that every check passes before and after and that `outlineDoubles` stays 0.
- The size estimate 280–360 and the 400-line split threshold are EA's planning figures.
- The 16-colour cap (plan line 56) is EA ruling A2-1m-R3.

These are listed so the sources are clear. See notes 1 and 2.

### Goldens on d11e0a5f

| Named golden | Where it exists on d11e0a5f |
| --- | --- |
| v1 `moss-crate` bake `5c8bbaec…` | `data/recipes/moss-crate@1.json`, formatVersion 1. `tests/art/a2-1c-finish.test.ts` line 8: `MOSS_SHA` = 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 |
| CRATE_32 `99ef690d…` | `tests/art/re1a-bake-core.test.ts` line 10: `CRATE_32_SHA` = 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88 |
| CRATE_48 `97047142…` | `tests/art/re1a-bake-core.test.ts` line 11: `CRATE_48_SHA` = 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984 |
| A2-1c lifted v2 == v1 | `tests/art/a2-1c-finish.test.ts` lines 33–43: `LIFTED`, test "A2-1c finish off: v2-lifted moss-crate, finish absent or all defaults off, stays byte-identical to v1 moss-crate@1" |
| `stone-lantern@1` | `data/recipes/stone-lantern@1.json` and the demo template copy; formatVersion 2. CN-039 line 60 explains the `nolin` rim requirement |
| 24 BG-1a fixture bakes | `tests/fixtures/bg-1a/`: 12 files in `hardened/` and 12 in `naive/` |
| hooded-mage and skeleton | `tests/fixtures/bg-1a/hardened/` and `naive/`, `hooded-mage.json` and `skeleton.json` |

All named fixtures exist. The crate identifiers in code carry the `_SHA` suffix. CN-039 line 100 lists `moss-crate@1`, `stone-lantern@1` and all 24 BG-1a fixtures; line 101 covers hooded-mage and skeleton. CRATE_32, CRATE_48 and the A2-1c lift are additional compatible baselines from the existing tests. The plan and checklist golden lists are identical (plan line 36, checklist line 38).

### Gates, size and dependencies

- QA visual check: plan line 36 and checklist line 36, pelican before/after.
- Phone rows: plan line 36 ("Phone rows, because it edits `src/art`.") and checklist line 37.
- Dependency gate: checklist line 37 requires `npx depcruise --config .dependency-cruiser.cjs src tools` to exit 0, plus `npm run green`.
- Size: about 280–360 lines; if over 400, split into A2-1m1 (outline/selout opt-outs) and A2-1m2 (holes). Plan line 36 and checklist line 16 agree.
- Dependencies: SB-1c merged, and CN-039 and project-format r49 landed on main (a CoS push). Both docs agree.

**r49 status (dependency, not a defect):** r49 is not on main. `docs/maker/data/project-format.md` line 3 at d11e0a5f is **r48**, and `handoff/change-notices/` has no CN-039. None of the remote branches was found carrying r49 or CN-039. r49 exists only as DSK's staged `project-format.r49.patch` in the locked cn-039-outline-holes/ folder, sha256 1b82c96bb121cc647d0d8b7a777c95b6955af41e9338628dfad497243d4ba49f, changing r48 to r49. `git apply --check` against d11e0a5f succeeds. Both staged files must land before A2-1m starts.

### Attribution

**A2-1m-R3:** plan line 56 and checklist line 34 both label the 16-colour Art Health cap **EA ruling A2-1m-R3**: per sprite, warning only, to be revisited per subject later with evidence. EA recorded it as "my ruling, A2-1m-R3". The code agrees: `src/art/art-health-2.ts` line 15 sets `maxPaletteColors: 16`, and lines 151–153 raise a warning. It is not attributed to the CEO.

**CEO decision:** the CEO's own message to Chief Of Staff on 2026-12-30 at 21:56 Europe/London reads:

> Surpisenly came out pretty nice. Visabily at least i can tell what they are. 1x i had to squint but is still clear.
> But yeah, lets include the fixes.
>
> Is there something about the pelican bike that makes it the go to when testing a model?

Context: after the pelican-on-a-bike test, Chief Of Staff had named two engine gaps: "a thin-line shape, and a way to turn the outline off for one part, like the wheels", then asked: "Want me to have the Engine Architect plan those two fixes as a small step before 1c.5 starts making art?" The CEO's reply approved those two fixes.

- EA's review request quotes the CEO's 30 Dec words as "lets include the fixes". This is an exact excerpt.
- CN-039 line 3 quotes the same exact excerpt as CEO-approved 2026-12-30 21:56.
- The v5 docs themselves do not quote the CEO. The only CEO mention is plan line 17: "The CEO approved fixing two v2 art-recipe gaps in Phase 1c.4, before Phase 1c.5 starts making art. Thin strokes, per-op outline/sel-out opt-outs, and open holes are the non-UI slice A2-1m (CN-039)."

The paraphrase matches the context: two gaps, before Phase 1c.5. The second sentence describes the slice without putting its specific format keys in the CEO's mouth. Open holes serve the wheel fix described in that conversation. No attribution error found.

### Other slices and merged ticks

- Every changed line is accounted for: version and count updates, the CEO/A2-1m explanation, the SB-1r phone-row addition, the new A2-1m row and checklist items, renumbering, two new rulings in each doc, and the A2-1m checkpoint.
- Every other slice keeps its scope. Checklist line 39 keeps the gate for every UI slice unchanged: `npm run green`, sequential smokes under `TEST.lock`, headless Chrome at 390×844 DPR 3 / 360×800 DPR 3 / 360×800 DPR 1, `kit-presend --ui`, and second-clone apply. Plan line 32 keeps SB-1r's phone rows. Checklist line 40 keeps zero schema bumps, zero edits to the 7 permanent pins, and zero dead buttons.

| Slice | Checklist | Main |
| --- | --- | --- |
| A4-1 | [x] PR #239 `edd7d762`, FLOOR 1742 | merge commit on main; FLOOR 1742 |
| SB-1a | [x] PR #240 `23c4da5a` | merge commit on main |
| SB-1a2 | [x] PR #241 `0375478d` | merge commit on main |
| A2-1k | [x] PR #242 `e0a15bae`, FLOOR 1765 | merge commit on main; FLOOR 1765 |
| SB-1b and the 9 later slices | [ ] | not merged |

SB-1b r2's kit and reviews are on main, but its code is not; the unticked SB-1b entry is correct. The two new rulings are ticked as recorded decisions, in line with the other ruling entries.

## Notes (non-blocking)

1. Plan line 71 and checklist line 37 use the lint figure 100/100, which is absent from CN-039. It matches the original UX report. Optionally add the source, or use CN-039's wording that every check passes before and after.
2. CN-039 forbids a new SDF kind and a `stroke` role and mentions a thin capsule, but it does not itself assign thin strokes to `capsule`. That choice comes from EA's proposal. `capsule` already exists at d11e0a5f (`src/art/sdf.ts` line 72), and `src/types/art-recipe-v2-grammar.ts` line 70 requires a positive `r`.
3. Plan line 9 still says each of the fourteen slices is "kept within the 350-line target", while A2-1m is estimated at about 280–360. The upper end remains under the 400 cap.
4. Plan line 51 and checklist line 32 retain the earlier Roll 4 colour wording "no `CN-039`". The surrounding text limits it to colour rolls, but optional clarification would avoid confusion now that CN-039 is used for edges and holes.
5. Pelican fixtures and unpinned bakes: `pelican-bike@1` and `pelican-bike-cn039@1` are outside the repo at d11e0a5f. The A2-1m kit needs to supply both. `stone-lantern@1` and the BG-1a fixtures are input recipes; existing tests use them, but the kit should pin their expected bytes against d11e0a5f, as both docs require byte-identical bakes.
6. Both docs retain base `1b798218acfa7abae6532481d38c87c2a3636a3e` in their status lines. The commit since then changed only docs, and these two docs started from the versions that commit added. Optional refresh to d11e0a5f.
7. The depcruise gate is written in checklist line 37 and not repeated in the plan row. The checklist row makes it a closeout requirement.

## Summary

- **Docs: OK TO SEND.** The 14-slice renumbering is consistent, A2-1m matches CN-039's format and pixel figures, the named goldens exist, the SB-1r phone-row note is added, the ticks are correct, and the CEO and EA attributions are accurate. CN-039 and project-format r49 remain dependencies to land before A2-1m.
