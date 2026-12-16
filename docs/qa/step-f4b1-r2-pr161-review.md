# QA review: PR #161, step F4b1 r2 hand-back (the served-check fix)

**Verdict: PASS.** No must-fixes. The builder's code head `b25ec2de` has tree `f197ec90`, byte-identical to EA's r2 trial tree. Only the three r2 rows changed, and their blobs match the guide. Every gate reran green on QA's own clone. The built tip page draws both oaks, the house and the cast shadows at 390 and at 360, and `served.mjs` prints SERVED SMOKE PASS on it.

QA reran everything on a fresh scratch clone (16 Dec 2026, about 22:25–22:50 London, UTC+0). CoS's and the builder's greens were not counted. Nothing was pushed, merged or commented.

## What was reviewed
- PR #161, branch `step/step-f4b1-r2-chatA`. Tip `faea7c6cdde67ea9c403a92633799368157da667` (tree `c4119ab0950fcdad05913fbf43c629f947ecf60d`), a hand-back commit. Its parent is the code head `b25ec2de1a8aafa6e817f178bf2bb6e8d5bbf9d0` (tree `f197ec90de06b11db2be4b6ae24e0b2b2195830b`), whose parent is the r1 tip `361023456c138c306810a47cd025f00e7d5438b9`. The kit commit `b9e1b4b0` is an ancestor.
- Guide on main: `docs/maker/steps/step-f4b1.md` r2/r2b, sha256 `a776f217fdc8e2791aefb0751c2272593b64176bd93aa9cd117ac458b8705c67`. Kit share root `SHA256SUMS` `c8558e61…`. Main is `a536f9a95cf7879efbd5903da9bf8a1fe0a9acc0` (the r2 kit push, docs and kit only). gh-pages is `28cb5a9e`, unchanged.

## Per-check results (QA's own reruns)
| # | Check | Result |
|---|---|---|
| 1 | Tip, trees, chain | **PASS.** The tip, tip tree, code head and code tree all match the claims. The code head tree equals `f197ec90` exactly. The chain is `36102345` → `b25ec2de` → `faea7c6c`, two commits. The tip adds 8 files, all under `handback/step-f4b1/r2/`. |
| 2 | Changed files and blobs | **PASS.** Against `36102345`, 3 files change (+33 −4): `tests/FLOOR` (`ce0a11d0…`, 1366→1367), `tests/tools/f4b1-trial-page.test.ts` (`e4263e63…`, new) and `tools/f3c-b-trial/build.ts` (`a86bce33…`). All three equal the guide's r2 rows. Nothing under `src/`, `tools/play-stage`, `tools/export`, `fixtures`, `data` or the package files changes. `tools/art-bake/body.ts` is `4977e22c…`. `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` is `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`. `sh scripts/step-size.sh b9e1b4b0…` prints **395 changed lines (+367 −28)**. |
| 3 | Green | **PASS.** `npm ci` exits 0. `npm run green` exits 0 with **1367 pass, 0 fail** and `check:floor OK (pass 1367, floor 1367)`. Typecheck, `eslint --max-warnings 0`, deps, `check:state` and `check:law` are clean. `check:diff` reports **0 findings (base b9e1b4b0)**. Tools tsc shows only the three known lines (`effect-designer/page.ts(101,28)`, `maker/home.ts(194,221)` and `(194,266)`). |
| 4 | Plants | **PASS.** r1 `plants-f4b1.py`: **24/24 caught**, exit 0. r2 `plants-f4b1-r2.py`, run from a copy of main's kit folder outside the tree (sums OK): **3/3 caught**, "tracked files changed after the plants: 0", exit 0. The tree was `c4119ab0…` and clean after each. |
| 5 | Smokes | **PASS.** F4b1 kit smoke: **7 checks ok at 390 and 360, SMOKE PASS**. B kit smoke: **37 ok, SMOKE PASS**. The 25 older smokes, solo in place: **25/25 SMOKE PASS** on the first run, with the same counts as the hand-back. s6c gave **18 ok** first time. The tree was clean at the end. |
| 6 | Served smoke on the tip build | **PASS.** `node tools/f3c-b-trial/build.ts <out> faea7c6c…` writes 159 files. `build.json` and `trial.json` stamp `faea7c6c…`, and `trial.json` has `"project": "data/templates/demo.tileproj"`. `index.html` carries `data-game="project/files.js"`. `served.mjs` on that folder: **SERVED SMOKE PASS** on 4 of 4 runs, with **3 of 3** object assets known and quiet (0 page errors, HTTP errors or outside calls) at both widths. When `served.mjs` builds its own page, it also passes with 3 of 3. |
| 7 | Cast chunk draws | **PASS (gate > 0).** QA's counts over 4 runs on the tip build: **390: 10, 10, 10, 10**; **360: 17, 17, 18, 17**. The own-build run gave 10 and 17. See the note below. |
| 8 | Shots | **PASS.** QA's served shots at 390×844 and 360×800 (dpr 3, `?hold=1`) show both oaks, the house and the ground-band cast shadows. The builder's `390-served.png` and `360-served.png` show the same. The 4× crop shows the oak shadow at the house's base. 360-test and the crop are byte-equal to r1's; 390-test differs from r1's, which is expected for a re-made shot. |
| 9 | Hand-back docs | **PASS.** HANDBACK.md gives the code head, the tree, green, step size, plants r1 and r2, the smokes, the served lines 3 and 4 at both widths, the shots, tools tsc and the Helpers & self-review section. All match QA's reruns. It meets Acceptance 1–9. `handback-paths.py handback/step-f4b1` prints **0 hits**, and `handback/step-f4b1/r2/` has no `/workspace`, `/tmp/`, `/home/` or `file://`. The builder names the canopy and brazier drop (r2 ruling R4). |
| 10 | Built page contents | **PASS.** The tip build has the same 159 files as QA's r2 trial build. Only `build.json` and `trial.json` differ, because of the commit stamp. `/workspace` appears in `project/files.js` (11) and `fixtures/demo.tileproj/catalogue/slice.json.js` (11), with the same **7 distinct** carry-16 provenance strings. There are 0 hits for `/tmp/`, `/home/` and `file://`. |
| 11 | Build law and scope | **PASS.** The added lines have no rAF, timer, `Date.now`, `performance.now` or `Math.random` (0 hits), and the change is build-time only, so there is still one clock. The page opens the project through the existing exported-game route and `openProject`, so UNIT and TILE stay the only pipes. It adds no new entry or pack, copies no chess tree, and leaves touch and input untouched. There is no scope creep beyond the three r2 rows plus the hand-back. |
| 12 | Docs against code | **PASS.** The r1 served-check failure is fixed in code: the trial builder writes `data/templates/demo.tileproj` (the project Test opens, with its pictures) through `filesModule` and marks the page with `markPage`, as R2 says. The guide (R4 and the phone checklist) states that the page has no demo canopy or braziers, and the hand-back repeats it. No drift found. |

## Notes (none blocks)
- **Cast draw counts differ between runs.** `served.mjs` check 4 counts multiply `drawImage` calls bigger than 64 px. It waits until the first one, then 1.5 s more, and reads the running total. So the number is how many times the one cast chunk was drawn over that window, and it moves with frame timing and machine load. It is not a count of chunks. The gate is more than 0, so CoS's 10/17, the builder's 11/18 and QA's 10/17–18 all pass. A steadier number would need the counter to reset after the first draw or to count frames; that is a kit note for EA, not a finding.
- **Main moved** from `eeeeafc5` to `a536f9a9` with the r2 kit push. That is expected, and the branch base `36102345` is unchanged.

## Carries
- **N1:** fixed by the kit push on main.
- **N2:** closed, including Q3 on the F4b2 card.
- **N3:** DSK's CN-031, at or right after the merge.
- **N4, N5, N6:** unchanged.
- **N7:** s6c passed in place first time.
- **Carry 16:** unchanged. The same 7 strings are in two served files.
- **Carry 31:** the lit look with cast shadows is unmeasured (EA).

## Staged publish build
- Folder `r2-out` in the f4b1-phone staging area, built by QA from the tip `faea7c6c…` with `node tools/f3c-b-trial/build.ts`.
- **159 files.** The sorted list `r2-SHA256SUMS` (paths without a `./` prefix, the form the publish script reads) has sha256 **`50e2fdc0562bf055959cb0edb09a35521cdfb259374866a39a01ff8f226875de`**, and `sha256sum -c` passes.
- Publishing needs the CEO's typed OK naming `faea7c6c`, and `served.mjs` must pass on that exact folder first.

## Next steps
1. CoS stages or confirms the folder to publish and runs `served.mjs` on it (SERVED SMOKE PASS).
2. The CEO types a publish OK naming `faea7c6c`, and CoS publishes `f4b/`.
3. QA runs the served check on the live `f4b/`.
4. Phone rows at 390 and 360, read as a new baseline (R4, carry 31).
5. The CEO's typed merge OK. PR #160 is superseded.
6. QA's post-merge check. DSK's CN-031 goes in with or straight after the merge.

## Repro (QA's commands, from a scratch clone)
- Chain: `git log --format='%H %T %P' 36102345..faea7c6c`; `git diff --stat 36102345 b25ec2de`; `git diff --stat b25ec2de faea7c6c`; `sh scripts/step-size.sh b9e1b4b0b53d807d7ac4e265fbc48bf1a0a3ce69`.
- Green: `npm ci && npm run green`, then `npx tsc -p tools/tsconfig.json --noEmit`.
- Kit: `git archive origin/main handoff/steps/tests/step-f4b1-r2 | tar -x -C <kit dir outside the tree>`, then `sha256sum -c SHA256SUMS`.
- Plants: `python3 handoff/steps/tests/step-f4b1/plants-f4b1.py`; `python3 <kit>/plants-f4b1-r2.py 8876`.
- Served: `node tools/f3c-b-trial/build.ts <out> faea7c6c…`, then `PLAYWRIGHT_CORE=<dir> CHROME=<bin> node <kit>/served.mjs . 8877 <out> <shots>`, repeated.
- Manifest: in the built folder, `find . -type f | sed 's#^\./##' | LC_ALL=C sort | xargs sha256sum > r2-SHA256SUMS`.
