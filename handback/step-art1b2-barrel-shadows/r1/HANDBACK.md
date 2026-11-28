# Hand-back step-art1b2-barrel-shadows r1
Step file: docs/maker/steps/step-art1b2-barrel-shadows.md (r1, sha256 68cd1472cbf4eeb92e6100f6a4ecf43b1cc8fab4223e960aee622b91eea5f947)
Base commit: d8527913adbf789ebc154f14d5b59a4a22d2efe1     Head commit: 47ec3c7976903a0c47594c0f167aa6fb5fde4139     Tree: f68c6caf60b5f984f4b2dd8916c9dc69510d73d9     Branch: step/step-art1b2-barrel-shadows-r1-chatA     PR: opened by Chief Of Staff from the branch
Node: v22.23.3     npm: 10.9.9     rg: ripgrep 14.1.1 (rev 4649aa9700)

## Changed files
M	tests/tools/art1b1-shade-core.test.ts
A	tests/tools/art1b2-barrel-shadows.test.ts
M	tools/art-bake/bake.ts
A	tools/art-bake/recipes/barrel.ts
M	tools/art-bake/recipes/crate.ts
M	tools/art-bake/recipes/lantern.ts
M	tools/art-bake/recipes/rock.ts
M	tools/art-bake/sprite.ts

## Green
npm test: 1212/0/0/0    typecheck: exit 0    lint: exit 0    deps: exit 0    check:state: exit 0    check:law: exit 0
Code head: 47ec3c7976903a0c47594c0f167aa6fb5fde4139
Code tree: f68c6caf60b5f984f4b2dd8916c9dc69510d73d9
Tip: this hand-back commit. A commit cannot store its own sha; the hand-back message quotes the full tip sha. Check: `git rev-parse HEAD^` is the code head above.
`npm ci && npm run green` exited 0 (1212 pass, 0 fail; floor 1209 + 3 = 1212).
tools tsc (`npx tsc --noEmit -p tools/tsconfig.json`): only the 3 base errors, exit 2 from tsc itself:
- tools/effect-designer/page.ts(101,28) TS18047
- tools/maker/home.ts(156,221) TS7053
- tools/maker/home.ts(156,266) TS7053

## Plants
handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, before the code commit and again on the code head. The tree was clean afterwards.
handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, before the code commit and again on the code head. The tree was clean afterwards.

## Port check
`node tools/art-bake/bake.ts /tmp/b 32 48` printed:
```
crate-32.png 19x27 foot 10,26 99ef690d60bf8dab906d85236e4a11001152a39445fd2cae787e03fab0fbcc88
crate-48.png 27x40 foot 14,39 97047142d2bc1409abb3bd50d5442c5f5c5b522d7bca9c727e9acafb4b8d5984
barrel-32.png 17x22 foot 9,21 3cece1b77e15fd21d8f8fcb576729950496d462c590d447b90045e39bec180d2
barrel-48.png 23x31 foot 12,30 9be6b10957cab1559e9c920ec7726fe90e41272bfef56c370dbdc6cde1dcf60c
rock-32.png 29x21 foot 13,17 dbeb8b41fae682badc801abcb03f6e7552b2b66aa93926689f7657b2a9feb215
rock-48.png 43x31 foot 20,25 fa49fcaa67eb7fa7319f1fab4c3a9cbbc58f43cf0cdc5c5f69b5ccdd5f21f216
lantern-32.png 12x32 foot 6,30 bb33ae6028e31e9f0b18b4f6713ec8daf3d24881db37f624a61f740ff0ffa5a9
lantern-48.png 19x49 foot 9,45 643c5c02c77909f90338784457d730b462c414946075f8c367e7de10f27ae7f2
```
`/tmp/b/manifest.json` hash for tiles 32 and 48: `ef216fc42063bf0f373386a8b1a12fb7787dea964a6abdc7879acd3e067f1d21`. The barrel-32 row has `"k": 1.3` and the shadow `["e", 1.4, -0.5, 6.969230769230769, 2.2]` then the polygon. Default tiles `[32]` (`node tools/art-bake/bake.ts /tmp/b32`) hash: `d12bc6625b1b089be5d2cf4a3608910966a0d9967ca50c8ab2cb21172470f2c6`.

## Smoke
Not run: no UI or export file changed (git diff names only tools/art-bake/** and two tests).

## Rule 8 scan
New control flow is one statement per line, with braced bodies. The only new braceless `if` forms are `if (…) continue;` (the barrel pixel that is neither body nor hoop) and `if (…) return …;` in `lidStep` (the rim ring). The rim return's nested `? :` is one expression, not a second statement. `crate()`'s existing one-line `if`s were not rewritten. `bake.ts`'s existing one-line throw and the CLI's braceless `for` were not rewritten. No chained headers. `crate6`, `barrel6`, `rock` and `lantern` each return one object. Nothing was joined onto a header to fit a cap.

## Size
`git diff --numstat d8527913adbf789ebc154f14d5b59a4a22d2efe1 -- . ':!handback/**' ':!package-lock.json'` is 146 additions, 18 deletions, 8 files, counted 164. The limit is 170. Each file is on its trial cap.

| File | + | − | Counted | Cap |
|---|---|---|---|---|
| tests/tools/art1b1-shade-core.test.ts | 2 | 2 | 4 | 4 |
| tests/tools/art1b2-barrel-shadows.test.ts | 48 | 0 | 48 | 48 |
| tools/art-bake/bake.ts | 10 | 9 | 19 | 20 |
| tools/art-bake/recipes/barrel.ts | 68 | 0 | 68 | 72 |
| tools/art-bake/recipes/crate.ts | 10 | 1 | 11 | 12 |
| tools/art-bake/recipes/lantern.ts | 3 | 3 | 6 | 6 |
| tools/art-bake/recipes/rock.ts | 3 | 3 | 6 | 6 |
| tools/art-bake/sprite.ts | 2 | 0 | 2 | 2 |
| Total | 146 | 18 | 164 | 170 |

## Shipped tests (sha256, unchanged)
457c023621dddb3aa1ed9b8427d38961c76e8627fb3a9356e0bda1c02b1c3ed7  tests/tools/art1b2-barrel-shadows.test.ts
Kit `sha256sum -c SHA256SUMS` in handoff/steps/tests/step-art1b2-barrel-shadows passed. The kit was not edited. The shipped test does not read `ref/`.

## Helpers & self-review (required)
- Helper d0545b44-9ae3-4992-abe6-989ce6cf6190: asked to review the uncommitted diff for the 8-file list, the 164 count, Rule 8, every plant anchor, the unchanged `crate()` body, the rock `shade` name, and `Math.random`/`Date`/`performance`. It returned no verdict and was stopped before this hand-back. It did not edit the tree.
- Kit script handoff/steps/tests/step-art1b2-barrel-shadows/plants-art1b2.py: 18/18 caught, twice (before the code commit and on the code head). The tree was restored both times.
- Kit script handoff/steps/tests/step-art1b1-shade-core/plants-art1b1.py: 38/38 caught, twice (before the code commit and on the code head). The tree was restored both times.
- One-off command files: none. The cap check, the bake, and the green run were inline shell, not saved scripts. Their logs are /tmp/art1b2-green.txt, /tmp/art1b2-plants.txt and /tmp/art1b1-plants.txt, copied into this folder where the hand-back asks for them.
- Self-review: Acceptance done. `npm ci && npm run green` 1212/0. Tools tsc only the 3 base errors. Shipped test sha unchanged. Plants 18/18 and 38/38. Port check prints the eight pinned lines and both manifest hashes. Smoke not run, as the guide says. Rule 8 scan clean (section above). Counted 164, each file on its cap, under the 170 limit. Diff names only the 8 Files-list paths plus this hand-back. QA checklist: G1 done (shipped sha, plants 18/18 and 38/38); G2 done (root typecheck exit 0; tools tsc still only the 3 base errors); G3 done (src untouched); G4 done (quoted signatures kept; Shadow and Made are the two lines the guide quotes); G5 done (do-not-touch paths absent from the diff; `crate()` body unchanged); G6 done (only the 8 Files-list paths plus this hand-back); G7 done (164, under 170, each cap held); G8 done (lint, deps, check:state, check:law exit 0); G9 done (decisions below); G10 done.

## Decisions & deviations (5–10 lines)
- No deviation from the quoted interfaces, the plant anchors, or the two `.sprite` edits in the ART1b1 test. The shipped test is the kit file, byte for byte. Nothing else in that ART1b1 test changed.
- Base is d8527913adbf789ebc154f14d5b59a4a22d2efe1 (tree 789b8977d101541ddbe0a2497eaf90cdab630c12), the ART1b1 merge plus the QA r2 review doc. The product tree is ChatA's accepted rewrite, not the trial tree 50f10b56. Counted lines against this base are 164, the same total CoS got after the three mechanical adaptations.
- `recipes/barrel.ts` is a port of `barrel_grid` and `barrel6`, not a copy of `ref/parked-barrel.ts`. The parked file keeps its own `roundEven` and `clip`, and it does not match the plant anchors. Private helper: `lidStep`. `SIZES` is the guide's 32 and 48 table. `SCALE` is 1.3 for the crate and the barrel, and 1.25 for the lantern (already there). Every shadow number is the Python's. `k` is `(tile / 32) * SCALE`. Python's `round()` is `roundEven` from `blocks.ts`. Nothing is kept between bakes.
- `crate()` is unchanged. `crate6` wraps `gridSprite(crate(tile))`. `w` is the grid width divided by `k` and then by 2, as `crate6` and `barrel6` do in Python. The rock local stays named `shade`. `bake.ts` keeps the lantern, rock, crate import order and adds `barrel6` after `crate6`. `RECIPES` is `{ crate: crate6, barrel: barrel6, rock, lantern }`.
- The shipped test's pins are literals. It does not read `ref/`. Smokes were not run. No new dependency. No `Math.random`, `Date`, or `performance` added in tools/art-bake. `palette.json`, `palette.ts`, `blocks.ts`, `png.ts`, and the kit were not edited.

## Next step (optional proposal)
- ART1c (stamps, trees, bushes, fence) should branch from this step's merge.
