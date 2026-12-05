// F4a tap-path smoke and handback shots (EA kit; F6 adopts its rows).
// Usage: PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f4a-tools/tap-path.mjs <worktree> [port] [shot dir]
// Runs at 390x844 and 360x800 on a fresh demo project. Each row taps from the stage editor and counts taps.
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
const [, , WT, PORT = "8871", SHOTS = ""] = process.argv;
if (!WT) {
  console.error("usage: node tap-path.mjs <worktree> [port] [shot dir]");
  process.exit(2);
}
const root = resolve(WT);
const { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f4a-tap-"));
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
const look = (page) => page.evaluate(() => {
  const tools = [...document.querySelectorAll(".toolbar .tool")].map((b) => ({ name: b.textContent, on: b.getAttribute("aria-pressed"), w: Math.round(b.getBoundingClientRect().width), h: b.getBoundingClientRect().height }));
  const small = [...document.querySelectorAll("button")].map((b) => b.getBoundingClientRect()).filter((r) => r.width > 0 && (r.width < 48 || r.height < 48)).length;
  const top = [...document.querySelectorAll(".topbar [data-act]")].map((b) => b.getAttribute("data-act"));
  return { tools, small, top, wide: document.documentElement.scrollWidth > window.innerWidth, sheet: (document.querySelector(".sheet h2") ?? document.querySelector(".tool-sheet h2"))?.textContent ?? "", undo: document.querySelector(".undo-chip") !== null, add: document.body.innerText.includes("Add here") };
});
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
    await row("1 bar", null, async () => {
      const got = await look(page);
      const names = got.tools.map((t) => t.name).join("|");
      const widths = new Set(got.tools.map((t) => t.w));
      if (names !== "Paint|Objects|Rules|More" || got.tools.some((t) => t.on !== "false" || t.h < 56) || widths.size !== 1 || got.top.join("|") !== "m:menu|m:switch|s:test" || got.wide || got.small > 0) throw new Error(JSON.stringify(got));
      await shot("01-bar");
      return `${names}, each ${[...widths][0]} px, top ${got.top.join(" ")}`;
    });
    await row("2 paint", 3, async () => {
      await tap(page, "s:tool:paint");
      await shot("02-paint");
      await tap(page, "s:paint:water");
      const cell = await tile(page, "floor");
      await tap(page, cell);
      const got = await look(page);
      const line = await page.locator(".tool-sheet .sub[role=status]").textContent();
      if (got.sheet !== "Paint" || line !== "Painting Water · Tap more tiles" || got.undo || got.add || got.wide) throw new Error(JSON.stringify({ got, line }));
      await shot("03-paint-picked");
      return `${cell} painted, "${line}"`;
    });
    await row("3 close paint, Undo chip", 1, async () => {
      await tap(page, "s:tool:paint");
      await page.waitForSelector(".undo-chip");
      await shot("04-undo-after-close");
      return "Undo chip shown";
    });
    await row("4 rules", 1, async () => {
      await tap(page, "s:tool:rules");
      await page.waitForFunction(() => document.querySelector('.toolbar [data-act="s:tool:rules"]')?.getAttribute("aria-pressed") === "true" && document.querySelector(".sheet") !== null);
      await shot("05-rules");
      await page.locator('[data-act="r:close"], .sheet [aria-label="Close"]').first().click();
      return "rules sheet up, Rules marked";
    });
    for (const [act, name, title] of [["art", "06-more-art", ""], ["view", "07-more-view", "View"], ["fresh", "08-more-fresh", "Start new"], ["resize", "09-more-resize", "Resize"], ["rename", "10-more-rename", "Rename"]]) {
      await row(`5 more ${act}`, 2, async () => {
        await tap(page, "s:tool:more");
        if (act === "art") await shot("06-more");
        await tap(page, `s:more:${act}`);
        await page.waitForFunction(() => document.querySelector(".tool-sheet") === null && document.querySelector(".sheet") !== null);
        const got = await look(page);
        if (title !== "" && got.sheet !== title) throw new Error(JSON.stringify(got));
        await shot(name);
        await page.locator('.sheet [data-act$=":close"], .sheet [data-act="s:close"], .sheet [data-act="b:close"]').first().click();
        await page.waitForTimeout(150);
        return `More → ${act} → "${got.sheet}"`;
      });
    }
    await row("6 objects, one stage", 2, async () => {
      await tap(page, "s:tool:objects");
      const off = await page.locator('.tool-sheet .pick[disabled]').count();
      const line = await page.locator(".tool-sheet .sub").first().textContent();
      if (off !== 3 || line !== "Add a second stage to link to.") throw new Error(`${off} ${line}`);
      await shot("11-objects-one-stage");
      await tap(page, "s:tool:objects");
      return line;
    });
    await tap(page, "m:switch");
    await tap(page, "r:add");
    await tap(page, "r:new");
    await page.waitForSelector(".toolbar");
    await row("7 objects, door, goes to", 3, async () => {
      await tap(page, "s:tool:objects");
      await tap(page, "s:aim:door");
      await shot("12-objects-picked");
      const cell = await tile(page, "floor");
      await tap(page, cell);
      const got = await look(page);
      if (got.sheet !== "Door goes to" || got.add) throw new Error(JSON.stringify(got));
      await shot("13-objects-goes-to");
      await page.locator('.sheet [data-act^="s:to:"]').first().click();
      await page.waitForFunction(() => document.querySelector(".sheet") === null && document.querySelector('.tool-sheet[data-sheet="objects"]') !== null);
      const word = await page.locator(`[data-act="${cell}"]`).getAttribute("aria-label");
      if (!String(word).includes("Door")) throw new Error(`cell ${word}`);
      return `${cell} linked, Objects still open, pick cleared`;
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
