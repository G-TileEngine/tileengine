# CN-039a Review — art-recipe v2 finish.outline "none"

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-01 (Europe/London)
- **Folder:** cn-039-outline-none
- **Base:** origin/main 24354d43b17dc05b8d4a49811a8ae9d8aaf1d7f4, "docs(qa): SB-1c r1 post-merge PASS and checklist tick"
- **Blocks:** the A2-1m kit

## Verdict

**OK TO SEND.** No blocker.

The docs patch applies cleanly on 24354d43. The key, the named default, and the reader messages match the real code. The prototype accepts "none", removes only the generated outline ring, and leaves existing bakes byte-identical. The addendum says the prototype is throwaway evidence and that the product change lands with A2-1m.

## Blockers

None.

## 1. Folder, hashes and base

| Check | Result |
| --- | --- |
| origin/main | 24354d43b17dc05b8d4a49811a8ae9d8aaf1d7f4 |
| SHA256SUMS | 3f86119c558a466226ab2afae8d32856c515859cc3e10aa6e6607f80460bab19, 7 entries, all verify |
| CN-039a-art-recipe-outline-none.md | 56e2ced0216eb5720ff4a72c3de656c8d6500e3ddbb629b6193607d6e4c7d9db, 101 lines |
| project-format.r51.patch | 81a0c48e102174e4661bbef3ed0e7ca851337c375b58d74200fa26cb3c0d8dfe, 39 lines |
| verification.md | c740a310d88d27a99289457d791f54441861fb0806bf86f06c42ba2519025cec, 25 lines |
| prototype.patch | baaf079d8925fb1b41a3aad086553578e0c63aeb8b239fa9591fd5162f1b325a, 28 lines |
| PNGs | pelican-outline-compare-8x.png 153be2fd…, pelican-outline-none-1x.png f94f025d…, pelican-outline-none-8x.png 57698c85… |
| Mode | All 8 files are mode 444 |
| Box paths | tools/checks/box-paths.ts passes on the folder and on copies of every file under a text name. A raw grep finds no box path |
| Symlinks | None |

## 2. Docs patch

git apply --check project-format.r51.patch on 24354d43 exits 0. Applying it changes only docs/maker/data/project-format.md, 6 insertions and 3 deletions, and the result blob is 82309b9c, the index target in the patch.

The patch raises the format doc from r50 to r51, adds the r51 revision-log line, adds "none" to the finish.outline type, and adds the "No outer outline (r51, CN-039a)" paragraph. That paragraph matches the addendum: v2 only, inside finish, no generated ring outside or inside holes, authored pixels unchanged, "none" wins over per-op outline, holes still validated and stored, readers never rewrite, other outline values stay bad finish, and v1 finish stays unknown key.

## 3. Key, default and readers

Real code on 24354d43: FINISH_DEFAULTS.outline is "tinted" in src/art/recipe-finish.ts. finishV2 reads fin?.["outline"] ?? F.outline. The grammar accepts only "tinted" and "ink" today, and rejects any other outline with bad finish. Both readRecipeDoc and validateArtRecipe call checkRecipeV2 for v2.

The prototype adds "none" to that same check and returns before the outer-outline pass when the resolved outline is "none". It does not add a second default.

Reader probes, both readers, base and prototype:

| Input | Base | Prototype |
| --- | --- | --- |
| v2 finish.outline "none" | bad finish | accepted |
| v2 "tinted", "ink", finish {} | accepted | accepted |
| v2 bad outline values listed in the addendum | bad finish | bad finish |
| v2 finish null, [], "none", false, {noOutline: true} | bad finish | bad finish |
| v2 top-level outline | unknown key | unknown key |
| v1 moss-crate with finish outline tinted, ink, none, false or null | unknown key | unknown key |
| v1 unchanged | accepted | accepted |

Law 10: the input document is unchanged after both readers. An accepted "none" stays "none" in the returned doc. A rejected "None" is not rewritten. Defaults are not written back.

## 4. Prototype evidence

prototype.patch applies on 24354d43 and changes only src/art/recipe-finish.ts and src/types/art-recipe-v2-grammar.ts.

| Check | Result |
| --- | --- |
| npm test with TMPDIR set | exit 0, **1806 pass / 0 fail**, 0 skipped, 0 cancelled |
| tsc --noEmit -p tsconfig.json | exit 0 |
| tsc -p tools/tsconfig.json --noEmit | exit 0 |
| npx depcruise --config .dependency-cruiser.cjs src tools | exit 0, 433 modules, 1457 dependencies |
| check-law | exit 0, check:law OK (src) |
| eslint on the two prototype files | exit 0 |
| 7 pins | unchanged: body.ts 4977e22c, core-types.ts blob 04c152c4 (sha256 prefix 897d51db), f3c-b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |

Absence guarantee, rerun here: every recorded bake line from the base and from the prototype is byte-identical, including pixels, foot and shadow. The 84 extra bakes, 28 v2 recipes each with outline absent, "tinted" and "ink", are byte-identical, including lint output. The 28 are the 24 BG-1a fixtures, the 3 data v2 lantern recipes, and pelican-bike@1.

The addendum counts 128/128 golden and parity results. This rerun compared the same recipe, parity and bake outputs as one dump, and that dump is identical before and after. npm test, which includes the golden assertions, passed 1806/1806. I did not reproduce DSK's harness file, which is not in the folder.

## 5. Pelican pixels

pelican-bike@1 is 36×32, original finish.outline "ink".

| Bake | Opaque pixels | Colours | Foot | Lint |
| --- | --- | --- | --- | --- |
| tinted or absent | 539 | 20 | [18, 27] | 100 |
| ink | 539 | 16 | [18, 27] | 100 |
| none | 334 | 15 | [18, 27] | 75, readability1x fail speckle |

ink to none: 205 pixels removed, 0 added, 0 opaque pixels changed. All 205 removed pixels are the ink outline colour. The none bake has 0 pixels of that ink colour. Shadow is unchanged. The input document is unchanged.

Decoded PNGs: pelican-outline-none-1x.png is exactly the none bake. pelican-outline-none-8x.png is that bake scaled 8× by nearest neighbour. The compare image is three 8× panels, tinted, ink and none, on a grey background. Every opaque pixel in each panel matches the corresponding bake. The none panels show no generated outline ring. Dark authored wheel pixels remain, as the addendum says authored dark pixels stay.

## 6. Interactions and scope

CN-039 per-op outline and finish.holes are not implemented on 24354d43. On the prototype, finish.holes "open" or "fill" is still bad finish, and a per-op outline is op[i] unknown key once "none" is accepted. The addendum marks those rows "not implemented yet" and says the later A2-1m slice adds the bake tests for "none" with per-op outline and both holes values. The prototype therefore does not demonstrate the per-op override or the holes equivalence. That is consistent with the doc, and it is not a format-doc defect.

The addendum says the prototype is throwaway, never committed, and not a deliverable, and that the change lands with A2-1m or A2-1m1. It does not present the prototype as the product change.

No scope creep in the docs patch: one format document, one new allowed value, no version bump.

## Notes, not blocking

- The 128/128 count is DSK's harness count. The independent comparison here shows the base and prototype bake dumps are identical, and npm test passed, but the harness itself was not in the folder.
- Per-op outline and finish.holes interactions remain for the A2-1m implementation, as the addendum says.

## Repro

1. Check origin/main is 24354d43 and sha256sum -c SHA256SUMS in the addendum folder.
2. git apply --check project-format.r51.patch on 24354d43.
3. Apply prototype.patch in a trial, set TMPDIR, and run npm test, both tsc commands, depcruise src tools, and check-law.
4. Run both readers on the validation rows before and after the prototype.
5. Bake pelican-bike@1 with outline ink, tinted and none, and compare the none bake with the PNGs.
