# step-f4a-tools: the stage tool bar: Paint, Objects, Rules and More as four equal bottom tools, none open on landing; the top bar keeps ☰, the stage switcher and ▶ Test only (plan F4, first part, F4a; Objects holds doors, stairs and gates; objects[] waits for F4b)

The rebuild record for the F4a tools step (`step-f4a-tools`). This is plan row F4, first part (L84: the stage tool bar). The stage editor gets four equal bottom tools — **Paint, Objects, Rules, More** — with none open when the screen opens; the top bar keeps ☰, the stage switcher and ▶ Test only. Objects holds doors, stairs and gates only; object art and `objects[]` placement wait for F4b, after F3b ships the pack objects. Nothing new is written to a project. No Units tool, no new list section. This step is **not F3b**, **not F3c**, **not F4b**, **not F5** and **not F6**. F3b still waits on the CEO's ART2 look pass; F3c still follows F3b directly. The order that let F4a run ahead of F3b and F3c, while that look pass is open, is the CEO's typed "Okay" at 03:41 London on 5 Dec, via Chief Of Staff (plan L88 and L93 after the kit-push order patch; roadmap L122). The human body style is **not locked**, and nothing in `tools/art-bake/**` is touched (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`). Nothing in `src/**` or `tools/play-stage/**`. Counted **331** lines (the trial was 331; F4a's limit is the caps' sum, 343; 400 is the hard gate).

This step adds one file, `tools/maker/tool-bar.ts` (61 lines, the bar, the Paint / Objects / More sheets, and the four tool ids), one shipped test `tests/tools/f4a-tools.test.ts` (146 lines, 5 tests, verbatim from the kit), and changes the maker (`app.css`, `home.ts`, `icons.ts`, `stage.ts`) and the eleven listed smoke lines in five smokes (`s4a`, `s4b`, `s6a`, `s6c`, `s9b`) in the guide's Files table. `home.ts` gains four lines so `run` walks a tool's `then` list and returns. Paint chips come from the wired terrain list with a `t-tone` swatch; Objects chips are Stairs, Door and Gate, with no swatch; Rules hands on to today's rules sheet; More's rows close More and hand on to today's Background art, View, Start new, Resize and Rename sheets. No existing test is edited. The demo template's Test at 390×844 @3x is pixel-equal to the base; the map is DIFFERENT, as expected (the new bar). Plumbing of the bar only: nothing in `src/**`, `data/**`, `fixtures/demo.tileproj/**`, `tools/art-bake/**`, `tools/export/**`, `tools/play-stage/**`, `docs/**` on the branch, or the root `package.json` / `package-lock.json`. No `objects[]` placement, no Units tool, no project-format change.

Guide: `docs/maker/steps/step-f4a-tools.md` r1 (sha256 `4a5926f4db15034fbf31a2b18c1f838914f2449eb99fcbea59cfab541a5812a2`, 438 lines, blob `960de5cf386e9155dec0633d2c07fe6f13bac8ef`), on the kit-push `66ea746b` and unchanged on the branch, at the merge and on main `4bc76b73`. It is byte-identical to the locked kit's guide.

Kit: `handoff/steps/tests/step-f4a-tools/` (4 files plus `SHA256SUMS`; `SHA256SUMS` sha256 `bbabb7fc93e8bab7aef0cddeb9e87c4dd3c7b2443e14761064f79cdb9c7a8bc0`, 4 lines, blob `813c78746bc7ae55e7c3740beaf08e3d4e79809b`, 4/4; the shipped test, `plants-f4a.py`, `tap-path.mjs` and `handback-paths.py`). The kit directory on the merge is byte-identical to the locked kit, and was not edited. `plants-f4a.py` sha256 `7d3aa9d4294039928582bc776873f7159ee17cf5e03970e3f9e86cf70a774b89`, 46 lines, blob `12bae02318db485540d490c661c81a939093b095`, 26 plants.

The CEO's typed "Okay" (4 Dec, via Chief Of Staff) still applies: a builder hand-back saves only the test summary (the pass/fail count lines plus any failure messages), not the full test-output log. The locked guide writes this as "**CEO rule (typed OK, 4 Dec):**" at L437 (QA's kit review said "near L425") and lacks "via Chief Of Staff". QA instructed this record to use the full cite, and not to edit the locked kit.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `66ea746b30554c0ee82f4c18f2739c026f7bfcd8` (5 Dec 04:26:26, tree `23f0de2919d8e7b7d8bf37b4d2a7df31023b5157`), the kit-push `F4a tools kit r1: guide, test kit, plan L88/L93 order carry and QA kit review (docs/handoff only)`: the r1 guide, the kit, the plan L88/L93 order patch (CEO typed "Okay" 5 Dec 03:41 London, via Chief Of Staff) and QA's kit review, docs and handoff only (8 paths, +884 −2), on `e5fab64b7964562cf5065ac139787deaa8ee4d75` (5 Dec 03:44:05, tree `a1546e9990b37844e24df211dcaeffa241cbb086`; `docs(roadmap): F3c slot, CEO 5 Dec 03:41: F4a may run before F3b/F3c while ART2 look pass is open`). That commit sits on `9dceaad1863e4c58dc7822231875085dbc3f095d` (03:31:03, the UX r9b plan: Objects holds doors, stairs and gates; `objects[]` waits for F4b), itself on `372e3dc242c23cb98a7976dd466202e611d56e93` (03:14:29, the F3a pictures rebuild record and README row 57). QA's kit review is on the kit-push (see Kit reviews). Product (`src/`, `tests/`, `tools/`, `package.json`, `package-lock.json`) is identical on `e5fab64b` and `66ea746b`; `src/` is tree `d916a1d61834b154e16ea9f7a0d161702be33462` (equal on `e5fab64b`, `66ea746b`, the code head, the tip, the merge and main `4bc76b73`). The guide names `e5fab64b` as its base and says to branch from the kit-push, which is code-equal to it |
| Trial | EA trialled the step on `e5fab64b`. Trial commit `c21f1f73c33abfec122a26864f8834c73cadbc81` (never pushed; it does not resolve on origin), tree `73a6d6d6310e32926d239e137c1fdfe0ae0626ee`, recoverable by `git am` of `f4a-tools-trial.patch` (sha256 `836fe248e82743e317d9b2256fc4481245e7a8750e49699ba5fdaf41cd1906ce`) on `e5fab64b`. That `git am` gives tree `73a6d6d6`, not necessarily commit `c21f1f73`, because the committer date differs; the tree is what matches (the guide, QA's kit review and Chief Of Staff's verify agree). The numstat file `numstat-f4a-tools.tsv` has sha256 `7d8823b7070e51d1fc2dd878dec8a5f8ab1ff0638b1ce95fe615bd4d01992d18`. Counted 331 (+309 −22) of 343, green 1298, plants F4a 26/26 and every earlier live set required by the guide (F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13), 25/25 smokes, tap-path SMOKE PASS, Rule 8 0 findings (the EA's and QA's kit-review runs). Product at `66ea746b` equals `e5fab64b`, so the trial files apply on ChatA's base unchanged |
| Paste | The EA paste for the lock (sha256 `06d7ed3f43488161b93106e00f6d53f3879ec8811b9736d5ba3df56971d124be`, 13 lines, citing guide `4a5926f4…`; its first line is the token placeholder only; not pushed) |
| Guide | `docs/maker/steps/step-f4a-tools.md` r1, sha256 `4a5926f4db15034fbf31a2b18c1f838914f2449eb99fcbea59cfab541a5812a2`, 438 lines, blob `960de5cf386e9155dec0633d2c07fe6f13bac8ef`, byte-identical to the locked kit's guide. Unchanged from the kit-push to the merge and on main `4bc76b73` |
| Kit | `handoff/steps/tests/step-f4a-tools/`, 4 files plus `SHA256SUMS`, `SHA256SUMS` sha256 `bbabb7fc93e8bab7aef0cddeb9e87c4dd3c7b2443e14761064f79cdb9c7a8bc0`, 4/4, on the kit-push (byte-identical to the lock; not re-pushed; unchanged at the merge). `plants-f4a.py` sha256 `7d3aa9d4294039928582bc776873f7159ee17cf5e03970e3f9e86cf70a774b89`, 46 lines, blob `12bae02318db485540d490c661c81a939093b095`, 26 plants |
| Kit reviews | QA's kit review `docs/qa/step-f4a-tools-kit-r1-review.md` (sha256 `7c73f86c6326d4f9a9b5be845681c9c9a3e9700fd0ed79795933c59149e62899`, 24 lines, blob `0cd8ec591b07d86d07cd8728d297fc1dfa207955`), **OK TO SEND**, no must-fixes. It is on the kit-push, in PR #138 and on main `4bc76b73`, unchanged. Four notes, not blocking (see QA non-blockers) |
| Branch r1 | `step/step-f4a-tools-r1-chatA` from `66ea746b`. Code head `6c743cbf278c5ccfb889f94cdc0adb658d06cc10` (5 Dec 04:43:01, tree `6964ecbfa5e8b15456b1506bf2728b35a57fc5a0`, subject `feat(maker): step F4a tools`), tip `a117380a89c84d6873b40ad990284a734c8a71b5` (04:52:21, tree `c9971f8c7d85bfd43c3336455fbd728f987dfcff`, subject `docs(handback): step F4a tools r1`, hand-back only: `HANDBACK.md`, `changed-files.txt`, `stat.txt` and 28 PNG shots under `handback/step-f4a-tools/r1/`, as the guide's Hand-back section requires). Two commits only, G-TileEngine noreply on both. Counted **331** lines (trial 331, limit 343; 400 is the hard gate). Built in a new ChatA (the previous builder chat had problems; the branch keeps the `-chatA` suffix). The branch has two commits on the kit-push, a fast-forward of that base, and no force-push signs. Chief Of Staff's read-only verify found it the only `*f4a*` branch on origin, and no PR existed for it before Chief Of Staff opened PR **#138**. **No drift from the trial:** all 11 Files-list blobs are byte-identical to the trial tree `73a6d6d6`. The only tree difference between the code head and a trial-patched `e5fab64b` is the 8 docs/handoff kit-push paths that `66ea746b` added on top of `e5fab64b`, so the code is code-equal to the trial. Everything under `src/`, and every Files-list path under `tests/`, `tools/` and `handoff/steps/tests/s*`, matches the trial |
| QA r1 review | `docs/qa/step-f4a-tools-r1-review.md` (sha256 `c310032bbd823033bf4992f33d7b18ec247c8f3b671f8af2a5437bd8200afdff`, 14 lines, blob `1d60b784b9479c87ff9302a80598ccac19eaacf3`). Verdict **OK TO MERGE**, no must-fixes, no rework round, onto `66ea746b` with expected merge tree `c9971f8c7d85bfd43c3336455fbd728f987dfcff` (fast-forward). Postmerge floor **1298**. Read from the file: PR #138, branch tip `a117380a` (tree `c9971f8c`), code head `6c743cbf` (tree `6964ecbf`); the tip adds only `handback/step-f4a-tools/r1/`; the 11 Files-list blobs equal the kit trial QA already ran at kit r1; `handback-paths.py` prints 0 hits; Green 1298/0, Decisions present with file:line cites. Three notes, none blocking (see QA non-blockers). The review names the expected merge tree `c9971f8c` while main stays `66ea746b`, floor 1298, no pin |
| Merge first parent | `66ea746b30554c0ee82f4c18f2739c026f7bfcd8` (5 Dec 04:26:26, tree `23f0de2919d8e7b7d8bf37b4d2a7df31023b5157`). This is ChatA's base; main had not moved |
| Merge | PR #138 (opened by Chief Of Staff 5 Dec 05:57:40 from the branch, title `Step F4a tools r1 (chatA)`; marked merged by GitHub at 06:02:51), merge commit `026e3918d60e9084fee5e40bc0ead98b2e734bfa`, 5 Dec 06:00:39. Tree `c9971f8c7d85bfd43c3336455fbd728f987dfcff` (the tree QA expected; equal to the tip tree). First parent `66ea746b`, second parent `a117380a89c84d6873b40ad990284a734c8a71b5` (two parents: `--no-ff`). Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #138: Step F4a tools r1 (chatA) (#138)`. Merge vs tip: empty diff. Against the first parent: 42 files changed, 531 insertions and 22 deletions (the 11 Files-list paths at 309 / 22, plus the 3 hand-back text files at 222 lines and 28 binary shots). Chief Of Staff reported `verify-merge.sh`: RESULT PASS, 1298 pass / 0 fail |
| Post-merge docs | `4bc76b7349a1039d34e06274724f02c57fcc6226` (5 Dec 06:05:54, tree `b582ac53e0fb6de66b00d40f514010d4b5cb944b`, parent `026e3918`): `QA review: step F4a tools r1 (PR #138 merged as 026e3918)`, adding only `docs/qa/step-f4a-tools-r1-review.md` (sha256 `c310032b…`, 14 lines, unedited). Product is unchanged. This record and README row 58 come next, docs only |
| Tests | 1293 + N=5 (the shipped test `tests/tools/f4a-tools.test.ts`, 5 tests, sha256 `3e05688a93de9918c0af68e0315a7cb8becb4e08674815f17908d71b3307f8e9`, 146 lines, verbatim from the kit) = **1298 pass / 0 fail** (`npm run green` exit 0: the builder's hand-back, Chief Of Staff's read-only verify on the code head, QA's kit-r1 green on the trial tree, and `verify-merge.sh` on the merge; each reports the same count). The floor after this merge is **1298**. No existing test was edited or retired |

## (b) Files

From `git diff --name-status 66ea746b..026e3918` on the Files-list paths (plus the hand-back files). Line counts are `git diff --numstat` against first parent `66ea746b`, excluding the 28 hand-back PNGs (count 0) and the 3 hand-back text files (docs only, not counted). Caps are the guide's Files table. The trial was 331; the landed tree is 331. The limit is 343 (400 is the hard gate). `src/` is unchanged. `tools/art-bake/**` (`body.ts` blob `4977e22c…`), `tools/export/**`, `tools/play-stage/**`, `data/**`, `fixtures/demo.tileproj/**`, `docs/**` (other than the kit-push docs, which were already on the first parent), the root `package.json` and `package-lock.json` are unchanged. No existing test is edited. Only the eleven listed smoke lines changed.

| File | | + / − | Cap | |
|---|---|---|---|---|
| `handoff/steps/tests/s4a-stage-paint/smoke.mjs` | M | 2 / 2 | 4 (exact) | yes. **4**, on cap (the two Fresh taps retarget through `s:tool:more` then `s:more:fresh`) |
| `handoff/steps/tests/s4b-stage-place/smoke.mjs` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap (Fresh retargets the same way) |
| `handoff/steps/tests/s6a-win-rules/smoke.mjs` | M | 4 / 4 | 8 (exact) | yes. **8**, on cap (`r:open` becomes `s:tool:rules`; the Back-to-maker wait looks for `s:tool:rules`) |
| `handoff/steps/tests/s6c-checkpoint/smoke.mjs` | M | 1 / 1 | 2 (exact) | yes. **2**, on cap (`r:open` becomes `s:tool:rules`) |
| `handoff/steps/tests/s9b-art-upload/smoke.mjs` | M | 3 / 3 | 6 (exact) | yes. **6**, on cap (Background art retargets through `s:tool:more` then `s:more:art`) |
| `tests/tools/f4a-tools.test.ts` | A | 146 / 0 | 147 | yes. **146**, under cap (sha256 `3e05688a93de9918c0af68e0315a7cb8becb4e08674815f17908d71b3307f8e9`, verbatim from the kit; 5 tests) |
| `tools/maker/app.css` | M | 9 / 0 | 11 | yes. **9**, under cap (the bar, the tool, the tool sheet, chips, the danger row, and the two toast positions) |
| `tools/maker/home.ts` | M | 4 / 0 | 5 | yes. **4**, under cap (Ruling 8: `run` walks `out.then` in order and returns; the TS7053 pair stays at L194) |
| `tools/maker/icons.ts` | M | 2 / 0 | 2 (exact) | yes. **2**, on cap (the `paint` and `objects` line-icon paths, no fill) |
| `tools/maker/stage.ts` | M | 76 / 11 | 93 | yes. **87**, under cap |
| `tools/maker/tool-bar.ts` | A | 61 / 0 | 63 | yes. **61**, under cap (byte-identical to the trial; the whole file equals the guide's Interfaces fence; sha256 `17d5684acac6ee7d5a203962507fe0a4a736f5d83c5e492232d07f7430e21262`) |
| **Total counted** | 11 Files-list paths (plus the hand-back files) | 309 / 22 | 343 (the caps' sum; 331 is the trial and the landed total; 400 is the hard gate) | **331** |

The hand-back's own stat is 11 files, 309 insertions and 22 deletions, which is the counted 331.

The hand-back files at the tip (the only difference between the code head and the tip; docs and shots only, no code, not counted): `handback/step-f4a-tools/r1/HANDBACK.md` (196 lines, blob `da2f1b92a0574700349c618d0ac446418712089f`, sha256 `de42f1eda931ad4f1fae8805da919ce9e8c4a33f7d455edcdb03465a59b98cbb`; the Changed files, Green, Plants, Smoke, Shots, tsc, Rule 8 scan, Size, Decisions (Law 12) and Helpers & self-review sections), `changed-files.txt` (11 lines, blob `c210c41089e4ca74a6d92112d705f99ce3c0c27c`; the 11 Files-list paths), `stat.txt` (15 lines, blob `7173d35804ece06b3aab56c9c59f9e6759c9e248`; `git diff --stat`: 11 files, 309 / 22) and 28 PNG shots under `handback/step-f4a-tools/r1/shots/` (14 at 390×844 and 14 at 360×800, the card's list: the bar with none open; each tool open; Paint with a chip picked after one tile tap; Objects with a type picked, then Goes-to; each More row's sheet; the Undo chip after closing a tool). They add 222 text lines and 28 binary shots to the merge and are the hand-back the guide requires. Green holds the test summary only (the pass/fail count lines, printed with both the `ℹ` and `#` prefixes, plus the typecheck / lint / deps / state / law exit lines), not a full test-output log (CEO typed "Okay", 4 Dec, via Chief Of Staff). `handback-paths.py` on `handback/step-f4a-tools` prints `handback paths: 0 hits`.

## (c) Key code and git commands

Product at `026e3918` versus first parent `66ea746b` (ChatA's base):

```
git diff --stat 66ea746b 026e3918 -- . ':!handback/**' ':!docs/**'
git diff --numstat 66ea746b 026e3918 -- . ':!handback/**' ':!package-lock.json'
git diff 66ea746b 026e3918 -- tools/maker/tool-bar.ts tests/tools/f4a-tools.test.ts
git diff 66ea746b 026e3918 -- tools/maker/app.css tools/maker/home.ts tools/maker/icons.ts tools/maker/stage.ts
git diff 66ea746b 026e3918 -- handoff/steps/tests/s4a-stage-paint/smoke.mjs handoff/steps/tests/s4b-stage-place/smoke.mjs handoff/steps/tests/s6a-win-rules/smoke.mjs handoff/steps/tests/s6c-checkpoint/smoke.mjs handoff/steps/tests/s9b-art-upload/smoke.mjs
git diff 73a6d6d6310e32926d239e137c1fdfe0ae0626ee 6964ecbfa5e8b15456b1506bf2728b35a57fc5a0 -- src tests tools handoff/steps/tests/s4a-stage-paint handoff/steps/tests/s4b-stage-place handoff/steps/tests/s6a-win-rules handoff/steps/tests/s6c-checkpoint handoff/steps/tests/s9b-art-upload   # trial tree vs code head: the 8 kit-push docs/handoff paths sit only on the code head's ancestry, not in these trees; the 11 Files-list blobs are equal
```

The key code (the exact diffs and the full files are in the Appendix):

- **The bar.** `tools/maker/tool-bar.ts` exports `toolBar` and the Paint, Objects and More sheets. The four tools, in order, are Paint, Objects, Rules and More (ids `paint`, `objects`, `rules`, `more`; Ruling 2). None is open on landing: `blank` sets `tool: null` (and `aim: null`), so a stage switch resets both (Ruling 1). The top wrap no longer holds View, Background, Rules or Start new; it is ☰, the stage switcher and ▶ Test only.
- **Paint.** Chips come from `sheetRows(slice, false)` (every wired terrain type) with `tone()` for the swatch (`floor`, `water`, `wall-block` as `wall`, else `other`). The prompt is "Pick a ground, then tap tiles." Once a type is picked, a `p.sub` reads "Painting <name> · Tap more tiles", and the dock's painting chip is hidden while Paint is open. The first painted tile of a session pushes one Undo step only when `sess.draft === null`. Tapping the open Paint tool, another tool, or Rules commits like Done. A tile tap with nothing picked does nothing.
- **Objects.** Chips are Stairs, Door and Gate, in that order, labels from `LINK_LABEL`, no swatch. With no other stage the chips are disabled and the line is "Add a second stage to link to." A picked type on a tile that can't take a link notes "Can't link here"; `linkable` refuses a typed link (stairs, door or gate), a placed unit, or a closed tile. On a free tile, Goes-to opens, the pick is cleared (`sess.link = sess.aim` then `sess.aim = null`) and Objects stays open. `s:aim:*` is ignored unless Objects is open and another stage exists.
- **Rules and More.** Rules hands on with `then: ["r:open"]`. More lists Background art, View (meta "Grid lines on" or "Grid lines off"), and, when not read-only, Start new (danger), Resize (size meta `<cols>×<rows>` of this stage's map) and Rename. A row closes More and hands on: art `["b:open"]`, view `["s:view"]`, fresh `["s:fresh"]`, resize `["r:menu:map:<mapRef>", "r:resize"]`, rename `["r:menu:stage:<stageId>", "r:rename"]`. An unknown row hands on nothing (`kept`, no `then`). Read-only disables Paint and Objects (`disabled`, and `pickTool` refuses those two) and keeps only Background art and View in More.
- **Hand-on and the map.** `home.ts` L289–292 is the only `home.ts` change: if `out.then` is present, `run` walks it in order and returns. While any tool is open, Add-here is not drawn, and a cell tap goes to `aimTool` instead. The Undo chip is hidden while any sheet or tool is open (Ruling 10).
- **CSS and icons.** The bar is 4 columns, gap 4px, padding `6px 8px` plus the safe area; a tool is min-height 56, radius 14, 2px border, 0.75rem / 700, disabled opacity 0.45; the tool sheet is max-height 46vh, padding 16, gap 10, radius `16px 16px 0 0`; chips gap 8. The toast sits 84px plus the safe area above the bottom while the bar shows, and 16px from the top while a tool sheet is open. `icons.ts` adds the `paint` and `objects` line-icon paths, no fill.
- **The smokes.** Only the eleven listed lines change: Fresh goes through `s:tool:more` then `s:more:fresh`; Rules through `s:tool:rules`; Background art through `s:tool:more` then `s:more:art`.
- **The shipped test.** Five tests, verbatim from the kit: the bar (top ☰ / switcher / Test, four equal tools, none open, read-only, Rules marked); Paint (chips, pick-then-tap, the Painting line, no dock chip and no Undo while open, tapping Paint again commits); Objects (Stairs / Door / Gate, one-stage line, "Can't link here", Goes-to, pick cleared); More (the five rows, read-only, each row closes More and hands on); switching (a tool switch or Rules commits painting; a tool never opens Add-here on top of itself; with no tool, a tile tap opens today's Add-here).

`src/` is unchanged and equals `d916a1d6` on every commit above. All 11 Files-list files at the code head, the tip and the merge are byte-identical to the trial tree `73a6d6d6`. `tools/art-bake/**` and `tools/play-stage/**` are untouched (`body.ts` blob `4977e22c`).

## (d) What went wrong, in order, and the fix

All of these happened before or around the build; none was a builder rework.

1. **One builder round, no code drift.** The 11 Files-list blobs at the code head are byte-identical to the trial tree `73a6d6d6`. QA found no must-fixes on the kit or on the build. The landed tree is 331 counted lines, the trial's count, under the 343 limit, with every file at its trial count and at or under its cap.
2. **The trial commit does not resolve.** The EA's trial commit `c21f1f73…` was local only. `git am` of `f4a-tools-trial.patch` (sha256 `836fe248…`) on `e5fab64b` gives the same tree `73a6d6d6`; the commit sha differs when the committer date differs. The tree is what to compare (the guide, the kit review and Chief Of Staff's verify agree). The trial commit is not on GitHub and is not to be pushed.
3. **Order: F4a ahead of F3b and F3c.** The CEO typed "Okay" at 03:41 London on 5 Dec, via Chief Of Staff: while his ART2 look pass is open, F4a may run next, ahead of F3b and F3c, and F3c still follows F3b directly. The kit-push carries that as the plan L88 / L93 order patch (docs only, not a builder edit, not counted). F3b still waits on the look pass.
4. **Law 12: the two `String(...)` renderings are not named in the HANDBACK Decisions note.** Size meta at `stage.ts` L114 is `` `${String(got.map["cols"])}×${String(got.map["rows"])}` ``, which can render `undefined×undefined` if a map lacks numeric `cols` / `rows` (the grid at L118 falls back to 0 for the same fields; the meta does not). `moreRow` at L206 uses `"error" in got ? "" : String(got.stage["mapRef"])`: `bundle()` already refuses a non-string `mapRef` or a missing map, and on that error path the hand-on is `r:menu:map:` with an empty id. The code matches the guide and the trial, so the values were chosen by the guide, not the builder. HANDBACK Decisions names about 30 other defaults (every bullet of the guide's Decisions list) but not a fallback or refusal for these two. Chief Of Staff's verify flagged this as item 18. QA accepted the drift. Open carry: the next guide that touches `stage.ts` (F4b) names a fallback or a refusal for both.
5. **The locked guide's summary-only cite lacks "via Chief Of Staff".** L437 (QA's kit review said "near L425") writes "**CEO rule (typed OK, 4 Dec):**". The rule itself is the CEO's typed "Okay" on 4 Dec, via Chief Of Staff. QA instructed this record to use the full cite, and not to edit the locked kit.
6. **`tool-bar.ts` duplicates the `esc` helper.** QA accepted the drift at the kit review. Not a must-fix and not a rework.
7. **UX's Ruling 10 toast.** The top toast can read "Changed · Undo" (or "Deleted · Undo") and also show an Undo button, and can cover the header Test button while a tool sheet is open. UX ruled this acceptable for F4a: the double Undo is older than F4a and appears app-wide, and the toast only covers Test while a tool sheet is open, for at most 6 s. A later polish step (not F4a) drops " · Undo" from the toast strings, so they become "Changed" and "Deleted" and the button is the only Undo, and sits the top toast just below the header when a tool sheet is open (the guide's L217 rule becomes header height + 8 px, and style-spec L52 matches), so ☰ and Test stay visible. Gate: the 390 and 360 shots of Objects then Goes-to show one Undo and a visible Test. Cited from UX's note. Not a must-fix and not a rework.
8. **The builder's local smoke run restored a fixture.** After `s6c` left the checkpoint fixture rewritten, the builder restored it from the commit and reran `s6d`, `s8c` and `s9c`; those three then passed. Nothing of that is in the diff. QA accepted it as not blocking.
9. **QA's kit review is on the kit-push.** `docs/qa/step-f4a-tools-kit-r1-review.md` landed with the guide, the kit and the plan order patch (`66ea746b`, 8 paths). Verdict **OK TO SEND**, no must-fixes. Its notes stayed notes (see QA non-blockers).
10. **F1's plants are not run; the carries stay open.** F1's kit plants are stale on the base and were not run; the folder stays as history. F4b, F3b pictures on the chips, F3c, F5, F6 and trimming the cell sheet's Ground, Terrain and Link groups are not in this step (guide, "Not in this step").

## (e) Do it right first time

- `tool-bar.ts` is exactly the guide's Interfaces file (61 lines) and the other Files-list edits are exactly the guide's quoted diffs. Copy the shipped test verbatim from the kit. Change no other test, and only the eleven listed smoke lines.
- Four equal bottom tools Paint, Objects, Rules, More; none open on landing (`tool: null` in `blank`). The top bar is ☰, the stage switcher and ▶ Test only. Objects holds doors, stairs and gates only. No `objects[]` placement, no Units tool, no project-format change, no new list section.
- `home.ts` only walks `out.then` in order and returns (four lines; the TS7053 pair stays at L194). `tsc -p tools/tsconfig.json` shows exactly page.ts L101 (TS18047) and home.ts L194 twice (TS7053). Root tsc: none.
- All new code is Rule 8: one statement per line, braced bodies on their own lines, no chained control headers. Law 12: name every kept default in the Decisions note, including a fallback or a refusal for the size meta at `stage.ts` L114 and the `moreRow` `mapRef` at L206 (the guide source chooses the current `String(...)` behaviour; F4b should list it). Do not edit `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`) or `tools/play-stage/**`.
- Run the plant sweep the guide names: `plants-f4a.py` 26/26, `plants-f3a.py` 24/24, `plants-f2b.py` 25/25, `plants-f2a2b.py` 27/27, `plants-f2a2a.py` 16/16, `plants-f2a1.py` 12/12, `plants-f0c.py` 13/13. Do not run F1's stale set. After each plant, check the tree is restored.
- The hand-back's Green section is the test summary only (CEO typed "Okay", 4 Dec, via Chief Of Staff): the pass/fail count lines plus any failure messages, not a full test-output log, and no test-output log file on the branch. Put no box, temp or absolute local path in the hand-back (`handback-paths.py` must print 0 hits).
- Cite outside documents by sha256 only in any file that is pushed; never by a path on the team's machine. Cite the CEO's typed "Okay" (4 Dec) as "via Chief Of Staff", even though the locked guide's L437 lacks those words.
- Not F3b, not F3c, not F4b, not F5, not F6. F3b still waits on the CEO's ART2 look pass; F3c still follows F3b; F4b is re-sized from this trial and comes after F3b ships the pack objects. The human body style is not locked.

## QA non-blockers carried forward

From QA's kit review (`docs/qa/step-f4a-tools-kit-r1-review.md`, sha256 `7c73f86c…`) and r1 review (`docs/qa/step-f4a-tools-r1-review.md`, sha256 `c310032b…`), notes, not must-fixes:

1. Law 12 (Chief Of Staff verify item 18): HANDBACK Decisions names no fallback or refusal for the size meta (`stage.ts` L114, `String` of map `cols` / `rows` can show `undefined×undefined`) or the `moreRow` `mapRef` `""` on the `bundle()` error path (`stage.ts` L206). The code equals the guide and the trial, so this is a documentation gap. QA accepted the drift. Open carry: the next guide that touches `stage.ts` (F4b) names a fallback or a refusal for both.
2. The locked guide's L437 (QA's kit review said "near L425") "CEO rule (typed OK, 4 Dec)" lacks "via Chief Of Staff". QA instructed this record to use the full cite (CEO typed "Okay", 4 Dec, via Chief Of Staff) and not to edit the locked kit. The landed hand-back follows the summary-only rule.
3. `tool-bar.ts` duplicates the `esc` helper. QA accepted the drift.
4. UX ruled the Ruling 10 toast (double Undo, and Test covered while a tool sheet is open) acceptable for F4a, with a later polish step: toast strings drop " · Undo" and become "Changed" and "Deleted", so the button is the only Undo; with a tool sheet open, the top toast sits just below the header (the guide's L217 rule becomes header height + 8 px, and style-spec L52 matches), so ☰ and Test stay visible. Gate: the 390 and 360 shots of Objects then Goes-to show one Undo and a visible Test. Cited from UX's note. Not blocking, no edit required for F4a.
5. The builder's local run restored the checkpoint fixture after `s6c` and reran `s6d`, `s8c` and `s9c`; nothing of that is in the diff. Not blocking, no edit required.
6. Attribution: Chief Of Staff's verify (read-only, on the code head), green at the code head, plants, look shots, tap-path and smokes stay Chief Of Staff's; the EA's trial green, plants, tap-path and smokes stay the EA's; QA's kit-r1 plants, smokes and tap-path, which QA did not rerun on the tip because the code is byte-equal to the trial, are QA's runs. Chief Of Staff's `verify-merge.sh` PASS at 1298/0 on merge `026e3918` is Chief Of Staff's run.

Earlier carries named in `docs/rebuild/step-f3a-pictures.md` remain open.

## (f) Rebuild check

From a worktree at `026e3918` (or at `4bc76b73`, whose `tests/`, `tools/`, `src/` and `handoff/steps/tests/s*` trees match the merge):

```
npm ci && npm run green          # 1298 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L194 x2
npx tsc --noEmit -p tsconfig.json    # no errors
npx eslint --max-warnings 0 .        # exit 0
python3 handoff/steps/tests/step-f4a-tools/plants-f4a.py              # 26/26
python3 handoff/steps/tests/step-f3a-pictures/plants-f3a.py           # 24/24
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py           # 25/25
python3 handoff/steps/tests/step-f2a2b-land-on-map/plants-f2a2b.py    # 27/27
python3 handoff/steps/tests/step-f2a2a-menu-kit/plants-f2a2a.py       # 16/16
python3 handoff/steps/tests/step-f2a1-carries/plants-f2a1.py          # 12/12
python3 handoff/steps/tests/step-f0c-carries/plants-f0c.py            # 13/13
# 143/143 in all, 0 missed, 0 error; tree clean after each. F1's set is stale on the base and is not run
python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py 66ea746b30554c0ee82f4c18f2739c026f7bfcd8
# rule-8 findings: 0
python3 handoff/steps/tests/step-f4a-tools/handback-paths.py handback/step-f4a-tools
# handback paths: 0 hits
(cd handoff/steps/tests/step-f4a-tools && sha256sum -c SHA256SUMS)   # 4/4
git diff --numstat 66ea746b 026e3918 -- . ':!handback/**' ':!package-lock.json'
# 309 + 22 = 331 counted (tool-bar.ts 61, f4a-tools test 146, stage.ts 87, app.css 9, home.ts 4, icons.ts 2, and the five smokes as in (b))
```

`shots-f3a.mjs` of the demo template at 390×844 @3x: test same (0 of 2962440 px differ), map DIFFERENT (the new bar; expected). `tap-path.mjs` is 22 ok lines (11 rows at 390×844 and at 360×800) and `SMOKE PASS`, exit 0. All 25 smokes pass solo at 390 and 360 with the guide's ok counts (s0 14, s10b 8, s10c 8, s10d 8, s11a 6, s11a2 6, s11b 6, s11c1 6, s3 18, s4a 16, s4b 16, s4c 18, s5a 16, s5b 16, s5c 16, s6a 18, s6b 16, s6c 18, s6d 14, s7 20, s8 16, s8c 8, s9 12, s9b 14, s9c 6).

The green, tsc, Rule 8, plants, look, tap-path and smokes counts above are Chief Of Staff's verify on the code head and QA's kit-r1 runs on the trial tree (the 11 Files-list blobs are equal on the trial, the code head, the tip and the merge). `verify-merge.sh` on the merge is 1298/0. This record did not re-run those commands on the merge.

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match sha256 `3e05688a93de9918c0af68e0315a7cb8becb4e08674815f17908d71b3307f8e9`.

**Closed here:** the stage tool bar under plan row F4, first part (F4a): Paint, Objects, Rules and More as four equal bottom tools, none open on landing; the top bar keeps ☰, the stage switcher and ▶ Test only; Objects holds doors, stairs and gates only; `tool-bar.ts` new, the shipped test, the ruled edits in `app.css`, `home.ts`, `icons.ts` and `stage.ts`, and the eleven listed smoke lines; no existing test changed. `src/`, `tools/art-bake/**` (`body.ts` blob `4977e22c…`), `tools/play-stage/**`, `tools/export/**`, `data/**` and the demo fixture are unchanged.

**Next:** not F3b, not F3c, not F4b, not F5 and not F6 in this step. F3b still waits on the CEO's ART2 look pass; F3c still follows F3b directly; F4b (footprints, the nudge, and `objects[]` placement from Objects) is re-sized from this trial and comes after F3b ships the pack objects. The open Law 12 carry on the size meta and `moreRow` `mapRef` goes to F4b. The human body style is not locked. Product at `026e3918`; current main `4bc76b73` is that merge plus the r1 QA review doc. Until this record lands, the base for any later kit is the merge `026e3918` / main `4bc76b73`.

## Blob check

Each file must have exactly this git blob id at `026e3918` (and at `4bc76b73`). On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `tools/maker/tool-bar.ts` | `e7a746372f7b559122679ec7ff1007467c1b6d61` | 61 |
| `tests/tools/f4a-tools.test.ts` | `f983152f3564ad18e68d9a93f499941165613fb4` | 146 |
| `tools/maker/app.css` | `591960bf821fa6b098128e4b6ac3e8d99fe8c16f` | 102 |
| `tools/maker/home.ts` | `abe4e5c993ecc3755ef4671a6668b4a906d0ab7d` | 380 |
| `tools/maker/icons.ts` | `88dd789f8b5755c4c74437938c6cf0f06df4bd14` | 31 |
| `tools/maker/stage.ts` | `fca63979391bb5b2617bad35eb622881e04e70ef` | 342 |
| `handoff/steps/tests/s4a-stage-paint/smoke.mjs` | `ef7e9dcd120fa5dc283be6be566e9440998dd83e` | 48 |
| `handoff/steps/tests/s4b-stage-place/smoke.mjs` | `e8205d05f6bb63e09dd46dd78318cd042b5233a0` | 51 |
| `handoff/steps/tests/s6a-win-rules/smoke.mjs` | `252653b60167a30493ace19e465dd2fd1c4e9f9d` | 76 |
| `handoff/steps/tests/s6c-checkpoint/smoke.mjs` | `db784eb9e5bb85e3a2e2b4e8dd32c380b03a50b5` | 118 |
| `handoff/steps/tests/s9b-art-upload/smoke.mjs` | `d9c2d6c20f1fdf99b6b24286c8cb079fb13377e6` | 67 |
| `tools/art-bake/body.ts` | `4977e22cad7ab3a146442c6eca93aadbef3cdef6` | 201 (unchanged) |

Note: sha256 `17d5684a…` is `tool-bar.ts`'s file sha256; its git blob id is `e7a746372f7b559122679ec7ff1007467c1b6d61`. The shipped test's file sha256 is `3e05688a…`; its git blob id is `f983152f3564ad18e68d9a93f499941165613fb4`.

## Appendix: full code as merged (step F4a tools, PR #138)

### `tools/maker/tool-bar.ts` (new)

The whole file at `026e3918` (61 lines, git blob `e7a746372f7b559122679ec7ff1007467c1b6d61`, sha256 `17d5684acac6ee7d5a203962507fe0a4a736f5d83c5e492232d07f7430e21262`):

```ts
import { icon, type IconName } from "./icons.ts";
import { LINK_LABEL } from "./stage-sheets.ts";
const amp = String.fromCharCode(38);
const ENT: Readonly<Record<string, string>> = { [amp]: `${amp}amp;`, "<": `${amp}lt;`, ">": `${amp}gt;`, '"': `${amp}quot;`, "'": `${amp}#39;` };
const esc = (t: string): string => [...t].map((ch) => {
  const hit = ENT[ch];
  return hit === undefined ? ch : hit;
}).join("");
export type Tool = "paint" | "objects" | "rules" | "more";
export type LinkKind = keyof typeof LINK_LABEL;
export type Chip = { readonly id: string; readonly label: string; readonly tone: string };
export type MoreHost = { readonly gridOn: boolean; readonly size: string; readonly readOnly: boolean };
const TOOLS: readonly { readonly id: Tool; readonly glyph: IconName; readonly name: string }[] = [
  { id: "paint", glyph: "paint", name: "Paint" },
  { id: "objects", glyph: "objects", name: "Objects" },
  { id: "rules", glyph: "rules", name: "Rules" },
  { id: "more", glyph: "more", name: "More" },
];
const KINDS: readonly LinkKind[] = ["stairs", "door", "gate"];
const pressed = (on: boolean): string => `aria-pressed="${on ? "true" : "false"}"`;
export function toolOf(text: string): Tool | null {
  const hit = TOOLS.find((item) => item.id === text);
  return hit === undefined ? null : hit.id;
}
export function aimOf(text: string): LinkKind | null {
  const hit = KINDS.find((item) => item === text);
  return hit === undefined ? null : hit;
}
export function toolBar(open: Tool | null, readOnly: boolean): string {
  const items = TOOLS.map((item) => {
    const off = readOnly && (item.id === "paint" || item.id === "objects") ? " disabled" : "";
    return `<button type="button" class="tool" data-act="s:tool:${item.id}" ${pressed(item.id === open)}${off}>${icon(item.glyph)}<span>${item.name}</span></button>`;
  });
  return `<nav class="toolbar" aria-label="Tools">${items.join("")}</nav>`;
}
function toolSheet(tool: Tool, title: string, inner: string): string {
  const close = `<button type="button" class="btn icon" data-act="s:tool:${tool}" aria-label="Close">${icon("close")}</button>`;
  return `<div class="tool-sheet" role="dialog" data-sheet="${tool}"><div class="sheet-head"><h2>${title}</h2>${close}</div>${inner}</div>`;
}
export function paintSheet(chips: readonly Chip[], picked: string | null, label: string): string {
  const items = chips.map((chip) => `<button type="button" class="pick" data-act="s:paint:${esc(chip.id)}" ${pressed(chip.id === picked)}><span class="sw t-${chip.tone}"></span>${esc(chip.label)}</button>`);
  const line = picked === null ? "" : `<p class="sub" role="status">Painting ${esc(label)} · Tap more tiles</p>`;
  return toolSheet("paint", "Paint", `<p class="sub">Pick a ground, then tap tiles.</p><div class="chips">${items.join("")}</div>${line}`);
}
export function objectsSheet(aim: LinkKind | null, others: boolean): string {
  const off = others ? "" : " disabled";
  const items = KINDS.map((id) => `<button type="button" class="pick" data-act="s:aim:${id}" ${pressed(id === aim)}${off}>${LINK_LABEL[id]}</button>`);
  const line = others ? "Pick one, then tap a tile." : "Add a second stage to link to.";
  return toolSheet("objects", "Objects", `<p class="sub">${line}</p><div class="chips">${items.join("")}</div>`);
}
function row(act: string, glyph: IconName, name: string, meta: string, danger: boolean): string {
  const tail = meta === "" ? "" : `<span class="meta">${esc(meta)}</span>`;
  return `<button type="button" class="list-row${danger ? " danger" : ""}" data-act="s:more:${act}">${icon(glyph)}<span class="grow">${name}</span>${tail}${icon("chevron")}</button>`;
}
export function moreSheet(host: MoreHost): string {
  const rows = [row("art", "image", "Background art", "", false), row("view", "grid", "View", host.gridOn ? "Grid lines on" : "Grid lines off", false)];
  if (!host.readOnly) {
    rows.push(row("fresh", "plus", "Start new", "", true), row("resize", "resize", "Resize", host.size, false), row("rename", "edit", "Rename", "", false));
  }
  return toolSheet("more", "More", rows.join(""));
}
```

### `tests/tools/f4a-tools.test.ts` (new)

The whole file at `026e3918` (146 lines, git blob `f983152f3564ad18e68d9a93f499941165613fb4`, sha256 `3e05688a93de9918c0af68e0315a7cb8becb4e08674815f17908d71b3307f8e9`):

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { prefix, storedRev } from "../../src/editor/project/home.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { rulesAct, rulesShut } from "../../tools/maker/rules-panel.ts";
import { bindStage, stageClick, stageScreen, type Host, type StageOut } from "../../tools/maker/stage.ts";
import { memoryStore } from "../../tools/maker/store.ts";
import { toolBar } from "../../tools/maker/tool-bar.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const STAGE = "stage_01JDAS00000000000000000001";
const OTHER = "stage_01JDAS00000000000000000077";
const MAP = "maps/map_01JDAM00000000000000000001.json";
const NOW = "2026-12-05T00:00:00.000Z";
const readDir = (at: string, base = ""): Record<string, string> => Object.assign({}, ...readdirSync(at).map((name) => {
  const path = join(at, name);
  const next = base === "" ? name : `${base}/${name}`;
  return statSync(path).isDirectory() ? readDir(path, next) : { [next]: readFileSync(path, "utf8") };
}));
const DEMO: Record<string, string> = readDir(join(root, "fixtures/demo.tileproj"));
function twoStages(): Record<string, string> {
  const project = JSON.parse(DEMO["project.json"] ?? "{}");
  project.project.stages.push(OTHER);
  const stage = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}");
  return { ...DEMO, "project.json": JSON.stringify(project), [`stages/${OTHER}.json`]: JSON.stringify({ ...stage, id: OTHER, name: "Cellar" }) };
}
async function open(id: string, files: Record<string, string>, readOnly = false): Promise<{ host: Host; io: { store: ReturnType<typeof memoryStore>; id: string; now: string } }> {
  const parsed = parseProject(files);
  if (!parsed.ok) {
    throw new Error(parsed.message);
  }
  const io = { store: memoryStore(), id, now: NOW };
  for (const [path, body] of Object.entries(files)) await io.store.write(`${prefix(id)}${path}`, body);
  bindStage(STAGE, id);
  rulesShut();
  return { host: { files, rev: storedRev(parsed.files), readOnly, banner: null, dirty: false }, io };
}
const tools = (html: string): string[][] => [...html.matchAll(/class="tool" data-act="s:tool:(\w+)" aria-pressed="(\w+)"( disabled)?/g)].map((m) => [m[1] ?? "", m[2] ?? "", m[3] === undefined ? "" : "off"]);
const picks = (html: string): string[][] => [...html.matchAll(/class="pick" data-act="s:(?:paint|aim):([\w-]+)" aria-pressed="(\w+)"( disabled)?>(?:<span class="sw t-(\w+)"><\/span>)?([^<]+)/g)].map((m) => [m[5] ?? "", m[2] ?? "", m[4] ?? "", m[3] === undefined ? "" : "off"]);
const rows = (html: string): string[][] => [...html.matchAll(/class="list-row( danger)?" data-act="s:more:(\w+)">.*?<span class="grow">([^<]+)<\/span>(?:<span class="meta">([^<]+)<\/span>)?/g)].map((m) => [m[2] ?? "", m[3] ?? "", m[4] ?? "", m[1] === undefined ? "" : "danger"]);
const cellOf = (html: string, tile: string): string => html.match(new RegExp(`data-act="s:cell:(\\d+,\\d+)" data-tile="${tile}"`))?.[1] ?? "none";
const unitCell = (html: string): string => html.match(/data-act="s:cell:(\d+,\d+)"[^>]*aria-label="[^"]*, NPC"/)?.[1] ?? "none";
const step = async (act: string, host: Host, io: { store: ReturnType<typeof memoryStore>; id: string; now: string }): Promise<StageOut> => stageClick(act, STAGE, host, io);

test("F4a bar: the top bar is ☰, the stage switcher and ▶ Test only; four equal tools Paint, Objects, Rules, More sit at the bottom, none open; read-only disables Paint and Objects; Rules is marked while its sheet is up", async () => {
  const { host, io } = await open("f4abar", DEMO);
  const html = stageScreen(STAGE, host);
  const top = html.slice(0, html.indexOf("</header>"));
  assert.deepEqual([...top.matchAll(/data-act="([\w:]+)"/g)].map((m) => m[1]), ["m:menu", "m:switch", "s:test"]);
  assert.deepEqual(tools(html), [["paint", "false", ""], ["objects", "false", ""], ["rules", "false", ""], ["more", "false", ""]]);
  assert.deepEqual([...html.matchAll(/class="tool" [^>]*><svg .*?<\/svg><span>(\w+)<\/span>/g)].map((m) => m[1]), ["Paint", "Objects", "Rules", "More"]);
  assert.deepEqual(tools(toolBar(null, true)).map((t) => t[2]), ["off", "off", "", ""]);
  const rules = await step("s:tool:rules", host, io);
  assert.deepEqual(rules.then, ["r:open"]);
  await rulesAct("r:open", STAGE, host, { ...io, bytes: () => new Uint8Array(16) });
  assert.deepEqual(tools(stageScreen(STAGE, host)).map((t) => t[1]), ["false", "false", "true", "false"]);
  rulesShut();
});

test("F4a Paint: chips from the terrain list with the cell's t-tone swatch; nothing picked → a tile tap does nothing; a pick then taps paint, the last line reads Painting X · Tap more tiles, no dock chip and no Undo chip while open; tapping Paint again commits like Done", async () => {
  const { host, io } = await open("f4apaint", DEMO);
  let out: StageOut = await step("s:tool:paint", host, io);
  let html = stageScreen(STAGE, out);
  assert.deepEqual(picks(html), [["Floor", "false", "floor", ""], ["Water", "false", "water", ""], ["Wall block", "false", "wall", ""]]);
  assert.match(html, /<h2>Paint<\/h2>.*<p class="sub">Pick a ground, then tap tiles\.<\/p>/);
  const floor = cellOf(html, "floor");
  out = await step(`s:cell:${floor}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes("Add here"), html.includes('class="cell t-floor on"'), out.dirty], [false, false, false]);
  out = await step("s:paint:water", out, io);
  out = await step(`s:cell:${floor}`, out, io);
  html = stageScreen(STAGE, out);
  assert.equal(cellOf(html, "water"), floor);
  assert.deepEqual(picks(html).map((p) => p[1]), ["false", "true", "false"]);
  assert.match(html, /<p class="sub" role="status">Painting Water · Tap more tiles<\/p><\/div><nav/);
  assert.deepEqual([html.includes('class="dock"'), html.includes("undo-chip"), html.includes("Add here"), out.dirty], [false, false, false, true]);
  out = await step("s:tool:paint", out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes('class="tool-sheet"'), html.includes("undo-chip"), out.dirty, out.rev > host.rev], [false, true, false, true]);
  assert.match(out.files[MAP] ?? "", /water/);
  out = await step("s:undo", out, io);
  assert.equal(cellOf(stageScreen(STAGE, out), "floor"), floor);
});

test("F4a Objects: Stairs, Door, Gate with no swatch, disabled with one line when there's no other stage; a picked type on a tile that can't take a link notes Can't link here; on a free tile Goes-to opens with no Add-here, and after saving Objects stays open with the pick cleared", async () => {
  const one = await open("f4aone", DEMO);
  let html = stageScreen(STAGE, await step("s:tool:objects", one.host, one.io));
  assert.deepEqual(picks(html), [["Stairs", "false", "", "off"], ["Door", "false", "", "off"], ["Gate", "false", "", "off"]]);
  assert.match(html, /<p class="sub">Add a second stage to link to\.<\/p>/);
  const { host, io } = await open("f4aobj", twoStages());
  let out = await step("s:tool:objects", host, io);
  out = await step("s:aim:door", out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual(picks(html).map((p) => `${p[1]}${p[3]}`), ["false", "true", "false"]);
  out = await step(`s:cell:${unitCell(html)}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes('<p class="sub">Can&#39;t link here</p>'), html.includes("goes to")], [true, false]);
  out = await step(`s:cell:${cellOf(html, "floor")}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes("<h2>Door goes to</h2>"), html.includes("Add here"), picks(html).map((p) => p[1]).includes("true")], [true, false, false]);
  out = await step(`s:to:${OTHER}`, out, io);
  html = stageScreen(STAGE, out);
  assert.deepEqual([html.includes('data-sheet="objects"'), html.includes("goes to"), picks(html).map((p) => p[1]).includes("true")], [true, false, false]);
  assert.match(out.files[`stages/${STAGE}.json`] ?? "", /"type":"door"/);
});

test("F4a More: Background art, View (Grid lines on/off), Start new in danger, Resize (cols×rows), Rename; read-only keeps the first two; each row closes More and hands on to today's sheet", async () => {
  const { host, io } = await open("f4amore", DEMO);
  let out = await step("s:tool:more", host, io);
  assert.deepEqual(rows(stageScreen(STAGE, out)), [["art", "Background art", "", ""], ["view", "View", "Grid lines on", ""], ["fresh", "Start new", "", "danger"], ["resize", "Resize", "6×9", ""], ["rename", "Rename", "", ""]]);
  const map = JSON.parse(DEMO[`stages/${STAGE}.json`] ?? "{}").mapRef;
  const then: (readonly string[] | undefined)[] = [];
  for (const name of ["art", "view", "fresh", "resize", "rename"]) then.push((await step(`s:more:${name}`, out, io)).then);
  assert.deepEqual(then, [["b:open"], ["s:view"], ["s:fresh"], [`r:menu:map:${map}`, "r:resize"], [`r:menu:stage:${STAGE}`, "r:rename"]]);
  assert.equal(stageScreen(STAGE, out).includes('class="tool-sheet"'), false);
  out = await step("s:grid", out, io);
  out = await step("s:tool:more", out, io);
  assert.equal(rows(stageScreen(STAGE, out))[1]?.[2], "Grid lines off");
  const ro = await open("f4aro", DEMO, true);
  out = await step("s:tool:more", ro.host, ro.io);
  assert.deepEqual(rows(stageScreen(STAGE, out)).map((r) => r[0]), ["art", "view"]);
});

test("F4a switching: a tool switch or Rules commits open painting like Done; a tool never opens Add-here on top of itself; with no tool, a tile tap opens today's Add-here sheet", async () => {
  const { host, io } = await open("f4aswitch", DEMO);
  let out = await step("s:tool:paint", host, io);
  out = await step("s:paint:water", out, io);
  const floor = cellOf(stageScreen(STAGE, out), "floor");
  out = await step(`s:cell:${floor}`, out, io);
  out = await step("s:tool:more", out, io);
  assert.deepEqual([out.dirty, out.rev > host.rev, stageScreen(STAGE, out).includes('data-sheet="more"')], [false, true, true]);
  out = await step("s:tool:paint", out, io);
  out = await step("s:paint:floor", out, io);
  out = await step(`s:cell:${floor}`, out, io);
  const rules = await step("s:tool:rules", out, io);
  assert.deepEqual([rules.then, rules.dirty, stageScreen(STAGE, rules).includes('class="tool-sheet"')], [["r:open"], false, false]);
  out = await step("s:tool:more", rules, io);
  out = await step(`s:cell:${floor}`, out, io);
  assert.equal(stageScreen(STAGE, out).includes("Add here"), false);
  out = await step("s:tool:more", out, io);
  out = await step(`s:cell:${floor}`, out, io);
  assert.equal(stageScreen(STAGE, out).includes("<h2>Add here</h2>"), true);
});
```

### `tools/maker/app.css` (edited)

The exact diff from `66ea746b`:

```diff
diff --git a/tools/maker/app.css b/tools/maker/app.css
index b365618..591960b 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -91,3 +91,12 @@ button.card.ability-add { flex-direction: column; align-items: flex-start; }
 .hero h2 { max-width: 100%; margin: 0; font-size: 1.35rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
 .hero .eyebrow, .hero-line { margin: 0; color: var(--hero-ink); }
 .hero .btn { background: var(--surface); color: var(--ink); }
+.toolbar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); background: var(--surface); border-top: 1px solid var(--line); }
+.tool { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 56px; border-radius: 14px; border: 2px solid transparent; background: transparent; color: var(--muted); font-size: 0.75rem; font-weight: 700; }
+.tool[aria-pressed="true"] { color: var(--accent); background: var(--accent-soft); border-color: var(--accent); }
+.tool:disabled, .pick:disabled { opacity: 0.45; }
+.tool-sheet { flex: none; max-height: 46vh; overflow: auto; display: flex; flex-direction: column; gap: 10px; padding: 16px; background: var(--surface); border-radius: 16px 16px 0 0; box-shadow: var(--sheet-shadow); }
+.chips { display: flex; flex-wrap: wrap; gap: 8px; }
+.list-row.danger, .list-row.danger > .ico { color: var(--danger); }
+.app:has(.toolbar) .toast:not(.above) { bottom: calc(84px + env(safe-area-inset-bottom)); }
+.app:has(.tool-sheet) .toast:not(.above) { top: 16px; bottom: auto; }
```

The whole file at `026e3918` (102 lines, git blob `591960bf821fa6b098128e4b6ac3e8d99fe8c16f`, sha256 `53cc42f24976256edfdfd8eef919b4ccf859b2c73e6a63a7983b0aa398dd6e4b`):

```css
.app { height: 100dvh; min-height: 100dvh; background: var(--bg); color: var(--ink); display: flex; flex-direction: column; }
.app[hidden] { display: none; }
.topbar { min-height: var(--header-h); display: flex; align-items: center; gap: 8px; padding: 10px 16px 8px; background: var(--surface); border-bottom: 1px solid var(--line); }
.topbar h1 { flex: 1; margin: 0; font-size: 1.05rem; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.body { flex: 1; min-height: 0; overflow: auto; padding: 16px 16px calc(20px + env(safe-area-inset-bottom)); display: flex; flex-direction: column; gap: 12px; }
.card, .choice { display: flex; align-items: center; gap: 10px; min-height: 72px; padding: 12px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); box-shadow: var(--shadow); text-align: left; color: var(--ink); }
.card-hit { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 4px; flex: 1; min-height: 48px; background: transparent; color: var(--ink); border: 0; box-shadow: none; padding: 0; text-align: left; }
.choice[aria-pressed="true"] { background: var(--accent-soft); border: 2px solid var(--accent); }
.card .grow, .choice { flex: 1; }
.card .grow { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
.name { font-weight: 700; font-size: 16px; }
.sub, .hint { margin: 0; color: var(--muted); font-size: 0.82rem; line-height: 1.4; }
.btn { min-height: 48px; min-width: 48px; border-radius: 14px; border: 2px solid transparent; padding: 0 14px; font-weight: 700; background: var(--accent); color: var(--accent-ink); }
.btn.ghost { background: var(--surface); border-color: var(--line); color: var(--ink); }
.btn.soon, .btn:disabled { background: var(--soon); color: var(--soon-ink); border-color: transparent; }
.btn.danger { background: var(--danger-soft); color: var(--danger); border-color: var(--danger-line); }
.btn.icon { width: 48px; padding: 0; background: var(--surface); border-color: var(--line); color: var(--ink); }
.badge { display: inline-flex; padding: 3px 9px; border-radius: 999px; border: 1.5px solid var(--warn-line); background: var(--warn-soft); color: var(--warn); font-size: 0.78rem; font-weight: 800; }
.banner { margin: 0; padding: 12px; border-radius: var(--radius); background: var(--warn-soft); border: 1px solid var(--warn-line); color: var(--warn); font-weight: 700; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.banner.bad { background: var(--danger-soft); border-color: var(--danger-line); color: var(--danger); }
.toast { position: fixed; left: 16px; right: 16px; bottom: calc(16px + env(safe-area-inset-bottom)); display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border-radius: 14px; background: var(--ink); color: var(--bg); font-weight: 650; }
.toast .btn { background: transparent; color: var(--bg); border-color: transparent; }
.scrim { position: fixed; inset: 0; z-index: 5; background: var(--scrim); display: flex; align-items: flex-end; justify-content: center; }
.sheet { width: min(390px, 100%); max-height: 85vh; overflow: auto; background: var(--surface); color: var(--ink); border-radius: 16px 16px 12px 12px; box-shadow: var(--sheet-shadow); padding: 16px; display: flex; flex-direction: column; gap: 10px; }
.sheet h2, .project h2 { margin: 0; font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.25; }
input.name-field { width: 100%; box-sizing: border-box; min-height: 48px; border: 2px solid var(--line); border-radius: 12px; padding: 0 12px; background: var(--surface); color: var(--ink); }
.test-wrap { margin-top: auto; padding-top: 24px; }
.test-wrap .btn { width: 100%; min-height: 56px; }
.dot { display: inline-block; width: 8px; height: 8px; margin-left: 6px; border-radius: 999px; background: var(--accent); }
.project .sheet { position: static; width: auto; max-height: none; box-shadow: none; padding: 0; border-radius: 0; background: transparent; }
.project .sheet p { margin: 0; }
.project .sheet { flex-shrink: 0; }
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
@media (min-width: 421px) {
  body { min-height: 100dvh; display: grid; place-items: center; }
  .app { width: 390px; height: 844px; min-height: 0; border-radius: 28px; overflow: hidden; box-shadow: var(--frame-shadow); }
  .toast { position: absolute; }
}
@media (max-width: 420px) {
  .app { border-radius: 0; height: 100dvh; }
}
.topbar.wrap { flex-wrap: wrap; } .topbar.wrap h1 { flex: 1 1 auto; min-width: 8.5rem; max-width: 100%; } .stage-row { width: 100%; min-height: 48px; flex: none; } .grid { display: grid; width: max-content; }
.cell { position: relative; box-sizing: border-box; width: 48px; height: 48px; min-width: 48px; min-height: 48px; padding: 2px; border: 1px solid var(--line); color: var(--ink); font-size: 11px; font-weight: 700; line-height: 1.1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
.grid.off .cell { border-color: transparent; } .cell.on { outline: 3px solid var(--accent); outline-offset: -3px; } .t-floor { background: var(--surface); } .t-water { background: var(--accent-soft); } .t-wall { background: var(--line); } .t-other { background: var(--surface-2); }
.cell .who, .cell .pill { font-size: 10px; font-weight: 800; } .pill { border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--ink); padding: 1px 3px; }
.cell .pic, .cell .tall { position: absolute; bottom: -1px; pointer-events: none; image-rendering: pixelated; } .cell .pic { left: -1px; } .cell .tall { left: 50%; transform: translateX(-50%); } .cell .pic ~ span:not(.star), .cell .tall ~ span:not(.star) { position: relative; }
.cell .star { position: absolute; top: 0; left: 1px; font-size: 10px; font-weight: 800; line-height: 1.2; color: var(--ink); background: var(--surface); }
.ability { max-width: 100%; }
.ability summary { min-height: 48px; max-width: 100%; display: block; }
details.ability:not([open]) > :not(summary) { display: none; }
.toast.above { top: 16px; bottom: auto; z-index: 6; }
.dock { display: flex; flex-direction: column; gap: 8px; padding: 8px 16px calc(8px + env(safe-area-inset-bottom)); background: var(--surface); border-top: 1px solid var(--line); }
.chip { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; padding: 6px 10px; border-radius: 999px; background: var(--accent-soft); color: var(--ink); font-size: 0.78rem; font-weight: 600; }
input.knob { box-sizing: border-box; display: block; width: 100%; height: 48px; min-height: 48px; min-width: 48px; accent-color: var(--accent); }
.reach-grid { display: grid; grid-template-columns: repeat(7, 36px); grid-template-rows: repeat(7, 16px); gap: 2px; width: 264px; height: 124px; flex: none; align-self: flex-start; }
.reach-grid span { width: 36px; height: 16px; min-height: 16px; overflow: hidden; border-radius: 3px; background: var(--surface-2); color: var(--ink); font-size: 8px; line-height: 16px; text-align: center; }
.reach-grid span.on { background: var(--accent-soft); color: var(--ink); }
button.card.ability-add { flex-direction: column; align-items: flex-start; }
.spin { width: 18px; height: 18px; margin-right: 8px; border: 2px solid var(--line); border-top-color: var(--ink); border-radius: 999px; display: inline-block; vertical-align: middle; animation: spin 0.8s linear infinite; } @keyframes spin { to { transform: rotate(360deg); } }
.pick { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 14px; border-radius: 999px; border: 2px solid var(--line); background: var(--surface); color: var(--ink); font-weight: 700; font-size: 0.9rem; }
.pick[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 2px var(--surface), 0 0 0 4px var(--accent); }
.pick:has(.sw) { padding: 0 14px 0 8px; }
.sw { width: 28px; height: 28px; border-radius: 8px; border: 1px solid var(--line); flex: none; }
.ico { width: 24px; height: 24px; flex: none; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vertical-align: middle; }
.btn > .ico { margin: -2px 6px 0 -2px; }
.btn.icon > .ico { margin: 0; }
.thumb { box-sizing: border-box; width: 48px; height: 48px; border-radius: 8px; flex: none; display: grid; place-items: center; background: var(--surface-2); border: 1px solid var(--line); color: var(--muted); }
.float { position: relative; height: 0; }
.undo-chip { position: absolute; z-index: 4; left: 12px; bottom: calc(8px + env(safe-area-inset-bottom)); min-height: 48px; padding: 4px; border: 0; background: transparent; }
.undo-chip > span { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 14px; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); box-shadow: var(--shadow); font-weight: 700; color: var(--ink); }
.seg-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; }
.seg { display: inline-flex; align-items: center; flex: none; height: 40px; box-sizing: border-box; border: 1px solid var(--seg-line); border-radius: 12px; background: var(--surface); }
.seg-opt { min-height: 48px; margin: -5px 0; padding: 0; border: 0; background: transparent; color: var(--ink); font-weight: 700; }
.seg-opt > span { display: inline-flex; align-items: center; height: 30px; margin: 0 4px; padding: 0 12px; border-radius: 8px; }
.seg-opt[aria-pressed="true"] > span { background: var(--accent); color: var(--accent-ink); }
.eyebrow { margin: 4px 0 0; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
.grabber { flex: none; width: 40px; height: 4px; border-radius: 999px; background: var(--line); align-self: center; }
.sheet-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.sheet-head.bare { justify-content: flex-end; }
.list-row { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 0 4px; border: 0; border-bottom: 1px solid var(--line); border-radius: 0; background: transparent; color: var(--ink); font-weight: 700; text-align: left; }
.list-row > .ico, .list-row > .slot, .card > .ico { width: 24px; color: var(--muted); }
.list-row .grow { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.list-row .meta { color: var(--muted); font-size: 0.82rem; font-weight: 600; }
.pair { display: flex; align-items: center; gap: 8px; }
[data-sheet="game-menu"] .stage-row { display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 0 4px; border: 0; border-bottom: 1px solid var(--line); border-radius: 0; background: transparent; color: var(--ink); text-align: left; }
[data-sheet="game-menu"] .stage-row > .ico { margin: 0; color: var(--muted); }
.topbar .btn.icon.bare { border-color: transparent; }
.topbar h1 .switch { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; min-height: 48px; padding: 0; border: 0; background: transparent; color: var(--ink); font: inherit; }
.switch > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hero { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px; border-radius: var(--radius); background: var(--hero); color: var(--hero-ink); box-shadow: var(--shadow); }
.hero h2 { max-width: 100%; margin: 0; font-size: 1.35rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hero .eyebrow, .hero-line { margin: 0; color: var(--hero-ink); }
.hero .btn { background: var(--surface); color: var(--ink); }
.toolbar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); background: var(--surface); border-top: 1px solid var(--line); }
.tool { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 56px; border-radius: 14px; border: 2px solid transparent; background: transparent; color: var(--muted); font-size: 0.75rem; font-weight: 700; }
.tool[aria-pressed="true"] { color: var(--accent); background: var(--accent-soft); border-color: var(--accent); }
.tool:disabled, .pick:disabled { opacity: 0.45; }
.tool-sheet { flex: none; max-height: 46vh; overflow: auto; display: flex; flex-direction: column; gap: 10px; padding: 16px; background: var(--surface); border-radius: 16px 16px 0 0; box-shadow: var(--sheet-shadow); }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.list-row.danger, .list-row.danger > .ico { color: var(--danger); }
.app:has(.toolbar) .toast:not(.above) { bottom: calc(84px + env(safe-area-inset-bottom)); }
.app:has(.tool-sheet) .toast:not(.above) { top: 16px; bottom: auto; }
```

### `tools/maker/home.ts` (edited)

The exact diff from `66ea746b`:

```diff
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 23b697c..abe4e5c 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -286,6 +286,10 @@ async function run(act: string): Promise<void> {
   if (act.startsWith("s:") && state.screen === "stage" && state.stageId !== null && store !== null && state.current !== null) {
     const out = await stageClick(act, state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
     state.files = out.files; state.rev = out.rev; state.banner = out.banner; state.dirty = out.dirty;
+    if (out.then !== undefined) {
+      for (const next of out.then) await run(next);
+      return;
+    }
     if (out.unitId !== undefined && !out.test) { openUnit(out.unitId); paint(); return; }
     if (out.test) return beginTest(out.unitId === undefined ? undefined : { unitId: out.unitId, ...(out.stageId === undefined ? {} : { stageId: out.stageId }) });
     if (out.leave) return leaveGame();
```

The whole file at `026e3918` (380 lines, git blob `abe4e5c993ecc3755ef4671a6668b4a906d0ab7d`, sha256 `373356e496499e40a97414da89e91a73a47be43518188bc807ee54c0a01b8811`):

```ts
import { aimKind } from "../../src/editor/unit/panel.ts";
import { checkName, duplicate, LIVE, prefix, projectId, renameTo, restorePlan, rowBlocked, rowFrom, sortRows, stampNew, storedRev, subline, TRASH, type DocText, type Row } from "../../src/editor/project/home.ts";
import { asWrites, planSave } from "../../src/editor/project/save.ts";
import { parseProject } from "./project-files.ts";
import { gameMenu, menuSet, menuView, sectionSheet, stageSwitcher } from "./game-menu.ts";
import { heroCard, heroOf, type Hero } from "./hero.ts";
import { buildButton, buildSheet, type BuildSheet, type BuildView } from "./build-sheet.ts";
import { icon, thumb } from "./icons.ts";
import { budgetsRow, budgetsTap } from "./budgets.ts";
import { buildGame, playBase } from "./export.ts";
import { bindRooms, roomClick, roomLine, roomSheet, roomTail } from "./rooms.ts";
import { bindUnits, openUnit, rememberUnit, unitClick, unitCount, unitEditing, unitLine, unitPage, unitSheet, unitTail } from "./units.ts";
import { addFind, rememberAbility } from "./add-ability.ts";
import { DEV } from "./dev.ts"; // dev-only
import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen } from "./stage.ts";
import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
import { loadPictures } from "./map-pictures.ts";
import { backScreen, launchTest, openSaved, type AimAt, type Next, type PlayReady } from "./test-launch.ts";
import { startMatch } from "../play-stage/page.ts";
import { ENGINE_VERSION } from "../../src/index.ts";
import { addPicture, artLines, artSheet, dropLayer, hideArt, setArtLines, setArtNote, showArt, uploadBytes } from "./art.ts";
import type { SessionParty, SessionSave } from "../../src/types/core-types.ts";
import type { LinkEvent } from "../../src/rules/session/links.ts";
import { keptLine, readAutosave, writeAutosave } from "./session.ts";
const OPFS = "This browser can't save projects here. Open the app from its web address.";
const amp = String.fromCharCode(38);
const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "stage" | "trash" | "fatal" | "missing"; rows: readonly Row[]; trash: readonly Row[]; banner: string | null; toast: string | null; undo: "room" | "unit" | "rule" | "level" | "effect" | null; tpl: "demo" | "empty"; name: string; menu: string | null; current: string | null; stageId: string | null; files: DocText; rev: number; dirty: boolean; readOnly: boolean; problems: readonly string[] };
const state: State = { screen: "load", rows: [], trash: [], banner: null, toast: null, undo: null, tpl: "demo", name: "My game", menu: null, current: null, stageId: null, files: {}, rev: 0, dirty: false, readOnly: false, problems: [] };
let kept = new Map<string, string>();
let hero: Hero | null = null;
const lastOf = (id: string): string => `tileengine/last/${id}.txt`;
let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle";
const app = (): HTMLElement => { const node = document.querySelector("#app"); if (!(node instanceof HTMLElement)) throw new Error("maker: #app"); return node; };
const nowIso = (): string => new Date().toISOString(), bytes = (): Uint8Array => crypto.getRandomValues(new Uint8Array(16)), say = (m: string): void => { state.banner = m; paint(); };
const fail = (e: unknown): void => say(e instanceof Error ? e.message : "Couldn't save project.json. Your phone may be full. Your last save is safe.");
const go = (act: string): void => { gate = gate.then(() => run(act)).catch(fail); };
const rowHtml = (row: Row): string => { const open = row.error === null, tag = open ? "button" : "div"; return `<article class="card">${thumb("stages")}<${tag} class="grow card-hit"${open ? ` type="button" data-act="open:${row.id}"` : ""}><span class="name">${esc(row.name)}</span><span class="sub">${esc(row.error ?? subline(row, Date.now()))}</span>${row.badge === null ? "" : `<span class="badge">${esc(row.badge)}</span>`}</${tag}><button type="button" class="btn icon" data-act="menu:${row.id}" aria-label="Project menu">${icon("more")}</button>${icon("chevron")}</article>`; };
function sheet(): string {
  if (state.screen === "pick") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Pick a start</h2><button type="button" class="choice" data-act="tpl:demo" aria-pressed="${state.tpl === "demo" ? "true" : "false"}">Demo</button><button type="button" class="choice" data-act="tpl:empty" aria-pressed="${state.tpl === "empty" ? "true" : "false"}">Empty</button><button type="button" class="btn primary" data-act="toname">Continue</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
  if (state.screen === "menu") { const row = state.rows.find((item) => item.id === state.menu), ok = row?.error === null; return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(row?.name ?? "Project")}</h2>${ok ? `<button type="button" class="btn ghost" data-act="askrename">Rename</button><button type="button" class="btn ghost" data-act="duplicate">Duplicate</button>` : ""}<button type="button" class="btn danger" data-act="delete">Delete</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`; }
  if (state.screen !== "name" && state.screen !== "rename") return "";
  return `<div class="scrim"><div class="sheet" role="dialog"><h2>${state.screen === "rename" ? "Rename" : "Name it"}</h2><input class="name-field" data-name value="${esc(state.name)}" aria-label="Game name"><p class="hint">${esc(state.banner ?? "1-40 characters")}</p><button type="button" class="btn primary" data-act="${state.screen === "rename" ? "dore" : "create"}">${state.screen === "rename" ? `${icon("save")}Save name` : "Create"}</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
}
function paint(): void {
  const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
  if (state.screen === "fatal") { root.innerHTML = `<div class="body"><p class="banner bad" role="alert">${esc(OPFS)}</p></div>`; return; }
  if (state.screen === "missing") { root.innerHTML = `<header class="topbar"><h1>Can't open</h1></header><div class="body"><p class="banner bad" role="alert">${esc(state.banner ?? "Can't open this project")}</p><button type="button" class="btn primary" data-act="back">Back to maker</button></div>`; return; }
  if (state.screen === "load") { root.innerHTML = `<header class="topbar"><h1>My games</h1></header><div class="body">${banner}<p>Loading your games…</p></div>`; return; }
  if (state.screen === "stage" && state.current !== null && state.stageId !== null) {
    const edit = unitEditing() ? `<div class="scrim"><div class="sheet">${unitPage(state.files, state.readOnly, state.banner)}</div></div>` : "";
    const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + buildSheet(built);
    const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
    root.innerHTML = stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast;
    return;
  }
  const list = (state.screen === "trash" ? state.trash : state.rows).map((row) => state.screen === "trash" ? `<article class="card"><div class="grow"><div class="name">${esc(row.name)}</div><p class="sub">${esc(row.error ?? "In trash")}</p></div><button type="button" class="btn ghost" data-act="restore:${row.id}">Restore</button></article>` : rowHtml(row)).join("");
  const empty = state.screen === "home" && state.rows.length === 0 ? `<p class="hint">Your games live on this device.</p>` : "", link = state.screen === "home" && state.trash.length > 0 ? `<button type="button" class="btn ghost" data-act="trash">Trash</button>` : "";
  const bar = state.screen === "trash" ? `<header class="topbar"><button type="button" class="btn ghost" data-act="back">${icon("back")}Back</button><h1>Trash</h1></header>` : `<header class="topbar"><h1>My games</h1></header>`;
  const top = state.screen === "trash" || state.rows.length === 0 ? "" : `${heroCard(hero)}<p class="eyebrow">All games</p>`;
  root.innerHTML = `${bar}<div class="body">${banner}${top}${empty}${list}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${link}</div>${sheet()}${toast}`;
}
function menuSheet(stageId: string): string {
  const shown = menuView();
  if (shown === "menu") {
    const row = state.rows.find((item) => item.id === state.current);
    return gameMenu({ name: row?.name ?? "Game", stages: stageRows(state.files).length, units: unitCount(state.files), effects: effectCount(state.files), budgets: budgetsRow(state.files), build: buildButton(building), dirty: state.dirty, readOnly: state.readOnly, resume: resume !== null });
  }
  if (shown === "switch") return stageSwitcher(stageRows(state.files), stageId, state.readOnly, roomTail(state.files, state.readOnly));
  if (shown === "units") return sectionSheet(shown, unitTail(state.files, state.readOnly));
  if (shown === "effects") return sectionSheet(shown, effectsSection(state.files, state.readOnly));
  if (shown === "levels") return sectionSheet(shown, levelsSection(state.files, state.readOnly));
  return "";
}
function landOn(id: string, files: DocText, stage: string | null): boolean {
  const first = stage ?? stageRows(files).find((row) => row.id === kept.get(id))?.id ?? stageRows(files)[0]?.id ?? null;
  if (first === null) {
    state.screen = "missing";
    state.banner = "This game has no stages, so it can't open.";
    paint();
    return false;
  }
  state.stageId = first;
  bindStage(first, id);
  mapPictures(id, files);
  menuSet("none");
  state.screen = "stage";
  return true;
}
async function leaveGame(): Promise<void> {
  rulesShut();
  hideArt();
  menuSet("none");
  forgetBuild();
  state.screen = "home";
  state.banner = null;
  state.problems = [];
  history.pushState(null, "", location.pathname);
  await refresh();
  paint();
}
async function menuAct(which: string): Promise<void> {
  if (which === "close") {
    menuSet("none");
    paint();
    return;
  }
  if (which !== "units" && which !== "effects" && which !== "levels" && !await saveStage()) {
    paint();
    return;
  }
  if (which === "games") return leaveGame();
  menuSet(which);
  paint();
}
async function saveNow(): Promise<void> {
  await saveStage();
  paint();
}
async function refresh(): Promise<void> {
  const live = store;
  if (live === null) return;
  const load = async (dir: string): Promise<readonly Row[]> => {
    const rows: Row[] = [];
    for (const id of (await live.list(dir)).filter((name) => name !== ".deleted")) {
      const text = await readTree(live, `${dir}${id}/`);
      if (Object.keys(text).length === 0) continue;
      const parsed = parseProject(text);
      rows.push(parsed.ok ? rowFrom(id, parsed.files) : rowBlocked(id, parsed.message));
    }
    return sortRows(rows);
  };
  state.rows = await load(LIVE);
  state.trash = await load(TRASH);
  kept = new Map<string, string>();
  for (const row of state.rows) {
    const stage = await live.read(lastOf(row.id));
    if (stage !== null) {
      kept.set(row.id, stage);
    }
  }
  const top = state.rows.find((row) => row.error === null);
  hero = top === undefined ? null : heroOf(top, stageRows(await readTree(live, prefix(top.id))), kept.get(top.id), Date.now());
}
function keepStage(stage: string): void {
  const live = store;
  if (live === null || state.current === null) return;
  const path = lastOf(state.current);
  kept.set(state.current, stage);
  gate = gate.then(() => live.write(path, stage)).catch(fail);
}
async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); paint(); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), withPictures(pics[state.tpl], asWrites(stampNew(templates[state.tpl], state.name, id, nowIso())))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
async function rename(): Promise<void> { if (store === null || state.menu === null) return; const err = checkName(state.name); if (err !== null) { say(err); return; } const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } if (rowFrom(state.menu, parsed.files).readOnly) { say("Made with a newer TileEngine. Open only."); return; } const plan = planSave(text, renameTo(text, state.name), storedRev(parsed.files), nowIso()); if (!plan.ok) { say(plan.message); return; } const got = await commitWrites(store, prefix(state.menu), plan.writes); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
async function copy(): Promise<void> { if (store === null || state.menu === null) return; const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const id = projectId(Date.now(), bytes()), from = prefix(state.menu), bins: { path: string; bytes: Uint8Array }[] = []; for (const name of await store.list(`${from}assets/`)) { const blob = await store.readBlob(`${from}assets/${name}`); if (blob !== null) bins.push({ path: `assets/${name}`, bytes: new Uint8Array(await blob.arrayBuffer()) }); } const got = await commitWrites(store, prefix(id), [...bins, ...asWrites(duplicate(text, id, nowIso(), state.rows.map((row) => row.name)))]); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
async function remove(): Promise<void> { if (store === null || state.menu === null) return; const id = state.menu; await movePrefix(store, prefix(id), prefix(id, true)); toastId = id; state.toast = "Deleted · Undo"; state.screen = "home"; window.clearTimeout(timer); timer = window.setTimeout(() => { state.toast = null; paint(); }, 6000); await refresh(); paint(); }
async function restore(id: string): Promise<void> { if (store === null || id === "") return; const taken = (await store.list(LIVE)).includes(id), text = await readTree(store, prefix(id, true)), plan = restorePlan(id, taken, text, projectId(Date.now(), bytes()), nowIso(), state.rows.map((row) => row.name)); if (taken) { const got = await commitWrites(store, prefix(plan.id), asWrites(plan.files)); if (!got.ok) { say(got.message); return; } for (const rel of Object.keys(text)) await store.remove(`${prefix(id, true)}${rel}`); } else await movePrefix(store, prefix(id, true), prefix(id)); window.clearTimeout(timer); state.toast = null; state.screen = "home"; state.banner = null; await refresh(); paint(); }
function saveTrip(link: LinkEvent, party: SessionParty): void { if (store === null || state.current === null) return; const header = { projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION, projectId: state.current, savedAt: nowIso() }; writeAutosave(store, header, link.from, link.to, party).then((res) => { if (!res.ok) { state.banner = res.message; paint(); return; } resume = res.save; }).catch((e: unknown) => { state.banner = `Autosave skipped (${e instanceof Error ? e.message : "error"}). The saved game is kept.`; paint(); }); }
function enterPlay(docs: PlayReady, scroll: number, aim?: AimAt, next?: Next): void {
  const root = app(), canvas = document.createElement("canvas"); canvas.id = "board"; document.body.append(canvas);
  const out = (): void => { canvas.remove(); document.querySelector("#hud")?.remove(); root.hidden = false; state.screen = backScreen(new URLSearchParams(location.search).get("from")); state.problems = []; history.pushState(null, "", location.pathname); paint(); const body = document.querySelector(".body"); if (body instanceof HTMLElement) body.scrollTop = scroll; };
  const travel = next === undefined ? undefined : (link: LinkEvent, party: SessionParty): void => { const got = next(docs, link, party); if (got.docs === null) { out(); state.banner = got.error; paint(); return; } if (link.autosave) saveTrip(link, party); canvas.remove(); document.querySelector("#hud")?.remove(); enterPlay(got.docs, scroll, undefined, next); };
  try { startMatch(docs, out, aim, travel); root.hidden = true; } catch (e) { canvas.remove(); throw e; }
}
async function saveStage(): Promise<boolean> {
  if (store === null || state.current === null) return false;
  const out = await stageCommit({ store, id: state.current, now: nowIso() }, state.files, state.rev);
  state.files = out.files; state.rev = out.rev; state.dirty = out.dirty; if (!out.ok) state.banner = out.message; else if (!state.readOnly) state.banner = null; return out.ok;
}
async function beginTest(aim?: AimAt & { readonly stageId?: string }, held?: SessionSave): Promise<void> {
  if (store === null || state.current === null) return;
  if (menuView() === "menu") {
    menuSet("none");
  }
  const stageId = aim?.stageId ?? (state.screen === "stage" ? state.stageId : null);
  if (stageId !== null && state.screen === "stage" && !await saveStage()) { paint(); return; }
  const body = document.querySelector(".body"), scroll = body instanceof HTMLElement ? body.scrollTop : 0;
  const launched = aim?.unitId === undefined ? undefined : { ...(aim.abilityId === undefined ? { unitId: aim.unitId } : { unitId: aim.unitId, abilityId: aim.abilityId }), ...(aim.aim === undefined ? {} : { aim: aim.aim }) };
  const got = await launchTest({ store, id: state.current, stored: state.files, next: state.files, rev: state.rev, from: stageId !== null && state.screen === "stage" ? "stage" : "project", ...(stageId !== null ? { stageId } : {}), ...(launched === undefined ? {} : { aim: launched }), ...(held === undefined ? {} : { resume: held }), now: nowIso(), start: (docs, at, next) => enterPlay(docs, scroll, at, next) });
  state.files = got.files; state.rev = got.rev;
  if (!got.ok) { const line = got.lines[0] ?? ""; const save = line.startsWith("Couldn't save") || line.startsWith("This project changed") || line.startsWith("Can't open"); const onStage = state.screen === "stage"; state.banner = onStage ? (got.lines.join(" ") || null) : save ? line : null; state.problems = onStage || save ? [] : got.lines; paint(); return; }
  if (held !== undefined) {
    const fresh = store === null || state.current === null ? null : await readAutosave(store, { projectId: state.current, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }), resumeNotes = fresh !== null && fresh.ok ? fresh.notes : [];
    const parts: string[] = []; if (resumeNotes.some((n) => n.code === "saveProjectMismatch") || (got.notes ?? []).some((n) => n.code === "saveProjectMismatch")) parts.push("the project changed"); if (resumeNotes.some((n) => n.code === "saveEngineMismatch") || (got.notes ?? []).some((n) => n.code === "saveEngineMismatch")) parts.push("TileEngine changed"); for (const n of [...resumeNotes, ...(got.notes ?? [])]) if (n.code === "saveRefDropped") parts.push(n.message === held.to ? `dropped the stage it was going to ${n.message}` : n.message === held.from ? `dropped the stage it came from ${n.message}` : `dropped unitId ${n.message}`); if (parts.length > 0) state.banner = `Continued. Since the save: ${parts.join("; ")}`; paint();
  }
  state.dirty = false; state.problems = [];
}
function aimAt(text: DocText, unit: string, ability: string | null): AimAt {
  if (ability === null) return { unitId: unit };
  const parsed = parseProject(text); let behaviour = "";
  if (parsed.ok) for (const [path, doc] of Object.entries(parsed.files)) if (path.startsWith("setups/") && typeof doc === "object" && doc !== null && !Array.isArray(doc) && "id" in doc && doc["id"] === ability && typeof doc["behaviourId"] === "string") behaviour = doc["behaviourId"];
  const aim = aimKind(behaviour);
  return { unitId: unit, abilityId: ability, ...(aim === undefined ? {} : { aim }) };
}
async function fromUrl(): Promise<void> {
  const params = new URLSearchParams(location.search), id = params.get("project");
  if (id === null || store === null) return;
  const stage = params.get("stage"), from = params.get("from") ?? "project", unit = params.get("unit"), ability = params.get("ability");
  const text = await readTree(store, prefix(id)), aim = unit === null ? undefined : aimAt(text, unit, ability);
  const got = await openSaved({ store, id, from, ...(stage === null ? {} : { stageId: stage }), ...(aim === undefined ? {} : { aim }), start: (docs, at, next) => enterPlay(docs, 0, at, next) });
  if (!got.ok) { state.screen = "missing"; state.banner = got.lines[0] ?? "Can't open this project"; state.problems = got.lines; paint(); return; }
  if (!landOn(id, got.files, stage)) return;
  state.current = id; state.files = got.files; state.rev = got.rev; state.readOnly = false; state.dirty = false; state.problems = []; bindRooms(id); bindUnits(id);
}
async function run(act: string): Promise<void> {
  if (state.stageId !== null && store !== null && state.current !== null && ((state.screen === "stage" && ((act.startsWith("r:") && (act === "r:open" || rulesOpen())) || (rulesOpen() && !unitEditing() && act.startsWith("k:")))) || (act === "undo" && state.undo === "rule"))) {
    const hit = await rulesAct(act === "undo" ? "r:undo" : act, state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "rule"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    paint(); return;
  }
  const unitUndo = act === "undo" && state.undo === "unit";
  if (((act.startsWith("l:") && state.screen === "stage") || (act === "undo" && state.undo === "level")) && store !== null && state.current !== null) {
    const hit = await levelsAct(act === "undo" ? "l:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "level"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    paint(); return;
  }
  if ((((act.startsWith("e:") || (fxOpen() && act.startsWith("k:"))) && state.screen === "stage") || (act === "undo" && state.undo === "effect")) && store !== null && state.current !== null) {
    const hit = await effectsAct(act === "undo" ? "e:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if (hit.toast !== undefined) { window.clearTimeout(timer); state.toast = hit.toast; state.undo = hit.toast === null ? null : "effect"; if (hit.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    paint(); return;
  }
  if ((act.startsWith("g:") || act.startsWith("u:") || act.startsWith("a:") || act.startsWith("k:") || act.startsWith("t:") || unitUndo) && state.screen === "stage" && store !== null && state.current !== null && templates !== null) {
    const hadBanner = state.banner !== null;
    const hit = await unitClick(unitUndo ? "u:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if ("toast" in hit) { window.clearTimeout(timer); state.toast = hit.toast ?? null; state.undo = state.toast === null ? null : "unit"; if (state.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    if (hit.play !== undefined) return beginTest({ unitId: hit.play.unitId, stageId: hit.play.stageId, ...(hit.play.abilityId === undefined ? {} : { abilityId: hit.play.abilityId }), ...(hit.play.aim === undefined ? {} : { aim: hit.play.aim }) });
    if (act.startsWith("u:stat:") && hit.banner === null && !hadBanner && typeof hit.shown === "string") {
      const key = act.split(":")[2] ?? "", span = /^[A-Za-z0-9_-]+$/.test(key) ? document.querySelector(`[data-val="${key}"]`) : null;
      if (span !== null) span.textContent = hit.shown;
      const sib = span?.nextElementSibling;
      if (sib instanceof HTMLElement && sib.tagName === "P" && sib.textContent === "Same as army") { const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn ghost"; btn.setAttribute("data-act", `u:reset:${key}`); btn.textContent = "Reset"; sib.replaceWith(btn); }
      return;
    }
    paint(); return;
  }
  if ((act.startsWith("r:") || (act === "undo" && state.undo === "room")) && state.screen === "stage" && store !== null && state.current !== null && templates !== null) {
    const hit = await roomClick(act === "undo" ? "r:undo" : act, { files: state.files, rev: state.rev, readOnly: state.readOnly, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes, empty: templates.empty });
    state.files = hit.files; state.rev = hit.rev; state.banner = hit.banner; state.dirty = hit.dirty;
    if ("toast" in hit) { window.clearTimeout(timer); state.toast = hit.toast ?? null; state.undo = state.toast === null ? null : "room"; if (state.toast !== null) timer = window.setTimeout(() => { state.toast = null; state.undo = null; if (state.screen === "stage") paint(); }, 6000); }
    const gone = !stageRows(state.files).some((row) => row.id === state.stageId);
    const next = hit.stageId ?? (gone ? stageRows(state.files)[0]?.id ?? null : null);
    if (next !== null) {
      state.stageId = next;
      bindStage(next, state.current);
      keepStage(next);
      history.pushState(null, "", `?project=${encodeURIComponent(state.current)}&stage=${encodeURIComponent(next)}&from=stage`);
    }
    if (hit.stageId !== null) {
      menuSet("none");
    }
    paint();
    return;
  }
  if (act.startsWith("m:") && state.screen === "stage") return menuAct(act.slice(2));
  if (act.startsWith("stage:") && state.screen === "stage" && !await saveStage()) {
    paint();
    return;
  }
  if (act.startsWith("stage:")) {
    menuSet("none");
    rulesShut();
    state.stageId = act.slice(6);
    bindStage(state.stageId, state.current ?? "");
    keepStage(state.stageId);
    state.screen = "stage";
    if (!state.readOnly) {
      state.banner = null;
    }
    if (state.current !== null) {
      history.pushState(null, "", `?project=${encodeURIComponent(state.current)}&stage=${encodeURIComponent(state.stageId)}&from=stage`);
    }
    paint();
    return;
  }
  if ((act === "b:open" || act === "b:close" || act.startsWith("b:del:")) && state.screen === "stage" && state.stageId !== null && store !== null && state.current !== null) {
    if (act === "b:close") hideArt(); else if (act === "b:open") { showArt(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); } else if (!state.readOnly) { if (!await saveStage()) setArtNote(state.banner ?? "Couldn't save."); else { const got = await dropLayer(store, state.current, state.files, state.rev, state.stageId, Number(act.slice(6)), nowIso()); if (!got.ok) setArtNote(got.line); else { state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); } } }
    paint(); return;
  }
  if (act.startsWith("s:") && state.screen === "stage" && state.stageId !== null && store !== null && state.current !== null) {
    const out = await stageClick(act, state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }, { store, id: state.current, now: nowIso(), bytes });
    state.files = out.files; state.rev = out.rev; state.banner = out.banner; state.dirty = out.dirty;
    if (out.then !== undefined) {
      for (const next of out.then) await run(next);
      return;
    }
    if (out.unitId !== undefined && !out.test) { openUnit(out.unitId); paint(); return; }
    if (out.test) return beginTest(out.unitId === undefined ? undefined : { unitId: out.unitId, ...(out.stageId === undefined ? {} : { stageId: out.stageId }) });
    if (out.leave) return leaveGame();
    paint();
    return;
  }
  if (act === "dismiss") { state.banner = null; paint(); return; } if (act === "new") { state.screen = "pick"; state.tpl = "demo"; state.banner = null; paint(); return; } if (act.startsWith("tpl:")) { state.tpl = act.endsWith("empty") ? "empty" : "demo"; paint(); return; }
  if (act === "toname") { state.screen = "name"; state.name = "My game"; state.banner = null; paint(); return; } if (act === "create") return create(); if (act === "back") { state.screen = "home"; state.banner = null; state.problems = []; await refresh(); paint(); return; } if (act === "trash") { state.screen = "trash"; paint(); return; }
  if (act === "budgets") return budgetsTap(paint);
  if (act.startsWith("open:")) forgetBuild();
  if (act === "build:share") return shareBuild();
  if (act === "build:done") return closeBuild();
  if (act.startsWith("open:")) return openId(act.slice(5)); if (act.startsWith("menu:")) { state.menu = act.slice(5); state.screen = "menu"; paint(); return; } if (act === "askrename") { state.name = state.rows.find((item) => item.id === state.menu)?.name ?? ""; state.screen = "rename"; state.banner = null; paint(); return; }
  if (act === "dore") return rename(); if (act === "duplicate") return copy(); if (act === "delete") return remove(); if (act.startsWith("restore:")) return restore(act.slice(8)); if (act === "undo") return restore(toastId); if (act === "save") return saveNow(); if (act === "test") return beginTest(); if (act === "build") return buildNow(); if (act === "continue" && resume !== null) return beginTest(undefined, resume); if (act === "fix") { state.problems = []; paint(); }
}
let built: BuildSheet = null;
let builtFile: File | null = null;
function download(file: File): void {
  const url = URL.createObjectURL(file), a = document.createElement("a");
  a.href = url; a.download = file.name; a.click(); URL.revokeObjectURL(url);
}
async function buildNow(): Promise<void> {
  if (store === null || state.current === null) return;
  if (!await saveStage()) {
    paint();
    return;
  }
  const id = state.current;
  built = null;
  building = "busy"; state.problems = []; paint();
  try {
    const got = await buildGame(store, id, async (path) => { const res = await fetch(new URL(path, playBase(import.meta.url))); if (!res.ok) throw new Error(`Can't build: ${path}`); return res.text(); });
    if (!got.ok) { state.banner = got.lines.join(" "); building = "idle"; paint(); return; }
    builtFile = new File([got.bytes as BlobPart], `${id}-game.zip`, { type: "application/zip" });
    download(builtFile);
    built = { mode: "ready", file: builtFile.name, share: navigator.canShare?.({ files: [builtFile] }) === true };
  } catch (e) { built = { mode: "error", reason: e instanceof Error ? e.message : "Can't build" }; }
  building = "idle"; paint();
}
async function shareBuild(): Promise<void> {
  if (builtFile === null || built === null || built.mode !== "ready") return;
  try {
    if (navigator.share === undefined) throw new Error("Couldn't share your game.");
    await navigator.share({ files: [builtFile], title: builtFile.name });
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError") return;
    built = { mode: "error", reason: e instanceof Error && e.message !== "" ? e.message : "Couldn't share your game." };
    paint();
  }
}
function forgetBuild(): void {
  built = null;
  builtFile = null;
}
function closeBuild(): void {
  forgetBuild();
  paint();
}
const pics: Record<"demo" | "empty", Record<string, Uint8Array>> = { demo: {}, empty: {} };
function mapPictures(id: string, files: DocText): void {
  if (store === null) return;
  void loadPictures(store, prefix(id), files).then((n) => (n > 0 && state.screen === "stage" ? paint() : undefined)).catch(fail);
}
/** A template picture, fetched as bytes (never as text). */
const bytesOf = async (path: string): Promise<Uint8Array> => {
  const got = await fetch(new URL(`../../${path}`, import.meta.url));
  if (!got.ok) return Promise.reject(new Error(`Can't open: ${path}`));
  return new Uint8Array(await got.arrayBuffer());
};
async function boot(): Promise<void> {
  paint();
  try { if (navigator.storage?.getDirectory === undefined) throw new Error(OPFS); store = makerStore(await navigator.storage.getDirectory()); } catch { state.screen = "fatal"; state.banner = OPFS; paint(); return; }
  try {
    const listed = await fetch(new URL("../../templates/files.json", import.meta.url)); if (!listed.ok) throw new Error("Can't open: templates/files.json"); const body = await listed.json() as { files?: unknown }; if (!Array.isArray(body.files)) throw new Error("Can't open: templates/files.json");
    const demo: Record<string, string> = {}, empty: Record<string, string> = {}; for (const path of body.files.filter((f) => typeof f !== "string" || !templatePicture(f))) { if (typeof path !== "string") throw new Error("Can't open: templates/files.json"); const got = await fetch(new URL(`../../${path}`, import.meta.url)); if (!got.ok) throw new Error(`Can't open: ${path}`); const text = await got.text(); if (path.endsWith("/setup.ability.json")) { const parsed = parseProject({ "setups/setup.ability.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberAbility(parsed.files["setups/setup.ability.json"]); continue; } if (path.endsWith("/setup.talk.json")) { const parsed = parseProject({ "setups/setup.talk.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberTalk(parsed.files["setups/setup.talk.json"]); continue; } if (path.endsWith("/setup.rule.json")) { const parsed = parseProject({ "setups/setup.rule.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberRule(parsed.files["setups/setup.rule.json"]); rememberLevels(parsed.files["setups/setup.rule.json"]); continue; } if (path.endsWith("/unit.json") && !path.includes(".tileproj/")) { const parsed = parseProject({ "units/unit.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberUnit(parsed.files["units/unit.json"]); continue; } (path.includes("/demo.tileproj/") ? demo : empty)[path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = text; }
    for (const path of body.files.filter((f): f is string => typeof f === "string" && templatePicture(f))) pics[path.includes("/demo.tileproj/") ? "demo" : "empty"][path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = await bytesOf(path);
    templates = { demo, empty }; await refresh(); state.screen = "home"; paint(); await fromUrl();
  } catch (e) { state.screen = "home"; say(e instanceof Error ? e.message : "Can't open: templates"); }
}
document.addEventListener("click", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; if (node !== null) go(node.getAttribute("data-act") ?? ""); });
let held: { act: string; t: number } | null = null;
document.addEventListener("pointerdown", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") ?? ""; held = act.startsWith("s:cell:") ? { act, t: ev.timeStamp } : null; });
document.addEventListener("pointerup", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") ?? ""; if (held !== null && held.act === act && ev.timeStamp - held.t >= 500) go(act); held = null; });
document.addEventListener("input", (ev) => { const node = ev.target; if (!(node instanceof HTMLInputElement)) return; if (node.hasAttribute("data-lvl")) { go(`l:set:${node.getAttribute("data-lvl") ?? ""}:${node.value}`); return; } if (node.hasAttribute("data-find")) { addFind(node.value); const q = node.value.toLowerCase(); for (const el of document.querySelectorAll("[data-add]")) if (el instanceof HTMLElement) el.hidden = q !== "" && !(el.getAttribute("data-add") ?? "").toLowerCase().includes(q); return; } if (node.hasAttribute("data-name")) state.name = node.value; if (node.hasAttribute("data-room")) roomLine(node.value); if (node.hasAttribute("data-unit")) unitLine(node.value); if (node.hasAttribute("data-knob")) { const key = node.getAttribute("data-knob") ?? ""; go(fxOpen() ? `e:set:${key}:${node.value}` : key === "unit_hp" || key === "unit_atk" ? `u:stat:${key}:${node.value}` : `a:set:${key}:${node.value}`); } if (node.hasAttribute("data-talk")) { const max = Number(node.getAttribute("data-max")), next = stageLine(node.value, max); if (node.value !== next) node.value = next; } });
document.addEventListener("change", (ev) => { const node = ev.target; if (node instanceof HTMLInputElement && node.hasAttribute("data-fxname")) { go(`e:name:${node.value}`); return; } if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-art")) return; const file = node.files?.[0]; node.value = ""; if (file === undefined) return; gate = gate.then(async () => { if (store === null || state.current === null || state.stageId === null || state.screen !== "stage" || state.readOnly) return; if (!await saveStage()) { setArtNote(state.banner ?? "Couldn't save."); paint(); return; } let raw: Uint8Array; try { raw = await uploadBytes(file); } catch (e) { setArtNote(`Couldn't add ${file.name}: ${e instanceof Error ? e.message : "read failed"}`); paint(); return; } const got = await addPicture(store, state.current, state.files, state.rev, state.stageId, nowIso(), file.name, raw); if (!got.ok) { setArtNote(got.line); paint(); return; } state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); paint(); }).catch(fail); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "hidden") return; if (state.screen === "stage") void saveStage().then(() => { if (state.screen === "stage") paint(); }); });
if (DEV) Object.assign(window, { __read: () => ({ ...state.files }), __write: (path: string, text: string) => { state.files = { ...state.files, [path]: text }; paint(); } }); // dev-only
void boot();
```

### `tools/maker/icons.ts` (edited)

The exact diff from `66ea746b`:

```diff
diff --git a/tools/maker/icons.ts b/tools/maker/icons.ts
index c93de4f..88dd789 100644
--- a/tools/maker/icons.ts
+++ b/tools/maker/icons.ts
@@ -6,6 +6,8 @@ const PATHS = {
   save: `<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>`,
   build: `<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/>`,
   rules: `<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>`,
+  paint: `<path d="M18 3l3 3-9 9-4 1 1-4z"/><path d="M4 21c2 0 3-1 3-3"/>`,
+  objects: `<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>`,
   image: `<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>`,
   grid: `<path d="M4 4h16v16H4zM4 10h16M4 15h16M10 4v16M15 4v16"/>`,
   units: `<circle cx="12" cy="7" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>`,
```

The whole file at `026e3918` (31 lines, git blob `88dd789f8b5755c4c74437938c6cf0f06df4bd14`, sha256 `b7b1f89ab9869c510535d1f5b524f4f21ea0dbe9770c5564af09d5650ef2434c`):

```ts
const PATHS = {
  play: `<path d="M8 5l11 7-11 7z" fill="currentColor"/>`,
  undo: `<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>`,
  more: `<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>`,
  back: `<path d="M15 6l-6 6 6 6"/>`,
  save: `<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>`,
  build: `<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/>`,
  rules: `<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>`,
  paint: `<path d="M18 3l3 3-9 9-4 1 1-4z"/><path d="M4 21c2 0 3-1 3-3"/>`,
  objects: `<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>`,
  image: `<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>`,
  grid: `<path d="M4 4h16v16H4zM4 10h16M4 15h16M10 4v16M15 4v16"/>`,
  units: `<circle cx="12" cy="7" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>`,
  stages: `<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>`,
  effects: `<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>`,
  levels: `<path d="M12 3l2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.8z"/>`,
  edit: `<path d="M4 20h4L19 9l-4-4L4 16z"/>`,
  plus: `<path d="M12 5v14M5 12h14"/>`,
  resize: `<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>`,
  budgets: `<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>`,
  menu: `<path d="M4 7h16M4 12h16M4 17h16"/>`,
  down: `<path d="M7 10l5 5 5-5"/>`,
  close: `<path d="M6 6l12 12M18 6L6 18"/>`,
  chevron: `<path d="M9 6l6 6-6 6"/>`,
  check: `<path d="M5 12l5 5 9-10"/>`,
  games: `<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>`,
} as const;
export type IconName = keyof typeof PATHS;
export const ICON_NAMES = Object.keys(PATHS) as readonly IconName[];
export const icon = (name: IconName): string => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${PATHS[name]}</svg>`;
export const thumb = (name: IconName): string => `<span class="thumb">${icon(name)}</span>`;
```

### `tools/maker/stage.ts` (edited)

The exact diff from `66ea746b`:

```diff
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index dce4d28..fca6397 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -9,26 +9,27 @@ import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
 import { canUndo, pop, push } from "../../src/editor/stage/undo.ts";
 import type { ProjectFiles } from "../../src/project/load/types.ts";
 import { parseProject } from "./project-files.ts";
-import { rulesSheet } from "./rules-panel.ts";
+import { rulesOpen, rulesSheet } from "./rules-panel.ts";
 import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
 import { commitWrites, readTree, type MakerStore } from "./store.ts";
 import { icon } from "./icons.ts";
 import { cellPictures } from "./map-pictures.ts";
 import { seg } from "./widgets.ts";
+import { aimOf, moreSheet, objectsSheet, paintSheet, toolBar, toolOf, type LinkKind, type Tool } from "./tool-bar.ts";
 type Obj = Record<string, unknown>;
 type Cell = { readonly c: number; readonly r: number };
 type Mark = { readonly c: number; readonly r: number; readonly letter: string; readonly pill: string; readonly name: string; readonly list: PlaceList; readonly index: number; readonly id: string; readonly n: number };
 type Spot = { list: PlaceList; index: number; name: string };
 export type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly banner: string | null; readonly dirty: boolean };
-export type StageOut = Host & { readonly leave: boolean; readonly test: boolean; readonly unitId?: string; readonly stageId?: string };
+export type StageOut = Host & { readonly leave: boolean; readonly test: boolean; readonly then?: readonly string[]; readonly unitId?: string; readonly stageId?: string };
 export type Io = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes?: () => Uint8Array };
 export type Saved = { readonly ok: true; readonly files: DocText; readonly rev: number; readonly dirty: boolean } | { readonly ok: false; readonly error: "writeFailed" | "staleRev" | "readOnly"; readonly message: string; readonly files: DocText; readonly rev: number; readonly dirty: true };
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
 const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; link: "stairs" | "door" | "gate" | null };
-const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null });
+type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null };
+const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
 export function bindStage(id: string, project: string): void { if (sess.id !== id || sess.project !== project) sess = blank(id, project); }
 export const dropUndo = (): void => { sess.stack = []; };
@@ -97,6 +98,21 @@ function bundle(files: DocText, stageId: string): { readonly parsed: ProjectFile
   const slice = parsed.files["catalogue/slice.json"]; if (!isObj(slice)) return { error: "Can't open: catalogue/slice.json" };
   sess.path = map.path; sess.stagePath = stage.path; return { parsed: parsed.files, stage: stage.doc, map: sess.draft ?? (structuredClone(map.doc) as Obj), slice };
 }
+type Got = Exclude<ReturnType<typeof bundle>, { readonly error: string }>;
+function linkable(got: Got, placed: readonly Mark[], cell: Cell): boolean {
+  const link = linkOn(got.stage, cell.c, cell.r);
+  const typed = link !== null && (link["type"] === "stairs" || link["type"] === "door" || link["type"] === "gate");
+  return !typed && !placed.some((item) => same(item, cell)) && !closedType(got.slice, tileId(got.map, cell.c, cell.r));
+}
+function toolHtml(got: Got, host: Host, others: boolean): string {
+  if (sess.tool === "paint") {
+    const chips = sheetRows(got.slice, false).map((row) => ({ id: row.id, label: row.label, tone: tone(row.id) }));
+    return paintSheet(chips, sess.painting, sess.label);
+  }
+  if (sess.tool === "objects") return objectsSheet(sess.aim, others);
+  if (sess.tool !== "more") return "";
+  return moreSheet({ gridOn: sess.gridOn, size: `${String(got.map["cols"])}×${String(got.map["rows"])}`, readOnly: host.readOnly });
+}
 function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
 function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles): string {
   const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
@@ -147,23 +163,22 @@ export function stageScreen(stageId: string, host: Host): string {
   const code = host.banner !== null && host.banner.startsWith("Couldn't save") ? "writeFailed" : host.banner !== null && host.banner.startsWith("This project changed") ? "staleRev" : "";
   const banner = host.banner === null ? "" : `<p class="banner bad" role="alert"${code === "" ? "" : ` data-error="${code}"`}>${esc(host.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`;
   const dot = host.dirty || sess.draft !== null ? `<span class="dot" aria-label="Unsaved"></span>` : "";
-  const start = host.readOnly ? "" : `<button type="button" class="btn danger" data-act="s:fresh">Start new</button>`;
-  const bar = `<header class="topbar wrap"><button type="button" class="btn icon bare" data-act="m:menu" aria-label="Game menu">${icon("menu")}</button><h1><button type="button" class="switch" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button></h1><button type="button" class="btn ghost" data-act="s:view">${icon("grid")}View</button><button type="button" class="btn ghost" data-act="b:open">${icon("image")}Background</button><button type="button" class="btn ghost" data-act="r:open">${icon("rules")}Rules</button>${start}<button type="button" class="btn primary" data-act="s:test">${icon("play")}Test</button></header>`;
+  const bar = `<header class="topbar wrap"><button type="button" class="btn icon bare" data-act="m:menu" aria-label="Game menu">${icon("menu")}</button><h1><button type="button" class="switch" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button></h1><button type="button" class="btn primary" data-act="s:test">${icon("play")}Test</button></header>`;
   const cell = sess.sheet, mark = cell === null ? null : placed.find((item) => same(item, cell)) ?? null;
   const names = stageRows(host.files), linked = mark === null && cell !== null ? linkOn(got.stage, cell.c, cell.r) : null, linkType = linked !== null && (linked["type"] === "stairs" || linked["type"] === "door" || linked["type"] === "gate") ? linked["type"] : null;
   const rows = sheetRows(got.slice, mark !== null);
   const group = (title: SheetRow["group"]): string => { const mine = rows.filter((row) => row.group === title); return mine.length === 0 || cell === null ? "" : `<p class="sub">${title}</p>${mine.map((row) => `<button type="button" class="pick" data-act="s:type:${esc(row.id)}" aria-pressed="${tileId(got.map, cell.c, cell.r) === row.id ? "true" : "false"}">${esc(row.label)}</button>`).join("")}`; };
   const stood = linkType !== null ? `${seg("Autosave here", linked?.["autosave"] === true, "s:autosave")}<button type="button" class="btn danger" data-act="s:unlink">Remove link</button>` : mark === null ? "" : `${unitButtons(mark.pill === "NPC", mark.id !== "" && stageFor(got.parsed, mark.id) !== null)}`;
-  const place = linkType === null && mark === null && cell !== null && !closedType(got.slice, tileId(got.map, cell.c, cell.r)) ? placeButtons(placeRows(got.stage)) : "";
+  const place = cell !== null && linkable(got, placed, cell) ? placeButtons(placeRows(got.stage)) : "";
   const linkBtns = place !== "" && names.some((row) => row.id !== stageId) ? `<p class="sub">Link</p>${(["stairs", "door", "gate"] as const).map((type) => `<button type="button" class="btn ghost" data-act="s:link:${type}">${LINK_LABEL[type]}</button>`).join("")}` : "";
   const title = linkType !== null ? `${esc(LINK_LABEL[linkType])} to ${esc(typeof linked?.["to"] === "string" ? names.find((row) => row.id === linked["to"])?.name ?? "Stage" : "")}` : mark === null ? "Add here" : `${esc(mark.name)} · ${esc(teamOf(mark.pill))}`;
   const where = mark === null && cell !== null ? `<p class="sub">Tile ${cell.c},${cell.r}</p>` : "";
-  const sheet = host.readOnly || cell === null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
+  const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
   const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
   const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
   const noted = sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
   const painting = sess.painting === null ? "" : `<div class="chip" role="status"><span>Painting ${esc(sess.label)} · Tap more tiles</span><button type="button" class="btn ghost" data-act="s:done">Done</button></div>`;
-  const chip = `${painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${noted}`;
+  const chip = `${sess.tool === "paint" ? "" : painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${noted}`;
   const dock = chip === "" ? "" : `<div class="dock">${chip}</div>`;
   const info = infoText(got.stage, chosen(got.parsed, got.stage).length).map((line) => `<p class="sub">${esc(line)}</p>`).join("");
   const who = sess.ask === null ? "" : askName(got.parsed, got.stage, sess.ask);
@@ -171,16 +186,49 @@ export function stageScreen(stageId: string, host: Host): string {
   const pick = sess.pick === null ? "" : unitPicker(unitChoices(got.parsed));
   const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
   const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
-  const undo = host.readOnly || over !== "" || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
-  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed)}</div>${undo}${dock}${over}`;
+  const undo = host.readOnly || over !== "" || sess.tool !== null || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
+  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed)}</div>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
 }
 function kept(host: Host): StageOut { return { ...host, leave: false, test: false }; }
+async function pickTool(next: Tool | null, stageId: string, host: Host, io: Io): Promise<StageOut> {
+  if (next === null) return kept(host);
+  if (host.readOnly && (next === "paint" || next === "objects")) return kept(host);
+  sess.tool = next === sess.tool || next === "rules" ? null : next;
+  sess.aim = null;
+  sess.sheet = null;
+  sess.note = null;
+  const out = sess.painting === null ? kept(host) : await stageClick("s:done", stageId, host, io);
+  return next === "rules" ? { ...out, then: ["r:open"] } : out;
+}
+function moreRow(name: string, stageId: string, host: Host): StageOut {
+  sess.tool = null;
+  const got = bundle(host.files, stageId);
+  const mapId = "error" in got ? "" : String(got.stage["mapRef"]);
+  const rows: Record<string, readonly string[]> = { art: ["b:open"], view: ["s:view"], fresh: ["s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
+  const then = rows[name];
+  return then === undefined ? kept(host) : { ...kept(host), then };
+}
+function aimTool(got: Got, placed: readonly Mark[], cell: Cell, host: Host): StageOut {
+  if (sess.tool !== "objects" || sess.aim === null) return kept(host);
+  sess.sel = cell;
+  if (!linkable(got, placed, cell)) {
+    sess.note = "Can't link here";
+    return kept(host);
+  }
+  sess.note = null;
+  sess.sheet = cell;
+  sess.link = sess.aim;
+  sess.aim = null;
+  return kept(host);
+}
 export async function stageClick(act: string, stageId: string, host: Host, io: Io): Promise<StageOut> {
   if (act === "s:back") { if (host.readOnly || sess.draft === null) return { ...host, leave: true, test: false }; const saved = await writeMap(io, host.files, host.rev, sess.draft); return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: host.readOnly ? host.banner : null, leave: true, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false }; }
   if (act === "s:test") return { ...host, leave: false, test: true };
   if (act === "s:close") { sess.sheet = null; sess.view = false; sess.confirm = false; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null; return kept(host); }
   if (act === "s:view") { sess.view = true; sess.sheet = null; sess.confirm = false; return kept(host); }
   if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
+  if (act.startsWith("s:tool:")) return pickTool(toolOf(act.slice(7)), stageId, host, io);
+  if (act.startsWith("s:more:")) return moreRow(act.slice(7), stageId, host);
   if (host.readOnly) return kept(host);
   const got = bundle(host.files, stageId); if ("error" in got) return { ...host, banner: got.error, leave: false, test: false };
   const placed = marks(got.parsed, got.stage);
@@ -228,11 +276,28 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
       const busy = placed.some((item) => same(item, cell));
       if (busy && closedType(got.slice, sess.painting)) { sess.note = "A unit stands here"; sess.sel = cell; return { ...kept(host), dirty: true }; }
       const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
+      if (sess.draft === null) {
+        sess.stack = push(sess.stack, structuredClone(map) as Obj);
+      }
       sess.draft = paintCells(map, [cell], sess.painting); sess.note = null; sess.sel = cell; sess.sheet = null;
       return { ...host, dirty: true, leave: false, test: false };
     }
+    if (sess.tool !== null) return aimTool(got, placed, cell, host);
     sess.sheet = cell; sess.sel = cell; sess.view = false; sess.confirm = false; return kept(host);
   }
+  if (act.startsWith("s:paint:") && sess.tool === "paint") {
+    const row = sheetRows(got.slice, false).find((item) => item.id === act.slice(8));
+    if (row === undefined) return kept(host);
+    sess.painting = row.id;
+    sess.label = row.label;
+    sess.note = null;
+    return kept(host);
+  }
+  if (act.startsWith("s:aim:") && sess.tool === "objects" && stageRows(host.files).some((row) => row.id !== stageId)) {
+    sess.aim = aimOf(act.slice(6));
+    sess.note = null;
+    return kept(host);
+  }
   if (act.startsWith("s:type:")) {
     const id = act.slice(7), rows = sheetRows(got.slice, sess.sheet !== null && placed.some((item) => sess.sheet !== null && same(item, sess.sheet))), row = rows.find((item) => item.id === id);
     if (row === undefined || sess.sheet === null) return kept(host);
```

The whole file at `026e3918` (342 lines, git blob `fca63979391bb5b2617bad35eb622881e04e70ef`, sha256 `833463900b432bbb85a8f202758b3d44d0c50831e812f84203b06ac9c852b897`):

```ts
import { badge, stageFor } from "../../src/editor/unit/panel.ts";
import { prefix, ulid, type DocText } from "../../src/editor/project/home.ts";
import { planSave } from "../../src/editor/project/save.ts";
import { paintCells, startNew } from "../../src/editor/stage/paint.ts";
import { addEnemy, addNeutral, addSpawn, attachTalk, infoText, moveEntry, placeRows, refuse, removeEntry, standHere, type PlaceList } from "../../src/editor/stage/place.ts";
import { addLink, linkOn, removeLink, setAutosave } from "../../src/editor/stage/links.ts";
import { closedType, sheetRows, typeLabel, type SheetRow } from "../../src/editor/stage/sheet.ts";
import { fillTalk, talkKnobs, talkLimit } from "../../src/editor/stage/talk.ts";
import { canUndo, pop, push } from "../../src/editor/stage/undo.ts";
import type { ProjectFiles } from "../../src/project/load/types.ts";
import { parseProject } from "./project-files.ts";
import { rulesOpen, rulesSheet } from "./rules-panel.ts";
import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
import { commitWrites, readTree, type MakerStore } from "./store.ts";
import { icon } from "./icons.ts";
import { cellPictures } from "./map-pictures.ts";
import { seg } from "./widgets.ts";
import { aimOf, moreSheet, objectsSheet, paintSheet, toolBar, toolOf, type LinkKind, type Tool } from "./tool-bar.ts";
type Obj = Record<string, unknown>;
type Cell = { readonly c: number; readonly r: number };
type Mark = { readonly c: number; readonly r: number; readonly letter: string; readonly pill: string; readonly name: string; readonly list: PlaceList; readonly index: number; readonly id: string; readonly n: number };
type Spot = { list: PlaceList; index: number; name: string };
export type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly banner: string | null; readonly dirty: boolean };
export type StageOut = Host & { readonly leave: boolean; readonly test: boolean; readonly then?: readonly string[]; readonly unitId?: string; readonly stageId?: string };
export type Io = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes?: () => Uint8Array };
export type Saved = { readonly ok: true; readonly files: DocText; readonly rev: number; readonly dirty: boolean } | { readonly ok: false; readonly error: "writeFailed" | "staleRev" | "readOnly"; readonly message: string; readonly files: DocText; readonly rev: number; readonly dirty: true };
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
const amp = String.fromCharCode(38);
const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null };
const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null });
let sess: Sess = blank("", ""), skeleton: Obj | null = null;
export function bindStage(id: string, project: string): void { if (sess.id !== id || sess.project !== project) sess = blank(id, project); }
export const dropUndo = (): void => { sess.stack = []; };
export function rememberTalk(doc: unknown): void { if (isObj(doc)) skeleton = doc; }
export function stageLine(value: string, max: number): string { const next = Number.isInteger(max) && max >= 0 ? [...value].slice(0, max).join("") : value; sess.line = next; return next; }
function same(a: Cell, b: Cell): boolean { return a.c === b.c && a.r === b.r; }
function docAt(files: ProjectFiles, folder: string, id: string): { readonly path: string; readonly doc: Obj } | null {
  for (const [path, doc] of Object.entries(files)) if (path.startsWith(`${folder}/`) && isObj(doc) && doc["id"] === id) return { path, doc };
  return null;
}
function chosen(files: ProjectFiles, stage: Obj): readonly string[] {
  const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {}, gear = isObj(stage["loadout"]) ? stage["loadout"] : isObj(project["loadout"]) ? project["loadout"] : {};
  const ids = [...list(gear["required"]), ...list(gear["roster"])].filter((id): id is string => typeof id === "string"), out: string[] = [];
  for (const id of ids) if (!out.includes(id)) out.push(id);
  const cap = Math.min(typeof gear["size"] === "number" ? gear["size"] : out.length, list(stage["playerSpawns"]).length);
  return out.slice(0, cap);
}
function marks(files: ProjectFiles, stage: Obj): readonly Mark[] {
  const names = new Map<string, string>(), counts = new Map<string, number>();
  for (const [path, doc] of Object.entries(files)) if (path.startsWith("units/") && isObj(doc) && typeof doc["id"] === "string") { names.set(doc["id"], typeof doc["name"] === "string" ? doc["name"] : "Unit"); counts.set(doc["id"], badge(doc)); }
  const face = (id: string | undefined): { letter: string; name: string; id: string; n: number } => { const name = id === undefined ? "Unit" : names.get(id) ?? "Unit"; return { letter: name.slice(0, 1), name, id: id ?? "", n: id === undefined ? 0 : counts.get(id) ?? 0 }; };
  const out: Mark[] = [], team = chosen(files, stage);
  list(stage["playerSpawns"]).forEach((entry, i) => { if (!isObj(entry) || typeof entry["c"] !== "number" || typeof entry["r"] !== "number") return; const who = face(team[i]); out.push({ c: entry["c"], r: entry["r"], letter: who.letter, pill: "You", name: who.name, list: "spawn", index: i, id: who.id, n: who.n }); });
  const pill = (entry: Obj, foe: boolean): string => { if (foe) return "Enemy"; const side = entry["side"]; return side === "player" ? "You" : typeof side === "string" && side !== "" && side !== "neutral" ? "Enemy" : "NPC"; };
  const put = (entry: unknown, foe: boolean, listName: PlaceList, index: number): void => { if (!isObj(entry) || !isObj(entry["at"]) || typeof entry["at"]["c"] !== "number" || typeof entry["at"]["r"] !== "number") return; const who = face(typeof entry["unitId"] === "string" ? entry["unitId"] : undefined); out.push({ c: entry["at"]["c"], r: entry["at"]["r"], letter: who.letter, pill: pill(entry, foe), name: who.name, list: listName, index, id: who.id, n: who.n }); };
  list(stage["neutrals"]).forEach((entry, i) => put(entry, false, "npc", i));
  const pool = stage["enemyPool"]; if (isObj(pool) && pool["mode"] === "fixed") list(pool["entries"]).forEach((entry, i) => put(entry, true, "enemy", i));
  return out;
}
function tileId(map: Obj, c: number, r: number): string {
  const cols = typeof map["cols"] === "number" ? map["cols"] : 0, logic = isObj(map["logic"]) ? map["logic"] : {}, terrain = Array.isArray(logic["terrain"]) ? logic["terrain"] : [], palette = isObj(logic["palette"]) ? logic["palette"] : {}, value = terrain[r * cols + c], id = typeof value === "number" ? palette[String(value)] : undefined;
  return typeof id === "string" ? id : "floor";
}
function live(files: DocText): Obj | null {
  if (sess.draft !== null) return sess.draft; if (sess.path === null) return null; const parsed = parseProject(files); if (!parsed.ok) return null; const doc = parsed.files[sess.path]; return isObj(doc) ? structuredClone(doc) as Obj : null;
}
async function writeMap(io: Io, files: DocText, rev: number, map: Obj): Promise<Saved> {
  if (sess.path === null) return { ok: false, error: "writeFailed", message: "Can't open this stage", files, rev, dirty: true };
  const next = { ...files, [sess.path]: JSON.stringify(map) }, plan = planSave(files, next, rev, io.now);
  if (!plan.ok) return { ok: false, error: plan.error, message: plan.message, files, rev, dirty: true };
  const wrote = await commitWrites(io.store, prefix(io.id), plan.writes);
  if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
  const same = sess.draft === map; if (same) { sess.draft = null; sess.painting = null; sess.label = ""; sess.note = null; }
  return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev, dirty: !same };
}
async function writeParts(io: Io, files: DocText, rev: number, parts: Readonly<Record<string, Obj>>): Promise<Saved> {
  const next = { ...files }; for (const [path, doc] of Object.entries(parts)) next[path] = JSON.stringify(doc);
  const plan = planSave(files, next, rev, io.now);
  if (!plan.ok) return { ok: false, error: plan.error, message: plan.message, files, rev, dirty: true };
  const wrote = await commitWrites(io.store, prefix(io.id), plan.writes);
  if (!wrote.ok) return { ok: false, error: "writeFailed", message: wrote.message, files, rev, dirty: true };
  return { ok: true, files: await readTree(io.store, prefix(io.id)), rev: plan.writes.length > 0 ? rev + 1 : rev, dirty: false };
}
async function saveDocs(io: Io, host: Host, parts: Readonly<Record<string, Obj>>): Promise<StageOut> {
  const saved = await writeParts(io, host.files, host.rev, parts);
  return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: false, banner: null, leave: false, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false };
}
export async function stageCommit(io: Io, files: DocText, rev: number): Promise<Saved> {
  return sess.draft === null ? { ok: true, files, rev, dirty: false } : writeMap(io, files, rev, sess.draft);
}
function bundle(files: DocText, stageId: string): { readonly parsed: ProjectFiles; readonly stage: Obj; readonly map: Obj; readonly slice: Obj } | { readonly error: string } {
  const parsed = parseProject(files); if (!parsed.ok) return { error: parsed.message };
  const stage = docAt(parsed.files, "stages", stageId); if (stage === null) return { error: "Can't open this stage" };
  const ref = stage.doc["mapRef"]; if (typeof ref !== "string") return { error: "Can't open this stage" };
  const map = docAt(parsed.files, "maps", ref); if (map === null) return { error: "Can't open this map" };
  const slice = parsed.files["catalogue/slice.json"]; if (!isObj(slice)) return { error: "Can't open: catalogue/slice.json" };
  sess.path = map.path; sess.stagePath = stage.path; return { parsed: parsed.files, stage: stage.doc, map: sess.draft ?? (structuredClone(map.doc) as Obj), slice };
}
type Got = Exclude<ReturnType<typeof bundle>, { readonly error: string }>;
function linkable(got: Got, placed: readonly Mark[], cell: Cell): boolean {
  const link = linkOn(got.stage, cell.c, cell.r);
  const typed = link !== null && (link["type"] === "stairs" || link["type"] === "door" || link["type"] === "gate");
  return !typed && !placed.some((item) => same(item, cell)) && !closedType(got.slice, tileId(got.map, cell.c, cell.r));
}
function toolHtml(got: Got, host: Host, others: boolean): string {
  if (sess.tool === "paint") {
    const chips = sheetRows(got.slice, false).map((row) => ({ id: row.id, label: row.label, tone: tone(row.id) }));
    return paintSheet(chips, sess.painting, sess.label);
  }
  if (sess.tool === "objects") return objectsSheet(sess.aim, others);
  if (sess.tool !== "more") return "";
  return moreSheet({ gridOn: sess.gridOn, size: `${String(got.map["cols"])}×${String(got.map["rows"])}`, readOnly: host.readOnly });
}
function tone(id: string): string { return id === "floor" || id === "water" ? id : id === "wall-block" ? "wall" : "other"; }
function cellsHtml(map: Obj, slice: Obj, stage: Obj, placed: readonly Mark[], sel: Cell | null, files: ProjectFiles): string {
  const cols = typeof map["cols"] === "number" ? map["cols"] : 0, rows = typeof map["rows"] === "number" ? map["rows"] : 0;
  let html = `<div class="grid${sess.gridOn ? "" : " off"}" style="grid-template-columns:repeat(${cols},48px)">`;
  for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
    const id = tileId(map, c, r), label = typeLabel(slice, id), mark = placed.find((item) => item.c === c && item.r === r) ?? null;
    const hit = list(stage["links"]).find((link) => isObj(link) && isObj(link["at"]) && link["at"]["c"] === c && link["at"]["r"] === r), word = isObj(hit) && hit["type"] === "stairs" ? "Stairs" : isObj(hit) && hit["type"] === "door" ? "Door" : isObj(hit) && hit["type"] === "gate" ? "Gate" : "", glyph = word === "Stairs" ? "S↗" : word === "Door" ? "D↗" : word === "Gate" ? "G↗" : "", text = glyph !== "" && mark === null ? glyph : mark !== null || label.length > 5 ? label.slice(0, 1) : label, on = sel !== null && sel.c === c && sel.r === r ? " on" : "";
    const who = mark === null ? "" : `<span class="who">${esc(mark.letter)}</span><span class="pill">${esc(mark.pill)}</span>`;
    const star = mark !== null && mark.n >= 1 ? `<span class="star">✦${mark.n}</span>` : "";
    html += `<button type="button" class="cell t-${tone(id)}${on}" data-act="s:cell:${c},${r}" data-tile="${esc(id)}" aria-label="${esc(label)}${mark === null ? "" : `, ${mark.name}, ${mark.pill}`}${word === "" ? "" : `, ${word}`}">${cellPictures(files, map, c, r, mark === null ? null : mark.id)}<span>${esc(text)}</span>${who}${star}</button>`;
  }
  return `${html}</div>`;
}
export function stageRows(files: DocText): { readonly id: string; readonly name: string }[] {
  const parsed = parseProject(files); if (!parsed.ok) return [];
  const root = parsed.files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : {};
  return list(project["stages"]).flatMap((id) => { if (typeof id !== "string") return []; const stage = docAt(parsed.files, "stages", id); return stage === null ? [] : [{ id, name: typeof stage.doc["name"] === "string" ? stage.doc["name"] : id }]; });
}
function unitChoices(files: ProjectFiles): { readonly id: string; readonly name: string }[] {
  const out: { id: string; name: string }[] = [];
  for (const [path, doc] of Object.entries(files)) if (path.startsWith("units/") && isObj(doc) && typeof doc["id"] === "string") out.push({ id: doc["id"], name: typeof doc["name"] === "string" ? doc["name"] : "Unit" });
  return out;
}
function lineOf(files: ProjectFiles, stage: Obj, index: number): string {
  const entry = list(stage["neutrals"])[index]; if (!isObj(entry)) return "";
  for (const id of list(entry["setupIds"])) if (typeof id === "string") for (const [path, doc] of Object.entries(files)) {
    if (!path.startsWith("setups/") || !isObj(doc) || doc["id"] !== id || !isObj(doc["answers"])) continue;
    const line = doc["answers"]["line"]; if (isObj(line) && typeof line["value"] === "string") return line["value"];
  }
  return "";
}
function askName(files: ProjectFiles, stage: Obj, index: number): string {
  const entry = list(stage["neutrals"])[index], id = isObj(entry) && typeof entry["unitId"] === "string" ? entry["unitId"] : "";
  return unitChoices(files).find((unit) => unit.id === id)?.name ?? "Unit";
}
const teamOf = (pill: string): string => pill === "You" ? "Your team" : pill === "Enemy" ? "Enemy" : "NPC";
async function commitStage(io: Io, host: Host, stage: Obj, prior: Obj, extra: Readonly<Record<string, Obj>> = {}): Promise<StageOut> {
  if (sess.stagePath === null) return { ...host, banner: "Can't open this stage", leave: false, test: false };
  const prev = sess.stack; sess.stack = push(prev, { stage: structuredClone(prior) });
  const out = await saveDocs(io, host, { [sess.stagePath]: stage, ...extra }); if (out.banner !== null) sess.stack = prev; return out;
}
export function stageScreen(stageId: string, host: Host): string {
  const got = bundle(host.files, stageId);
  if ("error" in got) return `<header class="topbar"><button type="button" class="btn ghost" data-act="s:back">${icon("back")}Back</button><h1>Stage</h1></header><div class="body"><p class="banner bad" role="alert">${esc(got.error)}</p></div>`;
  const name = typeof got.stage["name"] === "string" ? got.stage["name"] : "Stage", placed = marks(got.parsed, got.stage);
  let users = 0; for (const [path, doc] of Object.entries(got.parsed)) if (path.startsWith("stages/") && isObj(doc) && doc["mapRef"] === got.stage["mapRef"]) users += 1;
  const note = users > 1 ? `<p class="sub">This map is used by ${users} stages. Painting changes all of them.</p>` : "";
  const code = host.banner !== null && host.banner.startsWith("Couldn't save") ? "writeFailed" : host.banner !== null && host.banner.startsWith("This project changed") ? "staleRev" : "";
  const banner = host.banner === null ? "" : `<p class="banner bad" role="alert"${code === "" ? "" : ` data-error="${code}"`}>${esc(host.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`;
  const dot = host.dirty || sess.draft !== null ? `<span class="dot" aria-label="Unsaved"></span>` : "";
  const bar = `<header class="topbar wrap"><button type="button" class="btn icon bare" data-act="m:menu" aria-label="Game menu">${icon("menu")}</button><h1><button type="button" class="switch" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button></h1><button type="button" class="btn primary" data-act="s:test">${icon("play")}Test</button></header>`;
  const cell = sess.sheet, mark = cell === null ? null : placed.find((item) => same(item, cell)) ?? null;
  const names = stageRows(host.files), linked = mark === null && cell !== null ? linkOn(got.stage, cell.c, cell.r) : null, linkType = linked !== null && (linked["type"] === "stairs" || linked["type"] === "door" || linked["type"] === "gate") ? linked["type"] : null;
  const rows = sheetRows(got.slice, mark !== null);
  const group = (title: SheetRow["group"]): string => { const mine = rows.filter((row) => row.group === title); return mine.length === 0 || cell === null ? "" : `<p class="sub">${title}</p>${mine.map((row) => `<button type="button" class="pick" data-act="s:type:${esc(row.id)}" aria-pressed="${tileId(got.map, cell.c, cell.r) === row.id ? "true" : "false"}">${esc(row.label)}</button>`).join("")}`; };
  const stood = linkType !== null ? `${seg("Autosave here", linked?.["autosave"] === true, "s:autosave")}<button type="button" class="btn danger" data-act="s:unlink">Remove link</button>` : mark === null ? "" : `${unitButtons(mark.pill === "NPC", mark.id !== "" && stageFor(got.parsed, mark.id) !== null)}`;
  const place = cell !== null && linkable(got, placed, cell) ? placeButtons(placeRows(got.stage)) : "";
  const linkBtns = place !== "" && names.some((row) => row.id !== stageId) ? `<p class="sub">Link</p>${(["stairs", "door", "gate"] as const).map((type) => `<button type="button" class="btn ghost" data-act="s:link:${type}">${LINK_LABEL[type]}</button>`).join("")}` : "";
  const title = linkType !== null ? `${esc(LINK_LABEL[linkType])} to ${esc(typeof linked?.["to"] === "string" ? names.find((row) => row.id === linked["to"])?.name ?? "Stage" : "")}` : mark === null ? "Add here" : `${esc(mark.name)} · ${esc(teamOf(mark.pill))}`;
  const where = mark === null && cell !== null ? `<p class="sub">Tile ${cell.c},${cell.r}</p>` : "";
  const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
  const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
  const confirm = !host.readOnly && sess.confirm ? `<div class="scrim"><div class="sheet" role="dialog"><h2>Start new</h2><p>Every tile goes back to Floor, and every NPC and enemy is removed. Your team's start tiles stay. You can Undo this.</p><button type="button" class="btn danger" data-act="s:fresh-go">Start new</button><button type="button" class="btn ghost" data-act="s:close">Cancel</button></div></div>` : "";
  const noted = sess.note === null ? "" : `<p class="sub">${esc(sess.note)}</p>`;
  const painting = sess.painting === null ? "" : `<div class="chip" role="status"><span>Painting ${esc(sess.label)} · Tap more tiles</span><button type="button" class="btn ghost" data-act="s:done">Done</button></div>`;
  const chip = `${sess.tool === "paint" ? "" : painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${noted}`;
  const dock = chip === "" ? "" : `<div class="dock">${chip}</div>`;
  const info = infoText(got.stage, chosen(got.parsed, got.stage).length).map((line) => `<p class="sub">${esc(line)}</p>`).join("");
  const who = sess.ask === null ? "" : askName(got.parsed, got.stage, sess.ask);
  const ask = sess.ask === null ? "" : sess.talking ? talkSheet(who, talkLimit(got.slice), sess.line) : askSheet(who);
  const pick = sess.pick === null ? "" : unitPicker(unitChoices(got.parsed));
  const goes = sess.link === null ? "" : goesSheet(LINK_LABEL[sess.link], names.filter((row) => row.id !== stageId));
  const over = `${sheet}${goes}${pick}${ask}${view}${confirm}${rulesSheet(host.files, stageId, host.readOnly)}`;
  const undo = host.readOnly || over !== "" || sess.tool !== null || !canUndo(sess.stack) ? "" : `<div class="float"><button type="button" class="undo-chip" data-act="s:undo"><span>${icon("undo")}Undo</span></button></div>`;
  return `${bar}<div class="body stage">${banner}${info}${note}${cellsHtml(got.map, got.slice, got.stage, placed, sess.sel, got.parsed)}</div>${undo}${dock}${toolHtml(got, host, names.some((row) => row.id !== stageId))}${toolBar(rulesOpen() ? "rules" : sess.tool, host.readOnly)}${over}`;
}
function kept(host: Host): StageOut { return { ...host, leave: false, test: false }; }
async function pickTool(next: Tool | null, stageId: string, host: Host, io: Io): Promise<StageOut> {
  if (next === null) return kept(host);
  if (host.readOnly && (next === "paint" || next === "objects")) return kept(host);
  sess.tool = next === sess.tool || next === "rules" ? null : next;
  sess.aim = null;
  sess.sheet = null;
  sess.note = null;
  const out = sess.painting === null ? kept(host) : await stageClick("s:done", stageId, host, io);
  return next === "rules" ? { ...out, then: ["r:open"] } : out;
}
function moreRow(name: string, stageId: string, host: Host): StageOut {
  sess.tool = null;
  const got = bundle(host.files, stageId);
  const mapId = "error" in got ? "" : String(got.stage["mapRef"]);
  const rows: Record<string, readonly string[]> = { art: ["b:open"], view: ["s:view"], fresh: ["s:fresh"], resize: [`r:menu:map:${mapId}`, "r:resize"], rename: [`r:menu:stage:${stageId}`, "r:rename"] };
  const then = rows[name];
  return then === undefined ? kept(host) : { ...kept(host), then };
}
function aimTool(got: Got, placed: readonly Mark[], cell: Cell, host: Host): StageOut {
  if (sess.tool !== "objects" || sess.aim === null) return kept(host);
  sess.sel = cell;
  if (!linkable(got, placed, cell)) {
    sess.note = "Can't link here";
    return kept(host);
  }
  sess.note = null;
  sess.sheet = cell;
  sess.link = sess.aim;
  sess.aim = null;
  return kept(host);
}
export async function stageClick(act: string, stageId: string, host: Host, io: Io): Promise<StageOut> {
  if (act === "s:back") { if (host.readOnly || sess.draft === null) return { ...host, leave: true, test: false }; const saved = await writeMap(io, host.files, host.rev, sess.draft); return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: host.readOnly ? host.banner : null, leave: true, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false }; }
  if (act === "s:test") return { ...host, leave: false, test: true };
  if (act === "s:close") { sess.sheet = null; sess.view = false; sess.confirm = false; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null; return kept(host); }
  if (act === "s:view") { sess.view = true; sess.sheet = null; sess.confirm = false; return kept(host); }
  if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
  if (act.startsWith("s:tool:")) return pickTool(toolOf(act.slice(7)), stageId, host, io);
  if (act.startsWith("s:more:")) return moreRow(act.slice(7), stageId, host);
  if (host.readOnly) return kept(host);
  const got = bundle(host.files, stageId); if ("error" in got) return { ...host, banner: got.error, leave: false, test: false };
  const placed = marks(got.parsed, got.stage);
  if (act === "s:fresh") { sess.confirm = true; sess.sheet = null; sess.view = false; return kept(host); }
  if (act === "s:undo") {
    const item = pop(sess.stack); if (item === null) return kept(host);
    sess.stack = item.rest; sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.pick = null; sess.ask = null; sess.talking = false; sess.link = null;
    const snap = item.snap;
    if (isObj(snap) && typeof snap["cols"] === "number") {
      sess.draft = snap; const saved = await writeMap(io, host.files, host.rev, snap);
      if (!saved.ok) return { ...host, dirty: true, banner: saved.message, leave: false, test: false };
      return { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: null, leave: false, test: false };
    }
    if (!isObj(snap)) return kept(host);
    const map = isObj(snap["map"]) ? snap["map"] : null, stage = isObj(snap["stage"]) ? snap["stage"] : null, parts: Record<string, Obj> = {};
    if (map !== null && sess.path !== null) parts[sess.path] = map;
    if (stage !== null && sess.stagePath !== null) parts[sess.stagePath] = stage;
    if (Object.keys(parts).length === 0) return kept(host);
    sess.draft = null; return saveDocs(io, host, parts);
  }
  if (act === "s:fresh-go") {
    const map = live(host.files); if (map === null || sess.path === null || sess.stagePath === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    const fresh = startNew(map, got.stage);
    sess.stack = push(sess.stack, { map: structuredClone(map), stage: structuredClone(got.stage) });
    sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.moving = null; sess.draft = null; sess.pick = null; sess.ask = null; sess.talking = false;
    return saveDocs(io, host, { [sess.path]: fresh.map, [sess.stagePath]: fresh.stage });
  }
  if (act === "s:done") {
    const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    sess.painting = null; sess.label = ""; sess.sheet = null; sess.confirm = false; sess.note = null; sess.draft = map;
    const saved = await writeMap(io, host.files, host.rev, map);
    return saved.ok ? { ...host, files: saved.files, rev: saved.rev, dirty: saved.dirty, banner: null, leave: false, test: false } : { ...host, dirty: true, banner: saved.message, leave: false, test: false };
  }
  if (act.startsWith("s:cell:")) {
    const [cs, rs] = act.slice(7).split(","), c = Number(cs), r = Number(rs);
    if (!Number.isInteger(c) || !Number.isInteger(r)) return kept(host);
    const cell = { c, r };
    if (sess.moving !== null) {
      const id = tileId(got.map, c, r), why = refuse(placed.some((item) => same(item, cell)) ? "occupied" : closedType(got.slice, id) ? "closed" : null, typeLabel(got.slice, id));
      if (why !== null) { sess.note = why; sess.sel = cell; return { ...kept(host), dirty: true }; }
      const next = moveEntry(got.stage, sess.moving, cell); sess.moving = null; sess.note = null; sess.sheet = null;
      return commitStage(io, host, next, got.stage);
    }
    if (sess.painting !== null) {
      const busy = placed.some((item) => same(item, cell));
      if (busy && closedType(got.slice, sess.painting)) { sess.note = "A unit stands here"; sess.sel = cell; return { ...kept(host), dirty: true }; }
      const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
      if (sess.draft === null) {
        sess.stack = push(sess.stack, structuredClone(map) as Obj);
      }
      sess.draft = paintCells(map, [cell], sess.painting); sess.note = null; sess.sel = cell; sess.sheet = null;
      return { ...host, dirty: true, leave: false, test: false };
    }
    if (sess.tool !== null) return aimTool(got, placed, cell, host);
    sess.sheet = cell; sess.sel = cell; sess.view = false; sess.confirm = false; return kept(host);
  }
  if (act.startsWith("s:paint:") && sess.tool === "paint") {
    const row = sheetRows(got.slice, false).find((item) => item.id === act.slice(8));
    if (row === undefined) return kept(host);
    sess.painting = row.id;
    sess.label = row.label;
    sess.note = null;
    return kept(host);
  }
  if (act.startsWith("s:aim:") && sess.tool === "objects" && stageRows(host.files).some((row) => row.id !== stageId)) {
    sess.aim = aimOf(act.slice(6));
    sess.note = null;
    return kept(host);
  }
  if (act.startsWith("s:type:")) {
    const id = act.slice(7), rows = sheetRows(got.slice, sess.sheet !== null && placed.some((item) => sess.sheet !== null && same(item, sess.sheet))), row = rows.find((item) => item.id === id);
    if (row === undefined || sess.sheet === null) return kept(host);
    const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
    if (sess.painting === null) sess.stack = push(sess.stack, structuredClone(map) as Obj);
    sess.painting = row.id; sess.label = row.label; sess.draft = paintCells(map, [sess.sheet], row.id); sess.note = null; sess.sel = sess.sheet; sess.sheet = null;
    return { ...host, dirty: true, leave: false, test: false };
  }
  const here = (): Mark | null => sess.sheet === null ? null : placed.find((item) => sess.sheet !== null && same(item, sess.sheet)) ?? null;
  if (act === "s:place:spawn" && sess.sheet !== null) { const at = sess.sheet; sess.sheet = null; return commitStage(io, host, addSpawn(got.stage, at), got.stage); }
  if (act.startsWith("s:link:") && sess.sheet !== null) { const type = act.slice(7); if (type !== "stairs" && type !== "door" && type !== "gate") return kept(host); sess.link = type; return kept(host); }
  if (act.startsWith("s:to:") && sess.link !== null && sess.sheet !== null) { const id = act.slice(5); if (!stageRows(host.files).some((row) => row.id === id)) return kept(host); const next = addLink(got.stage, sess.link, sess.sheet.c, sess.sheet.r, id); if (next === null) return kept(host); sess.link = null; sess.sheet = null; return commitStage(io, host, next, got.stage); }
  if (act === "s:unlink" && sess.sheet !== null) { const at = sess.sheet; sess.link = null; sess.sheet = null; return commitStage(io, host, removeLink(got.stage, at.c, at.r), got.stage); }
  if (act === "s:autosave" && sess.sheet !== null) { const at = sess.sheet, on = linkOn(got.stage, at.c, at.r)?.["autosave"] === true; return commitStage(io, host, setAutosave(got.stage, at.c, at.r, !on), got.stage); }
  if (act === "s:place:npc" || act === "s:place:enemy") { if (sess.sheet === null) return kept(host); sess.pick = act.endsWith("enemy") ? "enemy" : "npc"; return kept(host); }
  if (act.startsWith("s:unit:") && sess.pick !== null && sess.sheet !== null) {
    const id = act.slice(7), at = sess.sheet;
    if (sess.pick === "enemy") { const next = addEnemy(got.stage, id, at); if (next === null) return kept(host); sess.pick = null; sess.sheet = null; return commitStage(io, host, next, got.stage); }
    const index = list(got.stage["neutrals"]).length; sess.pick = null; sess.sheet = null; sess.ask = index; sess.talking = false; sess.line = "";
    return commitStage(io, host, addNeutral(got.stage, id, at), got.stage);
  }
  if (act === "s:stand" && sess.ask !== null) { const index = sess.ask; sess.ask = null; sess.talking = false; return commitStage(io, host, standHere(got.stage, index), got.stage); }
  if (act === "s:talk-open" && sess.ask !== null) { sess.talking = true; sess.line = lineOf(got.parsed, got.stage, sess.ask); return kept(host); }
  if (act === "s:talk-save" && sess.ask !== null) {
    if (skeleton === null || io.bytes === undefined) return { ...host, banner: "Can't open: setup.talk.json", leave: false, test: false };
    const rev = got.slice["catalogue_rev"]; if (typeof rev !== "number") return { ...host, banner: "Can't open: catalogue/slice.json", leave: false, test: false };
    const index = sess.ask, id = `setup_${ulid(Date.parse(io.now), io.bytes())}`, name = askName(got.parsed, got.stage, index), line = sess.line;
    sess.ask = null; sess.talking = false; sess.line = "";
    return commitStage(io, host, attachTalk(got.stage, index, id), got.stage, { [`setups/${id}.json`]: fillTalk(skeleton, id, name, rev, line, talkKnobs(got.slice)) });
  }
  if (act === "s:ask") { const mark = here(); if (mark === null || mark.list !== "npc") return kept(host); sess.ask = mark.index; sess.sheet = null; sess.talking = false; sess.line = lineOf(got.parsed, got.stage, mark.index); return kept(host); }
  if (act === "s:edit" || act === "s:try") {
    const mark = here(); if (mark === null || mark.id === "") return kept(host);
    if (act === "s:edit") { sess.sheet = null; return { ...kept(host), unitId: mark.id }; }
    const found = stageFor(got.parsed, mark.id); if (found === null) return kept(host);
    sess.sheet = null; return { ...host, leave: false, test: true, unitId: mark.id, stageId: found };
  }
  if (act === "s:move") { const mark = here(); if (mark === null) return kept(host); sess.moving = { list: mark.list, index: mark.index, name: mark.name }; sess.sheet = null; sess.note = null; return kept(host); }
  if (act === "s:move-cancel") { sess.moving = null; sess.note = null; return kept(host); }
  if (act === "s:delete") { const mark = here(); if (mark === null) return kept(host); sess.sheet = null; return commitStage(io, host, removeEntry(got.stage, mark), got.stage); }
  return kept(host);
}
```

### `handoff/steps/tests/s4a-stage-paint/smoke.mjs` (edited)

The exact diff from `66ea746b`:

```diff
diff --git a/handoff/steps/tests/s4a-stage-paint/smoke.mjs b/handoff/steps/tests/s4a-stage-paint/smoke.mjs
index 703f508..ef7e9dc 100644
--- a/handoff/steps/tests/s4a-stage-paint/smoke.mjs
+++ b/handoff/steps/tests/s4a-stage-paint/smoke.mjs
@@ -36,8 +36,8 @@ try {
       await press(page, "Back to maker"); const back = await page.evaluate(() => ({ name: document.querySelector("h1")?.textContent, cells: document.querySelectorAll(".cell").length })); if (!String(back.name).includes("Demo stage") || back.cells !== 54) throw new Error(JSON.stringify(back));
     });
     await step("7 start new", async () => {
-      await tap(page, "s:fresh"); await tap(page, "s:close"); if (await tile(page, 0, 0) !== "water") throw new Error("cancel painted");
-      await tap(page, "s:fresh"); await tap(page, "s:fresh-go"); await settle(page, () => [...document.querySelectorAll(".cell")].every((b) => b.getAttribute("data-tile") === "floor")); const all = await page.evaluate(() => [...document.querySelectorAll(".cell")].every((b) => b.getAttribute("data-tile") === "floor")); if (!all) throw new Error("not floor");
+      await tap(page, "s:tool:more").then(() => tap(page, "s:more:fresh")); await tap(page, "s:close"); if (await tile(page, 0, 0) !== "water") throw new Error("cancel painted");
+      await tap(page, "s:tool:more").then(() => tap(page, "s:more:fresh")); await tap(page, "s:fresh-go"); await settle(page, () => [...document.querySelectorAll(".cell")].every((b) => b.getAttribute("data-tile") === "floor")); const all = await page.evaluate(() => [...document.querySelectorAll(".cell")].every((b) => b.getAttribute("data-tile") === "floor")); if (!all) throw new Error("not floor");
       await tap(page, "s:undo"); await settle(page, () => document.querySelector('[data-act="s:cell:0,0"]')?.getAttribute("data-tile") === "water"); if (await tile(page, 0, 0) !== "water") throw new Error("undo lost water");
     });
     await step("8 reload", async () => { await page.goto(`${origin}/maker/`, { waitUntil: "load" }); await press(page, "My game"); const a = await tile(page, 0, 0); if (a !== "water") throw new Error(String(a)); });
```

The remainder of the file is unchanged from `66ea746b`. At `026e3918` it is 48 lines, git blob `ef7e9dcd120fa5dc283be6be566e9440998dd83e`, sha256 `bb6da63f805476b205845c60737bf28388b424ae8c75a7a511d3b0fc569e0125`. This record does not repeat the unchanged body: it holds a pre-existing Playwright helper default that this step did not touch.

### `handoff/steps/tests/s4b-stage-place/smoke.mjs` (edited)

The exact diff from `66ea746b`:

```diff
diff --git a/handoff/steps/tests/s4b-stage-place/smoke.mjs b/handoff/steps/tests/s4b-stage-place/smoke.mjs
index 2de0b06..e8205d0 100644
--- a/handoff/steps/tests/s4b-stage-place/smoke.mjs
+++ b/handoff/steps/tests/s4b-stage-place/smoke.mjs
@@ -38,7 +38,7 @@ try {
     });
     await step("7 undo", async () => { await tap(page, "s:cell:4,0"); await tap(page, "s:delete"); await waitLabel(page, 4, 0, "Enemy", false); if (String(await label(page, 4, 0)).includes("Enemy")) throw new Error("still there"); await tap(page, "s:undo"); await waitLabel(page, 4, 0, "Enemy", true); if (!String(await label(page, 4, 0)).includes("Enemy")) throw new Error("undo lost enemy"); });
     await step("8 roam", async () => {
-      await tap(page, "s:fresh"); await tap(page, "s:fresh-go"); await waitText(page, "No enemies: free roam."); const gone = await page.evaluate(() => ({ text: document.body.innerText, pills: [...document.querySelectorAll(".pill")].map((n) => n.textContent) })); if (!gone.text.includes("No enemies: free roam.") || gone.pills.some((p) => p === "NPC" || p === "Enemy")) throw new Error(JSON.stringify(gone));
+      await tap(page, "s:tool:more").then(() => tap(page, "s:more:fresh")); await tap(page, "s:fresh-go"); await waitText(page, "No enemies: free roam."); const gone = await page.evaluate(() => ({ text: document.body.innerText, pills: [...document.querySelectorAll(".pill")].map((n) => n.textContent) })); if (!gone.text.includes("No enemies: free roam.") || gone.pills.some((p) => p === "NPC" || p === "Enemy")) throw new Error(JSON.stringify(gone));
       await tap(page, "s:test"); await page.waitForFunction(() => location.search.includes("stage=") && window.__play !== undefined, null, { timeout: 15000 });
       const end = await page.evaluate(() => { const play = window.__play, before = play.side; play.endTurn(); return { before, after: play.side, outcome: play.outcome }; });
       if (end.after !== end.before || end.outcome !== null) throw new Error(JSON.stringify(end));
```

The remainder of the file is unchanged from `66ea746b`. At `026e3918` it is 51 lines, git blob `e8205d05f6bb63e09dd46dd78318cd042b5233a0`, sha256 `c2357b8a88e16e1c7f33c243e7908a8e433bb3104b904f78e51b73ad2cefc258`. This record does not repeat the unchanged body: it holds a pre-existing Playwright helper default that this step did not touch.

### `handoff/steps/tests/s6a-win-rules/smoke.mjs` (edited)

The exact diff from `66ea746b`:

```diff
diff --git a/handoff/steps/tests/s6a-win-rules/smoke.mjs b/handoff/steps/tests/s6a-win-rules/smoke.mjs
index 5eab03d..252653b 100644
--- a/handoff/steps/tests/s6a-win-rules/smoke.mjs
+++ b/handoff/steps/tests/s6a-win-rules/smoke.mjs
@@ -28,21 +28,21 @@ try {
     await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); 
     await page.waitForFunction(() => document.querySelectorAll(".cell").length === 54, null, { timeout: 15000 });
     await step("1 rules on", async () => {
-      await tap(page, "r:open"); await page.waitForFunction(() => document.body.innerText.includes("Default rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
+      await tap(page, "s:tool:rules"); await page.waitForFunction(() => document.body.innerText.includes("Default rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
       await shot("01-rules-on"); tiny.push(...await big());
     });
     await step("2 rules off", async () => {
       await tap(page, "k:toggle:wipe_wins"); await waitText(page, "With this off, nobody wins: Test plays until you leave."); await shot("02-rules-off"); tiny.push(...await big());
       if (width === 360) { await page.waitForFunction(() => document.querySelector(".toast.above") !== null, null, { timeout: 15000 }); const hit = await cover("[data-sheet=rules] .sheet"); if (hit !== "") throw new Error(`toast ${hit}`); await page.waitForFunction(() => document.querySelector(".toast") === null, null, { timeout: 15000 }); }
       await tap(page, "r:close"); await tap(page, "m:switch"); await tap(page, "stage:stage_01JDAS00000000000000000001"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 54, null, { timeout: 15000 });
-      await tap(page, "r:open"); await page.waitForFunction(() => document.body.innerText.includes("This stage's rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "Off", null, { timeout: 15000 });
+      await tap(page, "s:tool:rules"); await page.waitForFunction(() => document.body.innerText.includes("This stage's rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "Off", null, { timeout: 15000 });
     });
     await step("3 test off", async () => {
       await tap(page, "r:close"); await tap(page, "s:test"); await page.waitForFunction(() => window.__docs?.win?.wipe === false, null, { timeout: 15000 });
-      await press(page, "Back to maker"); await page.waitForFunction(() => document.querySelector('[data-act="r:open"]') !== null, null, { timeout: 15000 });
+      await press(page, "Back to maker"); await page.waitForFunction(() => document.querySelector('[data-act="s:tool:rules"]') !== null, null, { timeout: 15000 });
     });
     await step("4 reset", async () => {
-      await tap(page, "r:open"); await tap(page, "r:reset"); await page.waitForFunction(() => document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
+      await tap(page, "s:tool:rules"); await tap(page, "r:reset"); await page.waitForFunction(() => document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
       await tap(page, "r:close"); await tap(page, "s:test"); await page.waitForFunction(() => window.__docs?.win?.wipe === true, null, { timeout: 15000 }); if (await wiped() !== true) throw new Error("wipe");
       await press(page, "Back to maker"); await page.waitForFunction(() => document.querySelector('[data-act="s:cell:1,8"]') !== null, null, { timeout: 15000 });
     });
```

The remainder of the file is unchanged from `66ea746b`. At `026e3918` it is 76 lines, git blob `252653b60167a30493ace19e465dd2fd1c4e9f9d`, sha256 `92c558c2ca93877b7caa6467907603a6da65d2c951c8dc8f9bb550700fa4c514`. This record does not repeat the unchanged body: it holds a pre-existing Playwright helper default that this step did not touch.

### `handoff/steps/tests/s6c-checkpoint/smoke.mjs` (edited)

The exact diff from `66ea746b`:

```diff
diff --git a/handoff/steps/tests/s6c-checkpoint/smoke.mjs b/handoff/steps/tests/s6c-checkpoint/smoke.mjs
index 3742254..db784eb 100644
--- a/handoff/steps/tests/s6c-checkpoint/smoke.mjs
+++ b/handoff/steps/tests/s6c-checkpoint/smoke.mjs
@@ -77,7 +77,7 @@ try {
       await tap(page, foe); await page.waitForFunction(() => (document.querySelector('[data-act="s:cell:5,5"]')?.getAttribute("aria-label") ?? "").includes("Raider"), null, { timeout: 15000 }); await shot("06-placed");
     });
     await step("7 rules on", async () => {
-      await tap(page, "r:open"); await page.waitForFunction(() => document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On" && document.body.innerText.includes("Win by defeating every enemy") && document.body.innerText.includes("Default rule"), null, { timeout: 15000 });
+      await tap(page, "s:tool:rules"); await page.waitForFunction(() => document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On" && document.body.innerText.includes("Win by defeating every enemy") && document.body.innerText.includes("Default rule"), null, { timeout: 15000 });
       await see(); await shot("07-rules"); await tap(page, "r:close"); await page.waitForFunction(() => document.querySelector('[data-sheet="rules"]') === null, null, { timeout: 15000 });
     });
     await step("8 victory", async () => {
```

The remainder of the file is unchanged from `66ea746b`. At `026e3918` it is 118 lines, git blob `db784eb9e5bb85e3a2e2b4e8dd32c380b03a50b5`, sha256 `6910bf5a54d4ec07b659ae92f336e30f5f218915507561b7844e7591fdf60812`. This record does not repeat the unchanged body: it holds a pre-existing Playwright helper default that this step did not touch.

### `handoff/steps/tests/s9b-art-upload/smoke.mjs` (edited)

The exact diff from `66ea746b`:

```diff
diff --git a/handoff/steps/tests/s9b-art-upload/smoke.mjs b/handoff/steps/tests/s9b-art-upload/smoke.mjs
index ad61358..d9c2d6c 100644
--- a/handoff/steps/tests/s9b-art-upload/smoke.mjs
+++ b/handoff/steps/tests/s9b-art-upload/smoke.mjs
@@ -29,7 +29,7 @@ try {
     await page.goto(`${origin}/maker/`, { waitUntil: "load" });
     await step("1 new", async () => { await tap(page, "new"); await waitText(page, "Pick a start"); await tap(page, "toname"); await waitText(page, "Name it"); await tap(page, "create"); await waitText(page, "Demo stage"); id = await page.evaluate(async () => { const projects = await (await (await navigator.storage.getDirectory()).getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), ids = []; for await (const name of projects.keys()) if (name.startsWith("project_")) ids.push(name); if (ids.length !== 1) throw new Error(ids.join(",")); return ids[0]; }); });
     await step("2 upload", async () => {
-      await tap(page, "s:cell:0,0"); await tap(page, "s:type:water"); await tap(page, "s:done"); await undo(true); await tap(page, "b:open"); await waitText(page, "No background yet.");
+      await tap(page, "s:cell:0,0"); await tap(page, "s:type:water"); await tap(page, "s:done"); await undo(true); await tap(page, "s:tool:more").then(() => tap(page, "s:more:art")); await waitText(page, "No background yet.");
       const buf = await page.evaluate(async () => { const c = new OffscreenCanvas(96, 144), g = c.getContext("2d"); if (g === null) throw new Error("2d"); g.fillStyle = "#ff00ff"; g.fillRect(0, 0, 48, 144); g.fillStyle = "#00ffff"; g.fillRect(48, 0, 48, 144); return [...new Uint8Array(await (await c.convertToBlob({ type: "image/png" })).arrayBuffer())]; });
       await page.locator("[data-art]").setInputFiles({ name: "split.png", mimeType: "image/png", buffer: Buffer.from(buf) }); await waitText(page, "Layer 1 · split");
       const info = await page.evaluate(async ({ id, map, fs }) => { const disk = await (eval(fs))(id), pre = `tileengine/projects/${id}/`, names = await disk.names(`${pre}assets`), project = JSON.parse(await disk.text(`${pre}project.json`)), doc = JSON.parse(await disk.text(`${pre}${map}`)); const asset = Object.keys(project.project.assets)[0]; return { names, asset, ext: project.project.assets[asset].ext, fileName: project.project.assets[asset].origin.fileName, layer: doc.background.layers[0].assetId }; }, { id, map: MAP, fs: fsOf() });
@@ -37,7 +37,7 @@ try {
       await tap(page, "b:close"); await undo(false); await shot("02-upload"); });
     await step("3 refusals", async () => {
       const before = await page.evaluate(async ({ id, fs }) => (await (eval(fs))(id)).text(`tileengine/projects/${id}/project.json`), { id, fs: fsOf() });
-      await tap(page, "b:open"); await page.locator("[data-art]").setInputFiles({ name: "cat.png", mimeType: "image/gif", buffer: Buffer.from("GIF89a") }); await waitText(page, "Can't use cat.png: it's a gif file. Use a PNG, JPG or WebP picture.");
+      await tap(page, "s:tool:more").then(() => tap(page, "s:more:art")); await page.locator("[data-art]").setInputFiles({ name: "cat.png", mimeType: "image/gif", buffer: Buffer.from("GIF89a") }); await waitText(page, "Can't use cat.png: it's a gif file. Use a PNG, JPG or WebP picture.");
       await page.locator("[data-art]").setInputFiles({ name: "wide.png", mimeType: "image/png", buffer: WIDE }); await waitText(page, "wide.png is too big: 5000 × 10 px. A picture can be at most 4096 px a side. Nothing was saved.");
       const after = await page.evaluate(async ({ id, fs }) => { const disk = await (eval(fs))(id), pre = `tileengine/projects/${id}/`; return { text: await disk.text(`${pre}project.json`), names: await disk.names(`${pre}assets`) }; }, { id, fs: fsOf() });
       if (after.text !== before || after.names.length !== 1) throw new Error(`${after.names.join(",")} ${after.text === before}`); await shot("03-refuse"); });
@@ -56,7 +56,7 @@ try {
       const same = await page.evaluate(async ({ id, fs }) => { const disk = await (eval(fs))(id), root = await navigator.storage.getDirectory(), projects = await (await root.getDirectoryHandle("tileengine")).getDirectoryHandle("projects"), ids = []; for await (const name of projects.keys()) if (name.startsWith("project_") && name !== id) ids.push(name); if (ids.length !== 1) throw new Error(ids.join(",")); const mine = (await disk.names(`tileengine/projects/${id}/assets`)).join(), copy = (await disk.names(`tileengine/projects/${ids[0]}/assets`)).join(); if (mine !== copy || mine.split(",").length !== 2) throw new Error(`${mine} != ${copy}`); return mine; }, { id, fs: fsOf() }); if (same === "") throw new Error("empty"); });
     await step("7 continue", async () => {
       await page.evaluate(async ({ id, stage, unit, fs }) => { const disk = await (eval(fs))(id), text = await disk.text(`tileengine/projects/${id}/project.json`), rev = JSON.parse(text).project.rev; const save = { kind: "session-save", formatVersion: 1, header: { projectHash: `rev:${rev}`, engineVersion: "0.0.0", projectId: id, savedAt: "2026-11-25T00:00:00.000Z" }, from: stage, to: stage, party: { side: "player", members: [{ unitId: unit, hp: 20 }], bar: null } }; await disk.put(`tileengine/saves/${id}/autosave.json`, JSON.stringify(save)); }, { id, stage: STAGE, unit: UNIT, fs: fsOf() });
-      await tap(page, `open:${id}`); await tap(page, "m:menu"); await page.waitForFunction(() => document.querySelector('[data-act="continue"]') !== null, null, { timeout: 15000 }); await tap(page, "m:close"); await tap(page, "b:open"); await waitText(page, "Layer 1");
+      await tap(page, `open:${id}`); await tap(page, "m:menu"); await page.waitForFunction(() => document.querySelector('[data-act="continue"]') !== null, null, { timeout: 15000 }); await tap(page, "m:close"); await tap(page, "s:tool:more").then(() => tap(page, "s:more:art")); await waitText(page, "Layer 1");
       const rev = await page.evaluate(async ({ id, fs }) => JSON.parse(await (await (eval(fs))(id)).text(`tileengine/projects/${id}/project.json`)).project.rev, { id, fs: fsOf() });
       await tap(page, "b:del:0"); await page.waitForFunction(async ({ id, fs, rev }) => JSON.parse(await (await (eval(fs))(id)).text(`tileengine/projects/${id}/project.json`)).project.rev === rev + 1 && !document.body.innerText.includes("Layer 2"), { id, fs: fsOf(), rev }, { timeout: 15000 });
       await tap(page, "b:close"); await page.waitForFunction(() => document.querySelector('[data-act="b:close"]') === null, null, { timeout: 15000 }); await tap(page, "m:menu"); await tap(page, "continue"); await page.waitForFunction(() => window.__play !== undefined, null, { timeout: 15000 }); await tapSel(page, "#back-maker"); await waitText(page, "Continued. Since the save: the project changed"); await shot("07-continue"); });
```

The remainder of the file is unchanged from `66ea746b`. At `026e3918` it is 67 lines, git blob `d9c2d6c20f1fdf99b6b24286c8cb079fb13377e6`, sha256 `5bb9026ced51369422c1a4dc2832e828eb60204f93388c26c0bb75d042e259ab`. This record does not repeat the unchanged body: it holds a pre-existing Playwright helper default that this step did not touch.

