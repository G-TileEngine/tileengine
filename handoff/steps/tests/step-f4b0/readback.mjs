// Step F4b0 read-back smoke (kit, not counted). PLAYWRIGHT_CORE=<dir> CHROME=<bin> [SLOW=<polls>] node <kit folder>/readback.mjs <repo> <port> [built trial folder]
// QA F1 on F4b1 r2: the look's "warm" setup frame read 8 picture sheets back (getImageData, a GPU readback on phones) and broke the 8 ms setup gate.
// This opens the phone trial page (?hold=1) at 390x844 dpr 3 and FAILs when any rAF frame calls getImageData. With no built folder it builds one from <repo>
// with tools/f3c-b-trial/build.ts into a temp folder, as served.mjs does; with one it serves that folder as it is.
// SLOW (default 200) holds the look's link "not done" for that many polls (fence and parallel-compile status), as a phone's slow compile does, so the
// pictures load before the warm stage (the S21 and Red Magic order). SLOW=0 keeps the page's own order. A page whose pictures are never read at all
// (the bundled fixture has none) cannot show the fault: the smoke then prints NOT EXERCISED and exits 3.
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core", req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8876", BUILT = ""] = process.argv, SLOW = Number(process.env.SLOW ?? 200);
if (!WT || !Number.isInteger(SLOW) || SLOW < 0) { console.error("usage: [SLOW=<polls>] node readback.mjs <repo> <port> [built trial folder]"); process.exit(2); }
const root = resolve(WT), own = BUILT === "", www = own ? mkdtempSync(join(tmpdir(), "f4b0-readback-")) : resolve(BUILT);
if (own) { const { build } = await import(pathToFileURL(join(root, "tools/f3c-b-trial/build.ts")).href); build(www, "0".repeat(40), root); }
if (!existsSync(join(www, "index.html"))) { console.error("no index.html in the trial folder"); process.exit(2); }
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8", ".png": "image/png" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
/** In the page before trial.js: rAF wrapped first (so a frame is the page's whole callback), getImageData counted in and out of frames, GL calls tagged per frame, the link held for SLOW polls. */
const PROBE = (slow) => {
  const P = (window.__readback = { frames: [], cur: null, outside: 0 }), raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (cb) => raf((t) => { P.cur = { t0: performance.now(), reads: [], gl: [] }; try { cb(t); } finally { P.cur.ms = performance.now() - P.cur.t0; P.frames.push(P.cur); P.cur = null; } });
  for (const C of [OffscreenCanvasRenderingContext2D, CanvasRenderingContext2D]) { const o = C.prototype.getImageData; C.prototype.getImageData = function (...a) { if (P.cur) P.cur.reads.push(`${a[2]}x${a[3]}`); else P.outside += 1; return o.apply(this, a); }; }
  const G = WebGL2RenderingContext.prototype, gs = G.getSyncParameter, gp = G.getProgramParameter; let n = 0, m = 0;
  G.getSyncParameter = function (s, k) { return k === this.SYNC_STATUS && n++ < slow ? this.UNSIGNALED : gs.call(this, s, k); };
  G.getProgramParameter = function (p, k) { return k === 0x91b1 && m++ < slow ? false : gp.call(this, p, k); };
  for (const k of ["drawArrays", "clear"]) { const o = G[k]; G[k] = function (...a) { if (P.cur) P.cur.gl.push(k); return o.apply(this, a); }; }
};
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
try {
  const trial = existsSync(join(www, "trial.json")) ? JSON.parse(readFileSync(join(www, "trial.json"), "utf8")) : {};
  console.log(`page: ${own ? "built from the repo with tools/f3c-b-trial/build.ts" : "the given folder"}; trial.json commit ${trial.commit ?? "none"}, project ${trial.project ?? "none (the bundled fixture)"}; SLOW ${SLOW}`);
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.addInitScript(PROBE, SLOW);
  await page.goto(`${origin}/?hold=1`, { waitUntil: "load" });
  /** Done once a graded frame (clear + draw) follows the warm frame (a draw with no clear), or after 90 s. */
  await page.waitForFunction(() => { const f = window.__readback.frames, w = f.findIndex((x) => x.gl.includes("drawArrays") && !x.gl.includes("clear")); return w >= 0 && f.some((x, i) => i > w && x.gl.includes("clear") && x.gl.includes("drawArrays")); }, null, { timeout: 90000, polling: 250 }).catch(() => undefined);
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => { const f = window.__readback.frames, warm = f.findIndex((x) => x.gl.includes("drawArrays") && !x.gl.includes("clear")), graded = f.findIndex((x, i) => i > warm && warm >= 0 && x.gl.includes("clear") && x.gl.includes("drawArrays")); return { n: f.length, warm, graded, warmMs: f[warm]?.ms, gradedMs: f[graded]?.ms, outside: window.__readback.outside, bad: f.map((x, i) => ({ i, ms: x.ms, gl: x.gl, reads: x.reads })).filter((x) => x.reads.length > 0) }; });
  const inside = r.bad.reduce((s, x) => s + x.reads.length, 0);
  console.log(`getImageData calls: ${inside} in frames, ${r.outside} outside frames (${r.n} frames)`);
  for (const x of r.bad) console.log(`read-back in frame ${x.i}${x.i === r.warm ? " (warm)" : x.i === r.graded ? " (first graded)" : ""}: ${x.ms.toFixed(1)} ms, gl ${x.gl.join(",") || "none"}, getImageData ${x.reads.length}: ${x.reads.join(" ")}`);
  console.log(`warm frame ${r.warmMs?.toFixed(1) ?? "none"} ms, first graded frame ${r.gradedMs?.toFixed(1) ?? "none"} ms (headless, not a phone figure)`);
  const reached = r.warm >= 0 && r.graded > r.warm, quiet = errs.length === 0;
  console.log(`${reached ? "ok  " : "FAIL"} 1 setup reached the first graded frame`);
  console.log(`${inside === 0 ? "ok  " : "FAIL"} 2 no read-back in any frame: ${inside}`);
  console.log(`${quiet ? "ok  " : "FAIL"} 3 quiet: ${errs.join(" | ") || "ok"}`);
  const exercised = inside + r.outside > 0, pass = reached && inside === 0 && quiet;
  console.log(!exercised && pass ? "READBACK SMOKE NOT EXERCISED (no picture was read at all: run it on a page with pictures, F4b1's f4b/)" : pass ? "READBACK SMOKE PASS" : "READBACK SMOKE FAIL");
  process.exitCode = !exercised && pass ? 3 : pass ? 0 : 1;
  await ctx.close();
} finally { await browser.close(); srv.close(); if (own) rmSync(www, { recursive: true, force: true }); }
