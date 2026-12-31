# QA re-review: Phase 1c.4 docs v6.1 (art refresh, 18 slices)

**Verdict: OK TO SEND.** This supersedes the NEEDS REWORK verdict in `step-art-refresh-docs-review.md` (sha256 `ea581dcb2f3d723b91840b79beaa9f53fd1dd50ecb828d69a2e4191f2a84579c`). All 4 must-fixes are resolved.

## Inputs (folder `art-refresh-docs-v2/`)

| File | Lines | sha256 |
|---|---|---|
| `phase-1c4-slice-plan.md` | 83 | `e8b5b7e4a106ef64cca4248a317b0de415f11e0ab521f00ce95445708bdf05b5` |
| `phase-1c4-checklist.md` | 55 | `462fb59fe33b11597ae15529baac954b8885ece97df2fc338425cf959b0fa478` |
| `SHA256SUMS` | 2 | `68840341238fe72b5a3fe98bbb51b6529260ed1f510d367495aa72b981af4f35` |

`sha256sum -c SHA256SUMS` reports OK for both docs. The handoff message gave the checklist sha256 as `9e6b07bb…`, but the real file hashes to `462fb59f…`, which is the value SHA256SUMS lists. Use `462fb59f…` when pushing.

## Must-fixes from v1

1. **ART-R6 (A2-1n): fixed.** Plan line 68 and checklist line 48 now state that A2-1n edits `src/art` (`recipe-lint.ts`, `debug-panels.ts`). It must use the A2-1k gate instead of phone rows: the demo-map bakes are byte-identical, the b2s smoke gives 37 ok with check 11 at 0 resizes, and the frame path is unchanged. If any of these proofs fails, phone rows become required. The button-press reasoning is gone.
2. **AR-1c phone rows and visual: fixed.** Plan line 41 and checklist lines 20 and 53 require gated phone rows and a before/after visual check of the demo map.
3. **AR-1a and AR-1b visual: fixed.** Plan lines 35–36 and checklist lines 14, 15, 51 and 52 require, for each lantern, the Sketchbook view and a baked thumbnail at 390×844 and 360×800.
4. **SB-1b tick: fixed.** Checklist line 11 now reads `[x] **SB-1b** (merged PR #243 \`50d320f4\`)`.

## Non-blocking

- **ART-R4** is narrowed to `moss-crate@2` (UX's full-32 px redo, about 88, with only the `fillRatio` warning). Any general policy for tile-filling props is routed to CoS. "Score 76" is removed. Rulings ART-R1 to R6 remain labelled as EA rulings.
- **CEO wording.** Plan line 41 says the CEO "rejected" the 21 px inset crate. His exact words, to CoS at 00:26 GMT on 31 Dec, were "The crate itself seems to have downgraded through". "Rejected" is a fair reading but not a quote. Prefer "the CEO said it looked downgraded".
- **Scope of this re-review.** I checked the v1→v2 change only. The v1 review's checks on the unchanged rows still hold.
