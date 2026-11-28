# step-f2b: My games hero card, Continue, and reopen the last stage

The rebuild record for F2b (step-f2b-my-games). The maker overhaul plan's F2b (`docs/maker/ux/maker-overhaul-plan.md` L73, order L87, as on the go-line base `9b9c8ce4`, sha256 `45ec3bbec5c97553b4e271acfd426c741e4f5e210e277eee1cc11b71df2430ef`). One step, not split: 153 counted.

This step gives My games the hero card for the game you edited last (style-spec L80, shot f07: the "Last edited" eyebrow, the game's name, one line "<stage> · edited <how long ago>", and Continue, which opens that game on the stage you last edited), the "All games" eyebrow over the list, New project under the list, a trailing F2a2a chevron on each game row, and the F1 carry that turns + Add ability into a plus ghost row. Every live game now reopens on its last-edited stage, kept device-local in `tileengine/last/<projectId>.txt`. Launch still stays on My games. No saved data, format, play or export change.

Guide: `docs/maker/steps/step-f2b-my-games.md` r1 (sha256 `7e96fa38cf995ed217e8f59182bf378483d80509b6819db94adc0e21f2fa4517`, 325 lines, blob `c3f579f47732961c5d1017a99c184ade3b8cd73d`), already on the go-line base.

Kit: `handoff/steps/tests/step-f2b-my-games/` (`SHA256SUMS` sha256 `6a2aa82d38f92becc962ac70c9979ce5acd819b147829f4b3876dfbe13f6edfc`, 2 lines, blob `45b34ea7a5523d68f3f7be41ebc41dca84850130`; the shipped test and `plants-f2b.py`). The kit was not edited and stays frozen.

## (a) Start base, merge commit, PR and test count

Times below are Europe/London (UTC+0).

| | |
|---|---|
| Starts on | `9b9c8ce47c5f755ddae74e0252e7f88626ab7375` (28 Nov 17:21:15, tree `b2ddd0972824c645794eb106900b4853b2385056`). The F2b go-line and kit-push base: the guide, the 3-file kit and QA's kit reviews, docs and handoff only on `beb75644` (the AI helper rule, docs-only on the ART1b2 record `8355095f`). Product (`tests/`, `tools/`, `src/`) matches `8355095f` |
| Trial | EA trialled the step on `8355095f`. Trial commit `583724e217027ef33f56a1b3ccb7a2b93a06784a`, tree `2d4261c34ec5e9b86b2b256ae346986f1bd529b3` (patch `f2b-trial.patch`, sha256 `45df6dfd0c9a823ec20d8b871bbce8987afc7727d4a520f241259a1fdd469e81`). Counted 153/161, green 1216/0, plants 25/25, all 25 smokes at 390 and 360. Product trees at `9b9c8ce4` are identical to `8355095f`, so the same 11 product files apply on the go-line base |
| Paste | `ca6dbc9cda437d4abc7be882bf4b3de14e567a13b54e7dbc6a025d81e48d83b7`, 11 lines. Base in the paste is `8355095f`. The send-ready copy (sha256 `27ffc39b0c0f9ccd76f835965751337f51b363dccd6bd833c19cf86458c30bb8`, 12 lines) differs only by one CoS note after the Base line, that main had since moved, by docs only, to `9b9c8ce4`, and to branch from that sha |
| Guide | `docs/maker/steps/step-f2b-my-games.md` r1, sha256 `7e96fa38…`, 325 lines, already on the base. Against the pre-review guide `bcf13919`, the only change is L10: the plan L88 cite now reads "F2a's split note; F2b itself is not split: 153 counted, this guide" |
| Kit | `handoff/steps/tests/step-f2b-my-games/`, `SHA256SUMS` sha256 `6a2aa82d…`, already on the base. `plants-f2b.py` sha256 `c72cb330de4b79e3ddae330334bfe0b9530a79705361e6bf2e7d93fdc74a9f31`, 45 lines, blob `28f66185c9699ceb608cc50e4803452143eee7d9`, 25 plants |
| Kit reviews | `docs/qa/step-f2b-kit-review.md`, sha256 `f97b825e950c310790a9f2d972b692c770c042eb5345b40d6608d72641e98056`, 26 lines, blob `19f61069c167223593f22dc28f9c97ec30776034` (OK TO SEND once the L10 cite is fixed). Addendum `docs/qa/step-f2b-kit-review-r2.md`, sha256 `c87d96216554586eae8fe417672766b756f8ef7cfa6cdd0a87cf3fb469c5940f`, 9 lines, blob `851d59ec27cd1a8b3886dd78424a553afe1e07cc`, OK TO SEND after that L10-only fix. Both already on `9b9c8ce4` |
| Branch r1 | `step/step-f2b-my-games-r1-chatA` from `9b9c8ce4`. Code head `98648eb4ef698a27263ee056391dded66b14d96f` (17:39:49, tree `3d476bbbbc6857ed1ec4220c5ff3ea9ffb75761e`), tip `402ebd204ae54055a1cb6231c95ff7916f80f2f7` (17:41:01, tree `5109c9a1fafd9f6b0621f5b63e1ac59ee872c8e4`, hand-back only). Counted **153** lines (same as the trial, under the 161 limit). One builder round, no rework. PR **#122**. All 11 product files are byte-identical to the trial tree `2d4261c3`; there is no layout rewrite. Review: `docs/qa/step-f2b-review.md`, sha256 `460da09cbb4c60b56afcd89e69fd3b0474d31cf19a49bb30a204d969dfca0737`, 24 lines, blob `0d2229a342cca304253907d858e0d741e4eaa568`, OK TO MERGE onto `f8fed4d5` with `--expect-tree 0a24e694` |
| Merge first parent | `f8fed4d558a1bde10f986af1c2de02715dd9c31d` (17:42:25, tree `64fd5ead55a16570a1add3f8e3f47a417eb31d18`). The r15i roadmap status pass, ART1c–e order ruling and root README, docs only on `9b9c8ce4`. Product (`tests/`, `tools/`, `src/`) is identical to the go-line base |
| Merge | PR #122, merge commit `4e93f231eda2067c192ab3b4301aa523c6cc1947`, 28 Nov 17:58:49. Tree `0a24e6943466bbf768991b663709d480d3b8d452` (the tree CoS and QA expected). First parent `f8fed4d5`, second parent `402ebd20`. Author and committer `G-TileEngine <G-TileEngine@users.noreply.github.com>`. Subject: `Merge PR #122: Step F2b r1: My games hero card and reopen last stage`. `merge-pr.sh --expect-tree 0a24e694`: npm test on the merge **1216 pass / 0 fail** |
| After the merge | `b50b85c4a2b8c4fdd6ff5d1b39863d70af088b13` (17:59:43, tree `5ea5d8a46cbbce16b5922c548b8e8e3ce361d0b0`) adds only `docs/qa/step-f2b-review.md`. Product trees of `tests/`, `tools/` and `src/` are identical to `4e93f231` |
| Postmerge | PASS (QA, 28 Nov). `qa-postmerge.sh 4e93f231 402ebd20 --qa-tree 0a24e694 --floor 1216`: tree matches the QA merge-tree, parent 2 = tip `402ebd20`, noreply author and committer, src/tests/tools diff merge-base..tip == parent1..merge, pins 5/5 unchanged, green 1216 pass / 0 fail (floor 1216), smoke 0 failed. One warning: main moved by the docs-only `f8fed4d5` |
| Tests | 1212 + N=4 (the shipped test `tests/tools/f2b-my-games.test.ts`, 4 tests, sha256 `baa4710230fb515a147dbc310b1f70456c20e57ff1310c97fab27482ad72ddcf`, 60 lines, verbatim from the kit) = **1216 pass / 0 fail**. The floor after this merge is **1216**. `npx tsc --noEmit -p tools/tsconfig.json`: only the 3 base errors (`tools/effect-designer/page.ts` L101 TS18047; `tools/maker/home.ts` L192 twice, TS7053; L156 before this step). `plants-f2b.py`: 25/25. All 25 smokes solo at 390 and 360, including s4c 18 |

## (b) Files

From `git diff --name-status 9b9c8ce4..4e93f231 -- <the 11 Caps paths>`, which is the same product set as against the merge's first parent `f8fed4d5`. Line counts are `git diff --numstat` against first parent `f8fed4d5` (and against those 11 paths on the go-line base `9b9c8ce4`; both give 139 / 14). Caps are the guide's Caps table (L269–L281). The trial was 153 (+139/−14); the landed tree is the same count. The limit is 161. (A root `README.md` change also sits between `9b9c8ce4` and the merge, but it arrived on first parent `f8fed4d5` with the r15i docs pass and is not this step's.)

| File | Status | ins / del | cap | Counted? |
|---|---|---|---|---|
| `handoff/steps/tests/s3-test/touch-smoke.mjs` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `handoff/steps/tests/s4c-stages-maps/smoke.mjs` | M | 5 / 0 | 5 | yes. **5**, on cap |
| `handoff/steps/tests/s6a-win-rules/smoke.mjs` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `src/editor/project/home.ts` | M | 5 / 3 | 9 | yes. **8**, under cap |
| `tests/editor/add-ability.test.ts` | M | 1 / 1 | 2 | yes. **2**, on cap |
| `tests/tools/f2a2-menu-kit.test.ts` | M | 2 / 2 | 4 | yes. **4**, on cap |
| `tests/tools/f2b-my-games.test.ts` | A | 60 / 0 | 60 | yes. **60**, on cap (sha256 `baa4710230fb515a147dbc310b1f70456c20e57ff1310c97fab27482ad72ddcf`, verbatim) |
| `tools/maker/add-ability.ts` | M | 2 / 1 | 3 | yes. **3**, on cap |
| `tools/maker/app.css` | M | 5 / 1 | 7 | yes. **6**, under cap |
| `tools/maker/hero.ts` | A | 15 / 0 | 17 | yes. **15**, under cap |
| `tools/maker/home.ts` | M | 42 / 4 | 50 | yes. **46**, under cap |
| **Total** | 11 files | 139 / 14 | 161 | **153** |

## (c) Key code and git commands

Product at `4e93f231` versus first parent `f8fed4d5` (same versus `9b9c8ce4` for these 11 paths):

```
git diff --stat f8fed4d5 4e93f231 -- . ':!handback/**' ':!docs/**' ':!README.md'
git diff f8fed4d5 4e93f231 -- <path>
```

All 11 product files are byte-identical to EA's trial tree `2d4261c3`. There is no layout rewrite.

- `tools/maker/hero.ts` (new, 15 lines, under cap 17). Copied exactly from the guide. `heroOf` picks the kept stage, else the first; no hero for a blocked game or one with no stages. `heroCard` is the "Last edited" eyebrow, the name, the detail line, and a white Continue (`btn primary`) that opens that game. Empty input returns `""`.
- `tools/maker/home.ts` (362 lines, **46 / 50**). Adds `kept`, `hero` and `lastOf` (`tileengine/last/<id>.txt`, never under `tileengine/projects/`). `rowHtml` gains the trailing `${icon("chevron")}` on an existing dense line. `paint` draws the hero and the "All games" eyebrow above the list and moves New project under the list; the button label stays "New project". `landOn` prefers the kept stage, else the first. `refresh` is reformatted to Rule 8 (loading logic unchanged) and then rebuilds `kept` from those last-stage files and the hero from the first openable row. `keepStage` queues `live.write` on `gate` with `fail` (Law 12) at the two stage-switch sites. F2a2b's `landOn(id, text, null)` call is kept.
- `src/editor/project/home.ts` (42 lines, **8 / 9**). `agoOf` moves here from the private helper; `subline` still reads `Edited ${agoOf(...)} · N stage(s)`. An unparseable `updatedAt` shows "unknown".
- `tools/maker/add-ability.ts` (53 lines, **3 / 3**, on cap) and `tests/editor/add-ability.test.ts` (120 lines, **2 / 2**, on cap): + Add ability becomes a plus ghost row like + Add unit; the 5c test looks for `data-act="g:open"` instead of the string "+ Add ability".
- `tools/maker/app.css` (92 lines, **6 / 7**): the `.hero` CSS quoted in the guide (hero fill, ink, Continue as a white fill).
- `tests/tools/f2a2-menu-kit.test.ts` (65 lines, **4 / 4**, on cap): the one re-pin the guide quotes, so the F2a2a shipped test still passes with three eyebrows in the maker.
- `tests/tools/f2b-my-games.test.ts` (new, 60 lines, **60 / 60**, on cap): kit file, verbatim, sha256 `baa47102…`.
- `handoff/steps/tests/s3-test/touch-smoke.mjs` (**2 / 2**, on cap), `s4c-stages-maps/smoke.mjs` (**5 / 5**, on cap) and `s6a-win-rules/smoke.mjs` (**2 / 2**, on cap): the guide's quoted smoke edits (s3/s6a tap `toname` while Pick a start is open; s4c as quoted).

Look at 390 matches f07 except the listed F2b carries (guide L306–L309): no top-bar back chevron (launch stays on My games; the chevron comes with plan L14); the button stays "New project", not f07's "New game"; row meta stays "Edited … · N stages", because `Row` has no unit count. Those three are deferred, not missed.

Hand-back at the merge: `handback/step-f2b-my-games/r1/HANDBACK.md` (116 lines, sha256 `ad365c5aff9061871753e56727d0c03b052b670f09cbaec8d992e23894d04f4c`, blob `4e0e6c27e7b318c051b9a73d69991b3fe1befd2d`).

## (d) What went wrong, in order, and the fix

1. **Kit r1, L10 plan-L88 cite (fixed before the kit was pushed).** The first guide (`bcf13919`) cited plan L88 as "EA's split note; F2b is one step: 153 counted". L88 on `9b9c8ce4` (and already on `8355095f`) is the F2a split note; it does not say F2b is one step and does not give 153. EA rewrote L10 only: "F2a's split note; F2b itself is not split: 153 counted, this guide" (guide `7e96fa38`). QA's r2 addendum (`c87d9621`) cleared the kit as OK TO SEND. The builder then ran on that guide. No second kit review was needed after that one wording fix.
2. **Builder r1 landed the trial text.** All 11 product files are byte-identical to trial tree `2d4261c3`. One builder round, no rework.

## (e) Do it right first time

- A plan-line cite must match what that line says at the named commit. L88 is F2a's split note; F2b's "one step, 153 counted" belongs in the F2b guide's own sentence, not as a claim attributed to L88.
- When the trial base and the go-line base differ only by docs or handoff, say so, and check that `tests/`, `tools/` and `src/` are unchanged, so the trial tree's product files can be compared byte for byte with the landed code head.
- Look carries that the guide lists as deferred (here L306–L309) should be reported as what actually shipped (no back chevron; "New project"; "Edited … · N stages"), not as a miss against f07.

## (f) Rebuild check

From a worktree at `4e93f231` (or at `b50b85c4`, whose `tests/`, `tools/` and `src/` trees match the merge):

```
npm ci && npm run green          # 1216 pass / 0 fail
npx tsc --noEmit -p tools/tsconfig.json
# only the 3 base errors: page.ts L101; home.ts L192 ×2
python3 handoff/steps/tests/step-f2b-my-games/plants-f2b.py   # 25/25
cd handoff/steps/tests/step-f2b-my-games && sha256sum -c SHA256SUMS
git diff --numstat f8fed4d5 4e93f231 -- . ':!handback/**' ':!docs/**' ':!README.md'
# 139 / 14 = 153, 11 files, each within its cap
```

On a rebuild, each shipped file's git blob id must match the Blob check table (or `git hash-object <path>`). The shipped test must also match its sha256 `baa4710230fb515a147dbc310b1f70456c20e57ff1310c97fab27482ad72ddcf`.

## QA non-blockers carried forward

Carried over from `docs/qa/step-f2b-kit-review.md` and `docs/qa/step-f2b-review.md`, still present at this merge:

- The row chevron is `--muted`; in f07 it is ink.
- Continue on the hero sits behind the scrim but isn't inert, so keyboard and screen-reader users can still reach it.
- `refresh()` reads the top game's tree twice.
- Files in `tileengine/last/` pile up (open point 1).
- `plants-f1.py` crashes on missing `tools/maker/project.ts` since F2a2b (pre-existing, not F2b).
- Earlier maker carries still open: `tools/maker/game-menu.ts` L30 Effects meta (UX open point 9); `state.problems` has no reader; show "–" rather than 0 on an unparsed project; the `sectionSheet` type nit; the four smoke trailing spaces (s4b L27, s5b L27, s5c L28, s6a L28; s6a is edited here only at L58).

**Closed here:** the My games hero card with Continue; reopen on the last-edited stage, kept device-local; the "All games" eyebrow; New project under the list; the trailing row chevron; + Add ability as a plus ghost row; `refresh()` reformatted to Rule 8. The three F2b look carries in guide L306–L309 stay deferred.

**To ART1c:** stamps, trees, bushes, fence (`step-art1c`, on this step's merge; product at `4e93f231`; current main `b50b85c4` is that merge plus the r1 QA doc only). On the go-line base, plan L87 still ran F2b then ART2, with ART1c–e placement open (L89). First parent `f8fed4d5` already has the 28 Nov 17:32 ruling (plan L87 and L89 at that commit): ART1c, ART1d and ART1e run right after F2b and before ART2.

## Blob check

Each file must have exactly this git blob id at `4e93f231`. On a rebuild run `git ls-tree -r HEAD -- <path>` and compare, or `git hash-object <path>`.

| File | git blob id | lines |
|---|---|---|
| `handoff/steps/tests/s3-test/touch-smoke.mjs` | `89ae5e299579a906b4b34283b93f7b0656c61b69` | 129 |
| `handoff/steps/tests/s4c-stages-maps/smoke.mjs` | `d66d67fdab43a02a0885413735cb31c28a4880f9` | 80 |
| `handoff/steps/tests/s6a-win-rules/smoke.mjs` | `5eab03db01b19351a8ce120cbf80e2aa1b499ef1` | 76 |
| `src/editor/project/home.ts` | `2125d9c6c94a25b9e32bce5b13a82af251289e94` | 42 |
| `tests/editor/add-ability.test.ts` | `9efcdf7a31e12b48e06e7dac9bfbee353b169ff7` | 120 |
| `tests/tools/f2a2-menu-kit.test.ts` | `5240784ecf09bd0aa6358376992eb4a3bcb8b47c` | 65 |
| `tests/tools/f2b-my-games.test.ts` | `da0dc5e7673f871c1d18810b3195403f3b8165e4` | 60 |
| `tools/maker/add-ability.ts` | `c134e4ec408f87e2aa346f31125d40dfb051b4a6` | 53 |
| `tools/maker/app.css` | `8c9019814b726dda5167ef938e49b2fc4ae8730e` | 92 |
| `tools/maker/hero.ts` | `b97d0d9dfd5c626911d9524dfcd56673df798e1b` | 15 |
| `tools/maker/home.ts` | `380cca3f6efab3c6f5bfb39f9cc792446bc4c65d` | 362 |

## Appendix: full code as merged (step F2b, PR #122)

New files are `git show 4e93f231eda2067c192ab3b4301aa523c6cc1947:<path>` in full. Edited files are `git diff f8fed4d558a1bde10f986af1c2de02715dd9c31d 4e93f231eda2067c192ab3b4301aa523c6cc1947 -- <path>`, which is the same product diff as against the go-line base `9b9c8ce4`.

### `handoff/steps/tests/s3-test/touch-smoke.mjs` (edited)

```diff
diff --git a/handoff/steps/tests/s3-test/touch-smoke.mjs b/handoff/steps/tests/s3-test/touch-smoke.mjs
index 6795e19..89ae5e2 100644
--- a/handoff/steps/tests/s3-test/touch-smoke.mjs
+++ b/handoff/steps/tests/s3-test/touch-smoke.mjs
@@ -117,7 +117,7 @@ try {
       await press(page, "Game menu"); await press(page, "My games"); await press(page, "New project");
       const empty = page.getByRole("button", { name: "Empty", exact: true }); await empty.waitFor({ timeout: 15000 }); const box = await empty.boundingBox(); if (box === null) throw new Error("empty");
       await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(80);
-      await press(page, "Continue"); await press(page, "Create"); await press(page, "Test");
+      await page.locator('[data-act="toname"]').tap(); await press(page, "Create"); await press(page, "Test");
       const got = await page.evaluate(() => ({ app: getComputedStyle(document.querySelector("#app")).display, board: document.querySelector("#board") !== null, text: document.querySelector(".banner")?.textContent ?? "", test: document.querySelector('[data-act="s:test"]') !== null }));
       if (got.app === "none" || got.board || !got.text.includes("Place a unit on this stage to test it") || !got.test) throw new Error(JSON.stringify(got));
     });
```

As merged:

```js
// Step 3 ?project= touch smoke. PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/s3-test/touch-smoke.mjs . 8798
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { mkdtempSync, readFileSync, rmSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "/workspace/node_modules/playwright-core/";
const req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8798"] = process.argv;
if (!WT) { console.error("usage: node touch-smoke.mjs <worktree> [port]"); process.exit(2); }
const root = resolve(WT);
const { fitView } = await import(pathToFileURL(join(root, "src/runtime/render/fit.ts")).href);
const { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "s3-smoke-")); build(www, "0".repeat(40), root, true);
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const shot = async (page) => page.evaluate(() => { const c = document.querySelector("#board"), rect = c.getBoundingClientRect(), cam = window.__cam; return { w: c.width, h: c.height, left: rect.left, top: rect.top, rw: rect.width, rh: rect.height, x: cam.x, y: cam.y, s: cam.s }; });
const screenOf = (g, c, r) => { const k = g.w / g.rw, ky = g.h / g.rh, f = fitView(g.w, g.h, g.s, 16, 16); return { x: g.left + (f.padX + ((c + 0.5) * 16 - g.x) * f.s) / k, y: g.top + (f.padY + ((r + 0.5) * 16 - g.y) * f.s) / ky, f }; };
const tileOf = (cam, ox, oy) => { const f = fitView(cam.w, cam.h, cam.s, 16, 16); return { c: Math.floor(((ox * (cam.w / cam.rw) - f.padX) / f.s + cam.x) / 16), r: Math.floor(((oy * (cam.h / cam.rh) - f.padY) / f.s + cam.y) / 16) }; };
const tapCell = async (page, c, r) => { const g = await shot(page), at = screenOf(g, c, r); await page.evaluate(() => { window.__up = null; }); await page.touchscreen.tap(at.x, at.y); await page.waitForTimeout(60); const up = await page.evaluate(() => window.__up), tile = up === null ? null : tileOf(up.cam, up.x, up.y); if (up === null || up.trust !== true || tile === null || tile.c !== c || tile.r !== r) throw new Error(`tap ${c},${r} -> ${JSON.stringify({ at, up, tile })}`); };
const until = async (page, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await page.evaluate(() => window.__wait())) return; await page.waitForTimeout(40); } throw new Error("timeout"); };
const fingers = async (page, pts) => { const cdp = await page.context().newCDPSession(page); const send = (type, at) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: at.map((p, i) => ({ x: p[0], y: p[1], id: i + 1 })) }); await send("touchStart", pts); for (let i = 1; i <= 6; i += 1) await send("touchMove", pts.map((p) => [p[0] + p[2] * i, p[1] + p[3] * i])); await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await cdp.detach(); };
const press = async (page, name) => { const btn = page.getByRole("button", { name }); await btn.first().waitFor({ timeout: 15000 }); await btn.first().scrollIntoViewIfNeeded(); const box = await btn.first().boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); await page.waitForTimeout(80); };
try {
  const run = async (width) => {
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    const page = await ctx.newPage(); const errs = [], ext = [];
    page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    page.on("request", (r) => { const u = r.url(); if (!(u.startsWith(origin) || u.startsWith("data:") || u.startsWith("blob:"))) ext.push(u); });
    await page.goto(`${origin}/maker/`, { waitUntil: "load" });
    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create");
    const testAt = await page.locator('[data-act="s:test"]').boundingBox(); if (testAt === null) throw new Error("no test");
    await press(page, "Test");
    await page.waitForFunction(() => location.search.includes("project=") && window.__play !== undefined && window.__hud !== undefined && window.__driver.stats.draws > 0, null, { timeout: 15000 });
    const opened = await page.evaluate(() => { const p = window.__docs.manifest.project, q = new URLSearchParams(location.search); return { id: p.id, name: p.name, query: q.get("project"), canopy: window.__docs.looks.canopy.length, braziers: window.__docs.looks.braziers.length }; });
    if (opened.name !== "My game" || opened.id !== opened.query || opened.id === "project_01JDAP00000000000000000001" || opened.canopy !== 0 || opened.braziers !== 0) throw new Error(JSON.stringify(opened));
    await page.evaluate(() => { const c = document.querySelector("#board"); window.__up = null; c.addEventListener("pointerup", (e) => { const cam = window.__cam, b = c.getBoundingClientRect(); window.__up = { trust: e.isTrusted, x: e.offsetX, y: e.offsetY, cam: { w: c.width, h: c.height, rw: b.width, rh: b.height, x: cam.x, y: cam.y, s: cam.s } }; }, true); window.__hud.hideBanner(); window.__play.followId = null; const s = Math.max(1, Math.floor(Math.min(c.width / 96, c.height / 144))); Object.assign(window.__cam, { x: 0, y: 0, follow: null, s }); });
    await page.waitForTimeout(80);
    const knight = await page.evaluate(() => window.__play.scene().units.find((u) => u.sprite === "starter:hero-sword").id);
    const turns0 = await page.evaluate(() => window.__play.view().turns);
    const step = async (name, ms, fn) => { try { await Promise.race([fn(), new Promise((_, no) => setTimeout(() => no(new Error("timeout")), ms))]); check(`${name} @${width}`, true, "ok"); } catch (e) { check(`${name} @${width}`, false, String(e && e.message ? e.message : e)); } };
    await step("1 select", 5000, async () => { const at = await page.evaluate((id) => window.__play.world.units.get(id).at, knight); await tapCell(page, at.c, at.r); const sel = await page.evaluate(() => window.__play.selected); if (sel !== knight) throw new Error(`selected ${sel}`); });
    await step("2 walk", 5000, async () => {
      const cell = await page.evaluate(() => { const c = window.__play.reach[0]; return c ? { c: c.c, r: c.r } : null; }); if (cell === null) throw new Error("no reach");
      const from = await page.evaluate((id) => { const u = window.__play.world.units.get(id); return { c: u.at.c, r: u.at.r }; }, knight);
      await page.evaluate((p) => { window.__wait = () => { const u = window.__play.world.units.get(p.id); return window.__play.walk === null && u.at.c === p.c && u.at.r === p.r && window.__play.world.phases.battle === "actMenu"; }; }, { id: knight, c: cell.c, r: cell.r });
      await tapCell(page, cell.c, cell.r); await until(page, 4800);
      const moved = await page.evaluate((p) => { const u = window.__play.world.units.get(p.id); return u.at.c !== p.c || u.at.r !== p.r; }, { id: knight, c: from.c, r: from.r }); if (!moved) throw new Error("still at start");
    });
    await step("3 attack", 5000, async () => {
      const placed = await page.evaluate((id) => { const play = window.__play, me = play.world.units.get(id), occ = (c, r) => play.world.units.all().some((u) => u.alive && u.at.c === c && u.at.r === r); const spots = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([dc, dr]) => ({ c: me.at.c + dc, r: me.at.r + dr })).filter((p) => play.world.grid.inBounds(p) && play.world.grid.isOpen(p) && !occ(p.c, p.r)); const wolf = play.scene().units.find((u) => u.sprite === "starter:enemy-wolf" && u.alive); if (spots[0] === undefined || wolf === undefined || !play.world.units.moveTo(wolf.id, spots[0], "move").ok) return null; return { id: wolf.id, c: spots[0].c, r: spots[0].r, before: play.world.log.entries().filter((e) => e.action.kind === "ability").length }; }, knight);
      if (placed === null) throw new Error("no neighbour");
      await page.locator("#attack").waitFor({ state: "visible", timeout: 3000 }); const btn = await page.locator("#attack").boundingBox(); if (btn === null) throw new Error("no attack");
      await page.touchscreen.tap(btn.x + btn.width / 2, btn.y + btn.height / 2); await page.waitForTimeout(40); await tapCell(page, placed.c, placed.r);
      const got = await page.evaluate((p) => { const play = window.__play, hp = play.world.rules.state().units.find((u) => u.id === p.id)?.hp ?? 99; return { hp, phase: play.world.phases.battle, done: play.done.has(p.knight), logs: play.world.log.entries().filter((e) => e.action.kind === "ability").length, before: p.before }; }, { ...placed, knight });
      if (!(got.hp < 4 && got.phase === "idle" && got.done && got.logs === got.before + 1)) throw new Error(JSON.stringify(got));
    });
    await step("4 pan then select", 5000, async () => {
      await page.evaluate(() => { const c = document.querySelector("#board"); window.__play.followId = null; const s = Math.max(window.__cam.s, Math.floor(Math.min(c.width / 96, c.height / 144))); Object.assign(window.__cam, { x: 0, y: 0, follow: null, s }); });
      const g0 = await shot(page), s0 = g0.s; await fingers(page, [[g0.left + 28, g0.top + g0.rh - 28, -8, 0], [g0.left + 52, g0.top + g0.rh - 28, 8, 0]]);
      const g1 = await shot(page); if (!(g1.s > s0)) throw new Error(`zoom ${s0}->${g1.s}`);
      const pan = await shot(page); await fingers(page, [[pan.left + pan.rw / 2, pan.top + pan.rh / 2, -20, 0]]);
      const g2 = await shot(page), grew = g2.x - g1.x, want = (120 * (g2.w / g2.rw)) / g2.s; if (!(g2.x > 0 && Math.abs(grew - want) <= 0.5)) throw new Error(`pan x ${g1.x}->${g2.x} grew ${grew} want ${want}`);
      const spot = await page.evaluate(() => {
        const play = window.__play, cam = window.__cam, c = document.querySelector("#board"), s = Math.max(1, Math.trunc(cam.s)), artW = Math.floor(c.width / s), artH = Math.floor(c.height / s);
        const open = (col, row) => play.world.grid.inBounds({ c: col, r: row }) && play.world.grid.isOpen({ c: col, r: row }) && !play.world.units.all().some((u) => u.alive && u.at.c === col && u.at.r === row);
        const on = (col, row) => (col + 0.5) * 16 > cam.x + 16 && (col + 0.5) * 16 < cam.x + artW - 16 && (row + 0.5) * 16 > cam.y + 16 && (row + 0.5) * 16 < cam.y + artH - 16;
        let ar = null, vi = null;
        for (let r = 0; r < play.world.grid.rows && ar === null; r += 1) for (let col = 0; col < play.world.grid.cols; col += 1) { if (!on(col, r) || !open(col, r)) continue; const nb = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([dc, dr]) => ({ c: col + dc, r: r + dr })).find((p) => on(p.c, p.r) && open(p.c, p.r)); if (nb !== undefined) { ar = { c: col, r }; vi = nb; break; } }
        if (ar === null || vi === null) return null;
        const archer = play.scene().units.find((u) => u.sprite === "starter:hero-staff" && u.alive), villager = play.scene().units.find((u) => u.sprite === "starter:npc-villager" && u.alive);
        if (archer === undefined || villager === undefined || !play.world.units.moveTo(archer.id, ar, "move").ok || !play.world.units.moveTo(villager.id, vi, "move").ok) return null;
        return { archer: archer.id, ac: ar.c, ar: ar.r, vc: vi.c, vr: vi.r };
      });
      if (spot === null) throw new Error("no on-screen pair");
      await tapCell(page, spot.ac, spot.ar); const sel = await page.evaluate(() => window.__play.selected);
      const g3 = await shot(page), at = screenOf(g3, spot.ac, spot.ar), dpr = await page.evaluate(() => devicePixelRatio || 1);
      const oldC = Math.floor((((at.x - g3.left) * dpr) - at.f.padX) / g3.s / 16), oldR = Math.floor((((at.y - g3.top) * dpr) - at.f.padY) / g3.s / 16);
      if (sel !== spot.archer || (oldC === spot.ac && oldR === spot.ar)) throw new Error(JSON.stringify({ sel, spot, oldC, oldR }));
      await page.evaluate((s) => { window.__spot = s; }, spot);
    });
    await step("5 talk", 5000, async () => {
      const live = await page.evaluate((t0) => ({ side: window.__play.side, turns: window.__play.view().turns, t0 }), turns0); if (live.side !== "player" || live.turns !== live.t0) throw new Error(JSON.stringify(live));
      const spot = await page.evaluate(() => window.__spot), talk = await page.locator("#talk").boundingBox(); if (talk === null || spot === null) throw new Error("no talk");
      await page.touchscreen.tap(talk.x + talk.width / 2, talk.y + talk.height / 2); await page.waitForTimeout(40); await tapCell(page, spot.vc, spot.vr);
      const panel = await page.evaluate(() => { const n = document.querySelector("#sheet"), q = n.getBoundingClientRect(), st = getComputedStyle(n); return { show: st.display !== "none", h: q.height, text: n.textContent ?? "", vh: innerHeight }; });
      if (!(panel.show && panel.h > 0 && panel.h <= panel.vh * 0.35 && panel.text.includes("Villager") && panel.text.includes("Hello, traveler."))) throw new Error(JSON.stringify(panel));
      const close = await page.locator("#close").boundingBox(); if (close === null || close.width < 44 || close.height < 44) throw new Error("close");
      await page.touchscreen.tap(close.x + close.width / 2, close.y + close.height / 2); await page.waitForTimeout(40);
      const after = await page.evaluate((s) => { const n = document.querySelector("#sheet"); return { hidden: getComputedStyle(n).display === "none", phase: window.__play.world.phases.battle, knight: window.__play.done.has(s.knight), archer: window.__play.done.has(s.archer) }; }, { ...spot, knight });
      if (!(after.hidden && after.phase === "idle" && after.knight && after.archer)) throw new Error(JSON.stringify(after));
    });
    await step("6 end turn", 10000, async () => {
      const end = await page.locator("#end").boundingBox(); if (end === null) throw new Error("no end");
      await page.evaluate((t0) => {
        const play = window.__play; window.__saw = false; const bot = play.bot.bind(play);
        play.bot = (world, side) => { if (side === "wolves") window.__saw = true; return bot(world, side); };
        window.__wait = () => window.__saw === true && play.side === "player" && play.view().turns === t0 + 1 && play.world.phases.battle === "idle" && play.done.size === 0;
      }, turns0);
      await page.touchscreen.tap(end.x + end.width / 2, end.y + end.height / 2); await until(page, 9000);
      await page.evaluate((id) => { const u = window.__play.world.units.get(id), c = document.querySelector("#board"), cam = window.__cam, s = Math.max(1, Math.trunc(cam.s)); window.__play.followId = null; cam.follow = null; cam.x = Math.max(0, (u.at.c + 0.5) * 16 - Math.floor(c.width / s) / 2); cam.y = Math.max(0, (u.at.r + 0.5) * 16 - Math.floor(c.height / s) / 2); }, knight);
      const at = await page.evaluate((id) => window.__play.world.units.get(id).at, knight); await tapCell(page, at.c, at.r);
      const sel = await page.evaluate(() => window.__play.selected); if (sel !== knight) throw new Error(`reselect ${sel}`);
    });
    await step("7 buttons", 5000, async () => {
      const hud = await page.evaluate(() => [...document.querySelectorAll("button")].filter((b) => { const s = getComputedStyle(b), q = b.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && q.width > 0 && q.height > 0; }).map((b) => { const q = b.getBoundingClientRect(); return { id: b.id, w: q.width, h: q.height }; }));
      const small = hud.filter((b) => b.w < 44 || b.h < 44); if (small.length > 0 || !hud.some((b) => b.id === "recentre") || errs.length > 0 || ext.length > 0) throw new Error(JSON.stringify({ small, recentre: hud.some((b) => b.id === "recentre"), errs, ext }));
    });
    await step("8 back to maker", 5000, async () => {
      const live = await page.evaluate((b) => { const n = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return n instanceof Element && n.closest('[data-act="s:test"]') !== null; }, testAt);
      if (live) throw new Error("test still live");
      const back = await page.locator("#back-maker").boundingBox(); if (back === null || back.width < 48 || back.height < 48) throw new Error("no back");
      await page.touchscreen.tap(back.x + back.width / 2, back.y + back.height / 2);
      await page.waitForFunction(() => document.querySelector('[data-act="s:test"]') !== null && !location.search.includes("project="));
      const name = await page.locator("h1").innerText(); if (name !== "Demo stage") throw new Error(name);
    });
    await step("9 empty blocked", 15000, async () => {
      await press(page, "Game menu"); await press(page, "My games"); await press(page, "New project");
      const empty = page.getByRole("button", { name: "Empty", exact: true }); await empty.waitFor({ timeout: 15000 }); const box = await empty.boundingBox(); if (box === null) throw new Error("empty");
      await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(80);
      await page.locator('[data-act="toname"]').tap(); await press(page, "Create"); await press(page, "Test");
      const got = await page.evaluate(() => ({ app: getComputedStyle(document.querySelector("#app")).display, board: document.querySelector("#board") !== null, text: document.querySelector(".banner")?.textContent ?? "", test: document.querySelector('[data-act="s:test"]') !== null }));
      if (got.app === "none" || got.board || !got.text.includes("Place a unit on this stage to test it") || !got.test) throw new Error(JSON.stringify(got));
    });
    await ctx.close();
  };
  await run(390); await run(360);
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
console.log(bad === 0 ? "TOUCH SMOKE PASS" : `TOUCH SMOKE FAIL (${bad})`);
process.exit(bad === 0 ? 0 : 1);
```

### `handoff/steps/tests/s4c-stages-maps/smoke.mjs` (edited)

```diff
diff --git a/handoff/steps/tests/s4c-stages-maps/smoke.mjs b/handoff/steps/tests/s4c-stages-maps/smoke.mjs
index 9a87dd6..d66d67f 100644
--- a/handoff/steps/tests/s4c-stages-maps/smoke.mjs
+++ b/handoff/steps/tests/s4c-stages-maps/smoke.mjs
@@ -57,6 +57,11 @@ try {
       await page.evaluate(() => window.__hud.hideBanner()); await shot("06-play"); await press(page, "Back to maker");
       await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1, null, { timeout: 15000 });
     });
+    await step("5b my games", async () => {
+      await tap(page, "m:menu"); await tap(page, "m:games"); await page.waitForFunction(() => (document.querySelector(".hero")?.textContent ?? "").includes("Upstairs · edited"), null, { timeout: 15000 }); await shot("06b-my-games");
+      await press(page, "Continue"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1 && document.querySelector(".hero") === null, null, { timeout: 15000 });
+      await page.reload({ waitUntil: "load" }); await press(page, "Continue"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1, null, { timeout: 15000 });
+    });
     await step("6 undo", async () => {
       await tap(page, "m:switch"); await waitText(page, "Upstairs"); await open(`r:menu:stage:${id}`, "r:delete"); await tap(page, "r:delete");
       await page.waitForFunction((id) => document.body.innerText.includes("Deleted · Undo") && document.querySelector(`[data-act="stage:${id}"]`) === null, id, { timeout: 15000 });
```

As merged:

```js
// Step 4c stages and maps. PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/s4c-stages-maps/smoke.mjs . 8801
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "/workspace/node_modules/playwright-core/";
const req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8801"] = process.argv;
if (!WT) { console.error("usage: node smoke.mjs <worktree> [port]"); process.exit(2); }
const root = resolve(WT), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "s4c-smoke-")); build(www, "0".repeat(40), root, true);
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
const shots = join(tmpdir(), "s4c-shots"); mkdirSync(shots, { recursive: true });
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/local/bin/google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).first(); await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) throw new Error(`no ${act}`); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
const press = async (page, name) => { const btn = page.getByRole("button", { name }).first(); await btn.waitFor({ timeout: 15000 }); await btn.scrollIntoViewIfNeeded(); const box = await btn.boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); };
const waitText = (page, s) => page.waitForFunction((s) => document.body.innerText.includes(s), s, { timeout: 15000 });
const gone = (page, s) => page.waitForFunction((s) => !document.body.innerText.includes(s), s, { timeout: 15000 });
const MAP = "map_01JDAM00000000000000000001", DEMO = "stage_01JDAS00000000000000000001";
try {
  const run = async (width) => {
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, colorScheme: "light" });
    const page = await ctx.newPage(); const errs = []; page.on("pageerror", (e) => errs.push(String(e))); let id = ""; const sheetTiny = [];
    const shot = async (name) => { if (width === 390) await page.screenshot({ path: join(shots, `${name}.png`) }); };
    const big = async () => page.evaluate(() => [...document.querySelectorAll("button, input")].filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && (b.width < 48 || b.height < 48); }).map((el) => `${el.getAttribute("data-act") ?? el.getAttribute("aria-label") ?? ""} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`));
    const open = async (act, mark) => { await tap(page, act); await page.waitForFunction((m) => document.querySelector(`[data-act="${m}"]`) !== null, mark, { timeout: 15000 }); sheetTiny.push(...await big()); };
    const drop = async () => { await tap(page, "r:apply"); await waitText(page, "will be removed"); sheetTiny.push(...await big()); };
    const step = async (name, fn) => { try { await fn(); const tiny = await big(); check(`${name} @${width}`, errs.length === 0 && tiny.length === 0, errs.length === 0 && tiny.length === 0 ? "ok" : [...errs, ...tiny].join(" | ")); } catch (e) { check(`${name} @${width}`, false, String(e && e.message ? e.message : e).split("\n")[0]); } };
    const nudge = async (axis, from, to) => { const dir = to < from ? -1 : 1, label = axis === "c" ? "Columns" : "Rows"; for (let n = from; n !== to; n += dir) { await tap(page, `r:step:${axis}:${dir}`); await waitText(page, `${label} ${n + dir}`); } };
    await page.goto(`${origin}/maker/`, { waitUntil: "load" });
    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); await waitText(page, "Demo stage"); await tap(page, "m:switch");
    await step("1 add", async () => {
      await shot("01-project"); await open("r:add", "r:new"); await shot("02-add"); await tap(page, "r:new");
      await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1 && new URLSearchParams(location.search).get("stage") !== null, null, { timeout: 15000 });
      id = await page.evaluate(() => new URLSearchParams(location.search).get("stage") ?? "");
      const text = await page.evaluate(() => document.body.innerText); if (!text.includes("Stage 2") || id === "") throw new Error(text);
    });
    await step("2 rename", async () => {
      await tap(page, "m:switch"); await waitText(page, "Maps"); await open(`r:menu:stage:${id}`, "r:rename"); await open("r:rename", "r:save-name"); await shot("03-rename");
      await page.locator("[data-room]").fill("Upstairs"); await tap(page, "r:save-name");
      await page.waitForFunction((id) => document.body.innerText.includes("Upstairs") && new URLSearchParams(location.search).get("stage") === id, id, { timeout: 15000 });
    });
    await step("3 resize", async () => {
      await open(`r:menu:map:${MAP}`, "r:resize"); await open("r:resize", "r:apply"); await waitText(page, "Columns 6"); await nudge("c", 6, 4); await nudge("r", 9, 4); await drop();
      await waitText(page, "0,8"); await shot("04-resize"); await tap(page, "r:close"); await gone(page, "Resize anyway"); await tap(page, `stage:${DEMO}`);
      await page.waitForFunction(() => document.querySelectorAll(".cell").length === 54, null, { timeout: 15000 }); await tap(page, "m:switch"); await waitText(page, "Maps");
      await open(`r:menu:map:${MAP}`, "r:resize"); await open("r:resize", "r:apply"); await nudge("c", 6, 4); await nudge("r", 9, 4); await drop();
      await tap(page, "r:anyway"); await waitText(page, "was outside the map and was removed"); await tap(page, `stage:${DEMO}`);
      await page.waitForFunction(() => document.querySelectorAll(".cell").length === 16, null, { timeout: 15000 }); await tap(page, "m:switch"); await waitText(page, "Maps");
    });
    await step("4 refuse map", async () => { await open(`r:menu:map:${MAP}`, "r:delete"); await tap(page, "r:delete"); await waitText(page, "Used by: Demo stage"); await shot("05-refuse"); await tap(page, "r:close"); });
    await step("5 test", async () => {
      await press(page, "Upstairs"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1, null, { timeout: 15000 }); await tap(page, "s:test");
      await waitText(page, "Place a unit on this stage to test it."); const held = await page.evaluate(() => ({ play: window.__play, from: new URLSearchParams(location.search).get("from"), stage: new URLSearchParams(location.search).get("stage") })); if (held.play !== undefined || held.from !== "stage" || held.stage !== id) throw new Error(JSON.stringify(held));
      await tap(page, "s:cell:0,0"); await waitText(page, "Your team start"); await tap(page, "s:place:spawn"); await page.waitForFunction(() => (document.querySelector('[data-act="s:cell:0,0"]')?.getAttribute("aria-label") ?? "").includes("You"), null, { timeout: 15000 }); await tap(page, "s:test");
      await page.waitForFunction((id) => new URLSearchParams(location.search).get("stage") === id && window.__play !== undefined && window.__play.world.grid.cols === 1 && window.__play.world.grid.rows === 1, id, { timeout: 15000 });
      await page.evaluate(() => window.__hud.hideBanner()); await shot("06-play"); await press(page, "Back to maker");
      await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1, null, { timeout: 15000 });
    });
    await step("5b my games", async () => {
      await tap(page, "m:menu"); await tap(page, "m:games"); await page.waitForFunction(() => (document.querySelector(".hero")?.textContent ?? "").includes("Upstairs · edited"), null, { timeout: 15000 }); await shot("06b-my-games");
      await press(page, "Continue"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1 && document.querySelector(".hero") === null, null, { timeout: 15000 });
      await page.reload({ waitUntil: "load" }); await press(page, "Continue"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 1, null, { timeout: 15000 });
    });
    await step("6 undo", async () => {
      await tap(page, "m:switch"); await waitText(page, "Upstairs"); await open(`r:menu:stage:${id}`, "r:delete"); await tap(page, "r:delete");
      await page.waitForFunction((id) => document.body.innerText.includes("Deleted · Undo") && document.querySelector(`[data-act="stage:${id}"]`) === null, id, { timeout: 15000 });
      await tap(page, "undo"); await page.waitForFunction((id) => document.querySelector(`[data-act="stage:${id}"]`) !== null, id, { timeout: 15000 });
    });
    await step("7 last stage", async () => {
      await open(`r:menu:stage:${id}`, "r:delete"); await tap(page, "r:delete");
      await page.waitForFunction((id) => document.querySelector(`[data-act="stage:${id}"]`) === null, id, { timeout: 15000 });
      await open(`r:menu:stage:${DEMO}`, "r:delete"); await tap(page, "r:delete"); await waitText(page, "A game needs at least one stage");
    });
    check(`8 targets @${width}`, sheetTiny.length === 0, sheetTiny.length === 0 ? "ok" : [...new Set(sheetTiny)].join(" | "));
    await ctx.close();
  };
  await run(390); await run(360);
  if (bad === 0) console.log("SMOKE PASS"); else { console.log("SMOKE FAIL"); process.exitCode = 1; }
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
```

### `handoff/steps/tests/s6a-win-rules/smoke.mjs` (edited)

```diff
diff --git a/handoff/steps/tests/s6a-win-rules/smoke.mjs b/handoff/steps/tests/s6a-win-rules/smoke.mjs
index 587b47b..5eab03d 100644
--- a/handoff/steps/tests/s6a-win-rules/smoke.mjs
+++ b/handoff/steps/tests/s6a-win-rules/smoke.mjs
@@ -55,7 +55,7 @@ try {
       tiny.push(...await big()); if (width === 360) { await tap(page, "t:team"); await page.waitForFunction(() => document.querySelector(".toast.above") !== null, null, { timeout: 15000 }); const hit = await cover(".scrim .sheet"); if (hit !== "") throw new Error(`toast ${hit}`); await page.waitForFunction(() => document.querySelector(".toast") === null, null, { timeout: 15000 }); }
     });
     await step("5 empty hero", async () => {
-      await tap(page, "u:back"); await tap(page, "m:menu"); await tap(page, "m:games"); await press(page, "New project"); await press(page, "Empty", true); await press(page, "Continue"); await press(page, "Create");
+      await tap(page, "u:back"); await tap(page, "m:menu"); await tap(page, "m:games"); await press(page, "New project"); await press(page, "Empty", true); await tap(page, "toname"); await press(page, "Create");
       await tap(page, "m:menu"); await tap(page, "m:units"); await tap(page, "u:add"); await page.locator("[data-unit]").fill("Hero"); await tap(page, "u:create");
       await page.waitForFunction(() => document.querySelector('[data-knob="unit_hp"]')?.value === "9" && document.querySelector('[aria-label="On your team: On"]')?.getAttribute("aria-pressed") === "false", null, { timeout: 15000 });
       await tap(page, "u:role"); await waitText(page, "Warrior (BTF)"); tiny.push(...await big()); await tap(page, "u:close");
```

As merged:

```js
// Step 6a win rules. PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/s6a-win-rules/smoke.mjs . 8805
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "/workspace/node_modules/playwright-core/";
const req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8805"] = process.argv;
if (!WT) { console.error("usage: node smoke.mjs <worktree> [port]"); process.exit(2); }
const root = resolve(WT), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "s6a-smoke-")); build(www, "0".repeat(40), root, true);
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
const shots = join(tmpdir(), "s6a-shots"); mkdirSync(shots, { recursive: true });
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).first(); await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) throw new Error(`no ${act}`); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
const press = async (page, name, exact = false) => { const btn = page.getByRole("button", { name, exact }).first(); await btn.waitFor({ timeout: 15000 }); await btn.scrollIntoViewIfNeeded(); const box = await btn.boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); };
const waitText = (page, s) => page.waitForFunction((s) => document.body.innerText.includes(s), s, { timeout: 15000 });
try {
  const run = async (width) => {
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, colorScheme: "light" });
    const page = await ctx.newPage(); const errs = []; page.on("pageerror", (e) => errs.push(String(e))); const tiny = [];
    const shot = async (name) => { if (width === 390) await page.screenshot({ path: join(shots, `${name}.png`) }); };
    const big = async () => page.evaluate(() => [...document.querySelectorAll("button, input")].filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && (b.width < 48 || b.height < 48); }).map((el) => `${el.getAttribute("data-act") ?? el.getAttribute("aria-label") ?? el.tagName} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`));
    const cover = async (sheet) => page.evaluate((sel) => { const toast = document.querySelector(".toast"), box = document.querySelector(sel); if (toast === null || box === null) return "missing"; const t = toast.getBoundingClientRect(); return [...box.querySelectorAll("button, input")].filter((el) => { const b = el.getBoundingClientRect(); if (b.width < 48 || b.height < 48) return false; return b.left < t.right && b.right > t.left && b.top < t.bottom && b.bottom > t.top; }).map((el) => el.getAttribute("data-act") ?? el.getAttribute("aria-label") ?? el.tagName).join("|"); }, sheet);
    const step = async (name, fn) => { try { await fn(); check(`${name} @${width}`, errs.length === 0, errs.length === 0 ? "ok" : errs.join(" | ")); } catch (e) { check(`${name} @${width}`, false, String(e && e.message ? e.message : e).replace(/\s+/g, " ").slice(0, 240)); } };
    const wiped = () => page.evaluate(() => window.__docs?.win?.wipe);
    await page.goto(`${origin}/maker/`, { waitUntil: "load" });
    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); 
    await page.waitForFunction(() => document.querySelectorAll(".cell").length === 54, null, { timeout: 15000 });
    await step("1 rules on", async () => {
      await tap(page, "r:open"); await page.waitForFunction(() => document.body.innerText.includes("Default rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
      await shot("01-rules-on"); tiny.push(...await big());
    });
    await step("2 rules off", async () => {
      await tap(page, "k:toggle:wipe_wins"); await waitText(page, "With this off, nobody wins: Test plays until you leave."); await shot("02-rules-off"); tiny.push(...await big());
      if (width === 360) { await page.waitForFunction(() => document.querySelector(".toast.above") !== null, null, { timeout: 15000 }); const hit = await cover("[data-sheet=rules] .sheet"); if (hit !== "") throw new Error(`toast ${hit}`); await page.waitForFunction(() => document.querySelector(".toast") === null, null, { timeout: 15000 }); }
      await tap(page, "r:close"); await tap(page, "m:switch"); await tap(page, "stage:stage_01JDAS00000000000000000001"); await page.waitForFunction(() => document.querySelectorAll(".cell").length === 54, null, { timeout: 15000 });
      await tap(page, "r:open"); await page.waitForFunction(() => document.body.innerText.includes("This stage's rule") && document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "Off", null, { timeout: 15000 });
    });
    await step("3 test off", async () => {
      await tap(page, "r:close"); await tap(page, "s:test"); await page.waitForFunction(() => window.__docs?.win?.wipe === false, null, { timeout: 15000 });
      await press(page, "Back to maker"); await page.waitForFunction(() => document.querySelector('[data-act="r:open"]') !== null, null, { timeout: 15000 });
    });
    await step("4 reset", async () => {
      await tap(page, "r:open"); await tap(page, "r:reset"); await page.waitForFunction(() => document.querySelector('[data-seg="k:toggle:wipe_wins"] [aria-pressed="true"]')?.textContent === "On", null, { timeout: 15000 });
      await tap(page, "r:close"); await tap(page, "s:test"); await page.waitForFunction(() => window.__docs?.win?.wipe === true, null, { timeout: 15000 }); if (await wiped() !== true) throw new Error("wipe");
      await press(page, "Back to maker"); await page.waitForFunction(() => document.querySelector('[data-act="s:cell:1,8"]') !== null, null, { timeout: 15000 });
    });
    await step("7 archer sheet", async () => {
      await tap(page, "s:cell:1,8"); await page.waitForFunction(() => (document.querySelector(".sheet h2")?.textContent ?? "").includes(" · ") && !document.body.innerText.includes("A unit stands here"), null, { timeout: 15000 });
      await shot("05-occupied"); tiny.push(...await big());
    });
    await step("8 editor", async () => {
      await tap(page, "s:edit"); await page.waitForFunction(() => document.querySelector('[aria-label="On your team: On"]') !== null, null, { timeout: 15000 });
      tiny.push(...await big()); if (width === 360) { await tap(page, "t:team"); await page.waitForFunction(() => document.querySelector(".toast.above") !== null, null, { timeout: 15000 }); const hit = await cover(".scrim .sheet"); if (hit !== "") throw new Error(`toast ${hit}`); await page.waitForFunction(() => document.querySelector(".toast") === null, null, { timeout: 15000 }); }
    });
    await step("5 empty hero", async () => {
      await tap(page, "u:back"); await tap(page, "m:menu"); await tap(page, "m:games"); await press(page, "New project"); await press(page, "Empty", true); await tap(page, "toname"); await press(page, "Create");
      await tap(page, "m:menu"); await tap(page, "m:units"); await tap(page, "u:add"); await page.locator("[data-unit]").fill("Hero"); await tap(page, "u:create");
      await page.waitForFunction(() => document.querySelector('[data-knob="unit_hp"]')?.value === "9" && document.querySelector('[aria-label="On your team: On"]')?.getAttribute("aria-pressed") === "false", null, { timeout: 15000 });
      await tap(page, "u:role"); await waitText(page, "Warrior (BTF)"); tiny.push(...await big()); await tap(page, "u:close");
      await page.locator('[aria-label="On your team: On"]').scrollIntoViewIfNeeded(); await shot("03-on-your-team"); tiny.push(...await big());
      await tap(page, "t:team"); await page.waitForFunction(() => { const files = window.__read(), gear = JSON.parse(files["project.json"]).project.loadout, id = gear.roster.at(-1); return gear.roster.length === 1 && gear.size === 1 && typeof id === "string" && String(files[`units/${id}.json`] ?? "").includes("Hero"); }, null, { timeout: 15000 });
    });
    await step("6 empty board", async () => {
      await tap(page, "u:back"); await tap(page, "m:close"); await page.waitForFunction(() => document.querySelector('[data-act="s:test"]') !== null, null, { timeout: 15000 });
      await tap(page, "s:test"); await waitText(page, "Place a unit on this stage to test it.");
      const board = await page.evaluate(() => document.querySelector("#board") !== null || document.querySelector("#app")?.hidden === true); if (board) throw new Error("board");
      await shot("04-empty-board");
    });
    check(`8 targets @${width}`, tiny.length === 0 && errs.length === 0, tiny.length === 0 ? "ok" : [...new Set(tiny)].join(" | "));
    await ctx.close();
  };
  await run(390); await run(360);
  if (bad === 0) console.log("SMOKE PASS"); else { console.log("SMOKE FAIL"); process.exitCode = 1; }
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
```

### `src/editor/project/home.ts` (edited)

```diff
diff --git a/src/editor/project/home.ts b/src/editor/project/home.ts
index 058f753..2125d9c 100644
--- a/src/editor/project/home.ts
+++ b/src/editor/project/home.ts
@@ -30,11 +30,13 @@ export function rowFrom(id: string, files: ProjectFiles): Row {
   return { id, name: project !== null && typeof project["name"] === "string" ? project["name"] : "Project", updatedAt: project !== null && typeof project["updatedAt"] === "string" ? project["updatedAt"] : "", stages: project !== null && Array.isArray(project["stages"]) ? project["stages"].length : 0, readOnly: load.readOnly, fixing: load.readOnly ? 0 : hard, error: null, badge: load.readOnly ? "Newer version" : hard > 0 ? `Needs fixing (${hard})` : null };
 }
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
 export function restorePlan(id: string, idTaken: boolean, files: DocText, newId: string, now: string, taken: readonly string[]): { readonly id: string; readonly files: DocText } { return idTaken ? { id: newId, files: duplicate(files, newId, now, taken) } : { id, files }; }
 export function storedRev(files: ProjectFiles): number { const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : null; return project !== null && typeof project["rev"] === "number" ? project["rev"] : 0; }
```

As merged:

```ts
import { readProject, type ProjectFiles } from "../../project/load/index.ts";
export type DocText = Readonly<Record<string, string>>;
export type Row = { readonly id: string; readonly name: string; readonly updatedAt: string; readonly stages: number; readonly readOnly: boolean; readonly fixing: number; readonly error: string | null; readonly badge: string | null };
const B32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
export const LIVE = "tileengine/projects/", TRASH = "tileengine/projects/.deleted/";
export const prefix = (id: string, trash = false): string => `${trash ? TRASH : LIVE}${id}/`;
export function ulid(now: number, bytes: Uint8Array): string {
  if (bytes.length !== 16) throw new Error("ulid: need 16 bytes");
  const t = Math.floor(now); let n = Number.isFinite(t) && t > 0 ? t : 0;
  const time = Array.from({ length: 10 }, () => { const c = B32[n % 32] ?? "0"; n = Math.floor(n / 32); return c; }).reverse().join("");
  return time + [...bytes].map((b) => B32[b % 32] ?? "0").join("");
}
export const projectId = (now: number, bytes: Uint8Array): string => `project_${ulid(now, bytes)}`;
export function checkName(raw: string): string | null { const name = raw.trim(), n = [...name].length; return n === 0 ? "Give your game a name" : n > 40 ? "Use 40 characters or fewer" : null; }
export function copyName(name: string, taken: readonly string[]): string { const base = `${name} copy`; if (!taken.includes(base)) return base; let i = 2; while (taken.includes(`${base} ${i}`)) i += 1; return `${base} ${i}`; }
function manifest(files: DocText): Record<string, unknown> { const raw = files["project.json"]; if (raw === undefined) throw new Error("missing project.json"); const doc = JSON.parse(raw) as unknown; if (!isObj(doc) || !isObj(doc["project"])) throw new Error("missing project.json"); return doc; }
export function stampNew(files: DocText, name: string, id: string, now: string): DocText { const err = checkName(name); if (err !== null) throw new Error(err); const doc = manifest(files), project = doc["project"] as Record<string, unknown>; project["id"] = id; project["name"] = name.trim(); project["rev"] = 1; project["createdAt"] = now; project["updatedAt"] = now; project["copiedFrom"] = null; return { ...files, "project.json": JSON.stringify(doc) }; }
export function renameTo(files: DocText, name: string): DocText { const err = checkName(name); if (err !== null) throw new Error(err); const doc = manifest(files); (doc["project"] as Record<string, unknown>)["name"] = name.trim(); return { ...files, "project.json": JSON.stringify(doc) }; }
export function duplicate(files: DocText, newId: string, now: string, taken: readonly string[]): DocText {
  const doc = manifest(files), project = doc["project"] as Record<string, unknown>;
  const prevName = typeof project["name"] === "string" ? project["name"] : "Project", prevId = typeof project["id"] === "string" ? project["id"] : "", prevRev = typeof project["rev"] === "number" ? project["rev"] : 0;
  project["id"] = newId; project["name"] = copyName(prevName, taken); project["copiedFrom"] = { projectId: prevId, rev: prevRev, at: now }; project["updatedAt"] = now;
  return { ...files, "project.json": JSON.stringify(doc) };
}
export function rowBlocked(id: string, message: string): Row { const error = message.startsWith("Can't open:") ? message : `Can't open: ${message}`; return { id, name: "Project", updatedAt: "", stages: 0, readOnly: false, fixing: 0, error, badge: null }; }
export function rowFrom(id: string, files: ProjectFiles): Row {
  if (!isObj(files["project.json"])) return rowBlocked(id, "Can't open: project.json missing");
  const load = readProject(files), root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : null, hard = load.report.filter((item) => item.severity === "hard").length;
  return { id, name: project !== null && typeof project["name"] === "string" ? project["name"] : "Project", updatedAt: project !== null && typeof project["updatedAt"] === "string" ? project["updatedAt"] : "", stages: project !== null && Array.isArray(project["stages"]) ? project["stages"].length : 0, readOnly: load.readOnly, fixing: load.readOnly ? 0 : hard, error: null, badge: load.readOnly ? "Newer version" : hard > 0 ? `Needs fixing (${hard})` : null };
}
export function sortRows(rows: readonly Row[]): readonly Row[] { return [...rows].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0)); }
export function agoOf(updatedAt: string, nowMs: number): string {
  const then = Date.parse(updatedAt), sec = Number.isFinite(then) ? Math.max(0, Math.floor((nowMs - then) / 1000)) : -1;
  return sec < 0 ? "unknown" : sec < 60 ? "just now" : sec < 3600 ? `${Math.floor(sec / 60)} min ago` : sec < 86400 ? `${Math.floor(sec / 3600)} h ago` : `${Math.floor(sec / 86400)} d ago`;
}
export function subline(row: Row, nowMs: number): string {
  if (row.error !== null) return row.error;
  return `Edited ${agoOf(row.updatedAt, nowMs)} · ${row.stages} ${row.stages === 1 ? "stage" : "stages"}`;
}
export function restorePlan(id: string, idTaken: boolean, files: DocText, newId: string, now: string, taken: readonly string[]): { readonly id: string; readonly files: DocText } { return idTaken ? { id: newId, files: duplicate(files, newId, now, taken) } : { id, files }; }
export function storedRev(files: ProjectFiles): number { const root = files["project.json"], project = isObj(root) && isObj(root["project"]) ? root["project"] : null; return project !== null && typeof project["rev"] === "number" ? project["rev"] : 0; }
```

### `tests/editor/add-ability.test.ts` (edited)

```diff
diff --git a/tests/editor/add-ability.test.ts b/tests/editor/add-ability.test.ts
index 7546a9d..9efcdf7 100644
--- a/tests/editor/add-ability.test.ts
+++ b/tests/editor/add-ability.test.ts
@@ -58,7 +58,7 @@ test("rev case newer: add is off", () => {
   rootDoc["project"] = { ...rootDoc["project"], catalogueRev: B + 1 };
   const gate = addCase(bag, BUNDLED); assert.equal(gate.mode, "newer"); if (gate.mode !== "newer") return;
   assert.equal(gate.text, "This project was made with a newer TileEngine. Update the app to add abilities.");
-  const html = addChrome(bag, unit, false); assert.equal(html.includes("+ Add ability"), false); assert.equal(html.includes(gate.text), true); assert.equal(html.includes("g:add:"), false);
+  const html = addChrome(bag, unit, false); assert.equal(html.includes('data-act="g:open"'), false); assert.equal(html.includes(gate.text), true); assert.equal(html.includes("g:add:"), false);
   const opened = openProject(bag); assert.equal(opened.docs !== null, true);
 });
 test("remove doesn't prune", () => {
```

As merged:

```ts
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { addAbility, addCase, addable, byGoal, canUpdate, updateProject, type AddEntry } from "../../src/editor/unit/add.ts";
import { detach } from "../../src/editor/unit/panel.ts";
import { readProject } from "../../src/project/load/index.ts";
import { inOrthogonalReach } from "../../src/rules/battle/range.ts";
import { WIRED } from "../../src/rules/behaviours/wired.ts";
import { BUNDLED, revCase } from "../../tools/maker/catalogue.ts";
import { addChrome } from "../../tools/maker/add-ability.ts";
import { abilityAct } from "../../tools/maker/ability-panel.ts";
import { diagramCells, diagramHtml, diagramOf } from "../../tools/maker/unit-diagram.ts";
import { parseProject } from "../../tools/maker/project-files.ts";
import { openProject, playDocsOf } from "../../tools/play-stage/project.ts";
import { sliceOf } from "../../tools/project/slice-of.ts";
const root = fileURLToPath(new URL("../..", import.meta.url)), KNIGHT = "unit_01JDAN00000000000000000001", ARCHER = "unit_01JDAN00000000000000000002", LINE = "setup_01JDAT00000000000000000005", SID = "setup_01JDADD0000000000000000001";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const walk = (rel: string): Record<string, string> => { const out: Record<string, string> = {}, go = (at: string, base: string): void => { for (const name of readdirSync(at)) { const path = join(at, name), next = base === "" ? name : `${base}/${name}`; if (statSync(path).isDirectory()) go(path, next); else out[next] = readFileSync(path, "utf8"); } }; go(join(root, rel), ""); return out; };
const demo = (): Obj => { const parsed = parseProject(walk("fixtures/demo.tileproj")); assert.equal(parsed.ok, true); if (!parsed.ok) return {}; const bag: Obj = {}; for (const [path, doc] of Object.entries(parsed.files)) if (isObj(doc)) bag[path] = doc; return bag; };
const skel = (): Obj => { const doc = JSON.parse(readFileSync(join(root, "data/templates/setup.ability.json"), "utf8")) as unknown; assert.ok(isObj(doc)); return doc; };
const idsOf = (slice: Obj): string[] => (Array.isArray(slice["behaviours"]) ? slice["behaviours"] : []).flatMap((row) => isObj(row) && typeof row["id"] === "string" ? [row["id"]] : []);
const B = BUNDLED.catalogue_rev;
test("rev case same: add re-cuts the slice", () => {
  assert.equal(revCase(B, B), "same");
  const bag = demo(), slice = bag["catalogue/slice.json"], unit = bag[`units/${KNIGHT}.json`]; assert.ok(isObj(slice) && isObj(unit) && Array.isArray(slice["behaviours"])); if (!isObj(slice) || !isObj(unit) || !Array.isArray(slice["behaviours"])) return;
  slice["behaviours"] = slice["behaviours"].filter((row) => !(isObj(row) && row["id"] === "line-shot"));
  const used = idsOf(slice); assert.equal(used.includes("line-shot"), false);
  const got = addAbility(bag, skel(), KNIGHT, SID, "line-shot", BUNDLED); assert.equal(got.mode, "added"); if (got.mode !== "added") return;
  assert.equal(got.slice, sliceOf(BUNDLED, [...used, "line-shot"])); assert.match(got.slice, /"id": "line-shot"/);
  const again = addAbility(got.bag, skel(), KNIGHT, `${SID}x`, "line-shot", BUNDLED); assert.equal(again.mode, "missing");
  const setup = got.bag[`setups/${SID}.json`]; assert.ok(isObj(setup) && isObj(setup["answers"])); if (!isObj(setup) || !isObj(setup["answers"])) return;
  const want = BUNDLED.behaviours.find((row) => row["id"] === "line-shot")?.["knobs"];
  const keys = (Array.isArray(want) ? want : []).flatMap((knob) => isObj(knob) && typeof knob["id"] === "string" && Object.hasOwn(knob, "default") && !(typeof knob["no_default_reason"] === "string" && knob["no_default_reason"] !== "") ? [knob["id"]] : []);
  assert.deepEqual(Object.keys(setup["answers"]).sort(), [...keys].sort());
  for (const key of keys) assert.deepEqual(setup["answers"][key], { source: "default" });
  const load = readProject(got.bag); assert.equal(load.ok, true); assert.deepEqual([...load.report], []); assert.equal(load.project !== null, true); if (load.project === null) return;
  assert.equal(playDocsOf(load.project).rules.abilities?.[KNIGHT]?.[0]?.reach, 3);
});
test("rev case older: offer first, no rev-B entry", () => {
  assert.equal(revCase(B - 1, B), "older");
  const bag = demo(), rootDoc = bag["project.json"]; assert.ok(isObj(rootDoc) && isObj(rootDoc["project"])); if (!isObj(rootDoc) || !isObj(rootDoc["project"])) return;
  rootDoc["project"] = { ...rootDoc["project"], catalogueRev: B - 1 };
  const before = JSON.stringify(bag["catalogue/slice.json"]), gate = addCase(bag, BUNDLED);
  assert.equal(gate.mode, "older"); if (gate.mode !== "older") return; assert.equal(gate.text, "New abilities are available. Update this project to use them?"); assert.equal(gate.update, true);
  const refused = addAbility(bag, skel(), KNIGHT, SID, "line-shot", BUNDLED); assert.equal(refused.mode, "older"); assert.equal(JSON.stringify(bag["catalogue/slice.json"]), before);
  const wrote = updateProject(bag, BUNDLED); assert.ok(wrote !== null); if (wrote === null) return;
  const project = wrote.bag["project.json"]; assert.ok(isObj(project) && isObj(project["project"])); if (!isObj(project) || !isObj(project["project"])) return;
  assert.equal(project["project"]["catalogueRev"], B);
  for (const [path, doc] of Object.entries(wrote.bag)) if (path.startsWith("setups/") && isObj(doc) && isObj(doc["catalogue"])) assert.equal(doc["catalogue"]["rev"], B);
  const load = readProject(wrote.bag); assert.deepEqual([...load.report], []);
});
test("rev case newer: add is off", () => {
  assert.equal(revCase(B + 1, B), "newer");
  const bag = demo(), rootDoc = bag["project.json"], unit = bag[`units/${KNIGHT}.json`]; assert.ok(isObj(rootDoc) && isObj(rootDoc["project"]) && isObj(unit)); if (!isObj(rootDoc) || !isObj(rootDoc["project"]) || !isObj(unit)) return;
  rootDoc["project"] = { ...rootDoc["project"], catalogueRev: B + 1 };
  const gate = addCase(bag, BUNDLED); assert.equal(gate.mode, "newer"); if (gate.mode !== "newer") return;
  assert.equal(gate.text, "This project was made with a newer TileEngine. Update the app to add abilities.");
  const html = addChrome(bag, unit, false); assert.equal(html.includes('data-act="g:open"'), false); assert.equal(html.includes(gate.text), true); assert.equal(html.includes("g:add:"), false);
  const opened = openProject(bag); assert.equal(opened.docs !== null, true);
});
test("remove doesn't prune", () => {
  const bag = demo(), slice = bag["catalogue/slice.json"], unit = bag[`units/${ARCHER}.json`]; assert.ok(isObj(slice) && isObj(unit)); if (!isObj(slice) || !isObj(unit)) return;
  const before = JSON.stringify(slice), dropped = detach(unit, LINE), files: Record<string, Obj> = {};
  for (const [path, doc] of Object.entries(bag)) if (isObj(doc)) files[path] = doc;
  const hit = abilityAct(`a:drop:${LINE}`, files, ARCHER);
  assert.equal(Array.isArray(dropped["setupIds"]) && dropped["setupIds"].includes(LINE), false);
  assert.equal(JSON.stringify(slice), before); assert.match(before, /line-shot/);
  assert.equal("bag" in hit, true); if (!("bag" in hit)) return;
  assert.equal(JSON.stringify(hit.bag["catalogue/slice.json"]), before); assert.equal(hit.bag[`setups/${LINE}.json`], files[`setups/${LINE}.json`]);
});
test("missing goal goes to Other", () => {
  const cards: AddEntry[] = [{ id: "basic-attack", name: "Basic", summary: "hit", goal: "attack" }, { id: "bare", name: "Bare", summary: "none", goal: "" }, { id: "flyer", name: "Flyer", summary: "air", goal: "flying" }];
  const bins = byGoal(cards); assert.equal(bins.at(-1)?.title, "Other abilities"); assert.equal(bins[0]?.title, "Attack");
  assert.deepEqual(bins.at(-1)?.cards.map((card) => card.id), ["bare", "flyer"]); assert.equal(bins.length, 2);
  const load = readProject(demo()); assert.deepEqual([...load.report], []);
});
test("only wired primaries are offered", () => {
  const bag = demo(), unit = bag[`units/${KNIGHT}.json`]; assert.ok(isObj(unit)); if (!isObj(unit)) return;
  const cards = addable(BUNDLED, WIRED, unit, bag); assert.deepEqual(cards.map((card) => card.id).sort(), ["basic-attack", "line-shot"]);
  assert.equal(cards.every((card) => WIRED[card.id] !== undefined), true);
});
test("diagram comes from the engine", () => {
  const bag = demo(), on = (reach: number): string[] => { const cells: string[] = []; for (let r = 0; r < 7; r += 1) for (let c = 0; c < 7; c += 1) if (inOrthogonalReach({ c: 3, r: 3 }, { c, r }, reach)) cells.push(`${c},${r}`); return cells; };
  const mark = (answers: Obj | null): string[] => diagramCells(bag, KNIGHT, "line-shot", answers).filter((cell) => cell.on).map((cell) => `${cell.c},${cell.r}`);
  assert.deepEqual(mark(null), on(3)); assert.deepEqual(mark({ range: { source: "user", value: 2, rev: 1 } }), on(2)); assert.notDeepEqual(mark(null), mark({ range: { source: "user", value: 2, rev: 1 } }));
  const bare = demo(), live = bare["catalogue/slice.json"]; if (!isObj(live) || !Array.isArray(live["behaviours"])) return;
  live["behaviours"] = live["behaviours"].filter((row) => !(isObj(row) && row["id"] === "line-shot"));
  const held = bare[`setups/${LINE}.json`]; if (isObj(held)) held["answers"] = { range: { source: "default" }, damage: { source: "default" } };
  assert.deepEqual(diagramCells(bare, KNIGHT, "line-shot", null).filter((cell) => cell.on).map((cell) => `${cell.c},${cell.r}`), on(3));
});
test("the Empty template gives that visible reason line", () => {
  const parsed = parseProject(walk("data/templates/empty.tileproj")); assert.equal(parsed.ok, true); if (!parsed.ok) return;
  const files = Object.fromEntries(Object.entries(parsed.files).filter(([path]) => !path.startsWith("setups/")));
  const rootDoc = files["project.json"]; if (isObj(rootDoc) && isObj(rootDoc["project"])) rootDoc["project"] = { ...rootDoc["project"], rules: [] };
  const html = diagramHtml(diagramOf(files, "unit_missing", "line-shot", null));
  assert.equal(html.includes("This project has no unit roster yet, so it can&#39;t be played"), true); assert.equal(html.includes("play: army"), false);
  assert.equal(html.includes("reach-grid"), false); assert.equal(html.includes("data-diagram=\"off\""), true);
  assert.throws(() => diagramCells(files, "unit_missing", "line-shot", null), (e: unknown) => e instanceof Error && e.message === "play: army");
});
test("canUpdate refuses drifted knobs", () => {
  const bag = demo(), slice = bag["catalogue/slice.json"]; assert.ok(isObj(slice)); if (!isObj(slice)) return;
  const next = structuredClone(slice), row = (Array.isArray(next["behaviours"]) ? next["behaviours"] : []).find((item) => isObj(item) && item["id"] === "line-shot");
  const knob = isObj(row) && Array.isArray(row["knobs"]) ? row["knobs"].find((item) => isObj(item) && item["id"] === "range") : undefined;
  assert.ok(isObj(knob) && typeof knob["max"] === "number"); if (!isObj(knob) || typeof knob["max"] !== "number") return; knob["max"] += 1;
  assert.equal(canUpdate(next, BUNDLED), false);
  const rootDoc = bag["project.json"]; assert.ok(isObj(rootDoc) && isObj(rootDoc["project"])); if (!isObj(rootDoc) || !isObj(rootDoc["project"])) return;
  rootDoc["project"] = { ...rootDoc["project"], catalogueRev: B - 1 }; bag["catalogue/slice.json"] = next;
  const gate = addCase(bag, BUNDLED); assert.equal(gate.mode, "older"); if (gate.mode !== "older") return;
  assert.equal(gate.update, false); assert.equal(gate.text, "This project needs a bigger update than the maker can do yet."); assert.equal(updateProject(bag, BUNDLED), null);
});
test("addable keeps goal-less primaries", () => {
  const bundled = structuredClone(BUNDLED);
  for (const row of bundled.behaviours) { if (row["id"] === "line-shot") delete row["goal"]; if (row["id"] === "basic-attack") row["goal"] = "flying"; }
  const cards = addable(bundled, WIRED, { setupIds: [] }, {});
  assert.deepEqual(cards.map((card) => card.id).sort(), ["basic-attack", "line-shot"]);
  const last = byGoal(cards).at(-1); assert.equal(last?.title, "Other abilities"); assert.deepEqual(last?.cards.map((card) => card.id).sort(), ["basic-attack", "line-shot"]);
});
```

### `tests/tools/f2a2-menu-kit.test.ts` (edited)

```diff
diff --git a/tests/tools/f2a2-menu-kit.test.ts b/tests/tools/f2a2-menu-kit.test.ts
index 7b9c7ec..5240784 100644
--- a/tests/tools/f2a2-menu-kit.test.ts
+++ b/tests/tools/f2a2-menu-kit.test.ts
@@ -50,11 +50,11 @@ test('F2a2 stage switcher: h2 "Stages", one eyebrow "Stages", the picked stage s
   assert.equal(stageSwitcher(ROWS, "stage_b", true, "").includes("r:menu:stage:"), false);
 });
 
-test("F2a2 eyebrow: the exact rule, used once in the maker; the grabber is CSS", () => {
+test("F2a2 eyebrow: the exact rule, used three times in the maker (the switcher, and F2b's Last edited and All games); the grabber is CSS", () => {
   const css = read("tools/maker/app.css");
   assert.ok(css.includes(".eyebrow { margin: 4px 0 0; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }"));
   assert.ok(css.includes(".grabber { flex: none; width: 40px; height: 4px; border-radius: 999px; background: var(--line); align-self: center; }"));
-  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 1);
+  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 3);
 });
 
 test("F2a2 menu view: only the six named views; anything else throws (Law 12)", () => {
```

As merged:

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { gameMenu, menuSet, menuView, stageSwitcher } from "../../tools/maker/game-menu.ts";
import { ICON_NAMES, icon } from "../../tools/maker/icons.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const read = (rel: string): string => readFileSync(join(root, rel), "utf8");
const maker = readdirSync(join(root, "tools/maker")).filter((name) => name.endsWith(".ts")).map((name) => read(`tools/maker/${name}`));
const HOST = { name: "Quest", stages: 2, units: 3, effects: 1, budgets: '<button type="button" class="btn ghost stage-row" data-act="b:row">B</button>', build: '<button type="button" class="btn ghost stage-row" data-act="build">G</button>', dirty: true, readOnly: false, resume: false };
const ROWS = [{ id: "stage_a", name: "Cave" }, { id: "stage_b", name: "Town" }];
const acts = (html: string): string[] => [...html.matchAll(/data-act="([^"]*)"/g)].map((hit) => hit[1] ?? "");
const DRAW: Record<string, string> = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  down: '<path d="M7 10l5 5 5-5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  games: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
};

test("F2a2 icons: UX's six drawings, byte for byte, in the icon set (UX ruling 00:22)", () => {
  for (const [name, draw] of Object.entries(DRAW)) {
    assert.ok((ICON_NAMES as readonly string[]).includes(name), name);
    assert.equal(icon(name as Parameters<typeof icon>[0]), `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${draw}</svg>`);
  }
});

test("F2a2 game menu: h2 is the game's name, 8 flat rows in UX's order, no eyebrow, a grabber and a 48px close", () => {
  const html = gameMenu(HOST);
  assert.match(html, /^<div class="scrim" data-sheet="game-menu"><div class="sheet" role="dialog"><div class="grabber"><\/div><div class="sheet-head"><h2>Quest<\/h2><button type="button" class="btn icon" data-act="m:close" aria-label="Close">/);
  assert.deepEqual(acts(html), ["m:close", "m:switch", "m:units", "m:effects", "m:levels", "b:row", "build", "save", "m:games"]);
  assert.deepEqual([...html.matchAll(/<span class="grow">([^<]*)<\/span>/g)].map((hit) => hit[1]), ["Stages &amp; maps", "Units", "Effects", "Levels &amp; XP", "Save", "My games"]);
  assert.equal(html.split(DRAW.chevron ?? "").length - 1, 6);
  assert.ok(html.includes(`${DRAW.games}</svg><span class="grow">My games</span>`));
  assert.equal(html.includes("eyebrow"), false);
  assert.equal(html.includes("btn primary"), false);
  assert.ok(gameMenu({ ...HOST, resume: true }).endsWith('<button type="button" class="btn ghost" data-act="continue">Continue</button></div></div>'));
});

test('F2a2 stage switcher: h2 "Stages", one eyebrow "Stages", the picked stage shows the check, the others a blank slot', () => {
  const html = stageSwitcher(ROWS, "stage_b", false, "<p>TAIL</p>");
  assert.ok(html.includes('<div class="sheet-head"><h2>Stages</h2>'));
  assert.deepEqual([...html.matchAll(/class="eyebrow">([^<]*)</g)].map((hit) => hit[1]), ["Stages"]);
  assert.ok(html.includes('data-act="stage:stage_a" aria-current="false"><span class="slot"></span><span class="grow">Cave</span>'));
  assert.ok(html.includes(`data-act="stage:stage_b" aria-current="true"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${DRAW.check}</svg><span class="grow">Town</span>`));
  assert.ok(html.endsWith("<p>TAIL</p></div></div>"));
  assert.equal(stageSwitcher(ROWS, "stage_b", true, "").includes("r:menu:stage:"), false);
});

test("F2a2 eyebrow: the exact rule, used three times in the maker (the switcher, and F2b's Last edited and All games); the grabber is CSS", () => {
  const css = read("tools/maker/app.css");
  assert.ok(css.includes(".eyebrow { margin: 4px 0 0; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }"));
  assert.ok(css.includes(".grabber { flex: none; width: 40px; height: 4px; border-radius: 999px; background: var(--line); align-self: center; }"));
  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 3);
});

test("F2a2 menu view: only the six named views; anything else throws (Law 12)", () => {
  menuSet("switch");
  assert.equal(menuView(), "switch");
  assert.throws(() => menuSet("project"), /maker: no menu view project/);
  menuSet("none");
});
```

### `tests/tools/f2b-my-games.test.ts` (new)

```ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { agoOf, subline, type Row } from "../../src/editor/project/home.ts";
import { heroCard, heroOf } from "../../tools/maker/hero.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const read = (rel: string): string => readFileSync(join(root, rel), "utf8");
const maker = readdirSync(join(root, "tools/maker")).filter((name) => name.endsWith(".ts")).map((name) => read(`tools/maker/${name}`));
const NOW = Date.parse("2026-11-28T12:00:00.000Z");
const ROW: Row = { id: "project_A", name: "Demo <game>", updatedAt: "2026-11-28T11:55:00.000Z", stages: 2, readOnly: false, fixing: 0, error: null, badge: null };
const STAGES = [{ id: "stage_1", name: "Demo stage" }, { id: "stage_2", name: "Upstairs" }];

test("F2b hero: the remembered stage if the game still has it, else the first stage; no hero for a blocked game or one with no stages; the line is the stage then how long ago", () => {
  assert.deepEqual(heroOf(ROW, STAGES, "stage_2", NOW), { id: "project_A", name: "Demo <game>", line: "Upstairs · edited 5 min ago" });
  assert.equal(heroOf(ROW, STAGES, undefined, NOW)?.line, "Demo stage · edited 5 min ago");
  assert.equal(heroOf(ROW, STAGES, "stage_gone", NOW)?.line, "Demo stage · edited 5 min ago");
  assert.equal(heroOf({ ...ROW, error: "Can't open: project.json missing" }, STAGES, "stage_2", NOW), null);
  assert.equal(heroOf(ROW, [], "stage_2", NOW), null);
  assert.deepEqual(["2026-11-28T11:59:30.000Z", "2026-11-28T09:00:00.000Z", "2026-11-26T12:00:00.000Z", ""].map((at) => agoOf(at, NOW)), ["just now", "3 h ago", "2 d ago", "unknown"]);
  assert.equal(subline(ROW, NOW), "Edited 5 min ago · 2 stages");
});

test("F2b hero card: the Last edited eyebrow, the game's name as h2, one detail line, and Continue as the screen's one primary, opening that game", () => {
  const html = heroCard({ id: "project_A", name: "Demo <game>", line: "Upstairs · edited 5 min ago" });
  assert.equal(html, '<section class="hero"><p class="eyebrow">Last edited</p><h2>Demo &lt;game&gt;</h2><p class="hero-line">Upstairs · edited 5 min ago</p><button type="button" class="btn primary" data-act="open:project_A">Continue</button></section>');
  assert.equal(heroCard(null), "");
  const css = read("tools/maker/app.css");
  assert.ok(css.includes(".hero { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px; border-radius: var(--radius); background: var(--hero); color: var(--hero-ink); box-shadow: var(--shadow); }"));
  assert.ok(css.includes(".hero h2 { max-width: 100%; margin: 0; font-size: 1.35rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }"));
  assert.ok(css.includes(".hero .btn { background: var(--surface); color: var(--ink); }"));
  assert.equal(css.includes(".btn.primary"), false);
});

test("F2b My games: the hero and All games over the list, New project after it, and each game's last stage kept on every stage switch and used when it opens", () => {
  const home = read("tools/maker/home.ts");
  assert.ok(home.includes('const top = state.screen === "trash" || state.rows.length === 0 ? "" : `${heroCard(hero)}<p class="eyebrow">All games</p>`;'));
  assert.ok(home.includes('<div class="body">${banner}${top}${empty}${list}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${link}</div>'));
  assert.ok(home.includes("const lastOf = (id: string): string => `tileengine/last/${id}.txt`;"));
  assert.ok(home.includes("  const first = stage ?? stageRows(files).find((row) => row.id === kept.get(id))?.id ?? stageRows(files)[0]?.id ?? null;\n"));
  assert.ok(home.includes("    const stage = await live.read(lastOf(row.id));\n    if (stage !== null) {\n      kept.set(row.id, stage);\n    }\n"));
  assert.ok(home.includes("  const top = state.rows.find((row) => row.error === null);\n"));
  assert.ok(home.includes("  hero = top === undefined ? null : heroOf(top, stageRows(await readTree(live, prefix(top.id))), kept.get(top.id), Date.now());\n"));
  assert.ok(home.includes("  kept.set(state.current, stage);\n  gate = gate.then(() => live.write(path, stage)).catch(fail);\n"));
  assert.ok(home.includes("      bindStage(next, state.current);\n      keepStage(next);\n"));
  assert.ok(home.includes('    bindStage(state.stageId, state.current ?? "");\n    keepStage(state.stageId);\n'));
  assert.equal(home.split("keepStage(").length - 1, 3);
  assert.ok(home.includes("if (!landOn(id, text, null)) return;"));
  assert.equal(maker.join("").split('class="eyebrow"').length - 1, 3);
  assert.ok(home.includes('${icon("more")}</button>${icon("chevron")}</article>'));
  assert.ok(read("tools/maker/app.css").includes(".list-row > .ico, .list-row > .slot, .card > .ico { width: 24px; color: var(--muted); }"));
});

test("F2b + Add ability: a plus ghost row, like + Add unit", () => {
  const add = read("tools/maker/add-ability.ts");
  assert.ok(add.includes('`<button type="button" class="btn ghost stage-row" data-act="g:open">${icon("plus")}Add ability</button>${sheet}`'));
  assert.equal(add.includes("+ Add ability"), false);
});
```

### `tools/maker/add-ability.ts` (edited)

```diff
diff --git a/tools/maker/add-ability.ts b/tools/maker/add-ability.ts
index 4027dad..c134e4e 100644
--- a/tools/maker/add-ability.ts
+++ b/tools/maker/add-ability.ts
@@ -2,6 +2,7 @@ import { addAbility, addCase, addable, byGoal, updateProject, type AddCase } fro
 import { WIRED } from "../../src/rules/behaviours/wired.ts";
 import { BUNDLED } from "./catalogue.ts";
 import { diagramHtml, diagramOf } from "./unit-diagram.ts";
+import { icon } from "./icons.ts";
 type Obj = Record<string, unknown>;
 const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
 const amp = String.fromCharCode(38);
@@ -33,7 +34,7 @@ export function addChrome(bag: Obj, unit: Obj, readOnly: boolean): string {
   const gate = addCase(bag, BUNDLED);
   if (gate.mode === "newer") return `<p class="hint">${esc(gate.text)}</p>`;
   const sheet = view === "offer" ? offer(gate) : view === "goals" ? goals(bag, unit) : view === "cards" ? cards(bag, unit) : "";
-  return `<button type="button" class="btn ghost" data-act="g:open">+ Add ability</button>${sheet}`;
+  return `<button type="button" class="btn ghost stage-row" data-act="g:open">${icon("plus")}Add ability</button>${sheet}`;
 }
 export function addClick(act: string, bag: Obj, unitId: string, setupId: string): AddHit {
   const gate = addCase(bag, BUNDLED);
```

As merged:

```ts
import { addAbility, addCase, addable, byGoal, updateProject, type AddCase } from "../../src/editor/unit/add.ts";
import { WIRED } from "../../src/rules/behaviours/wired.ts";
import { BUNDLED } from "./catalogue.ts";
import { diagramHtml, diagramOf } from "./unit-diagram.ts";
import { icon } from "./icons.ts";
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const amp = String.fromCharCode(38);
const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
let skel: Obj | null = null, view: "off" | "goals" | "cards" | "offer" = "off", picked = 0, query = "";
export function rememberAbility(doc: unknown): void { if (!isObj(doc)) throw new Error("Can't open: templates"); skel = doc; }
export function addShut(): void { view = "off"; query = ""; }
export function addFind(text: string): void { query = text; }
export type AddHit = { readonly keep: true } | { readonly bag: Record<string, Obj>; readonly slice: string; readonly toast: string; readonly open?: string };
const binsOf = (bag: Obj, unit: Obj) => byGoal(addable(BUNDLED, WIRED, unit, bag));
function offer(gate: AddCase): string {
  if (gate.mode !== "older") return "";
  const act = gate.update ? `<button type="button" class="btn primary" data-act="g:update">Update</button><button type="button" class="btn ghost" data-act="g:close">Not now</button>` : `<button type="button" class="btn ghost" data-act="g:close">Close</button>`;
  return `<div class="scrim" data-sheet="offer"><div class="sheet" role="dialog"><h2>Browse by goal</h2><p>${esc(gate.text)}</p>${act}</div></div>`;
}
function goals(bag: Obj, unit: Obj): string {
  const bins = binsOf(bag, unit);
  const cards = bins.map((bin, i) => `<button type="button" class="card" data-act="g:bin:${i}" data-goal="${esc(bin.title)}"><span class="grow"><span class="name">${esc(bin.title)}</span><span class="sub">${bin.cards.length}</span></span></button>`).join("");
  return `<div class="scrim" data-sheet="goals"><div class="sheet" role="dialog"><h2>Browse by goal</h2>${cards}<button type="button" class="btn ghost" data-act="g:close">Close</button></div></div>`;
}
function cards(bag: Obj, unit: Obj): string {
  const bin = binsOf(bag, unit)[picked]; if (bin === undefined) return goals(bag, unit);
  const id = typeof unit["id"] === "string" ? unit["id"] : "", q = query.toLowerCase();
  const rows = bin.cards.filter((card) => q === "" || `${card.name} ${card.summary}`.toLowerCase().includes(q)).map((card) => `<button type="button" class="card ability-add" data-act="g:add:${esc(card.id)}" data-add="${esc(`${card.name} ${card.summary}`)}">${diagramHtml(diagramOf(bag, id, card.id, null))}<span class="name">${esc(card.name)}</span><span class="sub">${esc(card.summary)}</span></button>`).join("");
  return `<div class="scrim" data-sheet="cards"><div class="sheet" role="dialog"><h2>${esc(bin.title)}</h2><input class="name-field" data-find value="${esc(query)}" aria-label="Tap a card to add it with defaults"><p class="hint">Tap a card to add it with defaults</p>${rows}<button type="button" class="btn ghost" data-act="g:back">Back</button></div></div>`;
}
export function addChrome(bag: Obj, unit: Obj, readOnly: boolean): string {
  if (readOnly || !isObj(bag["project.json"])) return "";
  const gate = addCase(bag, BUNDLED);
  if (gate.mode === "newer") return `<p class="hint">${esc(gate.text)}</p>`;
  const sheet = view === "offer" ? offer(gate) : view === "goals" ? goals(bag, unit) : view === "cards" ? cards(bag, unit) : "";
  return `<button type="button" class="btn ghost stage-row" data-act="g:open">${icon("plus")}Add ability</button>${sheet}`;
}
export function addClick(act: string, bag: Obj, unitId: string, setupId: string): AddHit {
  const gate = addCase(bag, BUNDLED);
  if (act === "g:close" || act === "g:back" && view === "goals") { addShut(); return { keep: true }; }
  if (act === "g:back") { view = "goals"; return { keep: true }; }
  if (act === "g:open") { view = gate.mode === "older" ? "offer" : "goals"; return { keep: true }; }
  if (act.startsWith("g:bin:")) { picked = Number(act.slice(6)); view = "cards"; return { keep: true }; }
  if (act === "g:update") { const next = updateProject(bag, BUNDLED); if (next === null) return { keep: true }; view = "off"; return { bag: next.bag, slice: next.slice, toast: "Changed · Undo" }; }
  if (act.startsWith("g:add:")) {
    if (skel === null || gate.mode !== "same") return { keep: true };
    const got = addAbility(bag, skel, unitId, setupId, act.slice(6), BUNDLED);
    if (got.mode !== "added") return { keep: true };
    view = "off"; return { bag: got.bag, slice: got.slice, toast: "Changed · Undo", open: setupId };
  }
  return { keep: true };
}
```

### `tools/maker/app.css` (edited)

```diff
diff --git a/tools/maker/app.css b/tools/maker/app.css
index f1a8432..8c90198 100644
--- a/tools/maker/app.css
+++ b/tools/maker/app.css
@@ -77,7 +77,7 @@ button.card.ability-add { flex-direction: column; align-items: flex-start; }
 .sheet-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
 .sheet-head.bare { justify-content: flex-end; }
 .list-row { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 0 4px; border: 0; border-bottom: 1px solid var(--line); border-radius: 0; background: transparent; color: var(--ink); font-weight: 700; text-align: left; }
-.list-row > .ico, .list-row > .slot { width: 24px; color: var(--muted); }
+.list-row > .ico, .list-row > .slot, .card > .ico { width: 24px; color: var(--muted); }
 .list-row .grow { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
 .list-row .meta { color: var(--muted); font-size: 0.82rem; font-weight: 600; }
 .pair { display: flex; align-items: center; gap: 8px; }
@@ -86,3 +86,7 @@ button.card.ability-add { flex-direction: column; align-items: flex-start; }
 .topbar .btn.icon.bare { border-color: transparent; }
 .topbar h1 .switch { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; min-height: 48px; padding: 0; border: 0; background: transparent; color: var(--ink); font: inherit; }
 .switch > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.hero { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px; border-radius: var(--radius); background: var(--hero); color: var(--hero-ink); box-shadow: var(--shadow); }
+.hero h2 { max-width: 100%; margin: 0; font-size: 1.35rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
+.hero .eyebrow, .hero-line { margin: 0; color: var(--hero-ink); }
+.hero .btn { background: var(--surface); color: var(--ink); }
```

As merged:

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
```

### `tools/maker/hero.ts` (new)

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

### `tools/maker/home.ts` (edited)

```diff
diff --git a/tools/maker/home.ts b/tools/maker/home.ts
index 77bc1ab..380cca3 100644
--- a/tools/maker/home.ts
+++ b/tools/maker/home.ts
@@ -3,6 +3,7 @@ import { checkName, duplicate, LIVE, prefix, projectId, renameTo, restorePlan, r
 import { asWrites, planSave } from "../../src/editor/project/save.ts";
 import { parseProject } from "./project-files.ts";
 import { gameMenu, menuSet, menuView, sectionSheet, stageSwitcher } from "./game-menu.ts";
+import { heroCard, heroOf, type Hero } from "./hero.ts";
 import { buildButton, buildSheet, type BuildSheet, type BuildView } from "./build-sheet.ts";
 import { icon, thumb } from "./icons.ts";
 import { budgetsRow, budgetsTap } from "./budgets.ts";
@@ -28,12 +29,15 @@ const amp = String.fromCharCode(38);
 const esc = (t: string): string => t.replace(/[&<>"']/g, (ch) => ch === amp ? amp + "amp;" : ch === "<" ? amp + "lt;" : ch === ">" ? amp + "gt;" : ch === '"' ? amp + "quot;" : amp + "#39;");
 type State = { screen: "load" | "home" | "pick" | "name" | "rename" | "menu" | "stage" | "trash" | "fatal" | "missing"; rows: readonly Row[]; trash: readonly Row[]; banner: string | null; toast: string | null; undo: "room" | "unit" | "rule" | "level" | "effect" | null; tpl: "demo" | "empty"; name: string; menu: string | null; current: string | null; stageId: string | null; files: DocText; rev: number; dirty: boolean; readOnly: boolean; problems: readonly string[] };
 const state: State = { screen: "load", rows: [], trash: [], banner: null, toast: null, undo: null, tpl: "demo", name: "My game", menu: null, current: null, stageId: null, files: {}, rev: 0, dirty: false, readOnly: false, problems: [] };
+let kept = new Map<string, string>();
+let hero: Hero | null = null;
+const lastOf = (id: string): string => `tileengine/last/${id}.txt`;
 let store: MakerStore | null = null, templates: Record<"demo" | "empty", DocText> | null = null, timer = 0, toastId = "", gate: Promise<void> = Promise.resolve(), resume: SessionSave | null = null, building: BuildView = "idle";
 const app = (): HTMLElement => { const node = document.querySelector("#app"); if (!(node instanceof HTMLElement)) throw new Error("maker: #app"); return node; };
 const nowIso = (): string => new Date().toISOString(), bytes = (): Uint8Array => crypto.getRandomValues(new Uint8Array(16)), say = (m: string): void => { state.banner = m; paint(); };
 const fail = (e: unknown): void => say(e instanceof Error ? e.message : "Couldn't save project.json. Your phone may be full. Your last save is safe.");
 const go = (act: string): void => { gate = gate.then(() => run(act)).catch(fail); };
-const rowHtml = (row: Row): string => { const open = row.error === null, tag = open ? "button" : "div"; return `<article class="card">${thumb("stages")}<${tag} class="grow card-hit"${open ? ` type="button" data-act="open:${row.id}"` : ""}><span class="name">${esc(row.name)}</span><span class="sub">${esc(row.error ?? subline(row, Date.now()))}</span>${row.badge === null ? "" : `<span class="badge">${esc(row.badge)}</span>`}</${tag}><button type="button" class="btn icon" data-act="menu:${row.id}" aria-label="Project menu">${icon("more")}</button></article>`; };
+const rowHtml = (row: Row): string => { const open = row.error === null, tag = open ? "button" : "div"; return `<article class="card">${thumb("stages")}<${tag} class="grow card-hit"${open ? ` type="button" data-act="open:${row.id}"` : ""}><span class="name">${esc(row.name)}</span><span class="sub">${esc(row.error ?? subline(row, Date.now()))}</span>${row.badge === null ? "" : `<span class="badge">${esc(row.badge)}</span>`}</${tag}><button type="button" class="btn icon" data-act="menu:${row.id}" aria-label="Project menu">${icon("more")}</button>${icon("chevron")}</article>`; };
 function sheet(): string {
   if (state.screen === "pick") return `<div class="scrim"><div class="sheet" role="dialog"><h2>Pick a start</h2><button type="button" class="choice" data-act="tpl:demo" aria-pressed="${state.tpl === "demo" ? "true" : "false"}">Demo</button><button type="button" class="choice" data-act="tpl:empty" aria-pressed="${state.tpl === "empty" ? "true" : "false"}">Empty</button><button type="button" class="btn primary" data-act="toname">Continue</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`;
   if (state.screen === "menu") { const row = state.rows.find((item) => item.id === state.menu), ok = row?.error === null; return `<div class="scrim"><div class="sheet" role="dialog"><h2>${esc(row?.name ?? "Project")}</h2>${ok ? `<button type="button" class="btn ghost" data-act="askrename">Rename</button><button type="button" class="btn ghost" data-act="duplicate">Duplicate</button>` : ""}<button type="button" class="btn danger" data-act="delete">Delete</button><button type="button" class="btn ghost" data-act="back">Close</button></div></div>`; }
@@ -55,7 +59,8 @@ function paint(): void {
   const list = (state.screen === "trash" ? state.trash : state.rows).map((row) => state.screen === "trash" ? `<article class="card"><div class="grow"><div class="name">${esc(row.name)}</div><p class="sub">${esc(row.error ?? "In trash")}</p></div><button type="button" class="btn ghost" data-act="restore:${row.id}">Restore</button></article>` : rowHtml(row)).join("");
   const empty = state.screen === "home" && state.rows.length === 0 ? `<p class="hint">Your games live on this device.</p>` : "", link = state.screen === "home" && state.trash.length > 0 ? `<button type="button" class="btn ghost" data-act="trash">Trash</button>` : "";
   const bar = state.screen === "trash" ? `<header class="topbar"><button type="button" class="btn ghost" data-act="back">${icon("back")}Back</button><h1>Trash</h1></header>` : `<header class="topbar"><h1>My games</h1></header>`;
-  root.innerHTML = `${bar}<div class="body">${banner}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${empty}${list}${link}</div>${sheet()}${toast}`;
+  const top = state.screen === "trash" || state.rows.length === 0 ? "" : `${heroCard(hero)}<p class="eyebrow">All games</p>`;
+  root.innerHTML = `${bar}<div class="body">${banner}${top}${empty}${list}${state.screen === "trash" ? "" : `<button type="button" class="btn ghost stage-row" data-act="new">${icon("plus")}New project</button>`}${link}</div>${sheet()}${toast}`;
 }
 function menuSheet(stageId: string): string {
   const shown = menuView();
@@ -70,7 +75,7 @@ function menuSheet(stageId: string): string {
   return "";
 }
 function landOn(id: string, files: DocText, stage: string | null): boolean {
-  const first = stage ?? stageRows(files)[0]?.id ?? null;
+  const first = stage ?? stageRows(files).find((row) => row.id === kept.get(id))?.id ?? stageRows(files)[0]?.id ?? null;
   if (first === null) {
     state.screen = "missing";
     state.banner = "This game has no stages, so it can't open.";
@@ -113,7 +118,38 @@ async function saveNow(): Promise<void> {
   await saveStage();
   paint();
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
 async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), asWrites(stampNew(templates[state.tpl], state.name, id, nowIso()))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
 async function rename(): Promise<void> { if (store === null || state.menu === null) return; const err = checkName(state.name); if (err !== null) { say(err); return; } const text = await readTree(store, prefix(state.menu)), parsed = parseProject(text); if (!parsed.ok) { say(parsed.message); return; } if (rowFrom(state.menu, parsed.files).readOnly) { say("Made with a newer TileEngine. Open only."); return; } const plan = planSave(text, renameTo(text, state.name), storedRev(parsed.files), nowIso()); if (!plan.ok) { say(plan.message); return; } const got = await commitWrites(store, prefix(state.menu), plan.writes); if (!got.ok) { say(got.message); return; } state.screen = "home"; state.banner = null; await refresh(); paint(); }
@@ -211,6 +247,7 @@ async function run(act: string): Promise<void> {
     if (next !== null) {
       state.stageId = next;
       bindStage(next, state.current);
+      keepStage(next);
       history.pushState(null, "", `?project=${encodeURIComponent(state.current)}&stage=${encodeURIComponent(next)}&from=stage`);
     }
     if (hit.stageId !== null) {
@@ -229,6 +266,7 @@ async function run(act: string): Promise<void> {
     rulesShut();
     state.stageId = act.slice(6);
     bindStage(state.stageId, state.current ?? "");
+    keepStage(state.stageId);
     state.screen = "stage";
     if (!state.readOnly) {
       state.banner = null;
```

As merged:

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
import { commitWrites, makerStore, movePrefix, readTree, type MakerStore } from "./store.ts";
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
async function create(): Promise<void> { if (store === null || templates === null) { say("Can't open: templates"); return; } const err = checkName(state.name); if (err !== null) { say(err); return; } const id = projectId(Date.now(), bytes()), got = await commitWrites(store, prefix(id), asWrites(stampNew(templates[state.tpl], state.name, id, nowIso()))); if (!got.ok) { say(got.message); return; } state.banner = null; await refresh(); await openId(id); }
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
async function boot(): Promise<void> {
  paint();
  try { if (navigator.storage?.getDirectory === undefined) throw new Error(OPFS); store = makerStore(await navigator.storage.getDirectory()); } catch { state.screen = "fatal"; state.banner = OPFS; paint(); return; }
  try {
    const listed = await fetch(new URL("../../templates/files.json", import.meta.url)); if (!listed.ok) throw new Error("Can't open: templates/files.json"); const body = await listed.json() as { files?: unknown }; if (!Array.isArray(body.files)) throw new Error("Can't open: templates/files.json");
    const demo: Record<string, string> = {}, empty: Record<string, string> = {}; for (const path of body.files) { if (typeof path !== "string") throw new Error("Can't open: templates/files.json"); const got = await fetch(new URL(`../../${path}`, import.meta.url)); if (!got.ok) throw new Error(`Can't open: ${path}`); const text = await got.text(); if (path.endsWith("/setup.ability.json")) { const parsed = parseProject({ "setups/setup.ability.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberAbility(parsed.files["setups/setup.ability.json"]); continue; } if (path.endsWith("/setup.talk.json")) { const parsed = parseProject({ "setups/setup.talk.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberTalk(parsed.files["setups/setup.talk.json"]); continue; } if (path.endsWith("/setup.rule.json")) { const parsed = parseProject({ "setups/setup.rule.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberRule(parsed.files["setups/setup.rule.json"]); rememberLevels(parsed.files["setups/setup.rule.json"]); continue; } if (path.endsWith("/unit.json") && !path.includes(".tileproj/")) { const parsed = parseProject({ "units/unit.json": text }); if (!parsed.ok) throw new Error(parsed.message); rememberUnit(parsed.files["units/unit.json"]); continue; } (path.includes("/demo.tileproj/") ? demo : empty)[path.replace(/^templates\/(?:demo|empty)\.tileproj\//, "")] = text; }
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

