# QA review: ART2 Cleric-neck r1 (PR #133)

QA & Build Guard, 2026-12-03 London. Verdict: **OK TO MERGE** onto main `850dd8fd` with `--expect-tree 5730072e400fdb5bda77277b54e0fd63c50b380f`. No must-fixes. Postmerge floor 1268.

## What was checked

- PR #133. OPEN, MERGEABLE, not draft. Tip `254962df653d357de4dea948d3acb385aeb16a1f`, tree `5730072e`. Its parent is the code head `5b9aa9a4663e8c13260d8546115129566fbeed21`, tree `88415f85`. Base and origin/main are `850dd8fdb3da4a55ae22b8fb4cc7d3dcb31e274a`. Main has not moved. `git merge-tree --write-tree` of main and the tip gives `5730072e`, equal to the tip tree.
- `850dd8fd` is the kit-push (docs and handoff only) on `0d62cef9`. Guide on main is sha256 `5cdf3574…80aa`, 231 lines. My kit review on main is still sha256 `3e730ddf…ab7c`, unedited. Kit `SHA256SUMS` 9/9. `git diff` of src, tests, tools, package.json and package-lock between `0d62cef9` and `850dd8fd` is empty.
- Tip vs code head is only the 6 files under `handback/step-art2-cleric-neck/r1/`. Name-status vs main is those 6 plus the guide's 6 Files-list paths. Nothing in `src/`. `src/` tree equals `0d62cef9` and merge `c0081995`.
- Product trees of `src/`, `tests/`, `tools/`, `package.json` and `package-lock.json` at the code head, the tip and the EA trial `e113faa2` are identical. No drift from the trial. `folk.ts`, the three shipped tests, `pack-manifest.json` and all 10 pack PNGs are byte-identical to the trial.
- Shipped tests verbatim: `art2-cleric-neck.test.ts` `f4e3510a…`, `art2b2-folk.test.ts` `0dc07f43…`, `art2b3-wolf.test.ts` `c2ebc39e…`. The ART2b2 diff is the guide's 2 pin lines; the ART2b3 diff is the guide's 1 silhouette line. The new test does not read `ref/` (the kit path appears only in a comment). 89 lines, 4 tests.
- `folk.ts`: only `CLERIC.rows`. The `CLERIC` block equals the guide's Interfaces quote, line for line. Collar row deleted, no dummy collar. Robe `lv` is `[[40, 2.6, 3.6], [37, 6, 4.4], [33.6, 7.6, 4.6], [24, 7.6, 5.4], [1.6, 14.5, 8.4]]`. Boots, sleeves, hair and hairback unchanged. No other unit, helper, `body.ts`, `pack.ts`, bake CLI or RECIPES change.
- Counted 98 (`+93 −5`), limit 400. Each file at its exact cap (`folk.ts` 3, ART2b2 test 4, ART2b3 test 2, new test 89, PNG 0). `pack-manifest.json` generated, uncounted (`+3 −3` is the Cleric asset's `rgbaSha256`, `pngSha256`, `bytes` only).
- Lockfile sha256 `d7f64a09…` matches. Green on a worktree of the tip: 1268 pass, 0 fail, lint 0, deps OK, check:state OK, check:law OK. Tools tsc: only the 3 base errors (`page.ts` L101 TS18047, `home.ts` L192 TS7053 ×2), exit 2. `grep -rnI '??' tools/art-bake` is the 8 allowed lines. No new `??`, catch, clock or rAF. Rule 8: the product change is data only. The new test's L54 and L85 are innermost `for (...) oneStatement;`, allowed. Kit tests were not restyled.
- Pack: `node tools/art-bake/pack.ts` prints 10 lines; reprints all 10 PNGs byte for byte; status clean except the local `node_modules` symlink. `pack.ts` sha256 `d7d05382…` equals manifest `script.sha256`. Cleric RGBA `e25a47b8…` from both the pack file and `colourise(unitSheet(CLERIC))`.
- A3a PASS. Only `tools/art-bake/pack/cleric-32.png` moves: file `3cd679e2…`, 704 bytes, RGBA `e25a47b8…` (base `b4538797…`, 726 bytes, RGBA `3dafab77…`), matching the guide A3a table. The other 9 pack PNGs are blob-identical to the base. Bake at 32 and 48 prints 26 lines; manifest hash still `7ae71cfa…`.
- Pixels on the tip's pack Cleric, 36 × 48 cells. Yoke gone. Neck skin at y14–17, jaw ±2, is 0 on front, back and side. Front and side y14 x16–19 are `74,58,40`; x15 and x20 cream; x14 and x21 outline. Front and back opaque widths 8, 10, 12 at y14–16. Back y14 is robe fill between the outlines, no square collar. Versus the base pack, only the Cleric moves (36 / 36 / 33 px on the three facings). Knight, Archer, Villager, Merchant and Wolf: 0 pixel diffs.
- Plants, from copies byte-identical to the kit and earlier handoff scripts on the tip. Tree clean afterwards (`?? node_modules` only). A second `pack.ts` after the plants still reprints byte for byte.

  | Plant script | Caught |
  |---|---|
  | Cleric-neck | 8/8 |
  | ART2b3 | 35/35 |
  | ART2b2 unmodified | stops at F10, exit 1, writes nothing |
  | ART2b2, F10 dropped | 69/69 |
  | ART2b1 | 38/38 |
  | ART2a unmodified | stops at A10, exit 1, writes nothing |
  | ART2a, A10 and A25 dropped | 34/34 |
  | ART1e | 40/40 |
  | ART1d3 | 32/32 |
  | ART1d2 | 30/30 |
  | ART1d1 | 31/31 |
  | ART1c2 | 24/24 |
  | ART1c1 | 34/34 |
  | ART1b1 | 38/38 |
  | ART1b2 | 18/18 |
  | F2b | 25/25 |

- Handback has Green, Plants, Port check, Smoke "Not run", Rule 8, `??`, Size, shipped test shas, Helpers & self-review, Decisions. Smoke not run is correct: no UI or export file changed. No box path in the handback or the product diff. Guide OQ 1 stays open. No line-rule or `body.ts` change.

## Helpers & self-review: flag, not REJECT

The section is present. It lists two helper reviewers, what each was asked to review, and that each reply stopped at an acknowledgement and returned no findings. It is not the empty-helpers case. The REJECT line is for a missing section. The self-review is present and names Green, the shipped shas, each plant set, Port check, Rule 8, `??`, Size and G1–G10. Nothing in the diff came from the helpers. The kit tests were not restyled. Same class as P1-8: flag, not a merge blocker.

## Notes (not blocking, no edit required)

1. The Helpers section names a scratch `/tmp` plant-runner path. Not a repo path; noted only.
2. CoS's and the EA's equivalence 67/0 stay theirs. The green, tsc, `??`, pack, bake, A3a, plants and pixel counts above are my runs on tree `5730072e`. Product equality to trial tree `e113faa2` is by git tree, not by those 67 cases.
3. Sheets remain previews, not a pass, not in the PR.
4. Kit `ref/expected/cleric-32.png` file bytes still differ from the committed pack PNG (encoding). Pixels equal.
5. Guide OQ 1 stays open. ART2b3 open questions 1–3 stay open. Do not add the orb, the other-humanoid neck rule, the terrain look, or walks. Not ART2b4; no plan row.
6. Live UX look r3 does not change this step. L10's r2 cite stands, as at the kit review.

## After merge

`qa-postmerge.sh <merge> 254962df653d357de4dea948d3acb385aeb16a1f --qa-tree 5730072e400fdb5bda77277b54e0fd63c50b380f --floor 1268`
