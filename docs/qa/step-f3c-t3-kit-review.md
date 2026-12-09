# QA review: F3c-T3 kit r1 (`step-f3c-t3`, faster chunk rebuild)

Verdict: **OK TO SEND.** Kit root SHA256SUMS 9d42c7f6…6da6 verifies (110 files incl. the sums file; dirs 755, files 444). Guide 330ca5fa…, kit-folder SHA256SUMS 35cb3022…, both as PUSH-LIST states; guide 325 lines.

QA reran on main 7ea0992c (origin/main at review time):
- Trial patch applied with `git am`: tree bc0955d5, 6 counted files, +191 −20 = 211 counted lines (limit 219, gate 400). src/, maker, sun.ts, build.ts untouched.
- Kit folder and guide copied in as CoS's push would; kit sums OK; shipped f3c-t3.test.ts byte-identical to the kit's.
- `npm run green`: tests 1329, pass 1329, fail 0; check:floor OK (pass 1329, floor 1329); check:state OK; check:law OK; check:diff findings 0 (base 7ea0992c); exit 0.
- tools tsc: only page.ts(101) TS18047 and home.ts(194,221)/(194,266) TS7053, as on base; root tsc clean.
- plants-f3c-t3.py: 21/21 caught, exit 0, tree clean afterwards.
- Kit smoke.mjs: 20 ok, SMOKE PASS (headless cold 0.4 / warm 0.6 ms at 390; 0.3 / 0.4 at 360; proxy only).
- 25 maker smokes at 390 and 360: 25/25 SMOKE PASS on first run, s6b-levels included (ok=16).
- No box paths in the guide, kit folder or paste (the only hit is handback-paths.py's own scanner regex).

Build law: one clock and rAF (the driver's, unchanged); no new pipe; no copied trees; scope stays in tools/f3c-trial and its test plus tests/FLOOR. Law 13: one 512 × 512 ImageData scratch (1 MiB) per page link, and `redraw` refuses a rect over it; the `kinds` map in world.ts is bounded by the project's asset ids. Law 12: CLEAR, NO_POINT, NO_MS, ORIGIN and WARM_PX are named; the paste requires them in the hand-back Decisions.

Accepted drift (QA accepted the drift. Not blocking, no edit required):
- EA's cover note says "integer typed-array math"; the guide and code keep shade()'s float per-pixel expressions with integer typed-array writes. The guide is the accurate one.
- EA's note says the warm-up runs "when the link is created"; in the trial it runs at C's boot() after the nine chunks are built, as the guide's Ruling 2 says.
- `shadeInto` allocates one small Float64Array per polygon shape per redraw; it's transient, not a cache, so Law 13 isn't touched.
- The scratch ImageData is allocated for every variant, not just C; it's 1 MiB and isn't counted in layerMB.

Carry (not a T3 gate): the eight older plant sets that stop the same way on base and trial (ART1a, ART1c2, ART2 cleric neck, ART2 pack, ART2b2 folk, ART2b1 terrains, F1 look kit, ART2 robe family) go to a later plant refresh. QA did not rerun the older sets this round (they're known to leave planted files when interrupted); EA's base/trial census stands as EA's, not QA's.

Still to come: one hand-back review of `step/step-f3c-t3-r1-chatA`; a gh-pages publish to `f3c-t3/` only on the CEO's typed OK; then QA reads the four phone tables against ≤ 4 ms worst chunk rebuild (cold included) on both phones plus the F3c-T2 limits. PR #143 (F3c-a) stays held until the Red Magic passes; Ruling 9 re-sum applies to whichever of G2, F3c-a and T3 merges later.
