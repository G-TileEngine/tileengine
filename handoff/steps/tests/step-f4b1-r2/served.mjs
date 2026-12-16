// Step F4b1 r2 served-page smoke (kit, not counted). PLAYWRIGHT_CORE=<dir> CHROME=<bin> node <kit folder>/served.mjs <repo> <port> [built trial folder] [shot dir]
// Checks the phone trial page itself, not the maker: the folder gh-pages f4b/ serves. With no built folder it builds one from <repo> with tools/f3c-b-trial/build.ts
// into a temp folder (the same builder CoS publishes with); with one (e.g. a copy of gh-pages f4b/ or a staged build) it serves that folder as it is.
// At 390x844 and 360x800 (dpr 3) it opens the page with ?hold=1 (the trial seats Test and holds the still picture; no table) and FAILs when fewer than 3 of the
// 3 demo object assets are known to the scene, when the cast layer makes 0 chunk draws, or when the page logs an error, gets an HTTP error or calls out.
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core", req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8875", BUILT = "", SHOTS = ""] = process.argv;
if (!WT) { console.error("usage: node served.mjs <repo> <port> [built trial folder] [shot dir]"); process.exit(2); }
const root = resolve(WT), own = BUILT === "", www = own ? mkdtempSync(join(tmpdir(), "f4b1-served-")) : resolve(BUILT);
if (own) { const { build } = await import(pathToFileURL(join(root, "tools/f3c-b-trial/build.ts")).href); build(www, "0".repeat(40), root); }
if (!existsSync(join(www, "index.html"))) { console.error(`no index.html in the trial folder`); process.exit(2); }
if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8", ".png": "image/png" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const OAK1 = "asset_07aac8f778572536", OAK2 = "asset_fdf4ea322976111f", HOUSE = "asset_4e35d3f410735c07";
/** Counts the cast layer's chunk draws: multiply drawImage calls bigger than any 64 px contact stamp, on the board's 2D context and the look's offscreen art canvas. */
const WRAP = () => {
  window.__chunks = 0;
  for (const P of [CanvasRenderingContext2D.prototype, OffscreenCanvasRenderingContext2D.prototype]) {
    const orig = P.drawImage;
    P.drawImage = function (img, ...a) {
      if (this.globalCompositeOperation === "multiply" && a.length === 8 && a[2] > 64) window.__chunks += 1;
      return orig.call(this, img, ...a);
    };
  }
};
try {
  const trial = existsSync(join(www, "trial.json")) ? JSON.parse(readFileSync(join(www, "trial.json"), "utf8")) : {};
  console.log(`page: ${own ? "built from the repo with tools/f3c-b-trial/build.ts" : "the given folder"}; trial.json commit ${trial.commit ?? "none"}, project ${trial.project ?? "none (the bundled fixture)"}`);
  for (const [width, height] of [[390, 844], [360, 800]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errs = [], ext = [], http = [];
    page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    page.on("request", (r) => { const u = r.url(); if (!(u.startsWith(origin) || u.startsWith("data:") || u.startsWith("blob:"))) ext.push(u); });
    page.on("response", (r) => { if (r.status() >= 400) http.push(`${r.status()} ${r.url().replace(origin, "")}`); });
    await page.addInitScript(WRAP);
    await page.goto(`${origin}/?hold=1`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__play !== undefined && window.__driver !== undefined && window.__driver.stats.draws > 0, null, { timeout: 20000 }).catch(() => undefined);
    await page.waitForFunction(() => window.__chunks > 0, null, { timeout: 15000 }).catch(() => undefined);
    await page.waitForTimeout(1500);
    const got = await page.evaluate((ids) => { const p = window.__play; if (p === undefined) return null; const sc = p.scene(); return { placed: sc.objects.filter((o) => ids.includes(o.assetId)).map((o) => [o.assetId, o.at.c, o.at.r, o.footprint?.w ?? 1, o.footprint?.h ?? 1]), known: ids.filter((id) => sc.assets[id]?.sheet !== undefined).length, chunks: window.__chunks, draws: window.__driver?.stats.draws ?? 0, tile: sc.tileW }; }, [OAK1, OAK2, HOUSE]);
    check(`1 the trial page opens and draws @${width}`, got !== null && got.draws > 0, got === null ? "no page hooks" : `${got.draws} draws, ${got.tile} px cells`);
    check(`2 the three demo objects are in the scene @${width}`, got !== null && JSON.stringify(got.placed) === JSON.stringify([[OAK1, 4, 2, 1, 1], [OAK2, 5, 5, 1, 1], [HOUSE, 3, 6, 2, 1]]), JSON.stringify(got?.placed ?? []));
    check(`3 object assets known to the scene @${width}`, got !== null && got.known === 3, `${got?.known ?? 0} of 3`);
    check(`4 cast chunk draws @${width}`, got !== null && got.chunks > 0, `${got?.chunks ?? 0}`);
    check(`5 quiet @${width}`, errs.length === 0 && ext.length === 0 && http.length === 0, errs.concat(ext, http).join(" | ") || "ok");
    if (SHOTS !== "") { const png = await page.screenshot({ scale: "device" }); writeFileSync(join(SHOTS, `${width}-served.png`), png); }
    await ctx.close();
  }
  console.log(bad === 0 ? "SERVED SMOKE PASS" : "SERVED SMOKE FAIL");
  process.exitCode = bad === 0 ? 0 : 1;
} finally { await browser.close(); srv.close(); if (own) rmSync(www, { recursive: true, force: true }); }
