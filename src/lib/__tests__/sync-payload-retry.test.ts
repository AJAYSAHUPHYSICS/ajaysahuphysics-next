import { describe, expect, it } from "vitest";
import { PUSH_CHUNK_BUDGET, PUSH_CHUNK_MAX_ROWS, SERVER_PAYLOAD_LIMIT, chunkRows, jsonbTextBytes } from "@/lib/sync/payload";
import { DEADLOCK_DETECTED, backoffMs, withDeadlockRetry } from "@/lib/sync/retry";
import { clearPendingSeed, newSeedId, readPendingSeed, writePendingSeed, type PendingSeed } from "@/lib/sync/pending-seed";
import { SYNC_PENDING_SEED_KEY } from "@/lib/sync/policy";

// Stage 4D (T-33) helpers: payload sizes as the database counts them (D5a), the 40P01 retry, and the pending
// seed record. The exact agreement with PostgreSQL's octet_length(jsonb::text) is proved against a real
// database engine in db-sync-engine-rpc.test.ts; here, against hand-computed jsonb text.

describe("jsonbTextBytes: PostgreSQL's jsonb text size", () => {
  it("adds the space jsonb text puts after every ':' and every ',' between elements", () => {
    // jsonb text of each value, written out by hand, and its byte length.
    const cases: [unknown, string][] = [
      [{ a: 1 }, '{"a": 1}'],
      [{ a: 1, b: [1, 2] }, '{"a": 1, "b": [1, 2]}'],
      [[], "[]"],
      [{}, "{}"],
      [[{ x: null, y: true }, { z: "s" }], '[{"x": null, "y": true}, {"z": "s"}]'],
    ];
    for (const [v, text] of cases) expect(jsonbTextBytes(v), text).toBe(Buffer.byteLength(text, "utf8"));
  });

  it("counts multi-byte text in UTF-8 bytes, not characters", () => {
    const note = "न्यूटन 🍎 é";
    expect(note.length).toBeLessThan(Buffer.byteLength(note, "utf8"));
    expect(jsonbTextBytes({ note })).toBe(Buffer.byteLength(`{"note": "${note}"}`, "utf8"));
  });

  it("counts escapes as sent, and ignores members JSON drops (undefined)", () => {
    expect(jsonbTextBytes({ s: 'a"b\\c\n' })).toBe(Buffer.byteLength('{"s": "a\\"b\\\\c\\n"}', "utf8"));
    expect(jsonbTextBytes({ a: 1, gone: undefined })).toBe(jsonbTextBytes({ a: 1 }));
  });

  it("the limits: the database's 1 MB, and a push budget below it", () => {
    expect(SERVER_PAYLOAD_LIMIT).toBe(1_048_576);
    expect(PUSH_CHUNK_BUDGET).toBeLessThan(SERVER_PAYLOAD_LIMIT);
  });
});

describe("chunkRows: byte- and row-bounded chunks", () => {
  const row = (i: number, note = "x".repeat(400)) => ({ id: `r${i}`, note });

  it("keeps every chunk within the byte budget and the row cap, in order, losing nothing", () => {
    const rows = Array.from({ length: 1500 }, (_, i) => row(i, "é".repeat(i % 700)));
    const out = chunkRows(rows, 50_000, 120);
    expect(out.tooLarge).toBe(false);
    for (const c of out.chunks) {
      expect(jsonbTextBytes(c)).toBeLessThanOrEqual(50_000);
      expect(c.length).toBeLessThanOrEqual(120);
      expect(c.length).toBeGreaterThan(0);
    }
    expect(out.chunks.flat()).toEqual(rows);
  });

  it("splits by bytes even below the row cap (multi-byte notes)", () => {
    const rows = Array.from({ length: 10 }, (_, i) => row(i, "🍎".repeat(1000))); // ~4 KB each in UTF-8
    const out = chunkRows(rows, 10_000, 200);
    expect(out.chunks.length).toBeGreaterThan(1);
    for (const c of out.chunks) expect(jsonbTextBytes(c)).toBeLessThanOrEqual(10_000);
  });

  it("uses the default budget and row cap", () => {
    const out = chunkRows(Array.from({ length: 450 }, (_, i) => ({ i })));
    expect(out.chunks.map((c) => c.length)).toEqual([PUSH_CHUNK_MAX_ROWS, PUSH_CHUNK_MAX_ROWS, 50]);
  });

  it("a row that can't fit on its own: the whole set is refused, nothing to send", () => {
    expect(chunkRows([row(1), row(2, "x".repeat(20_000)), row(3)], 10_000)).toEqual({ chunks: [], tooLarge: true });
  });

  it("no rows: no chunks", () => {
    expect(chunkRows([])).toEqual({ chunks: [], tooLarge: false });
  });
});

describe("withDeadlockRetry: SQLSTATE 40P01 only, bounded", () => {
  const answers = (...codes: (string | null)[]) => {
    let n = 0;
    const calls = () => n;
    const call = async () => {
      const code = codes[Math.min(n, codes.length - 1)];
      n++;
      return { data: code ? null : { status: "pushed" }, error: code ? { code, message: "x" } : null };
    };
    return { call, calls };
  };
  const waits: number[] = [];
  const sleep = async (ms: number) => { waits.push(ms); };

  it("repeats a deadlocked call until it succeeds", async () => {
    const a = answers(DEADLOCK_DETECTED, DEADLOCK_DETECTED, null);
    const r = await withDeadlockRetry(a.call, { sleep, random: () => 0.5 });
    expect(r.error).toBeNull();
    expect(a.calls()).toBe(3);
  });

  it("stops after the attempt limit and returns the deadlock error", async () => {
    const a = answers(DEADLOCK_DETECTED);
    const r = await withDeadlockRetry(a.call, { attempts: 4, sleep });
    expect(r.error?.code).toBe(DEADLOCK_DETECTED);
    expect(a.calls()).toBe(4);
  });

  it("never repeats any other error, a success, or a status answer", async () => {
    for (const code of ["40001", "57014", "23505", "42501", "PGRST202", null]) {
      const a = answers(code, null);
      await withDeadlockRetry(a.call, { sleep });
      expect(a.calls(), String(code)).toBe(1);
    }
  });

  it("never repeats a thrown (network) error", async () => {
    let n = 0;
    await expect(withDeadlockRetry(async () => { n++; throw new Error("offline"); }, { sleep })).rejects.toThrow("offline");
    expect(n).toBe(1);
  });

  it("waits grow, are capped and jittered within [50%, 100%)", () => {
    expect(backoffMs(1, { baseMs: 100, random: () => 0 })).toBe(50);
    expect(backoffMs(1, { baseMs: 100, random: () => 0.999 })).toBe(100);
    expect(backoffMs(3, { baseMs: 100, random: () => 0.999 })).toBe(400);
    // Capped: 2^19 × 100 ms would be ~52 s; the wait never exceeds maxMs.
    expect(backoffMs(20, { baseMs: 100, maxMs: 2000, random: () => 0.999 })).toBe(1999);
    expect(backoffMs(20, { baseMs: 100, maxMs: 2000, random: () => 0 })).toBe(1000);
  });
});

describe("the pending seed record", () => {
  class Mem {
    data = new Map<string, string>();
    getItem(k: string) { return this.data.get(k) ?? null; }
    setItem(k: string, v: string) { this.data.set(k, v); }
    removeItem(k: string) { this.data.delete(k); }
  }
  const seed: PendingSeed = { version: 1, accountId: "u1", seedId: "11111111-1111-4111-8111-111111111111", generation: "g1", base: { "atlas:goals": { "daily-dpp": "f" } } };

  it("survives a reload: a new storage object over the same data reads it back", () => {
    const a = new Mem();
    writePendingSeed(a, seed);
    const reloaded = new Mem();
    reloaded.data = new Map(a.data);
    expect(readPendingSeed(reloaded)).toEqual(seed);
  });

  it("malformed or foreign values read as none", () => {
    for (const v of ["not json", "null", "{}", JSON.stringify({ ...seed, version: 2 }), JSON.stringify({ ...seed, seedId: 3 }), JSON.stringify({ ...seed, base: null })]) {
      const s = new Mem();
      s.setItem(SYNC_PENDING_SEED_KEY, v);
      expect(readPendingSeed(s), v).toBeNull();
    }
  });

  it("clearing removes only the pending seed key", () => {
    const s = new Mem();
    s.setItem("atlas:goals", "{}");
    writePendingSeed(s, seed);
    clearPendingSeed(s);
    expect([...s.data.keys()]).toEqual(["atlas:goals"]);
    clearPendingSeed(s); // nothing to clear: no write
    expect([...s.data.keys()]).toEqual(["atlas:goals"]);
  });

  it("seed ids are random UUIDs", () => {
    const a = newSeedId();
    expect(a).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(newSeedId()).not.toBe(a);
  });
});
