# step-f2b-my-games: My games gets the hero card with Continue, a game reopens on the stage you last edited, and + Add ability gets its plus icon (maker overhaul plan F2b)

Step id: step-f2b-my-games          Revision: r1 (EA kit, 2026-11-28, for QA's kit review)
Repo: https://github.com/G-TileEngine/tileengine (you push your own step branch only; see Delivery)
Base commit: main **`8355095f4339fce7f753fb82e7b475e2b6531aca`** (tree `b243c8b39f7e4929bfb241a98ec0389b647d18d1`). This is docs-only on `0a69e1ec` (tree `915e24e79edd53607e31ce662927e950193c344e`), which itself was docs-only on the **ART1b2 merge `baf0a90a`** (PR #121, tree `f70d71e5`). EA checked from a fresh `/tmp` clone: `0a69e1ec..8355095f` adds only `docs/rebuild/step-art1b2.md` (the ART1b2 record) and `docs/rebuild/README.md` (row 41); no file under src/, tools/, tests/ or handoff/steps/, and no file the F2b patch or this guide quotes, changed. Green on the product base is **1212 pass, 0 fail**. If main has moved by the go, CoS re-checks that the move is docs-only and that `f2b-trial.patch` applies.
Branch: step/step-f2b-my-games-r1-chatA, from the base. Never commit to main. Chief Of Staff opens the PR to main from your pushed branch.
Delivery (CN-028): one builder chat (ChatA), one QA review, and a rework round on must-fixes. Commit HANDBACK.md as the branch's last commit, then push once with `GH_BUILDER_TOKEN` through the one-shot credential helper in handoff/HAND-BACK.md (that branch only: never main, another branch or a tag; no force-push, no branch delete, no PR actions). The hand-back message quotes the branch, the full tip sha, the code head sha, the Base sha and the test counts. HANDBACK.md PR line: "PR: opened by Chief Of Staff from the branch".
Hand-back location: in the repo, on that branch: handback/step-f2b-my-games/r1/HANDBACK.md   (shape: handoff/HAND-BACK.md)
Depends on:
- `docs/maker/ux/maker-overhaul-plan.md` (sha256 `45ec3bbe…30ef`, on the base): **L73** (the F2b row: "My games | Hero card, Continue, reopen the last stage | 120–180 | L3"); **L14** ("What opens first: your last game, on the map of the stage you last edited … My games (the list of games, not features) is reached from ☰"); **L28** (☰ ends with My games); **L87** (order: … ART1b → F2b → ART2 …); **L88** (F2a's split note; F2b itself is not split: 153 counted, this guide).
- `docs/maker/style-spec.md` r2 (sha256 `8765d849…b68c`): **L80** (the hero card: "`--hero` fill, `--hero-ink` text, radius 16, padding 16, `--shadow`. Eyebrow "Last edited", the game name as h2 at 1.35rem, one line of detail, and **Continue** as the screen's one main action (a `--surface` button with `--ink` text, since an `--accent` button can't sit on the blue hero). See `f07`."); **L97** (shot `f07-my-games.png`, sha256 `db47d75f…eeb`: the hero with Continue, then "ALL GAMES" over the list).
- `docs/maker/steps/step-f2a2b-land-on-map.md` (sha256 `4ed8d0ea…8407`): Ruling 6 (L37: "`landOn(id, files, stage)` picks `stage ?? the first of stageRows(files)` … F2b adds "the last stage you edited" … a reload returns to My games") and open point 4 (L474). `docs/rebuild/step-f2a2b.md` (sha256 `8d1b4272…13c4`) L188 "To F2b": the `+ Add ability` plus icon (UX 16:45) and landing on the last stage edited.
- `docs/rebuild/step-f2a1.md` (sha256 `5055ebe4…961f`) L163 and `docs/rebuild/step-f1.md` (sha256 `af2213b9…95b2`) L156/L213: `+ Add ability` gets the plus icon (UX 16:45), as + Add unit and + New effect did (UX 16:09).
- `docs/maker/steps/step-f2a2a-menu-kit.md` (sha256 `c8d29a83…e8e2`) Ruling 1 (UX 00:22, the eyebrow; "(c) No other header converts now") and its shipped test's eyebrow pin, which this step re-pins by ruling (Ruling 4).
- Format: none read or written (tile-project 6, stage 2, no bump). The last stage is device-local maker state, never project data (Ruling 5). No play, export, build, art-bake or `map.tile` change.
Read first: BUILD_GUIDE.md §2.2, §6, §7; style-spec L80 and shot f07; `tools/maker/home.ts` (`paint`, `landOn`, `refresh`, `run`); this guide's Rulings in full.
Kit: `handoff/steps/tests/step-f2b-my-games/` (SHA256SUMS, `tests/tools/f2b-my-games.test.ts`, `plants-f2b.py`). Copy the test verbatim to `tests/tools/`; the kit folder is not counted and is not edited.
Carries: the named F2b carries under "F2b carries" (the top-bar back chevron, the "New game" wording, and the row meta "2 stages · 6 units"). Other maker UI carries stay where they are (Not in this step).

> Working style (REQUIRED): use all your helper agents for review, tests and cross-checks, take your time, never rush, and self-review against Acceptance and the QA checklist. HANDBACK.md must have § Helpers & self-review (each helper and what it reviewed, plus your self-review); without it the hand-back is REJECT (incomplete). See BUILD_GUIDE §0 and HAND-BACK item 8.

## Goal
Plan L73: My games opens with a **hero card** for the game you edited last (style-spec L80, shot f07): the "Last edited" eyebrow, the game's name, one line "<stage> · edited <how long ago>", and **Continue**, which opens that game on **the stage you last edited**. Every game now reopens on its last stage, not the first (F2a2b Ruling 6 said F2b adds this). The list gets the "All games" eyebrow, New project moves under it, and each game row ends with the F2a2a chevron, as in f07. The F1 carry lands too: `+ Add ability` becomes a plus ghost row like + Add unit. Look: matches f07 at 390 except the listed F2b carries. No saved data, format or play change.

## Where step-f2b sits (placement card)
1. Lives at: My games (☰ → My games, or at launch) · tap path from the stage editor: ☰ → My games (2), then Continue (3) back to the last stage.
2. Changes or replaces: My games' top (the hero card replaces the plain list start); the unit page's `+ Add ability` button (now a plus row). Never a new section on a list page.
3. Seen at once: the blue hero card with the game's name and Continue; "ALL GAMES" over the cards; each card ends with a chevron; New project under them.
4. Data path: the last stage is written by `keepStage` (`home.ts`, on every stage switch) to `tileengine/last/<projectId>.txt` in the maker store · read by `refresh` into `kept`, used by `landOn` and the hero · read by Test/play: nothing · demo data: unchanged · pictures: none.
5. Usable on landing: yes; any game with a stage shows the hero.
6. Proof: the shipped test (4 tests), 25 plants, all 25 smokes solo at 390 and 360 (s4c gains step "5b my games": ☰ → My games shows "Upstairs · edited", Continue lands on Upstairs, and again after a reload).

## Rulings
1. **The hero card** (style-spec L80, f07) is a new module `tools/maker/hero.ts`, quoted in full under Files: `heroOf(row, stages, kept, nowMs)` and `heroCard(hero)`. The markup is exactly `<section class="hero"><p class="eyebrow">Last edited</p><h2>NAME</h2><p class="hero-line">LINE</p><button type="button" class="btn primary" data-act="open:ID">Continue</button></section>` (name, line and id escaped). `heroCard(null)` is `""`.
2. **Which game, which line.** The hero is the newest game that can open: the first row of `state.rows` (already newest first by `updatedAt`, `sortRows`) whose `error` is `null`. Its line is `${stage name} · edited ${agoOf(updatedAt, now)}`, the stage being the game's kept stage if it still has it, else its first stage. A game with no stages gets no hero (it can't open: F2a2b's missing screen). `agoOf` is the time phrase `subline` already used, moved into its own export in `src/editor/project/home.ts`; `subline`'s output does not change.
3. **Continue** is the screen's one primary (`btn primary`, F1 Ruling 2; My games had none). It opens the game with the same act as its card (`open:<id>`), so it lands through `openId` → `landOn` on the kept stage. Its look comes from `.hero .btn` (`--surface` fill, `--ink` text); there is still no `.btn.primary` CSS (F1: `primary` is a marker only). The hero's CSS is four lines appended to `app.css`, quoted under Files.
4. **Eyebrows ship** (UX 16:46). The hero has "Last edited" (style-spec L80) and the list has "All games" (f07), both the existing `.eyebrow` (text in sentence case, uppercased by CSS). So `class="eyebrow"` appears **3** times in `tools/maker/**`, not 1. F2a2a's shipped test pins 1; this step re-pins that one assertion and its title by ruling (Existing tests changed). These are **new headers**, not conversions: UX 00:22 (c) "No other header converts now" covered conversions only. UX 16:46: YES, both eyebrows ship in F2b.
5. **The last stage is device-local maker state, not project data.** One text file per game, `tileengine/last/<projectId>.txt`, holding the stage id, in the maker store beside `tileengine/saves/` (never under `tileengine/projects/`, so it is not a project file, changes no `rev` and is not exported). `keepStage(stage)` writes it on every stage switch: a stage picked in the switcher (`stage:` act) and a rooms action that moves to another stage (a stage added, or the current one deleted). The write is queued on `gate` after the current action, so the screen repaints first; a failed write goes to `fail` and shows its banner (Law 12: never swallowed). `refresh()` reads every live game's file into `kept`. `landOn` picks: the URL's stage, else the kept stage **if the game still has it**, else the first stage. A kept id the game no longer has (that stage was deleted) lands on the first stage, the same rule as F2a2b Ruling 7 for deleting the current stage; it is a stated rule, not a silent fallback. A deleted game's file stays (Restore keeps the id, so it works again); a duplicate gets a new id and starts on its first stage.
6. **`refresh` becomes Rule 8.** It gains statements, so the dense one-line function is reformatted (braced blocks, one statement per line), as F2a2b Ruling 11 did for the `stage:` block. Its loading logic does not change.
7. **Where the hero shows.** On My games when there is at least one row; never in Trash. It stays drawn under My games' own sheets (Pick a start, Name it, the ⋯ menu), behind the scrim, so the page does not jump. While Pick a start is open there are then two "Continue" buttons in the page; s3 and s6a pressed the sheet's "Continue" by name, so they now tap `toname` (Smoke lines). Users can't reach the hero's button through the scrim.
8. **`+ Add ability`** (F1 carry, UX 16:45) becomes `<button type="button" class="btn ghost stage-row" data-act="g:open">${icon("plus")}Add ability</button>`, the same plus ghost row as + Add unit. `add-ability.ts` imports `icon`. The 5c test's "no add button when the catalogue is newer" check looked for "+ Add ability", which can no longer appear; it now looks for `data-act="g:open"` (Existing tests changed).
9. **New project** moves under the list (f07 order: hero, All games, cards, New project, then Trash). Its markup is unchanged (F1's pin `home.ts` "new" "New project" holds). Its label stays "New project", not f07's "New game" (F2b carry: the wording swap).
10. **Launch stays on My games** (F2a2b Ruling 6: a reload returns to My games). The hero puts the last stage one tap away. Plan L14's "What opens first: your last game" (opening the stage editor straight away) is not in this step; the top-bar back chevron on My games comes with that later change (F2b carry).
11. **Row chevron** (UX 16:46). Each My games card ends with the F2a2a chevron, `${icon("chevron")}`, after the ⋯ menu. The icon is already shipped; the existing list-row CSS is reused so `.card > .ico` is 24px and `var(--muted)` like ☰ rows. The ⋯ project menu stays (rename, duplicate, delete). The open hit remains the card's name; the chevron is the trailing affordance (it is `aria-hidden`, as in ☰).

## Files and edits (base line numbers are `8355095f`'s; every before-line below is git's own diff against `git show 8355095f:<file>`)
### `tools/maker/hero.ts` (new, Rulings 1–3; copy exactly)
```ts
import { agoOf, type Row } from "../../src/editor/project/home.ts";
const amp = String.fromCharCode(38);
const esc = (text: string): string => text.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
export type Hero = { readonly id: string; readonly name: string; readonly line: string };
export function heroOf(row: Row, stages: readonly { readonly id: string; readonly name: string }[], kept: string | undefined, nowMs: number): Hero | null {
  if (row.error !== null) return null;
  const stage = stages.find((item) => item.id === kept) ?? stages[0];
  if (stage === undefined) return null;
  return { id: row.id, name: row.name, line: `${stage.name} · edited ${agoOf(row.updatedAt, nowMs)}` };
}
export function heroCard(hero: Hero | null): string {
  if (hero === null) return "";
  const go = `<button type="button" class="btn primary" data-act="open:${esc(hero.id)}">Continue</button>`;
  return `<section class="hero"><p class="eyebrow">Last edited</p><h2>${esc(hero.name)}</h2><p class="hero-line">${esc(hero.line)}</p>${go}</section>`;
}
```

### `tools/maker/home.ts` (Rulings 2, 4–7, 9, 11)
Every new multi-line block is Rule 8. Edits inside existing dense lines are only those shown. Reference diff (`git diff -U1`, base → trial):
```diff
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 77bc1ab..380cca3 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -5,2 +5,3 @@ import { parseProject } from "./project-files.ts";
 import { gameMenu, menuSet, menuView, sectionSheet, stageSwitcher } from "./game-menu.ts";
+import { heroCard, heroOf, type Hero } from "./hero.ts";
 import { buildButton, buildSheet, type BuildSheet, type BuildView } from "./build-sheet.ts";
@@ -30,2 +31,5 @@ type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "
 const state: State = { screen: "load", rows: [], trash: [], banner: null, toast: null, undo: null, tpl: "demo", name: "My game", menu: null, current: null, stageId: null, files: {}, rev: 0, dirty: false, readOnly: false, problems: [] };
+let kept = new Map<string, string>();
+let hero: Hero | null = null;
+const lastOf = (id: string): string => `tileengine/last/${id}.txt`;
 let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle";
@@ -35,3 +39,3 @@ const fail = (e: unknown): void => say(e instanceof Error ? e.message : "Couldn'
 const go = (act: string): void => { gate = gate.then(() => run(act)).catch(fail); };
-const rowHtml = (row: Row): string => { const open = row.error === null, tag = open ? "button" : "div"; return `<article class="card">${thumb("stages")}<${tag} class="grow card-hit"${open ? ` type="button" data-act="open:${row.id}"` : ""}><span class="name">${esc(row.name)}</span><span class="sub">${esc(row.error ?? subline(row, Date.now()))}</span>${row.badge === null ? "" : `<span class="badge">${esc(row.badge)}</span>`}</${tag}><button type="button" class="btn icon" data-act="menu:${row.id}" aria-label="Project menu">${icon("more")}</button></article>`; };
+const rowHtml = (row: Row): string => { const open = row.error === null, tag = open ? "button" : "div"; return `<article class="card">${thumb("stages")}<${tag} class="grow card-hit"${open ? ` type="button" data-act="open:${row.id}"` : ""}><span class="name">${esc(row.name)}</span><span class="sub">${esc(row.error ?? subline(row, Date.now()))}</span>${row.badge === null ? "" : `<span class="badge">${esc(row.badge)}</span>`}</${tag}><button type="button" class="btn icon" data-act="menu:${row.id}" aria-label="Project menu">${icon("more")}</button>${icon("chevron")}</article>`; };
 function sheet(): string {
@@ -57,3 +61,4 @@ function paint(): void {
   const bar = state.screen === "trash" ? `<header class="topbar"><button type="button" class="btn ghost" data-act="back">${icon("back")}Back</button><h1>Trash</h1></header>` : `<header class="topbar"><h1>My games</h1></header>`;
-  root.innerHTML = `${bar}<div class="body">${banner}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${empty}${list}${link}</div>${sheet()}${toast}`;
+  const top = state.screen === "trash" || state.rows.length === 0 ? "" : `${heroCard(hero)}<p class="eyebrow">All games</p>`;
+  root.innerHTML = `${bar}<div class="body">${banner}${top}${empty}${list}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${link}</div>${sheet()}${toast}`;
 }
@@ -72,3 +77,3 @@ function menuSheet(stageId: string): string {
 function landOn(id: string, files: DocText, stage: string | null): boolean {
-  const first = stage ?? stageRows(files)[0]?.id ?? null;
+  const first = stage ?? stageRows(files).find((row) => row.id === kept.get(id))?.id ?? stageRows(files)[0]?.id ?? null;
   if (first === null) {
@@ -115,3 +120,34 @@ async function saveNow(): Promise<void> {
 }
-async function refresh(): Promise<void> { const live = store; if (live === null) return; const load = async (dir: string): Promise<readonly Row[]> => { const rows: Row[] = []; for (const id of (await live.list(dir)).filter((name) => name !== ".deleted")) { const text = await readTree(live, `${dir}${id}/`); if (Object.keys(text).length === 0) continue; const parsed = parseProject(text); rows.push(parsed.ok ? rowFrom(id, parsed.files) : rowBlocked(id, parsed.message)); } return sortRows(rows); }; state.rows = await load(LIVE); state.trash = await load(TRASH); }
+async function refresh(): Promise<void> {
+  const live = store;
+  if (live === null) return;
+  const load = async (dir: string): Promise<readonly Row[]> => {
+    const rows: Row[] = [];
+    for (const id of (await live.list(dir)).filter((name) => name !== ".deleted")) {
+      const text = await readTree(live, `${dir}${id}/`);
+      if (Object.keys(text).length === 0) continue;
+      const parsed = parseProject(text);
+      rows.push(parsed.ok ? rowFrom(id, parsed.files) : rowBlocked(id, parsed.message));
+    }
+    return sortRows(rows);
+  };
+  state.rows = await load(LIVE);
+  state.trash = await load(TRASH);
+  kept = new Map<string, string>();
+  for (const row of state.rows) {
+    const stage = await live.read(lastOf(row.id));
+    if (stage !== null) {
+      kept.set(row.id, stage);
+    }
+  }
+  const top = state.rows.find((row) => row.error === null);
+  hero = top === undefined ? null : heroOf(top, stageRows(await readTree(live, prefix(top.id))), kept.get(top.id), Date.now());
+}
+function keepStage(stage: string): void {
+  const live = store;
+  if (live === null || state.current === null) return;
+  const path = lastOf(state.current);
+  kept.set(state.current, stage);
+  gate = gate.then(() => live.write(path, stage)).catch(fail);
+}
 async function openId(id: string): Promise<void> { if (store === null) return; const text = await readTree(store, prefix(id)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } const row = rowFrom(id, parsed.files); state.current = id; state.files = text; state.rev = storedRev(parsed.files); state.readOnly = row.readOnly; state.dirty = false; if (!landOn(id, text, null)) return; state.banner = row.readOnly ? "Made with a newer TileEngine. Open only." : null; resume = null; bindRooms(id); bindUnits(id); paint(); const live = store, want = { projectId: id, projectHash: `rev:${state.rev}`, engineVersion: ENGINE_VERSION }; readAutosave(live, want).then((got) => { if (state.current !== id || got === null) return; if (!got.ok) { const line = keptLine(got.code); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); return; } resume = got.save; paint(); }).catch((e: unknown) => { if (state.current !== id) return; const line = keptLine(e instanceof Error ? e.message : "read failed"); state.banner = state.banner === null ? line : `${state.banner} ${line}`; paint(); }); }
@@ -213,2 +249,3 @@ async function run(act: string): Promise<void> {
       bindStage(next, state.current);
+      keepStage(next);
       history.pushState(null, "", `?project=${encodeURIComponent(state.current)}&stage=${encodeURIComponent(next)}&from=stage`);
@@ -231,2 +268,3 @@ async function run(act: string): Promise<void> {
     bindStage(state.stageId, state.current ?? "");
+    keepStage(state.stageId);
     state.screen = "stage";
```

### `src/editor/project/home.ts` (Ruling 2: `agoOf` out of `subline`)
```diff
diff --git a/src/editor/project/home.ts b/src/editor/project/home.ts
index 058f753..2125d9c 100644
--- a/src/editor/project/home.ts
+++ b/src/editor/project/home.ts
@@ -32,7 +32,9 @@ export function rowFrom(id: string, files: ProjectFiles): Row {
 export function sortRows(rows: readonly Row[]): readonly Row[] { return [...rows].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0)); }
+export function agoOf(updatedAt: string, nowMs: number): string {
+  const then = Date.parse(updatedAt), sec = Number.isFinite(then) ? Math.max(0, Math.floor((nowMs - then) / 1000)) : -1;
+  return sec < 0 ? "unknown" : sec < 60 ? "just now" : sec < 3600 ? `${Math.floor(sec / 60)} min ago` : sec < 86400 ? `${Math.floor(sec / 3600)} h ago` : `${Math.floor(sec / 86400)} d ago`;
+}
 export function subline(row: Row, nowMs: number): string {
   if (row.error !== null) return row.error;
-  const then = Date.parse(row.updatedAt), sec = Number.isFinite(then) ? Math.max(0, Math.floor((nowMs - then) / 1000)) : -1;
-  const ago = sec < 0 ? "unknown" : sec < 60 ? "just now" : sec < 3600 ? `${Math.floor(sec / 60)} min ago` : sec < 86400 ? `${Math.floor(sec / 3600)} h ago` : `${Math.floor(sec / 86400)} d ago`;
-  return `Edited ${ago} · ${row.stages} ${row.stages === 1 ? "stage" : "stages"}`;
+  return `Edited ${agoOf(row.updatedAt, nowMs)} · ${row.stages} ${row.stages === 1 ? "stage" : "stages"}`;
 }
```

### `tools/maker/add-ability.ts` (Ruling 8)
```diff
diff --git a/tools/maker/add-ability.ts b/tools/maker/add-ability.ts
index 4027dad..c134e4e 100644
--- a/tools/maker/add-ability.ts
+++ b/tools/maker/add-ability.ts
@@ -4,2 +4,3 @@ import { BUNDLED } from "./catalogue.ts";
 import { diagramHtml, diagramOf } from "./unit-diagram.ts";
+import { icon } from "./icons.ts";
 type Obj = Record<string, unknown>;
@@ -35,3 +36,3 @@ export function addChrome(bag: Obj, unit: Obj, readOnly: boolean): string {
   const sheet = view === "offer" ? offer(gate) : view === "goals" ? goals(bag, unit) : view === "cards" ? cards(bag, unit) : "";
-  return `<button type="button" class="btn ghost" data-act="g:open">+ Add ability</button>${sheet}`;
+  return `<button type="button" class="btn ghost stage-row" data-act="g:open">${icon("plus")}Add ability</button>${sheet}`;
 }
```

### `tools/maker/app.css` (Ruling 3: four hero lines appended at the end; Ruling 11: the list-row ico rule is reused for `.card > .ico`)
```diff
diff --git a/tools/maker/app.css b/tools/maker/app.css
index f1a8432..8c90198 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -79,3 +79,3 @@ button.card.ability-add { flex-direction: column; align-items: flex-start; }
 .list-row { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 0 4px; border: 0; border-bottom: 1px solid var(--line); border-radius: 0; background: transparent; color: var(--ink); font-weight: 700; text-align: left; }
-.list-row > .ico, .list-row > .slot { width: 24px; color: var(--muted); }
+.list-row > .ico, .list-row > .slot, .card > .ico { width: 24px; color: var(--muted); }
 .list-row .grow { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@@ -88 +88,5 @@ button.card.ability-add { flex-direction: column; align-items: flex-start; }
 .switch > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.hero { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px; border-radius: var(--radius); background: var(--hero); color: var(--hero-ink); box-shadow: var(--shadow); }
+.hero h2 { max-width: 100%; margin: 0; font-size: 1.35rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.hero .eyebrow, .hero-line { margin: 0; color: var(--hero-ink); }
+.hero .btn { background: var(--surface); color: var(--ink); }
```

### Existing tests changed by ruling (and only these)
```diff
diff --git a/tests/editor/add-ability.test.ts b/tests/editor/add-ability.test.ts
index 7546a9d..9efcdf7 100644
--- a/tests/editor/add-ability.test.ts
+++ b/tests/editor/add-ability.test.ts
@@ -60,3 +60,3 @@ test("rev case newer: add is off", () => {
   assert.equal(gate.text, "This project was made with a newer TileEngine. Update the app to add abilities.");
-  const html = addChrome(bag, unit, false); assert.equal(html.includes("+ Add ability"), false); assert.equal(html.includes(gate.text), true); assert.equal(html.includes("g:add:"), false);
+  const html = addChrome(bag, unit, false); assert.equal(html.includes('data-act="g:open"'), false); assert.equal(html.includes(gate.text), true); assert.equal(html.includes("g:add:"), false);
   const opened = openProject(bag); assert.equal(opened.docs !== null, true);
diff --git a/tests/tools/f2a2-menu-kit.test.ts b/tests/tools/f2a2-menu-kit.test.ts
index 7b9c7ec..5240784 100644
--- a/tests/tools/f2a2-menu-kit.test.ts
+++ b/tests/tools/f2a2-menu-kit.test.ts
@@ -52,3 +52,3 @@ test('F2a2 stage switcher: h2 "Stages", one eyebrow "Stages", the picked stage s
 
-test("F2a2 eyebrow: the exact rule, used once in the maker; the grabber is CSS", () => {
+test("F2a2 eyebrow: the exact rule, used three times in the maker (the switcher, and F2b's Last edited and All games); the grabber is CSS", () => {
   const css = read("tools/maker/app.css");
@@ -56,3 +56,3 @@ test("F2a2 eyebrow: the exact rule, used once in the maker; the grabber is CSS",
   assert.ok(css.includes(".grabber { flex: none; width: 40px; height: 4px; border-radius: 999px; background: var(--line); align-self: center; }"));
-  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 1);
+  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 3);
 });
```

### Smoke lines (3 smokes edited; the other 22 need none)
s3 L120 and s6a L58 (Ruling 7), and s4c's new step "5b my games" after step 5 (proof of Rulings 1, 3 and 5, including a reload). s4c's ok count goes from 16 to 18.
```diff
diff --git a/handoff/steps/tests/s3-test/touch-smoke.mjs b/handoff/steps/tests/s3-test/touch-smoke.mjs
index 6795e19..89ae5e2 100644
--- a/handoff/steps/tests/s3-test/touch-smoke.mjs
+++ b/handoff/steps/tests/s3-test/touch-smoke.mjs
@@ -119,3 +119,3 @@ try {
       await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(80);
-      await press(page, "Continue"); await press(page, "Create"); await press(page, "Test");
+      await page.locator('[data-act="toname"]').tap(); await press(page, "Create"); await press(page, "Test");
       const got = await page.evaluate(() => ({ app: getComputedStyle(document.querySelector("#app")).display, board: document.querySelector("#board") !== null, text: document.querySelector(".banner")?.textContent ?? "", test: document.querySelector('[data-act="s:test"]') !== null }));
diff --git a/handoff/steps/tests/s4c-stages-maps/smoke.mjs b/handoff/steps/tests/s4c-stages-maps/smoke.mjs
index 9a87dd6..d66d67f 100644
--- a/handoff/steps/tests/s4c-stages-maps/smoke.mjs
+++ b/handoff/steps/tests/s4c-stages-maps/smoke.mjs
@@ -59,2 +59,7 @@ try {
     });
+    await step("5b my games", async () => {
+      await tap(page, "m:menu"); await tap(page, "m:games"); await page.waitForFunction(() => (document.querySelector(".hero")?.textContent ?? "").includes("Upstairs · edited"), null, { timeout: 15000 }); await shot("06b-my-games");
+      await press(page, "Continue"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1 && document.querySelector(".hero") === null, null, { timeout: 15000 });
+      await page.reload({ waitUntil: "load" }); await press(page, "Continue"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1, null, { timeout: 15000 });
+    });
     await step("6 undo", async () => {
diff --git a/handoff/steps/tests/s6a-win-rules/smoke.mjs b/handoff/steps/tests/s6a-win-rules/smoke.mjs
index 587b47b..5eab03d 100644
--- a/handoff/steps/tests/s6a-win-rules/smoke.mjs
+++ b/handoff/steps/tests/s6a-win-rules/smoke.mjs
@@ -57,3 +57,3 @@ try {
     await step("5 empty hero", async () => {
-      await tap(page, "u:back"); await tap(page, "m:menu"); await tap(page, "m:games"); await press(page, "New project"); await press(page, "Empty", true); await press(page, "Continue"); await press(page, "Create");
+      await tap(page, "u:back"); await tap(page, "m:menu"); await tap(page, "m:games"); await press(page, "New project"); await press(page, "Empty", true); await tap(page, "toname"); await press(page, "Create");
       await tap(page, "m:menu"); await tap(page, "m:units"); await tap(page, "u:add"); await page.locator("[data-unit]").fill("Hero"); await tap(page, "u:create");
```

### Earlier kit pins
- F2a2b's shipped test (`tests/tools/f2a2-land-on-map.test.ts`) passes unchanged: `if (!landOn(id, text, null)) return;` stays as it is (the kept stage is chosen inside `landOn`).
- F2a2a's shipped test passes with the one re-pin above. F2a2a's plants (16/16), F2a2b's (27/27) and F2a1's (12/12) are all still caught on the trial.
- The F1 kit's `plants-f1.py` stops at `tools/maker/project.ts`, which F2a2b deleted; that is so on the base too and is not this step's (no F1 kit file is edited).

## Caps (counted: `git add -N . && git diff --numstat <your base> -- . ':!handback/**' ':!package-lock.json'`)

| File | + | − | trial / cap |
|---|---|---|---|
| `handoff/steps/tests/s3-test/touch-smoke.mjs` | 1 | 1 | 2 / 2 |
| `handoff/steps/tests/s4c-stages-maps/smoke.mjs` | 5 | 0 | 5 / 5 |
| `handoff/steps/tests/s6a-win-rules/smoke.mjs` | 1 | 1 | 2 / 2 |
| `src/editor/project/home.ts` | 5 | 3 | 8 / 9 |
| `tests/editor/add-ability.test.ts` | 1 | 1 | 2 / 2 |
| `tests/tools/f2a2-menu-kit.test.ts` | 2 | 2 | 4 / 4 |
| `tests/tools/f2b-my-games.test.ts` | 60 | 0 | 60 / 60 |
| `tools/maker/add-ability.ts` | 2 | 1 | 3 / 3 |
| `tools/maker/app.css` | 5 | 1 | 6 / 7 |
| `tools/maker/hero.ts` | 15 | 0 | 15 / 17 |
| `tools/maker/home.ts` | 42 | 4 | 46 / 50 |
| **total** | 139 | 14 | **153 / 161** (F2b's limit is the caps' sum, 161; 400 is the hard gate) |

Over any cap or the limit = stop and report. Don't wrap, split or join lines to dodge or fit a cap.

## Kit and plants
- `handoff/steps/tests/step-f2b-my-games/SHA256SUMS`: run `sha256sum -c SHA256SUMS` inside the folder first.
- `tests/tools/f2b-my-games.test.ts` (sha256 `baa4710230fb515a147dbc310b1f70456c20e57ff1310c97fab27482ad72ddcf`, 60 lines; 4 tests): (1) `heroOf` picks the kept stage, else the first; no hero for a blocked game or one with no stages; `agoOf` phrases; `subline` unchanged. (2) `heroCard`'s exact markup and `""` for none; the `.hero` CSS lines; no `.btn.primary`. (3) `home.ts` wiring: the hero and "All games" over the list, New project after it, the `lastOf` path, `landOn`'s pick, `refresh` reading the files and building the hero from the first openable row, `keepStage` queued on `gate` with `fail`, the two switch sites, F2a2b's `landOn(id, text, null)` call kept, 3 eyebrows in the maker, each game row ending with the chevron, and the reused list-row CSS. (4) the `+ Add ability` plus row.
- `plants-f2b.py` (sha256 `c72cb330de4b79e3ddae330334bfe0b9530a79705361e6bf2e7d93fdc74a9f31`, 45 lines): all 25 plants, each restored after its run. From the repo root on the finished tree, `python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py` must print `25/25 caught`. Write the plants' anchor strings verbatim (each anchor appears exactly once in its file).

## Acceptance
- `npm ci && npm run green` exits 0 with **1216 pass, 0 fail** (floor 1212 + 4); the shipped test copied verbatim.
- `tsc -p tools/tsconfig.json`: only the 3 base errors, `tools/effect-designer/page.ts` L101 (TS18047) and `tools/maker/home.ts` **L192** twice (TS7053; L156 before this step, moved by the added lines).
- Plants: 25/25 caught; tree clean afterwards.
- Smokes: all 25, solo, each at 390 and 360, with the ok counts EA recorded: s0 14, s3 18, s4a 16, s4b 16, s4c **18**, s5a 16, s5b 16, s5c 16, s6a 18, s6b 16, s6c 18, s6d 14, s7 20, s8 16, s8c 8, s9 12, s9b 14, s9c 6, s10b 8, s10c 8, s10d 8, s11a 6, s11a2 6, s11b 6, s11c1 6, all PASS.
- Look: at 390 My games **matches f07 except the listed F2b carries** (the hero: eyebrow, name, line, white Continue; "ALL GAMES"; the cards, each ending with a chevron; New project under them). Attach 390 and 360 shots of My games with one game and with two, and of the unit page's + Add ability row, in the hand-back.
- `git diff --name-only <base>` lists only the 11 files in Caps (plus `handback/**`).
- Rule 8 scan of the diff: clean (one statement per line in new code; no chained control headers; braced bodies; only an innermost `for (…) oneStatement;` or a braceless `if (…) continue;` / `if (…) return x;` on one line; the edits inside existing dense lines are only the quoted ones).
- Size: within the caps above.

## Must NOT
No edits outside the Caps list; nothing in src/** other than `src/editor/project/home.ts` as quoted (nothing in src/core or src/sim), tools/play-stage, tools/export, tools/apk, tools/art-bake, `tools/maker/game-menu.ts`, `tools/maker/icons.ts`, `tools/maker/tokens.css`, `tools/maker/stage.ts`, data/, fixtures/, the root package.json or package-lock.json, docs/maker/**, any other test or smoke, the F1, ART1a, ART1b1, ART1b2, F2a1, F2a2a or F2a2b kit folders, painter-proto or ui-shell; no project file, format or `rev` change for the last stage (it never goes under `tileengine/projects/`); no map.tile change; no new dependency; no new icon; no auto-open at launch; no "New game" relabel; no other eyebrow or header change.

## F2b carries (Look / Done-when: matches f07 at 390 except these)
1. **Top-bar back chevron.** f07 shows a back chevron on My games. It comes with plan L14 (the app opening on your last game's stage editor, so My games is reached from ☰ and needs a way back). This step keeps F2a2b Ruling 6: launch stays on My games, so there is no back control in the top bar. Opening the stage editor at launch would also change the 4 smokes that reload (s4a, s4c, s5a, s6b) and needs a rule for a first launch with no games.
2. **"New game" wording.** f07 says "+ New game"; the button stays "New project". Relabelling would re-pin F1's New project pin and 17 smokes that press "New project". Next carries step.
3. **Row meta "2 stages · 6 units".** Deferred. The list row type (`Row`) already has `stages` (shown today as "Edited … · N stages") but **not** a unit count. Counting units would mean adding a field to `Row` and walking `ProjectFiles` in `rowFrom` (refresh already loads those files, so it would not be a new project load), but the list row data does not already have that count, so it is a carry, not this step.

## Open points
1. **Last-stage files** of deleted games stay in `tileengine/last/` (Restore reuses them); nothing cleans them. A later trash-empty step can.
2. **Toast on My games (seen, not changed).** A stage toast ("Changed · Undo") can still show after ☰ → My games, as on main (F2a2b's `leaveGame` does not clear it). Not this step's; flagged for the F6 tap-path pass.
3. **plants-f1.py crashes on missing tools/maker/project.ts since F2a2b (pre-existing, not F2b).** The F1 kit file is not edited.

## Not in this step (carries)
- `tools/maker/game-menu.ts` L30's Effects meta (UX open point 9); `state.problems` has no reader; "–" instead of 0 on an unparsed project; the `sectionSheet` type nit: maker UI carries outside F2b's plan row; still open.
- F4: the `.chips` row, the tool-bar icons, the unit page's 72×72 thumb. The four smokes' trailing spaces (s4b L27, s5b L27, s5c L28, s6a L28): still open (s6a is edited here only at L58).
- 11c2 after F6. B1 Import goes on My games at step 36 (plan L109).

## EA trial record
Trial `f2b-trial.patch` on `8355095f`: commit `583724e217027ef33f56a1b3ccb7a2b93a06784a` (tree `2d4261c34ec5e9b86b2b256ae346986f1bd529b3`), G-TileEngine identity. Checked on a fresh GitHub clone: `git apply --check` passes on `8355095f` and `git am` gives that tree. The product files match the earlier trial on `0a69e1ec` plus the row-chevron edit; the tree differs from that earlier trial only by the two docs files on `8355095f` and the chevron lines. Green **1216 pass, 0 fail**, all checks OK; tools tsc 3 base errors (page.ts L101; home.ts L192 ×2); plants 25/25; F2a2a 16/16, F2a2b 27/27, F2a1 12/12 still caught; all 25 smokes PASS at 390 and 360 with the counts in Acceptance (re-run on this trial, since the row chevron is a UI change); Rule 8 scan clean; counted **153**.

## Hand-back sections
Green (code head sha and tree, counts), Plants (`plants-f2b.py` output), Smoke (all 25 solo at 390 and 360 with their ok counts), Look (the shots), Rule 8 scan, Size (numstat against the caps), Helpers & self-review (EVERY helper agent, script and one-off command file you used, one line each; "None" if none).
