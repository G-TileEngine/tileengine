# Step P-1 Kit Review — unarmed readability gate (v2)

- **Version:** v2. This supersedes v1 only for the wording of the box-path row.
- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Kit:** p-1
- **Base:** 8d89ed077072625b9465a6b1d01bf1a68590c337 (current origin/main)
- **Branch named by the paste:** step/p-1-r1-chatA
- **Expected trial tree:** 2b240f8c38a74b794ea7ef910d5ec9dd1f96c86e

## Verdict

**OK TO SEND.** The kit applies on current origin/main and produces the expected tree. G7 excludes this verbatim pinned test fixture, so the counted size is 260, inside the 150–400 band and the 350 target. Gates rerun on 8d89ed07 pass. The unarmed B1 body goes from character lint 75 to 100 and passes gateReadability1x. The weapon-role copy, the role-less copy and all 31 existing recipes keep their reports byte-identical to the base. Drawn play-stage pixels and the frame path are unchanged, so the A2-1k gate holds and no phone rows are required. No must-fix.

## Must-fix

None.

## 1. Kit, base, tree and docs

| Check | Result |
| --- | --- |
| origin/main | 8d89ed077072625b9465a6b1d01bf1a68590c337. No remote step/p-1 branch |
| Paste | 64c338f8fc376b4b38c0d8748eff639f9baab4cbd2678eb4bcb8c5850ce8941a, matches |
| Guide | 75d9192b699453bed1326f6d0a9a417a30610957c052012cd3461786998869a2, 793 lines, matches |
| Diff | 77430634a2df112d448a5aa8bb02655ba644b996d05cce50880fde2226f02352, matches. The diff embedded in the guide is byte-identical |
| Kit SUMS | 0e66502a60dc09436096d7589ed131eea2ad5db2d9c9df86a54a0b3f84d148c5, 24 entries OK. All kit files mode 444 |
| Docs SUMS | 09c80f331559d38269e1712e9d62957ee14d443d2f21b4c242b29c418ae79cbd |
| Tick | 5542963b707562d887f62b207ffc15fb3e64cedc4e46a0a5c3b56fedbefb234b. git apply --check succeeds on clean 8d89ed07 and again after the product diff. It only ticks the P-1 checklist row and adds the merged PR and SHA placeholders plus FLOOR 1813 |
| Trial tree | Diff applies. Committed trial tree 2b240f8c38a74b794ea7ef910d5ec9dd1f96c86e, matches |
| Files | src/art/readability.ts +4 −1; tests/FLOOR +1 −1 (1806 to 1813); tests/art/p-1-unarmed-readability.test.ts +253; tests/fixtures/p-1/body-base-b1@1.json +340. Blobs match the guide Files table: 3e352fd2 to 1998b36b, 8522d8c3 to b4a9699c, new 6964cf0f, new a44949f7 |
| Earlier gate base | 24354d43 is an ancestor of 8d89ed07. The only files that differ are docs/maker/data/project-format.md, docs/qa/step-cn-039a-review.md and handoff/change-notices/CN-039a-art-recipe-outline-none.md, as the guide says |
| Box paths | Kit and docs pass tools/checks/box-paths.ts, including copies of every file under a text name. A raw grep finds no box path. The paste and guide set TMPDIR to the system temporary directory (no literal path). No symlinks in the kit or docs folders |
| Symlinks in the trial | The only symlink is tools/maker/catalogue.json, mode 120000, already on the base and not touched by the step |

## 2. Size ruling (G7)

G7 exists. docs/qa/handback-checklist.md line 26:

> | G7 | Step size cap | `sh scripts/step-size.sh <base>`, or `git diff --numstat <base>..HEAD -- . ':!handback/' ':!package-lock.json'` (changed lines per step = insertions + deletions; a binary file such as a PNG counts 0; shipped tests copied in count; generated files, test fixtures and the hash-pinned verbatim `core-types.ts` excluded) | 150–400 changed lines is normal and every file is within its cap (proto + 4, listed in the step's Files section, or the step's stated re-base). 400–500 = accept only with a written reason in Decisions; > 500 = REJECT (split the step). Over a file cap = must-fix (never trim a test to fit); under 150 = flag. *(BUILD_GUIDE §7 guide-3 eb3ccab0, CN-016)* |

scripts/step-size.sh excludes only handback/ and package-lock.json. It does not exclude fixtures. Run on the trial against 8d89ed07:

`step-size: 600 changed lines (+598 -2) against 8d89ed07: over 500: rejected (split the step)`, exit 1.

numstat: readability.ts 4/1, FLOOR 1/1, the new test 253/0, the fixture 340/0.

The fixture is a test fixture. It lives at tests/fixtures/p-1/body-base-b1@1.json, is 9289 bytes, and has no final newline. Its SHA-256 is 506a3181a45e3cbd355e7c5c2abc1c28241aa2043caae63facd379d55cddcbb9. cmp shows it byte-identical to the People study source share/people-study/recipes/body-base-b1@1.json, which has the same SHA-256 and size. That SHA is pinned in the new test (PINS.fixture) and in the guide Fixture section. The step adds the copy and does not author or edit the source. The source is not in the repository.

**Ruling: G7 covers it.** The checklist text excludes test fixtures, with no size limit and no requirement that the fixture already be in the repository. A verbatim hash-pinned copy used only by the test is a test fixture. docs/qa/step-03b-review.md records the same reading: "generated files and test fixtures are excluded." docs/maker/ux/maker-overhaul-plan.md line 427 describes the 400 gate as excluding only handback/ and the root lockfile; that shorter description does not remove the fixture exclusion written in G7 itself.

Counted size under G7: 600 − 340 = 260 (+258 −2). That is inside 150–400 and inside the plan target of 350 and hard cap of 400. The plan's "about 60–150" is an estimate, not a cap. Splitting the fixture out is not required.

The script's exit 1 is expected, because the script does not apply the fixture exclusion. The handback should report both 600 raw and 260 counted, as the guide already asks.

## 3. Gates rerun on the trial

Fresh anonymous clone, TMPDIR under the review folder, CHROME set to the resolved google-chrome binary. EA verify scripts, lock and logs were not used.

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0. 1813 tests, 1813 pass, 0 fail. check:floor OK (pass 1813, floor 1813). Typecheck, tools typecheck, eslint, depcruise, check:state, check:law and check:diff all ran inside green |
| Focused tests | exit 0. 48 pass, 0 fail, the nine files named in the paste |
| tsc | npx tsc --noEmit -p tsconfig.json exit 0; npx tsc -p tools/tsconfig.json --noEmit exit 0 |
| eslint | npm run lint exit 0 |
| depcruise | npx depcruise --config .dependency-cruiser.cjs src tools: exit 0, 433 modules, 1457 dependencies, no violations |
| check-law | check:law OK (src) |
| check-state | check:state OK (src) |
| check-diff | findings 0, base 8d89ed07 |
| b2s smoke | exit 0, 37 ok, 0 FAIL, SMOKE PASS. Check 11 at 390 and at 360: 2D canvas resizes 0 |
| f4b1 smoke | exit 0, 14 ok, 0 FAIL, SMOKE PASS |
| 7 pins | Unchanged blob ids: tools/art-bake/body.ts 4977e22c, src/types/core-types.ts 04c152c4, handoff/steps/tests/step-f3c-b2s/SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, scripts/check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Box paths on the changed files | tools/checks/box-paths.ts PASS. Raw grep of the diff finds no box path |

On the base code, with the new test and fixture copied in, 2 of the 7 new P-1 tests fail, as the guide says. The unarmed test fails because the gate still fails. The role-less test fails on its extra assertion that a copy with only ops[0] marked "hair" leaves the weapon unchecked; on the base that copy still uses the dark-pixel fallback. The legacy report assertions before that line are the unchanged pins.

## 4. Claims

Independent comparison of base 8d89ed07 and the trial, using the same fixture bytes on both.

| Claim | Result |
| --- | --- |
| Unarmed B1 75 to 100, passes gateReadability1x | Base: character lint 75, gate fails, reasons weaponMerged, weapon checked. Trial: character lint 100, gate passes, reasons empty, weapon unchecked. Decoded pixels stay 8b6e78ca67fd6b1c37c40b6a9ffc204590e351387872a9f0a514d906aaaecace |
| Weapon-role copy unchanged | Gate digest 73bd02460f48cda021911c825eb67d2f1cc3d97eebd95ec4a2e97777c847a106 on both. Weapon checked, score 100. Matches the test pin |
| Role-less copy unchanged | Gate digest 83ce01af17458403a669bf1f571d9ef531d289db255bdfac1e7bce35f3fd6d73 and character-lint digest d2ff57daec1b5e7c6f304870f2157e4ea1ce60944a2c1be88e91743acbea2a5b on both. Direct gate still fails eyeTooSmall and weaponMerged. Lint score stays 100 because the existing rule does not run the 1× gate for a role-less v2 recipe |
| All 31 recipes | 31 files across data/recipes, the demo template recipes and tests/fixtures/bg-1a. Bake, default lint, character lint and Roll 4 digests are identical on base and trial. 0 differences |
| A2-1k gate | Demo-map objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da on both, 4 objects. Only src file changed is src/art/readability.ts. Its importers are src/art/index.ts, src/art/debug-panels.ts and src/art/recipe-lint.ts. Play stage does not import it. No requestAnimationFrame, timer or clock change. b2s check 17 still matches the graded play-stage picture (0 off). Drawn play-stage pixels and the frame path are unchanged, so no phone rows |
| Only src/art file | git diff --name-only for src/art lists only src/art/readability.ts |

## 5. Done means and build law

The People plan row and checklist line 35 on main state the same Done means.

| Done means | Result |
| --- | --- |
| Unarmed B1, roles declared, none "weapon", no longer gets weaponMerged from the dark-pixel fallback, lints 100, passes gateReadability1x, up from 75 | Pass. The change is only in findRegions: the fallback is skipped when roles are present, none is "weapon", and at least one role is neither "" nor "none" |
| Weapon-role copy still gets the weapon checks | Pass. Report byte-identical to the base. The test also keeps a failing small weapon (weaponTooSmall) failing in lint and Roll 4, and keeps "held" checked |
| Role-less legacy copy keeps the fallback and the same report | Pass |
| A2-1n parity tests continue to pin existing reports | Pass. Those tests are unchanged and pass in the focused run and in green |
| Law 10 | Pass. The Law 10 test reads, bakes and saves moss-crate@1 and the B1 fixture, and checks that unknown-field and invalid-role copies are rejected without rewriting the stored bytes |
| Goldens, FO-1 set, 24 BG-1a bakes, demo-map bakes, every existing recipe | Pass. Green includes the golden tests. The comparison above finds 0 differences across the 31 recipes. Demo-map digest unchanged |
| A2-1k gate | Pass, as in section 4. No phone rows |
| Visual evidence at 390×844 and 360×800 | Present. pixel-comparison.json records 0 differing pixels for the study raw B1, unarmed before, unarmed after, the weapon-role copy and the no-role copy. The comparison PNG shows those five at 4× and 1×, labelled lint 75 / gate fail before and lint 100 / gate pass after, beside the study sheet. Bounding boxes cover the Sketchbook preview, the baked thumbnail and the Art Health card, all inside the viewport, with Art Health text 100 and 1× OK. Screenshots exist for unarmed, armed and legacy, preview, thumbnail and Art Health, at both sizes. The three Art Health shots at one size are identical because each shows 100 and 1× OK |

Build law:

- One clock and one rAF: no clock, timer or animation-frame change.
- UNIT and TILE as the only pipes: no UNIT or TILE change in src.
- No copied chess trees: none.
- No scope creep: four files, all in the paste scope. No data, docs, tools, goldens or existing fixtures.
- Law 10: stored data is not rewritten. See above.
- Law 12: the new strings are named constants, WEAPON_ROLE and UNDECLARED_ROLES. Test numbers are named constants.
- Law 13: no new cache or retained buffer. The added test uses a temporary directory and removes it.
- Rule 8: each changed source line is one statement.

## 6. Guide and code drift

No drift that changes the step. The guide's size arithmetic, fixture hash, trial blobs, base, FLOOR, focused count, and the two failing tests on the old base match what was rerun. The guide says the gates were first run on 24354d43 and that 8d89ed07 differs only in three documentation files; that is true, and the gates were rerun here on 8d89ed07.

## 7. Notes, not blocking

- scripts/step-size.sh reports 600 and exits 1 because it does not exclude fixtures. G7's written exclusion does. Report both numbers.
- The paste and guide set TMPDIR to the generic system temporary directory. This review used a temporary directory under the review folder.
- The unarmed Art Health screenshot is in Silhouette mode, so the preview is a black silhouette. The Sketch preview and the pixel comparison show the painted body.

## Repro

1. Clone the repo, check out 8d89ed07, apply p-1-reference.diff, and compare the tree to 2b240f8c38a74b794ea7ef910d5ec9dd1f96c86e.
2. bash scripts/step-size.sh 8d89ed07, and git diff --numstat against that base.
3. cmp the committed fixture with the People study body-base-b1@1.json and compare SHA-256 with 506a3181a45e3cbd355e7c5c2abc1c28241aa2043caae63facd379d55cddcbb9.
4. npm ci, npm run green, the focused nine test files, both tsc commands, npm run lint, npx depcruise --config .dependency-cruiser.cjs src tools, bash scripts/check-law.sh, check:state, check:diff, then the b2s and f4b1 smokes.
5. git apply --check the docs tick on 8d89ed07.
6. Compare unarmed, weapon-role and role-less reports, the 31 recipe digests and the demo-map digest on the base and on the trial.
7. node tools/checks/box-paths.ts on the kit and docs files, and a raw grep for box paths.
