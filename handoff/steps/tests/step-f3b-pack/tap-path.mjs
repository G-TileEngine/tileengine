// F3b tap-path smoke and handback shots (EA kit; extends F4a's, F6 adopts its rows).
// Usage: PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f3b-pack/tap-path.mjs <worktree> [port] [shot dir]
// Runs at 390x844 and 360x800 on a fresh demo project (the ART2 pack). Each row taps from the stage editor and counts taps (card line 1).
// Prints "ok"/"FAIL" lines and SMOKE PASS or SMOKE FAIL; with a shot dir it saves the card's shots as <width>-<name>.png.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core";
const req = createRequire(PW.endsWith("/") ? PW : `${PW}/`);
const { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8872", SHOTS = ""] = process.argv;
if (!WT) {
  console.error("usage: node tap-path.mjs <worktree> [port] [shot dir]");
  process.exit(2);
}
const root = resolve(WT);
const { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f3b-tap-"));
build(www, "0".repeat(40), root, true);
if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8" };
const srv = createServer((rq, rs) => {
  let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0]));
  if (path === "/") path = "/index.html";
  if (path.endsWith("/")) path += "index.html";
  const file = resolve(www, "." + path);
  if (!file.startsWith(www + sep)) {
    rs.writeHead(403);
    rs.end("no");
    return;
  }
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
let bad = 0;
const check = (name, ok, detail) => {
  if (!ok) bad += 1;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`);
};
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
let taps = 0;
const tap = async (page, act) => {
  const node = page.locator(`[data-act="${act}"]`).first();
  await node.waitFor({ timeout: 15000 });
  await node.scrollIntoViewIfNeeded();
  const box = await node.boundingBox();
  if (box === null) throw new Error(`no ${act}`);
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(150);
  taps += 1;
};
const press = async (page, name) => {
  const btn = page.getByRole("button", { name }).first();
  await btn.waitFor({ timeout: 15000 });
  await btn.click();
  await page.waitForTimeout(100);
};
const map = (page) => page.evaluate(() => ({ cells: document.querySelectorAll(".cell").length, bare: document.querySelectorAll(".cell.pic-on").length, pics: document.querySelectorAll(".cell i.pic").length, tall: document.querySelectorAll(".cell i.tall").length, words: [...document.querySelectorAll(".cell.pic-on > span:not([class])")].filter((s) => s.getBoundingClientRect().width > 0).length, meta: document.querySelector('[data-act="s:more:view"] .meta')?.textContent ?? "" }));
const picAt = (page, act) => page.evaluate((a) => document.querySelector(`[data-act="${a}"] i.pic`)?.getAttribute("style") ?? "", act);
const tile = (page, kind) => page.evaluate((k) => document.querySelector(`.cell[data-tile="${k}"]:not(:has(.pill))`)?.getAttribute("data-act") ?? "", kind);
try {
  for (const [width, height] of [[390, 844], [360, 800]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: "light" });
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
        check(`${name} @${width}`, false, String(e && e.message ? e.message : e));
      }
    };
    await page.goto(`http://127.0.0.1:${PORT}/maker/`, { waitUntil: "load" });
    await press(page, "New project");
    await press(page, "Continue");
    await press(page, "Create");
    await page.waitForSelector(".toolbar");
    await row("1 map on landing", 0, async () => {
      await page.waitForSelector(".cell i.pic");
      const got = await map(page);
      if (got.cells !== 54 || got.bare !== 54 || got.pics !== 54 || got.tall !== 6 || got.words !== 0) throw new Error(JSON.stringify(got));
      await shot("01-map");
      return `${got.pics} ground pictures, ${got.tall} pack units, no words on picture cells`;
    });
    await row("2 paint pond, one tile", 3, async () => {
      await tap(page, "s:tool:paint");
      const sw = await page.locator(".tool-sheet .pick i.sw").count();
      await tap(page, "s:paint:water");
      await shot("02-paint-pond");
      const cell = await tile(page, "floor");
      const before = await picAt(page, cell);
      await tap(page, cell);
      const after = await picAt(page, cell);
      const line = await page.locator(".tool-sheet .sub[role=status]").textContent();
      if (sw !== 3 || before === after || line !== "Painting Water · Tap more tiles") throw new Error(JSON.stringify({ sw, before, after, line }));
      await shot("03-paint-tapped");
      return `3 picture chips, ${cell} redrawn as pond`;
    });
    await row("3 close paint", 1, async () => {
      await tap(page, "s:tool:paint");
      await page.waitForSelector(".undo-chip");
      return "Undo chip shown";
    });
    await row("4 More, View, Simple blocks on", 3, async () => {
      await tap(page, "s:tool:more");
      const meta = (await map(page)).meta;
      await tap(page, "s:more:view");
      await tap(page, "s:simple");
      await shot("04-view-simple-on");
      await page.locator('.sheet [data-act="s:close"]').first().click();
      await page.waitForTimeout(150);
      const got = await map(page);
      if (meta !== "Grid lines on · Simple blocks off" || got.bare !== 0 || got.pics !== 0 || got.tall !== 0) throw new Error(JSON.stringify({ meta, got }));
      await shot("05-map-simple-on");
      return `More read "${meta}" before the tap; today's blocks`;
    });
    await row("5 Simple blocks off again", 3, async () => {
      await tap(page, "s:tool:more");
      const meta = (await map(page)).meta;
      await tap(page, "s:more:view");
      await tap(page, "s:simple");
      await page.locator('.sheet [data-act="s:close"]').first().click();
      await page.waitForTimeout(150);
      const got = await map(page);
      if (meta !== "Grid lines on · Simple blocks on" || got.pics !== 54 || got.words !== 0) throw new Error(JSON.stringify({ meta, got }));
      await shot("06-map-simple-off");
      return `More read "${meta}" before the tap; pictures back`;
    });
    await row("6 Test", 1, async () => {
      await tap(page, "s:test");
      await page.waitForFunction(() => window.__play !== undefined && window.__driver !== undefined && window.__driver.stats.draws > 0 && window.__play.scene().units.filter((u) => u.sprite.startsWith("asset_")).length === 6, null, { timeout: 15000 });
      await page.evaluate(() => window.__hud?.hideBanner?.());
      await page.waitForTimeout(400);
      const got = await page.evaluate(() => { const s = window.__play.scene(); return { w: s.tileW, h: s.tileH, ground: s.layers[0]?.tileset ?? "", units: s.units.filter((u) => u.sprite.startsWith("asset_")).length }; });
      if (got.w !== 32 || got.h !== 32 || !got.ground.startsWith("asset_") || got.units !== 6) throw new Error(JSON.stringify(got));
      await shot("07-test");
      if (SHOTS !== "" && width === 390) await page.screenshot({ path: join(SHOTS, "coherence-map-390.png") });
      return `Test at ${got.w} px, ground ${got.ground}, ${got.units} pack units`;
    });
    await ctx.close();
  }
} finally {
  await browser.close();
  srv.close();
  rmSync(www, { recursive: true, force: true });
}
console.log(bad === 0 ? "SMOKE PASS" : `SMOKE FAIL (${bad})`);
process.exit(bad === 0 ? 0 : 1);
