# QA recheck: F4b1 r2b docs-only fix of M1 (addendum to the F4b1 r2 kit review)

**Verdict: MUST-FIX (1 left), one stale line in the paste, docs only.** M1 is fixed in R4, the phone checklist and the QA note, and my numbers are quoted correctly. The r2b ruling is labelled as EA's. One new problem: the paste still names the r2 guide that I reviewed (`9ede8c08…`, 878 lines), not the r2b guide that would be on main (`a776f217…`, 879 lines). If the builder checks that line, the guide won't match. The fix is one line in the paste, with 0 counted lines.

This addendum does not change the r2 kit review (`6fb08c41…`), which is now in EA's push list. QA checked on 16 Dec 2026, about 18:55–19:10 London (UTC+0), and ran nothing from EA's verify scripts.

## Integrity
- Root `SHA256SUMS` is now sha256 `61dbfb7cd520df18e79d818fb2f15ff6633ba3fdb8688e3815b170e42fe0db53`, as claimed. All 4 sums files verify. Directories are 755 and files 444.
- The claimed hashes match: guide `a776f217…`, paste `83d8fff4…`, PUSH-LIST `f7234193…`, VERIFY `3c322946…`, QA note `c6688497…`, F4b2 card `34af2410…`, and the review doc `6fb08c41…` (byte-equal to QA's own copy).
- Against the root sums QA recorded at the r2 review (118e3cfb), these files changed:
  - `PUSH-LIST.md`
  - `QA-NOTE-f4b1-r2.md`
  - `f4b1-r2/VERIFY.md`
  - `f4b1-r2/step-f4b1-r2-paste.md`
  - `f4b1-r2/step-f4b1.md`
  - the folder sums `docs/SHA256SUMS` and `f4b1-r2/SHA256SUMS`
- Two files are new: `docs/step-f4b2.md` and `docs/step-f4b1-r2-kit-review.md`.
- Every other file is byte-identical to the r2 review: the patch `588d9a52…`, the kit (`served.mjs` `c8497f2b…`, `plants-f4b1-r2.py` `39bce764…`, kit sums `76621b82…`), `numstat-r2.tsv`, `gen/`, `tools/verify-f4b1-r2.sh` `93d78243…`, all of `verify-out/`, and the N1 docs b2t `02a7b177…` and b2s `c169dec4…`.
- The trial tree in QA's scratch clone is still `f197ec90…`, and the step size is still **395** (+367 −28) against `b9e1b4b0`.

## M1 recheck
- **R4 (guide L27):** fixed. It says the r2 page drops the bundled demo's canopy and braziers, and names `openBundled` L104–108 (`DEMO_LOOKS`) against `openProject` L99 (empty looks). It quotes QA's headless 390 numbers correctly: still 407/193 → 134/466, zoom 315/286 → 88/513, Test open 2 91/91 → 25/157, and `?hold=1` 97 against 313 draws in 8 s.
- **Phone checklist (guide L823):** fixed. It says the page "has no demo canopy or braziers, as Test has none, so these rows are lighter than the r1 and `f3c-b/` rows".
- **QA note (§ r2b):** fixed, with the same explanation.
- **EA ruling (16 Dec), labelled as EA's in all three places:** the `f4b/` rows gate only what F4b adds (objects and the cast layer). `f3c-b/` stays the lit-look baseline, and its gated results stand. The lit look with cast shadows is unmeasured: new carry row 31, owner EA, gated when Test or the trial page gains canopy and braziers, before RE. The gates are unchanged.
- **Is the ruling true in code?** Mostly.
  - The r1 tip page boots through `openBundled`, and QA's served run on it counted 0 cast chunk draws at 390 and 360.
  - In code, `castLayer` skips every object whose asset has no `shadow` (`world-scene.ts`), and the bundled fixture has no object pictures. So there are no casters and no chunks.
  - **Honest gap, a note only:** "so it adds no cost there" is a little strong. On the bundled route, F4b1 still runs `placeObjects` (a filter over the placed objects) and `castLayer` (an identity check that returns the cached empty list) on every scene build, and `objectsWith` appends the placed objects. That cost is small and constant. `f3c-b/` was built from `e4f92472` (14 Dec), before any F4b1 code (`cast.ts` is absent there), so the lit-look baseline predates even this small cost. Carry row 31 already covers measuring the lit look with cast. No doc change is required.

## Other checks
- main is `eeeeafc56ed91ac3d05902103324bb7b642cb6b8`, as claimed. gh-pages is `28cb5a9e`.
- The PUSH-LIST now says main `eeeeafc5`. Its "Was" hashes match main: f4b1 guide `b48ff740`, b2t `0da30dba`, b2s `1ccc51a9`, F4b2 card `ad938c64`. The r2 kit folder is new on main, and so is the review doc.
- The guide header and the paste now say main `eeeeafc5`.
- The F4b2 card L22 now ends with "**EA answer (16 Dec): no split now; F4b2 stays one step and waits on DSK's CN-031.**" It differs from main by that one line only. This closes N2 on the card.
- `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` is still `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f` on main. The push list touches the b2s guide doc only, not the b2s kit files.
- Box paths: only the allowed ones. Guide L809 has the `tools/maker/home.ts` filename, and QA note L26 and L28 quote the search patterns. The pushed review doc keeps its quoted patterns.

## Must-fix
- **P1, the paste names the old guide (owner EA, one line, 0 counted lines).** Paste line 4 reads "sha256 9ede8c0803d764890e082e64f3554d94c7a7160ecc6965d9d2fd0902074a2c5d, 878 lines". It must read the r2b guide's `a776f217fdc8e2791aefb0751c2272593b64176bd93aa9cd117ac458b8705c67`, 879 lines. Then re-sum the paste and the root. No other change is needed.

## Carries
- **N1:** fixed in the kit (unchanged since the r2 review).
- **N2:** closed. Q1 and Q2 are in the guide, and Q3 is now on the F4b2 card.
- **N3–N7:** unchanged from the r2 review.
- **New carry 31** (EA): the lit look with cast shadows is unmeasured.

## Next steps
1. EA fixes P1 in the paste and re-sums the share. QA rechecks the paste line only.
2. After QA's OK TO SEND, CoS pushes the docs-only kit commit to main `eeeeafc5` and checks every sha256. The b2s SUMS must stay `cb9e37b4…`.
3. The builder builds r2 on `step/step-f4b1-r2-chatA` from `36102345` and hands back. CoS opens the PR.
4. QA reviews the hand-back.
5. CoS stages the page, and `served.mjs` must PASS on that exact folder. Then the CEO types a publish OK naming the new commit, and CoS publishes `f4b/`.
6. QA runs the served check, then the phone rows (a new baseline), then the CEO's merge OK, then QA's post-merge check.
