# QA kit review: F3c-T (sunny trial), r1

Verdict: **FIXES** (one required edit, small). Everything else is OK TO SEND.

Base main 9de0b03b. Kit hashes all verified against both SHA256SUMS. The trial patch (f3c-t-trial.patch 0f17d8e5…) applied with `git am` onto 9de0b03b reproduces tree 8630f262. Numstat 392 of 400, every file inside its cap, and nothing touched outside `tools/f3c-trial/`, the shipped test and the two src render lines.

## QA reruns on tree 8630f262
- Green: tests 1311, pass 1311, fail 0, exit 0 (typecheck, lint, deps, check:state, check:law OK).
- tools tsc: only the three base errors (effect-designer/page.ts L101 TS18047, maker/home.ts L194 TS7053 twice).
- Rule 8 scan against 9de0b03b: 0 findings.
- plants-f3c.py: 18/18 caught, tree clean after.
- Kit smoke at 390 and 360: 15 ok lines, SMOKE PASS (C layers 6.8 / 6.7 MiB, C chunk rebuild 4.7 / 4.4 ms, no context loss).
- Build law: one rAF (the driver owns it, `createClock` used), UNIT and TILE only, own entry and pack, the phone build refuses tools/maker and catalogue.json. Touch target (Copy) 44 px.
- Previews: the C still at 390 reads as the approved look (cast shadows soft, shafts faint). The screen sky band at 4x is a grid-locked dither with no shimmer between pan 0 and pan 1. U3 = screen is fine by eye. No art-style drift seen.

## Required (1)
1. **Place run too short for the plan's frame floor.** Plan § (i) says "Conditions per variant (at least 600 drawn frames each)" and gives no place duration. The kit picks 3.5 s, which is about 420 drawn frames at 120 Hz, so condition (iii) fails the plan on any phone. The guide only notes it ("QA reads it").
   Edit: `MS.place` 3_500 → 5_000 in page.ts (same line count), and "place 3.5 s" → "place 5 s (the ten placements, then a hold)" in Ruling 5 and in the Decisions list (L476), plus the template lines 47 and 88. In the open-points paragraph, replace "while the 3.5 s place run draws fewer (the table prints n; QA reads it)" with "and all three conditions reach it at 120 Hz; the `?cap=60` run is for the 60 Hz drop count only, where pan and place draw fewer than 600, and QA accepted that drift." Regenerate the patch, blobs, Files table and sums.

## Notes (not blocking, no edit required)
- Law 12: the Decisions list says "every default" and "at least these", which is enough. The builder must still name every `??` in page.ts, world.ts, table.ts and sun.ts (pan, soak, MS fallbacks, PLACE, ids, sizes, tiles, unit offsets, table cells, layer width, plan fallback, load/{}), not only the listed ones. The handback is checked on that.
- `window.trial` and `window.crop4` ship in the phone build on purpose (the shots and the table reader use them). For this trial build only, the served-build check allows these two.
- Clipboard copy is `void` with no fallback, and `#read` cannot scroll. Fine for a trial page.
- The `src/editor/stage/retile.ts` import from a tools page is an accepted open point.
- Shafts are drawn per frame from one period tile rather than chunk-cached, which differs from the plan's wording for C. QA accepted the drift (it keeps C under 8 MiB).
- EA's two flags stand: desktop proxy numbers are not phone numbers, and the F3c-a lines 4–5 are drafts until the phone table is in.
