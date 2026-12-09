# QA review: step F3c-a (shadows) kit r1

Verdict: **FIXES** (one must-fix, M1). Everything else passes.

Kit: guide 51fb90a2, paste 2a7136c4, PUSH-LIST 85e3c48a, VERIFY e4e52ea3, root sums c35436d4 (every line OK), trial patch d8fb1215, doc patch 4f285d60. Base d71290de.

## What QA reran
- Trial patch applies with `git am` on d71290de; tree 40dbc01f, as stated.
- Counted lines: 369 (numstat table matches), under 400.
- `npm run green`: exit 0, 1320 pass, 0 fail (1314 + 6).
- Tools tsc: the 3 base errors only.
- Plants: F3c-a 36/36; F3b 32/32 with G9 retargeted.
- G1 r2 `scripts/check-diff.ts` (from the G1 kit patch) over the trial against d71290de: `check:diff findings: 0`.
- Kit smoke: 10 ok and SMOKE PASS (54 and 50 stamps checked, wrong 0, bleed 0).
- 25 smokes: 24 pass first time. s8c-baseline-walk failed at 390, then passed and failed again on two solo reruns. This is the known s8c flake already on the carries list; it is not caused by this step.
- Doc patch applies cleanly.
- Scope matches option (b) as UX and DSK ruled; no demo objects; attribution in the guide is correct; no box paths.

## M1 (must fix): the stamp cache grows without bound (Law 13)
`createSceneLink` keeps every stamp it builds in `stamps` (a Map that never drops entries), keyed `shadow:<sprite>#<n>` with a new `n` for every new shape-list object. Any caller that rebuilds assets on a long-lived link gets a new list each time, so the Map grows with reloads. `tools/play-stage/page.ts` holds one link for the page's life, and `board.pictures()` rebuilds every asset through `assetOf` (a fresh `readShadow` list) each time it runs. Open point (10) says there is no eviction, and Law 13 requires every cache in `src/runtime/**` to have a stated bound.

Repro (on the trial tree): make one link, call `link.scene(world)` 1000 times, each with a fresh `hero` asset whose `shadow` is `[["e",0,-0.3,7,2.4]]`. Then `link.pixels("shadow:hero#" + n)` still returns pixels for all 1000 `n`. Expected: at most one stamp per sprite id still served.

Suggested shape, for EA to design: one slot per sprite id. When a sprite gets a new stamp, delete its previous id from `stamps`, so the bound is the number of sprite ids that have a shadow. Name the bound in the guide and add a test that repeats the repro (1000 reloads, at most 1 served).

## Rulings asked
1. Ruling 10 (retarget F3b plant G9 to "not stored", and update the F3b SHA256SUMS line): accepted. The old plant became a no-op once the template stores `shadow`. 2 counted lines per file, already in the 369.
2. Ruling 11 (G1 and G2 may merge first; FLOOR = base pass + 6, 1332 with G1 alone; check:floor and check:diff exit 0): accepted. QA confirmed check:diff gives 0 findings today.

## Notes (not blocking)
- At cam s 2, the 12/32 contact shadow is faint and mostly hidden under the feet in the 390 shot. That is an art call for the phone run, not a QA finding.
- The merge gate on the T2 phone tables stands; QA reads those tables against Ruling 10 when they arrive.
- Rework: one round. QA will recheck M1, green, plants and the kit smoke on r2.
