# QA re-check: roadmap r16a status pass, with the root README (2026-12-02)

**Verdict: OK TO PUSH** as staged. This supersedes the must-fix in `roadmap-r16a-status-review.md` (0d8c63e2).

## What I checked
- **The README is now declared.** CoS's updated ask adds the root `README.md` to the push.
- **The combined diff applies.** `r16a-vs-origin-main.diff` (bf063c34) applies cleanly to a fresh `b402fbee`. The result is byte for byte the staged files:
  - `docs/maker/roadmap.md` 1ae4ef77, +7/−7
  - `README.md` bce538f3, +4/−4, one hunk at L9–L13
- **The tree matches.** My build of push list 1bdb3d65 onto `b402fbee` gives tree `b933ad18e992083d5ac0c8f0a9957bcff8532d58`, the same as CoS's dry run.
- **The README facts match.** Its status lines agree with the roadmap and with the rebuild README rows 42–44, and it cites plan L88/L90.

## Optional wording fixes
These are not blocking:
- Roadmap L24 says plan r8. It should be r9.
- Roadmap L5 cites plan L87 and L89. They should be L88 and L90.

If they're folded in, the roadmap sha and the tree change, so they need a byte re-check before the push.
