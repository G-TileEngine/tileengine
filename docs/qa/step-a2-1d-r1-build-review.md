# Phase 1c.2 Wave 2 Step A2-1d r1 Branch Review: bodyBase + Sockets/Anchors (slice 4 of 10)

**Verdict: `OK TO OPEN PR & MERGE`** (pending the CEO's typed merge OK for `56ca0aae`)

- **Reviewed:** 2026-12-28 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/a2-1d-r1-chatA`
- **Tip:** `56ca0aaea711877588ed2145f77be981a4a2eb4c` (`docs(handback): step A2-1d r1`, tree `95daca87ae31c3043f6c5e4074204c56f0dcccb4`)
- **Code head:** `15232834fcfc7c3fe86bf5dacd05dbc4b777b280` (`feat(art): step A2-1d bodyBase sockets and anchors`, tree `34504cb4cc38e3dc496c47dd797b97c91586a30c`)
- **Base / `origin/main`:** `7c0c99af76da19fb14e5d3042ae3d427b3a7fed9` (`docs(maker,qa): add step A2-1d r1 kit and kit review`, `FLOOR 1680`)
- **`origin/gh-pages`:** `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, unchanged
- **Kit review:** `docs/qa/step-a2-1d-r1-kit-review.md`, sha256 `f906543ce2055379afed4eb915f0dd2327fb8330dc203b78910c16dfb6631d49`, `79` lines, `OK TO SEND`.
- **Guide:** `docs/maker/steps/step-a2-1d.md`, sha256 `f4d077edbb4ecf225baca2ea4e8ca17c9a4aaa7cb09196269929c0af6e01c70c`, `494` lines, matching the approved kit and the hand-back.
- **Slice:** new `src/art/sockets.ts` registers the four `bodyBase` rigs and recipe `sockets`, resolves `at` (string or object form) and returns a placed copy of the op. `recipe-bake.ts` builds the anchor book once per v2 bake, resolves `at` before rasterising (unless the op is hidden or fails `when`), and records each named op's written box, with a carve's box taken from the pixels it cleared. `recipe-v2-ops.ts` no longer skips ops that carry `at`. `src/art/index.ts` re-exports the socket symbols. New `tests/art/a2-1d-sockets.test.ts`. `tests/FLOOR` goes from `1680` to `1685`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Detached checkout of the branch tip: tip `56ca0aae`, tip tree `95daca87`, code head (`HEAD^`) `15232834` and code tree (`HEAD^^{tree}`) `34504cb4` all match the reported values. The code head's parent is `7c0c99af`, which is `origin/main`.
- `git log origin/main..tip`: 2 commits, `15232834 feat(art): step A2-1d bodyBase sockets and anchors` and `56ca0aae docs(handback): step A2-1d r1`. Both have noreply author and committer emails.
- Merge-base of `origin/main` and the tip is `7c0c99af76da19fb14e5d3042ae3d427b3a7fed9`. `origin/main` has not moved since the cut. It is one docs-only commit after the kit trial base `11003131`, adding the guide and the kit review. Removing those two docs from the code tree `34504cb4` writes the trial tree `f0182b9933142ca0f38330bea8e7124c7d8f3cc9` exactly.
- `git merge-tree --write-tree origin/main origin/step/a2-1d-r1-chatA`: exit 0, 0 conflicts, writes `95daca87ae31c3043f6c5e4074204c56f0dcccb4` (the tip tree).
- `git diff --name-status origin/main HEAD`: exactly 11 files. The 8 product/test files are `M src/art/index.ts`, `M src/art/recipe-bake.ts`, `M src/art/recipe-v2-ops.ts`, `A src/art/sockets.ts`, `M tests/FLOOR`, `M tests/art/a2-1b-bool-carve.test.ts`, `A tests/art/a2-1d-sockets.test.ts`, `M tests/recipe-parity.test.ts`. The code head to tip diff adds only `A handback/step-a2-1d/r1/{HANDBACK.md,changed-files.txt,stat.txt}`. No change under `src/core/`, `src/sim/`, `tools/`, `scripts/`, `data/`, `src/project/` or `src/types/`, and none to `src/art/recipe-validate.ts`, `src/art/bases.ts` or `src/art/recipe-inspect.ts`.
- Blobs and line counts against the approved kit review: **8/8 match**. Each file ends with a newline.

| File | Blob | Lines |
|---|---|---|
| `src/art/sockets.ts` | `f6bf86b9f0b3566a49bd699d81879355ac5a4a0c` | 195 |
| `src/art/recipe-bake.ts` | `ec95258e65aaeacf9fc41ecf368c0204a260eb03` | 192 |
| `src/art/recipe-v2-ops.ts` | `9bcde6903e505f6d8b28e0c43bb9bdfae3a979de` | 164 |
| `src/art/index.ts` | `22715726805b4d85d425db3519da95095eddf5ff` | 18 |
| `tests/art/a2-1d-sockets.test.ts` | `3cd3bd34c50012ae37b33d1f37eba1e401e42aaa` | 83 |
| `tests/art/a2-1b-bool-carve.test.ts` | `0f6789dc4b5dc81213e49b92071627d0fe0dc48d` | 92 |
| `tests/recipe-parity.test.ts` | `e5fadfe5496ae8c0210492dd46f4510444743be5` | 49 |
| `tests/FLOOR` | `e41cd7af590171037af34321d044d3e5954ed300` | 1 (`1685`) |

- The sha256 values of all 8 files also match the "Shipped tests (sha256)" list in the hand-back.
- The guide and the kit review on the branch are the same blobs as on `origin/main` (`e180d363` and `66773392`), with the line counts and sha256 values above, and match the locked copies beside the kit.
- `scripts/step-size.sh origin/main`: `step-size: 314 changed lines (+307 -7)`, `150-400: normal`, exit 0. Under the `350` target and the `400` hard cap.
- **Pins 7/7 unchanged** on the tip and on `origin/main`: `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: 4/4 OK); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- `src/art/sockets.ts` imports only `src/types/art-recipe-v2-grammar.ts` and a type from `src/art/recipe-validate.ts`.

## 2. Hand-back

- `handback/step-a2-1d/r1/changed-files.txt` lists the same 8 paths with the same status letters as `git diff --name-status origin/main 15232834`.
- `stat.txt` is byte-identical to `git diff --stat origin/main HEAD -- src tests`: 8 files, 307 insertions, 7 deletions.
- `HANDBACK.md` (80 lines) names base `7c0c99af`, code head `15232834`, tree `34504cb4`, branch `step/a2-1d-r1-chatA`, guide sha256 and 494 lines, step size `314 (+307 -7)`, green `1685/1685` with `FLOOR 1685`, targeted `18` pass, depcruise 217 modules / 627 dependencies / 0 violations, and gh-pages `d1ba6d57`. All of these match this review. It says the code tree differs from the trial tree only by the kit docs, which the reconstruction above confirms. It reports the b2s `SHA256SUMS` and `core-types.ts` pins by content sha256 (`cb9e37b4...`, `897d51db...`) rather than by git blob; both content hashes match the files on the tip, and the git blobs are the pinned ones. It discloses that `npm ci` was not re-run on the builder side and that the smoke used a Chromium path because google-chrome was not on PATH there; neither was committed. It explains that the guide's Files table, not the brief's shorter scope line, adds the two existing-test updates, and that step size against `11003131` counts the kit docs. No product deviation is claimed, and none was found.
- `node tools/checks/box-paths.ts` on the three hand-back files and on the full branch diff: `box-paths PASS`. A raw grep for the box prefixes finds nothing in either.

## 3. Gates on the Branch Tip

- `npm ci`: exit 0.
- `npx tsc --noEmit -p tsconfig.json`: exit 0. `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `npm run green`: exit 0. `tests 1685`, `suites 9`, `pass 1685`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1685, floor 1685)`. `eslint --max-warnings 0` clean. `depcruise`: `no dependency violations found (217 modules, 627 dependencies cruised)`. `check:state OK (src)`. `check:law OK (src)`. `check:diff findings: 0 (base 7c0c99af)`.
- Targeted `node --test tests/art/a2-1d-sockets.test.ts tests/art/a2-1b-bool-carve.test.ts tests/art/a2-1c-finish.test.ts tests/recipe-parity.test.ts`: `18` tests, `18` pass, `0` fail.
- All `tests/art/*.test.ts` (16 files): `83` tests, `83` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `8941`, `8942`, `8943`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`.
- The working tree stayed clean after the runs. No Engine Architect verify script was run.

## 4. Socket and Anchor Probes on the Branch Tip

Scratch Node probes ran against the checked-out tip. Expected points were computed independently from the CN-038 B1 table, the anchor rules in the guide (target order, floor halves, canvas `foot`), and by comparing each anchored bake with the same op placed at absolute coordinates. Marker comparisons use a 1x1 rect, because a lone pixel also draws its outline neighbours.

- **Goldens:** `moss-crate@1` tile 32 `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`, tile 48 `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. The v2-lifted `moss-crate` parity fixture is byte-identical to v1 at tiles 32 and 48.
- **Rigs:** each of the 4 rigs registers 14 sockets and 8 regions. B1 `arbiter-v2b@1` sockets equal the CN-038 table, and its regions are the inclusive boxes. B2, B3 and B4 match the derived values recorded in the kit review, including B4 `eyes` `[13, 7]` and B4 `arm_R` `[13, 12, 15, 14]`.
- **bodyBase paints nothing:** with the only drawing op gated off, all 4 rigs bake fully transparent at tiles 32 and 48. Adding `bodyBase` leaves a plain v2 bake byte-identical, and inspect lists one row per op and none for `bodyBase`.
- **Every anchor on every rig:** all 10 anchor names on every socket and region of all 4 rigs, in string and object form: `1760` checks, `0` mismatches. A string `at` on a region uses `center`. Names that are both socket and region (`head`, `torso`, `belt`) resolve to the socket point for every anchor name.
- **Canvas anchors:** all 10 names on `24x28`, `16x16`, `31x9`, `9x31`, `1x1` and `256x256`, with default and explicit `foot`: `180` checks, `0` mismatches. With a v1 `base` at `ops[0]`, the baked grid is `24x28` and the canvas `bottomRight` anchor lands on `[23, 27]`.
- **Recipe sockets:** a recipe socket overrides a body-base socket and a body-base region of the same name, adds `sword_tip`, and works without `bodyBase`. Without `bodyBase`, `hand_R` and `face` are `unknown anchor target`. An earlier op id beats a socket of the same name. An unknown `bodyBase` is refused.
- **Every op kind with `at`:** `rect` (plain, and offset origin with sphere shade), `ellipse` (default and fractional offset centre), `stamp` (plain, flip and shift), `place`, `put`, `shape` with `circle`, `box`, `roundBox`, `capsule`, `poly`, `triangle`, `arc`, `roofGable`, `union`, `intersect`, `smin`, `subtract`, a nested tree, explicit `bounds`, and sphere shade `cx`/`cy`, plus `carve` with rect, ellipse and shape masks and a `target` layer carve, each under 4 placements (socket string, string with sibling `dx`/`dy`, region object with offsets, canvas object with offsets) at tiles 32 and 48: `216` comparisons, `0` differ, and every case painted or carved something.
- **Chaining and written boxes:** an A to B to C chain equals the absolute placement. An op covered by a later full-canvas rect keeps its own written box. A carve's cleared pixels form its box, and a later op anchors to it. A partly off-canvas op uses its post-clip box.
- **Offsets, clipping, sizes:** negative `dx`/`dy`, a point far outside the canvas (clipped to nothing), a partly clipped anchored rect and a fractional ellipse centre all match the absolute equivalents. On `48x56`, `16x16`, `32x20` and `24x28`, at tiles 32 and 48, for B1 and B4, body-base sockets stay in `24x28` template pixels.
- **Empty, hidden, skipped, forward:** the reader-valid fixture `v2 hidden layer valid` fails the bake with `anchorEmpty "head"`, and bakes once layer `body` is visible. The other `15` reader-valid v2 parity fixtures bake. A fully off-canvas op, a `put` with only off-canvas points, a carve that clears nothing, and a hidden-layer earlier id each give `anchorEmpty`. A later id and the op's own id give `anchorForwardRef`, including a later id named `canvas`. A layer id is not a target. `validateArtRecipe` and `readRecipeDoc` agree on `unknown anchor target` and `anchorForwardRef`.
- **Prototype names:** `constructor`, `toString`, `hasOwnProperty`, `valueOf` and `__proto__` as `at` targets are refused with `unknown anchor target "<name>"` by validation and bake. A socket literally named `constructor` resolves to its own point. `sockets` with `__proto__` is `bad socket "__proto__"`. `bodyBase: "constructor"` is `unknown bodyBase`.
- **Finish and inspect parity:** `bodyBase` + socket `at` + chained `at` + `carve` + `finish` all on (`selout`, `ao` radius 1, `dither: "bayer4"`, `outline: "ink"`) gives `bakeRecipeInspect` rgba byte-identical to `bakeRecipe` at tiles 32 and 48, with `42` ink pixels `#2a1630`. Every ink and transparent pixel has `opIndex -1` (`0` bad). Without finish, the anchored hand owns its `4` pixels and the chained `put` owns its `1`.
- **Deferred fields:** `mirrorX: true` on a rect placed by `at: "hand_L"` paints only its unmirrored pixels at `hand_L`. `mirrorX: { axis: "canvas" }` bakes. `shadow: "auto"` returns an empty shadow list.
- **Input document:** unchanged after `bakeRecipe` and `bakeRecipeInspect`.
- **Build law:** the added lines contain no `requestAnimationFrame`, timer, `Math.random` or clock. The anchor book is per bake. `256` chained anchored ops bake in about `4 ms`; `64` full-canvas anchored carves in about `3 ms`.

## 5. Remote Refs at End of Review

- `git ls-remote`: `refs/heads/main` `7c0c99af76da19fb14e5d3042ae3d427b3a7fed9`, `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/step/a2-1d-r1-chatA` `56ca0aaea711877588ed2145f77be981a4a2eb4c`. All unchanged.

## 6. Non-Blocking Notes

1. **Skipped ops with a bad `at`.** The kit review said a hidden or `when`-skipped op that carries `at` is skipped without resolving, so no error. On the branch, a hidden or `when`-skipped op whose `at` names an unknown target fails with `unknown anchor target`, and one whose `at` names a later id fails with `anchorForwardRef`. Both come from `validateArtRecipe`, which checks every op's `at` statically before the bake, and validation and the reader agree. This is consistent with the guide, which says unknown targets are refused by validation, and no Done-means line requires otherwise. It is recorded only so the kit review wording is not read as the contract.
2. **Derived rigs.** B2, B3 and B4 coordinates are derived, not filed, as the guide says.
3. **DSK contract example slot name.** The pre-existing `hairM` slot mismatch in the DSK v2 example remains; `recipe-validate.ts` is unchanged by this slice.
4. Interim items stay deferred as the guide says: `mirrorX` and `shadow: "auto"` to A2-1e.

## 7. Verdict

`OK TO OPEN PR & MERGE`. The branch may be opened as a PR and merged once the CEO gives the typed merge OK for `56ca0aae`.
