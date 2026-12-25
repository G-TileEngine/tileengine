# Step Checks r3 Branch Review: Check C Core (`qa-verify`: `publish`, `pr`, `phone`)

**Verdict: `OK TO OPEN PR & MERGE`**

- **Reviewed:** 2026-12-25 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent review from a fresh anonymous clone)
- **Branch:** `step/checks-r3-chatA`
- **Tip:** `a43c6b32e61e8f25ad1e17112580e4cf2f59f6eb`, tree `913c7e8dcd4d7d607a768ac4f6da308a169989d3`
- **Code head:** `bc3aeaa6e866b3ceb61c43ba3a52e154e44670af`, tree `944d0ac3e79f8b6ecac278ab166a37e8a495b83c`
- **Base:** `origin/main` `1644766d5547fa7e741ccb49ebcc27a2ba3c7d90` (Checks r3 kit commit). `origin/gh-pages` `f025993bfbbb79732a59f7640b80066b013115e5`.

## 1. Git, Mergeability, Blobs, Size, Pins

- Tip, tip tree, code head (`HEAD^`) and code tree (`HEAD^^{tree}`) match the reported values. The code head's parent is `1644766d`. Merge-base of `origin/main` and the tip is `1644766d`.
- Both branch commits are authored and committed by `G-TileEngine@users.noreply.github.com`. The range has `0` merge commits.
- `git merge-tree --write-tree origin/main HEAD` exits `0` with no conflicts. The merge tree is `913c7e8dcd4d7d607a768ac4f6da308a169989d3`, the same as the tip tree.
- The tip adds only the 3 hand-back files on top of the code head. From `origin/main` to the code head, the only changes are the 3 Files-table files.
- `docs/maker/steps/step-checks-r3.md` on `origin/main` is `477` lines, sha256 `e6c3cb12de7485526fe46f271dabe2b3b1cdfc191c3f8ca51a0c452458d96191`.
- **3/3 Files-table blobs match the locked Checks r3 kit review:**

| File | Base blob | Branch blob |
|---|---|---|
| `tests/FLOOR` | `bf907913c676376a128ebd476555acbc5eef7fd7` | `f70509d547b9a0303026c640bd344df0ee400c65` |
| `tests/tools/checks-qa-verify.test.ts` | — | `38618055e8043e45f7436f6ab6fbe81d77783ba0` |
| `tools/checks/qa-verify.ts` | — | `cc3f2bec9ac0d72276a141048720dc5b9443e3da` |

- **Step size:** `step-size: 394 changed lines (+393 -1)` against `1644766d`, inside the `400` cap. `tests/FLOOR` is `1601`.
- **Permanent pins unchanged:** `tools/art-bake/body.ts` `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`; b2s `SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` (`4/4 OK`); `.dependency-cruiser.cjs` `6fa4688e86cd71b71224138fc0c0657755b19780`; `package.json` `6c78dd7370de636e9b8ea28b3c3f2128fe787e2e`; `scripts/check-law.sh` `31fad1cf8014b953a13f0a8896565da58693d912`. `package-lock.json` `85b42f99fca12de0729a19b6fb2772db70aff7ee` unchanged.
- **Untouched trees, 0 diff:** `src/`, `tools/play-stage/`, `tools/maker/`, `tools/export/`, `tools/checks/box-paths.ts`, `tools/checks/report.ts`, `tools/checks/kit-presend.ts`, `tools/checks/pixel-proof.ts`, `scripts/`, `docs/`, `package.json`.
- Locked kit review `step-checks-r3-kit-review.md` is untouched: mode `444`, sha256 `f14aa0a9a44d58bc803e26f37790f640e32386b39ea9cc18c3633eed14ad2bf4`. The copy committed on `origin/main` has the same sha256.

## 2. Hand-back Audit

- `handback/step-checks-r3/r1/` holds exactly `HANDBACK.md`, `changed-files.txt` and `stat.txt`.
- `node tools/checks/box-paths.ts` on that folder: `box-paths PASS`. Raw grep: `0` hits. `handback-paths.py handback/step-checks-r3`: `handback paths: 0 hits`. The branch diff against `1644766d` is also `box-paths PASS`.
- Claims checked against the branch:
  - Guide sha256 `e6c3cb12...` and `477` lines: match.
  - Base `1644766d`, its parent `2373f340` (a docs-only child that added the guide and the kit review), code head `bc3aeaa6`, code tree `944d0ac3`: match.
  - `changed-files.txt` and `stat.txt` match `git diff` from the kit commit to the code head (`3` files, `+393 -1`).
  - Shipped sha256 values match: test `7e330c0148cd4d2774cb2aa171f9577147da08a76a6814ef99bc958fea4ab577`, `qa-verify.ts` `eae4c9861e991a21ad263bbb2b5d8fc2c59bb8e8113d5650bedc775fb4f29c41`.
  - The three blobs quoted in the hand-back match the Files table. The kit `tests/FLOOR` blob `bf90791` matches.
  - Step size against the kit commit is `394 (+393 -1)`. Against `2373f340` it is `1012`, exit `1`, and the extra `618` lines are the two kit docs (`477 + 141`). That explanation is correct.
  - Green `1601/1601`, `FLOOR 1601`, targeted `19/19`, and the new test file has `2` tests: match this review.
  - Line references match: `CFG` at `qa-verify.ts:12`; `runPublish` `:90`; `runPr` `:163`; `runPhone` `:230`; subcommand dispatch `:282`; tests at `checks-qa-verify.test.ts:33` and `:79`. The Maker references at `home.ts:54`, `grid-patch.ts:105`, `home.ts:301` and `chrome.ts:44` point at the named code. `chrome.ts:44` sets the Play label to `Test`.
  - Pins and `gh-pages` `f025993b` match.
- CEO mention: only the standing rule that Chief Of Staff publishes after the CEO's typed OK. No false design attribution.
- The hand-back notes one earlier b2s smoke failed a zoom line while the machine was loaded, and the counted rerun on port 4263 passed. This review's three sequential smokes all passed.

## 3. Automated Gates

- `npm ci`: exit 0.
- `npm run green`: `1601` tests, `1601` pass, `0` fail, `check:floor OK (pass 1601, floor 1601)`. `typecheck`, `typecheck:tools`, `eslint --max-warnings 0`, depcruise (`204` modules, `577` dependencies, no violations), `check:state OK`, `check:law OK`, `check:diff findings: 0 (base 1644766d)`.
- `npx tsc -p tools/tsconfig.json --noEmit` and `npx tsc --noEmit -p tsconfig.json`: exit 0, no output.
- Targeted `tests/tools/checks-box-paths.test.ts` + `tests/tools/checks-kit-presend.test.ts` + `tests/tools/checks-pixel-proof.test.ts` + `tests/tools/checks-qa-verify.test.ts`: `19` pass, `0` fail.
- `3×` b2s smoke, sequential, ports `6161`, `6162`, `6163`: each `37 ok`, `0` not ok, `SMOKE PASS`.

## 4. Live `qa-verify` Runs from the Tip

| Case | Exit | Result |
|---|---|---|
| `publish` on `6330eb6b:f3c-b/`, local served folder, `--count 146`, `--commit e4f92472` | `0` | `qa-verify PASS` |
| Same, `index.html` with 1 byte appended | `1` | `sha256 mismatch for index.html`, `manifest sha256 mismatch for index.html` |
| `pr` dogfood on `origin/step/checks-r3-chatA`, `--base 1644766d`, `--guide docs/maker/steps/step-checks-r3.md`, `--skip-green`, `--out` | `0` | `qa-verify PASS`; `--out` is the title, `Verdict: PASS` and the 6-row gate table |
| `pr` on `origin/step/step-f3c-b2t-r7-chatA`, `--base 5ce08b15`, `--skip-green`, `--out` | `0` | `qa-verify PASS`, same 6-row table |
| `phone` valid Chrome 120 Hz table | `0` | `qa-verify PASS` |
| `phone` valid Game Space WebView 60 Hz table | `0` | `qa-verify PASS` |
| `phone` Game Space set labelled Chrome | `1` | `phone: setup: rm-gs-60: browser "Chrome" != expected "Android WebView"` |
| `phone` panel 60 Hz on the 120 Hz set | `1` | `panel 60 Hz != expected 120 Hz` |
| `phone` missing phone name | `1` | `missing phone/device name` |
| `phone` `?cap=60` URL, header `cap off` | `1` | `URL has ?cap=60 but header says cap off` |
| `phone` `?hold=1` URL | `1` | `table from ?hold=1 load must be discarded` |
| `phone` p95 9.4 | `1` | 4 gate reasons `frame p95 9.4 > 8.3` |
| `phone` dropped 7/600 | `1` | 4 gate reasons `dropped 7/600 > 1%` |
| `phone` missing `--in` file | `1` | `phone: input file not found` |
| `phone` empty `--in` file | `1` | `phone: no table blocks found in input` |
| `pixels` subcommand | `2` | usage line; pixels stays deferred to r3b |

No live run printed a stack trace.

## 5. Non-blocking Notes

Carried from the kit review, none a merge blocker:

- `phone` does not check that every expected set is present.
- A missing local served folder makes `publish` return before printing earlier reasons.
- An unwritable `--out` makes `pr` exit `1` with no output.
- A `HANDBACK.md` with no head or tree claim passes the handback gate. This branch's hand-back does name both, and the dogfood `pr` checked them.

## 6. Sign-off

**Verdict: `OK TO OPEN PR & MERGE`.** The branch matches the locked Checks r3 kit, the hand-back claims check out, and the gates, smokes and live `qa-verify` runs pass. Merge still needs the CEO's typed OK naming `a43c6b32`.
