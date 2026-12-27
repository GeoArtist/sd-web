import { describe, expect, test } from "vite-plus/test";
import { createRateLimiter } from "./rateLimit";

describe("createRateLimiter", () => {
  test("allows calls up to the limit, then refuses", () => {
    const isAllowed = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(isAllowed("a", 0)).toBe(true);
    expect(isAllowed("a", 10)).toBe(true);
    expect(isAllowed("a", 20)).toBe(false);
  });

  test("counts each key on its own", () => {
    const isAllowed = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(isAllowed("a", 0)).toBe(true);
    expect(isAllowed("b", 0)).toBe(true);
    expect(isAllowed("a", 1)).toBe(false);
  });

  test("allows again once the window has passed", () => {
    const isAllowed = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(isAllowed("a", 0)).toBe(true);
    expect(isAllowed("a", 999)).toBe(false);
    expect(isAllowed("a", 1000)).toBe(true);
  });

  test("refuses a new key when the memory is full of keys in use", () => {
    const isAllowed = createRateLimiter({
      limit: 1,
      windowMs: 1000,
      maxKeys: 2,
    });
    expect(isAllowed("a", 0)).toBe(true);
    expect(isAllowed("b", 0)).toBe(true);
    expect(isAllowed("c", 1)).toBe(false);
    // "a" and "b" went quiet: there is room again
    expect(isAllowed("c", 1000)).toBe(true);
  });

  test("treats keys that differ only past the length limit as one", () => {
    const isAllowed = createRateLimiter({ limit: 1, windowMs: 1000 });
    const long = "x".repeat(100);
    expect(isAllowed(`${long}a`, 0)).toBe(true);
    expect(isAllowed(`${long}b`, 1)).toBe(false);
  });

  test("a call taken back makes room for another one, of the same key only", () => {
    const isAllowed = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(isAllowed("a", 0)).toBe(true);
    expect(isAllowed("b", 0)).toBe(true);
    isAllowed.takeBack("a", 0);
    expect(isAllowed("a", 1)).toBe(true);
    expect(isAllowed("a", 2)).toBe(false);
    expect(isAllowed("b", 2)).toBe(false);
    // nothing to take back: nothing happens
    isAllowed.takeBack("c", 0);
    expect(isAllowed("c", 3)).toBe(true);
  });

  test("the call that is taken back is that of the given time", () => {
    const isAllowed = createRateLimiter({ limit: 2, windowMs: 1000 });
    isAllowed("a", 0);
    isAllowed("a", 600);
    isAllowed.takeBack("a", 0);
    expect(isAllowed("a", 700)).toBe(true);
    // the one of 600 still counts
    expect(isAllowed("a", 1100)).toBe(false);
  });

  test("a refused call does not extend the block", () => {
    const isAllowed = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(isAllowed("a", 0)).toBe(true);
    expect(isAllowed("a", 900)).toBe(false);
    // 1000 ms after the only call that counted
    expect(isAllowed("a", 1000)).toBe(true);
  });
});
