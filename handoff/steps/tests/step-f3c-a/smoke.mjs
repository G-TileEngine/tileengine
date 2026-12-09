// Step F3c-a Test smoke (kit, not counted). PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f3c-a/smoke.mjs <repo> <port> [shot dir]
// Builds the maker, makes a fresh demo project (the ART2 pack), taps Test at 390x844 and 360x800, and checks the unit contact shadows on the real board:
// every multiply draw is a small stamp, darkens exactly its stamped pixels by the 12/32 shade-ink factor, leaves the rest alone, and the six pack units each get one.
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core", req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8873", SHOTS = ""] = process.argv;
if (!WT) { console.error("usage: node smoke.mjs <repo> <port> [shot dir]"); process.exit(2); }
const root = resolve(WT), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f3c-a-")); build(www, "0".repeat(40), root, true); if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8", ".png": "image/png" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const press = async (page, name) => { const btn = page.getByRole("button", { name }); await btn.first().waitFor({ timeout: 15000 }); await btn.first().scrollIntoViewIfNeeded(); const box = await btn.first().boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); await page.waitForTimeout(80); };
/** Wraps drawImage: each multiply draw reads the target before and after, and checks every stamped art pixel against dst * (1 - a + a * ink / 255) (a = 96/255, ink 30,20,36) and every unstamped pixel against no change. */
const WRAP = () => {
  const orig = CanvasRenderingContext2D.prototype.drawImage, INK = [30, 20, 36], A = 96 / 255;
  window.__mul = { draws: [], max: 60 };
  CanvasRenderingContext2D.prototype.drawImage = function (img, ...a) {
    const log = window.__mul;
    if (this.globalCompositeOperation !== "multiply" || a.length !== 8 || log.draws.length >= log.max) return orig.call(this, img, ...a);
    const [sx, sy, sw, sh, dx, dy, dw, dh] = a, s = dw / sw, x0 = Math.round(dx), y0 = Math.round(dy), w = Math.round(dw), h = Math.round(dh), c = this.canvas;
    const row = { sw, sh, dx, dy, s, inside: x0 >= 0 && y0 >= 0 && x0 + w <= c.width && y0 + h <= c.height, stamped: 0, darkened: 0, wrong: 0, bleed: 0, small: img.width <= 64 && img.height <= 64 };
    if (!row.inside) { log.draws.push(row); return orig.call(this, img, ...a); }
    const before = this.getImageData(x0, y0, w, h).data, mask = img.getContext("2d").getImageData(sx, sy, sw, sh).data;
    orig.call(this, img, ...a);
    const after = this.getImageData(x0, y0, w, h).data;
    for (let j = 0; j < sh; j += 1) for (let i = 0; i < sw; i += 1) {
      const px = Math.min(w - 1, Math.floor((i + 0.5) * s)), py = Math.min(h - 1, Math.floor((j + 0.5) * s)), at = (py * w + px) * 4, on = mask[(j * sw + i) * 4 + 3] === 96;
      for (let ch = 0; ch < 3; ch += 1) {
        const want = on ? before[at + ch] * (1 - A + (A * INK[ch]) / 255) : before[at + ch];
        if (Math.abs(after[at + ch] - want) > 3) { if (on) row.wrong += 1; else row.bleed += 1; }
      }
      if (on) { row.stamped += 1; if (after[at] < before[at] || before[at] === 0) row.darkened += 1; }
    }
    log.draws.push(row);
  };
};
try {
  for (const [width, height] of [[390, 844], [360, 800]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errs = [], ext = [];
    page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    page.on("request", (r) => { const u = r.url(); if (!(u.startsWith(origin) || u.startsWith("data:") || u.startsWith("blob:"))) ext.push(u); });
    await page.addInitScript(WRAP);
    await page.goto(`${origin}/maker/`, { waitUntil: "load" });
    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); await page.waitForSelector(".toolbar");
    await press(page, "Test");
    await page.waitForFunction(() => location.search.includes("project=") && window.__play !== undefined && window.__driver.stats.draws > 0, null, { timeout: 20000 });
    await page.evaluate(() => { window.__hud?.hideBanner(); window.__play.followId = null; const c = document.querySelector("#board"); Object.assign(window.__cam, { x: 0, y: 0, follow: null, s: Math.max(1, Math.floor(Math.min(c.width / 160, c.height / 112))) }); });
    await page.waitForFunction(() => window.__mul.draws.length >= 6, null, { timeout: 20000 }).catch(() => undefined);
    await page.waitForTimeout(600);
    const got = await page.evaluate(() => ({ draws: window.__mul.draws, units: window.__play.scene().units.filter((u) => u.alive).map((u) => u.sprite), pack: window.__play.scene().units.filter((u) => u.alive && /^asset_/.test(u.sprite)).length, cam: window.__cam.s }));
    const inside = got.draws.filter((d) => d.inside), where = new Set(got.draws.map((d) => `${Math.round(d.dx)},${Math.round(d.dy)}`));
    check(`1 stamps drawn @${width}`, got.draws.length >= 6 && got.draws.every((d) => d.small), `${got.draws.length} multiply draws, all small stamps, cam s ${got.cam}`);
    check(`2 one per pack unit @${width}`, got.pack === 6 && where.size >= got.pack, `${got.pack} pack units, ${where.size} distinct stamp places`);
    check(`3 stamped pixels darkened by the shade ink @${width}`, inside.length >= 6 && inside.every((d) => d.stamped > 0 && d.wrong === 0 && d.darkened === d.stamped), `${inside.length} stamps checked, ${inside.reduce((n, d) => n + d.stamped, 0)} art pixels, wrong ${inside.reduce((n, d) => n + d.wrong, 0)}`);
    check(`4 nothing else changed @${width}`, inside.every((d) => d.bleed === 0), `bleed ${inside.reduce((n, d) => n + d.bleed, 0)}`);
    check(`5 quiet @${width}`, errs.length === 0 && ext.length === 0, errs.concat(ext).join(" | ") || "ok");
    if (SHOTS !== "") { const png = await page.screenshot({ scale: "device" }); writeFileSync(join(SHOTS, `${width}-test.png`), png); }
    await ctx.close();
  }
  console.log(bad === 0 ? "SMOKE PASS" : "SMOKE FAIL");
  process.exitCode = bad === 0 ? 0 : 1;
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
