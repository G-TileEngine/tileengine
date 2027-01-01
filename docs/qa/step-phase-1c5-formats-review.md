# Phase 1c.5 Neon and People format set — docs review

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Base:** `origin/main` `8d89ed077072625b9465a6b1d01bf1a68590c337`. Fresh anonymous clone. HEAD and origin/main are this commit. Latest commit: docs(cn): CN-039a finish.outline none, project-format r51, QA review. project-format on main is **r51**.
- **Method:** docs review against the code on that base, the People and Neon plan in `docs/maker/phase-1c4-slice-plan.md`, and the checklist in `docs/maker/phase-1c4-checklist.md`. No prototype patch is in the five folders, so the prototype claims were not rerun. No product build was run.

## Verdict

- **Docs: NEEDS REWORK**

The package hashes, modes, box-path check and r52 apply all pass. Four content blockers remain.

## Package

| File | Lines | sha256 | Mode |
|---|---:|---|---|
| n-1-ramps-decision/N-1-ramps-decision.md | 50 | 45d2e0a5535f1ec8f106f110d595eb834f1aecc4b39a1c74440b05250a1641de | 444 |
| cn-041-motion-scroll-flicker/CN-041-motion-scroll-flicker.md | 92 | 817092550b87a4794bc8c466a3651c2bd38ef7ae9cd8ce5edf141ae98d3bda3a | 444 |
| cn-041-motion-scroll-flicker/project-format.r52.patch | 49 | 61f17259193ad8a4ce177707d37fc246b9a03bdf7384a74060c3579e4d49c12e | 444 |
| cn-042-stage-weather-rain/CN-042-stage-weather-rain.md | 83 | 143e4153622f491e1b491dc36c79d46affeed58cce49b0266d42ffc23de49ebf | 444 |
| cn-043-recipe-frame-clips/CN-043-recipe-frame-clips.md | 121 | 5f301648b2c85f943897dcd541e38458c40d49e01af7c6ab0b376df9add6a2f6 | 444 |
| cn-044-vary-materials/CN-044-vary-materials.md | 76 | 6795bed9a18cdf297c8d4842e48ca9e40f43aeafdef090082127bf98778c38ef | 444 |

SHA256SUMS files, all mode 444, all `sha256sum -c` OK:

- n-1-ramps-decision: d603dd459186aea824e13e444c8165106e504a8e471fc78bc6f1575401217f10
- cn-041-motion-scroll-flicker: 906ba0321c3bd4fbb12a0a979e1616a6ff08a4c932f3584caf6c71ebd13e0ecb
- cn-042-stage-weather-rain: d862fb0ad40ab490c3bcd00420d79275eb422db8ec0f415ede3de0dc20bb5296
- cn-043-recipe-frame-clips: cc58ed7b68cdcc059370327b8ecd0aace53d359092496ef86d823520618c50ba
- cn-044-vary-materials: 91097e7fe194887feed72dff421b46020551dfb41573262f1c8490a995af6749

No box paths in the five folders. `git apply --check` of project-format.r52.patch on `8d89ed07` passes. The patch touches only `docs/maker/data/project-format.md` (9 insertions, 2 deletions).

The set cites base `main` `24354d43`. That commit is the parent of `8d89ed07`. The only later change is CN-039a docs (project-format r51, the CN-039a notice, and its QA review). Palette files and `RECIPE_V2_RAMPS` are unchanged since `24354d43`. The stale base citation is not a blocker.

## Blockers

### B1 — N-1 calls the neon stops locked while UX sign-off is still pending

N-1 memo line 5: `Status: **LOCKED**. EA ruling **N1-R1** confirms the stops structurally; UX signs off the look.` Line 21 heading: `Exact locked ramp table`. Line 50 does say the hue and saturation of the neon ramps await UX sign-off, and r52 says the same. The LOCKED status and the "locked ramp table" heading still present the neon look as locked. Mark the neon hue and saturation as pending UX sign-off, and do not label those stops locked.

### B2 — world-motion cache constants do not match the code

CN-041 line 51, CN-042 line 68 and CN-043 line 59 say the shared world-motion cache is `BAKE_BUDGET = 128` and `PLANS_MAX = 64`, citing `src/runtime/render/world-motion.ts:8`.

On main, that line is:

`export const BAKE_BUDGET = 32 * 1024 * 1024, PLANS_MAX = 1024;`

`BAKE_BUDGET` is a 32 MiB byte budget. `PLANS_MAX` is 1024 plans. 64 is `MOTION_CAP`, which is a different constant (`src/runtime/render/motion.ts:9`). r52 names `BAKE_BUDGET` / `PLANS_MAX` without those wrong values. Correct the three CNs to the values on main.

### B3 — the CNs cite project-format §13, but r52 does not update §13

CN-041 line 7, CN-042 line 7, CN-043 line 7 and CN-044 line 9 each say the doc change is project-format r52 in the named section and §13. The applied r52 patch changes the status line, adds the r52 revision-log entry, extends the §6.2 motion row, adds the §6.5 weather bullet, and adds the §6.10.1 r52 additions. It does not change §13.

§13 is the warning register. CN-033 put `horizonInvalid` and `lightingInvalid` there (line 1858 on main). `weatherInvalid` is a new warning and is not listed in §13. Either add the §13 rows this set claims, including `weatherInvalid`, or stop citing §13.

### B4 — CN-043 says the baked atlas emits the existing AssetMeta clip shape, and that shape has no `hitStop` or `offsets`

CN-043 lines 82–84 say the atlas emits "the exact `AssetMeta` `layout: "packed"` shape already defined" in project-format §6.2, and lists `clips[]: { name, frames: int[], ms: int[], loop, hitStop, offsets }`, played by `frameAt` / `clipMs`.

On main, §6.2 `clips[]` is `{name, frames: int[], fps?: number, ms?: int[], loop?: bool}`. There is no `hitStop` and no `offsets`. `src/runtime/render/frames.ts` `frameAt` and `clipMs` do not read `hitStop` or `offsets`. AN-R2 stores `hitStop` in recipe clip data. If export writes `hitStop` and `offsets` onto AssetMeta, that is a new stored clip shape and must be declared as such. If it does not, the emitted shape must match §6.2. As written, the CN claims an existing shape that the format and the player do not have.

## Checks that pass

### N-1 ramps

On main, `src/art/palette.json`, `tools/art-bake/palette.json` and `RECIPE_V2_RAMPS` each have 38 ramps in the same order. Index 0 is `grass`, index 36 is `steel8`, index 37 is `chimney`, and index 38 does not exist. The memo and r52 agree: seven appended ramps, 0-based indices 38–44, `neon_cyan` through `teal`, 45 total, `chimney` at 37.

The seven proposed ramps pass strict increasing Rec.709 integer luma, and none of the 33 new stops is `#000000` or `#ffffff`. The memo's luma lists match a recalculation. `indigo_robe` and `teal` match the stops the plan says the CEO confirmed via CoS.

Four tests currently assert 38 ramps: `tests/art/re1a-bake-core.test.ts`, `tests/tools/art1a-bake.test.ts`, `tests/tools/art1b1-shade-core.test.ts`, and `tests/tools/sb-1b2b-palette-part-b.test.ts`. The memo lists those four. The two Sketchbook expectations of 38 are in that last file.

### CN-041 scroll.dir and flicker

`MOTION_CAP` is 64 at `motion.ts:9`. `motionCell` returns 0 when reduce is true, at line 48. The CN cites line 46, which is blank; the behaviour is right. The "off" pose scales RGB by `FLICKER_DEFAULTS.off = 0.15` and keeps alpha. `reduceMotion` holds flicker "on" because pose 0 is "on". Flicker is specified on the shared clock `tMs`, with zero per-sprite timers, and no new `requestAnimationFrame` or clock. `motion.ts` has no timers. The one `requestAnimationFrame` loop is `src/runtime/host/raf-driver.ts`. Existing motion tests: 4.

### CN-042 weather

No `weather` key exists in `src` or `tools` on main. `readStage` (`src/project/read/stage.ts:95-119`) reads core stage fields and does not read `weather`, `horizon` or `lighting`. CN-042 warns with `weatherInvalid`, falls back without rewriting stored JSON, and says writers preserve unknown keys (§6.5, r13 R4). Stage lighting saves clone the stage object (`withStageLit`), so an unknown or invalid stored `weather` value is kept on that save path. Rain uses the shared clock and CN-041 scroll, with two prebaked layers, no per-drop particles, and `reduceMotion` locking frame 0. Performance caps are named: 2 layers, 64x64 tiles, shared motion cache. The CN does not restate the phone rows; the N-4b checklist still requires the locked phone rows on a dense Neon map. That omission is not a blocker for a format-only CN.

### CN-043 clips and file caps

`RECIPE_MAX_FILE_BYTES = 65536` at `src/project/read/recipe.ts:12`. v1 size check at line 145 uses that name and returns `recipeOverBudget`: `file exceeds 64 KiB`. v2 uses private `MAX_BYTES = 65536` at grammar line 5, checked at line 332, same reason string. `validateArtRecipe` does not size-check a v1 object. No pre-read check exists today: `readTree` (`tools/maker/store.ts:19-21`) reads the file, and `parseProject` and export call `JSON.parse` directly. CN-043 matches that current code.

The proposed order matches the brief: refuse input over `RECIPE_MAX_CLIP_BYTES` (262144) before reading or parsing, with `recipeOverBudget`: `file exceeds 256 KiB`; parse only at or under 262144; after parsing, only a v2 root with an own top-level `clips` key may use 256 KiB; every other document, including v1 and v2 without `clips`, stays at 64 KiB. Both cases stay `recipeOverBudget`. r52 states the same rule.

### CN-044 vary.materials

Line 7 marks that this CN supersedes `docs/maker/roll4-vary-rulings.md` §2 ("Colour nudge: No `vary.materials`"), and attributes the reason to EA ruling `PPL-R4` (accepted by CoS). r52 repeats the supersession. §2 on main still says no `vary.materials`.

Seed 0 returns `doc.materials` unchanged and draws nothing. Nonzero seeds use Mulberry32 from the seed, after sorted `vary.params` and `vary.shift`. `mulberry32` is at `src/art/recipe-vary.ts:10`. An omitted bake seed is normalized to 0 at `src/art/recipe-bake.ts:58`. `deriveVaryShift` still applies at seed 0 when `shift > 0`; CN-044 says `vary.shift` keeps that existing behaviour.

## EA rulings

N1-R1, N3-R1, W1-R1 and P2-R1 are cited as EA rulings in the memo, the CNs and r52. None of those four ids is attributed to the CEO. The only CEO mention in the patch is the older `objects[].motion?` note, "CEO 18:04 via CoS", which is unchanged context.

Those four ids are not in the docs on main, and they are not elsewhere in the shared review folders. This review could not read EA's chat, so it cannot confirm that EA recorded them there. The plan still names the earlier rulings NEON-R1, NEON-R3, NEON-R4, PPL-R4 and PPL-R8, which the CNs also cite as the slice rulings.

## Prototype

No prototype patch is in the five folders. The folders contain the memo, the four CNs, the combined r52 patch, and SHA256SUMS only. The prototype claims were not rerun: npm test 1809/1809, the seed-0 byte-identical test, both typechecks, 31 recipes baked and rolled, the 128 goldens, the two Sketchbook palette tests at 45 ramps, depcruise, check-law, and the 7 pins.

The docs say the prototypes were on scratch clones of `24354d43`, and that pixel implementation belongs to the builder slices (N-1, N-3, N-4b, W-1, W-2, W-2b, P-2). They do not present those prototypes as landed product changes. N-1 is a memo with no CN, as EA N1-R1 is cited to allow.

## Pins

`src/types/core-types.ts` sha256 starts `897d51db`. `tools/art-bake/body.ts` git blob starts `4977e22c`. Both match the pins named in the set.
