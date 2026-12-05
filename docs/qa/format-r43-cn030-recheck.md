# QA recheck: project-format r43 + CN-030 (sprite cast shadow), after fixes

Verdict: **OK TO PUSH**, base main aae61dfd (r42 0bb0a01a unchanged there).

Rechecked: `docs/maker/data/project-format.md` r43 sha256 d6e87b4d266a8b5315852d58420677706bc966681893bac85f3d1f3f62d709f7 (4173 lines) and `handoff/change-notices/CN-030-shadow-format.md` sha256 3c8f1dcb5f20798bcd3791a3a91e686733e77e0b18d257bf39c91806bbc05eaf (24 lines). Review: `docs/qa/format-r43-cn030-review.md`.

1. Fixed. The field is `Shadow[] | null`, matching the bake's `readonly Shadow[]` (`sprite.ts` L8); `[]` is valid and means none; bad entries are skipped; consistent across §6.2, §13, §16 and CN-030.
2. Fixed. The origin is the resolved anchor (foot), x right, y down, citing DSK S1 (`handoff/dsk-rulings/2026-11-28-art1c-shadow-ydown.md`, on main). The negative y values in the manifest fit y down.
3. Fixed. Import multiplies every number by the row's `k`, unrounded, k = 1 when absent; `k` stays unstored, citing DSK R1 (`handoff/dsk-rulings/2026-11-29-roadmap-r16.md`, on main), which agrees with roadmap L119.

Not blocking, no edit required: the open question to EA (whether the unit rows' fixed `["e", 0, -0.3, 7, 2.4]` is final px at k = 1) does not change the format; if the answer is no, that is a bake or pack change for a later step.
