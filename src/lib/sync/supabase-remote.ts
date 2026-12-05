import type { SupabaseClient } from "@supabase/supabase-js";
import { ADAPTERS, type Row } from "./adapters";
import type { CloudCopy, CloudState, FillOutcome, PushOutcome, RemoteStore, SeedOutcome } from "./engine";
import { SERVER_PAYLOAD_LIMIT, chunkRows, jsonbTextBytes } from "./payload";
import { withDeadlockRetry, type RetryOptions } from "./retry";

// ─────────────────────────────────────────────────────────────────
// RemoteStore backed by Supabase (Stage 4D, T-33; migration 20261130120000).
//
// Reads go through PostgREST with the student's JWT; Row Level Security limits
// them to the student's own rows. EVERY cloud write goes through one of three
// database functions, which the student's role may execute but which take no
// user id (the student is always auth.uid()):
//   * seed_cloud_copy(expected_generation, seed_id, cloud_copy): the whole new
//     cloud copy in one transaction;
//   * push_cloud_rows(expected_generation, cloud_table, cloud_rows): every
//     ordinary write after it, for the generation this device synced with;
//   * fill_empty_cloud_copy(expected_generation, seed_id, cloud_copy): this
//     device's progress into an EXISTING copy that is completely empty (owner
//     decision 2026-12-04), refused "not-empty" otherwise.
// Students can't INSERT or UPDATE the six cloud tables directly any more.
//
// The functions answer refusals as a status, WITHOUT an error ("not-seeded",
// "generation-changed", …). So a missing error is never taken as success: only
// "pushed", "seeded" and "filled" are; every refusal is returned to the engine as it is,
// and anything unrecognised is an error. Requests that fail with a deadlock
// (40P01) are repeated (lib/sync/retry.ts); nothing else is.
// Errors carry the operation, table and SQLSTATE, never row contents.
// ─────────────────────────────────────────────────────────────────

const PUSH_REFUSALS = new Set(["not-allowed", "not-seeded", "generation-changed", "payload-too-large", "no-profile"]);
const SEED_REFUSALS = new Set(["already-exists", "not-empty", "generation-changed", "payload-too-large", "not-allowed", "no-profile"]);
const FILL_REFUSALS = new Set(["not-seeded", "not-empty", "generation-changed", "payload-too-large", "not-allowed", "no-profile"]);

type DbError = { code?: string; message?: string } | null;
const failure = (what: string, error: NonNullable<DbError>) => new Error(`${what}: ${error.code ?? "error"}${error.message ? ` ${error.message}` : ""}`);
const statusOf = (data: unknown): string | undefined => {
  const s = (data as { status?: unknown } | null)?.status;
  return typeof s === "string" ? s : undefined;
};

/** Rows as the functions take them: no user id (the database uses auth.uid()), in primary-key order. */
function prepare(table: string, rows: Row[]): Row[] {
  const adapter = ADAPTERS.find((a) => a.table === table);
  if (!adapter) throw new Error(`unknown table ${table}`);
  return rows
    .map((r) => {
      const out: Row = { ...r };
      delete out.user_id;
      return out;
    })
    .sort((a, b) => {
      const ka = adapter.rowKey(a);
      const kb = adapter.rowKey(b);
      return ka < kb ? -1 : ka > kb ? 1 : 0;
    });
}

export function supabaseRemote(client: SupabaseClient, userId: string, retry: RetryOptions = {}): RemoteStore {
  return {
    // public.sync_allowed() is evaluated in the database for the caller's JWT (verified email, consents,
    // deletion state; no age rule). Only an explicit boolean true allows a sync; errors and other values don't.
    async syncAllowed() {
      const { data, error } = await client.rpc("sync_allowed");
      return !error && data === true;
    },
    // The generation is replaced whenever the database deletes the cloud copy outright (migration
    // 20261127000000) and whenever a new copy is seeded; the seed columns come from migration 20261130120000.
    async cloudState(): Promise<CloudState | null> {
      const { data, error } = await client.from("profiles").select("cloud_generation, cloud_seeded_at, cloud_seed_id").eq("user_id", userId).maybeSingle();
      if (error) throw failure("cloud state", error);
      const p = data as { cloud_generation?: unknown; cloud_seeded_at?: unknown; cloud_seed_id?: unknown } | null;
      if (!p || typeof p.cloud_generation !== "string" || p.cloud_generation.length === 0) return null;
      return { generation: p.cloud_generation, seeded: p.cloud_seeded_at !== null && p.cloud_seeded_at !== undefined, seedId: typeof p.cloud_seed_id === "string" ? p.cloud_seed_id : null };
    },
    async pull(table) {
      const { data, error } = await client.from(table).select("*").eq("user_id", userId);
      if (error) throw failure(`pull ${table}`, error);
      return (data ?? []) as Row[];
    },
    async push(table, rows, expectedGeneration): Promise<PushOutcome> {
      const { chunks, tooLarge } = chunkRows(prepare(table, rows));
      if (tooLarge) return { status: "payload-too-large" }; // one row alone over the budget: nothing sent
      let written = 0;
      for (const chunk of chunks) {
        const { data, error } = await withDeadlockRetry(
          () => client.rpc("push_cloud_rows", { expected_generation: expectedGeneration, cloud_table: table, cloud_rows: chunk }),
          retry,
        );
        if (error) throw failure(`push ${table}`, error);
        const status = statusOf(data);
        if (status === "pushed") {
          written += Number((data as { written?: unknown }).written) || 0;
          continue;
        }
        // A refusal stops at once: later chunks aren't sent, and the engine saves no progress.
        if (status && PUSH_REFUSALS.has(status)) return { status } as PushOutcome;
        throw new Error(`push ${table}: unexpected answer`);
      }
      return { status: "pushed", written };
    },
    async seed(expectedGeneration, seedId, copy: CloudCopy): Promise<SeedOutcome> {
      const prepared: CloudCopy = {};
      for (const [table, rows] of Object.entries(copy)) if (rows) prepared[table as keyof CloudCopy] = prepare(table, rows);
      // The seed is one transaction, so it can't be split: over the database's limit, nothing is sent (D5a).
      if (jsonbTextBytes(prepared) > SERVER_PAYLOAD_LIMIT) return { status: "payload-too-large" };
      const { data, error } = await withDeadlockRetry(
        () => client.rpc("seed_cloud_copy", { expected_generation: expectedGeneration, seed_id: seedId, cloud_copy: prepared }),
        retry,
      );
      if (error) throw failure("seed", error);
      const status = statusOf(data);
      if (status === "seeded") {
        const generation = (data as { generation?: unknown }).generation;
        if (typeof generation !== "string" || generation.length === 0) throw new Error("seed: unexpected answer");
        return { status: "seeded", generation, replayed: (data as { replayed?: unknown }).replayed === true };
      }
      if (status && SEED_REFUSALS.has(status)) return { status } as SeedOutcome;
      throw new Error("seed: unexpected answer");
    },
    // Owner decision 2026-12-04: this device's progress into the account's EXISTING, completely empty copy. Its
    // own function, so a first seed never turns into a fill (or the reverse); the database checks emptiness.
    async fill(expectedGeneration, seedId, copy: CloudCopy): Promise<FillOutcome> {
      const prepared: CloudCopy = {};
      for (const [table, rows] of Object.entries(copy)) if (rows) prepared[table as keyof CloudCopy] = prepare(table, rows);
      if (jsonbTextBytes(prepared) > SERVER_PAYLOAD_LIMIT) return { status: "payload-too-large" };
      const { data, error } = await withDeadlockRetry(
        () => client.rpc("fill_empty_cloud_copy", { expected_generation: expectedGeneration, seed_id: seedId, cloud_copy: prepared }),
        retry,
      );
      if (error) throw failure("fill", error);
      const status = statusOf(data);
      if (status === "filled") {
        const generation = (data as { generation?: unknown }).generation;
        if (typeof generation !== "string" || generation.length === 0) throw new Error("fill: unexpected answer");
        return { status: "filled", generation, replayed: (data as { replayed?: unknown }).replayed === true };
      }
      if (status && FILL_REFUSALS.has(status)) return { status } as FillOutcome;
      throw new Error("fill: unexpected answer");
    },
  };
}
