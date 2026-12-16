// Step F3c-b2s r7 Test smoke (kit, not counted; r6's smoke with the r7 GL pane: check 15, check 4 on the lost-context page, the stage list ending show). PLAYWRIGHT_CORE=<dir> CHROME=<bin> node handoff/steps/tests/step-f3c-b2s/smoke.mjs <repo> <port> [shot dir]
// Builds the maker, makes a fresh demo project, taps Test at 390x844 and 360x800 (dpr 3), and checks the sunny look on the real board, now one WebGL2 pass: no per-frame read-back of the art view (no getImageData, putImageData or readPixels once Test runs),
// held frames reuse the graded image, F3c-a's shadows still draw, the GL output equals the JS reference (sun.ts sunTables + sunApply on the uploaded art and mask) with 0 px off by more than 2 at the smoke zoom and at s 1 (the largest art view),
// the HUD is byte-identical with the look on and off, the run is quiet and says no fallback. At 390 and 360 (r6: both widths) it also checks the fallback: WebGL2 denied draws Test ungraded and says "sunny look ungraded: no WebGL2" once; a lost context (WEBGL_lose_context) draws ungraded and says "context lost" once, and restoreContext grades again.
// r4: a walk over Test's whole pinch range reallocates nothing on the GPU (no texStorage2D, no GL canvas resize) once set up. r5: setup runs one stage per rAF frame (context, vs, fs, link, the wait on the link's fence, check, alloc, warm-up, the settle on its fence), each in a frame where the driver draws nothing,
// so the board never changes while it runs (V1), with each stage frame's cost printed; no 2D canvas is resized over the zoom walk (N1: the art canvas stays at the GL capacity); Back to maker then Test again (open 2) makes no GL context, shader, link or texture, and every drawn frame is graded.
// r6: check 1 prints only the held-clock counts (QA r5b); checks 8 and 9 run at both widths. F3c-b2s: setup is context, vs, fs, link, the wait, check, size, art, mask, upload, warm, back (each GPU stage behind the last one's fence, polled as "gate"; settle is a gate alone), each in its own undrawn frame (10);
// 13: with WebGL2 denied a zoom walk resizes no 2D canvas (the art canvas sized once for the pinch floor); 14: past the pinch floor the picture stays plain, the look regrows once (2 textures) only in frames that draw nothing new (undrawn or reusing the last image), then grades, and a second walk allocates nothing.
// r7 (phone tables r6, WebView): the GL canvas is the page's on-screen pane under the board; no frame draws it onto a 2D canvas (GL to 2D copies counted, must be 0); 15: the pane sits under the board at its top-left, pointer-events none, and what shows on screen is the GL output in place; setup's size has nothing to do (the pane was sized with its context), so it shows as a gate only.
// Saves the Test shot, 4x crops of the sky band and glow corner and of the vignette corner, a 4x crop of a unit mid-walk and the look on/off shots; prints a PROXY line (headless desktop, proxy only) with the look's CPU-side cost split (upload, GL draw, present: the board's own 2D work) and the GL to 2D copy count.
// r7c (QA R4): check 17 runs on a page built from tools/play-stage/index.html (the standalone play page at /play-stage/<stamp>/; SMOKE_PLAY=<built folder> and SMOKE_QUERY serve another, e.g. the trial page with ?hold=1): the look-on screen is the GL graded picture at every px of the hole (0 off by more than 2), so a CSS background on #board that covers the pane fails it, and it differs from the look-off screen (WebGL2 denied) with the same landmarks. SMOKE_ONLY=playscreen runs only check 17; SMOKE_ONLY=onscreen runs checks 15 and 16.
import { createServer } from "node:http"; import { createRequire } from "node:module"; import { cpSync, mkdirSync, readdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"; import { tmpdir } from "node:os"; import { extname, join, normalize, resolve, sep } from "node:path"; import { pathToFileURL } from "node:url";
const PW = process.env.PLAYWRIGHT_CORE ?? "playwright-core", req = createRequire(PW.endsWith("/") ? PW : `${PW}/`), { chromium } = req(PW.endsWith("/") ? `${PW}index.js` : `${PW}/index.js`);
const [, , WT, PORT = "8873", SHOTS = ""] = process.argv;
if (!WT) { console.error("usage: node smoke.mjs <repo> <port> [shot dir]"); process.exit(2); }
const root = resolve(WT), { build } = await import(pathToFileURL(join(root, "tools/maker/build.ts")).href);
const www = mkdtempSync(join(tmpdir(), "f3c-b2r3-")); build(www, "0".repeat(40), root, true);
/** r7c (QA R4): a page built from tools/play-stage/index.html (the standalone play page; SMOKE_PLAY=<built folder> serves another, e.g. the trial page); the maker's build already holds the dev play page at /play-stage/<stamp>/, and SMOKE_PLAY's copy goes to /play-stage/other/. */
if (process.env.SMOKE_PLAY !== undefined) cpSync(resolve(process.env.SMOKE_PLAY), join(www, "play-stage", "other"), { recursive: true });
const PLAY = `/play-stage/${process.env.SMOKE_PLAY !== undefined ? "other" : readdirSync(join(www, "play-stage"))[0]}/`;
if (SHOTS !== "") mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css; charset=utf-8", ".png": "image/png" }, origin = `http://127.0.0.1:${PORT}`;
const srv = createServer((rq, rs) => { let path = normalize(decodeURIComponent((rq.url ?? "/").split("?")[0])); if (path === "/") path = "/index.html"; if (path.endsWith("/")) path += "index.html"; const file = resolve(www, "." + path); if (!file.startsWith(www + sep) && file !== www) { rs.writeHead(403); rs.end("no"); return; } try { const body = readFileSync(file); rs.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }); rs.end(body); } catch { rs.writeHead(404); rs.end("missing"); } });
await new Promise((ok) => srv.listen(Number(PORT), "127.0.0.1", ok));
let bad = 0; const check = (name, ok, detail) => { if (!ok) bad += 1; console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "google-chrome", headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const press = async (page, name) => { const btn = page.getByRole("button", { name }); await btn.first().waitFor({ timeout: 15000 }); await btn.first().scrollIntoViewIfNeeded(); const box = await btn.first().boundingBox(); if (box === null) throw new Error(name); await page.touchscreen.tap(box.x + Math.min(box.width / 2, 24), box.y + box.height / 2); await page.waitForTimeout(80); };
const { sunTables, sunApply } = await import(pathToFileURL(join(root, "src/runtime/render/sun.ts")).href);
/** Counts read-backs on 2D contexts and GL, times the look's upload / draw and the board's present per rAF frame, captures one checked pass (art, mask, GL output) on request, counts multiply draws and GL to 2D copies (r7: must stay 0). */
const WRAP = () => {
  const O = OffscreenCanvasRenderingContext2D.prototype, H = CanvasRenderingContext2D.prototype, P = WebGL2RenderingContext.prototype, raf = window.requestAnimationFrame.bind(window), gls = new WeakSet();
  const s = (window.__sun = { gets: 0, puts: 0, reads: 0, mul: 0, cb: [], gaps: [], last: 0, up: [], draw: [], comp: [], copies: 0, cur: { up: 0, draw: 0, comp: 0 }, want: 0, got: [], cap: {}, frame: 0, stages: [], allocs: 0, vp: 0, drew: [], n: { ctx: 0, compile: 0, link: 0 }, sized: 0, allocDrawn: 0 });
  /** r5 (N1): counts 2D OffscreenCanvas resizes (a width or height set to a new value). */
  for (const k of ["width", "height"]) { const d = Object.getOwnPropertyDescriptor(OffscreenCanvas.prototype, k); Object.defineProperty(OffscreenCanvas.prototype, k, { ...d, set(v) { if (!gls.has(this) && d.get.call(this) !== v) s.sized += 1; d.set.call(this, v); } }); }
  /** r4: the setup stage a GL call belongs to, with the rAF frame it ran in (until the first graded pass). */
  const stage = (name) => { if (s.stages.at(-1)?.name !== "graded") s.stages.push({ name, frame: s.frame }); };
  const wrap = (proto, name, fn) => { const f = proto[name]; proto[name] = function (...a) { return fn.call(this, () => f.apply(this, a), a); }; };
  const time = (k, call) => { const t0 = performance.now(), r = call(); s.cur[k] += performance.now() - t0; return r; };
  for (const C of [OffscreenCanvas, HTMLCanvasElement]) wrap(C.prototype, "getContext", function (call, a) { if (a[0] !== "webgl2") return call(); if (window.__noGl === true) return null; gls.add(this); s.n.ctx += 1; stage("context"); window.__sunGl = call(); return window.__sunGl; });
  for (const X of [O, H]) { wrap(X, "getImageData", (call) => { s.gets += 1; return call(); }); wrap(X, "putImageData", (call) => { s.puts += 1; return call(); }); wrap(X, "drawImage", function (call, a) { if (this.globalCompositeOperation === "multiply") s.mul += 1; if (gls.has(a[0])) s.copies += 1; return this.canvas?.id === "board" ? time("comp", call) : call(); }); }
  for (const k of ["fillRect", "clearRect"]) wrap(H, k, function (call) { return this.canvas?.id === "board" ? time("comp", call) : call(); });
  wrap(P, "clear", (call) => { s.wiped = s.frame; stage("show"); return call(); });
  // r7: apply clears the pane, then draws; setup's warm draws with no clear before it in its frame.
  wrap(P, "readPixels", (call) => { s.reads += 1; return call(); });
  wrap(P, "compileShader", (call) => { s.n.compile += 1; stage(s.stages.some((x) => x.name === "vs") ? "fs" : "vs"); return call(); });
  wrap(P, "linkProgram", (call) => { s.n.link += 1; stage("link"); return call(); });
  wrap(P, "getProgramParameter", function (call, a) { if (a[1] === this.LINK_STATUS) stage("check"); return call(); });
  wrap(P, "getSyncParameter", (call) => { stage(s.stages.some((x) => x.name === "check") ? "gate" : "wait"); return call(); });
  wrap(P, "fenceSync", (call) => { const l = s.stages.at(-1); if (l !== undefined && l.name === "gate" && l.frame === s.frame) stage("size"); return call(); });
  wrap(P, "texStorage2D", (call) => { s.allocs += 1; stage(s.stages.some((x) => x.name === "art") ? "mask" : "art"); return call(); });
  wrap(P, "texSubImage2D", function (call, a) { if (s.want > 0 && !(a[8] instanceof Uint8Array)) { const g = a[8].getContext("2d"), n = s.gets; s.cap = { w: a[4], h: a[5], art: Array.from(g.getImageData(0, 0, a[4], a[5]).data) }; s.gets = n; } if (s.want > 0 && a[8] instanceof Uint8Array) s.cap.mask = Array.from(a[8]); stage("upload"); return time("up", call); });
  wrap(P, "drawArrays", function (call) { const warm = s.wiped !== s.frame; s.wiped = 0; while (!warm && ["upload", "show"].includes(s.stages.at(-1)?.name) && s.stages.at(-1)?.frame === s.frame) s.stages.pop(); stage(warm ? "warm" : "graded"); const r = time("draw", call); if (!warm && s.want > 0 && s.cap.mask !== undefined) { const out = new Uint8Array(s.cap.w * s.cap.h * 4), n = s.reads; this.readPixels(0, 0, s.cap.w, s.cap.h, this.RGBA, this.UNSIGNED_BYTE, out); s.reads = n; s.got.push({ ...s.cap, out: Array.from(out) }); s.cap = {}; s.want -= 1; } return r; });
  window.requestAnimationFrame = (cb) => raf((t) => { s.frame += 1; if (s.last > 0) s.gaps.push(t - s.last); s.last = t; s.cur = { up: 0, draw: 0, comp: 0 }; const t0 = performance.now(), d0 = window.__driver?.stats.draws, k0 = window.__driver?.sun.skips, a1 = s.allocs; cb(t); if (s.allocs !== a1 && window.__driver?.stats.draws !== d0 && window.__driver?.sun.skips === k0) s.allocDrawn += 1; const ms = performance.now() - t0; s.cb.push(ms); for (const x of s.stages) if (x.frame === s.frame) Object.assign(x, { ms, cur: { ...s.cur } }); if (s.stages.at(-1)?.name !== "graded" && window.__driver?.stats.draws !== d0 && window.__driver?.sun.skips === k0) s.drew.push(s.frame); if (s.cur.up + s.cur.draw + s.cur.comp > 0) { s.up.push(s.cur.up); s.draw.push(s.cur.draw); s.comp.push(s.cur.comp); } });
};
/** r7: the board's box as shown on screen (board and GL pane), cut from a device-scale screenshot into a canvas of the board's backing size. */
const SHOWN_JS = () => { window.SHOWN = async (b64) => { const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode(); const b = document.querySelector("#board"), r = b.getBoundingClientRect(), k = img.width / innerWidth, c = document.createElement("canvas"); c.width = b.width; c.height = b.height; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(img, Math.round(r.left * k), Math.round(r.top * k), Math.round(r.width * k), Math.round(r.height * k), 0, 0, b.width, b.height); return c; }; };
const p95 = (xs) => { const a = [...xs].sort((x, y) => x - y); return a.length === 0 ? 0 : a[Math.min(a.length - 1, Math.floor(a.length * 0.95))]; };
/** r7b (QA N2): the board at its real backing size, as a phone measures it: headless Chrome reports device-pixel-content-box sizes in CSS px, so the driver would size the board at 1 backing px per CSS px; dropping that field makes it use clientWidth x devicePixelRatio. */
const REAL_BACKING = () => { const RO = window.ResizeObserver; if (RO) window.ResizeObserver = class extends RO { constructor(cb) { super((es, o) => cb(es.map((e) => ({ target: e.target, contentRect: e.contentRect, contentBoxSize: e.contentBoxSize, borderBoxSize: e.borderBoxSize })), o)); } }; };
const open = async (width, height, init = {}, dpr = 3) => {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errs = [], ext = [], warns = [];
  page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); if (m.type() === "warning" && m.text().startsWith("sunny look")) warns.push(m.text()); });
  page.on("request", (r) => { const u = r.url(); if (!(u.startsWith(origin) || u.startsWith("data:") || u.startsWith("blob:"))) ext.push(u); });
  await page.addInitScript(REAL_BACKING); await page.addInitScript(WRAP); await page.addInitScript(SHOWN_JS); await page.addInitScript((v) => Object.assign(window, v), init);
  await page.goto(`${origin}/maker/`, { waitUntil: "load" });
  await press(page, "New project"); await press(page, "Continue"); await press(page, "Create"); await page.waitForSelector(".toolbar");
  await press(page, "Test");
  /** r5: the checks start once the look is set up (its stages run in frames that draw nothing, so this takes about a second); check 10 times the setup itself. */
  await page.waitForFunction(() => location.search.includes("project=") && window.__play !== undefined && window.__driver.stats.draws > 0 && (window.__noGl === true || window.__sun.stages.some((x) => x.name === "graded")), null, { timeout: 20000 });
  await page.evaluate(() => { window.__hud?.hideBanner(); window.__play.followId = null; const c = document.querySelector("#board"); Object.assign(window.__cam, { x: 0, y: 0, follow: null, s: Math.max(1, Math.floor(Math.min(c.width / 160, c.height / 112))) }); window.__driver.touch(); });
  await page.waitForTimeout(800);
  return { ctx, page, errs, ext, warns };
};
/** One graded pass read back after its draw and checked against the JS reference on the same uploaded art and mask (sky band on, Test's cell). */
const glCheck = async (page, s) => {
  await page.evaluate((k) => { window.__sun.want = 1; if (k !== null) window.__cam.s = k; window.__cam.x += window.__play.cell.w; window.__driver.touch(); }, s);
  await page.waitForFunction(() => window.__sun.got.length > 0, null, { timeout: 10000 });
  // F4b carry (QA PR #158 review §1): the arrays come back as one base64 string each (no per-sample objects), with the page's own counts; node checks its decoded counts equal the page's before comparing.
  const c = await page.evaluate(() => { const g = window.__sun.got.shift(), b64 = (v) => { const u = new Uint8Array(v), parts = []; for (let i = 0; i < u.length; i += 0x8000) parts.push(String.fromCharCode(...u.subarray(i, i + 0x8000))); return btoa(parts.join("")); }; window.__cam.x -= window.__play.cell.w; window.__driver.touch(); const n = { art: g.art.length, out: g.out.length, mask: g.mask.length, ones: Array.prototype.filter.call(g.mask, (v) => v > 0).length }; return { w: g.w, h: g.h, art: b64(g.art), out: b64(g.out), mask: b64(g.mask), n, cell: window.__play.cell, s: window.__cam.s }; });
  const { w, h } = c, art = new Uint8ClampedArray(Buffer.from(c.art, "base64")), out = new Uint8Array(Buffer.from(c.out, "base64")), mask = new Uint8Array(Buffer.from(c.mask, "base64")), ones = mask.filter((v) => v > 0).length;
  if (art.length !== c.n.art || out.length !== c.n.out || mask.length !== c.n.mask || ones !== c.n.ones) throw new Error(`check 5 transfer: page ${JSON.stringify(c.n)} vs node ${JSON.stringify({ art: art.length, out: out.length, mask: mask.length, ones })}`);
  c.out = out; c.mask = mask; sunApply(art, sunTables(w, h, c.cell.w, c.cell.h, true), mask);
  let off = 0, worst = 0;
  for (let i = 0; i < w * h; i += 1) { let d = 0; for (let k = 0; k < 3; k += 1) d = Math.max(d, Math.abs(art[i * 4 + k] - c.out[((h - 1 - Math.floor(i / w)) * w + (i % w)) * 4 + k])); off += d > 2 ? 1 : 0; worst = Math.max(worst, d); }
  return { off, worst, w, h, s: c.s, ones };
};
/** r7b (QA R3, N2): the board's hole against the GL output, every px. The pane is panned by fractions of an art px with the play clock held and no reset between fractions (a compositor may treat a transform that moves from one fraction to another differently from one that leaves a whole px); the translate must equal the pan's own (the first pan's translate less the pan's sub-art-px offset in device px: placed by the driver's geometry, not read from the style string), and each screenshot (device scale, the board's box cut out) must equal, in every board px the board leaves clear, the GL output placed by the pane's own transform (its translate in device px must be whole). */
const onScreen = async (page, pans) => {
  const rows = [];
  for (const f of pans) {
    await page.evaluate(async (f) => {
      const s = window.__sun, d = window.__driver, clock = window.__play.world.clock, cam = window.__cam, pane = document.querySelector("#board-look"), b = document.querySelector("#board"), wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
      const fresh = window.__c15 === undefined || window.__c15.base !== Math.floor(f);
      clock.pause();
      if (fresh) {
        s.want = 1; s.got.length = 0; cam.x = window.__play.cell.w * 2 + Math.floor(f); d.touch();
        for (let i = 0; i < 60 && s.got.length === 0; i += 1) await wait(50);
      }
      cam.x = window.__play.cell.w * 2 + f; d.touch(); await wait(300);
      const g = fresh ? s.got.shift() : window.__c15, n = s.gets, own = b.getContext("2d").getImageData(0, 0, b.width, b.height).data;
      s.gets = n;
      const m = new DOMMatrixReadOnly(getComputedStyle(pane).transform), dpr = devicePixelRatio;
      const cs = getComputedStyle(pane), box = pane.parentElement, ks = getComputedStyle(box), bs = getComputedStyle(b), devX = Math.round((window.__play.cell.w * 2 + f) * cam.s);
      const placed = box.nextElementSibling === b && cs.pointerEvents === "none" && cs.visibility === "visible" && ks.position === "fixed" && ks.overflow === "hidden" && ks.display === "block" && ["top", "left", "width", "height"].every((k) => ks[k] === bs[k]);
      window.__c15 = { placed, sub: devX - Math.floor(devX / cam.s) * cam.s, base: Math.floor(f), w: g?.w ?? 0, h: g?.h ?? 0, out: fresh ? Uint8Array.from(g?.out ?? []) : g.out, own, bw: b.width, bh: b.height, s: cam.s, a: m.a * dpr, tx: m.e * dpr, ty: m.f * dpr, ph: pane.height, dpr, copies: s.copies };
    }, f);
    const r = await page.evaluate(async (shot) => {
      const c = await SHOWN(shot), seen = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, v = window.__c15;
      const top = v.ty + (v.ph - v.h) * v.a, whole = Math.abs(v.tx - Math.round(v.tx)) < 1e-2 && Math.abs(v.ty - Math.round(v.ty)) < 1e-2, tx = Math.round(v.tx), ty = Math.round(top);
      let holes = 0, off = 0, worst = 0;
      for (let y = 0; y < v.bh; y += 1) for (let x = 0; x < v.bw; x += 1) {
        const q = (y * v.bw + x) * 4, ax = Math.floor((x - tx) / v.a), ay = Math.floor((y - ty) / v.a);
        if (v.own[q + 3] !== 0 || ax < 0 || ay < 0 || ax >= v.w || ay >= v.h) continue;
        const o = ((v.h - 1 - ay) * v.w + ax) * 4;
        const dd = Math.max(Math.abs(seen[q] - v.out[o]), Math.abs(seen[q + 1] - v.out[o + 1]), Math.abs(seen[q + 2] - v.out[o + 2]));
        holes += 1;
        if (dd > 2) off += 1;
        if (dd > worst) worst = dd;
      }
      return { holes, off, worst, whole, dpr: v.dpr, s: v.s, copies: v.copies, tx: v.tx, ty: v.ty, sub: v.sub, placed: v.placed };
    }, (await page.screenshot({ scale: "device" })).toString("base64"));
    rows.push({ f, ...r, at: Math.abs(r.tx - (rows.length === 0 ? r.tx : rows[0].tx - r.sub)) < 0.02 && Math.abs(r.ty - (rows.length === 0 ? r.ty : rows[0].ty)) < 0.02 });
  }
  return rows;
};
const onText = (rows) => rows.map((r) => `+${r.f}: ${r.holes} px, ${r.off} off (worst ${r.worst}), translate ${r.tx.toFixed(3)},${r.ty.toFixed(3)} dev px${r.whole ? "" : " NOT WHOLE"}${r.at ? "" : " OFF THE PAN'S PLACE"}`).join("; ");
const onOk = (rows) => rows.length > 0 && rows[0].f === 0 && rows.every((r) => r.holes > 1000 && r.off === 0 && r.whole && r.at && r.placed && r.copies === 0);
/** r7b (QA R1): after Back to maker nothing from Test covers the maker (the clip box is hidden, the board and HUD gone, no sampled px of the old board box is Test's clear colour), then Test opens again with the box shown, the same pane and still one GL context. A box with pointer-events none is skipped by elementFromPoint, so the check reads display and pixels. */
const afterBack = async (width, height) => {
  const { ctx, page, errs } = await open(width, height);
  await press(page, "Back to maker");
  await page.waitForTimeout(800);
  const shot = (await page.screenshot({ scale: "device" })).toString("base64");
  const r = await page.evaluate(async (shot) => {
    const clip = document.querySelector("#board-clip"), pane = document.querySelector("#board-look"), img = new Image();
    img.src = `data:image/png;base64,${shot}`; await img.decode();
    const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const g = c.getContext("2d"); g.drawImage(img, 0, 0);
    const k = img.width / innerWidth, box = clip.getBoundingClientRect(), pts = [[0.5, 0.5], [0.2, 0.3], [0.8, 0.3], [0.2, 0.8], [0.8, 0.8]].map(([a, b]) => g.getImageData(Math.floor((box.left + box.width * a) * k), Math.floor((box.top + box.height * b) * k), 1, 1).data);
    return { display: getComputedStyle(clip).display, board: document.querySelector("#board") === null, hud: document.querySelector("#hud") === null, dark: pts.filter((p) => p[0] === 13 && p[1] === 18 && p[2] === 32).length, n: pts.length, kept: pane !== null && pane.isConnected, ctx: window.__sun.n.ctx, w: box.width };
  }, shot);
  await press(page, "Test");
  await page.waitForFunction(() => window.__driver !== undefined && window.__driver.sun.passes > 0 && window.__sun.stages.some((x) => x.name === "graded"), null, { timeout: 20000 });
  await page.waitForTimeout(400);
  const again = await page.evaluate(() => { const clip = document.querySelector("#board-clip"), pane = document.querySelector("#board-look"), b = document.querySelector("#board"), ks = getComputedStyle(clip), bs = getComputedStyle(b); return { display: ks.display, pane: getComputedStyle(pane).visibility, same: pane.isConnected && clip.nextElementSibling === b, box: ["top", "left", "width", "height"].every((k) => ks[k] === bs[k]), ctx: window.__sun.n.ctx, copies: window.__sun.copies }; });
  await ctx.close();
  return { r, again, errs };
};


/** r7c (QA R4): a page built from tools/play-stage/index.html, not the maker: opened at the play page's own URL (query: ?look=off, or the trial's ?hold=1), set up, the play clock held. */
const openPlay = async (width, height, dpr, query = "", noGl = false) => {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.addInitScript(REAL_BACKING); await page.addInitScript(WRAP); await page.addInitScript(SHOWN_JS); await page.addInitScript((v) => { window.__noGl = v; }, noGl);
  await page.goto(`${origin}${PLAY}${query}`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__play !== undefined && window.__driver.stats.draws > 0 && (window.__noGl === true || window.__sun.stages.some((x) => x.name === "graded")), null, { timeout: 30000 });
  await page.evaluate(() => { window.__hud?.hideBanner(); window.__play.world.clock.pause(); window.__play.followId = null; Object.assign(window.__cam, { x: 0, follow: null }); window.__driver.touch(); });
  await page.waitForTimeout(600);
  return { ctx, page, errs };
};
/** The board's box as shown on screen (a device-scale screenshot), as rgba bytes of the board's backing size, plus the distinct colours in it. */
const shownOf = async (page) => page.evaluate(async (shot) => { const c = await SHOWN(shot), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, seen = new Set(); for (let i = 0; i < d.length; i += 4) seen.add((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]); return { w: c.width, h: c.height, colours: seen.size, data: Array.from(d) }; }, (await page.screenshot({ scale: "device" })).toString("base64"));
/** r7c (QA R4): on the play page the look-on screen is the GL graded picture (every hole px within 2, so not a flat colour, whatever CSS sits on the board) and differs from the look-off screen, which has the same landmarks (luma correlation). */
const playScreen = async (width, height, dpr, query) => {
  const on = await openPlay(width, height, dpr, query), off = await openPlay(width, height, dpr, query, true);
  const rows = await onScreen(on.page, [0]), a = await shownOf(on.page);
  const o = await off.page.evaluate(() => { window.__cam.x = window.__play.cell.w * 2; window.__driver.touch(); }).then(() => off.page.waitForTimeout(400)).then(() => shownOf(off.page));
  let diff = 0, sa = 0, sb = 0, saa = 0, sbb = 0, sab = 0, n = 0;
  for (let i = 0; i < a.data.length; i += 4) {
    const dd = Math.max(Math.abs(a.data[i] - o.data[i]), Math.abs(a.data[i + 1] - o.data[i + 1]), Math.abs(a.data[i + 2] - o.data[i + 2])), x = a.data[i] * 0.3 + a.data[i + 1] * 0.59 + a.data[i + 2] * 0.11, y = o.data[i] * 0.3 + o.data[i + 1] * 0.59 + o.data[i + 2] * 0.11;
    diff += dd > 2 ? 1 : 0; n += 1; sa += x; sb += y; saa += x * x; sbb += y * y; sab += x * y;
  }
  const corr = (sab - (sa * sb) / n) / Math.sqrt((saa - (sa * sa) / n) * (sbb - (sb * sb) / n) || 1);
  await on.ctx.close(); await off.ctx.close();
  return { rows, colours: a.colours, offColours: o.colours, diff, n, corr, errs: on.errs.length + off.errs.length };
};
const playOk = (r) => onOk(r.rows) && r.colours > 64 && r.diff > r.n * 0.02 && r.corr > 0.7 && r.errs === 0;
const playText = (r) => `${onText(r.rows)}; ${r.colours} colours on screen (look off ${r.offColours}); ${r.diff} of ${r.n} board px differ from the look-off screen; luma correlation with look off ${r.corr.toFixed(3)}; page errors ${r.errs}`;
const playscreen = async () => {
  const query = process.env.SMOKE_QUERY ?? "";
  for (const [width, height, dpr] of [[390, 844, 3], [384, 853, 2.8125]]) {
    const r = await playScreen(width, height, dpr, query);
    check(`17 on the play-stage page ${process.env.SMOKE_PLAY === undefined ? "(standalone play)" : "(SMOKE_PLAY)"}${query} the look-on screen is the GL graded picture and differs from look off @${width} dpr ${dpr}`, playOk(r), playText(r));
  }
};
/** r7b: check 15 (the pane on screen, every hole px, whole-device-px placement at real backing size, dpr 3 and 2.8125) and check 16 (nothing from Test covers the maker after Back, Test opens again), each on a page of its own. */
const onscreen = async () => {
  for (const [width, height, dpr] of [[390, 844, 3], [360, 800, 3], [384, 853, 2.8125]]) {
    const { ctx, page } = await open(width, height, {}, dpr);
    const rows = await onScreen(page, dpr === 3 ? [0, 0.25, 0.5, 0.75, 0.5, 1.5, 1.25] : [0, 0.25, 0.5, 0.75, 1.5]);
    check(`15 the GL pane is the board's surface at its real backing size, whole device px, no GL to 2D copy @${width} dpr ${dpr}`, onOk(rows), `s ${rows[0].s}; ${onText(rows)}; pane in a clip box with the board's own box, just before the board, pointer-events none, shown: ${rows.every((x) => x.placed)}; GL to 2D copies ${rows[0].copies}`);
    await ctx.close();
  }
  for (const [width, height] of [[390, 844], [360, 800]]) {
    const { r, again, errs } = await afterBack(width, height);
    check(`16 after Back to maker nothing from Test covers the maker; Test opens again with the same pane @${width}`, r.display === "none" && r.board && r.hud && r.dark === 0 && r.n === 5 && r.kept && r.ctx === 1 && again.display === "block" && again.pane === "visible" && again.same && again.box && again.ctx === 1 && again.copies === 0 && errs.length === 0, `after Back: clip display ${r.display}, board gone ${r.board}, HUD gone ${r.hud}, ${r.dark} of ${r.n} sampled px of the old board box are Test's clear colour, pane kept ${r.kept}, GL contexts ${r.ctx}; Test again: clip ${again.display}, pane ${again.pane}, same pane before the board ${again.same}, clip in the board's box ${again.box}, GL contexts ${again.ctx}, copies ${again.copies}, page errors ${errs.length}`);
  }
};
try {
  if (process.env.SMOKE_ONLY === "playscreen" || process.env.SMOKE_ONLY === "onscreen") {
    await (process.env.SMOKE_ONLY === "playscreen" ? playscreen() : onscreen());
    console.log(bad === 0 ? "SMOKE PASS" : "SMOKE FAIL");
    await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true });
    process.exit(bad === 0 ? 0 : 1);
  }
  for (const [width, height] of [[390, 844], [360, 800]]) {
    const { ctx, page, errs, ext, warns } = await open(width, height);
    const [g1, p1] = await page.evaluate(() => [window.__sun.gets + window.__sun.puts + window.__sun.reads, window.__driver.sun.passes]);
    await page.waitForTimeout(1000);
    const a = await page.evaluate(() => ({ s: window.__cam.s, passes: window.__driver.sun.passes, skips: window.__driver.sun.skips, back: window.__sun.gets + window.__sun.puts + window.__sun.reads, mul: window.__sun.mul, draws: window.__driver.stats.draws, w: document.querySelector("#board").width, h: document.querySelector("#board").height, bytes: window.__driver.sun.bytes }));
    /** QA must-fix 3: Test draws nothing while the view holds, so forced redraws (touch) of the held frame must reuse the graded image. r5b (QA R1): the demo board's idle animations step about 12 times a second, so the play clock is held (paused) across the forced redraws; one settling redraw first brings the graded image to the held time, then all 5 must reuse it. */
    const held = await page.evaluate(async () => {
      const d = window.__driver, c = window.__play.world.clock, wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), wasPaused = c.paused;
      c.pause();
      d.touch();
      await wait(60);
      const k0 = d.sun.skips, p0 = d.sun.passes, n0 = c.now(), per = [];
      for (let i = 0; i < 5; i += 1) { d.touch(); await wait(50); per.push(`${d.sun.skips - k0}/${d.sun.passes - p0}`); }
      const out = { reused: d.sun.skips - k0, passes: d.sun.passes - p0, moved: c.now() - n0, paused: c.paused, per: per.join(" ") };
      if (!wasPaused) c.resume();
      return out;
    });
    check(`1 look on the GPU, held frames reuse it @${width}`, p1 > 0 && a.passes <= a.draws && held.reused === 5 && held.passes === 0 && held.moved === 0 && held.paused, `GL passes ${a.passes} in ${a.draws} drawn frames (${p1} before a 1 s wait); with the play clock held, ${held.reused} of 5 forced redraws reused it and ${held.passes} graded (all 5 must reuse it; reused/graded after each: ${held.per}), clock moved ${held.moved} ms; board ${a.w}x${a.h} s ${a.s}, look memory ${(a.bytes / 2 ** 20).toFixed(2)} MiB (VIEW_B 1 B + ART_B 4 B per art px, CAP_B 9 B per capacity px)`);
    check(`2 F3c-a shadows still draw @${width}`, a.mul >= 6, `${a.mul} multiply draws on the art view`);
    if (SHOTS !== "") writeFileSync(join(SHOTS, `${width}-test.png`), await page.screenshot({ scale: "device" }));
    /** 4x crops of the view as shown (r7: a screenshot, the board being a hole over the GL pane): the top-left 4 x 3 tiles (sky band and glow) and the bottom-right 4 x 3 tiles (the vignette corner). */
    const crops = await page.evaluate(async (shot) => {
      const b = await SHOWN(shot), cell = window.__play.cell, s = window.__cam.s, aw = Math.floor(b.width / s), ah = Math.floor(b.height / s), padX = Math.floor((b.width - aw * s) / 2), padY = Math.floor((b.height - ah * s) / 2);
      const cut = (x, y) => { const out = document.createElement("canvas"); out.width = 16 * cell.w; out.height = 12 * cell.h; const g = out.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(b, padX + x * s, padY + y * s, 4 * cell.w * s, 3 * cell.h * s, 0, 0, out.width, out.height); return out.toDataURL("image/png"); };
      return { sky: cut(0, 0), corner: cut(Math.min(aw, window.__play.world.grid.cols * cell.w - window.__cam.x) - 4 * cell.w, Math.min(ah, window.__play.world.grid.rows * cell.h - window.__cam.y) - 3 * cell.h) };
    }, (await page.screenshot({ scale: "device" })).toString("base64"));
    if (SHOTS !== "") for (const [k, url] of Object.entries(crops)) writeFileSync(join(SHOTS, `${width}-${k === "sky" ? "sky-glow" : "vignette-corner"}-crop-4x.png`), Buffer.from(url.split(",")[1], "base64"));
    const p0 = await page.evaluate(() => window.__driver.sun.passes), d0 = await page.evaluate(() => window.__driver.stats.draws);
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
      const crop = await page.evaluate(async (shot) => {
        const b = await SHOWN(shot), cell = window.__play.cell, s = window.__cam.s, wa = 4 * cell.w, ha = 4 * cell.h;
        const out = document.createElement("canvas"); out.width = wa * 4; out.height = ha * 4; const g = out.getContext("2d"); g.imageSmoothingEnabled = false;
        const padX = Math.floor((b.width - Math.floor(b.width / s) * s) / 2), padY = Math.floor((b.height - Math.floor(b.height / s) * s) / 2);
        g.drawImage(b, cell.w * s + padX, 0 * s + padY, wa * s, ha * s, 0, 0, wa * 4, ha * 4);
        return { url: out.toDataURL("image/png"), walking: window.__play.walk !== null };
      }, (await page.screenshot({ scale: "device" })).toString("base64"));
      if (SHOTS !== "") writeFileSync(join(SHOTS, `${width}-walk-crop-4x.png`), Buffer.from(crop.url.split(",")[1], "base64"));
      await page.waitForFunction(() => window.__play.walk === null, null, { timeout: 15000 });
      await page.waitForTimeout(300);
      const passes = (await page.evaluate(() => window.__driver.sun.passes)) - p0, frames = (await page.evaluate(() => window.__driver.stats.draws)) - d0;
      check(`3 a walk is graded frame by frame @${width}`, passes > 0 && frames > 0, `placement: unit walked ${moved.from.c},${moved.from.r} -> ${moved.to.c},${moved.to.r} over ${frames} drawn frames with ${passes} GL passes, through the first shaft band (crop taken ${crop.walking ? "mid-walk" : "after the walk"})`);
    } else check(`3 a walk is graded frame by frame @${width}`, false, "no unit could walk");
    /** F3c-b2s (QA r5 ?cell=48): s 1 is past Test's pinch floor, so the view is past the look's capacity; there the picture stays plain and the look regrows once (2 textures), only in frames that draw nothing new (undrawn, or reusing the last image), then grades; a second walk there allocates nothing. */
    const g = await page.evaluate(async () => {
      const c = window.__cam, s = window.__sun, d = window.__driver, frame = () => new Promise((ok) => requestAnimationFrame(() => ok())), s0 = c.s, a0 = s.allocs, p0 = d.sun.passes, w0 = window.__sunGl.canvas.width;
      c.s = 1; d.touch(); await frame();
      const p1 = d.sun.passes;
      for (let i = 0; i < 40; i += 1) { d.touch(); await frame(); }
      await new Promise((ok) => setTimeout(ok, 1000));
      d.touch(); await frame(); await frame();
      const a2 = s.allocs, w2 = window.__sunGl.canvas.width, p2 = d.sun.passes;
      c.s = s0; for (let i = 0; i < 4; i += 1) { d.touch(); await frame(); }
      c.s = 1; for (let i = 0; i < 12; i += 1) { d.touch(); await frame(); }
      const a3 = s.allocs;
      c.s = s0; d.touch(); await frame();
      return { first: p1 - p0, grew: a2 - a0, w0, w2, graded: p2 - p1, again: a3 - a2, drawn: s.allocDrawn };
    });
    check(`14 past the pinch floor: plain, one regrow in frames that draw nothing new, then graded @${width}`, g.first === 0 && g.grew === 2 && g.w2 > g.w0 && g.graded > 0 && g.again === 0 && g.drawn === 0, `the first frame at s 1: GL passes ${g.first}; then texStorage2D ${g.grew}, GL canvas width ${g.w0} -> ${g.w2}, ${g.graded} graded; a second walk there: texStorage2D ${g.again}; allocations in frames that drew anew so far ${g.drawn}`);
    /** r7 (phone tables r6, WebView): the GL pane is the visible board surface: in a clip box with the board's own box, just before the board (so under it), pointer-events none, shown; with the play clock held and the camera on whole art px, what shows in the board's hole is the GL output in place (64 art px sampled, each within 2); no frame drew GL onto a 2D canvas. */
    /** The U4 gate on this GPU: the shader against the JS float chain, at the smoke zoom and at s 1. */
    const back0 = await page.evaluate(() => window.__sun.gets + window.__sun.puts + window.__sun.reads);
    for (const s of [null, 1]) { const r = await glCheck(page, s); check(`5 GL equals the JS reference @${width} s ${r.s}`, r.off === 0, `${r.w}x${r.h} art px, mask ones ${r.ones}: ${r.off} px off by more than 2, worst ${r.worst}`); }
    await page.evaluate(() => { window.__cam.s = Math.max(1, Math.floor(Math.min(document.querySelector("#board").width / 160, document.querySelector("#board").height / 112))); window.__driver.touch(); });
    /** F3c-b2: the proxy pans one art px a frame (16 px ping-pong) so every frame is drawn and graded; a held view draws nothing. */
    await page.evaluate(() => { const s = window.__sun, c = window.__cam, x0 = c.x; let k = 0; for (const x of [s.cb, s.gaps, s.up, s.draw, s.comp]) x.length = 0; s.last = 0; window.__pan = setInterval(() => { k += 1; c.x = x0 + (k % 32 < 16 ? k % 16 : 16 - (k % 16)); }, 16); setTimeout(() => { clearInterval(window.__pan); c.x = x0; }, 4000); });
    await page.waitForTimeout(4100);
    const p = await page.evaluate(() => { const s = window.__sun, b = document.querySelector("#board"), k = window.__cam.s; return { cb: s.cb, gaps: s.gaps, up: s.up, draw: s.draw, comp: s.comp, aw: Math.floor(b.width / k) + 1, ah: Math.floor(b.height / k) + 1, mb: window.__driver.sun.bytes / 2 ** 20, back: s.gets + s.puts + s.reads, copies: s.copies }; });
    check(`6 no read-back while Test runs @${width}`, a.back === g1 && p.back === back0, `getImageData + putImageData + readPixels: ${g1} at the first frame (the sheets' alpha, once), ${a.back} after the hold, +${p.back - back0} over the 4 s pan (the smoke's own checked passes are not counted)`);
    const dropped = p.gaps.filter((g) => g > 25).length, f2 = (x) => p95(x).toFixed(2);
    console.log(`PROXY @${width} (headless desktop, SwiftShader GL, proxy only, panning): ${p.gaps.length} frames in 4 s, frame (rAF callback) p95 ${f2(p.cb)} ms, look CPU side p95: upload ${f2(p.up)}, GL draw ${f2(p.draw)}, present (the board's 2D work) ${f2(p.comp)} ms over ${p.up.length} drawn frames, GL to 2D copies ${p.copies}, gap p95 ${f2(p.gaps)} ms, dropped (gap > 25 ms) ${dropped} = ${((100 * dropped) / Math.max(1, p.gaps.length)).toFixed(2)}%, art view ${p.aw}x${p.ah}, look memory ${p.mb.toFixed(2)} MiB (the driver's count)`);
    /** r4: each setup stage in its own frame, in order; then a walk over Test's pinch range (floorS at the board's backing px per CSS px: 44 CSS px a cell, board.ts MIN_CELL_CSS, up to 6 x that; one level every 2 frames, as Test's pinch allows) reallocates nothing. */
    const [st, drew] = await page.evaluate(() => [window.__sun.stages.filter((x) => x.name !== "gate").filter((x, i, a) => i === 0 || x.name !== a[i - 1].name), window.__sun.drew]), order = ["context", "vs", "fs", "link", "wait", "check", "art", "mask", "upload", "warm", "show", "graded"], frames = st.map((x) => x.frame);
    check(`10 setup one stage per frame, none in a frame that draws anew @${width}`, JSON.stringify(st.map((x) => x.name)) === JSON.stringify(order) && frames.every((f, i) => i === 0 || f > frames[i - 1]) && st.every((x) => x.name === "graded" || !drew.includes(x.frame)), `${st.map((x) => `${x.name} f${x.frame} ${(x.ms ?? 0).toFixed(1)} ms`).join(", ")}; drawn setup frames f${drew.join(", f")}`);
    console.log(`PROXY @${width} setup (proxy only, frame ms per stage): ${st.filter((x) => x.name !== "graded").map((x) => `${x.name} ${(x.ms ?? 0).toFixed(1)}`).join(", ")}; first graded frame ${(st.at(-1)?.ms ?? 0).toFixed(1)} ms (upload ${(st.at(-1)?.cur?.up ?? 0).toFixed(1)}, GL draw ${(st.at(-1)?.cur?.draw ?? 0).toFixed(1)}, present ${(st.at(-1)?.cur?.comp ?? 0).toFixed(1)}); worst non-context ${Math.max(...st.filter((x) => x.name !== "graded" && x.name !== "context").map((x) => x.ms ?? 0)).toFixed(1)} ms`);
    const z = await page.evaluate(async () => {
      const b = document.querySelector("#board"), c = window.__cam, s = window.__sun, kx = b.width / b.getBoundingClientRect().width, cell = window.__play.cell, lo = Math.max(1, Math.ceil((44 * kx) / Math.min(cell.w, cell.h))), a0 = s.allocs, w0 = window.__sunGl.canvas.width, h0 = window.__sunGl.canvas.height, s0 = c.s, cb0 = s.cb.length, z0 = s.sized;
      const wait = () => new Promise((ok) => requestAnimationFrame(() => ok()));
      const hi = Math.max(lo, Math.ceil(6 * kx)), walk = [];
      for (let k = hi; k >= lo; k -= 1) walk.push(k);
      for (let k = lo + 1; k <= hi; k += 1) walk.push(k);
      for (const k of walk) { c.s = k; window.__driver.touch(); await wait(); await wait(); }
      c.s = s0; window.__driver.touch(); await wait();
      return { lo, hi, steps: walk.length, sized: s.sized - z0, allocs: s.allocs - a0, resized: window.__sunGl.canvas.width !== w0 || window.__sunGl.canvas.height !== h0, cap: `${w0}x${h0}`, cb: s.cb.slice(cb0), mb: window.__driver.sun.bytes / 2 ** 20 };
    });
    check(`11 a zoom walk reallocates nothing @${width}`, z.allocs === 0 && !z.resized && z.sized === 0, `s ${z.hi} down to ${z.lo} and back (${z.steps} steps): texStorage2D ${z.allocs}, GL canvas ${z.cap} ${z.resized ? "resized" : "unchanged"}, 2D canvas resizes ${z.sized}, look memory ${z.mb.toFixed(2)} MiB`);
    console.log(`PROXY @${width} zoom walk (proxy only): frame (rAF callback) p95 ${p95(z.cb).toFixed(2)} ms, max ${Math.max(...z.cb).toFixed(2)} ms over ${z.cb.length} frames`);
    /** r5 (EA ruling 1): the one look outlives Test; the next open in the same page sets nothing up and grades every drawn frame. */
    const n0 = await page.evaluate(() => ({ ...window.__sun.n, allocs: window.__sun.allocs }));
    await page.evaluate(() => { window.__old = window.__driver; });
    await press(page, "Back to maker"); await page.waitForSelector(".toolbar"); await press(page, "Test");
    await page.waitForFunction(() => window.__driver !== window.__old && window.__driver?.stats.draws > 0, null, { timeout: 20000 }).catch(() => undefined);
    await page.waitForTimeout(800);
    const o2 = await page.evaluate(() => ({ ...window.__sun.n, allocs: window.__sun.allocs, draws: window.__driver.stats.draws, passes: window.__driver.sun.passes, skips: window.__driver.sun.skips }));
    check(`12 Test open 2: setup 0, every drawn frame graded @${width}`, o2.ctx === n0.ctx && o2.compile === n0.compile && o2.link === n0.link && o2.allocs === n0.allocs && o2.draws > 0 && o2.passes > 0 && o2.passes + o2.skips === o2.draws, `contexts ${n0.ctx} -> ${o2.ctx}, shaders ${n0.compile} -> ${o2.compile}, links ${n0.link} -> ${o2.link}, texStorage2D ${n0.allocs} -> ${o2.allocs}; open 2 drew ${o2.draws} frames: ${o2.passes} GL passes + ${o2.skips} reused`);
    check(`7 quiet, no fallback said @${width}`, errs.length === 0 && ext.length === 0 && warns.length === 0, errs.concat(ext, warns).join(" | ") || "ok");
    await ctx.close();
    /** The named fallback in the browser: WebGL2 denied. */
    const no = await open(width, height, { __noGl: true }), n = await no.page.evaluate(() => ({ passes: window.__driver.sun.passes, draws: window.__driver.stats.draws }));
    check(`8 no WebGL2: Test draws ungraded and says so once @${width}`, n.passes === 0 && n.draws > 0 && no.errs.length === 0 && no.warns.length === 1 && no.warns[0] === "sunny look ungraded: no WebGL2", `${n.draws} drawn frames, ${n.passes} GL passes, said [${no.warns.join(" | ")}], errors [${no.errs.join(" | ")}]`);
    /** F3c-b2s (QA r5 zoom steps with look=off): Test's whole pinch range with forced redraws resizes no 2D canvas. */
    const nz = await no.page.evaluate(async () => {
      const b = document.querySelector("#board"), c = window.__cam, s = window.__sun, kx = b.width / b.getBoundingClientRect().width, cell = window.__play.cell, lo = Math.max(1, Math.ceil((44 * kx) / Math.min(cell.w, cell.h))), hi = Math.max(lo, Math.ceil(6 * kx)), z0 = s.sized, d0 = window.__driver.stats.draws, s0 = c.s, walk = [];
      const wait = () => new Promise((ok) => requestAnimationFrame(() => ok()));
      for (let k = hi; k >= lo; k -= 1) walk.push(k);
      for (let k = lo + 1; k <= hi; k += 1) walk.push(k);
      for (const k of walk) { c.s = k; window.__driver.touch(); await wait(); await wait(); }
      c.s = s0; window.__driver.touch(); await wait();
      return { lo, hi, steps: walk.length, sized: s.sized - z0, draws: window.__driver.stats.draws - d0 };
    });
    check(`13 no WebGL2: a zoom walk resizes no 2D canvas @${width}`, nz.sized === 0 && nz.draws > nz.steps, `s ${nz.hi} down to ${nz.lo} and back (${nz.steps} steps, ${nz.draws} drawn frames): 2D canvas resizes ${nz.sized}`);
    await no.ctx.close();
    /** A lost context (WEBGL_lose_context): ungraded until restored, said once, then graded again with no forced redraw needed. */
    const lc = await open(width, height), pg = lc.page;
    /** UX addendum (2) and r7: the HUD is drawn outside the look. Two shots, graded and then plain (the context lost, the board whole again): outside the board (the HUD) they match byte for byte, on the board they differ. */
    const shoot = async () => { await pg.waitForTimeout(400); return (await pg.screenshot({ scale: "device" })).toString("base64"); };
    await pg.evaluate(() => { window.__play.world.clock.pause(); window.__driver.touch(); });
    const onShot = await shoot();
    const r = await pg.evaluate(async () => {
      const wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), d = window.__driver, ext = window.__sunGl?.getExtension("WEBGL_lose_context");
      if (ext === undefined || ext === null) return null;
      const p0 = d.sun.passes; window.__lose = ext; ext.loseContext(); d.touch(); await wait(400);
      return { p0, p1: d.sun.passes, board: document.querySelector("#board").getContext("2d").getImageData(0, 0, 1, 1).data[3], pane: getComputedStyle(document.querySelector("#board-look")).visibility };
    });
    const offShot = r === null ? onShot : await shoot();
    const r2 = r === null ? null : await pg.evaluate(async () => {
      const wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), d = window.__driver;
      window.__play.world.clock.resume(); window.__cam.x += window.__play.cell.w; d.touch(); await wait(400);
      const p1 = d.sun.passes; window.__lose.restoreContext(); await wait(1500);
      return { p1, p2: d.sun.passes };
    });
    if (SHOTS !== "") writeFileSync(join(SHOTS, `${width}-test-look-on.png`), Buffer.from(onShot, "base64"));
    if (SHOTS !== "") writeFileSync(join(SHOTS, `${width}-test-look-off.png`), Buffer.from(offShot, "base64"));
    const hud = await pg.evaluate(async ([a, b]) => {
      const load = async (b64) => { const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode(); const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const g = c.getContext("2d"); g.drawImage(img, 0, 0); return g.getImageData(0, 0, c.width, c.height); };
      const A = await load(a), B = await load(b), r = document.querySelector("#board").getBoundingClientRect(), k = A.width / innerWidth, y0 = Math.floor(r.top * k), y1 = Math.ceil(r.bottom * k);
      let outside = 0, inside = 0, hudPx = 0;
      for (let y = 0; y < A.height; y += 1) for (let x = 0; x < A.width; x += 1) { const i = (y * A.width + x) * 4, diff = A.data[i] !== B.data[i] || A.data[i + 1] !== B.data[i + 1] || A.data[i + 2] !== B.data[i + 2]; if (y < y0 || y >= y1) { hudPx += 1; outside += diff ? 1 : 0; } else inside += diff ? 1 : 0; }
      return { outside, inside, hudPx, w: A.width, h: A.height };
    }, [onShot, offShot]);
    check(`4 HUD ungraded @${width}`, hud.outside === 0 && hud.inside > 0 && hud.hudPx > 0, `HUD and page outside the board: ${hud.outside} of ${hud.hudPx} px differ graded vs plain (the context lost); on the board ${hud.inside} px differ, shot ${hud.w}x${hud.h}`);
    check(`9 lost context: the board whole and plain, said once, graded again once restored @${width}`, r !== null && r2 !== null && r.p1 === r.p0 && r.board === 255 && r.pane === "hidden" && r2.p1 === r.p0 && r2.p2 > r2.p1 && lc.errs.length === 0 && lc.warns.length === 1 && lc.warns[0] === "sunny look ungraded: context lost", r === null || r2 === null ? "no GL context seen" : `passes ${r.p0} -> ${r2.p1} while lost (a pan was drawn), board alpha ${r.board}, pane ${r.pane}; ${r2.p2} after restoreContext; said [${lc.warns.join(" | ")}], errors [${lc.errs.join(" | ")}]`);
    await lc.ctx.close();
  }
  await onscreen();
  await playscreen();
  console.log(bad === 0 ? "SMOKE PASS" : "SMOKE FAIL");
  process.exitCode = bad === 0 ? 0 : 1;
} finally { await browser.close(); srv.close(); rmSync(www, { recursive: true, force: true }); }
