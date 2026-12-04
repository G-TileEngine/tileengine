# QA review: ART2b4 walks r1 (PR #136)

QA & Build Guard, 2026-12-04 London. Verdict: **OK TO MERGE** onto main `6376f456` with `--expect-tree 8c7ba92549ce7fd8994c9d4d8441427f33fc2062`. No must-fixes. Postmerge floor **1287**.

## What was checked

- PR #136. OPEN, MERGEABLE, not draft, no auto-merge. Tip `a132d7b5d70f196f3028e3019c1fc95fb5b930e8`, tree `8c7ba925`. Its parent is the code head `502c773f8db041b41ebf18622590c04aa712e876`, tree `f3ec6453`, parent `6376f456bf9fb55a436b6a786fcc61945fce5dcf` (main, tree `106c018b`). `git merge-tree --write-tree` of main and the tip gives `8c7ba925`, equal to the tip tree. Two commits, both G-TileEngine noreply. Hand-back commit is last. Only art2b4 branch on origin.
- `6376f456` is the kit push on `ca3dc8d7`: the guide plus the 14 kit files, docs and handoff only. Guide on main sha256 `4e6537fc…`, 353 lines, equal to the lock. Kit `SHA256SUMS` `8b6ec344…`, `sha256sum -c` passes on the tip.
- Tip vs code head is only the 6 files under `handback/step-art2b4-walks/r1/`. Name-status vs main is those 6 plus the guide's 13 Files-list paths. `src/**`, `body.ts` (blob `4977e22c`), `recipes/**`, `quad.ts`, `sprite.ts`, `bake.ts`, `stamps*.ts`, `ground.ts`, `palette.json`, the four other PNGs, `package*.json`, `docs/` and `handoff/` are unchanged vs main.
- Product vs the QA trial (tree `ec884016`): `walk.ts` (sha256 `ba3db56a…`), the four tests and the six unit PNGs are blob-identical. The only differences are the `pack.ts` walk import line and the manifest `script.sha256`. In the PR the walk import sits right after the body import, as the guide's Interfaces diff draws it; the trial had it after the other imports. `pack.ts` vs main is exactly the guide's Interfaces diff (4 removed, 8 added). `pack.ts` sha256 `d85c4156d01a33800cfc634704e20fe2c5cb7eaa47adc54c9cfb67fde495c6a5` equals manifest `script.sha256`. Lint passes with that order.
- Shipped tests verbatim to the kit: `art2b4-walks.test.ts` `a0aaa998…`, `art2b2-folk.test.ts` `ffd412ac…`, `art2b3-wolf.test.ts` `1745292d…`, `art2-robe-family.test.ts` `ea9236ee…`.
- Counted **282**, limit 400, caps as the guide (walk 103, pack 12, new test 146, 9, 9, 3). Six PNGs count 0. Manifest generated, uncounted.
- Pins 5/5 on the tip (`package.json` `1e5dd82c`, `package-lock.json` `d7f64a09`, `.dependency-cruiser.cjs` `45a3dbaa`, `scripts/check-law.sh` `4d7bbf48`, `src/types/core-types.ts` `897d51db`). Green on a worktree of the tip: **1287** pass, **0** fail, typecheck 0, lint 0, deps OK, check:state OK, check:law OK. Root tsc 0. Tools tsc: only the 3 base errors (`page.ts` L101 TS18047, `home.ts` L192 TS7053 twice), exit 2. `grep -rnI '??' tools/art-bake` is the same 8 allowed lines. No `Math.random`, `Date`, `performance` or `getRandomValues` in tools/art-bake. Rule 8 holds; `walk.ts` is the guide fence.
- Pack: `node tools/art-bake/pack.ts` exit 0, prints the 10 lines, identical to the trial's, and leaves git clean except the local `node_modules` symlink. Bake `[32]` 13 lines, written `manifest.json` hash `5a80b053bab14a59cd02cf3e59d4e46c3bef54e1136257d958d61a83c10fb161`. Bake `[32, 48]` 26 lines, stdout byte-identical to the trial, hash `57bb178c214629bba2460552c835ebb0071fe1e46c2b249ac923fe6ba545ad01`. Bake unchanged.
- A3a PASS, equal to the trial and the kit review. Unit PNG file sha256: knight `341db3a8…`, archer `176b2fee…`, cleric `943a88e4…`, villager `455dbbb9…`, merchant `a5c08322…`, wolf `71a22df8…`, each 144×240. House-red `4e35d3f4…`, ground `1acb5259…`, oak-400 `07aac8f7…`, oak-417 `fdf4ea32…` byte-identical to the base.
- Plants, kit and earlier handoff scripts run unedited on the tip, guide filters, one plant per job. Tree restored to the node_modules symlink only after each job.

  | Plant script | Caught |
  |---|---|
  | ART2b4 walks (W13 retired) | 30/30 |
  | robe-family, M1 and M2 dropped | 33/33 |
  | Cleric-neck, M1 and M2 dropped | 6/6 |
  | terrain-look | 27/27 |
  | ART2b3 | 35/35 |
  | ART2b2, F10, F14, F19, F20, C14, P3 dropped | 64/64 |
  | ART2b1, B11–B14 and B16–B22 dropped | 27/27 |
  | ART2, A10 and A25 dropped | 34/34 |
  | ART1e | 40/40 |
  | ART1d3 | 32/32 |
  | ART1d2 | 30/30 |
  | ART1d1 | 31/31 |
  | ART1c2, T4–T8 and T20–T22 dropped | 16/16 |
  | ART1c1 | 34/34 |
  | ART1b1 | 38/38 |
  | ART1b2 | 18/18 |
  | F2b | 25/25 |

  Total 520/520, 0 missed, 0 errors.
- C14 applied alone on `body.ts` (`const gap = or(s.gap, 0);`) still fails `art2b3-wolf` (`the gap is front-only: back`). `body.ts` restored, blob still `4977e22c`.
- Handback has Green, Plants (every script, filters as ruled), Port check, Smoke "Not run", Rule 8, `??`, Size, shipped test shas, Helpers & self-review (three helpers with PASS, plus the self-review plant list), Decisions. Smoke not run is correct: no UI or export file changed. Changed-files equals name-status of the code head vs main. Counted base `6376f456` is right; product of `ca3dc8d7` and `6376f456` is equal.

## Notes (not blocking, no edit required)

1. The `pack.ts` import placement differs from the QA trial and follows the guide's Interfaces diff. QA accepted the drift: the guide is the spec, and the manifest `script.sha256` follows the file.
2. The Helpers and Decisions sections name the builder's own scratch log and wrapper paths, and say the plant sweeps used a PATH wrapper that ran test files one at a time. Handback text only, not on the Files-list paths. My plant runs above used the plain `node` on PATH.
3. Decisions records an interrupted sweep that left plant W18 in `walk.ts`, restored before the code commit. `walk.ts` at the code head is blob-identical to the trial and the guide fence, so nothing carried.
4. CoS verify, CoS green and CoS plants stay theirs. The green, tsc, pins, `??`, pack, both bakes, A3a, plants and C14 above are my runs on tree `8c7ba925`.
5. Sheets are previews, not a pass. No CEO eye pass is asked for in this step. Next is not F3a, not F5 and not casting. Human body style is not locked.

## After merge

`qa-postmerge.sh <merge> a132d7b5d70f196f3028e3019c1fc95fb5b930e8 --qa-tree 8c7ba92549ce7fd8994c9d4d8441427f33fc2062 --floor 1287`
