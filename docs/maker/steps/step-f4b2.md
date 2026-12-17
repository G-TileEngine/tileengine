# step-f4b2: placing objects from the maker's Objects tool (maker overhaul plan F4b, part 2 of 2): scope card, SPLIT into F4b2a and F4b2b (scope r2)

Step id: step-f4b2          Revision: **scope r2** (EA, 2026-12-17; r1 2026-12-16). **Not a build guide yet, and there is no paste.**
Branch (when unblocked): **step/step-f4b2-r1-chatA**, from main after step-f4b1 merges. One ChatA builder, one QA review.
**Blocked on:** DSK's format change notice for `objects[].nudge` and `nudgeInvalid` (DSK ruling `handoff/dsk-rulings/2026-11-29-f4b-footprint-nudge.md` N3: "I stage the text in data/staging once the F4 split is confirmed"). The split is now confirmed (EA ruling 8, 16 Dec). EA ruling 6: the nudge goes in F4b2, and F4b2 waits on the CN. CoS asks DSK when the F4b kit lands. When the CN is filed, the EA trials F4b2 on the merged F4b1 and cuts the guide, paste, kit, PUSH-LIST and VERIFY.


## Split (scope r2, EA ruling 17 Dec 2026)
DSK's change notice is on main: CN-031 and project-format r44, main `8f99af17` (docs only; `core-types.ts` unchanged). The EA trial of all of F4b2 on `8f99af17` counted **640** lines, over the 400 hard cap, so F4b2 is split (split, never raise):
- **F4b2a** (engine; guide `docs/maker/steps/step-f4b2a.md`): the one shared stand rule, which also makes Test skip a blocking overlapper (QA N4); the nudge reader and `nudgeInvalid`; the nudge in Test's drawing and cast shadow; the manifest `footprint: [w, h]` column. 292 counted lines on `8f99af17`.
- **F4b2b** (maker; after F4b2a merges): the Objects picker, the ghost and "Can't stand here", write, move and delete, the nudge pad, and the F4a maker carries (scope items 1, 2, 3, the maker part of 4, and 5). 352 counted lines on F4b2a in the trial. Its ghost interaction (tap plus "Place here", or drag) waits on UX.

This replaces the fallback split in "Size" below (placement UI first, nudge second): the CN has landed, so the engine part goes first.

## What F4b2 delivers (plain words)
In the maker, the Objects tool gets a picker of the project's object art (the two oaks and the red house in the demo). Tap one, then tap the map: a ghost of its footprint follows the finger, green when it fits and red with "Can't stand here" when it doesn't (off the map, or over a blocking thing). Placing writes one `objects[]` row: `assetId`, `at` (the bottom-left cell), `footprint` (the picker's default), `blocks`. The object sheet then offers Move, Delete and a 4-arrow nudge pad for fine position, in art-px steps, clamped to half a tile. The maker only writes data; Test (F4b1) already draws and casts what is placed.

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
