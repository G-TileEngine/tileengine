# Phase 1c.2 Step DSK-v2a r1 Kit Re-review (v2): Shared art-recipe v2 Grammar Module (slice 1 of 2)

**Verdict: `OK TO SEND`**. Both blockers from the r1 review are fixed, both cleanups work, and no regression shows in the prior probe suite. One non-blocking guide wording slip remains: three stale line counts (section 5).

- **Reviewed:** 2026-12-27 (Europe/London, UTC+0)
- **Reviewer:** QA & Build Guard (independent trial from a fresh anonymous clone)
- **Branch:** `step/dsk-v2a-r1-chatA`
- **Base:** `origin/main` `8c4d83fadb08f3f07eb66c090937d878e99a5583` (`FLOOR 1664`), confirmed live at the start and the end of the re-review. No remote `step/dsk-v2a*` branch.
- **Previous review:** the r1 kit review, verdict `NEEDS REWORK` on two blockers: every `place` op rejected, and a param named `socket:<name>` acting as an anchor target. That file is untouched (sha256 `f10dda274def134f2697c65eec8966a58c492288bf27694ab6bfda29daab6330`, mode `444`).

## 1. Locked Kit Integrity

- Kit directory mode `755`; all 3 files mode `444`. `sha256sum -c SHA256SUMS`: `paste-chatA.txt: OK`, `step-dsk-v2a.md: OK`. `SHA256SUMS` sha256 `6c99ccbd254f993f713cd934a515291f44cfa75b81e3d23f394186aab75eef7e`.
- `step-dsk-v2a.md`: `393` lines, sha256 `e155f9b211de407030c541f1f5d7f5fb197a5dba7b53df7c91279cbda7c57d9d`.
- `paste-chatA.txt`: `10` lines, sha256 `67c15ef512389c6dcd53c1a3eb45080a408f7cbe341c0f774f7b9fc663e63541`. Line 5 now quotes `393` lines and sha256 `e155f9b2...`, matching the guide.
- Branch name stays consistent: guide lines 4 and 49 and paste lines 6 and 7 say `step/dsk-v2a-r1-chatA`.
- `node tools/checks/kit-presend.ts --kit <kit dir> --paste <paste> --guide <guide>`: `kit-presend PASS`, exit 0, reprints both kit hashes.
- Box paths: `node tools/checks/box-paths.ts` gives `box-paths PASS` on the guide and the paste. The raw grep finds only the standard builder temp-dir assignment (guide lines 8 and 47, paste line 10) and one false hit on guide line 82 (`allowed instanceof Set`). No real box path.
- CEO attributions: none.

## 2. Clean Trial Apply, Blobs, Size, Pins

- The embedded reference diff (`339` lines, hunk header `@@ -0,0 +1,333 @@`) passes `git apply --check` and applies cleanly on `8c4d83fa`.
- **Trial tree:** `378234f4fa523038f3b16559f25b8f5f4cb498e0` (exact match).
- **Blob:** `89dda2a25162d628325736e29af4fca4f815beaa` (exact match), `333` lines, trailing newline present.
- **Step size:** `step-size: 333 changed lines (+333 -0)`, under the `350` target and the `400` hard cap.
- **Changed paths:** exactly 1 file, `A src/types/art-recipe-v2-grammar.ts`. The module imports nothing.
- **Pins 7/7 unchanged:** `tools/art-bake/body.ts` `4977e22c`, `src/types/core-types.ts` blob `04c152c4` / sha256 `897d51db...`, `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` blob `879c838a` (`sha256sum -c` 4/4 OK), `.dependency-cruiser.cjs` `6fa4688e`, `package.json` `6c78dd73`, `scripts/check-law.sh` `31fad1cf`, `package-lock.json` `85b42f99`.

## 3. Gates on the Trial Tree

- `npm ci`: ok.
- `npm run green`: exit 0. `tests 1664`, `pass 1664`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`. `check:floor OK (pass 1664, floor 1664)`.
- `typecheck` and `typecheck:tools`: exit 0. `eslint --max-warnings 0`: exit 0.
- `depcruise`: `no dependency violations found (213 modules, 609 dependencies cruised)`.
- `check:state OK (src)`, `check:law OK (src)`.
- `check:diff`: `findings: 0` inside green and explicitly against `8c4d83fadb08f3f07eb66c090937d878e99a5583`.
- Direct `node --test tests/art/*.test.ts tests/project/*.test.ts tests/project/load/*.test.ts`: `129` tests, `129` pass, `0` fail.
- b2s smoke, 3 sequential runs on ports `4261`, `4262`, `4263`: each `37 ok / 0 fail`, `SMOKE PASS`, exit 0.

## 4. Blocker, Cleanup and Regression Probes

A scratch script imported the trial module and ran `252` checked cases: `252` ok, `0` fail.

**Blocker 1 (place ops): fixed.** `place` is now handled before the op-level `mat` check.
- `data/recipes/moss-crate@1.json` with `formatVersion: 2` returns `null`. A standalone `place` returns `null`.
- `place` with an extra `mat` key: `op[0] unknown key`.
- Bad legend mat: `unknown ramp "nope"`. Legend step out of range: `bad legend "a"`. Legend keys `constructor` and `__proto__`: `bad legend`. Unknown row char: `unknown legend "z"`.
- `keep` with a known ramp passes; `keep` with `"nope"` gives `unknown ramp "nope"`; non-array `keep` gives `bad place keep`.
- `$slot` in legend and `keep`, declared: passes. Undeclared `$slot` in legend: `unknown material "$m"`.
- Missing `x`/`y` without `at`: `bad place`. Anchored `place` without `x`/`y`: passes. Empty `rows`: `bad place`.
- Anchors on `place`: unknown target, unknown anchor, self and forward `anchorForwardRef`, earlier op id, recipe socket, `bodyBase` region, `mirrorX: true`, `mirrorX` axis on an earlier or self id, sibling `dx` with object `at`, unknown `layer`: all as CN-037 says.

**Blocker 2 (socket: param): fixed.** Recipe sockets now live in their own set.
- Param `"socket:ghost"` with `at: "ghost"`: `unknown anchor target "ghost"` in both the string and object `at` forms.
- Declared `sockets: { ghost: [1, 1] }` with `at: "ghost"`: passes, also when the `socket:ghost` param is present.
- Op `id` equal to a socket name: self and later give `anchorForwardRef`; earlier passes.
- A `when` on the param `socket:ghost` still works.

**Cleanups: verified.**
- `mirrorX: false` with `flip: true`: passes. `mirrorX: true` or `mirrorX: { axis: "foot" }` with `flip: true`: `mirrorX conflicts with flip`. `mirrorX: "false"`: `bad mirrorX`.
- SDF depth is cut off during recursion (`level > 4`). Depth 4 passes; depths 5, 100, 4,500, 5,000 and 20,000 return `recipeOverBudget: sdf depth exceeded 4` with no stack overflow, for `subtract` chains, `union` chains and a `carve` shape mask.
- Trailing newline present.

**No regressions.** The prior suite gives the same results as r1, apart from the fixed cases:
- Material slots: 1 and 24 chars valid; 25 chars, `hairM`, leading digit or underscore, empty, hyphen, trailing newline rejected; `hair_m` valid. 16 slots valid, 17 over budget. Unknown, `$custom:` and prototype-name ramp values rejected. `$slot` declared or undeclared as before.
- `anchorForwardRef`: self (string and object `at`), later, cycle, and self or forward refs sharing a socket or `bodyBase` name all caught. `canvas`, earlier id, recipe socket, `bodyBase` socket and region valid.
- Limits: id 48/49, name 40/41, size 256/257 and invalid sizes, layers 16/17, sockets 32/33, ops 256/257, params 17, layer id 32/33, socket edges, finish radius 3, tile variants 0/5, vary rules, poly 2/3/32/33, union 1/2/8/9, SDF nodes 16 valid and 17 over budget, file over 64 KiB.
- Header, metrics, shadow, `base` placement, `part` as an op, tone and light conflicts, texture with noise, stamp pixels, missing `mat` on `put` and `stamp`: unchanged.
- `RECIPE_V2_RAMPS` (38) equals `src/art/palette.json` ramp lengths. Prototype keys rejected, no pollution. Deep-frozen input including `place` unchanged.

## 5. Non-blocking Notes

1. **Stale line counts in the guide.** Decisions line 36 says "`step-size` is `331` counted lines (`+333 -0`)", the Files table line 42 says `330` lines, and Done means line 45 says "trial `331` changed lines (`+333 -0`)". The real values are `333` lines and `333` changed lines (`+333 -0`), and the diff hunk says `+1,333`. The blob, tree and size budget are unaffected, so this does not block; it can be corrected when the guide is committed, or carried as a note.
2. A node at level 5 that is itself malformed now reports `sdf depth exceeded 4` rather than the node's own error. Both are refusals; only the reason differs.
3. `$slot` materials still accept steps `0..8` whatever ramp the slot maps to (bake-time or `DSK-v2b` matter).
4. `checkRecipeV2(null)` and `checkRecipeV2(undefined)` still throw `TypeError`; the signature takes an object and callers check that first.
5. The guide and paste still say "6 permanent pins"; 7 were checked, all unchanged.
6. This slice still adds no test file; the parity fixtures come in `DSK-v2b`.

## 6. Verdict

`OK TO SEND`. Kit integrity, trial tree, blob, size, 7/7 pins, gates, targeted tests, 3/3 smokes, both blocker fixes, both cleanups and the regression probes pass. Six non-blocking notes, including the stale guide line counts.
