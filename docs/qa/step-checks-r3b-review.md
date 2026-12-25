# Step Checks r3b Branch Review: Check C pixels (`qa-verify pixels`) and phone missing expected set

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `step/checks-r3b-chatA`
- **Tip:** `9772c5b009a74131f31bf7209a13d10d0d71f455`, tree `37c7f5d97a368170f6a409072b89edffff199516`
- **Code head:** `8167dbeb202d3024fcc04d66acf5702061497f6c`, tree `a182e010410b339651ca142457e98a402ff730e8`
- **Base:** `origin/main` `eb5567f535762a8495d31dad3a146b82c0de491f` (Checks r3b kit commit). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Git, Mergeability, Blobs, Size, Pins

- Tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) match the reported values. The code head's parent is `eb5567f5`. Merge-base of `origin/main` and the tip is `eb5567f5`.
- Both branch commits are authored and committed by `G-TileEngine@users.noreply.github.com`. The range has `0` merge commits.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with no conflicts. The merge tree is `37c7f5d97a368170f6a409072b89edffff199516`, the same as the tip tree.
- The tip adds only the 3 hand-back files on top of the code head. From `origin/main` to the code head, the only changes are the 3 Files-table files.
- `docs/maker/steps/step-checks-r3b.md` on `origin/main` is `246` lines, sha256 `b5a817bf3800e62a11c6836e66e1b04ccfb8563ea9e2ce55d1868308e7deb3f5`.
- **3/3 Files-table blobs match the locked Checks r3b kit review:**

| File | Base blob | Branch blob |
|---|---|---|
| `tests/FLOOR` | `f70509d547b9a0303026c640bd344df0ee400c65` | `3c8cfd3f0ea30df38bba8c89397f5c2688a44ed0` |
| `tests/tools/checks-qa-verify.test.ts` | `38618055e8043e45f7436f6ab6fbe81d77783ba0` | `337aea3f2de4914a93994818aa179c8b1a077bb0` |
| `tools/checks/qa-verify.ts` | `cc3f2bec9ac0d72276a141048720dc5b9443e3da` | `78989983024022c6841b7310d3effdb2808483ab` |

- **Step size:** `step-size: 111 changed lines (+108 -3)` against `eb5567f5`, inside the `400` cap. `tests/FLOOR` is `1602`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `docs/`, `package.json`.
- Locked kit review `step-checks-r3b-kit-review.md` is untouched: mode `444`, sha256 `a36f39b0226cba533bf91bbaaa54f7edde0def09f5992120efaaf36f5acbdabb`. The copy committed on `origin/main` has the same sha256.

## 2. Hand-back Audit

- `handback/step-checks-r3b/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts` on that folder: `box-paths PASS`. Raw grep: `0` hits. `handback-paths.py handback/step-checks-r3b`: `handback paths: 0 hits`. The branch diff against `eb5567f5` is also `box-paths PASS`.
- Claims checked against the branch:
  - Guide sha256 `b5a817bf...` and `246` lines: match.
  - Base `eb5567f5`, its parent `7a418055` (a docs-only child of the Checks r3 merge), code head `8167dbeb`, code tree `a182e010`: match.
  - `changed-files.txt` and `stat.txt` match `git diff` from the kit commit to the code head (`3` files, `+108 -3`).
  - Shipped sha256 values match: test `88d0d7ad8c04a97027d6c0161fe9fa8b08f84be2e53a419f7159cc5d2fd5a989`, `qa-verify.ts` `01cb4f8fb9b9685b9daeede01e0fbbb02116c408e9a63cf583614b3b311b4b2f`.
  - The three blobs quoted in the hand-back match the Files table. The kit base blobs `f70509d`, `cc3f2be` and `3861805` match.
  - Step size against the kit commit is `111 (+108 -3)`. Against `7a418055` it is `459 (+456 -3)`, and the extra `348` lines are the two kit docs (`246 + 102`). That explanation is correct.
  - Green `1602/1602`, `FLOOR 1602`, targeted `20/20`, and the test file gained `1` test: match this review.
  - Line references match: pixel-proof import at `qa-verify.ts:8`; `USAGE` at `:12`; missing-set line at `:284`; pixels parser at `:290`; `runPixels` at `:315`; new test at `checks-qa-verify.test.ts:111`. The Maker references at `home.ts:54`, `grid-patch.ts:105`, `home.ts:301` and `chrome.ts:44` point at the named code. `chrome.ts:44` sets the Play label to `Test`.
  - Pins and `gh-pages` `f025993b` match.
- CEO mention: only the standing rule that Chief Of Staff publishes after the CEO's typed OK. No false design attribution.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green` with `PLAYWRIGHT_CORE` and `CHROME`: `1602` tests, `1602` pass, `0` fail, `check:floor OK (pass 1602, floor 1602)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base eb5567f5)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- Targeted `checks-box-paths`, `checks-kit-presend`, `checks-pixel-proof`, `checks-qa-verify`: `20` pass, `0` fail.
- `checks-qa-verify.test.ts` with `PLAYWRIGHT_CORE` unset: `3` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6191`, `6192`, `6193`: each `37 ok`, `0` not ok, `SMOKE PASS`.

## 4. Live `qa-verify` Runs from the Tip

Play-stage built from tip `9772c5b0`.

| Case | Exit | Result | Stack trace |
|---|---|---|---|
| `pixels --served <built play-stage folder> --verbose` | `0` | `qa-verify PASS`; all 3 viewports and `preset=combat-demo`, `preset=roam-demo`, `preset=combat-demo&frame=vertical` and default | none |
| `pixels --served` local HTTP URL of that folder, `--verbose` | `0` | `qa-verify PASS`, same 12 viewport/query lines | none |
| `pixels --config {}` | `1` | `pixels: config names no page and no shots` | none |
| `pixels --config` with string `queries` | `1` | `pixels: queries is not an array` | none |
| `pixels --served` missing folder | `1` | `pixels: page: missing <folder>` | none |
| planted flat `#board` page through `--served` | `1` | `qa-verify FAIL (42 reasons)`, all tagged `pixels:`: `units-above-floor: accentPx 0 < 200`, side gutters, `bottomBgRows`, and `motion trigger failed` | none |
| `phone` two expected sets, one pasted block | `1` | `phone: setup: missing expected set chrome-120` | none |
| `phone` both expected sets present | `0` | `qa-verify PASS` | none |
| `publish` on `6330eb6b:f3c-b/` (`146` files), `--count 146`, `--commit e4f92472` | `0` | `qa-verify PASS` | none |
| `pr` dogfood on `origin/step/checks-r3b-chatA`, `--base eb5567f5`, `--guide docs/maker/steps/step-checks-r3b.md`, `--skip-green`, `--out` | `0` | `qa-verify PASS`; `--out` is the title, `Verdict: PASS` and the 6-row gate table, all PASS | none |

## 5. Non-blocking Notes

- Default play-stage is still not full-bleed. Verbose still reports gutters on the default query, and the shared proof limits the gutter check to full-bleed stages. Same as the kit review. The command still prints `qa-verify PASS`.
- The hand-back records Node `v22.24.0` and npm `11.21.1` on the builder machine. This review ran Node `v24.24.0` and npm `11.21.2`. The gates passed here either way.

## 6. Sign-off

**Verdict: `OK TO OPEN PR & MERGE`.** The branch matches the locked Checks r3b kit, the hand-back claims check out, and the gates, smokes and live `qa-verify` runs pass. Merge still needs the CEO's typed OK naming `9772c5b0`.
