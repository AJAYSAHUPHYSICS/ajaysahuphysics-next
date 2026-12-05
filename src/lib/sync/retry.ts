// ─────────────────────────────────────────────────────────────────
// Deadlock retry (Stage 4D, T-33).
//
// All three write functions (seed_cloud_copy(), push_cloud_rows() and
// fill_empty_cloud_copy()) lock the student's profile row FOR NO KEY UPDATE
// before any cloud row, so two of a student's writes run one at a time and
// can't deadlock each other. A deadlock elsewhere (an interleaving with some
// other server-side work) is still possible in principle; PostgreSQL breaks
// it by aborting one transaction with SQLSTATE 40P01 (deadlock_detected). The
// aborted call wrote nothing (one function call is one transaction), so it is
// safe to repeat:
//   * push_cloud_rows() is an upsert of the same rows for the same
//     generation: repeating it converges;
//   * seed_cloud_copy() with the same seed id: an aborted seed left nothing,
//     and one that committed is recognised by its seed id ("replayed").
// ONLY 40P01 is retried, a bounded number of times with growing, jittered
// waits. Every other error, and every status answer, is returned as it is.
// ─────────────────────────────────────────────────────────────────

export const DEADLOCK_DETECTED = "40P01";

export type RetryOptions = {
  /** Total attempts, the first included. */
  attempts?: number;
  baseMs?: number;
  maxMs?: number;
  sleep?: (ms: number) => Promise<void>;
  random?: () => number;
};

const defaultSleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** The wait before attempt `n + 1` (n ≥ 1): base·2^(n−1), capped, then scaled by a factor in [0.5, 1). */
export function backoffMs(n: number, { baseMs = 100, maxMs = 2000, random = Math.random }: RetryOptions = {}): number {
  return Math.round(Math.min(maxMs, baseMs * 2 ** (n - 1)) * (0.5 + random() / 2));
}

/**
 * Calls `call` (a Supabase request resolving to `{ data, error }`) and repeats it while its error is a
 * deadlock, up to `attempts` times in all. Thrown errors (the network) are not retried.
 */
export async function withDeadlockRetry<R extends { error: { code?: string } | null }>(call: () => PromiseLike<R>, options: RetryOptions = {}): Promise<R> {
  const attempts = Math.max(1, options.attempts ?? 4);
  const sleep = options.sleep ?? defaultSleep;
  for (let n = 1; ; n++) {
    const result = await call();
    if (result.error?.code !== DEADLOCK_DETECTED || n >= attempts) return result;
    await sleep(backoffMs(n, options));
  }
}
