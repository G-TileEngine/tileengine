// Step F3c-T3 trial page smoke (kit, not counted). PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f3c-t3/smoke.mjs <repo> <port> <shot dir>
// Builds the trial page, serves it, runs it at 390x844 and 360x800 with ?fast=1 (variants 0 and C), checks the table, the cold and warm rebuild line and the measured panel line, runs ?variants=A&fast=1 once at 390, then saves the card's shots: the C view, the 4x C3/C4 crop (5 x 5 tiles from tile 18,1), and the U3 sky-band pairs (screen and world, panned 0 and 1 tile, 1x and 4x).
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core", req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8871", SHOTS] = process.argv;
if (!WT || !SHOTS) { console.error("usage: node smoke.mjs <repo> <port> <shot dir>"); process.exit(2); }
const root = resolve(WT), { build } = await import(pathToFileURL(join(root, "tools/f3c-trial/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f3c-t3-")); build(join(www, "f3c-trial"), "0".repeat(40), root); mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".png": "image/png" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep)) { rs.writeHead(403); rs.end(); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end(); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const save = (name, url) => writeFileSync(join(SHOTS, name), Buffer.from(url.split(",")[1], "base64"));
const open = async (width, query, errs, ext) => {
  const ctx = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const page = await ctx.newPage(); page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  page.on("request", (r) => { const u = r.url(); if (!(u.startsWith(origin) || u.startsWith("data:") || u.startsWith("blob:"))) ext.push(u); });
  await page.goto(`${origin}/f3c-trial/${query}`, { waitUntil: "load" }); return { ctx, page };
};
const dev = (cam, wx, wy) => [Math.round((wx - cam.x) * cam.s + cam.padX), Math.round((wy - cam.y) * cam.s + cam.padY)];
try {
  for (const width of [390, 360]) {
    const errs = [], ext = [];
    const { ctx, page } = await open(width, "?fast=1", errs, ext);
    await page.waitForFunction(() => typeof window.trial === "function" && window.trial().done, null, { timeout: 120000 }).catch((e) => { errs.push(String(e).split("\n")[0]); });
    const text = (await page.evaluate(() => (typeof window.trial === "function" ? window.trial().table : ""))).split("\n");
    const rows = text.filter((l) => /^[0AC] (still|pan|place) /.test(l)).map((l) => l.split(" "));
    check(`1 rows @${width}`, rows.length === 6 && rows.map((r) => r[0]).join("") === "000CCC" && rows.every((r) => Number(r[2]) > 0), rows.map((r) => `${r[0]}/${r[1]}:${r[2]}`).join(" "));
    check(`2 order @${width}`, rows.every((r) => +r[3] <= +r[4] && +r[4] <= +r[5] && +r[5] <= +r[6]), "p50<=p95<=p99<=max");
    const mems = text.filter((l) => /^[0AC] \d/.test(l)).map((l) => l.split(" "));
    check(`3 memory @${width}`, mems.length === 2 && mems[0][2] === "0.0" && +mems[1][2] > 0 && +mems[1][4] > 0, mems.map((m) => `${m[0]} layerMB ${m[2]} layerBuilds ${m[4]}`).join(" · "));
    check(`4 chunk rebuild @${width}`, mems[1]?.[7] !== "-" && Number(mems[1]?.[7]) >= 0 && mems[0]?.[7] === "-", `C ${mems[1]?.[7]} ms`);
    const cw = /^C rebuild: cold (\d+\.\d) ms \(first placement\), worst warm (\d+\.\d) ms \(the rest\); chunkRebuildMs is the worst of all \(F3c-T3\)$/.exec(text.find((l) => l.startsWith("C rebuild:")) ?? "");
    check(`5 cold and warm @${width}`, cw !== null && Math.max(+cw[1], +cw[2]).toFixed(1) === mems[1]?.[7] && text.filter((l) => l.includes("rebuild:")).length === 1, cw ? `cold ${cw[1]} warm ${cw[2]} worst ${mems[1]?.[7]}` : "no line");
    check(`6 context @${width}`, mems.every((m) => m[8] === "no") && text[0].startsWith("F3c-T3 ·") && text.at(-1).startsWith("Android graphics memory"), "no loss, head and tail lines");
    check(`7 panel @${width}`, /^panel \d+\.\d ms \(\d+ Hz\), the median rAF gap of 0 still; dropped = a gap over 1\.5 x panel$/.test(text[1] ?? "") && (text[2] ?? "").includes("dropped@panel dropped@60Hz") && !text.join("\n").includes("120Hz"), text[1] ?? "");
    check(`8 quiet @${width}`, errs.length === 0 && ext.length === 0, errs.concat(ext).join(" | ") || "ok");
    await ctx.close();
    const shot = await open(width, "?shot=crop", errs, ext); await shot.page.waitForFunction(() => typeof window.trial === "function", null, { timeout: 30000 }); await shot.page.waitForTimeout(2500);
    await shot.page.screenshot({ path: join(SHOTS, `${width}-01-trial-c.png`), scale: "css" });
    const cam = (await shot.page.evaluate(() => window.trial())).cam, [x, y] = dev(cam, 18 * 32, 1 * 32);
    save(`${width}-02-crop-4x.png`, await shot.page.evaluate(([a, b, s]) => window.crop4(a, b, 5 * 32 * s, 5 * 32 * s), [x, y, cam.s]));
    check(`9 shots @${width}`, cam.s >= 1 && errs.length === 0, `s ${cam.s} cam ${cam.x},${cam.y}`);
    await shot.ctx.close();
  }
  const a = { errs: [], ext: [] }, av = await open(390, "?variants=A&fast=1", a.errs, a.ext);
  await av.page.waitForFunction(() => typeof window.trial === "function" && window.trial().done, null, { timeout: 120000 }).catch((e) => { a.errs.push(String(e).split("\n")[0]); });
  const at = (await av.page.evaluate(() => (typeof window.trial === "function" ? window.trial().table : ""))).split("\n"), arows = at.filter((l) => /^[0AC] (still|pan|place) /.test(l)), amem = at.filter((l) => /^[0AC] \d/.test(l)).map((l) => l.split(" "));
  check("10 A behind ?variants=A @390", arows.length === 3 && arows.every((l) => l.startsWith("A ")) && amem.length === 1 && +amem[0][4] > 0 && a.errs.length === 0 && a.ext.length === 0, `${arows.length} A rows, layerBuilds ${amem[0]?.[4]}`);
  await av.ctx.close();
  let n = 0; const errs = [], ext = [];
  for (const mode of ["screen", "world"]) for (const pan of [0, 1]) {
    const { ctx, page } = await open(390, `?shot=${mode}&pan=${pan}`, errs, ext); await page.waitForFunction(() => typeof window.trial === "function", null, { timeout: 30000 }); await page.waitForTimeout(2000);
    const cam = (await page.evaluate(() => window.trial())).cam;
    await page.screenshot({ path: join(SHOTS, `390-sky-${mode}-pan${pan}-1x.png`), clip: { x: 0, y: 0, width: 390, height: Math.ceil((2 * 32 * cam.s) / 3) }, scale: "css" });
    save(`390-sky-${mode}-pan${pan}-4x.png`, await page.evaluate((s) => window.crop4(0, 0, 64 * s, 40 * s), cam.s)); n += 1; await ctx.close();
  }
  check("11 sky pairs @390", n === 4 && errs.length === 0 && ext.length === 0, "screen and world, pan 0 and 1, 1x and 4x");
  if (bad === 0) console.log("SMOKE PASS"); else { console.log("SMOKE FAIL"); process.exitCode = 1; }
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
