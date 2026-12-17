# step-f5: abilities and effects you can see

Step id: step-f5          Revision: **r1** (EA kit, 2026-12-17)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: **main `e7c3f3a7325448a574382e764d7b3371515dc6a6`** (F4b2b merged, PR #165), **or the F5 kit commit**: CoS's one docs-only push of this kit to main (this guide and `handoff/steps/tests/step-f5/`), made on `e7c3f3a7`, or on a later main that has only docs-only commits since `e7c3f3a7` (main now has `841030ac`, QA's F4b2b post-merge check, which touches no F5 path). Find the kit commit with `git log -1 --format=%H origin/main -- docs/maker/steps/step-f5.md`. Cut your branch from the kit commit if it is on main; never from a later main that has other work.
Step size: measure from your base, **`e7c3f3a7325448a574382e764d7b3371515dc6a6`**, or from the kit commit when the kit commit is your base (measuring from `e7c3f3a7` then would count the kit's docs): `sh scripts/step-size.sh e7c3f3a7325448a574382e764d7b3371515dc6a6`, or `sh scripts/step-size.sh "$(git log -1 --format=%H origin/main -- docs/maker/steps/step-f5.md)"`. Run it on a clean tree with no untracked files; the script counts every line of an untracked file. It must print `step-size: 343 changed lines (+321 -22) against <your base's first 8>: 150-400: normal`.
Branch: **step/f5-r1-chatA**, from that base. Never commit to main. Chief Of Staff opens the PR.
Delivery (CN-028): one builder chat (ChatA only, no A/B), one QA review, and a rework round only if QA finds must-fixes. Commit HANDBACK.md as the branch's last commit. Then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/f5-r1-chatA` only.
Hand-back location: handback/step-f5/r1/HANDBACK.md (shape: handoff/HAND-BACK.md; summary lines only, no full test log, no local paths). HANDBACK.md quotes the tip sha and the test counts.
Order: F4b2a (merged, PR #164) → F4b2b (merged, PR #165) → **F5 (this step)** → F6 → RE.

**Done means:** in Add ability, each goal card and the cards sheet show the goal's count ("Attack · 2"), each ability card is a compact row (at least 64 css px tall) with a 5×5 mini reach diagram, the name and one summary line cut with "…", and the sheet says "Looks: 10 built-in effects"; an ability the unit already has shows an **Added** pill, and tapping it opens that ability; the effect page's colour chips show a colour swatch where a ramp exists; the effect page and the ability page's Effect row show a live 150 px preview box (radius 16, dark stage fill) with the caption "Sample cast · loops" that loops a sample cast; with reduced motion the preview draws one still picture and then stops its loop; at most one preview runs, and it stops on every redraw, on leaving the stage, on Back or close and when the page is hidden; the effect page lists "Used by · N" and "Use it on…" for the unit abilities that could use it, and one tap on an ability sets its Effect to this effect, with Undo; green 1383 pass / 0 fail with FLOOR 1383; 343 counted lines; the eight plants are caught; b2s SHA256SUMS `cb9e37b4`, `body.ts` blob `4977e22c` and `core-types.ts` sha256 `897d51db` unchanged; the b2s smoke prints 37 ok.

Depends on (read only): `docs/maker/ux/maker-overhaul-plan.md` (L54, L85, L254, L393), `docs/maker/style-spec.md` §7 (compact ability card, effect preview), `docs/maker/roadmap.md` L124.
Kit: `handoff/steps/tests/step-f5/` (`tap-path.mjs`, `plants-f5.py`, `SHA256SUMS`), on main in the kit commit, so it is at your base. Check it with `(cd handoff/steps/tests/step-f5 && sha256sum -c SHA256SUMS)`. Never edit the guide or the kit.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance. HANDBACK.md must have § Helpers & self-review; without it the hand-back is REJECT (incomplete).

## Goal (plain words)
Today the Add ability cards are tall and a unit's own abilities are hidden from the list; the effect page shows colour names with no colours and nothing moving. F5 makes abilities and effects visible: compact cards that show the reach and which abilities are already Added, colour swatches on the colour chips, a small live preview of the effect as Test draws it, and "Use it on…" so an effect can be given to an ability from the effect page. The maker only writes data; the engine runs the rules.

## EA rulings (17 Dec 2026)
1. **One step.** F5 is one step, 343 counted lines, under the 400 cap.
2. **No demo effect seed.** The plan's optional "seed one used effect in the demo" is left out. It is recorded below as a small data carry.
3. **Reduced motion.** The preview draws one still picture and then stops its loop. The first draw happens before the preview's pictures have loaded, so the loop runs two draws (the first loads the pictures, the second draws the still) and then asks for no more frames.
4. **Test's look is untouched.** Test's drawing is not changed. `tools/play-stage/fx.ts` only gains `export` on `FX_SHEET`, so the preview uses Test's own effect sheet.
5. **Eyebrow pin bump, for QA.** The F2a2 and F2b tests pin `class="eyebrow"` as used **3** times in the maker (the stage switcher's "Stages", F2b's "Last edited" and "All games"). F5 adds three eyebrow headers that style-spec §7 asks for ("the § 2 eyebrow … above each group"): the ability group's "Attack · 2", "Used by · N" and "Use it on…". The pin moves from 3 to 6 in `tests/tools/f2a2-menu-kit.test.ts` (the count and the test name) and `tests/tools/f2b-my-games.test.ts` (the count). The eyebrow CSS rule itself is unchanged.

## Decisions (EA-approved defaults from the trial)
- **D1** `addable` is unchanged. A new `heldEntries` (`src/editor/unit/add.ts`) lists the wired primary abilities the unit already holds, first setup per ability, and the Add ability sheet shows them beside the addable cards with the Added pill (`g:have:<setupId>`).
- **D2** The 5×5 mini diagram is the centre of the 7×7 reach grid (`MINI`, `tools/maker/unit-diagram.ts`): reach in `--accent`, the unit in `--ink`, the rest `--surface-2`.
- **D3** Swatches (Law 12 named defaults, `SWATCHES` in `tools/maker/fx-preview.ts`): Test's own ramps where Test has one (water, fire), else the CEO-approved btf-ashroad@3 effect ramps (16 Nov), else the ART2 pack palette's same-named terrain ramp (grass, dirt, stone). Rock and bloom have no ramp, so no swatch.
- **D4** The preview is a thin adapter (`tools/maker/fx-strip.ts`) over the Effect Designer's strip (`preview`, `STRIP`, `fitZoom`) and its scene link, clock and driver, with Test's effect sheet (`play:fx`) and Test's ramps. `tools/maker/fx-preview.ts` holds the values and the one-driver rule and uses no browser globals, so the tests can load it.
- **D5** The preview shows the values Test plays for that Effect answer (`previewValues`): a saved effect, a built-in, else the stock look (house attack, or Line Shot's own).
- **D6** Law 13: one preview driver at most. `paint()` stops it first and starts it again only on the stage screen when a preview box is painted; starting Test stops it; hiding the page stops it and showing the page starts it again; reduced motion stops it after the still.
- **D7** The preview box's fill is the new token `--stage-bg` in `tools/maker/tokens.css`, because the maker law allows colour literals only there.
- **D8** "Use it on…" lists every unit ability with an Effect row that does not use this effect; "Used by" lists those that do. A tap writes the ability's Effect answer through `setAnswer` and saves with "Changed · Undo".

## Carry (small data carry, owner EA, not in F5)
- **C-F5-1 demo effect seed.** The demo project has no `effects/` folder, so on a fresh demo project the effect list is empty and "Used by" starts at 0 until a maker makes an effect. The carry adds one compact effect file and points the Archer's line shot at it, in `data/templates/demo.tileproj` and `fixtures/demo.tileproj` (which must stay byte-equal), plus any test pins. EA estimate: about 15–25 counted lines. It is a data change, so Data & Save Keeper sees the format of the one-line file before it is cut.

## Files (every file's blob must equal this table)
| File | Blob before (e7c3f3a7) | Blob after | Counted (+/−) |
|---|---|---|---|
| `src/editor/effect/list.ts` | `855d3cd6e6b3eec14e17cbf566f02e73d8a14108` | `9d786d2b5484a71648b83195b255a93753f25a0f` | +21 −0 |
| `src/editor/unit/add.ts` | `36e9506c287337f750d7dd30a3bb901ec54a2dbd` | `dc7199dd8173376dc298fdc33cf16a7ca6284131` | +13 −2 |
| `tests/FLOOR` | `30ed602b91565b01c809fe33b280222b26090e46` | `a9b14017bfece605f765e592add93ab041fe5738` | +1 −1 |
| `tests/tools/f2a2-menu-kit.test.ts` | `5240784ecf09bd0aa6358376992eb4a3bcb8b47c` | `40fc0267de3644836484d8316ec7d4937093e41f` | +2 −2 |
| `tests/tools/f2b-my-games.test.ts` | `da0dc5e7673f871c1d18810b3195403f3b8165e4` | `52cd516f9049f3c688563d64d527984dabd25e2d` | +1 −1 |
| `tests/tools/f5-abilities-effects.test.ts` | new | `1f138cda60278be619971e99eb2319305a4534bd` | +128 −0 |
| `tools/maker/ability-panel.ts` | `23bb8d533d507e976692bd661fab8c656c0fd707` | `60ff9e7c9a6b7d95f13af1b1c1e93c397c2dbabc` | +2 −1 |
| `tools/maker/add-ability.ts` | `c134e4ec408f87e2aa346f31125d40dfb051b4a6` | `a858509429a9eab218278820b801a0a7a448e6ac` | +19 −7 |
| `tools/maker/app.css` | `3007162047030237c77d95dca214a5973b4ade23` | `1d226c81a966b054912870afb89eca2dee401217` | +8 −1 |
| `tools/maker/effects.ts` | `f39f177d748a2a5730d9f37948e40f82e4756c0d` | `26142bde75b018d03485402dca76a0ff9f1ba952` | +6 −3 |
| `tools/maker/fx-preview.ts` | new | `a265a16240e79f7192b4df7de08ba8a67cb33109` | +53 −0 |
| `tools/maker/fx-strip.ts` | new | `07a4ba700aaae1f59f2f04549d4c405c9a17a584` | +37 −0 |
| `tools/maker/home.ts` | `c2a38d26094abecb6b0814e400f310cdf8c84abf` | `d1fc2295808599af3058d4d847f6c40f0ff02f90` | +17 −1 |
| `tools/maker/tokens.css` | `8ed7c820ac388ca338214155cfe276de93ce7bcd` | `b7e35c75798d5ee6b30b5fbcff26010721b7347b` | +1 −0 |
| `tools/maker/unit-diagram.ts` | `5333c031b30be09a6cce8d5d95911b5887eb9b72` | `fd5fd928edb000af67e8e0239a7fd4ee5d17f6e1` | +3 −0 |
| `tools/maker/units.ts` | `673a1d54426f64bd2d47877248a2ca918636e523` | `d26064db06d6d51135f4637c50ca012a5b5ef8b1` | +3 −0 |
| `tools/maker/widgets.ts` | `186cd6c9493c57ffe7a5b427379c0bb99562e605` | `0ff4d09cb1394853577b5cc03733b22dc15fd6f7` | +5 −2 |
| `tools/play-stage/fx.ts` | `b1b3f6dec1f495e32f1a1be415094bdf7073eca5` | `113e2f023f0164ba9fb5c03a32a391f545d88e34` | +1 −1 |
| **Total** | | | **343 (+321 −22)** |

Check with `git ls-tree HEAD <file>` on your tip. The diff below is exact; apply it as written.

## The code (make exactly this)
```diff
diff --git a/src/editor/effect/list.ts b/src/editor/effect/list.ts
index 855d3cd..9d786d2 100644
--- a/src/editor/effect/list.ts
+++ b/src/editor/effect/list.ts
@@ -1,6 +1,7 @@
 import { copyName } from "../project/home.ts";
 import { SAVE, blankEffect, trashOf } from "./save.ts";
 import { WRITER, write, type Row } from "./writer.ts";
+import { aimKind, setAnswer } from "../unit/panel.ts";
 export const FX_KNOBS = ["hit_stop_ms", "hit_white_ms", "hit_white_mode", "shake", "shake_ms", "squash", "tint_ramp", "connect"] as const;
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
@@ -18,6 +19,26 @@ export function effectRows(bag: Record<string, Obj>): EffectRow[] {
   }
   return rows.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
 }
+export type UseRow = { readonly setupId: string; readonly unit: string; readonly ability: string; readonly on: boolean };
+/** F5 "Use it on…" and "Used by": every unit ability with an Effect row (the wired attacks), in roster order, and whether it uses effect `id`. */
+export function useRows(bag: Record<string, Obj>, id: string): UseRow[] {
+  const rows: UseRow[] = [];
+  for (const [path, unit] of Object.entries(bag)) {
+    if (!path.startsWith("units/") || path.slice(6).includes("/") || !Array.isArray(unit["setupIds"])) continue;
+    for (const sid of unit["setupIds"]) {
+      const setup = typeof sid === "string" ? bag[`setups/${sid}.json`] : undefined, answers = setup?.["answers"], behaviour = setup?.["behaviourId"];
+      if (typeof sid !== "string" || setup === undefined || typeof behaviour !== "string" || aimKind(behaviour) === undefined) continue;
+      rows.push({ setupId: sid, unit: typeof unit["name"] === "string" ? unit["name"] : path, ability: typeof setup["name"] === "string" ? setup["name"] : behaviour, on: isObj(answers) && isObj(answers["effect"]) && answers["effect"]["value"] === id });
+    }
+  }
+  return rows;
+}
+/** One tap: that ability's Effect answer becomes effect `id` (whatever it was before); Undo puts it back. */
+export function useOn(bag: Record<string, Obj>, setupId: string, id: string): Record<string, Obj> {
+  const path = `setups/${setupId}.json`, setup = bag[path];
+  if (setup === undefined || pathOf(bag, id) === null) return bag;
+  return { ...bag, [path]: { ...setup, answers: setAnswer(isObj(setup["answers"]) ? setup["answers"] : {}, "effect", id, "none") } };
+}
 const pathOf = (bag: Record<string, Obj>, id: string): string | null => { for (const [path, doc] of Object.entries(bag)) if (path.startsWith("effects/") && !path.slice("effects/".length).includes("/") && doc["id"] === id) return path; return null; };
 export function newEffect(bag: Record<string, Obj>, id: string, at: string, mint: (prefix: string) => string): Record<string, Obj> {
   const names = effectRows(bag).map((row) => row.name); let n = 1; while (names.includes(`Effect ${n}`)) n += 1;
diff --git a/src/editor/unit/add.ts b/src/editor/unit/add.ts
index 36e9506..dc7199d 100644
--- a/src/editor/unit/add.ts
+++ b/src/editor/unit/add.ts
@@ -16,12 +16,23 @@ const revNum = (v: unknown): number => (typeof v === "number" && Number.isIntege
 export function projectRev(files: Obj): number { const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : null; return revNum(project?.["catalogueRev"]); }
 export function catalogueRev(doc: Obj): number { return revNum(doc["catalogue_rev"]); }
 function held(files: Obj, unit: Obj): Set<string> { const ids = new Set<string>(); for (const sid of list(unit["setupIds"])) { const setup = typeof sid === "string" ? files[`setups/${sid}.json`] : undefined; if (isObj(setup) && typeof setup["behaviourId"] === "string") ids.add(setup["behaviourId"]); } return ids; }
+const entryOf = (row: Obj, id: string): AddEntry => ({ id, name: typeof row["name"] === "string" ? row["name"] : id, summary: typeof row["summary"] === "string" ? row["summary"] : "", goal: typeof row["goal"] === "string" ? row["goal"] : "" });
 export function addable(bundled: Obj, wired: Readonly<Record<string, readonly string[]>>, unit: Obj, files: Obj): readonly AddEntry[] {
   const have = held(files, unit), out: AddEntry[] = [];
   for (const row of behaviours(bundled)) {
     const id = row["id"]; if (typeof id !== "string" || wired[id] === undefined || !list(row["composable_as"]).includes("primary") || have.has(id)) continue;
-    const goal = typeof row["goal"] === "string" ? row["goal"] : "";
-    out.push({ id, name: typeof row["name"] === "string" ? row["name"] : id, summary: typeof row["summary"] === "string" ? row["summary"] : "", goal });
+    out.push(entryOf(row, id));
+  }
+  return out;
+}
+export type HeldEntry = AddEntry & { readonly setupId: string };
+/** F5: the wired primary abilities the unit already holds (first setup per ability), shown as Added beside `addable`'s cards. */
+export function heldEntries(bundled: Obj, wired: Readonly<Record<string, readonly string[]>>, unit: Obj, files: Obj): readonly HeldEntry[] {
+  const out: HeldEntry[] = [];
+  for (const sid of list(unit["setupIds"])) {
+    const setup = typeof sid === "string" ? files[`setups/${sid}.json`] : undefined, id = isObj(setup) ? setup["behaviourId"] : undefined, row = behaviours(bundled).find((item) => item["id"] === id);
+    if (typeof sid !== "string" || typeof id !== "string" || row === undefined || wired[id] === undefined || !list(row["composable_as"]).includes("primary") || out.some((e) => e.id === id)) continue;
+    out.push({ ...entryOf(row, id), setupId: sid });
   }
   return out;
 }
diff --git a/tests/FLOOR b/tests/FLOOR
index 30ed602..a9b1401 100644
--- a/tests/FLOOR
+++ b/tests/FLOOR
@@ -1 +1 @@
-1378
+1383
diff --git a/tests/tools/f2a2-menu-kit.test.ts b/tests/tools/f2a2-menu-kit.test.ts
index 5240784..40fc026 100644
--- a/tests/tools/f2a2-menu-kit.test.ts
+++ b/tests/tools/f2a2-menu-kit.test.ts
@@ -50,11 +50,11 @@ test('F2a2 stage switcher: h2 "Stages", one eyebrow "Stages", the picked stage s
   assert.equal(stageSwitcher(ROWS, "stage_b", true, "").includes("r:menu:stage:"), false);
 });
 
-test("F2a2 eyebrow: the exact rule, used three times in the maker (the switcher, and F2b's Last edited and All games); the grabber is CSS", () => {
+test("F2a2 eyebrow: the exact rule, used six times in the maker (the switcher, F2b's Last edited and All games, and F5's ability group, Used by and Use it on…); the grabber is CSS", () => {
   const css = read("tools/maker/app.css");
   assert.ok(css.includes(".eyebrow { margin: 4px 0 0; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }"));
   assert.ok(css.includes(".grabber { flex: none; width: 40px; height: 4px; border-radius: 999px; background: var(--line); align-self: center; }"));
-  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 3);
+  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 6);
 });
 
 test("F2a2 menu view: only the six named views; anything else throws (Law 12)", () => {
diff --git a/tests/tools/f2b-my-games.test.ts b/tests/tools/f2b-my-games.test.ts
index da0dc5e..52cd516 100644
--- a/tests/tools/f2b-my-games.test.ts
+++ b/tests/tools/f2b-my-games.test.ts
@@ -48,7 +48,7 @@ test("F2b My games: the hero and All games over the list, New project after it,
   assert.ok(home.includes('    bindStage(state.stageId, state.current ?? "");\n    keepStage(state.stageId);\n'));
   assert.equal(home.split("keepStage(").length - 1, 3);
   assert.ok(home.includes("if (!landOn(id, text, null)) return;"));
-  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 3);
+  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 6);
   assert.ok(home.includes('${icon("more")}</button>${icon("chevron")}</article>'));
   assert.ok(read("tools/maker/app.css").includes(".list-row > .ico, .list-row > .slot, .card > .ico { width: 24px; color: var(--muted); }"));
 });
diff --git a/tests/tools/f5-abilities-effects.test.ts b/tests/tools/f5-abilities-effects.test.ts
new file mode 100644
index 0000000..1f138cd
--- /dev/null
+++ b/tests/tools/f5-abilities-effects.test.ts
@@ -0,0 +1,128 @@
+import assert from "node:assert/strict";
+import { test } from "node:test";
+import { effectRows } from "../../src/editor/effect/list.ts";
+import { prefix } from "../../src/editor/project/home.ts";
+import { asWrites } from "../../src/editor/project/save.ts";
+import { addable, heldEntries } from "../../src/editor/unit/add.ts";
+import { WIRED } from "../../src/rules/behaviours/wired.ts";
+import { abilityAct, abilityOpen, abilityShut } from "../../tools/maker/ability-panel.ts";
+import { addChrome, addClick, addShut } from "../../tools/maker/add-ability.ts";
+import { BUNDLED } from "../../tools/maker/catalogue.ts";
+import { effectsAct, effectsSheet } from "../../tools/maker/effects.ts";
+import { mountPreview, previewBox, previewLive, previewValues, stopPreview, SWATCHES, type MakeDriver } from "../../tools/maker/fx-preview.ts";
+import { commitWrites, memoryStore } from "../../tools/maker/store.ts";
+import { knobWidget } from "../../tools/maker/widgets.ts";
+import { createPlayFx, HOUSE_ATTACK, HOUSE_DOC } from "../../tools/play-stage/fx.ts";
+import { FLAME_RAMP } from "../../tools/play-stage/looks.ts";
+import { openProject } from "../../tools/play-stage/project.ts";
+import { loadFixture, U } from "./demo-fixture.ts";
+const B4 = "setup_01JDAT00000000000000000004", B5 = "setup_01JDAT00000000000000000005", AT = "2026-12-17T05:00:00.000Z", PID = "project_01JDAP00000000000000000005";
+type Obj = Record<string, unknown>;
+const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
+function bagOf(): Record<string, Obj> {
+  const bag: Record<string, Obj> = {};
+  for (const [k, v] of Object.entries(loadFixture())) {
+    if (!isObj(v)) continue;
+    bag[k] = structuredClone(v);
+  }
+  return bag;
+}
+function unitOf(bag: Record<string, Obj>, id: string): Obj {
+  const u = bag[`units/${id}.json`];
+  assert.ok(u !== undefined, id);
+  return u;
+}
+const count = (html: string, s: string): number => html.split(s).length - 1;
+function fxAnswer(files: Record<string, string>, sid: string): unknown {
+  const doc = JSON.parse(files[`setups/${sid}.json`] ?? "") as unknown;
+  return isObj(doc) && isObj(doc["answers"]) && isObj(doc["answers"]["effect"]) ? doc["answers"]["effect"]["value"] : undefined;
+}
+test("F5 cards: held abilities show as Added (tap opens them), the goal shows its count, each card has a 5 x 5 mini diagram, and addable is unchanged", () => {
+  const bag = bagOf(), archer = unitOf(bag, U.archer), knight = unitOf(bag, U.knight);
+  assert.deepEqual(addable(BUNDLED, WIRED, archer, bag), []);
+  assert.deepEqual(heldEntries(BUNDLED, WIRED, archer, bag).map((e) => [e.id, e.setupId]), [["basic-attack", B4], ["line-shot", B5]]);
+  addClick("g:open", bag, U.archer, "");
+  assert.equal(addChrome(bag, archer, false).includes("Attack · 2"), true);
+  addClick("g:bin:0", bag, U.archer, "");
+  const html = addChrome(bag, archer, false);
+  assert.deepEqual([count(html, ">Added<"), html.includes(`data-act="g:have:${B4}"`), html.includes(`data-act="g:have:${B5}"`), count(html, "data-add="), html.includes("Attack · 2"), html.includes("Looks: 10 built-in effects")], [2, true, true, 0, true, true]);
+  assert.deepEqual([count(html, 'class="reach-grid mini"'), count(html, 'class="me"'), count(html, '<span class="o')], [2, 2, 48]);
+  assert.deepEqual(addClick(`g:have:${B5}`, bag, U.archer, ""), { opened: B5 });
+  addClick("g:open", bag, U.knight, "");
+  addClick("g:bin:0", bag, U.knight, "");
+  const fresh = addChrome(bag, knight, false);
+  addShut();
+  assert.deepEqual([count(fresh, ">Added<"), count(fresh, "data-add="), fresh.includes("Attack · 2")], [0, 2, true]);
+});
+test("F5 swatches: each colour chip with a ramp shows it, stop for stop; fire is Test's own ramp; rock and bloom have none", () => {
+  const opts = ["grass", "dirt", "stone", "rock", "water", "bloom", "fire", "frost", "holy", "venom"], html = knobWidget({ id: "tint_ramp", label: "Colour", type: "picker", options: opts, swatches: SWATCHES }, "fire");
+  const got = [...html.matchAll(/data-ramp="(\w+)" style="background:linear-gradient\(90deg, ([^)]*)\)"/g)].map((m) => [m[1] ?? "", m[2] ?? ""]);
+  assert.deepEqual(got.map(([k]) => k), ["grass", "dirt", "stone", "water", "fire", "frost", "holy", "venom"]);
+  for (const [k, stops] of got) assert.equal(stops, (SWATCHES[k ?? ""] ?? []).join(", "));
+  assert.deepEqual(SWATCHES["fire"], [...FLAME_RAMP]);
+  assert.equal(knobWidget({ id: "x", label: "X", type: "picker", options: opts }, "fire").includes("data-ramp"), false);
+});
+test("F5 Use it on…: one tap sets that ability's Effect to this effect, Used by counts it, and Undo puts the old answer back", async () => {
+  const text: Record<string, string> = {};
+  for (const [k, v] of Object.entries(bagOf())) text[k] = JSON.stringify(v);
+  const store = memoryStore();
+  assert.equal((await commitWrites(store, prefix(PID), asWrites(text))).ok, true);
+  const io = { store, id: PID, now: AT, bytes: () => new Uint8Array(16).fill(5) }, host = (files: Record<string, string>, rev: number) => ({ files, rev, readOnly: false, dirty: false });
+  let hit = await effectsAct("e:new", host(text, 1), io);
+  const before = fxAnswer(hit.files, B5), sheet = effectsSheet(hit.files, false);
+  assert.deepEqual([sheet.includes("Used by · 0"), sheet.includes("Use it on…"), sheet.includes(`data-act="e:use:${B4}"`), sheet.includes(`data-act="e:use:${B5}"`), count(sheet, "canvas data-fx")], [true, true, true, true, 1]);
+  const id = Object.values(hit.files).map((t) => JSON.parse(t) as unknown).find((d): d is Obj => isObj(d) && d["behaviourId"] === "effect")?.["id"];
+  hit = await effectsAct(`e:use:${B5}`, host(hit.files, hit.rev), io);
+  const after = effectsSheet(hit.files, false);
+  assert.deepEqual([fxAnswer(hit.files, B5), after.includes("Used by · 1"), after.includes(`data-act="e:use:${B5}"`), after.includes(`data-act="e:use:${B4}"`)], [id, true, false, true]);
+  const bag = Object.fromEntries(Object.entries(hit.files).map(([k, v]) => [k, JSON.parse(v) as unknown]).filter((e): e is [string, Obj] => isObj(e[1])));
+  assert.equal(effectRows(bag)[0]?.used, 1);
+  hit = await effectsAct("e:undo", host(hit.files, hit.rev), io);
+  assert.equal(fxAnswer(hit.files, B5), before);
+  await effectsAct("e:close", host(hit.files, hit.rev), io);
+});
+test("F5 preview values are the values Test plays: the stock looks, a saved effect and a built-in", () => {
+  const bag = bagOf(), stock = createPlayFx();
+  assert.deepEqual([previewValues(bag, "none", "basic-attack"), previewValues(bag, "none", "line-shot")], [stock.values(HOUSE_ATTACK)?.values, stock.values("line-shot")?.values]);
+  const text: Record<string, Obj> = { ...bag, "effects/effect_01JDF500000000000000000001.json": { kind: "behaviour-setup", formatVersion: 3, behaviourId: "effect", id: "effect_01JDF500000000000000000001", name: "Zap", rev: 1, catalogue: { rev: 0 }, createdAt: AT, updatedAt: AT, copiedFrom: null, answers: { shake: { source: "user", value: 2 } }, orphans: {}, history: { cap: 50, baseSeq: 0, ops: [] } } };
+  abilityOpen(B5);
+  for (const answer of ["effect_01JDF500000000000000000001", "btf-holy-blade"]) {
+    const set = abilityAct(`a:fx:${answer}`, text, U.archer);
+    assert.ok("bag" in set, answer);
+    const docs = openProject(set.bag).docs;
+    assert.ok(docs !== null);
+    const ref = docs.fxOf?.[`${U.archer}|line-shot`] ?? "";
+    assert.deepEqual(previewValues(set.bag, answer, "line-shot"), createPlayFx(docs.effects, undefined, docs.fxBuiltins).values(ref)?.values, answer);
+  }
+  abilityShut();
+});
+test("F5 preview: one driver at most; each paint, a paint with no preview, close and hide dispose it; hidden starts none; reduced motion asks for a still", () => {
+  const still: boolean[] = [], tally = { made: 0, gone: 0 };
+  const make: MakeDriver = (_c, _v, s) => {
+    tally.made += 1;
+    still.push(s);
+    return { start() {}, dispose() {
+      tally.gone += 1;
+    } };
+  };
+  const seen = (): number[] => [tally.made, tally.gone, previewLive()];
+  const root = { querySelector: (): unknown => ({}) }, empty = { querySelector: (): unknown => null }, g = globalThis as { document?: unknown; matchMedia?: unknown };
+  previewBox(HOUSE_DOC);
+  mountPreview(root, make);
+  mountPreview(root, make);
+  assert.deepEqual(seen(), [2, 1, 1]);
+  mountPreview(empty, make);
+  assert.deepEqual(seen(), [2, 2, 0]);
+  mountPreview(root, make);
+  stopPreview();
+  assert.deepEqual(seen(), [3, 3, 0]);
+  g.document = { visibilityState: "hidden" };
+  mountPreview(root, make);
+  delete g.document;
+  assert.deepEqual(seen(), [3, 3, 0]);
+  g.matchMedia = () => ({ matches: true });
+  mountPreview(root, make);
+  stopPreview();
+  delete g.matchMedia;
+  assert.deepEqual([...seen(), still.at(-1)], [4, 4, 0, true]);
+});
diff --git a/tools/maker/ability-panel.ts b/tools/maker/ability-panel.ts
index 23bb8d5..60ff9e7 100644
--- a/tools/maker/ability-panel.ts
+++ b/tools/maker/ability-panel.ts
@@ -7,6 +7,7 @@ import { addChrome } from "./add-ability.ts";
 import { diagramHtml, diagramOf } from "./unit-diagram.ts";
 import { knobWidget, type KnobSpec } from "./widgets.ts";
 import { icon } from "./icons.ts";
+import { previewBox, previewValues } from "./fx-preview.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const list = (v: unknown): readonly unknown[] => (Array.isArray(v) ? v : []);
@@ -39,7 +40,7 @@ const fxRow = (bag: Record<string, Obj>, behaviourId: string, answers: Obj): str
   const saved = effectRows(bag).map((row) => `<button type="button" class="pick" data-act="a:fx:${esc(row.id)}" aria-pressed="${cur === row.id}">${esc(row.name)}</button>`).join("");
   const built = builtinRows(bag, BUNDLED, behaviourId);
   const extra = built.length === 0 ? "" : `<p class="row">Built-in</p>${built.map((row) => `<button type="button" class="pick" data-act="a:fx:${esc(row.id)}" aria-pressed="${isBuiltin(cur, row.id)}">${esc(row.name)}</button>`).join("")}`;
-  return `<p class="row">Effect</p><button type="button" class="pick" data-act="a:fx:none" aria-pressed="${cur === "none"}">None</button>${saved}${extra}`;
+  return `<p class="row">Effect</p>${previewBox(previewValues(bag, cur, behaviourId))}<button type="button" class="pick" data-act="a:fx:none" aria-pressed="${cur === "none"}">None</button>${saved}${extra}`;
 };
 export function abilityView(bag: Record<string, Obj>, unit: Obj, readOnly: boolean): string {
   const slice = bag["catalogue/slice.json"]; if (!isObj(slice)) return "";
diff --git a/tools/maker/add-ability.ts b/tools/maker/add-ability.ts
index c134e4e..a858509 100644
--- a/tools/maker/add-ability.ts
+++ b/tools/maker/add-ability.ts
@@ -1,7 +1,8 @@
-import { addAbility, addCase, addable, byGoal, updateProject, type AddCase } from "../../src/editor/unit/add.ts";
+import { addAbility, addCase, addable, byGoal, heldEntries, updateProject, type AddCase } from "../../src/editor/unit/add.ts";
+import { builtinRows } from "../../src/editor/effect/builtins.ts";
 import { WIRED } from "../../src/rules/behaviours/wired.ts";
 import { BUNDLED } from "./catalogue.ts";
-import { diagramHtml, diagramOf } from "./unit-diagram.ts";
+import { diagramOf, miniHtml } from "./unit-diagram.ts";
 import { icon } from "./icons.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
@@ -11,8 +12,12 @@ let skel: Obj | null = null, view: "off" | "goals" | "cards" | "offer" = "off",
 export function rememberAbility(doc: unknown): void { if (!isObj(doc)) throw new Error("Can't open: templates"); skel = doc; }
 export function addShut(): void { view = "off"; query = ""; }
 export function addFind(text: string): void { query = text; }
-export type AddHit = { readonly keep: true } | { readonly bag: Record<string, Obj>; readonly slice: string; readonly toast: string; readonly open?: string };
-const binsOf = (bag: Obj, unit: Obj) => byGoal(addable(BUNDLED, WIRED, unit, bag));
+export type AddHit = { readonly keep: true } | { readonly opened: string } | { readonly bag: Record<string, Obj>; readonly slice: string; readonly toast: string; readonly open?: string };
+const binsOf = (bag: Obj, unit: Obj) => byGoal([...addable(BUNDLED, WIRED, unit, bag), ...heldEntries(BUNDLED, WIRED, unit, bag)]);
+function answersOf(bag: Obj, sid: string): Obj | null {
+  const setup = bag[`setups/${sid}.json`];
+  return isObj(setup) && isObj(setup["answers"]) ? setup["answers"] : null;
+}
 function offer(gate: AddCase): string {
   if (gate.mode !== "older") return "";
   const act = gate.update ? `<button type="button" class="btn primary" data-act="g:update">Update</button><button type="button" class="btn ghost" data-act="g:close">Not now</button>` : `<button type="button" class="btn ghost" data-act="g:close">Close</button>`;
@@ -20,14 +25,17 @@ function offer(gate: AddCase): string {
 }
 function goals(bag: Obj, unit: Obj): string {
   const bins = binsOf(bag, unit);
-  const cards = bins.map((bin, i) => `<button type="button" class="card" data-act="g:bin:${i}" data-goal="${esc(bin.title)}"><span class="grow"><span class="name">${esc(bin.title)}</span><span class="sub">${bin.cards.length}</span></span></button>`).join("");
+  const cards = bins.map((bin, i) => `<button type="button" class="card" data-act="g:bin:${i}" data-goal="${esc(bin.title)}"><span class="grow"><span class="name">${esc(bin.title)} · ${bin.cards.length}</span></span></button>`).join("");
   return `<div class="scrim" data-sheet="goals"><div class="sheet" role="dialog"><h2>Browse by goal</h2>${cards}<button type="button" class="btn ghost" data-act="g:close">Close</button></div></div>`;
 }
 function cards(bag: Obj, unit: Obj): string {
   const bin = binsOf(bag, unit)[picked]; if (bin === undefined) return goals(bag, unit);
   const id = typeof unit["id"] === "string" ? unit["id"] : "", q = query.toLowerCase();
-  const rows = bin.cards.filter((card) => q === "" || `${card.name} ${card.summary}`.toLowerCase().includes(q)).map((card) => `<button type="button" class="card ability-add" data-act="g:add:${esc(card.id)}" data-add="${esc(`${card.name} ${card.summary}`)}">${diagramHtml(diagramOf(bag, id, card.id, null))}<span class="name">${esc(card.name)}</span><span class="sub">${esc(card.summary)}</span></button>`).join("");
-  return `<div class="scrim" data-sheet="cards"><div class="sheet" role="dialog"><h2>${esc(bin.title)}</h2><input class="name-field" data-find value="${esc(query)}" aria-label="Tap a card to add it with defaults"><p class="hint">Tap a card to add it with defaults</p>${rows}<button type="button" class="btn ghost" data-act="g:back">Back</button></div></div>`;
+  const rows = bin.cards.filter((card) => q === "" || `${card.name} ${card.summary}`.toLowerCase().includes(q)).map((card) => {
+    const sid = "setupId" in card && typeof card.setupId === "string" ? card.setupId : null, act = sid === null ? `g:add:${esc(card.id)}" data-add="${esc(`${card.name} ${card.summary}`)}` : `g:have:${esc(sid)}`;
+    return `<button type="button" class="card ability-add" data-act="${act}">${miniHtml(diagramOf(bag, id, card.id, sid === null ? null : answersOf(bag, sid)))}<span class="grow"><span class="name">${esc(card.name)}</span><span class="sub">${esc(card.summary)}</span></span>${sid === null ? "" : `<span class="added">Added</span>`}</button>`;
+  }).join(""), first = bin.cards[0], looks = first === undefined ? 0 : builtinRows({ "catalogue/slice.json": BUNDLED }, BUNDLED, first.id).length;
+  return `<div class="scrim" data-sheet="cards"><div class="sheet" role="dialog"><h2>${esc(bin.title)}</h2><p class="eyebrow">${esc(bin.title)} · ${bin.cards.length}</p>${looks === 0 ? "" : `<p class="hint">Looks: ${looks} built-in effects</p>`}<input class="name-field" data-find value="${esc(query)}" aria-label="Tap a card to add it with defaults"><p class="hint">Tap a card to add it with defaults</p>${rows}<button type="button" class="btn ghost" data-act="g:back">Back</button></div></div>`;
 }
 export function addChrome(bag: Obj, unit: Obj, readOnly: boolean): string {
   if (readOnly || !isObj(bag["project.json"])) return "";
@@ -41,6 +49,10 @@ export function addClick(act: string, bag: Obj, unitId: string, setupId: string)
   if (act === "g:close" || act === "g:back" && view === "goals") { addShut(); return { keep: true }; }
   if (act === "g:back") { view = "goals"; return { keep: true }; }
   if (act === "g:open") { view = gate.mode === "older" ? "offer" : "goals"; return { keep: true }; }
+  if (act.startsWith("g:have:")) {
+    addShut();
+    return { opened: act.slice(7) };
+  }
   if (act.startsWith("g:bin:")) { picked = Number(act.slice(6)); view = "cards"; return { keep: true }; }
   if (act === "g:update") { const next = updateProject(bag, BUNDLED); if (next === null) return { keep: true }; view = "off"; return { bag: next.bag, slice: next.slice, toast: "Changed · Undo" }; }
   if (act.startsWith("g:add:")) {
diff --git a/tools/maker/app.css b/tools/maker/app.css
index 3007162..1d226c8 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -55,7 +55,14 @@ input.knob { box-sizing: border-box; display: block; width: 100%; height: 48px;
 .reach-grid { display: grid; grid-template-columns: repeat(7, 36px); grid-template-rows: repeat(7, 16px); gap: 2px; width: 264px; height: 124px; flex: none; align-self: flex-start; }
 .reach-grid span { width: 36px; height: 16px; min-height: 16px; overflow: hidden; border-radius: 3px; background: var(--surface-2); color: var(--ink); font-size: 8px; line-height: 16px; text-align: center; }
 .reach-grid span.on { background: var(--accent-soft); color: var(--ink); }
-button.card.ability-add { flex-direction: column; align-items: flex-start; }
+button.card.ability-add { flex-direction: row; align-items: center; min-width: 0; min-height: 64px; padding: 8px 12px; }
+button.card.ability-add .grow { min-width: 0; overflow: hidden; } button.card.ability-add .sub { display: block; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
+.reach-grid.mini { grid-template-columns: repeat(5, 8px); grid-template-rows: repeat(5, 8px); gap: 1px; width: 44px; height: 44px; }
+.reach-grid.mini span { width: 8px; height: 8px; min-height: 8px; border-radius: 1px; }
+.reach-grid.mini span.on { background: var(--accent); } .reach-grid.mini span.me { background: var(--ink); }
+.added { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--ok-soft); color: var(--ok); font-size: 0.75rem; font-weight: 700; }
+.fx-preview { margin: 0; } .fx-preview canvas { display: block; width: 100%; height: 150px; border-radius: 16px; background: var(--stage-bg); }
+.fx-preview figcaption { margin-top: 4px; font-size: 0.75rem; color: var(--muted); }
 .spin { width: 18px; height: 18px; margin-right: 8px; border: 2px solid var(--line); border-top-color: var(--ink); border-radius: 999px; display: inline-block; vertical-align: middle; animation: spin 0.8s linear infinite; } @keyframes spin { to { transform: rotate(360deg); } }
 .pick { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 14px; border-radius: 999px; border: 2px solid var(--line); background: var(--surface); color: var(--ink); font-weight: 700; font-size: 0.9rem; }
 .pick[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 2px var(--surface), 0 0 0 4px var(--accent); }
diff --git a/tools/maker/effects.ts b/tools/maker/effects.ts
index f39f177..26142bd 100644
--- a/tools/maker/effects.ts
+++ b/tools/maker/effects.ts
@@ -1,6 +1,7 @@
 import { prefix, ulid, type DocText } from "../../src/editor/project/home.ts";
 import { planSave } from "../../src/editor/project/save.ts";
-import { deleteEffect, duplicateEffect, editEffect, effectRows, FX_KNOBS, newEffect, renameEffect } from "../../src/editor/effect/list.ts";
+import { deleteEffect, duplicateEffect, editEffect, effectRows, FX_KNOBS, newEffect, renameEffect, useOn, useRows } from "../../src/editor/effect/list.ts";
+import { effectValues, previewBox, SWATCHES } from "./fx-preview.ts";
 import { panelOf, type PanelKnob } from "../../src/editor/unit/panel.ts";
 import { BUNDLED } from "./catalogue.ts";
 import { parseProject } from "./project-files.ts";
@@ -41,8 +42,9 @@ export function effectsSheet(files: DocText, readOnly: boolean): string {
   if (mode === "menu") { const used = row?.used ?? 0, warn = used === 0 ? "" : `<p>${used === 1 ? "1 ability uses" : `${used} abilities use`} this; they'll show None</p>`, none = used === 0 ? "" : `<button type="button" class="btn danger" data-act="e:none">Delete and switch ${used} to None</button>`; return `<div class="scrim" data-sheet="effects"><div class="sheet" role="dialog"><h2>${esc(name)}</h2>${warn}<button type="button" class="btn ghost" data-act="e:dup">Duplicate</button><button type="button" class="btn danger" data-act="e:delete">Delete</button>${none}<button type="button" class="btn ghost" data-act="e:close">Close</button></div></div>`; }
   let doc: Obj | null = null; for (const [path, item] of Object.entries(bag)) if (path.startsWith("effects/") && !path.slice("effects/".length).includes("/") && item["id"] === openId) doc = item;
   const answers = doc !== null && isObj(doc["answers"]) ? doc["answers"] : {}, knobs = panelOf(BUNDLED, { effect: FX_KNOBS }, "effect", answers).sections.flatMap((section) => [...section.knobs]);
-  const body = knobs.map((knob) => `${knobWidget(specOf(knob), knob.value)}<button type="button" class="btn ghost" data-act="e:reset:${esc(knob.id)}">Reset to default</button>`).join("");
-  return `<div class="scrim" data-sheet="effect"><div class="sheet" role="dialog"><header class="topbar"><button type="button" class="btn ghost" data-act="e:close">Back</button><h1>${esc(name)}</h1></header><input class="name-field" data-fxname value="${esc(name)}" aria-label="Effect name">${body}<button type="button" class="btn ghost" data-act="e:dup">Duplicate</button><button type="button" class="btn primary" data-act="test">${icon("play")}Test</button></div></div>`;
+  const uses = useRows(bag, openId), used = uses.filter((u) => u.on).map((u) => `<div class="card"><span class="grow"><span class="name">${esc(u.unit)}</span><span class="sub">${esc(u.ability)}</span></span></div>`).join(""), offer = uses.filter((u) => !u.on).map((u) => `<button type="button" class="pick" data-act="e:use:${esc(u.setupId)}">${esc(`${u.unit} · ${u.ability}`)}</button>`).join("");
+  const body = knobs.map((knob) => `${knobWidget(knob.id === "tint_ramp" ? { ...specOf(knob), swatches: SWATCHES } : specOf(knob), knob.value)}<button type="button" class="btn ghost" data-act="e:reset:${esc(knob.id)}">Reset to default</button>`).join("");
+  return `<div class="scrim" data-sheet="effect"><div class="sheet" role="dialog"><header class="topbar"><button type="button" class="btn ghost" data-act="e:close">Back</button><h1>${esc(name)}</h1></header>${previewBox(effectValues(doc))}<input class="name-field" data-fxname value="${esc(name)}" aria-label="Effect name">${body}<p class="eyebrow">Used by · ${uses.filter((u) => u.on).length}</p>${used}${offer === "" ? "" : `<p class="eyebrow">Use it on…</p>${offer}`}<button type="button" class="btn ghost" data-act="e:dup">Duplicate</button><button type="button" class="btn primary" data-act="test">${icon("play")}Test</button></div></div>`;
 }
 function applyBag(stored: DocText, before: Record<string, Obj>, after: Record<string, Obj>): DocText {
   const next: Record<string, string> = {};
@@ -87,6 +89,7 @@ export async function effectsAct(act: string, host: Host, io: EffectsIo): Promis
   if (act.startsWith("e:menu:")) { openId = act.slice(7); mode = "menu"; return kept(host); }
   if (act === "e:dup") { const next = duplicateEffect(bag, openId, fresh(io), io.now); return next === null ? kept(host) : save(io, host, bag, next, "Changed · Undo"); }
   if (act === "e:delete" || act === "e:none") { mode = "closed"; return save(io, host, bag, deleteEffect(bag, openId, act === "e:none"), "Deleted · Undo"); }
+  if (act.startsWith("e:use:")) return save(io, host, bag, useOn(bag, act.slice(6), openId), "Changed · Undo");
   if (act.startsWith("e:name:")) return save(io, host, bag, renameEffect(bag, openId, act.slice(7), io.now), "Changed · Undo");
   if (act.startsWith("e:reset:")) return save(io, host, bag, editEffect(bag, openId, act.slice(8), undefined, io.now, (p) => `${p}1`), "Changed · Undo");
   if (act.startsWith("e:set:") || act.startsWith("k:pick:") || act.startsWith("k:toggle:")) {
diff --git a/tools/maker/fx-preview.ts b/tools/maker/fx-preview.ts
new file mode 100644
index 0000000..a265a16
--- /dev/null
+++ b/tools/maker/fx-preview.ts
@@ -0,0 +1,53 @@
+import { builtinFx } from "../../src/project/builtin-fx.ts";
+import { readEffect } from "../../src/project/read/index.ts";
+import type { HostCanvas } from "../../src/runtime/host/raf-driver.ts";
+import type { FxDocValues } from "../../src/runtime/render/fx-doc.ts";
+import palette from "../art-bake/palette.json" with { type: "json" };
+import { SWATCH } from "../device-page/bold-swatch.ts";
+import { HOUSE_DOC, LINE_SHOT_DOC } from "../play-stage/fx.ts";
+import { FLAME_RAMP, WATER_RAMP } from "../play-stage/looks.ts";
+type Obj = Record<string, unknown>;
+/** Test's own ramps (`dress`, tools/play-stage/looks.ts): the preview draws with exactly these, so it shows what Test shows. */
+export const PLAY_RAMPS: Readonly<Record<string, readonly string[]>> = { water: [...WATER_RAMP], fire: [...FLAME_RAMP] };
+/** Law 12, the colour chips' swatches: Test's ramps where Test has one, else the CEO-approved btf-ashroad@3 effect ramps (16 Nov), else the ART2 pack palette's same-named terrain ramp. rock and bloom have none (no swatch). */
+export const SWATCHES: Readonly<Record<string, readonly string[]>> = { grass: palette.ramps.grass, dirt: palette.ramps.dirt, stone: palette.ramps.stone, ...SWATCH.styles["btf-ashroad@3"], ...PLAY_RAMPS };
+/** Law 12 (style-spec §7 "Effect preview"): the box is 150 px (CSS), the strip is Effect Designer's 3 x 2 board, a still frame (reduced motion) is taken this far into the cast. */
+export const PREVIEW = { caption: "Sample cast · loops", tile: 16, stillMs: 240, token: "--stage-bg" } as const;
+/** The values Test plays for an ability's Effect answer (createPlayFx's table): a saved effect, a built-in, else the stock look (house attack, or Line Shot's own). */
+export function previewValues(bag: Readonly<Record<string, Obj>>, answer: string, behaviourId: string): FxDocValues {
+  for (const [path, doc] of Object.entries(bag)) {
+    if (!path.startsWith("effects/") || path.slice(8).includes("/") || doc["id"] !== answer) continue;
+    const read = readEffect(doc);
+    if (read.ok) return read.doc.values;
+  }
+  const hit = builtinFx(bag["catalogue/slice.json"], answer);
+  return hit !== undefined ? hit.values : behaviourId === "line-shot" ? LINE_SHOT_DOC : HOUSE_DOC;
+}
+/** An effect document's own values, as Test reads them; an unreadable one previews the stock look. */
+export function effectValues(doc: unknown): FxDocValues {
+  const read = readEffect(doc);
+  return read.ok ? read.doc.values : HOUSE_DOC;
+}
+export type Live = { start(): void; dispose(): void };
+export type MakeDriver = (canvas: HostCanvas, values: FxDocValues, still: boolean) => Live;
+type Media = { readonly matches: boolean };
+type Page = { readonly document?: { readonly visibilityState?: string }; readonly matchMedia?: (query: string) => Media };
+let live: Live | null = null, pending: FxDocValues | null = null;
+/** The preview box's HTML; the values wait until `mountPreview` finds its canvas after the paint. */
+export function previewBox(values: FxDocValues): string {
+  pending = values;
+  return `<figure class="fx-preview"><canvas data-fx aria-label="Effect preview"></canvas><figcaption>${PREVIEW.caption}</figcaption></figure>`;
+}
+/** Law 13: at most one preview runs. Every paint, close and hide calls this first. */
+export function stopPreview(): void {
+  live?.dispose();
+  live = null;
+}
+export const previewLive = (): number => (live === null ? 0 : 1);
+export function mountPreview(root: { querySelector(selector: string): unknown }, make: MakeDriver): void {
+  stopPreview();
+  const canvas = root.querySelector("canvas[data-fx]"), page = globalThis as Page;
+  if (canvas === null || pending === null || page.document?.visibilityState === "hidden") return;
+  live = make(canvas as HostCanvas, pending, page.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true);
+  live.start();
+}
diff --git a/tools/maker/fx-strip.ts b/tools/maker/fx-strip.ts
new file mode 100644
index 0000000..07a4ba7
--- /dev/null
+++ b/tools/maker/fx-strip.ts
@@ -0,0 +1,37 @@
+import { createClock } from "../../src/core/clock/index.ts";
+import { createDriver, type HostCanvas, type HostEnv } from "../../src/runtime/host/raf-driver.ts";
+import type { Pixels } from "../../src/runtime/render/bakes.ts";
+import type { FxDocValues } from "../../src/runtime/render/fx-doc.ts";
+import { createSceneLink } from "../../src/runtime/scene/world-scene.ts";
+import { fitZoom, preview, STRIP, VIEW0 } from "../effect-designer/strip.ts";
+import { RASTERS } from "../pixel-suite/fixture.ts";
+import { FX_SHEET, fxPx } from "../play-stage/fx.ts";
+import { PLAY_RAMPS, PREVIEW, type Live } from "./fx-preview.ts";
+const sheet = { id: "a", fw: PREVIEW.tile, fh: PREVIEW.tile, columns: 4 }, ground = { id: "g", fw: PREVIEW.tile, fh: PREVIEW.tile, columns: 4 }, board = Array.from({ length: STRIP.cols * STRIP.rows }, () => 1);
+const pixelsOf = (r: { readonly w: number; readonly h: number; readonly px: ArrayLike<number> } | undefined): Pixels | undefined => (r === undefined ? undefined : { w: r.w, h: r.h, data: Uint8ClampedArray.from(Array.from(r.px).flatMap((n) => [(n >>> 16) & 255, (n >>> 8) & 255, n & 255, 255])) });
+/** A thin adapter over Effect Designer's strip (tools/effect-designer/page.ts `boot`): the same board, unit sheets and scene link, with Test's own effect sheet (play:fx) and ramps. */
+export function browserDriver(canvas: HostCanvas, values: FxDocValues, still: boolean): Live {
+  const link = createSceneLink(), clock = createClock(), castAt = clock.now(), made = new Map<string, HTMLCanvasElement>(), p = preview(values, VIEW0, castAt, FX_SHEET);
+  const load = (id: string): Promise<HTMLCanvasElement> => {
+    const hit = made.get(id), px = fxPx(id) ?? pixelsOf(RASTERS[id]);
+    if (hit !== undefined) return Promise.resolve(hit);
+    if (px === undefined) return Promise.reject(new Error(id));
+    const c = document.createElement("canvas");
+    c.width = px.w;
+    c.height = px.h;
+    const g = c.getContext("2d");
+    if (g === null) return Promise.reject(new Error(id));
+    g.putImageData(new ImageData(new Uint8ClampedArray(px.data), px.w, px.h), 0, 0);
+    made.set(id, c);
+    return Promise.resolve(c);
+  };
+  let shown = 0;
+  const env = { requestAnimationFrame: (cb: (ts: number) => void): number => still && shown >= 2 ? 0 : window.requestAnimationFrame((ts) => {
+    shown += 1;
+    cb(ts);
+  }), cancelAnimationFrame: (id: number): void => window.cancelAnimationFrame(id), document, OffscreenCanvas, ResizeObserver, get devicePixelRatio() { return window.devicePixelRatio; } } as HostEnv;
+  const sceneAt = (tMs: number) => link.scene({ cols: STRIP.cols, rows: STRIP.rows, tileW: PREVIEW.tile, tileH: PREVIEW.tile, mapSeed: 1, overlays: [], objects: [], assets: { stand: { sheet }, g: { sheet: ground } }, layers: [{ tileset: "g", aboveUnits: false, visible: true, tiles: board }], units: p.units, effects: p.effects, style: { ramps: PLAY_RAMPS } }, { tMs, stepMs: clock.stepMs });
+  const frozen = still ? sceneAt(castAt + PREVIEW.stillMs) : null, s = fitZoom(canvas.clientWidth, canvas.clientHeight, window.devicePixelRatio, STRIP.cols * PREVIEW.tile, STRIP.rows * PREVIEW.tile);
+  const clear = getComputedStyle(document.documentElement).getPropertyValue(PREVIEW.token).trim();
+  return createDriver({ env, canvas, clock, load, ...(clear === "" ? {} : { clear }), view: () => ({ scene: frozen ?? sceneAt(clock.now()), x: 0, y: 0, s }) });
+}
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index c2a38d2..d1fc229 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -15,6 +15,8 @@ import { DEV } from "./dev.ts"; // dev-only
 import { rememberRule, rulesAct, rulesOpen, rulesShut } from "./rules-panel.ts";
 import { levelsAct, levelsOpen, levelsSection, levelsSheet, rememberLevels } from "./levels.ts";
 import { effectCount, effectsAct, effectsSection, effectsSheet, fxOpen } from "./effects.ts";
+import { mountPreview, stopPreview } from "./fx-preview.ts";
+import { browserDriver } from "./fx-strip.ts";
 import { bindStage, dropUndo, rememberTalk, stageClick, stageCommit, stageLine, stageRows, stageScreen } from "./stage.ts";
 import { commitWrites, makerStore, movePrefix, readTree, templatePicture, withPictures, type MakerStore } from "./store.ts";
 import { loadPictures } from "./map-pictures.ts";
@@ -46,6 +48,7 @@ function sheet(): string {
   return `<div class="scrim"><div class="sheet" role="dialog"><h2>${state.screen === "rename" ? "Rename" : "Name it"}</h2><input class="name-field" data-name value="${esc(state.name)}" aria-label="Game name"><p class="hint">${esc(state.banner ?? "1-40 characters")}</p><button type="button" class="btn primary" data-act="${state.screen === "rename" ? "dore" : "create"}">${state.screen === "rename" ? `${icon("save")}Save name` : "Create"}</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
 }
 function paint(): void {
+  stopPreview();
   const root = app(), banner = state.banner === null ? "" : `<p class="banner bad" role="alert">${esc(state.banner)} <button type="button" class="btn ghost" data-act="dismiss">Dismiss</button></p>`, toast = state.toast === null ? "" : `<div class="toast${unitEditing() || rulesOpen() || levelsOpen() || fxOpen() || menuView() !== "none" ? " above" : ""}" role="status"><span>${esc(state.toast)}</span><button type="button" class="btn ghost" data-act="undo">Undo</button></div>`;
   if (state.screen === "fatal") { root.innerHTML = `<div class="body"><p class="banner bad" role="alert">${esc(OPFS)}</p></div>`; return; }
   if (state.screen === "missing") { root.innerHTML = `<header class="topbar"><h1>Can't open</h1></header><div class="body"><p class="banner bad" role="alert">${esc(state.banner ?? "Can't open this project")}</p><button type="button" class="btn primary" data-act="back">Back to maker</button></div>`; return; }
@@ -55,6 +58,7 @@ function paint(): void {
     const child = roomSheet(state.files) + unitSheet() + levelsSheet(state.files, state.readOnly) + effectsSheet(state.files, state.readOnly) + buildSheet(built);
     const menu = built === null && edit === "" ? menuSheet(state.stageId) : "";
     root.innerHTML = stageScreen(state.stageId, { files: state.files, rev: state.rev, readOnly: state.readOnly, banner: state.banner, dirty: state.dirty }) + menu + child + artSheet(state.files, state.stageId, state.readOnly) + edit + toast;
+    mountPreview(root, browserDriver);
     return;
   }
   const list = (state.screen === "trash" ? state.trash : state.rows).map((row) => state.screen === "trash" ? `<article class="card"><div class="grow"><div class="name">${esc(row.name)}</div><p class="sub">${esc(row.error ?? "In trash")}</p></div><button type="button" class="btn ghost" data-act="restore:${row.id}">Restore</button></article>` : rowHtml(row)).join("");
@@ -163,6 +167,7 @@ function enterPlay(docs: PlayReady, scroll: number, aim?: AimAt, next?: Next): v
   const root = app(), canvas = document.createElement("canvas"); canvas.id = "board"; document.body.append(canvas);
   const out = (): void => { canvas.remove(); document.querySelector("#hud")?.remove(); root.hidden = false; state.screen = backScreen(new URLSearchParams(location.search).get("from")); state.problems = []; history.pushState(null, "", location.pathname); paint(); const body = document.querySelector(".body"); if (body instanceof HTMLElement) body.scrollTop = scroll; };
   const travel = next === undefined ? undefined : (link: LinkEvent, party: SessionParty): void => { const got = next(docs, link, party); if (got.docs === null) { out(); state.banner = got.error; paint(); return; } if (link.autosave) saveTrip(link, party); canvas.remove(); document.querySelector("#hud")?.remove(); enterPlay(got.docs, scroll, undefined, next); };
+  stopPreview();
   try { startMatch(docs, out, aim, travel); root.hidden = true; } catch (e) { canvas.remove(); throw e; }
 }
 async function saveStage(): Promise<boolean> {
@@ -396,6 +401,17 @@ document.addEventListener("pointerdown", (ev) => { const node = ev.target instan
 document.addEventListener("pointerup", (ev) => { const node = ev.target instanceof Element ? ev.target.closest("[data-act]") : null; const act = node?.getAttribute("data-act") || ""; if (held !== null && held.act === act && ev.timeStamp - held.t >= 500 && !board.dirty) go(act); held = null; });
 document.addEventListener("input", (ev) => { const node = ev.target; if (!(node instanceof HTMLInputElement)) return; if (node.hasAttribute("data-lvl")) { go(`l:set:${node.getAttribute("data-lvl") ?? ""}:${node.value}`); return; } if (node.hasAttribute("data-find")) { addFind(node.value); const q = node.value.toLowerCase(); for (const el of document.querySelectorAll("[data-add]")) if (el instanceof HTMLElement) el.hidden = q !== "" && !(el.getAttribute("data-add") ?? "").toLowerCase().includes(q); return; } if (node.hasAttribute("data-name")) state.name = node.value; if (node.hasAttribute("data-room")) roomLine(node.value); if (node.hasAttribute("data-unit")) unitLine(node.value); if (node.hasAttribute("data-knob")) { const key = node.getAttribute("data-knob") ?? ""; go(fxOpen() ? `e:set:${key}:${node.value}` : key === "unit_hp" || key === "unit_atk" ? `u:stat:${key}:${node.value}` : `a:set:${key}:${node.value}`); } if (node.hasAttribute("data-talk")) { const max = Number(node.getAttribute("data-max")), next = stageLine(node.value, max); if (node.value !== next) node.value = next; } });
 document.addEventListener("change", (ev) => { const node = ev.target; if (node instanceof HTMLInputElement && node.hasAttribute("data-fxname")) { go(`e:name:${node.value}`); return; } if (!(node instanceof HTMLInputElement) || !node.hasAttribute("data-art")) return; const file = node.files?.[0]; node.value = ""; if (file === undefined) return; gate = gate.then(async () => { if (store === null || state.current === null || state.stageId === null || state.screen !== "stage" || state.readOnly) return; if (!await saveStage()) { setArtNote(state.banner ?? "Couldn't save."); paint(); return; } let raw: Uint8Array; try { raw = await uploadBytes(file); } catch (e) { setArtNote(`Couldn't add ${file.name}: ${e instanceof Error ? e.message : "read failed"}`); paint(); return; } const got = await addPicture(store, state.current, state.files, state.rev, state.stageId, nowIso(), file.name, raw); if (!got.ok) { setArtNote(got.line); paint(); return; } state.files = got.files; state.rev = got.rev; state.dirty = false; state.banner = null; setArtNote(null); dropUndo(); setArtLines(await artLines(store, state.current, state.files, state.stageId)); paint(); }).catch(fail); });
-document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "hidden") return; if (state.screen === "stage") void saveStage().then(() => { if (state.screen === "stage") paint(); }); });
+document.addEventListener("visibilitychange", () => {
+  const stage = state.screen === "stage";
+  if (document.visibilityState !== "hidden") {
+    if (stage) {
+      mountPreview(app(), browserDriver);
+    }
+    return;
+  }
+  stopPreview();
+  if (!stage) return;
+  void saveStage().then(() => (state.screen === "stage" ? paint() : undefined));
+});
 if (DEV) Object.assign(window, { __read: () => ({ ...state.files }), __write: (path: string, text: string) => { state.files = { ...state.files, [path]: text }; paint(); } }); // dev-only
 void boot();
diff --git a/tools/maker/tokens.css b/tools/maker/tokens.css
index 8ed7c82..b7e35c7 100644
--- a/tools/maker/tokens.css
+++ b/tools/maker/tokens.css
@@ -29,6 +29,7 @@
   --frame-shadow: 0 20px 60px rgba(0,0,0,.45);
   --header-h: 56px;
   --radius: 16px;
+  --stage-bg: #1a2233;
 }
 html[data-theme="dark"] {
   --bg: #0f1218;
diff --git a/tools/maker/unit-diagram.ts b/tools/maker/unit-diagram.ts
index 5333c03..fd5fd92 100644
--- a/tools/maker/unit-diagram.ts
+++ b/tools/maker/unit-diagram.ts
@@ -40,4 +40,7 @@ export function diagramOf(files: ProjectFiles, unitId: string, behaviourId: stri
 }
 export function diagramCells(files: ProjectFiles, unitId: string, behaviourId: string, answers: Obj | null): readonly ReachCell[] { const view = diagramOf(files, unitId, behaviourId, answers); if ("reason" in view) throw new Error(view.reason); return view.cells; }
 const amp = String.fromCharCode(38), esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
+/** F5 compact card (style-spec §7): the 5 x 5 centre of the 7 x 7 reach grid, the unit's own cell marked. */
+export const MINI = { from: 1, to: 5, centre: 3 } as const;
+export function miniHtml(view: DiagramView): string { return "reason" in view ? diagramHtml(view) : `<div class="reach-grid mini" role="img" aria-label="Reach">${view.cells.filter((cell) => cell.c >= MINI.from && cell.c <= MINI.to && cell.r >= MINI.from && cell.r <= MINI.to).map((cell) => `<span class="${cell.c === MINI.centre && cell.r === MINI.centre ? "me" : cell.on ? "on" : "off"}"></span>`).join("")}</div>`; }
 export function diagramHtml(view: DiagramView): string { return "reason" in view ? `<p class="sub" data-diagram="off">${esc(playLine(view.reason))}</p>` : `<div class="reach-grid" role="img" aria-label="Reach">${view.cells.map((cell) => `<span${cell.on ? ' class="on"' : ""}>${cell.on ? "reach" : ""}</span>`).join("")}</div>`; }
diff --git a/tools/maker/units.ts b/tools/maker/units.ts
index 673a1d5..d26064d 100644
--- a/tools/maker/units.ts
+++ b/tools/maker/units.ts
@@ -139,6 +139,9 @@ export async function unitClick(act: string, host: Host, io: UnitIo): Promise<Un
       const id = act.startsWith("g:add:") ? `setup_${ulid(Date.parse(io.now), io.bytes())}` : "";
       const hit = addClick(act, live, sess.unit, id);
       if ("bag" in hit) { if (hit.open !== undefined) abilityOpen(hit.open); return save(io, host, live, hit.bag, hit.toast, hit.slice); }
+      if ("opened" in hit) {
+        abilityOpen(hit.opened);
+      }
       return kept(host);
     }
     const hit = abilityAct(act, live, sess.unit);
diff --git a/tools/maker/widgets.ts b/tools/maker/widgets.ts
index 186cd6c..0ff4d09 100644
--- a/tools/maker/widgets.ts
+++ b/tools/maker/widgets.ts
@@ -1,9 +1,12 @@
 const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 export type KnobOpt = string | { readonly value: string; readonly label: string };
-export type KnobSpec = { readonly id: string; readonly label: string; readonly type: string; readonly min?: number | null; readonly max?: number | null; readonly step?: number | null; readonly max_len?: number | null; readonly options?: readonly KnobOpt[] | null; readonly builtin?: readonly string[] | null };
+export type KnobSpec = { readonly id: string; readonly label: string; readonly type: string; readonly min?: number | null; readonly max?: number | null; readonly step?: number | null; readonly max_len?: number | null; readonly options?: readonly KnobOpt[] | null; readonly builtin?: readonly string[] | null; readonly swatches?: Readonly<Record<string, readonly string[]>> };
 const PALETTE = ["--accent", "--ink", "--danger", "--ok", "--warn"] as const;
 const optOf = (item: KnobOpt): { readonly value: string; readonly label: string } => (typeof item === "string" ? { value: item, label: item } : item);
+/** Law 12: a picker spec with no options lists none. */
+const NO_OPTIONS: readonly KnobOpt[] = [];
+const swatchOf = (ramp: readonly string[] | undefined, key: string): string => (ramp === undefined ? "" : `<span class="sw" data-ramp="${esc(key)}" style="background:linear-gradient(90deg, ${ramp.join(", ")})"></span>`);
 const num = (v: number | null | undefined): string => (typeof v === "number" ? String(v) : "");
 export function seg(label: string, on: boolean, act: string): string {
   const opt = (word: string, set: boolean, name: string): string => `<button type="button" class="seg-opt" aria-pressed="${set ? "true" : "false"}" aria-label="${name}"${set ? "" : ` data-act="${act}"`}><span>${word}</span></button>`;
@@ -15,7 +18,7 @@ export function knobWidget(spec: KnobSpec, value: unknown): string {
     const cur = typeof value === "number" ? String(value) : num(spec.min);
     return `<label class="sub" for="k-${id}">${label}</label><input id="k-${id}" class="knob" type="range" min="${esc(num(spec.min))}" max="${esc(num(spec.max))}" step="${esc(num(spec.step) || "1")}" value="${esc(cur)}" data-knob="${id}" aria-label="${label}"><span class="sub" data-val="${id}">${esc(cur)}</span>`;
   }
-  if (spec.type === "picker") return `<p class="sub">${label}</p>${(spec.options ?? []).map(optOf).map((o) => `<button type="button" class="pick" data-act="k:pick:${id}:${esc(o.value)}" aria-pressed="${value === o.value ? "true" : "false"}">${esc(o.label)}</button>`).join("")}`;
+  if (spec.type === "picker") return `<p class="sub">${label}</p>${(spec.options ?? NO_OPTIONS).map(optOf).map((o) => `<button type="button" class="pick" data-act="k:pick:${id}:${esc(o.value)}" aria-pressed="${value === o.value ? "true" : "false"}">${swatchOf(spec.swatches?.[o.value], o.value)}${esc(o.label)}</button>`).join("")}`;
   if (spec.type === "toggle") return seg(label, value === true, `k:toggle:${id}`);
   if (spec.type === "ref") {
     const builtins = spec.builtin ?? [];
diff --git a/tools/play-stage/fx.ts b/tools/play-stage/fx.ts
index b1b3f6d..113e2f0 100644
--- a/tools/play-stage/fx.ts
+++ b/tools/play-stage/fx.ts
@@ -9,7 +9,7 @@ export const HOUSE_ATTACK = "house:basic-attack";
 export const HOUSE_DOC: FxDocValues = { hit_stop_ms: 80, shake: 2, squash: true, hit_white_ms: 90, steps: [{ kind: "stamp", seconds: 0.25 }] };
 export const LINE_SHOT_DOC: FxDocValues = { connect_step: "fly", shake: 1, hit_white_ms: 60, tint_ramp: "fire", steps: [{ id: "fly", kind: "swerve", seconds: 0.2, bend: 1, outline: "on", light: "steady", light_radius: 2 }, { kind: "stamp", start_mode: "at-hit", seconds: 0.15, blend: "add", light: "pop", light_radius: 3 }, { kind: "particles", start_mode: "with-last", seconds: 0.3, particle_count: 12, particle_life_ms: 300 }] };
 export const FX_CLIP = { name: "spark", frames: [0, 1, 2, 3], ms: [60, 60, 60, 60] };
-const FX_SHEET = { id: "play:fx", columns: 4, fw: TILE, fh: TILE };
+export const FX_SHEET = { id: "play:fx", columns: 4, fw: TILE, fh: TILE };
 /** Exactly one effect ref. Empty or several effects stay undefined; the host supplies the house default. */
 export const refOf = (action: Action): string | undefined => (action.effects.length === 1 ? action.effects[0] : undefined);
 const stock = new Map<string, EffectValues>([[HOUSE_ATTACK, { rev: 1, values: HOUSE_DOC }], ["line-shot", { rev: 1, values: LINE_SHOT_DOC }]]);
```

## Tests (5 new; FLOOR 1378 → 1383)
`tests/tools/f5-abilities-effects.test.ts`:
1. Cards: held abilities show as Added and tapping Added returns that setup; the goal shows its count; each card has a 5×5 mini diagram; "Looks: 10 built-in effects"; `addable` is unchanged.
2. Swatches: each colour chip with a ramp shows it, stop for stop; fire is Test's own ramp; rock and bloom have none.
3. "Use it on…": one tap sets that ability's Effect to this effect, "Used by" counts it, and Undo puts the old answer back.
4. Preview values are the values Test plays: the stock looks, a saved effect and a built-in.
5. Preview driver: one at most; each paint, a paint with no preview, close and hide dispose it; hidden starts none; reduced motion asks for a still.
Plus the eyebrow pin bump from 3 to 6 (EA ruling 5).

## Tap-path smoke (kit, not counted)
`PLAYWRIGHT_CORE=<playwright-core dir> CHROME=<chrome binary> node handoff/steps/tests/step-f5/tap-path.mjs .` runs the built maker on a fresh demo project at 390×844, at 360×800, and at 390×844 with prefers-reduced-motion: reduce. 8 rows per run, 24 ok lines, then `SMOKE PASS`:
0. the idle maker runs no animation loop;
1. Add ability → Attack: "Attack · 2", "Looks: 10 built-in effects", 2 Added pills, 5×5 mini diagrams, cards at least 64 css px tall, the sheet not wider than the screen;
2. tapping Added opens the ability; its Effect preview is 150 px tall, radius 16, not blank, one canvas, and animates; with reduced motion it draws the still (2 draws, the board visible) and then makes 0 animation frames in 600 ms;
3. closing the ability leaves 0 loops and 0 preview canvases;
4. ☰ Effects → New effect: 8 swatch chips, pick Fire, the preview animates (reduced motion: still, then stopped), "Use it on…" Archer line shot saves the effect and "Used by · 1";
5. hiding the page stops the loop; showing it again restarts it (reduced motion: a new still, then stopped);
6. Back from the effect leaves 0 loops and 0 canvases;
7. ☰ → My games with the effect preview open leaves 0 loops and 0 canvases.

## Plants (kit, not counted)
`PLAYWRIGHT_CORE=<dir> CHROME=<bin> python3 handoff/steps/tests/step-f5/plants-f5.py .` applies eight plants one at a time. For each it checks the planted tree is valid TypeScript (eslint clean, tools typecheck only the three known lines, root typecheck clean), runs the F5 unit tests (a, b, d, e) or the tap-path smoke (c, f, g, h), and restores the file. A plant counts as CAUGHT only when that run fails on behaviour, never on a crash or syntax error. Run it on a clean committed tree, and not while another test run uses the same folder.
- **a** Added cards dropped (`tools/maker/add-ability.ts`): CAUGHT by the unit tests.
- **b** tapping Added does not open the ability (`tools/maker/add-ability.ts`): CAUGHT by the unit tests.
- **c** colour swatches dropped (`tools/maker/effects.ts`): CAUGHT by the smoke.
- **d** "Use it on…" writes nothing (`src/editor/effect/list.ts`): CAUGHT by the unit tests.
- **e** a new preview leaves the old one running (`tools/maker/fx-preview.ts`): CAUGHT by the unit tests.
- **f** leaving the stage does not stop the preview (`tools/maker/home.ts`): CAUGHT by the smoke.
- **g** reduced motion keeps looping (`tools/maker/fx-strip.ts`): CAUGHT by the smoke.
- **h** ability Effect row preview dropped (`tools/maker/ability-panel.ts`): CAUGHT by the smoke.
It ends with `restored: clean` and `PLANTS PASS`.

## Acceptance
1. Every blob in the Files table matches (`git ls-tree HEAD <file>`).
2. `npm ci && npm run green` exits 0: 1383 pass, 0 fail, `check:floor OK (pass 1383, floor 1383)`, `check:law OK (src)`, `check:diff findings: 0`.
3. Step size 343 (+321 −22) against your base.
4. `npx eslint --max-warnings 0 .` is clean; `npx tsc -p tools/tsconfig.json --noEmit` shows only the three known error lines.
5. The tap-path smoke prints 24 ok and `SMOKE PASS`.
6. The plants print `PLANTS PASS` with all eight CAUGHT.
7. The b2s smoke (`handoff/steps/tests/step-f3c-b2s/smoke.mjs`) prints 37 ok and `SMOKE PASS`.
8. `tools/art-bake/body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`; `handoff/steps/tests/step-f3c-b2s/SHA256SUMS` sha256 `cb9e37b4…`; `src/types/core-types.ts` sha256 `897d51db…`.
9. HANDBACK.md is the last commit, quotes the tip sha and test counts, and has § Helpers & self-review; `python3 handoff/steps/tests/step-f3c-b2s/handback-paths.py handback/step-f5` prints `handback paths: 0 hits`.

## Must NOT
- No edits outside the Files table; no change to how Test draws (`tools/play-stage/fx.ts` only exports `FX_SHEET`); no game rule in `src/core/**` or `src/sim/**`; no format change, version bump or dependency; no demo effect seed (carry C-F5-1).
- `src/core/**`, `src/project/**`, `src/runtime/**`, `src/sim/**`, `src/types/**`, `tools/art-bake/**`, `fixtures/**`, `data/**`, `docs/**`, any kit folder, `package.json` and `package-lock.json` stay as they are.
- Never publish a page.

## EA trial record (2026-12-17, London UTC+0)
See VERIFY.md in the kit share for the fresh-clone run.
