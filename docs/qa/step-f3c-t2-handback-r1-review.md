# Step F3c-T2 hand-back r1 (PR #141): QA review

Verdict: **OK TO MERGE.** Base main 76738471. Tip 6ac2fa7d, tip tree 50cb8464. Code commit b7b2f9e1, code tree ae959e8c. A merge onto an unmoved main has tree 50cb8464.

## What QA ran (own runs)
- The kit r2 patch (58fade77), applied to 76738471, gives tree ae959e8c, the same as the builder's code commit. The code is byte-identical to the kit QA rechecked in r2.
- Counted lines 144 (numstat, handback and lockfile excluded): page.ts +27 −15, sun.ts +19, table.ts +18 −6, f3c-t2.test.ts +51, f3c-trial.test.ts +4 −4. Nothing else outside `handback/` changed.
- `npm run green` on the tip: exit 0, tests 1314/1314, 0 skipped or todo; check:state and check:law OK. The floor is 1314.
- Plants F3c-T2: 18/18 caught.
- Kit smoke (390 and 360): 18 ok lines and SMOKE PASS. C chunk rebuild is 1.6 ms at 390 and 1.1 ms at 360 on QA's box.

## Record (HANDBACK.md)
- The size is stated plainly: counted 144, over the 60–90 estimate, with the reason. This meets the r1 condition.
- Law 12: every `??` this step touches is named in Decisions with its line and reason (page.ts L70, L71, L74, L96, L99; table.ts L7, L17, L27). The seven bare-literal defaults that G1's check:diff would flag are among them, so the merge order F3c-T2 before G1 holds.
- Law 13: no per-chunk heap cache. A missing canvas or context skips the put (L43).
- No box paths or tokens.

## Notes (not blocking; QA accepted the drift, no edit required)
- HANDBACK L12 says the commit message quotes the tip sha, but it does not. Helpers says four kit files where there are five.
- Stills differ from EA's previews in the status-line frame count and the grass near the statue. That is run state, not code: the code matches the trial.
- The builder's dropped counts are from the desktop proxy. The phone run decides the gates (guide Ruling 10).
- The s8c flake recurred once in the suite and passed 8/8 alone, as CoS reported. Per QA's r1 ruling, it now goes on the carries list.

## Next
Postmerge check on the merge commit. The `f3c-t2/` gh-pages publish needs the CEO's own typed OK, then a served-build check. After that, the four phone tables are read against Ruling 10.
