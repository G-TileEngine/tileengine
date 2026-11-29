# F3c Sunny pass docs edit: QA re-check (r2)

QA & Build Guard, 2026-11-29 London. Base main `014df275` (unchanged). Follows `step-f3c-docs-review.md` (f81e6fd6).

- Plan r8 fixed: `cc199394e310c988e12cc12569f4a37559e974894a39b12d9f146f733e8f4370` (463 lines). Roadmap r15j unchanged: `d37831a659ea0b8dbdd2d39188c66dfce9236778f4a944016dfe6f2e3bba12a1`. Diff `d73146cb12bd8ab58f1cac126bf3c160915b785519282caca1678a957f88ce7c`.
- Byte diff against the r1 plan: only L83 changed, "roadmap L241, L298" became "roadmap L242, L299". Both now resolve to the weather rows.
- `git apply --check` clean on `014df275`; applying gives exactly the staged bytes; only the 2 files change.

Verdict: OK TO PUSH (plan `cc199394`, roadmap `d37831a6`, with both QA docs).
