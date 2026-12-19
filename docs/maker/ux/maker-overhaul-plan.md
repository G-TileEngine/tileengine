> **Superseded (2026-12-19):** kept for history; the maker structure, flow and bottom-bar direction continue in the post-RE Maker UX & Camera Pass.

# Maker overhaul plan: structure, flow and real drawing first

r9c, 2026-12-14 (CEO typed "Yes" 15:27 London, via CoS; CEO 15:41 and 15:45 London, via CoS; roadmap r16c, r16d, r16e): three milestones are recorded in the roadmap; the order at L88 now ends F6 → RE (Milestone 1 begins) → team pause; cozy 12+ (L110) waits until after Milestone 1 and the CEO's Milestone 2 call, not for F6; the L108 items are weighed at the post-RE pause by whether they serve Milestone 1; § (h) names RE's slot. Edits are at L3, L88, L108, L110 and L183, and no line number moves. r9a, 2026-12-02 (CEO typed "Yes" 12:19 London, via CoS): the F4 bottom Units tool is cut, because the floor rows (step 4b, PR #85) and the unit sheet (step 5b) already place, move and edit units, and the roster is already in ☰ Units (F2a2a; F2a2b deletes the project page); edits are at L22, L26, L36, L48, L84, L305, L335 and an EA-8 note (new L523), and every line number up to L522 is unchanged. r9, 2026-11-29 (CoS from the roadmap-gaps audit, CEO typed "yes" 20:49 London): adds § (h) recipes in the engine (the CEO's plan), § (i) the F3c method as an open decision, § (j) wording fixes for three docs that contradict § (h), and § (k) private render and art inputs; F3c's row points at § (i); § (g)'s "made once, offline" line is reworded (§ (j) 2); (f) lists the open decision; (d)'s heading now cites roadmap rule 9 (PROPOSED in r16); owner fixes from the EA, UX, DSK, Modes and the Librarian folded in (29 Nov evening): § (i) now defines C narrowly with the F3c-T trial and UX's look gates, § (h) takes the EA's and DSK's answers, § (j) adds item 4 (the fixed-transparency amendment), § (k) items 1–3 and 5 corrected; ART1c's flowers move to ART1e, and ART1d is three parts. r8, 2026-11-29 20:38 London: the CEO typed "Yes" (via CoS) to adding F3c, the Sunny pass, after F3b and before F4 (L83, L88). r7, 2026-11-28 17:32 London: the CEO typed "Yes" (via CoS) to the EA's proposal that ART1c, ART1d and ART1e run right after F2b and before ART2 (L87, L89). r6, 2026-11-27 ~04:15 London. r6 takes the CEO's rulings of 03:53 (via CoS). The prototype is a direction, not the spec, so the screen map lists only shipped or roadmap features. F5b is dropped. 11c1, then F0c. No interim swatches: the map keeps today's look until the new art is done. r5, ~04:05: r5 rewrites § (g) after the CEO's correction (03:34): the goal is quality and the method is open. It also takes all of EA-7.6 (step names ART0–ART2, F3a/F3b split, `tools/art-bake/`, 32 px square three-quarter tiles). r4, ~03:50: r2 added the CEO's fixed requirement (02:51). r3 took all of the EA's asks (EA-6). r4 adds the art-quality steps A0–A2 before F3, per the CEO's ruling on decision 2 (03:28); see § (g). The EA's review of r4 is in § EA-7. Editor & UX Designer (UX) wrote it; the Engine Architect (EA) checks it and adds to it (EA notes go in § EA). Base: main `4206abf6`. Code read: `tools/maker/*.ts`. Also uses `drawing-audit.md` (D1) and `proposal.md` (L1–L3), both in this folder. Nothing pushed, nothing sent to builders. r9b, 2026-12-05 (Editor & UX Designer, F4a placement card with the EA): F4a's Objects tool holds doors, stairs and gates only, and NPCs stay on the floor rows (L21, L84, L274). The EA-8 (b) note at L523 now records the EA's answer: no brazier-only fallback, and `objects[]` placement starts in F4b after F3b. No CEO ruling changes.

## Plain answer for the CEO
- You're right on all six points. No step ever owned the maker's layout. Each guide said "add a section on the project page", so the project page became a long list with everything stacked in it (`tools/maker/project.ts`: name, Stages, then each step's section in turn, then Test).
- The fix: rebuild the layout first, heading toward the prototype (open on the map, tools along the bottom, everything else in one game menu), using only features the engine ships. Then put in the new art once it's done, then make abilities and effects show what they do. That's nine small steps (F0c, F1, F2a, F2b, F3a, F3b, F4, F5, F6), each under 400 lines. A short art track (ART0–ART2, § (g)) finds a high-quality code-made style first. You pick the method by eye from one side-by-side sheet. After that, every new step has to pass a placement check before anyone writes its guide.

## (a) Screen map (target)
**Fixed CEO requirement (27 Nov 02:51, via CoS):** in the prototype, everything on today's "My game" screen (Stages, Maps, Units, Levels, Effects, Test) was a feature inside the stage editor, and none of it belongs on a main selection screen. Opening a project lands in the stage editor, and every feature is reached from inside it. So there is **no project page at all**. The ☰ menu below is a sheet that slides over the map, and closing it returns you to the map.

**The prototype is a direction, not the spec (CEO, 27 Nov 03:53).** It shows where the layout is heading. Every tool, button and menu row below is either on main today or a named roadmap step. Nothing is copied from the prototype just to look like it. A roadmap feature gets its row only in the step that ships it (roadmap rule 2). Prototype tools with no shipped or roadmap feature are left out: a separate Walls tool, markers and a Game settings row.

**What opens first:** your last game, on the map of the stage you last edited (the stage editor). Opening any game from My games also lands on its stage editor. A first-time user gets the New game wizard, which ends in the stage editor. My games (the list of games, not features) is reached from ☰.

**Stage editor (main screen; direction from prototype `72c-phone-light-front`)**
- Top bar: ☰ game menu on the left, the stage name in the middle (tap it to switch stage or map, or add a stage), and ▶ Test on the right (the screen's only blue button).
- The map. It keeps today's look (coloured blocks with words, restyled by the F1 kit) until the new art is done. F3b then draws it with pictures (D1). Floating Undo chip (Undo is on main).
- Bottom tool bar, icon plus word, each opening a short sheet:
  - **Paint**: ground terrains (step 4), including wall blocks, which are a terrain today. Each terrain shows as its picture once F3b lands. Edge walls and wall cutaway come with the House builder (step 31), which adds its own tool then.
  - **Objects**: in F4a, doors, stairs and gates with their links and autosave (steps 7 and 8). NPCs stay on the floor rows (step 4b). Placed map objects (`objects[]`, with footprints) join in F4b, after F3b ships the pack objects. Cozy objects join this sheet in their own steps (bed 14, gather nodes 15).
  - *(No Units tool: cut 2 Dec, CEO "Yes" 12:19 London, via CoS. Units are placed from the floor rows (Your team start, NPC, Enemy; step 4b, PR #85) and changed from the unit sheet (Edit, Move, Delete, Test; step 5b).)*
  - **Rules**: "How is this stage won?" (today it's behind Rules in the top wrap).
  - **More**: Background art (step 9), View (grid lines today; F3b adds the Simple blocks switch, which keeps today's blocks with words), Start new, Resize and Rename (all on main).

**Unit editor (direction from prototype `72-phone-light-unit-editor`)**: Tap a placed unit → Edit (or ☰ Units → a unit). It shows the picture, stat sliders and Abilities. **+ Add ability** opens compact cards. An ability's page has its Effect row with a live preview.

**☰ Game menu (a sheet over the stage editor, not a screen)**: Stages & maps · Units (full roster) · Effects · Levels & XP · Budgets (11c1) · Build game (step 11) · Save · My games. Later rows join ☰ only in the step that ships them: Items 12, Time 13, Crops 16, Recipes 17, Quests 19, and Game settings with the wizard (29).

**Effects**: ☰ → Effects → an effect. A live preview plays at the top. Below it: colour swatches with a ring on the picked one, sliders, a "Used by" list, and ▶ Test.

| Feature today (where it is) | Where it goes | Tap path from the stage editor |
|---|---|---|
| Stages list (project page) | Stage-name switcher | 1: stage name |
| Maps / Add stage (project page) | Stage-name switcher | 1–2 |
| Units list (project page) | ☰ Units (placing stays on the floor rows) | 1 |
| Unit page and abilities (from the Units list) | Edit unit | 2–3 |
| Levels & XP (project page) | ☰ Levels & XP | 2 |
| Effects (project page) | ☰ Effects | 2 |
| Effect row (ability page) | unchanged, plus a preview | 3–4 |
| Test (bottom of project page) | ▶ in the top bar | 1 |
| Build game (between stages) | ☰ Build game | 2 |
| View, Background, Rules, Start new, Test (top wrap) | More, Rules tool, ▶ | 1–2 |
| Undo bar (full width) | Undo chip | 1 |

## (b) Items 1–4: root cause and fix
1. **Opens on a long "My game" list.** Root cause: `home.ts` makes the project page the hub, with the stage editor as a sub-screen. Steps 5, 6, 10 and 11 each added their section to that page (`projectScreen` `tail`/`units`/`levels`), and no step owned navigation. Fix: **F2a** removes the project page. Opening a game lands on the stage editor, and every section moves inside the stage editor per the table above (the stage-name switcher, tools, or the ☰ sheet).
2. **Units list serves no purpose where it is.** Root cause: it's the roster of unit types (templates). You only need it when you place a unit on the map or edit one, but it sits on the project page with no link to the map. Placing happens in a separate "Pick a unit" sheet inside the stage editor. Fix: the roster is in ☰ Units for rename and delete (F2a2a), and F2a2b deletes the project page. Placing, moving and editing already happen from the floor rows (step 4b) and the unit sheet (step 5b), so F4 has no Units tool (CEO "Yes", 2 Dec 12:19 London, via CoS).
3. **Effect options do nothing visible; a column of identical blue buttons.** Three root causes, all checked in code:
   - (a) Picker options are drawn as primary `.btn` (`widgets.ts` `picker`), and the "picked" style only exists for `.choice` (`app.css` L8). Tapping Grass or Fire does save, but nothing on screen changes.
   - (b) The effect sheet has no preview (`effects.ts` `effectsSheet`). You only see an effect in Test, when a unit whose ability uses it attacks.
   - (c) The colour options are names only, with no colour shown.
   - (d) A new effect isn't used by anything, so even ▶ Test shows nothing until an ability picks it (EA-1).
   - Fix: **F1** makes every picker into chips with a visible picked ring (this fixes it app-wide). **F5** adds colour swatches and a live preview on the effect page (the play stage's existing effect drawing, looping a sample cast on a small canvas), plus the same preview in the ability's Effect row. It also adds a "Use it on…" row that picks the unit's ability in one tap, and the demo gets one effect already in use.
4. **"Five abilities", but the attack picker shows one.**
   - Root cause: only abilities that Test can actually play are offered (`WIRED`, `src/rules/behaviours/wired.ts`). Two are attacks: Basic Attack and Line Shot.
   - Each card has a 7×7 tile diagram and is about 330 px tall, so at 390 px the second card is half below the fold (CEO's `attack-picker.jpg` shows both titles). A unit that already has Basic Attack is offered only Line Shot, and the Archer (it has both) gets an empty Browse by goal sheet (`src/editor/unit/add.ts` L22 drops abilities the unit holds; EA check, `ea-shots/03-*`). [EA edit: corrected "only the first card shows".]
   - Step 10 added 10 built-in **effects** (looks such as Holy Blade and Cut), not abilities. They're only reachable inside an ability's Effect row.
   - No step promised five attack abilities. The showcase README's row "+ Add ability (5)" means step 5, which may be where "five" came from.
   - Fix: **F5** makes compact cards (a small diagram beside the name, 4–5 per screen) with a count ("Attack · 2"). An ability the unit already has is shown as "Added" (tap to open it), never as an empty sheet. The cards point to the Effect row: "Looks: 10 built-in effects".
   - More attack abilities means wiring new rules into the engine (EA scope). **CEO 03:53: keep two attacks for now.** F5b is dropped, and the list shows only what works.

## (c) Fix-first steps (each one builder run, under 400 counted lines; sizes are estimates until a trial run)
| # | Step | What the CEO will see | Size | Folds in |
|---|---|---|---|---|
| F0 | Style-spec r2 + target shots (docs, UX), DSK art-format note, EA art bake and hashes | Nothing in the app yet. Starts now, alongside 11c1 | docs / data | proposal.md style-spec, EA-2 |
| — | 11c1 finishes and merges | Budgets (moved into ☰ by F2a2) | built | |
| F0c | Carries: CN-029 + pools gate | No screen. Fixes budget types. Test and Build game refuse weighted or waves pools with a plain reason until play runs them | 80–140 | CN-029, pools gate half |
| F1 | Look kit | One blue button per screen, ghost buttons for the rest, red Delete, about 16 icons, chips with a picked ring, card thumbnails, Undo chip (moves to F4 if F1 runs over 380) | 300–380 | L1, item 3(a) |
| F2a1 | F1 carries (EA split of F2a, 27 Nov) | Screen readers hear every toggle's On option as "{label}: On", like Off. The Budgets row gets its icon. The stage error screen's Back, the unit page's rename button and the read-only levels card get their icons. The dead `.card.new` CSS goes. 7 smoke lines and 2 tests re-pinned | 124 (EA trial on `8791cecc`) | F1 carries (`docs/rebuild/step-f1.md` L207–L212) |
| F2a2a | Menu kit (EA split of F2a2, 28 Nov) | Nothing changes on screen yet. The icons for ☰, the switcher (down), close, the row chevron, the picked check and My games; the eyebrow and list-row CSS; the ☰ game menu and stage switcher sheets as a module with its own test, not yet wired in | 129 (EA trial on `ce848f57`) | items 1 and 5 |
| F2a2b | Land on the map | Opening a game lands on the stage editor. The ☰ game menu and stage switcher open from the top bar, the project page is deleted, and Budgets (with F2a1's icon) and Build game move into ☰. The switcher's "Stages" eyebrow (UX 28 Nov). 4 tests and 21 smokes rebased, plus a land-on-map test | 397 (EA trial r2) | items 1 and 5 |
| F2b | My games | Hero card, Continue, reopen the last stage | 120–180 | L3 |
| ART0 | Art method pick (UX, outside the repo). **Done: ruled 27 Nov 20:14 and 20:16 London (via CoS):** style B r6b is the baseline, and the Python bake recipes are ported to JavaScript in `tools/art-bake/` (replaces M1, M2 and M3; `docs/maker/art-style.md`) | One side-by-side sheet: the candidate methods plus today's art, using the same 5 things (grass, water, a tree, a house, one unit), at phone size and 4× zoom. The CEO picks by eye | no repo code | § (g) |
| ART1a | Bake core, for the recipe port (builder) | Nothing in the app. `tools/art-bake/` with its own `package.json` (no dependencies): the pixel-mode sprite (a material and a ramp step per pixel), the sel-out outline, whole-pixel feet, the one palette file (B r6b's 38 ramps), a PNG writer, the runner and manifest (pixel sha256), and one sample recipe, the r6 crate, matching the Python bake pixel for pixel at 32 and 48 px. The Python sources and checkpoint PNGs ride in the kit, outside the count | 387 (EA re-size after ART0, trialled on `fea3098b`) | § (g) |
| ART1b | Shared blocks and simple props (builder) | Seeded noise (`hash2`, `vnoise`, `fbm`), sphere light, banded ramps, shape fills, the rim pass and contact-shadow shapes; recipes barrel (already pixel-exact in the ART1a trial), rock and lantern | 330–390 (estimate; the EA re-sizes in its kit) | § (g) |
| ART1c | Stamps, trees and bushes (builder) | The hand-authored stamp grids (leaf clumps, tufts, bush) and the oak, bush and fence recipes | 350–400 (estimate; the stamp grids count as lines unless QA rules them generated data) | § (g) |
| ART1d | Houses and units (builder) | Houses with red, slate and wood roofs (shingles, ridge, sills, window boxes, the r6b chimney), and the boy, farmer and knight (its r5 pick) with team colours. Three parts: ART1d1 house body, ART1d2 finials/kicks/chimney/recipe registration, ART1d3 knight/boy/farmer | 350–400 per part (estimate) | § (g) |
| ART1e | Ground tiles, water frames and edges (builder) | Grass, path, pond and bank as square tiles, 2 water frames, the 47-mask autotile edge set (the old ART1b), and the flower stamps | 300–380 (estimate) | § (g) |
| ART2 | First art pack (CEO's eye passes it, at most 2 rounds) | Six ground tiles with edges, animated water, 2 trees, a house, and the 6 units (idle and walk, 4 directions). Five parts (EA): **ART2a** pack core, **done** (PR #129, merge `7691a9a2`, 2 Dec 2026); **ART2b1** stone, rock and bloom terrains (six with grass, path, pond); **ART2b2** the body + garment recipe and idles (front, back, side) for the 5 humanoids plus a 32 px silhouette sheet; **ART2b3** quadruped rig and Wolf idle; **gate** (the 6 idles and the silhouette sheet to the CEO's eye pass via CoS); **ART2b4** walks (4 directions × 4 frames × 150 ms; may split by unit) | art scripts 200–300 per part (ART2a 276 counted), plus PNGs (count 0) | § (g) |
| F3a | Picture plumbing (no screen) | **No visible change**: the map and Test keep today's look. Under the hood the map and Test can read tile and sprite pictures, tiles are 32 px from `map.tile`, template loading is binary-safe, and tall things overlap the row above. Proved with test pictures in fixtures only; the templates gain no pictures | 320–370 | D1 + L2a (EA-2), EA-7.5 |
| F3b | The ART2 pack goes in | The map and Test show the new art (demo project content). Edges are worked out from the painted terrain. Words move into the View → Simple blocks switch | 150–250 | EA-7.4, EA-7.5 |
| F3c | Sunny pass (CEO typed "Yes", 29 Nov 2026 20:38 London, via CoS) | The map and Test get the sunny lighting passes of `docs/maker/art-style.md` § 4 item 4 (L54), drawn over the composed map in the engine: a multiply shadow layer per map, contact and cast shadows that merge rather than stack, the warm grade and vignette, dithered sun shafts on the ground and trees, and the sky band in the top row. It reads the shadow shapes each baked recipe returns (art-style L43). DSK ruled (2026-11-29 R2): the method in § (i) needs neither multiply in `Blend` nor a stored shadow-mask layer; its multiply is engine-internal, derived and never stored, and it needs the amended fixed-transparency rule (§ (j) 4) plus ART2's stored shadow shapes. Must not: re-bake or edit sprite pixels, touch `tools/art-bake/`, change gameplay, add night or weather, or change the existing lamp, wash or dim behaviour. Open for the EA: whether the passes need a material id per pixel (art-style L56). Night is not in F3c: it goes with cozy step 13 (C1a), building on `createMoonlit` (`src/runtime/render/light.ts` L80). The rain set stays post-launch (roadmap L242, L299; its notes are in tileengine-private) **Open method decision (r9): see § (i)** | EA trial sizes it; splits if over 400 | art-style § 4 item 4; after F3b and the DSK ruling |
| F4 | Stage tool bar | Bottom tools (Paint, Objects, Rules, More). Edit unit from the map is already shipped (step 5). F4a's Objects holds doors, stairs and gates only; object art and placed objects come in F4b, after F3b | re-sized at F4a's trial (likely under 300) | L2b, item 2 |
| F5 | Abilities and effects you can see | Compact ability cards, "Added" state, effect swatches, live preview, "Use it on…" | ~360, trial first | items 3(b–d) and 4 |
| F6 | Tap-path check | A smoke test walks every row of the screen-map table at 390 and 360, failing if a feature takes more taps than listed. Then the CEO's phone walkthrough | 120–200 | rule (d) |

Order (one builder, interleaved; CEO 03:53, ART1c–e placement ruled 28 Nov 17:32 London via CoS; F3c ruled 29 Nov 20:38 London via CoS; F4a first, CEO typed "Okay" 5 Dec 03:41 London, via CoS, roadmap L122): F0 and ART0 now → 11c1 merge → F0c → F1 → ART1a → F2a (F2a1, F2a2a, F2a2b) → ART1b → F2b → ART1c → ART1d → ART1e → ART2 (ART2a → ART2b1 → ART2b2 → ART2b3 → idle gate → ART2b4) → F3a (while the CEO judges ART2) → F4a (while his ART2 look pass is open, ahead of F3b and F3c) → F3b (after his pass) → F3c (right after F3b) → F4b → F5 → F6 → RE (Milestone 1 begins; design pass first) → team pause → rest of Milestone 1 (CEO typed "Yes" 14 Dec 2026 15:27 London, via CoS; roadmap r16c).
- **F2a split (EA, 27 Nov; proposal):** F2a's F1 carries plus its plan row come to about 460–510 lines, over 400, so F2a runs as **F2a1** (the F1 carries) then **F2a2** (land on the map), both in F2a's slot above. The order is otherwise unchanged. **F2a2 runs as F2a2a then F2a2b** (EA, 28 Nov): as one step it counted 485 lines.
- **Art port steps (EA re-size after ART0, 27 Nov; ruled 28 Nov 17:32 London, via CoS):** the EA proposed running ART1c, ART1d and ART1e after ART1b and before ART2. The CEO typed "Yes": they run right after F2b and before ART2. The order above now includes them in that slot.
- **What the map shows meanwhile:** today's look (coloured blocks with words), restyled by F1's buttons and chips. There are no swatches, no discs and no old art, so the first pictures anyone sees are the finished new art.
- **Does F3a make sense on its own? Yes, as a no-screen step.** F3a and F3b together are about 470–620 lines, which is over the 400 cap, so they must split. F3a changes nothing on screen, so it doesn't break "wait for the art". It runs while the CEO is judging ART2, so the builder isn't idle, and F3b then only adds the pack.
- F4a runs ahead of F3b and F3c while the CEO's ART2 look pass is open, and F3c still follows F3b directly (CEO typed "Okay" 5 Dec 03:41 London, via CoS; roadmap L122). That changes nothing on screen, because F4a shows today's look until F3b lands.
- Apart from that, steps run one after another, never in parallel. F3 stays after F2 (UX call): structure is the CEO's first complaint, and it keeps F3's cell styles out of a second CSS file. F4 needs F3a's picture plumbing, so it never runs before F3a. Night art comes with cozy 13.

## (d) Checkpoint rule for every future step (roadmap rule 9, PROPOSED in roadmap r16)
UX and the EA write this **placement card** before any step guide is written. CoS puts it in the step template after "Where <step> sits". QA rejects a guide without it. A step with no screen (like F0c) says so in line 1 and fills in line 4 only.
1. Lives at: <screen in the screen map> · tap path from the stage editor: <taps, at most 3>.
2. Changes or replaces: <existing screen, tool or ☰ row>. Never "a new section on a list page".
3. Seen at once: <what changes on screen as soon as the user taps it>. If it only shows in Test: <what changes in Test, and where>.
4. Data path: written by <file:line> · read by Test/play at <file:line> · demo or showcase data that uses it: <which> / <added in this step>.
5. Usable on landing: the earlier step that makes it usable is <step>, or the in-between step <x.5> goes first, or this step adds the minimum visible piece.
6. Proof: a 390×844 mock now. The handback has shots of the full tap path at 390×844 and 360, and adds a new row to the F6 tap-path smoke.

## (e) In-flight and queued work
- **11c1 (with ChatA now):** let it finish, and merge after QA. About 90% of it is engine rules (budgets read from project data, blocking Test and Build over a hard limit), which the overhaul doesn't change. Its one maker piece is a new Budgets row on the project page (`tools/maker/budgets.ts`, 42 lines), which F2 moves into ☰ Budgets. Holding it would cost a re-trial with nothing gained.
- **CN-029 and the pools gate:** they land early, in F0c. CN-029 has no screen, and the gate stops Test and Build passing stages that fail in play.
- **11c2 (app name and icon), phone maker A1/A3, and playing weighted pools and waves:** on hold. At the team pause after RE they are weighed by whether they help Milestone 1's end goal (whole-screen cohesion; roadmap r16d, CEO 14 Dec 2026 15:41 London, via CoS); if they serve it, they are added, and if not, they stay out of Milestone 1. Each then needs a placement card and is re-based on the new layout. A1/A3 shrink a lot, because F2a and F4 already do most of the phone layout.
- **No APK export (CEO 2026-11-27 09:40 London, via CoS; follow-ups confirmed 13:57 London):** Build game (☰ row, F2a; full export at step 36) has two paths: a browser / io-site zip, and a store path that hands the creator the files plus a wrap-it-yourself guide for Google Play or the App Store. The official engine never builds, signs or uploads an APK, AAB or IPA. Offline also means a player can unzip the zip and double-click `index.html` from disk, so the export must be self-contained (no fetch or XHR of local files, and no ES module loads from `file://`; inline or embed data and assets). A1/A3 are an internal debug maker APK for the CEO's own phone tests only, never shipped, never a maker button. The 11b debug APK stays for showcase phone checks, internal dev/test only. **Import B1 and project backup B2 move to step 36**, not earlier. B1's Import button still sits on My games (2 taps from the map) when it lands.
- **Cozy (12+):** waits until after Milestone 1 (and the CEO's Milestone 2 call; roadmap r16c, CEO typed "Yes" 14 Dec 2026 15:27 London, via CoS), plus the D1 rule that every new thing ships with a picture.

## (f) CEO decisions (short)
1. ~~Prototype as the look target~~: **ruled 27 Nov 03:53.** The prototype is something to work towards, not the definitive end. Nothing from it ships unless the engine actually ships that feature, and the layout follows the roadmap. Reworded in (a). Shots are copied as direction only, never code.
2. ~~Art source~~: **ruled 27 Nov 03:28, corrected 03:34.** The goal is a high-quality default style made by code, with the method open. ART0–ART2 go before F3b (§ (g)). This raises decisions 5–7.
3. ~~More attacks~~: **ruled 03:53: keep two for now.** F5b is dropped. EA-4's sizing stays on file for later.
4. ~~11c1~~: **ruled 03:53: yes.** 11c1 finishes and merges, then F0c (CN-029 and the pools gate).
5. ~~Art method~~: **ruled 27 Nov 20:14 and 20:16 London (via CoS).** Style B r6b is the best so far and the baseline, though it still needs more rounds (20:14). The method is to port the Python bake recipes to JavaScript in `tools/art-bake/`, so the maker draws the art from recipes (20:16). This replaces M1, M2 and M3, and the 04:57 "M3" card is void. Building on r6b now and swapping in better art later is CoS's recommendation, not a CEO ruling. The details are in `docs/maker/art-style.md`. The EA re-sizes ART1a and ART1b (L73, L147–L150) against it. § (g).
6–7. ~~Locked set and interim swatches~~: **ruled 03:53: "wait for art to be done first".** No interim swatches or discs, and the locked 9 Nov set is not used as the default (it stays as a reference). The map gets pictures only when the new art is done (F3b after ART2). Until then it keeps today's look under the F1 kit.
8. ~~APK export~~: **ruled 27 Nov 09:40 (via CoS); follow-ups confirmed 13:57 London.** No APK export from the official engine: Build game (step 36) gives a browser / io-site zip and a store wrap-it-yourself guide; TileEngine never builds, signs or uploads an APK, AAB or IPA. Offline includes opening `index.html` from disk, so the export must be self-contained. The 11b debug APK and a private maker APK (A1/A3) stay internal for the CEO's phone tests, never shipped. Import B1 and backup B2 move to step 36. This is about the engine not exporting APKs, not about the engine app's own store build.

**Ruled, was open:** 9. **F3c method (r9): C, the cached hybrid, ruled by the CEO** (placement card, 5 Dec 2026 20:09 London; Chief Of Staff holds his typed confirmation). The EA, UX and DSK backed C and Modes had no objection. Merging F3c-a is gated on the F3c-T2 phone tables passing the rebuild gate (§ (i)). The tile size (r6b's main bake is 48 px, the plan says 32 px) stays at 32 px unless the CEO rules otherwise.

## (g) Art quality overhaul: ART0–ART2, before F3b (CEO rulings 27 Nov 03:28 and 03:34)
**Goal:** a **high-quality default art style, made by code**, for the engine and the games made with it.
- The prototype's code-drawn art was a good baseline. But trees, houses, water and grass look low quality, so the map must not go live with it (03:28).
- **The method is ruled (27 Nov 20:16 London, via CoS):** port the Python bake recipes of style B r6b (the baseline, 20:14) to JavaScript in `tools/art-bake/`. This replaces M1, M2 and M3, and the details are in `docs/maker/art-style.md`. (At 03:34 the method was open; three.js was only the CEO's example.)

**Fixed whatever the method:**
- **For ART1–F3b,** art is made offline and saved as PNG pictures (a "bake"), and the engine and games load those PNGs, as they do today. So for these steps the method decides how good the art looks, never how fast it runs on a phone. **Later (roadmap row RE, § (h)),** the engine runs the same recipes on load; the PNG bake then stays as the port check and a fallback.
- Everything stays offline, and TileEngine never calls an outside service.
- Top-down three-quarter view on the **square** grid, 32 px tiles (EA-7.3; Test draws 16 px today, which F3a changes). Tall things (trees, houses, units) overlap the row above, which the engine already draws correctly (EA-7.3).

**The candidate methods (history: ART0 is ruled, and the recipe port replaced M1, M2 and M3)**
| Method | How it works | Look quality | Phone performance | Offline | Costs and risks |
|---|---|---|---|---|---|
| ~~**M1. 3D pre-render**~~ (replaced) (three.js or plain WebGL) | Small 3D scenes built from shapes, with one shared light and camera, rendered to PNG in headless Chrome | Highest depth: real light, soft shadows, solid trees and houses, smooth water frames | Same as today (PNG) | Yes | Needs a library in the bake tool only (three.js, MIT; EA-7.1 shows it can be fenced off). Can look like generic 3D unless styled. The EA proved a bake on the box (`ea-shots/art-bake-proof/`) |
| ~~**M2. Height-lit 2D**~~ (replaced) ("2.5D") | Code paints each thing as colour plus a height map, then lights it like 3D in plain canvas code | Close to 3D shading with a painted feel. Strong on grass, stone, water ripples and roof tiles | Same (PNG) | Yes | No new library. Builds on the painter we have (autotile, palettes, own PNG writer). Tall shapes (trees, houses) are harder than M1 |
| ~~**M3. Better 2D painting**~~ (replaced) (canvas, today's route, improved) | Layered noise, gradients, shading and hand-tuned shapes | Medium-good. Its ceiling showed in the axe and sword tests (scores about 0.60–0.72) | Same (PNG) | Yes | Cheapest, but it's what the CEO judged low quality. Only worth it with a clear new technique |
| ~~**M4. SVG vector painting**~~ (not taken) | Shapes with gradients and filters, baked to PNG | Crisp and clean, but flat | Same once baked (live SVG would be slow) | Yes | Tends toward the flat "website" look the CEO rejected for the UI kit |
| ~~**M5. Shader painting (SDF)**~~ (not taken) | Small GPU programs describe smooth shapes and soft light, rendered to PNG | High, smooth and stylised | Same (PNG) | Yes | No library, but the hardest to write and maintain, and slow to add each new thing |
| ~~Live 3D in the game~~ | WebGL running on the phone | High | **Rejected:** battery, heat, mid-range phones (S21 Ultra target) | Yes | Changes the engine's renderer |

**UX recommendation (history):** M1, M2 and M3 went on the ART0 sheet. The CEO's ruling replaced all three with the B r6b recipe port.

**The locked 9 Nov set:** replaced as the default. It stays in `painter-proto/locked/` as a reference and isn't shipped in templates. The starting colours are B r6b's ramps (`tools/art-bake/palette.json` from ART1a; art-style.md § 3), and its palettes (ashroad, moonlit) stay as references. Night versions come later, baked from the same scripts with a night light (cozy 13).

**The steps**
- **ART0, method pick (done: ruled 27 Nov 20:14 and 20:16 London, via CoS; B r6b is the baseline and its recipes are ported to JavaScript).**
  - UX wrote `docs/maker/art-style.md` (r3, sha256 `8f62dd28…`): camera, square tiles, light, the B look, palette, the port check and readability at 390 px.
  - **One side-by-side sheet.** Columns: M1, M2, M3 and today's art as the baseline. Rows: the same 5 things (grass, water with 2 frames, a tree, a house, one unit).
  - It's shown at real size on a 390 px phone map and at 4× zoom. The CEO judges by eye.
  - One round; no open-ended iteration (lean usage).
- **ART1a to ART1e, the recipe port (builder).**
  - It lives in `tools/art-bake/` with its own `package.json`, as the `tools/pixel-suite/` precedent does (EA-7.1). `npm run green` and the engine's dependencies stay unchanged, and a test fails if a bake library ever reaches the root `package.json`.
  - ART1a is the core and one sample recipe (the r6 crate): 387 lines, trialled. ART1b adds the shared blocks and simple props (330–390), ART1c the stamps, trees and bushes (350–400), ART1d the houses and units (350–400 per part if it splits), and ART1e the ground tiles, water frames and 47-mask edges (300–380). ART1b–ART1e are estimates; the EA re-sizes each in its kit.
  - Re-sized after the ART0 ruling (EA, 27 Nov): the rig is plain TypeScript run by Node, with no library, no browser and no Chrome pin. Each recipe matches the frozen Python recipe pixel for pixel (the checkpoint sprite PNGs add the scene's haze pass; art-style.md § 5). Each kit carries the Python sources and checkpoint PNGs under `handoff/steps/tests/`, outside the 400 count.
  - The check runs in green: each step's shipped test re-bakes in memory and pins every sprite's pixel sha256 to the Python bake's. ART2's committed PNGs are the master copy of the pack.
- **ART2, first pack (art scripts 200–300 lines per part; PNGs count 0).** Split by the EA into ART2a–ART2b4 (row L80); ART2a is merged (PR #129): grass, path and pond with blob47 edges, 8 water frames, two oaks and the red house in `tools/art-bake/pack/` plus `pack-manifest.json`.
  - The six terrains with autotile edges (ART2b1 adds stone, rock and bloom from the paint ramps), animated water (8 frames), 2 trees, a house (F4 places objects), and the 6 units (idle and walk, 4 directions): ART2b2 the 5 humanoids' idles from a body + garment recipe (bake-side only), ART2b3 the Wolf's idle, ART2b4 the walks.
  - It uses the format's existing `tileset`, `sprite`, `clips` and `maskSet: blob47` (EA-7.4).
  - **DSK rules three points before the F3b guide:** the pack's origin and credit, how ground is worked out from painted terrain, and `map.tile` (EA-7.4).
  - **Gate:** the CEO's eye on a 390 px map sheet, at most 2 rounds. Before any walk (ART2b4), the 6 units' idles and the 32 px silhouette sheet go to the CEO's eye pass via CoS.
- **F3a and F3b:** see (c). F3a is plumbing with no visible change, run while the CEO judges ART2. F3b brings ART2 in after his pass.
- **Things with no art yet (crops, potions, recipes, bed, cozy props).**
  - Made in the same rig with the same light, camera and palette, so they match.
  - Each cozy step adds one small art script per new thing (about 30–60 lines, inside its 400), for example crops in 4 growth stages, a potion, a recipe card or the bed. The bake check covers them.
  - Line 4 of the placement card says "pictures: <art scripts added>".
  - Users can still bring their own pictures.

**Owners:**
- UX: `art-style.md`, the ART0 sheet, and review sheets at 390.
- EA: the rig's design, the sizes after the pick, the hash check, F3a/F3b.
- DSK: the three format points.
- A builder: ART1a, ART1b and the ART2 art scripts.
- CoS: the CEO's gates, and whether a second builder takes the art steps.
- QA/CoS: name `tools/art-bake/pack-manifest.json` as a generated file in each art guide, so it doesn't count toward the 400 (EA-7.1).

**Risk:** only F3b waits on the CEO's pass of ART2. Everything else keeps moving.

**CEO decisions this raises (in (f)):** 5 (the method, by eye) is still open. 6–7 were ruled at 03:53: wait for the art, with no interim swatches.

## (h) Recipes in the engine (CEO plan, 29 Nov 2026, via CoS; r9)
This is where the bake goes after the port. It is direction, not a step: roadmap row RE is PROPOSED and needs a design pass by the EA, UX and DSK before any guide. Slot (roadmap r16c, CEO typed "Yes" 14 Dec 2026 15:27 London, via CoS): RE runs right after F6 as the first part of Milestone 1; it still needs this design pass before any step guide. For that design pass (CEO typed, 15 Dec 2026 01:29 London, via CoS): UX leads every bake-script code change; outside AI only creates recipe data within the rules and never changes code; baked pixels are a cache only.
1. **Recipes live in the engine.** Each object (oak, barrel, house, fence, lake, stone, bush) is a small JavaScript recipe built from shared blocks: sun direction, palette, outlines, materials (wood, stone, iron) and contact shadow. A recipe draws that object's pixels. `tools/art-bake/` is where these recipes are being ported now (ART1a–ART1e).
2. **A map is a list, not a picture.** A map file says things like "oak at cell 3,4", "barrel by the red house", "lake here", plus any new recipes it uses. Nothing is flattened.
3. **The engine renders it on load in the editor and in Test.** It runs each recipe, places the pixels on the map, then adds the lighting and weather layers on top (F3c and later; § (i)). A built game ships the frozen output, unless a later ruling lets built games run recipes after a cross-device determinism check (roadmap row RE).
4. **Everything stays editable.** The engine knows every object separately, so the maker can drag the barrel, delete a tree or recolour a roof in the stage editor. Saving keeps the list and the recipes. A whole map or single pieces can be saved or shared to the library and the hub.
5. **Why it isn't automatically 1:1 with the bake:** sprites are pixels and carry over exactly. Layout and neighbours (a barrel's shadow falling on a house wall) are worked out live, because makers place things anywhere. The lighting and weather passes are rebuilt in the renderer.
6. **Later: user and AI recipes** from the same blocks, as data (ops), never JavaScript. The engine checks every new recipe against the style rules (palette, light direction, outline, size) and runs it with a fixed op budget; code recipes stay in the editor in a locked box and ship their frozen output. A recipe shared from the hub is ops data or frozen output, so it can only draw pixels. AIs build maps through recipe ids and parameters, never by painting a flat image.

**EA answers (owner check, 29 Nov):** editor and Test run recipes on load; built games ship frozen output by default, because shipped recipes use `Math.sin/cos/atan2` (`tools/art-bake/recipes/oak.ts`, `barrel.ts`), which engines may approximate differently, and the port is pinned on one engine only. Running recipes in built games needs a later CEO call after deterministic maths and a matching pixel fingerprint on the S21 Ultra, Red Magic 9 Pro and iOS Safari. First-party recipes are reviewed code; user and AI recipes are ops data with an op budget counted in block calls and pixel writes; code recipes stay editor-only in a Worker and share frozen output. Recipes live in their own folder, not `src/core`, `src/sim` or `src/paint` (the `paint-integer-only` gate bans their trig).

**DSK format (2026-11-29 R3):** map `objects[]` (project-format §6.4) is already the object list. Each entry names exactly one of `assetId` or `recipe: {ref: "<recipeId>@<version>", params?, seed?}`; both or neither is a hard error on that object. Baked pixels are a derived cache keyed by (ref, params, seed), never stored; a roof recolour is a per-placement `params` override; recipe documents are versioned and immutable once published, and a project pins the version. An optional field keeps map v5; it needs a CN when built. **Open conflicts for the design pass:** (1) ground and water stay tile layers (PL13; 2026-11-27-art-f3 A2), so RE covers placed objects only, and "lake here" as a recipe needs a separate ruling; (2) export: project-format §10 r18 never exports `sprite-recipes/` or `code.src`, so exported games ship frozen output until a later ruling; (3) no relational positions: "barrel by the red house" is editor wording, the file stores the absolute `at`; (4) asset ids are content hashes, so the closure (§7.2) and H3 need a recipe-side rule (a missing recipe ref is H3); (5) hub, user and AI recipes are style-checked as an import-time reject.

## (i) F3c method: open decision (r9; the EA, UX and DSK back C, Modes has no objection; the CEO rules)
The CEO said his F3c call "could be a wrong judgement" and to prioritise what works. Two older notes point the other way: `docs/research/renderer-research.md` L188 ("baked blob shadows … No dynamic occluder shadows") and § (g) L145 ("Night versions come later, baked from the same scripts with a night light"). Neither side overrules the other here. What the shipped renderer already does (EA owner check a1): it draws only when something changed (`src/runtime/render/dirty.ts` L3–L10; `raf-driver.ts` L84); tile layers are baked into 16 × 16-tile chunk canvases in an LRU with a 32 MiB budget (`chunk-plan.ts`, `canvas2d.ts` L18, L51–L61, L146); the light layer is already a cached layer (`light.ts` L24; `canvas2d.ts` L80–L100); and only `normal` and `add` exist (`DrawOp`, `types.ts` L14), with no multiply anywhere in the engine.

| | A. Runtime passes over the composed map | B. Baked (renderer-research L188, plan L145) | C. Cached hybrid |
|---|---|---|---|
| What it is | The shadow layer, grade, vignette, shafts and sky band rebuilt on every drawn frame | Blob shadows baked into each sprite or ground mark; night as a second baked picture set swapped by `createMoonlit` | Shadows and sun shafts composed on map change into a chunk-cached layer; grade, vignette and sky band composed on view change into one screen-space layer; both drawn with multiply; small per-unit contact shadows stamped each drawn frame; at most two full-viewport multiply passes; night stays the shipped moonlit swap plus wash until row 13 |
| Phone cost | Cost is the build, not the blit. The renderer already draws only when something changed (`dirty.ts` L3–L10) and keeps cached canvases (`canvas2d.ts` L18, L51–L61, L146). A layer rebuilt on every drawn frame pays its rebuild each time. A whole 64 × 64 map at 32 px and 1× is 2048 × 2048 × 4 bytes, about 16 MiB; the chunk caches never hold that much | Lowest at run time; night sets double decoded memory for swapped sheets (renderer-research L173) | Near today's frame cost: the layer is rebuilt only when the map or the fit changes. Memory is about 1 MiB per visible 16 × 16 chunk (512 × 512 × 4), inside the existing 32 MiB cache budget |
| Look | Matches the r6b baseline: shadows merge, fall on neighbours, grade and vignette are whole-map | Can't merge shadows or fall on neighbours that makers place anywhere; grade and vignette can't be baked per sprite, so the graded-village check (art-style L60) can't pass, and art-style § 4 says the passes are not baked into sprites (L52) | Same as A for everything static; moving units get simpler contact shadows |
| Fits § (h) | Yes | Poorly: baking per placement undoes "a map is a list" | Yes |
| Rules it touches | Same as C | None new | DSK (2026-11-29 R2): no stored format change beyond ART2's shadow shapes; the multiply is engine-internal (`DrawOp`), derived and never stored, the stored `Blend` (`core-types.ts` L357) is unchanged, and the layer cache is never saved. EA/QA: amend the palette-closure exemption list (renderer-research.md L227(c)) with the named ops shadow, grade and vignette (§ (j) 4) |

**Desktop proxy (EA, PROXY ONLY; headless Chrome, software raster; `share/roadmap-r16/EA-proxy/`):** baseline p50 4.8 / p95 6.6 ms; A p50 11.7 / p95 16.6; C p50 10.6 / p95 11.7; C with a second full-viewport multiply pass p50 17.2 / p95 18.8. The case for C is the number of passes and the p95, not a large p50 win. A GPU phone will differ; this is not a device number.

**Recommendation on technical merit: C, the cached hybrid, subject to the gates below.** B is out on merit: it cannot merge shadows between placed objects, it fails the graded-village check, and per-placement baking undoes § (h). A and C are one design split by one question, when the layer is rebuilt; on the shipped dirty-driven renderer, rebuilding on change and blitting on draw (C) dominates rebuilding every frame (A). Canvas2D's `multiply` mode needs no new backend: `Ctx2D.globalCompositeOperation` is already a string (`canvas2d.ts` L4); the engine adds `"multiply"` to `DrawOp` and one branch in `paint` (about ten lines). The engine has no multiply today.

**UX look gates (owner check, 29 Nov):**
- C1, vignette: drawn as a per-frame overlay on the viewport, not inside the cached chunks.
- C2, warm grade: applies to units as well as the map (for example a ramp-level pre-grade of the sprite sheets at load, one set per weather; the EA picks the method); nothing on the map is ungraded.
- C3, chunk seams: no visible line or double-dark seam where chunks meet, checked at 4×.
- C4, unit shadows: a unit's stamped contact shadow sits within 2 levels per channel of a static cast shadow on the same ground.
- Gate on the F3c-T shots: at 1×, the L60 graded-village check against the Python r6b checkpoint (within 2 levels, 0 px off by more than 2); at 4×, C3 and C4. Until the shots exist, the answer is "C, subject to gates".
- Open between UX and the EA: UX keeps the sky band in the cached (world-space) layer; the EA puts it in the screen-space layer keyed by the fit. F3c-T settles it.

**F3c-T, the trial (first deliverable of the F3c guide, before any look work; a builder step with a result table):**
- Demo map: 40 × 40 tiles at 32 px (9 chunks), built from the ART1 props at hand (oak, bush, fence, crate, barrel, rock, and the ART1d houses once merged): 120 shadow casters and 10 moving units, about a quarter of the ground animated water. Day only.
- Variants, same map and camera path: (0) baseline, today's renderer with no F3c layers; (A) the shadow layer rebuilt on every drawn frame; (C) the design above.
- Conditions per variant (at least 600 drawn frames each): (i) still view, 10 s, after a tap that moves one unit; (ii) a scripted pan across the whole map, 6 s; (iii) ten object placements in a row, each dirtying one chunk.
- Metrics: drawn-frame time p50, p95, p99 and max (timing lives in the trial page, as the s6d readout does; `performance.now` is banned in `src/`); dropped frames at the panel's rate (8.3 ms at 120 Hz) and with the 60 cap; `canvas2d.stats.bytes` and the build counters; JS heap and the Android graphics memory figure; chunk rebuild time after one placement; full-map first-draw time. Baseline instrument: the s6d frame readout (health-2026-11-25.md L123).
- Pass thresholds (EA proposals; QA and the CEO may change them): on each phone, C versus baseline p50 +2.0 ms or less and p95 +4.0 ms or less, and C's p95 ≤ 8.3 ms in conditions (i) and (ii); dropped frames ≤ 1%; extra memory ≤ 8 MiB over baseline with total `stats.bytes` inside its budget; a chunk rebuild ≤ 16 ms; no context loss in a 5-minute soak. If C fails on one phone and A would also fail, the fallback is fewer passes (fold grade and vignette into the shadow layer), not B.
- Device numbers: the builder ships the trial page; the CEO runs it on the S21 Ultra and Red Magic 9 Pro via CoS and pastes the table; QA checks it against the thresholds. A desktop proxy run goes in the handback labelled "proxy only".
- Draw order to try: the layer over the composed map (as staged). Ground shadows between ground and standing things (so shadows never darken unit sprites) is a trial variable needing one more draw command at `chunk-plan.ts` L35–L36, not a design.

The CEO ruled C on 5 Dec 2026 20:09 London (placement card; Chief Of Staff holds his typed confirmation). Merging F3c-a is gated on the F3c-T2 phone tables passing the rebuild gate; UX's look gates still apply to F3c-b.

## (j) Wording fixes for docs that contradict § (h) (r9; proposals)
1. `docs/maker/art-style.md` L62 (UX owns it; propose, don't edit here). Today: "The port stays in `tools/art-bake/` with its own `package.json`. No bake code or library reaches the root `package.json`, the engine or games." Proposed: "During the port (ART1a–ART2) the recipes stay in `tools/art-bake/` with its own `package.json`, and no bake code reaches the root `package.json`, the engine or games. Moving the recipes into the engine is a later, separate step (roadmap row RE, plan § (h)), with its own guide."
2. This plan, § (g) L129: reworded in r9 (see the bullet under "Fixed whatever the method").
3. `docs/sprite-recipe-architecture.md` L14 (box only, EA owns it). Today: "Code recipes run only in the editor, inside a locked box with an op budget. Shipped games never run user code; they get the code's frozen output." Proposed (EA owner check, b4): "Code recipes run only in the editor, inside a locked box (a Worker with no network or storage) with an op budget counted in block calls and pixel writes. Shipped games never run user or AI code; they get the frozen output. First-party recipes written and tested in this repo run on load in the editor and in Test, and run in built games only if the determinism check in roadmap row RE passes. A recipe shared through the hub is ops data or frozen output, never JavaScript source."
4. `docs/research/renderer-research.md` L227(c) (public, EA doc; the operative fixed-transparency rule). Proposed (EA owner check, a5): "(c) The palette check exempts only the named ops at fixed steps: fade and see-through, wash, dim, glow (`add`), and, from F3c, **shadow (`multiply`), grade and vignette**. Each is drawn only on its own layer, with alpha in whole 32nds (k/32), over pictures that stay ramp-exact. The check runs on the sprite and tile sheets before compositing and on each layer's own pixels." The layer step sets are for DSK and QA to fix in the F3c guide. The private step docs are not edited.

## (k) Private render and art inputs (r9; from tileengine-private, cited by path, nothing copied)
1. **The light model F3c must fit:** `handoff/steps/step-31-light-glow.md` L18, L23, L25, L28. It covers stepped darkness, torches stopped by walls through `createSight`, stepped glow at whole-32nd alphas, and the moonlit swap with no tint. Also `handoff/change-notices/CN-010-light-format.md` L12 (`nightVariant`). Draw bands are `base, fxGround, wash, fxAir, glow, flash, ui` (`types.ts` L12); F3c layers must say which band they sit in.
2. **No multiply precedent in the engine.** Sprite Studio's night preview used a multiply tint (`handoff/steps/step-27-render-core.md` L192); that carry moves it to the moonlit swap, and `docs/research/renderer-research.md` L173 rejects tint as a night method. The renderer draws only `normal` and `add` (`src/runtime/render/types.ts` L14; `canvas2d.ts` L40–L47).
3. **The fixed-transparency rule** is QA's palette-closure exemption list: only named ops (fade and see-through, wash, dim, glow) at whole 32nd alphas (`handoff/steps/step-31-light-glow.md` L25, `docs/research/renderer-research.md` L172 and L227(c); `step-27-render-core.md` L189 points to it). It has been widened once already, for additive glow (`light.ts` L63, L71). F3c adds shadow, grade and vignette as named ops (§ (j) 4).
4. **Small-sprite lessons:** `docs/maker/ux/design-notes/sprites.md` L16, L19, L34. Sprites go muddy at small sizes because of averaging downsample, a fixed 1 px outline and ramp collapse; the fix is a size-aware grammar and selective outline. ART2's 32 px readability check should test these.
5. **Tree wind:** the reference is `docs/maker/ux/design-notes/animated-world.md` L47–L70 (CEO-approved for step 32; L70 asks whether gusts are on by default). The shipped sway bake does the 1 px whole-pixel loop and a travelling wave at 45 px/s on a sprite's edge band (`bakes.ts` L2–L3, L40, L72; `motion.ts` L36–L43). Per-clump layers and gusts with still air are not shipped. Each would be a new engine step, and neither is in row F7. The ART1c oak and bush do not record a `trunkFrom` yet, which the sway bake needs (EA owner check).

## § EA
Engine Architect (EA-9 for the EA), 2026-11-27 ~03:10 London. Checked on a fresh clone of GitHub main at **`4206abf6`** (a local clone, still main's tip). Headless Chrome shots at 390×844 are in `ea-shots/`. Nothing pushed or sent. **EA edits above the line:** one, in (b) item 4 (the second card isn't hidden; it's half below the fold, and units that already hold an attack see fewer cards). Everything else of UX's r2 stands as written.

### EA-1. Items 3 and 4: UX's causes are confirmed; added cites
- **3(a) is confirmed by a run.** `tools/maker/widgets.ts` L14 draws picker options as `class="btn"` with `aria-pressed`. `app.css` L8 styles `[aria-pressed="true"]` only on `.choice`. In the run, Fire saved (`aria-pressed="true"`), but its colour was `rgb(47,91,255)` before and after, the same as every other option (`ea-shots/02-*`).
- **3(d), a fourth cause UX didn't list: a new effect is used by nothing, and the list can't link it to an ability.**
  - "+ New effect" writes `effects/effect_<ULID>.json` (`tools/maker/effects.ts` L77, `src/editor/effect/list.ts` L22-25) and lists it as "Not used yet" (`effects.ts` L22).
  - It is used only when an ability's Effect answer names it (`list.ts` L16). That answer is set elsewhere: unit → ability → Effect row (`tools/maker/ability-panel.ts` L35-41).
  - Test reads it only for `basic-attack` and `line-shot` setups (`tools/play-stage/project.ts` L53-59).
  - A unit with no ability setup casts the stock house attack instead (`tools/play-stage/fx.ts` L32-36).
  - In the demo template only the Archer holds those setups (`setup_…04`, `setup_…05`), and there is no `effects/` folder.
  - So editing an effect changes nothing anywhere until you open the Archer's ability and pick it. Even then it shows only when the Archer attacks in Test.
  - **Fix (F5, about 30 more lines):** a "Use it on…" row on the effect page lists the attacks and sets the answer, plus the live preview UX planned.
- **3 is a code bug (3a) plus design gaps (3b-d).** It's not a data gap, although the demo could also seed one used effect.
- **4: what step 10 promised.**
  - The 10d guide's Goal says "the 10 BTF effects (Purple Drop, Holy Blade, …)" in the Effect row. Those are *looks*, not abilities.
  - No guide line promises five abilities. I searched every step guide and the roadmap.
- **4: why the picker is short.**
  - + Add ability lists a catalogue row only if it is in `WIRED` (`src/rules/behaviours/wired.ts` L2-9), is a `primary`, and the unit doesn't already hold it (`src/editor/unit/add.ts` L22).
  - The catalogue has 12 primary attacks: basic-attack, line-shot, pierce-line, radial-volley, sky-drop, splash-hop, random-strikes, multi-attacker, lane-sweep, cross-burst, cone-sweep and orbit-ring. Only the first two are wired, because the battle rules hard-code them (`src/rules/battle/battle.ts` L50 and L65, `src/rules/turns/bot-ability-priority.ts` L28 match only `"line-shot"`).
  - Wired-only is a standing rule (step-05 guide L58 "No button before it works … left out, not greyed", L69 H5).
  - **It's a design gap, not a bug.** The smallest fix is F5's compact cards plus the count. More attacks are decision 3 (EA-4).

### EA-2. Ruling on D1 and L2a, and how the locked art ships
**[Amended by EA-7.4, 03:50]** After the CEO's 03:28 ruling, F3 imports the **ART2 pack**, and the locked 9 Nov set is reference only (not shipped, not a fallback). Read "locked art" below as "the ART2 pack". In the format bullet, read the new kinds `tile`/`unit-sprite` as the existing §6.2 kinds `tileset`/`sprite`. EA-7.4 lists what DSK still rules.
**EA ruling: D1 and L2a merge into F3, as UX wrote.** They are one change seen from two sides: the same picture table feeds the maker cells and Test. Splitting them would ship pictures in Test while the map stays words, which is exactly the complaint. My reading of the two:
- D1 = bring in the locked art and draw it in Test and in the map.
- L2a = the look of the map cells.

**F3 scope (day art only):**
- ashroad ground tiles and the 6 locked unit sprites (knight, archer, mage, rogue, cleric, beast);
- units with no locked art (Villager, Crate, Merchant) get the side-coloured disc plus initial from UX's spec;
- objects and buildings (7 plus 6) come with F4b's Objects rows, after F3b, because the maker can't place objects yet;
- the moonlit night set comes with cozy step 13 (day/night).

**How the art ships:**
- **Format (owner DSK, before the F3 guide):** a short DSK note.
  - `project.assets` gets kinds `tile` and `unit-sprite`, next to `background`.
  - `units/*.json` `sprite` (already read at `src/project/read/unit.ts` L18) names an asset id.
  - A map-level table binds tile ids to tile assets.
  - The import converter rulings already allow this (project-format L754-772).
- **Bake (owner EA, outside the counted lines, not the builder):**
  - render the locked 2026-11-09 painter outputs to PNG from the old repo's `painter-proto` (read only, nothing edited);
  - check each against the `MANIFEST.json` hashes;
  - hand the PNGs plus a hash list to the builder as fixed inputs, like the showcase files.
- **Where the assets live:** as project content (R14-1), not as an engine library.
  - PNGs under `data/templates/demo.tileproj/assets/` and `fixtures/demo.tileproj/assets/`, with `credit` filled in.
  - The registry lines go in each template's `project.json`. 11c1 also edits those files, so **F3 must start after the 11c1 merge.**
- **The 400 gate:** PNGs are binary and not counted. The registry JSON, the code, tests and smoke are counted. My estimate is still 300-380: maker cells about 120, play stage about 100, registry about 25, tests and smoke about 100.
- **Owners:** the builder writes all code. DSK owns the format text. The CEO picks the art source for things with no art (decision 2).

### EA-3. Order, sizes, the 11c1 slot, CN-029, the pools fix, and F3/F4
**11c1's maker files are** `tools/maker/home.ts`, `app.css`, `budgets.ts` (new), `export.ts` and `test-launch.ts`. It also edits the template and fixture `project.json` files, `src/project/load/{read-project,budgets,index}.ts` and `src/editor/project/test-gate.ts`.

| Order | Step | Goal (one line) | Size | Shares files with 11c1 | Start before the 11c1 merge? |
|---|---|---|---|---|---|
| now | F0 + prep | UX shots and style-spec. DSK asset note. EA art bake and hashes. Trial clones | docs or data | no | **yes** |
| 1 | 11c1 | finish and merge (UX and EA agree) | built | n/a | n/a |
| 2 | F0c carries | CN-029 (staged data, no screen) plus the **pools gate**: Test and Build refuse weighted or waves pools with a plain reason | 80-140 | yes (`read-project.ts`, `test-gate.ts`) | no |
| 3 | F1 look kit | buttons, icons, chips with a ring | 300-380 | yes (`app.css`, `home.ts`) | no |
| 4 | F2a menu and land on the map | open on the stage editor; ☰ sheet; stage switcher; delete the project page; rebase every smoke and test | 340-390 | yes (`home.ts`, `budgets.ts` mount, Build row in `home.ts` L169-195) | no |
| 5 | F2b My games | hero card, Continue, reopen the last stage | 120-180 | `home.ts` | no |
| 6 | F3 drawing hookup | pictures in the map and in Test | 300-380 | template `project.json` | no |
| 7 | F4 stage tool bar | bottom tools, Objects (Units palette cut 2 Dec) | 300-380 | no | no (needs F2a and F3) |
| 8 | F5 see abilities and effects | compact cards, swatches, live preview, "Use it on…" | 300-380 | no | no (needs F1) |
| 9 | F5b two more attacks | only if the CEO says yes to decision 3 | 300-350 | no | no |
| 10 | F6 tap-path smoke | walks the screen map | 120-200 | no | no |
| then | 11c2, A1/A3, pools in play, cozy 12+ (B1 import and B2 backup move to step 36) | each with a placement card | | | |

- **CN-029 (a structural ask for UX).** UX's (e) holds CN-029 until F6. I'd land it right after the merge, inside F0c.
  - It is 11c1's staged budget data. It has no screen, so it needs no placement card.
  - Holding it leaves main on known-wrong budget values for seven steps.
- **The pools fix belongs in F0c, as the gate half only.**
  - Today `playDocsOf` calls `readStage(stage, { picks: 0, waveUnits: 0 })` (`tools/play-stage/project.ts` L66). So a weighted or waves pool passes readProject, the Test gate and Build, then fails in play with "play: stage".
  - A gate that passes broken stages is a structure bug. Making the gate honest is about 60-100 lines.
  - Actually playing weighted pools and waves is engine work. It waits behind F6 with a placement card.
- **The F2 size is over 400, so I split it into F2a and F2b.**
  - 14 of the 22 smokes pass through the project page:
    - 7 tap "Demo stage" after Create;
    - s5a, s5b, s6a, s9b, s10c and s10d use its sections;
    - s4c (stages and maps), s6b (levels), s6c, s7, s8, s11a and s11a2 (Build game) also use it.
  - Rebasing them costs about 50-70 counted lines.
  - Two tests render `projectScreen`: `tests/editor/project-home.test.ts` L45 and `tests/tools/play-stage-source.test.ts` L69. Rewriting those plus new ☰ tests is about 60.
  - The code itself is about 250-300 (☰ sheet and routing, switcher, opening on the map, Back→☰ in the `stage.ts` L148 bar).
  - All of that lands in F2a. F2b holds My games and Continue.
- **Budgets and Build game after F2.** Both become ☰ rows, and F2a moves both.
  - F2a edits only the mount point in `home.ts`. The bodies stay in `tools/maker/budgets.ts` (11c1) and `build-sheet.ts`/`export.ts`.
  - So F2a can't start before the merge.
- **B1 Import goes on My games** (when it lands at step 36).
  - Home (the games list) still exists in r2, reached by ☰ → My games or by a first launch.
  - So the Import button sits on My games: 2 taps from the stage editor.
- **F3 and F4: serial, F3 first.**
  - F3 rewrites `stage.ts` L97-109 (`tone`, `cellsHtml`), `tools/play-stage/looks.ts` and assets.
  - F4 rewrites the `stage.ts` L148 bar and the cell sheets, and its Objects tool shows F3's sprites (the Units palette was cut 2 Dec).
  - The hunks are apart, but F4 depends on F3, so they can't swap.
- **Structural ask: could F3 come before F2?**
  - F3 doesn't touch `home.ts` or the bar, so it doesn't depend on F2. Running it right after F1 (order F1 → F3 → F2a → F2b → F4) gives the CEO real pictures two steps sooner.
  - It needs F3's cell CSS in its own file (`tools/maker/cells.css`, not `app.css`) so that F1 and F3 don't collide.
  - UX to decide. I don't mind either order.
- **Size watch.**
  - F1 edits button classes in about 10 files. If its trial runs over 380, move the Undo chip to F4 (it was L2b's in `proposal.md`).
  - F5 rises to about 360 with "Use it on…" and needs a trial run.

### EA-4. Decision 3: wiring more attacks (size)
- **It's engine code, not data.**
  - The catalogue rows exist, but the battle and AI only know `line-shot` (EA-1).
  - Each new attack needs:
    - a rule def (`src/rules/battle/*.ts`);
    - a tile shape for targeting;
    - a bot priority line;
    - a `WIRED` entry and an adapter branch (`tools/play-stage/project.ts` L78-79);
    - a stock effect;
    - a card diagram;
    - tests.
- **Size:**
  - first, a one-time change of `battle.ts` L50/L65 and the bot's L28 from "line-shot" to a shape table: about 80-100 lines;
  - then about 90-100 lines per attack.
  - Two attacks fit one step (about 300-350, **F5b**, after F5 so they show as compact cards). Three need two steps.
- **EA's pick:** **pierce-line** (reuses the line targeting) and **cross-burst** (reuses the orthogonal reach). Cone-sweep goes in a second step if wanted.
- **The other option (show the rest greyed with "coming later")** breaks roadmap rule 2 / step-05 L58 ("left out, not greyed"). It needs the CEO to amend that rule. It would be about 40 lines inside F5.

### EA-5. Placement card: merged text for the step template
The real template is private: `tileengine-private` `from-public/handoff/STEP-TEMPLATE.md` (sha256 `5d38af09…`). Main's `handoff/STEP-TEMPLATE.md` is a 3-line pointer to it. CoS adds this section after "Where <step> sits", after the CEO's OK:

```
## Placement card (written by UX and the EA BEFORE the guide; QA rejects a guide without it; at most 12 lines)
1. Lives at: <screen in the screen map> · tap path from the stage editor (the opening screen): <taps, at most 3>.
2. Changes or replaces: <existing screen, tool or ☰ row>. Never "a new section on a list page".
3. Seen at once: <what changes on screen as soon as the user taps it>. If it only shows in Test: <what changes in Test, and where>.
4. Data path: written by <file:line> · read by Test/play at <file:line> · the demo or showcase holds data that uses it: <yes, and which> / <added in this step>.
5. Usable on landing: the earlier step that makes it usable is <step>, or the in-between step <x.5> goes first, or this step adds the minimum visible piece.
6. Proof: a 390×844 mock now; handback shots of the full tap path at 390×844 and 360; a new row in the F6 tap-path smoke.
```

**The current maker screens (main `4206abf6`, before F2), for the card's "Changes or replaces" line:**
- **My games** (`home.ts`): the game list, + New project, ⋯ (rename, duplicate, delete, restore).
- **New project:** Demo or Empty → Name it → Create.
- **Project page** (`project.ts` L9, `home.ts` L47): Save, Stages, Build game, + Add stage, Maps, Units, Levels, Effects, Test (11c1 adds Budgets).
- **Stage editor** (`stage.ts` L138-171): a Back/View/Background/Rules/Start new/Test wrap, word cells, an Undo bar, and the cell sheet (paint, place, links).
- **Unit sheet on the map:** Edit, Move, Delete, Test.
- **Unit editor** (`units.ts`): name, role, Health, Attack, team, Abilities, + Add ability.
- **Add ability** (`add-ability.ts`): Browse by goal → cards with diagrams.
- **Ability page** (`ability-panel.ts`): wired knobs, Effect row (None, saved, Built-in).
- **Effects** (`effects.ts`): the list, then an effect sheet with knobs, Duplicate and Delete.
- **Levels** (`levels.ts`), **Rules** (`rules-panel.ts`), **Background art** (`art.ts`), **Build game** (`build-sheet.ts`, Download and Share).
- **Test** (`test-launch.ts` → play stage): plays the stage, Back to the maker.

### EA-6. Asks for UX (UX r3: all taken. 1–2, 4–6 as written. 3: F3 stays after F2)
1. Move CN-029 out of the hold into F0c, right after the merge (EA-3).
2. Add F0c (CN-029 plus the pools gate) to the table in (c), and split F2 into F2a and F2b.
3. Decide whether F3 goes before F2 (EA-3). If yes, F3's cell CSS goes in its own file.
4. F5: add "Use it on…" (item 3d) and maybe seed one used effect in the demo. Re-size F5 to about 360.
5. In (f), decision 3 should cite EA-4: two attacks are one step, F5b. Greying needs a rule-2 change.
6. The placement card in (d): adopt EA-5's six lines (they add the data path and "usable on landing") or merge it into your five.

### EA-7. Review of r4 § (g): the art steps
Engine Architect (EA-9), 2026-11-27 ~03:50 London. Checked on a fresh clone of GitHub main at **`4206abf6`** (a local clone, still the tip). There are no edits to UX's text. I amended my own EA-2 (tagged at its top). Proof files are in `ea-shots/art-bake-proof/`.

**EA-7.0 Names (a structural ask for UX).** The art steps A0–A2 clash with the phone-maker steps A1/A3 in `share/s11/maker-apk-import-plan.md` and in § (e).
- The APK names have already gone to the CEO, so rename the art steps: **ART0** (style pick), **ART1a/ART1b** (rig, split below), **ART2** (first pack).
- This section uses those names.

**[EA, 03:40, after the CEO's 03:34 correction] EA-7.1 and EA-7.2 below assume three.js (M1). They apply as written only if M1 wins at ART0. Whatever the method, the rig stays in `tools/art-bake/` with its own `package.json`, and no art library ever enters the engine or the root `package.json`. EA re-sizes ART1a/ART1b (each at most 400) after the ART0 pick; an M2 or M3 rig has no library pin. EA-7.0 and EA-7.3 to EA-7.5 don't depend on the method.**

**EA-7.1 Where the rig lives. EA ruling: in the main repo, as `tools/art-bake/`, with its own `package.json`. Not in the private repo.**
- **Precedent.** `tools/pixel-suite/` already works this way:
  - its own `package.json` with one exact pin (`playwright-core 1.65.1`), described as "outside green";
  - its lockfile and `node_modules` are in `.gitignore`, like `tools/apk/`.
  - three.js has no dependencies of its own, so an exact pin is enough and no lockfile is needed.
  - I'd use `tools/art-bake/`, not a top-level `art-bake/`, to match that precedent. UX to confirm.
- **What green picks up:**
  - `npm test` runs only `tests/**/*.test.ts`. `tsc` includes only `src`, `tests` and `tools/host-example`. depcruise and `check-law`/`check-state` scan only `src`.
  - Only `eslint .` reaches `tools/` (`eslint.config.mjs` ignores list). That's fine: rig code gets the same lint as pixel-suite, so no ignore line is needed.
  - There's no `npm audit` anywhere in green or CI.
  - **The fence:** three.js isn't in the root `package.json`, so any import of it from the engine, maker or games fails at once. ART1a adds one test that the root `package.json` has no `three`.
- **Licence.**
  - three.js is MIT. A notice in `tools/art-bake/` is enough, and nothing of three.js ships in the engine or games.
  - The repo is proprietary but public on purpose (`LICENSE`), so the model scripts are visible. They're no more sensitive than the engine code, and the baked PNGs ship in the demo anyway.
- **Why not the private repo.** Builders deliver by pushing a branch to this repo, and the private repo is CoS-only ("Ask CoS for access"). Putting the rig there would break the builder flow and QA's G7 count.
- **Where the PNGs land.** The bake writes to `tools/art-bake/out/` (gitignored). F3 copies the passed pack into `data/templates/demo.tileproj/assets/` (and `fixtures/demo.tileproj/assets/`) as project content (EA-2, R14-1), next to `tools/art-bake/pack-manifest.json`, which records for each file:
  - the path, sha256, size, frame grid and clips;
  - the model script and its sha, and the three.js version;
  - the Chrome version.
- **The 400 gate (QA G7: `git diff --numstat`, excluding only `handback/` and the root lockfile):**
  - PNGs are binary and count 0.
  - Model scripts and rig code count.
  - The manifest is generated. **QA/CoS must name `tools/art-bake/pack-manifest.json` as a generated file in each guide**, or it counts.

**EA-7.2 ART1 size: it splits into ART1a and ART1b.**
- **Headless works on the box (proof).** A 10-line three.js scene (an orthographic three-quarter camera, a hemisphere light plus a sun, and a tree from a cylinder and an icosahedron) baked to a 64×96 RGBA PNG.
  - It ran in headless Chrome with `--use-angle=swiftshader --enable-unsafe-swiftshader`, through `playwright-core`.
  - Two runs gave the same sha `1d44fff9…` (`ea-shots/art-bake-proof/tree1.png`, ×4 view `tree1-x4.png`).
  - Hashes are stable only on the same Chrome and SwiftShader build. So **the committed PNGs are the master copy**. The check re-bakes on the pinned Chrome and fails on any difference; on another Chrome it reports, it doesn't fail.
- **Realistic counted lines:**
  - runner (page server, playwright, write PNG): about 40;
  - shared rig (renderer, the orthographic three-quarter camera, lights, palette ramps from `art-style.md`): about 70;
  - model helpers: about 40;
  - sprite-sheet packer (writes the §6.2 `frame`/`grid`/`clips`): about 50;
  - manifest plus hashes: about 25;
  - check script: about 25;
  - one sample model plus tests: about 50;
  - the frame driver (water frames, idle and walk in 4 facings by turning the model): about 50;
  - the autotile edge set (`blob47`, 47 masks per terrain, blending a terrain into its neighbour): about 80;
  - their tests: about 40.
  - **About 470 in total, which is over 400.**
- **The split:**
  - **ART1a, rig core: about 300–340.** Runner, camera and lights, palette, packer, manifest, check, sample.
  - **ART1b, frames and edges: about 200–260.** Water and walk frames, the blob47 edge set.
- **Model scripts count toward the step that adds them:** ART2 (200–300, its own step) and each cozy step (30–60 each, inside its 400), as UX wrote.

**EA-7.3 Draw order: Test is already depth-sorted, and the maker map gets it for free.**
- **Engine renderer** (`src/runtime/render/draw-list.ts`):
  - the ground layers draw first (L54);
  - then every standing thing (units and objects) is sorted by foot y, then column, rank and z (L66), and drawn anchored at its foot (`anchorPx` L11-14, bottom-centre by default);
  - the `above` layer (canopy see-through) draws after them (L82);
  - nothing is clipped to its cell: `push` L22-28 draws the full frame;
  - tiles taller than a cell are drawn from the cell's bottom (L44, `footAt − fh`), which is format r27 (project-format L41: "never clipped … lower rows cover higher ones").
  - **So a tall unit, tree or house overlapping the row above already draws correctly. No engine change is needed.**
- **The gap is in the play-stage adapter, not the engine.**
  - `tools/play-stage/looks.ts` L35-41 (`dressPx`) feeds flat-colour sheets.
  - `load.ts` L7 hard-codes `TILE = 16`.
  - F3 changes only the adapter: trees and houses become standing `object`s (sorted with units, not a tile layer), and the tile size comes from the map's `tile` field.
  - The look stays out of `src/rules`.
- **Maker map** (`tools/maker/stage.ts` L98-109 `cellsHtml`; `app.css` L42 `.cell { position: relative }`, no overflow rule):
  - draw a tall sprite as an absolutely positioned child pinned to the cell's bottom, with `pointer-events: none`;
  - the grid is in row order in the page, so lower rows paint over upper ones: depth order without sorting code.
- **Tile size (a dependency for ART0).**
  - Test draws 16 px cells today, which is too small for baked 3D art. ART0's `art-style.md` must fix the tile size, and I suggest 32 px. F3 then reads `map.tile`: about 20–40 lines, and 9b background size checks follow the tile size.
  - The style must be top-down three-quarter onto a **square** grid. An isometric diamond candidate won't fit the logic grid.

**EA-7.4 Amended EA-2: F3 imports the ART2 pack, and the locked set is reference only.**
- **The format mostly exists already.** DSK's note gets smaller: use what §6.2 has rather than new kinds.
  - Kinds `tileset` and `sprite` (project-format L425, `AssetKind` L1978).
  - Tileset `tile {w,h}`, `grid` and `tileProps {anim, logic}` (L428-430). Water frames go through `tileProps.anim`.
  - Unit `sprite` names an asset id (`src/project/read/unit.ts` L18).
  - Clips are named `<action>-<facing>` (L887), with facings N/E/S/W = up/right/down/left (L1073) and a left↔right mirror (L1433). Idle and walk in 4 facings fit as-is.
  - Autotile edges: `maskSet: blob47 | 4bit` (L590-592) and the layout-v1 sheet (`variants × masks × frames`, L594-599). Map `layers[].autotile: 4|8` (L898).
- **What DSK must still rule before the F3 guide:**
  1. **ART2's `origin` and `credit`.** Probably `origin.upload {fileName, bakedFrom}`, credit RaiKynn / `LicenseRef-TileEngine-Own` / "own, procedural (3D bake)" / `aiGenerated: false`, plus the manifest link.
  2. **Ground from logic.**
     - The demo map stores only `logic.terrain` (floor, water, wall-block). Its ground layer has `tileset: null` and all-null tiles.
     - Either F3 derives the ground picture at draw time from logic plus the tileset's `tileProps.logic` plus the blob47 mask (EA lean: nothing new stored), or the maker writes layer tiles on every paint.
     - "tileset set, tiles null" changes meaning, so DSK must rule.
  3. **The map tile size** (`map.tile` is `null` in the demo) once ART0 fixes it.
- **Two more F3 code gaps found:**
  - The maker build reads every template file as UTF-8 text (`tools/maker/build.ts` L10 `readFileSync(path, "utf8")`), and boot loads templates with `res.text()` (`home.ts` L213). PNGs would be corrupted.
  - F3 must make both binary-safe, writing bytes through `writeBytes`: about 20–40 lines.

**EA-7.5 Running ART1/ART2 in parallel, slips, and the fallback.**
- **File overlap:** none with 11c1, F1 or F2.
  - ART1a/ART1b/ART2 add only `tools/art-bake/**`, plus `.gitignore` lines (`out/`, `node_modules`, the lockfile). 11c1, F1 and F2 don't touch `.gitignore`.
  - The pack lands in the templates only in F3, after the 11c1 merge.
- **Builders:** "alongside" means a **second builder**, because § (c) says all F-steps run one after another. Otherwise interleave: F1 → ART1a → F2a → ART1b → F2b → ART2. CoS to say which.
- **Slip.** As written, F3 waits for the CEO's pass on ART2 (up to 2 rounds), so an ART2 slip moves F3, F4, F5 and F6.
- **EA proposal (a structural ask for UX; a CEO call if UX agrees):** split F3.
  - **F3a, picture plumbing (about 320–370):**
    - the adapter and the maker cells read `tileset`/`sprite` assets;
    - tile size from `map.tile`;
    - a binary-safe template load;
    - tall sprites pinned to the cell bottom;
    - the fallback until art lands is UX's spec (terrain swatch plus icon, a disc with an initial). **Not the locked set**, which the CEO ruled not good enough.
  - **F3b, the ART2 pack (about 150–250):** the PNGs, the registry, the manifest, the ground-from-logic edges and the Simple-blocks words.
  - F3a and F4 don't wait for ART2. Only F3b waits. The map never shows old art, only swatches until ART2 passes.
- **CEO decision if UX takes it:** "Until the new art passes, the map shows clean swatches and discs, never the old art." That fits the 03:28 ruling.

**EA-7.6 Asks for UX (UX r5: all six taken; interleave by default, or a second builder if CoS has one. EA-7.1–7.2 assumed three.js; with the method now open (03:34), the EA re-sizes ART1 after ART0's pick)**
1. Rename the art steps ART0, ART1a/ART1b and ART2 (EA-7.0), and split ART1 (EA-7.2).
2. Use `tools/art-bake/` rather than a top-level `art-bake/` (EA-7.1).
3. ART0's `art-style.md` fixes the tile size (32 px suggested) and a square-grid three-quarter view (EA-7.3).
4. Split F3 into F3a (plumbing, no wait) and F3b (the ART2 pack), and add the CEO line above (EA-7.5).
5. Say whether "alongside F1–F2b" means a second builder or interleaving (EA-7.5).
6. The DSK note narrows to three points (EA-7.4). Update § (g)'s "DSK writes the pack's file and manifest note" to match.

### EA-8. r6 check (EA, 03:58): F3a with no screen, and what F4 needs
- **(a) F3a as a no-screen step: OK, with two conditions.**
  1. "32 px from `map.tile`" must not change today's look. `map.tile` defaults to today's 16 px, and the templates keep 16 until F3b sets 32 along with the pack. Otherwise F3a changes the size of everything on screen, which breaks "no visible change".
  2. The proof for a no-screen step is a before/after comparison: 390×844 shots of the demo template's map and Test on the base commit and on F3a must be pixel-equal. The fixture-picture tests prove the plumbing. The placement card fills in line 4 only (the data path: `map.tile`, tileset/sprite/clips read, binary-safe template loading).
- **(b) F4 needs F3a only for the Units palette. Its Objects tool needs F3b.**
  - Units palette: it must draw each unit through the same picture path as the map (no separate thumbnail code). Before F3b it shows today's unit look; after F3b it shows the pack with no F4 change.
  - Objects: today only the play stage's brazier has a look (`tools/play-stage/looks.ts` L56). The trees and house come only from the ART2 pack. Default order: F4 runs after F3b.
  - If ART2 needs a second round and F4 runs between F3a and F3b, the Objects tool lists only object kinds that already have a look, and F3b adds the pack's objects as data. No interim art is ever drawn, which keeps the CEO's 03:53 "wait for art" rule.
  - **Note (r9a, 2 Dec; r9b, 5 Dec, EA confirmed):** the Units palette is cut (CEO "Yes" 12:19 London, via CoS), so F4 no longer needs F3a for it. The brazier-only fallback does not hold: the brazier exists only in the play stage's demo looks (`tools/play-stage/looks.ts`), and Test reads no project `objects[]` (`tools/play-stage/project.ts` passes `braziers: []`). So F4a's Objects tool has doors, stairs and gates only, through today's links, and `objects[]` placement starts in F4b, after F3b, with the footprints. If F4a runs before F3b (the swap in the Order notes), it shows today's look.
- The rest of r6 is OK: (a)'s trimmed feature list, dropping F5b, 11c1 then F0c, no swatches.
