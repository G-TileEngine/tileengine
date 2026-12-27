# Phase 1c.2 Step DSK-v2a r1 Post-Merge Check (PR #225): Shared art-recipe v2 Grammar Module (slice 1 of 2)

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `f2247c6bad4fcfa11c8e2fd1681eabef42015310` (`docs(qa): add step DSK-v2a r1 build review`, tree `062503addf143e4b48c20b39e9144c9cf163665a`)
- **Merge commit on `origin/main` (`HEAD^`):** `562d96a0b0d8b21202f20f2d011e73eb91650096` (`Merge PR #225: Step DSK-v2a r1: shared art-recipe v2 grammar module`)
- **Parents:** `82b6bcd58d0a98569834a66253f7e56ac00cd92b` (`origin/main` before the merge, `FLOOR 1664`) + `ab9651ae2d6533b75c7485cae6a2f41b0971ad40` (reviewed branch tip)
- **Tree:** `9c568409245fd6d010b223e58c0a19c5ca1e0bed`
- **CEO merge OK:** `OK to merge ab9651ae` (2026-12-27, London time, UTC+0)

## 1. Git State

- `origin/main` is `f2247c6bad4fcfa11c8e2fd1681eabef42015310`, with parent `562d96a0b0d8b21202f20f2d011e73eb91650096` and tree `062503addf143e4b48c20b39e9144c9cf163665a`. `git diff --name-status 562d96a0 f2247c6b` adds only `docs/qa/step-dsk-v2a-r1-build-review.md` (blob `3d8bf520807194dc9dc7368561b3f409ce0cc9b8`, `76` lines, `76 insertions(+)`), sha256 `a416ef805a885b7dec8fa76a3e2826b056479b7c28056f700d30a909b7cfd851`, byte-identical to the locked build review (mode `444`).
- The merge `562d96a0b0d8b21202f20f2d011e73eb91650096` has parents `82b6bcd58d0a98569834a66253f7e56ac00cd92b` and `ab9651ae2d6533b75c7485cae6a2f41b0971ad40`, and tree `9c568409245fd6d010b223e58c0a19c5ca1e0bed`. All match the report, and the tree equals `git merge-tree --write-tree 82b6bcd5 ab9651ae` (`9c568409245fd6d010b223e58c0a19c5ca1e0bed`, exit 0, 0 conflicts), the same tree the branch review recorded.
- The reviewed tip `ab9651ae` has parent (code head) `aa5f1451bbe6aa9b2fdd5c790a28947ccf06c4c1` (tree `4b8aa02da1063458511d612a3f4726e1304d2993`), whose parent is the kit commit `cb588948fad0a5ab7cd532e9a787cafc57a11bd6`. The merge-base of `82b6bcd5` and `ab9651ae` is `cb588948`.
- `origin/step/dsk-v2a-r1-chatA` and `refs/pull/225/head` are still `ab9651ae2d6533b75c7485cae6a2f41b0971ad40`. The remote `refs/heads/main` agrees with the clone.
- `git diff --stat ab9651ae 562d96a0` shows only `docs/maker/combat-test-realm.md` (`1 file changed, 7 insertions(+)`): the two docs-only `origin/main` commits `871b467a` and `82b6bcd5` that landed after the branch base `cb588948`. `git diff --name-status 82b6bcd5 ab9651ae` shows that file as modified (`7` deletions) plus the 4 branch files, so the merge kept `origin/main`'s later docs and added exactly the branch files.
- **PR #225** (GitHub API): title `Step DSK-v2a r1: shared art-recipe v2 grammar module`, state `closed`, `merged: true`, merged at 21:39 London time (UTC+0), `merge_commit_sha` `562d96a0b0d8b21202f20f2d011e73eb91650096`, head `step/dsk-v2a-r1-chatA` `ab9651ae`, base `main` `82b6bcd5`, `2` commits, `4` changed files, `+406 -0`. Open pull requests: `0`.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7` (remote agrees, re-checked at the end).
- Against `82b6bcd5`, the merge changes the 1 product file plus the 3 hand-back files (`4 files changed, 406 insertions(+)`). `origin/main` adds only the build review on top of that (`5 files changed, 482 insertions(+)` against `82b6bcd5`).
- `docs/maker/steps/step-dsk-v2a.md` on `origin/main`: sha256 `e155f9b211de407030c541f1f5d7f5fb197a5dba7b53df7c91279cbda7c57d9d`, `393` lines, the locked kit guide.
- **Product blob (same at `562d96a0`, `ab9651ae` and `f2247c6b`):**

| File | Action | Blob |
|---|---|---|
| `src/types/art-recipe-v2-grammar.ts` | A | `89dda2a25162d628325736e29af4fca4f815beaa` |
| `tests/FLOOR` | unchanged | `eeda1003324b0b4f81e476a28ae6e5afd6b5673a` |

- `src/types/art-recipe-v2-grammar.ts` is `333` lines, sha256 `e21a7e33d5825401d38c46ca9a29b3029ac37cae6a5b081838e0ea629a7dcccf`, the locked kit Files-table blob. `tests/FLOOR` reads `1664`.
- **Step size:** with the merge `562d96a0` checked out, `sh scripts/step-size.sh 82b6bcd5` prints `step-size: 333 changed lines (+333 -0) against 82b6bcd5: 150-400: normal`, and against `cb588948` `340 changed lines (+340 -0)` (`150-400: normal`), exit 0. On `origin/main` `f2247c6b` the same commands print `409 changed lines (+409 -0)` against `82b6bcd5` and `416 changed lines (+416 -0)` against `cb588948`, because they count the `76`-line QA build review doc added after the merge (`333 + 76 = 409`; plus the `7` later `combat-test-realm.md` lines against `cb588948`); the product step size is unchanged.
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d` (sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`); b2s `SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`, `sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`.
- **Untouched paths vs `82b6bcd5`:** `src/project/`, `src/art/`, `src/core/`, `src/sim/`, `src/rules/`, `src/types/core-types.ts`, `src/editor/`, `tools/`, `scripts/`, `package.json`, `package-lock.json`, `.dependency-cruiser.cjs`, `data/`, `tests/` and `docs/maker/` all `0` diff. Under `docs/` only `docs/qa/step-dsk-v2a-r1-build-review.md` is added.
- **Callers:** no file under `src/`, `tests/`, `tools/`, `scripts/` or `data/` other than the module itself names `art-recipe-v2-grammar`. The module stays an un-wired leaf until `DSK-v2b`.
- **Build law spot check:** `src/types/art-recipe-v2-grammar.ts` has `0` `import` lines and `0` uses of `requestAnimationFrame`, `setInterval`, `setTimeout` or `Math.random`.
- **Hand-back:** `handback/step-dsk-v2a/r1/` holds exactly `HANDBACK.md` (`70` lines), `changed-files.txt` and `stat.txt`. `changed-files.txt` and `stat.txt` match `git diff --name-status` and `git diff --stat` of `cb588948..aa5f1451` (`1 file changed, 333 insertions(+)`). `node tools/checks/box-paths.ts handback/step-dsk-v2a/r1`: `box-paths PASS`.

## 2. Automated Gates (freshly run on `origin/main` `f2247c6b`)

- `npm ci`: exit 0 (Node `v24.24.0`, npm `11.21.2`).
- `npm run green`: exit 0; `1664` tests, `1664` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1664, floor 1664)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`213` modules, `609` dependencies, no violations), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green compares against `HEAD` because `HEAD` is `main` (`HEAD f2247c6b is the base itself (main): only uncommitted lines are checked`). Run separately against `82b6bcd58d0a98569834a66253f7e56ac00cd92b`: `check:diff findings: 0 (base 82b6bcd5)`, exit 0. Also against `cb588948`: `findings: 0`, exit 0.
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0.
- `node --test tests/art/*.test.ts tests/project/*.test.ts tests/project/load/*.test.ts`: `129` tests, `129` pass, `0` fail.
- `node tools/checks/box-paths.ts docs/qa/step-dsk-v2a-r1-build-review.md`: `box-paths PASS`; raw grep for the six box-path prefixes: `0` hits.
- `3x` b2s smoke, sequential, ports `4281`, `4282`, `4283`: each exit 0, `37 ok`, `0` FAIL, `SMOKE PASS`. GL equals the JS reference with `0` px off by more than `2`, worst `1`; the zoom walk reallocates nothing (look memory `33.25 MiB` at `390`, `27.89 MiB` at `360`); HUD ungraded `0` px differ outside the board.
- The working tree stayed clean after the gates, and `HEAD` stayed `f2247c6b`.

## 3. Carried Required Item for DSK-v2b

- **Required, not blocking this merge:** the branch review ruled Helper 1's note non-blocking for `DSK-v2a` and required for `DSK-v2b`. Re-probed on `origin/main` `f2247c6b`: a `put` op with `step: 2` and `shade: 0.5` and no `tone` returns `null` (accepted). `put` with `step` + `tone`, `shade` + `tone`, or `step` + `shade` + `tone` returns `recipeInvalid: tone conflicts with step/shade`; `put` with only `step`, only `shade`, only `tone`, or none returns `null`.
- Line 189 of `src/types/art-recipe-v2-grammar.ts` is still `return tone && (raw["step"] !== undefined || raw["shade"] !== undefined) ? bad("tone conflicts with step/shade") : null;`, which rejects a `tone` conflict but not `step` with `shade`. CN-037 §4, `docs/maker/data/project-format.md` r48 and the guide all say: on `put`, at most one of `step`, `shade`, `tone`.
- **Required for the `DSK-v2b` kit review:** add `src/types/art-recipe-v2-grammar.ts` to the `DSK-v2b` Files table with a change that rejects a `put` carrying both `step` and `shade` (with or without `tone`) as `recipeInvalid` with reason `tone conflicts with step/shade`, and add a parity case for `put` `step` + `shade` with no `tone` that both readers must reject with that reason. `DSK-v2b` must not get `OK TO SEND` without both. The module still has `0` callers on `origin/main`, so nothing reaches it until `DSK-v2b` wires the readers.

## 4. Carried Non-Blocking Notes

- The branch review's other carried notes still apply and none blocks: the guide's stale line counts (`331`/`330` against the real `333`) stay as kit prose; bake-time checks (`anchorEmpty`, SDF evaluations) belong to `A2-1a`+; the temporary `DSK-v2b` bake guard that refuses `formatVersion === 2` until `A2-1a` is not part of this slice and is absent, as expected.

## 5. Verdict

**PASS (`POST-MERGE PASS`).** The merge tree equals the reviewed merge of `82b6bcd5` and the branch tip `ab9651ae`, the doc push adds only the locked build review, the grammar blob is the reviewed blob `89dda2a2`, all gates and smokes pass, and `gh-pages` is untouched. The `put` `step` + `shade` rejection and its parity case remain required items for the `DSK-v2b` kit review.
