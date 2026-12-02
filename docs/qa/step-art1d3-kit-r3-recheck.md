# ART1d3 kit r3 re-check (on main 0594f6e7)

Verdict: **OK TO SEND.** This follows `step-art1d3-kit-r2-review.md` (NOT YET), and its must-fix is cleared.

- The r2 to r3 byte diff covers only these:
  - shipped test L28 (`([32, 48] as const)`)
  - kit SHA256SUMS L18
  - verify script L23 (`npm run green`), its base and its tree
  - guide Revision, Base, L17, Kit and L104
  - paste and PUSH-LIST pins
- `gen/`, numstat, plants and refs are byte-identical to r2.
- Shas checked:
  - folder SUMS `9a125501…`: clean
  - kit SUMS `9a51157f…`: clean
  - shipped test `7be09790…`: 37 lines
  - guide `f1dd102f…`, paste `859f2988…`, patch `20279ba8…`
- My own trial: `git am` onto `0594f6e7` gives tree `a1b73e32d7acb50a54a28b80504fb66c3581ee8a`. The numstat matches, at 274/277.
- `npm ci && npm run green` exits 0 at 1229/0, so typecheck, lint, deps, check:state and check:law all pass.
- tools tsc shows only the 3 base errors, and `??` is still 8.
- Plants: art1d3 32/32, art1d2 30/30, art1d1 31/31, art1c2 24/24, art1c1 34/34, art1b1 38/38, art1b2 18/18, f2b 25/25.
- The bake prints 26 lines, and the manifest hash is `7ae71cfa…d6e0`.
