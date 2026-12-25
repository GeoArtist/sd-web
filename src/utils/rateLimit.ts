type RateLimitOptions = {
  /** How many calls of one key are allowed within the window. */
  limit: number;
  windowMs: number;
};

/**
 * Sliding-window limiter kept in the memory of the server process: enough for one
 * instance. Returns a function that records a call of `key` and says whether it
 * is still within the limit.
 */
export function createRateLimiter({ limit, windowMs }: RateLimitOptions) {
  const calls = new Map<string, number[]>();

  return function isAllowed(key: string, now = Date.now()): boolean {
    const recent = (calls.get(key) ?? []).filter(
      (time) => now - time < windowMs,
    );
    const allowed = recent.length < limit;
    if (allowed) recent.push(now);
    calls.set(key, recent);

    // keys that went quiet must not pile up
    if (calls.size > 5000) {
      for (const [other, times] of calls) {
        if (times.every((time) => now - time >= windowMs)) calls.delete(other);
      }
    }
    return allowed;
  };
}
