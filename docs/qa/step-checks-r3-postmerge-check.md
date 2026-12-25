# Step Checks r3 Post-merge Check (PR #210)

**Verdict: `PASS`**

- **Checked:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge:** `4acc871c72b79e02c12798c4347ddc419095838a` on `origin/main` (PR #210)
- **Parents:** `1644766d5547fa7e741ccb49ebcc27a2ba3c7d90` + `a43c6b32e61e8f25ad1e17112580e4cf2f59f6eb`
- **Tree:** `913c7e8dcd4d7d607a768ac4f6da308a169989d3`
- **CEO OK:** `OK to merge a43c6b32`

## 1. Git State

- `origin/main` is `4acc871c72b79e02c12798c4347ddc419095838a`. Parents and tree match the reported values.
- `git diff a43c6b32 4acc871c` is empty (`0` lines). The merge tree is the reviewed branch tip tree. `origin/step/checks-r3-chatA` is still `a43c6b32`.
- `origin/gh-pages` is still `f025993bfbbb79732a59f7640b80066b013115e5`.
- From `1644766d` to the merge, the changes are the 3 Files-table files plus the 3 hand-back files.
- **3/3 Files-table blobs match the locked Checks r3 kit review:**

| File | Merge blob |
|---|---|
| `tests/FLOOR` | `f70509d547b9a0303026c640bd344df0ee400c65` |
| `tests/tools/checks-qa-verify.test.ts` | `38618055e8043e45f7436f6ab6fbe81d77783ba0` |
| `tools/checks/qa-verify.ts` | `cc3f2bec9ac0d72276a141048720dc5b9443e3da` |

- **Step size:** `step-size: 394 changed lines (+393 -1)` against `1644766d`. `tests/FLOOR` is `1601`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff vs `1644766d`:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`.
- `handback/step-checks-r3/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `box-paths PASS`, raw grep `0` hits, `handback paths: 0 hits`.
- Locked QA docs untouched, both mode `444`: kit review `step-checks-r3-kit-review.md` sha256 `f14aa0a9a44d58bc803e26f37790f640e32386b39ea9cc18c3633eed14ad2bf4`; branch review `step-checks-r3-review.md` sha256 `577dc8694fc5aa8fc703bb1f3f8d10a66941665c097036979590e4228303fdcb`.

## 2. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1601` tests, `1601` pass, `0` fail, `check:floor OK (pass 1601, floor 1601)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- On the merge commit, `check:diff` reports that `HEAD 4acc871c` is the base itself, so it checks only uncommitted lines. Rerun with base `1644766d`: `check:diff findings: 0 (base 1644766d)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- Targeted Checks tests (`checks-box-paths`, `checks-kit-presend`, `checks-pixel-proof`, `checks-qa-verify`): `19` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6171`, `6172`, `6173`: each `37 ok`, `0` not ok, `SMOKE PASS`.

## 3. Live `qa-verify` Spot-checks on `4acc871c`

| Case | Exit | Result |
|---|---|---|
| `publish` on `6330eb6b:f3c-b/`, local served folder, `--count 146`, `--commit e4f92472` | `0` | `qa-verify PASS` |
| Same, `index.html` with 1 byte appended | `1` | `sha256 mismatch for index.html`, `manifest sha256 mismatch for index.html` |
| `pr` on `origin/step/checks-r3-chatA`, `--base 1644766d`, `--guide docs/maker/steps/step-checks-r3.md`, `--skip-green`, `--out` | `0` | `qa-verify PASS`; `--out` is the title, `Verdict: PASS` and the 6-row gate table |
| `phone` valid Chrome 120 Hz table | `0` | `qa-verify PASS` |
| `phone` Game Space set labelled Chrome | `1` | `phone: setup: rm-gs-60: browser "Chrome" != expected "Android WebView"` |

No spot-check printed a stack trace.

## 4. Sign-off

**Verdict: `PASS`.** PR #210 is on `origin/main` as `4acc871c`, identical to the reviewed tip `a43c6b32`. Gates, smokes and the live `qa-verify` spot-checks pass. `gh-pages` was not changed.
