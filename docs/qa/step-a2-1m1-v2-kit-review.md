# Step A2-1m1 Kit Review v2 — rebased after P-1 merged

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Kit:** a2-1m1 v2
- **Branch named by the paste:** step/a2-1m1-r1-chatA
- **Kit base:** 23be4f411907ea96e2aa8eafacb79727934382a2
- **origin/main at review end:** 3c611c9930650c0cd683c47d28133d2b59ec6aa0
- **Expected trial tree on 23be4f41:** 297edd015348e197cc976b497866d531bb85464c
- **Prior review:** step-a2-1m1-kit-review.md, sha256 ab2d0876ade27a82f3da468e981469487ecd95489625674efb29176e2985ea4f, OK TO SEND on base b5ea5de2, trial tree 5df9cab5, diff 5817ee80

## Verdict

**OK TO SEND.** No must-fix.

The v2 kit applies on its base 23be4f41 and produces trial tree 297edd01. It also applies cleanly on the later docs-only main 3c611c99. Against the first kit, the product patches, the pelican fixture and the parity cases are byte-identical. The only differences are the FLOOR rebase, from 1806 to 1814 in v1 and from 1813 to 1821 in v2, and the one lint test that follows P-1. Gates rerun on the trial pass: green 1821/0, FLOOR 1821. The unarmed pelican with finish.outline "none" lints 100 because P-1 stops treating its side pixels as a weapon, so the old speckle failure is no longer counted. That 100 is the true post-P-1 report. A copy that marks body_w as a weapon still lints 100 with the outline and 75 with "none", and the 75 is readability1x failing on weaponMerged. Lint and readability code are unchanged by this kit. The demo-map bake is unchanged, so no phone rows are required.

## Must-fix

None.

## 1. Kit, base, tree and docs

| Check | Result |
| --- | --- |
| origin/main at the kit base | 23be4f411907ea96e2aa8eafacb79727934382a2, "docs(qa): add step P-1 r1 build review". Its parent 328cc69a is the merge of PR #252, P-1 r1 |
| origin/main at review end | 3c611c9930650c0cd683c47d28133d2b59ec6aa0, "docs(qa): P-1 r1 post-merge PASS and checklist tick". Parent is 23be4f41. Docs only: adds docs/qa/step-p-1-r1-post-merge.md, and changes checklist line 35 from the open P-1 row to the checked row "(merged PR #252 `328cc69a`, `FLOOR` 1813)". No product, test or FLOOR file changed |
| Paste | 14ac92b117641ae77f1b0df8aacdab0687504be075f8eebaa77b14d94d9da67c, matches |
| Guide | 88b33b38bd905cf43581a27e50d77e8c48f5398d5b408795e12b051889dda25f, 528 lines, matches. The diff embedded in the guide is byte-identical to the reference diff, 65951 bytes |
| Diff | 6d0940237b16e4c0e8186b3f22cc520c43dc869ded6842d3716b92a12d46ce11, matches |
| Kit SUMS | e9db8ad15ac7003fe4e5cf1e0c19e65e94199f7955f550899bda48c09ac2b3b3, all 9 entries OK. All kit files mode 444 |
| Docs SUMS | 81f89577792c016784fceef18a14db3fd4fe5e96307382b45e1770446b82a367 |
| Tick | 3b70700100b74943e711904e466ec8409dbd6bf3bdd6c418aac152bd2012dc35. git apply --check succeeds on clean 23be4f41, on clean 3c611c99, and on 3c611c99 after the product diff is applied. It adds an A2-1m1 checklist row with FLOOR 1821 and leaves A2-1m open until A2-1m2. It still has the placeholders PR and SHA |
| Trial tree | Diff applies on 23be4f41. Tree 297edd015348e197cc976b497866d531bb85464c, matches. The same diff applies cleanly on 3c611c99. The resulting tree is 8364f1dc32ba8c036c3b66e9a3ebaa3e22273e49, which differs only because that main already has the later docs |
| Size | scripts/step-size.sh: 240 changed lines (+223 −17) against 23be4f41 and against 3c611c99. Inside the 350 target and the 400 cap |
| Files | src/art/recipe-bake.ts +2 −2, recipe-finish.ts +19 −3, sel-out.ts +5 −4, sprite.ts +5 −4, src/types/art-recipe-v2-grammar.ts +6 −2, tests/FLOOR 1813 to 1821, new tests/art/a2-1m1-edges.test.ts +173 (8 tests), new tests/fixtures/a2-1m1/pelican-bike.json +1, tests/fixtures/recipe-parity/cases.json +11 −1. Trial blobs: recipe-bake 4bbb9c95, recipe-finish 3fcff0cd, sel-out b777a75c, sprite 82ceacae, grammar cf673943, test d23f2cf7, fixture fb5716bf, parity 2811534e, FLOOR e2241f09 |
| First kit folder | Unchanged. Its SUMS a4dd7a51 still checks OK, and its seven pelican PNGs have the same sha256 values as the v2 copies |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Box paths | A raw grep of the kit and docs finds only the kit's TMPDIR setting, which points at the system temporary directory. Kits may do that, so it is not flagged |
| Symlinks | The kit and docs folders have none. The trial has one symlink, tools/maker/catalogue.json, already on the base and not touched |

## 2. Diff v2 against v1

EA said only the rebase context, FLOOR and one test changed. The per-file comparison agrees.

| File | v1 patch against v2 patch |
| --- | --- |
| src/art/recipe-bake.ts | identical, including context |
| src/art/recipe-finish.ts | identical, including context |
| src/art/sel-out.ts | identical, including context |
| src/art/sprite.ts | identical, including context |
| src/types/art-recipe-v2-grammar.ts | identical, including context |
| tests/fixtures/a2-1m1/pelican-bike.json | identical |
| tests/fixtures/recipe-parity/cases.json | identical |
| tests/FLOOR | index line and values only: v1 1806 to 1814, v2 1813 to 1821 |
| tests/art/a2-1m1-edges.test.ts | the one lint test, described below |

The product base blobs are the same on b5ea5de2 and on 23be4f41, so the identical product patches are not hiding a rebase rewrite. No product file and no lint file changed apart from that rebase. src/art/readability.ts stays 1998b36b and src/art/recipe-lint.ts stays c68303b4, the same blobs as 23be4f41.

The test change adds LINT_CLEAN = 100 and LINT_READABILITY_FAIL = 75. The none test is renamed from "lints 75" to "keeps lint checks". Its pelican assertion changes from score 75 and not ok, to score 100 and ok. It then builds copies of the before recipe and the none recipe with body_w role set to "weapon", and asserts the armed before copy is 100 and ok, and the armed none copy is 75 and not ok. No other test line changed. The file grows from 161 lines to 173 lines. The test count stays 8, so FLOOR still rises by 8.

## 3. The changed lint test

The pelican fixture is formatVersion 2, finish.outline "ink", finish.selout true, and AO radius 1. Its ops declare roles trim, legs, body, head and eyes. body_w has role body. No op has role weapon.

P-1 changed src/art/readability.ts. A recipe is unarmed when it declares roles, none of those roles is "weapon", and at least one role is not "" or "none". For an unarmed recipe, the dark-pixel fallback that fills the weapon mask is skipped. Speckle counts an isolated pixel only when that pixel is in the checked face or on the weapon mask.

Independent bake and lint, seed 0, tile 32:

| Case | Engine | Score | ok | readability1x | Weapon checked | Weapon pixels | Speckles | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pelican, outline ink | pre-P-1 b5ea5de2 plus A2-1m1 v1 | 100 | yes | pass | yes, fallback | 52 | 1 | roleMissing |
| pelican, outline none | pre-P-1 b5ea5de2 plus A2-1m1 v1 | 75 | no | fail, speckle | yes, fallback | 57 | 2 | roleMissing |
| pelican, outline ink | 23be4f41 plus v2 | 100 | yes | pass | no | 0 | 0 | none |
| pelican, outline none | 23be4f41 plus v2 | 100 | yes | pass | no | 0 | 0 | none |
| body_w marked weapon, outline ink | pre-P-1 plus v1, and 23be4f41 plus v2 | 100 | yes | pass | yes, by role | 48 | 1 | none |
| body_w marked weapon, outline none | pre-P-1 plus v1, and 23be4f41 plus v2 | 75 | no | fail, weaponMerged | yes, by role | 48 | 1 | none |

Why 75 became 100: on the pre-P-1 engine the unarmed pelican still received the dark-pixel weapon fallback. With the outline ring removed, two isolated pixels sat on that fallback mask, speckles was 2, and readability1x failed on speckle, score 75. After P-1 the same none bake, sha256 505dace3, has weapon checked false, weapon pixels 0 and speckles 0, so readability1x passes and the score is 100. The pixels of the none bake are the same picture as in the first kit. The score moved because P-1 stopped counting those fallback weapon pixels, not because A2-1m1 changed a check.

The new 100 is a true report. This kit does not touch readability.ts or recipe-lint.ts. The none lint result has no failing check. On 23be4f41, before this kit, finish.outline "none" is still rejected as bad finish, so the score change is not a reader relaxation either.

The weapon-marked copy exercises A2M-R1. Setting body_w to role "weapon" makes the weapon region role-based, so P-1's unarmed exemption does not apply. With the outline present, weapon separation is 0.625 and the copy lints 100. With "none", separation falls to 0.314 and readability1x fails on weaponMerged, score 75, ok false. The same armed-none result appears on the pre-P-1 engine. The reason is weaponMerged, not speckle. Marking the role also changes the bake, because sel-out reads roles: the armed before sha256 is 0339aff1, against 348e4729 for the unmarked before. That does not weaken the check. The failure is the weapon readability check on the armed picture after the outline is removed.

The test fails on the base code where it should. Copied onto 23be4f41, tests/art/a2-1m1-edges.test.ts does not load: recipe-finish.ts does not export OP_EDGE_DEFAULTS. The file fails, exit 1, 0 pass. On the trial the same file passes, 8 tests, 0 fail.

## 4. Gates rerun on the trial

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0. 1821 tests, 1821 pass, 0 fail. check:floor OK (pass 1821, floor 1821) |
| Focused | node --test on the four files named by the guide: a2-1m1-edges, recipe-parity, a2-1c-finish, a1-1h-sel-out. Exit 0, 22 pass, 0 fail, including the 8 A2-1m1 tests |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base 23be4f41 |
| b2s | exit 0. 37 ok, 0 FAIL, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, 0 FAIL, SMOKE PASS |
| 7 pins | Unchanged blobs: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |

## 5. A2-1k gate and goldens

Demo-map bakes from objectsWithRecipes on data/templates/demo.tileproj: one recipe bake, moss-crate@1, sha256 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6, identical on 23be4f41 and the trial. 4 placed objects, 1 recipe pixel set.

No file under src/runtime or tools/play-stage changed. The demo bake is byte-identical and the frame path is untouched, so the A2-1k gate holds and no phone rows are required.

Golden dump of data/recipes and the BG-1a hardened and naive fixtures, at tiles 32 and 48: 56 lines, byte-identical between 23be4f41 and the trial, and no bake failed. moss-crate@1 at tile 32 is 5c8bbaec. The golden test in the new file passed inside green.

## 6. Holes note

The first review flagged that the carried test, "none" with holes absent, "fill" and "open" giving identical pixels, should be an A2-1m2 Done-means item. CoS says EA bound that test into the A2-1m2 guide's Done means.

No A2-1m2 guide is in the share folder. A filename search and a content search for A2-1m2 found the first A2-1m1 kit, this v2 kit, the checklist and plan copies, and QA reviews. None of those is an A2-1m2 guide. The v2 A2-1m1 guide still says finish.holes stays bad finish until A2-1m2, and it does not quote an A2-1m2 Done-means line. The binding cannot be confirmed from share, and no line can be quoted. This is a note on the later kit, not a must-fix for A2-1m1 v2. Holes stay rejected here, which the validation test still asserts.

## 7. Guide and code drift

No drift that changes the result. The guide's base, trial tree, size 240, FLOOR 1821, and the statement that product hunks match the first kit, all match the applied diff. The paste says the unarmed pelican with "none" lints 100, and the weapon-marked copy lints 75 with "none" because readability1x reports weaponMerged. The independent lint agrees.

## Notes

- The tick applies on 23be4f41 and on 3c611c99, and it still contains the PR and SHA placeholders.
- Main moved from 23be4f41 to 3c611c99 by docs only. The kit diff and the tick still apply there.
- The A2-1m2 guide that CoS says binds the fill-versus-open identical-pixel test was not found in share.
