# step-g2-docs: doc drift (path#symbol cites, missing targets, the kit layout, one size wording, a cite test, step-size)

Step id: step-g2-docs          Revision: r1-rebase2 (EA kit, 2026-12-09; base 867c445b; earlier kits kept as `*-76738471` and `*-d71290de` copies)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`867c445ba29fb1e60fbd791bf4ec86180cecf4f9`** (tree `2c491c450cb628631dbc8be4a6727d46c0050945`), plus CoS's docs-and-handoff-only kit push of this guide and the kit folder. `git diff 867c445b <kit-push> -- src tests tools scripts data fixtures package.json BUILD_GUIDE.md docs/host-guide.md docs/qa handoff/HAND-BACK.md` is empty. Green on the base is **1326 pass, 0 fail**.
Branch: step/step-g2-docs-r1-chatA, from the kit-push commit. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-g2-docs-r1-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-g2-docs/r1/HANDBACK.md (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**).
**Base (r1-rebase2, base `867c445b`):** G1 is merged (merge `83461f6a`) and main is `867c445b`, 1326 pass, `tests/FLOOR` 1326. By the r1 rebase rule, this step adds one counted file change: `tests/FLOOR` 1326 → **1329** (1326 + 3), and green runs `check:floor` and `check:diff`, which must both exit 0 (`check:floor OK (pass 1329, floor 1329)`, `check:diff findings: 0`). If main moves again before you start, set `tests/FLOOR` = (main's `ℹ pass` count) + 3. G2 touches none of G1's BUILD_GUIDE lines (law 12's `??` sentence, §6, §7's Rule 8 bullet). Every blob in the Files table stays.
Re-base note (for CoS): if main moves before the go-line with docs-only commits outside the files below, only the base sha above changes; the edits, the trial's blobs and every number here stay.
Depends on (cited by sha, read only):
- The gardener scan of main 7673847 (doc drift), confirmed by QA & Build Guard, and the CEO's approval via Chief Of Staff, 6 Dec 2026. EA rulings (a)–(f) below. QA owns `docs/qa/handback-checklist.md`: this step's three lines there are by that approval, and QA reviews them.
- BUILD_GUIDE.md on the base (sha256 `96efb77bbb4d62468f44ba0ef3aa41c215b4919926e620432b101169afa2f3f4`): law 19, §7 (Size and caps, the one rule; unchanged here), §8. This step edits law 19 and one §8 bullet (the Change Notice for these lines).
Read first: `BUILD_GUIDE.md` §7 and §8, `docs/host-guide.md`, `docs/qa/handback-checklist.md` (G7, §5), `handoff/HAND-BACK.md` (Bounds and size), then this guide in full.
Kit: `handoff/steps/tests/step-g2-docs/` (4 files plus `SHA256SUMS`, sha256 `ebaec210be2c741730e15297967142b0a8757b8bcc51bc2b4ce3281982ac5c99`). Run `sha256sum -c SHA256SUMS` inside it first. Copy its two `tests/**` files verbatim to the same paths in the repo (both new); the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Make the living docs true and keep them true: every code cite in BUILD_GUIDE.md, the host guide and the QA checklist names a file and a symbol (`path#symbol`), never a line number, so it survives edits above it; the two missing targets are no longer cited as files; §8 says what a kit really holds; every place that states the size rule says the same thing; one test fails when a cited path or symbol disappears; and `scripts/step-size.sh` prints a step's counted lines and verdict. Docs and two small scripts only; no `src/`, `tools/` or `data/` change, no game rule, no format change.

## Rulings
a. **path#symbol, not lines.** Every line-number cite in `docs/host-guide.md` and BUILD_GUIDE.md becomes `path#symbol`, with the full repo path (the base's `chunk-plan.ts:20,25` had already drifted to 21 and 26; `draw-list.ts:43` is `#buildDrawList`). The symbol is the function, constant, type, table row or rule name the sentence rests on, and it must appear as a whole word in that file. The host guide's header says so. Frozen, merged kits under `handoff/steps/` and `docs/maker/steps/` are not edited.
b. **Missing targets.** `docs/qa/post34-answers.md` and `handoff/00-grok-build-workflow-answer.md` are not in the repo: they are now named in words ("QA's post-34 answers row 16 (not kept in this repo)", "Grok Build's workflow answer (not kept in this repo)"), never repointed to an invented file. The host guide's device-run template cite now says the template moved to the private repo and `docs/qa/device-runs/TEMPLATE.md` is its stub.
c. **§8 kit layout.** BUILD_GUIDE §8's STEP-TEMPLATE sentence becomes **The kit.**: the guide `docs/maker/steps/<step-id>.md` with its sections, the paste, `PUSH-LIST.md` and `VERIFY.md` (not pushed), and `handoff/steps/tests/<step-id>/` (shipped tests at their repo paths, the plants script, any smoke, `SHA256SUMS`); `handoff/STEP-TEMPLATE.md` is named as a stub. The hand-back sentence after it stays word for word.
d. **One size wording.** Changed lines per step (numstat: insertions + deletions; `handback/` and the lockfile out; a binary file such as a PNG counts 0): 150–400 normal, 400–500 needs a written reason in Decisions, over 500 rejected; each file's cap (proto + 4) is in the step's Files section. BUILD_GUIDE §7 already says this (unchanged); §8, the checklist's G7 row and §5 item 2, and HAND-BACK's Bounds and size now say the same and point at `sh scripts/step-size.sh`.
e. **Cite test.** New `scripts/doc-cites.ts` exports `DOCS` (the three docs), `hasSymbol` and `citeProblems(doc, text, root)`: in backticks, a repo path (a top folder or a root file) that is not a shape (`<…>`, `*`, `...`) must exist, a `path#symbol` must name a whole word in that file, a `file:line` cite is a problem, and any `L<number>` word in the text is a problem. `NOT_YET` lists the five paths the docs name before they exist, each with its reason. `tests/docs-cites.test.ts` runs it on the real docs (no problems) and on a temp root (each kind named).
f. **step-size.** New `scripts/step-size.sh [base]`: base = the argument, else the merge-base with `origin/main`, else with `main`; no base is exit 2 with a message. It prints `step-size: N changed lines (+A -D) against <base8>: <verdict>` (tracked numstat, binary 0, plus every line of untracked text files, `handback/` and the lockfile out) and exits 1 over 500. Verdicts: `under 150: below the normal band`, `150-400: normal`, `400-500: needs a written reason in Decisions`, `over 500: rejected (split the step)`. It is run with `sh`; `package.json` is not touched (G1 edits its scripts).

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
Make exactly the edits below; every counted file's blob must equal the table's (the trial's).
| File | + | − | trial / cap | blob |
|---|---|---|---|---|
| `BUILD_GUIDE.md` | 2 | 2 | 4 / 5 | `f82984fe3a04` |
| `docs/host-guide.md` | 18 | 18 | 36 / 38 | `c985a34e07f7` |
| `docs/qa/handback-checklist.md` | 3 | 3 | 6 / 7 | `c3ba3a8c4998` |
| `handoff/HAND-BACK.md` | 1 | 1 | 2 / 2 | `34161caee170` |
| `scripts/doc-cites.ts` | 30 | 0 | 30 / 33 | `18ff1e426183` |
| `scripts/step-size.sh` | 24 | 0 | 24 / 27 | `0b2f90a66b01` |
| `tests/FLOOR` | 1 | 1 | 2 / 2 | `7ae5be655b03` |
| `tests/docs-cites.test.ts` | 25 | 0 | 25 / 25 | `2c0b74325cf6` |
| `tests/step-size.test.ts` | 43 | 0 | 43 / 43 | `2d6302d7d82a` |
| **total** | 147 | 25 | **172 / 182** (G2's limit is the caps' sum, 182; size rule: 150–400 normal) | |

### The edits (`git diff -U1`, base → trial; the two shipped tests are in the kit)
The base's checklist L4 (the removed line below) names a folder on a studio machine; it is shown here as `<box folder>/`, and the line you remove is the base's L4 as it stands.
```diff
diff --git a/BUILD_GUIDE.md b/BUILD_GUIDE.md
index 765c27d..f82984f 100644
--- a/BUILD_GUIDE.md
+++ b/BUILD_GUIDE.md
@@ -48,3 +48,3 @@ Priority order (CEO, 2026-11-09), never reordered: **1. grid tactics** (Fire Emb
 18. **No silent image downscale or reject.** The maker says which limit was hit.
-19. **One frame loop, one redraw check.** Reuse the render-on-change check in `src/runtime/render/dirty.ts` (`needsDraw` L3–10, `present` L12–21), called by the single frame loop in `src/runtime/host/raf-driver.ts` (L84, L88). No second dirty-rect system.
+19. **One frame loop, one redraw check.** Reuse the render-on-change check (`src/runtime/render/dirty.ts#needsDraw`, `src/runtime/render/dirty.ts#present`), called by the single frame loop (`src/runtime/host/raf-driver.ts#createDriver`). No second dirty-rect system.
 20. **No optimising AI that isn't built yet.**
@@ -133,3 +133,3 @@ Allowed dev dependencies (exact versions; anything else needs a Change Notice):
 - **Shipped tests.** Each step ships the QA-reviewed proto test files verbatim under `handoff/steps/tests/<step-id>/`, at their repo paths (for example `handoff/steps/tests/step-33-x/tests/runtime/host/x.test.ts` → `tests/runtime/host/x.test.ts`), named with their sha256 in the step's Tests section. Take them from `origin/main` (the kit commit), copy them in unchanged, and make them pass. You may **add** tests, in new files or after the shipped ones. Never weaken, rename, skip or delete a shipped test or assertion. A weakened, renamed or deleted shipped test is a REJECT unless the step's 'Existing tests changed by ruling' names it; a failing shipped test is a must-fix. The hand-back lists each shipped file's sha256, unchanged.
-- Each step file has the sections in `handoff/STEP-TEMPLATE.md`. Hand back: the changed-file list, raw `npm test` and `npm run typecheck` output, the other green commands' output, a 5–10 line **Decisions & deviations** note, the head commit, and an optional next step.
+- **The kit.** Each step is a kit: the guide `docs/maker/steps/<step-id>.md` (Goal, Rulings, Files and edits with each file's cap and blob, shipped tests, plants, Decisions, Acceptance, Must NOT, Hand-back sections); the paste (the go-line CoS sends); `PUSH-LIST.md` and `VERIFY.md` (CoS's push list and EA's fresh-clone check; not pushed); and the folder `handoff/steps/tests/<step-id>/` (the shipped tests at their repo paths, the plants script, any kit smoke, `SHA256SUMS`). `handoff/STEP-TEMPLATE.md` is only a stub now (the old template moved to the private repo). Size: `sh scripts/step-size.sh` prints the step's changed lines (numstat against the merge-base with `main`; a binary file such as a PNG counts 0) and the §7 verdict. Hand back: the changed-file list, raw `npm test` and `npm run typecheck` output, the other green commands' output, a 5–10 line **Decisions & deviations** note, the head commit, and an optional next step.
 
diff --git a/docs/host-guide.md b/docs/host-guide.md
index 7dc7a9c..c985a34 100644
--- a/docs/host-guide.md
+++ b/docs/host-guide.md
@@ -2,15 +2,15 @@
 
-For whoever writes the host: the page, app or tool that runs a match and draws it. Each rule names the line it rests on (main `f128bc5a`, after P1). QA checks every rule against its line. Sources: `post34-diagnosis-plan.md` D3, `integration-seams.md`, QA `docs/qa/post34-answers.md` row 16, QA `docs/qa/step-p1-review.md` N1.
+For whoever writes the host: the page, app or tool that runs a match and draws it. Each rule names the file and symbol it rests on as `path#symbol` (symbols, not line numbers, so a cite survives edits above it; `tests/docs-cites.test.ts` checks every cite). QA checks every rule against its symbol. Sources: `post34-diagnosis-plan.md` D3, `integration-seams.md`, QA's post-34 answers row 16 (not kept in this repo), QA `docs/qa/step-p1-review.md` N1.
 
 ## Scene rules (seams)
-1. **Water vs objects (seam 7).** Tiles draw at instance offset 0, so a river reads as one stream (`src/runtime/render/draw-list.ts:43`). Objects and standing pieces get a hash offset per asset and cell (`draw-list.ts:65`, `frames.ts:43`). Do not expect two copies of one object to animate in step.
-2. **New tile animations (seam 8).** `isStatic` (`src/runtime/render/chunk-plan.ts:7`) is the only gate that keeps animated tiles out of the chunk bakes (`chunk-plan.ts:20,25`). Any new per-tile animation must extend it, or it freezes inside the chunk.
-3. **One clock (seam 13).** The driver draws with `o.clock.now()` and `o.clock.stepMs` (`src/runtime/host/raf-driver.ts:83,86`). Pass the same time to `link.scene(world, { tMs, stepMs })` (`src/runtime/scene/world-scene.ts:14,16`). A different time desyncs effects from motion.
-4. **Draw cut (seam 27).** The 300-piece cut (`FX_BUDGET.frame`, `src/runtime/render/fx-particles.ts:4`) applies to each draw-list build, not to a whole frame. Chunked base passes count separately.
-5. **Unique unit ids (seam 35).** The effect actor index keeps the first unit with a given id (`world-scene.ts:110`). Duplicate ids are not legal. With duplicates, the second unit gets no effects.
-6. **Effects are values (seam 37).** The effects cache keys on the identity of `world.effects` and its objects (`world-scene.ts:11,115`). To change an effect, replace both the array and the object. Pushing into the same array, or editing an object in place, is not seen.
-7. **Light walls (step P1).** Pass `lightWalls: wallsFrom(grid)` in the light world (`Blockers.lightWalls`, `src/runtime/render/visibility.ts:1`; `wallsFrom` at `visibility.ts:5`), so thin walls (door frames, fences) stop light like the movement walls do. A wall bit on either side of an edge stops light, on all four sides. Without `lightWalls`, light goes through edge walls, as before P1.
+1. **Water vs objects (seam 7).** Tiles draw at instance offset 0, so a river reads as one stream (`src/runtime/render/draw-list.ts#buildDrawList`). Objects and standing pieces get a hash offset per asset and cell (`src/runtime/render/frames.ts#instanceOffset`, `src/runtime/render/frames.ts#hash32`). Do not expect two copies of one object to animate in step.
+2. **New tile animations (seam 8).** `isStatic` (`src/runtime/render/chunk-plan.ts#isStatic`) is the only gate that keeps animated tiles out of the chunk bakes (`src/runtime/render/chunk-plan.ts#chunkedList`). Any new per-tile animation must extend it, or it freezes inside the chunk.
+3. **One clock (seam 13).** The driver draws with `o.clock.now()` and `o.clock.stepMs` (`src/runtime/host/raf-driver.ts#createDriver`). Pass the same time to `link.scene(world, { tMs, stepMs })` (`src/runtime/scene/world-scene.ts#SceneClock`, `src/runtime/scene/world-scene.ts#SceneLink`). A different time desyncs effects from motion.
+4. **Draw cut (seam 27).** The 300-piece cut (`FX_BUDGET.frame`, `src/runtime/render/fx-particles.ts#FX_BUDGET`) applies to each draw-list build, not to a whole frame. Chunked base passes count separately.
+5. **Unique unit ids (seam 35).** The effect actor index keeps the first unit with a given id (`src/runtime/scene/world-scene.ts#createSceneLink`). Duplicate ids are not legal. With duplicates, the second unit gets no effects.
+6. **Effects are values (seam 37).** The effects cache keys on the identity of `world.effects` and its objects (`src/runtime/scene/world-scene.ts#SceneWorld`, `src/runtime/scene/world-scene.ts#createSceneLink`). To change an effect, replace both the array and the object. Pushing into the same array, or editing an object in place, is not seen.
+7. **Light walls (step P1).** Pass `lightWalls: wallsFrom(grid)` in the light world (`Blockers.lightWalls`, `src/runtime/render/visibility.ts#Blockers`; `src/runtime/render/visibility.ts#wallsFrom`), so thin walls (door frames, fences) stop light like the movement walls do. A wall bit on either side of an edge stops light, on all four sides. Without `lightWalls`, light goes through edge walls, as before P1.
 
 ## Frame timing
-8. **p95 (P-34b-2).** p95 means nearest rank: sort the n frame times ascending and take index `ceil(0.95 × n) − 1`. The lite switch uses exactly this (`raf-driver.ts:39`). The phone page reads `s[floor(n × q)]` (`tools/device-page/page.ts:21`), one rank higher when 0.95 × n is a whole number (slightly stricter; tools only). Read the budgets in `docs/qa/device-runs/TEMPLATE.md:53` with this rule.
+8. **p95 (P-34b-2).** p95 means nearest rank: sort the n frame times ascending and take index `ceil(0.95 × n) − 1`. The lite switch uses exactly this (`src/runtime/host/raf-driver.ts#LITE`). The phone page reads `s[floor(n × q)]` (`tools/device-page/page.ts#samples`), one rank higher when 0.95 × n is a whole number (slightly stricter; tools only). Read the device-run budgets with this rule (the device-run template moved to the private repo; `docs/qa/device-runs/TEMPLATE.md` is its stub).
 
@@ -21,6 +21,6 @@ No hostile value causes an uncaught raw throw at `submit` or `after`. The four d
 |---|---|---|
-| `submit(world, action)` | a notice (`logFull`, `timeLimit`, `actionRefused`, `unlockFailed`); no log entry, no throw | `src/sim/actions.ts:26-28` |
-| `clock.after(ms, cb)` | `RangeError` through `onError`, plus an inert timer `{ id: 0, dueMs: -1 }` | `src/core/clock/clock.ts:120` |
-| `log.append` / `restore` | a named throw (`append: log full`, `append: not an action`, `restore: snapshot …`) | `src/core/log/log.ts:62,64`; `src/sim/run.ts:59,62,65` |
-| `loadSave` | a result code (`SaveRefusal`) or a named `load: …` throw | `run.ts:68,78-84` |
+| `submit(world, action)` | a notice (`logFull`, `timeLimit`, `actionRefused`, `unlockFailed`); no log entry, no throw | `src/sim/actions.ts#submit` |
+| `clock.after(ms, cb)` | `RangeError` through `onError`, plus an inert timer `{ id: 0, dueMs: -1 }` | `src/core/clock/clock.ts#after` |
+| `log.append` / `restore` | a named throw (`append: log full`, `append: not an action`, `restore: snapshot …`) | `src/core/log/log.ts#append`; `src/sim/run.ts#restore` |
+| `loadSave` | a result code (`SaveRefusal`) or a named `load: …` throw | `src/sim/run.ts#loadSave` |
 
@@ -29,11 +29,11 @@ Hosts catch around `append`, `restore` and `loadSave`. They read notices after `
 ## Restore and log: known limits (not coded in P1)
-9. **A getter in an action runs during `submit`.** `submit` copies the action first (`actions.ts:25`). A getter can step the clock during that copy, and the entry is then logged at the later tick. A getter can also call `submit` again, and both entries are logged. (QA probes "S7 re-entrant: getter steps clock" and "S7 re-entrant: getter submits again".) Hosts pass plain data only. Actions from a network or a file go through `JSON.parse` first.
-10. **Lying log entries (row 14).** `restore` reads `log.entries()` once, caps its length and checks each entry, refusing a bad log as `restore: the log is not plain data` (`src/sim/run.ts:61-67`). The copy is shallow. An entry whose `tick` or `action` getters return a different value on each read is not deep-copied. Pass a log made by `createLog` or `parseLog`, never a hand-built object.
-11. **Oversized actions cost heap first (QA P1 N1).** `plainCopy` runs before the effects cap (`actions.ts:25`, then `readAction`; the cap is `tooLong` at `src/core/log/log.ts:38-40`, refused as `actionRefused` at `actions.ts:29`). A 1e6-effect action costs about 93 MB of temporary heap before it is refused. Cap input size at the host edge (text length or message size).
+9. **A getter in an action runs during `submit`.** `submit` copies the action first (`src/sim/actions.ts#plainCopy`). A getter can step the clock during that copy, and the entry is then logged at the later tick. A getter can also call `submit` again, and both entries are logged. (QA probes "S7 re-entrant: getter steps clock" and "S7 re-entrant: getter submits again".) Hosts pass plain data only. Actions from a network or a file go through `JSON.parse` first.
+10. **Lying log entries (row 14).** `restore` reads `log.entries()` once, caps its length and checks each entry, refusing a bad log as `restore: the log is not plain data` (`src/sim/run.ts#restore`). The copy is shallow. An entry whose `tick` or `action` getters return a different value on each read is not deep-copied. Pass a log made by `createLog` or `parseLog`, never a hand-built object.
+11. **Oversized actions cost heap first (QA P1 N1).** `plainCopy` runs before the effects cap (`src/sim/actions.ts#plainCopy`, then `readAction`; the cap is `src/core/log/log.ts#tooLong`, refused as `src/sim/actions.ts#actionRefused`). A 1e6-effect action costs about 93 MB of temporary heap before it is refused. Cap input size at the host edge (text length or message size).
 
 ## State table
-12. **END_TURN in actMenu (Modes; doc only).** `END_TURN` is accepted only from `idle` and `unitSelected` (`src/state/tactics.flow.table.ts:11`). In `actMenu` (after a move, `tactics.input.table.ts:9`) no row takes it. The host finishes the action first (`CHOOSE_ACTION` or `WAIT`, `tactics.input.table.ts:11,13`) or sends `UNDO_MOVE` (`tactics.input.table.ts:10`). `FUSE_EXPIRE` still ends the side from `actMenu` (`tactics.flow.table.ts:12`).
+12. **END_TURN in actMenu (Modes; doc only).** `END_TURN` is accepted only from `idle` and `unitSelected` (`src/state/tactics.flow.table.ts#END_TURN`). In `actMenu` (after a move, `src/state/tactics.input.table.ts#MOVE_DONE`) no row takes it. The host finishes the action first (`src/state/tactics.input.table.ts#CHOOSE_ACTION` or `src/state/tactics.input.table.ts#WAIT`) or sends `UNDO_MOVE` (`src/state/tactics.input.table.ts#UNDO_MOVE`). `FUSE_EXPIRE` still ends the side from `actMenu` (`src/state/tactics.flow.table.ts#FUSE_EXPIRE`).
 
 ## Match → picture recipe
-`src/sim` and the scene link never import each other (`nothing-imports-sim`, `.dependency-cruiser.cjs:15`). `SceneUnit` (`world-scene.ts:6`) is its own shape. The host joins them in one function:
+`src/sim` and the scene link never import each other (`.dependency-cruiser.cjs#nothing-imports-sim`). `SceneUnit` (`src/runtime/scene/world-scene.ts#SceneUnit`) is its own shape. The host joins them in one function:
 
diff --git a/docs/qa/handback-checklist.md b/docs/qa/handback-checklist.md
index 2da2582..c3ba3a8 100644
--- a/docs/qa/handback-checklist.md
+++ b/docs/qa/handback-checklist.md
@@ -3,3 +3,3 @@
 Owner: QA & Build Guard. Asked by: Chief Of Staff (CEO GO on handoff), 2026-11-09. Nothing public.
-Applies to every step in `<box folder>/handoff/steps/`. Based on `handoff/00-grok-build-workflow-answer.md`; must be re-checked against BUILD_GUIDE.md, STATES.md and the step template once the Architect finishes them (see §5).
+Applies to every step kit in `handoff/steps/`. Based on Grok Build's workflow answer (not kept in this repo); must be re-checked against BUILD_GUIDE.md, STATES.md and the step template once the Architect finishes them (see §5).
 
@@ -25,3 +25,3 @@ Run from a fresh clone of https://github.com/G-TileEngine/tileengine, checked ou
 | G6 | Scope = step's file list | diff names vs "Files to create or change" | no file outside the list, except lockfile changes caused by declared deps; any extra file must be named and justified in the Decisions note, or REJECT |
-| G7 | Step size cap | `git diff --numstat <base>..HEAD -- . ':!handback/' ':!package-lock.json'` (insertions + deletions; shipped tests copied in count; generated files, test fixtures and the hash-pinned verbatim `core-types.ts` excluded) | 150–400 changed lines is normal and every file is within its step cap (proto + 4, or the step's stated re-base). 400–500 = accept only with a written reason in Decisions; > 500 = REJECT (split the step). Over a file cap = must-fix (never trim a test to fit); under 150 = flag. *(BUILD_GUIDE §7 guide-3 eb3ccab0, CN-016)* |
+| G7 | Step size cap | `sh scripts/step-size.sh <base>`, or `git diff --numstat <base>..HEAD -- . ':!handback/' ':!package-lock.json'` (changed lines per step = insertions + deletions; a binary file such as a PNG counts 0; shipped tests copied in count; generated files, test fixtures and the hash-pinned verbatim `core-types.ts` excluded) | 150–400 changed lines is normal and every file is within its cap (proto + 4, listed in the step's Files section, or the step's stated re-base). 400–500 = accept only with a written reason in Decisions; > 500 = REJECT (split the step). Over a file cap = must-fix (never trim a test to fit); under 150 = flag. *(BUILD_GUIDE §7 guide-3 eb3ccab0, CN-016)* |
 | G8 | Build law | §3 | all pass |
@@ -80,3 +80,3 @@ When BUILD_GUIDE.md, STATES.md, steps/ and the templates land:
 1. BUILD_GUIDE.md has everything Grok Build asked for. That means the goal and priority order, folder layout and naming, the state-table rule with the **exact** xGo signature, the never-do list, the test commands and what "green" means, and pointers to the design docs. It must also include the build law (one clock, UNIT/TILE, no chess trees, own entry and pack, no scope creep). Grok Build forgets anything that isn't in the root guide.
-2. Every step file has all six sections (Goal / Files / Interfaces quoted exactly / Tests / Do not touch / Acceptance). Each one is 150–400 lines of work, its tests are named and runnable, and its acceptance lines are testable (no "works well").
+2. Every step file has all six sections (Goal / Files / Interfaces quoted exactly / Tests / Do not touch / Acceptance). Each one is 150–400 changed lines (numstat; 400–500 needs a written reason in Decisions, over 500 is rejected), with each file's cap (proto + 4) listed in its Files section; its tests are named and runnable, and its acceptance lines are testable (no "works well").
 3. Quoted interfaces agree across STATES.md, the guide, the steps and ARCHITECTURE-v0.md, with no two versions of the same signature.
diff --git a/handoff/HAND-BACK.md b/handoff/HAND-BACK.md
index 9337148..34161ca 100644
--- a/handoff/HAND-BACK.md
+++ b/handoff/HAND-BACK.md
@@ -60,3 +60,3 @@ npm test: <pass>/<fail>/<skipped>/<todo>    typecheck: exit <n>    lint: exit <n
 - **No silent defaults:** every value the step didn't give (a constant, a size, an ordering, a tie-break) is named with its value and reason.
-- **Bounds and size (BUILD_GUIDE law 13, §7):** state each runtime cache or memo's bound (nothing retained grows with frames or edits); a step over 400 changed lines gives its reason here (over 500 is rejected).
+- **Bounds and size (BUILD_GUIDE law 13, §7):** state each runtime cache or memo's bound (nothing retained grows with frames or edits); changed lines per step are counted by numstat (`sh scripts/step-size.sh`; a PNG counts 0): 150–400 is normal, 400–500 needs its reason here, over 500 is rejected; each file stays within its cap (proto + 4) in the step's Files section.
 - A decision may not override BUILD_GUIDE, a quoted interface or Do-not-touch. If one of those is wrong, stop and say so; the Architect issues a Change Notice.
diff --git a/scripts/doc-cites.ts b/scripts/doc-cites.ts
new file mode 100644
index 0000000..18ff1e4
--- /dev/null
+++ b/scripts/doc-cites.ts
@@ -0,0 +1,30 @@
+/** Doc cites (BUILD_GUIDE §8): in the living docs, every backticked repo path exists, every `path#symbol` names text that is in that file, and no cite is a line number (lines drift; cite path#symbol). */
+import { existsSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+export const DOCS = ["BUILD_GUIDE.md", "docs/host-guide.md", "docs/qa/handback-checklist.md"] as const;
+const REPO = /^(?:(?:src|tests|tools|scripts|docs|handoff|data|fixtures|behaviour-library)\/|(?:BUILD_GUIDE\.md|package\.json|tsconfig\.json|eslint\.config\.mjs|\.dependency-cruiser\.cjs)(?=$|[#:]))/;
+const SHAPE = /[<>*]|\.\.\./;
+const LINE_CITE = /^[^\s`]+\.\w+:\d/;
+const LINE_WORD = /\bL\d+\b/;
+const pathOf = (cite: string): string => String(cite.split("#")[0]);
+/** The symbol must stand as a whole word in the file (`#after` does not match `afterAll`). */
+export const hasSymbol = (text: string, symbol: string): boolean => new RegExp(`(?<![\\w$-])${symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w$-])`).test(text);
+/** Repo paths a doc names before they exist, each with its reason. */
+export const NOT_YET: Readonly<Record<string, string>> = {
+  "src/net/": "law 8: the network home, not built yet",
+  "src/platform/": "law 8: the storage home, not built yet",
+  "src/core/path": "MODES-v2 hook: a future path module that must not be precluded",
+  "tests/runtime/host/x.test.ts": "§8: an example of a shipped test's repo path",
+  "handoff/steps/tests/step-33-x/tests/runtime/host/x.test.ts": "§8: an example of a shipped test's kit path",
+};
+export function citeProblems(doc: string, text: string, root: string): string[] {
+  const lines = text.split("\n").flatMap((line, i) => (LINE_WORD.test(line) ? [`${doc}:${i + 1}: a line-number cite (L…); cite path#symbol`] : []));
+  const ticks = [...text.matchAll(/`([^`\n]+)`/g)].map((m) => String(m[1]));
+  const cites = ticks.filter((t) => REPO.test(t) && !SHAPE.test(t));
+  const numbered = cites.filter((t) => LINE_CITE.test(t)).map((t) => `${doc}: \`${t}\` cites a line number; cite path#symbol`);
+  const paths = cites.filter((t) => !LINE_CITE.test(t) && !(pathOf(t) in NOT_YET));
+  const missing = paths.filter((t) => !existsSync(join(root, pathOf(t)))).map((t) => `${doc}: \`${t}\` is not in the repo`);
+  const symbols = paths.filter((t) => t.includes("#") && existsSync(join(root, pathOf(t))));
+  const unfound = symbols.filter((t) => !statSync(join(root, pathOf(t))).isFile() || !hasSymbol(readFileSync(join(root, pathOf(t)), "utf8"), t.slice(t.indexOf("#") + 1))).map((t) => `${doc}: \`${t}\` names a symbol that is not in that file`);
+  return [...lines, ...numbered, ...missing, ...unfound];
+}
diff --git a/scripts/step-size.sh b/scripts/step-size.sh
new file mode 100644
index 0000000..0b2f90a
--- /dev/null
+++ b/scripts/step-size.sh
@@ -0,0 +1,24 @@
+#!/bin/sh
+# Step size (BUILD_GUIDE §7): changed lines (insertions + deletions, numstat) against the merge-base with origin/main, else main, or a base you give.
+# handback/ and package-lock.json are not counted; a binary file (a PNG) counts 0; untracked files count every line (binary 0).
+# Usage: sh scripts/step-size.sh [base]   Exit 0 up to 500 lines, 1 over 500, 2 with no base.
+base=${1:-$(git merge-base origin/main HEAD 2>/dev/null || git merge-base main HEAD 2>/dev/null)}
+[ -n "$base" ] || { echo "step-size: no origin/main or main to measure from; give a base" >&2; exit 2; }
+git rev-parse -q --verify "$base^{commit}" >/dev/null || { echo "step-size: $base is not a commit" >&2; exit 2; }
+tracked=$(git diff --numstat "$base" -- . ':!handback/**' ':!package-lock.json' | awk '$1 != "-" { a += $1; d += $2 } END { print a + 0, d + 0 }')
+new=0
+for f in $(git ls-files --others --exclude-standard -- . ':!handback/**' ':!package-lock.json'); do
+  if grep -Iq . "$f"; then
+    new=$((new + $(wc -l < "$f")))
+  fi
+done
+a=$(( ${tracked% *} + new ))
+d=${tracked#* }
+n=$((a + d))
+if [ "$n" -gt 500 ]; then verdict="over 500: rejected (split the step)"
+elif [ "$n" -gt 400 ]; then verdict="400-500: needs a written reason in Decisions"
+elif [ "$n" -ge 150 ]; then verdict="150-400: normal"
+else verdict="under 150: below the normal band"
+fi
+echo "step-size: $n changed lines (+$a -$d) against $(echo "$base" | cut -c1-8): $verdict"
+[ "$n" -le 500 ]
diff --git a/tests/FLOOR b/tests/FLOOR
index 2d14433..7ae5be6 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1326
+1329
```

### The shipped tests
- `tests/docs-cites.test.ts` (new, 25 lines, sha256 `23340d975a6c895479c1617c6863d4681af923111749c97cf87a60f8bb98a2c3`)
- `tests/step-size.test.ts` (new, 43 lines, sha256 `cafc25593612a7a9d7103bdecc94ed92b007c26890ca5d7ec76d6afe0b84acef`)

## Smoke lines
No smoke: no file under `src/`, `tools/` or `data/` changes, so no page changes.

## Tests that prove it is done
The two shipped test files (3 new tests: docs-cites 2, step-size 1) plus every existing test; green at **1326 + 3 = 1329**.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-g2-docs/plants-g2.py` from the repo root on your clean tree: 21 single text edits (C cites and docs, S step-size), each must fail the shipped tests; it prints `21/21 caught`. The earlier sets still catch everything: F3c-T 18, F3b 32, F4a 26, F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13.
Demos (run them once and paste the result lines in § Demos): `citeProblems` on the base's three docs (the drift this step removes) and on yours (0); `sh scripts/step-size.sh <base>` on your tree; the same with a temp untracked 600-line file (exit 1, rejected); in an empty `git init` folder (exit 2); and on main commit `347fa67` (F3a pictures, two PNGs) against its parent, in a temp worktree (391 lines, the PNGs 0). Restore the tree after each.

## Plant anchors (quoted exactly; ⏎ is a newline)
- `scripts/doc-cites.ts`: C1 ``const LINE_WORD = /\bL\d+\b/;`` · C2 ``const LINE_CITE = /^[^\s`]+\.\w+:\d/;`` · C3 ``.filter((t) => !existsSync(join(root, pathOf(t))))`` · C4 ``  || !hasSymbol(readFileSync(join(root, pathOf(t)), "utf8"), t.slice(t.indexOf("#") + 1)) `` · C5 ``(?![\\w$-])`` · C6 ``const SHAPE = /[<>*]|\.\.\./;`` · C7 ``^(?:(?:src|tests|`` · C8 ``, "docs/qa/handback-checklist.md"] as const;`` · C9 ``   "src/core/path": "MODES-v2 hook: a future path module that must not be precluded",⏎ ``
- `BUILD_GUIDE.md`: C10 `` `src/runtime/render/dirty.ts#needsDraw` ``
- `docs/host-guide.md`: C11 `` `src/runtime/render/chunk-plan.ts#isStatic` `` · C12 `` `src/sim/actions.ts#actionRefused` ``
- `scripts/step-size.sh`: S1 ``ls-files --others --exclude-standard -- . ':!handback/**'`` · S2 ``if grep -Iq . "$f"; then`` · S3 ``new=$((new + $(wc -l < "$f")))`` · S4 ``if [ "$n" -gt 500 ]; then`` · S5 ``elif [ "$n" -gt 400 ]; then`` · S6 ``elif [ "$n" -ge 150 ]; then`` · S7 ``give a base" >&2; exit 2; }`` · S8 ``[ "$n" -le 500 ]`` · S9 ``a += $1; d += $2``

## Decisions note: what to name (Law 12)
The HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged. One line each: value · where (path#symbol) · source (guide ruling or builder). At least these, all kept from this guide:
- doc-cites: `DOCS` (three docs); the `REPO` roots and root files; `SHAPE` (`<`, `>`, `*`, `...` skip); `LINE_CITE` and `LINE_WORD`; `hasSymbol`'s whole-word edges (word characters, `$`, `-`); the five `NOT_YET` entries and reasons; the four problem texts.
- step-size: base order (argument, `origin/main`, `main`, else exit 2); the excluded paths (`handback/**`, `package-lock.json`); binary = 0 (git's `-` and `grep -I`); untracked text counted in full; the four bands and verdict texts; exit 1 only over 500; awk's `+ 0` for an empty diff.
- The edited doc passages: law 19, §8 **The kit.**, the host guide's cites and header, the checklist's L4, G7 and §5 item 2, HAND-BACK's Bounds and size.

## Acceptance
- `npm ci && npm run green` exits 0 at **1329** or more, 0 failing, with `check:floor OK (pass 1329, floor 1329)` and `check:diff findings: 0`; `tests/FLOOR` is 1329; both shipped tests are byte-identical to the kit's.
- Every counted file's blob equals the Files table; nothing outside it changed (besides `handback/`).
- `tsc -p tools/tsconfig.json`: only `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053), as on the base; `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean; `check:law` OK.
- `plants-g2.py`: 21/21; F3c-T 18/18, F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12 and F0c 13/13 still caught; tree clean after each.
- The demos above, with the results quoted.
- Rule 8 scan: `python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py <your base>` prints `rule-8 findings: 0`.
- Size: every file at or under its cap; total at or under 182; `sh scripts/step-size.sh <your base>` prints `172 changed lines` and `150-400: normal` (over a cap or the limit, stop and report, never wrap, split or join lines to fit).
- Hand-back paths: `python3 handoff/steps/tests/step-g2-docs/handback-paths.py handback/step-g2-docs` prints `handback paths: 0 hits`.
- `src/**`, `tools/**` (`tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `data/**`, `fixtures/**`, `docs/maker/**`, `handoff/steps/**`, `package.json`, `package-lock.json` and every kit folder unchanged.

## Must NOT
No edits outside the Files list. Nothing in `src/**`, `tools/**`, `data/**`, `fixtures/**`, `package.json` or `package-lock.json`; no game rule anywhere. Never edit a frozen kit (`handoff/steps/**`, `docs/maker/steps/**`) or invent a file to satisfy a cite. Do not touch BUILD_GUIDE law 12, §6 or §7 (G1's lines). No dependency, no new npm script, no Python in green. Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- **G1** (gate hardening), a separate kit; G1 and G2 merge in either order.
- **G3** (shared `isObj`/`esc`/`clamp`/`sha256`/toast helpers and their lint rule), designed after G1 merges.
- Cites in other docs (STATES.md, the roadmap, `docs/rebuild/**`), in frozen kits and in `docs/rebuild/baseline.md` (which still names `DEBUG_GLOBALS`); the §8 hand-back sentence ("raw `npm test` output") against the CEO's summary-only rule; the checklist's §6 bundle delivery (CN-003): each needs its own ruling.

## Open points for QA (EA)
QA owns `docs/qa/handback-checklist.md`; this step changes its L4 source line, the G7 row and §5 item 2 by the CEO-approved fix, so please check that wording. `hasSymbol` is a whole-word text match, not a parser: a symbol that appears only in a comment passes. The `L<number>` check reads the three docs' whole text, so a future "L5" that is not a line cite (a level name) would need rewording. step-size counts untracked text in full, as `git add -N` would.

## Changes versus the reviewed r1 (QA OK TO SEND, on `76738471`)
**r1-rebase (base `d71290de`, kept as `*-d71290de` copies):**
- Only the base moved: `76738471` → `d71290de` (F3c-T2 merged, plus docs and handback records). The eight counted files were byte-identical to the reviewed r1 trial (same blobs), and the kit folder (two shipped tests, `plants-g2.py`, `handback-paths.py`, `SHA256SUMS`) is unchanged.
- Header base sha and tree, "Green on the base" 1311 → 1314, green target 1314 → 1317, the rebase-rule paragraph (F3c-T2 done), and the EA trial record. No ruling, edit, test or plant changed.

**r1-rebase2 (base `867c445b`, this kit):**
- The base moved `d71290de` → `867c445b`: G1 merged (`83461f6a`), plus two QA docs.
- One counted change forced by the new base, per the rebase rule: `tests/FLOOR` 1326 → 1329 (+1 −1). Counted total 170 → 172.
- Of the other eight counted files, seven are byte-identical to r1-rebase. `BUILD_GUIDE.md`'s result blob differs only because its base now holds G1's law 12, §6 and §7 lines; G2's own two edits (law 19, the §8 kit bullet) are unchanged, line for line. The kit folder is unchanged.
- Header base sha and tree, "Green on the base" 1314 → 1326, green target 1317 → 1329, the base paragraph (G1 merged; floor 1329), Acceptance adds `check:floor OK` and `check:diff findings: 0`, and the EA trial record. No ruling, doc edit, test or plant changed.

## EA trial record
EA trialled this guide locally with `git am` on `867c445b` (not on GitHub): trial commit `37c45ff7dbd99a6f0fae50791c0a6ad13b51f78a`, tree `108b4b126901cfd3bb36a283b2c53968790a8ec8`; 172 counted lines of 182 (within the 150–400 normal band). Green 1329/1329; plants G2 21/21, F3c-T 18/18, F3b 32/32, F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; tsc as Acceptance; Rule 8 scan 0. G1's trial patch and this one apply in both orders to the same tree, and G1's `check:diff` finds 0 on the pair. Demos: `citeProblems` finds 19 problems in the base's three docs (16 file:line cites, 1 L-number line, 2 missing targets) and 0 in the trial's; `step-size` prints 170 changed lines (+146 -24), `150-400: normal`, exit 0 on the trial, 770 and `over 500: rejected`, exit 1 with a temp 600-line file, exit 2 with no main, and 391 lines (`150-400: normal`) on main commit 347fa67 against its parent, its two PNGs counting 0.

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines and the exit codes of typecheck, lint, deps, check:state and check:law, plus the message of every failing test if any), Plants (each set's count line), Demos (each demo's result line), tsc (the three error lines), Rule 8 scan, Size (the step-size line and numstat against the caps), Blobs (each counted file's blob against the Files table), Decisions (Law 12, every default as listed above), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec, via Chief Of Staff):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-g2-docs/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-g2-docs/handback-paths.py handback/step-g2-docs` prints `handback paths: 0 hits`.
