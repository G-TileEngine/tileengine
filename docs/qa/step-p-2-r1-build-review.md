# Step P-2 r1 Build Review — ChatA handback, Roll 4 vary.materials

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Branch:** step/p-2-r1-chatA
- **Tip:** 1b2f850b43e21d92f1d039e347390e0574dbc43c (tree 6e890caf631cf541bcd9f3351408b64d3ab0db2b)
- **Code head:** 1fc25f6c5a07cc8e9036ed21cc4dfe41fee1420b (tree d4d22cadf63d8b1a2722565dd239e0b032233822)
- **Base:** origin/main ecaae67e2d1e8c16beccc26f5a07f287e19ea0a5, the P-2 r1 v2 kit-docs commit
- **Kit review:** step-p-2-r1-kit-review-v2.md, sha256 96acf059296d11ff48fb48dd8a0797c0edd981a6c623a89ff53fb1f62072c268
- **Kit diff:** b230bc52639f009b597dc7fb6142bb580ad475aae3087019749288423cb1d143
- **Kit trial tree:** f6c696ad76a4168aabcfb035a943be039214ac82

## Verdict

**OK.** No must-fix. OK to open the PR and merge.

The product diff from ecaae67e to the code head is byte-identical to the v2 kit diff b230bc52. All 10 blobs match the v2 Files table. The same diff applied on 6e2c8765 writes f6c696ad, and applied on ecaae67e writes the code-head tree d4d22cad. Size is 228 counted lines (301 minus 73 G7 fixture lines). FLOOR is 1839. Gates rerun on the tip pass, including green 1839/0, both tsc runs, b2s 37 ok solo with check 11 at 0 resizes at 390 and 360, and f4b1 14 ok. Both browser smokes were run in this review. The demo-map digest is c6fefba2, so A2-1k holds and there are no phone rows. The 62 goldens and recipe bakes are byte-identical to the base. The 7 pins are unchanged. N-1's 45 ramps are unchanged. P2-R1 through P2-R5 hold. The handback Roll 4 screenshots used the open seed 0, not base seed 10. Three of the four cards share one colour combination, which P2-R5 allows, and the Done means do not require four distinct variants. No PR exists for this branch.

## Must-fix

None.

## 1. Refs, history and tree mapping

| Check | Result |
| --- | --- |
| origin/main | ecaae67e2d1e8c16beccc26f5a07f287e19ea0a5, "docs(maker): P-2 r1 v2 kit guide, wording updates and QA kit reviews". Parent 6e2c876571253107393aa5f30b8d5f77ddca211a. The stated base is origin/main |
| 6e2c8765..ecaae67e | Docs only. Modifies docs/maker/phase-1c4-checklist.md, docs/maker/phase-1c4-combat-first-order.md and docs/maker/phase-1c4-slice-plan.md. Adds docs/maker/steps/step-p-2.md, docs/qa/step-p-2-r1-kit-review.md and docs/qa/step-p-2-r1-kit-review-v2.md. The step guide on main equals the v2 kit guide ee9c2bc5. The v2 kit review on main equals the shared review 96acf059 |
| Clone | Full history, not shallow. Anonymous clone of the public repo |
| Branch tip | 1b2f850b43e21d92f1d039e347390e0574dbc43c, "docs(handback): step P-2 r1". Parent is the code head. The remote branch is this tip |
| Code head | 1fc25f6c5a07cc8e9036ed21cc4dfe41fee1420b, tree d4d22cadf63d8b1a2722565dd239e0b032233822. Parent is ecaae67e |
| Fast-forward | The branch fast-forwards from main. Two commits: code head, then handback |
| Product diff | git diff --abbrev=7 ecaae67e 1fc25f6c is byte-identical to the v2 kit reference diff, sha256 b230bc52 |
| Outside the kit | Nothing outside the ten Files-table files changed between the base and the code head |
| Trial tree | The v2 diff applied on 6e2c8765 writes f6c696ad76a4168aabcfb035a943be039214ac82. Applied on ecaae67e it writes d4d22cadf63d8b1a2722565dd239e0b032233822, the code-head tree |
| Tip adds | Only handback/step-p-2/r1/: HANDBACK.md, changed-files.txt, stat.txt, sketchbook-390x844-roll.png and sketchbook-360x800-roll.png. No product file changes at the tip. changed-files.txt and stat.txt match the code diff |
| Identity | Author and committer of the base, the code head and the tip are G-TileEngine <G-TileEngine@users.noreply.github.com> |
| PR | Public GitHub API, pulls?state=all&head=G-TileEngine:step/p-2-r1-chatA: 0 pull requests. The latest pull request is #255, none for this branch |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Size | scripts/step-size.sh against ecaae67e: 301 changed lines (+296 −5), exit 0, 150-400: normal. G7 excludes hooded-mage-original.json 1, hooded-mage-vary.json 1, existing-recipes.sha256 62 and the 9 added cases.json lines, 73 lines, so the counted size is 228. Against 6e2c8765 the same command counts 1013, because it also counts the kit docs |
| FLOOR | 1833 to 1839 |
| Files table | All 10 blobs match the trial tree: index.ts 63cf6060, recipe-bake.ts 89687033, recipe-vary.ts 5d50f62b, grammar 5f8c0e20, FLOOR c5a86fa8, p-2 test a9d0a339, existing-recipes.sha256 7c7af261, hooded-mage-original.json 685caf19, hooded-mage-vary.json 24b678b2, cases.json 4c85d146. The ten sha256 values listed in HANDBACK.md match the shipped files |
| Pins | Unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| N-1 palettes | src/art/palette.json bfd10bf9 and tools/art-bake/palette.json 61e14b76, unchanged. RECIPE_V2_RAMPS still lists 45 ramps |
| Box paths | The branch diff, both branch commit messages and the handback files have 0 hits for the raw path prefixes. box-paths on the handback folder passes |
| Symlinks | No new symlink. The only symlink is tools/maker/catalogue.json, already on the base |

## 2. Gates rerun on the tip

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | completed through check:diff. 1839 tests, 1839 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo. check:floor OK (pass 1839, floor 1839). The P-2 tests passed inside green |
| Focused | tests/art/p-2-vary-materials.test.ts and tests/recipe-parity.test.ts: exit 0, 8 tests, 8 pass, 0 fail. Six are P-2 tests |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0, base ecaae67e, on the tip |
| b2s, solo | exit 0. 37 ok, 0 FAIL, SMOKE PASS. No other browser process was running, and the port was free. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, 0 FAIL, SMOKE PASS. Run after b2s, with no other browser process |
| Goldens and recipes | 62 bake entries, byte-identical between ecaae67e and the tip. The pinned existing-recipes list: 62 checked, 0 differences in bake, lint and Roll 4 |
| Demo map | objectsWithRecipes digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on the base and the tip. No play-stage or render file changed. A2-1k holds, so no phone rows |

## 3. Rulings and Done means

| Ruling | Result |
| --- | --- |
| P2-R1 | Pass. deriveVaryMaterials(doc, 0) returns doc.materials itself. An omitted seed bakes the authored doc, and the seed-0 pixels match the authored bake |
| P2-R2 | Pass. The fixture is hooded-mage-vary. Its vary.materials uses existing ramps only: robe team_blue, petal_purple, team_red, and orb glow, water, petal_pink. The product blobs are the kit v2 blobs already checked against the People study content |
| P2-R3 | Pass. No Maker preview wiring changed. The product diff touches only the ten kit files, and Sketchbook, Roll 4, inspect and seamless tile still route through bakeRecipe |
| P2-R4 | Pass. The wording patch is already on main, and it names CN-044 on the P-2 rows. Plan stays 400 lines |
| P2-R5 | Pass. Each slot is drawn independently. The same base seed gives the same four variants. Base seed 10 gives four distinct combinations: petal_purple/glow, team_blue/petal_pink, team_blue/glow, team_red/glow. Base seed 0 gives two distinct combinations |

Law 10 holds. Unknown vary keys, an unknown top-level key and an undeclared material are rejected, and the stored document is left unchanged. Both readers agree on the CN-044 parity cases, including the 16-choice cap.

| Done means | Result |
| --- | --- |
| 1. Four seeded variants remap robe and orb, same seed repeats, each variant matches an original combination, only robe and accent pixels change | Met. The Roll 4 test passed, and the probe repeats each base seed |
| 2. Seed 0 and an omitted seed bake the authored doc | Met |
| 3. Existing recipes without vary.materials stay byte-identical | Met. 62 checked, 0 differences |
| 4. Law 10 | Met |
| 5. Both readers agree on the CN-044 reasons | Met. Parity tests passed |
| 6. Gates, FLOOR 1839, b2s 37, f4b1 14, A2-1k, 7 pins | Met, as in section 2 |
| 7. Visual evidence at 390×844 and 360×800 | Met by the kit images already reviewed. The handback adds two Sketchbook screenshots, checked below |

## 4. Handback images and the seed

The two handback PNGs were decoded and viewed. They are deviceScaleFactor 3: 1170×2532 for 390×844, and 1080×2400 for 360×800.

HANDBACK.md says: "Roll 4 used the open seed 0." It does not claim seed 10. It also says variants 2, 3 and 4 share one bake (9cd67c270b91) and variant 1 is the other (59671488d737), and it calls that repeat the independent draw in P2-R5.

That matches the probe on this tip. At base seed 0, slot 0 is robe team_blue and orb water, bake 59671488. Slots 1, 2 and 3 are robe team_blue and orb glow, bake 9cd67c27. So three cards share one combination, and one differs only in the orb.

The pixels agree. At both sizes, card 1 has the water orb colour, and cards 2, 3 and 4 have the glow orb colour. All four robes are the same blue. Card 4 is selected, with the gold border. The kit Sketchbook roll screenshots show the same pattern: card 1 water, cards 2 to 4 glow.

The kit comparison sheets are a different picture. They are labelled "P-2 hooded-mage vary.materials, Roll 4 base seed 10" and show four distinct combinations. That is the seed-10 case in P2-R5, not the open-seed Sketchbook roll.

P2-R5 says the four variants may repeat a colour combination, because each slot is an independent draw, and that the same base seed still gives the same four variants. Done means item 1 asks for four seeded variants, and that the same base seed gives the same four variants. It does not require four distinct combinations. The handback does not claim seed 10. The repeated cards are therefore not a must-fix.

The handback boxes for the four variant cards are 87 × 78 at 390 and 79.5 × 78 at 360, both at least 44 px. No UI file changed.

## 5. Docs tick

The wording patch 6184d0ea is already on current main. The three docs files on ecaae67e are byte-identical to those files on 6e2c8765 after the wording patch. git apply --check of the wording patch on current main fails, because the old lines are already replaced. That is not a missing wording change.

The tick 4c673b44 applies on current main ecaae67e. It changes one checklist line and adds "(merged PR #<PR> `<SHA>`, `FLOOR` 1839)". The placeholders to fill are `<PR>` and `<SHA>`, once the PR exists. Plan stays 400 lines. Checklist stays 164.

## 6. Handback wording

HANDBACK.md is 116 lines, sha256 7bef8b3266d9226342cb984c547dc72d8ae2baf0d424becad2c033be75fc05d7. It matches the code on the base, the code head, the tree, the ten blobs, size 301 and counted size 228, FLOOR 1839, green 1839/0, focused 8/8, depcruise 433/1457, the demo digest, the pins, and the seed-0 visual result.

Wording drift, non-blocking:

- The header says "PR: opened by Chief Of Staff from the branch". No pull request exists for step/p-2-r1-chatA. Read as a statement of who opens the PR, it is the usual handback line. Read as a claim that a PR was opened, it is not true.
- The tree check says: `git rev-parse HEAD^` is the code head, and `git rev-parse HEAD^^{tree}` on the code commit is the tree above. Those two commands give the code head and the code tree only when HEAD is the handback commit. On the code commit, HEAD^ is the base. The named tree d4d22cad is the code-head tree, and it matches.
- The visual section names the copied fixture `hooded-mage-vary@1`. The fixture id is hooded-mage-vary. The copy was not committed.
- The visual section says "All four cards read keeper." The screenshots show a check mark on each card, and the sentence does not change the seed finding.

Other notes, non-blocking:

- The handback says node_modules was already installed, so npm ci was not re-run for its own gates. This review ran npm ci on a fresh clone.
- The handback says the People study phone sheets are not in this checkout, so there is no sheet comparison. The kit comparison sheets were reviewed in the kit review, and this review viewed them again for the seed label.
- After the code commit, the handback reports check-diff against 6e2c8765, findings 0. This review ran check-diff against ecaae67e, findings 0.

## 7. Build law

- One clock: no requestAnimationFrame, timer or clock change in the product diff.
- UNIT and TILE: unchanged.
- No copied chess trees.
- Own entry and pack: no new entry or pack.
- Scope: the ten Files-table files, plus the handback folder at the tip. No docs, data, goldens, scripts or pin changed in the product diff.
- Law 12: check-diff findings 0.
- Law 13: no new cache in the added lines.
- Non-UI step. No Maker UI file changed.

## Repro

1. Confirm origin/main is ecaae67e and that 6e2c8765..ecaae67e changes only docs.
2. Compare git diff --abbrev=7 ecaae67e 1fc25f6c with the v2 kit reference diff. Apply that diff on 6e2c8765 and compare the written tree with f6c696ad. Apply it on ecaae67e and compare the written tree with d4d22cad.
3. Compare the ten code-head blobs with the guide Files table. Run bash scripts/step-size.sh ecaae67e and subtract the 73 G7 fixture lines.
4. On the clean tip, npm ci, npm run green, the two focused test files, both tsc commands, eslint, depcruise src tools, check-law, check-state and check-diff.
5. Run the b2s smoke alone, then f4b1.
6. Compare the 62 goldens and recipe bakes, and the demo-map digest, with ecaae67e.
7. Roll the hooded-mage-vary fixture at base seeds 0 and 10, and compare the combinations with the handback text.
8. Decode the two handback PNGs and compare the orb colours of the four cards with the kit Sketchbook roll screenshots and the seed-10 comparison sheets.
9. git apply --check the wording patch on ecaae67e, then apply the tick on ecaae67e and read the checklist P-2 line.
10. Query the public pulls API for head G-TileEngine:step/p-2-r1-chatA.
11. git diff --name-only 1fc25f6c 1b2f850b and confirm every path is under handback/step-p-2/r1/.
