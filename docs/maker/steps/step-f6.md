# step-f6: tap-path check, C-F5-1 demo effect seed, and CEO phone walkthrough

Step id: step-f6          Revision: **r1** (EA kit, 2026-12-17)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main `79e55caad3a529e36d63b0b7b39104f963e17cae`** (F5 merged, PR #166 + docs), **or the F6 kit commit**: CoS's one docs-only push of this kit to main (this guide and `handoff/steps/tests/step-f6/`), made on `79e55caa`, or on a later main that has only docs-only commits since `79e55caa` (main now has `8358e3e8`, QA's F5 post-merge check, which touches no F6 path). Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-f6.md`. Cut your branch from the kit commit if it is on main; never from a later main that has other work.
Step size: measure from your base, **`79e55caad3a529e36d63b0b7b39104f963e17cae`**, or from the kit commit when the kit commit is your base (measuring from `79e55caa` then would count the kit's docs): `sh scripts/step-size.sh 79e55caad3a529e36d63b0b7b39104f963e17cae`, or `sh scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-f6.md)"`. Run it on a clean tree with no untracked files; the script counts every line of an untracked file. It must print `step-size: 124 changed lines (+105 -19) against <your base's first 8>: under 150: below the normal band`.
Branch: **step/f6-r1-chatA**, from that base. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA only, no A/B), one QA review, and a rework round only if QA finds must-fixes. Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/f6-r1-chatA` only.
Hand-back location: handback/step-f6/r1/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths). HANDBACK.md quotes the tip sha and the test counts.
Order: F4b2b (merged, PR #165) → F5 (merged, PR #166) → **F6 (this step)** → RE (Milestone 1 begins; design pass first).

**Done means:** the demo template (`data/templates/demo.tileproj`) and the fixture (`fixtures/demo.tileproj`) carry the byte-equal one-line `effects/effect_01JDF5DEM00000000000000001.json` ("Archer spark", one 0.25 s stamp step, the same step "New effect" saves) and byte-equal `setups/setup_01JDAT00000000000000000005.json` files whose Archer Line Shot `answers.effect` is `{"source":"user","value":"effect_01JDF5DEM00000000000000001","rev":1,"defaultRef":{"rev":8},"needsReask":null}` (carry C-F5-1, approved by Data & Save Keeper); the affected test pins are updated with no assertion dropped; `tests/tools/f6-tap-path.test.ts` has 2 new tests; green 1385 pass / 0 fail with FLOOR 1385; 124 counted lines (+105 −19); the F6 tap-path smoke prints 42 ok and `SMOKE PASS`; the five plants are caught, with `restored: clean` and `PLANTS PASS`; the b2s smoke prints 37 ok and `SMOKE PASS`; b2s SHA256SUMS `cb9e37b4`, `body.ts` blob `4977e22c` and `core-types.ts` sha256 `897d51db` unchanged; no page is published.

Depends on (read only): `docs/maker/ux/maker-overhaul-plan.md` §(a) (the screen-map table, L33–L43) and the F6 row (L86), `docs/maker/roadmap.md` L125, `docs/maker/steps/step-f5.md` § Carry.
Kit: `handoff/steps/tests/step-f6/` (`tap-path.mjs`, `plants-f6.py`, `SHA256SUMS`), on main in the kit commit, so it is at your base. Check it with `(cd handoff/steps/tests/step-f6 && sha256sum -c SHA256SUMS)`. Never edit the guide or the kit.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal (plain words)
F6 closes the maker overhaul before Milestone 1 (RE). It does three things:
1. Puts one saved effect, "Archer spark", into the demo game and points the Archer's Line Shot at it (carry C-F5-1). On a fresh demo the CEO then sees "Effects 1", "Archer spark" and "Used by · 1", and a moving preview on the effect page and on the Line Shot page.
2. Ships one tap-path check that walks every row of the screen-map table at 390×844 and 360×800 and fails if a feature takes more taps than listed, and repeats the F3b, F4a, F4b2b and F5 checks with today's values.
3. Gives the CEO a plain-words phone walkthrough checklist. The F6 builder never publishes `gh-pages`. Any page for the phone walkthrough is a separate publish, only after the CEO's typed OK.

## EA rulings (17 Dec 2026)
1. **C-F5-1 is in F6 (Data & Save Keeper approved).** Both demo folders get the identical one-line effect file, and both Line Shot files point at it, keeping `defaultRef.rev` 8. The effect holds only the default stamp step, with no colour, so it draws the plain stamp. No engine or maker code changes. Test's look is checked by the b2s smoke (37 ok).
2. **Screen-map row 3 is checked at 2 taps, not the listed 1.** The table (`docs/maker/ux/maker-overhaul-plan.md` L36) reads "Units list (project page) | ☰ Units (placing stays on the floor rows) | 1". The destination was moved to ☰ Units when the F4 Units tool was cut (plan r9a, 2 Dec 2026), but the tap count stayed 1. Reaching ☰ Units takes two taps: ☰, then Units, the same as every other ☰ row (Levels & XP, Effects, Build game: 2). The smoke records the listed 1 and gates the row at 2. UX may correct the table later; F6 does not edit the plan.
3. **Test pins follow the seed; none is dropped.** Ten tests in six files assumed the demo had no saved effect. Each now expects the seeded effect. In `tests/rules/wired.test.ts`, the Effect knob of basic attack and line shot is now checked as read by `playDocsOf` (changing it must change the play data), because the seed makes that knob visible to play. `"effect"` is not added to `WIRED`, which would add a second Effect row to the ability page.
4. **Carry 21 stays a carry.** An automated sunny-look check on an exported build means building, unpacking, serving and comparing an export in WebGL2. That is not cheap (well over 10 s and about 25 lines) and depends on the GPU, so it is not in the tap-path smoke. It stays recorded below (owner EA).
5. **The F2b My games toast is observed, not fixed.** Row 14 prints the toast count after ☰ → My games. It is an observation only.
6. **No publish in F6.** The builder never publishes `gh-pages`.

## CEO phone walkthrough checklist (plain words)
F6 does not publish a web page. When you want to try this on your phone, Chief Of Staff will ask for your typed OK before a fresh page is published.

Start a brand-new Demo game:
1. **The map:** you land straight on the stage map. You see grass, the pond, trees, the red house and the units. At the top: the menu button (☰), the stage name (Demo stage) and one blue ▶ Test button. At the bottom: Paint, Objects, Rules and More.
2. **Stages (1–2 taps):** tap Demo stage to see the stages and maps, and Add stage inside it.
3. **Paint and Undo:** tap Paint, pick Water, tap a grass tile, close Paint, then tap the floating Undo once to put the tile back.
4. **Objects:** tap Objects, pick the red house, tap an open tile. A green outline and Place here appear. Tap Cancel, or Place here and then Undo.
5. **Rules and More:** tap Rules to see how the stage is won. Tap More for Background, View (turn Simple blocks on, then off), Start new, Resize and Rename.
6. **A unit and its abilities:** tap the Archer on the map, then Edit. Tap + Add ability, then Attack: the cards are compact, with small reach pictures and Added labels.
7. **The ability's effect:** open Line Shot on the Archer and scroll to Effect. Archer spark is already picked, and a small moving preview plays above the choices.
8. **Effects from the menu:** tap ☰. Effects shows 1. Tap Effects, then Archer spark. You see the moving preview, Used by · 1, and Use it on… (one tap gives it to another ability, with Undo).
9. **Other menu rows:** from ☰, look at Units (7 units), Levels & XP, Budgets ("all good"), Build game, Save and My games.
10. **Test:** tap ▶ Test. Move and attack with your team, check the sunny light and shadows, then tap Back to maker to return to the map.

## Carry (owner EA, not in F6)
- **Carry 21 (automated sunny-look check on exported builds):** from `docs/maker/steps/step-f4b1.md` L856 (`docs/qa/step-f3c-b2-r7c-kit-review.md` L66). QA's manual export check passed. Not in F6 (EA ruling 4); stays with the EA.
- **F2b My games toast (`docs/maker/steps/step-f2b-my-games.md` Open point 2):** observed by the F6 smoke, row 14. In the EA trial the toast count was 0 at 390 and at 360. No fix in F6.

## Files (every file's blob must equal this table)
| File | Blob before (79e55caa) | Blob after | Counted (+/−) |
|---|---|---|---|
| `data/templates/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json` | new | `13a915730e474748659921e397b7d912f6e0046f` | +1 −0 |
| `data/templates/demo.tileproj/setups/setup_01JDAT00000000000000000005.json` | `ff44ea54cc77fcd11992c2f5e5b7db2f721efabe` | `392253fd83e4d4f7fcbb9effe7fe9522cf94a25b` | +3 −2 |
| `fixtures/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json` | new | `13a915730e474748659921e397b7d912f6e0046f` | +1 −0 |
| `fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000005.json` | `ff44ea54cc77fcd11992c2f5e5b7db2f721efabe` | `392253fd83e4d4f7fcbb9effe7fe9522cf94a25b` | +3 −2 |
| `tests/FLOOR` | `a9b14017bfece605f765e592add93ab041fe5738` | `7a1ed495c142a378abe13a1e144d3586015a7833` | +1 −1 |
| `tests/editor/effects-10c.test.ts` | `70df59c323e19e4b320d5b7b181e5d75f01167cf` | `259839229778dec28f943e565ad9d105b1ca7885` | +3 −3 |
| `tests/editor/project-home.test.ts` | `90965d88dcc8dec9c3673195d4a7c7d23aee0521` | `4098ac84f9316ff81dd03c9fabd25d6a6991b8e4` | +1 −1 |
| `tests/project/budgets-11c1.test.ts` | `669b26f9f42e9c3ba3ccd2e27e2bc7db6dca220c` | `7f736a11ed05a122bfb816d6dfa8b87ae869e01b` | +5 −5 |
| `tests/project/effects-slot.test.ts` | `c2ffef0e5aead1561b7a0efd50d1893ecec70ff7` | `f6b2a9d110e6fb99ae45f4ec716a6f5137650048` | +3 −1 |
| `tests/rules/wired.test.ts` | `2555f21ae517b5e287d0867d9da81a4c4e832103` | `f365c78bdf381f3b5668429d958a509fc159fd17` | +2 −2 |
| `tests/tools/f5-abilities-effects.test.ts` | `1f138cda60278be619971e99eb2319305a4534bd` | `ed6bcdccb5741ec756a2208e34ba142d660f8050` | +2 −2 |
| `tests/tools/f6-tap-path.test.ts` | new | `be69da1651e0c3168fa2a5845897a6001beb8836` | +80 −0 |

Total: **124 counted lines (+105 −19)** across 12 files.

## Code (embedded diff)
```diff
diff --git a/data/templates/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json b/data/templates/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json
new file mode 100644
index 0000000..13a9157
--- /dev/null
+++ b/data/templates/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json
@@ -0,0 +1 @@
+{"kind":"behaviour-setup","formatVersion":3,"behaviourId":"effect","id":"effect_01JDF5DEM00000000000000001","name":"Archer spark","rev":1,"catalogue":{"rev":30},"createdAt":"2026-12-17T00:00:00Z","updatedAt":"2026-12-17T00:00:00Z","copiedFrom":null,"answers":{"steps":{"source":"user","value":[{"id":"s-1","kind":"stamp","seconds":0.25}],"rev":1,"defaultRef":{"rev":1},"needsReask":null}},"orphans":{},"history":{"cap":200,"baseSeq":0,"ops":[]}}
diff --git a/data/templates/demo.tileproj/setups/setup_01JDAT00000000000000000005.json b/data/templates/demo.tileproj/setups/setup_01JDAT00000000000000000005.json
index ff44ea5..392253f 100644
--- a/data/templates/demo.tileproj/setups/setup_01JDAT00000000000000000005.json
+++ b/data/templates/demo.tileproj/setups/setup_01JDAT00000000000000000005.json
@@ -107,8 +107,9 @@
       "needsReask": null
     },
     "effect": {
-      "source": "default",
-      "rev": 0,
+      "source": "user",
+      "value": "effect_01JDF5DEM00000000000000001",
+      "rev": 1,
       "defaultRef": {
         "rev": 8
       },
diff --git a/fixtures/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json b/fixtures/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json
new file mode 100644
index 0000000..13a9157
--- /dev/null
+++ b/fixtures/demo.tileproj/effects/effect_01JDF5DEM00000000000000001.json
@@ -0,0 +1 @@
+{"kind":"behaviour-setup","formatVersion":3,"behaviourId":"effect","id":"effect_01JDF5DEM00000000000000001","name":"Archer spark","rev":1,"catalogue":{"rev":30},"createdAt":"2026-12-17T00:00:00Z","updatedAt":"2026-12-17T00:00:00Z","copiedFrom":null,"answers":{"steps":{"source":"user","value":[{"id":"s-1","kind":"stamp","seconds":0.25}],"rev":1,"defaultRef":{"rev":1},"needsReask":null}},"orphans":{},"history":{"cap":200,"baseSeq":0,"ops":[]}}
diff --git a/fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000005.json b/fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000005.json
index ff44ea5..392253f 100644
--- a/fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000005.json
+++ b/fixtures/demo.tileproj/setups/setup_01JDAT00000000000000000005.json
@@ -107,8 +107,9 @@
       "needsReask": null
     },
     "effect": {
-      "source": "default",
-      "rev": 0,
+      "source": "user",
+      "value": "effect_01JDF5DEM00000000000000001",
+      "rev": 1,
       "defaultRef": {
         "rev": 8
       },
diff --git a/tests/FLOOR b/tests/FLOOR
index a9b1401..7a1ed49 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1383
+1385
diff --git a/tests/editor/effects-10c.test.ts b/tests/editor/effects-10c.test.ts
index 70df59c..2598392 100644
--- a/tests/editor/effects-10c.test.ts
+++ b/tests/editor/effects-10c.test.ts
@@ -23,7 +23,7 @@ const play = (files: Record<string, Obj>) => { const load = readProject(files);
 test("10c effect data: New mints effect_<ULID> with one stamp step and a free name; the list sorts by name then id with its users; Duplicate copies answers under a fresh effect_ id (rev 1, one duplicate op, copiedFrom, ' copy' name) and references stay on the original", () => {
   const made = newEffect(bagOf(), FX, AT, (p) => `${p}1`); assert.equal(SAVE.id.test(FX), true); assert.equal(doc(made, FX)["name"], "Effect 1"); assert.deepEqual(steps(doc(made, FX)), STAMP);
   const named = renameEffect(newEffect(made, FY, AT, (p) => `${p}1`), FY, "Alpha", AT), used = answer(named, FX), rows = effectRows(used);
-  assert.deepEqual(rows.map((r) => [r.name, r.id, r.used]), [["Alpha", FY, 0], ["Effect 1", FX, 1]]);
+  assert.deepEqual(rows.map((r) => [r.name, r.id, r.used]), [["Alpha", FY, 0], ["Archer spark", "effect_01JDF5DEM00000000000000001", 0], ["Effect 1", FX, 1]]);
   const copy = duplicateEffect(used, FX, COPY, AT); if (copy === null) throw new Error("dup"); const c = doc(copy, COPY), op = hist(c)[0];
   assert.equal(c["name"], "Effect 1 copy"); assert.equal(c["rev"], 1); assert.deepEqual(c["copiedFrom"], { setupId: FX, rev: doc(used, FX)["rev"], at: AT }); assert.deepEqual(steps(c), steps(doc(used, FX)));
   assert.equal(op?.["seq"], 1); assert.equal(op?.["kind"], "set"); assert.equal(op?.["note"], "duplicate"); assert.deepEqual(op?.["changes"], []); assert.equal(hist(c).length, 1);
@@ -44,7 +44,7 @@ test("10c delete: the doc moves to effects/.deleted/ (the reader skips it, no ro
   const load = readProject(gone); assert.equal(load.report.some((r) => r.code === "unknownRef" && r.detail === FX && r.severity === "warning"), true);
   const docs = play(gone); assert.equal(docs.fxOf?.[`${U.archer}|line-shot`], undefined); assert.equal(createPlayFx(docs.effects).ingest({ entries: () => [{ seq: 1, tick: 0, action: { id: "a1", kind: "ability" as const, actor: `${U.archer}#2`, target: null, durationMs: null, turns: null, effects: ["line-shot"] } }] }, 10, 200).length, 1);
   const none = deleteEffect(bag, FX, true), row = none[LINE]; const fx = isObj(row) && isObj(row["answers"]) ? row["answers"]["effect"] : undefined;
-  assert.equal(isObj(fx) && fx["source"] === "user" && fx["value"] === "none", true); assert.equal(effectRows(none).length, 0);
+  assert.equal(isObj(fx) && fx["source"] === "user" && fx["value"] === "none", true); assert.deepEqual(effectRows(none).map((r) => r.id), ["effect_01JDF5DEM00000000000000001"]);
   assert.equal(readProject(none).report.some((r) => r.code === "unknownRef" && r.detail === FX), false); assert.equal(play(none).fxOf?.[`${U.archer}|line-shot`], undefined);
 });
 test("10c effectNotRule (DSK): an effect id (new or legacy setup_) in project.rules, stage.rules, unit.setupIds or neutrals[].setupIds is a warning at the pointer brokenRef would use and ignored, and Test still opens; an id that resolves to nothing stays brokenRef hard", () => {
@@ -70,7 +70,7 @@ test("10c maker: the Effects section lists effects with use counts; New, a slide
   const store = memoryStore(); assert.equal((await commitWrites(store, prefix(pid), asWrites(text))).ok, true);
   const io = { store, id: pid, now: AT, bytes: () => new Uint8Array(16).fill(1) }, host = (files: Record<string, string>, rev: number) => ({ files, rev, readOnly: false, dirty: false });
   let hit = await effectsAct("e:new", host(text, 1), io); if (hit.banner !== null) throw new Error(hit.banner);
-  const rel = Object.keys(hit.files).find((p) => p.startsWith("effects/") && !p.slice("effects/".length).includes("/")); if (rel === undefined) throw new Error("new");
+  const rel = Object.keys(hit.files).find((p) => p.startsWith("effects/") && !p.slice("effects/".length).includes("/") && !(p in text)); if (rel === undefined) throw new Error("new");
   const made = JSON.parse(hit.files[rel] ?? "") as unknown; if (!isObj(made) || typeof made["id"] !== "string" || !SAVE.id.test(made["id"])) throw new Error("id"); const id = made["id"];
   const section = effectsSection(hit.files, false); assert.equal(section.includes("Effect 1") && section.includes("Not used yet"), true);
   hit = await effectsAct("e:set:shake:2", host(hit.files, hit.rev), io); if (hit.banner !== null) throw new Error(hit.banner);
diff --git a/tests/editor/project-home.test.ts b/tests/editor/project-home.test.ts
index 90965d8..4098ac8 100644
--- a/tests/editor/project-home.test.ts
+++ b/tests/editor/project-home.test.ts
@@ -10,7 +10,7 @@ import { parseProject } from "../../tools/maker/project-files.ts";
 import { gameMenu } from "../../tools/maker/game-menu.ts";
 import { commitWrites, memoryStore, movePrefix, readTree } from "../../tools/maker/store.ts";
 const root = fileURLToPath(new URL("../..", import.meta.url)), NOW = "2026-11-19T00:00:00.000Z";
-const DOC = /^(?:project\.json|catalogue\/slice\.json|(?:maps\/map|stages\/stage|units\/unit|setups\/setup)_[0-9A-HJKMNP-TV-Z]{26}\.json)$/;
+const DOC = /^(?:project\.json|catalogue\/slice\.json|(?:maps\/map|stages\/stage|units\/unit|setups\/setup|effects\/effect)_[0-9A-HJKMNP-TV-Z]{26}\.json)$/;
 const walk = (dir: string, rel = ""): DocText => { const out: Record<string, string> = {}; for (const name of readdirSync(dir)) { const path = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(path).isDirectory()) Object.assign(out, walk(path, next)); else out[next] = readFileSync(path, "utf8"); } return out; };
 const revOf = (text: string): number => { const doc = JSON.parse(text) as { rev?: number; project?: { rev?: number } }; return doc.project?.rev ?? doc.rev ?? -1; };
 const proj = (files: DocText): { id: string; name: string; copiedFrom: { projectId: string; rev: number; at: string } | null } => (JSON.parse(files["project.json"] ?? "{}") as { project: { id: string; name: string; copiedFrom: { projectId: string; rev: number; at: string } | null } }).project;
diff --git a/tests/project/budgets-11c1.test.ts b/tests/project/budgets-11c1.test.ts
index 669b26f..7f736a1 100644
--- a/tests/project/budgets-11c1.test.ts
+++ b/tests/project/budgets-11c1.test.ts
@@ -46,9 +46,9 @@ async function save(files: Record<string, Obj>): Promise<{ store: MakerStore; do
 }
 test("11c1 budgets: DSK E10 counts the stored start state: team min(loadout size, start tiles), enemy pool placements (weighted capped by spawns and, without repeats, entries; waves by the largest wave), every neutral; AI by the effective sides; distinct resolved effects (wave units too); map cols x rows", () => {
   const files = bag();
-  assert.equal(counts(files), "units:7 activeAi:2 effects:0 stageTiles:54:6x9");
+  assert.equal(counts(files), "units:7 activeAi:2 effects:1 stageTiles:54:6x9");
   stageOf(files)["sides"] = { loadout: "heroes", enemyPool: "heroes", neutrals: "wolves" };
-  assert.equal(counts(files), "units:7 activeAi:3 effects:0 stageTiles:54:6x9");
+  assert.equal(counts(files), "units:7 activeAi:3 effects:1 stageTiles:54:6x9");
   stageOf(files)["loadout"] = { size: 1, roster: [U.knight], required: [U.knight] };
   assert.equal(counts(files), "units:6 activeAi:3 effects:0 stageTiles:54:6x9");
   const pool = bag();
@@ -72,7 +72,7 @@ test("11c1 budgets: DSK E10 counts the stored start state: team min(loadout size
   assert.equal(counts(pool), "units:5 activeAi:5 effects:2 stageTiles:600:300x2");
 });
 test("11c1 budgets: budgetNear when warn <= used <= limit, budgetOver (hard) above and replacing near, at stages/<id>.json# with detail {budget, used, limit[, w, h]}; ok stays true", () => {
-  const files = kept((doc) => setBudgets(doc, { units: { warn: 7, limit: 7 }, activeAi: { warn: 1, limit: 1 }, effects: { warn: 1, limit: 12 }, stageTiles: { warn: 54, limit: 54 } }), [
+  const files = kept((doc) => setBudgets(doc, { units: { warn: 7, limit: 7 }, activeAi: { warn: 1, limit: 1 }, effects: { warn: 2, limit: 12 }, stageTiles: { warn: 54, limit: 54 } }), [
     `budgetNear|warning|${AT}|${JSON.stringify({ budget: "units", used: 7, limit: 7 })}`,
     `budgetNear|warning|${AT}|${JSON.stringify({ budget: "stageTiles", used: 54, limit: 54, w: 6, h: 9 })}`,
     `budgetOver|hard|${AT}|${JSON.stringify({ budget: "activeAi", used: 2, limit: 1 })}`,
@@ -121,10 +121,10 @@ test("11c1 maker: the Budgets row after the stages in UX's words: one summary li
   assert.equal(view().includes("Budgets: all good") && view().includes("btn ghost stage-row") && !view().includes('data-budget="'), true);
   budgetsTap(() => undefined);
   const open = view();
-  assert.equal(open.includes('aria-expanded="true"') && ["Units</span> <span>7 of 80</span>", "Active AI</span> <span>2 of 24</span>", "Effects</span> <span>0 of 12</span>", "Stage size</span> <span>54 of 65536</span>"].every((bit) => open.includes(bit)) && !open.includes("\u00b7") && (open.match(/<meter [^>]*aria-hidden="true"><\/meter>/g) ?? []).length === 4, true);
+  assert.equal(open.includes('aria-expanded="true"') && ["Units</span> <span>7 of 80</span>", "Active AI</span> <span>2 of 24</span>", "Effects</span> <span>1 of 12</span>", "Stage size</span> <span>54 of 65536</span>"].every((bit) => open.includes(bit)) && !open.includes("\u00b7") && (open.match(/<meter [^>]*aria-hidden="true"><\/meter>/g) ?? []).length === 4, true);
   assert.ok(open.indexOf('data-budget="units"') < open.indexOf('data-budget="activeAi"') && open.indexOf('data-budget="activeAi"') < open.indexOf('data-budget="effects"') && open.indexOf('data-budget="effects"') < open.indexOf('data-budget="stageTiles"'));
   setBudgets(files, { units: { warn: 7, limit: 9 }, activeAi: { warn: 1, limit: 1 }, effects: { warn: 8, limit: 12 }, stageTiles: { warn: 16384, limit: 65536 } });
-  assert.equal(view().includes("Budgets: 1 over the limit") && view().includes("7 of 9 \u00b7 near limit") && view().includes("2 of 1 \u00b7 over limit") && view().includes("0 of 12</span>") && (view().match(/<meter [^>]*aria-hidden="true"><\/meter>/g) ?? []).length === 4, true);
+  assert.equal(view().includes("Budgets: 1 over the limit") && view().includes("7 of 9 \u00b7 near limit") && view().includes("2 of 1 \u00b7 over limit") && view().includes("1 of 12</span>") && (view().match(/<meter [^>]*aria-hidden="true"><\/meter>/g) ?? []).length === 4, true);
   setBudgets(files, { units: { warn: 7, limit: 9 }, activeAi: { warn: 12, limit: 24 }, effects: { warn: 8, limit: 12 }, stageTiles: { warn: 16384, limit: 65536 } });
   assert.equal(view().includes("Budgets: 1 near the limit"), true);
   const clear = bag();
diff --git a/tests/project/effects-slot.test.ts b/tests/project/effects-slot.test.ts
index c2ffef0..f6b2a9d 100644
--- a/tests/project/effects-slot.test.ts
+++ b/tests/project/effects-slot.test.ts
@@ -36,7 +36,9 @@ test("10b effect refs: an ability's effect answer naming no loaded effect is unk
   assert.equal(createPlayFx(docs.effects, (caster, ref) => docs.fxOf?.[`${caster.split("#")[0]}|${ref}`]).ingest(shot(["line-shot"]), 10, 200).length, 1); assert.equal(stepTimes(LINE_SHOT_DOC).endMs, 484);
 });
 test("10b play path: Test plays the caster's saved effect by exact id (a legacy setup_ id too) for its line-shot and its basic attack; with no answer the stock drawing plays (150 ms saved vs 484 ms stock)", () => {
-  const plain = playDocsOf(read(filesOf()).project), files = filesOf(); files[`effects/${FRESH}.json`] = fxDoc(FRESH); files[`effects/${LEGACY}.json`] = fxDoc(LEGACY); answer(files, LINE, FRESH); answer(files, BASIC, LEGACY);
+  const bare = filesOf();
+  answer(bare, LINE, "none");
+  const plain = playDocsOf(read(bare).project), files = filesOf(); files[`effects/${FRESH}.json`] = fxDoc(FRESH); files[`effects/${LEGACY}.json`] = fxDoc(LEGACY); answer(files, LINE, FRESH); answer(files, BASIC, LEGACY);
   const docs = playDocsOf(read(files).project), pick = (caster: string, ref: string) => docs.fxOf?.[`${caster.split("#")[0]}|${ref}`], saved = createPlayFx(docs.effects, pick), hit = createPlayFx(docs.effects, pick);
   assert.equal(docs.rules.abilities?.[U.archer]?.[0]?.effectRef, "line-shot"); assert.equal(docs.fxOf?.[`${U.archer}|line-shot`], FRESH); assert.equal(docs.fxOf?.[`${U.archer}|${HOUSE_ATTACK}`], LEGACY);
   assert.equal(saved.ingest(shot(["line-shot"]), 10, 100).length, 1); assert.equal(saved.ingest(shot(["line-shot"]), 10, 200).length, 0); assert.equal(hit.ingest(bash, 10, 100).length, 1); assert.equal(hit.ingest(bash, 10, 200).length, 0);
diff --git a/tests/rules/wired.test.ts b/tests/rules/wired.test.ts
index 2555f21..f365c78 100644
--- a/tests/rules/wired.test.ts
+++ b/tests/rules/wired.test.ts
@@ -19,13 +19,13 @@ test("wired list matches the play adapter", () => {
   const base = playDocsOf(project), setups = project.setups;
   for (const beh of behaviours) {
     if (!isObj(beh) || typeof beh["id"] !== "string" || !Object.hasOwn(WIRED, beh["id"]) || !Array.isArray(beh["knobs"])) continue;
-    const id = beh["id"], wired = new Set(WIRED[id] ?? []), owned = Object.entries(setups).filter(([, setup]) => setup["behaviourId"] === id);
+    const id = beh["id"], wired = new Set([...(WIRED[id] ?? []), ...(id === "basic-attack" || id === "line-shot" ? ["effect"] : [])]), owned = Object.entries(setups).filter(([, setup]) => setup["behaviourId"] === id);
     assert.equal(owned.length, 1, id); const hit = owned[0]; if (hit === undefined) continue; const [sid, setup] = hit;
     for (const knob of beh["knobs"]) {
       if (!isObj(knob) || typeof knob["id"] !== "string") continue;
       const key = knob["id"], answers = isObj(setup["answers"]) ? structuredClone(setup["answers"]) as Obj : {}, row = answers[key], cur = isObj(row) && Object.hasOwn(row, "value") ? row["value"] : knob["default"];
       const picked = knob["type"] === "picker" && Array.isArray(knob["options"]) ? knob["options"].map(opt).find((item) => item !== "" && item !== cur) : undefined;
-      const value = key === "reach_mode" ? "orth-only-1" : knob["type"] === "slider" ? (cur === knob["max"] ? knob["min"] : knob["max"]) : knob["type"] === "toggle" ? cur !== true : picked !== undefined ? picked : typeof cur === "string" ? `${cur} x` : "x";
+      const fxId = Object.keys(project.effects)[0] ?? "none", value = key === "effect" && (id === "basic-attack" || id === "line-shot") ? (cur === fxId ? "none" : fxId) : key === "reach_mode" ? "orth-only-1" : knob["type"] === "slider" ? (cur === knob["max"] ? knob["min"] : knob["max"]) : knob["type"] === "toggle" ? cur !== true : picked !== undefined ? picked : typeof cur === "string" ? `${cur} x` : "x";
       if (wired.has(key) && isObj(knob["active_when"]) && typeof knob["active_when"]["knob"] === "string") answers[knob["active_when"]["knob"]] = { source: "user", value: knob["active_when"]["eq"], rev: 1 };
       answers[key] = { source: "user", value, rev: 1 };
       const next = playDocsOf({ ...project, setups: { ...setups, [sid]: { ...setup, answers } } });
diff --git a/tests/tools/f5-abilities-effects.test.ts b/tests/tools/f5-abilities-effects.test.ts
index 1f138cd..ed6bcdc 100644
--- a/tests/tools/f5-abilities-effects.test.ts
+++ b/tests/tools/f5-abilities-effects.test.ts
@@ -71,12 +71,12 @@ test("F5 Use it on…: one tap sets that ability's Effect to this effect, Used b
   let hit = await effectsAct("e:new", host(text, 1), io);
   const before = fxAnswer(hit.files, B5), sheet = effectsSheet(hit.files, false);
   assert.deepEqual([sheet.includes("Used by · 0"), sheet.includes("Use it on…"), sheet.includes(`data-act="e:use:${B4}"`), sheet.includes(`data-act="e:use:${B5}"`), count(sheet, "canvas data-fx")], [true, true, true, true, 1]);
-  const id = Object.values(hit.files).map((t) => JSON.parse(t) as unknown).find((d): d is Obj => isObj(d) && d["behaviourId"] === "effect")?.["id"];
+  const id = Object.entries(hit.files).filter(([k]) => k.startsWith("effects/") && !(k in text)).map(([, v]) => JSON.parse(v) as unknown).find((d): d is Obj => isObj(d) && d["behaviourId"] === "effect")?.["id"];
   hit = await effectsAct(`e:use:${B5}`, host(hit.files, hit.rev), io);
   const after = effectsSheet(hit.files, false);
   assert.deepEqual([fxAnswer(hit.files, B5), after.includes("Used by · 1"), after.includes(`data-act="e:use:${B5}"`), after.includes(`data-act="e:use:${B4}"`)], [id, true, false, true]);
   const bag = Object.fromEntries(Object.entries(hit.files).map(([k, v]) => [k, JSON.parse(v) as unknown]).filter((e): e is [string, Obj] => isObj(e[1])));
-  assert.equal(effectRows(bag)[0]?.used, 1);
+  assert.equal(effectRows(bag).find((r) => r.id === id)?.used, 1);
   hit = await effectsAct("e:undo", host(hit.files, hit.rev), io);
   assert.equal(fxAnswer(hit.files, B5), before);
   await effectsAct("e:close", host(hit.files, hit.rev), io);
diff --git a/tests/tools/f6-tap-path.test.ts b/tests/tools/f6-tap-path.test.ts
new file mode 100644
index 0000000..be69da1
--- /dev/null
+++ b/tests/tools/f6-tap-path.test.ts
@@ -0,0 +1,80 @@
+import assert from "node:assert/strict";
+import { readdirSync, readFileSync, statSync } from "node:fs";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+import { effectRows } from "../../src/editor/effect/list.ts";
+import { SAVE } from "../../src/editor/effect/save.ts";
+import { readProject } from "../../src/project/load/index.ts";
+import { effectCount, effectsAct, effectsSection, effectsSheet } from "../../tools/maker/effects.ts";
+import { parseProject } from "../../tools/maker/project-files.ts";
+import { memoryStore } from "../../tools/maker/store.ts";
+import { createPlayFx } from "../../tools/play-stage/fx.ts";
+import { playDocsOf } from "../../tools/play-stage/project.ts";
+import { loadFixture, U } from "./demo-fixture.ts";
+
+const ROOT = fileURLToPath(new URL("../..", import.meta.url));
+const SEED = "effect_01JDF5DEM00000000000000001";
+const LINE = "setups/setup_01JDAT00000000000000000005.json";
+const B4 = "setup_01JDAT00000000000000000004";
+const B5 = "setup_01JDAT00000000000000000005";
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+
+function walk(rel: string): Record<string, string> {
+  const out: Record<string, string> = {};
+  const go = (at: string, base: string): void => {
+    for (const name of readdirSync(at)) {
+      const path = join(at, name);
+      const next = base === "" ? name : `${base}/${name}`;
+      if (statSync(path).isDirectory()) {
+        go(path, next);
+      } else if (!next.startsWith("assets/")) {
+        out[next] = readFileSync(path, "utf8");
+      }
+    }
+  };
+  go(join(ROOT, rel), "");
+  return out;
+}
+
+test("C-F5-1 demo effect seed: template and fixture carry byte-equal one-line Archer spark pointed to by Archer line shot, readProject is clean, and Test resolves it", () => {
+  const fxRel = `effects/${SEED}.json`;
+  const tplFx = readFileSync(join(ROOT, "data/templates/demo.tileproj", fxRel), "utf8");
+  const fixFx = readFileSync(join(ROOT, "fixtures/demo.tileproj", fxRel), "utf8");
+  assert.equal(tplFx, fixFx);
+  assert.equal(tplFx.trimEnd().includes("\n"), false);
+  assert.equal(SAVE.id.test(SEED), true);
+  assert.equal(readFileSync(join(ROOT, "data/templates/demo.tileproj", LINE), "utf8"), readFileSync(join(ROOT, "fixtures/demo.tileproj", LINE), "utf8"));
+  for (const rel of ["data/templates/demo.tileproj", "fixtures/demo.tileproj"]) {
+    const parsed = parseProject(walk(rel));
+    assert.equal(parsed.ok, true, rel);
+    if (!parsed.ok) return;
+    const load = readProject(parsed.files);
+    assert.equal(load.ok, true, rel);
+    assert.notEqual(load.project, null);
+    assert.equal(load.report.some((r) => r.severity === "hard" || r.severity === "warning"), false, rel);
+    assert.deepEqual(effectRows(parsed.files as Record<string, Obj>).map((r) => [r.id, r.name, r.used]), [[SEED, "Archer spark", 1]]);
+    if (load.project === null) return;
+    const docs = playDocsOf(load.project);
+    assert.equal(docs.fxOf?.[`${U.archer}|line-shot`], SEED);
+    assert.deepEqual(createPlayFx(docs.effects).values(SEED)?.values["steps"], [{ id: "s-1", kind: "stamp", seconds: 0.25 }]);
+  }
+});
+
+test("F6 fresh demo effects UI: count is 1, Effects sheet lists Archer spark (1 ability uses this), and opening it shows Used by · 1 and Use it on…", async () => {
+  const files: Record<string, string> = {};
+  for (const [k, v] of Object.entries(loadFixture())) {
+    if (isObj(v)) {
+      files[k] = JSON.stringify(v);
+    }
+  }
+  assert.equal(effectCount(files), 1);
+  const list = effectsSection(files, false);
+  assert.equal(list.includes("Archer spark") && list.includes("1 ability uses this") && list.includes(`data-act="e:open:${SEED}"`), true);
+  const io = { store: memoryStore(), id: "project_01JDAP00000000000000000001", now: "2026-12-17T00:00:00Z", bytes: () => new Uint8Array(16).fill(1) };
+  await effectsAct(`e:open:${SEED}`, { files, rev: 1, readOnly: false, dirty: false }, io);
+  const sheet = effectsSheet(files, false);
+  assert.deepEqual([sheet.includes("Used by · 1"), sheet.includes("Use it on…"), sheet.includes(`data-act="e:use:${B5}"`), sheet.includes(`data-act="e:use:${B4}"`), sheet.includes("canvas data-fx")], [true, true, false, true, true]);
+  await effectsAct("e:close", { files, rev: 1, readOnly: false, dirty: false }, io);
+});
```

## Tests (2 new; FLOOR 1383 → 1385)
`tests/tools/f6-tap-path.test.ts`:
1. C-F5-1 demo effect seed: the template and fixture effect files are byte-equal and one line; the two Line Shot files are byte-equal; in both folders `readProject` is clean (no hard or warning rows), `effectRows` shows Archer spark with used 1, and Test resolves the Archer's line shot to the seeded effect with the one 0.25 s stamp step.
2. F6 fresh demo effects UI: the effect count is 1, the Effects list shows Archer spark with "1 ability uses this", and the open effect shows "Used by · 1", "Use it on…" (Basic Attack offered, Line Shot not offered) and the preview canvas.

Plus the pin updates in the six test files (EA ruling 3).

## Tap-path smoke (kit, not counted)
`PLAYWRIGHT_CORE=<playwright-core dir> CHROME=<chrome binary> node handoff/steps/tests/step-f6/tap-path.mjs .` builds the maker and opens a fresh demo project at 390×844 and 360×800. If no port is given it uses a free local port. 21 checks per size, 42 `ok` lines, then `SMOKE PASS`. Taps are counted from the stage editor, and a row with a limit fails if it takes more taps than the limit.
- 0 landing map and bar: 54 picture cells, 9 tall pictures (6 units, 2 oaks, the red house), no words on picture cells, top bar ☰, stage name, Test; bottom bar Paint, Objects, Rules, More, equal widths, each at least 56 px, no sideways overflow.
- 1 Stages list (table row 1, at most 1 tap).
- 2 Maps / Add stage (table row 2, at most 2 taps).
- 3 Units list through ☰ Units (table row 3, checked at 2 taps, EA ruling 2), 7 units.
- 4 Unit page from a map tap, then Edit (table row 4, at most 3; 2 used).
- 5 Levels & XP (table row 5, at most 2 taps).
- 6 Effects (table row 6, at most 2 taps): the menu shows Effects 1; the list shows Archer spark and "1 ability uses this"; the open effect shows Used by · 1 and a 150 px preview; after closing, no preview loop and no preview canvas remain.
- 7 Effect row on the ability page (table row 7, at most 4 taps; 3 used): Archer, Edit, Line Shot; Archer spark is picked and the preview is 150 px; no preview loop remains after closing.
- 8 Test (table row 8, at most 1 tap): 32 px tiles, 6 pack units, 3 objects, Back to maker returns to the map.
- 9 Build game (table row 9, at most 2 taps).
- 10 Rules (at most 1 tap) and More → Background, View, Start new, Resize, Rename (at most 2 taps each); F3b Simple blocks on and off again (at most 3 taps), back to 54 pictures and 9 tall.
- 11 Undo chip after painting (table row 11, at most 1 tap).
- 12 Objects tool (F4b2b): "Pick art, then tap a tile.", the house outline, Place here at least 44 px, Cancel clears it.
- 13 Add ability cards (F5): "Attack · 2", "Looks: 10 built-in effects", 2 Added, 5×5 mini pictures, cards at least 64 px.
- 14 F2b My games toast observation: prints the toast count; no page errors.

## Plants (kit, not counted)
`PLAYWRIGHT_CORE=<dir> CHROME=<bin> python3 handoff/steps/tests/step-f6/plants-f6.py .` applies five plants one at a time. For each it checks the planted tree is valid (eslint clean, tools typecheck only the three known lines, root typecheck clean), runs the F6 unit tests (a–c) or the tap-path smoke (d–e), and restores the file. A plant counts as CAUGHT only when that run fails on behaviour, never on a crash. Run it on a clean committed tree, and not while another test run uses the same folder.
- a the template's Archer spark is renamed: CAUGHT by the unit tests.
- b the fixture's Line Shot drops the seeded effect: CAUGHT by the unit tests.
- c the fixture's seeded effect changes its stamp length: CAUGHT by the unit tests.
- d the Effects menu count always reads 0 (`tools/maker/effects.ts`): CAUGHT by the smoke.
- e the template's Line Shot drops the seeded effect: CAUGHT by the smoke.
It ends with `restored: clean` and `PLANTS PASS`.

## Acceptance
1. Every blob in the Files table matches (`git ls-tree HEAD <file>`).
2. `npm ci && npm run green` exits 0: 1385 pass, 0 fail, `check:floor OK (pass 1385, floor 1385)`, `check:law OK (src)`, `check:diff findings: 0`.
3. Step size 124 (+105 −19) against your base.
4. `npx eslint --max-warnings 0 .` is clean; `npx tsc -p tools/tsconfig.json --noEmit` shows only the three known error lines.
5. The F6 tap-path smoke prints 42 ok and `SMOKE PASS`.
6. The plants print `PLANTS PASS` with all five CAUGHT and `restored: clean`.
7. The b2s smoke (`handoff/steps/tests/step-f3c-b2s/smoke.mjs`) prints 37 ok and `SMOKE PASS`.
8. `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4c6e661a7b5315bb115b1d5afa32ca902c0484f888bd35b9df177f42f`; `src/types/core-types.ts` sha256 `897d51dbb6cd40565bde772bd3167da7a4fb9771f7b8edac201bcb358d2f552f`.
9. HANDBACK.md is the last commit, quotes the tip sha and test counts, and has § Helpers & self-review; `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f6` prints `handback paths: 0 hits`.

## Must NOT
- No edits outside the Files table; no change to `src/**` or `tools/**`; no format change, version bump or dependency.
- `docs/**`, any kit folder, `package.json` and `package-lock.json` stay as they are.
- Never publish a page. The F6 builder never publishes `gh-pages`.

## EA trial record (2026-12-17, London UTC+0)
See VERIFY.md in the kit share for the fresh-clone run.
