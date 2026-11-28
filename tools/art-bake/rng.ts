import { at } from "./blocks.ts";
export type Rng = { readonly random: () => number; readonly integers: (n: number) => number };
const M32 = 4294967295;
const MASK64 = 0xffffffffffffffffn;
const MASK128 = (1n << 128n) - 1n;
const MULT = 0x2360ed051fc65da44385df649fccf645n;
const u32 = (v: number): number => v >>> 0;
function hashmix(value: number, out: { v: number }, mult: number): number {
  let mixed = u32(value ^ out.v);
  out.v = u32(Math.imul(out.v, mult));
  mixed = u32(Math.imul(mixed, out.v));
  return u32(mixed ^ (mixed >>> 16));
}
function mix(x: number, y: number): number {
  return u32(u32(Math.imul(0xca01f9dd, x) - Math.imul(0x4973f715, y)) ^ (u32(Math.imul(0xca01f9dd, x) - Math.imul(0x4973f715, y)) >>> 16));
}
function poolOf(seed: number): number[] {
  const pool = [0, 0, 0, 0];
  const konst = { v: 0x43b0d7e5 };
  pool[0] = hashmix(seed, konst, 0x931e8875);
  for (let i = 1; i < pool.length; i++) pool[i] = hashmix(0, konst, 0x931e8875);
  for (let src = 0; src < pool.length; src++) {
    for (let dst = 0; dst < pool.length; dst++) {
      if (src !== dst) {
        pool[dst] = mix(at(pool, dst), hashmix(at(pool, src), konst, 0x931e8875));
      }
    }
  }
  return pool;
}
function words(pool: readonly number[]): bigint[] {
  const out = { v: 0x8b51f9dd };
  return Array.from({ length: 8 }, (_, i) => BigInt(hashmix(at(pool, i % 4), out, 0x58f38ded)));
}
function u128(w: readonly bigint[], i: number): bigint {
  return ((at(w, i) | (at(w, i + 1) << 32n)) << 64n) | at(w, i + 2) | (at(w, i + 3) << 32n);
}
function rot(state: bigint): bigint {
  const high = state >> 64n;
  const low = state & MASK64;
  return (((high ^ low) >> (high >> 58n)) | ((high ^ low) << (64n - (high >> 58n)))) & MASK64;
}
export function defaultRng(seed: number): Rng {
  if (!Number.isInteger(seed) || seed < 0 || seed > M32) {
    throw new Error("rng seed must be a whole number from 0 to 4294967295");
  }
  const w = words(poolOf(seed));
  const inc = ((u128(w, 4) << 1n) | 1n) & MASK128;
  let state = (((inc + u128(w, 0)) & MASK128) * MULT + inc) & MASK128;
  let spare: number | null = null;
  function next64(): bigint {
    state = (state * MULT + inc) & MASK128;
    return rot(state);
  }
  function draw32(): number {
    if (spare !== null) {
      const got = spare;
      spare = null;
      return got;
    }
    const v = next64();
    spare = Number(v >> 32n);
    return Number(v & 0xffffffffn);
  }
  function integers(n: number): number {
    if (!Number.isInteger(n) || n < 1 || n > M32) {
      throw new Error(`integers(${n}) needs a whole number from 1 to 4294967295`);
    }
    if (n === 1) return 0;
    let x = draw32();
    let m = BigInt(x) * BigInt(n);
    let left = Number(m & 0xffffffffn);
    if (left < n) {
      const threshold = Number((1n << 32n) % BigInt(n));
      while (left < threshold) {
        x = draw32();
        m = BigInt(x) * BigInt(n);
        left = Number(m & 0xffffffffn);
      }
    }
    return Number(m >> 32n);
  }
  const random = (): number => Number(next64() >> 11n) / 9007199254740992;
  return { random, integers };
}
