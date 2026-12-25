import { describe, expect, test } from "vite-plus/test";
import { absoluteUrl, BASE_URL } from "./site";

describe("absoluteUrl", () => {
  test("the home page is the base address without a trailing slash", () => {
    expect(BASE_URL).toBe("https://example.test");
    expect(absoluteUrl()).toBe(BASE_URL);
    expect(absoluteUrl("/")).toBe(BASE_URL);
  });

  test("joins a path with exactly one slash", () => {
    expect(absoluteUrl("/kontakt")).toBe(`${BASE_URL}/kontakt`);
    expect(absoluteUrl("kontakt")).toBe(`${BASE_URL}/kontakt`);
  });
});
