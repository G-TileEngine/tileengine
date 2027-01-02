const ZERO = 0, DEFAULT_OP = "normal"         ;
import { toDevice } from "./camera.js";
import { clipOffsetAt, footAt, frameAt, frameStepAt, hash32, instanceOffset } from "./frames.js";
import { FX_BUDGET } from "./fx-particles.js";
import { lookBox, lookId, rgbOf } from "./fx-look.js";
import { motionAt } from "./motion.js";
import { BANDS,                                                                                                                                                        } from "./types.js";

const KIND = { object: 0, fxBehind: 1, unit: 2, fxFront: 3 }         ;
const rank = (st          )         => (st.faceSwap === true && st.kind === "fxFront" ? KIND.fxBehind : KIND[st.kind]);

export const anchorPx = (sheet       )                           => {
  const a = sheet.anchor;
  if (a === undefined || a === "auto") return { x: sheet.fw / 2, y: sheet.fh };
  return a.units === "norm" ? { x: a.x * sheet.fw, y: a.y * sheet.fh } : { x: a.x, y: a.y };
};

export function buildDrawList(scene             , fit     , cam     , tMs        , stepMs        )           {
  const cmds            = [];
  let dueMs = scene.dueMs !== undefined && Number.isFinite(scene.dueMs) ? scene.dueMs : Infinity;
  const viewX0 = Math.floor(cam.devX / fit.s), viewY0 = Math.floor(cam.devY / fit.s), viewX1 = viewX0 + fit.artW + 1, viewY1 = viewY0 + fit.artH + 1;
  const hit = (x        , y        , w        , h        )          => x + w > viewX0 && x < viewX1 && y + h > viewY0 && y < viewY1;
  const push = (band                 , sheet       , frameOf                                         , x        , y        , op        , flipX         , pass = false, look         , scale         )       => {
    const k = scale !== undefined && scale > 1 ? scale : 1, ax = anchorPx(sheet);
    if (sheet.frames !== undefined && look === undefined) {
      const fr = frameOf(), pf = sheet.frames[fr.frame];
      if (pf === undefined) return;
      const x0 = x + ax.x - (flipX ? pf.w - ax.x : ax.x) * k, y0 = y + ax.y - ax.y * k, dw = pf.w * k, dh = pf.h * k;
      if (!hit(x0, y0, dw, dh)) return;
      if (fr.nextMs < dueMs) {
        dueMs = fr.nextMs;
      }
      const at = toDevice(x0, y0, cam, fit);
      cmds.push({ band, sheet: sheet.id, op, flipX, sx: pf.x, sy: pf.y, sw: pf.w, sh: pf.h, dx: at.x, dy: at.y, dw: dw * fit.s, dh: dh * fit.s, ...(pass ? { selfLit: true } : {}) });
      return;
    }
    let w = sheet.fw, h = sheet.fh, ox = 0, oy = 0;
    if (look !== undefined) { const box = lookBox(sheet.fw, sheet.fh, look); w = box.w; h = box.h; ox = box.ox; oy = box.oy; }
    const x0 = x + ax.x - (ax.x + ox) * k, y0 = y + ax.y - (ax.y + oy) * k, dw = w * k, dh = h * k; if (!hit(x0, y0, dw, dh)) return;
    const fr = frameOf(); if (fr.nextMs < dueMs) dueMs = fr.nextMs;
    const cols = Math.max(1, sheet.columns), at = toDevice(x0, y0, cam, fit);
    cmds.push({ band, sheet: look === undefined ? sheet.id : lookId(sheet.id, fr.frame, sheet.fw, sheet.fh, look), op, flipX, sx: look === undefined ? (fr.frame % cols) * sheet.fw : 0, sy: look === undefined ? Math.floor(fr.frame / cols) * sheet.fh : 0, sw: look === undefined ? sheet.fw : w, sh: look === undefined ? sheet.fh : h, dx: at.x, dy: at.y, dw: dw * fit.s, dh: dh * fit.s, ...(pass ? { selfLit: true } : {}) });
  };
  const rgba = (hex        , a        )         => { const c = rgbOf(hex); return c === null ? hex : `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
  const specks = (band                  , lit         )       => {
    const grp = new Map                  ();
    for (const d of scene.dots ?? []) if (d.band === band && hit(d.x, d.y, d.size, d.size)) { const key = d.alpha >= 1 ? d.colour : rgba(d.colour, d.alpha), at = toDevice(d.x, d.y, cam, fit), row = grp.get(key); if (row === undefined) grp.set(key, [at.x, at.y, d.size * fit.s, d.size * fit.s]); else row.push(at.x, at.y, d.size * fit.s, d.size * fit.s); }
    for (const [colour, rects] of grp) cmds.push({ band, sheet: "", op: "normal", flipX: false, sx: 0, sy: 0, sw: 0, sh: 0, dx: 0, dy: 0, dw: 0, dh: 0, colour, rects, ...(lit ? { selfLit: true } : {}) });
  };
  const cells = (layers                      )       => {
    for (const layer of layers) {
      const c0 = Math.max(0, Math.floor((viewX0 - layer.sheet.fw) / scene.tileW)), r0 = Math.max(0, Math.floor(viewY0 / scene.tileH));
      const c1 = Math.min(scene.cols, Math.ceil(viewX1 / scene.tileW)), r1 = Math.min(scene.rows, Math.ceil((viewY1 + layer.sheet.fh) / scene.tileH));
      for (let r = r0; r < r1; r += 1) for (let c = c0; c < c1; c += 1) {
        const tile = layer.tiles[r * scene.cols + c];
        if (tile === undefined || tile === null) continue;
        const clip = layer.anims?.[tile], mot = layer.motion?.[tile], sheet = mot === undefined ? layer.sheet : { ...layer.sheet, id: `${layer.sheet.id}~m${tile}~${mot.key}`, columns: mot.n };
        push("base", sheet, () => (mot !== undefined ? motionAt(mot.parts, tMs, 0, 0) : clip !== undefined ? frameAt(clip, tMs, stepMs) : { frame: tile, nextMs: Infinity }), c * scene.tileW, footAt(c, r, scene.tileW, scene.tileH).y - layer.sheet.fh, "normal", false);
      }
    }
  };
  for (const layer of scene.backdrop ?? []) {
    const sh = layer.sheet; if (!(sh.fw > 0) || !(sh.fh > 0)) continue;
    const ox = Math.floor(viewX0 * (1 - layer.depth)), oy = Math.floor(viewY0 * (1 - layer.depth)), rx = layer.repeat === "x" || layer.repeat === "both", ry = layer.repeat === "y" || layer.repeat === "both";
    const xStart = rx ? ox + Math.floor((viewX0 - ox) / sh.fw) * sh.fw - sh.fw : ox, yStart = ry ? oy + Math.floor((viewY0 - oy) / sh.fh) * sh.fh - sh.fh : oy, xEnd = rx ? viewX1 + sh.fw : ox + 1, yEnd = ry ? viewY1 + sh.fh : oy + 1;
    for (let y = yStart; y < yEnd; y += sh.fh) for (let x = xStart; x < xEnd; x += sh.fw) push("base", sh, () => ({ frame: 0, nextMs: Infinity }), x, y, "normal", false);
  }
  cells(scene.ground);
  const paint = (list                    )       => {
    for (const { o } of list.map((o, i) => ({ o, i })).sort((a, b) => BANDS.indexOf(a.o.band) - BANDS.indexOf(b.o.band) || a.i - b.i)) {
      const start = o.startMs ?? ZERO;
      if (tMs < start) { if (hit(o.x, o.y, o.sheet.fw, o.sheet.fh) && start < dueMs) dueMs = start; continue; }
      push(o.band, o.sheet, () => {
        const fr = o.clip ? frameAt(o.clip, tMs - start, stepMs) : { frame: o.frame ?? ZERO, nextMs: Infinity };
        return { frame: fr.frame, nextMs: o.clip !== undefined && fr.nextMs !== Infinity ? start + fr.nextMs : fr.nextMs };
      }, o.x, o.y, o.band === "glow" ? "add" : o.op ?? "normal", false, o.selfLit === true && (o.band === "fxAir" || o.band === "glow" || o.band === "flash"), o.look, o.scale);
    }
  };
  paint(scene.overlays.filter((o) => o.band === "fxGround"));
  specks("fxGround", false);
  const order = scene.standing.map((st, i) => ({ st, i, foot: footAt(st.c, st.r, scene.tileW, scene.tileH, st.dx ?? ZERO, st.dy ?? ZERO) })).sort((a, b) => a.foot.y - b.foot.y || a.st.c - b.st.c || rank(a.st) - rank(b.st) || (a.st.z ?? ZERO) - (b.st.z ?? ZERO) || a.i - b.i);
  const from = cmds.length;
  const stand           = [];
  for (const { st, foot } of order) {
    const mot = st.motion, sq = st.squash === true && st.sheet.fh > 2, sheet = sq ? { ...st.sheet, id: `${st.sheet.id}~sq${st.frame ?? ZERO}~${st.sheet.fw}x${st.sheet.fh}`, fw: st.sheet.fw + 2, fh: st.sheet.fh - 2, columns: 1 } : mot === undefined ? st.sheet : { ...st.sheet, id: `${st.sheet.id}~m0~${mot.key}`, columns: mot.n };
    const mark = anchorPx(sheet);
    const off = st.clipStartMs !== undefined ? ZERO : instanceOffset(st.clip, stepMs, scene.mapSeed, st.key === undefined ? st.sheet.id : `${st.sheet.id}#${st.key}`, st.key === undefined ? st.c : 0, st.key === undefined ? st.r : 0) - (st.lagMs ?? ZERO);
    const at = cmds.length;
    const stepRes = mot === undefined && st.clip !== undefined ? frameStepAt(st.clip, st.clipStartMs !== undefined ? Math.max(0, tMs - st.clipStartMs) : tMs, stepMs, st.clipStartMs !== undefined ? 0 : off) : undefined;
    const clipOff = stepRes !== undefined ? clipOffsetAt(st.clip, stepRes.step, st.flipX === true) : undefined;
    const start = st.clipStartMs, stepDue = stepRes === undefined || start === undefined ? stepRes : { frame: stepRes.frame, nextMs: tMs < start ? start : Number.isFinite(stepRes.nextMs) ? start + stepRes.nextMs : Infinity };
    push("base", sheet, () => (mot !== undefined ? motionAt(mot.parts, tMs, st.c * scene.tileW + (st.dx ?? ZERO), hash32(scene.mapSeed, st.sheet.id, st.c, st.r)) : stepDue !== undefined ? stepDue : { frame: st.frame ?? ZERO, nextMs: Infinity }), foot.x - mark.x + (st.ox ?? ZERO) + (clipOff?.[0] ?? ZERO), foot.y - mark.y + (st.oy ?? ZERO) + (clipOff?.[1] ?? ZERO), st.op ?? DEFAULT_OP, st.flipX === true, st.kind === "fxFront" && st.faceSwap !== true && st.sceneLit !== true, mot !== undefined ? undefined : st.look, st.scale);
    if (cmds.length > at && (st.kind === "object" || st.kind === "unit")) {
      stand.push(at);
    }
  }
  for (let i = from; i < cmds.length; i += 1) {
    const a = cmds[i]; if (a?.selfLit !== true) continue;
    for (let j = i + 1; j < cmds.length; j += 1) {
      const b = cmds[j]; if (b === undefined || b.selfLit === true || a.dx >= b.dx + b.dw || b.dx >= a.dx + a.dw || a.dy >= b.dy + b.dh || b.dy >= a.dy + a.dh) continue;
      const { selfLit, ...rest } = a; cmds[i] = selfLit === true ? rest : a; break;
    }
  }
  cells(scene.above);
  for (const band of ["wash", "fxAir", "glow", "flash", "ui"]         ) { paint(scene.overlays.filter((o) => o.band === band)); if (band !== "ui") specks(band, true); }
  let draws = 0; for (const c of cmds) draws += c.rects === undefined ? 1 : c.rects.length / 4;
  for (let i = cmds.length - 1; i >= 0 && draws > FX_BUDGET.frame; i -= 1) { const c = cmds[i]; if (c?.rects === undefined) continue; const n = c.rects.length / 4, drop = Math.min(n, draws - FX_BUDGET.frame); draws -= drop; if (drop === n) cmds.splice(i, 1); else cmds[i] = { ...c, rects: c.rects.slice(0, (n - drop) * 4) }; }
  return stand.length > 0 ? { cmds, dueMs, stand } : { cmds, dueMs };
}
