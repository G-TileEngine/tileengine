# Step Checks r3b Post-merge Check (PR #211)

**Verdict: `PASS`**

- **Checked:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent check from a fresh anonymous clone)
- **Merge:** `46dff824c14a1a34346e6b60a289ccd895051ff9` on `origin/main` (PR #211)
- **Parents:** `eb5567f535762a8495d31dad3a146b82c0de491f` + `9772c5b009a74131f31bf7209a13d10d0d71f455`
- **Tree:** `37c7f5d97a368170f6a409072b89edffff199516`
- **CEO OK:** `OK to merge 9772c5b0`

## 1. Git State

- `origin/main` is `46dff824c14a1a34346e6b60a289ccd895051ff9`. Parents and tree match the reported values.
- `git diff 9772c5b0 46dff824` is empty (`0` lines). The merge tree is the reviewed branch tip tree. `origin/step/checks-r3b-chatA` is still `9772c5b0`.
- `origin/gh-pages` is still `f025993bfbbb79732a59f7640b80066b013115e5`.
- From `eb5567f5` to the merge, the changes are the 3 Files-table files plus the 3 hand-back files.
- **3/3 Files-table blobs match the locked Checks r3b kit review:**

| File | Merge blob |
|---|---|
| `tests/FLOOR` | `3c8cfd3f0ea30df38bba8c89397f5c2688a44ed0` |
| `tests/tools/checks-qa-verify.test.ts` | `337aea3f2de4914a93994818aa179c8b1a077bb0` |
| `tools/checks/qa-verify.ts` | `78989983024022c6841b7310d3effdb2808483ab` |

- **Step size:** `step-size: 111 changed lines (+108 -3)` against `eb5567f5`. `tests/FLOOR` is `1602`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff vs `eb5567f5`:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`.
- `handback/step-checks-r3b/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`. `box-paths PASS`, raw grep `0` hits, `handback paths: 0 hits`.
- Locked QA docs untouched, both mode `444`: kit review `step-checks-r3b-kit-review.md` sha256 `a36f39b0226cba533bf91bbaaa54f7edde0def09f5992120efaaf36f5acbdabb`; branch review `step-checks-r3b-review.md` sha256 `148814600e04670bab25a045451543a852c718a0fb3bd581c82ec9fc2add669e`.

## 2. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1602` tests, `1602` pass, `0` fail, `check:floor OK (pass 1602, floor 1602)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0`.
- On the merge commit, `check:diff` reports that `HEAD 46dff824` is the base itself, so it checks only uncommitted lines. Rerun with base `eb5567f5`: `check:diff findings: 0 (base eb5567f5)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- Targeted Checks tests (`checks-box-paths`, `checks-kit-presend`, `checks-pixel-proof`, `checks-qa-verify`): `20` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6201`, `6202`, `6203`: each `37 ok`, `0` not ok, `SMOKE PASS`.

## 3. Live `qa-verify` Spot-checks on `46dff824`

Play-stage built from the merge commit.

| Case | Exit | Result |
|---|---|---|
| `pixels --served <built play-stage folder> --verbose` | `0` | `qa-verify PASS`; all 3 viewports and the default queries |
| `pixels --config {}` | `1` | `pixels: config names no page and no shots` |
| `phone` two expected sets, one pasted block | `1` | `phone: setup: missing expected set chrome-120` |
| `phone` both expected sets present | `0` | `qa-verify PASS` |
| `pr` on `origin/step/checks-r3b-chatA`, `--base eb5567f5`, `--guide docs/maker/steps/step-checks-r3b.md`, `--skip-green`, `--out` | `0` | `qa-verify PASS`; `--out` is the title, `Verdict: PASS` and the 6-row gate table |
| `publish` on `6330eb6b:f3c-b/` (`146` files), `--count 146`, `--commit e4f92472` | `0` | `qa-verify PASS` |

No spot-check printed a stack trace.

## 4. Sign-off

**Verdict: `PASS`.** PR #211 is on `origin/main` as `46dff824`, identical to the reviewed tip `9772c5b0`. Gates, smokes and the live `qa-verify` spot-checks pass. `gh-pages` was not changed.
