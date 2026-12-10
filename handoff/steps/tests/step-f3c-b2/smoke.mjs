// Step F3c-b2 Test smoke (kit, not counted). PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f3c-b2/smoke.mjs <repo> <port> [shot dir]
// Builds the maker, makes a fresh demo project, taps Test at 390x844 and 360x800 (dpr 3), and checks the sunny look on the real board: the art view is read and written once per drawn frame,
// F3c-a's shadows still draw, a unit walking one cell through the first shaft band (a placement) causes no table rebuild, and the run is quiet. Saves the Test shot (glow top-left, vignette centred), 4x crops of the sky band and glow corner and of the vignette corner, and a 4x crop of the unit mid-walk; checks the HUD is byte-identical with the look on and off (saving <width>-test-look-off.png), prints a PROXY line and a FIT BUILD SLICES line (each frame's look-table build work), and checks no build slice went over 8 ms.
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core", req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8873", SHOTS = ""] = process.argv;
if (!WT) { console.error("usage: node smoke.mjs <repo> <port> [shot dir]"); process.exit(2); }
const root = resolve(WT), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f3c-b2-")); build(www, "0".repeat(40), root, true); if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8", ".png": "image/png" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const press = async (page, name) => { const btn = page.getByRole("button", { name }); await btn.first().waitFor({ timeout: 15000 }); await btn.first().scrollIntoViewIfNeeded(); const box = await btn.first().boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); await page.waitForTimeout(80); };/** Counts the art view's reads and writes, times each read-to-write pass, counts multiply draws on offscreen contexts, and times every rAF callback (the driver's frame). */
const WRAP = () => {
  const O = OffscreenCanvasRenderingContext2D.prototype, get = O.getImageData, put = O.putImageData, draw = O.drawImage, raf = window.requestAnimationFrame.bind(window);
  const s = (window.__sun = { gets: 0, puts: 0, ms: [], mul: 0, t0: 0, cb: [], gaps: [], last: 0, fit: [], mb: 0 });
  O.getImageData = function (...a) { s.gets += 1; const img = get.apply(this, a); if (s.t0 === 0) { s.t0 = performance.now(); s.raw = window.__lookOff === true ? new ImageData(new Uint8ClampedArray(img.data), img.width, img.height) : undefined; } return img; };
  O.putImageData = function (...a) { const r = s.raw === undefined ? put.apply(this, a) : put.apply(this, [s.raw, ...a.slice(1)]); if (s.t0 > 0) { s.ms.push(performance.now() - s.t0); s.puts += 1; } s.t0 = 0; return r; };
  O.drawImage = function (...a) { if (this.globalCompositeOperation === "multiply") s.mul += 1; return draw.apply(this, a); };
  window.requestAnimationFrame = (cb) => raf((t) => { if (s.last > 0) s.gaps.push(t - s.last); s.last = t; const n0 = window.__driver?.sun.slices ?? -1, t0 = performance.now(); cb(t); const dt = performance.now() - t0; s.cb.push(dt); if (n0 >= 0) { const sun = window.__driver.sun; s.mb = Math.max(s.mb, sun.bytes / 2 ** 20); if (sun.slices > n0) s.fit.push(sun.sliceMs); } });
};
const p95 = (xs) => { const a = [...xs].sort((x, y) => x - y); return a.length === 0 ? 0 : a[Math.min(a.length - 1, Math.floor(a.length * 0.95))]; };
try {
  for (const [width, height] of [[390, 844], [360, 800]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errs = [], ext = [];
    page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    page.on("request", (r) => { const u = r.url(); if (!(u.startsWith(origin) || u.startsWith("data:") || u.startsWith("blob:"))) ext.push(u); });
    await page.addInitScript(WRAP);
    await page.goto(`${origin}/maker/`, { waitUntil: "load" });
    await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); await page.waitForSelector(".toolbar");
    await press(page, "Test");
    await page.waitForFunction(() => location.search.includes("project=") && window.__play !== undefined && window.__driver.stats.draws > 0 && window.__sun.puts > 0, null, { timeout: 20000 });
    await page.evaluate(() => { window.__hud?.hideBanner(); window.__play.followId = null; const c = document.querySelector("#board"); Object.assign(window.__cam, { x: 0, y: 0, follow: null, s: Math.max(1, Math.floor(Math.min(c.width / 160, c.height / 112))) }); });
    await page.waitForTimeout(800);
    const [b1, k1] = await page.evaluate(() => [window.__driver.sun.builds, window.__driver.sun.skips]);
    await page.waitForTimeout(1000);
    const a = await page.evaluate(() => ({ s: window.__cam.s, builds: window.__driver.sun.builds, skips: window.__driver.sun.skips, gets: window.__sun.gets, puts: window.__sun.puts, mul: window.__sun.mul, draws: window.__driver.stats.draws, w: document.querySelector("#board").width, h: document.querySelector("#board").height }));
    /** QA must-fix 3: Test draws nothing while the view holds, so forced redraws (touch) of the held frame must reuse the graded image. */
    const k2 = await page.evaluate(async () => { for (let i = 0; i < 5; i += 1) { window.__driver.touch(); await new Promise((ok) => setTimeout(ok, 50)); } return window.__driver.sun.skips; });
    check(`1 look on, no rebuild while the view holds @${width}`, a.builds === b1 && a.puts > 0 && a.puts <= a.draws && k2 >= a.skips + 3, `look tables built ${a.builds} (one per fit: boot, resize, the smoke's zoom to s ${a.s}; ${b1} before a 1 s hold), art view written ${a.puts} times in ${a.draws} drawn frames, held frames reusing the graded image (QA must-fix 3) ${k1} -> ${a.skips} over the hold (nothing drawn), then ${k2} after 5 forced redraws (at least 3 must reuse it; the first may regrade when an idle animation stepped), board ${a.w}x${a.h}`);
    check(`2 F3c-a shadows still draw @${width}`, a.mul >= 6, `${a.mul} multiply draws on the art view`);
    if (SHOTS !== "") writeFileSync(join(SHOTS, `${width}-test.png`), await page.screenshot({ scale: "device" }));
    /** 4x crops of the view, straight from the board: the top-left 4 x 3 tiles (sky band and glow) and the bottom-right 4 x 3 tiles (the vignette corner). */
    const crops = await page.evaluate(() => {
      const b = document.querySelector("#board"), cell = window.__play.cell, s = window.__cam.s, aw = Math.floor(b.width / s), ah = Math.floor(b.height / s), padX = Math.floor((b.width - aw * s) / 2), padY = Math.floor((b.height - ah * s) / 2);
      const cut = (x, y) => { const out = document.createElement("canvas"); out.width = 16 * cell.w; out.height = 12 * cell.h; const g = out.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(b, padX + x * s, padY + y * s, 4 * cell.w * s, 3 * cell.h * s, 0, 0, out.width, out.height); return out.toDataURL("image/png"); };
      return { sky: cut(0, 0), corner: cut(Math.min(aw, window.__play.world.grid.cols * cell.w - window.__cam.x) - 4 * cell.w, Math.min(ah, window.__play.world.grid.rows * cell.h - window.__cam.y) - 3 * cell.h) };
    });
    if (SHOTS !== "") for (const [k, url] of Object.entries(crops)) writeFileSync(join(SHOTS, `${width}-${k === "sky" ? "sky-glow" : "vignette-corner"}-crop-4x.png`), Buffer.from(url.split(",")[1], "base64"));
    const before = await page.evaluate(() => window.__driver.sun.builds), d0 = await page.evaluate(() => window.__driver.stats.draws);
    const moved = await page.evaluate(() => {
      const m = window.__play, me = m.world.units.all().filter((u) => u.alive && u.side === m.sides.me), taken = new Set(m.world.units.all().filter((u) => u.alive).map((u) => `${u.at.c},${u.at.r}`));
      for (const u of me) for (const [dc, dr] of [[0, -1], [1, 0], [-1, 0], [0, 1]]) {
        const to = { c: u.at.c + dc, r: u.at.r + dr };
        if (to.c < 0 || to.r < 0 || to.c >= m.world.grid.cols || to.r >= m.world.grid.rows || taken.has(`${to.c},${to.r}`)) continue;
        Object.assign(window.__cam, { x: (u.at.c - 2) * m.cell.w, y: (u.at.r - 1.9) * m.cell.h });
        return { id: u.id, from: { c: u.at.c, r: u.at.r }, to };
      }
      return null;
    });
    await page.waitForTimeout(500);
    const fed = moved === null ? false : await page.evaluate((mv) => { const m = window.__play; if (m.world.phases.battle === "idle") m.feed({ type: "SelectUnit", unitId: mv.id }); m.feed({ type: "TargetCell", at: mv.to }); return m.walk !== null; }, moved);
    if (moved !== null && fed) {
      await page.waitForTimeout(120);
      const crop = await page.evaluate(() => {
        const b = document.querySelector("#board"), cell = window.__play.cell, s = window.__cam.s, wa = 4 * cell.w, ha = 4 * cell.h;
        const out = document.createElement("canvas"); out.width = wa * 4; out.height = ha * 4; const g = out.getContext("2d"); g.imageSmoothingEnabled = false;
        const padX = Math.floor((b.width - Math.floor(b.width / s) * s) / 2), padY = Math.floor((b.height - Math.floor(b.height / s) * s) / 2);
        g.drawImage(b, cell.w * s + padX, 0 * s + padY, wa * s, ha * s, 0, 0, wa * 4, ha * 4);
        return { url: out.toDataURL("image/png"), walking: window.__play.walk !== null };
      });
      if (SHOTS !== "") writeFileSync(join(SHOTS, `${width}-walk-crop-4x.png`), Buffer.from(crop.url.split(",")[1], "base64"));
      await page.waitForFunction(() => window.__play.walk === null, null, { timeout: 15000 });
      await page.waitForTimeout(300);
      const after = await page.evaluate(() => window.__driver.sun.builds), frames = (await page.evaluate(() => window.__driver.stats.draws)) - d0;
      check(`3 placement causes no rebuild @${width}`, after === before && frames > 0, `placement: unit walked ${moved.from.c},${moved.from.r} -> ${moved.to.c},${moved.to.r} over ${frames} drawn frames, through the first shaft band (view tiles 1-5 x 0-4; crop taken ${crop.walking ? "mid-walk" : "after the walk"}), look tables built ${before} -> ${after}`);
    } else check(`3 placement causes no rebuild @${width}`, false, "no unit could walk");
    /** UX addendum (2): the HUD is drawn outside the look. Two shots, the look on and then off (the art view written back as read, ungraded): outside the board (the HUD) they match byte for byte, on the board they differ. */
    /** F3c-b2: an unchanged frame reuses its graded image, so each shot pans one tile away and back to make the driver grade the view afresh. */
    const look = async (off) => { await page.evaluate((v) => { window.__lookOff = v; window.__cam.x += window.__play.cell.w; window.__driver.touch(); }, off); await page.waitForTimeout(200); await page.evaluate(() => { window.__cam.x -= window.__play.cell.w; window.__driver.touch(); }); await page.waitForTimeout(400); return (await page.screenshot({ scale: "device" })).toString("base64"); };
    const onShot = await look(false), offShot = await look(true);
    await look(false);
    if (SHOTS !== "") writeFileSync(join(SHOTS, `${width}-test-look-on.png`), Buffer.from(onShot, "base64"));
    if (SHOTS !== "") writeFileSync(join(SHOTS, `${width}-test-look-off.png`), Buffer.from(offShot, "base64"));
    const hud = await page.evaluate(async ([a, b]) => {
      const load = async (b64) => { const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode(); const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const g = c.getContext("2d"); g.drawImage(img, 0, 0); return g.getImageData(0, 0, c.width, c.height); };
      const A = await load(a), B = await load(b), r = document.querySelector("#board").getBoundingClientRect(), k = A.width / innerWidth, y0 = Math.floor(r.top * k), y1 = Math.ceil(r.bottom * k);
      let outside = 0, inside = 0, hudPx = 0;
      for (let y = 0; y < A.height; y += 1) for (let x = 0; x < A.width; x += 1) { const i = (y * A.width + x) * 4, diff = A.data[i] !== B.data[i] || A.data[i + 1] !== B.data[i + 1] || A.data[i + 2] !== B.data[i + 2]; if (y < y0 || y >= y1) { hudPx += 1; outside += diff ? 1 : 0; } else inside += diff ? 1 : 0; }
      return { outside, inside, hudPx, w: A.width, h: A.height };
    }, [onShot, offShot]);
    check(`4 HUD ungraded @${width}`, hud.outside === 0 && hud.inside > 0 && hud.hudPx > 0, `HUD and page outside the board: ${hud.outside} of ${hud.hudPx} px differ with the look on vs off; on the board ${hud.inside} px differ (the look was on), shot ${hud.w}x${hud.h}`);
    /** F3c-b2: the proxy pans one art px a frame (16 px ping-pong) so every frame is drawn and graded; a held view draws nothing. */
    await page.evaluate(() => { const s = window.__sun, c = window.__cam, x0 = c.x; let k = 0; s.ms.length = 0; s.cb.length = 0; s.gaps.length = 0; s.last = 0; s.mb = 0; window.__pan = setInterval(() => { k += 1; c.x = x0 + (k % 32 < 16 ? k % 16 : 16 - (k % 16)); }, 16); setTimeout(() => { clearInterval(window.__pan); c.x = x0; }, 4000); });
    await page.waitForTimeout(4100);
    const p = await page.evaluate(() => { const s = window.__sun, b = document.querySelector("#board"), k = window.__cam.s; return { ms: s.ms, cb: s.cb, gaps: s.gaps, aw: Math.floor(b.width / k) + 1, ah: Math.floor(b.height / k) + 1, mb: s.mb }; });
    const mib = p.mb, dropped = p.gaps.filter((g) => g > 25).length;
    console.log(`PROXY @${width} (headless desktop, proxy only, panning): ${p.gaps.length} frames in 4 s, frame (rAF callback) p95 ${p95(p.cb).toFixed(2)} ms, look pass (read + mask + chain + write) p95 ${p95(p.ms).toFixed(2)} ms over ${p.ms.length} passes, gap p95 ${p95(p.gaps).toFixed(2)} ms, dropped (gap > 25 ms) ${dropped} = ${((100 * dropped) / Math.max(1, p.gaps.length)).toFixed(2)}%, art view ${p.aw}x${p.ah}, look memory ${mib.toFixed(2)} MiB at most (the driver's count: packed tables 8 B per art px for each kept fit, plus art canvas 4 B + read-back 4 B + mask 1 B per art px of the view)`);
    const fit = await page.evaluate(() => window.__sun.fit);
    const built = await page.evaluate(() => window.__driver.sun.builds), worst = Math.max(0, ...fit);
    console.log(`FIT BUILD SLICES @${width} (headless desktop, proxy only): ${built} look-table builds over ${fit.length} slices of at most FIT_BUILD_SLICE_MS (4 ms) plus one row, worst slice ${worst.toFixed(1)} ms, each [${fit.map((x) => x.toFixed(1)).join(", ")}] ms`);
    check(`6 no build slice over Ruling 10's 8 ms @${width}`, fit.length > 0 && worst <= 8, `worst of ${fit.length} slices ${worst.toFixed(1)} ms`);
    check(`5 quiet @${width}`, errs.length === 0 && ext.length === 0, errs.concat(ext).join(" | ") || "ok");
    await ctx.close();
  }
  console.log(bad === 0 ? "SMOKE PASS" : "SMOKE FAIL");
  process.exitCode = bad === 0 ? 0 : 1;
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
