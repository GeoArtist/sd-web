type RateLimitOptions = {
  /** How many calls of one key are allowed within the window. */
  limit: number;
  windowMs: number;
  /** How many keys are remembered at once; a new key beyond that is refused. */
  maxKeys?: number;
};

/** Keys come from the outside (an address, an e-mail): a long one is cut. */
const MAX_KEY_LENGTH = 100;

/**
 * Sliding-window limiter kept in the memory of the server process: enough for one
 * instance. Returns a function that records a call of `key` and says whether it
 * is still within the limit. Its `takeBack` forgets the call of a key made at the
 * given time, when what was allowed did not come about.
 */
export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = 10_000,
}: RateLimitOptions) {
  const calls = new Map<string, number[]>();
  let sweptAt = -Infinity;

  // Keys that went quiet must not pile up. At most once per window, and when the
  // map is full: not on every call, which would make a flood of keys slow.
  function sweep(now: number) {
    sweptAt = now;
    for (const [key, times] of calls) {
      if (times.every((time) => now - time >= windowMs)) calls.delete(key);
    }
  }

  const keyOf = (rawKey: string) => rawKey.slice(0, MAX_KEY_LENGTH);

  function takeBack(rawKey: string, time: number) {
    const key = keyOf(rawKey);
    const times = calls.get(key);
    const index = times?.lastIndexOf(time) ?? -1;
    if (!times || index < 0) return;
    times.splice(index, 1);
    if (times.length === 0) calls.delete(key);
  }

  function isAllowed(rawKey: string, now = Date.now()): boolean {
    const key = keyOf(rawKey);
    if (now - sweptAt >= windowMs) sweep(now);

    const known = calls.get(key);
    if (!known && calls.size >= maxKeys) {
      sweep(now);
      // still full of keys in use: a flood, so no new key gets in
      if (calls.size >= maxKeys) return false;
    }

    const recent = (known ?? []).filter((time) => now - time < windowMs);
    const allowed = recent.length < limit;
    if (allowed) recent.push(now);
    // a refused call of an unknown key leaves nothing behind
    if (recent.length > 0) calls.set(key, recent);
    else calls.delete(key);
    return allowed;
  }

  return Object.assign(isAllowed, { takeBack });
}
