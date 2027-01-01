# Step P-2 r1 Kit Review v2 — Roll 4 vary.materials

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Kit:** p-2 v2
- **Branch named by the paste:** step/p-2-r1-chatA
- **Kit base:** 6e2c876571253107393aa5f30b8d5f77ddca211a
- **Expected trial tree:** f6c696ad76a4168aabcfb035a943be039214ac82

## Verdict

**OK.** No must-fix remains. The v1 rebase must-fix is fixed. The reference diff applies on current origin/main 6e2c8765 and writes tree f6c696ad. N-1's 45 ramps and the MAX_DIM line, including AT_LIMIT, are unchanged. FLOOR goes from 1833 to 1839. Gates rerun on this trial pass, including green 1839/0, b2s 37 ok solo with check 11 at 0 resizes at 390 and 360, and f4b1 14 ok.

## Must-fix

None.

## 1. Kit, base and tree

| Check | Result |
| --- | --- |
| origin/main | 6e2c876571253107393aa5f30b8d5f77ddca211a, "docs(qa): N-1 r1 post-merge PASS and checklist tick". Parent 79f552f8c670a764ad3052bd808eece1ec15ad6f |
| 79f552f8..6e2c8765 | Docs only: modifies docs/maker/phase-1c4-checklist.md and adds docs/qa/step-n-1-r1-post-merge.md |
| Guide | ee9c2bc52c79085f38af18d3eb4b91beeba468f96d6b09f9acf49d1e490a50f9, 488 lines, matches. The embedded diff is byte-identical to the reference diff |
| Paste | f12910722c6d1549bca224f6e27d38f4e0cfe5cbdef8197c6da6dd03e7f9cb97, matches |
| Diff | b230bc52639f009b597dc7fb6142bb580ad475aae3087019749288423cb1d143, 391 lines, matches |
| Kit SUMS | a0998c7520e80f56571a1e7bedcdb810ee155c66118849cde3ba0c20cc86899e, sha256sum -c OK. Directory mode 755, files mode 444 |
| Docs SUMS | 4946117ae6223803bef14e4b9e8fcfda5d1904fac6dc2bb2deec02624a3fecb6, sha256sum -c OK. Files mode 444 |
| Wording patch | 6184d0ea8bb524a2fb13f6321354eef2c267f98c9856f4207e244b01922d2009, unchanged from v1 |
| Tick | 4c673b44149ba0842608685f34e2d34f12a8d4b8035a12cfcdd0b43c8a848176, records FLOOR 1839 |
| Trial tree | Applying the reference diff on 6e2c8765 writes f6c696ad76a4168aabcfb035a943be039214ac82, matches |
| Apply order | git apply --check passes for the reference diff on 6e2c8765, then the wording patch, then the tick |
| Size | scripts/step-size.sh reports 301 changed lines (+296 −5). G7 excludes the test fixtures: hooded-mage-original.json (1), hooded-mage-vary.json (1), existing-recipes.sha256 (62) and 9 added recipe-parity lines. 301 − 73 = 228 counted lines |
| FLOOR | 1833 to 1839 |
| gh-pages | d1ba6d570ada9bb02cd916067ec0ef78e9d243c7, unchanged |
| Pins | 7/7 unchanged: body.ts 4977e22c, core-types.ts 04c152c4, f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |
| Stale base text | The guide and paste name 6e2c8765, FLOOR 1839 and 45 ramps. They contain no 8d930c30, no 1834, and no 38-ramp reference |
| kit-presend | PASS |
| box-paths | PASS on the kit and docs folders |

## 2. Rebase fix

The grammar diff adds two lines after the existing MAX_DIM line:

- a comment, CN-044: at most 16 ramp choices per vary.materials slot
- export const VARY_MAX_MATERIAL_CHOICES = 16

It does not rewrite RECIPE_V2_RAMPS and does not move AT_LIMIT. The base MAX_DIM line still ends with AT_LIMIT = 256, and the trial still has 45 ramps, including the seven N-1 ramps.

N-1 never defined VARY_MAX_MATERIAL_CHOICES in source. On 6e2c8765 and on 79f552f8, that name appears only in docs/maker/data/project-format.md and handoff/change-notices/CN-044-vary-materials.md, not in src, tools or tests. The v1 review said the builder should "keep the new named cap". That phrase meant keep the cap this slice adds. It did not mean N-1 already had the constant. This review corrects that wording.

## 3. Product difference from v1

Outside the grammar file and tests/FLOOR, the v1 and v2 reference diffs are byte-identical for src/art/index.ts, src/art/recipe-bake.ts, src/art/recipe-vary.ts, the three p-2 fixtures and recipe-parity cases.json. Those blobs also match v1: index 63cf6060, recipe-bake 89687033, recipe-vary 5d50f62b.

The only other difference is the Law 10 test title. v1: "P-2 Law 10 reads, bakes and saves without rewriting stored recipes". v2: "P-2 Law 10 reads and bakes without rewriting stored recipes". The test body is unchanged. That is the optional note from v1, not a behaviour change.

FLOOR changes from the v1 edit 1828 to 1834 into 1833 to 1839, because the base now includes N-1's five tests.

The grammar validation hunk is the same CN-044 checks as v1. The header hunk differs only because v2 inserts the named cap without touching the ramp list or AT_LIMIT.

## 4. Gates on the trial tree

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0. 1839 tests, 1839 pass, 0 fail. check:floor OK (pass 1839, floor 1839) |
| Focused | p-2-vary-materials and recipe-parity: exit 0, 8 pass, 0 fail |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| eslint --max-warnings 0 | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0. 433 modules, 1457 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0 |
| b2s, solo | exit 0. 37 ok, 0 FAIL, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and at 360 |
| f4b1 | exit 0. 14 ok, SMOKE PASS |
| Demo map | digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da, 4 objects, same on base 6e2c8765 and the trial |
| Existing recipes | 62 bake, lint and Roll 4 hashes match both base and trial |
| Goldens | The same 62 recipe bakes, at tiles 32 and 48, are byte-identical between base and trial, including the full baked result. Green includes the v1 golden tests, and they passed |
| Frame path | No play-stage, render or frame file changed. No phone rows |

## 5. Rulings, visuals and law

| Ruling | Result |
| --- | --- |
| P2-R1 | Pass. deriveVaryMaterials(doc, 0) returns doc.materials itself. Seed 0 bakes the authored doc, equal to the original hooded mage |
| P2-R2 | Pass. The original fixture has the same parsed content as People study v1 hooded-mage@1. The guide now says it is stored as compact JSON. The redo id is hooded-mage-vary, 9 ops, existing ramps only |
| P2-R3 | Pass. Sketchbook preview calls bakeRecipe. Roll 4 uses bakeRecipeInspect, which calls bakeRecipe. Seamless tile calls bakeRecipe. No Maker file changed |
| P2-R4 | Pass. The unchanged wording patch applies after the product diff. The plan stays 400 lines. The tick applies after the wording patch and records FLOOR 1839. It still has one PR placeholder and one SHA placeholder |
| P2-R5 | Pass. The same base seed repeats the same four variants. Base seed 10 gives four distinct combinations: petal_purple/glow, team_blue/petal_pink, team_blue/glow, team_red/glow |

Both comparison sheets were decoded and viewed. The labels are padded and fully visible at 390×844 and 360×800: V1 1/0, V2 0/2, V3 0/0, V4 2/0, and the matching orig labels. The four pairs match the seed-10 roll. The v1 clipping note is fixed.

Both readers agree on the nine CN-044 parity cases and leave the stored document unchanged.

Build law is unchanged from v1: no clock, timer or animation-frame change; UNIT and TILE unchanged; no chess trees; no new cache; named cap VARY_MAX_MATERIAL_CHOICES; no UI change.

## Notes

1. Fill the tick placeholders before pushing.
2. Kits may set TMPDIR to the system temporary directory. Not flagged.

**OK.**
