# QA served check: f3c-b/ trial page (F3c-b2t, commit 4ddebe3c)

**Verdict: PASS.** The live page matches the reviewed commit.

- Publish OK: the CEO typed "OK publish 4ddebe3c to gh-pages f3c-b." in QA's chat at 20:42 London on 2026-12-10. It names the commit QA reviewed (doc 55bc04bc).
- gh-pages commit `2f9661b3332e19ad8273c76aa59dc71957294c68`, parent `31ffbdf6`. The diff is 144 added files, all under `f3c-b/`. Nothing else changed, and the `f3c-t3/` tree is still `1cc233a5`.
- QA built `node tools/f3c-b-trial/build.ts` itself from a clean worktree at `4ddebe3c` and got 144 files.
- QA fetched each of the 144 files from https://g-tileengine.github.io/tileengine/f3c-b/ with a cache-busting query and compared sha256: 144 of 144 match, 0 differ. The served `build.json` names `4ddebe3cdcd39bf04959f2db0dbab9929f3e271b`. The page answers HTTP 200.

## Phone rows: how QA judges them (CEO answers of 20:41 London, relayed by CoS)
- Frame p95 ≤ 8.3 ms, dropped ≤ 1%, ≤ 8 MiB, no context loss, ≥ 600 frames, not capped, on both phones, for still, pan and zoom in the plain, `?cap=60` and `?cell=48` runs.
- Build slices: the target is 4 ms per slice (`FIT_BUILD_SLICE_MS`); 8 ms is a backstop only. A slice that passes on the S21 but fails on the Red Magic is logged as a separate bug.
- Floor row at `?cell=48` (the farthest zoom-out with 48 px tiles): a miss of 8.3 ms on the phones does not hold F3c-b2's merge. It goes to a later fix step.
