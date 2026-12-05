// F3a before/after proof (EA-8 (a) 2): the demo template's map and Test at 390 x 844 on the base and on F3a must be pixel-equal.
// PLAYWRIGHT_CORE=<dir with playwright-core> CHROME=<chrome binary> node shots-f3a.mjs <base worktree> <F3a worktree> <out dir> [port]
// Prints one line per screen ("same" or "DIFFERENT", with the changed pixel count) and exits 1 on any difference or error.
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { createHash } from "node:crypto"; import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "/workspace/node_modules/playwright-core/", req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , BASE, TRIAL, OUT, PORT = "8823"] = process.argv;
if (!BASE || !TRIAL || !OUT) { console.error("usage: node shots-f3a.mjs <base worktree> <F3a worktree> <out dir> [port]"); process.exit(2); }
mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8", ".png": "image/png" };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu", "--font-render-hinting=none"] });
const tap = async (page, act) => { const node = page.locator(`[data-act="${act}"]`).last(); await node.waitFor({ timeout: 20000 }); await node.scrollIntoViewIfNeeded(); const box = await node.boundingBox(); if (box === null) throw new Error(`tap ${act}: no box`); await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); };
const waitText = (page, s) => page.waitForFunction((s) => document.body.innerText.includes(s), s, { timeout: 20000 });
async function shoot(tree, tag) {
  const root = resolve(tree), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href), www = mkdtempSync(join(tmpdir(), `f3a-shots-${tag}-`));
  build(www, "0".repeat(40), root);
  const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path.endsWith("/")) path += "index.html"; const file = resolve(www, `.${path}`); if (!file.startsWith(www)) { rs.writeHead(403); rs.end(); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end(); } });
  await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: "light", reducedMotion: "reduce" });
  const page = await ctx.newPage(), errs = []; page.on("pageerror", (e) => errs.push(String(e)));
  await page.clock.install({ time: new Date("2026-12-05T00:00:00Z") });
  try {
    await page.goto(`http://127.0.0.1:${PORT}/maker/`, { waitUntil: "load" }); await page.clock.runFor(500);
    await tap(page, "new"); await waitText(page, "Pick a start"); await tap(page, "toname"); await waitText(page, "Name it"); await tap(page, "create"); await waitText(page, "Demo stage"); await page.clock.runFor(1000);
    const map = await page.screenshot({ path: join(OUT, `${tag}-map.png`) });
    await tap(page, "s:test"); await page.waitForFunction(() => { const c = document.querySelector("#board"); return c instanceof HTMLCanvasElement && c.width > 0; }, null, { timeout: 20000 }); await page.clock.runFor(3000);
    const play = await page.screenshot({ path: join(OUT, `${tag}-test.png`) });
    if (errs.length > 0) throw new Error(`${tag}: page error ${errs.join(" | ")}`);
    return { map, play };
  } finally { await ctx.close(); await new Promise((ok) => srv.close(ok)); rmSync(www, { recursive: true }); }
}
/** Previews only (not the proof): the demo fixture plus the two fixture pictures (32 px tileset, the Knight's 32 x 48 sprite, map.tile 32), seeded into the maker's storage, on the F3a tree. */
async function preview(tree) {
  const root = resolve(tree), fx = join(root, "fixtures/demo.tileproj"), files = {}, walk = (dir, rel) => { for (const name of readdirSync(dir)) { const p = join(dir, name), next = rel === "" ? name : `${rel}/${name}`; if (statSync(p).isDirectory()) walk(p, next); else files[next] = JSON.parse(readFileSync(p, "utf8")); } };
  walk(fx, ""); const tiles = readFileSync(join(root, "fixtures/pictures/tiles-32.png")), body = readFileSync(join(root, "fixtures/pictures/unit-32x48.png")), id = (b) => `asset_${createHash("sha256").update(b).digest("hex").slice(0, 16)}`, T = id(tiles), B = id(body);
  const credit = { author: "RaiKynn", license: "LicenseRef-TileEngine-Own", source: "own, procedural", aiGenerated: false }, project = files["project.json"].project, mapKey = Object.keys(files).find((k) => k.startsWith("maps/")), map = files[mapKey];
  project.assets = { [T]: { kind: "tileset", name: "tiles", ext: "png", origin: { kind: "upload", fileName: "tiles-32.png" }, credit, tile: { w: 32, h: 32 }, grid: { columns: 2, rows: 1 } }, [B]: { kind: "sprite", name: "knight", ext: "png", origin: { kind: "upload", fileName: "unit-32x48.png" }, credit, frame: { w: 32, h: 48 }, clips: [{ name: "idle-down", frames: [0, 1], fps: 2 }] } };
  map.tile = { w: 32, h: 32 }; const water = new Set(map.logic.terrain.map((v, i) => [v, i]).filter(([v]) => map.logic.palette[v] === "water").map(([, i]) => i)); map.layers = [{ id: "ground", tileset: T, aboveUnits: false, visible: true, tiles: Array.from({ length: map.cols * map.rows }, (_, i) => (water.has(i) ? 1 : 0)) }];
  files["units/unit_01JDAN00000000000000000001.json"].sprite = B;
  const pid = project.id, www = mkdtempSync(join(tmpdir(), "f3a-preview-")), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href); build(www, "0".repeat(40), root);
  const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path.endsWith("/")) path += "index.html"; const file = resolve(www, `.${path}`); if (!file.startsWith(www)) { rs.writeHead(403); rs.end(); return; } try { const b = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(b); } catch { rs.writeHead(404); rs.end(); } });
  await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, colorScheme: "light" }), page = await ctx.newPage(), errs = []; page.on("pageerror", (e) => errs.push(String(e)));
  try {
    await page.goto(`http://127.0.0.1:${PORT}/maker/`, { waitUntil: "load" }); await waitText(page, "New project");
    const put = Object.entries(files).map(([k, v]) => [k, JSON.stringify(v)]).concat([[`assets/${T}.png`, [...tiles]], [`assets/${B}.png`, [...body]]]);
    await page.evaluate(async ({ pid, put }) => { const root = await navigator.storage.getDirectory(); for (const [path, data] of put) { const parts = `tileengine/projects/${pid}/${path}`.split("/"), leaf = parts.pop(); let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, { create: true }); const w = await (await dir.getFileHandle(leaf, { create: true })).createWritable(); await w.write(typeof data === "string" ? data : new Uint8Array(data)); await w.close(); } }, { pid, put });
    await page.goto(`http://127.0.0.1:${PORT}/maker/`, { waitUntil: "load" }); await tap(page, `open:${pid}`); await page.waitForFunction(() => document.querySelectorAll(".cell .pic").length > 0, null, { timeout: 20000 }); await page.waitForTimeout(500);
    await page.screenshot({ path: join(OUT, "preview-pictures-map.png") });
    await tap(page, "s:test"); await page.waitForFunction(() => { const c = document.querySelector("#board"); return c instanceof HTMLCanvasElement && c.width > 0; }, null, { timeout: 20000 }); await page.waitForTimeout(1500);
    await page.screenshot({ path: join(OUT, "preview-pictures-test.png") });
    if (errs.length > 0) throw new Error(`preview: page error ${errs.join(" | ")}`);
    console.log(`preview: made preview-pictures-map.png and preview-pictures-test.png (not a proof)`);
  } finally { await ctx.close(); await new Promise((ok) => srv.close(ok)); rmSync(www, { recursive: true }); }
}
const diff = async (a, b) => { const page = await browser.newPage(); try { return await page.evaluate(async ([x, y]) => { const load = async (s) => { const bmp = await createImageBitmap(await (await fetch(`data:image/png;base64,${s}`)).blob()), c = new OffscreenCanvas(bmp.width, bmp.height), g = c.getContext("2d"); g.drawImage(bmp, 0, 0); return { w: bmp.width, h: bmp.height, d: g.getImageData(0, 0, bmp.width, bmp.height).data }; }; const p = await load(x), q = await load(y); if (p.w !== q.w || p.h !== q.h) return { size: `${p.w}x${p.h} vs ${q.w}x${q.h}`, n: -1, of: 0 }; let n = 0; for (let i = 0; i < p.d.length; i += 4) if (p.d[i] !== q.d[i] || p.d[i + 1] !== q.d[i + 1] || p.d[i + 2] !== q.d[i + 2] || p.d[i + 3] !== q.d[i + 3]) n += 1; return { size: `${p.w}x${p.h}`, n, of: p.w * p.h }; }, [a.toString("base64"), b.toString("base64")]); } finally { await page.close(); } };
let bad = 0;
try {
  const before = await shoot(BASE, "base"), after = await shoot(TRIAL, "f3a");
  if (process.env.F3A_PREVIEW === "1") await preview(TRIAL);
  for (const [name, a, b] of [["map", before.map, after.map], ["test", before.play, after.play]]) { const d = await diff(a, b), same = d.n === 0; if (!same) bad += 1; console.log(`${name}: ${same ? "same" : "DIFFERENT"} (${d.size}, ${d.n} of ${d.of} px differ)`); }
} catch (e) { bad += 1; console.log(`FAIL ${e instanceof Error ? e.message : String(e)}`); } finally { await browser.close(); }
writeFileSync(join(OUT, "shots.txt"), `${bad === 0 ? "pixel-equal" : "NOT pixel-equal"}\n`);
console.log(bad === 0 ? "shots: pixel-equal (map and Test, 390 x 844 @3x)" : "shots: NOT pixel-equal"); process.exit(bad === 0 ? 0 : 1);
