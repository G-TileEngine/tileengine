import { RECIPE_V2_BODY_BASES } from "../types/art-recipe-v2-grammar.ts";
import type { RecipeFail } from "./recipe-validate.ts";
/** Inclusive pixel box [x0, y0, x1, y1]. null means the named op registered an empty entry. */
export type AnchorBox = readonly [number, number, number, number];
export type AnchorPoint = readonly [number, number];
type Obj = Record<string, unknown>;
type Rig = { readonly sockets: Readonly<Record<string, AnchorPoint>>; readonly regions: Readonly<Record<string, AnchorBox>> };
export type AnchorBook = { readonly w: number; readonly h: number; readonly foot: readonly [number, number]; readonly sockets: Readonly<Record<string, AnchorPoint>>; readonly regions: Readonly<Record<string, AnchorBox>>; readonly boxes: Map<string, AnchorBox | null>; readonly ids: ReadonlyMap<string, number> };
export const ANCHOR_DEFAULT = "center";
export const AT_OFFSET_DEFAULT = 0;
export const AT_POS_DEFAULT = 0;
const ZERO = 0, ONE = 1, TWO = 2;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const boxOf = (x: number, y: number, w: number, h: number): AnchorBox => [x, y, x + w - ONE, y + h - ONE];
/** CN-038 arbiter-v2b@1, plus B2/B3/B4 derived from the same V2-B guide rows (headBox, beltBox, zone boxes). */
const RIGS: Readonly<Record<string, Rig>> = {
  "arbiter-v2b@1": {
    regions: { head: boxOf(3, 1, 18, 8), hair: boxOf(4, 2, 16, 3), face: boxOf(9, 6, 6, 3), torso: boxOf(8, 9, 8, 6), belt: boxOf(9, 15, 6, 4), arm_L: boxOf(5, 10, 4, 6), arm_R: boxOf(15, 10, 4, 6), legs: boxOf(7, 17, 10, 9) },
    sockets: { ground_pivot: [12, 26], headTop: [12, 1], head: [12, 4], eyes: [12, 7], chest: [12, 12], torso: [12, 12], hand_L: [6, 12], hand_R: [17, 12], shoulder_L: [6, 9], shoulder_R: [17, 9], back: [12, 11], belt: [12, 16], pelvis: [12, 17], feet: [12, 26] },
  },
  "v2b-broad@1": {
    regions: { head: boxOf(3, 1, 18, 8), hair: boxOf(4, 2, 16, 3), face: boxOf(9, 6, 6, 3), torso: boxOf(8, 9, 8, 5), belt: boxOf(7, 13, 10, 6), arm_L: boxOf(2, 9, 5, 7), arm_R: boxOf(17, 9, 6, 7), legs: boxOf(5, 17, 14, 9) },
    sockets: { ground_pivot: [12, 26], headTop: [12, 1], head: [12, 4], eyes: [12, 7], chest: [12, 12], torso: [12, 12], hand_L: [4, 12], hand_R: [19, 12], shoulder_L: [4, 9], shoulder_R: [19, 9], back: [12, 11], belt: [12, 15], pelvis: [12, 17], feet: [12, 26] },
  },
  "v2b-agile@1": {
    regions: { head: boxOf(3, 1, 18, 8), hair: boxOf(4, 2, 16, 3), face: boxOf(9, 6, 6, 3), torso: boxOf(8, 9, 8, 6), belt: boxOf(10, 15, 5, 3), arm_L: boxOf(4, 10, 5, 6), arm_R: boxOf(15, 10, 5, 6), legs: boxOf(2, 17, 20, 9) },
    sockets: { ground_pivot: [12, 26], headTop: [12, 1], head: [12, 4], eyes: [12, 7], chest: [12, 12], torso: [12, 12], hand_L: [6, 12], hand_R: [17, 12], shoulder_L: [6, 9], shoulder_R: [17, 9], back: [12, 11], belt: [12, 16], pelvis: [12, 17], feet: [12, 26] },
  },
  "v2b-sidewalk@1": {
    regions: { head: boxOf(2, 1, 20, 8), hair: boxOf(3, 2, 18, 13), face: boxOf(11, 7, 5, 2), torso: boxOf(10, 9, 6, 6), belt: boxOf(10, 15, 6, 4), arm_L: boxOf(9, 10, 3, 6), arm_R: boxOf(13, 12, 3, 3), legs: boxOf(6, 17, 13, 9) },
    sockets: { ground_pivot: [12, 26], headTop: [12, 1], head: [12, 4], eyes: [13, 7], chest: [12, 12], torso: [12, 12], hand_L: [10, 12], hand_R: [14, 13], shoulder_L: [10, 9], shoulder_R: [14, 9], back: [12, 11], belt: [12, 16], pelvis: [12, 17], feet: [12, 26] },
  },
};
const own = <T>(rec: Readonly<Record<string, T>>, k: string): T | undefined => (Object.hasOwn(rec, k) ? rec[k] : undefined);
/** Registers bodyBase sockets/regions and recipe sockets. Paints nothing. Recipe sockets override body-base sockets of the same name. */
export function registerAnchors(doc: Obj, w: number, h: number, foot: readonly [number, number]): AnchorBook {
  const baseName = typeof doc["bodyBase"] === "string" ? doc["bodyBase"] : "";
  const rig = RECIPE_V2_BODY_BASES.includes(baseName) ? own(RIGS, baseName) : undefined;
  const sockets: Record<string, AnchorPoint> = {};
  if (rig !== undefined) {
    for (const [k, p] of Object.entries(rig.sockets)) sockets[k] = p;
  }
  if (isObj(doc["sockets"])) {
    for (const [k, p] of Object.entries(doc["sockets"])) {
      if (Array.isArray(p) && typeof p[ZERO] === "number" && typeof p[ONE] === "number") {
        sockets[k] = [p[ZERO], p[ONE]];
      }
    }
  }
  const ids = new Map<string, number>();
  const ops = Array.isArray(doc["ops"]) ? doc["ops"] : [];
  for (let i = 0; i < ops.length; i++) {
    const o = ops[i];
    if (isObj(o) && typeof o["id"] === "string" && o["op"] !== "base") {
        ids.set(o["id"], i);
      }
  }
  return { w, h, foot, sockets, regions: rig === undefined ? {} : rig.regions, boxes: new Map(), ids };
}
function anchorOnBox(box: AnchorBox, anchor: string, canvas: boolean, foot: readonly [number, number]): AnchorPoint {
  const [x0, y0, x1, y1] = box, mx = Math.floor((x0 + x1) / TWO), my = Math.floor((y0 + y1) / TWO);
  if (anchor === "topLeft") return [x0, y0];
  if (anchor === "topCenter") return [mx, y0];
  if (anchor === "topRight") return [x1, y0];
  if (anchor === "centerLeft") return [x0, my];
  if (anchor === "centerRight") return [x1, my];
  if (anchor === "bottomLeft") return [x0, y1];
  if (anchor === "bottomCenter") return [mx, y1];
  if (anchor === "bottomRight") return [x1, y1];
  if (anchor === "foot") return canvas ? [foot[ZERO], foot[ONE]] : [mx, y1];
  return [mx, my];
}
const fail = (reason: string): RecipeFail => ({ ok: false, code: "recipeInvalid", reason });
/** Resolves one op's at to an absolute point. Unknown targets are already refused by validation; bake repeats the same reasons. */
export function resolveAt(op: Obj, index: number, book: AnchorBook): { readonly ok: true; readonly p: AnchorPoint } | RecipeFail {
  const raw = op["at"];
  const name = typeof raw === "string" ? raw : isObj(raw) && typeof raw["of"] === "string" ? raw["of"] : "";
  const anchor = isObj(raw) && typeof raw["anchor"] === "string" ? raw["anchor"] : ANCHOR_DEFAULT;
  const dx = typeof raw === "string" ? (typeof op["dx"] === "number" ? op["dx"] : AT_OFFSET_DEFAULT) : isObj(raw) && typeof raw["dx"] === "number" ? raw["dx"] : AT_OFFSET_DEFAULT;
  const dy = typeof raw === "string" ? (typeof op["dy"] === "number" ? op["dy"] : AT_OFFSET_DEFAULT) : isObj(raw) && typeof raw["dy"] === "number" ? raw["dy"] : AT_OFFSET_DEFAULT;
  const idAt = book.ids.get(name);
  if (idAt !== undefined && idAt >= index) return fail("anchorForwardRef");
  let point: AnchorPoint | undefined;
  if (name === "canvas") {
    point = anchorOnBox([ZERO, ZERO, book.w - ONE, book.h - ONE], anchor, true, book.foot);
  }
  else if (idAt !== undefined && idAt < index) {
    const box = book.boxes.get(name);
    if (box === undefined || box === null) return fail(`anchorEmpty "${name}"`);
    point = anchorOnBox(box, anchor, false, book.foot);
  } else {
    const sock = own(book.sockets, name);
    if (sock !== undefined) {
      point = sock;
    }
    else {
      const reg = own(book.regions, name);
      if (reg !== undefined) {
        point = anchorOnBox(reg, anchor, false, book.foot);
      }
    }
  }
  if (point === undefined) return fail(`unknown anchor target "${name}"`);
  return { ok: true, p: [point[ZERO] + dx, point[ONE] + dy] };
}
const shiftPair = (v: unknown, dx: number, dy: number): unknown => (Array.isArray(v) && typeof v[ZERO] === "number" && typeof v[ONE] === "number" ? [v[ZERO] + dx, v[ONE] + dy] : v);
function shiftTree(tree: unknown, dx: number, dy: number): unknown {
  if (!isObj(tree)) return tree;
  const t: Obj = { ...tree }, k = t["kind"];
  if (k === "circle" || k === "box" || k === "roundBox" || k === "arc") {
    t["c"] = shiftPair(t["c"], dx, dy);
  }
  if (k === "capsule") {
    t["a"] = shiftPair(t["a"], dx, dy);
    t["b"] = shiftPair(t["b"], dx, dy);
  }
  if (k === "triangle") {
    t["a"] = shiftPair(t["a"], dx, dy);
    t["b"] = shiftPair(t["b"], dx, dy);
    t["c"] = shiftPair(t["c"], dx, dy);
  }
  if (k === "poly" && Array.isArray(t["points"])) {
    t["points"] = t["points"].map((p) => shiftPair(p, dx, dy));
  }
  if (k === "roofGable") {
    if (typeof t["x"] === "number") {
      t["x"] = t["x"] + dx;
    }
    if (typeof t["y"] === "number") {
      t["y"] = t["y"] + dy;
    }
  }
  if (k === "subtract") {
    t["a"] = shiftTree(t["a"], dx, dy);
    t["b"] = shiftTree(t["b"], dx, dy);
  }
  if ((k === "union" || k === "intersect" || k === "smin") && Array.isArray(t["items"])) {
    t["items"] = t["items"].map((c) => shiftTree(c, dx, dy));
  }
  return t;
}
const numOr = (v: unknown, d: number): number => (typeof v === "number" ? v : d);
/** Copy of an op with at applied: position fields become absolute. The input op is never changed. */
export function placeAt(op: Obj, p: AnchorPoint): Obj {
  const out: Obj = { ...op }, dx = p[ZERO], dy = p[ONE], kind = out["op"];
  if (kind === "rect" || kind === "stamp" || kind === "place") {
    out["x"] = numOr(out["x"], AT_POS_DEFAULT) + dx;
    out["y"] = numOr(out["y"], AT_POS_DEFAULT) + dy;
  } else if (kind === "ellipse") {
    out["cx"] = numOr(out["cx"], AT_POS_DEFAULT) + dx;
    out["cy"] = numOr(out["cy"], AT_POS_DEFAULT) + dy;
  } else if (kind === "put" && Array.isArray(out["points"])) {
    out["points"] = out["points"].map((q) => shiftPair(q, dx, dy));
  } else if (kind === "shape") {
    out["tree"] = shiftTree(out["tree"], dx, dy);
    if (Array.isArray(out["bounds"]) && typeof out["bounds"][ZERO] === "number" && typeof out["bounds"][ONE] === "number") {
      out["bounds"] = [out["bounds"][ZERO] + dx, out["bounds"][ONE] + dy, out["bounds"][TWO], out["bounds"][3]];
    }
  } else if (kind === "carve" && isObj(out["mask"])) {
    const m: Obj = { ...out["mask"] };
    if (m["kind"] === "rect") {
      m["x"] = numOr(m["x"], AT_POS_DEFAULT) + dx;
      m["y"] = numOr(m["y"], AT_POS_DEFAULT) + dy;
    } else if (m["kind"] === "ellipse") {
      m["cx"] = numOr(m["cx"], AT_POS_DEFAULT) + dx;
      m["cy"] = numOr(m["cy"], AT_POS_DEFAULT) + dy;
    } else if (m["kind"] === "shape") m["tree"] = shiftTree(m["tree"], dx, dy);
    out["mask"] = m;
  }
  if (isObj(out["shade"]) && out["shade"]["kind"] === "sphere") {
    const s: Obj = { ...out["shade"] };
    if (typeof s["cx"] === "number") {
      s["cx"] = s["cx"] + dx;
    }
    if (typeof s["cy"] === "number") {
      s["cy"] = s["cy"] + dy;
    }
    out["shade"] = s;
  }
  return out;
}
/** Inclusive box of pixels this op itself wrote (owner === op) or, for carve, pixels whose owner changed to none. null if none. */
export function writtenBox(owner: Int16Array, before: Int16Array | null, op: number, w: number, carve: boolean): AnchorBox | null {
  let x0 = w, y0 = owner.length, x1 = -ONE, y1 = -ONE;
  for (let i = 0; i < owner.length; i++) {
    const hit = carve ? before !== null && before[i] !== -ONE && owner[i] === -ONE : owner[i] === op;
    if (!hit) continue;
    const x = i % w, y = Math.floor(i / w);
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  return x1 < ZERO ? null : [x0, y0, x1, y1];
}
