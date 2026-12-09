# Step G1 (gate hardening) kit r1: QA kit review

Verdict: **FIXES** (one must-fix, small). Base main 76738471. Kit guide 297e856c, paste afa86077, PUSH-LIST f8064d5f, VERIFY b484caf2, root sums 8d0aca35 (all OK), patch 8d62ccda.

## What QA ran (own runs, not EA's)
- `git am` on a clean worktree of main: tree 6dbd5331, as stated. Counted lines 389 (numstat, handback and lockfile excluded), inside 150–400.
- `npm run green`: exit 0. check:floor OK (pass 1323, floor 1323), check:state OK, check:law OK, check:diff 0 findings.
- Plants G1: 36/36 caught.
- 25 maker smokes (kit runner, 390 and 360): 25 SMOKE PASS, 0 fail.
- Tools tsc: 3 errors, the known base three.
- G1 applied on the F3c-T2 builder branch (6ac2fa7d) with `tests/FLOOR` 1326: tests 1326/1326, check:floor OK, check:diff 7 findings, all of them T2's own bare `??` defaults in `tools/f3c-trial/page.ts` (71, 74 twice, 96, 99) and `tools/f3c-trial/table.ts` (7, 17), counted because main has not moved yet.

## Must-fix
**M1. RELEASE_HOOKS exempts a whole file from the debug-global check.** `release()` skips the check for every line of any file named in `RELEASE_HOOKS`. Repro: `release("window.__x = 1;\n", "tools/f3c-trial/page.ts")` returns the line unchanged, while the same line under `tools/play-stage/page.ts` throws. This leaves the exact gap samwise found (an untagged `window.__x` reaching a published page) open for the phone-trial page, which goes to gh-pages. Fix: scope the hook to what it needs. For example, allow only the `Object.assign(window, …)` shape for a hooked file and still throw on any `__name` match, or key the allow entry to the exact line text. Add a plant for `window.__x` in a hooked file.

## Rulings
- (a) Law 12 also flags element-access left sides: **accepted.** All four ART1b1 r1 hits were that shape, and a named const is the fix.
- (b) The detector flags any `__name` reference on window/globalThis/self, not only assignments: **accepted**, with M1 above for the single allow entry.
- (c) check:diff on HEAD == base checks uncommitted lines: **accepted.** On a postmerge run of the merge commit it finds nothing to check, which is right.
- (d) F3c-T2 merges before G1: **accepted.** QA's combined run confirms why: the 7 bare defaults are T2's. If the order flips, T2 has to name them on rebase. The rebase floor is 1326.

## Notes (not blocking)
- `check:diff` prints the base cut to 8 characters, so a branch-name base shows as `origin/s`. Cosmetic.
- Law 13 is unaffected; no runtime code changes.
