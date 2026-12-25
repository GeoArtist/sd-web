import { describe, expect, test } from "vite-plus/test";
import { paginationItems } from "./pagination";

describe("paginationItems", () => {
  test("shows every page when there are few", () => {
    expect(paginationItems(1, 1)).toEqual([1]);
    expect(paginationItems(2, 3)).toEqual([1, 2, 3]);
    expect(paginationItems(7, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  test("keeps the first, the last and the neighbours of the current page", () => {
    expect(paginationItems(10, 20)).toEqual([1, "gap", 9, 10, 11, "gap", 20]);
  });

  test("has one gap at the ends of the range", () => {
    expect(paginationItems(1, 20)).toEqual([1, 2, "gap", 20]);
    expect(paginationItems(20, 20)).toEqual([1, "gap", 19, 20]);
  });

  test("shows the page itself instead of a gap that would hide one page", () => {
    expect(paginationItems(3, 20)).toEqual([1, 2, 3, 4, "gap", 20]);
    expect(paginationItems(4, 20)).toEqual([1, 2, 3, 4, 5, "gap", 20]);
    expect(paginationItems(18, 20)).toEqual([1, "gap", 17, 18, 19, 20]);
  });

  test("never repeats a page and keeps the order", () => {
    for (let total = 1; total <= 30; total++) {
      for (let current = 1; current <= total; current++) {
        const pages = paginationItems(current, total).filter(
          (item) => item !== "gap",
        );
        expect(pages).toEqual([...new Set(pages)].sort((a, b) => a - b));
        expect(pages).toContain(current);
        expect(pages[0]).toBe(1);
        expect(pages.at(-1)).toBe(total);
      }
    }
  });
});
