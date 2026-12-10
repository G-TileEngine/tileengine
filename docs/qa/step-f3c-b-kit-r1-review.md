# step-f3c-b kit r1: QA review (OK TO SEND?)

QA & Build Guard, 2026-12-10 (London). Kit r1 as locked by EA (root SHA256SUMS feb21bec, guide `step-f3c-b.md` f386d9e0, patch `f3c-b-trial.patch` 1b9816f2) on base `96810856`.

## Verdict: NOT OK TO SEND. Rework round 1 needed (four must-fixes)

r1 is also superseded by UX's addendum r1 to the Q2 ruling (sha256 ca5806f2), whose point (2) needs a code change. The rework (r2) is the one rework round.

## What QA reran (QA's own runs, not EA's)

| Check | Result |
|---|---|
| Kit sums (r1 root SHA256SUMS) | 0 failures |
| `git am` of the trial patch on `96810856` | applies; tree `cc78afc556754a8d24141f722a2b5206583f96b9`, equal to EA's (commit sha differs only by committer date) |
| Size | 345 counted lines (334 + 11 in the diff), under 355 and the 400 gate |
| `npm run green` | 1347 pass, 0 fail, FLOOR 1347 (1339 + 8); `U4 gate: 0 px off by more than 2, worst 2`; check:law and check:diff clean |
| plants-f3c-b.py | 38/38 caught |
| Kit smoke at 390 and 360 | SMOKE PASS, 8 ok; look tables 3 to 3 across a placement walk |
| 25 smokes | 24 PASS; s8c-baseline-walk FAIL on its pre-existing shop-hero flake (see point a) |
| Pushed paths | no box paths outside the kit's own path checker and the s8c `??` default; perms 755/444 on pushed files |

Build law: no second clock or rAF (the sun pass runs inside the existing frame); UNIT and TILE untouched; own entry; every `??` default named (`SUN_DEFAULT`, `SUN_READ`); the alpha cache is bounded by `imagesMax` and cleared (Law 13); the look tables rebuild only on a fit or tile-size change. QA's Q1 port conditions 1 to 5 are met in code, tests and plants.

## Must-fixes

1. **Phone cost before players get it.** The smoke's desktop proxy shows the look pass (read, mask, chain, write) at p95 4.0 to 4.3 ms and the frame at p95 5.0 ms, on a headless desktop. Phones run this kind of CPU pixel loop several times slower, so C p95 ≤ 8.3 ms is at real risk. `tools/play-stage/page.ts` also runs exported games, so r1 ships the cost to players, while the guide defers the phone reading to the next APK after merge. r2 must do one of these. (a) Gate the merge on phone tables: Red Magic and S21, plain and `?cap=60`, every Ruling 10 gate, at least 600 frames per row, with the look-pass split as its own column. (b) Keep the look off in exported games until those tables pass. EA picks the route. A gh-pages page still needs the CEO's typed OK.
2. **Zoom rebuilds the tables.** Ruling 14 calls the fit-change build a one-off at boot. The smoke shows it fires on every fit change, including a zoom (the smoke's zoom to s 2), at 105.8 to 123.4 ms each on desktop. On a phone a pinch zoom would hitch for far longer than a frame each time. r2 must either stop zoom from rebuilding (for example, tables bounded per fit with a stated bound, Law 13) or restate Ruling 14 with the real trigger list and a per-build phone bound, recorded as its own phone row.
3. **A read-back buffer every drawn frame.** `getImageData` allocates about 0.26 MB at 390 (196 x 333 x 4) per drawn frame, about 15 MB a second at 60 fps. Garbage-collector pauses are a known hitch source on Android. The phone run in must-fix 1 must show the hitch count with the look on. If it hitches, reuse one buffer.
4. **UX addendum (2): HUD excluded from the grade.** r1 grades the whole composed frame, including the draw list's `ui` band (guide note 5). The DOM HUD is not touched (QA's 390 shot shows true-colour buttons), but the canvas `ui` band is. r2 must draw the `ui` band after the chain, ungraded, in Test and export, and ship UX's proof: one Test shot with the HUD visible, with HUD pixels byte-identical with the look on and off. It also needs a plant that grades the `ui` band and a guide line in place of note 5.

## EA's two points

**(a) s8c smoke replacement (73b7491f, Ruling 15). QA agrees with EA's lean: keep it in the kit push.** On base `96810856` the new check passed 4 of 6 runs and the old one 1 of 3. Every failure is the pre-existing shop-hero flake (`shop select: no hero`). On the trial it passed 2 of 2 alone and hit the same flake once in the 25-smoke run. Push order doesn't matter. The flake is older than F3c-b and is not F3c-b's to fix. It stays a known non-gate until it is fixed in its own step.

**(b) Vignette about 4% right of centre.** UX ruled ACCEPT r6b's ratios (addendum (1)). That matches the code. QA accepted the drift. Not blocking, no edit required. The guide's Q2a wording must say "r6b's view-relative centre", per the addendum.

## For r2

Re-send with new root sums. QA will recheck the four must-fixes and rerun green, plants, the kit smoke and the 25 smokes on the r2 trial.
