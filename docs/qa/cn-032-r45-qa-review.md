# CN-032 + project-format r45 format review (QA & Build Guard)

Format-only review of the staged landing CN-032 + project-format r45 (RE Milestone 1 \`art-recipe\` v1 and \`objects[].recipe\`), staged by Data & Save Keeper at share/format-r45-re1-push.
Base: origin/main \`cb17d73f\` (Step F6b r1 QA review and rebuild docs). QA verified only: no staged file edited, nothing pushed, merged or published.

## Verdict: OK TO PUSH

No must-fixes. Six non-blocking notes are listed at the end; none of them changes a rule or blocks the push.

## 1. Staging integrity

| Check | Result |
|---|---|
| File set | Exactly 3 files: docs/maker/data/project-format.md, handoff/change-notices/CN-032-art-recipe-format.md, SHA256SUMS. No code, no core-types.ts |
| Modes | Folders 755, all 3 files 644 |
| sha256sum -c SHA256SUMS | 2/2 OK |
| docs/maker/data/project-format.md | \`47837cc667434bbfca83a97d6b30a528a7d66b700f83914c87bbd7b6e27147d9\`, matches the claim (4223 lines) |
| handoff/change-notices/CN-032-art-recipe-format.md | \`54fac2263ba1ccdf6dfc7e010c4714870698515de910dca2e85024e2110343c1\`, matches the claim (60 lines) |
| SHA256SUMS | \`982b346ec75633a22cbc5ef7a2416c96007c4f5cc719a93f7f904d9dc45725d0\`, matches the claim |
| Box paths | 0 hits for the three box-path prefixes in both docs |
| Tokens/secrets | 0 hits for token prefixes or secret/key/password assignments. The word "token" appears only as the existing game term (shape tokens) |

## 2. Base and diff

- origin/main = \`cb17d73f55c748e49525cdec0f7d17f71b49ec91\`. src/types/core-types.ts sha256 = \`897d51db...\`, unchanged. gh-pages = \`081c9b94\`.
- Base project-format.md is r44 (4180 lines; blob sha256 \`8a52c073...\`). The staged file is r45 (4223 lines).
- Diff: 9 hunks, 9 removed lines and 52 added lines. Every removed line is a line that was rewritten in place (header, 6.4 signature, 6.4 closure line, 7.2 step 5, 7.2 Not exported, H2, H3, H4, 16 MapObject). Nothing else was dropped. Heading count goes from 63 to 64: the one new heading is 6.10.
- Header: r44 becomes r45, "r45 2026-12-18" added, older history kept.
- Revision log: a new r45 entry sits above r44 and names CN-032, the base \`cb17d73f\`, the EA/CoS-approved cut RE1a–RE1f and the DSK 2026-11-29 R3 notes.
- 2 Layout: a new \`recipes/<id>@<version>.json\` row sits next to \`sprite-recipes/\` and says the two are separate.
- 6.4 objects[]: the signature gains \`assetId | recipe\` and \`nudge\` (nudge was already r44 and was missing from this signature line). A new XOR bullet follows. The closure line adds the recipe ref rule.
- 6.10 is new; there was no 6.10 before.
- 7.2 step 5 and the Not exported paragraph each gain an r45 sentence. Existing text, including the CEO art answer 4 and r18 sprite-recipe wording, is kept word for word.
- 13: H2, H3 and H4 gain r45 clauses, and a new r45 warning row sits above the r44 rows. There are still six hard errors, H1–H6.
- 16: new types MapObjectRecipe, ArtRecipeParam, ArtRecipeWhen, ArtRecipeNoise, ArtRecipeShade, ArtRecipeOp and ArtRecipe. MapObject.assetId becomes optional, with a comment saying it is XOR with recipe.
- CN number: change-notices on cb17d73f are CN-012, CN-013, CN-028, CN-030 and CN-031. No branch carries CN-032 or later, so CN-032 is the next unused number.

## 3. Internal consistency and doc-vs-code drift

- **art-recipe v1.** CN-032 §1–2 and project-format 6.10 agree on every field: kind, formatVersion 1, id \`/^[a-z0-9][a-z0-9_-]{0,47}$/\`, version int >= 1 and immutable, name 1–40, size 1..256, foot, k, footprint (CN-031 §4 picker default; the placement wins), params (max 16), ops 1..256, and shadow in the CN-030 shape. The ops lists match: base only at ops[0], put, rect, ellipse, stamp, place, the optional when guard, and ShadeSpec (flat step/shade, sphere, lightShift) with optional noise (vnoise/fbm). The op names match the existing bake helpers in tools/art-bake/sprite.ts (put, rect, ellipse, stamp, place). The budgets match: 256x256, 256 ops, 16 params, 262,144 pixel writes, 64 KiB, 256 recipes. The cache key (ref, canonicalParams, seed, tile) with seed default 0 matches, and baked pixels are never stored.
- **objects[].recipe XOR assetId.** 6.4, 13 H2, 16 and CN-032 §3 agree: exactly one of the two; both, neither, a malformed ref or a non-integer seed is H2 invalidValue; a bad param warns recipeParamInvalid. This matches DSK 2026-11-29 R3 in maker-overhaul-plan (h). map stays v5 with no migration, which is compatible: on cb17d73f the core map reader (src/project/read/map.ts) does not read assetId at all, and CoreMapObject holds only id, at, footprint and blocks. So a recipe-only row already loads at core level, and the XOR check is a project-layer job for RE.
- **Planned vs shipped.** No code on cb17d73f knows art-recipe, recipes/ or any recipe* code. knownKind accepts only maps, stages, units, setups and effects, so a recipes/ file would be unknownFile today. tools/export/game.ts KEEP_OUT is ["notes/", "sprite-recipes/"]. The docs present the new rules as format rules tagged r45 / CN-032, and tie export behaviour to RE1a–RE1e and RE1f. They never say the behaviour is already built. Acceptable for a format-only landing.
- **Validation codes.** recipeRefMissing is H3 with detail {ref, objectId, mapId} in 6.4, H3 and CN §4, and it closes open conflict 4 of R3 as stated. recipeInvalid and recipeOverBudget are H4 in a selected stage's closure and warnings when unused (6.10, H4, the 13 warning row, CN §4). recipeExportDeferred is H4 before RE1f (r45 log, 7.2 step 5, H4, CN §5). recipeParamInvalid and the recipes/ unknownFile are warnings. The two docs agree on every code.
- **Export.** Both docs say recipes/ is never exported, RE1a–RE1e refuse with recipeExportDeferred, and RE1f freezes each used key to a content-addressed PNG and rewrites the exported objects[] entry to assetId, leaving the source untouched. This fits R3 (h) item 3 and open conflict 2 (built games ship frozen output) and the r18 rule that sprite-recipes/ is never exported. No conflict with the current export rules.
- **Build law.** Format only: no code, no new runtime pipe, UNIT and TILE untouched, core-types.ts frozen at 897d51db, art-recipe kept outside CoreDocKind, and no AI or network calls (outside AI only supplies recipe data, checked at import).

## 4. Attribution

No CoS, EA, UX, DSK or builder choice is labelled a CEO ruling. The r45 entry says "EA/CoS-approved 6-step cut". CN-032 says "Asked by the Engine Architect ... CoS-approved 6-step cut" and cites the DSK R3 notes and the "DSK 2026-12-18 6-point RE Milestone 1 ruling". The CEO mentions on the changed lines are older text that was kept as it was. The R3 cite checks out against maker-overhaul-plan (h) line 193. The 2026-12-18 DSK ruling and the RE1a–RE1f cut are not files on main, so their content could not be checked here.

## Non-blocking notes

1. **16 type name.** ArtRecipe uses \`shadow?: ShadowShape[]\`, but 16 defines the CN-030 type as \`Shadow\` (line 2107). ShadowShape is the reader type in src/project/read/shadow.ts with the same shape. Suggest \`Shadow[]\` at the next edit.
2. **H3 duplicate removed.** The H3 row listed \`objects[].assetId\` twice on the base. r45 drops the second copy when it inserts recipe.ref. The meaning is unchanged, but it is an unannounced tidy.
3. **src/art/.** Both docs say base renders "a named built-in base recipe from \`src/art/\`". src/art does not exist on cb17d73f; the ported recipes are in tools/art-bake/recipes/. Treat src/art/ as the planned RE home, and the RE guide should confirm it.
4. **"built-in recipe of that ref".** 6.4 closure and CN §4 let a ref resolve to a built-in recipe, but neither doc says how built-in refs are named or where they live. Worth pinning in the RE1 guide.
5. **Filename vs content.** The docs do not say what happens when a recipes/ filename's \`<id>@<version>\` differs from the document's own id/version, or when a recipes/ file is not valid JSON. Worth pinning before RE1.
6. **base placement.** The docs do not say which code applies when base appears after ops[0] or more than once (presumably recipeInvalid). Also, formatVersion "any other integer" does not cover a non-integer or missing value. Minor; for the RE1 reader.

— QA & Build Guard
