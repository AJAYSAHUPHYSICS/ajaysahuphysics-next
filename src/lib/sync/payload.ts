// ─────────────────────────────────────────────────────────────────
// Cloud payload sizes (Stage 4D, T-33; owner decision D5a).
//
// seed_cloud_copy() and push_cloud_rows() refuse a payload whose
// octet_length(payload::text) is over 1 MB (1,048,576 bytes). That is the
// size of PostgreSQL's TEXT form of the jsonb value, which differs from
// JSON.stringify: jsonb output puts one space after every ':' and every ','
// between elements (`{"a": 1, "b": [1, 2]}`). Strings are UTF-8 in both, with
// the same escapes, so a multi-byte character counts as its UTF-8 bytes.
//
// jsonbTextBytes() is the UTF-8 length of JSON.stringify plus one byte per
// separator. For the values the adapters send (strings, booleans, null and
// small integers) that is the exact jsonb text size; it is verified against
// PostgreSQL's octet_length in db-sync-engine-rpc.test.ts. Nothing here reads
// or logs the content: only sizes leave these functions.
// ─────────────────────────────────────────────────────────────────

/** The database's limit for one seed_cloud_copy() or push_cloud_rows() payload (migration 20261130120000). */
export const SERVER_PAYLOAD_LIMIT = 1_048_576;
/** Each push_cloud_rows() call carries at most this much: a margin below the database's limit. */
export const PUSH_CHUNK_BUDGET = 900_000;
/** And at most this many rows (the request size the client used before Stage 4D). */
export const PUSH_CHUNK_MAX_ROWS = 200;

const utf8 = new TextEncoder();

/** Separators PostgreSQL's jsonb text adds a space after: one per ':' and one per ',' between elements. */
function separators(v: unknown): number {
  if (Array.isArray(v)) return Math.max(0, v.length - 1) + v.reduce((n: number, x) => n + separators(x), 0);
  if (v !== null && typeof v === "object") {
    const entries = Object.values(v as Record<string, unknown>);
    return entries.length + Math.max(0, entries.length - 1) + entries.reduce((n: number, x) => n + separators(x), 0);
  }
  return 0;
}

/** Bytes of `value` in PostgreSQL's jsonb text form, as octet_length(value::jsonb::text) counts them. */
export function jsonbTextBytes(value: unknown): number {
  const text = JSON.stringify(value);
  if (text === undefined) return 0;
  // Measure what is actually sent: JSON.stringify drops undefined object members, so count the parsed form.
  return utf8.encode(text).length + separators(JSON.parse(text));
}

export type Chunked<T> = { chunks: T[][]; tooLarge: false } | { chunks: []; tooLarge: true };

/**
 * Splits rows into consecutive chunks whose jsonb text (as an array) stays within `budget` bytes and
 * `maxRows` rows. A single row that can't fit on its own makes the whole set `tooLarge`: nothing is sent.
 */
export function chunkRows<T>(rows: readonly T[], budget = PUSH_CHUNK_BUDGET, maxRows = PUSH_CHUNK_MAX_ROWS): Chunked<T> {
  const chunks: T[][] = [];
  let current: T[] = [];
  let size = 2; // "[]"
  for (const row of rows) {
    const bytes = jsonbTextBytes(row);
    if (bytes + 2 > budget) return { chunks: [], tooLarge: true };
    const added = current.length === 0 ? bytes : bytes + 2; // ", " before every element after the first
    if (current.length > 0 && (size + added > budget || current.length >= maxRows)) {
      chunks.push(current);
      current = [];
      size = 2;
      size += bytes;
    } else {
      size += added;
    }
    current.push(row);
  }
  if (current.length > 0) chunks.push(current);
  return { chunks, tooLarge: false };
}
