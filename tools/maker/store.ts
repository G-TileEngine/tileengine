import { checkRecipeReadSize, parseRecipeFile, RECIPE_MAX_CLIP_BYTES, RECIPE_OVER_BUDGET_FAIL, RECIPE_OVER_BUDGET_SENTINEL, type RecipeDocResult } from "../../src/project/read/recipe.ts";
import { opfsStore, type Dir } from "../effect-designer/store.ts";
export type MakerStore = { read(path: string): Promise<string | null>; readBlob(path: string): Promise<Blob | null>; write(path: string, text: string): Promise<void>; writeBytes(path: string, bytes: Uint8Array): Promise<void>; remove(path: string): Promise<void>; list(dir: string): Promise<string[]>; rename(from: string, to: string): Promise<void> };
export type WriteResult = { readonly ok: true } | { readonly ok: false; readonly error: "writeFailed"; readonly path: string; readonly message: string; readonly rows: readonly { readonly code: "writeFailed"; readonly severity: "hard"; readonly path: string; readonly detail: string }[] };
export type Write = { readonly path: string; readonly text: string } | { readonly path: string; readonly bytes: Uint8Array };
/** A template file under `<name>.tileproj/assets/` is a picture: fetched and written as bytes, never as text. */
export const templatePicture = (path: string): boolean => /\.tileproj\/assets\/[^/]+$/.test(path);
/** Template pictures first (sorted), so project.json stays the last write. */
export const withPictures = (pics: Readonly<Record<string, Uint8Array>>, writes: readonly Write[]): Write[] => [...Object.entries(pics).sort(([a], [b]) => (a < b ? -1 : 1)).map(([path, bytes]) => ({ path, bytes })), ...writes];
type Handle = { move?: (dir: Dir, name: string) => Promise<void> };
const failed = (path: string): WriteResult => { const message = `Couldn't save ${path}. Your phone may be full. Your last save is safe.`; return { ok: false, error: "writeFailed", path, message, rows: [{ code: "writeFailed", severity: "hard", path, detail: message }] }; };
export function memoryStore(): MakerStore & { readonly files: Map<string, string>; failOn(path: string): void } {
  const files = new Map<string, string>(), bins = new Map<string, Uint8Array>(); let fail = "";
  return { files, failOn(path) { fail = path; }, async read(path) { return files.has(path) ? files.get(path) ?? "" : null; }, async readBlob(path) { const bin = bins.get(path); if (bin !== undefined) return new Blob([new Uint8Array(bin)]); const text = files.get(path); return text === undefined ? null : new Blob([text]); }, async write(path, text) { if (fail !== "" && path === fail) throw new Error("full"); bins.delete(path); files.set(path, text); }, async writeBytes(path, bytes) { if (fail !== "" && path === fail) throw new Error("full"); files.delete(path); bins.set(path, bytes); }, async remove(path) { files.delete(path); bins.delete(path); }, async rename(from, to) { if (fail !== "" && to === fail) throw new Error("full"); if (bins.has(from)) { const bin = bins.get(from); if (bin === undefined) throw new Error(`missing ${from}`); files.delete(to); bins.set(to, bin); bins.delete(from); return; } const text = files.get(from); if (text === undefined) throw new Error(`missing ${from}`); bins.delete(to); files.set(to, text); files.delete(from); }, async list(dir) { const pre = dir.endsWith("/") ? dir : `${dir}/`, names = new Set<string>(); for (const key of [...files.keys(), ...bins.keys()]) if (key.startsWith(pre)) { const rest = key.slice(pre.length), cut = rest.indexOf("/"); if (rest !== "") names.add(cut === -1 ? rest : rest.slice(0, cut)); } return [...names].sort(); } };
}
export function makerStore(root: Dir): MakerStore {
  const base = opfsStore(root);
  return { read: (path) => base.read(path), async readBlob(path) { try { const parts = path.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, {}); const got = await (await dir.getFileHandle(leaf)).getFile(); return got instanceof Blob ? got : null; } catch (e) { if (e instanceof Error && (e.name === "NotFoundError" || e.name === "TypeMismatchError")) return null; throw e; } }, write: (path, text) => base.write(path, text), async writeBytes(path, bytes) { const parts = path.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, { create: true }); const w = await (await dir.getFileHandle(leaf, { create: true })).createWritable(); try { await (w.write as unknown as (data: Uint8Array) => Promise<void>)(bytes); await w.close(); } catch (e) { await w.abort?.(); throw e; } }, remove: (path) => base.remove(path), list: (dir) => base.list(dir), async rename(from, to) { const parts = from.split("/"), leaf = parts.pop() ?? ""; let dir = root; for (const part of parts) dir = await dir.getDirectoryHandle(part, {}); const handle = await dir.getFileHandle(leaf) as Handle, destParts = to.split("/"), destLeaf = destParts.pop() ?? ""; let dest = root; for (const part of destParts) dest = await dest.getDirectoryHandle(part, { create: true }); if (handle.move !== undefined) { await handle.move(dest, destLeaf); return; } const file = await (await dir.getFileHandle(leaf)).getFile() as unknown as Blob; if (!(file instanceof Blob)) throw new Error(`missing ${from}`); const w = await (await dest.getFileHandle(destLeaf, { create: true })).createWritable(); await (w.write as unknown as (data: Uint8Array) => Promise<void>)(new Uint8Array(await file.arrayBuffer())); await w.close(); await base.remove(from); } };
}
export type RecipeStreamReader = { read(): Promise<{ readonly done: boolean; readonly value?: Uint8Array }>; cancel?(): Promise<unknown> };
export type RecipeBlobLike = { readonly size: number; arrayBuffer(): Promise<ArrayBuffer>; stream?(): { getReader(): RecipeStreamReader } };
const isRecipePath = (rel: string): boolean => rel.startsWith("recipes/") && rel.endsWith(".json");
export async function readRecipeStream(stream: { getReader(): RecipeStreamReader }, expectedId?: string, expectedVersion?: number): Promise<RecipeDocResult> {
  const reader = stream.getReader(), chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const step = await reader.read();
    if (step.done) {
      break;
    }
    const chunk = step.value;
    if (chunk === undefined || chunk.byteLength === 0) continue;
    total += chunk.byteLength;
    if (total > RECIPE_MAX_CLIP_BYTES) {
      await reader.cancel?.();
      return RECIPE_OVER_BUDGET_FAIL;
    }
    chunks.push(chunk);
  }
  const joined = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    joined.set(c, off);
    off += c.byteLength;
  }
  return parseRecipeFile(joined, expectedId, expectedVersion);
}
export async function readRecipeBlob(blob: RecipeBlobLike, expectedId?: string, expectedVersion?: number): Promise<RecipeDocResult> {
  const meta = checkRecipeReadSize(blob.size);
  if (meta !== null) return meta;
  if (typeof blob.stream === "function") return readRecipeStream(blob.stream(), expectedId, expectedVersion);
  const bytes = new Uint8Array(await blob.arrayBuffer()), actual = checkRecipeReadSize(bytes.byteLength);
  return actual !== null ? actual : parseRecipeFile(bytes, expectedId, expectedVersion);
}
export async function readTree(store: MakerStore, folder: string): Promise<Record<string, string>> {
  const out: Record<string, string> = {}, pre = folder.endsWith("/") ? folder : `${folder}/`;
  const walk = async (dir: string, rel: string): Promise<void> => {
    for (const name of await store.list(dir)) {
      if (rel === "" && name === "assets") continue;
      const child = `${dir}${name}`, next = rel === "" ? name : `${rel}/${name}`;
      if (isRecipePath(next)) {
        const blob = await store.readBlob(child);
        if (blob !== null) {
          if (checkRecipeReadSize(blob.size) !== null) {
            out[next] = RECIPE_OVER_BUDGET_SENTINEL;
            continue;
          }
          const bytes = new Uint8Array(await blob.arrayBuffer());
          out[next] = checkRecipeReadSize(bytes.byteLength) !== null ? RECIPE_OVER_BUDGET_SENTINEL : new TextDecoder("utf-8").decode(bytes);
          continue;
        }
      }
      let text: string | null = null, dirChild = false;
      try {
        text = await store.read(child);
      } catch (e) {
        if (e instanceof Error && e.name === "TypeMismatchError") {
          dirChild = true;
        } else {
          throw e;
        }
      }
      if (dirChild || (text === null && (await store.list(`${child}/`)).length > 0)) {
        await walk(`${child}/`, next);
      } else if (text !== null) {
        out[next] = text;
      } else {
        throw new Error(`missing ${child}`);
      }
    }
  };
  await walk(pre, "");
  return out;
}
export async function commitWrites(store: MakerStore, folder: string, writes: readonly Write[]): Promise<WriteResult> {
  if (writes.length === 0) return { ok: true };
  const pre = folder.endsWith("/") ? folder : `${folder}/`, tmps: string[] = [];
  for (const write of writes) { const tmp = `${pre}${write.path}.tmp`; try { if ("bytes" in write) await store.writeBytes(tmp, write.bytes); else await store.write(tmp, write.text); tmps.push(tmp); } catch (e) { const pending: string[] = []; for (const tmpPath of tmps) { try { await store.remove(tmpPath); } catch (c) { pending.push(`${tmpPath}: ${c instanceof Error ? c.message : "remove failed"}`); } } if (pending.length > 0) throw new Error(`${e instanceof Error ? e.message : "write failed"}; cleanup ${pending.join("; ")}`); return failed(write.path); } }
  for (const write of writes) { try { await store.rename(`${pre}${write.path}.tmp`, `${pre}${write.path}`); } catch { return failed(write.path); } }
  return { ok: true };
}
export async function movePrefix(store: MakerStore, from: string, to: string): Promise<void> {
  const src = from.endsWith("/") ? from : `${from}/`, dest = to.endsWith("/") ? to : `${to}/`;
  for (const name of await store.list(`${src}assets/`)) await store.rename(`${src}assets/${name}`, `${dest}assets/${name}`);
  for (const name of await store.list(`${src}recipes/`)) await store.rename(`${src}recipes/${name}`, `${dest}recipes/${name}`);
  const files = await readTree(store, from), wrote: string[] = [];
  for (const [rel, text] of Object.entries(files)) { try { await store.write(`${dest}${rel}`, text); wrote.push(rel); } catch (e) { for (const relDone of wrote) await store.remove(`${dest}${relDone}`); throw e; } }
  for (const rel of Object.keys(files)) await store.remove(`${src}${rel}`);
  const drop = async (dir: string): Promise<void> => { const pre = dir.endsWith("/") ? dir : `${dir}/`; for (const name of await store.list(pre)) await drop(`${pre}${name}`); await store.remove(pre.slice(0, -1)); };
  await drop(src);
}
