# Phase 1c.4 Step A2-1n r1 Post-Merge Check (PR #245): Roll 4 readability gate matches lint

**Verdict: PASS** (`POST-MERGE PASS`)

- **Checked:** 2026-12-31 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Current `origin/main`:** `727dc658d7bfc408ecdb338fb76ed414c3d7e0b4` (`docs(qa): add step A2-1n r1 build review and recipe authoring guide r3.2`, tree `b238b5689b8e6f0062eb578cf605b64846fba64b`)
- **Merge commit on `origin/main` (`HEAD^`):** `4155be080ad67878fa8f7f629b80c2e0fe6fe779` (`Merge PR #245: Phase 1c.4 A2-1n r1: Roll 4 readability gate matches lint`)
- **Parents:** `643bde8220272c449898c2c6d323d19dc38bf2a9` (`origin/main` before the merge, `FLOOR 1775`) + `cc6627ecb892a1a5897f8f132e46421a6a2b5b1a` (reviewed branch tip)
- **Tree:** `9c0727914310b1ce5a1d96a74a85c44ba761b095`

## 1. Git State and PR

- GitHub PR #245, "Phase 1c.4 A2-1n r1: Roll 4 readability gate matches lint", is closed and merged into `main` as `4155be080ad67878fa8f7f629b80c2e0fe6fe779` at 05:00:36 GMT on 31 Dec 2026. Its head is `step/a2-1n-r1-chatA` at `cc6627ecb892a1a5897f8f132e46421a6a2b5b1a`; its base was `643bde82`. It has 2 commits and 7 changed files (`+233 -6`).
- `origin/main` is `727dc658d7bfc408ecdb338fb76ed414c3d7e0b4`, with the single parent `4155be080ad67878fa8f7f629b80c2e0fe6fe779`. `git diff --name-status 4155be08 727dc658` changes only two documentation files: it adds `docs/qa/step-a2-1n-r1-build-review.md` and replaces `docs/maker/art/recipe-authoring-guide.md` with r3.2 (`2 files changed, 110 insertions(+), 4 deletions(-)`). The authoring guide changes only lines 78, 154, 156 and 158, with the same removed and added lines as the saved r3.1-to-r3.2 diff. Both entries in that guide package's `SHA256SUMS` pass (`2/2 OK`; `SHA256SUMS` itself has sha256 `efdd3f958c0b73199ea59bba1f6ec272c8be8785bb318faca6b4cfc9151726c2`).
- The merge's tree and the reviewed tip's tree are both `9c0727914310b1ce5a1d96a74a85c44ba761b095`. `git merge-tree --write-tree 643bde82 cc6627ec` writes the same tree (exit 0, 0 conflicts), and `git diff cc6627ec 4155be08` is empty.
- The reviewed tip `cc6627ec` has parent (code head) `a4ef66d4be18251348aa81465021dc2013d69b16` (tree `1f3abff1e1a2b6313194dbd8edbff63acd615ace`), whose parent is `643bde82`.
- `origin/step/a2-1n-r1-chatA` and `refs/pull/245/head` are still `cc6627ecb892a1a5897f8f132e46421a6a2b5b1a`. The earlier post-merge docs commit, the kit docs commit, the branch commits, the merge commit and the latest docs commit all carry noreply author and committer emails.
- `origin/gh-pages` is untouched at `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`.
- Against `643bde82`, the merge changes the 4 product/test files plus the 3 hand-back files (`7 files changed, 233 insertions(+), 6 deletions(-)`). With the following docs commit, `origin/main` differs from `643bde82` in `9 files changed, 343 insertions(+), 10 deletions(-)`. The hand-back commit adds only `handback/step-a2-1n/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- Chief Of Staff's saved verify-merge log records `RESULT PASS merge 4155be08` with `pass 1781 fail 0 (floor 1781)`; the saved verify-push log records `RESULT PASS push 727dc658` with the same test counts. The gates below were run again independently.

### Documentation on main

| File | Added in | Lines | sha256 | blob | Locked local copy |
|---|---|---:|---|---|---|
| `docs/qa/step-a2-1n-r1-build-review.md` | `727dc658` | 106 | `b066b57f89b3e672497d77e711eb1c4f9e00e032b98b944678d2f67f316a9fce` | `975ebb1b848b5abd679c0e33517abe7a79f3574a` | `step-a2-1n-r1-build-review.md`, identical |
| `docs/maker/art/recipe-authoring-guide.md` | `d3a4f2d7` | 269 | `d9fdbd893919ec39242be5efc2154b708103ba0b7fcf0129222f408e09a2a56e` | `2b222c82693ecb5e550422b3da3a4b34769eb831` | `recipe-authoring-guide-r3.2/recipe-authoring-guide.md`, identical |
| `docs/qa/step-sb-1r-r1-post-merge.md` | `f9f947cc` | 131 | `4ea4a77c8aa9474b5051758dc893ed5ae9e0498f10e68ed2fa983507517cdfbe` | `125d44b8f077dbeb03a65adc6c8eb249e0255274` | `step-sb-1r-r1-post-merge.md`, identical |
| `docs/qa/step-a2-1n-r1-kit-review.md` | `643bde82` | 164 | `a076fd09a8ab1dfa42958c337b37bbfd4ddc1594fee06d532f4379381634d1c0` | `eae820782461cea6890024a4fc141e0a30c0704d` | `step-a2-1n-r1-kit-review.md`, identical |
| `docs/maker/steps/step-a2-1n.md` | `643bde82` | 329 | `a897adbef25d640800a2c47bc9b179a13bdb0181c9cee263ef111d6e463fa115` | `235516e1b57935570aa7124eb79cd7ce6a8a2c85` | `a2-1n/step-a2-1n.md`, identical |

- The SB-1r r1 post-merge report was added by `f9f947cc`, the only commit between the previous checked main `3ae8c68a` and the kit docs commit `643bde82`. `f9f947cc` adds nothing else (`1 file changed, 131 insertions(+)`). `643bde82` adds only the A2-1n step guide and kit review (`2 files changed, 493 insertions(+)`). The authoring guide was first added earlier, in `d3a4f2d7`, and was replaced in `727dc658`.

### Product, pins and hand-back

- **Product/test blobs (same at `a4ef66d4`, `cc6627ec`, `4155be08`, `727dc658` and in the working tree): 4/4 match** the blob hashes in `docs/maker/steps/step-a2-1n.md` and the branch review. `git diff 643bde82 a4ef66d4` is byte-identical to the approved kit's `a2-1n-reference.diff`.

| File | Action | Blob | Lines |
|---|---|---|---|
| `src/art/debug-panels.ts` | M | `d280bad40939a42f96c5fe301e287b1997e75815` | 180 |
| `src/art/recipe-lint.ts` | M | `c68303b445edf2dd59b4c803cd4d2e6b5df5ce66` | 385 |
| `tests/FLOOR` | M | `68194d9781a41bea2f1ca6a4c979af56da947975` | 1 |
| `tests/art/a2-1n-roll4-gate.test.ts` | A | `3b9668c0c066754a81c6c380bedadbd94ff35351` | 119 |

- From the code tree, in a separate index, removing `docs/maker/steps/step-a2-1n.md`, `docs/qa/step-a2-1n-r1-kit-review.md` and `docs/qa/step-sb-1r-r1-post-merge.md` writes `0171c5a2e7e579b25cadcaf38b627a30cb72b392`, the approved kit trial tree.
- `tests/FLOOR` reads `1781` (base `1775`).
- **Step size:** the product step is `140` changed lines (`+134 -6`) against `643bde82`, under the `350` target and the `400` cap. On `origin/main`, `scripts/step-size.sh 643bde8220272c449898c2c6d323d19dc38bf2a9` prints `254 changed lines (+244 -10) against 643bde82: 150-400: normal` (exit 0).
- **Permanent pins unchanged (7/7):** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` `04c152c4f479f918dcf02f5d9664b5a13a9b567d`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` `879c838a48e8a6273c7ca34d8096c1d44dbdd0fe` (`sha256sum -c`: `4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`; `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee`. Each working file, current main, the merge and the base have the same blob.
- **Build law:** the `14` added `src` lines have `0` uses of `requestAnimationFrame`, timers, `Math.random`, clocks, network calls, local/session storage, new `Map` or chess references. `tools`, `scripts`, `src/runtime`, `tools/play-stage`, `data`, `tests/tools/golden`, `package.json` and `package-lock.json` are unchanged. `scripts/check-law.sh`: `check:law OK (src)`. `recipeReadGate` is shared by lint and Roll 4, and the skipped result uses the named `GATE_SKIPPED`. Only keeper decisions change; stored recipes are not modified. No phone rows are needed: `docs/maker/phase-1c4-slice-plan.md:34` specifies the A2-1k gate for this non-UI step.
- **Hand-back:** `handback/step-a2-1n/r1/changed-files.txt` is byte-identical to `git diff --name-status 643bde82 a4ef66d4`, and `stat.txt` is byte-identical to `git diff --stat 643bde82 a4ef66d4`. `git diff --check 643bde82 727dc658` is clean.
- **Box paths:** `node tools/checks/box-paths.ts` on the three hand-back files, the build review, the kit review, the SB-1r post-merge report, the step guide, the authoring guide, the full diff `3ae8c68a..727dc658` and this post-merge document: `box-paths PASS`. Raw grep for box paths on this post-merge document: `0` hits. The other scanned files have only approved guide references to the standard temporary directory, at `docs/maker/steps/step-a2-1n.md:7`, `docs/maker/steps/step-a2-1n.md:122`.

## 2. Automated Gates (freshly run on `origin/main` `727dc658`)

- `npm ci`: exit 0, 135 packages added (Node `v24.24.0`, npm `11.21.2`).
- `npx tsc --noEmit -p tsconfig.json` and `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- `npm run green`: exit 0; `1781` tests, `1781` pass, `0` fail, `0` cancelled, `0` skipped, `0` todo, `check:floor OK (pass 1781, floor 1781)`. `typecheck`, `typecheck:tools`, lint, depcruise (`no dependency violations found (225 modules, 664 dependencies cruised)`), `check:state OK (src)`, `check:law OK (src)`, `check:diff findings: 0`.
- `check:diff` inside green checks uncommitted lines because `HEAD 727dc658` is main. Run separately against `643bde82`: `check:diff findings: 0 (base 643bde82)`, exit 0.
- `npx depcruise --config .dependency-cruiser.cjs src tools`: exit 0, `no dependency violations found (430 modules, 1443 dependencies cruised)`.
- `npx depcruise --config .dependency-cruiser.cjs src`: exit 0, `no dependency violations found (225 modules, 664 dependencies cruised)`.
- Focused, `node --test tests/art/a2-1n-roll4-gate.test.ts`: `6 tests, 6 pass, 0 fail`.
- Smokes ran once each, one after another, after all other gates and the Roll 4 check finished, under the test lock, on free ports (not 6081 or 5903). Before each, no other smoke or headless Chrome was running:
  - b2s, port `9592`: exit 0, `37` ok, `0` FAIL, `SMOKE PASS`. GL equals the JS reference in all four comparisons with `0` px off by more than `2`, worst `1`. HUD ungraded: `0 of 631800 px` differ outside the board at `390` and `0 of 583200 px` at `360`.
  - f4b1, port `9593`: exit 0, `14` ok, `0` FAIL, `SMOKE PASS`.
- Check 11 input: s 18 down to 5 and back (27 steps). p95 is the proxy frame time (rAF callback) over 110 frames on the zoom walk.

| Width | Check 11 | texStorage2D | GL canvas | 2D canvas resizes | Look memory | p95 | Max frame |
|---|---|---:|---|---:|---:|---:|---:|
| 390 | ok | 0 | 1216x2048 unchanged | 0 | 33.25 MiB | 3.00 ms | 3.20 ms |
| 360 | ok | 0 | 1088x1920 unchanged | 0 | 27.89 MiB | 2.10 ms | 2.90 ms |

- The working tree stayed clean after the gates, and `HEAD` stayed `727dc658`. No Engine Architect verify script was run.

## 3. Bake, Roll 4 and Docs Recheck on `origin/main` `727dc658`

### Goldens and Roll 4 smoke

- **moss-crate@1** re-baked: tile `32`: 19x27, `5c8bbaec5d76e966b82415fbcfc1db7dcf3cbdbca4e4090e0a73fe5996a0e0f6`; tile `48`: 27x40, `6c7079fffd562877a099e714991f8256801cb452e7e57d7ed57180ff14853bd9`. Both match the expected goldens.
- **Treasure chest:** `tests/fixtures/bg-1a/hardened/treasure-chest.json`, base seed `0`, has op roles `body, roof, trim, trim, trim, trim`, so `recipeReadGate` skips the readability gate. At tiles 32 and 48, all 8 candidates are `keeper: true` with no reasons; on base `643bde82` all 8 were rejected with `weaponMerged`. All 8 candidates have pixels identical to the base, and picking and re-baking each candidate reproduces its pixels exactly.
- Built Maker (`node tools/maker/build.ts`) at commit `727dc658`, served at `/maker/` on port `9591`, headless Chrome 157.0.8103.78 with touch, 390×844 DPR 3. Fresh demo project → More → Bake Sketchbook → Roll 4 Variants rolled Moss Crate and showed four ✓ cards; variant 2 was then tapped. The treasure chest exists only as a test fixture, so its strip was rendered next in the same built page, with the same maker CSS, from the current `runRoll4` and `rollStripHtml` output and the actual candidate pixels, as in the branch review.
- **Errors:** `0` console or page errors, `0` external requests.

DOM boxes are `getBoundingClientRect()` in CSS px, copied from the probe output:

| Strip | Tile | Mark | Dimmed | x | y | w | h | Non-transparent canvas px |
|---|---:|---|---|---:|---:|---:|---:|---:|
| Moss Crate (Maker) | 1 | ✓ | no | 12 | 684 | 87 | 80 | 1355 |
| Moss Crate (Maker) | 2 | ✓ | no | 105 | 684 | 87 | 80 | 1355 |
| Moss Crate (Maker) | 3 | ✓ | no | 198 | 684 | 87 | 80 | 1355 |
| Moss Crate (Maker) | 4 | ✓ | no | 291 | 684 | 87 | 80 | 1355 |
| Treasure chest | 1 | ✓ | no | 0 | 12 | 93 | 80 | 316 |
| Treasure chest | 2 | ✓ | no | 99 | 12 | 93 | 80 | 316 |
| Treasure chest | 3 | ✓ | no | 198 | 12 | 93 | 80 | 316 |
| Treasure chest | 4 | ✓ | no | 297 | 12 | 93 | 80 | 316 |

- **Screenshot pixels:** the decoded Moss Crate (Maker) screenshot is 1170×2532, and its four cards contain 189, 218, 232, 203 distinct colours; the decoded Treasure chest screenshot is 1170×420, and its four cards contain 245, 264, 275, 248 distinct colours.
- **Inline inspection:** both screenshots show four undimmed cards, each with a ✓ and a drawn sprite. The full Maker screenshot shows no overlap, and the Bake bar remains visible above the bottom edge.

| Screenshot (mode 444, inspected inline) | Device px | sha256 |
|---|---:|---|
| `a2-1n-r1-qa-shots-postmerge/maker-moss-crate.png` | 1170×2532 | `6f5d1f70b944582133f353daa056b5edf0e5d5cc541c84bf156c09fb80b5b9a6` |
| `a2-1n-r1-qa-shots-postmerge/treasure-chest.png` | 1170×420 | `a3a6606ae2882990840fbeea08d27f7b6903633343c0978bc3792d3477d6ac5e` |

### Docs versus code: authoring guide r3.2

| Line | Guide claim | Code on main | Result |
|---:|---|---|---|
| 78 | 12 roles, read by `lintRecipe`, Roll 4 and the finish passes; `part` is a free label matching `/^[a-z][a-z0-9_-]{0,31}$/` | `src/types/art-recipe-v2-grammar.ts:14` lists the same 12 roles; `:4` and `:137` enforce that pattern for `part`. `src/art/recipe-lint.ts:200`, `:260`, `src/art/debug-panels.ts:165`, `:170`, and the finish pass `src/art/sel-out.ts:29`, `:46` read roles. | Match |
| 154 | On v2, lint and Roll 4 run the 1× gate only if some op has role `face`, `eyes`, `weapon` or `held`; face = `face`, `head`, `eyes`; eyes = `eyes`; weapon = `weapon`, `held` | `READ_ROLES` at `src/art/recipe-lint.ts:43`; `recipeReadGate` at `:197-202` skips only v2 recipes without those roles (v1 always runs). Regions are defined at `src/art/readability.ts:18` and `:95-97` by `FACE_ROLES` and `WEAPON_ROLES`. | Match |
| 156 | Once the gate runs without a `weapon` or `held` role, authored iron, steel or leather pixels in the outer quarters of the silhouette, outside the head areas, are checked as weapons | `src/art/readability.ts:11-12` (outer quarter 0.25, head box `[3, 1, 18, 8]`, base 24×28, top 35%), `:30` (iron, steel, leather), `:80-97`: the silhouette is measured from all opaque pixels, including the outline; outline pixels are skipped; an explicit weapon role restricts the region to weapon and held roles. The palette agrees: `steel8` shares no colour with those three ramps, and `roof_wood` step 0 equals `leather` step 0 (`#2c1a0e`). | Match |
| 158 | Roll 4 passes op roles to `gateReadability1x` and skips exactly when lint does; a gate or Art Health failure makes the candidate `keeper: false` and dimmed | `src/art/debug-panels.ts:165`, `:170-172` uses the same `recipeReadGate` as `src/art/recipe-lint.ts:259-260`. `keeper` is `health.ok && read.pass`, so Art Health can fail a candidate independently. `tools/maker/sketchbook-roll.ts:20-21` dims flagged cards. Roll 4 still returns every candidate, and the original recipe can still be baked independently of the Roll 4 result (`tools/maker/sketchbook.ts:139-140`). | Match |

- **Earlier SB-1r notes (informational):** neither is fixed. `docs/maker/phase-1c4-checklist.md:12` still lists SB-1r as unchecked (`- [ ]`). `docs/maker/art-recipe-v2-bake-sketchbook-arch.md:217` still says reference extraction gives `REF_RAMPS_MIN = 4` to `REF_RAMPS_MAX = 6` ramps, although the SB-1r step guide (`docs/maker/steps/step-sb-1r.md:78`) records 3 ramps for a two-colour picture.

## 4. Remote Refs at End of Check

- `git ls-remote`: `refs/heads/gh-pages` `d1ba6d570ada9bb02cd916067ec0ef78e9d243c7`, `refs/heads/main` `727dc658d7bfc408ecdb338fb76ed414c3d7e0b4`, `refs/heads/step/a2-1n-r1-chatA` `cc6627ecb892a1a5897f8f132e46421a6a2b5b1a`, `refs/pull/245/head` `cc6627ecb892a1a5897f8f132e46421a6a2b5b1a`. All unchanged.

## 5. Non-Blocking Notes

1. `scripts/step-size.sh` on `origin/main` counts the post-merge docs. Against `f9f947cc` it prints `747 changed lines (+737 -10)`, exit 1; against `3ae8c68a` it prints `878 changed lines (+868 -10)`, exit 1, because those bases also count earlier documentation. The product step remains `140`.
2. `docs/maker/phase-1c4-checklist.md:12` (SB-1r) and line 13 (A2-1n) are still unchecked. `docs/maker/features.md:3` is explicitly a snapshot of `d0985ba1`.
3. The architecture note at `docs/maker/art-recipe-v2-bake-sketchbook-arch.md:217` still differs on the minimum number of reference colour ramps.
4. The delivered r3.2 authoring guide still introduces itself on line 3 as "Guide r3.1. Everything here matches `main` `ef605cce` (project-format r49)." The file is the exact approved r3.2 file, and its four changed lines match the code; only this introduction label is stale.
5. The hand-back's timing paragraph still has the wording noted in the build review: it says timings were measured on the kit tree, which already had the fix, and then on the build tree. No product change is needed.
6. `npm ci` printed that it found 10 dependency vulnerabilities (9 moderate, 1 critical), the same count as in the previous post-merge check. `package.json` and `package-lock.json` are unchanged by this merge.

## 6. Verdict

**PASS (`POST-MERGE PASS`).** PR #245 merged the reviewed tip `cc6627ec`, the merge tree equals the reviewed tree `9c072791`, the following commit changes only the two expected documents, the SB-1r post-merge report and the other review docs match their saved copies, the moss-crate goldens are unchanged, all four treasure-chest variants are keepers with 0 console errors, authoring guide lines 78, 154, 156 and 158 match the code, all gates and both smokes pass, all 7 pins are unchanged, and `gh-pages` is untouched.
