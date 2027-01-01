# Step A2-1m1 Kit Review — per-op outline/sel-out opt-outs and finish.outline "none"

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Kit:** a2-1m1
- **Branch named by the paste:** step/a2-1m1-r1-chatA
- **Kit base:** b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f
- **origin/main at review end:** 6db6382c9e5745fa29197621fdd428c82813d46b
- **Expected trial tree on b5ea5de2:** 5df9cab5e3f2fe3fcc52c2b3716f58a90ecadfc8

## Verdict

**OK TO SEND.** No must-fix.

The kit applies on its base b5ea5de2 and produces trial tree 5df9cab5. origin/main later moved to 6db6382c, which adds only Phase 1c.5 format docs. P-1 is not merged. The same diff applies on 6db6382c, and the counted size stays 228. Gates rerun on the trial pass: green 1814/0, FLOOR 1814. The pelican opt-out bake clears 46 outline pixels, changes 0 of 334 authored pixels, lints 100, and matches DSK's opt-out 1x PNG. finish.outline "none" clears 205 outline pixels, changes 0 authored pixels, and lints 75 with readability1x failing on speckle. The carried override test is a real pixel comparison. Demo-map bakes are byte-identical and no render or frame file changed, so the A2-1k gate holds and no phone rows are required.

## Must-fix

None.

## 1. Kit, base, tree and docs

| Check | Result |
| --- | --- |
| origin/main at start | b5ea5de2cfed930ffbfadc670dde2b7161bb3b9f, the kit base |
| origin/main at end | 6db6382c9e5745fa29197621fdd428c82813d46b, "docs: Phase 1c.5 formats v3 (N-1 ramps, CN-041..044, project-format r52) + QA reviews". Nine docs files only. tests/FLOOR stays 1806. P-1 is not on main; its branch step/p-1-r1-chatA is still 702f5d65 |
| Paste | 2b454fac3b448388cafda5b9839f9e432d3ac60e87a556f138843c195d0d3dfe, matches |
| Guide | 2b82993bcb697238a2259b3e56106ee333aa772f4fb5cdbcc15ce232f04e3c93, 516 lines, matches. The diff embedded in the guide is byte-identical to the reference diff |
| Diff | 5817ee802bf342cd7bb1fd3cafd7e2f6eedc1899ae2a14d274b17708f1858397, matches |
| Kit SUMS | a4dd7a51dcc259485939620e37b80741c61f90cdf0aba588ccbd0580d272bf1c, all 9 entries OK. All kit files mode 444 |
| Docs SUMS | 473d6db77d45e4ad612cbd9fafe862bb2369cfe4326b22f03196b12c1cc05112 |
| Tick | b2005fd23b4e62850e28c6a9cd00b07f7c65c519190bbf33b2bef1a33bcb119d. git apply --check succeeds on b5ea5de2 and on 6db6382c. It adds an A2-1m1 checklist row and leaves A2-1m open until A2-1m2. It still has the placeholders PR and SHA |
| Trial tree | Diff applies on b5ea5de2. Tree 5df9cab5e3f2fe3fcc52c2b3716f58a90ecadfc8, matches. On 6db6382c the diff applies and the tree is c0ff15eb4cad16e8992db0af9e2f6e200145dec3, which differs only because that main already has the later docs |
| Size | scripts/step-size.sh: 228 changed lines (+211 −17) against b5ea5de2 and against 6db6382c. Inside the 350 target and the 400 cap |
| Files | src/art/recipe-bake.ts +2 −2, recipe-finish.ts +19 −3, sel-out.ts +5 −4, sprite.ts +5 −4, src/types/art-recipe-v2-grammar.ts +6 −2, tests/FLOOR 1806 to 1814, new tests/art/a2-1m1-edges.test.ts +161 (8 tests), new tests/fixtures/a2-1m1/pelican-bike.json +1, tests/fixtures/recipe-parity/cases.json +11 −1 (10 new cases). Trial blobs match the guide Files table |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Box paths | Kit and docs pass tools/checks/box-paths.ts. A raw grep finds only the kit's TMPDIR setting, which points at the system temporary directory. CoS allows that, so it is not flagged |
| Symlinks | The kit and docs folders have none. The trial has one symlink, tools/maker/catalogue.json, mode 120000, already on the base and not touched |

## 2. Gates rerun on the trial

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0. 1814 tests, 1814 pass, 0 fail, 0 skipped, 0 cancelled. check:floor OK (pass 1814, floor 1814). The first green run failed only because a QA probe file left in the clone failed eslint. After that file was removed, green exited 0 |
| Focused | node --test on the four files named by the guide: exit 0, 22 pass, 0 fail, including the 8 new A2-1m1 tests |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 on the clean trial |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0 |
| b2s | exit 0. 37 ok, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, SMOKE PASS |
| 7 pins | Unchanged blobs: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |

## 3. A2-1k gate and goldens

Demo-map bakes from objectsWithRecipes on data/templates/demo.tileproj: one recipe bake, moss-crate@1, sha256 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6, identical on the base and the trial. 4 placed objects, 1 recipe pixel set.

No file under src/runtime or tools/play-stage changed. Drawn play-stage pixels are unchanged because the demo bake is byte-identical and the frame path is untouched. No phone rows.

Golden dump, base against trial, 115 lines excluding the pelican variants: byte-identical.

| Bake | Trial sha256 | Against base |
| --- | --- | --- |
| moss-crate@1 tile 32 | 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6 | identical |
| moss-crate@1 tile 48 | 6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9 | identical |
| lifted v2 | 5c8bbaec… | identical to v1 |
| stone-lantern@1 | 9ae5fe89… | identical |
| stone-lantern@2 (Pagoda) | fd961b0e9ad582845012a7784acfaae67a2aabeb0bec0e67e4e3d61abe9f9242 | identical |
| stone-lantern-kasuga@1 | 8fb75b069a951f5cef9f4e9282478beb170acc2bdc094340cb7dbdff3780bf50 | identical |
| all 24 BG-1a fixture bakes | unchanged | identical |
| explicit "tinted" | same as the stored or absent outline | identical |
| explicit "ink" | same as the base engine's stored ink | identical to base |

CRATE_32 99ef690d and CRATE_48 97047142 stay pinned by the existing bake tests, which passed in green.

## 4. Pelican visual check

The fixture tests/fixtures/a2-1m1/pelican-bike.json is sha256 dccce56d… and equals UX's pelican-bike@1. Bakes were made from the trial, then compared pixel for pixel with the kit PNGs.

| Bake | Outline px cleared | Added | Authored px changed | Opaque px | Lint | Kit 1x PNG | Other reference |
| --- | --- | --- | --- | --- | --- | --- | --- |
| before | 0 | 0 | 0 | 539 | 100 | identical | identical to the CN-039 before 1x |
| opt-out only, outline false on the six thin parts | 46 | 0 | 0 | 493 | 100 | identical | identical to DSK's pelican-outline-false-thin-1x.png |
| finish.outline "none" | 205 | 0 | 0 | 334 | 75 | identical | identical to DSK's pelican-outline-none-1x.png |
| "none" plus per-op outline true | 205 | 0 | 0 | 334 | 75 | same pixels as "none" | |
| "none" plus per-op outline false | 205 | 0 | 0 | 334 | 75 | same pixels as "none" | |

The 8x kit PNGs are nearest-neighbour enlargements of those 1x bakes.

Viewed at 8x and in the compare sheet: the before pelican has a dark outer ring and filled wheel outlines. The opt-out keeps the body ring and removes the ring around the thin frame, handlebars, crank and leg. The "none" bake has no generated ring, outside or inside the wheels, and the authored colours stay. The "none" lint is 75, and the only failing check is readability1x: "1x readability gate failed: speckle". That matches EA ruling A2M-R1. No lint rule changed.

## 5. Carried bake tests

**(a) "none" overrides per-op outline.** Present, and it is a real pixel test. The test "A2-1m1 none overrides per-op outline" bakes finish.outline "none" with the thin-part outline absent, true and false, and asserts the RGBA buffers are equal. The independent bake above gives the same sha256 505dace3… for all three.

**(b) Both holes values equal.** Not in this kit. finish.holes "open", "fill", and "none" together with holes "open" are still rejected by both readers with bad finish, and the stored document is unchanged. The parity case "v2 cn039 holes not yet accepted" pins that rejection.

Deferring the equality bake is acceptable for this kit. finish.holes is not implemented, so the bake cannot be written here, and the split assigns holes to A2-1m2. CN-039a, on main, still requires bake tests for "none" with both finish.holes values. The guide says finish.holes stays bad finish until A2-1m2 and that A2-1m2 adds "fill" and "open".

Flag, not a must-fix: neither the plan, the checklist, nor the guide names the carried test that "none" with holes absent, "fill" and "open" gives identical pixels as an A2-1m2 Done-means item. A2-1m2 should carry that test explicitly, so the CN-039a requirement is not lost.

## 6. Done means, readers and build law

| Item | Result |
| --- | --- |
| Per-op outline and selout | Accepted as booleans on the painting ops. true equals absent. Non-boolean gives op[i] bad outline or op[i] bad selout. carve, base and nested edges give op[i] unknown key. Both readers agree. Law 10: the input JSON is unchanged |
| finish.outline "none" | Accepted on v2. "None" stays bad finish. v1 outline or finish stays unknown key |
| outline false | Separate seed mask passed to outlineOf, not the sprite nolin flag. A shared outer pixel stays outlined when the other touching op still seeds. Opting out both touching ops removes that ring. mirrorX on the knight leg clears outline on both sides (6 left, 8 right), with 0 authored pixels changed |
| selout false | Exempts that op's pixels from sel-out and AO, including radius 2. Exempting the front part leaves the darkened back unchanged |
| colourise path | A v2 doc with no finish honours per-op outline false |
| Named defaults, Law 12 | OP_EDGE_DEFAULTS = { outline: true, selout: true }. FINISH_DEFAULTS.outline stays "tinted" |
| Law 13 | The masks are one boolean per pixel and are built only when an op opts out |
| Clock, pipes, chess trees | No requestAnimationFrame, timer, UNIT or TILE change, and no copied tree |
| Scope | Only the five product files named above, plus the tests, fixture, parity cases and FLOOR. No lint, docs, data recipe, golden, render or frame file |

## 7. EA's choices

| Choice | Ruling |
| --- | --- |
| presend --pixels with minAccent 0 | Acceptable, and not a relaxed check. minAccent only sets the phone-board "units-above-floor" accent count, whose default is 200. A 1x pelican PNG is not a phone screenshot, so that threshold does not measure the bake. The pixel claims were checked directly: counts, authored pixels, lint, and identity with the kit and DSK PNGs. A2M-R1 is unchanged: the "none" lint stays 75 |
| Hand-back path handback/step-a2-1m1/r1/ | Acceptable. The guide says the task text names handoff/, and the repository convention used by merged steps is handback/, which scripts/step-size.sh excludes |
| FLOOR conflict with P-1 | Acceptable. P-1 is not merged, and its branch sets FLOOR 1813. The guide says whichever merges second rebases onto the new main, sets tests/FLOOR to the merged count plus its own new tests, and reruns the P-1 readability test and the Roll 4 gate. The paste says the same for the case where P-1 merges first: merged count plus 8. That stops the second merge from writing the lower FLOOR and hiding lost tests |
| src/art files | Only recipe-bake.ts, recipe-finish.ts, sel-out.ts and sprite.ts, plus src/types/art-recipe-v2-grammar.ts. No other src/art file. P-1 touches src/art/readability.ts only, so the two kits share no src/art file |

## 8. Guide and code drift

No drift that changes the result. The guide's trial blobs, size, FLOOR, pelican counts and reader messages match the applied diff and the rerun. The guide's golden dump is described as 100 lines; the independent dump here has 115 lines because it also records explicit "tinted" and "ink" variants. Both dumps agree between base and trial.

## Notes

- The tick applies, and it still contains the PR and SHA placeholders.
- Main moved after the kit base, by docs only. The kit still applies there. P-1 has not merged.
- Record the both-holes-values pixel test on A2-1m2, as noted in section 5.
