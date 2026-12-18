# Step RE1b r1 branch review: "Declarative recipe interpreter + bounded LRU cache" (QA & Build Guard)

## Verdict: OK TO OPEN PR & MERGE

The built branch matches the r3 guide exactly, and every CoS claim reproduces on a fresh anonymous clone. The r1 kit must-fix (unbounded rect/ellipse loops) still holds on the built code. No must-fixes. The merge needs the CEO's own typed merge OK in QA's chat.

Branch step/re1b-r1-chatA, tip fef2bfc2, code head 70bea7c8, base da1dd677 (the RE1b r3 kit commit, parent b01e5de8). Guide docs/maker/steps/step-re1b.md r3.
QA reran everything itself on a filesystem with free inodes, with TMPDIR set there. No verify-*.sh was run, nothing was pushed, merged or published, and no one was messaged. CoS's VERIFY-NOTE.md (sha256 217646d6...) was read but not relied on.

## 1. Ancestry

- git ls-remote: main da1dd677bd5fd714e59d4e4df720df46a08ef9ff, step/re1b-r1-chatA fef2bfc299d8f89fdbd3329dd102223f1abb400d, gh-pages 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b. Checked before and after the reruns; unchanged. No open PR exists, and no pull ref points at fef2bfc2.
- da1dd677 is "docs(maker): Step RE1b r3 kit (base refresh onto Checks A-C r1)", parent b01e5de8, and adds only the guide, the kit plants-re1b.py and the kit SHA256SUMS.
- The branch has 2 commits and 0 merges, and its merge-base with main is da1dd677. Code head 70bea7c8 (tree 9431a9bf70402045d1e6e8c67af1e01005a84db0, 16:54 London) and tip fef2bfc2 (tree 32d18d6d48e2234f3d528e80d49546a8fefaefec, 17:03 London) both have the noreply author and committer.
- git merge-tree --write-tree origin/main fef2bfc2 gives 32d18d6d48e2234f3d528e80d49546a8fefaefec, the tip tree.

## 2. Files, blobs and hand-back

- The guide on da1dd677 is sha256 bab731acf8f25a50e7cb37862d458ea3ed20445ca7e5b58938bc3ae2e2c98264, 501 lines, as stated.
- The code diff da1dd677..70bea7c8 touches exactly the 7 Files-table paths. All blobs equal the table: index.ts 389674ea -> c3a18d1e; recipe-bake.ts 05e4ea1b; recipe-cache.ts 1432e9d5; recipe-validate.ts 3fa74596; sprite.ts 8f268bff -> dfd5c5d4; tests/FLOOR ed45f450 -> 08507bb2; re1b-recipe.test.ts 67775d2f.
- The code diff is byte-equal to the diff section of EA's r3 re1b-trial.patch (sha256 44772880...), which adds only git's signature. The r3 patch differs from the r2 patch only in the tests/FLOOR lines (1404 -> 1409 instead of 1397 -> 1402). The six src and test blobs are the r2 kit blobs QA passed.
- The hand-back commit adds only handback/step-re1b/r1/HANDBACK.md (be443cad), changed-files.txt (3baec24f) and stat.txt (7c8626ef).
- HANDBACK.md quotes the code head 70bea7c8 and its tree 9431a9bf, and says why it cannot quote the tip's own sha. Base da1dd677, guide r3 sha and 501 lines, 1409/0, FLOOR 1409, step-size 390 (+389 -1), the three pin lines and the test sha256 d63c7216... are all correct.
- changed-files.txt equals git diff --name-status da1dd677 70bea7c8, and stat.txt equals git diff --stat. 
- handback-paths.py handback/step-re1b prints "handback paths: 0 hits". tools/checks/box-paths.ts prints "box-paths PASS" on the hand-back folder and on the 7 changed files, and on the kit and guide. A manual scan of the hand-back, src/art, the test and the added diff lines finds 0 box paths, and 0 token patterns.

## 3. Fresh-clone reruns (tip fef2bfc2, fresh npm ci, Node v24, TMPDIR on the same filesystem)

| Check | Result |
|---|---|
| npm ci | exit 0 |
| npm run green | 1409 tests, 1409 pass, 0 fail, check:floor OK (pass 1409, floor 1409), depcruise "no dependency violations found (198 modules, 557 dependencies cruised)", check:state OK (src), check:law OK (src), check:diff findings: 0 (base da1dd677), exit 0 |
| tests/FLOOR | 1404 -> 1409; the 5 RE1b tests pass (validator, interpreter, moss-crate, cache, bounded work) |
| npx eslint --max-warnings 0 . | exit 0 |
| npx tsc -p tools/tsconfig.json --noEmit | exit 2, only the 3 known lines (effect-designer/page.ts 101; tools/maker/home.ts 199 twice) |
| plants-re1b.py (clean committed tip) | a-g each "valid TS yes" and CAUGHT; restored: clean; PLANTS PASS; exit 0 |
| b2s smoke (port 18996) | 37 ok, SMOKE PASS, exit 0 |
| sh scripts/step-size.sh da1dd677 | "390 changed lines (+389 -1)", 10 under the 400 cap |
| Kit | handoff/steps/tests/step-re1b: plants-re1b.py OK |
| Tree | git status clean before the plants and after every run |

Plants a-f fail the same RE1b assertions as in the kit reviews. Plant g removes the canvas clipping and fails the bounded-work test after its child is killed at 5 s (5024 ms), which is a behaviour failure, not a crash.

## 4. The r1 must-fix on the built code

- recipe-bake.ts still clips both loops: rect uses max(y, 0) .. min(y + h, canvas h) and max(x, 0) .. min(x + w, canvas w); ellipse clips floor(c - r) .. ceil(c + r) to 0 .. size - 1.
- Timed bakes on the built code (19x27 canvas): ellipse rx=ry 2000 takes 5.6 ms, rx=ry 20000 takes 7.9 ms, rx=ry 1e9 takes 5.6 ms, and rect x -99999995, w 1e8 takes 2.9 ms. A huge ellipse overlapping from the left takes 10.1 ms, and a huge rect overlapping from the left takes 3.2 ms.
- A single huge ellipse on a 256x256 canvas takes 113.5 ms. 256 huge ops on 256x256 return recipeOverBudget in 200.7 ms.
- The output hashes of these cases equal the r2 kit outputs QA recorded (for example e8f2217c... for the huge ellipse and c2c96ec3... for the 1e8 rect).
- The moss-crate sample at tile 32 gives sha256 5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6. The 400 seeded random rects and ellipses from the r2 review give byte-identical RGBA to the r2 kit.

## 5. Pins

- tools/art-bake/body.ts blob 4977e22cad7ab3a146442c6eca93aadbef3cdef6.
- src/types/core-types.ts sha256 897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f.
- handoff/steps/tests/step-f3c-b2s/SHA256SUMS sha256 cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f.
- .dependency-cruiser.cjs blob 6fa4688e, sha256 fe8dcf6c5ede1957ba2bcd781ceb2c523614cce9896abaa01a44ec3a298d8c09, unchanged from base.
- gh-pages 081c9b942bcf3b7dd4ef1d93f9298810ba0e9c6b.

## 6. Build law and guide drift

- Scope: only the 7 Files-table paths change. tools, data, fixtures, package files, .dependency-cruiser.cjs, src/core, src/sim, src/project, src/editor and src/runtime are unchanged. 0 PNG changes and 0 mode 100755 files.
- Nothing outside src/art imports src/art, so there is no editor, runtime or project wiring yet. src/art has no Node import, and "art-bake" appears nowhere under src/.
- The cache is the bounded LRU sanctioned by CN-032 §4 and project-format r45 §6.10: caps RECIPE_CACHE_MAX_ENTRIES 64 and RECIPE_CACHE_MAX_BYTES 8 MiB, eviction of the least recently used entry, and no store of an entry larger than the byte cap.
- Law 12: budgets, defaults and cache caps are named constants, and the added lines have no new "??". sprite.ts put returns early for out-of-range x/y.
- Guide drift: none found. The code is the r3 guide's embedded diff. Guide r3 differs from r2 only in the base, the FLOOR values (1404 -> 1409), the "per op" wording QA suggested, and the recorded deferral of QA r1 note 6.
- HANDBACK.md records the deferrals for RE1c (ref trust, resolved tile, non-integer seed, unknown keys) in line with guide ruling 6.

## Notes (not blocking)

1. HANDBACK.md quotes the code head and its tree, not the tip, and explains that the hand-back commit cannot store its own sha. The quoted values are correct.
2. The HANDBACK header says "PR: opened by Chief Of Staff from the branch". That is template wording; no PR exists yet.
3. The builder counted plants with a throwaway spec-reporter shim and ran b2s with Chromium headless shell. Neither is committed. QA ran both as written, with Node v24 and Google Chrome.
4. The earlier QA notes still stand as recorded deferrals: the cache returns its stored object (callers must treat it as read-only), and the RE1c reader items.

## Repro (QA)

- Fresh anonymous clone on a filesystem with free inodes, TMPDIR set there: git ls-remote origin main gh-pages refs/heads/step/re1b-r1-chatA; fetch the branch; git log with author and committer for da1dd677..tip; git rev-list --count --merges; git merge-base; git merge-tree --write-tree origin/main <tip>.
- git diff --raw da1dd677 70bea7c8 against the guide Files table; compare git diff da1dd677 70bea7c8 with the diff section of re1b-trial.patch; git diff --raw 70bea7c8 fef2bfc2; read the 3 hand-back files; python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-re1b; node tools/checks/box-paths.ts on the hand-back and changed files.
- On the tip: npm ci, npm run green, npx eslint --max-warnings 0 ., npx tsc -p tools/tsconfig.json --noEmit, plants-re1b.py on the clean committed tree, the b2s smoke on a free explicit port, sh scripts/step-size.sh da1dd677, pins, kit sums, scope diff, git status.
- Time bakeRecipe on the stall repros with throwaway scripts and timeouts; compare output hashes with the r2 kit results; hash the moss-crate bake at tile 32.
