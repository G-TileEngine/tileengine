// Step F4b1 Test smoke (kit, not counted). PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f4b1/smoke.mjs <repo> <port> [shot dir]
// Builds the maker, makes a fresh demo project, taps Test at 390x844 and 360x800 (dpr 3), and checks the placed objects on the real board:
// the two oaks and the red house are in Test's scene with their pictures loaded, the house stands at its 2 x 1 footprint, the cast layer is drawn as one
// multiply draw per chunk at the chunk's size before any small contact stamp, it darkens the board under the oak's shadow, the scene keeps one objects array between frames, and the page stays quiet.
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core", req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8874", SHOTS = ""] = process.argv;
if (!WT) { console.error("usage: node smoke.mjs <repo> <port> [shot dir]"); process.exit(2); }
const root = resolve(WT), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f4b1-")); build(www, "0".repeat(40), root, true); if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8", ".png": "image/png" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const press = async (page, name) => { const btn = page.getByRole("button", { name }); await btn.first().waitFor({ timeout: 15000 }); await btn.first().scrollIntoViewIfNeeded(); const box = await btn.first().boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); };
const OAK1 = "asset_07aac8f778572536", OAK2 = "asset_fdf4ea322976111f", HOUSE = "asset_4e35d3f410735c07";
/** Logs every multiply drawImage in order, on both the board's 2D context and the look's offscreen art canvas: source size and whether it is a cast chunk (id-free: a chunk is bigger than any 64 px stamp), with the mean luminance under it before and after. */
const WRAP = () => {
  window.__mul = { draws: [] };
  for (const P of [CanvasRenderingContext2D.prototype, OffscreenCanvasRenderingContext2D.prototype]) {
  const orig = P.drawImage;
  P.drawImage = function (img, ...a) {
    if (this.globalCompositeOperation !== "multiply" || a.length !== 8 || window.__mul.draws.length >= 200) return orig.call(this, img, ...a);
    const [, , sw, sh, dx, dy, dw, dh] = a, c = this.canvas, x0 = Math.max(0, Math.round(dx)), y0 = Math.max(0, Math.round(dy)), w = Math.min(c.width - x0, Math.round(dw)), h = Math.min(c.height - y0, Math.round(dh));
    const lum = () => { if (w <= 0 || h <= 0) return 0; const d = this.getImageData(x0, y0, w, h).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i] + d[i + 1] + d[i + 2]; return s / (d.length / 4); };
    const before = sw > 64 ? lum() : 0; orig.call(this, img, ...a); const after = sw > 64 ? lum() : 0;
    window.__mul.draws.push({ sw, sh, chunk: sw > 64, darker: after < before, lighter: after > before });
  };
  }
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
    await page.waitForFunction(() => window.__mul.draws.some((d) => d.chunk), null, { timeout: 20000 }).catch(() => undefined);
    await page.waitForTimeout(600);
    const got = await page.evaluate((ids) => { const sc = window.__play.scene(); return { placed: sc.objects.filter((o) => ids.includes(o.assetId)).map((o) => [o.assetId, o.at.c, o.at.r, o.footprint?.w ?? 1, o.footprint?.h ?? 1]), loaded: ids.filter((id) => sc.assets[id]?.sheet !== undefined).length, draws: window.__mul.draws, tile: sc.tileW, cols: sc.cols, rows: sc.rows, same: window.__play.scene().objects === sc.objects }; }, [OAK1, OAK2, HOUSE]);
    const chunks = got.draws.filter((d) => d.chunk), first = got.draws.findIndex((d) => d.chunk), stamp = got.draws.findIndex((d) => !d.chunk);
    check(`1 placed objects in Test @${width}`, JSON.stringify(got.placed) === JSON.stringify([[OAK1, 4, 2, 1, 1], [OAK2, 5, 5, 1, 1], [HOUSE, 3, 6, 2, 1]]), JSON.stringify(got.placed));
    check(`2 their pictures loaded @${width}`, got.loaded === 3, `${got.loaded} of 3`);
    check(`3 one cast chunk at the map's size (6 x 9 tiles is one chunk) @${width}`, chunks.length >= 1 && chunks.every((d) => d.sw === got.cols * got.tile && d.sh === got.rows * got.tile), `${chunks.length} chunk draws, sizes ${[...new Set(chunks.map((d) => `${d.sw}x${d.sh}`))].join(" ") || "none"}`);
    check(`4 the cast layer is drawn before the contact stamps @${width}`, first >= 0 && (stamp === -1 || first < stamp), `first chunk draw #${first}, first stamp #${stamp}`);
    check(`5 the cast layer darkens the board, never lightens it @${width}`, chunks.some((d) => d.darker) && !chunks.some((d) => d.lighter), `${chunks.filter((d) => d.darker).length} of ${chunks.length} darken, ${chunks.filter((d) => d.lighter).length} lighten (a redraw clipped to a rect away from the shadows leaves the mean unchanged)`);
    check(`7 one objects array between frames (the cast layer and the scene cache hold) @${width}`, got.same === true, String(got.same));
    check(`6 quiet @${width}`, errs.length === 0 && ext.length === 0, errs.concat(ext).join(" | ") || "ok");
    if (SHOTS !== "") { const png = await page.screenshot({ scale: "device" }); writeFileSync(join(SHOTS, `${width}-test.png`), png); }
    await ctx.close();
  }
  console.log(bad === 0 ? "SMOKE PASS" : "SMOKE FAIL");
  process.exitCode = bad === 0 ? 0 : 1;
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
