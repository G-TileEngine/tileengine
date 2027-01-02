# Step W-2t r1 Kit Review v2 — Rework Round

- **Reviewer:** QA & Build Guard
- **Date:** 2027-01-02 (Europe/London)
- **Kit:** w-2t-v3 (v2 left untouched)
- **Prior review:** step-w-2t-r1-kit-review.md, sha256 473f223e34b88fdeb5c7c89928b42ce0ab13d1db2ad0474b264aacb18e165066, NEEDS REWORK
- **Guide:** step-w-2t.md, 492 lines, sha256 cb3f03173d04406e850eadc2a5c5e0b9ceda2ce7c3d145f06b40d46963465995
- **Reference diff:** 676bcdcd0d23fde264481ed3ae8145d2922fa42d1e13eac83201d9e928c57f47, unchanged from v2

## Verdict

**OK.** Both must-fixes from the first review are fixed. The base command succeeds on the real W-2 tip and fails closed on a product change and on a parent-tree mismatch. The locked phone-row wording is restored. The reference diff is unchanged, and the independent gate, smoke, parity and full-bleed reruns pass. Ready to send to ChatA.

## 1. Must-fix recheck

### MF-1 — W-2 tip tree check

**Fixed.** Guide line 6 and paste line 6 carry the same command:

`bash -c 'git fetch origin +refs/heads/step/w-2-r1-chatA:refs/remotes/origin/step/w-2-r1-chatA && P="$(git rev-parse "origin/step/w-2-r1-chatA~1^{tree}")" && echo "parent tree: $P" && [ "$P" = 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653 ] && git diff --quiet --no-renames 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653 origin/step/w-2-r1-chatA -- . ":(exclude)handback/step-w-2/r1/" && echo "W-2 base OK: tip differs from 8ab3c18b only under handback/step-w-2/r1/" && git switch -c step/w-2t-r1-chatA refs/remotes/origin/step/w-2-r1-chatA'`

| Case | Result |
| --- | --- |
| Literal run on a fresh anonymous clone | exit 0. Printed parent tree 8ab3c18b26942a5a7fa7e25e4bdb24d9d315d653 and "W-2 base OK". Created `step/w-2t-r1-chatA` at tip 2462340f5aa86a3da3619512aa0b54b7c40bcbb0 |
| Product file changed in a commit whose parent tree is still 8ab3c18b | exit 1. Parent-tree check printed 8ab3c18b, then the exclude diff failed. No `step/w-2t-r1-chatA` branch was created |
| Extra commit on top of the W-2 hand-back, touching only handback/step-w-2/r1/ | exit 1. Parent tree printed d4b24c55c7f83f9a9a240da013aa5d03ac8b531f. No `step/w-2t-r1-chatA` branch was created |

W-2t applied on the W-2 tip writes tree e01a26acf3a80bda454f0617297bd34009437135, matching guide line 9. That tree differs from 270e7f096398f3ebbbc4684a1d6d0c40be838eaa only by the five files under handback/step-w-2/r1/. Outside that folder the trees match. The W-2 diff on c71c037d still writes 8ab3c18b, and W-2t on that tree still writes 270e7f09.

The command is one `bash -c` line, chained with `&&`, so a failed check does not create the branch. It does not compare the tip's whole tree to 8ab3c18b.

**Push destination.** `git switch -c step/w-2t-r1-chatA refs/remotes/origin/step/w-2-r1-chatA` sets the new branch to track `origin/step/w-2-r1-chatA`. Guide line 7 and paste lines 7 and 13 say to push only to `step/w-2t-r1-chatA`. A bare `git push` to origin refuses because the upstream name differs. `git push origin HEAD` pushes `HEAD -> step/w-2t-r1-chatA`. The refusal text also offers `git push origin HEAD:step/w-2-r1-chatA`, which would be the wrong branch. The kit text itself names the destination and does not tell the builder to push the upstream. Not a must-fix. See note 1.

### MF-2 — phone-row wording

**Fixed.** Guide line 53 now reads: Pass bars (both gated rows, max 1 rerun per device): `p95 ≤ 8.3 ms`, `dropped ≤ 1%`, `probe p50 ≤ 2.0 ms`, setup frames excluding context init and the first graded frame `≤ 8.0 ms`.

Compared with master-plan lines 33–38 and slice-plan line 61:

| Locked item | Guide | Match |
| --- | --- | --- |
| Portrait only | line 46 "portrait only"; line 47 "Hold the phone portrait" | Yes |
| Samsung Galaxy S21 Ultra Chrome GATED | line 48 | Yes |
| Red Magic 9 Pro Game Space stock Browser GATED | line 51 | Yes |
| `p95 ≤ 8.3 ms` | line 53 | Yes, word for word |
| `dropped ≤ 1%` | line 53 | Yes |
| `probe p50 ≤ 2.0 ms` | line 53 | Yes |
| setup frames excluding context init and the first graded frame `≤ 8.0 ms` | lines 23, 34 and 53 | Yes |
| max 1 rerun | line 53 "max 1 rerun per device" | Yes |
| Red Magic 9 Pro Chrome report-only | line 52 | Yes |

The old phrase "worst other setup frame" is gone from the guide prose. It remains only in the unchanged readout code, which is the on-screen label. The paste has no phone-row paraphrase.

## 2. v2 to v3 text diff

Guide changes are only lines 6, 9, 22, 23, 34 and 53. Line 22 adds the walk-phase note: character pixels vary with walk phase, and kit PNGs versus served shots are compared only on full-bleed/floor checks. Paste changes are line 5 (guide hash) and line 6 (the base command). Diff and the three PNGs are byte-identical to v2.

## 3. Kit integrity and scope

| Check | Result |
| --- | --- |
| SUMS | 5f445076fe3a03e7681e0424afb74b751b320f88abe5f580785665906d37774e, 6/6 OK |
| Paste | cf84fd247431b65449194485a72ffec6cf0d954d2bc7469bb596223df7ce4d93 |
| Modes | directory 755, files 444 |
| Guide §7 vs diff | byte-identical |
| box-paths | PASS. Raw path grep hits only the paste line that sets TMPDIR to the system temp directory |
| Files vs W-2 tip | tests/FLOOR, tests/tools/w-2-trial.test.ts, tools/w-2-trial/build.ts, model.ts, served.ts, trial.ts |
| src/** | empty |
| Size | `scripts/step-size.sh 2462340f`: 347 changed lines (+346 −1) |
| FLOOR | 1855 |
| Pins | body.ts 4977e22c, core-types.ts 04c152c4, b2s SHA256SUMS 879c838a, .dependency-cruiser.cjs 6fa4688e, package.json 6c78dd73, check-law.sh 31fad1cf, package-lock.json 85b42f99 |

## 4. Gates rerun on tree e01a26ac

| Gate | Result |
| --- | --- |
| npm ci | exit 0 |
| npm run green | exit 0, 1855 tests, 1855 pass, 0 fail, floor 1855 |
| focused w-2-trial + w-2-clip-playback + recipe-parity | 10/10 |
| root tsc | exit 0 |
| tools tsc | exit 0 |
| eslint | exit 0 |
| depcruise solo | exit 0, 438 modules, 1491 dependencies, 0 violations |
| check-law | OK |
| check-state | OK |
| check-diff | findings 0 |
| b2s solo | exit 0, 37 ok, 0 FAIL, SMOKE PASS. Check 11: 2D canvas resizes 0 at 390 and 360 |
| f4b1 | exit 0, 14 ok, SMOKE PASS |
| A2-1k demo map | objectsWithRecipes, 4 objects, digest c6fefba2d1e3a447a6c3c8dd3bb24928f8356c8c357adb2ac3f0c5bb46d818da on c71c037d and on e01a26ac. data/ identical |
| served.ts | exit 0, ok true, reasons empty |
| kit-presend --pixels | PASS on served shots and kit PNGs, fullBleed true, L=0 R=0 bot=0 |

## 5. Served page

| Viewport | Board and clip box | Pixels | Kit PNG vs served shot |
| --- | --- | --- | --- |
| 390×844 DPR 3 | 0,0 390×844 | L 0, R 0, bottom 0 | differ, 8568 pixels, bbox x 450–947 y 1110–1457, edge pixels 0 |
| 360×800 DPR 3 | 0,0 360×800 | L 0, R 0, bottom 0 | differ, 8568 pixels, bbox x 402–899 y 1044–1391, edge pixels 0 |
| 360×800 DPR 1 | 0,0 360×800 | L 0, R 0, bottom 0 | differ, 1532 pixels, bbox x 132–299 y 348–461, edge pixels 0 |

Differences are confined to the two characters, which matches the walk-phase note on guide line 22. Corners are slate, not #101420. Screenshots show the tiled floor to every edge and two characters. No buttons.

trial.js is loaded before page.js. The only requestAnimationFrame in tools/w-2-trial is the timing wrapper around the one driver callback. No setTimeout or setInterval. served.ts line 48 calls analyzeImage with fullBleed true. No `"fullBleed": false` in tools/w-2-trial.

## 6. Notes

1. The new branch tracks `origin/step/w-2-r1-chatA`. The kit says to push only to `step/w-2t-r1-chatA`. Do not follow git's refusal hint that offers `git push origin HEAD:step/w-2-r1-chatA`.
2. The short served readout still prints probe p50 n/a, because that check uses a short run. The long phone row is the one that samples the probe.
3. The CLI build refuses a dirty checkout, so the served folder was built by calling the exported build function. That does not change the built page.
4. Publishing remains CoS-only at gh-pages w-2/ after the CEO's typed OK. The kit does not tell the builder to publish or merge.
