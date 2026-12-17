# step-f4b2: placing objects from the maker's Objects tool (maker overhaul plan F4b, part 2 of 2): scope card, SPLIT into F4b2a (merged) and F4b2b (scope r4)

Step id: step-f4b2          Revision: **scope r4** (EA, 2026-12-17; r3 2026-12-17; r2 2026-12-17 split; r1 2026-12-16). This is the scope card; the build guides are `docs/maker/steps/step-f4b2a.md` (merged) and `docs/maker/steps/step-f4b2b.md`.
Branches: F4b2a was **step/f4b2a-r1-chatA** (merged, PR #164). F4b2b is **step/f4b2b-r1-chatA**, from the F4b2b kit commit on main `e4572e21` (or from `e4572e21` if the kit is not pushed). One ChatA builder, one QA review.
**Status:** nothing blocks F4b2b. DSK's format change notice is on main (CN-031 and project-format r44, `8f99af17`). F4b2a merged as PR #164 (main `e4572e21`, merge `d6b472f9`). UX ruled the ghost interaction on 17 Dec: **Option A**, tap a tile to show the ghost, then "Place here" to confirm (Option B, drag, is out).


## Split (scope r2, EA ruling 17 Dec 2026)
DSK's change notice is on main: CN-031 and project-format r44, main `8f99af17` (docs only; `core-types.ts` unchanged). The EA trial of all of F4b2 on `8f99af17` counted **640** lines, over the 400 hard cap, so F4b2 is split (split, never raise):
- **F4b2a** (engine; guide `docs/maker/steps/step-f4b2a.md`): the one shared stand rule, which also makes Test skip a blocking overlapper (QA N4); the nudge reader and `nudgeInvalid`; the nudge in Test's drawing and cast shadow; the manifest `footprint: [w, h]` column. 292 counted lines on `8f99af17`.
- **F4b2b** (maker; after F4b2a merges): the Objects picker, the ghost and "Can't stand here", write, move and delete, the nudge pad, and the F4a maker carries (scope items 1, 2, 3, the maker part of 4, and 5). 352 counted lines on F4b2a in the trial. UX ruled the ghost on 17 Dec: Option A, tap a tile to show the ghost, then "Place here" to confirm.

**Why 292 + 352 = 644, not the whole-step 640 (QA F4b2a nit 2).** Each half bumps `tests/FLOOR` (+1 −1, 2 counted lines), so adding the halves counts FLOOR twice: 4 lines. Measured together on `8f99af17`, the two halves count FLOOR only once: 642. The 640 figure was that combined count without its one FLOOR change (642 − 2). So 640 + 2 (the combined FLOOR change) + 2 (FLOOR counted a second time in the halves) = 644. Later, F4b2b with UX Option A counts 397 on `e4572e21` (kit r2, after QA F1: the long-press release also checks the clean-tap guard).

## Deferred F4b2a nits (scope r4, owner EA)
QA's F4b2a post-merge review (`docs/qa/step-f4b2a-pr164-review.md`, nits 3 and 4) left two non-blocking engine items. They are out of F4b2b's maker scope and would not fit comfortably under the 400-line cap, so they are deferred to a later carries step. **Owner: EA**, who will place them in that carries step.
- **F4b2a nit 3:** F4b2a Test 5 checks the drawn offsets, not the cast shadow position. A later carries step adds a check of the cast shadow position under a nudge.
- **F4b2a nit 4:** the nudge reader has no 4096 tile-side cap, while `cellOf` (`tools/play-stage/art.ts`) ignores a tile side above 4096. A later carries step adds the same cap to the nudge reader's tile size.

This replaces the fallback split in "Size" below (placement UI first, nudge second): the CN has landed, so the engine part goes first.

## What F4b2 delivers (plain words)
In the maker, the Objects tool gets a picker of the project's object art (the two oaks and the red house in the demo). Tap one, then tap a tile: a ghost of its footprint shows on that tile, green when it fits and red when it doesn't (off the map, or over a blocking thing). Nothing is placed yet. Tapping another tile moves the ghost; tapping the same tile again does nothing. When the spot fits, the bar shows "Place here" (at least 44 css px tall); when it doesn't, the bar shows "Can't stand here" and no place button. The ghost clears on place, on switching tools, or on Cancel (UX Option A, 17 Dec). Placing writes one `objects[]` row: `assetId`, `at` (the bottom-left cell), `footprint` (the picker's default), `blocks`. The object sheet then offers Move, Delete and a 4-arrow nudge pad for fine position, in art-px steps, clamped to half a tile. The maker only writes data; Test (F4b1) already draws and casts what is placed.

## Scope (from the plan and roadmap)
1. **Objects sheet picker** (plan L21; `tools/maker/tool-bar.ts` `objectsSheet`): object art from the project's sprite assets. The default footprint comes from the art-bake manifest's new `footprint: [w, h]` column for pack art, and is 1 × 1 for user art (DSK N1, L9; no CN for the column). The column is written by the pack-manifest writer, **not** `tools/art-bake/body.ts` (blob `4977e22c…` must not change), and the template generator copies it.
2. **Ghost footprint and "Can't stand here"** (roadmap L123; UX): one shared fit check, the same rule the grid uses (F4b1's footprint cells, off-map, blocking overlap), as a pure helper the maker calls. The maker never runs play rules.
3. **Write, move, delete** an `objects[]` row through the existing save/autosave path (F4a's links pattern).
4. **Nudge** (DSK N2): `objects[].nudge {x, y}`, integer art px, |x| ≤ tileW/2 and |y| ≤ tileH/2; anything else gives `nudgeInvalid` once per object and is drawn with no nudge, and the stored value is kept. It is visual only: it never moves `at`, the footprint, occupancy, hit-tests or the row sort, and the contact shadow moves with the sprite. Engine side: F4b1's `objectShift` gains the nudge (`ox`/`oy`), and Test's `objectsOf` reads it. **This is the part that waits on the CN.**
5. **F4a maker carries:** the size meta Law 12 fallback (`tools/maker/stage.ts` L115) and `moreRow`'s `mapRef ""` refusal (L208) (QA F4a item 18, `docs/qa/step-f4a-tools-r1-review.md` L12); placement toasts follow F4a Ruling 10 (`docs/maker/steps/step-f4a-tools.md` L45).
6. **DSK's image-asset shadow question** (`obj:`, `bld:`): answered in the same CN; F4b2 applies whatever it rules (likely nothing for v1).

## Size (EA estimate, before the trial)
About 300–380 counted lines: picker and sheet ~90, fit helper and ghost ~80, write/move/delete ~60, nudge (data plus pad plus engine read) ~70, manifest column and generator ~30, tests ~60. If the trial goes over 400, split it as F4b2a (picker, ghost, write, move, delete, manifest column) then F4b2b (the nudge, which is the part waiting on the CN), so F4b2a could run before the CN if the EA rules that.

## Open questions for EA (not guessed)
- **Q3.** Should F4b2 split so that the placement UI without the nudge (F4b2a) can run before DSK's CN lands? EA ruling 6 currently keeps the nudge in F4b2 and makes all of F4b2 wait. **EA answer (16 Dec): no split now; F4b2 stays one step and waits on DSK's CN-031.**
