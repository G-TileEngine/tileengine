import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { inflateSync } from "node:zlib";
import { buildDrawList, sunApply, sunTables, sunTop, type DrawCmd, type Pixels, type RenderScene, type Standing } from "../../../src/runtime/render/index.ts";

/** U4 look gate (F3c-b): r6b before its grade, through the engine's chain and draw-list mask, against the r6b checkpoint at 1x. The refs are the kit's copies of the art1a styles-code r6b files (sums in the kit). */
const REF = "handoff/steps/tests/step-f3c-b1/ref/";
const TILE = 48;
/** Pinned sha256 of the chain's RGBA output on the gate view: any change to a constant, a rounding step or the mask moves it. M1-2a: re-pinned for the stepped bands (was 44b44781... for the Bayer dither). */
const DIGEST = "89f46c7708eda4da8ae6fc5ecd670ed57ed2fb6f50b6b72810b956d91eff137e";
/** The r6b checkpoint is dithered: the count of px more than 2 levels from it that the stepped shafts give on the gate view, pinned so the change stays exactly the intended one. */
const R6B_OFF = 22279;
type Sprite = { readonly name: string; readonly kind: string; readonly file: string; readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly placed: readonly [number, number]; readonly prop: boolean };

function png(path: string): Pixels {
  const buf = readFileSync(path), idat: Buffer[] = [];
  let w = 0, h = 0, n = 0;
  for (let p = 8; p < buf.length; p += buf.readUInt32BE(p) + 12) {
    const type = buf.toString("latin1", p + 4, p + 8), body = buf.subarray(p + 8, p + 8 + buf.readUInt32BE(p));
    if (type === "IHDR") {
      w = body.readUInt32BE(0);
      h = body.readUInt32BE(4);
      n = body[9] === 6 ? 4 : 3;
    }
    if (type === "IDAT") {
      idat.push(body);
    }
  }
  const raw = inflateSync(Buffer.concat(idat)), row = w * n, px = new Uint8Array(row * h), data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y += 1) {
    const f = raw[y * (row + 1)];
    for (let x = 0; x < row; x += 1) {
      const a = x >= n ? (px[y * row + x - n] ?? 0) : 0, b = y > 0 ? (px[(y - 1) * row + x] ?? 0) : 0, c = x >= n && y > 0 ? (px[(y - 1) * row + x - n] ?? 0) : 0, v = raw[y * (row + 1) + 1 + x] ?? 0;
      const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c), paeth = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      px[y * row + x] = (v + ([0, a, b, (a + b) >> 1, paeth][f ?? 0] ?? 0)) & 255;
    }
  }
  for (let i = 0; i < w * h; i += 1) data.set(n === 4 ? px.subarray(i * 4, i * 4 + 4) : [...px.subarray(i * 3, i * 3 + 3), 255], i * 4);
  return { w, h, data };
}

function gateView(dropMask = false): { readonly out: Uint8ClampedArray; readonly stand: number } {
  const sprites = (JSON.parse(readFileSync(`${REF}b-r6b-sprites/manifest.json`, "utf8")) as { sprites: Sprite[] }).sprites, pics = new Map<string, Pixels>();
  for (const s of sprites) pics.set(s.name, png(`${REF}b-r6b-sprites/${s.file}`));
  const base = png(`${REF}b-r6b-sprites/ref-r6b-48px-nograde.png`), w = base.w, h = base.h;
  const standing: Standing[] = sprites.filter((s) => s.kind !== "tree").map((s) => ({ kind: s.prop ? "object" : "unit", sheet: { id: s.name, columns: 1, fw: s.w, fh: s.h, anchor: { x: s.foot[0], y: s.foot[1], units: "px" } }, c: 0, r: 0, dx: s.placed[0] - TILE / 2, dy: s.placed[1] - TILE }));
  const scene: RenderScene = { cols: w / TILE, rows: h / TILE, tileW: TILE, tileH: TILE, mapSeed: 0, ground: [], above: [], standing, overlays: [] };
  const fit = { s: 1, devW: w, devH: h, artW: w, artH: h, padX: 0, padY: 0, tilesW: w / TILE, tilesH: h / TILE };
  /** Trees enter as the engine draws them: above-unit tile draws after every standing thing (the order r6b's own mask gives, 0 px apart). */
  const trees: DrawCmd[] = sprites.filter((s) => s.kind === "tree").map((s) => ({ band: "base", sheet: s.name, sx: 0, sy: 0, sw: s.w, sh: s.h, dx: s.placed[0] - s.foot[0], dy: s.placed[1] - s.foot[1], dw: s.w, dh: s.h, op: "normal", flipX: false }));
  const list = buildDrawList(scene, fit, { x: 0, y: 0, devX: 0, devY: 0 }, 0, 100), top = new Uint8Array(w * h), cmds = [...list.cmds, ...trees];
  console.log("sky band off for gate run");
  if (!dropMask) {
    sunTop({ ...list, cmds }, w, h, (id) => pics.get(id), top, [0, 0, w, h]);
  }
  const out = new Uint8ClampedArray(base.data);
  sunApply(out, sunTables(w, h, TILE, TILE, false), top);
  return { out, stand: list.stand?.length ?? NaN };
}

test("U4, M1-2a: the stepped chain's output on the gate view is pinned, and sits the pinned distance from the dithered r6b checkpoint at 1x (sky band off for the gate run)", () => {
  const want = png(`${REF}b-r6b/b-r6b-48px-1x.png`), { out, stand } = gateView();
  let off = 0, worst = 0;
  for (let i = 0; i < want.w * want.h; i += 1) {
    let d = 0;
    for (let k = 0; k < 3; k += 1) d = Math.max(d, Math.abs((out[i * 4 + k] ?? 0) - (want.data[i * 4 + k] ?? 0)));
    off += d > 2 ? 1 : 0;
    worst = Math.max(worst, d);
  }
  assert.equal(stand, 18, "every house, prop and unit is a standing draw");
  console.log(`U4 gate: ${off} px off by more than 2, worst ${worst}`);
  assert.equal(off, R6B_OFF);
  assert.equal(createHash("sha256").update(out).digest("hex"), DIGEST);
});

test("U4: without the on-top mask, shafts land on a house and the gate fails", () => {
  const want = png(`${REF}b-r6b/b-r6b-48px-1x.png`), { out } = gateView(true);
  let off = 0;
  for (let i = 0; i < want.data.length; i += 1) off += i % 4 !== 3 && Math.abs((out[i] ?? 0) - (want.data[i] ?? 0)) > 2 ? 1 : 0;
  assert.ok(off > 1000, `${off} channel values off`);
});
