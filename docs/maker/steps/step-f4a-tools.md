# step-f4a-tools: the stage tool bar: Paint, Objects, Rules and More as bottom tools; the top bar keeps ☰, the stage switcher and ▶ Test only (maker overhaul plan F4, first part)

Step id: step-f4a-tools          Revision: r1 (EA kit, 2026-12-05)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`e5fab64b7964562cf5065ac139787deaa8ee4d75`** (tree `a1546e9990b37844e24df211dcaeffa241cbb086`), plus CoS's docs-and-handoff-only kit push of this guide, the kit folder and the plan order patch. `git diff e5fab64b <kit-push> -- src tests tools data fixtures` is empty. Green on the base is **1293 pass, 0 fail**.
Branch: step/step-f4a-tools-r1-chatA, from the kit-push commit. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (keep the single quotes). Push `step/step-f4a-tools-r1-chatA` only.
Hand-back location: in the repo, on that branch: handback/step-f4a-tools/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md, with this guide's Hand-back sections; **summary lines only, no full test log, no local paths**: see Hand-back)
Re-base note (for CoS): if main moves before the go-line with docs-only commits, only the base sha above and the doc hashes in Depends on change; the code, the trial tree's code and every number in this guide stay.
Depends on (cited by sha, read only; builders never edit `docs/**`):
- The plan, `docs/maker/ux/maker-overhaul-plan.md` (sha256 `1824b283d90f96429be94d24683dc3da112ea22ff6bb615ff0502c0280c76e32`, after the kit push's plan order patch; 524 lines): **L19–L24** (the stage editor's bottom tool bar: Paint, Objects, no Units tool, Rules, More), **L43** (View, Background, Rules, Start new leave the top wrap for More, the Rules tool and ▶), **L48** item 2 (no Units tool), **L84** (the F4 row, re-sized at F4a's trial), **L88** and **L93** (order: F4a runs while the CEO's ART2 look pass is open), **§ (d) L96–L103** (the placement card rule), **L274** and the **L523** note (Objects and `objects[]`, as reworded by UX r9b).
- The roadmap, `docs/maker/roadmap.md` (sha256 `27dc5742e940600797db80cb32e244bc823fa202e273d0df5b52205bd8fd6ba4`): **L122** (F3c's slot, with the CEO's 5 Dec "Okay") and **L123** (the F4 row: F4a tools, then F4b footprints; DSK 2026-11-29 F4b ruling).
- The style-spec, `docs/maker/style-spec.md` (sha256 `a4a31d7f1411864c54f2ff722d7ab8f15d066f0ff670b0e0ef85d032532e30ab`): **§ 7 L72** (picker chip, swatch, picked ring), **L75** (Undo chip), **L78** (bottom tool bar, four equal columns), **L79** (tool sheet), the list rows of **L77**; **§ 8** shots `f04-paint.png` (Paint, and the layout for Objects) and `f06-more.png` (More); ignore their Units column.
- The F4a placement card, UX + EA, 5 Dec 2026 (sha256 `d83f7afed34bf27c4c52a443bb56cdcf6865e3197771da94d411e297d3eb460f`, 34 lines): copied word for word under "Placement card" below, with UX's rulings on the EA's questions Q2–Q10 as Rulings 1–12.
- BUILD_GUIDE.md (sha256 `07e3254e967883823ad517af29438e415668b4c561f5d59a8ec891e39350196f`) L28, Law 12 (no silent defaults) and Rule 8 (one statement per line).
Read first: `tools/maker/stage.ts` (`stageScreen`, `stageClick`: `s:cell`, `s:type`, `s:done`, `s:link`, `s:to`, `s:close`), `tools/maker/stage-sheets.ts` (`goesSheet`, `LINK_LABEL`), `tools/maker/home.ts` (`run`, the `s:`, `r:` and `b:` branches), `tools/maker/rules-panel.ts` (`rulesOpen`, `r:open`), `tools/maker/rooms.ts` (`r:menu`, `r:resize`, `r:rename`), `tools/maker/game-menu.ts` (the list row), `tools/maker/app.css`, then this guide's Rulings and Files in full.
Kit: `handoff/steps/tests/step-f4a-tools/` (4 files plus `SHA256SUMS`, sha256 `bbabb7fc93e8bab7aef0cddeb9e87c4dd3c7b2443e14761064f79cdb9c7a8bc0`). Run `sha256sum -c SHA256SUMS` inside it first. Copy `tests/tools/f4a-tools.test.ts` verbatim to the same path in the repo; the kit folder is not counted and is not edited.

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
The stage editor gets the plan's bottom tool bar (plan L19–L24, style-spec L78–L79): **Paint · Objects · Rules · More**, four equal tools, none open when the screen opens. The top bar becomes ☰ · stage switcher · ▶ Test only (plan L43). Paint and Objects open a non-dimming tool sheet above the bar so the map stays tappable; Rules opens today's rules sheet; More lists Background art, View, Start new, Resize and Rename and hands each on to today's sheet. Nothing new is written to a project: every tool reaches a feature that is already on main. Today's look stays (F3b adds pictures later). No Units tool (cut 2 Dec, plan L22).

## Where step-f4a sits
After F3a (merged, PR #137) and the docs-only UX r9b and roadmap L122 commits. The step runs when CoS sends the go-line. Order ruling, as relayed by CoS: the CEO typed "Okay" at 03:41 London on 5 Dec: while his ART2 look pass is open, F4a may run next, ahead of F3b and F3c, and F3c still follows F3b directly (plan L88 and L93 after the kit push's order patch; roadmap L122). F4b (footprints and nudge, roadmap L123) is re-sized from this step's trial and comes later.

## Placement card (plan § (d); UX + EA, 5 Dec 2026, sha256 `d83f7afe…`, word for word)
1. Lives at: stage editor, bottom tool bar (screen map, plan L19). Tap path: Paint, Objects, Rules or More = 1 tap. A row inside a tool = 2 (each More row, a Paint chip). Paint → a chip → a tile = 3. Objects → Stairs, Door or Gate → a tile = 3; today's Goes-to sheet then asks where it leads, which is the feature's own form, not a fourth step to reach it.
2. Changes or replaces: the top wrap's View, Background, Rules and Start new buttons (`stage.ts` L151; plan L43), which leave the top bar. It becomes ☰ · stage switcher · ▶ Test only. The cell sheet ("Add here") stays as it is, with its Ground, Terrain and Link groups and the floor rows, so the tools are a second way in, not a replacement. The stage switcher keeps its own Resize and Rename. Never a new section on a list page.
3. Seen at once: the bar shows 4 equal tools at 390 and 360 with none open. A tap marks that tool open (accent, style-spec L78) and lifts its sheet. Paint and Objects use the non-dimming tool sheet (L79) so the map stays tappable. Paint → the picked chip gets its ring, the sheet's last line reads "Painting <name> · Tap more tiles", and each tile tap repaints that cell. Objects → the picked type gets its ring, and a tile tap opens Goes-to. More → its five rows. Rules → today's rules sheet.
4. Data path (EA): nothing new is written. Paint goes through today's `paintCells` → `writeMap` (`tools/maker/stage.ts` L231, L241, L214). Links go through today's `s:link:*` → Goes-to (`stage.ts` L158, L246; L246 needs a picked cell, so the tool sets it from the tap). Rules use `rules-panel.ts` L74. Background uses `b:open` (`home.ts` L282–L283). Rename and Resize use `rooms.ts` L103–L107. Test reads all of these as it does today (map tiles, stage links, rules). Demo data: the existing demo stage covers every tool, and nothing is added.
5. Usable on landing (EA): every row's feature is already on main (4a paint, 7/8 links, 6 rules, 9 backgrounds, 4c rename/resize). F4a adds the minimum visible piece, the bar.
6. Proof: 390×844 mocks `f04` (Paint; also the layout for Objects, with Stairs, Door, Gate chips and no swatch) and `f06` (More). Ignore the Units column in both (style-spec L78). Rules has no new mock: it's today's sheet. The handback has 390×844 and 360×800 shots of: the bar with none open; each tool open; Paint with a chip picked after one tile tap; Objects with a type picked, then Goes-to; each More row's sheet; the Undo chip after closing a tool. F4a ships its own tap-path smoke at 390 and 360 (Q9), which F6 adopts as rows.

## Rulings
1. **Scope (card lines 1–2; plan L19–L24, L43).** Bottom tools Paint, Objects, Rules, More. The top bar keeps only ☰ (`m:menu`), the stage switcher (`m:switch`) and ▶ Test (`s:test`); the View, Background, Rules and Start new buttons leave it. The cell sheet ("Add here") stays exactly as it is, with its Ground, Terrain and Link groups and the floor rows; the stage switcher keeps its own Resize and Rename. No Units tool, no new list section, no `objects[]` placement (F4b), no new project field.
2. **The bar (UX Q2; style-spec L78).** Four equal columns in this order: Paint (`paint` icon), Objects (`objects` icon), Rules (`rules`), More (`more`). Each tool is a `button.tool` with `data-act="s:tool:<id>"` and `aria-pressed`; the open tool is marked (accent, style-spec L78). Read-only projects: Paint and Objects are `disabled`; Rules and More stay. Two new icons join `icons.ts` (no fill, so F1's "fill only on play and more" holds).
3. **One tool at a time.** Tapping a tool opens it; tapping the open tool, its ✕, or another tool closes it. Paint and Objects use the non-dimming tool sheet (style-spec L79, `.tool-sheet`, max height 46vh) between the map and the bar; More uses it too. Rules opens today's rules sheet (Ruling 9).
4. **Paint (f04; UX Paint details, Q4, Q8).** Title "Paint", sub line "Pick a ground, then tap tiles.", then one chip per wired terrain type (`sheetRows(slice, false)`, the cell sheet's own list), each with a 28 px swatch that is the cell's own `t-<tone>` fill (floor, water, wall, other); the picked chip has its ring. With a chip picked, the sheet's last line reads "Painting <name> · Tap more tiles" and each tile tap repaints that cell through today's painting path; the dock's painting chip is not shown while Paint is open. With nothing picked, a tile tap does nothing. ✕, tapping Paint again, or tapping another tool (Rules included) all commit like today's Done (`s:done`). A Paint session's first painted tile pushes one Undo step (only when no draft is open), so Undo after closing Paint restores the map as it was.
5. **Objects (UX Q3, Q4).** Title "Objects", chips Stairs, Door, Gate (`LINK_LABEL`), no swatch. With no other stage, the chips are disabled and the one line reads "Add a second stage to link to."; otherwise it reads "Pick one, then tap a tile.". With a type picked, a tile that can't take a link (a typed link already there, a unit, or a closed tile: the same test that hides today's Link group, now one helper `linkable` used by both) opens nothing and today's note line says "Can't link here". On a free tile, today's Goes-to sheet opens for that tile; the pick clears when it opens, and Objects stays open after Goes-to saves or closes. With nothing picked, a tile tap does nothing.
6. **A tool never opens Add-here on top of itself (UX Q4).** While any tool is open, the cell sheet is not drawn. With no tool open, a tile tap opens today's Add-here sheet, unchanged.
7. **More (f06; UX Q5, Q6).** List rows (today's `.list-row`): Background art (`image`), View (`grid`, meta "Grid lines on" or "Grid lines off"), Start new (`plus`, danger colour), Resize (`resize`, meta `<cols>×<rows>` of this stage's map), Rename (`edit`). Read-only shows Background art and View only. A row closes More and hands on to today's sheet: Background art → `b:open`; View → `s:view`; Start new → `s:fresh` (today's confirm); Resize → `r:menu:map:<this stage's mapRef>` then `r:resize`; Rename → `r:menu:stage:<this stage>` then `r:rename`. Close returns to the map with no tool open; no back stack.
8. **The hand-on.** `StageOut` gains an optional `then: readonly string[]`; `home.ts`'s `s:` branch runs each act in order through `run` and returns. This is the only `home.ts` change (four lines, below L287, so the base's TS7053 pair stays at L194).
9. **Rules (UX Q7).** The Rules tool commits open painting, closes any tool and hands on to `r:open`; today's rules sheet opens unchanged and dims as today. The bar marks Rules while `rulesOpen()` is true; closing the sheet clears the mark.
10. **Undo chip and toast (UX Q10; style-spec L75).** The Undo chip is hidden while any sheet is open, tool sheets included. The toast sits above the bar while the bar shows, and at the top while a tool sheet is open, so it never covers the bar or a tool sheet's chips.
11. **Old smokes (UX Q9 context).** Smokes that tapped a moved top-bar button change only as listed under "Existing tests and smokes changed by ruling": each moved tap becomes the tool tap followed by the row tap in one expression (`tap(page, "s:tool:more").then(() => tap(page, "s:more:fresh"))`), or `s:tool:rules` for `r:open`. No other smoke line changes. No existing test file changes.
12. **Tap-path smoke (UX Q9; card line 6).** The kit's `tap-path.mjs` runs every row of the card's tap path at 390×844 and 360×800 with tap counts, and saves the card's shots; F6 adopts its rows. Its shots go in the hand-back as listed in Hand-back.

## Files and edits (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)
| File | + | − | trial / cap |
|---|---|---|---|
| `handoff/steps/tests/s4a-stage-paint/smoke.mjs` | 2 | 2 | 4 / 4 |
| `handoff/steps/tests/s4b-stage-place/smoke.mjs` | 1 | 1 | 2 / 2 |
| `handoff/steps/tests/s6a-win-rules/smoke.mjs` | 4 | 4 | 8 / 8 |
| `handoff/steps/tests/s6c-checkpoint/smoke.mjs` | 1 | 1 | 2 / 2 |
| `handoff/steps/tests/s9b-art-upload/smoke.mjs` | 3 | 3 | 6 / 6 |
| `tests/tools/f4a-tools.test.ts` | 146 | 0 | 146 / 147 |
| `tools/maker/app.css` | 9 | 0 | 9 / 11 |
| `tools/maker/home.ts` | 4 | 0 | 4 / 5 |
| `tools/maker/icons.ts` | 2 | 0 | 2 / 2 |
| `tools/maker/stage.ts` | 76 | 11 | 87 / 93 |
| `tools/maker/tool-bar.ts` | 61 | 0 | 61 / 63 |
| **total** | 309 | 22 | **331 / 343** (F4a's limit is the caps' sum, 343; 400 is the hard gate) |

### `tools/maker/tool-bar.ts` (new; copy exactly)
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

### The edits (`git diff -U1`, base → trial; every other line of these files is unchanged)
```diff
diff --git a/handoff/steps/tests/s4a-stage-paint/smoke.mjs b/handoff/steps/tests/s4a-stage-paint/smoke.mjs
index 703f508..ef7e9dc 100644
--- a/handoff/steps/tests/s4a-stage-paint/smoke.mjs
+++ b/handoff/steps/tests/s4a-stage-paint/smoke.mjs
@@ -38,4 +38,4 @@ try {
     await step("7 start new", async () => {
-      await tap(page, "s:fresh"); await tap(page, "s:close"); if (await tile(page, 0, 0) !== "water") throw new Error("cancel painted");
-      await tap(page, "s:fresh"); await tap(page, "s:fresh-go"); await settle(page, () => [...document.querySelectorAll(".cell")].every((b) => b.getAttribute("data-tile") === "floor")); const all = await page.evaluate(() => [...document.querySelectorAll(".cell")].every((b) => b.getAttribute("data-tile") === "floor")); if (!all) throw new Error("not floor");
+      await tap(page, "s:tool:more").then(() => tap(page, "s:more:fresh")); await tap(page, "s:close"); if (await tile(page, 0, 0) !== "water") throw new Error("cancel painted");
+      await tap(page, "s:tool:more").then(() => tap(page, "s:more:fresh")); await tap(page, "s:fresh-go"); await settle(page, () => [...document.querySelectorAll(".cell")].every((b) => b.getAttribute("data-tile") === "floor")); const all = await page.evaluate(() => [...document.querySelectorAll(".cell")].every((b) => b.getAttribute("data-tile") === "floor")); if (!all) throw new Error("not floor");
       await tap(page, "s:undo"); await settle(page, () => document.querySelector('[data-act="s:cell:0,0"]')?.getAttribute("data-tile") === "water"); if (await tile(page, 0, 0) !== "water") throw new Error("undo lost water");
diff --git a/handoff/steps/tests/s4b-stage-place/smoke.mjs b/handoff/steps/tests/s4b-stage-place/smoke.mjs
index 2de0b06..e8205d0 100644
--- a/handoff/steps/tests/s4b-stage-place/smoke.mjs
+++ b/handoff/steps/tests/s4b-stage-place/smoke.mjs
@@ -40,3 +40,3 @@ try {
     await step("8 roam", async () => {
-      await tap(page, "s:fresh"); await tap(page, "s:fresh-go"); await waitText(page, "No enemies: free roam."); const gone = await page.evaluate(() => ({ text: document.body.innerText, pills: [...document.querySelectorAll(".pill")].map((n) => n.textContent) })); if (!gone.text.includes("No enemies: free roam.") || gone.pills.some((p) => p === "NPC" || p === "Enemy")) throw new Error(JSON.stringify(gone));
+      await tap(page, "s:tool:more").then(() => tap(page, "s:more:fresh")); await tap(page, "s:fresh-go"); await waitText(page, "No enemies: free roam."); const gone = await page.evaluate(() => ({ text: document.body.innerText, pills: [...document.querySelectorAll(".pill")].map((n) => n.textContent) })); if (!gone.text.includes("No enemies: free roam.") || gone.pills.some((p) => p === "NPC" || p === "Enemy")) throw new Error(JSON.stringify(gone));
       await tap(page, "s:test"); await page.waitForFunction(() => location.search.includes("stage=") && window.__play !== undefined, null, { timeout: 15000 });
diff --git a/handoff/steps/tests/s6a-win-rules/smoke.mjs b/handoff/steps/tests/s6a-win-rules/smoke.mjs
index 5eab03d..252653b 100644
--- a/handoff/steps/tests/s6a-win-rules/smoke.mjs
+++ b/handoff/steps/tests/s6a-win-rules/smoke.mjs
@@ -30,3 +30,3 @@ try {
     await step("1 rules on", async () => {
-      await tap(page, "r:open"); await page.waitForFunction(() => document.body.innerText.includes("Default rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
+      await tap(page, "s:tool:rules"); await page.waitForFunction(() => document.body.innerText.includes("Default rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
       await shot("01-rules-on"); tiny.push(...await big());
@@ -37,3 +37,3 @@ try {
       await tap(page, "r:close"); await tap(page, "m:switch"); await tap(page, "stage:stage_01JDAS00000000000000000001"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 54, null, { timeout: 15000 });
-      await tap(page, "r:open"); await page.waitForFunction(() => document.body.innerText.includes("This stage's rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "Off", null, { timeout: 15000 });
+      await tap(page, "s:tool:rules"); await page.waitForFunction(() => document.body.innerText.includes("This stage's rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "Off", null, { timeout: 15000 });
     });
@@ -41,6 +41,6 @@ try {
       await tap(page, "r:close"); await tap(page, "s:test"); await page.waitForFunction(() => window.__docs?.win?.wipe === false, null, { timeout: 15000 });
-      await press(page, "Back to maker"); await page.waitForFunction(() => document.querySelector('[data-act="r:open"]') !== null, null, { timeout: 15000 });
+      await press(page, "Back to maker"); await page.waitForFunction(() => document.querySelector('[data-act="s:tool:rules"]') !== null, null, { timeout: 15000 });
     });
     await step("4 reset", async () => {
-      await tap(page, "r:open"); await tap(page, "r:reset"); await page.waitForFunction(() => document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
+      await tap(page, "s:tool:rules"); await tap(page, "r:reset"); await page.waitForFunction(() => document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
       await tap(page, "r:close"); await tap(page, "s:test"); await page.waitForFunction(() => window.__docs?.win?.wipe === true, null, { timeout: 15000 }); if (await wiped() !== true) throw new Error("wipe");
diff --git a/handoff/steps/tests/s6c-checkpoint/smoke.mjs b/handoff/steps/tests/s6c-checkpoint/smoke.mjs
index 3742254..db784eb 100644
--- a/handoff/steps/tests/s6c-checkpoint/smoke.mjs
+++ b/handoff/steps/tests/s6c-checkpoint/smoke.mjs
@@ -79,3 +79,3 @@ try {
     await step("7 rules on", async () => {
-      await tap(page, "r:open"); await page.waitForFunction(() => document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On" && document.body.innerText.includes("Win by defeating every enemy") && document.body.innerText.includes("Default rule"), null, { timeout: 15000 });
+      await tap(page, "s:tool:rules"); await page.waitForFunction(() => document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On" && document.body.innerText.includes("Win by defeating every enemy") && document.body.innerText.includes("Default rule"), null, { timeout: 15000 });
       await see(); await shot("07-rules"); await tap(page, "r:close"); await page.waitForFunction(() => document.querySelector('[data-sheet="rules"]') === null, null, { timeout: 15000 });
diff --git a/handoff/steps/tests/s9b-art-upload/smoke.mjs b/handoff/steps/tests/s9b-art-upload/smoke.mjs
index ad61358..d9c2d6c 100644
--- a/handoff/steps/tests/s9b-art-upload/smoke.mjs
+++ b/handoff/steps/tests/s9b-art-upload/smoke.mjs
@@ -31,3 +31,3 @@ try {
     await step("2 upload", async () => {
-      await tap(page, "s:cell:0,0"); await tap(page, "s:type:water"); await tap(page, "s:done"); await undo(true); await tap(page, "b:open"); await waitText(page, "No background yet.");
+      await tap(page, "s:cell:0,0"); await tap(page, "s:type:water"); await tap(page, "s:done"); await undo(true); await tap(page, "s:tool:more").then(() => tap(page, "s:more:art")); await waitText(page, "No background yet.");
       const buf = await page.evaluate(async () => { const c = new OffscreenCanvas(96, 144), g = c.getContext("2d"); if (g === null) throw new Error("2d"); g.fillStyle = "#ff00ff"; g.fillRect(0, 0, 48, 144); g.fillStyle = "#00ffff"; g.fillRect(48, 0, 48, 144); return [...new Uint8Array(await (await c.convertToBlob({ type: "image/png" })).arrayBuffer())]; });
@@ -39,3 +39,3 @@ try {
       const before = await page.evaluate(async ({ id, fs }) => (await (eval(fs))(id)).text(`tileengine/projects/${id}/project.json`), { id, fs: fsOf() });
-      await tap(page, "b:open"); await page.locator("[data-art]").setInputFiles({ name: "cat.png", mimeType: "image/gif", buffer: Buffer.from("GIF89a") }); await waitText(page, "Can't use cat.png: it's a gif file. Use a PNG, JPG or WebP picture.");
+      await tap(page, "s:tool:more").then(() => tap(page, "s:more:art")); await page.locator("[data-art]").setInputFiles({ name: "cat.png", mimeType: "image/gif", buffer: Buffer.from("GIF89a") }); await waitText(page, "Can't use cat.png: it's a gif file. Use a PNG, JPG or WebP picture.");
       await page.locator("[data-art]").setInputFiles({ name: "wide.png", mimeType: "image/png", buffer: WIDE }); await waitText(page, "wide.png is too big: 5000 × 10 px. A picture can be at most 4096 px a side. Nothing was saved.");
@@ -58,3 +58,3 @@ try {
       await page.evaluate(async ({ id, stage, unit, fs }) => { const disk = await (eval(fs))(id), text = await disk.text(`tileengine/projects/${id}/project.json`), rev = JSON.parse(text).project.rev; const save = { kind: "session-save", formatVersion: 1, header: { projectHash: `rev:${rev}`, engineVersion: "0.0.0", projectId: id, savedAt: "2026-11-25T00:00:00.000Z" }, from: stage, to: stage, party: { side: "player", members: [{ unitId: unit, hp: 20 }], bar: null } }; await disk.put(`tileengine/saves/${id}/autosave.json`, JSON.stringify(save)); }, { id, stage: STAGE, unit: UNIT, fs: fsOf() });
-      await tap(page, `open:${id}`); await tap(page, "m:menu"); await page.waitForFunction(() => document.querySelector('[data-act="continue"]') !== null, null, { timeout: 15000 }); await tap(page, "m:close"); await tap(page, "b:open"); await waitText(page, "Layer 1");
+      await tap(page, `open:${id}`); await tap(page, "m:menu"); await page.waitForFunction(() => document.querySelector('[data-act="continue"]') !== null, null, { timeout: 15000 }); await tap(page, "m:close"); await tap(page, "s:tool:more").then(() => tap(page, "s:more:art")); await waitText(page, "Layer 1");
       const rev = await page.evaluate(async ({ id, fs }) => JSON.parse(await (await (eval(fs))(id)).text(`tileengine/projects/${id}/project.json`)).project.rev, { id, fs: fsOf() });
diff --git a/tools/maker/app.css b/tools/maker/app.css
index b365618..591960b 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -93 +93,10 @@ button.card.ability-add { flex-direction: column; align-items: flex-start; }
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
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 23b697c..abe4e5c 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -288,2 +288,6 @@ async function run(act: string): Promise<void> {
     state.files = out.files; state.rev = out.rev; state.banner = out.banner; state.dirty = out.dirty;
+    if (out.then !== undefined) {
+      for (const next of out.then) await run(next);
+      return;
+    }
     if (out.unitId !== undefined && !out.test) { openUnit(out.unitId); paint(); return; }
diff --git a/tools/maker/icons.ts b/tools/maker/icons.ts
index c93de4f..88dd789 100644
--- a/tools/maker/icons.ts
+++ b/tools/maker/icons.ts
@@ -8,2 +8,4 @@ const PATHS = {
   rules: `<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>`,
+  paint: `<path d="M18 3l3 3-9 9-4 1 1-4z"/><path d="M4 21c2 0 3-1 3-3"/>`,
+  objects: `<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>`,
   image: `<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>`,
diff --git a/tools/maker/stage.ts b/tools/maker/stage.ts
index dce4d28..fca6397 100644
--- a/tools/maker/stage.ts
+++ b/tools/maker/stage.ts
@@ -11,3 +11,3 @@ import type { ProjectFiles } from "../../src/project/load/types.ts";
 import { parseProject } from "./project-files.ts";
-import { rulesSheet } from "./rules-panel.ts";
+import { rulesOpen, rulesSheet } from "./rules-panel.ts";
 import { askSheet, goesSheet, LINK_LABEL, moveChip, placeButtons, talkSheet, unitButtons, unitPicker } from "./stage-sheets.ts";
@@ -17,2 +17,3 @@ import { cellPictures } from "./map-pictures.ts";
 import { seg } from "./widgets.ts";
+import { aimOf, moreSheet, objectsSheet, paintSheet, toolBar, toolOf, type LinkKind, type Tool } from "./tool-bar.ts";
 type Obj = Record<string, unknown>;
@@ -22,3 +23,3 @@ type Spot = { list: PlaceList; index: number; name: string };
 export type Host = { readonly files: DocText; readonly rev: number; readonly readOnly: boolean; readonly banner: string | null; readonly dirty: boolean };
-export type StageOut = Host & { readonly leave: boolean; readonly test: boolean; readonly unitId?: string; readonly stageId?: string };
+export type StageOut = Host & { readonly leave: boolean; readonly test: boolean; readonly then?: readonly string[]; readonly unitId?: string; readonly stageId?: string };
 export type Io = { readonly store: MakerStore; readonly id: string; readonly now: string; readonly bytes?: () => Uint8Array };
@@ -29,4 +30,4 @@ const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
-type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; link: "stairs" | "door" | "gate" | null };
-const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null });
+type Sess = { id: string; project: string; draft: Obj | null; path: string | null; stagePath: string | null; painting: string | null; label: string; stack: unknown[]; gridOn: boolean; sheet: Cell | null; view: boolean; confirm: boolean; note: string | null; sel: Cell | null; moving: Spot | null; pick: PlaceList | null; ask: number | null; talking: boolean; line: string; tool: Tool | null; aim: LinkKind | null; link: "stairs" | "door" | "gate" | null };
+const blank = (id: string, project: string): Sess => ({ id, project, draft: null, path: null, stagePath: null, painting: null, label: "", stack: [], gridOn: true, sheet: null, view: false, confirm: false, note: null, sel: null, moving: null, pick: null, ask: null, talking: false, line: "", link: null, tool: null, aim: null });
 let sess: Sess = blank("", ""), skeleton: Obj | null = null;
@@ -99,2 +100,17 @@ function bundle(files: DocText, stageId: string): { readonly parsed: ProjectFile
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
@@ -149,4 +165,3 @@ export function stageScreen(stageId: string, host: Host): string {
   const dot = host.dirty || sess.draft !== null ? `<span class="dot" aria-label="Unsaved"></span>` : "";
-  const start = host.readOnly ? "" : `<button type="button" class="btn danger" data-act="s:fresh">Start new</button>`;
-  const bar = `<header class="topbar wrap"><button type="button" class="btn icon bare" data-act="m:menu" aria-label="Game menu">${icon("menu")}</button><h1><button type="button" class="switch" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button></h1><button type="button" class="btn ghost" data-act="s:view">${icon("grid")}View</button><button type="button" class="btn ghost" data-act="b:open">${icon("image")}Background</button><button type="button" class="btn ghost" data-act="r:open">${icon("rules")}Rules</button>${start}<button type="button" class="btn primary" data-act="s:test">${icon("play")}Test</button></header>`;
+  const bar = `<header class="topbar wrap"><button type="button" class="btn icon bare" data-act="m:menu" aria-label="Game menu">${icon("menu")}</button><h1><button type="button" class="switch" data-act="m:switch"><span>${esc(name)}</span>${dot}${icon("down")}</button></h1><button type="button" class="btn primary" data-act="s:test">${icon("play")}Test</button></header>`;
   const cell = sess.sheet, mark = cell === null ? null : placed.find((item) => same(item, cell)) ?? null;
@@ -156,3 +171,3 @@ export function stageScreen(stageId: string, host: Host): string {
   const stood = linkType !== null ? `${seg("Autosave here", linked?.["autosave"] === true, "s:autosave")}<button type="button" class="btn danger" data-act="s:unlink">Remove link</button>` : mark === null ? "" : `${unitButtons(mark.pill === "NPC", mark.id !== "" && stageFor(got.parsed, mark.id) !== null)}`;
-  const place = linkType === null && mark === null && cell !== null && !closedType(got.slice, tileId(got.map, cell.c, cell.r)) ? placeButtons(placeRows(got.stage)) : "";
+  const place = cell !== null && linkable(got, placed, cell) ? placeButtons(placeRows(got.stage)) : "";
   const linkBtns = place !== "" && names.some((row) => row.id !== stageId) ? `<p class="sub">Link</p>${(["stairs", "door", "gate"] as const).map((type) => `<button type="button" class="btn ghost" data-act="s:link:${type}">${LINK_LABEL[type]}</button>`).join("")}` : "";
@@ -160,3 +175,3 @@ export function stageScreen(stageId: string, host: Host): string {
   const where = mark === null && cell !== null ? `<p class="sub">Tile ${cell.c},${cell.r}</p>` : "";
-  const sheet = host.readOnly || cell === null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
+  const sheet = host.readOnly || cell === null || sess.tool !== null ? "" : `<div class="scrim"><div class="sheet" role="dialog"><h2>${title}</h2>${where}${stood}${place}${linkBtns}${group("Ground")}${group("Terrain")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>`;
   const view = sess.view ? `<div class="scrim"><div class="sheet" role="dialog"><h2>View</h2>${seg("Grid lines", sess.gridOn, "s:grid")}<button type="button" class="btn ghost" data-act="s:close">Close</button></div></div>` : "";
@@ -165,3 +180,3 @@ export function stageScreen(stageId: string, host: Host): string {
   const painting = sess.painting === null ? "" : `<div class="chip" role="status"><span>Painting ${esc(sess.label)} · Tap more tiles</span><button type="button" class="btn ghost" data-act="s:done">Done</button></div>`;
-  const chip = `${painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${noted}`;
+  const chip = `${sess.tool === "paint" ? "" : painting}${sess.moving === null ? "" : moveChip(sess.moving.name)}${noted}`;
   const dock = chip === "" ? "" : `<div class="dock">${chip}</div>`;
@@ -173,6 +188,37 @@ export function stageScreen(stageId: string, host: Host): string {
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
@@ -183,2 +229,4 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
   if (act === "s:grid") { sess.gridOn = !sess.gridOn; return kept(host); }
+  if (act.startsWith("s:tool:")) return pickTool(toolOf(act.slice(7)), stageId, host, io);
+  if (act.startsWith("s:more:")) return moreRow(act.slice(7), stageId, host);
   if (host.readOnly) return kept(host);
@@ -230,2 +278,5 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
       const map = live(host.files); if (map === null) return { ...host, banner: "Can't open this map", leave: false, test: false };
+      if (sess.draft === null) {
+        sess.stack = push(sess.stack, structuredClone(map) as Obj);
+      }
       sess.draft = paintCells(map, [cell], sess.painting); sess.note = null; sess.sel = cell; sess.sheet = null;
@@ -233,4 +284,18 @@ export async function stageClick(act: string, stageId: string, host: Host, io: I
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
```

### The shipped test
`tests/tools/f4a-tools.test.ts` (146 lines, sha256 `3e05688a93de9918c0af68e0315a7cb8becb4e08674815f17908d71b3307f8e9`): copy it verbatim from the kit. Five tests: the bar; Paint; Objects; More; switching and Add-here.

## Existing tests and smokes changed by ruling (Ruling 11; every change, nothing else)
No existing test file changes. Eleven smoke lines in five smokes change, each as quoted in the diff above:
- `handoff/steps/tests/s4a-stage-paint/smoke.mjs`: 2 × `await tap(page, "s:fresh");` → `await tap(page, "s:tool:more").then(() => tap(page, "s:more:fresh"));`
- `handoff/steps/tests/s4b-stage-place/smoke.mjs`: 1 × the same.
- `handoff/steps/tests/s6a-win-rules/smoke.mjs`: 3 × `await tap(page, "r:open");` → `await tap(page, "s:tool:rules");`, and the wait `document.querySelector('[data-act="r:open"]') !== null` → `document.querySelector('[data-act="s:tool:rules"]') !== null`.
- `handoff/steps/tests/s6c-checkpoint/smoke.mjs`: 1 × `await tap(page, "r:open");` → `await tap(page, "s:tool:rules");`.
- `handoff/steps/tests/s9b-art-upload/smoke.mjs`: 3 × `await tap(page, "b:open");` → `await tap(page, "s:tool:more").then(() => tap(page, "s:more:art"));`.

## Smoke lines
All 25 smokes solo, each at 390 and 360, with these ok counts (the same as F3a's guide; the moved taps add no ok line): s0-play-input 14; s10b-effect-data 8; s10c-effect-editor 8; s10d-builtin-effects 8; s11a-export-mvp 6; s11a2-ready-sheet 6; s11b-debug-apk 6; s11c1-budgets 6; s3-test 18; s4a-stage-paint 16; s4b-stage-place 16; s4c-stages-maps 18; s5a-units 16; s5b-abilities 16; s5c-add-ability 16; s6a-win-rules 18; s6b-levels 16; s6c-checkpoint 18; s6d-baseline 14; s7-stage-links 20; s8-autosave-links 16; s8c-baseline-walk 8; s9-art-backgrounds 12; s9b-art-upload 14; s9c-link-markers 6. Plus the kit's tap-path smoke: `node handoff/steps/tests/step-f4a-tools/tap-path.mjs . <port> <shot dir>`: 22 `ok` lines (11 rows at each width) and `SMOKE PASS`.

## Tests that prove it is done
`tests/tools/f4a-tools.test.ts` (5 tests) plus every existing test; green at **1293 + 5 = 1298**.

## How a planted bug is caught (for QA)
`python3 handoff/steps/tests/step-f4a-tools/plants-f4a.py` from the repo root on your clean tree: 26 single-edit plants, each must fail the shipped test, and it prints `26/26 caught`. The earlier sets still catch everything: F3a 24, F2b 25, F2a2b 27, F2a2a 16, F2a1 12, F0c 13.

## Plant anchors (quoted exactly; ⏎ is a newline)
- `tools/maker/tool-bar.ts`: A1 ``{ id: "paint", glyph: "paint", name: "Paint" },`` · A2 ``readOnly && (item.id === "paint" || item.id === "objects")`` · B1 ``<span class="sw t-${chip.tone}"></span>`` · B2 ``Pick a ground, then tap tiles.`` · B3 ``Painting ${esc(label)} · Tap more tiles`` · D1 ``const off = others ? "" : " disabled";`` · D2 ``: "Add a second stage to link to."`` · E1 ``host.gridOn ? "Grid lines on" : "Grid lines off"`` · E2 ``row("fresh", "plus", "Start new", "", true)`` · E3 ``   if (!host.readOnly) {⏎ ``
- `tools/maker/stage.ts`: A3 ``toolBar(rulesOpen() ? "rules" : sess.tool`` · A4 ``then: ["r:open"]`` · A5 ``next === sess.tool || next === "rules" ? null : next`` · B4 ``${sess.tool === "paint" ? "" : painting}`` · B5 ``|| sess.tool !== null || !canUndo`` · B6 ``     sess.label = row.label;⏎    sess.note = null; `` · B7 ``       if (sess.draft === null) {⏎ `` · B8 ``const out = sess.painting === null ? kept(host) : await stageClick("s:done", stageId, host, io);`` · C1 ``     if (sess.tool !== null) return aimTool(got, placed, cell, host);⏎ `` · C2 ``cell === null || sess.tool !== null ? ""`` · D3 ``sess.note = "Can't link here";`` · D4 `` !placed.some((item) => same(item, cell)) &&  `` · D5 ``   sess.link = sess.aim;⏎  sess.aim = null;⏎ `` · E4 `` `${String(got.map["cols"])}×${String(got.map["rows"])}` `` · E5 ``resize: [`r:menu:map:${mapId}`, "r:resize"]`` · E6 ``   sess.tool = null;⏎  const got = bundle(host.files, stageId);⏎ ``

## Decisions note: what to name (Law 12)
QA F3a note 1: the HANDBACK Decisions note names **every** default value the build keeps, including the ones copied from this guide unchanged, not only values you chose. One line each: value · where (file:line) · source (guide ruling or builder). At least these, all kept from this guide:
- Tool order Paint, Objects, Rules, More; ids `paint`, `objects`, `rules`, `more`; none open on landing (`tool: null` in `blank`, so a stage switch resets it).
- The two icon paths for `paint` and `objects` (line icons, no fill).
- Read-only: Paint and Objects `disabled`; More shows Background art and View only.
- Strings: "Paint", "Objects", "Rules", "More", "Pick a ground, then tap tiles.", "Painting <name> · Tap more tiles", "Pick one, then tap a tile.", "Add a second stage to link to.", "Can't link here", "Background art", "View", "Grid lines on", "Grid lines off", "Start new", "Resize", "Rename", the size meta `<cols>×<rows>`.
- Paint chips: `sheetRows(slice, false)` (every wired terrain type, unit or not) and `tone()` for the swatch; the Painting line uses `.sub`.
- Undo: one step pushed at a Paint session's first painted tile only when no draft is open (`sess.draft === null`).
- Objects: the pick clears when Goes-to opens; `s:aim:*` is ignored with no other stage; `linkable` refuses a typed link (stairs, door, gate), a unit or a closed tile.
- The hand-on lists: Rules → `["r:open"]`; More art → `["b:open"]`, view → `["s:view"]`, fresh → `["s:fresh"]`, resize → `["r:menu:map:<mapRef>", "r:resize"]`, rename → `["r:menu:stage:<stageId>", "r:rename"]`; an unknown row hands on nothing.
- CSS: bar 4 columns, gap 4px, padding `6px 8px` plus the safe area; tool min height 56, radius 14, 2 px border, 0.75rem/700; disabled opacity 0.45; tool sheet max height 46vh, padding 16, gap 10, radius `16px 16px 0 0`; chips gap 8; toast 84 px plus the safe area above the bottom with the bar, 16 px from the top with a tool sheet.

## Acceptance
- `npm ci && npm run green` exits 0 at **1293 + 5 = 1298** or more, 0 failing; the shipped test is byte-identical to the kit's.
- `tsc -p tools/tsconfig.json`: only `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` L194 twice (TS7053), as on the base; `tsc -p tsconfig.json`: none; eslint `--max-warnings 0`: clean.
- `plants-f4a.py`: 26/26; F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12 and F0c 13/13 still caught; tree clean after each.
- All 25 smokes solo at 390 and 360 with the counts above; `tap-path.mjs` `SMOKE PASS` at 390×844 and 360×800.
- Rule 8 scan: `python3 handoff/steps/tests/step-f3a-pictures/rule8-scan.py <your base>` prints `rule-8 findings: 0`.
- Size: every file at or under its cap; total at or under 400; only the Files list changed.
- Hand-back paths: `python3 handoff/steps/tests/step-f4a-tools/handback-paths.py handback/step-f4a-tools` prints `handback paths: 0 hits`.
- `src/**`, `data/**`, `fixtures/demo.tileproj/**`, `tools/art-bake/**` (`body.ts` blob `4977e22cad7ab3a146442c6eca93aadbef3cdef6`), `tools/play-stage/**`, `docs/**` and every kit folder unchanged.

## Must NOT
No edits outside the Files list. Not `src/**` (nothing game-specific in `src/core` or `src/sim`; nothing at all in `src/` here), `tools/play-stage/**`, `tools/art-bake/**`, `tools/export/**`, `data/**`, `fixtures/demo.tileproj/**`, `docs/**` (CoS pushes the plan order patch, not you), any kit folder, any smoke line not listed above, any existing test file, the root `package.json` or `package-lock.json`. No project write that today's maker doesn't already make; no format field, notice code or version; no `objects[]` placement; no Units tool; no new list section; no picture or new art. No dependency. Never commit a test-output log. No local or temp path anywhere in the hand-back.

## Not in this step (carries)
- F4b: footprints (`objects[].footprint` live, `footprintIgnored` retired) and the nudge (DSK 2026-11-29 F4b ruling, roadmap L123); `objects[]` placement from Objects, after F3b ships the pack objects. F4b is re-sized from this trial.
- F3b pictures on the chips (the swatch becomes the terrain's picture), F3c, F5, F6 (adopts the tap-path rows).
- Trimming the cell sheet's Ground, Terrain and Link groups (UX may revisit after F4a).
- F1's kit plants (`plants-f1.py`) stay stale on the base and are not run.

## Open questions (EA)
None blocking. UX ruled Q2–Q10 on the card; DSK has no call (nothing new is written).

## EA trial record
EA trialled this guide locally with `git am` on `e5fab64b` (not on GitHub): trial commit `c21f1f73c33abfec122a26864f8834c73cadbc81`, tree `73a6d6d6310e32926d239e137c1fdfe0ae0626ee`; 331 counted lines of 343 (400 is the hard gate). Green 1298/1298; plants F4a 26/26, F3a 24/24, F2b 25/25, F2a2b 27/27, F2a2a 16/16, F2a1 12/12, F0c 13/13; 25 smokes PASS at 390 and 360; tap-path PASS at 390×844 and 360×800; tsc as Acceptance; Rule 8 scan 0.

## Hand-back sections
Green (code head sha and tree, and the **summary only**: the `ℹ tests`, `ℹ suites`, `ℹ pass`, `ℹ fail`, `ℹ cancelled`, `ℹ skipped`, `ℹ todo` count lines and the exit codes of typecheck, lint, deps, check:state and check:law, plus the message of every failing test if any), Plants (each set's count line), Smoke (the 25 smokes with their ok counts at 390 and 360, and the tap-path smoke's lines), Shots (the card's list at 390×844 and 360×800 from `tap-path.mjs`, committed under `handback/step-f4a-tools/r1/shots/`: the bar with none open; each tool open; Paint with a chip picked after one tile tap; Objects with a type picked, then Goes-to; each More row's sheet; the Undo chip after closing a tool), tsc (the three error lines), Rule 8 scan, Size (numstat against the caps), Decisions (Law 12, every default as listed above), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
**CEO rule (typed OK, 4 Dec):** the hand-back saves only the test summary (the pass/fail count lines) plus any failure messages, **not** the full test-output log. Do not commit a test-output log file anywhere on the branch.
**No local paths (QA F3a note 2):** the HANDBACK and every file under `handback/step-f4a-tools/` name no box, temp or absolute local path at all (nothing that starts at the filesystem root, a home folder, a drive letter or a `file:` link; the gate below lists the exact patterns), and that includes the Helpers & self-review pointers. Use repo-relative paths, or describe the helper in words ("a local Playwright script"). Gate before you commit the hand-back: `python3 handoff/steps/tests/step-f4a-tools/handback-paths.py handback/step-f4a-tools` prints `handback paths: 0 hits`.
