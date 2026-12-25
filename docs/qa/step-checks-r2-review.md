# Step Checks r2 Branch Review: Check B Core (`kit-presend`, Parts 1–5)

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `origin/step/checks-r2-chatA`
- **Tip:** `6036de249e03d40b3214065e9ea770921ee43934` (tree `b8334510742694009ef7436265b20fd0be517e40`)
- **Code head:** `a57743d090ae6d8ee0a21a09d3772b79d84de499` (tree `5294da38517e5c10f4487bdd29a05ec6f5e4160c`)
- **Base:** `origin/main` `a7ea6c41c554e3354f94b4f11d7c89f8524dec99` (Checks r2 v2 kit commit). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Git, Mergeability, Blobs, Size, Pins, Scope

- Tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) match the reported shas. Merge-base with `origin/main` is `a7ea6c41c554e3354f94b4f11d7c89f8524dec99`.
- Branch commits: `a57743d0` `feat(checks): step Checks r2 kit-presend` on the kit commit, then `6036de24` `docs(handback): step Checks r2`.
- `git merge-tree --write-tree origin/main HEAD` exits `0`, `0` conflicts, merge tree `b8334510742694009ef7436265b20fd0be517e40` (equals the tip tree).
- Code head vs base changes exactly the 3 Files-table files. Tip vs code head adds only `handback/step-checks-r2/r1/HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- **3/3 Files-table blobs match the locked Checks r2 v2 kit review byte-for-byte:**

| File | Action | Branch blob |
|---|---|---|
| `tests/FLOOR` | M | `00e37d62ba72347d62bc56900577efad0119a804` |
| `tests/tools/checks-kit-presend.test.ts` | A | `dbf4a8a8bc68fad36f44980225f9a768ea277810` |
| `tools/checks/kit-presend.ts` | A | `28aea23fa5f0447f7197a77d65ba029b88fc7402` |

- `docs/maker/steps/step-checks-r2.md` on `origin/main`: `482` lines, sha256 `960b81c7904fdfddfe79ee9ebf49eb3b15d57987aebe13bbacf6b8169ea148ea`, byte-identical to the locked v2 guide.
- **Step size:** `step-size: 400 changed lines (+399 -1) against a7ea6c41: 150-400: normal`. Exactly the `400` hard cap, as the v2 guide states.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched, 0 diff vs `origin/main`:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `scripts/check-diff.ts`, `docs/`.
- Locked kit reviews untouched, both mode `444`: v1 `step-checks-r2-kit-review.md` sha256 `94e7166103dd2b0c59e2bb9e4f5188d29a8022887286617ec014c4b938eaf606`; v2 `step-checks-r2-v2-kit-review.md` sha256 `e5220411529192b8f19d296ef0103179e1cb45df91a3f49d26c0b33c8a2aafa2`.

## 2. Handback Audit

- Exact 3-file set under `handback/step-checks-r2/r1/`: `HANDBACK.md`, `changed-files.txt`, `stat.txt`.
- `node tools/checks/box-paths.ts handback/step-checks-r2/r1`: `box-paths PASS`. Raw grep: `0` hits. `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-checks-r2`: `handback paths: 0 hits`.
- Claims checked against the branch:
  - Guide sha `960b81c7...`, `482` lines, r2 v2: match.
  - Base `a7ea6c41`, parent `b48fccfe`, code head `a57743d0`, code tree `5294da38`: match. The note that the code tree is not the EA trial tree `4e12340c` is correct, because this branch is cut from the kit commit, which adds docs. The three blobs still match the Files table.
  - `changed-files.txt` and `stat.txt` match `git diff` from the kit commit to the code head (`3` files, `+399 -1`).
  - Step size `400 (+399 -1)`: match.
  - Green `1596` pass, `0` fail, `FLOOR 1596`; targeted `14/14`; tools tsc `0`: match the independent runs below.
  - Shipped sha256 `b1ccf3b3...` for the test file and `90f29e12...` for `kit-presend.ts`: match. Blobs `dbf4a8a8` and `28aea23f`, `tests/FLOOR` `00e37d6`: match. `7` tests in the new file. Base `tests/FLOOR` blob `8ba317e` is `1589`.
  - Line refs match: `kit-presend.ts:13` usage, `:40` `parseArgs`, `:127` Law 13 regex, `:252` `runCheck`, `:257` `checkLock`, `:262` `printResult`; `checks-kit-presend.test.ts:36` first test; `tools/maker/home.ts:54`, `:94`, `:301`; `tools/maker/chrome.ts:44` Play label `Test`.
  - Pins and gh-pages `f025993b`: match.
- CEO attribution: the only CEO mention is the standing rule that Chief Of Staff publishes only after the CEO's typed OK. No design detail is attributed to the CEO.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: exit 0, `1596` tests, `1596` pass, `0` fail, `check:floor OK (pass 1596, floor 1596)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, `0` violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base a7ea6c41)`.
- `npx tsc -p tools/tsconfig.json --noEmit`: exit 0, no output.
- Targeted `tests/tools/checks-box-paths.test.ts` + `tests/tools/checks-kit-presend.test.ts`: `14` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6091`, `6092`, `6093`: each exit 0, `37 ok`, `SMOKE PASS`.

## 4. Live `kit-presend` from Tip `6036de24`

- Positive: `handoff/steps/tests/step-f3c-b2s` (`--file-mode 644`) with its smoke, built standalone play and built trial page (`?preset=combat-demo`), plus a combat-demo regression entry: exit `0`, `kit-presend PASS`, followed by `SHA256SUMS`-format lines.
- Dogfood on the locked v2 kit with the same pages and regression entry: exit `0`, `kit-presend PASS`.

| Case | Exit | Result | Time | Stack trace |
|---|---|---|---|---|
| M1 page with no `#board` | `1` | `kit-presend FAIL (1 reasons)`; `pages: standalone: #board is empty or flat colour` | `1221 ms` | none |
| M1 file mode `644` + absent `#nope` | `1` | `kit-presend FAIL (2 reasons)`; `lock: file mode ... is 644 want 444` and `regressions: absent-selector: selector #nope not visible` | `1234 ms` | none |
| M2 missing page file | `1` | `pages: standalone: missing page ...` | `324 ms` | none |
| M2 malformed `--pages` JSON | `1` | `pages: ... is not a JSON array` | `327 ms` | none |
| M2 non-array `--regressions` JSON | `1` | `regressions: ... is not a JSON array` | `331 ms` | none |
| M3 unknown check `hidden-sprites` | `1` | `regressions: unknown-check-entry: unknown check hidden-sprites` | `328 ms` | none |

The v2 fixes hold on the branch. Earlier `lock:` reasons stay in the output.

## 5. Non-blocking Notes

- Counted size is exactly `400`, the hard cap, above the `350` target. The guide and the handback both say so.
- The handback notes that the local page server starts listening before the `try`, so a listen failure would not be closed by `finally`. A listen on an ephemeral local port failing is not a case seen in this review, and the blob matches the reviewed v2 kit.
- `--out` remains parsed and unused, as in the v2 kit review.

## 6. Sign-off

**Verdict: `OK TO OPEN PR & MERGE`** for tip `6036de249e03d40b3214065e9ea770921ee43934`. Merge still needs the CEO's typed OK.
