# QA review: step ART1b1 shade core r2 (PR #120): OK TO MERGE

Date: Sat 28 Nov 2026 (Europe/London). Rework round 1 of 1 for step-art1b1-build.md (bb1f93fd). Code head 6f402272 (tree 8e052e54), tip f070f3d0, built on r1 tip eed4a89b. Both commits G-TileEngine noreply. Main ddc6549e (only docs/qa/step-art1b1-build.md added since 5a371ec7).

- r1 -> r2 code diff: only palette.ts and sprite.ts (+3/-4), exactly the three must-fixes (Object.entries ramp loop; `mix[i]`; `at(s.step, i)`).
- `??` left in tools/art-bake: the ART1a shims (sprite.ts L30, L35, L46, L51, L98, L99) and the Ruling 7 bias line (L90). Nothing else.
- Counted 356 (limit 368). Shipped test 0458c848 and palette.json da5ff0ae byte-identical.
- QA rerun at 6f402272: green 1209/0 exit 0; tools tsc only the 3 base errors; plants-art1b1.py 38/38, tree clean; bake.ts 32 48 six hashes identical to r1 (= the pins).
- Expected merge tree onto ddc6549e: 8d3bc3a4db73b2114aa8391d6b9f627a21bb45da. Postmerge floor 1209.
