// F6 Tap-path check smoke (EA kit): walks all 11 rows of the screen-map table (docs/maker/ux/maker-overhaul-plan.md §(a))
// at 390x844 and 360x800, failing if any feature takes more taps than listed, plus adopted F3b (tall 9), F4a, F4b2b, F5 and C-F5-1 rows,
// and records the F2b My games toast observation.
// Usage: PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f6/tap-path.mjs <worktree> [port] [shot dir]
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core";
const req = createRequire(PW.endsWith("/") ? PW : `${PW}/`);
const { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "0", SHOTS = ""] = process.argv;
if (!WT) {
  console.error("usage: node tap-path.mjs <worktree> [port] [shot dir]");
  process.exit(2);
}
const root = resolve(WT);
const { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f6-tap-"));
build(www, "0".repeat(40), root, true);
if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8", ".png": "image/png" };
const srv = createServer((rq, rs) => {
  let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0]));
  if (path === "/") path = "/index.html";
  if (path.endsWith("/")) path += "index.html";
  const file = resolve(www, "." + path);
  if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; }
  try {
    const body = readFileSync(file);
    rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    rs.end(body);
  } catch {
    rs.writeHead(404);
    rs.end("missing");
  }
});
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
const addr = srv.address();
const origin = `http://127.0.0.1:${typeof addr === "object" && addr !== null ? addr.port : PORT}`;

let bad = 0;
let taps = 0;
const check = (name, ok, detail) => {
  if (!ok) bad += 1;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`);
};
const browser = await chromium.launch({ executablePath: process.env.CHROME, headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });

const tap = async (page, act) => {
  const node = page.locator(`[data-act="${act}"]`).first();
  await node.waitFor({ timeout: 15000 });
  await node.scrollIntoViewIfNeeded();
  const box = await node.boundingBox();
  if (box === null) throw new Error(`no ${act}`);
  taps += 1;
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
};
const tapSel = async (page, sel) => {
  const node = page.locator(sel).first();
  await node.waitFor({ timeout: 15000 });
  await node.scrollIntoViewIfNeeded();
  const box = await node.boundingBox();
  if (box === null) throw new Error(`no ${sel}`);
  taps += 1;
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
};
const press = async (page, name) => {
  const btn = page.getByRole("button", { name }).first();
  await btn.waitFor({ timeout: 15000 });
  await btn.scrollIntoViewIfNeeded();
  const box = await btn.boundingBox();
  if (box === null) throw new Error(name);
  await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2);
};
const closeSheet = async (page) => {
  const close = page.locator('.sheet [data-act="m:close"], .sheet [data-act="r:close"], .sheet [data-act="s:close"], .sheet [data-act="b:close"], .sheet [data-act="build:done"], .sheet [data-act="l:close"], .sheet [data-act="u:back"], .sheet [data-act="e:close"], .sheet [data-act="a:shut"], .sheet [aria-label="Close"]').last();
  if (await close.count()) {
    await close.click();
    await page.waitForTimeout(150);
  }
};
const loops = (page) => page.evaluate(async () => {
  const a = window.__raf;
  await new Promise((ok) => setTimeout(ok, 450));
  return window.__raf - a;
});
const tile = (page, kind) => page.evaluate((k) => document.querySelector(`.cell[data-tile="${k}"]:not(:has(.pill)):not([data-obj])`)?.getAttribute("data-act") ?? "", kind);

const SEED = "effect_01JDF5DEM00000000000000001";
const ARCHER = "unit_01JDAN00000000000000000002";
const LINE = "setup_01JDAT00000000000000000005";
const BASIC = "setup_01JDAT00000000000000000004";
const HOUSE = "asset_4e35d3f410735c07";

try {
  for (const [width, height] of [[390, 844], [360, 800]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: "light" });
    await ctx.addInitScript(() => {
      window.__raf = 0;
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (cb) => { window.__raf += 1; return raf(cb); };
    });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    const shot = async (name) => {
      if (SHOTS !== "") await page.screenshot({ path: join(SHOTS, `${width}-${name}.png`) });
    };
    const row = async (name, want, fn) => {
      taps = 0;
      try {
        const detail = await fn();
        const ok = errs.length === 0 && (want === null || taps <= want);
        check(`${name} @${width}`, ok, `${detail} · taps ${taps}${want === null ? "" : `/${want}`}${errs.length === 0 ? "" : ` · ${errs.join(" | ")}`}`);
      } catch (e) {
        check(`${name} @${width}`, false, String(e && e.message ? e.message : e).replace(/\s+/g, " ").slice(0, 300));
        for (let i = 0; i < 3; i += 1) await closeSheet(page);
      }
    };

    await page.goto(`${origin}/maker/`, { waitUntil: "load" });
    await press(page, "New project");
    await press(page, "Continue");
    await press(page, "Create");
    await page.waitForSelector(".toolbar");
    await page.waitForSelector(".cell i.pic");

    await row("0 landing map & bar (F3b/F4a/F4b)", 0, async () => {
      const got = await page.evaluate(() => {
        const tools = [...document.querySelectorAll(".toolbar .tool")].map((b) => ({ name: b.textContent?.trim(), h: Math.round(b.getBoundingClientRect().height), w: Math.round(b.getBoundingClientRect().width) }));
        const top = [...document.querySelectorAll("header.topbar [data-act]")].map((b) => b.getAttribute("data-act"));
        return {
          cells: document.querySelectorAll(".cell").length,
          bare: document.querySelectorAll(".cell.pic-on").length,
          pics: document.querySelectorAll(".cell i.pic").length,
          tall: document.querySelectorAll(".cell i.tall").length,
          words: [...document.querySelectorAll(".cell.pic-on > span:not([class])")].filter((s) => s.getBoundingClientRect().width > 0).length,
          tools, top,
          wide: document.documentElement.scrollWidth > window.innerWidth,
        };
      });
      const names = got.tools.map((t) => t.name).join("|");
      const ws = new Set(got.tools.map((t) => t.w));
      if (got.cells !== 54 || got.bare !== 54 || got.pics !== 54 || got.tall !== 9 || got.words !== 0 || names !== "Paint|Objects|Rules|More" || got.tools.some((t) => t.h < 56) || ws.size !== 1 || got.top.join("|") !== "m:menu|m:switch|s:test" || got.wide) {
        throw new Error(JSON.stringify(got));
      }
      await shot("01-landing");
      return `54 pics, 9 tall (6 units + 3 objects), bar ${names}`;
    });

    await row("1 Stages list (table row 1)", 1, async () => {
      await tap(page, "m:switch");
      await page.waitForSelector('[data-act="r:add"]');
      const txt = await page.locator(".sheet").innerText();
      if (!txt.includes("Demo stage") || !txt.includes("Maps")) throw new Error(txt.slice(0, 200));
      await shot("02-switcher");
      await closeSheet(page);
      return "stage-name switcher open";
    });

    await row("2 Maps / Add stage (table row 2)", 2, async () => {
      await tap(page, "m:switch");
      await tap(page, "r:add");
      await page.waitForSelector('[data-act="r:new"]');
      await closeSheet(page);
      await closeSheet(page);
      return "Add stage sheet open";
    });

    await row("3 Units list (table row 3, ☰ Units)", 2, async () => {
      await tap(page, "m:menu");
      await tap(page, "m:units");
      await page.waitForSelector(`[data-act="u:open:${ARCHER}"]`);
      const n = await page.locator('[data-act^="u:open:"]').count();
      if (n !== 7) throw new Error(`units ${n}`);
      await closeSheet(page);
      return "7 demo units";
    });

    await row("4 Unit page & abilities from map (table row 4)", 2, async () => {
      const cellAct = await page.evaluate(() => document.querySelector('.cell[aria-label*="Archer"]')?.getAttribute("data-act") ?? "");
      if (!cellAct) throw new Error("no Archer cell");
      await tap(page, cellAct);
      await tap(page, "s:edit");
      await page.waitForSelector(`[data-act="a:open:${LINE}"]`);
      const txt = await page.locator("body").innerText();
      if (!txt.includes("Archer") || !txt.includes("Line Shot")) throw new Error("missing Archer abilities");
      await shot("03-unit");
      await page.locator('[data-act="u:back"]').first().click();
      await page.waitForSelector(".toolbar");
      return "tap Archer -> Edit -> unit page";
    });

    await row("5 Levels & XP (table row 5)", 2, async () => {
      await tap(page, "m:menu");
      await tap(page, "m:levels");
      await page.waitForFunction(() => document.querySelector(".sheet")?.innerText.includes("Levels") ?? false, null, { timeout: 15000 });
      await closeSheet(page);
      return "Levels & XP sheet open";
    });

    await row("6 Effects + C-F5-1 Archer spark (table row 6)", 2, async () => {
      await tap(page, "m:menu");
      const menuMeta = await page.locator('[data-act="m:effects"]').innerText();
      if (!menuMeta.includes("1")) throw new Error(`effects meta: ${menuMeta}`);
      await tap(page, "m:effects");
      await page.waitForSelector(`[data-act="e:open:${SEED}"]`);
      const listTxt = await page.locator(".sheet").innerText();
      if (!listTxt.includes("Archer spark") || !listTxt.includes("1 ability uses this")) throw new Error(listTxt.slice(0, 200));
      await shot("04-effects-list");
      await page.locator(`[data-act="e:open:${SEED}"]`).click();
      await page.waitForSelector('[data-sheet="effect"] canvas[data-fx]');
      const effTxt = await page.locator('[data-sheet="effect"]').innerText();
      const box = await page.locator('[data-sheet="effect"] canvas[data-fx]').boundingBox();
      const hasBasic = await page.locator(`[data-act="e:use:${BASIC}"]`).count();
      if (!effTxt.includes("Used by · 1") && !effTxt.includes("USED BY · 1")) throw new Error(effTxt.slice(0, 200));
      if (!box || Math.round(box.height) !== 150 || hasBasic !== 1) throw new Error(JSON.stringify({ box, hasBasic }));
      await shot("05-archer-spark");
      await page.locator('[data-act="e:close"]').click();
      await page.waitForFunction(() => document.querySelector('[data-sheet="effect"]') === null, null, { timeout: 15000 });
      await closeSheet(page);
      const rAF = await loops(page);
      const canv = await page.locator("canvas[data-fx]").count();
      if (rAF !== 0 || canv !== 0) throw new Error(`leaked rAF ${rAF} canvases ${canv}`);
      return "Effects 1, Archer spark Used by · 1, 150 px preview, 0 leaked loops";
    });

    await row("7 Effect row on ability page + preview (table row 7)", 4, async () => {
      const cellAct = await page.evaluate(() => document.querySelector('.cell[aria-label*="Archer"]')?.getAttribute("data-act") ?? "");
      await tap(page, cellAct);
      await tap(page, "s:edit");
      await tap(page, `a:open:${LINE}`);
      await page.waitForSelector("canvas[data-fx]");
      const box = await page.locator("canvas[data-fx]").boundingBox();
      const picked = await page.locator(`[data-act="a:fx:${SEED}"]`).getAttribute("aria-pressed");
      if (!box || Math.round(box.height) !== 150 || picked !== "true") throw new Error(JSON.stringify({ box, picked }));
      await page.locator('[data-act="a:shut"]').click();
      await page.waitForFunction(() => document.querySelector('[data-act="a:shut"]') === null, null, { timeout: 15000 });
      await page.locator('[data-act="u:back"]').click();
      await page.waitForSelector(".toolbar");
      const rAF = await loops(page);
      if (rAF !== 0) throw new Error(`leaked rAF ${rAF}`);
      return "Line Shot Effect row shows Archer spark picked + 150 px preview";
    });

    await row("8 Test from top bar (table row 8)", 1, async () => {
      await tap(page, "s:test");
      await page.waitForFunction(() => window.__play !== undefined && window.__driver !== undefined && window.__driver.stats.draws > 0 && window.__play.scene().units.filter((u) => u.sprite.startsWith("asset_")).length === 6, null, { timeout: 15000 });
      const got = await page.evaluate(() => {
        const s = window.__play.scene();
        return { w: s.tileW, h: s.tileH, units: s.units.filter((u) => u.sprite.startsWith("asset_")).length, objs: s.objects.length };
      });
      if (got.w !== 32 || got.h !== 32 || got.units !== 6 || got.objs < 3) throw new Error(JSON.stringify(got));
      await shot("06-test");
      await page.locator("#back-maker").click();
      await page.waitForSelector(".toolbar");
      return `Test 32 px, ${got.units} units, ${got.objs} objects, back clean`;
    });

    await row("9 Build game (table row 9)", 2, async () => {
      await tap(page, "m:menu");
      await tap(page, "build");
      await page.waitForSelector('[data-sheet="build"]', { timeout: 20000 });
      await closeSheet(page);
      await closeSheet(page);
      return "Build game sheet open";
    });

    await row("10a Rules tool (table row 10)", 1, async () => {
      await tap(page, "s:tool:rules");
      await page.waitForSelector('[data-act="r:close"]');
      await closeSheet(page);
      return "Rules sheet open";
    });

    for (const [act, title] of [["art", "Background"], ["view", "View"], ["fresh", "Start new"], ["resize", "Resize"], ["rename", "Rename"]]) {
      await row(`10b More -> ${act} (table row 10)`, 2, async () => {
        await tap(page, "s:tool:more");
        await tap(page, `s:more:${act}`);
        await page.waitForSelector(".sheet");
        const h = await page.locator(".sheet h2").first().textContent();
        if (title !== "" && h?.trim() !== title) throw new Error(`sheet ${h}`);
        await closeSheet(page);
        return `More -> ${act} ("${h?.trim()}")`;
      });
    }

    await row("10c Simple blocks on & off (F3b)", 3, async () => {
      await tap(page, "s:tool:more");
      await tap(page, "s:more:view");
      await tap(page, "s:simple");
      await closeSheet(page);
      const offPics = await page.locator(".cell i.pic").count();
      if (offPics !== 0) throw new Error(`pics ${offPics}`);
      await page.locator('[data-act="s:tool:more"]').click();
      await page.locator('[data-act="s:more:view"]').click();
      await page.locator('[data-act="s:simple"]').click();
      await closeSheet(page);
      const backPics = await page.locator(".cell i.pic").count();
      const backTall = await page.locator(".cell i.tall").count();
      if (backPics !== 54 || backTall !== 9) throw new Error(`back ${backPics}/${backTall}`);
      return "Simple blocks toggles cleanly (54 pics, 9 tall restored)";
    });

    await row("11 Paint + Undo chip (table row 11, F4a/F3b)", 1, async () => {
      await page.locator('.toolbar [data-act="s:tool:paint"]').click();
      await page.locator('[data-act="s:paint:water"]').click();
      const cellAct = await tile(page, "floor");
      await page.locator(`[data-act="${cellAct}"]`).click();
      await page.locator('.toolbar [data-act="s:tool:paint"]').click();
      await page.waitForSelector(".undo-chip");
      await tapSel(page, ".undo-chip");
      await page.waitForFunction(() => document.querySelector(".undo-chip") === null, null, { timeout: 15000 });
      return `painted ${cellAct}, Undo chip undid in 1 tap`;
    });

    await row("12 Objects tool ghost & Cancel (F4b2b)", null, async () => {
      await tap(page, "s:tool:objects");
      const sub = await page.locator(".tool-sheet .sub").first().textContent();
      if (sub?.trim() !== "Pick art, then tap a tile.") throw new Error(`sub ${sub}`);
      await tap(page, `s:art:${HOUSE}`);
      await tap(page, "s:cell:1,1");
      await page.waitForSelector('[data-act="s:put"]');
      const h = Math.round((await page.locator('[data-act="s:put"]').boundingBox())?.height ?? 0);
      if (h < 44) throw new Error(`Place here ${h} px`);
      await tap(page, "s:ghost-cancel");
      const ghosts = await page.locator(".cell[data-ghost]").count();
      await page.locator('.toolbar [data-act="s:tool:objects"]').click();
      if (ghosts !== 0) throw new Error(`ghosts ${ghosts}`);
      return `house ghost shown, Place here ${h} px, Cancel cleared`;
    });

    await row("13 Add ability compact cards (F5)", null, async () => {
      await tap(page, "m:menu");
      await tap(page, "m:units");
      await tap(page, `u:open:${ARCHER}`);
      await tap(page, "g:open");
      const act = await page.locator('[data-goal="Attack"]').getAttribute("data-act");
      await tap(page, act ?? "");
      await page.waitForSelector(".reach-grid.mini");
      const got = await page.evaluate(() => ({
        eyebrow: document.querySelector('[data-sheet="cards"] .eyebrow')?.textContent,
        looks: document.body.innerText.includes("Looks: 10 built-in effects"),
        added: document.querySelectorAll('[data-sheet="cards"] .added').length,
        minis: document.querySelectorAll(".reach-grid.mini").length,
        heights: [...document.querySelectorAll("button.card.ability-add")].map((b) => Math.round(b.getBoundingClientRect().height)),
      }));
      if (got.eyebrow !== "Attack · 2" || !got.looks || got.added !== 2 || got.minis !== 2 || got.heights.some((h) => h < 64)) {
        throw new Error(JSON.stringify(got));
      }
      await page.locator('[data-sheet="cards"] [data-act="g:back"]').click();
      await page.locator('[data-sheet="goals"] [data-act="g:close"]').click();
      await page.locator('[data-act="u:back"]').click();
      await closeSheet(page);
      await page.waitForSelector(".toolbar");
      return `${got.eyebrow}, ${got.added} Added, ${got.minis} minis, heights ${got.heights.join("/")}`;
    });

    await row("14 F2b My games toast observation", null, async () => {
      await page.locator('.toolbar [data-act="s:tool:paint"]').click();
      await page.locator('[data-act="s:paint:water"]').click();
      const cellAct = await tile(page, "floor");
      await page.locator(`[data-act="${cellAct}"]`).click();
      await page.locator('.toolbar [data-act="s:tool:paint"]').click();
      await tap(page, "m:menu");
      await tap(page, "m:games");
      await page.waitForFunction(() => document.body.innerText.includes("My games"), null, { timeout: 15000 });
      const toast = await page.locator(".toast").count();
      const rAF = await loops(page);
      if (rAF !== 0) throw new Error(`leaked rAF ${rAF}`);
      return `My games reached, toast count=${toast} (F2b observation only, no fix in F6), 0 loops`;
    });

    await ctx.close();
  }
  if (bad === 0) console.log("SMOKE PASS");
  else {
    console.log(`SMOKE FAIL (${bad})`);
    process.exitCode = 1;
  }
} finally {
  await browser.close();
  srv.close();
  rmSync(www, { recursive: true, force: true });
}
