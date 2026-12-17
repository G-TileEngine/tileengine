// F5 Abilities and effects tap-path smoke (EA kit): compact ability cards, Added, swatches, live preview, Use it on…, and the preview loop's life (Law 13).
// Usage: PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f5/tap-path.mjs <worktree> [port] [shot dir]
// Runs at 390x844, 360x800, and 390x844 with prefers-reduced-motion: reduce, on a fresh demo project.
// Prints "ok"/"FAIL" lines and SMOKE PASS or SMOKE FAIL; with a shot dir it saves the shots as <name>.png.
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core";
const req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8895", SHOTS = ""] = process.argv;
if (!WT) { console.error("usage: node smoke.mjs <worktree> [port]"); process.exit(2); }
const root = resolve(WT), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f5-tap-")); build(www, "0".repeat(40), root, true);
if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME, headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).first(); await node.waitFor({ timeout: 15000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) throw new Error(`no ${act}`); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
const press = async (page, name) => { const btn = page.getByRole("button", { name }).first(); await btn.waitFor({ timeout: 15000 }); await btn.scrollIntoViewIfNeeded(); const box = await btn.boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); };


let savedId = "";
const ARCHER = "unit_01JDAN00000000000000000002", LINE = "setup_01JDAT00000000000000000005", BASIC = "setup_01JDAT00000000000000000004";
/** Total requestAnimationFrame calls since the page loaded. */
const total = (page) => page.evaluate(() => window.__raf);
/** requestAnimationFrame calls over the next 600 ms. */
const loops = (page) => page.evaluate(async () => { const a = window.__raf; await new Promise((ok) => setTimeout(ok, 600)); return window.__raf - a; });
/** The preview canvas over 1.8 s: size, radius, caption, how many different pictures, and whether it is blank. */
const frames = (page) => page.evaluate(async () => {
  const c = document.querySelector("canvas[data-fx]");
  if (!c) return { n: 0 };
  const seen = new Set();
  for (let i = 0; i < 18; i++) {
    seen.add(c.toDataURL());
    await new Promise((ok) => setTimeout(ok, 100));
  }
  const one = [...seen][0];
  return { n: 1, w: c.clientWidth, h: c.clientHeight, distinct: seen.size, moves: seen.size > 1, blank: one.length < 2000, r: getComputedStyle(c).borderRadius, cap: c.parentElement?.querySelector("figcaption")?.textContent };
});
/** Reduced motion: the preview's own frames since it was mounted, and whether the picture shows the board (not only the clear colour). */
const still = async (page, before) => {
  const drawn = await total(page) - before;
  const board = await page.evaluate(() => {
    const c = document.querySelector("canvas[data-fx]"), g = c?.getContext("2d");
    if (!c || !g) return 0;
    const d = g.getImageData(0, 0, c.width, c.height).data, colours = new Set();
    for (let i = 0; i < d.length; i += 16) colours.add((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]);
    return colours.size;
  });
  return { drawn, colours: board };
};
try {
  const run = async (width, height, reduce) => {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, colorScheme: "light", reducedMotion: reduce ? "reduce" : "no-preference" });
    await ctx.addInitScript(() => { window.__raf = 0; const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (cb) => { window.__raf += 1; return raf(cb); }; });
    const page = await ctx.newPage(); const errs = []; page.on("pageerror", (e) => errs.push(String(e))); const tag = width + (reduce ? " reduce" : "");
    const shot = async (name) => { if (width === 390 && !reduce && SHOTS !== "") await page.screenshot({ path: join(SHOTS, name + ".png") }); };
    const step = async (name, fn) => { try { const d = await fn(); check(name + " @" + tag, errs.length === 0, errs.length === 0 ? (d ?? "ok") : errs.join(" | ")); } catch (e) { check(name + " @" + tag, false, String(e && e.message ? e.message : e).replace(/\s+/g, " ").slice(0, 300)); } };
    await page.goto(origin + "/maker/", { waitUntil: "load" });
    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create");
    await page.waitForFunction(() => document.querySelectorAll(".cell").length > 0, null, { timeout: 15000 });
    await step("0 idle maker has no rAF loop", async () => { const n = await loops(page); if (n > 0) throw new Error("rAF " + n); return "rAF 0/600ms"; });
    await step("1 Add ability cards", async () => {
      await tap(page, "m:menu"); await tap(page, "m:units"); await tap(page, "u:open:" + ARCHER); await tap(page, "g:open");
      await page.waitForFunction(() => document.querySelector('[data-goal="Attack"]') !== null, null, { timeout: 15000 });
      const goal = await page.evaluate(() => document.querySelector('[data-goal="Attack"]').textContent);
      const act = await page.evaluate(() => document.querySelector('[data-goal="Attack"]').getAttribute("data-act")); await tap(page, act);
      await page.waitForFunction(() => document.querySelectorAll(".reach-grid.mini").length > 0, null, { timeout: 15000 });
      const got = await page.evaluate(() => ({ eyebrow: document.querySelector('[data-sheet="cards"] .eyebrow')?.textContent, looks: document.body.innerText.includes("Looks: 10 built-in effects"), added: document.querySelectorAll('[data-sheet="cards"] .added').length, minis: document.querySelectorAll(".reach-grid.mini").length, cells: [...document.querySelectorAll(".reach-grid.mini")].map((g) => g.children.length), heights: [...document.querySelectorAll("button.card.ability-add")].map((b) => Math.round(b.getBoundingClientRect().height)), sheetWide: document.querySelector('[data-sheet="cards"] .sheet').scrollWidth > document.querySelector('[data-sheet="cards"] .sheet').clientWidth }));
      if (!goal.includes("Attack · 2") || got.eyebrow !== "Attack · 2" || !got.looks || got.added !== 2 || got.minis !== 2 || got.cells.some((n) => n !== 25) || got.heights.some((h) => h < 64) || got.sheetWide) throw new Error(JSON.stringify({ goal, ...got }));
      await shot("f5-01-cards"); return JSON.stringify({ goal, ...got });
    });
    await step("2 Added opens ability, Effect preview runs" + (reduce ? " (reduced motion: one still, loop stopped)" : ""), async () => {
      const before = await total(page);
      await tap(page, "g:have:" + LINE);
      await page.waitForFunction(() => document.querySelector("canvas[data-fx]") !== null && document.querySelector('[data-act="a:shut"]') !== null, null, { timeout: 15000 });
      await page.waitForTimeout(500);
      const f = await frames(page), n = await loops(page), canv = await page.evaluate(() => document.querySelectorAll("canvas[data-fx]").length), st = await still(page, before);
      const motion = reduce ? !f.moves && n === 0 && st.drawn === 2 && st.colours > 3 : f.moves && n >= 1;
      if (f.h !== 150 || f.r !== "16px" || f.blank || canv !== 1 || !motion) throw new Error(JSON.stringify({ ...f, n, canv, ...st }));
      await page.locator("canvas[data-fx]").scrollIntoViewIfNeeded(); await shot("f5-02-ability-preview"); return JSON.stringify({ ...f, rafPer600ms: n, canvases: canv, ...(reduce ? st : {}) });
    });
    await step("3 close ability: 0 loops", async () => {
      await tap(page, "a:shut"); await page.waitForFunction(() => document.querySelector('[data-act="a:shut"]') === null, null, { timeout: 15000 });
      const n = await loops(page), c = await page.evaluate(() => document.querySelectorAll("canvas[data-fx]").length); if (n !== 0 || c !== 0) throw new Error("rAF " + n + " canvases " + c); return "rAF 0, canvases 0";
    });
    await step("4 Effects: new effect, swatch, preview, Use it on" + (reduce ? " (reduced motion: one still, loop stopped)" : ""), async () => {
      if (await page.locator('[data-act="u:back"]').count()) await tap(page, "u:back");
      if (await page.locator('[data-act="m:close"]').count()) await tap(page, "m:close");
      await tap(page, "m:menu"); await tap(page, "m:effects");
      const before = await total(page);
      await tap(page, "e:new");
      await page.waitForFunction(() => document.querySelector('[data-sheet="effect"] canvas[data-fx]') !== null, null, { timeout: 15000 });
      const sw = await page.evaluate(() => [...document.querySelectorAll('[data-act^="k:pick:tint_ramp:"] .sw')].map((s) => s.getAttribute("data-ramp")));
      const fire = await page.locator('[data-act="k:pick:tint_ramp:fire"]').count();
      if (fire) { await tap(page, "k:pick:tint_ramp:fire"); await page.waitForFunction(() => document.querySelector('[data-act="k:pick:tint_ramp:fire"]')?.getAttribute("aria-pressed") === "true", null, { timeout: 15000 }); }
      await page.waitForTimeout(400);
      const f = await frames(page), n = await loops(page), st = await still(page, before);
      await shot("f5-03-effect-page");
      await tap(page, "e:use:" + LINE); await page.waitForFunction(() => document.body.innerText.includes("Used by · 1") || document.body.innerText.includes("USED BY · 1"), null, { timeout: 15000 });
      const saved = await page.evaluate((line) => { const s = JSON.parse(window.__read()["setups/" + line + ".json"]); return s.answers?.effect?.value ?? null; }, LINE);
      savedId = typeof saved === "string" ? saved : "";
      const offer = await page.locator('[data-act="e:use:' + BASIC + '"]').count();
      const live = await page.evaluate(() => document.querySelectorAll("canvas[data-fx]").length);
      const motion = reduce ? !f.moves && n === 0 && st.colours > 3 : f.moves && n >= 1;
      if (sw.length !== 8 || !fire || f.h !== 150 || f.blank || !motion || typeof saved !== "string" || !saved.startsWith("effect_") || offer !== 1 || live !== 1) throw new Error(JSON.stringify({ sw, fire, ...f, n, saved, offer, live, ...st }));
      await shot("f5-04-used-by"); return JSON.stringify({ swatches: sw.join(","), ...f, rafPer600ms: n, saved, canvases: live, ...(reduce ? st : {}) });
    });
    await step("5 hide page: 0 loops; show again: " + (reduce ? "a new still, then stopped" : "1 loop"), async () => {
      const set = (v) => page.evaluate((v) => { Object.defineProperty(document, "visibilityState", { configurable: true, get: () => v }); document.dispatchEvent(new Event("visibilitychange")); }, v);
      await set("hidden"); const hid = await loops(page);
      const before = await total(page);
      await set("visible"); await page.waitForTimeout(800);
      const back = await loops(page), again = await total(page) - before, st = await still(page, before);
      const ok = reduce ? back === 0 && again === 2 && st.colours > 3 : back >= 1;
      if (hid !== 0 || !ok) throw new Error("hidden " + hid + " shown " + back + " frames " + again + " colours " + st.colours);
      return "hidden rAF 0, shown rAF/600ms " + back + (reduce ? ", frames drawn " + again + ", colours " + st.colours : "");
    });
    await step("6 Back from effect: 0 loops, 0 canvases", async () => {
      await tap(page, "e:close"); await page.waitForFunction(() => document.querySelector('[data-sheet="effect"]') === null, null, { timeout: 15000 });
      if (await page.locator('[data-act="m:close"]').count()) await tap(page, "m:close");
      const n = await loops(page), c = await page.evaluate(() => document.querySelectorAll("canvas[data-fx]").length); if (n !== 0 || c !== 0) throw new Error("rAF " + n + " canvases " + c); return "rAF 0, canvases 0";
    });
    await step("7 My games from the menu with the effect preview open: 0 loops, 0 canvases", async () => {
      await tap(page, "m:menu"); await tap(page, "m:effects"); await tap(page, "e:open:" + savedId);
      await page.waitForFunction(() => document.querySelector('[data-sheet="effect"] canvas[data-fx]') !== null, null, { timeout: 15000 });
      await page.waitForTimeout(400);
      await page.evaluate(() => { document.querySelector('[data-act="m:menu"]')?.click(); });
      await page.waitForFunction(() => document.querySelector('[data-act="m:games"]') !== null, null, { timeout: 15000 });
      await page.evaluate(() => { document.querySelector('[data-act="m:games"]')?.click(); });
      await page.waitForFunction(() => document.querySelector('[data-act="continue"], .hero') !== null || document.body.innerText.includes("New project"), null, { timeout: 15000 });
      const n = await loops(page), c = await page.evaluate(() => document.querySelectorAll("canvas[data-fx]").length);
      if (n !== 0 || c !== 0) throw new Error("rAF " + n + " canvases " + c);
      return "rAF 0, canvases 0";
    });
    await ctx.close();
  };
  await run(390, 844, false); await run(360, 800, false); await run(390, 844, true);
  if (bad === 0) console.log("SMOKE PASS"); else { console.log("SMOKE FAIL"); process.exitCode = 1; }
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
